/*! For license information please see 2ftl9.237.a88c53c1.chunk.js.LICENSE.txt */
export const id = 237;
export const ids = [237];
export const modules = {
  41236: (tt, jt, bt) => {
    function dt() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function qt(tt) {
      return tt instanceof Uint8Array && (!dt() || !Buffer.isBuffer(tt))
    }

    function Kt(tt) {
      return tt instanceof ArrayBuffer
    }

    function Wt(tt) {
      return !!dt() && Buffer.isBuffer(tt)
    }
    var Dt = bt(41244).b,
      Qt = bt(41253).b,
      Ct = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    jt.c = function(tt) {
      if (!qt(tt) && !Kt(tt) && !Wt(tt)) throw new TypeError(Ct);
      var jt = !1,
        bt = !1;
      qt(tt) ? jt = !0 : Kt(tt) && (bt = !0, tt = new Uint8Array(tt));
      var dt, Dt, Jt, Vt = new Qt(tt),
        pt = Vt.maxCompressedLength();
      if (jt ? (dt = new Uint8Array(pt), Jt = Vt.compressToBuffer(dt)) : bt ? (dt = new ArrayBuffer(pt), Dt = new Uint8Array(dt), Jt = Vt.compressToBuffer(Dt)) : (dt = Buffer.alloc(pt), Jt = Vt.compressToBuffer(dt)), !dt.slice) {
        var It = new Uint8Array(Array.prototype.slice.call(dt, 0, Jt));
        if (jt) return It;
        if (bt) return It.buffer;
        throw new Error("Not implemented")
      }
      return dt.slice(0, Jt)
    }
  },
  41253: (tt, jt) => {
    var bt = new Array(15);

    function dt(tt, jt) {
      return 506832829 * tt >>> jt
    }

    function qt(tt, jt) {
      return tt[jt] + (tt[jt + 1] << 8) + (tt[jt + 2] << 16) + (tt[jt + 3] << 24)
    }

    function Kt(tt, jt, bt) {
      return tt[jt] === tt[bt] && tt[jt + 1] === tt[bt + 1] && tt[jt + 2] === tt[bt + 2] && tt[jt + 3] === tt[bt + 3]
    }

    function Wt(tt, jt, bt, dt, qt) {
      return bt <= 60 ? (dt[qt] = bt - 1 << 2, qt += 1) : bt < 256 ? (dt[qt] = 240, dt[qt + 1] = bt - 1, qt += 2) : (dt[qt] = 244, dt[qt + 1] = bt - 1 & 255, dt[qt + 2] = bt - 1 >>> 8, qt += 3),
        function(tt, jt, bt, dt, qt) {
          var Kt;
          for (Kt = 0; Kt < qt; Kt++) bt[dt + Kt] = tt[jt + Kt]
        }(tt, jt, dt, qt, bt), qt + bt
    }

    function Dt(tt, jt, bt, dt) {
      return dt < 12 && bt < 2048 ? (tt[jt] = 1 + (dt - 4 << 2) + (bt >>> 8 << 5), tt[jt + 1] = 255 & bt, jt + 2) : (tt[jt] = 2 + (dt - 1 << 2), tt[jt + 1] = 255 & bt, tt[jt + 2] = bt >>> 8, jt + 3)
    }

    function Qt(tt, jt, bt, dt) {
      for (; dt >= 68;) jt = Dt(tt, jt, bt, 64), dt -= 64;
      return dt > 64 && (jt = Dt(tt, jt, bt, 60), dt -= 60), Dt(tt, jt, bt, dt)
    }

    function Ct(tt, jt, Dt, Ct, Jt) {
      for (var Vt = 1; 1 << Vt <= Dt && Vt <= 14;) Vt += 1;
      var pt = 32 - (Vt -= 1);
      "undefined" === typeof bt[Vt] && (bt[Vt] = new Uint16Array(1 << Vt));
      var It, Tt = bt[Vt];
      for (It = 0; It < Tt.length; It++) Tt[It] = 0;
      var nt, ot, rt, it, Rt, zt, lt, Bt, Yt, Nt, vt = jt + Dt,
        Ot = jt,
        St = jt,
        Mt = !0;
      if (Dt >= 15)
        for (nt = vt - 15, rt = dt(qt(tt, jt += 1), pt); Mt;) {
          zt = 32, it = jt;
          do {
            if (ot = rt, lt = zt >>> 5, zt += 1, it = (jt = it) + lt, jt > nt) {
              Mt = !1;
              break
            }
            rt = dt(qt(tt, it), pt), Rt = Ot + Tt[ot], Tt[ot] = jt - Ot
          } while (!Kt(tt, jt, Rt));
          if (!Mt) break;
          Jt = Wt(tt, St, jt - St, Ct, Jt);
          do {
            for (Bt = jt, Yt = 4; jt + Yt < vt && tt[jt + Yt] === tt[Rt + Yt];) Yt += 1;
            if (jt += Yt, Jt = Qt(Ct, Jt, Bt - Rt, Yt), St = jt, jt >= nt) {
              Mt = !1;
              break
            }
            Tt[dt(qt(tt, jt - 1), pt)] = jt - 1 - Ot, Rt = Ot + Tt[Nt = dt(qt(tt, jt), pt)], Tt[Nt] = jt - Ot
          } while (Kt(tt, jt, Rt));
          if (!Mt) break;
          rt = dt(qt(tt, jt += 1), pt)
        }
      return St < vt && (Jt = Wt(tt, St, vt - St, Ct, Jt)), Jt
    }

    function Jt(tt) {
      this.array = tt
    }
    Jt.prototype.maxCompressedLength = function() {
      var tt = this.array.length;
      return 32 + tt + Math.floor(tt / 6)
    }, Jt.prototype.compressToBuffer = function(tt) {
      var jt, bt = this.array,
        dt = bt.length,
        qt = 0,
        Kt = 0;
      for (Kt = function(tt, jt, bt) {
          do {
            jt[bt] = 127 & tt, (tt >>>= 7) > 0 && (jt[bt] += 128), bt += 1
          } while (tt > 0);
          return bt
        }(dt, tt, Kt); qt < dt;) Kt = Ct(bt, qt, jt = Math.min(dt - qt, 65536), tt, Kt), qt += jt;
      return Kt
    }, jt.b = Jt
  },
  41244: (tt, jt) => {
    var bt = [0, 255, 65535, 16777215, 4294967295];

    function dt(tt, jt, bt, dt, qt) {
      var Kt;
      for (Kt = 0; Kt < qt; Kt++) bt[dt + Kt] = tt[jt + Kt]
    }

    function qt(tt, jt, bt, dt) {
      var qt;
      for (qt = 0; qt < dt; qt++) tt[jt + qt] = tt[jt - bt + qt]
    }

    function Kt(tt) {
      this.array = tt, this.pos = 0
    }
    Kt.prototype.readUncompressedLength = function() {
      for (var tt, jt, bt = 0, dt = 0; dt < 32 && this.pos < this.array.length;) {
        if (tt = this.array[this.pos], this.pos += 1, (jt = 127 & tt) << dt >>> dt !== jt) return -1;
        if (bt |= jt << dt, tt < 128) return bt;
        dt += 7
      }
      return -1
    }, Kt.prototype.uncompressToBuffer = function(tt) {
      for (var jt, Kt, Wt, Dt, Qt = this.array, Ct = Qt.length, Jt = this.pos, Vt = 0; Jt < Qt.length;)
        if (jt = Qt[Jt], Jt += 1, 0 === (3 & jt)) {
          if ((Kt = 1 + (jt >>> 2)) > 60) {
            if (Jt + 3 >= Ct) return !1;
            Wt = Kt - 60, Kt = 1 + ((Kt = Qt[Jt] + (Qt[Jt + 1] << 8) + (Qt[Jt + 2] << 16) + (Qt[Jt + 3] << 24)) & bt[Wt]), Jt += Wt
          }
          if (Jt + Kt > Ct) return !1;
          dt(Qt, Jt, tt, Vt, Kt), Jt += Kt, Vt += Kt
        } else {
          switch (3 & jt) {
            case 1:
              Kt = 4 + (jt >>> 2 & 7), Dt = Qt[Jt] + (jt >>> 5 << 8), Jt += 1;
              break;
            case 2:
              if (Jt + 1 >= Ct) return !1;
              Kt = 1 + (jt >>> 2), Dt = Qt[Jt] + (Qt[Jt + 1] << 8), Jt += 2;
              break;
            case 3:
              if (Jt + 3 >= Ct) return !1;
              Kt = 1 + (jt >>> 2), Dt = Qt[Jt] + (Qt[Jt + 1] << 8) + (Qt[Jt + 2] << 16) + (Qt[Jt + 3] << 24), Jt += 4
          }
          if (0 === Dt || Dt > Vt) return !1;
          qt(tt, Vt, Dt, Kt), Vt += Kt
        } return !0
    }, jt.b = Kt
  },
  37523: tt => {
    tt.exports = function(tt, jt, bt, dt) {
      var qt = self || window;
      try {
        try {
          var Kt;
          try {
            Kt = new qt.Blob([tt])
          } catch (Ct) {
            (Kt = new(qt.BlobBuilder || qt.WebKitBlobBuilder || qt.MozBlobBuilder || qt.MSBlobBuilder)).append(tt), Kt = Kt.getBlob()
          }
          var Wt = qt.URL || qt.webkitURL,
            Dt = Wt.createObjectURL(Kt),
            Qt = new qt[jt](Dt, bt);
          return Wt.revokeObjectURL(Dt), Qt
        } catch (Ct) {
          return new qt[jt]("data:application/javascript,".concat(encodeURIComponent(tt)), bt)
        }
      } catch (Ct) {
        if (!dt) throw Error("Inline worker is not supported");
        return new qt[jt](dt, bt)
      }
    }
  },
  41381: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt,
      f: () => qt,
      j: () => Ct,
      l: () => It,
      o: () => Wt,
      q: () => Tt
    });
    var dt = bt(41387);
    const qt = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      Kt = [-1, 1, 2, 3, 4, 5, 6, 8],
      Wt = tt => {
        if (!tt || tt.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const jt = new dt.e(tt),
          bt = Dt(jt),
          {
            frequencyIndex: qt,
            sampleRate: Wt
          } = Qt(jt),
          Ct = jt.readBits(4);
        let Jt = null;
        Ct >= 1 && Ct <= 7 && (Jt = Kt[Ct]);
        let Vt = bt,
          pt = !1,
          It = Wt;
        if (5 === bt || 29 === bt) pt = 29 === bt, It = Qt(jt).sampleRate, Vt = Dt(jt), 22 === Vt && jt.skipBits(4);
        else
          for (; jt.getBitsLeft() > 15;) {
            const tt = jt.pos;
            if (695 === jt.readBits(11)) {
              5 === Dt(jt) && jt.readBits(1) && (It = Qt(jt).sampleRate, jt.getBitsLeft() > 11 && 1352 === jt.readBits(11) && (pt = !!jt.readBits(1)));
              break
            }
            jt.pos = tt + 1
          }
        return null !== Jt && Jt > 1 && (pt = !1), {
          objectType: bt,
          coreObjectType: Vt,
          frequencyIndex: qt,
          channelConfiguration: Ct,
          outputSampleRate: It,
          outputNumberOfChannels: pt && 1 === Jt ? 2 : Jt
        }
      },
      Dt = tt => {
        const jt = tt.readBits(5);
        return 31 === jt ? 32 + tt.readBits(6) : jt
      },
      Qt = tt => {
        const jt = tt.readBits(4);
        return 15 === jt ? {
          frequencyIndex: jt,
          sampleRate: tt.readBits(24)
        } : {
          frequencyIndex: jt,
          sampleRate: jt < qt.length ? qt[jt] : null
        }
      },
      Ct = tt => {
        const jt = 5 === tt.objectType || 29 === tt.objectType,
          bt = 29 === tt.objectType,
          qt = jt ? tt.outputSampleRate / 2 : tt.outputSampleRate,
          Wt = bt ? 1 : tt.outputNumberOfChannels,
          Dt = Kt.indexOf(Wt);
        if (-1 === Dt) throw new TypeError(`Unsupported number of channels: ${tt.outputNumberOfChannels}`);
        let Qt = 16;
        tt.objectType >= 32 && (Qt += 6), 15 === pt(qt) && (Qt += 24), jt && (Qt += 9, 15 === pt(tt.outputSampleRate) && (Qt += 24));
        const Ct = Math.ceil(Qt / 8),
          It = new Uint8Array(Ct),
          Tt = new dt.e(It);
        return Jt(Tt, tt.objectType), Vt(Tt, qt), Tt.writeBits(4, Dt), jt && (Vt(Tt, tt.outputSampleRate), Jt(Tt, 2)), Tt.writeBits(3, 0), It
      },
      Jt = (tt, jt) => {
        jt < 32 ? tt.writeBits(5, jt) : (tt.writeBits(5, 31), tt.writeBits(6, jt - 32))
      },
      Vt = (tt, jt) => {
        const bt = pt(jt);
        tt.writeBits(4, bt), 15 === bt && tt.writeBits(24, jt)
      },
      pt = tt => {
        const jt = qt.indexOf(tt);
        return -1 === jt ? 15 : jt
      },
      It = tt => {
        const jt = new Uint8Array(7),
          bt = new dt.e(jt),
          {
            coreObjectType: qt,
            frequencyIndex: Kt,
            channelConfiguration: Wt
          } = tt,
          Dt = qt - 1;
        return bt.writeBits(12, 4095), bt.writeBits(1, 0), bt.writeBits(2, 0), bt.writeBits(1, 1), bt.writeBits(2, Dt), bt.writeBits(4, Kt), bt.writeBits(1, 0), bt.writeBits(3, Wt), bt.writeBits(1, 0), bt.writeBits(1, 0), bt.writeBits(1, 0), bt.writeBits(1, 0), bt.skipBits(13), bt.writeBits(11, 2047), bt.writeBits(2, 0), {
          header: jt,
          bitstream: bt
        }
      },
      Tt = (tt, jt) => {
        tt.pos = 30, tt.writeBits(13, jt)
      }
  },
  41387: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => dt
    });
    class dt {
      constructor(tt) {
        this.bytes = tt, this.pos = 0
      }
      seekToByte(tt) {
        this.pos = 8 * tt
      }
      readBit() {
        const tt = Math.floor(this.pos / 8),
          jt = this.bytes[tt] ?? 0,
          bt = 7 - (7 & this.pos),
          dt = (jt & 1 << bt) >> bt;
        return this.pos++, dt
      }
      readBits(tt) {
        if (1 === tt) return this.readBit();
        let jt = 0;
        for (let bt = 0; bt < tt; bt++) jt <<= 1, jt |= this.readBit();
        return jt
      }
      writeBits(tt, jt) {
        const bt = this.pos + tt;
        for (let dt = this.pos; dt < bt; dt++) {
          const tt = Math.floor(dt / 8);
          let qt = this.bytes[tt];
          const Kt = 7 - (7 & dt);
          qt &= ~(1 << Kt), qt |= (jt & 1 << bt - dt - 1) >> bt - dt - 1 << Kt, this.bytes[tt] = qt
        }
        this.pos = bt
      }
      copyBits(tt, jt) {
        let bt = 0;
        for (; bt < tt - 7; bt += 8) this.writeBits(8, jt.readBits(8));
        const dt = tt - bt;
        dt > 0 && this.writeBits(dt, jt.readBits(dt))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const tt = this.pos / 8,
          jt = this.bytes[tt] ?? 0;
        return this.pos += 8, jt
      }
      skipBits(tt) {
        this.pos += tt
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const tt = new dt(this.bytes);
        return tt.pos = this.pos, tt
      }
    }
  },
  41401: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => tj,
      h: () => Qt,
      i: () => jj,
      l: () => ft,
      p: () => Ct,
      q: () => Xt,
      s: () => Tj,
      v: () => rt,
      y: () => it,
      z: () => wt,
      C: () => lt,
      F: () => xt,
      H: () => kt,
      M: () => gt,
      I: () => Rt,
      P: () => St,
      Q: () => Tt,
      S: () => Ot,
      U: () => Pt,
      W: () => pt,
      X: () => It,
      _: () => At,
      ab: () => Vj,
      bb: () => dj,
      fb: () => Lt,
      ib: () => Et,
      mb: () => yt,
      ob: () => zt,
      qb: () => Gt
    });
    var dt = bt(41393),
      qt = bt(41372),
      Kt = bt(41406);
    const Wt = [48e3, 44100, 32e3],
      Dt = [24e3, 22050, 16e3];
    var Qt, Ct, Jt = bt(41387),
      Vt = bt(41412);
    ! function(tt) {
      tt[tt.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", tt[tt.SLICE_DPA = 2] = "SLICE_DPA", tt[tt.SLICE_DPB = 3] = "SLICE_DPB", tt[tt.SLICE_DPC = 4] = "SLICE_DPC", tt[tt.IDR = 5] = "IDR", tt[tt.SEI = 6] = "SEI", tt[tt.SPS = 7] = "SPS", tt[tt.PPS = 8] = "PPS", tt[tt.AUD = 9] = "AUD", tt[tt.SPS_EXT = 13] = "SPS_EXT"
    }(Qt || (Qt = {})),
    function(tt) {
      tt[tt.RASL_N = 8] = "RASL_N", tt[tt.RASL_R = 9] = "RASL_R", tt[tt.BLA_W_LP = 16] = "BLA_W_LP", tt[tt.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", tt[tt.VPS_NUT = 32] = "VPS_NUT", tt[tt.SPS_NUT = 33] = "SPS_NUT", tt[tt.PPS_NUT = 34] = "PPS_NUT", tt[tt.AUD_NUT = 35] = "AUD_NUT", tt[tt.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", tt[tt.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(Ct || (Ct = {}));
    const pt = function*(tt) {
        let jt = 0,
          bt = -1;
        for (; jt < tt.length - 2;) {
          const dt = tt.indexOf(0, jt);
          if (-1 === dt || dt >= tt.length - 2) break;
          jt = dt;
          let qt = 0;
          jt + 3 < tt.length && 0 === tt[jt + 1] && 0 === tt[jt + 2] && 1 === tt[jt + 3] ? qt = 4 : 0 === tt[jt + 1] && 1 === tt[jt + 2] && (qt = 3), 0 !== qt ? (-1 !== bt && jt > bt && (yield {
            offset: bt,
            length: jt - bt
          }), bt = jt + qt, jt = bt) : jt++
        } - 1 !== bt && bt < tt.length && (yield {
          offset: bt,
          length: tt.length - bt
        })
      },
      It = function*(tt, jt) {
        let bt = 0;
        const dt = new DataView(tt.buffer, tt.byteOffset, tt.byteLength);
        for (; bt + jt <= tt.length;) {
          let tt;
          1 === jt ? tt = dt.getUint8(bt) : 2 === jt ? tt = dt.getUint16(bt, !1) : 3 === jt ? tt = (0, qt.gb)(dt, bt, !1) : ((0, qt.H)(4 === jt), tt = dt.getUint32(bt, !1)), bt += jt, yield {
            offset: bt,
            length: tt
          }, bt += tt
        }
      },
      Tt = tt => 31 & tt,
      nt = tt => {
        const jt = [],
          bt = tt.length;
        for (let dt = 0; dt < bt; dt++) dt + 2 < bt && 0 === tt[dt] && 0 === tt[dt + 1] && 3 === tt[dt + 2] ? (jt.push(0, 0), dt += 2) : jt.push(tt[dt]);
        return new Uint8Array(jt)
      },
      ot = new Uint8Array([0, 0, 0, 1]),
      rt = tt => {
        const jt = tt.reduce(((tt, jt) => tt + ot.byteLength + jt.byteLength), 0),
          bt = new Uint8Array(jt);
        let dt = 0;
        for (const qt of tt) bt.set(ot, dt), dt += ot.byteLength, bt.set(qt, dt), dt += qt.byteLength;
        return bt
      },
      it = (tt, jt) => {
        const bt = tt.reduce(((tt, bt) => tt + jt + bt.byteLength), 0),
          dt = new Uint8Array(bt);
        let Kt = 0;
        for (const Wt of tt) {
          const tt = new DataView(dt.buffer, dt.byteOffset, dt.byteLength);
          switch (jt) {
            case 1:
              tt.setUint8(Kt, Wt.byteLength);
              break;
            case 2:
              tt.setUint16(Kt, Wt.byteLength, !1);
              break;
            case 3:
              (0, qt.Mc)(tt, Kt, Wt.byteLength, !1);
              break;
            case 4:
              tt.setUint32(Kt, Wt.byteLength, !1)
          }
          Kt += jt, dt.set(Wt, Kt), Kt += Wt.byteLength
        }
        return dt
      },
      Rt = tt => {
        try {
          const jt = [],
            bt = [],
            dt = [];
          for (const qt of pt(tt)) {
            const Kt = tt.subarray(qt.offset, qt.offset + qt.length),
              Wt = Tt(Kt[0]);
            Wt === Qt.SPS ? jt.push(Kt) : Wt === Qt.PPS ? bt.push(Kt) : Wt === Qt.SPS_EXT && dt.push(Kt)
          }
          if (0 === jt.length) return null;
          if (0 === bt.length) return null;
          const Kt = jt[0],
            Wt = Yt(Kt);
          (0, qt.H)(null !== Wt);
          const Dt = 100 === Wt.profileIdc || 110 === Wt.profileIdc || 122 === Wt.profileIdc || 144 === Wt.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: Wt.profileIdc,
            profileCompatibility: Wt.constraintFlags,
            avcLevelIndication: Wt.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: jt,
            pictureParameterSets: bt,
            chromaFormat: Dt ? Wt.chromaFormatIdc : null,
            bitDepthLumaMinus8: Dt ? Wt.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: Dt ? Wt.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: Dt ? dt : null
          }
        } catch (jt) {
          return Kt.d._error("Error building AVC Decoder Configuration Record:", jt), null
        }
      },
      zt = tt => {
        const jt = [];
        jt.push(tt.configurationVersion), jt.push(tt.avcProfileIndication), jt.push(tt.profileCompatibility), jt.push(tt.avcLevelIndication), jt.push(252 | 3 & tt.lengthSizeMinusOne), jt.push(224 | 31 & tt.sequenceParameterSets.length);
        for (const bt of tt.sequenceParameterSets) {
          const tt = bt.byteLength;
          jt.push(tt >> 8), jt.push(255 & tt);
          for (let dt = 0; dt < tt; dt++) jt.push(bt[dt])
        }
        jt.push(tt.pictureParameterSets.length);
        for (const bt of tt.pictureParameterSets) {
          const tt = bt.byteLength;
          jt.push(tt >> 8), jt.push(255 & tt);
          for (let dt = 0; dt < tt; dt++) jt.push(bt[dt])
        }
        if ((100 === tt.avcProfileIndication || 110 === tt.avcProfileIndication || 122 === tt.avcProfileIndication || 144 === tt.avcProfileIndication) && null !== tt.chromaFormat) {
          (0, qt.H)(null !== tt.bitDepthLumaMinus8), (0, qt.H)(null !== tt.bitDepthChromaMinus8), (0, qt.H)(null !== tt.sequenceParameterSetExt), jt.push(252 | 3 & tt.chromaFormat), jt.push(248 | 7 & tt.bitDepthLumaMinus8), jt.push(248 | 7 & tt.bitDepthChromaMinus8), jt.push(tt.sequenceParameterSetExt.length);
          for (const bt of tt.sequenceParameterSetExt) {
            const tt = bt.byteLength;
            jt.push(tt >> 8), jt.push(255 & tt);
            for (let dt = 0; dt < tt; dt++) jt.push(bt[dt])
          }
        }
        return new Uint8Array(jt)
      },
      lt = tt => {
        try {
          const jt = (0, qt.Uc)(tt);
          let bt = 0;
          const dt = jt.getUint8(bt++),
            Kt = jt.getUint8(bt++),
            Wt = jt.getUint8(bt++),
            Dt = jt.getUint8(bt++),
            Qt = 3 & jt.getUint8(bt++),
            Ct = 31 & jt.getUint8(bt++),
            Jt = [];
          for (let qt = 0; qt < Ct; qt++) {
            const dt = jt.getUint16(bt, !1);
            bt += 2, Jt.push(tt.subarray(bt, bt + dt)), bt += dt
          }
          const Vt = jt.getUint8(bt++),
            pt = [];
          for (let qt = 0; qt < Vt; qt++) {
            const dt = jt.getUint16(bt, !1);
            bt += 2, pt.push(tt.subarray(bt, bt + dt)), bt += dt
          }
          const It = {
            configurationVersion: dt,
            avcProfileIndication: Kt,
            profileCompatibility: Wt,
            avcLevelIndication: Dt,
            lengthSizeMinusOne: Qt,
            sequenceParameterSets: Jt,
            pictureParameterSets: pt,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === Kt || 110 === Kt || 122 === Kt || 144 === Kt) && bt + 4 <= tt.length) {
            const dt = 3 & jt.getUint8(bt++),
              qt = 7 & jt.getUint8(bt++),
              Kt = 7 & jt.getUint8(bt++),
              Wt = jt.getUint8(bt++);
            It.chromaFormat = dt, It.bitDepthLumaMinus8 = qt, It.bitDepthChromaMinus8 = Kt;
            const Dt = [];
            for (let Qt = 0; Qt < Wt; Qt++) {
              const dt = jt.getUint16(bt, !1);
              bt += 2, Dt.push(tt.subarray(bt, bt + dt)), bt += dt
            }
            It.sequenceParameterSetExt = Dt
          }
          return It
        } catch (jt) {
          return Kt.d._error("Error deserializing AVC Decoder Configuration Record:", jt), null
        }
      },
      Bt = {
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
      Yt = tt => {
        try {
          const jt = nt(tt),
            bt = new Jt.e(jt);
          bt.skipBits(1), bt.skipBits(2);
          if (7 !== bt.readBits(5)) return null;
          const Kt = bt.readAlignedByte(),
            Wt = bt.readAlignedByte(),
            Dt = bt.readAlignedByte();
          (0, qt.pc)(bt);
          let Qt = 1,
            Ct = 0,
            Vt = 0,
            pt = 0;
          if (100 === Kt || 110 === Kt || 122 === Kt || 244 === Kt || 44 === Kt || 83 === Kt || 86 === Kt || 118 === Kt || 128 === Kt) {
            Qt = (0, qt.pc)(bt), 3 === Qt && (pt = bt.readBits(1)), Ct = (0, qt.pc)(bt), Vt = (0, qt.pc)(bt), bt.skipBits(1);
            if (bt.readBits(1))
              for (let tt = 0; tt < (3 !== Qt ? 8 : 12); tt++) {
                if (bt.readBits(1)) {
                  const jt = tt < 6 ? 16 : 64;
                  let dt = 8,
                    Kt = 8;
                  for (let tt = 0; tt < jt; tt++) {
                    if (0 !== Kt) {
                      Kt = (dt + (0, qt.rc)(bt) + 256) % 256
                    }
                    dt = 0 === Kt ? dt : Kt
                  }
                }
              }
          }(0, qt.pc)(bt);
          const It = (0, qt.pc)(bt);
          if (0 === It)(0, qt.pc)(bt);
          else if (1 === It) {
            bt.skipBits(1), (0, qt.rc)(bt), (0, qt.rc)(bt);
            const tt = (0, qt.pc)(bt);
            for (let jt = 0; jt < tt; jt++)(0, qt.rc)(bt)
          }(0, qt.pc)(bt), bt.skipBits(1);
          const Tt = (0, qt.pc)(bt),
            ot = (0, qt.pc)(bt),
            rt = 16 * (Tt + 1),
            it = 16 * (ot + 1);
          let Rt = rt,
            zt = it;
          const lt = bt.readBits(1);
          lt || bt.skipBits(1), bt.skipBits(1);
          if (bt.readBits(1)) {
            const tt = (0, qt.pc)(bt),
              jt = (0, qt.pc)(bt),
              dt = (0, qt.pc)(bt),
              Kt = (0, qt.pc)(bt);
            let Wt, Dt;
            if (0 === (0 === pt ? Qt : 0)) Wt = 1, Dt = 2 - lt;
            else {
              Wt = 3 === Qt ? 1 : 2, Dt = (1 === Qt ? 2 : 1) * (2 - lt)
            }
            Rt -= Wt * (tt + jt), zt -= Dt * (dt + Kt)
          }
          let Yt = 2,
            vt = 2,
            Ot = 2,
            St = 0,
            Mt = {
              num: 1,
              den: 1
            },
            Ht = null,
            ct = null,
            st = null,
            mt = null;
          const et = bt.pos;
          if (bt.readBits(1)) {
            if (bt.readBits(1)) {
              const tt = bt.readBits(8);
              if (255 === tt) Mt = {
                num: bt.readBits(16),
                den: bt.readBits(16)
              };
              else {
                const jt = Bt[tt];
                jt && (Mt = jt)
              }
            }
            bt.readBits(1) && bt.skipBits(1);
            if (bt.readBits(1)) {
              bt.skipBits(3), St = bt.readBits(1);
              bt.readBits(1) && (Yt = bt.readBits(8), vt = bt.readBits(8), Ot = bt.readBits(8))
            }
            bt.readBits(1) && ((0, qt.pc)(bt), (0, qt.pc)(bt));
            bt.readBits(1) && (bt.skipBits(32), bt.skipBits(32), bt.skipBits(1));
            const tt = bt.readBits(1);
            tt && Nt(bt);
            const jt = bt.readBits(1);
            jt && Nt(bt), (tt || jt) && bt.skipBits(1), bt.skipBits(1), st = bt.pos, mt = bt.readBits(1), mt && (bt.skipBits(1), (0, qt.pc)(bt), (0, qt.pc)(bt), (0, qt.pc)(bt), (0, qt.pc)(bt), Ht = (0, qt.pc)(bt), ct = (0, qt.pc)(bt))
          }
          if (null === Ht) {
            (0, qt.H)(null === ct);
            if (44 !== Kt && 86 !== Kt && 100 !== Kt && 110 !== Kt && 122 !== Kt && 244 !== Kt || !(16 & Wt)) {
              const tt = Tt + 1,
                jt = (2 - lt) * (ot + 1),
                bt = dt.g.find((tt => tt.level >= Dt)) ?? (0, qt.Xb)(dt.g),
                Kt = Math.min(Math.floor(bt.maxDpbMbs / (tt * jt)), 16);
              Ht = Kt, ct = Kt
            } else Ht = 0, ct = 0
          }
          return (0, qt.H)(null !== ct), {
            emulationUnpreventedBytes: jt,
            profileIdc: Kt,
            constraintFlags: Wt,
            levelIdc: Dt,
            frameMbsOnlyFlag: lt,
            chromaFormatIdc: Qt,
            bitDepthLumaMinus8: Ct,
            bitDepthChromaMinus8: Vt,
            codedWidth: rt,
            codedHeight: it,
            displayWidth: Rt,
            displayHeight: zt,
            pixelAspectRatio: Mt,
            colourPrimaries: Yt,
            matrixCoefficients: Ot,
            transferCharacteristics: vt,
            fullRangeFlag: St,
            numReorderFrames: Ht,
            maxDecFrameBuffering: ct,
            vuiParametersFlagBitOffset: et,
            bitstreamRestrictionFlagBitOffset: st,
            bitstreamRestrictionFlag: mt
          }
        } catch (jt) {
          return Kt.d._error("Error parsing AVC SPS:", jt), null
        }
      },
      Nt = tt => {
        const jt = (0, qt.pc)(tt);
        tt.skipBits(4), tt.skipBits(4);
        for (let bt = 0; bt <= jt; bt++)(0, qt.pc)(tt), (0, qt.pc)(tt), tt.skipBits(1);
        tt.skipBits(5), tt.skipBits(5), tt.skipBits(5), tt.skipBits(5)
      },
      vt = (tt, jt) => {
        if (jt.description) {
          const bt = 3 & (0, qt.Yc)(jt.description)[21];
          return It(tt, bt + 1)
        }
        return pt(tt)
      },
      Ot = tt => tt >> 1 & 63,
      St = tt => {
        try {
          const jt = [],
            bt = [],
            dt = [],
            Wt = [];
          for (const qt of pt(tt)) {
            const Kt = tt.subarray(qt.offset, qt.offset + qt.length),
              Dt = Ot(Kt[0]);
            Dt === Ct.VPS_NUT ? jt.push(Kt) : Dt === Ct.SPS_NUT ? bt.push(Kt) : Dt === Ct.PPS_NUT ? dt.push(Kt) : Dt !== Ct.PREFIX_SEI_NUT && Dt !== Ct.SUFFIX_SEI_NUT || Wt.push(Kt)
          }
          if (0 === bt.length || 0 === dt.length) return null;
          const Dt = (tt => {
            try {
              const jt = new Jt.e(nt(tt));
              jt.skipBits(16), jt.readBits(4);
              const bt = jt.readBits(3),
                dt = jt.readBits(1),
                {
                  general_profile_space: Kt,
                  general_tier_flag: Wt,
                  general_profile_idc: Dt,
                  general_profile_compatibility_flags: Qt,
                  general_constraint_indicator_flags: Ct,
                  general_level_idc: Vt
                } = Mt(jt, bt);
              (0, qt.pc)(jt);
              const pt = (0, qt.pc)(jt);
              let It = 0;
              3 === pt && (It = jt.readBits(1));
              const Tt = (0, qt.pc)(jt),
                ot = (0, qt.pc)(jt);
              let rt = Tt,
                it = ot;
              if (jt.readBits(1)) {
                const tt = (0, qt.pc)(jt),
                  bt = (0, qt.pc)(jt),
                  dt = (0, qt.pc)(jt),
                  Kt = (0, qt.pc)(jt);
                let Wt = 1,
                  Dt = 1;
                const Qt = 0 === It ? pt : 0;
                1 === Qt ? (Wt = 2, Dt = 2) : 2 === Qt && (Wt = 2, Dt = 1), rt -= (tt + bt) * Wt, it -= (dt + Kt) * Dt
              }
              const Rt = (0, qt.pc)(jt),
                zt = (0, qt.pc)(jt);
              (0, qt.pc)(jt);
              const lt = jt.readBits(1);
              let Bt = 0;
              for (let tt = lt ? 0 : bt; tt <= bt; tt++)(0, qt.pc)(jt), Bt = (0, qt.pc)(jt), (0, qt.pc)(jt);
              (0, qt.pc)(jt), (0, qt.pc)(jt), (0, qt.pc)(jt), (0, qt.pc)(jt), (0, qt.pc)(jt), (0, qt.pc)(jt), jt.readBits(1) && jt.readBits(1) && Ht(jt), jt.skipBits(1), jt.skipBits(1), jt.readBits(1) && (jt.skipBits(4), jt.skipBits(4), (0, qt.pc)(jt), (0, qt.pc)(jt), jt.skipBits(1));
              const Yt = (0, qt.pc)(jt);
              if (ct(jt, Yt), jt.readBits(1)) {
                const tt = (0, qt.pc)(jt);
                for (let bt = 0; bt < tt; bt++)(0, qt.pc)(jt), jt.skipBits(1)
              }
              jt.skipBits(1), jt.skipBits(1);
              let Nt = 2,
                vt = 2,
                Ot = 2,
                St = 0,
                st = 0,
                et = {
                  num: 1,
                  den: 1
                };
              if (jt.readBits(1)) {
                const tt = mt(jt, bt);
                et = tt.pixelAspectRatio, Nt = tt.colourPrimaries, vt = tt.transferCharacteristics, Ot = tt.matrixCoefficients, St = tt.fullRangeFlag, st = tt.minSpatialSegmentationIdc
              }
              return {
                displayWidth: rt,
                displayHeight: it,
                pixelAspectRatio: et,
                colourPrimaries: Nt,
                transferCharacteristics: vt,
                matrixCoefficients: Ot,
                fullRangeFlag: St,
                maxDecFrameBuffering: Bt + 1,
                spsMaxSubLayersMinus1: bt,
                spsTemporalIdNestingFlag: dt,
                generalProfileSpace: Kt,
                generalTierFlag: Wt,
                generalProfileIdc: Dt,
                generalProfileCompatibilityFlags: Qt,
                generalConstraintIndicatorFlags: Ct,
                generalLevelIdc: Vt,
                chromaFormatIdc: pt,
                bitDepthLumaMinus8: Rt,
                bitDepthChromaMinus8: zt,
                minSpatialSegmentationIdc: st
              }
            } catch (jt) {
              return Kt.d._error("Error parsing HEVC SPS:", jt), null
            }
          })(bt[0]);
          if (!Dt) return null;
          let Qt = 0;
          if (dt.length > 0) {
            const tt = dt[0],
              jt = new Jt.e(nt(tt));
            jt.skipBits(16), (0, qt.pc)(jt), (0, qt.pc)(jt), jt.skipBits(1), jt.skipBits(1), jt.skipBits(3), jt.skipBits(1), jt.skipBits(1), (0, qt.pc)(jt), (0, qt.pc)(jt), (0, qt.rc)(jt), jt.skipBits(1), jt.skipBits(1), jt.readBits(1) && (0, qt.pc)(jt), (0, qt.rc)(jt), (0, qt.rc)(jt), jt.skipBits(1), jt.skipBits(1), jt.skipBits(1), jt.skipBits(1);
            const bt = jt.readBits(1),
              Kt = jt.readBits(1);
            Qt = bt || Kt ? bt && !Kt ? 2 : !bt && Kt ? 3 : 0 : 0
          }
          const Vt = [...jt.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Ct.VPS_NUT,
            nalUnits: jt
          }] : [], ...bt.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Ct.SPS_NUT,
            nalUnits: bt
          }] : [], ...dt.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Ct.PPS_NUT,
            nalUnits: dt
          }] : [], ...Wt.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Ot(Wt[0][0]),
            nalUnits: Wt
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: Dt.generalProfileSpace,
            generalTierFlag: Dt.generalTierFlag,
            generalProfileIdc: Dt.generalProfileIdc,
            generalProfileCompatibilityFlags: Dt.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: Dt.generalConstraintIndicatorFlags,
            generalLevelIdc: Dt.generalLevelIdc,
            minSpatialSegmentationIdc: Dt.minSpatialSegmentationIdc,
            parallelismType: Qt,
            chromaFormatIdc: Dt.chromaFormatIdc,
            bitDepthLumaMinus8: Dt.bitDepthLumaMinus8,
            bitDepthChromaMinus8: Dt.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: Dt.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: Dt.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: Vt
          }
        } catch (jt) {
          return Kt.d._error("Error building HEVC Decoder Configuration Record:", jt), null
        }
      },
      Mt = (tt, jt) => {
        const bt = tt.readBits(2),
          dt = tt.readBits(1),
          qt = tt.readBits(5);
        let Kt = 0;
        for (let Jt = 0; Jt < 32; Jt++) Kt = Kt << 1 | tt.readBits(1);
        const Wt = new Uint8Array(6);
        for (let Jt = 0; Jt < 6; Jt++) Wt[Jt] = tt.readBits(8);
        const Dt = tt.readBits(8),
          Qt = [],
          Ct = [];
        for (let Jt = 0; Jt < jt; Jt++) Qt.push(tt.readBits(1)), Ct.push(tt.readBits(1));
        if (jt > 0)
          for (let Jt = jt; Jt < 8; Jt++) tt.skipBits(2);
        for (let Jt = 0; Jt < jt; Jt++) Qt[Jt] && tt.skipBits(88), Ct[Jt] && tt.skipBits(8);
        return {
          general_profile_space: bt,
          general_tier_flag: dt,
          general_profile_idc: qt,
          general_profile_compatibility_flags: Kt,
          general_constraint_indicator_flags: Wt,
          general_level_idc: Dt
        }
      },
      Ht = tt => {
        for (let jt = 0; jt < 4; jt++)
          for (let bt = 0; bt < (3 === jt ? 2 : 6); bt++) {
            if (tt.readBits(1)) {
              const bt = Math.min(64, 1 << 4 + (jt << 1));
              jt > 1 && (0, qt.rc)(tt);
              for (let jt = 0; jt < bt; jt++)(0, qt.rc)(tt)
            } else(0, qt.pc)(tt)
          }
      },
      ct = (tt, jt) => {
        const bt = [];
        for (let dt = 0; dt < jt; dt++) bt[dt] = st(tt, dt, jt, bt)
      },
      st = (tt, jt, bt, dt) => {
        let Kt = 0,
          Wt = 0,
          Dt = 0;
        if (0 !== jt && (Wt = tt.readBits(1)), Wt) {
          if (jt === bt) {
            Dt = jt - ((0, qt.pc)(tt) + 1)
          } else Dt = jt - 1;
          tt.readBits(1), (0, qt.pc)(tt);
          const Wt = dt[Dt] ?? 0;
          for (let jt = 0; jt <= Wt; jt++) {
            tt.readBits(1) || tt.readBits(1)
          }
          Kt = dt[Dt]
        } else {
          const jt = (0, qt.pc)(tt),
            bt = (0, qt.pc)(tt);
          for (let dt = 0; dt < jt; dt++)(0, qt.pc)(tt), tt.readBits(1);
          for (let dt = 0; dt < bt; dt++)(0, qt.pc)(tt), tt.readBits(1);
          Kt = jt + bt
        }
        return Kt
      },
      mt = (tt, jt) => {
        let bt = 2,
          dt = 2,
          Kt = 2,
          Wt = 0,
          Dt = 0,
          Qt = {
            num: 1,
            den: 1
          };
        if (tt.readBits(1)) {
          const jt = tt.readBits(8);
          if (255 === jt) Qt = {
            num: tt.readBits(16),
            den: tt.readBits(16)
          };
          else {
            const tt = Bt[jt];
            tt && (Qt = tt)
          }
        }
        return tt.readBits(1) && tt.readBits(1), tt.readBits(1) && (tt.readBits(3), Wt = tt.readBits(1), tt.readBits(1) && (bt = tt.readBits(8), dt = tt.readBits(8), Kt = tt.readBits(8))), tt.readBits(1) && ((0, qt.pc)(tt), (0, qt.pc)(tt)), tt.readBits(1), tt.readBits(1), tt.readBits(1), tt.readBits(1) && ((0, qt.pc)(tt), (0, qt.pc)(tt), (0, qt.pc)(tt), (0, qt.pc)(tt)), tt.readBits(1) && (tt.readBits(32), tt.readBits(32), tt.readBits(1) && (0, qt.pc)(tt), tt.readBits(1) && et(tt, !0, jt)), tt.readBits(1) && (tt.readBits(1), tt.readBits(1), tt.readBits(1), Dt = (0, qt.pc)(tt), (0, qt.pc)(tt), (0, qt.pc)(tt), (0, qt.pc)(tt), (0, qt.pc)(tt)), {
          pixelAspectRatio: Qt,
          colourPrimaries: bt,
          transferCharacteristics: dt,
          matrixCoefficients: Kt,
          fullRangeFlag: Wt,
          minSpatialSegmentationIdc: Dt
        }
      },
      et = (tt, jt, bt) => {
        let dt = !1,
          Kt = !1,
          Wt = !1;
        jt && (dt = 1 === tt.readBits(1), Kt = 1 === tt.readBits(1), (dt || Kt) && (Wt = 1 === tt.readBits(1), Wt && (tt.readBits(8), tt.readBits(5), tt.readBits(1), tt.readBits(5)), tt.readBits(4), tt.readBits(4), Wt && tt.readBits(4), tt.readBits(5), tt.readBits(5), tt.readBits(5)));
        for (let Dt = 0; Dt <= bt; Dt++) {
          let jt = !0;
          1 === tt.readBits(1) || (jt = 1 === tt.readBits(1));
          let bt = !1;
          jt ? (0, qt.pc)(tt) : bt = 1 === tt.readBits(1);
          let Dt = 1;
          if (!bt) {
            Dt = (0, qt.pc)(tt) + 1
          }
          dt && Ut(tt, Dt, Wt), Kt && Ut(tt, Dt, Wt)
        }
      },
      Ut = (tt, jt, bt) => {
        for (let dt = 0; dt < jt; dt++)(0, qt.pc)(tt), (0, qt.pc)(tt), bt && ((0, qt.pc)(tt), (0, qt.pc)(tt)), tt.readBits(1)
      },
      Gt = tt => {
        const jt = [];
        jt.push(tt.configurationVersion), jt.push((3 & tt.generalProfileSpace) << 6 | (1 & tt.generalTierFlag) << 5 | 31 & tt.generalProfileIdc), jt.push(tt.generalProfileCompatibilityFlags >>> 24 & 255), jt.push(tt.generalProfileCompatibilityFlags >>> 16 & 255), jt.push(tt.generalProfileCompatibilityFlags >>> 8 & 255), jt.push(255 & tt.generalProfileCompatibilityFlags), jt.push(...tt.generalConstraintIndicatorFlags), jt.push(255 & tt.generalLevelIdc), jt.push(240 | tt.minSpatialSegmentationIdc >> 8 & 15), jt.push(255 & tt.minSpatialSegmentationIdc), jt.push(252 | 3 & tt.parallelismType), jt.push(252 | 3 & tt.chromaFormatIdc), jt.push(248 | 7 & tt.bitDepthLumaMinus8), jt.push(248 | 7 & tt.bitDepthChromaMinus8), jt.push(tt.avgFrameRate >> 8 & 255), jt.push(255 & tt.avgFrameRate), jt.push((3 & tt.constantFrameRate) << 6 | (7 & tt.numTemporalLayers) << 3 | (1 & tt.temporalIdNested) << 2 | 3 & tt.lengthSizeMinusOne), jt.push(255 & tt.arrays.length);
        for (const bt of tt.arrays) {
          jt.push((1 & bt.arrayCompleteness) << 7 | 63 & bt.nalUnitType), jt.push(bt.nalUnits.length >> 8 & 255), jt.push(255 & bt.nalUnits.length);
          for (const tt of bt.nalUnits) {
            jt.push(tt.length >> 8 & 255), jt.push(255 & tt.length);
            for (let bt = 0; bt < tt.length; bt++) jt.push(tt[bt])
          }
        }
        return new Uint8Array(jt)
      },
      xt = tt => {
        try {
          const jt = (0, qt.Uc)(tt);
          let bt = 0;
          const dt = jt.getUint8(bt++),
            Kt = jt.getUint8(bt++),
            Wt = Kt >> 6 & 3,
            Dt = Kt >> 5 & 1,
            Qt = 31 & Kt,
            Ct = jt.getUint32(bt, !1);
          bt += 4;
          const Jt = tt.subarray(bt, bt + 6);
          bt += 6;
          const Vt = jt.getUint8(bt++),
            pt = (15 & jt.getUint8(bt++)) << 8 | jt.getUint8(bt++),
            It = 3 & jt.getUint8(bt++),
            Tt = 3 & jt.getUint8(bt++),
            nt = 7 & jt.getUint8(bt++),
            ot = 7 & jt.getUint8(bt++),
            rt = jt.getUint16(bt, !1);
          bt += 2;
          const it = jt.getUint8(bt++),
            Rt = it >> 6 & 3,
            zt = it >> 3 & 7,
            lt = it >> 2 & 1,
            Bt = 3 & it,
            Yt = jt.getUint8(bt++),
            Nt = [];
          for (let qt = 0; qt < Yt; qt++) {
            const dt = jt.getUint8(bt++),
              qt = dt >> 7 & 1,
              Kt = 63 & dt,
              Wt = jt.getUint16(bt, !1);
            bt += 2;
            const Dt = [];
            for (let Qt = 0; Qt < Wt; Qt++) {
              const dt = jt.getUint16(bt, !1);
              bt += 2, Dt.push(tt.subarray(bt, bt + dt)), bt += dt
            }
            Nt.push({
              arrayCompleteness: qt,
              nalUnitType: Kt,
              nalUnits: Dt
            })
          }
          return {
            configurationVersion: dt,
            generalProfileSpace: Wt,
            generalTierFlag: Dt,
            generalProfileIdc: Qt,
            generalProfileCompatibilityFlags: Ct,
            generalConstraintIndicatorFlags: Jt,
            generalLevelIdc: Vt,
            minSpatialSegmentationIdc: pt,
            parallelismType: It,
            chromaFormatIdc: Tt,
            bitDepthLumaMinus8: nt,
            bitDepthChromaMinus8: ot,
            avgFrameRate: rt,
            constantFrameRate: Rt,
            numTemporalLayers: zt,
            temporalIdNested: lt,
            lengthSizeMinusOne: Bt,
            arrays: Nt
          }
        } catch (jt) {
          return Kt.d._error("Error deserializing HEVC Decoder Configuration Record:", jt), null
        }
      };
    var ht;
    ! function(tt) {
      tt[tt.audAllowed = 0] = "audAllowed", tt[tt.beforeFirstVcl = 1] = "beforeFirstVcl", tt[tt.afterFirstVcl = 2] = "afterFirstVcl", tt[tt.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", tt[tt.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(ht || (ht = {}));
    const Zt = {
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
      Pt = tt => {
        const jt = new Jt.e(tt);
        if (2 !== jt.readBits(2)) return null;
        const bt = jt.readBits(1),
          Kt = (jt.readBits(1) << 1) + bt;
        3 === Kt && jt.skipBits(1);
        if (1 === jt.readBits(1)) return null;
        if (0 !== jt.readBits(1)) return null;
        jt.skipBits(2);
        if (4817730 !== jt.readBits(24)) return null;
        let Wt = 8;
        if (Kt >= 2) {
          Wt = jt.readBits(1) ? 12 : 10
        }
        const Dt = jt.readBits(3);
        let Qt = 0,
          Ct = 0;
        if (7 !== Dt) {
          if (Ct = jt.readBits(1), 1 === Kt || 3 === Kt) {
            const tt = jt.readBits(1),
              bt = jt.readBits(1);
            Qt = tt || bt ? tt && !bt ? 2 : 1 : 3, jt.skipBits(1)
          } else Qt = 1
        } else Qt = 3, Ct = 1;
        const Vt = (jt.readBits(16) + 1) * (jt.readBits(16) + 1);
        let pt = (0, qt.Xb)(dt.s).level;
        for (const qt of dt.s)
          if (Vt <= qt.maxPictureSize) {
            pt = qt.level;
            break
          } const It = Zt[Dt];
        return {
          profile: Kt,
          level: pt,
          bitDepth: Wt,
          chromaSubsampling: Qt,
          videoFullRangeFlag: Ct,
          colourPrimaries: It?.colourPrimaries ?? 2,
          transferCharacteristics: It?.transferCharacteristics ?? 2,
          matrixCoefficients: It?.matrixCoefficients ?? 2
        }
      },
      ut = function*(tt) {
        const jt = new Jt.e(tt),
          bt = () => {
            let tt = 0;
            for (let bt = 0; bt < 8; bt++) {
              const dt = jt.readAlignedByte();
              if (tt += (127 & dt) * 2 ** (7 * bt), !(128 & dt)) break;
              if (7 === bt && 128 & dt) return null
            }
            return tt > 2 ** 32 - 1 ? null : tt
          };
        for (; jt.getBitsLeft() >= 8;) {
          jt.skipBits(1);
          const dt = jt.readBits(4),
            Kt = jt.readBits(1),
            Wt = jt.readBits(1);
          let Dt;
          if (jt.skipBits(1), Kt && jt.skipBits(8), Wt) {
            const tt = bt();
            if (null === tt) return;
            Dt = tt
          } else Dt = Math.floor(jt.getBitsLeft() / 8);
          (0, qt.H)(jt.pos % 8 === 0), yield {
            type: dt,
            data: tt.subarray(jt.pos / 8, jt.pos / 8 + Dt)
          }, jt.skipBits(8 * Dt)
        }
      },
      gt = tt => {
        for (const {
            type: jt,
            data: bt
          }
          of ut(tt)) {
          if (1 !== jt) continue;
          const tt = new Jt.e(bt),
            dt = tt.readBits(3),
            qt = (tt.readBits(1), tt.readBits(1));
          let Kt = 0,
            Wt = 0,
            Dt = 0;
          if (qt) Kt = tt.readBits(5);
          else {
            let jt = 0;
            if (tt.readBits(1)) {
              tt.skipBits(32), tt.skipBits(32);
              if (tt.readBits(1)) {
                let jt = 0;
                for (; jt < 32 && !tt.readBits(1);) jt++;
                jt < 32 && tt.skipBits(jt)
              }
              jt = tt.readBits(1), jt && (Dt = tt.readBits(5), tt.skipBits(32), tt.skipBits(5), tt.skipBits(5))
            }
            const bt = tt.readBits(1),
              dt = tt.readBits(5);
            for (let qt = 0; qt <= dt; qt++) {
              tt.skipBits(12);
              const dt = tt.readBits(5);
              if (0 === qt && (Kt = dt), dt > 7) {
                const jt = tt.readBits(1);
                0 === qt && (Wt = jt)
              }
              if (jt) {
                if (tt.readBits(1)) {
                  const jt = Dt + 1;
                  tt.skipBits(jt), tt.skipBits(jt), tt.skipBits(1)
                }
              }
              if (bt) {
                tt.readBits(1) && tt.skipBits(4)
              }
            }
          }
          const Qt = tt.readBits(4),
            Ct = tt.readBits(4),
            Vt = Qt + 1;
          tt.skipBits(Vt);
          const pt = Ct + 1;
          tt.skipBits(pt);
          let It = 0;
          if (It = qt ? 0 : tt.readBits(1), It && (tt.skipBits(4), tt.skipBits(3)), tt.skipBits(1), tt.skipBits(1), tt.skipBits(1), !qt) {
            tt.skipBits(1), tt.skipBits(1), tt.skipBits(1), tt.skipBits(1);
            const jt = tt.readBits(1);
            jt && (tt.skipBits(1), tt.skipBits(1));
            let bt = 0;
            if (bt = tt.readBits(1) ? 2 : tt.readBits(1), bt > 0) {
              tt.readBits(1) || tt.skipBits(1)
            }
            jt && tt.skipBits(3)
          }
          tt.skipBits(1), tt.skipBits(1), tt.skipBits(1);
          const Tt = tt.readBits(1);
          let nt = 8;
          if (2 === dt && Tt) {
            nt = tt.readBits(1) ? 12 : 10
          } else dt <= 2 && (nt = Tt ? 10 : 8);
          let ot = 0;
          1 !== dt && (ot = tt.readBits(1));
          let rt = 2,
            it = 2,
            Rt = 2;
          tt.readBits(1) && (rt = tt.readBits(8), it = tt.readBits(8), Rt = tt.readBits(8));
          let zt = 0,
            lt = 1,
            Bt = 1,
            Yt = 0;
          return ot ? zt = tt.readBits(1) : 1 === rt && 13 === it && 0 === Rt ? (zt = 1, lt = 0, Bt = 0) : (zt = tt.readBits(1), 0 === dt ? (lt = 1, Bt = 1) : 1 === dt ? (lt = 0, Bt = 0) : 12 === nt ? (lt = tt.readBits(1), Bt = lt ? tt.readBits(1) : 0) : (lt = 1, Bt = 0), lt && Bt && (Yt = tt.readBits(2))), {
            profile: dt,
            level: Kt,
            tier: Wt,
            bitDepth: nt,
            monochrome: ot,
            chromaSubsamplingX: lt,
            chromaSubsamplingY: Bt,
            chromaSamplePosition: Yt,
            videoFullRangeFlag: zt,
            colourPrimaries: rt,
            transferCharacteristics: it,
            matrixCoefficients: Rt
          }
        }
        return null
      },
      Xt = tt => 2 !== tt.colourPrimaries || 2 !== tt.transferCharacteristics || 2 !== tt.matrixCoefficients,
      Et = tt => {
        const jt = (0, qt.Uc)(tt),
          bt = jt.getUint8(9),
          dt = jt.getUint16(10, !0),
          Kt = jt.getUint32(12, !0),
          Wt = jt.getInt16(16, !0),
          Dt = jt.getUint8(18);
        let Qt = null;
        return Dt && (Qt = tt.subarray(19, 21 + bt)), {
          outputChannelCount: bt,
          preSkip: dt,
          inputSampleRate: Kt,
          outputGain: Wt,
          channelMappingFamily: Dt,
          channelMappingTable: Qt
        }
      },
      Ft = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      yt = tt => {
        const jt = tt[0] >> 3,
          bt = 3 & tt[0];
        let dt;
        return dt = 0 === bt ? 1 : 1 === bt || 2 === bt ? 2 : 63 & tt[1], {
          durationInSamples: Ft[jt] * dt
        }
      },
      Lt = tt => {
        if (tt.length < 7) throw new Error("Setup header is too short.");
        if (5 !== tt[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...tt.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const jt = tt.length,
          bt = new Uint8Array(jt);
        for (let Jt = 0; Jt < jt; Jt++) bt[Jt] = tt[jt - 1 - Jt];
        const dt = new Jt.e(bt);
        let qt = 0;
        for (; dt.getBitsLeft() > 97;)
          if (1 === dt.readBits(1)) {
            qt = dt.pos;
            break
          } if (0 === qt) throw new Error("Invalid Setup header: framing bit not found.");
        let Kt = 0,
          Wt = !1,
          Dt = 0;
        for (; dt.getBitsLeft() >= 97;) {
          const tt = dt.pos,
            jt = dt.readBits(8),
            bt = dt.readBits(16),
            qt = dt.readBits(16);
          if (jt > 63 || 0 !== bt || 0 !== qt) {
            dt.pos = tt;
            break
          }
          if (dt.skipBits(1), Kt++, Kt > 64) break;
          dt.clone().readBits(6) + 1 === Kt && (Wt = !0, Dt = Kt)
        }
        if (!Wt) throw new Error("Invalid Setup header: mode header not found.");
        if (Dt > 63) throw new Error(`Unsupported mode count: ${Dt}.`);
        const Qt = Dt;
        dt.pos = 0, dt.skipBits(qt);
        const Ct = Array(Qt).fill(0);
        for (let Jt = Qt - 1; Jt >= 0; Jt--) dt.skipBits(40), Ct[Jt] = dt.readBits(1);
        return {
          modeBlockflags: Ct
        }
      },
      kt = (tt, jt, bt) => {
        switch (tt) {
          case "avc":
            for (const tt of ((tt, jt) => {
                if (jt.description) {
                  const bt = 3 & (0, qt.Yc)(jt.description)[4];
                  return It(tt, bt + 1)
                }
                return pt(tt)
              })(bt, jt)) {
              const jt = bt[tt.offset],
                dt = Tt(jt);
              if (dt >= Qt.NON_IDR_SLICE && dt <= Qt.SLICE_DPC) return "delta";
              if (dt === Qt.IDR) return "key";
              if (dt === Qt.SEI && !(0, qt.qb)()) {
                const jt = bt.subarray(tt.offset, tt.offset + tt.length),
                  dt = nt(jt);
                let Kt = 1;
                do {
                  let tt = 0;
                  for (;;) {
                    const jt = dt[Kt++];
                    if (void 0 === jt) break;
                    if (tt += jt, jt < 255) break
                  }
                  let jt = 0;
                  for (;;) {
                    const tt = dt[Kt++];
                    if (void 0 === tt) break;
                    if (jt += tt, tt < 255) break
                  }
                  if (tt === 6) {
                    const tt = new Jt.e(dt);
                    tt.pos = 8 * Kt;
                    const jt = (0, qt.pc)(tt),
                      bt = tt.readBits(1);
                    if (0 === jt && 1 === bt) return "key"
                  }
                  Kt += jt
                } while (Kt < dt.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const tt of vt(bt, jt)) {
              const jt = Ot(bt[tt.offset]);
              if (jt < Ct.BLA_W_LP) return "delta";
              if (jt <= Ct.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & bt[0]) ? "key" : "delta";
          case "vp9": {
            const tt = new Jt.e(bt);
            if (2 !== tt.readBits(2)) return null;
            const jt = tt.readBits(1);
            3 === (tt.readBits(1) << 1) + jt && tt.skipBits(1);
            if (tt.readBits(1)) return null;
            return 0 === tt.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let tt = !1;
            for (const {
                type: jt,
                data: dt
              }
              of ut(bt))
              if (1 === jt) {
                const jt = new Jt.e(dt);
                jt.skipBits(4), tt = !!jt.readBits(1)
              } else if (3 === jt || 6 === jt || 7 === jt) {
              if (tt) return "key";
              const jt = new Jt.e(dt);
              if (jt.readBits(1)) return null;
              return 0 === jt.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, qt.G)(tt), (0, qt.H)(!1)
        }
      };
    var ft;
    ! function(tt) {
      tt[tt.STREAMINFO = 0] = "STREAMINFO", tt[tt.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", tt[tt.PICTURE = 6] = "PICTURE"
    }(ft || (ft = {}));
    const wt = (tt, jt, bt) => {
        const dt = [tt],
          Kt = qt.Qc.encode(Vt.c);
        let Wt = new Uint8Array(4 + Kt.length),
          Dt = new DataView(Wt.buffer);
        Dt.setUint32(0, Kt.length, !0), Wt.set(Kt, 4), dt.push(Wt);
        const Qt = [],
          Ct = (tt, jt) => {
            const bt = `${tt}=${jt}`,
              Kt = qt.Qc.encode(bt);
            Wt = new Uint8Array(4 + Kt.length), Dt = new DataView(Wt.buffer), Dt.setUint32(0, Kt.length, !0), Wt.set(Kt, 4), dt.push(Wt), Qt.push(tt)
          };
        for (const {
            key: Vt,
            value: nt
          }
          of(0, qt.Ub)(jt)) switch (Vt) {
          case "title":
            Ct("TITLE", nt);
            break;
          case "description":
            Ct("DESCRIPTION", nt);
            break;
          case "artist":
            Ct("ARTIST", nt);
            break;
          case "album":
            Ct("ALBUM", nt);
            break;
          case "albumArtist":
            Ct("ALBUMARTIST", nt);
            break;
          case "genre":
            Ct("GENRE", nt);
            break;
          case "date":
            Ct("DATE", nt.toISOString().slice(0, 10));
            break;
          case "comment":
            Ct("COMMENT", nt);
            break;
          case "lyrics":
            Ct("LYRICS", nt);
            break;
          case "trackNumber":
            Ct("TRACKNUMBER", nt.toString());
            break;
          case "tracksTotal":
            Ct("TRACKTOTAL", nt.toString());
            break;
          case "discNumber":
            Ct("DISCNUMBER", nt.toString());
            break;
          case "discsTotal":
            Ct("DISCTOTAL", nt.toString());
            break;
          case "beatsPerMinute":
            Ct("BPM", nt.toString());
            break;
          case "images":
            if (!bt) break;
            for (const tt of nt) {
              const jt = "coverFront" === tt.kind ? 3 : "coverBack" === tt.kind ? 4 : 0,
                bt = new Uint8Array(tt.mimeType.length);
              for (let qt = 0; qt < tt.mimeType.length; qt++) bt[qt] = tt.mimeType.charCodeAt(qt);
              const dt = qt.Qc.encode(tt.description ?? ""),
                Kt = new Uint8Array(8 + bt.length + 4 + dt.length + 16 + 4 + tt.data.length),
                Wt = (0, qt.Uc)(Kt);
              Wt.setUint32(0, jt, !1), Wt.setUint32(4, bt.length, !1), Kt.set(bt, 8), Wt.setUint32(8 + bt.length, dt.length, !1), Kt.set(dt, 12 + bt.length), Wt.setUint32(28 + bt.length + dt.length, tt.data.length, !1), Kt.set(tt.data, 32 + bt.length + dt.length);
              Ct("METADATA_BLOCK_PICTURE", (0, qt.J)(Kt))
            }
            break;
          case "raw":
            break;
          default:
            (0, qt.G)(Vt)
        }
        if (jt.raw)
          for (const qt in jt.raw) {
            const tt = jt.raw[qt] ?? jt.raw[qt.toLowerCase()];
            if ("vendor" !== qt && null != tt && !Qt.includes(qt))
              if ("string" === typeof tt) Ct(qt, tt);
              else if (Array.isArray(tt)) {
              if (tt.every((tt => "string" === typeof tt)))
                for (const jt of tt) Ct(qt, jt)
            }
          }
        const Jt = new Uint8Array(4);
        (0, qt.Uc)(Jt).setUint32(0, Qt.length, !0), dt.splice(2, 0, Jt);
        const pt = dt.reduce(((tt, jt) => tt + jt.length), 0),
          It = new Uint8Array(pt);
        let Tt = 0;
        for (const qt of dt) It.set(qt, Tt), Tt += qt.length;
        return It
      },
      At = tt => {
        if (tt.length < 7) return null;
        if (11 !== tt[0] || 119 !== tt[1]) return null;
        const jt = new Jt.e(tt);
        jt.skipBits(16), jt.skipBits(16);
        const bt = jt.readBits(2);
        if (3 === bt) return null;
        const dt = jt.readBits(6),
          qt = jt.readBits(5);
        if (qt > 8) return null;
        const Kt = jt.readBits(3),
          Wt = jt.readBits(3);
        0 !== (1 & Wt) && 1 !== Wt && jt.skipBits(2), 0 !== (4 & Wt) && jt.skipBits(2), 2 === Wt && jt.skipBits(2);
        return {
          fscod: bt,
          bsid: qt,
          bsmod: Kt,
          acmod: Wt,
          lfeon: jt.readBits(1),
          bitRateCode: Math.floor(dt / 2)
        }
      },
      tj = new Uint8Array([5, 4, 65, 67, 45, 51]),
      jj = new Uint8Array([5, 4, 69, 65, 67, 51]),
      bj = [1, 2, 3, 6],
      dj = tt => {
        if (tt.length < 6) return null;
        if (11 !== tt[0] || 119 !== tt[1]) return null;
        const jt = new Jt.e(tt);
        jt.skipBits(16);
        const bt = jt.readBits(2);
        if (jt.skipBits(3), 0 !== bt && 2 !== bt) return null;
        const dt = jt.readBits(11),
          qt = jt.readBits(2);
        let Kt, Qt = 0;
        3 === qt ? (Qt = jt.readBits(2), Kt = 3) : Kt = jt.readBits(2);
        const Ct = jt.readBits(3),
          Vt = jt.readBits(1),
          pt = jt.readBits(5);
        if (pt < 11 || pt > 16) return null;
        const It = bj[Kt];
        let Tt;
        Tt = qt < 3 ? Wt[qt] / 1e3 : Dt[Qt] / 1e3;
        return {
          dataRate: Math.round((dt + 1) * Tt / (16 * It)),
          substreams: [{
            fscod: qt,
            fscod2: Qt,
            bsid: pt,
            bsmod: 0,
            acmod: Ct,
            lfeon: Vt,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      qj = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      Kj = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      Wj = [16, 16, 20, 20, 0, 24, 24, 0],
      Dj = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      aj = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      Qj = [32e3, 44100, 48e3, 0],
      Cj = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      Jj = [512, 1024, 2048, 4096],
      Vj = tt => {
        const jt = pj(tt),
          bt = (0, qt.Uc)(tt);
        let dt = jt ? 4 * Math.ceil(jt.frameSize / 4) : 0,
          Kt = null;
        for (; dt + 4 <= tt.length && 1683496997 === bt.getUint32(dt);) {
          const jt = Ij(tt.subarray(dt));
          if (!jt) break;
          Kt ??= jt, dt += jt.frameSize
        }
        if (jt) return {
          frameSize: Kt ? dt : jt.frameSize,
          sampleRate: jt.sampleRate,
          numberOfChannels: jt.numberOfChannels,
          sampleCount: jt.sampleCount,
          channelLayout: jt.channelLayout,
          pcmResolution: jt.pcmResolution,
          bitRate: jt.bitRate,
          core: jt,
          hasExtensions: null !== Kt
        };
        if (!Kt?.asset) return null;
        const {
          asset: Wt
        } = Kt;
        return {
          frameSize: dt,
          sampleRate: Wt.sampleRate,
          numberOfChannels: Wt.numberOfChannels,
          sampleCount: Wt.sampleCount,
          channelLayout: Wt.channelLayout,
          pcmResolution: Wt.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      pj = tt => {
        if (tt.length < 18) return null;
        if (127 !== tt[0] || 254 !== tt[1] || 128 !== tt[2] || 1 !== tt[3]) return null;
        const jt = new Jt.e(tt);
        if (jt.skipBits(32), jt.skipBits(1), 31 !== jt.readBits(5)) return null;
        const bt = jt.readBits(1),
          dt = jt.readBits(7) + 1;
        if (dt % 8 !== 0) return null;
        const qt = jt.readBits(14) + 1;
        if (qt < 96) return null;
        const Kt = jt.readBits(6);
        if (Kt >= Dj.length) return null;
        const Wt = qj[jt.readBits(4)];
        if (0 === Wt) return null;
        const Dt = Kj[jt.readBits(5)];
        if (0 !== jt.readBits(1)) return null;
        jt.skipBits(4), jt.skipBits(5);
        const Qt = jt.readBits(2);
        if (3 === Qt) return null;
        jt.skipBits(1), bt && jt.skipBits(16), jt.skipBits(7);
        const Ct = Wj[jt.readBits(3)];
        if (0 === Ct) return null;
        const Vt = 0 !== Qt;
        return {
          frameSize: qt,
          sampleRate: Wt,
          numberOfChannels: Dj[Kt] + (Vt ? 1 : 0),
          sampleCount: 32 * dt,
          channelLayout: aj[Kt] | (Vt ? 8 : 0),
          amode: Kt,
          lfePresent: Vt,
          bitRate: Dt,
          pcmResolution: Ct
        }
      },
      Ij = tt => {
        if (tt.length < 10) return null;
        if (100 !== tt[0] || 88 !== tt[1] || 32 !== tt[2] || 37 !== tt[3]) return null;
        const jt = new Jt.e(tt);
        jt.skipBits(32), jt.skipBits(8);
        const bt = jt.readBits(2),
          dt = jt.readBits(1),
          Kt = 8 + 4 * dt,
          Wt = 16 + 4 * dt;
        jt.skipBits(Kt);
        const Dt = jt.readBits(Wt) + 1,
          Qt = {
            frameSize: Dt,
            asset: null
          };
        if (!jt.readBits(1)) return Qt;
        const Ct = Qj[jt.readBits(2)],
          Vt = 512 * (jt.readBits(3) + 1);
        jt.readBits(1) && jt.skipBits(36);
        const pt = jt.readBits(3) + 1,
          It = jt.readBits(3) + 1,
          Tt = [];
        for (let qt = 0; qt < pt; qt++) Tt.push(jt.readBits(bt + 1));
        for (const Jt of Tt) jt.skipBits(8 * (0, qt.jc)(Jt));
        if (jt.readBits(1)) {
          jt.skipBits(2);
          const tt = jt.readBits(2) + 1 << 2,
            bt = jt.readBits(2) + 1;
          jt.skipBits(bt * tt)
        }
        for (let qt = 0; qt < It; qt++) jt.skipBits(Wt);
        jt.skipBits(9), jt.skipBits(3), jt.readBits(1) && jt.skipBits(4), jt.readBits(1) && jt.skipBits(24), jt.readBits(1) && jt.skipBits(8 * (jt.readBits(10) + 1));
        const nt = jt.readBits(5) + 1,
          ot = Cj[jt.readBits(4)],
          rt = jt.readBits(8) + 1;
        let it = 0;
        if (jt.readBits(1) && (rt > 2 && jt.skipBits(1), rt > 6 && jt.skipBits(1), jt.readBits(1))) {
          const tt = jt.readBits(2) + 1 << 2;
          it = jt.readBits(tt)
        }
        return 0 === Ct || jt.getBitsLeft() < 0 ? Qt : {
          frameSize: Dt,
          asset: {
            sampleRate: ot,
            numberOfChannels: rt,
            sampleCount: Math.round(Vt * ot / Ct),
            channelLayout: it,
            pcmResolution: nt
          }
        }
      },
      Tj = tt => {
        const jt = new Uint8Array(20),
          bt = (0, qt.Uc)(jt);
        bt.setUint32(0, tt.sampleRate), bt.setUint32(4, tt.bitRate), bt.setUint32(8, tt.bitRate), jt[12] = tt.pcmResolution;
        const dt = tt.core && !tt.hasExtensions ? 1 : 0,
          Kt = new Jt.e(jt);
        return Kt.seekToByte(13), Kt.writeBits(2, Math.max(Jj.indexOf(tt.sampleCount), 0)), Kt.writeBits(5, dt), Kt.writeBits(1, tt.core?.lfePresent ? 1 : 0), Kt.writeBits(6, tt.core?.amode ?? 0), Kt.writeBits(14, tt.core ? tt.core.frameSize - 1 : 0), Kt.writeBits(1, 0), Kt.writeBits(3, 0), Kt.writeBits(16, tt.channelLayout), Kt.writeBits(1, 0), Kt.writeBits(1, 0), Kt.writeBits(1, 0), Kt.writeBits(5, 0), jt
      }
  },
  41393: (tt, jt, bt) => {
    bt.d(jt, {
      C: () => Bt,
      D: () => lt,
      F: () => zt,
      I: () => Ht,
      K: () => Mt,
      M: () => St,
      N: () => Ot,
      R: () => ht,
      V: () => Zt,
      W: () => Gt,
      d: () => Qt,
      g: () => Jt,
      h: () => Dt,
      i: () => Nt,
      j: () => Wt,
      l: () => Ct,
      o: () => Kt,
      s: () => pt,
      w: () => Yt,
      y: () => Rt
    });
    var dt = bt(41401),
      qt = bt(41372);
    const Kt = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      Wt = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      Dt = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      Qt = [...Dt, ...Wt],
      Ct = ["webvtt"],
      Jt = [{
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
      Vt = [{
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
      pt = [{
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
      It = [{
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
      Tt = ".01.01.01.01.00",
      nt = ".0.110.01.01.01.0",
      ot = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      rt = ["dtsc", "dtsh", "dtsl", "dtse"],
      it = [{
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
      Rt = (tt, jt, bt, dt, Kt) => {
        if ("avc" === tt) {
          const tt = 100,
            Kt = Math.ceil(jt / 16) * Math.ceil(bt / 16),
            Wt = Jt.find((tt => Kt <= tt.maxMacroblocks && dt <= tt.maxBitrate)) ?? (0, qt.Xb)(Jt),
            Dt = Wt ? Wt.level : 0;
          return `avc1.${tt.toString(16).padStart(2,"0")}${"00"}${Dt.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === tt) {
          const tt = "",
            Kt = 1,
            Wt = "6",
            Dt = jt * bt,
            Qt = Vt.find((tt => Dt <= tt.maxPictureSize && dt <= tt.maxBitrate)) ?? (0, qt.Xb)(Vt),
            Ct = "B0";
          return `hev1.${tt}${Kt}.${Wt}.${Qt.tier}${Qt.level}.${Ct}`
        }
        if ("vp8" === tt) return "vp8";
        if ("vp9" === tt) {
          const tt = jt * bt,
            Kt = "08";
          return `vp09.${"00"}.${(pt.find((jt=>tt<=jt.maxPictureSize&&dt<=jt.maxBitrate))??(0,qt.Xb)(pt)).level.toString().padStart(2,"0")}.${Kt}`
        }
        if ("av1" === tt) {
          const tt = 0,
            Kt = jt * bt,
            Wt = It.find((tt => Kt <= tt.maxPictureSize && dt <= tt.maxBitrate)) ?? (0, qt.Xb)(It),
            Dt = "08";
          return `av01.${tt}.${Wt.level.toString().padStart(2,"0")}${Wt.tier}.${Dt}`
        }
        if ("prores" === tt) {
          const tt = 2073600,
            qt = Math.pow(jt * bt / tt, .95),
            Wt = it.filter((tt => tt.alpha === Kt));
          let Dt = Wt[0].fourCc,
            Qt = 1 / 0;
          for (const {
              fourCc: jt,
              bitrate: bt
            }
            of Wt) {
            const tt = Math.abs(bt * qt - dt);
            tt < Qt && (Qt = tt, Dt = jt)
          }
          return Dt
        }
        throw (0, qt.G)(tt), new TypeError(`Unhandled codec '${String(tt)}'.`)
      },
      zt = tt => {
        const jt = tt.split(".");
        return [1, 1, Number(jt[1]), 2, 1, Number(jt[2]), 3, 1, Number(jt[3]), 4, 1, jt[4] ? Number(jt[4]) : 1]
      },
      lt = tt => {
        const jt = tt.split("."),
          bt = Number(jt[1]),
          dt = jt[2],
          qt = (bt << 5) + Number(dt.slice(0, -1)),
          Kt = "H" === dt.slice(-1) ? 1 : 0,
          Wt = Number(jt[3]);
        return [129, qt, (Kt << 7) + ((8 === Wt ? 0 : 1) << 6) + ((12 === Wt ? 1 : 0) << 5) + ((jt[4] ? Number(jt[4]) : 0) << 4) + ((jt[5] ? Number(jt[5][0]) : 1) << 3) + ((jt[5] ? Number(jt[5][1]) : 1) << 2) + (jt[5] ? Number(jt[5][2]) : 0), 0]
      },
      Bt = tt => {
        const {
          codec: jt,
          codecDescription: bt,
          colorSpace: Kt,
          avcCodecInfo: Wt,
          hevcCodecInfo: Dt,
          vp9CodecInfo: Qt,
          av1CodecInfo: Ct,
          proresFormat: Jt
        } = tt;
        if ("avc" === jt) {
          if ((0, qt.H)(null !== tt.avcType), Wt) {
            const jt = new Uint8Array([Wt.avcProfileIndication, Wt.profileCompatibility, Wt.avcLevelIndication]);
            return `avc${tt.avcType}.${(0,qt.L)(jt)}`
          }
          if (!bt || bt.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${tt.avcType}.${(0,qt.L)(bt.subarray(1,4))}`
        }
        if ("hevc" === jt) {
          let tt, jt, dt, Kt, Wt, Qt;
          if (Dt) tt = Dt.generalProfileSpace, jt = Dt.generalProfileIdc, dt = (0, qt.tc)(Dt.generalProfileCompatibilityFlags), Kt = Dt.generalTierFlag, Wt = Dt.generalLevelIdc, Qt = [...Dt.generalConstraintIndicatorFlags];
          else {
            if (!bt || bt.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const Dt = (0, qt.Uc)(bt),
              Ct = Dt.getUint8(1);
            tt = Ct >> 6 & 3, jt = 31 & Ct, dt = (0, qt.tc)(Dt.getUint32(2)), Kt = Ct >> 5 & 1, Wt = Dt.getUint8(12), Qt = [];
            for (let tt = 0; tt < 6; tt++) Qt.push(Dt.getUint8(6 + tt))
          }
          let Ct = "hev1.";
          for (Ct += ["", "A", "B", "C"][tt] + jt, Ct += ".", Ct += dt.toString(16).toUpperCase(), Ct += ".", Ct += 0 === Kt ? "L" : "H", Ct += Wt; Qt.length > 0 && 0 === Qt[Qt.length - 1];) Qt.pop();
          return Qt.length > 0 && (Ct += ".", Ct += Qt.map((tt => tt.toString(16).toUpperCase())).join(".")), Ct
        }
        if ("vp8" === jt) return "vp8";
        if ("vp9" === jt) {
          if (!Qt) {
            const jt = tt.width * tt.height;
            let bt = (0, qt.Xb)(pt).level;
            for (const tt of pt)
              if (jt <= tt.maxPictureSize) {
                bt = tt.level;
                break
              } return `vp09.00.${bt.toString().padStart(2,"0")}.08`
          }
          let jt = `vp09.${Qt.profile.toString().padStart(2,"0")}.${Qt.level.toString().padStart(2,"0")}.${Qt.bitDepth.toString().padStart(2,"0")}.${Qt.chromaSubsampling.toString().padStart(2,"0")}`;
          return jt += `.${Qt.colourPrimaries.toString().padStart(2,"0")}.${Qt.transferCharacteristics.toString().padStart(2,"0")}.${Qt.matrixCoefficients.toString().padStart(2,"0")}.${Qt.videoFullRangeFlag.toString().padStart(2,"0")}`, jt.endsWith(Tt) && (jt = jt.slice(0, -15)), jt
        }
        if ("av1" === jt) {
          if (!Ct) {
            const jt = tt.width * tt.height;
            let bt = (0, qt.Xb)(pt).level;
            for (const tt of pt)
              if (jt <= tt.maxPictureSize) {
                bt = tt.level;
                break
              } return `av01.0.${bt.toString().padStart(2,"0")}M.08`
          }
          const jt = Ct.profile,
            bt = Ct.level.toString().padStart(2, "0"),
            Wt = Ct.tier ? "H" : "M",
            Dt = Ct.bitDepth.toString().padStart(2, "0"),
            Qt = Ct.monochrome ? "1" : "0",
            Jt = 100 * Ct.chromaSubsamplingX + 10 * Ct.chromaSubsamplingY + 1 * (Ct.chromaSubsamplingX && Ct.chromaSubsamplingY ? Ct.chromaSamplePosition : 0);
          let Vt, It, Tt, ot;
          (0, dt.q)(Ct) ? (Vt = Ct.colourPrimaries, It = Ct.transferCharacteristics, Tt = Ct.matrixCoefficients, ot = Ct.videoFullRangeFlag) : (Vt = Kt?.primaries ? qt.g[Kt.primaries] : 1, It = Kt?.transfer ? qt.s[Kt.transfer] : 1, Tt = Kt?.matrix ? qt.n[Kt.matrix] : 1, ot = Kt?.fullRange ? 1 : 0);
          let rt = `av01.${jt}.${bt}${Wt}.${Dt}`;
          return rt += `.${Qt}.${Jt.toString().padStart(3,"0")}`, rt += `.${Vt.toString().padStart(2,"0")}`, rt += `.${It.toString().padStart(2,"0")}`, rt += `.${Tt.toString().padStart(2,"0")}`, rt += `.${ot}`, rt.endsWith(nt) && (rt = rt.slice(0, -17)), rt
        }
        if ("prores" === jt) return Jt ?? "apch";
        throw null !== jt && (0, qt.G)(jt), new TypeError(`Unhandled codec '${jt}'.`)
      },
      Yt = (tt, jt, bt) => {
        if ("aac" === tt) return jt >= 2 && bt <= 24e3 ? "mp4a.40.29" : bt <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === tt) return "mp3";
        if ("opus" === tt) return "opus";
        if ("vorbis" === tt) return "vorbis";
        if ("flac" === tt) return "flac";
        if ("ac3" === tt) return "ac-3";
        if ("eac3" === tt) return "ec-3";
        if ("dts" === tt) return "dtsc";
        if (Wt.includes(tt)) return tt;
        throw new TypeError(`Unhandled codec '${tt}'.`)
      },
      Nt = 48e3,
      vt = /^pcm-([usf])(\d+)(be)?$/,
      Ot = tt => {
        if ((0, qt.H)(Wt.includes(tt)), "ulaw" === tt) return {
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
        const jt = vt.exec(tt);
        let bt;
        (0, qt.H)(jt), bt = "u" === jt[1] ? "unsigned" : "s" === jt[1] ? "signed" : "float";
        return {
          dataType: bt,
          sampleSize: Number(jt[2]) / 8,
          littleEndian: "be" !== jt[3],
          silentValue: "pcm-u8" === tt ? 128 : 0
        }
      },
      St = tt => tt.startsWith("avc1") || tt.startsWith("avc3") ? "avc" : tt.startsWith("hev1") || tt.startsWith("hvc1") ? "hevc" : "vp8" === tt ? "vp8" : tt.startsWith("vp09") ? "vp9" : tt.startsWith("av01") ? "av1" : ot.includes(tt) ? "prores" : "mp3" === tt || "mp4a.69" === tt || "mp4a.6B" === tt || "mp4a.6b" === tt || "mp4a.40.34" === tt ? "mp3" : tt.startsWith("mp4a.40.") || "mp4a.67" === tt ? "aac" : "opus" === tt || "Opus" === tt ? "opus" : "vorbis" === tt ? "vorbis" : "flac" === tt ? "flac" : "ac-3" === tt || "ac3" === tt ? "ac3" : "ec-3" === tt || "eac3" === tt ? "eac3" : rt.includes(tt) ? "dts" : "ulaw" === tt ? "ulaw" : "alaw" === tt ? "alaw" : vt.test(tt) ? tt : "webvtt" === tt ? "webvtt" : null,
      Mt = tt => "avc" === tt ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === tt ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      Ht = tt => "aac" === tt ? {
        aac: {
          format: "aac"
        }
      } : "opus" === tt ? {
        opus: {
          format: "opus"
        }
      } : {},
      ct = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...ot],
      st = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      mt = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      et = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      Ut = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      Gt = (tt, jt) => {
        if (!tt) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof tt) throw new TypeError("Video chunk metadata must be an object.");
        if (!tt.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof tt.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof tt.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!ct.some((jt => tt.decoderConfig.codec.startsWith(jt)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(tt.decoderConfig.codedWidth) || tt.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(tt.decoderConfig.codedHeight) || tt.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== tt.decoderConfig.displayAspectWidth && (!Number.isInteger(tt.decoderConfig.displayAspectWidth) || tt.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== tt.decoderConfig.displayAspectHeight && (!Number.isInteger(tt.decoderConfig.displayAspectHeight) || tt.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== tt.decoderConfig.displayAspectWidth !== (void 0 !== tt.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== tt.decoderConfig.description && !(0, qt.ob)(tt.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== tt.decoderConfig.colorSpace) {
          const {
            colorSpace: jt
          } = tt.decoderConfig;
          if ("object" !== typeof jt) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const bt = Object.keys(qt.g);
          if (null != jt.primaries && !bt.includes(jt.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${bt.join(", ")}.`);
          const dt = Object.keys(qt.s);
          if (null != jt.transfer && !dt.includes(jt.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${dt.join(", ")}.`);
          const Kt = Object.keys(qt.n);
          if (null != jt.matrix && !Kt.includes(jt.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${Kt.join(", ")}.`);
          if (null != jt.fullRange && "boolean" !== typeof jt.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (tt.decoderConfig.codec.startsWith("avc1") || tt.decoderConfig.codec.startsWith("avc3")) {
          if (!st.test(tt.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (tt.decoderConfig.codec.startsWith("hev1") || tt.decoderConfig.codec.startsWith("hvc1")) {
          if (!mt.test(tt.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (tt.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== tt.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (tt.decoderConfig.codec.startsWith("vp09")) {
          if (!et.test(tt.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (tt.decoderConfig.codec.startsWith("av01")) {
          if (!Ut.test(tt.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (ot.some((jt => tt.decoderConfig.codec.startsWith(jt))) && !ot.some((jt => tt.decoderConfig.codec === jt))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${ot.join(", ")}.`);
        if (null !== jt && St(tt.decoderConfig.codec) !== jt) throw new TypeError(`Video chunk metadata decoder configuration codec string '${tt.decoderConfig.codec}' does not fit to the track codec '${jt}'.`)
      },
      xt = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      ht = (tt, jt) => {
        if (!tt) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof tt) throw new TypeError("Audio chunk metadata must be an object.");
        if (!tt.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof tt.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof tt.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!xt.some((jt => tt.decoderConfig.codec.startsWith(jt)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(tt.decoderConfig.sampleRate) || tt.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(tt.decoderConfig.numberOfChannels) || tt.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== tt.decoderConfig.description && !(0, qt.ob)(tt.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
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
          const jt = 42;
          if (!tt.decoderConfig.description || tt.decoderConfig.description.byteLength < jt) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (tt.decoderConfig.codec.startsWith("ac-3") || tt.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== tt.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (tt.decoderConfig.codec.startsWith("ec-3") || tt.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== tt.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (tt.decoderConfig.codec.startsWith("dts")) {
          if (!rt.includes(tt.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${rt.join(", ")}.`)
        } else if ((tt.decoderConfig.codec.startsWith("pcm") || tt.decoderConfig.codec.startsWith("ulaw") || tt.decoderConfig.codec.startsWith("alaw")) && !Wt.includes(tt.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${Wt.join(", ")}).`);
        if (null !== jt && St(tt.decoderConfig.codec) !== jt) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${tt.decoderConfig.codec}' does not fit to the track codec '${jt}'.`)
      },
      Zt = tt => {
        if (!tt) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof tt) throw new TypeError("Subtitle metadata must be an object.");
        if (!tt.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof tt.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof tt.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  41446: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => pt,
      e: () => Vt,
      i: () => rt,
      l: () => Qt,
      m: () => it,
      q: () => Ct,
      r: () => Wt
    });
    var dt = bt(41393),
      qt = bt(41372),
      Kt = bt(41449);
    new Map, new Map;
    const Wt = tt => {
        if (!tt || "object" !== typeof tt) throw new TypeError("Encoding config must be an object.");
        if (!dt.o.includes(tt.codec)) throw new TypeError(`Invalid video codec '${tt.codec}'. Must be one of: ${dt.o.join(", ")}.`);
        const jt = tt.bitrate;
        if (void 0 === tt.quality && void 0 === jt) throw new TypeError("config.quality must be provided.");
        if (void 0 !== tt.quality && void 0 !== jt) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== tt.quality && !(tt.quality instanceof pt)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== jt && !(jt instanceof pt) && (!Number.isInteger(jt) || jt <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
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
          if (void 0 !== tt.transform.crop && (0, Kt.p)(tt.transform.crop, "config.transform."), void 0 !== tt.transform.process && "function" !== typeof tt.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== tt.transform.frameRate && (!Number.isFinite(tt.transform.frameRate) || tt.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== tt.transform.force && "boolean" !== typeof tt.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== tt.onEncodedPacket && "function" !== typeof tt.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== tt.onEncoderConfig && "function" !== typeof tt.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== tt.onEncodedSample && "function" !== typeof tt.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        Dt(tt.codec, tt)
      },
      Dt = (tt, jt) => {
        if (!jt || "object" !== typeof jt) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== jt.alpha && !["discard", "keep"].includes(jt.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const bt = jt.bitrateMode;
        if (void 0 !== bt && !["constant", "variable"].includes(bt)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== jt.latencyMode && !["quality", "realtime"].includes(jt.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== jt.fullCodecString && "string" !== typeof jt.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== jt.fullCodecString && (0, dt.M)(jt.fullCodecString) !== tt) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${tt}).`);
        if (void 0 !== jt.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(jt.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== jt.scalabilityMode && "string" !== typeof jt.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== jt.contentHint && "string" !== typeof jt.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      Qt = tt => {
        const jt = tt.bitrateMode,
          bt = tt.quality._toVideoRateControl(tt.codec, tt.width, tt.height, jt),
          Kt = (jt, bt, qt) => ({
            codec: tt.fullCodecString ?? (0, dt.y)(tt.codec, tt.width, tt.height, qt, "keep" === tt.alpha),
            width: tt.width,
            height: tt.height,
            displayWidth: tt.squarePixelWidth,
            displayHeight: tt.squarePixelHeight,
            bitrate: jt,
            bitrateMode: bt,
            alpha: tt.alpha ?? "discard",
            framerate: tt.framerate,
            latencyMode: tt.latencyMode,
            hardwareAcceleration: tt.hardwareAcceleration,
            scalabilityMode: tt.scalabilityMode,
            contentHint: tt.contentHint,
            ...(0, dt.K)(tt.codec)
          }),
          Wt = [];
        return null !== bt.quantizer && Wt.push({
          config: Kt(void 0, "quantizer", bt.bitrate),
          quantizer: bt.quantizer
        }), "quantizer" !== bt.bitrateMode && Wt.push({
          config: Kt(bt.bitrate, bt.bitrateMode, bt.bitrate),
          quantizer: null
        }), (0, qt.H)(Wt.length > 0), Wt
      },
      Ct = tt => {
        if (!tt || "object" !== typeof tt) throw new TypeError("Encoding config must be an object.");
        if (!dt.d.includes(tt.codec)) throw new TypeError(`Invalid audio codec '${tt.codec}'. Must be one of: ${dt.d.join(", ")}.`);
        const jt = tt.bitrate;
        if (void 0 === tt.quality && void 0 === jt && !dt.j.includes(tt.codec) && "flac" !== tt.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== tt.quality && void 0 !== jt) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== tt.quality && !(tt.quality instanceof pt)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== jt && !(jt instanceof pt) && (!Number.isInteger(jt) || jt <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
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
        Jt(tt.codec, tt)
      },
      Jt = (tt, jt) => {
        if (!jt || "object" !== typeof jt) throw new TypeError("Encoding options must be an object.");
        const bt = jt.bitrateMode;
        if (void 0 !== bt && !["constant", "variable"].includes(bt)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== jt.fullCodecString && "string" !== typeof jt.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== jt.fullCodecString && (0, dt.M)(jt.fullCodecString) !== tt) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${tt}).`)
      },
      Vt = tt => {
        const jt = tt.bitrateMode;
        return {
          codec: tt.fullCodecString ?? (0, dt.w)(tt.codec, tt.numberOfChannels, tt.sampleRate),
          numberOfChannels: tt.numberOfChannels,
          sampleRate: tt.sampleRate,
          bitrate: tt.quality?._toAudioBitrate(tt.codec),
          bitrateMode: tt.quality?._bitrateMode ?? jt,
          ...(0, dt.I)(tt.codec)
        }
      };
    class pt {
      constructor(tt) {
        if ("number" !== typeof tt && "string" !== typeof tt || (tt = {
            quality: tt
          }), !tt || "object" !== typeof tt) throw new TypeError("options must be an object.");
        if (void 0 !== tt.bitrateMode && !["constant", "variable"].includes(tt.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in tt) {
          if ("string" === typeof tt.quality ? !(tt.quality in It) : "number" !== typeof tt.quality || Number.isNaN(tt.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== tt.preferBitrate && "boolean" !== typeof tt.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in tt || "quantizer" in tt) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof tt.quality ? It[tt.quality] : tt.quality, this._preferBitrate = tt.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== tt.bitrate && (!Number.isInteger(tt.bitrate) || tt.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== tt.quantizer && (!Number.isInteger(tt.quantizer) || tt.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === tt.bitrate && void 0 === tt.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in tt) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = tt.bitrate, this._quantizer = tt.quantizer
        }
        this._bitrateMode = tt.bitrateMode
      }
      _toVideoRateControl(tt, jt, bt, dt) {
        const Kt = Tt[tt];
        let Wt, Dt = null,
          Qt = this._bitrateMode ?? dt ?? "variable";
        if (void 0 !== this._quantizer) {
          if (Kt)
            if (this._quantizer < Kt.min || this._quantizer > Kt.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${tt}'; must be between ${Kt.min} and ${Kt.max}.`)
            } else Dt = this._quantizer, void 0 === this._bitrate && (Qt = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${tt}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && Kt && !this._preferBitrate && ((0, qt.H)(void 0 !== this._quality), Dt = (0, qt.R)(Math.round((0, qt.Yb)(Kt.worst, Kt.best, this._quality)), Kt.min, Kt.max));
        if (void 0 !== this._bitrate) Wt = this._bitrate;
        else {
          let dt = this._quality;
          void 0 === dt && ((0, qt.H)(null !== Dt && Kt), dt = (0, qt.R)((Dt - Kt.worst) / (Kt.best - Kt.worst), 0, 1)), Wt = ot(tt, jt, bt, nt(dt))
        }
        return {
          quantizer: Dt,
          bitrate: Wt,
          bitrateMode: Qt
        }
      }
      _toVideoBitrate(tt, jt, bt) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, qt.H)(void 0 !== this._quality), ot(tt, jt, bt, nt(this._quality)))
      }
      _toAudioBitrate(tt) {
        if (dt.j.includes(tt) || "flac" === tt) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const jt = nt(this._quality),
          bt = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [tt];
        if (!bt) throw new Error(`Unhandled codec: ${tt}`);
        let qt = bt * jt;
        if ("aac" === tt) {
          qt = [96e3, 128e3, 16e4, 192e3].reduce(((tt, jt) => Math.abs(jt - qt) < Math.abs(tt - qt) ? jt : tt))
        } else if ("opus" === tt || "vorbis" === tt) qt = Math.max(6e3, qt);
        else if ("mp3" === tt) {
          qt = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((tt, jt) => Math.abs(jt - qt) < Math.abs(tt - qt) ? jt : tt))
        }
        return 1e3 * Math.round(qt / 1e3)
      }
    }
    const It = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      Tt = {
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
      nt = tt => .3 * Math.exp(2.5538 * tt),
      ot = (tt, jt, bt, dt) => {
        const qt = jt * bt,
          Kt = 3e6,
          Wt = Kt * Math.pow(qt / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [tt] * dt;
        return 1e3 * Math.ceil(Wt / 1e3)
      },
      rt = (tt, jt) => "avc" === tt ? {
        avc: {
          quantizer: jt
        }
      } : "hevc" === tt ? {
        hevc: {
          quantizer: jt
        }
      } : "vp9" === tt ? {
        vp9: {
          quantizer: jt
        }
      } : "av1" === tt ? {
        av1: {
          quantizer: jt
        }
      } : void(0, qt.H)(!1),
      it = (tt, jt) => void 0 !== tt ? tt : void 0 !== jt ? jt instanceof pt ? jt : new pt({
        bitrate: jt
      }) : void 0
  },
  41406: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt
    });
    var dt, qt = bt(41372);
    ! function(tt) {
      tt[tt.Silent = 0] = "Silent", tt[tt.Errors = 1] = "Errors", tt[tt.Warnings = 2] = "Warnings", tt[tt.Info = 3] = "Info"
    }(dt || (dt = {}));
    class Kt {
      constructor() {}
      static get level() {
        return Kt._level
      }
      static set level(tt) {
        if (tt !== dt.Silent && tt !== dt.Errors && tt !== dt.Warnings && tt !== dt.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        Kt._level = tt
      }
      static get _emitter() {
        return Kt._emitterInstance ??= new qt.k
      }
      static on(tt, jt, bt) {
        return Kt._emitter.on(tt, jt, bt)
      }
      static _error() {
        for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
        Kt._emitter._emit("error", jt), Kt._level >= dt.Errors && console.error(...jt)
      }
      static _warn() {
        for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
        Kt._emitter._emit("warn", jt), Kt._level >= dt.Warnings && console.warn(...jt)
      }
      static _info() {
        for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
        Kt._emitter._emit("info", jt), Kt._level >= dt.Info && console.info(...jt)
      }
    }
    Kt._level = dt.Info, Kt._emitterInstance = null
  },
  41457: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Ct,
      f: () => Jt,
      j: () => Qt,
      k: () => Vt,
      o: () => Wt
    });
    bt(41381);
    var dt = bt(41393);
    bt(41372), bt(41419);
    var qt = bt(41439);
    bt(41449), bt(41446);
    bt(41401), bt(41406), "function" === typeof SuppressedError && SuppressedError;
    class Kt {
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
    class Wt extends Kt {
      constructor(tt) {
        if (super(), !dt.o.includes(tt)) throw new TypeError(`Invalid video codec '${tt}'. Must be one of: ${dt.o.join(", ")}.`);
        this._codec = tt
      }
    }
    const Dt = (tt, jt) => {
      if (tt.metadata.hasOnlyKeyPackets && "key" !== jt.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class Qt extends Wt {
      constructor(tt) {
        super(tt)
      }
      add(tt, jt) {
        if (!(tt instanceof qt.b)) throw new TypeError("packet must be an EncodedPacket.");
        if (tt.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== jt && (!jt || "object" !== typeof jt)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), Dt(this._connectedTrack, tt), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, tt, jt)
      }
    }
    class Ct extends Kt {
      constructor(tt) {
        if (super(), !dt.d.includes(tt)) throw new TypeError(`Invalid audio codec '${tt}'. Must be one of: ${dt.d.join(", ")}.`);
        this._codec = tt
      }
    }
    class Jt extends Ct {
      constructor(tt) {
        super(tt)
      }
      add(tt, jt) {
        if (!(tt instanceof qt.b)) throw new TypeError("packet must be an EncodedPacket.");
        if (tt.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== jt && (!jt || "object" !== typeof jt)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, tt, jt)
      }
    }
    class Vt extends Kt {
      constructor(tt) {
        if (super(), !dt.l.includes(tt)) throw new TypeError(`Invalid subtitle codec '${tt}'. Must be one of: ${dt.l.join(", ")}.`);
        this._codec = tt
      }
    }
  },
  41376: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt,
      g: () => Qt,
      k: () => qt,
      l: () => Dt,
      o: () => Wt,
      r: () => Ct
    });
    var dt = bt(41372);
    class qt {
      constructor(tt, jt) {
        if (this.data = tt, this.mimeType = jt, !(tt instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof jt) throw new TypeError("mimeType must be a string.")
      }
    }
    class Kt {
      constructor(tt, jt, bt, dt) {
        if (this.data = tt, this.mimeType = jt, this.name = bt, this.description = dt, !(tt instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== jt && "string" !== typeof jt) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== bt && "string" !== typeof bt) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== dt && "string" !== typeof dt) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const Wt = tt => {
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
          for (const jt of tt.images) {
            if (!jt || "object" !== typeof jt) throw new TypeError("Each image in tags.images must be an object.");
            if (!(jt.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof jt.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(jt.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== tt.comment && "string" !== typeof tt.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== tt.raw) {
          if (!tt.raw || "object" !== typeof tt.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const jt of Object.values(tt.raw))
            if (null !== jt && "string" !== typeof jt && (!Array.isArray(jt) || !jt.every((tt => "string" === typeof tt))) && !(jt instanceof Uint8Array) && !(jt instanceof qt) && !(jt instanceof Kt) && !(0, dt.Hb)(jt)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      Dt = tt => void 0 === tt.title && void 0 === tt.description && void 0 === tt.artist && void 0 === tt.album && void 0 === tt.albumArtist && void 0 === tt.trackNumber && void 0 === tt.tracksTotal && void 0 === tt.discNumber && void 0 === tt.discsTotal && void 0 === tt.genre && void 0 === tt.beatsPerMinute && void 0 === tt.date && void 0 === tt.lyrics && (!tt.images || 0 === tt.images.length) && void 0 === tt.comment && (void 0 === tt.raw || 0 === Object.keys(tt.raw).length),
      Qt = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      Ct = tt => {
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
  41372: (tt, jt, bt) => {
    function dt(tt) {
      if (!tt) throw new Error("Assertion failed.")
    }
    bt.d(jt, {
      $: () => Wj,
      A: () => ft,
      Ab: () => it,
      B: () => Oj,
      Bc: () => It,
      Dc: () => xj,
      Eb: () => Yj,
      F: () => vj,
      G: () => ut,
      H: () => dt,
      Hb: () => gj,
      Hc: () => Et,
      I: () => ht,
      Ic: () => Ft,
      J: () => zj,
      Kb: () => oj,
      L: () => Gt,
      Mb: () => rt,
      Mc: () => Xt,
      N: () => Qt,
      Nc: () => Sj,
      Oc: () => Ot,
      Pb: () => Qj,
      Qc: () => St,
      R: () => yt,
      Rb: () => Nj,
      Tc: () => Pj,
      U: () => hj,
      Ub: () => ij,
      Uc: () => Yt,
      V: () => rj,
      W: () => mt,
      X: () => nt,
      Xb: () => ot,
      Yb: () => Lt,
      Yc: () => Bt,
      ac: () => Ij,
      ad: () => lj,
      bb: () => Ct,
      cc: () => kt,
      d: () => Ut,
      db: () => Pt,
      dc: () => Tt,
      dd: () => Mj,
      eb: () => tj,
      g: () => Ht,
      gb: () => gt,
      gc: () => Wt,
      gd: () => Zj,
      hc: () => Bj,
      i: () => Dj,
      jb: () => jj,
      jc: () => bj,
      jd: () => lt,
      k: () => uj,
      lc: () => Zt,
      m: () => Dt,
      n: () => st,
      nb: () => Rj,
      o: () => Kt,
      ob: () => et,
      pc: () => Rt,
      qb: () => pj,
      r: () => Kj,
      rc: () => zt,
      s: () => ct,
      tb: () => Tj,
      tc: () => xt,
      ub: () => Jj,
      uc: () => Vt,
      vb: () => qj,
      w: () => vt,
      xc: () => At,
      yb: () => Mt,
      yc: () => wt
    });
    const qt = Math.PI / 180,
      Kt = 180 / Math.PI,
      Wt = tt => {
        const jt = (tt % 360 + 360) % 360;
        if (0 === jt || 90 === jt || 180 === jt || 270 === jt) return jt;
        throw new Error(`Invalid rotation ${tt}.`)
      },
      Dt = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      Qt = (tt, jt, bt) => {
        const [dt, qt, , Kt, Wt] = tt, Dt = Math.abs(dt) * jt + Math.abs(Kt) * bt, Qt = Math.abs(qt) * jt + Math.abs(Wt) * bt;
        return Tt(Tt(pt(-jt / 2, -bt / 2), tt), pt(Dt / 2, Qt / 2))
      },
      Ct = tt => {
        const [jt, bt] = tt, dt = Math.atan2(bt, Jt(tt) ? -jt : jt);
        return Wt(wt(dt * Kt, 90))
      },
      Jt = tt => {
        const [jt, bt, , dt, qt] = tt;
        return jt * qt - bt * dt < 0
      },
      Vt = tt => {
        const jt = tt * qt,
          bt = Math.round(Math.cos(jt)),
          dt = Math.round(Math.sin(jt));
        return [bt, dt, 0, -dt, bt, 0, 0, 0, 1]
      },
      pt = (tt, jt) => [1, 0, 0, 0, 1, 0, tt, jt, 1],
      It = (tt, jt) => [tt, 0, 0, 0, jt, 0, 0, 0, 1],
      Tt = (tt, jt) => {
        const bt = new Array(9);
        for (let dt = 0; dt < 3; dt++)
          for (let qt = 0; qt < 3; qt++) bt[3 * dt + qt] = tt[3 * dt] * jt[qt] + tt[3 * dt + 1] * jt[3 + qt] + tt[3 * dt + 2] * jt[6 + qt];
        return bt
      },
      nt = (tt, jt, bt, dt) => ({
        rotation: Wt(tt + (jt ? -bt : bt)),
        flip: jt !== dt
      }),
      ot = tt => tt && tt[tt.length - 1],
      rt = tt => tt >= 0 && tt < 2 ** 32,
      it = tt => tt >= -(2 ** 31) && tt < 2 ** 31,
      Rt = tt => {
        let jt = 0;
        for (; 0 === tt.readBits(1) && jt < 32;) jt++;
        if (jt >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << jt) - 1 + tt.readBits(jt)
      },
      zt = tt => {
        const jt = Rt(tt);
        return 0 === (1 & jt) ? -(jt >> 1) : jt + 1 >> 1
      },
      lt = (tt, jt, bt, dt) => {
        for (let qt = jt; qt < bt; qt++) {
          const jt = Math.floor(qt / 8);
          let Kt = tt[jt];
          const Wt = 7 - (7 & qt);
          Kt &= ~(1 << Wt), Kt |= (dt & 1 << bt - qt - 1) >> bt - qt - 1 << Wt, tt[jt] = Kt
        }
      },
      Bt = tt => tt.constructor === Uint8Array ? tt : ArrayBuffer.isView(tt) ? new Uint8Array(tt.buffer, tt.byteOffset, tt.byteLength) : new Uint8Array(tt),
      Yt = tt => tt.constructor === DataView ? tt : ArrayBuffer.isView(tt) ? new DataView(tt.buffer, tt.byteOffset, tt.byteLength) : new DataView(tt),
      Nt = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const jt = new Uint8Array(3 * tt.length);
          let bt = 0;
          for (let dt = 0; dt < tt.length; dt++) {
            let qt = tt.charCodeAt(dt);
            if (qt < 128) jt[bt++] = qt;
            else if (qt < 2048) jt[bt++] = 192 | qt >> 6, jt[bt++] = 128 | 63 & qt;
            else if (qt < 55296 || qt > 57343) jt[bt++] = 224 | qt >> 12, jt[bt++] = 128 | qt >> 6 & 63, jt[bt++] = 128 | 63 & qt;
            else {
              const Kt = dt + 1 < tt.length ? tt.charCodeAt(dt + 1) : 0;
              qt < 56320 && Kt >= 56320 && Kt <= 57343 ? (qt = 65536 + (qt - 55296 << 10) + (Kt - 56320), dt++, jt[bt++] = 240 | qt >> 18, jt[bt++] = 128 | qt >> 12 & 63, jt[bt++] = 128 | qt >> 6 & 63, jt[bt++] = 128 | 63 & qt) : (jt[bt++] = 239, jt[bt++] = 191, jt[bt++] = 189)
            }
          }
          return jt.slice(0, bt)
        }
      },
      vt = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const jt = tt.trim().toLowerCase();
          if ("utf-8" === jt || "utf8" === jt || "unicode-1-1-utf-8" === jt) this.encoding = "utf-8";
          else if ("utf-16le" === jt || "utf-16" === jt) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== jt) throw new RangeError(`The encoding label provided ('${tt}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(tt) {
          const jt = tt ? Bt(tt) : new Uint8Array(0),
            bt = [];
          if ("utf-8" === this.encoding) {
            let tt = jt.length >= 3 && 239 === jt[0] && 187 === jt[1] && 191 === jt[2] ? 3 : 0;
            for (; tt < jt.length;) {
              const dt = jt[tt];
              if (dt < 128) {
                bt.push(dt), tt++;
                continue
              }
              let qt, Kt;
              if (dt >= 194 && dt < 224) qt = 1, Kt = 31 & dt;
              else if (dt >= 224 && dt < 240) qt = 2, Kt = 15 & dt;
              else {
                if (!(dt >= 240 && dt < 245)) {
                  bt.push(65533), tt++;
                  continue
                }
                qt = 3, Kt = 7 & dt
              }
              let Wt = 224 === dt ? 160 : 240 === dt ? 144 : 128,
                Dt = 237 === dt ? 159 : 244 === dt ? 143 : 191,
                Qt = 1;
              for (; Qt <= qt; Qt++) {
                const bt = tt + Qt < jt.length ? jt[tt + Qt] : 0;
                if (bt < Wt || bt > Dt) break;
                Kt = Kt << 6 | 63 & bt, Wt = 128, Dt = 191
              }
              tt += Qt, Qt <= qt ? bt.push(65533) : Kt >= 65536 ? (Kt -= 65536, bt.push(55296 | Kt >> 10, 56320 | 1023 & Kt)) : bt.push(Kt)
            }
          } else {
            const tt = "utf-16le" === this.encoding,
              dt = tt ? 255 : 254,
              qt = tt ? 254 : 255;
            let Kt = jt.length >= 2 && jt[0] === dt && jt[1] === qt ? 2 : 0;
            for (; Kt + 1 < jt.length;) {
              const dt = tt ? jt[Kt] | jt[Kt + 1] << 8 : jt[Kt] << 8 | jt[Kt + 1];
              if (Kt += 2, dt >= 55296 && dt <= 56319) {
                const qt = Kt + 1 < jt.length ? tt ? jt[Kt] | jt[Kt + 1] << 8 : jt[Kt] << 8 | jt[Kt + 1] : -1;
                qt >= 56320 && qt <= 57343 ? (bt.push(dt, qt), Kt += 2) : bt.push(65533)
              } else dt >= 56320 && dt <= 57343 ? bt.push(65533) : bt.push(dt)
            }
            Kt < jt.length && bt.push(65533)
          }
          let dt = "";
          for (let qt = 0; qt < bt.length; qt += 8192) dt += String.fromCharCode(...bt.slice(qt, qt + 8192));
          return dt
        }
      },
      Ot = new vt,
      St = new Nt,
      Mt = tt => {
        for (let jt = 0; jt < tt.length; jt++) {
          if (tt.charCodeAt(jt) > 255) return !1
        }
        return !0
      },
      Ht = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      ct = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      st = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      mt = tt => !tt || null == tt.primaries && null == tt.transfer && null == tt.matrix && null == tt.fullRange,
      et = tt => tt instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && tt instanceof SharedArrayBuffer || ArrayBuffer.isView(tt);
    class Ut {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let tt;
        const jt = new Promise((jt => {
            let bt = !1;
            tt = () => {
              bt || (jt(), this.pending--, bt = !0)
            }
          })),
          bt = this.currentPromise;
        return this.currentPromise = jt, this.pending++, await bt, tt
      }
    }
    const Gt = tt => [...tt].map((tt => tt.toString(16).padStart(2, "0"))).join(""),
      xt = tt => (tt = (tt = (tt = (tt = (tt = tt >> 1 & 1431655765 | (1431655765 & tt) << 1) >> 2 & 858993459 | (858993459 & tt) << 2) >> 4 & 252645135 | (252645135 & tt) << 4) >> 8 & 16711935 | (16711935 & tt) << 8) >> 16 & 65535 | (65535 & tt) << 16) >>> 0,
      ht = (tt, jt, bt) => {
        let dt = 0,
          qt = tt.length - 1,
          Kt = -1;
        for (; dt <= qt;) {
          const Wt = dt + (qt - dt + 1) / 2 | 0;
          bt(tt[Wt]) <= jt ? (Kt = Wt, dt = Wt + 1) : qt = Wt - 1
        }
        return Kt
      },
      Zt = () => {
        let tt, jt;
        return {
          promise: new Promise(((bt, dt) => {
            tt = bt, jt = dt
          })),
          resolve: tt,
          reject: jt
        }
      },
      Pt = (tt, jt) => {
        for (let bt = tt.length - 1; bt >= 0; bt--)
          if (jt(tt[bt])) return bt;
        return -1
      },
      ut = tt => {
        throw new Error(`Unexpected value: ${tt}`)
      },
      gt = (tt, jt, bt) => {
        const dt = tt.getUint8(jt),
          qt = tt.getUint8(jt + 1),
          Kt = tt.getUint8(jt + 2);
        return bt ? dt | qt << 8 | Kt << 16 : dt << 16 | qt << 8 | Kt
      },
      Xt = (tt, jt, bt, dt) => {
        bt >>>= 0, bt &= 16777215, dt ? (tt.setUint8(jt, 255 & bt), tt.setUint8(jt + 1, bt >>> 8 & 255), tt.setUint8(jt + 2, bt >>> 16 & 255)) : (tt.setUint8(jt, bt >>> 16 & 255), tt.setUint8(jt + 1, bt >>> 8 & 255), tt.setUint8(jt + 2, 255 & bt))
      },
      Et = (tt, jt, bt, dt) => {
        (bt = yt(bt, -8388608, 8388607)) < 0 && (bt = bt + 16777216 & 16777215), Xt(tt, jt, bt, dt)
      },
      Ft = (tt, jt, bt, dt) => {
        dt ? (tt.setUint32(jt + 0, bt, !0), tt.setInt32(jt + 4, Math.floor(bt / 2 ** 32), !0)) : (tt.setInt32(jt + 0, Math.floor(bt / 2 ** 32), !0), tt.setUint32(jt + 4, bt, !0))
      },
      yt = (tt, jt, bt) => Math.max(jt, Math.min(bt, tt)),
      Lt = (tt, jt, bt) => tt + (jt - tt) * bt,
      kt = (tt, jt) => tt - Math.floor(tt / jt) * jt,
      ft = "und",
      wt = (tt, jt) => Math.round(tt / jt) * jt,
      At = (tt, jt) => Math.round(tt * jt) / jt,
      tj = (tt, jt) => Math.floor(tt * jt) / jt,
      jj = tt => {
        let jt = 0;
        for (; tt;) jt++, tt >>= 1;
        return jt
      },
      bj = tt => {
        let jt = 0;
        for (; 0 !== tt;) tt &= tt - 1, jt++;
        return jt
      },
      dj = /^[a-z]{3}$/,
      qj = tt => dj.test(tt),
      Kj = 1e6 * (1 + Number.EPSILON),
      Wj = (tt, jt) => {
        const bt = tt < 0 ? -1 : 1;
        let dt = 0,
          qt = 1,
          Kt = 1,
          Wt = 0,
          Dt = tt = Math.abs(tt);
        for (;;) {
          const tt = Math.floor(Dt),
            Qt = tt * Kt + dt,
            Ct = tt * Wt + qt;
          if (Ct > jt) return {
            num: bt * Kt,
            den: Wt
          };
          if (dt = Kt, qt = Wt, Kt = Qt, Wt = Ct, Dt = 1 / (Dt - tt), !isFinite(Dt)) break
        }
        return {
          num: bt * Kt,
          den: Wt
        }
      };
    class Dj {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(tt) {
        return this.currentPromise = this.currentPromise.then(tt)
      }
    }
    let aj = null;
    const Qj = () => null !== aj ? aj : aj = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let Cj = null;
    const Jj = () => null !== Cj ? Cj : Cj = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let Vj = null;
    const pj = () => null !== Vj ? Vj : Vj = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const Ij = tt => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${tt} is not available in this environment.` : `${tt} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      Tj = tt => tt instanceof DOMException && "QuotaExceededError" === tt.name && /reclaimed/i.test(tt.message),
      nj = (async () => {})().constructor,
      oj = tt => tt instanceof nj || tt instanceof Promise || "function" === typeof tt?.then,
      rj = (tt, jt) => -1 !== tt ? tt : jt,
      ij = function*(tt) {
        for (const jt in tt) {
          const bt = tt[jt];
          void 0 !== bt && (yield {
            key: jt,
            value: bt
          })
        }
      },
      Rj = tt => {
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
      zj = tt => {
        let jt = "";
        for (let bt = 0; bt < tt.length; bt++) jt += String.fromCharCode(tt[bt]);
        return btoa(jt)
      },
      lj = (tt, jt) => {
        if (tt.length !== jt.length) return !1;
        for (let bt = 0; bt < tt.length; bt++)
          if (tt[bt] !== jt[bt]) return !1;
        return !0
      },
      Bj = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      Yj = tt => "number" === typeof tt && !Number.isNaN(tt),
      Nj = (tt, jt) => {
        if (jt.includes("://")) return jt;
        if (tt.includes("://")) {
          const jt = tt.indexOf("?"); - 1 !== jt && (tt = tt.slice(0, jt))
        }
        let bt;
        if (jt.startsWith("/")) {
          const dt = tt.indexOf("://");
          if (-1 === dt) bt = jt;
          else {
            const qt = tt.indexOf("/", dt + 3);
            bt = -1 === qt ? tt + jt : tt.slice(0, qt) + jt
          }
        } else {
          const dt = tt.lastIndexOf("/");
          bt = -1 === dt ? jt : tt.slice(0, dt + 1) + jt
        }
        let dt = "";
        const qt = bt.indexOf("://");
        if (-1 !== qt) {
          const tt = bt.indexOf("/", qt + 3); - 1 !== tt && (dt = bt.slice(0, tt), bt = bt.slice(tt))
        }
        const Kt = bt.split("/"),
          Wt = [];
        for (const Dt of Kt) ".." === Dt ? Wt.pop() : "." !== Dt && Wt.push(Dt);
        return dt + Wt.join("/")
      },
      vj = (tt, jt) => {
        let bt = -1,
          dt = 1 / 0;
        for (let qt = 0; qt < tt.length; qt++) {
          const Kt = jt(tt[qt]);
          Kt < dt && (dt = Kt, bt = qt)
        }
        return bt
      },
      Oj = (tt, jt) => {
        let bt = -1,
          dt = -1 / 0;
        for (let qt = 0; qt < tt.length; qt++) {
          const Kt = jt(tt[qt]);
          Kt > dt && (dt = Kt, bt = qt)
        }
        return bt
      },
      Sj = tt => {
        dt(Number.isInteger(tt.num)), dt(Number.isInteger(tt.den)), dt(0 !== tt.den);
        let jt = Math.abs(tt.num),
          bt = Math.abs(tt.den);
        for (; 0 !== bt;) {
          const tt = jt % bt;
          jt = bt, bt = tt
        }
        const qt = jt || 1;
        return {
          num: tt.num / qt,
          den: tt.den / qt
        }
      },
      Mj = (tt, jt) => {
        if ("object" !== typeof tt || !tt) throw new TypeError(`${jt} must be an object.`);
        if (!Number.isInteger(tt.left) || tt.left < 0) throw new TypeError(`${jt}.left must be a non-negative integer.`);
        if (!Number.isInteger(tt.top) || tt.top < 0) throw new TypeError(`${jt}.top must be a non-negative integer.`);
        if (!Number.isInteger(tt.width) || tt.width < 0) throw new TypeError(`${jt}.width must be a non-negative integer.`);
        if (!Number.isInteger(tt.height) || tt.height < 0) throw new TypeError(`${jt}.height must be a non-negative integer.`)
      };
    let Hj, cj = 1;
    const sj = new Map,
      mj = new Map,
      ej = () => "undefined" === typeof window,
      Uj = () => {
        const tt = new Map,
          jt = new Map;
        self.onmessage = bt => {
          const dt = bt.data;
          switch (dt.type) {
            case "set-timeout": {
              const jt = setTimeout((() => {
                tt.delete(dt.timerId), self.postMessage({
                  type: "fire",
                  timerId: dt.timerId
                })
              }), dt.delay);
              tt.set(dt.timerId, jt)
            }
            break;
            case "set-interval": {
              const tt = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: dt.timerId
                })
              }), dt.delay);
              jt.set(dt.timerId, tt)
            }
            break;
            case "clear-timeout": {
              const jt = tt.get(dt.timerId);
              void 0 !== jt && (clearTimeout(jt), tt.delete(dt.timerId))
            }
            break;
            case "clear-interval": {
              const tt = jt.get(dt.timerId);
              void 0 !== tt && (clearInterval(tt), jt.delete(dt.timerId))
            }
          }
        }
      },
      Gj = () => {
        if (Hj) return Hj;
        const tt = `(${Uj.toString()})();`,
          jt = URL.createObjectURL(new Blob([tt], {
            type: "text/javascript"
          }));
        return Hj = new Worker(jt), URL.revokeObjectURL(jt), Hj.onmessage = tt => {
          const jt = tt.data,
            bt = sj.get(jt.timerId);
          if (bt) return sj.delete(jt.timerId), void bt();
          const dt = mj.get(jt.timerId);
          dt && dt()
        }, Hj
      },
      xj = (tt, jt) => {
        if (ej()) return {
          id: setInterval(tt, jt)
        };
        const bt = cj++;
        return mj.set(bt, (() => {
          tt()
        })), Gj().postMessage({
          type: "set-interval",
          timerId: bt,
          delay: jt
        }), {
          id: bt
        }
      },
      hj = tt => {
        ej() ? clearInterval(tt.id) : (dt("number" === typeof tt.id), mj.delete(tt.id), Gj().postMessage({
          type: "clear-interval",
          timerId: tt.id
        }))
      },
      Zj = tt => new Promise((jt => setTimeout(jt, tt))),
      Pj = tt => Array.isArray(tt) ? tt : [tt];
    class uj {
      constructor() {
        this._listeners = new Map
      }
      on(tt, jt, bt) {
        this._listeners.has(tt) || this._listeners.set(tt, new Set);
        const dt = {
          qJ: jt,
          once: bt?.once ?? !1
        };
        return this._listeners.get(tt).add(dt), () => {
          this._listeners.get(tt)?.delete(dt)
        }
      }
      _emit() {
        for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
        const [dt, qt] = jt, Kt = this._listeners.get(dt);
        if (Kt)
          for (const Dt of Kt) {
            try {
              Dt.qJ(qt)
            } catch (Wt) {
              console.error(Wt)
            }
            Dt.once && Kt.delete(Dt)
          }
      }
    }
    const gj = tt => null !== tt && "object" === typeof tt && Object.getPrototypeOf(tt) === Object.prototype && Object.values(tt).every((tt => "string" === typeof tt))
  },
  41379: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Gb,
      i: () => xb,
      j: () => Ub,
      k: () => mb,
      m: () => Zb
    });
    var dt = bt(41381),
      qt = bt(41393);
    var Kt;
    ! function(tt) {
      tt[tt.FrameCount = 1] = "FrameCount", tt[tt.FileSize = 2] = "FileSize", tt[tt.Toc = 4] = "Toc"
    }(Kt || (Kt = {}));
    var Wt = bt(41406),
      Dt = bt(41372);
    class Qt {
      constructor(tt, jt, bt, dt, qt) {
        this.bytes = tt, this.view = jt, this.offset = bt, this.start = dt, this.end = qt, this.bufferPos = dt - bt
      }
      static tempFromBytes(tt) {
        return new Qt(tt, (0, Dt.Uc)(tt), 0, 0, tt.length)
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
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - tt;
        if (tt < this.start || tt + jt > this.end) throw new RangeError("Slicing outside of original slice.");
        return new Qt(this.bytes, this.view, this.offset, tt, tt + jt)
      }
    }
    const Ct = (tt, jt) => {
        if (tt.filePos < tt.start || tt.filePos + jt > tt.end) throw new RangeError(`Tried reading [${tt.filePos}, ${tt.filePos+jt}), but slice is [${tt.start}, ${tt.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      Jt = (tt, jt) => {
        Ct(tt, jt);
        const bt = tt.bytes.subarray(tt.bufferPos, tt.bufferPos + jt);
        return tt.bufferPos += jt, bt
      };
    var Vt, pt;
    ! function(tt) {
      tt[tt.Unsynchronisation = 128] = "Unsynchronisation", tt[tt.ExtendedHeader = 64] = "ExtendedHeader", tt[tt.ExperimentalIndicator = 32] = "ExperimentalIndicator", tt[tt.Footer = 16] = "Footer"
    }(Vt || (Vt = {})),
    function(tt) {
      tt[tt.ISO_8859_1 = 0] = "ISO_8859_1", tt[tt.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", tt[tt.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", tt[tt.UTF_8 = 3] = "UTF_8"
    }(pt || (pt = {}));
    var It = bt(41376);
    class Tt {
      constructor(tt) {
        this.mutex = new Dt.d, this.trackTimestampInfo = new WeakMap, this.output = tt
      }
      onTrackClose(tt) {}
      validateTimestamp(tt, jt, bt) {
        let dt = this.trackTimestampInfo.get(tt);
        if (dt) {
          if (bt && (dt.maxTimestampBeforeLastKeyPacket = dt.maxTimestamp), null !== dt.maxTimestampBeforeLastKeyPacket && jt < dt.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${jt}s, but largest timestamp is ${dt.maxTimestampBeforeLastKeyPacket}s.`);
          dt.maxTimestamp = Math.max(dt.maxTimestamp, jt)
        } else {
          if (!bt) throw new Error("First packet must be a key packet.");
          dt = {
            maxTimestamp: jt,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(tt, dt)
        }
      }
    }
    var nt = bt(41401),
      ot = bt(41387);
    var rt = bt(41419),
      it = bt(41412);
    class Rt {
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
        for (let jt = 0; jt < tt.length; jt++) this.helperView.setUint8(jt % 8, tt.charCodeAt(jt)), jt % 8 === 7 && this.writer.write(this.helper);
        tt.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, tt.length % 8))
      }
      writeBox(tt) {
        if (this.offsets.set(tt, this.writer.getPos()), tt.contents && !tt.children) this.writeBoxHeader(tt, tt.size ?? tt.contents.byteLength + 8), this.writer.write(tt.contents);
        else {
          const jt = this.writer.getPos();
          if (this.writeBoxHeader(tt, 0), tt.contents && this.writer.write(tt.contents), tt.children)
            for (const qt of tt.children) qt && this.writeBox(qt);
          const bt = this.writer.getPos(),
            dt = tt.size ?? bt - jt;
          this.writer.seek(jt), this.writeBoxHeader(tt, dt), this.writer.seek(bt)
        }
      }
      writeBoxHeader(tt, jt) {
        this.writeU32(tt.largeSize ? 1 : jt), this.writeAscii(tt.type), tt.largeSize && this.writeU64(jt)
      }
      measureBoxHeader(tt) {
        return 8 + (tt.largeSize ? 8 : 0)
      }
      patchBox(tt) {
        const jt = this.offsets.get(tt);
        (0, Dt.H)(void 0 !== jt);
        const bt = this.writer.getPos();
        this.writer.seek(jt), this.writeBox(tt), this.writer.seek(bt)
      }
      measureBox(tt) {
        if (tt.contents && !tt.children) {
          return this.measureBoxHeader(tt) + tt.contents.byteLength
        } {
          let jt = this.measureBoxHeader(tt);
          if (tt.contents && (jt += tt.contents.byteLength), tt.children)
            for (const bt of tt.children) bt && (jt += this.measureBox(bt));
          return jt
        }
      }
    }
    const zt = new Uint8Array(8),
      lt = new DataView(zt.buffer),
      Bt = tt => [(tt % 256 + 256) % 256],
      Yt = tt => (lt.setUint16(0, tt, !1), [zt[0], zt[1]]),
      Nt = tt => (lt.setInt16(0, tt, !1), [zt[0], zt[1]]),
      vt = tt => (lt.setUint32(0, tt, !1), [zt[1], zt[2], zt[3]]),
      Ot = tt => (lt.setUint32(0, tt, !1), [zt[0], zt[1], zt[2], zt[3]]),
      St = tt => (lt.setInt32(0, tt, !1), [zt[0], zt[1], zt[2], zt[3]]),
      Mt = tt => (lt.setUint32(0, Math.floor(tt / 2 ** 32), !1), lt.setUint32(4, tt, !1), [zt[0], zt[1], zt[2], zt[3], zt[4], zt[5], zt[6], zt[7]]),
      Ht = tt => (lt.setInt32(0, Math.floor(tt / 2 ** 32), !1), lt.setUint32(4, tt, !1), [zt[0], zt[1], zt[2], zt[3], zt[4], zt[5], zt[6], zt[7]]),
      ct = tt => (lt.setInt16(0, 256 * tt, !1), [zt[0], zt[1]]),
      st = tt => (lt.setInt32(0, 65536 * tt, !1), [zt[0], zt[1], zt[2], zt[3]]),
      mt = tt => (lt.setInt32(0, 2 ** 30 * tt, !1), [zt[0], zt[1], zt[2], zt[3]]),
      et = (tt, jt) => {
        const bt = [];
        let dt = tt;
        do {
          let tt = 127 & dt;
          dt >>= 7, bt.length > 0 && (tt |= 128), bt.push(tt), void 0 !== jt && jt--
        } while (dt > 0 || jt);
        return bt.reverse()
      },
      Ut = function(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const bt = Array(tt.length).fill(null).map(((jt, bt) => tt.charCodeAt(bt)));
        return jt && bt.push(0), bt
      },
      Gt = tt => [st(tt[0]), st(tt[1]), mt(tt[2]), st(tt[3]), st(tt[4]), mt(tt[5]), st(tt[6]), st(tt[7]), mt(tt[8])],
      xt = (tt, jt, bt) => ({
        type: tt,
        contents: jt && new Uint8Array(jt.flat(10)),
        children: bt
      }),
      ht = (tt, jt, bt, dt, qt) => xt(tt, [Bt(jt), vt(bt), dt ?? []], qt),
      Zt = () => xt("styp", [Ut("iso5"), Ot(0), Ut("iso5"), Ut("iso6"), Ut("mp41"), Ut("cmfc"), Ut("dash")]),
      Pt = (tt, jt) => {
        const bt = Math.max(0, tt.minWrittenTimestamp);
        let dt = Math.max(0, tt.maxWrittenEndTimestamp - bt);
        return Number.isFinite(dt) || (dt = 0), ht("sidx", 1, 0, [Ot(1), Ot(Jb), Mt(pb(bt, Jb)), Mt(0), Yt(0), Yt(1), Ot(2147483647 & jt), Ot(pb(dt, Jb)), Ot(0)])
      },
      ut = tt => ({
        type: "mdat",
        largeSize: tt
      }),
      gt = tt => xt("moov", void 0, [Xt(tt.creationTime, tt.trackDatas), ...tt.trackDatas.map((jt => Et(jt, tt.creationTime))), tt.isFragmented ? cj(tt.trackDatas) : null, Fj(tt)]),
      Xt = (tt, jt) => {
        const bt = Math.max(0, ...jt.map((tt => Math.max(0, pb(Ib(tt), Jb) + pb(tt.startTimestampOffset ?? 0, Jb))))),
          dt = Math.max(0, ...jt.map((tt => tt.track.id))) + 1,
          qt = !(0, Dt.Mb)(tt) || !(0, Dt.Mb)(bt),
          Kt = qt ? Mt : Ot;
        return ht("mvhd", +qt, 0, [Kt(tt), Kt(tt), Ot(Jb), Kt(bt), st(1), ct(1), Array(10).fill(0), Gt(Dt.m), Array(24).fill(0), Ot(dt)])
      },
      Et = (tt, jt) => {
        const bt = Vb(tt),
          dt = null !== tt.startTimestampOffset && 0 !== tt.startTimestampOffset;
        return xt("trak", void 0, [Ft(tt, jt), dt ? yt(tt) : null, Lt(tt, jt), void 0 !== bt.name ? xt("udta", void 0, [xt("name", [...Dt.Qc.encode(bt.name)])]) : null])
      },
      Ft = (tt, jt) => {
        const bt = Math.max(0, pb(Ib(tt), Jb) + pb(tt.startTimestampOffset ?? 0, Jb)),
          dt = !(0, Dt.Mb)(jt) || !(0, Dt.Mb)(bt),
          qt = dt ? Mt : Ot;
        let Kt;
        if ("video" === tt.type && tt.track.metadata.transformationMatrix) Kt = tt.track.metadata.transformationMatrix;
        else if ("video" === tt.type) {
          const {
            rotation: jt,
            flip: bt
          } = tt.track.metadata, dt = (0, Dt.dc)((0, Dt.uc)(jt ?? 0), (0, Dt.Bc)(bt ? -1 : 1, 1));
          Kt = (0, Dt.N)(dt, tt.info.width, tt.info.height)
        } else Kt = Dt.m;
        let Wt = 2;
        !1 !== tt.track.metadata.disposition?.default && (Wt |= 1);
        const Qt = "video" === tt.type ? 0 : "audio" === tt.type ? 1 : "subtitle" === tt.type ? 2 : (0, Dt.G)(tt);
        return ht("tkhd", +dt, Wt, [qt(jt), qt(jt), Ot(tt.track.id), Ot(0), qt(bt), Array(8).fill(0), Yt(0), Yt(Qt), ct("audio" === tt.type ? 1 : 0), Yt(0), Gt(Kt), st("video" === tt.type ? tt.info.width : 0), st("video" === tt.type ? tt.info.height : 0)])
      },
      yt = tt => {
        const jt = tt.startTimestampOffset;
        if ((0, Dt.H)(null !== jt), jt > 0) {
          const bt = pb(jt, Jb),
            dt = pb(Ib(tt), Jb),
            qt = !(0, Dt.Mb)(bt) || !(0, Dt.Mb)(dt),
            Kt = qt ? Mt : Ot,
            Wt = qt ? Ht : St;
          return xt("edts", void 0, [ht("elst", qt ? 1 : 0, 0, [Ot(2), Kt(bt), Wt(-1), st(1), Kt(dt), Wt(0), st(1)])])
        } {
          const bt = pb(-jt, tt.timescale),
            dt = Math.max(0, pb(Ib(tt), Jb) + pb(jt, Jb)),
            qt = !(0, Dt.Ab)(bt) || !(0, Dt.Mb)(dt),
            Kt = qt ? Mt : Ot,
            Wt = qt ? Ht : St;
          return xt("edts", void 0, [ht("elst", qt ? 1 : 0, 0, [Ot(1), Kt(dt), Wt(bt), st(1)])])
        }
      },
      Lt = (tt, jt) => xt("mdia", void 0, [kt(tt, jt), At(!0, ft[tt.type], wt[tt.type]), tj(tt)]),
      kt = (tt, jt) => {
        const bt = pb(Ib(tt), tt.timescale),
          dt = !(0, Dt.Mb)(jt) || !(0, Dt.Mb)(bt),
          qt = dt ? Mt : Ot;
        return ht("mdhd", +dt, 0, [qt(jt), qt(jt), Ot(tt.timescale), qt(bt), Yt(Db(tt.track.metadata.languageCode ?? Dt.A)), Yt(0)])
      },
      ft = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      wt = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      At = function(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return ht("hdlr", 0, 0, [tt ? Ut("mhlr") : Ot(0), Ut(jt), Ut(dt), Ot(0), Ot(0), Ut(bt, !0)])
      },
      tj = tt => xt("minf", void 0, [jj[tt.type](), bj(), Kj(tt)]),
      jj = {
        video: () => ht("vmhd", 0, 1, [Yt(0), Yt(0), Yt(0), Yt(0)]),
        audio: () => ht("smhd", 0, 0, [Yt(0), Yt(0)]),
        subtitle: () => ht("nmhd", 0, 0)
      },
      bj = () => xt("dinf", void 0, [dj()]),
      dj = () => ht("dref", 0, 0, [Ot(1)], [qj()]),
      qj = () => ht("url ", 0, 1),
      Kj = tt => {
        const jt = tt.compositionTimeOffsetTable.length > 1 || tt.compositionTimeOffsetTable.some((tt => 0 !== tt.sampleCompositionTimeOffset));
        return xt("stbl", void 0, [Wj(tt), Yj(tt), jt ? Mj(tt) : null, jt ? Hj(tt) : null, vj(tt), Oj(tt), Sj(tt), Nj(tt)])
      },
      Wj = tt => {
        let jt;
        if ("video" === tt.type) jt = Dj(jb(tt.track.source._codec, tt.info.decoderConfig.codec), tt);
        else if ("audio" === tt.type) {
          const bt = db(tt.track.source._codec, tt.info.decoderConfig.codec, tt.muxer.isQuickTime);
          (0, Dt.H)(bt), jt = Vj(bt, tt)
        } else "subtitle" === tt.type && (jt = Bj(Kb[tt.track.source._codec], tt));
        return (0, Dt.H)(jt), ht("stsd", 0, 0, [Ot(1)], [jt])
      },
      Dj = (tt, jt) => xt(tt, [Array(6).fill(0), Yt(1), Yt(0), Yt(0), Array(12).fill(0), Yt(jt.info.width), Yt(jt.info.height), Ot(4718592), Ot(4718592), Ot(0), Yt(1), Bt(it.c.length), Ut(it.c), Array(31 - it.c.length).fill(0), Yt(jt.info.hasAlphaChannel ? 32 : 24), Nt(65535)], [bb[jt.track.source._codec]?.(jt) ?? null, Qj(jt), (0, Dt.W)(jt.info.decoderConfig.colorSpace) ? null : Cj(jt), aj(jt)]),
      aj = tt => 0 === tt.avgBitrate && 0 === tt.maxBitrate ? null : xt("btrt", [Ot(0), Ot(tt.maxBitrate), Ot(tt.avgBitrate)]),
      Qj = tt => tt.info.pixelAspectRatio.num === tt.info.pixelAspectRatio.den ? null : xt("pasp", [Ot(tt.info.pixelAspectRatio.num), Ot(tt.info.pixelAspectRatio.den)]),
      Cj = tt => {
        const jt = tt.info.decoderConfig.colorSpace;
        return xt("colr", [Ut(tt.muxer.isQuickTime ? "nclc" : "nclx"), Yt(null != jt?.primaries ? Dt.g[jt.primaries] : 2), Yt(null != jt?.transfer ? Dt.s[jt.transfer] : 2), Yt(null != jt?.matrix ? Dt.n[jt.matrix] : 2), tt.muxer.isQuickTime ? [] : Bt((jt?.fullRange ? 1 : 0) << 7)])
      },
      Jj = tt => {
        if (!tt.info.decoderConfig) return null;
        const jt = tt.info.decoderConfig,
          bt = jt.codec.split("."),
          dt = Number(bt[1]),
          qt = Number(bt[2]),
          Kt = (Number(bt[3]) << 4) + ((bt[4] ? Number(bt[4]) : 1) << 1) + (bt[8] ? Number(bt[8]) : Number(jt.colorSpace?.fullRange ?? 0)),
          Wt = bt[5] ? Number(bt[5]) : jt.colorSpace?.primaries ? Dt.g[jt.colorSpace.primaries] : 1,
          Qt = bt[6] ? Number(bt[6]) : jt.colorSpace?.transfer ? Dt.s[jt.colorSpace.transfer] : 1,
          Ct = bt[7] ? Number(bt[7]) : jt.colorSpace?.matrix ? Dt.n[jt.colorSpace.matrix] : 1;
        return ht("vpcC", 1, 0, [Bt(dt), Bt(qt), Bt(Kt), Bt(Wt), Bt(Qt), Bt(Ct), Yt(0)])
      },
      Vj = (tt, jt) => {
        let bt, dt = 0,
          Kt = 16;
        const Wt = qt.j.includes(jt.track.source._codec);
        if (Wt) {
          const tt = jt.track.source._codec,
            {
              sampleSize: bt
            } = (0, qt.N)(tt);
          Kt = 8 * bt, Kt > 16 && (dt = 1)
        }
        if (jt.muxer.isQuickTime && (dt = 1), 0 === dt) bt = [Array(6).fill(0), Yt(1), Yt(dt), Yt(0), Ot(0), Yt(jt.info.numberOfChannels), Yt(Kt), Yt(0), Yt(0), Yt(jt.info.sampleRate < 65536 ? jt.info.sampleRate : 0), Yt(0)];
        else {
          const tt = Wt ? 0 : -2;
          bt = [Array(6).fill(0), Yt(1), Yt(dt), Yt(0), Ot(0), Yt(jt.info.numberOfChannels), Yt(Math.min(Kt, 16)), Nt(tt), Yt(0), Yt(jt.info.sampleRate < 65536 ? jt.info.sampleRate : 0), Yt(0), Wt ? [Ot(1), Ot(Kt / 8), Ot(jt.info.numberOfChannels * Kt / 8)] : [Ot(0), Ot(0), Ot(0)], Ot(2)]
        }
        return xt(tt, bt, [qb(jt.track.source._codec, jt.muxer.isQuickTime)?.(jt) ?? null, aj(jt)])
      },
      pj = tt => {
        let jt;
        switch (tt.track.source._codec) {
          case "aac":
            jt = 64;
            break;
          case "mp3":
            jt = 107;
            break;
          case "vorbis":
            jt = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${tt.track.source._codec}`)
        }
        let bt = [...Bt(jt), ...Bt(21), ...vt(0), ...Ot(tt.maxBitrate), ...Ot(tt.avgBitrate)];
        if (tt.info.decoderConfig.description) {
          const jt = (0, Dt.Yc)(tt.info.decoderConfig.description);
          bt = [...bt, ...Bt(5), ...et(jt.byteLength), ...jt]
        }
        return bt = [...Yt(1), ...Bt(0), ...Bt(4), ...et(bt.length), ...bt, ...Bt(6), ...Bt(1), ...Bt(2)], bt = [...Bt(3), ...et(bt.length), ...bt], ht("esds", 0, 0, bt)
      },
      Ij = tt => xt("wave", void 0, [Tj(tt), nj(tt), xt("\0\0\0\0")]),
      Tj = tt => xt("frma", [Ut(db(tt.track.source._codec, tt.info.decoderConfig.codec, tt.muxer.isQuickTime))]),
      nj = tt => {
        const {
          littleEndian: jt
        } = (0, qt.N)(tt.track.source._codec);
        return xt("enda", [Yt(+jt)])
      },
      oj = tt => {
        let jt = tt.info.numberOfChannels,
          bt = 3840,
          dt = tt.info.sampleRate,
          qt = 0,
          Kt = 0,
          Wt = new Uint8Array(0);
        const Qt = tt.info.decoderConfig?.description;
        if (Qt) {
          (0, Dt.H)(Qt.byteLength >= 18);
          const tt = (0, Dt.Yc)(Qt),
            Ct = (0, nt.ib)(tt);
          jt = Ct.outputChannelCount, bt = Ct.preSkip, dt = Ct.inputSampleRate, qt = Ct.outputGain, Kt = Ct.channelMappingFamily, Ct.channelMappingTable && (Wt = Ct.channelMappingTable)
        }
        return xt("dOps", [Bt(0), Bt(jt), Yt(bt), Ot(dt), Nt(qt), Bt(Kt), ...Wt])
      },
      rj = tt => {
        const jt = tt.info.decoderConfig?.description;
        (0, Dt.H)(jt);
        const bt = (0, Dt.Yc)(jt);
        return ht("dfLa", 0, 0, [...bt.subarray(4)])
      },
      ij = tt => {
        const {
          littleEndian: jt,
          sampleSize: bt
        } = (0, qt.N)(tt.track.source._codec);
        return ht("pcmC", 0, 0, [Bt(+jt), Bt(8 * bt)])
      },
      Rj = tt => {
        (0, Dt.H)(tt.info.primingPacket);
        const jt = (0, nt._)(tt.info.primingPacket.data);
        if (!jt) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const bt = new Uint8Array(3),
          dt = new ot.e(bt);
        return dt.writeBits(2, jt.fscod), dt.writeBits(5, jt.bsid), dt.writeBits(3, jt.bsmod), dt.writeBits(3, jt.acmod), dt.writeBits(1, jt.lfeon), dt.writeBits(5, jt.bitRateCode), dt.writeBits(5, 0), xt("dac3", [...bt])
      },
      zj = tt => {
        (0, Dt.H)(tt.info.primingPacket);
        const jt = (0, nt.bb)(tt.info.primingPacket.data);
        if (!jt) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let bt = 16;
        for (const Wt of jt.substreams) bt += 23, Wt.numDepSub > 0 ? bt += 9 : bt += 1;
        const dt = Math.ceil(bt / 8),
          qt = new Uint8Array(dt),
          Kt = new ot.e(qt);
        Kt.writeBits(13, jt.dataRate), Kt.writeBits(3, jt.substreams.length - 1);
        for (const Wt of jt.substreams) Kt.writeBits(2, Wt.fscod), Kt.writeBits(5, Wt.bsid), Kt.writeBits(1, 0), Kt.writeBits(1, 0), Kt.writeBits(3, Wt.bsmod), Kt.writeBits(3, Wt.acmod), Kt.writeBits(1, Wt.lfeon), Kt.writeBits(3, 0), Kt.writeBits(4, Wt.numDepSub), Wt.numDepSub > 0 ? Kt.writeBits(9, Wt.chanLoc) : Kt.writeBits(1, 0);
        return xt("dec3", [...qt])
      },
      lj = tt => {
        (0, Dt.H)(tt.info.primingPacket);
        const jt = (0, nt.ab)(tt.info.primingPacket.data);
        if (!jt) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return xt("ddts", [...(0, nt.s)(jt)])
      },
      Bj = (tt, jt) => xt(tt, [Array(6).fill(0), Yt(1)], [Wb[jt.track.source._codec](jt), aj(jt)]),
      Yj = tt => ht("stts", 0, 0, [Ot(tt.timeToSampleTable.length), tt.timeToSampleTable.map((tt => [Ot(tt.sampleCount), Ot(tt.sampleDelta)]))]),
      Nj = tt => {
        if (tt.samples.every((tt => "key" === tt.type))) return null;
        const jt = [...tt.samples.entries()].filter((tt => {
          let [, jt] = tt;
          return "key" === jt.type
        }));
        return ht("stss", 0, 0, [Ot(jt.length), jt.map((tt => {
          let [jt] = tt;
          return Ot(jt + 1)
        }))])
      },
      vj = tt => ht("stsc", 0, 0, [Ot(tt.compactlyCodedChunkTable.length), tt.compactlyCodedChunkTable.map((tt => [Ot(tt.firstChunk), Ot(tt.samplesPerChunk), Ot(1)]))]),
      Oj = tt => {
        if ("audio" === tt.type && tt.info.requiresPcmTransformation) {
          const {
            sampleSize: jt
          } = (0, qt.N)(tt.track.source._codec);
          return ht("stsz", 0, 0, [Ot(jt * tt.info.numberOfChannels), Ot(tt.samples.reduce(((jt, bt) => jt + pb(bt.duration, tt.timescale)), 0))])
        }
        return ht("stsz", 0, 0, [Ot(0), Ot(tt.samples.length), tt.samples.map((tt => Ot(tt.size)))])
      },
      Sj = tt => tt.finalizedChunks.length > 0 && (0, Dt.Xb)(tt.finalizedChunks).offset >= 2 ** 32 ? ht("co64", 0, 0, [Ot(tt.finalizedChunks.length), tt.finalizedChunks.map((tt => Mt(tt.offset)))]) : ht("stco", 0, 0, [Ot(tt.finalizedChunks.length), tt.finalizedChunks.map((tt => Ot(tt.offset)))]),
      Mj = tt => ht("ctts", 1, 0, [Ot(tt.compositionTimeOffsetTable.length), tt.compositionTimeOffsetTable.map((tt => [Ot(tt.sampleCount), St(tt.sampleCompositionTimeOffset)]))]),
      Hj = tt => {
        let jt = 1 / 0,
          bt = -1 / 0,
          dt = 1 / 0,
          qt = -1 / 0;
        (0, Dt.H)(tt.compositionTimeOffsetTable.length > 0), (0, Dt.H)(tt.samples.length > 0);
        for (let Wt = 0; Wt < tt.compositionTimeOffsetTable.length; Wt++) {
          const dt = tt.compositionTimeOffsetTable[Wt];
          jt = Math.min(jt, dt.sampleCompositionTimeOffset), bt = Math.max(bt, dt.sampleCompositionTimeOffset)
        }
        for (let Wt = 0; Wt < tt.samples.length; Wt++) {
          const jt = tt.samples[Wt];
          dt = Math.min(dt, pb(jt.timestamp, tt.timescale)), qt = Math.max(qt, pb(jt.timestamp + jt.duration, tt.timescale))
        }
        const Kt = Math.max(-jt, 0);
        return qt >= 2 ** 31 ? null : ht("cslg", 0, 0, [St(Kt), St(jt), St(bt), St(dt), St(qt)])
      },
      cj = tt => xt("mvex", void 0, tt.map(sj)),
      sj = tt => ht("trex", 0, 0, [Ot(tt.track.id), Ot(1), Ot(0), Ot(0), Ot(0)]),
      mj = (tt, jt) => xt("moof", void 0, [ej(tt), ...jt.map(Gj)]),
      ej = tt => ht("mfhd", 0, 0, [Ot(tt)]),
      Uj = tt => {
        let jt = 0,
          bt = 0;
        const dt = "delta" === tt.type;
        return bt |= +dt, jt |= dt ? 1 : 2, jt << 24 | bt << 16
      },
      Gj = tt => xt("traf", void 0, [xj(tt), hj(tt), Zj(tt)]),
      xj = tt => {
        (0, Dt.H)(tt.currentChunk);
        let jt = 0;
        jt |= 8, jt |= 16, jt |= 32, jt |= 131072;
        const bt = tt.currentChunk.samples[1] ?? tt.currentChunk.samples[0],
          dt = {
            duration: bt.timescaleUnitsToNextSample,
            size: bt.size,
            flags: Uj(bt)
          };
        return ht("tfhd", 0, 131128, [Ot(tt.track.id), Ot(dt.duration), Ot(dt.size), Ot(dt.flags)])
      },
      hj = tt => ((0, Dt.H)(tt.currentChunk), ht("tfdt", 1, 0, [Mt(pb(tt.currentChunk.startTimestamp, tt.timescale))])),
      Zj = tt => {
        (0, Dt.H)(tt.currentChunk);
        const jt = tt.currentChunk.samples.map((tt => tt.timescaleUnitsToNextSample)),
          bt = tt.currentChunk.samples.map((tt => tt.size)),
          dt = tt.currentChunk.samples.map(Uj),
          qt = tt.currentChunk.samples.map((jt => pb(jt.timestamp - jt.decodeTimestamp, tt.timescale))),
          Kt = new Set(jt),
          Wt = new Set(bt),
          Qt = new Set(dt),
          Ct = new Set(qt),
          Jt = 2 === Qt.size && dt[0] !== dt[1],
          Vt = Kt.size > 1,
          pt = Wt.size > 1,
          It = !Jt && Qt.size > 1,
          Tt = Ct.size > 1 || [...Ct].some((tt => 0 !== tt));
        let nt = 0;
        return nt |= 1, nt |= 4 * +Jt, nt |= 256 * +Vt, nt |= 512 * +pt, nt |= 1024 * +It, nt |= 2048 * +Tt, ht("trun", 1, nt, [Ot(tt.currentChunk.samples.length), Ot(tt.currentChunk.offset - tt.currentChunk.moofOffset || 0), Jt ? Ot(dt[0]) : [], tt.currentChunk.samples.map(((tt, Kt) => [Vt ? Ot(jt[Kt]) : [], pt ? Ot(bt[Kt]) : [], It ? Ot(dt[Kt]) : [], Tt ? St(qt[Kt]) : []]))])
      },
      Pj = tt => ht("tfra", 1, 0, [Ot(tt.track.id), Ot(63), Ot(tt.finalizedChunks.length), tt.finalizedChunks.map((jt => [Mt(pb(jt.samples[0].timestamp, tt.timescale)), Mt(jt.moofOffset), Ot(jt.trafIndex + 1), Ot(1), Ot(1)]))]),
      uj = () => ht("mfro", 0, 0, [Ot(0)]),
      gj = () => xt("vtte"),
      Xj = (tt, jt, bt, dt, qt) => xt("vttc", void 0, [null !== qt ? xt("vsid", [St(qt)]) : null, null !== bt ? xt("iden", [...Dt.Qc.encode(bt)]) : null, null !== jt ? xt("ctim", [...Dt.Qc.encode((0, rt.i)(jt))]) : null, null !== dt ? xt("sttg", [...Dt.Qc.encode(dt)]) : null, xt("payl", [...Dt.Qc.encode(tt)])]),
      Ej = tt => xt("vtta", [...Dt.Qc.encode(tt)]),
      Fj = tt => {
        const jt = [],
          bt = tt.format._options.metadataFormat ?? "auto",
          dt = tt.output._metadataTags;
        if ("mdir" === bt || "auto" === bt && !tt.isQuickTime) {
          const tt = wj(dt);
          tt && jt.push(tt)
        } else if ("mdta" === bt) {
          const tt = Aj(dt);
          tt && jt.push(tt)
        } else("udta" === bt || "auto" === bt && tt.isQuickTime) && yj(jt, tt.output._metadataTags);
        return 0 === jt.length ? null : xt("udta", void 0, jt)
      },
      yj = (tt, jt) => {
        for (const {
            key: bt,
            value: dt
          }
          of(0, Dt.Ub)(jt)) switch (bt) {
          case "title":
            tt.push(Lj("\xa9nam", dt));
            break;
          case "description":
            tt.push(Lj("\xa9des", dt));
            break;
          case "artist":
            tt.push(Lj("\xa9ART", dt));
            break;
          case "album":
            tt.push(Lj("\xa9alb", dt));
            break;
          case "albumArtist":
            tt.push(Lj("albr", dt));
            break;
          case "genre":
            tt.push(Lj("\xa9gen", dt));
            break;
          case "date":
            tt.push(Lj("\xa9day", dt.toISOString().slice(0, 10)));
            break;
          case "comment":
            tt.push(Lj("\xa9cmt", dt));
            break;
          case "lyrics":
            tt.push(Lj("\xa9lyr", dt));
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
            (0, Dt.G)(bt)
        }
        if (jt.raw)
          for (const bt in jt.raw) {
            const dt = jt.raw[bt];
            null == dt || 4 !== bt.length || tt.some((tt => tt.type === bt)) || ("string" === typeof dt ? tt.push(Lj(bt, dt)) : dt instanceof Uint8Array && tt.push(xt(bt, Array.from(dt))))
          }
      },
      Lj = (tt, jt) => {
        const bt = Dt.Qc.encode(jt);
        return xt(tt, [Yt(bt.length), Yt(Db("und")), Array.from(bt)])
      },
      kj = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      fj = (tt, jt) => {
        const bt = [];
        for (const {
            key: dt,
            value: qt
          }
          of(0, Dt.Ub)(tt)) switch (dt) {
          case "title":
            bt.push({
              key: jt ? "title" : "\xa9nam",
              value: tb(qt)
            });
            break;
          case "description":
            bt.push({
              key: jt ? "description" : "\xa9des",
              value: tb(qt)
            });
            break;
          case "artist":
            bt.push({
              key: jt ? "artist" : "\xa9ART",
              value: tb(qt)
            });
            break;
          case "album":
            bt.push({
              key: jt ? "album" : "\xa9alb",
              value: tb(qt)
            });
            break;
          case "albumArtist":
            bt.push({
              key: jt ? "album_artist" : "aART",
              value: tb(qt)
            });
            break;
          case "comment":
            bt.push({
              key: jt ? "comment" : "\xa9cmt",
              value: tb(qt)
            });
            break;
          case "genre":
            bt.push({
              key: jt ? "genre" : "\xa9gen",
              value: tb(qt)
            });
            break;
          case "beatsPerMinute":
            jt || bt.push({
              key: "tmpo",
              value: xt("data", [Ot(21), Ot(0), Yt(qt)])
            });
            break;
          case "lyrics":
            bt.push({
              key: jt ? "lyrics" : "\xa9lyr",
              value: tb(qt)
            });
            break;
          case "date":
            bt.push({
              key: jt ? "date" : "\xa9day",
              value: tb(qt.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const tt of qt) "coverFront" === tt.kind && bt.push({
              key: "covr",
              value: xt("data", [Ot(kj[tt.mimeType] ?? 0), Ot(0), Array.from(tt.data)])
            });
            break;
          case "trackNumber":
            if (jt) {
              const jt = void 0 !== tt.tracksTotal ? `${qt}/${tt.tracksTotal}` : qt.toString();
              bt.push({
                key: "track",
                value: tb(jt)
              })
            } else bt.push({
              key: "trkn",
              value: xt("data", [Ot(0), Ot(0), Yt(0), Yt(qt), Yt(tt.tracksTotal ?? 0), Yt(0)])
            });
            break;
          case "discNumber":
            jt || bt.push({
              key: "disc",
              value: xt("data", [Ot(0), Ot(0), Yt(0), Yt(qt), Yt(tt.discsTotal ?? 0), Yt(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, Dt.G)(dt)
        }
        if (tt.raw)
          for (const dt in tt.raw) {
            const qt = tt.raw[dt];
            null == qt || !jt && 4 !== dt.length || bt.some((tt => tt.key === dt)) || ("string" === typeof qt ? bt.push({
              key: dt,
              value: tb(qt)
            }) : qt instanceof Uint8Array ? bt.push({
              key: dt,
              value: xt("data", [Ot(0), Ot(0), Array.from(qt)])
            }) : qt instanceof It.k && bt.push({
              key: dt,
              value: xt("data", [Ot(kj[qt.mimeType] ?? 0), Ot(0), Array.from(qt.data)])
            }))
          }
        return bt
      },
      wj = tt => {
        const jt = fj(tt, !1);
        return 0 === jt.length ? null : ht("meta", 0, 0, void 0, [At(!1, "mdir", "", "appl"), xt("ilst", void 0, jt.map((tt => xt(tt.key, void 0, [tt.value]))))])
      },
      Aj = tt => {
        const jt = fj(tt, !0);
        return 0 === jt.length ? null : xt("meta", void 0, [At(!1, "mdta", ""), ht("keys", 0, 0, [Ot(jt.length)], jt.map((tt => xt("mdta", [...Dt.Qc.encode(tt.key)])))), xt("ilst", void 0, jt.map(((tt, jt) => {
          const bt = String.fromCharCode(...Ot(jt + 1));
          return xt(bt, void 0, [tt.value])
        })))])
      },
      tb = tt => xt("data", [Ot(1), Ot(0), ...Dt.Qc.encode(tt)]),
      jb = (tt, jt) => {
        switch (tt) {
          case "avc":
            return jt.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return jt
        }
      },
      bb = {
        avc: tt => tt.info.decoderConfig && xt("avcC", [...(0, Dt.Yc)(tt.info.decoderConfig.description)]),
        hevc: tt => tt.info.decoderConfig && xt("hvcC", [...(0, Dt.Yc)(tt.info.decoderConfig.description)]),
        vp8: Jj,
        vp9: Jj,
        av1: tt => xt("av1C", (0, qt.D)(tt.info.decoderConfig.codec)),
        prores: null
      },
      db = (tt, jt, bt) => {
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
            return jt
        }
        if (bt) switch (tt) {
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
      qb = (tt, jt) => {
        switch (tt) {
          case "aac":
          case "mp3":
          case "vorbis":
            return pj;
          case "opus":
            return oj;
          case "flac":
            return rj;
          case "ac3":
            return Rj;
          case "eac3":
            return zj;
          case "dts":
            return lj
        }
        if (jt) switch (tt) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return Ij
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
            return ij
        }
        return null
      },
      Kb = {
        webvtt: "wvtt"
      },
      Wb = {
        webvtt: tt => xt("vttC", [...Dt.Qc.encode(tt.info.config.description)])
      },
      Db = tt => {
        (0, Dt.H)(3 === tt.length);
        let jt = 0;
        for (let bt = 0; bt < 3; bt++) jt <<= 5, jt += tt.charCodeAt(bt) - 96;
        return jt
      };
    var ab = bt(41426),
      Qb = bt(41428);
    const Cb = tt => {
        const jt = tt.filePos,
          bt = Jt(tt, 9),
          dt = new ot.e(bt);
        if (4095 !== dt.readBits(12)) return null;
        dt.skipBits(1);
        if (0 !== dt.readBits(2)) return null;
        const qt = dt.readBits(1),
          Kt = dt.readBits(2) + 1,
          Wt = dt.readBits(4);
        if (15 === Wt) return null;
        dt.skipBits(1);
        const Dt = dt.readBits(3);
        if (0 === Dt) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        dt.skipBits(1), dt.skipBits(1), dt.skipBits(1), dt.skipBits(1);
        const Qt = dt.readBits(13);
        dt.skipBits(11);
        const Ct = dt.readBits(2) + 1;
        if (1 !== Ct) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let Vt = null;
        return 1 === qt ? tt.filePos -= 2 : Vt = dt.readBits(16), {
          objectType: Kt,
          samplingFrequencyIndex: Wt,
          channelConfiguration: Dt,
          frameLength: Qt,
          numberOfAacFrames: Ct,
          crcCheck: Vt,
          startPos: jt
        }
      },
      Jb = 57600,
      Vb = tt => {
        const jt = {},
          bt = tt.track;
        return void 0 !== bt.metadata.name && (jt.name = bt.metadata.name), jt
      },
      pb = function(tt, jt) {
        const bt = tt * jt;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(bt) : bt
      },
      Ib = tt => {
        if (0 === tt.samples.length) return 0;
        let jt = 1 / 0,
          bt = -1 / 0;
        for (let dt = 0; dt < tt.samples.length; dt++) {
          const qt = tt.samples[dt];
          qt.timestamp < jt && (jt = qt.timestamp), qt.timestamp + qt.duration > bt && (bt = qt.timestamp + qt.duration)
        }
        return jt === 1 / 0 ? 0 : bt - jt
      };
    class Tb extends Tt {
      constructor(tt, jt) {
        super(tt), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new Qb.d, this.auxWriter = new ab.e(this.auxTarget, !1), this.auxBoxWriter = new Rt(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, Dt.lc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = jt, this.formatOptions = {
          ...jt._options
        }, this.isQuickTime = jt instanceof xb, this.isCmaf = jt instanceof Gb, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (jt instanceof Gb ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const tt = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((tt => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : tt instanceof Qb.d)), this.boxWriter = new Rt(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof Qb.d && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const tt = await this.output._getInitTarget(),
            jt = new ab.e(tt, !0);
          jt.start(), this.initWriter = jt, this.initBoxWriter = new Rt(jt)
        }
        const jt = this.output.tracks.some((tt => tt.isVideoTrack() && "avc" === tt.source._codec));
        {
          const tt = this.initBoxWriter ?? this.boxWriter;
          if ((0, Dt.H)(tt), this.formatOptions.onFtyp && tt.writer.startTrackingWrites(), tt.writeBox((tt => {
              const jt = 512;
              return tt.isQuickTime ? xt("ftyp", [Ut("qt  "), Ot(jt), Ut("qt  ")]) : tt.fragmented ? tt.cmaf ? xt("ftyp", [Ut("iso5"), Ot(jt), Ut("iso5"), Ut("iso6"), Ut("mp41"), Ut("cmfc"), Ut("dash")]) : xt("ftyp", [Ut("iso5"), Ot(jt), Ut("iso5"), Ut("iso6"), Ut("mp41")]) : xt("ftyp", [Ut("isom"), Ot(jt), Ut("isom"), tt.holdsAvc ? Ut("avc1") : [], Ut("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: jt,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: jt,
              start: bt
            } = tt.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(jt, bt)
          }
          this.ftypSize = tt.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const bt of this.output.tracks)
            if (void 0 === bt.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, Dt.H)(this.writer), (0, Dt.H)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = ut(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const bt of this.output.tracks) bt.isVideoTrack() && bt.metadata.decoderConfig ? this.getVideoTrackData(bt, bt.metadata.primingPacket ?? null, {
          decoderConfig: bt.metadata.decoderConfig
        }) : bt.isAudioTrack() && bt.metadata.decoderConfig && this.getAudioTrackData(bt, bt.metadata.primingPacket ?? null, {
          decoderConfig: bt.metadata.decoderConfig
        });
        tt()
      }
      allTracksAreKnown() {
        for (const tt of this.output.tracks)
          if (!tt.source._closed && !this.trackDatas.some((jt => jt.track === tt))) return !1;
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
          let jt = (tt.hasVideo ? "video/" : tt.hasAudio ? "audio/" : "application/") + (tt.isQuickTime ? "quicktime" : "mp4");
          tt.codecStrings.length > 0 && (jt += `; codecs="${[...new Set(tt.codecStrings)].join(", ")}"`);
          return jt
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((tt => "video" === tt.type)),
          hasAudio: this.trackDatas.some((tt => "audio" === tt.type)),
          codecStrings: tt
        })
      }
      getVideoTrackData(tt, jt, bt) {
        const dt = this.trackDatas.find((jt => jt.track === tt));
        if (dt) return dt;
        (0, qt.W)(bt, tt.source._codec), (0, Dt.H)(bt), (0, Dt.H)(bt.decoderConfig);
        const Kt = {
          ...bt.decoderConfig
        };
        (0, Dt.H)(void 0 !== Kt.codedWidth), (0, Dt.H)(void 0 !== Kt.codedHeight);
        let Wt = !1;
        if ("avc" !== tt.source._codec || Kt.description) {
          if ("hevc" === tt.source._codec && !Kt.description) {
            if (!jt) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const tt = (0, nt.P)(jt.data);
            if (!tt) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            Kt.description = (0, nt.qb)(tt), Wt = !0
          }
        } else {
          if (!jt) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const tt = (0, nt.I)(jt.data);
          if (!tt) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          Kt.description = (0, nt.ob)(tt), Wt = !0
        }
        const Qt = (0, Dt.$)(1 / (tt.metadata.frameRate ?? Jb), 1e6).den,
          Ct = Kt.displayAspectWidth,
          Jt = Kt.displayAspectHeight,
          Vt = void 0 === Ct || void 0 === Jt ? {
            num: 1,
            den: 1
          } : (0, Dt.Nc)({
            num: Ct * Kt.codedHeight,
            den: Jt * Kt.codedWidth
          }),
          pt = "ap4h" === Kt.codec || "ap4x" === Kt.codec,
          It = {
            muxer: this,
            track: tt,
            type: "video",
            info: {
              width: Kt.codedWidth,
              height: Kt.codedHeight,
              pixelAspectRatio: Vt,
              decoderConfig: Kt,
              requiresAnnexBTransformation: Wt,
              hasAlphaChannel: pt
            },
            timescale: Qt,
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
        return this.trackDatas.push(It), this.trackDatas.sort(((tt, jt) => tt.track.id - jt.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), It
      }
      getAudioTrackData(tt, jt, bt) {
        const Kt = this.trackDatas.find((jt => jt.track === tt));
        if (Kt) return Kt;
        (0, qt.R)(bt, tt.source._codec), (0, Dt.H)(bt), (0, Dt.H)(bt.decoderConfig);
        const Wt = {
          ...bt.decoderConfig
        };
        let Ct = !1;
        if ("aac" === tt.source._codec && !Wt.description) {
          if (!jt) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const tt = Cb(Qt.tempFromBytes(jt.data));
          if (!tt) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const bt = dt.f[tt.samplingFrequencyIndex],
            qt = dt.b[tt.channelConfiguration];
          if (void 0 === bt || void 0 === qt) throw new Error("Invalid ADTS frame header.");
          Wt.description = (0, dt.j)({
            objectType: tt.objectType,
            outputSampleRate: bt,
            outputNumberOfChannels: qt
          }), Ct = !0
        }
        if (!jt) {
          if ("ac3" === tt.source._codec || "eac3" === tt.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === tt.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const Jt = {
          muxer: this,
          track: tt,
          type: "audio",
          info: {
            numberOfChannels: bt.decoderConfig.numberOfChannels,
            sampleRate: bt.decoderConfig.sampleRate,
            decoderConfig: Wt,
            requiresPcmTransformation: !this.isFragmented && qt.j.includes(tt.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: Ct,
            primingPacket: jt
          },
          timescale: Wt.sampleRate,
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
        return this.trackDatas.push(Jt), this.trackDatas.sort(((tt, jt) => tt.track.id - jt.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Jt
      }
      getSubtitleTrackData(tt, jt) {
        const bt = this.trackDatas.find((jt => jt.track === tt));
        if (bt) return bt;
        (0, qt.V)(jt), (0, Dt.H)(jt), (0, Dt.H)(jt.config);
        const dt = {
          muxer: this,
          track: tt,
          type: "subtitle",
          info: {
            config: jt.config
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
        return this.trackDatas.push(dt), this.trackDatas.sort(((tt, jt) => tt.track.id - jt.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), dt
      }
      async addEncodedVideoPacket(tt, jt, bt) {
        const dt = await this.mutex.acquire();
        try {
          const dt = this.getVideoTrackData(tt, jt, bt);
          let qt = jt.data;
          if (dt.info.requiresAnnexBTransformation) {
            const tt = [...(0, nt.W)(qt)].map((tt => qt.subarray(tt.offset, tt.offset + tt.length)));
            if (0 === tt.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            qt = (0, nt.y)(tt, 4)
          }
          this.validateTimestamp(dt.track, jt.timestamp, "key" === jt.type);
          const Kt = this.createSampleForTrack(dt, qt, jt.timestamp, jt.duration, jt.type);
          await this.registerSample(dt, Kt)
        } finally {
          dt()
        }
      }
      async addEncodedAudioPacket(tt, jt, bt) {
        const dt = await this.mutex.acquire();
        try {
          const dt = this.getAudioTrackData(tt, jt, bt);
          let Kt = jt.data;
          if (dt.info.requiresAdtsStripping) {
            const tt = Cb(Qt.tempFromBytes(Kt));
            if (!tt) throw new Error("Expected ADTS frame, didn't get one.");
            const jt = null === tt.crcCheck ? 7 : 9;
            Kt = Kt.subarray(jt)
          }
          this.validateTimestamp(dt.track, jt.timestamp, "key" === jt.type);
          let Wt = jt.timestamp,
            Dt = jt.duration;
          if (dt.info.requiresPcmTransformation) {
            const tt = (0, qt.N)(dt.info.decoderConfig.codec).sampleSize * dt.info.numberOfChannels;
            if (Dt = Kt.byteLength / tt / dt.info.sampleRate, null !== dt.info.expectedNextPcmPacketTimestamp) {
              const tt = Wt - dt.info.expectedNextPcmPacketTimestamp;
              if (tt < .01) Wt = dt.info.expectedNextPcmPacketTimestamp;
              else {
                const jt = await this.padWithSilence(dt, dt.info.expectedNextPcmPacketTimestamp, tt);
                Wt = dt.info.expectedNextPcmPacketTimestamp + jt
              }
            }
            dt.info.expectedNextPcmPacketTimestamp = Wt + Dt
          }
          const Ct = this.createSampleForTrack(dt, Kt, Wt, Dt, jt.type);
          await this.registerSample(dt, Ct)
        } finally {
          dt()
        }
      }
      async padWithSilence(tt, jt, bt) {
        const dt = pb(bt, tt.timescale);
        if (bt = dt / tt.timescale, dt > 0) {
          const {
            sampleSize: Kt,
            silentValue: Wt
          } = (0, qt.N)(tt.info.decoderConfig.codec), Dt = dt * tt.info.numberOfChannels, Qt = new Uint8Array(Kt * Dt).fill(Wt), Ct = this.createSampleForTrack(tt, new Uint8Array(Qt.buffer), jt, bt, "key");
          await this.registerSample(tt, Ct)
        }
        return bt
      }
      async addSubtitleCue(tt, jt, bt) {
        const dt = await this.mutex.acquire();
        try {
          const dt = this.getSubtitleTrackData(tt, bt);
          this.validateTimestamp(dt.track, jt.timestamp, !0), "webvtt" === tt.source._codec && (dt.cueQueue.push(jt), await this.processWebVTTCues(dt, jt.timestamp))
        } finally {
          dt()
        }
      }
      async processWebVTTCues(tt, jt) {
        for (; tt.cueQueue.length > 0;) {
          tt.lastCueEndTimestamp ??= Math.min(0, tt.cueQueue[0].timestamp);
          const bt = new Set([]);
          for (const Ct of tt.cueQueue)(0, Dt.H)(Ct.timestamp <= jt), (0, Dt.H)(tt.lastCueEndTimestamp <= Ct.timestamp + Ct.duration), bt.add(Math.max(Ct.timestamp, tt.lastCueEndTimestamp)), bt.add(Ct.timestamp + Ct.duration);
          const dt = [...bt].sort(((tt, jt) => tt - jt)),
            qt = dt[0],
            Kt = dt[1] ?? qt;
          if (jt < Kt) break;
          if (tt.lastCueEndTimestamp < qt) {
            this.auxWriter.seek(0);
            const jt = gj();
            this.auxBoxWriter.writeBox(jt);
            const bt = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              dt = this.createSampleForTrack(tt, bt, tt.lastCueEndTimestamp, qt - tt.lastCueEndTimestamp, "key");
            await this.registerSample(tt, dt), tt.lastCueEndTimestamp = qt
          }
          this.auxWriter.seek(0);
          for (let jt = 0; jt < tt.cueQueue.length; jt++) {
            const bt = tt.cueQueue[jt];
            if (bt.timestamp >= Kt) break;
            rt.j.lastIndex = 0;
            const dt = rt.j.test(bt.text),
              Wt = bt.timestamp + bt.duration;
            let Dt = tt.cueToSourceId.get(bt);
            if (void 0 === Dt && Kt < Wt && (Dt = tt.nextSourceId++, tt.cueToSourceId.set(bt, Dt)), bt.notes) {
              const tt = Ej(bt.notes);
              this.auxBoxWriter.writeBox(tt)
            }
            const Qt = Xj(bt.text, dt ? qt : null, bt.identifier ?? null, bt.settings ?? null, Dt ?? null);
            this.auxBoxWriter.writeBox(Qt), Wt === Kt && tt.cueQueue.splice(jt--, 1)
          }
          const Wt = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            Qt = this.createSampleForTrack(tt, Wt, qt, Kt - qt, "key");
          await this.registerSample(tt, Qt), tt.lastCueEndTimestamp = Kt
        }
      }
      createSampleForTrack(tt, jt, bt, dt, qt) {
        return {
          timestamp: bt,
          decodeTimestamp: bt,
          duration: dt,
          data: jt,
          size: jt.byteLength,
          type: qt,
          timescaleUnitsToNextSample: pb(dt, tt.timescale)
        }
      }
      processTimestamps(tt, jt) {
        if (0 === tt.timestampProcessingQueue.length) return;
        if ("audio" === tt.type && tt.info.requiresPcmTransformation) {
          (0, Dt.H)(!this.isFragmented), tt.startTimestampOffset ??= tt.timestampProcessingQueue[0].timestamp;
          let jt = 0;
          for (let bt = 0; bt < tt.timestampProcessingQueue.length; bt++) {
            const dt = tt.timestampProcessingQueue[bt];
            jt += pb(dt.duration, tt.timescale)
          }
          if (0 === tt.timeToSampleTable.length) tt.timeToSampleTable.push({
            sampleCount: jt,
            sampleDelta: 1
          });
          else {
            (0, Dt.Xb)(tt.timeToSampleTable).sampleCount += jt
          }
          return void(tt.timestampProcessingQueue.length = 0)
        }
        const bt = tt.timestampProcessingQueue.map((tt => tt.timestamp)).sort(((tt, jt) => tt - jt));
        this.isFragmented ? tt.startTimestampOffset ??= Math.min(bt[0], 0) : tt.startTimestampOffset ??= bt[0];
        for (let dt = 0; dt < tt.timestampProcessingQueue.length; dt++) {
          const jt = tt.timestampProcessingQueue[dt];
          jt.decodeTimestamp = bt[dt];
          const qt = pb(jt.timestamp - jt.decodeTimestamp, tt.timescale),
            Kt = pb(jt.duration, tt.timescale);
          if (null !== tt.lastTimescaleUnits) {
            (0, Dt.H)(tt.lastSample);
            const bt = pb(jt.decodeTimestamp, tt.timescale, !1),
              dt = Math.round(bt - tt.lastTimescaleUnits);
            if ((0, Dt.H)(dt >= 0), tt.lastTimescaleUnits += dt, tt.lastSample.timescaleUnitsToNextSample = dt, !this.isFragmented) {
              let jt = (0, Dt.Xb)(tt.timeToSampleTable);
              if ((0, Dt.H)(jt), 1 === jt.sampleCount) {
                jt.sampleDelta = dt;
                const bt = tt.timeToSampleTable[tt.timeToSampleTable.length - 2];
                bt && bt.sampleDelta === dt && (bt.sampleCount++, tt.timeToSampleTable.pop(), jt = bt)
              } else jt.sampleDelta !== dt && (jt.sampleCount--, tt.timeToSampleTable.push(jt = {
                sampleCount: 1,
                sampleDelta: dt
              }));
              jt.sampleDelta === Kt ? jt.sampleCount++ : tt.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: Kt
              });
              const bt = (0, Dt.Xb)(tt.compositionTimeOffsetTable);
              (0, Dt.H)(bt), bt.sampleCompositionTimeOffset === qt ? bt.sampleCount++ : tt.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: qt
              })
            }
          } else tt.lastTimescaleUnits = pb(jt.decodeTimestamp, tt.timescale, !1), this.isFragmented || (tt.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: Kt
          }), tt.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: qt
          }));
          tt.lastSample = jt
        }
        if (tt.timestampProcessingQueue.length = 0, (0, Dt.H)(tt.lastSample), (0, Dt.H)(null !== tt.lastTimescaleUnits), void 0 !== jt && 0 === tt.lastSample.timescaleUnitsToNextSample) {
          (0, Dt.H)("key" === jt.type);
          const bt = pb(jt.timestamp, tt.timescale, !1),
            dt = Math.round(bt - tt.lastTimescaleUnits);
          tt.lastSample.timescaleUnitsToNextSample = dt
        }
      }
      async registerSample(tt, jt) {
        "key" === jt.type && this.processTimestamps(tt, jt), tt.timestampProcessingQueue.push(jt), this.isFragmented ? (tt.sampleQueue.push(jt), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(tt, jt) : await this.addSampleToTrack(tt, jt)
      }
      async addSampleToTrack(tt, jt) {
        if (!this.isFragmented && (tt.samples.push(jt), "reserve" === this.fastStart)) {
          const jt = tt.track.metadata.maximumPacketCount;
          if ((0, Dt.H)(void 0 !== jt), tt.samples.length > jt) throw new Error(`Track #${tt.track.id} has already reached the maximum packet count (${jt}). Either add less packets or increase the maximum packet count.`)
        }
        let bt = !1;
        if (tt.currentChunk) {
          tt.currentChunk.startTimestamp = Math.min(tt.currentChunk.startTimestamp, jt.timestamp);
          const dt = jt.timestamp - tt.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const qt = this.trackDatas.every((bt => {
              if (tt === bt) return "key" === jt.type;
              const dt = bt.sampleQueue[0];
              return dt ? "key" === dt.type : bt.closed
            }));
            dt >= this.minimumFragmentDuration && qt && jt.timestamp > this.maxWrittenTimestamp && (bt = !0, await this.finalizeFragment())
          } else bt = dt >= .5
        } else bt = !0;
        bt && (tt.currentChunk && await this.finalizeCurrentChunk(tt), tt.currentChunk = {
          startTimestamp: jt.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, Dt.H)(tt.currentChunk), tt.currentChunk.samples.push(jt), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, jt.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, jt.timestamp + jt.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, jt.timestamp))
      }
      async finalizeCurrentChunk(tt) {
        if ((0, Dt.H)(!this.isFragmented), (0, Dt.H)(this.writer), !tt.currentChunk) return;
        tt.finalizedChunks.push(tt.currentChunk), this.finalizedChunks.push(tt.currentChunk);
        let jt = tt.currentChunk.samples.length;
        if ("audio" === tt.type && tt.info.requiresPcmTransformation && (jt = tt.currentChunk.samples.reduce(((jt, bt) => jt + pb(bt.duration, tt.timescale)), 0)), 0 !== tt.compactlyCodedChunkTable.length && (0, Dt.Xb)(tt.compactlyCodedChunkTable).samplesPerChunk === jt || tt.compactlyCodedChunkTable.push({
            firstChunk: tt.finalizedChunks.length,
            samplesPerChunk: jt
          }), "in-memory" !== this.fastStart) {
          tt.currentChunk.offset = this.writer.getPos();
          for (const jt of tt.currentChunk.samples)(0, Dt.H)(jt.data), this.writer.write(jt.data), jt.data = null;
          await this.writer.flush()
        } else tt.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, Dt.H)(this.isFragmented), tt || this.allTracksAreKnown()) tt: for (;;) {
          let jt = null,
            bt = 1 / 0;
          for (const qt of this.trackDatas) {
            if (!tt && 0 === qt.sampleQueue.length && !qt.closed) break tt;
            qt.sampleQueue.length > 0 && qt.sampleQueue[0].timestamp < bt && (jt = qt, bt = qt.sampleQueue[0].timestamp)
          }
          if (!jt) break;
          const dt = jt.sampleQueue.shift();
          await this.addSampleToTrack(jt, dt)
        }
      }
      async finalizeFragment() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, Dt.H)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const tt = this.initBoxWriter ?? this.boxWriter;
          (0, Dt.H)(tt), this.formatOptions.onMoov && tt.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const jt = gt(this);
          if (tt.writeBox(jt), this.formatOptions.onMoov) {
            const {
              data: jt,
              start: bt
            } = tt.writer.stopTrackingWrites();
            this.formatOptions.onMoov(jt, bt)
          }
          if (this.isCmaf) {
            (0, Dt.H)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new Rt(this.writer);
            const tt = this.boxWriter.measureBox(Zt()),
              jt = this.boxWriter.measureBox(Pt(this, 0));
            this.segmentHeaderSize = tt + jt, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, Dt.H)(this.writer), (0, Dt.H)(this.boxWriter);
        const jt = this.trackDatas.filter((tt => tt.currentChunk));
        if (0 === jt.length) return void(tt && await this.writer.flush());
        const bt = this.nextFragmentNumber++,
          dt = mj(bt, jt),
          qt = this.writer.getPos(),
          Kt = qt + this.boxWriter.measureBox(dt);
        let Wt = Kt + 8,
          Qt = 1 / 0;
        for (let It = 0; It < jt.length; It++) {
          const tt = jt[It];
          (0, Dt.H)(tt.currentChunk), (0, Dt.H)(null !== tt.startTimestampOffset), tt.currentChunk.offset = Wt, tt.currentChunk.moofOffset = qt, tt.currentChunk.trafIndex = It, tt.currentChunk.startTimestamp -= tt.startTimestampOffset;
          for (const jt of tt.currentChunk.samples) Wt += jt.size, jt.timestamp -= tt.startTimestampOffset, jt.decodeTimestamp -= tt.startTimestampOffset;
          Qt = Math.min(Qt, tt.currentChunk.startTimestamp)
        }
        const Ct = Wt - Kt,
          Jt = Ct >= 2 ** 32;
        if (Jt)
          for (const Dt of jt) Dt.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const Vt = mj(bt, jt);
        if (this.boxWriter.writeBox(Vt), this.formatOptions.onMoof) {
          const {
            data: tt,
            start: jt
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(tt, jt, Qt)
        }(0, Dt.H)(this.writer.getPos() === Kt), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const pt = ut(Jt);
        pt.size = Ct, this.boxWriter.writeBox(pt), this.writer.seek(Kt + (Jt ? 16 : 8));
        for (const Dt of jt)
          for (const tt of Dt.currentChunk.samples) this.writer.write(tt.data), tt.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: tt,
            start: jt
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(tt, jt)
        }
        for (const Dt of jt) Dt.finalizedChunks.push(Dt.currentChunk), this.finalizedChunks.push(Dt.currentChunk), Dt.currentChunk = null;
        tt && await this.writer.flush()
      }
      async registerSampleFastStartReserve(tt, jt) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(tt, jt)) : tt.sampleQueue.push(jt)
      }
      async createFastStartReserveMdat() {
        (0, Dt.H)(this.writer), (0, Dt.H)(this.boxWriter), this.ensureOneEnabledTrack();
        const tt = gt(this),
          jt = this.boxWriter.measureBox(tt) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, Dt.H)(null !== this.ftypSize), this.writer.seek(this.ftypSize + jt), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = ut(!0), this.boxWriter.writeBox(this.mdat);
        for (const bt of this.trackDatas) {
          for (const tt of bt.sampleQueue) await this.addSampleToTrack(bt, tt);
          bt.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, Dt.H)("reserve" === this.fastStart);
        let tt = 0;
        for (const jt of this.trackDatas) {
          const bt = jt.track.metadata.maximumPacketCount;
          (0, Dt.H)(void 0 !== bt), tt += 8 * Math.ceil(2 / 3 * bt), tt += 4 * bt, tt += 8 * Math.ceil(2 / 3 * bt), tt += 12 * Math.ceil(2 / 3 * bt), tt += 4 * bt, tt += 8 * bt
        }
        return tt
      }
      async onTrackClose(tt) {
        const jt = await this.mutex.acquire(),
          bt = this.trackDatas.find((jt => jt.track === tt));
        bt && (bt.closed = !0, "subtitle" === bt.type && "webvtt" === tt.source._codec && await this.processWebVTTCues(bt, 1 / 0), this.processTimestamps(bt)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), jt()
      }
      ensureOneEnabledTrack() {
        for (const tt of ["video", "audio", "subtitle"]) {
          const jt = this.trackDatas.filter((jt => jt.type === tt));
          if (0 === jt.length) continue;
          if (!jt.some((tt => !1 !== tt.track.metadata.disposition?.default))) {
            const tt = jt[0];
            tt.track.metadata.disposition = {
              ...tt.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, Dt.H)(this.isFragmented);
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
        for (const bt of this.trackDatas) bt.closed = !0, "subtitle" === bt.type && "webvtt" === bt.track.source._codec && await this.processWebVTTCues(bt, 1 / 0), this.processTimestamps(bt);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const bt of this.trackDatas) {
            await this.finalizeCurrentChunk(bt);
            const tt = Ib(bt);
            if (tt > 0) {
              let jt = 0;
              for (const tt of bt.samples) jt += tt.size;
              bt.avgBitrate = Math.round(8 * jt / tt)
            } else bt.avgBitrate = 0;
            let jt = 0,
              dt = 0,
              qt = 0;
            for (let Kt = 0; Kt < bt.samples.length; Kt++) {
              const tt = bt.samples[Kt];
              for (dt += tt.size; tt.decodeTimestamp - bt.samples[jt].decodeTimestamp >= 1;) dt -= bt.samples[jt].size, jt++;
              qt = Math.max(qt, dt)
            }
            if (bt.maxBitrate = 8 * qt, null !== bt.startTimestampOffset)
              for (let Kt = 0; Kt < bt.samples.length; Kt++) {
                const tt = bt.samples[Kt];
                tt.timestamp -= bt.startTimestampOffset, tt.decodeTimestamp -= bt.startTimestampOffset
              }
          }
        if ((0, Dt.H)(this.writer), (0, Dt.H)(this.boxWriter), "in-memory" === this.fastStart) {
          let tt;
          this.mdat = ut(!1);
          for (let bt = 0; bt < 2; bt++) {
            const jt = gt(this),
              bt = this.boxWriter.measureBox(jt);
            tt = this.boxWriter.measureBox(this.mdat);
            let dt = this.writer.getPos() + bt + tt;
            for (const qt of this.finalizedChunks) {
              qt.offset = dt;
              for (const {
                  data: jt
                }
                of qt.samples)(0, Dt.H)(jt), dt += jt.byteLength, tt += jt.byteLength
            }
            if (dt < 2 ** 32) break;
            tt >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const jt = gt(this);
          if (this.boxWriter.writeBox(jt), this.formatOptions.onMoov) {
            const {
              data: tt,
              start: jt
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(tt, jt)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = tt, this.boxWriter.writeBox(this.mdat);
          for (const bt of this.finalizedChunks)
            for (const tt of bt.samples)(0, Dt.H)(tt.data), this.writer.write(tt.data), tt.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: tt,
              start: jt
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(tt, jt)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const tt = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(Zt()), this.boxWriter.writeBox(Pt(this, tt))
          } else {
            const tt = this.writer.getPos(),
              bt = (jt = this.trackDatas, xt("mfra", void 0, [...jt.map(Pj), uj()]));
            this.boxWriter.writeBox(bt);
            const dt = this.writer.getPos() - tt;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(dt)
          }
        else {
          (0, Dt.H)(this.mdat);
          const tt = this.boxWriter.offsets.get(this.mdat);
          (0, Dt.H)(void 0 !== tt);
          const jt = this.writer.getPos() - tt;
          if (this.mdat.size = jt, this.mdat.largeSize = jt >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: tt,
              start: jt
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(tt, jt)
          }
          const bt = gt(this);
          if ("reserve" === this.fastStart) {
            (0, Dt.H)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(bt);
            const tt = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: tt
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(bt);
          if (this.formatOptions.onMoov) {
            const {
              data: tt,
              start: jt
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(tt, jt)
          }
        }
        var jt;
        tt()
      }
    }
    class nb {
      constructor(tt) {
        this.value = tt
      }
    }
    class ob {
      constructor(tt) {
        this.value = tt
      }
    }
    class rb {
      constructor(tt) {
        this.value = tt
      }
    }
    class ib {
      constructor(tt) {
        this.value = tt
      }
    }
    var Rb;
    ! function(tt) {
      tt[tt.EBML = 440786851] = "EBML", tt[tt.EBMLVersion = 17030] = "EBMLVersion", tt[tt.EBMLReadVersion = 17143] = "EBMLReadVersion", tt[tt.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", tt[tt.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", tt[tt.DocType = 17026] = "DocType", tt[tt.DocTypeVersion = 17031] = "DocTypeVersion", tt[tt.DocTypeReadVersion = 17029] = "DocTypeReadVersion", tt[tt.Void = 236] = "Void", tt[tt.Segment = 408125543] = "Segment", tt[tt.SeekHead = 290298740] = "SeekHead", tt[tt.Seek = 19899] = "Seek", tt[tt.SeekID = 21419] = "SeekID", tt[tt.SeekPosition = 21420] = "SeekPosition", tt[tt.Duration = 17545] = "Duration", tt[tt.Info = 357149030] = "Info", tt[tt.TimestampScale = 2807729] = "TimestampScale", tt[tt.MuxingApp = 19840] = "MuxingApp", tt[tt.WritingApp = 22337] = "WritingApp", tt[tt.Tracks = 374648427] = "Tracks", tt[tt.TrackEntry = 174] = "TrackEntry", tt[tt.TrackNumber = 215] = "TrackNumber", tt[tt.TrackUID = 29637] = "TrackUID", tt[tt.TrackType = 131] = "TrackType", tt[tt.FlagEnabled = 185] = "FlagEnabled", tt[tt.FlagDefault = 136] = "FlagDefault", tt[tt.FlagForced = 21930] = "FlagForced", tt[tt.FlagOriginal = 21934] = "FlagOriginal", tt[tt.FlagHearingImpaired = 21931] = "FlagHearingImpaired", tt[tt.FlagVisualImpaired = 21932] = "FlagVisualImpaired", tt[tt.FlagCommentary = 21935] = "FlagCommentary", tt[tt.FlagLacing = 156] = "FlagLacing", tt[tt.Name = 21358] = "Name", tt[tt.Language = 2274716] = "Language", tt[tt.LanguageBCP47 = 2274717] = "LanguageBCP47", tt[tt.CodecID = 134] = "CodecID", tt[tt.CodecPrivate = 25506] = "CodecPrivate", tt[tt.CodecDelay = 22186] = "CodecDelay", tt[tt.SeekPreRoll = 22203] = "SeekPreRoll", tt[tt.DefaultDuration = 2352003] = "DefaultDuration", tt[tt.Video = 224] = "Video", tt[tt.PixelWidth = 176] = "PixelWidth", tt[tt.PixelHeight = 186] = "PixelHeight", tt[tt.DisplayWidth = 21680] = "DisplayWidth", tt[tt.DisplayHeight = 21690] = "DisplayHeight", tt[tt.DisplayUnit = 21682] = "DisplayUnit", tt[tt.AlphaMode = 21440] = "AlphaMode", tt[tt.Audio = 225] = "Audio", tt[tt.SamplingFrequency = 181] = "SamplingFrequency", tt[tt.Channels = 159] = "Channels", tt[tt.BitDepth = 25188] = "BitDepth", tt[tt.SimpleBlock = 163] = "SimpleBlock", tt[tt.BlockGroup = 160] = "BlockGroup", tt[tt.Block = 161] = "Block", tt[tt.BlockAdditions = 30113] = "BlockAdditions", tt[tt.BlockMore = 166] = "BlockMore", tt[tt.BlockAdditional = 165] = "BlockAdditional", tt[tt.BlockAddID = 238] = "BlockAddID", tt[tt.BlockDuration = 155] = "BlockDuration", tt[tt.ReferenceBlock = 251] = "ReferenceBlock", tt[tt.Cluster = 524531317] = "Cluster", tt[tt.Timestamp = 231] = "Timestamp", tt[tt.Cues = 475249515] = "Cues", tt[tt.CuePoint = 187] = "CuePoint", tt[tt.CueTime = 179] = "CueTime", tt[tt.CueTrackPositions = 183] = "CueTrackPositions", tt[tt.CueTrack = 247] = "CueTrack", tt[tt.CueClusterPosition = 241] = "CueClusterPosition", tt[tt.Colour = 21936] = "Colour", tt[tt.MatrixCoefficients = 21937] = "MatrixCoefficients", tt[tt.TransferCharacteristics = 21946] = "TransferCharacteristics", tt[tt.Primaries = 21947] = "Primaries", tt[tt.Range = 21945] = "Range", tt[tt.Projection = 30320] = "Projection", tt[tt.ProjectionType = 30321] = "ProjectionType", tt[tt.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", tt[tt.ProjectionPosePitch = 30324] = "ProjectionPosePitch", tt[tt.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", tt[tt.Attachments = 423732329] = "Attachments", tt[tt.AttachedFile = 24999] = "AttachedFile", tt[tt.FileDescription = 18046] = "FileDescription", tt[tt.FileName = 18030] = "FileName", tt[tt.FileMediaType = 18016] = "FileMediaType", tt[tt.FileData = 18012] = "FileData", tt[tt.FileUID = 18094] = "FileUID", tt[tt.Chapters = 272869232] = "Chapters", tt[tt.Tags = 307544935] = "Tags", tt[tt.Tag = 29555] = "Tag", tt[tt.Targets = 25536] = "Targets", tt[tt.TargetTypeValue = 26826] = "TargetTypeValue", tt[tt.TargetType = 25546] = "TargetType", tt[tt.TagTrackUID = 25541] = "TagTrackUID", tt[tt.TagEditionUID = 25545] = "TagEditionUID", tt[tt.TagChapterUID = 25540] = "TagChapterUID", tt[tt.TagAttachmentUID = 25542] = "TagAttachmentUID", tt[tt.SimpleTag = 26568] = "SimpleTag", tt[tt.TagName = 17827] = "TagName", tt[tt.TagLanguage = 17530] = "TagLanguage", tt[tt.TagString = 17543] = "TagString", tt[tt.TagBinary = 17541] = "TagBinary", tt[tt.ContentEncodings = 28032] = "ContentEncodings", tt[tt.ContentEncoding = 25152] = "ContentEncoding", tt[tt.ContentEncodingOrder = 20529] = "ContentEncodingOrder", tt[tt.ContentEncodingScope = 20530] = "ContentEncodingScope", tt[tt.ContentCompression = 20532] = "ContentCompression", tt[tt.ContentCompAlgo = 16980] = "ContentCompAlgo", tt[tt.ContentCompSettings = 16981] = "ContentCompSettings", tt[tt.ContentEncryption = 20533] = "ContentEncryption"
    }(Rb || (Rb = {}));
    Rb.EBML, Rb.Segment, Rb.SeekHead, Rb.Info, Rb.Cluster, Rb.Tracks, Rb.Cues, Rb.Attachments, Rb.Chapters, Rb.Tags;
    const zb = tt => tt < 256 ? 1 : tt < 65536 ? 2 : tt < 1 << 24 ? 3 : tt < 2 ** 32 ? 4 : tt < 2 ** 40 ? 5 : 6,
      lb = tt => tt < 256n ? 1 : tt < 65536n ? 2 : tt < 1n << 24n ? 3 : tt < 1n << 32n ? 4 : tt < 1n << 40n ? 5 : tt < 1n << 48n ? 6 : tt < 1n << 56n ? 7 : 8,
      Bb = tt => tt >= -64 && tt < 64 ? 1 : tt >= -8192 && tt < 8192 ? 2 : tt >= -1048576 && tt < 1 << 20 ? 3 : tt >= -(1 << 27) && tt < 1 << 27 ? 4 : tt >= -(2 ** 34) && tt < 2 ** 34 ? 5 : 6;
    class Yb {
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
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zb(tt),
          bt = 0;
        switch (jt) {
          case 6:
            this.helperView.setUint8(bt++, tt / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(bt++, tt / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(bt++, tt >> 24);
          case 3:
            this.helperView.setUint8(bt++, tt >> 16);
          case 2:
            this.helperView.setUint8(bt++, tt >> 8);
          case 1:
            this.helperView.setUint8(bt++, tt);
            break;
          default:
            throw new Error("Bad unsigned int size " + jt)
        }
        this.writer.write(this.helper.subarray(0, bt))
      }
      writeUnsignedBigInt(tt) {
        let jt = 0;
        for (let bt = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lb(tt)) - 1; bt >= 0; bt--) this.helperView.setUint8(jt++, Number(tt >> BigInt(8 * bt) & 0xffn));
        this.writer.write(this.helper.subarray(0, jt))
      }
      writeSignedInt(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bb(tt);
        tt < 0 && (tt += 2 ** (8 * jt)), this.writeUnsignedInt(tt, jt)
      }
      writeVarInt(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (tt => {
            if (tt < 127) return 1;
            if (tt < 16383) return 2;
            if (tt < 2097151) return 3;
            if (tt < 268435455) return 4;
            if (tt < 2 ** 35 - 1) return 5;
            if (tt < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + tt)
          })(tt),
          bt = 0;
        switch (jt) {
          case 1:
            this.helperView.setUint8(bt++, 128 | tt);
            break;
          case 2:
            this.helperView.setUint8(bt++, 64 | tt >> 8), this.helperView.setUint8(bt++, tt);
            break;
          case 3:
            this.helperView.setUint8(bt++, 32 | tt >> 16), this.helperView.setUint8(bt++, tt >> 8), this.helperView.setUint8(bt++, tt);
            break;
          case 4:
            this.helperView.setUint8(bt++, 16 | tt >> 24), this.helperView.setUint8(bt++, tt >> 16), this.helperView.setUint8(bt++, tt >> 8), this.helperView.setUint8(bt++, tt);
            break;
          case 5:
            this.helperView.setUint8(bt++, 8 | tt / 2 ** 32 & 7), this.helperView.setUint8(bt++, tt >> 24), this.helperView.setUint8(bt++, tt >> 16), this.helperView.setUint8(bt++, tt >> 8), this.helperView.setUint8(bt++, tt);
            break;
          case 6:
            this.helperView.setUint8(bt++, 4 | tt / 2 ** 40 & 3), this.helperView.setUint8(bt++, tt / 2 ** 32 | 0), this.helperView.setUint8(bt++, tt >> 24), this.helperView.setUint8(bt++, tt >> 16), this.helperView.setUint8(bt++, tt >> 8), this.helperView.setUint8(bt++, tt);
            break;
          default:
            throw new Error("Bad EBML varint size " + jt)
        }
        this.writer.write(this.helper.subarray(0, bt))
      }
      writeAsciiString(tt) {
        this.writer.write(new Uint8Array(tt.split("").map((tt => tt.charCodeAt(0)))))
      }
      writeEBML(tt) {
        if (null !== tt)
          if (tt instanceof Uint8Array) this.writer.write(tt);
          else if (Array.isArray(tt))
          for (const jt of tt) this.writeEBML(jt);
        else if (this.offsets.set(tt, this.writer.getPos()), this.writeUnsignedInt(tt.id), Array.isArray(tt.data)) {
          const jt = this.writer.getPos(),
            bt = -1 === tt.size ? 1 : tt.size ?? 4; - 1 === tt.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + bt);
          const dt = this.writer.getPos();
          if (this.dataOffsets.set(tt, dt), this.writeEBML(tt.data), -1 !== tt.size) {
            const tt = this.writer.getPos() - dt,
              qt = this.writer.getPos();
            this.writer.seek(jt), this.writeVarInt(tt, bt), this.writer.seek(qt)
          }
        } else if ("number" === typeof tt.data) {
          const jt = tt.size ?? zb(tt.data);
          this.writeVarInt(jt), this.writeUnsignedInt(tt.data, jt)
        } else if ("bigint" === typeof tt.data) {
          const jt = tt.size ?? lb(tt.data);
          this.writeVarInt(jt), this.writeUnsignedBigInt(tt.data, jt)
        } else if ("string" === typeof tt.data) this.writeVarInt(tt.data.length), this.writeAsciiString(tt.data);
        else if (tt.data instanceof Uint8Array) this.writeVarInt(tt.data.byteLength, tt.size), this.writer.write(tt.data);
        else if (tt.data instanceof nb) this.writeVarInt(4), this.writeFloat32(tt.data.value);
        else if (tt.data instanceof ob) this.writeVarInt(8), this.writeFloat64(tt.data.value);
        else if (tt.data instanceof rb) {
          const jt = tt.size ?? Bb(tt.data.value);
          this.writeVarInt(jt), this.writeSignedInt(tt.data.value, jt)
        } else if (tt.data instanceof ib) {
          const jt = Dt.Qc.encode(tt.data.value);
          this.writeVarInt(jt.length), this.writer.write(jt)
        } else(0, Dt.G)(tt.data)
      }
    }
    const Nb = {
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
    const vb = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class Ob extends Tt {
      constructor(tt, jt) {
        super(tt), this.trackDatas = [], this.allTracksKnown = (0, Dt.lc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = jt
      }
      async start() {
        const tt = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new Yb(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const jt of this.output.tracks) jt.isVideoTrack() && jt.metadata.decoderConfig ? this.getVideoTrackData(jt, jt.metadata.primingPacket ?? null, {
          decoderConfig: jt.metadata.decoderConfig
        }) : jt.isAudioTrack() && jt.metadata.decoderConfig && this.getAudioTrackData(jt, jt.metadata.primingPacket ?? null, {
          decoderConfig: jt.metadata.decoderConfig
        });
        tt()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const tt = {
          id: Rb.EBML,
          data: [{
            id: Rb.EBMLVersion,
            data: 1
          }, {
            id: Rb.EBMLReadVersion,
            data: 1
          }, {
            id: Rb.EBMLMaxIDLength,
            data: 4
          }, {
            id: Rb.EBMLMaxSizeLength,
            data: 8
          }, {
            id: Rb.DocType,
            data: this.format instanceof Zb ? "webm" : "matroska"
          }, {
            id: Rb.DocTypeVersion,
            data: 4
          }, {
            id: Rb.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(tt), this.format._options.onEbmlHeader) {
          const {
            data: tt,
            start: jt
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(tt, jt)
        }
      }
      maybeCreateSeekHead(tt) {
        if (this.format._options.appendOnly) return;
        const jt = new Uint8Array([28, 83, 187, 107]),
          bt = new Uint8Array([21, 73, 169, 102]),
          dt = new Uint8Array([22, 84, 174, 107]),
          qt = new Uint8Array([25, 65, 164, 105]),
          Kt = new Uint8Array([18, 84, 195, 103]),
          Wt = {
            id: Rb.SeekHead,
            data: [{
              id: Rb.Seek,
              data: [{
                id: Rb.SeekID,
                data: bt
              }, {
                id: Rb.SeekPosition,
                size: 5,
                data: tt ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: Rb.Seek,
              data: [{
                id: Rb.SeekID,
                data: dt
              }, {
                id: Rb.SeekPosition,
                size: 5,
                data: tt ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: Rb.Seek,
              data: [{
                id: Rb.SeekID,
                data: qt
              }, {
                id: Rb.SeekPosition,
                size: 5,
                data: tt ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: Rb.Seek,
              data: [{
                id: Rb.SeekID,
                data: Kt
              }, {
                id: Rb.SeekPosition,
                size: 5,
                data: tt ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: Rb.Seek,
              data: [{
                id: Rb.SeekID,
                data: jt
              }, {
                id: Rb.SeekPosition,
                size: 5,
                data: tt ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = Wt
      }
      createSegmentInfo() {
        const tt = {
          id: Rb.Duration,
          data: new ob(0)
        };
        this.segmentDuration = tt;
        const jt = {
          id: Rb.Info,
          data: [{
            id: Rb.TimestampScale,
            data: 1e6
          }, {
            id: Rb.MuxingApp,
            data: it.c
          }, {
            id: Rb.WritingApp,
            data: it.c
          }, this.format._options.appendOnly ? null : tt]
        };
        this.segmentInfo = jt
      }
      createTracks() {
        const tt = {
          id: Rb.Tracks,
          data: []
        };
        this.tracksElement = tt;
        for (const jt of this.trackDatas) {
          let bt = Nb[jt.track.source._codec];
          (0, Dt.H)(bt), "audio" === jt.type && "dts" === jt.track.source._codec && ("dtse" === jt.info.decoderConfig.codec ? bt = "A_DTS/EXPRESS" : "dtsl" === jt.info.decoderConfig.codec && (bt = "A_DTS/LOSSLESS"));
          let dt = 0;
          if ("audio" === jt.type && "opus" === jt.track.source._codec) {
            dt = 8e7;
            const tt = jt.info.decoderConfig.description;
            if (tt) {
              const jt = (0, Dt.Yc)(tt),
                bt = (0, nt.ib)(jt);
              dt = Math.round(bt.preSkip / qt.i * 1e9)
            }
          }
          tt.data.push({
            id: Rb.TrackEntry,
            data: [{
              id: Rb.TrackNumber,
              data: jt.track.id
            }, {
              id: Rb.TrackUID,
              data: jt.track.id
            }, {
              id: Rb.TrackType,
              data: vb[jt.type]
            }, !1 === jt.track.metadata.disposition?.default ? {
              id: Rb.FlagDefault,
              data: 0
            } : null, jt.track.metadata.disposition?.forced ? {
              id: Rb.FlagForced,
              data: 1
            } : null, jt.track.metadata.disposition?.hearingImpaired ? {
              id: Rb.FlagHearingImpaired,
              data: 1
            } : null, jt.track.metadata.disposition?.visuallyImpaired ? {
              id: Rb.FlagVisualImpaired,
              data: 1
            } : null, jt.track.metadata.disposition?.original ? {
              id: Rb.FlagOriginal,
              data: 1
            } : null, jt.track.metadata.disposition?.commentary ? {
              id: Rb.FlagCommentary,
              data: 1
            } : null, {
              id: Rb.FlagLacing,
              data: 0
            }, {
              id: Rb.Language,
              data: jt.track.metadata.languageCode ?? Dt.A
            }, {
              id: Rb.CodecID,
              data: bt
            }, jt.codecPrivate ? {
              id: Rb.CodecPrivate,
              data: (0, Dt.Yc)(jt.codecPrivate)
            } : null, dt > 0 ? {
              id: Rb.SeekPreRoll,
              data: dt
            } : null, void 0 !== jt.track.metadata.name ? {
              id: Rb.Name,
              data: new ib(jt.track.metadata.name)
            } : null, "video" === jt.type ? this.videoSpecificTrackInfo(jt) : null, "audio" === jt.type ? this.audioSpecificTrackInfo(jt) : null, "subtitle" === jt.type ? this.subtitleSpecificTrackInfo(jt) : null]
          })
        }
      }
      videoSpecificTrackInfo(tt) {
        const {
          frameRate: jt,
          transformationMatrix: bt
        } = tt.track.metadata, dt = [jt ? {
          id: Rb.DefaultDuration,
          data: 1e9 / jt
        } : null];
        let qt, Kt, Wt;
        if (bt) {
          qt = (0, Dt.bb)(bt);
          const tt = (0, Dt.dc)((0, Dt.uc)(-qt), bt);
          Kt = Math.sign(tt[0]), Wt = Math.sign(tt[4]), -1 === Wt && (Wt = 1, Kt = -Kt, qt = (0, Dt.gc)(qt + 180))
        } else qt = tt.track.metadata.rotation ?? 0, Kt = tt.track.metadata.flip ? -1 : 1, Wt = 1;
        const Qt = qt ? (0, Dt.gc)(-1 === Kt ? qt : -qt) : 0,
          Ct = Math.round(Math.acos(Kt) * Dt.o),
          Jt = Math.round(Math.acos(Wt) * Dt.o),
          Vt = !!tt.info.aspectRatio && tt.info.aspectRatio.num * tt.info.height !== tt.info.aspectRatio.den * tt.info.width,
          pt = tt.info.decoderConfig.colorSpace,
          It = {
            id: Rb.Video,
            data: [{
              id: Rb.PixelWidth,
              data: tt.info.width
            }, {
              id: Rb.PixelHeight,
              data: tt.info.height
            }, Vt ? {
              id: Rb.DisplayWidth,
              data: tt.info.aspectRatio.num
            } : null, Vt ? {
              id: Rb.DisplayHeight,
              data: tt.info.aspectRatio.den
            } : null, Vt ? {
              id: Rb.DisplayUnit,
              data: 3
            } : null, tt.info.alphaMode ? {
              id: Rb.AlphaMode,
              data: 1
            } : null, (0, Dt.W)(pt) ? null : {
              id: Rb.Colour,
              data: [{
                id: Rb.MatrixCoefficients,
                data: null != pt?.matrix ? Dt.n[pt.matrix] : 2
              }, {
                id: Rb.TransferCharacteristics,
                data: null != pt?.transfer ? Dt.s[pt.transfer] : 2
              }, {
                id: Rb.Primaries,
                data: null != pt?.primaries ? Dt.g[pt.primaries] : 2
              }, {
                id: Rb.Range,
                data: null != pt?.fullRange ? pt.fullRange ? 2 : 1 : 0
              }]
            }, Qt || Ct || Jt ? {
              id: Rb.Projection,
              data: [{
                id: Rb.ProjectionType,
                data: 0
              }, Ct ? {
                id: Rb.ProjectionPoseYaw,
                data: new nb(Ct)
              } : null, Jt ? {
                id: Rb.ProjectionPosePitch,
                data: new nb(Jt)
              } : null, Qt ? {
                id: Rb.ProjectionPoseRoll,
                data: new nb((Qt + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return dt.push(It), dt
      }
      audioSpecificTrackInfo(tt) {
        const jt = qt.j.includes(tt.track.source._codec) ? (0, qt.N)(tt.track.source._codec) : null;
        return [{
          id: Rb.Audio,
          data: [{
            id: Rb.SamplingFrequency,
            data: new nb(tt.info.sampleRate)
          }, {
            id: Rb.Channels,
            data: tt.info.numberOfChannels
          }, jt ? {
            id: Rb.BitDepth,
            data: 8 * jt.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(tt) {
        return []
      }
      maybeCreateTags() {
        const tt = [],
          jt = (jt, bt) => {
            tt.push({
              id: Rb.SimpleTag,
              data: [{
                id: Rb.TagName,
                data: new ib(jt)
              }, "string" === typeof bt ? {
                id: Rb.TagString,
                data: new ib(bt)
              } : {
                id: Rb.TagBinary,
                data: bt
              }]
            })
          },
          bt = this.output._metadataTags,
          dt = new Set;
        for (const {
            key: qt,
            value: Kt
          }
          of(0, Dt.Ub)(bt)) switch (qt) {
          case "title":
            jt("TITLE", Kt), dt.add("TITLE");
            break;
          case "description":
            jt("DESCRIPTION", Kt), dt.add("DESCRIPTION");
            break;
          case "artist":
            jt("ARTIST", Kt), dt.add("ARTIST");
            break;
          case "album":
            jt("ALBUM", Kt), dt.add("ALBUM");
            break;
          case "albumArtist":
            jt("ALBUM_ARTIST", Kt), dt.add("ALBUM_ARTIST");
            break;
          case "genre":
            jt("GENRE", Kt), dt.add("GENRE");
            break;
          case "beatsPerMinute":
            jt("BPM", Kt.toString()), dt.add("BPM");
            break;
          case "comment":
            jt("COMMENT", Kt), dt.add("COMMENT");
            break;
          case "lyrics":
            jt("LYRICS", Kt), dt.add("LYRICS");
            break;
          case "date":
            jt("DATE", Kt.toISOString().slice(0, 10)), dt.add("DATE");
            break;
          case "trackNumber":
            jt("PART_NUMBER", void 0 !== bt.tracksTotal ? `${Kt}/${bt.tracksTotal}` : Kt.toString()), dt.add("PART_NUMBER");
            break;
          case "discNumber":
            jt("DISC", void 0 !== bt.discsTotal ? `${Kt}/${bt.discsTotal}` : Kt.toString()), dt.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, Dt.G)(qt)
        }
        if (bt.raw)
          for (const qt in bt.raw) {
            const tt = bt.raw[qt];
            null == tt || dt.has(qt) || ("string" === typeof tt || tt instanceof Uint8Array) && jt(qt, tt)
          }
        0 !== tt.length && (this.tagsElement = {
          id: Rb.Tags,
          data: [{
            id: Rb.Tag,
            data: [{
              id: Rb.Targets,
              data: [{
                id: Rb.TargetTypeValue,
                data: 50
              }, {
                id: Rb.TargetType,
                data: "MOVIE"
              }]
            }, ...tt]
          }]
        })
      }
      maybeCreateAttachments() {
        const tt = this.output._metadataTags,
          jt = [],
          bt = new Set,
          dt = tt.images ?? [];
        for (const qt of dt) {
          let tt, dt = qt.name;
          if (void 0 === dt) {
            dt = ("coverFront" === qt.kind ? "cover" : "coverBack" === qt.kind ? "back" : "image") + ((0, Dt.nb)(qt.mimeType) ?? "")
          }
          for (;;) {
            tt = 0n;
            for (let jt = 0; jt < 8; jt++) tt <<= 8n, tt |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== tt && !bt.has(tt)) break
          }
          bt.add(tt), jt.push({
            id: Rb.AttachedFile,
            data: [void 0 !== qt.description ? {
              id: Rb.FileDescription,
              data: new ib(qt.description)
            } : null, {
              id: Rb.FileName,
              data: new ib(dt)
            }, {
              id: Rb.FileMediaType,
              data: qt.mimeType
            }, {
              id: Rb.FileData,
              data: qt.data
            }, {
              id: Rb.FileUID,
              data: tt
            }]
          })
        }
        for (const [qt, Kt] of Object.entries(tt.raw ?? {})) {
          if (!(Kt instanceof It.d)) continue;
          /^\d+$/.test(qt) && (dt.find((tt => tt.mimeType === Kt.mimeType && (0, Dt.ad)(tt.data, Kt.data))) || jt.push({
            id: Rb.AttachedFile,
            data: [void 0 !== Kt.description ? {
              id: Rb.FileDescription,
              data: new ib(Kt.description)
            } : null, {
              id: Rb.FileName,
              data: new ib(Kt.name ?? "")
            }, {
              id: Rb.FileMediaType,
              data: Kt.mimeType ?? ""
            }, {
              id: Rb.FileData,
              data: Kt.data
            }, {
              id: Rb.FileUID,
              data: BigInt(qt)
            }]
          }))
        }
        0 !== jt.length && (this.attachmentsElement = {
          id: Rb.Attachments,
          data: jt
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const tt = {
          id: Rb.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = tt, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(tt), this.format._options.onSegmentHeader) {
          const {
            data: tt,
            start: jt
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(tt, jt)
        }
      }
      createCues() {
        this.cues = {
          id: Rb.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, Dt.H)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const tt of this.output.tracks)
          if (!tt.source._closed && !this.trackDatas.some((jt => jt.track === tt))) return !1;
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
          let jt = (tt.hasVideo ? "video/" : tt.hasAudio ? "audio/" : "application/") + (tt.isWebM ? "webm" : "x-matroska");
          tt.codecStrings.length > 0 && (jt += `; codecs="${[...new Set(tt.codecStrings.filter(Boolean))].join(", ")}"`);
          return jt
        })({
          isWebM: this.format instanceof Zb,
          hasVideo: this.trackDatas.some((tt => "video" === tt.type)),
          hasAudio: this.trackDatas.some((tt => "audio" === tt.type)),
          codecStrings: tt
        })
      }
      getVideoTrackData(tt, jt, bt) {
        const dt = this.trackDatas.find((jt => jt.track === tt));
        if (dt) return dt;
        (0, qt.W)(bt, tt.source._codec), (0, Dt.H)(bt), (0, Dt.H)(bt.decoderConfig), (0, Dt.H)(void 0 !== bt.decoderConfig.codedWidth), (0, Dt.H)(void 0 !== bt.decoderConfig.codedHeight);
        const Kt = bt.decoderConfig.displayAspectWidth,
          Wt = bt.decoderConfig.displayAspectHeight,
          Qt = void 0 === Kt || void 0 === Wt ? null : (0, Dt.Nc)({
            num: Kt,
            den: Wt
          }),
          Ct = {
            track: tt,
            type: "video",
            info: {
              width: bt.decoderConfig.codedWidth,
              height: bt.decoderConfig.codedHeight,
              aspectRatio: Qt,
              decoderConfig: bt.decoderConfig,
              alphaMode: tt.metadata.canBeTransparent || (jt ? !!jt.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: bt.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === tt.source._codec ? Ct.codecPrivate = new Uint8Array((0, qt.F)(Ct.info.decoderConfig.codec)) : "av1" === tt.source._codec ? Ct.codecPrivate = new Uint8Array((0, qt.D)(Ct.info.decoderConfig.codec)) : "prores" === tt.source._codec && (Ct.codecPrivate = Dt.Qc.encode(bt.decoderConfig.codec)), this.trackDatas.push(Ct), this.trackDatas.sort(((tt, jt) => tt.track.id - jt.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Ct
      }
      getAudioTrackData(tt, jt, bt) {
        const Kt = this.trackDatas.find((jt => jt.track === tt));
        if (Kt) return Kt;
        (0, qt.R)(bt, tt.source._codec), (0, Dt.H)(bt), (0, Dt.H)(bt.decoderConfig);
        const Wt = {
          ...bt.decoderConfig
        };
        let Ct = !1;
        if ("aac" === tt.source._codec && !Wt.description) {
          if (!jt) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const tt = Cb(Qt.tempFromBytes(jt.data));
          if (!tt) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const bt = dt.f[tt.samplingFrequencyIndex],
            qt = dt.b[tt.channelConfiguration];
          if (void 0 === bt || void 0 === qt) throw new Error("Invalid ADTS frame header.");
          Wt.description = (0, dt.j)({
            objectType: tt.objectType,
            outputSampleRate: bt,
            outputNumberOfChannels: qt
          }), Ct = !0
        }
        const Jt = {
          track: tt,
          type: "audio",
          info: {
            numberOfChannels: bt.decoderConfig.numberOfChannels,
            sampleRate: bt.decoderConfig.sampleRate,
            decoderConfig: Wt,
            requiresAdtsStripping: Ct
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: Wt.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(Jt), this.trackDatas.sort(((tt, jt) => tt.track.id - jt.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Jt
      }
      getSubtitleTrackData(tt, jt) {
        const bt = this.trackDatas.find((jt => jt.track === tt));
        if (bt) return bt;
        (0, qt.V)(jt), (0, Dt.H)(jt), (0, Dt.H)(jt.config);
        const dt = {
          track: tt,
          type: "subtitle",
          info: {
            config: jt.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: Dt.Qc.encode(jt.config.description),
          closed: !1
        };
        return this.trackDatas.push(dt), this.trackDatas.sort(((tt, jt) => tt.track.id - jt.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), dt
      }
      async addEncodedVideoPacket(tt, jt, bt) {
        const dt = await this.mutex.acquire();
        try {
          const dt = this.getVideoTrackData(tt, jt, bt);
          dt.info.alphaMode ??= !!jt.sideData.alpha;
          let qt = jt.data;
          if ("prores" === tt.source._codec) {
            if (qt.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            qt = qt.subarray(8)
          }
          const Kt = "key" === jt.type;
          this.validateTimestamp(dt.track, jt.timestamp, Kt);
          let Wt = jt.timestamp,
            Qt = jt.duration;
          void 0 !== tt.metadata.frameRate && (Wt = (0, Dt.xc)(Wt, tt.metadata.frameRate), Qt = (0, Dt.xc)(Qt, tt.metadata.frameRate));
          const Ct = dt.info.alphaMode ? jt.sideData.alpha ?? null : null,
            Jt = this.createInternalChunk(qt, Wt, Qt, jt.type, Ct);
          "vp9" === tt.source._codec && this.fixVP9ColorSpace(dt, Jt), dt.chunkQueue.push(Jt), await this.interleaveChunks()
        } finally {
          dt()
        }
      }
      async addEncodedAudioPacket(tt, jt, bt) {
        const dt = await this.mutex.acquire();
        try {
          const dt = this.getAudioTrackData(tt, jt, bt);
          let qt = jt.data;
          if (dt.info.requiresAdtsStripping) {
            const tt = Cb(Qt.tempFromBytes(qt));
            if (!tt) throw new Error("Expected ADTS frame, didn't get one.");
            const jt = null === tt.crcCheck ? 7 : 9;
            qt = qt.subarray(jt)
          }
          const Kt = "key" === jt.type;
          this.validateTimestamp(dt.track, jt.timestamp, Kt);
          const Wt = this.createInternalChunk(qt, jt.timestamp, jt.duration, jt.type);
          dt.chunkQueue.push(Wt), await this.interleaveChunks()
        } finally {
          dt()
        }
      }
      async addSubtitleCue(tt, jt, bt) {
        const dt = await this.mutex.acquire();
        try {
          const dt = this.getSubtitleTrackData(tt, bt);
          this.validateTimestamp(dt.track, jt.timestamp, !0);
          let qt = jt.text;
          const Kt = Math.round(1e3 * jt.timestamp);
          rt.j.lastIndex = 0, qt = qt.replace(rt.j, (tt => {
            const jt = (0, rt.k)(tt.slice(1, -1)) - Kt;
            return `<${(0,rt.i)(jt)}>`
          }));
          const Wt = Dt.Qc.encode(qt),
            Qt = `${jt.settings??""}\n${jt.identifier??""}\n${jt.notes??""}`,
            Ct = this.createInternalChunk(Wt, jt.timestamp, jt.duration, "key", Qt.trim() ? Dt.Qc.encode(Qt) : null);
          dt.chunkQueue.push(Ct), await this.interleaveChunks()
        } finally {
          dt()
        }
      }
      async interleaveChunks() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (tt || this.allTracksAreKnown()) {
          tt: for (;;) {
            let jt = null,
              bt = 1 / 0;
            for (const qt of this.trackDatas) {
              if (!tt && 0 === qt.chunkQueue.length && !qt.closed) break tt;
              qt.chunkQueue.length > 0 && qt.chunkQueue[0].timestamp < bt && (jt = qt, bt = qt.chunkQueue[0].timestamp)
            }
            if (!jt) break;
            const dt = jt.chunkQueue.shift();
            this.writeBlock(jt, dt)
          }
          tt || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(tt, jt) {
        if ("key" !== jt.type) return;
        if (!tt.info.decoderConfig.colorSpace || !tt.info.decoderConfig.colorSpace.matrix) return;
        const bt = new ot.e(jt.data);
        bt.skipBits(2);
        const dt = bt.readBits(1),
          qt = (bt.readBits(1) << 1) + dt;
        3 === qt && bt.skipBits(1);
        if (bt.readBits(1)) return;
        if (0 !== bt.readBits(1)) return;
        bt.skipBits(2);
        if (4817730 !== bt.readBits(24)) return;
        qt >= 2 && bt.skipBits(1);
        const Kt = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [tt.info.decoderConfig.colorSpace.matrix];
        (0, Dt.jd)(jt.data, bt.pos, bt.pos + 3, Kt)
      }
      createInternalChunk(tt, jt, bt, dt) {
        return {
          data: tt,
          type: dt,
          timestamp: jt,
          duration: bt,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(tt, jt) {
        this.segment || this.createSegment();
        const bt = Math.round(1e3 * jt.timestamp),
          dt = this.trackDatas.every((bt => {
            if (tt === bt) return "key" === jt.type;
            const dt = bt.chunkQueue[0];
            return dt ? "key" === dt.type : bt.closed
          }));
        let qt = !1;
        if (this.currentCluster) {
          (0, Dt.H)(null !== this.currentClusterStartMsTimestamp), (0, Dt.H)(null !== this.currentClusterMaxMsTimestamp);
          const tt = bt - this.currentClusterStartMsTimestamp;
          qt = dt && bt > this.currentClusterMaxMsTimestamp && tt >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || tt > 32767
        } else qt = !0;
        qt && this.createNewCluster(bt);
        const Kt = bt - this.currentClusterStartMsTimestamp;
        if (Kt < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const tt = this.format instanceof Zb ? "WebM" : "Matroska";
            Wt.d._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${tt}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const Qt = new Uint8Array(4),
          Ct = new DataView(Qt.buffer);
        Ct.setUint8(0, 128 | tt.track.id), Ct.setInt16(1, Kt, !1);
        const Jt = Math.round(1e3 * jt.duration);
        if (!!jt.additions || "subtitle" === tt.type) {
          const dt = {
            id: Rb.BlockGroup,
            data: [{
              id: Rb.Block,
              data: [Qt, jt.data]
            }, "delta" === jt.type ? {
              id: Rb.ReferenceBlock,
              data: new rb(tt.lastWrittenMsTimestamp - bt)
            } : null, jt.additions ? {
              id: Rb.BlockAdditions,
              data: [{
                id: Rb.BlockMore,
                data: [{
                  id: Rb.BlockAddID,
                  data: 1
                }, {
                  id: Rb.BlockAdditional,
                  data: jt.additions
                }]
              }]
            } : null, Jt > 0 ? {
              id: Rb.BlockDuration,
              data: Jt
            } : null]
          };
          this.ebmlWriter.writeEBML(dt)
        } else {
          Ct.setUint8(3, Number("key" === jt.type) << 7);
          const tt = {
            id: Rb.SimpleBlock,
            data: [Qt, jt.data]
          };
          this.ebmlWriter.writeEBML(tt)
        }
        this.startTimestamp = Math.min(this.startTimestamp, bt), this.endTimestamp = Math.max(this.endTimestamp, bt + Jt), tt.lastWrittenMsTimestamp = bt, this.trackDatasInCurrentCluster.has(tt) || this.trackDatasInCurrentCluster.set(tt, {
          firstMsTimestamp: bt
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, bt)
      }
      createNewCluster(tt) {
        tt = Math.max(0, tt), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: Rb.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: Rb.Timestamp,
            data: tt
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = tt, this.currentClusterMaxMsTimestamp = tt, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, Dt.H)(this.currentCluster), !this.format._options.appendOnly) {
          const tt = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            jt = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(tt, 5), this.writer.seek(jt)
        }
        if (this.format._options.onCluster) {
          (0, Dt.H)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: tt,
            start: jt
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(tt, jt, this.currentClusterStartMsTimestamp / 1e3)
        }
        const tt = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          jt = new Map;
        for (const [dt, {
            firstMsTimestamp: qt
          }] of this.trackDatasInCurrentCluster) jt.has(qt) || jt.set(qt, []), jt.get(qt).push(dt);
        const bt = [...jt.entries()].sort(((tt, jt) => tt[0] - jt[0]));
        for (const [dt, qt] of bt)(0, Dt.H)(this.cues), this.cues.data.push({
          id: Rb.CuePoint,
          data: [{
            id: Rb.CueTime,
            data: Math.max(0, dt)
          }, ...qt.map((jt => ({
            id: Rb.CueTrackPositions,
            data: [{
              id: Rb.CueTrack,
              data: jt.track.id
            }, {
              id: Rb.CueClusterPosition,
              data: tt
            }]
          })))]
        })
      }
      async onTrackClose(tt) {
        const jt = await this.mutex.acquire(),
          bt = this.trackDatas.find((jt => jt.track === tt));
        bt && (bt.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), jt()
      }
      async finalize() {
        const tt = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const jt of this.trackDatas) jt.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, Dt.H)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const tt = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(tt, 6);
          const jt = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new ob(jt), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, Dt.H)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        tt()
      }
    }
    const Sb = new Uint32Array(256);
    for (let Pb = 0; Pb < 256; Pb++) {
      let tt = Pb << 24;
      for (let jt = 0; jt < 8; jt++) tt = 2147483648 & tt ? tt << 1 ^ 79764919 : tt << 1;
      Sb[Pb] = tt >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const Mb = new Uint32Array(256);
    for (let Pb = 0; Pb < 256; Pb++) {
      let tt = Pb << 24;
      for (let jt = 0; jt < 8; jt++) tt = 2147483648 & tt ? tt << 1 ^ 79764919 : tt << 1;
      Mb[Pb] = tt >>> 0 & 4294967295
    }
    const Hb = tt => {
        let jt = 4294967295;
        for (let bt = 0; bt < tt.length; bt++) {
          const dt = tt[bt];
          jt = (jt << 8 ^ Mb[jt >>> 24 ^ dt]) >>> 0
        }
        return jt
      },
      cb = new Uint8Array(16);
    {
      const tt = (0, Dt.Uc)(cb);
      cb[0] = 0, tt.setUint16(1, 45069, !1), tt.setUint16(3, 1, !1), cb[5] = 193, cb[6] = 0, cb[7] = 0, tt.setUint16(8, 1, !1), tt.setUint16(10, 61440, !1), tt.setUint32(12, Hb(cb.subarray(0, 12)), !1)
    }
    var sb;
    bt(41439);
    ! function(tt) {
      tt[tt.PCM = 1] = "PCM", tt[tt.IEEE_FLOAT = 3] = "IEEE_FLOAT", tt[tt.ALAW = 6] = "ALAW", tt[tt.MULAW = 7] = "MULAW", tt[tt.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(sb || (sb = {}));
    bt(41446), bt(41457), bt(41367);
    class mb {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((tt => qt.o.includes(tt)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((tt => qt.d.includes(tt)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((tt => qt.l.includes(tt)))
      }
      _codecUnsupportedHint(tt) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class eb extends mb {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!tt || "object" !== typeof tt) throw new TypeError("options must be an object.");
        if (void 0 !== tt.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(tt.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== tt.minimumFragmentDuration && (!(0, Dt.Eb)(tt.minimumFragmentDuration) || tt.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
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
        return new Tb(tt, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class Ub extends eb {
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
        return [...qt.o, ...qt.h, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...qt.l]
      }
      _codecUnsupportedHint(tt) {
        return (new xb).getSupportedCodecs().includes(tt) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class Gb extends eb {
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
        return [...qt.o, ...qt.h, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...qt.l]
      }
    }
    class xb extends eb {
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
        return [...qt.o, ...qt.d]
      }
      _codecUnsupportedHint(tt) {
        return (new Ub).getSupportedCodecs().includes(tt) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class hb extends mb {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!tt || "object" !== typeof tt) throw new TypeError("options must be an object.");
        if (void 0 !== tt.appendOnly && "boolean" !== typeof tt.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== tt.minimumClusterDuration && (!(0, Dt.Eb)(tt.minimumClusterDuration) || tt.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== tt.onEbmlHeader && "function" !== typeof tt.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== tt.onSegmentHeader && "function" !== typeof tt.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== tt.onCluster && "function" !== typeof tt.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = tt
      }
      _createMuxer(tt) {
        return new Ob(tt, this)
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
        return [...qt.o, ...qt.h, ...qt.j.filter((tt => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(tt))), ...qt.l]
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
    class Zb extends hb {
      constructor(tt) {
        super(tt)
      }
      getSupportedCodecs() {
        return [...qt.o.filter((tt => ["vp8", "vp9", "av1"].includes(tt))), ...qt.d.filter((tt => ["opus", "vorbis"].includes(tt))), ...qt.l]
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
        return (new hb).getSupportedCodecs().includes(tt) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  41367: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Rt
    });
    var dt = bt(41372),
      qt = bt(41376),
      Kt = bt(41379),
      Wt = bt(41457),
      Dt = bt(41428),
      Qt = bt(41426),
      Ct = bt(41406),
      Jt = bt(41439),
      Vt = bt(41393);
    const pt = ["video", "audio", "subtitle"];
    class It {
      constructor(tt, jt, bt, dt, qt) {
        this.id = tt, this.output = jt, this.type = bt, this.source = dt, this.metadata = qt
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
        if (!(tt instanceof It)) throw new TypeError("other must be an OutputTrack.");
        if (this === tt) return !1;
        const jt = (0, dt.Tc)(this.metadata.group),
          bt = (0, dt.Tc)(tt.metadata.group);
        for (const dt of jt) {
          if (this.type !== tt.type && bt.some((tt => dt === tt))) return !0;
          if (bt.some((tt => dt._pairedGroups.has(tt)))) return !0
        }
        return !1
      }
    }
    class Tt extends It {
      constructor(tt, jt, bt, dt) {
        super(tt, jt, "video", bt, dt)
      }
    }
    class nt extends It {
      constructor(tt, jt, bt, dt) {
        super(tt, jt, "audio", bt, dt)
      }
    }
    class ot extends It {
      constructor(tt, jt, bt, dt) {
        super(tt, jt, "subtitle", bt, dt)
      }
    }
    class rt {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(tt) {
        if (!(tt instanceof rt)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === tt) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(tt), tt._pairedGroups.add(this)
      }
    }
    const it = tt => {
      if (!tt || "object" !== typeof tt) throw new TypeError("metadata must be an object.");
      if (void 0 !== tt.languageCode && !(0, dt.vb)(tt.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== tt.name && "string" !== typeof tt.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== tt.disposition && (0, qt.r)(tt.disposition), void 0 !== tt.maximumPacketCount && (!Number.isInteger(tt.maximumPacketCount) || tt.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== tt.bitrate && (!Number.isFinite(tt.bitrate) || tt.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== tt.averageBitrate && (!Number.isFinite(tt.averageBitrate) || tt.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== tt.group && !(tt.group instanceof rt) && (!Array.isArray(tt.group) || tt.group.some((tt => !(tt instanceof rt))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class Rt extends dt.k {
      get target() {
        const tt = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(tt);
        const jt = this._getRootTarget();
        if ((0, dt.Kb)(jt)) throw new TypeError(tt);
        return jt
      }
      constructor(tt) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new rt, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new dt.d, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !tt || "object" !== typeof tt) throw new TypeError("options must be an object.");
        if (!(tt.format instanceof Kt.k)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(tt.target instanceof Dt.k || tt.target instanceof Dt.j)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (tt.target instanceof Dt.k && this._rememberTarget(tt.target), void 0 !== tt.initTarget && !(tt.initTarget instanceof Dt.k) && "function" !== typeof tt.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== tt.onFinalize && "function" !== typeof tt.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = tt.format, this.YJ = tt.target, this._onFinalize = tt.onFinalize ?? null, this._initTarget = tt.initTarget ?? null, this._initTarget instanceof Dt.k && this._rememberTarget(this._initTarget), this._muxer = tt.format._createMuxer(this)
      }
      _getTargetValidated(tt) {
        (0, dt.H)(this.YJ instanceof Dt.j);
        const jt = this.YJ.getTarget(tt),
          bt = tt => {
            if (!(tt instanceof Dt.k)) throw new TypeError("getTarget must return a Target.");
            return tt
          };
        return (0, dt.Kb)(jt) ? jt.then(bt) : bt(jt)
      }
      async _getTarget(tt) {
        (0, dt.H)(this.YJ instanceof Dt.j);
        const jt = await this._getTargetValidated(tt);
        return this._emit("target", {
          target: jt,
          request: tt,
          isRoot: tt.isRoot
        }), "canceled" === this.state ? await jt._close() : this._rememberTarget(jt), jt
      }
      _rememberTarget(tt) {
        this._unfinalizedTargets.add(tt), tt.on("finalized", (() => this._unfinalizedTargets.delete(tt)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, dt.H)(null !== this._initTarget), this._initTarget instanceof Dt.k) return this._initTarget;
        const tt = await this._initTarget();
        return "canceled" === this.state ? await tt._close() : this._rememberTarget(tt), tt
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.YJ instanceof Dt.k) return this._emit("target", {
          target: this.YJ,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.YJ, this.YJ;
        const tt = {
            path: this.YJ.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          jt = this._getTargetValidated(tt),
          bt = jt => ("canceled" === this.state ? jt._close() : this._rememberTarget(jt), this._emit("target", {
            target: jt,
            request: tt,
            isRoot: !0
          }), this._rootTarget = jt, jt);
        return (0, dt.Kb)(jt) ? this._rootTargetPromise = jt.then(bt) : bt(jt)
      }
      _getRootWriter(tt) {
        return this._rootWriterPromise ??= (async () => {
          const jt = await this._getRootTarget(),
            bt = new Qt.e(jt, "boolean" === typeof tt ? tt : tt(jt));
          return bt.start(), bt
        })()
      }
      addVideoTrack(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(tt instanceof Wt.o)) throw new TypeError("source must be a VideoSource.");
        if (it(jt), void 0 !== jt.rotation && ![0, 90, 180, 270].includes(jt.rotation)) throw new TypeError(`Invalid video rotation: ${jt.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== jt.flip && "boolean" !== typeof jt.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== jt.transformationMatrix && (!Array.isArray(jt.transformationMatrix) || 9 !== jt.transformationMatrix.length || !jt.transformationMatrix.every((tt => Number.isFinite(tt))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== jt.frameRate && (!Number.isFinite(jt.frameRate) || jt.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${jt.frameRate}. Must be a positive number.`);
        if (void 0 !== jt.hasOnlyKeyPackets && "boolean" !== typeof jt.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== jt.canBeTransparent && "boolean" !== typeof jt.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== jt.decoderConfig && (0, Vt.W)({
            decoderConfig: jt.decoderConfig
          }, tt._codec), void 0 !== jt.primingPacket) {
          if (!(jt.primingPacket instanceof Jt.b)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === jt.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const bt = {
          ...jt
        };
        return bt.group ??= this.defaultTrackGroup, this._addTrack(new Tt(this.tracks.length + 1, this, tt, bt))
      }
      addAudioTrack(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(tt instanceof Wt.d)) throw new TypeError("source must be an AudioSource.");
        if (it(jt), void 0 !== jt.decoderConfig && (0, Vt.R)({
            decoderConfig: jt.decoderConfig
          }, tt._codec), void 0 !== jt.primingPacket) {
          if (!(jt.primingPacket instanceof Jt.b)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === jt.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const bt = {
          ...jt
        };
        return bt.group ??= this.defaultTrackGroup, this._addTrack(new nt(this.tracks.length + 1, this, tt, bt))
      }
      addSubtitleTrack(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(tt instanceof Wt.k)) throw new TypeError("source must be a SubtitleSource.");
        it(jt);
        const bt = {
          ...jt
        };
        return bt.group ??= this.defaultTrackGroup, this._addTrack(new ot(this.tracks.length + 1, this, tt, bt))
      }
      setMetadataTags(tt) {
        if ((0, qt.o)(tt), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = tt
      }
      _addTrack(tt) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (tt.source._connectedTrack) throw new Error("Source is already used for a track.");
        const jt = this.format.getSupportedTrackCounts(),
          bt = this.tracks.reduce(((jt, bt) => jt + (bt.type === tt.type ? 1 : 0)), 0),
          dt = jt[tt.type].max;
        if (bt === dt) throw new Error(0 === dt ? `${this.format._name} does not support ${tt.type} tracks.` : `${this.format._name} does not support more than ${dt} ${tt.type} track` + (1 === dt ? "" : "s") + ".");
        const qt = jt.total.max;
        if (this.tracks.length === qt) throw new Error(`${this.format._name} does not support more than ${qt} tracks` + (1 === qt ? "" : "s") + " in total.");
        if (tt.isVideoTrack()) {
          const jt = this.format.getSupportedVideoCodecs();
          if (0 === jt.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(tt.source._codec));
          if (!jt.includes(tt.source._codec)) throw new Error(`Codec '${tt.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${jt.map((tt=>`'${tt}'`)).join(", ")}.` + this.format._codecUnsupportedHint(tt.source._codec))
        } else if (tt.isAudioTrack()) {
          const jt = this.format.getSupportedAudioCodecs();
          if (0 === jt.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(tt.source._codec));
          if (!jt.includes(tt.source._codec)) throw new Error(`Codec '${tt.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${jt.map((tt=>`'${tt}'`)).join(", ")}.` + this.format._codecUnsupportedHint(tt.source._codec))
        } else if (tt.isSubtitleTrack()) {
          const jt = this.format.getSupportedSubtitleCodecs();
          if (0 === jt.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(tt.source._codec));
          if (!jt.includes(tt.source._codec)) throw new Error(`Codec '${tt.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${jt.map((tt=>`'${tt}'`)).join(", ")}.` + this.format._codecUnsupportedHint(tt.source._codec))
        }
        return this.tracks.push(tt), tt.source._connectedTrack = tt, tt
      }
      hasEnoughTracks() {
        const tt = this.format.getSupportedTrackCounts();
        for (const bt of pt) {
          if (this.tracks.reduce(((tt, jt) => tt + (jt.type === bt ? 1 : 0)), 0) < tt[bt].min) return !1
        }
        const jt = tt.total.min;
        return !(this.tracks.length < jt)
      }
      async start() {
        const tt = this.format.getSupportedTrackCounts();
        for (const bt of pt) {
          const jt = this.tracks.reduce(((tt, jt) => tt + (jt.type === bt ? 1 : 0)), 0),
            dt = tt[bt].min;
          if (jt < dt) throw new Error(dt === tt[bt].max ? `${this.format._name} requires exactly ${dt} ${bt} track${1===dt?"":"s"}.` : `${this.format._name} requires at least ${dt} ${bt} track${1===dt?"":"s"}.`)
        }
        const jt = tt.total.min;
        if (this.tracks.length < jt) throw new Error(jt === tt.total.max ? `${this.format._name} requires exactly ${jt} track` + (1 === jt ? "" : "s") + "." : `${this.format._name} requires at least ${jt} track` + (1 === jt ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (Ct.d._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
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
        })() : void("finalized" === this.state && Ct.d._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (Ct.d._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const tt = await this._mutex.acquire();
          try {
            const tt = this.tracks.map((tt => tt.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(tt), await this._muxer.finalize(), this._rootWriterPromise) {
              const tt = await this._rootWriterPromise;
              tt.finalized || (await tt.flush(), await tt.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (jt) {
            throw this.state = "canceled", jt
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((tt => tt._close().catch((() => {}))))), this._unfinalizedTargets.clear(), tt()
          }
        })()
      }
    }
  },
  41439: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt,
      d: () => qt
    });
    var dt = bt(41372);
    const qt = new Uint8Array(0);
    class Kt {
      constructor(tt, jt, bt, dt) {
        let Kt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          Wt = arguments.length > 5 ? arguments[5] : void 0,
          Dt = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = tt, this.type = jt, this.timestamp = bt, this.duration = dt, this.sequenceNumber = Kt, tt === qt && void 0 === Wt) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === Wt && (Wt = tt.byteLength), !(tt instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== jt && "delta" !== jt) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(bt)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(dt) || dt < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(Kt)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(Wt) || Wt < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== Dt && ("object" !== typeof Dt || !Dt)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== Dt?.alpha && !(Dt.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== Dt?.alphaByteLength && (!Number.isInteger(Dt.alphaByteLength) || Dt.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = Wt, this.sideData = Dt ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === qt
      }
      get microsecondTimestamp() {
        return Math.trunc(dt.r * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(dt.r * this.duration)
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
      static fromEncodedChunk(tt, jt) {
        if (!(tt instanceof EncodedVideoChunk || tt instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const bt = new Uint8Array(tt.byteLength);
        return tt.copyTo(bt), new Kt(bt, tt.type, tt.timestamp / 1e6, (tt.duration ?? 0) / 1e6, void 0, void 0, jt)
      }
      clone(tt) {
        if (void 0 !== tt && ("object" !== typeof tt || null === tt)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== tt?.data && !(tt.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== tt?.type && "key" !== tt.type && "delta" !== tt.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== tt?.timestamp && !Number.isFinite(tt.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== tt?.duration && !Number.isFinite(tt.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== tt?.sequenceNumber && !Number.isFinite(tt.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== tt?.sideData && ("object" !== typeof tt.sideData || null === tt.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new Kt(tt?.data ?? this.data, tt?.type ?? this.type, tt?.timestamp ?? this.timestamp, tt?.duration ?? this.duration, tt?.sequenceNumber ?? this.sequenceNumber, this.byteLength, tt?.sideData ?? this.sideData)
      }
    }
  },
  41449: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => st,
      i: () => It,
      l: () => Pt,
      n: () => ht,
      p: () => lt
    });
    var dt = bt(41372),
      qt = bt(41406),
      Kt = function(tt, jt, bt) {
        if (null !== jt && void 0 !== jt) {
          if ("object" !== typeof jt && "function" !== typeof jt) throw new TypeError("Object expected.");
          var dt, qt;
          if (bt) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            dt = jt[Symbol.asyncDispose]
          }
          if (void 0 === dt) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            dt = jt[Symbol.dispose], bt && (qt = dt)
          }
          if ("function" !== typeof dt) throw new TypeError("Object not disposable.");
          qt && (dt = function() {
            try {
              qt.call(this)
            } catch (tt) {
              return Promise.reject(tt)
            }
          }), tt.stack.push({
            value: jt,
            dispose: dt,
            async: bt
          })
        } else bt && tt.stack.push({
          async: !0
        });
        return jt
      },
      Wt = function(tt) {
        return function(jt) {
          function bt(bt) {
            jt.error = jt.hasError ? new tt(bt, jt.error, "An error was suppressed during disposal.") : bt, jt.hasError = !0
          }
          var dt, qt = 0;
          return function tt() {
            for (; dt = jt.stack.pop();) try {
              if (!dt.async && 1 === qt) return qt = 0, jt.stack.push(dt), Promise.resolve().then(tt);
              if (dt.dispose) {
                var Kt = dt.dispose.call(dt.value);
                if (dt.async) return qt |= 2, Promise.resolve(Kt).then(tt, (function(jt) {
                  return bt(jt), tt()
                }))
              } else qt |= 1
            } catch (Wt) {
              bt(Wt)
            }
            if (1 === qt) return jt.hasError ? Promise.reject(jt.error) : Promise.resolve();
            if (jt.hasError) throw jt.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(tt, jt, bt) {
        var dt = new Error(bt);
        return dt.name = "SuppressedError", dt.error = tt, dt.suppressed = jt, dt
      });
    (0, dt.hc)();
    let Dt = -1 / 0,
      Qt = -1 / 0,
      Ct = null;
    "undefined" !== typeof FinalizationRegistry && (Ct = new FinalizationRegistry((tt => {
      const jt = performance.now();
      "video" === tt.type ? (jt - Dt >= 1e3 && (qt.d._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), Dt = jt), "undefined" !== typeof VideoFrame && tt.data instanceof VideoFrame && tt.data.close()) : (jt - Qt >= 1e3 && (qt.d._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), Qt = jt), "undefined" !== typeof AudioData && tt.data instanceof AudioData && tt.data.close())
    })));
    class Jt {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const Vt = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      pt = new Set(Vt);
    class It {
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
        return Math.trunc(dt.r * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(dt.r * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(tt, jt) {
        if (this._closed = !1, tt instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && tt instanceof SharedArrayBuffer || ArrayBuffer.isView(tt)) {
          if (!jt || "object" !== typeof jt) throw new TypeError("init must be an object.");
          if (void 0 === jt.format || !pt.has(jt.format)) throw new TypeError("init.format must be one of: " + Vt.join(", "));
          if (!Number.isInteger(jt.codedWidth) || jt.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(jt.codedHeight) || jt.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== jt.rotation && ![0, 90, 180, 270].includes(jt.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== jt.flip && "boolean" !== typeof jt.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(jt.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== jt.duration && (!Number.isFinite(jt.duration) || jt.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== jt.layout) {
            if (!Array.isArray(jt.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const tt of jt.layout) {
              if (!tt || "object" !== typeof tt || Array.isArray(tt)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(tt.offset) || tt.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(tt.stride) || tt.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== jt.visibleRect && (0, dt.dd)(jt.visibleRect, "init.visibleRect"), void 0 !== jt.displayWidth && (!Number.isInteger(jt.displayWidth) || jt.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== jt.displayHeight && (!Number.isInteger(jt.displayHeight) || jt.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== jt.displayWidth !== (void 0 !== jt.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = jt.format, this.rotation = jt.rotation ?? 0, this.flip = jt.flip ?? !1, this.timestamp = jt.timestamp, this.duration = jt.duration ?? 0;
          const bt = jt.layout ?? Yt(jt.format, jt.codedWidth, jt.codedHeight);
          let qt = jt.colorSpace ?? null;
          null === qt && (qt = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: jt.visibleRect?.left ?? 0,
            top: jt.visibleRect?.top ?? 0,
            width: jt.visibleRect?.width ?? jt.codedWidth,
            height: jt.visibleRect?.height ?? jt.codedHeight
          }, void 0 !== jt.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? jt.displayWidth : jt.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? jt.displayHeight : jt.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = jt._doNotCopy ? (0, dt.Yc)(tt) : (0, dt.Yc)(tt).slice(), this._layout = bt, this.colorSpace = new it(qt)
        } else if ("undefined" !== typeof VideoFrame && tt instanceof VideoFrame) {
          if (void 0 !== jt?.rotation && ![0, 90, 180, 270].includes(jt.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== jt?.flip && "boolean" !== typeof jt.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== jt?.timestamp && !Number.isFinite(jt?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== jt?.duration && (!Number.isFinite(jt.duration) || jt.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== jt?.visibleRect && (0, dt.dd)(jt.visibleRect, "init.visibleRect"), this._data = tt, this._layout = null, this.format = tt.format, this.visibleRect = {
            left: tt.visibleRect?.x ?? 0,
            top: tt.visibleRect?.y ?? 0,
            width: tt.visibleRect?.width ?? tt.codedWidth,
            height: tt.visibleRect?.height ?? tt.codedHeight
          }, this.rotation = jt?.rotation ?? 0, this.flip = jt?.flip ?? !1, this.squarePixelWidth = tt.displayWidth, this.squarePixelHeight = tt.displayHeight, this.timestamp = jt?.timestamp ?? tt.timestamp / 1e6, this.duration = jt?.duration ?? (tt.duration ?? 0) / 1e6, this.colorSpace = new it(tt.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && tt instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && tt instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && tt instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && tt instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && tt instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && tt instanceof OffscreenCanvas) {
          if (!jt || "object" !== typeof jt) throw new TypeError("init must be an object.");
          if (void 0 !== jt.rotation && ![0, 90, 180, 270].includes(jt.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== jt.flip && "boolean" !== typeof jt.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(jt.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== jt.duration && (!Number.isFinite(jt.duration) || jt.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== jt.visibleRect && (0, dt.dd)(jt.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new It(new VideoFrame(tt, {
            timestamp: Math.trunc(jt.timestamp * dt.r),
            duration: Math.trunc((jt.duration ?? 0) * dt.r) || void 0,
            visibleRect: jt.visibleRect && {
              x: jt.visibleRect.left,
              y: jt.visibleRect.top,
              width: jt.visibleRect.width,
              height: jt.visibleRect.height
            }
          }), jt);
          let bt = 0,
            qt = 0;
          if ("naturalWidth" in tt ? (bt = tt.naturalWidth, qt = tt.naturalHeight) : "videoWidth" in tt ? (bt = tt.videoWidth, qt = tt.videoHeight) : "width" in tt && (bt = Number(tt.width), qt = Number(tt.height)), !bt || !qt) throw new TypeError("Could not determine dimensions.");
          const Kt = jt.visibleRect ?? {
              left: 0,
              top: 0,
              width: bt,
              height: qt
            },
            Wt = new OffscreenCanvas(Kt.width, Kt.height),
            Dt = Wt.getContext("2d", {
              alpha: (0, dt.ub)(),
              willReadFrequently: !0
            });
          if (!Dt) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          Dt.drawImage(tt, -Kt.left, -Kt.top), this._data = Wt, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: Kt.width,
            height: Kt.height
          }, this.squarePixelWidth = Kt.width, this.squarePixelHeight = Kt.height, this.rotation = jt.rotation ?? 0, this.flip = jt.flip ?? !1, this.timestamp = jt.timestamp, this.duration = jt.duration ?? 0, this.colorSpace = new it({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(tt instanceof Jt)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!jt || "object" !== typeof jt) throw new TypeError("init must be an object.");
          if (void 0 !== jt.rotation && ![0, 90, 180, 270].includes(jt.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== jt.flip && "boolean" !== typeof jt.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(jt.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== jt.duration && (!Number.isFinite(jt.duration) || jt.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = tt, tt._referenceCount++, this.format = tt.getFormat(), null !== this.format && !Vt.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: tt.getCodedWidth(),
              height: tt.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = tt.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = tt.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = jt.rotation ?? 0, this.flip = jt.flip ?? !1, this.timestamp = jt.timestamp, this.duration = jt.duration ?? 0, this.colorSpace = tt.getColorSpace()
        }
        this.encodeOptions = jt?.encodeOptions ?? {}, this.pixelAspectRatio = (0, dt.Nc)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), Ct?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, dt.H)(null !== this._data), this._data instanceof Jt ? new It(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : Rt(this._data) ? new It(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, dt.H)(this._layout), new It(this._data, {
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
        })) : new It(this._data, {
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
        this._closed || (Ct?.unregister(this), this._data instanceof Jt ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : Rt(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (Bt(tt), this._closed) throw new Error("VideoSample is closed.");
        if (null == (tt.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (Rt(this._data)) return this._data.allocationSize(tt);
        return vt(this, tt).allocationSize
      }
      async copyTo(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, dt.ob)(tt)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (Bt(jt), this._closed) throw new Error("VideoSample is closed.");
        if (null == (jt.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, dt.H)(null !== this._data), Rt(this._data)) return this._data.copyTo(tt, jt);
        if (jt.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(jt.format)) {
          if (!(this._data instanceof Jt)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const bt = this.toVideoFrame(),
              dt = await bt.copyTo(tt, jt);
            return bt.close(), dt
          } {
            const bt = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const dt = Kt(bt, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, jt.colorSpace ?? "srgb"), !1);
              if (!(dt instanceof It)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(dt.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${dt.format}' instead.`);
              return await dt.copyTo(tt, jt)
            } catch (pt) {
              bt.error = pt, bt.hasError = !0
            } finally {
              Wt(bt)
            }
          }
        }
        const bt = vt(this, jt);
        (0, dt.H)(this.format);
        const qt = (0, dt.Yc)(tt);
        if (qt.byteLength < bt.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${bt.allocationSize}, Available: ${qt.byteLength}`);
        const Dt = Nt(this.format);
        let Qt;
        if (this._data instanceof Jt) {
          let tt = this._data.getDataPlanes();
          if ((0, dt.Kb)(tt) && (tt = await tt), !Array.isArray(tt) || tt.some((tt => !(tt.data instanceof Uint8Array) || !Number.isInteger(tt.stride) || tt.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          Qt = tt
        } else if (this._data instanceof Uint8Array)(0, dt.H)(this._layout), (0, dt.H)(this._layout.length === Dt.length), Qt = this._layout.map(((tt, jt) => {
          const bt = Math.ceil(this.codedHeight / Dt[jt].heightDivisor);
          return {
            data: this._data.subarray(tt.offset, tt.offset + tt.stride * bt),
            stride: tt.stride
          }
        }));
        else {
          const tt = this._data.getContext("2d");
          (0, dt.H)(tt);
          const jt = tt.getImageData(0, 0, this.codedWidth, this.codedHeight);
          Qt = [{
            data: (0, dt.Yc)(jt.data),
            stride: 4 * this.codedWidth
          }]
        }
        const Ct = [],
          Vt = Dt.length;
        for (let dt = 0; dt < Vt; dt++) {
          const tt = bt.computedLayouts[dt],
            jt = Qt[dt].stride,
            Kt = Qt[dt].data;
          let Wt = tt.sourceTop * jt;
          Wt += tt.sourceLeftBytes;
          let Dt = tt.destinationOffset;
          const Jt = tt.sourceWidthBytes,
            Vt = {
              offset: Dt,
              stride: tt.destinationStride
            };
          for (let bt = 0; bt < tt.sourceHeight; bt++) {
            if (Wt + Jt > Kt.byteLength) throw new Error("Source buffer OOB read.");
            if (Dt + Jt > qt.byteLength) throw new Error("Destination buffer OOB write.");
            const bt = Kt.subarray(Wt, Wt + Jt);
            qt.set(bt, Dt), Wt += jt, Dt += tt.destinationStride
          }
          Ct.push(Vt)
        }
        if (void 0 !== jt.format) {
          const tt = this.format.startsWith("RGB") !== jt.format.startsWith("RGB"),
            dt = this.format.includes("X") && jt.format.includes("A");
          if (tt || dt)
            for (let jt = 0; jt < bt.allocationSize; jt += 4) {
              if (tt) {
                const tt = qt[jt],
                  bt = qt[jt + 2];
                qt[jt] = bt, qt[jt + 2] = tt
              }
              dt && (qt[jt + 3] = 255)
            }
        }
        return Ct
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, dt.H)(null !== this._data), this._data instanceof Jt) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const tt = this._data.getDataPlanes();
          if ((0, dt.Kb)(tt)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const jt = tt.reduce(((tt, jt) => tt + jt.data.byteLength), 0),
            bt = new Uint8Array(jt);
          let qt = 0;
          const Kt = [];
          for (const dt of tt) bt.set(dt.data, qt), Kt.push(qt), qt += dt.data.byteLength;
          return new VideoFrame(bt, {
            format: this.format,
            layout: tt.map(((tt, jt) => ({
              offset: Kt[jt],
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
        return Rt(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, dt.H)(this._layout), new VideoFrame(this._data, {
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
      draw(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt) {
        let Ct = 0,
          Jt = 0,
          Vt = this.displayWidth,
          pt = this.displayHeight,
          It = 0,
          Tt = 0,
          nt = this.displayWidth,
          ot = this.displayHeight;
        if (void 0 !== Kt ? (Ct = jt, Jt = bt, Vt = dt, pt = qt, It = Kt, Tt = Wt, void 0 !== Dt ? (nt = Dt, ot = Qt) : (nt = Vt, ot = pt)) : (It = jt, Tt = bt, void 0 !== dt && (nt = dt, ot = qt)), !("undefined" !== typeof CanvasRenderingContext2D && tt instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && tt instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(Ct)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(Jt)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(Vt) || Vt < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(pt) || pt < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(It)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(Tt)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(nt) || nt < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(ot) || ot < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: Ct,
          sy: Jt,
          sWidth: Vt,
          sHeight: pt
        } = this._unmapSourceRegion(Ct, Jt, Vt, pt, this.rotation, this.flip));
        const rt = this.toCanvasImageSource();
        tt.save();
        const it = It + nt / 2,
          Rt = Tt + ot / 2;
        tt.translate(it, Rt), this.flip && tt.scale(-1, 1), tt.rotate(this.rotation * Math.PI / 180);
        const zt = this.rotation % 180 === 0 ? 1 : nt / ot;
        tt.scale(1 / zt, zt), tt.drawImage(rt, Ct, Jt, Vt, pt, -nt / 2, -ot / 2, nt, ot), tt.restore()
      }
      drawWithFit(tt, jt) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && tt instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && tt instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!jt || "object" !== typeof jt) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(jt.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== jt.rotation && ![0, 90, 180, 270].includes(jt.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== jt.flip && "boolean" !== typeof jt.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== jt.crop && lt(jt.crop, "options.");
        const bt = tt.canvas.width,
          dt = tt.canvas.height,
          qt = jt.rotation ?? this.rotation,
          Kt = jt.flip ?? this.flip,
          [Wt, Dt] = qt % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let Qt, Ct, Jt, Vt, pt = jt.crop;
        pt && (pt = zt(pt, Wt, Dt));
        const {
          sx: It,
          sy: Tt,
          sWidth: nt,
          sHeight: ot
        } = this._unmapSourceRegion(jt.crop?.left ?? 0, jt.crop?.top ?? 0, jt.crop?.width ?? Wt, jt.crop?.height ?? Dt, qt, Kt);
        if ("fill" === jt.fit) Qt = 0, Ct = 0, Jt = bt, Vt = dt;
        else {
          const [tt, qt] = jt.crop ? [jt.crop.width, jt.crop.height] : [Wt, Dt], Kt = "contain" === jt.fit ? Math.min(bt / tt, dt / qt) : Math.max(bt / tt, dt / qt);
          Jt = tt * Kt, Vt = qt * Kt, Qt = (bt - Jt) / 2, Ct = (dt - Vt) / 2
        }
        tt.save();
        const rt = qt % 180 === 0 ? 1 : Jt / Vt;
        tt.translate(bt / 2, dt / 2), Kt && tt.scale(-1, 1), tt.rotate(qt * Math.PI / 180), tt.scale(1 / rt, rt), tt.translate(-bt / 2, -dt / 2), tt.drawImage(this.toCanvasImageSource(), It, Tt, nt, ot, Qt, Ct, Jt, Vt), tt.restore()
      }
      _unmapSourceRegion(tt, jt, bt, dt, qt, Kt) {
        if (Kt) {
          tt = (qt % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - tt - bt
        }
        return 90 === qt ? [tt, jt, bt, dt] = [jt, this.squarePixelHeight - tt - bt, dt, bt] : 180 === qt ? [tt, jt] = [this.squarePixelWidth - tt - bt, this.squarePixelHeight - jt - dt] : 270 === qt && ([tt, jt, bt, dt] = [this.squarePixelWidth - jt - dt, tt, dt, bt]), {
          sx: tt,
          sy: jt,
          sWidth: bt,
          sHeight: dt
        }
      }
      _drawWithFitAndMipmapping(tt, jt, bt) {
        const dt = tt.width,
          qt = tt.height,
          [Kt, Wt] = bt.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          Dt = bt.crop ? bt.crop.width : Kt,
          Qt = bt.crop ? bt.crop.height : Wt;
        let Ct = 0;
        2 * dt < Dt && 2 * qt < Qt && (Ct = Math.floor(Math.log2(Math.min(Dt / dt, Qt / qt))));
        const Jt = dt * 2 ** Ct,
          Vt = qt * 2 ** Ct,
          {
            canvas: pt,
            context: It,
            isNew: Tt
          } = Ct > 0 ? rt(Jt, Vt) : {
            canvas: tt,
            context: jt,
            isNew: bt.targetIsFresh
          };
        It.imageSmoothingQuality = "high", bt.fillBlack ? (It.fillStyle = "black", It.fillRect(0, 0, Jt, Vt)) : Tt || It.clearRect(0, 0, Jt, Vt), this.drawWithFit(It, {
          fit: bt.fit,
          rotation: bt.rotation,
          flip: bt.flip,
          crop: bt.crop
        }), It.globalCompositeOperation = "copy";
        for (let nt = Ct; nt > 1; nt--) {
          const tt = dt * 2 ** nt,
            jt = qt * 2 ** nt;
          It.drawImage(pt, 0, 0, tt, jt, 0, 0, tt / 2, jt / 2)
        }
        It.globalCompositeOperation = "source-over", Ct > 0 && (jt.imageSmoothingQuality = "high", jt.globalCompositeOperation = "copy", jt.drawImage(pt, 0, 0, 2 * dt, 2 * qt, 0, 0, dt, qt), jt.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, dt.H)(null !== this._data), this._data instanceof Jt || this._data instanceof Uint8Array) {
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
        if (void 0 !== tt.crop && lt(tt.crop, "options."), void 0 !== tt.alpha && !["keep", "discard"].includes(tt.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: jt,
          flip: bt
        } = (0, dt.X)(this.rotation, this.flip, tt.rotate ?? 0, tt.flip ?? !1), [qt, Kt] = jt % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let Wt = tt.crop;
        Wt && (Wt = zt(Wt, qt, Kt));
        const Dt = Wt ? Wt.width : qt,
          Qt = Wt ? Wt.height : Kt,
          Ct = Dt / Qt;
        let Jt, Vt;
        void 0 !== tt.width && void 0 === tt.height ? (Jt = tt.width, Vt = Jt / Ct) : void 0 === tt.width && void 0 !== tt.height ? (Vt = tt.height, Jt = Vt * Ct) : void 0 !== tt.width && void 0 !== tt.height ? (Jt = tt.width, Vt = tt.height) : (Jt = Dt, Vt = Qt), Jt = (0, dt.yc)(Jt, tt.roundDimensionsTo ?? 1), Vt = (0, dt.yc)(Vt, tt.roundDimensionsTo ?? 1);
        const pt = {
          width: Jt,
          height: Vt,
          fit: tt.fit ?? "fill",
          rotation: jt,
          flip: bt,
          crop: Wt ?? {
            left: 0,
            top: 0,
            width: qt,
            height: Kt
          },
          alpha: tt.alpha ?? "keep"
        };
        for (const It of Tt) {
          let tt = It(this, pt);
          if ((0, dt.Kb)(tt) && (tt = await tt), null !== tt) return tt
        }
        const {
          canvas: nt,
          context: ot,
          isNew: it
        } = rt(pt.width, pt.height);
        return this._drawWithFitAndMipmapping(nt, ot, {
          fit: pt.fit,
          rotation: pt.rotation,
          flip: pt.flip,
          crop: pt.crop,
          targetIsFresh: it,
          fillBlack: "discard" === pt.alpha
        }), new It(nt, {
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
    const Tt = [],
      nt = [];
    let ot = 0;
    const rt = (tt, jt) => {
      for (const dt of nt)
        if (dt.canvas.width === tt && dt.canvas.height === jt) return dt.age = ot++, {
          canvas: dt.canvas,
          context: dt.context,
          isNew: !1
        };
      let bt;
      if ("undefined" !== typeof OffscreenCanvas) bt = new OffscreenCanvas(tt, jt);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        bt = document.createElement("canvas"), bt.width = tt, bt.height = jt
      }
      const qt = bt.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!qt) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return nt.length >= 3 && nt.splice((0, dt.F)(nt, (tt => tt.age)), 1), nt.push({
        canvas: bt,
        context: qt,
        age: ot++
      }), {
        canvas: bt,
        context: qt,
        isNew: !0
      }
    };
    class it {
      constructor(tt) {
        if (void 0 !== tt) {
          if (!tt || "object" !== typeof tt) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const jt = Object.keys(dt.g);
          if (null != tt.primaries && !jt.includes(tt.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${jt.join(", ")}.`);
          const bt = Object.keys(dt.s);
          if (null != tt.transfer && !bt.includes(tt.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${bt.join(", ")}.`);
          const qt = Object.keys(dt.n);
          if (null != tt.matrix && !qt.includes(tt.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${qt.join(", ")}.`);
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
    const Rt = tt => "undefined" !== typeof VideoFrame && tt instanceof VideoFrame,
      zt = (tt, jt, bt) => {
        const qt = Math.min(tt.left, jt),
          Kt = Math.min(tt.top, bt),
          Wt = Math.min(tt.width, jt - qt),
          Dt = Math.min(tt.height, bt - Kt);
        return (0, dt.H)(Wt >= 0), (0, dt.H)(Dt >= 0), {
          left: qt,
          top: Kt,
          width: Wt,
          height: Dt
        }
      },
      lt = (tt, jt) => {
        if (!tt || "object" !== typeof tt) throw new TypeError(jt + "crop, when provided, must be an object.");
        if (!Number.isInteger(tt.left) || tt.left < 0) throw new TypeError(jt + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(tt.top) || tt.top < 0) throw new TypeError(jt + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(tt.width) || tt.width < 0) throw new TypeError(jt + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(tt.height) || tt.height < 0) throw new TypeError(jt + "crop.height must be a non-negative integer.")
      },
      Bt = tt => {
        if (!tt || "object" !== typeof tt) throw new TypeError("options must be an object.");
        if (void 0 !== tt.colorSpace && !["display-p3", "srgb"].includes(tt.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== tt.format && "string" !== typeof tt.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== tt.layout) {
          if (!Array.isArray(tt.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const jt of tt.layout) {
            if (!jt || "object" !== typeof jt) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(jt.offset) || jt.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(jt.stride) || jt.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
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
      Yt = (tt, jt, bt) => {
        const dt = Nt(tt),
          qt = [];
        let Kt = 0;
        for (const Wt of dt) {
          const tt = Math.ceil(jt / Wt.widthDivisor),
            dt = Math.ceil(bt / Wt.heightDivisor),
            Dt = tt * Wt.sampleBytes,
            Qt = Dt * dt;
          qt.push({
            offset: Kt,
            stride: Dt
          }), Kt += Qt
        }
        return qt
      },
      Nt = tt => {
        const jt = (tt, jt, bt, dt, qt) => {
          const Kt = [{
            sampleBytes: tt,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: jt,
            widthDivisor: bt,
            heightDivisor: dt
          }, {
            sampleBytes: jt,
            widthDivisor: bt,
            heightDivisor: dt
          }];
          return qt && Kt.push({
            sampleBytes: tt,
            widthDivisor: 1,
            heightDivisor: 1
          }), Kt
        };
        switch (tt) {
          case "I420":
            return jt(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return jt(2, 2, 2, 2, !1);
          case "I420A":
            return jt(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return jt(2, 2, 2, 2, !0);
          case "I422":
            return jt(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return jt(2, 2, 2, 1, !1);
          case "I422A":
            return jt(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return jt(2, 2, 2, 1, !0);
          case "I444":
            return jt(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return jt(2, 2, 1, 1, !1);
          case "I444A":
            return jt(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return jt(2, 2, 1, 1, !0);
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
            (0, dt.G)(tt), (0, dt.H)(!1)
        }
      },
      vt = (tt, jt) => {
        const bt = {
            left: 0,
            top: 0,
            width: tt.codedWidth,
            height: tt.codedHeight
          },
          dt = jt.rect,
          qt = Ot(bt, dt, tt.codedWidth, tt.codedHeight, tt.format),
          Kt = jt.layout;
        let Wt;
        if (jt.format && jt.format !== tt.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(jt.format)) throw new Error("NotSupportedError: Invalid destination format.");
          Wt = jt.format
        } else Wt = tt.format;
        return Mt(qt, Wt, Kt)
      },
      Ot = (tt, jt, bt, dt, qt) => {
        const Kt = {
          ...tt
        };
        if (void 0 !== jt) {
          if (0 === jt.width || 0 === jt.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((jt.x || 0) + (jt.width || 0) > bt) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((jt.y || 0) + (jt.height || 0) > dt) throw new TypeError("visibleRect exceeds codedHeight.");
          Kt.x = jt.x || 0, Kt.y = jt.y || 0, Kt.width = jt.width || 0, Kt.height = jt.height || 0
        }
        if (!St(qt, Kt)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return Kt
      },
      St = (tt, jt) => {
        if (null === tt) return !0;
        const bt = Nt(tt);
        for (let dt = 0; dt < bt.length; dt++) {
          const tt = bt[dt],
            qt = tt.widthDivisor,
            Kt = tt.heightDivisor;
          if ((jt.x || 0) % qt !== 0) return !1;
          if ((jt.y || 0) % Kt !== 0) return !1
        }
        return !0
      },
      Mt = (tt, jt, bt) => {
        const dt = Nt(jt),
          qt = dt.length;
        if (void 0 !== bt && bt.length !== qt) throw new TypeError(`Layout must have ${qt} planes.`);
        let Kt = 0;
        const Wt = [],
          Dt = [];
        for (let Qt = 0; Qt < qt; Qt++) {
          const jt = dt[Qt],
            qt = jt.sampleBytes,
            Ct = jt.widthDivisor,
            Jt = jt.heightDivisor,
            Vt = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (Vt.sourceTop = Math.ceil(Math.trunc(tt.y || 0) / Jt), Vt.sourceHeight = Math.ceil(Math.trunc(tt.height || 0) / Jt), Vt.sourceLeftBytes = Math.floor(Math.trunc(tt.x || 0) / Ct) * qt, Vt.sourceWidthBytes = Math.floor(Math.trunc(tt.width || 0) / Ct) * qt, void 0 !== bt) {
            const tt = bt[Qt];
            if (tt.stride < Vt.sourceWidthBytes) throw new TypeError(`Stride for plane ${Qt} is too small.`);
            Vt.destinationOffset = tt.offset, Vt.destinationStride = tt.stride
          } else Vt.destinationOffset = Kt, Vt.destinationStride = Vt.sourceWidthBytes;
          const pt = Vt.destinationStride * Vt.sourceHeight + Vt.destinationOffset;
          if (pt > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          Dt.push(pt), Kt = Math.max(Kt, pt);
          for (let tt = 0; tt < Qt; tt++) {
            const jt = Wt[tt];
            if (!(Dt[Qt] <= jt.destinationOffset || Dt[tt] <= Vt.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          Wt.push(Vt)
        }
        return {
          allocationSize: Kt,
          computedLayouts: Wt
        }
      },
      Ht = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class ct {
      constructor() {
        this._referenceCount = 0
      }
    }
    class st {
      get microsecondTimestamp() {
        return Math.trunc(dt.r * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(dt.r * this.duration)
      }
      constructor(tt) {
        if (this._closed = !1, xt(tt)) {
          if (null === tt.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = tt, this.format = tt.format, this.sampleRate = tt.sampleRate, this.numberOfFrames = tt.numberOfFrames, this.numberOfChannels = tt.numberOfChannels, this.timestamp = tt.timestamp / 1e6, this.duration = tt.numberOfFrames / tt.sampleRate
        } else if (tt instanceof ct) {
          if (this._data = tt, tt._referenceCount++, this.format = tt.getFormat(), !Ht.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = tt.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = tt.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = tt.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = tt.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!tt || "object" !== typeof tt) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!Ht.has(tt.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(tt.sampleRate) || tt.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(tt.numberOfChannels) || 0 === tt.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(tt?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const jt = tt.data.byteLength / (mt(tt.format) * tt.numberOfChannels);
          if (!Number.isInteger(jt)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let bt;
          if (this.format = tt.format, this.sampleRate = tt.sampleRate, this.numberOfFrames = jt, this.numberOfChannels = tt.numberOfChannels, this.timestamp = tt.timestamp, this.duration = jt / tt.sampleRate, tt.data instanceof ArrayBuffer) bt = new Uint8Array(tt.data);
          else {
            if (!ArrayBuffer.isView(tt.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            bt = new Uint8Array(tt.data.buffer, tt.data.byteOffset, tt.data.byteLength)
          }
          const dt = this.numberOfFrames * this.numberOfChannels * mt(this.format);
          if (bt.byteLength < dt) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = bt
        }
        Ct?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(tt) {
        if (!tt || "object" !== typeof tt) throw new TypeError("options must be an object.");
        if (!Number.isInteger(tt.planeIndex) || tt.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== tt.format && !Ht.has(tt.format)) throw new TypeError("Invalid format.");
        if (void 0 !== tt.frameOffset && (!Number.isInteger(tt.frameOffset) || tt.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== tt.frameCount && (!Number.isInteger(tt.frameCount) || tt.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const jt = tt.format ?? this.format,
          bt = tt.frameOffset ?? 0;
        if (bt >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const dt = void 0 !== tt.frameCount ? tt.frameCount : this.numberOfFrames - bt;
        if (dt > this.numberOfFrames - bt) throw new RangeError("frameCount out of range");
        const qt = mt(jt),
          Kt = et(jt);
        if (Kt && tt.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!Kt && 0 !== tt.planeIndex) throw new RangeError("planeIndex out of range");
        return (Kt ? dt : dt * this.numberOfChannels) * qt
      }
      copyTo(tt, jt) {
        if (!(0, dt.ob)(tt)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!jt || "object" !== typeof jt) throw new TypeError("options must be an object.");
        if (!Number.isInteger(jt.planeIndex) || jt.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== jt.format && !Ht.has(jt.format)) throw new TypeError("Invalid format.");
        if (void 0 !== jt.frameOffset && (!Number.isInteger(jt.frameOffset) || jt.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== jt.frameCount && (!Number.isInteger(jt.frameCount) || jt.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: bt,
          frameCount: qt,
          frameOffset: Kt
        } = jt;
        let {
          planeIndex: Wt
        } = jt, Dt = this.format;
        const Qt = bt ?? this.format;
        if (!Qt) throw new Error("Destination format not determined");
        const Ct = this.numberOfFrames,
          Jt = this.numberOfChannels,
          Vt = Kt ?? 0;
        if (Vt >= Ct) throw new RangeError("frameOffset out of range");
        const pt = void 0 !== qt ? qt : Ct - Vt;
        if (pt > Ct - Vt) throw new RangeError("frameCount out of range");
        const It = mt(Qt),
          Tt = et(Qt);
        if (Tt && Wt >= Jt) throw new RangeError("planeIndex out of range");
        if (!Tt && 0 !== Wt) throw new RangeError("planeIndex out of range");
        const nt = (Tt ? pt : pt * Jt) * It;
        if (tt.byteLength < nt) throw new RangeError("Destination buffer is too small");
        const ot = (0, dt.Uc)(tt),
          rt = Gt(Qt);
        if (xt(this._data)) {
          if ((0, dt.Pb)() && Jt > 2 && Qt !== Dt) return void Zt(this._data, ot, Dt, Qt, Jt, Wt, Vt, pt);
          try {
            return void this._data.copyTo(tt, {
              planeIndex: Wt,
              frameOffset: Vt,
              frameCount: pt,
              format: Qt
            })
          } catch (Yt) {
            if ("f32-planar" === Qt) throw Yt;
            Dt = "f32-planar"
          }
        }
        const it = Ut(Dt),
          Rt = mt(Dt),
          zt = et(Dt);
        let lt;
        if (this._data instanceof ct) {
          const tt = tt => {
            const jt = this._data.getDataPlane(tt);
            if (!(jt instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const bt = Ct * Rt * (zt ? 1 : Jt);
            if (jt.byteLength !== bt) throw new TypeError(`Data plane ${tt} has invalid size. Expected exactly ${bt} bytes, got ${jt.byteLength} bytes.`);
            return jt
          };
          if (zt)
            if (Tt) lt = tt(Wt), Wt = 0;
            else {
              lt = new Uint8Array(Ct * Rt * Jt);
              for (let jt = 0; jt < Jt; jt++) {
                const bt = tt(jt);
                lt.set(bt, jt * Ct * Rt)
              }
            }
          else lt = tt(0)
        } else if (this._data instanceof Uint8Array) lt = this._data;
        else if ((0, dt.H)("f32-planar" === Dt), Tt) lt = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: Wt
        })), this._data.copyTo(lt, {
          format: "f32-planar",
          planeIndex: Wt
        }), Wt = 0;
        else {
          lt = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * Jt);
          for (let tt = 0; tt < Jt; tt++) this._data.copyTo(lt.subarray(tt * Ct * Rt, (tt + 1) * Ct * Rt), {
            format: "f32-planar",
            planeIndex: tt
          })
        }
        const Bt = (0, dt.Uc)(lt);
        for (let dt = 0; dt < pt; dt++)
          if (Tt) {
            let tt;
            tt = zt ? (Wt * Ct + (dt + Vt)) * Rt : ((dt + Vt) * Jt + Wt) * Rt;
            rt(ot, dt * It, it(Bt, tt))
          } else
            for (let tt = 0; tt < Jt; tt++) {
              let jt;
              jt = zt ? (tt * Ct + (dt + Vt)) * Rt : ((dt + Vt) * Jt + tt) * Rt;
              rt(ot, (dt * Jt + tt) * It, it(Bt, jt))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof ct) {
          const tt = new st(this._data);
          return tt.setTimestamp(this.timestamp), tt
        }
        if (xt(this._data)) {
          const tt = new st(this._data.clone());
          return tt.setTimestamp(this.timestamp), tt
        }
        return new st({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(tt) || tt < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(jt) || jt < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (tt > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (jt > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (jt < tt) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const bt = jt - tt,
          dt = mt(this.format);
        let qt;
        if (et(this.format)) {
          const jt = bt * dt;
          if (qt = new Uint8Array(jt * this.numberOfChannels), bt > 0)
            for (let dt = 0; dt < this.numberOfChannels; dt++) this.copyTo(qt.subarray(dt * jt, (dt + 1) * jt), {
              planeIndex: dt,
              format: this.format,
              frameOffset: tt,
              frameCount: bt
            })
        } else qt = new Uint8Array(bt * this.numberOfChannels * dt), bt > 0 && this.copyTo(qt, {
          planeIndex: 0,
          format: this.format,
          frameOffset: tt,
          frameCount: bt
        });
        return new st({
          data: qt,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + tt / this.sampleRate
        })
      }
      close() {
        this._closed || (Ct?.unregister(this), this._data instanceof ct ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : xt(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof ct ? this._createAudioDataFromData() : xt(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (et(this.format)) {
          const tt = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            jt = new ArrayBuffer(tt * this.numberOfChannels);
          for (let bt = 0; bt < this.numberOfChannels; bt++) this.copyTo(new Uint8Array(jt, bt * tt, tt), {
            planeIndex: bt,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: jt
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
          jt = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let bt = 0; bt < this.numberOfChannels; bt++) this.copyTo(jt, {
          planeIndex: bt,
          format: "f32-planar"
        }), tt.copyToChannel(jt, bt);
        return tt
      }
      setTimestamp(tt) {
        if (!Number.isFinite(tt)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = tt
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(tt, jt) {
        if (!(tt instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const bt = tt.numberOfChannels,
          dt = tt.sampleRate,
          qt = tt.length,
          Kt = Math.floor(24e4 / bt);
        let Wt = 0,
          Dt = qt;
        for (; Dt > 0;) {
          const qt = Math.min(Kt, Dt),
            Qt = new Float32Array(bt * qt);
          for (let jt = 0; jt < bt; jt++) tt.copyFromChannel(Qt.subarray(jt * qt, (jt + 1) * qt), jt, Wt);
          yield new st({
            format: "f32-planar",
            sampleRate: dt,
            numberOfFrames: qt,
            numberOfChannels: bt,
            timestamp: jt + Wt / dt,
            data: Qt
          }), Wt += qt, Dt -= qt
        }
      }
      static fromAudioBuffer(tt, jt) {
        if (!(tt instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const bt = tt.numberOfChannels,
          dt = tt.sampleRate,
          qt = tt.length,
          Kt = Math.floor(24e4 / bt);
        let Wt = 0,
          Dt = qt;
        const Qt = [];
        for (; Dt > 0;) {
          const qt = Math.min(Kt, Dt),
            Ct = new Float32Array(bt * qt);
          for (let jt = 0; jt < bt; jt++) tt.copyFromChannel(Ct.subarray(jt * qt, (jt + 1) * qt), jt, Wt);
          const Jt = new st({
            format: "f32-planar",
            sampleRate: dt,
            numberOfFrames: qt,
            numberOfChannels: bt,
            timestamp: jt + Wt / dt,
            data: Ct
          });
          Qt.push(Jt), Wt += qt, Dt -= qt
        }
        return Qt
      }
    }
    const mt = tt => {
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
      et = tt => {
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
      Ut = tt => {
        switch (tt) {
          case "u8":
          case "u8-planar":
            return (tt, jt) => (tt.getUint8(jt) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (tt, jt) => tt.getInt16(jt, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (tt, jt) => tt.getInt32(jt, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (tt, jt) => tt.getFloat32(jt, !0)
        }
      },
      Gt = tt => {
        switch (tt) {
          case "u8":
          case "u8-planar":
            return (tt, jt, bt) => tt.setUint8(jt, (0, dt.R)(Math.round(128 * bt) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (tt, jt, bt) => tt.setInt16(jt, (0, dt.R)(Math.round(32768 * bt), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (tt, jt, bt) => tt.setInt32(jt, (0, dt.R)(Math.round(2147483648 * bt), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (tt, jt, bt) => tt.setFloat32(jt, bt, !0)
        }
      },
      xt = tt => "undefined" !== typeof AudioData && tt instanceof AudioData,
      ht = tt => {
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
      Zt = (tt, jt, bt, qt, Kt, Wt, Dt, Qt) => {
        const Ct = Ut(bt),
          Jt = Gt(qt),
          Vt = mt(bt),
          pt = mt(qt),
          It = et(bt);
        if (et(qt))
          if (It) {
            const qt = new ArrayBuffer(Qt * Vt),
              Kt = (0, dt.Uc)(qt);
            tt.copyTo(qt, {
              planeIndex: Wt,
              frameOffset: Dt,
              frameCount: Qt,
              format: bt
            });
            for (let tt = 0; tt < Qt; tt++) {
              Jt(jt, tt * pt, Ct(Kt, tt * Vt))
            }
          } else {
            const qt = new ArrayBuffer(Qt * Kt * Vt),
              It = (0, dt.Uc)(qt);
            tt.copyTo(qt, {
              planeIndex: 0,
              frameOffset: Dt,
              frameCount: Qt,
              format: bt
            });
            for (let tt = 0; tt < Qt; tt++) {
              Jt(jt, tt * pt, Ct(It, (tt * Kt + Wt) * Vt))
            }
          }
        else if (It) {
          const qt = new ArrayBuffer(Qt * Vt),
            Wt = (0, dt.Uc)(qt);
          for (let dt = 0; dt < Kt; dt++) {
            tt.copyTo(qt, {
              planeIndex: dt,
              frameOffset: Dt,
              frameCount: Qt,
              format: bt
            });
            for (let tt = 0; tt < Qt; tt++) {
              Jt(jt, (tt * Kt + dt) * pt, Ct(Wt, tt * Vt))
            }
          }
        } else {
          const qt = new ArrayBuffer(Qt * Kt * Vt),
            Wt = (0, dt.Uc)(qt);
          tt.copyTo(qt, {
            planeIndex: 0,
            frameOffset: Dt,
            frameCount: Qt,
            format: bt
          });
          for (let tt = 0; tt < Qt; tt++)
            for (let bt = 0; bt < Kt; bt++) {
              const dt = tt * Kt + bt;
              Jt(jt, dt * pt, Ct(Wt, dt * Vt))
            }
        }
      },
      Pt = (tt, jt) => {
        const bt = tt.allocationSize({
            format: jt,
            planeIndex: 0
          }),
          dt = new ArrayBuffer(bt);
        return tt.copyTo(dt, {
          format: jt,
          planeIndex: 0
        }), new st({
          data: dt,
          format: jt,
          numberOfChannels: tt.numberOfChannels,
          sampleRate: tt.sampleRate,
          timestamp: tt.timestamp,
          duration: tt.duration
        })
      }
  },
  41419: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Wt,
      i: () => Ct,
      j: () => Kt,
      k: () => Qt
    });
    const dt = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      qt = /^WEBVTT(.|\n)*?\n{2}/,
      Kt = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class Wt {
      constructor(tt) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = tt
      }
      parse(tt) {
        let jt;
        if (tt = tt.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), dt.lastIndex = 0, !this.preambleText) {
          if (!qt.test(tt)) throw new Error("WebVTT preamble incorrect.");
          jt = dt.exec(tt);
          const bt = tt.slice(0, jt?.index ?? tt.length).trimEnd();
          if (!bt) throw new Error("No WebVTT preamble provided.");
          this.preambleText = bt, jt && (tt = tt.slice(jt.index), dt.lastIndex = 0)
        }
        for (; jt = dt.exec(tt);) {
          const bt = tt.slice(0, jt.index),
            qt = jt[1],
            Kt = jt.index + jt[0].length,
            Wt = tt.indexOf("\n", Kt) + 1,
            Dt = tt.slice(Kt, Wt).trim();
          let Ct = tt.indexOf("\n\n", Kt); - 1 === Ct && (Ct = tt.length);
          const Jt = Qt(jt[2]),
            Vt = Qt(jt[3]) - Jt,
            pt = tt.slice(Wt, Ct).trim();
          tt = tt.slice(Ct).trimStart(), dt.lastIndex = 0;
          const It = {
              timestamp: Jt / 1e3,
              duration: Vt / 1e3,
              text: pt,
              identifier: qt,
              settings: Dt,
              notes: bt
            },
            Tt = {};
          this.preambleEmitted || (Tt.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(It, Tt)
        }
      }
    }
    const Dt = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      Qt = tt => {
        const jt = Dt.exec(tt);
        if (!jt) throw new Error("Expected match.");
        return 36e5 * Number(jt[1] || "0") + 6e4 * Number(jt[2]) + 1e3 * Number(jt[3]) + Number(jt[4])
      },
      Ct = tt => {
        const jt = Math.floor(tt / 36e5),
          bt = Math.floor(tt % 36e5 / 6e4),
          dt = Math.floor(tt % 6e4 / 1e3),
          qt = tt % 1e3;
        return jt.toString().padStart(2, "0") + ":" + bt.toString().padStart(2, "0") + ":" + dt.toString().padStart(2, "0") + "." + qt.toString().padStart(3, "0")
      }
  },
  41428: (tt, jt, bt) => {
    var dt;
    bt.d(jt, {
      d: () => Ct,
      g: () => Jt,
      j: () => pt,
      k: () => Wt
    });
    var qt = bt(41437),
      Kt = bt(41372);
    "undefined" !== typeof(dt || (dt = bt.t(qt, 2))) && (dt || (dt = bt.t(qt, 2)));
    class Wt extends Kt.k {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(tt) {
        !1 !== this._monotonicity && (this._monotonicity = tt)
      }
      _dispatchWrite(tt, jt) {
        this.onwrite?.(tt, jt), this._emit("write", {
          start: tt,
          end: jt
        })
      }
      slice(tt) {
        if (!Number.isInteger(tt) || tt < 0) throw new TypeError("offset must be a non-negative integer.");
        return new Vt(this, tt)
      }
    }
    const Dt = 65536,
      Qt = 2 ** 32;
    class Ct extends Wt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !tt || "object" !== typeof tt) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== tt.onFinalize && "function" !== typeof tt.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = tt, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(Dt, {
            maxByteLength: Qt
          })
        } catch {
          this._buffer = new ArrayBuffer(Dt), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(Dt);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(tt) {
        let jt = this._buffer.byteLength;
        for (; jt < tt;) jt *= 2;
        if (jt !== this._buffer.byteLength) {
          if (jt > Qt) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(jt);
          else {
            const tt = new ArrayBuffer(jt),
              bt = new Uint8Array(tt);
            bt.set(this._bytes, 0), this._buffer = tt, this._bytes = bt
          }
        }
      }
      _start() {}
      _write(tt, jt) {
        this._ensureSize(jt + tt.byteLength), this._bytes.set(tt, jt), this._maxPos = Math.max(this._maxPos, jt + tt.byteLength), this._dispatchWrite(jt, jt + tt.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(tt, jt) {
        return this._bytes.slice(tt, jt)
      }
    }
    class Jt extends Wt {
      _start() {}
      _write(tt, jt) {
        this._dispatchWrite(jt, jt + tt.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class Vt extends Wt {
      constructor(tt, jt) {
        super(), this._baseTarget = tt, this._offset = jt
      }
      _start() {}
      _write(tt, jt) {
        this._baseTarget._write(tt, this._offset + jt), this._dispatchWrite(jt, jt + tt.byteLength)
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
    class pt {
      constructor(tt, jt) {
        if (this.rootPath = tt, this.getTarget = jt, "string" !== typeof tt) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof jt) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  41412: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt
    });
    const dt = "Mediabunny v1.61.3"
  },
  41426: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt
    });
    var dt = bt(41372);
    class qt {
      constructor(tt, jt) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, tt._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = tt, tt._setMonotonicity(jt), tt._writerAcquired = !0
      }
      start() {
        (0, dt.H)(!this.started), this.target._start(), this.started = !0
      }
      write(tt) {
        (0, dt.H)(this.started && !this.finalized), this.maybeTrackWrites(tt), this.target._write(tt, this.pos), this.pos += tt.byteLength
      }
      seek(tt) {
        this.pos = tt
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, dt.H)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, dt.H)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(tt) {
        if (!this.trackedWrites) return;
        let jt = this.getPos();
        if (jt < this.trackedStart) {
          if (jt + tt.byteLength <= this.trackedStart) return;
          tt = tt.subarray(this.trackedStart - jt), jt = 0
        }
        const bt = jt + tt.byteLength - this.trackedStart;
        let dt = this.trackedWrites.byteLength;
        for (; dt < bt;) dt *= 2;
        if (dt !== this.trackedWrites.byteLength) {
          const tt = new Uint8Array(dt);
          tt.set(this.trackedWrites, 0), this.trackedWrites = tt
        }
        this.trackedWrites.set(tt, jt - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, jt + tt.byteLength)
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