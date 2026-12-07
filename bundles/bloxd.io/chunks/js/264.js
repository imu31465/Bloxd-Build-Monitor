/*! For license information please see c6caxy.264.521de716.chunk.js.LICENSE.txt */
export const id = 264;
export const ids = [264];
export const modules = {
  43566: (bb, Lb, Qb) => {
    function Yb() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function Vb(bb) {
      return bb instanceof Uint8Array && (!Yb() || !Buffer.isBuffer(bb))
    }

    function Hb(bb) {
      return bb instanceof ArrayBuffer
    }

    function Sb(bb) {
      return !!Yb() && Buffer.isBuffer(bb)
    }
    var rb = Qb(43569).b,
      fb = Qb(43577).c,
      mb = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    Lb.b = function(bb) {
      if (!Vb(bb) && !Hb(bb) && !Sb(bb)) throw new TypeError(mb);
      var Lb = !1,
        Qb = !1;
      Vb(bb) ? Lb = !0 : Hb(bb) && (Qb = !0, bb = new Uint8Array(bb));
      var Yb, rb, Ab, Fb = new fb(bb),
        wb = Fb.maxCompressedLength();
      if (Lb ? (Yb = new Uint8Array(wb), Ab = Fb.compressToBuffer(Yb)) : Qb ? (Yb = new ArrayBuffer(wb), rb = new Uint8Array(Yb), Ab = Fb.compressToBuffer(rb)) : (Yb = Buffer.alloc(wb), Ab = Fb.compressToBuffer(Yb)), !Yb.slice) {
        var Xb = new Uint8Array(Array.prototype.slice.call(Yb, 0, Ab));
        if (Lb) return Xb;
        if (Qb) return Xb.buffer;
        throw new Error("Not implemented")
      }
      return Yb.slice(0, Ab)
    }
  },
  43577: (bb, Lb) => {
    var Qb = new Array(15);

    function Yb(bb, Lb) {
      return 506832829 * bb >>> Lb
    }

    function Vb(bb, Lb) {
      return bb[Lb] + (bb[Lb + 1] << 8) + (bb[Lb + 2] << 16) + (bb[Lb + 3] << 24)
    }

    function Hb(bb, Lb, Qb) {
      return bb[Lb] === bb[Qb] && bb[Lb + 1] === bb[Qb + 1] && bb[Lb + 2] === bb[Qb + 2] && bb[Lb + 3] === bb[Qb + 3]
    }

    function Sb(bb, Lb, Qb, Yb, Vb) {
      return Qb <= 60 ? (Yb[Vb] = Qb - 1 << 2, Vb += 1) : Qb < 256 ? (Yb[Vb] = 240, Yb[Vb + 1] = Qb - 1, Vb += 2) : (Yb[Vb] = 244, Yb[Vb + 1] = Qb - 1 & 255, Yb[Vb + 2] = Qb - 1 >>> 8, Vb += 3),
        function(bb, Lb, Qb, Yb, Vb) {
          var Hb;
          for (Hb = 0; Hb < Vb; Hb++) Qb[Yb + Hb] = bb[Lb + Hb]
        }(bb, Lb, Yb, Vb, Qb), Vb + Qb
    }

    function rb(bb, Lb, Qb, Yb) {
      return Yb < 12 && Qb < 2048 ? (bb[Lb] = 1 + (Yb - 4 << 2) + (Qb >>> 8 << 5), bb[Lb + 1] = 255 & Qb, Lb + 2) : (bb[Lb] = 2 + (Yb - 1 << 2), bb[Lb + 1] = 255 & Qb, bb[Lb + 2] = Qb >>> 8, Lb + 3)
    }

    function fb(bb, Lb, Qb, Yb) {
      for (; Yb >= 68;) Lb = rb(bb, Lb, Qb, 64), Yb -= 64;
      return Yb > 64 && (Lb = rb(bb, Lb, Qb, 60), Yb -= 60), rb(bb, Lb, Qb, Yb)
    }

    function mb(bb, Lb, rb, mb, Ab) {
      for (var Fb = 1; 1 << Fb <= rb && Fb <= 14;) Fb += 1;
      var wb = 32 - (Fb -= 1);
      "undefined" === typeof Qb[Fb] && (Qb[Fb] = new Uint16Array(1 << Fb));
      var Xb, Gb = Qb[Fb];
      for (Xb = 0; Xb < Gb.length; Xb++) Gb[Xb] = 0;
      var Tb, kb, ib, ab, lb, Nb, sb, xb, zb, Pb, gb = Lb + rb,
        Jb = Lb,
        eb = Lb,
        Kb = !0;
      if (rb >= 15)
        for (Tb = gb - 15, ib = Yb(Vb(bb, Lb += 1), wb); Kb;) {
          Nb = 32, ab = Lb;
          do {
            if (kb = ib, sb = Nb >>> 5, Nb += 1, ab = (Lb = ab) + sb, Lb > Tb) {
              Kb = !1;
              break
            }
            ib = Yb(Vb(bb, ab), wb), lb = Jb + Gb[kb], Gb[kb] = Lb - Jb
          } while (!Hb(bb, Lb, lb));
          if (!Kb) break;
          Ab = Sb(bb, eb, Lb - eb, mb, Ab);
          do {
            for (xb = Lb, zb = 4; Lb + zb < gb && bb[Lb + zb] === bb[lb + zb];) zb += 1;
            if (Lb += zb, Ab = fb(mb, Ab, xb - lb, zb), eb = Lb, Lb >= Tb) {
              Kb = !1;
              break
            }
            Gb[Yb(Vb(bb, Lb - 1), wb)] = Lb - 1 - Jb, lb = Jb + Gb[Pb = Yb(Vb(bb, Lb), wb)], Gb[Pb] = Lb - Jb
          } while (Hb(bb, Lb, lb));
          if (!Kb) break;
          ib = Yb(Vb(bb, Lb += 1), wb)
        }
      return eb < gb && (Ab = Sb(bb, eb, gb - eb, mb, Ab)), Ab
    }

    function Ab(bb) {
      this.array = bb
    }
    Ab.prototype.maxCompressedLength = function() {
      var bb = this.array.length;
      return 32 + bb + Math.floor(bb / 6)
    }, Ab.prototype.compressToBuffer = function(bb) {
      var Lb, Qb = this.array,
        Yb = Qb.length,
        Vb = 0,
        Hb = 0;
      for (Hb = function(bb, Lb, Qb) {
          do {
            Lb[Qb] = 127 & bb, (bb >>>= 7) > 0 && (Lb[Qb] += 128), Qb += 1
          } while (bb > 0);
          return Qb
        }(Yb, bb, Hb); Vb < Yb;) Hb = mb(Qb, Vb, Lb = Math.min(Yb - Vb, 65536), bb, Hb), Vb += Lb;
      return Hb
    }, Lb.c = Ab
  },
  43569: (bb, Lb) => {
    var Qb = [0, 255, 65535, 16777215, 4294967295];

    function Yb(bb, Lb, Qb, Yb, Vb) {
      var Hb;
      for (Hb = 0; Hb < Vb; Hb++) Qb[Yb + Hb] = bb[Lb + Hb]
    }

    function Vb(bb, Lb, Qb, Yb) {
      var Vb;
      for (Vb = 0; Vb < Yb; Vb++) bb[Lb + Vb] = bb[Lb - Qb + Vb]
    }

    function Hb(bb) {
      this.array = bb, this.pos = 0
    }
    Hb.prototype.readUncompressedLength = function() {
      for (var bb, Lb, Qb = 0, Yb = 0; Yb < 32 && this.pos < this.array.length;) {
        if (bb = this.array[this.pos], this.pos += 1, (Lb = 127 & bb) << Yb >>> Yb !== Lb) return -1;
        if (Qb |= Lb << Yb, bb < 128) return Qb;
        Yb += 7
      }
      return -1
    }, Hb.prototype.uncompressToBuffer = function(bb) {
      for (var Lb, Hb, Sb, rb, fb = this.array, mb = fb.length, Ab = this.pos, Fb = 0; Ab < fb.length;)
        if (Lb = fb[Ab], Ab += 1, 0 === (3 & Lb)) {
          if ((Hb = 1 + (Lb >>> 2)) > 60) {
            if (Ab + 3 >= mb) return !1;
            Sb = Hb - 60, Hb = 1 + ((Hb = fb[Ab] + (fb[Ab + 1] << 8) + (fb[Ab + 2] << 16) + (fb[Ab + 3] << 24)) & Qb[Sb]), Ab += Sb
          }
          if (Ab + Hb > mb) return !1;
          Yb(fb, Ab, bb, Fb, Hb), Ab += Hb, Fb += Hb
        } else {
          switch (3 & Lb) {
            case 1:
              Hb = 4 + (Lb >>> 2 & 7), rb = fb[Ab] + (Lb >>> 5 << 8), Ab += 1;
              break;
            case 2:
              if (Ab + 1 >= mb) return !1;
              Hb = 1 + (Lb >>> 2), rb = fb[Ab] + (fb[Ab + 1] << 8), Ab += 2;
              break;
            case 3:
              if (Ab + 3 >= mb) return !1;
              Hb = 1 + (Lb >>> 2), rb = fb[Ab] + (fb[Ab + 1] << 8) + (fb[Ab + 2] << 16) + (fb[Ab + 3] << 24), Ab += 4
          }
          if (0 === rb || rb > Fb) return !1;
          Vb(bb, Fb, rb, Hb), Fb += Hb
        } return !0
    }, Lb.b = Hb
  },
  39088: bb => {
    bb.exports = function(bb, Lb, Qb, Yb) {
      var Vb = self || window;
      try {
        try {
          var Hb;
          try {
            Hb = new Vb.Blob([bb])
          } catch (mb) {
            (Hb = new(Vb.BlobBuilder || Vb.WebKitBlobBuilder || Vb.MozBlobBuilder || Vb.MSBlobBuilder)).append(bb), Hb = Hb.getBlob()
          }
          var Sb = Vb.URL || Vb.webkitURL,
            rb = Sb.createObjectURL(Hb),
            fb = new Vb[Lb](rb, Qb);
          return Sb.revokeObjectURL(rb), fb
        } catch (mb) {
          return new Vb[Lb]("data:application/javascript,".concat(encodeURIComponent(bb)), Qb)
        }
      } catch (mb) {
        if (!Yb) throw Error("Inline worker is not supported");
        return new Vb[Lb](Yb, Qb)
      }
    }
  },
  43732: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb,
      e: () => Vb,
      h: () => mb,
      j: () => Xb,
      m: () => Sb,
      q: () => Gb
    });
    var Yb = Qb(43739);
    const Vb = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      Hb = [-1, 1, 2, 3, 4, 5, 6, 8],
      Sb = bb => {
        if (!bb || bb.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const Lb = new Yb.d(bb),
          Qb = rb(Lb),
          {
            frequencyIndex: Vb,
            sampleRate: Sb
          } = fb(Lb),
          mb = Lb.readBits(4);
        let Ab = null;
        mb >= 1 && mb <= 7 && (Ab = Hb[mb]);
        let Fb = Qb,
          wb = !1,
          Xb = Sb;
        if (5 === Qb || 29 === Qb) wb = 29 === Qb, Xb = fb(Lb).sampleRate, Fb = rb(Lb), 22 === Fb && Lb.skipBits(4);
        else
          for (; Lb.getBitsLeft() > 15;) {
            const bb = Lb.pos;
            if (695 === Lb.readBits(11)) {
              5 === rb(Lb) && Lb.readBits(1) && (Xb = fb(Lb).sampleRate, Lb.getBitsLeft() > 11 && 1352 === Lb.readBits(11) && (wb = !!Lb.readBits(1)));
              break
            }
            Lb.pos = bb + 1
          }
        return null !== Ab && Ab > 1 && (wb = !1), {
          objectType: Qb,
          coreObjectType: Fb,
          frequencyIndex: Vb,
          channelConfiguration: mb,
          outputSampleRate: Xb,
          outputNumberOfChannels: wb && 1 === Ab ? 2 : Ab
        }
      },
      rb = bb => {
        const Lb = bb.readBits(5);
        return 31 === Lb ? 32 + bb.readBits(6) : Lb
      },
      fb = bb => {
        const Lb = bb.readBits(4);
        return 15 === Lb ? {
          frequencyIndex: Lb,
          sampleRate: bb.readBits(24)
        } : {
          frequencyIndex: Lb,
          sampleRate: Lb < Vb.length ? Vb[Lb] : null
        }
      },
      mb = bb => {
        const Lb = 5 === bb.objectType || 29 === bb.objectType,
          Qb = 29 === bb.objectType,
          Vb = Lb ? bb.outputSampleRate / 2 : bb.outputSampleRate,
          Sb = Qb ? 1 : bb.outputNumberOfChannels,
          rb = Hb.indexOf(Sb);
        if (-1 === rb) throw new TypeError(`Unsupported number of channels: ${bb.outputNumberOfChannels}`);
        let fb = 16;
        bb.objectType >= 32 && (fb += 6), 15 === wb(Vb) && (fb += 24), Lb && (fb += 9, 15 === wb(bb.outputSampleRate) && (fb += 24));
        const mb = Math.ceil(fb / 8),
          Xb = new Uint8Array(mb),
          Gb = new Yb.d(Xb);
        return Ab(Gb, bb.objectType), Fb(Gb, Vb), Gb.writeBits(4, rb), Lb && (Fb(Gb, bb.outputSampleRate), Ab(Gb, 2)), Gb.writeBits(3, 0), Xb
      },
      Ab = (bb, Lb) => {
        Lb < 32 ? bb.writeBits(5, Lb) : (bb.writeBits(5, 31), bb.writeBits(6, Lb - 32))
      },
      Fb = (bb, Lb) => {
        const Qb = wb(Lb);
        bb.writeBits(4, Qb), 15 === Qb && bb.writeBits(24, Lb)
      },
      wb = bb => {
        const Lb = Vb.indexOf(bb);
        return -1 === Lb ? 15 : Lb
      },
      Xb = bb => {
        const Lb = new Uint8Array(7),
          Qb = new Yb.d(Lb),
          {
            coreObjectType: Vb,
            frequencyIndex: Hb,
            channelConfiguration: Sb
          } = bb,
          rb = Vb - 1;
        return Qb.writeBits(12, 4095), Qb.writeBits(1, 0), Qb.writeBits(2, 0), Qb.writeBits(1, 1), Qb.writeBits(2, rb), Qb.writeBits(4, Hb), Qb.writeBits(1, 0), Qb.writeBits(3, Sb), Qb.writeBits(1, 0), Qb.writeBits(1, 0), Qb.writeBits(1, 0), Qb.writeBits(1, 0), Qb.skipBits(13), Qb.writeBits(11, 2047), Qb.writeBits(2, 0), {
          header: Lb,
          bitstream: Qb
        }
      },
      Gb = (bb, Lb) => {
        bb.pos = 30, bb.writeBits(13, Lb)
      }
  },
  43739: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb
    });
    class Yb {
      constructor(bb) {
        this.bytes = bb, this.pos = 0
      }
      seekToByte(bb) {
        this.pos = 8 * bb
      }
      readBit() {
        const bb = Math.floor(this.pos / 8),
          Lb = this.bytes[bb] ?? 0,
          Qb = 7 - (7 & this.pos),
          Yb = (Lb & 1 << Qb) >> Qb;
        return this.pos++, Yb
      }
      readBits(bb) {
        if (1 === bb) return this.readBit();
        let Lb = 0;
        for (let Qb = 0; Qb < bb; Qb++) Lb <<= 1, Lb |= this.readBit();
        return Lb
      }
      writeBits(bb, Lb) {
        const Qb = this.pos + bb;
        for (let Yb = this.pos; Yb < Qb; Yb++) {
          const bb = Math.floor(Yb / 8);
          let Vb = this.bytes[bb];
          const Hb = 7 - (7 & Yb);
          Vb &= ~(1 << Hb), Vb |= (Lb & 1 << Qb - Yb - 1) >> Qb - Yb - 1 << Hb, this.bytes[bb] = Vb
        }
        this.pos = Qb
      }
      copyBits(bb, Lb) {
        let Qb = 0;
        for (; Qb < bb - 7; Qb += 8) this.writeBits(8, Lb.readBits(8));
        const Yb = bb - Qb;
        Yb > 0 && this.writeBits(Yb, Lb.readBits(Yb))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const bb = this.pos / 8,
          Lb = this.bytes[bb] ?? 0;
        return this.pos += 8, Lb
      }
      skipBits(bb) {
        this.pos += bb
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const bb = new Yb(this.bytes);
        return bb.pos = this.pos, bb
      }
    }
  },
  43750: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => db,
      i: () => fb,
      l: () => bL,
      p: () => nb,
      q: () => mb,
      u: () => cb,
      x: () => GL,
      z: () => ib,
      C: () => ab,
      F: () => vb,
      I: () => sb,
      K: () => Bb,
      N: () => Zb,
      U: () => ub,
      R: () => lb,
      V: () => eb,
      W: () => Gb,
      Z: () => Jb,
      $: () => Cb,
      db: () => wb,
      gb: () => Xb,
      jb: () => Rb,
      mb: () => FL,
      nb: () => QL,
      pb: () => Ub,
      tb: () => yb,
      wb: () => Db,
      Ab: () => Nb,
      Db: () => Ob
    });
    var Yb = Qb(43745),
      Vb = Qb(43721),
      Hb = Qb(43752);
    const Sb = [48e3, 44100, 32e3],
      rb = [24e3, 22050, 16e3];
    var fb, mb, Ab = Qb(43739),
      Fb = Qb(43756);
    ! function(bb) {
      bb[bb.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", bb[bb.SLICE_DPA = 2] = "SLICE_DPA", bb[bb.SLICE_DPB = 3] = "SLICE_DPB", bb[bb.SLICE_DPC = 4] = "SLICE_DPC", bb[bb.IDR = 5] = "IDR", bb[bb.SEI = 6] = "SEI", bb[bb.SPS = 7] = "SPS", bb[bb.PPS = 8] = "PPS", bb[bb.AUD = 9] = "AUD", bb[bb.SPS_EXT = 13] = "SPS_EXT"
    }(fb || (fb = {})),
    function(bb) {
      bb[bb.RASL_N = 8] = "RASL_N", bb[bb.RASL_R = 9] = "RASL_R", bb[bb.BLA_W_LP = 16] = "BLA_W_LP", bb[bb.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", bb[bb.VPS_NUT = 32] = "VPS_NUT", bb[bb.SPS_NUT = 33] = "SPS_NUT", bb[bb.PPS_NUT = 34] = "PPS_NUT", bb[bb.AUD_NUT = 35] = "AUD_NUT", bb[bb.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", bb[bb.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(mb || (mb = {}));
    const wb = function*(bb) {
        let Lb = 0,
          Qb = -1;
        for (; Lb < bb.length - 2;) {
          const Yb = bb.indexOf(0, Lb);
          if (-1 === Yb || Yb >= bb.length - 2) break;
          Lb = Yb;
          let Vb = 0;
          Lb + 3 < bb.length && 0 === bb[Lb + 1] && 0 === bb[Lb + 2] && 1 === bb[Lb + 3] ? Vb = 4 : 0 === bb[Lb + 1] && 1 === bb[Lb + 2] && (Vb = 3), 0 !== Vb ? (-1 !== Qb && Lb > Qb && (yield {
            offset: Qb,
            length: Lb - Qb
          }), Qb = Lb + Vb, Lb = Qb) : Lb++
        } - 1 !== Qb && Qb < bb.length && (yield {
          offset: Qb,
          length: bb.length - Qb
        })
      },
      Xb = function*(bb, Lb) {
        let Qb = 0;
        const Yb = new DataView(bb.buffer, bb.byteOffset, bb.byteLength);
        for (; Qb + Lb <= bb.length;) {
          let bb;
          1 === Lb ? bb = Yb.getUint8(Qb) : 2 === Lb ? bb = Yb.getUint16(Qb, !1) : 3 === Lb ? bb = (0, Vb.lb)(Yb, Qb, !1) : ((0, Vb.L)(4 === Lb), bb = Yb.getUint32(Qb, !1)), Qb += Lb, yield {
            offset: Qb,
            length: bb
          }, Qb += bb
        }
      },
      Gb = bb => 31 & bb,
      Tb = bb => {
        const Lb = [],
          Qb = bb.length;
        for (let Yb = 0; Yb < Qb; Yb++) Yb + 2 < Qb && 0 === bb[Yb] && 0 === bb[Yb + 1] && 3 === bb[Yb + 2] ? (Lb.push(0, 0), Yb += 2) : Lb.push(bb[Yb]);
        return new Uint8Array(Lb)
      },
      kb = new Uint8Array([0, 0, 0, 1]),
      ib = bb => {
        const Lb = bb.reduce(((bb, Lb) => bb + kb.byteLength + Lb.byteLength), 0),
          Qb = new Uint8Array(Lb);
        let Yb = 0;
        for (const Vb of bb) Qb.set(kb, Yb), Yb += kb.byteLength, Qb.set(Vb, Yb), Yb += Vb.byteLength;
        return Qb
      },
      ab = (bb, Lb) => {
        const Qb = bb.reduce(((bb, Qb) => bb + Lb + Qb.byteLength), 0),
          Yb = new Uint8Array(Qb);
        let Hb = 0;
        for (const Sb of bb) {
          const bb = new DataView(Yb.buffer, Yb.byteOffset, Yb.byteLength);
          switch (Lb) {
            case 1:
              bb.setUint8(Hb, Sb.byteLength);
              break;
            case 2:
              bb.setUint16(Hb, Sb.byteLength, !1);
              break;
            case 3:
              (0, Vb.Mc)(bb, Hb, Sb.byteLength, !1);
              break;
            case 4:
              bb.setUint32(Hb, Sb.byteLength, !1)
          }
          Hb += Lb, Yb.set(Sb, Hb), Hb += Sb.byteLength
        }
        return Yb
      },
      lb = bb => {
        try {
          const Lb = [],
            Qb = [],
            Yb = [];
          for (const Vb of wb(bb)) {
            const Hb = bb.subarray(Vb.offset, Vb.offset + Vb.length),
              Sb = Gb(Hb[0]);
            Sb === fb.SPS ? Lb.push(Hb) : Sb === fb.PPS ? Qb.push(Hb) : Sb === fb.SPS_EXT && Yb.push(Hb)
          }
          if (0 === Lb.length) return null;
          if (0 === Qb.length) return null;
          const Hb = Lb[0],
            Sb = zb(Hb);
          (0, Vb.L)(null !== Sb);
          const rb = 100 === Sb.profileIdc || 110 === Sb.profileIdc || 122 === Sb.profileIdc || 144 === Sb.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: Sb.profileIdc,
            profileCompatibility: Sb.constraintFlags,
            avcLevelIndication: Sb.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: Lb,
            pictureParameterSets: Qb,
            chromaFormat: rb ? Sb.chromaFormatIdc : null,
            bitDepthLumaMinus8: rb ? Sb.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: rb ? Sb.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: rb ? Yb : null
          }
        } catch (Lb) {
          return Hb.b._error("Error building AVC Decoder Configuration Record:", Lb), null
        }
      },
      Nb = bb => {
        const Lb = [];
        Lb.push(bb.configurationVersion), Lb.push(bb.avcProfileIndication), Lb.push(bb.profileCompatibility), Lb.push(bb.avcLevelIndication), Lb.push(252 | 3 & bb.lengthSizeMinusOne), Lb.push(224 | 31 & bb.sequenceParameterSets.length);
        for (const Qb of bb.sequenceParameterSets) {
          const bb = Qb.byteLength;
          Lb.push(bb >> 8), Lb.push(255 & bb);
          for (let Yb = 0; Yb < bb; Yb++) Lb.push(Qb[Yb])
        }
        Lb.push(bb.pictureParameterSets.length);
        for (const Qb of bb.pictureParameterSets) {
          const bb = Qb.byteLength;
          Lb.push(bb >> 8), Lb.push(255 & bb);
          for (let Yb = 0; Yb < bb; Yb++) Lb.push(Qb[Yb])
        }
        if ((100 === bb.avcProfileIndication || 110 === bb.avcProfileIndication || 122 === bb.avcProfileIndication || 144 === bb.avcProfileIndication) && null !== bb.chromaFormat) {
          (0, Vb.L)(null !== bb.bitDepthLumaMinus8), (0, Vb.L)(null !== bb.bitDepthChromaMinus8), (0, Vb.L)(null !== bb.sequenceParameterSetExt), Lb.push(252 | 3 & bb.chromaFormat), Lb.push(248 | 7 & bb.bitDepthLumaMinus8), Lb.push(248 | 7 & bb.bitDepthChromaMinus8), Lb.push(bb.sequenceParameterSetExt.length);
          for (const Qb of bb.sequenceParameterSetExt) {
            const bb = Qb.byteLength;
            Lb.push(bb >> 8), Lb.push(255 & bb);
            for (let Yb = 0; Yb < bb; Yb++) Lb.push(Qb[Yb])
          }
        }
        return new Uint8Array(Lb)
      },
      sb = bb => {
        try {
          const Lb = (0, Vb.Zc)(bb);
          let Qb = 0;
          const Yb = Lb.getUint8(Qb++),
            Hb = Lb.getUint8(Qb++),
            Sb = Lb.getUint8(Qb++),
            rb = Lb.getUint8(Qb++),
            fb = 3 & Lb.getUint8(Qb++),
            mb = 31 & Lb.getUint8(Qb++),
            Ab = [];
          for (let Vb = 0; Vb < mb; Vb++) {
            const Yb = Lb.getUint16(Qb, !1);
            Qb += 2, Ab.push(bb.subarray(Qb, Qb + Yb)), Qb += Yb
          }
          const Fb = Lb.getUint8(Qb++),
            wb = [];
          for (let Vb = 0; Vb < Fb; Vb++) {
            const Yb = Lb.getUint16(Qb, !1);
            Qb += 2, wb.push(bb.subarray(Qb, Qb + Yb)), Qb += Yb
          }
          const Xb = {
            configurationVersion: Yb,
            avcProfileIndication: Hb,
            profileCompatibility: Sb,
            avcLevelIndication: rb,
            lengthSizeMinusOne: fb,
            sequenceParameterSets: Ab,
            pictureParameterSets: wb,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === Hb || 110 === Hb || 122 === Hb || 144 === Hb) && Qb + 4 <= bb.length) {
            const Yb = 3 & Lb.getUint8(Qb++),
              Vb = 7 & Lb.getUint8(Qb++),
              Hb = 7 & Lb.getUint8(Qb++),
              Sb = Lb.getUint8(Qb++);
            Xb.chromaFormat = Yb, Xb.bitDepthLumaMinus8 = Vb, Xb.bitDepthChromaMinus8 = Hb;
            const rb = [];
            for (let fb = 0; fb < Sb; fb++) {
              const Yb = Lb.getUint16(Qb, !1);
              Qb += 2, rb.push(bb.subarray(Qb, Qb + Yb)), Qb += Yb
            }
            Xb.sequenceParameterSetExt = rb
          }
          return Xb
        } catch (Lb) {
          return Hb.b._error("Error deserializing AVC Decoder Configuration Record:", Lb), null
        }
      },
      xb = {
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
      zb = bb => {
        try {
          const Lb = Tb(bb),
            Qb = new Ab.d(Lb);
          Qb.skipBits(1), Qb.skipBits(2);
          if (7 !== Qb.readBits(5)) return null;
          const Hb = Qb.readAlignedByte(),
            Sb = Qb.readAlignedByte(),
            rb = Qb.readAlignedByte();
          (0, Vb.qc)(Qb);
          let fb = 1,
            mb = 0,
            Fb = 0,
            wb = 0;
          if (100 === Hb || 110 === Hb || 122 === Hb || 244 === Hb || 44 === Hb || 83 === Hb || 86 === Hb || 118 === Hb || 128 === Hb) {
            fb = (0, Vb.qc)(Qb), 3 === fb && (wb = Qb.readBits(1)), mb = (0, Vb.qc)(Qb), Fb = (0, Vb.qc)(Qb), Qb.skipBits(1);
            if (Qb.readBits(1))
              for (let bb = 0; bb < (3 !== fb ? 8 : 12); bb++) {
                if (Qb.readBits(1)) {
                  const Lb = bb < 6 ? 16 : 64;
                  let Yb = 8,
                    Hb = 8;
                  for (let bb = 0; bb < Lb; bb++) {
                    if (0 !== Hb) {
                      Hb = (Yb + (0, Vb.tc)(Qb) + 256) % 256
                    }
                    Yb = 0 === Hb ? Yb : Hb
                  }
                }
              }
          }(0, Vb.qc)(Qb);
          const Xb = (0, Vb.qc)(Qb);
          if (0 === Xb)(0, Vb.qc)(Qb);
          else if (1 === Xb) {
            Qb.skipBits(1), (0, Vb.tc)(Qb), (0, Vb.tc)(Qb);
            const bb = (0, Vb.qc)(Qb);
            for (let Lb = 0; Lb < bb; Lb++)(0, Vb.tc)(Qb)
          }(0, Vb.qc)(Qb), Qb.skipBits(1);
          const Gb = (0, Vb.qc)(Qb),
            kb = (0, Vb.qc)(Qb),
            ib = 16 * (Gb + 1),
            ab = 16 * (kb + 1);
          let lb = ib,
            Nb = ab;
          const sb = Qb.readBits(1);
          sb || Qb.skipBits(1), Qb.skipBits(1);
          if (Qb.readBits(1)) {
            const bb = (0, Vb.qc)(Qb),
              Lb = (0, Vb.qc)(Qb),
              Yb = (0, Vb.qc)(Qb),
              Hb = (0, Vb.qc)(Qb);
            let Sb, rb;
            if (0 === (0 === wb ? fb : 0)) Sb = 1, rb = 2 - sb;
            else {
              Sb = 3 === fb ? 1 : 2, rb = (1 === fb ? 2 : 1) * (2 - sb)
            }
            lb -= Sb * (bb + Lb), Nb -= rb * (Yb + Hb)
          }
          let zb = 2,
            gb = 2,
            Jb = 2,
            eb = 0,
            Kb = {
              num: 1,
              den: 1
            },
            pb = null,
            Mb = null,
            ob = null,
            jb = null;
          const Ib = Qb.pos;
          if (Qb.readBits(1)) {
            if (Qb.readBits(1)) {
              const bb = Qb.readBits(8);
              if (255 === bb) Kb = {
                num: Qb.readBits(16),
                den: Qb.readBits(16)
              };
              else {
                const Lb = xb[bb];
                Lb && (Kb = Lb)
              }
            }
            Qb.readBits(1) && Qb.skipBits(1);
            if (Qb.readBits(1)) {
              Qb.skipBits(3), eb = Qb.readBits(1);
              Qb.readBits(1) && (zb = Qb.readBits(8), gb = Qb.readBits(8), Jb = Qb.readBits(8))
            }
            Qb.readBits(1) && ((0, Vb.qc)(Qb), (0, Vb.qc)(Qb));
            Qb.readBits(1) && (Qb.skipBits(32), Qb.skipBits(32), Qb.skipBits(1));
            const bb = Qb.readBits(1);
            bb && Pb(Qb);
            const Lb = Qb.readBits(1);
            Lb && Pb(Qb), (bb || Lb) && Qb.skipBits(1), Qb.skipBits(1), ob = Qb.pos, jb = Qb.readBits(1), jb && (Qb.skipBits(1), (0, Vb.qc)(Qb), (0, Vb.qc)(Qb), (0, Vb.qc)(Qb), (0, Vb.qc)(Qb), pb = (0, Vb.qc)(Qb), Mb = (0, Vb.qc)(Qb))
          }
          if (null === pb) {
            (0, Vb.L)(null === Mb);
            if (44 !== Hb && 86 !== Hb && 100 !== Hb && 110 !== Hb && 122 !== Hb && 244 !== Hb || !(16 & Sb)) {
              const bb = Gb + 1,
                Lb = (2 - sb) * (kb + 1),
                Qb = Yb.f.find((bb => bb.level >= rb)) ?? (0, Vb.Wb)(Yb.f),
                Hb = Math.min(Math.floor(Qb.maxDpbMbs / (bb * Lb)), 16);
              pb = Hb, Mb = Hb
            } else pb = 0, Mb = 0
          }
          return (0, Vb.L)(null !== Mb), {
            emulationUnpreventedBytes: Lb,
            profileIdc: Hb,
            constraintFlags: Sb,
            levelIdc: rb,
            frameMbsOnlyFlag: sb,
            chromaFormatIdc: fb,
            bitDepthLumaMinus8: mb,
            bitDepthChromaMinus8: Fb,
            codedWidth: ib,
            codedHeight: ab,
            displayWidth: lb,
            displayHeight: Nb,
            pixelAspectRatio: Kb,
            colourPrimaries: zb,
            matrixCoefficients: Jb,
            transferCharacteristics: gb,
            fullRangeFlag: eb,
            numReorderFrames: pb,
            maxDecFrameBuffering: Mb,
            vuiParametersFlagBitOffset: Ib,
            bitstreamRestrictionFlagBitOffset: ob,
            bitstreamRestrictionFlag: jb
          }
        } catch (Lb) {
          return Hb.b._error("Error parsing AVC SPS:", Lb), null
        }
      },
      Pb = bb => {
        const Lb = (0, Vb.qc)(bb);
        bb.skipBits(4), bb.skipBits(4);
        for (let Qb = 0; Qb <= Lb; Qb++)(0, Vb.qc)(bb), (0, Vb.qc)(bb), bb.skipBits(1);
        bb.skipBits(5), bb.skipBits(5), bb.skipBits(5), bb.skipBits(5)
      },
      gb = (bb, Lb) => {
        if (Lb.description) {
          const Qb = 3 & (0, Vb.$c)(Lb.description)[21];
          return Xb(bb, Qb + 1)
        }
        return wb(bb)
      },
      Jb = bb => bb >> 1 & 63,
      eb = bb => {
        try {
          const Lb = [],
            Qb = [],
            Yb = [],
            Sb = [];
          for (const Vb of wb(bb)) {
            const Hb = bb.subarray(Vb.offset, Vb.offset + Vb.length),
              rb = Jb(Hb[0]);
            rb === mb.VPS_NUT ? Lb.push(Hb) : rb === mb.SPS_NUT ? Qb.push(Hb) : rb === mb.PPS_NUT ? Yb.push(Hb) : rb !== mb.PREFIX_SEI_NUT && rb !== mb.SUFFIX_SEI_NUT || Sb.push(Hb)
          }
          if (0 === Qb.length || 0 === Yb.length) return null;
          const rb = (bb => {
            try {
              const Lb = new Ab.d(Tb(bb));
              Lb.skipBits(16), Lb.readBits(4);
              const Qb = Lb.readBits(3),
                Yb = Lb.readBits(1),
                {
                  general_profile_space: Hb,
                  general_tier_flag: Sb,
                  general_profile_idc: rb,
                  general_profile_compatibility_flags: fb,
                  general_constraint_indicator_flags: mb,
                  general_level_idc: Fb
                } = Kb(Lb, Qb);
              (0, Vb.qc)(Lb);
              const wb = (0, Vb.qc)(Lb);
              let Xb = 0;
              3 === wb && (Xb = Lb.readBits(1));
              const Gb = (0, Vb.qc)(Lb),
                kb = (0, Vb.qc)(Lb);
              let ib = Gb,
                ab = kb;
              if (Lb.readBits(1)) {
                const bb = (0, Vb.qc)(Lb),
                  Qb = (0, Vb.qc)(Lb),
                  Yb = (0, Vb.qc)(Lb),
                  Hb = (0, Vb.qc)(Lb);
                let Sb = 1,
                  rb = 1;
                const fb = 0 === Xb ? wb : 0;
                1 === fb ? (Sb = 2, rb = 2) : 2 === fb && (Sb = 2, rb = 1), ib -= (bb + Qb) * Sb, ab -= (Yb + Hb) * rb
              }
              const lb = (0, Vb.qc)(Lb),
                Nb = (0, Vb.qc)(Lb);
              (0, Vb.qc)(Lb);
              const sb = Lb.readBits(1);
              let xb = 0;
              for (let bb = sb ? 0 : Qb; bb <= Qb; bb++)(0, Vb.qc)(Lb), xb = (0, Vb.qc)(Lb), (0, Vb.qc)(Lb);
              (0, Vb.qc)(Lb), (0, Vb.qc)(Lb), (0, Vb.qc)(Lb), (0, Vb.qc)(Lb), (0, Vb.qc)(Lb), (0, Vb.qc)(Lb), Lb.readBits(1) && Lb.readBits(1) && pb(Lb), Lb.skipBits(1), Lb.skipBits(1), Lb.readBits(1) && (Lb.skipBits(4), Lb.skipBits(4), (0, Vb.qc)(Lb), (0, Vb.qc)(Lb), Lb.skipBits(1));
              const zb = (0, Vb.qc)(Lb);
              if (Mb(Lb, zb), Lb.readBits(1)) {
                const bb = (0, Vb.qc)(Lb);
                for (let Qb = 0; Qb < bb; Qb++)(0, Vb.qc)(Lb), Lb.skipBits(1)
              }
              Lb.skipBits(1), Lb.skipBits(1);
              let Pb = 2,
                gb = 2,
                Jb = 2,
                eb = 0,
                ob = 0,
                Ib = {
                  num: 1,
                  den: 1
                };
              if (Lb.readBits(1)) {
                const bb = jb(Lb, Qb);
                Ib = bb.pixelAspectRatio, Pb = bb.colourPrimaries, gb = bb.transferCharacteristics, Jb = bb.matrixCoefficients, eb = bb.fullRangeFlag, ob = bb.minSpatialSegmentationIdc
              }
              return {
                displayWidth: ib,
                displayHeight: ab,
                pixelAspectRatio: Ib,
                colourPrimaries: Pb,
                transferCharacteristics: gb,
                matrixCoefficients: Jb,
                fullRangeFlag: eb,
                maxDecFrameBuffering: xb + 1,
                spsMaxSubLayersMinus1: Qb,
                spsTemporalIdNestingFlag: Yb,
                generalProfileSpace: Hb,
                generalTierFlag: Sb,
                generalProfileIdc: rb,
                generalProfileCompatibilityFlags: fb,
                generalConstraintIndicatorFlags: mb,
                generalLevelIdc: Fb,
                chromaFormatIdc: wb,
                bitDepthLumaMinus8: lb,
                bitDepthChromaMinus8: Nb,
                minSpatialSegmentationIdc: ob
              }
            } catch (Lb) {
              return Hb.b._error("Error parsing HEVC SPS:", Lb), null
            }
          })(Qb[0]);
          if (!rb) return null;
          let fb = 0;
          if (Yb.length > 0) {
            const bb = Yb[0],
              Lb = new Ab.d(Tb(bb));
            Lb.skipBits(16), (0, Vb.qc)(Lb), (0, Vb.qc)(Lb), Lb.skipBits(1), Lb.skipBits(1), Lb.skipBits(3), Lb.skipBits(1), Lb.skipBits(1), (0, Vb.qc)(Lb), (0, Vb.qc)(Lb), (0, Vb.tc)(Lb), Lb.skipBits(1), Lb.skipBits(1), Lb.readBits(1) && (0, Vb.qc)(Lb), (0, Vb.tc)(Lb), (0, Vb.tc)(Lb), Lb.skipBits(1), Lb.skipBits(1), Lb.skipBits(1), Lb.skipBits(1);
            const Qb = Lb.readBits(1),
              Hb = Lb.readBits(1);
            fb = Qb || Hb ? Qb && !Hb ? 2 : !Qb && Hb ? 3 : 0 : 0
          }
          const Fb = [...Lb.length ? [{
            arrayCompleteness: 1,
            nalUnitType: mb.VPS_NUT,
            nalUnits: Lb
          }] : [], ...Qb.length ? [{
            arrayCompleteness: 1,
            nalUnitType: mb.SPS_NUT,
            nalUnits: Qb
          }] : [], ...Yb.length ? [{
            arrayCompleteness: 1,
            nalUnitType: mb.PPS_NUT,
            nalUnits: Yb
          }] : [], ...Sb.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Jb(Sb[0][0]),
            nalUnits: Sb
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: rb.generalProfileSpace,
            generalTierFlag: rb.generalTierFlag,
            generalProfileIdc: rb.generalProfileIdc,
            generalProfileCompatibilityFlags: rb.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: rb.generalConstraintIndicatorFlags,
            generalLevelIdc: rb.generalLevelIdc,
            minSpatialSegmentationIdc: rb.minSpatialSegmentationIdc,
            parallelismType: fb,
            chromaFormatIdc: rb.chromaFormatIdc,
            bitDepthLumaMinus8: rb.bitDepthLumaMinus8,
            bitDepthChromaMinus8: rb.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: rb.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: rb.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: Fb
          }
        } catch (Lb) {
          return Hb.b._error("Error building HEVC Decoder Configuration Record:", Lb), null
        }
      },
      Kb = (bb, Lb) => {
        const Qb = bb.readBits(2),
          Yb = bb.readBits(1),
          Vb = bb.readBits(5);
        let Hb = 0;
        for (let Ab = 0; Ab < 32; Ab++) Hb = Hb << 1 | bb.readBits(1);
        const Sb = new Uint8Array(6);
        for (let Ab = 0; Ab < 6; Ab++) Sb[Ab] = bb.readBits(8);
        const rb = bb.readBits(8),
          fb = [],
          mb = [];
        for (let Ab = 0; Ab < Lb; Ab++) fb.push(bb.readBits(1)), mb.push(bb.readBits(1));
        if (Lb > 0)
          for (let Ab = Lb; Ab < 8; Ab++) bb.skipBits(2);
        for (let Ab = 0; Ab < Lb; Ab++) fb[Ab] && bb.skipBits(88), mb[Ab] && bb.skipBits(8);
        return {
          general_profile_space: Qb,
          general_tier_flag: Yb,
          general_profile_idc: Vb,
          general_profile_compatibility_flags: Hb,
          general_constraint_indicator_flags: Sb,
          general_level_idc: rb
        }
      },
      pb = bb => {
        for (let Lb = 0; Lb < 4; Lb++)
          for (let Qb = 0; Qb < (3 === Lb ? 2 : 6); Qb++) {
            if (bb.readBits(1)) {
              const Qb = Math.min(64, 1 << 4 + (Lb << 1));
              Lb > 1 && (0, Vb.tc)(bb);
              for (let Lb = 0; Lb < Qb; Lb++)(0, Vb.tc)(bb)
            } else(0, Vb.qc)(bb)
          }
      },
      Mb = (bb, Lb) => {
        const Qb = [];
        for (let Yb = 0; Yb < Lb; Yb++) Qb[Yb] = ob(bb, Yb, Lb, Qb)
      },
      ob = (bb, Lb, Qb, Yb) => {
        let Hb = 0,
          Sb = 0,
          rb = 0;
        if (0 !== Lb && (Sb = bb.readBits(1)), Sb) {
          if (Lb === Qb) {
            rb = Lb - ((0, Vb.qc)(bb) + 1)
          } else rb = Lb - 1;
          bb.readBits(1), (0, Vb.qc)(bb);
          const Sb = Yb[rb] ?? 0;
          for (let Lb = 0; Lb <= Sb; Lb++) {
            bb.readBits(1) || bb.readBits(1)
          }
          Hb = Yb[rb]
        } else {
          const Lb = (0, Vb.qc)(bb),
            Qb = (0, Vb.qc)(bb);
          for (let Yb = 0; Yb < Lb; Yb++)(0, Vb.qc)(bb), bb.readBits(1);
          for (let Yb = 0; Yb < Qb; Yb++)(0, Vb.qc)(bb), bb.readBits(1);
          Hb = Lb + Qb
        }
        return Hb
      },
      jb = (bb, Lb) => {
        let Qb = 2,
          Yb = 2,
          Hb = 2,
          Sb = 0,
          rb = 0,
          fb = {
            num: 1,
            den: 1
          };
        if (bb.readBits(1)) {
          const Lb = bb.readBits(8);
          if (255 === Lb) fb = {
            num: bb.readBits(16),
            den: bb.readBits(16)
          };
          else {
            const bb = xb[Lb];
            bb && (fb = bb)
          }
        }
        return bb.readBits(1) && bb.readBits(1), bb.readBits(1) && (bb.readBits(3), Sb = bb.readBits(1), bb.readBits(1) && (Qb = bb.readBits(8), Yb = bb.readBits(8), Hb = bb.readBits(8))), bb.readBits(1) && ((0, Vb.qc)(bb), (0, Vb.qc)(bb)), bb.readBits(1), bb.readBits(1), bb.readBits(1), bb.readBits(1) && ((0, Vb.qc)(bb), (0, Vb.qc)(bb), (0, Vb.qc)(bb), (0, Vb.qc)(bb)), bb.readBits(1) && (bb.readBits(32), bb.readBits(32), bb.readBits(1) && (0, Vb.qc)(bb), bb.readBits(1) && Ib(bb, !0, Lb)), bb.readBits(1) && (bb.readBits(1), bb.readBits(1), bb.readBits(1), rb = (0, Vb.qc)(bb), (0, Vb.qc)(bb), (0, Vb.qc)(bb), (0, Vb.qc)(bb), (0, Vb.qc)(bb)), {
          pixelAspectRatio: fb,
          colourPrimaries: Qb,
          transferCharacteristics: Yb,
          matrixCoefficients: Hb,
          fullRangeFlag: Sb,
          minSpatialSegmentationIdc: rb
        }
      },
      Ib = (bb, Lb, Qb) => {
        let Yb = !1,
          Hb = !1,
          Sb = !1;
        Lb && (Yb = 1 === bb.readBits(1), Hb = 1 === bb.readBits(1), (Yb || Hb) && (Sb = 1 === bb.readBits(1), Sb && (bb.readBits(8), bb.readBits(5), bb.readBits(1), bb.readBits(5)), bb.readBits(4), bb.readBits(4), Sb && bb.readBits(4), bb.readBits(5), bb.readBits(5), bb.readBits(5)));
        for (let rb = 0; rb <= Qb; rb++) {
          let Lb = !0;
          1 === bb.readBits(1) || (Lb = 1 === bb.readBits(1));
          let Qb = !1;
          Lb ? (0, Vb.qc)(bb) : Qb = 1 === bb.readBits(1);
          let rb = 1;
          if (!Qb) {
            rb = (0, Vb.qc)(bb) + 1
          }
          Yb && Eb(bb, rb, Sb), Hb && Eb(bb, rb, Sb)
        }
      },
      Eb = (bb, Lb, Qb) => {
        for (let Yb = 0; Yb < Lb; Yb++)(0, Vb.qc)(bb), (0, Vb.qc)(bb), Qb && ((0, Vb.qc)(bb), (0, Vb.qc)(bb)), bb.readBits(1)
      },
      Ob = bb => {
        const Lb = [];
        Lb.push(bb.configurationVersion), Lb.push((3 & bb.generalProfileSpace) << 6 | (1 & bb.generalTierFlag) << 5 | 31 & bb.generalProfileIdc), Lb.push(bb.generalProfileCompatibilityFlags >>> 24 & 255), Lb.push(bb.generalProfileCompatibilityFlags >>> 16 & 255), Lb.push(bb.generalProfileCompatibilityFlags >>> 8 & 255), Lb.push(255 & bb.generalProfileCompatibilityFlags), Lb.push(...bb.generalConstraintIndicatorFlags), Lb.push(255 & bb.generalLevelIdc), Lb.push(240 | bb.minSpatialSegmentationIdc >> 8 & 15), Lb.push(255 & bb.minSpatialSegmentationIdc), Lb.push(252 | 3 & bb.parallelismType), Lb.push(252 | 3 & bb.chromaFormatIdc), Lb.push(248 | 7 & bb.bitDepthLumaMinus8), Lb.push(248 | 7 & bb.bitDepthChromaMinus8), Lb.push(bb.avgFrameRate >> 8 & 255), Lb.push(255 & bb.avgFrameRate), Lb.push((3 & bb.constantFrameRate) << 6 | (7 & bb.numTemporalLayers) << 3 | (1 & bb.temporalIdNested) << 2 | 3 & bb.lengthSizeMinusOne), Lb.push(255 & bb.arrays.length);
        for (const Qb of bb.arrays) {
          Lb.push((1 & Qb.arrayCompleteness) << 7 | 63 & Qb.nalUnitType), Lb.push(Qb.nalUnits.length >> 8 & 255), Lb.push(255 & Qb.nalUnits.length);
          for (const bb of Qb.nalUnits) {
            Lb.push(bb.length >> 8 & 255), Lb.push(255 & bb.length);
            for (let Qb = 0; Qb < bb.length; Qb++) Lb.push(bb[Qb])
          }
        }
        return new Uint8Array(Lb)
      },
      Bb = bb => {
        try {
          const Lb = (0, Vb.Zc)(bb);
          let Qb = 0;
          const Yb = Lb.getUint8(Qb++),
            Hb = Lb.getUint8(Qb++),
            Sb = Hb >> 6 & 3,
            rb = Hb >> 5 & 1,
            fb = 31 & Hb,
            mb = Lb.getUint32(Qb, !1);
          Qb += 4;
          const Ab = bb.subarray(Qb, Qb + 6);
          Qb += 6;
          const Fb = Lb.getUint8(Qb++),
            wb = (15 & Lb.getUint8(Qb++)) << 8 | Lb.getUint8(Qb++),
            Xb = 3 & Lb.getUint8(Qb++),
            Gb = 3 & Lb.getUint8(Qb++),
            Tb = 7 & Lb.getUint8(Qb++),
            kb = 7 & Lb.getUint8(Qb++),
            ib = Lb.getUint16(Qb, !1);
          Qb += 2;
          const ab = Lb.getUint8(Qb++),
            lb = ab >> 6 & 3,
            Nb = ab >> 3 & 7,
            sb = ab >> 2 & 1,
            xb = 3 & ab,
            zb = Lb.getUint8(Qb++),
            Pb = [];
          for (let Vb = 0; Vb < zb; Vb++) {
            const Yb = Lb.getUint8(Qb++),
              Vb = Yb >> 7 & 1,
              Hb = 63 & Yb,
              Sb = Lb.getUint16(Qb, !1);
            Qb += 2;
            const rb = [];
            for (let fb = 0; fb < Sb; fb++) {
              const Yb = Lb.getUint16(Qb, !1);
              Qb += 2, rb.push(bb.subarray(Qb, Qb + Yb)), Qb += Yb
            }
            Pb.push({
              arrayCompleteness: Vb,
              nalUnitType: Hb,
              nalUnits: rb
            })
          }
          return {
            configurationVersion: Yb,
            generalProfileSpace: Sb,
            generalTierFlag: rb,
            generalProfileIdc: fb,
            generalProfileCompatibilityFlags: mb,
            generalConstraintIndicatorFlags: Ab,
            generalLevelIdc: Fb,
            minSpatialSegmentationIdc: wb,
            parallelismType: Xb,
            chromaFormatIdc: Gb,
            bitDepthLumaMinus8: Tb,
            bitDepthChromaMinus8: kb,
            avgFrameRate: ib,
            constantFrameRate: lb,
            numTemporalLayers: Nb,
            temporalIdNested: sb,
            lengthSizeMinusOne: xb,
            arrays: Pb
          }
        } catch (Lb) {
          return Hb.b._error("Error deserializing HEVC Decoder Configuration Record:", Lb), null
        }
      };
    var hb;
    ! function(bb) {
      bb[bb.audAllowed = 0] = "audAllowed", bb[bb.beforeFirstVcl = 1] = "beforeFirstVcl", bb[bb.afterFirstVcl = 2] = "afterFirstVcl", bb[bb.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", bb[bb.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(hb || (hb = {}));
    const tb = {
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
      Cb = bb => {
        const Lb = new Ab.d(bb);
        if (2 !== Lb.readBits(2)) return null;
        const Qb = Lb.readBits(1),
          Hb = (Lb.readBits(1) << 1) + Qb;
        3 === Hb && Lb.skipBits(1);
        if (1 === Lb.readBits(1)) return null;
        if (0 !== Lb.readBits(1)) return null;
        Lb.skipBits(2);
        if (4817730 !== Lb.readBits(24)) return null;
        let Sb = 8;
        if (Hb >= 2) {
          Sb = Lb.readBits(1) ? 12 : 10
        }
        const rb = Lb.readBits(3);
        let fb = 0,
          mb = 0;
        if (7 !== rb) {
          if (mb = Lb.readBits(1), 1 === Hb || 3 === Hb) {
            const bb = Lb.readBits(1),
              Qb = Lb.readBits(1);
            fb = bb || Qb ? bb && !Qb ? 2 : 1 : 3, Lb.skipBits(1)
          } else fb = 1
        } else fb = 3, mb = 1;
        const Fb = (Lb.readBits(16) + 1) * (Lb.readBits(16) + 1);
        let wb = (0, Vb.Wb)(Yb.t).level;
        for (const Vb of Yb.t)
          if (Fb <= Vb.maxPictureSize) {
            wb = Vb.level;
            break
          } const Xb = tb[rb];
        return {
          profile: Hb,
          level: wb,
          bitDepth: Sb,
          chromaSubsampling: fb,
          videoFullRangeFlag: mb,
          colourPrimaries: Xb?.colourPrimaries ?? 2,
          transferCharacteristics: Xb?.transferCharacteristics ?? 2,
          matrixCoefficients: Xb?.matrixCoefficients ?? 2
        }
      },
      qb = function*(bb) {
        const Lb = new Ab.d(bb),
          Qb = () => {
            let bb = 0;
            for (let Qb = 0; Qb < 8; Qb++) {
              const Yb = Lb.readAlignedByte();
              if (bb += (127 & Yb) * 2 ** (7 * Qb), !(128 & Yb)) break;
              if (7 === Qb && 128 & Yb) return null
            }
            return bb > 2 ** 32 - 1 ? null : bb
          };
        for (; Lb.getBitsLeft() >= 8;) {
          Lb.skipBits(1);
          const Yb = Lb.readBits(4),
            Hb = Lb.readBits(1),
            Sb = Lb.readBits(1);
          let rb;
          if (Lb.skipBits(1), Hb && Lb.skipBits(8), Sb) {
            const bb = Qb();
            if (null === bb) return;
            rb = bb
          } else rb = Math.floor(Lb.getBitsLeft() / 8);
          (0, Vb.L)(Lb.pos % 8 === 0), yield {
            type: Yb,
            data: bb.subarray(Lb.pos / 8, Lb.pos / 8 + rb)
          }, Lb.skipBits(8 * rb)
        }
      },
      ub = bb => {
        for (const {
            type: Lb,
            data: Qb
          }
          of qb(bb)) {
          if (1 !== Lb) continue;
          const bb = new Ab.d(Qb),
            Yb = bb.readBits(3),
            Vb = (bb.readBits(1), bb.readBits(1));
          let Hb = 0,
            Sb = 0,
            rb = 0;
          if (Vb) Hb = bb.readBits(5);
          else {
            let Lb = 0;
            if (bb.readBits(1)) {
              bb.skipBits(32), bb.skipBits(32);
              if (bb.readBits(1)) {
                let Lb = 0;
                for (; Lb < 32 && !bb.readBits(1);) Lb++;
                Lb < 32 && bb.skipBits(Lb)
              }
              Lb = bb.readBits(1), Lb && (rb = bb.readBits(5), bb.skipBits(32), bb.skipBits(5), bb.skipBits(5))
            }
            const Qb = bb.readBits(1),
              Yb = bb.readBits(5);
            for (let Vb = 0; Vb <= Yb; Vb++) {
              bb.skipBits(12);
              const Yb = bb.readBits(5);
              if (0 === Vb && (Hb = Yb), Yb > 7) {
                const Lb = bb.readBits(1);
                0 === Vb && (Sb = Lb)
              }
              if (Lb) {
                if (bb.readBits(1)) {
                  const Lb = rb + 1;
                  bb.skipBits(Lb), bb.skipBits(Lb), bb.skipBits(1)
                }
              }
              if (Qb) {
                bb.readBits(1) && bb.skipBits(4)
              }
            }
          }
          const fb = bb.readBits(4),
            mb = bb.readBits(4),
            Fb = fb + 1;
          bb.skipBits(Fb);
          const wb = mb + 1;
          bb.skipBits(wb);
          let Xb = 0;
          if (Xb = Vb ? 0 : bb.readBits(1), Xb && (bb.skipBits(4), bb.skipBits(3)), bb.skipBits(1), bb.skipBits(1), bb.skipBits(1), !Vb) {
            bb.skipBits(1), bb.skipBits(1), bb.skipBits(1), bb.skipBits(1);
            const Lb = bb.readBits(1);
            Lb && (bb.skipBits(1), bb.skipBits(1));
            let Qb = 0;
            if (Qb = bb.readBits(1) ? 2 : bb.readBits(1), Qb > 0) {
              bb.readBits(1) || bb.skipBits(1)
            }
            Lb && bb.skipBits(3)
          }
          bb.skipBits(1), bb.skipBits(1), bb.skipBits(1);
          const Gb = bb.readBits(1);
          let Tb = 8;
          if (2 === Yb && Gb) {
            Tb = bb.readBits(1) ? 12 : 10
          } else Yb <= 2 && (Tb = Gb ? 10 : 8);
          let kb = 0;
          1 !== Yb && (kb = bb.readBits(1));
          let ib = 2,
            ab = 2,
            lb = 2;
          bb.readBits(1) && (ib = bb.readBits(8), ab = bb.readBits(8), lb = bb.readBits(8));
          let Nb = 0,
            sb = 1,
            xb = 1,
            zb = 0;
          return kb ? Nb = bb.readBits(1) : 1 === ib && 13 === ab && 0 === lb ? (Nb = 1, sb = 0, xb = 0) : (Nb = bb.readBits(1), 0 === Yb ? (sb = 1, xb = 1) : 1 === Yb ? (sb = 0, xb = 0) : 12 === Tb ? (sb = bb.readBits(1), xb = sb ? bb.readBits(1) : 0) : (sb = 1, xb = 0), sb && xb && (zb = bb.readBits(2))), {
            profile: Yb,
            level: Hb,
            tier: Sb,
            bitDepth: Tb,
            monochrome: kb,
            chromaSubsamplingX: sb,
            chromaSubsamplingY: xb,
            chromaSamplePosition: zb,
            videoFullRangeFlag: Nb,
            colourPrimaries: ib,
            transferCharacteristics: ab,
            matrixCoefficients: lb
          }
        }
        return null
      },
      cb = bb => 2 !== bb.colourPrimaries || 2 !== bb.transferCharacteristics || 2 !== bb.matrixCoefficients,
      yb = bb => {
        const Lb = (0, Vb.Zc)(bb),
          Qb = Lb.getUint8(9),
          Yb = Lb.getUint16(10, !0),
          Hb = Lb.getUint32(12, !0),
          Sb = Lb.getInt16(16, !0),
          rb = Lb.getUint8(18);
        let fb = null;
        return rb && (fb = bb.subarray(19, 21 + Qb)), {
          outputChannelCount: Qb,
          preSkip: Yb,
          inputSampleRate: Hb,
          outputGain: Sb,
          channelMappingFamily: rb,
          channelMappingTable: fb
        }
      },
      Wb = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      Db = bb => {
        const Lb = bb[0] >> 3,
          Qb = 3 & bb[0];
        let Yb;
        return Yb = 0 === Qb ? 1 : 1 === Qb || 2 === Qb ? 2 : 63 & bb[1], {
          durationInSamples: Wb[Lb] * Yb
        }
      },
      Ub = bb => {
        if (bb.length < 7) throw new Error("Setup header is too short.");
        if (5 !== bb[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...bb.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const Lb = bb.length,
          Qb = new Uint8Array(Lb);
        for (let Ab = 0; Ab < Lb; Ab++) Qb[Ab] = bb[Lb - 1 - Ab];
        const Yb = new Ab.d(Qb);
        let Vb = 0;
        for (; Yb.getBitsLeft() > 97;)
          if (1 === Yb.readBits(1)) {
            Vb = Yb.pos;
            break
          } if (0 === Vb) throw new Error("Invalid Setup header: framing bit not found.");
        let Hb = 0,
          Sb = !1,
          rb = 0;
        for (; Yb.getBitsLeft() >= 97;) {
          const bb = Yb.pos,
            Lb = Yb.readBits(8),
            Qb = Yb.readBits(16),
            Vb = Yb.readBits(16);
          if (Lb > 63 || 0 !== Qb || 0 !== Vb) {
            Yb.pos = bb;
            break
          }
          if (Yb.skipBits(1), Hb++, Hb > 64) break;
          Yb.clone().readBits(6) + 1 === Hb && (Sb = !0, rb = Hb)
        }
        if (!Sb) throw new Error("Invalid Setup header: mode header not found.");
        if (rb > 63) throw new Error(`Unsupported mode count: ${rb}.`);
        const fb = rb;
        Yb.pos = 0, Yb.skipBits(Vb);
        const mb = Array(fb).fill(0);
        for (let Ab = fb - 1; Ab >= 0; Ab--) Yb.skipBits(40), mb[Ab] = Yb.readBits(1);
        return {
          modeBlockflags: mb
        }
      },
      Zb = (bb, Lb, Qb) => {
        switch (bb) {
          case "avc":
            for (const bb of ((bb, Lb) => {
                if (Lb.description) {
                  const Qb = 3 & (0, Vb.$c)(Lb.description)[4];
                  return Xb(bb, Qb + 1)
                }
                return wb(bb)
              })(Qb, Lb)) {
              const Lb = Qb[bb.offset],
                Yb = Gb(Lb);
              if (Yb >= fb.NON_IDR_SLICE && Yb <= fb.SLICE_DPC) return "delta";
              if (Yb === fb.IDR) return "key";
              if (Yb === fb.SEI && !(0, Vb.ub)()) {
                const Lb = Qb.subarray(bb.offset, bb.offset + bb.length),
                  Yb = Tb(Lb);
                let Hb = 1;
                do {
                  let bb = 0;
                  for (;;) {
                    const Lb = Yb[Hb++];
                    if (void 0 === Lb) break;
                    if (bb += Lb, Lb < 255) break
                  }
                  let Lb = 0;
                  for (;;) {
                    const bb = Yb[Hb++];
                    if (void 0 === bb) break;
                    if (Lb += bb, bb < 255) break
                  }
                  if (bb === 6) {
                    const bb = new Ab.d(Yb);
                    bb.pos = 8 * Hb;
                    const Lb = (0, Vb.qc)(bb),
                      Qb = bb.readBits(1);
                    if (0 === Lb && 1 === Qb) return "key"
                  }
                  Hb += Lb
                } while (Hb < Yb.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const bb of gb(Qb, Lb)) {
              const Lb = Jb(Qb[bb.offset]);
              if (Lb < mb.BLA_W_LP) return "delta";
              if (Lb <= mb.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & Qb[0]) ? "key" : "delta";
          case "vp9": {
            const bb = new Ab.d(Qb);
            if (2 !== bb.readBits(2)) return null;
            const Lb = bb.readBits(1);
            3 === (bb.readBits(1) << 1) + Lb && bb.skipBits(1);
            if (bb.readBits(1)) return null;
            return 0 === bb.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let bb = !1;
            for (const {
                type: Lb,
                data: Yb
              }
              of qb(Qb))
              if (1 === Lb) {
                const Lb = new Ab.d(Yb);
                Lb.skipBits(4), bb = !!Lb.readBits(1)
              } else if (3 === Lb || 6 === Lb || 7 === Lb) {
              if (bb) return "key";
              const Lb = new Ab.d(Yb);
              if (Lb.readBits(1)) return null;
              return 0 === Lb.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, Vb.K)(bb), (0, Vb.L)(!1)
        }
      };
    var nb;
    ! function(bb) {
      bb[bb.STREAMINFO = 0] = "STREAMINFO", bb[bb.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", bb[bb.PICTURE = 6] = "PICTURE"
    }(nb || (nb = {}));
    const vb = (bb, Lb, Qb) => {
        const Yb = [bb],
          Hb = Vb.Tc.encode(Fb.d);
        let Sb = new Uint8Array(4 + Hb.length),
          rb = new DataView(Sb.buffer);
        rb.setUint32(0, Hb.length, !0), Sb.set(Hb, 4), Yb.push(Sb);
        const fb = [],
          mb = (bb, Lb) => {
            const Qb = `${bb}=${Lb}`,
              Hb = Vb.Tc.encode(Qb);
            Sb = new Uint8Array(4 + Hb.length), rb = new DataView(Sb.buffer), rb.setUint32(0, Hb.length, !0), Sb.set(Hb, 4), Yb.push(Sb), fb.push(bb)
          };
        for (const {
            key: Fb,
            value: Tb
          }
          of(0, Vb.Vb)(Lb)) switch (Fb) {
          case "title":
            mb("TITLE", Tb);
            break;
          case "description":
            mb("DESCRIPTION", Tb);
            break;
          case "artist":
            mb("ARTIST", Tb);
            break;
          case "album":
            mb("ALBUM", Tb);
            break;
          case "albumArtist":
            mb("ALBUMARTIST", Tb);
            break;
          case "genre":
            mb("GENRE", Tb);
            break;
          case "date":
            mb("DATE", Tb.toISOString().slice(0, 10));
            break;
          case "comment":
            mb("COMMENT", Tb);
            break;
          case "lyrics":
            mb("LYRICS", Tb);
            break;
          case "trackNumber":
            mb("TRACKNUMBER", Tb.toString());
            break;
          case "tracksTotal":
            mb("TRACKTOTAL", Tb.toString());
            break;
          case "discNumber":
            mb("DISCNUMBER", Tb.toString());
            break;
          case "discsTotal":
            mb("DISCTOTAL", Tb.toString());
            break;
          case "beatsPerMinute":
            mb("BPM", Tb.toString());
            break;
          case "images":
            if (!Qb) break;
            for (const bb of Tb) {
              const Lb = "coverFront" === bb.kind ? 3 : "coverBack" === bb.kind ? 4 : 0,
                Qb = new Uint8Array(bb.mimeType.length);
              for (let Vb = 0; Vb < bb.mimeType.length; Vb++) Qb[Vb] = bb.mimeType.charCodeAt(Vb);
              const Yb = Vb.Tc.encode(bb.description ?? ""),
                Hb = new Uint8Array(8 + Qb.length + 4 + Yb.length + 16 + 4 + bb.data.length),
                Sb = (0, Vb.Zc)(Hb);
              Sb.setUint32(0, Lb, !1), Sb.setUint32(4, Qb.length, !1), Hb.set(Qb, 8), Sb.setUint32(8 + Qb.length, Yb.length, !1), Hb.set(Yb, 12 + Qb.length), Sb.setUint32(28 + Qb.length + Yb.length, bb.data.length, !1), Hb.set(bb.data, 32 + Qb.length + Yb.length);
              mb("METADATA_BLOCK_PICTURE", (0, Vb.N)(Hb))
            }
            break;
          case "raw":
            break;
          default:
            (0, Vb.K)(Fb)
        }
        if (Lb.raw)
          for (const Vb in Lb.raw) {
            const bb = Lb.raw[Vb] ?? Lb.raw[Vb.toLowerCase()];
            if ("vendor" !== Vb && null != bb && !fb.includes(Vb))
              if ("string" === typeof bb) mb(Vb, bb);
              else if (Array.isArray(bb)) {
              if (bb.every((bb => "string" === typeof bb)))
                for (const Lb of bb) mb(Vb, Lb)
            }
          }
        const Ab = new Uint8Array(4);
        (0, Vb.Zc)(Ab).setUint32(0, fb.length, !0), Yb.splice(2, 0, Ab);
        const wb = Yb.reduce(((bb, Lb) => bb + Lb.length), 0),
          Xb = new Uint8Array(wb);
        let Gb = 0;
        for (const Vb of Yb) Xb.set(Vb, Gb), Gb += Vb.length;
        return Xb
      },
      Rb = bb => {
        if (bb.length < 7) return null;
        if (11 !== bb[0] || 119 !== bb[1]) return null;
        const Lb = new Ab.d(bb);
        Lb.skipBits(16), Lb.skipBits(16);
        const Qb = Lb.readBits(2);
        if (3 === Qb) return null;
        const Yb = Lb.readBits(6),
          Vb = Lb.readBits(5);
        if (Vb > 8) return null;
        const Hb = Lb.readBits(3),
          Sb = Lb.readBits(3);
        0 !== (1 & Sb) && 1 !== Sb && Lb.skipBits(2), 0 !== (4 & Sb) && Lb.skipBits(2), 2 === Sb && Lb.skipBits(2);
        return {
          fscod: Qb,
          bsid: Vb,
          bsmod: Hb,
          acmod: Sb,
          lfeon: Lb.readBits(1),
          bitRateCode: Math.floor(Yb / 2)
        }
      },
      db = new Uint8Array([5, 4, 65, 67, 45, 51]),
      bL = new Uint8Array([5, 4, 69, 65, 67, 51]),
      LL = [1, 2, 3, 6],
      QL = bb => {
        if (bb.length < 6) return null;
        if (11 !== bb[0] || 119 !== bb[1]) return null;
        const Lb = new Ab.d(bb);
        Lb.skipBits(16);
        const Qb = Lb.readBits(2);
        if (Lb.skipBits(3), 0 !== Qb && 2 !== Qb) return null;
        const Yb = Lb.readBits(11),
          Vb = Lb.readBits(2);
        let Hb, fb = 0;
        3 === Vb ? (fb = Lb.readBits(2), Hb = 3) : Hb = Lb.readBits(2);
        const mb = Lb.readBits(3),
          Fb = Lb.readBits(1),
          wb = Lb.readBits(5);
        if (wb < 11 || wb > 16) return null;
        const Xb = LL[Hb];
        let Gb;
        Gb = Vb < 3 ? Sb[Vb] / 1e3 : rb[fb] / 1e3;
        return {
          dataRate: Math.round((Yb + 1) * Gb / (16 * Xb)),
          substreams: [{
            fscod: Vb,
            fscod2: fb,
            bsid: wb,
            bsmod: 0,
            acmod: mb,
            lfeon: Fb,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      YL = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      VL = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      HL = [16, 16, 20, 20, 0, 24, 24, 0],
      SL = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      rL = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      fL = [32e3, 44100, 48e3, 0],
      mL = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      AL = [512, 1024, 2048, 4096],
      FL = bb => {
        const Lb = wL(bb),
          Qb = (0, Vb.Zc)(bb);
        let Yb = Lb ? 4 * Math.ceil(Lb.frameSize / 4) : 0,
          Hb = null;
        for (; Yb + 4 <= bb.length && 1683496997 === Qb.getUint32(Yb);) {
          const Lb = XL(bb.subarray(Yb));
          if (!Lb) break;
          Hb ??= Lb, Yb += Lb.frameSize
        }
        if (Lb) return {
          frameSize: Hb ? Yb : Lb.frameSize,
          sampleRate: Lb.sampleRate,
          numberOfChannels: Lb.numberOfChannels,
          sampleCount: Lb.sampleCount,
          channelLayout: Lb.channelLayout,
          pcmResolution: Lb.pcmResolution,
          bitRate: Lb.bitRate,
          core: Lb,
          hasExtensions: null !== Hb
        };
        if (!Hb?.asset) return null;
        const {
          asset: Sb
        } = Hb;
        return {
          frameSize: Yb,
          sampleRate: Sb.sampleRate,
          numberOfChannels: Sb.numberOfChannels,
          sampleCount: Sb.sampleCount,
          channelLayout: Sb.channelLayout,
          pcmResolution: Sb.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      wL = bb => {
        if (bb.length < 18) return null;
        if (127 !== bb[0] || 254 !== bb[1] || 128 !== bb[2] || 1 !== bb[3]) return null;
        const Lb = new Ab.d(bb);
        if (Lb.skipBits(32), Lb.skipBits(1), 31 !== Lb.readBits(5)) return null;
        const Qb = Lb.readBits(1),
          Yb = Lb.readBits(7) + 1;
        if (Yb % 8 !== 0) return null;
        const Vb = Lb.readBits(14) + 1;
        if (Vb < 96) return null;
        const Hb = Lb.readBits(6);
        if (Hb >= SL.length) return null;
        const Sb = YL[Lb.readBits(4)];
        if (0 === Sb) return null;
        const rb = VL[Lb.readBits(5)];
        if (0 !== Lb.readBits(1)) return null;
        Lb.skipBits(4), Lb.skipBits(5);
        const fb = Lb.readBits(2);
        if (3 === fb) return null;
        Lb.skipBits(1), Qb && Lb.skipBits(16), Lb.skipBits(7);
        const mb = HL[Lb.readBits(3)];
        if (0 === mb) return null;
        const Fb = 0 !== fb;
        return {
          frameSize: Vb,
          sampleRate: Sb,
          numberOfChannels: SL[Hb] + (Fb ? 1 : 0),
          sampleCount: 32 * Yb,
          channelLayout: rL[Hb] | (Fb ? 8 : 0),
          amode: Hb,
          lfePresent: Fb,
          bitRate: rb,
          pcmResolution: mb
        }
      },
      XL = bb => {
        if (bb.length < 10) return null;
        if (100 !== bb[0] || 88 !== bb[1] || 32 !== bb[2] || 37 !== bb[3]) return null;
        const Lb = new Ab.d(bb);
        Lb.skipBits(32), Lb.skipBits(8);
        const Qb = Lb.readBits(2),
          Yb = Lb.readBits(1),
          Hb = 8 + 4 * Yb,
          Sb = 16 + 4 * Yb;
        Lb.skipBits(Hb);
        const rb = Lb.readBits(Sb) + 1,
          fb = {
            frameSize: rb,
            asset: null
          };
        if (!Lb.readBits(1)) return fb;
        const mb = fL[Lb.readBits(2)],
          Fb = 512 * (Lb.readBits(3) + 1);
        Lb.readBits(1) && Lb.skipBits(36);
        const wb = Lb.readBits(3) + 1,
          Xb = Lb.readBits(3) + 1,
          Gb = [];
        for (let Vb = 0; Vb < wb; Vb++) Gb.push(Lb.readBits(Qb + 1));
        for (const Ab of Gb) Lb.skipBits(8 * (0, Vb.kc)(Ab));
        if (Lb.readBits(1)) {
          Lb.skipBits(2);
          const bb = Lb.readBits(2) + 1 << 2,
            Qb = Lb.readBits(2) + 1;
          Lb.skipBits(Qb * bb)
        }
        for (let Vb = 0; Vb < Xb; Vb++) Lb.skipBits(Sb);
        Lb.skipBits(9), Lb.skipBits(3), Lb.readBits(1) && Lb.skipBits(4), Lb.readBits(1) && Lb.skipBits(24), Lb.readBits(1) && Lb.skipBits(8 * (Lb.readBits(10) + 1));
        const Tb = Lb.readBits(5) + 1,
          kb = mL[Lb.readBits(4)],
          ib = Lb.readBits(8) + 1;
        let ab = 0;
        if (Lb.readBits(1) && (ib > 2 && Lb.skipBits(1), ib > 6 && Lb.skipBits(1), Lb.readBits(1))) {
          const bb = Lb.readBits(2) + 1 << 2;
          ab = Lb.readBits(bb)
        }
        return 0 === mb || Lb.getBitsLeft() < 0 ? fb : {
          frameSize: rb,
          asset: {
            sampleRate: kb,
            numberOfChannels: ib,
            sampleCount: Math.round(Fb * kb / mb),
            channelLayout: ab,
            pcmResolution: Tb
          }
        }
      },
      GL = bb => {
        const Lb = new Uint8Array(20),
          Qb = (0, Vb.Zc)(Lb);
        Qb.setUint32(0, bb.sampleRate), Qb.setUint32(4, bb.bitRate), Qb.setUint32(8, bb.bitRate), Lb[12] = bb.pcmResolution;
        const Yb = bb.core && !bb.hasExtensions ? 1 : 0,
          Hb = new Ab.d(Lb);
        return Hb.seekToByte(13), Hb.writeBits(2, Math.max(AL.indexOf(bb.sampleCount), 0)), Hb.writeBits(5, Yb), Hb.writeBits(1, bb.core?.lfePresent ? 1 : 0), Hb.writeBits(6, bb.core?.amode ?? 0), Hb.writeBits(14, bb.core ? bb.core.frameSize - 1 : 0), Hb.writeBits(1, 0), Hb.writeBits(3, 0), Hb.writeBits(16, bb.channelLayout), Hb.writeBits(1, 0), Hb.writeBits(1, 0), Hb.writeBits(1, 0), Hb.writeBits(5, 0), Lb
      }
  },
  43745: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      B: () => lb,
      F: () => xb,
      J: () => sb,
      N: () => Nb,
      P: () => pb,
      T: () => Kb,
      U: () => eb,
      Y: () => Jb,
      ab: () => hb,
      b: () => fb,
      db: () => tb,
      eb: () => Ob,
      f: () => Ab,
      g: () => rb,
      j: () => Pb,
      m: () => Sb,
      n: () => mb,
      p: () => Hb,
      t: () => wb,
      x: () => zb
    });
    var Yb = Qb(43750),
      Vb = Qb(43721);
    const Hb = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      Sb = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      rb = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      fb = [...rb, ...Sb],
      mb = ["webvtt"],
      Ab = [{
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
      Fb = [{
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
      wb = [{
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
      Xb = [{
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
      Gb = ".01.01.01.01.00",
      Tb = ".0.110.01.01.01.0",
      kb = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      ib = ["dtsc", "dtsh", "dtsl", "dtse"],
      ab = [{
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
      lb = (bb, Lb, Qb, Yb, Hb) => {
        if ("avc" === bb) {
          const bb = 100,
            Hb = Math.ceil(Lb / 16) * Math.ceil(Qb / 16),
            Sb = Ab.find((bb => Hb <= bb.maxMacroblocks && Yb <= bb.maxBitrate)) ?? (0, Vb.Wb)(Ab),
            rb = Sb ? Sb.level : 0;
          return `avc1.${bb.toString(16).padStart(2,"0")}${"00"}${rb.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === bb) {
          const bb = "",
            Hb = 1,
            Sb = "6",
            rb = Lb * Qb,
            fb = Fb.find((bb => rb <= bb.maxPictureSize && Yb <= bb.maxBitrate)) ?? (0, Vb.Wb)(Fb),
            mb = "B0";
          return `hev1.${bb}${Hb}.${Sb}.${fb.tier}${fb.level}.${mb}`
        }
        if ("vp8" === bb) return "vp8";
        if ("vp9" === bb) {
          const bb = Lb * Qb,
            Hb = "08";
          return `vp09.${"00"}.${(wb.find((Lb=>bb<=Lb.maxPictureSize&&Yb<=Lb.maxBitrate))??(0,Vb.Wb)(wb)).level.toString().padStart(2,"0")}.${Hb}`
        }
        if ("av1" === bb) {
          const bb = 0,
            Hb = Lb * Qb,
            Sb = Xb.find((bb => Hb <= bb.maxPictureSize && Yb <= bb.maxBitrate)) ?? (0, Vb.Wb)(Xb),
            rb = "08";
          return `av01.${bb}.${Sb.level.toString().padStart(2,"0")}${Sb.tier}.${rb}`
        }
        if ("prores" === bb) {
          const bb = 2073600,
            Vb = Math.pow(Lb * Qb / bb, .95),
            Sb = ab.filter((bb => bb.alpha === Hb));
          let rb = Sb[0].fourCc,
            fb = 1 / 0;
          for (const {
              fourCc: Lb,
              bitrate: Qb
            }
            of Sb) {
            const bb = Math.abs(Qb * Vb - Yb);
            bb < fb && (fb = bb, rb = Lb)
          }
          return rb
        }
        throw (0, Vb.K)(bb), new TypeError(`Unhandled codec '${String(bb)}'.`)
      },
      Nb = bb => {
        const Lb = bb.split(".");
        return [1, 1, Number(Lb[1]), 2, 1, Number(Lb[2]), 3, 1, Number(Lb[3]), 4, 1, Lb[4] ? Number(Lb[4]) : 1]
      },
      sb = bb => {
        const Lb = bb.split("."),
          Qb = Number(Lb[1]),
          Yb = Lb[2],
          Vb = (Qb << 5) + Number(Yb.slice(0, -1)),
          Hb = "H" === Yb.slice(-1) ? 1 : 0,
          Sb = Number(Lb[3]);
        return [129, Vb, (Hb << 7) + ((8 === Sb ? 0 : 1) << 6) + ((12 === Sb ? 1 : 0) << 5) + ((Lb[4] ? Number(Lb[4]) : 0) << 4) + ((Lb[5] ? Number(Lb[5][0]) : 1) << 3) + ((Lb[5] ? Number(Lb[5][1]) : 1) << 2) + (Lb[5] ? Number(Lb[5][2]) : 0), 0]
      },
      xb = bb => {
        const {
          codec: Lb,
          codecDescription: Qb,
          colorSpace: Hb,
          avcCodecInfo: Sb,
          hevcCodecInfo: rb,
          vp9CodecInfo: fb,
          av1CodecInfo: mb,
          proresFormat: Ab
        } = bb;
        if ("avc" === Lb) {
          if ((0, Vb.L)(null !== bb.avcType), Sb) {
            const Lb = new Uint8Array([Sb.avcProfileIndication, Sb.profileCompatibility, Sb.avcLevelIndication]);
            return `avc${bb.avcType}.${(0,Vb.Q)(Lb)}`
          }
          if (!Qb || Qb.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${bb.avcType}.${(0,Vb.Q)(Qb.subarray(1,4))}`
        }
        if ("hevc" === Lb) {
          let bb, Lb, Yb, Hb, Sb, fb;
          if (rb) bb = rb.generalProfileSpace, Lb = rb.generalProfileIdc, Yb = (0, Vb.xc)(rb.generalProfileCompatibilityFlags), Hb = rb.generalTierFlag, Sb = rb.generalLevelIdc, fb = [...rb.generalConstraintIndicatorFlags];
          else {
            if (!Qb || Qb.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const rb = (0, Vb.Zc)(Qb),
              mb = rb.getUint8(1);
            bb = mb >> 6 & 3, Lb = 31 & mb, Yb = (0, Vb.xc)(rb.getUint32(2)), Hb = mb >> 5 & 1, Sb = rb.getUint8(12), fb = [];
            for (let bb = 0; bb < 6; bb++) fb.push(rb.getUint8(6 + bb))
          }
          let mb = "hev1.";
          for (mb += ["", "A", "B", "C"][bb] + Lb, mb += ".", mb += Yb.toString(16).toUpperCase(), mb += ".", mb += 0 === Hb ? "L" : "H", mb += Sb; fb.length > 0 && 0 === fb[fb.length - 1];) fb.pop();
          return fb.length > 0 && (mb += ".", mb += fb.map((bb => bb.toString(16).toUpperCase())).join(".")), mb
        }
        if ("vp8" === Lb) return "vp8";
        if ("vp9" === Lb) {
          if (!fb) {
            const Lb = bb.width * bb.height;
            let Qb = (0, Vb.Wb)(wb).level;
            for (const bb of wb)
              if (Lb <= bb.maxPictureSize) {
                Qb = bb.level;
                break
              } return `vp09.00.${Qb.toString().padStart(2,"0")}.08`
          }
          let Lb = `vp09.${fb.profile.toString().padStart(2,"0")}.${fb.level.toString().padStart(2,"0")}.${fb.bitDepth.toString().padStart(2,"0")}.${fb.chromaSubsampling.toString().padStart(2,"0")}`;
          return Lb += `.${fb.colourPrimaries.toString().padStart(2,"0")}.${fb.transferCharacteristics.toString().padStart(2,"0")}.${fb.matrixCoefficients.toString().padStart(2,"0")}.${fb.videoFullRangeFlag.toString().padStart(2,"0")}`, Lb.endsWith(Gb) && (Lb = Lb.slice(0, -15)), Lb
        }
        if ("av1" === Lb) {
          if (!mb) {
            const Lb = bb.width * bb.height;
            let Qb = (0, Vb.Wb)(wb).level;
            for (const bb of wb)
              if (Lb <= bb.maxPictureSize) {
                Qb = bb.level;
                break
              } return `av01.0.${Qb.toString().padStart(2,"0")}M.08`
          }
          const Lb = mb.profile,
            Qb = mb.level.toString().padStart(2, "0"),
            Sb = mb.tier ? "H" : "M",
            rb = mb.bitDepth.toString().padStart(2, "0"),
            fb = mb.monochrome ? "1" : "0",
            Ab = 100 * mb.chromaSubsamplingX + 10 * mb.chromaSubsamplingY + 1 * (mb.chromaSubsamplingX && mb.chromaSubsamplingY ? mb.chromaSamplePosition : 0);
          let Fb, Xb, Gb, kb;
          (0, Yb.u)(mb) ? (Fb = mb.colourPrimaries, Xb = mb.transferCharacteristics, Gb = mb.matrixCoefficients, kb = mb.videoFullRangeFlag) : (Fb = Hb?.primaries ? Vb.h[Hb.primaries] : 1, Xb = Hb?.transfer ? Vb.x[Hb.transfer] : 1, Gb = Hb?.matrix ? Vb.q[Hb.matrix] : 1, kb = Hb?.fullRange ? 1 : 0);
          let ib = `av01.${Lb}.${Qb}${Sb}.${rb}`;
          return ib += `.${fb}.${Ab.toString().padStart(3,"0")}`, ib += `.${Fb.toString().padStart(2,"0")}`, ib += `.${Xb.toString().padStart(2,"0")}`, ib += `.${Gb.toString().padStart(2,"0")}`, ib += `.${kb}`, ib.endsWith(Tb) && (ib = ib.slice(0, -17)), ib
        }
        if ("prores" === Lb) return Ab ?? "apch";
        throw null !== Lb && (0, Vb.K)(Lb), new TypeError(`Unhandled codec '${Lb}'.`)
      },
      zb = (bb, Lb, Qb) => {
        if ("aac" === bb) return Lb >= 2 && Qb <= 24e3 ? "mp4a.40.29" : Qb <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === bb) return "mp3";
        if ("opus" === bb) return "opus";
        if ("vorbis" === bb) return "vorbis";
        if ("flac" === bb) return "flac";
        if ("ac3" === bb) return "ac-3";
        if ("eac3" === bb) return "ec-3";
        if ("dts" === bb) return "dtsc";
        if (Sb.includes(bb)) return bb;
        throw new TypeError(`Unhandled codec '${bb}'.`)
      },
      Pb = 48e3,
      gb = /^pcm-([usf])(\d+)(be)?$/,
      Jb = bb => {
        if ((0, Vb.L)(Sb.includes(bb)), "ulaw" === bb) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === bb) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const Lb = gb.exec(bb);
        let Qb;
        (0, Vb.L)(Lb), Qb = "u" === Lb[1] ? "unsigned" : "s" === Lb[1] ? "signed" : "float";
        return {
          dataType: Qb,
          sampleSize: Number(Lb[2]) / 8,
          littleEndian: "be" !== Lb[3],
          silentValue: "pcm-u8" === bb ? 128 : 0
        }
      },
      eb = bb => bb.startsWith("avc1") || bb.startsWith("avc3") ? "avc" : bb.startsWith("hev1") || bb.startsWith("hvc1") ? "hevc" : "vp8" === bb ? "vp8" : bb.startsWith("vp09") ? "vp9" : bb.startsWith("av01") ? "av1" : kb.includes(bb) ? "prores" : "mp3" === bb || "mp4a.69" === bb || "mp4a.6B" === bb || "mp4a.6b" === bb || "mp4a.40.34" === bb ? "mp3" : bb.startsWith("mp4a.40.") || "mp4a.67" === bb ? "aac" : "opus" === bb || "Opus" === bb ? "opus" : "vorbis" === bb ? "vorbis" : "flac" === bb ? "flac" : "ac-3" === bb || "ac3" === bb ? "ac3" : "ec-3" === bb || "eac3" === bb ? "eac3" : ib.includes(bb) ? "dts" : "ulaw" === bb ? "ulaw" : "alaw" === bb ? "alaw" : gb.test(bb) ? bb : "webvtt" === bb ? "webvtt" : null,
      Kb = bb => "avc" === bb ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === bb ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      pb = bb => "aac" === bb ? {
        aac: {
          format: "aac"
        }
      } : "opus" === bb ? {
        opus: {
          format: "opus"
        }
      } : {},
      Mb = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...kb],
      ob = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      jb = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      Ib = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      Eb = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      Ob = (bb, Lb) => {
        if (!bb) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof bb) throw new TypeError("Video chunk metadata must be an object.");
        if (!bb.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof bb.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof bb.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!Mb.some((Lb => bb.decoderConfig.codec.startsWith(Lb)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(bb.decoderConfig.codedWidth) || bb.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(bb.decoderConfig.codedHeight) || bb.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== bb.decoderConfig.displayAspectWidth && (!Number.isInteger(bb.decoderConfig.displayAspectWidth) || bb.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== bb.decoderConfig.displayAspectHeight && (!Number.isInteger(bb.decoderConfig.displayAspectHeight) || bb.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== bb.decoderConfig.displayAspectWidth !== (void 0 !== bb.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== bb.decoderConfig.description && !(0, Vb.tb)(bb.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== bb.decoderConfig.colorSpace) {
          const {
            colorSpace: Lb
          } = bb.decoderConfig;
          if ("object" !== typeof Lb) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const Qb = Object.keys(Vb.h);
          if (null != Lb.primaries && !Qb.includes(Lb.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${Qb.join(", ")}.`);
          const Yb = Object.keys(Vb.x);
          if (null != Lb.transfer && !Yb.includes(Lb.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${Yb.join(", ")}.`);
          const Hb = Object.keys(Vb.q);
          if (null != Lb.matrix && !Hb.includes(Lb.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${Hb.join(", ")}.`);
          if (null != Lb.fullRange && "boolean" !== typeof Lb.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (bb.decoderConfig.codec.startsWith("avc1") || bb.decoderConfig.codec.startsWith("avc3")) {
          if (!ob.test(bb.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (bb.decoderConfig.codec.startsWith("hev1") || bb.decoderConfig.codec.startsWith("hvc1")) {
          if (!jb.test(bb.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (bb.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== bb.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (bb.decoderConfig.codec.startsWith("vp09")) {
          if (!Ib.test(bb.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (bb.decoderConfig.codec.startsWith("av01")) {
          if (!Eb.test(bb.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (kb.some((Lb => bb.decoderConfig.codec.startsWith(Lb))) && !kb.some((Lb => bb.decoderConfig.codec === Lb))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${kb.join(", ")}.`);
        if (null !== Lb && eb(bb.decoderConfig.codec) !== Lb) throw new TypeError(`Video chunk metadata decoder configuration codec string '${bb.decoderConfig.codec}' does not fit to the track codec '${Lb}'.`)
      },
      Bb = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      hb = (bb, Lb) => {
        if (!bb) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof bb) throw new TypeError("Audio chunk metadata must be an object.");
        if (!bb.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof bb.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof bb.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!Bb.some((Lb => bb.decoderConfig.codec.startsWith(Lb)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(bb.decoderConfig.sampleRate) || bb.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(bb.decoderConfig.numberOfChannels) || bb.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== bb.decoderConfig.description && !(0, Vb.tb)(bb.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (bb.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== bb.decoderConfig.codec && "mp4a.6B" !== bb.decoderConfig.codec && "mp4a.6b" !== bb.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(bb.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (bb.decoderConfig.codec.startsWith("mp3") || bb.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== bb.decoderConfig.codec && "mp4a.69" !== bb.decoderConfig.codec && "mp4a.6B" !== bb.decoderConfig.codec && "mp4a.6b" !== bb.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (bb.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== bb.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (bb.decoderConfig.description && bb.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (bb.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== bb.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!bb.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (bb.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== bb.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const Lb = 42;
          if (!bb.decoderConfig.description || bb.decoderConfig.description.byteLength < Lb) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (bb.decoderConfig.codec.startsWith("ac-3") || bb.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== bb.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (bb.decoderConfig.codec.startsWith("ec-3") || bb.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== bb.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (bb.decoderConfig.codec.startsWith("dts")) {
          if (!ib.includes(bb.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${ib.join(", ")}.`)
        } else if ((bb.decoderConfig.codec.startsWith("pcm") || bb.decoderConfig.codec.startsWith("ulaw") || bb.decoderConfig.codec.startsWith("alaw")) && !Sb.includes(bb.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${Sb.join(", ")}).`);
        if (null !== Lb && eb(bb.decoderConfig.codec) !== Lb) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${bb.decoderConfig.codec}' does not fit to the track codec '${Lb}'.`)
      },
      tb = bb => {
        if (!bb) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof bb) throw new TypeError("Subtitle metadata must be an object.");
        if (!bb.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof bb.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof bb.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  43788: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => wb,
      i: () => Fb,
      m: () => ib,
      p: () => fb,
      s: () => ab,
      t: () => mb,
      x: () => Sb
    });
    var Yb = Qb(43745),
      Vb = Qb(43721),
      Hb = Qb(43796);
    new Map, new Map;
    const Sb = bb => {
        if (!bb || "object" !== typeof bb) throw new TypeError("Encoding config must be an object.");
        if (!Yb.p.includes(bb.codec)) throw new TypeError(`Invalid video codec '${bb.codec}'. Must be one of: ${Yb.p.join(", ")}.`);
        const Lb = bb.bitrate;
        if (void 0 === bb.quality && void 0 === Lb) throw new TypeError("config.quality must be provided.");
        if (void 0 !== bb.quality && void 0 !== Lb) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== bb.quality && !(bb.quality instanceof wb)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== Lb && !(Lb instanceof wb) && (!Number.isInteger(Lb) || Lb <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== bb.keyFrameInterval && (!Number.isFinite(bb.keyFrameInterval) || bb.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== bb.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(bb.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== bb.transform) {
          if ("object" !== typeof bb.transform || !bb.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== bb.transform.width && (!Number.isInteger(bb.transform.width) || bb.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== bb.transform.height && (!Number.isInteger(bb.transform.height) || bb.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== bb.transform.fit && !["fill", "contain", "cover"].includes(bb.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== bb.transform.width && void 0 !== bb.transform.height && void 0 === bb.transform.fit && !["fill", "contain", "cover"].includes(bb.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== bb.transform.fit && ["fill", "contain", "cover"].includes(bb.sizeChangeBehavior) && bb.transform.fit !== bb.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== bb.transform.rotate && ![0, 90, 180, 270].includes(bb.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== bb.transform.flip && "boolean" !== typeof bb.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== bb.transform.crop && (0, Hb.m)(bb.transform.crop, "config.transform."), void 0 !== bb.transform.process && "function" !== typeof bb.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== bb.transform.frameRate && (!Number.isFinite(bb.transform.frameRate) || bb.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== bb.transform.force && "boolean" !== typeof bb.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== bb.onEncodedPacket && "function" !== typeof bb.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== bb.onEncoderConfig && "function" !== typeof bb.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== bb.onEncodedSample && "function" !== typeof bb.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        rb(bb.codec, bb)
      },
      rb = (bb, Lb) => {
        if (!Lb || "object" !== typeof Lb) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== Lb.alpha && !["discard", "keep"].includes(Lb.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const Qb = Lb.bitrateMode;
        if (void 0 !== Qb && !["constant", "variable"].includes(Qb)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== Lb.latencyMode && !["quality", "realtime"].includes(Lb.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== Lb.fullCodecString && "string" !== typeof Lb.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== Lb.fullCodecString && (0, Yb.U)(Lb.fullCodecString) !== bb) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${bb}).`);
        if (void 0 !== Lb.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(Lb.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== Lb.scalabilityMode && "string" !== typeof Lb.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== Lb.contentHint && "string" !== typeof Lb.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      fb = bb => {
        const Lb = bb.bitrateMode,
          Qb = bb.quality._toVideoRateControl(bb.codec, bb.width, bb.height, Lb),
          Hb = (Lb, Qb, Vb) => ({
            codec: bb.fullCodecString ?? (0, Yb.B)(bb.codec, bb.width, bb.height, Vb, "keep" === bb.alpha),
            width: bb.width,
            height: bb.height,
            displayWidth: bb.squarePixelWidth,
            displayHeight: bb.squarePixelHeight,
            bitrate: Lb,
            bitrateMode: Qb,
            alpha: bb.alpha ?? "discard",
            framerate: bb.framerate,
            latencyMode: bb.latencyMode,
            hardwareAcceleration: bb.hardwareAcceleration,
            scalabilityMode: bb.scalabilityMode,
            contentHint: bb.contentHint,
            ...(0, Yb.T)(bb.codec)
          }),
          Sb = [];
        return null !== Qb.quantizer && Sb.push({
          config: Hb(void 0, "quantizer", Qb.bitrate),
          quantizer: Qb.quantizer
        }), "quantizer" !== Qb.bitrateMode && Sb.push({
          config: Hb(Qb.bitrate, Qb.bitrateMode, Qb.bitrate),
          quantizer: null
        }), (0, Vb.L)(Sb.length > 0), Sb
      },
      mb = bb => {
        if (!bb || "object" !== typeof bb) throw new TypeError("Encoding config must be an object.");
        if (!Yb.b.includes(bb.codec)) throw new TypeError(`Invalid audio codec '${bb.codec}'. Must be one of: ${Yb.b.join(", ")}.`);
        const Lb = bb.bitrate;
        if (void 0 === bb.quality && void 0 === Lb && !Yb.m.includes(bb.codec) && "flac" !== bb.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== bb.quality && void 0 !== Lb) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== bb.quality && !(bb.quality instanceof wb)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== Lb && !(Lb instanceof wb) && (!Number.isInteger(Lb) || Lb <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== bb.transform) {
          if ("object" !== typeof bb.transform || !bb.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== bb.transform.numberOfChannels && (!Number.isInteger(bb.transform.numberOfChannels) || bb.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== bb.transform.sampleRate && (!Number.isInteger(bb.transform.sampleRate) || bb.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== bb.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(bb.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== bb.transform.process && "function" !== typeof bb.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== bb.onEncodedPacket && "function" !== typeof bb.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== bb.onEncoderConfig && "function" !== typeof bb.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== bb.onEncodedSample && "function" !== typeof bb.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        Ab(bb.codec, bb)
      },
      Ab = (bb, Lb) => {
        if (!Lb || "object" !== typeof Lb) throw new TypeError("Encoding options must be an object.");
        const Qb = Lb.bitrateMode;
        if (void 0 !== Qb && !["constant", "variable"].includes(Qb)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== Lb.fullCodecString && "string" !== typeof Lb.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== Lb.fullCodecString && (0, Yb.U)(Lb.fullCodecString) !== bb) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${bb}).`)
      },
      Fb = bb => {
        const Lb = bb.bitrateMode;
        return {
          codec: bb.fullCodecString ?? (0, Yb.x)(bb.codec, bb.numberOfChannels, bb.sampleRate),
          numberOfChannels: bb.numberOfChannels,
          sampleRate: bb.sampleRate,
          bitrate: bb.quality?._toAudioBitrate(bb.codec),
          bitrateMode: bb.quality?._bitrateMode ?? Lb,
          ...(0, Yb.P)(bb.codec)
        }
      };
    class wb {
      constructor(bb) {
        if ("number" !== typeof bb && "string" !== typeof bb || (bb = {
            quality: bb
          }), !bb || "object" !== typeof bb) throw new TypeError("options must be an object.");
        if (void 0 !== bb.bitrateMode && !["constant", "variable"].includes(bb.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in bb) {
          if ("string" === typeof bb.quality ? !(bb.quality in Xb) : "number" !== typeof bb.quality || Number.isNaN(bb.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== bb.preferBitrate && "boolean" !== typeof bb.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in bb || "quantizer" in bb) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof bb.quality ? Xb[bb.quality] : bb.quality, this._preferBitrate = bb.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== bb.bitrate && (!Number.isInteger(bb.bitrate) || bb.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== bb.quantizer && (!Number.isInteger(bb.quantizer) || bb.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === bb.bitrate && void 0 === bb.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in bb) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = bb.bitrate, this._quantizer = bb.quantizer
        }
        this._bitrateMode = bb.bitrateMode
      }
      _toVideoRateControl(bb, Lb, Qb, Yb) {
        const Hb = Gb[bb];
        let Sb, rb = null,
          fb = this._bitrateMode ?? Yb ?? "variable";
        if (void 0 !== this._quantizer) {
          if (Hb)
            if (this._quantizer < Hb.min || this._quantizer > Hb.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${bb}'; must be between ${Hb.min} and ${Hb.max}.`)
            } else rb = this._quantizer, void 0 === this._bitrate && (fb = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${bb}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && Hb && !this._preferBitrate && ((0, Vb.L)(void 0 !== this._quality), rb = (0, Vb.V)(Math.round((0, Vb.Xb)(Hb.worst, Hb.best, this._quality)), Hb.min, Hb.max));
        if (void 0 !== this._bitrate) Sb = this._bitrate;
        else {
          let Yb = this._quality;
          void 0 === Yb && ((0, Vb.L)(null !== rb && Hb), Yb = (0, Vb.V)((rb - Hb.worst) / (Hb.best - Hb.worst), 0, 1)), Sb = kb(bb, Lb, Qb, Tb(Yb))
        }
        return {
          quantizer: rb,
          bitrate: Sb,
          bitrateMode: fb
        }
      }
      _toVideoBitrate(bb, Lb, Qb) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, Vb.L)(void 0 !== this._quality), kb(bb, Lb, Qb, Tb(this._quality)))
      }
      _toAudioBitrate(bb) {
        if (Yb.m.includes(bb) || "flac" === bb) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const Lb = Tb(this._quality),
          Qb = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [bb];
        if (!Qb) throw new Error(`Unhandled codec: ${bb}`);
        let Vb = Qb * Lb;
        if ("aac" === bb) {
          Vb = [96e3, 128e3, 16e4, 192e3].reduce(((bb, Lb) => Math.abs(Lb - Vb) < Math.abs(bb - Vb) ? Lb : bb))
        } else if ("opus" === bb || "vorbis" === bb) Vb = Math.max(6e3, Vb);
        else if ("mp3" === bb) {
          Vb = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((bb, Lb) => Math.abs(Lb - Vb) < Math.abs(bb - Vb) ? Lb : bb))
        }
        return 1e3 * Math.round(Vb / 1e3)
      }
    }
    const Xb = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      Gb = {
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
      Tb = bb => .3 * Math.exp(2.5538 * bb),
      kb = (bb, Lb, Qb, Yb) => {
        const Vb = Lb * Qb,
          Hb = 3e6,
          Sb = Hb * Math.pow(Vb / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [bb] * Yb;
        return 1e3 * Math.ceil(Sb / 1e3)
      },
      ib = (bb, Lb) => "avc" === bb ? {
        avc: {
          quantizer: Lb
        }
      } : "hevc" === bb ? {
        hevc: {
          quantizer: Lb
        }
      } : "vp9" === bb ? {
        vp9: {
          quantizer: Lb
        }
      } : "av1" === bb ? {
        av1: {
          quantizer: Lb
        }
      } : void(0, Vb.L)(!1),
      ab = (bb, Lb) => void 0 !== bb ? bb : void 0 !== Lb ? Lb instanceof wb ? Lb : new wb({
        bitrate: Lb
      }) : void 0
  },
  43752: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Hb
    });
    var Yb, Vb = Qb(43721);
    ! function(bb) {
      bb[bb.Silent = 0] = "Silent", bb[bb.Errors = 1] = "Errors", bb[bb.Warnings = 2] = "Warnings", bb[bb.Info = 3] = "Info"
    }(Yb || (Yb = {}));
    class Hb {
      constructor() {}
      static get level() {
        return Hb._level
      }
      static set level(bb) {
        if (bb !== Yb.Silent && bb !== Yb.Errors && bb !== Yb.Warnings && bb !== Yb.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        Hb._level = bb
      }
      static get _emitter() {
        return Hb._emitterInstance ??= new Vb.l
      }
      static on(bb, Lb, Qb) {
        return Hb._emitter.on(bb, Lb, Qb)
      }
      static _error() {
        for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
        Hb._emitter._emit("error", Lb), Hb._level >= Yb.Errors && console.error(...Lb)
      }
      static _warn() {
        for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
        Hb._emitter._emit("warn", Lb), Hb._level >= Yb.Warnings && console.warn(...Lb)
      }
      static _info() {
        for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
        Hb._emitter._emit("info", Lb), Hb._level >= Yb.Info && console.info(...Lb)
      }
    }
    Hb._level = Yb.Info, Hb._emitterInstance = null
  },
  43802: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => mb,
      g: () => Ab,
      j: () => fb,
      k: () => Fb,
      n: () => Sb
    });
    Qb(43732);
    var Yb = Qb(43745);
    Qb(43721), Qb(43760);
    var Vb = Qb(43782);
    Qb(43796), Qb(43788);
    Qb(43750), Qb(43752), "function" === typeof SuppressedError && SuppressedError;
    class Hb {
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
      async _flushAndClose(bb) {}
      close() {
        if (this._closingPromise) return;
        const bb = this._connectedTrack;
        if (!bb) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === bb.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== bb.output.state && "finalized" !== bb.output.state && bb.output._muxer.onTrackClose(bb)
        })()
      }
      async _flushOrWaitForOngoingClose(bb) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(bb), this._closed = !0
        })()
      }
    }
    class Sb extends Hb {
      constructor(bb) {
        if (super(), !Yb.p.includes(bb)) throw new TypeError(`Invalid video codec '${bb}'. Must be one of: ${Yb.p.join(", ")}.`);
        this._codec = bb
      }
    }
    const rb = (bb, Lb) => {
      if (bb.metadata.hasOnlyKeyPackets && "key" !== Lb.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class fb extends Sb {
      constructor(bb) {
        super(bb)
      }
      add(bb, Lb) {
        if (!(bb instanceof Vb.b)) throw new TypeError("packet must be an EncodedPacket.");
        if (bb.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== Lb && (!Lb || "object" !== typeof Lb)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), rb(this._connectedTrack, bb), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, bb, Lb)
      }
    }
    class mb extends Hb {
      constructor(bb) {
        if (super(), !Yb.b.includes(bb)) throw new TypeError(`Invalid audio codec '${bb}'. Must be one of: ${Yb.b.join(", ")}.`);
        this._codec = bb
      }
    }
    class Ab extends mb {
      constructor(bb) {
        super(bb)
      }
      add(bb, Lb) {
        if (!(bb instanceof Vb.b)) throw new TypeError("packet must be an EncodedPacket.");
        if (bb.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== Lb && (!Lb || "object" !== typeof Lb)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, bb, Lb)
      }
    }
    class Fb extends Hb {
      constructor(bb) {
        if (super(), !Yb.n.includes(bb)) throw new TypeError(`Invalid subtitle codec '${bb}'. Must be one of: ${Yb.n.join(", ")}.`);
        this._codec = bb
      }
    }
  },
  43728: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb,
      d: () => fb,
      f: () => Vb,
      j: () => rb,
      l: () => Sb,
      m: () => mb
    });
    var Yb = Qb(43721);
    class Vb {
      constructor(bb, Lb) {
        if (this.data = bb, this.mimeType = Lb, !(bb instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof Lb) throw new TypeError("mimeType must be a string.")
      }
    }
    class Hb {
      constructor(bb, Lb, Qb, Yb) {
        if (this.data = bb, this.mimeType = Lb, this.name = Qb, this.description = Yb, !(bb instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== Lb && "string" !== typeof Lb) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== Qb && "string" !== typeof Qb) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== Yb && "string" !== typeof Yb) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const Sb = bb => {
        if (!bb || "object" !== typeof bb) throw new TypeError("tags must be an object.");
        if (void 0 !== bb.title && "string" !== typeof bb.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== bb.description && "string" !== typeof bb.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== bb.artist && "string" !== typeof bb.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== bb.album && "string" !== typeof bb.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== bb.albumArtist && "string" !== typeof bb.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== bb.trackNumber && (!Number.isInteger(bb.trackNumber) || bb.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== bb.tracksTotal && (!Number.isInteger(bb.tracksTotal) || bb.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== bb.discNumber && (!Number.isInteger(bb.discNumber) || bb.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== bb.discsTotal && (!Number.isInteger(bb.discsTotal) || bb.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== bb.genre && "string" !== typeof bb.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== bb.date && (!(bb.date instanceof Date) || Number.isNaN(bb.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== bb.beatsPerMinute && (!Number.isInteger(bb.beatsPerMinute) || bb.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== bb.lyrics && "string" !== typeof bb.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== bb.images) {
          if (!Array.isArray(bb.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const Lb of bb.images) {
            if (!Lb || "object" !== typeof Lb) throw new TypeError("Each image in tags.images must be an object.");
            if (!(Lb.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof Lb.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(Lb.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== bb.comment && "string" !== typeof bb.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== bb.raw) {
          if (!bb.raw || "object" !== typeof bb.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const Lb of Object.values(bb.raw))
            if (null !== Lb && "string" !== typeof Lb && (!Array.isArray(Lb) || !Lb.every((bb => "string" === typeof bb))) && !(Lb instanceof Uint8Array) && !(Lb instanceof Vb) && !(Lb instanceof Hb) && !(0, Yb.Ib)(Lb)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      rb = bb => void 0 === bb.title && void 0 === bb.description && void 0 === bb.artist && void 0 === bb.album && void 0 === bb.albumArtist && void 0 === bb.trackNumber && void 0 === bb.tracksTotal && void 0 === bb.discNumber && void 0 === bb.discsTotal && void 0 === bb.genre && void 0 === bb.beatsPerMinute && void 0 === bb.date && void 0 === bb.lyrics && (!bb.images || 0 === bb.images.length) && void 0 === bb.comment && (void 0 === bb.raw || 0 === Object.keys(bb.raw).length),
      fb = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      mb = bb => {
        if (!bb || "object" !== typeof bb) throw new TypeError("disposition must be an object.");
        if (void 0 !== bb.default && "boolean" !== typeof bb.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== bb.primary && "boolean" !== typeof bb.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== bb.forced && "boolean" !== typeof bb.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== bb.original && "boolean" !== typeof bb.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== bb.commentary && "boolean" !== typeof bb.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== bb.hearingImpaired && "boolean" !== typeof bb.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== bb.visuallyImpaired && "boolean" !== typeof bb.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  43721: (bb, Lb, Qb) => {
    function Yb(bb) {
      if (!bb) throw new Error("Assertion failed.")
    }
    Qb.d(Lb, {
      $c: () => xb,
      Ab: () => AL,
      Ac: () => Rb,
      B: () => gb,
      Bb: () => YL,
      Bc: () => vb,
      Dc: () => Xb,
      E: () => nb,
      Eb: () => Kb,
      Ec: () => BL,
      Fb: () => ab,
      Gc: () => yb,
      H: () => JL,
      Hb: () => zL,
      I: () => gL,
      Ib: () => uL,
      K: () => qb,
      Kc: () => Wb,
      L: () => Yb,
      Lb: () => kL,
      M: () => hb,
      Mc: () => cb,
      N: () => NL,
      Nb: () => ib,
      Nc: () => eL,
      Q: () => Ob,
      Qb: () => fL,
      Rc: () => Jb,
      S: () => fb,
      Tc: () => eb,
      Ub: () => PL,
      V: () => Db,
      Vb: () => aL,
      Wb: () => kb,
      X: () => hL,
      Xb: () => Ub,
      Xc: () => CL,
      Y: () => iL,
      Z: () => jb,
      Zb: () => XL,
      Zc: () => zb,
      bb: () => Tb,
      bc: () => Zb,
      cd: () => sL,
      db: () => HL,
      dd: () => KL,
      e: () => Eb,
      eb: () => mb,
      ec: () => Gb,
      ed: () => tL,
      fc: () => Sb,
      fd: () => sb,
      h: () => pb,
      ib: () => Cb,
      j: () => SL,
      jb: () => db,
      jc: () => xL,
      kc: () => LL,
      l: () => qL,
      lb: () => ub,
      mc: () => tb,
      n: () => rb,
      ob: () => bL,
      q: () => ob,
      qc: () => lb,
      sb: () => lL,
      tb: () => Ib,
      tc: () => Nb,
      u: () => Hb,
      ub: () => wL,
      v: () => VL,
      wb: () => GL,
      x: () => Mb,
      xc: () => Bb,
      yc: () => Fb
    });
    const Vb = Math.PI / 180,
      Hb = 180 / Math.PI,
      Sb = bb => {
        const Lb = (bb % 360 + 360) % 360;
        if (0 === Lb || 90 === Lb || 180 === Lb || 270 === Lb) return Lb;
        throw new Error(`Invalid rotation ${bb}.`)
      },
      rb = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      fb = (bb, Lb, Qb) => {
        const [Yb, Vb, , Hb, Sb] = bb, rb = Math.abs(Yb) * Lb + Math.abs(Hb) * Qb, fb = Math.abs(Vb) * Lb + Math.abs(Sb) * Qb;
        return Gb(Gb(wb(-Lb / 2, -Qb / 2), bb), wb(rb / 2, fb / 2))
      },
      mb = bb => {
        const [Lb, Qb] = bb, Yb = Math.atan2(Qb, Ab(bb) ? -Lb : Lb);
        return Sb(vb(Yb * Hb, 90))
      },
      Ab = bb => {
        const [Lb, Qb, , Yb, Vb] = bb;
        return Lb * Vb - Qb * Yb < 0
      },
      Fb = bb => {
        const Lb = bb * Vb,
          Qb = Math.round(Math.cos(Lb)),
          Yb = Math.round(Math.sin(Lb));
        return [Qb, Yb, 0, -Yb, Qb, 0, 0, 0, 1]
      },
      wb = (bb, Lb) => [1, 0, 0, 0, 1, 0, bb, Lb, 1],
      Xb = (bb, Lb) => [bb, 0, 0, 0, Lb, 0, 0, 0, 1],
      Gb = (bb, Lb) => {
        const Qb = new Array(9);
        for (let Yb = 0; Yb < 3; Yb++)
          for (let Vb = 0; Vb < 3; Vb++) Qb[3 * Yb + Vb] = bb[3 * Yb] * Lb[Vb] + bb[3 * Yb + 1] * Lb[3 + Vb] + bb[3 * Yb + 2] * Lb[6 + Vb];
        return Qb
      },
      Tb = (bb, Lb, Qb, Yb) => ({
        rotation: Sb(bb + (Lb ? -Qb : Qb)),
        flip: Lb !== Yb
      }),
      kb = bb => bb && bb[bb.length - 1],
      ib = bb => bb >= 0 && bb < 2 ** 32,
      ab = bb => bb >= -(2 ** 31) && bb < 2 ** 31,
      lb = bb => {
        let Lb = 0;
        for (; 0 === bb.readBits(1) && Lb < 32;) Lb++;
        if (Lb >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << Lb) - 1 + bb.readBits(Lb)
      },
      Nb = bb => {
        const Lb = lb(bb);
        return 0 === (1 & Lb) ? -(Lb >> 1) : Lb + 1 >> 1
      },
      sb = (bb, Lb, Qb, Yb) => {
        for (let Vb = Lb; Vb < Qb; Vb++) {
          const Lb = Math.floor(Vb / 8);
          let Hb = bb[Lb];
          const Sb = 7 - (7 & Vb);
          Hb &= ~(1 << Sb), Hb |= (Yb & 1 << Qb - Vb - 1) >> Qb - Vb - 1 << Sb, bb[Lb] = Hb
        }
      },
      xb = bb => bb.constructor === Uint8Array ? bb : ArrayBuffer.isView(bb) ? new Uint8Array(bb.buffer, bb.byteOffset, bb.byteLength) : new Uint8Array(bb),
      zb = bb => bb.constructor === DataView ? bb : ArrayBuffer.isView(bb) ? new DataView(bb.buffer, bb.byteOffset, bb.byteLength) : new DataView(bb),
      Pb = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const Lb = new Uint8Array(3 * bb.length);
          let Qb = 0;
          for (let Yb = 0; Yb < bb.length; Yb++) {
            let Vb = bb.charCodeAt(Yb);
            if (Vb < 128) Lb[Qb++] = Vb;
            else if (Vb < 2048) Lb[Qb++] = 192 | Vb >> 6, Lb[Qb++] = 128 | 63 & Vb;
            else if (Vb < 55296 || Vb > 57343) Lb[Qb++] = 224 | Vb >> 12, Lb[Qb++] = 128 | Vb >> 6 & 63, Lb[Qb++] = 128 | 63 & Vb;
            else {
              const Hb = Yb + 1 < bb.length ? bb.charCodeAt(Yb + 1) : 0;
              Vb < 56320 && Hb >= 56320 && Hb <= 57343 ? (Vb = 65536 + (Vb - 55296 << 10) + (Hb - 56320), Yb++, Lb[Qb++] = 240 | Vb >> 18, Lb[Qb++] = 128 | Vb >> 12 & 63, Lb[Qb++] = 128 | Vb >> 6 & 63, Lb[Qb++] = 128 | 63 & Vb) : (Lb[Qb++] = 239, Lb[Qb++] = 191, Lb[Qb++] = 189)
            }
          }
          return Lb.slice(0, Qb)
        }
      },
      gb = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const Lb = bb.trim().toLowerCase();
          if ("utf-8" === Lb || "utf8" === Lb || "unicode-1-1-utf-8" === Lb) this.encoding = "utf-8";
          else if ("utf-16le" === Lb || "utf-16" === Lb) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== Lb) throw new RangeError(`The encoding label provided ('${bb}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(bb) {
          const Lb = bb ? xb(bb) : new Uint8Array(0),
            Qb = [];
          if ("utf-8" === this.encoding) {
            let bb = Lb.length >= 3 && 239 === Lb[0] && 187 === Lb[1] && 191 === Lb[2] ? 3 : 0;
            for (; bb < Lb.length;) {
              const Yb = Lb[bb];
              if (Yb < 128) {
                Qb.push(Yb), bb++;
                continue
              }
              let Vb, Hb;
              if (Yb >= 194 && Yb < 224) Vb = 1, Hb = 31 & Yb;
              else if (Yb >= 224 && Yb < 240) Vb = 2, Hb = 15 & Yb;
              else {
                if (!(Yb >= 240 && Yb < 245)) {
                  Qb.push(65533), bb++;
                  continue
                }
                Vb = 3, Hb = 7 & Yb
              }
              let Sb = 224 === Yb ? 160 : 240 === Yb ? 144 : 128,
                rb = 237 === Yb ? 159 : 244 === Yb ? 143 : 191,
                fb = 1;
              for (; fb <= Vb; fb++) {
                const Qb = bb + fb < Lb.length ? Lb[bb + fb] : 0;
                if (Qb < Sb || Qb > rb) break;
                Hb = Hb << 6 | 63 & Qb, Sb = 128, rb = 191
              }
              bb += fb, fb <= Vb ? Qb.push(65533) : Hb >= 65536 ? (Hb -= 65536, Qb.push(55296 | Hb >> 10, 56320 | 1023 & Hb)) : Qb.push(Hb)
            }
          } else {
            const bb = "utf-16le" === this.encoding,
              Yb = bb ? 255 : 254,
              Vb = bb ? 254 : 255;
            let Hb = Lb.length >= 2 && Lb[0] === Yb && Lb[1] === Vb ? 2 : 0;
            for (; Hb + 1 < Lb.length;) {
              const Yb = bb ? Lb[Hb] | Lb[Hb + 1] << 8 : Lb[Hb] << 8 | Lb[Hb + 1];
              if (Hb += 2, Yb >= 55296 && Yb <= 56319) {
                const Vb = Hb + 1 < Lb.length ? bb ? Lb[Hb] | Lb[Hb + 1] << 8 : Lb[Hb] << 8 | Lb[Hb + 1] : -1;
                Vb >= 56320 && Vb <= 57343 ? (Qb.push(Yb, Vb), Hb += 2) : Qb.push(65533)
              } else Yb >= 56320 && Yb <= 57343 ? Qb.push(65533) : Qb.push(Yb)
            }
            Hb < Lb.length && Qb.push(65533)
          }
          let Yb = "";
          for (let Vb = 0; Vb < Qb.length; Vb += 8192) Yb += String.fromCharCode(...Qb.slice(Vb, Vb + 8192));
          return Yb
        }
      },
      Jb = new gb,
      eb = new Pb,
      Kb = bb => {
        for (let Lb = 0; Lb < bb.length; Lb++) {
          if (bb.charCodeAt(Lb) > 255) return !1
        }
        return !0
      },
      pb = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      Mb = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      ob = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      jb = bb => !bb || null == bb.primaries && null == bb.transfer && null == bb.matrix && null == bb.fullRange,
      Ib = bb => bb instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && bb instanceof SharedArrayBuffer || ArrayBuffer.isView(bb);
    class Eb {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let bb;
        const Lb = new Promise((Lb => {
            let Qb = !1;
            bb = () => {
              Qb || (Lb(), this.pending--, Qb = !0)
            }
          })),
          Qb = this.currentPromise;
        return this.currentPromise = Lb, this.pending++, await Qb, bb
      }
    }
    const Ob = bb => [...bb].map((bb => bb.toString(16).padStart(2, "0"))).join(""),
      Bb = bb => (bb = (bb = (bb = (bb = (bb = bb >> 1 & 1431655765 | (1431655765 & bb) << 1) >> 2 & 858993459 | (858993459 & bb) << 2) >> 4 & 252645135 | (252645135 & bb) << 4) >> 8 & 16711935 | (16711935 & bb) << 8) >> 16 & 65535 | (65535 & bb) << 16) >>> 0,
      hb = (bb, Lb, Qb) => {
        let Yb = 0,
          Vb = bb.length - 1,
          Hb = -1;
        for (; Yb <= Vb;) {
          const Sb = Yb + (Vb - Yb + 1) / 2 | 0;
          Qb(bb[Sb]) <= Lb ? (Hb = Sb, Yb = Sb + 1) : Vb = Sb - 1
        }
        return Hb
      },
      tb = () => {
        let bb, Lb;
        return {
          promise: new Promise(((Qb, Yb) => {
            bb = Qb, Lb = Yb
          })),
          resolve: bb,
          reject: Lb
        }
      },
      Cb = (bb, Lb) => {
        for (let Qb = bb.length - 1; Qb >= 0; Qb--)
          if (Lb(bb[Qb])) return Qb;
        return -1
      },
      qb = bb => {
        throw new Error(`Unexpected value: ${bb}`)
      },
      ub = (bb, Lb, Qb) => {
        const Yb = bb.getUint8(Lb),
          Vb = bb.getUint8(Lb + 1),
          Hb = bb.getUint8(Lb + 2);
        return Qb ? Yb | Vb << 8 | Hb << 16 : Yb << 16 | Vb << 8 | Hb
      },
      cb = (bb, Lb, Qb, Yb) => {
        Qb >>>= 0, Qb &= 16777215, Yb ? (bb.setUint8(Lb, 255 & Qb), bb.setUint8(Lb + 1, Qb >>> 8 & 255), bb.setUint8(Lb + 2, Qb >>> 16 & 255)) : (bb.setUint8(Lb, Qb >>> 16 & 255), bb.setUint8(Lb + 1, Qb >>> 8 & 255), bb.setUint8(Lb + 2, 255 & Qb))
      },
      yb = (bb, Lb, Qb, Yb) => {
        (Qb = Db(Qb, -8388608, 8388607)) < 0 && (Qb = Qb + 16777216 & 16777215), cb(bb, Lb, Qb, Yb)
      },
      Wb = (bb, Lb, Qb, Yb) => {
        Yb ? (bb.setUint32(Lb + 0, Qb, !0), bb.setInt32(Lb + 4, Math.floor(Qb / 2 ** 32), !0)) : (bb.setInt32(Lb + 0, Math.floor(Qb / 2 ** 32), !0), bb.setUint32(Lb + 4, Qb, !0))
      },
      Db = (bb, Lb, Qb) => Math.max(Lb, Math.min(Qb, bb)),
      Ub = (bb, Lb, Qb) => bb + (Lb - bb) * Qb,
      Zb = (bb, Lb) => bb - Math.floor(bb / Lb) * Lb,
      nb = "und",
      vb = (bb, Lb) => Math.round(bb / Lb) * Lb,
      Rb = (bb, Lb) => Math.round(bb * Lb) / Lb,
      db = (bb, Lb) => Math.floor(bb * Lb) / Lb,
      bL = bb => {
        let Lb = 0;
        for (; bb;) Lb++, bb >>= 1;
        return Lb
      },
      LL = bb => {
        let Lb = 0;
        for (; 0 !== bb;) bb &= bb - 1, Lb++;
        return Lb
      },
      QL = /^[a-z]{3}$/,
      YL = bb => QL.test(bb),
      VL = 1e6 * (1 + Number.EPSILON),
      HL = (bb, Lb) => {
        const Qb = bb < 0 ? -1 : 1;
        let Yb = 0,
          Vb = 1,
          Hb = 1,
          Sb = 0,
          rb = bb = Math.abs(bb);
        for (;;) {
          const bb = Math.floor(rb),
            fb = bb * Hb + Yb,
            mb = bb * Sb + Vb;
          if (mb > Lb) return {
            num: Qb * Hb,
            den: Sb
          };
          if (Yb = Hb, Vb = Sb, Hb = fb, Sb = mb, rb = 1 / (rb - bb), !isFinite(rb)) break
        }
        return {
          num: Qb * Hb,
          den: Sb
        }
      };
    class SL {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(bb) {
        return this.currentPromise = this.currentPromise.then(bb)
      }
    }
    let rL = null;
    const fL = () => null !== rL ? rL : rL = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let mL = null;
    const AL = () => null !== mL ? mL : mL = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let FL = null;
    const wL = () => null !== FL ? FL : FL = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const XL = bb => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${bb} is not available in this environment.` : `${bb} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      GL = bb => bb instanceof DOMException && "QuotaExceededError" === bb.name && /reclaimed/i.test(bb.message),
      TL = (async () => {})().constructor,
      kL = bb => bb instanceof TL || bb instanceof Promise || "function" === typeof bb?.then,
      iL = (bb, Lb) => -1 !== bb ? bb : Lb,
      aL = function*(bb) {
        for (const Lb in bb) {
          const Qb = bb[Lb];
          void 0 !== Qb && (yield {
            key: Lb,
            value: Qb
          })
        }
      },
      lL = bb => {
        switch (bb.toLowerCase()) {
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
      NL = bb => {
        let Lb = "";
        for (let Qb = 0; Qb < bb.length; Qb++) Lb += String.fromCharCode(bb[Qb]);
        return btoa(Lb)
      },
      sL = (bb, Lb) => {
        if (bb.length !== Lb.length) return !1;
        for (let Qb = 0; Qb < bb.length; Qb++)
          if (bb[Qb] !== Lb[Qb]) return !1;
        return !0
      },
      xL = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      zL = bb => "number" === typeof bb && !Number.isNaN(bb),
      PL = (bb, Lb) => {
        if (Lb.includes("://")) return Lb;
        if (bb.includes("://")) {
          const Lb = bb.indexOf("?"); - 1 !== Lb && (bb = bb.slice(0, Lb))
        }
        let Qb;
        if (Lb.startsWith("/")) {
          const Yb = bb.indexOf("://");
          if (-1 === Yb) Qb = Lb;
          else {
            const Vb = bb.indexOf("/", Yb + 3);
            Qb = -1 === Vb ? bb + Lb : bb.slice(0, Vb) + Lb
          }
        } else {
          const Yb = bb.lastIndexOf("/");
          Qb = -1 === Yb ? Lb : bb.slice(0, Yb + 1) + Lb
        }
        let Yb = "";
        const Vb = Qb.indexOf("://");
        if (-1 !== Vb) {
          const bb = Qb.indexOf("/", Vb + 3); - 1 !== bb && (Yb = Qb.slice(0, bb), Qb = Qb.slice(bb))
        }
        const Hb = Qb.split("/"),
          Sb = [];
        for (const rb of Hb) ".." === rb ? Sb.pop() : "." !== rb && Sb.push(rb);
        return Yb + Sb.join("/")
      },
      gL = (bb, Lb) => {
        let Qb = -1,
          Yb = 1 / 0;
        for (let Vb = 0; Vb < bb.length; Vb++) {
          const Hb = Lb(bb[Vb]);
          Hb < Yb && (Yb = Hb, Qb = Vb)
        }
        return Qb
      },
      JL = (bb, Lb) => {
        let Qb = -1,
          Yb = -1 / 0;
        for (let Vb = 0; Vb < bb.length; Vb++) {
          const Hb = Lb(bb[Vb]);
          Hb > Yb && (Yb = Hb, Qb = Vb)
        }
        return Qb
      },
      eL = bb => {
        Yb(Number.isInteger(bb.num)), Yb(Number.isInteger(bb.den)), Yb(0 !== bb.den);
        let Lb = Math.abs(bb.num),
          Qb = Math.abs(bb.den);
        for (; 0 !== Qb;) {
          const bb = Lb % Qb;
          Lb = Qb, Qb = bb
        }
        const Vb = Lb || 1;
        return {
          num: bb.num / Vb,
          den: bb.den / Vb
        }
      },
      KL = (bb, Lb) => {
        if ("object" !== typeof bb || !bb) throw new TypeError(`${Lb} must be an object.`);
        if (!Number.isInteger(bb.left) || bb.left < 0) throw new TypeError(`${Lb}.left must be a non-negative integer.`);
        if (!Number.isInteger(bb.top) || bb.top < 0) throw new TypeError(`${Lb}.top must be a non-negative integer.`);
        if (!Number.isInteger(bb.width) || bb.width < 0) throw new TypeError(`${Lb}.width must be a non-negative integer.`);
        if (!Number.isInteger(bb.height) || bb.height < 0) throw new TypeError(`${Lb}.height must be a non-negative integer.`)
      };
    let pL, ML = 1;
    const oL = new Map,
      jL = new Map,
      IL = () => "undefined" === typeof window,
      EL = () => {
        const bb = new Map,
          Lb = new Map;
        self.onmessage = Qb => {
          const Yb = Qb.data;
          switch (Yb.type) {
            case "set-timeout": {
              const Lb = setTimeout((() => {
                bb.delete(Yb.timerId), self.postMessage({
                  type: "fire",
                  timerId: Yb.timerId
                })
              }), Yb.delay);
              bb.set(Yb.timerId, Lb)
            }
            break;
            case "set-interval": {
              const bb = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: Yb.timerId
                })
              }), Yb.delay);
              Lb.set(Yb.timerId, bb)
            }
            break;
            case "clear-timeout": {
              const Lb = bb.get(Yb.timerId);
              void 0 !== Lb && (clearTimeout(Lb), bb.delete(Yb.timerId))
            }
            break;
            case "clear-interval": {
              const bb = Lb.get(Yb.timerId);
              void 0 !== bb && (clearInterval(bb), Lb.delete(Yb.timerId))
            }
          }
        }
      },
      OL = () => {
        if (pL) return pL;
        const bb = `(${EL.toString()})();`,
          Lb = URL.createObjectURL(new Blob([bb], {
            type: "text/javascript"
          }));
        return pL = new Worker(Lb), URL.revokeObjectURL(Lb), pL.onmessage = bb => {
          const Lb = bb.data,
            Qb = oL.get(Lb.timerId);
          if (Qb) return oL.delete(Lb.timerId), void Qb();
          const Yb = jL.get(Lb.timerId);
          Yb && Yb()
        }, pL
      },
      BL = (bb, Lb) => {
        if (IL()) return {
          id: setInterval(bb, Lb)
        };
        const Qb = ML++;
        return jL.set(Qb, (() => {
          bb()
        })), OL().postMessage({
          type: "set-interval",
          timerId: Qb,
          delay: Lb
        }), {
          id: Qb
        }
      },
      hL = bb => {
        IL() ? clearInterval(bb.id) : (Yb("number" === typeof bb.id), jL.delete(bb.id), OL().postMessage({
          type: "clear-interval",
          timerId: bb.id
        }))
      },
      tL = bb => new Promise((Lb => setTimeout(Lb, bb))),
      CL = bb => Array.isArray(bb) ? bb : [bb];
    class qL {
      constructor() {
        this._listeners = new Map
      }
      on(bb, Lb, Qb) {
        this._listeners.has(bb) || this._listeners.set(bb, new Set);
        const Yb = {
          AF: Lb,
          once: Qb?.once ?? !1
        };
        return this._listeners.get(bb).add(Yb), () => {
          this._listeners.get(bb)?.delete(Yb)
        }
      }
      _emit() {
        for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
        const [Yb, Vb] = Lb, Hb = this._listeners.get(Yb);
        if (Hb)
          for (const rb of Hb) {
            try {
              rb.AF(Vb)
            } catch (Sb) {
              console.error(Sb)
            }
            rb.once && Hb.delete(rb)
          }
      }
    }
    const uL = bb => null !== bb && "object" === typeof bb && Object.getPrototypeOf(bb) === Object.prototype && Object.values(bb).every((bb => "string" === typeof bb))
  },
  43730: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => OQ,
      d: () => BQ,
      f: () => EQ,
      j: () => jQ,
      n: () => tQ
    });
    var Yb = Qb(43732),
      Vb = Qb(43745);
    var Hb;
    ! function(bb) {
      bb[bb.FrameCount = 1] = "FrameCount", bb[bb.FileSize = 2] = "FileSize", bb[bb.Toc = 4] = "Toc"
    }(Hb || (Hb = {}));
    var Sb = Qb(43752),
      rb = Qb(43721);
    class fb {
      constructor(bb, Lb, Qb, Yb, Vb) {
        this.bytes = bb, this.view = Lb, this.offset = Qb, this.start = Yb, this.end = Vb, this.bufferPos = Yb - Qb
      }
      static tempFromBytes(bb) {
        return new fb(bb, (0, rb.Zc)(bb), 0, 0, bb.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(bb) {
        this.bufferPos = bb - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(bb) {
        this.bufferPos += bb
      }
      slice(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - bb;
        if (bb < this.start || bb + Lb > this.end) throw new RangeError("Slicing outside of original slice.");
        return new fb(this.bytes, this.view, this.offset, bb, bb + Lb)
      }
    }
    const mb = (bb, Lb) => {
        if (bb.filePos < bb.start || bb.filePos + Lb > bb.end) throw new RangeError(`Tried reading [${bb.filePos}, ${bb.filePos+Lb}), but slice is [${bb.start}, ${bb.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      Ab = (bb, Lb) => {
        mb(bb, Lb);
        const Qb = bb.bytes.subarray(bb.bufferPos, bb.bufferPos + Lb);
        return bb.bufferPos += Lb, Qb
      };
    var Fb, wb;
    ! function(bb) {
      bb[bb.Unsynchronisation = 128] = "Unsynchronisation", bb[bb.ExtendedHeader = 64] = "ExtendedHeader", bb[bb.ExperimentalIndicator = 32] = "ExperimentalIndicator", bb[bb.Footer = 16] = "Footer"
    }(Fb || (Fb = {})),
    function(bb) {
      bb[bb.ISO_8859_1 = 0] = "ISO_8859_1", bb[bb.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", bb[bb.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", bb[bb.UTF_8 = 3] = "UTF_8"
    }(wb || (wb = {}));
    var Xb = Qb(43728);
    class Gb {
      constructor(bb) {
        this.mutex = new rb.e, this.trackTimestampInfo = new WeakMap, this.output = bb
      }
      onTrackClose(bb) {}
      validateTimestamp(bb, Lb, Qb) {
        let Yb = this.trackTimestampInfo.get(bb);
        if (Yb) {
          if (Qb && (Yb.maxTimestampBeforeLastKeyPacket = Yb.maxTimestamp), null !== Yb.maxTimestampBeforeLastKeyPacket && Lb < Yb.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${Lb}s, but largest timestamp is ${Yb.maxTimestampBeforeLastKeyPacket}s.`);
          Yb.maxTimestamp = Math.max(Yb.maxTimestamp, Lb)
        } else {
          if (!Qb) throw new Error("First packet must be a key packet.");
          Yb = {
            maxTimestamp: Lb,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(bb, Yb)
        }
      }
    }
    var Tb = Qb(43750),
      kb = Qb(43739);
    var ib = Qb(43760),
      ab = Qb(43756);
    class lb {
      constructor(bb) {
        this.writer = bb, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(bb) {
        this.helperView.setUint32(0, bb, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(bb) {
        this.helperView.setUint32(0, Math.floor(bb / 2 ** 32), !1), this.helperView.setUint32(4, bb, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(bb) {
        for (let Lb = 0; Lb < bb.length; Lb++) this.helperView.setUint8(Lb % 8, bb.charCodeAt(Lb)), Lb % 8 === 7 && this.writer.write(this.helper);
        bb.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, bb.length % 8))
      }
      writeBox(bb) {
        if (this.offsets.set(bb, this.writer.getPos()), bb.contents && !bb.children) this.writeBoxHeader(bb, bb.size ?? bb.contents.byteLength + 8), this.writer.write(bb.contents);
        else {
          const Lb = this.writer.getPos();
          if (this.writeBoxHeader(bb, 0), bb.contents && this.writer.write(bb.contents), bb.children)
            for (const Vb of bb.children) Vb && this.writeBox(Vb);
          const Qb = this.writer.getPos(),
            Yb = bb.size ?? Qb - Lb;
          this.writer.seek(Lb), this.writeBoxHeader(bb, Yb), this.writer.seek(Qb)
        }
      }
      writeBoxHeader(bb, Lb) {
        this.writeU32(bb.largeSize ? 1 : Lb), this.writeAscii(bb.type), bb.largeSize && this.writeU64(Lb)
      }
      measureBoxHeader(bb) {
        return 8 + (bb.largeSize ? 8 : 0)
      }
      patchBox(bb) {
        const Lb = this.offsets.get(bb);
        (0, rb.L)(void 0 !== Lb);
        const Qb = this.writer.getPos();
        this.writer.seek(Lb), this.writeBox(bb), this.writer.seek(Qb)
      }
      measureBox(bb) {
        if (bb.contents && !bb.children) {
          return this.measureBoxHeader(bb) + bb.contents.byteLength
        } {
          let Lb = this.measureBoxHeader(bb);
          if (bb.contents && (Lb += bb.contents.byteLength), bb.children)
            for (const Qb of bb.children) Qb && (Lb += this.measureBox(Qb));
          return Lb
        }
      }
    }
    const Nb = new Uint8Array(8),
      sb = new DataView(Nb.buffer),
      xb = bb => [(bb % 256 + 256) % 256],
      zb = bb => (sb.setUint16(0, bb, !1), [Nb[0], Nb[1]]),
      Pb = bb => (sb.setInt16(0, bb, !1), [Nb[0], Nb[1]]),
      gb = bb => (sb.setUint32(0, bb, !1), [Nb[1], Nb[2], Nb[3]]),
      Jb = bb => (sb.setUint32(0, bb, !1), [Nb[0], Nb[1], Nb[2], Nb[3]]),
      eb = bb => (sb.setInt32(0, bb, !1), [Nb[0], Nb[1], Nb[2], Nb[3]]),
      Kb = bb => (sb.setUint32(0, Math.floor(bb / 2 ** 32), !1), sb.setUint32(4, bb, !1), [Nb[0], Nb[1], Nb[2], Nb[3], Nb[4], Nb[5], Nb[6], Nb[7]]),
      pb = bb => (sb.setInt32(0, Math.floor(bb / 2 ** 32), !1), sb.setUint32(4, bb, !1), [Nb[0], Nb[1], Nb[2], Nb[3], Nb[4], Nb[5], Nb[6], Nb[7]]),
      Mb = bb => (sb.setInt16(0, 256 * bb, !1), [Nb[0], Nb[1]]),
      ob = bb => (sb.setInt32(0, 65536 * bb, !1), [Nb[0], Nb[1], Nb[2], Nb[3]]),
      jb = bb => (sb.setInt32(0, 2 ** 30 * bb, !1), [Nb[0], Nb[1], Nb[2], Nb[3]]),
      Ib = (bb, Lb) => {
        const Qb = [];
        let Yb = bb;
        do {
          let bb = 127 & Yb;
          Yb >>= 7, Qb.length > 0 && (bb |= 128), Qb.push(bb), void 0 !== Lb && Lb--
        } while (Yb > 0 || Lb);
        return Qb.reverse()
      },
      Eb = function(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Qb = Array(bb.length).fill(null).map(((Lb, Qb) => bb.charCodeAt(Qb)));
        return Lb && Qb.push(0), Qb
      },
      Ob = bb => [ob(bb[0]), ob(bb[1]), jb(bb[2]), ob(bb[3]), ob(bb[4]), jb(bb[5]), ob(bb[6]), ob(bb[7]), jb(bb[8])],
      Bb = (bb, Lb, Qb) => ({
        type: bb,
        contents: Lb && new Uint8Array(Lb.flat(10)),
        children: Qb
      }),
      hb = (bb, Lb, Qb, Yb, Vb) => Bb(bb, [xb(Lb), gb(Qb), Yb ?? []], Vb),
      tb = () => Bb("styp", [Eb("iso5"), Jb(0), Eb("iso5"), Eb("iso6"), Eb("mp41"), Eb("cmfc"), Eb("dash")]),
      Cb = (bb, Lb) => {
        const Qb = Math.max(0, bb.minWrittenTimestamp);
        let Yb = Math.max(0, bb.maxWrittenEndTimestamp - Qb);
        return Number.isFinite(Yb) || (Yb = 0), hb("sidx", 1, 0, [Jb(1), Jb(AQ), Kb(wQ(Qb, AQ)), Kb(0), zb(0), zb(1), Jb(2147483647 & Lb), Jb(wQ(Yb, AQ)), Jb(0)])
      },
      qb = bb => ({
        type: "mdat",
        largeSize: bb
      }),
      ub = bb => Bb("moov", void 0, [cb(bb.creationTime, bb.trackDatas), ...bb.trackDatas.map((Lb => yb(Lb, bb.creationTime))), bb.isFragmented ? ML(bb.trackDatas) : null, WL(bb)]),
      cb = (bb, Lb) => {
        const Qb = Math.max(0, ...Lb.map((bb => Math.max(0, wQ(XQ(bb), AQ) + wQ(bb.startTimestampOffset ?? 0, AQ))))),
          Yb = Math.max(0, ...Lb.map((bb => bb.track.id))) + 1,
          Vb = !(0, rb.Nb)(bb) || !(0, rb.Nb)(Qb),
          Hb = Vb ? Kb : Jb;
        return hb("mvhd", +Vb, 0, [Hb(bb), Hb(bb), Jb(AQ), Hb(Qb), ob(1), Mb(1), Array(10).fill(0), Ob(rb.n), Array(24).fill(0), Jb(Yb)])
      },
      yb = (bb, Lb) => {
        const Qb = FQ(bb),
          Yb = null !== bb.startTimestampOffset && 0 !== bb.startTimestampOffset;
        return Bb("trak", void 0, [Wb(bb, Lb), Yb ? Db(bb) : null, Ub(bb, Lb), void 0 !== Qb.name ? Bb("udta", void 0, [Bb("name", [...rb.Tc.encode(Qb.name)])]) : null])
      },
      Wb = (bb, Lb) => {
        const Qb = Math.max(0, wQ(XQ(bb), AQ) + wQ(bb.startTimestampOffset ?? 0, AQ)),
          Yb = !(0, rb.Nb)(Lb) || !(0, rb.Nb)(Qb),
          Vb = Yb ? Kb : Jb;
        let Hb;
        if ("video" === bb.type && bb.track.metadata.transformationMatrix) Hb = bb.track.metadata.transformationMatrix;
        else if ("video" === bb.type) {
          const {
            rotation: Lb,
            flip: Qb
          } = bb.track.metadata, Yb = (0, rb.ec)((0, rb.yc)(Lb ?? 0), (0, rb.Dc)(Qb ? -1 : 1, 1));
          Hb = (0, rb.S)(Yb, bb.info.width, bb.info.height)
        } else Hb = rb.n;
        let Sb = 2;
        !1 !== bb.track.metadata.disposition?.default && (Sb |= 1);
        const fb = "video" === bb.type ? 0 : "audio" === bb.type ? 1 : "subtitle" === bb.type ? 2 : (0, rb.K)(bb);
        return hb("tkhd", +Yb, Sb, [Vb(Lb), Vb(Lb), Jb(bb.track.id), Jb(0), Vb(Qb), Array(8).fill(0), zb(0), zb(fb), Mb("audio" === bb.type ? 1 : 0), zb(0), Ob(Hb), ob("video" === bb.type ? bb.info.width : 0), ob("video" === bb.type ? bb.info.height : 0)])
      },
      Db = bb => {
        const Lb = bb.startTimestampOffset;
        if ((0, rb.L)(null !== Lb), Lb > 0) {
          const Qb = wQ(Lb, AQ),
            Yb = wQ(XQ(bb), AQ),
            Vb = !(0, rb.Nb)(Qb) || !(0, rb.Nb)(Yb),
            Hb = Vb ? Kb : Jb,
            Sb = Vb ? pb : eb;
          return Bb("edts", void 0, [hb("elst", Vb ? 1 : 0, 0, [Jb(2), Hb(Qb), Sb(-1), ob(1), Hb(Yb), Sb(0), ob(1)])])
        } {
          const Qb = wQ(-Lb, bb.timescale),
            Yb = Math.max(0, wQ(XQ(bb), AQ) + wQ(Lb, AQ)),
            Vb = !(0, rb.Fb)(Qb) || !(0, rb.Nb)(Yb),
            Hb = Vb ? Kb : Jb,
            Sb = Vb ? pb : eb;
          return Bb("edts", void 0, [hb("elst", Vb ? 1 : 0, 0, [Jb(1), Hb(Yb), Sb(Qb), ob(1)])])
        }
      },
      Ub = (bb, Lb) => Bb("mdia", void 0, [Zb(bb, Lb), Rb(!0, nb[bb.type], vb[bb.type]), db(bb)]),
      Zb = (bb, Lb) => {
        const Qb = wQ(XQ(bb), bb.timescale),
          Yb = !(0, rb.Nb)(Lb) || !(0, rb.Nb)(Qb),
          Vb = Yb ? Kb : Jb;
        return hb("mdhd", +Yb, 0, [Vb(Lb), Vb(Lb), Jb(bb.timescale), Vb(Qb), zb(SQ(bb.track.metadata.languageCode ?? rb.E)), zb(0)])
      },
      nb = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      vb = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      Rb = function(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return hb("hdlr", 0, 0, [bb ? Eb("mhlr") : Jb(0), Eb(Lb), Eb(Yb), Jb(0), Jb(0), Eb(Qb, !0)])
      },
      db = bb => Bb("minf", void 0, [bL[bb.type](), LL(), VL(bb)]),
      bL = {
        video: () => hb("vmhd", 0, 1, [zb(0), zb(0), zb(0), zb(0)]),
        audio: () => hb("smhd", 0, 0, [zb(0), zb(0)]),
        subtitle: () => hb("nmhd", 0, 0)
      },
      LL = () => Bb("dinf", void 0, [QL()]),
      QL = () => hb("dref", 0, 0, [Jb(1)], [YL()]),
      YL = () => hb("url ", 0, 1),
      VL = bb => {
        const Lb = bb.compositionTimeOffsetTable.length > 1 || bb.compositionTimeOffsetTable.some((bb => 0 !== bb.sampleCompositionTimeOffset));
        return Bb("stbl", void 0, [HL(bb), zL(bb), Lb ? KL(bb) : null, Lb ? pL(bb) : null, gL(bb), JL(bb), eL(bb), PL(bb)])
      },
      HL = bb => {
        let Lb;
        if ("video" === bb.type) Lb = SL(bQ(bb.track.source._codec, bb.info.decoderConfig.codec), bb);
        else if ("audio" === bb.type) {
          const Qb = QQ(bb.track.source._codec, bb.info.decoderConfig.codec, bb.muxer.isQuickTime);
          (0, rb.L)(Qb), Lb = FL(Qb, bb)
        } else "subtitle" === bb.type && (Lb = xL(VQ[bb.track.source._codec], bb));
        return (0, rb.L)(Lb), hb("stsd", 0, 0, [Jb(1)], [Lb])
      },
      SL = (bb, Lb) => Bb(bb, [Array(6).fill(0), zb(1), zb(0), zb(0), Array(12).fill(0), zb(Lb.info.width), zb(Lb.info.height), Jb(4718592), Jb(4718592), Jb(0), zb(1), xb(ab.d.length), Eb(ab.d), Array(31 - ab.d.length).fill(0), zb(Lb.info.hasAlphaChannel ? 32 : 24), Pb(65535)], [LQ[Lb.track.source._codec]?.(Lb) ?? null, fL(Lb), (0, rb.Z)(Lb.info.decoderConfig.colorSpace) ? null : mL(Lb), rL(Lb)]),
      rL = bb => 0 === bb.avgBitrate && 0 === bb.maxBitrate ? null : Bb("btrt", [Jb(0), Jb(bb.maxBitrate), Jb(bb.avgBitrate)]),
      fL = bb => bb.info.pixelAspectRatio.num === bb.info.pixelAspectRatio.den ? null : Bb("pasp", [Jb(bb.info.pixelAspectRatio.num), Jb(bb.info.pixelAspectRatio.den)]),
      mL = bb => {
        const Lb = bb.info.decoderConfig.colorSpace;
        return Bb("colr", [Eb(bb.muxer.isQuickTime ? "nclc" : "nclx"), zb(null != Lb?.primaries ? rb.h[Lb.primaries] : 2), zb(null != Lb?.transfer ? rb.x[Lb.transfer] : 2), zb(null != Lb?.matrix ? rb.q[Lb.matrix] : 2), bb.muxer.isQuickTime ? [] : xb((Lb?.fullRange ? 1 : 0) << 7)])
      },
      AL = bb => {
        if (!bb.info.decoderConfig) return null;
        const Lb = bb.info.decoderConfig,
          Qb = Lb.codec.split("."),
          Yb = Number(Qb[1]),
          Vb = Number(Qb[2]),
          Hb = (Number(Qb[3]) << 4) + ((Qb[4] ? Number(Qb[4]) : 1) << 1) + (Qb[8] ? Number(Qb[8]) : Number(Lb.colorSpace?.fullRange ?? 0)),
          Sb = Qb[5] ? Number(Qb[5]) : Lb.colorSpace?.primaries ? rb.h[Lb.colorSpace.primaries] : 1,
          fb = Qb[6] ? Number(Qb[6]) : Lb.colorSpace?.transfer ? rb.x[Lb.colorSpace.transfer] : 1,
          mb = Qb[7] ? Number(Qb[7]) : Lb.colorSpace?.matrix ? rb.q[Lb.colorSpace.matrix] : 1;
        return hb("vpcC", 1, 0, [xb(Yb), xb(Vb), xb(Hb), xb(Sb), xb(fb), xb(mb), zb(0)])
      },
      FL = (bb, Lb) => {
        let Qb, Yb = 0,
          Hb = 16;
        const Sb = Vb.m.includes(Lb.track.source._codec);
        if (Sb) {
          const bb = Lb.track.source._codec,
            {
              sampleSize: Qb
            } = (0, Vb.Y)(bb);
          Hb = 8 * Qb, Hb > 16 && (Yb = 1)
        }
        if (Lb.muxer.isQuickTime && (Yb = 1), 0 === Yb) Qb = [Array(6).fill(0), zb(1), zb(Yb), zb(0), Jb(0), zb(Lb.info.numberOfChannels), zb(Hb), zb(0), zb(0), zb(Lb.info.sampleRate < 65536 ? Lb.info.sampleRate : 0), zb(0)];
        else {
          const bb = Sb ? 0 : -2;
          Qb = [Array(6).fill(0), zb(1), zb(Yb), zb(0), Jb(0), zb(Lb.info.numberOfChannels), zb(Math.min(Hb, 16)), Pb(bb), zb(0), zb(Lb.info.sampleRate < 65536 ? Lb.info.sampleRate : 0), zb(0), Sb ? [Jb(1), Jb(Hb / 8), Jb(Lb.info.numberOfChannels * Hb / 8)] : [Jb(0), Jb(0), Jb(0)], Jb(2)]
        }
        return Bb(bb, Qb, [YQ(Lb.track.source._codec, Lb.muxer.isQuickTime)?.(Lb) ?? null, rL(Lb)])
      },
      wL = bb => {
        let Lb;
        switch (bb.track.source._codec) {
          case "aac":
            Lb = 64;
            break;
          case "mp3":
            Lb = 107;
            break;
          case "vorbis":
            Lb = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${bb.track.source._codec}`)
        }
        let Qb = [...xb(Lb), ...xb(21), ...gb(0), ...Jb(bb.maxBitrate), ...Jb(bb.avgBitrate)];
        if (bb.info.decoderConfig.description) {
          const Lb = (0, rb.$c)(bb.info.decoderConfig.description);
          Qb = [...Qb, ...xb(5), ...Ib(Lb.byteLength), ...Lb]
        }
        return Qb = [...zb(1), ...xb(0), ...xb(4), ...Ib(Qb.length), ...Qb, ...xb(6), ...xb(1), ...xb(2)], Qb = [...xb(3), ...Ib(Qb.length), ...Qb], hb("esds", 0, 0, Qb)
      },
      XL = bb => Bb("wave", void 0, [GL(bb), TL(bb), Bb("\0\0\0\0")]),
      GL = bb => Bb("frma", [Eb(QQ(bb.track.source._codec, bb.info.decoderConfig.codec, bb.muxer.isQuickTime))]),
      TL = bb => {
        const {
          littleEndian: Lb
        } = (0, Vb.Y)(bb.track.source._codec);
        return Bb("enda", [zb(+Lb)])
      },
      kL = bb => {
        let Lb = bb.info.numberOfChannels,
          Qb = 3840,
          Yb = bb.info.sampleRate,
          Vb = 0,
          Hb = 0,
          Sb = new Uint8Array(0);
        const fb = bb.info.decoderConfig?.description;
        if (fb) {
          (0, rb.L)(fb.byteLength >= 18);
          const bb = (0, rb.$c)(fb),
            mb = (0, Tb.tb)(bb);
          Lb = mb.outputChannelCount, Qb = mb.preSkip, Yb = mb.inputSampleRate, Vb = mb.outputGain, Hb = mb.channelMappingFamily, mb.channelMappingTable && (Sb = mb.channelMappingTable)
        }
        return Bb("dOps", [xb(0), xb(Lb), zb(Qb), Jb(Yb), Pb(Vb), xb(Hb), ...Sb])
      },
      iL = bb => {
        const Lb = bb.info.decoderConfig?.description;
        (0, rb.L)(Lb);
        const Qb = (0, rb.$c)(Lb);
        return hb("dfLa", 0, 0, [...Qb.subarray(4)])
      },
      aL = bb => {
        const {
          littleEndian: Lb,
          sampleSize: Qb
        } = (0, Vb.Y)(bb.track.source._codec);
        return hb("pcmC", 0, 0, [xb(+Lb), xb(8 * Qb)])
      },
      lL = bb => {
        (0, rb.L)(bb.info.primingPacket);
        const Lb = (0, Tb.jb)(bb.info.primingPacket.data);
        if (!Lb) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const Qb = new Uint8Array(3),
          Yb = new kb.d(Qb);
        return Yb.writeBits(2, Lb.fscod), Yb.writeBits(5, Lb.bsid), Yb.writeBits(3, Lb.bsmod), Yb.writeBits(3, Lb.acmod), Yb.writeBits(1, Lb.lfeon), Yb.writeBits(5, Lb.bitRateCode), Yb.writeBits(5, 0), Bb("dac3", [...Qb])
      },
      NL = bb => {
        (0, rb.L)(bb.info.primingPacket);
        const Lb = (0, Tb.nb)(bb.info.primingPacket.data);
        if (!Lb) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let Qb = 16;
        for (const Sb of Lb.substreams) Qb += 23, Sb.numDepSub > 0 ? Qb += 9 : Qb += 1;
        const Yb = Math.ceil(Qb / 8),
          Vb = new Uint8Array(Yb),
          Hb = new kb.d(Vb);
        Hb.writeBits(13, Lb.dataRate), Hb.writeBits(3, Lb.substreams.length - 1);
        for (const Sb of Lb.substreams) Hb.writeBits(2, Sb.fscod), Hb.writeBits(5, Sb.bsid), Hb.writeBits(1, 0), Hb.writeBits(1, 0), Hb.writeBits(3, Sb.bsmod), Hb.writeBits(3, Sb.acmod), Hb.writeBits(1, Sb.lfeon), Hb.writeBits(3, 0), Hb.writeBits(4, Sb.numDepSub), Sb.numDepSub > 0 ? Hb.writeBits(9, Sb.chanLoc) : Hb.writeBits(1, 0);
        return Bb("dec3", [...Vb])
      },
      sL = bb => {
        (0, rb.L)(bb.info.primingPacket);
        const Lb = (0, Tb.mb)(bb.info.primingPacket.data);
        if (!Lb) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return Bb("ddts", [...(0, Tb.x)(Lb)])
      },
      xL = (bb, Lb) => Bb(bb, [Array(6).fill(0), zb(1)], [HQ[Lb.track.source._codec](Lb), rL(Lb)]),
      zL = bb => hb("stts", 0, 0, [Jb(bb.timeToSampleTable.length), bb.timeToSampleTable.map((bb => [Jb(bb.sampleCount), Jb(bb.sampleDelta)]))]),
      PL = bb => {
        if (bb.samples.every((bb => "key" === bb.type))) return null;
        const Lb = [...bb.samples.entries()].filter((bb => {
          let [, Lb] = bb;
          return "key" === Lb.type
        }));
        return hb("stss", 0, 0, [Jb(Lb.length), Lb.map((bb => {
          let [Lb] = bb;
          return Jb(Lb + 1)
        }))])
      },
      gL = bb => hb("stsc", 0, 0, [Jb(bb.compactlyCodedChunkTable.length), bb.compactlyCodedChunkTable.map((bb => [Jb(bb.firstChunk), Jb(bb.samplesPerChunk), Jb(1)]))]),
      JL = bb => {
        if ("audio" === bb.type && bb.info.requiresPcmTransformation) {
          const {
            sampleSize: Lb
          } = (0, Vb.Y)(bb.track.source._codec);
          return hb("stsz", 0, 0, [Jb(Lb * bb.info.numberOfChannels), Jb(bb.samples.reduce(((Lb, Qb) => Lb + wQ(Qb.duration, bb.timescale)), 0))])
        }
        return hb("stsz", 0, 0, [Jb(0), Jb(bb.samples.length), bb.samples.map((bb => Jb(bb.size)))])
      },
      eL = bb => bb.finalizedChunks.length > 0 && (0, rb.Wb)(bb.finalizedChunks).offset >= 2 ** 32 ? hb("co64", 0, 0, [Jb(bb.finalizedChunks.length), bb.finalizedChunks.map((bb => Kb(bb.offset)))]) : hb("stco", 0, 0, [Jb(bb.finalizedChunks.length), bb.finalizedChunks.map((bb => Jb(bb.offset)))]),
      KL = bb => hb("ctts", 1, 0, [Jb(bb.compositionTimeOffsetTable.length), bb.compositionTimeOffsetTable.map((bb => [Jb(bb.sampleCount), eb(bb.sampleCompositionTimeOffset)]))]),
      pL = bb => {
        let Lb = 1 / 0,
          Qb = -1 / 0,
          Yb = 1 / 0,
          Vb = -1 / 0;
        (0, rb.L)(bb.compositionTimeOffsetTable.length > 0), (0, rb.L)(bb.samples.length > 0);
        for (let Sb = 0; Sb < bb.compositionTimeOffsetTable.length; Sb++) {
          const Yb = bb.compositionTimeOffsetTable[Sb];
          Lb = Math.min(Lb, Yb.sampleCompositionTimeOffset), Qb = Math.max(Qb, Yb.sampleCompositionTimeOffset)
        }
        for (let Sb = 0; Sb < bb.samples.length; Sb++) {
          const Lb = bb.samples[Sb];
          Yb = Math.min(Yb, wQ(Lb.timestamp, bb.timescale)), Vb = Math.max(Vb, wQ(Lb.timestamp + Lb.duration, bb.timescale))
        }
        const Hb = Math.max(-Lb, 0);
        return Vb >= 2 ** 31 ? null : hb("cslg", 0, 0, [eb(Hb), eb(Lb), eb(Qb), eb(Yb), eb(Vb)])
      },
      ML = bb => Bb("mvex", void 0, bb.map(oL)),
      oL = bb => hb("trex", 0, 0, [Jb(bb.track.id), Jb(1), Jb(0), Jb(0), Jb(0)]),
      jL = (bb, Lb) => Bb("moof", void 0, [IL(bb), ...Lb.map(OL)]),
      IL = bb => hb("mfhd", 0, 0, [Jb(bb)]),
      EL = bb => {
        let Lb = 0,
          Qb = 0;
        const Yb = "delta" === bb.type;
        return Qb |= +Yb, Lb |= Yb ? 1 : 2, Lb << 24 | Qb << 16
      },
      OL = bb => Bb("traf", void 0, [BL(bb), hL(bb), tL(bb)]),
      BL = bb => {
        (0, rb.L)(bb.currentChunk);
        let Lb = 0;
        Lb |= 8, Lb |= 16, Lb |= 32, Lb |= 131072;
        const Qb = bb.currentChunk.samples[1] ?? bb.currentChunk.samples[0],
          Yb = {
            duration: Qb.timescaleUnitsToNextSample,
            size: Qb.size,
            flags: EL(Qb)
          };
        return hb("tfhd", 0, 131128, [Jb(bb.track.id), Jb(Yb.duration), Jb(Yb.size), Jb(Yb.flags)])
      },
      hL = bb => ((0, rb.L)(bb.currentChunk), hb("tfdt", 1, 0, [Kb(wQ(bb.currentChunk.startTimestamp, bb.timescale))])),
      tL = bb => {
        (0, rb.L)(bb.currentChunk);
        const Lb = bb.currentChunk.samples.map((bb => bb.timescaleUnitsToNextSample)),
          Qb = bb.currentChunk.samples.map((bb => bb.size)),
          Yb = bb.currentChunk.samples.map(EL),
          Vb = bb.currentChunk.samples.map((Lb => wQ(Lb.timestamp - Lb.decodeTimestamp, bb.timescale))),
          Hb = new Set(Lb),
          Sb = new Set(Qb),
          fb = new Set(Yb),
          mb = new Set(Vb),
          Ab = 2 === fb.size && Yb[0] !== Yb[1],
          Fb = Hb.size > 1,
          wb = Sb.size > 1,
          Xb = !Ab && fb.size > 1,
          Gb = mb.size > 1 || [...mb].some((bb => 0 !== bb));
        let Tb = 0;
        return Tb |= 1, Tb |= 4 * +Ab, Tb |= 256 * +Fb, Tb |= 512 * +wb, Tb |= 1024 * +Xb, Tb |= 2048 * +Gb, hb("trun", 1, Tb, [Jb(bb.currentChunk.samples.length), Jb(bb.currentChunk.offset - bb.currentChunk.moofOffset || 0), Ab ? Jb(Yb[0]) : [], bb.currentChunk.samples.map(((bb, Hb) => [Fb ? Jb(Lb[Hb]) : [], wb ? Jb(Qb[Hb]) : [], Xb ? Jb(Yb[Hb]) : [], Gb ? eb(Vb[Hb]) : []]))])
      },
      CL = bb => hb("tfra", 1, 0, [Jb(bb.track.id), Jb(63), Jb(bb.finalizedChunks.length), bb.finalizedChunks.map((Lb => [Kb(wQ(Lb.samples[0].timestamp, bb.timescale)), Kb(Lb.moofOffset), Jb(Lb.trafIndex + 1), Jb(1), Jb(1)]))]),
      qL = () => hb("mfro", 0, 0, [Jb(0)]),
      uL = () => Bb("vtte"),
      cL = (bb, Lb, Qb, Yb, Vb) => Bb("vttc", void 0, [null !== Vb ? Bb("vsid", [eb(Vb)]) : null, null !== Qb ? Bb("iden", [...rb.Tc.encode(Qb)]) : null, null !== Lb ? Bb("ctim", [...rb.Tc.encode((0, ib.d)(Lb))]) : null, null !== Yb ? Bb("sttg", [...rb.Tc.encode(Yb)]) : null, Bb("payl", [...rb.Tc.encode(bb)])]),
      yL = bb => Bb("vtta", [...rb.Tc.encode(bb)]),
      WL = bb => {
        const Lb = [],
          Qb = bb.format._options.metadataFormat ?? "auto",
          Yb = bb.output._metadataTags;
        if ("mdir" === Qb || "auto" === Qb && !bb.isQuickTime) {
          const bb = vL(Yb);
          bb && Lb.push(bb)
        } else if ("mdta" === Qb) {
          const bb = RL(Yb);
          bb && Lb.push(bb)
        } else("udta" === Qb || "auto" === Qb && bb.isQuickTime) && DL(Lb, bb.output._metadataTags);
        return 0 === Lb.length ? null : Bb("udta", void 0, Lb)
      },
      DL = (bb, Lb) => {
        for (const {
            key: Qb,
            value: Yb
          }
          of(0, rb.Vb)(Lb)) switch (Qb) {
          case "title":
            bb.push(UL("\xa9nam", Yb));
            break;
          case "description":
            bb.push(UL("\xa9des", Yb));
            break;
          case "artist":
            bb.push(UL("\xa9ART", Yb));
            break;
          case "album":
            bb.push(UL("\xa9alb", Yb));
            break;
          case "albumArtist":
            bb.push(UL("albr", Yb));
            break;
          case "genre":
            bb.push(UL("\xa9gen", Yb));
            break;
          case "date":
            bb.push(UL("\xa9day", Yb.toISOString().slice(0, 10)));
            break;
          case "comment":
            bb.push(UL("\xa9cmt", Yb));
            break;
          case "lyrics":
            bb.push(UL("\xa9lyr", Yb));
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
            (0, rb.K)(Qb)
        }
        if (Lb.raw)
          for (const Qb in Lb.raw) {
            const Yb = Lb.raw[Qb];
            null == Yb || 4 !== Qb.length || bb.some((bb => bb.type === Qb)) || ("string" === typeof Yb ? bb.push(UL(Qb, Yb)) : Yb instanceof Uint8Array && bb.push(Bb(Qb, Array.from(Yb))))
          }
      },
      UL = (bb, Lb) => {
        const Qb = rb.Tc.encode(Lb);
        return Bb(bb, [zb(Qb.length), zb(SQ("und")), Array.from(Qb)])
      },
      ZL = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      nL = (bb, Lb) => {
        const Qb = [];
        for (const {
            key: Yb,
            value: Vb
          }
          of(0, rb.Vb)(bb)) switch (Yb) {
          case "title":
            Qb.push({
              key: Lb ? "title" : "\xa9nam",
              value: dL(Vb)
            });
            break;
          case "description":
            Qb.push({
              key: Lb ? "description" : "\xa9des",
              value: dL(Vb)
            });
            break;
          case "artist":
            Qb.push({
              key: Lb ? "artist" : "\xa9ART",
              value: dL(Vb)
            });
            break;
          case "album":
            Qb.push({
              key: Lb ? "album" : "\xa9alb",
              value: dL(Vb)
            });
            break;
          case "albumArtist":
            Qb.push({
              key: Lb ? "album_artist" : "aART",
              value: dL(Vb)
            });
            break;
          case "comment":
            Qb.push({
              key: Lb ? "comment" : "\xa9cmt",
              value: dL(Vb)
            });
            break;
          case "genre":
            Qb.push({
              key: Lb ? "genre" : "\xa9gen",
              value: dL(Vb)
            });
            break;
          case "beatsPerMinute":
            Lb || Qb.push({
              key: "tmpo",
              value: Bb("data", [Jb(21), Jb(0), zb(Vb)])
            });
            break;
          case "lyrics":
            Qb.push({
              key: Lb ? "lyrics" : "\xa9lyr",
              value: dL(Vb)
            });
            break;
          case "date":
            Qb.push({
              key: Lb ? "date" : "\xa9day",
              value: dL(Vb.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const bb of Vb) "coverFront" === bb.kind && Qb.push({
              key: "covr",
              value: Bb("data", [Jb(ZL[bb.mimeType] ?? 0), Jb(0), Array.from(bb.data)])
            });
            break;
          case "trackNumber":
            if (Lb) {
              const Lb = void 0 !== bb.tracksTotal ? `${Vb}/${bb.tracksTotal}` : Vb.toString();
              Qb.push({
                key: "track",
                value: dL(Lb)
              })
            } else Qb.push({
              key: "trkn",
              value: Bb("data", [Jb(0), Jb(0), zb(0), zb(Vb), zb(bb.tracksTotal ?? 0), zb(0)])
            });
            break;
          case "discNumber":
            Lb || Qb.push({
              key: "disc",
              value: Bb("data", [Jb(0), Jb(0), zb(0), zb(Vb), zb(bb.discsTotal ?? 0), zb(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, rb.K)(Yb)
        }
        if (bb.raw)
          for (const Yb in bb.raw) {
            const Vb = bb.raw[Yb];
            null == Vb || !Lb && 4 !== Yb.length || Qb.some((bb => bb.key === Yb)) || ("string" === typeof Vb ? Qb.push({
              key: Yb,
              value: dL(Vb)
            }) : Vb instanceof Uint8Array ? Qb.push({
              key: Yb,
              value: Bb("data", [Jb(0), Jb(0), Array.from(Vb)])
            }) : Vb instanceof Xb.f && Qb.push({
              key: Yb,
              value: Bb("data", [Jb(ZL[Vb.mimeType] ?? 0), Jb(0), Array.from(Vb.data)])
            }))
          }
        return Qb
      },
      vL = bb => {
        const Lb = nL(bb, !1);
        return 0 === Lb.length ? null : hb("meta", 0, 0, void 0, [Rb(!1, "mdir", "", "appl"), Bb("ilst", void 0, Lb.map((bb => Bb(bb.key, void 0, [bb.value]))))])
      },
      RL = bb => {
        const Lb = nL(bb, !0);
        return 0 === Lb.length ? null : Bb("meta", void 0, [Rb(!1, "mdta", ""), hb("keys", 0, 0, [Jb(Lb.length)], Lb.map((bb => Bb("mdta", [...rb.Tc.encode(bb.key)])))), Bb("ilst", void 0, Lb.map(((bb, Lb) => {
          const Qb = String.fromCharCode(...Jb(Lb + 1));
          return Bb(Qb, void 0, [bb.value])
        })))])
      },
      dL = bb => Bb("data", [Jb(1), Jb(0), ...rb.Tc.encode(bb)]),
      bQ = (bb, Lb) => {
        switch (bb) {
          case "avc":
            return Lb.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return Lb
        }
      },
      LQ = {
        avc: bb => bb.info.decoderConfig && Bb("avcC", [...(0, rb.$c)(bb.info.decoderConfig.description)]),
        hevc: bb => bb.info.decoderConfig && Bb("hvcC", [...(0, rb.$c)(bb.info.decoderConfig.description)]),
        vp8: AL,
        vp9: AL,
        av1: bb => Bb("av1C", (0, Vb.J)(bb.info.decoderConfig.codec)),
        prores: null
      },
      QQ = (bb, Lb, Qb) => {
        switch (bb) {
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
            return Lb
        }
        if (Qb) switch (bb) {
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
        } else switch (bb) {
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
      YQ = (bb, Lb) => {
        switch (bb) {
          case "aac":
          case "mp3":
          case "vorbis":
            return wL;
          case "opus":
            return kL;
          case "flac":
            return iL;
          case "ac3":
            return lL;
          case "eac3":
            return NL;
          case "dts":
            return sL
        }
        if (Lb) switch (bb) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return XL
        } else switch (bb) {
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
            return aL
        }
        return null
      },
      VQ = {
        webvtt: "wvtt"
      },
      HQ = {
        webvtt: bb => Bb("vttC", [...rb.Tc.encode(bb.info.config.description)])
      },
      SQ = bb => {
        (0, rb.L)(3 === bb.length);
        let Lb = 0;
        for (let Qb = 0; Qb < 3; Qb++) Lb <<= 5, Lb += bb.charCodeAt(Qb) - 96;
        return Lb
      };
    var rQ = Qb(43764),
      fQ = Qb(43771);
    const mQ = bb => {
        const Lb = bb.filePos,
          Qb = Ab(bb, 9),
          Yb = new kb.d(Qb);
        if (4095 !== Yb.readBits(12)) return null;
        Yb.skipBits(1);
        if (0 !== Yb.readBits(2)) return null;
        const Vb = Yb.readBits(1),
          Hb = Yb.readBits(2) + 1,
          Sb = Yb.readBits(4);
        if (15 === Sb) return null;
        Yb.skipBits(1);
        const rb = Yb.readBits(3);
        if (0 === rb) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        Yb.skipBits(1), Yb.skipBits(1), Yb.skipBits(1), Yb.skipBits(1);
        const fb = Yb.readBits(13);
        Yb.skipBits(11);
        const mb = Yb.readBits(2) + 1;
        if (1 !== mb) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let Fb = null;
        return 1 === Vb ? bb.filePos -= 2 : Fb = Yb.readBits(16), {
          objectType: Hb,
          samplingFrequencyIndex: Sb,
          channelConfiguration: rb,
          frameLength: fb,
          numberOfAacFrames: mb,
          crcCheck: Fb,
          startPos: Lb
        }
      },
      AQ = 57600,
      FQ = bb => {
        const Lb = {},
          Qb = bb.track;
        return void 0 !== Qb.metadata.name && (Lb.name = Qb.metadata.name), Lb
      },
      wQ = function(bb, Lb) {
        const Qb = bb * Lb;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(Qb) : Qb
      },
      XQ = bb => {
        if (0 === bb.samples.length) return 0;
        let Lb = 1 / 0,
          Qb = -1 / 0;
        for (let Yb = 0; Yb < bb.samples.length; Yb++) {
          const Vb = bb.samples[Yb];
          Vb.timestamp < Lb && (Lb = Vb.timestamp), Vb.timestamp + Vb.duration > Qb && (Qb = Vb.timestamp + Vb.duration)
        }
        return Lb === 1 / 0 ? 0 : Qb - Lb
      };
    class GQ extends Gb {
      constructor(bb, Lb) {
        super(bb), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new fQ.e, this.auxWriter = new rQ.e(this.auxTarget, !1), this.auxBoxWriter = new lb(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, rb.mc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = Lb, this.formatOptions = {
          ...Lb._options
        }, this.isQuickTime = Lb instanceof BQ, this.isCmaf = Lb instanceof OQ, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (Lb instanceof OQ ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const bb = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((bb => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : bb instanceof fQ.e)), this.boxWriter = new lb(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof fQ.e && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const bb = await this.output._getInitTarget(),
            Lb = new rQ.e(bb, !0);
          Lb.start(), this.initWriter = Lb, this.initBoxWriter = new lb(Lb)
        }
        const Lb = this.output.tracks.some((bb => bb.isVideoTrack() && "avc" === bb.source._codec));
        {
          const bb = this.initBoxWriter ?? this.boxWriter;
          if ((0, rb.L)(bb), this.formatOptions.onFtyp && bb.writer.startTrackingWrites(), bb.writeBox((bb => {
              const Lb = 512;
              return bb.isQuickTime ? Bb("ftyp", [Eb("qt  "), Jb(Lb), Eb("qt  ")]) : bb.fragmented ? bb.cmaf ? Bb("ftyp", [Eb("iso5"), Jb(Lb), Eb("iso5"), Eb("iso6"), Eb("mp41"), Eb("cmfc"), Eb("dash")]) : Bb("ftyp", [Eb("iso5"), Jb(Lb), Eb("iso5"), Eb("iso6"), Eb("mp41")]) : Bb("ftyp", [Eb("isom"), Jb(Lb), Eb("isom"), bb.holdsAvc ? Eb("avc1") : [], Eb("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: Lb,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: Lb,
              start: Qb
            } = bb.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(Lb, Qb)
          }
          this.ftypSize = bb.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const Qb of this.output.tracks)
            if (void 0 === Qb.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, rb.L)(this.writer), (0, rb.L)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = qb(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const Qb of this.output.tracks) Qb.isVideoTrack() && Qb.metadata.decoderConfig ? this.getVideoTrackData(Qb, Qb.metadata.primingPacket ?? null, {
          decoderConfig: Qb.metadata.decoderConfig
        }) : Qb.isAudioTrack() && Qb.metadata.decoderConfig && this.getAudioTrackData(Qb, Qb.metadata.primingPacket ?? null, {
          decoderConfig: Qb.metadata.decoderConfig
        });
        bb()
      }
      allTracksAreKnown() {
        for (const bb of this.output.tracks)
          if (!bb.source._closed && !this.trackDatas.some((Lb => Lb.track === bb))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const bb = this.trackDatas.map((bb => {
          if ("video" === bb.type) return bb.info.decoderConfig.codec;
          if ("audio" === bb.type) return bb.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [bb.track.source._codec]
        }));
        return (bb => {
          let Lb = (bb.hasVideo ? "video/" : bb.hasAudio ? "audio/" : "application/") + (bb.isQuickTime ? "quicktime" : "mp4");
          bb.codecStrings.length > 0 && (Lb += `; codecs="${[...new Set(bb.codecStrings)].join(", ")}"`);
          return Lb
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((bb => "video" === bb.type)),
          hasAudio: this.trackDatas.some((bb => "audio" === bb.type)),
          codecStrings: bb
        })
      }
      getVideoTrackData(bb, Lb, Qb) {
        const Yb = this.trackDatas.find((Lb => Lb.track === bb));
        if (Yb) return Yb;
        (0, Vb.eb)(Qb, bb.source._codec), (0, rb.L)(Qb), (0, rb.L)(Qb.decoderConfig);
        const Hb = {
          ...Qb.decoderConfig
        };
        (0, rb.L)(void 0 !== Hb.codedWidth), (0, rb.L)(void 0 !== Hb.codedHeight);
        let Sb = !1;
        if ("avc" !== bb.source._codec || Hb.description) {
          if ("hevc" === bb.source._codec && !Hb.description) {
            if (!Lb) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const bb = (0, Tb.V)(Lb.data);
            if (!bb) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            Hb.description = (0, Tb.Db)(bb), Sb = !0
          }
        } else {
          if (!Lb) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const bb = (0, Tb.R)(Lb.data);
          if (!bb) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          Hb.description = (0, Tb.Ab)(bb), Sb = !0
        }
        const fb = (0, rb.db)(1 / (bb.metadata.frameRate ?? AQ), 1e6).den,
          mb = Hb.displayAspectWidth,
          Ab = Hb.displayAspectHeight,
          Fb = void 0 === mb || void 0 === Ab ? {
            num: 1,
            den: 1
          } : (0, rb.Nc)({
            num: mb * Hb.codedHeight,
            den: Ab * Hb.codedWidth
          }),
          wb = "ap4h" === Hb.codec || "ap4x" === Hb.codec,
          Xb = {
            muxer: this,
            track: bb,
            type: "video",
            info: {
              width: Hb.codedWidth,
              height: Hb.codedHeight,
              pixelAspectRatio: Fb,
              decoderConfig: Hb,
              requiresAnnexBTransformation: Sb,
              hasAlphaChannel: wb
            },
            timescale: fb,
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
            avgBitrate: bb.source._nominalBitrate ?? bb.metadata.averageBitrate ?? 0,
            maxBitrate: bb.source._nominalBitrate ?? bb.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(Xb), this.trackDatas.sort(((bb, Lb) => bb.track.id - Lb.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Xb
      }
      getAudioTrackData(bb, Lb, Qb) {
        const Hb = this.trackDatas.find((Lb => Lb.track === bb));
        if (Hb) return Hb;
        (0, Vb.ab)(Qb, bb.source._codec), (0, rb.L)(Qb), (0, rb.L)(Qb.decoderConfig);
        const Sb = {
          ...Qb.decoderConfig
        };
        let mb = !1;
        if ("aac" === bb.source._codec && !Sb.description) {
          if (!Lb) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const bb = mQ(fb.tempFromBytes(Lb.data));
          if (!bb) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const Qb = Yb.e[bb.samplingFrequencyIndex],
            Vb = Yb.c[bb.channelConfiguration];
          if (void 0 === Qb || void 0 === Vb) throw new Error("Invalid ADTS frame header.");
          Sb.description = (0, Yb.h)({
            objectType: bb.objectType,
            outputSampleRate: Qb,
            outputNumberOfChannels: Vb
          }), mb = !0
        }
        if (!Lb) {
          if ("ac3" === bb.source._codec || "eac3" === bb.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === bb.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const Ab = {
          muxer: this,
          track: bb,
          type: "audio",
          info: {
            numberOfChannels: Qb.decoderConfig.numberOfChannels,
            sampleRate: Qb.decoderConfig.sampleRate,
            decoderConfig: Sb,
            requiresPcmTransformation: !this.isFragmented && Vb.m.includes(bb.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: mb,
            primingPacket: Lb
          },
          timescale: Sb.sampleRate,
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
          avgBitrate: bb.source._nominalBitrate ?? bb.metadata.averageBitrate ?? 0,
          maxBitrate: bb.source._nominalBitrate ?? bb.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(Ab), this.trackDatas.sort(((bb, Lb) => bb.track.id - Lb.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Ab
      }
      getSubtitleTrackData(bb, Lb) {
        const Qb = this.trackDatas.find((Lb => Lb.track === bb));
        if (Qb) return Qb;
        (0, Vb.db)(Lb), (0, rb.L)(Lb), (0, rb.L)(Lb.config);
        const Yb = {
          muxer: this,
          track: bb,
          type: "subtitle",
          info: {
            config: Lb.config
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
          avgBitrate: bb.source._nominalBitrate ?? bb.metadata.averageBitrate ?? 0,
          maxBitrate: bb.source._nominalBitrate ?? bb.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(Yb), this.trackDatas.sort(((bb, Lb) => bb.track.id - Lb.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Yb
      }
      async addEncodedVideoPacket(bb, Lb, Qb) {
        const Yb = await this.mutex.acquire();
        try {
          const Yb = this.getVideoTrackData(bb, Lb, Qb);
          let Vb = Lb.data;
          if (Yb.info.requiresAnnexBTransformation) {
            const bb = [...(0, Tb.db)(Vb)].map((bb => Vb.subarray(bb.offset, bb.offset + bb.length)));
            if (0 === bb.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            Vb = (0, Tb.C)(bb, 4)
          }
          this.validateTimestamp(Yb.track, Lb.timestamp, "key" === Lb.type);
          const Hb = this.createSampleForTrack(Yb, Vb, Lb.timestamp, Lb.duration, Lb.type);
          await this.registerSample(Yb, Hb)
        } finally {
          Yb()
        }
      }
      async addEncodedAudioPacket(bb, Lb, Qb) {
        const Yb = await this.mutex.acquire();
        try {
          const Yb = this.getAudioTrackData(bb, Lb, Qb);
          let Hb = Lb.data;
          if (Yb.info.requiresAdtsStripping) {
            const bb = mQ(fb.tempFromBytes(Hb));
            if (!bb) throw new Error("Expected ADTS frame, didn't get one.");
            const Lb = null === bb.crcCheck ? 7 : 9;
            Hb = Hb.subarray(Lb)
          }
          this.validateTimestamp(Yb.track, Lb.timestamp, "key" === Lb.type);
          let Sb = Lb.timestamp,
            rb = Lb.duration;
          if (Yb.info.requiresPcmTransformation) {
            const bb = (0, Vb.Y)(Yb.info.decoderConfig.codec).sampleSize * Yb.info.numberOfChannels;
            if (rb = Hb.byteLength / bb / Yb.info.sampleRate, null !== Yb.info.expectedNextPcmPacketTimestamp) {
              const bb = Sb - Yb.info.expectedNextPcmPacketTimestamp;
              if (bb < .01) Sb = Yb.info.expectedNextPcmPacketTimestamp;
              else {
                const Lb = await this.padWithSilence(Yb, Yb.info.expectedNextPcmPacketTimestamp, bb);
                Sb = Yb.info.expectedNextPcmPacketTimestamp + Lb
              }
            }
            Yb.info.expectedNextPcmPacketTimestamp = Sb + rb
          }
          const mb = this.createSampleForTrack(Yb, Hb, Sb, rb, Lb.type);
          await this.registerSample(Yb, mb)
        } finally {
          Yb()
        }
      }
      async padWithSilence(bb, Lb, Qb) {
        const Yb = wQ(Qb, bb.timescale);
        if (Qb = Yb / bb.timescale, Yb > 0) {
          const {
            sampleSize: Hb,
            silentValue: Sb
          } = (0, Vb.Y)(bb.info.decoderConfig.codec), rb = Yb * bb.info.numberOfChannels, fb = new Uint8Array(Hb * rb).fill(Sb), mb = this.createSampleForTrack(bb, new Uint8Array(fb.buffer), Lb, Qb, "key");
          await this.registerSample(bb, mb)
        }
        return Qb
      }
      async addSubtitleCue(bb, Lb, Qb) {
        const Yb = await this.mutex.acquire();
        try {
          const Yb = this.getSubtitleTrackData(bb, Qb);
          this.validateTimestamp(Yb.track, Lb.timestamp, !0), "webvtt" === bb.source._codec && (Yb.cueQueue.push(Lb), await this.processWebVTTCues(Yb, Lb.timestamp))
        } finally {
          Yb()
        }
      }
      async processWebVTTCues(bb, Lb) {
        for (; bb.cueQueue.length > 0;) {
          bb.lastCueEndTimestamp ??= Math.min(0, bb.cueQueue[0].timestamp);
          const Qb = new Set([]);
          for (const mb of bb.cueQueue)(0, rb.L)(mb.timestamp <= Lb), (0, rb.L)(bb.lastCueEndTimestamp <= mb.timestamp + mb.duration), Qb.add(Math.max(mb.timestamp, bb.lastCueEndTimestamp)), Qb.add(mb.timestamp + mb.duration);
          const Yb = [...Qb].sort(((bb, Lb) => bb - Lb)),
            Vb = Yb[0],
            Hb = Yb[1] ?? Vb;
          if (Lb < Hb) break;
          if (bb.lastCueEndTimestamp < Vb) {
            this.auxWriter.seek(0);
            const Lb = uL();
            this.auxBoxWriter.writeBox(Lb);
            const Qb = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              Yb = this.createSampleForTrack(bb, Qb, bb.lastCueEndTimestamp, Vb - bb.lastCueEndTimestamp, "key");
            await this.registerSample(bb, Yb), bb.lastCueEndTimestamp = Vb
          }
          this.auxWriter.seek(0);
          for (let Lb = 0; Lb < bb.cueQueue.length; Lb++) {
            const Qb = bb.cueQueue[Lb];
            if (Qb.timestamp >= Hb) break;
            ib.f.lastIndex = 0;
            const Yb = ib.f.test(Qb.text),
              Sb = Qb.timestamp + Qb.duration;
            let rb = bb.cueToSourceId.get(Qb);
            if (void 0 === rb && Hb < Sb && (rb = bb.nextSourceId++, bb.cueToSourceId.set(Qb, rb)), Qb.notes) {
              const bb = yL(Qb.notes);
              this.auxBoxWriter.writeBox(bb)
            }
            const fb = cL(Qb.text, Yb ? Vb : null, Qb.identifier ?? null, Qb.settings ?? null, rb ?? null);
            this.auxBoxWriter.writeBox(fb), Sb === Hb && bb.cueQueue.splice(Lb--, 1)
          }
          const Sb = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            fb = this.createSampleForTrack(bb, Sb, Vb, Hb - Vb, "key");
          await this.registerSample(bb, fb), bb.lastCueEndTimestamp = Hb
        }
      }
      createSampleForTrack(bb, Lb, Qb, Yb, Vb) {
        return {
          timestamp: Qb,
          decodeTimestamp: Qb,
          duration: Yb,
          data: Lb,
          size: Lb.byteLength,
          type: Vb,
          timescaleUnitsToNextSample: wQ(Yb, bb.timescale)
        }
      }
      processTimestamps(bb, Lb) {
        if (0 === bb.timestampProcessingQueue.length) return;
        if ("audio" === bb.type && bb.info.requiresPcmTransformation) {
          (0, rb.L)(!this.isFragmented), bb.startTimestampOffset ??= bb.timestampProcessingQueue[0].timestamp;
          let Lb = 0;
          for (let Qb = 0; Qb < bb.timestampProcessingQueue.length; Qb++) {
            const Yb = bb.timestampProcessingQueue[Qb];
            Lb += wQ(Yb.duration, bb.timescale)
          }
          if (0 === bb.timeToSampleTable.length) bb.timeToSampleTable.push({
            sampleCount: Lb,
            sampleDelta: 1
          });
          else {
            (0, rb.Wb)(bb.timeToSampleTable).sampleCount += Lb
          }
          return void(bb.timestampProcessingQueue.length = 0)
        }
        const Qb = bb.timestampProcessingQueue.map((bb => bb.timestamp)).sort(((bb, Lb) => bb - Lb));
        this.isFragmented ? bb.startTimestampOffset ??= Math.min(Qb[0], 0) : bb.startTimestampOffset ??= Qb[0];
        for (let Yb = 0; Yb < bb.timestampProcessingQueue.length; Yb++) {
          const Lb = bb.timestampProcessingQueue[Yb];
          Lb.decodeTimestamp = Qb[Yb];
          const Vb = wQ(Lb.timestamp - Lb.decodeTimestamp, bb.timescale),
            Hb = wQ(Lb.duration, bb.timescale);
          if (null !== bb.lastTimescaleUnits) {
            (0, rb.L)(bb.lastSample);
            const Qb = wQ(Lb.decodeTimestamp, bb.timescale, !1),
              Yb = Math.round(Qb - bb.lastTimescaleUnits);
            if ((0, rb.L)(Yb >= 0), bb.lastTimescaleUnits += Yb, bb.lastSample.timescaleUnitsToNextSample = Yb, !this.isFragmented) {
              let Lb = (0, rb.Wb)(bb.timeToSampleTable);
              if ((0, rb.L)(Lb), 1 === Lb.sampleCount) {
                Lb.sampleDelta = Yb;
                const Qb = bb.timeToSampleTable[bb.timeToSampleTable.length - 2];
                Qb && Qb.sampleDelta === Yb && (Qb.sampleCount++, bb.timeToSampleTable.pop(), Lb = Qb)
              } else Lb.sampleDelta !== Yb && (Lb.sampleCount--, bb.timeToSampleTable.push(Lb = {
                sampleCount: 1,
                sampleDelta: Yb
              }));
              Lb.sampleDelta === Hb ? Lb.sampleCount++ : bb.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: Hb
              });
              const Qb = (0, rb.Wb)(bb.compositionTimeOffsetTable);
              (0, rb.L)(Qb), Qb.sampleCompositionTimeOffset === Vb ? Qb.sampleCount++ : bb.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: Vb
              })
            }
          } else bb.lastTimescaleUnits = wQ(Lb.decodeTimestamp, bb.timescale, !1), this.isFragmented || (bb.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: Hb
          }), bb.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: Vb
          }));
          bb.lastSample = Lb
        }
        if (bb.timestampProcessingQueue.length = 0, (0, rb.L)(bb.lastSample), (0, rb.L)(null !== bb.lastTimescaleUnits), void 0 !== Lb && 0 === bb.lastSample.timescaleUnitsToNextSample) {
          (0, rb.L)("key" === Lb.type);
          const Qb = wQ(Lb.timestamp, bb.timescale, !1),
            Yb = Math.round(Qb - bb.lastTimescaleUnits);
          bb.lastSample.timescaleUnitsToNextSample = Yb
        }
      }
      async registerSample(bb, Lb) {
        "key" === Lb.type && this.processTimestamps(bb, Lb), bb.timestampProcessingQueue.push(Lb), this.isFragmented ? (bb.sampleQueue.push(Lb), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(bb, Lb) : await this.addSampleToTrack(bb, Lb)
      }
      async addSampleToTrack(bb, Lb) {
        if (!this.isFragmented && (bb.samples.push(Lb), "reserve" === this.fastStart)) {
          const Lb = bb.track.metadata.maximumPacketCount;
          if ((0, rb.L)(void 0 !== Lb), bb.samples.length > Lb) throw new Error(`Track #${bb.track.id} has already reached the maximum packet count (${Lb}). Either add less packets or increase the maximum packet count.`)
        }
        let Qb = !1;
        if (bb.currentChunk) {
          bb.currentChunk.startTimestamp = Math.min(bb.currentChunk.startTimestamp, Lb.timestamp);
          const Yb = Lb.timestamp - bb.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const Vb = this.trackDatas.every((Qb => {
              if (bb === Qb) return "key" === Lb.type;
              const Yb = Qb.sampleQueue[0];
              return Yb ? "key" === Yb.type : Qb.closed
            }));
            Yb >= this.minimumFragmentDuration && Vb && Lb.timestamp > this.maxWrittenTimestamp && (Qb = !0, await this.finalizeFragment())
          } else Qb = Yb >= .5
        } else Qb = !0;
        Qb && (bb.currentChunk && await this.finalizeCurrentChunk(bb), bb.currentChunk = {
          startTimestamp: Lb.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, rb.L)(bb.currentChunk), bb.currentChunk.samples.push(Lb), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, Lb.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, Lb.timestamp + Lb.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, Lb.timestamp))
      }
      async finalizeCurrentChunk(bb) {
        if ((0, rb.L)(!this.isFragmented), (0, rb.L)(this.writer), !bb.currentChunk) return;
        bb.finalizedChunks.push(bb.currentChunk), this.finalizedChunks.push(bb.currentChunk);
        let Lb = bb.currentChunk.samples.length;
        if ("audio" === bb.type && bb.info.requiresPcmTransformation && (Lb = bb.currentChunk.samples.reduce(((Lb, Qb) => Lb + wQ(Qb.duration, bb.timescale)), 0)), 0 !== bb.compactlyCodedChunkTable.length && (0, rb.Wb)(bb.compactlyCodedChunkTable).samplesPerChunk === Lb || bb.compactlyCodedChunkTable.push({
            firstChunk: bb.finalizedChunks.length,
            samplesPerChunk: Lb
          }), "in-memory" !== this.fastStart) {
          bb.currentChunk.offset = this.writer.getPos();
          for (const Lb of bb.currentChunk.samples)(0, rb.L)(Lb.data), this.writer.write(Lb.data), Lb.data = null;
          await this.writer.flush()
        } else bb.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, rb.L)(this.isFragmented), bb || this.allTracksAreKnown()) bb: for (;;) {
          let Lb = null,
            Qb = 1 / 0;
          for (const Vb of this.trackDatas) {
            if (!bb && 0 === Vb.sampleQueue.length && !Vb.closed) break bb;
            Vb.sampleQueue.length > 0 && Vb.sampleQueue[0].timestamp < Qb && (Lb = Vb, Qb = Vb.sampleQueue[0].timestamp)
          }
          if (!Lb) break;
          const Yb = Lb.sampleQueue.shift();
          await this.addSampleToTrack(Lb, Yb)
        }
      }
      async finalizeFragment() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, rb.L)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const bb = this.initBoxWriter ?? this.boxWriter;
          (0, rb.L)(bb), this.formatOptions.onMoov && bb.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const Lb = ub(this);
          if (bb.writeBox(Lb), this.formatOptions.onMoov) {
            const {
              data: Lb,
              start: Qb
            } = bb.writer.stopTrackingWrites();
            this.formatOptions.onMoov(Lb, Qb)
          }
          if (this.isCmaf) {
            (0, rb.L)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new lb(this.writer);
            const bb = this.boxWriter.measureBox(tb()),
              Lb = this.boxWriter.measureBox(Cb(this, 0));
            this.segmentHeaderSize = bb + Lb, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, rb.L)(this.writer), (0, rb.L)(this.boxWriter);
        const Lb = this.trackDatas.filter((bb => bb.currentChunk));
        if (0 === Lb.length) return void(bb && await this.writer.flush());
        const Qb = this.nextFragmentNumber++,
          Yb = jL(Qb, Lb),
          Vb = this.writer.getPos(),
          Hb = Vb + this.boxWriter.measureBox(Yb);
        let Sb = Hb + 8,
          fb = 1 / 0;
        for (let Xb = 0; Xb < Lb.length; Xb++) {
          const bb = Lb[Xb];
          (0, rb.L)(bb.currentChunk), (0, rb.L)(null !== bb.startTimestampOffset), bb.currentChunk.offset = Sb, bb.currentChunk.moofOffset = Vb, bb.currentChunk.trafIndex = Xb, bb.currentChunk.startTimestamp -= bb.startTimestampOffset;
          for (const Lb of bb.currentChunk.samples) Sb += Lb.size, Lb.timestamp -= bb.startTimestampOffset, Lb.decodeTimestamp -= bb.startTimestampOffset;
          fb = Math.min(fb, bb.currentChunk.startTimestamp)
        }
        const mb = Sb - Hb,
          Ab = mb >= 2 ** 32;
        if (Ab)
          for (const rb of Lb) rb.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const Fb = jL(Qb, Lb);
        if (this.boxWriter.writeBox(Fb), this.formatOptions.onMoof) {
          const {
            data: bb,
            start: Lb
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(bb, Lb, fb)
        }(0, rb.L)(this.writer.getPos() === Hb), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const wb = qb(Ab);
        wb.size = mb, this.boxWriter.writeBox(wb), this.writer.seek(Hb + (Ab ? 16 : 8));
        for (const rb of Lb)
          for (const bb of rb.currentChunk.samples) this.writer.write(bb.data), bb.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: bb,
            start: Lb
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(bb, Lb)
        }
        for (const rb of Lb) rb.finalizedChunks.push(rb.currentChunk), this.finalizedChunks.push(rb.currentChunk), rb.currentChunk = null;
        bb && await this.writer.flush()
      }
      async registerSampleFastStartReserve(bb, Lb) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(bb, Lb)) : bb.sampleQueue.push(Lb)
      }
      async createFastStartReserveMdat() {
        (0, rb.L)(this.writer), (0, rb.L)(this.boxWriter), this.ensureOneEnabledTrack();
        const bb = ub(this),
          Lb = this.boxWriter.measureBox(bb) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, rb.L)(null !== this.ftypSize), this.writer.seek(this.ftypSize + Lb), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = qb(!0), this.boxWriter.writeBox(this.mdat);
        for (const Qb of this.trackDatas) {
          for (const bb of Qb.sampleQueue) await this.addSampleToTrack(Qb, bb);
          Qb.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, rb.L)("reserve" === this.fastStart);
        let bb = 0;
        for (const Lb of this.trackDatas) {
          const Qb = Lb.track.metadata.maximumPacketCount;
          (0, rb.L)(void 0 !== Qb), bb += 8 * Math.ceil(2 / 3 * Qb), bb += 4 * Qb, bb += 8 * Math.ceil(2 / 3 * Qb), bb += 12 * Math.ceil(2 / 3 * Qb), bb += 4 * Qb, bb += 8 * Qb
        }
        return bb
      }
      async onTrackClose(bb) {
        const Lb = await this.mutex.acquire(),
          Qb = this.trackDatas.find((Lb => Lb.track === bb));
        Qb && (Qb.closed = !0, "subtitle" === Qb.type && "webvtt" === bb.source._codec && await this.processWebVTTCues(Qb, 1 / 0), this.processTimestamps(Qb)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), Lb()
      }
      ensureOneEnabledTrack() {
        for (const bb of ["video", "audio", "subtitle"]) {
          const Lb = this.trackDatas.filter((Lb => Lb.type === bb));
          if (0 === Lb.length) continue;
          if (!Lb.some((bb => !1 !== bb.track.metadata.disposition?.default))) {
            const bb = Lb[0];
            bb.track.metadata.disposition = {
              ...bb.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, rb.L)(this.isFragmented);
        const bb = await this.mutex.acquire();
        try {
          for (const bb of this.trackDatas) "subtitle" === bb.type && "webvtt" === bb.track.source._codec && await this.processWebVTTCues(bb, 1 / 0), this.processTimestamps(bb);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          bb()
        }
      }
      async finalize() {
        const bb = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const Qb of this.trackDatas) Qb.closed = !0, "subtitle" === Qb.type && "webvtt" === Qb.track.source._codec && await this.processWebVTTCues(Qb, 1 / 0), this.processTimestamps(Qb);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const Qb of this.trackDatas) {
            await this.finalizeCurrentChunk(Qb);
            const bb = XQ(Qb);
            if (bb > 0) {
              let Lb = 0;
              for (const bb of Qb.samples) Lb += bb.size;
              Qb.avgBitrate = Math.round(8 * Lb / bb)
            } else Qb.avgBitrate = 0;
            let Lb = 0,
              Yb = 0,
              Vb = 0;
            for (let Hb = 0; Hb < Qb.samples.length; Hb++) {
              const bb = Qb.samples[Hb];
              for (Yb += bb.size; bb.decodeTimestamp - Qb.samples[Lb].decodeTimestamp >= 1;) Yb -= Qb.samples[Lb].size, Lb++;
              Vb = Math.max(Vb, Yb)
            }
            if (Qb.maxBitrate = 8 * Vb, null !== Qb.startTimestampOffset)
              for (let Hb = 0; Hb < Qb.samples.length; Hb++) {
                const bb = Qb.samples[Hb];
                bb.timestamp -= Qb.startTimestampOffset, bb.decodeTimestamp -= Qb.startTimestampOffset
              }
          }
        if ((0, rb.L)(this.writer), (0, rb.L)(this.boxWriter), "in-memory" === this.fastStart) {
          let bb;
          this.mdat = qb(!1);
          for (let Qb = 0; Qb < 2; Qb++) {
            const Lb = ub(this),
              Qb = this.boxWriter.measureBox(Lb);
            bb = this.boxWriter.measureBox(this.mdat);
            let Yb = this.writer.getPos() + Qb + bb;
            for (const Vb of this.finalizedChunks) {
              Vb.offset = Yb;
              for (const {
                  data: Lb
                }
                of Vb.samples)(0, rb.L)(Lb), Yb += Lb.byteLength, bb += Lb.byteLength
            }
            if (Yb < 2 ** 32) break;
            bb >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const Lb = ub(this);
          if (this.boxWriter.writeBox(Lb), this.formatOptions.onMoov) {
            const {
              data: bb,
              start: Lb
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(bb, Lb)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = bb, this.boxWriter.writeBox(this.mdat);
          for (const Qb of this.finalizedChunks)
            for (const bb of Qb.samples)(0, rb.L)(bb.data), this.writer.write(bb.data), bb.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: bb,
              start: Lb
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(bb, Lb)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const bb = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(tb()), this.boxWriter.writeBox(Cb(this, bb))
          } else {
            const bb = this.writer.getPos(),
              Qb = (Lb = this.trackDatas, Bb("mfra", void 0, [...Lb.map(CL), qL()]));
            this.boxWriter.writeBox(Qb);
            const Yb = this.writer.getPos() - bb;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(Yb)
          }
        else {
          (0, rb.L)(this.mdat);
          const bb = this.boxWriter.offsets.get(this.mdat);
          (0, rb.L)(void 0 !== bb);
          const Lb = this.writer.getPos() - bb;
          if (this.mdat.size = Lb, this.mdat.largeSize = Lb >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: bb,
              start: Lb
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(bb, Lb)
          }
          const Qb = ub(this);
          if ("reserve" === this.fastStart) {
            (0, rb.L)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(Qb);
            const bb = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: bb
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(Qb);
          if (this.formatOptions.onMoov) {
            const {
              data: bb,
              start: Lb
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(bb, Lb)
          }
        }
        var Lb;
        bb()
      }
    }
    class TQ {
      constructor(bb) {
        this.value = bb
      }
    }
    class kQ {
      constructor(bb) {
        this.value = bb
      }
    }
    class iQ {
      constructor(bb) {
        this.value = bb
      }
    }
    class aQ {
      constructor(bb) {
        this.value = bb
      }
    }
    var lQ;
    ! function(bb) {
      bb[bb.EBML = 440786851] = "EBML", bb[bb.EBMLVersion = 17030] = "EBMLVersion", bb[bb.EBMLReadVersion = 17143] = "EBMLReadVersion", bb[bb.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", bb[bb.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", bb[bb.DocType = 17026] = "DocType", bb[bb.DocTypeVersion = 17031] = "DocTypeVersion", bb[bb.DocTypeReadVersion = 17029] = "DocTypeReadVersion", bb[bb.Void = 236] = "Void", bb[bb.Segment = 408125543] = "Segment", bb[bb.SeekHead = 290298740] = "SeekHead", bb[bb.Seek = 19899] = "Seek", bb[bb.SeekID = 21419] = "SeekID", bb[bb.SeekPosition = 21420] = "SeekPosition", bb[bb.Duration = 17545] = "Duration", bb[bb.Info = 357149030] = "Info", bb[bb.TimestampScale = 2807729] = "TimestampScale", bb[bb.MuxingApp = 19840] = "MuxingApp", bb[bb.WritingApp = 22337] = "WritingApp", bb[bb.Tracks = 374648427] = "Tracks", bb[bb.TrackEntry = 174] = "TrackEntry", bb[bb.TrackNumber = 215] = "TrackNumber", bb[bb.TrackUID = 29637] = "TrackUID", bb[bb.TrackType = 131] = "TrackType", bb[bb.FlagEnabled = 185] = "FlagEnabled", bb[bb.FlagDefault = 136] = "FlagDefault", bb[bb.FlagForced = 21930] = "FlagForced", bb[bb.FlagOriginal = 21934] = "FlagOriginal", bb[bb.FlagHearingImpaired = 21931] = "FlagHearingImpaired", bb[bb.FlagVisualImpaired = 21932] = "FlagVisualImpaired", bb[bb.FlagCommentary = 21935] = "FlagCommentary", bb[bb.FlagLacing = 156] = "FlagLacing", bb[bb.Name = 21358] = "Name", bb[bb.Language = 2274716] = "Language", bb[bb.LanguageBCP47 = 2274717] = "LanguageBCP47", bb[bb.CodecID = 134] = "CodecID", bb[bb.CodecPrivate = 25506] = "CodecPrivate", bb[bb.CodecDelay = 22186] = "CodecDelay", bb[bb.SeekPreRoll = 22203] = "SeekPreRoll", bb[bb.DefaultDuration = 2352003] = "DefaultDuration", bb[bb.Video = 224] = "Video", bb[bb.PixelWidth = 176] = "PixelWidth", bb[bb.PixelHeight = 186] = "PixelHeight", bb[bb.DisplayWidth = 21680] = "DisplayWidth", bb[bb.DisplayHeight = 21690] = "DisplayHeight", bb[bb.DisplayUnit = 21682] = "DisplayUnit", bb[bb.AlphaMode = 21440] = "AlphaMode", bb[bb.Audio = 225] = "Audio", bb[bb.SamplingFrequency = 181] = "SamplingFrequency", bb[bb.Channels = 159] = "Channels", bb[bb.BitDepth = 25188] = "BitDepth", bb[bb.SimpleBlock = 163] = "SimpleBlock", bb[bb.BlockGroup = 160] = "BlockGroup", bb[bb.Block = 161] = "Block", bb[bb.BlockAdditions = 30113] = "BlockAdditions", bb[bb.BlockMore = 166] = "BlockMore", bb[bb.BlockAdditional = 165] = "BlockAdditional", bb[bb.BlockAddID = 238] = "BlockAddID", bb[bb.BlockDuration = 155] = "BlockDuration", bb[bb.ReferenceBlock = 251] = "ReferenceBlock", bb[bb.Cluster = 524531317] = "Cluster", bb[bb.Timestamp = 231] = "Timestamp", bb[bb.Cues = 475249515] = "Cues", bb[bb.CuePoint = 187] = "CuePoint", bb[bb.CueTime = 179] = "CueTime", bb[bb.CueTrackPositions = 183] = "CueTrackPositions", bb[bb.CueTrack = 247] = "CueTrack", bb[bb.CueClusterPosition = 241] = "CueClusterPosition", bb[bb.Colour = 21936] = "Colour", bb[bb.MatrixCoefficients = 21937] = "MatrixCoefficients", bb[bb.TransferCharacteristics = 21946] = "TransferCharacteristics", bb[bb.Primaries = 21947] = "Primaries", bb[bb.Range = 21945] = "Range", bb[bb.Projection = 30320] = "Projection", bb[bb.ProjectionType = 30321] = "ProjectionType", bb[bb.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", bb[bb.ProjectionPosePitch = 30324] = "ProjectionPosePitch", bb[bb.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", bb[bb.Attachments = 423732329] = "Attachments", bb[bb.AttachedFile = 24999] = "AttachedFile", bb[bb.FileDescription = 18046] = "FileDescription", bb[bb.FileName = 18030] = "FileName", bb[bb.FileMediaType = 18016] = "FileMediaType", bb[bb.FileData = 18012] = "FileData", bb[bb.FileUID = 18094] = "FileUID", bb[bb.Chapters = 272869232] = "Chapters", bb[bb.Tags = 307544935] = "Tags", bb[bb.Tag = 29555] = "Tag", bb[bb.Targets = 25536] = "Targets", bb[bb.TargetTypeValue = 26826] = "TargetTypeValue", bb[bb.TargetType = 25546] = "TargetType", bb[bb.TagTrackUID = 25541] = "TagTrackUID", bb[bb.TagEditionUID = 25545] = "TagEditionUID", bb[bb.TagChapterUID = 25540] = "TagChapterUID", bb[bb.TagAttachmentUID = 25542] = "TagAttachmentUID", bb[bb.SimpleTag = 26568] = "SimpleTag", bb[bb.TagName = 17827] = "TagName", bb[bb.TagLanguage = 17530] = "TagLanguage", bb[bb.TagString = 17543] = "TagString", bb[bb.TagBinary = 17541] = "TagBinary", bb[bb.ContentEncodings = 28032] = "ContentEncodings", bb[bb.ContentEncoding = 25152] = "ContentEncoding", bb[bb.ContentEncodingOrder = 20529] = "ContentEncodingOrder", bb[bb.ContentEncodingScope = 20530] = "ContentEncodingScope", bb[bb.ContentCompression = 20532] = "ContentCompression", bb[bb.ContentCompAlgo = 16980] = "ContentCompAlgo", bb[bb.ContentCompSettings = 16981] = "ContentCompSettings", bb[bb.ContentEncryption = 20533] = "ContentEncryption"
    }(lQ || (lQ = {}));
    lQ.EBML, lQ.Segment, lQ.SeekHead, lQ.Info, lQ.Cluster, lQ.Tracks, lQ.Cues, lQ.Attachments, lQ.Chapters, lQ.Tags;
    const NQ = bb => bb < 256 ? 1 : bb < 65536 ? 2 : bb < 1 << 24 ? 3 : bb < 2 ** 32 ? 4 : bb < 2 ** 40 ? 5 : 6,
      sQ = bb => bb < 256n ? 1 : bb < 65536n ? 2 : bb < 1n << 24n ? 3 : bb < 1n << 32n ? 4 : bb < 1n << 40n ? 5 : bb < 1n << 48n ? 6 : bb < 1n << 56n ? 7 : 8,
      xQ = bb => bb >= -64 && bb < 64 ? 1 : bb >= -8192 && bb < 8192 ? 2 : bb >= -1048576 && bb < 1 << 20 ? 3 : bb >= -(1 << 27) && bb < 1 << 27 ? 4 : bb >= -(2 ** 34) && bb < 2 ** 34 ? 5 : 6;
    class zQ {
      constructor(bb) {
        this.writer = bb, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(bb) {
        this.helperView.setUint8(0, bb), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(bb) {
        this.helperView.setFloat32(0, bb, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(bb) {
        this.helperView.setFloat64(0, bb, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NQ(bb),
          Qb = 0;
        switch (Lb) {
          case 6:
            this.helperView.setUint8(Qb++, bb / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(Qb++, bb / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(Qb++, bb >> 24);
          case 3:
            this.helperView.setUint8(Qb++, bb >> 16);
          case 2:
            this.helperView.setUint8(Qb++, bb >> 8);
          case 1:
            this.helperView.setUint8(Qb++, bb);
            break;
          default:
            throw new Error("Bad unsigned int size " + Lb)
        }
        this.writer.write(this.helper.subarray(0, Qb))
      }
      writeUnsignedBigInt(bb) {
        let Lb = 0;
        for (let Qb = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sQ(bb)) - 1; Qb >= 0; Qb--) this.helperView.setUint8(Lb++, Number(bb >> BigInt(8 * Qb) & 0xffn));
        this.writer.write(this.helper.subarray(0, Lb))
      }
      writeSignedInt(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xQ(bb);
        bb < 0 && (bb += 2 ** (8 * Lb)), this.writeUnsignedInt(bb, Lb)
      }
      writeVarInt(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (bb => {
            if (bb < 127) return 1;
            if (bb < 16383) return 2;
            if (bb < 2097151) return 3;
            if (bb < 268435455) return 4;
            if (bb < 2 ** 35 - 1) return 5;
            if (bb < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + bb)
          })(bb),
          Qb = 0;
        switch (Lb) {
          case 1:
            this.helperView.setUint8(Qb++, 128 | bb);
            break;
          case 2:
            this.helperView.setUint8(Qb++, 64 | bb >> 8), this.helperView.setUint8(Qb++, bb);
            break;
          case 3:
            this.helperView.setUint8(Qb++, 32 | bb >> 16), this.helperView.setUint8(Qb++, bb >> 8), this.helperView.setUint8(Qb++, bb);
            break;
          case 4:
            this.helperView.setUint8(Qb++, 16 | bb >> 24), this.helperView.setUint8(Qb++, bb >> 16), this.helperView.setUint8(Qb++, bb >> 8), this.helperView.setUint8(Qb++, bb);
            break;
          case 5:
            this.helperView.setUint8(Qb++, 8 | bb / 2 ** 32 & 7), this.helperView.setUint8(Qb++, bb >> 24), this.helperView.setUint8(Qb++, bb >> 16), this.helperView.setUint8(Qb++, bb >> 8), this.helperView.setUint8(Qb++, bb);
            break;
          case 6:
            this.helperView.setUint8(Qb++, 4 | bb / 2 ** 40 & 3), this.helperView.setUint8(Qb++, bb / 2 ** 32 | 0), this.helperView.setUint8(Qb++, bb >> 24), this.helperView.setUint8(Qb++, bb >> 16), this.helperView.setUint8(Qb++, bb >> 8), this.helperView.setUint8(Qb++, bb);
            break;
          default:
            throw new Error("Bad EBML varint size " + Lb)
        }
        this.writer.write(this.helper.subarray(0, Qb))
      }
      writeAsciiString(bb) {
        this.writer.write(new Uint8Array(bb.split("").map((bb => bb.charCodeAt(0)))))
      }
      writeEBML(bb) {
        if (null !== bb)
          if (bb instanceof Uint8Array) this.writer.write(bb);
          else if (Array.isArray(bb))
          for (const Lb of bb) this.writeEBML(Lb);
        else if (this.offsets.set(bb, this.writer.getPos()), this.writeUnsignedInt(bb.id), Array.isArray(bb.data)) {
          const Lb = this.writer.getPos(),
            Qb = -1 === bb.size ? 1 : bb.size ?? 4; - 1 === bb.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + Qb);
          const Yb = this.writer.getPos();
          if (this.dataOffsets.set(bb, Yb), this.writeEBML(bb.data), -1 !== bb.size) {
            const bb = this.writer.getPos() - Yb,
              Vb = this.writer.getPos();
            this.writer.seek(Lb), this.writeVarInt(bb, Qb), this.writer.seek(Vb)
          }
        } else if ("number" === typeof bb.data) {
          const Lb = bb.size ?? NQ(bb.data);
          this.writeVarInt(Lb), this.writeUnsignedInt(bb.data, Lb)
        } else if ("bigint" === typeof bb.data) {
          const Lb = bb.size ?? sQ(bb.data);
          this.writeVarInt(Lb), this.writeUnsignedBigInt(bb.data, Lb)
        } else if ("string" === typeof bb.data) this.writeVarInt(bb.data.length), this.writeAsciiString(bb.data);
        else if (bb.data instanceof Uint8Array) this.writeVarInt(bb.data.byteLength, bb.size), this.writer.write(bb.data);
        else if (bb.data instanceof TQ) this.writeVarInt(4), this.writeFloat32(bb.data.value);
        else if (bb.data instanceof kQ) this.writeVarInt(8), this.writeFloat64(bb.data.value);
        else if (bb.data instanceof iQ) {
          const Lb = bb.size ?? xQ(bb.data.value);
          this.writeVarInt(Lb), this.writeSignedInt(bb.data.value, Lb)
        } else if (bb.data instanceof aQ) {
          const Lb = rb.Tc.encode(bb.data.value);
          this.writeVarInt(Lb.length), this.writer.write(Lb)
        } else(0, rb.K)(bb.data)
      }
    }
    const PQ = {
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
    const gQ = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class JQ extends Gb {
      constructor(bb, Lb) {
        super(bb), this.trackDatas = [], this.allTracksKnown = (0, rb.mc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = Lb
      }
      async start() {
        const bb = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new zQ(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const Lb of this.output.tracks) Lb.isVideoTrack() && Lb.metadata.decoderConfig ? this.getVideoTrackData(Lb, Lb.metadata.primingPacket ?? null, {
          decoderConfig: Lb.metadata.decoderConfig
        }) : Lb.isAudioTrack() && Lb.metadata.decoderConfig && this.getAudioTrackData(Lb, Lb.metadata.primingPacket ?? null, {
          decoderConfig: Lb.metadata.decoderConfig
        });
        bb()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const bb = {
          id: lQ.EBML,
          data: [{
            id: lQ.EBMLVersion,
            data: 1
          }, {
            id: lQ.EBMLReadVersion,
            data: 1
          }, {
            id: lQ.EBMLMaxIDLength,
            data: 4
          }, {
            id: lQ.EBMLMaxSizeLength,
            data: 8
          }, {
            id: lQ.DocType,
            data: this.format instanceof tQ ? "webm" : "matroska"
          }, {
            id: lQ.DocTypeVersion,
            data: 4
          }, {
            id: lQ.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(bb), this.format._options.onEbmlHeader) {
          const {
            data: bb,
            start: Lb
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(bb, Lb)
        }
      }
      maybeCreateSeekHead(bb) {
        if (this.format._options.appendOnly) return;
        const Lb = new Uint8Array([28, 83, 187, 107]),
          Qb = new Uint8Array([21, 73, 169, 102]),
          Yb = new Uint8Array([22, 84, 174, 107]),
          Vb = new Uint8Array([25, 65, 164, 105]),
          Hb = new Uint8Array([18, 84, 195, 103]),
          Sb = {
            id: lQ.SeekHead,
            data: [{
              id: lQ.Seek,
              data: [{
                id: lQ.SeekID,
                data: Qb
              }, {
                id: lQ.SeekPosition,
                size: 5,
                data: bb ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: lQ.Seek,
              data: [{
                id: lQ.SeekID,
                data: Yb
              }, {
                id: lQ.SeekPosition,
                size: 5,
                data: bb ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: lQ.Seek,
              data: [{
                id: lQ.SeekID,
                data: Vb
              }, {
                id: lQ.SeekPosition,
                size: 5,
                data: bb ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: lQ.Seek,
              data: [{
                id: lQ.SeekID,
                data: Hb
              }, {
                id: lQ.SeekPosition,
                size: 5,
                data: bb ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: lQ.Seek,
              data: [{
                id: lQ.SeekID,
                data: Lb
              }, {
                id: lQ.SeekPosition,
                size: 5,
                data: bb ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = Sb
      }
      createSegmentInfo() {
        const bb = {
          id: lQ.Duration,
          data: new kQ(0)
        };
        this.segmentDuration = bb;
        const Lb = {
          id: lQ.Info,
          data: [{
            id: lQ.TimestampScale,
            data: 1e6
          }, {
            id: lQ.MuxingApp,
            data: ab.d
          }, {
            id: lQ.WritingApp,
            data: ab.d
          }, this.format._options.appendOnly ? null : bb]
        };
        this.segmentInfo = Lb
      }
      createTracks() {
        const bb = {
          id: lQ.Tracks,
          data: []
        };
        this.tracksElement = bb;
        for (const Lb of this.trackDatas) {
          let Qb = PQ[Lb.track.source._codec];
          (0, rb.L)(Qb), "audio" === Lb.type && "dts" === Lb.track.source._codec && ("dtse" === Lb.info.decoderConfig.codec ? Qb = "A_DTS/EXPRESS" : "dtsl" === Lb.info.decoderConfig.codec && (Qb = "A_DTS/LOSSLESS"));
          let Yb = 0;
          if ("audio" === Lb.type && "opus" === Lb.track.source._codec) {
            Yb = 8e7;
            const bb = Lb.info.decoderConfig.description;
            if (bb) {
              const Lb = (0, rb.$c)(bb),
                Qb = (0, Tb.tb)(Lb);
              Yb = Math.round(Qb.preSkip / Vb.j * 1e9)
            }
          }
          bb.data.push({
            id: lQ.TrackEntry,
            data: [{
              id: lQ.TrackNumber,
              data: Lb.track.id
            }, {
              id: lQ.TrackUID,
              data: Lb.track.id
            }, {
              id: lQ.TrackType,
              data: gQ[Lb.type]
            }, !1 === Lb.track.metadata.disposition?.default ? {
              id: lQ.FlagDefault,
              data: 0
            } : null, Lb.track.metadata.disposition?.forced ? {
              id: lQ.FlagForced,
              data: 1
            } : null, Lb.track.metadata.disposition?.hearingImpaired ? {
              id: lQ.FlagHearingImpaired,
              data: 1
            } : null, Lb.track.metadata.disposition?.visuallyImpaired ? {
              id: lQ.FlagVisualImpaired,
              data: 1
            } : null, Lb.track.metadata.disposition?.original ? {
              id: lQ.FlagOriginal,
              data: 1
            } : null, Lb.track.metadata.disposition?.commentary ? {
              id: lQ.FlagCommentary,
              data: 1
            } : null, {
              id: lQ.FlagLacing,
              data: 0
            }, {
              id: lQ.Language,
              data: Lb.track.metadata.languageCode ?? rb.E
            }, {
              id: lQ.CodecID,
              data: Qb
            }, Lb.codecPrivate ? {
              id: lQ.CodecPrivate,
              data: (0, rb.$c)(Lb.codecPrivate)
            } : null, Yb > 0 ? {
              id: lQ.SeekPreRoll,
              data: Yb
            } : null, void 0 !== Lb.track.metadata.name ? {
              id: lQ.Name,
              data: new aQ(Lb.track.metadata.name)
            } : null, "video" === Lb.type ? this.videoSpecificTrackInfo(Lb) : null, "audio" === Lb.type ? this.audioSpecificTrackInfo(Lb) : null, "subtitle" === Lb.type ? this.subtitleSpecificTrackInfo(Lb) : null]
          })
        }
      }
      videoSpecificTrackInfo(bb) {
        const {
          frameRate: Lb,
          transformationMatrix: Qb
        } = bb.track.metadata, Yb = [Lb ? {
          id: lQ.DefaultDuration,
          data: 1e9 / Lb
        } : null];
        let Vb, Hb, Sb;
        if (Qb) {
          Vb = (0, rb.eb)(Qb);
          const bb = (0, rb.ec)((0, rb.yc)(-Vb), Qb);
          Hb = Math.sign(bb[0]), Sb = Math.sign(bb[4]), -1 === Sb && (Sb = 1, Hb = -Hb, Vb = (0, rb.fc)(Vb + 180))
        } else Vb = bb.track.metadata.rotation ?? 0, Hb = bb.track.metadata.flip ? -1 : 1, Sb = 1;
        const fb = Vb ? (0, rb.fc)(-1 === Hb ? Vb : -Vb) : 0,
          mb = Math.round(Math.acos(Hb) * rb.u),
          Ab = Math.round(Math.acos(Sb) * rb.u),
          Fb = !!bb.info.aspectRatio && bb.info.aspectRatio.num * bb.info.height !== bb.info.aspectRatio.den * bb.info.width,
          wb = bb.info.decoderConfig.colorSpace,
          Xb = {
            id: lQ.Video,
            data: [{
              id: lQ.PixelWidth,
              data: bb.info.width
            }, {
              id: lQ.PixelHeight,
              data: bb.info.height
            }, Fb ? {
              id: lQ.DisplayWidth,
              data: bb.info.aspectRatio.num
            } : null, Fb ? {
              id: lQ.DisplayHeight,
              data: bb.info.aspectRatio.den
            } : null, Fb ? {
              id: lQ.DisplayUnit,
              data: 3
            } : null, bb.info.alphaMode ? {
              id: lQ.AlphaMode,
              data: 1
            } : null, (0, rb.Z)(wb) ? null : {
              id: lQ.Colour,
              data: [{
                id: lQ.MatrixCoefficients,
                data: null != wb?.matrix ? rb.q[wb.matrix] : 2
              }, {
                id: lQ.TransferCharacteristics,
                data: null != wb?.transfer ? rb.x[wb.transfer] : 2
              }, {
                id: lQ.Primaries,
                data: null != wb?.primaries ? rb.h[wb.primaries] : 2
              }, {
                id: lQ.Range,
                data: null != wb?.fullRange ? wb.fullRange ? 2 : 1 : 0
              }]
            }, fb || mb || Ab ? {
              id: lQ.Projection,
              data: [{
                id: lQ.ProjectionType,
                data: 0
              }, mb ? {
                id: lQ.ProjectionPoseYaw,
                data: new TQ(mb)
              } : null, Ab ? {
                id: lQ.ProjectionPosePitch,
                data: new TQ(Ab)
              } : null, fb ? {
                id: lQ.ProjectionPoseRoll,
                data: new TQ((fb + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return Yb.push(Xb), Yb
      }
      audioSpecificTrackInfo(bb) {
        const Lb = Vb.m.includes(bb.track.source._codec) ? (0, Vb.Y)(bb.track.source._codec) : null;
        return [{
          id: lQ.Audio,
          data: [{
            id: lQ.SamplingFrequency,
            data: new TQ(bb.info.sampleRate)
          }, {
            id: lQ.Channels,
            data: bb.info.numberOfChannels
          }, Lb ? {
            id: lQ.BitDepth,
            data: 8 * Lb.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(bb) {
        return []
      }
      maybeCreateTags() {
        const bb = [],
          Lb = (Lb, Qb) => {
            bb.push({
              id: lQ.SimpleTag,
              data: [{
                id: lQ.TagName,
                data: new aQ(Lb)
              }, "string" === typeof Qb ? {
                id: lQ.TagString,
                data: new aQ(Qb)
              } : {
                id: lQ.TagBinary,
                data: Qb
              }]
            })
          },
          Qb = this.output._metadataTags,
          Yb = new Set;
        for (const {
            key: Vb,
            value: Hb
          }
          of(0, rb.Vb)(Qb)) switch (Vb) {
          case "title":
            Lb("TITLE", Hb), Yb.add("TITLE");
            break;
          case "description":
            Lb("DESCRIPTION", Hb), Yb.add("DESCRIPTION");
            break;
          case "artist":
            Lb("ARTIST", Hb), Yb.add("ARTIST");
            break;
          case "album":
            Lb("ALBUM", Hb), Yb.add("ALBUM");
            break;
          case "albumArtist":
            Lb("ALBUM_ARTIST", Hb), Yb.add("ALBUM_ARTIST");
            break;
          case "genre":
            Lb("GENRE", Hb), Yb.add("GENRE");
            break;
          case "beatsPerMinute":
            Lb("BPM", Hb.toString()), Yb.add("BPM");
            break;
          case "comment":
            Lb("COMMENT", Hb), Yb.add("COMMENT");
            break;
          case "lyrics":
            Lb("LYRICS", Hb), Yb.add("LYRICS");
            break;
          case "date":
            Lb("DATE", Hb.toISOString().slice(0, 10)), Yb.add("DATE");
            break;
          case "trackNumber":
            Lb("PART_NUMBER", void 0 !== Qb.tracksTotal ? `${Hb}/${Qb.tracksTotal}` : Hb.toString()), Yb.add("PART_NUMBER");
            break;
          case "discNumber":
            Lb("DISC", void 0 !== Qb.discsTotal ? `${Hb}/${Qb.discsTotal}` : Hb.toString()), Yb.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, rb.K)(Vb)
        }
        if (Qb.raw)
          for (const Vb in Qb.raw) {
            const bb = Qb.raw[Vb];
            null == bb || Yb.has(Vb) || ("string" === typeof bb || bb instanceof Uint8Array) && Lb(Vb, bb)
          }
        0 !== bb.length && (this.tagsElement = {
          id: lQ.Tags,
          data: [{
            id: lQ.Tag,
            data: [{
              id: lQ.Targets,
              data: [{
                id: lQ.TargetTypeValue,
                data: 50
              }, {
                id: lQ.TargetType,
                data: "MOVIE"
              }]
            }, ...bb]
          }]
        })
      }
      maybeCreateAttachments() {
        const bb = this.output._metadataTags,
          Lb = [],
          Qb = new Set,
          Yb = bb.images ?? [];
        for (const Vb of Yb) {
          let bb, Yb = Vb.name;
          if (void 0 === Yb) {
            Yb = ("coverFront" === Vb.kind ? "cover" : "coverBack" === Vb.kind ? "back" : "image") + ((0, rb.sb)(Vb.mimeType) ?? "")
          }
          for (;;) {
            bb = 0n;
            for (let Lb = 0; Lb < 8; Lb++) bb <<= 8n, bb |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== bb && !Qb.has(bb)) break
          }
          Qb.add(bb), Lb.push({
            id: lQ.AttachedFile,
            data: [void 0 !== Vb.description ? {
              id: lQ.FileDescription,
              data: new aQ(Vb.description)
            } : null, {
              id: lQ.FileName,
              data: new aQ(Yb)
            }, {
              id: lQ.FileMediaType,
              data: Vb.mimeType
            }, {
              id: lQ.FileData,
              data: Vb.data
            }, {
              id: lQ.FileUID,
              data: bb
            }]
          })
        }
        for (const [Vb, Hb] of Object.entries(bb.raw ?? {})) {
          if (!(Hb instanceof Xb.c)) continue;
          /^\d+$/.test(Vb) && (Yb.find((bb => bb.mimeType === Hb.mimeType && (0, rb.cd)(bb.data, Hb.data))) || Lb.push({
            id: lQ.AttachedFile,
            data: [void 0 !== Hb.description ? {
              id: lQ.FileDescription,
              data: new aQ(Hb.description)
            } : null, {
              id: lQ.FileName,
              data: new aQ(Hb.name ?? "")
            }, {
              id: lQ.FileMediaType,
              data: Hb.mimeType ?? ""
            }, {
              id: lQ.FileData,
              data: Hb.data
            }, {
              id: lQ.FileUID,
              data: BigInt(Vb)
            }]
          }))
        }
        0 !== Lb.length && (this.attachmentsElement = {
          id: lQ.Attachments,
          data: Lb
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const bb = {
          id: lQ.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = bb, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(bb), this.format._options.onSegmentHeader) {
          const {
            data: bb,
            start: Lb
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(bb, Lb)
        }
      }
      createCues() {
        this.cues = {
          id: lQ.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, rb.L)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const bb of this.output.tracks)
          if (!bb.source._closed && !this.trackDatas.some((Lb => Lb.track === bb))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const bb = this.trackDatas.map((bb => {
          if ("video" === bb.type) return bb.info.decoderConfig.codec;
          if ("audio" === bb.type) return bb.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [bb.track.source._codec]
        }));
        return (bb => {
          let Lb = (bb.hasVideo ? "video/" : bb.hasAudio ? "audio/" : "application/") + (bb.isWebM ? "webm" : "x-matroska");
          bb.codecStrings.length > 0 && (Lb += `; codecs="${[...new Set(bb.codecStrings.filter(Boolean))].join(", ")}"`);
          return Lb
        })({
          isWebM: this.format instanceof tQ,
          hasVideo: this.trackDatas.some((bb => "video" === bb.type)),
          hasAudio: this.trackDatas.some((bb => "audio" === bb.type)),
          codecStrings: bb
        })
      }
      getVideoTrackData(bb, Lb, Qb) {
        const Yb = this.trackDatas.find((Lb => Lb.track === bb));
        if (Yb) return Yb;
        (0, Vb.eb)(Qb, bb.source._codec), (0, rb.L)(Qb), (0, rb.L)(Qb.decoderConfig), (0, rb.L)(void 0 !== Qb.decoderConfig.codedWidth), (0, rb.L)(void 0 !== Qb.decoderConfig.codedHeight);
        const Hb = Qb.decoderConfig.displayAspectWidth,
          Sb = Qb.decoderConfig.displayAspectHeight,
          fb = void 0 === Hb || void 0 === Sb ? null : (0, rb.Nc)({
            num: Hb,
            den: Sb
          }),
          mb = {
            track: bb,
            type: "video",
            info: {
              width: Qb.decoderConfig.codedWidth,
              height: Qb.decoderConfig.codedHeight,
              aspectRatio: fb,
              decoderConfig: Qb.decoderConfig,
              alphaMode: bb.metadata.canBeTransparent || (Lb ? !!Lb.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: Qb.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === bb.source._codec ? mb.codecPrivate = new Uint8Array((0, Vb.N)(mb.info.decoderConfig.codec)) : "av1" === bb.source._codec ? mb.codecPrivate = new Uint8Array((0, Vb.J)(mb.info.decoderConfig.codec)) : "prores" === bb.source._codec && (mb.codecPrivate = rb.Tc.encode(Qb.decoderConfig.codec)), this.trackDatas.push(mb), this.trackDatas.sort(((bb, Lb) => bb.track.id - Lb.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), mb
      }
      getAudioTrackData(bb, Lb, Qb) {
        const Hb = this.trackDatas.find((Lb => Lb.track === bb));
        if (Hb) return Hb;
        (0, Vb.ab)(Qb, bb.source._codec), (0, rb.L)(Qb), (0, rb.L)(Qb.decoderConfig);
        const Sb = {
          ...Qb.decoderConfig
        };
        let mb = !1;
        if ("aac" === bb.source._codec && !Sb.description) {
          if (!Lb) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const bb = mQ(fb.tempFromBytes(Lb.data));
          if (!bb) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const Qb = Yb.e[bb.samplingFrequencyIndex],
            Vb = Yb.c[bb.channelConfiguration];
          if (void 0 === Qb || void 0 === Vb) throw new Error("Invalid ADTS frame header.");
          Sb.description = (0, Yb.h)({
            objectType: bb.objectType,
            outputSampleRate: Qb,
            outputNumberOfChannels: Vb
          }), mb = !0
        }
        const Ab = {
          track: bb,
          type: "audio",
          info: {
            numberOfChannels: Qb.decoderConfig.numberOfChannels,
            sampleRate: Qb.decoderConfig.sampleRate,
            decoderConfig: Sb,
            requiresAdtsStripping: mb
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: Sb.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(Ab), this.trackDatas.sort(((bb, Lb) => bb.track.id - Lb.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Ab
      }
      getSubtitleTrackData(bb, Lb) {
        const Qb = this.trackDatas.find((Lb => Lb.track === bb));
        if (Qb) return Qb;
        (0, Vb.db)(Lb), (0, rb.L)(Lb), (0, rb.L)(Lb.config);
        const Yb = {
          track: bb,
          type: "subtitle",
          info: {
            config: Lb.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: rb.Tc.encode(Lb.config.description),
          closed: !1
        };
        return this.trackDatas.push(Yb), this.trackDatas.sort(((bb, Lb) => bb.track.id - Lb.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Yb
      }
      async addEncodedVideoPacket(bb, Lb, Qb) {
        const Yb = await this.mutex.acquire();
        try {
          const Yb = this.getVideoTrackData(bb, Lb, Qb);
          Yb.info.alphaMode ??= !!Lb.sideData.alpha;
          let Vb = Lb.data;
          if ("prores" === bb.source._codec) {
            if (Vb.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            Vb = Vb.subarray(8)
          }
          const Hb = "key" === Lb.type;
          this.validateTimestamp(Yb.track, Lb.timestamp, Hb);
          let Sb = Lb.timestamp,
            fb = Lb.duration;
          void 0 !== bb.metadata.frameRate && (Sb = (0, rb.Ac)(Sb, bb.metadata.frameRate), fb = (0, rb.Ac)(fb, bb.metadata.frameRate));
          const mb = Yb.info.alphaMode ? Lb.sideData.alpha ?? null : null,
            Ab = this.createInternalChunk(Vb, Sb, fb, Lb.type, mb);
          "vp9" === bb.source._codec && this.fixVP9ColorSpace(Yb, Ab), Yb.chunkQueue.push(Ab), await this.interleaveChunks()
        } finally {
          Yb()
        }
      }
      async addEncodedAudioPacket(bb, Lb, Qb) {
        const Yb = await this.mutex.acquire();
        try {
          const Yb = this.getAudioTrackData(bb, Lb, Qb);
          let Vb = Lb.data;
          if (Yb.info.requiresAdtsStripping) {
            const bb = mQ(fb.tempFromBytes(Vb));
            if (!bb) throw new Error("Expected ADTS frame, didn't get one.");
            const Lb = null === bb.crcCheck ? 7 : 9;
            Vb = Vb.subarray(Lb)
          }
          const Hb = "key" === Lb.type;
          this.validateTimestamp(Yb.track, Lb.timestamp, Hb);
          const Sb = this.createInternalChunk(Vb, Lb.timestamp, Lb.duration, Lb.type);
          Yb.chunkQueue.push(Sb), await this.interleaveChunks()
        } finally {
          Yb()
        }
      }
      async addSubtitleCue(bb, Lb, Qb) {
        const Yb = await this.mutex.acquire();
        try {
          const Yb = this.getSubtitleTrackData(bb, Qb);
          this.validateTimestamp(Yb.track, Lb.timestamp, !0);
          let Vb = Lb.text;
          const Hb = Math.round(1e3 * Lb.timestamp);
          ib.f.lastIndex = 0, Vb = Vb.replace(ib.f, (bb => {
            const Lb = (0, ib.j)(bb.slice(1, -1)) - Hb;
            return `<${(0,ib.d)(Lb)}>`
          }));
          const Sb = rb.Tc.encode(Vb),
            fb = `${Lb.settings??""}\n${Lb.identifier??""}\n${Lb.notes??""}`,
            mb = this.createInternalChunk(Sb, Lb.timestamp, Lb.duration, "key", fb.trim() ? rb.Tc.encode(fb) : null);
          Yb.chunkQueue.push(mb), await this.interleaveChunks()
        } finally {
          Yb()
        }
      }
      async interleaveChunks() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (bb || this.allTracksAreKnown()) {
          bb: for (;;) {
            let Lb = null,
              Qb = 1 / 0;
            for (const Vb of this.trackDatas) {
              if (!bb && 0 === Vb.chunkQueue.length && !Vb.closed) break bb;
              Vb.chunkQueue.length > 0 && Vb.chunkQueue[0].timestamp < Qb && (Lb = Vb, Qb = Vb.chunkQueue[0].timestamp)
            }
            if (!Lb) break;
            const Yb = Lb.chunkQueue.shift();
            this.writeBlock(Lb, Yb)
          }
          bb || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(bb, Lb) {
        if ("key" !== Lb.type) return;
        if (!bb.info.decoderConfig.colorSpace || !bb.info.decoderConfig.colorSpace.matrix) return;
        const Qb = new kb.d(Lb.data);
        Qb.skipBits(2);
        const Yb = Qb.readBits(1),
          Vb = (Qb.readBits(1) << 1) + Yb;
        3 === Vb && Qb.skipBits(1);
        if (Qb.readBits(1)) return;
        if (0 !== Qb.readBits(1)) return;
        Qb.skipBits(2);
        if (4817730 !== Qb.readBits(24)) return;
        Vb >= 2 && Qb.skipBits(1);
        const Hb = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [bb.info.decoderConfig.colorSpace.matrix];
        (0, rb.fd)(Lb.data, Qb.pos, Qb.pos + 3, Hb)
      }
      createInternalChunk(bb, Lb, Qb, Yb) {
        return {
          data: bb,
          type: Yb,
          timestamp: Lb,
          duration: Qb,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(bb, Lb) {
        this.segment || this.createSegment();
        const Qb = Math.round(1e3 * Lb.timestamp),
          Yb = this.trackDatas.every((Qb => {
            if (bb === Qb) return "key" === Lb.type;
            const Yb = Qb.chunkQueue[0];
            return Yb ? "key" === Yb.type : Qb.closed
          }));
        let Vb = !1;
        if (this.currentCluster) {
          (0, rb.L)(null !== this.currentClusterStartMsTimestamp), (0, rb.L)(null !== this.currentClusterMaxMsTimestamp);
          const bb = Qb - this.currentClusterStartMsTimestamp;
          Vb = Yb && Qb > this.currentClusterMaxMsTimestamp && bb >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || bb > 32767
        } else Vb = !0;
        Vb && this.createNewCluster(Qb);
        const Hb = Qb - this.currentClusterStartMsTimestamp;
        if (Hb < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const bb = this.format instanceof tQ ? "WebM" : "Matroska";
            Sb.b._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${bb}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const fb = new Uint8Array(4),
          mb = new DataView(fb.buffer);
        mb.setUint8(0, 128 | bb.track.id), mb.setInt16(1, Hb, !1);
        const Ab = Math.round(1e3 * Lb.duration);
        if (!!Lb.additions || "subtitle" === bb.type) {
          const Yb = {
            id: lQ.BlockGroup,
            data: [{
              id: lQ.Block,
              data: [fb, Lb.data]
            }, "delta" === Lb.type ? {
              id: lQ.ReferenceBlock,
              data: new iQ(bb.lastWrittenMsTimestamp - Qb)
            } : null, Lb.additions ? {
              id: lQ.BlockAdditions,
              data: [{
                id: lQ.BlockMore,
                data: [{
                  id: lQ.BlockAddID,
                  data: 1
                }, {
                  id: lQ.BlockAdditional,
                  data: Lb.additions
                }]
              }]
            } : null, Ab > 0 ? {
              id: lQ.BlockDuration,
              data: Ab
            } : null]
          };
          this.ebmlWriter.writeEBML(Yb)
        } else {
          mb.setUint8(3, Number("key" === Lb.type) << 7);
          const bb = {
            id: lQ.SimpleBlock,
            data: [fb, Lb.data]
          };
          this.ebmlWriter.writeEBML(bb)
        }
        this.startTimestamp = Math.min(this.startTimestamp, Qb), this.endTimestamp = Math.max(this.endTimestamp, Qb + Ab), bb.lastWrittenMsTimestamp = Qb, this.trackDatasInCurrentCluster.has(bb) || this.trackDatasInCurrentCluster.set(bb, {
          firstMsTimestamp: Qb
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, Qb)
      }
      createNewCluster(bb) {
        bb = Math.max(0, bb), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: lQ.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: lQ.Timestamp,
            data: bb
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = bb, this.currentClusterMaxMsTimestamp = bb, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, rb.L)(this.currentCluster), !this.format._options.appendOnly) {
          const bb = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            Lb = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(bb, 5), this.writer.seek(Lb)
        }
        if (this.format._options.onCluster) {
          (0, rb.L)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: bb,
            start: Lb
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(bb, Lb, this.currentClusterStartMsTimestamp / 1e3)
        }
        const bb = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          Lb = new Map;
        for (const [Yb, {
            firstMsTimestamp: Vb
          }] of this.trackDatasInCurrentCluster) Lb.has(Vb) || Lb.set(Vb, []), Lb.get(Vb).push(Yb);
        const Qb = [...Lb.entries()].sort(((bb, Lb) => bb[0] - Lb[0]));
        for (const [Yb, Vb] of Qb)(0, rb.L)(this.cues), this.cues.data.push({
          id: lQ.CuePoint,
          data: [{
            id: lQ.CueTime,
            data: Math.max(0, Yb)
          }, ...Vb.map((Lb => ({
            id: lQ.CueTrackPositions,
            data: [{
              id: lQ.CueTrack,
              data: Lb.track.id
            }, {
              id: lQ.CueClusterPosition,
              data: bb
            }]
          })))]
        })
      }
      async onTrackClose(bb) {
        const Lb = await this.mutex.acquire(),
          Qb = this.trackDatas.find((Lb => Lb.track === bb));
        Qb && (Qb.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), Lb()
      }
      async finalize() {
        const bb = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const Lb of this.trackDatas) Lb.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, rb.L)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const bb = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(bb, 6);
          const Lb = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new kQ(Lb), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, rb.L)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        bb()
      }
    }
    const eQ = new Uint32Array(256);
    for (let CQ = 0; CQ < 256; CQ++) {
      let bb = CQ << 24;
      for (let Lb = 0; Lb < 8; Lb++) bb = 2147483648 & bb ? bb << 1 ^ 79764919 : bb << 1;
      eQ[CQ] = bb >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const KQ = new Uint32Array(256);
    for (let CQ = 0; CQ < 256; CQ++) {
      let bb = CQ << 24;
      for (let Lb = 0; Lb < 8; Lb++) bb = 2147483648 & bb ? bb << 1 ^ 79764919 : bb << 1;
      KQ[CQ] = bb >>> 0 & 4294967295
    }
    const pQ = bb => {
        let Lb = 4294967295;
        for (let Qb = 0; Qb < bb.length; Qb++) {
          const Yb = bb[Qb];
          Lb = (Lb << 8 ^ KQ[Lb >>> 24 ^ Yb]) >>> 0
        }
        return Lb
      },
      MQ = new Uint8Array(16);
    {
      const bb = (0, rb.Zc)(MQ);
      MQ[0] = 0, bb.setUint16(1, 45069, !1), bb.setUint16(3, 1, !1), MQ[5] = 193, MQ[6] = 0, MQ[7] = 0, bb.setUint16(8, 1, !1), bb.setUint16(10, 61440, !1), bb.setUint32(12, pQ(MQ.subarray(0, 12)), !1)
    }
    var oQ;
    Qb(43782);
    ! function(bb) {
      bb[bb.PCM = 1] = "PCM", bb[bb.IEEE_FLOAT = 3] = "IEEE_FLOAT", bb[bb.ALAW = 6] = "ALAW", bb[bb.MULAW = 7] = "MULAW", bb[bb.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(oQ || (oQ = {}));
    Qb(43788), Qb(43802), Qb(43717);
    class jQ {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((bb => Vb.p.includes(bb)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((bb => Vb.b.includes(bb)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((bb => Vb.n.includes(bb)))
      }
      _codecUnsupportedHint(bb) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class IQ extends jQ {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!bb || "object" !== typeof bb) throw new TypeError("options must be an object.");
        if (void 0 !== bb.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(bb.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== bb.minimumFragmentDuration && (!(0, rb.Hb)(bb.minimumFragmentDuration) || bb.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== bb.onFtyp && "function" !== typeof bb.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== bb.onMoov && "function" !== typeof bb.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== bb.onMdat && "function" !== typeof bb.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== bb.onMoof && "function" !== typeof bb.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== bb.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(bb.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = bb
      }
      getSupportedTrackCounts() {
        const bb = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: bb
          },
          audio: {
            min: 0,
            max: bb
          },
          subtitle: {
            min: 0,
            max: bb
          },
          total: {
            min: 0,
            max: bb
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
      _createMuxer(bb) {
        return new GQ(bb, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class EQ extends IQ {
      constructor(bb) {
        super(bb)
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
        return [...Vb.p, ...Vb.g, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...Vb.n]
      }
      _codecUnsupportedHint(bb) {
        return (new BQ).getSupportedCodecs().includes(bb) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class OQ extends IQ {
      constructor(bb) {
        super(bb)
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
        return [...Vb.p, ...Vb.g, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...Vb.n]
      }
    }
    class BQ extends IQ {
      constructor(bb) {
        super(bb)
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
        return [...Vb.p, ...Vb.b]
      }
      _codecUnsupportedHint(bb) {
        return (new EQ).getSupportedCodecs().includes(bb) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class hQ extends jQ {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!bb || "object" !== typeof bb) throw new TypeError("options must be an object.");
        if (void 0 !== bb.appendOnly && "boolean" !== typeof bb.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== bb.minimumClusterDuration && (!(0, rb.Hb)(bb.minimumClusterDuration) || bb.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== bb.onEbmlHeader && "function" !== typeof bb.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== bb.onSegmentHeader && "function" !== typeof bb.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== bb.onCluster && "function" !== typeof bb.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = bb
      }
      _createMuxer(bb) {
        return new JQ(bb, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const bb = 127;
        return {
          video: {
            min: 0,
            max: bb
          },
          audio: {
            min: 0,
            max: bb
          },
          subtitle: {
            min: 0,
            max: bb
          },
          total: {
            min: 0,
            max: bb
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
        return [...Vb.p, ...Vb.g, ...Vb.m.filter((bb => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(bb))), ...Vb.n]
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
    class tQ extends hQ {
      constructor(bb) {
        super(bb)
      }
      getSupportedCodecs() {
        return [...Vb.p.filter((bb => ["vp8", "vp9", "av1"].includes(bb))), ...Vb.b.filter((bb => ["opus", "vorbis"].includes(bb))), ...Vb.n]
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
      _codecUnsupportedHint(bb) {
        return (new hQ).getSupportedCodecs().includes(bb) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  43717: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => lb
    });
    var Yb = Qb(43721),
      Vb = Qb(43728),
      Hb = Qb(43730),
      Sb = Qb(43802),
      rb = Qb(43771),
      fb = Qb(43764),
      mb = Qb(43752),
      Ab = Qb(43782),
      Fb = Qb(43745);
    const wb = ["video", "audio", "subtitle"];
    class Xb {
      constructor(bb, Lb, Qb, Yb, Vb) {
        this.id = bb, this.output = Lb, this.type = Qb, this.source = Yb, this.metadata = Vb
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
      canBePairedWith(bb) {
        if (!(bb instanceof Xb)) throw new TypeError("other must be an OutputTrack.");
        if (this === bb) return !1;
        const Lb = (0, Yb.Xc)(this.metadata.group),
          Qb = (0, Yb.Xc)(bb.metadata.group);
        for (const Yb of Lb) {
          if (this.type !== bb.type && Qb.some((bb => Yb === bb))) return !0;
          if (Qb.some((bb => Yb._pairedGroups.has(bb)))) return !0
        }
        return !1
      }
    }
    class Gb extends Xb {
      constructor(bb, Lb, Qb, Yb) {
        super(bb, Lb, "video", Qb, Yb)
      }
    }
    class Tb extends Xb {
      constructor(bb, Lb, Qb, Yb) {
        super(bb, Lb, "audio", Qb, Yb)
      }
    }
    class kb extends Xb {
      constructor(bb, Lb, Qb, Yb) {
        super(bb, Lb, "subtitle", Qb, Yb)
      }
    }
    class ib {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(bb) {
        if (!(bb instanceof ib)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === bb) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(bb), bb._pairedGroups.add(this)
      }
    }
    const ab = bb => {
      if (!bb || "object" !== typeof bb) throw new TypeError("metadata must be an object.");
      if (void 0 !== bb.languageCode && !(0, Yb.Bb)(bb.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== bb.name && "string" !== typeof bb.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== bb.disposition && (0, Vb.m)(bb.disposition), void 0 !== bb.maximumPacketCount && (!Number.isInteger(bb.maximumPacketCount) || bb.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== bb.bitrate && (!Number.isFinite(bb.bitrate) || bb.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== bb.averageBitrate && (!Number.isFinite(bb.averageBitrate) || bb.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== bb.group && !(bb.group instanceof ib) && (!Array.isArray(bb.group) || bb.group.some((bb => !(bb instanceof ib))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class lb extends Yb.l {
      get target() {
        const bb = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(bb);
        const Lb = this._getRootTarget();
        if ((0, Yb.Lb)(Lb)) throw new TypeError(bb);
        return Lb
      }
      constructor(bb) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new ib, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new Yb.e, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !bb || "object" !== typeof bb) throw new TypeError("options must be an object.");
        if (!(bb.format instanceof Hb.j)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(bb.target instanceof rb.o || bb.target instanceof rb.l)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (bb.target instanceof rb.o && this._rememberTarget(bb.target), void 0 !== bb.initTarget && !(bb.initTarget instanceof rb.o) && "function" !== typeof bb.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== bb.onFinalize && "function" !== typeof bb.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = bb.format, this.MF = bb.target, this._onFinalize = bb.onFinalize ?? null, this._initTarget = bb.initTarget ?? null, this._initTarget instanceof rb.o && this._rememberTarget(this._initTarget), this._muxer = bb.format._createMuxer(this)
      }
      _getTargetValidated(bb) {
        (0, Yb.L)(this.MF instanceof rb.l);
        const Lb = this.MF.getTarget(bb),
          Qb = bb => {
            if (!(bb instanceof rb.o)) throw new TypeError("getTarget must return a Target.");
            return bb
          };
        return (0, Yb.Lb)(Lb) ? Lb.then(Qb) : Qb(Lb)
      }
      async _getTarget(bb) {
        (0, Yb.L)(this.MF instanceof rb.l);
        const Lb = await this._getTargetValidated(bb);
        return this._emit("target", {
          target: Lb,
          request: bb,
          isRoot: bb.isRoot
        }), "canceled" === this.state ? await Lb._close() : this._rememberTarget(Lb), Lb
      }
      _rememberTarget(bb) {
        this._unfinalizedTargets.add(bb), bb.on("finalized", (() => this._unfinalizedTargets.delete(bb)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, Yb.L)(null !== this._initTarget), this._initTarget instanceof rb.o) return this._initTarget;
        const bb = await this._initTarget();
        return "canceled" === this.state ? await bb._close() : this._rememberTarget(bb), bb
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.MF instanceof rb.o) return this._emit("target", {
          target: this.MF,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.MF, this.MF;
        const bb = {
            path: this.MF.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          Lb = this._getTargetValidated(bb),
          Qb = Lb => ("canceled" === this.state ? Lb._close() : this._rememberTarget(Lb), this._emit("target", {
            target: Lb,
            request: bb,
            isRoot: !0
          }), this._rootTarget = Lb, Lb);
        return (0, Yb.Lb)(Lb) ? this._rootTargetPromise = Lb.then(Qb) : Qb(Lb)
      }
      _getRootWriter(bb) {
        return this._rootWriterPromise ??= (async () => {
          const Lb = await this._getRootTarget(),
            Qb = new fb.e(Lb, "boolean" === typeof bb ? bb : bb(Lb));
          return Qb.start(), Qb
        })()
      }
      addVideoTrack(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(bb instanceof Sb.n)) throw new TypeError("source must be a VideoSource.");
        if (ab(Lb), void 0 !== Lb.rotation && ![0, 90, 180, 270].includes(Lb.rotation)) throw new TypeError(`Invalid video rotation: ${Lb.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== Lb.flip && "boolean" !== typeof Lb.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== Lb.transformationMatrix && (!Array.isArray(Lb.transformationMatrix) || 9 !== Lb.transformationMatrix.length || !Lb.transformationMatrix.every((bb => Number.isFinite(bb))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== Lb.frameRate && (!Number.isFinite(Lb.frameRate) || Lb.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${Lb.frameRate}. Must be a positive number.`);
        if (void 0 !== Lb.hasOnlyKeyPackets && "boolean" !== typeof Lb.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== Lb.canBeTransparent && "boolean" !== typeof Lb.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== Lb.decoderConfig && (0, Fb.eb)({
            decoderConfig: Lb.decoderConfig
          }, bb._codec), void 0 !== Lb.primingPacket) {
          if (!(Lb.primingPacket instanceof Ab.b)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === Lb.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const Qb = {
          ...Lb
        };
        return Qb.group ??= this.defaultTrackGroup, this._addTrack(new Gb(this.tracks.length + 1, this, bb, Qb))
      }
      addAudioTrack(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(bb instanceof Sb.d)) throw new TypeError("source must be an AudioSource.");
        if (ab(Lb), void 0 !== Lb.decoderConfig && (0, Fb.ab)({
            decoderConfig: Lb.decoderConfig
          }, bb._codec), void 0 !== Lb.primingPacket) {
          if (!(Lb.primingPacket instanceof Ab.b)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === Lb.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const Qb = {
          ...Lb
        };
        return Qb.group ??= this.defaultTrackGroup, this._addTrack(new Tb(this.tracks.length + 1, this, bb, Qb))
      }
      addSubtitleTrack(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(bb instanceof Sb.k)) throw new TypeError("source must be a SubtitleSource.");
        ab(Lb);
        const Qb = {
          ...Lb
        };
        return Qb.group ??= this.defaultTrackGroup, this._addTrack(new kb(this.tracks.length + 1, this, bb, Qb))
      }
      setMetadataTags(bb) {
        if ((0, Vb.l)(bb), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = bb
      }
      _addTrack(bb) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (bb.source._connectedTrack) throw new Error("Source is already used for a track.");
        const Lb = this.format.getSupportedTrackCounts(),
          Qb = this.tracks.reduce(((Lb, Qb) => Lb + (Qb.type === bb.type ? 1 : 0)), 0),
          Yb = Lb[bb.type].max;
        if (Qb === Yb) throw new Error(0 === Yb ? `${this.format._name} does not support ${bb.type} tracks.` : `${this.format._name} does not support more than ${Yb} ${bb.type} track` + (1 === Yb ? "" : "s") + ".");
        const Vb = Lb.total.max;
        if (this.tracks.length === Vb) throw new Error(`${this.format._name} does not support more than ${Vb} tracks` + (1 === Vb ? "" : "s") + " in total.");
        if (bb.isVideoTrack()) {
          const Lb = this.format.getSupportedVideoCodecs();
          if (0 === Lb.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(bb.source._codec));
          if (!Lb.includes(bb.source._codec)) throw new Error(`Codec '${bb.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${Lb.map((bb=>`'${bb}'`)).join(", ")}.` + this.format._codecUnsupportedHint(bb.source._codec))
        } else if (bb.isAudioTrack()) {
          const Lb = this.format.getSupportedAudioCodecs();
          if (0 === Lb.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(bb.source._codec));
          if (!Lb.includes(bb.source._codec)) throw new Error(`Codec '${bb.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${Lb.map((bb=>`'${bb}'`)).join(", ")}.` + this.format._codecUnsupportedHint(bb.source._codec))
        } else if (bb.isSubtitleTrack()) {
          const Lb = this.format.getSupportedSubtitleCodecs();
          if (0 === Lb.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(bb.source._codec));
          if (!Lb.includes(bb.source._codec)) throw new Error(`Codec '${bb.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${Lb.map((bb=>`'${bb}'`)).join(", ")}.` + this.format._codecUnsupportedHint(bb.source._codec))
        }
        return this.tracks.push(bb), bb.source._connectedTrack = bb, bb
      }
      hasEnoughTracks() {
        const bb = this.format.getSupportedTrackCounts();
        for (const Qb of wb) {
          if (this.tracks.reduce(((bb, Lb) => bb + (Lb.type === Qb ? 1 : 0)), 0) < bb[Qb].min) return !1
        }
        const Lb = bb.total.min;
        return !(this.tracks.length < Lb)
      }
      async start() {
        const bb = this.format.getSupportedTrackCounts();
        for (const Qb of wb) {
          const Lb = this.tracks.reduce(((bb, Lb) => bb + (Lb.type === Qb ? 1 : 0)), 0),
            Yb = bb[Qb].min;
          if (Lb < Yb) throw new Error(Yb === bb[Qb].max ? `${this.format._name} requires exactly ${Yb} ${Qb} track${1===Yb?"":"s"}.` : `${this.format._name} requires at least ${Yb} ${Qb} track${1===Yb?"":"s"}.`)
        }
        const Lb = bb.total.min;
        if (this.tracks.length < Lb) throw new Error(Lb === bb.total.max ? `${this.format._name} requires exactly ${Lb} track` + (1 === Lb ? "" : "s") + "." : `${this.format._name} requires at least ${Lb} track` + (1 === Lb ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (mb.b._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const bb = this._mutex.acquire();
          try {
            await this._muxer.start();
            const bb = this.tracks.map((bb => bb.source._start()));
            await Promise.all(bb)
          } finally {
            (await bb)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const bb = await this._mutex.acquire();
          try {
            const bb = this.tracks.map((bb => bb.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(bb), await Promise.all([...this._unfinalizedTargets].map((bb => bb._close()))), this._unfinalizedTargets.clear()
          } finally {
            bb()
          }
        })() : void("finalized" === this.state && mb.b._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (mb.b._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const bb = await this._mutex.acquire();
          try {
            const bb = this.tracks.map((bb => bb.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(bb), await this._muxer.finalize(), this._rootWriterPromise) {
              const bb = await this._rootWriterPromise;
              bb.finalized || (await bb.flush(), await bb.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (Lb) {
            throw this.state = "canceled", Lb
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((bb => bb._close().catch((() => {}))))), this._unfinalizedTargets.clear(), bb()
          }
        })()
      }
    }
  },
  43782: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Hb,
      e: () => Vb
    });
    var Yb = Qb(43721);
    const Vb = new Uint8Array(0);
    class Hb {
      constructor(bb, Lb, Qb, Yb) {
        let Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          Sb = arguments.length > 5 ? arguments[5] : void 0,
          rb = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = bb, this.type = Lb, this.timestamp = Qb, this.duration = Yb, this.sequenceNumber = Hb, bb === Vb && void 0 === Sb) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === Sb && (Sb = bb.byteLength), !(bb instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== Lb && "delta" !== Lb) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(Qb)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(Yb) || Yb < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(Hb)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(Sb) || Sb < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== rb && ("object" !== typeof rb || !rb)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== rb?.alpha && !(rb.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== rb?.alphaByteLength && (!Number.isInteger(rb.alphaByteLength) || rb.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = Sb, this.sideData = rb ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === Vb
      }
      get microsecondTimestamp() {
        return Math.trunc(Yb.v * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Yb.v * this.duration)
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
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: bb,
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
      static fromEncodedChunk(bb, Lb) {
        if (!(bb instanceof EncodedVideoChunk || bb instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const Qb = new Uint8Array(bb.byteLength);
        return bb.copyTo(Qb), new Hb(Qb, bb.type, bb.timestamp / 1e6, (bb.duration ?? 0) / 1e6, void 0, void 0, Lb)
      }
      clone(bb) {
        if (void 0 !== bb && ("object" !== typeof bb || null === bb)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== bb?.data && !(bb.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== bb?.type && "key" !== bb.type && "delta" !== bb.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== bb?.timestamp && !Number.isFinite(bb.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== bb?.duration && !Number.isFinite(bb.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== bb?.sequenceNumber && !Number.isFinite(bb.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== bb?.sideData && ("object" !== typeof bb.sideData || null === bb.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new Hb(bb?.data ?? this.data, bb?.type ?? this.type, bb?.timestamp ?? this.timestamp, bb?.duration ?? this.duration, bb?.sequenceNumber ?? this.sequenceNumber, this.byteLength, bb?.sideData ?? this.sideData)
      }
    }
  },
  43796: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => ob,
      f: () => Xb,
      j: () => Cb,
      l: () => hb,
      m: () => sb
    });
    var Yb = Qb(43721),
      Vb = Qb(43752),
      Hb = function(bb, Lb, Qb) {
        if (null !== Lb && void 0 !== Lb) {
          if ("object" !== typeof Lb && "function" !== typeof Lb) throw new TypeError("Object expected.");
          var Yb, Vb;
          if (Qb) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            Yb = Lb[Symbol.asyncDispose]
          }
          if (void 0 === Yb) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            Yb = Lb[Symbol.dispose], Qb && (Vb = Yb)
          }
          if ("function" !== typeof Yb) throw new TypeError("Object not disposable.");
          Vb && (Yb = function() {
            try {
              Vb.call(this)
            } catch (bb) {
              return Promise.reject(bb)
            }
          }), bb.stack.push({
            value: Lb,
            dispose: Yb,
            async: Qb
          })
        } else Qb && bb.stack.push({
          async: !0
        });
        return Lb
      },
      Sb = function(bb) {
        return function(Lb) {
          function Qb(Qb) {
            Lb.error = Lb.hasError ? new bb(Qb, Lb.error, "An error was suppressed during disposal.") : Qb, Lb.hasError = !0
          }
          var Yb, Vb = 0;
          return function bb() {
            for (; Yb = Lb.stack.pop();) try {
              if (!Yb.async && 1 === Vb) return Vb = 0, Lb.stack.push(Yb), Promise.resolve().then(bb);
              if (Yb.dispose) {
                var Hb = Yb.dispose.call(Yb.value);
                if (Yb.async) return Vb |= 2, Promise.resolve(Hb).then(bb, (function(Lb) {
                  return Qb(Lb), bb()
                }))
              } else Vb |= 1
            } catch (Sb) {
              Qb(Sb)
            }
            if (1 === Vb) return Lb.hasError ? Promise.reject(Lb.error) : Promise.resolve();
            if (Lb.hasError) throw Lb.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(bb, Lb, Qb) {
        var Yb = new Error(Qb);
        return Yb.name = "SuppressedError", Yb.error = bb, Yb.suppressed = Lb, Yb
      });
    (0, Yb.jc)();
    let rb = -1 / 0,
      fb = -1 / 0,
      mb = null;
    "undefined" !== typeof FinalizationRegistry && (mb = new FinalizationRegistry((bb => {
      const Lb = performance.now();
      "video" === bb.type ? (Lb - rb >= 1e3 && (Vb.b._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), rb = Lb), "undefined" !== typeof VideoFrame && bb.data instanceof VideoFrame && bb.data.close()) : (Lb - fb >= 1e3 && (Vb.b._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), fb = Lb), "undefined" !== typeof AudioData && bb.data instanceof AudioData && bb.data.close())
    })));
    class Ab {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const Fb = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      wb = new Set(Fb);
    class Xb {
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
        return Math.trunc(Yb.v * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Yb.v * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(bb, Lb) {
        if (this._closed = !1, bb instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && bb instanceof SharedArrayBuffer || ArrayBuffer.isView(bb)) {
          if (!Lb || "object" !== typeof Lb) throw new TypeError("init must be an object.");
          if (void 0 === Lb.format || !wb.has(Lb.format)) throw new TypeError("init.format must be one of: " + Fb.join(", "));
          if (!Number.isInteger(Lb.codedWidth) || Lb.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(Lb.codedHeight) || Lb.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== Lb.rotation && ![0, 90, 180, 270].includes(Lb.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Lb.flip && "boolean" !== typeof Lb.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Lb.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Lb.duration && (!Number.isFinite(Lb.duration) || Lb.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== Lb.layout) {
            if (!Array.isArray(Lb.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const bb of Lb.layout) {
              if (!bb || "object" !== typeof bb || Array.isArray(bb)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(bb.offset) || bb.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(bb.stride) || bb.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== Lb.visibleRect && (0, Yb.dd)(Lb.visibleRect, "init.visibleRect"), void 0 !== Lb.displayWidth && (!Number.isInteger(Lb.displayWidth) || Lb.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== Lb.displayHeight && (!Number.isInteger(Lb.displayHeight) || Lb.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== Lb.displayWidth !== (void 0 !== Lb.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = Lb.format, this.rotation = Lb.rotation ?? 0, this.flip = Lb.flip ?? !1, this.timestamp = Lb.timestamp, this.duration = Lb.duration ?? 0;
          const Qb = Lb.layout ?? zb(Lb.format, Lb.codedWidth, Lb.codedHeight);
          let Vb = Lb.colorSpace ?? null;
          null === Vb && (Vb = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: Lb.visibleRect?.left ?? 0,
            top: Lb.visibleRect?.top ?? 0,
            width: Lb.visibleRect?.width ?? Lb.codedWidth,
            height: Lb.visibleRect?.height ?? Lb.codedHeight
          }, void 0 !== Lb.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? Lb.displayWidth : Lb.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? Lb.displayHeight : Lb.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = Lb._doNotCopy ? (0, Yb.$c)(bb) : (0, Yb.$c)(bb).slice(), this._layout = Qb, this.colorSpace = new ab(Vb)
        } else if ("undefined" !== typeof VideoFrame && bb instanceof VideoFrame) {
          if (void 0 !== Lb?.rotation && ![0, 90, 180, 270].includes(Lb.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Lb?.flip && "boolean" !== typeof Lb.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== Lb?.timestamp && !Number.isFinite(Lb?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== Lb?.duration && (!Number.isFinite(Lb.duration) || Lb.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== Lb?.visibleRect && (0, Yb.dd)(Lb.visibleRect, "init.visibleRect"), this._data = bb, this._layout = null, this.format = bb.format, this.visibleRect = {
            left: bb.visibleRect?.x ?? 0,
            top: bb.visibleRect?.y ?? 0,
            width: bb.visibleRect?.width ?? bb.codedWidth,
            height: bb.visibleRect?.height ?? bb.codedHeight
          }, this.rotation = Lb?.rotation ?? 0, this.flip = Lb?.flip ?? !1, this.squarePixelWidth = bb.displayWidth, this.squarePixelHeight = bb.displayHeight, this.timestamp = Lb?.timestamp ?? bb.timestamp / 1e6, this.duration = Lb?.duration ?? (bb.duration ?? 0) / 1e6, this.colorSpace = new ab(bb.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && bb instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && bb instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && bb instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && bb instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && bb instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && bb instanceof OffscreenCanvas) {
          if (!Lb || "object" !== typeof Lb) throw new TypeError("init must be an object.");
          if (void 0 !== Lb.rotation && ![0, 90, 180, 270].includes(Lb.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Lb.flip && "boolean" !== typeof Lb.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Lb.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Lb.duration && (!Number.isFinite(Lb.duration) || Lb.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== Lb.visibleRect && (0, Yb.dd)(Lb.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new Xb(new VideoFrame(bb, {
            timestamp: Math.trunc(Lb.timestamp * Yb.v),
            duration: Math.trunc((Lb.duration ?? 0) * Yb.v) || void 0,
            visibleRect: Lb.visibleRect && {
              x: Lb.visibleRect.left,
              y: Lb.visibleRect.top,
              width: Lb.visibleRect.width,
              height: Lb.visibleRect.height
            }
          }), Lb);
          let Qb = 0,
            Vb = 0;
          if ("naturalWidth" in bb ? (Qb = bb.naturalWidth, Vb = bb.naturalHeight) : "videoWidth" in bb ? (Qb = bb.videoWidth, Vb = bb.videoHeight) : "width" in bb && (Qb = Number(bb.width), Vb = Number(bb.height)), !Qb || !Vb) throw new TypeError("Could not determine dimensions.");
          const Hb = Lb.visibleRect ?? {
              left: 0,
              top: 0,
              width: Qb,
              height: Vb
            },
            Sb = new OffscreenCanvas(Hb.width, Hb.height),
            rb = Sb.getContext("2d", {
              alpha: (0, Yb.Ab)(),
              willReadFrequently: !0
            });
          if (!rb) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          rb.drawImage(bb, -Hb.left, -Hb.top), this._data = Sb, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: Hb.width,
            height: Hb.height
          }, this.squarePixelWidth = Hb.width, this.squarePixelHeight = Hb.height, this.rotation = Lb.rotation ?? 0, this.flip = Lb.flip ?? !1, this.timestamp = Lb.timestamp, this.duration = Lb.duration ?? 0, this.colorSpace = new ab({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(bb instanceof Ab)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!Lb || "object" !== typeof Lb) throw new TypeError("init must be an object.");
          if (void 0 !== Lb.rotation && ![0, 90, 180, 270].includes(Lb.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Lb.flip && "boolean" !== typeof Lb.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Lb.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Lb.duration && (!Number.isFinite(Lb.duration) || Lb.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = bb, bb._referenceCount++, this.format = bb.getFormat(), null !== this.format && !Fb.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: bb.getCodedWidth(),
              height: bb.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = bb.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = bb.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = Lb.rotation ?? 0, this.flip = Lb.flip ?? !1, this.timestamp = Lb.timestamp, this.duration = Lb.duration ?? 0, this.colorSpace = bb.getColorSpace()
        }
        this.encodeOptions = Lb?.encodeOptions ?? {}, this.pixelAspectRatio = (0, Yb.Nc)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), mb?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, Yb.L)(null !== this._data), this._data instanceof Ab ? new Xb(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : lb(this._data) ? new Xb(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, Yb.L)(this._layout), new Xb(this._data, {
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
        })) : new Xb(this._data, {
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
        this._closed || (mb?.unregister(this), this._data instanceof Ab ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : lb(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (xb(bb), this._closed) throw new Error("VideoSample is closed.");
        if (null == (bb.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (lb(this._data)) return this._data.allocationSize(bb);
        return gb(this, bb).allocationSize
      }
      async copyTo(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, Yb.tb)(bb)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (xb(Lb), this._closed) throw new Error("VideoSample is closed.");
        if (null == (Lb.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, Yb.L)(null !== this._data), lb(this._data)) return this._data.copyTo(bb, Lb);
        if (Lb.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(Lb.format)) {
          if (!(this._data instanceof Ab)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const Qb = this.toVideoFrame(),
              Yb = await Qb.copyTo(bb, Lb);
            return Qb.close(), Yb
          } {
            const Qb = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const Yb = Hb(Qb, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, Lb.colorSpace ?? "srgb"), !1);
              if (!(Yb instanceof Xb)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(Yb.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${Yb.format}' instead.`);
              return await Yb.copyTo(bb, Lb)
            } catch (wb) {
              Qb.error = wb, Qb.hasError = !0
            } finally {
              Sb(Qb)
            }
          }
        }
        const Qb = gb(this, Lb);
        (0, Yb.L)(this.format);
        const Vb = (0, Yb.$c)(bb);
        if (Vb.byteLength < Qb.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${Qb.allocationSize}, Available: ${Vb.byteLength}`);
        const rb = Pb(this.format);
        let fb;
        if (this._data instanceof Ab) {
          let bb = this._data.getDataPlanes();
          if ((0, Yb.Lb)(bb) && (bb = await bb), !Array.isArray(bb) || bb.some((bb => !(bb.data instanceof Uint8Array) || !Number.isInteger(bb.stride) || bb.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          fb = bb
        } else if (this._data instanceof Uint8Array)(0, Yb.L)(this._layout), (0, Yb.L)(this._layout.length === rb.length), fb = this._layout.map(((bb, Lb) => {
          const Qb = Math.ceil(this.codedHeight / rb[Lb].heightDivisor);
          return {
            data: this._data.subarray(bb.offset, bb.offset + bb.stride * Qb),
            stride: bb.stride
          }
        }));
        else {
          const bb = this._data.getContext("2d");
          (0, Yb.L)(bb);
          const Lb = bb.getImageData(0, 0, this.codedWidth, this.codedHeight);
          fb = [{
            data: (0, Yb.$c)(Lb.data),
            stride: 4 * this.codedWidth
          }]
        }
        const mb = [],
          Fb = rb.length;
        for (let Yb = 0; Yb < Fb; Yb++) {
          const bb = Qb.computedLayouts[Yb],
            Lb = fb[Yb].stride,
            Hb = fb[Yb].data;
          let Sb = bb.sourceTop * Lb;
          Sb += bb.sourceLeftBytes;
          let rb = bb.destinationOffset;
          const Ab = bb.sourceWidthBytes,
            Fb = {
              offset: rb,
              stride: bb.destinationStride
            };
          for (let Qb = 0; Qb < bb.sourceHeight; Qb++) {
            if (Sb + Ab > Hb.byteLength) throw new Error("Source buffer OOB read.");
            if (rb + Ab > Vb.byteLength) throw new Error("Destination buffer OOB write.");
            const Qb = Hb.subarray(Sb, Sb + Ab);
            Vb.set(Qb, rb), Sb += Lb, rb += bb.destinationStride
          }
          mb.push(Fb)
        }
        if (void 0 !== Lb.format) {
          const bb = this.format.startsWith("RGB") !== Lb.format.startsWith("RGB"),
            Yb = this.format.includes("X") && Lb.format.includes("A");
          if (bb || Yb)
            for (let Lb = 0; Lb < Qb.allocationSize; Lb += 4) {
              if (bb) {
                const bb = Vb[Lb],
                  Qb = Vb[Lb + 2];
                Vb[Lb] = Qb, Vb[Lb + 2] = bb
              }
              Yb && (Vb[Lb + 3] = 255)
            }
        }
        return mb
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, Yb.L)(null !== this._data), this._data instanceof Ab) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const bb = this._data.getDataPlanes();
          if ((0, Yb.Lb)(bb)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const Lb = bb.reduce(((bb, Lb) => bb + Lb.data.byteLength), 0),
            Qb = new Uint8Array(Lb);
          let Vb = 0;
          const Hb = [];
          for (const Yb of bb) Qb.set(Yb.data, Vb), Hb.push(Vb), Vb += Yb.data.byteLength;
          return new VideoFrame(Qb, {
            format: this.format,
            layout: bb.map(((bb, Lb) => ({
              offset: Hb[Lb],
              stride: bb.stride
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
        return lb(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, Yb.L)(this._layout), new VideoFrame(this._data, {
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
      draw(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
        let mb = 0,
          Ab = 0,
          Fb = this.displayWidth,
          wb = this.displayHeight,
          Xb = 0,
          Gb = 0,
          Tb = this.displayWidth,
          kb = this.displayHeight;
        if (void 0 !== Hb ? (mb = Lb, Ab = Qb, Fb = Yb, wb = Vb, Xb = Hb, Gb = Sb, void 0 !== rb ? (Tb = rb, kb = fb) : (Tb = Fb, kb = wb)) : (Xb = Lb, Gb = Qb, void 0 !== Yb && (Tb = Yb, kb = Vb)), !("undefined" !== typeof CanvasRenderingContext2D && bb instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && bb instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(mb)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(Ab)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(Fb) || Fb < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(wb) || wb < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(Xb)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(Gb)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(Tb) || Tb < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(kb) || kb < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: mb,
          sy: Ab,
          sWidth: Fb,
          sHeight: wb
        } = this._unmapSourceRegion(mb, Ab, Fb, wb, this.rotation, this.flip));
        const ib = this.toCanvasImageSource();
        bb.save();
        const ab = Xb + Tb / 2,
          lb = Gb + kb / 2;
        bb.translate(ab, lb), this.flip && bb.scale(-1, 1), bb.rotate(this.rotation * Math.PI / 180);
        const Nb = this.rotation % 180 === 0 ? 1 : Tb / kb;
        bb.scale(1 / Nb, Nb), bb.drawImage(ib, mb, Ab, Fb, wb, -Tb / 2, -kb / 2, Tb, kb), bb.restore()
      }
      drawWithFit(bb, Lb) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && bb instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && bb instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Lb || "object" !== typeof Lb) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(Lb.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== Lb.rotation && ![0, 90, 180, 270].includes(Lb.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== Lb.flip && "boolean" !== typeof Lb.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== Lb.crop && sb(Lb.crop, "options.");
        const Qb = bb.canvas.width,
          Yb = bb.canvas.height,
          Vb = Lb.rotation ?? this.rotation,
          Hb = Lb.flip ?? this.flip,
          [Sb, rb] = Vb % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let fb, mb, Ab, Fb, wb = Lb.crop;
        wb && (wb = Nb(wb, Sb, rb));
        const {
          sx: Xb,
          sy: Gb,
          sWidth: Tb,
          sHeight: kb
        } = this._unmapSourceRegion(Lb.crop?.left ?? 0, Lb.crop?.top ?? 0, Lb.crop?.width ?? Sb, Lb.crop?.height ?? rb, Vb, Hb);
        if ("fill" === Lb.fit) fb = 0, mb = 0, Ab = Qb, Fb = Yb;
        else {
          const [bb, Vb] = Lb.crop ? [Lb.crop.width, Lb.crop.height] : [Sb, rb], Hb = "contain" === Lb.fit ? Math.min(Qb / bb, Yb / Vb) : Math.max(Qb / bb, Yb / Vb);
          Ab = bb * Hb, Fb = Vb * Hb, fb = (Qb - Ab) / 2, mb = (Yb - Fb) / 2
        }
        bb.save();
        const ib = Vb % 180 === 0 ? 1 : Ab / Fb;
        bb.translate(Qb / 2, Yb / 2), Hb && bb.scale(-1, 1), bb.rotate(Vb * Math.PI / 180), bb.scale(1 / ib, ib), bb.translate(-Qb / 2, -Yb / 2), bb.drawImage(this.toCanvasImageSource(), Xb, Gb, Tb, kb, fb, mb, Ab, Fb), bb.restore()
      }
      _unmapSourceRegion(bb, Lb, Qb, Yb, Vb, Hb) {
        if (Hb) {
          bb = (Vb % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - bb - Qb
        }
        return 90 === Vb ? [bb, Lb, Qb, Yb] = [Lb, this.squarePixelHeight - bb - Qb, Yb, Qb] : 180 === Vb ? [bb, Lb] = [this.squarePixelWidth - bb - Qb, this.squarePixelHeight - Lb - Yb] : 270 === Vb && ([bb, Lb, Qb, Yb] = [this.squarePixelWidth - Lb - Yb, bb, Yb, Qb]), {
          sx: bb,
          sy: Lb,
          sWidth: Qb,
          sHeight: Yb
        }
      }
      _drawWithFitAndMipmapping(bb, Lb, Qb) {
        const Yb = bb.width,
          Vb = bb.height,
          [Hb, Sb] = Qb.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          rb = Qb.crop ? Qb.crop.width : Hb,
          fb = Qb.crop ? Qb.crop.height : Sb;
        let mb = 0;
        2 * Yb < rb && 2 * Vb < fb && (mb = Math.floor(Math.log2(Math.min(rb / Yb, fb / Vb))));
        const Ab = Yb * 2 ** mb,
          Fb = Vb * 2 ** mb,
          {
            canvas: wb,
            context: Xb,
            isNew: Gb
          } = mb > 0 ? ib(Ab, Fb) : {
            canvas: bb,
            context: Lb,
            isNew: Qb.targetIsFresh
          };
        Xb.imageSmoothingQuality = "high", Qb.fillBlack ? (Xb.fillStyle = "black", Xb.fillRect(0, 0, Ab, Fb)) : Gb || Xb.clearRect(0, 0, Ab, Fb), this.drawWithFit(Xb, {
          fit: Qb.fit,
          rotation: Qb.rotation,
          flip: Qb.flip,
          crop: Qb.crop
        }), Xb.globalCompositeOperation = "copy";
        for (let Tb = mb; Tb > 1; Tb--) {
          const bb = Yb * 2 ** Tb,
            Lb = Vb * 2 ** Tb;
          Xb.drawImage(wb, 0, 0, bb, Lb, 0, 0, bb / 2, Lb / 2)
        }
        Xb.globalCompositeOperation = "source-over", mb > 0 && (Lb.imageSmoothingQuality = "high", Lb.globalCompositeOperation = "copy", Lb.drawImage(wb, 0, 0, 2 * Yb, 2 * Vb, 0, 0, Yb, Vb), Lb.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, Yb.L)(null !== this._data), this._data instanceof Ab || this._data instanceof Uint8Array) {
          const bb = this.toVideoFrame();
          return queueMicrotask((() => bb.close())), bb
        }
        return this._data
      }
      async transform(bb) {
        if (!bb || "object" !== typeof bb) throw new TypeError("options must be an object.");
        if (void 0 !== bb.width && (!Number.isInteger(bb.width) || bb.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== bb.height && (!Number.isInteger(bb.height) || bb.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== bb.roundDimensionsTo && (!Number.isInteger(bb.roundDimensionsTo) || bb.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== bb.fit && !["fill", "contain", "cover"].includes(bb.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== bb.width && void 0 !== bb.height && void 0 === bb.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== bb.rotate && ![0, 90, 180, 270].includes(bb.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== bb.flip && "boolean" !== typeof bb.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== bb.crop && sb(bb.crop, "options."), void 0 !== bb.alpha && !["keep", "discard"].includes(bb.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: Lb,
          flip: Qb
        } = (0, Yb.bb)(this.rotation, this.flip, bb.rotate ?? 0, bb.flip ?? !1), [Vb, Hb] = Lb % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let Sb = bb.crop;
        Sb && (Sb = Nb(Sb, Vb, Hb));
        const rb = Sb ? Sb.width : Vb,
          fb = Sb ? Sb.height : Hb,
          mb = rb / fb;
        let Ab, Fb;
        void 0 !== bb.width && void 0 === bb.height ? (Ab = bb.width, Fb = Ab / mb) : void 0 === bb.width && void 0 !== bb.height ? (Fb = bb.height, Ab = Fb * mb) : void 0 !== bb.width && void 0 !== bb.height ? (Ab = bb.width, Fb = bb.height) : (Ab = rb, Fb = fb), Ab = (0, Yb.Bc)(Ab, bb.roundDimensionsTo ?? 1), Fb = (0, Yb.Bc)(Fb, bb.roundDimensionsTo ?? 1);
        const wb = {
          width: Ab,
          height: Fb,
          fit: bb.fit ?? "fill",
          rotation: Lb,
          flip: Qb,
          crop: Sb ?? {
            left: 0,
            top: 0,
            width: Vb,
            height: Hb
          },
          alpha: bb.alpha ?? "keep"
        };
        for (const Xb of Gb) {
          let bb = Xb(this, wb);
          if ((0, Yb.Lb)(bb) && (bb = await bb), null !== bb) return bb
        }
        const {
          canvas: Tb,
          context: kb,
          isNew: ab
        } = ib(wb.width, wb.height);
        return this._drawWithFitAndMipmapping(Tb, kb, {
          fit: wb.fit,
          rotation: wb.rotation,
          flip: wb.flip,
          crop: wb.crop,
          targetIsFresh: ab,
          fillBlack: "discard" === wb.alpha
        }), new Xb(Tb, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(bb) {
        if (![0, 90, 180, 270].includes(bb)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = bb
      }
      setFlip(bb) {
        if ("boolean" !== typeof bb) throw new TypeError("newFlip must be a boolean.");
        this.flip = bb
      }
      setTimestamp(bb) {
        if (!Number.isFinite(bb)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = bb
      }
      setDuration(bb) {
        if (!Number.isFinite(bb) || bb < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = bb
      }
      setEncodeOptions(bb) {
        if (!bb || "object" !== typeof bb) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = bb
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const Gb = [],
      Tb = [];
    let kb = 0;
    const ib = (bb, Lb) => {
      for (const Yb of Tb)
        if (Yb.canvas.width === bb && Yb.canvas.height === Lb) return Yb.age = kb++, {
          canvas: Yb.canvas,
          context: Yb.context,
          isNew: !1
        };
      let Qb;
      if ("undefined" !== typeof OffscreenCanvas) Qb = new OffscreenCanvas(bb, Lb);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        Qb = document.createElement("canvas"), Qb.width = bb, Qb.height = Lb
      }
      const Vb = Qb.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!Vb) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return Tb.length >= 3 && Tb.splice((0, Yb.I)(Tb, (bb => bb.age)), 1), Tb.push({
        canvas: Qb,
        context: Vb,
        age: kb++
      }), {
        canvas: Qb,
        context: Vb,
        isNew: !0
      }
    };
    class ab {
      constructor(bb) {
        if (void 0 !== bb) {
          if (!bb || "object" !== typeof bb) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const Lb = Object.keys(Yb.h);
          if (null != bb.primaries && !Lb.includes(bb.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${Lb.join(", ")}.`);
          const Qb = Object.keys(Yb.x);
          if (null != bb.transfer && !Qb.includes(bb.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${Qb.join(", ")}.`);
          const Vb = Object.keys(Yb.q);
          if (null != bb.matrix && !Vb.includes(bb.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${Vb.join(", ")}.`);
          if (null != bb.fullRange && "boolean" !== typeof bb.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = bb?.primaries ?? null, this.transfer = bb?.transfer ?? null, this.matrix = bb?.matrix ?? null, this.fullRange = bb?.fullRange ?? null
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
    const lb = bb => "undefined" !== typeof VideoFrame && bb instanceof VideoFrame,
      Nb = (bb, Lb, Qb) => {
        const Vb = Math.min(bb.left, Lb),
          Hb = Math.min(bb.top, Qb),
          Sb = Math.min(bb.width, Lb - Vb),
          rb = Math.min(bb.height, Qb - Hb);
        return (0, Yb.L)(Sb >= 0), (0, Yb.L)(rb >= 0), {
          left: Vb,
          top: Hb,
          width: Sb,
          height: rb
        }
      },
      sb = (bb, Lb) => {
        if (!bb || "object" !== typeof bb) throw new TypeError(Lb + "crop, when provided, must be an object.");
        if (!Number.isInteger(bb.left) || bb.left < 0) throw new TypeError(Lb + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(bb.top) || bb.top < 0) throw new TypeError(Lb + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(bb.width) || bb.width < 0) throw new TypeError(Lb + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(bb.height) || bb.height < 0) throw new TypeError(Lb + "crop.height must be a non-negative integer.")
      },
      xb = bb => {
        if (!bb || "object" !== typeof bb) throw new TypeError("options must be an object.");
        if (void 0 !== bb.colorSpace && !["display-p3", "srgb"].includes(bb.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== bb.format && "string" !== typeof bb.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== bb.layout) {
          if (!Array.isArray(bb.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const Lb of bb.layout) {
            if (!Lb || "object" !== typeof Lb) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(Lb.offset) || Lb.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(Lb.stride) || Lb.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== bb.rect) {
          if (!bb.rect || "object" !== typeof bb.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== bb.rect.x && (!Number.isInteger(bb.rect.x) || bb.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== bb.rect.y && (!Number.isInteger(bb.rect.y) || bb.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== bb.rect.width && (!Number.isInteger(bb.rect.width) || bb.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== bb.rect.height && (!Number.isInteger(bb.rect.height) || bb.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      zb = (bb, Lb, Qb) => {
        const Yb = Pb(bb),
          Vb = [];
        let Hb = 0;
        for (const Sb of Yb) {
          const bb = Math.ceil(Lb / Sb.widthDivisor),
            Yb = Math.ceil(Qb / Sb.heightDivisor),
            rb = bb * Sb.sampleBytes,
            fb = rb * Yb;
          Vb.push({
            offset: Hb,
            stride: rb
          }), Hb += fb
        }
        return Vb
      },
      Pb = bb => {
        const Lb = (bb, Lb, Qb, Yb, Vb) => {
          const Hb = [{
            sampleBytes: bb,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: Lb,
            widthDivisor: Qb,
            heightDivisor: Yb
          }, {
            sampleBytes: Lb,
            widthDivisor: Qb,
            heightDivisor: Yb
          }];
          return Vb && Hb.push({
            sampleBytes: bb,
            widthDivisor: 1,
            heightDivisor: 1
          }), Hb
        };
        switch (bb) {
          case "I420":
            return Lb(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return Lb(2, 2, 2, 2, !1);
          case "I420A":
            return Lb(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return Lb(2, 2, 2, 2, !0);
          case "I422":
            return Lb(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return Lb(2, 2, 2, 1, !1);
          case "I422A":
            return Lb(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return Lb(2, 2, 2, 1, !0);
          case "I444":
            return Lb(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return Lb(2, 2, 1, 1, !1);
          case "I444A":
            return Lb(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return Lb(2, 2, 1, 1, !0);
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
            (0, Yb.K)(bb), (0, Yb.L)(!1)
        }
      },
      gb = (bb, Lb) => {
        const Qb = {
            left: 0,
            top: 0,
            width: bb.codedWidth,
            height: bb.codedHeight
          },
          Yb = Lb.rect,
          Vb = Jb(Qb, Yb, bb.codedWidth, bb.codedHeight, bb.format),
          Hb = Lb.layout;
        let Sb;
        if (Lb.format && Lb.format !== bb.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(Lb.format)) throw new Error("NotSupportedError: Invalid destination format.");
          Sb = Lb.format
        } else Sb = bb.format;
        return Kb(Vb, Sb, Hb)
      },
      Jb = (bb, Lb, Qb, Yb, Vb) => {
        const Hb = {
          ...bb
        };
        if (void 0 !== Lb) {
          if (0 === Lb.width || 0 === Lb.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((Lb.x || 0) + (Lb.width || 0) > Qb) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((Lb.y || 0) + (Lb.height || 0) > Yb) throw new TypeError("visibleRect exceeds codedHeight.");
          Hb.x = Lb.x || 0, Hb.y = Lb.y || 0, Hb.width = Lb.width || 0, Hb.height = Lb.height || 0
        }
        if (!eb(Vb, Hb)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return Hb
      },
      eb = (bb, Lb) => {
        if (null === bb) return !0;
        const Qb = Pb(bb);
        for (let Yb = 0; Yb < Qb.length; Yb++) {
          const bb = Qb[Yb],
            Vb = bb.widthDivisor,
            Hb = bb.heightDivisor;
          if ((Lb.x || 0) % Vb !== 0) return !1;
          if ((Lb.y || 0) % Hb !== 0) return !1
        }
        return !0
      },
      Kb = (bb, Lb, Qb) => {
        const Yb = Pb(Lb),
          Vb = Yb.length;
        if (void 0 !== Qb && Qb.length !== Vb) throw new TypeError(`Layout must have ${Vb} planes.`);
        let Hb = 0;
        const Sb = [],
          rb = [];
        for (let fb = 0; fb < Vb; fb++) {
          const Lb = Yb[fb],
            Vb = Lb.sampleBytes,
            mb = Lb.widthDivisor,
            Ab = Lb.heightDivisor,
            Fb = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (Fb.sourceTop = Math.ceil(Math.trunc(bb.y || 0) / Ab), Fb.sourceHeight = Math.ceil(Math.trunc(bb.height || 0) / Ab), Fb.sourceLeftBytes = Math.floor(Math.trunc(bb.x || 0) / mb) * Vb, Fb.sourceWidthBytes = Math.floor(Math.trunc(bb.width || 0) / mb) * Vb, void 0 !== Qb) {
            const bb = Qb[fb];
            if (bb.stride < Fb.sourceWidthBytes) throw new TypeError(`Stride for plane ${fb} is too small.`);
            Fb.destinationOffset = bb.offset, Fb.destinationStride = bb.stride
          } else Fb.destinationOffset = Hb, Fb.destinationStride = Fb.sourceWidthBytes;
          const wb = Fb.destinationStride * Fb.sourceHeight + Fb.destinationOffset;
          if (wb > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          rb.push(wb), Hb = Math.max(Hb, wb);
          for (let bb = 0; bb < fb; bb++) {
            const Lb = Sb[bb];
            if (!(rb[fb] <= Lb.destinationOffset || rb[bb] <= Fb.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          Sb.push(Fb)
        }
        return {
          allocationSize: Hb,
          computedLayouts: Sb
        }
      },
      pb = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class Mb {
      constructor() {
        this._referenceCount = 0
      }
    }
    class ob {
      get microsecondTimestamp() {
        return Math.trunc(Yb.v * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Yb.v * this.duration)
      }
      constructor(bb) {
        if (this._closed = !1, Bb(bb)) {
          if (null === bb.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = bb, this.format = bb.format, this.sampleRate = bb.sampleRate, this.numberOfFrames = bb.numberOfFrames, this.numberOfChannels = bb.numberOfChannels, this.timestamp = bb.timestamp / 1e6, this.duration = bb.numberOfFrames / bb.sampleRate
        } else if (bb instanceof Mb) {
          if (this._data = bb, bb._referenceCount++, this.format = bb.getFormat(), !pb.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = bb.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = bb.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = bb.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = bb.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!bb || "object" !== typeof bb) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!pb.has(bb.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(bb.sampleRate) || bb.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(bb.numberOfChannels) || 0 === bb.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(bb?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const Lb = bb.data.byteLength / (jb(bb.format) * bb.numberOfChannels);
          if (!Number.isInteger(Lb)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let Qb;
          if (this.format = bb.format, this.sampleRate = bb.sampleRate, this.numberOfFrames = Lb, this.numberOfChannels = bb.numberOfChannels, this.timestamp = bb.timestamp, this.duration = Lb / bb.sampleRate, bb.data instanceof ArrayBuffer) Qb = new Uint8Array(bb.data);
          else {
            if (!ArrayBuffer.isView(bb.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            Qb = new Uint8Array(bb.data.buffer, bb.data.byteOffset, bb.data.byteLength)
          }
          const Yb = this.numberOfFrames * this.numberOfChannels * jb(this.format);
          if (Qb.byteLength < Yb) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = Qb
        }
        mb?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(bb) {
        if (!bb || "object" !== typeof bb) throw new TypeError("options must be an object.");
        if (!Number.isInteger(bb.planeIndex) || bb.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== bb.format && !pb.has(bb.format)) throw new TypeError("Invalid format.");
        if (void 0 !== bb.frameOffset && (!Number.isInteger(bb.frameOffset) || bb.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== bb.frameCount && (!Number.isInteger(bb.frameCount) || bb.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const Lb = bb.format ?? this.format,
          Qb = bb.frameOffset ?? 0;
        if (Qb >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const Yb = void 0 !== bb.frameCount ? bb.frameCount : this.numberOfFrames - Qb;
        if (Yb > this.numberOfFrames - Qb) throw new RangeError("frameCount out of range");
        const Vb = jb(Lb),
          Hb = Ib(Lb);
        if (Hb && bb.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!Hb && 0 !== bb.planeIndex) throw new RangeError("planeIndex out of range");
        return (Hb ? Yb : Yb * this.numberOfChannels) * Vb
      }
      copyTo(bb, Lb) {
        if (!(0, Yb.tb)(bb)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!Lb || "object" !== typeof Lb) throw new TypeError("options must be an object.");
        if (!Number.isInteger(Lb.planeIndex) || Lb.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== Lb.format && !pb.has(Lb.format)) throw new TypeError("Invalid format.");
        if (void 0 !== Lb.frameOffset && (!Number.isInteger(Lb.frameOffset) || Lb.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== Lb.frameCount && (!Number.isInteger(Lb.frameCount) || Lb.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: Qb,
          frameCount: Vb,
          frameOffset: Hb
        } = Lb;
        let {
          planeIndex: Sb
        } = Lb, rb = this.format;
        const fb = Qb ?? this.format;
        if (!fb) throw new Error("Destination format not determined");
        const mb = this.numberOfFrames,
          Ab = this.numberOfChannels,
          Fb = Hb ?? 0;
        if (Fb >= mb) throw new RangeError("frameOffset out of range");
        const wb = void 0 !== Vb ? Vb : mb - Fb;
        if (wb > mb - Fb) throw new RangeError("frameCount out of range");
        const Xb = jb(fb),
          Gb = Ib(fb);
        if (Gb && Sb >= Ab) throw new RangeError("planeIndex out of range");
        if (!Gb && 0 !== Sb) throw new RangeError("planeIndex out of range");
        const Tb = (Gb ? wb : wb * Ab) * Xb;
        if (bb.byteLength < Tb) throw new RangeError("Destination buffer is too small");
        const kb = (0, Yb.Zc)(bb),
          ib = Ob(fb);
        if (Bb(this._data)) {
          if ((0, Yb.Qb)() && Ab > 2 && fb !== rb) return void tb(this._data, kb, rb, fb, Ab, Sb, Fb, wb);
          try {
            return void this._data.copyTo(bb, {
              planeIndex: Sb,
              frameOffset: Fb,
              frameCount: wb,
              format: fb
            })
          } catch (zb) {
            if ("f32-planar" === fb) throw zb;
            rb = "f32-planar"
          }
        }
        const ab = Eb(rb),
          lb = jb(rb),
          Nb = Ib(rb);
        let sb;
        if (this._data instanceof Mb) {
          const bb = bb => {
            const Lb = this._data.getDataPlane(bb);
            if (!(Lb instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const Qb = mb * lb * (Nb ? 1 : Ab);
            if (Lb.byteLength !== Qb) throw new TypeError(`Data plane ${bb} has invalid size. Expected exactly ${Qb} bytes, got ${Lb.byteLength} bytes.`);
            return Lb
          };
          if (Nb)
            if (Gb) sb = bb(Sb), Sb = 0;
            else {
              sb = new Uint8Array(mb * lb * Ab);
              for (let Lb = 0; Lb < Ab; Lb++) {
                const Qb = bb(Lb);
                sb.set(Qb, Lb * mb * lb)
              }
            }
          else sb = bb(0)
        } else if (this._data instanceof Uint8Array) sb = this._data;
        else if ((0, Yb.L)("f32-planar" === rb), Gb) sb = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: Sb
        })), this._data.copyTo(sb, {
          format: "f32-planar",
          planeIndex: Sb
        }), Sb = 0;
        else {
          sb = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * Ab);
          for (let bb = 0; bb < Ab; bb++) this._data.copyTo(sb.subarray(bb * mb * lb, (bb + 1) * mb * lb), {
            format: "f32-planar",
            planeIndex: bb
          })
        }
        const xb = (0, Yb.Zc)(sb);
        for (let Yb = 0; Yb < wb; Yb++)
          if (Gb) {
            let bb;
            bb = Nb ? (Sb * mb + (Yb + Fb)) * lb : ((Yb + Fb) * Ab + Sb) * lb;
            ib(kb, Yb * Xb, ab(xb, bb))
          } else
            for (let bb = 0; bb < Ab; bb++) {
              let Lb;
              Lb = Nb ? (bb * mb + (Yb + Fb)) * lb : ((Yb + Fb) * Ab + bb) * lb;
              ib(kb, (Yb * Ab + bb) * Xb, ab(xb, Lb))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof Mb) {
          const bb = new ob(this._data);
          return bb.setTimestamp(this.timestamp), bb
        }
        if (Bb(this._data)) {
          const bb = new ob(this._data.clone());
          return bb.setTimestamp(this.timestamp), bb
        }
        return new ob({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(bb) || bb < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(Lb) || Lb < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (bb > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (Lb > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (Lb < bb) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const Qb = Lb - bb,
          Yb = jb(this.format);
        let Vb;
        if (Ib(this.format)) {
          const Lb = Qb * Yb;
          if (Vb = new Uint8Array(Lb * this.numberOfChannels), Qb > 0)
            for (let Yb = 0; Yb < this.numberOfChannels; Yb++) this.copyTo(Vb.subarray(Yb * Lb, (Yb + 1) * Lb), {
              planeIndex: Yb,
              format: this.format,
              frameOffset: bb,
              frameCount: Qb
            })
        } else Vb = new Uint8Array(Qb * this.numberOfChannels * Yb), Qb > 0 && this.copyTo(Vb, {
          planeIndex: 0,
          format: this.format,
          frameOffset: bb,
          frameCount: Qb
        });
        return new ob({
          data: Vb,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + bb / this.sampleRate
        })
      }
      close() {
        this._closed || (mb?.unregister(this), this._data instanceof Mb ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : Bb(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof Mb ? this._createAudioDataFromData() : Bb(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (Ib(this.format)) {
          const bb = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            Lb = new ArrayBuffer(bb * this.numberOfChannels);
          for (let Qb = 0; Qb < this.numberOfChannels; Qb++) this.copyTo(new Uint8Array(Lb, Qb * bb, bb), {
            planeIndex: Qb,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: Lb
          })
        } {
          const bb = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(bb, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: bb
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const bb = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          Lb = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let Qb = 0; Qb < this.numberOfChannels; Qb++) this.copyTo(Lb, {
          planeIndex: Qb,
          format: "f32-planar"
        }), bb.copyToChannel(Lb, Qb);
        return bb
      }
      setTimestamp(bb) {
        if (!Number.isFinite(bb)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = bb
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(bb, Lb) {
        if (!(bb instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const Qb = bb.numberOfChannels,
          Yb = bb.sampleRate,
          Vb = bb.length,
          Hb = Math.floor(24e4 / Qb);
        let Sb = 0,
          rb = Vb;
        for (; rb > 0;) {
          const Vb = Math.min(Hb, rb),
            fb = new Float32Array(Qb * Vb);
          for (let Lb = 0; Lb < Qb; Lb++) bb.copyFromChannel(fb.subarray(Lb * Vb, (Lb + 1) * Vb), Lb, Sb);
          yield new ob({
            format: "f32-planar",
            sampleRate: Yb,
            numberOfFrames: Vb,
            numberOfChannels: Qb,
            timestamp: Lb + Sb / Yb,
            data: fb
          }), Sb += Vb, rb -= Vb
        }
      }
      static fromAudioBuffer(bb, Lb) {
        if (!(bb instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const Qb = bb.numberOfChannels,
          Yb = bb.sampleRate,
          Vb = bb.length,
          Hb = Math.floor(24e4 / Qb);
        let Sb = 0,
          rb = Vb;
        const fb = [];
        for (; rb > 0;) {
          const Vb = Math.min(Hb, rb),
            mb = new Float32Array(Qb * Vb);
          for (let Lb = 0; Lb < Qb; Lb++) bb.copyFromChannel(mb.subarray(Lb * Vb, (Lb + 1) * Vb), Lb, Sb);
          const Ab = new ob({
            format: "f32-planar",
            sampleRate: Yb,
            numberOfFrames: Vb,
            numberOfChannels: Qb,
            timestamp: Lb + Sb / Yb,
            data: mb
          });
          fb.push(Ab), Sb += Vb, rb -= Vb
        }
        return fb
      }
    }
    const jb = bb => {
        switch (bb) {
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
      Ib = bb => {
        switch (bb) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      Eb = bb => {
        switch (bb) {
          case "u8":
          case "u8-planar":
            return (bb, Lb) => (bb.getUint8(Lb) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (bb, Lb) => bb.getInt16(Lb, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (bb, Lb) => bb.getInt32(Lb, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (bb, Lb) => bb.getFloat32(Lb, !0)
        }
      },
      Ob = bb => {
        switch (bb) {
          case "u8":
          case "u8-planar":
            return (bb, Lb, Qb) => bb.setUint8(Lb, (0, Yb.V)(Math.round(128 * Qb) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (bb, Lb, Qb) => bb.setInt16(Lb, (0, Yb.V)(Math.round(32768 * Qb), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (bb, Lb, Qb) => bb.setInt32(Lb, (0, Yb.V)(Math.round(2147483648 * Qb), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (bb, Lb, Qb) => bb.setFloat32(Lb, Qb, !0)
        }
      },
      Bb = bb => "undefined" !== typeof AudioData && bb instanceof AudioData,
      hb = bb => {
        switch (bb) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return bb
        }
      },
      tb = (bb, Lb, Qb, Vb, Hb, Sb, rb, fb) => {
        const mb = Eb(Qb),
          Ab = Ob(Vb),
          Fb = jb(Qb),
          wb = jb(Vb),
          Xb = Ib(Qb);
        if (Ib(Vb))
          if (Xb) {
            const Vb = new ArrayBuffer(fb * Fb),
              Hb = (0, Yb.Zc)(Vb);
            bb.copyTo(Vb, {
              planeIndex: Sb,
              frameOffset: rb,
              frameCount: fb,
              format: Qb
            });
            for (let bb = 0; bb < fb; bb++) {
              Ab(Lb, bb * wb, mb(Hb, bb * Fb))
            }
          } else {
            const Vb = new ArrayBuffer(fb * Hb * Fb),
              Xb = (0, Yb.Zc)(Vb);
            bb.copyTo(Vb, {
              planeIndex: 0,
              frameOffset: rb,
              frameCount: fb,
              format: Qb
            });
            for (let bb = 0; bb < fb; bb++) {
              Ab(Lb, bb * wb, mb(Xb, (bb * Hb + Sb) * Fb))
            }
          }
        else if (Xb) {
          const Vb = new ArrayBuffer(fb * Fb),
            Sb = (0, Yb.Zc)(Vb);
          for (let Yb = 0; Yb < Hb; Yb++) {
            bb.copyTo(Vb, {
              planeIndex: Yb,
              frameOffset: rb,
              frameCount: fb,
              format: Qb
            });
            for (let bb = 0; bb < fb; bb++) {
              Ab(Lb, (bb * Hb + Yb) * wb, mb(Sb, bb * Fb))
            }
          }
        } else {
          const Vb = new ArrayBuffer(fb * Hb * Fb),
            Sb = (0, Yb.Zc)(Vb);
          bb.copyTo(Vb, {
            planeIndex: 0,
            frameOffset: rb,
            frameCount: fb,
            format: Qb
          });
          for (let bb = 0; bb < fb; bb++)
            for (let Qb = 0; Qb < Hb; Qb++) {
              const Yb = bb * Hb + Qb;
              Ab(Lb, Yb * wb, mb(Sb, Yb * Fb))
            }
        }
      },
      Cb = (bb, Lb) => {
        const Qb = bb.allocationSize({
            format: Lb,
            planeIndex: 0
          }),
          Yb = new ArrayBuffer(Qb);
        return bb.copyTo(Yb, {
          format: Lb,
          planeIndex: 0
        }), new ob({
          data: Yb,
          format: Lb,
          numberOfChannels: bb.numberOfChannels,
          sampleRate: bb.sampleRate,
          timestamp: bb.timestamp,
          duration: bb.duration
        })
      }
  },
  43760: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Sb,
      d: () => mb,
      f: () => Hb,
      j: () => fb
    });
    const Yb = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      Vb = /^WEBVTT(.|\n)*?\n{2}/,
      Hb = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class Sb {
      constructor(bb) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = bb
      }
      parse(bb) {
        let Lb;
        if (bb = bb.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), Yb.lastIndex = 0, !this.preambleText) {
          if (!Vb.test(bb)) throw new Error("WebVTT preamble incorrect.");
          Lb = Yb.exec(bb);
          const Qb = bb.slice(0, Lb?.index ?? bb.length).trimEnd();
          if (!Qb) throw new Error("No WebVTT preamble provided.");
          this.preambleText = Qb, Lb && (bb = bb.slice(Lb.index), Yb.lastIndex = 0)
        }
        for (; Lb = Yb.exec(bb);) {
          const Qb = bb.slice(0, Lb.index),
            Vb = Lb[1],
            Hb = Lb.index + Lb[0].length,
            Sb = bb.indexOf("\n", Hb) + 1,
            rb = bb.slice(Hb, Sb).trim();
          let mb = bb.indexOf("\n\n", Hb); - 1 === mb && (mb = bb.length);
          const Ab = fb(Lb[2]),
            Fb = fb(Lb[3]) - Ab,
            wb = bb.slice(Sb, mb).trim();
          bb = bb.slice(mb).trimStart(), Yb.lastIndex = 0;
          const Xb = {
              timestamp: Ab / 1e3,
              duration: Fb / 1e3,
              text: wb,
              identifier: Vb,
              settings: rb,
              notes: Qb
            },
            Gb = {};
          this.preambleEmitted || (Gb.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(Xb, Gb)
        }
      }
    }
    const rb = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      fb = bb => {
        const Lb = rb.exec(bb);
        if (!Lb) throw new Error("Expected match.");
        return 36e5 * Number(Lb[1] || "0") + 6e4 * Number(Lb[2]) + 1e3 * Number(Lb[3]) + Number(Lb[4])
      },
      mb = bb => {
        const Lb = Math.floor(bb / 36e5),
          Qb = Math.floor(bb % 36e5 / 6e4),
          Yb = Math.floor(bb % 6e4 / 1e3),
          Vb = bb % 1e3;
        return Lb.toString().padStart(2, "0") + ":" + Qb.toString().padStart(2, "0") + ":" + Yb.toString().padStart(2, "0") + "." + Vb.toString().padStart(3, "0")
      }
  },
  43771: (bb, Lb, Qb) => {
    var Yb;
    Qb.d(Lb, {
      e: () => mb,
      h: () => Ab,
      l: () => wb,
      o: () => Sb
    });
    var Vb = Qb(43775),
      Hb = Qb(43721);
    "undefined" !== typeof(Yb || (Yb = Qb.t(Vb, 2))) && (Yb || (Yb = Qb.t(Vb, 2)));
    class Sb extends Hb.l {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(bb) {
        !1 !== this._monotonicity && (this._monotonicity = bb)
      }
      _dispatchWrite(bb, Lb) {
        this.onwrite?.(bb, Lb), this._emit("write", {
          start: bb,
          end: Lb
        })
      }
      slice(bb) {
        if (!Number.isInteger(bb) || bb < 0) throw new TypeError("offset must be a non-negative integer.");
        return new Fb(this, bb)
      }
    }
    const rb = 65536,
      fb = 2 ** 32;
    class mb extends Sb {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !bb || "object" !== typeof bb) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== bb.onFinalize && "function" !== typeof bb.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = bb, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(rb, {
            maxByteLength: fb
          })
        } catch {
          this._buffer = new ArrayBuffer(rb), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(rb);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(bb) {
        let Lb = this._buffer.byteLength;
        for (; Lb < bb;) Lb *= 2;
        if (Lb !== this._buffer.byteLength) {
          if (Lb > fb) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(Lb);
          else {
            const bb = new ArrayBuffer(Lb),
              Qb = new Uint8Array(bb);
            Qb.set(this._bytes, 0), this._buffer = bb, this._bytes = Qb
          }
        }
      }
      _start() {}
      _write(bb, Lb) {
        this._ensureSize(Lb + bb.byteLength), this._bytes.set(bb, Lb), this._maxPos = Math.max(this._maxPos, Lb + bb.byteLength), this._dispatchWrite(Lb, Lb + bb.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(bb, Lb) {
        return this._bytes.slice(bb, Lb)
      }
    }
    class Ab extends Sb {
      _start() {}
      _write(bb, Lb) {
        this._dispatchWrite(Lb, Lb + bb.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class Fb extends Sb {
      constructor(bb, Lb) {
        super(), this._baseTarget = bb, this._offset = Lb
      }
      _start() {}
      _write(bb, Lb) {
        this._baseTarget._write(bb, this._offset + Lb), this._dispatchWrite(Lb, Lb + bb.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(bb) {
        super._setMonotonicity(bb), this._baseTarget._setMonotonicity(bb)
      }
    }
    class wb {
      constructor(bb, Lb) {
        if (this.rootPath = bb, this.getTarget = Lb, "string" !== typeof bb) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof Lb) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  43756: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb
    });
    const Yb = "Mediabunny v1.61.3"
  },
  43764: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb
    });
    var Yb = Qb(43721);
    class Vb {
      constructor(bb, Lb) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, bb._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = bb, bb._setMonotonicity(Lb), bb._writerAcquired = !0
      }
      start() {
        (0, Yb.L)(!this.started), this.target._start(), this.started = !0
      }
      write(bb) {
        (0, Yb.L)(this.started && !this.finalized), this.maybeTrackWrites(bb), this.target._write(bb, this.pos), this.pos += bb.byteLength
      }
      seek(bb) {
        this.pos = bb
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, Yb.L)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, Yb.L)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(bb) {
        if (!this.trackedWrites) return;
        let Lb = this.getPos();
        if (Lb < this.trackedStart) {
          if (Lb + bb.byteLength <= this.trackedStart) return;
          bb = bb.subarray(this.trackedStart - Lb), Lb = 0
        }
        const Qb = Lb + bb.byteLength - this.trackedStart;
        let Yb = this.trackedWrites.byteLength;
        for (; Yb < Qb;) Yb *= 2;
        if (Yb !== this.trackedWrites.byteLength) {
          const bb = new Uint8Array(Yb);
          bb.set(this.trackedWrites, 0), this.trackedWrites = bb
        }
        this.trackedWrites.set(bb, Lb - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, Lb + bb.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const bb = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, bb
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);