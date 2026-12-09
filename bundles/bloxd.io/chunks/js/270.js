/*! For license information please see 8wx45.270.13f19ffc.chunk.js.LICENSE.txt */
export const id = 270;
export const ids = [270];
export const modules = {
  44250: (tt, pt, ht) => {
    function Lt() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function Rt(tt) {
      return tt instanceof Uint8Array && (!Lt() || !Buffer.isBuffer(tt))
    }

    function At(tt) {
      return tt instanceof ArrayBuffer
    }

    function bt(tt) {
      return !!Lt() && Buffer.isBuffer(tt)
    }
    var Ut = ht(44253).e,
      Gt = ht(44256).d,
      et = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    pt.d = function(tt) {
      if (!Rt(tt) && !At(tt) && !bt(tt)) throw new TypeError(et);
      var pt = !1,
        ht = !1;
      Rt(tt) ? pt = !0 : At(tt) && (ht = !0, tt = new Uint8Array(tt));
      var Lt, Ut, kt, mt = new Gt(tt),
        Tt = mt.maxCompressedLength();
      if (pt ? (Lt = new Uint8Array(Tt), kt = mt.compressToBuffer(Lt)) : ht ? (Lt = new ArrayBuffer(Tt), Ut = new Uint8Array(Lt), kt = mt.compressToBuffer(Ut)) : (Lt = Buffer.alloc(Tt), kt = mt.compressToBuffer(Lt)), !Lt.slice) {
        var Ot = new Uint8Array(Array.prototype.slice.call(Lt, 0, kt));
        if (pt) return Ot;
        if (ht) return Ot.buffer;
        throw new Error("Not implemented")
      }
      return Lt.slice(0, kt)
    }
  },
  44256: (tt, pt) => {
    var ht = new Array(15);

    function Lt(tt, pt) {
      return 506832829 * tt >>> pt
    }

    function Rt(tt, pt) {
      return tt[pt] + (tt[pt + 1] << 8) + (tt[pt + 2] << 16) + (tt[pt + 3] << 24)
    }

    function At(tt, pt, ht) {
      return tt[pt] === tt[ht] && tt[pt + 1] === tt[ht + 1] && tt[pt + 2] === tt[ht + 2] && tt[pt + 3] === tt[ht + 3]
    }

    function bt(tt, pt, ht, Lt, Rt) {
      return ht <= 60 ? (Lt[Rt] = ht - 1 << 2, Rt += 1) : ht < 256 ? (Lt[Rt] = 240, Lt[Rt + 1] = ht - 1, Rt += 2) : (Lt[Rt] = 244, Lt[Rt + 1] = ht - 1 & 255, Lt[Rt + 2] = ht - 1 >>> 8, Rt += 3),
        function(tt, pt, ht, Lt, Rt) {
          var At;
          for (At = 0; At < Rt; At++) ht[Lt + At] = tt[pt + At]
        }(tt, pt, Lt, Rt, ht), Rt + ht
    }

    function Ut(tt, pt, ht, Lt) {
      return Lt < 12 && ht < 2048 ? (tt[pt] = 1 + (Lt - 4 << 2) + (ht >>> 8 << 5), tt[pt + 1] = 255 & ht, pt + 2) : (tt[pt] = 2 + (Lt - 1 << 2), tt[pt + 1] = 255 & ht, tt[pt + 2] = ht >>> 8, pt + 3)
    }

    function Gt(tt, pt, ht, Lt) {
      for (; Lt >= 68;) pt = Ut(tt, pt, ht, 64), Lt -= 64;
      return Lt > 64 && (pt = Ut(tt, pt, ht, 60), Lt -= 60), Ut(tt, pt, ht, Lt)
    }

    function et(tt, pt, Ut, et, kt) {
      for (var mt = 1; 1 << mt <= Ut && mt <= 14;) mt += 1;
      var Tt = 32 - (mt -= 1);
      "undefined" === typeof ht[mt] && (ht[mt] = new Uint16Array(1 << mt));
      var Ot, rt = ht[mt];
      for (Ot = 0; Ot < rt.length; Ot++) rt[Ot] = 0;
      var ft, Kt, it, qt, ot, It, Qt, Yt, Bt, Dt, Mt = pt + Ut,
        Ct = pt,
        jt = pt,
        lt = !0;
      if (Ut >= 15)
        for (ft = Mt - 15, it = Lt(Rt(tt, pt += 1), Tt); lt;) {
          It = 32, qt = pt;
          do {
            if (Kt = it, Qt = It >>> 5, It += 1, qt = (pt = qt) + Qt, pt > ft) {
              lt = !1;
              break
            }
            it = Lt(Rt(tt, qt), Tt), ot = Ct + rt[Kt], rt[Kt] = pt - Ct
          } while (!At(tt, pt, ot));
          if (!lt) break;
          kt = bt(tt, jt, pt - jt, et, kt);
          do {
            for (Yt = pt, Bt = 4; pt + Bt < Mt && tt[pt + Bt] === tt[ot + Bt];) Bt += 1;
            if (pt += Bt, kt = Gt(et, kt, Yt - ot, Bt), jt = pt, pt >= ft) {
              lt = !1;
              break
            }
            rt[Lt(Rt(tt, pt - 1), Tt)] = pt - 1 - Ct, ot = Ct + rt[Dt = Lt(Rt(tt, pt), Tt)], rt[Dt] = pt - Ct
          } while (At(tt, pt, ot));
          if (!lt) break;
          it = Lt(Rt(tt, pt += 1), Tt)
        }
      return jt < Mt && (kt = bt(tt, jt, Mt - jt, et, kt)), kt
    }

    function kt(tt) {
      this.array = tt
    }
    kt.prototype.maxCompressedLength = function() {
      var tt = this.array.length;
      return 32 + tt + Math.floor(tt / 6)
    }, kt.prototype.compressToBuffer = function(tt) {
      var pt, ht = this.array,
        Lt = ht.length,
        Rt = 0,
        At = 0;
      for (At = function(tt, pt, ht) {
          do {
            pt[ht] = 127 & tt, (tt >>>= 7) > 0 && (pt[ht] += 128), ht += 1
          } while (tt > 0);
          return ht
        }(Lt, tt, At); Rt < Lt;) At = et(ht, Rt, pt = Math.min(Lt - Rt, 65536), tt, At), Rt += pt;
      return At
    }, pt.d = kt
  },
  44253: (tt, pt) => {
    var ht = [0, 255, 65535, 16777215, 4294967295];

    function Lt(tt, pt, ht, Lt, Rt) {
      var At;
      for (At = 0; At < Rt; At++) ht[Lt + At] = tt[pt + At]
    }

    function Rt(tt, pt, ht, Lt) {
      var Rt;
      for (Rt = 0; Rt < Lt; Rt++) tt[pt + Rt] = tt[pt - ht + Rt]
    }

    function At(tt) {
      this.array = tt, this.pos = 0
    }
    At.prototype.readUncompressedLength = function() {
      for (var tt, pt, ht = 0, Lt = 0; Lt < 32 && this.pos < this.array.length;) {
        if (tt = this.array[this.pos], this.pos += 1, (pt = 127 & tt) << Lt >>> Lt !== pt) return -1;
        if (ht |= pt << Lt, tt < 128) return ht;
        Lt += 7
      }
      return -1
    }, At.prototype.uncompressToBuffer = function(tt) {
      for (var pt, At, bt, Ut, Gt = this.array, et = Gt.length, kt = this.pos, mt = 0; kt < Gt.length;)
        if (pt = Gt[kt], kt += 1, 0 === (3 & pt)) {
          if ((At = 1 + (pt >>> 2)) > 60) {
            if (kt + 3 >= et) return !1;
            bt = At - 60, At = 1 + ((At = Gt[kt] + (Gt[kt + 1] << 8) + (Gt[kt + 2] << 16) + (Gt[kt + 3] << 24)) & ht[bt]), kt += bt
          }
          if (kt + At > et) return !1;
          Lt(Gt, kt, tt, mt, At), kt += At, mt += At
        } else {
          switch (3 & pt) {
            case 1:
              At = 4 + (pt >>> 2 & 7), Ut = Gt[kt] + (pt >>> 5 << 8), kt += 1;
              break;
            case 2:
              if (kt + 1 >= et) return !1;
              At = 1 + (pt >>> 2), Ut = Gt[kt] + (Gt[kt + 1] << 8), kt += 2;
              break;
            case 3:
              if (kt + 3 >= et) return !1;
              At = 1 + (pt >>> 2), Ut = Gt[kt] + (Gt[kt + 1] << 8) + (Gt[kt + 2] << 16) + (Gt[kt + 3] << 24), kt += 4
          }
          if (0 === Ut || Ut > mt) return !1;
          Rt(tt, mt, Ut, At), mt += At
        } return !0
    }, pt.e = At
  },
  39649: tt => {
    tt.exports = function(tt, pt, ht, Lt) {
      var Rt = self || window;
      try {
        try {
          var At;
          try {
            At = new Rt.Blob([tt])
          } catch (et) {
            (At = new(Rt.BlobBuilder || Rt.WebKitBlobBuilder || Rt.MozBlobBuilder || Rt.MSBlobBuilder)).append(tt), At = At.getBlob()
          }
          var bt = Rt.URL || Rt.webkitURL,
            Ut = bt.createObjectURL(At),
            Gt = new Rt[pt](Ut, ht);
          return bt.revokeObjectURL(Ut), Gt
        } catch (et) {
          return new Rt[pt]("data:application/javascript,".concat(encodeURIComponent(tt)), ht)
        }
      } catch (et) {
        if (!Lt) throw Error("Inline worker is not supported");
        return new Rt[pt](Lt, ht)
      }
    }
  },
  44406: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      c: () => Rt,
      e: () => et,
      f: () => Ot,
      i: () => bt,
      j: () => rt
    });
    var Lt = ht(44408);
    const Rt = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      At = [-1, 1, 2, 3, 4, 5, 6, 8],
      bt = tt => {
        if (!tt || tt.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const pt = new Lt.b(tt),
          ht = Ut(pt),
          {
            frequencyIndex: Rt,
            sampleRate: bt
          } = Gt(pt),
          et = pt.readBits(4);
        let kt = null;
        et >= 1 && et <= 7 && (kt = At[et]);
        let mt = ht,
          Tt = !1,
          Ot = bt;
        if (5 === ht || 29 === ht) Tt = 29 === ht, Ot = Gt(pt).sampleRate, mt = Ut(pt), 22 === mt && pt.skipBits(4);
        else
          for (; pt.getBitsLeft() > 15;) {
            const tt = pt.pos;
            if (695 === pt.readBits(11)) {
              5 === Ut(pt) && pt.readBits(1) && (Ot = Gt(pt).sampleRate, pt.getBitsLeft() > 11 && 1352 === pt.readBits(11) && (Tt = !!pt.readBits(1)));
              break
            }
            pt.pos = tt + 1
          }
        return null !== kt && kt > 1 && (Tt = !1), {
          objectType: ht,
          coreObjectType: mt,
          frequencyIndex: Rt,
          channelConfiguration: et,
          outputSampleRate: Ot,
          outputNumberOfChannels: Tt && 1 === kt ? 2 : kt
        }
      },
      Ut = tt => {
        const pt = tt.readBits(5);
        return 31 === pt ? 32 + tt.readBits(6) : pt
      },
      Gt = tt => {
        const pt = tt.readBits(4);
        return 15 === pt ? {
          frequencyIndex: pt,
          sampleRate: tt.readBits(24)
        } : {
          frequencyIndex: pt,
          sampleRate: pt < Rt.length ? Rt[pt] : null
        }
      },
      et = tt => {
        const pt = 5 === tt.objectType || 29 === tt.objectType,
          ht = 29 === tt.objectType,
          Rt = pt ? tt.outputSampleRate / 2 : tt.outputSampleRate,
          bt = ht ? 1 : tt.outputNumberOfChannels,
          Ut = At.indexOf(bt);
        if (-1 === Ut) throw new TypeError(`Unsupported number of channels: ${tt.outputNumberOfChannels}`);
        let Gt = 16;
        tt.objectType >= 32 && (Gt += 6), 15 === Tt(Rt) && (Gt += 24), pt && (Gt += 9, 15 === Tt(tt.outputSampleRate) && (Gt += 24));
        const et = Math.ceil(Gt / 8),
          Ot = new Uint8Array(et),
          rt = new Lt.b(Ot);
        return kt(rt, tt.objectType), mt(rt, Rt), rt.writeBits(4, Ut), pt && (mt(rt, tt.outputSampleRate), kt(rt, 2)), rt.writeBits(3, 0), Ot
      },
      kt = (tt, pt) => {
        pt < 32 ? tt.writeBits(5, pt) : (tt.writeBits(5, 31), tt.writeBits(6, pt - 32))
      },
      mt = (tt, pt) => {
        const ht = Tt(pt);
        tt.writeBits(4, ht), 15 === ht && tt.writeBits(24, pt)
      },
      Tt = tt => {
        const pt = Rt.indexOf(tt);
        return -1 === pt ? 15 : pt
      },
      Ot = tt => {
        const pt = new Uint8Array(7),
          ht = new Lt.b(pt),
          {
            coreObjectType: Rt,
            frequencyIndex: At,
            channelConfiguration: bt
          } = tt,
          Ut = Rt - 1;
        return ht.writeBits(12, 4095), ht.writeBits(1, 0), ht.writeBits(2, 0), ht.writeBits(1, 1), ht.writeBits(2, Ut), ht.writeBits(4, At), ht.writeBits(1, 0), ht.writeBits(3, bt), ht.writeBits(1, 0), ht.writeBits(1, 0), ht.writeBits(1, 0), ht.writeBits(1, 0), ht.skipBits(13), ht.writeBits(11, 2047), ht.writeBits(2, 0), {
          header: pt,
          bitstream: ht
        }
      },
      rt = (tt, pt) => {
        tt.pos = 30, tt.writeBits(13, pt)
      }
  },
  44408: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Lt
    });
    class Lt {
      constructor(tt) {
        this.bytes = tt, this.pos = 0
      }
      seekToByte(tt) {
        this.pos = 8 * tt
      }
      readBit() {
        const tt = Math.floor(this.pos / 8),
          pt = this.bytes[tt] ?? 0,
          ht = 7 - (7 & this.pos),
          Lt = (pt & 1 << ht) >> ht;
        return this.pos++, Lt
      }
      readBits(tt) {
        if (1 === tt) return this.readBit();
        let pt = 0;
        for (let ht = 0; ht < tt; ht++) pt <<= 1, pt |= this.readBit();
        return pt
      }
      writeBits(tt, pt) {
        const ht = this.pos + tt;
        for (let Lt = this.pos; Lt < ht; Lt++) {
          const tt = Math.floor(Lt / 8);
          let Rt = this.bytes[tt];
          const At = 7 - (7 & Lt);
          Rt &= ~(1 << At), Rt |= (pt & 1 << ht - Lt - 1) >> ht - Lt - 1 << At, this.bytes[tt] = Rt
        }
        this.pos = ht
      }
      copyBits(tt, pt) {
        let ht = 0;
        for (; ht < tt - 7; ht += 8) this.writeBits(8, pt.readBits(8));
        const Lt = tt - ht;
        Lt > 0 && this.writeBits(Lt, pt.readBits(Lt))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const tt = this.pos / 8,
          pt = this.bytes[tt] ?? 0;
        return this.pos += 8, pt
      }
      skipBits(tt) {
        this.pos += tt
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const tt = new Lt(this.bytes);
        return tt.pos = this.pos, tt
      }
    }
  },
  44425: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => tp,
      h: () => Gt,
      k: () => pp,
      n: () => Et,
      p: () => et,
      r: () => wt,
      u: () => fp,
      x: () => it,
      A: () => qt,
      D: () => St,
      G: () => Qt,
      I: () => Ft,
      L: () => zt,
      Q: () => Nt,
      N: () => ot,
      T: () => jt,
      X: () => rt,
      $: () => Ct,
      cb: () => Zt,
      fb: () => Tt,
      jb: () => Ot,
      lb: () => Jt,
      nb: () => Tp,
      rb: () => Lp,
      ub: () => ct,
      wb: () => xt,
      zb: () => Vt,
      Bb: () => It,
      Db: () => gt
    });
    var Lt = ht(44416),
      Rt = ht(44394),
      At = ht(44434);
    const bt = [48e3, 44100, 32e3],
      Ut = [24e3, 22050, 16e3];
    var Gt, et, kt = ht(44408),
      mt = ht(44438);
    ! function(tt) {
      tt[tt.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", tt[tt.SLICE_DPA = 2] = "SLICE_DPA", tt[tt.SLICE_DPB = 3] = "SLICE_DPB", tt[tt.SLICE_DPC = 4] = "SLICE_DPC", tt[tt.IDR = 5] = "IDR", tt[tt.SEI = 6] = "SEI", tt[tt.SPS = 7] = "SPS", tt[tt.PPS = 8] = "PPS", tt[tt.AUD = 9] = "AUD", tt[tt.SPS_EXT = 13] = "SPS_EXT"
    }(Gt || (Gt = {})),
    function(tt) {
      tt[tt.RASL_N = 8] = "RASL_N", tt[tt.RASL_R = 9] = "RASL_R", tt[tt.BLA_W_LP = 16] = "BLA_W_LP", tt[tt.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", tt[tt.VPS_NUT = 32] = "VPS_NUT", tt[tt.SPS_NUT = 33] = "SPS_NUT", tt[tt.PPS_NUT = 34] = "PPS_NUT", tt[tt.AUD_NUT = 35] = "AUD_NUT", tt[tt.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", tt[tt.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(et || (et = {}));
    const Tt = function*(tt) {
        let pt = 0,
          ht = -1;
        for (; pt < tt.length - 2;) {
          const Lt = tt.indexOf(0, pt);
          if (-1 === Lt || Lt >= tt.length - 2) break;
          pt = Lt;
          let Rt = 0;
          pt + 3 < tt.length && 0 === tt[pt + 1] && 0 === tt[pt + 2] && 1 === tt[pt + 3] ? Rt = 4 : 0 === tt[pt + 1] && 1 === tt[pt + 2] && (Rt = 3), 0 !== Rt ? (-1 !== ht && pt > ht && (yield {
            offset: ht,
            length: pt - ht
          }), ht = pt + Rt, pt = ht) : pt++
        } - 1 !== ht && ht < tt.length && (yield {
          offset: ht,
          length: tt.length - ht
        })
      },
      Ot = function*(tt, pt) {
        let ht = 0;
        const Lt = new DataView(tt.buffer, tt.byteOffset, tt.byteLength);
        for (; ht + pt <= tt.length;) {
          let tt;
          1 === pt ? tt = Lt.getUint8(ht) : 2 === pt ? tt = Lt.getUint16(ht, !1) : 3 === pt ? tt = (0, Rt.rb)(Lt, ht, !1) : ((0, Rt.J)(4 === pt), tt = Lt.getUint32(ht, !1)), ht += pt, yield {
            offset: ht,
            length: tt
          }, ht += tt
        }
      },
      rt = tt => 31 & tt,
      ft = tt => {
        const pt = [],
          ht = tt.length;
        for (let Lt = 0; Lt < ht; Lt++) Lt + 2 < ht && 0 === tt[Lt] && 0 === tt[Lt + 1] && 3 === tt[Lt + 2] ? (pt.push(0, 0), Lt += 2) : pt.push(tt[Lt]);
        return new Uint8Array(pt)
      },
      Kt = new Uint8Array([0, 0, 0, 1]),
      it = tt => {
        const pt = tt.reduce(((tt, pt) => tt + Kt.byteLength + pt.byteLength), 0),
          ht = new Uint8Array(pt);
        let Lt = 0;
        for (const Rt of tt) ht.set(Kt, Lt), Lt += Kt.byteLength, ht.set(Rt, Lt), Lt += Rt.byteLength;
        return ht
      },
      qt = (tt, pt) => {
        const ht = tt.reduce(((tt, ht) => tt + pt + ht.byteLength), 0),
          Lt = new Uint8Array(ht);
        let At = 0;
        for (const bt of tt) {
          const tt = new DataView(Lt.buffer, Lt.byteOffset, Lt.byteLength);
          switch (pt) {
            case 1:
              tt.setUint8(At, bt.byteLength);
              break;
            case 2:
              tt.setUint16(At, bt.byteLength, !1);
              break;
            case 3:
              (0, Rt.hd)(tt, At, bt.byteLength, !1);
              break;
            case 4:
              tt.setUint32(At, bt.byteLength, !1)
          }
          At += pt, Lt.set(bt, At), At += bt.byteLength
        }
        return Lt
      },
      ot = tt => {
        try {
          const pt = [],
            ht = [],
            Lt = [];
          for (const Rt of Tt(tt)) {
            const At = tt.subarray(Rt.offset, Rt.offset + Rt.length),
              bt = rt(At[0]);
            bt === Gt.SPS ? pt.push(At) : bt === Gt.PPS ? ht.push(At) : bt === Gt.SPS_EXT && Lt.push(At)
          }
          if (0 === pt.length) return null;
          if (0 === ht.length) return null;
          const At = pt[0],
            bt = Bt(At);
          (0, Rt.J)(null !== bt);
          const Ut = 100 === bt.profileIdc || 110 === bt.profileIdc || 122 === bt.profileIdc || 144 === bt.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: bt.profileIdc,
            profileCompatibility: bt.constraintFlags,
            avcLevelIndication: bt.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: pt,
            pictureParameterSets: ht,
            chromaFormat: Ut ? bt.chromaFormatIdc : null,
            bitDepthLumaMinus8: Ut ? bt.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: Ut ? bt.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: Ut ? Lt : null
          }
        } catch (pt) {
          return At.d._error("Error building AVC Decoder Configuration Record:", pt), null
        }
      },
      It = tt => {
        const pt = [];
        pt.push(tt.configurationVersion), pt.push(tt.avcProfileIndication), pt.push(tt.profileCompatibility), pt.push(tt.avcLevelIndication), pt.push(252 | 3 & tt.lengthSizeMinusOne), pt.push(224 | 31 & tt.sequenceParameterSets.length);
        for (const ht of tt.sequenceParameterSets) {
          const tt = ht.byteLength;
          pt.push(tt >> 8), pt.push(255 & tt);
          for (let Lt = 0; Lt < tt; Lt++) pt.push(ht[Lt])
        }
        pt.push(tt.pictureParameterSets.length);
        for (const ht of tt.pictureParameterSets) {
          const tt = ht.byteLength;
          pt.push(tt >> 8), pt.push(255 & tt);
          for (let Lt = 0; Lt < tt; Lt++) pt.push(ht[Lt])
        }
        if ((100 === tt.avcProfileIndication || 110 === tt.avcProfileIndication || 122 === tt.avcProfileIndication || 144 === tt.avcProfileIndication) && null !== tt.chromaFormat) {
          (0, Rt.J)(null !== tt.bitDepthLumaMinus8), (0, Rt.J)(null !== tt.bitDepthChromaMinus8), (0, Rt.J)(null !== tt.sequenceParameterSetExt), pt.push(252 | 3 & tt.chromaFormat), pt.push(248 | 7 & tt.bitDepthLumaMinus8), pt.push(248 | 7 & tt.bitDepthChromaMinus8), pt.push(tt.sequenceParameterSetExt.length);
          for (const ht of tt.sequenceParameterSetExt) {
            const tt = ht.byteLength;
            pt.push(tt >> 8), pt.push(255 & tt);
            for (let Lt = 0; Lt < tt; Lt++) pt.push(ht[Lt])
          }
        }
        return new Uint8Array(pt)
      },
      Qt = tt => {
        try {
          const pt = (0, Rt.sd)(tt);
          let ht = 0;
          const Lt = pt.getUint8(ht++),
            At = pt.getUint8(ht++),
            bt = pt.getUint8(ht++),
            Ut = pt.getUint8(ht++),
            Gt = 3 & pt.getUint8(ht++),
            et = 31 & pt.getUint8(ht++),
            kt = [];
          for (let Rt = 0; Rt < et; Rt++) {
            const Lt = pt.getUint16(ht, !1);
            ht += 2, kt.push(tt.subarray(ht, ht + Lt)), ht += Lt
          }
          const mt = pt.getUint8(ht++),
            Tt = [];
          for (let Rt = 0; Rt < mt; Rt++) {
            const Lt = pt.getUint16(ht, !1);
            ht += 2, Tt.push(tt.subarray(ht, ht + Lt)), ht += Lt
          }
          const Ot = {
            configurationVersion: Lt,
            avcProfileIndication: At,
            profileCompatibility: bt,
            avcLevelIndication: Ut,
            lengthSizeMinusOne: Gt,
            sequenceParameterSets: kt,
            pictureParameterSets: Tt,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === At || 110 === At || 122 === At || 144 === At) && ht + 4 <= tt.length) {
            const Lt = 3 & pt.getUint8(ht++),
              Rt = 7 & pt.getUint8(ht++),
              At = 7 & pt.getUint8(ht++),
              bt = pt.getUint8(ht++);
            Ot.chromaFormat = Lt, Ot.bitDepthLumaMinus8 = Rt, Ot.bitDepthChromaMinus8 = At;
            const Ut = [];
            for (let Gt = 0; Gt < bt; Gt++) {
              const Lt = pt.getUint16(ht, !1);
              ht += 2, Ut.push(tt.subarray(ht, ht + Lt)), ht += Lt
            }
            Ot.sequenceParameterSetExt = Ut
          }
          return Ot
        } catch (pt) {
          return At.d._error("Error deserializing AVC Decoder Configuration Record:", pt), null
        }
      },
      Yt = {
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
      Bt = tt => {
        try {
          const pt = ft(tt),
            ht = new kt.b(pt);
          ht.skipBits(1), ht.skipBits(2);
          if (7 !== ht.readBits(5)) return null;
          const At = ht.readAlignedByte(),
            bt = ht.readAlignedByte(),
            Ut = ht.readAlignedByte();
          (0, Rt.Hc)(ht);
          let Gt = 1,
            et = 0,
            mt = 0,
            Tt = 0;
          if (100 === At || 110 === At || 122 === At || 244 === At || 44 === At || 83 === At || 86 === At || 118 === At || 128 === At) {
            Gt = (0, Rt.Hc)(ht), 3 === Gt && (Tt = ht.readBits(1)), et = (0, Rt.Hc)(ht), mt = (0, Rt.Hc)(ht), ht.skipBits(1);
            if (ht.readBits(1))
              for (let tt = 0; tt < (3 !== Gt ? 8 : 12); tt++) {
                if (ht.readBits(1)) {
                  const pt = tt < 6 ? 16 : 64;
                  let Lt = 8,
                    At = 8;
                  for (let tt = 0; tt < pt; tt++) {
                    if (0 !== At) {
                      At = (Lt + (0, Rt.Jc)(ht) + 256) % 256
                    }
                    Lt = 0 === At ? Lt : At
                  }
                }
              }
          }(0, Rt.Hc)(ht);
          const Ot = (0, Rt.Hc)(ht);
          if (0 === Ot)(0, Rt.Hc)(ht);
          else if (1 === Ot) {
            ht.skipBits(1), (0, Rt.Jc)(ht), (0, Rt.Jc)(ht);
            const tt = (0, Rt.Hc)(ht);
            for (let pt = 0; pt < tt; pt++)(0, Rt.Jc)(ht)
          }(0, Rt.Hc)(ht), ht.skipBits(1);
          const rt = (0, Rt.Hc)(ht),
            Kt = (0, Rt.Hc)(ht),
            it = 16 * (rt + 1),
            qt = 16 * (Kt + 1);
          let ot = it,
            It = qt;
          const Qt = ht.readBits(1);
          Qt || ht.skipBits(1), ht.skipBits(1);
          if (ht.readBits(1)) {
            const tt = (0, Rt.Hc)(ht),
              pt = (0, Rt.Hc)(ht),
              Lt = (0, Rt.Hc)(ht),
              At = (0, Rt.Hc)(ht);
            let bt, Ut;
            if (0 === (0 === Tt ? Gt : 0)) bt = 1, Ut = 2 - Qt;
            else {
              bt = 3 === Gt ? 1 : 2, Ut = (1 === Gt ? 2 : 1) * (2 - Qt)
            }
            ot -= bt * (tt + pt), It -= Ut * (Lt + At)
          }
          let Bt = 2,
            Mt = 2,
            Ct = 2,
            jt = 0,
            lt = {
              num: 1,
              den: 1
            },
            Xt = null,
            st = null,
            dt = null,
            Wt = null;
          const ut = ht.pos;
          if (ht.readBits(1)) {
            if (ht.readBits(1)) {
              const tt = ht.readBits(8);
              if (255 === tt) lt = {
                num: ht.readBits(16),
                den: ht.readBits(16)
              };
              else {
                const pt = Yt[tt];
                pt && (lt = pt)
              }
            }
            ht.readBits(1) && ht.skipBits(1);
            if (ht.readBits(1)) {
              ht.skipBits(3), jt = ht.readBits(1);
              ht.readBits(1) && (Bt = ht.readBits(8), Mt = ht.readBits(8), Ct = ht.readBits(8))
            }
            ht.readBits(1) && ((0, Rt.Hc)(ht), (0, Rt.Hc)(ht));
            ht.readBits(1) && (ht.skipBits(32), ht.skipBits(32), ht.skipBits(1));
            const tt = ht.readBits(1);
            tt && Dt(ht);
            const pt = ht.readBits(1);
            pt && Dt(ht), (tt || pt) && ht.skipBits(1), ht.skipBits(1), dt = ht.pos, Wt = ht.readBits(1), Wt && (ht.skipBits(1), (0, Rt.Hc)(ht), (0, Rt.Hc)(ht), (0, Rt.Hc)(ht), (0, Rt.Hc)(ht), Xt = (0, Rt.Hc)(ht), st = (0, Rt.Hc)(ht))
          }
          if (null === Xt) {
            (0, Rt.J)(null === st);
            if (44 !== At && 86 !== At && 100 !== At && 110 !== At && 122 !== At && 244 !== At || !(16 & bt)) {
              const tt = rt + 1,
                pt = (2 - Qt) * (Kt + 1),
                ht = Lt.h.find((tt => tt.level >= Ut)) ?? (0, Rt.jc)(Lt.h),
                At = Math.min(Math.floor(ht.maxDpbMbs / (tt * pt)), 16);
              Xt = At, st = At
            } else Xt = 0, st = 0
          }
          return (0, Rt.J)(null !== st), {
            emulationUnpreventedBytes: pt,
            profileIdc: At,
            constraintFlags: bt,
            levelIdc: Ut,
            frameMbsOnlyFlag: Qt,
            chromaFormatIdc: Gt,
            bitDepthLumaMinus8: et,
            bitDepthChromaMinus8: mt,
            codedWidth: it,
            codedHeight: qt,
            displayWidth: ot,
            displayHeight: It,
            pixelAspectRatio: lt,
            colourPrimaries: Bt,
            matrixCoefficients: Ct,
            transferCharacteristics: Mt,
            fullRangeFlag: jt,
            numReorderFrames: Xt,
            maxDecFrameBuffering: st,
            vuiParametersFlagBitOffset: ut,
            bitstreamRestrictionFlagBitOffset: dt,
            bitstreamRestrictionFlag: Wt
          }
        } catch (pt) {
          return At.d._error("Error parsing AVC SPS:", pt), null
        }
      },
      Dt = tt => {
        const pt = (0, Rt.Hc)(tt);
        tt.skipBits(4), tt.skipBits(4);
        for (let ht = 0; ht <= pt; ht++)(0, Rt.Hc)(tt), (0, Rt.Hc)(tt), tt.skipBits(1);
        tt.skipBits(5), tt.skipBits(5), tt.skipBits(5), tt.skipBits(5)
      },
      Mt = (tt, pt) => {
        if (pt.description) {
          const ht = 3 & (0, Rt.vd)(pt.description)[21];
          return Ot(tt, ht + 1)
        }
        return Tt(tt)
      },
      Ct = tt => tt >> 1 & 63,
      jt = tt => {
        try {
          const pt = [],
            ht = [],
            Lt = [],
            bt = [];
          for (const Rt of Tt(tt)) {
            const At = tt.subarray(Rt.offset, Rt.offset + Rt.length),
              Ut = Ct(At[0]);
            Ut === et.VPS_NUT ? pt.push(At) : Ut === et.SPS_NUT ? ht.push(At) : Ut === et.PPS_NUT ? Lt.push(At) : Ut !== et.PREFIX_SEI_NUT && Ut !== et.SUFFIX_SEI_NUT || bt.push(At)
          }
          if (0 === ht.length || 0 === Lt.length) return null;
          const Ut = (tt => {
            try {
              const pt = new kt.b(ft(tt));
              pt.skipBits(16), pt.readBits(4);
              const ht = pt.readBits(3),
                Lt = pt.readBits(1),
                {
                  general_profile_space: At,
                  general_tier_flag: bt,
                  general_profile_idc: Ut,
                  general_profile_compatibility_flags: Gt,
                  general_constraint_indicator_flags: et,
                  general_level_idc: mt
                } = lt(pt, ht);
              (0, Rt.Hc)(pt);
              const Tt = (0, Rt.Hc)(pt);
              let Ot = 0;
              3 === Tt && (Ot = pt.readBits(1));
              const rt = (0, Rt.Hc)(pt),
                Kt = (0, Rt.Hc)(pt);
              let it = rt,
                qt = Kt;
              if (pt.readBits(1)) {
                const tt = (0, Rt.Hc)(pt),
                  ht = (0, Rt.Hc)(pt),
                  Lt = (0, Rt.Hc)(pt),
                  At = (0, Rt.Hc)(pt);
                let bt = 1,
                  Ut = 1;
                const Gt = 0 === Ot ? Tt : 0;
                1 === Gt ? (bt = 2, Ut = 2) : 2 === Gt && (bt = 2, Ut = 1), it -= (tt + ht) * bt, qt -= (Lt + At) * Ut
              }
              const ot = (0, Rt.Hc)(pt),
                It = (0, Rt.Hc)(pt);
              (0, Rt.Hc)(pt);
              const Qt = pt.readBits(1);
              let Yt = 0;
              for (let tt = Qt ? 0 : ht; tt <= ht; tt++)(0, Rt.Hc)(pt), Yt = (0, Rt.Hc)(pt), (0, Rt.Hc)(pt);
              (0, Rt.Hc)(pt), (0, Rt.Hc)(pt), (0, Rt.Hc)(pt), (0, Rt.Hc)(pt), (0, Rt.Hc)(pt), (0, Rt.Hc)(pt), pt.readBits(1) && pt.readBits(1) && Xt(pt), pt.skipBits(1), pt.skipBits(1), pt.readBits(1) && (pt.skipBits(4), pt.skipBits(4), (0, Rt.Hc)(pt), (0, Rt.Hc)(pt), pt.skipBits(1));
              const Bt = (0, Rt.Hc)(pt);
              if (st(pt, Bt), pt.readBits(1)) {
                const tt = (0, Rt.Hc)(pt);
                for (let ht = 0; ht < tt; ht++)(0, Rt.Hc)(pt), pt.skipBits(1)
              }
              pt.skipBits(1), pt.skipBits(1);
              let Dt = 2,
                Mt = 2,
                Ct = 2,
                jt = 0,
                dt = 0,
                ut = {
                  num: 1,
                  den: 1
                };
              if (pt.readBits(1)) {
                const tt = Wt(pt, ht);
                ut = tt.pixelAspectRatio, Dt = tt.colourPrimaries, Mt = tt.transferCharacteristics, Ct = tt.matrixCoefficients, jt = tt.fullRangeFlag, dt = tt.minSpatialSegmentationIdc
              }
              return {
                displayWidth: it,
                displayHeight: qt,
                pixelAspectRatio: ut,
                colourPrimaries: Dt,
                transferCharacteristics: Mt,
                matrixCoefficients: Ct,
                fullRangeFlag: jt,
                maxDecFrameBuffering: Yt + 1,
                spsMaxSubLayersMinus1: ht,
                spsTemporalIdNestingFlag: Lt,
                generalProfileSpace: At,
                generalTierFlag: bt,
                generalProfileIdc: Ut,
                generalProfileCompatibilityFlags: Gt,
                generalConstraintIndicatorFlags: et,
                generalLevelIdc: mt,
                chromaFormatIdc: Tt,
                bitDepthLumaMinus8: ot,
                bitDepthChromaMinus8: It,
                minSpatialSegmentationIdc: dt
              }
            } catch (pt) {
              return At.d._error("Error parsing HEVC SPS:", pt), null
            }
          })(ht[0]);
          if (!Ut) return null;
          let Gt = 0;
          if (Lt.length > 0) {
            const tt = Lt[0],
              pt = new kt.b(ft(tt));
            pt.skipBits(16), (0, Rt.Hc)(pt), (0, Rt.Hc)(pt), pt.skipBits(1), pt.skipBits(1), pt.skipBits(3), pt.skipBits(1), pt.skipBits(1), (0, Rt.Hc)(pt), (0, Rt.Hc)(pt), (0, Rt.Jc)(pt), pt.skipBits(1), pt.skipBits(1), pt.readBits(1) && (0, Rt.Hc)(pt), (0, Rt.Jc)(pt), (0, Rt.Jc)(pt), pt.skipBits(1), pt.skipBits(1), pt.skipBits(1), pt.skipBits(1);
            const ht = pt.readBits(1),
              At = pt.readBits(1);
            Gt = ht || At ? ht && !At ? 2 : !ht && At ? 3 : 0 : 0
          }
          const mt = [...pt.length ? [{
            arrayCompleteness: 1,
            nalUnitType: et.VPS_NUT,
            nalUnits: pt
          }] : [], ...ht.length ? [{
            arrayCompleteness: 1,
            nalUnitType: et.SPS_NUT,
            nalUnits: ht
          }] : [], ...Lt.length ? [{
            arrayCompleteness: 1,
            nalUnitType: et.PPS_NUT,
            nalUnits: Lt
          }] : [], ...bt.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Ct(bt[0][0]),
            nalUnits: bt
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: Ut.generalProfileSpace,
            generalTierFlag: Ut.generalTierFlag,
            generalProfileIdc: Ut.generalProfileIdc,
            generalProfileCompatibilityFlags: Ut.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: Ut.generalConstraintIndicatorFlags,
            generalLevelIdc: Ut.generalLevelIdc,
            minSpatialSegmentationIdc: Ut.minSpatialSegmentationIdc,
            parallelismType: Gt,
            chromaFormatIdc: Ut.chromaFormatIdc,
            bitDepthLumaMinus8: Ut.bitDepthLumaMinus8,
            bitDepthChromaMinus8: Ut.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: Ut.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: Ut.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: mt
          }
        } catch (pt) {
          return At.d._error("Error building HEVC Decoder Configuration Record:", pt), null
        }
      },
      lt = (tt, pt) => {
        const ht = tt.readBits(2),
          Lt = tt.readBits(1),
          Rt = tt.readBits(5);
        let At = 0;
        for (let kt = 0; kt < 32; kt++) At = At << 1 | tt.readBits(1);
        const bt = new Uint8Array(6);
        for (let kt = 0; kt < 6; kt++) bt[kt] = tt.readBits(8);
        const Ut = tt.readBits(8),
          Gt = [],
          et = [];
        for (let kt = 0; kt < pt; kt++) Gt.push(tt.readBits(1)), et.push(tt.readBits(1));
        if (pt > 0)
          for (let kt = pt; kt < 8; kt++) tt.skipBits(2);
        for (let kt = 0; kt < pt; kt++) Gt[kt] && tt.skipBits(88), et[kt] && tt.skipBits(8);
        return {
          general_profile_space: ht,
          general_tier_flag: Lt,
          general_profile_idc: Rt,
          general_profile_compatibility_flags: At,
          general_constraint_indicator_flags: bt,
          general_level_idc: Ut
        }
      },
      Xt = tt => {
        for (let pt = 0; pt < 4; pt++)
          for (let ht = 0; ht < (3 === pt ? 2 : 6); ht++) {
            if (tt.readBits(1)) {
              const ht = Math.min(64, 1 << 4 + (pt << 1));
              pt > 1 && (0, Rt.Jc)(tt);
              for (let pt = 0; pt < ht; pt++)(0, Rt.Jc)(tt)
            } else(0, Rt.Hc)(tt)
          }
      },
      st = (tt, pt) => {
        const ht = [];
        for (let Lt = 0; Lt < pt; Lt++) ht[Lt] = dt(tt, Lt, pt, ht)
      },
      dt = (tt, pt, ht, Lt) => {
        let At = 0,
          bt = 0,
          Ut = 0;
        if (0 !== pt && (bt = tt.readBits(1)), bt) {
          if (pt === ht) {
            Ut = pt - ((0, Rt.Hc)(tt) + 1)
          } else Ut = pt - 1;
          tt.readBits(1), (0, Rt.Hc)(tt);
          const bt = Lt[Ut] ?? 0;
          for (let pt = 0; pt <= bt; pt++) {
            tt.readBits(1) || tt.readBits(1)
          }
          At = Lt[Ut]
        } else {
          const pt = (0, Rt.Hc)(tt),
            ht = (0, Rt.Hc)(tt);
          for (let Lt = 0; Lt < pt; Lt++)(0, Rt.Hc)(tt), tt.readBits(1);
          for (let Lt = 0; Lt < ht; Lt++)(0, Rt.Hc)(tt), tt.readBits(1);
          At = pt + ht
        }
        return At
      },
      Wt = (tt, pt) => {
        let ht = 2,
          Lt = 2,
          At = 2,
          bt = 0,
          Ut = 0,
          Gt = {
            num: 1,
            den: 1
          };
        if (tt.readBits(1)) {
          const pt = tt.readBits(8);
          if (255 === pt) Gt = {
            num: tt.readBits(16),
            den: tt.readBits(16)
          };
          else {
            const tt = Yt[pt];
            tt && (Gt = tt)
          }
        }
        return tt.readBits(1) && tt.readBits(1), tt.readBits(1) && (tt.readBits(3), bt = tt.readBits(1), tt.readBits(1) && (ht = tt.readBits(8), Lt = tt.readBits(8), At = tt.readBits(8))), tt.readBits(1) && ((0, Rt.Hc)(tt), (0, Rt.Hc)(tt)), tt.readBits(1), tt.readBits(1), tt.readBits(1), tt.readBits(1) && ((0, Rt.Hc)(tt), (0, Rt.Hc)(tt), (0, Rt.Hc)(tt), (0, Rt.Hc)(tt)), tt.readBits(1) && (tt.readBits(32), tt.readBits(32), tt.readBits(1) && (0, Rt.Hc)(tt), tt.readBits(1) && ut(tt, !0, pt)), tt.readBits(1) && (tt.readBits(1), tt.readBits(1), tt.readBits(1), Ut = (0, Rt.Hc)(tt), (0, Rt.Hc)(tt), (0, Rt.Hc)(tt), (0, Rt.Hc)(tt), (0, Rt.Hc)(tt)), {
          pixelAspectRatio: Gt,
          colourPrimaries: ht,
          transferCharacteristics: Lt,
          matrixCoefficients: At,
          fullRangeFlag: bt,
          minSpatialSegmentationIdc: Ut
        }
      },
      ut = (tt, pt, ht) => {
        let Lt = !1,
          At = !1,
          bt = !1;
        pt && (Lt = 1 === tt.readBits(1), At = 1 === tt.readBits(1), (Lt || At) && (bt = 1 === tt.readBits(1), bt && (tt.readBits(8), tt.readBits(5), tt.readBits(1), tt.readBits(5)), tt.readBits(4), tt.readBits(4), bt && tt.readBits(4), tt.readBits(5), tt.readBits(5), tt.readBits(5)));
        for (let Ut = 0; Ut <= ht; Ut++) {
          let pt = !0;
          1 === tt.readBits(1) || (pt = 1 === tt.readBits(1));
          let ht = !1;
          pt ? (0, Rt.Hc)(tt) : ht = 1 === tt.readBits(1);
          let Ut = 1;
          if (!ht) {
            Ut = (0, Rt.Hc)(tt) + 1
          }
          Lt && Pt(tt, Ut, bt), At && Pt(tt, Ut, bt)
        }
      },
      Pt = (tt, pt, ht) => {
        for (let Lt = 0; Lt < pt; Lt++)(0, Rt.Hc)(tt), (0, Rt.Hc)(tt), ht && ((0, Rt.Hc)(tt), (0, Rt.Hc)(tt)), tt.readBits(1)
      },
      gt = tt => {
        const pt = [];
        pt.push(tt.configurationVersion), pt.push((3 & tt.generalProfileSpace) << 6 | (1 & tt.generalTierFlag) << 5 | 31 & tt.generalProfileIdc), pt.push(tt.generalProfileCompatibilityFlags >>> 24 & 255), pt.push(tt.generalProfileCompatibilityFlags >>> 16 & 255), pt.push(tt.generalProfileCompatibilityFlags >>> 8 & 255), pt.push(255 & tt.generalProfileCompatibilityFlags), pt.push(...tt.generalConstraintIndicatorFlags), pt.push(255 & tt.generalLevelIdc), pt.push(240 | tt.minSpatialSegmentationIdc >> 8 & 15), pt.push(255 & tt.minSpatialSegmentationIdc), pt.push(252 | 3 & tt.parallelismType), pt.push(252 | 3 & tt.chromaFormatIdc), pt.push(248 | 7 & tt.bitDepthLumaMinus8), pt.push(248 | 7 & tt.bitDepthChromaMinus8), pt.push(tt.avgFrameRate >> 8 & 255), pt.push(255 & tt.avgFrameRate), pt.push((3 & tt.constantFrameRate) << 6 | (7 & tt.numTemporalLayers) << 3 | (1 & tt.temporalIdNested) << 2 | 3 & tt.lengthSizeMinusOne), pt.push(255 & tt.arrays.length);
        for (const ht of tt.arrays) {
          pt.push((1 & ht.arrayCompleteness) << 7 | 63 & ht.nalUnitType), pt.push(ht.nalUnits.length >> 8 & 255), pt.push(255 & ht.nalUnits.length);
          for (const tt of ht.nalUnits) {
            pt.push(tt.length >> 8 & 255), pt.push(255 & tt.length);
            for (let ht = 0; ht < tt.length; ht++) pt.push(tt[ht])
          }
        }
        return new Uint8Array(pt)
      },
      Ft = tt => {
        try {
          const pt = (0, Rt.sd)(tt);
          let ht = 0;
          const Lt = pt.getUint8(ht++),
            At = pt.getUint8(ht++),
            bt = At >> 6 & 3,
            Ut = At >> 5 & 1,
            Gt = 31 & At,
            et = pt.getUint32(ht, !1);
          ht += 4;
          const kt = tt.subarray(ht, ht + 6);
          ht += 6;
          const mt = pt.getUint8(ht++),
            Tt = (15 & pt.getUint8(ht++)) << 8 | pt.getUint8(ht++),
            Ot = 3 & pt.getUint8(ht++),
            rt = 3 & pt.getUint8(ht++),
            ft = 7 & pt.getUint8(ht++),
            Kt = 7 & pt.getUint8(ht++),
            it = pt.getUint16(ht, !1);
          ht += 2;
          const qt = pt.getUint8(ht++),
            ot = qt >> 6 & 3,
            It = qt >> 3 & 7,
            Qt = qt >> 2 & 1,
            Yt = 3 & qt,
            Bt = pt.getUint8(ht++),
            Dt = [];
          for (let Rt = 0; Rt < Bt; Rt++) {
            const Lt = pt.getUint8(ht++),
              Rt = Lt >> 7 & 1,
              At = 63 & Lt,
              bt = pt.getUint16(ht, !1);
            ht += 2;
            const Ut = [];
            for (let Gt = 0; Gt < bt; Gt++) {
              const Lt = pt.getUint16(ht, !1);
              ht += 2, Ut.push(tt.subarray(ht, ht + Lt)), ht += Lt
            }
            Dt.push({
              arrayCompleteness: Rt,
              nalUnitType: At,
              nalUnits: Ut
            })
          }
          return {
            configurationVersion: Lt,
            generalProfileSpace: bt,
            generalTierFlag: Ut,
            generalProfileIdc: Gt,
            generalProfileCompatibilityFlags: et,
            generalConstraintIndicatorFlags: kt,
            generalLevelIdc: mt,
            minSpatialSegmentationIdc: Tt,
            parallelismType: Ot,
            chromaFormatIdc: rt,
            bitDepthLumaMinus8: ft,
            bitDepthChromaMinus8: Kt,
            avgFrameRate: it,
            constantFrameRate: ot,
            numTemporalLayers: It,
            temporalIdNested: Qt,
            lengthSizeMinusOne: Yt,
            arrays: Dt
          }
        } catch (pt) {
          return At.d._error("Error deserializing HEVC Decoder Configuration Record:", pt), null
        }
      };
    var nt;
    ! function(tt) {
      tt[tt.audAllowed = 0] = "audAllowed", tt[tt.beforeFirstVcl = 1] = "beforeFirstVcl", tt[tt.afterFirstVcl = 2] = "afterFirstVcl", tt[tt.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", tt[tt.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(nt || (nt = {}));
    const vt = {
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
      Zt = tt => {
        const pt = new kt.b(tt);
        if (2 !== pt.readBits(2)) return null;
        const ht = pt.readBits(1),
          At = (pt.readBits(1) << 1) + ht;
        3 === At && pt.skipBits(1);
        if (1 === pt.readBits(1)) return null;
        if (0 !== pt.readBits(1)) return null;
        pt.skipBits(2);
        if (4817730 !== pt.readBits(24)) return null;
        let bt = 8;
        if (At >= 2) {
          bt = pt.readBits(1) ? 12 : 10
        }
        const Ut = pt.readBits(3);
        let Gt = 0,
          et = 0;
        if (7 !== Ut) {
          if (et = pt.readBits(1), 1 === At || 3 === At) {
            const tt = pt.readBits(1),
              ht = pt.readBits(1);
            Gt = tt || ht ? tt && !ht ? 2 : 1 : 3, pt.skipBits(1)
          } else Gt = 1
        } else Gt = 3, et = 1;
        const mt = (pt.readBits(16) + 1) * (pt.readBits(16) + 1);
        let Tt = (0, Rt.jc)(Lt.w).level;
        for (const Rt of Lt.w)
          if (mt <= Rt.maxPictureSize) {
            Tt = Rt.level;
            break
          } const Ot = vt[Ut];
        return {
          profile: At,
          level: Tt,
          bitDepth: bt,
          chromaSubsampling: Gt,
          videoFullRangeFlag: et,
          colourPrimaries: Ot?.colourPrimaries ?? 2,
          transferCharacteristics: Ot?.transferCharacteristics ?? 2,
          matrixCoefficients: Ot?.matrixCoefficients ?? 2
        }
      },
      yt = function*(tt) {
        const pt = new kt.b(tt),
          ht = () => {
            let tt = 0;
            for (let ht = 0; ht < 8; ht++) {
              const Lt = pt.readAlignedByte();
              if (tt += (127 & Lt) * 2 ** (7 * ht), !(128 & Lt)) break;
              if (7 === ht && 128 & Lt) return null
            }
            return tt > 2 ** 32 - 1 ? null : tt
          };
        for (; pt.getBitsLeft() >= 8;) {
          pt.skipBits(1);
          const Lt = pt.readBits(4),
            At = pt.readBits(1),
            bt = pt.readBits(1);
          let Ut;
          if (pt.skipBits(1), At && pt.skipBits(8), bt) {
            const tt = ht();
            if (null === tt) return;
            Ut = tt
          } else Ut = Math.floor(pt.getBitsLeft() / 8);
          (0, Rt.J)(pt.pos % 8 === 0), yield {
            type: Lt,
            data: tt.subarray(pt.pos / 8, pt.pos / 8 + Ut)
          }, pt.skipBits(8 * Ut)
        }
      },
      Nt = tt => {
        for (const {
            type: pt,
            data: ht
          }
          of yt(tt)) {
          if (1 !== pt) continue;
          const tt = new kt.b(ht),
            Lt = tt.readBits(3),
            Rt = (tt.readBits(1), tt.readBits(1));
          let At = 0,
            bt = 0,
            Ut = 0;
          if (Rt) At = tt.readBits(5);
          else {
            let pt = 0;
            if (tt.readBits(1)) {
              tt.skipBits(32), tt.skipBits(32);
              if (tt.readBits(1)) {
                let pt = 0;
                for (; pt < 32 && !tt.readBits(1);) pt++;
                pt < 32 && tt.skipBits(pt)
              }
              pt = tt.readBits(1), pt && (Ut = tt.readBits(5), tt.skipBits(32), tt.skipBits(5), tt.skipBits(5))
            }
            const ht = tt.readBits(1),
              Lt = tt.readBits(5);
            for (let Rt = 0; Rt <= Lt; Rt++) {
              tt.skipBits(12);
              const Lt = tt.readBits(5);
              if (0 === Rt && (At = Lt), Lt > 7) {
                const pt = tt.readBits(1);
                0 === Rt && (bt = pt)
              }
              if (pt) {
                if (tt.readBits(1)) {
                  const pt = Ut + 1;
                  tt.skipBits(pt), tt.skipBits(pt), tt.skipBits(1)
                }
              }
              if (ht) {
                tt.readBits(1) && tt.skipBits(4)
              }
            }
          }
          const Gt = tt.readBits(4),
            et = tt.readBits(4),
            mt = Gt + 1;
          tt.skipBits(mt);
          const Tt = et + 1;
          tt.skipBits(Tt);
          let Ot = 0;
          if (Ot = Rt ? 0 : tt.readBits(1), Ot && (tt.skipBits(4), tt.skipBits(3)), tt.skipBits(1), tt.skipBits(1), tt.skipBits(1), !Rt) {
            tt.skipBits(1), tt.skipBits(1), tt.skipBits(1), tt.skipBits(1);
            const pt = tt.readBits(1);
            pt && (tt.skipBits(1), tt.skipBits(1));
            let ht = 0;
            if (ht = tt.readBits(1) ? 2 : tt.readBits(1), ht > 0) {
              tt.readBits(1) || tt.skipBits(1)
            }
            pt && tt.skipBits(3)
          }
          tt.skipBits(1), tt.skipBits(1), tt.skipBits(1);
          const rt = tt.readBits(1);
          let ft = 8;
          if (2 === Lt && rt) {
            ft = tt.readBits(1) ? 12 : 10
          } else Lt <= 2 && (ft = rt ? 10 : 8);
          let Kt = 0;
          1 !== Lt && (Kt = tt.readBits(1));
          let it = 2,
            qt = 2,
            ot = 2;
          tt.readBits(1) && (it = tt.readBits(8), qt = tt.readBits(8), ot = tt.readBits(8));
          let It = 0,
            Qt = 1,
            Yt = 1,
            Bt = 0;
          return Kt ? It = tt.readBits(1) : 1 === it && 13 === qt && 0 === ot ? (It = 1, Qt = 0, Yt = 0) : (It = tt.readBits(1), 0 === Lt ? (Qt = 1, Yt = 1) : 1 === Lt ? (Qt = 0, Yt = 0) : 12 === ft ? (Qt = tt.readBits(1), Yt = Qt ? tt.readBits(1) : 0) : (Qt = 1, Yt = 0), Qt && Yt && (Bt = tt.readBits(2))), {
            profile: Lt,
            level: At,
            tier: bt,
            bitDepth: ft,
            monochrome: Kt,
            chromaSubsamplingX: Qt,
            chromaSubsamplingY: Yt,
            chromaSamplePosition: Bt,
            videoFullRangeFlag: It,
            colourPrimaries: it,
            transferCharacteristics: qt,
            matrixCoefficients: ot
          }
        }
        return null
      },
      wt = tt => 2 !== tt.colourPrimaries || 2 !== tt.transferCharacteristics || 2 !== tt.matrixCoefficients,
      xt = tt => {
        const pt = (0, Rt.sd)(tt),
          ht = pt.getUint8(9),
          Lt = pt.getUint16(10, !0),
          At = pt.getUint32(12, !0),
          bt = pt.getInt16(16, !0),
          Ut = pt.getUint8(18);
        let Gt = null;
        return Ut && (Gt = tt.subarray(19, 21 + ht)), {
          outputChannelCount: ht,
          preSkip: Lt,
          inputSampleRate: At,
          outputGain: bt,
          channelMappingFamily: Ut,
          channelMappingTable: Gt
        }
      },
      Ht = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      Vt = tt => {
        const pt = tt[0] >> 3,
          ht = 3 & tt[0];
        let Lt;
        return Lt = 0 === ht ? 1 : 1 === ht || 2 === ht ? 2 : 63 & tt[1], {
          durationInSamples: Ht[pt] * Lt
        }
      },
      ct = tt => {
        if (tt.length < 7) throw new Error("Setup header is too short.");
        if (5 !== tt[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...tt.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const pt = tt.length,
          ht = new Uint8Array(pt);
        for (let kt = 0; kt < pt; kt++) ht[kt] = tt[pt - 1 - kt];
        const Lt = new kt.b(ht);
        let Rt = 0;
        for (; Lt.getBitsLeft() > 97;)
          if (1 === Lt.readBits(1)) {
            Rt = Lt.pos;
            break
          } if (0 === Rt) throw new Error("Invalid Setup header: framing bit not found.");
        let At = 0,
          bt = !1,
          Ut = 0;
        for (; Lt.getBitsLeft() >= 97;) {
          const tt = Lt.pos,
            pt = Lt.readBits(8),
            ht = Lt.readBits(16),
            Rt = Lt.readBits(16);
          if (pt > 63 || 0 !== ht || 0 !== Rt) {
            Lt.pos = tt;
            break
          }
          if (Lt.skipBits(1), At++, At > 64) break;
          Lt.clone().readBits(6) + 1 === At && (bt = !0, Ut = At)
        }
        if (!bt) throw new Error("Invalid Setup header: mode header not found.");
        if (Ut > 63) throw new Error(`Unsupported mode count: ${Ut}.`);
        const Gt = Ut;
        Lt.pos = 0, Lt.skipBits(Rt);
        const et = Array(Gt).fill(0);
        for (let kt = Gt - 1; kt >= 0; kt--) Lt.skipBits(40), et[kt] = Lt.readBits(1);
        return {
          modeBlockflags: et
        }
      },
      zt = (tt, pt, ht) => {
        switch (tt) {
          case "avc":
            for (const tt of ((tt, pt) => {
                if (pt.description) {
                  const ht = 3 & (0, Rt.vd)(pt.description)[4];
                  return Ot(tt, ht + 1)
                }
                return Tt(tt)
              })(ht, pt)) {
              const pt = ht[tt.offset],
                Lt = rt(pt);
              if (Lt >= Gt.NON_IDR_SLICE && Lt <= Gt.SLICE_DPC) return "delta";
              if (Lt === Gt.IDR) return "key";
              if (Lt === Gt.SEI && !(0, Rt.Ab)()) {
                const pt = ht.subarray(tt.offset, tt.offset + tt.length),
                  Lt = ft(pt);
                let At = 1;
                do {
                  let tt = 0;
                  for (;;) {
                    const pt = Lt[At++];
                    if (void 0 === pt) break;
                    if (tt += pt, pt < 255) break
                  }
                  let pt = 0;
                  for (;;) {
                    const tt = Lt[At++];
                    if (void 0 === tt) break;
                    if (pt += tt, tt < 255) break
                  }
                  if (tt === 6) {
                    const tt = new kt.b(Lt);
                    tt.pos = 8 * At;
                    const pt = (0, Rt.Hc)(tt),
                      ht = tt.readBits(1);
                    if (0 === pt && 1 === ht) return "key"
                  }
                  At += pt
                } while (At < Lt.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const tt of Mt(ht, pt)) {
              const pt = Ct(ht[tt.offset]);
              if (pt < et.BLA_W_LP) return "delta";
              if (pt <= et.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & ht[0]) ? "key" : "delta";
          case "vp9": {
            const tt = new kt.b(ht);
            if (2 !== tt.readBits(2)) return null;
            const pt = tt.readBits(1);
            3 === (tt.readBits(1) << 1) + pt && tt.skipBits(1);
            if (tt.readBits(1)) return null;
            return 0 === tt.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let tt = !1;
            for (const {
                type: pt,
                data: Lt
              }
              of yt(ht))
              if (1 === pt) {
                const pt = new kt.b(Lt);
                pt.skipBits(4), tt = !!pt.readBits(1)
              } else if (3 === pt || 6 === pt || 7 === pt) {
              if (tt) return "key";
              const pt = new kt.b(Lt);
              if (pt.readBits(1)) return null;
              return 0 === pt.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, Rt.I)(tt), (0, Rt.J)(!1)
        }
      };
    var Et;
    ! function(tt) {
      tt[tt.STREAMINFO = 0] = "STREAMINFO", tt[tt.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", tt[tt.PICTURE = 6] = "PICTURE"
    }(Et || (Et = {}));
    const St = (tt, pt, ht) => {
        const Lt = [tt],
          At = Rt.od.encode(mt.c);
        let bt = new Uint8Array(4 + At.length),
          Ut = new DataView(bt.buffer);
        Ut.setUint32(0, At.length, !0), bt.set(At, 4), Lt.push(bt);
        const Gt = [],
          et = (tt, pt) => {
            const ht = `${tt}=${pt}`,
              At = Rt.od.encode(ht);
            bt = new Uint8Array(4 + At.length), Ut = new DataView(bt.buffer), Ut.setUint32(0, At.length, !0), bt.set(At, 4), Lt.push(bt), Gt.push(tt)
          };
        for (const {
            key: mt,
            value: ft
          }
          of(0, Rt.gc)(pt)) switch (mt) {
          case "title":
            et("TITLE", ft);
            break;
          case "description":
            et("DESCRIPTION", ft);
            break;
          case "artist":
            et("ARTIST", ft);
            break;
          case "album":
            et("ALBUM", ft);
            break;
          case "albumArtist":
            et("ALBUMARTIST", ft);
            break;
          case "genre":
            et("GENRE", ft);
            break;
          case "date":
            et("DATE", ft.toISOString().slice(0, 10));
            break;
          case "comment":
            et("COMMENT", ft);
            break;
          case "lyrics":
            et("LYRICS", ft);
            break;
          case "trackNumber":
            et("TRACKNUMBER", ft.toString());
            break;
          case "tracksTotal":
            et("TRACKTOTAL", ft.toString());
            break;
          case "discNumber":
            et("DISCNUMBER", ft.toString());
            break;
          case "discsTotal":
            et("DISCTOTAL", ft.toString());
            break;
          case "beatsPerMinute":
            et("BPM", ft.toString());
            break;
          case "images":
            if (!ht) break;
            for (const tt of ft) {
              const pt = "coverFront" === tt.kind ? 3 : "coverBack" === tt.kind ? 4 : 0,
                ht = new Uint8Array(tt.mimeType.length);
              for (let Rt = 0; Rt < tt.mimeType.length; Rt++) ht[Rt] = tt.mimeType.charCodeAt(Rt);
              const Lt = Rt.od.encode(tt.description ?? ""),
                At = new Uint8Array(8 + ht.length + 4 + Lt.length + 16 + 4 + tt.data.length),
                bt = (0, Rt.sd)(At);
              bt.setUint32(0, pt, !1), bt.setUint32(4, ht.length, !1), At.set(ht, 8), bt.setUint32(8 + ht.length, Lt.length, !1), At.set(Lt, 12 + ht.length), bt.setUint32(28 + ht.length + Lt.length, tt.data.length, !1), At.set(tt.data, 32 + ht.length + Lt.length);
              et("METADATA_BLOCK_PICTURE", (0, Rt.Q)(At))
            }
            break;
          case "raw":
            break;
          default:
            (0, Rt.I)(mt)
        }
        if (pt.raw)
          for (const Rt in pt.raw) {
            const tt = pt.raw[Rt] ?? pt.raw[Rt.toLowerCase()];
            if ("vendor" !== Rt && null != tt && !Gt.includes(Rt))
              if ("string" === typeof tt) et(Rt, tt);
              else if (Array.isArray(tt)) {
              if (tt.every((tt => "string" === typeof tt)))
                for (const pt of tt) et(Rt, pt)
            }
          }
        const kt = new Uint8Array(4);
        (0, Rt.sd)(kt).setUint32(0, Gt.length, !0), Lt.splice(2, 0, kt);
        const Tt = Lt.reduce(((tt, pt) => tt + pt.length), 0),
          Ot = new Uint8Array(Tt);
        let rt = 0;
        for (const Rt of Lt) Ot.set(Rt, rt), rt += Rt.length;
        return Ot
      },
      Jt = tt => {
        if (tt.length < 7) return null;
        if (11 !== tt[0] || 119 !== tt[1]) return null;
        const pt = new kt.b(tt);
        pt.skipBits(16), pt.skipBits(16);
        const ht = pt.readBits(2);
        if (3 === ht) return null;
        const Lt = pt.readBits(6),
          Rt = pt.readBits(5);
        if (Rt > 8) return null;
        const At = pt.readBits(3),
          bt = pt.readBits(3);
        0 !== (1 & bt) && 1 !== bt && pt.skipBits(2), 0 !== (4 & bt) && pt.skipBits(2), 2 === bt && pt.skipBits(2);
        return {
          fscod: ht,
          bsid: Rt,
          bsmod: At,
          acmod: bt,
          lfeon: pt.readBits(1),
          bitRateCode: Math.floor(Lt / 2)
        }
      },
      tp = new Uint8Array([5, 4, 65, 67, 45, 51]),
      pp = new Uint8Array([5, 4, 69, 65, 67, 51]),
      hp = [1, 2, 3, 6],
      Lp = tt => {
        if (tt.length < 6) return null;
        if (11 !== tt[0] || 119 !== tt[1]) return null;
        const pt = new kt.b(tt);
        pt.skipBits(16);
        const ht = pt.readBits(2);
        if (pt.skipBits(3), 0 !== ht && 2 !== ht) return null;
        const Lt = pt.readBits(11),
          Rt = pt.readBits(2);
        let At, Gt = 0;
        3 === Rt ? (Gt = pt.readBits(2), At = 3) : At = pt.readBits(2);
        const et = pt.readBits(3),
          mt = pt.readBits(1),
          Tt = pt.readBits(5);
        if (Tt < 11 || Tt > 16) return null;
        const Ot = hp[At];
        let rt;
        rt = Rt < 3 ? bt[Rt] / 1e3 : Ut[Gt] / 1e3;
        return {
          dataRate: Math.round((Lt + 1) * rt / (16 * Ot)),
          substreams: [{
            fscod: Rt,
            fscod2: Gt,
            bsid: Tt,
            bsmod: 0,
            acmod: et,
            lfeon: mt,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      Rp = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      Ap = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      bp = [16, 16, 20, 20, 0, 24, 24, 0],
      Up = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      Gp = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      ep = [32e3, 44100, 48e3, 0],
      kp = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      mp = [512, 1024, 2048, 4096],
      Tp = tt => {
        const pt = Op(tt),
          ht = (0, Rt.sd)(tt);
        let Lt = pt ? 4 * Math.ceil(pt.frameSize / 4) : 0,
          At = null;
        for (; Lt + 4 <= tt.length && 1683496997 === ht.getUint32(Lt);) {
          const pt = rp(tt.subarray(Lt));
          if (!pt) break;
          At ??= pt, Lt += pt.frameSize
        }
        if (pt) return {
          frameSize: At ? Lt : pt.frameSize,
          sampleRate: pt.sampleRate,
          numberOfChannels: pt.numberOfChannels,
          sampleCount: pt.sampleCount,
          channelLayout: pt.channelLayout,
          pcmResolution: pt.pcmResolution,
          bitRate: pt.bitRate,
          core: pt,
          hasExtensions: null !== At
        };
        if (!At?.asset) return null;
        const {
          asset: bt
        } = At;
        return {
          frameSize: Lt,
          sampleRate: bt.sampleRate,
          numberOfChannels: bt.numberOfChannels,
          sampleCount: bt.sampleCount,
          channelLayout: bt.channelLayout,
          pcmResolution: bt.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      Op = tt => {
        if (tt.length < 18) return null;
        if (127 !== tt[0] || 254 !== tt[1] || 128 !== tt[2] || 1 !== tt[3]) return null;
        const pt = new kt.b(tt);
        if (pt.skipBits(32), pt.skipBits(1), 31 !== pt.readBits(5)) return null;
        const ht = pt.readBits(1),
          Lt = pt.readBits(7) + 1;
        if (Lt % 8 !== 0) return null;
        const Rt = pt.readBits(14) + 1;
        if (Rt < 96) return null;
        const At = pt.readBits(6);
        if (At >= Up.length) return null;
        const bt = Rp[pt.readBits(4)];
        if (0 === bt) return null;
        const Ut = Ap[pt.readBits(5)];
        if (0 !== pt.readBits(1)) return null;
        pt.skipBits(4), pt.skipBits(5);
        const Gt = pt.readBits(2);
        if (3 === Gt) return null;
        pt.skipBits(1), ht && pt.skipBits(16), pt.skipBits(7);
        const et = bp[pt.readBits(3)];
        if (0 === et) return null;
        const mt = 0 !== Gt;
        return {
          frameSize: Rt,
          sampleRate: bt,
          numberOfChannels: Up[At] + (mt ? 1 : 0),
          sampleCount: 32 * Lt,
          channelLayout: Gp[At] | (mt ? 8 : 0),
          amode: At,
          lfePresent: mt,
          bitRate: Ut,
          pcmResolution: et
        }
      },
      rp = tt => {
        if (tt.length < 10) return null;
        if (100 !== tt[0] || 88 !== tt[1] || 32 !== tt[2] || 37 !== tt[3]) return null;
        const pt = new kt.b(tt);
        pt.skipBits(32), pt.skipBits(8);
        const ht = pt.readBits(2),
          Lt = pt.readBits(1),
          At = 8 + 4 * Lt,
          bt = 16 + 4 * Lt;
        pt.skipBits(At);
        const Ut = pt.readBits(bt) + 1,
          Gt = {
            frameSize: Ut,
            asset: null
          };
        if (!pt.readBits(1)) return Gt;
        const et = ep[pt.readBits(2)],
          mt = 512 * (pt.readBits(3) + 1);
        pt.readBits(1) && pt.skipBits(36);
        const Tt = pt.readBits(3) + 1,
          Ot = pt.readBits(3) + 1,
          rt = [];
        for (let Rt = 0; Rt < Tt; Rt++) rt.push(pt.readBits(ht + 1));
        for (const kt of rt) pt.skipBits(8 * (0, Rt.Cc)(kt));
        if (pt.readBits(1)) {
          pt.skipBits(2);
          const tt = pt.readBits(2) + 1 << 2,
            ht = pt.readBits(2) + 1;
          pt.skipBits(ht * tt)
        }
        for (let Rt = 0; Rt < Ot; Rt++) pt.skipBits(bt);
        pt.skipBits(9), pt.skipBits(3), pt.readBits(1) && pt.skipBits(4), pt.readBits(1) && pt.skipBits(24), pt.readBits(1) && pt.skipBits(8 * (pt.readBits(10) + 1));
        const ft = pt.readBits(5) + 1,
          Kt = kp[pt.readBits(4)],
          it = pt.readBits(8) + 1;
        let qt = 0;
        if (pt.readBits(1) && (it > 2 && pt.skipBits(1), it > 6 && pt.skipBits(1), pt.readBits(1))) {
          const tt = pt.readBits(2) + 1 << 2;
          qt = pt.readBits(tt)
        }
        return 0 === et || pt.getBitsLeft() < 0 ? Gt : {
          frameSize: Ut,
          asset: {
            sampleRate: Kt,
            numberOfChannels: it,
            sampleCount: Math.round(mt * Kt / et),
            channelLayout: qt,
            pcmResolution: ft
          }
        }
      },
      fp = tt => {
        const pt = new Uint8Array(20),
          ht = (0, Rt.sd)(pt);
        ht.setUint32(0, tt.sampleRate), ht.setUint32(4, tt.bitRate), ht.setUint32(8, tt.bitRate), pt[12] = tt.pcmResolution;
        const Lt = tt.core && !tt.hasExtensions ? 1 : 0,
          At = new kt.b(pt);
        return At.seekToByte(13), At.writeBits(2, Math.max(mp.indexOf(tt.sampleCount), 0)), At.writeBits(5, Lt), At.writeBits(1, tt.core?.lfePresent ? 1 : 0), At.writeBits(6, tt.core?.amode ?? 0), At.writeBits(14, tt.core ? tt.core.frameSize - 1 : 0), At.writeBits(1, 0), At.writeBits(3, 0), At.writeBits(16, tt.channelLayout), At.writeBits(1, 0), At.writeBits(1, 0), At.writeBits(1, 0), At.writeBits(5, 0), pt
      }
  },
  44416: (tt, pt, ht) => {
    ht.d(pt, {
      A: () => Bt,
      D: () => ot,
      G: () => Yt,
      I: () => Qt,
      J: () => It,
      M: () => Xt,
      Q: () => lt,
      S: () => jt,
      V: () => Ct,
      Z: () => nt,
      ab: () => vt,
      d: () => Gt,
      eb: () => gt,
      h: () => kt,
      i: () => Ut,
      j: () => Dt,
      m: () => bt,
      p: () => et,
      t: () => At,
      w: () => Tt
    });
    var Lt = ht(44425),
      Rt = ht(44394);
    const At = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      bt = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      Ut = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      Gt = [...Ut, ...bt],
      et = ["webvtt"],
      kt = [{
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
      mt = [{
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
      Tt = [{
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
      Ot = [{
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
      rt = ".01.01.01.01.00",
      ft = ".0.110.01.01.01.0",
      Kt = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      it = ["dtsc", "dtsh", "dtsl", "dtse"],
      qt = [{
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
      ot = (tt, pt, ht, Lt, At) => {
        if ("avc" === tt) {
          const tt = 100,
            At = Math.ceil(pt / 16) * Math.ceil(ht / 16),
            bt = kt.find((tt => At <= tt.maxMacroblocks && Lt <= tt.maxBitrate)) ?? (0, Rt.jc)(kt),
            Ut = bt ? bt.level : 0;
          return `avc1.${tt.toString(16).padStart(2,"0")}${"00"}${Ut.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === tt) {
          const tt = "",
            At = 1,
            bt = "6",
            Ut = pt * ht,
            Gt = mt.find((tt => Ut <= tt.maxPictureSize && Lt <= tt.maxBitrate)) ?? (0, Rt.jc)(mt),
            et = "B0";
          return `hev1.${tt}${At}.${bt}.${Gt.tier}${Gt.level}.${et}`
        }
        if ("vp8" === tt) return "vp8";
        if ("vp9" === tt) {
          const tt = pt * ht,
            At = "08";
          return `vp09.${"00"}.${(Tt.find((pt=>tt<=pt.maxPictureSize&&Lt<=pt.maxBitrate))??(0,Rt.jc)(Tt)).level.toString().padStart(2,"0")}.${At}`
        }
        if ("av1" === tt) {
          const tt = 0,
            At = pt * ht,
            bt = Ot.find((tt => At <= tt.maxPictureSize && Lt <= tt.maxBitrate)) ?? (0, Rt.jc)(Ot),
            Ut = "08";
          return `av01.${tt}.${bt.level.toString().padStart(2,"0")}${bt.tier}.${Ut}`
        }
        if ("prores" === tt) {
          const tt = 2073600,
            Rt = Math.pow(pt * ht / tt, .95),
            bt = qt.filter((tt => tt.alpha === At));
          let Ut = bt[0].fourCc,
            Gt = 1 / 0;
          for (const {
              fourCc: pt,
              bitrate: ht
            }
            of bt) {
            const tt = Math.abs(ht * Rt - Lt);
            tt < Gt && (Gt = tt, Ut = pt)
          }
          return Ut
        }
        throw (0, Rt.I)(tt), new TypeError(`Unhandled codec '${String(tt)}'.`)
      },
      It = tt => {
        const pt = tt.split(".");
        return [1, 1, Number(pt[1]), 2, 1, Number(pt[2]), 3, 1, Number(pt[3]), 4, 1, pt[4] ? Number(pt[4]) : 1]
      },
      Qt = tt => {
        const pt = tt.split("."),
          ht = Number(pt[1]),
          Lt = pt[2],
          Rt = (ht << 5) + Number(Lt.slice(0, -1)),
          At = "H" === Lt.slice(-1) ? 1 : 0,
          bt = Number(pt[3]);
        return [129, Rt, (At << 7) + ((8 === bt ? 0 : 1) << 6) + ((12 === bt ? 1 : 0) << 5) + ((pt[4] ? Number(pt[4]) : 0) << 4) + ((pt[5] ? Number(pt[5][0]) : 1) << 3) + ((pt[5] ? Number(pt[5][1]) : 1) << 2) + (pt[5] ? Number(pt[5][2]) : 0), 0]
      },
      Yt = tt => {
        const {
          codec: pt,
          codecDescription: ht,
          colorSpace: At,
          avcCodecInfo: bt,
          hevcCodecInfo: Ut,
          vp9CodecInfo: Gt,
          av1CodecInfo: et,
          proresFormat: kt
        } = tt;
        if ("avc" === pt) {
          if ((0, Rt.J)(null !== tt.avcType), bt) {
            const pt = new Uint8Array([bt.avcProfileIndication, bt.profileCompatibility, bt.avcLevelIndication]);
            return `avc${tt.avcType}.${(0,Rt.T)(pt)}`
          }
          if (!ht || ht.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${tt.avcType}.${(0,Rt.T)(ht.subarray(1,4))}`
        }
        if ("hevc" === pt) {
          let tt, pt, Lt, At, bt, Gt;
          if (Ut) tt = Ut.generalProfileSpace, pt = Ut.generalProfileIdc, Lt = (0, Rt.Mc)(Ut.generalProfileCompatibilityFlags), At = Ut.generalTierFlag, bt = Ut.generalLevelIdc, Gt = [...Ut.generalConstraintIndicatorFlags];
          else {
            if (!ht || ht.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const Ut = (0, Rt.sd)(ht),
              et = Ut.getUint8(1);
            tt = et >> 6 & 3, pt = 31 & et, Lt = (0, Rt.Mc)(Ut.getUint32(2)), At = et >> 5 & 1, bt = Ut.getUint8(12), Gt = [];
            for (let tt = 0; tt < 6; tt++) Gt.push(Ut.getUint8(6 + tt))
          }
          let et = "hev1.";
          for (et += ["", "A", "B", "C"][tt] + pt, et += ".", et += Lt.toString(16).toUpperCase(), et += ".", et += 0 === At ? "L" : "H", et += bt; Gt.length > 0 && 0 === Gt[Gt.length - 1];) Gt.pop();
          return Gt.length > 0 && (et += ".", et += Gt.map((tt => tt.toString(16).toUpperCase())).join(".")), et
        }
        if ("vp8" === pt) return "vp8";
        if ("vp9" === pt) {
          if (!Gt) {
            const pt = tt.width * tt.height;
            let ht = (0, Rt.jc)(Tt).level;
            for (const tt of Tt)
              if (pt <= tt.maxPictureSize) {
                ht = tt.level;
                break
              } return `vp09.00.${ht.toString().padStart(2,"0")}.08`
          }
          let pt = `vp09.${Gt.profile.toString().padStart(2,"0")}.${Gt.level.toString().padStart(2,"0")}.${Gt.bitDepth.toString().padStart(2,"0")}.${Gt.chromaSubsampling.toString().padStart(2,"0")}`;
          return pt += `.${Gt.colourPrimaries.toString().padStart(2,"0")}.${Gt.transferCharacteristics.toString().padStart(2,"0")}.${Gt.matrixCoefficients.toString().padStart(2,"0")}.${Gt.videoFullRangeFlag.toString().padStart(2,"0")}`, pt.endsWith(rt) && (pt = pt.slice(0, -15)), pt
        }
        if ("av1" === pt) {
          if (!et) {
            const pt = tt.width * tt.height;
            let ht = (0, Rt.jc)(Tt).level;
            for (const tt of Tt)
              if (pt <= tt.maxPictureSize) {
                ht = tt.level;
                break
              } return `av01.0.${ht.toString().padStart(2,"0")}M.08`
          }
          const pt = et.profile,
            ht = et.level.toString().padStart(2, "0"),
            bt = et.tier ? "H" : "M",
            Ut = et.bitDepth.toString().padStart(2, "0"),
            Gt = et.monochrome ? "1" : "0",
            kt = 100 * et.chromaSubsamplingX + 10 * et.chromaSubsamplingY + 1 * (et.chromaSubsamplingX && et.chromaSubsamplingY ? et.chromaSamplePosition : 0);
          let mt, Ot, rt, Kt;
          (0, Lt.r)(et) ? (mt = et.colourPrimaries, Ot = et.transferCharacteristics, rt = et.matrixCoefficients, Kt = et.videoFullRangeFlag) : (mt = At?.primaries ? Rt.h[At.primaries] : 1, Ot = At?.transfer ? Rt.x[At.transfer] : 1, rt = At?.matrix ? Rt.p[At.matrix] : 1, Kt = At?.fullRange ? 1 : 0);
          let it = `av01.${pt}.${ht}${bt}.${Ut}`;
          return it += `.${Gt}.${kt.toString().padStart(3,"0")}`, it += `.${mt.toString().padStart(2,"0")}`, it += `.${Ot.toString().padStart(2,"0")}`, it += `.${rt.toString().padStart(2,"0")}`, it += `.${Kt}`, it.endsWith(ft) && (it = it.slice(0, -17)), it
        }
        if ("prores" === pt) return kt ?? "apch";
        throw null !== pt && (0, Rt.I)(pt), new TypeError(`Unhandled codec '${pt}'.`)
      },
      Bt = (tt, pt, ht) => {
        if ("aac" === tt) return pt >= 2 && ht <= 24e3 ? "mp4a.40.29" : ht <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === tt) return "mp3";
        if ("opus" === tt) return "opus";
        if ("vorbis" === tt) return "vorbis";
        if ("flac" === tt) return "flac";
        if ("ac3" === tt) return "ac-3";
        if ("eac3" === tt) return "ec-3";
        if ("dts" === tt) return "dtsc";
        if (bt.includes(tt)) return tt;
        throw new TypeError(`Unhandled codec '${tt}'.`)
      },
      Dt = 48e3,
      Mt = /^pcm-([usf])(\d+)(be)?$/,
      Ct = tt => {
        if ((0, Rt.J)(bt.includes(tt)), "ulaw" === tt) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === tt) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const pt = Mt.exec(tt);
        let ht;
        (0, Rt.J)(pt), ht = "u" === pt[1] ? "unsigned" : "s" === pt[1] ? "signed" : "float";
        return {
          dataType: ht,
          sampleSize: Number(pt[2]) / 8,
          littleEndian: "be" !== pt[3],
          silentValue: "pcm-u8" === tt ? 128 : 0
        }
      },
      jt = tt => tt.startsWith("avc1") || tt.startsWith("avc3") ? "avc" : tt.startsWith("hev1") || tt.startsWith("hvc1") ? "hevc" : "vp8" === tt ? "vp8" : tt.startsWith("vp09") ? "vp9" : tt.startsWith("av01") ? "av1" : Kt.includes(tt) ? "prores" : "mp3" === tt || "mp4a.69" === tt || "mp4a.6B" === tt || "mp4a.6b" === tt || "mp4a.40.34" === tt ? "mp3" : tt.startsWith("mp4a.40.") || "mp4a.67" === tt ? "aac" : "opus" === tt || "Opus" === tt ? "opus" : "vorbis" === tt ? "vorbis" : "flac" === tt ? "flac" : "ac-3" === tt || "ac3" === tt ? "ac3" : "ec-3" === tt || "eac3" === tt ? "eac3" : it.includes(tt) ? "dts" : "ulaw" === tt ? "ulaw" : "alaw" === tt ? "alaw" : Mt.test(tt) ? tt : "webvtt" === tt ? "webvtt" : null,
      lt = tt => "avc" === tt ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === tt ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      Xt = tt => "aac" === tt ? {
        aac: {
          format: "aac"
        }
      } : "opus" === tt ? {
        opus: {
          format: "opus"
        }
      } : {},
      st = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...Kt],
      dt = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      Wt = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      ut = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      Pt = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      gt = (tt, pt) => {
        if (!tt) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof tt) throw new TypeError("Video chunk metadata must be an object.");
        if (!tt.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof tt.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof tt.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!st.some((pt => tt.decoderConfig.codec.startsWith(pt)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(tt.decoderConfig.codedWidth) || tt.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(tt.decoderConfig.codedHeight) || tt.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== tt.decoderConfig.displayAspectWidth && (!Number.isInteger(tt.decoderConfig.displayAspectWidth) || tt.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== tt.decoderConfig.displayAspectHeight && (!Number.isInteger(tt.decoderConfig.displayAspectHeight) || tt.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== tt.decoderConfig.displayAspectWidth !== (void 0 !== tt.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== tt.decoderConfig.description && !(0, Rt.xb)(tt.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== tt.decoderConfig.colorSpace) {
          const {
            colorSpace: pt
          } = tt.decoderConfig;
          if ("object" !== typeof pt) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const ht = Object.keys(Rt.h);
          if (null != pt.primaries && !ht.includes(pt.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${ht.join(", ")}.`);
          const Lt = Object.keys(Rt.x);
          if (null != pt.transfer && !Lt.includes(pt.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${Lt.join(", ")}.`);
          const At = Object.keys(Rt.p);
          if (null != pt.matrix && !At.includes(pt.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${At.join(", ")}.`);
          if (null != pt.fullRange && "boolean" !== typeof pt.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (tt.decoderConfig.codec.startsWith("avc1") || tt.decoderConfig.codec.startsWith("avc3")) {
          if (!dt.test(tt.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (tt.decoderConfig.codec.startsWith("hev1") || tt.decoderConfig.codec.startsWith("hvc1")) {
          if (!Wt.test(tt.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (tt.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== tt.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (tt.decoderConfig.codec.startsWith("vp09")) {
          if (!ut.test(tt.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (tt.decoderConfig.codec.startsWith("av01")) {
          if (!Pt.test(tt.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (Kt.some((pt => tt.decoderConfig.codec.startsWith(pt))) && !Kt.some((pt => tt.decoderConfig.codec === pt))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Kt.join(", ")}.`);
        if (null !== pt && jt(tt.decoderConfig.codec) !== pt) throw new TypeError(`Video chunk metadata decoder configuration codec string '${tt.decoderConfig.codec}' does not fit to the track codec '${pt}'.`)
      },
      Ft = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      nt = (tt, pt) => {
        if (!tt) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof tt) throw new TypeError("Audio chunk metadata must be an object.");
        if (!tt.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof tt.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof tt.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!Ft.some((pt => tt.decoderConfig.codec.startsWith(pt)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(tt.decoderConfig.sampleRate) || tt.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(tt.decoderConfig.numberOfChannels) || tt.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== tt.decoderConfig.description && !(0, Rt.xb)(tt.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (tt.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== tt.decoderConfig.codec && "mp4a.6B" !== tt.decoderConfig.codec && "mp4a.6b" !== tt.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(tt.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (tt.decoderConfig.codec.startsWith("mp3") || tt.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== tt.decoderConfig.codec && "mp4a.69" !== tt.decoderConfig.codec && "mp4a.6B" !== tt.decoderConfig.codec && "mp4a.6b" !== tt.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (tt.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== tt.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (tt.decoderConfig.description && tt.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (tt.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== tt.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!tt.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (tt.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== tt.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const pt = 42;
          if (!tt.decoderConfig.description || tt.decoderConfig.description.byteLength < pt) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (tt.decoderConfig.codec.startsWith("ac-3") || tt.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== tt.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (tt.decoderConfig.codec.startsWith("ec-3") || tt.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== tt.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (tt.decoderConfig.codec.startsWith("dts")) {
          if (!it.includes(tt.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${it.join(", ")}.`)
        } else if ((tt.decoderConfig.codec.startsWith("pcm") || tt.decoderConfig.codec.startsWith("ulaw") || tt.decoderConfig.codec.startsWith("alaw")) && !bt.includes(tt.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${bt.join(", ")}).`);
        if (null !== pt && jt(tt.decoderConfig.codec) !== pt) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${tt.decoderConfig.codec}' does not fit to the track codec '${pt}'.`)
      },
      vt = tt => {
        if (!tt) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof tt) throw new TypeError("Subtitle metadata must be an object.");
        if (!tt.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof tt.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof tt.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  44470: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Tt,
      f: () => mt,
      g: () => it,
      h: () => Gt,
      k: () => qt,
      m: () => et,
      n: () => bt
    });
    var Lt = ht(44416),
      Rt = ht(44394),
      At = ht(44479);
    new Map, new Map;
    const bt = tt => {
        if (!tt || "object" !== typeof tt) throw new TypeError("Encoding config must be an object.");
        if (!Lt.t.includes(tt.codec)) throw new TypeError(`Invalid video codec '${tt.codec}'. Must be one of: ${Lt.t.join(", ")}.`);
        const pt = tt.bitrate;
        if (void 0 === tt.quality && void 0 === pt) throw new TypeError("config.quality must be provided.");
        if (void 0 !== tt.quality && void 0 !== pt) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== tt.quality && !(tt.quality instanceof Tt)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== pt && !(pt instanceof Tt) && (!Number.isInteger(pt) || pt <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== tt.keyFrameInterval && (!Number.isFinite(tt.keyFrameInterval) || tt.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== tt.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(tt.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== tt.transform) {
          if ("object" !== typeof tt.transform || !tt.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== tt.transform.width && (!Number.isInteger(tt.transform.width) || tt.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== tt.transform.height && (!Number.isInteger(tt.transform.height) || tt.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== tt.transform.fit && !["fill", "contain", "cover"].includes(tt.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== tt.transform.width && void 0 !== tt.transform.height && void 0 === tt.transform.fit && !["fill", "contain", "cover"].includes(tt.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== tt.transform.fit && ["fill", "contain", "cover"].includes(tt.sizeChangeBehavior) && tt.transform.fit !== tt.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== tt.transform.rotate && ![0, 90, 180, 270].includes(tt.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== tt.transform.flip && "boolean" !== typeof tt.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== tt.transform.crop && (0, At.n)(tt.transform.crop, "config.transform."), void 0 !== tt.transform.process && "function" !== typeof tt.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== tt.transform.frameRate && (!Number.isFinite(tt.transform.frameRate) || tt.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== tt.transform.force && "boolean" !== typeof tt.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== tt.onEncodedPacket && "function" !== typeof tt.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== tt.onEncoderConfig && "function" !== typeof tt.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== tt.onEncodedSample && "function" !== typeof tt.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        Ut(tt.codec, tt)
      },
      Ut = (tt, pt) => {
        if (!pt || "object" !== typeof pt) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== pt.alpha && !["discard", "keep"].includes(pt.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const ht = pt.bitrateMode;
        if (void 0 !== ht && !["constant", "variable"].includes(ht)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== pt.latencyMode && !["quality", "realtime"].includes(pt.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== pt.fullCodecString && "string" !== typeof pt.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== pt.fullCodecString && (0, Lt.S)(pt.fullCodecString) !== tt) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${tt}).`);
        if (void 0 !== pt.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(pt.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== pt.scalabilityMode && "string" !== typeof pt.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== pt.contentHint && "string" !== typeof pt.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      Gt = tt => {
        const pt = tt.bitrateMode,
          ht = tt.quality._toVideoRateControl(tt.codec, tt.width, tt.height, pt),
          At = (pt, ht, Rt) => ({
            codec: tt.fullCodecString ?? (0, Lt.D)(tt.codec, tt.width, tt.height, Rt, "keep" === tt.alpha),
            width: tt.width,
            height: tt.height,
            displayWidth: tt.squarePixelWidth,
            displayHeight: tt.squarePixelHeight,
            bitrate: pt,
            bitrateMode: ht,
            alpha: tt.alpha ?? "discard",
            framerate: tt.framerate,
            latencyMode: tt.latencyMode,
            hardwareAcceleration: tt.hardwareAcceleration,
            scalabilityMode: tt.scalabilityMode,
            contentHint: tt.contentHint,
            ...(0, Lt.Q)(tt.codec)
          }),
          bt = [];
        return null !== ht.quantizer && bt.push({
          config: At(void 0, "quantizer", ht.bitrate),
          quantizer: ht.quantizer
        }), "quantizer" !== ht.bitrateMode && bt.push({
          config: At(ht.bitrate, ht.bitrateMode, ht.bitrate),
          quantizer: null
        }), (0, Rt.J)(bt.length > 0), bt
      },
      et = tt => {
        if (!tt || "object" !== typeof tt) throw new TypeError("Encoding config must be an object.");
        if (!Lt.d.includes(tt.codec)) throw new TypeError(`Invalid audio codec '${tt.codec}'. Must be one of: ${Lt.d.join(", ")}.`);
        const pt = tt.bitrate;
        if (void 0 === tt.quality && void 0 === pt && !Lt.m.includes(tt.codec) && "flac" !== tt.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== tt.quality && void 0 !== pt) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== tt.quality && !(tt.quality instanceof Tt)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== pt && !(pt instanceof Tt) && (!Number.isInteger(pt) || pt <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== tt.transform) {
          if ("object" !== typeof tt.transform || !tt.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== tt.transform.numberOfChannels && (!Number.isInteger(tt.transform.numberOfChannels) || tt.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== tt.transform.sampleRate && (!Number.isInteger(tt.transform.sampleRate) || tt.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== tt.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(tt.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== tt.transform.process && "function" !== typeof tt.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== tt.onEncodedPacket && "function" !== typeof tt.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== tt.onEncoderConfig && "function" !== typeof tt.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== tt.onEncodedSample && "function" !== typeof tt.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        kt(tt.codec, tt)
      },
      kt = (tt, pt) => {
        if (!pt || "object" !== typeof pt) throw new TypeError("Encoding options must be an object.");
        const ht = pt.bitrateMode;
        if (void 0 !== ht && !["constant", "variable"].includes(ht)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== pt.fullCodecString && "string" !== typeof pt.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== pt.fullCodecString && (0, Lt.S)(pt.fullCodecString) !== tt) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${tt}).`)
      },
      mt = tt => {
        const pt = tt.bitrateMode;
        return {
          codec: tt.fullCodecString ?? (0, Lt.A)(tt.codec, tt.numberOfChannels, tt.sampleRate),
          numberOfChannels: tt.numberOfChannels,
          sampleRate: tt.sampleRate,
          bitrate: tt.quality?._toAudioBitrate(tt.codec),
          bitrateMode: tt.quality?._bitrateMode ?? pt,
          ...(0, Lt.M)(tt.codec)
        }
      };
    class Tt {
      constructor(tt) {
        if ("number" !== typeof tt && "string" !== typeof tt || (tt = {
            quality: tt
          }), !tt || "object" !== typeof tt) throw new TypeError("options must be an object.");
        if (void 0 !== tt.bitrateMode && !["constant", "variable"].includes(tt.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in tt) {
          if ("string" === typeof tt.quality ? !(tt.quality in Ot) : "number" !== typeof tt.quality || Number.isNaN(tt.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== tt.preferBitrate && "boolean" !== typeof tt.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in tt || "quantizer" in tt) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof tt.quality ? Ot[tt.quality] : tt.quality, this._preferBitrate = tt.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== tt.bitrate && (!Number.isInteger(tt.bitrate) || tt.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== tt.quantizer && (!Number.isInteger(tt.quantizer) || tt.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === tt.bitrate && void 0 === tt.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in tt) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = tt.bitrate, this._quantizer = tt.quantizer
        }
        this._bitrateMode = tt.bitrateMode
      }
      _toVideoRateControl(tt, pt, ht, Lt) {
        const At = rt[tt];
        let bt, Ut = null,
          Gt = this._bitrateMode ?? Lt ?? "variable";
        if (void 0 !== this._quantizer) {
          if (At)
            if (this._quantizer < At.min || this._quantizer > At.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${tt}'; must be between ${At.min} and ${At.max}.`)
            } else Ut = this._quantizer, void 0 === this._bitrate && (Gt = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${tt}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && At && !this._preferBitrate && ((0, Rt.J)(void 0 !== this._quality), Ut = (0, Rt.X)(Math.round((0, Rt.kc)(At.worst, At.best, this._quality)), At.min, At.max));
        if (void 0 !== this._bitrate) bt = this._bitrate;
        else {
          let Lt = this._quality;
          void 0 === Lt && ((0, Rt.J)(null !== Ut && At), Lt = (0, Rt.X)((Ut - At.worst) / (At.best - At.worst), 0, 1)), bt = Kt(tt, pt, ht, ft(Lt))
        }
        return {
          quantizer: Ut,
          bitrate: bt,
          bitrateMode: Gt
        }
      }
      _toVideoBitrate(tt, pt, ht) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, Rt.J)(void 0 !== this._quality), Kt(tt, pt, ht, ft(this._quality)))
      }
      _toAudioBitrate(tt) {
        if (Lt.m.includes(tt) || "flac" === tt) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const pt = ft(this._quality),
          ht = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [tt];
        if (!ht) throw new Error(`Unhandled codec: ${tt}`);
        let Rt = ht * pt;
        if ("aac" === tt) {
          Rt = [96e3, 128e3, 16e4, 192e3].reduce(((tt, pt) => Math.abs(pt - Rt) < Math.abs(tt - Rt) ? pt : tt))
        } else if ("opus" === tt || "vorbis" === tt) Rt = Math.max(6e3, Rt);
        else if ("mp3" === tt) {
          Rt = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((tt, pt) => Math.abs(pt - Rt) < Math.abs(tt - Rt) ? pt : tt))
        }
        return 1e3 * Math.round(Rt / 1e3)
      }
    }
    const Ot = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      rt = {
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
      ft = tt => .3 * Math.exp(2.5538 * tt),
      Kt = (tt, pt, ht, Lt) => {
        const Rt = pt * ht,
          At = 3e6,
          bt = At * Math.pow(Rt / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [tt] * Lt;
        return 1e3 * Math.ceil(bt / 1e3)
      },
      it = (tt, pt) => "avc" === tt ? {
        avc: {
          quantizer: pt
        }
      } : "hevc" === tt ? {
        hevc: {
          quantizer: pt
        }
      } : "vp9" === tt ? {
        vp9: {
          quantizer: pt
        }
      } : "av1" === tt ? {
        av1: {
          quantizer: pt
        }
      } : void(0, Rt.J)(!1),
      qt = (tt, pt) => void 0 !== tt ? tt : void 0 !== pt ? pt instanceof Tt ? pt : new Tt({
        bitrate: pt
      }) : void 0
  },
  44434: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => At
    });
    var Lt, Rt = ht(44394);
    ! function(tt) {
      tt[tt.Silent = 0] = "Silent", tt[tt.Errors = 1] = "Errors", tt[tt.Warnings = 2] = "Warnings", tt[tt.Info = 3] = "Info"
    }(Lt || (Lt = {}));
    class At {
      constructor() {}
      static get level() {
        return At._level
      }
      static set level(tt) {
        if (tt !== Lt.Silent && tt !== Lt.Errors && tt !== Lt.Warnings && tt !== Lt.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        At._level = tt
      }
      static get _emitter() {
        return At._emitterInstance ??= new Rt.l
      }
      static on(tt, pt, ht) {
        return At._emitter.on(tt, pt, ht)
      }
      static _error() {
        for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
        At._emitter._emit("error", pt), At._level >= Lt.Errors && console.error(...pt)
      }
      static _warn() {
        for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
        At._emitter._emit("warn", pt), At._level >= Lt.Warnings && console.warn(...pt)
      }
      static _info() {
        for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
        At._emitter._emit("info", pt), At._level >= Lt.Info && console.info(...pt)
      }
    }
    At._level = Lt.Info, At._emitterInstance = null
  },
  44485: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => et,
      h: () => kt,
      j: () => Gt,
      m: () => mt,
      q: () => bt
    });
    ht(44406);
    var Lt = ht(44416);
    ht(44394), ht(44447);
    var Rt = ht(44468);
    ht(44479), ht(44470);
    ht(44425), ht(44434), "function" === typeof SuppressedError && SuppressedError;
    class At {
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
      async _flushAndClose(tt) {}
      close() {
        if (this._closingPromise) return;
        const tt = this._connectedTrack;
        if (!tt) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === tt.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== tt.output.state && "finalized" !== tt.output.state && tt.output._muxer.onTrackClose(tt)
        })()
      }
      async _flushOrWaitForOngoingClose(tt) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(tt), this._closed = !0
        })()
      }
    }
    class bt extends At {
      constructor(tt) {
        if (super(), !Lt.t.includes(tt)) throw new TypeError(`Invalid video codec '${tt}'. Must be one of: ${Lt.t.join(", ")}.`);
        this._codec = tt
      }
    }
    const Ut = (tt, pt) => {
      if (tt.metadata.hasOnlyKeyPackets && "key" !== pt.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class Gt extends bt {
      constructor(tt) {
        super(tt)
      }
      add(tt, pt) {
        if (!(tt instanceof Rt.c)) throw new TypeError("packet must be an EncodedPacket.");
        if (tt.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== pt && (!pt || "object" !== typeof pt)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), Ut(this._connectedTrack, tt), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, tt, pt)
      }
    }
    class et extends At {
      constructor(tt) {
        if (super(), !Lt.d.includes(tt)) throw new TypeError(`Invalid audio codec '${tt}'. Must be one of: ${Lt.d.join(", ")}.`);
        this._codec = tt
      }
    }
    class kt extends et {
      constructor(tt) {
        super(tt)
      }
      add(tt, pt) {
        if (!(tt instanceof Rt.c)) throw new TypeError("packet must be an EncodedPacket.");
        if (tt.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== pt && (!pt || "object" !== typeof pt)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, tt, pt)
      }
    }
    class mt extends At {
      constructor(tt) {
        if (super(), !Lt.p.includes(tt)) throw new TypeError(`Invalid subtitle codec '${tt}'. Must be one of: ${Lt.p.join(", ")}.`);
        this._codec = tt
      }
    }
  },
  44401: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      f: () => Gt,
      h: () => Rt,
      l: () => Ut,
      p: () => bt,
      s: () => et
    });
    var Lt = ht(44394);
    class Rt {
      constructor(tt, pt) {
        if (this.data = tt, this.mimeType = pt, !(tt instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof pt) throw new TypeError("mimeType must be a string.")
      }
    }
    class At {
      constructor(tt, pt, ht, Lt) {
        if (this.data = tt, this.mimeType = pt, this.name = ht, this.description = Lt, !(tt instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== pt && "string" !== typeof pt) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== ht && "string" !== typeof ht) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== Lt && "string" !== typeof Lt) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const bt = tt => {
        if (!tt || "object" !== typeof tt) throw new TypeError("tags must be an object.");
        if (void 0 !== tt.title && "string" !== typeof tt.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== tt.description && "string" !== typeof tt.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== tt.artist && "string" !== typeof tt.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== tt.album && "string" !== typeof tt.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== tt.albumArtist && "string" !== typeof tt.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== tt.trackNumber && (!Number.isInteger(tt.trackNumber) || tt.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== tt.tracksTotal && (!Number.isInteger(tt.tracksTotal) || tt.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== tt.discNumber && (!Number.isInteger(tt.discNumber) || tt.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== tt.discsTotal && (!Number.isInteger(tt.discsTotal) || tt.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== tt.genre && "string" !== typeof tt.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== tt.date && (!(tt.date instanceof Date) || Number.isNaN(tt.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== tt.beatsPerMinute && (!Number.isInteger(tt.beatsPerMinute) || tt.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== tt.lyrics && "string" !== typeof tt.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== tt.images) {
          if (!Array.isArray(tt.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const pt of tt.images) {
            if (!pt || "object" !== typeof pt) throw new TypeError("Each image in tags.images must be an object.");
            if (!(pt.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof pt.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(pt.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== tt.comment && "string" !== typeof tt.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== tt.raw) {
          if (!tt.raw || "object" !== typeof tt.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const pt of Object.values(tt.raw))
            if (null !== pt && "string" !== typeof pt && (!Array.isArray(pt) || !pt.every((tt => "string" === typeof tt))) && !(pt instanceof Uint8Array) && !(pt instanceof Rt) && !(pt instanceof At) && !(0, Lt.Tb)(pt)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      Ut = tt => void 0 === tt.title && void 0 === tt.description && void 0 === tt.artist && void 0 === tt.album && void 0 === tt.albumArtist && void 0 === tt.trackNumber && void 0 === tt.tracksTotal && void 0 === tt.discNumber && void 0 === tt.discsTotal && void 0 === tt.genre && void 0 === tt.beatsPerMinute && void 0 === tt.date && void 0 === tt.lyrics && (!tt.images || 0 === tt.images.length) && void 0 === tt.comment && (void 0 === tt.raw || 0 === Object.keys(tt.raw).length),
      Gt = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      et = tt => {
        if (!tt || "object" !== typeof tt) throw new TypeError("disposition must be an object.");
        if (void 0 !== tt.default && "boolean" !== typeof tt.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== tt.primary && "boolean" !== typeof tt.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== tt.forced && "boolean" !== typeof tt.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== tt.original && "boolean" !== typeof tt.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== tt.commentary && "boolean" !== typeof tt.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== tt.hearingImpaired && "boolean" !== typeof tt.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== tt.visuallyImpaired && "boolean" !== typeof tt.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  44394: (tt, pt, ht) => {
    function Lt(tt) {
      if (!tt) throw new Error("Assertion failed.")
    }
    ht.d(pt, {
      $: () => qp,
      $b: () => ep,
      A: () => Mt,
      Ab: () => Op,
      Ac: () => Bp,
      B: () => Et,
      Bb: () => fp,
      Bd: () => yp,
      Cb: () => mp,
      Cc: () => hp,
      Dd: () => Qt,
      Ec: () => vt,
      F: () => jp,
      Gb: () => Rp,
      H: () => Cp,
      Hc: () => ot,
      I: () => yt,
      J: () => Lt,
      Jc: () => It,
      Kb: () => lt,
      M: () => nt,
      Mb: () => qt,
      Mc: () => Ft,
      Pc: () => mt,
      Q: () => Qp,
      Qb: () => Dp,
      Sc: () => Jt,
      T: () => gt,
      Tb: () => xp,
      Vc: () => St,
      W: () => Gt,
      X: () => Vt,
      Xb: () => ip,
      Xc: () => Ot,
      Y: () => Zp,
      Yb: () => it,
      _c: () => vp,
      ab: () => Wt,
      bd: () => xt,
      db: () => ft,
      dc: () => Mp,
      e: () => Pt,
      ed: () => Ht,
      gc: () => op,
      h: () => Xt,
      hb: () => bp,
      hd: () => wt,
      i: () => Up,
      jc: () => Kt,
      kb: () => et,
      kc: () => ct,
      kd: () => lp,
      l: () => wp,
      m: () => Ut,
      md: () => Ct,
      nb: () => Zt,
      nc: () => rp,
      ob: () => tp,
      od: () => jt,
      p: () => dt,
      r: () => At,
      rb: () => Nt,
      rc: () => zt,
      rd: () => Np,
      sb: () => pp,
      sd: () => Bt,
      tc: () => rt,
      u: () => Ap,
      ub: () => Ip,
      vd: () => Yt,
      wd: () => Yp,
      x: () => st,
      xb: () => ut,
      xc: () => bt,
      zd: () => Xp
    });
    const Rt = Math.PI / 180,
      At = 180 / Math.PI,
      bt = tt => {
        const pt = (tt % 360 + 360) % 360;
        if (0 === pt || 90 === pt || 180 === pt || 270 === pt) return pt;
        throw new Error(`Invalid rotation ${tt}.`)
      },
      Ut = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      Gt = (tt, pt, ht) => {
        const [Lt, Rt, , At, bt] = tt, Ut = Math.abs(Lt) * pt + Math.abs(At) * ht, Gt = Math.abs(Rt) * pt + Math.abs(bt) * ht;
        return rt(rt(Tt(-pt / 2, -ht / 2), tt), Tt(Ut / 2, Gt / 2))
      },
      et = tt => {
        const [pt, ht] = tt, Lt = Math.atan2(ht, kt(tt) ? -pt : pt);
        return bt(St(Lt * At, 90))
      },
      kt = tt => {
        const [pt, ht, , Lt, Rt] = tt;
        return pt * Rt - ht * Lt < 0
      },
      mt = tt => {
        const pt = tt * Rt,
          ht = Math.round(Math.cos(pt)),
          Lt = Math.round(Math.sin(pt));
        return [ht, Lt, 0, -Lt, ht, 0, 0, 0, 1]
      },
      Tt = (tt, pt) => [1, 0, 0, 0, 1, 0, tt, pt, 1],
      Ot = (tt, pt) => [tt, 0, 0, 0, pt, 0, 0, 0, 1],
      rt = (tt, pt) => {
        const ht = new Array(9);
        for (let Lt = 0; Lt < 3; Lt++)
          for (let Rt = 0; Rt < 3; Rt++) ht[3 * Lt + Rt] = tt[3 * Lt] * pt[Rt] + tt[3 * Lt + 1] * pt[3 + Rt] + tt[3 * Lt + 2] * pt[6 + Rt];
        return ht
      },
      ft = (tt, pt, ht, Lt) => ({
        rotation: bt(tt + (pt ? -ht : ht)),
        flip: pt !== Lt
      }),
      Kt = tt => tt && tt[tt.length - 1],
      it = tt => tt >= 0 && tt < 2 ** 32,
      qt = tt => tt >= -(2 ** 31) && tt < 2 ** 31,
      ot = tt => {
        let pt = 0;
        for (; 0 === tt.readBits(1) && pt < 32;) pt++;
        if (pt >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << pt) - 1 + tt.readBits(pt)
      },
      It = tt => {
        const pt = ot(tt);
        return 0 === (1 & pt) ? -(pt >> 1) : pt + 1 >> 1
      },
      Qt = (tt, pt, ht, Lt) => {
        for (let Rt = pt; Rt < ht; Rt++) {
          const pt = Math.floor(Rt / 8);
          let At = tt[pt];
          const bt = 7 - (7 & Rt);
          At &= ~(1 << bt), At |= (Lt & 1 << ht - Rt - 1) >> ht - Rt - 1 << bt, tt[pt] = At
        }
      },
      Yt = tt => tt.constructor === Uint8Array ? tt : ArrayBuffer.isView(tt) ? new Uint8Array(tt.buffer, tt.byteOffset, tt.byteLength) : new Uint8Array(tt),
      Bt = tt => tt.constructor === DataView ? tt : ArrayBuffer.isView(tt) ? new DataView(tt.buffer, tt.byteOffset, tt.byteLength) : new DataView(tt),
      Dt = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const pt = new Uint8Array(3 * tt.length);
          let ht = 0;
          for (let Lt = 0; Lt < tt.length; Lt++) {
            let Rt = tt.charCodeAt(Lt);
            if (Rt < 128) pt[ht++] = Rt;
            else if (Rt < 2048) pt[ht++] = 192 | Rt >> 6, pt[ht++] = 128 | 63 & Rt;
            else if (Rt < 55296 || Rt > 57343) pt[ht++] = 224 | Rt >> 12, pt[ht++] = 128 | Rt >> 6 & 63, pt[ht++] = 128 | 63 & Rt;
            else {
              const At = Lt + 1 < tt.length ? tt.charCodeAt(Lt + 1) : 0;
              Rt < 56320 && At >= 56320 && At <= 57343 ? (Rt = 65536 + (Rt - 55296 << 10) + (At - 56320), Lt++, pt[ht++] = 240 | Rt >> 18, pt[ht++] = 128 | Rt >> 12 & 63, pt[ht++] = 128 | Rt >> 6 & 63, pt[ht++] = 128 | 63 & Rt) : (pt[ht++] = 239, pt[ht++] = 191, pt[ht++] = 189)
            }
          }
          return pt.slice(0, ht)
        }
      },
      Mt = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const pt = tt.trim().toLowerCase();
          if ("utf-8" === pt || "utf8" === pt || "unicode-1-1-utf-8" === pt) this.encoding = "utf-8";
          else if ("utf-16le" === pt || "utf-16" === pt) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== pt) throw new RangeError(`The encoding label provided ('${tt}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(tt) {
          const pt = tt ? Yt(tt) : new Uint8Array(0),
            ht = [];
          if ("utf-8" === this.encoding) {
            let tt = pt.length >= 3 && 239 === pt[0] && 187 === pt[1] && 191 === pt[2] ? 3 : 0;
            for (; tt < pt.length;) {
              const Lt = pt[tt];
              if (Lt < 128) {
                ht.push(Lt), tt++;
                continue
              }
              let Rt, At;
              if (Lt >= 194 && Lt < 224) Rt = 1, At = 31 & Lt;
              else if (Lt >= 224 && Lt < 240) Rt = 2, At = 15 & Lt;
              else {
                if (!(Lt >= 240 && Lt < 245)) {
                  ht.push(65533), tt++;
                  continue
                }
                Rt = 3, At = 7 & Lt
              }
              let bt = 224 === Lt ? 160 : 240 === Lt ? 144 : 128,
                Ut = 237 === Lt ? 159 : 244 === Lt ? 143 : 191,
                Gt = 1;
              for (; Gt <= Rt; Gt++) {
                const ht = tt + Gt < pt.length ? pt[tt + Gt] : 0;
                if (ht < bt || ht > Ut) break;
                At = At << 6 | 63 & ht, bt = 128, Ut = 191
              }
              tt += Gt, Gt <= Rt ? ht.push(65533) : At >= 65536 ? (At -= 65536, ht.push(55296 | At >> 10, 56320 | 1023 & At)) : ht.push(At)
            }
          } else {
            const tt = "utf-16le" === this.encoding,
              Lt = tt ? 255 : 254,
              Rt = tt ? 254 : 255;
            let At = pt.length >= 2 && pt[0] === Lt && pt[1] === Rt ? 2 : 0;
            for (; At + 1 < pt.length;) {
              const Lt = tt ? pt[At] | pt[At + 1] << 8 : pt[At] << 8 | pt[At + 1];
              if (At += 2, Lt >= 55296 && Lt <= 56319) {
                const Rt = At + 1 < pt.length ? tt ? pt[At] | pt[At + 1] << 8 : pt[At] << 8 | pt[At + 1] : -1;
                Rt >= 56320 && Rt <= 57343 ? (ht.push(Lt, Rt), At += 2) : ht.push(65533)
              } else Lt >= 56320 && Lt <= 57343 ? ht.push(65533) : ht.push(Lt)
            }
            At < pt.length && ht.push(65533)
          }
          let Lt = "";
          for (let Rt = 0; Rt < ht.length; Rt += 8192) Lt += String.fromCharCode(...ht.slice(Rt, Rt + 8192));
          return Lt
        }
      },
      Ct = new Mt,
      jt = new Dt,
      lt = tt => {
        for (let pt = 0; pt < tt.length; pt++) {
          if (tt.charCodeAt(pt) > 255) return !1
        }
        return !0
      },
      Xt = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      st = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      dt = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      Wt = tt => !tt || null == tt.primaries && null == tt.transfer && null == tt.matrix && null == tt.fullRange,
      ut = tt => tt instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && tt instanceof SharedArrayBuffer || ArrayBuffer.isView(tt);
    class Pt {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let tt;
        const pt = new Promise((pt => {
            let ht = !1;
            tt = () => {
              ht || (pt(), this.pending--, ht = !0)
            }
          })),
          ht = this.currentPromise;
        return this.currentPromise = pt, this.pending++, await ht, tt
      }
    }
    const gt = tt => [...tt].map((tt => tt.toString(16).padStart(2, "0"))).join(""),
      Ft = tt => (tt = (tt = (tt = (tt = (tt = tt >> 1 & 1431655765 | (1431655765 & tt) << 1) >> 2 & 858993459 | (858993459 & tt) << 2) >> 4 & 252645135 | (252645135 & tt) << 4) >> 8 & 16711935 | (16711935 & tt) << 8) >> 16 & 65535 | (65535 & tt) << 16) >>> 0,
      nt = (tt, pt, ht) => {
        let Lt = 0,
          Rt = tt.length - 1,
          At = -1;
        for (; Lt <= Rt;) {
          const bt = Lt + (Rt - Lt + 1) / 2 | 0;
          ht(tt[bt]) <= pt ? (At = bt, Lt = bt + 1) : Rt = bt - 1
        }
        return At
      },
      vt = () => {
        let tt, pt;
        return {
          promise: new Promise(((ht, Lt) => {
            tt = ht, pt = Lt
          })),
          resolve: tt,
          reject: pt
        }
      },
      Zt = (tt, pt) => {
        for (let ht = tt.length - 1; ht >= 0; ht--)
          if (pt(tt[ht])) return ht;
        return -1
      },
      yt = tt => {
        throw new Error(`Unexpected value: ${tt}`)
      },
      Nt = (tt, pt, ht) => {
        const Lt = tt.getUint8(pt),
          Rt = tt.getUint8(pt + 1),
          At = tt.getUint8(pt + 2);
        return ht ? Lt | Rt << 8 | At << 16 : Lt << 16 | Rt << 8 | At
      },
      wt = (tt, pt, ht, Lt) => {
        ht >>>= 0, ht &= 16777215, Lt ? (tt.setUint8(pt, 255 & ht), tt.setUint8(pt + 1, ht >>> 8 & 255), tt.setUint8(pt + 2, ht >>> 16 & 255)) : (tt.setUint8(pt, ht >>> 16 & 255), tt.setUint8(pt + 1, ht >>> 8 & 255), tt.setUint8(pt + 2, 255 & ht))
      },
      xt = (tt, pt, ht, Lt) => {
        (ht = Vt(ht, -8388608, 8388607)) < 0 && (ht = ht + 16777216 & 16777215), wt(tt, pt, ht, Lt)
      },
      Ht = (tt, pt, ht, Lt) => {
        Lt ? (tt.setUint32(pt + 0, ht, !0), tt.setInt32(pt + 4, Math.floor(ht / 2 ** 32), !0)) : (tt.setInt32(pt + 0, Math.floor(ht / 2 ** 32), !0), tt.setUint32(pt + 4, ht, !0))
      },
      Vt = (tt, pt, ht) => Math.max(pt, Math.min(ht, tt)),
      ct = (tt, pt, ht) => tt + (pt - tt) * ht,
      zt = (tt, pt) => tt - Math.floor(tt / pt) * pt,
      Et = "und",
      St = (tt, pt) => Math.round(tt / pt) * pt,
      Jt = (tt, pt) => Math.round(tt * pt) / pt,
      tp = (tt, pt) => Math.floor(tt * pt) / pt,
      pp = tt => {
        let pt = 0;
        for (; tt;) pt++, tt >>= 1;
        return pt
      },
      hp = tt => {
        let pt = 0;
        for (; 0 !== tt;) tt &= tt - 1, pt++;
        return pt
      },
      Lp = /^[a-z]{3}$/,
      Rp = tt => Lp.test(tt),
      Ap = 1e6 * (1 + Number.EPSILON),
      bp = (tt, pt) => {
        const ht = tt < 0 ? -1 : 1;
        let Lt = 0,
          Rt = 1,
          At = 1,
          bt = 0,
          Ut = tt = Math.abs(tt);
        for (;;) {
          const tt = Math.floor(Ut),
            Gt = tt * At + Lt,
            et = tt * bt + Rt;
          if (et > pt) return {
            num: ht * At,
            den: bt
          };
          if (Lt = At, Rt = bt, At = Gt, bt = et, Ut = 1 / (Ut - tt), !isFinite(Ut)) break
        }
        return {
          num: ht * At,
          den: bt
        }
      };
    class Up {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(tt) {
        return this.currentPromise = this.currentPromise.then(tt)
      }
    }
    let Gp = null;
    const ep = () => null !== Gp ? Gp : Gp = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let kp = null;
    const mp = () => null !== kp ? kp : kp = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let Tp = null;
    const Op = () => null !== Tp ? Tp : Tp = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const rp = tt => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${tt} is not available in this environment.` : `${tt} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      fp = tt => tt instanceof DOMException && "QuotaExceededError" === tt.name && /reclaimed/i.test(tt.message),
      Kp = (async () => {})().constructor,
      ip = tt => tt instanceof Kp || tt instanceof Promise || "function" === typeof tt?.then,
      qp = (tt, pt) => -1 !== tt ? tt : pt,
      op = function*(tt) {
        for (const pt in tt) {
          const ht = tt[pt];
          void 0 !== ht && (yield {
            key: pt,
            value: ht
          })
        }
      },
      Ip = tt => {
        switch (tt.toLowerCase()) {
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
      Qp = tt => {
        let pt = "";
        for (let ht = 0; ht < tt.length; ht++) pt += String.fromCharCode(tt[ht]);
        return btoa(pt)
      },
      Yp = (tt, pt) => {
        if (tt.length !== pt.length) return !1;
        for (let ht = 0; ht < tt.length; ht++)
          if (tt[ht] !== pt[ht]) return !1;
        return !0
      },
      Bp = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      Dp = tt => "number" === typeof tt && !Number.isNaN(tt),
      Mp = (tt, pt) => {
        if (pt.includes("://")) return pt;
        if (tt.includes("://")) {
          const pt = tt.indexOf("?"); - 1 !== pt && (tt = tt.slice(0, pt))
        }
        let ht;
        if (pt.startsWith("/")) {
          const Lt = tt.indexOf("://");
          if (-1 === Lt) ht = pt;
          else {
            const Rt = tt.indexOf("/", Lt + 3);
            ht = -1 === Rt ? tt + pt : tt.slice(0, Rt) + pt
          }
        } else {
          const Lt = tt.lastIndexOf("/");
          ht = -1 === Lt ? pt : tt.slice(0, Lt + 1) + pt
        }
        let Lt = "";
        const Rt = ht.indexOf("://");
        if (-1 !== Rt) {
          const tt = ht.indexOf("/", Rt + 3); - 1 !== tt && (Lt = ht.slice(0, tt), ht = ht.slice(tt))
        }
        const At = ht.split("/"),
          bt = [];
        for (const Ut of At) ".." === Ut ? bt.pop() : "." !== Ut && bt.push(Ut);
        return Lt + bt.join("/")
      },
      Cp = (tt, pt) => {
        let ht = -1,
          Lt = 1 / 0;
        for (let Rt = 0; Rt < tt.length; Rt++) {
          const At = pt(tt[Rt]);
          At < Lt && (Lt = At, ht = Rt)
        }
        return ht
      },
      jp = (tt, pt) => {
        let ht = -1,
          Lt = -1 / 0;
        for (let Rt = 0; Rt < tt.length; Rt++) {
          const At = pt(tt[Rt]);
          At > Lt && (Lt = At, ht = Rt)
        }
        return ht
      },
      lp = tt => {
        Lt(Number.isInteger(tt.num)), Lt(Number.isInteger(tt.den)), Lt(0 !== tt.den);
        let pt = Math.abs(tt.num),
          ht = Math.abs(tt.den);
        for (; 0 !== ht;) {
          const tt = pt % ht;
          pt = ht, ht = tt
        }
        const Rt = pt || 1;
        return {
          num: tt.num / Rt,
          den: tt.den / Rt
        }
      },
      Xp = (tt, pt) => {
        if ("object" !== typeof tt || !tt) throw new TypeError(`${pt} must be an object.`);
        if (!Number.isInteger(tt.left) || tt.left < 0) throw new TypeError(`${pt}.left must be a non-negative integer.`);
        if (!Number.isInteger(tt.top) || tt.top < 0) throw new TypeError(`${pt}.top must be a non-negative integer.`);
        if (!Number.isInteger(tt.width) || tt.width < 0) throw new TypeError(`${pt}.width must be a non-negative integer.`);
        if (!Number.isInteger(tt.height) || tt.height < 0) throw new TypeError(`${pt}.height must be a non-negative integer.`)
      };
    let sp, dp = 1;
    const Wp = new Map,
      Pp = new Map,
      gp = () => "undefined" === typeof window,
      Fp = () => {
        const tt = new Map,
          pt = new Map;
        self.onmessage = ht => {
          const Lt = ht.data;
          switch (Lt.type) {
            case "set-timeout": {
              const pt = setTimeout((() => {
                tt.delete(Lt.timerId), self.postMessage({
                  type: "fire",
                  timerId: Lt.timerId
                })
              }), Lt.delay);
              tt.set(Lt.timerId, pt)
            }
            break;
            case "set-interval": {
              const tt = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: Lt.timerId
                })
              }), Lt.delay);
              pt.set(Lt.timerId, tt)
            }
            break;
            case "clear-timeout": {
              const pt = tt.get(Lt.timerId);
              void 0 !== pt && (clearTimeout(pt), tt.delete(Lt.timerId))
            }
            break;
            case "clear-interval": {
              const tt = pt.get(Lt.timerId);
              void 0 !== tt && (clearInterval(tt), pt.delete(Lt.timerId))
            }
          }
        }
      },
      np = () => {
        if (sp) return sp;
        const tt = `(${Fp.toString()})();`,
          pt = URL.createObjectURL(new Blob([tt], {
            type: "text/javascript"
          }));
        return sp = new Worker(pt), URL.revokeObjectURL(pt), sp.onmessage = tt => {
          const pt = tt.data,
            ht = Wp.get(pt.timerId);
          if (ht) return Wp.delete(pt.timerId), void ht();
          const Lt = Pp.get(pt.timerId);
          Lt && Lt()
        }, sp
      },
      vp = (tt, pt) => {
        if (gp()) return {
          id: setInterval(tt, pt)
        };
        const ht = dp++;
        return Pp.set(ht, (() => {
          tt()
        })), np().postMessage({
          type: "set-interval",
          timerId: ht,
          delay: pt
        }), {
          id: ht
        }
      },
      Zp = tt => {
        gp() ? clearInterval(tt.id) : (Lt("number" === typeof tt.id), Pp.delete(tt.id), np().postMessage({
          type: "clear-interval",
          timerId: tt.id
        }))
      },
      yp = tt => new Promise((pt => setTimeout(pt, tt))),
      Np = tt => Array.isArray(tt) ? tt : [tt];
    class wp {
      constructor() {
        this._listeners = new Map
      }
      on(tt, pt, ht) {
        this._listeners.has(tt) || this._listeners.set(tt, new Set);
        const Lt = {
          fm: pt,
          once: ht?.once ?? !1
        };
        return this._listeners.get(tt).add(Lt), () => {
          this._listeners.get(tt)?.delete(Lt)
        }
      }
      _emit() {
        for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
        const [Lt, Rt] = pt, At = this._listeners.get(Lt);
        if (At)
          for (const Ut of At) {
            try {
              Ut.fm(Rt)
            } catch (bt) {
              console.error(bt)
            }
            Ut.once && At.delete(Ut)
          }
      }
    }
    const xp = tt => null !== tt && "object" === typeof tt && Object.getPrototypeOf(tt) === Object.prototype && Object.values(tt).every((tt => "string" === typeof tt))
  },
  44403: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => nh,
      h: () => vh,
      k: () => Fh,
      n: () => Ph,
      o: () => yh
    });
    var Lt = ht(44406),
      Rt = ht(44416);
    var At;
    ! function(tt) {
      tt[tt.FrameCount = 1] = "FrameCount", tt[tt.FileSize = 2] = "FileSize", tt[tt.Toc = 4] = "Toc"
    }(At || (At = {}));
    var bt = ht(44434),
      Ut = ht(44394);
    class Gt {
      constructor(tt, pt, ht, Lt, Rt) {
        this.bytes = tt, this.view = pt, this.offset = ht, this.start = Lt, this.end = Rt, this.bufferPos = Lt - ht
      }
      static tempFromBytes(tt) {
        return new Gt(tt, (0, Ut.sd)(tt), 0, 0, tt.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(tt) {
        this.bufferPos = tt - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(tt) {
        this.bufferPos += tt
      }
      slice(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - tt;
        if (tt < this.start || tt + pt > this.end) throw new RangeError("Slicing outside of original slice.");
        return new Gt(this.bytes, this.view, this.offset, tt, tt + pt)
      }
    }
    const et = (tt, pt) => {
        if (tt.filePos < tt.start || tt.filePos + pt > tt.end) throw new RangeError(`Tried reading [${tt.filePos}, ${tt.filePos+pt}), but slice is [${tt.start}, ${tt.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      kt = (tt, pt) => {
        et(tt, pt);
        const ht = tt.bytes.subarray(tt.bufferPos, tt.bufferPos + pt);
        return tt.bufferPos += pt, ht
      };
    var mt, Tt;
    ! function(tt) {
      tt[tt.Unsynchronisation = 128] = "Unsynchronisation", tt[tt.ExtendedHeader = 64] = "ExtendedHeader", tt[tt.ExperimentalIndicator = 32] = "ExperimentalIndicator", tt[tt.Footer = 16] = "Footer"
    }(mt || (mt = {})),
    function(tt) {
      tt[tt.ISO_8859_1 = 0] = "ISO_8859_1", tt[tt.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", tt[tt.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", tt[tt.UTF_8 = 3] = "UTF_8"
    }(Tt || (Tt = {}));
    var Ot = ht(44401);
    class rt {
      constructor(tt) {
        this.mutex = new Ut.e, this.trackTimestampInfo = new WeakMap, this.output = tt
      }
      onTrackClose(tt) {}
      validateTimestamp(tt, pt, ht) {
        let Lt = this.trackTimestampInfo.get(tt);
        if (Lt) {
          if (ht && (Lt.maxTimestampBeforeLastKeyPacket = Lt.maxTimestamp), null !== Lt.maxTimestampBeforeLastKeyPacket && pt < Lt.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${pt}s, but largest timestamp is ${Lt.maxTimestampBeforeLastKeyPacket}s.`);
          Lt.maxTimestamp = Math.max(Lt.maxTimestamp, pt)
        } else {
          if (!ht) throw new Error("First packet must be a key packet.");
          Lt = {
            maxTimestamp: pt,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(tt, Lt)
        }
      }
    }
    var ft = ht(44425),
      Kt = ht(44408);
    var it = ht(44447),
      qt = ht(44438);
    class ot {
      constructor(tt) {
        this.writer = tt, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(tt) {
        this.helperView.setUint32(0, tt, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(tt) {
        this.helperView.setUint32(0, Math.floor(tt / 2 ** 32), !1), this.helperView.setUint32(4, tt, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(tt) {
        for (let pt = 0; pt < tt.length; pt++) this.helperView.setUint8(pt % 8, tt.charCodeAt(pt)), pt % 8 === 7 && this.writer.write(this.helper);
        tt.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, tt.length % 8))
      }
      writeBox(tt) {
        if (this.offsets.set(tt, this.writer.getPos()), tt.contents && !tt.children) this.writeBoxHeader(tt, tt.size ?? tt.contents.byteLength + 8), this.writer.write(tt.contents);
        else {
          const pt = this.writer.getPos();
          if (this.writeBoxHeader(tt, 0), tt.contents && this.writer.write(tt.contents), tt.children)
            for (const Rt of tt.children) Rt && this.writeBox(Rt);
          const ht = this.writer.getPos(),
            Lt = tt.size ?? ht - pt;
          this.writer.seek(pt), this.writeBoxHeader(tt, Lt), this.writer.seek(ht)
        }
      }
      writeBoxHeader(tt, pt) {
        this.writeU32(tt.largeSize ? 1 : pt), this.writeAscii(tt.type), tt.largeSize && this.writeU64(pt)
      }
      measureBoxHeader(tt) {
        return 8 + (tt.largeSize ? 8 : 0)
      }
      patchBox(tt) {
        const pt = this.offsets.get(tt);
        (0, Ut.J)(void 0 !== pt);
        const ht = this.writer.getPos();
        this.writer.seek(pt), this.writeBox(tt), this.writer.seek(ht)
      }
      measureBox(tt) {
        if (tt.contents && !tt.children) {
          return this.measureBoxHeader(tt) + tt.contents.byteLength
        } {
          let pt = this.measureBoxHeader(tt);
          if (tt.contents && (pt += tt.contents.byteLength), tt.children)
            for (const ht of tt.children) ht && (pt += this.measureBox(ht));
          return pt
        }
      }
    }
    const It = new Uint8Array(8),
      Qt = new DataView(It.buffer),
      Yt = tt => [(tt % 256 + 256) % 256],
      Bt = tt => (Qt.setUint16(0, tt, !1), [It[0], It[1]]),
      Dt = tt => (Qt.setInt16(0, tt, !1), [It[0], It[1]]),
      Mt = tt => (Qt.setUint32(0, tt, !1), [It[1], It[2], It[3]]),
      Ct = tt => (Qt.setUint32(0, tt, !1), [It[0], It[1], It[2], It[3]]),
      jt = tt => (Qt.setInt32(0, tt, !1), [It[0], It[1], It[2], It[3]]),
      lt = tt => (Qt.setUint32(0, Math.floor(tt / 2 ** 32), !1), Qt.setUint32(4, tt, !1), [It[0], It[1], It[2], It[3], It[4], It[5], It[6], It[7]]),
      Xt = tt => (Qt.setInt32(0, Math.floor(tt / 2 ** 32), !1), Qt.setUint32(4, tt, !1), [It[0], It[1], It[2], It[3], It[4], It[5], It[6], It[7]]),
      st = tt => (Qt.setInt16(0, 256 * tt, !1), [It[0], It[1]]),
      dt = tt => (Qt.setInt32(0, 65536 * tt, !1), [It[0], It[1], It[2], It[3]]),
      Wt = tt => (Qt.setInt32(0, 2 ** 30 * tt, !1), [It[0], It[1], It[2], It[3]]),
      ut = (tt, pt) => {
        const ht = [];
        let Lt = tt;
        do {
          let tt = 127 & Lt;
          Lt >>= 7, ht.length > 0 && (tt |= 128), ht.push(tt), void 0 !== pt && pt--
        } while (Lt > 0 || pt);
        return ht.reverse()
      },
      Pt = function(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const ht = Array(tt.length).fill(null).map(((pt, ht) => tt.charCodeAt(ht)));
        return pt && ht.push(0), ht
      },
      gt = tt => [dt(tt[0]), dt(tt[1]), Wt(tt[2]), dt(tt[3]), dt(tt[4]), Wt(tt[5]), dt(tt[6]), dt(tt[7]), Wt(tt[8])],
      Ft = (tt, pt, ht) => ({
        type: tt,
        contents: pt && new Uint8Array(pt.flat(10)),
        children: ht
      }),
      nt = (tt, pt, ht, Lt, Rt) => Ft(tt, [Yt(pt), Mt(ht), Lt ?? []], Rt),
      vt = () => Ft("styp", [Pt("iso5"), Ct(0), Pt("iso5"), Pt("iso6"), Pt("mp41"), Pt("cmfc"), Pt("dash")]),
      Zt = (tt, pt) => {
        const ht = Math.max(0, tt.minWrittenTimestamp);
        let Lt = Math.max(0, tt.maxWrittenEndTimestamp - ht);
        return Number.isFinite(Lt) || (Lt = 0), nt("sidx", 1, 0, [Ct(1), Ct(Th), lt(rh(ht, Th)), lt(0), Bt(0), Bt(1), Ct(2147483647 & pt), Ct(rh(Lt, Th)), Ct(0)])
      },
      yt = tt => ({
        type: "mdat",
        largeSize: tt
      }),
      Nt = tt => Ft("moov", void 0, [wt(tt.creationTime, tt.trackDatas), ...tt.trackDatas.map((pt => xt(pt, tt.creationTime))), tt.isFragmented ? dp(tt.trackDatas) : null, cp(tt)]),
      wt = (tt, pt) => {
        const ht = Math.max(0, ...pt.map((tt => Math.max(0, rh(fh(tt), Th) + rh(tt.startTimestampOffset ?? 0, Th))))),
          Lt = Math.max(0, ...pt.map((tt => tt.track.id))) + 1,
          Rt = !(0, Ut.Yb)(tt) || !(0, Ut.Yb)(ht),
          At = Rt ? lt : Ct;
        return nt("mvhd", +Rt, 0, [At(tt), At(tt), Ct(Th), At(ht), dt(1), st(1), Array(10).fill(0), gt(Ut.m), Array(24).fill(0), Ct(Lt)])
      },
      xt = (tt, pt) => {
        const ht = Oh(tt),
          Lt = null !== tt.startTimestampOffset && 0 !== tt.startTimestampOffset;
        return Ft("trak", void 0, [Ht(tt, pt), Lt ? Vt(tt) : null, ct(tt, pt), void 0 !== ht.name ? Ft("udta", void 0, [Ft("name", [...Ut.od.encode(ht.name)])]) : null])
      },
      Ht = (tt, pt) => {
        const ht = Math.max(0, rh(fh(tt), Th) + rh(tt.startTimestampOffset ?? 0, Th)),
          Lt = !(0, Ut.Yb)(pt) || !(0, Ut.Yb)(ht),
          Rt = Lt ? lt : Ct;
        let At;
        if ("video" === tt.type && tt.track.metadata.transformationMatrix) At = tt.track.metadata.transformationMatrix;
        else if ("video" === tt.type) {
          const {
            rotation: pt,
            flip: ht
          } = tt.track.metadata, Lt = (0, Ut.tc)((0, Ut.Pc)(pt ?? 0), (0, Ut.Xc)(ht ? -1 : 1, 1));
          At = (0, Ut.W)(Lt, tt.info.width, tt.info.height)
        } else At = Ut.m;
        let bt = 2;
        !1 !== tt.track.metadata.disposition?.default && (bt |= 1);
        const Gt = "video" === tt.type ? 0 : "audio" === tt.type ? 1 : "subtitle" === tt.type ? 2 : (0, Ut.I)(tt);
        return nt("tkhd", +Lt, bt, [Rt(pt), Rt(pt), Ct(tt.track.id), Ct(0), Rt(ht), Array(8).fill(0), Bt(0), Bt(Gt), st("audio" === tt.type ? 1 : 0), Bt(0), gt(At), dt("video" === tt.type ? tt.info.width : 0), dt("video" === tt.type ? tt.info.height : 0)])
      },
      Vt = tt => {
        const pt = tt.startTimestampOffset;
        if ((0, Ut.J)(null !== pt), pt > 0) {
          const ht = rh(pt, Th),
            Lt = rh(fh(tt), Th),
            Rt = !(0, Ut.Yb)(ht) || !(0, Ut.Yb)(Lt),
            At = Rt ? lt : Ct,
            bt = Rt ? Xt : jt;
          return Ft("edts", void 0, [nt("elst", Rt ? 1 : 0, 0, [Ct(2), At(ht), bt(-1), dt(1), At(Lt), bt(0), dt(1)])])
        } {
          const ht = rh(-pt, tt.timescale),
            Lt = Math.max(0, rh(fh(tt), Th) + rh(pt, Th)),
            Rt = !(0, Ut.Mb)(ht) || !(0, Ut.Yb)(Lt),
            At = Rt ? lt : Ct,
            bt = Rt ? Xt : jt;
          return Ft("edts", void 0, [nt("elst", Rt ? 1 : 0, 0, [Ct(1), At(Lt), bt(ht), dt(1)])])
        }
      },
      ct = (tt, pt) => Ft("mdia", void 0, [zt(tt, pt), Jt(!0, Et[tt.type], St[tt.type]), tp(tt)]),
      zt = (tt, pt) => {
        const ht = rh(fh(tt), tt.timescale),
          Lt = !(0, Ut.Yb)(pt) || !(0, Ut.Yb)(ht),
          Rt = Lt ? lt : Ct;
        return nt("mdhd", +Lt, 0, [Rt(pt), Rt(pt), Ct(tt.timescale), Rt(ht), Bt(Gh(tt.track.metadata.languageCode ?? Ut.B)), Bt(0)])
      },
      Et = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      St = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      Jt = function(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return nt("hdlr", 0, 0, [tt ? Pt("mhlr") : Ct(0), Pt(pt), Pt(Lt), Ct(0), Ct(0), Pt(ht, !0)])
      },
      tp = tt => Ft("minf", void 0, [pp[tt.type](), hp(), Ap(tt)]),
      pp = {
        video: () => nt("vmhd", 0, 1, [Bt(0), Bt(0), Bt(0), Bt(0)]),
        audio: () => nt("smhd", 0, 0, [Bt(0), Bt(0)]),
        subtitle: () => nt("nmhd", 0, 0)
      },
      hp = () => Ft("dinf", void 0, [Lp()]),
      Lp = () => nt("dref", 0, 0, [Ct(1)], [Rp()]),
      Rp = () => nt("url ", 0, 1),
      Ap = tt => {
        const pt = tt.compositionTimeOffsetTable.length > 1 || tt.compositionTimeOffsetTable.some((tt => 0 !== tt.sampleCompositionTimeOffset));
        return Ft("stbl", void 0, [bp(tt), Dp(tt), pt ? Xp(tt) : null, pt ? sp(tt) : null, Cp(tt), jp(tt), lp(tt), Mp(tt)])
      },
      bp = tt => {
        let pt;
        if ("video" === tt.type) pt = Up(hh(tt.track.source._codec, tt.info.decoderConfig.codec), tt);
        else if ("audio" === tt.type) {
          const ht = Rh(tt.track.source._codec, tt.info.decoderConfig.codec, tt.muxer.isQuickTime);
          (0, Ut.J)(ht), pt = Tp(ht, tt)
        } else "subtitle" === tt.type && (pt = Bp(bh[tt.track.source._codec], tt));
        return (0, Ut.J)(pt), nt("stsd", 0, 0, [Ct(1)], [pt])
      },
      Up = (tt, pt) => Ft(tt, [Array(6).fill(0), Bt(1), Bt(0), Bt(0), Array(12).fill(0), Bt(pt.info.width), Bt(pt.info.height), Ct(4718592), Ct(4718592), Ct(0), Bt(1), Yt(qt.c.length), Pt(qt.c), Array(31 - qt.c.length).fill(0), Bt(pt.info.hasAlphaChannel ? 32 : 24), Dt(65535)], [Lh[pt.track.source._codec]?.(pt) ?? null, ep(pt), (0, Ut.ab)(pt.info.decoderConfig.colorSpace) ? null : kp(pt), Gp(pt)]),
      Gp = tt => 0 === tt.avgBitrate && 0 === tt.maxBitrate ? null : Ft("btrt", [Ct(0), Ct(tt.maxBitrate), Ct(tt.avgBitrate)]),
      ep = tt => tt.info.pixelAspectRatio.num === tt.info.pixelAspectRatio.den ? null : Ft("pasp", [Ct(tt.info.pixelAspectRatio.num), Ct(tt.info.pixelAspectRatio.den)]),
      kp = tt => {
        const pt = tt.info.decoderConfig.colorSpace;
        return Ft("colr", [Pt(tt.muxer.isQuickTime ? "nclc" : "nclx"), Bt(null != pt?.primaries ? Ut.h[pt.primaries] : 2), Bt(null != pt?.transfer ? Ut.x[pt.transfer] : 2), Bt(null != pt?.matrix ? Ut.p[pt.matrix] : 2), tt.muxer.isQuickTime ? [] : Yt((pt?.fullRange ? 1 : 0) << 7)])
      },
      mp = tt => {
        if (!tt.info.decoderConfig) return null;
        const pt = tt.info.decoderConfig,
          ht = pt.codec.split("."),
          Lt = Number(ht[1]),
          Rt = Number(ht[2]),
          At = (Number(ht[3]) << 4) + ((ht[4] ? Number(ht[4]) : 1) << 1) + (ht[8] ? Number(ht[8]) : Number(pt.colorSpace?.fullRange ?? 0)),
          bt = ht[5] ? Number(ht[5]) : pt.colorSpace?.primaries ? Ut.h[pt.colorSpace.primaries] : 1,
          Gt = ht[6] ? Number(ht[6]) : pt.colorSpace?.transfer ? Ut.x[pt.colorSpace.transfer] : 1,
          et = ht[7] ? Number(ht[7]) : pt.colorSpace?.matrix ? Ut.p[pt.colorSpace.matrix] : 1;
        return nt("vpcC", 1, 0, [Yt(Lt), Yt(Rt), Yt(At), Yt(bt), Yt(Gt), Yt(et), Bt(0)])
      },
      Tp = (tt, pt) => {
        let ht, Lt = 0,
          At = 16;
        const bt = Rt.m.includes(pt.track.source._codec);
        if (bt) {
          const tt = pt.track.source._codec,
            {
              sampleSize: ht
            } = (0, Rt.V)(tt);
          At = 8 * ht, At > 16 && (Lt = 1)
        }
        if (pt.muxer.isQuickTime && (Lt = 1), 0 === Lt) ht = [Array(6).fill(0), Bt(1), Bt(Lt), Bt(0), Ct(0), Bt(pt.info.numberOfChannels), Bt(At), Bt(0), Bt(0), Bt(pt.info.sampleRate < 65536 ? pt.info.sampleRate : 0), Bt(0)];
        else {
          const tt = bt ? 0 : -2;
          ht = [Array(6).fill(0), Bt(1), Bt(Lt), Bt(0), Ct(0), Bt(pt.info.numberOfChannels), Bt(Math.min(At, 16)), Dt(tt), Bt(0), Bt(pt.info.sampleRate < 65536 ? pt.info.sampleRate : 0), Bt(0), bt ? [Ct(1), Ct(At / 8), Ct(pt.info.numberOfChannels * At / 8)] : [Ct(0), Ct(0), Ct(0)], Ct(2)]
        }
        return Ft(tt, ht, [Ah(pt.track.source._codec, pt.muxer.isQuickTime)?.(pt) ?? null, Gp(pt)])
      },
      Op = tt => {
        let pt;
        switch (tt.track.source._codec) {
          case "aac":
            pt = 64;
            break;
          case "mp3":
            pt = 107;
            break;
          case "vorbis":
            pt = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${tt.track.source._codec}`)
        }
        let ht = [...Yt(pt), ...Yt(21), ...Mt(0), ...Ct(tt.maxBitrate), ...Ct(tt.avgBitrate)];
        if (tt.info.decoderConfig.description) {
          const pt = (0, Ut.vd)(tt.info.decoderConfig.description);
          ht = [...ht, ...Yt(5), ...ut(pt.byteLength), ...pt]
        }
        return ht = [...Bt(1), ...Yt(0), ...Yt(4), ...ut(ht.length), ...ht, ...Yt(6), ...Yt(1), ...Yt(2)], ht = [...Yt(3), ...ut(ht.length), ...ht], nt("esds", 0, 0, ht)
      },
      rp = tt => Ft("wave", void 0, [fp(tt), Kp(tt), Ft("\0\0\0\0")]),
      fp = tt => Ft("frma", [Pt(Rh(tt.track.source._codec, tt.info.decoderConfig.codec, tt.muxer.isQuickTime))]),
      Kp = tt => {
        const {
          littleEndian: pt
        } = (0, Rt.V)(tt.track.source._codec);
        return Ft("enda", [Bt(+pt)])
      },
      ip = tt => {
        let pt = tt.info.numberOfChannels,
          ht = 3840,
          Lt = tt.info.sampleRate,
          Rt = 0,
          At = 0,
          bt = new Uint8Array(0);
        const Gt = tt.info.decoderConfig?.description;
        if (Gt) {
          (0, Ut.J)(Gt.byteLength >= 18);
          const tt = (0, Ut.vd)(Gt),
            et = (0, ft.wb)(tt);
          pt = et.outputChannelCount, ht = et.preSkip, Lt = et.inputSampleRate, Rt = et.outputGain, At = et.channelMappingFamily, et.channelMappingTable && (bt = et.channelMappingTable)
        }
        return Ft("dOps", [Yt(0), Yt(pt), Bt(ht), Ct(Lt), Dt(Rt), Yt(At), ...bt])
      },
      qp = tt => {
        const pt = tt.info.decoderConfig?.description;
        (0, Ut.J)(pt);
        const ht = (0, Ut.vd)(pt);
        return nt("dfLa", 0, 0, [...ht.subarray(4)])
      },
      op = tt => {
        const {
          littleEndian: pt,
          sampleSize: ht
        } = (0, Rt.V)(tt.track.source._codec);
        return nt("pcmC", 0, 0, [Yt(+pt), Yt(8 * ht)])
      },
      Ip = tt => {
        (0, Ut.J)(tt.info.primingPacket);
        const pt = (0, ft.lb)(tt.info.primingPacket.data);
        if (!pt) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const ht = new Uint8Array(3),
          Lt = new Kt.b(ht);
        return Lt.writeBits(2, pt.fscod), Lt.writeBits(5, pt.bsid), Lt.writeBits(3, pt.bsmod), Lt.writeBits(3, pt.acmod), Lt.writeBits(1, pt.lfeon), Lt.writeBits(5, pt.bitRateCode), Lt.writeBits(5, 0), Ft("dac3", [...ht])
      },
      Qp = tt => {
        (0, Ut.J)(tt.info.primingPacket);
        const pt = (0, ft.rb)(tt.info.primingPacket.data);
        if (!pt) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let ht = 16;
        for (const bt of pt.substreams) ht += 23, bt.numDepSub > 0 ? ht += 9 : ht += 1;
        const Lt = Math.ceil(ht / 8),
          Rt = new Uint8Array(Lt),
          At = new Kt.b(Rt);
        At.writeBits(13, pt.dataRate), At.writeBits(3, pt.substreams.length - 1);
        for (const bt of pt.substreams) At.writeBits(2, bt.fscod), At.writeBits(5, bt.bsid), At.writeBits(1, 0), At.writeBits(1, 0), At.writeBits(3, bt.bsmod), At.writeBits(3, bt.acmod), At.writeBits(1, bt.lfeon), At.writeBits(3, 0), At.writeBits(4, bt.numDepSub), bt.numDepSub > 0 ? At.writeBits(9, bt.chanLoc) : At.writeBits(1, 0);
        return Ft("dec3", [...Rt])
      },
      Yp = tt => {
        (0, Ut.J)(tt.info.primingPacket);
        const pt = (0, ft.nb)(tt.info.primingPacket.data);
        if (!pt) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return Ft("ddts", [...(0, ft.u)(pt)])
      },
      Bp = (tt, pt) => Ft(tt, [Array(6).fill(0), Bt(1)], [Uh[pt.track.source._codec](pt), Gp(pt)]),
      Dp = tt => nt("stts", 0, 0, [Ct(tt.timeToSampleTable.length), tt.timeToSampleTable.map((tt => [Ct(tt.sampleCount), Ct(tt.sampleDelta)]))]),
      Mp = tt => {
        if (tt.samples.every((tt => "key" === tt.type))) return null;
        const pt = [...tt.samples.entries()].filter((tt => {
          let [, pt] = tt;
          return "key" === pt.type
        }));
        return nt("stss", 0, 0, [Ct(pt.length), pt.map((tt => {
          let [pt] = tt;
          return Ct(pt + 1)
        }))])
      },
      Cp = tt => nt("stsc", 0, 0, [Ct(tt.compactlyCodedChunkTable.length), tt.compactlyCodedChunkTable.map((tt => [Ct(tt.firstChunk), Ct(tt.samplesPerChunk), Ct(1)]))]),
      jp = tt => {
        if ("audio" === tt.type && tt.info.requiresPcmTransformation) {
          const {
            sampleSize: pt
          } = (0, Rt.V)(tt.track.source._codec);
          return nt("stsz", 0, 0, [Ct(pt * tt.info.numberOfChannels), Ct(tt.samples.reduce(((pt, ht) => pt + rh(ht.duration, tt.timescale)), 0))])
        }
        return nt("stsz", 0, 0, [Ct(0), Ct(tt.samples.length), tt.samples.map((tt => Ct(tt.size)))])
      },
      lp = tt => tt.finalizedChunks.length > 0 && (0, Ut.jc)(tt.finalizedChunks).offset >= 2 ** 32 ? nt("co64", 0, 0, [Ct(tt.finalizedChunks.length), tt.finalizedChunks.map((tt => lt(tt.offset)))]) : nt("stco", 0, 0, [Ct(tt.finalizedChunks.length), tt.finalizedChunks.map((tt => Ct(tt.offset)))]),
      Xp = tt => nt("ctts", 1, 0, [Ct(tt.compositionTimeOffsetTable.length), tt.compositionTimeOffsetTable.map((tt => [Ct(tt.sampleCount), jt(tt.sampleCompositionTimeOffset)]))]),
      sp = tt => {
        let pt = 1 / 0,
          ht = -1 / 0,
          Lt = 1 / 0,
          Rt = -1 / 0;
        (0, Ut.J)(tt.compositionTimeOffsetTable.length > 0), (0, Ut.J)(tt.samples.length > 0);
        for (let bt = 0; bt < tt.compositionTimeOffsetTable.length; bt++) {
          const Lt = tt.compositionTimeOffsetTable[bt];
          pt = Math.min(pt, Lt.sampleCompositionTimeOffset), ht = Math.max(ht, Lt.sampleCompositionTimeOffset)
        }
        for (let bt = 0; bt < tt.samples.length; bt++) {
          const pt = tt.samples[bt];
          Lt = Math.min(Lt, rh(pt.timestamp, tt.timescale)), Rt = Math.max(Rt, rh(pt.timestamp + pt.duration, tt.timescale))
        }
        const At = Math.max(-pt, 0);
        return Rt >= 2 ** 31 ? null : nt("cslg", 0, 0, [jt(At), jt(pt), jt(ht), jt(Lt), jt(Rt)])
      },
      dp = tt => Ft("mvex", void 0, tt.map(Wp)),
      Wp = tt => nt("trex", 0, 0, [Ct(tt.track.id), Ct(1), Ct(0), Ct(0), Ct(0)]),
      Pp = (tt, pt) => Ft("moof", void 0, [gp(tt), ...pt.map(np)]),
      gp = tt => nt("mfhd", 0, 0, [Ct(tt)]),
      Fp = tt => {
        let pt = 0,
          ht = 0;
        const Lt = "delta" === tt.type;
        return ht |= +Lt, pt |= Lt ? 1 : 2, pt << 24 | ht << 16
      },
      np = tt => Ft("traf", void 0, [vp(tt), Zp(tt), yp(tt)]),
      vp = tt => {
        (0, Ut.J)(tt.currentChunk);
        let pt = 0;
        pt |= 8, pt |= 16, pt |= 32, pt |= 131072;
        const ht = tt.currentChunk.samples[1] ?? tt.currentChunk.samples[0],
          Lt = {
            duration: ht.timescaleUnitsToNextSample,
            size: ht.size,
            flags: Fp(ht)
          };
        return nt("tfhd", 0, 131128, [Ct(tt.track.id), Ct(Lt.duration), Ct(Lt.size), Ct(Lt.flags)])
      },
      Zp = tt => ((0, Ut.J)(tt.currentChunk), nt("tfdt", 1, 0, [lt(rh(tt.currentChunk.startTimestamp, tt.timescale))])),
      yp = tt => {
        (0, Ut.J)(tt.currentChunk);
        const pt = tt.currentChunk.samples.map((tt => tt.timescaleUnitsToNextSample)),
          ht = tt.currentChunk.samples.map((tt => tt.size)),
          Lt = tt.currentChunk.samples.map(Fp),
          Rt = tt.currentChunk.samples.map((pt => rh(pt.timestamp - pt.decodeTimestamp, tt.timescale))),
          At = new Set(pt),
          bt = new Set(ht),
          Gt = new Set(Lt),
          et = new Set(Rt),
          kt = 2 === Gt.size && Lt[0] !== Lt[1],
          mt = At.size > 1,
          Tt = bt.size > 1,
          Ot = !kt && Gt.size > 1,
          rt = et.size > 1 || [...et].some((tt => 0 !== tt));
        let ft = 0;
        return ft |= 1, ft |= 4 * +kt, ft |= 256 * +mt, ft |= 512 * +Tt, ft |= 1024 * +Ot, ft |= 2048 * +rt, nt("trun", 1, ft, [Ct(tt.currentChunk.samples.length), Ct(tt.currentChunk.offset - tt.currentChunk.moofOffset || 0), kt ? Ct(Lt[0]) : [], tt.currentChunk.samples.map(((tt, At) => [mt ? Ct(pt[At]) : [], Tt ? Ct(ht[At]) : [], Ot ? Ct(Lt[At]) : [], rt ? jt(Rt[At]) : []]))])
      },
      Np = tt => nt("tfra", 1, 0, [Ct(tt.track.id), Ct(63), Ct(tt.finalizedChunks.length), tt.finalizedChunks.map((pt => [lt(rh(pt.samples[0].timestamp, tt.timescale)), lt(pt.moofOffset), Ct(pt.trafIndex + 1), Ct(1), Ct(1)]))]),
      wp = () => nt("mfro", 0, 0, [Ct(0)]),
      xp = () => Ft("vtte"),
      Hp = (tt, pt, ht, Lt, Rt) => Ft("vttc", void 0, [null !== Rt ? Ft("vsid", [jt(Rt)]) : null, null !== ht ? Ft("iden", [...Ut.od.encode(ht)]) : null, null !== pt ? Ft("ctim", [...Ut.od.encode((0, it.g)(pt))]) : null, null !== Lt ? Ft("sttg", [...Ut.od.encode(Lt)]) : null, Ft("payl", [...Ut.od.encode(tt)])]),
      Vp = tt => Ft("vtta", [...Ut.od.encode(tt)]),
      cp = tt => {
        const pt = [],
          ht = tt.format._options.metadataFormat ?? "auto",
          Lt = tt.output._metadataTags;
        if ("mdir" === ht || "auto" === ht && !tt.isQuickTime) {
          const tt = Jp(Lt);
          tt && pt.push(tt)
        } else if ("mdta" === ht) {
          const tt = th(Lt);
          tt && pt.push(tt)
        } else("udta" === ht || "auto" === ht && tt.isQuickTime) && zp(pt, tt.output._metadataTags);
        return 0 === pt.length ? null : Ft("udta", void 0, pt)
      },
      zp = (tt, pt) => {
        for (const {
            key: ht,
            value: Lt
          }
          of(0, Ut.gc)(pt)) switch (ht) {
          case "title":
            tt.push(ap("\xa9nam", Lt));
            break;
          case "description":
            tt.push(ap("\xa9des", Lt));
            break;
          case "artist":
            tt.push(ap("\xa9ART", Lt));
            break;
          case "album":
            tt.push(ap("\xa9alb", Lt));
            break;
          case "albumArtist":
            tt.push(ap("albr", Lt));
            break;
          case "genre":
            tt.push(ap("\xa9gen", Lt));
            break;
          case "date":
            tt.push(ap("\xa9day", Lt.toISOString().slice(0, 10)));
            break;
          case "comment":
            tt.push(ap("\xa9cmt", Lt));
            break;
          case "lyrics":
            tt.push(ap("\xa9lyr", Lt));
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
            (0, Ut.I)(ht)
        }
        if (pt.raw)
          for (const ht in pt.raw) {
            const Lt = pt.raw[ht];
            null == Lt || 4 !== ht.length || tt.some((tt => tt.type === ht)) || ("string" === typeof Lt ? tt.push(ap(ht, Lt)) : Lt instanceof Uint8Array && tt.push(Ft(ht, Array.from(Lt))))
          }
      },
      ap = (tt, pt) => {
        const ht = Ut.od.encode(pt);
        return Ft(tt, [Bt(ht.length), Bt(Gh("und")), Array.from(ht)])
      },
      Ep = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      Sp = (tt, pt) => {
        const ht = [];
        for (const {
            key: Lt,
            value: Rt
          }
          of(0, Ut.gc)(tt)) switch (Lt) {
          case "title":
            ht.push({
              key: pt ? "title" : "\xa9nam",
              value: ph(Rt)
            });
            break;
          case "description":
            ht.push({
              key: pt ? "description" : "\xa9des",
              value: ph(Rt)
            });
            break;
          case "artist":
            ht.push({
              key: pt ? "artist" : "\xa9ART",
              value: ph(Rt)
            });
            break;
          case "album":
            ht.push({
              key: pt ? "album" : "\xa9alb",
              value: ph(Rt)
            });
            break;
          case "albumArtist":
            ht.push({
              key: pt ? "album_artist" : "aART",
              value: ph(Rt)
            });
            break;
          case "comment":
            ht.push({
              key: pt ? "comment" : "\xa9cmt",
              value: ph(Rt)
            });
            break;
          case "genre":
            ht.push({
              key: pt ? "genre" : "\xa9gen",
              value: ph(Rt)
            });
            break;
          case "beatsPerMinute":
            pt || ht.push({
              key: "tmpo",
              value: Ft("data", [Ct(21), Ct(0), Bt(Rt)])
            });
            break;
          case "lyrics":
            ht.push({
              key: pt ? "lyrics" : "\xa9lyr",
              value: ph(Rt)
            });
            break;
          case "date":
            ht.push({
              key: pt ? "date" : "\xa9day",
              value: ph(Rt.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const tt of Rt) "coverFront" === tt.kind && ht.push({
              key: "covr",
              value: Ft("data", [Ct(Ep[tt.mimeType] ?? 0), Ct(0), Array.from(tt.data)])
            });
            break;
          case "trackNumber":
            if (pt) {
              const pt = void 0 !== tt.tracksTotal ? `${Rt}/${tt.tracksTotal}` : Rt.toString();
              ht.push({
                key: "track",
                value: ph(pt)
              })
            } else ht.push({
              key: "trkn",
              value: Ft("data", [Ct(0), Ct(0), Bt(0), Bt(Rt), Bt(tt.tracksTotal ?? 0), Bt(0)])
            });
            break;
          case "discNumber":
            pt || ht.push({
              key: "disc",
              value: Ft("data", [Ct(0), Ct(0), Bt(0), Bt(Rt), Bt(tt.discsTotal ?? 0), Bt(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, Ut.I)(Lt)
        }
        if (tt.raw)
          for (const Lt in tt.raw) {
            const Rt = tt.raw[Lt];
            null == Rt || !pt && 4 !== Lt.length || ht.some((tt => tt.key === Lt)) || ("string" === typeof Rt ? ht.push({
              key: Lt,
              value: ph(Rt)
            }) : Rt instanceof Uint8Array ? ht.push({
              key: Lt,
              value: Ft("data", [Ct(0), Ct(0), Array.from(Rt)])
            }) : Rt instanceof Ot.h && ht.push({
              key: Lt,
              value: Ft("data", [Ct(Ep[Rt.mimeType] ?? 0), Ct(0), Array.from(Rt.data)])
            }))
          }
        return ht
      },
      Jp = tt => {
        const pt = Sp(tt, !1);
        return 0 === pt.length ? null : nt("meta", 0, 0, void 0, [Jt(!1, "mdir", "", "appl"), Ft("ilst", void 0, pt.map((tt => Ft(tt.key, void 0, [tt.value]))))])
      },
      th = tt => {
        const pt = Sp(tt, !0);
        return 0 === pt.length ? null : Ft("meta", void 0, [Jt(!1, "mdta", ""), nt("keys", 0, 0, [Ct(pt.length)], pt.map((tt => Ft("mdta", [...Ut.od.encode(tt.key)])))), Ft("ilst", void 0, pt.map(((tt, pt) => {
          const ht = String.fromCharCode(...Ct(pt + 1));
          return Ft(ht, void 0, [tt.value])
        })))])
      },
      ph = tt => Ft("data", [Ct(1), Ct(0), ...Ut.od.encode(tt)]),
      hh = (tt, pt) => {
        switch (tt) {
          case "avc":
            return pt.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return pt
        }
      },
      Lh = {
        avc: tt => tt.info.decoderConfig && Ft("avcC", [...(0, Ut.vd)(tt.info.decoderConfig.description)]),
        hevc: tt => tt.info.decoderConfig && Ft("hvcC", [...(0, Ut.vd)(tt.info.decoderConfig.description)]),
        vp8: mp,
        vp9: mp,
        av1: tt => Ft("av1C", (0, Rt.I)(tt.info.decoderConfig.codec)),
        prores: null
      },
      Rh = (tt, pt, ht) => {
        switch (tt) {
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
            return pt
        }
        if (ht) switch (tt) {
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
        } else switch (tt) {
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
      Ah = (tt, pt) => {
        switch (tt) {
          case "aac":
          case "mp3":
          case "vorbis":
            return Op;
          case "opus":
            return ip;
          case "flac":
            return qp;
          case "ac3":
            return Ip;
          case "eac3":
            return Qp;
          case "dts":
            return Yp
        }
        if (pt) switch (tt) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return rp
        } else switch (tt) {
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
            return op
        }
        return null
      },
      bh = {
        webvtt: "wvtt"
      },
      Uh = {
        webvtt: tt => Ft("vttC", [...Ut.od.encode(tt.info.config.description)])
      },
      Gh = tt => {
        (0, Ut.J)(3 === tt.length);
        let pt = 0;
        for (let ht = 0; ht < 3; ht++) pt <<= 5, pt += tt.charCodeAt(ht) - 96;
        return pt
      };
    var eh = ht(44450),
      kh = ht(44459);
    const mh = tt => {
        const pt = tt.filePos,
          ht = kt(tt, 9),
          Lt = new Kt.b(ht);
        if (4095 !== Lt.readBits(12)) return null;
        Lt.skipBits(1);
        if (0 !== Lt.readBits(2)) return null;
        const Rt = Lt.readBits(1),
          At = Lt.readBits(2) + 1,
          bt = Lt.readBits(4);
        if (15 === bt) return null;
        Lt.skipBits(1);
        const Ut = Lt.readBits(3);
        if (0 === Ut) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        Lt.skipBits(1), Lt.skipBits(1), Lt.skipBits(1), Lt.skipBits(1);
        const Gt = Lt.readBits(13);
        Lt.skipBits(11);
        const et = Lt.readBits(2) + 1;
        if (1 !== et) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let mt = null;
        return 1 === Rt ? tt.filePos -= 2 : mt = Lt.readBits(16), {
          objectType: At,
          samplingFrequencyIndex: bt,
          channelConfiguration: Ut,
          frameLength: Gt,
          numberOfAacFrames: et,
          crcCheck: mt,
          startPos: pt
        }
      },
      Th = 57600,
      Oh = tt => {
        const pt = {},
          ht = tt.track;
        return void 0 !== ht.metadata.name && (pt.name = ht.metadata.name), pt
      },
      rh = function(tt, pt) {
        const ht = tt * pt;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(ht) : ht
      },
      fh = tt => {
        if (0 === tt.samples.length) return 0;
        let pt = 1 / 0,
          ht = -1 / 0;
        for (let Lt = 0; Lt < tt.samples.length; Lt++) {
          const Rt = tt.samples[Lt];
          Rt.timestamp < pt && (pt = Rt.timestamp), Rt.timestamp + Rt.duration > ht && (ht = Rt.timestamp + Rt.duration)
        }
        return pt === 1 / 0 ? 0 : ht - pt
      };
    class Kh extends rt {
      constructor(tt, pt) {
        super(tt), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new kh.b, this.auxWriter = new eh.d(this.auxTarget, !1), this.auxBoxWriter = new ot(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, Ut.Ec)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = pt, this.formatOptions = {
          ...pt._options
        }, this.isQuickTime = pt instanceof vh, this.isCmaf = pt instanceof nh, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (pt instanceof nh ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const tt = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((tt => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : tt instanceof kh.b)), this.boxWriter = new ot(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof kh.b && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const tt = await this.output._getInitTarget(),
            pt = new eh.d(tt, !0);
          pt.start(), this.initWriter = pt, this.initBoxWriter = new ot(pt)
        }
        const pt = this.output.tracks.some((tt => tt.isVideoTrack() && "avc" === tt.source._codec));
        {
          const tt = this.initBoxWriter ?? this.boxWriter;
          if ((0, Ut.J)(tt), this.formatOptions.onFtyp && tt.writer.startTrackingWrites(), tt.writeBox((tt => {
              const pt = 512;
              return tt.isQuickTime ? Ft("ftyp", [Pt("qt  "), Ct(pt), Pt("qt  ")]) : tt.fragmented ? tt.cmaf ? Ft("ftyp", [Pt("iso5"), Ct(pt), Pt("iso5"), Pt("iso6"), Pt("mp41"), Pt("cmfc"), Pt("dash")]) : Ft("ftyp", [Pt("iso5"), Ct(pt), Pt("iso5"), Pt("iso6"), Pt("mp41")]) : Ft("ftyp", [Pt("isom"), Ct(pt), Pt("isom"), tt.holdsAvc ? Pt("avc1") : [], Pt("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: pt,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: pt,
              start: ht
            } = tt.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(pt, ht)
          }
          this.ftypSize = tt.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const ht of this.output.tracks)
            if (void 0 === ht.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, Ut.J)(this.writer), (0, Ut.J)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = yt(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const ht of this.output.tracks) ht.isVideoTrack() && ht.metadata.decoderConfig ? this.getVideoTrackData(ht, ht.metadata.primingPacket ?? null, {
          decoderConfig: ht.metadata.decoderConfig
        }) : ht.isAudioTrack() && ht.metadata.decoderConfig && this.getAudioTrackData(ht, ht.metadata.primingPacket ?? null, {
          decoderConfig: ht.metadata.decoderConfig
        });
        tt()
      }
      allTracksAreKnown() {
        for (const tt of this.output.tracks)
          if (!tt.source._closed && !this.trackDatas.some((pt => pt.track === tt))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const tt = this.trackDatas.map((tt => {
          if ("video" === tt.type) return tt.info.decoderConfig.codec;
          if ("audio" === tt.type) return tt.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [tt.track.source._codec]
        }));
        return (tt => {
          let pt = (tt.hasVideo ? "video/" : tt.hasAudio ? "audio/" : "application/") + (tt.isQuickTime ? "quicktime" : "mp4");
          tt.codecStrings.length > 0 && (pt += `; codecs="${[...new Set(tt.codecStrings)].join(", ")}"`);
          return pt
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((tt => "video" === tt.type)),
          hasAudio: this.trackDatas.some((tt => "audio" === tt.type)),
          codecStrings: tt
        })
      }
      getVideoTrackData(tt, pt, ht) {
        const Lt = this.trackDatas.find((pt => pt.track === tt));
        if (Lt) return Lt;
        (0, Rt.eb)(ht, tt.source._codec), (0, Ut.J)(ht), (0, Ut.J)(ht.decoderConfig);
        const At = {
          ...ht.decoderConfig
        };
        (0, Ut.J)(void 0 !== At.codedWidth), (0, Ut.J)(void 0 !== At.codedHeight);
        let bt = !1;
        if ("avc" !== tt.source._codec || At.description) {
          if ("hevc" === tt.source._codec && !At.description) {
            if (!pt) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const tt = (0, ft.T)(pt.data);
            if (!tt) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            At.description = (0, ft.Db)(tt), bt = !0
          }
        } else {
          if (!pt) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const tt = (0, ft.N)(pt.data);
          if (!tt) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          At.description = (0, ft.Bb)(tt), bt = !0
        }
        const Gt = (0, Ut.hb)(1 / (tt.metadata.frameRate ?? Th), 1e6).den,
          et = At.displayAspectWidth,
          kt = At.displayAspectHeight,
          mt = void 0 === et || void 0 === kt ? {
            num: 1,
            den: 1
          } : (0, Ut.kd)({
            num: et * At.codedHeight,
            den: kt * At.codedWidth
          }),
          Tt = "ap4h" === At.codec || "ap4x" === At.codec,
          Ot = {
            muxer: this,
            track: tt,
            type: "video",
            info: {
              width: At.codedWidth,
              height: At.codedHeight,
              pixelAspectRatio: mt,
              decoderConfig: At,
              requiresAnnexBTransformation: bt,
              hasAlphaChannel: Tt
            },
            timescale: Gt,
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
            avgBitrate: tt.source._nominalBitrate ?? tt.metadata.averageBitrate ?? 0,
            maxBitrate: tt.source._nominalBitrate ?? tt.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(Ot), this.trackDatas.sort(((tt, pt) => tt.track.id - pt.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Ot
      }
      getAudioTrackData(tt, pt, ht) {
        const At = this.trackDatas.find((pt => pt.track === tt));
        if (At) return At;
        (0, Rt.Z)(ht, tt.source._codec), (0, Ut.J)(ht), (0, Ut.J)(ht.decoderConfig);
        const bt = {
          ...ht.decoderConfig
        };
        let et = !1;
        if ("aac" === tt.source._codec && !bt.description) {
          if (!pt) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const tt = mh(Gt.tempFromBytes(pt.data));
          if (!tt) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const ht = Lt.c[tt.samplingFrequencyIndex],
            Rt = Lt.b[tt.channelConfiguration];
          if (void 0 === ht || void 0 === Rt) throw new Error("Invalid ADTS frame header.");
          bt.description = (0, Lt.e)({
            objectType: tt.objectType,
            outputSampleRate: ht,
            outputNumberOfChannels: Rt
          }), et = !0
        }
        if (!pt) {
          if ("ac3" === tt.source._codec || "eac3" === tt.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === tt.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const kt = {
          muxer: this,
          track: tt,
          type: "audio",
          info: {
            numberOfChannels: ht.decoderConfig.numberOfChannels,
            sampleRate: ht.decoderConfig.sampleRate,
            decoderConfig: bt,
            requiresPcmTransformation: !this.isFragmented && Rt.m.includes(tt.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: et,
            primingPacket: pt
          },
          timescale: bt.sampleRate,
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
          avgBitrate: tt.source._nominalBitrate ?? tt.metadata.averageBitrate ?? 0,
          maxBitrate: tt.source._nominalBitrate ?? tt.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(kt), this.trackDatas.sort(((tt, pt) => tt.track.id - pt.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), kt
      }
      getSubtitleTrackData(tt, pt) {
        const ht = this.trackDatas.find((pt => pt.track === tt));
        if (ht) return ht;
        (0, Rt.ab)(pt), (0, Ut.J)(pt), (0, Ut.J)(pt.config);
        const Lt = {
          muxer: this,
          track: tt,
          type: "subtitle",
          info: {
            config: pt.config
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
          avgBitrate: tt.source._nominalBitrate ?? tt.metadata.averageBitrate ?? 0,
          maxBitrate: tt.source._nominalBitrate ?? tt.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(Lt), this.trackDatas.sort(((tt, pt) => tt.track.id - pt.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Lt
      }
      async addEncodedVideoPacket(tt, pt, ht) {
        const Lt = await this.mutex.acquire();
        try {
          const Lt = this.getVideoTrackData(tt, pt, ht);
          let Rt = pt.data;
          if (Lt.info.requiresAnnexBTransformation) {
            const tt = [...(0, ft.fb)(Rt)].map((tt => Rt.subarray(tt.offset, tt.offset + tt.length)));
            if (0 === tt.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            Rt = (0, ft.A)(tt, 4)
          }
          this.validateTimestamp(Lt.track, pt.timestamp, "key" === pt.type);
          const At = this.createSampleForTrack(Lt, Rt, pt.timestamp, pt.duration, pt.type);
          await this.registerSample(Lt, At)
        } finally {
          Lt()
        }
      }
      async addEncodedAudioPacket(tt, pt, ht) {
        const Lt = await this.mutex.acquire();
        try {
          const Lt = this.getAudioTrackData(tt, pt, ht);
          let At = pt.data;
          if (Lt.info.requiresAdtsStripping) {
            const tt = mh(Gt.tempFromBytes(At));
            if (!tt) throw new Error("Expected ADTS frame, didn't get one.");
            const pt = null === tt.crcCheck ? 7 : 9;
            At = At.subarray(pt)
          }
          this.validateTimestamp(Lt.track, pt.timestamp, "key" === pt.type);
          let bt = pt.timestamp,
            Ut = pt.duration;
          if (Lt.info.requiresPcmTransformation) {
            const tt = (0, Rt.V)(Lt.info.decoderConfig.codec).sampleSize * Lt.info.numberOfChannels;
            if (Ut = At.byteLength / tt / Lt.info.sampleRate, null !== Lt.info.expectedNextPcmPacketTimestamp) {
              const tt = bt - Lt.info.expectedNextPcmPacketTimestamp;
              if (tt < .01) bt = Lt.info.expectedNextPcmPacketTimestamp;
              else {
                const pt = await this.padWithSilence(Lt, Lt.info.expectedNextPcmPacketTimestamp, tt);
                bt = Lt.info.expectedNextPcmPacketTimestamp + pt
              }
            }
            Lt.info.expectedNextPcmPacketTimestamp = bt + Ut
          }
          const et = this.createSampleForTrack(Lt, At, bt, Ut, pt.type);
          await this.registerSample(Lt, et)
        } finally {
          Lt()
        }
      }
      async padWithSilence(tt, pt, ht) {
        const Lt = rh(ht, tt.timescale);
        if (ht = Lt / tt.timescale, Lt > 0) {
          const {
            sampleSize: At,
            silentValue: bt
          } = (0, Rt.V)(tt.info.decoderConfig.codec), Ut = Lt * tt.info.numberOfChannels, Gt = new Uint8Array(At * Ut).fill(bt), et = this.createSampleForTrack(tt, new Uint8Array(Gt.buffer), pt, ht, "key");
          await this.registerSample(tt, et)
        }
        return ht
      }
      async addSubtitleCue(tt, pt, ht) {
        const Lt = await this.mutex.acquire();
        try {
          const Lt = this.getSubtitleTrackData(tt, ht);
          this.validateTimestamp(Lt.track, pt.timestamp, !0), "webvtt" === tt.source._codec && (Lt.cueQueue.push(pt), await this.processWebVTTCues(Lt, pt.timestamp))
        } finally {
          Lt()
        }
      }
      async processWebVTTCues(tt, pt) {
        for (; tt.cueQueue.length > 0;) {
          tt.lastCueEndTimestamp ??= Math.min(0, tt.cueQueue[0].timestamp);
          const ht = new Set([]);
          for (const et of tt.cueQueue)(0, Ut.J)(et.timestamp <= pt), (0, Ut.J)(tt.lastCueEndTimestamp <= et.timestamp + et.duration), ht.add(Math.max(et.timestamp, tt.lastCueEndTimestamp)), ht.add(et.timestamp + et.duration);
          const Lt = [...ht].sort(((tt, pt) => tt - pt)),
            Rt = Lt[0],
            At = Lt[1] ?? Rt;
          if (pt < At) break;
          if (tt.lastCueEndTimestamp < Rt) {
            this.auxWriter.seek(0);
            const pt = xp();
            this.auxBoxWriter.writeBox(pt);
            const ht = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              Lt = this.createSampleForTrack(tt, ht, tt.lastCueEndTimestamp, Rt - tt.lastCueEndTimestamp, "key");
            await this.registerSample(tt, Lt), tt.lastCueEndTimestamp = Rt
          }
          this.auxWriter.seek(0);
          for (let pt = 0; pt < tt.cueQueue.length; pt++) {
            const ht = tt.cueQueue[pt];
            if (ht.timestamp >= At) break;
            it.j.lastIndex = 0;
            const Lt = it.j.test(ht.text),
              bt = ht.timestamp + ht.duration;
            let Ut = tt.cueToSourceId.get(ht);
            if (void 0 === Ut && At < bt && (Ut = tt.nextSourceId++, tt.cueToSourceId.set(ht, Ut)), ht.notes) {
              const tt = Vp(ht.notes);
              this.auxBoxWriter.writeBox(tt)
            }
            const Gt = Hp(ht.text, Lt ? Rt : null, ht.identifier ?? null, ht.settings ?? null, Ut ?? null);
            this.auxBoxWriter.writeBox(Gt), bt === At && tt.cueQueue.splice(pt--, 1)
          }
          const bt = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            Gt = this.createSampleForTrack(tt, bt, Rt, At - Rt, "key");
          await this.registerSample(tt, Gt), tt.lastCueEndTimestamp = At
        }
      }
      createSampleForTrack(tt, pt, ht, Lt, Rt) {
        return {
          timestamp: ht,
          decodeTimestamp: ht,
          duration: Lt,
          data: pt,
          size: pt.byteLength,
          type: Rt,
          timescaleUnitsToNextSample: rh(Lt, tt.timescale)
        }
      }
      processTimestamps(tt, pt) {
        if (0 === tt.timestampProcessingQueue.length) return;
        if ("audio" === tt.type && tt.info.requiresPcmTransformation) {
          (0, Ut.J)(!this.isFragmented), tt.startTimestampOffset ??= tt.timestampProcessingQueue[0].timestamp;
          let pt = 0;
          for (let ht = 0; ht < tt.timestampProcessingQueue.length; ht++) {
            const Lt = tt.timestampProcessingQueue[ht];
            pt += rh(Lt.duration, tt.timescale)
          }
          if (0 === tt.timeToSampleTable.length) tt.timeToSampleTable.push({
            sampleCount: pt,
            sampleDelta: 1
          });
          else {
            (0, Ut.jc)(tt.timeToSampleTable).sampleCount += pt
          }
          return void(tt.timestampProcessingQueue.length = 0)
        }
        const ht = tt.timestampProcessingQueue.map((tt => tt.timestamp)).sort(((tt, pt) => tt - pt));
        this.isFragmented ? tt.startTimestampOffset ??= Math.min(ht[0], 0) : tt.startTimestampOffset ??= ht[0];
        for (let Lt = 0; Lt < tt.timestampProcessingQueue.length; Lt++) {
          const pt = tt.timestampProcessingQueue[Lt];
          pt.decodeTimestamp = ht[Lt];
          const Rt = rh(pt.timestamp - pt.decodeTimestamp, tt.timescale),
            At = rh(pt.duration, tt.timescale);
          if (null !== tt.lastTimescaleUnits) {
            (0, Ut.J)(tt.lastSample);
            const ht = rh(pt.decodeTimestamp, tt.timescale, !1),
              Lt = Math.round(ht - tt.lastTimescaleUnits);
            if ((0, Ut.J)(Lt >= 0), tt.lastTimescaleUnits += Lt, tt.lastSample.timescaleUnitsToNextSample = Lt, !this.isFragmented) {
              let pt = (0, Ut.jc)(tt.timeToSampleTable);
              if ((0, Ut.J)(pt), 1 === pt.sampleCount) {
                pt.sampleDelta = Lt;
                const ht = tt.timeToSampleTable[tt.timeToSampleTable.length - 2];
                ht && ht.sampleDelta === Lt && (ht.sampleCount++, tt.timeToSampleTable.pop(), pt = ht)
              } else pt.sampleDelta !== Lt && (pt.sampleCount--, tt.timeToSampleTable.push(pt = {
                sampleCount: 1,
                sampleDelta: Lt
              }));
              pt.sampleDelta === At ? pt.sampleCount++ : tt.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: At
              });
              const ht = (0, Ut.jc)(tt.compositionTimeOffsetTable);
              (0, Ut.J)(ht), ht.sampleCompositionTimeOffset === Rt ? ht.sampleCount++ : tt.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: Rt
              })
            }
          } else tt.lastTimescaleUnits = rh(pt.decodeTimestamp, tt.timescale, !1), this.isFragmented || (tt.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: At
          }), tt.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: Rt
          }));
          tt.lastSample = pt
        }
        if (tt.timestampProcessingQueue.length = 0, (0, Ut.J)(tt.lastSample), (0, Ut.J)(null !== tt.lastTimescaleUnits), void 0 !== pt && 0 === tt.lastSample.timescaleUnitsToNextSample) {
          (0, Ut.J)("key" === pt.type);
          const ht = rh(pt.timestamp, tt.timescale, !1),
            Lt = Math.round(ht - tt.lastTimescaleUnits);
          tt.lastSample.timescaleUnitsToNextSample = Lt
        }
      }
      async registerSample(tt, pt) {
        "key" === pt.type && this.processTimestamps(tt, pt), tt.timestampProcessingQueue.push(pt), this.isFragmented ? (tt.sampleQueue.push(pt), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(tt, pt) : await this.addSampleToTrack(tt, pt)
      }
      async addSampleToTrack(tt, pt) {
        if (!this.isFragmented && (tt.samples.push(pt), "reserve" === this.fastStart)) {
          const pt = tt.track.metadata.maximumPacketCount;
          if ((0, Ut.J)(void 0 !== pt), tt.samples.length > pt) throw new Error(`Track #${tt.track.id} has already reached the maximum packet count (${pt}). Either add less packets or increase the maximum packet count.`)
        }
        let ht = !1;
        if (tt.currentChunk) {
          tt.currentChunk.startTimestamp = Math.min(tt.currentChunk.startTimestamp, pt.timestamp);
          const Lt = pt.timestamp - tt.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const Rt = this.trackDatas.every((ht => {
              if (tt === ht) return "key" === pt.type;
              const Lt = ht.sampleQueue[0];
              return Lt ? "key" === Lt.type : ht.closed
            }));
            Lt >= this.minimumFragmentDuration && Rt && pt.timestamp > this.maxWrittenTimestamp && (ht = !0, await this.finalizeFragment())
          } else ht = Lt >= .5
        } else ht = !0;
        ht && (tt.currentChunk && await this.finalizeCurrentChunk(tt), tt.currentChunk = {
          startTimestamp: pt.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, Ut.J)(tt.currentChunk), tt.currentChunk.samples.push(pt), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, pt.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, pt.timestamp + pt.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, pt.timestamp))
      }
      async finalizeCurrentChunk(tt) {
        if ((0, Ut.J)(!this.isFragmented), (0, Ut.J)(this.writer), !tt.currentChunk) return;
        tt.finalizedChunks.push(tt.currentChunk), this.finalizedChunks.push(tt.currentChunk);
        let pt = tt.currentChunk.samples.length;
        if ("audio" === tt.type && tt.info.requiresPcmTransformation && (pt = tt.currentChunk.samples.reduce(((pt, ht) => pt + rh(ht.duration, tt.timescale)), 0)), 0 !== tt.compactlyCodedChunkTable.length && (0, Ut.jc)(tt.compactlyCodedChunkTable).samplesPerChunk === pt || tt.compactlyCodedChunkTable.push({
            firstChunk: tt.finalizedChunks.length,
            samplesPerChunk: pt
          }), "in-memory" !== this.fastStart) {
          tt.currentChunk.offset = this.writer.getPos();
          for (const pt of tt.currentChunk.samples)(0, Ut.J)(pt.data), this.writer.write(pt.data), pt.data = null;
          await this.writer.flush()
        } else tt.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, Ut.J)(this.isFragmented), tt || this.allTracksAreKnown()) tt: for (;;) {
          let pt = null,
            ht = 1 / 0;
          for (const Rt of this.trackDatas) {
            if (!tt && 0 === Rt.sampleQueue.length && !Rt.closed) break tt;
            Rt.sampleQueue.length > 0 && Rt.sampleQueue[0].timestamp < ht && (pt = Rt, ht = Rt.sampleQueue[0].timestamp)
          }
          if (!pt) break;
          const Lt = pt.sampleQueue.shift();
          await this.addSampleToTrack(pt, Lt)
        }
      }
      async finalizeFragment() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, Ut.J)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const tt = this.initBoxWriter ?? this.boxWriter;
          (0, Ut.J)(tt), this.formatOptions.onMoov && tt.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const pt = Nt(this);
          if (tt.writeBox(pt), this.formatOptions.onMoov) {
            const {
              data: pt,
              start: ht
            } = tt.writer.stopTrackingWrites();
            this.formatOptions.onMoov(pt, ht)
          }
          if (this.isCmaf) {
            (0, Ut.J)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new ot(this.writer);
            const tt = this.boxWriter.measureBox(vt()),
              pt = this.boxWriter.measureBox(Zt(this, 0));
            this.segmentHeaderSize = tt + pt, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, Ut.J)(this.writer), (0, Ut.J)(this.boxWriter);
        const pt = this.trackDatas.filter((tt => tt.currentChunk));
        if (0 === pt.length) return void(tt && await this.writer.flush());
        const ht = this.nextFragmentNumber++,
          Lt = Pp(ht, pt),
          Rt = this.writer.getPos(),
          At = Rt + this.boxWriter.measureBox(Lt);
        let bt = At + 8,
          Gt = 1 / 0;
        for (let Ot = 0; Ot < pt.length; Ot++) {
          const tt = pt[Ot];
          (0, Ut.J)(tt.currentChunk), (0, Ut.J)(null !== tt.startTimestampOffset), tt.currentChunk.offset = bt, tt.currentChunk.moofOffset = Rt, tt.currentChunk.trafIndex = Ot, tt.currentChunk.startTimestamp -= tt.startTimestampOffset;
          for (const pt of tt.currentChunk.samples) bt += pt.size, pt.timestamp -= tt.startTimestampOffset, pt.decodeTimestamp -= tt.startTimestampOffset;
          Gt = Math.min(Gt, tt.currentChunk.startTimestamp)
        }
        const et = bt - At,
          kt = et >= 2 ** 32;
        if (kt)
          for (const Ut of pt) Ut.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const mt = Pp(ht, pt);
        if (this.boxWriter.writeBox(mt), this.formatOptions.onMoof) {
          const {
            data: tt,
            start: pt
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(tt, pt, Gt)
        }(0, Ut.J)(this.writer.getPos() === At), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const Tt = yt(kt);
        Tt.size = et, this.boxWriter.writeBox(Tt), this.writer.seek(At + (kt ? 16 : 8));
        for (const Ut of pt)
          for (const tt of Ut.currentChunk.samples) this.writer.write(tt.data), tt.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: tt,
            start: pt
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(tt, pt)
        }
        for (const Ut of pt) Ut.finalizedChunks.push(Ut.currentChunk), this.finalizedChunks.push(Ut.currentChunk), Ut.currentChunk = null;
        tt && await this.writer.flush()
      }
      async registerSampleFastStartReserve(tt, pt) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(tt, pt)) : tt.sampleQueue.push(pt)
      }
      async createFastStartReserveMdat() {
        (0, Ut.J)(this.writer), (0, Ut.J)(this.boxWriter), this.ensureOneEnabledTrack();
        const tt = Nt(this),
          pt = this.boxWriter.measureBox(tt) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, Ut.J)(null !== this.ftypSize), this.writer.seek(this.ftypSize + pt), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = yt(!0), this.boxWriter.writeBox(this.mdat);
        for (const ht of this.trackDatas) {
          for (const tt of ht.sampleQueue) await this.addSampleToTrack(ht, tt);
          ht.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, Ut.J)("reserve" === this.fastStart);
        let tt = 0;
        for (const pt of this.trackDatas) {
          const ht = pt.track.metadata.maximumPacketCount;
          (0, Ut.J)(void 0 !== ht), tt += 8 * Math.ceil(2 / 3 * ht), tt += 4 * ht, tt += 8 * Math.ceil(2 / 3 * ht), tt += 12 * Math.ceil(2 / 3 * ht), tt += 4 * ht, tt += 8 * ht
        }
        return tt
      }
      async onTrackClose(tt) {
        const pt = await this.mutex.acquire(),
          ht = this.trackDatas.find((pt => pt.track === tt));
        ht && (ht.closed = !0, "subtitle" === ht.type && "webvtt" === tt.source._codec && await this.processWebVTTCues(ht, 1 / 0), this.processTimestamps(ht)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), pt()
      }
      ensureOneEnabledTrack() {
        for (const tt of ["video", "audio", "subtitle"]) {
          const pt = this.trackDatas.filter((pt => pt.type === tt));
          if (0 === pt.length) continue;
          if (!pt.some((tt => !1 !== tt.track.metadata.disposition?.default))) {
            const tt = pt[0];
            tt.track.metadata.disposition = {
              ...tt.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, Ut.J)(this.isFragmented);
        const tt = await this.mutex.acquire();
        try {
          for (const tt of this.trackDatas) "subtitle" === tt.type && "webvtt" === tt.track.source._codec && await this.processWebVTTCues(tt, 1 / 0), this.processTimestamps(tt);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          tt()
        }
      }
      async finalize() {
        const tt = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const ht of this.trackDatas) ht.closed = !0, "subtitle" === ht.type && "webvtt" === ht.track.source._codec && await this.processWebVTTCues(ht, 1 / 0), this.processTimestamps(ht);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const ht of this.trackDatas) {
            await this.finalizeCurrentChunk(ht);
            const tt = fh(ht);
            if (tt > 0) {
              let pt = 0;
              for (const tt of ht.samples) pt += tt.size;
              ht.avgBitrate = Math.round(8 * pt / tt)
            } else ht.avgBitrate = 0;
            let pt = 0,
              Lt = 0,
              Rt = 0;
            for (let At = 0; At < ht.samples.length; At++) {
              const tt = ht.samples[At];
              for (Lt += tt.size; tt.decodeTimestamp - ht.samples[pt].decodeTimestamp >= 1;) Lt -= ht.samples[pt].size, pt++;
              Rt = Math.max(Rt, Lt)
            }
            if (ht.maxBitrate = 8 * Rt, null !== ht.startTimestampOffset)
              for (let At = 0; At < ht.samples.length; At++) {
                const tt = ht.samples[At];
                tt.timestamp -= ht.startTimestampOffset, tt.decodeTimestamp -= ht.startTimestampOffset
              }
          }
        if ((0, Ut.J)(this.writer), (0, Ut.J)(this.boxWriter), "in-memory" === this.fastStart) {
          let tt;
          this.mdat = yt(!1);
          for (let ht = 0; ht < 2; ht++) {
            const pt = Nt(this),
              ht = this.boxWriter.measureBox(pt);
            tt = this.boxWriter.measureBox(this.mdat);
            let Lt = this.writer.getPos() + ht + tt;
            for (const Rt of this.finalizedChunks) {
              Rt.offset = Lt;
              for (const {
                  data: pt
                }
                of Rt.samples)(0, Ut.J)(pt), Lt += pt.byteLength, tt += pt.byteLength
            }
            if (Lt < 2 ** 32) break;
            tt >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const pt = Nt(this);
          if (this.boxWriter.writeBox(pt), this.formatOptions.onMoov) {
            const {
              data: tt,
              start: pt
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(tt, pt)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = tt, this.boxWriter.writeBox(this.mdat);
          for (const ht of this.finalizedChunks)
            for (const tt of ht.samples)(0, Ut.J)(tt.data), this.writer.write(tt.data), tt.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: tt,
              start: pt
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(tt, pt)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const tt = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(vt()), this.boxWriter.writeBox(Zt(this, tt))
          } else {
            const tt = this.writer.getPos(),
              ht = (pt = this.trackDatas, Ft("mfra", void 0, [...pt.map(Np), wp()]));
            this.boxWriter.writeBox(ht);
            const Lt = this.writer.getPos() - tt;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(Lt)
          }
        else {
          (0, Ut.J)(this.mdat);
          const tt = this.boxWriter.offsets.get(this.mdat);
          (0, Ut.J)(void 0 !== tt);
          const pt = this.writer.getPos() - tt;
          if (this.mdat.size = pt, this.mdat.largeSize = pt >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: tt,
              start: pt
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(tt, pt)
          }
          const ht = Nt(this);
          if ("reserve" === this.fastStart) {
            (0, Ut.J)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(ht);
            const tt = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: tt
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(ht);
          if (this.formatOptions.onMoov) {
            const {
              data: tt,
              start: pt
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(tt, pt)
          }
        }
        var pt;
        tt()
      }
    }
    class ih {
      constructor(tt) {
        this.value = tt
      }
    }
    class qh {
      constructor(tt) {
        this.value = tt
      }
    }
    class oh {
      constructor(tt) {
        this.value = tt
      }
    }
    class Ih {
      constructor(tt) {
        this.value = tt
      }
    }
    var Qh;
    ! function(tt) {
      tt[tt.EBML = 440786851] = "EBML", tt[tt.EBMLVersion = 17030] = "EBMLVersion", tt[tt.EBMLReadVersion = 17143] = "EBMLReadVersion", tt[tt.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", tt[tt.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", tt[tt.DocType = 17026] = "DocType", tt[tt.DocTypeVersion = 17031] = "DocTypeVersion", tt[tt.DocTypeReadVersion = 17029] = "DocTypeReadVersion", tt[tt.Void = 236] = "Void", tt[tt.Segment = 408125543] = "Segment", tt[tt.SeekHead = 290298740] = "SeekHead", tt[tt.Seek = 19899] = "Seek", tt[tt.SeekID = 21419] = "SeekID", tt[tt.SeekPosition = 21420] = "SeekPosition", tt[tt.Duration = 17545] = "Duration", tt[tt.Info = 357149030] = "Info", tt[tt.TimestampScale = 2807729] = "TimestampScale", tt[tt.MuxingApp = 19840] = "MuxingApp", tt[tt.WritingApp = 22337] = "WritingApp", tt[tt.Tracks = 374648427] = "Tracks", tt[tt.TrackEntry = 174] = "TrackEntry", tt[tt.TrackNumber = 215] = "TrackNumber", tt[tt.TrackUID = 29637] = "TrackUID", tt[tt.TrackType = 131] = "TrackType", tt[tt.FlagEnabled = 185] = "FlagEnabled", tt[tt.FlagDefault = 136] = "FlagDefault", tt[tt.FlagForced = 21930] = "FlagForced", tt[tt.FlagOriginal = 21934] = "FlagOriginal", tt[tt.FlagHearingImpaired = 21931] = "FlagHearingImpaired", tt[tt.FlagVisualImpaired = 21932] = "FlagVisualImpaired", tt[tt.FlagCommentary = 21935] = "FlagCommentary", tt[tt.FlagLacing = 156] = "FlagLacing", tt[tt.Name = 21358] = "Name", tt[tt.Language = 2274716] = "Language", tt[tt.LanguageBCP47 = 2274717] = "LanguageBCP47", tt[tt.CodecID = 134] = "CodecID", tt[tt.CodecPrivate = 25506] = "CodecPrivate", tt[tt.CodecDelay = 22186] = "CodecDelay", tt[tt.SeekPreRoll = 22203] = "SeekPreRoll", tt[tt.DefaultDuration = 2352003] = "DefaultDuration", tt[tt.Video = 224] = "Video", tt[tt.PixelWidth = 176] = "PixelWidth", tt[tt.PixelHeight = 186] = "PixelHeight", tt[tt.DisplayWidth = 21680] = "DisplayWidth", tt[tt.DisplayHeight = 21690] = "DisplayHeight", tt[tt.DisplayUnit = 21682] = "DisplayUnit", tt[tt.AlphaMode = 21440] = "AlphaMode", tt[tt.Audio = 225] = "Audio", tt[tt.SamplingFrequency = 181] = "SamplingFrequency", tt[tt.Channels = 159] = "Channels", tt[tt.BitDepth = 25188] = "BitDepth", tt[tt.SimpleBlock = 163] = "SimpleBlock", tt[tt.BlockGroup = 160] = "BlockGroup", tt[tt.Block = 161] = "Block", tt[tt.BlockAdditions = 30113] = "BlockAdditions", tt[tt.BlockMore = 166] = "BlockMore", tt[tt.BlockAdditional = 165] = "BlockAdditional", tt[tt.BlockAddID = 238] = "BlockAddID", tt[tt.BlockDuration = 155] = "BlockDuration", tt[tt.ReferenceBlock = 251] = "ReferenceBlock", tt[tt.Cluster = 524531317] = "Cluster", tt[tt.Timestamp = 231] = "Timestamp", tt[tt.Cues = 475249515] = "Cues", tt[tt.CuePoint = 187] = "CuePoint", tt[tt.CueTime = 179] = "CueTime", tt[tt.CueTrackPositions = 183] = "CueTrackPositions", tt[tt.CueTrack = 247] = "CueTrack", tt[tt.CueClusterPosition = 241] = "CueClusterPosition", tt[tt.Colour = 21936] = "Colour", tt[tt.MatrixCoefficients = 21937] = "MatrixCoefficients", tt[tt.TransferCharacteristics = 21946] = "TransferCharacteristics", tt[tt.Primaries = 21947] = "Primaries", tt[tt.Range = 21945] = "Range", tt[tt.Projection = 30320] = "Projection", tt[tt.ProjectionType = 30321] = "ProjectionType", tt[tt.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", tt[tt.ProjectionPosePitch = 30324] = "ProjectionPosePitch", tt[tt.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", tt[tt.Attachments = 423732329] = "Attachments", tt[tt.AttachedFile = 24999] = "AttachedFile", tt[tt.FileDescription = 18046] = "FileDescription", tt[tt.FileName = 18030] = "FileName", tt[tt.FileMediaType = 18016] = "FileMediaType", tt[tt.FileData = 18012] = "FileData", tt[tt.FileUID = 18094] = "FileUID", tt[tt.Chapters = 272869232] = "Chapters", tt[tt.Tags = 307544935] = "Tags", tt[tt.Tag = 29555] = "Tag", tt[tt.Targets = 25536] = "Targets", tt[tt.TargetTypeValue = 26826] = "TargetTypeValue", tt[tt.TargetType = 25546] = "TargetType", tt[tt.TagTrackUID = 25541] = "TagTrackUID", tt[tt.TagEditionUID = 25545] = "TagEditionUID", tt[tt.TagChapterUID = 25540] = "TagChapterUID", tt[tt.TagAttachmentUID = 25542] = "TagAttachmentUID", tt[tt.SimpleTag = 26568] = "SimpleTag", tt[tt.TagName = 17827] = "TagName", tt[tt.TagLanguage = 17530] = "TagLanguage", tt[tt.TagString = 17543] = "TagString", tt[tt.TagBinary = 17541] = "TagBinary", tt[tt.ContentEncodings = 28032] = "ContentEncodings", tt[tt.ContentEncoding = 25152] = "ContentEncoding", tt[tt.ContentEncodingOrder = 20529] = "ContentEncodingOrder", tt[tt.ContentEncodingScope = 20530] = "ContentEncodingScope", tt[tt.ContentCompression = 20532] = "ContentCompression", tt[tt.ContentCompAlgo = 16980] = "ContentCompAlgo", tt[tt.ContentCompSettings = 16981] = "ContentCompSettings", tt[tt.ContentEncryption = 20533] = "ContentEncryption"
    }(Qh || (Qh = {}));
    Qh.EBML, Qh.Segment, Qh.SeekHead, Qh.Info, Qh.Cluster, Qh.Tracks, Qh.Cues, Qh.Attachments, Qh.Chapters, Qh.Tags;
    const Yh = tt => tt < 256 ? 1 : tt < 65536 ? 2 : tt < 1 << 24 ? 3 : tt < 2 ** 32 ? 4 : tt < 2 ** 40 ? 5 : 6,
      Bh = tt => tt < 256n ? 1 : tt < 65536n ? 2 : tt < 1n << 24n ? 3 : tt < 1n << 32n ? 4 : tt < 1n << 40n ? 5 : tt < 1n << 48n ? 6 : tt < 1n << 56n ? 7 : 8,
      Dh = tt => tt >= -64 && tt < 64 ? 1 : tt >= -8192 && tt < 8192 ? 2 : tt >= -1048576 && tt < 1 << 20 ? 3 : tt >= -(1 << 27) && tt < 1 << 27 ? 4 : tt >= -(2 ** 34) && tt < 2 ** 34 ? 5 : 6;
    class Mh {
      constructor(tt) {
        this.writer = tt, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(tt) {
        this.helperView.setUint8(0, tt), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(tt) {
        this.helperView.setFloat32(0, tt, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(tt) {
        this.helperView.setFloat64(0, tt, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yh(tt),
          ht = 0;
        switch (pt) {
          case 6:
            this.helperView.setUint8(ht++, tt / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(ht++, tt / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(ht++, tt >> 24);
          case 3:
            this.helperView.setUint8(ht++, tt >> 16);
          case 2:
            this.helperView.setUint8(ht++, tt >> 8);
          case 1:
            this.helperView.setUint8(ht++, tt);
            break;
          default:
            throw new Error("Bad unsigned int size " + pt)
        }
        this.writer.write(this.helper.subarray(0, ht))
      }
      writeUnsignedBigInt(tt) {
        let pt = 0;
        for (let ht = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bh(tt)) - 1; ht >= 0; ht--) this.helperView.setUint8(pt++, Number(tt >> BigInt(8 * ht) & 0xffn));
        this.writer.write(this.helper.subarray(0, pt))
      }
      writeSignedInt(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dh(tt);
        tt < 0 && (tt += 2 ** (8 * pt)), this.writeUnsignedInt(tt, pt)
      }
      writeVarInt(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (tt => {
            if (tt < 127) return 1;
            if (tt < 16383) return 2;
            if (tt < 2097151) return 3;
            if (tt < 268435455) return 4;
            if (tt < 2 ** 35 - 1) return 5;
            if (tt < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + tt)
          })(tt),
          ht = 0;
        switch (pt) {
          case 1:
            this.helperView.setUint8(ht++, 128 | tt);
            break;
          case 2:
            this.helperView.setUint8(ht++, 64 | tt >> 8), this.helperView.setUint8(ht++, tt);
            break;
          case 3:
            this.helperView.setUint8(ht++, 32 | tt >> 16), this.helperView.setUint8(ht++, tt >> 8), this.helperView.setUint8(ht++, tt);
            break;
          case 4:
            this.helperView.setUint8(ht++, 16 | tt >> 24), this.helperView.setUint8(ht++, tt >> 16), this.helperView.setUint8(ht++, tt >> 8), this.helperView.setUint8(ht++, tt);
            break;
          case 5:
            this.helperView.setUint8(ht++, 8 | tt / 2 ** 32 & 7), this.helperView.setUint8(ht++, tt >> 24), this.helperView.setUint8(ht++, tt >> 16), this.helperView.setUint8(ht++, tt >> 8), this.helperView.setUint8(ht++, tt);
            break;
          case 6:
            this.helperView.setUint8(ht++, 4 | tt / 2 ** 40 & 3), this.helperView.setUint8(ht++, tt / 2 ** 32 | 0), this.helperView.setUint8(ht++, tt >> 24), this.helperView.setUint8(ht++, tt >> 16), this.helperView.setUint8(ht++, tt >> 8), this.helperView.setUint8(ht++, tt);
            break;
          default:
            throw new Error("Bad EBML varint size " + pt)
        }
        this.writer.write(this.helper.subarray(0, ht))
      }
      writeAsciiString(tt) {
        this.writer.write(new Uint8Array(tt.split("").map((tt => tt.charCodeAt(0)))))
      }
      writeEBML(tt) {
        if (null !== tt)
          if (tt instanceof Uint8Array) this.writer.write(tt);
          else if (Array.isArray(tt))
          for (const pt of tt) this.writeEBML(pt);
        else if (this.offsets.set(tt, this.writer.getPos()), this.writeUnsignedInt(tt.id), Array.isArray(tt.data)) {
          const pt = this.writer.getPos(),
            ht = -1 === tt.size ? 1 : tt.size ?? 4; - 1 === tt.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + ht);
          const Lt = this.writer.getPos();
          if (this.dataOffsets.set(tt, Lt), this.writeEBML(tt.data), -1 !== tt.size) {
            const tt = this.writer.getPos() - Lt,
              Rt = this.writer.getPos();
            this.writer.seek(pt), this.writeVarInt(tt, ht), this.writer.seek(Rt)
          }
        } else if ("number" === typeof tt.data) {
          const pt = tt.size ?? Yh(tt.data);
          this.writeVarInt(pt), this.writeUnsignedInt(tt.data, pt)
        } else if ("bigint" === typeof tt.data) {
          const pt = tt.size ?? Bh(tt.data);
          this.writeVarInt(pt), this.writeUnsignedBigInt(tt.data, pt)
        } else if ("string" === typeof tt.data) this.writeVarInt(tt.data.length), this.writeAsciiString(tt.data);
        else if (tt.data instanceof Uint8Array) this.writeVarInt(tt.data.byteLength, tt.size), this.writer.write(tt.data);
        else if (tt.data instanceof ih) this.writeVarInt(4), this.writeFloat32(tt.data.value);
        else if (tt.data instanceof qh) this.writeVarInt(8), this.writeFloat64(tt.data.value);
        else if (tt.data instanceof oh) {
          const pt = tt.size ?? Dh(tt.data.value);
          this.writeVarInt(pt), this.writeSignedInt(tt.data.value, pt)
        } else if (tt.data instanceof Ih) {
          const pt = Ut.od.encode(tt.data.value);
          this.writeVarInt(pt.length), this.writer.write(pt)
        } else(0, Ut.I)(tt.data)
      }
    }
    const Ch = {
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
    const jh = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class lh extends rt {
      constructor(tt, pt) {
        super(tt), this.trackDatas = [], this.allTracksKnown = (0, Ut.Ec)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = pt
      }
      async start() {
        const tt = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new Mh(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const pt of this.output.tracks) pt.isVideoTrack() && pt.metadata.decoderConfig ? this.getVideoTrackData(pt, pt.metadata.primingPacket ?? null, {
          decoderConfig: pt.metadata.decoderConfig
        }) : pt.isAudioTrack() && pt.metadata.decoderConfig && this.getAudioTrackData(pt, pt.metadata.primingPacket ?? null, {
          decoderConfig: pt.metadata.decoderConfig
        });
        tt()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const tt = {
          id: Qh.EBML,
          data: [{
            id: Qh.EBMLVersion,
            data: 1
          }, {
            id: Qh.EBMLReadVersion,
            data: 1
          }, {
            id: Qh.EBMLMaxIDLength,
            data: 4
          }, {
            id: Qh.EBMLMaxSizeLength,
            data: 8
          }, {
            id: Qh.DocType,
            data: this.format instanceof yh ? "webm" : "matroska"
          }, {
            id: Qh.DocTypeVersion,
            data: 4
          }, {
            id: Qh.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(tt), this.format._options.onEbmlHeader) {
          const {
            data: tt,
            start: pt
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(tt, pt)
        }
      }
      maybeCreateSeekHead(tt) {
        if (this.format._options.appendOnly) return;
        const pt = new Uint8Array([28, 83, 187, 107]),
          ht = new Uint8Array([21, 73, 169, 102]),
          Lt = new Uint8Array([22, 84, 174, 107]),
          Rt = new Uint8Array([25, 65, 164, 105]),
          At = new Uint8Array([18, 84, 195, 103]),
          bt = {
            id: Qh.SeekHead,
            data: [{
              id: Qh.Seek,
              data: [{
                id: Qh.SeekID,
                data: ht
              }, {
                id: Qh.SeekPosition,
                size: 5,
                data: tt ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: Qh.Seek,
              data: [{
                id: Qh.SeekID,
                data: Lt
              }, {
                id: Qh.SeekPosition,
                size: 5,
                data: tt ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: Qh.Seek,
              data: [{
                id: Qh.SeekID,
                data: Rt
              }, {
                id: Qh.SeekPosition,
                size: 5,
                data: tt ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: Qh.Seek,
              data: [{
                id: Qh.SeekID,
                data: At
              }, {
                id: Qh.SeekPosition,
                size: 5,
                data: tt ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: Qh.Seek,
              data: [{
                id: Qh.SeekID,
                data: pt
              }, {
                id: Qh.SeekPosition,
                size: 5,
                data: tt ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = bt
      }
      createSegmentInfo() {
        const tt = {
          id: Qh.Duration,
          data: new qh(0)
        };
        this.segmentDuration = tt;
        const pt = {
          id: Qh.Info,
          data: [{
            id: Qh.TimestampScale,
            data: 1e6
          }, {
            id: Qh.MuxingApp,
            data: qt.c
          }, {
            id: Qh.WritingApp,
            data: qt.c
          }, this.format._options.appendOnly ? null : tt]
        };
        this.segmentInfo = pt
      }
      createTracks() {
        const tt = {
          id: Qh.Tracks,
          data: []
        };
        this.tracksElement = tt;
        for (const pt of this.trackDatas) {
          let ht = Ch[pt.track.source._codec];
          (0, Ut.J)(ht), "audio" === pt.type && "dts" === pt.track.source._codec && ("dtse" === pt.info.decoderConfig.codec ? ht = "A_DTS/EXPRESS" : "dtsl" === pt.info.decoderConfig.codec && (ht = "A_DTS/LOSSLESS"));
          let Lt = 0;
          if ("audio" === pt.type && "opus" === pt.track.source._codec) {
            Lt = 8e7;
            const tt = pt.info.decoderConfig.description;
            if (tt) {
              const pt = (0, Ut.vd)(tt),
                ht = (0, ft.wb)(pt);
              Lt = Math.round(ht.preSkip / Rt.j * 1e9)
            }
          }
          tt.data.push({
            id: Qh.TrackEntry,
            data: [{
              id: Qh.TrackNumber,
              data: pt.track.id
            }, {
              id: Qh.TrackUID,
              data: pt.track.id
            }, {
              id: Qh.TrackType,
              data: jh[pt.type]
            }, !1 === pt.track.metadata.disposition?.default ? {
              id: Qh.FlagDefault,
              data: 0
            } : null, pt.track.metadata.disposition?.forced ? {
              id: Qh.FlagForced,
              data: 1
            } : null, pt.track.metadata.disposition?.hearingImpaired ? {
              id: Qh.FlagHearingImpaired,
              data: 1
            } : null, pt.track.metadata.disposition?.visuallyImpaired ? {
              id: Qh.FlagVisualImpaired,
              data: 1
            } : null, pt.track.metadata.disposition?.original ? {
              id: Qh.FlagOriginal,
              data: 1
            } : null, pt.track.metadata.disposition?.commentary ? {
              id: Qh.FlagCommentary,
              data: 1
            } : null, {
              id: Qh.FlagLacing,
              data: 0
            }, {
              id: Qh.Language,
              data: pt.track.metadata.languageCode ?? Ut.B
            }, {
              id: Qh.CodecID,
              data: ht
            }, pt.codecPrivate ? {
              id: Qh.CodecPrivate,
              data: (0, Ut.vd)(pt.codecPrivate)
            } : null, Lt > 0 ? {
              id: Qh.SeekPreRoll,
              data: Lt
            } : null, void 0 !== pt.track.metadata.name ? {
              id: Qh.Name,
              data: new Ih(pt.track.metadata.name)
            } : null, "video" === pt.type ? this.videoSpecificTrackInfo(pt) : null, "audio" === pt.type ? this.audioSpecificTrackInfo(pt) : null, "subtitle" === pt.type ? this.subtitleSpecificTrackInfo(pt) : null]
          })
        }
      }
      videoSpecificTrackInfo(tt) {
        const {
          frameRate: pt,
          transformationMatrix: ht
        } = tt.track.metadata, Lt = [pt ? {
          id: Qh.DefaultDuration,
          data: 1e9 / pt
        } : null];
        let Rt, At, bt;
        if (ht) {
          Rt = (0, Ut.kb)(ht);
          const tt = (0, Ut.tc)((0, Ut.Pc)(-Rt), ht);
          At = Math.sign(tt[0]), bt = Math.sign(tt[4]), -1 === bt && (bt = 1, At = -At, Rt = (0, Ut.xc)(Rt + 180))
        } else Rt = tt.track.metadata.rotation ?? 0, At = tt.track.metadata.flip ? -1 : 1, bt = 1;
        const Gt = Rt ? (0, Ut.xc)(-1 === At ? Rt : -Rt) : 0,
          et = Math.round(Math.acos(At) * Ut.r),
          kt = Math.round(Math.acos(bt) * Ut.r),
          mt = !!tt.info.aspectRatio && tt.info.aspectRatio.num * tt.info.height !== tt.info.aspectRatio.den * tt.info.width,
          Tt = tt.info.decoderConfig.colorSpace,
          Ot = {
            id: Qh.Video,
            data: [{
              id: Qh.PixelWidth,
              data: tt.info.width
            }, {
              id: Qh.PixelHeight,
              data: tt.info.height
            }, mt ? {
              id: Qh.DisplayWidth,
              data: tt.info.aspectRatio.num
            } : null, mt ? {
              id: Qh.DisplayHeight,
              data: tt.info.aspectRatio.den
            } : null, mt ? {
              id: Qh.DisplayUnit,
              data: 3
            } : null, tt.info.alphaMode ? {
              id: Qh.AlphaMode,
              data: 1
            } : null, (0, Ut.ab)(Tt) ? null : {
              id: Qh.Colour,
              data: [{
                id: Qh.MatrixCoefficients,
                data: null != Tt?.matrix ? Ut.p[Tt.matrix] : 2
              }, {
                id: Qh.TransferCharacteristics,
                data: null != Tt?.transfer ? Ut.x[Tt.transfer] : 2
              }, {
                id: Qh.Primaries,
                data: null != Tt?.primaries ? Ut.h[Tt.primaries] : 2
              }, {
                id: Qh.Range,
                data: null != Tt?.fullRange ? Tt.fullRange ? 2 : 1 : 0
              }]
            }, Gt || et || kt ? {
              id: Qh.Projection,
              data: [{
                id: Qh.ProjectionType,
                data: 0
              }, et ? {
                id: Qh.ProjectionPoseYaw,
                data: new ih(et)
              } : null, kt ? {
                id: Qh.ProjectionPosePitch,
                data: new ih(kt)
              } : null, Gt ? {
                id: Qh.ProjectionPoseRoll,
                data: new ih((Gt + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return Lt.push(Ot), Lt
      }
      audioSpecificTrackInfo(tt) {
        const pt = Rt.m.includes(tt.track.source._codec) ? (0, Rt.V)(tt.track.source._codec) : null;
        return [{
          id: Qh.Audio,
          data: [{
            id: Qh.SamplingFrequency,
            data: new ih(tt.info.sampleRate)
          }, {
            id: Qh.Channels,
            data: tt.info.numberOfChannels
          }, pt ? {
            id: Qh.BitDepth,
            data: 8 * pt.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(tt) {
        return []
      }
      maybeCreateTags() {
        const tt = [],
          pt = (pt, ht) => {
            tt.push({
              id: Qh.SimpleTag,
              data: [{
                id: Qh.TagName,
                data: new Ih(pt)
              }, "string" === typeof ht ? {
                id: Qh.TagString,
                data: new Ih(ht)
              } : {
                id: Qh.TagBinary,
                data: ht
              }]
            })
          },
          ht = this.output._metadataTags,
          Lt = new Set;
        for (const {
            key: Rt,
            value: At
          }
          of(0, Ut.gc)(ht)) switch (Rt) {
          case "title":
            pt("TITLE", At), Lt.add("TITLE");
            break;
          case "description":
            pt("DESCRIPTION", At), Lt.add("DESCRIPTION");
            break;
          case "artist":
            pt("ARTIST", At), Lt.add("ARTIST");
            break;
          case "album":
            pt("ALBUM", At), Lt.add("ALBUM");
            break;
          case "albumArtist":
            pt("ALBUM_ARTIST", At), Lt.add("ALBUM_ARTIST");
            break;
          case "genre":
            pt("GENRE", At), Lt.add("GENRE");
            break;
          case "beatsPerMinute":
            pt("BPM", At.toString()), Lt.add("BPM");
            break;
          case "comment":
            pt("COMMENT", At), Lt.add("COMMENT");
            break;
          case "lyrics":
            pt("LYRICS", At), Lt.add("LYRICS");
            break;
          case "date":
            pt("DATE", At.toISOString().slice(0, 10)), Lt.add("DATE");
            break;
          case "trackNumber":
            pt("PART_NUMBER", void 0 !== ht.tracksTotal ? `${At}/${ht.tracksTotal}` : At.toString()), Lt.add("PART_NUMBER");
            break;
          case "discNumber":
            pt("DISC", void 0 !== ht.discsTotal ? `${At}/${ht.discsTotal}` : At.toString()), Lt.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, Ut.I)(Rt)
        }
        if (ht.raw)
          for (const Rt in ht.raw) {
            const tt = ht.raw[Rt];
            null == tt || Lt.has(Rt) || ("string" === typeof tt || tt instanceof Uint8Array) && pt(Rt, tt)
          }
        0 !== tt.length && (this.tagsElement = {
          id: Qh.Tags,
          data: [{
            id: Qh.Tag,
            data: [{
              id: Qh.Targets,
              data: [{
                id: Qh.TargetTypeValue,
                data: 50
              }, {
                id: Qh.TargetType,
                data: "MOVIE"
              }]
            }, ...tt]
          }]
        })
      }
      maybeCreateAttachments() {
        const tt = this.output._metadataTags,
          pt = [],
          ht = new Set,
          Lt = tt.images ?? [];
        for (const Rt of Lt) {
          let tt, Lt = Rt.name;
          if (void 0 === Lt) {
            Lt = ("coverFront" === Rt.kind ? "cover" : "coverBack" === Rt.kind ? "back" : "image") + ((0, Ut.ub)(Rt.mimeType) ?? "")
          }
          for (;;) {
            tt = 0n;
            for (let pt = 0; pt < 8; pt++) tt <<= 8n, tt |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== tt && !ht.has(tt)) break
          }
          ht.add(tt), pt.push({
            id: Qh.AttachedFile,
            data: [void 0 !== Rt.description ? {
              id: Qh.FileDescription,
              data: new Ih(Rt.description)
            } : null, {
              id: Qh.FileName,
              data: new Ih(Lt)
            }, {
              id: Qh.FileMediaType,
              data: Rt.mimeType
            }, {
              id: Qh.FileData,
              data: Rt.data
            }, {
              id: Qh.FileUID,
              data: tt
            }]
          })
        }
        for (const [Rt, At] of Object.entries(tt.raw ?? {})) {
          if (!(At instanceof Ot.b)) continue;
          /^\d+$/.test(Rt) && (Lt.find((tt => tt.mimeType === At.mimeType && (0, Ut.wd)(tt.data, At.data))) || pt.push({
            id: Qh.AttachedFile,
            data: [void 0 !== At.description ? {
              id: Qh.FileDescription,
              data: new Ih(At.description)
            } : null, {
              id: Qh.FileName,
              data: new Ih(At.name ?? "")
            }, {
              id: Qh.FileMediaType,
              data: At.mimeType ?? ""
            }, {
              id: Qh.FileData,
              data: At.data
            }, {
              id: Qh.FileUID,
              data: BigInt(Rt)
            }]
          }))
        }
        0 !== pt.length && (this.attachmentsElement = {
          id: Qh.Attachments,
          data: pt
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const tt = {
          id: Qh.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = tt, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(tt), this.format._options.onSegmentHeader) {
          const {
            data: tt,
            start: pt
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(tt, pt)
        }
      }
      createCues() {
        this.cues = {
          id: Qh.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, Ut.J)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const tt of this.output.tracks)
          if (!tt.source._closed && !this.trackDatas.some((pt => pt.track === tt))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const tt = this.trackDatas.map((tt => {
          if ("video" === tt.type) return tt.info.decoderConfig.codec;
          if ("audio" === tt.type) return tt.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [tt.track.source._codec]
        }));
        return (tt => {
          let pt = (tt.hasVideo ? "video/" : tt.hasAudio ? "audio/" : "application/") + (tt.isWebM ? "webm" : "x-matroska");
          tt.codecStrings.length > 0 && (pt += `; codecs="${[...new Set(tt.codecStrings.filter(Boolean))].join(", ")}"`);
          return pt
        })({
          isWebM: this.format instanceof yh,
          hasVideo: this.trackDatas.some((tt => "video" === tt.type)),
          hasAudio: this.trackDatas.some((tt => "audio" === tt.type)),
          codecStrings: tt
        })
      }
      getVideoTrackData(tt, pt, ht) {
        const Lt = this.trackDatas.find((pt => pt.track === tt));
        if (Lt) return Lt;
        (0, Rt.eb)(ht, tt.source._codec), (0, Ut.J)(ht), (0, Ut.J)(ht.decoderConfig), (0, Ut.J)(void 0 !== ht.decoderConfig.codedWidth), (0, Ut.J)(void 0 !== ht.decoderConfig.codedHeight);
        const At = ht.decoderConfig.displayAspectWidth,
          bt = ht.decoderConfig.displayAspectHeight,
          Gt = void 0 === At || void 0 === bt ? null : (0, Ut.kd)({
            num: At,
            den: bt
          }),
          et = {
            track: tt,
            type: "video",
            info: {
              width: ht.decoderConfig.codedWidth,
              height: ht.decoderConfig.codedHeight,
              aspectRatio: Gt,
              decoderConfig: ht.decoderConfig,
              alphaMode: tt.metadata.canBeTransparent || (pt ? !!pt.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: ht.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === tt.source._codec ? et.codecPrivate = new Uint8Array((0, Rt.J)(et.info.decoderConfig.codec)) : "av1" === tt.source._codec ? et.codecPrivate = new Uint8Array((0, Rt.I)(et.info.decoderConfig.codec)) : "prores" === tt.source._codec && (et.codecPrivate = Ut.od.encode(ht.decoderConfig.codec)), this.trackDatas.push(et), this.trackDatas.sort(((tt, pt) => tt.track.id - pt.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), et
      }
      getAudioTrackData(tt, pt, ht) {
        const At = this.trackDatas.find((pt => pt.track === tt));
        if (At) return At;
        (0, Rt.Z)(ht, tt.source._codec), (0, Ut.J)(ht), (0, Ut.J)(ht.decoderConfig);
        const bt = {
          ...ht.decoderConfig
        };
        let et = !1;
        if ("aac" === tt.source._codec && !bt.description) {
          if (!pt) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const tt = mh(Gt.tempFromBytes(pt.data));
          if (!tt) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const ht = Lt.c[tt.samplingFrequencyIndex],
            Rt = Lt.b[tt.channelConfiguration];
          if (void 0 === ht || void 0 === Rt) throw new Error("Invalid ADTS frame header.");
          bt.description = (0, Lt.e)({
            objectType: tt.objectType,
            outputSampleRate: ht,
            outputNumberOfChannels: Rt
          }), et = !0
        }
        const kt = {
          track: tt,
          type: "audio",
          info: {
            numberOfChannels: ht.decoderConfig.numberOfChannels,
            sampleRate: ht.decoderConfig.sampleRate,
            decoderConfig: bt,
            requiresAdtsStripping: et
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: bt.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(kt), this.trackDatas.sort(((tt, pt) => tt.track.id - pt.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), kt
      }
      getSubtitleTrackData(tt, pt) {
        const ht = this.trackDatas.find((pt => pt.track === tt));
        if (ht) return ht;
        (0, Rt.ab)(pt), (0, Ut.J)(pt), (0, Ut.J)(pt.config);
        const Lt = {
          track: tt,
          type: "subtitle",
          info: {
            config: pt.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: Ut.od.encode(pt.config.description),
          closed: !1
        };
        return this.trackDatas.push(Lt), this.trackDatas.sort(((tt, pt) => tt.track.id - pt.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Lt
      }
      async addEncodedVideoPacket(tt, pt, ht) {
        const Lt = await this.mutex.acquire();
        try {
          const Lt = this.getVideoTrackData(tt, pt, ht);
          Lt.info.alphaMode ??= !!pt.sideData.alpha;
          let Rt = pt.data;
          if ("prores" === tt.source._codec) {
            if (Rt.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            Rt = Rt.subarray(8)
          }
          const At = "key" === pt.type;
          this.validateTimestamp(Lt.track, pt.timestamp, At);
          let bt = pt.timestamp,
            Gt = pt.duration;
          void 0 !== tt.metadata.frameRate && (bt = (0, Ut.Sc)(bt, tt.metadata.frameRate), Gt = (0, Ut.Sc)(Gt, tt.metadata.frameRate));
          const et = Lt.info.alphaMode ? pt.sideData.alpha ?? null : null,
            kt = this.createInternalChunk(Rt, bt, Gt, pt.type, et);
          "vp9" === tt.source._codec && this.fixVP9ColorSpace(Lt, kt), Lt.chunkQueue.push(kt), await this.interleaveChunks()
        } finally {
          Lt()
        }
      }
      async addEncodedAudioPacket(tt, pt, ht) {
        const Lt = await this.mutex.acquire();
        try {
          const Lt = this.getAudioTrackData(tt, pt, ht);
          let Rt = pt.data;
          if (Lt.info.requiresAdtsStripping) {
            const tt = mh(Gt.tempFromBytes(Rt));
            if (!tt) throw new Error("Expected ADTS frame, didn't get one.");
            const pt = null === tt.crcCheck ? 7 : 9;
            Rt = Rt.subarray(pt)
          }
          const At = "key" === pt.type;
          this.validateTimestamp(Lt.track, pt.timestamp, At);
          const bt = this.createInternalChunk(Rt, pt.timestamp, pt.duration, pt.type);
          Lt.chunkQueue.push(bt), await this.interleaveChunks()
        } finally {
          Lt()
        }
      }
      async addSubtitleCue(tt, pt, ht) {
        const Lt = await this.mutex.acquire();
        try {
          const Lt = this.getSubtitleTrackData(tt, ht);
          this.validateTimestamp(Lt.track, pt.timestamp, !0);
          let Rt = pt.text;
          const At = Math.round(1e3 * pt.timestamp);
          it.j.lastIndex = 0, Rt = Rt.replace(it.j, (tt => {
            const pt = (0, it.m)(tt.slice(1, -1)) - At;
            return `<${(0,it.g)(pt)}>`
          }));
          const bt = Ut.od.encode(Rt),
            Gt = `${pt.settings??""}\n${pt.identifier??""}\n${pt.notes??""}`,
            et = this.createInternalChunk(bt, pt.timestamp, pt.duration, "key", Gt.trim() ? Ut.od.encode(Gt) : null);
          Lt.chunkQueue.push(et), await this.interleaveChunks()
        } finally {
          Lt()
        }
      }
      async interleaveChunks() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (tt || this.allTracksAreKnown()) {
          tt: for (;;) {
            let pt = null,
              ht = 1 / 0;
            for (const Rt of this.trackDatas) {
              if (!tt && 0 === Rt.chunkQueue.length && !Rt.closed) break tt;
              Rt.chunkQueue.length > 0 && Rt.chunkQueue[0].timestamp < ht && (pt = Rt, ht = Rt.chunkQueue[0].timestamp)
            }
            if (!pt) break;
            const Lt = pt.chunkQueue.shift();
            this.writeBlock(pt, Lt)
          }
          tt || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(tt, pt) {
        if ("key" !== pt.type) return;
        if (!tt.info.decoderConfig.colorSpace || !tt.info.decoderConfig.colorSpace.matrix) return;
        const ht = new Kt.b(pt.data);
        ht.skipBits(2);
        const Lt = ht.readBits(1),
          Rt = (ht.readBits(1) << 1) + Lt;
        3 === Rt && ht.skipBits(1);
        if (ht.readBits(1)) return;
        if (0 !== ht.readBits(1)) return;
        ht.skipBits(2);
        if (4817730 !== ht.readBits(24)) return;
        Rt >= 2 && ht.skipBits(1);
        const At = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [tt.info.decoderConfig.colorSpace.matrix];
        (0, Ut.Dd)(pt.data, ht.pos, ht.pos + 3, At)
      }
      createInternalChunk(tt, pt, ht, Lt) {
        return {
          data: tt,
          type: Lt,
          timestamp: pt,
          duration: ht,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(tt, pt) {
        this.segment || this.createSegment();
        const ht = Math.round(1e3 * pt.timestamp),
          Lt = this.trackDatas.every((ht => {
            if (tt === ht) return "key" === pt.type;
            const Lt = ht.chunkQueue[0];
            return Lt ? "key" === Lt.type : ht.closed
          }));
        let Rt = !1;
        if (this.currentCluster) {
          (0, Ut.J)(null !== this.currentClusterStartMsTimestamp), (0, Ut.J)(null !== this.currentClusterMaxMsTimestamp);
          const tt = ht - this.currentClusterStartMsTimestamp;
          Rt = Lt && ht > this.currentClusterMaxMsTimestamp && tt >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || tt > 32767
        } else Rt = !0;
        Rt && this.createNewCluster(ht);
        const At = ht - this.currentClusterStartMsTimestamp;
        if (At < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const tt = this.format instanceof yh ? "WebM" : "Matroska";
            bt.d._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${tt}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const Gt = new Uint8Array(4),
          et = new DataView(Gt.buffer);
        et.setUint8(0, 128 | tt.track.id), et.setInt16(1, At, !1);
        const kt = Math.round(1e3 * pt.duration);
        if (!!pt.additions || "subtitle" === tt.type) {
          const Lt = {
            id: Qh.BlockGroup,
            data: [{
              id: Qh.Block,
              data: [Gt, pt.data]
            }, "delta" === pt.type ? {
              id: Qh.ReferenceBlock,
              data: new oh(tt.lastWrittenMsTimestamp - ht)
            } : null, pt.additions ? {
              id: Qh.BlockAdditions,
              data: [{
                id: Qh.BlockMore,
                data: [{
                  id: Qh.BlockAddID,
                  data: 1
                }, {
                  id: Qh.BlockAdditional,
                  data: pt.additions
                }]
              }]
            } : null, kt > 0 ? {
              id: Qh.BlockDuration,
              data: kt
            } : null]
          };
          this.ebmlWriter.writeEBML(Lt)
        } else {
          et.setUint8(3, Number("key" === pt.type) << 7);
          const tt = {
            id: Qh.SimpleBlock,
            data: [Gt, pt.data]
          };
          this.ebmlWriter.writeEBML(tt)
        }
        this.startTimestamp = Math.min(this.startTimestamp, ht), this.endTimestamp = Math.max(this.endTimestamp, ht + kt), tt.lastWrittenMsTimestamp = ht, this.trackDatasInCurrentCluster.has(tt) || this.trackDatasInCurrentCluster.set(tt, {
          firstMsTimestamp: ht
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, ht)
      }
      createNewCluster(tt) {
        tt = Math.max(0, tt), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: Qh.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: Qh.Timestamp,
            data: tt
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = tt, this.currentClusterMaxMsTimestamp = tt, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, Ut.J)(this.currentCluster), !this.format._options.appendOnly) {
          const tt = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            pt = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(tt, 5), this.writer.seek(pt)
        }
        if (this.format._options.onCluster) {
          (0, Ut.J)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: tt,
            start: pt
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(tt, pt, this.currentClusterStartMsTimestamp / 1e3)
        }
        const tt = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          pt = new Map;
        for (const [Lt, {
            firstMsTimestamp: Rt
          }] of this.trackDatasInCurrentCluster) pt.has(Rt) || pt.set(Rt, []), pt.get(Rt).push(Lt);
        const ht = [...pt.entries()].sort(((tt, pt) => tt[0] - pt[0]));
        for (const [Lt, Rt] of ht)(0, Ut.J)(this.cues), this.cues.data.push({
          id: Qh.CuePoint,
          data: [{
            id: Qh.CueTime,
            data: Math.max(0, Lt)
          }, ...Rt.map((pt => ({
            id: Qh.CueTrackPositions,
            data: [{
              id: Qh.CueTrack,
              data: pt.track.id
            }, {
              id: Qh.CueClusterPosition,
              data: tt
            }]
          })))]
        })
      }
      async onTrackClose(tt) {
        const pt = await this.mutex.acquire(),
          ht = this.trackDatas.find((pt => pt.track === tt));
        ht && (ht.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), pt()
      }
      async finalize() {
        const tt = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const pt of this.trackDatas) pt.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, Ut.J)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const tt = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(tt, 6);
          const pt = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new qh(pt), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, Ut.J)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        tt()
      }
    }
    const Xh = new Uint32Array(256);
    for (let Nh = 0; Nh < 256; Nh++) {
      let tt = Nh << 24;
      for (let pt = 0; pt < 8; pt++) tt = 2147483648 & tt ? tt << 1 ^ 79764919 : tt << 1;
      Xh[Nh] = tt >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const sh = new Uint32Array(256);
    for (let Nh = 0; Nh < 256; Nh++) {
      let tt = Nh << 24;
      for (let pt = 0; pt < 8; pt++) tt = 2147483648 & tt ? tt << 1 ^ 79764919 : tt << 1;
      sh[Nh] = tt >>> 0 & 4294967295
    }
    const dh = tt => {
        let pt = 4294967295;
        for (let ht = 0; ht < tt.length; ht++) {
          const Lt = tt[ht];
          pt = (pt << 8 ^ sh[pt >>> 24 ^ Lt]) >>> 0
        }
        return pt
      },
      Wh = new Uint8Array(16);
    {
      const tt = (0, Ut.sd)(Wh);
      Wh[0] = 0, tt.setUint16(1, 45069, !1), tt.setUint16(3, 1, !1), Wh[5] = 193, Wh[6] = 0, Wh[7] = 0, tt.setUint16(8, 1, !1), tt.setUint16(10, 61440, !1), tt.setUint32(12, dh(Wh.subarray(0, 12)), !1)
    }
    var uh;
    ht(44468);
    ! function(tt) {
      tt[tt.PCM = 1] = "PCM", tt[tt.IEEE_FLOAT = 3] = "IEEE_FLOAT", tt[tt.ALAW = 6] = "ALAW", tt[tt.MULAW = 7] = "MULAW", tt[tt.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(uh || (uh = {}));
    ht(44470), ht(44485), ht(44391);
    class Ph {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((tt => Rt.t.includes(tt)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((tt => Rt.d.includes(tt)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((tt => Rt.p.includes(tt)))
      }
      _codecUnsupportedHint(tt) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class gh extends Ph {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!tt || "object" !== typeof tt) throw new TypeError("options must be an object.");
        if (void 0 !== tt.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(tt.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== tt.minimumFragmentDuration && (!(0, Ut.Qb)(tt.minimumFragmentDuration) || tt.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== tt.onFtyp && "function" !== typeof tt.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== tt.onMoov && "function" !== typeof tt.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== tt.onMdat && "function" !== typeof tt.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== tt.onMoof && "function" !== typeof tt.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== tt.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(tt.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = tt
      }
      getSupportedTrackCounts() {
        const tt = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: tt
          },
          audio: {
            min: 0,
            max: tt
          },
          subtitle: {
            min: 0,
            max: tt
          },
          total: {
            min: 0,
            max: tt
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
      _createMuxer(tt) {
        return new Kh(tt, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class Fh extends gh {
      constructor(tt) {
        super(tt)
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
        return [...Rt.t, ...Rt.i, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...Rt.p]
      }
      _codecUnsupportedHint(tt) {
        return (new vh).getSupportedCodecs().includes(tt) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class nh extends gh {
      constructor(tt) {
        super(tt)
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
        return [...Rt.t, ...Rt.i, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...Rt.p]
      }
    }
    class vh extends gh {
      constructor(tt) {
        super(tt)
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
        return [...Rt.t, ...Rt.d]
      }
      _codecUnsupportedHint(tt) {
        return (new Fh).getSupportedCodecs().includes(tt) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class Zh extends Ph {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!tt || "object" !== typeof tt) throw new TypeError("options must be an object.");
        if (void 0 !== tt.appendOnly && "boolean" !== typeof tt.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== tt.minimumClusterDuration && (!(0, Ut.Qb)(tt.minimumClusterDuration) || tt.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== tt.onEbmlHeader && "function" !== typeof tt.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== tt.onSegmentHeader && "function" !== typeof tt.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== tt.onCluster && "function" !== typeof tt.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = tt
      }
      _createMuxer(tt) {
        return new lh(tt, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const tt = 127;
        return {
          video: {
            min: 0,
            max: tt
          },
          audio: {
            min: 0,
            max: tt
          },
          subtitle: {
            min: 0,
            max: tt
          },
          total: {
            min: 0,
            max: tt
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
        return [...Rt.t, ...Rt.i, ...Rt.m.filter((tt => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(tt))), ...Rt.p]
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
    class yh extends Zh {
      constructor(tt) {
        super(tt)
      }
      getSupportedCodecs() {
        return [...Rt.t.filter((tt => ["vp8", "vp9", "av1"].includes(tt))), ...Rt.d.filter((tt => ["opus", "vorbis"].includes(tt))), ...Rt.p]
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
      _codecUnsupportedHint(tt) {
        return (new Zh).getSupportedCodecs().includes(tt) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  44391: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => ot
    });
    var Lt = ht(44394),
      Rt = ht(44401),
      At = ht(44403),
      bt = ht(44485),
      Ut = ht(44459),
      Gt = ht(44450),
      et = ht(44434),
      kt = ht(44468),
      mt = ht(44416);
    const Tt = ["video", "audio", "subtitle"];
    class Ot {
      constructor(tt, pt, ht, Lt, Rt) {
        this.id = tt, this.output = pt, this.type = ht, this.source = Lt, this.metadata = Rt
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
      canBePairedWith(tt) {
        if (!(tt instanceof Ot)) throw new TypeError("other must be an OutputTrack.");
        if (this === tt) return !1;
        const pt = (0, Lt.rd)(this.metadata.group),
          ht = (0, Lt.rd)(tt.metadata.group);
        for (const Lt of pt) {
          if (this.type !== tt.type && ht.some((tt => Lt === tt))) return !0;
          if (ht.some((tt => Lt._pairedGroups.has(tt)))) return !0
        }
        return !1
      }
    }
    class rt extends Ot {
      constructor(tt, pt, ht, Lt) {
        super(tt, pt, "video", ht, Lt)
      }
    }
    class ft extends Ot {
      constructor(tt, pt, ht, Lt) {
        super(tt, pt, "audio", ht, Lt)
      }
    }
    class Kt extends Ot {
      constructor(tt, pt, ht, Lt) {
        super(tt, pt, "subtitle", ht, Lt)
      }
    }
    class it {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(tt) {
        if (!(tt instanceof it)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === tt) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(tt), tt._pairedGroups.add(this)
      }
    }
    const qt = tt => {
      if (!tt || "object" !== typeof tt) throw new TypeError("metadata must be an object.");
      if (void 0 !== tt.languageCode && !(0, Lt.Gb)(tt.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== tt.name && "string" !== typeof tt.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== tt.disposition && (0, Rt.s)(tt.disposition), void 0 !== tt.maximumPacketCount && (!Number.isInteger(tt.maximumPacketCount) || tt.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== tt.bitrate && (!Number.isFinite(tt.bitrate) || tt.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== tt.averageBitrate && (!Number.isFinite(tt.averageBitrate) || tt.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== tt.group && !(tt.group instanceof it) && (!Array.isArray(tt.group) || tt.group.some((tt => !(tt instanceof it))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class ot extends Lt.l {
      get target() {
        const tt = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(tt);
        const pt = this._getRootTarget();
        if ((0, Lt.Xb)(pt)) throw new TypeError(tt);
        return pt
      }
      constructor(tt) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new it, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new Lt.e, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !tt || "object" !== typeof tt) throw new TypeError("options must be an object.");
        if (!(tt.format instanceof At.n)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(tt.target instanceof Ut.j || tt.target instanceof Ut.g)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (tt.target instanceof Ut.j && this._rememberTarget(tt.target), void 0 !== tt.initTarget && !(tt.initTarget instanceof Ut.j) && "function" !== typeof tt.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== tt.onFinalize && "function" !== typeof tt.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = tt.format, this.gm = tt.target, this._onFinalize = tt.onFinalize ?? null, this._initTarget = tt.initTarget ?? null, this._initTarget instanceof Ut.j && this._rememberTarget(this._initTarget), this._muxer = tt.format._createMuxer(this)
      }
      _getTargetValidated(tt) {
        (0, Lt.J)(this.gm instanceof Ut.g);
        const pt = this.gm.getTarget(tt),
          ht = tt => {
            if (!(tt instanceof Ut.j)) throw new TypeError("getTarget must return a Target.");
            return tt
          };
        return (0, Lt.Xb)(pt) ? pt.then(ht) : ht(pt)
      }
      async _getTarget(tt) {
        (0, Lt.J)(this.gm instanceof Ut.g);
        const pt = await this._getTargetValidated(tt);
        return this._emit("target", {
          target: pt,
          request: tt,
          isRoot: tt.isRoot
        }), "canceled" === this.state ? await pt._close() : this._rememberTarget(pt), pt
      }
      _rememberTarget(tt) {
        this._unfinalizedTargets.add(tt), tt.on("finalized", (() => this._unfinalizedTargets.delete(tt)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, Lt.J)(null !== this._initTarget), this._initTarget instanceof Ut.j) return this._initTarget;
        const tt = await this._initTarget();
        return "canceled" === this.state ? await tt._close() : this._rememberTarget(tt), tt
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.gm instanceof Ut.j) return this._emit("target", {
          target: this.gm,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.gm, this.gm;
        const tt = {
            path: this.gm.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          pt = this._getTargetValidated(tt),
          ht = pt => ("canceled" === this.state ? pt._close() : this._rememberTarget(pt), this._emit("target", {
            target: pt,
            request: tt,
            isRoot: !0
          }), this._rootTarget = pt, pt);
        return (0, Lt.Xb)(pt) ? this._rootTargetPromise = pt.then(ht) : ht(pt)
      }
      _getRootWriter(tt) {
        return this._rootWriterPromise ??= (async () => {
          const pt = await this._getRootTarget(),
            ht = new Gt.d(pt, "boolean" === typeof tt ? tt : tt(pt));
          return ht.start(), ht
        })()
      }
      addVideoTrack(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(tt instanceof bt.q)) throw new TypeError("source must be a VideoSource.");
        if (qt(pt), void 0 !== pt.rotation && ![0, 90, 180, 270].includes(pt.rotation)) throw new TypeError(`Invalid video rotation: ${pt.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== pt.flip && "boolean" !== typeof pt.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== pt.transformationMatrix && (!Array.isArray(pt.transformationMatrix) || 9 !== pt.transformationMatrix.length || !pt.transformationMatrix.every((tt => Number.isFinite(tt))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== pt.frameRate && (!Number.isFinite(pt.frameRate) || pt.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${pt.frameRate}. Must be a positive number.`);
        if (void 0 !== pt.hasOnlyKeyPackets && "boolean" !== typeof pt.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== pt.canBeTransparent && "boolean" !== typeof pt.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== pt.decoderConfig && (0, mt.eb)({
            decoderConfig: pt.decoderConfig
          }, tt._codec), void 0 !== pt.primingPacket) {
          if (!(pt.primingPacket instanceof kt.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === pt.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const ht = {
          ...pt
        };
        return ht.group ??= this.defaultTrackGroup, this._addTrack(new rt(this.tracks.length + 1, this, tt, ht))
      }
      addAudioTrack(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(tt instanceof bt.e)) throw new TypeError("source must be an AudioSource.");
        if (qt(pt), void 0 !== pt.decoderConfig && (0, mt.Z)({
            decoderConfig: pt.decoderConfig
          }, tt._codec), void 0 !== pt.primingPacket) {
          if (!(pt.primingPacket instanceof kt.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === pt.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const ht = {
          ...pt
        };
        return ht.group ??= this.defaultTrackGroup, this._addTrack(new ft(this.tracks.length + 1, this, tt, ht))
      }
      addSubtitleTrack(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(tt instanceof bt.m)) throw new TypeError("source must be a SubtitleSource.");
        qt(pt);
        const ht = {
          ...pt
        };
        return ht.group ??= this.defaultTrackGroup, this._addTrack(new Kt(this.tracks.length + 1, this, tt, ht))
      }
      setMetadataTags(tt) {
        if ((0, Rt.p)(tt), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = tt
      }
      _addTrack(tt) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (tt.source._connectedTrack) throw new Error("Source is already used for a track.");
        const pt = this.format.getSupportedTrackCounts(),
          ht = this.tracks.reduce(((pt, ht) => pt + (ht.type === tt.type ? 1 : 0)), 0),
          Lt = pt[tt.type].max;
        if (ht === Lt) throw new Error(0 === Lt ? `${this.format._name} does not support ${tt.type} tracks.` : `${this.format._name} does not support more than ${Lt} ${tt.type} track` + (1 === Lt ? "" : "s") + ".");
        const Rt = pt.total.max;
        if (this.tracks.length === Rt) throw new Error(`${this.format._name} does not support more than ${Rt} tracks` + (1 === Rt ? "" : "s") + " in total.");
        if (tt.isVideoTrack()) {
          const pt = this.format.getSupportedVideoCodecs();
          if (0 === pt.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(tt.source._codec));
          if (!pt.includes(tt.source._codec)) throw new Error(`Codec '${tt.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${pt.map((tt=>`'${tt}'`)).join(", ")}.` + this.format._codecUnsupportedHint(tt.source._codec))
        } else if (tt.isAudioTrack()) {
          const pt = this.format.getSupportedAudioCodecs();
          if (0 === pt.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(tt.source._codec));
          if (!pt.includes(tt.source._codec)) throw new Error(`Codec '${tt.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${pt.map((tt=>`'${tt}'`)).join(", ")}.` + this.format._codecUnsupportedHint(tt.source._codec))
        } else if (tt.isSubtitleTrack()) {
          const pt = this.format.getSupportedSubtitleCodecs();
          if (0 === pt.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(tt.source._codec));
          if (!pt.includes(tt.source._codec)) throw new Error(`Codec '${tt.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${pt.map((tt=>`'${tt}'`)).join(", ")}.` + this.format._codecUnsupportedHint(tt.source._codec))
        }
        return this.tracks.push(tt), tt.source._connectedTrack = tt, tt
      }
      hasEnoughTracks() {
        const tt = this.format.getSupportedTrackCounts();
        for (const ht of Tt) {
          if (this.tracks.reduce(((tt, pt) => tt + (pt.type === ht ? 1 : 0)), 0) < tt[ht].min) return !1
        }
        const pt = tt.total.min;
        return !(this.tracks.length < pt)
      }
      async start() {
        const tt = this.format.getSupportedTrackCounts();
        for (const ht of Tt) {
          const pt = this.tracks.reduce(((tt, pt) => tt + (pt.type === ht ? 1 : 0)), 0),
            Lt = tt[ht].min;
          if (pt < Lt) throw new Error(Lt === tt[ht].max ? `${this.format._name} requires exactly ${Lt} ${ht} track${1===Lt?"":"s"}.` : `${this.format._name} requires at least ${Lt} ${ht} track${1===Lt?"":"s"}.`)
        }
        const pt = tt.total.min;
        if (this.tracks.length < pt) throw new Error(pt === tt.total.max ? `${this.format._name} requires exactly ${pt} track` + (1 === pt ? "" : "s") + "." : `${this.format._name} requires at least ${pt} track` + (1 === pt ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (et.d._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const tt = this._mutex.acquire();
          try {
            await this._muxer.start();
            const tt = this.tracks.map((tt => tt.source._start()));
            await Promise.all(tt)
          } finally {
            (await tt)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const tt = await this._mutex.acquire();
          try {
            const tt = this.tracks.map((tt => tt.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(tt), await Promise.all([...this._unfinalizedTargets].map((tt => tt._close()))), this._unfinalizedTargets.clear()
          } finally {
            tt()
          }
        })() : void("finalized" === this.state && et.d._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (et.d._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const tt = await this._mutex.acquire();
          try {
            const tt = this.tracks.map((tt => tt.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(tt), await this._muxer.finalize(), this._rootWriterPromise) {
              const tt = await this._rootWriterPromise;
              tt.finalized || (await tt.flush(), await tt.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (pt) {
            throw this.state = "canceled", pt
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((tt => tt._close().catch((() => {}))))), this._unfinalizedTargets.clear(), tt()
          }
        })()
      }
    }
  },
  44468: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At,
      g: () => Rt
    });
    var Lt = ht(44394);
    const Rt = new Uint8Array(0);
    class At {
      constructor(tt, pt, ht, Lt) {
        let At = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          bt = arguments.length > 5 ? arguments[5] : void 0,
          Ut = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = tt, this.type = pt, this.timestamp = ht, this.duration = Lt, this.sequenceNumber = At, tt === Rt && void 0 === bt) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === bt && (bt = tt.byteLength), !(tt instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== pt && "delta" !== pt) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(ht)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(Lt) || Lt < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(At)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(bt) || bt < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== Ut && ("object" !== typeof Ut || !Ut)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== Ut?.alpha && !(Ut.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== Ut?.alphaByteLength && (!Number.isInteger(Ut.alphaByteLength) || Ut.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = bt, this.sideData = Ut ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === Rt
      }
      get microsecondTimestamp() {
        return Math.trunc(Lt.u * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Lt.u * this.duration)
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
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: tt,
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
      static fromEncodedChunk(tt, pt) {
        if (!(tt instanceof EncodedVideoChunk || tt instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const ht = new Uint8Array(tt.byteLength);
        return tt.copyTo(ht), new At(ht, tt.type, tt.timestamp / 1e6, (tt.duration ?? 0) / 1e6, void 0, void 0, pt)
      }
      clone(tt) {
        if (void 0 !== tt && ("object" !== typeof tt || null === tt)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== tt?.data && !(tt.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== tt?.type && "key" !== tt.type && "delta" !== tt.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== tt?.timestamp && !Number.isFinite(tt.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== tt?.duration && !Number.isFinite(tt.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== tt?.sequenceNumber && !Number.isFinite(tt.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== tt?.sideData && ("object" !== typeof tt.sideData || null === tt.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new At(tt?.data ?? this.data, tt?.type ?? this.type, tt?.timestamp ?? this.timestamp, tt?.duration ?? this.duration, tt?.sequenceNumber ?? this.sequenceNumber, this.byteLength, tt?.sideData ?? this.sideData)
      }
    }
  },
  44479: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => dt,
      f: () => Ot,
      j: () => Zt,
      m: () => nt,
      n: () => Qt
    });
    var Lt = ht(44394),
      Rt = ht(44434),
      At = function(tt, pt, ht) {
        if (null !== pt && void 0 !== pt) {
          if ("object" !== typeof pt && "function" !== typeof pt) throw new TypeError("Object expected.");
          var Lt, Rt;
          if (ht) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            Lt = pt[Symbol.asyncDispose]
          }
          if (void 0 === Lt) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            Lt = pt[Symbol.dispose], ht && (Rt = Lt)
          }
          if ("function" !== typeof Lt) throw new TypeError("Object not disposable.");
          Rt && (Lt = function() {
            try {
              Rt.call(this)
            } catch (tt) {
              return Promise.reject(tt)
            }
          }), tt.stack.push({
            value: pt,
            dispose: Lt,
            async: ht
          })
        } else ht && tt.stack.push({
          async: !0
        });
        return pt
      },
      bt = function(tt) {
        return function(pt) {
          function ht(ht) {
            pt.error = pt.hasError ? new tt(ht, pt.error, "An error was suppressed during disposal.") : ht, pt.hasError = !0
          }
          var Lt, Rt = 0;
          return function tt() {
            for (; Lt = pt.stack.pop();) try {
              if (!Lt.async && 1 === Rt) return Rt = 0, pt.stack.push(Lt), Promise.resolve().then(tt);
              if (Lt.dispose) {
                var At = Lt.dispose.call(Lt.value);
                if (Lt.async) return Rt |= 2, Promise.resolve(At).then(tt, (function(pt) {
                  return ht(pt), tt()
                }))
              } else Rt |= 1
            } catch (bt) {
              ht(bt)
            }
            if (1 === Rt) return pt.hasError ? Promise.reject(pt.error) : Promise.resolve();
            if (pt.hasError) throw pt.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(tt, pt, ht) {
        var Lt = new Error(ht);
        return Lt.name = "SuppressedError", Lt.error = tt, Lt.suppressed = pt, Lt
      });
    (0, Lt.Ac)();
    let Ut = -1 / 0,
      Gt = -1 / 0,
      et = null;
    "undefined" !== typeof FinalizationRegistry && (et = new FinalizationRegistry((tt => {
      const pt = performance.now();
      "video" === tt.type ? (pt - Ut >= 1e3 && (Rt.d._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), Ut = pt), "undefined" !== typeof VideoFrame && tt.data instanceof VideoFrame && tt.data.close()) : (pt - Gt >= 1e3 && (Rt.d._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), Gt = pt), "undefined" !== typeof AudioData && tt.data instanceof AudioData && tt.data.close())
    })));
    class kt {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const mt = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      Tt = new Set(mt);
    class Ot {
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
        return Math.trunc(Lt.u * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Lt.u * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(tt, pt) {
        if (this._closed = !1, tt instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && tt instanceof SharedArrayBuffer || ArrayBuffer.isView(tt)) {
          if (!pt || "object" !== typeof pt) throw new TypeError("init must be an object.");
          if (void 0 === pt.format || !Tt.has(pt.format)) throw new TypeError("init.format must be one of: " + mt.join(", "));
          if (!Number.isInteger(pt.codedWidth) || pt.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(pt.codedHeight) || pt.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== pt.rotation && ![0, 90, 180, 270].includes(pt.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== pt.flip && "boolean" !== typeof pt.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(pt.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== pt.duration && (!Number.isFinite(pt.duration) || pt.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== pt.layout) {
            if (!Array.isArray(pt.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const tt of pt.layout) {
              if (!tt || "object" !== typeof tt || Array.isArray(tt)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(tt.offset) || tt.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(tt.stride) || tt.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== pt.visibleRect && (0, Lt.zd)(pt.visibleRect, "init.visibleRect"), void 0 !== pt.displayWidth && (!Number.isInteger(pt.displayWidth) || pt.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== pt.displayHeight && (!Number.isInteger(pt.displayHeight) || pt.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== pt.displayWidth !== (void 0 !== pt.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = pt.format, this.rotation = pt.rotation ?? 0, this.flip = pt.flip ?? !1, this.timestamp = pt.timestamp, this.duration = pt.duration ?? 0;
          const ht = pt.layout ?? Bt(pt.format, pt.codedWidth, pt.codedHeight);
          let Rt = pt.colorSpace ?? null;
          null === Rt && (Rt = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: pt.visibleRect?.left ?? 0,
            top: pt.visibleRect?.top ?? 0,
            width: pt.visibleRect?.width ?? pt.codedWidth,
            height: pt.visibleRect?.height ?? pt.codedHeight
          }, void 0 !== pt.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? pt.displayWidth : pt.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? pt.displayHeight : pt.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = pt._doNotCopy ? (0, Lt.vd)(tt) : (0, Lt.vd)(tt).slice(), this._layout = ht, this.colorSpace = new qt(Rt)
        } else if ("undefined" !== typeof VideoFrame && tt instanceof VideoFrame) {
          if (void 0 !== pt?.rotation && ![0, 90, 180, 270].includes(pt.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== pt?.flip && "boolean" !== typeof pt.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== pt?.timestamp && !Number.isFinite(pt?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== pt?.duration && (!Number.isFinite(pt.duration) || pt.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== pt?.visibleRect && (0, Lt.zd)(pt.visibleRect, "init.visibleRect"), this._data = tt, this._layout = null, this.format = tt.format, this.visibleRect = {
            left: tt.visibleRect?.x ?? 0,
            top: tt.visibleRect?.y ?? 0,
            width: tt.visibleRect?.width ?? tt.codedWidth,
            height: tt.visibleRect?.height ?? tt.codedHeight
          }, this.rotation = pt?.rotation ?? 0, this.flip = pt?.flip ?? !1, this.squarePixelWidth = tt.displayWidth, this.squarePixelHeight = tt.displayHeight, this.timestamp = pt?.timestamp ?? tt.timestamp / 1e6, this.duration = pt?.duration ?? (tt.duration ?? 0) / 1e6, this.colorSpace = new qt(tt.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && tt instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && tt instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && tt instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && tt instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && tt instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && tt instanceof OffscreenCanvas) {
          if (!pt || "object" !== typeof pt) throw new TypeError("init must be an object.");
          if (void 0 !== pt.rotation && ![0, 90, 180, 270].includes(pt.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== pt.flip && "boolean" !== typeof pt.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(pt.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== pt.duration && (!Number.isFinite(pt.duration) || pt.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== pt.visibleRect && (0, Lt.zd)(pt.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new Ot(new VideoFrame(tt, {
            timestamp: Math.trunc(pt.timestamp * Lt.u),
            duration: Math.trunc((pt.duration ?? 0) * Lt.u) || void 0,
            visibleRect: pt.visibleRect && {
              x: pt.visibleRect.left,
              y: pt.visibleRect.top,
              width: pt.visibleRect.width,
              height: pt.visibleRect.height
            }
          }), pt);
          let ht = 0,
            Rt = 0;
          if ("naturalWidth" in tt ? (ht = tt.naturalWidth, Rt = tt.naturalHeight) : "videoWidth" in tt ? (ht = tt.videoWidth, Rt = tt.videoHeight) : "width" in tt && (ht = Number(tt.width), Rt = Number(tt.height)), !ht || !Rt) throw new TypeError("Could not determine dimensions.");
          const At = pt.visibleRect ?? {
              left: 0,
              top: 0,
              width: ht,
              height: Rt
            },
            bt = new OffscreenCanvas(At.width, At.height),
            Ut = bt.getContext("2d", {
              alpha: (0, Lt.Cb)(),
              willReadFrequently: !0
            });
          if (!Ut) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          Ut.drawImage(tt, -At.left, -At.top), this._data = bt, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: At.width,
            height: At.height
          }, this.squarePixelWidth = At.width, this.squarePixelHeight = At.height, this.rotation = pt.rotation ?? 0, this.flip = pt.flip ?? !1, this.timestamp = pt.timestamp, this.duration = pt.duration ?? 0, this.colorSpace = new qt({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(tt instanceof kt)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!pt || "object" !== typeof pt) throw new TypeError("init must be an object.");
          if (void 0 !== pt.rotation && ![0, 90, 180, 270].includes(pt.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== pt.flip && "boolean" !== typeof pt.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(pt.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== pt.duration && (!Number.isFinite(pt.duration) || pt.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = tt, tt._referenceCount++, this.format = tt.getFormat(), null !== this.format && !mt.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: tt.getCodedWidth(),
              height: tt.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = tt.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = tt.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = pt.rotation ?? 0, this.flip = pt.flip ?? !1, this.timestamp = pt.timestamp, this.duration = pt.duration ?? 0, this.colorSpace = tt.getColorSpace()
        }
        this.encodeOptions = pt?.encodeOptions ?? {}, this.pixelAspectRatio = (0, Lt.kd)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), et?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, Lt.J)(null !== this._data), this._data instanceof kt ? new Ot(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : ot(this._data) ? new Ot(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, Lt.J)(this._layout), new Ot(this._data, {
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
        })) : new Ot(this._data, {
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
        this._closed || (et?.unregister(this), this._data instanceof kt ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : ot(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (Yt(tt), this._closed) throw new Error("VideoSample is closed.");
        if (null == (tt.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (ot(this._data)) return this._data.allocationSize(tt);
        return Mt(this, tt).allocationSize
      }
      async copyTo(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, Lt.xb)(tt)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (Yt(pt), this._closed) throw new Error("VideoSample is closed.");
        if (null == (pt.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, Lt.J)(null !== this._data), ot(this._data)) return this._data.copyTo(tt, pt);
        if (pt.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(pt.format)) {
          if (!(this._data instanceof kt)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const ht = this.toVideoFrame(),
              Lt = await ht.copyTo(tt, pt);
            return ht.close(), Lt
          } {
            const ht = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const Lt = At(ht, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, pt.colorSpace ?? "srgb"), !1);
              if (!(Lt instanceof Ot)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(Lt.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${Lt.format}' instead.`);
              return await Lt.copyTo(tt, pt)
            } catch (Tt) {
              ht.error = Tt, ht.hasError = !0
            } finally {
              bt(ht)
            }
          }
        }
        const ht = Mt(this, pt);
        (0, Lt.J)(this.format);
        const Rt = (0, Lt.vd)(tt);
        if (Rt.byteLength < ht.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${ht.allocationSize}, Available: ${Rt.byteLength}`);
        const Ut = Dt(this.format);
        let Gt;
        if (this._data instanceof kt) {
          let tt = this._data.getDataPlanes();
          if ((0, Lt.Xb)(tt) && (tt = await tt), !Array.isArray(tt) || tt.some((tt => !(tt.data instanceof Uint8Array) || !Number.isInteger(tt.stride) || tt.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          Gt = tt
        } else if (this._data instanceof Uint8Array)(0, Lt.J)(this._layout), (0, Lt.J)(this._layout.length === Ut.length), Gt = this._layout.map(((tt, pt) => {
          const ht = Math.ceil(this.codedHeight / Ut[pt].heightDivisor);
          return {
            data: this._data.subarray(tt.offset, tt.offset + tt.stride * ht),
            stride: tt.stride
          }
        }));
        else {
          const tt = this._data.getContext("2d");
          (0, Lt.J)(tt);
          const pt = tt.getImageData(0, 0, this.codedWidth, this.codedHeight);
          Gt = [{
            data: (0, Lt.vd)(pt.data),
            stride: 4 * this.codedWidth
          }]
        }
        const et = [],
          mt = Ut.length;
        for (let Lt = 0; Lt < mt; Lt++) {
          const tt = ht.computedLayouts[Lt],
            pt = Gt[Lt].stride,
            At = Gt[Lt].data;
          let bt = tt.sourceTop * pt;
          bt += tt.sourceLeftBytes;
          let Ut = tt.destinationOffset;
          const kt = tt.sourceWidthBytes,
            mt = {
              offset: Ut,
              stride: tt.destinationStride
            };
          for (let ht = 0; ht < tt.sourceHeight; ht++) {
            if (bt + kt > At.byteLength) throw new Error("Source buffer OOB read.");
            if (Ut + kt > Rt.byteLength) throw new Error("Destination buffer OOB write.");
            const ht = At.subarray(bt, bt + kt);
            Rt.set(ht, Ut), bt += pt, Ut += tt.destinationStride
          }
          et.push(mt)
        }
        if (void 0 !== pt.format) {
          const tt = this.format.startsWith("RGB") !== pt.format.startsWith("RGB"),
            Lt = this.format.includes("X") && pt.format.includes("A");
          if (tt || Lt)
            for (let pt = 0; pt < ht.allocationSize; pt += 4) {
              if (tt) {
                const tt = Rt[pt],
                  ht = Rt[pt + 2];
                Rt[pt] = ht, Rt[pt + 2] = tt
              }
              Lt && (Rt[pt + 3] = 255)
            }
        }
        return et
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, Lt.J)(null !== this._data), this._data instanceof kt) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const tt = this._data.getDataPlanes();
          if ((0, Lt.Xb)(tt)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const pt = tt.reduce(((tt, pt) => tt + pt.data.byteLength), 0),
            ht = new Uint8Array(pt);
          let Rt = 0;
          const At = [];
          for (const Lt of tt) ht.set(Lt.data, Rt), At.push(Rt), Rt += Lt.data.byteLength;
          return new VideoFrame(ht, {
            format: this.format,
            layout: tt.map(((tt, pt) => ({
              offset: At[pt],
              stride: tt.stride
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
        return ot(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, Lt.J)(this._layout), new VideoFrame(this._data, {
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
      draw(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
        let et = 0,
          kt = 0,
          mt = this.displayWidth,
          Tt = this.displayHeight,
          Ot = 0,
          rt = 0,
          ft = this.displayWidth,
          Kt = this.displayHeight;
        if (void 0 !== At ? (et = pt, kt = ht, mt = Lt, Tt = Rt, Ot = At, rt = bt, void 0 !== Ut ? (ft = Ut, Kt = Gt) : (ft = mt, Kt = Tt)) : (Ot = pt, rt = ht, void 0 !== Lt && (ft = Lt, Kt = Rt)), !("undefined" !== typeof CanvasRenderingContext2D && tt instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && tt instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(et)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(kt)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(mt) || mt < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(Tt) || Tt < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(Ot)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(rt)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(ft) || ft < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(Kt) || Kt < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: et,
          sy: kt,
          sWidth: mt,
          sHeight: Tt
        } = this._unmapSourceRegion(et, kt, mt, Tt, this.rotation, this.flip));
        const it = this.toCanvasImageSource();
        tt.save();
        const qt = Ot + ft / 2,
          ot = rt + Kt / 2;
        tt.translate(qt, ot), this.flip && tt.scale(-1, 1), tt.rotate(this.rotation * Math.PI / 180);
        const It = this.rotation % 180 === 0 ? 1 : ft / Kt;
        tt.scale(1 / It, It), tt.drawImage(it, et, kt, mt, Tt, -ft / 2, -Kt / 2, ft, Kt), tt.restore()
      }
      drawWithFit(tt, pt) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && tt instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && tt instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!pt || "object" !== typeof pt) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(pt.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== pt.rotation && ![0, 90, 180, 270].includes(pt.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== pt.flip && "boolean" !== typeof pt.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== pt.crop && Qt(pt.crop, "options.");
        const ht = tt.canvas.width,
          Lt = tt.canvas.height,
          Rt = pt.rotation ?? this.rotation,
          At = pt.flip ?? this.flip,
          [bt, Ut] = Rt % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let Gt, et, kt, mt, Tt = pt.crop;
        Tt && (Tt = It(Tt, bt, Ut));
        const {
          sx: Ot,
          sy: rt,
          sWidth: ft,
          sHeight: Kt
        } = this._unmapSourceRegion(pt.crop?.left ?? 0, pt.crop?.top ?? 0, pt.crop?.width ?? bt, pt.crop?.height ?? Ut, Rt, At);
        if ("fill" === pt.fit) Gt = 0, et = 0, kt = ht, mt = Lt;
        else {
          const [tt, Rt] = pt.crop ? [pt.crop.width, pt.crop.height] : [bt, Ut], At = "contain" === pt.fit ? Math.min(ht / tt, Lt / Rt) : Math.max(ht / tt, Lt / Rt);
          kt = tt * At, mt = Rt * At, Gt = (ht - kt) / 2, et = (Lt - mt) / 2
        }
        tt.save();
        const it = Rt % 180 === 0 ? 1 : kt / mt;
        tt.translate(ht / 2, Lt / 2), At && tt.scale(-1, 1), tt.rotate(Rt * Math.PI / 180), tt.scale(1 / it, it), tt.translate(-ht / 2, -Lt / 2), tt.drawImage(this.toCanvasImageSource(), Ot, rt, ft, Kt, Gt, et, kt, mt), tt.restore()
      }
      _unmapSourceRegion(tt, pt, ht, Lt, Rt, At) {
        if (At) {
          tt = (Rt % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - tt - ht
        }
        return 90 === Rt ? [tt, pt, ht, Lt] = [pt, this.squarePixelHeight - tt - ht, Lt, ht] : 180 === Rt ? [tt, pt] = [this.squarePixelWidth - tt - ht, this.squarePixelHeight - pt - Lt] : 270 === Rt && ([tt, pt, ht, Lt] = [this.squarePixelWidth - pt - Lt, tt, Lt, ht]), {
          sx: tt,
          sy: pt,
          sWidth: ht,
          sHeight: Lt
        }
      }
      _drawWithFitAndMipmapping(tt, pt, ht) {
        const Lt = tt.width,
          Rt = tt.height,
          [At, bt] = ht.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          Ut = ht.crop ? ht.crop.width : At,
          Gt = ht.crop ? ht.crop.height : bt;
        let et = 0;
        2 * Lt < Ut && 2 * Rt < Gt && (et = Math.floor(Math.log2(Math.min(Ut / Lt, Gt / Rt))));
        const kt = Lt * 2 ** et,
          mt = Rt * 2 ** et,
          {
            canvas: Tt,
            context: Ot,
            isNew: rt
          } = et > 0 ? it(kt, mt) : {
            canvas: tt,
            context: pt,
            isNew: ht.targetIsFresh
          };
        Ot.imageSmoothingQuality = "high", ht.fillBlack ? (Ot.fillStyle = "black", Ot.fillRect(0, 0, kt, mt)) : rt || Ot.clearRect(0, 0, kt, mt), this.drawWithFit(Ot, {
          fit: ht.fit,
          rotation: ht.rotation,
          flip: ht.flip,
          crop: ht.crop
        }), Ot.globalCompositeOperation = "copy";
        for (let ft = et; ft > 1; ft--) {
          const tt = Lt * 2 ** ft,
            pt = Rt * 2 ** ft;
          Ot.drawImage(Tt, 0, 0, tt, pt, 0, 0, tt / 2, pt / 2)
        }
        Ot.globalCompositeOperation = "source-over", et > 0 && (pt.imageSmoothingQuality = "high", pt.globalCompositeOperation = "copy", pt.drawImage(Tt, 0, 0, 2 * Lt, 2 * Rt, 0, 0, Lt, Rt), pt.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, Lt.J)(null !== this._data), this._data instanceof kt || this._data instanceof Uint8Array) {
          const tt = this.toVideoFrame();
          return queueMicrotask((() => tt.close())), tt
        }
        return this._data
      }
      async transform(tt) {
        if (!tt || "object" !== typeof tt) throw new TypeError("options must be an object.");
        if (void 0 !== tt.width && (!Number.isInteger(tt.width) || tt.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== tt.height && (!Number.isInteger(tt.height) || tt.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== tt.roundDimensionsTo && (!Number.isInteger(tt.roundDimensionsTo) || tt.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== tt.fit && !["fill", "contain", "cover"].includes(tt.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== tt.width && void 0 !== tt.height && void 0 === tt.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== tt.rotate && ![0, 90, 180, 270].includes(tt.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== tt.flip && "boolean" !== typeof tt.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== tt.crop && Qt(tt.crop, "options."), void 0 !== tt.alpha && !["keep", "discard"].includes(tt.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: pt,
          flip: ht
        } = (0, Lt.db)(this.rotation, this.flip, tt.rotate ?? 0, tt.flip ?? !1), [Rt, At] = pt % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let bt = tt.crop;
        bt && (bt = It(bt, Rt, At));
        const Ut = bt ? bt.width : Rt,
          Gt = bt ? bt.height : At,
          et = Ut / Gt;
        let kt, mt;
        void 0 !== tt.width && void 0 === tt.height ? (kt = tt.width, mt = kt / et) : void 0 === tt.width && void 0 !== tt.height ? (mt = tt.height, kt = mt * et) : void 0 !== tt.width && void 0 !== tt.height ? (kt = tt.width, mt = tt.height) : (kt = Ut, mt = Gt), kt = (0, Lt.Vc)(kt, tt.roundDimensionsTo ?? 1), mt = (0, Lt.Vc)(mt, tt.roundDimensionsTo ?? 1);
        const Tt = {
          width: kt,
          height: mt,
          fit: tt.fit ?? "fill",
          rotation: pt,
          flip: ht,
          crop: bt ?? {
            left: 0,
            top: 0,
            width: Rt,
            height: At
          },
          alpha: tt.alpha ?? "keep"
        };
        for (const Ot of rt) {
          let tt = Ot(this, Tt);
          if ((0, Lt.Xb)(tt) && (tt = await tt), null !== tt) return tt
        }
        const {
          canvas: ft,
          context: Kt,
          isNew: qt
        } = it(Tt.width, Tt.height);
        return this._drawWithFitAndMipmapping(ft, Kt, {
          fit: Tt.fit,
          rotation: Tt.rotation,
          flip: Tt.flip,
          crop: Tt.crop,
          targetIsFresh: qt,
          fillBlack: "discard" === Tt.alpha
        }), new Ot(ft, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(tt) {
        if (![0, 90, 180, 270].includes(tt)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = tt
      }
      setFlip(tt) {
        if ("boolean" !== typeof tt) throw new TypeError("newFlip must be a boolean.");
        this.flip = tt
      }
      setTimestamp(tt) {
        if (!Number.isFinite(tt)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = tt
      }
      setDuration(tt) {
        if (!Number.isFinite(tt) || tt < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = tt
      }
      setEncodeOptions(tt) {
        if (!tt || "object" !== typeof tt) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = tt
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const rt = [],
      ft = [];
    let Kt = 0;
    const it = (tt, pt) => {
      for (const Lt of ft)
        if (Lt.canvas.width === tt && Lt.canvas.height === pt) return Lt.age = Kt++, {
          canvas: Lt.canvas,
          context: Lt.context,
          isNew: !1
        };
      let ht;
      if ("undefined" !== typeof OffscreenCanvas) ht = new OffscreenCanvas(tt, pt);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        ht = document.createElement("canvas"), ht.width = tt, ht.height = pt
      }
      const Rt = ht.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!Rt) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return ft.length >= 3 && ft.splice((0, Lt.H)(ft, (tt => tt.age)), 1), ft.push({
        canvas: ht,
        context: Rt,
        age: Kt++
      }), {
        canvas: ht,
        context: Rt,
        isNew: !0
      }
    };
    class qt {
      constructor(tt) {
        if (void 0 !== tt) {
          if (!tt || "object" !== typeof tt) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const pt = Object.keys(Lt.h);
          if (null != tt.primaries && !pt.includes(tt.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${pt.join(", ")}.`);
          const ht = Object.keys(Lt.x);
          if (null != tt.transfer && !ht.includes(tt.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${ht.join(", ")}.`);
          const Rt = Object.keys(Lt.p);
          if (null != tt.matrix && !Rt.includes(tt.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${Rt.join(", ")}.`);
          if (null != tt.fullRange && "boolean" !== typeof tt.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = tt?.primaries ?? null, this.transfer = tt?.transfer ?? null, this.matrix = tt?.matrix ?? null, this.fullRange = tt?.fullRange ?? null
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
    const ot = tt => "undefined" !== typeof VideoFrame && tt instanceof VideoFrame,
      It = (tt, pt, ht) => {
        const Rt = Math.min(tt.left, pt),
          At = Math.min(tt.top, ht),
          bt = Math.min(tt.width, pt - Rt),
          Ut = Math.min(tt.height, ht - At);
        return (0, Lt.J)(bt >= 0), (0, Lt.J)(Ut >= 0), {
          left: Rt,
          top: At,
          width: bt,
          height: Ut
        }
      },
      Qt = (tt, pt) => {
        if (!tt || "object" !== typeof tt) throw new TypeError(pt + "crop, when provided, must be an object.");
        if (!Number.isInteger(tt.left) || tt.left < 0) throw new TypeError(pt + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(tt.top) || tt.top < 0) throw new TypeError(pt + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(tt.width) || tt.width < 0) throw new TypeError(pt + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(tt.height) || tt.height < 0) throw new TypeError(pt + "crop.height must be a non-negative integer.")
      },
      Yt = tt => {
        if (!tt || "object" !== typeof tt) throw new TypeError("options must be an object.");
        if (void 0 !== tt.colorSpace && !["display-p3", "srgb"].includes(tt.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== tt.format && "string" !== typeof tt.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== tt.layout) {
          if (!Array.isArray(tt.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const pt of tt.layout) {
            if (!pt || "object" !== typeof pt) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(pt.offset) || pt.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(pt.stride) || pt.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== tt.rect) {
          if (!tt.rect || "object" !== typeof tt.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== tt.rect.x && (!Number.isInteger(tt.rect.x) || tt.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== tt.rect.y && (!Number.isInteger(tt.rect.y) || tt.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== tt.rect.width && (!Number.isInteger(tt.rect.width) || tt.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== tt.rect.height && (!Number.isInteger(tt.rect.height) || tt.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      Bt = (tt, pt, ht) => {
        const Lt = Dt(tt),
          Rt = [];
        let At = 0;
        for (const bt of Lt) {
          const tt = Math.ceil(pt / bt.widthDivisor),
            Lt = Math.ceil(ht / bt.heightDivisor),
            Ut = tt * bt.sampleBytes,
            Gt = Ut * Lt;
          Rt.push({
            offset: At,
            stride: Ut
          }), At += Gt
        }
        return Rt
      },
      Dt = tt => {
        const pt = (tt, pt, ht, Lt, Rt) => {
          const At = [{
            sampleBytes: tt,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: pt,
            widthDivisor: ht,
            heightDivisor: Lt
          }, {
            sampleBytes: pt,
            widthDivisor: ht,
            heightDivisor: Lt
          }];
          return Rt && At.push({
            sampleBytes: tt,
            widthDivisor: 1,
            heightDivisor: 1
          }), At
        };
        switch (tt) {
          case "I420":
            return pt(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return pt(2, 2, 2, 2, !1);
          case "I420A":
            return pt(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return pt(2, 2, 2, 2, !0);
          case "I422":
            return pt(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return pt(2, 2, 2, 1, !1);
          case "I422A":
            return pt(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return pt(2, 2, 2, 1, !0);
          case "I444":
            return pt(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return pt(2, 2, 1, 1, !1);
          case "I444A":
            return pt(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return pt(2, 2, 1, 1, !0);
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
            (0, Lt.I)(tt), (0, Lt.J)(!1)
        }
      },
      Mt = (tt, pt) => {
        const ht = {
            left: 0,
            top: 0,
            width: tt.codedWidth,
            height: tt.codedHeight
          },
          Lt = pt.rect,
          Rt = Ct(ht, Lt, tt.codedWidth, tt.codedHeight, tt.format),
          At = pt.layout;
        let bt;
        if (pt.format && pt.format !== tt.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(pt.format)) throw new Error("NotSupportedError: Invalid destination format.");
          bt = pt.format
        } else bt = tt.format;
        return lt(Rt, bt, At)
      },
      Ct = (tt, pt, ht, Lt, Rt) => {
        const At = {
          ...tt
        };
        if (void 0 !== pt) {
          if (0 === pt.width || 0 === pt.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((pt.x || 0) + (pt.width || 0) > ht) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((pt.y || 0) + (pt.height || 0) > Lt) throw new TypeError("visibleRect exceeds codedHeight.");
          At.x = pt.x || 0, At.y = pt.y || 0, At.width = pt.width || 0, At.height = pt.height || 0
        }
        if (!jt(Rt, At)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return At
      },
      jt = (tt, pt) => {
        if (null === tt) return !0;
        const ht = Dt(tt);
        for (let Lt = 0; Lt < ht.length; Lt++) {
          const tt = ht[Lt],
            Rt = tt.widthDivisor,
            At = tt.heightDivisor;
          if ((pt.x || 0) % Rt !== 0) return !1;
          if ((pt.y || 0) % At !== 0) return !1
        }
        return !0
      },
      lt = (tt, pt, ht) => {
        const Lt = Dt(pt),
          Rt = Lt.length;
        if (void 0 !== ht && ht.length !== Rt) throw new TypeError(`Layout must have ${Rt} planes.`);
        let At = 0;
        const bt = [],
          Ut = [];
        for (let Gt = 0; Gt < Rt; Gt++) {
          const pt = Lt[Gt],
            Rt = pt.sampleBytes,
            et = pt.widthDivisor,
            kt = pt.heightDivisor,
            mt = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (mt.sourceTop = Math.ceil(Math.trunc(tt.y || 0) / kt), mt.sourceHeight = Math.ceil(Math.trunc(tt.height || 0) / kt), mt.sourceLeftBytes = Math.floor(Math.trunc(tt.x || 0) / et) * Rt, mt.sourceWidthBytes = Math.floor(Math.trunc(tt.width || 0) / et) * Rt, void 0 !== ht) {
            const tt = ht[Gt];
            if (tt.stride < mt.sourceWidthBytes) throw new TypeError(`Stride for plane ${Gt} is too small.`);
            mt.destinationOffset = tt.offset, mt.destinationStride = tt.stride
          } else mt.destinationOffset = At, mt.destinationStride = mt.sourceWidthBytes;
          const Tt = mt.destinationStride * mt.sourceHeight + mt.destinationOffset;
          if (Tt > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          Ut.push(Tt), At = Math.max(At, Tt);
          for (let tt = 0; tt < Gt; tt++) {
            const pt = bt[tt];
            if (!(Ut[Gt] <= pt.destinationOffset || Ut[tt] <= mt.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          bt.push(mt)
        }
        return {
          allocationSize: At,
          computedLayouts: bt
        }
      },
      Xt = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class st {
      constructor() {
        this._referenceCount = 0
      }
    }
    class dt {
      get microsecondTimestamp() {
        return Math.trunc(Lt.u * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Lt.u * this.duration)
      }
      constructor(tt) {
        if (this._closed = !1, Ft(tt)) {
          if (null === tt.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = tt, this.format = tt.format, this.sampleRate = tt.sampleRate, this.numberOfFrames = tt.numberOfFrames, this.numberOfChannels = tt.numberOfChannels, this.timestamp = tt.timestamp / 1e6, this.duration = tt.numberOfFrames / tt.sampleRate
        } else if (tt instanceof st) {
          if (this._data = tt, tt._referenceCount++, this.format = tt.getFormat(), !Xt.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = tt.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = tt.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = tt.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = tt.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!tt || "object" !== typeof tt) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!Xt.has(tt.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(tt.sampleRate) || tt.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(tt.numberOfChannels) || 0 === tt.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(tt?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const pt = tt.data.byteLength / (Wt(tt.format) * tt.numberOfChannels);
          if (!Number.isInteger(pt)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let ht;
          if (this.format = tt.format, this.sampleRate = tt.sampleRate, this.numberOfFrames = pt, this.numberOfChannels = tt.numberOfChannels, this.timestamp = tt.timestamp, this.duration = pt / tt.sampleRate, tt.data instanceof ArrayBuffer) ht = new Uint8Array(tt.data);
          else {
            if (!ArrayBuffer.isView(tt.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            ht = new Uint8Array(tt.data.buffer, tt.data.byteOffset, tt.data.byteLength)
          }
          const Lt = this.numberOfFrames * this.numberOfChannels * Wt(this.format);
          if (ht.byteLength < Lt) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = ht
        }
        et?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(tt) {
        if (!tt || "object" !== typeof tt) throw new TypeError("options must be an object.");
        if (!Number.isInteger(tt.planeIndex) || tt.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== tt.format && !Xt.has(tt.format)) throw new TypeError("Invalid format.");
        if (void 0 !== tt.frameOffset && (!Number.isInteger(tt.frameOffset) || tt.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== tt.frameCount && (!Number.isInteger(tt.frameCount) || tt.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const pt = tt.format ?? this.format,
          ht = tt.frameOffset ?? 0;
        if (ht >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const Lt = void 0 !== tt.frameCount ? tt.frameCount : this.numberOfFrames - ht;
        if (Lt > this.numberOfFrames - ht) throw new RangeError("frameCount out of range");
        const Rt = Wt(pt),
          At = ut(pt);
        if (At && tt.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!At && 0 !== tt.planeIndex) throw new RangeError("planeIndex out of range");
        return (At ? Lt : Lt * this.numberOfChannels) * Rt
      }
      copyTo(tt, pt) {
        if (!(0, Lt.xb)(tt)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!pt || "object" !== typeof pt) throw new TypeError("options must be an object.");
        if (!Number.isInteger(pt.planeIndex) || pt.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== pt.format && !Xt.has(pt.format)) throw new TypeError("Invalid format.");
        if (void 0 !== pt.frameOffset && (!Number.isInteger(pt.frameOffset) || pt.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== pt.frameCount && (!Number.isInteger(pt.frameCount) || pt.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: ht,
          frameCount: Rt,
          frameOffset: At
        } = pt;
        let {
          planeIndex: bt
        } = pt, Ut = this.format;
        const Gt = ht ?? this.format;
        if (!Gt) throw new Error("Destination format not determined");
        const et = this.numberOfFrames,
          kt = this.numberOfChannels,
          mt = At ?? 0;
        if (mt >= et) throw new RangeError("frameOffset out of range");
        const Tt = void 0 !== Rt ? Rt : et - mt;
        if (Tt > et - mt) throw new RangeError("frameCount out of range");
        const Ot = Wt(Gt),
          rt = ut(Gt);
        if (rt && bt >= kt) throw new RangeError("planeIndex out of range");
        if (!rt && 0 !== bt) throw new RangeError("planeIndex out of range");
        const ft = (rt ? Tt : Tt * kt) * Ot;
        if (tt.byteLength < ft) throw new RangeError("Destination buffer is too small");
        const Kt = (0, Lt.sd)(tt),
          it = gt(Gt);
        if (Ft(this._data)) {
          if ((0, Lt.$b)() && kt > 2 && Gt !== Ut) return void vt(this._data, Kt, Ut, Gt, kt, bt, mt, Tt);
          try {
            return void this._data.copyTo(tt, {
              planeIndex: bt,
              frameOffset: mt,
              frameCount: Tt,
              format: Gt
            })
          } catch (Bt) {
            if ("f32-planar" === Gt) throw Bt;
            Ut = "f32-planar"
          }
        }
        const qt = Pt(Ut),
          ot = Wt(Ut),
          It = ut(Ut);
        let Qt;
        if (this._data instanceof st) {
          const tt = tt => {
            const pt = this._data.getDataPlane(tt);
            if (!(pt instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const ht = et * ot * (It ? 1 : kt);
            if (pt.byteLength !== ht) throw new TypeError(`Data plane ${tt} has invalid size. Expected exactly ${ht} bytes, got ${pt.byteLength} bytes.`);
            return pt
          };
          if (It)
            if (rt) Qt = tt(bt), bt = 0;
            else {
              Qt = new Uint8Array(et * ot * kt);
              for (let pt = 0; pt < kt; pt++) {
                const ht = tt(pt);
                Qt.set(ht, pt * et * ot)
              }
            }
          else Qt = tt(0)
        } else if (this._data instanceof Uint8Array) Qt = this._data;
        else if ((0, Lt.J)("f32-planar" === Ut), rt) Qt = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: bt
        })), this._data.copyTo(Qt, {
          format: "f32-planar",
          planeIndex: bt
        }), bt = 0;
        else {
          Qt = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * kt);
          for (let tt = 0; tt < kt; tt++) this._data.copyTo(Qt.subarray(tt * et * ot, (tt + 1) * et * ot), {
            format: "f32-planar",
            planeIndex: tt
          })
        }
        const Yt = (0, Lt.sd)(Qt);
        for (let Lt = 0; Lt < Tt; Lt++)
          if (rt) {
            let tt;
            tt = It ? (bt * et + (Lt + mt)) * ot : ((Lt + mt) * kt + bt) * ot;
            it(Kt, Lt * Ot, qt(Yt, tt))
          } else
            for (let tt = 0; tt < kt; tt++) {
              let pt;
              pt = It ? (tt * et + (Lt + mt)) * ot : ((Lt + mt) * kt + tt) * ot;
              it(Kt, (Lt * kt + tt) * Ot, qt(Yt, pt))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof st) {
          const tt = new dt(this._data);
          return tt.setTimestamp(this.timestamp), tt
        }
        if (Ft(this._data)) {
          const tt = new dt(this._data.clone());
          return tt.setTimestamp(this.timestamp), tt
        }
        return new dt({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(tt) || tt < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(pt) || pt < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (tt > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (pt > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (pt < tt) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const ht = pt - tt,
          Lt = Wt(this.format);
        let Rt;
        if (ut(this.format)) {
          const pt = ht * Lt;
          if (Rt = new Uint8Array(pt * this.numberOfChannels), ht > 0)
            for (let Lt = 0; Lt < this.numberOfChannels; Lt++) this.copyTo(Rt.subarray(Lt * pt, (Lt + 1) * pt), {
              planeIndex: Lt,
              format: this.format,
              frameOffset: tt,
              frameCount: ht
            })
        } else Rt = new Uint8Array(ht * this.numberOfChannels * Lt), ht > 0 && this.copyTo(Rt, {
          planeIndex: 0,
          format: this.format,
          frameOffset: tt,
          frameCount: ht
        });
        return new dt({
          data: Rt,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + tt / this.sampleRate
        })
      }
      close() {
        this._closed || (et?.unregister(this), this._data instanceof st ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : Ft(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof st ? this._createAudioDataFromData() : Ft(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (ut(this.format)) {
          const tt = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            pt = new ArrayBuffer(tt * this.numberOfChannels);
          for (let ht = 0; ht < this.numberOfChannels; ht++) this.copyTo(new Uint8Array(pt, ht * tt, tt), {
            planeIndex: ht,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: pt
          })
        } {
          const tt = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(tt, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: tt
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const tt = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          pt = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let ht = 0; ht < this.numberOfChannels; ht++) this.copyTo(pt, {
          planeIndex: ht,
          format: "f32-planar"
        }), tt.copyToChannel(pt, ht);
        return tt
      }
      setTimestamp(tt) {
        if (!Number.isFinite(tt)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = tt
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(tt, pt) {
        if (!(tt instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const ht = tt.numberOfChannels,
          Lt = tt.sampleRate,
          Rt = tt.length,
          At = Math.floor(24e4 / ht);
        let bt = 0,
          Ut = Rt;
        for (; Ut > 0;) {
          const Rt = Math.min(At, Ut),
            Gt = new Float32Array(ht * Rt);
          for (let pt = 0; pt < ht; pt++) tt.copyFromChannel(Gt.subarray(pt * Rt, (pt + 1) * Rt), pt, bt);
          yield new dt({
            format: "f32-planar",
            sampleRate: Lt,
            numberOfFrames: Rt,
            numberOfChannels: ht,
            timestamp: pt + bt / Lt,
            data: Gt
          }), bt += Rt, Ut -= Rt
        }
      }
      static fromAudioBuffer(tt, pt) {
        if (!(tt instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const ht = tt.numberOfChannels,
          Lt = tt.sampleRate,
          Rt = tt.length,
          At = Math.floor(24e4 / ht);
        let bt = 0,
          Ut = Rt;
        const Gt = [];
        for (; Ut > 0;) {
          const Rt = Math.min(At, Ut),
            et = new Float32Array(ht * Rt);
          for (let pt = 0; pt < ht; pt++) tt.copyFromChannel(et.subarray(pt * Rt, (pt + 1) * Rt), pt, bt);
          const kt = new dt({
            format: "f32-planar",
            sampleRate: Lt,
            numberOfFrames: Rt,
            numberOfChannels: ht,
            timestamp: pt + bt / Lt,
            data: et
          });
          Gt.push(kt), bt += Rt, Ut -= Rt
        }
        return Gt
      }
    }
    const Wt = tt => {
        switch (tt) {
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
      ut = tt => {
        switch (tt) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      Pt = tt => {
        switch (tt) {
          case "u8":
          case "u8-planar":
            return (tt, pt) => (tt.getUint8(pt) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (tt, pt) => tt.getInt16(pt, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (tt, pt) => tt.getInt32(pt, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (tt, pt) => tt.getFloat32(pt, !0)
        }
      },
      gt = tt => {
        switch (tt) {
          case "u8":
          case "u8-planar":
            return (tt, pt, ht) => tt.setUint8(pt, (0, Lt.X)(Math.round(128 * ht) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (tt, pt, ht) => tt.setInt16(pt, (0, Lt.X)(Math.round(32768 * ht), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (tt, pt, ht) => tt.setInt32(pt, (0, Lt.X)(Math.round(2147483648 * ht), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (tt, pt, ht) => tt.setFloat32(pt, ht, !0)
        }
      },
      Ft = tt => "undefined" !== typeof AudioData && tt instanceof AudioData,
      nt = tt => {
        switch (tt) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return tt
        }
      },
      vt = (tt, pt, ht, Rt, At, bt, Ut, Gt) => {
        const et = Pt(ht),
          kt = gt(Rt),
          mt = Wt(ht),
          Tt = Wt(Rt),
          Ot = ut(ht);
        if (ut(Rt))
          if (Ot) {
            const Rt = new ArrayBuffer(Gt * mt),
              At = (0, Lt.sd)(Rt);
            tt.copyTo(Rt, {
              planeIndex: bt,
              frameOffset: Ut,
              frameCount: Gt,
              format: ht
            });
            for (let tt = 0; tt < Gt; tt++) {
              kt(pt, tt * Tt, et(At, tt * mt))
            }
          } else {
            const Rt = new ArrayBuffer(Gt * At * mt),
              Ot = (0, Lt.sd)(Rt);
            tt.copyTo(Rt, {
              planeIndex: 0,
              frameOffset: Ut,
              frameCount: Gt,
              format: ht
            });
            for (let tt = 0; tt < Gt; tt++) {
              kt(pt, tt * Tt, et(Ot, (tt * At + bt) * mt))
            }
          }
        else if (Ot) {
          const Rt = new ArrayBuffer(Gt * mt),
            bt = (0, Lt.sd)(Rt);
          for (let Lt = 0; Lt < At; Lt++) {
            tt.copyTo(Rt, {
              planeIndex: Lt,
              frameOffset: Ut,
              frameCount: Gt,
              format: ht
            });
            for (let tt = 0; tt < Gt; tt++) {
              kt(pt, (tt * At + Lt) * Tt, et(bt, tt * mt))
            }
          }
        } else {
          const Rt = new ArrayBuffer(Gt * At * mt),
            bt = (0, Lt.sd)(Rt);
          tt.copyTo(Rt, {
            planeIndex: 0,
            frameOffset: Ut,
            frameCount: Gt,
            format: ht
          });
          for (let tt = 0; tt < Gt; tt++)
            for (let ht = 0; ht < At; ht++) {
              const Lt = tt * At + ht;
              kt(pt, Lt * Tt, et(bt, Lt * mt))
            }
        }
      },
      Zt = (tt, pt) => {
        const ht = tt.allocationSize({
            format: pt,
            planeIndex: 0
          }),
          Lt = new ArrayBuffer(ht);
        return tt.copyTo(Lt, {
          format: pt,
          planeIndex: 0
        }), new dt({
          data: Lt,
          format: pt,
          numberOfChannels: tt.numberOfChannels,
          sampleRate: tt.sampleRate,
          timestamp: tt.timestamp,
          duration: tt.duration
        })
      }
  },
  44447: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => bt,
      g: () => et,
      j: () => At,
      m: () => Gt
    });
    const Lt = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      Rt = /^WEBVTT(.|\n)*?\n{2}/,
      At = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class bt {
      constructor(tt) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = tt
      }
      parse(tt) {
        let pt;
        if (tt = tt.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), Lt.lastIndex = 0, !this.preambleText) {
          if (!Rt.test(tt)) throw new Error("WebVTT preamble incorrect.");
          pt = Lt.exec(tt);
          const ht = tt.slice(0, pt?.index ?? tt.length).trimEnd();
          if (!ht) throw new Error("No WebVTT preamble provided.");
          this.preambleText = ht, pt && (tt = tt.slice(pt.index), Lt.lastIndex = 0)
        }
        for (; pt = Lt.exec(tt);) {
          const ht = tt.slice(0, pt.index),
            Rt = pt[1],
            At = pt.index + pt[0].length,
            bt = tt.indexOf("\n", At) + 1,
            Ut = tt.slice(At, bt).trim();
          let et = tt.indexOf("\n\n", At); - 1 === et && (et = tt.length);
          const kt = Gt(pt[2]),
            mt = Gt(pt[3]) - kt,
            Tt = tt.slice(bt, et).trim();
          tt = tt.slice(et).trimStart(), Lt.lastIndex = 0;
          const Ot = {
              timestamp: kt / 1e3,
              duration: mt / 1e3,
              text: Tt,
              identifier: Rt,
              settings: Ut,
              notes: ht
            },
            rt = {};
          this.preambleEmitted || (rt.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(Ot, rt)
        }
      }
    }
    const Ut = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      Gt = tt => {
        const pt = Ut.exec(tt);
        if (!pt) throw new Error("Expected match.");
        return 36e5 * Number(pt[1] || "0") + 6e4 * Number(pt[2]) + 1e3 * Number(pt[3]) + Number(pt[4])
      },
      et = tt => {
        const pt = Math.floor(tt / 36e5),
          ht = Math.floor(tt % 36e5 / 6e4),
          Lt = Math.floor(tt % 6e4 / 1e3),
          Rt = tt % 1e3;
        return pt.toString().padStart(2, "0") + ":" + ht.toString().padStart(2, "0") + ":" + Lt.toString().padStart(2, "0") + "." + Rt.toString().padStart(3, "0")
      }
  },
  44459: (tt, pt, ht) => {
    var Lt;
    ht.d(pt, {
      b: () => et,
      d: () => kt,
      g: () => Tt,
      j: () => bt
    });
    var Rt = ht(44463),
      At = ht(44394);
    "undefined" !== typeof(Lt || (Lt = ht.t(Rt, 2))) && (Lt || (Lt = ht.t(Rt, 2)));
    class bt extends At.l {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(tt) {
        !1 !== this._monotonicity && (this._monotonicity = tt)
      }
      _dispatchWrite(tt, pt) {
        this.onwrite?.(tt, pt), this._emit("write", {
          start: tt,
          end: pt
        })
      }
      slice(tt) {
        if (!Number.isInteger(tt) || tt < 0) throw new TypeError("offset must be a non-negative integer.");
        return new mt(this, tt)
      }
    }
    const Ut = 65536,
      Gt = 2 ** 32;
    class et extends bt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !tt || "object" !== typeof tt) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== tt.onFinalize && "function" !== typeof tt.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = tt, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(Ut, {
            maxByteLength: Gt
          })
        } catch {
          this._buffer = new ArrayBuffer(Ut), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(Ut);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(tt) {
        let pt = this._buffer.byteLength;
        for (; pt < tt;) pt *= 2;
        if (pt !== this._buffer.byteLength) {
          if (pt > Gt) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(pt);
          else {
            const tt = new ArrayBuffer(pt),
              ht = new Uint8Array(tt);
            ht.set(this._bytes, 0), this._buffer = tt, this._bytes = ht
          }
        }
      }
      _start() {}
      _write(tt, pt) {
        this._ensureSize(pt + tt.byteLength), this._bytes.set(tt, pt), this._maxPos = Math.max(this._maxPos, pt + tt.byteLength), this._dispatchWrite(pt, pt + tt.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(tt, pt) {
        return this._bytes.slice(tt, pt)
      }
    }
    class kt extends bt {
      _start() {}
      _write(tt, pt) {
        this._dispatchWrite(pt, pt + tt.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class mt extends bt {
      constructor(tt, pt) {
        super(), this._baseTarget = tt, this._offset = pt
      }
      _start() {}
      _write(tt, pt) {
        this._baseTarget._write(tt, this._offset + pt), this._dispatchWrite(pt, pt + tt.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(tt) {
        super._setMonotonicity(tt), this._baseTarget._setMonotonicity(tt)
      }
    }
    class Tt {
      constructor(tt, pt) {
        if (this.rootPath = tt, this.getTarget = pt, "string" !== typeof tt) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof pt) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  44438: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt
    });
    const Lt = "Mediabunny v1.61.3"
  },
  44450: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt
    });
    var Lt = ht(44394);
    class Rt {
      constructor(tt, pt) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, tt._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = tt, tt._setMonotonicity(pt), tt._writerAcquired = !0
      }
      start() {
        (0, Lt.J)(!this.started), this.target._start(), this.started = !0
      }
      write(tt) {
        (0, Lt.J)(this.started && !this.finalized), this.maybeTrackWrites(tt), this.target._write(tt, this.pos), this.pos += tt.byteLength
      }
      seek(tt) {
        this.pos = tt
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, Lt.J)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, Lt.J)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(tt) {
        if (!this.trackedWrites) return;
        let pt = this.getPos();
        if (pt < this.trackedStart) {
          if (pt + tt.byteLength <= this.trackedStart) return;
          tt = tt.subarray(this.trackedStart - pt), pt = 0
        }
        const ht = pt + tt.byteLength - this.trackedStart;
        let Lt = this.trackedWrites.byteLength;
        for (; Lt < ht;) Lt *= 2;
        if (Lt !== this.trackedWrites.byteLength) {
          const tt = new Uint8Array(Lt);
          tt.set(this.trackedWrites, 0), this.trackedWrites = tt
        }
        this.trackedWrites.set(tt, pt - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, pt + tt.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const tt = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, tt
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);