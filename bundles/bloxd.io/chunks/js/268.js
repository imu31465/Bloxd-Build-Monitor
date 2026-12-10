/*! For license information please see b4ruis.268.4f7efec3.chunk.js.LICENSE.txt */
export const id = 268;
export const ids = [268];
export const modules = {
  40825: (ff, tf, If) => {
    function bf() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function ef(ff) {
      return ff instanceof Uint8Array && (!bf() || !Buffer.isBuffer(ff))
    }

    function Lf(ff) {
      return ff instanceof ArrayBuffer
    }

    function nf(ff) {
      return !!bf() && Buffer.isBuffer(ff)
    }
    var Ef = If(40831).e,
      af = If(40837).d,
      df = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    tf.b = function(ff) {
      if (!ef(ff) && !Lf(ff) && !nf(ff)) throw new TypeError(df);
      var tf = !1,
        If = !1;
      ef(ff) ? tf = !0 : Lf(ff) && (If = !0, ff = new Uint8Array(ff));
      var bf, Ef, sf, Df = new af(ff),
        zf = Df.maxCompressedLength();
      if (tf ? (bf = new Uint8Array(zf), sf = Df.compressToBuffer(bf)) : If ? (bf = new ArrayBuffer(zf), Ef = new Uint8Array(bf), sf = Df.compressToBuffer(Ef)) : (bf = Buffer.alloc(zf), sf = Df.compressToBuffer(bf)), !bf.slice) {
        var uf = new Uint8Array(Array.prototype.slice.call(bf, 0, sf));
        if (tf) return uf;
        if (If) return uf.buffer;
        throw new Error("Not implemented")
      }
      return bf.slice(0, sf)
    }
  },
  40837: (ff, tf) => {
    var If = new Array(15);

    function bf(ff, tf) {
      return 506832829 * ff >>> tf
    }

    function ef(ff, tf) {
      return ff[tf] + (ff[tf + 1] << 8) + (ff[tf + 2] << 16) + (ff[tf + 3] << 24)
    }

    function Lf(ff, tf, If) {
      return ff[tf] === ff[If] && ff[tf + 1] === ff[If + 1] && ff[tf + 2] === ff[If + 2] && ff[tf + 3] === ff[If + 3]
    }

    function nf(ff, tf, If, bf, ef) {
      return If <= 60 ? (bf[ef] = If - 1 << 2, ef += 1) : If < 256 ? (bf[ef] = 240, bf[ef + 1] = If - 1, ef += 2) : (bf[ef] = 244, bf[ef + 1] = If - 1 & 255, bf[ef + 2] = If - 1 >>> 8, ef += 3),
        function(ff, tf, If, bf, ef) {
          var Lf;
          for (Lf = 0; Lf < ef; Lf++) If[bf + Lf] = ff[tf + Lf]
        }(ff, tf, bf, ef, If), ef + If
    }

    function Ef(ff, tf, If, bf) {
      return bf < 12 && If < 2048 ? (ff[tf] = 1 + (bf - 4 << 2) + (If >>> 8 << 5), ff[tf + 1] = 255 & If, tf + 2) : (ff[tf] = 2 + (bf - 1 << 2), ff[tf + 1] = 255 & If, ff[tf + 2] = If >>> 8, tf + 3)
    }

    function af(ff, tf, If, bf) {
      for (; bf >= 68;) tf = Ef(ff, tf, If, 64), bf -= 64;
      return bf > 64 && (tf = Ef(ff, tf, If, 60), bf -= 60), Ef(ff, tf, If, bf)
    }

    function df(ff, tf, Ef, df, sf) {
      for (var Df = 1; 1 << Df <= Ef && Df <= 14;) Df += 1;
      var zf = 32 - (Df -= 1);
      "undefined" === typeof If[Df] && (If[Df] = new Uint16Array(1 << Df));
      var uf, Xf = If[Df];
      for (uf = 0; uf < Xf.length; uf++) Xf[uf] = 0;
      var of, Cf, wf, Uf, Jf, rf, Tf, Of, kf, Kf, lf = tf + Ef, Bf = tf, Qf = tf, Yf = !0;
      if (Ef >= 15)
        for (of = lf - 15, wf = bf(ef(ff, tf += 1), zf); Yf;) {
          rf = 32, Uf = tf;
          do {
            if (Cf = wf, Tf = rf >>> 5, rf += 1, Uf = (tf = Uf) + Tf, tf > of) {
              Yf = !1;
              break
            }
            wf = bf(ef(ff, Uf), zf), Jf = Bf + Xf[Cf], Xf[Cf] = tf - Bf
          } while (!Lf(ff, tf, Jf));
          if (!Yf) break;
          sf = nf(ff, Qf, tf - Qf, df, sf);
          do {
            for (Of = tf, kf = 4; tf + kf < lf && ff[tf + kf] === ff[Jf + kf];) kf += 1;
            if (tf += kf, sf = af(df, sf, Of - Jf, kf), Qf = tf, tf >= of) {
              Yf = !1;
              break
            }
            Xf[bf(ef(ff, tf - 1), zf)] = tf - 1 - Bf, Jf = Bf + Xf[Kf = bf(ef(ff, tf), zf)], Xf[Kf] = tf - Bf
          } while (Lf(ff, tf, Jf));
          if (!Yf) break;
          wf = bf(ef(ff, tf += 1), zf)
        }
      return Qf < lf && (sf = nf(ff, Qf, lf - Qf, df, sf)), sf
    }

    function sf(ff) {
      this.array = ff
    }
    sf.prototype.maxCompressedLength = function() {
      var ff = this.array.length;
      return 32 + ff + Math.floor(ff / 6)
    }, sf.prototype.compressToBuffer = function(ff) {
      var tf, If = this.array,
        bf = If.length,
        ef = 0,
        Lf = 0;
      for (Lf = function(ff, tf, If) {
          do {
            tf[If] = 127 & ff, (ff >>>= 7) > 0 && (tf[If] += 128), If += 1
          } while (ff > 0);
          return If
        }(bf, ff, Lf); ef < bf;) Lf = df(If, ef, tf = Math.min(bf - ef, 65536), ff, Lf), ef += tf;
      return Lf
    }, tf.d = sf
  },
  40831: (ff, tf) => {
    var If = [0, 255, 65535, 16777215, 4294967295];

    function bf(ff, tf, If, bf, ef) {
      var Lf;
      for (Lf = 0; Lf < ef; Lf++) If[bf + Lf] = ff[tf + Lf]
    }

    function ef(ff, tf, If, bf) {
      var ef;
      for (ef = 0; ef < bf; ef++) ff[tf + ef] = ff[tf - If + ef]
    }

    function Lf(ff) {
      this.array = ff, this.pos = 0
    }
    Lf.prototype.readUncompressedLength = function() {
      for (var ff, tf, If = 0, bf = 0; bf < 32 && this.pos < this.array.length;) {
        if (ff = this.array[this.pos], this.pos += 1, (tf = 127 & ff) << bf >>> bf !== tf) return -1;
        if (If |= tf << bf, ff < 128) return If;
        bf += 7
      }
      return -1
    }, Lf.prototype.uncompressToBuffer = function(ff) {
      for (var tf, Lf, nf, Ef, af = this.array, df = af.length, sf = this.pos, Df = 0; sf < af.length;)
        if (tf = af[sf], sf += 1, 0 === (3 & tf)) {
          if ((Lf = 1 + (tf >>> 2)) > 60) {
            if (sf + 3 >= df) return !1;
            nf = Lf - 60, Lf = 1 + ((Lf = af[sf] + (af[sf + 1] << 8) + (af[sf + 2] << 16) + (af[sf + 3] << 24)) & If[nf]), sf += nf
          }
          if (sf + Lf > df) return !1;
          bf(af, sf, ff, Df, Lf), sf += Lf, Df += Lf
        } else {
          switch (3 & tf) {
            case 1:
              Lf = 4 + (tf >>> 2 & 7), Ef = af[sf] + (tf >>> 5 << 8), sf += 1;
              break;
            case 2:
              if (sf + 1 >= df) return !1;
              Lf = 1 + (tf >>> 2), Ef = af[sf] + (af[sf + 1] << 8), sf += 2;
              break;
            case 3:
              if (sf + 3 >= df) return !1;
              Lf = 1 + (tf >>> 2), Ef = af[sf] + (af[sf + 1] << 8) + (af[sf + 2] << 16) + (af[sf + 3] << 24), sf += 4
          }
          if (0 === Ef || Ef > Df) return !1;
          ef(ff, Df, Ef, Lf), Df += Lf
        } return !0
    }, tf.e = Lf
  },
  39537: ff => {
    ff.exports = function(ff, tf, If, bf) {
      var ef = self || window;
      try {
        try {
          var Lf;
          try {
            Lf = new ef.Blob([ff])
          } catch (df) {
            (Lf = new(ef.BlobBuilder || ef.WebKitBlobBuilder || ef.MozBlobBuilder || ef.MSBlobBuilder)).append(ff), Lf = Lf.getBlob()
          }
          var nf = ef.URL || ef.webkitURL,
            Ef = nf.createObjectURL(Lf),
            af = new ef[tf](Ef, If);
          return nf.revokeObjectURL(Ef), af
        } catch (df) {
          return new ef[tf]("data:application/javascript,".concat(encodeURIComponent(ff)), If)
        }
      } catch (df) {
        if (!bf) throw Error("Inline worker is not supported");
        return new ef[tf](bf, If)
      }
    }
  },
  40984: (ff, tf, If) => {
    If.d(tf, {
      d: () => Lf,
      f: () => ef,
      i: () => df,
      k: () => uf,
      l: () => nf,
      o: () => Xf
    });
    var bf = If(40989);
    const ef = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      Lf = [-1, 1, 2, 3, 4, 5, 6, 8],
      nf = ff => {
        if (!ff || ff.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const tf = new bf.e(ff),
          If = Ef(tf),
          {
            frequencyIndex: ef,
            sampleRate: nf
          } = af(tf),
          df = tf.readBits(4);
        let sf = null;
        df >= 1 && df <= 7 && (sf = Lf[df]);
        let Df = If,
          zf = !1,
          uf = nf;
        if (5 === If || 29 === If) zf = 29 === If, uf = af(tf).sampleRate, Df = Ef(tf), 22 === Df && tf.skipBits(4);
        else
          for (; tf.getBitsLeft() > 15;) {
            const ff = tf.pos;
            if (695 === tf.readBits(11)) {
              5 === Ef(tf) && tf.readBits(1) && (uf = af(tf).sampleRate, tf.getBitsLeft() > 11 && 1352 === tf.readBits(11) && (zf = !!tf.readBits(1)));
              break
            }
            tf.pos = ff + 1
          }
        return null !== sf && sf > 1 && (zf = !1), {
          objectType: If,
          coreObjectType: Df,
          frequencyIndex: ef,
          channelConfiguration: df,
          outputSampleRate: uf,
          outputNumberOfChannels: zf && 1 === sf ? 2 : sf
        }
      },
      Ef = ff => {
        const tf = ff.readBits(5);
        return 31 === tf ? 32 + ff.readBits(6) : tf
      },
      af = ff => {
        const tf = ff.readBits(4);
        return 15 === tf ? {
          frequencyIndex: tf,
          sampleRate: ff.readBits(24)
        } : {
          frequencyIndex: tf,
          sampleRate: tf < ef.length ? ef[tf] : null
        }
      },
      df = ff => {
        const tf = 5 === ff.objectType || 29 === ff.objectType,
          If = 29 === ff.objectType,
          ef = tf ? ff.outputSampleRate / 2 : ff.outputSampleRate,
          nf = If ? 1 : ff.outputNumberOfChannels,
          Ef = Lf.indexOf(nf);
        if (-1 === Ef) throw new TypeError(`Unsupported number of channels: ${ff.outputNumberOfChannels}`);
        let af = 16;
        ff.objectType >= 32 && (af += 6), 15 === zf(ef) && (af += 24), tf && (af += 9, 15 === zf(ff.outputSampleRate) && (af += 24));
        const df = Math.ceil(af / 8),
          uf = new Uint8Array(df),
          Xf = new bf.e(uf);
        return sf(Xf, ff.objectType), Df(Xf, ef), Xf.writeBits(4, Ef), tf && (Df(Xf, ff.outputSampleRate), sf(Xf, 2)), Xf.writeBits(3, 0), uf
      },
      sf = (ff, tf) => {
        tf < 32 ? ff.writeBits(5, tf) : (ff.writeBits(5, 31), ff.writeBits(6, tf - 32))
      },
      Df = (ff, tf) => {
        const If = zf(tf);
        ff.writeBits(4, If), 15 === If && ff.writeBits(24, tf)
      },
      zf = ff => {
        const tf = ef.indexOf(ff);
        return -1 === tf ? 15 : tf
      },
      uf = ff => {
        const tf = new Uint8Array(7),
          If = new bf.e(tf),
          {
            coreObjectType: ef,
            frequencyIndex: Lf,
            channelConfiguration: nf
          } = ff,
          Ef = ef - 1;
        return If.writeBits(12, 4095), If.writeBits(1, 0), If.writeBits(2, 0), If.writeBits(1, 1), If.writeBits(2, Ef), If.writeBits(4, Lf), If.writeBits(1, 0), If.writeBits(3, nf), If.writeBits(1, 0), If.writeBits(1, 0), If.writeBits(1, 0), If.writeBits(1, 0), If.skipBits(13), If.writeBits(11, 2047), If.writeBits(2, 0), {
          header: tf,
          bitstream: If
        }
      },
      Xf = (ff, tf) => {
        ff.pos = 30, ff.writeBits(13, tf)
      }
  },
  40989: (ff, tf, If) => {
    If.d(tf, {
      e: () => bf
    });
    class bf {
      constructor(ff) {
        this.bytes = ff, this.pos = 0
      }
      seekToByte(ff) {
        this.pos = 8 * ff
      }
      readBit() {
        const ff = Math.floor(this.pos / 8),
          tf = this.bytes[ff] ?? 0,
          If = 7 - (7 & this.pos),
          bf = (tf & 1 << If) >> If;
        return this.pos++, bf
      }
      readBits(ff) {
        if (1 === ff) return this.readBit();
        let tf = 0;
        for (let If = 0; If < ff; If++) tf <<= 1, tf |= this.readBit();
        return tf
      }
      writeBits(ff, tf) {
        const If = this.pos + ff;
        for (let bf = this.pos; bf < If; bf++) {
          const ff = Math.floor(bf / 8);
          let ef = this.bytes[ff];
          const Lf = 7 - (7 & bf);
          ef &= ~(1 << Lf), ef |= (tf & 1 << If - bf - 1) >> If - bf - 1 << Lf, this.bytes[ff] = ef
        }
        this.pos = If
      }
      copyBits(ff, tf) {
        let If = 0;
        for (; If < ff - 7; If += 8) this.writeBits(8, tf.readBits(8));
        const bf = ff - If;
        bf > 0 && this.writeBits(bf, tf.readBits(bf))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const ff = this.pos / 8,
          tf = this.bytes[ff] ?? 0;
        return this.pos += 8, tf
      }
      skipBits(ff) {
        this.pos += ff
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const ff = new bf(this.bytes);
        return ff.pos = this.pos, ff
      }
    }
  },
  41e3: (ff, tf, If) => {
    If.d(tf, {
      c: () => tt,
      g: () => af,
      h: () => It,
      i: () => Ff,
      m: () => df,
      n: () => xf,
      q: () => Ct,
      s: () => wf,
      v: () => Uf,
      z: () => Hf,
      B: () => Tf,
      F: () => mf,
      H: () => pf,
      O: () => Zf,
      K: () => Jf,
      Q: () => Qf,
      S: () => Xf,
      V: () => Bf,
      Y: () => Nf,
      _: () => zf,
      ab: () => uf,
      eb: () => ft,
      ib: () => ut,
      lb: () => et,
      nb: () => gf,
      rb: () => Mf,
      tb: () => qf,
      wb: () => rf,
      yb: () => yf
    });
    var bf = If(40992),
      ef = If(40964),
      Lf = If(41003);
    const nf = [48e3, 44100, 32e3],
      Ef = [24e3, 22050, 16e3];
    var af, df, sf = If(40989),
      Df = If(41007);
    ! function(ff) {
      ff[ff.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", ff[ff.SLICE_DPA = 2] = "SLICE_DPA", ff[ff.SLICE_DPB = 3] = "SLICE_DPB", ff[ff.SLICE_DPC = 4] = "SLICE_DPC", ff[ff.IDR = 5] = "IDR", ff[ff.SEI = 6] = "SEI", ff[ff.SPS = 7] = "SPS", ff[ff.PPS = 8] = "PPS", ff[ff.AUD = 9] = "AUD", ff[ff.SPS_EXT = 13] = "SPS_EXT"
    }(af || (af = {})),
    function(ff) {
      ff[ff.RASL_N = 8] = "RASL_N", ff[ff.RASL_R = 9] = "RASL_R", ff[ff.BLA_W_LP = 16] = "BLA_W_LP", ff[ff.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", ff[ff.VPS_NUT = 32] = "VPS_NUT", ff[ff.SPS_NUT = 33] = "SPS_NUT", ff[ff.PPS_NUT = 34] = "PPS_NUT", ff[ff.AUD_NUT = 35] = "AUD_NUT", ff[ff.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", ff[ff.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(df || (df = {}));
    const zf = function*(ff) {
        let tf = 0,
          If = -1;
        for (; tf < ff.length - 2;) {
          const bf = ff.indexOf(0, tf);
          if (-1 === bf || bf >= ff.length - 2) break;
          tf = bf;
          let ef = 0;
          tf + 3 < ff.length && 0 === ff[tf + 1] && 0 === ff[tf + 2] && 1 === ff[tf + 3] ? ef = 4 : 0 === ff[tf + 1] && 1 === ff[tf + 2] && (ef = 3), 0 !== ef ? (-1 !== If && tf > If && (yield {
            offset: If,
            length: tf - If
          }), If = tf + ef, tf = If) : tf++
        } - 1 !== If && If < ff.length && (yield {
          offset: If,
          length: ff.length - If
        })
      },
      uf = function*(ff, tf) {
        let If = 0;
        const bf = new DataView(ff.buffer, ff.byteOffset, ff.byteLength);
        for (; If + tf <= ff.length;) {
          let ff;
          1 === tf ? ff = bf.getUint8(If) : 2 === tf ? ff = bf.getUint16(If, !1) : 3 === tf ? ff = (0, ef.ub)(bf, If, !1) : ((0, ef.R)(4 === tf), ff = bf.getUint32(If, !1)), If += tf, yield {
            offset: If,
            length: ff
          }, If += ff
        }
      },
      Xf = ff => 31 & ff,
      of = ff => {
        const tf = [],
          If = ff.length;
        for (let bf = 0; bf < If; bf++) bf + 2 < If && 0 === ff[bf] && 0 === ff[bf + 1] && 3 === ff[bf + 2] ? (tf.push(0, 0), bf += 2) : tf.push(ff[bf]);
        return new Uint8Array(tf)
      },
      Cf = new Uint8Array([0, 0, 0, 1]),
      wf = ff => {
        const tf = ff.reduce(((ff, tf) => ff + Cf.byteLength + tf.byteLength), 0),
          If = new Uint8Array(tf);
        let bf = 0;
        for (const ef of ff) If.set(Cf, bf), bf += Cf.byteLength, If.set(ef, bf), bf += ef.byteLength;
        return If
      },
      Uf = (ff, tf) => {
        const If = ff.reduce(((ff, If) => ff + tf + If.byteLength), 0),
          bf = new Uint8Array(If);
        let Lf = 0;
        for (const nf of ff) {
          const ff = new DataView(bf.buffer, bf.byteOffset, bf.byteLength);
          switch (tf) {
            case 1:
              ff.setUint8(Lf, nf.byteLength);
              break;
            case 2:
              ff.setUint16(Lf, nf.byteLength, !1);
              break;
            case 3:
              (0, ef.fd)(ff, Lf, nf.byteLength, !1);
              break;
            case 4:
              ff.setUint32(Lf, nf.byteLength, !1)
          }
          Lf += tf, bf.set(nf, Lf), Lf += nf.byteLength
        }
        return bf
      },
      Jf = ff => {
        try {
          const tf = [],
            If = [],
            bf = [];
          for (const ef of zf(ff)) {
            const Lf = ff.subarray(ef.offset, ef.offset + ef.length),
              nf = Xf(Lf[0]);
            nf === af.SPS ? tf.push(Lf) : nf === af.PPS ? If.push(Lf) : nf === af.SPS_EXT && bf.push(Lf)
          }
          if (0 === tf.length) return null;
          if (0 === If.length) return null;
          const Lf = tf[0],
            nf = kf(Lf);
          (0, ef.R)(null !== nf);
          const Ef = 100 === nf.profileIdc || 110 === nf.profileIdc || 122 === nf.profileIdc || 144 === nf.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: nf.profileIdc,
            profileCompatibility: nf.constraintFlags,
            avcLevelIndication: nf.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: tf,
            pictureParameterSets: If,
            chromaFormat: Ef ? nf.chromaFormatIdc : null,
            bitDepthLumaMinus8: Ef ? nf.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: Ef ? nf.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: Ef ? bf : null
          }
        } catch (tf) {
          return Lf.c._error("Error building AVC Decoder Configuration Record:", tf), null
        }
      },
      rf = ff => {
        const tf = [];
        tf.push(ff.configurationVersion), tf.push(ff.avcProfileIndication), tf.push(ff.profileCompatibility), tf.push(ff.avcLevelIndication), tf.push(252 | 3 & ff.lengthSizeMinusOne), tf.push(224 | 31 & ff.sequenceParameterSets.length);
        for (const If of ff.sequenceParameterSets) {
          const ff = If.byteLength;
          tf.push(ff >> 8), tf.push(255 & ff);
          for (let bf = 0; bf < ff; bf++) tf.push(If[bf])
        }
        tf.push(ff.pictureParameterSets.length);
        for (const If of ff.pictureParameterSets) {
          const ff = If.byteLength;
          tf.push(ff >> 8), tf.push(255 & ff);
          for (let bf = 0; bf < ff; bf++) tf.push(If[bf])
        }
        if ((100 === ff.avcProfileIndication || 110 === ff.avcProfileIndication || 122 === ff.avcProfileIndication || 144 === ff.avcProfileIndication) && null !== ff.chromaFormat) {
          (0, ef.R)(null !== ff.bitDepthLumaMinus8), (0, ef.R)(null !== ff.bitDepthChromaMinus8), (0, ef.R)(null !== ff.sequenceParameterSetExt), tf.push(252 | 3 & ff.chromaFormat), tf.push(248 | 7 & ff.bitDepthLumaMinus8), tf.push(248 | 7 & ff.bitDepthChromaMinus8), tf.push(ff.sequenceParameterSetExt.length);
          for (const If of ff.sequenceParameterSetExt) {
            const ff = If.byteLength;
            tf.push(ff >> 8), tf.push(255 & ff);
            for (let bf = 0; bf < ff; bf++) tf.push(If[bf])
          }
        }
        return new Uint8Array(tf)
      },
      Tf = ff => {
        try {
          const tf = (0, ef.qd)(ff);
          let If = 0;
          const bf = tf.getUint8(If++),
            Lf = tf.getUint8(If++),
            nf = tf.getUint8(If++),
            Ef = tf.getUint8(If++),
            af = 3 & tf.getUint8(If++),
            df = 31 & tf.getUint8(If++),
            sf = [];
          for (let ef = 0; ef < df; ef++) {
            const bf = tf.getUint16(If, !1);
            If += 2, sf.push(ff.subarray(If, If + bf)), If += bf
          }
          const Df = tf.getUint8(If++),
            zf = [];
          for (let ef = 0; ef < Df; ef++) {
            const bf = tf.getUint16(If, !1);
            If += 2, zf.push(ff.subarray(If, If + bf)), If += bf
          }
          const uf = {
            configurationVersion: bf,
            avcProfileIndication: Lf,
            profileCompatibility: nf,
            avcLevelIndication: Ef,
            lengthSizeMinusOne: af,
            sequenceParameterSets: sf,
            pictureParameterSets: zf,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === Lf || 110 === Lf || 122 === Lf || 144 === Lf) && If + 4 <= ff.length) {
            const bf = 3 & tf.getUint8(If++),
              ef = 7 & tf.getUint8(If++),
              Lf = 7 & tf.getUint8(If++),
              nf = tf.getUint8(If++);
            uf.chromaFormat = bf, uf.bitDepthLumaMinus8 = ef, uf.bitDepthChromaMinus8 = Lf;
            const Ef = [];
            for (let af = 0; af < nf; af++) {
              const bf = tf.getUint16(If, !1);
              If += 2, Ef.push(ff.subarray(If, If + bf)), If += bf
            }
            uf.sequenceParameterSetExt = Ef
          }
          return uf
        } catch (tf) {
          return Lf.c._error("Error deserializing AVC Decoder Configuration Record:", tf), null
        }
      },
      Of = {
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
      kf = ff => {
        try {
          const tf = of(ff),
            If = new sf.e(tf);
          If.skipBits(1), If.skipBits(2);
          if (7 !== If.readBits(5)) return null;
          const Lf = If.readAlignedByte(),
            nf = If.readAlignedByte(),
            Ef = If.readAlignedByte();
          (0, ef.Fc)(If);
          let af = 1,
            df = 0,
            Df = 0,
            zf = 0;
          if (100 === Lf || 110 === Lf || 122 === Lf || 244 === Lf || 44 === Lf || 83 === Lf || 86 === Lf || 118 === Lf || 128 === Lf) {
            af = (0, ef.Fc)(If), 3 === af && (zf = If.readBits(1)), df = (0, ef.Fc)(If), Df = (0, ef.Fc)(If), If.skipBits(1);
            if (If.readBits(1))
              for (let ff = 0; ff < (3 !== af ? 8 : 12); ff++) {
                if (If.readBits(1)) {
                  const tf = ff < 6 ? 16 : 64;
                  let bf = 8,
                    Lf = 8;
                  for (let ff = 0; ff < tf; ff++) {
                    if (0 !== Lf) {
                      Lf = (bf + (0, ef.Ic)(If) + 256) % 256
                    }
                    bf = 0 === Lf ? bf : Lf
                  }
                }
              }
          }(0, ef.Fc)(If);
          const uf = (0, ef.Fc)(If);
          if (0 === uf)(0, ef.Fc)(If);
          else if (1 === uf) {
            If.skipBits(1), (0, ef.Ic)(If), (0, ef.Ic)(If);
            const ff = (0, ef.Fc)(If);
            for (let tf = 0; tf < ff; tf++)(0, ef.Ic)(If)
          }(0, ef.Fc)(If), If.skipBits(1);
          const Xf = (0, ef.Fc)(If),
            Cf = (0, ef.Fc)(If),
            wf = 16 * (Xf + 1),
            Uf = 16 * (Cf + 1);
          let Jf = wf,
            rf = Uf;
          const Tf = If.readBits(1);
          Tf || If.skipBits(1), If.skipBits(1);
          if (If.readBits(1)) {
            const ff = (0, ef.Fc)(If),
              tf = (0, ef.Fc)(If),
              bf = (0, ef.Fc)(If),
              Lf = (0, ef.Fc)(If);
            let nf, Ef;
            if (0 === (0 === zf ? af : 0)) nf = 1, Ef = 2 - Tf;
            else {
              nf = 3 === af ? 1 : 2, Ef = (1 === af ? 2 : 1) * (2 - Tf)
            }
            Jf -= nf * (ff + tf), rf -= Ef * (bf + Lf)
          }
          let kf = 2,
            lf = 2,
            Bf = 2,
            Qf = 0,
            Yf = {
              num: 1,
              den: 1
            },
            Af = null,
            Sf = null,
            Vf = null,
            jf = null;
          const Rf = If.pos;
          if (If.readBits(1)) {
            if (If.readBits(1)) {
              const ff = If.readBits(8);
              if (255 === ff) Yf = {
                num: If.readBits(16),
                den: If.readBits(16)
              };
              else {
                const tf = Of[ff];
                tf && (Yf = tf)
              }
            }
            If.readBits(1) && If.skipBits(1);
            if (If.readBits(1)) {
              If.skipBits(3), Qf = If.readBits(1);
              If.readBits(1) && (kf = If.readBits(8), lf = If.readBits(8), Bf = If.readBits(8))
            }
            If.readBits(1) && ((0, ef.Fc)(If), (0, ef.Fc)(If));
            If.readBits(1) && (If.skipBits(32), If.skipBits(32), If.skipBits(1));
            const ff = If.readBits(1);
            ff && Kf(If);
            const tf = If.readBits(1);
            tf && Kf(If), (ff || tf) && If.skipBits(1), If.skipBits(1), Vf = If.pos, jf = If.readBits(1), jf && (If.skipBits(1), (0, ef.Fc)(If), (0, ef.Fc)(If), (0, ef.Fc)(If), (0, ef.Fc)(If), Af = (0, ef.Fc)(If), Sf = (0, ef.Fc)(If))
          }
          if (null === Af) {
            (0, ef.R)(null === Sf);
            if (44 !== Lf && 86 !== Lf && 100 !== Lf && 110 !== Lf && 122 !== Lf && 244 !== Lf || !(16 & nf)) {
              const ff = Xf + 1,
                tf = (2 - Tf) * (Cf + 1),
                If = bf.d.find((ff => ff.level >= Ef)) ?? (0, ef.hc)(bf.d),
                Lf = Math.min(Math.floor(If.maxDpbMbs / (ff * tf)), 16);
              Af = Lf, Sf = Lf
            } else Af = 0, Sf = 0
          }
          return (0, ef.R)(null !== Sf), {
            emulationUnpreventedBytes: tf,
            profileIdc: Lf,
            constraintFlags: nf,
            levelIdc: Ef,
            frameMbsOnlyFlag: Tf,
            chromaFormatIdc: af,
            bitDepthLumaMinus8: df,
            bitDepthChromaMinus8: Df,
            codedWidth: wf,
            codedHeight: Uf,
            displayWidth: Jf,
            displayHeight: rf,
            pixelAspectRatio: Yf,
            colourPrimaries: kf,
            matrixCoefficients: Bf,
            transferCharacteristics: lf,
            fullRangeFlag: Qf,
            numReorderFrames: Af,
            maxDecFrameBuffering: Sf,
            vuiParametersFlagBitOffset: Rf,
            bitstreamRestrictionFlagBitOffset: Vf,
            bitstreamRestrictionFlag: jf
          }
        } catch (tf) {
          return Lf.c._error("Error parsing AVC SPS:", tf), null
        }
      },
      Kf = ff => {
        const tf = (0, ef.Fc)(ff);
        ff.skipBits(4), ff.skipBits(4);
        for (let If = 0; If <= tf; If++)(0, ef.Fc)(ff), (0, ef.Fc)(ff), ff.skipBits(1);
        ff.skipBits(5), ff.skipBits(5), ff.skipBits(5), ff.skipBits(5)
      },
      lf = (ff, tf) => {
        if (tf.description) {
          const If = 3 & (0, ef.td)(tf.description)[21];
          return uf(ff, If + 1)
        }
        return zf(ff)
      },
      Bf = ff => ff >> 1 & 63,
      Qf = ff => {
        try {
          const tf = [],
            If = [],
            bf = [],
            nf = [];
          for (const ef of zf(ff)) {
            const Lf = ff.subarray(ef.offset, ef.offset + ef.length),
              Ef = Bf(Lf[0]);
            Ef === df.VPS_NUT ? tf.push(Lf) : Ef === df.SPS_NUT ? If.push(Lf) : Ef === df.PPS_NUT ? bf.push(Lf) : Ef !== df.PREFIX_SEI_NUT && Ef !== df.SUFFIX_SEI_NUT || nf.push(Lf)
          }
          if (0 === If.length || 0 === bf.length) return null;
          const Ef = (ff => {
            try {
              const tf = new sf.e(of(ff));
              tf.skipBits(16), tf.readBits(4);
              const If = tf.readBits(3),
                bf = tf.readBits(1),
                {
                  general_profile_space: Lf,
                  general_tier_flag: nf,
                  general_profile_idc: Ef,
                  general_profile_compatibility_flags: af,
                  general_constraint_indicator_flags: df,
                  general_level_idc: Df
                } = Yf(tf, If);
              (0, ef.Fc)(tf);
              const zf = (0, ef.Fc)(tf);
              let uf = 0;
              3 === zf && (uf = tf.readBits(1));
              const Xf = (0, ef.Fc)(tf),
                Cf = (0, ef.Fc)(tf);
              let wf = Xf,
                Uf = Cf;
              if (tf.readBits(1)) {
                const ff = (0, ef.Fc)(tf),
                  If = (0, ef.Fc)(tf),
                  bf = (0, ef.Fc)(tf),
                  Lf = (0, ef.Fc)(tf);
                let nf = 1,
                  Ef = 1;
                const af = 0 === uf ? zf : 0;
                1 === af ? (nf = 2, Ef = 2) : 2 === af && (nf = 2, Ef = 1), wf -= (ff + If) * nf, Uf -= (bf + Lf) * Ef
              }
              const Jf = (0, ef.Fc)(tf),
                rf = (0, ef.Fc)(tf);
              (0, ef.Fc)(tf);
              const Tf = tf.readBits(1);
              let Of = 0;
              for (let ff = Tf ? 0 : If; ff <= If; ff++)(0, ef.Fc)(tf), Of = (0, ef.Fc)(tf), (0, ef.Fc)(tf);
              (0, ef.Fc)(tf), (0, ef.Fc)(tf), (0, ef.Fc)(tf), (0, ef.Fc)(tf), (0, ef.Fc)(tf), (0, ef.Fc)(tf), tf.readBits(1) && tf.readBits(1) && Af(tf), tf.skipBits(1), tf.skipBits(1), tf.readBits(1) && (tf.skipBits(4), tf.skipBits(4), (0, ef.Fc)(tf), (0, ef.Fc)(tf), tf.skipBits(1));
              const kf = (0, ef.Fc)(tf);
              if (Sf(tf, kf), tf.readBits(1)) {
                const ff = (0, ef.Fc)(tf);
                for (let If = 0; If < ff; If++)(0, ef.Fc)(tf), tf.skipBits(1)
              }
              tf.skipBits(1), tf.skipBits(1);
              let Kf = 2,
                lf = 2,
                Bf = 2,
                Qf = 0,
                Vf = 0,
                Rf = {
                  num: 1,
                  den: 1
                };
              if (tf.readBits(1)) {
                const ff = jf(tf, If);
                Rf = ff.pixelAspectRatio, Kf = ff.colourPrimaries, lf = ff.transferCharacteristics, Bf = ff.matrixCoefficients, Qf = ff.fullRangeFlag, Vf = ff.minSpatialSegmentationIdc
              }
              return {
                displayWidth: wf,
                displayHeight: Uf,
                pixelAspectRatio: Rf,
                colourPrimaries: Kf,
                transferCharacteristics: lf,
                matrixCoefficients: Bf,
                fullRangeFlag: Qf,
                maxDecFrameBuffering: Of + 1,
                spsMaxSubLayersMinus1: If,
                spsTemporalIdNestingFlag: bf,
                generalProfileSpace: Lf,
                generalTierFlag: nf,
                generalProfileIdc: Ef,
                generalProfileCompatibilityFlags: af,
                generalConstraintIndicatorFlags: df,
                generalLevelIdc: Df,
                chromaFormatIdc: zf,
                bitDepthLumaMinus8: Jf,
                bitDepthChromaMinus8: rf,
                minSpatialSegmentationIdc: Vf
              }
            } catch (tf) {
              return Lf.c._error("Error parsing HEVC SPS:", tf), null
            }
          })(If[0]);
          if (!Ef) return null;
          let af = 0;
          if (bf.length > 0) {
            const ff = bf[0],
              tf = new sf.e(of(ff));
            tf.skipBits(16), (0, ef.Fc)(tf), (0, ef.Fc)(tf), tf.skipBits(1), tf.skipBits(1), tf.skipBits(3), tf.skipBits(1), tf.skipBits(1), (0, ef.Fc)(tf), (0, ef.Fc)(tf), (0, ef.Ic)(tf), tf.skipBits(1), tf.skipBits(1), tf.readBits(1) && (0, ef.Fc)(tf), (0, ef.Ic)(tf), (0, ef.Ic)(tf), tf.skipBits(1), tf.skipBits(1), tf.skipBits(1), tf.skipBits(1);
            const If = tf.readBits(1),
              Lf = tf.readBits(1);
            af = If || Lf ? If && !Lf ? 2 : !If && Lf ? 3 : 0 : 0
          }
          const Df = [...tf.length ? [{
            arrayCompleteness: 1,
            nalUnitType: df.VPS_NUT,
            nalUnits: tf
          }] : [], ...If.length ? [{
            arrayCompleteness: 1,
            nalUnitType: df.SPS_NUT,
            nalUnits: If
          }] : [], ...bf.length ? [{
            arrayCompleteness: 1,
            nalUnitType: df.PPS_NUT,
            nalUnits: bf
          }] : [], ...nf.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Bf(nf[0][0]),
            nalUnits: nf
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: Ef.generalProfileSpace,
            generalTierFlag: Ef.generalTierFlag,
            generalProfileIdc: Ef.generalProfileIdc,
            generalProfileCompatibilityFlags: Ef.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: Ef.generalConstraintIndicatorFlags,
            generalLevelIdc: Ef.generalLevelIdc,
            minSpatialSegmentationIdc: Ef.minSpatialSegmentationIdc,
            parallelismType: af,
            chromaFormatIdc: Ef.chromaFormatIdc,
            bitDepthLumaMinus8: Ef.bitDepthLumaMinus8,
            bitDepthChromaMinus8: Ef.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: Ef.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: Ef.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: Df
          }
        } catch (tf) {
          return Lf.c._error("Error building HEVC Decoder Configuration Record:", tf), null
        }
      },
      Yf = (ff, tf) => {
        const If = ff.readBits(2),
          bf = ff.readBits(1),
          ef = ff.readBits(5);
        let Lf = 0;
        for (let sf = 0; sf < 32; sf++) Lf = Lf << 1 | ff.readBits(1);
        const nf = new Uint8Array(6);
        for (let sf = 0; sf < 6; sf++) nf[sf] = ff.readBits(8);
        const Ef = ff.readBits(8),
          af = [],
          df = [];
        for (let sf = 0; sf < tf; sf++) af.push(ff.readBits(1)), df.push(ff.readBits(1));
        if (tf > 0)
          for (let sf = tf; sf < 8; sf++) ff.skipBits(2);
        for (let sf = 0; sf < tf; sf++) af[sf] && ff.skipBits(88), df[sf] && ff.skipBits(8);
        return {
          general_profile_space: If,
          general_tier_flag: bf,
          general_profile_idc: ef,
          general_profile_compatibility_flags: Lf,
          general_constraint_indicator_flags: nf,
          general_level_idc: Ef
        }
      },
      Af = ff => {
        for (let tf = 0; tf < 4; tf++)
          for (let If = 0; If < (3 === tf ? 2 : 6); If++) {
            if (ff.readBits(1)) {
              const If = Math.min(64, 1 << 4 + (tf << 1));
              tf > 1 && (0, ef.Ic)(ff);
              for (let tf = 0; tf < If; tf++)(0, ef.Ic)(ff)
            } else(0, ef.Fc)(ff)
          }
      },
      Sf = (ff, tf) => {
        const If = [];
        for (let bf = 0; bf < tf; bf++) If[bf] = Vf(ff, bf, tf, If)
      },
      Vf = (ff, tf, If, bf) => {
        let Lf = 0,
          nf = 0,
          Ef = 0;
        if (0 !== tf && (nf = ff.readBits(1)), nf) {
          if (tf === If) {
            Ef = tf - ((0, ef.Fc)(ff) + 1)
          } else Ef = tf - 1;
          ff.readBits(1), (0, ef.Fc)(ff);
          const nf = bf[Ef] ?? 0;
          for (let tf = 0; tf <= nf; tf++) {
            ff.readBits(1) || ff.readBits(1)
          }
          Lf = bf[Ef]
        } else {
          const tf = (0, ef.Fc)(ff),
            If = (0, ef.Fc)(ff);
          for (let bf = 0; bf < tf; bf++)(0, ef.Fc)(ff), ff.readBits(1);
          for (let bf = 0; bf < If; bf++)(0, ef.Fc)(ff), ff.readBits(1);
          Lf = tf + If
        }
        return Lf
      },
      jf = (ff, tf) => {
        let If = 2,
          bf = 2,
          Lf = 2,
          nf = 0,
          Ef = 0,
          af = {
            num: 1,
            den: 1
          };
        if (ff.readBits(1)) {
          const tf = ff.readBits(8);
          if (255 === tf) af = {
            num: ff.readBits(16),
            den: ff.readBits(16)
          };
          else {
            const ff = Of[tf];
            ff && (af = ff)
          }
        }
        return ff.readBits(1) && ff.readBits(1), ff.readBits(1) && (ff.readBits(3), nf = ff.readBits(1), ff.readBits(1) && (If = ff.readBits(8), bf = ff.readBits(8), Lf = ff.readBits(8))), ff.readBits(1) && ((0, ef.Fc)(ff), (0, ef.Fc)(ff)), ff.readBits(1), ff.readBits(1), ff.readBits(1), ff.readBits(1) && ((0, ef.Fc)(ff), (0, ef.Fc)(ff), (0, ef.Fc)(ff), (0, ef.Fc)(ff)), ff.readBits(1) && (ff.readBits(32), ff.readBits(32), ff.readBits(1) && (0, ef.Fc)(ff), ff.readBits(1) && Rf(ff, !0, tf)), ff.readBits(1) && (ff.readBits(1), ff.readBits(1), ff.readBits(1), Ef = (0, ef.Fc)(ff), (0, ef.Fc)(ff), (0, ef.Fc)(ff), (0, ef.Fc)(ff), (0, ef.Fc)(ff)), {
          pixelAspectRatio: af,
          colourPrimaries: If,
          transferCharacteristics: bf,
          matrixCoefficients: Lf,
          fullRangeFlag: nf,
          minSpatialSegmentationIdc: Ef
        }
      },
      Rf = (ff, tf, If) => {
        let bf = !1,
          Lf = !1,
          nf = !1;
        tf && (bf = 1 === ff.readBits(1), Lf = 1 === ff.readBits(1), (bf || Lf) && (nf = 1 === ff.readBits(1), nf && (ff.readBits(8), ff.readBits(5), ff.readBits(1), ff.readBits(5)), ff.readBits(4), ff.readBits(4), nf && ff.readBits(4), ff.readBits(5), ff.readBits(5), ff.readBits(5)));
        for (let Ef = 0; Ef <= If; Ef++) {
          let tf = !0;
          1 === ff.readBits(1) || (tf = 1 === ff.readBits(1));
          let If = !1;
          tf ? (0, ef.Fc)(ff) : If = 1 === ff.readBits(1);
          let Ef = 1;
          if (!If) {
            Ef = (0, ef.Fc)(ff) + 1
          }
          bf && Pf(ff, Ef, nf), Lf && Pf(ff, Ef, nf)
        }
      },
      Pf = (ff, tf, If) => {
        for (let bf = 0; bf < tf; bf++)(0, ef.Fc)(ff), (0, ef.Fc)(ff), If && ((0, ef.Fc)(ff), (0, ef.Fc)(ff)), ff.readBits(1)
      },
      yf = ff => {
        const tf = [];
        tf.push(ff.configurationVersion), tf.push((3 & ff.generalProfileSpace) << 6 | (1 & ff.generalTierFlag) << 5 | 31 & ff.generalProfileIdc), tf.push(ff.generalProfileCompatibilityFlags >>> 24 & 255), tf.push(ff.generalProfileCompatibilityFlags >>> 16 & 255), tf.push(ff.generalProfileCompatibilityFlags >>> 8 & 255), tf.push(255 & ff.generalProfileCompatibilityFlags), tf.push(...ff.generalConstraintIndicatorFlags), tf.push(255 & ff.generalLevelIdc), tf.push(240 | ff.minSpatialSegmentationIdc >> 8 & 15), tf.push(255 & ff.minSpatialSegmentationIdc), tf.push(252 | 3 & ff.parallelismType), tf.push(252 | 3 & ff.chromaFormatIdc), tf.push(248 | 7 & ff.bitDepthLumaMinus8), tf.push(248 | 7 & ff.bitDepthChromaMinus8), tf.push(ff.avgFrameRate >> 8 & 255), tf.push(255 & ff.avgFrameRate), tf.push((3 & ff.constantFrameRate) << 6 | (7 & ff.numTemporalLayers) << 3 | (1 & ff.temporalIdNested) << 2 | 3 & ff.lengthSizeMinusOne), tf.push(255 & ff.arrays.length);
        for (const If of ff.arrays) {
          tf.push((1 & If.arrayCompleteness) << 7 | 63 & If.nalUnitType), tf.push(If.nalUnits.length >> 8 & 255), tf.push(255 & If.nalUnits.length);
          for (const ff of If.nalUnits) {
            tf.push(ff.length >> 8 & 255), tf.push(255 & ff.length);
            for (let If = 0; If < ff.length; If++) tf.push(ff[If])
          }
        }
        return new Uint8Array(tf)
      },
      mf = ff => {
        try {
          const tf = (0, ef.qd)(ff);
          let If = 0;
          const bf = tf.getUint8(If++),
            Lf = tf.getUint8(If++),
            nf = Lf >> 6 & 3,
            Ef = Lf >> 5 & 1,
            af = 31 & Lf,
            df = tf.getUint32(If, !1);
          If += 4;
          const sf = ff.subarray(If, If + 6);
          If += 6;
          const Df = tf.getUint8(If++),
            zf = (15 & tf.getUint8(If++)) << 8 | tf.getUint8(If++),
            uf = 3 & tf.getUint8(If++),
            Xf = 3 & tf.getUint8(If++),
            of = 7 & tf.getUint8(If++),
            Cf = 7 & tf.getUint8(If++),
            wf = tf.getUint16(If, !1);
          If += 2;
          const Uf = tf.getUint8(If++),
            Jf = Uf >> 6 & 3,
            rf = Uf >> 3 & 7,
            Tf = Uf >> 2 & 1,
            Of = 3 & Uf,
            kf = tf.getUint8(If++),
            Kf = [];
          for (let ef = 0; ef < kf; ef++) {
            const bf = tf.getUint8(If++),
              ef = bf >> 7 & 1,
              Lf = 63 & bf,
              nf = tf.getUint16(If, !1);
            If += 2;
            const Ef = [];
            for (let af = 0; af < nf; af++) {
              const bf = tf.getUint16(If, !1);
              If += 2, Ef.push(ff.subarray(If, If + bf)), If += bf
            }
            Kf.push({
              arrayCompleteness: ef,
              nalUnitType: Lf,
              nalUnits: Ef
            })
          }
          return {
            configurationVersion: bf,
            generalProfileSpace: nf,
            generalTierFlag: Ef,
            generalProfileIdc: af,
            generalProfileCompatibilityFlags: df,
            generalConstraintIndicatorFlags: sf,
            generalLevelIdc: Df,
            minSpatialSegmentationIdc: zf,
            parallelismType: uf,
            chromaFormatIdc: Xf,
            bitDepthLumaMinus8: of,
            bitDepthChromaMinus8: Cf,
            avgFrameRate: wf,
            constantFrameRate: Jf,
            numTemporalLayers: rf,
            temporalIdNested: Tf,
            lengthSizeMinusOne: Of,
            arrays: Kf
          }
        } catch (tf) {
          return Lf.c._error("Error deserializing HEVC Decoder Configuration Record:", tf), null
        }
      };
    var hf;
    ! function(ff) {
      ff[ff.audAllowed = 0] = "audAllowed", ff[ff.beforeFirstVcl = 1] = "beforeFirstVcl", ff[ff.afterFirstVcl = 2] = "afterFirstVcl", ff[ff.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", ff[ff.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(hf || (hf = {}));
    const vf = {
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
      Nf = ff => {
        const tf = new sf.e(ff);
        if (2 !== tf.readBits(2)) return null;
        const If = tf.readBits(1),
          Lf = (tf.readBits(1) << 1) + If;
        3 === Lf && tf.skipBits(1);
        if (1 === tf.readBits(1)) return null;
        if (0 !== tf.readBits(1)) return null;
        tf.skipBits(2);
        if (4817730 !== tf.readBits(24)) return null;
        let nf = 8;
        if (Lf >= 2) {
          nf = tf.readBits(1) ? 12 : 10
        }
        const Ef = tf.readBits(3);
        let af = 0,
          df = 0;
        if (7 !== Ef) {
          if (df = tf.readBits(1), 1 === Lf || 3 === Lf) {
            const ff = tf.readBits(1),
              If = tf.readBits(1);
            af = ff || If ? ff && !If ? 2 : 1 : 3, tf.skipBits(1)
          } else af = 1
        } else af = 3, df = 1;
        const Df = (tf.readBits(16) + 1) * (tf.readBits(16) + 1);
        let zf = (0, ef.hc)(bf.o).level;
        for (const ef of bf.o)
          if (Df <= ef.maxPictureSize) {
            zf = ef.level;
            break
          } const uf = vf[Ef];
        return {
          profile: Lf,
          level: zf,
          bitDepth: nf,
          chromaSubsampling: af,
          videoFullRangeFlag: df,
          colourPrimaries: uf?.colourPrimaries ?? 2,
          transferCharacteristics: uf?.transferCharacteristics ?? 2,
          matrixCoefficients: uf?.matrixCoefficients ?? 2
        }
      },
      Gf = function*(ff) {
        const tf = new sf.e(ff),
          If = () => {
            let ff = 0;
            for (let If = 0; If < 8; If++) {
              const bf = tf.readAlignedByte();
              if (ff += (127 & bf) * 2 ** (7 * If), !(128 & bf)) break;
              if (7 === If && 128 & bf) return null
            }
            return ff > 2 ** 32 - 1 ? null : ff
          };
        for (; tf.getBitsLeft() >= 8;) {
          tf.skipBits(1);
          const bf = tf.readBits(4),
            Lf = tf.readBits(1),
            nf = tf.readBits(1);
          let Ef;
          if (tf.skipBits(1), Lf && tf.skipBits(8), nf) {
            const ff = If();
            if (null === ff) return;
            Ef = ff
          } else Ef = Math.floor(tf.getBitsLeft() / 8);
          (0, ef.R)(tf.pos % 8 === 0), yield {
            type: bf,
            data: ff.subarray(tf.pos / 8, tf.pos / 8 + Ef)
          }, tf.skipBits(8 * Ef)
        }
      },
      Zf = ff => {
        for (const {
            type: tf,
            data: If
          }
          of Gf(ff)) {
          if (1 !== tf) continue;
          const ff = new sf.e(If),
            bf = ff.readBits(3),
            ef = (ff.readBits(1), ff.readBits(1));
          let Lf = 0,
            nf = 0,
            Ef = 0;
          if (ef) Lf = ff.readBits(5);
          else {
            let tf = 0;
            if (ff.readBits(1)) {
              ff.skipBits(32), ff.skipBits(32);
              if (ff.readBits(1)) {
                let tf = 0;
                for (; tf < 32 && !ff.readBits(1);) tf++;
                tf < 32 && ff.skipBits(tf)
              }
              tf = ff.readBits(1), tf && (Ef = ff.readBits(5), ff.skipBits(32), ff.skipBits(5), ff.skipBits(5))
            }
            const If = ff.readBits(1),
              bf = ff.readBits(5);
            for (let ef = 0; ef <= bf; ef++) {
              ff.skipBits(12);
              const bf = ff.readBits(5);
              if (0 === ef && (Lf = bf), bf > 7) {
                const tf = ff.readBits(1);
                0 === ef && (nf = tf)
              }
              if (tf) {
                if (ff.readBits(1)) {
                  const tf = Ef + 1;
                  ff.skipBits(tf), ff.skipBits(tf), ff.skipBits(1)
                }
              }
              if (If) {
                ff.readBits(1) && ff.skipBits(4)
              }
            }
          }
          const af = ff.readBits(4),
            df = ff.readBits(4),
            Df = af + 1;
          ff.skipBits(Df);
          const zf = df + 1;
          ff.skipBits(zf);
          let uf = 0;
          if (uf = ef ? 0 : ff.readBits(1), uf && (ff.skipBits(4), ff.skipBits(3)), ff.skipBits(1), ff.skipBits(1), ff.skipBits(1), !ef) {
            ff.skipBits(1), ff.skipBits(1), ff.skipBits(1), ff.skipBits(1);
            const tf = ff.readBits(1);
            tf && (ff.skipBits(1), ff.skipBits(1));
            let If = 0;
            if (If = ff.readBits(1) ? 2 : ff.readBits(1), If > 0) {
              ff.readBits(1) || ff.skipBits(1)
            }
            tf && ff.skipBits(3)
          }
          ff.skipBits(1), ff.skipBits(1), ff.skipBits(1);
          const Xf = ff.readBits(1);
          let of = 8;
          if (2 === bf && Xf) {
            of = ff.readBits(1) ? 12 : 10
          } else bf <= 2 && (of = Xf ? 10 : 8);
          let Cf = 0;
          1 !== bf && (Cf = ff.readBits(1));
          let wf = 2,
            Uf = 2,
            Jf = 2;
          ff.readBits(1) && (wf = ff.readBits(8), Uf = ff.readBits(8), Jf = ff.readBits(8));
          let rf = 0,
            Tf = 1,
            Of = 1,
            kf = 0;
          return Cf ? rf = ff.readBits(1) : 1 === wf && 13 === Uf && 0 === Jf ? (rf = 1, Tf = 0, Of = 0) : (rf = ff.readBits(1), 0 === bf ? (Tf = 1, Of = 1) : 1 === bf ? (Tf = 0, Of = 0) : 12 === of ? (Tf = ff.readBits(1), Of = Tf ? ff.readBits(1) : 0) : (Tf = 1, Of = 0), Tf && Of && (kf = ff.readBits(2))), {
            profile: bf,
            level: Lf,
            tier: nf,
            bitDepth: of,
            monochrome: Cf,
            chromaSubsamplingX: Tf,
            chromaSubsamplingY: Of,
            chromaSamplePosition: kf,
            videoFullRangeFlag: rf,
            colourPrimaries: wf,
            transferCharacteristics: Uf,
            matrixCoefficients: Jf
          }
        }
        return null
      },
      xf = ff => 2 !== ff.colourPrimaries || 2 !== ff.transferCharacteristics || 2 !== ff.matrixCoefficients,
      Mf = ff => {
        const tf = (0, ef.qd)(ff),
          If = tf.getUint8(9),
          bf = tf.getUint16(10, !0),
          Lf = tf.getUint32(12, !0),
          nf = tf.getInt16(16, !0),
          Ef = tf.getUint8(18);
        let af = null;
        return Ef && (af = ff.subarray(19, 21 + If)), {
          outputChannelCount: If,
          preSkip: bf,
          inputSampleRate: Lf,
          outputGain: nf,
          channelMappingFamily: Ef,
          channelMappingTable: af
        }
      },
      Wf = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      qf = ff => {
        const tf = ff[0] >> 3,
          If = 3 & ff[0];
        let bf;
        return bf = 0 === If ? 1 : 1 === If || 2 === If ? 2 : 63 & ff[1], {
          durationInSamples: Wf[tf] * bf
        }
      },
      gf = ff => {
        if (ff.length < 7) throw new Error("Setup header is too short.");
        if (5 !== ff[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...ff.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const tf = ff.length,
          If = new Uint8Array(tf);
        for (let sf = 0; sf < tf; sf++) If[sf] = ff[tf - 1 - sf];
        const bf = new sf.e(If);
        let ef = 0;
        for (; bf.getBitsLeft() > 97;)
          if (1 === bf.readBits(1)) {
            ef = bf.pos;
            break
          } if (0 === ef) throw new Error("Invalid Setup header: framing bit not found.");
        let Lf = 0,
          nf = !1,
          Ef = 0;
        for (; bf.getBitsLeft() >= 97;) {
          const ff = bf.pos,
            tf = bf.readBits(8),
            If = bf.readBits(16),
            ef = bf.readBits(16);
          if (tf > 63 || 0 !== If || 0 !== ef) {
            bf.pos = ff;
            break
          }
          if (bf.skipBits(1), Lf++, Lf > 64) break;
          bf.clone().readBits(6) + 1 === Lf && (nf = !0, Ef = Lf)
        }
        if (!nf) throw new Error("Invalid Setup header: mode header not found.");
        if (Ef > 63) throw new Error(`Unsupported mode count: ${Ef}.`);
        const af = Ef;
        bf.pos = 0, bf.skipBits(ef);
        const df = Array(af).fill(0);
        for (let sf = af - 1; sf >= 0; sf--) bf.skipBits(40), df[sf] = bf.readBits(1);
        return {
          modeBlockflags: df
        }
      },
      pf = (ff, tf, If) => {
        switch (ff) {
          case "avc":
            for (const ff of ((ff, tf) => {
                if (tf.description) {
                  const If = 3 & (0, ef.td)(tf.description)[4];
                  return uf(ff, If + 1)
                }
                return zf(ff)
              })(If, tf)) {
              const tf = If[ff.offset],
                bf = Xf(tf);
              if (bf >= af.NON_IDR_SLICE && bf <= af.SLICE_DPC) return "delta";
              if (bf === af.IDR) return "key";
              if (bf === af.SEI && !(0, ef.Eb)()) {
                const tf = If.subarray(ff.offset, ff.offset + ff.length),
                  bf = of(tf);
                let Lf = 1;
                do {
                  let ff = 0;
                  for (;;) {
                    const tf = bf[Lf++];
                    if (void 0 === tf) break;
                    if (ff += tf, tf < 255) break
                  }
                  let tf = 0;
                  for (;;) {
                    const ff = bf[Lf++];
                    if (void 0 === ff) break;
                    if (tf += ff, ff < 255) break
                  }
                  if (ff === 6) {
                    const ff = new sf.e(bf);
                    ff.pos = 8 * Lf;
                    const tf = (0, ef.Fc)(ff),
                      If = ff.readBits(1);
                    if (0 === tf && 1 === If) return "key"
                  }
                  Lf += tf
                } while (Lf < bf.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const ff of lf(If, tf)) {
              const tf = Bf(If[ff.offset]);
              if (tf < df.BLA_W_LP) return "delta";
              if (tf <= df.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & If[0]) ? "key" : "delta";
          case "vp9": {
            const ff = new sf.e(If);
            if (2 !== ff.readBits(2)) return null;
            const tf = ff.readBits(1);
            3 === (ff.readBits(1) << 1) + tf && ff.skipBits(1);
            if (ff.readBits(1)) return null;
            return 0 === ff.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let ff = !1;
            for (const {
                type: tf,
                data: bf
              }
              of Gf(If))
              if (1 === tf) {
                const tf = new sf.e(bf);
                tf.skipBits(4), ff = !!tf.readBits(1)
              } else if (3 === tf || 6 === tf || 7 === tf) {
              if (ff) return "key";
              const tf = new sf.e(bf);
              if (tf.readBits(1)) return null;
              return 0 === tf.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, ef.P)(ff), (0, ef.R)(!1)
        }
      };
    var Ff;
    ! function(ff) {
      ff[ff.STREAMINFO = 0] = "STREAMINFO", ff[ff.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", ff[ff.PICTURE = 6] = "PICTURE"
    }(Ff || (Ff = {}));
    const Hf = (ff, tf, If) => {
        const bf = [ff],
          Lf = ef.jd.encode(Df.d);
        let nf = new Uint8Array(4 + Lf.length),
          Ef = new DataView(nf.buffer);
        Ef.setUint32(0, Lf.length, !0), nf.set(Lf, 4), bf.push(nf);
        const af = [],
          df = (ff, tf) => {
            const If = `${ff}=${tf}`,
              Lf = ef.jd.encode(If);
            nf = new Uint8Array(4 + Lf.length), Ef = new DataView(nf.buffer), Ef.setUint32(0, Lf.length, !0), nf.set(Lf, 4), bf.push(nf), af.push(ff)
          };
        for (const {
            key: Df,
            value: of
          }
          of(0, ef.ec)(tf)) switch (Df) {
          case "title":
            df("TITLE", of);
            break;
          case "description":
            df("DESCRIPTION", of);
            break;
          case "artist":
            df("ARTIST", of);
            break;
          case "album":
            df("ALBUM", of);
            break;
          case "albumArtist":
            df("ALBUMARTIST", of);
            break;
          case "genre":
            df("GENRE", of);
            break;
          case "date":
            df("DATE", of.toISOString().slice(0, 10));
            break;
          case "comment":
            df("COMMENT", of);
            break;
          case "lyrics":
            df("LYRICS", of);
            break;
          case "trackNumber":
            df("TRACKNUMBER", of.toString());
            break;
          case "tracksTotal":
            df("TRACKTOTAL", of.toString());
            break;
          case "discNumber":
            df("DISCNUMBER", of.toString());
            break;
          case "discsTotal":
            df("DISCTOTAL", of.toString());
            break;
          case "beatsPerMinute":
            df("BPM", of.toString());
            break;
          case "images":
            if (!If) break;
            for (const ff of of) {
              const tf = "coverFront" === ff.kind ? 3 : "coverBack" === ff.kind ? 4 : 0,
                If = new Uint8Array(ff.mimeType.length);
              for (let ef = 0; ef < ff.mimeType.length; ef++) If[ef] = ff.mimeType.charCodeAt(ef);
              const bf = ef.jd.encode(ff.description ?? ""),
                Lf = new Uint8Array(8 + If.length + 4 + bf.length + 16 + 4 + ff.data.length),
                nf = (0, ef.qd)(Lf);
              nf.setUint32(0, tf, !1), nf.setUint32(4, If.length, !1), Lf.set(If, 8), nf.setUint32(8 + If.length, bf.length, !1), Lf.set(bf, 12 + If.length), nf.setUint32(28 + If.length + bf.length, ff.data.length, !1), Lf.set(ff.data, 32 + If.length + bf.length);
              df("METADATA_BLOCK_PICTURE", (0, ef.T)(Lf))
            }
            break;
          case "raw":
            break;
          default:
            (0, ef.P)(Df)
        }
        if (tf.raw)
          for (const ef in tf.raw) {
            const ff = tf.raw[ef] ?? tf.raw[ef.toLowerCase()];
            if ("vendor" !== ef && null != ff && !af.includes(ef))
              if ("string" === typeof ff) df(ef, ff);
              else if (Array.isArray(ff)) {
              if (ff.every((ff => "string" === typeof ff)))
                for (const tf of ff) df(ef, tf)
            }
          }
        const sf = new Uint8Array(4);
        (0, ef.qd)(sf).setUint32(0, af.length, !0), bf.splice(2, 0, sf);
        const zf = bf.reduce(((ff, tf) => ff + tf.length), 0),
          uf = new Uint8Array(zf);
        let Xf = 0;
        for (const ef of bf) uf.set(ef, Xf), Xf += ef.length;
        return uf
      },
      ft = ff => {
        if (ff.length < 7) return null;
        if (11 !== ff[0] || 119 !== ff[1]) return null;
        const tf = new sf.e(ff);
        tf.skipBits(16), tf.skipBits(16);
        const If = tf.readBits(2);
        if (3 === If) return null;
        const bf = tf.readBits(6),
          ef = tf.readBits(5);
        if (ef > 8) return null;
        const Lf = tf.readBits(3),
          nf = tf.readBits(3);
        0 !== (1 & nf) && 1 !== nf && tf.skipBits(2), 0 !== (4 & nf) && tf.skipBits(2), 2 === nf && tf.skipBits(2);
        return {
          fscod: If,
          bsid: ef,
          bsmod: Lf,
          acmod: nf,
          lfeon: tf.readBits(1),
          bitRateCode: Math.floor(bf / 2)
        }
      },
      tt = new Uint8Array([5, 4, 65, 67, 45, 51]),
      It = new Uint8Array([5, 4, 69, 65, 67, 51]),
      bt = [1, 2, 3, 6],
      et = ff => {
        if (ff.length < 6) return null;
        if (11 !== ff[0] || 119 !== ff[1]) return null;
        const tf = new sf.e(ff);
        tf.skipBits(16);
        const If = tf.readBits(2);
        if (tf.skipBits(3), 0 !== If && 2 !== If) return null;
        const bf = tf.readBits(11),
          ef = tf.readBits(2);
        let Lf, af = 0;
        3 === ef ? (af = tf.readBits(2), Lf = 3) : Lf = tf.readBits(2);
        const df = tf.readBits(3),
          Df = tf.readBits(1),
          zf = tf.readBits(5);
        if (zf < 11 || zf > 16) return null;
        const uf = bt[Lf];
        let Xf;
        Xf = ef < 3 ? nf[ef] / 1e3 : Ef[af] / 1e3;
        return {
          dataRate: Math.round((bf + 1) * Xf / (16 * uf)),
          substreams: [{
            fscod: ef,
            fscod2: af,
            bsid: zf,
            bsmod: 0,
            acmod: df,
            lfeon: Df,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      Lt = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      nt = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      Et = [16, 16, 20, 20, 0, 24, 24, 0],
      dt = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      ct = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      st = [32e3, 44100, 48e3, 0],
      Dt = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      zt = [512, 1024, 2048, 4096],
      ut = ff => {
        const tf = Xt(ff),
          If = (0, ef.qd)(ff);
        let bf = tf ? 4 * Math.ceil(tf.frameSize / 4) : 0,
          Lf = null;
        for (; bf + 4 <= ff.length && 1683496997 === If.getUint32(bf);) {
          const tf = ot(ff.subarray(bf));
          if (!tf) break;
          Lf ??= tf, bf += tf.frameSize
        }
        if (tf) return {
          frameSize: Lf ? bf : tf.frameSize,
          sampleRate: tf.sampleRate,
          numberOfChannels: tf.numberOfChannels,
          sampleCount: tf.sampleCount,
          channelLayout: tf.channelLayout,
          pcmResolution: tf.pcmResolution,
          bitRate: tf.bitRate,
          core: tf,
          hasExtensions: null !== Lf
        };
        if (!Lf?.asset) return null;
        const {
          asset: nf
        } = Lf;
        return {
          frameSize: bf,
          sampleRate: nf.sampleRate,
          numberOfChannels: nf.numberOfChannels,
          sampleCount: nf.sampleCount,
          channelLayout: nf.channelLayout,
          pcmResolution: nf.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      Xt = ff => {
        if (ff.length < 18) return null;
        if (127 !== ff[0] || 254 !== ff[1] || 128 !== ff[2] || 1 !== ff[3]) return null;
        const tf = new sf.e(ff);
        if (tf.skipBits(32), tf.skipBits(1), 31 !== tf.readBits(5)) return null;
        const If = tf.readBits(1),
          bf = tf.readBits(7) + 1;
        if (bf % 8 !== 0) return null;
        const ef = tf.readBits(14) + 1;
        if (ef < 96) return null;
        const Lf = tf.readBits(6);
        if (Lf >= dt.length) return null;
        const nf = Lt[tf.readBits(4)];
        if (0 === nf) return null;
        const Ef = nt[tf.readBits(5)];
        if (0 !== tf.readBits(1)) return null;
        tf.skipBits(4), tf.skipBits(5);
        const af = tf.readBits(2);
        if (3 === af) return null;
        tf.skipBits(1), If && tf.skipBits(16), tf.skipBits(7);
        const df = Et[tf.readBits(3)];
        if (0 === df) return null;
        const Df = 0 !== af;
        return {
          frameSize: ef,
          sampleRate: nf,
          numberOfChannels: dt[Lf] + (Df ? 1 : 0),
          sampleCount: 32 * bf,
          channelLayout: ct[Lf] | (Df ? 8 : 0),
          amode: Lf,
          lfePresent: Df,
          bitRate: Ef,
          pcmResolution: df
        }
      },
      ot = ff => {
        if (ff.length < 10) return null;
        if (100 !== ff[0] || 88 !== ff[1] || 32 !== ff[2] || 37 !== ff[3]) return null;
        const tf = new sf.e(ff);
        tf.skipBits(32), tf.skipBits(8);
        const If = tf.readBits(2),
          bf = tf.readBits(1),
          Lf = 8 + 4 * bf,
          nf = 16 + 4 * bf;
        tf.skipBits(Lf);
        const Ef = tf.readBits(nf) + 1,
          af = {
            frameSize: Ef,
            asset: null
          };
        if (!tf.readBits(1)) return af;
        const df = st[tf.readBits(2)],
          Df = 512 * (tf.readBits(3) + 1);
        tf.readBits(1) && tf.skipBits(36);
        const zf = tf.readBits(3) + 1,
          uf = tf.readBits(3) + 1,
          Xf = [];
        for (let ef = 0; ef < zf; ef++) Xf.push(tf.readBits(If + 1));
        for (const sf of Xf) tf.skipBits(8 * (0, ef.yc)(sf));
        if (tf.readBits(1)) {
          tf.skipBits(2);
          const ff = tf.readBits(2) + 1 << 2,
            If = tf.readBits(2) + 1;
          tf.skipBits(If * ff)
        }
        for (let ef = 0; ef < uf; ef++) tf.skipBits(nf);
        tf.skipBits(9), tf.skipBits(3), tf.readBits(1) && tf.skipBits(4), tf.readBits(1) && tf.skipBits(24), tf.readBits(1) && tf.skipBits(8 * (tf.readBits(10) + 1));
        const of = tf.readBits(5) + 1, Cf = Dt[tf.readBits(4)], wf = tf.readBits(8) + 1;
        let Uf = 0;
        if (tf.readBits(1) && (wf > 2 && tf.skipBits(1), wf > 6 && tf.skipBits(1), tf.readBits(1))) {
          const ff = tf.readBits(2) + 1 << 2;
          Uf = tf.readBits(ff)
        }
        return 0 === df || tf.getBitsLeft() < 0 ? af : {
          frameSize: Ef,
          asset: {
            sampleRate: Cf,
            numberOfChannels: wf,
            sampleCount: Math.round(Df * Cf / df),
            channelLayout: Uf,
            pcmResolution: of
          }
        }
      },
      Ct = ff => {
        const tf = new Uint8Array(20),
          If = (0, ef.qd)(tf);
        If.setUint32(0, ff.sampleRate), If.setUint32(4, ff.bitRate), If.setUint32(8, ff.bitRate), tf[12] = ff.pcmResolution;
        const bf = ff.core && !ff.hasExtensions ? 1 : 0,
          Lf = new sf.e(tf);
        return Lf.seekToByte(13), Lf.writeBits(2, Math.max(zt.indexOf(ff.sampleCount), 0)), Lf.writeBits(5, bf), Lf.writeBits(1, ff.core?.lfePresent ? 1 : 0), Lf.writeBits(6, ff.core?.amode ?? 0), Lf.writeBits(14, ff.core ? ff.core.frameSize - 1 : 0), Lf.writeBits(1, 0), Lf.writeBits(3, 0), Lf.writeBits(16, ff.channelLayout), Lf.writeBits(1, 0), Lf.writeBits(1, 0), Lf.writeBits(1, 0), Lf.writeBits(5, 0), tf
      }
  },
  40992: (ff, tf, If) => {
    If.d(tf, {
      A: () => Af,
      C: () => Yf,
      F: () => Qf,
      I: () => Bf,
      L: () => hf,
      N: () => vf,
      Q: () => yf,
      c: () => af,
      d: () => sf,
      e: () => Ef,
      f: () => Kf,
      j: () => nf,
      m: () => df,
      n: () => Lf,
      o: () => zf,
      p: () => kf,
      s: () => Jf,
      t: () => Of,
      u: () => Tf,
      w: () => rf
    });
    var bf = If(41e3),
      ef = If(40964);
    const Lf = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      nf = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      Ef = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      af = [...Ef, ...nf],
      df = ["webvtt"],
      sf = [{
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
      Df = [{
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
      zf = [{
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
      uf = [{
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
      Xf = ".01.01.01.01.00",
      of = ".0.110.01.01.01.0",
      Cf = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      wf = ["dtsc", "dtsh", "dtsl", "dtse"],
      Uf = [{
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
      Jf = (ff, tf, If, bf, Lf) => {
        if ("avc" === ff) {
          const ff = 100,
            Lf = Math.ceil(tf / 16) * Math.ceil(If / 16),
            nf = sf.find((ff => Lf <= ff.maxMacroblocks && bf <= ff.maxBitrate)) ?? (0, ef.hc)(sf),
            Ef = nf ? nf.level : 0;
          return `avc1.${ff.toString(16).padStart(2,"0")}${"00"}${Ef.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === ff) {
          const ff = "",
            Lf = 1,
            nf = "6",
            Ef = tf * If,
            af = Df.find((ff => Ef <= ff.maxPictureSize && bf <= ff.maxBitrate)) ?? (0, ef.hc)(Df),
            df = "B0";
          return `hev1.${ff}${Lf}.${nf}.${af.tier}${af.level}.${df}`
        }
        if ("vp8" === ff) return "vp8";
        if ("vp9" === ff) {
          const ff = tf * If,
            Lf = "08";
          return `vp09.${"00"}.${(zf.find((tf=>ff<=tf.maxPictureSize&&bf<=tf.maxBitrate))??(0,ef.hc)(zf)).level.toString().padStart(2,"0")}.${Lf}`
        }
        if ("av1" === ff) {
          const ff = 0,
            Lf = tf * If,
            nf = uf.find((ff => Lf <= ff.maxPictureSize && bf <= ff.maxBitrate)) ?? (0, ef.hc)(uf),
            Ef = "08";
          return `av01.${ff}.${nf.level.toString().padStart(2,"0")}${nf.tier}.${Ef}`
        }
        if ("prores" === ff) {
          const ff = 2073600,
            ef = Math.pow(tf * If / ff, .95),
            nf = Uf.filter((ff => ff.alpha === Lf));
          let Ef = nf[0].fourCc,
            af = 1 / 0;
          for (const {
              fourCc: tf,
              bitrate: If
            }
            of nf) {
            const ff = Math.abs(If * ef - bf);
            ff < af && (af = ff, Ef = tf)
          }
          return Ef
        }
        throw (0, ef.P)(ff), new TypeError(`Unhandled codec '${String(ff)}'.`)
      },
      rf = ff => {
        const tf = ff.split(".");
        return [1, 1, Number(tf[1]), 2, 1, Number(tf[2]), 3, 1, Number(tf[3]), 4, 1, tf[4] ? Number(tf[4]) : 1]
      },
      Tf = ff => {
        const tf = ff.split("."),
          If = Number(tf[1]),
          bf = tf[2],
          ef = (If << 5) + Number(bf.slice(0, -1)),
          Lf = "H" === bf.slice(-1) ? 1 : 0,
          nf = Number(tf[3]);
        return [129, ef, (Lf << 7) + ((8 === nf ? 0 : 1) << 6) + ((12 === nf ? 1 : 0) << 5) + ((tf[4] ? Number(tf[4]) : 0) << 4) + ((tf[5] ? Number(tf[5][0]) : 1) << 3) + ((tf[5] ? Number(tf[5][1]) : 1) << 2) + (tf[5] ? Number(tf[5][2]) : 0), 0]
      },
      Of = ff => {
        const {
          codec: tf,
          codecDescription: If,
          colorSpace: Lf,
          avcCodecInfo: nf,
          hevcCodecInfo: Ef,
          vp9CodecInfo: af,
          av1CodecInfo: df,
          proresFormat: sf
        } = ff;
        if ("avc" === tf) {
          if ((0, ef.R)(null !== ff.avcType), nf) {
            const tf = new Uint8Array([nf.avcProfileIndication, nf.profileCompatibility, nf.avcLevelIndication]);
            return `avc${ff.avcType}.${(0,ef.U)(tf)}`
          }
          if (!If || If.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${ff.avcType}.${(0,ef.U)(If.subarray(1,4))}`
        }
        if ("hevc" === tf) {
          let ff, tf, bf, Lf, nf, af;
          if (Ef) ff = Ef.generalProfileSpace, tf = Ef.generalProfileIdc, bf = (0, ef.Mc)(Ef.generalProfileCompatibilityFlags), Lf = Ef.generalTierFlag, nf = Ef.generalLevelIdc, af = [...Ef.generalConstraintIndicatorFlags];
          else {
            if (!If || If.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const Ef = (0, ef.qd)(If),
              df = Ef.getUint8(1);
            ff = df >> 6 & 3, tf = 31 & df, bf = (0, ef.Mc)(Ef.getUint32(2)), Lf = df >> 5 & 1, nf = Ef.getUint8(12), af = [];
            for (let ff = 0; ff < 6; ff++) af.push(Ef.getUint8(6 + ff))
          }
          let df = "hev1.";
          for (df += ["", "A", "B", "C"][ff] + tf, df += ".", df += bf.toString(16).toUpperCase(), df += ".", df += 0 === Lf ? "L" : "H", df += nf; af.length > 0 && 0 === af[af.length - 1];) af.pop();
          return af.length > 0 && (df += ".", df += af.map((ff => ff.toString(16).toUpperCase())).join(".")), df
        }
        if ("vp8" === tf) return "vp8";
        if ("vp9" === tf) {
          if (!af) {
            const tf = ff.width * ff.height;
            let If = (0, ef.hc)(zf).level;
            for (const ff of zf)
              if (tf <= ff.maxPictureSize) {
                If = ff.level;
                break
              } return `vp09.00.${If.toString().padStart(2,"0")}.08`
          }
          let tf = `vp09.${af.profile.toString().padStart(2,"0")}.${af.level.toString().padStart(2,"0")}.${af.bitDepth.toString().padStart(2,"0")}.${af.chromaSubsampling.toString().padStart(2,"0")}`;
          return tf += `.${af.colourPrimaries.toString().padStart(2,"0")}.${af.transferCharacteristics.toString().padStart(2,"0")}.${af.matrixCoefficients.toString().padStart(2,"0")}.${af.videoFullRangeFlag.toString().padStart(2,"0")}`, tf.endsWith(Xf) && (tf = tf.slice(0, -15)), tf
        }
        if ("av1" === tf) {
          if (!df) {
            const tf = ff.width * ff.height;
            let If = (0, ef.hc)(zf).level;
            for (const ff of zf)
              if (tf <= ff.maxPictureSize) {
                If = ff.level;
                break
              } return `av01.0.${If.toString().padStart(2,"0")}M.08`
          }
          const tf = df.profile,
            If = df.level.toString().padStart(2, "0"),
            nf = df.tier ? "H" : "M",
            Ef = df.bitDepth.toString().padStart(2, "0"),
            af = df.monochrome ? "1" : "0",
            sf = 100 * df.chromaSubsamplingX + 10 * df.chromaSubsamplingY + 1 * (df.chromaSubsamplingX && df.chromaSubsamplingY ? df.chromaSamplePosition : 0);
          let Df, uf, Xf, Cf;
          (0, bf.n)(df) ? (Df = df.colourPrimaries, uf = df.transferCharacteristics, Xf = df.matrixCoefficients, Cf = df.videoFullRangeFlag) : (Df = Lf?.primaries ? ef.e[Lf.primaries] : 1, uf = Lf?.transfer ? ef.y[Lf.transfer] : 1, Xf = Lf?.matrix ? ef.o[Lf.matrix] : 1, Cf = Lf?.fullRange ? 1 : 0);
          let wf = `av01.${tf}.${If}${nf}.${Ef}`;
          return wf += `.${af}.${sf.toString().padStart(3,"0")}`, wf += `.${Df.toString().padStart(2,"0")}`, wf += `.${uf.toString().padStart(2,"0")}`, wf += `.${Xf.toString().padStart(2,"0")}`, wf += `.${Cf}`, wf.endsWith(of) && (wf = wf.slice(0, -17)), wf
        }
        if ("prores" === tf) return sf ?? "apch";
        throw null !== tf && (0, ef.P)(tf), new TypeError(`Unhandled codec '${tf}'.`)
      },
      kf = (ff, tf, If) => {
        if ("aac" === ff) return tf >= 2 && If <= 24e3 ? "mp4a.40.29" : If <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === ff) return "mp3";
        if ("opus" === ff) return "opus";
        if ("vorbis" === ff) return "vorbis";
        if ("flac" === ff) return "flac";
        if ("ac3" === ff) return "ac-3";
        if ("eac3" === ff) return "ec-3";
        if ("dts" === ff) return "dtsc";
        if (nf.includes(ff)) return ff;
        throw new TypeError(`Unhandled codec '${ff}'.`)
      },
      Kf = 48e3,
      lf = /^pcm-([usf])(\d+)(be)?$/,
      Bf = ff => {
        if ((0, ef.R)(nf.includes(ff)), "ulaw" === ff) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === ff) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const tf = lf.exec(ff);
        let If;
        (0, ef.R)(tf), If = "u" === tf[1] ? "unsigned" : "s" === tf[1] ? "signed" : "float";
        return {
          dataType: If,
          sampleSize: Number(tf[2]) / 8,
          littleEndian: "be" !== tf[3],
          silentValue: "pcm-u8" === ff ? 128 : 0
        }
      },
      Qf = ff => ff.startsWith("avc1") || ff.startsWith("avc3") ? "avc" : ff.startsWith("hev1") || ff.startsWith("hvc1") ? "hevc" : "vp8" === ff ? "vp8" : ff.startsWith("vp09") ? "vp9" : ff.startsWith("av01") ? "av1" : Cf.includes(ff) ? "prores" : "mp3" === ff || "mp4a.69" === ff || "mp4a.6B" === ff || "mp4a.6b" === ff || "mp4a.40.34" === ff ? "mp3" : ff.startsWith("mp4a.40.") || "mp4a.67" === ff ? "aac" : "opus" === ff || "Opus" === ff ? "opus" : "vorbis" === ff ? "vorbis" : "flac" === ff ? "flac" : "ac-3" === ff || "ac3" === ff ? "ac3" : "ec-3" === ff || "eac3" === ff ? "eac3" : wf.includes(ff) ? "dts" : "ulaw" === ff ? "ulaw" : "alaw" === ff ? "alaw" : lf.test(ff) ? ff : "webvtt" === ff ? "webvtt" : null,
      Yf = ff => "avc" === ff ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === ff ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      Af = ff => "aac" === ff ? {
        aac: {
          format: "aac"
        }
      } : "opus" === ff ? {
        opus: {
          format: "opus"
        }
      } : {},
      Sf = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...Cf],
      Vf = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      jf = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      Rf = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      Pf = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      yf = (ff, tf) => {
        if (!ff) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof ff) throw new TypeError("Video chunk metadata must be an object.");
        if (!ff.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof ff.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof ff.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!Sf.some((tf => ff.decoderConfig.codec.startsWith(tf)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(ff.decoderConfig.codedWidth) || ff.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(ff.decoderConfig.codedHeight) || ff.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== ff.decoderConfig.displayAspectWidth && (!Number.isInteger(ff.decoderConfig.displayAspectWidth) || ff.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== ff.decoderConfig.displayAspectHeight && (!Number.isInteger(ff.decoderConfig.displayAspectHeight) || ff.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== ff.decoderConfig.displayAspectWidth !== (void 0 !== ff.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== ff.decoderConfig.description && !(0, ef.Cb)(ff.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== ff.decoderConfig.colorSpace) {
          const {
            colorSpace: tf
          } = ff.decoderConfig;
          if ("object" !== typeof tf) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const If = Object.keys(ef.e);
          if (null != tf.primaries && !If.includes(tf.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${If.join(", ")}.`);
          const bf = Object.keys(ef.y);
          if (null != tf.transfer && !bf.includes(tf.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${bf.join(", ")}.`);
          const Lf = Object.keys(ef.o);
          if (null != tf.matrix && !Lf.includes(tf.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${Lf.join(", ")}.`);
          if (null != tf.fullRange && "boolean" !== typeof tf.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (ff.decoderConfig.codec.startsWith("avc1") || ff.decoderConfig.codec.startsWith("avc3")) {
          if (!Vf.test(ff.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (ff.decoderConfig.codec.startsWith("hev1") || ff.decoderConfig.codec.startsWith("hvc1")) {
          if (!jf.test(ff.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (ff.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== ff.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (ff.decoderConfig.codec.startsWith("vp09")) {
          if (!Rf.test(ff.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (ff.decoderConfig.codec.startsWith("av01")) {
          if (!Pf.test(ff.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (Cf.some((tf => ff.decoderConfig.codec.startsWith(tf))) && !Cf.some((tf => ff.decoderConfig.codec === tf))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Cf.join(", ")}.`);
        if (null !== tf && Qf(ff.decoderConfig.codec) !== tf) throw new TypeError(`Video chunk metadata decoder configuration codec string '${ff.decoderConfig.codec}' does not fit to the track codec '${tf}'.`)
      },
      mf = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      hf = (ff, tf) => {
        if (!ff) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof ff) throw new TypeError("Audio chunk metadata must be an object.");
        if (!ff.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof ff.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof ff.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!mf.some((tf => ff.decoderConfig.codec.startsWith(tf)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(ff.decoderConfig.sampleRate) || ff.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(ff.decoderConfig.numberOfChannels) || ff.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== ff.decoderConfig.description && !(0, ef.Cb)(ff.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (ff.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== ff.decoderConfig.codec && "mp4a.6B" !== ff.decoderConfig.codec && "mp4a.6b" !== ff.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(ff.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (ff.decoderConfig.codec.startsWith("mp3") || ff.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== ff.decoderConfig.codec && "mp4a.69" !== ff.decoderConfig.codec && "mp4a.6B" !== ff.decoderConfig.codec && "mp4a.6b" !== ff.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (ff.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== ff.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (ff.decoderConfig.description && ff.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (ff.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== ff.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!ff.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (ff.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== ff.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const tf = 42;
          if (!ff.decoderConfig.description || ff.decoderConfig.description.byteLength < tf) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (ff.decoderConfig.codec.startsWith("ac-3") || ff.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== ff.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (ff.decoderConfig.codec.startsWith("ec-3") || ff.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== ff.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (ff.decoderConfig.codec.startsWith("dts")) {
          if (!wf.includes(ff.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${wf.join(", ")}.`)
        } else if ((ff.decoderConfig.codec.startsWith("pcm") || ff.decoderConfig.codec.startsWith("ulaw") || ff.decoderConfig.codec.startsWith("alaw")) && !nf.includes(ff.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${nf.join(", ")}).`);
        if (null !== tf && Qf(ff.decoderConfig.codec) !== tf) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${ff.decoderConfig.codec}' does not fit to the track codec '${tf}'.`)
      },
      vf = ff => {
        if (!ff) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof ff) throw new TypeError("Subtitle metadata must be an object.");
        if (!ff.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof ff.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof ff.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  41038: (ff, tf, If) => {
    If.d(tf, {
      e: () => zf,
      h: () => Df,
      k: () => wf,
      m: () => af,
      n: () => Uf,
      r: () => df,
      t: () => nf
    });
    var bf = If(40992),
      ef = If(40964),
      Lf = If(41042);
    new Map, new Map;
    const nf = ff => {
        if (!ff || "object" !== typeof ff) throw new TypeError("Encoding config must be an object.");
        if (!bf.n.includes(ff.codec)) throw new TypeError(`Invalid video codec '${ff.codec}'. Must be one of: ${bf.n.join(", ")}.`);
        const tf = ff.bitrate;
        if (void 0 === ff.quality && void 0 === tf) throw new TypeError("config.quality must be provided.");
        if (void 0 !== ff.quality && void 0 !== tf) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== ff.quality && !(ff.quality instanceof zf)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== tf && !(tf instanceof zf) && (!Number.isInteger(tf) || tf <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== ff.keyFrameInterval && (!Number.isFinite(ff.keyFrameInterval) || ff.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== ff.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(ff.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== ff.transform) {
          if ("object" !== typeof ff.transform || !ff.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== ff.transform.width && (!Number.isInteger(ff.transform.width) || ff.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== ff.transform.height && (!Number.isInteger(ff.transform.height) || ff.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== ff.transform.fit && !["fill", "contain", "cover"].includes(ff.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== ff.transform.width && void 0 !== ff.transform.height && void 0 === ff.transform.fit && !["fill", "contain", "cover"].includes(ff.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== ff.transform.fit && ["fill", "contain", "cover"].includes(ff.sizeChangeBehavior) && ff.transform.fit !== ff.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== ff.transform.rotate && ![0, 90, 180, 270].includes(ff.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== ff.transform.flip && "boolean" !== typeof ff.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== ff.transform.crop && (0, Lf.q)(ff.transform.crop, "config.transform."), void 0 !== ff.transform.process && "function" !== typeof ff.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== ff.transform.frameRate && (!Number.isFinite(ff.transform.frameRate) || ff.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== ff.transform.force && "boolean" !== typeof ff.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== ff.onEncodedPacket && "function" !== typeof ff.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== ff.onEncoderConfig && "function" !== typeof ff.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== ff.onEncodedSample && "function" !== typeof ff.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        Ef(ff.codec, ff)
      },
      Ef = (ff, tf) => {
        if (!tf || "object" !== typeof tf) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== tf.alpha && !["discard", "keep"].includes(tf.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const If = tf.bitrateMode;
        if (void 0 !== If && !["constant", "variable"].includes(If)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== tf.latencyMode && !["quality", "realtime"].includes(tf.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== tf.fullCodecString && "string" !== typeof tf.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== tf.fullCodecString && (0, bf.F)(tf.fullCodecString) !== ff) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${ff}).`);
        if (void 0 !== tf.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(tf.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== tf.scalabilityMode && "string" !== typeof tf.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== tf.contentHint && "string" !== typeof tf.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      af = ff => {
        const tf = ff.bitrateMode,
          If = ff.quality._toVideoRateControl(ff.codec, ff.width, ff.height, tf),
          Lf = (tf, If, ef) => ({
            codec: ff.fullCodecString ?? (0, bf.s)(ff.codec, ff.width, ff.height, ef, "keep" === ff.alpha),
            width: ff.width,
            height: ff.height,
            displayWidth: ff.squarePixelWidth,
            displayHeight: ff.squarePixelHeight,
            bitrate: tf,
            bitrateMode: If,
            alpha: ff.alpha ?? "discard",
            framerate: ff.framerate,
            latencyMode: ff.latencyMode,
            hardwareAcceleration: ff.hardwareAcceleration,
            scalabilityMode: ff.scalabilityMode,
            contentHint: ff.contentHint,
            ...(0, bf.C)(ff.codec)
          }),
          nf = [];
        return null !== If.quantizer && nf.push({
          config: Lf(void 0, "quantizer", If.bitrate),
          quantizer: If.quantizer
        }), "quantizer" !== If.bitrateMode && nf.push({
          config: Lf(If.bitrate, If.bitrateMode, If.bitrate),
          quantizer: null
        }), (0, ef.R)(nf.length > 0), nf
      },
      df = ff => {
        if (!ff || "object" !== typeof ff) throw new TypeError("Encoding config must be an object.");
        if (!bf.c.includes(ff.codec)) throw new TypeError(`Invalid audio codec '${ff.codec}'. Must be one of: ${bf.c.join(", ")}.`);
        const tf = ff.bitrate;
        if (void 0 === ff.quality && void 0 === tf && !bf.j.includes(ff.codec) && "flac" !== ff.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== ff.quality && void 0 !== tf) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== ff.quality && !(ff.quality instanceof zf)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== tf && !(tf instanceof zf) && (!Number.isInteger(tf) || tf <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== ff.transform) {
          if ("object" !== typeof ff.transform || !ff.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== ff.transform.numberOfChannels && (!Number.isInteger(ff.transform.numberOfChannels) || ff.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== ff.transform.sampleRate && (!Number.isInteger(ff.transform.sampleRate) || ff.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== ff.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(ff.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== ff.transform.process && "function" !== typeof ff.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== ff.onEncodedPacket && "function" !== typeof ff.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== ff.onEncoderConfig && "function" !== typeof ff.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== ff.onEncodedSample && "function" !== typeof ff.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        sf(ff.codec, ff)
      },
      sf = (ff, tf) => {
        if (!tf || "object" !== typeof tf) throw new TypeError("Encoding options must be an object.");
        const If = tf.bitrateMode;
        if (void 0 !== If && !["constant", "variable"].includes(If)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== tf.fullCodecString && "string" !== typeof tf.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== tf.fullCodecString && (0, bf.F)(tf.fullCodecString) !== ff) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${ff}).`)
      },
      Df = ff => {
        const tf = ff.bitrateMode;
        return {
          codec: ff.fullCodecString ?? (0, bf.p)(ff.codec, ff.numberOfChannels, ff.sampleRate),
          numberOfChannels: ff.numberOfChannels,
          sampleRate: ff.sampleRate,
          bitrate: ff.quality?._toAudioBitrate(ff.codec),
          bitrateMode: ff.quality?._bitrateMode ?? tf,
          ...(0, bf.A)(ff.codec)
        }
      };
    class zf {
      constructor(ff) {
        if ("number" !== typeof ff && "string" !== typeof ff || (ff = {
            quality: ff
          }), !ff || "object" !== typeof ff) throw new TypeError("options must be an object.");
        if (void 0 !== ff.bitrateMode && !["constant", "variable"].includes(ff.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in ff) {
          if ("string" === typeof ff.quality ? !(ff.quality in uf) : "number" !== typeof ff.quality || Number.isNaN(ff.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== ff.preferBitrate && "boolean" !== typeof ff.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in ff || "quantizer" in ff) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof ff.quality ? uf[ff.quality] : ff.quality, this._preferBitrate = ff.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== ff.bitrate && (!Number.isInteger(ff.bitrate) || ff.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== ff.quantizer && (!Number.isInteger(ff.quantizer) || ff.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === ff.bitrate && void 0 === ff.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in ff) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = ff.bitrate, this._quantizer = ff.quantizer
        }
        this._bitrateMode = ff.bitrateMode
      }
      _toVideoRateControl(ff, tf, If, bf) {
        const Lf = Xf[ff];
        let nf, Ef = null,
          af = this._bitrateMode ?? bf ?? "variable";
        if (void 0 !== this._quantizer) {
          if (Lf)
            if (this._quantizer < Lf.min || this._quantizer > Lf.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${ff}'; must be between ${Lf.min} and ${Lf.max}.`)
            } else Ef = this._quantizer, void 0 === this._bitrate && (af = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${ff}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && Lf && !this._preferBitrate && ((0, ef.R)(void 0 !== this._quality), Ef = (0, ef.Z)(Math.round((0, ef.ic)(Lf.worst, Lf.best, this._quality)), Lf.min, Lf.max));
        if (void 0 !== this._bitrate) nf = this._bitrate;
        else {
          let bf = this._quality;
          void 0 === bf && ((0, ef.R)(null !== Ef && Lf), bf = (0, ef.Z)((Ef - Lf.worst) / (Lf.best - Lf.worst), 0, 1)), nf = Cf(ff, tf, If, of(bf))
        }
        return {
          quantizer: Ef,
          bitrate: nf,
          bitrateMode: af
        }
      }
      _toVideoBitrate(ff, tf, If) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, ef.R)(void 0 !== this._quality), Cf(ff, tf, If, of(this._quality)))
      }
      _toAudioBitrate(ff) {
        if (bf.j.includes(ff) || "flac" === ff) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const tf = of(this._quality),
          If = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [ff];
        if (!If) throw new Error(`Unhandled codec: ${ff}`);
        let ef = If * tf;
        if ("aac" === ff) {
          ef = [96e3, 128e3, 16e4, 192e3].reduce(((ff, tf) => Math.abs(tf - ef) < Math.abs(ff - ef) ? tf : ff))
        } else if ("opus" === ff || "vorbis" === ff) ef = Math.max(6e3, ef);
        else if ("mp3" === ff) {
          ef = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((ff, tf) => Math.abs(tf - ef) < Math.abs(ff - ef) ? tf : ff))
        }
        return 1e3 * Math.round(ef / 1e3)
      }
    }
    const uf = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      Xf = {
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
      of = ff => .3 * Math.exp(2.5538 * ff),
      Cf = (ff, tf, If, bf) => {
        const ef = tf * If,
          Lf = 3e6,
          nf = Lf * Math.pow(ef / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [ff] * bf;
        return 1e3 * Math.ceil(nf / 1e3)
      },
      wf = (ff, tf) => "avc" === ff ? {
        avc: {
          quantizer: tf
        }
      } : "hevc" === ff ? {
        hevc: {
          quantizer: tf
        }
      } : "vp9" === ff ? {
        vp9: {
          quantizer: tf
        }
      } : "av1" === ff ? {
        av1: {
          quantizer: tf
        }
      } : void(0, ef.R)(!1),
      Uf = (ff, tf) => void 0 !== ff ? ff : void 0 !== tf ? tf instanceof zf ? tf : new zf({
        bitrate: tf
      }) : void 0
  },
  41003: (ff, tf, If) => {
    If.d(tf, {
      c: () => Lf
    });
    var bf, ef = If(40964);
    ! function(ff) {
      ff[ff.Silent = 0] = "Silent", ff[ff.Errors = 1] = "Errors", ff[ff.Warnings = 2] = "Warnings", ff[ff.Info = 3] = "Info"
    }(bf || (bf = {}));
    class Lf {
      constructor() {}
      static get level() {
        return Lf._level
      }
      static set level(ff) {
        if (ff !== bf.Silent && ff !== bf.Errors && ff !== bf.Warnings && ff !== bf.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        Lf._level = ff
      }
      static get _emitter() {
        return Lf._emitterInstance ??= new ef.l
      }
      static on(ff, tf, If) {
        return Lf._emitter.on(ff, tf, If)
      }
      static _error() {
        for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
        Lf._emitter._emit("error", tf), Lf._level >= bf.Errors && console.error(...tf)
      }
      static _warn() {
        for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
        Lf._emitter._emit("warn", tf), Lf._level >= bf.Warnings && console.warn(...tf)
      }
      static _info() {
        for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
        Lf._emitter._emit("info", tf), Lf._level >= bf.Info && console.info(...tf)
      }
    }
    Lf._level = bf.Info, Lf._emitterInstance = null
  },
  41050: (ff, tf, If) => {
    If.d(tf, {
      e: () => df,
      h: () => sf,
      i: () => af,
      m: () => Df,
      q: () => nf
    });
    If(40984);
    var bf = If(40992);
    If(40964), If(41010);
    var ef = If(41029);
    If(41042), If(41038);
    If(41e3), If(41003), "function" === typeof SuppressedError && SuppressedError;
    class Lf {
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
      async _flushAndClose(ff) {}
      close() {
        if (this._closingPromise) return;
        const ff = this._connectedTrack;
        if (!ff) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === ff.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== ff.output.state && "finalized" !== ff.output.state && ff.output._muxer.onTrackClose(ff)
        })()
      }
      async _flushOrWaitForOngoingClose(ff) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(ff), this._closed = !0
        })()
      }
    }
    class nf extends Lf {
      constructor(ff) {
        if (super(), !bf.n.includes(ff)) throw new TypeError(`Invalid video codec '${ff}'. Must be one of: ${bf.n.join(", ")}.`);
        this._codec = ff
      }
    }
    const Ef = (ff, tf) => {
      if (ff.metadata.hasOnlyKeyPackets && "key" !== tf.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class af extends nf {
      constructor(ff) {
        super(ff)
      }
      add(ff, tf) {
        if (!(ff instanceof ef.c)) throw new TypeError("packet must be an EncodedPacket.");
        if (ff.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== tf && (!tf || "object" !== typeof tf)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), Ef(this._connectedTrack, ff), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, ff, tf)
      }
    }
    class df extends Lf {
      constructor(ff) {
        if (super(), !bf.c.includes(ff)) throw new TypeError(`Invalid audio codec '${ff}'. Must be one of: ${bf.c.join(", ")}.`);
        this._codec = ff
      }
    }
    class sf extends df {
      constructor(ff) {
        super(ff)
      }
      add(ff, tf) {
        if (!(ff instanceof ef.c)) throw new TypeError("packet must be an EncodedPacket.");
        if (ff.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== tf && (!tf || "object" !== typeof tf)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, ff, tf)
      }
    }
    class Df extends Lf {
      constructor(ff) {
        if (super(), !bf.m.includes(ff)) throw new TypeError(`Invalid subtitle codec '${ff}'. Must be one of: ${bf.m.join(", ")}.`);
        this._codec = ff
      }
    }
  },
  40971: (ff, tf, If) => {
    If.d(tf, {
      e: () => Lf,
      h: () => af,
      k: () => ef,
      n: () => Ef,
      r: () => nf,
      t: () => df
    });
    var bf = If(40964);
    class ef {
      constructor(ff, tf) {
        if (this.data = ff, this.mimeType = tf, !(ff instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof tf) throw new TypeError("mimeType must be a string.")
      }
    }
    class Lf {
      constructor(ff, tf, If, bf) {
        if (this.data = ff, this.mimeType = tf, this.name = If, this.description = bf, !(ff instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== tf && "string" !== typeof tf) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== If && "string" !== typeof If) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== bf && "string" !== typeof bf) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const nf = ff => {
        if (!ff || "object" !== typeof ff) throw new TypeError("tags must be an object.");
        if (void 0 !== ff.title && "string" !== typeof ff.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== ff.description && "string" !== typeof ff.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== ff.artist && "string" !== typeof ff.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== ff.album && "string" !== typeof ff.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== ff.albumArtist && "string" !== typeof ff.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== ff.trackNumber && (!Number.isInteger(ff.trackNumber) || ff.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== ff.tracksTotal && (!Number.isInteger(ff.tracksTotal) || ff.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== ff.discNumber && (!Number.isInteger(ff.discNumber) || ff.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== ff.discsTotal && (!Number.isInteger(ff.discsTotal) || ff.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== ff.genre && "string" !== typeof ff.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== ff.date && (!(ff.date instanceof Date) || Number.isNaN(ff.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== ff.beatsPerMinute && (!Number.isInteger(ff.beatsPerMinute) || ff.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== ff.lyrics && "string" !== typeof ff.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== ff.images) {
          if (!Array.isArray(ff.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const tf of ff.images) {
            if (!tf || "object" !== typeof tf) throw new TypeError("Each image in tags.images must be an object.");
            if (!(tf.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof tf.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(tf.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== ff.comment && "string" !== typeof ff.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== ff.raw) {
          if (!ff.raw || "object" !== typeof ff.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const tf of Object.values(ff.raw))
            if (null !== tf && "string" !== typeof tf && (!Array.isArray(tf) || !tf.every((ff => "string" === typeof ff))) && !(tf instanceof Uint8Array) && !(tf instanceof ef) && !(tf instanceof Lf) && !(0, bf.Vb)(tf)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      Ef = ff => void 0 === ff.title && void 0 === ff.description && void 0 === ff.artist && void 0 === ff.album && void 0 === ff.albumArtist && void 0 === ff.trackNumber && void 0 === ff.tracksTotal && void 0 === ff.discNumber && void 0 === ff.discsTotal && void 0 === ff.genre && void 0 === ff.beatsPerMinute && void 0 === ff.date && void 0 === ff.lyrics && (!ff.images || 0 === ff.images.length) && void 0 === ff.comment && (void 0 === ff.raw || 0 === Object.keys(ff.raw).length),
      af = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      df = ff => {
        if (!ff || "object" !== typeof ff) throw new TypeError("disposition must be an object.");
        if (void 0 !== ff.default && "boolean" !== typeof ff.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== ff.primary && "boolean" !== typeof ff.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== ff.forced && "boolean" !== typeof ff.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== ff.original && "boolean" !== typeof ff.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== ff.commentary && "boolean" !== typeof ff.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== ff.hearingImpaired && "boolean" !== typeof ff.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== ff.visuallyImpaired && "boolean" !== typeof ff.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  40964: (ff, tf, If) => {
    function bf(ff) {
      if (!ff) throw new Error("Assertion failed.")
    }
    If.d(tf, {
      Ad: () => Gt,
      Bb: () => Tt,
      C: () => lf,
      Cb: () => Rf,
      Cc: () => vf,
      Cd: () => Tf,
      Eb: () => Xt,
      Fc: () => Jf,
      G: () => Ff,
      Ib: () => Ct,
      Ic: () => rf,
      K: () => Yt,
      Mb: () => zt,
      Mc: () => mf,
      Nb: () => Lt,
      O: () => Qt,
      Ob: () => Yf,
      P: () => Gf,
      Pc: () => Df,
      Qb: () => Uf,
      R: () => bf,
      Rb: () => lt,
      Rc: () => ft,
      S: () => hf,
      T: () => Ot,
      Tc: () => Hf,
      U: () => yf,
      Vb: () => it,
      Wc: () => uf,
      X: () => af,
      Xb: () => Ut,
      Z: () => qf,
      _b: () => wf,
      _c: () => vt,
      ac: () => st,
      ad: () => Mf,
      b: () => Pf,
      bb: () => Nt,
      dc: () => Bt,
      e: () => Af,
      ec: () => rt,
      ed: () => Wf,
      fb: () => Jt,
      fd: () => xf,
      gb: () => jf,
      gd: () => At,
      h: () => dt,
      hc: () => Cf,
      ic: () => gf,
      id: () => Bf,
      jd: () => Qf,
      kb: () => of,
      l: () => xt,
      lc: () => ot,
      md: () => Zt,
      n: () => Ef,
      o: () => Vf,
      ob: () => Et,
      pc: () => pf,
      qd: () => kf,
      rb: () => df,
      s: () => Lf,
      sb: () => Nf,
      tb: () => tt,
      tc: () => Xf,
      td: () => Of,
      ub: () => Zf,
      vc: () => nf,
      w: () => nt,
      xb: () => It,
      xc: () => Kt,
      xd: () => kt,
      y: () => Sf,
      yc: () => bt,
      yd: () => St
    });
    const ef = Math.PI / 180,
      Lf = 180 / Math.PI,
      nf = ff => {
        const tf = (ff % 360 + 360) % 360;
        if (0 === tf || 90 === tf || 180 === tf || 270 === tf) return tf;
        throw new Error(`Invalid rotation ${ff}.`)
      },
      Ef = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      af = (ff, tf, If) => {
        const [bf, ef, , Lf, nf] = ff, Ef = Math.abs(bf) * tf + Math.abs(Lf) * If, af = Math.abs(ef) * tf + Math.abs(nf) * If;
        return Xf(Xf(zf(-tf / 2, -If / 2), ff), zf(Ef / 2, af / 2))
      },
      df = ff => {
        const [tf, If] = ff, bf = Math.atan2(If, sf(ff) ? -tf : tf);
        return nf(Hf(bf * Lf, 90))
      },
      sf = ff => {
        const [tf, If, , bf, ef] = ff;
        return tf * ef - If * bf < 0
      },
      Df = ff => {
        const tf = ff * ef,
          If = Math.round(Math.cos(tf)),
          bf = Math.round(Math.sin(tf));
        return [If, bf, 0, -bf, If, 0, 0, 0, 1]
      },
      zf = (ff, tf) => [1, 0, 0, 0, 1, 0, ff, tf, 1],
      uf = (ff, tf) => [ff, 0, 0, 0, tf, 0, 0, 0, 1],
      Xf = (ff, tf) => {
        const If = new Array(9);
        for (let bf = 0; bf < 3; bf++)
          for (let ef = 0; ef < 3; ef++) If[3 * bf + ef] = ff[3 * bf] * tf[ef] + ff[3 * bf + 1] * tf[3 + ef] + ff[3 * bf + 2] * tf[6 + ef];
        return If
      },
      of = (ff, tf, If, bf) => ({
        rotation: nf(ff + (tf ? -If : If)),
        flip: tf !== bf
      }),
      Cf = ff => ff && ff[ff.length - 1],
      wf = ff => ff >= 0 && ff < 2 ** 32,
      Uf = ff => ff >= -(2 ** 31) && ff < 2 ** 31,
      Jf = ff => {
        let tf = 0;
        for (; 0 === ff.readBits(1) && tf < 32;) tf++;
        if (tf >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << tf) - 1 + ff.readBits(tf)
      },
      rf = ff => {
        const tf = Jf(ff);
        return 0 === (1 & tf) ? -(tf >> 1) : tf + 1 >> 1
      },
      Tf = (ff, tf, If, bf) => {
        for (let ef = tf; ef < If; ef++) {
          const tf = Math.floor(ef / 8);
          let Lf = ff[tf];
          const nf = 7 - (7 & ef);
          Lf &= ~(1 << nf), Lf |= (bf & 1 << If - ef - 1) >> If - ef - 1 << nf, ff[tf] = Lf
        }
      },
      Of = ff => ff.constructor === Uint8Array ? ff : ArrayBuffer.isView(ff) ? new Uint8Array(ff.buffer, ff.byteOffset, ff.byteLength) : new Uint8Array(ff),
      kf = ff => ff.constructor === DataView ? ff : ArrayBuffer.isView(ff) ? new DataView(ff.buffer, ff.byteOffset, ff.byteLength) : new DataView(ff),
      Kf = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const tf = new Uint8Array(3 * ff.length);
          let If = 0;
          for (let bf = 0; bf < ff.length; bf++) {
            let ef = ff.charCodeAt(bf);
            if (ef < 128) tf[If++] = ef;
            else if (ef < 2048) tf[If++] = 192 | ef >> 6, tf[If++] = 128 | 63 & ef;
            else if (ef < 55296 || ef > 57343) tf[If++] = 224 | ef >> 12, tf[If++] = 128 | ef >> 6 & 63, tf[If++] = 128 | 63 & ef;
            else {
              const Lf = bf + 1 < ff.length ? ff.charCodeAt(bf + 1) : 0;
              ef < 56320 && Lf >= 56320 && Lf <= 57343 ? (ef = 65536 + (ef - 55296 << 10) + (Lf - 56320), bf++, tf[If++] = 240 | ef >> 18, tf[If++] = 128 | ef >> 12 & 63, tf[If++] = 128 | ef >> 6 & 63, tf[If++] = 128 | 63 & ef) : (tf[If++] = 239, tf[If++] = 191, tf[If++] = 189)
            }
          }
          return tf.slice(0, If)
        }
      },
      lf = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const tf = ff.trim().toLowerCase();
          if ("utf-8" === tf || "utf8" === tf || "unicode-1-1-utf-8" === tf) this.encoding = "utf-8";
          else if ("utf-16le" === tf || "utf-16" === tf) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== tf) throw new RangeError(`The encoding label provided ('${ff}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(ff) {
          const tf = ff ? Of(ff) : new Uint8Array(0),
            If = [];
          if ("utf-8" === this.encoding) {
            let ff = tf.length >= 3 && 239 === tf[0] && 187 === tf[1] && 191 === tf[2] ? 3 : 0;
            for (; ff < tf.length;) {
              const bf = tf[ff];
              if (bf < 128) {
                If.push(bf), ff++;
                continue
              }
              let ef, Lf;
              if (bf >= 194 && bf < 224) ef = 1, Lf = 31 & bf;
              else if (bf >= 224 && bf < 240) ef = 2, Lf = 15 & bf;
              else {
                if (!(bf >= 240 && bf < 245)) {
                  If.push(65533), ff++;
                  continue
                }
                ef = 3, Lf = 7 & bf
              }
              let nf = 224 === bf ? 160 : 240 === bf ? 144 : 128,
                Ef = 237 === bf ? 159 : 244 === bf ? 143 : 191,
                af = 1;
              for (; af <= ef; af++) {
                const If = ff + af < tf.length ? tf[ff + af] : 0;
                if (If < nf || If > Ef) break;
                Lf = Lf << 6 | 63 & If, nf = 128, Ef = 191
              }
              ff += af, af <= ef ? If.push(65533) : Lf >= 65536 ? (Lf -= 65536, If.push(55296 | Lf >> 10, 56320 | 1023 & Lf)) : If.push(Lf)
            }
          } else {
            const ff = "utf-16le" === this.encoding,
              bf = ff ? 255 : 254,
              ef = ff ? 254 : 255;
            let Lf = tf.length >= 2 && tf[0] === bf && tf[1] === ef ? 2 : 0;
            for (; Lf + 1 < tf.length;) {
              const bf = ff ? tf[Lf] | tf[Lf + 1] << 8 : tf[Lf] << 8 | tf[Lf + 1];
              if (Lf += 2, bf >= 55296 && bf <= 56319) {
                const ef = Lf + 1 < tf.length ? ff ? tf[Lf] | tf[Lf + 1] << 8 : tf[Lf] << 8 | tf[Lf + 1] : -1;
                ef >= 56320 && ef <= 57343 ? (If.push(bf, ef), Lf += 2) : If.push(65533)
              } else bf >= 56320 && bf <= 57343 ? If.push(65533) : If.push(bf)
            }
            Lf < tf.length && If.push(65533)
          }
          let bf = "";
          for (let ef = 0; ef < If.length; ef += 8192) bf += String.fromCharCode(...If.slice(ef, ef + 8192));
          return bf
        }
      },
      Bf = new lf,
      Qf = new Kf,
      Yf = ff => {
        for (let tf = 0; tf < ff.length; tf++) {
          if (ff.charCodeAt(tf) > 255) return !1
        }
        return !0
      },
      Af = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      Sf = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      Vf = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      jf = ff => !ff || null == ff.primaries && null == ff.transfer && null == ff.matrix && null == ff.fullRange,
      Rf = ff => ff instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && ff instanceof SharedArrayBuffer || ArrayBuffer.isView(ff);
    class Pf {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let ff;
        const tf = new Promise((tf => {
            let If = !1;
            ff = () => {
              If || (tf(), this.pending--, If = !0)
            }
          })),
          If = this.currentPromise;
        return this.currentPromise = tf, this.pending++, await If, ff
      }
    }
    const yf = ff => [...ff].map((ff => ff.toString(16).padStart(2, "0"))).join(""),
      mf = ff => (ff = (ff = (ff = (ff = (ff = ff >> 1 & 1431655765 | (1431655765 & ff) << 1) >> 2 & 858993459 | (858993459 & ff) << 2) >> 4 & 252645135 | (252645135 & ff) << 4) >> 8 & 16711935 | (16711935 & ff) << 8) >> 16 & 65535 | (65535 & ff) << 16) >>> 0,
      hf = (ff, tf, If) => {
        let bf = 0,
          ef = ff.length - 1,
          Lf = -1;
        for (; bf <= ef;) {
          const nf = bf + (ef - bf + 1) / 2 | 0;
          If(ff[nf]) <= tf ? (Lf = nf, bf = nf + 1) : ef = nf - 1
        }
        return Lf
      },
      vf = () => {
        let ff, tf;
        return {
          promise: new Promise(((If, bf) => {
            ff = If, tf = bf
          })),
          resolve: ff,
          reject: tf
        }
      },
      Nf = (ff, tf) => {
        for (let If = ff.length - 1; If >= 0; If--)
          if (tf(ff[If])) return If;
        return -1
      },
      Gf = ff => {
        throw new Error(`Unexpected value: ${ff}`)
      },
      Zf = (ff, tf, If) => {
        const bf = ff.getUint8(tf),
          ef = ff.getUint8(tf + 1),
          Lf = ff.getUint8(tf + 2);
        return If ? bf | ef << 8 | Lf << 16 : bf << 16 | ef << 8 | Lf
      },
      xf = (ff, tf, If, bf) => {
        If >>>= 0, If &= 16777215, bf ? (ff.setUint8(tf, 255 & If), ff.setUint8(tf + 1, If >>> 8 & 255), ff.setUint8(tf + 2, If >>> 16 & 255)) : (ff.setUint8(tf, If >>> 16 & 255), ff.setUint8(tf + 1, If >>> 8 & 255), ff.setUint8(tf + 2, 255 & If))
      },
      Mf = (ff, tf, If, bf) => {
        (If = qf(If, -8388608, 8388607)) < 0 && (If = If + 16777216 & 16777215), xf(ff, tf, If, bf)
      },
      Wf = (ff, tf, If, bf) => {
        bf ? (ff.setUint32(tf + 0, If, !0), ff.setInt32(tf + 4, Math.floor(If / 2 ** 32), !0)) : (ff.setInt32(tf + 0, Math.floor(If / 2 ** 32), !0), ff.setUint32(tf + 4, If, !0))
      },
      qf = (ff, tf, If) => Math.max(tf, Math.min(If, ff)),
      gf = (ff, tf, If) => ff + (tf - ff) * If,
      pf = (ff, tf) => ff - Math.floor(ff / tf) * tf,
      Ff = "und",
      Hf = (ff, tf) => Math.round(ff / tf) * tf,
      ft = (ff, tf) => Math.round(ff * tf) / tf,
      tt = (ff, tf) => Math.floor(ff * tf) / tf,
      It = ff => {
        let tf = 0;
        for (; ff;) tf++, ff >>= 1;
        return tf
      },
      bt = ff => {
        let tf = 0;
        for (; 0 !== ff;) ff &= ff - 1, tf++;
        return tf
      },
      et = /^[a-z]{3}$/,
      Lt = ff => et.test(ff),
      nt = 1e6 * (1 + Number.EPSILON),
      Et = (ff, tf) => {
        const If = ff < 0 ? -1 : 1;
        let bf = 0,
          ef = 1,
          Lf = 1,
          nf = 0,
          Ef = ff = Math.abs(ff);
        for (;;) {
          const ff = Math.floor(Ef),
            af = ff * Lf + bf,
            df = ff * nf + ef;
          if (df > tf) return {
            num: If * Lf,
            den: nf
          };
          if (bf = Lf, ef = nf, Lf = af, nf = df, Ef = 1 / (Ef - ff), !isFinite(Ef)) break
        }
        return {
          num: If * Lf,
          den: nf
        }
      };
    class dt {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(ff) {
        return this.currentPromise = this.currentPromise.then(ff)
      }
    }
    let ct = null;
    const st = () => null !== ct ? ct : ct = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let Dt = null;
    const zt = () => null !== Dt ? Dt : Dt = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let ut = null;
    const Xt = () => null !== ut ? ut : ut = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const ot = ff => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${ff} is not available in this environment.` : `${ff} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      Ct = ff => ff instanceof DOMException && "QuotaExceededError" === ff.name && /reclaimed/i.test(ff.message),
      wt = (async () => {})().constructor,
      Ut = ff => ff instanceof wt || ff instanceof Promise || "function" === typeof ff?.then,
      Jt = (ff, tf) => -1 !== ff ? ff : tf,
      rt = function*(ff) {
        for (const tf in ff) {
          const If = ff[tf];
          void 0 !== If && (yield {
            key: tf,
            value: If
          })
        }
      },
      Tt = ff => {
        switch (ff.toLowerCase()) {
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
      Ot = ff => {
        let tf = "";
        for (let If = 0; If < ff.length; If++) tf += String.fromCharCode(ff[If]);
        return btoa(tf)
      },
      kt = (ff, tf) => {
        if (ff.length !== tf.length) return !1;
        for (let If = 0; If < ff.length; If++)
          if (ff[If] !== tf[If]) return !1;
        return !0
      },
      Kt = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      lt = ff => "number" === typeof ff && !Number.isNaN(ff),
      Bt = (ff, tf) => {
        if (tf.includes("://")) return tf;
        if (ff.includes("://")) {
          const tf = ff.indexOf("?"); - 1 !== tf && (ff = ff.slice(0, tf))
        }
        let If;
        if (tf.startsWith("/")) {
          const bf = ff.indexOf("://");
          if (-1 === bf) If = tf;
          else {
            const ef = ff.indexOf("/", bf + 3);
            If = -1 === ef ? ff + tf : ff.slice(0, ef) + tf
          }
        } else {
          const bf = ff.lastIndexOf("/");
          If = -1 === bf ? tf : ff.slice(0, bf + 1) + tf
        }
        let bf = "";
        const ef = If.indexOf("://");
        if (-1 !== ef) {
          const ff = If.indexOf("/", ef + 3); - 1 !== ff && (bf = If.slice(0, ff), If = If.slice(ff))
        }
        const Lf = If.split("/"),
          nf = [];
        for (const Ef of Lf) ".." === Ef ? nf.pop() : "." !== Ef && nf.push(Ef);
        return bf + nf.join("/")
      },
      Qt = (ff, tf) => {
        let If = -1,
          bf = 1 / 0;
        for (let ef = 0; ef < ff.length; ef++) {
          const Lf = tf(ff[ef]);
          Lf < bf && (bf = Lf, If = ef)
        }
        return If
      },
      Yt = (ff, tf) => {
        let If = -1,
          bf = -1 / 0;
        for (let ef = 0; ef < ff.length; ef++) {
          const Lf = tf(ff[ef]);
          Lf > bf && (bf = Lf, If = ef)
        }
        return If
      },
      At = ff => {
        bf(Number.isInteger(ff.num)), bf(Number.isInteger(ff.den)), bf(0 !== ff.den);
        let tf = Math.abs(ff.num),
          If = Math.abs(ff.den);
        for (; 0 !== If;) {
          const ff = tf % If;
          tf = If, If = ff
        }
        const ef = tf || 1;
        return {
          num: ff.num / ef,
          den: ff.den / ef
        }
      },
      St = (ff, tf) => {
        if ("object" !== typeof ff || !ff) throw new TypeError(`${tf} must be an object.`);
        if (!Number.isInteger(ff.left) || ff.left < 0) throw new TypeError(`${tf}.left must be a non-negative integer.`);
        if (!Number.isInteger(ff.top) || ff.top < 0) throw new TypeError(`${tf}.top must be a non-negative integer.`);
        if (!Number.isInteger(ff.width) || ff.width < 0) throw new TypeError(`${tf}.width must be a non-negative integer.`);
        if (!Number.isInteger(ff.height) || ff.height < 0) throw new TypeError(`${tf}.height must be a non-negative integer.`)
      };
    let Vt, jt = 1;
    const Rt = new Map,
      Pt = new Map,
      yt = () => "undefined" === typeof window,
      mt = () => {
        const ff = new Map,
          tf = new Map;
        self.onmessage = If => {
          const bf = If.data;
          switch (bf.type) {
            case "set-timeout": {
              const tf = setTimeout((() => {
                ff.delete(bf.timerId), self.postMessage({
                  type: "fire",
                  timerId: bf.timerId
                })
              }), bf.delay);
              ff.set(bf.timerId, tf)
            }
            break;
            case "set-interval": {
              const ff = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: bf.timerId
                })
              }), bf.delay);
              tf.set(bf.timerId, ff)
            }
            break;
            case "clear-timeout": {
              const tf = ff.get(bf.timerId);
              void 0 !== tf && (clearTimeout(tf), ff.delete(bf.timerId))
            }
            break;
            case "clear-interval": {
              const ff = tf.get(bf.timerId);
              void 0 !== ff && (clearInterval(ff), tf.delete(bf.timerId))
            }
          }
        }
      },
      ht = () => {
        if (Vt) return Vt;
        const ff = `(${mt.toString()})();`,
          tf = URL.createObjectURL(new Blob([ff], {
            type: "text/javascript"
          }));
        return Vt = new Worker(tf), URL.revokeObjectURL(tf), Vt.onmessage = ff => {
          const tf = ff.data,
            If = Rt.get(tf.timerId);
          if (If) return Rt.delete(tf.timerId), void If();
          const bf = Pt.get(tf.timerId);
          bf && bf()
        }, Vt
      },
      vt = (ff, tf) => {
        if (yt()) return {
          id: setInterval(ff, tf)
        };
        const If = jt++;
        return Pt.set(If, (() => {
          ff()
        })), ht().postMessage({
          type: "set-interval",
          timerId: If,
          delay: tf
        }), {
          id: If
        }
      },
      Nt = ff => {
        yt() ? clearInterval(ff.id) : (bf("number" === typeof ff.id), Pt.delete(ff.id), ht().postMessage({
          type: "clear-interval",
          timerId: ff.id
        }))
      },
      Gt = ff => new Promise((tf => setTimeout(tf, ff))),
      Zt = ff => Array.isArray(ff) ? ff : [ff];
    class xt {
      constructor() {
        this._listeners = new Map
      }
      on(ff, tf, If) {
        this._listeners.has(ff) || this._listeners.set(ff, new Set);
        const bf = {
          Ss: tf,
          once: If?.once ?? !1
        };
        return this._listeners.get(ff).add(bf), () => {
          this._listeners.get(ff)?.delete(bf)
        }
      }
      _emit() {
        for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
        const [bf, ef] = tf, Lf = this._listeners.get(bf);
        if (Lf)
          for (const Ef of Lf) {
            try {
              Ef.Ss(ef)
            } catch (nf) {
              console.error(nf)
            }
            Ef.once && Lf.delete(Ef)
          }
      }
    }
    const it = ff => null !== ff && "object" === typeof ff && Object.getPrototypeOf(ff) === Object.prototype && Object.values(ff).every((ff => "string" === typeof ff))
  },
  40977: (ff, tf, If) => {
    If.d(tf, {
      e: () => hI,
      g: () => vI,
      k: () => mI,
      l: () => PI,
      n: () => GI
    });
    var bf = If(40984),
      ef = If(40992);
    var Lf;
    ! function(ff) {
      ff[ff.FrameCount = 1] = "FrameCount", ff[ff.FileSize = 2] = "FileSize", ff[ff.Toc = 4] = "Toc"
    }(Lf || (Lf = {}));
    var nf = If(41003),
      Ef = If(40964);
    class af {
      constructor(ff, tf, If, bf, ef) {
        this.bytes = ff, this.view = tf, this.offset = If, this.start = bf, this.end = ef, this.bufferPos = bf - If
      }
      static tempFromBytes(ff) {
        return new af(ff, (0, Ef.qd)(ff), 0, 0, ff.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(ff) {
        this.bufferPos = ff - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(ff) {
        this.bufferPos += ff
      }
      slice(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - ff;
        if (ff < this.start || ff + tf > this.end) throw new RangeError("Slicing outside of original slice.");
        return new af(this.bytes, this.view, this.offset, ff, ff + tf)
      }
    }
    const df = (ff, tf) => {
        if (ff.filePos < ff.start || ff.filePos + tf > ff.end) throw new RangeError(`Tried reading [${ff.filePos}, ${ff.filePos+tf}), but slice is [${ff.start}, ${ff.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      sf = (ff, tf) => {
        df(ff, tf);
        const If = ff.bytes.subarray(ff.bufferPos, ff.bufferPos + tf);
        return ff.bufferPos += tf, If
      };
    var Df, zf;
    ! function(ff) {
      ff[ff.Unsynchronisation = 128] = "Unsynchronisation", ff[ff.ExtendedHeader = 64] = "ExtendedHeader", ff[ff.ExperimentalIndicator = 32] = "ExperimentalIndicator", ff[ff.Footer = 16] = "Footer"
    }(Df || (Df = {})),
    function(ff) {
      ff[ff.ISO_8859_1 = 0] = "ISO_8859_1", ff[ff.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", ff[ff.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", ff[ff.UTF_8 = 3] = "UTF_8"
    }(zf || (zf = {}));
    var uf = If(40971);
    class Xf {
      constructor(ff) {
        this.mutex = new Ef.b, this.trackTimestampInfo = new WeakMap, this.output = ff
      }
      onTrackClose(ff) {}
      validateTimestamp(ff, tf, If) {
        let bf = this.trackTimestampInfo.get(ff);
        if (bf) {
          if (If && (bf.maxTimestampBeforeLastKeyPacket = bf.maxTimestamp), null !== bf.maxTimestampBeforeLastKeyPacket && tf < bf.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${tf}s, but largest timestamp is ${bf.maxTimestampBeforeLastKeyPacket}s.`);
          bf.maxTimestamp = Math.max(bf.maxTimestamp, tf)
        } else {
          if (!If) throw new Error("First packet must be a key packet.");
          bf = {
            maxTimestamp: tf,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(ff, bf)
        }
      }
    }
    var of = If(41e3), Cf = If(40989);
    var wf = If(41010),
      Uf = If(41007);
    class Jf {
      constructor(ff) {
        this.writer = ff, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(ff) {
        this.helperView.setUint32(0, ff, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(ff) {
        this.helperView.setUint32(0, Math.floor(ff / 2 ** 32), !1), this.helperView.setUint32(4, ff, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(ff) {
        for (let tf = 0; tf < ff.length; tf++) this.helperView.setUint8(tf % 8, ff.charCodeAt(tf)), tf % 8 === 7 && this.writer.write(this.helper);
        ff.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, ff.length % 8))
      }
      writeBox(ff) {
        if (this.offsets.set(ff, this.writer.getPos()), ff.contents && !ff.children) this.writeBoxHeader(ff, ff.size ?? ff.contents.byteLength + 8), this.writer.write(ff.contents);
        else {
          const tf = this.writer.getPos();
          if (this.writeBoxHeader(ff, 0), ff.contents && this.writer.write(ff.contents), ff.children)
            for (const ef of ff.children) ef && this.writeBox(ef);
          const If = this.writer.getPos(),
            bf = ff.size ?? If - tf;
          this.writer.seek(tf), this.writeBoxHeader(ff, bf), this.writer.seek(If)
        }
      }
      writeBoxHeader(ff, tf) {
        this.writeU32(ff.largeSize ? 1 : tf), this.writeAscii(ff.type), ff.largeSize && this.writeU64(tf)
      }
      measureBoxHeader(ff) {
        return 8 + (ff.largeSize ? 8 : 0)
      }
      patchBox(ff) {
        const tf = this.offsets.get(ff);
        (0, Ef.R)(void 0 !== tf);
        const If = this.writer.getPos();
        this.writer.seek(tf), this.writeBox(ff), this.writer.seek(If)
      }
      measureBox(ff) {
        if (ff.contents && !ff.children) {
          return this.measureBoxHeader(ff) + ff.contents.byteLength
        } {
          let tf = this.measureBoxHeader(ff);
          if (ff.contents && (tf += ff.contents.byteLength), ff.children)
            for (const If of ff.children) If && (tf += this.measureBox(If));
          return tf
        }
      }
    }
    const rf = new Uint8Array(8),
      Tf = new DataView(rf.buffer),
      Of = ff => [(ff % 256 + 256) % 256],
      kf = ff => (Tf.setUint16(0, ff, !1), [rf[0], rf[1]]),
      Kf = ff => (Tf.setInt16(0, ff, !1), [rf[0], rf[1]]),
      lf = ff => (Tf.setUint32(0, ff, !1), [rf[1], rf[2], rf[3]]),
      Bf = ff => (Tf.setUint32(0, ff, !1), [rf[0], rf[1], rf[2], rf[3]]),
      Qf = ff => (Tf.setInt32(0, ff, !1), [rf[0], rf[1], rf[2], rf[3]]),
      Yf = ff => (Tf.setUint32(0, Math.floor(ff / 2 ** 32), !1), Tf.setUint32(4, ff, !1), [rf[0], rf[1], rf[2], rf[3], rf[4], rf[5], rf[6], rf[7]]),
      Af = ff => (Tf.setInt32(0, Math.floor(ff / 2 ** 32), !1), Tf.setUint32(4, ff, !1), [rf[0], rf[1], rf[2], rf[3], rf[4], rf[5], rf[6], rf[7]]),
      Sf = ff => (Tf.setInt16(0, 256 * ff, !1), [rf[0], rf[1]]),
      Vf = ff => (Tf.setInt32(0, 65536 * ff, !1), [rf[0], rf[1], rf[2], rf[3]]),
      jf = ff => (Tf.setInt32(0, 2 ** 30 * ff, !1), [rf[0], rf[1], rf[2], rf[3]]),
      Rf = (ff, tf) => {
        const If = [];
        let bf = ff;
        do {
          let ff = 127 & bf;
          bf >>= 7, If.length > 0 && (ff |= 128), If.push(ff), void 0 !== tf && tf--
        } while (bf > 0 || tf);
        return If.reverse()
      },
      Pf = function(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const If = Array(ff.length).fill(null).map(((tf, If) => ff.charCodeAt(If)));
        return tf && If.push(0), If
      },
      yf = ff => [Vf(ff[0]), Vf(ff[1]), jf(ff[2]), Vf(ff[3]), Vf(ff[4]), jf(ff[5]), Vf(ff[6]), Vf(ff[7]), jf(ff[8])],
      mf = (ff, tf, If) => ({
        type: ff,
        contents: tf && new Uint8Array(tf.flat(10)),
        children: If
      }),
      hf = (ff, tf, If, bf, ef) => mf(ff, [Of(tf), lf(If), bf ?? []], ef),
      vf = () => mf("styp", [Pf("iso5"), Bf(0), Pf("iso5"), Pf("iso6"), Pf("mp41"), Pf("cmfc"), Pf("dash")]),
      Nf = (ff, tf) => {
        const If = Math.max(0, ff.minWrittenTimestamp);
        let bf = Math.max(0, ff.maxWrittenEndTimestamp - If);
        return Number.isFinite(bf) || (bf = 0), hf("sidx", 1, 0, [Bf(1), Bf(zI), Yf(XI(If, zI)), Yf(0), kf(0), kf(1), Bf(2147483647 & tf), Bf(XI(bf, zI)), Bf(0)])
      },
      Gf = ff => ({
        type: "mdat",
        largeSize: ff
      }),
      Zf = ff => mf("moov", void 0, [xf(ff.creationTime, ff.trackDatas), ...ff.trackDatas.map((tf => Mf(tf, ff.creationTime))), ff.isFragmented ? jt(ff.trackDatas) : null, qt(ff)]),
      xf = (ff, tf) => {
        const If = Math.max(0, ...tf.map((ff => Math.max(0, XI(oI(ff), zI) + XI(ff.startTimestampOffset ?? 0, zI))))),
          bf = Math.max(0, ...tf.map((ff => ff.track.id))) + 1,
          ef = !(0, Ef._b)(ff) || !(0, Ef._b)(If),
          Lf = ef ? Yf : Bf;
        return hf("mvhd", +ef, 0, [Lf(ff), Lf(ff), Bf(zI), Lf(If), Vf(1), Sf(1), Array(10).fill(0), yf(Ef.n), Array(24).fill(0), Bf(bf)])
      },
      Mf = (ff, tf) => {
        const If = uI(ff),
          bf = null !== ff.startTimestampOffset && 0 !== ff.startTimestampOffset;
        return mf("trak", void 0, [Wf(ff, tf), bf ? qf(ff) : null, gf(ff, tf), void 0 !== If.name ? mf("udta", void 0, [mf("name", [...Ef.jd.encode(If.name)])]) : null])
      },
      Wf = (ff, tf) => {
        const If = Math.max(0, XI(oI(ff), zI) + XI(ff.startTimestampOffset ?? 0, zI)),
          bf = !(0, Ef._b)(tf) || !(0, Ef._b)(If),
          ef = bf ? Yf : Bf;
        let Lf;
        if ("video" === ff.type && ff.track.metadata.transformationMatrix) Lf = ff.track.metadata.transformationMatrix;
        else if ("video" === ff.type) {
          const {
            rotation: tf,
            flip: If
          } = ff.track.metadata, bf = (0, Ef.tc)((0, Ef.Pc)(tf ?? 0), (0, Ef.Wc)(If ? -1 : 1, 1));
          Lf = (0, Ef.X)(bf, ff.info.width, ff.info.height)
        } else Lf = Ef.n;
        let nf = 2;
        !1 !== ff.track.metadata.disposition?.default && (nf |= 1);
        const af = "video" === ff.type ? 0 : "audio" === ff.type ? 1 : "subtitle" === ff.type ? 2 : (0, Ef.P)(ff);
        return hf("tkhd", +bf, nf, [ef(tf), ef(tf), Bf(ff.track.id), Bf(0), ef(If), Array(8).fill(0), kf(0), kf(af), Sf("audio" === ff.type ? 1 : 0), kf(0), yf(Lf), Vf("video" === ff.type ? ff.info.width : 0), Vf("video" === ff.type ? ff.info.height : 0)])
      },
      qf = ff => {
        const tf = ff.startTimestampOffset;
        if ((0, Ef.R)(null !== tf), tf > 0) {
          const If = XI(tf, zI),
            bf = XI(oI(ff), zI),
            ef = !(0, Ef._b)(If) || !(0, Ef._b)(bf),
            Lf = ef ? Yf : Bf,
            nf = ef ? Af : Qf;
          return mf("edts", void 0, [hf("elst", ef ? 1 : 0, 0, [Bf(2), Lf(If), nf(-1), Vf(1), Lf(bf), nf(0), Vf(1)])])
        } {
          const If = XI(-tf, ff.timescale),
            bf = Math.max(0, XI(oI(ff), zI) + XI(tf, zI)),
            ef = !(0, Ef.Qb)(If) || !(0, Ef._b)(bf),
            Lf = ef ? Yf : Bf,
            nf = ef ? Af : Qf;
          return mf("edts", void 0, [hf("elst", ef ? 1 : 0, 0, [Bf(1), Lf(bf), nf(If), Vf(1)])])
        }
      },
      gf = (ff, tf) => mf("mdia", void 0, [pf(ff, tf), ft(!0, Ff[ff.type], Hf[ff.type]), tt(ff)]),
      pf = (ff, tf) => {
        const If = XI(oI(ff), ff.timescale),
          bf = !(0, Ef._b)(tf) || !(0, Ef._b)(If),
          ef = bf ? Yf : Bf;
        return hf("mdhd", +bf, 0, [ef(tf), ef(tf), Bf(ff.timescale), ef(If), kf(dI(ff.track.metadata.languageCode ?? Ef.G)), kf(0)])
      },
      Ff = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      Hf = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      ft = function(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return hf("hdlr", 0, 0, [ff ? Pf("mhlr") : Bf(0), Pf(tf), Pf(bf), Bf(0), Bf(0), Pf(If, !0)])
      },
      tt = ff => mf("minf", void 0, [It[ff.type](), bt(), nt(ff)]),
      It = {
        video: () => hf("vmhd", 0, 1, [kf(0), kf(0), kf(0), kf(0)]),
        audio: () => hf("smhd", 0, 0, [kf(0), kf(0)]),
        subtitle: () => hf("nmhd", 0, 0)
      },
      bt = () => mf("dinf", void 0, [et()]),
      et = () => hf("dref", 0, 0, [Bf(1)], [Lt()]),
      Lt = () => hf("url ", 0, 1),
      nt = ff => {
        const tf = ff.compositionTimeOffsetTable.length > 1 || ff.compositionTimeOffsetTable.some((ff => 0 !== ff.sampleCompositionTimeOffset));
        return mf("stbl", void 0, [Et(ff), lt(ff), tf ? St(ff) : null, tf ? Vt(ff) : null, Qt(ff), Yt(ff), At(ff), Bt(ff)])
      },
      Et = ff => {
        let tf;
        if ("video" === ff.type) tf = dt(bI(ff.track.source._codec, ff.info.decoderConfig.codec), ff);
        else if ("audio" === ff.type) {
          const If = LI(ff.track.source._codec, ff.info.decoderConfig.codec, ff.muxer.isQuickTime);
          (0, Ef.R)(If), tf = ut(If, ff)
        } else "subtitle" === ff.type && (tf = Kt(EI[ff.track.source._codec], ff));
        return (0, Ef.R)(tf), hf("stsd", 0, 0, [Bf(1)], [tf])
      },
      dt = (ff, tf) => mf(ff, [Array(6).fill(0), kf(1), kf(0), kf(0), Array(12).fill(0), kf(tf.info.width), kf(tf.info.height), Bf(4718592), Bf(4718592), Bf(0), kf(1), Of(Uf.d.length), Pf(Uf.d), Array(31 - Uf.d.length).fill(0), kf(tf.info.hasAlphaChannel ? 32 : 24), Kf(65535)], [eI[tf.track.source._codec]?.(tf) ?? null, st(tf), (0, Ef.gb)(tf.info.decoderConfig.colorSpace) ? null : Dt(tf), ct(tf)]),
      ct = ff => 0 === ff.avgBitrate && 0 === ff.maxBitrate ? null : mf("btrt", [Bf(0), Bf(ff.maxBitrate), Bf(ff.avgBitrate)]),
      st = ff => ff.info.pixelAspectRatio.num === ff.info.pixelAspectRatio.den ? null : mf("pasp", [Bf(ff.info.pixelAspectRatio.num), Bf(ff.info.pixelAspectRatio.den)]),
      Dt = ff => {
        const tf = ff.info.decoderConfig.colorSpace;
        return mf("colr", [Pf(ff.muxer.isQuickTime ? "nclc" : "nclx"), kf(null != tf?.primaries ? Ef.e[tf.primaries] : 2), kf(null != tf?.transfer ? Ef.y[tf.transfer] : 2), kf(null != tf?.matrix ? Ef.o[tf.matrix] : 2), ff.muxer.isQuickTime ? [] : Of((tf?.fullRange ? 1 : 0) << 7)])
      },
      zt = ff => {
        if (!ff.info.decoderConfig) return null;
        const tf = ff.info.decoderConfig,
          If = tf.codec.split("."),
          bf = Number(If[1]),
          ef = Number(If[2]),
          Lf = (Number(If[3]) << 4) + ((If[4] ? Number(If[4]) : 1) << 1) + (If[8] ? Number(If[8]) : Number(tf.colorSpace?.fullRange ?? 0)),
          nf = If[5] ? Number(If[5]) : tf.colorSpace?.primaries ? Ef.e[tf.colorSpace.primaries] : 1,
          af = If[6] ? Number(If[6]) : tf.colorSpace?.transfer ? Ef.y[tf.colorSpace.transfer] : 1,
          df = If[7] ? Number(If[7]) : tf.colorSpace?.matrix ? Ef.o[tf.colorSpace.matrix] : 1;
        return hf("vpcC", 1, 0, [Of(bf), Of(ef), Of(Lf), Of(nf), Of(af), Of(df), kf(0)])
      },
      ut = (ff, tf) => {
        let If, bf = 0,
          Lf = 16;
        const nf = ef.j.includes(tf.track.source._codec);
        if (nf) {
          const ff = tf.track.source._codec,
            {
              sampleSize: If
            } = (0, ef.I)(ff);
          Lf = 8 * If, Lf > 16 && (bf = 1)
        }
        if (tf.muxer.isQuickTime && (bf = 1), 0 === bf) If = [Array(6).fill(0), kf(1), kf(bf), kf(0), Bf(0), kf(tf.info.numberOfChannels), kf(Lf), kf(0), kf(0), kf(tf.info.sampleRate < 65536 ? tf.info.sampleRate : 0), kf(0)];
        else {
          const ff = nf ? 0 : -2;
          If = [Array(6).fill(0), kf(1), kf(bf), kf(0), Bf(0), kf(tf.info.numberOfChannels), kf(Math.min(Lf, 16)), Kf(ff), kf(0), kf(tf.info.sampleRate < 65536 ? tf.info.sampleRate : 0), kf(0), nf ? [Bf(1), Bf(Lf / 8), Bf(tf.info.numberOfChannels * Lf / 8)] : [Bf(0), Bf(0), Bf(0)], Bf(2)]
        }
        return mf(ff, If, [nI(tf.track.source._codec, tf.muxer.isQuickTime)?.(tf) ?? null, ct(tf)])
      },
      Xt = ff => {
        let tf;
        switch (ff.track.source._codec) {
          case "aac":
            tf = 64;
            break;
          case "mp3":
            tf = 107;
            break;
          case "vorbis":
            tf = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${ff.track.source._codec}`)
        }
        let If = [...Of(tf), ...Of(21), ...lf(0), ...Bf(ff.maxBitrate), ...Bf(ff.avgBitrate)];
        if (ff.info.decoderConfig.description) {
          const tf = (0, Ef.td)(ff.info.decoderConfig.description);
          If = [...If, ...Of(5), ...Rf(tf.byteLength), ...tf]
        }
        return If = [...kf(1), ...Of(0), ...Of(4), ...Rf(If.length), ...If, ...Of(6), ...Of(1), ...Of(2)], If = [...Of(3), ...Rf(If.length), ...If], hf("esds", 0, 0, If)
      },
      ot = ff => mf("wave", void 0, [Ct(ff), wt(ff), mf("\0\0\0\0")]),
      Ct = ff => mf("frma", [Pf(LI(ff.track.source._codec, ff.info.decoderConfig.codec, ff.muxer.isQuickTime))]),
      wt = ff => {
        const {
          littleEndian: tf
        } = (0, ef.I)(ff.track.source._codec);
        return mf("enda", [kf(+tf)])
      },
      Ut = ff => {
        let tf = ff.info.numberOfChannels,
          If = 3840,
          bf = ff.info.sampleRate,
          ef = 0,
          Lf = 0,
          nf = new Uint8Array(0);
        const af = ff.info.decoderConfig?.description;
        if (af) {
          (0, Ef.R)(af.byteLength >= 18);
          const ff = (0, Ef.td)(af),
            df = (0, of.rb)(ff);
          tf = df.outputChannelCount, If = df.preSkip, bf = df.inputSampleRate, ef = df.outputGain, Lf = df.channelMappingFamily, df.channelMappingTable && (nf = df.channelMappingTable)
        }
        return mf("dOps", [Of(0), Of(tf), kf(If), Bf(bf), Kf(ef), Of(Lf), ...nf])
      },
      Jt = ff => {
        const tf = ff.info.decoderConfig?.description;
        (0, Ef.R)(tf);
        const If = (0, Ef.td)(tf);
        return hf("dfLa", 0, 0, [...If.subarray(4)])
      },
      rt = ff => {
        const {
          littleEndian: tf,
          sampleSize: If
        } = (0, ef.I)(ff.track.source._codec);
        return hf("pcmC", 0, 0, [Of(+tf), Of(8 * If)])
      },
      Tt = ff => {
        (0, Ef.R)(ff.info.primingPacket);
        const tf = (0, of.eb)(ff.info.primingPacket.data);
        if (!tf) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const If = new Uint8Array(3),
          bf = new Cf.e(If);
        return bf.writeBits(2, tf.fscod), bf.writeBits(5, tf.bsid), bf.writeBits(3, tf.bsmod), bf.writeBits(3, tf.acmod), bf.writeBits(1, tf.lfeon), bf.writeBits(5, tf.bitRateCode), bf.writeBits(5, 0), mf("dac3", [...If])
      },
      Ot = ff => {
        (0, Ef.R)(ff.info.primingPacket);
        const tf = (0, of.lb)(ff.info.primingPacket.data);
        if (!tf) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let If = 16;
        for (const nf of tf.substreams) If += 23, nf.numDepSub > 0 ? If += 9 : If += 1;
        const bf = Math.ceil(If / 8),
          ef = new Uint8Array(bf),
          Lf = new Cf.e(ef);
        Lf.writeBits(13, tf.dataRate), Lf.writeBits(3, tf.substreams.length - 1);
        for (const nf of tf.substreams) Lf.writeBits(2, nf.fscod), Lf.writeBits(5, nf.bsid), Lf.writeBits(1, 0), Lf.writeBits(1, 0), Lf.writeBits(3, nf.bsmod), Lf.writeBits(3, nf.acmod), Lf.writeBits(1, nf.lfeon), Lf.writeBits(3, 0), Lf.writeBits(4, nf.numDepSub), nf.numDepSub > 0 ? Lf.writeBits(9, nf.chanLoc) : Lf.writeBits(1, 0);
        return mf("dec3", [...ef])
      },
      kt = ff => {
        (0, Ef.R)(ff.info.primingPacket);
        const tf = (0, of.ib)(ff.info.primingPacket.data);
        if (!tf) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return mf("ddts", [...(0, of.q)(tf)])
      },
      Kt = (ff, tf) => mf(ff, [Array(6).fill(0), kf(1)], [aI[tf.track.source._codec](tf), ct(tf)]),
      lt = ff => hf("stts", 0, 0, [Bf(ff.timeToSampleTable.length), ff.timeToSampleTable.map((ff => [Bf(ff.sampleCount), Bf(ff.sampleDelta)]))]),
      Bt = ff => {
        if (ff.samples.every((ff => "key" === ff.type))) return null;
        const tf = [...ff.samples.entries()].filter((ff => {
          let [, tf] = ff;
          return "key" === tf.type
        }));
        return hf("stss", 0, 0, [Bf(tf.length), tf.map((ff => {
          let [tf] = ff;
          return Bf(tf + 1)
        }))])
      },
      Qt = ff => hf("stsc", 0, 0, [Bf(ff.compactlyCodedChunkTable.length), ff.compactlyCodedChunkTable.map((ff => [Bf(ff.firstChunk), Bf(ff.samplesPerChunk), Bf(1)]))]),
      Yt = ff => {
        if ("audio" === ff.type && ff.info.requiresPcmTransformation) {
          const {
            sampleSize: tf
          } = (0, ef.I)(ff.track.source._codec);
          return hf("stsz", 0, 0, [Bf(tf * ff.info.numberOfChannels), Bf(ff.samples.reduce(((tf, If) => tf + XI(If.duration, ff.timescale)), 0))])
        }
        return hf("stsz", 0, 0, [Bf(0), Bf(ff.samples.length), ff.samples.map((ff => Bf(ff.size)))])
      },
      At = ff => ff.finalizedChunks.length > 0 && (0, Ef.hc)(ff.finalizedChunks).offset >= 2 ** 32 ? hf("co64", 0, 0, [Bf(ff.finalizedChunks.length), ff.finalizedChunks.map((ff => Yf(ff.offset)))]) : hf("stco", 0, 0, [Bf(ff.finalizedChunks.length), ff.finalizedChunks.map((ff => Bf(ff.offset)))]),
      St = ff => hf("ctts", 1, 0, [Bf(ff.compositionTimeOffsetTable.length), ff.compositionTimeOffsetTable.map((ff => [Bf(ff.sampleCount), Qf(ff.sampleCompositionTimeOffset)]))]),
      Vt = ff => {
        let tf = 1 / 0,
          If = -1 / 0,
          bf = 1 / 0,
          ef = -1 / 0;
        (0, Ef.R)(ff.compositionTimeOffsetTable.length > 0), (0, Ef.R)(ff.samples.length > 0);
        for (let nf = 0; nf < ff.compositionTimeOffsetTable.length; nf++) {
          const bf = ff.compositionTimeOffsetTable[nf];
          tf = Math.min(tf, bf.sampleCompositionTimeOffset), If = Math.max(If, bf.sampleCompositionTimeOffset)
        }
        for (let nf = 0; nf < ff.samples.length; nf++) {
          const tf = ff.samples[nf];
          bf = Math.min(bf, XI(tf.timestamp, ff.timescale)), ef = Math.max(ef, XI(tf.timestamp + tf.duration, ff.timescale))
        }
        const Lf = Math.max(-tf, 0);
        return ef >= 2 ** 31 ? null : hf("cslg", 0, 0, [Qf(Lf), Qf(tf), Qf(If), Qf(bf), Qf(ef)])
      },
      jt = ff => mf("mvex", void 0, ff.map(Rt)),
      Rt = ff => hf("trex", 0, 0, [Bf(ff.track.id), Bf(1), Bf(0), Bf(0), Bf(0)]),
      Pt = (ff, tf) => mf("moof", void 0, [yt(ff), ...tf.map(ht)]),
      yt = ff => hf("mfhd", 0, 0, [Bf(ff)]),
      mt = ff => {
        let tf = 0,
          If = 0;
        const bf = "delta" === ff.type;
        return If |= +bf, tf |= bf ? 1 : 2, tf << 24 | If << 16
      },
      ht = ff => mf("traf", void 0, [vt(ff), Nt(ff), Gt(ff)]),
      vt = ff => {
        (0, Ef.R)(ff.currentChunk);
        let tf = 0;
        tf |= 8, tf |= 16, tf |= 32, tf |= 131072;
        const If = ff.currentChunk.samples[1] ?? ff.currentChunk.samples[0],
          bf = {
            duration: If.timescaleUnitsToNextSample,
            size: If.size,
            flags: mt(If)
          };
        return hf("tfhd", 0, 131128, [Bf(ff.track.id), Bf(bf.duration), Bf(bf.size), Bf(bf.flags)])
      },
      Nt = ff => ((0, Ef.R)(ff.currentChunk), hf("tfdt", 1, 0, [Yf(XI(ff.currentChunk.startTimestamp, ff.timescale))])),
      Gt = ff => {
        (0, Ef.R)(ff.currentChunk);
        const tf = ff.currentChunk.samples.map((ff => ff.timescaleUnitsToNextSample)),
          If = ff.currentChunk.samples.map((ff => ff.size)),
          bf = ff.currentChunk.samples.map(mt),
          ef = ff.currentChunk.samples.map((tf => XI(tf.timestamp - tf.decodeTimestamp, ff.timescale))),
          Lf = new Set(tf),
          nf = new Set(If),
          af = new Set(bf),
          df = new Set(ef),
          sf = 2 === af.size && bf[0] !== bf[1],
          Df = Lf.size > 1,
          zf = nf.size > 1,
          uf = !sf && af.size > 1,
          Xf = df.size > 1 || [...df].some((ff => 0 !== ff));
        let of = 0;
        return of |= 1, of |= 4 * +sf, of |= 256 * +Df, of |= 512 * +zf, of |= 1024 * +uf, of |= 2048 * +Xf, hf("trun", 1, of, [Bf(ff.currentChunk.samples.length), Bf(ff.currentChunk.offset - ff.currentChunk.moofOffset || 0), sf ? Bf(bf[0]) : [], ff.currentChunk.samples.map(((ff, Lf) => [Df ? Bf(tf[Lf]) : [], zf ? Bf(If[Lf]) : [], uf ? Bf(bf[Lf]) : [], Xf ? Qf(ef[Lf]) : []]))])
      },
      Zt = ff => hf("tfra", 1, 0, [Bf(ff.track.id), Bf(63), Bf(ff.finalizedChunks.length), ff.finalizedChunks.map((tf => [Yf(XI(tf.samples[0].timestamp, ff.timescale)), Yf(tf.moofOffset), Bf(tf.trafIndex + 1), Bf(1), Bf(1)]))]),
      xt = () => hf("mfro", 0, 0, [Bf(0)]),
      it = () => mf("vtte"),
      Mt = (ff, tf, If, bf, ef) => mf("vttc", void 0, [null !== ef ? mf("vsid", [Qf(ef)]) : null, null !== If ? mf("iden", [...Ef.jd.encode(If)]) : null, null !== tf ? mf("ctim", [...Ef.jd.encode((0, wf.d)(tf))]) : null, null !== bf ? mf("sttg", [...Ef.jd.encode(bf)]) : null, mf("payl", [...Ef.jd.encode(ff)])]),
      Wt = ff => mf("vtta", [...Ef.jd.encode(ff)]),
      qt = ff => {
        const tf = [],
          If = ff.format._options.metadataFormat ?? "auto",
          bf = ff.output._metadataTags;
        if ("mdir" === If || "auto" === If && !ff.isQuickTime) {
          const ff = fI(bf);
          ff && tf.push(ff)
        } else if ("mdta" === If) {
          const ff = tI(bf);
          ff && tf.push(ff)
        } else("udta" === If || "auto" === If && ff.isQuickTime) && gt(tf, ff.output._metadataTags);
        return 0 === tf.length ? null : mf("udta", void 0, tf)
      },
      gt = (ff, tf) => {
        for (const {
            key: If,
            value: bf
          }
          of(0, Ef.ec)(tf)) switch (If) {
          case "title":
            ff.push(pt("\xa9nam", bf));
            break;
          case "description":
            ff.push(pt("\xa9des", bf));
            break;
          case "artist":
            ff.push(pt("\xa9ART", bf));
            break;
          case "album":
            ff.push(pt("\xa9alb", bf));
            break;
          case "albumArtist":
            ff.push(pt("albr", bf));
            break;
          case "genre":
            ff.push(pt("\xa9gen", bf));
            break;
          case "date":
            ff.push(pt("\xa9day", bf.toISOString().slice(0, 10)));
            break;
          case "comment":
            ff.push(pt("\xa9cmt", bf));
            break;
          case "lyrics":
            ff.push(pt("\xa9lyr", bf));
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
            (0, Ef.P)(If)
        }
        if (tf.raw)
          for (const If in tf.raw) {
            const bf = tf.raw[If];
            null == bf || 4 !== If.length || ff.some((ff => ff.type === If)) || ("string" === typeof bf ? ff.push(pt(If, bf)) : bf instanceof Uint8Array && ff.push(mf(If, Array.from(bf))))
          }
      },
      pt = (ff, tf) => {
        const If = Ef.jd.encode(tf);
        return mf(ff, [kf(If.length), kf(dI("und")), Array.from(If)])
      },
      Ft = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      Ht = (ff, tf) => {
        const If = [];
        for (const {
            key: bf,
            value: ef
          }
          of(0, Ef.ec)(ff)) switch (bf) {
          case "title":
            If.push({
              key: tf ? "title" : "\xa9nam",
              value: II(ef)
            });
            break;
          case "description":
            If.push({
              key: tf ? "description" : "\xa9des",
              value: II(ef)
            });
            break;
          case "artist":
            If.push({
              key: tf ? "artist" : "\xa9ART",
              value: II(ef)
            });
            break;
          case "album":
            If.push({
              key: tf ? "album" : "\xa9alb",
              value: II(ef)
            });
            break;
          case "albumArtist":
            If.push({
              key: tf ? "album_artist" : "aART",
              value: II(ef)
            });
            break;
          case "comment":
            If.push({
              key: tf ? "comment" : "\xa9cmt",
              value: II(ef)
            });
            break;
          case "genre":
            If.push({
              key: tf ? "genre" : "\xa9gen",
              value: II(ef)
            });
            break;
          case "beatsPerMinute":
            tf || If.push({
              key: "tmpo",
              value: mf("data", [Bf(21), Bf(0), kf(ef)])
            });
            break;
          case "lyrics":
            If.push({
              key: tf ? "lyrics" : "\xa9lyr",
              value: II(ef)
            });
            break;
          case "date":
            If.push({
              key: tf ? "date" : "\xa9day",
              value: II(ef.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const ff of ef) "coverFront" === ff.kind && If.push({
              key: "covr",
              value: mf("data", [Bf(Ft[ff.mimeType] ?? 0), Bf(0), Array.from(ff.data)])
            });
            break;
          case "trackNumber":
            if (tf) {
              const tf = void 0 !== ff.tracksTotal ? `${ef}/${ff.tracksTotal}` : ef.toString();
              If.push({
                key: "track",
                value: II(tf)
              })
            } else If.push({
              key: "trkn",
              value: mf("data", [Bf(0), Bf(0), kf(0), kf(ef), kf(ff.tracksTotal ?? 0), kf(0)])
            });
            break;
          case "discNumber":
            tf || If.push({
              key: "disc",
              value: mf("data", [Bf(0), Bf(0), kf(0), kf(ef), kf(ff.discsTotal ?? 0), kf(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, Ef.P)(bf)
        }
        if (ff.raw)
          for (const bf in ff.raw) {
            const ef = ff.raw[bf];
            null == ef || !tf && 4 !== bf.length || If.some((ff => ff.key === bf)) || ("string" === typeof ef ? If.push({
              key: bf,
              value: II(ef)
            }) : ef instanceof Uint8Array ? If.push({
              key: bf,
              value: mf("data", [Bf(0), Bf(0), Array.from(ef)])
            }) : ef instanceof uf.k && If.push({
              key: bf,
              value: mf("data", [Bf(Ft[ef.mimeType] ?? 0), Bf(0), Array.from(ef.data)])
            }))
          }
        return If
      },
      fI = ff => {
        const tf = Ht(ff, !1);
        return 0 === tf.length ? null : hf("meta", 0, 0, void 0, [ft(!1, "mdir", "", "appl"), mf("ilst", void 0, tf.map((ff => mf(ff.key, void 0, [ff.value]))))])
      },
      tI = ff => {
        const tf = Ht(ff, !0);
        return 0 === tf.length ? null : mf("meta", void 0, [ft(!1, "mdta", ""), hf("keys", 0, 0, [Bf(tf.length)], tf.map((ff => mf("mdta", [...Ef.jd.encode(ff.key)])))), mf("ilst", void 0, tf.map(((ff, tf) => {
          const If = String.fromCharCode(...Bf(tf + 1));
          return mf(If, void 0, [ff.value])
        })))])
      },
      II = ff => mf("data", [Bf(1), Bf(0), ...Ef.jd.encode(ff)]),
      bI = (ff, tf) => {
        switch (ff) {
          case "avc":
            return tf.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return tf
        }
      },
      eI = {
        avc: ff => ff.info.decoderConfig && mf("avcC", [...(0, Ef.td)(ff.info.decoderConfig.description)]),
        hevc: ff => ff.info.decoderConfig && mf("hvcC", [...(0, Ef.td)(ff.info.decoderConfig.description)]),
        vp8: zt,
        vp9: zt,
        av1: ff => mf("av1C", (0, ef.u)(ff.info.decoderConfig.codec)),
        prores: null
      },
      LI = (ff, tf, If) => {
        switch (ff) {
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
            return tf
        }
        if (If) switch (ff) {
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
        } else switch (ff) {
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
      nI = (ff, tf) => {
        switch (ff) {
          case "aac":
          case "mp3":
          case "vorbis":
            return Xt;
          case "opus":
            return Ut;
          case "flac":
            return Jt;
          case "ac3":
            return Tt;
          case "eac3":
            return Ot;
          case "dts":
            return kt
        }
        if (tf) switch (ff) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return ot
        } else switch (ff) {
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
            return rt
        }
        return null
      },
      EI = {
        webvtt: "wvtt"
      },
      aI = {
        webvtt: ff => mf("vttC", [...Ef.jd.encode(ff.info.config.description)])
      },
      dI = ff => {
        (0, Ef.R)(3 === ff.length);
        let tf = 0;
        for (let If = 0; If < 3; If++) tf <<= 5, tf += ff.charCodeAt(If) - 96;
        return tf
      };
    var cI = If(41015),
      sI = If(41021);
    const DI = ff => {
        const tf = ff.filePos,
          If = sf(ff, 9),
          bf = new Cf.e(If);
        if (4095 !== bf.readBits(12)) return null;
        bf.skipBits(1);
        if (0 !== bf.readBits(2)) return null;
        const ef = bf.readBits(1),
          Lf = bf.readBits(2) + 1,
          nf = bf.readBits(4);
        if (15 === nf) return null;
        bf.skipBits(1);
        const Ef = bf.readBits(3);
        if (0 === Ef) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        bf.skipBits(1), bf.skipBits(1), bf.skipBits(1), bf.skipBits(1);
        const af = bf.readBits(13);
        bf.skipBits(11);
        const df = bf.readBits(2) + 1;
        if (1 !== df) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let Df = null;
        return 1 === ef ? ff.filePos -= 2 : Df = bf.readBits(16), {
          objectType: Lf,
          samplingFrequencyIndex: nf,
          channelConfiguration: Ef,
          frameLength: af,
          numberOfAacFrames: df,
          crcCheck: Df,
          startPos: tf
        }
      },
      zI = 57600,
      uI = ff => {
        const tf = {},
          If = ff.track;
        return void 0 !== If.metadata.name && (tf.name = If.metadata.name), tf
      },
      XI = function(ff, tf) {
        const If = ff * tf;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(If) : If
      },
      oI = ff => {
        if (0 === ff.samples.length) return 0;
        let tf = 1 / 0,
          If = -1 / 0;
        for (let bf = 0; bf < ff.samples.length; bf++) {
          const ef = ff.samples[bf];
          ef.timestamp < tf && (tf = ef.timestamp), ef.timestamp + ef.duration > If && (If = ef.timestamp + ef.duration)
        }
        return tf === 1 / 0 ? 0 : If - tf
      };
    class CI extends Xf {
      constructor(ff, tf) {
        super(ff), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new sI.b, this.auxWriter = new cI.e(this.auxTarget, !1), this.auxBoxWriter = new Jf(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, Ef.Cc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = tf, this.formatOptions = {
          ...tf._options
        }, this.isQuickTime = tf instanceof vI, this.isCmaf = tf instanceof hI, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (tf instanceof hI ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const ff = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((ff => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : ff instanceof sI.b)), this.boxWriter = new Jf(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof sI.b && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const ff = await this.output._getInitTarget(),
            tf = new cI.e(ff, !0);
          tf.start(), this.initWriter = tf, this.initBoxWriter = new Jf(tf)
        }
        const tf = this.output.tracks.some((ff => ff.isVideoTrack() && "avc" === ff.source._codec));
        {
          const ff = this.initBoxWriter ?? this.boxWriter;
          if ((0, Ef.R)(ff), this.formatOptions.onFtyp && ff.writer.startTrackingWrites(), ff.writeBox((ff => {
              const tf = 512;
              return ff.isQuickTime ? mf("ftyp", [Pf("qt  "), Bf(tf), Pf("qt  ")]) : ff.fragmented ? ff.cmaf ? mf("ftyp", [Pf("iso5"), Bf(tf), Pf("iso5"), Pf("iso6"), Pf("mp41"), Pf("cmfc"), Pf("dash")]) : mf("ftyp", [Pf("iso5"), Bf(tf), Pf("iso5"), Pf("iso6"), Pf("mp41")]) : mf("ftyp", [Pf("isom"), Bf(tf), Pf("isom"), ff.holdsAvc ? Pf("avc1") : [], Pf("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: tf,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: tf,
              start: If
            } = ff.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(tf, If)
          }
          this.ftypSize = ff.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const If of this.output.tracks)
            if (void 0 === If.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, Ef.R)(this.writer), (0, Ef.R)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = Gf(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const If of this.output.tracks) If.isVideoTrack() && If.metadata.decoderConfig ? this.getVideoTrackData(If, If.metadata.primingPacket ?? null, {
          decoderConfig: If.metadata.decoderConfig
        }) : If.isAudioTrack() && If.metadata.decoderConfig && this.getAudioTrackData(If, If.metadata.primingPacket ?? null, {
          decoderConfig: If.metadata.decoderConfig
        });
        ff()
      }
      allTracksAreKnown() {
        for (const ff of this.output.tracks)
          if (!ff.source._closed && !this.trackDatas.some((tf => tf.track === ff))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const ff = this.trackDatas.map((ff => {
          if ("video" === ff.type) return ff.info.decoderConfig.codec;
          if ("audio" === ff.type) return ff.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [ff.track.source._codec]
        }));
        return (ff => {
          let tf = (ff.hasVideo ? "video/" : ff.hasAudio ? "audio/" : "application/") + (ff.isQuickTime ? "quicktime" : "mp4");
          ff.codecStrings.length > 0 && (tf += `; codecs="${[...new Set(ff.codecStrings)].join(", ")}"`);
          return tf
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((ff => "video" === ff.type)),
          hasAudio: this.trackDatas.some((ff => "audio" === ff.type)),
          codecStrings: ff
        })
      }
      getVideoTrackData(ff, tf, If) {
        const bf = this.trackDatas.find((tf => tf.track === ff));
        if (bf) return bf;
        (0, ef.Q)(If, ff.source._codec), (0, Ef.R)(If), (0, Ef.R)(If.decoderConfig);
        const Lf = {
          ...If.decoderConfig
        };
        (0, Ef.R)(void 0 !== Lf.codedWidth), (0, Ef.R)(void 0 !== Lf.codedHeight);
        let nf = !1;
        if ("avc" !== ff.source._codec || Lf.description) {
          if ("hevc" === ff.source._codec && !Lf.description) {
            if (!tf) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const ff = (0, of.Q)(tf.data);
            if (!ff) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            Lf.description = (0, of.yb)(ff), nf = !0
          }
        } else {
          if (!tf) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const ff = (0, of.K)(tf.data);
          if (!ff) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          Lf.description = (0, of.wb)(ff), nf = !0
        }
        const af = (0, Ef.ob)(1 / (ff.metadata.frameRate ?? zI), 1e6).den,
          df = Lf.displayAspectWidth,
          sf = Lf.displayAspectHeight,
          Df = void 0 === df || void 0 === sf ? {
            num: 1,
            den: 1
          } : (0, Ef.gd)({
            num: df * Lf.codedHeight,
            den: sf * Lf.codedWidth
          }),
          zf = "ap4h" === Lf.codec || "ap4x" === Lf.codec,
          uf = {
            muxer: this,
            track: ff,
            type: "video",
            info: {
              width: Lf.codedWidth,
              height: Lf.codedHeight,
              pixelAspectRatio: Df,
              decoderConfig: Lf,
              requiresAnnexBTransformation: nf,
              hasAlphaChannel: zf
            },
            timescale: af,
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
            avgBitrate: ff.source._nominalBitrate ?? ff.metadata.averageBitrate ?? 0,
            maxBitrate: ff.source._nominalBitrate ?? ff.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(uf), this.trackDatas.sort(((ff, tf) => ff.track.id - tf.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), uf
      }
      getAudioTrackData(ff, tf, If) {
        const Lf = this.trackDatas.find((tf => tf.track === ff));
        if (Lf) return Lf;
        (0, ef.L)(If, ff.source._codec), (0, Ef.R)(If), (0, Ef.R)(If.decoderConfig);
        const nf = {
          ...If.decoderConfig
        };
        let df = !1;
        if ("aac" === ff.source._codec && !nf.description) {
          if (!tf) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const ff = DI(af.tempFromBytes(tf.data));
          if (!ff) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const If = bf.f[ff.samplingFrequencyIndex],
            ef = bf.d[ff.channelConfiguration];
          if (void 0 === If || void 0 === ef) throw new Error("Invalid ADTS frame header.");
          nf.description = (0, bf.i)({
            objectType: ff.objectType,
            outputSampleRate: If,
            outputNumberOfChannels: ef
          }), df = !0
        }
        if (!tf) {
          if ("ac3" === ff.source._codec || "eac3" === ff.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === ff.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const sf = {
          muxer: this,
          track: ff,
          type: "audio",
          info: {
            numberOfChannels: If.decoderConfig.numberOfChannels,
            sampleRate: If.decoderConfig.sampleRate,
            decoderConfig: nf,
            requiresPcmTransformation: !this.isFragmented && ef.j.includes(ff.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: df,
            primingPacket: tf
          },
          timescale: nf.sampleRate,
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
          avgBitrate: ff.source._nominalBitrate ?? ff.metadata.averageBitrate ?? 0,
          maxBitrate: ff.source._nominalBitrate ?? ff.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(sf), this.trackDatas.sort(((ff, tf) => ff.track.id - tf.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), sf
      }
      getSubtitleTrackData(ff, tf) {
        const If = this.trackDatas.find((tf => tf.track === ff));
        if (If) return If;
        (0, ef.N)(tf), (0, Ef.R)(tf), (0, Ef.R)(tf.config);
        const bf = {
          muxer: this,
          track: ff,
          type: "subtitle",
          info: {
            config: tf.config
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
          avgBitrate: ff.source._nominalBitrate ?? ff.metadata.averageBitrate ?? 0,
          maxBitrate: ff.source._nominalBitrate ?? ff.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(bf), this.trackDatas.sort(((ff, tf) => ff.track.id - tf.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), bf
      }
      async addEncodedVideoPacket(ff, tf, If) {
        const bf = await this.mutex.acquire();
        try {
          const bf = this.getVideoTrackData(ff, tf, If);
          let ef = tf.data;
          if (bf.info.requiresAnnexBTransformation) {
            const ff = [...(0, of._)(ef)].map((ff => ef.subarray(ff.offset, ff.offset + ff.length)));
            if (0 === ff.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            ef = (0, of.v)(ff, 4)
          }
          this.validateTimestamp(bf.track, tf.timestamp, "key" === tf.type);
          const Lf = this.createSampleForTrack(bf, ef, tf.timestamp, tf.duration, tf.type);
          await this.registerSample(bf, Lf)
        } finally {
          bf()
        }
      }
      async addEncodedAudioPacket(ff, tf, If) {
        const bf = await this.mutex.acquire();
        try {
          const bf = this.getAudioTrackData(ff, tf, If);
          let Lf = tf.data;
          if (bf.info.requiresAdtsStripping) {
            const ff = DI(af.tempFromBytes(Lf));
            if (!ff) throw new Error("Expected ADTS frame, didn't get one.");
            const tf = null === ff.crcCheck ? 7 : 9;
            Lf = Lf.subarray(tf)
          }
          this.validateTimestamp(bf.track, tf.timestamp, "key" === tf.type);
          let nf = tf.timestamp,
            Ef = tf.duration;
          if (bf.info.requiresPcmTransformation) {
            const ff = (0, ef.I)(bf.info.decoderConfig.codec).sampleSize * bf.info.numberOfChannels;
            if (Ef = Lf.byteLength / ff / bf.info.sampleRate, null !== bf.info.expectedNextPcmPacketTimestamp) {
              const ff = nf - bf.info.expectedNextPcmPacketTimestamp;
              if (ff < .01) nf = bf.info.expectedNextPcmPacketTimestamp;
              else {
                const tf = await this.padWithSilence(bf, bf.info.expectedNextPcmPacketTimestamp, ff);
                nf = bf.info.expectedNextPcmPacketTimestamp + tf
              }
            }
            bf.info.expectedNextPcmPacketTimestamp = nf + Ef
          }
          const df = this.createSampleForTrack(bf, Lf, nf, Ef, tf.type);
          await this.registerSample(bf, df)
        } finally {
          bf()
        }
      }
      async padWithSilence(ff, tf, If) {
        const bf = XI(If, ff.timescale);
        if (If = bf / ff.timescale, bf > 0) {
          const {
            sampleSize: Lf,
            silentValue: nf
          } = (0, ef.I)(ff.info.decoderConfig.codec), Ef = bf * ff.info.numberOfChannels, af = new Uint8Array(Lf * Ef).fill(nf), df = this.createSampleForTrack(ff, new Uint8Array(af.buffer), tf, If, "key");
          await this.registerSample(ff, df)
        }
        return If
      }
      async addSubtitleCue(ff, tf, If) {
        const bf = await this.mutex.acquire();
        try {
          const bf = this.getSubtitleTrackData(ff, If);
          this.validateTimestamp(bf.track, tf.timestamp, !0), "webvtt" === ff.source._codec && (bf.cueQueue.push(tf), await this.processWebVTTCues(bf, tf.timestamp))
        } finally {
          bf()
        }
      }
      async processWebVTTCues(ff, tf) {
        for (; ff.cueQueue.length > 0;) {
          ff.lastCueEndTimestamp ??= Math.min(0, ff.cueQueue[0].timestamp);
          const If = new Set([]);
          for (const df of ff.cueQueue)(0, Ef.R)(df.timestamp <= tf), (0, Ef.R)(ff.lastCueEndTimestamp <= df.timestamp + df.duration), If.add(Math.max(df.timestamp, ff.lastCueEndTimestamp)), If.add(df.timestamp + df.duration);
          const bf = [...If].sort(((ff, tf) => ff - tf)),
            ef = bf[0],
            Lf = bf[1] ?? ef;
          if (tf < Lf) break;
          if (ff.lastCueEndTimestamp < ef) {
            this.auxWriter.seek(0);
            const tf = it();
            this.auxBoxWriter.writeBox(tf);
            const If = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              bf = this.createSampleForTrack(ff, If, ff.lastCueEndTimestamp, ef - ff.lastCueEndTimestamp, "key");
            await this.registerSample(ff, bf), ff.lastCueEndTimestamp = ef
          }
          this.auxWriter.seek(0);
          for (let tf = 0; tf < ff.cueQueue.length; tf++) {
            const If = ff.cueQueue[tf];
            if (If.timestamp >= Lf) break;
            wf.g.lastIndex = 0;
            const bf = wf.g.test(If.text),
              nf = If.timestamp + If.duration;
            let Ef = ff.cueToSourceId.get(If);
            if (void 0 === Ef && Lf < nf && (Ef = ff.nextSourceId++, ff.cueToSourceId.set(If, Ef)), If.notes) {
              const ff = Wt(If.notes);
              this.auxBoxWriter.writeBox(ff)
            }
            const af = Mt(If.text, bf ? ef : null, If.identifier ?? null, If.settings ?? null, Ef ?? null);
            this.auxBoxWriter.writeBox(af), nf === Lf && ff.cueQueue.splice(tf--, 1)
          }
          const nf = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            af = this.createSampleForTrack(ff, nf, ef, Lf - ef, "key");
          await this.registerSample(ff, af), ff.lastCueEndTimestamp = Lf
        }
      }
      createSampleForTrack(ff, tf, If, bf, ef) {
        return {
          timestamp: If,
          decodeTimestamp: If,
          duration: bf,
          data: tf,
          size: tf.byteLength,
          type: ef,
          timescaleUnitsToNextSample: XI(bf, ff.timescale)
        }
      }
      processTimestamps(ff, tf) {
        if (0 === ff.timestampProcessingQueue.length) return;
        if ("audio" === ff.type && ff.info.requiresPcmTransformation) {
          (0, Ef.R)(!this.isFragmented), ff.startTimestampOffset ??= ff.timestampProcessingQueue[0].timestamp;
          let tf = 0;
          for (let If = 0; If < ff.timestampProcessingQueue.length; If++) {
            const bf = ff.timestampProcessingQueue[If];
            tf += XI(bf.duration, ff.timescale)
          }
          if (0 === ff.timeToSampleTable.length) ff.timeToSampleTable.push({
            sampleCount: tf,
            sampleDelta: 1
          });
          else {
            (0, Ef.hc)(ff.timeToSampleTable).sampleCount += tf
          }
          return void(ff.timestampProcessingQueue.length = 0)
        }
        const If = ff.timestampProcessingQueue.map((ff => ff.timestamp)).sort(((ff, tf) => ff - tf));
        this.isFragmented ? ff.startTimestampOffset ??= Math.min(If[0], 0) : ff.startTimestampOffset ??= If[0];
        for (let bf = 0; bf < ff.timestampProcessingQueue.length; bf++) {
          const tf = ff.timestampProcessingQueue[bf];
          tf.decodeTimestamp = If[bf];
          const ef = XI(tf.timestamp - tf.decodeTimestamp, ff.timescale),
            Lf = XI(tf.duration, ff.timescale);
          if (null !== ff.lastTimescaleUnits) {
            (0, Ef.R)(ff.lastSample);
            const If = XI(tf.decodeTimestamp, ff.timescale, !1),
              bf = Math.round(If - ff.lastTimescaleUnits);
            if ((0, Ef.R)(bf >= 0), ff.lastTimescaleUnits += bf, ff.lastSample.timescaleUnitsToNextSample = bf, !this.isFragmented) {
              let tf = (0, Ef.hc)(ff.timeToSampleTable);
              if ((0, Ef.R)(tf), 1 === tf.sampleCount) {
                tf.sampleDelta = bf;
                const If = ff.timeToSampleTable[ff.timeToSampleTable.length - 2];
                If && If.sampleDelta === bf && (If.sampleCount++, ff.timeToSampleTable.pop(), tf = If)
              } else tf.sampleDelta !== bf && (tf.sampleCount--, ff.timeToSampleTable.push(tf = {
                sampleCount: 1,
                sampleDelta: bf
              }));
              tf.sampleDelta === Lf ? tf.sampleCount++ : ff.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: Lf
              });
              const If = (0, Ef.hc)(ff.compositionTimeOffsetTable);
              (0, Ef.R)(If), If.sampleCompositionTimeOffset === ef ? If.sampleCount++ : ff.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: ef
              })
            }
          } else ff.lastTimescaleUnits = XI(tf.decodeTimestamp, ff.timescale, !1), this.isFragmented || (ff.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: Lf
          }), ff.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: ef
          }));
          ff.lastSample = tf
        }
        if (ff.timestampProcessingQueue.length = 0, (0, Ef.R)(ff.lastSample), (0, Ef.R)(null !== ff.lastTimescaleUnits), void 0 !== tf && 0 === ff.lastSample.timescaleUnitsToNextSample) {
          (0, Ef.R)("key" === tf.type);
          const If = XI(tf.timestamp, ff.timescale, !1),
            bf = Math.round(If - ff.lastTimescaleUnits);
          ff.lastSample.timescaleUnitsToNextSample = bf
        }
      }
      async registerSample(ff, tf) {
        "key" === tf.type && this.processTimestamps(ff, tf), ff.timestampProcessingQueue.push(tf), this.isFragmented ? (ff.sampleQueue.push(tf), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(ff, tf) : await this.addSampleToTrack(ff, tf)
      }
      async addSampleToTrack(ff, tf) {
        if (!this.isFragmented && (ff.samples.push(tf), "reserve" === this.fastStart)) {
          const tf = ff.track.metadata.maximumPacketCount;
          if ((0, Ef.R)(void 0 !== tf), ff.samples.length > tf) throw new Error(`Track #${ff.track.id} has already reached the maximum packet count (${tf}). Either add less packets or increase the maximum packet count.`)
        }
        let If = !1;
        if (ff.currentChunk) {
          ff.currentChunk.startTimestamp = Math.min(ff.currentChunk.startTimestamp, tf.timestamp);
          const bf = tf.timestamp - ff.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const ef = this.trackDatas.every((If => {
              if (ff === If) return "key" === tf.type;
              const bf = If.sampleQueue[0];
              return bf ? "key" === bf.type : If.closed
            }));
            bf >= this.minimumFragmentDuration && ef && tf.timestamp > this.maxWrittenTimestamp && (If = !0, await this.finalizeFragment())
          } else If = bf >= .5
        } else If = !0;
        If && (ff.currentChunk && await this.finalizeCurrentChunk(ff), ff.currentChunk = {
          startTimestamp: tf.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, Ef.R)(ff.currentChunk), ff.currentChunk.samples.push(tf), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, tf.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, tf.timestamp + tf.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, tf.timestamp))
      }
      async finalizeCurrentChunk(ff) {
        if ((0, Ef.R)(!this.isFragmented), (0, Ef.R)(this.writer), !ff.currentChunk) return;
        ff.finalizedChunks.push(ff.currentChunk), this.finalizedChunks.push(ff.currentChunk);
        let tf = ff.currentChunk.samples.length;
        if ("audio" === ff.type && ff.info.requiresPcmTransformation && (tf = ff.currentChunk.samples.reduce(((tf, If) => tf + XI(If.duration, ff.timescale)), 0)), 0 !== ff.compactlyCodedChunkTable.length && (0, Ef.hc)(ff.compactlyCodedChunkTable).samplesPerChunk === tf || ff.compactlyCodedChunkTable.push({
            firstChunk: ff.finalizedChunks.length,
            samplesPerChunk: tf
          }), "in-memory" !== this.fastStart) {
          ff.currentChunk.offset = this.writer.getPos();
          for (const tf of ff.currentChunk.samples)(0, Ef.R)(tf.data), this.writer.write(tf.data), tf.data = null;
          await this.writer.flush()
        } else ff.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, Ef.R)(this.isFragmented), ff || this.allTracksAreKnown()) ff: for (;;) {
          let tf = null,
            If = 1 / 0;
          for (const ef of this.trackDatas) {
            if (!ff && 0 === ef.sampleQueue.length && !ef.closed) break ff;
            ef.sampleQueue.length > 0 && ef.sampleQueue[0].timestamp < If && (tf = ef, If = ef.sampleQueue[0].timestamp)
          }
          if (!tf) break;
          const bf = tf.sampleQueue.shift();
          await this.addSampleToTrack(tf, bf)
        }
      }
      async finalizeFragment() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, Ef.R)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const ff = this.initBoxWriter ?? this.boxWriter;
          (0, Ef.R)(ff), this.formatOptions.onMoov && ff.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const tf = Zf(this);
          if (ff.writeBox(tf), this.formatOptions.onMoov) {
            const {
              data: tf,
              start: If
            } = ff.writer.stopTrackingWrites();
            this.formatOptions.onMoov(tf, If)
          }
          if (this.isCmaf) {
            (0, Ef.R)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new Jf(this.writer);
            const ff = this.boxWriter.measureBox(vf()),
              tf = this.boxWriter.measureBox(Nf(this, 0));
            this.segmentHeaderSize = ff + tf, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, Ef.R)(this.writer), (0, Ef.R)(this.boxWriter);
        const tf = this.trackDatas.filter((ff => ff.currentChunk));
        if (0 === tf.length) return void(ff && await this.writer.flush());
        const If = this.nextFragmentNumber++,
          bf = Pt(If, tf),
          ef = this.writer.getPos(),
          Lf = ef + this.boxWriter.measureBox(bf);
        let nf = Lf + 8,
          af = 1 / 0;
        for (let uf = 0; uf < tf.length; uf++) {
          const ff = tf[uf];
          (0, Ef.R)(ff.currentChunk), (0, Ef.R)(null !== ff.startTimestampOffset), ff.currentChunk.offset = nf, ff.currentChunk.moofOffset = ef, ff.currentChunk.trafIndex = uf, ff.currentChunk.startTimestamp -= ff.startTimestampOffset;
          for (const tf of ff.currentChunk.samples) nf += tf.size, tf.timestamp -= ff.startTimestampOffset, tf.decodeTimestamp -= ff.startTimestampOffset;
          af = Math.min(af, ff.currentChunk.startTimestamp)
        }
        const df = nf - Lf,
          sf = df >= 2 ** 32;
        if (sf)
          for (const Ef of tf) Ef.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const Df = Pt(If, tf);
        if (this.boxWriter.writeBox(Df), this.formatOptions.onMoof) {
          const {
            data: ff,
            start: tf
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(ff, tf, af)
        }(0, Ef.R)(this.writer.getPos() === Lf), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const zf = Gf(sf);
        zf.size = df, this.boxWriter.writeBox(zf), this.writer.seek(Lf + (sf ? 16 : 8));
        for (const Ef of tf)
          for (const ff of Ef.currentChunk.samples) this.writer.write(ff.data), ff.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: ff,
            start: tf
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(ff, tf)
        }
        for (const Ef of tf) Ef.finalizedChunks.push(Ef.currentChunk), this.finalizedChunks.push(Ef.currentChunk), Ef.currentChunk = null;
        ff && await this.writer.flush()
      }
      async registerSampleFastStartReserve(ff, tf) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(ff, tf)) : ff.sampleQueue.push(tf)
      }
      async createFastStartReserveMdat() {
        (0, Ef.R)(this.writer), (0, Ef.R)(this.boxWriter), this.ensureOneEnabledTrack();
        const ff = Zf(this),
          tf = this.boxWriter.measureBox(ff) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, Ef.R)(null !== this.ftypSize), this.writer.seek(this.ftypSize + tf), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = Gf(!0), this.boxWriter.writeBox(this.mdat);
        for (const If of this.trackDatas) {
          for (const ff of If.sampleQueue) await this.addSampleToTrack(If, ff);
          If.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, Ef.R)("reserve" === this.fastStart);
        let ff = 0;
        for (const tf of this.trackDatas) {
          const If = tf.track.metadata.maximumPacketCount;
          (0, Ef.R)(void 0 !== If), ff += 8 * Math.ceil(2 / 3 * If), ff += 4 * If, ff += 8 * Math.ceil(2 / 3 * If), ff += 12 * Math.ceil(2 / 3 * If), ff += 4 * If, ff += 8 * If
        }
        return ff
      }
      async onTrackClose(ff) {
        const tf = await this.mutex.acquire(),
          If = this.trackDatas.find((tf => tf.track === ff));
        If && (If.closed = !0, "subtitle" === If.type && "webvtt" === ff.source._codec && await this.processWebVTTCues(If, 1 / 0), this.processTimestamps(If)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), tf()
      }
      ensureOneEnabledTrack() {
        for (const ff of ["video", "audio", "subtitle"]) {
          const tf = this.trackDatas.filter((tf => tf.type === ff));
          if (0 === tf.length) continue;
          if (!tf.some((ff => !1 !== ff.track.metadata.disposition?.default))) {
            const ff = tf[0];
            ff.track.metadata.disposition = {
              ...ff.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, Ef.R)(this.isFragmented);
        const ff = await this.mutex.acquire();
        try {
          for (const ff of this.trackDatas) "subtitle" === ff.type && "webvtt" === ff.track.source._codec && await this.processWebVTTCues(ff, 1 / 0), this.processTimestamps(ff);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          ff()
        }
      }
      async finalize() {
        const ff = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const If of this.trackDatas) If.closed = !0, "subtitle" === If.type && "webvtt" === If.track.source._codec && await this.processWebVTTCues(If, 1 / 0), this.processTimestamps(If);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const If of this.trackDatas) {
            await this.finalizeCurrentChunk(If);
            const ff = oI(If);
            if (ff > 0) {
              let tf = 0;
              for (const ff of If.samples) tf += ff.size;
              If.avgBitrate = Math.round(8 * tf / ff)
            } else If.avgBitrate = 0;
            let tf = 0,
              bf = 0,
              ef = 0;
            for (let Lf = 0; Lf < If.samples.length; Lf++) {
              const ff = If.samples[Lf];
              for (bf += ff.size; ff.decodeTimestamp - If.samples[tf].decodeTimestamp >= 1;) bf -= If.samples[tf].size, tf++;
              ef = Math.max(ef, bf)
            }
            if (If.maxBitrate = 8 * ef, null !== If.startTimestampOffset)
              for (let Lf = 0; Lf < If.samples.length; Lf++) {
                const ff = If.samples[Lf];
                ff.timestamp -= If.startTimestampOffset, ff.decodeTimestamp -= If.startTimestampOffset
              }
          }
        if ((0, Ef.R)(this.writer), (0, Ef.R)(this.boxWriter), "in-memory" === this.fastStart) {
          let ff;
          this.mdat = Gf(!1);
          for (let If = 0; If < 2; If++) {
            const tf = Zf(this),
              If = this.boxWriter.measureBox(tf);
            ff = this.boxWriter.measureBox(this.mdat);
            let bf = this.writer.getPos() + If + ff;
            for (const ef of this.finalizedChunks) {
              ef.offset = bf;
              for (const {
                  data: tf
                }
                of ef.samples)(0, Ef.R)(tf), bf += tf.byteLength, ff += tf.byteLength
            }
            if (bf < 2 ** 32) break;
            ff >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const tf = Zf(this);
          if (this.boxWriter.writeBox(tf), this.formatOptions.onMoov) {
            const {
              data: ff,
              start: tf
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(ff, tf)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = ff, this.boxWriter.writeBox(this.mdat);
          for (const If of this.finalizedChunks)
            for (const ff of If.samples)(0, Ef.R)(ff.data), this.writer.write(ff.data), ff.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: ff,
              start: tf
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(ff, tf)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const ff = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(vf()), this.boxWriter.writeBox(Nf(this, ff))
          } else {
            const ff = this.writer.getPos(),
              If = (tf = this.trackDatas, mf("mfra", void 0, [...tf.map(Zt), xt()]));
            this.boxWriter.writeBox(If);
            const bf = this.writer.getPos() - ff;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(bf)
          }
        else {
          (0, Ef.R)(this.mdat);
          const ff = this.boxWriter.offsets.get(this.mdat);
          (0, Ef.R)(void 0 !== ff);
          const tf = this.writer.getPos() - ff;
          if (this.mdat.size = tf, this.mdat.largeSize = tf >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: ff,
              start: tf
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(ff, tf)
          }
          const If = Zf(this);
          if ("reserve" === this.fastStart) {
            (0, Ef.R)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(If);
            const ff = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: ff
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(If);
          if (this.formatOptions.onMoov) {
            const {
              data: ff,
              start: tf
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(ff, tf)
          }
        }
        var tf;
        ff()
      }
    }
    class wI {
      constructor(ff) {
        this.value = ff
      }
    }
    class UI {
      constructor(ff) {
        this.value = ff
      }
    }
    class JI {
      constructor(ff) {
        this.value = ff
      }
    }
    class rI {
      constructor(ff) {
        this.value = ff
      }
    }
    var TI;
    ! function(ff) {
      ff[ff.EBML = 440786851] = "EBML", ff[ff.EBMLVersion = 17030] = "EBMLVersion", ff[ff.EBMLReadVersion = 17143] = "EBMLReadVersion", ff[ff.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", ff[ff.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", ff[ff.DocType = 17026] = "DocType", ff[ff.DocTypeVersion = 17031] = "DocTypeVersion", ff[ff.DocTypeReadVersion = 17029] = "DocTypeReadVersion", ff[ff.Void = 236] = "Void", ff[ff.Segment = 408125543] = "Segment", ff[ff.SeekHead = 290298740] = "SeekHead", ff[ff.Seek = 19899] = "Seek", ff[ff.SeekID = 21419] = "SeekID", ff[ff.SeekPosition = 21420] = "SeekPosition", ff[ff.Duration = 17545] = "Duration", ff[ff.Info = 357149030] = "Info", ff[ff.TimestampScale = 2807729] = "TimestampScale", ff[ff.MuxingApp = 19840] = "MuxingApp", ff[ff.WritingApp = 22337] = "WritingApp", ff[ff.Tracks = 374648427] = "Tracks", ff[ff.TrackEntry = 174] = "TrackEntry", ff[ff.TrackNumber = 215] = "TrackNumber", ff[ff.TrackUID = 29637] = "TrackUID", ff[ff.TrackType = 131] = "TrackType", ff[ff.FlagEnabled = 185] = "FlagEnabled", ff[ff.FlagDefault = 136] = "FlagDefault", ff[ff.FlagForced = 21930] = "FlagForced", ff[ff.FlagOriginal = 21934] = "FlagOriginal", ff[ff.FlagHearingImpaired = 21931] = "FlagHearingImpaired", ff[ff.FlagVisualImpaired = 21932] = "FlagVisualImpaired", ff[ff.FlagCommentary = 21935] = "FlagCommentary", ff[ff.FlagLacing = 156] = "FlagLacing", ff[ff.Name = 21358] = "Name", ff[ff.Language = 2274716] = "Language", ff[ff.LanguageBCP47 = 2274717] = "LanguageBCP47", ff[ff.CodecID = 134] = "CodecID", ff[ff.CodecPrivate = 25506] = "CodecPrivate", ff[ff.CodecDelay = 22186] = "CodecDelay", ff[ff.SeekPreRoll = 22203] = "SeekPreRoll", ff[ff.DefaultDuration = 2352003] = "DefaultDuration", ff[ff.Video = 224] = "Video", ff[ff.PixelWidth = 176] = "PixelWidth", ff[ff.PixelHeight = 186] = "PixelHeight", ff[ff.DisplayWidth = 21680] = "DisplayWidth", ff[ff.DisplayHeight = 21690] = "DisplayHeight", ff[ff.DisplayUnit = 21682] = "DisplayUnit", ff[ff.AlphaMode = 21440] = "AlphaMode", ff[ff.Audio = 225] = "Audio", ff[ff.SamplingFrequency = 181] = "SamplingFrequency", ff[ff.Channels = 159] = "Channels", ff[ff.BitDepth = 25188] = "BitDepth", ff[ff.SimpleBlock = 163] = "SimpleBlock", ff[ff.BlockGroup = 160] = "BlockGroup", ff[ff.Block = 161] = "Block", ff[ff.BlockAdditions = 30113] = "BlockAdditions", ff[ff.BlockMore = 166] = "BlockMore", ff[ff.BlockAdditional = 165] = "BlockAdditional", ff[ff.BlockAddID = 238] = "BlockAddID", ff[ff.BlockDuration = 155] = "BlockDuration", ff[ff.ReferenceBlock = 251] = "ReferenceBlock", ff[ff.Cluster = 524531317] = "Cluster", ff[ff.Timestamp = 231] = "Timestamp", ff[ff.Cues = 475249515] = "Cues", ff[ff.CuePoint = 187] = "CuePoint", ff[ff.CueTime = 179] = "CueTime", ff[ff.CueTrackPositions = 183] = "CueTrackPositions", ff[ff.CueTrack = 247] = "CueTrack", ff[ff.CueClusterPosition = 241] = "CueClusterPosition", ff[ff.Colour = 21936] = "Colour", ff[ff.MatrixCoefficients = 21937] = "MatrixCoefficients", ff[ff.TransferCharacteristics = 21946] = "TransferCharacteristics", ff[ff.Primaries = 21947] = "Primaries", ff[ff.Range = 21945] = "Range", ff[ff.Projection = 30320] = "Projection", ff[ff.ProjectionType = 30321] = "ProjectionType", ff[ff.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", ff[ff.ProjectionPosePitch = 30324] = "ProjectionPosePitch", ff[ff.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", ff[ff.Attachments = 423732329] = "Attachments", ff[ff.AttachedFile = 24999] = "AttachedFile", ff[ff.FileDescription = 18046] = "FileDescription", ff[ff.FileName = 18030] = "FileName", ff[ff.FileMediaType = 18016] = "FileMediaType", ff[ff.FileData = 18012] = "FileData", ff[ff.FileUID = 18094] = "FileUID", ff[ff.Chapters = 272869232] = "Chapters", ff[ff.Tags = 307544935] = "Tags", ff[ff.Tag = 29555] = "Tag", ff[ff.Targets = 25536] = "Targets", ff[ff.TargetTypeValue = 26826] = "TargetTypeValue", ff[ff.TargetType = 25546] = "TargetType", ff[ff.TagTrackUID = 25541] = "TagTrackUID", ff[ff.TagEditionUID = 25545] = "TagEditionUID", ff[ff.TagChapterUID = 25540] = "TagChapterUID", ff[ff.TagAttachmentUID = 25542] = "TagAttachmentUID", ff[ff.SimpleTag = 26568] = "SimpleTag", ff[ff.TagName = 17827] = "TagName", ff[ff.TagLanguage = 17530] = "TagLanguage", ff[ff.TagString = 17543] = "TagString", ff[ff.TagBinary = 17541] = "TagBinary", ff[ff.ContentEncodings = 28032] = "ContentEncodings", ff[ff.ContentEncoding = 25152] = "ContentEncoding", ff[ff.ContentEncodingOrder = 20529] = "ContentEncodingOrder", ff[ff.ContentEncodingScope = 20530] = "ContentEncodingScope", ff[ff.ContentCompression = 20532] = "ContentCompression", ff[ff.ContentCompAlgo = 16980] = "ContentCompAlgo", ff[ff.ContentCompSettings = 16981] = "ContentCompSettings", ff[ff.ContentEncryption = 20533] = "ContentEncryption"
    }(TI || (TI = {}));
    TI.EBML, TI.Segment, TI.SeekHead, TI.Info, TI.Cluster, TI.Tracks, TI.Cues, TI.Attachments, TI.Chapters, TI.Tags;
    const OI = ff => ff < 256 ? 1 : ff < 65536 ? 2 : ff < 1 << 24 ? 3 : ff < 2 ** 32 ? 4 : ff < 2 ** 40 ? 5 : 6,
      kI = ff => ff < 256n ? 1 : ff < 65536n ? 2 : ff < 1n << 24n ? 3 : ff < 1n << 32n ? 4 : ff < 1n << 40n ? 5 : ff < 1n << 48n ? 6 : ff < 1n << 56n ? 7 : 8,
      KI = ff => ff >= -64 && ff < 64 ? 1 : ff >= -8192 && ff < 8192 ? 2 : ff >= -1048576 && ff < 1 << 20 ? 3 : ff >= -(1 << 27) && ff < 1 << 27 ? 4 : ff >= -(2 ** 34) && ff < 2 ** 34 ? 5 : 6;
    class lI {
      constructor(ff) {
        this.writer = ff, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(ff) {
        this.helperView.setUint8(0, ff), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(ff) {
        this.helperView.setFloat32(0, ff, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(ff) {
        this.helperView.setFloat64(0, ff, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OI(ff),
          If = 0;
        switch (tf) {
          case 6:
            this.helperView.setUint8(If++, ff / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(If++, ff / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(If++, ff >> 24);
          case 3:
            this.helperView.setUint8(If++, ff >> 16);
          case 2:
            this.helperView.setUint8(If++, ff >> 8);
          case 1:
            this.helperView.setUint8(If++, ff);
            break;
          default:
            throw new Error("Bad unsigned int size " + tf)
        }
        this.writer.write(this.helper.subarray(0, If))
      }
      writeUnsignedBigInt(ff) {
        let tf = 0;
        for (let If = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kI(ff)) - 1; If >= 0; If--) this.helperView.setUint8(tf++, Number(ff >> BigInt(8 * If) & 0xffn));
        this.writer.write(this.helper.subarray(0, tf))
      }
      writeSignedInt(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KI(ff);
        ff < 0 && (ff += 2 ** (8 * tf)), this.writeUnsignedInt(ff, tf)
      }
      writeVarInt(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (ff => {
            if (ff < 127) return 1;
            if (ff < 16383) return 2;
            if (ff < 2097151) return 3;
            if (ff < 268435455) return 4;
            if (ff < 2 ** 35 - 1) return 5;
            if (ff < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + ff)
          })(ff),
          If = 0;
        switch (tf) {
          case 1:
            this.helperView.setUint8(If++, 128 | ff);
            break;
          case 2:
            this.helperView.setUint8(If++, 64 | ff >> 8), this.helperView.setUint8(If++, ff);
            break;
          case 3:
            this.helperView.setUint8(If++, 32 | ff >> 16), this.helperView.setUint8(If++, ff >> 8), this.helperView.setUint8(If++, ff);
            break;
          case 4:
            this.helperView.setUint8(If++, 16 | ff >> 24), this.helperView.setUint8(If++, ff >> 16), this.helperView.setUint8(If++, ff >> 8), this.helperView.setUint8(If++, ff);
            break;
          case 5:
            this.helperView.setUint8(If++, 8 | ff / 2 ** 32 & 7), this.helperView.setUint8(If++, ff >> 24), this.helperView.setUint8(If++, ff >> 16), this.helperView.setUint8(If++, ff >> 8), this.helperView.setUint8(If++, ff);
            break;
          case 6:
            this.helperView.setUint8(If++, 4 | ff / 2 ** 40 & 3), this.helperView.setUint8(If++, ff / 2 ** 32 | 0), this.helperView.setUint8(If++, ff >> 24), this.helperView.setUint8(If++, ff >> 16), this.helperView.setUint8(If++, ff >> 8), this.helperView.setUint8(If++, ff);
            break;
          default:
            throw new Error("Bad EBML varint size " + tf)
        }
        this.writer.write(this.helper.subarray(0, If))
      }
      writeAsciiString(ff) {
        this.writer.write(new Uint8Array(ff.split("").map((ff => ff.charCodeAt(0)))))
      }
      writeEBML(ff) {
        if (null !== ff)
          if (ff instanceof Uint8Array) this.writer.write(ff);
          else if (Array.isArray(ff))
          for (const tf of ff) this.writeEBML(tf);
        else if (this.offsets.set(ff, this.writer.getPos()), this.writeUnsignedInt(ff.id), Array.isArray(ff.data)) {
          const tf = this.writer.getPos(),
            If = -1 === ff.size ? 1 : ff.size ?? 4; - 1 === ff.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + If);
          const bf = this.writer.getPos();
          if (this.dataOffsets.set(ff, bf), this.writeEBML(ff.data), -1 !== ff.size) {
            const ff = this.writer.getPos() - bf,
              ef = this.writer.getPos();
            this.writer.seek(tf), this.writeVarInt(ff, If), this.writer.seek(ef)
          }
        } else if ("number" === typeof ff.data) {
          const tf = ff.size ?? OI(ff.data);
          this.writeVarInt(tf), this.writeUnsignedInt(ff.data, tf)
        } else if ("bigint" === typeof ff.data) {
          const tf = ff.size ?? kI(ff.data);
          this.writeVarInt(tf), this.writeUnsignedBigInt(ff.data, tf)
        } else if ("string" === typeof ff.data) this.writeVarInt(ff.data.length), this.writeAsciiString(ff.data);
        else if (ff.data instanceof Uint8Array) this.writeVarInt(ff.data.byteLength, ff.size), this.writer.write(ff.data);
        else if (ff.data instanceof wI) this.writeVarInt(4), this.writeFloat32(ff.data.value);
        else if (ff.data instanceof UI) this.writeVarInt(8), this.writeFloat64(ff.data.value);
        else if (ff.data instanceof JI) {
          const tf = ff.size ?? KI(ff.data.value);
          this.writeVarInt(tf), this.writeSignedInt(ff.data.value, tf)
        } else if (ff.data instanceof rI) {
          const tf = Ef.jd.encode(ff.data.value);
          this.writeVarInt(tf.length), this.writer.write(tf)
        } else(0, Ef.P)(ff.data)
      }
    }
    const BI = {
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
    const QI = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class YI extends Xf {
      constructor(ff, tf) {
        super(ff), this.trackDatas = [], this.allTracksKnown = (0, Ef.Cc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = tf
      }
      async start() {
        const ff = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new lI(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const tf of this.output.tracks) tf.isVideoTrack() && tf.metadata.decoderConfig ? this.getVideoTrackData(tf, tf.metadata.primingPacket ?? null, {
          decoderConfig: tf.metadata.decoderConfig
        }) : tf.isAudioTrack() && tf.metadata.decoderConfig && this.getAudioTrackData(tf, tf.metadata.primingPacket ?? null, {
          decoderConfig: tf.metadata.decoderConfig
        });
        ff()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const ff = {
          id: TI.EBML,
          data: [{
            id: TI.EBMLVersion,
            data: 1
          }, {
            id: TI.EBMLReadVersion,
            data: 1
          }, {
            id: TI.EBMLMaxIDLength,
            data: 4
          }, {
            id: TI.EBMLMaxSizeLength,
            data: 8
          }, {
            id: TI.DocType,
            data: this.format instanceof GI ? "webm" : "matroska"
          }, {
            id: TI.DocTypeVersion,
            data: 4
          }, {
            id: TI.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(ff), this.format._options.onEbmlHeader) {
          const {
            data: ff,
            start: tf
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(ff, tf)
        }
      }
      maybeCreateSeekHead(ff) {
        if (this.format._options.appendOnly) return;
        const tf = new Uint8Array([28, 83, 187, 107]),
          If = new Uint8Array([21, 73, 169, 102]),
          bf = new Uint8Array([22, 84, 174, 107]),
          ef = new Uint8Array([25, 65, 164, 105]),
          Lf = new Uint8Array([18, 84, 195, 103]),
          nf = {
            id: TI.SeekHead,
            data: [{
              id: TI.Seek,
              data: [{
                id: TI.SeekID,
                data: If
              }, {
                id: TI.SeekPosition,
                size: 5,
                data: ff ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: TI.Seek,
              data: [{
                id: TI.SeekID,
                data: bf
              }, {
                id: TI.SeekPosition,
                size: 5,
                data: ff ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: TI.Seek,
              data: [{
                id: TI.SeekID,
                data: ef
              }, {
                id: TI.SeekPosition,
                size: 5,
                data: ff ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: TI.Seek,
              data: [{
                id: TI.SeekID,
                data: Lf
              }, {
                id: TI.SeekPosition,
                size: 5,
                data: ff ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: TI.Seek,
              data: [{
                id: TI.SeekID,
                data: tf
              }, {
                id: TI.SeekPosition,
                size: 5,
                data: ff ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = nf
      }
      createSegmentInfo() {
        const ff = {
          id: TI.Duration,
          data: new UI(0)
        };
        this.segmentDuration = ff;
        const tf = {
          id: TI.Info,
          data: [{
            id: TI.TimestampScale,
            data: 1e6
          }, {
            id: TI.MuxingApp,
            data: Uf.d
          }, {
            id: TI.WritingApp,
            data: Uf.d
          }, this.format._options.appendOnly ? null : ff]
        };
        this.segmentInfo = tf
      }
      createTracks() {
        const ff = {
          id: TI.Tracks,
          data: []
        };
        this.tracksElement = ff;
        for (const tf of this.trackDatas) {
          let If = BI[tf.track.source._codec];
          (0, Ef.R)(If), "audio" === tf.type && "dts" === tf.track.source._codec && ("dtse" === tf.info.decoderConfig.codec ? If = "A_DTS/EXPRESS" : "dtsl" === tf.info.decoderConfig.codec && (If = "A_DTS/LOSSLESS"));
          let bf = 0;
          if ("audio" === tf.type && "opus" === tf.track.source._codec) {
            bf = 8e7;
            const ff = tf.info.decoderConfig.description;
            if (ff) {
              const tf = (0, Ef.td)(ff),
                If = (0, of.rb)(tf);
              bf = Math.round(If.preSkip / ef.f * 1e9)
            }
          }
          ff.data.push({
            id: TI.TrackEntry,
            data: [{
              id: TI.TrackNumber,
              data: tf.track.id
            }, {
              id: TI.TrackUID,
              data: tf.track.id
            }, {
              id: TI.TrackType,
              data: QI[tf.type]
            }, !1 === tf.track.metadata.disposition?.default ? {
              id: TI.FlagDefault,
              data: 0
            } : null, tf.track.metadata.disposition?.forced ? {
              id: TI.FlagForced,
              data: 1
            } : null, tf.track.metadata.disposition?.hearingImpaired ? {
              id: TI.FlagHearingImpaired,
              data: 1
            } : null, tf.track.metadata.disposition?.visuallyImpaired ? {
              id: TI.FlagVisualImpaired,
              data: 1
            } : null, tf.track.metadata.disposition?.original ? {
              id: TI.FlagOriginal,
              data: 1
            } : null, tf.track.metadata.disposition?.commentary ? {
              id: TI.FlagCommentary,
              data: 1
            } : null, {
              id: TI.FlagLacing,
              data: 0
            }, {
              id: TI.Language,
              data: tf.track.metadata.languageCode ?? Ef.G
            }, {
              id: TI.CodecID,
              data: If
            }, tf.codecPrivate ? {
              id: TI.CodecPrivate,
              data: (0, Ef.td)(tf.codecPrivate)
            } : null, bf > 0 ? {
              id: TI.SeekPreRoll,
              data: bf
            } : null, void 0 !== tf.track.metadata.name ? {
              id: TI.Name,
              data: new rI(tf.track.metadata.name)
            } : null, "video" === tf.type ? this.videoSpecificTrackInfo(tf) : null, "audio" === tf.type ? this.audioSpecificTrackInfo(tf) : null, "subtitle" === tf.type ? this.subtitleSpecificTrackInfo(tf) : null]
          })
        }
      }
      videoSpecificTrackInfo(ff) {
        const {
          frameRate: tf,
          transformationMatrix: If
        } = ff.track.metadata, bf = [tf ? {
          id: TI.DefaultDuration,
          data: 1e9 / tf
        } : null];
        let ef, Lf, nf;
        if (If) {
          ef = (0, Ef.rb)(If);
          const ff = (0, Ef.tc)((0, Ef.Pc)(-ef), If);
          Lf = Math.sign(ff[0]), nf = Math.sign(ff[4]), -1 === nf && (nf = 1, Lf = -Lf, ef = (0, Ef.vc)(ef + 180))
        } else ef = ff.track.metadata.rotation ?? 0, Lf = ff.track.metadata.flip ? -1 : 1, nf = 1;
        const af = ef ? (0, Ef.vc)(-1 === Lf ? ef : -ef) : 0,
          df = Math.round(Math.acos(Lf) * Ef.s),
          sf = Math.round(Math.acos(nf) * Ef.s),
          Df = !!ff.info.aspectRatio && ff.info.aspectRatio.num * ff.info.height !== ff.info.aspectRatio.den * ff.info.width,
          zf = ff.info.decoderConfig.colorSpace,
          uf = {
            id: TI.Video,
            data: [{
              id: TI.PixelWidth,
              data: ff.info.width
            }, {
              id: TI.PixelHeight,
              data: ff.info.height
            }, Df ? {
              id: TI.DisplayWidth,
              data: ff.info.aspectRatio.num
            } : null, Df ? {
              id: TI.DisplayHeight,
              data: ff.info.aspectRatio.den
            } : null, Df ? {
              id: TI.DisplayUnit,
              data: 3
            } : null, ff.info.alphaMode ? {
              id: TI.AlphaMode,
              data: 1
            } : null, (0, Ef.gb)(zf) ? null : {
              id: TI.Colour,
              data: [{
                id: TI.MatrixCoefficients,
                data: null != zf?.matrix ? Ef.o[zf.matrix] : 2
              }, {
                id: TI.TransferCharacteristics,
                data: null != zf?.transfer ? Ef.y[zf.transfer] : 2
              }, {
                id: TI.Primaries,
                data: null != zf?.primaries ? Ef.e[zf.primaries] : 2
              }, {
                id: TI.Range,
                data: null != zf?.fullRange ? zf.fullRange ? 2 : 1 : 0
              }]
            }, af || df || sf ? {
              id: TI.Projection,
              data: [{
                id: TI.ProjectionType,
                data: 0
              }, df ? {
                id: TI.ProjectionPoseYaw,
                data: new wI(df)
              } : null, sf ? {
                id: TI.ProjectionPosePitch,
                data: new wI(sf)
              } : null, af ? {
                id: TI.ProjectionPoseRoll,
                data: new wI((af + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return bf.push(uf), bf
      }
      audioSpecificTrackInfo(ff) {
        const tf = ef.j.includes(ff.track.source._codec) ? (0, ef.I)(ff.track.source._codec) : null;
        return [{
          id: TI.Audio,
          data: [{
            id: TI.SamplingFrequency,
            data: new wI(ff.info.sampleRate)
          }, {
            id: TI.Channels,
            data: ff.info.numberOfChannels
          }, tf ? {
            id: TI.BitDepth,
            data: 8 * tf.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(ff) {
        return []
      }
      maybeCreateTags() {
        const ff = [],
          tf = (tf, If) => {
            ff.push({
              id: TI.SimpleTag,
              data: [{
                id: TI.TagName,
                data: new rI(tf)
              }, "string" === typeof If ? {
                id: TI.TagString,
                data: new rI(If)
              } : {
                id: TI.TagBinary,
                data: If
              }]
            })
          },
          If = this.output._metadataTags,
          bf = new Set;
        for (const {
            key: ef,
            value: Lf
          }
          of(0, Ef.ec)(If)) switch (ef) {
          case "title":
            tf("TITLE", Lf), bf.add("TITLE");
            break;
          case "description":
            tf("DESCRIPTION", Lf), bf.add("DESCRIPTION");
            break;
          case "artist":
            tf("ARTIST", Lf), bf.add("ARTIST");
            break;
          case "album":
            tf("ALBUM", Lf), bf.add("ALBUM");
            break;
          case "albumArtist":
            tf("ALBUM_ARTIST", Lf), bf.add("ALBUM_ARTIST");
            break;
          case "genre":
            tf("GENRE", Lf), bf.add("GENRE");
            break;
          case "beatsPerMinute":
            tf("BPM", Lf.toString()), bf.add("BPM");
            break;
          case "comment":
            tf("COMMENT", Lf), bf.add("COMMENT");
            break;
          case "lyrics":
            tf("LYRICS", Lf), bf.add("LYRICS");
            break;
          case "date":
            tf("DATE", Lf.toISOString().slice(0, 10)), bf.add("DATE");
            break;
          case "trackNumber":
            tf("PART_NUMBER", void 0 !== If.tracksTotal ? `${Lf}/${If.tracksTotal}` : Lf.toString()), bf.add("PART_NUMBER");
            break;
          case "discNumber":
            tf("DISC", void 0 !== If.discsTotal ? `${Lf}/${If.discsTotal}` : Lf.toString()), bf.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, Ef.P)(ef)
        }
        if (If.raw)
          for (const ef in If.raw) {
            const ff = If.raw[ef];
            null == ff || bf.has(ef) || ("string" === typeof ff || ff instanceof Uint8Array) && tf(ef, ff)
          }
        0 !== ff.length && (this.tagsElement = {
          id: TI.Tags,
          data: [{
            id: TI.Tag,
            data: [{
              id: TI.Targets,
              data: [{
                id: TI.TargetTypeValue,
                data: 50
              }, {
                id: TI.TargetType,
                data: "MOVIE"
              }]
            }, ...ff]
          }]
        })
      }
      maybeCreateAttachments() {
        const ff = this.output._metadataTags,
          tf = [],
          If = new Set,
          bf = ff.images ?? [];
        for (const ef of bf) {
          let ff, bf = ef.name;
          if (void 0 === bf) {
            bf = ("coverFront" === ef.kind ? "cover" : "coverBack" === ef.kind ? "back" : "image") + ((0, Ef.Bb)(ef.mimeType) ?? "")
          }
          for (;;) {
            ff = 0n;
            for (let tf = 0; tf < 8; tf++) ff <<= 8n, ff |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== ff && !If.has(ff)) break
          }
          If.add(ff), tf.push({
            id: TI.AttachedFile,
            data: [void 0 !== ef.description ? {
              id: TI.FileDescription,
              data: new rI(ef.description)
            } : null, {
              id: TI.FileName,
              data: new rI(bf)
            }, {
              id: TI.FileMediaType,
              data: ef.mimeType
            }, {
              id: TI.FileData,
              data: ef.data
            }, {
              id: TI.FileUID,
              data: ff
            }]
          })
        }
        for (const [ef, Lf] of Object.entries(ff.raw ?? {})) {
          if (!(Lf instanceof uf.e)) continue;
          /^\d+$/.test(ef) && (bf.find((ff => ff.mimeType === Lf.mimeType && (0, Ef.xd)(ff.data, Lf.data))) || tf.push({
            id: TI.AttachedFile,
            data: [void 0 !== Lf.description ? {
              id: TI.FileDescription,
              data: new rI(Lf.description)
            } : null, {
              id: TI.FileName,
              data: new rI(Lf.name ?? "")
            }, {
              id: TI.FileMediaType,
              data: Lf.mimeType ?? ""
            }, {
              id: TI.FileData,
              data: Lf.data
            }, {
              id: TI.FileUID,
              data: BigInt(ef)
            }]
          }))
        }
        0 !== tf.length && (this.attachmentsElement = {
          id: TI.Attachments,
          data: tf
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const ff = {
          id: TI.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = ff, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(ff), this.format._options.onSegmentHeader) {
          const {
            data: ff,
            start: tf
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(ff, tf)
        }
      }
      createCues() {
        this.cues = {
          id: TI.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, Ef.R)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const ff of this.output.tracks)
          if (!ff.source._closed && !this.trackDatas.some((tf => tf.track === ff))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const ff = this.trackDatas.map((ff => {
          if ("video" === ff.type) return ff.info.decoderConfig.codec;
          if ("audio" === ff.type) return ff.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [ff.track.source._codec]
        }));
        return (ff => {
          let tf = (ff.hasVideo ? "video/" : ff.hasAudio ? "audio/" : "application/") + (ff.isWebM ? "webm" : "x-matroska");
          ff.codecStrings.length > 0 && (tf += `; codecs="${[...new Set(ff.codecStrings.filter(Boolean))].join(", ")}"`);
          return tf
        })({
          isWebM: this.format instanceof GI,
          hasVideo: this.trackDatas.some((ff => "video" === ff.type)),
          hasAudio: this.trackDatas.some((ff => "audio" === ff.type)),
          codecStrings: ff
        })
      }
      getVideoTrackData(ff, tf, If) {
        const bf = this.trackDatas.find((tf => tf.track === ff));
        if (bf) return bf;
        (0, ef.Q)(If, ff.source._codec), (0, Ef.R)(If), (0, Ef.R)(If.decoderConfig), (0, Ef.R)(void 0 !== If.decoderConfig.codedWidth), (0, Ef.R)(void 0 !== If.decoderConfig.codedHeight);
        const Lf = If.decoderConfig.displayAspectWidth,
          nf = If.decoderConfig.displayAspectHeight,
          af = void 0 === Lf || void 0 === nf ? null : (0, Ef.gd)({
            num: Lf,
            den: nf
          }),
          df = {
            track: ff,
            type: "video",
            info: {
              width: If.decoderConfig.codedWidth,
              height: If.decoderConfig.codedHeight,
              aspectRatio: af,
              decoderConfig: If.decoderConfig,
              alphaMode: ff.metadata.canBeTransparent || (tf ? !!tf.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: If.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === ff.source._codec ? df.codecPrivate = new Uint8Array((0, ef.w)(df.info.decoderConfig.codec)) : "av1" === ff.source._codec ? df.codecPrivate = new Uint8Array((0, ef.u)(df.info.decoderConfig.codec)) : "prores" === ff.source._codec && (df.codecPrivate = Ef.jd.encode(If.decoderConfig.codec)), this.trackDatas.push(df), this.trackDatas.sort(((ff, tf) => ff.track.id - tf.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), df
      }
      getAudioTrackData(ff, tf, If) {
        const Lf = this.trackDatas.find((tf => tf.track === ff));
        if (Lf) return Lf;
        (0, ef.L)(If, ff.source._codec), (0, Ef.R)(If), (0, Ef.R)(If.decoderConfig);
        const nf = {
          ...If.decoderConfig
        };
        let df = !1;
        if ("aac" === ff.source._codec && !nf.description) {
          if (!tf) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const ff = DI(af.tempFromBytes(tf.data));
          if (!ff) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const If = bf.f[ff.samplingFrequencyIndex],
            ef = bf.d[ff.channelConfiguration];
          if (void 0 === If || void 0 === ef) throw new Error("Invalid ADTS frame header.");
          nf.description = (0, bf.i)({
            objectType: ff.objectType,
            outputSampleRate: If,
            outputNumberOfChannels: ef
          }), df = !0
        }
        const sf = {
          track: ff,
          type: "audio",
          info: {
            numberOfChannels: If.decoderConfig.numberOfChannels,
            sampleRate: If.decoderConfig.sampleRate,
            decoderConfig: nf,
            requiresAdtsStripping: df
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: nf.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(sf), this.trackDatas.sort(((ff, tf) => ff.track.id - tf.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), sf
      }
      getSubtitleTrackData(ff, tf) {
        const If = this.trackDatas.find((tf => tf.track === ff));
        if (If) return If;
        (0, ef.N)(tf), (0, Ef.R)(tf), (0, Ef.R)(tf.config);
        const bf = {
          track: ff,
          type: "subtitle",
          info: {
            config: tf.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: Ef.jd.encode(tf.config.description),
          closed: !1
        };
        return this.trackDatas.push(bf), this.trackDatas.sort(((ff, tf) => ff.track.id - tf.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), bf
      }
      async addEncodedVideoPacket(ff, tf, If) {
        const bf = await this.mutex.acquire();
        try {
          const bf = this.getVideoTrackData(ff, tf, If);
          bf.info.alphaMode ??= !!tf.sideData.alpha;
          let ef = tf.data;
          if ("prores" === ff.source._codec) {
            if (ef.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            ef = ef.subarray(8)
          }
          const Lf = "key" === tf.type;
          this.validateTimestamp(bf.track, tf.timestamp, Lf);
          let nf = tf.timestamp,
            af = tf.duration;
          void 0 !== ff.metadata.frameRate && (nf = (0, Ef.Rc)(nf, ff.metadata.frameRate), af = (0, Ef.Rc)(af, ff.metadata.frameRate));
          const df = bf.info.alphaMode ? tf.sideData.alpha ?? null : null,
            sf = this.createInternalChunk(ef, nf, af, tf.type, df);
          "vp9" === ff.source._codec && this.fixVP9ColorSpace(bf, sf), bf.chunkQueue.push(sf), await this.interleaveChunks()
        } finally {
          bf()
        }
      }
      async addEncodedAudioPacket(ff, tf, If) {
        const bf = await this.mutex.acquire();
        try {
          const bf = this.getAudioTrackData(ff, tf, If);
          let ef = tf.data;
          if (bf.info.requiresAdtsStripping) {
            const ff = DI(af.tempFromBytes(ef));
            if (!ff) throw new Error("Expected ADTS frame, didn't get one.");
            const tf = null === ff.crcCheck ? 7 : 9;
            ef = ef.subarray(tf)
          }
          const Lf = "key" === tf.type;
          this.validateTimestamp(bf.track, tf.timestamp, Lf);
          const nf = this.createInternalChunk(ef, tf.timestamp, tf.duration, tf.type);
          bf.chunkQueue.push(nf), await this.interleaveChunks()
        } finally {
          bf()
        }
      }
      async addSubtitleCue(ff, tf, If) {
        const bf = await this.mutex.acquire();
        try {
          const bf = this.getSubtitleTrackData(ff, If);
          this.validateTimestamp(bf.track, tf.timestamp, !0);
          let ef = tf.text;
          const Lf = Math.round(1e3 * tf.timestamp);
          wf.g.lastIndex = 0, ef = ef.replace(wf.g, (ff => {
            const tf = (0, wf.h)(ff.slice(1, -1)) - Lf;
            return `<${(0,wf.d)(tf)}>`
          }));
          const nf = Ef.jd.encode(ef),
            af = `${tf.settings??""}\n${tf.identifier??""}\n${tf.notes??""}`,
            df = this.createInternalChunk(nf, tf.timestamp, tf.duration, "key", af.trim() ? Ef.jd.encode(af) : null);
          bf.chunkQueue.push(df), await this.interleaveChunks()
        } finally {
          bf()
        }
      }
      async interleaveChunks() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (ff || this.allTracksAreKnown()) {
          ff: for (;;) {
            let tf = null,
              If = 1 / 0;
            for (const ef of this.trackDatas) {
              if (!ff && 0 === ef.chunkQueue.length && !ef.closed) break ff;
              ef.chunkQueue.length > 0 && ef.chunkQueue[0].timestamp < If && (tf = ef, If = ef.chunkQueue[0].timestamp)
            }
            if (!tf) break;
            const bf = tf.chunkQueue.shift();
            this.writeBlock(tf, bf)
          }
          ff || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(ff, tf) {
        if ("key" !== tf.type) return;
        if (!ff.info.decoderConfig.colorSpace || !ff.info.decoderConfig.colorSpace.matrix) return;
        const If = new Cf.e(tf.data);
        If.skipBits(2);
        const bf = If.readBits(1),
          ef = (If.readBits(1) << 1) + bf;
        3 === ef && If.skipBits(1);
        if (If.readBits(1)) return;
        if (0 !== If.readBits(1)) return;
        If.skipBits(2);
        if (4817730 !== If.readBits(24)) return;
        ef >= 2 && If.skipBits(1);
        const Lf = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [ff.info.decoderConfig.colorSpace.matrix];
        (0, Ef.Cd)(tf.data, If.pos, If.pos + 3, Lf)
      }
      createInternalChunk(ff, tf, If, bf) {
        return {
          data: ff,
          type: bf,
          timestamp: tf,
          duration: If,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(ff, tf) {
        this.segment || this.createSegment();
        const If = Math.round(1e3 * tf.timestamp),
          bf = this.trackDatas.every((If => {
            if (ff === If) return "key" === tf.type;
            const bf = If.chunkQueue[0];
            return bf ? "key" === bf.type : If.closed
          }));
        let ef = !1;
        if (this.currentCluster) {
          (0, Ef.R)(null !== this.currentClusterStartMsTimestamp), (0, Ef.R)(null !== this.currentClusterMaxMsTimestamp);
          const ff = If - this.currentClusterStartMsTimestamp;
          ef = bf && If > this.currentClusterMaxMsTimestamp && ff >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || ff > 32767
        } else ef = !0;
        ef && this.createNewCluster(If);
        const Lf = If - this.currentClusterStartMsTimestamp;
        if (Lf < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const ff = this.format instanceof GI ? "WebM" : "Matroska";
            nf.c._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${ff}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const af = new Uint8Array(4),
          df = new DataView(af.buffer);
        df.setUint8(0, 128 | ff.track.id), df.setInt16(1, Lf, !1);
        const sf = Math.round(1e3 * tf.duration);
        if (!!tf.additions || "subtitle" === ff.type) {
          const bf = {
            id: TI.BlockGroup,
            data: [{
              id: TI.Block,
              data: [af, tf.data]
            }, "delta" === tf.type ? {
              id: TI.ReferenceBlock,
              data: new JI(ff.lastWrittenMsTimestamp - If)
            } : null, tf.additions ? {
              id: TI.BlockAdditions,
              data: [{
                id: TI.BlockMore,
                data: [{
                  id: TI.BlockAddID,
                  data: 1
                }, {
                  id: TI.BlockAdditional,
                  data: tf.additions
                }]
              }]
            } : null, sf > 0 ? {
              id: TI.BlockDuration,
              data: sf
            } : null]
          };
          this.ebmlWriter.writeEBML(bf)
        } else {
          df.setUint8(3, Number("key" === tf.type) << 7);
          const ff = {
            id: TI.SimpleBlock,
            data: [af, tf.data]
          };
          this.ebmlWriter.writeEBML(ff)
        }
        this.startTimestamp = Math.min(this.startTimestamp, If), this.endTimestamp = Math.max(this.endTimestamp, If + sf), ff.lastWrittenMsTimestamp = If, this.trackDatasInCurrentCluster.has(ff) || this.trackDatasInCurrentCluster.set(ff, {
          firstMsTimestamp: If
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, If)
      }
      createNewCluster(ff) {
        ff = Math.max(0, ff), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: TI.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: TI.Timestamp,
            data: ff
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = ff, this.currentClusterMaxMsTimestamp = ff, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, Ef.R)(this.currentCluster), !this.format._options.appendOnly) {
          const ff = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            tf = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(ff, 5), this.writer.seek(tf)
        }
        if (this.format._options.onCluster) {
          (0, Ef.R)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: ff,
            start: tf
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(ff, tf, this.currentClusterStartMsTimestamp / 1e3)
        }
        const ff = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          tf = new Map;
        for (const [bf, {
            firstMsTimestamp: ef
          }] of this.trackDatasInCurrentCluster) tf.has(ef) || tf.set(ef, []), tf.get(ef).push(bf);
        const If = [...tf.entries()].sort(((ff, tf) => ff[0] - tf[0]));
        for (const [bf, ef] of If)(0, Ef.R)(this.cues), this.cues.data.push({
          id: TI.CuePoint,
          data: [{
            id: TI.CueTime,
            data: Math.max(0, bf)
          }, ...ef.map((tf => ({
            id: TI.CueTrackPositions,
            data: [{
              id: TI.CueTrack,
              data: tf.track.id
            }, {
              id: TI.CueClusterPosition,
              data: ff
            }]
          })))]
        })
      }
      async onTrackClose(ff) {
        const tf = await this.mutex.acquire(),
          If = this.trackDatas.find((tf => tf.track === ff));
        If && (If.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), tf()
      }
      async finalize() {
        const ff = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const tf of this.trackDatas) tf.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, Ef.R)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const ff = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(ff, 6);
          const tf = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new UI(tf), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, Ef.R)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        ff()
      }
    }
    const AI = new Uint32Array(256);
    for (let ZI = 0; ZI < 256; ZI++) {
      let ff = ZI << 24;
      for (let tf = 0; tf < 8; tf++) ff = 2147483648 & ff ? ff << 1 ^ 79764919 : ff << 1;
      AI[ZI] = ff >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const SI = new Uint32Array(256);
    for (let ZI = 0; ZI < 256; ZI++) {
      let ff = ZI << 24;
      for (let tf = 0; tf < 8; tf++) ff = 2147483648 & ff ? ff << 1 ^ 79764919 : ff << 1;
      SI[ZI] = ff >>> 0 & 4294967295
    }
    const VI = ff => {
        let tf = 4294967295;
        for (let If = 0; If < ff.length; If++) {
          const bf = ff[If];
          tf = (tf << 8 ^ SI[tf >>> 24 ^ bf]) >>> 0
        }
        return tf
      },
      jI = new Uint8Array(16);
    {
      const ff = (0, Ef.qd)(jI);
      jI[0] = 0, ff.setUint16(1, 45069, !1), ff.setUint16(3, 1, !1), jI[5] = 193, jI[6] = 0, jI[7] = 0, ff.setUint16(8, 1, !1), ff.setUint16(10, 61440, !1), ff.setUint32(12, VI(jI.subarray(0, 12)), !1)
    }
    var RI;
    If(41029);
    ! function(ff) {
      ff[ff.PCM = 1] = "PCM", ff[ff.IEEE_FLOAT = 3] = "IEEE_FLOAT", ff[ff.ALAW = 6] = "ALAW", ff[ff.MULAW = 7] = "MULAW", ff[ff.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(RI || (RI = {}));
    If(41038), If(41050), If(40962);
    class PI {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((ff => ef.n.includes(ff)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((ff => ef.c.includes(ff)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((ff => ef.m.includes(ff)))
      }
      _codecUnsupportedHint(ff) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class yI extends PI {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!ff || "object" !== typeof ff) throw new TypeError("options must be an object.");
        if (void 0 !== ff.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(ff.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== ff.minimumFragmentDuration && (!(0, Ef.Rb)(ff.minimumFragmentDuration) || ff.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== ff.onFtyp && "function" !== typeof ff.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== ff.onMoov && "function" !== typeof ff.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== ff.onMdat && "function" !== typeof ff.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== ff.onMoof && "function" !== typeof ff.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== ff.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(ff.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = ff
      }
      getSupportedTrackCounts() {
        const ff = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: ff
          },
          audio: {
            min: 0,
            max: ff
          },
          subtitle: {
            min: 0,
            max: ff
          },
          total: {
            min: 0,
            max: ff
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
      _createMuxer(ff) {
        return new CI(ff, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class mI extends yI {
      constructor(ff) {
        super(ff)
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
        return [...ef.n, ...ef.e, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...ef.m]
      }
      _codecUnsupportedHint(ff) {
        return (new vI).getSupportedCodecs().includes(ff) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class hI extends yI {
      constructor(ff) {
        super(ff)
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
        return [...ef.n, ...ef.e, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...ef.m]
      }
    }
    class vI extends yI {
      constructor(ff) {
        super(ff)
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
        return [...ef.n, ...ef.c]
      }
      _codecUnsupportedHint(ff) {
        return (new mI).getSupportedCodecs().includes(ff) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class NI extends PI {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!ff || "object" !== typeof ff) throw new TypeError("options must be an object.");
        if (void 0 !== ff.appendOnly && "boolean" !== typeof ff.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== ff.minimumClusterDuration && (!(0, Ef.Rb)(ff.minimumClusterDuration) || ff.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== ff.onEbmlHeader && "function" !== typeof ff.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== ff.onSegmentHeader && "function" !== typeof ff.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== ff.onCluster && "function" !== typeof ff.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = ff
      }
      _createMuxer(ff) {
        return new YI(ff, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const ff = 127;
        return {
          video: {
            min: 0,
            max: ff
          },
          audio: {
            min: 0,
            max: ff
          },
          subtitle: {
            min: 0,
            max: ff
          },
          total: {
            min: 0,
            max: ff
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
        return [...ef.n, ...ef.e, ...ef.j.filter((ff => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(ff))), ...ef.m]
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
    class GI extends NI {
      constructor(ff) {
        super(ff)
      }
      getSupportedCodecs() {
        return [...ef.n.filter((ff => ["vp8", "vp9", "av1"].includes(ff))), ...ef.c.filter((ff => ["opus", "vorbis"].includes(ff))), ...ef.m]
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
      _codecUnsupportedHint(ff) {
        return (new NI).getSupportedCodecs().includes(ff) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  40962: (ff, tf, If) => {
    If.d(tf, {
      b: () => Jf
    });
    var bf = If(40964),
      ef = If(40971),
      Lf = If(40977),
      nf = If(41050),
      Ef = If(41021),
      af = If(41015),
      df = If(41003),
      sf = If(41029),
      Df = If(40992);
    const zf = ["video", "audio", "subtitle"];
    class uf {
      constructor(ff, tf, If, bf, ef) {
        this.id = ff, this.output = tf, this.type = If, this.source = bf, this.metadata = ef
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
      canBePairedWith(ff) {
        if (!(ff instanceof uf)) throw new TypeError("other must be an OutputTrack.");
        if (this === ff) return !1;
        const tf = (0, bf.md)(this.metadata.group),
          If = (0, bf.md)(ff.metadata.group);
        for (const bf of tf) {
          if (this.type !== ff.type && If.some((ff => bf === ff))) return !0;
          if (If.some((ff => bf._pairedGroups.has(ff)))) return !0
        }
        return !1
      }
    }
    class Xf extends uf {
      constructor(ff, tf, If, bf) {
        super(ff, tf, "video", If, bf)
      }
    }
    class of extends uf {
      constructor(ff, tf, If, bf) {
        super(ff, tf, "audio", If, bf)
      }
    }
    class Cf extends uf {
      constructor(ff, tf, If, bf) {
        super(ff, tf, "subtitle", If, bf)
      }
    }
    class wf {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(ff) {
        if (!(ff instanceof wf)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === ff) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(ff), ff._pairedGroups.add(this)
      }
    }
    const Uf = ff => {
      if (!ff || "object" !== typeof ff) throw new TypeError("metadata must be an object.");
      if (void 0 !== ff.languageCode && !(0, bf.Nb)(ff.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== ff.name && "string" !== typeof ff.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== ff.disposition && (0, ef.t)(ff.disposition), void 0 !== ff.maximumPacketCount && (!Number.isInteger(ff.maximumPacketCount) || ff.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== ff.bitrate && (!Number.isFinite(ff.bitrate) || ff.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== ff.averageBitrate && (!Number.isFinite(ff.averageBitrate) || ff.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== ff.group && !(ff.group instanceof wf) && (!Array.isArray(ff.group) || ff.group.some((ff => !(ff instanceof wf))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class Jf extends bf.l {
      get target() {
        const ff = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(ff);
        const tf = this._getRootTarget();
        if ((0, bf.Xb)(tf)) throw new TypeError(ff);
        return tf
      }
      constructor(ff) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new wf, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new bf.b, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !ff || "object" !== typeof ff) throw new TypeError("options must be an object.");
        if (!(ff.format instanceof Lf.l)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(ff.target instanceof Ef.h || ff.target instanceof Ef.d)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (ff.target instanceof Ef.h && this._rememberTarget(ff.target), void 0 !== ff.initTarget && !(ff.initTarget instanceof Ef.h) && "function" !== typeof ff.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== ff.onFinalize && "function" !== typeof ff.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = ff.format, this.bD = ff.target, this._onFinalize = ff.onFinalize ?? null, this._initTarget = ff.initTarget ?? null, this._initTarget instanceof Ef.h && this._rememberTarget(this._initTarget), this._muxer = ff.format._createMuxer(this)
      }
      _getTargetValidated(ff) {
        (0, bf.R)(this.bD instanceof Ef.d);
        const tf = this.bD.getTarget(ff),
          If = ff => {
            if (!(ff instanceof Ef.h)) throw new TypeError("getTarget must return a Target.");
            return ff
          };
        return (0, bf.Xb)(tf) ? tf.then(If) : If(tf)
      }
      async _getTarget(ff) {
        (0, bf.R)(this.bD instanceof Ef.d);
        const tf = await this._getTargetValidated(ff);
        return this._emit("target", {
          target: tf,
          request: ff,
          isRoot: ff.isRoot
        }), "canceled" === this.state ? await tf._close() : this._rememberTarget(tf), tf
      }
      _rememberTarget(ff) {
        this._unfinalizedTargets.add(ff), ff.on("finalized", (() => this._unfinalizedTargets.delete(ff)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, bf.R)(null !== this._initTarget), this._initTarget instanceof Ef.h) return this._initTarget;
        const ff = await this._initTarget();
        return "canceled" === this.state ? await ff._close() : this._rememberTarget(ff), ff
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.bD instanceof Ef.h) return this._emit("target", {
          target: this.bD,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.bD, this.bD;
        const ff = {
            path: this.bD.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          tf = this._getTargetValidated(ff),
          If = tf => ("canceled" === this.state ? tf._close() : this._rememberTarget(tf), this._emit("target", {
            target: tf,
            request: ff,
            isRoot: !0
          }), this._rootTarget = tf, tf);
        return (0, bf.Xb)(tf) ? this._rootTargetPromise = tf.then(If) : If(tf)
      }
      _getRootWriter(ff) {
        return this._rootWriterPromise ??= (async () => {
          const tf = await this._getRootTarget(),
            If = new af.e(tf, "boolean" === typeof ff ? ff : ff(tf));
          return If.start(), If
        })()
      }
      addVideoTrack(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ff instanceof nf.q)) throw new TypeError("source must be a VideoSource.");
        if (Uf(tf), void 0 !== tf.rotation && ![0, 90, 180, 270].includes(tf.rotation)) throw new TypeError(`Invalid video rotation: ${tf.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== tf.flip && "boolean" !== typeof tf.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== tf.transformationMatrix && (!Array.isArray(tf.transformationMatrix) || 9 !== tf.transformationMatrix.length || !tf.transformationMatrix.every((ff => Number.isFinite(ff))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== tf.frameRate && (!Number.isFinite(tf.frameRate) || tf.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${tf.frameRate}. Must be a positive number.`);
        if (void 0 !== tf.hasOnlyKeyPackets && "boolean" !== typeof tf.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== tf.canBeTransparent && "boolean" !== typeof tf.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== tf.decoderConfig && (0, Df.Q)({
            decoderConfig: tf.decoderConfig
          }, ff._codec), void 0 !== tf.primingPacket) {
          if (!(tf.primingPacket instanceof sf.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === tf.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const If = {
          ...tf
        };
        return If.group ??= this.defaultTrackGroup, this._addTrack(new Xf(this.tracks.length + 1, this, ff, If))
      }
      addAudioTrack(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ff instanceof nf.e)) throw new TypeError("source must be an AudioSource.");
        if (Uf(tf), void 0 !== tf.decoderConfig && (0, Df.L)({
            decoderConfig: tf.decoderConfig
          }, ff._codec), void 0 !== tf.primingPacket) {
          if (!(tf.primingPacket instanceof sf.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === tf.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const If = {
          ...tf
        };
        return If.group ??= this.defaultTrackGroup, this._addTrack(new of(this.tracks.length + 1, this, ff, If))
      }
      addSubtitleTrack(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ff instanceof nf.m)) throw new TypeError("source must be a SubtitleSource.");
        Uf(tf);
        const If = {
          ...tf
        };
        return If.group ??= this.defaultTrackGroup, this._addTrack(new Cf(this.tracks.length + 1, this, ff, If))
      }
      setMetadataTags(ff) {
        if ((0, ef.r)(ff), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = ff
      }
      _addTrack(ff) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (ff.source._connectedTrack) throw new Error("Source is already used for a track.");
        const tf = this.format.getSupportedTrackCounts(),
          If = this.tracks.reduce(((tf, If) => tf + (If.type === ff.type ? 1 : 0)), 0),
          bf = tf[ff.type].max;
        if (If === bf) throw new Error(0 === bf ? `${this.format._name} does not support ${ff.type} tracks.` : `${this.format._name} does not support more than ${bf} ${ff.type} track` + (1 === bf ? "" : "s") + ".");
        const ef = tf.total.max;
        if (this.tracks.length === ef) throw new Error(`${this.format._name} does not support more than ${ef} tracks` + (1 === ef ? "" : "s") + " in total.");
        if (ff.isVideoTrack()) {
          const tf = this.format.getSupportedVideoCodecs();
          if (0 === tf.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(ff.source._codec));
          if (!tf.includes(ff.source._codec)) throw new Error(`Codec '${ff.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${tf.map((ff=>`'${ff}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ff.source._codec))
        } else if (ff.isAudioTrack()) {
          const tf = this.format.getSupportedAudioCodecs();
          if (0 === tf.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(ff.source._codec));
          if (!tf.includes(ff.source._codec)) throw new Error(`Codec '${ff.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${tf.map((ff=>`'${ff}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ff.source._codec))
        } else if (ff.isSubtitleTrack()) {
          const tf = this.format.getSupportedSubtitleCodecs();
          if (0 === tf.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(ff.source._codec));
          if (!tf.includes(ff.source._codec)) throw new Error(`Codec '${ff.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${tf.map((ff=>`'${ff}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ff.source._codec))
        }
        return this.tracks.push(ff), ff.source._connectedTrack = ff, ff
      }
      hasEnoughTracks() {
        const ff = this.format.getSupportedTrackCounts();
        for (const If of zf) {
          if (this.tracks.reduce(((ff, tf) => ff + (tf.type === If ? 1 : 0)), 0) < ff[If].min) return !1
        }
        const tf = ff.total.min;
        return !(this.tracks.length < tf)
      }
      async start() {
        const ff = this.format.getSupportedTrackCounts();
        for (const If of zf) {
          const tf = this.tracks.reduce(((ff, tf) => ff + (tf.type === If ? 1 : 0)), 0),
            bf = ff[If].min;
          if (tf < bf) throw new Error(bf === ff[If].max ? `${this.format._name} requires exactly ${bf} ${If} track${1===bf?"":"s"}.` : `${this.format._name} requires at least ${bf} ${If} track${1===bf?"":"s"}.`)
        }
        const tf = ff.total.min;
        if (this.tracks.length < tf) throw new Error(tf === ff.total.max ? `${this.format._name} requires exactly ${tf} track` + (1 === tf ? "" : "s") + "." : `${this.format._name} requires at least ${tf} track` + (1 === tf ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (df.c._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const ff = this._mutex.acquire();
          try {
            await this._muxer.start();
            const ff = this.tracks.map((ff => ff.source._start()));
            await Promise.all(ff)
          } finally {
            (await ff)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const ff = await this._mutex.acquire();
          try {
            const ff = this.tracks.map((ff => ff.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(ff), await Promise.all([...this._unfinalizedTargets].map((ff => ff._close()))), this._unfinalizedTargets.clear()
          } finally {
            ff()
          }
        })() : void("finalized" === this.state && df.c._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (df.c._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const ff = await this._mutex.acquire();
          try {
            const ff = this.tracks.map((ff => ff.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(ff), await this._muxer.finalize(), this._rootWriterPromise) {
              const ff = await this._rootWriterPromise;
              ff.finalized || (await ff.flush(), await ff.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (tf) {
            throw this.state = "canceled", tf
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((ff => ff._close().catch((() => {}))))), this._unfinalizedTargets.clear(), ff()
          }
        })()
      }
    }
  },
  41029: (ff, tf, If) => {
    If.d(tf, {
      c: () => Lf,
      e: () => ef
    });
    var bf = If(40964);
    const ef = new Uint8Array(0);
    class Lf {
      constructor(ff, tf, If, bf) {
        let Lf = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          nf = arguments.length > 5 ? arguments[5] : void 0,
          Ef = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = ff, this.type = tf, this.timestamp = If, this.duration = bf, this.sequenceNumber = Lf, ff === ef && void 0 === nf) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === nf && (nf = ff.byteLength), !(ff instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== tf && "delta" !== tf) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(If)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(bf) || bf < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(Lf)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(nf) || nf < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== Ef && ("object" !== typeof Ef || !Ef)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== Ef?.alpha && !(Ef.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== Ef?.alphaByteLength && (!Number.isInteger(Ef.alphaByteLength) || Ef.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = nf, this.sideData = Ef ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === ef
      }
      get microsecondTimestamp() {
        return Math.trunc(bf.w * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(bf.w * this.duration)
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
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: ff,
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
      static fromEncodedChunk(ff, tf) {
        if (!(ff instanceof EncodedVideoChunk || ff instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const If = new Uint8Array(ff.byteLength);
        return ff.copyTo(If), new Lf(If, ff.type, ff.timestamp / 1e6, (ff.duration ?? 0) / 1e6, void 0, void 0, tf)
      }
      clone(ff) {
        if (void 0 !== ff && ("object" !== typeof ff || null === ff)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== ff?.data && !(ff.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== ff?.type && "key" !== ff.type && "delta" !== ff.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== ff?.timestamp && !Number.isFinite(ff.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== ff?.duration && !Number.isFinite(ff.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== ff?.sequenceNumber && !Number.isFinite(ff.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== ff?.sideData && ("object" !== typeof ff.sideData || null === ff.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new Lf(ff?.data ?? this.data, ff?.type ?? this.type, ff?.timestamp ?? this.timestamp, ff?.duration ?? this.duration, ff?.sequenceNumber ?? this.sequenceNumber, this.byteLength, ff?.sideData ?? this.sideData)
      }
    }
  },
  41042: (ff, tf, If) => {
    If.d(tf, {
      c: () => Vf,
      g: () => uf,
      j: () => Nf,
      m: () => hf,
      q: () => Tf
    });
    var bf = If(40964),
      ef = If(41003),
      Lf = function(ff, tf, If) {
        if (null !== tf && void 0 !== tf) {
          if ("object" !== typeof tf && "function" !== typeof tf) throw new TypeError("Object expected.");
          var bf, ef;
          if (If) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            bf = tf[Symbol.asyncDispose]
          }
          if (void 0 === bf) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            bf = tf[Symbol.dispose], If && (ef = bf)
          }
          if ("function" !== typeof bf) throw new TypeError("Object not disposable.");
          ef && (bf = function() {
            try {
              ef.call(this)
            } catch (ff) {
              return Promise.reject(ff)
            }
          }), ff.stack.push({
            value: tf,
            dispose: bf,
            async: If
          })
        } else If && ff.stack.push({
          async: !0
        });
        return tf
      },
      nf = function(ff) {
        return function(tf) {
          function If(If) {
            tf.error = tf.hasError ? new ff(If, tf.error, "An error was suppressed during disposal.") : If, tf.hasError = !0
          }
          var bf, ef = 0;
          return function ff() {
            for (; bf = tf.stack.pop();) try {
              if (!bf.async && 1 === ef) return ef = 0, tf.stack.push(bf), Promise.resolve().then(ff);
              if (bf.dispose) {
                var Lf = bf.dispose.call(bf.value);
                if (bf.async) return ef |= 2, Promise.resolve(Lf).then(ff, (function(tf) {
                  return If(tf), ff()
                }))
              } else ef |= 1
            } catch (nf) {
              If(nf)
            }
            if (1 === ef) return tf.hasError ? Promise.reject(tf.error) : Promise.resolve();
            if (tf.hasError) throw tf.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(ff, tf, If) {
        var bf = new Error(If);
        return bf.name = "SuppressedError", bf.error = ff, bf.suppressed = tf, bf
      });
    (0, bf.xc)();
    let Ef = -1 / 0,
      af = -1 / 0,
      df = null;
    "undefined" !== typeof FinalizationRegistry && (df = new FinalizationRegistry((ff => {
      const tf = performance.now();
      "video" === ff.type ? (tf - Ef >= 1e3 && (ef.c._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), Ef = tf), "undefined" !== typeof VideoFrame && ff.data instanceof VideoFrame && ff.data.close()) : (tf - af >= 1e3 && (ef.c._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), af = tf), "undefined" !== typeof AudioData && ff.data instanceof AudioData && ff.data.close())
    })));
    class sf {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const Df = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      zf = new Set(Df);
    class uf {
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
        return Math.trunc(bf.w * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(bf.w * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(ff, tf) {
        if (this._closed = !1, ff instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && ff instanceof SharedArrayBuffer || ArrayBuffer.isView(ff)) {
          if (!tf || "object" !== typeof tf) throw new TypeError("init must be an object.");
          if (void 0 === tf.format || !zf.has(tf.format)) throw new TypeError("init.format must be one of: " + Df.join(", "));
          if (!Number.isInteger(tf.codedWidth) || tf.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(tf.codedHeight) || tf.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== tf.rotation && ![0, 90, 180, 270].includes(tf.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== tf.flip && "boolean" !== typeof tf.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(tf.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== tf.duration && (!Number.isFinite(tf.duration) || tf.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== tf.layout) {
            if (!Array.isArray(tf.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const ff of tf.layout) {
              if (!ff || "object" !== typeof ff || Array.isArray(ff)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(ff.offset) || ff.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(ff.stride) || ff.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== tf.visibleRect && (0, bf.yd)(tf.visibleRect, "init.visibleRect"), void 0 !== tf.displayWidth && (!Number.isInteger(tf.displayWidth) || tf.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== tf.displayHeight && (!Number.isInteger(tf.displayHeight) || tf.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== tf.displayWidth !== (void 0 !== tf.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = tf.format, this.rotation = tf.rotation ?? 0, this.flip = tf.flip ?? !1, this.timestamp = tf.timestamp, this.duration = tf.duration ?? 0;
          const If = tf.layout ?? kf(tf.format, tf.codedWidth, tf.codedHeight);
          let ef = tf.colorSpace ?? null;
          null === ef && (ef = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: tf.visibleRect?.left ?? 0,
            top: tf.visibleRect?.top ?? 0,
            width: tf.visibleRect?.width ?? tf.codedWidth,
            height: tf.visibleRect?.height ?? tf.codedHeight
          }, void 0 !== tf.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? tf.displayWidth : tf.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? tf.displayHeight : tf.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = tf._doNotCopy ? (0, bf.td)(ff) : (0, bf.td)(ff).slice(), this._layout = If, this.colorSpace = new Uf(ef)
        } else if ("undefined" !== typeof VideoFrame && ff instanceof VideoFrame) {
          if (void 0 !== tf?.rotation && ![0, 90, 180, 270].includes(tf.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== tf?.flip && "boolean" !== typeof tf.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== tf?.timestamp && !Number.isFinite(tf?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== tf?.duration && (!Number.isFinite(tf.duration) || tf.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== tf?.visibleRect && (0, bf.yd)(tf.visibleRect, "init.visibleRect"), this._data = ff, this._layout = null, this.format = ff.format, this.visibleRect = {
            left: ff.visibleRect?.x ?? 0,
            top: ff.visibleRect?.y ?? 0,
            width: ff.visibleRect?.width ?? ff.codedWidth,
            height: ff.visibleRect?.height ?? ff.codedHeight
          }, this.rotation = tf?.rotation ?? 0, this.flip = tf?.flip ?? !1, this.squarePixelWidth = ff.displayWidth, this.squarePixelHeight = ff.displayHeight, this.timestamp = tf?.timestamp ?? ff.timestamp / 1e6, this.duration = tf?.duration ?? (ff.duration ?? 0) / 1e6, this.colorSpace = new Uf(ff.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && ff instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && ff instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && ff instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && ff instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && ff instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && ff instanceof OffscreenCanvas) {
          if (!tf || "object" !== typeof tf) throw new TypeError("init must be an object.");
          if (void 0 !== tf.rotation && ![0, 90, 180, 270].includes(tf.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== tf.flip && "boolean" !== typeof tf.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(tf.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== tf.duration && (!Number.isFinite(tf.duration) || tf.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== tf.visibleRect && (0, bf.yd)(tf.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new uf(new VideoFrame(ff, {
            timestamp: Math.trunc(tf.timestamp * bf.w),
            duration: Math.trunc((tf.duration ?? 0) * bf.w) || void 0,
            visibleRect: tf.visibleRect && {
              x: tf.visibleRect.left,
              y: tf.visibleRect.top,
              width: tf.visibleRect.width,
              height: tf.visibleRect.height
            }
          }), tf);
          let If = 0,
            ef = 0;
          if ("naturalWidth" in ff ? (If = ff.naturalWidth, ef = ff.naturalHeight) : "videoWidth" in ff ? (If = ff.videoWidth, ef = ff.videoHeight) : "width" in ff && (If = Number(ff.width), ef = Number(ff.height)), !If || !ef) throw new TypeError("Could not determine dimensions.");
          const Lf = tf.visibleRect ?? {
              left: 0,
              top: 0,
              width: If,
              height: ef
            },
            nf = new OffscreenCanvas(Lf.width, Lf.height),
            Ef = nf.getContext("2d", {
              alpha: (0, bf.Mb)(),
              willReadFrequently: !0
            });
          if (!Ef) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          Ef.drawImage(ff, -Lf.left, -Lf.top), this._data = nf, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: Lf.width,
            height: Lf.height
          }, this.squarePixelWidth = Lf.width, this.squarePixelHeight = Lf.height, this.rotation = tf.rotation ?? 0, this.flip = tf.flip ?? !1, this.timestamp = tf.timestamp, this.duration = tf.duration ?? 0, this.colorSpace = new Uf({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(ff instanceof sf)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!tf || "object" !== typeof tf) throw new TypeError("init must be an object.");
          if (void 0 !== tf.rotation && ![0, 90, 180, 270].includes(tf.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== tf.flip && "boolean" !== typeof tf.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(tf.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== tf.duration && (!Number.isFinite(tf.duration) || tf.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = ff, ff._referenceCount++, this.format = ff.getFormat(), null !== this.format && !Df.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: ff.getCodedWidth(),
              height: ff.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = ff.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = ff.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = tf.rotation ?? 0, this.flip = tf.flip ?? !1, this.timestamp = tf.timestamp, this.duration = tf.duration ?? 0, this.colorSpace = ff.getColorSpace()
        }
        this.encodeOptions = tf?.encodeOptions ?? {}, this.pixelAspectRatio = (0, bf.gd)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), df?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, bf.R)(null !== this._data), this._data instanceof sf ? new uf(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : Jf(this._data) ? new uf(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, bf.R)(this._layout), new uf(this._data, {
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
        })) : new uf(this._data, {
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
        this._closed || (df?.unregister(this), this._data instanceof sf ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : Jf(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (Of(ff), this._closed) throw new Error("VideoSample is closed.");
        if (null == (ff.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (Jf(this._data)) return this._data.allocationSize(ff);
        return lf(this, ff).allocationSize
      }
      async copyTo(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, bf.Cb)(ff)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (Of(tf), this._closed) throw new Error("VideoSample is closed.");
        if (null == (tf.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, bf.R)(null !== this._data), Jf(this._data)) return this._data.copyTo(ff, tf);
        if (tf.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(tf.format)) {
          if (!(this._data instanceof sf)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const If = this.toVideoFrame(),
              bf = await If.copyTo(ff, tf);
            return If.close(), bf
          } {
            const If = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const bf = Lf(If, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, tf.colorSpace ?? "srgb"), !1);
              if (!(bf instanceof uf)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(bf.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${bf.format}' instead.`);
              return await bf.copyTo(ff, tf)
            } catch (zf) {
              If.error = zf, If.hasError = !0
            } finally {
              nf(If)
            }
          }
        }
        const If = lf(this, tf);
        (0, bf.R)(this.format);
        const ef = (0, bf.td)(ff);
        if (ef.byteLength < If.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${If.allocationSize}, Available: ${ef.byteLength}`);
        const Ef = Kf(this.format);
        let af;
        if (this._data instanceof sf) {
          let ff = this._data.getDataPlanes();
          if ((0, bf.Xb)(ff) && (ff = await ff), !Array.isArray(ff) || ff.some((ff => !(ff.data instanceof Uint8Array) || !Number.isInteger(ff.stride) || ff.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          af = ff
        } else if (this._data instanceof Uint8Array)(0, bf.R)(this._layout), (0, bf.R)(this._layout.length === Ef.length), af = this._layout.map(((ff, tf) => {
          const If = Math.ceil(this.codedHeight / Ef[tf].heightDivisor);
          return {
            data: this._data.subarray(ff.offset, ff.offset + ff.stride * If),
            stride: ff.stride
          }
        }));
        else {
          const ff = this._data.getContext("2d");
          (0, bf.R)(ff);
          const tf = ff.getImageData(0, 0, this.codedWidth, this.codedHeight);
          af = [{
            data: (0, bf.td)(tf.data),
            stride: 4 * this.codedWidth
          }]
        }
        const df = [],
          Df = Ef.length;
        for (let bf = 0; bf < Df; bf++) {
          const ff = If.computedLayouts[bf],
            tf = af[bf].stride,
            Lf = af[bf].data;
          let nf = ff.sourceTop * tf;
          nf += ff.sourceLeftBytes;
          let Ef = ff.destinationOffset;
          const sf = ff.sourceWidthBytes,
            Df = {
              offset: Ef,
              stride: ff.destinationStride
            };
          for (let If = 0; If < ff.sourceHeight; If++) {
            if (nf + sf > Lf.byteLength) throw new Error("Source buffer OOB read.");
            if (Ef + sf > ef.byteLength) throw new Error("Destination buffer OOB write.");
            const If = Lf.subarray(nf, nf + sf);
            ef.set(If, Ef), nf += tf, Ef += ff.destinationStride
          }
          df.push(Df)
        }
        if (void 0 !== tf.format) {
          const ff = this.format.startsWith("RGB") !== tf.format.startsWith("RGB"),
            bf = this.format.includes("X") && tf.format.includes("A");
          if (ff || bf)
            for (let tf = 0; tf < If.allocationSize; tf += 4) {
              if (ff) {
                const ff = ef[tf],
                  If = ef[tf + 2];
                ef[tf] = If, ef[tf + 2] = ff
              }
              bf && (ef[tf + 3] = 255)
            }
        }
        return df
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, bf.R)(null !== this._data), this._data instanceof sf) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const ff = this._data.getDataPlanes();
          if ((0, bf.Xb)(ff)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const tf = ff.reduce(((ff, tf) => ff + tf.data.byteLength), 0),
            If = new Uint8Array(tf);
          let ef = 0;
          const Lf = [];
          for (const bf of ff) If.set(bf.data, ef), Lf.push(ef), ef += bf.data.byteLength;
          return new VideoFrame(If, {
            format: this.format,
            layout: ff.map(((ff, tf) => ({
              offset: Lf[tf],
              stride: ff.stride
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
        return Jf(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, bf.R)(this._layout), new VideoFrame(this._data, {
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
      draw(ff, tf, If, bf, ef, Lf, nf, Ef, af) {
        let df = 0,
          sf = 0,
          Df = this.displayWidth,
          zf = this.displayHeight,
          uf = 0,
          Xf = 0,
          of = this.displayWidth,
          Cf = this.displayHeight;
        if (void 0 !== Lf ? (df = tf, sf = If, Df = bf, zf = ef, uf = Lf, Xf = nf, void 0 !== Ef ? (of = Ef, Cf = af) : (of = Df, Cf = zf)) : (uf = tf, Xf = If, void 0 !== bf && (of = bf, Cf = ef)), !("undefined" !== typeof CanvasRenderingContext2D && ff instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && ff instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(df)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(sf)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(Df) || Df < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(zf) || zf < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(uf)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(Xf)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(of) || of < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(Cf) || Cf < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: df,
          sy: sf,
          sWidth: Df,
          sHeight: zf
        } = this._unmapSourceRegion(df, sf, Df, zf, this.rotation, this.flip));
        const wf = this.toCanvasImageSource();
        ff.save();
        const Uf = uf + of / 2,
          Jf = Xf + Cf / 2;
        ff.translate(Uf, Jf), this.flip && ff.scale(-1, 1), ff.rotate(this.rotation * Math.PI / 180);
        const rf = this.rotation % 180 === 0 ? 1 : of / Cf;
        ff.scale(1 / rf, rf), ff.drawImage(wf, df, sf, Df, zf, -of / 2, -Cf / 2, of, Cf), ff.restore()
      }
      drawWithFit(ff, tf) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && ff instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && ff instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!tf || "object" !== typeof tf) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(tf.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== tf.rotation && ![0, 90, 180, 270].includes(tf.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== tf.flip && "boolean" !== typeof tf.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== tf.crop && Tf(tf.crop, "options.");
        const If = ff.canvas.width,
          bf = ff.canvas.height,
          ef = tf.rotation ?? this.rotation,
          Lf = tf.flip ?? this.flip,
          [nf, Ef] = ef % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let af, df, sf, Df, zf = tf.crop;
        zf && (zf = rf(zf, nf, Ef));
        const {
          sx: uf,
          sy: Xf,
          sWidth: of,
          sHeight: Cf
        } = this._unmapSourceRegion(tf.crop?.left ?? 0, tf.crop?.top ?? 0, tf.crop?.width ?? nf, tf.crop?.height ?? Ef, ef, Lf);
        if ("fill" === tf.fit) af = 0, df = 0, sf = If, Df = bf;
        else {
          const [ff, ef] = tf.crop ? [tf.crop.width, tf.crop.height] : [nf, Ef], Lf = "contain" === tf.fit ? Math.min(If / ff, bf / ef) : Math.max(If / ff, bf / ef);
          sf = ff * Lf, Df = ef * Lf, af = (If - sf) / 2, df = (bf - Df) / 2
        }
        ff.save();
        const wf = ef % 180 === 0 ? 1 : sf / Df;
        ff.translate(If / 2, bf / 2), Lf && ff.scale(-1, 1), ff.rotate(ef * Math.PI / 180), ff.scale(1 / wf, wf), ff.translate(-If / 2, -bf / 2), ff.drawImage(this.toCanvasImageSource(), uf, Xf, of, Cf, af, df, sf, Df), ff.restore()
      }
      _unmapSourceRegion(ff, tf, If, bf, ef, Lf) {
        if (Lf) {
          ff = (ef % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - ff - If
        }
        return 90 === ef ? [ff, tf, If, bf] = [tf, this.squarePixelHeight - ff - If, bf, If] : 180 === ef ? [ff, tf] = [this.squarePixelWidth - ff - If, this.squarePixelHeight - tf - bf] : 270 === ef && ([ff, tf, If, bf] = [this.squarePixelWidth - tf - bf, ff, bf, If]), {
          sx: ff,
          sy: tf,
          sWidth: If,
          sHeight: bf
        }
      }
      _drawWithFitAndMipmapping(ff, tf, If) {
        const bf = ff.width,
          ef = ff.height,
          [Lf, nf] = If.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          Ef = If.crop ? If.crop.width : Lf,
          af = If.crop ? If.crop.height : nf;
        let df = 0;
        2 * bf < Ef && 2 * ef < af && (df = Math.floor(Math.log2(Math.min(Ef / bf, af / ef))));
        const sf = bf * 2 ** df,
          Df = ef * 2 ** df,
          {
            canvas: zf,
            context: uf,
            isNew: Xf
          } = df > 0 ? wf(sf, Df) : {
            canvas: ff,
            context: tf,
            isNew: If.targetIsFresh
          };
        uf.imageSmoothingQuality = "high", If.fillBlack ? (uf.fillStyle = "black", uf.fillRect(0, 0, sf, Df)) : Xf || uf.clearRect(0, 0, sf, Df), this.drawWithFit(uf, {
          fit: If.fit,
          rotation: If.rotation,
          flip: If.flip,
          crop: If.crop
        }), uf.globalCompositeOperation = "copy";
        for (let of = df; of > 1; of --) {
          const ff = bf * 2 ** of,
            tf = ef * 2 ** of;
          uf.drawImage(zf, 0, 0, ff, tf, 0, 0, ff / 2, tf / 2)
        }
        uf.globalCompositeOperation = "source-over", df > 0 && (tf.imageSmoothingQuality = "high", tf.globalCompositeOperation = "copy", tf.drawImage(zf, 0, 0, 2 * bf, 2 * ef, 0, 0, bf, ef), tf.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, bf.R)(null !== this._data), this._data instanceof sf || this._data instanceof Uint8Array) {
          const ff = this.toVideoFrame();
          return queueMicrotask((() => ff.close())), ff
        }
        return this._data
      }
      async transform(ff) {
        if (!ff || "object" !== typeof ff) throw new TypeError("options must be an object.");
        if (void 0 !== ff.width && (!Number.isInteger(ff.width) || ff.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== ff.height && (!Number.isInteger(ff.height) || ff.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== ff.roundDimensionsTo && (!Number.isInteger(ff.roundDimensionsTo) || ff.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== ff.fit && !["fill", "contain", "cover"].includes(ff.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== ff.width && void 0 !== ff.height && void 0 === ff.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== ff.rotate && ![0, 90, 180, 270].includes(ff.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== ff.flip && "boolean" !== typeof ff.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== ff.crop && Tf(ff.crop, "options."), void 0 !== ff.alpha && !["keep", "discard"].includes(ff.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: tf,
          flip: If
        } = (0, bf.kb)(this.rotation, this.flip, ff.rotate ?? 0, ff.flip ?? !1), [ef, Lf] = tf % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let nf = ff.crop;
        nf && (nf = rf(nf, ef, Lf));
        const Ef = nf ? nf.width : ef,
          af = nf ? nf.height : Lf,
          df = Ef / af;
        let sf, Df;
        void 0 !== ff.width && void 0 === ff.height ? (sf = ff.width, Df = sf / df) : void 0 === ff.width && void 0 !== ff.height ? (Df = ff.height, sf = Df * df) : void 0 !== ff.width && void 0 !== ff.height ? (sf = ff.width, Df = ff.height) : (sf = Ef, Df = af), sf = (0, bf.Tc)(sf, ff.roundDimensionsTo ?? 1), Df = (0, bf.Tc)(Df, ff.roundDimensionsTo ?? 1);
        const zf = {
          width: sf,
          height: Df,
          fit: ff.fit ?? "fill",
          rotation: tf,
          flip: If,
          crop: nf ?? {
            left: 0,
            top: 0,
            width: ef,
            height: Lf
          },
          alpha: ff.alpha ?? "keep"
        };
        for (const uf of Xf) {
          let ff = uf(this, zf);
          if ((0, bf.Xb)(ff) && (ff = await ff), null !== ff) return ff
        }
        const {
          canvas: of,
          context: Cf,
          isNew: Uf
        } = wf(zf.width, zf.height);
        return this._drawWithFitAndMipmapping(of, Cf, {
          fit: zf.fit,
          rotation: zf.rotation,
          flip: zf.flip,
          crop: zf.crop,
          targetIsFresh: Uf,
          fillBlack: "discard" === zf.alpha
        }), new uf(of, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(ff) {
        if (![0, 90, 180, 270].includes(ff)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = ff
      }
      setFlip(ff) {
        if ("boolean" !== typeof ff) throw new TypeError("newFlip must be a boolean.");
        this.flip = ff
      }
      setTimestamp(ff) {
        if (!Number.isFinite(ff)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = ff
      }
      setDuration(ff) {
        if (!Number.isFinite(ff) || ff < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = ff
      }
      setEncodeOptions(ff) {
        if (!ff || "object" !== typeof ff) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = ff
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const Xf = [],
      of = [];
    let Cf = 0;
    const wf = (ff, tf) => {
      for (const bf of of)
        if (bf.canvas.width === ff && bf.canvas.height === tf) return bf.age = Cf++, {
          canvas: bf.canvas,
          context: bf.context,
          isNew: !1
        };
      let If;
      if ("undefined" !== typeof OffscreenCanvas) If = new OffscreenCanvas(ff, tf);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        If = document.createElement("canvas"), If.width = ff, If.height = tf
      }
      const ef = If.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!ef) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return of.length >= 3 && of.splice((0, bf.O)(of, (ff => ff.age)), 1), of.push({
        canvas: If,
        context: ef,
        age: Cf++
      }), {
        canvas: If,
        context: ef,
        isNew: !0
      }
    };
    class Uf {
      constructor(ff) {
        if (void 0 !== ff) {
          if (!ff || "object" !== typeof ff) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const tf = Object.keys(bf.e);
          if (null != ff.primaries && !tf.includes(ff.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${tf.join(", ")}.`);
          const If = Object.keys(bf.y);
          if (null != ff.transfer && !If.includes(ff.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${If.join(", ")}.`);
          const ef = Object.keys(bf.o);
          if (null != ff.matrix && !ef.includes(ff.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${ef.join(", ")}.`);
          if (null != ff.fullRange && "boolean" !== typeof ff.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = ff?.primaries ?? null, this.transfer = ff?.transfer ?? null, this.matrix = ff?.matrix ?? null, this.fullRange = ff?.fullRange ?? null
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
    const Jf = ff => "undefined" !== typeof VideoFrame && ff instanceof VideoFrame,
      rf = (ff, tf, If) => {
        const ef = Math.min(ff.left, tf),
          Lf = Math.min(ff.top, If),
          nf = Math.min(ff.width, tf - ef),
          Ef = Math.min(ff.height, If - Lf);
        return (0, bf.R)(nf >= 0), (0, bf.R)(Ef >= 0), {
          left: ef,
          top: Lf,
          width: nf,
          height: Ef
        }
      },
      Tf = (ff, tf) => {
        if (!ff || "object" !== typeof ff) throw new TypeError(tf + "crop, when provided, must be an object.");
        if (!Number.isInteger(ff.left) || ff.left < 0) throw new TypeError(tf + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(ff.top) || ff.top < 0) throw new TypeError(tf + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(ff.width) || ff.width < 0) throw new TypeError(tf + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(ff.height) || ff.height < 0) throw new TypeError(tf + "crop.height must be a non-negative integer.")
      },
      Of = ff => {
        if (!ff || "object" !== typeof ff) throw new TypeError("options must be an object.");
        if (void 0 !== ff.colorSpace && !["display-p3", "srgb"].includes(ff.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== ff.format && "string" !== typeof ff.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== ff.layout) {
          if (!Array.isArray(ff.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const tf of ff.layout) {
            if (!tf || "object" !== typeof tf) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(tf.offset) || tf.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(tf.stride) || tf.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== ff.rect) {
          if (!ff.rect || "object" !== typeof ff.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== ff.rect.x && (!Number.isInteger(ff.rect.x) || ff.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== ff.rect.y && (!Number.isInteger(ff.rect.y) || ff.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== ff.rect.width && (!Number.isInteger(ff.rect.width) || ff.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== ff.rect.height && (!Number.isInteger(ff.rect.height) || ff.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      kf = (ff, tf, If) => {
        const bf = Kf(ff),
          ef = [];
        let Lf = 0;
        for (const nf of bf) {
          const ff = Math.ceil(tf / nf.widthDivisor),
            bf = Math.ceil(If / nf.heightDivisor),
            Ef = ff * nf.sampleBytes,
            af = Ef * bf;
          ef.push({
            offset: Lf,
            stride: Ef
          }), Lf += af
        }
        return ef
      },
      Kf = ff => {
        const tf = (ff, tf, If, bf, ef) => {
          const Lf = [{
            sampleBytes: ff,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: tf,
            widthDivisor: If,
            heightDivisor: bf
          }, {
            sampleBytes: tf,
            widthDivisor: If,
            heightDivisor: bf
          }];
          return ef && Lf.push({
            sampleBytes: ff,
            widthDivisor: 1,
            heightDivisor: 1
          }), Lf
        };
        switch (ff) {
          case "I420":
            return tf(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return tf(2, 2, 2, 2, !1);
          case "I420A":
            return tf(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return tf(2, 2, 2, 2, !0);
          case "I422":
            return tf(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return tf(2, 2, 2, 1, !1);
          case "I422A":
            return tf(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return tf(2, 2, 2, 1, !0);
          case "I444":
            return tf(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return tf(2, 2, 1, 1, !1);
          case "I444A":
            return tf(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return tf(2, 2, 1, 1, !0);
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
            (0, bf.P)(ff), (0, bf.R)(!1)
        }
      },
      lf = (ff, tf) => {
        const If = {
            left: 0,
            top: 0,
            width: ff.codedWidth,
            height: ff.codedHeight
          },
          bf = tf.rect,
          ef = Bf(If, bf, ff.codedWidth, ff.codedHeight, ff.format),
          Lf = tf.layout;
        let nf;
        if (tf.format && tf.format !== ff.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(tf.format)) throw new Error("NotSupportedError: Invalid destination format.");
          nf = tf.format
        } else nf = ff.format;
        return Yf(ef, nf, Lf)
      },
      Bf = (ff, tf, If, bf, ef) => {
        const Lf = {
          ...ff
        };
        if (void 0 !== tf) {
          if (0 === tf.width || 0 === tf.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((tf.x || 0) + (tf.width || 0) > If) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((tf.y || 0) + (tf.height || 0) > bf) throw new TypeError("visibleRect exceeds codedHeight.");
          Lf.x = tf.x || 0, Lf.y = tf.y || 0, Lf.width = tf.width || 0, Lf.height = tf.height || 0
        }
        if (!Qf(ef, Lf)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return Lf
      },
      Qf = (ff, tf) => {
        if (null === ff) return !0;
        const If = Kf(ff);
        for (let bf = 0; bf < If.length; bf++) {
          const ff = If[bf],
            ef = ff.widthDivisor,
            Lf = ff.heightDivisor;
          if ((tf.x || 0) % ef !== 0) return !1;
          if ((tf.y || 0) % Lf !== 0) return !1
        }
        return !0
      },
      Yf = (ff, tf, If) => {
        const bf = Kf(tf),
          ef = bf.length;
        if (void 0 !== If && If.length !== ef) throw new TypeError(`Layout must have ${ef} planes.`);
        let Lf = 0;
        const nf = [],
          Ef = [];
        for (let af = 0; af < ef; af++) {
          const tf = bf[af],
            ef = tf.sampleBytes,
            df = tf.widthDivisor,
            sf = tf.heightDivisor,
            Df = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (Df.sourceTop = Math.ceil(Math.trunc(ff.y || 0) / sf), Df.sourceHeight = Math.ceil(Math.trunc(ff.height || 0) / sf), Df.sourceLeftBytes = Math.floor(Math.trunc(ff.x || 0) / df) * ef, Df.sourceWidthBytes = Math.floor(Math.trunc(ff.width || 0) / df) * ef, void 0 !== If) {
            const ff = If[af];
            if (ff.stride < Df.sourceWidthBytes) throw new TypeError(`Stride for plane ${af} is too small.`);
            Df.destinationOffset = ff.offset, Df.destinationStride = ff.stride
          } else Df.destinationOffset = Lf, Df.destinationStride = Df.sourceWidthBytes;
          const zf = Df.destinationStride * Df.sourceHeight + Df.destinationOffset;
          if (zf > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          Ef.push(zf), Lf = Math.max(Lf, zf);
          for (let ff = 0; ff < af; ff++) {
            const tf = nf[ff];
            if (!(Ef[af] <= tf.destinationOffset || Ef[ff] <= Df.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          nf.push(Df)
        }
        return {
          allocationSize: Lf,
          computedLayouts: nf
        }
      },
      Af = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class Sf {
      constructor() {
        this._referenceCount = 0
      }
    }
    class Vf {
      get microsecondTimestamp() {
        return Math.trunc(bf.w * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(bf.w * this.duration)
      }
      constructor(ff) {
        if (this._closed = !1, mf(ff)) {
          if (null === ff.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = ff, this.format = ff.format, this.sampleRate = ff.sampleRate, this.numberOfFrames = ff.numberOfFrames, this.numberOfChannels = ff.numberOfChannels, this.timestamp = ff.timestamp / 1e6, this.duration = ff.numberOfFrames / ff.sampleRate
        } else if (ff instanceof Sf) {
          if (this._data = ff, ff._referenceCount++, this.format = ff.getFormat(), !Af.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = ff.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = ff.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = ff.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = ff.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!ff || "object" !== typeof ff) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!Af.has(ff.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(ff.sampleRate) || ff.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(ff.numberOfChannels) || 0 === ff.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(ff?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const tf = ff.data.byteLength / (jf(ff.format) * ff.numberOfChannels);
          if (!Number.isInteger(tf)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let If;
          if (this.format = ff.format, this.sampleRate = ff.sampleRate, this.numberOfFrames = tf, this.numberOfChannels = ff.numberOfChannels, this.timestamp = ff.timestamp, this.duration = tf / ff.sampleRate, ff.data instanceof ArrayBuffer) If = new Uint8Array(ff.data);
          else {
            if (!ArrayBuffer.isView(ff.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            If = new Uint8Array(ff.data.buffer, ff.data.byteOffset, ff.data.byteLength)
          }
          const bf = this.numberOfFrames * this.numberOfChannels * jf(this.format);
          if (If.byteLength < bf) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = If
        }
        df?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(ff) {
        if (!ff || "object" !== typeof ff) throw new TypeError("options must be an object.");
        if (!Number.isInteger(ff.planeIndex) || ff.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== ff.format && !Af.has(ff.format)) throw new TypeError("Invalid format.");
        if (void 0 !== ff.frameOffset && (!Number.isInteger(ff.frameOffset) || ff.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== ff.frameCount && (!Number.isInteger(ff.frameCount) || ff.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const tf = ff.format ?? this.format,
          If = ff.frameOffset ?? 0;
        if (If >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const bf = void 0 !== ff.frameCount ? ff.frameCount : this.numberOfFrames - If;
        if (bf > this.numberOfFrames - If) throw new RangeError("frameCount out of range");
        const ef = jf(tf),
          Lf = Rf(tf);
        if (Lf && ff.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!Lf && 0 !== ff.planeIndex) throw new RangeError("planeIndex out of range");
        return (Lf ? bf : bf * this.numberOfChannels) * ef
      }
      copyTo(ff, tf) {
        if (!(0, bf.Cb)(ff)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!tf || "object" !== typeof tf) throw new TypeError("options must be an object.");
        if (!Number.isInteger(tf.planeIndex) || tf.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== tf.format && !Af.has(tf.format)) throw new TypeError("Invalid format.");
        if (void 0 !== tf.frameOffset && (!Number.isInteger(tf.frameOffset) || tf.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== tf.frameCount && (!Number.isInteger(tf.frameCount) || tf.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: If,
          frameCount: ef,
          frameOffset: Lf
        } = tf;
        let {
          planeIndex: nf
        } = tf, Ef = this.format;
        const af = If ?? this.format;
        if (!af) throw new Error("Destination format not determined");
        const df = this.numberOfFrames,
          sf = this.numberOfChannels,
          Df = Lf ?? 0;
        if (Df >= df) throw new RangeError("frameOffset out of range");
        const zf = void 0 !== ef ? ef : df - Df;
        if (zf > df - Df) throw new RangeError("frameCount out of range");
        const uf = jf(af),
          Xf = Rf(af);
        if (Xf && nf >= sf) throw new RangeError("planeIndex out of range");
        if (!Xf && 0 !== nf) throw new RangeError("planeIndex out of range");
        const of = (Xf ? zf : zf * sf) * uf;
        if (ff.byteLength < of) throw new RangeError("Destination buffer is too small");
        const Cf = (0, bf.qd)(ff),
          wf = yf(af);
        if (mf(this._data)) {
          if ((0, bf.ac)() && sf > 2 && af !== Ef) return void vf(this._data, Cf, Ef, af, sf, nf, Df, zf);
          try {
            return void this._data.copyTo(ff, {
              planeIndex: nf,
              frameOffset: Df,
              frameCount: zf,
              format: af
            })
          } catch (kf) {
            if ("f32-planar" === af) throw kf;
            Ef = "f32-planar"
          }
        }
        const Uf = Pf(Ef),
          Jf = jf(Ef),
          rf = Rf(Ef);
        let Tf;
        if (this._data instanceof Sf) {
          const ff = ff => {
            const tf = this._data.getDataPlane(ff);
            if (!(tf instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const If = df * Jf * (rf ? 1 : sf);
            if (tf.byteLength !== If) throw new TypeError(`Data plane ${ff} has invalid size. Expected exactly ${If} bytes, got ${tf.byteLength} bytes.`);
            return tf
          };
          if (rf)
            if (Xf) Tf = ff(nf), nf = 0;
            else {
              Tf = new Uint8Array(df * Jf * sf);
              for (let tf = 0; tf < sf; tf++) {
                const If = ff(tf);
                Tf.set(If, tf * df * Jf)
              }
            }
          else Tf = ff(0)
        } else if (this._data instanceof Uint8Array) Tf = this._data;
        else if ((0, bf.R)("f32-planar" === Ef), Xf) Tf = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: nf
        })), this._data.copyTo(Tf, {
          format: "f32-planar",
          planeIndex: nf
        }), nf = 0;
        else {
          Tf = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * sf);
          for (let ff = 0; ff < sf; ff++) this._data.copyTo(Tf.subarray(ff * df * Jf, (ff + 1) * df * Jf), {
            format: "f32-planar",
            planeIndex: ff
          })
        }
        const Of = (0, bf.qd)(Tf);
        for (let bf = 0; bf < zf; bf++)
          if (Xf) {
            let ff;
            ff = rf ? (nf * df + (bf + Df)) * Jf : ((bf + Df) * sf + nf) * Jf;
            wf(Cf, bf * uf, Uf(Of, ff))
          } else
            for (let ff = 0; ff < sf; ff++) {
              let tf;
              tf = rf ? (ff * df + (bf + Df)) * Jf : ((bf + Df) * sf + ff) * Jf;
              wf(Cf, (bf * sf + ff) * uf, Uf(Of, tf))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof Sf) {
          const ff = new Vf(this._data);
          return ff.setTimestamp(this.timestamp), ff
        }
        if (mf(this._data)) {
          const ff = new Vf(this._data.clone());
          return ff.setTimestamp(this.timestamp), ff
        }
        return new Vf({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(ff) || ff < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(tf) || tf < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (ff > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (tf > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (tf < ff) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const If = tf - ff,
          bf = jf(this.format);
        let ef;
        if (Rf(this.format)) {
          const tf = If * bf;
          if (ef = new Uint8Array(tf * this.numberOfChannels), If > 0)
            for (let bf = 0; bf < this.numberOfChannels; bf++) this.copyTo(ef.subarray(bf * tf, (bf + 1) * tf), {
              planeIndex: bf,
              format: this.format,
              frameOffset: ff,
              frameCount: If
            })
        } else ef = new Uint8Array(If * this.numberOfChannels * bf), If > 0 && this.copyTo(ef, {
          planeIndex: 0,
          format: this.format,
          frameOffset: ff,
          frameCount: If
        });
        return new Vf({
          data: ef,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + ff / this.sampleRate
        })
      }
      close() {
        this._closed || (df?.unregister(this), this._data instanceof Sf ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : mf(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof Sf ? this._createAudioDataFromData() : mf(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (Rf(this.format)) {
          const ff = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            tf = new ArrayBuffer(ff * this.numberOfChannels);
          for (let If = 0; If < this.numberOfChannels; If++) this.copyTo(new Uint8Array(tf, If * ff, ff), {
            planeIndex: If,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: tf
          })
        } {
          const ff = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(ff, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: ff
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const ff = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          tf = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let If = 0; If < this.numberOfChannels; If++) this.copyTo(tf, {
          planeIndex: If,
          format: "f32-planar"
        }), ff.copyToChannel(tf, If);
        return ff
      }
      setTimestamp(ff) {
        if (!Number.isFinite(ff)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = ff
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(ff, tf) {
        if (!(ff instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const If = ff.numberOfChannels,
          bf = ff.sampleRate,
          ef = ff.length,
          Lf = Math.floor(24e4 / If);
        let nf = 0,
          Ef = ef;
        for (; Ef > 0;) {
          const ef = Math.min(Lf, Ef),
            af = new Float32Array(If * ef);
          for (let tf = 0; tf < If; tf++) ff.copyFromChannel(af.subarray(tf * ef, (tf + 1) * ef), tf, nf);
          yield new Vf({
            format: "f32-planar",
            sampleRate: bf,
            numberOfFrames: ef,
            numberOfChannels: If,
            timestamp: tf + nf / bf,
            data: af
          }), nf += ef, Ef -= ef
        }
      }
      static fromAudioBuffer(ff, tf) {
        if (!(ff instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const If = ff.numberOfChannels,
          bf = ff.sampleRate,
          ef = ff.length,
          Lf = Math.floor(24e4 / If);
        let nf = 0,
          Ef = ef;
        const af = [];
        for (; Ef > 0;) {
          const ef = Math.min(Lf, Ef),
            df = new Float32Array(If * ef);
          for (let tf = 0; tf < If; tf++) ff.copyFromChannel(df.subarray(tf * ef, (tf + 1) * ef), tf, nf);
          const sf = new Vf({
            format: "f32-planar",
            sampleRate: bf,
            numberOfFrames: ef,
            numberOfChannels: If,
            timestamp: tf + nf / bf,
            data: df
          });
          af.push(sf), nf += ef, Ef -= ef
        }
        return af
      }
    }
    const jf = ff => {
        switch (ff) {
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
      Rf = ff => {
        switch (ff) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      Pf = ff => {
        switch (ff) {
          case "u8":
          case "u8-planar":
            return (ff, tf) => (ff.getUint8(tf) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (ff, tf) => ff.getInt16(tf, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (ff, tf) => ff.getInt32(tf, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (ff, tf) => ff.getFloat32(tf, !0)
        }
      },
      yf = ff => {
        switch (ff) {
          case "u8":
          case "u8-planar":
            return (ff, tf, If) => ff.setUint8(tf, (0, bf.Z)(Math.round(128 * If) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (ff, tf, If) => ff.setInt16(tf, (0, bf.Z)(Math.round(32768 * If), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (ff, tf, If) => ff.setInt32(tf, (0, bf.Z)(Math.round(2147483648 * If), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (ff, tf, If) => ff.setFloat32(tf, If, !0)
        }
      },
      mf = ff => "undefined" !== typeof AudioData && ff instanceof AudioData,
      hf = ff => {
        switch (ff) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return ff
        }
      },
      vf = (ff, tf, If, ef, Lf, nf, Ef, af) => {
        const df = Pf(If),
          sf = yf(ef),
          Df = jf(If),
          zf = jf(ef),
          uf = Rf(If);
        if (Rf(ef))
          if (uf) {
            const ef = new ArrayBuffer(af * Df),
              Lf = (0, bf.qd)(ef);
            ff.copyTo(ef, {
              planeIndex: nf,
              frameOffset: Ef,
              frameCount: af,
              format: If
            });
            for (let ff = 0; ff < af; ff++) {
              sf(tf, ff * zf, df(Lf, ff * Df))
            }
          } else {
            const ef = new ArrayBuffer(af * Lf * Df),
              uf = (0, bf.qd)(ef);
            ff.copyTo(ef, {
              planeIndex: 0,
              frameOffset: Ef,
              frameCount: af,
              format: If
            });
            for (let ff = 0; ff < af; ff++) {
              sf(tf, ff * zf, df(uf, (ff * Lf + nf) * Df))
            }
          }
        else if (uf) {
          const ef = new ArrayBuffer(af * Df),
            nf = (0, bf.qd)(ef);
          for (let bf = 0; bf < Lf; bf++) {
            ff.copyTo(ef, {
              planeIndex: bf,
              frameOffset: Ef,
              frameCount: af,
              format: If
            });
            for (let ff = 0; ff < af; ff++) {
              sf(tf, (ff * Lf + bf) * zf, df(nf, ff * Df))
            }
          }
        } else {
          const ef = new ArrayBuffer(af * Lf * Df),
            nf = (0, bf.qd)(ef);
          ff.copyTo(ef, {
            planeIndex: 0,
            frameOffset: Ef,
            frameCount: af,
            format: If
          });
          for (let ff = 0; ff < af; ff++)
            for (let If = 0; If < Lf; If++) {
              const bf = ff * Lf + If;
              sf(tf, bf * zf, df(nf, bf * Df))
            }
        }
      },
      Nf = (ff, tf) => {
        const If = ff.allocationSize({
            format: tf,
            planeIndex: 0
          }),
          bf = new ArrayBuffer(If);
        return ff.copyTo(bf, {
          format: tf,
          planeIndex: 0
        }), new Vf({
          data: bf,
          format: tf,
          numberOfChannels: ff.numberOfChannels,
          sampleRate: ff.sampleRate,
          timestamp: ff.timestamp,
          duration: ff.duration
        })
      }
  },
  41010: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf,
      d: () => df,
      g: () => Lf,
      h: () => af
    });
    const bf = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      ef = /^WEBVTT(.|\n)*?\n{2}/,
      Lf = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class nf {
      constructor(ff) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = ff
      }
      parse(ff) {
        let tf;
        if (ff = ff.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), bf.lastIndex = 0, !this.preambleText) {
          if (!ef.test(ff)) throw new Error("WebVTT preamble incorrect.");
          tf = bf.exec(ff);
          const If = ff.slice(0, tf?.index ?? ff.length).trimEnd();
          if (!If) throw new Error("No WebVTT preamble provided.");
          this.preambleText = If, tf && (ff = ff.slice(tf.index), bf.lastIndex = 0)
        }
        for (; tf = bf.exec(ff);) {
          const If = ff.slice(0, tf.index),
            ef = tf[1],
            Lf = tf.index + tf[0].length,
            nf = ff.indexOf("\n", Lf) + 1,
            Ef = ff.slice(Lf, nf).trim();
          let df = ff.indexOf("\n\n", Lf); - 1 === df && (df = ff.length);
          const sf = af(tf[2]),
            Df = af(tf[3]) - sf,
            zf = ff.slice(nf, df).trim();
          ff = ff.slice(df).trimStart(), bf.lastIndex = 0;
          const uf = {
              timestamp: sf / 1e3,
              duration: Df / 1e3,
              text: zf,
              identifier: ef,
              settings: Ef,
              notes: If
            },
            Xf = {};
          this.preambleEmitted || (Xf.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(uf, Xf)
        }
      }
    }
    const Ef = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      af = ff => {
        const tf = Ef.exec(ff);
        if (!tf) throw new Error("Expected match.");
        return 36e5 * Number(tf[1] || "0") + 6e4 * Number(tf[2]) + 1e3 * Number(tf[3]) + Number(tf[4])
      },
      df = ff => {
        const tf = Math.floor(ff / 36e5),
          If = Math.floor(ff % 36e5 / 6e4),
          bf = Math.floor(ff % 6e4 / 1e3),
          ef = ff % 1e3;
        return tf.toString().padStart(2, "0") + ":" + If.toString().padStart(2, "0") + ":" + bf.toString().padStart(2, "0") + "." + ef.toString().padStart(3, "0")
      }
  },
  41021: (ff, tf, If) => {
    var bf;
    If.d(tf, {
      b: () => df,
      c: () => sf,
      d: () => zf,
      h: () => nf
    });
    var ef = If(41026),
      Lf = If(40964);
    "undefined" !== typeof(bf || (bf = If.t(ef, 2))) && (bf || (bf = If.t(ef, 2)));
    class nf extends Lf.l {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(ff) {
        !1 !== this._monotonicity && (this._monotonicity = ff)
      }
      _dispatchWrite(ff, tf) {
        this.onwrite?.(ff, tf), this._emit("write", {
          start: ff,
          end: tf
        })
      }
      slice(ff) {
        if (!Number.isInteger(ff) || ff < 0) throw new TypeError("offset must be a non-negative integer.");
        return new Df(this, ff)
      }
    }
    const Ef = 65536,
      af = 2 ** 32;
    class df extends nf {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !ff || "object" !== typeof ff) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== ff.onFinalize && "function" !== typeof ff.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = ff, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(Ef, {
            maxByteLength: af
          })
        } catch {
          this._buffer = new ArrayBuffer(Ef), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(Ef);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(ff) {
        let tf = this._buffer.byteLength;
        for (; tf < ff;) tf *= 2;
        if (tf !== this._buffer.byteLength) {
          if (tf > af) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(tf);
          else {
            const ff = new ArrayBuffer(tf),
              If = new Uint8Array(ff);
            If.set(this._bytes, 0), this._buffer = ff, this._bytes = If
          }
        }
      }
      _start() {}
      _write(ff, tf) {
        this._ensureSize(tf + ff.byteLength), this._bytes.set(ff, tf), this._maxPos = Math.max(this._maxPos, tf + ff.byteLength), this._dispatchWrite(tf, tf + ff.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(ff, tf) {
        return this._bytes.slice(ff, tf)
      }
    }
    class sf extends nf {
      _start() {}
      _write(ff, tf) {
        this._dispatchWrite(tf, tf + ff.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class Df extends nf {
      constructor(ff, tf) {
        super(), this._baseTarget = ff, this._offset = tf
      }
      _start() {}
      _write(ff, tf) {
        this._baseTarget._write(ff, this._offset + tf), this._dispatchWrite(tf, tf + ff.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(ff) {
        super._setMonotonicity(ff), this._baseTarget._setMonotonicity(ff)
      }
    }
    class zf {
      constructor(ff, tf) {
        if (this.rootPath = ff, this.getTarget = tf, "string" !== typeof ff) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof tf) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  41007: (ff, tf, If) => {
    If.d(tf, {
      d: () => bf
    });
    const bf = "Mediabunny v1.61.3"
  },
  41015: (ff, tf, If) => {
    If.d(tf, {
      e: () => ef
    });
    var bf = If(40964);
    class ef {
      constructor(ff, tf) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, ff._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = ff, ff._setMonotonicity(tf), ff._writerAcquired = !0
      }
      start() {
        (0, bf.R)(!this.started), this.target._start(), this.started = !0
      }
      write(ff) {
        (0, bf.R)(this.started && !this.finalized), this.maybeTrackWrites(ff), this.target._write(ff, this.pos), this.pos += ff.byteLength
      }
      seek(ff) {
        this.pos = ff
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, bf.R)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, bf.R)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(ff) {
        if (!this.trackedWrites) return;
        let tf = this.getPos();
        if (tf < this.trackedStart) {
          if (tf + ff.byteLength <= this.trackedStart) return;
          ff = ff.subarray(this.trackedStart - tf), tf = 0
        }
        const If = tf + ff.byteLength - this.trackedStart;
        let bf = this.trackedWrites.byteLength;
        for (; bf < If;) bf *= 2;
        if (bf !== this.trackedWrites.byteLength) {
          const ff = new Uint8Array(bf);
          ff.set(this.trackedWrites, 0), this.trackedWrites = ff
        }
        this.trackedWrites.set(ff, tf - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, tf + ff.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const ff = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, ff
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);