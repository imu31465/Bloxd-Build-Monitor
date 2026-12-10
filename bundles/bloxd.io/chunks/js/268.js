/*! For license information please see u5xdw.268.1e34d19c.chunk.js.LICENSE.txt */
export const id = 268;
export const ids = [268];
export const modules = {
  40835: (rr, Wr, or) => {
    function mr() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function xr(rr) {
      return rr instanceof Uint8Array && (!mr() || !Buffer.isBuffer(rr))
    }

    function Vr(rr) {
      return rr instanceof ArrayBuffer
    }

    function Zr(rr) {
      return !!mr() && Buffer.isBuffer(rr)
    }
    var dr = or(40844).d,
      Rr = or(40851).e,
      gr = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    Wr.c = function(rr) {
      if (!xr(rr) && !Vr(rr) && !Zr(rr)) throw new TypeError(gr);
      var Wr = !1,
        or = !1;
      xr(rr) ? Wr = !0 : Vr(rr) && (or = !0, rr = new Uint8Array(rr));
      var mr, dr, Xr, nr = new Rr(rr),
        Sr = nr.maxCompressedLength();
      if (Wr ? (mr = new Uint8Array(Sr), Xr = nr.compressToBuffer(mr)) : or ? (mr = new ArrayBuffer(Sr), dr = new Uint8Array(mr), Xr = nr.compressToBuffer(dr)) : (mr = Buffer.alloc(Sr), Xr = nr.compressToBuffer(mr)), !mr.slice) {
        var Er = new Uint8Array(Array.prototype.slice.call(mr, 0, Xr));
        if (Wr) return Er;
        if (or) return Er.buffer;
        throw new Error("Not implemented")
      }
      return mr.slice(0, Xr)
    }
  },
  40851: (rr, Wr) => {
    var or = new Array(15);

    function mr(rr, Wr) {
      return 506832829 * rr >>> Wr
    }

    function xr(rr, Wr) {
      return rr[Wr] + (rr[Wr + 1] << 8) + (rr[Wr + 2] << 16) + (rr[Wr + 3] << 24)
    }

    function Vr(rr, Wr, or) {
      return rr[Wr] === rr[or] && rr[Wr + 1] === rr[or + 1] && rr[Wr + 2] === rr[or + 2] && rr[Wr + 3] === rr[or + 3]
    }

    function Zr(rr, Wr, or, mr, xr) {
      return or <= 60 ? (mr[xr] = or - 1 << 2, xr += 1) : or < 256 ? (mr[xr] = 240, mr[xr + 1] = or - 1, xr += 2) : (mr[xr] = 244, mr[xr + 1] = or - 1 & 255, mr[xr + 2] = or - 1 >>> 8, xr += 3),
        function(rr, Wr, or, mr, xr) {
          var Vr;
          for (Vr = 0; Vr < xr; Vr++) or[mr + Vr] = rr[Wr + Vr]
        }(rr, Wr, mr, xr, or), xr + or
    }

    function dr(rr, Wr, or, mr) {
      return mr < 12 && or < 2048 ? (rr[Wr] = 1 + (mr - 4 << 2) + (or >>> 8 << 5), rr[Wr + 1] = 255 & or, Wr + 2) : (rr[Wr] = 2 + (mr - 1 << 2), rr[Wr + 1] = 255 & or, rr[Wr + 2] = or >>> 8, Wr + 3)
    }

    function Rr(rr, Wr, or, mr) {
      for (; mr >= 68;) Wr = dr(rr, Wr, or, 64), mr -= 64;
      return mr > 64 && (Wr = dr(rr, Wr, or, 60), mr -= 60), dr(rr, Wr, or, mr)
    }

    function gr(rr, Wr, dr, gr, Xr) {
      for (var nr = 1; 1 << nr <= dr && nr <= 14;) nr += 1;
      var Sr = 32 - (nr -= 1);
      "undefined" === typeof or[nr] && (or[nr] = new Uint16Array(1 << nr));
      var Er, Br = or[nr];
      for (Er = 0; Er < Br.length; Er++) Br[Er] = 0;
      var Nr, Ur, zr, Dr, pr, Kr, Lr, lr, Qr, Fr, ar = Wr + dr,
        Cr = Wr,
        Ar = Wr,
        fr = !0;
      if (dr >= 15)
        for (Nr = ar - 15, zr = mr(xr(rr, Wr += 1), Sr); fr;) {
          Kr = 32, Dr = Wr;
          do {
            if (Ur = zr, Lr = Kr >>> 5, Kr += 1, Dr = (Wr = Dr) + Lr, Wr > Nr) {
              fr = !1;
              break
            }
            zr = mr(xr(rr, Dr), Sr), pr = Cr + Br[Ur], Br[Ur] = Wr - Cr
          } while (!Vr(rr, Wr, pr));
          if (!fr) break;
          Xr = Zr(rr, Ar, Wr - Ar, gr, Xr);
          do {
            for (lr = Wr, Qr = 4; Wr + Qr < ar && rr[Wr + Qr] === rr[pr + Qr];) Qr += 1;
            if (Wr += Qr, Xr = Rr(gr, Xr, lr - pr, Qr), Ar = Wr, Wr >= Nr) {
              fr = !1;
              break
            }
            Br[mr(xr(rr, Wr - 1), Sr)] = Wr - 1 - Cr, pr = Cr + Br[Fr = mr(xr(rr, Wr), Sr)], Br[Fr] = Wr - Cr
          } while (Vr(rr, Wr, pr));
          if (!fr) break;
          zr = mr(xr(rr, Wr += 1), Sr)
        }
      return Ar < ar && (Xr = Zr(rr, Ar, ar - Ar, gr, Xr)), Xr
    }

    function Xr(rr) {
      this.array = rr
    }
    Xr.prototype.maxCompressedLength = function() {
      var rr = this.array.length;
      return 32 + rr + Math.floor(rr / 6)
    }, Xr.prototype.compressToBuffer = function(rr) {
      var Wr, or = this.array,
        mr = or.length,
        xr = 0,
        Vr = 0;
      for (Vr = function(rr, Wr, or) {
          do {
            Wr[or] = 127 & rr, (rr >>>= 7) > 0 && (Wr[or] += 128), or += 1
          } while (rr > 0);
          return or
        }(mr, rr, Vr); xr < mr;) Vr = gr(or, xr, Wr = Math.min(mr - xr, 65536), rr, Vr), xr += Wr;
      return Vr
    }, Wr.e = Xr
  },
  40844: (rr, Wr) => {
    var or = [0, 255, 65535, 16777215, 4294967295];

    function mr(rr, Wr, or, mr, xr) {
      var Vr;
      for (Vr = 0; Vr < xr; Vr++) or[mr + Vr] = rr[Wr + Vr]
    }

    function xr(rr, Wr, or, mr) {
      var xr;
      for (xr = 0; xr < mr; xr++) rr[Wr + xr] = rr[Wr - or + xr]
    }

    function Vr(rr) {
      this.array = rr, this.pos = 0
    }
    Vr.prototype.readUncompressedLength = function() {
      for (var rr, Wr, or = 0, mr = 0; mr < 32 && this.pos < this.array.length;) {
        if (rr = this.array[this.pos], this.pos += 1, (Wr = 127 & rr) << mr >>> mr !== Wr) return -1;
        if (or |= Wr << mr, rr < 128) return or;
        mr += 7
      }
      return -1
    }, Vr.prototype.uncompressToBuffer = function(rr) {
      for (var Wr, Vr, Zr, dr, Rr = this.array, gr = Rr.length, Xr = this.pos, nr = 0; Xr < Rr.length;)
        if (Wr = Rr[Xr], Xr += 1, 0 === (3 & Wr)) {
          if ((Vr = 1 + (Wr >>> 2)) > 60) {
            if (Xr + 3 >= gr) return !1;
            Zr = Vr - 60, Vr = 1 + ((Vr = Rr[Xr] + (Rr[Xr + 1] << 8) + (Rr[Xr + 2] << 16) + (Rr[Xr + 3] << 24)) & or[Zr]), Xr += Zr
          }
          if (Xr + Vr > gr) return !1;
          mr(Rr, Xr, rr, nr, Vr), Xr += Vr, nr += Vr
        } else {
          switch (3 & Wr) {
            case 1:
              Vr = 4 + (Wr >>> 2 & 7), dr = Rr[Xr] + (Wr >>> 5 << 8), Xr += 1;
              break;
            case 2:
              if (Xr + 1 >= gr) return !1;
              Vr = 1 + (Wr >>> 2), dr = Rr[Xr] + (Rr[Xr + 1] << 8), Xr += 2;
              break;
            case 3:
              if (Xr + 3 >= gr) return !1;
              Vr = 1 + (Wr >>> 2), dr = Rr[Xr] + (Rr[Xr + 1] << 8) + (Rr[Xr + 2] << 16) + (Rr[Xr + 3] << 24), Xr += 4
          }
          if (0 === dr || dr > nr) return !1;
          xr(rr, nr, dr, Vr), nr += Vr
        } return !0
    }, Wr.d = Vr
  },
  39525: rr => {
    rr.exports = function(rr, Wr, or, mr) {
      var xr = self || window;
      try {
        try {
          var Vr;
          try {
            Vr = new xr.Blob([rr])
          } catch (gr) {
            (Vr = new(xr.BlobBuilder || xr.WebKitBlobBuilder || xr.MozBlobBuilder || xr.MSBlobBuilder)).append(rr), Vr = Vr.getBlob()
          }
          var Zr = xr.URL || xr.webkitURL,
            dr = Zr.createObjectURL(Vr),
            Rr = new xr[Wr](dr, or);
          return Zr.revokeObjectURL(dr), Rr
        } catch (gr) {
          return new xr[Wr]("data:application/javascript,".concat(encodeURIComponent(rr)), or)
        }
      } catch (gr) {
        if (!mr) throw Error("Inline worker is not supported");
        return new xr[Wr](mr, or)
      }
    }
  },
  41006: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Vr,
      i: () => xr,
      l: () => gr,
      m: () => Er,
      o: () => Zr,
      s: () => Br
    });
    var mr = or(41014);
    const xr = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      Vr = [-1, 1, 2, 3, 4, 5, 6, 8],
      Zr = rr => {
        if (!rr || rr.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const Wr = new mr.c(rr),
          or = dr(Wr),
          {
            frequencyIndex: xr,
            sampleRate: Zr
          } = Rr(Wr),
          gr = Wr.readBits(4);
        let Xr = null;
        gr >= 1 && gr <= 7 && (Xr = Vr[gr]);
        let nr = or,
          Sr = !1,
          Er = Zr;
        if (5 === or || 29 === or) Sr = 29 === or, Er = Rr(Wr).sampleRate, nr = dr(Wr), 22 === nr && Wr.skipBits(4);
        else
          for (; Wr.getBitsLeft() > 15;) {
            const rr = Wr.pos;
            if (695 === Wr.readBits(11)) {
              5 === dr(Wr) && Wr.readBits(1) && (Er = Rr(Wr).sampleRate, Wr.getBitsLeft() > 11 && 1352 === Wr.readBits(11) && (Sr = !!Wr.readBits(1)));
              break
            }
            Wr.pos = rr + 1
          }
        return null !== Xr && Xr > 1 && (Sr = !1), {
          objectType: or,
          coreObjectType: nr,
          frequencyIndex: xr,
          channelConfiguration: gr,
          outputSampleRate: Er,
          outputNumberOfChannels: Sr && 1 === Xr ? 2 : Xr
        }
      },
      dr = rr => {
        const Wr = rr.readBits(5);
        return 31 === Wr ? 32 + rr.readBits(6) : Wr
      },
      Rr = rr => {
        const Wr = rr.readBits(4);
        return 15 === Wr ? {
          frequencyIndex: Wr,
          sampleRate: rr.readBits(24)
        } : {
          frequencyIndex: Wr,
          sampleRate: Wr < xr.length ? xr[Wr] : null
        }
      },
      gr = rr => {
        const Wr = 5 === rr.objectType || 29 === rr.objectType,
          or = 29 === rr.objectType,
          xr = Wr ? rr.outputSampleRate / 2 : rr.outputSampleRate,
          Zr = or ? 1 : rr.outputNumberOfChannels,
          dr = Vr.indexOf(Zr);
        if (-1 === dr) throw new TypeError(`Unsupported number of channels: ${rr.outputNumberOfChannels}`);
        let Rr = 16;
        rr.objectType >= 32 && (Rr += 6), 15 === Sr(xr) && (Rr += 24), Wr && (Rr += 9, 15 === Sr(rr.outputSampleRate) && (Rr += 24));
        const gr = Math.ceil(Rr / 8),
          Er = new Uint8Array(gr),
          Br = new mr.c(Er);
        return Xr(Br, rr.objectType), nr(Br, xr), Br.writeBits(4, dr), Wr && (nr(Br, rr.outputSampleRate), Xr(Br, 2)), Br.writeBits(3, 0), Er
      },
      Xr = (rr, Wr) => {
        Wr < 32 ? rr.writeBits(5, Wr) : (rr.writeBits(5, 31), rr.writeBits(6, Wr - 32))
      },
      nr = (rr, Wr) => {
        const or = Sr(Wr);
        rr.writeBits(4, or), 15 === or && rr.writeBits(24, Wr)
      },
      Sr = rr => {
        const Wr = xr.indexOf(rr);
        return -1 === Wr ? 15 : Wr
      },
      Er = rr => {
        const Wr = new Uint8Array(7),
          or = new mr.c(Wr),
          {
            coreObjectType: xr,
            frequencyIndex: Vr,
            channelConfiguration: Zr
          } = rr,
          dr = xr - 1;
        return or.writeBits(12, 4095), or.writeBits(1, 0), or.writeBits(2, 0), or.writeBits(1, 1), or.writeBits(2, dr), or.writeBits(4, Vr), or.writeBits(1, 0), or.writeBits(3, Zr), or.writeBits(1, 0), or.writeBits(1, 0), or.writeBits(1, 0), or.writeBits(1, 0), or.skipBits(13), or.writeBits(11, 2047), or.writeBits(2, 0), {
          header: Wr,
          bitstream: or
        }
      },
      Br = (rr, Wr) => {
        rr.pos = 30, rr.writeBits(13, Wr)
      }
  },
  41014: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => mr
    });
    class mr {
      constructor(rr) {
        this.bytes = rr, this.pos = 0
      }
      seekToByte(rr) {
        this.pos = 8 * rr
      }
      readBit() {
        const rr = Math.floor(this.pos / 8),
          Wr = this.bytes[rr] ?? 0,
          or = 7 - (7 & this.pos),
          mr = (Wr & 1 << or) >> or;
        return this.pos++, mr
      }
      readBits(rr) {
        if (1 === rr) return this.readBit();
        let Wr = 0;
        for (let or = 0; or < rr; or++) Wr <<= 1, Wr |= this.readBit();
        return Wr
      }
      writeBits(rr, Wr) {
        const or = this.pos + rr;
        for (let mr = this.pos; mr < or; mr++) {
          const rr = Math.floor(mr / 8);
          let xr = this.bytes[rr];
          const Vr = 7 - (7 & mr);
          xr &= ~(1 << Vr), xr |= (Wr & 1 << or - mr - 1) >> or - mr - 1 << Vr, this.bytes[rr] = xr
        }
        this.pos = or
      }
      copyBits(rr, Wr) {
        let or = 0;
        for (; or < rr - 7; or += 8) this.writeBits(8, Wr.readBits(8));
        const mr = rr - or;
        mr > 0 && this.writeBits(mr, Wr.readBits(mr))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const rr = this.pos / 8,
          Wr = this.bytes[rr] ?? 0;
        return this.pos += 8, Wr
      }
      skipBits(rr) {
        this.pos += rr
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const rr = new mr(this.bytes);
        return rr.pos = this.pos, rr
      }
    }
  },
  41029: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => jr,
      g: () => Rr,
      j: () => rW,
      l: () => yr,
      o: () => gr,
      s: () => qr,
      w: () => BW,
      x: () => zr,
      A: () => Dr,
      B: () => ir,
      E: () => Lr,
      H: () => tr,
      J: () => sr,
      P: () => Jr,
      N: () => pr,
      Q: () => Ar,
      T: () => Br,
      U: () => Cr,
      W: () => vr,
      X: () => Sr,
      Y: () => Er,
      _: () => Pr,
      ab: () => nW,
      bb: () => oW,
      cb: () => Yr,
      db: () => Hr,
      eb: () => Tr,
      fb: () => Kr,
      ib: () => Gr
    });
    var mr = or(41020),
      xr = or(40988),
      Vr = or(41036);
    const Zr = [48e3, 44100, 32e3],
      dr = [24e3, 22050, 16e3];
    var Rr, gr, Xr = or(41014),
      nr = or(41043);
    ! function(rr) {
      rr[rr.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", rr[rr.SLICE_DPA = 2] = "SLICE_DPA", rr[rr.SLICE_DPB = 3] = "SLICE_DPB", rr[rr.SLICE_DPC = 4] = "SLICE_DPC", rr[rr.IDR = 5] = "IDR", rr[rr.SEI = 6] = "SEI", rr[rr.SPS = 7] = "SPS", rr[rr.PPS = 8] = "PPS", rr[rr.AUD = 9] = "AUD", rr[rr.SPS_EXT = 13] = "SPS_EXT"
    }(Rr || (Rr = {})),
    function(rr) {
      rr[rr.RASL_N = 8] = "RASL_N", rr[rr.RASL_R = 9] = "RASL_R", rr[rr.BLA_W_LP = 16] = "BLA_W_LP", rr[rr.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", rr[rr.VPS_NUT = 32] = "VPS_NUT", rr[rr.SPS_NUT = 33] = "SPS_NUT", rr[rr.PPS_NUT = 34] = "PPS_NUT", rr[rr.AUD_NUT = 35] = "AUD_NUT", rr[rr.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", rr[rr.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(gr || (gr = {}));
    const Sr = function*(rr) {
        let Wr = 0,
          or = -1;
        for (; Wr < rr.length - 2;) {
          const mr = rr.indexOf(0, Wr);
          if (-1 === mr || mr >= rr.length - 2) break;
          Wr = mr;
          let xr = 0;
          Wr + 3 < rr.length && 0 === rr[Wr + 1] && 0 === rr[Wr + 2] && 1 === rr[Wr + 3] ? xr = 4 : 0 === rr[Wr + 1] && 1 === rr[Wr + 2] && (xr = 3), 0 !== xr ? (-1 !== or && Wr > or && (yield {
            offset: or,
            length: Wr - or
          }), or = Wr + xr, Wr = or) : Wr++
        } - 1 !== or && or < rr.length && (yield {
          offset: or,
          length: rr.length - or
        })
      },
      Er = function*(rr, Wr) {
        let or = 0;
        const mr = new DataView(rr.buffer, rr.byteOffset, rr.byteLength);
        for (; or + Wr <= rr.length;) {
          let rr;
          1 === Wr ? rr = mr.getUint8(or) : 2 === Wr ? rr = mr.getUint16(or, !1) : 3 === Wr ? rr = (0, xr.xb)(mr, or, !1) : ((0, xr.K)(4 === Wr), rr = mr.getUint32(or, !1)), or += Wr, yield {
            offset: or,
            length: rr
          }, or += rr
        }
      },
      Br = rr => 31 & rr,
      Nr = rr => {
        const Wr = [],
          or = rr.length;
        for (let mr = 0; mr < or; mr++) mr + 2 < or && 0 === rr[mr] && 0 === rr[mr + 1] && 3 === rr[mr + 2] ? (Wr.push(0, 0), mr += 2) : Wr.push(rr[mr]);
        return new Uint8Array(Wr)
      },
      Ur = new Uint8Array([0, 0, 0, 1]),
      zr = rr => {
        const Wr = rr.reduce(((rr, Wr) => rr + Ur.byteLength + Wr.byteLength), 0),
          or = new Uint8Array(Wr);
        let mr = 0;
        for (const xr of rr) or.set(Ur, mr), mr += Ur.byteLength, or.set(xr, mr), mr += xr.byteLength;
        return or
      },
      Dr = (rr, Wr) => {
        const or = rr.reduce(((rr, or) => rr + Wr + or.byteLength), 0),
          mr = new Uint8Array(or);
        let Vr = 0;
        for (const Zr of rr) {
          const rr = new DataView(mr.buffer, mr.byteOffset, mr.byteLength);
          switch (Wr) {
            case 1:
              rr.setUint8(Vr, Zr.byteLength);
              break;
            case 2:
              rr.setUint16(Vr, Zr.byteLength, !1);
              break;
            case 3:
              (0, xr.fd)(rr, Vr, Zr.byteLength, !1);
              break;
            case 4:
              rr.setUint32(Vr, Zr.byteLength, !1)
          }
          Vr += Wr, mr.set(Zr, Vr), Vr += Zr.byteLength
        }
        return mr
      },
      pr = rr => {
        try {
          const Wr = [],
            or = [],
            mr = [];
          for (const xr of Sr(rr)) {
            const Vr = rr.subarray(xr.offset, xr.offset + xr.length),
              Zr = Br(Vr[0]);
            Zr === Rr.SPS ? Wr.push(Vr) : Zr === Rr.PPS ? or.push(Vr) : Zr === Rr.SPS_EXT && mr.push(Vr)
          }
          if (0 === Wr.length) return null;
          if (0 === or.length) return null;
          const Vr = Wr[0],
            Zr = Qr(Vr);
          (0, xr.K)(null !== Zr);
          const dr = 100 === Zr.profileIdc || 110 === Zr.profileIdc || 122 === Zr.profileIdc || 144 === Zr.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: Zr.profileIdc,
            profileCompatibility: Zr.constraintFlags,
            avcLevelIndication: Zr.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: Wr,
            pictureParameterSets: or,
            chromaFormat: dr ? Zr.chromaFormatIdc : null,
            bitDepthLumaMinus8: dr ? Zr.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: dr ? Zr.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: dr ? mr : null
          }
        } catch (Wr) {
          return Vr.b._error("Error building AVC Decoder Configuration Record:", Wr), null
        }
      },
      Kr = rr => {
        const Wr = [];
        Wr.push(rr.configurationVersion), Wr.push(rr.avcProfileIndication), Wr.push(rr.profileCompatibility), Wr.push(rr.avcLevelIndication), Wr.push(252 | 3 & rr.lengthSizeMinusOne), Wr.push(224 | 31 & rr.sequenceParameterSets.length);
        for (const or of rr.sequenceParameterSets) {
          const rr = or.byteLength;
          Wr.push(rr >> 8), Wr.push(255 & rr);
          for (let mr = 0; mr < rr; mr++) Wr.push(or[mr])
        }
        Wr.push(rr.pictureParameterSets.length);
        for (const or of rr.pictureParameterSets) {
          const rr = or.byteLength;
          Wr.push(rr >> 8), Wr.push(255 & rr);
          for (let mr = 0; mr < rr; mr++) Wr.push(or[mr])
        }
        if ((100 === rr.avcProfileIndication || 110 === rr.avcProfileIndication || 122 === rr.avcProfileIndication || 144 === rr.avcProfileIndication) && null !== rr.chromaFormat) {
          (0, xr.K)(null !== rr.bitDepthLumaMinus8), (0, xr.K)(null !== rr.bitDepthChromaMinus8), (0, xr.K)(null !== rr.sequenceParameterSetExt), Wr.push(252 | 3 & rr.chromaFormat), Wr.push(248 | 7 & rr.bitDepthLumaMinus8), Wr.push(248 | 7 & rr.bitDepthChromaMinus8), Wr.push(rr.sequenceParameterSetExt.length);
          for (const or of rr.sequenceParameterSetExt) {
            const rr = or.byteLength;
            Wr.push(rr >> 8), Wr.push(255 & rr);
            for (let mr = 0; mr < rr; mr++) Wr.push(or[mr])
          }
        }
        return new Uint8Array(Wr)
      },
      Lr = rr => {
        try {
          const Wr = (0, xr.td)(rr);
          let or = 0;
          const mr = Wr.getUint8(or++),
            Vr = Wr.getUint8(or++),
            Zr = Wr.getUint8(or++),
            dr = Wr.getUint8(or++),
            Rr = 3 & Wr.getUint8(or++),
            gr = 31 & Wr.getUint8(or++),
            Xr = [];
          for (let xr = 0; xr < gr; xr++) {
            const mr = Wr.getUint16(or, !1);
            or += 2, Xr.push(rr.subarray(or, or + mr)), or += mr
          }
          const nr = Wr.getUint8(or++),
            Sr = [];
          for (let xr = 0; xr < nr; xr++) {
            const mr = Wr.getUint16(or, !1);
            or += 2, Sr.push(rr.subarray(or, or + mr)), or += mr
          }
          const Er = {
            configurationVersion: mr,
            avcProfileIndication: Vr,
            profileCompatibility: Zr,
            avcLevelIndication: dr,
            lengthSizeMinusOne: Rr,
            sequenceParameterSets: Xr,
            pictureParameterSets: Sr,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === Vr || 110 === Vr || 122 === Vr || 144 === Vr) && or + 4 <= rr.length) {
            const mr = 3 & Wr.getUint8(or++),
              xr = 7 & Wr.getUint8(or++),
              Vr = 7 & Wr.getUint8(or++),
              Zr = Wr.getUint8(or++);
            Er.chromaFormat = mr, Er.bitDepthLumaMinus8 = xr, Er.bitDepthChromaMinus8 = Vr;
            const dr = [];
            for (let Rr = 0; Rr < Zr; Rr++) {
              const mr = Wr.getUint16(or, !1);
              or += 2, dr.push(rr.subarray(or, or + mr)), or += mr
            }
            Er.sequenceParameterSetExt = dr
          }
          return Er
        } catch (Wr) {
          return Vr.b._error("Error deserializing AVC Decoder Configuration Record:", Wr), null
        }
      },
      lr = {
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
      Qr = rr => {
        try {
          const Wr = Nr(rr),
            or = new Xr.c(Wr);
          or.skipBits(1), or.skipBits(2);
          if (7 !== or.readBits(5)) return null;
          const Vr = or.readAlignedByte(),
            Zr = or.readAlignedByte(),
            dr = or.readAlignedByte();
          (0, xr.Hc)(or);
          let Rr = 1,
            gr = 0,
            nr = 0,
            Sr = 0;
          if (100 === Vr || 110 === Vr || 122 === Vr || 244 === Vr || 44 === Vr || 83 === Vr || 86 === Vr || 118 === Vr || 128 === Vr) {
            Rr = (0, xr.Hc)(or), 3 === Rr && (Sr = or.readBits(1)), gr = (0, xr.Hc)(or), nr = (0, xr.Hc)(or), or.skipBits(1);
            if (or.readBits(1))
              for (let rr = 0; rr < (3 !== Rr ? 8 : 12); rr++) {
                if (or.readBits(1)) {
                  const Wr = rr < 6 ? 16 : 64;
                  let mr = 8,
                    Vr = 8;
                  for (let rr = 0; rr < Wr; rr++) {
                    if (0 !== Vr) {
                      Vr = (mr + (0, xr.Lc)(or) + 256) % 256
                    }
                    mr = 0 === Vr ? mr : Vr
                  }
                }
              }
          }(0, xr.Hc)(or);
          const Er = (0, xr.Hc)(or);
          if (0 === Er)(0, xr.Hc)(or);
          else if (1 === Er) {
            or.skipBits(1), (0, xr.Lc)(or), (0, xr.Lc)(or);
            const rr = (0, xr.Hc)(or);
            for (let Wr = 0; Wr < rr; Wr++)(0, xr.Lc)(or)
          }(0, xr.Hc)(or), or.skipBits(1);
          const Br = (0, xr.Hc)(or),
            Ur = (0, xr.Hc)(or),
            zr = 16 * (Br + 1),
            Dr = 16 * (Ur + 1);
          let pr = zr,
            Kr = Dr;
          const Lr = or.readBits(1);
          Lr || or.skipBits(1), or.skipBits(1);
          if (or.readBits(1)) {
            const rr = (0, xr.Hc)(or),
              Wr = (0, xr.Hc)(or),
              mr = (0, xr.Hc)(or),
              Vr = (0, xr.Hc)(or);
            let Zr, dr;
            if (0 === (0 === Sr ? Rr : 0)) Zr = 1, dr = 2 - Lr;
            else {
              Zr = 3 === Rr ? 1 : 2, dr = (1 === Rr ? 2 : 1) * (2 - Lr)
            }
            pr -= Zr * (rr + Wr), Kr -= dr * (mr + Vr)
          }
          let Qr = 2,
            ar = 2,
            Cr = 2,
            Ar = 0,
            fr = {
              num: 1,
              den: 1
            },
            wr = null,
            Or = null,
            kr = null,
            hr = null;
          const cr = or.pos;
          if (or.readBits(1)) {
            if (or.readBits(1)) {
              const rr = or.readBits(8);
              if (255 === rr) fr = {
                num: or.readBits(16),
                den: or.readBits(16)
              };
              else {
                const Wr = lr[rr];
                Wr && (fr = Wr)
              }
            }
            or.readBits(1) && or.skipBits(1);
            if (or.readBits(1)) {
              or.skipBits(3), Ar = or.readBits(1);
              or.readBits(1) && (Qr = or.readBits(8), ar = or.readBits(8), Cr = or.readBits(8))
            }
            or.readBits(1) && ((0, xr.Hc)(or), (0, xr.Hc)(or));
            or.readBits(1) && (or.skipBits(32), or.skipBits(32), or.skipBits(1));
            const rr = or.readBits(1);
            rr && Fr(or);
            const Wr = or.readBits(1);
            Wr && Fr(or), (rr || Wr) && or.skipBits(1), or.skipBits(1), kr = or.pos, hr = or.readBits(1), hr && (or.skipBits(1), (0, xr.Hc)(or), (0, xr.Hc)(or), (0, xr.Hc)(or), (0, xr.Hc)(or), wr = (0, xr.Hc)(or), Or = (0, xr.Hc)(or))
          }
          if (null === wr) {
            (0, xr.K)(null === Or);
            if (44 !== Vr && 86 !== Vr && 100 !== Vr && 110 !== Vr && 122 !== Vr && 244 !== Vr || !(16 & Zr)) {
              const rr = Br + 1,
                Wr = (2 - Lr) * (Ur + 1),
                or = mr.h.find((rr => rr.level >= dr)) ?? (0, xr.hc)(mr.h),
                Vr = Math.min(Math.floor(or.maxDpbMbs / (rr * Wr)), 16);
              wr = Vr, Or = Vr
            } else wr = 0, Or = 0
          }
          return (0, xr.K)(null !== Or), {
            emulationUnpreventedBytes: Wr,
            profileIdc: Vr,
            constraintFlags: Zr,
            levelIdc: dr,
            frameMbsOnlyFlag: Lr,
            chromaFormatIdc: Rr,
            bitDepthLumaMinus8: gr,
            bitDepthChromaMinus8: nr,
            codedWidth: zr,
            codedHeight: Dr,
            displayWidth: pr,
            displayHeight: Kr,
            pixelAspectRatio: fr,
            colourPrimaries: Qr,
            matrixCoefficients: Cr,
            transferCharacteristics: ar,
            fullRangeFlag: Ar,
            numReorderFrames: wr,
            maxDecFrameBuffering: Or,
            vuiParametersFlagBitOffset: cr,
            bitstreamRestrictionFlagBitOffset: kr,
            bitstreamRestrictionFlag: hr
          }
        } catch (Wr) {
          return Vr.b._error("Error parsing AVC SPS:", Wr), null
        }
      },
      Fr = rr => {
        const Wr = (0, xr.Hc)(rr);
        rr.skipBits(4), rr.skipBits(4);
        for (let or = 0; or <= Wr; or++)(0, xr.Hc)(rr), (0, xr.Hc)(rr), rr.skipBits(1);
        rr.skipBits(5), rr.skipBits(5), rr.skipBits(5), rr.skipBits(5)
      },
      ar = (rr, Wr) => {
        if (Wr.description) {
          const or = 3 & (0, xr.xd)(Wr.description)[21];
          return Er(rr, or + 1)
        }
        return Sr(rr)
      },
      Cr = rr => rr >> 1 & 63,
      Ar = rr => {
        try {
          const Wr = [],
            or = [],
            mr = [],
            Zr = [];
          for (const xr of Sr(rr)) {
            const Vr = rr.subarray(xr.offset, xr.offset + xr.length),
              dr = Cr(Vr[0]);
            dr === gr.VPS_NUT ? Wr.push(Vr) : dr === gr.SPS_NUT ? or.push(Vr) : dr === gr.PPS_NUT ? mr.push(Vr) : dr !== gr.PREFIX_SEI_NUT && dr !== gr.SUFFIX_SEI_NUT || Zr.push(Vr)
          }
          if (0 === or.length || 0 === mr.length) return null;
          const dr = (rr => {
            try {
              const Wr = new Xr.c(Nr(rr));
              Wr.skipBits(16), Wr.readBits(4);
              const or = Wr.readBits(3),
                mr = Wr.readBits(1),
                {
                  general_profile_space: Vr,
                  general_tier_flag: Zr,
                  general_profile_idc: dr,
                  general_profile_compatibility_flags: Rr,
                  general_constraint_indicator_flags: gr,
                  general_level_idc: nr
                } = fr(Wr, or);
              (0, xr.Hc)(Wr);
              const Sr = (0, xr.Hc)(Wr);
              let Er = 0;
              3 === Sr && (Er = Wr.readBits(1));
              const Br = (0, xr.Hc)(Wr),
                Ur = (0, xr.Hc)(Wr);
              let zr = Br,
                Dr = Ur;
              if (Wr.readBits(1)) {
                const rr = (0, xr.Hc)(Wr),
                  or = (0, xr.Hc)(Wr),
                  mr = (0, xr.Hc)(Wr),
                  Vr = (0, xr.Hc)(Wr);
                let Zr = 1,
                  dr = 1;
                const Rr = 0 === Er ? Sr : 0;
                1 === Rr ? (Zr = 2, dr = 2) : 2 === Rr && (Zr = 2, dr = 1), zr -= (rr + or) * Zr, Dr -= (mr + Vr) * dr
              }
              const pr = (0, xr.Hc)(Wr),
                Kr = (0, xr.Hc)(Wr);
              (0, xr.Hc)(Wr);
              const Lr = Wr.readBits(1);
              let lr = 0;
              for (let rr = Lr ? 0 : or; rr <= or; rr++)(0, xr.Hc)(Wr), lr = (0, xr.Hc)(Wr), (0, xr.Hc)(Wr);
              (0, xr.Hc)(Wr), (0, xr.Hc)(Wr), (0, xr.Hc)(Wr), (0, xr.Hc)(Wr), (0, xr.Hc)(Wr), (0, xr.Hc)(Wr), Wr.readBits(1) && Wr.readBits(1) && wr(Wr), Wr.skipBits(1), Wr.skipBits(1), Wr.readBits(1) && (Wr.skipBits(4), Wr.skipBits(4), (0, xr.Hc)(Wr), (0, xr.Hc)(Wr), Wr.skipBits(1));
              const Qr = (0, xr.Hc)(Wr);
              if (Or(Wr, Qr), Wr.readBits(1)) {
                const rr = (0, xr.Hc)(Wr);
                for (let or = 0; or < rr; or++)(0, xr.Hc)(Wr), Wr.skipBits(1)
              }
              Wr.skipBits(1), Wr.skipBits(1);
              let Fr = 2,
                ar = 2,
                Cr = 2,
                Ar = 0,
                kr = 0,
                cr = {
                  num: 1,
                  den: 1
                };
              if (Wr.readBits(1)) {
                const rr = hr(Wr, or);
                cr = rr.pixelAspectRatio, Fr = rr.colourPrimaries, ar = rr.transferCharacteristics, Cr = rr.matrixCoefficients, Ar = rr.fullRangeFlag, kr = rr.minSpatialSegmentationIdc
              }
              return {
                displayWidth: zr,
                displayHeight: Dr,
                pixelAspectRatio: cr,
                colourPrimaries: Fr,
                transferCharacteristics: ar,
                matrixCoefficients: Cr,
                fullRangeFlag: Ar,
                maxDecFrameBuffering: lr + 1,
                spsMaxSubLayersMinus1: or,
                spsTemporalIdNestingFlag: mr,
                generalProfileSpace: Vr,
                generalTierFlag: Zr,
                generalProfileIdc: dr,
                generalProfileCompatibilityFlags: Rr,
                generalConstraintIndicatorFlags: gr,
                generalLevelIdc: nr,
                chromaFormatIdc: Sr,
                bitDepthLumaMinus8: pr,
                bitDepthChromaMinus8: Kr,
                minSpatialSegmentationIdc: kr
              }
            } catch (Wr) {
              return Vr.b._error("Error parsing HEVC SPS:", Wr), null
            }
          })(or[0]);
          if (!dr) return null;
          let Rr = 0;
          if (mr.length > 0) {
            const rr = mr[0],
              Wr = new Xr.c(Nr(rr));
            Wr.skipBits(16), (0, xr.Hc)(Wr), (0, xr.Hc)(Wr), Wr.skipBits(1), Wr.skipBits(1), Wr.skipBits(3), Wr.skipBits(1), Wr.skipBits(1), (0, xr.Hc)(Wr), (0, xr.Hc)(Wr), (0, xr.Lc)(Wr), Wr.skipBits(1), Wr.skipBits(1), Wr.readBits(1) && (0, xr.Hc)(Wr), (0, xr.Lc)(Wr), (0, xr.Lc)(Wr), Wr.skipBits(1), Wr.skipBits(1), Wr.skipBits(1), Wr.skipBits(1);
            const or = Wr.readBits(1),
              Vr = Wr.readBits(1);
            Rr = or || Vr ? or && !Vr ? 2 : !or && Vr ? 3 : 0 : 0
          }
          const nr = [...Wr.length ? [{
            arrayCompleteness: 1,
            nalUnitType: gr.VPS_NUT,
            nalUnits: Wr
          }] : [], ...or.length ? [{
            arrayCompleteness: 1,
            nalUnitType: gr.SPS_NUT,
            nalUnits: or
          }] : [], ...mr.length ? [{
            arrayCompleteness: 1,
            nalUnitType: gr.PPS_NUT,
            nalUnits: mr
          }] : [], ...Zr.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Cr(Zr[0][0]),
            nalUnits: Zr
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: dr.generalProfileSpace,
            generalTierFlag: dr.generalTierFlag,
            generalProfileIdc: dr.generalProfileIdc,
            generalProfileCompatibilityFlags: dr.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: dr.generalConstraintIndicatorFlags,
            generalLevelIdc: dr.generalLevelIdc,
            minSpatialSegmentationIdc: dr.minSpatialSegmentationIdc,
            parallelismType: Rr,
            chromaFormatIdc: dr.chromaFormatIdc,
            bitDepthLumaMinus8: dr.bitDepthLumaMinus8,
            bitDepthChromaMinus8: dr.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: dr.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: dr.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: nr
          }
        } catch (Wr) {
          return Vr.b._error("Error building HEVC Decoder Configuration Record:", Wr), null
        }
      },
      fr = (rr, Wr) => {
        const or = rr.readBits(2),
          mr = rr.readBits(1),
          xr = rr.readBits(5);
        let Vr = 0;
        for (let Xr = 0; Xr < 32; Xr++) Vr = Vr << 1 | rr.readBits(1);
        const Zr = new Uint8Array(6);
        for (let Xr = 0; Xr < 6; Xr++) Zr[Xr] = rr.readBits(8);
        const dr = rr.readBits(8),
          Rr = [],
          gr = [];
        for (let Xr = 0; Xr < Wr; Xr++) Rr.push(rr.readBits(1)), gr.push(rr.readBits(1));
        if (Wr > 0)
          for (let Xr = Wr; Xr < 8; Xr++) rr.skipBits(2);
        for (let Xr = 0; Xr < Wr; Xr++) Rr[Xr] && rr.skipBits(88), gr[Xr] && rr.skipBits(8);
        return {
          general_profile_space: or,
          general_tier_flag: mr,
          general_profile_idc: xr,
          general_profile_compatibility_flags: Vr,
          general_constraint_indicator_flags: Zr,
          general_level_idc: dr
        }
      },
      wr = rr => {
        for (let Wr = 0; Wr < 4; Wr++)
          for (let or = 0; or < (3 === Wr ? 2 : 6); or++) {
            if (rr.readBits(1)) {
              const or = Math.min(64, 1 << 4 + (Wr << 1));
              Wr > 1 && (0, xr.Lc)(rr);
              for (let Wr = 0; Wr < or; Wr++)(0, xr.Lc)(rr)
            } else(0, xr.Hc)(rr)
          }
      },
      Or = (rr, Wr) => {
        const or = [];
        for (let mr = 0; mr < Wr; mr++) or[mr] = kr(rr, mr, Wr, or)
      },
      kr = (rr, Wr, or, mr) => {
        let Vr = 0,
          Zr = 0,
          dr = 0;
        if (0 !== Wr && (Zr = rr.readBits(1)), Zr) {
          if (Wr === or) {
            dr = Wr - ((0, xr.Hc)(rr) + 1)
          } else dr = Wr - 1;
          rr.readBits(1), (0, xr.Hc)(rr);
          const Zr = mr[dr] ?? 0;
          for (let Wr = 0; Wr <= Zr; Wr++) {
            rr.readBits(1) || rr.readBits(1)
          }
          Vr = mr[dr]
        } else {
          const Wr = (0, xr.Hc)(rr),
            or = (0, xr.Hc)(rr);
          for (let mr = 0; mr < Wr; mr++)(0, xr.Hc)(rr), rr.readBits(1);
          for (let mr = 0; mr < or; mr++)(0, xr.Hc)(rr), rr.readBits(1);
          Vr = Wr + or
        }
        return Vr
      },
      hr = (rr, Wr) => {
        let or = 2,
          mr = 2,
          Vr = 2,
          Zr = 0,
          dr = 0,
          Rr = {
            num: 1,
            den: 1
          };
        if (rr.readBits(1)) {
          const Wr = rr.readBits(8);
          if (255 === Wr) Rr = {
            num: rr.readBits(16),
            den: rr.readBits(16)
          };
          else {
            const rr = lr[Wr];
            rr && (Rr = rr)
          }
        }
        return rr.readBits(1) && rr.readBits(1), rr.readBits(1) && (rr.readBits(3), Zr = rr.readBits(1), rr.readBits(1) && (or = rr.readBits(8), mr = rr.readBits(8), Vr = rr.readBits(8))), rr.readBits(1) && ((0, xr.Hc)(rr), (0, xr.Hc)(rr)), rr.readBits(1), rr.readBits(1), rr.readBits(1), rr.readBits(1) && ((0, xr.Hc)(rr), (0, xr.Hc)(rr), (0, xr.Hc)(rr), (0, xr.Hc)(rr)), rr.readBits(1) && (rr.readBits(32), rr.readBits(32), rr.readBits(1) && (0, xr.Hc)(rr), rr.readBits(1) && cr(rr, !0, Wr)), rr.readBits(1) && (rr.readBits(1), rr.readBits(1), rr.readBits(1), dr = (0, xr.Hc)(rr), (0, xr.Hc)(rr), (0, xr.Hc)(rr), (0, xr.Hc)(rr), (0, xr.Hc)(rr)), {
          pixelAspectRatio: Rr,
          colourPrimaries: or,
          transferCharacteristics: mr,
          matrixCoefficients: Vr,
          fullRangeFlag: Zr,
          minSpatialSegmentationIdc: dr
        }
      },
      cr = (rr, Wr, or) => {
        let mr = !1,
          Vr = !1,
          Zr = !1;
        Wr && (mr = 1 === rr.readBits(1), Vr = 1 === rr.readBits(1), (mr || Vr) && (Zr = 1 === rr.readBits(1), Zr && (rr.readBits(8), rr.readBits(5), rr.readBits(1), rr.readBits(5)), rr.readBits(4), rr.readBits(4), Zr && rr.readBits(4), rr.readBits(5), rr.readBits(5), rr.readBits(5)));
        for (let dr = 0; dr <= or; dr++) {
          let Wr = !0;
          1 === rr.readBits(1) || (Wr = 1 === rr.readBits(1));
          let or = !1;
          Wr ? (0, xr.Hc)(rr) : or = 1 === rr.readBits(1);
          let dr = 1;
          if (!or) {
            dr = (0, xr.Hc)(rr) + 1
          }
          mr && br(rr, dr, Zr), Vr && br(rr, dr, Zr)
        }
      },
      br = (rr, Wr, or) => {
        for (let mr = 0; mr < Wr; mr++)(0, xr.Hc)(rr), (0, xr.Hc)(rr), or && ((0, xr.Hc)(rr), (0, xr.Hc)(rr)), rr.readBits(1)
      },
      Gr = rr => {
        const Wr = [];
        Wr.push(rr.configurationVersion), Wr.push((3 & rr.generalProfileSpace) << 6 | (1 & rr.generalTierFlag) << 5 | 31 & rr.generalProfileIdc), Wr.push(rr.generalProfileCompatibilityFlags >>> 24 & 255), Wr.push(rr.generalProfileCompatibilityFlags >>> 16 & 255), Wr.push(rr.generalProfileCompatibilityFlags >>> 8 & 255), Wr.push(255 & rr.generalProfileCompatibilityFlags), Wr.push(...rr.generalConstraintIndicatorFlags), Wr.push(255 & rr.generalLevelIdc), Wr.push(240 | rr.minSpatialSegmentationIdc >> 8 & 15), Wr.push(255 & rr.minSpatialSegmentationIdc), Wr.push(252 | 3 & rr.parallelismType), Wr.push(252 | 3 & rr.chromaFormatIdc), Wr.push(248 | 7 & rr.bitDepthLumaMinus8), Wr.push(248 | 7 & rr.bitDepthChromaMinus8), Wr.push(rr.avgFrameRate >> 8 & 255), Wr.push(255 & rr.avgFrameRate), Wr.push((3 & rr.constantFrameRate) << 6 | (7 & rr.numTemporalLayers) << 3 | (1 & rr.temporalIdNested) << 2 | 3 & rr.lengthSizeMinusOne), Wr.push(255 & rr.arrays.length);
        for (const or of rr.arrays) {
          Wr.push((1 & or.arrayCompleteness) << 7 | 63 & or.nalUnitType), Wr.push(or.nalUnits.length >> 8 & 255), Wr.push(255 & or.nalUnits.length);
          for (const rr of or.nalUnits) {
            Wr.push(rr.length >> 8 & 255), Wr.push(255 & rr.length);
            for (let or = 0; or < rr.length; or++) Wr.push(rr[or])
          }
        }
        return new Uint8Array(Wr)
      },
      tr = rr => {
        try {
          const Wr = (0, xr.td)(rr);
          let or = 0;
          const mr = Wr.getUint8(or++),
            Vr = Wr.getUint8(or++),
            Zr = Vr >> 6 & 3,
            dr = Vr >> 5 & 1,
            Rr = 31 & Vr,
            gr = Wr.getUint32(or, !1);
          or += 4;
          const Xr = rr.subarray(or, or + 6);
          or += 6;
          const nr = Wr.getUint8(or++),
            Sr = (15 & Wr.getUint8(or++)) << 8 | Wr.getUint8(or++),
            Er = 3 & Wr.getUint8(or++),
            Br = 3 & Wr.getUint8(or++),
            Nr = 7 & Wr.getUint8(or++),
            Ur = 7 & Wr.getUint8(or++),
            zr = Wr.getUint16(or, !1);
          or += 2;
          const Dr = Wr.getUint8(or++),
            pr = Dr >> 6 & 3,
            Kr = Dr >> 3 & 7,
            Lr = Dr >> 2 & 1,
            lr = 3 & Dr,
            Qr = Wr.getUint8(or++),
            Fr = [];
          for (let xr = 0; xr < Qr; xr++) {
            const mr = Wr.getUint8(or++),
              xr = mr >> 7 & 1,
              Vr = 63 & mr,
              Zr = Wr.getUint16(or, !1);
            or += 2;
            const dr = [];
            for (let Rr = 0; Rr < Zr; Rr++) {
              const mr = Wr.getUint16(or, !1);
              or += 2, dr.push(rr.subarray(or, or + mr)), or += mr
            }
            Fr.push({
              arrayCompleteness: xr,
              nalUnitType: Vr,
              nalUnits: dr
            })
          }
          return {
            configurationVersion: mr,
            generalProfileSpace: Zr,
            generalTierFlag: dr,
            generalProfileIdc: Rr,
            generalProfileCompatibilityFlags: gr,
            generalConstraintIndicatorFlags: Xr,
            generalLevelIdc: nr,
            minSpatialSegmentationIdc: Sr,
            parallelismType: Er,
            chromaFormatIdc: Br,
            bitDepthLumaMinus8: Nr,
            bitDepthChromaMinus8: Ur,
            avgFrameRate: zr,
            constantFrameRate: pr,
            numTemporalLayers: Kr,
            temporalIdNested: Lr,
            lengthSizeMinusOne: lr,
            arrays: Fr
          }
        } catch (Wr) {
          return Vr.b._error("Error deserializing HEVC Decoder Configuration Record:", Wr), null
        }
      };
    var er;
    ! function(rr) {
      rr[rr.audAllowed = 0] = "audAllowed", rr[rr.beforeFirstVcl = 1] = "beforeFirstVcl", rr[rr.afterFirstVcl = 2] = "afterFirstVcl", rr[rr.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", rr[rr.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(er || (er = {}));
    const Ir = {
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
      vr = rr => {
        const Wr = new Xr.c(rr);
        if (2 !== Wr.readBits(2)) return null;
        const or = Wr.readBits(1),
          Vr = (Wr.readBits(1) << 1) + or;
        3 === Vr && Wr.skipBits(1);
        if (1 === Wr.readBits(1)) return null;
        if (0 !== Wr.readBits(1)) return null;
        Wr.skipBits(2);
        if (4817730 !== Wr.readBits(24)) return null;
        let Zr = 8;
        if (Vr >= 2) {
          Zr = Wr.readBits(1) ? 12 : 10
        }
        const dr = Wr.readBits(3);
        let Rr = 0,
          gr = 0;
        if (7 !== dr) {
          if (gr = Wr.readBits(1), 1 === Vr || 3 === Vr) {
            const rr = Wr.readBits(1),
              or = Wr.readBits(1);
            Rr = rr || or ? rr && !or ? 2 : 1 : 3, Wr.skipBits(1)
          } else Rr = 1
        } else Rr = 3, gr = 1;
        const nr = (Wr.readBits(16) + 1) * (Wr.readBits(16) + 1);
        let Sr = (0, xr.hc)(mr.t).level;
        for (const xr of mr.t)
          if (nr <= xr.maxPictureSize) {
            Sr = xr.level;
            break
          } const Er = Ir[dr];
        return {
          profile: Vr,
          level: Sr,
          bitDepth: Zr,
          chromaSubsampling: Rr,
          videoFullRangeFlag: gr,
          colourPrimaries: Er?.colourPrimaries ?? 2,
          transferCharacteristics: Er?.transferCharacteristics ?? 2,
          matrixCoefficients: Er?.matrixCoefficients ?? 2
        }
      },
      Mr = function*(rr) {
        const Wr = new Xr.c(rr),
          or = () => {
            let rr = 0;
            for (let or = 0; or < 8; or++) {
              const mr = Wr.readAlignedByte();
              if (rr += (127 & mr) * 2 ** (7 * or), !(128 & mr)) break;
              if (7 === or && 128 & mr) return null
            }
            return rr > 2 ** 32 - 1 ? null : rr
          };
        for (; Wr.getBitsLeft() >= 8;) {
          Wr.skipBits(1);
          const mr = Wr.readBits(4),
            Vr = Wr.readBits(1),
            Zr = Wr.readBits(1);
          let dr;
          if (Wr.skipBits(1), Vr && Wr.skipBits(8), Zr) {
            const rr = or();
            if (null === rr) return;
            dr = rr
          } else dr = Math.floor(Wr.getBitsLeft() / 8);
          (0, xr.K)(Wr.pos % 8 === 0), yield {
            type: mr,
            data: rr.subarray(Wr.pos / 8, Wr.pos / 8 + dr)
          }, Wr.skipBits(8 * dr)
        }
      },
      Jr = rr => {
        for (const {
            type: Wr,
            data: or
          }
          of Mr(rr)) {
          if (1 !== Wr) continue;
          const rr = new Xr.c(or),
            mr = rr.readBits(3),
            xr = (rr.readBits(1), rr.readBits(1));
          let Vr = 0,
            Zr = 0,
            dr = 0;
          if (xr) Vr = rr.readBits(5);
          else {
            let Wr = 0;
            if (rr.readBits(1)) {
              rr.skipBits(32), rr.skipBits(32);
              if (rr.readBits(1)) {
                let Wr = 0;
                for (; Wr < 32 && !rr.readBits(1);) Wr++;
                Wr < 32 && rr.skipBits(Wr)
              }
              Wr = rr.readBits(1), Wr && (dr = rr.readBits(5), rr.skipBits(32), rr.skipBits(5), rr.skipBits(5))
            }
            const or = rr.readBits(1),
              mr = rr.readBits(5);
            for (let xr = 0; xr <= mr; xr++) {
              rr.skipBits(12);
              const mr = rr.readBits(5);
              if (0 === xr && (Vr = mr), mr > 7) {
                const Wr = rr.readBits(1);
                0 === xr && (Zr = Wr)
              }
              if (Wr) {
                if (rr.readBits(1)) {
                  const Wr = dr + 1;
                  rr.skipBits(Wr), rr.skipBits(Wr), rr.skipBits(1)
                }
              }
              if (or) {
                rr.readBits(1) && rr.skipBits(4)
              }
            }
          }
          const Rr = rr.readBits(4),
            gr = rr.readBits(4),
            nr = Rr + 1;
          rr.skipBits(nr);
          const Sr = gr + 1;
          rr.skipBits(Sr);
          let Er = 0;
          if (Er = xr ? 0 : rr.readBits(1), Er && (rr.skipBits(4), rr.skipBits(3)), rr.skipBits(1), rr.skipBits(1), rr.skipBits(1), !xr) {
            rr.skipBits(1), rr.skipBits(1), rr.skipBits(1), rr.skipBits(1);
            const Wr = rr.readBits(1);
            Wr && (rr.skipBits(1), rr.skipBits(1));
            let or = 0;
            if (or = rr.readBits(1) ? 2 : rr.readBits(1), or > 0) {
              rr.readBits(1) || rr.skipBits(1)
            }
            Wr && rr.skipBits(3)
          }
          rr.skipBits(1), rr.skipBits(1), rr.skipBits(1);
          const Br = rr.readBits(1);
          let Nr = 8;
          if (2 === mr && Br) {
            Nr = rr.readBits(1) ? 12 : 10
          } else mr <= 2 && (Nr = Br ? 10 : 8);
          let Ur = 0;
          1 !== mr && (Ur = rr.readBits(1));
          let zr = 2,
            Dr = 2,
            pr = 2;
          rr.readBits(1) && (zr = rr.readBits(8), Dr = rr.readBits(8), pr = rr.readBits(8));
          let Kr = 0,
            Lr = 1,
            lr = 1,
            Qr = 0;
          return Ur ? Kr = rr.readBits(1) : 1 === zr && 13 === Dr && 0 === pr ? (Kr = 1, Lr = 0, lr = 0) : (Kr = rr.readBits(1), 0 === mr ? (Lr = 1, lr = 1) : 1 === mr ? (Lr = 0, lr = 0) : 12 === Nr ? (Lr = rr.readBits(1), lr = Lr ? rr.readBits(1) : 0) : (Lr = 1, lr = 0), Lr && lr && (Qr = rr.readBits(2))), {
            profile: mr,
            level: Vr,
            tier: Zr,
            bitDepth: Nr,
            monochrome: Ur,
            chromaSubsamplingX: Lr,
            chromaSubsamplingY: lr,
            chromaSamplePosition: Qr,
            videoFullRangeFlag: Kr,
            colourPrimaries: zr,
            transferCharacteristics: Dr,
            matrixCoefficients: pr
          }
        }
        return null
      },
      qr = rr => 2 !== rr.colourPrimaries || 2 !== rr.transferCharacteristics || 2 !== rr.matrixCoefficients,
      Hr = rr => {
        const Wr = (0, xr.td)(rr),
          or = Wr.getUint8(9),
          mr = Wr.getUint16(10, !0),
          Vr = Wr.getUint32(12, !0),
          Zr = Wr.getInt16(16, !0),
          dr = Wr.getUint8(18);
        let Rr = null;
        return dr && (Rr = rr.subarray(19, 21 + or)), {
          outputChannelCount: or,
          preSkip: mr,
          inputSampleRate: Vr,
          outputGain: Zr,
          channelMappingFamily: dr,
          channelMappingTable: Rr
        }
      },
      ur = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      Tr = rr => {
        const Wr = rr[0] >> 3,
          or = 3 & rr[0];
        let mr;
        return mr = 0 === or ? 1 : 1 === or || 2 === or ? 2 : 63 & rr[1], {
          durationInSamples: ur[Wr] * mr
        }
      },
      Yr = rr => {
        if (rr.length < 7) throw new Error("Setup header is too short.");
        if (5 !== rr[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...rr.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const Wr = rr.length,
          or = new Uint8Array(Wr);
        for (let Xr = 0; Xr < Wr; Xr++) or[Xr] = rr[Wr - 1 - Xr];
        const mr = new Xr.c(or);
        let xr = 0;
        for (; mr.getBitsLeft() > 97;)
          if (1 === mr.readBits(1)) {
            xr = mr.pos;
            break
          } if (0 === xr) throw new Error("Invalid Setup header: framing bit not found.");
        let Vr = 0,
          Zr = !1,
          dr = 0;
        for (; mr.getBitsLeft() >= 97;) {
          const rr = mr.pos,
            Wr = mr.readBits(8),
            or = mr.readBits(16),
            xr = mr.readBits(16);
          if (Wr > 63 || 0 !== or || 0 !== xr) {
            mr.pos = rr;
            break
          }
          if (mr.skipBits(1), Vr++, Vr > 64) break;
          mr.clone().readBits(6) + 1 === Vr && (Zr = !0, dr = Vr)
        }
        if (!Zr) throw new Error("Invalid Setup header: mode header not found.");
        if (dr > 63) throw new Error(`Unsupported mode count: ${dr}.`);
        const Rr = dr;
        mr.pos = 0, mr.skipBits(xr);
        const gr = Array(Rr).fill(0);
        for (let Xr = Rr - 1; Xr >= 0; Xr--) mr.skipBits(40), gr[Xr] = mr.readBits(1);
        return {
          modeBlockflags: gr
        }
      },
      sr = (rr, Wr, or) => {
        switch (rr) {
          case "avc":
            for (const rr of ((rr, Wr) => {
                if (Wr.description) {
                  const or = 3 & (0, xr.xd)(Wr.description)[4];
                  return Er(rr, or + 1)
                }
                return Sr(rr)
              })(or, Wr)) {
              const Wr = or[rr.offset],
                mr = Br(Wr);
              if (mr >= Rr.NON_IDR_SLICE && mr <= Rr.SLICE_DPC) return "delta";
              if (mr === Rr.IDR) return "key";
              if (mr === Rr.SEI && !(0, xr.Eb)()) {
                const Wr = or.subarray(rr.offset, rr.offset + rr.length),
                  mr = Nr(Wr);
                let Vr = 1;
                do {
                  let rr = 0;
                  for (;;) {
                    const Wr = mr[Vr++];
                    if (void 0 === Wr) break;
                    if (rr += Wr, Wr < 255) break
                  }
                  let Wr = 0;
                  for (;;) {
                    const rr = mr[Vr++];
                    if (void 0 === rr) break;
                    if (Wr += rr, rr < 255) break
                  }
                  if (rr === 6) {
                    const rr = new Xr.c(mr);
                    rr.pos = 8 * Vr;
                    const Wr = (0, xr.Hc)(rr),
                      or = rr.readBits(1);
                    if (0 === Wr && 1 === or) return "key"
                  }
                  Vr += Wr
                } while (Vr < mr.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const rr of ar(or, Wr)) {
              const Wr = Cr(or[rr.offset]);
              if (Wr < gr.BLA_W_LP) return "delta";
              if (Wr <= gr.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & or[0]) ? "key" : "delta";
          case "vp9": {
            const rr = new Xr.c(or);
            if (2 !== rr.readBits(2)) return null;
            const Wr = rr.readBits(1);
            3 === (rr.readBits(1) << 1) + Wr && rr.skipBits(1);
            if (rr.readBits(1)) return null;
            return 0 === rr.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let rr = !1;
            for (const {
                type: Wr,
                data: mr
              }
              of Mr(or))
              if (1 === Wr) {
                const Wr = new Xr.c(mr);
                Wr.skipBits(4), rr = !!Wr.readBits(1)
              } else if (3 === Wr || 6 === Wr || 7 === Wr) {
              if (rr) return "key";
              const Wr = new Xr.c(mr);
              if (Wr.readBits(1)) return null;
              return 0 === Wr.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, xr.I)(rr), (0, xr.K)(!1)
        }
      };
    var yr;
    ! function(rr) {
      rr[rr.STREAMINFO = 0] = "STREAMINFO", rr[rr.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", rr[rr.PICTURE = 6] = "PICTURE"
    }(yr || (yr = {}));
    const ir = (rr, Wr, or) => {
        const mr = [rr],
          Vr = xr.od.encode(nr.d);
        let Zr = new Uint8Array(4 + Vr.length),
          dr = new DataView(Zr.buffer);
        dr.setUint32(0, Vr.length, !0), Zr.set(Vr, 4), mr.push(Zr);
        const Rr = [],
          gr = (rr, Wr) => {
            const or = `${rr}=${Wr}`,
              Vr = xr.od.encode(or);
            Zr = new Uint8Array(4 + Vr.length), dr = new DataView(Zr.buffer), dr.setUint32(0, Vr.length, !0), Zr.set(Vr, 4), mr.push(Zr), Rr.push(rr)
          };
        for (const {
            key: nr,
            value: Nr
          }
          of(0, xr.ec)(Wr)) switch (nr) {
          case "title":
            gr("TITLE", Nr);
            break;
          case "description":
            gr("DESCRIPTION", Nr);
            break;
          case "artist":
            gr("ARTIST", Nr);
            break;
          case "album":
            gr("ALBUM", Nr);
            break;
          case "albumArtist":
            gr("ALBUMARTIST", Nr);
            break;
          case "genre":
            gr("GENRE", Nr);
            break;
          case "date":
            gr("DATE", Nr.toISOString().slice(0, 10));
            break;
          case "comment":
            gr("COMMENT", Nr);
            break;
          case "lyrics":
            gr("LYRICS", Nr);
            break;
          case "trackNumber":
            gr("TRACKNUMBER", Nr.toString());
            break;
          case "tracksTotal":
            gr("TRACKTOTAL", Nr.toString());
            break;
          case "discNumber":
            gr("DISCNUMBER", Nr.toString());
            break;
          case "discsTotal":
            gr("DISCTOTAL", Nr.toString());
            break;
          case "beatsPerMinute":
            gr("BPM", Nr.toString());
            break;
          case "images":
            if (!or) break;
            for (const rr of Nr) {
              const Wr = "coverFront" === rr.kind ? 3 : "coverBack" === rr.kind ? 4 : 0,
                or = new Uint8Array(rr.mimeType.length);
              for (let xr = 0; xr < rr.mimeType.length; xr++) or[xr] = rr.mimeType.charCodeAt(xr);
              const mr = xr.od.encode(rr.description ?? ""),
                Vr = new Uint8Array(8 + or.length + 4 + mr.length + 16 + 4 + rr.data.length),
                Zr = (0, xr.td)(Vr);
              Zr.setUint32(0, Wr, !1), Zr.setUint32(4, or.length, !1), Vr.set(or, 8), Zr.setUint32(8 + or.length, mr.length, !1), Vr.set(mr, 12 + or.length), Zr.setUint32(28 + or.length + mr.length, rr.data.length, !1), Vr.set(rr.data, 32 + or.length + mr.length);
              gr("METADATA_BLOCK_PICTURE", (0, xr.Q)(Vr))
            }
            break;
          case "raw":
            break;
          default:
            (0, xr.I)(nr)
        }
        if (Wr.raw)
          for (const xr in Wr.raw) {
            const rr = Wr.raw[xr] ?? Wr.raw[xr.toLowerCase()];
            if ("vendor" !== xr && null != rr && !Rr.includes(xr))
              if ("string" === typeof rr) gr(xr, rr);
              else if (Array.isArray(rr)) {
              if (rr.every((rr => "string" === typeof rr)))
                for (const Wr of rr) gr(xr, Wr)
            }
          }
        const Xr = new Uint8Array(4);
        (0, xr.td)(Xr).setUint32(0, Rr.length, !0), mr.splice(2, 0, Xr);
        const Sr = mr.reduce(((rr, Wr) => rr + Wr.length), 0),
          Er = new Uint8Array(Sr);
        let Br = 0;
        for (const xr of mr) Er.set(xr, Br), Br += xr.length;
        return Er
      },
      Pr = rr => {
        if (rr.length < 7) return null;
        if (11 !== rr[0] || 119 !== rr[1]) return null;
        const Wr = new Xr.c(rr);
        Wr.skipBits(16), Wr.skipBits(16);
        const or = Wr.readBits(2);
        if (3 === or) return null;
        const mr = Wr.readBits(6),
          xr = Wr.readBits(5);
        if (xr > 8) return null;
        const Vr = Wr.readBits(3),
          Zr = Wr.readBits(3);
        0 !== (1 & Zr) && 1 !== Zr && Wr.skipBits(2), 0 !== (4 & Zr) && Wr.skipBits(2), 2 === Zr && Wr.skipBits(2);
        return {
          fscod: or,
          bsid: xr,
          bsmod: Vr,
          acmod: Zr,
          lfeon: Wr.readBits(1),
          bitRateCode: Math.floor(mr / 2)
        }
      },
      jr = new Uint8Array([5, 4, 65, 67, 45, 51]),
      rW = new Uint8Array([5, 4, 69, 65, 67, 51]),
      WW = [1, 2, 3, 6],
      oW = rr => {
        if (rr.length < 6) return null;
        if (11 !== rr[0] || 119 !== rr[1]) return null;
        const Wr = new Xr.c(rr);
        Wr.skipBits(16);
        const or = Wr.readBits(2);
        if (Wr.skipBits(3), 0 !== or && 2 !== or) return null;
        const mr = Wr.readBits(11),
          xr = Wr.readBits(2);
        let Vr, Rr = 0;
        3 === xr ? (Rr = Wr.readBits(2), Vr = 3) : Vr = Wr.readBits(2);
        const gr = Wr.readBits(3),
          nr = Wr.readBits(1),
          Sr = Wr.readBits(5);
        if (Sr < 11 || Sr > 16) return null;
        const Er = WW[Vr];
        let Br;
        Br = xr < 3 ? Zr[xr] / 1e3 : dr[Rr] / 1e3;
        return {
          dataRate: Math.round((mr + 1) * Br / (16 * Er)),
          substreams: [{
            fscod: xr,
            fscod2: Rr,
            bsid: Sr,
            bsmod: 0,
            acmod: gr,
            lfeon: nr,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      mW = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      xW = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      VW = [16, 16, 20, 20, 0, 24, 24, 0],
      ZW = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      dW = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      RW = [32e3, 44100, 48e3, 0],
      gW = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      XW = [512, 1024, 2048, 4096],
      nW = rr => {
        const Wr = SW(rr),
          or = (0, xr.td)(rr);
        let mr = Wr ? 4 * Math.ceil(Wr.frameSize / 4) : 0,
          Vr = null;
        for (; mr + 4 <= rr.length && 1683496997 === or.getUint32(mr);) {
          const Wr = EW(rr.subarray(mr));
          if (!Wr) break;
          Vr ??= Wr, mr += Wr.frameSize
        }
        if (Wr) return {
          frameSize: Vr ? mr : Wr.frameSize,
          sampleRate: Wr.sampleRate,
          numberOfChannels: Wr.numberOfChannels,
          sampleCount: Wr.sampleCount,
          channelLayout: Wr.channelLayout,
          pcmResolution: Wr.pcmResolution,
          bitRate: Wr.bitRate,
          core: Wr,
          hasExtensions: null !== Vr
        };
        if (!Vr?.asset) return null;
        const {
          asset: Zr
        } = Vr;
        return {
          frameSize: mr,
          sampleRate: Zr.sampleRate,
          numberOfChannels: Zr.numberOfChannels,
          sampleCount: Zr.sampleCount,
          channelLayout: Zr.channelLayout,
          pcmResolution: Zr.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      SW = rr => {
        if (rr.length < 18) return null;
        if (127 !== rr[0] || 254 !== rr[1] || 128 !== rr[2] || 1 !== rr[3]) return null;
        const Wr = new Xr.c(rr);
        if (Wr.skipBits(32), Wr.skipBits(1), 31 !== Wr.readBits(5)) return null;
        const or = Wr.readBits(1),
          mr = Wr.readBits(7) + 1;
        if (mr % 8 !== 0) return null;
        const xr = Wr.readBits(14) + 1;
        if (xr < 96) return null;
        const Vr = Wr.readBits(6);
        if (Vr >= ZW.length) return null;
        const Zr = mW[Wr.readBits(4)];
        if (0 === Zr) return null;
        const dr = xW[Wr.readBits(5)];
        if (0 !== Wr.readBits(1)) return null;
        Wr.skipBits(4), Wr.skipBits(5);
        const Rr = Wr.readBits(2);
        if (3 === Rr) return null;
        Wr.skipBits(1), or && Wr.skipBits(16), Wr.skipBits(7);
        const gr = VW[Wr.readBits(3)];
        if (0 === gr) return null;
        const nr = 0 !== Rr;
        return {
          frameSize: xr,
          sampleRate: Zr,
          numberOfChannels: ZW[Vr] + (nr ? 1 : 0),
          sampleCount: 32 * mr,
          channelLayout: dW[Vr] | (nr ? 8 : 0),
          amode: Vr,
          lfePresent: nr,
          bitRate: dr,
          pcmResolution: gr
        }
      },
      EW = rr => {
        if (rr.length < 10) return null;
        if (100 !== rr[0] || 88 !== rr[1] || 32 !== rr[2] || 37 !== rr[3]) return null;
        const Wr = new Xr.c(rr);
        Wr.skipBits(32), Wr.skipBits(8);
        const or = Wr.readBits(2),
          mr = Wr.readBits(1),
          Vr = 8 + 4 * mr,
          Zr = 16 + 4 * mr;
        Wr.skipBits(Vr);
        const dr = Wr.readBits(Zr) + 1,
          Rr = {
            frameSize: dr,
            asset: null
          };
        if (!Wr.readBits(1)) return Rr;
        const gr = RW[Wr.readBits(2)],
          nr = 512 * (Wr.readBits(3) + 1);
        Wr.readBits(1) && Wr.skipBits(36);
        const Sr = Wr.readBits(3) + 1,
          Er = Wr.readBits(3) + 1,
          Br = [];
        for (let xr = 0; xr < Sr; xr++) Br.push(Wr.readBits(or + 1));
        for (const Xr of Br) Wr.skipBits(8 * (0, xr.Bc)(Xr));
        if (Wr.readBits(1)) {
          Wr.skipBits(2);
          const rr = Wr.readBits(2) + 1 << 2,
            or = Wr.readBits(2) + 1;
          Wr.skipBits(or * rr)
        }
        for (let xr = 0; xr < Er; xr++) Wr.skipBits(Zr);
        Wr.skipBits(9), Wr.skipBits(3), Wr.readBits(1) && Wr.skipBits(4), Wr.readBits(1) && Wr.skipBits(24), Wr.readBits(1) && Wr.skipBits(8 * (Wr.readBits(10) + 1));
        const Nr = Wr.readBits(5) + 1,
          Ur = gW[Wr.readBits(4)],
          zr = Wr.readBits(8) + 1;
        let Dr = 0;
        if (Wr.readBits(1) && (zr > 2 && Wr.skipBits(1), zr > 6 && Wr.skipBits(1), Wr.readBits(1))) {
          const rr = Wr.readBits(2) + 1 << 2;
          Dr = Wr.readBits(rr)
        }
        return 0 === gr || Wr.getBitsLeft() < 0 ? Rr : {
          frameSize: dr,
          asset: {
            sampleRate: Ur,
            numberOfChannels: zr,
            sampleCount: Math.round(nr * Ur / gr),
            channelLayout: Dr,
            pcmResolution: Nr
          }
        }
      },
      BW = rr => {
        const Wr = new Uint8Array(20),
          or = (0, xr.td)(Wr);
        or.setUint32(0, rr.sampleRate), or.setUint32(4, rr.bitRate), or.setUint32(8, rr.bitRate), Wr[12] = rr.pcmResolution;
        const mr = rr.core && !rr.hasExtensions ? 1 : 0,
          Vr = new Xr.c(Wr);
        return Vr.seekToByte(13), Vr.writeBits(2, Math.max(XW.indexOf(rr.sampleCount), 0)), Vr.writeBits(5, mr), Vr.writeBits(1, rr.core?.lfePresent ? 1 : 0), Vr.writeBits(6, rr.core?.amode ?? 0), Vr.writeBits(14, rr.core ? rr.core.frameSize - 1 : 0), Vr.writeBits(1, 0), Vr.writeBits(3, 0), Vr.writeBits(16, rr.channelLayout), Vr.writeBits(1, 0), Vr.writeBits(1, 0), Vr.writeBits(1, 0), Vr.writeBits(5, 0), Wr
      }
  },
  41020: (rr, Wr, or) => {
    or.d(Wr, {
      B: () => lr,
      D: () => Lr,
      E: () => Kr,
      F: () => wr,
      I: () => fr,
      K: () => Ar,
      N: () => Cr,
      P: () => er,
      Q: () => Ir,
      T: () => Gr,
      d: () => Rr,
      h: () => Xr,
      j: () => dr,
      k: () => Fr,
      m: () => Zr,
      o: () => gr,
      r: () => Vr,
      t: () => Sr,
      u: () => Qr,
      y: () => pr
    });
    var mr = or(41029),
      xr = or(40988);
    const Vr = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      Zr = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      dr = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      Rr = [...dr, ...Zr],
      gr = ["webvtt"],
      Xr = [{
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
      nr = [{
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
      Sr = [{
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
      Er = [{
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
      Br = ".01.01.01.01.00",
      Nr = ".0.110.01.01.01.0",
      Ur = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      zr = ["dtsc", "dtsh", "dtsl", "dtse"],
      Dr = [{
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
      pr = (rr, Wr, or, mr, Vr) => {
        if ("avc" === rr) {
          const rr = 100,
            Vr = Math.ceil(Wr / 16) * Math.ceil(or / 16),
            Zr = Xr.find((rr => Vr <= rr.maxMacroblocks && mr <= rr.maxBitrate)) ?? (0, xr.hc)(Xr),
            dr = Zr ? Zr.level : 0;
          return `avc1.${rr.toString(16).padStart(2,"0")}${"00"}${dr.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === rr) {
          const rr = "",
            Vr = 1,
            Zr = "6",
            dr = Wr * or,
            Rr = nr.find((rr => dr <= rr.maxPictureSize && mr <= rr.maxBitrate)) ?? (0, xr.hc)(nr),
            gr = "B0";
          return `hev1.${rr}${Vr}.${Zr}.${Rr.tier}${Rr.level}.${gr}`
        }
        if ("vp8" === rr) return "vp8";
        if ("vp9" === rr) {
          const rr = Wr * or,
            Vr = "08";
          return `vp09.${"00"}.${(Sr.find((Wr=>rr<=Wr.maxPictureSize&&mr<=Wr.maxBitrate))??(0,xr.hc)(Sr)).level.toString().padStart(2,"0")}.${Vr}`
        }
        if ("av1" === rr) {
          const rr = 0,
            Vr = Wr * or,
            Zr = Er.find((rr => Vr <= rr.maxPictureSize && mr <= rr.maxBitrate)) ?? (0, xr.hc)(Er),
            dr = "08";
          return `av01.${rr}.${Zr.level.toString().padStart(2,"0")}${Zr.tier}.${dr}`
        }
        if ("prores" === rr) {
          const rr = 2073600,
            xr = Math.pow(Wr * or / rr, .95),
            Zr = Dr.filter((rr => rr.alpha === Vr));
          let dr = Zr[0].fourCc,
            Rr = 1 / 0;
          for (const {
              fourCc: Wr,
              bitrate: or
            }
            of Zr) {
            const rr = Math.abs(or * xr - mr);
            rr < Rr && (Rr = rr, dr = Wr)
          }
          return dr
        }
        throw (0, xr.I)(rr), new TypeError(`Unhandled codec '${String(rr)}'.`)
      },
      Kr = rr => {
        const Wr = rr.split(".");
        return [1, 1, Number(Wr[1]), 2, 1, Number(Wr[2]), 3, 1, Number(Wr[3]), 4, 1, Wr[4] ? Number(Wr[4]) : 1]
      },
      Lr = rr => {
        const Wr = rr.split("."),
          or = Number(Wr[1]),
          mr = Wr[2],
          xr = (or << 5) + Number(mr.slice(0, -1)),
          Vr = "H" === mr.slice(-1) ? 1 : 0,
          Zr = Number(Wr[3]);
        return [129, xr, (Vr << 7) + ((8 === Zr ? 0 : 1) << 6) + ((12 === Zr ? 1 : 0) << 5) + ((Wr[4] ? Number(Wr[4]) : 0) << 4) + ((Wr[5] ? Number(Wr[5][0]) : 1) << 3) + ((Wr[5] ? Number(Wr[5][1]) : 1) << 2) + (Wr[5] ? Number(Wr[5][2]) : 0), 0]
      },
      lr = rr => {
        const {
          codec: Wr,
          codecDescription: or,
          colorSpace: Vr,
          avcCodecInfo: Zr,
          hevcCodecInfo: dr,
          vp9CodecInfo: Rr,
          av1CodecInfo: gr,
          proresFormat: Xr
        } = rr;
        if ("avc" === Wr) {
          if ((0, xr.K)(null !== rr.avcType), Zr) {
            const Wr = new Uint8Array([Zr.avcProfileIndication, Zr.profileCompatibility, Zr.avcLevelIndication]);
            return `avc${rr.avcType}.${(0,xr.U)(Wr)}`
          }
          if (!or || or.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${rr.avcType}.${(0,xr.U)(or.subarray(1,4))}`
        }
        if ("hevc" === Wr) {
          let rr, Wr, mr, Vr, Zr, Rr;
          if (dr) rr = dr.generalProfileSpace, Wr = dr.generalProfileIdc, mr = (0, xr.Mc)(dr.generalProfileCompatibilityFlags), Vr = dr.generalTierFlag, Zr = dr.generalLevelIdc, Rr = [...dr.generalConstraintIndicatorFlags];
          else {
            if (!or || or.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const dr = (0, xr.td)(or),
              gr = dr.getUint8(1);
            rr = gr >> 6 & 3, Wr = 31 & gr, mr = (0, xr.Mc)(dr.getUint32(2)), Vr = gr >> 5 & 1, Zr = dr.getUint8(12), Rr = [];
            for (let rr = 0; rr < 6; rr++) Rr.push(dr.getUint8(6 + rr))
          }
          let gr = "hev1.";
          for (gr += ["", "A", "B", "C"][rr] + Wr, gr += ".", gr += mr.toString(16).toUpperCase(), gr += ".", gr += 0 === Vr ? "L" : "H", gr += Zr; Rr.length > 0 && 0 === Rr[Rr.length - 1];) Rr.pop();
          return Rr.length > 0 && (gr += ".", gr += Rr.map((rr => rr.toString(16).toUpperCase())).join(".")), gr
        }
        if ("vp8" === Wr) return "vp8";
        if ("vp9" === Wr) {
          if (!Rr) {
            const Wr = rr.width * rr.height;
            let or = (0, xr.hc)(Sr).level;
            for (const rr of Sr)
              if (Wr <= rr.maxPictureSize) {
                or = rr.level;
                break
              } return `vp09.00.${or.toString().padStart(2,"0")}.08`
          }
          let Wr = `vp09.${Rr.profile.toString().padStart(2,"0")}.${Rr.level.toString().padStart(2,"0")}.${Rr.bitDepth.toString().padStart(2,"0")}.${Rr.chromaSubsampling.toString().padStart(2,"0")}`;
          return Wr += `.${Rr.colourPrimaries.toString().padStart(2,"0")}.${Rr.transferCharacteristics.toString().padStart(2,"0")}.${Rr.matrixCoefficients.toString().padStart(2,"0")}.${Rr.videoFullRangeFlag.toString().padStart(2,"0")}`, Wr.endsWith(Br) && (Wr = Wr.slice(0, -15)), Wr
        }
        if ("av1" === Wr) {
          if (!gr) {
            const Wr = rr.width * rr.height;
            let or = (0, xr.hc)(Sr).level;
            for (const rr of Sr)
              if (Wr <= rr.maxPictureSize) {
                or = rr.level;
                break
              } return `av01.0.${or.toString().padStart(2,"0")}M.08`
          }
          const Wr = gr.profile,
            or = gr.level.toString().padStart(2, "0"),
            Zr = gr.tier ? "H" : "M",
            dr = gr.bitDepth.toString().padStart(2, "0"),
            Rr = gr.monochrome ? "1" : "0",
            Xr = 100 * gr.chromaSubsamplingX + 10 * gr.chromaSubsamplingY + 1 * (gr.chromaSubsamplingX && gr.chromaSubsamplingY ? gr.chromaSamplePosition : 0);
          let nr, Er, Br, Ur;
          (0, mr.s)(gr) ? (nr = gr.colourPrimaries, Er = gr.transferCharacteristics, Br = gr.matrixCoefficients, Ur = gr.videoFullRangeFlag) : (nr = Vr?.primaries ? xr.c[Vr.primaries] : 1, Er = Vr?.transfer ? xr.v[Vr.transfer] : 1, Br = Vr?.matrix ? xr.n[Vr.matrix] : 1, Ur = Vr?.fullRange ? 1 : 0);
          let zr = `av01.${Wr}.${or}${Zr}.${dr}`;
          return zr += `.${Rr}.${Xr.toString().padStart(3,"0")}`, zr += `.${nr.toString().padStart(2,"0")}`, zr += `.${Er.toString().padStart(2,"0")}`, zr += `.${Br.toString().padStart(2,"0")}`, zr += `.${Ur}`, zr.endsWith(Nr) && (zr = zr.slice(0, -17)), zr
        }
        if ("prores" === Wr) return Xr ?? "apch";
        throw null !== Wr && (0, xr.I)(Wr), new TypeError(`Unhandled codec '${Wr}'.`)
      },
      Qr = (rr, Wr, or) => {
        if ("aac" === rr) return Wr >= 2 && or <= 24e3 ? "mp4a.40.29" : or <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === rr) return "mp3";
        if ("opus" === rr) return "opus";
        if ("vorbis" === rr) return "vorbis";
        if ("flac" === rr) return "flac";
        if ("ac3" === rr) return "ac-3";
        if ("eac3" === rr) return "ec-3";
        if ("dts" === rr) return "dtsc";
        if (Zr.includes(rr)) return rr;
        throw new TypeError(`Unhandled codec '${rr}'.`)
      },
      Fr = 48e3,
      ar = /^pcm-([usf])(\d+)(be)?$/,
      Cr = rr => {
        if ((0, xr.K)(Zr.includes(rr)), "ulaw" === rr) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === rr) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const Wr = ar.exec(rr);
        let or;
        (0, xr.K)(Wr), or = "u" === Wr[1] ? "unsigned" : "s" === Wr[1] ? "signed" : "float";
        return {
          dataType: or,
          sampleSize: Number(Wr[2]) / 8,
          littleEndian: "be" !== Wr[3],
          silentValue: "pcm-u8" === rr ? 128 : 0
        }
      },
      Ar = rr => rr.startsWith("avc1") || rr.startsWith("avc3") ? "avc" : rr.startsWith("hev1") || rr.startsWith("hvc1") ? "hevc" : "vp8" === rr ? "vp8" : rr.startsWith("vp09") ? "vp9" : rr.startsWith("av01") ? "av1" : Ur.includes(rr) ? "prores" : "mp3" === rr || "mp4a.69" === rr || "mp4a.6B" === rr || "mp4a.6b" === rr || "mp4a.40.34" === rr ? "mp3" : rr.startsWith("mp4a.40.") || "mp4a.67" === rr ? "aac" : "opus" === rr || "Opus" === rr ? "opus" : "vorbis" === rr ? "vorbis" : "flac" === rr ? "flac" : "ac-3" === rr || "ac3" === rr ? "ac3" : "ec-3" === rr || "eac3" === rr ? "eac3" : zr.includes(rr) ? "dts" : "ulaw" === rr ? "ulaw" : "alaw" === rr ? "alaw" : ar.test(rr) ? rr : "webvtt" === rr ? "webvtt" : null,
      fr = rr => "avc" === rr ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === rr ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      wr = rr => "aac" === rr ? {
        aac: {
          format: "aac"
        }
      } : "opus" === rr ? {
        opus: {
          format: "opus"
        }
      } : {},
      Or = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...Ur],
      kr = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      hr = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      cr = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      br = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      Gr = (rr, Wr) => {
        if (!rr) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof rr) throw new TypeError("Video chunk metadata must be an object.");
        if (!rr.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof rr.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof rr.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!Or.some((Wr => rr.decoderConfig.codec.startsWith(Wr)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(rr.decoderConfig.codedWidth) || rr.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(rr.decoderConfig.codedHeight) || rr.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== rr.decoderConfig.displayAspectWidth && (!Number.isInteger(rr.decoderConfig.displayAspectWidth) || rr.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== rr.decoderConfig.displayAspectHeight && (!Number.isInteger(rr.decoderConfig.displayAspectHeight) || rr.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== rr.decoderConfig.displayAspectWidth !== (void 0 !== rr.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== rr.decoderConfig.description && !(0, xr.Ab)(rr.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== rr.decoderConfig.colorSpace) {
          const {
            colorSpace: Wr
          } = rr.decoderConfig;
          if ("object" !== typeof Wr) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const or = Object.keys(xr.c);
          if (null != Wr.primaries && !or.includes(Wr.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${or.join(", ")}.`);
          const mr = Object.keys(xr.v);
          if (null != Wr.transfer && !mr.includes(Wr.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${mr.join(", ")}.`);
          const Vr = Object.keys(xr.n);
          if (null != Wr.matrix && !Vr.includes(Wr.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${Vr.join(", ")}.`);
          if (null != Wr.fullRange && "boolean" !== typeof Wr.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (rr.decoderConfig.codec.startsWith("avc1") || rr.decoderConfig.codec.startsWith("avc3")) {
          if (!kr.test(rr.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (rr.decoderConfig.codec.startsWith("hev1") || rr.decoderConfig.codec.startsWith("hvc1")) {
          if (!hr.test(rr.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (rr.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== rr.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (rr.decoderConfig.codec.startsWith("vp09")) {
          if (!cr.test(rr.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (rr.decoderConfig.codec.startsWith("av01")) {
          if (!br.test(rr.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (Ur.some((Wr => rr.decoderConfig.codec.startsWith(Wr))) && !Ur.some((Wr => rr.decoderConfig.codec === Wr))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Ur.join(", ")}.`);
        if (null !== Wr && Ar(rr.decoderConfig.codec) !== Wr) throw new TypeError(`Video chunk metadata decoder configuration codec string '${rr.decoderConfig.codec}' does not fit to the track codec '${Wr}'.`)
      },
      tr = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      er = (rr, Wr) => {
        if (!rr) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof rr) throw new TypeError("Audio chunk metadata must be an object.");
        if (!rr.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof rr.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof rr.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!tr.some((Wr => rr.decoderConfig.codec.startsWith(Wr)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(rr.decoderConfig.sampleRate) || rr.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(rr.decoderConfig.numberOfChannels) || rr.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== rr.decoderConfig.description && !(0, xr.Ab)(rr.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (rr.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== rr.decoderConfig.codec && "mp4a.6B" !== rr.decoderConfig.codec && "mp4a.6b" !== rr.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(rr.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (rr.decoderConfig.codec.startsWith("mp3") || rr.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== rr.decoderConfig.codec && "mp4a.69" !== rr.decoderConfig.codec && "mp4a.6B" !== rr.decoderConfig.codec && "mp4a.6b" !== rr.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (rr.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== rr.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (rr.decoderConfig.description && rr.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (rr.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== rr.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!rr.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (rr.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== rr.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const Wr = 42;
          if (!rr.decoderConfig.description || rr.decoderConfig.description.byteLength < Wr) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (rr.decoderConfig.codec.startsWith("ac-3") || rr.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== rr.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (rr.decoderConfig.codec.startsWith("ec-3") || rr.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== rr.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (rr.decoderConfig.codec.startsWith("dts")) {
          if (!zr.includes(rr.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${zr.join(", ")}.`)
        } else if ((rr.decoderConfig.codec.startsWith("pcm") || rr.decoderConfig.codec.startsWith("ulaw") || rr.decoderConfig.codec.startsWith("alaw")) && !Zr.includes(rr.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${Zr.join(", ")}).`);
        if (null !== Wr && Ar(rr.decoderConfig.codec) !== Wr) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${rr.decoderConfig.codec}' does not fit to the track codec '${Wr}'.`)
      },
      Ir = rr => {
        if (!rr) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof rr) throw new TypeError("Subtitle metadata must be an object.");
        if (!rr.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof rr.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof rr.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  41080: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Sr,
      d: () => nr,
      g: () => zr,
      i: () => Rr,
      m: () => Dr,
      n: () => gr,
      p: () => Zr
    });
    var mr = or(41020),
      xr = or(40988),
      Vr = or(41086);
    new Map, new Map;
    const Zr = rr => {
        if (!rr || "object" !== typeof rr) throw new TypeError("Encoding config must be an object.");
        if (!mr.r.includes(rr.codec)) throw new TypeError(`Invalid video codec '${rr.codec}'. Must be one of: ${mr.r.join(", ")}.`);
        const Wr = rr.bitrate;
        if (void 0 === rr.quality && void 0 === Wr) throw new TypeError("config.quality must be provided.");
        if (void 0 !== rr.quality && void 0 !== Wr) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== rr.quality && !(rr.quality instanceof Sr)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== Wr && !(Wr instanceof Sr) && (!Number.isInteger(Wr) || Wr <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== rr.keyFrameInterval && (!Number.isFinite(rr.keyFrameInterval) || rr.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== rr.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(rr.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== rr.transform) {
          if ("object" !== typeof rr.transform || !rr.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== rr.transform.width && (!Number.isInteger(rr.transform.width) || rr.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== rr.transform.height && (!Number.isInteger(rr.transform.height) || rr.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== rr.transform.fit && !["fill", "contain", "cover"].includes(rr.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== rr.transform.width && void 0 !== rr.transform.height && void 0 === rr.transform.fit && !["fill", "contain", "cover"].includes(rr.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== rr.transform.fit && ["fill", "contain", "cover"].includes(rr.sizeChangeBehavior) && rr.transform.fit !== rr.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== rr.transform.rotate && ![0, 90, 180, 270].includes(rr.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== rr.transform.flip && "boolean" !== typeof rr.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== rr.transform.crop && (0, Vr.h)(rr.transform.crop, "config.transform."), void 0 !== rr.transform.process && "function" !== typeof rr.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== rr.transform.frameRate && (!Number.isFinite(rr.transform.frameRate) || rr.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== rr.transform.force && "boolean" !== typeof rr.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== rr.onEncodedPacket && "function" !== typeof rr.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== rr.onEncoderConfig && "function" !== typeof rr.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== rr.onEncodedSample && "function" !== typeof rr.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        dr(rr.codec, rr)
      },
      dr = (rr, Wr) => {
        if (!Wr || "object" !== typeof Wr) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== Wr.alpha && !["discard", "keep"].includes(Wr.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const or = Wr.bitrateMode;
        if (void 0 !== or && !["constant", "variable"].includes(or)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== Wr.latencyMode && !["quality", "realtime"].includes(Wr.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== Wr.fullCodecString && "string" !== typeof Wr.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== Wr.fullCodecString && (0, mr.K)(Wr.fullCodecString) !== rr) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${rr}).`);
        if (void 0 !== Wr.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(Wr.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== Wr.scalabilityMode && "string" !== typeof Wr.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== Wr.contentHint && "string" !== typeof Wr.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      Rr = rr => {
        const Wr = rr.bitrateMode,
          or = rr.quality._toVideoRateControl(rr.codec, rr.width, rr.height, Wr),
          Vr = (Wr, or, xr) => ({
            codec: rr.fullCodecString ?? (0, mr.y)(rr.codec, rr.width, rr.height, xr, "keep" === rr.alpha),
            width: rr.width,
            height: rr.height,
            displayWidth: rr.squarePixelWidth,
            displayHeight: rr.squarePixelHeight,
            bitrate: Wr,
            bitrateMode: or,
            alpha: rr.alpha ?? "discard",
            framerate: rr.framerate,
            latencyMode: rr.latencyMode,
            hardwareAcceleration: rr.hardwareAcceleration,
            scalabilityMode: rr.scalabilityMode,
            contentHint: rr.contentHint,
            ...(0, mr.I)(rr.codec)
          }),
          Zr = [];
        return null !== or.quantizer && Zr.push({
          config: Vr(void 0, "quantizer", or.bitrate),
          quantizer: or.quantizer
        }), "quantizer" !== or.bitrateMode && Zr.push({
          config: Vr(or.bitrate, or.bitrateMode, or.bitrate),
          quantizer: null
        }), (0, xr.K)(Zr.length > 0), Zr
      },
      gr = rr => {
        if (!rr || "object" !== typeof rr) throw new TypeError("Encoding config must be an object.");
        if (!mr.d.includes(rr.codec)) throw new TypeError(`Invalid audio codec '${rr.codec}'. Must be one of: ${mr.d.join(", ")}.`);
        const Wr = rr.bitrate;
        if (void 0 === rr.quality && void 0 === Wr && !mr.m.includes(rr.codec) && "flac" !== rr.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== rr.quality && void 0 !== Wr) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== rr.quality && !(rr.quality instanceof Sr)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== Wr && !(Wr instanceof Sr) && (!Number.isInteger(Wr) || Wr <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== rr.transform) {
          if ("object" !== typeof rr.transform || !rr.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== rr.transform.numberOfChannels && (!Number.isInteger(rr.transform.numberOfChannels) || rr.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== rr.transform.sampleRate && (!Number.isInteger(rr.transform.sampleRate) || rr.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== rr.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(rr.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== rr.transform.process && "function" !== typeof rr.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== rr.onEncodedPacket && "function" !== typeof rr.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== rr.onEncoderConfig && "function" !== typeof rr.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== rr.onEncodedSample && "function" !== typeof rr.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        Xr(rr.codec, rr)
      },
      Xr = (rr, Wr) => {
        if (!Wr || "object" !== typeof Wr) throw new TypeError("Encoding options must be an object.");
        const or = Wr.bitrateMode;
        if (void 0 !== or && !["constant", "variable"].includes(or)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== Wr.fullCodecString && "string" !== typeof Wr.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== Wr.fullCodecString && (0, mr.K)(Wr.fullCodecString) !== rr) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${rr}).`)
      },
      nr = rr => {
        const Wr = rr.bitrateMode;
        return {
          codec: rr.fullCodecString ?? (0, mr.u)(rr.codec, rr.numberOfChannels, rr.sampleRate),
          numberOfChannels: rr.numberOfChannels,
          sampleRate: rr.sampleRate,
          bitrate: rr.quality?._toAudioBitrate(rr.codec),
          bitrateMode: rr.quality?._bitrateMode ?? Wr,
          ...(0, mr.F)(rr.codec)
        }
      };
    class Sr {
      constructor(rr) {
        if ("number" !== typeof rr && "string" !== typeof rr || (rr = {
            quality: rr
          }), !rr || "object" !== typeof rr) throw new TypeError("options must be an object.");
        if (void 0 !== rr.bitrateMode && !["constant", "variable"].includes(rr.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in rr) {
          if ("string" === typeof rr.quality ? !(rr.quality in Er) : "number" !== typeof rr.quality || Number.isNaN(rr.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== rr.preferBitrate && "boolean" !== typeof rr.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in rr || "quantizer" in rr) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof rr.quality ? Er[rr.quality] : rr.quality, this._preferBitrate = rr.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== rr.bitrate && (!Number.isInteger(rr.bitrate) || rr.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== rr.quantizer && (!Number.isInteger(rr.quantizer) || rr.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === rr.bitrate && void 0 === rr.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in rr) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = rr.bitrate, this._quantizer = rr.quantizer
        }
        this._bitrateMode = rr.bitrateMode
      }
      _toVideoRateControl(rr, Wr, or, mr) {
        const Vr = Br[rr];
        let Zr, dr = null,
          Rr = this._bitrateMode ?? mr ?? "variable";
        if (void 0 !== this._quantizer) {
          if (Vr)
            if (this._quantizer < Vr.min || this._quantizer > Vr.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${rr}'; must be between ${Vr.min} and ${Vr.max}.`)
            } else dr = this._quantizer, void 0 === this._bitrate && (Rr = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${rr}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && Vr && !this._preferBitrate && ((0, xr.K)(void 0 !== this._quality), dr = (0, xr.$)(Math.round((0, xr.kc)(Vr.worst, Vr.best, this._quality)), Vr.min, Vr.max));
        if (void 0 !== this._bitrate) Zr = this._bitrate;
        else {
          let mr = this._quality;
          void 0 === mr && ((0, xr.K)(null !== dr && Vr), mr = (0, xr.$)((dr - Vr.worst) / (Vr.best - Vr.worst), 0, 1)), Zr = Ur(rr, Wr, or, Nr(mr))
        }
        return {
          quantizer: dr,
          bitrate: Zr,
          bitrateMode: Rr
        }
      }
      _toVideoBitrate(rr, Wr, or) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, xr.K)(void 0 !== this._quality), Ur(rr, Wr, or, Nr(this._quality)))
      }
      _toAudioBitrate(rr) {
        if (mr.m.includes(rr) || "flac" === rr) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const Wr = Nr(this._quality),
          or = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [rr];
        if (!or) throw new Error(`Unhandled codec: ${rr}`);
        let xr = or * Wr;
        if ("aac" === rr) {
          xr = [96e3, 128e3, 16e4, 192e3].reduce(((rr, Wr) => Math.abs(Wr - xr) < Math.abs(rr - xr) ? Wr : rr))
        } else if ("opus" === rr || "vorbis" === rr) xr = Math.max(6e3, xr);
        else if ("mp3" === rr) {
          xr = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((rr, Wr) => Math.abs(Wr - xr) < Math.abs(rr - xr) ? Wr : rr))
        }
        return 1e3 * Math.round(xr / 1e3)
      }
    }
    const Er = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      Br = {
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
      Nr = rr => .3 * Math.exp(2.5538 * rr),
      Ur = (rr, Wr, or, mr) => {
        const xr = Wr * or,
          Vr = 3e6,
          Zr = Vr * Math.pow(xr / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [rr] * mr;
        return 1e3 * Math.ceil(Zr / 1e3)
      },
      zr = (rr, Wr) => "avc" === rr ? {
        avc: {
          quantizer: Wr
        }
      } : "hevc" === rr ? {
        hevc: {
          quantizer: Wr
        }
      } : "vp9" === rr ? {
        vp9: {
          quantizer: Wr
        }
      } : "av1" === rr ? {
        av1: {
          quantizer: Wr
        }
      } : void(0, xr.K)(!1),
      Dr = (rr, Wr) => void 0 !== rr ? rr : void 0 !== Wr ? Wr instanceof Sr ? Wr : new Sr({
        bitrate: Wr
      }) : void 0
  },
  41036: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Vr
    });
    var mr, xr = or(40988);
    ! function(rr) {
      rr[rr.Silent = 0] = "Silent", rr[rr.Errors = 1] = "Errors", rr[rr.Warnings = 2] = "Warnings", rr[rr.Info = 3] = "Info"
    }(mr || (mr = {}));
    class Vr {
      constructor() {}
      static get level() {
        return Vr._level
      }
      static set level(rr) {
        if (rr !== mr.Silent && rr !== mr.Errors && rr !== mr.Warnings && rr !== mr.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        Vr._level = rr
      }
      static get _emitter() {
        return Vr._emitterInstance ??= new xr.g
      }
      static on(rr, Wr, or) {
        return Vr._emitter.on(rr, Wr, or)
      }
      static _error() {
        for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
        Vr._emitter._emit("error", Wr), Vr._level >= mr.Errors && console.error(...Wr)
      }
      static _warn() {
        for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
        Vr._emitter._emit("warn", Wr), Vr._level >= mr.Warnings && console.warn(...Wr)
      }
      static _info() {
        for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
        Vr._emitter._emit("info", Wr), Vr._level >= mr.Info && console.info(...Wr)
      }
    }
    Vr._level = mr.Info, Vr._emitterInstance = null
  },
  41091: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => gr,
      g: () => Xr,
      k: () => Rr,
      l: () => nr,
      o: () => Zr
    });
    or(41006);
    var mr = or(41020);
    or(40988), or(41052);
    var xr = or(41077);
    or(41086), or(41080);
    or(41029), or(41036), "function" === typeof SuppressedError && SuppressedError;
    class Vr {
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
      async _flushAndClose(rr) {}
      close() {
        if (this._closingPromise) return;
        const rr = this._connectedTrack;
        if (!rr) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === rr.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== rr.output.state && "finalized" !== rr.output.state && rr.output._muxer.onTrackClose(rr)
        })()
      }
      async _flushOrWaitForOngoingClose(rr) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(rr), this._closed = !0
        })()
      }
    }
    class Zr extends Vr {
      constructor(rr) {
        if (super(), !mr.r.includes(rr)) throw new TypeError(`Invalid video codec '${rr}'. Must be one of: ${mr.r.join(", ")}.`);
        this._codec = rr
      }
    }
    const dr = (rr, Wr) => {
      if (rr.metadata.hasOnlyKeyPackets && "key" !== Wr.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class Rr extends Zr {
      constructor(rr) {
        super(rr)
      }
      add(rr, Wr) {
        if (!(rr instanceof xr.c)) throw new TypeError("packet must be an EncodedPacket.");
        if (rr.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== Wr && (!Wr || "object" !== typeof Wr)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), dr(this._connectedTrack, rr), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, rr, Wr)
      }
    }
    class gr extends Vr {
      constructor(rr) {
        if (super(), !mr.d.includes(rr)) throw new TypeError(`Invalid audio codec '${rr}'. Must be one of: ${mr.d.join(", ")}.`);
        this._codec = rr
      }
    }
    class Xr extends gr {
      constructor(rr) {
        super(rr)
      }
      add(rr, Wr) {
        if (!(rr instanceof xr.c)) throw new TypeError("packet must be an EncodedPacket.");
        if (rr.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== Wr && (!Wr || "object" !== typeof Wr)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, rr, Wr)
      }
    }
    class nr extends Vr {
      constructor(rr) {
        if (super(), !mr.o.includes(rr)) throw new TypeError(`Invalid subtitle codec '${rr}'. Must be one of: ${mr.o.join(", ")}.`);
        this._codec = rr
      }
    }
  },
  40994: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Vr,
      c: () => Rr,
      d: () => xr,
      f: () => dr,
      j: () => Zr,
      k: () => gr
    });
    var mr = or(40988);
    class xr {
      constructor(rr, Wr) {
        if (this.data = rr, this.mimeType = Wr, !(rr instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof Wr) throw new TypeError("mimeType must be a string.")
      }
    }
    class Vr {
      constructor(rr, Wr, or, mr) {
        if (this.data = rr, this.mimeType = Wr, this.name = or, this.description = mr, !(rr instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== Wr && "string" !== typeof Wr) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== or && "string" !== typeof or) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== mr && "string" !== typeof mr) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const Zr = rr => {
        if (!rr || "object" !== typeof rr) throw new TypeError("tags must be an object.");
        if (void 0 !== rr.title && "string" !== typeof rr.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== rr.description && "string" !== typeof rr.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== rr.artist && "string" !== typeof rr.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== rr.album && "string" !== typeof rr.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== rr.albumArtist && "string" !== typeof rr.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== rr.trackNumber && (!Number.isInteger(rr.trackNumber) || rr.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== rr.tracksTotal && (!Number.isInteger(rr.tracksTotal) || rr.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== rr.discNumber && (!Number.isInteger(rr.discNumber) || rr.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== rr.discsTotal && (!Number.isInteger(rr.discsTotal) || rr.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== rr.genre && "string" !== typeof rr.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== rr.date && (!(rr.date instanceof Date) || Number.isNaN(rr.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== rr.beatsPerMinute && (!Number.isInteger(rr.beatsPerMinute) || rr.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== rr.lyrics && "string" !== typeof rr.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== rr.images) {
          if (!Array.isArray(rr.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const Wr of rr.images) {
            if (!Wr || "object" !== typeof Wr) throw new TypeError("Each image in tags.images must be an object.");
            if (!(Wr.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof Wr.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(Wr.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== rr.comment && "string" !== typeof rr.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== rr.raw) {
          if (!rr.raw || "object" !== typeof rr.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const Wr of Object.values(rr.raw))
            if (null !== Wr && "string" !== typeof Wr && (!Array.isArray(Wr) || !Wr.every((rr => "string" === typeof rr))) && !(Wr instanceof Uint8Array) && !(Wr instanceof xr) && !(Wr instanceof Vr) && !(0, mr.Sb)(Wr)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      dr = rr => void 0 === rr.title && void 0 === rr.description && void 0 === rr.artist && void 0 === rr.album && void 0 === rr.albumArtist && void 0 === rr.trackNumber && void 0 === rr.tracksTotal && void 0 === rr.discNumber && void 0 === rr.discsTotal && void 0 === rr.genre && void 0 === rr.beatsPerMinute && void 0 === rr.date && void 0 === rr.lyrics && (!rr.images || 0 === rr.images.length) && void 0 === rr.comment && (void 0 === rr.raw || 0 === Object.keys(rr.raw).length),
      Rr = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      gr = rr => {
        if (!rr || "object" !== typeof rr) throw new TypeError("disposition must be an object.");
        if (void 0 !== rr.default && "boolean" !== typeof rr.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== rr.primary && "boolean" !== typeof rr.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== rr.forced && "boolean" !== typeof rr.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== rr.original && "boolean" !== typeof rr.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== rr.commentary && "boolean" !== typeof rr.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== rr.hearingImpaired && "boolean" !== typeof rr.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== rr.visuallyImpaired && "boolean" !== typeof rr.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  40988: (rr, Wr, or) => {
    function mr(rr) {
      if (!rr) throw new Error("Assertion failed.")
    }
    or.d(Wr, {
      $: () => Tr,
      $c: () => tW,
      A: () => yr,
      Ab: () => cr,
      Bc: () => WW,
      Dd: () => fW,
      E: () => CW,
      Eb: () => SW,
      Fb: () => BW,
      Fc: () => Ir,
      Fd: () => IW,
      H: () => aW,
      Hc: () => pr,
      I: () => Mr,
      Ib: () => XW,
      Jb: () => mW,
      Jd: () => Lr,
      K: () => mr,
      Kb: () => fr,
      Lc: () => Kr,
      Mc: () => tr,
      N: () => er,
      Ob: () => Dr,
      Pc: () => nr,
      Q: () => KW,
      Rb: () => QW,
      Rc: () => Pr,
      Sb: () => JW,
      U: () => Gr,
      Uc: () => ir,
      Wb: () => UW,
      X: () => Rr,
      Xc: () => Er,
      _b: () => zr,
      ab: () => eW,
      b: () => br,
      c: () => wr,
      cc: () => RW,
      cd: () => Hr,
      db: () => zW,
      dc: () => FW,
      eb: () => hr,
      ec: () => DW,
      ed: () => ur,
      f: () => ZW,
      fd: () => qr,
      g: () => MW,
      hb: () => Nr,
      hc: () => Ur,
      j: () => dr,
      jb: () => VW,
      jd: () => AW,
      kc: () => Yr,
      lb: () => gr,
      n: () => kr,
      nd: () => Cr,
      oc: () => EW,
      od: () => Ar,
      pb: () => vr,
      pd: () => vW,
      r: () => Vr,
      sc: () => sr,
      tb: () => jr,
      td: () => Qr,
      u: () => xW,
      uc: () => Br,
      v: () => Or,
      vc: () => Zr,
      x: () => ar,
      xb: () => Jr,
      xd: () => lr,
      yb: () => rW,
      yc: () => lW,
      zb: () => pW,
      zd: () => LW
    });
    const xr = Math.PI / 180,
      Vr = 180 / Math.PI,
      Zr = rr => {
        const Wr = (rr % 360 + 360) % 360;
        if (0 === Wr || 90 === Wr || 180 === Wr || 270 === Wr) return Wr;
        throw new Error(`Invalid rotation ${rr}.`)
      },
      dr = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      Rr = (rr, Wr, or) => {
        const [mr, xr, , Vr, Zr] = rr, dr = Math.abs(mr) * Wr + Math.abs(Vr) * or, Rr = Math.abs(xr) * Wr + Math.abs(Zr) * or;
        return Br(Br(Sr(-Wr / 2, -or / 2), rr), Sr(dr / 2, Rr / 2))
      },
      gr = rr => {
        const [Wr, or] = rr, mr = Math.atan2(or, Xr(rr) ? -Wr : Wr);
        return Zr(ir(mr * Vr, 90))
      },
      Xr = rr => {
        const [Wr, or, , mr, xr] = rr;
        return Wr * xr - or * mr < 0
      },
      nr = rr => {
        const Wr = rr * xr,
          or = Math.round(Math.cos(Wr)),
          mr = Math.round(Math.sin(Wr));
        return [or, mr, 0, -mr, or, 0, 0, 0, 1]
      },
      Sr = (rr, Wr) => [1, 0, 0, 0, 1, 0, rr, Wr, 1],
      Er = (rr, Wr) => [rr, 0, 0, 0, Wr, 0, 0, 0, 1],
      Br = (rr, Wr) => {
        const or = new Array(9);
        for (let mr = 0; mr < 3; mr++)
          for (let xr = 0; xr < 3; xr++) or[3 * mr + xr] = rr[3 * mr] * Wr[xr] + rr[3 * mr + 1] * Wr[3 + xr] + rr[3 * mr + 2] * Wr[6 + xr];
        return or
      },
      Nr = (rr, Wr, or, mr) => ({
        rotation: Zr(rr + (Wr ? -or : or)),
        flip: Wr !== mr
      }),
      Ur = rr => rr && rr[rr.length - 1],
      zr = rr => rr >= 0 && rr < 2 ** 32,
      Dr = rr => rr >= -(2 ** 31) && rr < 2 ** 31,
      pr = rr => {
        let Wr = 0;
        for (; 0 === rr.readBits(1) && Wr < 32;) Wr++;
        if (Wr >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << Wr) - 1 + rr.readBits(Wr)
      },
      Kr = rr => {
        const Wr = pr(rr);
        return 0 === (1 & Wr) ? -(Wr >> 1) : Wr + 1 >> 1
      },
      Lr = (rr, Wr, or, mr) => {
        for (let xr = Wr; xr < or; xr++) {
          const Wr = Math.floor(xr / 8);
          let Vr = rr[Wr];
          const Zr = 7 - (7 & xr);
          Vr &= ~(1 << Zr), Vr |= (mr & 1 << or - xr - 1) >> or - xr - 1 << Zr, rr[Wr] = Vr
        }
      },
      lr = rr => rr.constructor === Uint8Array ? rr : ArrayBuffer.isView(rr) ? new Uint8Array(rr.buffer, rr.byteOffset, rr.byteLength) : new Uint8Array(rr),
      Qr = rr => rr.constructor === DataView ? rr : ArrayBuffer.isView(rr) ? new DataView(rr.buffer, rr.byteOffset, rr.byteLength) : new DataView(rr),
      Fr = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const Wr = new Uint8Array(3 * rr.length);
          let or = 0;
          for (let mr = 0; mr < rr.length; mr++) {
            let xr = rr.charCodeAt(mr);
            if (xr < 128) Wr[or++] = xr;
            else if (xr < 2048) Wr[or++] = 192 | xr >> 6, Wr[or++] = 128 | 63 & xr;
            else if (xr < 55296 || xr > 57343) Wr[or++] = 224 | xr >> 12, Wr[or++] = 128 | xr >> 6 & 63, Wr[or++] = 128 | 63 & xr;
            else {
              const Vr = mr + 1 < rr.length ? rr.charCodeAt(mr + 1) : 0;
              xr < 56320 && Vr >= 56320 && Vr <= 57343 ? (xr = 65536 + (xr - 55296 << 10) + (Vr - 56320), mr++, Wr[or++] = 240 | xr >> 18, Wr[or++] = 128 | xr >> 12 & 63, Wr[or++] = 128 | xr >> 6 & 63, Wr[or++] = 128 | 63 & xr) : (Wr[or++] = 239, Wr[or++] = 191, Wr[or++] = 189)
            }
          }
          return Wr.slice(0, or)
        }
      },
      ar = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const Wr = rr.trim().toLowerCase();
          if ("utf-8" === Wr || "utf8" === Wr || "unicode-1-1-utf-8" === Wr) this.encoding = "utf-8";
          else if ("utf-16le" === Wr || "utf-16" === Wr) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== Wr) throw new RangeError(`The encoding label provided ('${rr}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(rr) {
          const Wr = rr ? lr(rr) : new Uint8Array(0),
            or = [];
          if ("utf-8" === this.encoding) {
            let rr = Wr.length >= 3 && 239 === Wr[0] && 187 === Wr[1] && 191 === Wr[2] ? 3 : 0;
            for (; rr < Wr.length;) {
              const mr = Wr[rr];
              if (mr < 128) {
                or.push(mr), rr++;
                continue
              }
              let xr, Vr;
              if (mr >= 194 && mr < 224) xr = 1, Vr = 31 & mr;
              else if (mr >= 224 && mr < 240) xr = 2, Vr = 15 & mr;
              else {
                if (!(mr >= 240 && mr < 245)) {
                  or.push(65533), rr++;
                  continue
                }
                xr = 3, Vr = 7 & mr
              }
              let Zr = 224 === mr ? 160 : 240 === mr ? 144 : 128,
                dr = 237 === mr ? 159 : 244 === mr ? 143 : 191,
                Rr = 1;
              for (; Rr <= xr; Rr++) {
                const or = rr + Rr < Wr.length ? Wr[rr + Rr] : 0;
                if (or < Zr || or > dr) break;
                Vr = Vr << 6 | 63 & or, Zr = 128, dr = 191
              }
              rr += Rr, Rr <= xr ? or.push(65533) : Vr >= 65536 ? (Vr -= 65536, or.push(55296 | Vr >> 10, 56320 | 1023 & Vr)) : or.push(Vr)
            }
          } else {
            const rr = "utf-16le" === this.encoding,
              mr = rr ? 255 : 254,
              xr = rr ? 254 : 255;
            let Vr = Wr.length >= 2 && Wr[0] === mr && Wr[1] === xr ? 2 : 0;
            for (; Vr + 1 < Wr.length;) {
              const mr = rr ? Wr[Vr] | Wr[Vr + 1] << 8 : Wr[Vr] << 8 | Wr[Vr + 1];
              if (Vr += 2, mr >= 55296 && mr <= 56319) {
                const xr = Vr + 1 < Wr.length ? rr ? Wr[Vr] | Wr[Vr + 1] << 8 : Wr[Vr] << 8 | Wr[Vr + 1] : -1;
                xr >= 56320 && xr <= 57343 ? (or.push(mr, xr), Vr += 2) : or.push(65533)
              } else mr >= 56320 && mr <= 57343 ? or.push(65533) : or.push(mr)
            }
            Vr < Wr.length && or.push(65533)
          }
          let mr = "";
          for (let xr = 0; xr < or.length; xr += 8192) mr += String.fromCharCode(...or.slice(xr, xr + 8192));
          return mr
        }
      },
      Cr = new ar,
      Ar = new Fr,
      fr = rr => {
        for (let Wr = 0; Wr < rr.length; Wr++) {
          if (rr.charCodeAt(Wr) > 255) return !1
        }
        return !0
      },
      wr = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      Or = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      kr = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      hr = rr => !rr || null == rr.primaries && null == rr.transfer && null == rr.matrix && null == rr.fullRange,
      cr = rr => rr instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && rr instanceof SharedArrayBuffer || ArrayBuffer.isView(rr);
    class br {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let rr;
        const Wr = new Promise((Wr => {
            let or = !1;
            rr = () => {
              or || (Wr(), this.pending--, or = !0)
            }
          })),
          or = this.currentPromise;
        return this.currentPromise = Wr, this.pending++, await or, rr
      }
    }
    const Gr = rr => [...rr].map((rr => rr.toString(16).padStart(2, "0"))).join(""),
      tr = rr => (rr = (rr = (rr = (rr = (rr = rr >> 1 & 1431655765 | (1431655765 & rr) << 1) >> 2 & 858993459 | (858993459 & rr) << 2) >> 4 & 252645135 | (252645135 & rr) << 4) >> 8 & 16711935 | (16711935 & rr) << 8) >> 16 & 65535 | (65535 & rr) << 16) >>> 0,
      er = (rr, Wr, or) => {
        let mr = 0,
          xr = rr.length - 1,
          Vr = -1;
        for (; mr <= xr;) {
          const Zr = mr + (xr - mr + 1) / 2 | 0;
          or(rr[Zr]) <= Wr ? (Vr = Zr, mr = Zr + 1) : xr = Zr - 1
        }
        return Vr
      },
      Ir = () => {
        let rr, Wr;
        return {
          promise: new Promise(((or, mr) => {
            rr = or, Wr = mr
          })),
          resolve: rr,
          reject: Wr
        }
      },
      vr = (rr, Wr) => {
        for (let or = rr.length - 1; or >= 0; or--)
          if (Wr(rr[or])) return or;
        return -1
      },
      Mr = rr => {
        throw new Error(`Unexpected value: ${rr}`)
      },
      Jr = (rr, Wr, or) => {
        const mr = rr.getUint8(Wr),
          xr = rr.getUint8(Wr + 1),
          Vr = rr.getUint8(Wr + 2);
        return or ? mr | xr << 8 | Vr << 16 : mr << 16 | xr << 8 | Vr
      },
      qr = (rr, Wr, or, mr) => {
        or >>>= 0, or &= 16777215, mr ? (rr.setUint8(Wr, 255 & or), rr.setUint8(Wr + 1, or >>> 8 & 255), rr.setUint8(Wr + 2, or >>> 16 & 255)) : (rr.setUint8(Wr, or >>> 16 & 255), rr.setUint8(Wr + 1, or >>> 8 & 255), rr.setUint8(Wr + 2, 255 & or))
      },
      Hr = (rr, Wr, or, mr) => {
        (or = Tr(or, -8388608, 8388607)) < 0 && (or = or + 16777216 & 16777215), qr(rr, Wr, or, mr)
      },
      ur = (rr, Wr, or, mr) => {
        mr ? (rr.setUint32(Wr + 0, or, !0), rr.setInt32(Wr + 4, Math.floor(or / 2 ** 32), !0)) : (rr.setInt32(Wr + 0, Math.floor(or / 2 ** 32), !0), rr.setUint32(Wr + 4, or, !0))
      },
      Tr = (rr, Wr, or) => Math.max(Wr, Math.min(or, rr)),
      Yr = (rr, Wr, or) => rr + (Wr - rr) * or,
      sr = (rr, Wr) => rr - Math.floor(rr / Wr) * Wr,
      yr = "und",
      ir = (rr, Wr) => Math.round(rr / Wr) * Wr,
      Pr = (rr, Wr) => Math.round(rr * Wr) / Wr,
      jr = (rr, Wr) => Math.floor(rr * Wr) / Wr,
      rW = rr => {
        let Wr = 0;
        for (; rr;) Wr++, rr >>= 1;
        return Wr
      },
      WW = rr => {
        let Wr = 0;
        for (; 0 !== rr;) rr &= rr - 1, Wr++;
        return Wr
      },
      oW = /^[a-z]{3}$/,
      mW = rr => oW.test(rr),
      xW = 1e6 * (1 + Number.EPSILON),
      VW = (rr, Wr) => {
        const or = rr < 0 ? -1 : 1;
        let mr = 0,
          xr = 1,
          Vr = 1,
          Zr = 0,
          dr = rr = Math.abs(rr);
        for (;;) {
          const rr = Math.floor(dr),
            Rr = rr * Vr + mr,
            gr = rr * Zr + xr;
          if (gr > Wr) return {
            num: or * Vr,
            den: Zr
          };
          if (mr = Vr, xr = Zr, Vr = Rr, Zr = gr, dr = 1 / (dr - rr), !isFinite(dr)) break
        }
        return {
          num: or * Vr,
          den: Zr
        }
      };
    class ZW {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(rr) {
        return this.currentPromise = this.currentPromise.then(rr)
      }
    }
    let dW = null;
    const RW = () => null !== dW ? dW : dW = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let gW = null;
    const XW = () => null !== gW ? gW : gW = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let nW = null;
    const SW = () => null !== nW ? nW : nW = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const EW = rr => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${rr} is not available in this environment.` : `${rr} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      BW = rr => rr instanceof DOMException && "QuotaExceededError" === rr.name && /reclaimed/i.test(rr.message),
      NW = (async () => {})().constructor,
      UW = rr => rr instanceof NW || rr instanceof Promise || "function" === typeof rr?.then,
      zW = (rr, Wr) => -1 !== rr ? rr : Wr,
      DW = function*(rr) {
        for (const Wr in rr) {
          const or = rr[Wr];
          void 0 !== or && (yield {
            key: Wr,
            value: or
          })
        }
      },
      pW = rr => {
        switch (rr.toLowerCase()) {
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
      KW = rr => {
        let Wr = "";
        for (let or = 0; or < rr.length; or++) Wr += String.fromCharCode(rr[or]);
        return btoa(Wr)
      },
      LW = (rr, Wr) => {
        if (rr.length !== Wr.length) return !1;
        for (let or = 0; or < rr.length; or++)
          if (rr[or] !== Wr[or]) return !1;
        return !0
      },
      lW = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      QW = rr => "number" === typeof rr && !Number.isNaN(rr),
      FW = (rr, Wr) => {
        if (Wr.includes("://")) return Wr;
        if (rr.includes("://")) {
          const Wr = rr.indexOf("?"); - 1 !== Wr && (rr = rr.slice(0, Wr))
        }
        let or;
        if (Wr.startsWith("/")) {
          const mr = rr.indexOf("://");
          if (-1 === mr) or = Wr;
          else {
            const xr = rr.indexOf("/", mr + 3);
            or = -1 === xr ? rr + Wr : rr.slice(0, xr) + Wr
          }
        } else {
          const mr = rr.lastIndexOf("/");
          or = -1 === mr ? Wr : rr.slice(0, mr + 1) + Wr
        }
        let mr = "";
        const xr = or.indexOf("://");
        if (-1 !== xr) {
          const rr = or.indexOf("/", xr + 3); - 1 !== rr && (mr = or.slice(0, rr), or = or.slice(rr))
        }
        const Vr = or.split("/"),
          Zr = [];
        for (const dr of Vr) ".." === dr ? Zr.pop() : "." !== dr && Zr.push(dr);
        return mr + Zr.join("/")
      },
      aW = (rr, Wr) => {
        let or = -1,
          mr = 1 / 0;
        for (let xr = 0; xr < rr.length; xr++) {
          const Vr = Wr(rr[xr]);
          Vr < mr && (mr = Vr, or = xr)
        }
        return or
      },
      CW = (rr, Wr) => {
        let or = -1,
          mr = -1 / 0;
        for (let xr = 0; xr < rr.length; xr++) {
          const Vr = Wr(rr[xr]);
          Vr > mr && (mr = Vr, or = xr)
        }
        return or
      },
      AW = rr => {
        mr(Number.isInteger(rr.num)), mr(Number.isInteger(rr.den)), mr(0 !== rr.den);
        let Wr = Math.abs(rr.num),
          or = Math.abs(rr.den);
        for (; 0 !== or;) {
          const rr = Wr % or;
          Wr = or, or = rr
        }
        const xr = Wr || 1;
        return {
          num: rr.num / xr,
          den: rr.den / xr
        }
      },
      fW = (rr, Wr) => {
        if ("object" !== typeof rr || !rr) throw new TypeError(`${Wr} must be an object.`);
        if (!Number.isInteger(rr.left) || rr.left < 0) throw new TypeError(`${Wr}.left must be a non-negative integer.`);
        if (!Number.isInteger(rr.top) || rr.top < 0) throw new TypeError(`${Wr}.top must be a non-negative integer.`);
        if (!Number.isInteger(rr.width) || rr.width < 0) throw new TypeError(`${Wr}.width must be a non-negative integer.`);
        if (!Number.isInteger(rr.height) || rr.height < 0) throw new TypeError(`${Wr}.height must be a non-negative integer.`)
      };
    let wW, OW = 1;
    const kW = new Map,
      hW = new Map,
      cW = () => "undefined" === typeof window,
      bW = () => {
        const rr = new Map,
          Wr = new Map;
        self.onmessage = or => {
          const mr = or.data;
          switch (mr.type) {
            case "set-timeout": {
              const Wr = setTimeout((() => {
                rr.delete(mr.timerId), self.postMessage({
                  type: "fire",
                  timerId: mr.timerId
                })
              }), mr.delay);
              rr.set(mr.timerId, Wr)
            }
            break;
            case "set-interval": {
              const rr = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: mr.timerId
                })
              }), mr.delay);
              Wr.set(mr.timerId, rr)
            }
            break;
            case "clear-timeout": {
              const Wr = rr.get(mr.timerId);
              void 0 !== Wr && (clearTimeout(Wr), rr.delete(mr.timerId))
            }
            break;
            case "clear-interval": {
              const rr = Wr.get(mr.timerId);
              void 0 !== rr && (clearInterval(rr), Wr.delete(mr.timerId))
            }
          }
        }
      },
      GW = () => {
        if (wW) return wW;
        const rr = `(${bW.toString()})();`,
          Wr = URL.createObjectURL(new Blob([rr], {
            type: "text/javascript"
          }));
        return wW = new Worker(Wr), URL.revokeObjectURL(Wr), wW.onmessage = rr => {
          const Wr = rr.data,
            or = kW.get(Wr.timerId);
          if (or) return kW.delete(Wr.timerId), void or();
          const mr = hW.get(Wr.timerId);
          mr && mr()
        }, wW
      },
      tW = (rr, Wr) => {
        if (cW()) return {
          id: setInterval(rr, Wr)
        };
        const or = OW++;
        return hW.set(or, (() => {
          rr()
        })), GW().postMessage({
          type: "set-interval",
          timerId: or,
          delay: Wr
        }), {
          id: or
        }
      },
      eW = rr => {
        cW() ? clearInterval(rr.id) : (mr("number" === typeof rr.id), hW.delete(rr.id), GW().postMessage({
          type: "clear-interval",
          timerId: rr.id
        }))
      },
      IW = rr => new Promise((Wr => setTimeout(Wr, rr))),
      vW = rr => Array.isArray(rr) ? rr : [rr];
    class MW {
      constructor() {
        this._listeners = new Map
      }
      on(rr, Wr, or) {
        this._listeners.has(rr) || this._listeners.set(rr, new Set);
        const mr = {
          Fn: Wr,
          once: or?.once ?? !1
        };
        return this._listeners.get(rr).add(mr), () => {
          this._listeners.get(rr)?.delete(mr)
        }
      }
      _emit() {
        for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
        const [mr, xr] = Wr, Vr = this._listeners.get(mr);
        if (Vr)
          for (const dr of Vr) {
            try {
              dr.Fn(xr)
            } catch (Zr) {
              console.error(Zr)
            }
            dr.once && Vr.delete(dr)
          }
      }
    }
    const JW = rr => null !== rr && "object" === typeof rr && Object.getPrototypeOf(rr) === Object.prototype && Object.values(rr).every((rr => "string" === typeof rr))
  },
  41003: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => eo,
      e: () => Io,
      f: () => to,
      h: () => bo,
      j: () => Mo
    });
    var mr = or(41006),
      xr = or(41020);
    var Vr;
    ! function(rr) {
      rr[rr.FrameCount = 1] = "FrameCount", rr[rr.FileSize = 2] = "FileSize", rr[rr.Toc = 4] = "Toc"
    }(Vr || (Vr = {}));
    var Zr = or(41036),
      dr = or(40988);
    class Rr {
      constructor(rr, Wr, or, mr, xr) {
        this.bytes = rr, this.view = Wr, this.offset = or, this.start = mr, this.end = xr, this.bufferPos = mr - or
      }
      static tempFromBytes(rr) {
        return new Rr(rr, (0, dr.td)(rr), 0, 0, rr.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(rr) {
        this.bufferPos = rr - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(rr) {
        this.bufferPos += rr
      }
      slice(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - rr;
        if (rr < this.start || rr + Wr > this.end) throw new RangeError("Slicing outside of original slice.");
        return new Rr(this.bytes, this.view, this.offset, rr, rr + Wr)
      }
    }
    const gr = (rr, Wr) => {
        if (rr.filePos < rr.start || rr.filePos + Wr > rr.end) throw new RangeError(`Tried reading [${rr.filePos}, ${rr.filePos+Wr}), but slice is [${rr.start}, ${rr.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      Xr = (rr, Wr) => {
        gr(rr, Wr);
        const or = rr.bytes.subarray(rr.bufferPos, rr.bufferPos + Wr);
        return rr.bufferPos += Wr, or
      };
    var nr, Sr;
    ! function(rr) {
      rr[rr.Unsynchronisation = 128] = "Unsynchronisation", rr[rr.ExtendedHeader = 64] = "ExtendedHeader", rr[rr.ExperimentalIndicator = 32] = "ExperimentalIndicator", rr[rr.Footer = 16] = "Footer"
    }(nr || (nr = {})),
    function(rr) {
      rr[rr.ISO_8859_1 = 0] = "ISO_8859_1", rr[rr.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", rr[rr.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", rr[rr.UTF_8 = 3] = "UTF_8"
    }(Sr || (Sr = {}));
    var Er = or(40994);
    class Br {
      constructor(rr) {
        this.mutex = new dr.b, this.trackTimestampInfo = new WeakMap, this.output = rr
      }
      onTrackClose(rr) {}
      validateTimestamp(rr, Wr, or) {
        let mr = this.trackTimestampInfo.get(rr);
        if (mr) {
          if (or && (mr.maxTimestampBeforeLastKeyPacket = mr.maxTimestamp), null !== mr.maxTimestampBeforeLastKeyPacket && Wr < mr.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${Wr}s, but largest timestamp is ${mr.maxTimestampBeforeLastKeyPacket}s.`);
          mr.maxTimestamp = Math.max(mr.maxTimestamp, Wr)
        } else {
          if (!or) throw new Error("First packet must be a key packet.");
          mr = {
            maxTimestamp: Wr,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(rr, mr)
        }
      }
    }
    var Nr = or(41029),
      Ur = or(41014);
    var zr = or(41052),
      Dr = or(41043);
    class pr {
      constructor(rr) {
        this.writer = rr, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(rr) {
        this.helperView.setUint32(0, rr, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(rr) {
        this.helperView.setUint32(0, Math.floor(rr / 2 ** 32), !1), this.helperView.setUint32(4, rr, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(rr) {
        for (let Wr = 0; Wr < rr.length; Wr++) this.helperView.setUint8(Wr % 8, rr.charCodeAt(Wr)), Wr % 8 === 7 && this.writer.write(this.helper);
        rr.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, rr.length % 8))
      }
      writeBox(rr) {
        if (this.offsets.set(rr, this.writer.getPos()), rr.contents && !rr.children) this.writeBoxHeader(rr, rr.size ?? rr.contents.byteLength + 8), this.writer.write(rr.contents);
        else {
          const Wr = this.writer.getPos();
          if (this.writeBoxHeader(rr, 0), rr.contents && this.writer.write(rr.contents), rr.children)
            for (const xr of rr.children) xr && this.writeBox(xr);
          const or = this.writer.getPos(),
            mr = rr.size ?? or - Wr;
          this.writer.seek(Wr), this.writeBoxHeader(rr, mr), this.writer.seek(or)
        }
      }
      writeBoxHeader(rr, Wr) {
        this.writeU32(rr.largeSize ? 1 : Wr), this.writeAscii(rr.type), rr.largeSize && this.writeU64(Wr)
      }
      measureBoxHeader(rr) {
        return 8 + (rr.largeSize ? 8 : 0)
      }
      patchBox(rr) {
        const Wr = this.offsets.get(rr);
        (0, dr.K)(void 0 !== Wr);
        const or = this.writer.getPos();
        this.writer.seek(Wr), this.writeBox(rr), this.writer.seek(or)
      }
      measureBox(rr) {
        if (rr.contents && !rr.children) {
          return this.measureBoxHeader(rr) + rr.contents.byteLength
        } {
          let Wr = this.measureBoxHeader(rr);
          if (rr.contents && (Wr += rr.contents.byteLength), rr.children)
            for (const or of rr.children) or && (Wr += this.measureBox(or));
          return Wr
        }
      }
    }
    const Kr = new Uint8Array(8),
      Lr = new DataView(Kr.buffer),
      lr = rr => [(rr % 256 + 256) % 256],
      Qr = rr => (Lr.setUint16(0, rr, !1), [Kr[0], Kr[1]]),
      Fr = rr => (Lr.setInt16(0, rr, !1), [Kr[0], Kr[1]]),
      ar = rr => (Lr.setUint32(0, rr, !1), [Kr[1], Kr[2], Kr[3]]),
      Cr = rr => (Lr.setUint32(0, rr, !1), [Kr[0], Kr[1], Kr[2], Kr[3]]),
      Ar = rr => (Lr.setInt32(0, rr, !1), [Kr[0], Kr[1], Kr[2], Kr[3]]),
      fr = rr => (Lr.setUint32(0, Math.floor(rr / 2 ** 32), !1), Lr.setUint32(4, rr, !1), [Kr[0], Kr[1], Kr[2], Kr[3], Kr[4], Kr[5], Kr[6], Kr[7]]),
      wr = rr => (Lr.setInt32(0, Math.floor(rr / 2 ** 32), !1), Lr.setUint32(4, rr, !1), [Kr[0], Kr[1], Kr[2], Kr[3], Kr[4], Kr[5], Kr[6], Kr[7]]),
      Or = rr => (Lr.setInt16(0, 256 * rr, !1), [Kr[0], Kr[1]]),
      kr = rr => (Lr.setInt32(0, 65536 * rr, !1), [Kr[0], Kr[1], Kr[2], Kr[3]]),
      hr = rr => (Lr.setInt32(0, 2 ** 30 * rr, !1), [Kr[0], Kr[1], Kr[2], Kr[3]]),
      cr = (rr, Wr) => {
        const or = [];
        let mr = rr;
        do {
          let rr = 127 & mr;
          mr >>= 7, or.length > 0 && (rr |= 128), or.push(rr), void 0 !== Wr && Wr--
        } while (mr > 0 || Wr);
        return or.reverse()
      },
      br = function(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const or = Array(rr.length).fill(null).map(((Wr, or) => rr.charCodeAt(or)));
        return Wr && or.push(0), or
      },
      Gr = rr => [kr(rr[0]), kr(rr[1]), hr(rr[2]), kr(rr[3]), kr(rr[4]), hr(rr[5]), kr(rr[6]), kr(rr[7]), hr(rr[8])],
      tr = (rr, Wr, or) => ({
        type: rr,
        contents: Wr && new Uint8Array(Wr.flat(10)),
        children: or
      }),
      er = (rr, Wr, or, mr, xr) => tr(rr, [lr(Wr), ar(or), mr ?? []], xr),
      Ir = () => tr("styp", [br("iso5"), Cr(0), br("iso5"), br("iso6"), br("mp41"), br("cmfc"), br("dash")]),
      vr = (rr, Wr) => {
        const or = Math.max(0, rr.minWrittenTimestamp);
        let mr = Math.max(0, rr.maxWrittenEndTimestamp - or);
        return Number.isFinite(mr) || (mr = 0), er("sidx", 1, 0, [Cr(1), Cr(no), fr(Eo(or, no)), fr(0), Qr(0), Qr(1), Cr(2147483647 & Wr), Cr(Eo(mr, no)), Cr(0)])
      },
      Mr = rr => ({
        type: "mdat",
        largeSize: rr
      }),
      Jr = rr => tr("moov", void 0, [qr(rr.creationTime, rr.trackDatas), ...rr.trackDatas.map((Wr => Hr(Wr, rr.creationTime))), rr.isFragmented ? OW(rr.trackDatas) : null, uW(rr)]),
      qr = (rr, Wr) => {
        const or = Math.max(0, ...Wr.map((rr => Math.max(0, Eo(Bo(rr), no) + Eo(rr.startTimestampOffset ?? 0, no))))),
          mr = Math.max(0, ...Wr.map((rr => rr.track.id))) + 1,
          xr = !(0, dr._b)(rr) || !(0, dr._b)(or),
          Vr = xr ? fr : Cr;
        return er("mvhd", +xr, 0, [Vr(rr), Vr(rr), Cr(no), Vr(or), kr(1), Or(1), Array(10).fill(0), Gr(dr.j), Array(24).fill(0), Cr(mr)])
      },
      Hr = (rr, Wr) => {
        const or = So(rr),
          mr = null !== rr.startTimestampOffset && 0 !== rr.startTimestampOffset;
        return tr("trak", void 0, [ur(rr, Wr), mr ? Tr(rr) : null, Yr(rr, Wr), void 0 !== or.name ? tr("udta", void 0, [tr("name", [...dr.od.encode(or.name)])]) : null])
      },
      ur = (rr, Wr) => {
        const or = Math.max(0, Eo(Bo(rr), no) + Eo(rr.startTimestampOffset ?? 0, no)),
          mr = !(0, dr._b)(Wr) || !(0, dr._b)(or),
          xr = mr ? fr : Cr;
        let Vr;
        if ("video" === rr.type && rr.track.metadata.transformationMatrix) Vr = rr.track.metadata.transformationMatrix;
        else if ("video" === rr.type) {
          const {
            rotation: Wr,
            flip: or
          } = rr.track.metadata, mr = (0, dr.uc)((0, dr.Pc)(Wr ?? 0), (0, dr.Xc)(or ? -1 : 1, 1));
          Vr = (0, dr.X)(mr, rr.info.width, rr.info.height)
        } else Vr = dr.j;
        let Zr = 2;
        !1 !== rr.track.metadata.disposition?.default && (Zr |= 1);
        const Rr = "video" === rr.type ? 0 : "audio" === rr.type ? 1 : "subtitle" === rr.type ? 2 : (0, dr.I)(rr);
        return er("tkhd", +mr, Zr, [xr(Wr), xr(Wr), Cr(rr.track.id), Cr(0), xr(or), Array(8).fill(0), Qr(0), Qr(Rr), Or("audio" === rr.type ? 1 : 0), Qr(0), Gr(Vr), kr("video" === rr.type ? rr.info.width : 0), kr("video" === rr.type ? rr.info.height : 0)])
      },
      Tr = rr => {
        const Wr = rr.startTimestampOffset;
        if ((0, dr.K)(null !== Wr), Wr > 0) {
          const or = Eo(Wr, no),
            mr = Eo(Bo(rr), no),
            xr = !(0, dr._b)(or) || !(0, dr._b)(mr),
            Vr = xr ? fr : Cr,
            Zr = xr ? wr : Ar;
          return tr("edts", void 0, [er("elst", xr ? 1 : 0, 0, [Cr(2), Vr(or), Zr(-1), kr(1), Vr(mr), Zr(0), kr(1)])])
        } {
          const or = Eo(-Wr, rr.timescale),
            mr = Math.max(0, Eo(Bo(rr), no) + Eo(Wr, no)),
            xr = !(0, dr.Ob)(or) || !(0, dr._b)(mr),
            Vr = xr ? fr : Cr,
            Zr = xr ? wr : Ar;
          return tr("edts", void 0, [er("elst", xr ? 1 : 0, 0, [Cr(1), Vr(mr), Zr(or), kr(1)])])
        }
      },
      Yr = (rr, Wr) => tr("mdia", void 0, [sr(rr, Wr), Pr(!0, yr[rr.type], ir[rr.type]), jr(rr)]),
      sr = (rr, Wr) => {
        const or = Eo(Bo(rr), rr.timescale),
          mr = !(0, dr._b)(Wr) || !(0, dr._b)(or),
          xr = mr ? fr : Cr;
        return er("mdhd", +mr, 0, [xr(Wr), xr(Wr), Cr(rr.timescale), xr(or), Qr(Zo(rr.track.metadata.languageCode ?? dr.A)), Qr(0)])
      },
      yr = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      ir = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      Pr = function(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return er("hdlr", 0, 0, [rr ? br("mhlr") : Cr(0), br(Wr), br(mr), Cr(0), Cr(0), br(or, !0)])
      },
      jr = rr => tr("minf", void 0, [rW[rr.type](), WW(), xW(rr)]),
      rW = {
        video: () => er("vmhd", 0, 1, [Qr(0), Qr(0), Qr(0), Qr(0)]),
        audio: () => er("smhd", 0, 0, [Qr(0), Qr(0)]),
        subtitle: () => er("nmhd", 0, 0)
      },
      WW = () => tr("dinf", void 0, [oW()]),
      oW = () => er("dref", 0, 0, [Cr(1)], [mW()]),
      mW = () => er("url ", 0, 1),
      xW = rr => {
        const Wr = rr.compositionTimeOffsetTable.length > 1 || rr.compositionTimeOffsetTable.some((rr => 0 !== rr.sampleCompositionTimeOffset));
        return tr("stbl", void 0, [VW(rr), QW(rr), Wr ? fW(rr) : null, Wr ? wW(rr) : null, aW(rr), CW(rr), AW(rr), FW(rr)])
      },
      VW = rr => {
        let Wr;
        if ("video" === rr.type) Wr = ZW(ro(rr.track.source._codec, rr.info.decoderConfig.codec), rr);
        else if ("audio" === rr.type) {
          const or = oo(rr.track.source._codec, rr.info.decoderConfig.codec, rr.muxer.isQuickTime);
          (0, dr.K)(or), Wr = nW(or, rr)
        } else "subtitle" === rr.type && (Wr = lW(xo[rr.track.source._codec], rr));
        return (0, dr.K)(Wr), er("stsd", 0, 0, [Cr(1)], [Wr])
      },
      ZW = (rr, Wr) => tr(rr, [Array(6).fill(0), Qr(1), Qr(0), Qr(0), Array(12).fill(0), Qr(Wr.info.width), Qr(Wr.info.height), Cr(4718592), Cr(4718592), Cr(0), Qr(1), lr(Dr.d.length), br(Dr.d), Array(31 - Dr.d.length).fill(0), Qr(Wr.info.hasAlphaChannel ? 32 : 24), Fr(65535)], [Wo[Wr.track.source._codec]?.(Wr) ?? null, RW(Wr), (0, dr.eb)(Wr.info.decoderConfig.colorSpace) ? null : gW(Wr), dW(Wr)]),
      dW = rr => 0 === rr.avgBitrate && 0 === rr.maxBitrate ? null : tr("btrt", [Cr(0), Cr(rr.maxBitrate), Cr(rr.avgBitrate)]),
      RW = rr => rr.info.pixelAspectRatio.num === rr.info.pixelAspectRatio.den ? null : tr("pasp", [Cr(rr.info.pixelAspectRatio.num), Cr(rr.info.pixelAspectRatio.den)]),
      gW = rr => {
        const Wr = rr.info.decoderConfig.colorSpace;
        return tr("colr", [br(rr.muxer.isQuickTime ? "nclc" : "nclx"), Qr(null != Wr?.primaries ? dr.c[Wr.primaries] : 2), Qr(null != Wr?.transfer ? dr.v[Wr.transfer] : 2), Qr(null != Wr?.matrix ? dr.n[Wr.matrix] : 2), rr.muxer.isQuickTime ? [] : lr((Wr?.fullRange ? 1 : 0) << 7)])
      },
      XW = rr => {
        if (!rr.info.decoderConfig) return null;
        const Wr = rr.info.decoderConfig,
          or = Wr.codec.split("."),
          mr = Number(or[1]),
          xr = Number(or[2]),
          Vr = (Number(or[3]) << 4) + ((or[4] ? Number(or[4]) : 1) << 1) + (or[8] ? Number(or[8]) : Number(Wr.colorSpace?.fullRange ?? 0)),
          Zr = or[5] ? Number(or[5]) : Wr.colorSpace?.primaries ? dr.c[Wr.colorSpace.primaries] : 1,
          Rr = or[6] ? Number(or[6]) : Wr.colorSpace?.transfer ? dr.v[Wr.colorSpace.transfer] : 1,
          gr = or[7] ? Number(or[7]) : Wr.colorSpace?.matrix ? dr.n[Wr.colorSpace.matrix] : 1;
        return er("vpcC", 1, 0, [lr(mr), lr(xr), lr(Vr), lr(Zr), lr(Rr), lr(gr), Qr(0)])
      },
      nW = (rr, Wr) => {
        let or, mr = 0,
          Vr = 16;
        const Zr = xr.m.includes(Wr.track.source._codec);
        if (Zr) {
          const rr = Wr.track.source._codec,
            {
              sampleSize: or
            } = (0, xr.N)(rr);
          Vr = 8 * or, Vr > 16 && (mr = 1)
        }
        if (Wr.muxer.isQuickTime && (mr = 1), 0 === mr) or = [Array(6).fill(0), Qr(1), Qr(mr), Qr(0), Cr(0), Qr(Wr.info.numberOfChannels), Qr(Vr), Qr(0), Qr(0), Qr(Wr.info.sampleRate < 65536 ? Wr.info.sampleRate : 0), Qr(0)];
        else {
          const rr = Zr ? 0 : -2;
          or = [Array(6).fill(0), Qr(1), Qr(mr), Qr(0), Cr(0), Qr(Wr.info.numberOfChannels), Qr(Math.min(Vr, 16)), Fr(rr), Qr(0), Qr(Wr.info.sampleRate < 65536 ? Wr.info.sampleRate : 0), Qr(0), Zr ? [Cr(1), Cr(Vr / 8), Cr(Wr.info.numberOfChannels * Vr / 8)] : [Cr(0), Cr(0), Cr(0)], Cr(2)]
        }
        return tr(rr, or, [mo(Wr.track.source._codec, Wr.muxer.isQuickTime)?.(Wr) ?? null, dW(Wr)])
      },
      SW = rr => {
        let Wr;
        switch (rr.track.source._codec) {
          case "aac":
            Wr = 64;
            break;
          case "mp3":
            Wr = 107;
            break;
          case "vorbis":
            Wr = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${rr.track.source._codec}`)
        }
        let or = [...lr(Wr), ...lr(21), ...ar(0), ...Cr(rr.maxBitrate), ...Cr(rr.avgBitrate)];
        if (rr.info.decoderConfig.description) {
          const Wr = (0, dr.xd)(rr.info.decoderConfig.description);
          or = [...or, ...lr(5), ...cr(Wr.byteLength), ...Wr]
        }
        return or = [...Qr(1), ...lr(0), ...lr(4), ...cr(or.length), ...or, ...lr(6), ...lr(1), ...lr(2)], or = [...lr(3), ...cr(or.length), ...or], er("esds", 0, 0, or)
      },
      EW = rr => tr("wave", void 0, [BW(rr), NW(rr), tr("\0\0\0\0")]),
      BW = rr => tr("frma", [br(oo(rr.track.source._codec, rr.info.decoderConfig.codec, rr.muxer.isQuickTime))]),
      NW = rr => {
        const {
          littleEndian: Wr
        } = (0, xr.N)(rr.track.source._codec);
        return tr("enda", [Qr(+Wr)])
      },
      UW = rr => {
        let Wr = rr.info.numberOfChannels,
          or = 3840,
          mr = rr.info.sampleRate,
          xr = 0,
          Vr = 0,
          Zr = new Uint8Array(0);
        const Rr = rr.info.decoderConfig?.description;
        if (Rr) {
          (0, dr.K)(Rr.byteLength >= 18);
          const rr = (0, dr.xd)(Rr),
            gr = (0, Nr.db)(rr);
          Wr = gr.outputChannelCount, or = gr.preSkip, mr = gr.inputSampleRate, xr = gr.outputGain, Vr = gr.channelMappingFamily, gr.channelMappingTable && (Zr = gr.channelMappingTable)
        }
        return tr("dOps", [lr(0), lr(Wr), Qr(or), Cr(mr), Fr(xr), lr(Vr), ...Zr])
      },
      zW = rr => {
        const Wr = rr.info.decoderConfig?.description;
        (0, dr.K)(Wr);
        const or = (0, dr.xd)(Wr);
        return er("dfLa", 0, 0, [...or.subarray(4)])
      },
      DW = rr => {
        const {
          littleEndian: Wr,
          sampleSize: or
        } = (0, xr.N)(rr.track.source._codec);
        return er("pcmC", 0, 0, [lr(+Wr), lr(8 * or)])
      },
      pW = rr => {
        (0, dr.K)(rr.info.primingPacket);
        const Wr = (0, Nr._)(rr.info.primingPacket.data);
        if (!Wr) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const or = new Uint8Array(3),
          mr = new Ur.c(or);
        return mr.writeBits(2, Wr.fscod), mr.writeBits(5, Wr.bsid), mr.writeBits(3, Wr.bsmod), mr.writeBits(3, Wr.acmod), mr.writeBits(1, Wr.lfeon), mr.writeBits(5, Wr.bitRateCode), mr.writeBits(5, 0), tr("dac3", [...or])
      },
      KW = rr => {
        (0, dr.K)(rr.info.primingPacket);
        const Wr = (0, Nr.bb)(rr.info.primingPacket.data);
        if (!Wr) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let or = 16;
        for (const Zr of Wr.substreams) or += 23, Zr.numDepSub > 0 ? or += 9 : or += 1;
        const mr = Math.ceil(or / 8),
          xr = new Uint8Array(mr),
          Vr = new Ur.c(xr);
        Vr.writeBits(13, Wr.dataRate), Vr.writeBits(3, Wr.substreams.length - 1);
        for (const Zr of Wr.substreams) Vr.writeBits(2, Zr.fscod), Vr.writeBits(5, Zr.bsid), Vr.writeBits(1, 0), Vr.writeBits(1, 0), Vr.writeBits(3, Zr.bsmod), Vr.writeBits(3, Zr.acmod), Vr.writeBits(1, Zr.lfeon), Vr.writeBits(3, 0), Vr.writeBits(4, Zr.numDepSub), Zr.numDepSub > 0 ? Vr.writeBits(9, Zr.chanLoc) : Vr.writeBits(1, 0);
        return tr("dec3", [...xr])
      },
      LW = rr => {
        (0, dr.K)(rr.info.primingPacket);
        const Wr = (0, Nr.ab)(rr.info.primingPacket.data);
        if (!Wr) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return tr("ddts", [...(0, Nr.w)(Wr)])
      },
      lW = (rr, Wr) => tr(rr, [Array(6).fill(0), Qr(1)], [Vo[Wr.track.source._codec](Wr), dW(Wr)]),
      QW = rr => er("stts", 0, 0, [Cr(rr.timeToSampleTable.length), rr.timeToSampleTable.map((rr => [Cr(rr.sampleCount), Cr(rr.sampleDelta)]))]),
      FW = rr => {
        if (rr.samples.every((rr => "key" === rr.type))) return null;
        const Wr = [...rr.samples.entries()].filter((rr => {
          let [, Wr] = rr;
          return "key" === Wr.type
        }));
        return er("stss", 0, 0, [Cr(Wr.length), Wr.map((rr => {
          let [Wr] = rr;
          return Cr(Wr + 1)
        }))])
      },
      aW = rr => er("stsc", 0, 0, [Cr(rr.compactlyCodedChunkTable.length), rr.compactlyCodedChunkTable.map((rr => [Cr(rr.firstChunk), Cr(rr.samplesPerChunk), Cr(1)]))]),
      CW = rr => {
        if ("audio" === rr.type && rr.info.requiresPcmTransformation) {
          const {
            sampleSize: Wr
          } = (0, xr.N)(rr.track.source._codec);
          return er("stsz", 0, 0, [Cr(Wr * rr.info.numberOfChannels), Cr(rr.samples.reduce(((Wr, or) => Wr + Eo(or.duration, rr.timescale)), 0))])
        }
        return er("stsz", 0, 0, [Cr(0), Cr(rr.samples.length), rr.samples.map((rr => Cr(rr.size)))])
      },
      AW = rr => rr.finalizedChunks.length > 0 && (0, dr.hc)(rr.finalizedChunks).offset >= 2 ** 32 ? er("co64", 0, 0, [Cr(rr.finalizedChunks.length), rr.finalizedChunks.map((rr => fr(rr.offset)))]) : er("stco", 0, 0, [Cr(rr.finalizedChunks.length), rr.finalizedChunks.map((rr => Cr(rr.offset)))]),
      fW = rr => er("ctts", 1, 0, [Cr(rr.compositionTimeOffsetTable.length), rr.compositionTimeOffsetTable.map((rr => [Cr(rr.sampleCount), Ar(rr.sampleCompositionTimeOffset)]))]),
      wW = rr => {
        let Wr = 1 / 0,
          or = -1 / 0,
          mr = 1 / 0,
          xr = -1 / 0;
        (0, dr.K)(rr.compositionTimeOffsetTable.length > 0), (0, dr.K)(rr.samples.length > 0);
        for (let Zr = 0; Zr < rr.compositionTimeOffsetTable.length; Zr++) {
          const mr = rr.compositionTimeOffsetTable[Zr];
          Wr = Math.min(Wr, mr.sampleCompositionTimeOffset), or = Math.max(or, mr.sampleCompositionTimeOffset)
        }
        for (let Zr = 0; Zr < rr.samples.length; Zr++) {
          const Wr = rr.samples[Zr];
          mr = Math.min(mr, Eo(Wr.timestamp, rr.timescale)), xr = Math.max(xr, Eo(Wr.timestamp + Wr.duration, rr.timescale))
        }
        const Vr = Math.max(-Wr, 0);
        return xr >= 2 ** 31 ? null : er("cslg", 0, 0, [Ar(Vr), Ar(Wr), Ar(or), Ar(mr), Ar(xr)])
      },
      OW = rr => tr("mvex", void 0, rr.map(kW)),
      kW = rr => er("trex", 0, 0, [Cr(rr.track.id), Cr(1), Cr(0), Cr(0), Cr(0)]),
      hW = (rr, Wr) => tr("moof", void 0, [cW(rr), ...Wr.map(GW)]),
      cW = rr => er("mfhd", 0, 0, [Cr(rr)]),
      bW = rr => {
        let Wr = 0,
          or = 0;
        const mr = "delta" === rr.type;
        return or |= +mr, Wr |= mr ? 1 : 2, Wr << 24 | or << 16
      },
      GW = rr => tr("traf", void 0, [tW(rr), eW(rr), IW(rr)]),
      tW = rr => {
        (0, dr.K)(rr.currentChunk);
        let Wr = 0;
        Wr |= 8, Wr |= 16, Wr |= 32, Wr |= 131072;
        const or = rr.currentChunk.samples[1] ?? rr.currentChunk.samples[0],
          mr = {
            duration: or.timescaleUnitsToNextSample,
            size: or.size,
            flags: bW(or)
          };
        return er("tfhd", 0, 131128, [Cr(rr.track.id), Cr(mr.duration), Cr(mr.size), Cr(mr.flags)])
      },
      eW = rr => ((0, dr.K)(rr.currentChunk), er("tfdt", 1, 0, [fr(Eo(rr.currentChunk.startTimestamp, rr.timescale))])),
      IW = rr => {
        (0, dr.K)(rr.currentChunk);
        const Wr = rr.currentChunk.samples.map((rr => rr.timescaleUnitsToNextSample)),
          or = rr.currentChunk.samples.map((rr => rr.size)),
          mr = rr.currentChunk.samples.map(bW),
          xr = rr.currentChunk.samples.map((Wr => Eo(Wr.timestamp - Wr.decodeTimestamp, rr.timescale))),
          Vr = new Set(Wr),
          Zr = new Set(or),
          Rr = new Set(mr),
          gr = new Set(xr),
          Xr = 2 === Rr.size && mr[0] !== mr[1],
          nr = Vr.size > 1,
          Sr = Zr.size > 1,
          Er = !Xr && Rr.size > 1,
          Br = gr.size > 1 || [...gr].some((rr => 0 !== rr));
        let Nr = 0;
        return Nr |= 1, Nr |= 4 * +Xr, Nr |= 256 * +nr, Nr |= 512 * +Sr, Nr |= 1024 * +Er, Nr |= 2048 * +Br, er("trun", 1, Nr, [Cr(rr.currentChunk.samples.length), Cr(rr.currentChunk.offset - rr.currentChunk.moofOffset || 0), Xr ? Cr(mr[0]) : [], rr.currentChunk.samples.map(((rr, Vr) => [nr ? Cr(Wr[Vr]) : [], Sr ? Cr(or[Vr]) : [], Er ? Cr(mr[Vr]) : [], Br ? Ar(xr[Vr]) : []]))])
      },
      vW = rr => er("tfra", 1, 0, [Cr(rr.track.id), Cr(63), Cr(rr.finalizedChunks.length), rr.finalizedChunks.map((Wr => [fr(Eo(Wr.samples[0].timestamp, rr.timescale)), fr(Wr.moofOffset), Cr(Wr.trafIndex + 1), Cr(1), Cr(1)]))]),
      MW = () => er("mfro", 0, 0, [Cr(0)]),
      JW = () => tr("vtte"),
      qW = (rr, Wr, or, mr, xr) => tr("vttc", void 0, [null !== xr ? tr("vsid", [Ar(xr)]) : null, null !== or ? tr("iden", [...dr.od.encode(or)]) : null, null !== Wr ? tr("ctim", [...dr.od.encode((0, zr.d)(Wr))]) : null, null !== mr ? tr("sttg", [...dr.od.encode(mr)]) : null, tr("payl", [...dr.od.encode(rr)])]),
      HW = rr => tr("vtta", [...dr.od.encode(rr)]),
      uW = rr => {
        const Wr = [],
          or = rr.format._options.metadataFormat ?? "auto",
          mr = rr.output._metadataTags;
        if ("mdir" === or || "auto" === or && !rr.isQuickTime) {
          const rr = iW(mr);
          rr && Wr.push(rr)
        } else if ("mdta" === or) {
          const rr = PW(mr);
          rr && Wr.push(rr)
        } else("udta" === or || "auto" === or && rr.isQuickTime) && TW(Wr, rr.output._metadataTags);
        return 0 === Wr.length ? null : tr("udta", void 0, Wr)
      },
      TW = (rr, Wr) => {
        for (const {
            key: or,
            value: mr
          }
          of(0, dr.ec)(Wr)) switch (or) {
          case "title":
            rr.push(YW("\xa9nam", mr));
            break;
          case "description":
            rr.push(YW("\xa9des", mr));
            break;
          case "artist":
            rr.push(YW("\xa9ART", mr));
            break;
          case "album":
            rr.push(YW("\xa9alb", mr));
            break;
          case "albumArtist":
            rr.push(YW("albr", mr));
            break;
          case "genre":
            rr.push(YW("\xa9gen", mr));
            break;
          case "date":
            rr.push(YW("\xa9day", mr.toISOString().slice(0, 10)));
            break;
          case "comment":
            rr.push(YW("\xa9cmt", mr));
            break;
          case "lyrics":
            rr.push(YW("\xa9lyr", mr));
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
            (0, dr.I)(or)
        }
        if (Wr.raw)
          for (const or in Wr.raw) {
            const mr = Wr.raw[or];
            null == mr || 4 !== or.length || rr.some((rr => rr.type === or)) || ("string" === typeof mr ? rr.push(YW(or, mr)) : mr instanceof Uint8Array && rr.push(tr(or, Array.from(mr))))
          }
      },
      YW = (rr, Wr) => {
        const or = dr.od.encode(Wr);
        return tr(rr, [Qr(or.length), Qr(Zo("und")), Array.from(or)])
      },
      sW = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      yW = (rr, Wr) => {
        const or = [];
        for (const {
            key: mr,
            value: xr
          }
          of(0, dr.ec)(rr)) switch (mr) {
          case "title":
            or.push({
              key: Wr ? "title" : "\xa9nam",
              value: jW(xr)
            });
            break;
          case "description":
            or.push({
              key: Wr ? "description" : "\xa9des",
              value: jW(xr)
            });
            break;
          case "artist":
            or.push({
              key: Wr ? "artist" : "\xa9ART",
              value: jW(xr)
            });
            break;
          case "album":
            or.push({
              key: Wr ? "album" : "\xa9alb",
              value: jW(xr)
            });
            break;
          case "albumArtist":
            or.push({
              key: Wr ? "album_artist" : "aART",
              value: jW(xr)
            });
            break;
          case "comment":
            or.push({
              key: Wr ? "comment" : "\xa9cmt",
              value: jW(xr)
            });
            break;
          case "genre":
            or.push({
              key: Wr ? "genre" : "\xa9gen",
              value: jW(xr)
            });
            break;
          case "beatsPerMinute":
            Wr || or.push({
              key: "tmpo",
              value: tr("data", [Cr(21), Cr(0), Qr(xr)])
            });
            break;
          case "lyrics":
            or.push({
              key: Wr ? "lyrics" : "\xa9lyr",
              value: jW(xr)
            });
            break;
          case "date":
            or.push({
              key: Wr ? "date" : "\xa9day",
              value: jW(xr.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const rr of xr) "coverFront" === rr.kind && or.push({
              key: "covr",
              value: tr("data", [Cr(sW[rr.mimeType] ?? 0), Cr(0), Array.from(rr.data)])
            });
            break;
          case "trackNumber":
            if (Wr) {
              const Wr = void 0 !== rr.tracksTotal ? `${xr}/${rr.tracksTotal}` : xr.toString();
              or.push({
                key: "track",
                value: jW(Wr)
              })
            } else or.push({
              key: "trkn",
              value: tr("data", [Cr(0), Cr(0), Qr(0), Qr(xr), Qr(rr.tracksTotal ?? 0), Qr(0)])
            });
            break;
          case "discNumber":
            Wr || or.push({
              key: "disc",
              value: tr("data", [Cr(0), Cr(0), Qr(0), Qr(xr), Qr(rr.discsTotal ?? 0), Qr(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, dr.I)(mr)
        }
        if (rr.raw)
          for (const mr in rr.raw) {
            const xr = rr.raw[mr];
            null == xr || !Wr && 4 !== mr.length || or.some((rr => rr.key === mr)) || ("string" === typeof xr ? or.push({
              key: mr,
              value: jW(xr)
            }) : xr instanceof Uint8Array ? or.push({
              key: mr,
              value: tr("data", [Cr(0), Cr(0), Array.from(xr)])
            }) : xr instanceof Er.d && or.push({
              key: mr,
              value: tr("data", [Cr(sW[xr.mimeType] ?? 0), Cr(0), Array.from(xr.data)])
            }))
          }
        return or
      },
      iW = rr => {
        const Wr = yW(rr, !1);
        return 0 === Wr.length ? null : er("meta", 0, 0, void 0, [Pr(!1, "mdir", "", "appl"), tr("ilst", void 0, Wr.map((rr => tr(rr.key, void 0, [rr.value]))))])
      },
      PW = rr => {
        const Wr = yW(rr, !0);
        return 0 === Wr.length ? null : tr("meta", void 0, [Pr(!1, "mdta", ""), er("keys", 0, 0, [Cr(Wr.length)], Wr.map((rr => tr("mdta", [...dr.od.encode(rr.key)])))), tr("ilst", void 0, Wr.map(((rr, Wr) => {
          const or = String.fromCharCode(...Cr(Wr + 1));
          return tr(or, void 0, [rr.value])
        })))])
      },
      jW = rr => tr("data", [Cr(1), Cr(0), ...dr.od.encode(rr)]),
      ro = (rr, Wr) => {
        switch (rr) {
          case "avc":
            return Wr.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return Wr
        }
      },
      Wo = {
        avc: rr => rr.info.decoderConfig && tr("avcC", [...(0, dr.xd)(rr.info.decoderConfig.description)]),
        hevc: rr => rr.info.decoderConfig && tr("hvcC", [...(0, dr.xd)(rr.info.decoderConfig.description)]),
        vp8: XW,
        vp9: XW,
        av1: rr => tr("av1C", (0, xr.D)(rr.info.decoderConfig.codec)),
        prores: null
      },
      oo = (rr, Wr, or) => {
        switch (rr) {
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
            return Wr
        }
        if (or) switch (rr) {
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
        } else switch (rr) {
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
      mo = (rr, Wr) => {
        switch (rr) {
          case "aac":
          case "mp3":
          case "vorbis":
            return SW;
          case "opus":
            return UW;
          case "flac":
            return zW;
          case "ac3":
            return pW;
          case "eac3":
            return KW;
          case "dts":
            return LW
        }
        if (Wr) switch (rr) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return EW
        } else switch (rr) {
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
            return DW
        }
        return null
      },
      xo = {
        webvtt: "wvtt"
      },
      Vo = {
        webvtt: rr => tr("vttC", [...dr.od.encode(rr.info.config.description)])
      },
      Zo = rr => {
        (0, dr.K)(3 === rr.length);
        let Wr = 0;
        for (let or = 0; or < 3; or++) Wr <<= 5, Wr += rr.charCodeAt(or) - 96;
        return Wr
      };
    var Ro = or(41061),
      go = or(41064);
    const Xo = rr => {
        const Wr = rr.filePos,
          or = Xr(rr, 9),
          mr = new Ur.c(or);
        if (4095 !== mr.readBits(12)) return null;
        mr.skipBits(1);
        if (0 !== mr.readBits(2)) return null;
        const xr = mr.readBits(1),
          Vr = mr.readBits(2) + 1,
          Zr = mr.readBits(4);
        if (15 === Zr) return null;
        mr.skipBits(1);
        const dr = mr.readBits(3);
        if (0 === dr) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        mr.skipBits(1), mr.skipBits(1), mr.skipBits(1), mr.skipBits(1);
        const Rr = mr.readBits(13);
        mr.skipBits(11);
        const gr = mr.readBits(2) + 1;
        if (1 !== gr) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let nr = null;
        return 1 === xr ? rr.filePos -= 2 : nr = mr.readBits(16), {
          objectType: Vr,
          samplingFrequencyIndex: Zr,
          channelConfiguration: dr,
          frameLength: Rr,
          numberOfAacFrames: gr,
          crcCheck: nr,
          startPos: Wr
        }
      },
      no = 57600,
      So = rr => {
        const Wr = {},
          or = rr.track;
        return void 0 !== or.metadata.name && (Wr.name = or.metadata.name), Wr
      },
      Eo = function(rr, Wr) {
        const or = rr * Wr;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(or) : or
      },
      Bo = rr => {
        if (0 === rr.samples.length) return 0;
        let Wr = 1 / 0,
          or = -1 / 0;
        for (let mr = 0; mr < rr.samples.length; mr++) {
          const xr = rr.samples[mr];
          xr.timestamp < Wr && (Wr = xr.timestamp), xr.timestamp + xr.duration > or && (or = xr.timestamp + xr.duration)
        }
        return Wr === 1 / 0 ? 0 : or - Wr
      };
    class No extends Br {
      constructor(rr, Wr) {
        super(rr), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new go.b, this.auxWriter = new Ro.e(this.auxTarget, !1), this.auxBoxWriter = new pr(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, dr.Fc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = Wr, this.formatOptions = {
          ...Wr._options
        }, this.isQuickTime = Wr instanceof Io, this.isCmaf = Wr instanceof eo, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (Wr instanceof eo ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const rr = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((rr => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : rr instanceof go.b)), this.boxWriter = new pr(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof go.b && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const rr = await this.output._getInitTarget(),
            Wr = new Ro.e(rr, !0);
          Wr.start(), this.initWriter = Wr, this.initBoxWriter = new pr(Wr)
        }
        const Wr = this.output.tracks.some((rr => rr.isVideoTrack() && "avc" === rr.source._codec));
        {
          const rr = this.initBoxWriter ?? this.boxWriter;
          if ((0, dr.K)(rr), this.formatOptions.onFtyp && rr.writer.startTrackingWrites(), rr.writeBox((rr => {
              const Wr = 512;
              return rr.isQuickTime ? tr("ftyp", [br("qt  "), Cr(Wr), br("qt  ")]) : rr.fragmented ? rr.cmaf ? tr("ftyp", [br("iso5"), Cr(Wr), br("iso5"), br("iso6"), br("mp41"), br("cmfc"), br("dash")]) : tr("ftyp", [br("iso5"), Cr(Wr), br("iso5"), br("iso6"), br("mp41")]) : tr("ftyp", [br("isom"), Cr(Wr), br("isom"), rr.holdsAvc ? br("avc1") : [], br("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: Wr,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: Wr,
              start: or
            } = rr.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(Wr, or)
          }
          this.ftypSize = rr.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const or of this.output.tracks)
            if (void 0 === or.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, dr.K)(this.writer), (0, dr.K)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = Mr(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const or of this.output.tracks) or.isVideoTrack() && or.metadata.decoderConfig ? this.getVideoTrackData(or, or.metadata.primingPacket ?? null, {
          decoderConfig: or.metadata.decoderConfig
        }) : or.isAudioTrack() && or.metadata.decoderConfig && this.getAudioTrackData(or, or.metadata.primingPacket ?? null, {
          decoderConfig: or.metadata.decoderConfig
        });
        rr()
      }
      allTracksAreKnown() {
        for (const rr of this.output.tracks)
          if (!rr.source._closed && !this.trackDatas.some((Wr => Wr.track === rr))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const rr = this.trackDatas.map((rr => {
          if ("video" === rr.type) return rr.info.decoderConfig.codec;
          if ("audio" === rr.type) return rr.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [rr.track.source._codec]
        }));
        return (rr => {
          let Wr = (rr.hasVideo ? "video/" : rr.hasAudio ? "audio/" : "application/") + (rr.isQuickTime ? "quicktime" : "mp4");
          rr.codecStrings.length > 0 && (Wr += `; codecs="${[...new Set(rr.codecStrings)].join(", ")}"`);
          return Wr
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((rr => "video" === rr.type)),
          hasAudio: this.trackDatas.some((rr => "audio" === rr.type)),
          codecStrings: rr
        })
      }
      getVideoTrackData(rr, Wr, or) {
        const mr = this.trackDatas.find((Wr => Wr.track === rr));
        if (mr) return mr;
        (0, xr.T)(or, rr.source._codec), (0, dr.K)(or), (0, dr.K)(or.decoderConfig);
        const Vr = {
          ...or.decoderConfig
        };
        (0, dr.K)(void 0 !== Vr.codedWidth), (0, dr.K)(void 0 !== Vr.codedHeight);
        let Zr = !1;
        if ("avc" !== rr.source._codec || Vr.description) {
          if ("hevc" === rr.source._codec && !Vr.description) {
            if (!Wr) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const rr = (0, Nr.Q)(Wr.data);
            if (!rr) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            Vr.description = (0, Nr.ib)(rr), Zr = !0
          }
        } else {
          if (!Wr) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const rr = (0, Nr.N)(Wr.data);
          if (!rr) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          Vr.description = (0, Nr.fb)(rr), Zr = !0
        }
        const Rr = (0, dr.jb)(1 / (rr.metadata.frameRate ?? no), 1e6).den,
          gr = Vr.displayAspectWidth,
          Xr = Vr.displayAspectHeight,
          nr = void 0 === gr || void 0 === Xr ? {
            num: 1,
            den: 1
          } : (0, dr.jd)({
            num: gr * Vr.codedHeight,
            den: Xr * Vr.codedWidth
          }),
          Sr = "ap4h" === Vr.codec || "ap4x" === Vr.codec,
          Er = {
            muxer: this,
            track: rr,
            type: "video",
            info: {
              width: Vr.codedWidth,
              height: Vr.codedHeight,
              pixelAspectRatio: nr,
              decoderConfig: Vr,
              requiresAnnexBTransformation: Zr,
              hasAlphaChannel: Sr
            },
            timescale: Rr,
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
            avgBitrate: rr.source._nominalBitrate ?? rr.metadata.averageBitrate ?? 0,
            maxBitrate: rr.source._nominalBitrate ?? rr.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(Er), this.trackDatas.sort(((rr, Wr) => rr.track.id - Wr.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Er
      }
      getAudioTrackData(rr, Wr, or) {
        const Vr = this.trackDatas.find((Wr => Wr.track === rr));
        if (Vr) return Vr;
        (0, xr.P)(or, rr.source._codec), (0, dr.K)(or), (0, dr.K)(or.decoderConfig);
        const Zr = {
          ...or.decoderConfig
        };
        let gr = !1;
        if ("aac" === rr.source._codec && !Zr.description) {
          if (!Wr) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const rr = Xo(Rr.tempFromBytes(Wr.data));
          if (!rr) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const or = mr.i[rr.samplingFrequencyIndex],
            xr = mr.e[rr.channelConfiguration];
          if (void 0 === or || void 0 === xr) throw new Error("Invalid ADTS frame header.");
          Zr.description = (0, mr.l)({
            objectType: rr.objectType,
            outputSampleRate: or,
            outputNumberOfChannels: xr
          }), gr = !0
        }
        if (!Wr) {
          if ("ac3" === rr.source._codec || "eac3" === rr.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === rr.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const Xr = {
          muxer: this,
          track: rr,
          type: "audio",
          info: {
            numberOfChannels: or.decoderConfig.numberOfChannels,
            sampleRate: or.decoderConfig.sampleRate,
            decoderConfig: Zr,
            requiresPcmTransformation: !this.isFragmented && xr.m.includes(rr.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: gr,
            primingPacket: Wr
          },
          timescale: Zr.sampleRate,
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
          avgBitrate: rr.source._nominalBitrate ?? rr.metadata.averageBitrate ?? 0,
          maxBitrate: rr.source._nominalBitrate ?? rr.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(Xr), this.trackDatas.sort(((rr, Wr) => rr.track.id - Wr.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Xr
      }
      getSubtitleTrackData(rr, Wr) {
        const or = this.trackDatas.find((Wr => Wr.track === rr));
        if (or) return or;
        (0, xr.Q)(Wr), (0, dr.K)(Wr), (0, dr.K)(Wr.config);
        const mr = {
          muxer: this,
          track: rr,
          type: "subtitle",
          info: {
            config: Wr.config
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
          avgBitrate: rr.source._nominalBitrate ?? rr.metadata.averageBitrate ?? 0,
          maxBitrate: rr.source._nominalBitrate ?? rr.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(mr), this.trackDatas.sort(((rr, Wr) => rr.track.id - Wr.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), mr
      }
      async addEncodedVideoPacket(rr, Wr, or) {
        const mr = await this.mutex.acquire();
        try {
          const mr = this.getVideoTrackData(rr, Wr, or);
          let xr = Wr.data;
          if (mr.info.requiresAnnexBTransformation) {
            const rr = [...(0, Nr.X)(xr)].map((rr => xr.subarray(rr.offset, rr.offset + rr.length)));
            if (0 === rr.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            xr = (0, Nr.A)(rr, 4)
          }
          this.validateTimestamp(mr.track, Wr.timestamp, "key" === Wr.type);
          const Vr = this.createSampleForTrack(mr, xr, Wr.timestamp, Wr.duration, Wr.type);
          await this.registerSample(mr, Vr)
        } finally {
          mr()
        }
      }
      async addEncodedAudioPacket(rr, Wr, or) {
        const mr = await this.mutex.acquire();
        try {
          const mr = this.getAudioTrackData(rr, Wr, or);
          let Vr = Wr.data;
          if (mr.info.requiresAdtsStripping) {
            const rr = Xo(Rr.tempFromBytes(Vr));
            if (!rr) throw new Error("Expected ADTS frame, didn't get one.");
            const Wr = null === rr.crcCheck ? 7 : 9;
            Vr = Vr.subarray(Wr)
          }
          this.validateTimestamp(mr.track, Wr.timestamp, "key" === Wr.type);
          let Zr = Wr.timestamp,
            dr = Wr.duration;
          if (mr.info.requiresPcmTransformation) {
            const rr = (0, xr.N)(mr.info.decoderConfig.codec).sampleSize * mr.info.numberOfChannels;
            if (dr = Vr.byteLength / rr / mr.info.sampleRate, null !== mr.info.expectedNextPcmPacketTimestamp) {
              const rr = Zr - mr.info.expectedNextPcmPacketTimestamp;
              if (rr < .01) Zr = mr.info.expectedNextPcmPacketTimestamp;
              else {
                const Wr = await this.padWithSilence(mr, mr.info.expectedNextPcmPacketTimestamp, rr);
                Zr = mr.info.expectedNextPcmPacketTimestamp + Wr
              }
            }
            mr.info.expectedNextPcmPacketTimestamp = Zr + dr
          }
          const gr = this.createSampleForTrack(mr, Vr, Zr, dr, Wr.type);
          await this.registerSample(mr, gr)
        } finally {
          mr()
        }
      }
      async padWithSilence(rr, Wr, or) {
        const mr = Eo(or, rr.timescale);
        if (or = mr / rr.timescale, mr > 0) {
          const {
            sampleSize: Vr,
            silentValue: Zr
          } = (0, xr.N)(rr.info.decoderConfig.codec), dr = mr * rr.info.numberOfChannels, Rr = new Uint8Array(Vr * dr).fill(Zr), gr = this.createSampleForTrack(rr, new Uint8Array(Rr.buffer), Wr, or, "key");
          await this.registerSample(rr, gr)
        }
        return or
      }
      async addSubtitleCue(rr, Wr, or) {
        const mr = await this.mutex.acquire();
        try {
          const mr = this.getSubtitleTrackData(rr, or);
          this.validateTimestamp(mr.track, Wr.timestamp, !0), "webvtt" === rr.source._codec && (mr.cueQueue.push(Wr), await this.processWebVTTCues(mr, Wr.timestamp))
        } finally {
          mr()
        }
      }
      async processWebVTTCues(rr, Wr) {
        for (; rr.cueQueue.length > 0;) {
          rr.lastCueEndTimestamp ??= Math.min(0, rr.cueQueue[0].timestamp);
          const or = new Set([]);
          for (const gr of rr.cueQueue)(0, dr.K)(gr.timestamp <= Wr), (0, dr.K)(rr.lastCueEndTimestamp <= gr.timestamp + gr.duration), or.add(Math.max(gr.timestamp, rr.lastCueEndTimestamp)), or.add(gr.timestamp + gr.duration);
          const mr = [...or].sort(((rr, Wr) => rr - Wr)),
            xr = mr[0],
            Vr = mr[1] ?? xr;
          if (Wr < Vr) break;
          if (rr.lastCueEndTimestamp < xr) {
            this.auxWriter.seek(0);
            const Wr = JW();
            this.auxBoxWriter.writeBox(Wr);
            const or = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              mr = this.createSampleForTrack(rr, or, rr.lastCueEndTimestamp, xr - rr.lastCueEndTimestamp, "key");
            await this.registerSample(rr, mr), rr.lastCueEndTimestamp = xr
          }
          this.auxWriter.seek(0);
          for (let Wr = 0; Wr < rr.cueQueue.length; Wr++) {
            const or = rr.cueQueue[Wr];
            if (or.timestamp >= Vr) break;
            zr.f.lastIndex = 0;
            const mr = zr.f.test(or.text),
              Zr = or.timestamp + or.duration;
            let dr = rr.cueToSourceId.get(or);
            if (void 0 === dr && Vr < Zr && (dr = rr.nextSourceId++, rr.cueToSourceId.set(or, dr)), or.notes) {
              const rr = HW(or.notes);
              this.auxBoxWriter.writeBox(rr)
            }
            const Rr = qW(or.text, mr ? xr : null, or.identifier ?? null, or.settings ?? null, dr ?? null);
            this.auxBoxWriter.writeBox(Rr), Zr === Vr && rr.cueQueue.splice(Wr--, 1)
          }
          const Zr = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            Rr = this.createSampleForTrack(rr, Zr, xr, Vr - xr, "key");
          await this.registerSample(rr, Rr), rr.lastCueEndTimestamp = Vr
        }
      }
      createSampleForTrack(rr, Wr, or, mr, xr) {
        return {
          timestamp: or,
          decodeTimestamp: or,
          duration: mr,
          data: Wr,
          size: Wr.byteLength,
          type: xr,
          timescaleUnitsToNextSample: Eo(mr, rr.timescale)
        }
      }
      processTimestamps(rr, Wr) {
        if (0 === rr.timestampProcessingQueue.length) return;
        if ("audio" === rr.type && rr.info.requiresPcmTransformation) {
          (0, dr.K)(!this.isFragmented), rr.startTimestampOffset ??= rr.timestampProcessingQueue[0].timestamp;
          let Wr = 0;
          for (let or = 0; or < rr.timestampProcessingQueue.length; or++) {
            const mr = rr.timestampProcessingQueue[or];
            Wr += Eo(mr.duration, rr.timescale)
          }
          if (0 === rr.timeToSampleTable.length) rr.timeToSampleTable.push({
            sampleCount: Wr,
            sampleDelta: 1
          });
          else {
            (0, dr.hc)(rr.timeToSampleTable).sampleCount += Wr
          }
          return void(rr.timestampProcessingQueue.length = 0)
        }
        const or = rr.timestampProcessingQueue.map((rr => rr.timestamp)).sort(((rr, Wr) => rr - Wr));
        this.isFragmented ? rr.startTimestampOffset ??= Math.min(or[0], 0) : rr.startTimestampOffset ??= or[0];
        for (let mr = 0; mr < rr.timestampProcessingQueue.length; mr++) {
          const Wr = rr.timestampProcessingQueue[mr];
          Wr.decodeTimestamp = or[mr];
          const xr = Eo(Wr.timestamp - Wr.decodeTimestamp, rr.timescale),
            Vr = Eo(Wr.duration, rr.timescale);
          if (null !== rr.lastTimescaleUnits) {
            (0, dr.K)(rr.lastSample);
            const or = Eo(Wr.decodeTimestamp, rr.timescale, !1),
              mr = Math.round(or - rr.lastTimescaleUnits);
            if ((0, dr.K)(mr >= 0), rr.lastTimescaleUnits += mr, rr.lastSample.timescaleUnitsToNextSample = mr, !this.isFragmented) {
              let Wr = (0, dr.hc)(rr.timeToSampleTable);
              if ((0, dr.K)(Wr), 1 === Wr.sampleCount) {
                Wr.sampleDelta = mr;
                const or = rr.timeToSampleTable[rr.timeToSampleTable.length - 2];
                or && or.sampleDelta === mr && (or.sampleCount++, rr.timeToSampleTable.pop(), Wr = or)
              } else Wr.sampleDelta !== mr && (Wr.sampleCount--, rr.timeToSampleTable.push(Wr = {
                sampleCount: 1,
                sampleDelta: mr
              }));
              Wr.sampleDelta === Vr ? Wr.sampleCount++ : rr.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: Vr
              });
              const or = (0, dr.hc)(rr.compositionTimeOffsetTable);
              (0, dr.K)(or), or.sampleCompositionTimeOffset === xr ? or.sampleCount++ : rr.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: xr
              })
            }
          } else rr.lastTimescaleUnits = Eo(Wr.decodeTimestamp, rr.timescale, !1), this.isFragmented || (rr.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: Vr
          }), rr.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: xr
          }));
          rr.lastSample = Wr
        }
        if (rr.timestampProcessingQueue.length = 0, (0, dr.K)(rr.lastSample), (0, dr.K)(null !== rr.lastTimescaleUnits), void 0 !== Wr && 0 === rr.lastSample.timescaleUnitsToNextSample) {
          (0, dr.K)("key" === Wr.type);
          const or = Eo(Wr.timestamp, rr.timescale, !1),
            mr = Math.round(or - rr.lastTimescaleUnits);
          rr.lastSample.timescaleUnitsToNextSample = mr
        }
      }
      async registerSample(rr, Wr) {
        "key" === Wr.type && this.processTimestamps(rr, Wr), rr.timestampProcessingQueue.push(Wr), this.isFragmented ? (rr.sampleQueue.push(Wr), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(rr, Wr) : await this.addSampleToTrack(rr, Wr)
      }
      async addSampleToTrack(rr, Wr) {
        if (!this.isFragmented && (rr.samples.push(Wr), "reserve" === this.fastStart)) {
          const Wr = rr.track.metadata.maximumPacketCount;
          if ((0, dr.K)(void 0 !== Wr), rr.samples.length > Wr) throw new Error(`Track #${rr.track.id} has already reached the maximum packet count (${Wr}). Either add less packets or increase the maximum packet count.`)
        }
        let or = !1;
        if (rr.currentChunk) {
          rr.currentChunk.startTimestamp = Math.min(rr.currentChunk.startTimestamp, Wr.timestamp);
          const mr = Wr.timestamp - rr.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const xr = this.trackDatas.every((or => {
              if (rr === or) return "key" === Wr.type;
              const mr = or.sampleQueue[0];
              return mr ? "key" === mr.type : or.closed
            }));
            mr >= this.minimumFragmentDuration && xr && Wr.timestamp > this.maxWrittenTimestamp && (or = !0, await this.finalizeFragment())
          } else or = mr >= .5
        } else or = !0;
        or && (rr.currentChunk && await this.finalizeCurrentChunk(rr), rr.currentChunk = {
          startTimestamp: Wr.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, dr.K)(rr.currentChunk), rr.currentChunk.samples.push(Wr), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, Wr.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, Wr.timestamp + Wr.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, Wr.timestamp))
      }
      async finalizeCurrentChunk(rr) {
        if ((0, dr.K)(!this.isFragmented), (0, dr.K)(this.writer), !rr.currentChunk) return;
        rr.finalizedChunks.push(rr.currentChunk), this.finalizedChunks.push(rr.currentChunk);
        let Wr = rr.currentChunk.samples.length;
        if ("audio" === rr.type && rr.info.requiresPcmTransformation && (Wr = rr.currentChunk.samples.reduce(((Wr, or) => Wr + Eo(or.duration, rr.timescale)), 0)), 0 !== rr.compactlyCodedChunkTable.length && (0, dr.hc)(rr.compactlyCodedChunkTable).samplesPerChunk === Wr || rr.compactlyCodedChunkTable.push({
            firstChunk: rr.finalizedChunks.length,
            samplesPerChunk: Wr
          }), "in-memory" !== this.fastStart) {
          rr.currentChunk.offset = this.writer.getPos();
          for (const Wr of rr.currentChunk.samples)(0, dr.K)(Wr.data), this.writer.write(Wr.data), Wr.data = null;
          await this.writer.flush()
        } else rr.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, dr.K)(this.isFragmented), rr || this.allTracksAreKnown()) rr: for (;;) {
          let Wr = null,
            or = 1 / 0;
          for (const xr of this.trackDatas) {
            if (!rr && 0 === xr.sampleQueue.length && !xr.closed) break rr;
            xr.sampleQueue.length > 0 && xr.sampleQueue[0].timestamp < or && (Wr = xr, or = xr.sampleQueue[0].timestamp)
          }
          if (!Wr) break;
          const mr = Wr.sampleQueue.shift();
          await this.addSampleToTrack(Wr, mr)
        }
      }
      async finalizeFragment() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, dr.K)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const rr = this.initBoxWriter ?? this.boxWriter;
          (0, dr.K)(rr), this.formatOptions.onMoov && rr.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const Wr = Jr(this);
          if (rr.writeBox(Wr), this.formatOptions.onMoov) {
            const {
              data: Wr,
              start: or
            } = rr.writer.stopTrackingWrites();
            this.formatOptions.onMoov(Wr, or)
          }
          if (this.isCmaf) {
            (0, dr.K)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new pr(this.writer);
            const rr = this.boxWriter.measureBox(Ir()),
              Wr = this.boxWriter.measureBox(vr(this, 0));
            this.segmentHeaderSize = rr + Wr, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, dr.K)(this.writer), (0, dr.K)(this.boxWriter);
        const Wr = this.trackDatas.filter((rr => rr.currentChunk));
        if (0 === Wr.length) return void(rr && await this.writer.flush());
        const or = this.nextFragmentNumber++,
          mr = hW(or, Wr),
          xr = this.writer.getPos(),
          Vr = xr + this.boxWriter.measureBox(mr);
        let Zr = Vr + 8,
          Rr = 1 / 0;
        for (let Er = 0; Er < Wr.length; Er++) {
          const rr = Wr[Er];
          (0, dr.K)(rr.currentChunk), (0, dr.K)(null !== rr.startTimestampOffset), rr.currentChunk.offset = Zr, rr.currentChunk.moofOffset = xr, rr.currentChunk.trafIndex = Er, rr.currentChunk.startTimestamp -= rr.startTimestampOffset;
          for (const Wr of rr.currentChunk.samples) Zr += Wr.size, Wr.timestamp -= rr.startTimestampOffset, Wr.decodeTimestamp -= rr.startTimestampOffset;
          Rr = Math.min(Rr, rr.currentChunk.startTimestamp)
        }
        const gr = Zr - Vr,
          Xr = gr >= 2 ** 32;
        if (Xr)
          for (const dr of Wr) dr.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const nr = hW(or, Wr);
        if (this.boxWriter.writeBox(nr), this.formatOptions.onMoof) {
          const {
            data: rr,
            start: Wr
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(rr, Wr, Rr)
        }(0, dr.K)(this.writer.getPos() === Vr), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const Sr = Mr(Xr);
        Sr.size = gr, this.boxWriter.writeBox(Sr), this.writer.seek(Vr + (Xr ? 16 : 8));
        for (const dr of Wr)
          for (const rr of dr.currentChunk.samples) this.writer.write(rr.data), rr.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: rr,
            start: Wr
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(rr, Wr)
        }
        for (const dr of Wr) dr.finalizedChunks.push(dr.currentChunk), this.finalizedChunks.push(dr.currentChunk), dr.currentChunk = null;
        rr && await this.writer.flush()
      }
      async registerSampleFastStartReserve(rr, Wr) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(rr, Wr)) : rr.sampleQueue.push(Wr)
      }
      async createFastStartReserveMdat() {
        (0, dr.K)(this.writer), (0, dr.K)(this.boxWriter), this.ensureOneEnabledTrack();
        const rr = Jr(this),
          Wr = this.boxWriter.measureBox(rr) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, dr.K)(null !== this.ftypSize), this.writer.seek(this.ftypSize + Wr), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = Mr(!0), this.boxWriter.writeBox(this.mdat);
        for (const or of this.trackDatas) {
          for (const rr of or.sampleQueue) await this.addSampleToTrack(or, rr);
          or.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, dr.K)("reserve" === this.fastStart);
        let rr = 0;
        for (const Wr of this.trackDatas) {
          const or = Wr.track.metadata.maximumPacketCount;
          (0, dr.K)(void 0 !== or), rr += 8 * Math.ceil(2 / 3 * or), rr += 4 * or, rr += 8 * Math.ceil(2 / 3 * or), rr += 12 * Math.ceil(2 / 3 * or), rr += 4 * or, rr += 8 * or
        }
        return rr
      }
      async onTrackClose(rr) {
        const Wr = await this.mutex.acquire(),
          or = this.trackDatas.find((Wr => Wr.track === rr));
        or && (or.closed = !0, "subtitle" === or.type && "webvtt" === rr.source._codec && await this.processWebVTTCues(or, 1 / 0), this.processTimestamps(or)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), Wr()
      }
      ensureOneEnabledTrack() {
        for (const rr of ["video", "audio", "subtitle"]) {
          const Wr = this.trackDatas.filter((Wr => Wr.type === rr));
          if (0 === Wr.length) continue;
          if (!Wr.some((rr => !1 !== rr.track.metadata.disposition?.default))) {
            const rr = Wr[0];
            rr.track.metadata.disposition = {
              ...rr.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, dr.K)(this.isFragmented);
        const rr = await this.mutex.acquire();
        try {
          for (const rr of this.trackDatas) "subtitle" === rr.type && "webvtt" === rr.track.source._codec && await this.processWebVTTCues(rr, 1 / 0), this.processTimestamps(rr);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          rr()
        }
      }
      async finalize() {
        const rr = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const or of this.trackDatas) or.closed = !0, "subtitle" === or.type && "webvtt" === or.track.source._codec && await this.processWebVTTCues(or, 1 / 0), this.processTimestamps(or);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const or of this.trackDatas) {
            await this.finalizeCurrentChunk(or);
            const rr = Bo(or);
            if (rr > 0) {
              let Wr = 0;
              for (const rr of or.samples) Wr += rr.size;
              or.avgBitrate = Math.round(8 * Wr / rr)
            } else or.avgBitrate = 0;
            let Wr = 0,
              mr = 0,
              xr = 0;
            for (let Vr = 0; Vr < or.samples.length; Vr++) {
              const rr = or.samples[Vr];
              for (mr += rr.size; rr.decodeTimestamp - or.samples[Wr].decodeTimestamp >= 1;) mr -= or.samples[Wr].size, Wr++;
              xr = Math.max(xr, mr)
            }
            if (or.maxBitrate = 8 * xr, null !== or.startTimestampOffset)
              for (let Vr = 0; Vr < or.samples.length; Vr++) {
                const rr = or.samples[Vr];
                rr.timestamp -= or.startTimestampOffset, rr.decodeTimestamp -= or.startTimestampOffset
              }
          }
        if ((0, dr.K)(this.writer), (0, dr.K)(this.boxWriter), "in-memory" === this.fastStart) {
          let rr;
          this.mdat = Mr(!1);
          for (let or = 0; or < 2; or++) {
            const Wr = Jr(this),
              or = this.boxWriter.measureBox(Wr);
            rr = this.boxWriter.measureBox(this.mdat);
            let mr = this.writer.getPos() + or + rr;
            for (const xr of this.finalizedChunks) {
              xr.offset = mr;
              for (const {
                  data: Wr
                }
                of xr.samples)(0, dr.K)(Wr), mr += Wr.byteLength, rr += Wr.byteLength
            }
            if (mr < 2 ** 32) break;
            rr >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const Wr = Jr(this);
          if (this.boxWriter.writeBox(Wr), this.formatOptions.onMoov) {
            const {
              data: rr,
              start: Wr
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(rr, Wr)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = rr, this.boxWriter.writeBox(this.mdat);
          for (const or of this.finalizedChunks)
            for (const rr of or.samples)(0, dr.K)(rr.data), this.writer.write(rr.data), rr.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: rr,
              start: Wr
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(rr, Wr)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const rr = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(Ir()), this.boxWriter.writeBox(vr(this, rr))
          } else {
            const rr = this.writer.getPos(),
              or = (Wr = this.trackDatas, tr("mfra", void 0, [...Wr.map(vW), MW()]));
            this.boxWriter.writeBox(or);
            const mr = this.writer.getPos() - rr;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(mr)
          }
        else {
          (0, dr.K)(this.mdat);
          const rr = this.boxWriter.offsets.get(this.mdat);
          (0, dr.K)(void 0 !== rr);
          const Wr = this.writer.getPos() - rr;
          if (this.mdat.size = Wr, this.mdat.largeSize = Wr >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: rr,
              start: Wr
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(rr, Wr)
          }
          const or = Jr(this);
          if ("reserve" === this.fastStart) {
            (0, dr.K)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(or);
            const rr = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: rr
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(or);
          if (this.formatOptions.onMoov) {
            const {
              data: rr,
              start: Wr
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(rr, Wr)
          }
        }
        var Wr;
        rr()
      }
    }
    class Uo {
      constructor(rr) {
        this.value = rr
      }
    }
    class zo {
      constructor(rr) {
        this.value = rr
      }
    }
    class Do {
      constructor(rr) {
        this.value = rr
      }
    }
    class po {
      constructor(rr) {
        this.value = rr
      }
    }
    var Ko;
    ! function(rr) {
      rr[rr.EBML = 440786851] = "EBML", rr[rr.EBMLVersion = 17030] = "EBMLVersion", rr[rr.EBMLReadVersion = 17143] = "EBMLReadVersion", rr[rr.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", rr[rr.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", rr[rr.DocType = 17026] = "DocType", rr[rr.DocTypeVersion = 17031] = "DocTypeVersion", rr[rr.DocTypeReadVersion = 17029] = "DocTypeReadVersion", rr[rr.Void = 236] = "Void", rr[rr.Segment = 408125543] = "Segment", rr[rr.SeekHead = 290298740] = "SeekHead", rr[rr.Seek = 19899] = "Seek", rr[rr.SeekID = 21419] = "SeekID", rr[rr.SeekPosition = 21420] = "SeekPosition", rr[rr.Duration = 17545] = "Duration", rr[rr.Info = 357149030] = "Info", rr[rr.TimestampScale = 2807729] = "TimestampScale", rr[rr.MuxingApp = 19840] = "MuxingApp", rr[rr.WritingApp = 22337] = "WritingApp", rr[rr.Tracks = 374648427] = "Tracks", rr[rr.TrackEntry = 174] = "TrackEntry", rr[rr.TrackNumber = 215] = "TrackNumber", rr[rr.TrackUID = 29637] = "TrackUID", rr[rr.TrackType = 131] = "TrackType", rr[rr.FlagEnabled = 185] = "FlagEnabled", rr[rr.FlagDefault = 136] = "FlagDefault", rr[rr.FlagForced = 21930] = "FlagForced", rr[rr.FlagOriginal = 21934] = "FlagOriginal", rr[rr.FlagHearingImpaired = 21931] = "FlagHearingImpaired", rr[rr.FlagVisualImpaired = 21932] = "FlagVisualImpaired", rr[rr.FlagCommentary = 21935] = "FlagCommentary", rr[rr.FlagLacing = 156] = "FlagLacing", rr[rr.Name = 21358] = "Name", rr[rr.Language = 2274716] = "Language", rr[rr.LanguageBCP47 = 2274717] = "LanguageBCP47", rr[rr.CodecID = 134] = "CodecID", rr[rr.CodecPrivate = 25506] = "CodecPrivate", rr[rr.CodecDelay = 22186] = "CodecDelay", rr[rr.SeekPreRoll = 22203] = "SeekPreRoll", rr[rr.DefaultDuration = 2352003] = "DefaultDuration", rr[rr.Video = 224] = "Video", rr[rr.PixelWidth = 176] = "PixelWidth", rr[rr.PixelHeight = 186] = "PixelHeight", rr[rr.DisplayWidth = 21680] = "DisplayWidth", rr[rr.DisplayHeight = 21690] = "DisplayHeight", rr[rr.DisplayUnit = 21682] = "DisplayUnit", rr[rr.AlphaMode = 21440] = "AlphaMode", rr[rr.Audio = 225] = "Audio", rr[rr.SamplingFrequency = 181] = "SamplingFrequency", rr[rr.Channels = 159] = "Channels", rr[rr.BitDepth = 25188] = "BitDepth", rr[rr.SimpleBlock = 163] = "SimpleBlock", rr[rr.BlockGroup = 160] = "BlockGroup", rr[rr.Block = 161] = "Block", rr[rr.BlockAdditions = 30113] = "BlockAdditions", rr[rr.BlockMore = 166] = "BlockMore", rr[rr.BlockAdditional = 165] = "BlockAdditional", rr[rr.BlockAddID = 238] = "BlockAddID", rr[rr.BlockDuration = 155] = "BlockDuration", rr[rr.ReferenceBlock = 251] = "ReferenceBlock", rr[rr.Cluster = 524531317] = "Cluster", rr[rr.Timestamp = 231] = "Timestamp", rr[rr.Cues = 475249515] = "Cues", rr[rr.CuePoint = 187] = "CuePoint", rr[rr.CueTime = 179] = "CueTime", rr[rr.CueTrackPositions = 183] = "CueTrackPositions", rr[rr.CueTrack = 247] = "CueTrack", rr[rr.CueClusterPosition = 241] = "CueClusterPosition", rr[rr.Colour = 21936] = "Colour", rr[rr.MatrixCoefficients = 21937] = "MatrixCoefficients", rr[rr.TransferCharacteristics = 21946] = "TransferCharacteristics", rr[rr.Primaries = 21947] = "Primaries", rr[rr.Range = 21945] = "Range", rr[rr.Projection = 30320] = "Projection", rr[rr.ProjectionType = 30321] = "ProjectionType", rr[rr.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", rr[rr.ProjectionPosePitch = 30324] = "ProjectionPosePitch", rr[rr.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", rr[rr.Attachments = 423732329] = "Attachments", rr[rr.AttachedFile = 24999] = "AttachedFile", rr[rr.FileDescription = 18046] = "FileDescription", rr[rr.FileName = 18030] = "FileName", rr[rr.FileMediaType = 18016] = "FileMediaType", rr[rr.FileData = 18012] = "FileData", rr[rr.FileUID = 18094] = "FileUID", rr[rr.Chapters = 272869232] = "Chapters", rr[rr.Tags = 307544935] = "Tags", rr[rr.Tag = 29555] = "Tag", rr[rr.Targets = 25536] = "Targets", rr[rr.TargetTypeValue = 26826] = "TargetTypeValue", rr[rr.TargetType = 25546] = "TargetType", rr[rr.TagTrackUID = 25541] = "TagTrackUID", rr[rr.TagEditionUID = 25545] = "TagEditionUID", rr[rr.TagChapterUID = 25540] = "TagChapterUID", rr[rr.TagAttachmentUID = 25542] = "TagAttachmentUID", rr[rr.SimpleTag = 26568] = "SimpleTag", rr[rr.TagName = 17827] = "TagName", rr[rr.TagLanguage = 17530] = "TagLanguage", rr[rr.TagString = 17543] = "TagString", rr[rr.TagBinary = 17541] = "TagBinary", rr[rr.ContentEncodings = 28032] = "ContentEncodings", rr[rr.ContentEncoding = 25152] = "ContentEncoding", rr[rr.ContentEncodingOrder = 20529] = "ContentEncodingOrder", rr[rr.ContentEncodingScope = 20530] = "ContentEncodingScope", rr[rr.ContentCompression = 20532] = "ContentCompression", rr[rr.ContentCompAlgo = 16980] = "ContentCompAlgo", rr[rr.ContentCompSettings = 16981] = "ContentCompSettings", rr[rr.ContentEncryption = 20533] = "ContentEncryption"
    }(Ko || (Ko = {}));
    Ko.EBML, Ko.Segment, Ko.SeekHead, Ko.Info, Ko.Cluster, Ko.Tracks, Ko.Cues, Ko.Attachments, Ko.Chapters, Ko.Tags;
    const Lo = rr => rr < 256 ? 1 : rr < 65536 ? 2 : rr < 1 << 24 ? 3 : rr < 2 ** 32 ? 4 : rr < 2 ** 40 ? 5 : 6,
      Qo = rr => rr < 256n ? 1 : rr < 65536n ? 2 : rr < 1n << 24n ? 3 : rr < 1n << 32n ? 4 : rr < 1n << 40n ? 5 : rr < 1n << 48n ? 6 : rr < 1n << 56n ? 7 : 8,
      Fo = rr => rr >= -64 && rr < 64 ? 1 : rr >= -8192 && rr < 8192 ? 2 : rr >= -1048576 && rr < 1 << 20 ? 3 : rr >= -(1 << 27) && rr < 1 << 27 ? 4 : rr >= -(2 ** 34) && rr < 2 ** 34 ? 5 : 6;
    class ao {
      constructor(rr) {
        this.writer = rr, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(rr) {
        this.helperView.setUint8(0, rr), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(rr) {
        this.helperView.setFloat32(0, rr, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(rr) {
        this.helperView.setFloat64(0, rr, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lo(rr),
          or = 0;
        switch (Wr) {
          case 6:
            this.helperView.setUint8(or++, rr / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(or++, rr / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(or++, rr >> 24);
          case 3:
            this.helperView.setUint8(or++, rr >> 16);
          case 2:
            this.helperView.setUint8(or++, rr >> 8);
          case 1:
            this.helperView.setUint8(or++, rr);
            break;
          default:
            throw new Error("Bad unsigned int size " + Wr)
        }
        this.writer.write(this.helper.subarray(0, or))
      }
      writeUnsignedBigInt(rr) {
        let Wr = 0;
        for (let or = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qo(rr)) - 1; or >= 0; or--) this.helperView.setUint8(Wr++, Number(rr >> BigInt(8 * or) & 0xffn));
        this.writer.write(this.helper.subarray(0, Wr))
      }
      writeSignedInt(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fo(rr);
        rr < 0 && (rr += 2 ** (8 * Wr)), this.writeUnsignedInt(rr, Wr)
      }
      writeVarInt(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (rr => {
            if (rr < 127) return 1;
            if (rr < 16383) return 2;
            if (rr < 2097151) return 3;
            if (rr < 268435455) return 4;
            if (rr < 2 ** 35 - 1) return 5;
            if (rr < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + rr)
          })(rr),
          or = 0;
        switch (Wr) {
          case 1:
            this.helperView.setUint8(or++, 128 | rr);
            break;
          case 2:
            this.helperView.setUint8(or++, 64 | rr >> 8), this.helperView.setUint8(or++, rr);
            break;
          case 3:
            this.helperView.setUint8(or++, 32 | rr >> 16), this.helperView.setUint8(or++, rr >> 8), this.helperView.setUint8(or++, rr);
            break;
          case 4:
            this.helperView.setUint8(or++, 16 | rr >> 24), this.helperView.setUint8(or++, rr >> 16), this.helperView.setUint8(or++, rr >> 8), this.helperView.setUint8(or++, rr);
            break;
          case 5:
            this.helperView.setUint8(or++, 8 | rr / 2 ** 32 & 7), this.helperView.setUint8(or++, rr >> 24), this.helperView.setUint8(or++, rr >> 16), this.helperView.setUint8(or++, rr >> 8), this.helperView.setUint8(or++, rr);
            break;
          case 6:
            this.helperView.setUint8(or++, 4 | rr / 2 ** 40 & 3), this.helperView.setUint8(or++, rr / 2 ** 32 | 0), this.helperView.setUint8(or++, rr >> 24), this.helperView.setUint8(or++, rr >> 16), this.helperView.setUint8(or++, rr >> 8), this.helperView.setUint8(or++, rr);
            break;
          default:
            throw new Error("Bad EBML varint size " + Wr)
        }
        this.writer.write(this.helper.subarray(0, or))
      }
      writeAsciiString(rr) {
        this.writer.write(new Uint8Array(rr.split("").map((rr => rr.charCodeAt(0)))))
      }
      writeEBML(rr) {
        if (null !== rr)
          if (rr instanceof Uint8Array) this.writer.write(rr);
          else if (Array.isArray(rr))
          for (const Wr of rr) this.writeEBML(Wr);
        else if (this.offsets.set(rr, this.writer.getPos()), this.writeUnsignedInt(rr.id), Array.isArray(rr.data)) {
          const Wr = this.writer.getPos(),
            or = -1 === rr.size ? 1 : rr.size ?? 4; - 1 === rr.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + or);
          const mr = this.writer.getPos();
          if (this.dataOffsets.set(rr, mr), this.writeEBML(rr.data), -1 !== rr.size) {
            const rr = this.writer.getPos() - mr,
              xr = this.writer.getPos();
            this.writer.seek(Wr), this.writeVarInt(rr, or), this.writer.seek(xr)
          }
        } else if ("number" === typeof rr.data) {
          const Wr = rr.size ?? Lo(rr.data);
          this.writeVarInt(Wr), this.writeUnsignedInt(rr.data, Wr)
        } else if ("bigint" === typeof rr.data) {
          const Wr = rr.size ?? Qo(rr.data);
          this.writeVarInt(Wr), this.writeUnsignedBigInt(rr.data, Wr)
        } else if ("string" === typeof rr.data) this.writeVarInt(rr.data.length), this.writeAsciiString(rr.data);
        else if (rr.data instanceof Uint8Array) this.writeVarInt(rr.data.byteLength, rr.size), this.writer.write(rr.data);
        else if (rr.data instanceof Uo) this.writeVarInt(4), this.writeFloat32(rr.data.value);
        else if (rr.data instanceof zo) this.writeVarInt(8), this.writeFloat64(rr.data.value);
        else if (rr.data instanceof Do) {
          const Wr = rr.size ?? Fo(rr.data.value);
          this.writeVarInt(Wr), this.writeSignedInt(rr.data.value, Wr)
        } else if (rr.data instanceof po) {
          const Wr = dr.od.encode(rr.data.value);
          this.writeVarInt(Wr.length), this.writer.write(Wr)
        } else(0, dr.I)(rr.data)
      }
    }
    const Co = {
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
    const Ao = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class fo extends Br {
      constructor(rr, Wr) {
        super(rr), this.trackDatas = [], this.allTracksKnown = (0, dr.Fc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = Wr
      }
      async start() {
        const rr = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new ao(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const Wr of this.output.tracks) Wr.isVideoTrack() && Wr.metadata.decoderConfig ? this.getVideoTrackData(Wr, Wr.metadata.primingPacket ?? null, {
          decoderConfig: Wr.metadata.decoderConfig
        }) : Wr.isAudioTrack() && Wr.metadata.decoderConfig && this.getAudioTrackData(Wr, Wr.metadata.primingPacket ?? null, {
          decoderConfig: Wr.metadata.decoderConfig
        });
        rr()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const rr = {
          id: Ko.EBML,
          data: [{
            id: Ko.EBMLVersion,
            data: 1
          }, {
            id: Ko.EBMLReadVersion,
            data: 1
          }, {
            id: Ko.EBMLMaxIDLength,
            data: 4
          }, {
            id: Ko.EBMLMaxSizeLength,
            data: 8
          }, {
            id: Ko.DocType,
            data: this.format instanceof Mo ? "webm" : "matroska"
          }, {
            id: Ko.DocTypeVersion,
            data: 4
          }, {
            id: Ko.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(rr), this.format._options.onEbmlHeader) {
          const {
            data: rr,
            start: Wr
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(rr, Wr)
        }
      }
      maybeCreateSeekHead(rr) {
        if (this.format._options.appendOnly) return;
        const Wr = new Uint8Array([28, 83, 187, 107]),
          or = new Uint8Array([21, 73, 169, 102]),
          mr = new Uint8Array([22, 84, 174, 107]),
          xr = new Uint8Array([25, 65, 164, 105]),
          Vr = new Uint8Array([18, 84, 195, 103]),
          Zr = {
            id: Ko.SeekHead,
            data: [{
              id: Ko.Seek,
              data: [{
                id: Ko.SeekID,
                data: or
              }, {
                id: Ko.SeekPosition,
                size: 5,
                data: rr ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: Ko.Seek,
              data: [{
                id: Ko.SeekID,
                data: mr
              }, {
                id: Ko.SeekPosition,
                size: 5,
                data: rr ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: Ko.Seek,
              data: [{
                id: Ko.SeekID,
                data: xr
              }, {
                id: Ko.SeekPosition,
                size: 5,
                data: rr ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: Ko.Seek,
              data: [{
                id: Ko.SeekID,
                data: Vr
              }, {
                id: Ko.SeekPosition,
                size: 5,
                data: rr ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: Ko.Seek,
              data: [{
                id: Ko.SeekID,
                data: Wr
              }, {
                id: Ko.SeekPosition,
                size: 5,
                data: rr ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = Zr
      }
      createSegmentInfo() {
        const rr = {
          id: Ko.Duration,
          data: new zo(0)
        };
        this.segmentDuration = rr;
        const Wr = {
          id: Ko.Info,
          data: [{
            id: Ko.TimestampScale,
            data: 1e6
          }, {
            id: Ko.MuxingApp,
            data: Dr.d
          }, {
            id: Ko.WritingApp,
            data: Dr.d
          }, this.format._options.appendOnly ? null : rr]
        };
        this.segmentInfo = Wr
      }
      createTracks() {
        const rr = {
          id: Ko.Tracks,
          data: []
        };
        this.tracksElement = rr;
        for (const Wr of this.trackDatas) {
          let or = Co[Wr.track.source._codec];
          (0, dr.K)(or), "audio" === Wr.type && "dts" === Wr.track.source._codec && ("dtse" === Wr.info.decoderConfig.codec ? or = "A_DTS/EXPRESS" : "dtsl" === Wr.info.decoderConfig.codec && (or = "A_DTS/LOSSLESS"));
          let mr = 0;
          if ("audio" === Wr.type && "opus" === Wr.track.source._codec) {
            mr = 8e7;
            const rr = Wr.info.decoderConfig.description;
            if (rr) {
              const Wr = (0, dr.xd)(rr),
                or = (0, Nr.db)(Wr);
              mr = Math.round(or.preSkip / xr.k * 1e9)
            }
          }
          rr.data.push({
            id: Ko.TrackEntry,
            data: [{
              id: Ko.TrackNumber,
              data: Wr.track.id
            }, {
              id: Ko.TrackUID,
              data: Wr.track.id
            }, {
              id: Ko.TrackType,
              data: Ao[Wr.type]
            }, !1 === Wr.track.metadata.disposition?.default ? {
              id: Ko.FlagDefault,
              data: 0
            } : null, Wr.track.metadata.disposition?.forced ? {
              id: Ko.FlagForced,
              data: 1
            } : null, Wr.track.metadata.disposition?.hearingImpaired ? {
              id: Ko.FlagHearingImpaired,
              data: 1
            } : null, Wr.track.metadata.disposition?.visuallyImpaired ? {
              id: Ko.FlagVisualImpaired,
              data: 1
            } : null, Wr.track.metadata.disposition?.original ? {
              id: Ko.FlagOriginal,
              data: 1
            } : null, Wr.track.metadata.disposition?.commentary ? {
              id: Ko.FlagCommentary,
              data: 1
            } : null, {
              id: Ko.FlagLacing,
              data: 0
            }, {
              id: Ko.Language,
              data: Wr.track.metadata.languageCode ?? dr.A
            }, {
              id: Ko.CodecID,
              data: or
            }, Wr.codecPrivate ? {
              id: Ko.CodecPrivate,
              data: (0, dr.xd)(Wr.codecPrivate)
            } : null, mr > 0 ? {
              id: Ko.SeekPreRoll,
              data: mr
            } : null, void 0 !== Wr.track.metadata.name ? {
              id: Ko.Name,
              data: new po(Wr.track.metadata.name)
            } : null, "video" === Wr.type ? this.videoSpecificTrackInfo(Wr) : null, "audio" === Wr.type ? this.audioSpecificTrackInfo(Wr) : null, "subtitle" === Wr.type ? this.subtitleSpecificTrackInfo(Wr) : null]
          })
        }
      }
      videoSpecificTrackInfo(rr) {
        const {
          frameRate: Wr,
          transformationMatrix: or
        } = rr.track.metadata, mr = [Wr ? {
          id: Ko.DefaultDuration,
          data: 1e9 / Wr
        } : null];
        let xr, Vr, Zr;
        if (or) {
          xr = (0, dr.lb)(or);
          const rr = (0, dr.uc)((0, dr.Pc)(-xr), or);
          Vr = Math.sign(rr[0]), Zr = Math.sign(rr[4]), -1 === Zr && (Zr = 1, Vr = -Vr, xr = (0, dr.vc)(xr + 180))
        } else xr = rr.track.metadata.rotation ?? 0, Vr = rr.track.metadata.flip ? -1 : 1, Zr = 1;
        const Rr = xr ? (0, dr.vc)(-1 === Vr ? xr : -xr) : 0,
          gr = Math.round(Math.acos(Vr) * dr.r),
          Xr = Math.round(Math.acos(Zr) * dr.r),
          nr = !!rr.info.aspectRatio && rr.info.aspectRatio.num * rr.info.height !== rr.info.aspectRatio.den * rr.info.width,
          Sr = rr.info.decoderConfig.colorSpace,
          Er = {
            id: Ko.Video,
            data: [{
              id: Ko.PixelWidth,
              data: rr.info.width
            }, {
              id: Ko.PixelHeight,
              data: rr.info.height
            }, nr ? {
              id: Ko.DisplayWidth,
              data: rr.info.aspectRatio.num
            } : null, nr ? {
              id: Ko.DisplayHeight,
              data: rr.info.aspectRatio.den
            } : null, nr ? {
              id: Ko.DisplayUnit,
              data: 3
            } : null, rr.info.alphaMode ? {
              id: Ko.AlphaMode,
              data: 1
            } : null, (0, dr.eb)(Sr) ? null : {
              id: Ko.Colour,
              data: [{
                id: Ko.MatrixCoefficients,
                data: null != Sr?.matrix ? dr.n[Sr.matrix] : 2
              }, {
                id: Ko.TransferCharacteristics,
                data: null != Sr?.transfer ? dr.v[Sr.transfer] : 2
              }, {
                id: Ko.Primaries,
                data: null != Sr?.primaries ? dr.c[Sr.primaries] : 2
              }, {
                id: Ko.Range,
                data: null != Sr?.fullRange ? Sr.fullRange ? 2 : 1 : 0
              }]
            }, Rr || gr || Xr ? {
              id: Ko.Projection,
              data: [{
                id: Ko.ProjectionType,
                data: 0
              }, gr ? {
                id: Ko.ProjectionPoseYaw,
                data: new Uo(gr)
              } : null, Xr ? {
                id: Ko.ProjectionPosePitch,
                data: new Uo(Xr)
              } : null, Rr ? {
                id: Ko.ProjectionPoseRoll,
                data: new Uo((Rr + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return mr.push(Er), mr
      }
      audioSpecificTrackInfo(rr) {
        const Wr = xr.m.includes(rr.track.source._codec) ? (0, xr.N)(rr.track.source._codec) : null;
        return [{
          id: Ko.Audio,
          data: [{
            id: Ko.SamplingFrequency,
            data: new Uo(rr.info.sampleRate)
          }, {
            id: Ko.Channels,
            data: rr.info.numberOfChannels
          }, Wr ? {
            id: Ko.BitDepth,
            data: 8 * Wr.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(rr) {
        return []
      }
      maybeCreateTags() {
        const rr = [],
          Wr = (Wr, or) => {
            rr.push({
              id: Ko.SimpleTag,
              data: [{
                id: Ko.TagName,
                data: new po(Wr)
              }, "string" === typeof or ? {
                id: Ko.TagString,
                data: new po(or)
              } : {
                id: Ko.TagBinary,
                data: or
              }]
            })
          },
          or = this.output._metadataTags,
          mr = new Set;
        for (const {
            key: xr,
            value: Vr
          }
          of(0, dr.ec)(or)) switch (xr) {
          case "title":
            Wr("TITLE", Vr), mr.add("TITLE");
            break;
          case "description":
            Wr("DESCRIPTION", Vr), mr.add("DESCRIPTION");
            break;
          case "artist":
            Wr("ARTIST", Vr), mr.add("ARTIST");
            break;
          case "album":
            Wr("ALBUM", Vr), mr.add("ALBUM");
            break;
          case "albumArtist":
            Wr("ALBUM_ARTIST", Vr), mr.add("ALBUM_ARTIST");
            break;
          case "genre":
            Wr("GENRE", Vr), mr.add("GENRE");
            break;
          case "beatsPerMinute":
            Wr("BPM", Vr.toString()), mr.add("BPM");
            break;
          case "comment":
            Wr("COMMENT", Vr), mr.add("COMMENT");
            break;
          case "lyrics":
            Wr("LYRICS", Vr), mr.add("LYRICS");
            break;
          case "date":
            Wr("DATE", Vr.toISOString().slice(0, 10)), mr.add("DATE");
            break;
          case "trackNumber":
            Wr("PART_NUMBER", void 0 !== or.tracksTotal ? `${Vr}/${or.tracksTotal}` : Vr.toString()), mr.add("PART_NUMBER");
            break;
          case "discNumber":
            Wr("DISC", void 0 !== or.discsTotal ? `${Vr}/${or.discsTotal}` : Vr.toString()), mr.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, dr.I)(xr)
        }
        if (or.raw)
          for (const xr in or.raw) {
            const rr = or.raw[xr];
            null == rr || mr.has(xr) || ("string" === typeof rr || rr instanceof Uint8Array) && Wr(xr, rr)
          }
        0 !== rr.length && (this.tagsElement = {
          id: Ko.Tags,
          data: [{
            id: Ko.Tag,
            data: [{
              id: Ko.Targets,
              data: [{
                id: Ko.TargetTypeValue,
                data: 50
              }, {
                id: Ko.TargetType,
                data: "MOVIE"
              }]
            }, ...rr]
          }]
        })
      }
      maybeCreateAttachments() {
        const rr = this.output._metadataTags,
          Wr = [],
          or = new Set,
          mr = rr.images ?? [];
        for (const xr of mr) {
          let rr, mr = xr.name;
          if (void 0 === mr) {
            mr = ("coverFront" === xr.kind ? "cover" : "coverBack" === xr.kind ? "back" : "image") + ((0, dr.zb)(xr.mimeType) ?? "")
          }
          for (;;) {
            rr = 0n;
            for (let Wr = 0; Wr < 8; Wr++) rr <<= 8n, rr |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== rr && !or.has(rr)) break
          }
          or.add(rr), Wr.push({
            id: Ko.AttachedFile,
            data: [void 0 !== xr.description ? {
              id: Ko.FileDescription,
              data: new po(xr.description)
            } : null, {
              id: Ko.FileName,
              data: new po(mr)
            }, {
              id: Ko.FileMediaType,
              data: xr.mimeType
            }, {
              id: Ko.FileData,
              data: xr.data
            }, {
              id: Ko.FileUID,
              data: rr
            }]
          })
        }
        for (const [xr, Vr] of Object.entries(rr.raw ?? {})) {
          if (!(Vr instanceof Er.b)) continue;
          /^\d+$/.test(xr) && (mr.find((rr => rr.mimeType === Vr.mimeType && (0, dr.zd)(rr.data, Vr.data))) || Wr.push({
            id: Ko.AttachedFile,
            data: [void 0 !== Vr.description ? {
              id: Ko.FileDescription,
              data: new po(Vr.description)
            } : null, {
              id: Ko.FileName,
              data: new po(Vr.name ?? "")
            }, {
              id: Ko.FileMediaType,
              data: Vr.mimeType ?? ""
            }, {
              id: Ko.FileData,
              data: Vr.data
            }, {
              id: Ko.FileUID,
              data: BigInt(xr)
            }]
          }))
        }
        0 !== Wr.length && (this.attachmentsElement = {
          id: Ko.Attachments,
          data: Wr
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const rr = {
          id: Ko.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = rr, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(rr), this.format._options.onSegmentHeader) {
          const {
            data: rr,
            start: Wr
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(rr, Wr)
        }
      }
      createCues() {
        this.cues = {
          id: Ko.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, dr.K)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const rr of this.output.tracks)
          if (!rr.source._closed && !this.trackDatas.some((Wr => Wr.track === rr))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const rr = this.trackDatas.map((rr => {
          if ("video" === rr.type) return rr.info.decoderConfig.codec;
          if ("audio" === rr.type) return rr.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [rr.track.source._codec]
        }));
        return (rr => {
          let Wr = (rr.hasVideo ? "video/" : rr.hasAudio ? "audio/" : "application/") + (rr.isWebM ? "webm" : "x-matroska");
          rr.codecStrings.length > 0 && (Wr += `; codecs="${[...new Set(rr.codecStrings.filter(Boolean))].join(", ")}"`);
          return Wr
        })({
          isWebM: this.format instanceof Mo,
          hasVideo: this.trackDatas.some((rr => "video" === rr.type)),
          hasAudio: this.trackDatas.some((rr => "audio" === rr.type)),
          codecStrings: rr
        })
      }
      getVideoTrackData(rr, Wr, or) {
        const mr = this.trackDatas.find((Wr => Wr.track === rr));
        if (mr) return mr;
        (0, xr.T)(or, rr.source._codec), (0, dr.K)(or), (0, dr.K)(or.decoderConfig), (0, dr.K)(void 0 !== or.decoderConfig.codedWidth), (0, dr.K)(void 0 !== or.decoderConfig.codedHeight);
        const Vr = or.decoderConfig.displayAspectWidth,
          Zr = or.decoderConfig.displayAspectHeight,
          Rr = void 0 === Vr || void 0 === Zr ? null : (0, dr.jd)({
            num: Vr,
            den: Zr
          }),
          gr = {
            track: rr,
            type: "video",
            info: {
              width: or.decoderConfig.codedWidth,
              height: or.decoderConfig.codedHeight,
              aspectRatio: Rr,
              decoderConfig: or.decoderConfig,
              alphaMode: rr.metadata.canBeTransparent || (Wr ? !!Wr.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: or.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === rr.source._codec ? gr.codecPrivate = new Uint8Array((0, xr.E)(gr.info.decoderConfig.codec)) : "av1" === rr.source._codec ? gr.codecPrivate = new Uint8Array((0, xr.D)(gr.info.decoderConfig.codec)) : "prores" === rr.source._codec && (gr.codecPrivate = dr.od.encode(or.decoderConfig.codec)), this.trackDatas.push(gr), this.trackDatas.sort(((rr, Wr) => rr.track.id - Wr.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), gr
      }
      getAudioTrackData(rr, Wr, or) {
        const Vr = this.trackDatas.find((Wr => Wr.track === rr));
        if (Vr) return Vr;
        (0, xr.P)(or, rr.source._codec), (0, dr.K)(or), (0, dr.K)(or.decoderConfig);
        const Zr = {
          ...or.decoderConfig
        };
        let gr = !1;
        if ("aac" === rr.source._codec && !Zr.description) {
          if (!Wr) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const rr = Xo(Rr.tempFromBytes(Wr.data));
          if (!rr) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const or = mr.i[rr.samplingFrequencyIndex],
            xr = mr.e[rr.channelConfiguration];
          if (void 0 === or || void 0 === xr) throw new Error("Invalid ADTS frame header.");
          Zr.description = (0, mr.l)({
            objectType: rr.objectType,
            outputSampleRate: or,
            outputNumberOfChannels: xr
          }), gr = !0
        }
        const Xr = {
          track: rr,
          type: "audio",
          info: {
            numberOfChannels: or.decoderConfig.numberOfChannels,
            sampleRate: or.decoderConfig.sampleRate,
            decoderConfig: Zr,
            requiresAdtsStripping: gr
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: Zr.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(Xr), this.trackDatas.sort(((rr, Wr) => rr.track.id - Wr.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Xr
      }
      getSubtitleTrackData(rr, Wr) {
        const or = this.trackDatas.find((Wr => Wr.track === rr));
        if (or) return or;
        (0, xr.Q)(Wr), (0, dr.K)(Wr), (0, dr.K)(Wr.config);
        const mr = {
          track: rr,
          type: "subtitle",
          info: {
            config: Wr.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: dr.od.encode(Wr.config.description),
          closed: !1
        };
        return this.trackDatas.push(mr), this.trackDatas.sort(((rr, Wr) => rr.track.id - Wr.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), mr
      }
      async addEncodedVideoPacket(rr, Wr, or) {
        const mr = await this.mutex.acquire();
        try {
          const mr = this.getVideoTrackData(rr, Wr, or);
          mr.info.alphaMode ??= !!Wr.sideData.alpha;
          let xr = Wr.data;
          if ("prores" === rr.source._codec) {
            if (xr.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            xr = xr.subarray(8)
          }
          const Vr = "key" === Wr.type;
          this.validateTimestamp(mr.track, Wr.timestamp, Vr);
          let Zr = Wr.timestamp,
            Rr = Wr.duration;
          void 0 !== rr.metadata.frameRate && (Zr = (0, dr.Rc)(Zr, rr.metadata.frameRate), Rr = (0, dr.Rc)(Rr, rr.metadata.frameRate));
          const gr = mr.info.alphaMode ? Wr.sideData.alpha ?? null : null,
            Xr = this.createInternalChunk(xr, Zr, Rr, Wr.type, gr);
          "vp9" === rr.source._codec && this.fixVP9ColorSpace(mr, Xr), mr.chunkQueue.push(Xr), await this.interleaveChunks()
        } finally {
          mr()
        }
      }
      async addEncodedAudioPacket(rr, Wr, or) {
        const mr = await this.mutex.acquire();
        try {
          const mr = this.getAudioTrackData(rr, Wr, or);
          let xr = Wr.data;
          if (mr.info.requiresAdtsStripping) {
            const rr = Xo(Rr.tempFromBytes(xr));
            if (!rr) throw new Error("Expected ADTS frame, didn't get one.");
            const Wr = null === rr.crcCheck ? 7 : 9;
            xr = xr.subarray(Wr)
          }
          const Vr = "key" === Wr.type;
          this.validateTimestamp(mr.track, Wr.timestamp, Vr);
          const Zr = this.createInternalChunk(xr, Wr.timestamp, Wr.duration, Wr.type);
          mr.chunkQueue.push(Zr), await this.interleaveChunks()
        } finally {
          mr()
        }
      }
      async addSubtitleCue(rr, Wr, or) {
        const mr = await this.mutex.acquire();
        try {
          const mr = this.getSubtitleTrackData(rr, or);
          this.validateTimestamp(mr.track, Wr.timestamp, !0);
          let xr = Wr.text;
          const Vr = Math.round(1e3 * Wr.timestamp);
          zr.f.lastIndex = 0, xr = xr.replace(zr.f, (rr => {
            const Wr = (0, zr.g)(rr.slice(1, -1)) - Vr;
            return `<${(0,zr.d)(Wr)}>`
          }));
          const Zr = dr.od.encode(xr),
            Rr = `${Wr.settings??""}\n${Wr.identifier??""}\n${Wr.notes??""}`,
            gr = this.createInternalChunk(Zr, Wr.timestamp, Wr.duration, "key", Rr.trim() ? dr.od.encode(Rr) : null);
          mr.chunkQueue.push(gr), await this.interleaveChunks()
        } finally {
          mr()
        }
      }
      async interleaveChunks() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (rr || this.allTracksAreKnown()) {
          rr: for (;;) {
            let Wr = null,
              or = 1 / 0;
            for (const xr of this.trackDatas) {
              if (!rr && 0 === xr.chunkQueue.length && !xr.closed) break rr;
              xr.chunkQueue.length > 0 && xr.chunkQueue[0].timestamp < or && (Wr = xr, or = xr.chunkQueue[0].timestamp)
            }
            if (!Wr) break;
            const mr = Wr.chunkQueue.shift();
            this.writeBlock(Wr, mr)
          }
          rr || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(rr, Wr) {
        if ("key" !== Wr.type) return;
        if (!rr.info.decoderConfig.colorSpace || !rr.info.decoderConfig.colorSpace.matrix) return;
        const or = new Ur.c(Wr.data);
        or.skipBits(2);
        const mr = or.readBits(1),
          xr = (or.readBits(1) << 1) + mr;
        3 === xr && or.skipBits(1);
        if (or.readBits(1)) return;
        if (0 !== or.readBits(1)) return;
        or.skipBits(2);
        if (4817730 !== or.readBits(24)) return;
        xr >= 2 && or.skipBits(1);
        const Vr = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [rr.info.decoderConfig.colorSpace.matrix];
        (0, dr.Jd)(Wr.data, or.pos, or.pos + 3, Vr)
      }
      createInternalChunk(rr, Wr, or, mr) {
        return {
          data: rr,
          type: mr,
          timestamp: Wr,
          duration: or,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(rr, Wr) {
        this.segment || this.createSegment();
        const or = Math.round(1e3 * Wr.timestamp),
          mr = this.trackDatas.every((or => {
            if (rr === or) return "key" === Wr.type;
            const mr = or.chunkQueue[0];
            return mr ? "key" === mr.type : or.closed
          }));
        let xr = !1;
        if (this.currentCluster) {
          (0, dr.K)(null !== this.currentClusterStartMsTimestamp), (0, dr.K)(null !== this.currentClusterMaxMsTimestamp);
          const rr = or - this.currentClusterStartMsTimestamp;
          xr = mr && or > this.currentClusterMaxMsTimestamp && rr >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || rr > 32767
        } else xr = !0;
        xr && this.createNewCluster(or);
        const Vr = or - this.currentClusterStartMsTimestamp;
        if (Vr < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const rr = this.format instanceof Mo ? "WebM" : "Matroska";
            Zr.b._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${rr}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const Rr = new Uint8Array(4),
          gr = new DataView(Rr.buffer);
        gr.setUint8(0, 128 | rr.track.id), gr.setInt16(1, Vr, !1);
        const Xr = Math.round(1e3 * Wr.duration);
        if (!!Wr.additions || "subtitle" === rr.type) {
          const mr = {
            id: Ko.BlockGroup,
            data: [{
              id: Ko.Block,
              data: [Rr, Wr.data]
            }, "delta" === Wr.type ? {
              id: Ko.ReferenceBlock,
              data: new Do(rr.lastWrittenMsTimestamp - or)
            } : null, Wr.additions ? {
              id: Ko.BlockAdditions,
              data: [{
                id: Ko.BlockMore,
                data: [{
                  id: Ko.BlockAddID,
                  data: 1
                }, {
                  id: Ko.BlockAdditional,
                  data: Wr.additions
                }]
              }]
            } : null, Xr > 0 ? {
              id: Ko.BlockDuration,
              data: Xr
            } : null]
          };
          this.ebmlWriter.writeEBML(mr)
        } else {
          gr.setUint8(3, Number("key" === Wr.type) << 7);
          const rr = {
            id: Ko.SimpleBlock,
            data: [Rr, Wr.data]
          };
          this.ebmlWriter.writeEBML(rr)
        }
        this.startTimestamp = Math.min(this.startTimestamp, or), this.endTimestamp = Math.max(this.endTimestamp, or + Xr), rr.lastWrittenMsTimestamp = or, this.trackDatasInCurrentCluster.has(rr) || this.trackDatasInCurrentCluster.set(rr, {
          firstMsTimestamp: or
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, or)
      }
      createNewCluster(rr) {
        rr = Math.max(0, rr), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: Ko.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: Ko.Timestamp,
            data: rr
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = rr, this.currentClusterMaxMsTimestamp = rr, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, dr.K)(this.currentCluster), !this.format._options.appendOnly) {
          const rr = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            Wr = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(rr, 5), this.writer.seek(Wr)
        }
        if (this.format._options.onCluster) {
          (0, dr.K)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: rr,
            start: Wr
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(rr, Wr, this.currentClusterStartMsTimestamp / 1e3)
        }
        const rr = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          Wr = new Map;
        for (const [mr, {
            firstMsTimestamp: xr
          }] of this.trackDatasInCurrentCluster) Wr.has(xr) || Wr.set(xr, []), Wr.get(xr).push(mr);
        const or = [...Wr.entries()].sort(((rr, Wr) => rr[0] - Wr[0]));
        for (const [mr, xr] of or)(0, dr.K)(this.cues), this.cues.data.push({
          id: Ko.CuePoint,
          data: [{
            id: Ko.CueTime,
            data: Math.max(0, mr)
          }, ...xr.map((Wr => ({
            id: Ko.CueTrackPositions,
            data: [{
              id: Ko.CueTrack,
              data: Wr.track.id
            }, {
              id: Ko.CueClusterPosition,
              data: rr
            }]
          })))]
        })
      }
      async onTrackClose(rr) {
        const Wr = await this.mutex.acquire(),
          or = this.trackDatas.find((Wr => Wr.track === rr));
        or && (or.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), Wr()
      }
      async finalize() {
        const rr = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const Wr of this.trackDatas) Wr.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, dr.K)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const rr = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(rr, 6);
          const Wr = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new zo(Wr), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, dr.K)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        rr()
      }
    }
    const wo = new Uint32Array(256);
    for (let Jo = 0; Jo < 256; Jo++) {
      let rr = Jo << 24;
      for (let Wr = 0; Wr < 8; Wr++) rr = 2147483648 & rr ? rr << 1 ^ 79764919 : rr << 1;
      wo[Jo] = rr >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const Oo = new Uint32Array(256);
    for (let Jo = 0; Jo < 256; Jo++) {
      let rr = Jo << 24;
      for (let Wr = 0; Wr < 8; Wr++) rr = 2147483648 & rr ? rr << 1 ^ 79764919 : rr << 1;
      Oo[Jo] = rr >>> 0 & 4294967295
    }
    const ko = rr => {
        let Wr = 4294967295;
        for (let or = 0; or < rr.length; or++) {
          const mr = rr[or];
          Wr = (Wr << 8 ^ Oo[Wr >>> 24 ^ mr]) >>> 0
        }
        return Wr
      },
      ho = new Uint8Array(16);
    {
      const rr = (0, dr.td)(ho);
      ho[0] = 0, rr.setUint16(1, 45069, !1), rr.setUint16(3, 1, !1), ho[5] = 193, ho[6] = 0, ho[7] = 0, rr.setUint16(8, 1, !1), rr.setUint16(10, 61440, !1), rr.setUint32(12, ko(ho.subarray(0, 12)), !1)
    }
    var co;
    or(41077);
    ! function(rr) {
      rr[rr.PCM = 1] = "PCM", rr[rr.IEEE_FLOAT = 3] = "IEEE_FLOAT", rr[rr.ALAW = 6] = "ALAW", rr[rr.MULAW = 7] = "MULAW", rr[rr.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(co || (co = {}));
    or(41080), or(41091), or(40985);
    class bo {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((rr => xr.r.includes(rr)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((rr => xr.d.includes(rr)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((rr => xr.o.includes(rr)))
      }
      _codecUnsupportedHint(rr) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class Go extends bo {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!rr || "object" !== typeof rr) throw new TypeError("options must be an object.");
        if (void 0 !== rr.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(rr.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== rr.minimumFragmentDuration && (!(0, dr.Rb)(rr.minimumFragmentDuration) || rr.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== rr.onFtyp && "function" !== typeof rr.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== rr.onMoov && "function" !== typeof rr.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== rr.onMdat && "function" !== typeof rr.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== rr.onMoof && "function" !== typeof rr.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== rr.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(rr.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = rr
      }
      getSupportedTrackCounts() {
        const rr = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: rr
          },
          audio: {
            min: 0,
            max: rr
          },
          subtitle: {
            min: 0,
            max: rr
          },
          total: {
            min: 0,
            max: rr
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
      _createMuxer(rr) {
        return new No(rr, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class to extends Go {
      constructor(rr) {
        super(rr)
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
        return [...xr.r, ...xr.j, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...xr.o]
      }
      _codecUnsupportedHint(rr) {
        return (new Io).getSupportedCodecs().includes(rr) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class eo extends Go {
      constructor(rr) {
        super(rr)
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
        return [...xr.r, ...xr.j, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...xr.o]
      }
    }
    class Io extends Go {
      constructor(rr) {
        super(rr)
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
        return [...xr.r, ...xr.d]
      }
      _codecUnsupportedHint(rr) {
        return (new to).getSupportedCodecs().includes(rr) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class vo extends bo {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!rr || "object" !== typeof rr) throw new TypeError("options must be an object.");
        if (void 0 !== rr.appendOnly && "boolean" !== typeof rr.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== rr.minimumClusterDuration && (!(0, dr.Rb)(rr.minimumClusterDuration) || rr.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== rr.onEbmlHeader && "function" !== typeof rr.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== rr.onSegmentHeader && "function" !== typeof rr.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== rr.onCluster && "function" !== typeof rr.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = rr
      }
      _createMuxer(rr) {
        return new fo(rr, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const rr = 127;
        return {
          video: {
            min: 0,
            max: rr
          },
          audio: {
            min: 0,
            max: rr
          },
          subtitle: {
            min: 0,
            max: rr
          },
          total: {
            min: 0,
            max: rr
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
        return [...xr.r, ...xr.j, ...xr.m.filter((rr => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(rr))), ...xr.o]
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
    class Mo extends vo {
      constructor(rr) {
        super(rr)
      }
      getSupportedCodecs() {
        return [...xr.r.filter((rr => ["vp8", "vp9", "av1"].includes(rr))), ...xr.d.filter((rr => ["opus", "vorbis"].includes(rr))), ...xr.o]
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
      _codecUnsupportedHint(rr) {
        return (new vo).getSupportedCodecs().includes(rr) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  40985: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => pr
    });
    var mr = or(40988),
      xr = or(40994),
      Vr = or(41003),
      Zr = or(41091),
      dr = or(41064),
      Rr = or(41061),
      gr = or(41036),
      Xr = or(41077),
      nr = or(41020);
    const Sr = ["video", "audio", "subtitle"];
    class Er {
      constructor(rr, Wr, or, mr, xr) {
        this.id = rr, this.output = Wr, this.type = or, this.source = mr, this.metadata = xr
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
      canBePairedWith(rr) {
        if (!(rr instanceof Er)) throw new TypeError("other must be an OutputTrack.");
        if (this === rr) return !1;
        const Wr = (0, mr.pd)(this.metadata.group),
          or = (0, mr.pd)(rr.metadata.group);
        for (const mr of Wr) {
          if (this.type !== rr.type && or.some((rr => mr === rr))) return !0;
          if (or.some((rr => mr._pairedGroups.has(rr)))) return !0
        }
        return !1
      }
    }
    class Br extends Er {
      constructor(rr, Wr, or, mr) {
        super(rr, Wr, "video", or, mr)
      }
    }
    class Nr extends Er {
      constructor(rr, Wr, or, mr) {
        super(rr, Wr, "audio", or, mr)
      }
    }
    class Ur extends Er {
      constructor(rr, Wr, or, mr) {
        super(rr, Wr, "subtitle", or, mr)
      }
    }
    class zr {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(rr) {
        if (!(rr instanceof zr)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === rr) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(rr), rr._pairedGroups.add(this)
      }
    }
    const Dr = rr => {
      if (!rr || "object" !== typeof rr) throw new TypeError("metadata must be an object.");
      if (void 0 !== rr.languageCode && !(0, mr.Jb)(rr.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== rr.name && "string" !== typeof rr.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== rr.disposition && (0, xr.k)(rr.disposition), void 0 !== rr.maximumPacketCount && (!Number.isInteger(rr.maximumPacketCount) || rr.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== rr.bitrate && (!Number.isFinite(rr.bitrate) || rr.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== rr.averageBitrate && (!Number.isFinite(rr.averageBitrate) || rr.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== rr.group && !(rr.group instanceof zr) && (!Array.isArray(rr.group) || rr.group.some((rr => !(rr instanceof zr))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class pr extends mr.g {
      get target() {
        const rr = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(rr);
        const Wr = this._getRootTarget();
        if ((0, mr.Wb)(Wr)) throw new TypeError(rr);
        return Wr
      }
      constructor(rr) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new zr, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new mr.b, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !rr || "object" !== typeof rr) throw new TypeError("options must be an object.");
        if (!(rr.format instanceof Vr.h)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(rr.target instanceof dr.j || rr.target instanceof dr.h)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (rr.target instanceof dr.j && this._rememberTarget(rr.target), void 0 !== rr.initTarget && !(rr.initTarget instanceof dr.j) && "function" !== typeof rr.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== rr.onFinalize && "function" !== typeof rr.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = rr.format, this.Pn = rr.target, this._onFinalize = rr.onFinalize ?? null, this._initTarget = rr.initTarget ?? null, this._initTarget instanceof dr.j && this._rememberTarget(this._initTarget), this._muxer = rr.format._createMuxer(this)
      }
      _getTargetValidated(rr) {
        (0, mr.K)(this.Pn instanceof dr.h);
        const Wr = this.Pn.getTarget(rr),
          or = rr => {
            if (!(rr instanceof dr.j)) throw new TypeError("getTarget must return a Target.");
            return rr
          };
        return (0, mr.Wb)(Wr) ? Wr.then(or) : or(Wr)
      }
      async _getTarget(rr) {
        (0, mr.K)(this.Pn instanceof dr.h);
        const Wr = await this._getTargetValidated(rr);
        return this._emit("target", {
          target: Wr,
          request: rr,
          isRoot: rr.isRoot
        }), "canceled" === this.state ? await Wr._close() : this._rememberTarget(Wr), Wr
      }
      _rememberTarget(rr) {
        this._unfinalizedTargets.add(rr), rr.on("finalized", (() => this._unfinalizedTargets.delete(rr)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, mr.K)(null !== this._initTarget), this._initTarget instanceof dr.j) return this._initTarget;
        const rr = await this._initTarget();
        return "canceled" === this.state ? await rr._close() : this._rememberTarget(rr), rr
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.Pn instanceof dr.j) return this._emit("target", {
          target: this.Pn,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.Pn, this.Pn;
        const rr = {
            path: this.Pn.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          Wr = this._getTargetValidated(rr),
          or = Wr => ("canceled" === this.state ? Wr._close() : this._rememberTarget(Wr), this._emit("target", {
            target: Wr,
            request: rr,
            isRoot: !0
          }), this._rootTarget = Wr, Wr);
        return (0, mr.Wb)(Wr) ? this._rootTargetPromise = Wr.then(or) : or(Wr)
      }
      _getRootWriter(rr) {
        return this._rootWriterPromise ??= (async () => {
          const Wr = await this._getRootTarget(),
            or = new Rr.e(Wr, "boolean" === typeof rr ? rr : rr(Wr));
          return or.start(), or
        })()
      }
      addVideoTrack(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(rr instanceof Zr.o)) throw new TypeError("source must be a VideoSource.");
        if (Dr(Wr), void 0 !== Wr.rotation && ![0, 90, 180, 270].includes(Wr.rotation)) throw new TypeError(`Invalid video rotation: ${Wr.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== Wr.flip && "boolean" !== typeof Wr.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== Wr.transformationMatrix && (!Array.isArray(Wr.transformationMatrix) || 9 !== Wr.transformationMatrix.length || !Wr.transformationMatrix.every((rr => Number.isFinite(rr))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== Wr.frameRate && (!Number.isFinite(Wr.frameRate) || Wr.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${Wr.frameRate}. Must be a positive number.`);
        if (void 0 !== Wr.hasOnlyKeyPackets && "boolean" !== typeof Wr.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== Wr.canBeTransparent && "boolean" !== typeof Wr.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== Wr.decoderConfig && (0, nr.T)({
            decoderConfig: Wr.decoderConfig
          }, rr._codec), void 0 !== Wr.primingPacket) {
          if (!(Wr.primingPacket instanceof Xr.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === Wr.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const or = {
          ...Wr
        };
        return or.group ??= this.defaultTrackGroup, this._addTrack(new Br(this.tracks.length + 1, this, rr, or))
      }
      addAudioTrack(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(rr instanceof Zr.c)) throw new TypeError("source must be an AudioSource.");
        if (Dr(Wr), void 0 !== Wr.decoderConfig && (0, nr.P)({
            decoderConfig: Wr.decoderConfig
          }, rr._codec), void 0 !== Wr.primingPacket) {
          if (!(Wr.primingPacket instanceof Xr.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === Wr.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const or = {
          ...Wr
        };
        return or.group ??= this.defaultTrackGroup, this._addTrack(new Nr(this.tracks.length + 1, this, rr, or))
      }
      addSubtitleTrack(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(rr instanceof Zr.l)) throw new TypeError("source must be a SubtitleSource.");
        Dr(Wr);
        const or = {
          ...Wr
        };
        return or.group ??= this.defaultTrackGroup, this._addTrack(new Ur(this.tracks.length + 1, this, rr, or))
      }
      setMetadataTags(rr) {
        if ((0, xr.j)(rr), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = rr
      }
      _addTrack(rr) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (rr.source._connectedTrack) throw new Error("Source is already used for a track.");
        const Wr = this.format.getSupportedTrackCounts(),
          or = this.tracks.reduce(((Wr, or) => Wr + (or.type === rr.type ? 1 : 0)), 0),
          mr = Wr[rr.type].max;
        if (or === mr) throw new Error(0 === mr ? `${this.format._name} does not support ${rr.type} tracks.` : `${this.format._name} does not support more than ${mr} ${rr.type} track` + (1 === mr ? "" : "s") + ".");
        const xr = Wr.total.max;
        if (this.tracks.length === xr) throw new Error(`${this.format._name} does not support more than ${xr} tracks` + (1 === xr ? "" : "s") + " in total.");
        if (rr.isVideoTrack()) {
          const Wr = this.format.getSupportedVideoCodecs();
          if (0 === Wr.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(rr.source._codec));
          if (!Wr.includes(rr.source._codec)) throw new Error(`Codec '${rr.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${Wr.map((rr=>`'${rr}'`)).join(", ")}.` + this.format._codecUnsupportedHint(rr.source._codec))
        } else if (rr.isAudioTrack()) {
          const Wr = this.format.getSupportedAudioCodecs();
          if (0 === Wr.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(rr.source._codec));
          if (!Wr.includes(rr.source._codec)) throw new Error(`Codec '${rr.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${Wr.map((rr=>`'${rr}'`)).join(", ")}.` + this.format._codecUnsupportedHint(rr.source._codec))
        } else if (rr.isSubtitleTrack()) {
          const Wr = this.format.getSupportedSubtitleCodecs();
          if (0 === Wr.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(rr.source._codec));
          if (!Wr.includes(rr.source._codec)) throw new Error(`Codec '${rr.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${Wr.map((rr=>`'${rr}'`)).join(", ")}.` + this.format._codecUnsupportedHint(rr.source._codec))
        }
        return this.tracks.push(rr), rr.source._connectedTrack = rr, rr
      }
      hasEnoughTracks() {
        const rr = this.format.getSupportedTrackCounts();
        for (const or of Sr) {
          if (this.tracks.reduce(((rr, Wr) => rr + (Wr.type === or ? 1 : 0)), 0) < rr[or].min) return !1
        }
        const Wr = rr.total.min;
        return !(this.tracks.length < Wr)
      }
      async start() {
        const rr = this.format.getSupportedTrackCounts();
        for (const or of Sr) {
          const Wr = this.tracks.reduce(((rr, Wr) => rr + (Wr.type === or ? 1 : 0)), 0),
            mr = rr[or].min;
          if (Wr < mr) throw new Error(mr === rr[or].max ? `${this.format._name} requires exactly ${mr} ${or} track${1===mr?"":"s"}.` : `${this.format._name} requires at least ${mr} ${or} track${1===mr?"":"s"}.`)
        }
        const Wr = rr.total.min;
        if (this.tracks.length < Wr) throw new Error(Wr === rr.total.max ? `${this.format._name} requires exactly ${Wr} track` + (1 === Wr ? "" : "s") + "." : `${this.format._name} requires at least ${Wr} track` + (1 === Wr ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (gr.b._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const rr = this._mutex.acquire();
          try {
            await this._muxer.start();
            const rr = this.tracks.map((rr => rr.source._start()));
            await Promise.all(rr)
          } finally {
            (await rr)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const rr = await this._mutex.acquire();
          try {
            const rr = this.tracks.map((rr => rr.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(rr), await Promise.all([...this._unfinalizedTargets].map((rr => rr._close()))), this._unfinalizedTargets.clear()
          } finally {
            rr()
          }
        })() : void("finalized" === this.state && gr.b._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (gr.b._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const rr = await this._mutex.acquire();
          try {
            const rr = this.tracks.map((rr => rr.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(rr), await this._muxer.finalize(), this._rootWriterPromise) {
              const rr = await this._rootWriterPromise;
              rr.finalized || (await rr.flush(), await rr.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (Wr) {
            throw this.state = "canceled", Wr
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((rr => rr._close().catch((() => {}))))), this._unfinalizedTargets.clear(), rr()
          }
        })()
      }
    }
  },
  41077: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr,
      d: () => xr
    });
    var mr = or(40988);
    const xr = new Uint8Array(0);
    class Vr {
      constructor(rr, Wr, or, mr) {
        let Vr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          Zr = arguments.length > 5 ? arguments[5] : void 0,
          dr = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = rr, this.type = Wr, this.timestamp = or, this.duration = mr, this.sequenceNumber = Vr, rr === xr && void 0 === Zr) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === Zr && (Zr = rr.byteLength), !(rr instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== Wr && "delta" !== Wr) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(or)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(mr) || mr < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(Vr)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(Zr) || Zr < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== dr && ("object" !== typeof dr || !dr)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== dr?.alpha && !(dr.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== dr?.alphaByteLength && (!Number.isInteger(dr.alphaByteLength) || dr.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = Zr, this.sideData = dr ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === xr
      }
      get microsecondTimestamp() {
        return Math.trunc(mr.u * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(mr.u * this.duration)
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
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: rr,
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
      static fromEncodedChunk(rr, Wr) {
        if (!(rr instanceof EncodedVideoChunk || rr instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const or = new Uint8Array(rr.byteLength);
        return rr.copyTo(or), new Vr(or, rr.type, rr.timestamp / 1e6, (rr.duration ?? 0) / 1e6, void 0, void 0, Wr)
      }
      clone(rr) {
        if (void 0 !== rr && ("object" !== typeof rr || null === rr)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== rr?.data && !(rr.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== rr?.type && "key" !== rr.type && "delta" !== rr.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== rr?.timestamp && !Number.isFinite(rr.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== rr?.duration && !Number.isFinite(rr.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== rr?.sequenceNumber && !Number.isFinite(rr.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== rr?.sideData && ("object" !== typeof rr.sideData || null === rr.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new Vr(rr?.data ?? this.data, rr?.type ?? this.type, rr?.timestamp ?? this.timestamp, rr?.duration ?? this.duration, rr?.sequenceNumber ?? this.sequenceNumber, this.byteLength, rr?.sideData ?? this.sideData)
      }
    }
  },
  41086: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => kr,
      d: () => Er,
      f: () => vr,
      g: () => er,
      h: () => Lr
    });
    var mr = or(40988),
      xr = or(41036),
      Vr = function(rr, Wr, or) {
        if (null !== Wr && void 0 !== Wr) {
          if ("object" !== typeof Wr && "function" !== typeof Wr) throw new TypeError("Object expected.");
          var mr, xr;
          if (or) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            mr = Wr[Symbol.asyncDispose]
          }
          if (void 0 === mr) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            mr = Wr[Symbol.dispose], or && (xr = mr)
          }
          if ("function" !== typeof mr) throw new TypeError("Object not disposable.");
          xr && (mr = function() {
            try {
              xr.call(this)
            } catch (rr) {
              return Promise.reject(rr)
            }
          }), rr.stack.push({
            value: Wr,
            dispose: mr,
            async: or
          })
        } else or && rr.stack.push({
          async: !0
        });
        return Wr
      },
      Zr = function(rr) {
        return function(Wr) {
          function or(or) {
            Wr.error = Wr.hasError ? new rr(or, Wr.error, "An error was suppressed during disposal.") : or, Wr.hasError = !0
          }
          var mr, xr = 0;
          return function rr() {
            for (; mr = Wr.stack.pop();) try {
              if (!mr.async && 1 === xr) return xr = 0, Wr.stack.push(mr), Promise.resolve().then(rr);
              if (mr.dispose) {
                var Vr = mr.dispose.call(mr.value);
                if (mr.async) return xr |= 2, Promise.resolve(Vr).then(rr, (function(Wr) {
                  return or(Wr), rr()
                }))
              } else xr |= 1
            } catch (Zr) {
              or(Zr)
            }
            if (1 === xr) return Wr.hasError ? Promise.reject(Wr.error) : Promise.resolve();
            if (Wr.hasError) throw Wr.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(rr, Wr, or) {
        var mr = new Error(or);
        return mr.name = "SuppressedError", mr.error = rr, mr.suppressed = Wr, mr
      });
    (0, mr.yc)();
    let dr = -1 / 0,
      Rr = -1 / 0,
      gr = null;
    "undefined" !== typeof FinalizationRegistry && (gr = new FinalizationRegistry((rr => {
      const Wr = performance.now();
      "video" === rr.type ? (Wr - dr >= 1e3 && (xr.b._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), dr = Wr), "undefined" !== typeof VideoFrame && rr.data instanceof VideoFrame && rr.data.close()) : (Wr - Rr >= 1e3 && (xr.b._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), Rr = Wr), "undefined" !== typeof AudioData && rr.data instanceof AudioData && rr.data.close())
    })));
    class Xr {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const nr = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      Sr = new Set(nr);
    class Er {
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
        return Math.trunc(mr.u * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(mr.u * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(rr, Wr) {
        if (this._closed = !1, rr instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && rr instanceof SharedArrayBuffer || ArrayBuffer.isView(rr)) {
          if (!Wr || "object" !== typeof Wr) throw new TypeError("init must be an object.");
          if (void 0 === Wr.format || !Sr.has(Wr.format)) throw new TypeError("init.format must be one of: " + nr.join(", "));
          if (!Number.isInteger(Wr.codedWidth) || Wr.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(Wr.codedHeight) || Wr.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== Wr.rotation && ![0, 90, 180, 270].includes(Wr.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Wr.flip && "boolean" !== typeof Wr.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Wr.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Wr.duration && (!Number.isFinite(Wr.duration) || Wr.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== Wr.layout) {
            if (!Array.isArray(Wr.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const rr of Wr.layout) {
              if (!rr || "object" !== typeof rr || Array.isArray(rr)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(rr.offset) || rr.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(rr.stride) || rr.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== Wr.visibleRect && (0, mr.Dd)(Wr.visibleRect, "init.visibleRect"), void 0 !== Wr.displayWidth && (!Number.isInteger(Wr.displayWidth) || Wr.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== Wr.displayHeight && (!Number.isInteger(Wr.displayHeight) || Wr.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== Wr.displayWidth !== (void 0 !== Wr.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = Wr.format, this.rotation = Wr.rotation ?? 0, this.flip = Wr.flip ?? !1, this.timestamp = Wr.timestamp, this.duration = Wr.duration ?? 0;
          const or = Wr.layout ?? Qr(Wr.format, Wr.codedWidth, Wr.codedHeight);
          let xr = Wr.colorSpace ?? null;
          null === xr && (xr = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: Wr.visibleRect?.left ?? 0,
            top: Wr.visibleRect?.top ?? 0,
            width: Wr.visibleRect?.width ?? Wr.codedWidth,
            height: Wr.visibleRect?.height ?? Wr.codedHeight
          }, void 0 !== Wr.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? Wr.displayWidth : Wr.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? Wr.displayHeight : Wr.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = Wr._doNotCopy ? (0, mr.xd)(rr) : (0, mr.xd)(rr).slice(), this._layout = or, this.colorSpace = new Dr(xr)
        } else if ("undefined" !== typeof VideoFrame && rr instanceof VideoFrame) {
          if (void 0 !== Wr?.rotation && ![0, 90, 180, 270].includes(Wr.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Wr?.flip && "boolean" !== typeof Wr.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== Wr?.timestamp && !Number.isFinite(Wr?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== Wr?.duration && (!Number.isFinite(Wr.duration) || Wr.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== Wr?.visibleRect && (0, mr.Dd)(Wr.visibleRect, "init.visibleRect"), this._data = rr, this._layout = null, this.format = rr.format, this.visibleRect = {
            left: rr.visibleRect?.x ?? 0,
            top: rr.visibleRect?.y ?? 0,
            width: rr.visibleRect?.width ?? rr.codedWidth,
            height: rr.visibleRect?.height ?? rr.codedHeight
          }, this.rotation = Wr?.rotation ?? 0, this.flip = Wr?.flip ?? !1, this.squarePixelWidth = rr.displayWidth, this.squarePixelHeight = rr.displayHeight, this.timestamp = Wr?.timestamp ?? rr.timestamp / 1e6, this.duration = Wr?.duration ?? (rr.duration ?? 0) / 1e6, this.colorSpace = new Dr(rr.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && rr instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && rr instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && rr instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && rr instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && rr instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && rr instanceof OffscreenCanvas) {
          if (!Wr || "object" !== typeof Wr) throw new TypeError("init must be an object.");
          if (void 0 !== Wr.rotation && ![0, 90, 180, 270].includes(Wr.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Wr.flip && "boolean" !== typeof Wr.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Wr.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Wr.duration && (!Number.isFinite(Wr.duration) || Wr.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== Wr.visibleRect && (0, mr.Dd)(Wr.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new Er(new VideoFrame(rr, {
            timestamp: Math.trunc(Wr.timestamp * mr.u),
            duration: Math.trunc((Wr.duration ?? 0) * mr.u) || void 0,
            visibleRect: Wr.visibleRect && {
              x: Wr.visibleRect.left,
              y: Wr.visibleRect.top,
              width: Wr.visibleRect.width,
              height: Wr.visibleRect.height
            }
          }), Wr);
          let or = 0,
            xr = 0;
          if ("naturalWidth" in rr ? (or = rr.naturalWidth, xr = rr.naturalHeight) : "videoWidth" in rr ? (or = rr.videoWidth, xr = rr.videoHeight) : "width" in rr && (or = Number(rr.width), xr = Number(rr.height)), !or || !xr) throw new TypeError("Could not determine dimensions.");
          const Vr = Wr.visibleRect ?? {
              left: 0,
              top: 0,
              width: or,
              height: xr
            },
            Zr = new OffscreenCanvas(Vr.width, Vr.height),
            dr = Zr.getContext("2d", {
              alpha: (0, mr.Ib)(),
              willReadFrequently: !0
            });
          if (!dr) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          dr.drawImage(rr, -Vr.left, -Vr.top), this._data = Zr, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: Vr.width,
            height: Vr.height
          }, this.squarePixelWidth = Vr.width, this.squarePixelHeight = Vr.height, this.rotation = Wr.rotation ?? 0, this.flip = Wr.flip ?? !1, this.timestamp = Wr.timestamp, this.duration = Wr.duration ?? 0, this.colorSpace = new Dr({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(rr instanceof Xr)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!Wr || "object" !== typeof Wr) throw new TypeError("init must be an object.");
          if (void 0 !== Wr.rotation && ![0, 90, 180, 270].includes(Wr.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Wr.flip && "boolean" !== typeof Wr.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Wr.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Wr.duration && (!Number.isFinite(Wr.duration) || Wr.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = rr, rr._referenceCount++, this.format = rr.getFormat(), null !== this.format && !nr.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: rr.getCodedWidth(),
              height: rr.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = rr.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = rr.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = Wr.rotation ?? 0, this.flip = Wr.flip ?? !1, this.timestamp = Wr.timestamp, this.duration = Wr.duration ?? 0, this.colorSpace = rr.getColorSpace()
        }
        this.encodeOptions = Wr?.encodeOptions ?? {}, this.pixelAspectRatio = (0, mr.jd)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), gr?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, mr.K)(null !== this._data), this._data instanceof Xr ? new Er(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : pr(this._data) ? new Er(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, mr.K)(this._layout), new Er(this._data, {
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
        })) : new Er(this._data, {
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
        this._closed || (gr?.unregister(this), this._data instanceof Xr ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : pr(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (lr(rr), this._closed) throw new Error("VideoSample is closed.");
        if (null == (rr.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (pr(this._data)) return this._data.allocationSize(rr);
        return ar(this, rr).allocationSize
      }
      async copyTo(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, mr.Ab)(rr)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (lr(Wr), this._closed) throw new Error("VideoSample is closed.");
        if (null == (Wr.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, mr.K)(null !== this._data), pr(this._data)) return this._data.copyTo(rr, Wr);
        if (Wr.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(Wr.format)) {
          if (!(this._data instanceof Xr)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const or = this.toVideoFrame(),
              mr = await or.copyTo(rr, Wr);
            return or.close(), mr
          } {
            const or = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const mr = Vr(or, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, Wr.colorSpace ?? "srgb"), !1);
              if (!(mr instanceof Er)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(mr.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${mr.format}' instead.`);
              return await mr.copyTo(rr, Wr)
            } catch (Sr) {
              or.error = Sr, or.hasError = !0
            } finally {
              Zr(or)
            }
          }
        }
        const or = ar(this, Wr);
        (0, mr.K)(this.format);
        const xr = (0, mr.xd)(rr);
        if (xr.byteLength < or.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${or.allocationSize}, Available: ${xr.byteLength}`);
        const dr = Fr(this.format);
        let Rr;
        if (this._data instanceof Xr) {
          let rr = this._data.getDataPlanes();
          if ((0, mr.Wb)(rr) && (rr = await rr), !Array.isArray(rr) || rr.some((rr => !(rr.data instanceof Uint8Array) || !Number.isInteger(rr.stride) || rr.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          Rr = rr
        } else if (this._data instanceof Uint8Array)(0, mr.K)(this._layout), (0, mr.K)(this._layout.length === dr.length), Rr = this._layout.map(((rr, Wr) => {
          const or = Math.ceil(this.codedHeight / dr[Wr].heightDivisor);
          return {
            data: this._data.subarray(rr.offset, rr.offset + rr.stride * or),
            stride: rr.stride
          }
        }));
        else {
          const rr = this._data.getContext("2d");
          (0, mr.K)(rr);
          const Wr = rr.getImageData(0, 0, this.codedWidth, this.codedHeight);
          Rr = [{
            data: (0, mr.xd)(Wr.data),
            stride: 4 * this.codedWidth
          }]
        }
        const gr = [],
          nr = dr.length;
        for (let mr = 0; mr < nr; mr++) {
          const rr = or.computedLayouts[mr],
            Wr = Rr[mr].stride,
            Vr = Rr[mr].data;
          let Zr = rr.sourceTop * Wr;
          Zr += rr.sourceLeftBytes;
          let dr = rr.destinationOffset;
          const Xr = rr.sourceWidthBytes,
            nr = {
              offset: dr,
              stride: rr.destinationStride
            };
          for (let or = 0; or < rr.sourceHeight; or++) {
            if (Zr + Xr > Vr.byteLength) throw new Error("Source buffer OOB read.");
            if (dr + Xr > xr.byteLength) throw new Error("Destination buffer OOB write.");
            const or = Vr.subarray(Zr, Zr + Xr);
            xr.set(or, dr), Zr += Wr, dr += rr.destinationStride
          }
          gr.push(nr)
        }
        if (void 0 !== Wr.format) {
          const rr = this.format.startsWith("RGB") !== Wr.format.startsWith("RGB"),
            mr = this.format.includes("X") && Wr.format.includes("A");
          if (rr || mr)
            for (let Wr = 0; Wr < or.allocationSize; Wr += 4) {
              if (rr) {
                const rr = xr[Wr],
                  or = xr[Wr + 2];
                xr[Wr] = or, xr[Wr + 2] = rr
              }
              mr && (xr[Wr + 3] = 255)
            }
        }
        return gr
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, mr.K)(null !== this._data), this._data instanceof Xr) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const rr = this._data.getDataPlanes();
          if ((0, mr.Wb)(rr)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const Wr = rr.reduce(((rr, Wr) => rr + Wr.data.byteLength), 0),
            or = new Uint8Array(Wr);
          let xr = 0;
          const Vr = [];
          for (const mr of rr) or.set(mr.data, xr), Vr.push(xr), xr += mr.data.byteLength;
          return new VideoFrame(or, {
            format: this.format,
            layout: rr.map(((rr, Wr) => ({
              offset: Vr[Wr],
              stride: rr.stride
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
        return pr(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, mr.K)(this._layout), new VideoFrame(this._data, {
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
      draw(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
        let gr = 0,
          Xr = 0,
          nr = this.displayWidth,
          Sr = this.displayHeight,
          Er = 0,
          Br = 0,
          Nr = this.displayWidth,
          Ur = this.displayHeight;
        if (void 0 !== Vr ? (gr = Wr, Xr = or, nr = mr, Sr = xr, Er = Vr, Br = Zr, void 0 !== dr ? (Nr = dr, Ur = Rr) : (Nr = nr, Ur = Sr)) : (Er = Wr, Br = or, void 0 !== mr && (Nr = mr, Ur = xr)), !("undefined" !== typeof CanvasRenderingContext2D && rr instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && rr instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(gr)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(Xr)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(nr) || nr < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(Sr) || Sr < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(Er)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(Br)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(Nr) || Nr < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(Ur) || Ur < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: gr,
          sy: Xr,
          sWidth: nr,
          sHeight: Sr
        } = this._unmapSourceRegion(gr, Xr, nr, Sr, this.rotation, this.flip));
        const zr = this.toCanvasImageSource();
        rr.save();
        const Dr = Er + Nr / 2,
          pr = Br + Ur / 2;
        rr.translate(Dr, pr), this.flip && rr.scale(-1, 1), rr.rotate(this.rotation * Math.PI / 180);
        const Kr = this.rotation % 180 === 0 ? 1 : Nr / Ur;
        rr.scale(1 / Kr, Kr), rr.drawImage(zr, gr, Xr, nr, Sr, -Nr / 2, -Ur / 2, Nr, Ur), rr.restore()
      }
      drawWithFit(rr, Wr) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && rr instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && rr instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Wr || "object" !== typeof Wr) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(Wr.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== Wr.rotation && ![0, 90, 180, 270].includes(Wr.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== Wr.flip && "boolean" !== typeof Wr.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== Wr.crop && Lr(Wr.crop, "options.");
        const or = rr.canvas.width,
          mr = rr.canvas.height,
          xr = Wr.rotation ?? this.rotation,
          Vr = Wr.flip ?? this.flip,
          [Zr, dr] = xr % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let Rr, gr, Xr, nr, Sr = Wr.crop;
        Sr && (Sr = Kr(Sr, Zr, dr));
        const {
          sx: Er,
          sy: Br,
          sWidth: Nr,
          sHeight: Ur
        } = this._unmapSourceRegion(Wr.crop?.left ?? 0, Wr.crop?.top ?? 0, Wr.crop?.width ?? Zr, Wr.crop?.height ?? dr, xr, Vr);
        if ("fill" === Wr.fit) Rr = 0, gr = 0, Xr = or, nr = mr;
        else {
          const [rr, xr] = Wr.crop ? [Wr.crop.width, Wr.crop.height] : [Zr, dr], Vr = "contain" === Wr.fit ? Math.min(or / rr, mr / xr) : Math.max(or / rr, mr / xr);
          Xr = rr * Vr, nr = xr * Vr, Rr = (or - Xr) / 2, gr = (mr - nr) / 2
        }
        rr.save();
        const zr = xr % 180 === 0 ? 1 : Xr / nr;
        rr.translate(or / 2, mr / 2), Vr && rr.scale(-1, 1), rr.rotate(xr * Math.PI / 180), rr.scale(1 / zr, zr), rr.translate(-or / 2, -mr / 2), rr.drawImage(this.toCanvasImageSource(), Er, Br, Nr, Ur, Rr, gr, Xr, nr), rr.restore()
      }
      _unmapSourceRegion(rr, Wr, or, mr, xr, Vr) {
        if (Vr) {
          rr = (xr % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - rr - or
        }
        return 90 === xr ? [rr, Wr, or, mr] = [Wr, this.squarePixelHeight - rr - or, mr, or] : 180 === xr ? [rr, Wr] = [this.squarePixelWidth - rr - or, this.squarePixelHeight - Wr - mr] : 270 === xr && ([rr, Wr, or, mr] = [this.squarePixelWidth - Wr - mr, rr, mr, or]), {
          sx: rr,
          sy: Wr,
          sWidth: or,
          sHeight: mr
        }
      }
      _drawWithFitAndMipmapping(rr, Wr, or) {
        const mr = rr.width,
          xr = rr.height,
          [Vr, Zr] = or.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          dr = or.crop ? or.crop.width : Vr,
          Rr = or.crop ? or.crop.height : Zr;
        let gr = 0;
        2 * mr < dr && 2 * xr < Rr && (gr = Math.floor(Math.log2(Math.min(dr / mr, Rr / xr))));
        const Xr = mr * 2 ** gr,
          nr = xr * 2 ** gr,
          {
            canvas: Sr,
            context: Er,
            isNew: Br
          } = gr > 0 ? zr(Xr, nr) : {
            canvas: rr,
            context: Wr,
            isNew: or.targetIsFresh
          };
        Er.imageSmoothingQuality = "high", or.fillBlack ? (Er.fillStyle = "black", Er.fillRect(0, 0, Xr, nr)) : Br || Er.clearRect(0, 0, Xr, nr), this.drawWithFit(Er, {
          fit: or.fit,
          rotation: or.rotation,
          flip: or.flip,
          crop: or.crop
        }), Er.globalCompositeOperation = "copy";
        for (let Nr = gr; Nr > 1; Nr--) {
          const rr = mr * 2 ** Nr,
            Wr = xr * 2 ** Nr;
          Er.drawImage(Sr, 0, 0, rr, Wr, 0, 0, rr / 2, Wr / 2)
        }
        Er.globalCompositeOperation = "source-over", gr > 0 && (Wr.imageSmoothingQuality = "high", Wr.globalCompositeOperation = "copy", Wr.drawImage(Sr, 0, 0, 2 * mr, 2 * xr, 0, 0, mr, xr), Wr.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, mr.K)(null !== this._data), this._data instanceof Xr || this._data instanceof Uint8Array) {
          const rr = this.toVideoFrame();
          return queueMicrotask((() => rr.close())), rr
        }
        return this._data
      }
      async transform(rr) {
        if (!rr || "object" !== typeof rr) throw new TypeError("options must be an object.");
        if (void 0 !== rr.width && (!Number.isInteger(rr.width) || rr.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== rr.height && (!Number.isInteger(rr.height) || rr.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== rr.roundDimensionsTo && (!Number.isInteger(rr.roundDimensionsTo) || rr.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== rr.fit && !["fill", "contain", "cover"].includes(rr.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== rr.width && void 0 !== rr.height && void 0 === rr.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== rr.rotate && ![0, 90, 180, 270].includes(rr.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== rr.flip && "boolean" !== typeof rr.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== rr.crop && Lr(rr.crop, "options."), void 0 !== rr.alpha && !["keep", "discard"].includes(rr.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: Wr,
          flip: or
        } = (0, mr.hb)(this.rotation, this.flip, rr.rotate ?? 0, rr.flip ?? !1), [xr, Vr] = Wr % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let Zr = rr.crop;
        Zr && (Zr = Kr(Zr, xr, Vr));
        const dr = Zr ? Zr.width : xr,
          Rr = Zr ? Zr.height : Vr,
          gr = dr / Rr;
        let Xr, nr;
        void 0 !== rr.width && void 0 === rr.height ? (Xr = rr.width, nr = Xr / gr) : void 0 === rr.width && void 0 !== rr.height ? (nr = rr.height, Xr = nr * gr) : void 0 !== rr.width && void 0 !== rr.height ? (Xr = rr.width, nr = rr.height) : (Xr = dr, nr = Rr), Xr = (0, mr.Uc)(Xr, rr.roundDimensionsTo ?? 1), nr = (0, mr.Uc)(nr, rr.roundDimensionsTo ?? 1);
        const Sr = {
          width: Xr,
          height: nr,
          fit: rr.fit ?? "fill",
          rotation: Wr,
          flip: or,
          crop: Zr ?? {
            left: 0,
            top: 0,
            width: xr,
            height: Vr
          },
          alpha: rr.alpha ?? "keep"
        };
        for (const Er of Br) {
          let rr = Er(this, Sr);
          if ((0, mr.Wb)(rr) && (rr = await rr), null !== rr) return rr
        }
        const {
          canvas: Nr,
          context: Ur,
          isNew: Dr
        } = zr(Sr.width, Sr.height);
        return this._drawWithFitAndMipmapping(Nr, Ur, {
          fit: Sr.fit,
          rotation: Sr.rotation,
          flip: Sr.flip,
          crop: Sr.crop,
          targetIsFresh: Dr,
          fillBlack: "discard" === Sr.alpha
        }), new Er(Nr, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(rr) {
        if (![0, 90, 180, 270].includes(rr)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = rr
      }
      setFlip(rr) {
        if ("boolean" !== typeof rr) throw new TypeError("newFlip must be a boolean.");
        this.flip = rr
      }
      setTimestamp(rr) {
        if (!Number.isFinite(rr)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = rr
      }
      setDuration(rr) {
        if (!Number.isFinite(rr) || rr < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = rr
      }
      setEncodeOptions(rr) {
        if (!rr || "object" !== typeof rr) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = rr
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const Br = [],
      Nr = [];
    let Ur = 0;
    const zr = (rr, Wr) => {
      for (const mr of Nr)
        if (mr.canvas.width === rr && mr.canvas.height === Wr) return mr.age = Ur++, {
          canvas: mr.canvas,
          context: mr.context,
          isNew: !1
        };
      let or;
      if ("undefined" !== typeof OffscreenCanvas) or = new OffscreenCanvas(rr, Wr);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        or = document.createElement("canvas"), or.width = rr, or.height = Wr
      }
      const xr = or.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!xr) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return Nr.length >= 3 && Nr.splice((0, mr.H)(Nr, (rr => rr.age)), 1), Nr.push({
        canvas: or,
        context: xr,
        age: Ur++
      }), {
        canvas: or,
        context: xr,
        isNew: !0
      }
    };
    class Dr {
      constructor(rr) {
        if (void 0 !== rr) {
          if (!rr || "object" !== typeof rr) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const Wr = Object.keys(mr.c);
          if (null != rr.primaries && !Wr.includes(rr.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${Wr.join(", ")}.`);
          const or = Object.keys(mr.v);
          if (null != rr.transfer && !or.includes(rr.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${or.join(", ")}.`);
          const xr = Object.keys(mr.n);
          if (null != rr.matrix && !xr.includes(rr.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${xr.join(", ")}.`);
          if (null != rr.fullRange && "boolean" !== typeof rr.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = rr?.primaries ?? null, this.transfer = rr?.transfer ?? null, this.matrix = rr?.matrix ?? null, this.fullRange = rr?.fullRange ?? null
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
    const pr = rr => "undefined" !== typeof VideoFrame && rr instanceof VideoFrame,
      Kr = (rr, Wr, or) => {
        const xr = Math.min(rr.left, Wr),
          Vr = Math.min(rr.top, or),
          Zr = Math.min(rr.width, Wr - xr),
          dr = Math.min(rr.height, or - Vr);
        return (0, mr.K)(Zr >= 0), (0, mr.K)(dr >= 0), {
          left: xr,
          top: Vr,
          width: Zr,
          height: dr
        }
      },
      Lr = (rr, Wr) => {
        if (!rr || "object" !== typeof rr) throw new TypeError(Wr + "crop, when provided, must be an object.");
        if (!Number.isInteger(rr.left) || rr.left < 0) throw new TypeError(Wr + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(rr.top) || rr.top < 0) throw new TypeError(Wr + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(rr.width) || rr.width < 0) throw new TypeError(Wr + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(rr.height) || rr.height < 0) throw new TypeError(Wr + "crop.height must be a non-negative integer.")
      },
      lr = rr => {
        if (!rr || "object" !== typeof rr) throw new TypeError("options must be an object.");
        if (void 0 !== rr.colorSpace && !["display-p3", "srgb"].includes(rr.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== rr.format && "string" !== typeof rr.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== rr.layout) {
          if (!Array.isArray(rr.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const Wr of rr.layout) {
            if (!Wr || "object" !== typeof Wr) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(Wr.offset) || Wr.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(Wr.stride) || Wr.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== rr.rect) {
          if (!rr.rect || "object" !== typeof rr.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== rr.rect.x && (!Number.isInteger(rr.rect.x) || rr.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== rr.rect.y && (!Number.isInteger(rr.rect.y) || rr.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== rr.rect.width && (!Number.isInteger(rr.rect.width) || rr.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== rr.rect.height && (!Number.isInteger(rr.rect.height) || rr.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      Qr = (rr, Wr, or) => {
        const mr = Fr(rr),
          xr = [];
        let Vr = 0;
        for (const Zr of mr) {
          const rr = Math.ceil(Wr / Zr.widthDivisor),
            mr = Math.ceil(or / Zr.heightDivisor),
            dr = rr * Zr.sampleBytes,
            Rr = dr * mr;
          xr.push({
            offset: Vr,
            stride: dr
          }), Vr += Rr
        }
        return xr
      },
      Fr = rr => {
        const Wr = (rr, Wr, or, mr, xr) => {
          const Vr = [{
            sampleBytes: rr,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: Wr,
            widthDivisor: or,
            heightDivisor: mr
          }, {
            sampleBytes: Wr,
            widthDivisor: or,
            heightDivisor: mr
          }];
          return xr && Vr.push({
            sampleBytes: rr,
            widthDivisor: 1,
            heightDivisor: 1
          }), Vr
        };
        switch (rr) {
          case "I420":
            return Wr(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return Wr(2, 2, 2, 2, !1);
          case "I420A":
            return Wr(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return Wr(2, 2, 2, 2, !0);
          case "I422":
            return Wr(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return Wr(2, 2, 2, 1, !1);
          case "I422A":
            return Wr(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return Wr(2, 2, 2, 1, !0);
          case "I444":
            return Wr(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return Wr(2, 2, 1, 1, !1);
          case "I444A":
            return Wr(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return Wr(2, 2, 1, 1, !0);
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
            (0, mr.I)(rr), (0, mr.K)(!1)
        }
      },
      ar = (rr, Wr) => {
        const or = {
            left: 0,
            top: 0,
            width: rr.codedWidth,
            height: rr.codedHeight
          },
          mr = Wr.rect,
          xr = Cr(or, mr, rr.codedWidth, rr.codedHeight, rr.format),
          Vr = Wr.layout;
        let Zr;
        if (Wr.format && Wr.format !== rr.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(Wr.format)) throw new Error("NotSupportedError: Invalid destination format.");
          Zr = Wr.format
        } else Zr = rr.format;
        return fr(xr, Zr, Vr)
      },
      Cr = (rr, Wr, or, mr, xr) => {
        const Vr = {
          ...rr
        };
        if (void 0 !== Wr) {
          if (0 === Wr.width || 0 === Wr.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((Wr.x || 0) + (Wr.width || 0) > or) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((Wr.y || 0) + (Wr.height || 0) > mr) throw new TypeError("visibleRect exceeds codedHeight.");
          Vr.x = Wr.x || 0, Vr.y = Wr.y || 0, Vr.width = Wr.width || 0, Vr.height = Wr.height || 0
        }
        if (!Ar(xr, Vr)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return Vr
      },
      Ar = (rr, Wr) => {
        if (null === rr) return !0;
        const or = Fr(rr);
        for (let mr = 0; mr < or.length; mr++) {
          const rr = or[mr],
            xr = rr.widthDivisor,
            Vr = rr.heightDivisor;
          if ((Wr.x || 0) % xr !== 0) return !1;
          if ((Wr.y || 0) % Vr !== 0) return !1
        }
        return !0
      },
      fr = (rr, Wr, or) => {
        const mr = Fr(Wr),
          xr = mr.length;
        if (void 0 !== or && or.length !== xr) throw new TypeError(`Layout must have ${xr} planes.`);
        let Vr = 0;
        const Zr = [],
          dr = [];
        for (let Rr = 0; Rr < xr; Rr++) {
          const Wr = mr[Rr],
            xr = Wr.sampleBytes,
            gr = Wr.widthDivisor,
            Xr = Wr.heightDivisor,
            nr = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (nr.sourceTop = Math.ceil(Math.trunc(rr.y || 0) / Xr), nr.sourceHeight = Math.ceil(Math.trunc(rr.height || 0) / Xr), nr.sourceLeftBytes = Math.floor(Math.trunc(rr.x || 0) / gr) * xr, nr.sourceWidthBytes = Math.floor(Math.trunc(rr.width || 0) / gr) * xr, void 0 !== or) {
            const rr = or[Rr];
            if (rr.stride < nr.sourceWidthBytes) throw new TypeError(`Stride for plane ${Rr} is too small.`);
            nr.destinationOffset = rr.offset, nr.destinationStride = rr.stride
          } else nr.destinationOffset = Vr, nr.destinationStride = nr.sourceWidthBytes;
          const Sr = nr.destinationStride * nr.sourceHeight + nr.destinationOffset;
          if (Sr > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          dr.push(Sr), Vr = Math.max(Vr, Sr);
          for (let rr = 0; rr < Rr; rr++) {
            const Wr = Zr[rr];
            if (!(dr[Rr] <= Wr.destinationOffset || dr[rr] <= nr.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          Zr.push(nr)
        }
        return {
          allocationSize: Vr,
          computedLayouts: Zr
        }
      },
      wr = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class Or {
      constructor() {
        this._referenceCount = 0
      }
    }
    class kr {
      get microsecondTimestamp() {
        return Math.trunc(mr.u * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(mr.u * this.duration)
      }
      constructor(rr) {
        if (this._closed = !1, tr(rr)) {
          if (null === rr.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = rr, this.format = rr.format, this.sampleRate = rr.sampleRate, this.numberOfFrames = rr.numberOfFrames, this.numberOfChannels = rr.numberOfChannels, this.timestamp = rr.timestamp / 1e6, this.duration = rr.numberOfFrames / rr.sampleRate
        } else if (rr instanceof Or) {
          if (this._data = rr, rr._referenceCount++, this.format = rr.getFormat(), !wr.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = rr.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = rr.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = rr.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = rr.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!rr || "object" !== typeof rr) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!wr.has(rr.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(rr.sampleRate) || rr.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(rr.numberOfChannels) || 0 === rr.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(rr?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const Wr = rr.data.byteLength / (hr(rr.format) * rr.numberOfChannels);
          if (!Number.isInteger(Wr)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let or;
          if (this.format = rr.format, this.sampleRate = rr.sampleRate, this.numberOfFrames = Wr, this.numberOfChannels = rr.numberOfChannels, this.timestamp = rr.timestamp, this.duration = Wr / rr.sampleRate, rr.data instanceof ArrayBuffer) or = new Uint8Array(rr.data);
          else {
            if (!ArrayBuffer.isView(rr.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            or = new Uint8Array(rr.data.buffer, rr.data.byteOffset, rr.data.byteLength)
          }
          const mr = this.numberOfFrames * this.numberOfChannels * hr(this.format);
          if (or.byteLength < mr) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = or
        }
        gr?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(rr) {
        if (!rr || "object" !== typeof rr) throw new TypeError("options must be an object.");
        if (!Number.isInteger(rr.planeIndex) || rr.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== rr.format && !wr.has(rr.format)) throw new TypeError("Invalid format.");
        if (void 0 !== rr.frameOffset && (!Number.isInteger(rr.frameOffset) || rr.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== rr.frameCount && (!Number.isInteger(rr.frameCount) || rr.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const Wr = rr.format ?? this.format,
          or = rr.frameOffset ?? 0;
        if (or >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const mr = void 0 !== rr.frameCount ? rr.frameCount : this.numberOfFrames - or;
        if (mr > this.numberOfFrames - or) throw new RangeError("frameCount out of range");
        const xr = hr(Wr),
          Vr = cr(Wr);
        if (Vr && rr.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!Vr && 0 !== rr.planeIndex) throw new RangeError("planeIndex out of range");
        return (Vr ? mr : mr * this.numberOfChannels) * xr
      }
      copyTo(rr, Wr) {
        if (!(0, mr.Ab)(rr)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!Wr || "object" !== typeof Wr) throw new TypeError("options must be an object.");
        if (!Number.isInteger(Wr.planeIndex) || Wr.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== Wr.format && !wr.has(Wr.format)) throw new TypeError("Invalid format.");
        if (void 0 !== Wr.frameOffset && (!Number.isInteger(Wr.frameOffset) || Wr.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== Wr.frameCount && (!Number.isInteger(Wr.frameCount) || Wr.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: or,
          frameCount: xr,
          frameOffset: Vr
        } = Wr;
        let {
          planeIndex: Zr
        } = Wr, dr = this.format;
        const Rr = or ?? this.format;
        if (!Rr) throw new Error("Destination format not determined");
        const gr = this.numberOfFrames,
          Xr = this.numberOfChannels,
          nr = Vr ?? 0;
        if (nr >= gr) throw new RangeError("frameOffset out of range");
        const Sr = void 0 !== xr ? xr : gr - nr;
        if (Sr > gr - nr) throw new RangeError("frameCount out of range");
        const Er = hr(Rr),
          Br = cr(Rr);
        if (Br && Zr >= Xr) throw new RangeError("planeIndex out of range");
        if (!Br && 0 !== Zr) throw new RangeError("planeIndex out of range");
        const Nr = (Br ? Sr : Sr * Xr) * Er;
        if (rr.byteLength < Nr) throw new RangeError("Destination buffer is too small");
        const Ur = (0, mr.td)(rr),
          zr = Gr(Rr);
        if (tr(this._data)) {
          if ((0, mr.cc)() && Xr > 2 && Rr !== dr) return void Ir(this._data, Ur, dr, Rr, Xr, Zr, nr, Sr);
          try {
            return void this._data.copyTo(rr, {
              planeIndex: Zr,
              frameOffset: nr,
              frameCount: Sr,
              format: Rr
            })
          } catch (Qr) {
            if ("f32-planar" === Rr) throw Qr;
            dr = "f32-planar"
          }
        }
        const Dr = br(dr),
          pr = hr(dr),
          Kr = cr(dr);
        let Lr;
        if (this._data instanceof Or) {
          const rr = rr => {
            const Wr = this._data.getDataPlane(rr);
            if (!(Wr instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const or = gr * pr * (Kr ? 1 : Xr);
            if (Wr.byteLength !== or) throw new TypeError(`Data plane ${rr} has invalid size. Expected exactly ${or} bytes, got ${Wr.byteLength} bytes.`);
            return Wr
          };
          if (Kr)
            if (Br) Lr = rr(Zr), Zr = 0;
            else {
              Lr = new Uint8Array(gr * pr * Xr);
              for (let Wr = 0; Wr < Xr; Wr++) {
                const or = rr(Wr);
                Lr.set(or, Wr * gr * pr)
              }
            }
          else Lr = rr(0)
        } else if (this._data instanceof Uint8Array) Lr = this._data;
        else if ((0, mr.K)("f32-planar" === dr), Br) Lr = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: Zr
        })), this._data.copyTo(Lr, {
          format: "f32-planar",
          planeIndex: Zr
        }), Zr = 0;
        else {
          Lr = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * Xr);
          for (let rr = 0; rr < Xr; rr++) this._data.copyTo(Lr.subarray(rr * gr * pr, (rr + 1) * gr * pr), {
            format: "f32-planar",
            planeIndex: rr
          })
        }
        const lr = (0, mr.td)(Lr);
        for (let mr = 0; mr < Sr; mr++)
          if (Br) {
            let rr;
            rr = Kr ? (Zr * gr + (mr + nr)) * pr : ((mr + nr) * Xr + Zr) * pr;
            zr(Ur, mr * Er, Dr(lr, rr))
          } else
            for (let rr = 0; rr < Xr; rr++) {
              let Wr;
              Wr = Kr ? (rr * gr + (mr + nr)) * pr : ((mr + nr) * Xr + rr) * pr;
              zr(Ur, (mr * Xr + rr) * Er, Dr(lr, Wr))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof Or) {
          const rr = new kr(this._data);
          return rr.setTimestamp(this.timestamp), rr
        }
        if (tr(this._data)) {
          const rr = new kr(this._data.clone());
          return rr.setTimestamp(this.timestamp), rr
        }
        return new kr({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(rr) || rr < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(Wr) || Wr < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (rr > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (Wr > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (Wr < rr) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const or = Wr - rr,
          mr = hr(this.format);
        let xr;
        if (cr(this.format)) {
          const Wr = or * mr;
          if (xr = new Uint8Array(Wr * this.numberOfChannels), or > 0)
            for (let mr = 0; mr < this.numberOfChannels; mr++) this.copyTo(xr.subarray(mr * Wr, (mr + 1) * Wr), {
              planeIndex: mr,
              format: this.format,
              frameOffset: rr,
              frameCount: or
            })
        } else xr = new Uint8Array(or * this.numberOfChannels * mr), or > 0 && this.copyTo(xr, {
          planeIndex: 0,
          format: this.format,
          frameOffset: rr,
          frameCount: or
        });
        return new kr({
          data: xr,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + rr / this.sampleRate
        })
      }
      close() {
        this._closed || (gr?.unregister(this), this._data instanceof Or ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : tr(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof Or ? this._createAudioDataFromData() : tr(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (cr(this.format)) {
          const rr = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            Wr = new ArrayBuffer(rr * this.numberOfChannels);
          for (let or = 0; or < this.numberOfChannels; or++) this.copyTo(new Uint8Array(Wr, or * rr, rr), {
            planeIndex: or,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: Wr
          })
        } {
          const rr = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(rr, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: rr
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const rr = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          Wr = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let or = 0; or < this.numberOfChannels; or++) this.copyTo(Wr, {
          planeIndex: or,
          format: "f32-planar"
        }), rr.copyToChannel(Wr, or);
        return rr
      }
      setTimestamp(rr) {
        if (!Number.isFinite(rr)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = rr
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(rr, Wr) {
        if (!(rr instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const or = rr.numberOfChannels,
          mr = rr.sampleRate,
          xr = rr.length,
          Vr = Math.floor(24e4 / or);
        let Zr = 0,
          dr = xr;
        for (; dr > 0;) {
          const xr = Math.min(Vr, dr),
            Rr = new Float32Array(or * xr);
          for (let Wr = 0; Wr < or; Wr++) rr.copyFromChannel(Rr.subarray(Wr * xr, (Wr + 1) * xr), Wr, Zr);
          yield new kr({
            format: "f32-planar",
            sampleRate: mr,
            numberOfFrames: xr,
            numberOfChannels: or,
            timestamp: Wr + Zr / mr,
            data: Rr
          }), Zr += xr, dr -= xr
        }
      }
      static fromAudioBuffer(rr, Wr) {
        if (!(rr instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const or = rr.numberOfChannels,
          mr = rr.sampleRate,
          xr = rr.length,
          Vr = Math.floor(24e4 / or);
        let Zr = 0,
          dr = xr;
        const Rr = [];
        for (; dr > 0;) {
          const xr = Math.min(Vr, dr),
            gr = new Float32Array(or * xr);
          for (let Wr = 0; Wr < or; Wr++) rr.copyFromChannel(gr.subarray(Wr * xr, (Wr + 1) * xr), Wr, Zr);
          const Xr = new kr({
            format: "f32-planar",
            sampleRate: mr,
            numberOfFrames: xr,
            numberOfChannels: or,
            timestamp: Wr + Zr / mr,
            data: gr
          });
          Rr.push(Xr), Zr += xr, dr -= xr
        }
        return Rr
      }
    }
    const hr = rr => {
        switch (rr) {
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
      cr = rr => {
        switch (rr) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      br = rr => {
        switch (rr) {
          case "u8":
          case "u8-planar":
            return (rr, Wr) => (rr.getUint8(Wr) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (rr, Wr) => rr.getInt16(Wr, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (rr, Wr) => rr.getInt32(Wr, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (rr, Wr) => rr.getFloat32(Wr, !0)
        }
      },
      Gr = rr => {
        switch (rr) {
          case "u8":
          case "u8-planar":
            return (rr, Wr, or) => rr.setUint8(Wr, (0, mr.$)(Math.round(128 * or) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (rr, Wr, or) => rr.setInt16(Wr, (0, mr.$)(Math.round(32768 * or), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (rr, Wr, or) => rr.setInt32(Wr, (0, mr.$)(Math.round(2147483648 * or), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (rr, Wr, or) => rr.setFloat32(Wr, or, !0)
        }
      },
      tr = rr => "undefined" !== typeof AudioData && rr instanceof AudioData,
      er = rr => {
        switch (rr) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return rr
        }
      },
      Ir = (rr, Wr, or, xr, Vr, Zr, dr, Rr) => {
        const gr = br(or),
          Xr = Gr(xr),
          nr = hr(or),
          Sr = hr(xr),
          Er = cr(or);
        if (cr(xr))
          if (Er) {
            const xr = new ArrayBuffer(Rr * nr),
              Vr = (0, mr.td)(xr);
            rr.copyTo(xr, {
              planeIndex: Zr,
              frameOffset: dr,
              frameCount: Rr,
              format: or
            });
            for (let rr = 0; rr < Rr; rr++) {
              Xr(Wr, rr * Sr, gr(Vr, rr * nr))
            }
          } else {
            const xr = new ArrayBuffer(Rr * Vr * nr),
              Er = (0, mr.td)(xr);
            rr.copyTo(xr, {
              planeIndex: 0,
              frameOffset: dr,
              frameCount: Rr,
              format: or
            });
            for (let rr = 0; rr < Rr; rr++) {
              Xr(Wr, rr * Sr, gr(Er, (rr * Vr + Zr) * nr))
            }
          }
        else if (Er) {
          const xr = new ArrayBuffer(Rr * nr),
            Zr = (0, mr.td)(xr);
          for (let mr = 0; mr < Vr; mr++) {
            rr.copyTo(xr, {
              planeIndex: mr,
              frameOffset: dr,
              frameCount: Rr,
              format: or
            });
            for (let rr = 0; rr < Rr; rr++) {
              Xr(Wr, (rr * Vr + mr) * Sr, gr(Zr, rr * nr))
            }
          }
        } else {
          const xr = new ArrayBuffer(Rr * Vr * nr),
            Zr = (0, mr.td)(xr);
          rr.copyTo(xr, {
            planeIndex: 0,
            frameOffset: dr,
            frameCount: Rr,
            format: or
          });
          for (let rr = 0; rr < Rr; rr++)
            for (let or = 0; or < Vr; or++) {
              const mr = rr * Vr + or;
              Xr(Wr, mr * Sr, gr(Zr, mr * nr))
            }
        }
      },
      vr = (rr, Wr) => {
        const or = rr.allocationSize({
            format: Wr,
            planeIndex: 0
          }),
          mr = new ArrayBuffer(or);
        return rr.copyTo(mr, {
          format: Wr,
          planeIndex: 0
        }), new kr({
          data: mr,
          format: Wr,
          numberOfChannels: rr.numberOfChannels,
          sampleRate: rr.sampleRate,
          timestamp: rr.timestamp,
          duration: rr.duration
        })
      }
  },
  41052: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Zr,
      d: () => gr,
      f: () => Vr,
      g: () => Rr
    });
    const mr = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      xr = /^WEBVTT(.|\n)*?\n{2}/,
      Vr = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class Zr {
      constructor(rr) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = rr
      }
      parse(rr) {
        let Wr;
        if (rr = rr.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), mr.lastIndex = 0, !this.preambleText) {
          if (!xr.test(rr)) throw new Error("WebVTT preamble incorrect.");
          Wr = mr.exec(rr);
          const or = rr.slice(0, Wr?.index ?? rr.length).trimEnd();
          if (!or) throw new Error("No WebVTT preamble provided.");
          this.preambleText = or, Wr && (rr = rr.slice(Wr.index), mr.lastIndex = 0)
        }
        for (; Wr = mr.exec(rr);) {
          const or = rr.slice(0, Wr.index),
            xr = Wr[1],
            Vr = Wr.index + Wr[0].length,
            Zr = rr.indexOf("\n", Vr) + 1,
            dr = rr.slice(Vr, Zr).trim();
          let gr = rr.indexOf("\n\n", Vr); - 1 === gr && (gr = rr.length);
          const Xr = Rr(Wr[2]),
            nr = Rr(Wr[3]) - Xr,
            Sr = rr.slice(Zr, gr).trim();
          rr = rr.slice(gr).trimStart(), mr.lastIndex = 0;
          const Er = {
              timestamp: Xr / 1e3,
              duration: nr / 1e3,
              text: Sr,
              identifier: xr,
              settings: dr,
              notes: or
            },
            Br = {};
          this.preambleEmitted || (Br.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(Er, Br)
        }
      }
    }
    const dr = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      Rr = rr => {
        const Wr = dr.exec(rr);
        if (!Wr) throw new Error("Expected match.");
        return 36e5 * Number(Wr[1] || "0") + 6e4 * Number(Wr[2]) + 1e3 * Number(Wr[3]) + Number(Wr[4])
      },
      gr = rr => {
        const Wr = Math.floor(rr / 36e5),
          or = Math.floor(rr % 36e5 / 6e4),
          mr = Math.floor(rr % 6e4 / 1e3),
          xr = rr % 1e3;
        return Wr.toString().padStart(2, "0") + ":" + or.toString().padStart(2, "0") + ":" + mr.toString().padStart(2, "0") + "." + xr.toString().padStart(3, "0")
      }
  },
  41064: (rr, Wr, or) => {
    var mr;
    or.d(Wr, {
      b: () => gr,
      f: () => Xr,
      h: () => Sr,
      j: () => Zr
    });
    var xr = or(41069),
      Vr = or(40988);
    "undefined" !== typeof(mr || (mr = or.t(xr, 2))) && (mr || (mr = or.t(xr, 2)));
    class Zr extends Vr.g {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(rr) {
        !1 !== this._monotonicity && (this._monotonicity = rr)
      }
      _dispatchWrite(rr, Wr) {
        this.onwrite?.(rr, Wr), this._emit("write", {
          start: rr,
          end: Wr
        })
      }
      slice(rr) {
        if (!Number.isInteger(rr) || rr < 0) throw new TypeError("offset must be a non-negative integer.");
        return new nr(this, rr)
      }
    }
    const dr = 65536,
      Rr = 2 ** 32;
    class gr extends Zr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !rr || "object" !== typeof rr) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== rr.onFinalize && "function" !== typeof rr.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = rr, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(dr, {
            maxByteLength: Rr
          })
        } catch {
          this._buffer = new ArrayBuffer(dr), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(dr);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(rr) {
        let Wr = this._buffer.byteLength;
        for (; Wr < rr;) Wr *= 2;
        if (Wr !== this._buffer.byteLength) {
          if (Wr > Rr) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(Wr);
          else {
            const rr = new ArrayBuffer(Wr),
              or = new Uint8Array(rr);
            or.set(this._bytes, 0), this._buffer = rr, this._bytes = or
          }
        }
      }
      _start() {}
      _write(rr, Wr) {
        this._ensureSize(Wr + rr.byteLength), this._bytes.set(rr, Wr), this._maxPos = Math.max(this._maxPos, Wr + rr.byteLength), this._dispatchWrite(Wr, Wr + rr.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(rr, Wr) {
        return this._bytes.slice(rr, Wr)
      }
    }
    class Xr extends Zr {
      _start() {}
      _write(rr, Wr) {
        this._dispatchWrite(Wr, Wr + rr.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class nr extends Zr {
      constructor(rr, Wr) {
        super(), this._baseTarget = rr, this._offset = Wr
      }
      _start() {}
      _write(rr, Wr) {
        this._baseTarget._write(rr, this._offset + Wr), this._dispatchWrite(Wr, Wr + rr.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(rr) {
        super._setMonotonicity(rr), this._baseTarget._setMonotonicity(rr)
      }
    }
    class Sr {
      constructor(rr, Wr) {
        if (this.rootPath = rr, this.getTarget = Wr, "string" !== typeof rr) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof Wr) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  41043: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => mr
    });
    const mr = "Mediabunny v1.61.3"
  },
  41061: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => xr
    });
    var mr = or(40988);
    class xr {
      constructor(rr, Wr) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, rr._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = rr, rr._setMonotonicity(Wr), rr._writerAcquired = !0
      }
      start() {
        (0, mr.K)(!this.started), this.target._start(), this.started = !0
      }
      write(rr) {
        (0, mr.K)(this.started && !this.finalized), this.maybeTrackWrites(rr), this.target._write(rr, this.pos), this.pos += rr.byteLength
      }
      seek(rr) {
        this.pos = rr
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, mr.K)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, mr.K)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(rr) {
        if (!this.trackedWrites) return;
        let Wr = this.getPos();
        if (Wr < this.trackedStart) {
          if (Wr + rr.byteLength <= this.trackedStart) return;
          rr = rr.subarray(this.trackedStart - Wr), Wr = 0
        }
        const or = Wr + rr.byteLength - this.trackedStart;
        let mr = this.trackedWrites.byteLength;
        for (; mr < or;) mr *= 2;
        if (mr !== this.trackedWrites.byteLength) {
          const rr = new Uint8Array(mr);
          rr.set(this.trackedWrites, 0), this.trackedWrites = rr
        }
        this.trackedWrites.set(rr, Wr - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, Wr + rr.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const rr = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, rr
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);