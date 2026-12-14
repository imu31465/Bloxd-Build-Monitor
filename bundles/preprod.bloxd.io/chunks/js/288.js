/*! For license information please see wzxp2c.288.7cb62f7c.chunk.js.LICENSE.txt */
export const id = 288;
export const ids = [288];
export const modules = {
  41808: (pp, op, gp) => {
    function Zp() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function Tp(pp) {
      return pp instanceof Uint8Array && (!Zp() || !Buffer.isBuffer(pp))
    }

    function zp(pp) {
      return pp instanceof ArrayBuffer
    }

    function Op(pp) {
      return !!Zp() && Buffer.isBuffer(pp)
    }
    var Dp = gp(41811).d,
      ap = gp(41816).b,
      Bp = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    op.b = function(pp) {
      if (!Tp(pp) && !zp(pp) && !Op(pp)) throw new TypeError(Bp);
      var op = !1,
        gp = !1;
      Tp(pp) ? op = !0 : zp(pp) && (gp = !0, pp = new Uint8Array(pp));
      var Zp, Dp, Ip, lp = new ap(pp),
        bp = lp.maxCompressedLength();
      if (op ? (Zp = new Uint8Array(bp), Ip = lp.compressToBuffer(Zp)) : gp ? (Zp = new ArrayBuffer(bp), Dp = new Uint8Array(Zp), Ip = lp.compressToBuffer(Dp)) : (Zp = Buffer.alloc(bp), Ip = lp.compressToBuffer(Zp)), !Zp.slice) {
        var jp = new Uint8Array(Array.prototype.slice.call(Zp, 0, Ip));
        if (op) return jp;
        if (gp) return jp.buffer;
        throw new Error("Not implemented")
      }
      return Zp.slice(0, Ip)
    }
  },
  41816: (pp, op) => {
    var gp = new Array(15);

    function Zp(pp, op) {
      return 506832829 * pp >>> op
    }

    function Tp(pp, op) {
      return pp[op] + (pp[op + 1] << 8) + (pp[op + 2] << 16) + (pp[op + 3] << 24)
    }

    function zp(pp, op, gp) {
      return pp[op] === pp[gp] && pp[op + 1] === pp[gp + 1] && pp[op + 2] === pp[gp + 2] && pp[op + 3] === pp[gp + 3]
    }

    function Op(pp, op, gp, Zp, Tp) {
      return gp <= 60 ? (Zp[Tp] = gp - 1 << 2, Tp += 1) : gp < 256 ? (Zp[Tp] = 240, Zp[Tp + 1] = gp - 1, Tp += 2) : (Zp[Tp] = 244, Zp[Tp + 1] = gp - 1 & 255, Zp[Tp + 2] = gp - 1 >>> 8, Tp += 3),
        function(pp, op, gp, Zp, Tp) {
          var zp;
          for (zp = 0; zp < Tp; zp++) gp[Zp + zp] = pp[op + zp]
        }(pp, op, Zp, Tp, gp), Tp + gp
    }

    function Dp(pp, op, gp, Zp) {
      return Zp < 12 && gp < 2048 ? (pp[op] = 1 + (Zp - 4 << 2) + (gp >>> 8 << 5), pp[op + 1] = 255 & gp, op + 2) : (pp[op] = 2 + (Zp - 1 << 2), pp[op + 1] = 255 & gp, pp[op + 2] = gp >>> 8, op + 3)
    }

    function ap(pp, op, gp, Zp) {
      for (; Zp >= 68;) op = Dp(pp, op, gp, 64), Zp -= 64;
      return Zp > 64 && (op = Dp(pp, op, gp, 60), Zp -= 60), Dp(pp, op, gp, Zp)
    }

    function Bp(pp, op, Dp, Bp, Ip) {
      for (var lp = 1; 1 << lp <= Dp && lp <= 14;) lp += 1;
      var bp = 32 - (lp -= 1);
      "undefined" === typeof gp[lp] && (gp[lp] = new Uint16Array(1 << lp));
      var jp, qp = gp[lp];
      for (jp = 0; jp < qp.length; jp++) qp[jp] = 0;
      var Cp, ip, Up, rp, dp, Vp, vp, Sp, Rp, Fp, Ap = op + Dp,
        yp = op,
        sp = op,
        Jp = !0;
      if (Dp >= 15)
        for (Cp = Ap - 15, Up = Zp(Tp(pp, op += 1), bp); Jp;) {
          Vp = 32, rp = op;
          do {
            if (ip = Up, vp = Vp >>> 5, Vp += 1, rp = (op = rp) + vp, op > Cp) {
              Jp = !1;
              break
            }
            Up = Zp(Tp(pp, rp), bp), dp = yp + qp[ip], qp[ip] = op - yp
          } while (!zp(pp, op, dp));
          if (!Jp) break;
          Ip = Op(pp, sp, op - sp, Bp, Ip);
          do {
            for (Sp = op, Rp = 4; op + Rp < Ap && pp[op + Rp] === pp[dp + Rp];) Rp += 1;
            if (op += Rp, Ip = ap(Bp, Ip, Sp - dp, Rp), sp = op, op >= Cp) {
              Jp = !1;
              break
            }
            qp[Zp(Tp(pp, op - 1), bp)] = op - 1 - yp, dp = yp + qp[Fp = Zp(Tp(pp, op), bp)], qp[Fp] = op - yp
          } while (zp(pp, op, dp));
          if (!Jp) break;
          Up = Zp(Tp(pp, op += 1), bp)
        }
      return sp < Ap && (Ip = Op(pp, sp, Ap - sp, Bp, Ip)), Ip
    }

    function Ip(pp) {
      this.array = pp
    }
    Ip.prototype.maxCompressedLength = function() {
      var pp = this.array.length;
      return 32 + pp + Math.floor(pp / 6)
    }, Ip.prototype.compressToBuffer = function(pp) {
      var op, gp = this.array,
        Zp = gp.length,
        Tp = 0,
        zp = 0;
      for (zp = function(pp, op, gp) {
          do {
            op[gp] = 127 & pp, (pp >>>= 7) > 0 && (op[gp] += 128), gp += 1
          } while (pp > 0);
          return gp
        }(Zp, pp, zp); Tp < Zp;) zp = Bp(gp, Tp, op = Math.min(Zp - Tp, 65536), pp, zp), Tp += op;
      return zp
    }, op.b = Ip
  },
  41811: (pp, op) => {
    var gp = [0, 255, 65535, 16777215, 4294967295];

    function Zp(pp, op, gp, Zp, Tp) {
      var zp;
      for (zp = 0; zp < Tp; zp++) gp[Zp + zp] = pp[op + zp]
    }

    function Tp(pp, op, gp, Zp) {
      var Tp;
      for (Tp = 0; Tp < Zp; Tp++) pp[op + Tp] = pp[op - gp + Tp]
    }

    function zp(pp) {
      this.array = pp, this.pos = 0
    }
    zp.prototype.readUncompressedLength = function() {
      for (var pp, op, gp = 0, Zp = 0; Zp < 32 && this.pos < this.array.length;) {
        if (pp = this.array[this.pos], this.pos += 1, (op = 127 & pp) << Zp >>> Zp !== op) return -1;
        if (gp |= op << Zp, pp < 128) return gp;
        Zp += 7
      }
      return -1
    }, zp.prototype.uncompressToBuffer = function(pp) {
      for (var op, zp, Op, Dp, ap = this.array, Bp = ap.length, Ip = this.pos, lp = 0; Ip < ap.length;)
        if (op = ap[Ip], Ip += 1, 0 === (3 & op)) {
          if ((zp = 1 + (op >>> 2)) > 60) {
            if (Ip + 3 >= Bp) return !1;
            Op = zp - 60, zp = 1 + ((zp = ap[Ip] + (ap[Ip + 1] << 8) + (ap[Ip + 2] << 16) + (ap[Ip + 3] << 24)) & gp[Op]), Ip += Op
          }
          if (Ip + zp > Bp) return !1;
          Zp(ap, Ip, pp, lp, zp), Ip += zp, lp += zp
        } else {
          switch (3 & op) {
            case 1:
              zp = 4 + (op >>> 2 & 7), Dp = ap[Ip] + (op >>> 5 << 8), Ip += 1;
              break;
            case 2:
              if (Ip + 1 >= Bp) return !1;
              zp = 1 + (op >>> 2), Dp = ap[Ip] + (ap[Ip + 1] << 8), Ip += 2;
              break;
            case 3:
              if (Ip + 3 >= Bp) return !1;
              zp = 1 + (op >>> 2), Dp = ap[Ip] + (ap[Ip + 1] << 8) + (ap[Ip + 2] << 16) + (ap[Ip + 3] << 24), Ip += 4
          }
          if (0 === Dp || Dp > lp) return !1;
          Tp(pp, lp, Dp, zp), lp += zp
        } return !0
    }, op.d = zp
  },
  40553: pp => {
    pp.exports = function(pp, op, gp, Zp) {
      var Tp = self || window;
      try {
        try {
          var zp;
          try {
            zp = new Tp.Blob([pp])
          } catch (Bp) {
            (zp = new(Tp.BlobBuilder || Tp.WebKitBlobBuilder || Tp.MozBlobBuilder || Tp.MSBlobBuilder)).append(pp), zp = zp.getBlob()
          }
          var Op = Tp.URL || Tp.webkitURL,
            Dp = Op.createObjectURL(zp),
            ap = new Tp[op](Dp, gp);
          return Op.revokeObjectURL(Dp), ap
        } catch (Bp) {
          return new Tp[op]("data:application/javascript,".concat(encodeURIComponent(pp)), gp)
        }
      } catch (Bp) {
        if (!Zp) throw Error("Inline worker is not supported");
        return new Tp[op](Zp, gp)
      }
    }
  },
  41952: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp,
      f: () => Tp,
      j: () => Bp,
      n: () => jp,
      r: () => Op,
      v: () => qp
    });
    var Zp = gp(41960);
    const Tp = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      zp = [-1, 1, 2, 3, 4, 5, 6, 8],
      Op = pp => {
        if (!pp || pp.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const op = new Zp.b(pp),
          gp = Dp(op),
          {
            frequencyIndex: Tp,
            sampleRate: Op
          } = ap(op),
          Bp = op.readBits(4);
        let Ip = null;
        Bp >= 1 && Bp <= 7 && (Ip = zp[Bp]);
        let lp = gp,
          bp = !1,
          jp = Op;
        if (5 === gp || 29 === gp) bp = 29 === gp, jp = ap(op).sampleRate, lp = Dp(op), 22 === lp && op.skipBits(4);
        else
          for (; op.getBitsLeft() > 15;) {
            const pp = op.pos;
            if (695 === op.readBits(11)) {
              5 === Dp(op) && op.readBits(1) && (jp = ap(op).sampleRate, op.getBitsLeft() > 11 && 1352 === op.readBits(11) && (bp = !!op.readBits(1)));
              break
            }
            op.pos = pp + 1
          }
        return null !== Ip && Ip > 1 && (bp = !1), {
          objectType: gp,
          coreObjectType: lp,
          frequencyIndex: Tp,
          channelConfiguration: Bp,
          outputSampleRate: jp,
          outputNumberOfChannels: bp && 1 === Ip ? 2 : Ip
        }
      },
      Dp = pp => {
        const op = pp.readBits(5);
        return 31 === op ? 32 + pp.readBits(6) : op
      },
      ap = pp => {
        const op = pp.readBits(4);
        return 15 === op ? {
          frequencyIndex: op,
          sampleRate: pp.readBits(24)
        } : {
          frequencyIndex: op,
          sampleRate: op < Tp.length ? Tp[op] : null
        }
      },
      Bp = pp => {
        const op = 5 === pp.objectType || 29 === pp.objectType,
          gp = 29 === pp.objectType,
          Tp = op ? pp.outputSampleRate / 2 : pp.outputSampleRate,
          Op = gp ? 1 : pp.outputNumberOfChannels,
          Dp = zp.indexOf(Op);
        if (-1 === Dp) throw new TypeError(`Unsupported number of channels: ${pp.outputNumberOfChannels}`);
        let ap = 16;
        pp.objectType >= 32 && (ap += 6), 15 === bp(Tp) && (ap += 24), op && (ap += 9, 15 === bp(pp.outputSampleRate) && (ap += 24));
        const Bp = Math.ceil(ap / 8),
          jp = new Uint8Array(Bp),
          qp = new Zp.b(jp);
        return Ip(qp, pp.objectType), lp(qp, Tp), qp.writeBits(4, Dp), op && (lp(qp, pp.outputSampleRate), Ip(qp, 2)), qp.writeBits(3, 0), jp
      },
      Ip = (pp, op) => {
        op < 32 ? pp.writeBits(5, op) : (pp.writeBits(5, 31), pp.writeBits(6, op - 32))
      },
      lp = (pp, op) => {
        const gp = bp(op);
        pp.writeBits(4, gp), 15 === gp && pp.writeBits(24, op)
      },
      bp = pp => {
        const op = Tp.indexOf(pp);
        return -1 === op ? 15 : op
      },
      jp = pp => {
        const op = new Uint8Array(7),
          gp = new Zp.b(op),
          {
            coreObjectType: Tp,
            frequencyIndex: zp,
            channelConfiguration: Op
          } = pp,
          Dp = Tp - 1;
        return gp.writeBits(12, 4095), gp.writeBits(1, 0), gp.writeBits(2, 0), gp.writeBits(1, 1), gp.writeBits(2, Dp), gp.writeBits(4, zp), gp.writeBits(1, 0), gp.writeBits(3, Op), gp.writeBits(1, 0), gp.writeBits(1, 0), gp.writeBits(1, 0), gp.writeBits(1, 0), gp.skipBits(13), gp.writeBits(11, 2047), gp.writeBits(2, 0), {
          header: op,
          bitstream: gp
        }
      },
      qp = (pp, op) => {
        pp.pos = 30, pp.writeBits(13, op)
      }
  },
  41960: (pp, op, gp) => {
    gp.d(op, {
      b: () => Zp
    });
    class Zp {
      constructor(pp) {
        this.bytes = pp, this.pos = 0
      }
      seekToByte(pp) {
        this.pos = 8 * pp
      }
      readBit() {
        const pp = Math.floor(this.pos / 8),
          op = this.bytes[pp] ?? 0,
          gp = 7 - (7 & this.pos),
          Zp = (op & 1 << gp) >> gp;
        return this.pos++, Zp
      }
      readBits(pp) {
        if (1 === pp) return this.readBit();
        let op = 0;
        for (let gp = 0; gp < pp; gp++) op <<= 1, op |= this.readBit();
        return op
      }
      writeBits(pp, op) {
        const gp = this.pos + pp;
        for (let Zp = this.pos; Zp < gp; Zp++) {
          const pp = Math.floor(Zp / 8);
          let Tp = this.bytes[pp];
          const zp = 7 - (7 & Zp);
          Tp &= ~(1 << zp), Tp |= (op & 1 << gp - Zp - 1) >> gp - Zp - 1 << zp, this.bytes[pp] = Tp
        }
        this.pos = gp
      }
      copyBits(pp, op) {
        let gp = 0;
        for (; gp < pp - 7; gp += 8) this.writeBits(8, op.readBits(8));
        const Zp = pp - gp;
        Zp > 0 && this.writeBits(Zp, op.readBits(Zp))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const pp = this.pos / 8,
          op = this.bytes[pp] ?? 0;
        return this.pos += 8, op
      }
      skipBits(pp) {
        this.pos += pp
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const pp = new Zp(this.bytes);
        return pp.pos = this.pos, pp
      }
    }
  },
  41976: (pp, op, gp) => {
    gp.d(op, {
      b: () => po,
      f: () => ap,
      i: () => oo,
      l: () => fp,
      n: () => Bp,
      r: () => xp,
      s: () => io,
      w: () => Up,
      y: () => rp,
      A: () => Kp,
      D: () => vp,
      G: () => cp,
      K: () => ep,
      P: () => Yp,
      N: () => dp,
      Q: () => sp,
      T: () => qp,
      X: () => yp,
      $: () => Pp,
      db: () => bp,
      gb: () => jp,
      ib: () => Np,
      kb: () => jo,
      mb: () => Zo,
      qb: () => tp,
      ub: () => Qp,
      xb: () => hp,
      Ab: () => Vp,
      Db: () => Wp
    });
    var Zp = gp(41967),
      Tp = gp(41933),
      zp = gp(41985);
    const Op = [48e3, 44100, 32e3],
      Dp = [24e3, 22050, 16e3];
    var ap, Bp, Ip = gp(41960),
      lp = gp(41992);
    ! function(pp) {
      pp[pp.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", pp[pp.SLICE_DPA = 2] = "SLICE_DPA", pp[pp.SLICE_DPB = 3] = "SLICE_DPB", pp[pp.SLICE_DPC = 4] = "SLICE_DPC", pp[pp.IDR = 5] = "IDR", pp[pp.SEI = 6] = "SEI", pp[pp.SPS = 7] = "SPS", pp[pp.PPS = 8] = "PPS", pp[pp.AUD = 9] = "AUD", pp[pp.SPS_EXT = 13] = "SPS_EXT"
    }(ap || (ap = {})),
    function(pp) {
      pp[pp.RASL_N = 8] = "RASL_N", pp[pp.RASL_R = 9] = "RASL_R", pp[pp.BLA_W_LP = 16] = "BLA_W_LP", pp[pp.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", pp[pp.VPS_NUT = 32] = "VPS_NUT", pp[pp.SPS_NUT = 33] = "SPS_NUT", pp[pp.PPS_NUT = 34] = "PPS_NUT", pp[pp.AUD_NUT = 35] = "AUD_NUT", pp[pp.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", pp[pp.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(Bp || (Bp = {}));
    const bp = function*(pp) {
        let op = 0,
          gp = -1;
        for (; op < pp.length - 2;) {
          const Zp = pp.indexOf(0, op);
          if (-1 === Zp || Zp >= pp.length - 2) break;
          op = Zp;
          let Tp = 0;
          op + 3 < pp.length && 0 === pp[op + 1] && 0 === pp[op + 2] && 1 === pp[op + 3] ? Tp = 4 : 0 === pp[op + 1] && 1 === pp[op + 2] && (Tp = 3), 0 !== Tp ? (-1 !== gp && op > gp && (yield {
            offset: gp,
            length: op - gp
          }), gp = op + Tp, op = gp) : op++
        } - 1 !== gp && gp < pp.length && (yield {
          offset: gp,
          length: pp.length - gp
        })
      },
      jp = function*(pp, op) {
        let gp = 0;
        const Zp = new DataView(pp.buffer, pp.byteOffset, pp.byteLength);
        for (; gp + op <= pp.length;) {
          let pp;
          1 === op ? pp = Zp.getUint8(gp) : 2 === op ? pp = Zp.getUint16(gp, !1) : 3 === op ? pp = (0, Tp.lb)(Zp, gp, !1) : ((0, Tp.K)(4 === op), pp = Zp.getUint32(gp, !1)), gp += op, yield {
            offset: gp,
            length: pp
          }, gp += pp
        }
      },
      qp = pp => 31 & pp,
      Cp = pp => {
        const op = [],
          gp = pp.length;
        for (let Zp = 0; Zp < gp; Zp++) Zp + 2 < gp && 0 === pp[Zp] && 0 === pp[Zp + 1] && 3 === pp[Zp + 2] ? (op.push(0, 0), Zp += 2) : op.push(pp[Zp]);
        return new Uint8Array(op)
      },
      ip = new Uint8Array([0, 0, 0, 1]),
      Up = pp => {
        const op = pp.reduce(((pp, op) => pp + ip.byteLength + op.byteLength), 0),
          gp = new Uint8Array(op);
        let Zp = 0;
        for (const Tp of pp) gp.set(ip, Zp), Zp += ip.byteLength, gp.set(Tp, Zp), Zp += Tp.byteLength;
        return gp
      },
      rp = (pp, op) => {
        const gp = pp.reduce(((pp, gp) => pp + op + gp.byteLength), 0),
          Zp = new Uint8Array(gp);
        let zp = 0;
        for (const Op of pp) {
          const pp = new DataView(Zp.buffer, Zp.byteOffset, Zp.byteLength);
          switch (op) {
            case 1:
              pp.setUint8(zp, Op.byteLength);
              break;
            case 2:
              pp.setUint16(zp, Op.byteLength, !1);
              break;
            case 3:
              (0, Tp.Zc)(pp, zp, Op.byteLength, !1);
              break;
            case 4:
              pp.setUint32(zp, Op.byteLength, !1)
          }
          zp += op, Zp.set(Op, zp), zp += Op.byteLength
        }
        return Zp
      },
      dp = pp => {
        try {
          const op = [],
            gp = [],
            Zp = [];
          for (const Tp of bp(pp)) {
            const zp = pp.subarray(Tp.offset, Tp.offset + Tp.length),
              Op = qp(zp[0]);
            Op === ap.SPS ? op.push(zp) : Op === ap.PPS ? gp.push(zp) : Op === ap.SPS_EXT && Zp.push(zp)
          }
          if (0 === op.length) return null;
          if (0 === gp.length) return null;
          const zp = op[0],
            Op = Rp(zp);
          (0, Tp.K)(null !== Op);
          const Dp = 100 === Op.profileIdc || 110 === Op.profileIdc || 122 === Op.profileIdc || 144 === Op.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: Op.profileIdc,
            profileCompatibility: Op.constraintFlags,
            avcLevelIndication: Op.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: op,
            pictureParameterSets: gp,
            chromaFormat: Dp ? Op.chromaFormatIdc : null,
            bitDepthLumaMinus8: Dp ? Op.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: Dp ? Op.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: Dp ? Zp : null
          }
        } catch (op) {
          return zp.c._error("Error building AVC Decoder Configuration Record:", op), null
        }
      },
      Vp = pp => {
        const op = [];
        op.push(pp.configurationVersion), op.push(pp.avcProfileIndication), op.push(pp.profileCompatibility), op.push(pp.avcLevelIndication), op.push(252 | 3 & pp.lengthSizeMinusOne), op.push(224 | 31 & pp.sequenceParameterSets.length);
        for (const gp of pp.sequenceParameterSets) {
          const pp = gp.byteLength;
          op.push(pp >> 8), op.push(255 & pp);
          for (let Zp = 0; Zp < pp; Zp++) op.push(gp[Zp])
        }
        op.push(pp.pictureParameterSets.length);
        for (const gp of pp.pictureParameterSets) {
          const pp = gp.byteLength;
          op.push(pp >> 8), op.push(255 & pp);
          for (let Zp = 0; Zp < pp; Zp++) op.push(gp[Zp])
        }
        if ((100 === pp.avcProfileIndication || 110 === pp.avcProfileIndication || 122 === pp.avcProfileIndication || 144 === pp.avcProfileIndication) && null !== pp.chromaFormat) {
          (0, Tp.K)(null !== pp.bitDepthLumaMinus8), (0, Tp.K)(null !== pp.bitDepthChromaMinus8), (0, Tp.K)(null !== pp.sequenceParameterSetExt), op.push(252 | 3 & pp.chromaFormat), op.push(248 | 7 & pp.bitDepthLumaMinus8), op.push(248 | 7 & pp.bitDepthChromaMinus8), op.push(pp.sequenceParameterSetExt.length);
          for (const gp of pp.sequenceParameterSetExt) {
            const pp = gp.byteLength;
            op.push(pp >> 8), op.push(255 & pp);
            for (let Zp = 0; Zp < pp; Zp++) op.push(gp[Zp])
          }
        }
        return new Uint8Array(op)
      },
      vp = pp => {
        try {
          const op = (0, Tp.jd)(pp);
          let gp = 0;
          const Zp = op.getUint8(gp++),
            zp = op.getUint8(gp++),
            Op = op.getUint8(gp++),
            Dp = op.getUint8(gp++),
            ap = 3 & op.getUint8(gp++),
            Bp = 31 & op.getUint8(gp++),
            Ip = [];
          for (let Tp = 0; Tp < Bp; Tp++) {
            const Zp = op.getUint16(gp, !1);
            gp += 2, Ip.push(pp.subarray(gp, gp + Zp)), gp += Zp
          }
          const lp = op.getUint8(gp++),
            bp = [];
          for (let Tp = 0; Tp < lp; Tp++) {
            const Zp = op.getUint16(gp, !1);
            gp += 2, bp.push(pp.subarray(gp, gp + Zp)), gp += Zp
          }
          const jp = {
            configurationVersion: Zp,
            avcProfileIndication: zp,
            profileCompatibility: Op,
            avcLevelIndication: Dp,
            lengthSizeMinusOne: ap,
            sequenceParameterSets: Ip,
            pictureParameterSets: bp,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === zp || 110 === zp || 122 === zp || 144 === zp) && gp + 4 <= pp.length) {
            const Zp = 3 & op.getUint8(gp++),
              Tp = 7 & op.getUint8(gp++),
              zp = 7 & op.getUint8(gp++),
              Op = op.getUint8(gp++);
            jp.chromaFormat = Zp, jp.bitDepthLumaMinus8 = Tp, jp.bitDepthChromaMinus8 = zp;
            const Dp = [];
            for (let ap = 0; ap < Op; ap++) {
              const Zp = op.getUint16(gp, !1);
              gp += 2, Dp.push(pp.subarray(gp, gp + Zp)), gp += Zp
            }
            jp.sequenceParameterSetExt = Dp
          }
          return jp
        } catch (op) {
          return zp.c._error("Error deserializing AVC Decoder Configuration Record:", op), null
        }
      },
      Sp = {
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
      Rp = pp => {
        try {
          const op = Cp(pp),
            gp = new Ip.b(op);
          gp.skipBits(1), gp.skipBits(2);
          if (7 !== gp.readBits(5)) return null;
          const zp = gp.readAlignedByte(),
            Op = gp.readAlignedByte(),
            Dp = gp.readAlignedByte();
          (0, Tp.Cc)(gp);
          let ap = 1,
            Bp = 0,
            lp = 0,
            bp = 0;
          if (100 === zp || 110 === zp || 122 === zp || 244 === zp || 44 === zp || 83 === zp || 86 === zp || 118 === zp || 128 === zp) {
            ap = (0, Tp.Cc)(gp), 3 === ap && (bp = gp.readBits(1)), Bp = (0, Tp.Cc)(gp), lp = (0, Tp.Cc)(gp), gp.skipBits(1);
            if (gp.readBits(1))
              for (let pp = 0; pp < (3 !== ap ? 8 : 12); pp++) {
                if (gp.readBits(1)) {
                  const op = pp < 6 ? 16 : 64;
                  let Zp = 8,
                    zp = 8;
                  for (let pp = 0; pp < op; pp++) {
                    if (0 !== zp) {
                      zp = (Zp + (0, Tp.Dc)(gp) + 256) % 256
                    }
                    Zp = 0 === zp ? Zp : zp
                  }
                }
              }
          }(0, Tp.Cc)(gp);
          const jp = (0, Tp.Cc)(gp);
          if (0 === jp)(0, Tp.Cc)(gp);
          else if (1 === jp) {
            gp.skipBits(1), (0, Tp.Dc)(gp), (0, Tp.Dc)(gp);
            const pp = (0, Tp.Cc)(gp);
            for (let op = 0; op < pp; op++)(0, Tp.Dc)(gp)
          }(0, Tp.Cc)(gp), gp.skipBits(1);
          const qp = (0, Tp.Cc)(gp),
            ip = (0, Tp.Cc)(gp),
            Up = 16 * (qp + 1),
            rp = 16 * (ip + 1);
          let dp = Up,
            Vp = rp;
          const vp = gp.readBits(1);
          vp || gp.skipBits(1), gp.skipBits(1);
          if (gp.readBits(1)) {
            const pp = (0, Tp.Cc)(gp),
              op = (0, Tp.Cc)(gp),
              Zp = (0, Tp.Cc)(gp),
              zp = (0, Tp.Cc)(gp);
            let Op, Dp;
            if (0 === (0 === bp ? ap : 0)) Op = 1, Dp = 2 - vp;
            else {
              Op = 3 === ap ? 1 : 2, Dp = (1 === ap ? 2 : 1) * (2 - vp)
            }
            dp -= Op * (pp + op), Vp -= Dp * (Zp + zp)
          }
          let Rp = 2,
            Ap = 2,
            yp = 2,
            sp = 0,
            Jp = {
              num: 1,
              den: 1
            },
            Lp = null,
            kp = null,
            Mp = null,
            np = null;
          const Xp = gp.pos;
          if (gp.readBits(1)) {
            if (gp.readBits(1)) {
              const pp = gp.readBits(8);
              if (255 === pp) Jp = {
                num: gp.readBits(16),
                den: gp.readBits(16)
              };
              else {
                const op = Sp[pp];
                op && (Jp = op)
              }
            }
            gp.readBits(1) && gp.skipBits(1);
            if (gp.readBits(1)) {
              gp.skipBits(3), sp = gp.readBits(1);
              gp.readBits(1) && (Rp = gp.readBits(8), Ap = gp.readBits(8), yp = gp.readBits(8))
            }
            gp.readBits(1) && ((0, Tp.Cc)(gp), (0, Tp.Cc)(gp));
            gp.readBits(1) && (gp.skipBits(32), gp.skipBits(32), gp.skipBits(1));
            const pp = gp.readBits(1);
            pp && Fp(gp);
            const op = gp.readBits(1);
            op && Fp(gp), (pp || op) && gp.skipBits(1), gp.skipBits(1), Mp = gp.pos, np = gp.readBits(1), np && (gp.skipBits(1), (0, Tp.Cc)(gp), (0, Tp.Cc)(gp), (0, Tp.Cc)(gp), (0, Tp.Cc)(gp), Lp = (0, Tp.Cc)(gp), kp = (0, Tp.Cc)(gp))
          }
          if (null === Lp) {
            (0, Tp.K)(null === kp);
            if (44 !== zp && 86 !== zp && 100 !== zp && 110 !== zp && 122 !== zp && 244 !== zp || !(16 & Op)) {
              const pp = qp + 1,
                op = (2 - vp) * (ip + 1),
                gp = Zp.f.find((pp => pp.level >= Dp)) ?? (0, Tp.bc)(Zp.f),
                zp = Math.min(Math.floor(gp.maxDpbMbs / (pp * op)), 16);
              Lp = zp, kp = zp
            } else Lp = 0, kp = 0
          }
          return (0, Tp.K)(null !== kp), {
            emulationUnpreventedBytes: op,
            profileIdc: zp,
            constraintFlags: Op,
            levelIdc: Dp,
            frameMbsOnlyFlag: vp,
            chromaFormatIdc: ap,
            bitDepthLumaMinus8: Bp,
            bitDepthChromaMinus8: lp,
            codedWidth: Up,
            codedHeight: rp,
            displayWidth: dp,
            displayHeight: Vp,
            pixelAspectRatio: Jp,
            colourPrimaries: Rp,
            matrixCoefficients: yp,
            transferCharacteristics: Ap,
            fullRangeFlag: sp,
            numReorderFrames: Lp,
            maxDecFrameBuffering: kp,
            vuiParametersFlagBitOffset: Xp,
            bitstreamRestrictionFlagBitOffset: Mp,
            bitstreamRestrictionFlag: np
          }
        } catch (op) {
          return zp.c._error("Error parsing AVC SPS:", op), null
        }
      },
      Fp = pp => {
        const op = (0, Tp.Cc)(pp);
        pp.skipBits(4), pp.skipBits(4);
        for (let gp = 0; gp <= op; gp++)(0, Tp.Cc)(pp), (0, Tp.Cc)(pp), pp.skipBits(1);
        pp.skipBits(5), pp.skipBits(5), pp.skipBits(5), pp.skipBits(5)
      },
      Ap = (pp, op) => {
        if (op.description) {
          const gp = 3 & (0, Tp.ld)(op.description)[21];
          return jp(pp, gp + 1)
        }
        return bp(pp)
      },
      yp = pp => pp >> 1 & 63,
      sp = pp => {
        try {
          const op = [],
            gp = [],
            Zp = [],
            Op = [];
          for (const Tp of bp(pp)) {
            const zp = pp.subarray(Tp.offset, Tp.offset + Tp.length),
              Dp = yp(zp[0]);
            Dp === Bp.VPS_NUT ? op.push(zp) : Dp === Bp.SPS_NUT ? gp.push(zp) : Dp === Bp.PPS_NUT ? Zp.push(zp) : Dp !== Bp.PREFIX_SEI_NUT && Dp !== Bp.SUFFIX_SEI_NUT || Op.push(zp)
          }
          if (0 === gp.length || 0 === Zp.length) return null;
          const Dp = (pp => {
            try {
              const op = new Ip.b(Cp(pp));
              op.skipBits(16), op.readBits(4);
              const gp = op.readBits(3),
                Zp = op.readBits(1),
                {
                  general_profile_space: zp,
                  general_tier_flag: Op,
                  general_profile_idc: Dp,
                  general_profile_compatibility_flags: ap,
                  general_constraint_indicator_flags: Bp,
                  general_level_idc: lp
                } = Jp(op, gp);
              (0, Tp.Cc)(op);
              const bp = (0, Tp.Cc)(op);
              let jp = 0;
              3 === bp && (jp = op.readBits(1));
              const qp = (0, Tp.Cc)(op),
                ip = (0, Tp.Cc)(op);
              let Up = qp,
                rp = ip;
              if (op.readBits(1)) {
                const pp = (0, Tp.Cc)(op),
                  gp = (0, Tp.Cc)(op),
                  Zp = (0, Tp.Cc)(op),
                  zp = (0, Tp.Cc)(op);
                let Op = 1,
                  Dp = 1;
                const ap = 0 === jp ? bp : 0;
                1 === ap ? (Op = 2, Dp = 2) : 2 === ap && (Op = 2, Dp = 1), Up -= (pp + gp) * Op, rp -= (Zp + zp) * Dp
              }
              const dp = (0, Tp.Cc)(op),
                Vp = (0, Tp.Cc)(op);
              (0, Tp.Cc)(op);
              const vp = op.readBits(1);
              let Sp = 0;
              for (let pp = vp ? 0 : gp; pp <= gp; pp++)(0, Tp.Cc)(op), Sp = (0, Tp.Cc)(op), (0, Tp.Cc)(op);
              (0, Tp.Cc)(op), (0, Tp.Cc)(op), (0, Tp.Cc)(op), (0, Tp.Cc)(op), (0, Tp.Cc)(op), (0, Tp.Cc)(op), op.readBits(1) && op.readBits(1) && Lp(op), op.skipBits(1), op.skipBits(1), op.readBits(1) && (op.skipBits(4), op.skipBits(4), (0, Tp.Cc)(op), (0, Tp.Cc)(op), op.skipBits(1));
              const Rp = (0, Tp.Cc)(op);
              if (kp(op, Rp), op.readBits(1)) {
                const pp = (0, Tp.Cc)(op);
                for (let gp = 0; gp < pp; gp++)(0, Tp.Cc)(op), op.skipBits(1)
              }
              op.skipBits(1), op.skipBits(1);
              let Fp = 2,
                Ap = 2,
                yp = 2,
                sp = 0,
                Mp = 0,
                Xp = {
                  num: 1,
                  den: 1
                };
              if (op.readBits(1)) {
                const pp = np(op, gp);
                Xp = pp.pixelAspectRatio, Fp = pp.colourPrimaries, Ap = pp.transferCharacteristics, yp = pp.matrixCoefficients, sp = pp.fullRangeFlag, Mp = pp.minSpatialSegmentationIdc
              }
              return {
                displayWidth: Up,
                displayHeight: rp,
                pixelAspectRatio: Xp,
                colourPrimaries: Fp,
                transferCharacteristics: Ap,
                matrixCoefficients: yp,
                fullRangeFlag: sp,
                maxDecFrameBuffering: Sp + 1,
                spsMaxSubLayersMinus1: gp,
                spsTemporalIdNestingFlag: Zp,
                generalProfileSpace: zp,
                generalTierFlag: Op,
                generalProfileIdc: Dp,
                generalProfileCompatibilityFlags: ap,
                generalConstraintIndicatorFlags: Bp,
                generalLevelIdc: lp,
                chromaFormatIdc: bp,
                bitDepthLumaMinus8: dp,
                bitDepthChromaMinus8: Vp,
                minSpatialSegmentationIdc: Mp
              }
            } catch (op) {
              return zp.c._error("Error parsing HEVC SPS:", op), null
            }
          })(gp[0]);
          if (!Dp) return null;
          let ap = 0;
          if (Zp.length > 0) {
            const pp = Zp[0],
              op = new Ip.b(Cp(pp));
            op.skipBits(16), (0, Tp.Cc)(op), (0, Tp.Cc)(op), op.skipBits(1), op.skipBits(1), op.skipBits(3), op.skipBits(1), op.skipBits(1), (0, Tp.Cc)(op), (0, Tp.Cc)(op), (0, Tp.Dc)(op), op.skipBits(1), op.skipBits(1), op.readBits(1) && (0, Tp.Cc)(op), (0, Tp.Dc)(op), (0, Tp.Dc)(op), op.skipBits(1), op.skipBits(1), op.skipBits(1), op.skipBits(1);
            const gp = op.readBits(1),
              zp = op.readBits(1);
            ap = gp || zp ? gp && !zp ? 2 : !gp && zp ? 3 : 0 : 0
          }
          const lp = [...op.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Bp.VPS_NUT,
            nalUnits: op
          }] : [], ...gp.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Bp.SPS_NUT,
            nalUnits: gp
          }] : [], ...Zp.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Bp.PPS_NUT,
            nalUnits: Zp
          }] : [], ...Op.length ? [{
            arrayCompleteness: 1,
            nalUnitType: yp(Op[0][0]),
            nalUnits: Op
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: Dp.generalProfileSpace,
            generalTierFlag: Dp.generalTierFlag,
            generalProfileIdc: Dp.generalProfileIdc,
            generalProfileCompatibilityFlags: Dp.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: Dp.generalConstraintIndicatorFlags,
            generalLevelIdc: Dp.generalLevelIdc,
            minSpatialSegmentationIdc: Dp.minSpatialSegmentationIdc,
            parallelismType: ap,
            chromaFormatIdc: Dp.chromaFormatIdc,
            bitDepthLumaMinus8: Dp.bitDepthLumaMinus8,
            bitDepthChromaMinus8: Dp.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: Dp.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: Dp.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: lp
          }
        } catch (op) {
          return zp.c._error("Error building HEVC Decoder Configuration Record:", op), null
        }
      },
      Jp = (pp, op) => {
        const gp = pp.readBits(2),
          Zp = pp.readBits(1),
          Tp = pp.readBits(5);
        let zp = 0;
        for (let Ip = 0; Ip < 32; Ip++) zp = zp << 1 | pp.readBits(1);
        const Op = new Uint8Array(6);
        for (let Ip = 0; Ip < 6; Ip++) Op[Ip] = pp.readBits(8);
        const Dp = pp.readBits(8),
          ap = [],
          Bp = [];
        for (let Ip = 0; Ip < op; Ip++) ap.push(pp.readBits(1)), Bp.push(pp.readBits(1));
        if (op > 0)
          for (let Ip = op; Ip < 8; Ip++) pp.skipBits(2);
        for (let Ip = 0; Ip < op; Ip++) ap[Ip] && pp.skipBits(88), Bp[Ip] && pp.skipBits(8);
        return {
          general_profile_space: gp,
          general_tier_flag: Zp,
          general_profile_idc: Tp,
          general_profile_compatibility_flags: zp,
          general_constraint_indicator_flags: Op,
          general_level_idc: Dp
        }
      },
      Lp = pp => {
        for (let op = 0; op < 4; op++)
          for (let gp = 0; gp < (3 === op ? 2 : 6); gp++) {
            if (pp.readBits(1)) {
              const gp = Math.min(64, 1 << 4 + (op << 1));
              op > 1 && (0, Tp.Dc)(pp);
              for (let op = 0; op < gp; op++)(0, Tp.Dc)(pp)
            } else(0, Tp.Cc)(pp)
          }
      },
      kp = (pp, op) => {
        const gp = [];
        for (let Zp = 0; Zp < op; Zp++) gp[Zp] = Mp(pp, Zp, op, gp)
      },
      Mp = (pp, op, gp, Zp) => {
        let zp = 0,
          Op = 0,
          Dp = 0;
        if (0 !== op && (Op = pp.readBits(1)), Op) {
          if (op === gp) {
            Dp = op - ((0, Tp.Cc)(pp) + 1)
          } else Dp = op - 1;
          pp.readBits(1), (0, Tp.Cc)(pp);
          const Op = Zp[Dp] ?? 0;
          for (let op = 0; op <= Op; op++) {
            pp.readBits(1) || pp.readBits(1)
          }
          zp = Zp[Dp]
        } else {
          const op = (0, Tp.Cc)(pp),
            gp = (0, Tp.Cc)(pp);
          for (let Zp = 0; Zp < op; Zp++)(0, Tp.Cc)(pp), pp.readBits(1);
          for (let Zp = 0; Zp < gp; Zp++)(0, Tp.Cc)(pp), pp.readBits(1);
          zp = op + gp
        }
        return zp
      },
      np = (pp, op) => {
        let gp = 2,
          Zp = 2,
          zp = 2,
          Op = 0,
          Dp = 0,
          ap = {
            num: 1,
            den: 1
          };
        if (pp.readBits(1)) {
          const op = pp.readBits(8);
          if (255 === op) ap = {
            num: pp.readBits(16),
            den: pp.readBits(16)
          };
          else {
            const pp = Sp[op];
            pp && (ap = pp)
          }
        }
        return pp.readBits(1) && pp.readBits(1), pp.readBits(1) && (pp.readBits(3), Op = pp.readBits(1), pp.readBits(1) && (gp = pp.readBits(8), Zp = pp.readBits(8), zp = pp.readBits(8))), pp.readBits(1) && ((0, Tp.Cc)(pp), (0, Tp.Cc)(pp)), pp.readBits(1), pp.readBits(1), pp.readBits(1), pp.readBits(1) && ((0, Tp.Cc)(pp), (0, Tp.Cc)(pp), (0, Tp.Cc)(pp), (0, Tp.Cc)(pp)), pp.readBits(1) && (pp.readBits(32), pp.readBits(32), pp.readBits(1) && (0, Tp.Cc)(pp), pp.readBits(1) && Xp(pp, !0, op)), pp.readBits(1) && (pp.readBits(1), pp.readBits(1), pp.readBits(1), Dp = (0, Tp.Cc)(pp), (0, Tp.Cc)(pp), (0, Tp.Cc)(pp), (0, Tp.Cc)(pp), (0, Tp.Cc)(pp)), {
          pixelAspectRatio: ap,
          colourPrimaries: gp,
          transferCharacteristics: Zp,
          matrixCoefficients: zp,
          fullRangeFlag: Op,
          minSpatialSegmentationIdc: Dp
        }
      },
      Xp = (pp, op, gp) => {
        let Zp = !1,
          zp = !1,
          Op = !1;
        op && (Zp = 1 === pp.readBits(1), zp = 1 === pp.readBits(1), (Zp || zp) && (Op = 1 === pp.readBits(1), Op && (pp.readBits(8), pp.readBits(5), pp.readBits(1), pp.readBits(5)), pp.readBits(4), pp.readBits(4), Op && pp.readBits(4), pp.readBits(5), pp.readBits(5), pp.readBits(5)));
        for (let Dp = 0; Dp <= gp; Dp++) {
          let op = !0;
          1 === pp.readBits(1) || (op = 1 === pp.readBits(1));
          let gp = !1;
          op ? (0, Tp.Cc)(pp) : gp = 1 === pp.readBits(1);
          let Dp = 1;
          if (!gp) {
            Dp = (0, Tp.Cc)(pp) + 1
          }
          Zp && mp(pp, Dp, Op), zp && mp(pp, Dp, Op)
        }
      },
      mp = (pp, op, gp) => {
        for (let Zp = 0; Zp < op; Zp++)(0, Tp.Cc)(pp), (0, Tp.Cc)(pp), gp && ((0, Tp.Cc)(pp), (0, Tp.Cc)(pp)), pp.readBits(1)
      },
      Wp = pp => {
        const op = [];
        op.push(pp.configurationVersion), op.push((3 & pp.generalProfileSpace) << 6 | (1 & pp.generalTierFlag) << 5 | 31 & pp.generalProfileIdc), op.push(pp.generalProfileCompatibilityFlags >>> 24 & 255), op.push(pp.generalProfileCompatibilityFlags >>> 16 & 255), op.push(pp.generalProfileCompatibilityFlags >>> 8 & 255), op.push(255 & pp.generalProfileCompatibilityFlags), op.push(...pp.generalConstraintIndicatorFlags), op.push(255 & pp.generalLevelIdc), op.push(240 | pp.minSpatialSegmentationIdc >> 8 & 15), op.push(255 & pp.minSpatialSegmentationIdc), op.push(252 | 3 & pp.parallelismType), op.push(252 | 3 & pp.chromaFormatIdc), op.push(248 | 7 & pp.bitDepthLumaMinus8), op.push(248 | 7 & pp.bitDepthChromaMinus8), op.push(pp.avgFrameRate >> 8 & 255), op.push(255 & pp.avgFrameRate), op.push((3 & pp.constantFrameRate) << 6 | (7 & pp.numTemporalLayers) << 3 | (1 & pp.temporalIdNested) << 2 | 3 & pp.lengthSizeMinusOne), op.push(255 & pp.arrays.length);
        for (const gp of pp.arrays) {
          op.push((1 & gp.arrayCompleteness) << 7 | 63 & gp.nalUnitType), op.push(gp.nalUnits.length >> 8 & 255), op.push(255 & gp.nalUnits.length);
          for (const pp of gp.nalUnits) {
            op.push(pp.length >> 8 & 255), op.push(255 & pp.length);
            for (let gp = 0; gp < pp.length; gp++) op.push(pp[gp])
          }
        }
        return new Uint8Array(op)
      },
      cp = pp => {
        try {
          const op = (0, Tp.jd)(pp);
          let gp = 0;
          const Zp = op.getUint8(gp++),
            zp = op.getUint8(gp++),
            Op = zp >> 6 & 3,
            Dp = zp >> 5 & 1,
            ap = 31 & zp,
            Bp = op.getUint32(gp, !1);
          gp += 4;
          const Ip = pp.subarray(gp, gp + 6);
          gp += 6;
          const lp = op.getUint8(gp++),
            bp = (15 & op.getUint8(gp++)) << 8 | op.getUint8(gp++),
            jp = 3 & op.getUint8(gp++),
            qp = 3 & op.getUint8(gp++),
            Cp = 7 & op.getUint8(gp++),
            ip = 7 & op.getUint8(gp++),
            Up = op.getUint16(gp, !1);
          gp += 2;
          const rp = op.getUint8(gp++),
            dp = rp >> 6 & 3,
            Vp = rp >> 3 & 7,
            vp = rp >> 2 & 1,
            Sp = 3 & rp,
            Rp = op.getUint8(gp++),
            Fp = [];
          for (let Tp = 0; Tp < Rp; Tp++) {
            const Zp = op.getUint8(gp++),
              Tp = Zp >> 7 & 1,
              zp = 63 & Zp,
              Op = op.getUint16(gp, !1);
            gp += 2;
            const Dp = [];
            for (let ap = 0; ap < Op; ap++) {
              const Zp = op.getUint16(gp, !1);
              gp += 2, Dp.push(pp.subarray(gp, gp + Zp)), gp += Zp
            }
            Fp.push({
              arrayCompleteness: Tp,
              nalUnitType: zp,
              nalUnits: Dp
            })
          }
          return {
            configurationVersion: Zp,
            generalProfileSpace: Op,
            generalTierFlag: Dp,
            generalProfileIdc: ap,
            generalProfileCompatibilityFlags: Bp,
            generalConstraintIndicatorFlags: Ip,
            generalLevelIdc: lp,
            minSpatialSegmentationIdc: bp,
            parallelismType: jp,
            chromaFormatIdc: qp,
            bitDepthLumaMinus8: Cp,
            bitDepthChromaMinus8: ip,
            avgFrameRate: Up,
            constantFrameRate: dp,
            numTemporalLayers: Vp,
            temporalIdNested: vp,
            lengthSizeMinusOne: Sp,
            arrays: Fp
          }
        } catch (op) {
          return zp.c._error("Error deserializing HEVC Decoder Configuration Record:", op), null
        }
      };
    var Gp;
    ! function(pp) {
      pp[pp.audAllowed = 0] = "audAllowed", pp[pp.beforeFirstVcl = 1] = "beforeFirstVcl", pp[pp.afterFirstVcl = 2] = "afterFirstVcl", pp[pp.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", pp[pp.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(Gp || (Gp = {}));
    const wp = {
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
      Pp = pp => {
        const op = new Ip.b(pp);
        if (2 !== op.readBits(2)) return null;
        const gp = op.readBits(1),
          zp = (op.readBits(1) << 1) + gp;
        3 === zp && op.skipBits(1);
        if (1 === op.readBits(1)) return null;
        if (0 !== op.readBits(1)) return null;
        op.skipBits(2);
        if (4817730 !== op.readBits(24)) return null;
        let Op = 8;
        if (zp >= 2) {
          Op = op.readBits(1) ? 12 : 10
        }
        const Dp = op.readBits(3);
        let ap = 0,
          Bp = 0;
        if (7 !== Dp) {
          if (Bp = op.readBits(1), 1 === zp || 3 === zp) {
            const pp = op.readBits(1),
              gp = op.readBits(1);
            ap = pp || gp ? pp && !gp ? 2 : 1 : 3, op.skipBits(1)
          } else ap = 1
        } else ap = 3, Bp = 1;
        const lp = (op.readBits(16) + 1) * (op.readBits(16) + 1);
        let bp = (0, Tp.bc)(Zp.x).level;
        for (const Tp of Zp.x)
          if (lp <= Tp.maxPictureSize) {
            bp = Tp.level;
            break
          } const jp = wp[Dp];
        return {
          profile: zp,
          level: bp,
          bitDepth: Op,
          chromaSubsampling: ap,
          videoFullRangeFlag: Bp,
          colourPrimaries: jp?.colourPrimaries ?? 2,
          transferCharacteristics: jp?.transferCharacteristics ?? 2,
          matrixCoefficients: jp?.matrixCoefficients ?? 2
        }
      },
      Hp = function*(pp) {
        const op = new Ip.b(pp),
          gp = () => {
            let pp = 0;
            for (let gp = 0; gp < 8; gp++) {
              const Zp = op.readAlignedByte();
              if (pp += (127 & Zp) * 2 ** (7 * gp), !(128 & Zp)) break;
              if (7 === gp && 128 & Zp) return null
            }
            return pp > 2 ** 32 - 1 ? null : pp
          };
        for (; op.getBitsLeft() >= 8;) {
          op.skipBits(1);
          const Zp = op.readBits(4),
            zp = op.readBits(1),
            Op = op.readBits(1);
          let Dp;
          if (op.skipBits(1), zp && op.skipBits(8), Op) {
            const pp = gp();
            if (null === pp) return;
            Dp = pp
          } else Dp = Math.floor(op.getBitsLeft() / 8);
          (0, Tp.K)(op.pos % 8 === 0), yield {
            type: Zp,
            data: pp.subarray(op.pos / 8, op.pos / 8 + Dp)
          }, op.skipBits(8 * Dp)
        }
      },
      Yp = pp => {
        for (const {
            type: op,
            data: gp
          }
          of Hp(pp)) {
          if (1 !== op) continue;
          const pp = new Ip.b(gp),
            Zp = pp.readBits(3),
            Tp = (pp.readBits(1), pp.readBits(1));
          let zp = 0,
            Op = 0,
            Dp = 0;
          if (Tp) zp = pp.readBits(5);
          else {
            let op = 0;
            if (pp.readBits(1)) {
              pp.skipBits(32), pp.skipBits(32);
              if (pp.readBits(1)) {
                let op = 0;
                for (; op < 32 && !pp.readBits(1);) op++;
                op < 32 && pp.skipBits(op)
              }
              op = pp.readBits(1), op && (Dp = pp.readBits(5), pp.skipBits(32), pp.skipBits(5), pp.skipBits(5))
            }
            const gp = pp.readBits(1),
              Zp = pp.readBits(5);
            for (let Tp = 0; Tp <= Zp; Tp++) {
              pp.skipBits(12);
              const Zp = pp.readBits(5);
              if (0 === Tp && (zp = Zp), Zp > 7) {
                const op = pp.readBits(1);
                0 === Tp && (Op = op)
              }
              if (op) {
                if (pp.readBits(1)) {
                  const op = Dp + 1;
                  pp.skipBits(op), pp.skipBits(op), pp.skipBits(1)
                }
              }
              if (gp) {
                pp.readBits(1) && pp.skipBits(4)
              }
            }
          }
          const ap = pp.readBits(4),
            Bp = pp.readBits(4),
            lp = ap + 1;
          pp.skipBits(lp);
          const bp = Bp + 1;
          pp.skipBits(bp);
          let jp = 0;
          if (jp = Tp ? 0 : pp.readBits(1), jp && (pp.skipBits(4), pp.skipBits(3)), pp.skipBits(1), pp.skipBits(1), pp.skipBits(1), !Tp) {
            pp.skipBits(1), pp.skipBits(1), pp.skipBits(1), pp.skipBits(1);
            const op = pp.readBits(1);
            op && (pp.skipBits(1), pp.skipBits(1));
            let gp = 0;
            if (gp = pp.readBits(1) ? 2 : pp.readBits(1), gp > 0) {
              pp.readBits(1) || pp.skipBits(1)
            }
            op && pp.skipBits(3)
          }
          pp.skipBits(1), pp.skipBits(1), pp.skipBits(1);
          const qp = pp.readBits(1);
          let Cp = 8;
          if (2 === Zp && qp) {
            Cp = pp.readBits(1) ? 12 : 10
          } else Zp <= 2 && (Cp = qp ? 10 : 8);
          let ip = 0;
          1 !== Zp && (ip = pp.readBits(1));
          let Up = 2,
            rp = 2,
            dp = 2;
          pp.readBits(1) && (Up = pp.readBits(8), rp = pp.readBits(8), dp = pp.readBits(8));
          let Vp = 0,
            vp = 1,
            Sp = 1,
            Rp = 0;
          return ip ? Vp = pp.readBits(1) : 1 === Up && 13 === rp && 0 === dp ? (Vp = 1, vp = 0, Sp = 0) : (Vp = pp.readBits(1), 0 === Zp ? (vp = 1, Sp = 1) : 1 === Zp ? (vp = 0, Sp = 0) : 12 === Cp ? (vp = pp.readBits(1), Sp = vp ? pp.readBits(1) : 0) : (vp = 1, Sp = 0), vp && Sp && (Rp = pp.readBits(2))), {
            profile: Zp,
            level: zp,
            tier: Op,
            bitDepth: Cp,
            monochrome: ip,
            chromaSubsamplingX: vp,
            chromaSubsamplingY: Sp,
            chromaSamplePosition: Rp,
            videoFullRangeFlag: Vp,
            colourPrimaries: Up,
            transferCharacteristics: rp,
            matrixCoefficients: dp
          }
        }
        return null
      },
      xp = pp => 2 !== pp.colourPrimaries || 2 !== pp.transferCharacteristics || 2 !== pp.matrixCoefficients,
      Qp = pp => {
        const op = (0, Tp.jd)(pp),
          gp = op.getUint8(9),
          Zp = op.getUint16(10, !0),
          zp = op.getUint32(12, !0),
          Op = op.getInt16(16, !0),
          Dp = op.getUint8(18);
        let ap = null;
        return Dp && (ap = pp.subarray(19, 21 + gp)), {
          outputChannelCount: gp,
          preSkip: Zp,
          inputSampleRate: zp,
          outputGain: Op,
          channelMappingFamily: Dp,
          channelMappingTable: ap
        }
      },
      Ep = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      hp = pp => {
        const op = pp[0] >> 3,
          gp = 3 & pp[0];
        let Zp;
        return Zp = 0 === gp ? 1 : 1 === gp || 2 === gp ? 2 : 63 & pp[1], {
          durationInSamples: Ep[op] * Zp
        }
      },
      tp = pp => {
        if (pp.length < 7) throw new Error("Setup header is too short.");
        if (5 !== pp[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...pp.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const op = pp.length,
          gp = new Uint8Array(op);
        for (let Ip = 0; Ip < op; Ip++) gp[Ip] = pp[op - 1 - Ip];
        const Zp = new Ip.b(gp);
        let Tp = 0;
        for (; Zp.getBitsLeft() > 97;)
          if (1 === Zp.readBits(1)) {
            Tp = Zp.pos;
            break
          } if (0 === Tp) throw new Error("Invalid Setup header: framing bit not found.");
        let zp = 0,
          Op = !1,
          Dp = 0;
        for (; Zp.getBitsLeft() >= 97;) {
          const pp = Zp.pos,
            op = Zp.readBits(8),
            gp = Zp.readBits(16),
            Tp = Zp.readBits(16);
          if (op > 63 || 0 !== gp || 0 !== Tp) {
            Zp.pos = pp;
            break
          }
          if (Zp.skipBits(1), zp++, zp > 64) break;
          Zp.clone().readBits(6) + 1 === zp && (Op = !0, Dp = zp)
        }
        if (!Op) throw new Error("Invalid Setup header: mode header not found.");
        if (Dp > 63) throw new Error(`Unsupported mode count: ${Dp}.`);
        const ap = Dp;
        Zp.pos = 0, Zp.skipBits(Tp);
        const Bp = Array(ap).fill(0);
        for (let Ip = ap - 1; Ip >= 0; Ip--) Zp.skipBits(40), Bp[Ip] = Zp.readBits(1);
        return {
          modeBlockflags: Bp
        }
      },
      ep = (pp, op, gp) => {
        switch (pp) {
          case "avc":
            for (const pp of ((pp, op) => {
                if (op.description) {
                  const gp = 3 & (0, Tp.ld)(op.description)[4];
                  return jp(pp, gp + 1)
                }
                return bp(pp)
              })(gp, op)) {
              const op = gp[pp.offset],
                Zp = qp(op);
              if (Zp >= ap.NON_IDR_SLICE && Zp <= ap.SLICE_DPC) return "delta";
              if (Zp === ap.IDR) return "key";
              if (Zp === ap.SEI && !(0, Tp.xb)()) {
                const op = gp.subarray(pp.offset, pp.offset + pp.length),
                  Zp = Cp(op);
                let zp = 1;
                do {
                  let pp = 0;
                  for (;;) {
                    const op = Zp[zp++];
                    if (void 0 === op) break;
                    if (pp += op, op < 255) break
                  }
                  let op = 0;
                  for (;;) {
                    const pp = Zp[zp++];
                    if (void 0 === pp) break;
                    if (op += pp, pp < 255) break
                  }
                  if (pp === 6) {
                    const pp = new Ip.b(Zp);
                    pp.pos = 8 * zp;
                    const op = (0, Tp.Cc)(pp),
                      gp = pp.readBits(1);
                    if (0 === op && 1 === gp) return "key"
                  }
                  zp += op
                } while (zp < Zp.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const pp of Ap(gp, op)) {
              const op = yp(gp[pp.offset]);
              if (op < Bp.BLA_W_LP) return "delta";
              if (op <= Bp.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & gp[0]) ? "key" : "delta";
          case "vp9": {
            const pp = new Ip.b(gp);
            if (2 !== pp.readBits(2)) return null;
            const op = pp.readBits(1);
            3 === (pp.readBits(1) << 1) + op && pp.skipBits(1);
            if (pp.readBits(1)) return null;
            return 0 === pp.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let pp = !1;
            for (const {
                type: op,
                data: Zp
              }
              of Hp(gp))
              if (1 === op) {
                const op = new Ip.b(Zp);
                op.skipBits(4), pp = !!op.readBits(1)
              } else if (3 === op || 6 === op || 7 === op) {
              if (pp) return "key";
              const op = new Ip.b(Zp);
              if (op.readBits(1)) return null;
              return 0 === op.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, Tp.G)(pp), (0, Tp.K)(!1)
        }
      };
    var fp;
    ! function(pp) {
      pp[pp.STREAMINFO = 0] = "STREAMINFO", pp[pp.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", pp[pp.PICTURE = 6] = "PICTURE"
    }(fp || (fp = {}));
    const Kp = (pp, op, gp) => {
        const Zp = [pp],
          zp = Tp.dd.encode(lp.e);
        let Op = new Uint8Array(4 + zp.length),
          Dp = new DataView(Op.buffer);
        Dp.setUint32(0, zp.length, !0), Op.set(zp, 4), Zp.push(Op);
        const ap = [],
          Bp = (pp, op) => {
            const gp = `${pp}=${op}`,
              zp = Tp.dd.encode(gp);
            Op = new Uint8Array(4 + zp.length), Dp = new DataView(Op.buffer), Dp.setUint32(0, zp.length, !0), Op.set(zp, 4), Zp.push(Op), ap.push(pp)
          };
        for (const {
            key: lp,
            value: Cp
          }
          of(0, Tp.ac)(op)) switch (lp) {
          case "title":
            Bp("TITLE", Cp);
            break;
          case "description":
            Bp("DESCRIPTION", Cp);
            break;
          case "artist":
            Bp("ARTIST", Cp);
            break;
          case "album":
            Bp("ALBUM", Cp);
            break;
          case "albumArtist":
            Bp("ALBUMARTIST", Cp);
            break;
          case "genre":
            Bp("GENRE", Cp);
            break;
          case "date":
            Bp("DATE", Cp.toISOString().slice(0, 10));
            break;
          case "comment":
            Bp("COMMENT", Cp);
            break;
          case "lyrics":
            Bp("LYRICS", Cp);
            break;
          case "trackNumber":
            Bp("TRACKNUMBER", Cp.toString());
            break;
          case "tracksTotal":
            Bp("TRACKTOTAL", Cp.toString());
            break;
          case "discNumber":
            Bp("DISCNUMBER", Cp.toString());
            break;
          case "discsTotal":
            Bp("DISCTOTAL", Cp.toString());
            break;
          case "beatsPerMinute":
            Bp("BPM", Cp.toString());
            break;
          case "images":
            if (!gp) break;
            for (const pp of Cp) {
              const op = "coverFront" === pp.kind ? 3 : "coverBack" === pp.kind ? 4 : 0,
                gp = new Uint8Array(pp.mimeType.length);
              for (let Tp = 0; Tp < pp.mimeType.length; Tp++) gp[Tp] = pp.mimeType.charCodeAt(Tp);
              const Zp = Tp.dd.encode(pp.description ?? ""),
                zp = new Uint8Array(8 + gp.length + 4 + Zp.length + 16 + 4 + pp.data.length),
                Op = (0, Tp.jd)(zp);
              Op.setUint32(0, op, !1), Op.setUint32(4, gp.length, !1), zp.set(gp, 8), Op.setUint32(8 + gp.length, Zp.length, !1), zp.set(Zp, 12 + gp.length), Op.setUint32(28 + gp.length + Zp.length, pp.data.length, !1), zp.set(pp.data, 32 + gp.length + Zp.length);
              Bp("METADATA_BLOCK_PICTURE", (0, Tp.N)(zp))
            }
            break;
          case "raw":
            break;
          default:
            (0, Tp.G)(lp)
        }
        if (op.raw)
          for (const Tp in op.raw) {
            const pp = op.raw[Tp] ?? op.raw[Tp.toLowerCase()];
            if ("vendor" !== Tp && null != pp && !ap.includes(Tp))
              if ("string" === typeof pp) Bp(Tp, pp);
              else if (Array.isArray(pp)) {
              if (pp.every((pp => "string" === typeof pp)))
                for (const op of pp) Bp(Tp, op)
            }
          }
        const Ip = new Uint8Array(4);
        (0, Tp.jd)(Ip).setUint32(0, ap.length, !0), Zp.splice(2, 0, Ip);
        const bp = Zp.reduce(((pp, op) => pp + op.length), 0),
          jp = new Uint8Array(bp);
        let qp = 0;
        for (const Tp of Zp) jp.set(Tp, qp), qp += Tp.length;
        return jp
      },
      Np = pp => {
        if (pp.length < 7) return null;
        if (11 !== pp[0] || 119 !== pp[1]) return null;
        const op = new Ip.b(pp);
        op.skipBits(16), op.skipBits(16);
        const gp = op.readBits(2);
        if (3 === gp) return null;
        const Zp = op.readBits(6),
          Tp = op.readBits(5);
        if (Tp > 8) return null;
        const zp = op.readBits(3),
          Op = op.readBits(3);
        0 !== (1 & Op) && 1 !== Op && op.skipBits(2), 0 !== (4 & Op) && op.skipBits(2), 2 === Op && op.skipBits(2);
        return {
          fscod: gp,
          bsid: Tp,
          bsmod: zp,
          acmod: Op,
          lfeon: op.readBits(1),
          bitRateCode: Math.floor(Zp / 2)
        }
      },
      po = new Uint8Array([5, 4, 65, 67, 45, 51]),
      oo = new Uint8Array([5, 4, 69, 65, 67, 51]),
      go = [1, 2, 3, 6],
      Zo = pp => {
        if (pp.length < 6) return null;
        if (11 !== pp[0] || 119 !== pp[1]) return null;
        const op = new Ip.b(pp);
        op.skipBits(16);
        const gp = op.readBits(2);
        if (op.skipBits(3), 0 !== gp && 2 !== gp) return null;
        const Zp = op.readBits(11),
          Tp = op.readBits(2);
        let zp, ap = 0;
        3 === Tp ? (ap = op.readBits(2), zp = 3) : zp = op.readBits(2);
        const Bp = op.readBits(3),
          lp = op.readBits(1),
          bp = op.readBits(5);
        if (bp < 11 || bp > 16) return null;
        const jp = go[zp];
        let qp;
        qp = Tp < 3 ? Op[Tp] / 1e3 : Dp[ap] / 1e3;
        return {
          dataRate: Math.round((Zp + 1) * qp / (16 * jp)),
          substreams: [{
            fscod: Tp,
            fscod2: ap,
            bsid: bp,
            bsmod: 0,
            acmod: Bp,
            lfeon: lp,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      To = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      zo = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      Oo = [16, 16, 20, 20, 0, 24, 24, 0],
      Do = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      ao = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      Bo = [32e3, 44100, 48e3, 0],
      Io = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      bo = [512, 1024, 2048, 4096],
      jo = pp => {
        const op = qo(pp),
          gp = (0, Tp.jd)(pp);
        let Zp = op ? 4 * Math.ceil(op.frameSize / 4) : 0,
          zp = null;
        for (; Zp + 4 <= pp.length && 1683496997 === gp.getUint32(Zp);) {
          const op = Co(pp.subarray(Zp));
          if (!op) break;
          zp ??= op, Zp += op.frameSize
        }
        if (op) return {
          frameSize: zp ? Zp : op.frameSize,
          sampleRate: op.sampleRate,
          numberOfChannels: op.numberOfChannels,
          sampleCount: op.sampleCount,
          channelLayout: op.channelLayout,
          pcmResolution: op.pcmResolution,
          bitRate: op.bitRate,
          core: op,
          hasExtensions: null !== zp
        };
        if (!zp?.asset) return null;
        const {
          asset: Op
        } = zp;
        return {
          frameSize: Zp,
          sampleRate: Op.sampleRate,
          numberOfChannels: Op.numberOfChannels,
          sampleCount: Op.sampleCount,
          channelLayout: Op.channelLayout,
          pcmResolution: Op.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      qo = pp => {
        if (pp.length < 18) return null;
        if (127 !== pp[0] || 254 !== pp[1] || 128 !== pp[2] || 1 !== pp[3]) return null;
        const op = new Ip.b(pp);
        if (op.skipBits(32), op.skipBits(1), 31 !== op.readBits(5)) return null;
        const gp = op.readBits(1),
          Zp = op.readBits(7) + 1;
        if (Zp % 8 !== 0) return null;
        const Tp = op.readBits(14) + 1;
        if (Tp < 96) return null;
        const zp = op.readBits(6);
        if (zp >= Do.length) return null;
        const Op = To[op.readBits(4)];
        if (0 === Op) return null;
        const Dp = zo[op.readBits(5)];
        if (0 !== op.readBits(1)) return null;
        op.skipBits(4), op.skipBits(5);
        const ap = op.readBits(2);
        if (3 === ap) return null;
        op.skipBits(1), gp && op.skipBits(16), op.skipBits(7);
        const Bp = Oo[op.readBits(3)];
        if (0 === Bp) return null;
        const lp = 0 !== ap;
        return {
          frameSize: Tp,
          sampleRate: Op,
          numberOfChannels: Do[zp] + (lp ? 1 : 0),
          sampleCount: 32 * Zp,
          channelLayout: ao[zp] | (lp ? 8 : 0),
          amode: zp,
          lfePresent: lp,
          bitRate: Dp,
          pcmResolution: Bp
        }
      },
      Co = pp => {
        if (pp.length < 10) return null;
        if (100 !== pp[0] || 88 !== pp[1] || 32 !== pp[2] || 37 !== pp[3]) return null;
        const op = new Ip.b(pp);
        op.skipBits(32), op.skipBits(8);
        const gp = op.readBits(2),
          Zp = op.readBits(1),
          zp = 8 + 4 * Zp,
          Op = 16 + 4 * Zp;
        op.skipBits(zp);
        const Dp = op.readBits(Op) + 1,
          ap = {
            frameSize: Dp,
            asset: null
          };
        if (!op.readBits(1)) return ap;
        const Bp = Bo[op.readBits(2)],
          lp = 512 * (op.readBits(3) + 1);
        op.readBits(1) && op.skipBits(36);
        const bp = op.readBits(3) + 1,
          jp = op.readBits(3) + 1,
          qp = [];
        for (let Tp = 0; Tp < bp; Tp++) qp.push(op.readBits(gp + 1));
        for (const Ip of qp) op.skipBits(8 * (0, Tp.wc)(Ip));
        if (op.readBits(1)) {
          op.skipBits(2);
          const pp = op.readBits(2) + 1 << 2,
            gp = op.readBits(2) + 1;
          op.skipBits(gp * pp)
        }
        for (let Tp = 0; Tp < jp; Tp++) op.skipBits(Op);
        op.skipBits(9), op.skipBits(3), op.readBits(1) && op.skipBits(4), op.readBits(1) && op.skipBits(24), op.readBits(1) && op.skipBits(8 * (op.readBits(10) + 1));
        const Cp = op.readBits(5) + 1,
          ip = Io[op.readBits(4)],
          Up = op.readBits(8) + 1;
        let rp = 0;
        if (op.readBits(1) && (Up > 2 && op.skipBits(1), Up > 6 && op.skipBits(1), op.readBits(1))) {
          const pp = op.readBits(2) + 1 << 2;
          rp = op.readBits(pp)
        }
        return 0 === Bp || op.getBitsLeft() < 0 ? ap : {
          frameSize: Dp,
          asset: {
            sampleRate: ip,
            numberOfChannels: Up,
            sampleCount: Math.round(lp * ip / Bp),
            channelLayout: rp,
            pcmResolution: Cp
          }
        }
      },
      io = pp => {
        const op = new Uint8Array(20),
          gp = (0, Tp.jd)(op);
        gp.setUint32(0, pp.sampleRate), gp.setUint32(4, pp.bitRate), gp.setUint32(8, pp.bitRate), op[12] = pp.pcmResolution;
        const Zp = pp.core && !pp.hasExtensions ? 1 : 0,
          zp = new Ip.b(op);
        return zp.seekToByte(13), zp.writeBits(2, Math.max(bo.indexOf(pp.sampleCount), 0)), zp.writeBits(5, Zp), zp.writeBits(1, pp.core?.lfePresent ? 1 : 0), zp.writeBits(6, pp.core?.amode ?? 0), zp.writeBits(14, pp.core ? pp.core.frameSize - 1 : 0), zp.writeBits(1, 0), zp.writeBits(3, 0), zp.writeBits(16, pp.channelLayout), zp.writeBits(1, 0), zp.writeBits(1, 0), zp.writeBits(1, 0), zp.writeBits(5, 0), op
      }
  },
  41967: (pp, op, gp) => {
    gp.d(op, {
      B: () => Rp,
      D: () => dp,
      E: () => Sp,
      G: () => vp,
      J: () => Vp,
      L: () => Lp,
      P: () => Jp,
      R: () => sp,
      S: () => yp,
      V: () => Gp,
      X: () => wp,
      _: () => Wp,
      b: () => ap,
      f: () => Ip,
      i: () => Dp,
      j: () => Fp,
      m: () => Op,
      q: () => Bp,
      t: () => zp,
      x: () => bp
    });
    var Zp = gp(41976),
      Tp = gp(41933);
    const zp = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      Op = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      Dp = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      ap = [...Dp, ...Op],
      Bp = ["webvtt"],
      Ip = [{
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
      lp = [{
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
      bp = [{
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
      jp = [{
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
      qp = ".01.01.01.01.00",
      Cp = ".0.110.01.01.01.0",
      ip = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      Up = ["dtsc", "dtsh", "dtsl", "dtse"],
      rp = [{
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
      dp = (pp, op, gp, Zp, zp) => {
        if ("avc" === pp) {
          const pp = 100,
            zp = Math.ceil(op / 16) * Math.ceil(gp / 16),
            Op = Ip.find((pp => zp <= pp.maxMacroblocks && Zp <= pp.maxBitrate)) ?? (0, Tp.bc)(Ip),
            Dp = Op ? Op.level : 0;
          return `avc1.${pp.toString(16).padStart(2,"0")}${"00"}${Dp.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === pp) {
          const pp = "",
            zp = 1,
            Op = "6",
            Dp = op * gp,
            ap = lp.find((pp => Dp <= pp.maxPictureSize && Zp <= pp.maxBitrate)) ?? (0, Tp.bc)(lp),
            Bp = "B0";
          return `hev1.${pp}${zp}.${Op}.${ap.tier}${ap.level}.${Bp}`
        }
        if ("vp8" === pp) return "vp8";
        if ("vp9" === pp) {
          const pp = op * gp,
            zp = "08";
          return `vp09.${"00"}.${(bp.find((op=>pp<=op.maxPictureSize&&Zp<=op.maxBitrate))??(0,Tp.bc)(bp)).level.toString().padStart(2,"0")}.${zp}`
        }
        if ("av1" === pp) {
          const pp = 0,
            zp = op * gp,
            Op = jp.find((pp => zp <= pp.maxPictureSize && Zp <= pp.maxBitrate)) ?? (0, Tp.bc)(jp),
            Dp = "08";
          return `av01.${pp}.${Op.level.toString().padStart(2,"0")}${Op.tier}.${Dp}`
        }
        if ("prores" === pp) {
          const pp = 2073600,
            Tp = Math.pow(op * gp / pp, .95),
            Op = rp.filter((pp => pp.alpha === zp));
          let Dp = Op[0].fourCc,
            ap = 1 / 0;
          for (const {
              fourCc: op,
              bitrate: gp
            }
            of Op) {
            const pp = Math.abs(gp * Tp - Zp);
            pp < ap && (ap = pp, Dp = op)
          }
          return Dp
        }
        throw (0, Tp.G)(pp), new TypeError(`Unhandled codec '${String(pp)}'.`)
      },
      Vp = pp => {
        const op = pp.split(".");
        return [1, 1, Number(op[1]), 2, 1, Number(op[2]), 3, 1, Number(op[3]), 4, 1, op[4] ? Number(op[4]) : 1]
      },
      vp = pp => {
        const op = pp.split("."),
          gp = Number(op[1]),
          Zp = op[2],
          Tp = (gp << 5) + Number(Zp.slice(0, -1)),
          zp = "H" === Zp.slice(-1) ? 1 : 0,
          Op = Number(op[3]);
        return [129, Tp, (zp << 7) + ((8 === Op ? 0 : 1) << 6) + ((12 === Op ? 1 : 0) << 5) + ((op[4] ? Number(op[4]) : 0) << 4) + ((op[5] ? Number(op[5][0]) : 1) << 3) + ((op[5] ? Number(op[5][1]) : 1) << 2) + (op[5] ? Number(op[5][2]) : 0), 0]
      },
      Sp = pp => {
        const {
          codec: op,
          codecDescription: gp,
          colorSpace: zp,
          avcCodecInfo: Op,
          hevcCodecInfo: Dp,
          vp9CodecInfo: ap,
          av1CodecInfo: Bp,
          proresFormat: Ip
        } = pp;
        if ("avc" === op) {
          if ((0, Tp.K)(null !== pp.avcType), Op) {
            const op = new Uint8Array([Op.avcProfileIndication, Op.profileCompatibility, Op.avcLevelIndication]);
            return `avc${pp.avcType}.${(0,Tp.R)(op)}`
          }
          if (!gp || gp.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${pp.avcType}.${(0,Tp.R)(gp.subarray(1,4))}`
        }
        if ("hevc" === op) {
          let pp, op, Zp, zp, Op, ap;
          if (Dp) pp = Dp.generalProfileSpace, op = Dp.generalProfileIdc, Zp = (0, Tp.Ec)(Dp.generalProfileCompatibilityFlags), zp = Dp.generalTierFlag, Op = Dp.generalLevelIdc, ap = [...Dp.generalConstraintIndicatorFlags];
          else {
            if (!gp || gp.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const Dp = (0, Tp.jd)(gp),
              Bp = Dp.getUint8(1);
            pp = Bp >> 6 & 3, op = 31 & Bp, Zp = (0, Tp.Ec)(Dp.getUint32(2)), zp = Bp >> 5 & 1, Op = Dp.getUint8(12), ap = [];
            for (let pp = 0; pp < 6; pp++) ap.push(Dp.getUint8(6 + pp))
          }
          let Bp = "hev1.";
          for (Bp += ["", "A", "B", "C"][pp] + op, Bp += ".", Bp += Zp.toString(16).toUpperCase(), Bp += ".", Bp += 0 === zp ? "L" : "H", Bp += Op; ap.length > 0 && 0 === ap[ap.length - 1];) ap.pop();
          return ap.length > 0 && (Bp += ".", Bp += ap.map((pp => pp.toString(16).toUpperCase())).join(".")), Bp
        }
        if ("vp8" === op) return "vp8";
        if ("vp9" === op) {
          if (!ap) {
            const op = pp.width * pp.height;
            let gp = (0, Tp.bc)(bp).level;
            for (const pp of bp)
              if (op <= pp.maxPictureSize) {
                gp = pp.level;
                break
              } return `vp09.00.${gp.toString().padStart(2,"0")}.08`
          }
          let op = `vp09.${ap.profile.toString().padStart(2,"0")}.${ap.level.toString().padStart(2,"0")}.${ap.bitDepth.toString().padStart(2,"0")}.${ap.chromaSubsampling.toString().padStart(2,"0")}`;
          return op += `.${ap.colourPrimaries.toString().padStart(2,"0")}.${ap.transferCharacteristics.toString().padStart(2,"0")}.${ap.matrixCoefficients.toString().padStart(2,"0")}.${ap.videoFullRangeFlag.toString().padStart(2,"0")}`, op.endsWith(qp) && (op = op.slice(0, -15)), op
        }
        if ("av1" === op) {
          if (!Bp) {
            const op = pp.width * pp.height;
            let gp = (0, Tp.bc)(bp).level;
            for (const pp of bp)
              if (op <= pp.maxPictureSize) {
                gp = pp.level;
                break
              } return `av01.0.${gp.toString().padStart(2,"0")}M.08`
          }
          const op = Bp.profile,
            gp = Bp.level.toString().padStart(2, "0"),
            Op = Bp.tier ? "H" : "M",
            Dp = Bp.bitDepth.toString().padStart(2, "0"),
            ap = Bp.monochrome ? "1" : "0",
            Ip = 100 * Bp.chromaSubsamplingX + 10 * Bp.chromaSubsamplingY + 1 * (Bp.chromaSubsamplingX && Bp.chromaSubsamplingY ? Bp.chromaSamplePosition : 0);
          let lp, jp, qp, ip;
          (0, Zp.r)(Bp) ? (lp = Bp.colourPrimaries, jp = Bp.transferCharacteristics, qp = Bp.matrixCoefficients, ip = Bp.videoFullRangeFlag) : (lp = zp?.primaries ? Tp.d[zp.primaries] : 1, jp = zp?.transfer ? Tp.w[zp.transfer] : 1, qp = zp?.matrix ? Tp.l[zp.matrix] : 1, ip = zp?.fullRange ? 1 : 0);
          let Up = `av01.${op}.${gp}${Op}.${Dp}`;
          return Up += `.${ap}.${Ip.toString().padStart(3,"0")}`, Up += `.${lp.toString().padStart(2,"0")}`, Up += `.${jp.toString().padStart(2,"0")}`, Up += `.${qp.toString().padStart(2,"0")}`, Up += `.${ip}`, Up.endsWith(Cp) && (Up = Up.slice(0, -17)), Up
        }
        if ("prores" === op) return Ip ?? "apch";
        throw null !== op && (0, Tp.G)(op), new TypeError(`Unhandled codec '${op}'.`)
      },
      Rp = (pp, op, gp) => {
        if ("aac" === pp) return op >= 2 && gp <= 24e3 ? "mp4a.40.29" : gp <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === pp) return "mp3";
        if ("opus" === pp) return "opus";
        if ("vorbis" === pp) return "vorbis";
        if ("flac" === pp) return "flac";
        if ("ac3" === pp) return "ac-3";
        if ("eac3" === pp) return "ec-3";
        if ("dts" === pp) return "dtsc";
        if (Op.includes(pp)) return pp;
        throw new TypeError(`Unhandled codec '${pp}'.`)
      },
      Fp = 48e3,
      Ap = /^pcm-([usf])(\d+)(be)?$/,
      yp = pp => {
        if ((0, Tp.K)(Op.includes(pp)), "ulaw" === pp) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === pp) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const op = Ap.exec(pp);
        let gp;
        (0, Tp.K)(op), gp = "u" === op[1] ? "unsigned" : "s" === op[1] ? "signed" : "float";
        return {
          dataType: gp,
          sampleSize: Number(op[2]) / 8,
          littleEndian: "be" !== op[3],
          silentValue: "pcm-u8" === pp ? 128 : 0
        }
      },
      sp = pp => pp.startsWith("avc1") || pp.startsWith("avc3") ? "avc" : pp.startsWith("hev1") || pp.startsWith("hvc1") ? "hevc" : "vp8" === pp ? "vp8" : pp.startsWith("vp09") ? "vp9" : pp.startsWith("av01") ? "av1" : ip.includes(pp) ? "prores" : "mp3" === pp || "mp4a.69" === pp || "mp4a.6B" === pp || "mp4a.6b" === pp || "mp4a.40.34" === pp ? "mp3" : pp.startsWith("mp4a.40.") || "mp4a.67" === pp ? "aac" : "opus" === pp || "Opus" === pp ? "opus" : "vorbis" === pp ? "vorbis" : "flac" === pp ? "flac" : "ac-3" === pp || "ac3" === pp ? "ac3" : "ec-3" === pp || "eac3" === pp ? "eac3" : Up.includes(pp) ? "dts" : "ulaw" === pp ? "ulaw" : "alaw" === pp ? "alaw" : Ap.test(pp) ? pp : "webvtt" === pp ? "webvtt" : null,
      Jp = pp => "avc" === pp ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === pp ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      Lp = pp => "aac" === pp ? {
        aac: {
          format: "aac"
        }
      } : "opus" === pp ? {
        opus: {
          format: "opus"
        }
      } : {},
      kp = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...ip],
      Mp = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      np = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      Xp = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      mp = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      Wp = (pp, op) => {
        if (!pp) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof pp) throw new TypeError("Video chunk metadata must be an object.");
        if (!pp.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof pp.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof pp.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!kp.some((op => pp.decoderConfig.codec.startsWith(op)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(pp.decoderConfig.codedWidth) || pp.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(pp.decoderConfig.codedHeight) || pp.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== pp.decoderConfig.displayAspectWidth && (!Number.isInteger(pp.decoderConfig.displayAspectWidth) || pp.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== pp.decoderConfig.displayAspectHeight && (!Number.isInteger(pp.decoderConfig.displayAspectHeight) || pp.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== pp.decoderConfig.displayAspectWidth !== (void 0 !== pp.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== pp.decoderConfig.description && !(0, Tp.tb)(pp.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== pp.decoderConfig.colorSpace) {
          const {
            colorSpace: op
          } = pp.decoderConfig;
          if ("object" !== typeof op) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const gp = Object.keys(Tp.d);
          if (null != op.primaries && !gp.includes(op.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${gp.join(", ")}.`);
          const Zp = Object.keys(Tp.w);
          if (null != op.transfer && !Zp.includes(op.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${Zp.join(", ")}.`);
          const zp = Object.keys(Tp.l);
          if (null != op.matrix && !zp.includes(op.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${zp.join(", ")}.`);
          if (null != op.fullRange && "boolean" !== typeof op.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (pp.decoderConfig.codec.startsWith("avc1") || pp.decoderConfig.codec.startsWith("avc3")) {
          if (!Mp.test(pp.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (pp.decoderConfig.codec.startsWith("hev1") || pp.decoderConfig.codec.startsWith("hvc1")) {
          if (!np.test(pp.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (pp.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== pp.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (pp.decoderConfig.codec.startsWith("vp09")) {
          if (!Xp.test(pp.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (pp.decoderConfig.codec.startsWith("av01")) {
          if (!mp.test(pp.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (ip.some((op => pp.decoderConfig.codec.startsWith(op))) && !ip.some((op => pp.decoderConfig.codec === op))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${ip.join(", ")}.`);
        if (null !== op && sp(pp.decoderConfig.codec) !== op) throw new TypeError(`Video chunk metadata decoder configuration codec string '${pp.decoderConfig.codec}' does not fit to the track codec '${op}'.`)
      },
      cp = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      Gp = (pp, op) => {
        if (!pp) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof pp) throw new TypeError("Audio chunk metadata must be an object.");
        if (!pp.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof pp.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof pp.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!cp.some((op => pp.decoderConfig.codec.startsWith(op)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(pp.decoderConfig.sampleRate) || pp.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(pp.decoderConfig.numberOfChannels) || pp.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== pp.decoderConfig.description && !(0, Tp.tb)(pp.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (pp.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== pp.decoderConfig.codec && "mp4a.6B" !== pp.decoderConfig.codec && "mp4a.6b" !== pp.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(pp.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (pp.decoderConfig.codec.startsWith("mp3") || pp.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== pp.decoderConfig.codec && "mp4a.69" !== pp.decoderConfig.codec && "mp4a.6B" !== pp.decoderConfig.codec && "mp4a.6b" !== pp.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (pp.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== pp.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (pp.decoderConfig.description && pp.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (pp.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== pp.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!pp.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (pp.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== pp.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const op = 42;
          if (!pp.decoderConfig.description || pp.decoderConfig.description.byteLength < op) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (pp.decoderConfig.codec.startsWith("ac-3") || pp.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== pp.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (pp.decoderConfig.codec.startsWith("ec-3") || pp.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== pp.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (pp.decoderConfig.codec.startsWith("dts")) {
          if (!Up.includes(pp.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${Up.join(", ")}.`)
        } else if ((pp.decoderConfig.codec.startsWith("pcm") || pp.decoderConfig.codec.startsWith("ulaw") || pp.decoderConfig.codec.startsWith("alaw")) && !Op.includes(pp.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${Op.join(", ")}).`);
        if (null !== op && sp(pp.decoderConfig.codec) !== op) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${pp.decoderConfig.codec}' does not fit to the track codec '${op}'.`)
      },
      wp = pp => {
        if (!pp) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof pp) throw new TypeError("Subtitle metadata must be an object.");
        if (!pp.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof pp.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof pp.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  42035: (pp, op, gp) => {
    gp.d(op, {
      c: () => bp,
      d: () => lp,
      h: () => Up,
      l: () => ap,
      m: () => rp,
      o: () => Bp,
      r: () => Op
    });
    var Zp = gp(41967),
      Tp = gp(41933),
      zp = gp(42041);
    new Map, new Map;
    const Op = pp => {
        if (!pp || "object" !== typeof pp) throw new TypeError("Encoding config must be an object.");
        if (!Zp.t.includes(pp.codec)) throw new TypeError(`Invalid video codec '${pp.codec}'. Must be one of: ${Zp.t.join(", ")}.`);
        const op = pp.bitrate;
        if (void 0 === pp.quality && void 0 === op) throw new TypeError("config.quality must be provided.");
        if (void 0 !== pp.quality && void 0 !== op) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== pp.quality && !(pp.quality instanceof bp)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== op && !(op instanceof bp) && (!Number.isInteger(op) || op <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== pp.keyFrameInterval && (!Number.isFinite(pp.keyFrameInterval) || pp.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== pp.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(pp.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== pp.transform) {
          if ("object" !== typeof pp.transform || !pp.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== pp.transform.width && (!Number.isInteger(pp.transform.width) || pp.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== pp.transform.height && (!Number.isInteger(pp.transform.height) || pp.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== pp.transform.fit && !["fill", "contain", "cover"].includes(pp.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== pp.transform.width && void 0 !== pp.transform.height && void 0 === pp.transform.fit && !["fill", "contain", "cover"].includes(pp.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== pp.transform.fit && ["fill", "contain", "cover"].includes(pp.sizeChangeBehavior) && pp.transform.fit !== pp.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== pp.transform.rotate && ![0, 90, 180, 270].includes(pp.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== pp.transform.flip && "boolean" !== typeof pp.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== pp.transform.crop && (0, zp.j)(pp.transform.crop, "config.transform."), void 0 !== pp.transform.process && "function" !== typeof pp.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== pp.transform.frameRate && (!Number.isFinite(pp.transform.frameRate) || pp.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== pp.transform.force && "boolean" !== typeof pp.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== pp.onEncodedPacket && "function" !== typeof pp.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== pp.onEncoderConfig && "function" !== typeof pp.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== pp.onEncodedSample && "function" !== typeof pp.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        Dp(pp.codec, pp)
      },
      Dp = (pp, op) => {
        if (!op || "object" !== typeof op) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== op.alpha && !["discard", "keep"].includes(op.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const gp = op.bitrateMode;
        if (void 0 !== gp && !["constant", "variable"].includes(gp)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== op.latencyMode && !["quality", "realtime"].includes(op.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== op.fullCodecString && "string" !== typeof op.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== op.fullCodecString && (0, Zp.R)(op.fullCodecString) !== pp) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${pp}).`);
        if (void 0 !== op.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(op.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== op.scalabilityMode && "string" !== typeof op.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== op.contentHint && "string" !== typeof op.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      ap = pp => {
        const op = pp.bitrateMode,
          gp = pp.quality._toVideoRateControl(pp.codec, pp.width, pp.height, op),
          zp = (op, gp, Tp) => ({
            codec: pp.fullCodecString ?? (0, Zp.D)(pp.codec, pp.width, pp.height, Tp, "keep" === pp.alpha),
            width: pp.width,
            height: pp.height,
            displayWidth: pp.squarePixelWidth,
            displayHeight: pp.squarePixelHeight,
            bitrate: op,
            bitrateMode: gp,
            alpha: pp.alpha ?? "discard",
            framerate: pp.framerate,
            latencyMode: pp.latencyMode,
            hardwareAcceleration: pp.hardwareAcceleration,
            scalabilityMode: pp.scalabilityMode,
            contentHint: pp.contentHint,
            ...(0, Zp.P)(pp.codec)
          }),
          Op = [];
        return null !== gp.quantizer && Op.push({
          config: zp(void 0, "quantizer", gp.bitrate),
          quantizer: gp.quantizer
        }), "quantizer" !== gp.bitrateMode && Op.push({
          config: zp(gp.bitrate, gp.bitrateMode, gp.bitrate),
          quantizer: null
        }), (0, Tp.K)(Op.length > 0), Op
      },
      Bp = pp => {
        if (!pp || "object" !== typeof pp) throw new TypeError("Encoding config must be an object.");
        if (!Zp.b.includes(pp.codec)) throw new TypeError(`Invalid audio codec '${pp.codec}'. Must be one of: ${Zp.b.join(", ")}.`);
        const op = pp.bitrate;
        if (void 0 === pp.quality && void 0 === op && !Zp.m.includes(pp.codec) && "flac" !== pp.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== pp.quality && void 0 !== op) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== pp.quality && !(pp.quality instanceof bp)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== op && !(op instanceof bp) && (!Number.isInteger(op) || op <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== pp.transform) {
          if ("object" !== typeof pp.transform || !pp.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== pp.transform.numberOfChannels && (!Number.isInteger(pp.transform.numberOfChannels) || pp.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== pp.transform.sampleRate && (!Number.isInteger(pp.transform.sampleRate) || pp.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== pp.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(pp.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== pp.transform.process && "function" !== typeof pp.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== pp.onEncodedPacket && "function" !== typeof pp.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== pp.onEncoderConfig && "function" !== typeof pp.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== pp.onEncodedSample && "function" !== typeof pp.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        Ip(pp.codec, pp)
      },
      Ip = (pp, op) => {
        if (!op || "object" !== typeof op) throw new TypeError("Encoding options must be an object.");
        const gp = op.bitrateMode;
        if (void 0 !== gp && !["constant", "variable"].includes(gp)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== op.fullCodecString && "string" !== typeof op.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== op.fullCodecString && (0, Zp.R)(op.fullCodecString) !== pp) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${pp}).`)
      },
      lp = pp => {
        const op = pp.bitrateMode;
        return {
          codec: pp.fullCodecString ?? (0, Zp.B)(pp.codec, pp.numberOfChannels, pp.sampleRate),
          numberOfChannels: pp.numberOfChannels,
          sampleRate: pp.sampleRate,
          bitrate: pp.quality?._toAudioBitrate(pp.codec),
          bitrateMode: pp.quality?._bitrateMode ?? op,
          ...(0, Zp.L)(pp.codec)
        }
      };
    class bp {
      constructor(pp) {
        if ("number" !== typeof pp && "string" !== typeof pp || (pp = {
            quality: pp
          }), !pp || "object" !== typeof pp) throw new TypeError("options must be an object.");
        if (void 0 !== pp.bitrateMode && !["constant", "variable"].includes(pp.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in pp) {
          if ("string" === typeof pp.quality ? !(pp.quality in jp) : "number" !== typeof pp.quality || Number.isNaN(pp.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== pp.preferBitrate && "boolean" !== typeof pp.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in pp || "quantizer" in pp) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof pp.quality ? jp[pp.quality] : pp.quality, this._preferBitrate = pp.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== pp.bitrate && (!Number.isInteger(pp.bitrate) || pp.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== pp.quantizer && (!Number.isInteger(pp.quantizer) || pp.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === pp.bitrate && void 0 === pp.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in pp) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = pp.bitrate, this._quantizer = pp.quantizer
        }
        this._bitrateMode = pp.bitrateMode
      }
      _toVideoRateControl(pp, op, gp, Zp) {
        const zp = qp[pp];
        let Op, Dp = null,
          ap = this._bitrateMode ?? Zp ?? "variable";
        if (void 0 !== this._quantizer) {
          if (zp)
            if (this._quantizer < zp.min || this._quantizer > zp.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${pp}'; must be between ${zp.min} and ${zp.max}.`)
            } else Dp = this._quantizer, void 0 === this._bitrate && (ap = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${pp}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && zp && !this._preferBitrate && ((0, Tp.K)(void 0 !== this._quality), Dp = (0, Tp.W)(Math.round((0, Tp.fc)(zp.worst, zp.best, this._quality)), zp.min, zp.max));
        if (void 0 !== this._bitrate) Op = this._bitrate;
        else {
          let Zp = this._quality;
          void 0 === Zp && ((0, Tp.K)(null !== Dp && zp), Zp = (0, Tp.W)((Dp - zp.worst) / (zp.best - zp.worst), 0, 1)), Op = ip(pp, op, gp, Cp(Zp))
        }
        return {
          quantizer: Dp,
          bitrate: Op,
          bitrateMode: ap
        }
      }
      _toVideoBitrate(pp, op, gp) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, Tp.K)(void 0 !== this._quality), ip(pp, op, gp, Cp(this._quality)))
      }
      _toAudioBitrate(pp) {
        if (Zp.m.includes(pp) || "flac" === pp) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const op = Cp(this._quality),
          gp = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [pp];
        if (!gp) throw new Error(`Unhandled codec: ${pp}`);
        let Tp = gp * op;
        if ("aac" === pp) {
          Tp = [96e3, 128e3, 16e4, 192e3].reduce(((pp, op) => Math.abs(op - Tp) < Math.abs(pp - Tp) ? op : pp))
        } else if ("opus" === pp || "vorbis" === pp) Tp = Math.max(6e3, Tp);
        else if ("mp3" === pp) {
          Tp = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((pp, op) => Math.abs(op - Tp) < Math.abs(pp - Tp) ? op : pp))
        }
        return 1e3 * Math.round(Tp / 1e3)
      }
    }
    const jp = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      qp = {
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
      Cp = pp => .3 * Math.exp(2.5538 * pp),
      ip = (pp, op, gp, Zp) => {
        const Tp = op * gp,
          zp = 3e6,
          Op = zp * Math.pow(Tp / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [pp] * Zp;
        return 1e3 * Math.ceil(Op / 1e3)
      },
      Up = (pp, op) => "avc" === pp ? {
        avc: {
          quantizer: op
        }
      } : "hevc" === pp ? {
        hevc: {
          quantizer: op
        }
      } : "vp9" === pp ? {
        vp9: {
          quantizer: op
        }
      } : "av1" === pp ? {
        av1: {
          quantizer: op
        }
      } : void(0, Tp.K)(!1),
      rp = (pp, op) => void 0 !== pp ? pp : void 0 !== op ? op instanceof bp ? op : new bp({
        bitrate: op
      }) : void 0
  },
  41985: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp
    });
    var Zp, Tp = gp(41933);
    ! function(pp) {
      pp[pp.Silent = 0] = "Silent", pp[pp.Errors = 1] = "Errors", pp[pp.Warnings = 2] = "Warnings", pp[pp.Info = 3] = "Info"
    }(Zp || (Zp = {}));
    class zp {
      constructor() {}
      static get level() {
        return zp._level
      }
      static set level(pp) {
        if (pp !== Zp.Silent && pp !== Zp.Errors && pp !== Zp.Warnings && pp !== Zp.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        zp._level = pp
      }
      static get _emitter() {
        return zp._emitterInstance ??= new Tp.j
      }
      static on(pp, op, gp) {
        return zp._emitter.on(pp, op, gp)
      }
      static _error() {
        for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
        zp._emitter._emit("error", op), zp._level >= Zp.Errors && console.error(...op)
      }
      static _warn() {
        for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
        zp._emitter._emit("warn", op), zp._level >= Zp.Warnings && console.warn(...op)
      }
      static _info() {
        for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
        zp._emitter._emit("info", op), zp._level >= Zp.Info && console.info(...op)
      }
    }
    zp._level = Zp.Info, zp._emitterInstance = null
  },
  42044: (pp, op, gp) => {
    gp.d(op, {
      e: () => Bp,
      g: () => Ip,
      k: () => ap,
      o: () => lp,
      s: () => Op
    });
    gp(41952);
    var Zp = gp(41967);
    gp(41933), gp(42e3);
    var Tp = gp(42027);
    gp(42041), gp(42035);
    gp(41976), gp(41985), "function" === typeof SuppressedError && SuppressedError;
    class zp {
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
      async _flushAndClose(pp) {}
      close() {
        if (this._closingPromise) return;
        const pp = this._connectedTrack;
        if (!pp) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === pp.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== pp.output.state && "finalized" !== pp.output.state && pp.output._muxer.onTrackClose(pp)
        })()
      }
      async _flushOrWaitForOngoingClose(pp) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(pp), this._closed = !0
        })()
      }
    }
    class Op extends zp {
      constructor(pp) {
        if (super(), !Zp.t.includes(pp)) throw new TypeError(`Invalid video codec '${pp}'. Must be one of: ${Zp.t.join(", ")}.`);
        this._codec = pp
      }
    }
    const Dp = (pp, op) => {
      if (pp.metadata.hasOnlyKeyPackets && "key" !== op.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class ap extends Op {
      constructor(pp) {
        super(pp)
      }
      add(pp, op) {
        if (!(pp instanceof Tp.b)) throw new TypeError("packet must be an EncodedPacket.");
        if (pp.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== op && (!op || "object" !== typeof op)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), Dp(this._connectedTrack, pp), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, pp, op)
      }
    }
    class Bp extends zp {
      constructor(pp) {
        if (super(), !Zp.b.includes(pp)) throw new TypeError(`Invalid audio codec '${pp}'. Must be one of: ${Zp.b.join(", ")}.`);
        this._codec = pp
      }
    }
    class Ip extends Bp {
      constructor(pp) {
        super(pp)
      }
      add(pp, op) {
        if (!(pp instanceof Tp.b)) throw new TypeError("packet must be an EncodedPacket.");
        if (pp.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== op && (!op || "object" !== typeof op)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, pp, op)
      }
    }
    class lp extends zp {
      constructor(pp) {
        if (super(), !Zp.q.includes(pp)) throw new TypeError(`Invalid subtitle codec '${pp}'. Must be one of: ${Zp.q.join(", ")}.`);
        this._codec = pp
      }
    }
  },
  41941: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp,
      e: () => ap,
      g: () => Tp,
      k: () => Dp,
      o: () => Op,
      r: () => Bp
    });
    var Zp = gp(41933);
    class Tp {
      constructor(pp, op) {
        if (this.data = pp, this.mimeType = op, !(pp instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof op) throw new TypeError("mimeType must be a string.")
      }
    }
    class zp {
      constructor(pp, op, gp, Zp) {
        if (this.data = pp, this.mimeType = op, this.name = gp, this.description = Zp, !(pp instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== op && "string" !== typeof op) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== gp && "string" !== typeof gp) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== Zp && "string" !== typeof Zp) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const Op = pp => {
        if (!pp || "object" !== typeof pp) throw new TypeError("tags must be an object.");
        if (void 0 !== pp.title && "string" !== typeof pp.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== pp.description && "string" !== typeof pp.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== pp.artist && "string" !== typeof pp.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== pp.album && "string" !== typeof pp.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== pp.albumArtist && "string" !== typeof pp.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== pp.trackNumber && (!Number.isInteger(pp.trackNumber) || pp.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== pp.tracksTotal && (!Number.isInteger(pp.tracksTotal) || pp.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== pp.discNumber && (!Number.isInteger(pp.discNumber) || pp.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== pp.discsTotal && (!Number.isInteger(pp.discsTotal) || pp.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== pp.genre && "string" !== typeof pp.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== pp.date && (!(pp.date instanceof Date) || Number.isNaN(pp.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== pp.beatsPerMinute && (!Number.isInteger(pp.beatsPerMinute) || pp.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== pp.lyrics && "string" !== typeof pp.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== pp.images) {
          if (!Array.isArray(pp.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const op of pp.images) {
            if (!op || "object" !== typeof op) throw new TypeError("Each image in tags.images must be an object.");
            if (!(op.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof op.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(op.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== pp.comment && "string" !== typeof pp.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== pp.raw) {
          if (!pp.raw || "object" !== typeof pp.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const op of Object.values(pp.raw))
            if (null !== op && "string" !== typeof op && (!Array.isArray(op) || !op.every((pp => "string" === typeof pp))) && !(op instanceof Uint8Array) && !(op instanceof Tp) && !(op instanceof zp) && !(0, Zp.Pb)(op)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      Dp = pp => void 0 === pp.title && void 0 === pp.description && void 0 === pp.artist && void 0 === pp.album && void 0 === pp.albumArtist && void 0 === pp.trackNumber && void 0 === pp.tracksTotal && void 0 === pp.discNumber && void 0 === pp.discsTotal && void 0 === pp.genre && void 0 === pp.beatsPerMinute && void 0 === pp.date && void 0 === pp.lyrics && (!pp.images || 0 === pp.images.length) && void 0 === pp.comment && (void 0 === pp.raw || 0 === Object.keys(pp.raw).length),
      ap = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      Bp = pp => {
        if (!pp || "object" !== typeof pp) throw new TypeError("disposition must be an object.");
        if (void 0 !== pp.default && "boolean" !== typeof pp.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== pp.primary && "boolean" !== typeof pp.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== pp.forced && "boolean" !== typeof pp.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== pp.original && "boolean" !== typeof pp.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== pp.commentary && "boolean" !== typeof pp.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== pp.hearingImpaired && "boolean" !== typeof pp.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== pp.visuallyImpaired && "boolean" !== typeof pp.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  41933: (pp, op, gp) => {
    function Zp(pp) {
      if (!pp) throw new Error("Assertion failed.")
    }
    gp.d(op, {
      $: () => np,
      B: () => Lo,
      Bb: () => bo,
      C: () => Jo,
      Cb: () => To,
      Cc: () => dp,
      Dc: () => Vp,
      Ec: () => cp,
      Fb: () => Jp,
      G: () => Hp,
      Gc: () => lp,
      Jb: () => rp,
      K: () => Zp,
      Kc: () => Np,
      Lb: () => yo,
      M: () => Gp,
      N: () => Ro,
      Oc: () => Kp,
      Pb: () => Qo,
      Qc: () => jp,
      R: () => Wp,
      Rb: () => ro,
      Rc: () => Po,
      Sb: () => Up,
      U: () => ap,
      Vb: () => Bo,
      Vc: () => Qp,
      W: () => hp,
      Wc: () => Ep,
      Z: () => Ho,
      Zb: () => so,
      Zc: () => xp,
      _: () => Vo,
      ab: () => Cp,
      ac: () => vo,
      ad: () => ko,
      b: () => mp,
      bc: () => ip,
      bd: () => yp,
      cb: () => Oo,
      d: () => Lp,
      dd: () => sp,
      eb: () => Bp,
      fb: () => Pp,
      fc: () => tp,
      fd: () => Yo,
      g: () => Do,
      hb: () => po,
      j: () => xo,
      jc: () => Co,
      jd: () => Rp,
      k: () => Dp,
      l: () => Mp,
      lb: () => Yp,
      ld: () => Sp,
      nc: () => ep,
      nd: () => Fo,
      o: () => zp,
      pb: () => oo,
      pc: () => qp,
      rb: () => So,
      rc: () => Op,
      rd: () => Mo,
      s: () => zo,
      tb: () => Xp,
      td: () => uo,
      uc: () => Ao,
      ud: () => vp,
      w: () => kp,
      wc: () => go,
      xb: () => qo,
      y: () => Ap,
      yb: () => io,
      z: () => fp,
      zc: () => wp
    });
    const Tp = Math.PI / 180,
      zp = 180 / Math.PI,
      Op = pp => {
        const op = (pp % 360 + 360) % 360;
        if (0 === op || 90 === op || 180 === op || 270 === op) return op;
        throw new Error(`Invalid rotation ${pp}.`)
      },
      Dp = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      ap = (pp, op, gp) => {
        const [Zp, Tp, , zp, Op] = pp, Dp = Math.abs(Zp) * op + Math.abs(zp) * gp, ap = Math.abs(Tp) * op + Math.abs(Op) * gp;
        return qp(qp(bp(-op / 2, -gp / 2), pp), bp(Dp / 2, ap / 2))
      },
      Bp = pp => {
        const [op, gp] = pp, Zp = Math.atan2(gp, Ip(pp) ? -op : op);
        return Op(Kp(Zp * zp, 90))
      },
      Ip = pp => {
        const [op, gp, , Zp, Tp] = pp;
        return op * Tp - gp * Zp < 0
      },
      lp = pp => {
        const op = pp * Tp,
          gp = Math.round(Math.cos(op)),
          Zp = Math.round(Math.sin(op));
        return [gp, Zp, 0, -Zp, gp, 0, 0, 0, 1]
      },
      bp = (pp, op) => [1, 0, 0, 0, 1, 0, pp, op, 1],
      jp = (pp, op) => [pp, 0, 0, 0, op, 0, 0, 0, 1],
      qp = (pp, op) => {
        const gp = new Array(9);
        for (let Zp = 0; Zp < 3; Zp++)
          for (let Tp = 0; Tp < 3; Tp++) gp[3 * Zp + Tp] = pp[3 * Zp] * op[Tp] + pp[3 * Zp + 1] * op[3 + Tp] + pp[3 * Zp + 2] * op[6 + Tp];
        return gp
      },
      Cp = (pp, op, gp, Zp) => ({
        rotation: Op(pp + (op ? -gp : gp)),
        flip: op !== Zp
      }),
      ip = pp => pp && pp[pp.length - 1],
      Up = pp => pp >= 0 && pp < 2 ** 32,
      rp = pp => pp >= -(2 ** 31) && pp < 2 ** 31,
      dp = pp => {
        let op = 0;
        for (; 0 === pp.readBits(1) && op < 32;) op++;
        if (op >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << op) - 1 + pp.readBits(op)
      },
      Vp = pp => {
        const op = dp(pp);
        return 0 === (1 & op) ? -(op >> 1) : op + 1 >> 1
      },
      vp = (pp, op, gp, Zp) => {
        for (let Tp = op; Tp < gp; Tp++) {
          const op = Math.floor(Tp / 8);
          let zp = pp[op];
          const Op = 7 - (7 & Tp);
          zp &= ~(1 << Op), zp |= (Zp & 1 << gp - Tp - 1) >> gp - Tp - 1 << Op, pp[op] = zp
        }
      },
      Sp = pp => pp.constructor === Uint8Array ? pp : ArrayBuffer.isView(pp) ? new Uint8Array(pp.buffer, pp.byteOffset, pp.byteLength) : new Uint8Array(pp),
      Rp = pp => pp.constructor === DataView ? pp : ArrayBuffer.isView(pp) ? new DataView(pp.buffer, pp.byteOffset, pp.byteLength) : new DataView(pp),
      Fp = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const op = new Uint8Array(3 * pp.length);
          let gp = 0;
          for (let Zp = 0; Zp < pp.length; Zp++) {
            let Tp = pp.charCodeAt(Zp);
            if (Tp < 128) op[gp++] = Tp;
            else if (Tp < 2048) op[gp++] = 192 | Tp >> 6, op[gp++] = 128 | 63 & Tp;
            else if (Tp < 55296 || Tp > 57343) op[gp++] = 224 | Tp >> 12, op[gp++] = 128 | Tp >> 6 & 63, op[gp++] = 128 | 63 & Tp;
            else {
              const zp = Zp + 1 < pp.length ? pp.charCodeAt(Zp + 1) : 0;
              Tp < 56320 && zp >= 56320 && zp <= 57343 ? (Tp = 65536 + (Tp - 55296 << 10) + (zp - 56320), Zp++, op[gp++] = 240 | Tp >> 18, op[gp++] = 128 | Tp >> 12 & 63, op[gp++] = 128 | Tp >> 6 & 63, op[gp++] = 128 | 63 & Tp) : (op[gp++] = 239, op[gp++] = 191, op[gp++] = 189)
            }
          }
          return op.slice(0, gp)
        }
      },
      Ap = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const op = pp.trim().toLowerCase();
          if ("utf-8" === op || "utf8" === op || "unicode-1-1-utf-8" === op) this.encoding = "utf-8";
          else if ("utf-16le" === op || "utf-16" === op) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== op) throw new RangeError(`The encoding label provided ('${pp}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(pp) {
          const op = pp ? Sp(pp) : new Uint8Array(0),
            gp = [];
          if ("utf-8" === this.encoding) {
            let pp = op.length >= 3 && 239 === op[0] && 187 === op[1] && 191 === op[2] ? 3 : 0;
            for (; pp < op.length;) {
              const Zp = op[pp];
              if (Zp < 128) {
                gp.push(Zp), pp++;
                continue
              }
              let Tp, zp;
              if (Zp >= 194 && Zp < 224) Tp = 1, zp = 31 & Zp;
              else if (Zp >= 224 && Zp < 240) Tp = 2, zp = 15 & Zp;
              else {
                if (!(Zp >= 240 && Zp < 245)) {
                  gp.push(65533), pp++;
                  continue
                }
                Tp = 3, zp = 7 & Zp
              }
              let Op = 224 === Zp ? 160 : 240 === Zp ? 144 : 128,
                Dp = 237 === Zp ? 159 : 244 === Zp ? 143 : 191,
                ap = 1;
              for (; ap <= Tp; ap++) {
                const gp = pp + ap < op.length ? op[pp + ap] : 0;
                if (gp < Op || gp > Dp) break;
                zp = zp << 6 | 63 & gp, Op = 128, Dp = 191
              }
              pp += ap, ap <= Tp ? gp.push(65533) : zp >= 65536 ? (zp -= 65536, gp.push(55296 | zp >> 10, 56320 | 1023 & zp)) : gp.push(zp)
            }
          } else {
            const pp = "utf-16le" === this.encoding,
              Zp = pp ? 255 : 254,
              Tp = pp ? 254 : 255;
            let zp = op.length >= 2 && op[0] === Zp && op[1] === Tp ? 2 : 0;
            for (; zp + 1 < op.length;) {
              const Zp = pp ? op[zp] | op[zp + 1] << 8 : op[zp] << 8 | op[zp + 1];
              if (zp += 2, Zp >= 55296 && Zp <= 56319) {
                const Tp = zp + 1 < op.length ? pp ? op[zp] | op[zp + 1] << 8 : op[zp] << 8 | op[zp + 1] : -1;
                Tp >= 56320 && Tp <= 57343 ? (gp.push(Zp, Tp), zp += 2) : gp.push(65533)
              } else Zp >= 56320 && Zp <= 57343 ? gp.push(65533) : gp.push(Zp)
            }
            zp < op.length && gp.push(65533)
          }
          let Zp = "";
          for (let Tp = 0; Tp < gp.length; Tp += 8192) Zp += String.fromCharCode(...gp.slice(Tp, Tp + 8192));
          return Zp
        }
      },
      yp = new Ap,
      sp = new Fp,
      Jp = pp => {
        for (let op = 0; op < pp.length; op++) {
          if (pp.charCodeAt(op) > 255) return !1
        }
        return !0
      },
      Lp = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      kp = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      Mp = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      np = pp => !pp || null == pp.primaries && null == pp.transfer && null == pp.matrix && null == pp.fullRange,
      Xp = pp => pp instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && pp instanceof SharedArrayBuffer || ArrayBuffer.isView(pp);
    class mp {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let pp;
        const op = new Promise((op => {
            let gp = !1;
            pp = () => {
              gp || (op(), this.pending--, gp = !0)
            }
          })),
          gp = this.currentPromise;
        return this.currentPromise = op, this.pending++, await gp, pp
      }
    }
    const Wp = pp => [...pp].map((pp => pp.toString(16).padStart(2, "0"))).join(""),
      cp = pp => (pp = (pp = (pp = (pp = (pp = pp >> 1 & 1431655765 | (1431655765 & pp) << 1) >> 2 & 858993459 | (858993459 & pp) << 2) >> 4 & 252645135 | (252645135 & pp) << 4) >> 8 & 16711935 | (16711935 & pp) << 8) >> 16 & 65535 | (65535 & pp) << 16) >>> 0,
      Gp = (pp, op, gp) => {
        let Zp = 0,
          Tp = pp.length - 1,
          zp = -1;
        for (; Zp <= Tp;) {
          const Op = Zp + (Tp - Zp + 1) / 2 | 0;
          gp(pp[Op]) <= op ? (zp = Op, Zp = Op + 1) : Tp = Op - 1
        }
        return zp
      },
      wp = () => {
        let pp, op;
        return {
          promise: new Promise(((gp, Zp) => {
            pp = gp, op = Zp
          })),
          resolve: pp,
          reject: op
        }
      },
      Pp = (pp, op) => {
        for (let gp = pp.length - 1; gp >= 0; gp--)
          if (op(pp[gp])) return gp;
        return -1
      },
      Hp = pp => {
        throw new Error(`Unexpected value: ${pp}`)
      },
      Yp = (pp, op, gp) => {
        const Zp = pp.getUint8(op),
          Tp = pp.getUint8(op + 1),
          zp = pp.getUint8(op + 2);
        return gp ? Zp | Tp << 8 | zp << 16 : Zp << 16 | Tp << 8 | zp
      },
      xp = (pp, op, gp, Zp) => {
        gp >>>= 0, gp &= 16777215, Zp ? (pp.setUint8(op, 255 & gp), pp.setUint8(op + 1, gp >>> 8 & 255), pp.setUint8(op + 2, gp >>> 16 & 255)) : (pp.setUint8(op, gp >>> 16 & 255), pp.setUint8(op + 1, gp >>> 8 & 255), pp.setUint8(op + 2, 255 & gp))
      },
      Qp = (pp, op, gp, Zp) => {
        (gp = hp(gp, -8388608, 8388607)) < 0 && (gp = gp + 16777216 & 16777215), xp(pp, op, gp, Zp)
      },
      Ep = (pp, op, gp, Zp) => {
        Zp ? (pp.setUint32(op + 0, gp, !0), pp.setInt32(op + 4, Math.floor(gp / 2 ** 32), !0)) : (pp.setInt32(op + 0, Math.floor(gp / 2 ** 32), !0), pp.setUint32(op + 4, gp, !0))
      },
      hp = (pp, op, gp) => Math.max(op, Math.min(gp, pp)),
      tp = (pp, op, gp) => pp + (op - pp) * gp,
      ep = (pp, op) => pp - Math.floor(pp / op) * op,
      fp = "und",
      Kp = (pp, op) => Math.round(pp / op) * op,
      Np = (pp, op) => Math.round(pp * op) / op,
      po = (pp, op) => Math.floor(pp * op) / op,
      oo = pp => {
        let op = 0;
        for (; pp;) op++, pp >>= 1;
        return op
      },
      go = pp => {
        let op = 0;
        for (; 0 !== pp;) pp &= pp - 1, op++;
        return op
      },
      Zo = /^[a-z]{3}$/,
      To = pp => Zo.test(pp),
      zo = 1e6 * (1 + Number.EPSILON),
      Oo = (pp, op) => {
        const gp = pp < 0 ? -1 : 1;
        let Zp = 0,
          Tp = 1,
          zp = 1,
          Op = 0,
          Dp = pp = Math.abs(pp);
        for (;;) {
          const pp = Math.floor(Dp),
            ap = pp * zp + Zp,
            Bp = pp * Op + Tp;
          if (Bp > op) return {
            num: gp * zp,
            den: Op
          };
          if (Zp = zp, Tp = Op, zp = ap, Op = Bp, Dp = 1 / (Dp - pp), !isFinite(Dp)) break
        }
        return {
          num: gp * zp,
          den: Op
        }
      };
    class Do {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(pp) {
        return this.currentPromise = this.currentPromise.then(pp)
      }
    }
    let ao = null;
    const Bo = () => null !== ao ? ao : ao = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let Io = null;
    const bo = () => null !== Io ? Io : Io = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let jo = null;
    const qo = () => null !== jo ? jo : jo = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const Co = pp => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${pp} is not available in this environment.` : `${pp} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      io = pp => pp instanceof DOMException && "QuotaExceededError" === pp.name && /reclaimed/i.test(pp.message),
      Uo = (async () => {})().constructor,
      ro = pp => pp instanceof Uo || pp instanceof Promise || "function" === typeof pp?.then,
      Vo = (pp, op) => -1 !== pp ? pp : op,
      vo = function*(pp) {
        for (const op in pp) {
          const gp = pp[op];
          void 0 !== gp && (yield {
            key: op,
            value: gp
          })
        }
      },
      So = pp => {
        switch (pp.toLowerCase()) {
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
      Ro = pp => {
        let op = "";
        for (let gp = 0; gp < pp.length; gp++) op += String.fromCharCode(pp[gp]);
        return btoa(op)
      },
      Fo = (pp, op) => {
        if (pp.length !== op.length) return !1;
        for (let gp = 0; gp < pp.length; gp++)
          if (pp[gp] !== op[gp]) return !1;
        return !0
      },
      Ao = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      yo = pp => "number" === typeof pp && !Number.isNaN(pp),
      so = (pp, op) => {
        if (op.includes("://")) return op;
        if (pp.includes("://")) {
          const op = pp.indexOf("?"); - 1 !== op && (pp = pp.slice(0, op))
        }
        let gp;
        if (op.startsWith("/")) {
          const Zp = pp.indexOf("://");
          if (-1 === Zp) gp = op;
          else {
            const Tp = pp.indexOf("/", Zp + 3);
            gp = -1 === Tp ? pp + op : pp.slice(0, Tp) + op
          }
        } else {
          const Zp = pp.lastIndexOf("/");
          gp = -1 === Zp ? op : pp.slice(0, Zp + 1) + op
        }
        let Zp = "";
        const Tp = gp.indexOf("://");
        if (-1 !== Tp) {
          const pp = gp.indexOf("/", Tp + 3); - 1 !== pp && (Zp = gp.slice(0, pp), gp = gp.slice(pp))
        }
        const zp = gp.split("/"),
          Op = [];
        for (const Dp of zp) ".." === Dp ? Op.pop() : "." !== Dp && Op.push(Dp);
        return Zp + Op.join("/")
      },
      Jo = (pp, op) => {
        let gp = -1,
          Zp = 1 / 0;
        for (let Tp = 0; Tp < pp.length; Tp++) {
          const zp = op(pp[Tp]);
          zp < Zp && (Zp = zp, gp = Tp)
        }
        return gp
      },
      Lo = (pp, op) => {
        let gp = -1,
          Zp = -1 / 0;
        for (let Tp = 0; Tp < pp.length; Tp++) {
          const zp = op(pp[Tp]);
          zp > Zp && (Zp = zp, gp = Tp)
        }
        return gp
      },
      ko = pp => {
        Zp(Number.isInteger(pp.num)), Zp(Number.isInteger(pp.den)), Zp(0 !== pp.den);
        let op = Math.abs(pp.num),
          gp = Math.abs(pp.den);
        for (; 0 !== gp;) {
          const pp = op % gp;
          op = gp, gp = pp
        }
        const Tp = op || 1;
        return {
          num: pp.num / Tp,
          den: pp.den / Tp
        }
      },
      Mo = (pp, op) => {
        if ("object" !== typeof pp || !pp) throw new TypeError(`${op} must be an object.`);
        if (!Number.isInteger(pp.left) || pp.left < 0) throw new TypeError(`${op}.left must be a non-negative integer.`);
        if (!Number.isInteger(pp.top) || pp.top < 0) throw new TypeError(`${op}.top must be a non-negative integer.`);
        if (!Number.isInteger(pp.width) || pp.width < 0) throw new TypeError(`${op}.width must be a non-negative integer.`);
        if (!Number.isInteger(pp.height) || pp.height < 0) throw new TypeError(`${op}.height must be a non-negative integer.`)
      };
    let no, Xo = 1;
    const mo = new Map,
      Wo = new Map,
      co = () => "undefined" === typeof window,
      Go = () => {
        const pp = new Map,
          op = new Map;
        self.onmessage = gp => {
          const Zp = gp.data;
          switch (Zp.type) {
            case "set-timeout": {
              const op = setTimeout((() => {
                pp.delete(Zp.timerId), self.postMessage({
                  type: "fire",
                  timerId: Zp.timerId
                })
              }), Zp.delay);
              pp.set(Zp.timerId, op)
            }
            break;
            case "set-interval": {
              const pp = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: Zp.timerId
                })
              }), Zp.delay);
              op.set(Zp.timerId, pp)
            }
            break;
            case "clear-timeout": {
              const op = pp.get(Zp.timerId);
              void 0 !== op && (clearTimeout(op), pp.delete(Zp.timerId))
            }
            break;
            case "clear-interval": {
              const pp = op.get(Zp.timerId);
              void 0 !== pp && (clearInterval(pp), op.delete(Zp.timerId))
            }
          }
        }
      },
      wo = () => {
        if (no) return no;
        const pp = `(${Go.toString()})();`,
          op = URL.createObjectURL(new Blob([pp], {
            type: "text/javascript"
          }));
        return no = new Worker(op), URL.revokeObjectURL(op), no.onmessage = pp => {
          const op = pp.data,
            gp = mo.get(op.timerId);
          if (gp) return mo.delete(op.timerId), void gp();
          const Zp = Wo.get(op.timerId);
          Zp && Zp()
        }, no
      },
      Po = (pp, op) => {
        if (co()) return {
          id: setInterval(pp, op)
        };
        const gp = Xo++;
        return Wo.set(gp, (() => {
          pp()
        })), wo().postMessage({
          type: "set-interval",
          timerId: gp,
          delay: op
        }), {
          id: gp
        }
      },
      Ho = pp => {
        co() ? clearInterval(pp.id) : (Zp("number" === typeof pp.id), Wo.delete(pp.id), wo().postMessage({
          type: "clear-interval",
          timerId: pp.id
        }))
      },
      uo = pp => new Promise((op => setTimeout(op, pp))),
      Yo = pp => Array.isArray(pp) ? pp : [pp];
    class xo {
      constructor() {
        this._listeners = new Map
      }
      on(pp, op, gp) {
        this._listeners.has(pp) || this._listeners.set(pp, new Set);
        const Zp = {
          Il: op,
          once: gp?.once ?? !1
        };
        return this._listeners.get(pp).add(Zp), () => {
          this._listeners.get(pp)?.delete(Zp)
        }
      }
      _emit() {
        for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
        const [Zp, Tp] = op, zp = this._listeners.get(Zp);
        if (zp)
          for (const Dp of zp) {
            try {
              Dp.Il(Tp)
            } catch (Op) {
              console.error(Op)
            }
            Dp.once && zp.delete(Dp)
          }
      }
    }
    const Qo = pp => null !== pp && "object" === typeof pp && Object.getPrototypeOf(pp) === Object.prototype && Object.values(pp).every((pp => "string" === typeof pp))
  },
  41947: (pp, op, gp) => {
    gp.d(op, {
      e: () => wg,
      f: () => Pg,
      j: () => Gg,
      n: () => Wg,
      q: () => ug
    });
    var Zp = gp(41952),
      Tp = gp(41967);
    var zp;
    ! function(pp) {
      pp[pp.FrameCount = 1] = "FrameCount", pp[pp.FileSize = 2] = "FileSize", pp[pp.Toc = 4] = "Toc"
    }(zp || (zp = {}));
    var Op = gp(41985),
      Dp = gp(41933);
    class ap {
      constructor(pp, op, gp, Zp, Tp) {
        this.bytes = pp, this.view = op, this.offset = gp, this.start = Zp, this.end = Tp, this.bufferPos = Zp - gp
      }
      static tempFromBytes(pp) {
        return new ap(pp, (0, Dp.jd)(pp), 0, 0, pp.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(pp) {
        this.bufferPos = pp - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(pp) {
        this.bufferPos += pp
      }
      slice(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - pp;
        if (pp < this.start || pp + op > this.end) throw new RangeError("Slicing outside of original slice.");
        return new ap(this.bytes, this.view, this.offset, pp, pp + op)
      }
    }
    const Bp = (pp, op) => {
        if (pp.filePos < pp.start || pp.filePos + op > pp.end) throw new RangeError(`Tried reading [${pp.filePos}, ${pp.filePos+op}), but slice is [${pp.start}, ${pp.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      Ip = (pp, op) => {
        Bp(pp, op);
        const gp = pp.bytes.subarray(pp.bufferPos, pp.bufferPos + op);
        return pp.bufferPos += op, gp
      };
    var lp, bp;
    ! function(pp) {
      pp[pp.Unsynchronisation = 128] = "Unsynchronisation", pp[pp.ExtendedHeader = 64] = "ExtendedHeader", pp[pp.ExperimentalIndicator = 32] = "ExperimentalIndicator", pp[pp.Footer = 16] = "Footer"
    }(lp || (lp = {})),
    function(pp) {
      pp[pp.ISO_8859_1 = 0] = "ISO_8859_1", pp[pp.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", pp[pp.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", pp[pp.UTF_8 = 3] = "UTF_8"
    }(bp || (bp = {}));
    var jp = gp(41941);
    class qp {
      constructor(pp) {
        this.mutex = new Dp.b, this.trackTimestampInfo = new WeakMap, this.output = pp
      }
      onTrackClose(pp) {}
      validateTimestamp(pp, op, gp) {
        let Zp = this.trackTimestampInfo.get(pp);
        if (Zp) {
          if (gp && (Zp.maxTimestampBeforeLastKeyPacket = Zp.maxTimestamp), null !== Zp.maxTimestampBeforeLastKeyPacket && op < Zp.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${op}s, but largest timestamp is ${Zp.maxTimestampBeforeLastKeyPacket}s.`);
          Zp.maxTimestamp = Math.max(Zp.maxTimestamp, op)
        } else {
          if (!gp) throw new Error("First packet must be a key packet.");
          Zp = {
            maxTimestamp: op,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(pp, Zp)
        }
      }
    }
    var Cp = gp(41976),
      ip = gp(41960);
    var Up = gp(42e3),
      rp = gp(41992);
    class dp {
      constructor(pp) {
        this.writer = pp, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(pp) {
        this.helperView.setUint32(0, pp, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(pp) {
        this.helperView.setUint32(0, Math.floor(pp / 2 ** 32), !1), this.helperView.setUint32(4, pp, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(pp) {
        for (let op = 0; op < pp.length; op++) this.helperView.setUint8(op % 8, pp.charCodeAt(op)), op % 8 === 7 && this.writer.write(this.helper);
        pp.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, pp.length % 8))
      }
      writeBox(pp) {
        if (this.offsets.set(pp, this.writer.getPos()), pp.contents && !pp.children) this.writeBoxHeader(pp, pp.size ?? pp.contents.byteLength + 8), this.writer.write(pp.contents);
        else {
          const op = this.writer.getPos();
          if (this.writeBoxHeader(pp, 0), pp.contents && this.writer.write(pp.contents), pp.children)
            for (const Tp of pp.children) Tp && this.writeBox(Tp);
          const gp = this.writer.getPos(),
            Zp = pp.size ?? gp - op;
          this.writer.seek(op), this.writeBoxHeader(pp, Zp), this.writer.seek(gp)
        }
      }
      writeBoxHeader(pp, op) {
        this.writeU32(pp.largeSize ? 1 : op), this.writeAscii(pp.type), pp.largeSize && this.writeU64(op)
      }
      measureBoxHeader(pp) {
        return 8 + (pp.largeSize ? 8 : 0)
      }
      patchBox(pp) {
        const op = this.offsets.get(pp);
        (0, Dp.K)(void 0 !== op);
        const gp = this.writer.getPos();
        this.writer.seek(op), this.writeBox(pp), this.writer.seek(gp)
      }
      measureBox(pp) {
        if (pp.contents && !pp.children) {
          return this.measureBoxHeader(pp) + pp.contents.byteLength
        } {
          let op = this.measureBoxHeader(pp);
          if (pp.contents && (op += pp.contents.byteLength), pp.children)
            for (const gp of pp.children) gp && (op += this.measureBox(gp));
          return op
        }
      }
    }
    const Vp = new Uint8Array(8),
      vp = new DataView(Vp.buffer),
      Sp = pp => [(pp % 256 + 256) % 256],
      Rp = pp => (vp.setUint16(0, pp, !1), [Vp[0], Vp[1]]),
      Fp = pp => (vp.setInt16(0, pp, !1), [Vp[0], Vp[1]]),
      Ap = pp => (vp.setUint32(0, pp, !1), [Vp[1], Vp[2], Vp[3]]),
      yp = pp => (vp.setUint32(0, pp, !1), [Vp[0], Vp[1], Vp[2], Vp[3]]),
      sp = pp => (vp.setInt32(0, pp, !1), [Vp[0], Vp[1], Vp[2], Vp[3]]),
      Jp = pp => (vp.setUint32(0, Math.floor(pp / 2 ** 32), !1), vp.setUint32(4, pp, !1), [Vp[0], Vp[1], Vp[2], Vp[3], Vp[4], Vp[5], Vp[6], Vp[7]]),
      Lp = pp => (vp.setInt32(0, Math.floor(pp / 2 ** 32), !1), vp.setUint32(4, pp, !1), [Vp[0], Vp[1], Vp[2], Vp[3], Vp[4], Vp[5], Vp[6], Vp[7]]),
      kp = pp => (vp.setInt16(0, 256 * pp, !1), [Vp[0], Vp[1]]),
      Mp = pp => (vp.setInt32(0, 65536 * pp, !1), [Vp[0], Vp[1], Vp[2], Vp[3]]),
      np = pp => (vp.setInt32(0, 2 ** 30 * pp, !1), [Vp[0], Vp[1], Vp[2], Vp[3]]),
      Xp = (pp, op) => {
        const gp = [];
        let Zp = pp;
        do {
          let pp = 127 & Zp;
          Zp >>= 7, gp.length > 0 && (pp |= 128), gp.push(pp), void 0 !== op && op--
        } while (Zp > 0 || op);
        return gp.reverse()
      },
      mp = function(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const gp = Array(pp.length).fill(null).map(((op, gp) => pp.charCodeAt(gp)));
        return op && gp.push(0), gp
      },
      Wp = pp => [Mp(pp[0]), Mp(pp[1]), np(pp[2]), Mp(pp[3]), Mp(pp[4]), np(pp[5]), Mp(pp[6]), Mp(pp[7]), np(pp[8])],
      cp = (pp, op, gp) => ({
        type: pp,
        contents: op && new Uint8Array(op.flat(10)),
        children: gp
      }),
      Gp = (pp, op, gp, Zp, Tp) => cp(pp, [Sp(op), Ap(gp), Zp ?? []], Tp),
      wp = () => cp("styp", [mp("iso5"), yp(0), mp("iso5"), mp("iso6"), mp("mp41"), mp("cmfc"), mp("dash")]),
      Pp = (pp, op) => {
        const gp = Math.max(0, pp.minWrittenTimestamp);
        let Zp = Math.max(0, pp.maxWrittenEndTimestamp - gp);
        return Number.isFinite(Zp) || (Zp = 0), Gp("sidx", 1, 0, [yp(1), yp(jg), Jp(Cg(gp, jg)), Jp(0), Rp(0), Rp(1), yp(2147483647 & op), yp(Cg(Zp, jg)), yp(0)])
      },
      Hp = pp => ({
        type: "mdat",
        largeSize: pp
      }),
      Yp = pp => cp("moov", void 0, [xp(pp.creationTime, pp.trackDatas), ...pp.trackDatas.map((op => Qp(op, pp.creationTime))), pp.isFragmented ? Xo(pp.trackDatas) : null, to(pp)]),
      xp = (pp, op) => {
        const gp = Math.max(0, ...op.map((pp => Math.max(0, Cg(ig(pp), jg) + Cg(pp.startTimestampOffset ?? 0, jg))))),
          Zp = Math.max(0, ...op.map((pp => pp.track.id))) + 1,
          Tp = !(0, Dp.Sb)(pp) || !(0, Dp.Sb)(gp),
          zp = Tp ? Jp : yp;
        return Gp("mvhd", +Tp, 0, [zp(pp), zp(pp), yp(jg), zp(gp), Mp(1), kp(1), Array(10).fill(0), Wp(Dp.k), Array(24).fill(0), yp(Zp)])
      },
      Qp = (pp, op) => {
        const gp = qg(pp),
          Zp = null !== pp.startTimestampOffset && 0 !== pp.startTimestampOffset;
        return cp("trak", void 0, [Ep(pp, op), Zp ? hp(pp) : null, tp(pp, op), void 0 !== gp.name ? cp("udta", void 0, [cp("name", [...Dp.dd.encode(gp.name)])]) : null])
      },
      Ep = (pp, op) => {
        const gp = Math.max(0, Cg(ig(pp), jg) + Cg(pp.startTimestampOffset ?? 0, jg)),
          Zp = !(0, Dp.Sb)(op) || !(0, Dp.Sb)(gp),
          Tp = Zp ? Jp : yp;
        let zp;
        if ("video" === pp.type && pp.track.metadata.transformationMatrix) zp = pp.track.metadata.transformationMatrix;
        else if ("video" === pp.type) {
          const {
            rotation: op,
            flip: gp
          } = pp.track.metadata, Zp = (0, Dp.pc)((0, Dp.Gc)(op ?? 0), (0, Dp.Qc)(gp ? -1 : 1, 1));
          zp = (0, Dp.U)(Zp, pp.info.width, pp.info.height)
        } else zp = Dp.k;
        let Op = 2;
        !1 !== pp.track.metadata.disposition?.default && (Op |= 1);
        const ap = "video" === pp.type ? 0 : "audio" === pp.type ? 1 : "subtitle" === pp.type ? 2 : (0, Dp.G)(pp);
        return Gp("tkhd", +Zp, Op, [Tp(op), Tp(op), yp(pp.track.id), yp(0), Tp(gp), Array(8).fill(0), Rp(0), Rp(ap), kp("audio" === pp.type ? 1 : 0), Rp(0), Wp(zp), Mp("video" === pp.type ? pp.info.width : 0), Mp("video" === pp.type ? pp.info.height : 0)])
      },
      hp = pp => {
        const op = pp.startTimestampOffset;
        if ((0, Dp.K)(null !== op), op > 0) {
          const gp = Cg(op, jg),
            Zp = Cg(ig(pp), jg),
            Tp = !(0, Dp.Sb)(gp) || !(0, Dp.Sb)(Zp),
            zp = Tp ? Jp : yp,
            Op = Tp ? Lp : sp;
          return cp("edts", void 0, [Gp("elst", Tp ? 1 : 0, 0, [yp(2), zp(gp), Op(-1), Mp(1), zp(Zp), Op(0), Mp(1)])])
        } {
          const gp = Cg(-op, pp.timescale),
            Zp = Math.max(0, Cg(ig(pp), jg) + Cg(op, jg)),
            Tp = !(0, Dp.Jb)(gp) || !(0, Dp.Sb)(Zp),
            zp = Tp ? Jp : yp,
            Op = Tp ? Lp : sp;
          return cp("edts", void 0, [Gp("elst", Tp ? 1 : 0, 0, [yp(1), zp(Zp), Op(gp), Mp(1)])])
        }
      },
      tp = (pp, op) => cp("mdia", void 0, [ep(pp, op), Np(!0, fp[pp.type], Kp[pp.type]), po(pp)]),
      ep = (pp, op) => {
        const gp = Cg(ig(pp), pp.timescale),
          Zp = !(0, Dp.Sb)(op) || !(0, Dp.Sb)(gp),
          Tp = Zp ? Jp : yp;
        return Gp("mdhd", +Zp, 0, [Tp(op), Tp(op), yp(pp.timescale), Tp(gp), Rp(Bg(pp.track.metadata.languageCode ?? Dp.z)), Rp(0)])
      },
      fp = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      Kp = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      Np = function(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return Gp("hdlr", 0, 0, [pp ? mp("mhlr") : yp(0), mp(op), mp(Zp), yp(0), yp(0), mp(gp, !0)])
      },
      po = pp => cp("minf", void 0, [oo[pp.type](), go(), zo(pp)]),
      oo = {
        video: () => Gp("vmhd", 0, 1, [Rp(0), Rp(0), Rp(0), Rp(0)]),
        audio: () => Gp("smhd", 0, 0, [Rp(0), Rp(0)]),
        subtitle: () => Gp("nmhd", 0, 0)
      },
      go = () => cp("dinf", void 0, [Zo()]),
      Zo = () => Gp("dref", 0, 0, [yp(1)], [To()]),
      To = () => Gp("url ", 0, 1),
      zo = pp => {
        const op = pp.compositionTimeOffsetTable.length > 1 || pp.compositionTimeOffsetTable.some((pp => 0 !== pp.sampleCompositionTimeOffset));
        return cp("stbl", void 0, [Oo(pp), yo(pp), op ? Mo(pp) : null, op ? no(pp) : null, Jo(pp), Lo(pp), ko(pp), so(pp)])
      },
      Oo = pp => {
        let op;
        if ("video" === pp.type) op = Do(Zg(pp.track.source._codec, pp.info.decoderConfig.codec), pp);
        else if ("audio" === pp.type) {
          const gp = zg(pp.track.source._codec, pp.info.decoderConfig.codec, pp.muxer.isQuickTime);
          (0, Dp.K)(gp), op = jo(gp, pp)
        } else "subtitle" === pp.type && (op = Ao(Dg[pp.track.source._codec], pp));
        return (0, Dp.K)(op), Gp("stsd", 0, 0, [yp(1)], [op])
      },
      Do = (pp, op) => cp(pp, [Array(6).fill(0), Rp(1), Rp(0), Rp(0), Array(12).fill(0), Rp(op.info.width), Rp(op.info.height), yp(4718592), yp(4718592), yp(0), Rp(1), Sp(rp.e.length), mp(rp.e), Array(31 - rp.e.length).fill(0), Rp(op.info.hasAlphaChannel ? 32 : 24), Fp(65535)], [Tg[op.track.source._codec]?.(op) ?? null, Bo(op), (0, Dp.$)(op.info.decoderConfig.colorSpace) ? null : Io(op), ao(op)]),
      ao = pp => 0 === pp.avgBitrate && 0 === pp.maxBitrate ? null : cp("btrt", [yp(0), yp(pp.maxBitrate), yp(pp.avgBitrate)]),
      Bo = pp => pp.info.pixelAspectRatio.num === pp.info.pixelAspectRatio.den ? null : cp("pasp", [yp(pp.info.pixelAspectRatio.num), yp(pp.info.pixelAspectRatio.den)]),
      Io = pp => {
        const op = pp.info.decoderConfig.colorSpace;
        return cp("colr", [mp(pp.muxer.isQuickTime ? "nclc" : "nclx"), Rp(null != op?.primaries ? Dp.d[op.primaries] : 2), Rp(null != op?.transfer ? Dp.w[op.transfer] : 2), Rp(null != op?.matrix ? Dp.l[op.matrix] : 2), pp.muxer.isQuickTime ? [] : Sp((op?.fullRange ? 1 : 0) << 7)])
      },
      bo = pp => {
        if (!pp.info.decoderConfig) return null;
        const op = pp.info.decoderConfig,
          gp = op.codec.split("."),
          Zp = Number(gp[1]),
          Tp = Number(gp[2]),
          zp = (Number(gp[3]) << 4) + ((gp[4] ? Number(gp[4]) : 1) << 1) + (gp[8] ? Number(gp[8]) : Number(op.colorSpace?.fullRange ?? 0)),
          Op = gp[5] ? Number(gp[5]) : op.colorSpace?.primaries ? Dp.d[op.colorSpace.primaries] : 1,
          ap = gp[6] ? Number(gp[6]) : op.colorSpace?.transfer ? Dp.w[op.colorSpace.transfer] : 1,
          Bp = gp[7] ? Number(gp[7]) : op.colorSpace?.matrix ? Dp.l[op.colorSpace.matrix] : 1;
        return Gp("vpcC", 1, 0, [Sp(Zp), Sp(Tp), Sp(zp), Sp(Op), Sp(ap), Sp(Bp), Rp(0)])
      },
      jo = (pp, op) => {
        let gp, Zp = 0,
          zp = 16;
        const Op = Tp.m.includes(op.track.source._codec);
        if (Op) {
          const pp = op.track.source._codec,
            {
              sampleSize: gp
            } = (0, Tp.S)(pp);
          zp = 8 * gp, zp > 16 && (Zp = 1)
        }
        if (op.muxer.isQuickTime && (Zp = 1), 0 === Zp) gp = [Array(6).fill(0), Rp(1), Rp(Zp), Rp(0), yp(0), Rp(op.info.numberOfChannels), Rp(zp), Rp(0), Rp(0), Rp(op.info.sampleRate < 65536 ? op.info.sampleRate : 0), Rp(0)];
        else {
          const pp = Op ? 0 : -2;
          gp = [Array(6).fill(0), Rp(1), Rp(Zp), Rp(0), yp(0), Rp(op.info.numberOfChannels), Rp(Math.min(zp, 16)), Fp(pp), Rp(0), Rp(op.info.sampleRate < 65536 ? op.info.sampleRate : 0), Rp(0), Op ? [yp(1), yp(zp / 8), yp(op.info.numberOfChannels * zp / 8)] : [yp(0), yp(0), yp(0)], yp(2)]
        }
        return cp(pp, gp, [Og(op.track.source._codec, op.muxer.isQuickTime)?.(op) ?? null, ao(op)])
      },
      qo = pp => {
        let op;
        switch (pp.track.source._codec) {
          case "aac":
            op = 64;
            break;
          case "mp3":
            op = 107;
            break;
          case "vorbis":
            op = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${pp.track.source._codec}`)
        }
        let gp = [...Sp(op), ...Sp(21), ...Ap(0), ...yp(pp.maxBitrate), ...yp(pp.avgBitrate)];
        if (pp.info.decoderConfig.description) {
          const op = (0, Dp.ld)(pp.info.decoderConfig.description);
          gp = [...gp, ...Sp(5), ...Xp(op.byteLength), ...op]
        }
        return gp = [...Rp(1), ...Sp(0), ...Sp(4), ...Xp(gp.length), ...gp, ...Sp(6), ...Sp(1), ...Sp(2)], gp = [...Sp(3), ...Xp(gp.length), ...gp], Gp("esds", 0, 0, gp)
      },
      Co = pp => cp("wave", void 0, [io(pp), Uo(pp), cp("\0\0\0\0")]),
      io = pp => cp("frma", [mp(zg(pp.track.source._codec, pp.info.decoderConfig.codec, pp.muxer.isQuickTime))]),
      Uo = pp => {
        const {
          littleEndian: op
        } = (0, Tp.S)(pp.track.source._codec);
        return cp("enda", [Rp(+op)])
      },
      ro = pp => {
        let op = pp.info.numberOfChannels,
          gp = 3840,
          Zp = pp.info.sampleRate,
          Tp = 0,
          zp = 0,
          Op = new Uint8Array(0);
        const ap = pp.info.decoderConfig?.description;
        if (ap) {
          (0, Dp.K)(ap.byteLength >= 18);
          const pp = (0, Dp.ld)(ap),
            Bp = (0, Cp.ub)(pp);
          op = Bp.outputChannelCount, gp = Bp.preSkip, Zp = Bp.inputSampleRate, Tp = Bp.outputGain, zp = Bp.channelMappingFamily, Bp.channelMappingTable && (Op = Bp.channelMappingTable)
        }
        return cp("dOps", [Sp(0), Sp(op), Rp(gp), yp(Zp), Fp(Tp), Sp(zp), ...Op])
      },
      Vo = pp => {
        const op = pp.info.decoderConfig?.description;
        (0, Dp.K)(op);
        const gp = (0, Dp.ld)(op);
        return Gp("dfLa", 0, 0, [...gp.subarray(4)])
      },
      vo = pp => {
        const {
          littleEndian: op,
          sampleSize: gp
        } = (0, Tp.S)(pp.track.source._codec);
        return Gp("pcmC", 0, 0, [Sp(+op), Sp(8 * gp)])
      },
      So = pp => {
        (0, Dp.K)(pp.info.primingPacket);
        const op = (0, Cp.ib)(pp.info.primingPacket.data);
        if (!op) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const gp = new Uint8Array(3),
          Zp = new ip.b(gp);
        return Zp.writeBits(2, op.fscod), Zp.writeBits(5, op.bsid), Zp.writeBits(3, op.bsmod), Zp.writeBits(3, op.acmod), Zp.writeBits(1, op.lfeon), Zp.writeBits(5, op.bitRateCode), Zp.writeBits(5, 0), cp("dac3", [...gp])
      },
      Ro = pp => {
        (0, Dp.K)(pp.info.primingPacket);
        const op = (0, Cp.mb)(pp.info.primingPacket.data);
        if (!op) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let gp = 16;
        for (const Op of op.substreams) gp += 23, Op.numDepSub > 0 ? gp += 9 : gp += 1;
        const Zp = Math.ceil(gp / 8),
          Tp = new Uint8Array(Zp),
          zp = new ip.b(Tp);
        zp.writeBits(13, op.dataRate), zp.writeBits(3, op.substreams.length - 1);
        for (const Op of op.substreams) zp.writeBits(2, Op.fscod), zp.writeBits(5, Op.bsid), zp.writeBits(1, 0), zp.writeBits(1, 0), zp.writeBits(3, Op.bsmod), zp.writeBits(3, Op.acmod), zp.writeBits(1, Op.lfeon), zp.writeBits(3, 0), zp.writeBits(4, Op.numDepSub), Op.numDepSub > 0 ? zp.writeBits(9, Op.chanLoc) : zp.writeBits(1, 0);
        return cp("dec3", [...Tp])
      },
      Fo = pp => {
        (0, Dp.K)(pp.info.primingPacket);
        const op = (0, Cp.kb)(pp.info.primingPacket.data);
        if (!op) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return cp("ddts", [...(0, Cp.s)(op)])
      },
      Ao = (pp, op) => cp(pp, [Array(6).fill(0), Rp(1)], [ag[op.track.source._codec](op), ao(op)]),
      yo = pp => Gp("stts", 0, 0, [yp(pp.timeToSampleTable.length), pp.timeToSampleTable.map((pp => [yp(pp.sampleCount), yp(pp.sampleDelta)]))]),
      so = pp => {
        if (pp.samples.every((pp => "key" === pp.type))) return null;
        const op = [...pp.samples.entries()].filter((pp => {
          let [, op] = pp;
          return "key" === op.type
        }));
        return Gp("stss", 0, 0, [yp(op.length), op.map((pp => {
          let [op] = pp;
          return yp(op + 1)
        }))])
      },
      Jo = pp => Gp("stsc", 0, 0, [yp(pp.compactlyCodedChunkTable.length), pp.compactlyCodedChunkTable.map((pp => [yp(pp.firstChunk), yp(pp.samplesPerChunk), yp(1)]))]),
      Lo = pp => {
        if ("audio" === pp.type && pp.info.requiresPcmTransformation) {
          const {
            sampleSize: op
          } = (0, Tp.S)(pp.track.source._codec);
          return Gp("stsz", 0, 0, [yp(op * pp.info.numberOfChannels), yp(pp.samples.reduce(((op, gp) => op + Cg(gp.duration, pp.timescale)), 0))])
        }
        return Gp("stsz", 0, 0, [yp(0), yp(pp.samples.length), pp.samples.map((pp => yp(pp.size)))])
      },
      ko = pp => pp.finalizedChunks.length > 0 && (0, Dp.bc)(pp.finalizedChunks).offset >= 2 ** 32 ? Gp("co64", 0, 0, [yp(pp.finalizedChunks.length), pp.finalizedChunks.map((pp => Jp(pp.offset)))]) : Gp("stco", 0, 0, [yp(pp.finalizedChunks.length), pp.finalizedChunks.map((pp => yp(pp.offset)))]),
      Mo = pp => Gp("ctts", 1, 0, [yp(pp.compositionTimeOffsetTable.length), pp.compositionTimeOffsetTable.map((pp => [yp(pp.sampleCount), sp(pp.sampleCompositionTimeOffset)]))]),
      no = pp => {
        let op = 1 / 0,
          gp = -1 / 0,
          Zp = 1 / 0,
          Tp = -1 / 0;
        (0, Dp.K)(pp.compositionTimeOffsetTable.length > 0), (0, Dp.K)(pp.samples.length > 0);
        for (let Op = 0; Op < pp.compositionTimeOffsetTable.length; Op++) {
          const Zp = pp.compositionTimeOffsetTable[Op];
          op = Math.min(op, Zp.sampleCompositionTimeOffset), gp = Math.max(gp, Zp.sampleCompositionTimeOffset)
        }
        for (let Op = 0; Op < pp.samples.length; Op++) {
          const op = pp.samples[Op];
          Zp = Math.min(Zp, Cg(op.timestamp, pp.timescale)), Tp = Math.max(Tp, Cg(op.timestamp + op.duration, pp.timescale))
        }
        const zp = Math.max(-op, 0);
        return Tp >= 2 ** 31 ? null : Gp("cslg", 0, 0, [sp(zp), sp(op), sp(gp), sp(Zp), sp(Tp)])
      },
      Xo = pp => cp("mvex", void 0, pp.map(mo)),
      mo = pp => Gp("trex", 0, 0, [yp(pp.track.id), yp(1), yp(0), yp(0), yp(0)]),
      Wo = (pp, op) => cp("moof", void 0, [co(pp), ...op.map(wo)]),
      co = pp => Gp("mfhd", 0, 0, [yp(pp)]),
      Go = pp => {
        let op = 0,
          gp = 0;
        const Zp = "delta" === pp.type;
        return gp |= +Zp, op |= Zp ? 1 : 2, op << 24 | gp << 16
      },
      wo = pp => cp("traf", void 0, [Po(pp), Ho(pp), uo(pp)]),
      Po = pp => {
        (0, Dp.K)(pp.currentChunk);
        let op = 0;
        op |= 8, op |= 16, op |= 32, op |= 131072;
        const gp = pp.currentChunk.samples[1] ?? pp.currentChunk.samples[0],
          Zp = {
            duration: gp.timescaleUnitsToNextSample,
            size: gp.size,
            flags: Go(gp)
          };
        return Gp("tfhd", 0, 131128, [yp(pp.track.id), yp(Zp.duration), yp(Zp.size), yp(Zp.flags)])
      },
      Ho = pp => ((0, Dp.K)(pp.currentChunk), Gp("tfdt", 1, 0, [Jp(Cg(pp.currentChunk.startTimestamp, pp.timescale))])),
      uo = pp => {
        (0, Dp.K)(pp.currentChunk);
        const op = pp.currentChunk.samples.map((pp => pp.timescaleUnitsToNextSample)),
          gp = pp.currentChunk.samples.map((pp => pp.size)),
          Zp = pp.currentChunk.samples.map(Go),
          Tp = pp.currentChunk.samples.map((op => Cg(op.timestamp - op.decodeTimestamp, pp.timescale))),
          zp = new Set(op),
          Op = new Set(gp),
          ap = new Set(Zp),
          Bp = new Set(Tp),
          Ip = 2 === ap.size && Zp[0] !== Zp[1],
          lp = zp.size > 1,
          bp = Op.size > 1,
          jp = !Ip && ap.size > 1,
          qp = Bp.size > 1 || [...Bp].some((pp => 0 !== pp));
        let Cp = 0;
        return Cp |= 1, Cp |= 4 * +Ip, Cp |= 256 * +lp, Cp |= 512 * +bp, Cp |= 1024 * +jp, Cp |= 2048 * +qp, Gp("trun", 1, Cp, [yp(pp.currentChunk.samples.length), yp(pp.currentChunk.offset - pp.currentChunk.moofOffset || 0), Ip ? yp(Zp[0]) : [], pp.currentChunk.samples.map(((pp, zp) => [lp ? yp(op[zp]) : [], bp ? yp(gp[zp]) : [], jp ? yp(Zp[zp]) : [], qp ? sp(Tp[zp]) : []]))])
      },
      Yo = pp => Gp("tfra", 1, 0, [yp(pp.track.id), yp(63), yp(pp.finalizedChunks.length), pp.finalizedChunks.map((op => [Jp(Cg(op.samples[0].timestamp, pp.timescale)), Jp(op.moofOffset), yp(op.trafIndex + 1), yp(1), yp(1)]))]),
      xo = () => Gp("mfro", 0, 0, [yp(0)]),
      Qo = () => cp("vtte"),
      Eo = (pp, op, gp, Zp, Tp) => cp("vttc", void 0, [null !== Tp ? cp("vsid", [sp(Tp)]) : null, null !== gp ? cp("iden", [...Dp.dd.encode(gp)]) : null, null !== op ? cp("ctim", [...Dp.dd.encode((0, Up.f)(op))]) : null, null !== Zp ? cp("sttg", [...Dp.dd.encode(Zp)]) : null, cp("payl", [...Dp.dd.encode(pp)])]),
      ho = pp => cp("vtta", [...Dp.dd.encode(pp)]),
      to = pp => {
        const op = [],
          gp = pp.format._options.metadataFormat ?? "auto",
          Zp = pp.output._metadataTags;
        if ("mdir" === gp || "auto" === gp && !pp.isQuickTime) {
          const pp = pg(Zp);
          pp && op.push(pp)
        } else if ("mdta" === gp) {
          const pp = og(Zp);
          pp && op.push(pp)
        } else("udta" === gp || "auto" === gp && pp.isQuickTime) && eo(op, pp.output._metadataTags);
        return 0 === op.length ? null : cp("udta", void 0, op)
      },
      eo = (pp, op) => {
        for (const {
            key: gp,
            value: Zp
          }
          of(0, Dp.ac)(op)) switch (gp) {
          case "title":
            pp.push(fo("\xa9nam", Zp));
            break;
          case "description":
            pp.push(fo("\xa9des", Zp));
            break;
          case "artist":
            pp.push(fo("\xa9ART", Zp));
            break;
          case "album":
            pp.push(fo("\xa9alb", Zp));
            break;
          case "albumArtist":
            pp.push(fo("albr", Zp));
            break;
          case "genre":
            pp.push(fo("\xa9gen", Zp));
            break;
          case "date":
            pp.push(fo("\xa9day", Zp.toISOString().slice(0, 10)));
            break;
          case "comment":
            pp.push(fo("\xa9cmt", Zp));
            break;
          case "lyrics":
            pp.push(fo("\xa9lyr", Zp));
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
            (0, Dp.G)(gp)
        }
        if (op.raw)
          for (const gp in op.raw) {
            const Zp = op.raw[gp];
            null == Zp || 4 !== gp.length || pp.some((pp => pp.type === gp)) || ("string" === typeof Zp ? pp.push(fo(gp, Zp)) : Zp instanceof Uint8Array && pp.push(cp(gp, Array.from(Zp))))
          }
      },
      fo = (pp, op) => {
        const gp = Dp.dd.encode(op);
        return cp(pp, [Rp(gp.length), Rp(Bg("und")), Array.from(gp)])
      },
      Ko = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      No = (pp, op) => {
        const gp = [];
        for (const {
            key: Zp,
            value: Tp
          }
          of(0, Dp.ac)(pp)) switch (Zp) {
          case "title":
            gp.push({
              key: op ? "title" : "\xa9nam",
              value: gg(Tp)
            });
            break;
          case "description":
            gp.push({
              key: op ? "description" : "\xa9des",
              value: gg(Tp)
            });
            break;
          case "artist":
            gp.push({
              key: op ? "artist" : "\xa9ART",
              value: gg(Tp)
            });
            break;
          case "album":
            gp.push({
              key: op ? "album" : "\xa9alb",
              value: gg(Tp)
            });
            break;
          case "albumArtist":
            gp.push({
              key: op ? "album_artist" : "aART",
              value: gg(Tp)
            });
            break;
          case "comment":
            gp.push({
              key: op ? "comment" : "\xa9cmt",
              value: gg(Tp)
            });
            break;
          case "genre":
            gp.push({
              key: op ? "genre" : "\xa9gen",
              value: gg(Tp)
            });
            break;
          case "beatsPerMinute":
            op || gp.push({
              key: "tmpo",
              value: cp("data", [yp(21), yp(0), Rp(Tp)])
            });
            break;
          case "lyrics":
            gp.push({
              key: op ? "lyrics" : "\xa9lyr",
              value: gg(Tp)
            });
            break;
          case "date":
            gp.push({
              key: op ? "date" : "\xa9day",
              value: gg(Tp.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const pp of Tp) "coverFront" === pp.kind && gp.push({
              key: "covr",
              value: cp("data", [yp(Ko[pp.mimeType] ?? 0), yp(0), Array.from(pp.data)])
            });
            break;
          case "trackNumber":
            if (op) {
              const op = void 0 !== pp.tracksTotal ? `${Tp}/${pp.tracksTotal}` : Tp.toString();
              gp.push({
                key: "track",
                value: gg(op)
              })
            } else gp.push({
              key: "trkn",
              value: cp("data", [yp(0), yp(0), Rp(0), Rp(Tp), Rp(pp.tracksTotal ?? 0), Rp(0)])
            });
            break;
          case "discNumber":
            op || gp.push({
              key: "disc",
              value: cp("data", [yp(0), yp(0), Rp(0), Rp(Tp), Rp(pp.discsTotal ?? 0), Rp(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, Dp.G)(Zp)
        }
        if (pp.raw)
          for (const Zp in pp.raw) {
            const Tp = pp.raw[Zp];
            null == Tp || !op && 4 !== Zp.length || gp.some((pp => pp.key === Zp)) || ("string" === typeof Tp ? gp.push({
              key: Zp,
              value: gg(Tp)
            }) : Tp instanceof Uint8Array ? gp.push({
              key: Zp,
              value: cp("data", [yp(0), yp(0), Array.from(Tp)])
            }) : Tp instanceof jp.g && gp.push({
              key: Zp,
              value: cp("data", [yp(Ko[Tp.mimeType] ?? 0), yp(0), Array.from(Tp.data)])
            }))
          }
        return gp
      },
      pg = pp => {
        const op = No(pp, !1);
        return 0 === op.length ? null : Gp("meta", 0, 0, void 0, [Np(!1, "mdir", "", "appl"), cp("ilst", void 0, op.map((pp => cp(pp.key, void 0, [pp.value]))))])
      },
      og = pp => {
        const op = No(pp, !0);
        return 0 === op.length ? null : cp("meta", void 0, [Np(!1, "mdta", ""), Gp("keys", 0, 0, [yp(op.length)], op.map((pp => cp("mdta", [...Dp.dd.encode(pp.key)])))), cp("ilst", void 0, op.map(((pp, op) => {
          const gp = String.fromCharCode(...yp(op + 1));
          return cp(gp, void 0, [pp.value])
        })))])
      },
      gg = pp => cp("data", [yp(1), yp(0), ...Dp.dd.encode(pp)]),
      Zg = (pp, op) => {
        switch (pp) {
          case "avc":
            return op.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return op
        }
      },
      Tg = {
        avc: pp => pp.info.decoderConfig && cp("avcC", [...(0, Dp.ld)(pp.info.decoderConfig.description)]),
        hevc: pp => pp.info.decoderConfig && cp("hvcC", [...(0, Dp.ld)(pp.info.decoderConfig.description)]),
        vp8: bo,
        vp9: bo,
        av1: pp => cp("av1C", (0, Tp.G)(pp.info.decoderConfig.codec)),
        prores: null
      },
      zg = (pp, op, gp) => {
        switch (pp) {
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
            return op
        }
        if (gp) switch (pp) {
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
        } else switch (pp) {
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
      Og = (pp, op) => {
        switch (pp) {
          case "aac":
          case "mp3":
          case "vorbis":
            return qo;
          case "opus":
            return ro;
          case "flac":
            return Vo;
          case "ac3":
            return So;
          case "eac3":
            return Ro;
          case "dts":
            return Fo
        }
        if (op) switch (pp) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return Co
        } else switch (pp) {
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
            return vo
        }
        return null
      },
      Dg = {
        webvtt: "wvtt"
      },
      ag = {
        webvtt: pp => cp("vttC", [...Dp.dd.encode(pp.info.config.description)])
      },
      Bg = pp => {
        (0, Dp.K)(3 === pp.length);
        let op = 0;
        for (let gp = 0; gp < 3; gp++) op <<= 5, op += pp.charCodeAt(gp) - 96;
        return op
      };
    var Ig = gp(42007),
      lg = gp(42015);
    const bg = pp => {
        const op = pp.filePos,
          gp = Ip(pp, 9),
          Zp = new ip.b(gp);
        if (4095 !== Zp.readBits(12)) return null;
        Zp.skipBits(1);
        if (0 !== Zp.readBits(2)) return null;
        const Tp = Zp.readBits(1),
          zp = Zp.readBits(2) + 1,
          Op = Zp.readBits(4);
        if (15 === Op) return null;
        Zp.skipBits(1);
        const Dp = Zp.readBits(3);
        if (0 === Dp) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        Zp.skipBits(1), Zp.skipBits(1), Zp.skipBits(1), Zp.skipBits(1);
        const ap = Zp.readBits(13);
        Zp.skipBits(11);
        const Bp = Zp.readBits(2) + 1;
        if (1 !== Bp) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let lp = null;
        return 1 === Tp ? pp.filePos -= 2 : lp = Zp.readBits(16), {
          objectType: zp,
          samplingFrequencyIndex: Op,
          channelConfiguration: Dp,
          frameLength: ap,
          numberOfAacFrames: Bp,
          crcCheck: lp,
          startPos: op
        }
      },
      jg = 57600,
      qg = pp => {
        const op = {},
          gp = pp.track;
        return void 0 !== gp.metadata.name && (op.name = gp.metadata.name), op
      },
      Cg = function(pp, op) {
        const gp = pp * op;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(gp) : gp
      },
      ig = pp => {
        if (0 === pp.samples.length) return 0;
        let op = 1 / 0,
          gp = -1 / 0;
        for (let Zp = 0; Zp < pp.samples.length; Zp++) {
          const Tp = pp.samples[Zp];
          Tp.timestamp < op && (op = Tp.timestamp), Tp.timestamp + Tp.duration > gp && (gp = Tp.timestamp + Tp.duration)
        }
        return op === 1 / 0 ? 0 : gp - op
      };
    class Ug extends qp {
      constructor(pp, op) {
        super(pp), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new lg.b, this.auxWriter = new Ig.e(this.auxTarget, !1), this.auxBoxWriter = new dp(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, Dp.zc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = op, this.formatOptions = {
          ...op._options
        }, this.isQuickTime = op instanceof Pg, this.isCmaf = op instanceof wg, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (op instanceof wg ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const pp = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((pp => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : pp instanceof lg.b)), this.boxWriter = new dp(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof lg.b && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const pp = await this.output._getInitTarget(),
            op = new Ig.e(pp, !0);
          op.start(), this.initWriter = op, this.initBoxWriter = new dp(op)
        }
        const op = this.output.tracks.some((pp => pp.isVideoTrack() && "avc" === pp.source._codec));
        {
          const pp = this.initBoxWriter ?? this.boxWriter;
          if ((0, Dp.K)(pp), this.formatOptions.onFtyp && pp.writer.startTrackingWrites(), pp.writeBox((pp => {
              const op = 512;
              return pp.isQuickTime ? cp("ftyp", [mp("qt  "), yp(op), mp("qt  ")]) : pp.fragmented ? pp.cmaf ? cp("ftyp", [mp("iso5"), yp(op), mp("iso5"), mp("iso6"), mp("mp41"), mp("cmfc"), mp("dash")]) : cp("ftyp", [mp("iso5"), yp(op), mp("iso5"), mp("iso6"), mp("mp41")]) : cp("ftyp", [mp("isom"), yp(op), mp("isom"), pp.holdsAvc ? mp("avc1") : [], mp("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: op,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: op,
              start: gp
            } = pp.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(op, gp)
          }
          this.ftypSize = pp.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const gp of this.output.tracks)
            if (void 0 === gp.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, Dp.K)(this.writer), (0, Dp.K)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = Hp(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const gp of this.output.tracks) gp.isVideoTrack() && gp.metadata.decoderConfig ? this.getVideoTrackData(gp, gp.metadata.primingPacket ?? null, {
          decoderConfig: gp.metadata.decoderConfig
        }) : gp.isAudioTrack() && gp.metadata.decoderConfig && this.getAudioTrackData(gp, gp.metadata.primingPacket ?? null, {
          decoderConfig: gp.metadata.decoderConfig
        });
        pp()
      }
      allTracksAreKnown() {
        for (const pp of this.output.tracks)
          if (!pp.source._closed && !this.trackDatas.some((op => op.track === pp))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const pp = this.trackDatas.map((pp => {
          if ("video" === pp.type) return pp.info.decoderConfig.codec;
          if ("audio" === pp.type) return pp.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [pp.track.source._codec]
        }));
        return (pp => {
          let op = (pp.hasVideo ? "video/" : pp.hasAudio ? "audio/" : "application/") + (pp.isQuickTime ? "quicktime" : "mp4");
          pp.codecStrings.length > 0 && (op += `; codecs="${[...new Set(pp.codecStrings)].join(", ")}"`);
          return op
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((pp => "video" === pp.type)),
          hasAudio: this.trackDatas.some((pp => "audio" === pp.type)),
          codecStrings: pp
        })
      }
      getVideoTrackData(pp, op, gp) {
        const Zp = this.trackDatas.find((op => op.track === pp));
        if (Zp) return Zp;
        (0, Tp._)(gp, pp.source._codec), (0, Dp.K)(gp), (0, Dp.K)(gp.decoderConfig);
        const zp = {
          ...gp.decoderConfig
        };
        (0, Dp.K)(void 0 !== zp.codedWidth), (0, Dp.K)(void 0 !== zp.codedHeight);
        let Op = !1;
        if ("avc" !== pp.source._codec || zp.description) {
          if ("hevc" === pp.source._codec && !zp.description) {
            if (!op) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const pp = (0, Cp.Q)(op.data);
            if (!pp) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            zp.description = (0, Cp.Db)(pp), Op = !0
          }
        } else {
          if (!op) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const pp = (0, Cp.N)(op.data);
          if (!pp) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          zp.description = (0, Cp.Ab)(pp), Op = !0
        }
        const ap = (0, Dp.cb)(1 / (pp.metadata.frameRate ?? jg), 1e6).den,
          Bp = zp.displayAspectWidth,
          Ip = zp.displayAspectHeight,
          lp = void 0 === Bp || void 0 === Ip ? {
            num: 1,
            den: 1
          } : (0, Dp.ad)({
            num: Bp * zp.codedHeight,
            den: Ip * zp.codedWidth
          }),
          bp = "ap4h" === zp.codec || "ap4x" === zp.codec,
          jp = {
            muxer: this,
            track: pp,
            type: "video",
            info: {
              width: zp.codedWidth,
              height: zp.codedHeight,
              pixelAspectRatio: lp,
              decoderConfig: zp,
              requiresAnnexBTransformation: Op,
              hasAlphaChannel: bp
            },
            timescale: ap,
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
            avgBitrate: pp.source._nominalBitrate ?? pp.metadata.averageBitrate ?? 0,
            maxBitrate: pp.source._nominalBitrate ?? pp.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(jp), this.trackDatas.sort(((pp, op) => pp.track.id - op.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), jp
      }
      getAudioTrackData(pp, op, gp) {
        const zp = this.trackDatas.find((op => op.track === pp));
        if (zp) return zp;
        (0, Tp.V)(gp, pp.source._codec), (0, Dp.K)(gp), (0, Dp.K)(gp.decoderConfig);
        const Op = {
          ...gp.decoderConfig
        };
        let Bp = !1;
        if ("aac" === pp.source._codec && !Op.description) {
          if (!op) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const pp = bg(ap.tempFromBytes(op.data));
          if (!pp) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const gp = Zp.f[pp.samplingFrequencyIndex],
            Tp = Zp.d[pp.channelConfiguration];
          if (void 0 === gp || void 0 === Tp) throw new Error("Invalid ADTS frame header.");
          Op.description = (0, Zp.j)({
            objectType: pp.objectType,
            outputSampleRate: gp,
            outputNumberOfChannels: Tp
          }), Bp = !0
        }
        if (!op) {
          if ("ac3" === pp.source._codec || "eac3" === pp.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === pp.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const Ip = {
          muxer: this,
          track: pp,
          type: "audio",
          info: {
            numberOfChannels: gp.decoderConfig.numberOfChannels,
            sampleRate: gp.decoderConfig.sampleRate,
            decoderConfig: Op,
            requiresPcmTransformation: !this.isFragmented && Tp.m.includes(pp.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: Bp,
            primingPacket: op
          },
          timescale: Op.sampleRate,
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
          avgBitrate: pp.source._nominalBitrate ?? pp.metadata.averageBitrate ?? 0,
          maxBitrate: pp.source._nominalBitrate ?? pp.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(Ip), this.trackDatas.sort(((pp, op) => pp.track.id - op.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Ip
      }
      getSubtitleTrackData(pp, op) {
        const gp = this.trackDatas.find((op => op.track === pp));
        if (gp) return gp;
        (0, Tp.X)(op), (0, Dp.K)(op), (0, Dp.K)(op.config);
        const Zp = {
          muxer: this,
          track: pp,
          type: "subtitle",
          info: {
            config: op.config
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
          avgBitrate: pp.source._nominalBitrate ?? pp.metadata.averageBitrate ?? 0,
          maxBitrate: pp.source._nominalBitrate ?? pp.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(Zp), this.trackDatas.sort(((pp, op) => pp.track.id - op.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Zp
      }
      async addEncodedVideoPacket(pp, op, gp) {
        const Zp = await this.mutex.acquire();
        try {
          const Zp = this.getVideoTrackData(pp, op, gp);
          let Tp = op.data;
          if (Zp.info.requiresAnnexBTransformation) {
            const pp = [...(0, Cp.db)(Tp)].map((pp => Tp.subarray(pp.offset, pp.offset + pp.length)));
            if (0 === pp.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            Tp = (0, Cp.y)(pp, 4)
          }
          this.validateTimestamp(Zp.track, op.timestamp, "key" === op.type);
          const zp = this.createSampleForTrack(Zp, Tp, op.timestamp, op.duration, op.type);
          await this.registerSample(Zp, zp)
        } finally {
          Zp()
        }
      }
      async addEncodedAudioPacket(pp, op, gp) {
        const Zp = await this.mutex.acquire();
        try {
          const Zp = this.getAudioTrackData(pp, op, gp);
          let zp = op.data;
          if (Zp.info.requiresAdtsStripping) {
            const pp = bg(ap.tempFromBytes(zp));
            if (!pp) throw new Error("Expected ADTS frame, didn't get one.");
            const op = null === pp.crcCheck ? 7 : 9;
            zp = zp.subarray(op)
          }
          this.validateTimestamp(Zp.track, op.timestamp, "key" === op.type);
          let Op = op.timestamp,
            Dp = op.duration;
          if (Zp.info.requiresPcmTransformation) {
            const pp = (0, Tp.S)(Zp.info.decoderConfig.codec).sampleSize * Zp.info.numberOfChannels;
            if (Dp = zp.byteLength / pp / Zp.info.sampleRate, null !== Zp.info.expectedNextPcmPacketTimestamp) {
              const pp = Op - Zp.info.expectedNextPcmPacketTimestamp;
              if (pp < .01) Op = Zp.info.expectedNextPcmPacketTimestamp;
              else {
                const op = await this.padWithSilence(Zp, Zp.info.expectedNextPcmPacketTimestamp, pp);
                Op = Zp.info.expectedNextPcmPacketTimestamp + op
              }
            }
            Zp.info.expectedNextPcmPacketTimestamp = Op + Dp
          }
          const Bp = this.createSampleForTrack(Zp, zp, Op, Dp, op.type);
          await this.registerSample(Zp, Bp)
        } finally {
          Zp()
        }
      }
      async padWithSilence(pp, op, gp) {
        const Zp = Cg(gp, pp.timescale);
        if (gp = Zp / pp.timescale, Zp > 0) {
          const {
            sampleSize: zp,
            silentValue: Op
          } = (0, Tp.S)(pp.info.decoderConfig.codec), Dp = Zp * pp.info.numberOfChannels, ap = new Uint8Array(zp * Dp).fill(Op), Bp = this.createSampleForTrack(pp, new Uint8Array(ap.buffer), op, gp, "key");
          await this.registerSample(pp, Bp)
        }
        return gp
      }
      async addSubtitleCue(pp, op, gp) {
        const Zp = await this.mutex.acquire();
        try {
          const Zp = this.getSubtitleTrackData(pp, gp);
          this.validateTimestamp(Zp.track, op.timestamp, !0), "webvtt" === pp.source._codec && (Zp.cueQueue.push(op), await this.processWebVTTCues(Zp, op.timestamp))
        } finally {
          Zp()
        }
      }
      async processWebVTTCues(pp, op) {
        for (; pp.cueQueue.length > 0;) {
          pp.lastCueEndTimestamp ??= Math.min(0, pp.cueQueue[0].timestamp);
          const gp = new Set([]);
          for (const Bp of pp.cueQueue)(0, Dp.K)(Bp.timestamp <= op), (0, Dp.K)(pp.lastCueEndTimestamp <= Bp.timestamp + Bp.duration), gp.add(Math.max(Bp.timestamp, pp.lastCueEndTimestamp)), gp.add(Bp.timestamp + Bp.duration);
          const Zp = [...gp].sort(((pp, op) => pp - op)),
            Tp = Zp[0],
            zp = Zp[1] ?? Tp;
          if (op < zp) break;
          if (pp.lastCueEndTimestamp < Tp) {
            this.auxWriter.seek(0);
            const op = Qo();
            this.auxBoxWriter.writeBox(op);
            const gp = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              Zp = this.createSampleForTrack(pp, gp, pp.lastCueEndTimestamp, Tp - pp.lastCueEndTimestamp, "key");
            await this.registerSample(pp, Zp), pp.lastCueEndTimestamp = Tp
          }
          this.auxWriter.seek(0);
          for (let op = 0; op < pp.cueQueue.length; op++) {
            const gp = pp.cueQueue[op];
            if (gp.timestamp >= zp) break;
            Up.g.lastIndex = 0;
            const Zp = Up.g.test(gp.text),
              Op = gp.timestamp + gp.duration;
            let Dp = pp.cueToSourceId.get(gp);
            if (void 0 === Dp && zp < Op && (Dp = pp.nextSourceId++, pp.cueToSourceId.set(gp, Dp)), gp.notes) {
              const pp = ho(gp.notes);
              this.auxBoxWriter.writeBox(pp)
            }
            const ap = Eo(gp.text, Zp ? Tp : null, gp.identifier ?? null, gp.settings ?? null, Dp ?? null);
            this.auxBoxWriter.writeBox(ap), Op === zp && pp.cueQueue.splice(op--, 1)
          }
          const Op = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            ap = this.createSampleForTrack(pp, Op, Tp, zp - Tp, "key");
          await this.registerSample(pp, ap), pp.lastCueEndTimestamp = zp
        }
      }
      createSampleForTrack(pp, op, gp, Zp, Tp) {
        return {
          timestamp: gp,
          decodeTimestamp: gp,
          duration: Zp,
          data: op,
          size: op.byteLength,
          type: Tp,
          timescaleUnitsToNextSample: Cg(Zp, pp.timescale)
        }
      }
      processTimestamps(pp, op) {
        if (0 === pp.timestampProcessingQueue.length) return;
        if ("audio" === pp.type && pp.info.requiresPcmTransformation) {
          (0, Dp.K)(!this.isFragmented), pp.startTimestampOffset ??= pp.timestampProcessingQueue[0].timestamp;
          let op = 0;
          for (let gp = 0; gp < pp.timestampProcessingQueue.length; gp++) {
            const Zp = pp.timestampProcessingQueue[gp];
            op += Cg(Zp.duration, pp.timescale)
          }
          if (0 === pp.timeToSampleTable.length) pp.timeToSampleTable.push({
            sampleCount: op,
            sampleDelta: 1
          });
          else {
            (0, Dp.bc)(pp.timeToSampleTable).sampleCount += op
          }
          return void(pp.timestampProcessingQueue.length = 0)
        }
        const gp = pp.timestampProcessingQueue.map((pp => pp.timestamp)).sort(((pp, op) => pp - op));
        this.isFragmented ? pp.startTimestampOffset ??= Math.min(gp[0], 0) : pp.startTimestampOffset ??= gp[0];
        for (let Zp = 0; Zp < pp.timestampProcessingQueue.length; Zp++) {
          const op = pp.timestampProcessingQueue[Zp];
          op.decodeTimestamp = gp[Zp];
          const Tp = Cg(op.timestamp - op.decodeTimestamp, pp.timescale),
            zp = Cg(op.duration, pp.timescale);
          if (null !== pp.lastTimescaleUnits) {
            (0, Dp.K)(pp.lastSample);
            const gp = Cg(op.decodeTimestamp, pp.timescale, !1),
              Zp = Math.round(gp - pp.lastTimescaleUnits);
            if ((0, Dp.K)(Zp >= 0), pp.lastTimescaleUnits += Zp, pp.lastSample.timescaleUnitsToNextSample = Zp, !this.isFragmented) {
              let op = (0, Dp.bc)(pp.timeToSampleTable);
              if ((0, Dp.K)(op), 1 === op.sampleCount) {
                op.sampleDelta = Zp;
                const gp = pp.timeToSampleTable[pp.timeToSampleTable.length - 2];
                gp && gp.sampleDelta === Zp && (gp.sampleCount++, pp.timeToSampleTable.pop(), op = gp)
              } else op.sampleDelta !== Zp && (op.sampleCount--, pp.timeToSampleTable.push(op = {
                sampleCount: 1,
                sampleDelta: Zp
              }));
              op.sampleDelta === zp ? op.sampleCount++ : pp.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: zp
              });
              const gp = (0, Dp.bc)(pp.compositionTimeOffsetTable);
              (0, Dp.K)(gp), gp.sampleCompositionTimeOffset === Tp ? gp.sampleCount++ : pp.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: Tp
              })
            }
          } else pp.lastTimescaleUnits = Cg(op.decodeTimestamp, pp.timescale, !1), this.isFragmented || (pp.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: zp
          }), pp.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: Tp
          }));
          pp.lastSample = op
        }
        if (pp.timestampProcessingQueue.length = 0, (0, Dp.K)(pp.lastSample), (0, Dp.K)(null !== pp.lastTimescaleUnits), void 0 !== op && 0 === pp.lastSample.timescaleUnitsToNextSample) {
          (0, Dp.K)("key" === op.type);
          const gp = Cg(op.timestamp, pp.timescale, !1),
            Zp = Math.round(gp - pp.lastTimescaleUnits);
          pp.lastSample.timescaleUnitsToNextSample = Zp
        }
      }
      async registerSample(pp, op) {
        "key" === op.type && this.processTimestamps(pp, op), pp.timestampProcessingQueue.push(op), this.isFragmented ? (pp.sampleQueue.push(op), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(pp, op) : await this.addSampleToTrack(pp, op)
      }
      async addSampleToTrack(pp, op) {
        if (!this.isFragmented && (pp.samples.push(op), "reserve" === this.fastStart)) {
          const op = pp.track.metadata.maximumPacketCount;
          if ((0, Dp.K)(void 0 !== op), pp.samples.length > op) throw new Error(`Track #${pp.track.id} has already reached the maximum packet count (${op}). Either add less packets or increase the maximum packet count.`)
        }
        let gp = !1;
        if (pp.currentChunk) {
          pp.currentChunk.startTimestamp = Math.min(pp.currentChunk.startTimestamp, op.timestamp);
          const Zp = op.timestamp - pp.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const Tp = this.trackDatas.every((gp => {
              if (pp === gp) return "key" === op.type;
              const Zp = gp.sampleQueue[0];
              return Zp ? "key" === Zp.type : gp.closed
            }));
            Zp >= this.minimumFragmentDuration && Tp && op.timestamp > this.maxWrittenTimestamp && (gp = !0, await this.finalizeFragment())
          } else gp = Zp >= .5
        } else gp = !0;
        gp && (pp.currentChunk && await this.finalizeCurrentChunk(pp), pp.currentChunk = {
          startTimestamp: op.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, Dp.K)(pp.currentChunk), pp.currentChunk.samples.push(op), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, op.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, op.timestamp + op.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, op.timestamp))
      }
      async finalizeCurrentChunk(pp) {
        if ((0, Dp.K)(!this.isFragmented), (0, Dp.K)(this.writer), !pp.currentChunk) return;
        pp.finalizedChunks.push(pp.currentChunk), this.finalizedChunks.push(pp.currentChunk);
        let op = pp.currentChunk.samples.length;
        if ("audio" === pp.type && pp.info.requiresPcmTransformation && (op = pp.currentChunk.samples.reduce(((op, gp) => op + Cg(gp.duration, pp.timescale)), 0)), 0 !== pp.compactlyCodedChunkTable.length && (0, Dp.bc)(pp.compactlyCodedChunkTable).samplesPerChunk === op || pp.compactlyCodedChunkTable.push({
            firstChunk: pp.finalizedChunks.length,
            samplesPerChunk: op
          }), "in-memory" !== this.fastStart) {
          pp.currentChunk.offset = this.writer.getPos();
          for (const op of pp.currentChunk.samples)(0, Dp.K)(op.data), this.writer.write(op.data), op.data = null;
          await this.writer.flush()
        } else pp.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, Dp.K)(this.isFragmented), pp || this.allTracksAreKnown()) pp: for (;;) {
          let op = null,
            gp = 1 / 0;
          for (const Tp of this.trackDatas) {
            if (!pp && 0 === Tp.sampleQueue.length && !Tp.closed) break pp;
            Tp.sampleQueue.length > 0 && Tp.sampleQueue[0].timestamp < gp && (op = Tp, gp = Tp.sampleQueue[0].timestamp)
          }
          if (!op) break;
          const Zp = op.sampleQueue.shift();
          await this.addSampleToTrack(op, Zp)
        }
      }
      async finalizeFragment() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, Dp.K)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const pp = this.initBoxWriter ?? this.boxWriter;
          (0, Dp.K)(pp), this.formatOptions.onMoov && pp.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const op = Yp(this);
          if (pp.writeBox(op), this.formatOptions.onMoov) {
            const {
              data: op,
              start: gp
            } = pp.writer.stopTrackingWrites();
            this.formatOptions.onMoov(op, gp)
          }
          if (this.isCmaf) {
            (0, Dp.K)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new dp(this.writer);
            const pp = this.boxWriter.measureBox(wp()),
              op = this.boxWriter.measureBox(Pp(this, 0));
            this.segmentHeaderSize = pp + op, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, Dp.K)(this.writer), (0, Dp.K)(this.boxWriter);
        const op = this.trackDatas.filter((pp => pp.currentChunk));
        if (0 === op.length) return void(pp && await this.writer.flush());
        const gp = this.nextFragmentNumber++,
          Zp = Wo(gp, op),
          Tp = this.writer.getPos(),
          zp = Tp + this.boxWriter.measureBox(Zp);
        let Op = zp + 8,
          ap = 1 / 0;
        for (let jp = 0; jp < op.length; jp++) {
          const pp = op[jp];
          (0, Dp.K)(pp.currentChunk), (0, Dp.K)(null !== pp.startTimestampOffset), pp.currentChunk.offset = Op, pp.currentChunk.moofOffset = Tp, pp.currentChunk.trafIndex = jp, pp.currentChunk.startTimestamp -= pp.startTimestampOffset;
          for (const op of pp.currentChunk.samples) Op += op.size, op.timestamp -= pp.startTimestampOffset, op.decodeTimestamp -= pp.startTimestampOffset;
          ap = Math.min(ap, pp.currentChunk.startTimestamp)
        }
        const Bp = Op - zp,
          Ip = Bp >= 2 ** 32;
        if (Ip)
          for (const Dp of op) Dp.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const lp = Wo(gp, op);
        if (this.boxWriter.writeBox(lp), this.formatOptions.onMoof) {
          const {
            data: pp,
            start: op
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(pp, op, ap)
        }(0, Dp.K)(this.writer.getPos() === zp), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const bp = Hp(Ip);
        bp.size = Bp, this.boxWriter.writeBox(bp), this.writer.seek(zp + (Ip ? 16 : 8));
        for (const Dp of op)
          for (const pp of Dp.currentChunk.samples) this.writer.write(pp.data), pp.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: pp,
            start: op
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(pp, op)
        }
        for (const Dp of op) Dp.finalizedChunks.push(Dp.currentChunk), this.finalizedChunks.push(Dp.currentChunk), Dp.currentChunk = null;
        pp && await this.writer.flush()
      }
      async registerSampleFastStartReserve(pp, op) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(pp, op)) : pp.sampleQueue.push(op)
      }
      async createFastStartReserveMdat() {
        (0, Dp.K)(this.writer), (0, Dp.K)(this.boxWriter), this.ensureOneEnabledTrack();
        const pp = Yp(this),
          op = this.boxWriter.measureBox(pp) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, Dp.K)(null !== this.ftypSize), this.writer.seek(this.ftypSize + op), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = Hp(!0), this.boxWriter.writeBox(this.mdat);
        for (const gp of this.trackDatas) {
          for (const pp of gp.sampleQueue) await this.addSampleToTrack(gp, pp);
          gp.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, Dp.K)("reserve" === this.fastStart);
        let pp = 0;
        for (const op of this.trackDatas) {
          const gp = op.track.metadata.maximumPacketCount;
          (0, Dp.K)(void 0 !== gp), pp += 8 * Math.ceil(2 / 3 * gp), pp += 4 * gp, pp += 8 * Math.ceil(2 / 3 * gp), pp += 12 * Math.ceil(2 / 3 * gp), pp += 4 * gp, pp += 8 * gp
        }
        return pp
      }
      async onTrackClose(pp) {
        const op = await this.mutex.acquire(),
          gp = this.trackDatas.find((op => op.track === pp));
        gp && (gp.closed = !0, "subtitle" === gp.type && "webvtt" === pp.source._codec && await this.processWebVTTCues(gp, 1 / 0), this.processTimestamps(gp)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), op()
      }
      ensureOneEnabledTrack() {
        for (const pp of ["video", "audio", "subtitle"]) {
          const op = this.trackDatas.filter((op => op.type === pp));
          if (0 === op.length) continue;
          if (!op.some((pp => !1 !== pp.track.metadata.disposition?.default))) {
            const pp = op[0];
            pp.track.metadata.disposition = {
              ...pp.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, Dp.K)(this.isFragmented);
        const pp = await this.mutex.acquire();
        try {
          for (const pp of this.trackDatas) "subtitle" === pp.type && "webvtt" === pp.track.source._codec && await this.processWebVTTCues(pp, 1 / 0), this.processTimestamps(pp);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          pp()
        }
      }
      async finalize() {
        const pp = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const gp of this.trackDatas) gp.closed = !0, "subtitle" === gp.type && "webvtt" === gp.track.source._codec && await this.processWebVTTCues(gp, 1 / 0), this.processTimestamps(gp);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const gp of this.trackDatas) {
            await this.finalizeCurrentChunk(gp);
            const pp = ig(gp);
            if (pp > 0) {
              let op = 0;
              for (const pp of gp.samples) op += pp.size;
              gp.avgBitrate = Math.round(8 * op / pp)
            } else gp.avgBitrate = 0;
            let op = 0,
              Zp = 0,
              Tp = 0;
            for (let zp = 0; zp < gp.samples.length; zp++) {
              const pp = gp.samples[zp];
              for (Zp += pp.size; pp.decodeTimestamp - gp.samples[op].decodeTimestamp >= 1;) Zp -= gp.samples[op].size, op++;
              Tp = Math.max(Tp, Zp)
            }
            if (gp.maxBitrate = 8 * Tp, null !== gp.startTimestampOffset)
              for (let zp = 0; zp < gp.samples.length; zp++) {
                const pp = gp.samples[zp];
                pp.timestamp -= gp.startTimestampOffset, pp.decodeTimestamp -= gp.startTimestampOffset
              }
          }
        if ((0, Dp.K)(this.writer), (0, Dp.K)(this.boxWriter), "in-memory" === this.fastStart) {
          let pp;
          this.mdat = Hp(!1);
          for (let gp = 0; gp < 2; gp++) {
            const op = Yp(this),
              gp = this.boxWriter.measureBox(op);
            pp = this.boxWriter.measureBox(this.mdat);
            let Zp = this.writer.getPos() + gp + pp;
            for (const Tp of this.finalizedChunks) {
              Tp.offset = Zp;
              for (const {
                  data: op
                }
                of Tp.samples)(0, Dp.K)(op), Zp += op.byteLength, pp += op.byteLength
            }
            if (Zp < 2 ** 32) break;
            pp >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const op = Yp(this);
          if (this.boxWriter.writeBox(op), this.formatOptions.onMoov) {
            const {
              data: pp,
              start: op
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(pp, op)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = pp, this.boxWriter.writeBox(this.mdat);
          for (const gp of this.finalizedChunks)
            for (const pp of gp.samples)(0, Dp.K)(pp.data), this.writer.write(pp.data), pp.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: pp,
              start: op
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(pp, op)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const pp = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(wp()), this.boxWriter.writeBox(Pp(this, pp))
          } else {
            const pp = this.writer.getPos(),
              gp = (op = this.trackDatas, cp("mfra", void 0, [...op.map(Yo), xo()]));
            this.boxWriter.writeBox(gp);
            const Zp = this.writer.getPos() - pp;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(Zp)
          }
        else {
          (0, Dp.K)(this.mdat);
          const pp = this.boxWriter.offsets.get(this.mdat);
          (0, Dp.K)(void 0 !== pp);
          const op = this.writer.getPos() - pp;
          if (this.mdat.size = op, this.mdat.largeSize = op >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: pp,
              start: op
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(pp, op)
          }
          const gp = Yp(this);
          if ("reserve" === this.fastStart) {
            (0, Dp.K)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(gp);
            const pp = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: pp
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(gp);
          if (this.formatOptions.onMoov) {
            const {
              data: pp,
              start: op
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(pp, op)
          }
        }
        var op;
        pp()
      }
    }
    class rg {
      constructor(pp) {
        this.value = pp
      }
    }
    class dg {
      constructor(pp) {
        this.value = pp
      }
    }
    class Vg {
      constructor(pp) {
        this.value = pp
      }
    }
    class vg {
      constructor(pp) {
        this.value = pp
      }
    }
    var Sg;
    ! function(pp) {
      pp[pp.EBML = 440786851] = "EBML", pp[pp.EBMLVersion = 17030] = "EBMLVersion", pp[pp.EBMLReadVersion = 17143] = "EBMLReadVersion", pp[pp.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", pp[pp.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", pp[pp.DocType = 17026] = "DocType", pp[pp.DocTypeVersion = 17031] = "DocTypeVersion", pp[pp.DocTypeReadVersion = 17029] = "DocTypeReadVersion", pp[pp.Void = 236] = "Void", pp[pp.Segment = 408125543] = "Segment", pp[pp.SeekHead = 290298740] = "SeekHead", pp[pp.Seek = 19899] = "Seek", pp[pp.SeekID = 21419] = "SeekID", pp[pp.SeekPosition = 21420] = "SeekPosition", pp[pp.Duration = 17545] = "Duration", pp[pp.Info = 357149030] = "Info", pp[pp.TimestampScale = 2807729] = "TimestampScale", pp[pp.MuxingApp = 19840] = "MuxingApp", pp[pp.WritingApp = 22337] = "WritingApp", pp[pp.Tracks = 374648427] = "Tracks", pp[pp.TrackEntry = 174] = "TrackEntry", pp[pp.TrackNumber = 215] = "TrackNumber", pp[pp.TrackUID = 29637] = "TrackUID", pp[pp.TrackType = 131] = "TrackType", pp[pp.FlagEnabled = 185] = "FlagEnabled", pp[pp.FlagDefault = 136] = "FlagDefault", pp[pp.FlagForced = 21930] = "FlagForced", pp[pp.FlagOriginal = 21934] = "FlagOriginal", pp[pp.FlagHearingImpaired = 21931] = "FlagHearingImpaired", pp[pp.FlagVisualImpaired = 21932] = "FlagVisualImpaired", pp[pp.FlagCommentary = 21935] = "FlagCommentary", pp[pp.FlagLacing = 156] = "FlagLacing", pp[pp.Name = 21358] = "Name", pp[pp.Language = 2274716] = "Language", pp[pp.LanguageBCP47 = 2274717] = "LanguageBCP47", pp[pp.CodecID = 134] = "CodecID", pp[pp.CodecPrivate = 25506] = "CodecPrivate", pp[pp.CodecDelay = 22186] = "CodecDelay", pp[pp.SeekPreRoll = 22203] = "SeekPreRoll", pp[pp.DefaultDuration = 2352003] = "DefaultDuration", pp[pp.Video = 224] = "Video", pp[pp.PixelWidth = 176] = "PixelWidth", pp[pp.PixelHeight = 186] = "PixelHeight", pp[pp.DisplayWidth = 21680] = "DisplayWidth", pp[pp.DisplayHeight = 21690] = "DisplayHeight", pp[pp.DisplayUnit = 21682] = "DisplayUnit", pp[pp.AlphaMode = 21440] = "AlphaMode", pp[pp.Audio = 225] = "Audio", pp[pp.SamplingFrequency = 181] = "SamplingFrequency", pp[pp.Channels = 159] = "Channels", pp[pp.BitDepth = 25188] = "BitDepth", pp[pp.SimpleBlock = 163] = "SimpleBlock", pp[pp.BlockGroup = 160] = "BlockGroup", pp[pp.Block = 161] = "Block", pp[pp.BlockAdditions = 30113] = "BlockAdditions", pp[pp.BlockMore = 166] = "BlockMore", pp[pp.BlockAdditional = 165] = "BlockAdditional", pp[pp.BlockAddID = 238] = "BlockAddID", pp[pp.BlockDuration = 155] = "BlockDuration", pp[pp.ReferenceBlock = 251] = "ReferenceBlock", pp[pp.Cluster = 524531317] = "Cluster", pp[pp.Timestamp = 231] = "Timestamp", pp[pp.Cues = 475249515] = "Cues", pp[pp.CuePoint = 187] = "CuePoint", pp[pp.CueTime = 179] = "CueTime", pp[pp.CueTrackPositions = 183] = "CueTrackPositions", pp[pp.CueTrack = 247] = "CueTrack", pp[pp.CueClusterPosition = 241] = "CueClusterPosition", pp[pp.Colour = 21936] = "Colour", pp[pp.MatrixCoefficients = 21937] = "MatrixCoefficients", pp[pp.TransferCharacteristics = 21946] = "TransferCharacteristics", pp[pp.Primaries = 21947] = "Primaries", pp[pp.Range = 21945] = "Range", pp[pp.Projection = 30320] = "Projection", pp[pp.ProjectionType = 30321] = "ProjectionType", pp[pp.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", pp[pp.ProjectionPosePitch = 30324] = "ProjectionPosePitch", pp[pp.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", pp[pp.Attachments = 423732329] = "Attachments", pp[pp.AttachedFile = 24999] = "AttachedFile", pp[pp.FileDescription = 18046] = "FileDescription", pp[pp.FileName = 18030] = "FileName", pp[pp.FileMediaType = 18016] = "FileMediaType", pp[pp.FileData = 18012] = "FileData", pp[pp.FileUID = 18094] = "FileUID", pp[pp.Chapters = 272869232] = "Chapters", pp[pp.Tags = 307544935] = "Tags", pp[pp.Tag = 29555] = "Tag", pp[pp.Targets = 25536] = "Targets", pp[pp.TargetTypeValue = 26826] = "TargetTypeValue", pp[pp.TargetType = 25546] = "TargetType", pp[pp.TagTrackUID = 25541] = "TagTrackUID", pp[pp.TagEditionUID = 25545] = "TagEditionUID", pp[pp.TagChapterUID = 25540] = "TagChapterUID", pp[pp.TagAttachmentUID = 25542] = "TagAttachmentUID", pp[pp.SimpleTag = 26568] = "SimpleTag", pp[pp.TagName = 17827] = "TagName", pp[pp.TagLanguage = 17530] = "TagLanguage", pp[pp.TagString = 17543] = "TagString", pp[pp.TagBinary = 17541] = "TagBinary", pp[pp.ContentEncodings = 28032] = "ContentEncodings", pp[pp.ContentEncoding = 25152] = "ContentEncoding", pp[pp.ContentEncodingOrder = 20529] = "ContentEncodingOrder", pp[pp.ContentEncodingScope = 20530] = "ContentEncodingScope", pp[pp.ContentCompression = 20532] = "ContentCompression", pp[pp.ContentCompAlgo = 16980] = "ContentCompAlgo", pp[pp.ContentCompSettings = 16981] = "ContentCompSettings", pp[pp.ContentEncryption = 20533] = "ContentEncryption"
    }(Sg || (Sg = {}));
    Sg.EBML, Sg.Segment, Sg.SeekHead, Sg.Info, Sg.Cluster, Sg.Tracks, Sg.Cues, Sg.Attachments, Sg.Chapters, Sg.Tags;
    const Rg = pp => pp < 256 ? 1 : pp < 65536 ? 2 : pp < 1 << 24 ? 3 : pp < 2 ** 32 ? 4 : pp < 2 ** 40 ? 5 : 6,
      Fg = pp => pp < 256n ? 1 : pp < 65536n ? 2 : pp < 1n << 24n ? 3 : pp < 1n << 32n ? 4 : pp < 1n << 40n ? 5 : pp < 1n << 48n ? 6 : pp < 1n << 56n ? 7 : 8,
      Ag = pp => pp >= -64 && pp < 64 ? 1 : pp >= -8192 && pp < 8192 ? 2 : pp >= -1048576 && pp < 1 << 20 ? 3 : pp >= -(1 << 27) && pp < 1 << 27 ? 4 : pp >= -(2 ** 34) && pp < 2 ** 34 ? 5 : 6;
    class yg {
      constructor(pp) {
        this.writer = pp, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(pp) {
        this.helperView.setUint8(0, pp), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(pp) {
        this.helperView.setFloat32(0, pp, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(pp) {
        this.helperView.setFloat64(0, pp, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rg(pp),
          gp = 0;
        switch (op) {
          case 6:
            this.helperView.setUint8(gp++, pp / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(gp++, pp / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(gp++, pp >> 24);
          case 3:
            this.helperView.setUint8(gp++, pp >> 16);
          case 2:
            this.helperView.setUint8(gp++, pp >> 8);
          case 1:
            this.helperView.setUint8(gp++, pp);
            break;
          default:
            throw new Error("Bad unsigned int size " + op)
        }
        this.writer.write(this.helper.subarray(0, gp))
      }
      writeUnsignedBigInt(pp) {
        let op = 0;
        for (let gp = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fg(pp)) - 1; gp >= 0; gp--) this.helperView.setUint8(op++, Number(pp >> BigInt(8 * gp) & 0xffn));
        this.writer.write(this.helper.subarray(0, op))
      }
      writeSignedInt(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ag(pp);
        pp < 0 && (pp += 2 ** (8 * op)), this.writeUnsignedInt(pp, op)
      }
      writeVarInt(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (pp => {
            if (pp < 127) return 1;
            if (pp < 16383) return 2;
            if (pp < 2097151) return 3;
            if (pp < 268435455) return 4;
            if (pp < 2 ** 35 - 1) return 5;
            if (pp < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + pp)
          })(pp),
          gp = 0;
        switch (op) {
          case 1:
            this.helperView.setUint8(gp++, 128 | pp);
            break;
          case 2:
            this.helperView.setUint8(gp++, 64 | pp >> 8), this.helperView.setUint8(gp++, pp);
            break;
          case 3:
            this.helperView.setUint8(gp++, 32 | pp >> 16), this.helperView.setUint8(gp++, pp >> 8), this.helperView.setUint8(gp++, pp);
            break;
          case 4:
            this.helperView.setUint8(gp++, 16 | pp >> 24), this.helperView.setUint8(gp++, pp >> 16), this.helperView.setUint8(gp++, pp >> 8), this.helperView.setUint8(gp++, pp);
            break;
          case 5:
            this.helperView.setUint8(gp++, 8 | pp / 2 ** 32 & 7), this.helperView.setUint8(gp++, pp >> 24), this.helperView.setUint8(gp++, pp >> 16), this.helperView.setUint8(gp++, pp >> 8), this.helperView.setUint8(gp++, pp);
            break;
          case 6:
            this.helperView.setUint8(gp++, 4 | pp / 2 ** 40 & 3), this.helperView.setUint8(gp++, pp / 2 ** 32 | 0), this.helperView.setUint8(gp++, pp >> 24), this.helperView.setUint8(gp++, pp >> 16), this.helperView.setUint8(gp++, pp >> 8), this.helperView.setUint8(gp++, pp);
            break;
          default:
            throw new Error("Bad EBML varint size " + op)
        }
        this.writer.write(this.helper.subarray(0, gp))
      }
      writeAsciiString(pp) {
        this.writer.write(new Uint8Array(pp.split("").map((pp => pp.charCodeAt(0)))))
      }
      writeEBML(pp) {
        if (null !== pp)
          if (pp instanceof Uint8Array) this.writer.write(pp);
          else if (Array.isArray(pp))
          for (const op of pp) this.writeEBML(op);
        else if (this.offsets.set(pp, this.writer.getPos()), this.writeUnsignedInt(pp.id), Array.isArray(pp.data)) {
          const op = this.writer.getPos(),
            gp = -1 === pp.size ? 1 : pp.size ?? 4; - 1 === pp.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + gp);
          const Zp = this.writer.getPos();
          if (this.dataOffsets.set(pp, Zp), this.writeEBML(pp.data), -1 !== pp.size) {
            const pp = this.writer.getPos() - Zp,
              Tp = this.writer.getPos();
            this.writer.seek(op), this.writeVarInt(pp, gp), this.writer.seek(Tp)
          }
        } else if ("number" === typeof pp.data) {
          const op = pp.size ?? Rg(pp.data);
          this.writeVarInt(op), this.writeUnsignedInt(pp.data, op)
        } else if ("bigint" === typeof pp.data) {
          const op = pp.size ?? Fg(pp.data);
          this.writeVarInt(op), this.writeUnsignedBigInt(pp.data, op)
        } else if ("string" === typeof pp.data) this.writeVarInt(pp.data.length), this.writeAsciiString(pp.data);
        else if (pp.data instanceof Uint8Array) this.writeVarInt(pp.data.byteLength, pp.size), this.writer.write(pp.data);
        else if (pp.data instanceof rg) this.writeVarInt(4), this.writeFloat32(pp.data.value);
        else if (pp.data instanceof dg) this.writeVarInt(8), this.writeFloat64(pp.data.value);
        else if (pp.data instanceof Vg) {
          const op = pp.size ?? Ag(pp.data.value);
          this.writeVarInt(op), this.writeSignedInt(pp.data.value, op)
        } else if (pp.data instanceof vg) {
          const op = Dp.dd.encode(pp.data.value);
          this.writeVarInt(op.length), this.writer.write(op)
        } else(0, Dp.G)(pp.data)
      }
    }
    const sg = {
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
    const Jg = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class Lg extends qp {
      constructor(pp, op) {
        super(pp), this.trackDatas = [], this.allTracksKnown = (0, Dp.zc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = op
      }
      async start() {
        const pp = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new yg(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const op of this.output.tracks) op.isVideoTrack() && op.metadata.decoderConfig ? this.getVideoTrackData(op, op.metadata.primingPacket ?? null, {
          decoderConfig: op.metadata.decoderConfig
        }) : op.isAudioTrack() && op.metadata.decoderConfig && this.getAudioTrackData(op, op.metadata.primingPacket ?? null, {
          decoderConfig: op.metadata.decoderConfig
        });
        pp()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const pp = {
          id: Sg.EBML,
          data: [{
            id: Sg.EBMLVersion,
            data: 1
          }, {
            id: Sg.EBMLReadVersion,
            data: 1
          }, {
            id: Sg.EBMLMaxIDLength,
            data: 4
          }, {
            id: Sg.EBMLMaxSizeLength,
            data: 8
          }, {
            id: Sg.DocType,
            data: this.format instanceof ug ? "webm" : "matroska"
          }, {
            id: Sg.DocTypeVersion,
            data: 4
          }, {
            id: Sg.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(pp), this.format._options.onEbmlHeader) {
          const {
            data: pp,
            start: op
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(pp, op)
        }
      }
      maybeCreateSeekHead(pp) {
        if (this.format._options.appendOnly) return;
        const op = new Uint8Array([28, 83, 187, 107]),
          gp = new Uint8Array([21, 73, 169, 102]),
          Zp = new Uint8Array([22, 84, 174, 107]),
          Tp = new Uint8Array([25, 65, 164, 105]),
          zp = new Uint8Array([18, 84, 195, 103]),
          Op = {
            id: Sg.SeekHead,
            data: [{
              id: Sg.Seek,
              data: [{
                id: Sg.SeekID,
                data: gp
              }, {
                id: Sg.SeekPosition,
                size: 5,
                data: pp ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: Sg.Seek,
              data: [{
                id: Sg.SeekID,
                data: Zp
              }, {
                id: Sg.SeekPosition,
                size: 5,
                data: pp ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: Sg.Seek,
              data: [{
                id: Sg.SeekID,
                data: Tp
              }, {
                id: Sg.SeekPosition,
                size: 5,
                data: pp ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: Sg.Seek,
              data: [{
                id: Sg.SeekID,
                data: zp
              }, {
                id: Sg.SeekPosition,
                size: 5,
                data: pp ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: Sg.Seek,
              data: [{
                id: Sg.SeekID,
                data: op
              }, {
                id: Sg.SeekPosition,
                size: 5,
                data: pp ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = Op
      }
      createSegmentInfo() {
        const pp = {
          id: Sg.Duration,
          data: new dg(0)
        };
        this.segmentDuration = pp;
        const op = {
          id: Sg.Info,
          data: [{
            id: Sg.TimestampScale,
            data: 1e6
          }, {
            id: Sg.MuxingApp,
            data: rp.e
          }, {
            id: Sg.WritingApp,
            data: rp.e
          }, this.format._options.appendOnly ? null : pp]
        };
        this.segmentInfo = op
      }
      createTracks() {
        const pp = {
          id: Sg.Tracks,
          data: []
        };
        this.tracksElement = pp;
        for (const op of this.trackDatas) {
          let gp = sg[op.track.source._codec];
          (0, Dp.K)(gp), "audio" === op.type && "dts" === op.track.source._codec && ("dtse" === op.info.decoderConfig.codec ? gp = "A_DTS/EXPRESS" : "dtsl" === op.info.decoderConfig.codec && (gp = "A_DTS/LOSSLESS"));
          let Zp = 0;
          if ("audio" === op.type && "opus" === op.track.source._codec) {
            Zp = 8e7;
            const pp = op.info.decoderConfig.description;
            if (pp) {
              const op = (0, Dp.ld)(pp),
                gp = (0, Cp.ub)(op);
              Zp = Math.round(gp.preSkip / Tp.j * 1e9)
            }
          }
          pp.data.push({
            id: Sg.TrackEntry,
            data: [{
              id: Sg.TrackNumber,
              data: op.track.id
            }, {
              id: Sg.TrackUID,
              data: op.track.id
            }, {
              id: Sg.TrackType,
              data: Jg[op.type]
            }, !1 === op.track.metadata.disposition?.default ? {
              id: Sg.FlagDefault,
              data: 0
            } : null, op.track.metadata.disposition?.forced ? {
              id: Sg.FlagForced,
              data: 1
            } : null, op.track.metadata.disposition?.hearingImpaired ? {
              id: Sg.FlagHearingImpaired,
              data: 1
            } : null, op.track.metadata.disposition?.visuallyImpaired ? {
              id: Sg.FlagVisualImpaired,
              data: 1
            } : null, op.track.metadata.disposition?.original ? {
              id: Sg.FlagOriginal,
              data: 1
            } : null, op.track.metadata.disposition?.commentary ? {
              id: Sg.FlagCommentary,
              data: 1
            } : null, {
              id: Sg.FlagLacing,
              data: 0
            }, {
              id: Sg.Language,
              data: op.track.metadata.languageCode ?? Dp.z
            }, {
              id: Sg.CodecID,
              data: gp
            }, op.codecPrivate ? {
              id: Sg.CodecPrivate,
              data: (0, Dp.ld)(op.codecPrivate)
            } : null, Zp > 0 ? {
              id: Sg.SeekPreRoll,
              data: Zp
            } : null, void 0 !== op.track.metadata.name ? {
              id: Sg.Name,
              data: new vg(op.track.metadata.name)
            } : null, "video" === op.type ? this.videoSpecificTrackInfo(op) : null, "audio" === op.type ? this.audioSpecificTrackInfo(op) : null, "subtitle" === op.type ? this.subtitleSpecificTrackInfo(op) : null]
          })
        }
      }
      videoSpecificTrackInfo(pp) {
        const {
          frameRate: op,
          transformationMatrix: gp
        } = pp.track.metadata, Zp = [op ? {
          id: Sg.DefaultDuration,
          data: 1e9 / op
        } : null];
        let Tp, zp, Op;
        if (gp) {
          Tp = (0, Dp.eb)(gp);
          const pp = (0, Dp.pc)((0, Dp.Gc)(-Tp), gp);
          zp = Math.sign(pp[0]), Op = Math.sign(pp[4]), -1 === Op && (Op = 1, zp = -zp, Tp = (0, Dp.rc)(Tp + 180))
        } else Tp = pp.track.metadata.rotation ?? 0, zp = pp.track.metadata.flip ? -1 : 1, Op = 1;
        const ap = Tp ? (0, Dp.rc)(-1 === zp ? Tp : -Tp) : 0,
          Bp = Math.round(Math.acos(zp) * Dp.o),
          Ip = Math.round(Math.acos(Op) * Dp.o),
          lp = !!pp.info.aspectRatio && pp.info.aspectRatio.num * pp.info.height !== pp.info.aspectRatio.den * pp.info.width,
          bp = pp.info.decoderConfig.colorSpace,
          jp = {
            id: Sg.Video,
            data: [{
              id: Sg.PixelWidth,
              data: pp.info.width
            }, {
              id: Sg.PixelHeight,
              data: pp.info.height
            }, lp ? {
              id: Sg.DisplayWidth,
              data: pp.info.aspectRatio.num
            } : null, lp ? {
              id: Sg.DisplayHeight,
              data: pp.info.aspectRatio.den
            } : null, lp ? {
              id: Sg.DisplayUnit,
              data: 3
            } : null, pp.info.alphaMode ? {
              id: Sg.AlphaMode,
              data: 1
            } : null, (0, Dp.$)(bp) ? null : {
              id: Sg.Colour,
              data: [{
                id: Sg.MatrixCoefficients,
                data: null != bp?.matrix ? Dp.l[bp.matrix] : 2
              }, {
                id: Sg.TransferCharacteristics,
                data: null != bp?.transfer ? Dp.w[bp.transfer] : 2
              }, {
                id: Sg.Primaries,
                data: null != bp?.primaries ? Dp.d[bp.primaries] : 2
              }, {
                id: Sg.Range,
                data: null != bp?.fullRange ? bp.fullRange ? 2 : 1 : 0
              }]
            }, ap || Bp || Ip ? {
              id: Sg.Projection,
              data: [{
                id: Sg.ProjectionType,
                data: 0
              }, Bp ? {
                id: Sg.ProjectionPoseYaw,
                data: new rg(Bp)
              } : null, Ip ? {
                id: Sg.ProjectionPosePitch,
                data: new rg(Ip)
              } : null, ap ? {
                id: Sg.ProjectionPoseRoll,
                data: new rg((ap + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return Zp.push(jp), Zp
      }
      audioSpecificTrackInfo(pp) {
        const op = Tp.m.includes(pp.track.source._codec) ? (0, Tp.S)(pp.track.source._codec) : null;
        return [{
          id: Sg.Audio,
          data: [{
            id: Sg.SamplingFrequency,
            data: new rg(pp.info.sampleRate)
          }, {
            id: Sg.Channels,
            data: pp.info.numberOfChannels
          }, op ? {
            id: Sg.BitDepth,
            data: 8 * op.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(pp) {
        return []
      }
      maybeCreateTags() {
        const pp = [],
          op = (op, gp) => {
            pp.push({
              id: Sg.SimpleTag,
              data: [{
                id: Sg.TagName,
                data: new vg(op)
              }, "string" === typeof gp ? {
                id: Sg.TagString,
                data: new vg(gp)
              } : {
                id: Sg.TagBinary,
                data: gp
              }]
            })
          },
          gp = this.output._metadataTags,
          Zp = new Set;
        for (const {
            key: Tp,
            value: zp
          }
          of(0, Dp.ac)(gp)) switch (Tp) {
          case "title":
            op("TITLE", zp), Zp.add("TITLE");
            break;
          case "description":
            op("DESCRIPTION", zp), Zp.add("DESCRIPTION");
            break;
          case "artist":
            op("ARTIST", zp), Zp.add("ARTIST");
            break;
          case "album":
            op("ALBUM", zp), Zp.add("ALBUM");
            break;
          case "albumArtist":
            op("ALBUM_ARTIST", zp), Zp.add("ALBUM_ARTIST");
            break;
          case "genre":
            op("GENRE", zp), Zp.add("GENRE");
            break;
          case "beatsPerMinute":
            op("BPM", zp.toString()), Zp.add("BPM");
            break;
          case "comment":
            op("COMMENT", zp), Zp.add("COMMENT");
            break;
          case "lyrics":
            op("LYRICS", zp), Zp.add("LYRICS");
            break;
          case "date":
            op("DATE", zp.toISOString().slice(0, 10)), Zp.add("DATE");
            break;
          case "trackNumber":
            op("PART_NUMBER", void 0 !== gp.tracksTotal ? `${zp}/${gp.tracksTotal}` : zp.toString()), Zp.add("PART_NUMBER");
            break;
          case "discNumber":
            op("DISC", void 0 !== gp.discsTotal ? `${zp}/${gp.discsTotal}` : zp.toString()), Zp.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, Dp.G)(Tp)
        }
        if (gp.raw)
          for (const Tp in gp.raw) {
            const pp = gp.raw[Tp];
            null == pp || Zp.has(Tp) || ("string" === typeof pp || pp instanceof Uint8Array) && op(Tp, pp)
          }
        0 !== pp.length && (this.tagsElement = {
          id: Sg.Tags,
          data: [{
            id: Sg.Tag,
            data: [{
              id: Sg.Targets,
              data: [{
                id: Sg.TargetTypeValue,
                data: 50
              }, {
                id: Sg.TargetType,
                data: "MOVIE"
              }]
            }, ...pp]
          }]
        })
      }
      maybeCreateAttachments() {
        const pp = this.output._metadataTags,
          op = [],
          gp = new Set,
          Zp = pp.images ?? [];
        for (const Tp of Zp) {
          let pp, Zp = Tp.name;
          if (void 0 === Zp) {
            Zp = ("coverFront" === Tp.kind ? "cover" : "coverBack" === Tp.kind ? "back" : "image") + ((0, Dp.rb)(Tp.mimeType) ?? "")
          }
          for (;;) {
            pp = 0n;
            for (let op = 0; op < 8; op++) pp <<= 8n, pp |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== pp && !gp.has(pp)) break
          }
          gp.add(pp), op.push({
            id: Sg.AttachedFile,
            data: [void 0 !== Tp.description ? {
              id: Sg.FileDescription,
              data: new vg(Tp.description)
            } : null, {
              id: Sg.FileName,
              data: new vg(Zp)
            }, {
              id: Sg.FileMediaType,
              data: Tp.mimeType
            }, {
              id: Sg.FileData,
              data: Tp.data
            }, {
              id: Sg.FileUID,
              data: pp
            }]
          })
        }
        for (const [Tp, zp] of Object.entries(pp.raw ?? {})) {
          if (!(zp instanceof jp.c)) continue;
          /^\d+$/.test(Tp) && (Zp.find((pp => pp.mimeType === zp.mimeType && (0, Dp.nd)(pp.data, zp.data))) || op.push({
            id: Sg.AttachedFile,
            data: [void 0 !== zp.description ? {
              id: Sg.FileDescription,
              data: new vg(zp.description)
            } : null, {
              id: Sg.FileName,
              data: new vg(zp.name ?? "")
            }, {
              id: Sg.FileMediaType,
              data: zp.mimeType ?? ""
            }, {
              id: Sg.FileData,
              data: zp.data
            }, {
              id: Sg.FileUID,
              data: BigInt(Tp)
            }]
          }))
        }
        0 !== op.length && (this.attachmentsElement = {
          id: Sg.Attachments,
          data: op
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const pp = {
          id: Sg.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = pp, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(pp), this.format._options.onSegmentHeader) {
          const {
            data: pp,
            start: op
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(pp, op)
        }
      }
      createCues() {
        this.cues = {
          id: Sg.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, Dp.K)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const pp of this.output.tracks)
          if (!pp.source._closed && !this.trackDatas.some((op => op.track === pp))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const pp = this.trackDatas.map((pp => {
          if ("video" === pp.type) return pp.info.decoderConfig.codec;
          if ("audio" === pp.type) return pp.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [pp.track.source._codec]
        }));
        return (pp => {
          let op = (pp.hasVideo ? "video/" : pp.hasAudio ? "audio/" : "application/") + (pp.isWebM ? "webm" : "x-matroska");
          pp.codecStrings.length > 0 && (op += `; codecs="${[...new Set(pp.codecStrings.filter(Boolean))].join(", ")}"`);
          return op
        })({
          isWebM: this.format instanceof ug,
          hasVideo: this.trackDatas.some((pp => "video" === pp.type)),
          hasAudio: this.trackDatas.some((pp => "audio" === pp.type)),
          codecStrings: pp
        })
      }
      getVideoTrackData(pp, op, gp) {
        const Zp = this.trackDatas.find((op => op.track === pp));
        if (Zp) return Zp;
        (0, Tp._)(gp, pp.source._codec), (0, Dp.K)(gp), (0, Dp.K)(gp.decoderConfig), (0, Dp.K)(void 0 !== gp.decoderConfig.codedWidth), (0, Dp.K)(void 0 !== gp.decoderConfig.codedHeight);
        const zp = gp.decoderConfig.displayAspectWidth,
          Op = gp.decoderConfig.displayAspectHeight,
          ap = void 0 === zp || void 0 === Op ? null : (0, Dp.ad)({
            num: zp,
            den: Op
          }),
          Bp = {
            track: pp,
            type: "video",
            info: {
              width: gp.decoderConfig.codedWidth,
              height: gp.decoderConfig.codedHeight,
              aspectRatio: ap,
              decoderConfig: gp.decoderConfig,
              alphaMode: pp.metadata.canBeTransparent || (op ? !!op.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: gp.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === pp.source._codec ? Bp.codecPrivate = new Uint8Array((0, Tp.J)(Bp.info.decoderConfig.codec)) : "av1" === pp.source._codec ? Bp.codecPrivate = new Uint8Array((0, Tp.G)(Bp.info.decoderConfig.codec)) : "prores" === pp.source._codec && (Bp.codecPrivate = Dp.dd.encode(gp.decoderConfig.codec)), this.trackDatas.push(Bp), this.trackDatas.sort(((pp, op) => pp.track.id - op.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Bp
      }
      getAudioTrackData(pp, op, gp) {
        const zp = this.trackDatas.find((op => op.track === pp));
        if (zp) return zp;
        (0, Tp.V)(gp, pp.source._codec), (0, Dp.K)(gp), (0, Dp.K)(gp.decoderConfig);
        const Op = {
          ...gp.decoderConfig
        };
        let Bp = !1;
        if ("aac" === pp.source._codec && !Op.description) {
          if (!op) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const pp = bg(ap.tempFromBytes(op.data));
          if (!pp) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const gp = Zp.f[pp.samplingFrequencyIndex],
            Tp = Zp.d[pp.channelConfiguration];
          if (void 0 === gp || void 0 === Tp) throw new Error("Invalid ADTS frame header.");
          Op.description = (0, Zp.j)({
            objectType: pp.objectType,
            outputSampleRate: gp,
            outputNumberOfChannels: Tp
          }), Bp = !0
        }
        const Ip = {
          track: pp,
          type: "audio",
          info: {
            numberOfChannels: gp.decoderConfig.numberOfChannels,
            sampleRate: gp.decoderConfig.sampleRate,
            decoderConfig: Op,
            requiresAdtsStripping: Bp
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: Op.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(Ip), this.trackDatas.sort(((pp, op) => pp.track.id - op.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Ip
      }
      getSubtitleTrackData(pp, op) {
        const gp = this.trackDatas.find((op => op.track === pp));
        if (gp) return gp;
        (0, Tp.X)(op), (0, Dp.K)(op), (0, Dp.K)(op.config);
        const Zp = {
          track: pp,
          type: "subtitle",
          info: {
            config: op.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: Dp.dd.encode(op.config.description),
          closed: !1
        };
        return this.trackDatas.push(Zp), this.trackDatas.sort(((pp, op) => pp.track.id - op.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Zp
      }
      async addEncodedVideoPacket(pp, op, gp) {
        const Zp = await this.mutex.acquire();
        try {
          const Zp = this.getVideoTrackData(pp, op, gp);
          Zp.info.alphaMode ??= !!op.sideData.alpha;
          let Tp = op.data;
          if ("prores" === pp.source._codec) {
            if (Tp.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            Tp = Tp.subarray(8)
          }
          const zp = "key" === op.type;
          this.validateTimestamp(Zp.track, op.timestamp, zp);
          let Op = op.timestamp,
            ap = op.duration;
          void 0 !== pp.metadata.frameRate && (Op = (0, Dp.Kc)(Op, pp.metadata.frameRate), ap = (0, Dp.Kc)(ap, pp.metadata.frameRate));
          const Bp = Zp.info.alphaMode ? op.sideData.alpha ?? null : null,
            Ip = this.createInternalChunk(Tp, Op, ap, op.type, Bp);
          "vp9" === pp.source._codec && this.fixVP9ColorSpace(Zp, Ip), Zp.chunkQueue.push(Ip), await this.interleaveChunks()
        } finally {
          Zp()
        }
      }
      async addEncodedAudioPacket(pp, op, gp) {
        const Zp = await this.mutex.acquire();
        try {
          const Zp = this.getAudioTrackData(pp, op, gp);
          let Tp = op.data;
          if (Zp.info.requiresAdtsStripping) {
            const pp = bg(ap.tempFromBytes(Tp));
            if (!pp) throw new Error("Expected ADTS frame, didn't get one.");
            const op = null === pp.crcCheck ? 7 : 9;
            Tp = Tp.subarray(op)
          }
          const zp = "key" === op.type;
          this.validateTimestamp(Zp.track, op.timestamp, zp);
          const Op = this.createInternalChunk(Tp, op.timestamp, op.duration, op.type);
          Zp.chunkQueue.push(Op), await this.interleaveChunks()
        } finally {
          Zp()
        }
      }
      async addSubtitleCue(pp, op, gp) {
        const Zp = await this.mutex.acquire();
        try {
          const Zp = this.getSubtitleTrackData(pp, gp);
          this.validateTimestamp(Zp.track, op.timestamp, !0);
          let Tp = op.text;
          const zp = Math.round(1e3 * op.timestamp);
          Up.g.lastIndex = 0, Tp = Tp.replace(Up.g, (pp => {
            const op = (0, Up.j)(pp.slice(1, -1)) - zp;
            return `<${(0,Up.f)(op)}>`
          }));
          const Op = Dp.dd.encode(Tp),
            ap = `${op.settings??""}\n${op.identifier??""}\n${op.notes??""}`,
            Bp = this.createInternalChunk(Op, op.timestamp, op.duration, "key", ap.trim() ? Dp.dd.encode(ap) : null);
          Zp.chunkQueue.push(Bp), await this.interleaveChunks()
        } finally {
          Zp()
        }
      }
      async interleaveChunks() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (pp || this.allTracksAreKnown()) {
          pp: for (;;) {
            let op = null,
              gp = 1 / 0;
            for (const Tp of this.trackDatas) {
              if (!pp && 0 === Tp.chunkQueue.length && !Tp.closed) break pp;
              Tp.chunkQueue.length > 0 && Tp.chunkQueue[0].timestamp < gp && (op = Tp, gp = Tp.chunkQueue[0].timestamp)
            }
            if (!op) break;
            const Zp = op.chunkQueue.shift();
            this.writeBlock(op, Zp)
          }
          pp || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(pp, op) {
        if ("key" !== op.type) return;
        if (!pp.info.decoderConfig.colorSpace || !pp.info.decoderConfig.colorSpace.matrix) return;
        const gp = new ip.b(op.data);
        gp.skipBits(2);
        const Zp = gp.readBits(1),
          Tp = (gp.readBits(1) << 1) + Zp;
        3 === Tp && gp.skipBits(1);
        if (gp.readBits(1)) return;
        if (0 !== gp.readBits(1)) return;
        gp.skipBits(2);
        if (4817730 !== gp.readBits(24)) return;
        Tp >= 2 && gp.skipBits(1);
        const zp = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [pp.info.decoderConfig.colorSpace.matrix];
        (0, Dp.ud)(op.data, gp.pos, gp.pos + 3, zp)
      }
      createInternalChunk(pp, op, gp, Zp) {
        return {
          data: pp,
          type: Zp,
          timestamp: op,
          duration: gp,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(pp, op) {
        this.segment || this.createSegment();
        const gp = Math.round(1e3 * op.timestamp),
          Zp = this.trackDatas.every((gp => {
            if (pp === gp) return "key" === op.type;
            const Zp = gp.chunkQueue[0];
            return Zp ? "key" === Zp.type : gp.closed
          }));
        let Tp = !1;
        if (this.currentCluster) {
          (0, Dp.K)(null !== this.currentClusterStartMsTimestamp), (0, Dp.K)(null !== this.currentClusterMaxMsTimestamp);
          const pp = gp - this.currentClusterStartMsTimestamp;
          Tp = Zp && gp > this.currentClusterMaxMsTimestamp && pp >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || pp > 32767
        } else Tp = !0;
        Tp && this.createNewCluster(gp);
        const zp = gp - this.currentClusterStartMsTimestamp;
        if (zp < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const pp = this.format instanceof ug ? "WebM" : "Matroska";
            Op.c._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${pp}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const ap = new Uint8Array(4),
          Bp = new DataView(ap.buffer);
        Bp.setUint8(0, 128 | pp.track.id), Bp.setInt16(1, zp, !1);
        const Ip = Math.round(1e3 * op.duration);
        if (!!op.additions || "subtitle" === pp.type) {
          const Zp = {
            id: Sg.BlockGroup,
            data: [{
              id: Sg.Block,
              data: [ap, op.data]
            }, "delta" === op.type ? {
              id: Sg.ReferenceBlock,
              data: new Vg(pp.lastWrittenMsTimestamp - gp)
            } : null, op.additions ? {
              id: Sg.BlockAdditions,
              data: [{
                id: Sg.BlockMore,
                data: [{
                  id: Sg.BlockAddID,
                  data: 1
                }, {
                  id: Sg.BlockAdditional,
                  data: op.additions
                }]
              }]
            } : null, Ip > 0 ? {
              id: Sg.BlockDuration,
              data: Ip
            } : null]
          };
          this.ebmlWriter.writeEBML(Zp)
        } else {
          Bp.setUint8(3, Number("key" === op.type) << 7);
          const pp = {
            id: Sg.SimpleBlock,
            data: [ap, op.data]
          };
          this.ebmlWriter.writeEBML(pp)
        }
        this.startTimestamp = Math.min(this.startTimestamp, gp), this.endTimestamp = Math.max(this.endTimestamp, gp + Ip), pp.lastWrittenMsTimestamp = gp, this.trackDatasInCurrentCluster.has(pp) || this.trackDatasInCurrentCluster.set(pp, {
          firstMsTimestamp: gp
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, gp)
      }
      createNewCluster(pp) {
        pp = Math.max(0, pp), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: Sg.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: Sg.Timestamp,
            data: pp
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = pp, this.currentClusterMaxMsTimestamp = pp, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, Dp.K)(this.currentCluster), !this.format._options.appendOnly) {
          const pp = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            op = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(pp, 5), this.writer.seek(op)
        }
        if (this.format._options.onCluster) {
          (0, Dp.K)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: pp,
            start: op
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(pp, op, this.currentClusterStartMsTimestamp / 1e3)
        }
        const pp = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          op = new Map;
        for (const [Zp, {
            firstMsTimestamp: Tp
          }] of this.trackDatasInCurrentCluster) op.has(Tp) || op.set(Tp, []), op.get(Tp).push(Zp);
        const gp = [...op.entries()].sort(((pp, op) => pp[0] - op[0]));
        for (const [Zp, Tp] of gp)(0, Dp.K)(this.cues), this.cues.data.push({
          id: Sg.CuePoint,
          data: [{
            id: Sg.CueTime,
            data: Math.max(0, Zp)
          }, ...Tp.map((op => ({
            id: Sg.CueTrackPositions,
            data: [{
              id: Sg.CueTrack,
              data: op.track.id
            }, {
              id: Sg.CueClusterPosition,
              data: pp
            }]
          })))]
        })
      }
      async onTrackClose(pp) {
        const op = await this.mutex.acquire(),
          gp = this.trackDatas.find((op => op.track === pp));
        gp && (gp.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), op()
      }
      async finalize() {
        const pp = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const op of this.trackDatas) op.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, Dp.K)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const pp = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(pp, 6);
          const op = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new dg(op), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, Dp.K)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        pp()
      }
    }
    const kg = new Uint32Array(256);
    for (let Yg = 0; Yg < 256; Yg++) {
      let pp = Yg << 24;
      for (let op = 0; op < 8; op++) pp = 2147483648 & pp ? pp << 1 ^ 79764919 : pp << 1;
      kg[Yg] = pp >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const Mg = new Uint32Array(256);
    for (let Yg = 0; Yg < 256; Yg++) {
      let pp = Yg << 24;
      for (let op = 0; op < 8; op++) pp = 2147483648 & pp ? pp << 1 ^ 79764919 : pp << 1;
      Mg[Yg] = pp >>> 0 & 4294967295
    }
    const ng = pp => {
        let op = 4294967295;
        for (let gp = 0; gp < pp.length; gp++) {
          const Zp = pp[gp];
          op = (op << 8 ^ Mg[op >>> 24 ^ Zp]) >>> 0
        }
        return op
      },
      Xg = new Uint8Array(16);
    {
      const pp = (0, Dp.jd)(Xg);
      Xg[0] = 0, pp.setUint16(1, 45069, !1), pp.setUint16(3, 1, !1), Xg[5] = 193, Xg[6] = 0, Xg[7] = 0, pp.setUint16(8, 1, !1), pp.setUint16(10, 61440, !1), pp.setUint32(12, ng(Xg.subarray(0, 12)), !1)
    }
    var mg;
    gp(42027);
    ! function(pp) {
      pp[pp.PCM = 1] = "PCM", pp[pp.IEEE_FLOAT = 3] = "IEEE_FLOAT", pp[pp.ALAW = 6] = "ALAW", pp[pp.MULAW = 7] = "MULAW", pp[pp.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(mg || (mg = {}));
    gp(42035), gp(42044), gp(41930);
    class Wg {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((pp => Tp.t.includes(pp)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((pp => Tp.b.includes(pp)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((pp => Tp.q.includes(pp)))
      }
      _codecUnsupportedHint(pp) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class cg extends Wg {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!pp || "object" !== typeof pp) throw new TypeError("options must be an object.");
        if (void 0 !== pp.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(pp.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== pp.minimumFragmentDuration && (!(0, Dp.Lb)(pp.minimumFragmentDuration) || pp.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== pp.onFtyp && "function" !== typeof pp.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== pp.onMoov && "function" !== typeof pp.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== pp.onMdat && "function" !== typeof pp.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== pp.onMoof && "function" !== typeof pp.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== pp.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(pp.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = pp
      }
      getSupportedTrackCounts() {
        const pp = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: pp
          },
          audio: {
            min: 0,
            max: pp
          },
          subtitle: {
            min: 0,
            max: pp
          },
          total: {
            min: 0,
            max: pp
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
      _createMuxer(pp) {
        return new Ug(pp, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class Gg extends cg {
      constructor(pp) {
        super(pp)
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
        return [...Tp.t, ...Tp.i, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...Tp.q]
      }
      _codecUnsupportedHint(pp) {
        return (new Pg).getSupportedCodecs().includes(pp) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class wg extends cg {
      constructor(pp) {
        super(pp)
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
        return [...Tp.t, ...Tp.i, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...Tp.q]
      }
    }
    class Pg extends cg {
      constructor(pp) {
        super(pp)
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
        return [...Tp.t, ...Tp.b]
      }
      _codecUnsupportedHint(pp) {
        return (new Gg).getSupportedCodecs().includes(pp) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class Hg extends Wg {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!pp || "object" !== typeof pp) throw new TypeError("options must be an object.");
        if (void 0 !== pp.appendOnly && "boolean" !== typeof pp.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== pp.minimumClusterDuration && (!(0, Dp.Lb)(pp.minimumClusterDuration) || pp.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== pp.onEbmlHeader && "function" !== typeof pp.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== pp.onSegmentHeader && "function" !== typeof pp.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== pp.onCluster && "function" !== typeof pp.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = pp
      }
      _createMuxer(pp) {
        return new Lg(pp, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const pp = 127;
        return {
          video: {
            min: 0,
            max: pp
          },
          audio: {
            min: 0,
            max: pp
          },
          subtitle: {
            min: 0,
            max: pp
          },
          total: {
            min: 0,
            max: pp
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
        return [...Tp.t, ...Tp.i, ...Tp.m.filter((pp => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(pp))), ...Tp.q]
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
    class ug extends Hg {
      constructor(pp) {
        super(pp)
      }
      getSupportedCodecs() {
        return [...Tp.t.filter((pp => ["vp8", "vp9", "av1"].includes(pp))), ...Tp.b.filter((pp => ["opus", "vorbis"].includes(pp))), ...Tp.q]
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
      _codecUnsupportedHint(pp) {
        return (new Hg).getSupportedCodecs().includes(pp) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  41930: (pp, op, gp) => {
    gp.d(op, {
      b: () => dp
    });
    var Zp = gp(41933),
      Tp = gp(41941),
      zp = gp(41947),
      Op = gp(42044),
      Dp = gp(42015),
      ap = gp(42007),
      Bp = gp(41985),
      Ip = gp(42027),
      lp = gp(41967);
    const bp = ["video", "audio", "subtitle"];
    class jp {
      constructor(pp, op, gp, Zp, Tp) {
        this.id = pp, this.output = op, this.type = gp, this.source = Zp, this.metadata = Tp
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
      canBePairedWith(pp) {
        if (!(pp instanceof jp)) throw new TypeError("other must be an OutputTrack.");
        if (this === pp) return !1;
        const op = (0, Zp.fd)(this.metadata.group),
          gp = (0, Zp.fd)(pp.metadata.group);
        for (const Zp of op) {
          if (this.type !== pp.type && gp.some((pp => Zp === pp))) return !0;
          if (gp.some((pp => Zp._pairedGroups.has(pp)))) return !0
        }
        return !1
      }
    }
    class qp extends jp {
      constructor(pp, op, gp, Zp) {
        super(pp, op, "video", gp, Zp)
      }
    }
    class Cp extends jp {
      constructor(pp, op, gp, Zp) {
        super(pp, op, "audio", gp, Zp)
      }
    }
    class ip extends jp {
      constructor(pp, op, gp, Zp) {
        super(pp, op, "subtitle", gp, Zp)
      }
    }
    class Up {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(pp) {
        if (!(pp instanceof Up)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === pp) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(pp), pp._pairedGroups.add(this)
      }
    }
    const rp = pp => {
      if (!pp || "object" !== typeof pp) throw new TypeError("metadata must be an object.");
      if (void 0 !== pp.languageCode && !(0, Zp.Cb)(pp.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== pp.name && "string" !== typeof pp.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== pp.disposition && (0, Tp.r)(pp.disposition), void 0 !== pp.maximumPacketCount && (!Number.isInteger(pp.maximumPacketCount) || pp.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== pp.bitrate && (!Number.isFinite(pp.bitrate) || pp.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== pp.averageBitrate && (!Number.isFinite(pp.averageBitrate) || pp.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== pp.group && !(pp.group instanceof Up) && (!Array.isArray(pp.group) || pp.group.some((pp => !(pp instanceof Up))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class dp extends Zp.j {
      get target() {
        const pp = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(pp);
        const op = this._getRootTarget();
        if ((0, Zp.Rb)(op)) throw new TypeError(pp);
        return op
      }
      constructor(pp) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new Up, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new Zp.b, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !pp || "object" !== typeof pp) throw new TypeError("options must be an object.");
        if (!(pp.format instanceof zp.n)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(pp.target instanceof Dp.j || pp.target instanceof Dp.h)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (pp.target instanceof Dp.j && this._rememberTarget(pp.target), void 0 !== pp.initTarget && !(pp.initTarget instanceof Dp.j) && "function" !== typeof pp.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== pp.onFinalize && "function" !== typeof pp.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = pp.format, this.kl = pp.target, this._onFinalize = pp.onFinalize ?? null, this._initTarget = pp.initTarget ?? null, this._initTarget instanceof Dp.j && this._rememberTarget(this._initTarget), this._muxer = pp.format._createMuxer(this)
      }
      _getTargetValidated(pp) {
        (0, Zp.K)(this.kl instanceof Dp.h);
        const op = this.kl.getTarget(pp),
          gp = pp => {
            if (!(pp instanceof Dp.j)) throw new TypeError("getTarget must return a Target.");
            return pp
          };
        return (0, Zp.Rb)(op) ? op.then(gp) : gp(op)
      }
      async _getTarget(pp) {
        (0, Zp.K)(this.kl instanceof Dp.h);
        const op = await this._getTargetValidated(pp);
        return this._emit("target", {
          target: op,
          request: pp,
          isRoot: pp.isRoot
        }), "canceled" === this.state ? await op._close() : this._rememberTarget(op), op
      }
      _rememberTarget(pp) {
        this._unfinalizedTargets.add(pp), pp.on("finalized", (() => this._unfinalizedTargets.delete(pp)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, Zp.K)(null !== this._initTarget), this._initTarget instanceof Dp.j) return this._initTarget;
        const pp = await this._initTarget();
        return "canceled" === this.state ? await pp._close() : this._rememberTarget(pp), pp
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.kl instanceof Dp.j) return this._emit("target", {
          target: this.kl,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.kl, this.kl;
        const pp = {
            path: this.kl.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          op = this._getTargetValidated(pp),
          gp = op => ("canceled" === this.state ? op._close() : this._rememberTarget(op), this._emit("target", {
            target: op,
            request: pp,
            isRoot: !0
          }), this._rootTarget = op, op);
        return (0, Zp.Rb)(op) ? this._rootTargetPromise = op.then(gp) : gp(op)
      }
      _getRootWriter(pp) {
        return this._rootWriterPromise ??= (async () => {
          const op = await this._getRootTarget(),
            gp = new ap.e(op, "boolean" === typeof pp ? pp : pp(op));
          return gp.start(), gp
        })()
      }
      addVideoTrack(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(pp instanceof Op.s)) throw new TypeError("source must be a VideoSource.");
        if (rp(op), void 0 !== op.rotation && ![0, 90, 180, 270].includes(op.rotation)) throw new TypeError(`Invalid video rotation: ${op.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== op.flip && "boolean" !== typeof op.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== op.transformationMatrix && (!Array.isArray(op.transformationMatrix) || 9 !== op.transformationMatrix.length || !op.transformationMatrix.every((pp => Number.isFinite(pp))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== op.frameRate && (!Number.isFinite(op.frameRate) || op.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${op.frameRate}. Must be a positive number.`);
        if (void 0 !== op.hasOnlyKeyPackets && "boolean" !== typeof op.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== op.canBeTransparent && "boolean" !== typeof op.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== op.decoderConfig && (0, lp._)({
            decoderConfig: op.decoderConfig
          }, pp._codec), void 0 !== op.primingPacket) {
          if (!(op.primingPacket instanceof Ip.b)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === op.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const gp = {
          ...op
        };
        return gp.group ??= this.defaultTrackGroup, this._addTrack(new qp(this.tracks.length + 1, this, pp, gp))
      }
      addAudioTrack(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(pp instanceof Op.e)) throw new TypeError("source must be an AudioSource.");
        if (rp(op), void 0 !== op.decoderConfig && (0, lp.V)({
            decoderConfig: op.decoderConfig
          }, pp._codec), void 0 !== op.primingPacket) {
          if (!(op.primingPacket instanceof Ip.b)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === op.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const gp = {
          ...op
        };
        return gp.group ??= this.defaultTrackGroup, this._addTrack(new Cp(this.tracks.length + 1, this, pp, gp))
      }
      addSubtitleTrack(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(pp instanceof Op.o)) throw new TypeError("source must be a SubtitleSource.");
        rp(op);
        const gp = {
          ...op
        };
        return gp.group ??= this.defaultTrackGroup, this._addTrack(new ip(this.tracks.length + 1, this, pp, gp))
      }
      setMetadataTags(pp) {
        if ((0, Tp.o)(pp), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = pp
      }
      _addTrack(pp) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (pp.source._connectedTrack) throw new Error("Source is already used for a track.");
        const op = this.format.getSupportedTrackCounts(),
          gp = this.tracks.reduce(((op, gp) => op + (gp.type === pp.type ? 1 : 0)), 0),
          Zp = op[pp.type].max;
        if (gp === Zp) throw new Error(0 === Zp ? `${this.format._name} does not support ${pp.type} tracks.` : `${this.format._name} does not support more than ${Zp} ${pp.type} track` + (1 === Zp ? "" : "s") + ".");
        const Tp = op.total.max;
        if (this.tracks.length === Tp) throw new Error(`${this.format._name} does not support more than ${Tp} tracks` + (1 === Tp ? "" : "s") + " in total.");
        if (pp.isVideoTrack()) {
          const op = this.format.getSupportedVideoCodecs();
          if (0 === op.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(pp.source._codec));
          if (!op.includes(pp.source._codec)) throw new Error(`Codec '${pp.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${op.map((pp=>`'${pp}'`)).join(", ")}.` + this.format._codecUnsupportedHint(pp.source._codec))
        } else if (pp.isAudioTrack()) {
          const op = this.format.getSupportedAudioCodecs();
          if (0 === op.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(pp.source._codec));
          if (!op.includes(pp.source._codec)) throw new Error(`Codec '${pp.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${op.map((pp=>`'${pp}'`)).join(", ")}.` + this.format._codecUnsupportedHint(pp.source._codec))
        } else if (pp.isSubtitleTrack()) {
          const op = this.format.getSupportedSubtitleCodecs();
          if (0 === op.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(pp.source._codec));
          if (!op.includes(pp.source._codec)) throw new Error(`Codec '${pp.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${op.map((pp=>`'${pp}'`)).join(", ")}.` + this.format._codecUnsupportedHint(pp.source._codec))
        }
        return this.tracks.push(pp), pp.source._connectedTrack = pp, pp
      }
      hasEnoughTracks() {
        const pp = this.format.getSupportedTrackCounts();
        for (const gp of bp) {
          if (this.tracks.reduce(((pp, op) => pp + (op.type === gp ? 1 : 0)), 0) < pp[gp].min) return !1
        }
        const op = pp.total.min;
        return !(this.tracks.length < op)
      }
      async start() {
        const pp = this.format.getSupportedTrackCounts();
        for (const gp of bp) {
          const op = this.tracks.reduce(((pp, op) => pp + (op.type === gp ? 1 : 0)), 0),
            Zp = pp[gp].min;
          if (op < Zp) throw new Error(Zp === pp[gp].max ? `${this.format._name} requires exactly ${Zp} ${gp} track${1===Zp?"":"s"}.` : `${this.format._name} requires at least ${Zp} ${gp} track${1===Zp?"":"s"}.`)
        }
        const op = pp.total.min;
        if (this.tracks.length < op) throw new Error(op === pp.total.max ? `${this.format._name} requires exactly ${op} track` + (1 === op ? "" : "s") + "." : `${this.format._name} requires at least ${op} track` + (1 === op ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (Bp.c._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const pp = this._mutex.acquire();
          try {
            await this._muxer.start();
            const pp = this.tracks.map((pp => pp.source._start()));
            await Promise.all(pp)
          } finally {
            (await pp)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const pp = await this._mutex.acquire();
          try {
            const pp = this.tracks.map((pp => pp.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(pp), await Promise.all([...this._unfinalizedTargets].map((pp => pp._close()))), this._unfinalizedTargets.clear()
          } finally {
            pp()
          }
        })() : void("finalized" === this.state && Bp.c._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (Bp.c._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const pp = await this._mutex.acquire();
          try {
            const pp = this.tracks.map((pp => pp.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(pp), await this._muxer.finalize(), this._rootWriterPromise) {
              const pp = await this._rootWriterPromise;
              pp.finalized || (await pp.flush(), await pp.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (op) {
            throw this.state = "canceled", op
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((pp => pp._close().catch((() => {}))))), this._unfinalizedTargets.clear(), pp()
          }
        })()
      }
    }
  },
  42027: (pp, op, gp) => {
    gp.d(op, {
      b: () => zp,
      c: () => Tp
    });
    var Zp = gp(41933);
    const Tp = new Uint8Array(0);
    class zp {
      constructor(pp, op, gp, Zp) {
        let zp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          Op = arguments.length > 5 ? arguments[5] : void 0,
          Dp = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = pp, this.type = op, this.timestamp = gp, this.duration = Zp, this.sequenceNumber = zp, pp === Tp && void 0 === Op) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === Op && (Op = pp.byteLength), !(pp instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== op && "delta" !== op) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(gp)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(Zp) || Zp < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(zp)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(Op) || Op < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== Dp && ("object" !== typeof Dp || !Dp)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== Dp?.alpha && !(Dp.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== Dp?.alphaByteLength && (!Number.isInteger(Dp.alphaByteLength) || Dp.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = Op, this.sideData = Dp ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === Tp
      }
      get microsecondTimestamp() {
        return Math.trunc(Zp.s * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Zp.s * this.duration)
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
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: pp,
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
      static fromEncodedChunk(pp, op) {
        if (!(pp instanceof EncodedVideoChunk || pp instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const gp = new Uint8Array(pp.byteLength);
        return pp.copyTo(gp), new zp(gp, pp.type, pp.timestamp / 1e6, (pp.duration ?? 0) / 1e6, void 0, void 0, op)
      }
      clone(pp) {
        if (void 0 !== pp && ("object" !== typeof pp || null === pp)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== pp?.data && !(pp.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== pp?.type && "key" !== pp.type && "delta" !== pp.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== pp?.timestamp && !Number.isFinite(pp.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== pp?.duration && !Number.isFinite(pp.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== pp?.sequenceNumber && !Number.isFinite(pp.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== pp?.sideData && ("object" !== typeof pp.sideData || null === pp.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new zp(pp?.data ?? this.data, pp?.type ?? this.type, pp?.timestamp ?? this.timestamp, pp?.duration ?? this.duration, pp?.sequenceNumber ?? this.sequenceNumber, this.byteLength, pp?.sideData ?? this.sideData)
      }
    }
  },
  42041: (pp, op, gp) => {
    gp.d(op, {
      b: () => Mp,
      c: () => jp,
      f: () => Pp,
      i: () => Gp,
      j: () => vp
    });
    var Zp = gp(41933),
      Tp = gp(41985),
      zp = function(pp, op, gp) {
        if (null !== op && void 0 !== op) {
          if ("object" !== typeof op && "function" !== typeof op) throw new TypeError("Object expected.");
          var Zp, Tp;
          if (gp) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            Zp = op[Symbol.asyncDispose]
          }
          if (void 0 === Zp) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            Zp = op[Symbol.dispose], gp && (Tp = Zp)
          }
          if ("function" !== typeof Zp) throw new TypeError("Object not disposable.");
          Tp && (Zp = function() {
            try {
              Tp.call(this)
            } catch (pp) {
              return Promise.reject(pp)
            }
          }), pp.stack.push({
            value: op,
            dispose: Zp,
            async: gp
          })
        } else gp && pp.stack.push({
          async: !0
        });
        return op
      },
      Op = function(pp) {
        return function(op) {
          function gp(gp) {
            op.error = op.hasError ? new pp(gp, op.error, "An error was suppressed during disposal.") : gp, op.hasError = !0
          }
          var Zp, Tp = 0;
          return function pp() {
            for (; Zp = op.stack.pop();) try {
              if (!Zp.async && 1 === Tp) return Tp = 0, op.stack.push(Zp), Promise.resolve().then(pp);
              if (Zp.dispose) {
                var zp = Zp.dispose.call(Zp.value);
                if (Zp.async) return Tp |= 2, Promise.resolve(zp).then(pp, (function(op) {
                  return gp(op), pp()
                }))
              } else Tp |= 1
            } catch (Op) {
              gp(Op)
            }
            if (1 === Tp) return op.hasError ? Promise.reject(op.error) : Promise.resolve();
            if (op.hasError) throw op.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(pp, op, gp) {
        var Zp = new Error(gp);
        return Zp.name = "SuppressedError", Zp.error = pp, Zp.suppressed = op, Zp
      });
    (0, Zp.uc)();
    let Dp = -1 / 0,
      ap = -1 / 0,
      Bp = null;
    "undefined" !== typeof FinalizationRegistry && (Bp = new FinalizationRegistry((pp => {
      const op = performance.now();
      "video" === pp.type ? (op - Dp >= 1e3 && (Tp.c._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), Dp = op), "undefined" !== typeof VideoFrame && pp.data instanceof VideoFrame && pp.data.close()) : (op - ap >= 1e3 && (Tp.c._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), ap = op), "undefined" !== typeof AudioData && pp.data instanceof AudioData && pp.data.close())
    })));
    class Ip {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const lp = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      bp = new Set(lp);
    class jp {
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
        return Math.trunc(Zp.s * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Zp.s * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(pp, op) {
        if (this._closed = !1, pp instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && pp instanceof SharedArrayBuffer || ArrayBuffer.isView(pp)) {
          if (!op || "object" !== typeof op) throw new TypeError("init must be an object.");
          if (void 0 === op.format || !bp.has(op.format)) throw new TypeError("init.format must be one of: " + lp.join(", "));
          if (!Number.isInteger(op.codedWidth) || op.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(op.codedHeight) || op.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== op.rotation && ![0, 90, 180, 270].includes(op.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== op.flip && "boolean" !== typeof op.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(op.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== op.duration && (!Number.isFinite(op.duration) || op.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== op.layout) {
            if (!Array.isArray(op.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const pp of op.layout) {
              if (!pp || "object" !== typeof pp || Array.isArray(pp)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(pp.offset) || pp.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(pp.stride) || pp.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== op.visibleRect && (0, Zp.rd)(op.visibleRect, "init.visibleRect"), void 0 !== op.displayWidth && (!Number.isInteger(op.displayWidth) || op.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== op.displayHeight && (!Number.isInteger(op.displayHeight) || op.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== op.displayWidth !== (void 0 !== op.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = op.format, this.rotation = op.rotation ?? 0, this.flip = op.flip ?? !1, this.timestamp = op.timestamp, this.duration = op.duration ?? 0;
          const gp = op.layout ?? Rp(op.format, op.codedWidth, op.codedHeight);
          let Tp = op.colorSpace ?? null;
          null === Tp && (Tp = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: op.visibleRect?.left ?? 0,
            top: op.visibleRect?.top ?? 0,
            width: op.visibleRect?.width ?? op.codedWidth,
            height: op.visibleRect?.height ?? op.codedHeight
          }, void 0 !== op.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? op.displayWidth : op.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? op.displayHeight : op.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = op._doNotCopy ? (0, Zp.ld)(pp) : (0, Zp.ld)(pp).slice(), this._layout = gp, this.colorSpace = new rp(Tp)
        } else if ("undefined" !== typeof VideoFrame && pp instanceof VideoFrame) {
          if (void 0 !== op?.rotation && ![0, 90, 180, 270].includes(op.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== op?.flip && "boolean" !== typeof op.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== op?.timestamp && !Number.isFinite(op?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== op?.duration && (!Number.isFinite(op.duration) || op.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== op?.visibleRect && (0, Zp.rd)(op.visibleRect, "init.visibleRect"), this._data = pp, this._layout = null, this.format = pp.format, this.visibleRect = {
            left: pp.visibleRect?.x ?? 0,
            top: pp.visibleRect?.y ?? 0,
            width: pp.visibleRect?.width ?? pp.codedWidth,
            height: pp.visibleRect?.height ?? pp.codedHeight
          }, this.rotation = op?.rotation ?? 0, this.flip = op?.flip ?? !1, this.squarePixelWidth = pp.displayWidth, this.squarePixelHeight = pp.displayHeight, this.timestamp = op?.timestamp ?? pp.timestamp / 1e6, this.duration = op?.duration ?? (pp.duration ?? 0) / 1e6, this.colorSpace = new rp(pp.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && pp instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && pp instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && pp instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && pp instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && pp instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && pp instanceof OffscreenCanvas) {
          if (!op || "object" !== typeof op) throw new TypeError("init must be an object.");
          if (void 0 !== op.rotation && ![0, 90, 180, 270].includes(op.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== op.flip && "boolean" !== typeof op.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(op.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== op.duration && (!Number.isFinite(op.duration) || op.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== op.visibleRect && (0, Zp.rd)(op.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new jp(new VideoFrame(pp, {
            timestamp: Math.trunc(op.timestamp * Zp.s),
            duration: Math.trunc((op.duration ?? 0) * Zp.s) || void 0,
            visibleRect: op.visibleRect && {
              x: op.visibleRect.left,
              y: op.visibleRect.top,
              width: op.visibleRect.width,
              height: op.visibleRect.height
            }
          }), op);
          let gp = 0,
            Tp = 0;
          if ("naturalWidth" in pp ? (gp = pp.naturalWidth, Tp = pp.naturalHeight) : "videoWidth" in pp ? (gp = pp.videoWidth, Tp = pp.videoHeight) : "width" in pp && (gp = Number(pp.width), Tp = Number(pp.height)), !gp || !Tp) throw new TypeError("Could not determine dimensions.");
          const zp = op.visibleRect ?? {
              left: 0,
              top: 0,
              width: gp,
              height: Tp
            },
            Op = new OffscreenCanvas(zp.width, zp.height),
            Dp = Op.getContext("2d", {
              alpha: (0, Zp.Bb)(),
              willReadFrequently: !0
            });
          if (!Dp) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          Dp.drawImage(pp, -zp.left, -zp.top), this._data = Op, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: zp.width,
            height: zp.height
          }, this.squarePixelWidth = zp.width, this.squarePixelHeight = zp.height, this.rotation = op.rotation ?? 0, this.flip = op.flip ?? !1, this.timestamp = op.timestamp, this.duration = op.duration ?? 0, this.colorSpace = new rp({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(pp instanceof Ip)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!op || "object" !== typeof op) throw new TypeError("init must be an object.");
          if (void 0 !== op.rotation && ![0, 90, 180, 270].includes(op.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== op.flip && "boolean" !== typeof op.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(op.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== op.duration && (!Number.isFinite(op.duration) || op.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = pp, pp._referenceCount++, this.format = pp.getFormat(), null !== this.format && !lp.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: pp.getCodedWidth(),
              height: pp.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = pp.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = pp.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = op.rotation ?? 0, this.flip = op.flip ?? !1, this.timestamp = op.timestamp, this.duration = op.duration ?? 0, this.colorSpace = pp.getColorSpace()
        }
        this.encodeOptions = op?.encodeOptions ?? {}, this.pixelAspectRatio = (0, Zp.ad)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), Bp?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, Zp.K)(null !== this._data), this._data instanceof Ip ? new jp(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : dp(this._data) ? new jp(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, Zp.K)(this._layout), new jp(this._data, {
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
        })) : new jp(this._data, {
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
        this._closed || (Bp?.unregister(this), this._data instanceof Ip ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : dp(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (Sp(pp), this._closed) throw new Error("VideoSample is closed.");
        if (null == (pp.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (dp(this._data)) return this._data.allocationSize(pp);
        return Ap(this, pp).allocationSize
      }
      async copyTo(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, Zp.tb)(pp)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (Sp(op), this._closed) throw new Error("VideoSample is closed.");
        if (null == (op.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, Zp.K)(null !== this._data), dp(this._data)) return this._data.copyTo(pp, op);
        if (op.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(op.format)) {
          if (!(this._data instanceof Ip)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const gp = this.toVideoFrame(),
              Zp = await gp.copyTo(pp, op);
            return gp.close(), Zp
          } {
            const gp = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const Zp = zp(gp, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, op.colorSpace ?? "srgb"), !1);
              if (!(Zp instanceof jp)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(Zp.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${Zp.format}' instead.`);
              return await Zp.copyTo(pp, op)
            } catch (bp) {
              gp.error = bp, gp.hasError = !0
            } finally {
              Op(gp)
            }
          }
        }
        const gp = Ap(this, op);
        (0, Zp.K)(this.format);
        const Tp = (0, Zp.ld)(pp);
        if (Tp.byteLength < gp.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${gp.allocationSize}, Available: ${Tp.byteLength}`);
        const Dp = Fp(this.format);
        let ap;
        if (this._data instanceof Ip) {
          let pp = this._data.getDataPlanes();
          if ((0, Zp.Rb)(pp) && (pp = await pp), !Array.isArray(pp) || pp.some((pp => !(pp.data instanceof Uint8Array) || !Number.isInteger(pp.stride) || pp.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          ap = pp
        } else if (this._data instanceof Uint8Array)(0, Zp.K)(this._layout), (0, Zp.K)(this._layout.length === Dp.length), ap = this._layout.map(((pp, op) => {
          const gp = Math.ceil(this.codedHeight / Dp[op].heightDivisor);
          return {
            data: this._data.subarray(pp.offset, pp.offset + pp.stride * gp),
            stride: pp.stride
          }
        }));
        else {
          const pp = this._data.getContext("2d");
          (0, Zp.K)(pp);
          const op = pp.getImageData(0, 0, this.codedWidth, this.codedHeight);
          ap = [{
            data: (0, Zp.ld)(op.data),
            stride: 4 * this.codedWidth
          }]
        }
        const Bp = [],
          lp = Dp.length;
        for (let Zp = 0; Zp < lp; Zp++) {
          const pp = gp.computedLayouts[Zp],
            op = ap[Zp].stride,
            zp = ap[Zp].data;
          let Op = pp.sourceTop * op;
          Op += pp.sourceLeftBytes;
          let Dp = pp.destinationOffset;
          const Ip = pp.sourceWidthBytes,
            lp = {
              offset: Dp,
              stride: pp.destinationStride
            };
          for (let gp = 0; gp < pp.sourceHeight; gp++) {
            if (Op + Ip > zp.byteLength) throw new Error("Source buffer OOB read.");
            if (Dp + Ip > Tp.byteLength) throw new Error("Destination buffer OOB write.");
            const gp = zp.subarray(Op, Op + Ip);
            Tp.set(gp, Dp), Op += op, Dp += pp.destinationStride
          }
          Bp.push(lp)
        }
        if (void 0 !== op.format) {
          const pp = this.format.startsWith("RGB") !== op.format.startsWith("RGB"),
            Zp = this.format.includes("X") && op.format.includes("A");
          if (pp || Zp)
            for (let op = 0; op < gp.allocationSize; op += 4) {
              if (pp) {
                const pp = Tp[op],
                  gp = Tp[op + 2];
                Tp[op] = gp, Tp[op + 2] = pp
              }
              Zp && (Tp[op + 3] = 255)
            }
        }
        return Bp
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, Zp.K)(null !== this._data), this._data instanceof Ip) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const pp = this._data.getDataPlanes();
          if ((0, Zp.Rb)(pp)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const op = pp.reduce(((pp, op) => pp + op.data.byteLength), 0),
            gp = new Uint8Array(op);
          let Tp = 0;
          const zp = [];
          for (const Zp of pp) gp.set(Zp.data, Tp), zp.push(Tp), Tp += Zp.data.byteLength;
          return new VideoFrame(gp, {
            format: this.format,
            layout: pp.map(((pp, op) => ({
              offset: zp[op],
              stride: pp.stride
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
        return dp(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, Zp.K)(this._layout), new VideoFrame(this._data, {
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
      draw(pp, op, gp, Zp, Tp, zp, Op, Dp, ap) {
        let Bp = 0,
          Ip = 0,
          lp = this.displayWidth,
          bp = this.displayHeight,
          jp = 0,
          qp = 0,
          Cp = this.displayWidth,
          ip = this.displayHeight;
        if (void 0 !== zp ? (Bp = op, Ip = gp, lp = Zp, bp = Tp, jp = zp, qp = Op, void 0 !== Dp ? (Cp = Dp, ip = ap) : (Cp = lp, ip = bp)) : (jp = op, qp = gp, void 0 !== Zp && (Cp = Zp, ip = Tp)), !("undefined" !== typeof CanvasRenderingContext2D && pp instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && pp instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(Bp)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(Ip)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(lp) || lp < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(bp) || bp < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(jp)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(qp)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(Cp) || Cp < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(ip) || ip < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: Bp,
          sy: Ip,
          sWidth: lp,
          sHeight: bp
        } = this._unmapSourceRegion(Bp, Ip, lp, bp, this.rotation, this.flip));
        const Up = this.toCanvasImageSource();
        pp.save();
        const rp = jp + Cp / 2,
          dp = qp + ip / 2;
        pp.translate(rp, dp), this.flip && pp.scale(-1, 1), pp.rotate(this.rotation * Math.PI / 180);
        const Vp = this.rotation % 180 === 0 ? 1 : Cp / ip;
        pp.scale(1 / Vp, Vp), pp.drawImage(Up, Bp, Ip, lp, bp, -Cp / 2, -ip / 2, Cp, ip), pp.restore()
      }
      drawWithFit(pp, op) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && pp instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && pp instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!op || "object" !== typeof op) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(op.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== op.rotation && ![0, 90, 180, 270].includes(op.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== op.flip && "boolean" !== typeof op.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== op.crop && vp(op.crop, "options.");
        const gp = pp.canvas.width,
          Zp = pp.canvas.height,
          Tp = op.rotation ?? this.rotation,
          zp = op.flip ?? this.flip,
          [Op, Dp] = Tp % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let ap, Bp, Ip, lp, bp = op.crop;
        bp && (bp = Vp(bp, Op, Dp));
        const {
          sx: jp,
          sy: qp,
          sWidth: Cp,
          sHeight: ip
        } = this._unmapSourceRegion(op.crop?.left ?? 0, op.crop?.top ?? 0, op.crop?.width ?? Op, op.crop?.height ?? Dp, Tp, zp);
        if ("fill" === op.fit) ap = 0, Bp = 0, Ip = gp, lp = Zp;
        else {
          const [pp, Tp] = op.crop ? [op.crop.width, op.crop.height] : [Op, Dp], zp = "contain" === op.fit ? Math.min(gp / pp, Zp / Tp) : Math.max(gp / pp, Zp / Tp);
          Ip = pp * zp, lp = Tp * zp, ap = (gp - Ip) / 2, Bp = (Zp - lp) / 2
        }
        pp.save();
        const Up = Tp % 180 === 0 ? 1 : Ip / lp;
        pp.translate(gp / 2, Zp / 2), zp && pp.scale(-1, 1), pp.rotate(Tp * Math.PI / 180), pp.scale(1 / Up, Up), pp.translate(-gp / 2, -Zp / 2), pp.drawImage(this.toCanvasImageSource(), jp, qp, Cp, ip, ap, Bp, Ip, lp), pp.restore()
      }
      _unmapSourceRegion(pp, op, gp, Zp, Tp, zp) {
        if (zp) {
          pp = (Tp % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - pp - gp
        }
        return 90 === Tp ? [pp, op, gp, Zp] = [op, this.squarePixelHeight - pp - gp, Zp, gp] : 180 === Tp ? [pp, op] = [this.squarePixelWidth - pp - gp, this.squarePixelHeight - op - Zp] : 270 === Tp && ([pp, op, gp, Zp] = [this.squarePixelWidth - op - Zp, pp, Zp, gp]), {
          sx: pp,
          sy: op,
          sWidth: gp,
          sHeight: Zp
        }
      }
      _drawWithFitAndMipmapping(pp, op, gp) {
        const Zp = pp.width,
          Tp = pp.height,
          [zp, Op] = gp.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          Dp = gp.crop ? gp.crop.width : zp,
          ap = gp.crop ? gp.crop.height : Op;
        let Bp = 0;
        2 * Zp < Dp && 2 * Tp < ap && (Bp = Math.floor(Math.log2(Math.min(Dp / Zp, ap / Tp))));
        const Ip = Zp * 2 ** Bp,
          lp = Tp * 2 ** Bp,
          {
            canvas: bp,
            context: jp,
            isNew: qp
          } = Bp > 0 ? Up(Ip, lp) : {
            canvas: pp,
            context: op,
            isNew: gp.targetIsFresh
          };
        jp.imageSmoothingQuality = "high", gp.fillBlack ? (jp.fillStyle = "black", jp.fillRect(0, 0, Ip, lp)) : qp || jp.clearRect(0, 0, Ip, lp), this.drawWithFit(jp, {
          fit: gp.fit,
          rotation: gp.rotation,
          flip: gp.flip,
          crop: gp.crop
        }), jp.globalCompositeOperation = "copy";
        for (let Cp = Bp; Cp > 1; Cp--) {
          const pp = Zp * 2 ** Cp,
            op = Tp * 2 ** Cp;
          jp.drawImage(bp, 0, 0, pp, op, 0, 0, pp / 2, op / 2)
        }
        jp.globalCompositeOperation = "source-over", Bp > 0 && (op.imageSmoothingQuality = "high", op.globalCompositeOperation = "copy", op.drawImage(bp, 0, 0, 2 * Zp, 2 * Tp, 0, 0, Zp, Tp), op.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, Zp.K)(null !== this._data), this._data instanceof Ip || this._data instanceof Uint8Array) {
          const pp = this.toVideoFrame();
          return queueMicrotask((() => pp.close())), pp
        }
        return this._data
      }
      async transform(pp) {
        if (!pp || "object" !== typeof pp) throw new TypeError("options must be an object.");
        if (void 0 !== pp.width && (!Number.isInteger(pp.width) || pp.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== pp.height && (!Number.isInteger(pp.height) || pp.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== pp.roundDimensionsTo && (!Number.isInteger(pp.roundDimensionsTo) || pp.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== pp.fit && !["fill", "contain", "cover"].includes(pp.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== pp.width && void 0 !== pp.height && void 0 === pp.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== pp.rotate && ![0, 90, 180, 270].includes(pp.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== pp.flip && "boolean" !== typeof pp.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== pp.crop && vp(pp.crop, "options."), void 0 !== pp.alpha && !["keep", "discard"].includes(pp.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: op,
          flip: gp
        } = (0, Zp.ab)(this.rotation, this.flip, pp.rotate ?? 0, pp.flip ?? !1), [Tp, zp] = op % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let Op = pp.crop;
        Op && (Op = Vp(Op, Tp, zp));
        const Dp = Op ? Op.width : Tp,
          ap = Op ? Op.height : zp,
          Bp = Dp / ap;
        let Ip, lp;
        void 0 !== pp.width && void 0 === pp.height ? (Ip = pp.width, lp = Ip / Bp) : void 0 === pp.width && void 0 !== pp.height ? (lp = pp.height, Ip = lp * Bp) : void 0 !== pp.width && void 0 !== pp.height ? (Ip = pp.width, lp = pp.height) : (Ip = Dp, lp = ap), Ip = (0, Zp.Oc)(Ip, pp.roundDimensionsTo ?? 1), lp = (0, Zp.Oc)(lp, pp.roundDimensionsTo ?? 1);
        const bp = {
          width: Ip,
          height: lp,
          fit: pp.fit ?? "fill",
          rotation: op,
          flip: gp,
          crop: Op ?? {
            left: 0,
            top: 0,
            width: Tp,
            height: zp
          },
          alpha: pp.alpha ?? "keep"
        };
        for (const jp of qp) {
          let pp = jp(this, bp);
          if ((0, Zp.Rb)(pp) && (pp = await pp), null !== pp) return pp
        }
        const {
          canvas: Cp,
          context: ip,
          isNew: rp
        } = Up(bp.width, bp.height);
        return this._drawWithFitAndMipmapping(Cp, ip, {
          fit: bp.fit,
          rotation: bp.rotation,
          flip: bp.flip,
          crop: bp.crop,
          targetIsFresh: rp,
          fillBlack: "discard" === bp.alpha
        }), new jp(Cp, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(pp) {
        if (![0, 90, 180, 270].includes(pp)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = pp
      }
      setFlip(pp) {
        if ("boolean" !== typeof pp) throw new TypeError("newFlip must be a boolean.");
        this.flip = pp
      }
      setTimestamp(pp) {
        if (!Number.isFinite(pp)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = pp
      }
      setDuration(pp) {
        if (!Number.isFinite(pp) || pp < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = pp
      }
      setEncodeOptions(pp) {
        if (!pp || "object" !== typeof pp) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = pp
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const qp = [],
      Cp = [];
    let ip = 0;
    const Up = (pp, op) => {
      for (const Zp of Cp)
        if (Zp.canvas.width === pp && Zp.canvas.height === op) return Zp.age = ip++, {
          canvas: Zp.canvas,
          context: Zp.context,
          isNew: !1
        };
      let gp;
      if ("undefined" !== typeof OffscreenCanvas) gp = new OffscreenCanvas(pp, op);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        gp = document.createElement("canvas"), gp.width = pp, gp.height = op
      }
      const Tp = gp.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!Tp) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return Cp.length >= 3 && Cp.splice((0, Zp.C)(Cp, (pp => pp.age)), 1), Cp.push({
        canvas: gp,
        context: Tp,
        age: ip++
      }), {
        canvas: gp,
        context: Tp,
        isNew: !0
      }
    };
    class rp {
      constructor(pp) {
        if (void 0 !== pp) {
          if (!pp || "object" !== typeof pp) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const op = Object.keys(Zp.d);
          if (null != pp.primaries && !op.includes(pp.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${op.join(", ")}.`);
          const gp = Object.keys(Zp.w);
          if (null != pp.transfer && !gp.includes(pp.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${gp.join(", ")}.`);
          const Tp = Object.keys(Zp.l);
          if (null != pp.matrix && !Tp.includes(pp.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${Tp.join(", ")}.`);
          if (null != pp.fullRange && "boolean" !== typeof pp.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = pp?.primaries ?? null, this.transfer = pp?.transfer ?? null, this.matrix = pp?.matrix ?? null, this.fullRange = pp?.fullRange ?? null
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
    const dp = pp => "undefined" !== typeof VideoFrame && pp instanceof VideoFrame,
      Vp = (pp, op, gp) => {
        const Tp = Math.min(pp.left, op),
          zp = Math.min(pp.top, gp),
          Op = Math.min(pp.width, op - Tp),
          Dp = Math.min(pp.height, gp - zp);
        return (0, Zp.K)(Op >= 0), (0, Zp.K)(Dp >= 0), {
          left: Tp,
          top: zp,
          width: Op,
          height: Dp
        }
      },
      vp = (pp, op) => {
        if (!pp || "object" !== typeof pp) throw new TypeError(op + "crop, when provided, must be an object.");
        if (!Number.isInteger(pp.left) || pp.left < 0) throw new TypeError(op + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(pp.top) || pp.top < 0) throw new TypeError(op + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(pp.width) || pp.width < 0) throw new TypeError(op + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(pp.height) || pp.height < 0) throw new TypeError(op + "crop.height must be a non-negative integer.")
      },
      Sp = pp => {
        if (!pp || "object" !== typeof pp) throw new TypeError("options must be an object.");
        if (void 0 !== pp.colorSpace && !["display-p3", "srgb"].includes(pp.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== pp.format && "string" !== typeof pp.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== pp.layout) {
          if (!Array.isArray(pp.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const op of pp.layout) {
            if (!op || "object" !== typeof op) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(op.offset) || op.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(op.stride) || op.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== pp.rect) {
          if (!pp.rect || "object" !== typeof pp.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== pp.rect.x && (!Number.isInteger(pp.rect.x) || pp.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== pp.rect.y && (!Number.isInteger(pp.rect.y) || pp.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== pp.rect.width && (!Number.isInteger(pp.rect.width) || pp.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== pp.rect.height && (!Number.isInteger(pp.rect.height) || pp.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      Rp = (pp, op, gp) => {
        const Zp = Fp(pp),
          Tp = [];
        let zp = 0;
        for (const Op of Zp) {
          const pp = Math.ceil(op / Op.widthDivisor),
            Zp = Math.ceil(gp / Op.heightDivisor),
            Dp = pp * Op.sampleBytes,
            ap = Dp * Zp;
          Tp.push({
            offset: zp,
            stride: Dp
          }), zp += ap
        }
        return Tp
      },
      Fp = pp => {
        const op = (pp, op, gp, Zp, Tp) => {
          const zp = [{
            sampleBytes: pp,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: op,
            widthDivisor: gp,
            heightDivisor: Zp
          }, {
            sampleBytes: op,
            widthDivisor: gp,
            heightDivisor: Zp
          }];
          return Tp && zp.push({
            sampleBytes: pp,
            widthDivisor: 1,
            heightDivisor: 1
          }), zp
        };
        switch (pp) {
          case "I420":
            return op(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return op(2, 2, 2, 2, !1);
          case "I420A":
            return op(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return op(2, 2, 2, 2, !0);
          case "I422":
            return op(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return op(2, 2, 2, 1, !1);
          case "I422A":
            return op(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return op(2, 2, 2, 1, !0);
          case "I444":
            return op(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return op(2, 2, 1, 1, !1);
          case "I444A":
            return op(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return op(2, 2, 1, 1, !0);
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
            (0, Zp.G)(pp), (0, Zp.K)(!1)
        }
      },
      Ap = (pp, op) => {
        const gp = {
            left: 0,
            top: 0,
            width: pp.codedWidth,
            height: pp.codedHeight
          },
          Zp = op.rect,
          Tp = yp(gp, Zp, pp.codedWidth, pp.codedHeight, pp.format),
          zp = op.layout;
        let Op;
        if (op.format && op.format !== pp.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(op.format)) throw new Error("NotSupportedError: Invalid destination format.");
          Op = op.format
        } else Op = pp.format;
        return Jp(Tp, Op, zp)
      },
      yp = (pp, op, gp, Zp, Tp) => {
        const zp = {
          ...pp
        };
        if (void 0 !== op) {
          if (0 === op.width || 0 === op.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((op.x || 0) + (op.width || 0) > gp) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((op.y || 0) + (op.height || 0) > Zp) throw new TypeError("visibleRect exceeds codedHeight.");
          zp.x = op.x || 0, zp.y = op.y || 0, zp.width = op.width || 0, zp.height = op.height || 0
        }
        if (!sp(Tp, zp)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return zp
      },
      sp = (pp, op) => {
        if (null === pp) return !0;
        const gp = Fp(pp);
        for (let Zp = 0; Zp < gp.length; Zp++) {
          const pp = gp[Zp],
            Tp = pp.widthDivisor,
            zp = pp.heightDivisor;
          if ((op.x || 0) % Tp !== 0) return !1;
          if ((op.y || 0) % zp !== 0) return !1
        }
        return !0
      },
      Jp = (pp, op, gp) => {
        const Zp = Fp(op),
          Tp = Zp.length;
        if (void 0 !== gp && gp.length !== Tp) throw new TypeError(`Layout must have ${Tp} planes.`);
        let zp = 0;
        const Op = [],
          Dp = [];
        for (let ap = 0; ap < Tp; ap++) {
          const op = Zp[ap],
            Tp = op.sampleBytes,
            Bp = op.widthDivisor,
            Ip = op.heightDivisor,
            lp = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (lp.sourceTop = Math.ceil(Math.trunc(pp.y || 0) / Ip), lp.sourceHeight = Math.ceil(Math.trunc(pp.height || 0) / Ip), lp.sourceLeftBytes = Math.floor(Math.trunc(pp.x || 0) / Bp) * Tp, lp.sourceWidthBytes = Math.floor(Math.trunc(pp.width || 0) / Bp) * Tp, void 0 !== gp) {
            const pp = gp[ap];
            if (pp.stride < lp.sourceWidthBytes) throw new TypeError(`Stride for plane ${ap} is too small.`);
            lp.destinationOffset = pp.offset, lp.destinationStride = pp.stride
          } else lp.destinationOffset = zp, lp.destinationStride = lp.sourceWidthBytes;
          const bp = lp.destinationStride * lp.sourceHeight + lp.destinationOffset;
          if (bp > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          Dp.push(bp), zp = Math.max(zp, bp);
          for (let pp = 0; pp < ap; pp++) {
            const op = Op[pp];
            if (!(Dp[ap] <= op.destinationOffset || Dp[pp] <= lp.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          Op.push(lp)
        }
        return {
          allocationSize: zp,
          computedLayouts: Op
        }
      },
      Lp = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class kp {
      constructor() {
        this._referenceCount = 0
      }
    }
    class Mp {
      get microsecondTimestamp() {
        return Math.trunc(Zp.s * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Zp.s * this.duration)
      }
      constructor(pp) {
        if (this._closed = !1, cp(pp)) {
          if (null === pp.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = pp, this.format = pp.format, this.sampleRate = pp.sampleRate, this.numberOfFrames = pp.numberOfFrames, this.numberOfChannels = pp.numberOfChannels, this.timestamp = pp.timestamp / 1e6, this.duration = pp.numberOfFrames / pp.sampleRate
        } else if (pp instanceof kp) {
          if (this._data = pp, pp._referenceCount++, this.format = pp.getFormat(), !Lp.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = pp.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = pp.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = pp.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = pp.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!pp || "object" !== typeof pp) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!Lp.has(pp.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(pp.sampleRate) || pp.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(pp.numberOfChannels) || 0 === pp.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(pp?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const op = pp.data.byteLength / (np(pp.format) * pp.numberOfChannels);
          if (!Number.isInteger(op)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let gp;
          if (this.format = pp.format, this.sampleRate = pp.sampleRate, this.numberOfFrames = op, this.numberOfChannels = pp.numberOfChannels, this.timestamp = pp.timestamp, this.duration = op / pp.sampleRate, pp.data instanceof ArrayBuffer) gp = new Uint8Array(pp.data);
          else {
            if (!ArrayBuffer.isView(pp.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            gp = new Uint8Array(pp.data.buffer, pp.data.byteOffset, pp.data.byteLength)
          }
          const Zp = this.numberOfFrames * this.numberOfChannels * np(this.format);
          if (gp.byteLength < Zp) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = gp
        }
        Bp?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(pp) {
        if (!pp || "object" !== typeof pp) throw new TypeError("options must be an object.");
        if (!Number.isInteger(pp.planeIndex) || pp.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== pp.format && !Lp.has(pp.format)) throw new TypeError("Invalid format.");
        if (void 0 !== pp.frameOffset && (!Number.isInteger(pp.frameOffset) || pp.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== pp.frameCount && (!Number.isInteger(pp.frameCount) || pp.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const op = pp.format ?? this.format,
          gp = pp.frameOffset ?? 0;
        if (gp >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const Zp = void 0 !== pp.frameCount ? pp.frameCount : this.numberOfFrames - gp;
        if (Zp > this.numberOfFrames - gp) throw new RangeError("frameCount out of range");
        const Tp = np(op),
          zp = Xp(op);
        if (zp && pp.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!zp && 0 !== pp.planeIndex) throw new RangeError("planeIndex out of range");
        return (zp ? Zp : Zp * this.numberOfChannels) * Tp
      }
      copyTo(pp, op) {
        if (!(0, Zp.tb)(pp)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!op || "object" !== typeof op) throw new TypeError("options must be an object.");
        if (!Number.isInteger(op.planeIndex) || op.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== op.format && !Lp.has(op.format)) throw new TypeError("Invalid format.");
        if (void 0 !== op.frameOffset && (!Number.isInteger(op.frameOffset) || op.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== op.frameCount && (!Number.isInteger(op.frameCount) || op.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: gp,
          frameCount: Tp,
          frameOffset: zp
        } = op;
        let {
          planeIndex: Op
        } = op, Dp = this.format;
        const ap = gp ?? this.format;
        if (!ap) throw new Error("Destination format not determined");
        const Bp = this.numberOfFrames,
          Ip = this.numberOfChannels,
          lp = zp ?? 0;
        if (lp >= Bp) throw new RangeError("frameOffset out of range");
        const bp = void 0 !== Tp ? Tp : Bp - lp;
        if (bp > Bp - lp) throw new RangeError("frameCount out of range");
        const jp = np(ap),
          qp = Xp(ap);
        if (qp && Op >= Ip) throw new RangeError("planeIndex out of range");
        if (!qp && 0 !== Op) throw new RangeError("planeIndex out of range");
        const Cp = (qp ? bp : bp * Ip) * jp;
        if (pp.byteLength < Cp) throw new RangeError("Destination buffer is too small");
        const ip = (0, Zp.jd)(pp),
          Up = Wp(ap);
        if (cp(this._data)) {
          if ((0, Zp.Vb)() && Ip > 2 && ap !== Dp) return void wp(this._data, ip, Dp, ap, Ip, Op, lp, bp);
          try {
            return void this._data.copyTo(pp, {
              planeIndex: Op,
              frameOffset: lp,
              frameCount: bp,
              format: ap
            })
          } catch (Rp) {
            if ("f32-planar" === ap) throw Rp;
            Dp = "f32-planar"
          }
        }
        const rp = mp(Dp),
          dp = np(Dp),
          Vp = Xp(Dp);
        let vp;
        if (this._data instanceof kp) {
          const pp = pp => {
            const op = this._data.getDataPlane(pp);
            if (!(op instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const gp = Bp * dp * (Vp ? 1 : Ip);
            if (op.byteLength !== gp) throw new TypeError(`Data plane ${pp} has invalid size. Expected exactly ${gp} bytes, got ${op.byteLength} bytes.`);
            return op
          };
          if (Vp)
            if (qp) vp = pp(Op), Op = 0;
            else {
              vp = new Uint8Array(Bp * dp * Ip);
              for (let op = 0; op < Ip; op++) {
                const gp = pp(op);
                vp.set(gp, op * Bp * dp)
              }
            }
          else vp = pp(0)
        } else if (this._data instanceof Uint8Array) vp = this._data;
        else if ((0, Zp.K)("f32-planar" === Dp), qp) vp = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: Op
        })), this._data.copyTo(vp, {
          format: "f32-planar",
          planeIndex: Op
        }), Op = 0;
        else {
          vp = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * Ip);
          for (let pp = 0; pp < Ip; pp++) this._data.copyTo(vp.subarray(pp * Bp * dp, (pp + 1) * Bp * dp), {
            format: "f32-planar",
            planeIndex: pp
          })
        }
        const Sp = (0, Zp.jd)(vp);
        for (let Zp = 0; Zp < bp; Zp++)
          if (qp) {
            let pp;
            pp = Vp ? (Op * Bp + (Zp + lp)) * dp : ((Zp + lp) * Ip + Op) * dp;
            Up(ip, Zp * jp, rp(Sp, pp))
          } else
            for (let pp = 0; pp < Ip; pp++) {
              let op;
              op = Vp ? (pp * Bp + (Zp + lp)) * dp : ((Zp + lp) * Ip + pp) * dp;
              Up(ip, (Zp * Ip + pp) * jp, rp(Sp, op))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof kp) {
          const pp = new Mp(this._data);
          return pp.setTimestamp(this.timestamp), pp
        }
        if (cp(this._data)) {
          const pp = new Mp(this._data.clone());
          return pp.setTimestamp(this.timestamp), pp
        }
        return new Mp({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(pp) || pp < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(op) || op < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (pp > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (op > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (op < pp) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const gp = op - pp,
          Zp = np(this.format);
        let Tp;
        if (Xp(this.format)) {
          const op = gp * Zp;
          if (Tp = new Uint8Array(op * this.numberOfChannels), gp > 0)
            for (let Zp = 0; Zp < this.numberOfChannels; Zp++) this.copyTo(Tp.subarray(Zp * op, (Zp + 1) * op), {
              planeIndex: Zp,
              format: this.format,
              frameOffset: pp,
              frameCount: gp
            })
        } else Tp = new Uint8Array(gp * this.numberOfChannels * Zp), gp > 0 && this.copyTo(Tp, {
          planeIndex: 0,
          format: this.format,
          frameOffset: pp,
          frameCount: gp
        });
        return new Mp({
          data: Tp,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + pp / this.sampleRate
        })
      }
      close() {
        this._closed || (Bp?.unregister(this), this._data instanceof kp ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : cp(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof kp ? this._createAudioDataFromData() : cp(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (Xp(this.format)) {
          const pp = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            op = new ArrayBuffer(pp * this.numberOfChannels);
          for (let gp = 0; gp < this.numberOfChannels; gp++) this.copyTo(new Uint8Array(op, gp * pp, pp), {
            planeIndex: gp,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: op
          })
        } {
          const pp = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(pp, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: pp
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const pp = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          op = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let gp = 0; gp < this.numberOfChannels; gp++) this.copyTo(op, {
          planeIndex: gp,
          format: "f32-planar"
        }), pp.copyToChannel(op, gp);
        return pp
      }
      setTimestamp(pp) {
        if (!Number.isFinite(pp)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = pp
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(pp, op) {
        if (!(pp instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const gp = pp.numberOfChannels,
          Zp = pp.sampleRate,
          Tp = pp.length,
          zp = Math.floor(24e4 / gp);
        let Op = 0,
          Dp = Tp;
        for (; Dp > 0;) {
          const Tp = Math.min(zp, Dp),
            ap = new Float32Array(gp * Tp);
          for (let op = 0; op < gp; op++) pp.copyFromChannel(ap.subarray(op * Tp, (op + 1) * Tp), op, Op);
          yield new Mp({
            format: "f32-planar",
            sampleRate: Zp,
            numberOfFrames: Tp,
            numberOfChannels: gp,
            timestamp: op + Op / Zp,
            data: ap
          }), Op += Tp, Dp -= Tp
        }
      }
      static fromAudioBuffer(pp, op) {
        if (!(pp instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const gp = pp.numberOfChannels,
          Zp = pp.sampleRate,
          Tp = pp.length,
          zp = Math.floor(24e4 / gp);
        let Op = 0,
          Dp = Tp;
        const ap = [];
        for (; Dp > 0;) {
          const Tp = Math.min(zp, Dp),
            Bp = new Float32Array(gp * Tp);
          for (let op = 0; op < gp; op++) pp.copyFromChannel(Bp.subarray(op * Tp, (op + 1) * Tp), op, Op);
          const Ip = new Mp({
            format: "f32-planar",
            sampleRate: Zp,
            numberOfFrames: Tp,
            numberOfChannels: gp,
            timestamp: op + Op / Zp,
            data: Bp
          });
          ap.push(Ip), Op += Tp, Dp -= Tp
        }
        return ap
      }
    }
    const np = pp => {
        switch (pp) {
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
      Xp = pp => {
        switch (pp) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      mp = pp => {
        switch (pp) {
          case "u8":
          case "u8-planar":
            return (pp, op) => (pp.getUint8(op) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (pp, op) => pp.getInt16(op, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (pp, op) => pp.getInt32(op, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (pp, op) => pp.getFloat32(op, !0)
        }
      },
      Wp = pp => {
        switch (pp) {
          case "u8":
          case "u8-planar":
            return (pp, op, gp) => pp.setUint8(op, (0, Zp.W)(Math.round(128 * gp) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (pp, op, gp) => pp.setInt16(op, (0, Zp.W)(Math.round(32768 * gp), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (pp, op, gp) => pp.setInt32(op, (0, Zp.W)(Math.round(2147483648 * gp), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (pp, op, gp) => pp.setFloat32(op, gp, !0)
        }
      },
      cp = pp => "undefined" !== typeof AudioData && pp instanceof AudioData,
      Gp = pp => {
        switch (pp) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return pp
        }
      },
      wp = (pp, op, gp, Tp, zp, Op, Dp, ap) => {
        const Bp = mp(gp),
          Ip = Wp(Tp),
          lp = np(gp),
          bp = np(Tp),
          jp = Xp(gp);
        if (Xp(Tp))
          if (jp) {
            const Tp = new ArrayBuffer(ap * lp),
              zp = (0, Zp.jd)(Tp);
            pp.copyTo(Tp, {
              planeIndex: Op,
              frameOffset: Dp,
              frameCount: ap,
              format: gp
            });
            for (let pp = 0; pp < ap; pp++) {
              Ip(op, pp * bp, Bp(zp, pp * lp))
            }
          } else {
            const Tp = new ArrayBuffer(ap * zp * lp),
              jp = (0, Zp.jd)(Tp);
            pp.copyTo(Tp, {
              planeIndex: 0,
              frameOffset: Dp,
              frameCount: ap,
              format: gp
            });
            for (let pp = 0; pp < ap; pp++) {
              Ip(op, pp * bp, Bp(jp, (pp * zp + Op) * lp))
            }
          }
        else if (jp) {
          const Tp = new ArrayBuffer(ap * lp),
            Op = (0, Zp.jd)(Tp);
          for (let Zp = 0; Zp < zp; Zp++) {
            pp.copyTo(Tp, {
              planeIndex: Zp,
              frameOffset: Dp,
              frameCount: ap,
              format: gp
            });
            for (let pp = 0; pp < ap; pp++) {
              Ip(op, (pp * zp + Zp) * bp, Bp(Op, pp * lp))
            }
          }
        } else {
          const Tp = new ArrayBuffer(ap * zp * lp),
            Op = (0, Zp.jd)(Tp);
          pp.copyTo(Tp, {
            planeIndex: 0,
            frameOffset: Dp,
            frameCount: ap,
            format: gp
          });
          for (let pp = 0; pp < ap; pp++)
            for (let gp = 0; gp < zp; gp++) {
              const Zp = pp * zp + gp;
              Ip(op, Zp * bp, Bp(Op, Zp * lp))
            }
        }
      },
      Pp = (pp, op) => {
        const gp = pp.allocationSize({
            format: op,
            planeIndex: 0
          }),
          Zp = new ArrayBuffer(gp);
        return pp.copyTo(Zp, {
          format: op,
          planeIndex: 0
        }), new Mp({
          data: Zp,
          format: op,
          numberOfChannels: pp.numberOfChannels,
          sampleRate: pp.sampleRate,
          timestamp: pp.timestamp,
          duration: pp.duration
        })
      }
  },
  42e3: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op,
      f: () => Bp,
      g: () => zp,
      j: () => ap
    });
    const Zp = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      Tp = /^WEBVTT(.|\n)*?\n{2}/,
      zp = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class Op {
      constructor(pp) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = pp
      }
      parse(pp) {
        let op;
        if (pp = pp.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), Zp.lastIndex = 0, !this.preambleText) {
          if (!Tp.test(pp)) throw new Error("WebVTT preamble incorrect.");
          op = Zp.exec(pp);
          const gp = pp.slice(0, op?.index ?? pp.length).trimEnd();
          if (!gp) throw new Error("No WebVTT preamble provided.");
          this.preambleText = gp, op && (pp = pp.slice(op.index), Zp.lastIndex = 0)
        }
        for (; op = Zp.exec(pp);) {
          const gp = pp.slice(0, op.index),
            Tp = op[1],
            zp = op.index + op[0].length,
            Op = pp.indexOf("\n", zp) + 1,
            Dp = pp.slice(zp, Op).trim();
          let Bp = pp.indexOf("\n\n", zp); - 1 === Bp && (Bp = pp.length);
          const Ip = ap(op[2]),
            lp = ap(op[3]) - Ip,
            bp = pp.slice(Op, Bp).trim();
          pp = pp.slice(Bp).trimStart(), Zp.lastIndex = 0;
          const jp = {
              timestamp: Ip / 1e3,
              duration: lp / 1e3,
              text: bp,
              identifier: Tp,
              settings: Dp,
              notes: gp
            },
            qp = {};
          this.preambleEmitted || (qp.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(jp, qp)
        }
      }
    }
    const Dp = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      ap = pp => {
        const op = Dp.exec(pp);
        if (!op) throw new Error("Expected match.");
        return 36e5 * Number(op[1] || "0") + 6e4 * Number(op[2]) + 1e3 * Number(op[3]) + Number(op[4])
      },
      Bp = pp => {
        const op = Math.floor(pp / 36e5),
          gp = Math.floor(pp % 36e5 / 6e4),
          Zp = Math.floor(pp % 6e4 / 1e3),
          Tp = pp % 1e3;
        return op.toString().padStart(2, "0") + ":" + gp.toString().padStart(2, "0") + ":" + Zp.toString().padStart(2, "0") + "." + Tp.toString().padStart(3, "0")
      }
  },
  42015: (pp, op, gp) => {
    var Zp;
    gp.d(op, {
      b: () => Bp,
      f: () => Ip,
      h: () => bp,
      j: () => Op
    });
    var Tp = gp(42018),
      zp = gp(41933);
    "undefined" !== typeof(Zp || (Zp = gp.t(Tp, 2))) && (Zp || (Zp = gp.t(Tp, 2)));
    class Op extends zp.j {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(pp) {
        !1 !== this._monotonicity && (this._monotonicity = pp)
      }
      _dispatchWrite(pp, op) {
        this.onwrite?.(pp, op), this._emit("write", {
          start: pp,
          end: op
        })
      }
      slice(pp) {
        if (!Number.isInteger(pp) || pp < 0) throw new TypeError("offset must be a non-negative integer.");
        return new lp(this, pp)
      }
    }
    const Dp = 65536,
      ap = 2 ** 32;
    class Bp extends Op {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !pp || "object" !== typeof pp) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== pp.onFinalize && "function" !== typeof pp.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = pp, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(Dp, {
            maxByteLength: ap
          })
        } catch {
          this._buffer = new ArrayBuffer(Dp), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(Dp);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(pp) {
        let op = this._buffer.byteLength;
        for (; op < pp;) op *= 2;
        if (op !== this._buffer.byteLength) {
          if (op > ap) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(op);
          else {
            const pp = new ArrayBuffer(op),
              gp = new Uint8Array(pp);
            gp.set(this._bytes, 0), this._buffer = pp, this._bytes = gp
          }
        }
      }
      _start() {}
      _write(pp, op) {
        this._ensureSize(op + pp.byteLength), this._bytes.set(pp, op), this._maxPos = Math.max(this._maxPos, op + pp.byteLength), this._dispatchWrite(op, op + pp.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(pp, op) {
        return this._bytes.slice(pp, op)
      }
    }
    class Ip extends Op {
      _start() {}
      _write(pp, op) {
        this._dispatchWrite(op, op + pp.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class lp extends Op {
      constructor(pp, op) {
        super(), this._baseTarget = pp, this._offset = op
      }
      _start() {}
      _write(pp, op) {
        this._baseTarget._write(pp, this._offset + op), this._dispatchWrite(op, op + pp.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(pp) {
        super._setMonotonicity(pp), this._baseTarget._setMonotonicity(pp)
      }
    }
    class bp {
      constructor(pp, op) {
        if (this.rootPath = pp, this.getTarget = op, "string" !== typeof pp) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof op) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  41992: (pp, op, gp) => {
    gp.d(op, {
      e: () => Zp
    });
    const Zp = "Mediabunny v1.61.3"
  },
  42007: (pp, op, gp) => {
    gp.d(op, {
      e: () => Tp
    });
    var Zp = gp(41933);
    class Tp {
      constructor(pp, op) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, pp._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = pp, pp._setMonotonicity(op), pp._writerAcquired = !0
      }
      start() {
        (0, Zp.K)(!this.started), this.target._start(), this.started = !0
      }
      write(pp) {
        (0, Zp.K)(this.started && !this.finalized), this.maybeTrackWrites(pp), this.target._write(pp, this.pos), this.pos += pp.byteLength
      }
      seek(pp) {
        this.pos = pp
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, Zp.K)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, Zp.K)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(pp) {
        if (!this.trackedWrites) return;
        let op = this.getPos();
        if (op < this.trackedStart) {
          if (op + pp.byteLength <= this.trackedStart) return;
          pp = pp.subarray(this.trackedStart - op), op = 0
        }
        const gp = op + pp.byteLength - this.trackedStart;
        let Zp = this.trackedWrites.byteLength;
        for (; Zp < gp;) Zp *= 2;
        if (Zp !== this.trackedWrites.byteLength) {
          const pp = new Uint8Array(Zp);
          pp.set(this.trackedWrites, 0), this.trackedWrites = pp
        }
        this.trackedWrites.set(pp, op - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, op + pp.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const pp = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, pp
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);