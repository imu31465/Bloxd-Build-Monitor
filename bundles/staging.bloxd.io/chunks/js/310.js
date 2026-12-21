/*! For license information please see dgk76.310.f6a59e1d.chunk.js.LICENSE.txt */
export const id = 310;
export const ids = [310];
export const modules = {
  42637: (kk, Rk, jk) => {
    function rk() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function Yk(kk) {
      return kk instanceof Uint8Array && (!rk() || !Buffer.isBuffer(kk))
    }

    function Qk(kk) {
      return kk instanceof ArrayBuffer
    }

    function wk(kk) {
      return !!rk() && Buffer.isBuffer(kk)
    }
    var Tk = jk(42642).d,
      ck = jk(42649).c,
      yk = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    Rk.b = function(kk) {
      if (!Yk(kk) && !Qk(kk) && !wk(kk)) throw new TypeError(yk);
      var Rk = !1,
        jk = !1;
      Yk(kk) ? Rk = !0 : Qk(kk) && (jk = !0, kk = new Uint8Array(kk));
      var rk, Tk, Uk, Ak = new ck(kk),
        Ck = Ak.maxCompressedLength();
      if (Rk ? (rk = new Uint8Array(Ck), Uk = Ak.compressToBuffer(rk)) : jk ? (rk = new ArrayBuffer(Ck), Tk = new Uint8Array(rk), Uk = Ak.compressToBuffer(Tk)) : (rk = Buffer.alloc(Ck), Uk = Ak.compressToBuffer(rk)), !rk.slice) {
        var Ek = new Uint8Array(Array.prototype.slice.call(rk, 0, Uk));
        if (Rk) return Ek;
        if (jk) return Ek.buffer;
        throw new Error("Not implemented")
      }
      return rk.slice(0, Uk)
    }
  },
  42649: (kk, Rk) => {
    var jk = new Array(15);

    function rk(kk, Rk) {
      return 506832829 * kk >>> Rk
    }

    function Yk(kk, Rk) {
      return kk[Rk] + (kk[Rk + 1] << 8) + (kk[Rk + 2] << 16) + (kk[Rk + 3] << 24)
    }

    function Qk(kk, Rk, jk) {
      return kk[Rk] === kk[jk] && kk[Rk + 1] === kk[jk + 1] && kk[Rk + 2] === kk[jk + 2] && kk[Rk + 3] === kk[jk + 3]
    }

    function wk(kk, Rk, jk, rk, Yk) {
      return jk <= 60 ? (rk[Yk] = jk - 1 << 2, Yk += 1) : jk < 256 ? (rk[Yk] = 240, rk[Yk + 1] = jk - 1, Yk += 2) : (rk[Yk] = 244, rk[Yk + 1] = jk - 1 & 255, rk[Yk + 2] = jk - 1 >>> 8, Yk += 3),
        function(kk, Rk, jk, rk, Yk) {
          var Qk;
          for (Qk = 0; Qk < Yk; Qk++) jk[rk + Qk] = kk[Rk + Qk]
        }(kk, Rk, rk, Yk, jk), Yk + jk
    }

    function Tk(kk, Rk, jk, rk) {
      return rk < 12 && jk < 2048 ? (kk[Rk] = 1 + (rk - 4 << 2) + (jk >>> 8 << 5), kk[Rk + 1] = 255 & jk, Rk + 2) : (kk[Rk] = 2 + (rk - 1 << 2), kk[Rk + 1] = 255 & jk, kk[Rk + 2] = jk >>> 8, Rk + 3)
    }

    function ck(kk, Rk, jk, rk) {
      for (; rk >= 68;) Rk = Tk(kk, Rk, jk, 64), rk -= 64;
      return rk > 64 && (Rk = Tk(kk, Rk, jk, 60), rk -= 60), Tk(kk, Rk, jk, rk)
    }

    function yk(kk, Rk, Tk, yk, Uk) {
      for (var Ak = 1; 1 << Ak <= Tk && Ak <= 14;) Ak += 1;
      var Ck = 32 - (Ak -= 1);
      "undefined" === typeof jk[Ak] && (jk[Ak] = new Uint16Array(1 << Ak));
      var Ek, Gk = jk[Ak];
      for (Ek = 0; Ek < Gk.length; Ek++) Gk[Ek] = 0;
      var Lk, Dk, bk, Bk, Ik, dk, lk, Sk, qk, nk, Kk = Rk + Tk,
        ak = Rk,
        pk = Rk,
        zk = !0;
      if (Tk >= 15)
        for (Lk = Kk - 15, bk = rk(Yk(kk, Rk += 1), Ck); zk;) {
          dk = 32, Bk = Rk;
          do {
            if (Dk = bk, lk = dk >>> 5, dk += 1, Bk = (Rk = Bk) + lk, Rk > Lk) {
              zk = !1;
              break
            }
            bk = rk(Yk(kk, Bk), Ck), Ik = ak + Gk[Dk], Gk[Dk] = Rk - ak
          } while (!Qk(kk, Rk, Ik));
          if (!zk) break;
          Uk = wk(kk, pk, Rk - pk, yk, Uk);
          do {
            for (Sk = Rk, qk = 4; Rk + qk < Kk && kk[Rk + qk] === kk[Ik + qk];) qk += 1;
            if (Rk += qk, Uk = ck(yk, Uk, Sk - Ik, qk), pk = Rk, Rk >= Lk) {
              zk = !1;
              break
            }
            Gk[rk(Yk(kk, Rk - 1), Ck)] = Rk - 1 - ak, Ik = ak + Gk[nk = rk(Yk(kk, Rk), Ck)], Gk[nk] = Rk - ak
          } while (Qk(kk, Rk, Ik));
          if (!zk) break;
          bk = rk(Yk(kk, Rk += 1), Ck)
        }
      return pk < Kk && (Uk = wk(kk, pk, Kk - pk, yk, Uk)), Uk
    }

    function Uk(kk) {
      this.array = kk
    }
    Uk.prototype.maxCompressedLength = function() {
      var kk = this.array.length;
      return 32 + kk + Math.floor(kk / 6)
    }, Uk.prototype.compressToBuffer = function(kk) {
      var Rk, jk = this.array,
        rk = jk.length,
        Yk = 0,
        Qk = 0;
      for (Qk = function(kk, Rk, jk) {
          do {
            Rk[jk] = 127 & kk, (kk >>>= 7) > 0 && (Rk[jk] += 128), jk += 1
          } while (kk > 0);
          return jk
        }(rk, kk, Qk); Yk < rk;) Qk = yk(jk, Yk, Rk = Math.min(rk - Yk, 65536), kk, Qk), Yk += Rk;
      return Qk
    }, Rk.c = Uk
  },
  42642: (kk, Rk) => {
    var jk = [0, 255, 65535, 16777215, 4294967295];

    function rk(kk, Rk, jk, rk, Yk) {
      var Qk;
      for (Qk = 0; Qk < Yk; Qk++) jk[rk + Qk] = kk[Rk + Qk]
    }

    function Yk(kk, Rk, jk, rk) {
      var Yk;
      for (Yk = 0; Yk < rk; Yk++) kk[Rk + Yk] = kk[Rk - jk + Yk]
    }

    function Qk(kk) {
      this.array = kk, this.pos = 0
    }
    Qk.prototype.readUncompressedLength = function() {
      for (var kk, Rk, jk = 0, rk = 0; rk < 32 && this.pos < this.array.length;) {
        if (kk = this.array[this.pos], this.pos += 1, (Rk = 127 & kk) << rk >>> rk !== Rk) return -1;
        if (jk |= Rk << rk, kk < 128) return jk;
        rk += 7
      }
      return -1
    }, Qk.prototype.uncompressToBuffer = function(kk) {
      for (var Rk, Qk, wk, Tk, ck = this.array, yk = ck.length, Uk = this.pos, Ak = 0; Uk < ck.length;)
        if (Rk = ck[Uk], Uk += 1, 0 === (3 & Rk)) {
          if ((Qk = 1 + (Rk >>> 2)) > 60) {
            if (Uk + 3 >= yk) return !1;
            wk = Qk - 60, Qk = 1 + ((Qk = ck[Uk] + (ck[Uk + 1] << 8) + (ck[Uk + 2] << 16) + (ck[Uk + 3] << 24)) & jk[wk]), Uk += wk
          }
          if (Uk + Qk > yk) return !1;
          rk(ck, Uk, kk, Ak, Qk), Uk += Qk, Ak += Qk
        } else {
          switch (3 & Rk) {
            case 1:
              Qk = 4 + (Rk >>> 2 & 7), Tk = ck[Uk] + (Rk >>> 5 << 8), Uk += 1;
              break;
            case 2:
              if (Uk + 1 >= yk) return !1;
              Qk = 1 + (Rk >>> 2), Tk = ck[Uk] + (ck[Uk + 1] << 8), Uk += 2;
              break;
            case 3:
              if (Uk + 3 >= yk) return !1;
              Qk = 1 + (Rk >>> 2), Tk = ck[Uk] + (ck[Uk + 1] << 8) + (ck[Uk + 2] << 16) + (ck[Uk + 3] << 24), Uk += 4
          }
          if (0 === Tk || Tk > Ak) return !1;
          Yk(kk, Ak, Tk, Qk), Ak += Qk
        } return !0
    }, Rk.d = Qk
  },
  41346: kk => {
    kk.exports = function(kk, Rk, jk, rk) {
      var Yk = self || window;
      try {
        try {
          var Qk;
          try {
            Qk = new Yk.Blob([kk])
          } catch (yk) {
            (Qk = new(Yk.BlobBuilder || Yk.WebKitBlobBuilder || Yk.MozBlobBuilder || Yk.MSBlobBuilder)).append(kk), Qk = Qk.getBlob()
          }
          var wk = Yk.URL || Yk.webkitURL,
            Tk = wk.createObjectURL(Qk),
            ck = new Yk[Rk](Tk, jk);
          return wk.revokeObjectURL(Tk), ck
        } catch (yk) {
          return new Yk[Rk]("data:application/javascript,".concat(encodeURIComponent(kk)), jk)
        }
      } catch (yk) {
        if (!rk) throw Error("Inline worker is not supported");
        return new Yk[Rk](rk, jk)
      }
    }
  },
  42808: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk,
      d: () => Yk,
      e: () => yk,
      h: () => Ek,
      k: () => wk,
      o: () => Gk
    });
    var rk = jk(42810);
    const Yk = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      Qk = [-1, 1, 2, 3, 4, 5, 6, 8],
      wk = kk => {
        if (!kk || kk.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const Rk = new rk.b(kk),
          jk = Tk(Rk),
          {
            frequencyIndex: Yk,
            sampleRate: wk
          } = ck(Rk),
          yk = Rk.readBits(4);
        let Uk = null;
        yk >= 1 && yk <= 7 && (Uk = Qk[yk]);
        let Ak = jk,
          Ck = !1,
          Ek = wk;
        if (5 === jk || 29 === jk) Ck = 29 === jk, Ek = ck(Rk).sampleRate, Ak = Tk(Rk), 22 === Ak && Rk.skipBits(4);
        else
          for (; Rk.getBitsLeft() > 15;) {
            const kk = Rk.pos;
            if (695 === Rk.readBits(11)) {
              5 === Tk(Rk) && Rk.readBits(1) && (Ek = ck(Rk).sampleRate, Rk.getBitsLeft() > 11 && 1352 === Rk.readBits(11) && (Ck = !!Rk.readBits(1)));
              break
            }
            Rk.pos = kk + 1
          }
        return null !== Uk && Uk > 1 && (Ck = !1), {
          objectType: jk,
          coreObjectType: Ak,
          frequencyIndex: Yk,
          channelConfiguration: yk,
          outputSampleRate: Ek,
          outputNumberOfChannels: Ck && 1 === Uk ? 2 : Uk
        }
      },
      Tk = kk => {
        const Rk = kk.readBits(5);
        return 31 === Rk ? 32 + kk.readBits(6) : Rk
      },
      ck = kk => {
        const Rk = kk.readBits(4);
        return 15 === Rk ? {
          frequencyIndex: Rk,
          sampleRate: kk.readBits(24)
        } : {
          frequencyIndex: Rk,
          sampleRate: Rk < Yk.length ? Yk[Rk] : null
        }
      },
      yk = kk => {
        const Rk = 5 === kk.objectType || 29 === kk.objectType,
          jk = 29 === kk.objectType,
          Yk = Rk ? kk.outputSampleRate / 2 : kk.outputSampleRate,
          wk = jk ? 1 : kk.outputNumberOfChannels,
          Tk = Qk.indexOf(wk);
        if (-1 === Tk) throw new TypeError(`Unsupported number of channels: ${kk.outputNumberOfChannels}`);
        let ck = 16;
        kk.objectType >= 32 && (ck += 6), 15 === Ck(Yk) && (ck += 24), Rk && (ck += 9, 15 === Ck(kk.outputSampleRate) && (ck += 24));
        const yk = Math.ceil(ck / 8),
          Ek = new Uint8Array(yk),
          Gk = new rk.b(Ek);
        return Uk(Gk, kk.objectType), Ak(Gk, Yk), Gk.writeBits(4, Tk), Rk && (Ak(Gk, kk.outputSampleRate), Uk(Gk, 2)), Gk.writeBits(3, 0), Ek
      },
      Uk = (kk, Rk) => {
        Rk < 32 ? kk.writeBits(5, Rk) : (kk.writeBits(5, 31), kk.writeBits(6, Rk - 32))
      },
      Ak = (kk, Rk) => {
        const jk = Ck(Rk);
        kk.writeBits(4, jk), 15 === jk && kk.writeBits(24, Rk)
      },
      Ck = kk => {
        const Rk = Yk.indexOf(kk);
        return -1 === Rk ? 15 : Rk
      },
      Ek = kk => {
        const Rk = new Uint8Array(7),
          jk = new rk.b(Rk),
          {
            coreObjectType: Yk,
            frequencyIndex: Qk,
            channelConfiguration: wk
          } = kk,
          Tk = Yk - 1;
        return jk.writeBits(12, 4095), jk.writeBits(1, 0), jk.writeBits(2, 0), jk.writeBits(1, 1), jk.writeBits(2, Tk), jk.writeBits(4, Qk), jk.writeBits(1, 0), jk.writeBits(3, wk), jk.writeBits(1, 0), jk.writeBits(1, 0), jk.writeBits(1, 0), jk.writeBits(1, 0), jk.skipBits(13), jk.writeBits(11, 2047), jk.writeBits(2, 0), {
          header: Rk,
          bitstream: jk
        }
      },
      Gk = (kk, Rk) => {
        kk.pos = 30, kk.writeBits(13, Rk)
      }
  },
  42810: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => rk
    });
    class rk {
      constructor(kk) {
        this.bytes = kk, this.pos = 0
      }
      seekToByte(kk) {
        this.pos = 8 * kk
      }
      readBit() {
        const kk = Math.floor(this.pos / 8),
          Rk = this.bytes[kk] ?? 0,
          jk = 7 - (7 & this.pos),
          rk = (Rk & 1 << jk) >> jk;
        return this.pos++, rk
      }
      readBits(kk) {
        if (1 === kk) return this.readBit();
        let Rk = 0;
        for (let jk = 0; jk < kk; jk++) Rk <<= 1, Rk |= this.readBit();
        return Rk
      }
      writeBits(kk, Rk) {
        const jk = this.pos + kk;
        for (let rk = this.pos; rk < jk; rk++) {
          const kk = Math.floor(rk / 8);
          let Yk = this.bytes[kk];
          const Qk = 7 - (7 & rk);
          Yk &= ~(1 << Qk), Yk |= (Rk & 1 << jk - rk - 1) >> jk - rk - 1 << Qk, this.bytes[kk] = Yk
        }
        this.pos = jk
      }
      copyBits(kk, Rk) {
        let jk = 0;
        for (; jk < kk - 7; jk += 8) this.writeBits(8, Rk.readBits(8));
        const rk = kk - jk;
        rk > 0 && this.writeBits(rk, Rk.readBits(rk))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const kk = this.pos / 8,
          Rk = this.bytes[kk] ?? 0;
        return this.pos += 8, Rk
      }
      skipBits(kk) {
        this.pos += kk
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const kk = new rk(this.bytes);
        return kk.pos = this.pos, kk
      }
    }
  },
  42825: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => kR,
      g: () => ck,
      k: () => RR,
      n: () => Wk,
      r: () => yk,
      t: () => uk,
      v: () => LR,
      y: () => bk,
      C: () => Bk,
      E: () => Ok,
      G: () => lk,
      K: () => Nk,
      O: () => ek,
      V: () => sk,
      S: () => Ik,
      X: () => pk,
      _: () => Gk,
      bb: () => ak,
      eb: () => ik,
      gb: () => Ck,
      hb: () => Ek,
      lb: () => Mk,
      mb: () => CR,
      qb: () => rR,
      rb: () => gk,
      tb: () => Pk,
      xb: () => hk,
      zb: () => dk,
      Ab: () => Jk
    });
    var rk = jk(42817),
      Yk = jk(42794),
      Qk = jk(42833);
    const wk = [48e3, 44100, 32e3],
      Tk = [24e3, 22050, 16e3];
    var ck, yk, Uk = jk(42810),
      Ak = jk(42838);
    ! function(kk) {
      kk[kk.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", kk[kk.SLICE_DPA = 2] = "SLICE_DPA", kk[kk.SLICE_DPB = 3] = "SLICE_DPB", kk[kk.SLICE_DPC = 4] = "SLICE_DPC", kk[kk.IDR = 5] = "IDR", kk[kk.SEI = 6] = "SEI", kk[kk.SPS = 7] = "SPS", kk[kk.PPS = 8] = "PPS", kk[kk.AUD = 9] = "AUD", kk[kk.SPS_EXT = 13] = "SPS_EXT"
    }(ck || (ck = {})),
    function(kk) {
      kk[kk.RASL_N = 8] = "RASL_N", kk[kk.RASL_R = 9] = "RASL_R", kk[kk.BLA_W_LP = 16] = "BLA_W_LP", kk[kk.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", kk[kk.VPS_NUT = 32] = "VPS_NUT", kk[kk.SPS_NUT = 33] = "SPS_NUT", kk[kk.PPS_NUT = 34] = "PPS_NUT", kk[kk.AUD_NUT = 35] = "AUD_NUT", kk[kk.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", kk[kk.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(yk || (yk = {}));
    const Ck = function*(kk) {
        let Rk = 0,
          jk = -1;
        for (; Rk < kk.length - 2;) {
          const rk = kk.indexOf(0, Rk);
          if (-1 === rk || rk >= kk.length - 2) break;
          Rk = rk;
          let Yk = 0;
          Rk + 3 < kk.length && 0 === kk[Rk + 1] && 0 === kk[Rk + 2] && 1 === kk[Rk + 3] ? Yk = 4 : 0 === kk[Rk + 1] && 1 === kk[Rk + 2] && (Yk = 3), 0 !== Yk ? (-1 !== jk && Rk > jk && (yield {
            offset: jk,
            length: Rk - jk
          }), jk = Rk + Yk, Rk = jk) : Rk++
        } - 1 !== jk && jk < kk.length && (yield {
          offset: jk,
          length: kk.length - jk
        })
      },
      Ek = function*(kk, Rk) {
        let jk = 0;
        const rk = new DataView(kk.buffer, kk.byteOffset, kk.byteLength);
        for (; jk + Rk <= kk.length;) {
          let kk;
          1 === Rk ? kk = rk.getUint8(jk) : 2 === Rk ? kk = rk.getUint16(jk, !1) : 3 === Rk ? kk = (0, Yk.wb)(rk, jk, !1) : ((0, Yk.O)(4 === Rk), kk = rk.getUint32(jk, !1)), jk += Rk, yield {
            offset: jk,
            length: kk
          }, jk += kk
        }
      },
      Gk = kk => 31 & kk,
      Lk = kk => {
        const Rk = [],
          jk = kk.length;
        for (let rk = 0; rk < jk; rk++) rk + 2 < jk && 0 === kk[rk] && 0 === kk[rk + 1] && 3 === kk[rk + 2] ? (Rk.push(0, 0), rk += 2) : Rk.push(kk[rk]);
        return new Uint8Array(Rk)
      },
      Dk = new Uint8Array([0, 0, 0, 1]),
      bk = kk => {
        const Rk = kk.reduce(((kk, Rk) => kk + Dk.byteLength + Rk.byteLength), 0),
          jk = new Uint8Array(Rk);
        let rk = 0;
        for (const Yk of kk) jk.set(Dk, rk), rk += Dk.byteLength, jk.set(Yk, rk), rk += Yk.byteLength;
        return jk
      },
      Bk = (kk, Rk) => {
        const jk = kk.reduce(((kk, jk) => kk + Rk + jk.byteLength), 0),
          rk = new Uint8Array(jk);
        let Qk = 0;
        for (const wk of kk) {
          const kk = new DataView(rk.buffer, rk.byteOffset, rk.byteLength);
          switch (Rk) {
            case 1:
              kk.setUint8(Qk, wk.byteLength);
              break;
            case 2:
              kk.setUint16(Qk, wk.byteLength, !1);
              break;
            case 3:
              (0, Yk.ad)(kk, Qk, wk.byteLength, !1);
              break;
            case 4:
              kk.setUint32(Qk, wk.byteLength, !1)
          }
          Qk += Rk, rk.set(wk, Qk), Qk += wk.byteLength
        }
        return rk
      },
      Ik = kk => {
        try {
          const Rk = [],
            jk = [],
            rk = [];
          for (const Yk of Ck(kk)) {
            const Qk = kk.subarray(Yk.offset, Yk.offset + Yk.length),
              wk = Gk(Qk[0]);
            wk === ck.SPS ? Rk.push(Qk) : wk === ck.PPS ? jk.push(Qk) : wk === ck.SPS_EXT && rk.push(Qk)
          }
          if (0 === Rk.length) return null;
          if (0 === jk.length) return null;
          const Qk = Rk[0],
            wk = qk(Qk);
          (0, Yk.O)(null !== wk);
          const Tk = 100 === wk.profileIdc || 110 === wk.profileIdc || 122 === wk.profileIdc || 144 === wk.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: wk.profileIdc,
            profileCompatibility: wk.constraintFlags,
            avcLevelIndication: wk.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: Rk,
            pictureParameterSets: jk,
            chromaFormat: Tk ? wk.chromaFormatIdc : null,
            bitDepthLumaMinus8: Tk ? wk.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: Tk ? wk.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: Tk ? rk : null
          }
        } catch (Rk) {
          return Qk.b._error("Error building AVC Decoder Configuration Record:", Rk), null
        }
      },
      dk = kk => {
        const Rk = [];
        Rk.push(kk.configurationVersion), Rk.push(kk.avcProfileIndication), Rk.push(kk.profileCompatibility), Rk.push(kk.avcLevelIndication), Rk.push(252 | 3 & kk.lengthSizeMinusOne), Rk.push(224 | 31 & kk.sequenceParameterSets.length);
        for (const jk of kk.sequenceParameterSets) {
          const kk = jk.byteLength;
          Rk.push(kk >> 8), Rk.push(255 & kk);
          for (let rk = 0; rk < kk; rk++) Rk.push(jk[rk])
        }
        Rk.push(kk.pictureParameterSets.length);
        for (const jk of kk.pictureParameterSets) {
          const kk = jk.byteLength;
          Rk.push(kk >> 8), Rk.push(255 & kk);
          for (let rk = 0; rk < kk; rk++) Rk.push(jk[rk])
        }
        if ((100 === kk.avcProfileIndication || 110 === kk.avcProfileIndication || 122 === kk.avcProfileIndication || 144 === kk.avcProfileIndication) && null !== kk.chromaFormat) {
          (0, Yk.O)(null !== kk.bitDepthLumaMinus8), (0, Yk.O)(null !== kk.bitDepthChromaMinus8), (0, Yk.O)(null !== kk.sequenceParameterSetExt), Rk.push(252 | 3 & kk.chromaFormat), Rk.push(248 | 7 & kk.bitDepthLumaMinus8), Rk.push(248 | 7 & kk.bitDepthChromaMinus8), Rk.push(kk.sequenceParameterSetExt.length);
          for (const jk of kk.sequenceParameterSetExt) {
            const kk = jk.byteLength;
            Rk.push(kk >> 8), Rk.push(255 & kk);
            for (let rk = 0; rk < kk; rk++) Rk.push(jk[rk])
          }
        }
        return new Uint8Array(Rk)
      },
      lk = kk => {
        try {
          const Rk = (0, Yk.nd)(kk);
          let jk = 0;
          const rk = Rk.getUint8(jk++),
            Qk = Rk.getUint8(jk++),
            wk = Rk.getUint8(jk++),
            Tk = Rk.getUint8(jk++),
            ck = 3 & Rk.getUint8(jk++),
            yk = 31 & Rk.getUint8(jk++),
            Uk = [];
          for (let Yk = 0; Yk < yk; Yk++) {
            const rk = Rk.getUint16(jk, !1);
            jk += 2, Uk.push(kk.subarray(jk, jk + rk)), jk += rk
          }
          const Ak = Rk.getUint8(jk++),
            Ck = [];
          for (let Yk = 0; Yk < Ak; Yk++) {
            const rk = Rk.getUint16(jk, !1);
            jk += 2, Ck.push(kk.subarray(jk, jk + rk)), jk += rk
          }
          const Ek = {
            configurationVersion: rk,
            avcProfileIndication: Qk,
            profileCompatibility: wk,
            avcLevelIndication: Tk,
            lengthSizeMinusOne: ck,
            sequenceParameterSets: Uk,
            pictureParameterSets: Ck,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === Qk || 110 === Qk || 122 === Qk || 144 === Qk) && jk + 4 <= kk.length) {
            const rk = 3 & Rk.getUint8(jk++),
              Yk = 7 & Rk.getUint8(jk++),
              Qk = 7 & Rk.getUint8(jk++),
              wk = Rk.getUint8(jk++);
            Ek.chromaFormat = rk, Ek.bitDepthLumaMinus8 = Yk, Ek.bitDepthChromaMinus8 = Qk;
            const Tk = [];
            for (let ck = 0; ck < wk; ck++) {
              const rk = Rk.getUint16(jk, !1);
              jk += 2, Tk.push(kk.subarray(jk, jk + rk)), jk += rk
            }
            Ek.sequenceParameterSetExt = Tk
          }
          return Ek
        } catch (Rk) {
          return Qk.b._error("Error deserializing AVC Decoder Configuration Record:", Rk), null
        }
      },
      Sk = {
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
      qk = kk => {
        try {
          const Rk = Lk(kk),
            jk = new Uk.b(Rk);
          jk.skipBits(1), jk.skipBits(2);
          if (7 !== jk.readBits(5)) return null;
          const Qk = jk.readAlignedByte(),
            wk = jk.readAlignedByte(),
            Tk = jk.readAlignedByte();
          (0, Yk.Hc)(jk);
          let ck = 1,
            yk = 0,
            Ak = 0,
            Ck = 0;
          if (100 === Qk || 110 === Qk || 122 === Qk || 244 === Qk || 44 === Qk || 83 === Qk || 86 === Qk || 118 === Qk || 128 === Qk) {
            ck = (0, Yk.Hc)(jk), 3 === ck && (Ck = jk.readBits(1)), yk = (0, Yk.Hc)(jk), Ak = (0, Yk.Hc)(jk), jk.skipBits(1);
            if (jk.readBits(1))
              for (let kk = 0; kk < (3 !== ck ? 8 : 12); kk++) {
                if (jk.readBits(1)) {
                  const Rk = kk < 6 ? 16 : 64;
                  let rk = 8,
                    Qk = 8;
                  for (let kk = 0; kk < Rk; kk++) {
                    if (0 !== Qk) {
                      Qk = (rk + (0, Yk.Kc)(jk) + 256) % 256
                    }
                    rk = 0 === Qk ? rk : Qk
                  }
                }
              }
          }(0, Yk.Hc)(jk);
          const Ek = (0, Yk.Hc)(jk);
          if (0 === Ek)(0, Yk.Hc)(jk);
          else if (1 === Ek) {
            jk.skipBits(1), (0, Yk.Kc)(jk), (0, Yk.Kc)(jk);
            const kk = (0, Yk.Hc)(jk);
            for (let Rk = 0; Rk < kk; Rk++)(0, Yk.Kc)(jk)
          }(0, Yk.Hc)(jk), jk.skipBits(1);
          const Gk = (0, Yk.Hc)(jk),
            Dk = (0, Yk.Hc)(jk),
            bk = 16 * (Gk + 1),
            Bk = 16 * (Dk + 1);
          let Ik = bk,
            dk = Bk;
          const lk = jk.readBits(1);
          lk || jk.skipBits(1), jk.skipBits(1);
          if (jk.readBits(1)) {
            const kk = (0, Yk.Hc)(jk),
              Rk = (0, Yk.Hc)(jk),
              rk = (0, Yk.Hc)(jk),
              Qk = (0, Yk.Hc)(jk);
            let wk, Tk;
            if (0 === (0 === Ck ? ck : 0)) wk = 1, Tk = 2 - lk;
            else {
              wk = 3 === ck ? 1 : 2, Tk = (1 === ck ? 2 : 1) * (2 - lk)
            }
            Ik -= wk * (kk + Rk), dk -= Tk * (rk + Qk)
          }
          let qk = 2,
            Kk = 2,
            ak = 2,
            pk = 0,
            zk = {
              num: 1,
              den: 1
            },
            Fk = null,
            Hk = null,
            Zk = null,
            tk = null;
          const Xk = jk.pos;
          if (jk.readBits(1)) {
            if (jk.readBits(1)) {
              const kk = jk.readBits(8);
              if (255 === kk) zk = {
                num: jk.readBits(16),
                den: jk.readBits(16)
              };
              else {
                const Rk = Sk[kk];
                Rk && (zk = Rk)
              }
            }
            jk.readBits(1) && jk.skipBits(1);
            if (jk.readBits(1)) {
              jk.skipBits(3), pk = jk.readBits(1);
              jk.readBits(1) && (qk = jk.readBits(8), Kk = jk.readBits(8), ak = jk.readBits(8))
            }
            jk.readBits(1) && ((0, Yk.Hc)(jk), (0, Yk.Hc)(jk));
            jk.readBits(1) && (jk.skipBits(32), jk.skipBits(32), jk.skipBits(1));
            const kk = jk.readBits(1);
            kk && nk(jk);
            const Rk = jk.readBits(1);
            Rk && nk(jk), (kk || Rk) && jk.skipBits(1), jk.skipBits(1), Zk = jk.pos, tk = jk.readBits(1), tk && (jk.skipBits(1), (0, Yk.Hc)(jk), (0, Yk.Hc)(jk), (0, Yk.Hc)(jk), (0, Yk.Hc)(jk), Fk = (0, Yk.Hc)(jk), Hk = (0, Yk.Hc)(jk))
          }
          if (null === Fk) {
            (0, Yk.O)(null === Hk);
            if (44 !== Qk && 86 !== Qk && 100 !== Qk && 110 !== Qk && 122 !== Qk && 244 !== Qk || !(16 & wk)) {
              const kk = Gk + 1,
                Rk = (2 - lk) * (Dk + 1),
                jk = rk.e.find((kk => kk.level >= Tk)) ?? (0, Yk.nc)(rk.e),
                Qk = Math.min(Math.floor(jk.maxDpbMbs / (kk * Rk)), 16);
              Fk = Qk, Hk = Qk
            } else Fk = 0, Hk = 0
          }
          return (0, Yk.O)(null !== Hk), {
            emulationUnpreventedBytes: Rk,
            profileIdc: Qk,
            constraintFlags: wk,
            levelIdc: Tk,
            frameMbsOnlyFlag: lk,
            chromaFormatIdc: ck,
            bitDepthLumaMinus8: yk,
            bitDepthChromaMinus8: Ak,
            codedWidth: bk,
            codedHeight: Bk,
            displayWidth: Ik,
            displayHeight: dk,
            pixelAspectRatio: zk,
            colourPrimaries: qk,
            matrixCoefficients: ak,
            transferCharacteristics: Kk,
            fullRangeFlag: pk,
            numReorderFrames: Fk,
            maxDecFrameBuffering: Hk,
            vuiParametersFlagBitOffset: Xk,
            bitstreamRestrictionFlagBitOffset: Zk,
            bitstreamRestrictionFlag: tk
          }
        } catch (Rk) {
          return Qk.b._error("Error parsing AVC SPS:", Rk), null
        }
      },
      nk = kk => {
        const Rk = (0, Yk.Hc)(kk);
        kk.skipBits(4), kk.skipBits(4);
        for (let jk = 0; jk <= Rk; jk++)(0, Yk.Hc)(kk), (0, Yk.Hc)(kk), kk.skipBits(1);
        kk.skipBits(5), kk.skipBits(5), kk.skipBits(5), kk.skipBits(5)
      },
      Kk = (kk, Rk) => {
        if (Rk.description) {
          const jk = 3 & (0, Yk.qd)(Rk.description)[21];
          return Ek(kk, jk + 1)
        }
        return Ck(kk)
      },
      ak = kk => kk >> 1 & 63,
      pk = kk => {
        try {
          const Rk = [],
            jk = [],
            rk = [],
            wk = [];
          for (const Yk of Ck(kk)) {
            const Qk = kk.subarray(Yk.offset, Yk.offset + Yk.length),
              Tk = ak(Qk[0]);
            Tk === yk.VPS_NUT ? Rk.push(Qk) : Tk === yk.SPS_NUT ? jk.push(Qk) : Tk === yk.PPS_NUT ? rk.push(Qk) : Tk !== yk.PREFIX_SEI_NUT && Tk !== yk.SUFFIX_SEI_NUT || wk.push(Qk)
          }
          if (0 === jk.length || 0 === rk.length) return null;
          const Tk = (kk => {
            try {
              const Rk = new Uk.b(Lk(kk));
              Rk.skipBits(16), Rk.readBits(4);
              const jk = Rk.readBits(3),
                rk = Rk.readBits(1),
                {
                  general_profile_space: Qk,
                  general_tier_flag: wk,
                  general_profile_idc: Tk,
                  general_profile_compatibility_flags: ck,
                  general_constraint_indicator_flags: yk,
                  general_level_idc: Ak
                } = zk(Rk, jk);
              (0, Yk.Hc)(Rk);
              const Ck = (0, Yk.Hc)(Rk);
              let Ek = 0;
              3 === Ck && (Ek = Rk.readBits(1));
              const Gk = (0, Yk.Hc)(Rk),
                Dk = (0, Yk.Hc)(Rk);
              let bk = Gk,
                Bk = Dk;
              if (Rk.readBits(1)) {
                const kk = (0, Yk.Hc)(Rk),
                  jk = (0, Yk.Hc)(Rk),
                  rk = (0, Yk.Hc)(Rk),
                  Qk = (0, Yk.Hc)(Rk);
                let wk = 1,
                  Tk = 1;
                const ck = 0 === Ek ? Ck : 0;
                1 === ck ? (wk = 2, Tk = 2) : 2 === ck && (wk = 2, Tk = 1), bk -= (kk + jk) * wk, Bk -= (rk + Qk) * Tk
              }
              const Ik = (0, Yk.Hc)(Rk),
                dk = (0, Yk.Hc)(Rk);
              (0, Yk.Hc)(Rk);
              const lk = Rk.readBits(1);
              let Sk = 0;
              for (let kk = lk ? 0 : jk; kk <= jk; kk++)(0, Yk.Hc)(Rk), Sk = (0, Yk.Hc)(Rk), (0, Yk.Hc)(Rk);
              (0, Yk.Hc)(Rk), (0, Yk.Hc)(Rk), (0, Yk.Hc)(Rk), (0, Yk.Hc)(Rk), (0, Yk.Hc)(Rk), (0, Yk.Hc)(Rk), Rk.readBits(1) && Rk.readBits(1) && Fk(Rk), Rk.skipBits(1), Rk.skipBits(1), Rk.readBits(1) && (Rk.skipBits(4), Rk.skipBits(4), (0, Yk.Hc)(Rk), (0, Yk.Hc)(Rk), Rk.skipBits(1));
              const qk = (0, Yk.Hc)(Rk);
              if (Hk(Rk, qk), Rk.readBits(1)) {
                const kk = (0, Yk.Hc)(Rk);
                for (let jk = 0; jk < kk; jk++)(0, Yk.Hc)(Rk), Rk.skipBits(1)
              }
              Rk.skipBits(1), Rk.skipBits(1);
              let nk = 2,
                Kk = 2,
                ak = 2,
                pk = 0,
                Zk = 0,
                Xk = {
                  num: 1,
                  den: 1
                };
              if (Rk.readBits(1)) {
                const kk = tk(Rk, jk);
                Xk = kk.pixelAspectRatio, nk = kk.colourPrimaries, Kk = kk.transferCharacteristics, ak = kk.matrixCoefficients, pk = kk.fullRangeFlag, Zk = kk.minSpatialSegmentationIdc
              }
              return {
                displayWidth: bk,
                displayHeight: Bk,
                pixelAspectRatio: Xk,
                colourPrimaries: nk,
                transferCharacteristics: Kk,
                matrixCoefficients: ak,
                fullRangeFlag: pk,
                maxDecFrameBuffering: Sk + 1,
                spsMaxSubLayersMinus1: jk,
                spsTemporalIdNestingFlag: rk,
                generalProfileSpace: Qk,
                generalTierFlag: wk,
                generalProfileIdc: Tk,
                generalProfileCompatibilityFlags: ck,
                generalConstraintIndicatorFlags: yk,
                generalLevelIdc: Ak,
                chromaFormatIdc: Ck,
                bitDepthLumaMinus8: Ik,
                bitDepthChromaMinus8: dk,
                minSpatialSegmentationIdc: Zk
              }
            } catch (Rk) {
              return Qk.b._error("Error parsing HEVC SPS:", Rk), null
            }
          })(jk[0]);
          if (!Tk) return null;
          let ck = 0;
          if (rk.length > 0) {
            const kk = rk[0],
              Rk = new Uk.b(Lk(kk));
            Rk.skipBits(16), (0, Yk.Hc)(Rk), (0, Yk.Hc)(Rk), Rk.skipBits(1), Rk.skipBits(1), Rk.skipBits(3), Rk.skipBits(1), Rk.skipBits(1), (0, Yk.Hc)(Rk), (0, Yk.Hc)(Rk), (0, Yk.Kc)(Rk), Rk.skipBits(1), Rk.skipBits(1), Rk.readBits(1) && (0, Yk.Hc)(Rk), (0, Yk.Kc)(Rk), (0, Yk.Kc)(Rk), Rk.skipBits(1), Rk.skipBits(1), Rk.skipBits(1), Rk.skipBits(1);
            const jk = Rk.readBits(1),
              Qk = Rk.readBits(1);
            ck = jk || Qk ? jk && !Qk ? 2 : !jk && Qk ? 3 : 0 : 0
          }
          const Ak = [...Rk.length ? [{
            arrayCompleteness: 1,
            nalUnitType: yk.VPS_NUT,
            nalUnits: Rk
          }] : [], ...jk.length ? [{
            arrayCompleteness: 1,
            nalUnitType: yk.SPS_NUT,
            nalUnits: jk
          }] : [], ...rk.length ? [{
            arrayCompleteness: 1,
            nalUnitType: yk.PPS_NUT,
            nalUnits: rk
          }] : [], ...wk.length ? [{
            arrayCompleteness: 1,
            nalUnitType: ak(wk[0][0]),
            nalUnits: wk
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: Tk.generalProfileSpace,
            generalTierFlag: Tk.generalTierFlag,
            generalProfileIdc: Tk.generalProfileIdc,
            generalProfileCompatibilityFlags: Tk.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: Tk.generalConstraintIndicatorFlags,
            generalLevelIdc: Tk.generalLevelIdc,
            minSpatialSegmentationIdc: Tk.minSpatialSegmentationIdc,
            parallelismType: ck,
            chromaFormatIdc: Tk.chromaFormatIdc,
            bitDepthLumaMinus8: Tk.bitDepthLumaMinus8,
            bitDepthChromaMinus8: Tk.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: Tk.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: Tk.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: Ak
          }
        } catch (Rk) {
          return Qk.b._error("Error building HEVC Decoder Configuration Record:", Rk), null
        }
      },
      zk = (kk, Rk) => {
        const jk = kk.readBits(2),
          rk = kk.readBits(1),
          Yk = kk.readBits(5);
        let Qk = 0;
        for (let Uk = 0; Uk < 32; Uk++) Qk = Qk << 1 | kk.readBits(1);
        const wk = new Uint8Array(6);
        for (let Uk = 0; Uk < 6; Uk++) wk[Uk] = kk.readBits(8);
        const Tk = kk.readBits(8),
          ck = [],
          yk = [];
        for (let Uk = 0; Uk < Rk; Uk++) ck.push(kk.readBits(1)), yk.push(kk.readBits(1));
        if (Rk > 0)
          for (let Uk = Rk; Uk < 8; Uk++) kk.skipBits(2);
        for (let Uk = 0; Uk < Rk; Uk++) ck[Uk] && kk.skipBits(88), yk[Uk] && kk.skipBits(8);
        return {
          general_profile_space: jk,
          general_tier_flag: rk,
          general_profile_idc: Yk,
          general_profile_compatibility_flags: Qk,
          general_constraint_indicator_flags: wk,
          general_level_idc: Tk
        }
      },
      Fk = kk => {
        for (let Rk = 0; Rk < 4; Rk++)
          for (let jk = 0; jk < (3 === Rk ? 2 : 6); jk++) {
            if (kk.readBits(1)) {
              const jk = Math.min(64, 1 << 4 + (Rk << 1));
              Rk > 1 && (0, Yk.Kc)(kk);
              for (let Rk = 0; Rk < jk; Rk++)(0, Yk.Kc)(kk)
            } else(0, Yk.Hc)(kk)
          }
      },
      Hk = (kk, Rk) => {
        const jk = [];
        for (let rk = 0; rk < Rk; rk++) jk[rk] = Zk(kk, rk, Rk, jk)
      },
      Zk = (kk, Rk, jk, rk) => {
        let Qk = 0,
          wk = 0,
          Tk = 0;
        if (0 !== Rk && (wk = kk.readBits(1)), wk) {
          if (Rk === jk) {
            Tk = Rk - ((0, Yk.Hc)(kk) + 1)
          } else Tk = Rk - 1;
          kk.readBits(1), (0, Yk.Hc)(kk);
          const wk = rk[Tk] ?? 0;
          for (let Rk = 0; Rk <= wk; Rk++) {
            kk.readBits(1) || kk.readBits(1)
          }
          Qk = rk[Tk]
        } else {
          const Rk = (0, Yk.Hc)(kk),
            jk = (0, Yk.Hc)(kk);
          for (let rk = 0; rk < Rk; rk++)(0, Yk.Hc)(kk), kk.readBits(1);
          for (let rk = 0; rk < jk; rk++)(0, Yk.Hc)(kk), kk.readBits(1);
          Qk = Rk + jk
        }
        return Qk
      },
      tk = (kk, Rk) => {
        let jk = 2,
          rk = 2,
          Qk = 2,
          wk = 0,
          Tk = 0,
          ck = {
            num: 1,
            den: 1
          };
        if (kk.readBits(1)) {
          const Rk = kk.readBits(8);
          if (255 === Rk) ck = {
            num: kk.readBits(16),
            den: kk.readBits(16)
          };
          else {
            const kk = Sk[Rk];
            kk && (ck = kk)
          }
        }
        return kk.readBits(1) && kk.readBits(1), kk.readBits(1) && (kk.readBits(3), wk = kk.readBits(1), kk.readBits(1) && (jk = kk.readBits(8), rk = kk.readBits(8), Qk = kk.readBits(8))), kk.readBits(1) && ((0, Yk.Hc)(kk), (0, Yk.Hc)(kk)), kk.readBits(1), kk.readBits(1), kk.readBits(1), kk.readBits(1) && ((0, Yk.Hc)(kk), (0, Yk.Hc)(kk), (0, Yk.Hc)(kk), (0, Yk.Hc)(kk)), kk.readBits(1) && (kk.readBits(32), kk.readBits(32), kk.readBits(1) && (0, Yk.Hc)(kk), kk.readBits(1) && Xk(kk, !0, Rk)), kk.readBits(1) && (kk.readBits(1), kk.readBits(1), kk.readBits(1), Tk = (0, Yk.Hc)(kk), (0, Yk.Hc)(kk), (0, Yk.Hc)(kk), (0, Yk.Hc)(kk), (0, Yk.Hc)(kk)), {
          pixelAspectRatio: ck,
          colourPrimaries: jk,
          transferCharacteristics: rk,
          matrixCoefficients: Qk,
          fullRangeFlag: wk,
          minSpatialSegmentationIdc: Tk
        }
      },
      Xk = (kk, Rk, jk) => {
        let rk = !1,
          Qk = !1,
          wk = !1;
        Rk && (rk = 1 === kk.readBits(1), Qk = 1 === kk.readBits(1), (rk || Qk) && (wk = 1 === kk.readBits(1), wk && (kk.readBits(8), kk.readBits(5), kk.readBits(1), kk.readBits(5)), kk.readBits(4), kk.readBits(4), wk && kk.readBits(4), kk.readBits(5), kk.readBits(5), kk.readBits(5)));
        for (let Tk = 0; Tk <= jk; Tk++) {
          let Rk = !0;
          1 === kk.readBits(1) || (Rk = 1 === kk.readBits(1));
          let jk = !1;
          Rk ? (0, Yk.Hc)(kk) : jk = 1 === kk.readBits(1);
          let Tk = 1;
          if (!jk) {
            Tk = (0, Yk.Hc)(kk) + 1
          }
          rk && xk(kk, Tk, wk), Qk && xk(kk, Tk, wk)
        }
      },
      xk = (kk, Rk, jk) => {
        for (let rk = 0; rk < Rk; rk++)(0, Yk.Hc)(kk), (0, Yk.Hc)(kk), jk && ((0, Yk.Hc)(kk), (0, Yk.Hc)(kk)), kk.readBits(1)
      },
      Jk = kk => {
        const Rk = [];
        Rk.push(kk.configurationVersion), Rk.push((3 & kk.generalProfileSpace) << 6 | (1 & kk.generalTierFlag) << 5 | 31 & kk.generalProfileIdc), Rk.push(kk.generalProfileCompatibilityFlags >>> 24 & 255), Rk.push(kk.generalProfileCompatibilityFlags >>> 16 & 255), Rk.push(kk.generalProfileCompatibilityFlags >>> 8 & 255), Rk.push(255 & kk.generalProfileCompatibilityFlags), Rk.push(...kk.generalConstraintIndicatorFlags), Rk.push(255 & kk.generalLevelIdc), Rk.push(240 | kk.minSpatialSegmentationIdc >> 8 & 15), Rk.push(255 & kk.minSpatialSegmentationIdc), Rk.push(252 | 3 & kk.parallelismType), Rk.push(252 | 3 & kk.chromaFormatIdc), Rk.push(248 | 7 & kk.bitDepthLumaMinus8), Rk.push(248 | 7 & kk.bitDepthChromaMinus8), Rk.push(kk.avgFrameRate >> 8 & 255), Rk.push(255 & kk.avgFrameRate), Rk.push((3 & kk.constantFrameRate) << 6 | (7 & kk.numTemporalLayers) << 3 | (1 & kk.temporalIdNested) << 2 | 3 & kk.lengthSizeMinusOne), Rk.push(255 & kk.arrays.length);
        for (const jk of kk.arrays) {
          Rk.push((1 & jk.arrayCompleteness) << 7 | 63 & jk.nalUnitType), Rk.push(jk.nalUnits.length >> 8 & 255), Rk.push(255 & jk.nalUnits.length);
          for (const kk of jk.nalUnits) {
            Rk.push(kk.length >> 8 & 255), Rk.push(255 & kk.length);
            for (let jk = 0; jk < kk.length; jk++) Rk.push(kk[jk])
          }
        }
        return new Uint8Array(Rk)
      },
      Nk = kk => {
        try {
          const Rk = (0, Yk.nd)(kk);
          let jk = 0;
          const rk = Rk.getUint8(jk++),
            Qk = Rk.getUint8(jk++),
            wk = Qk >> 6 & 3,
            Tk = Qk >> 5 & 1,
            ck = 31 & Qk,
            yk = Rk.getUint32(jk, !1);
          jk += 4;
          const Uk = kk.subarray(jk, jk + 6);
          jk += 6;
          const Ak = Rk.getUint8(jk++),
            Ck = (15 & Rk.getUint8(jk++)) << 8 | Rk.getUint8(jk++),
            Ek = 3 & Rk.getUint8(jk++),
            Gk = 3 & Rk.getUint8(jk++),
            Lk = 7 & Rk.getUint8(jk++),
            Dk = 7 & Rk.getUint8(jk++),
            bk = Rk.getUint16(jk, !1);
          jk += 2;
          const Bk = Rk.getUint8(jk++),
            Ik = Bk >> 6 & 3,
            dk = Bk >> 3 & 7,
            lk = Bk >> 2 & 1,
            Sk = 3 & Bk,
            qk = Rk.getUint8(jk++),
            nk = [];
          for (let Yk = 0; Yk < qk; Yk++) {
            const rk = Rk.getUint8(jk++),
              Yk = rk >> 7 & 1,
              Qk = 63 & rk,
              wk = Rk.getUint16(jk, !1);
            jk += 2;
            const Tk = [];
            for (let ck = 0; ck < wk; ck++) {
              const rk = Rk.getUint16(jk, !1);
              jk += 2, Tk.push(kk.subarray(jk, jk + rk)), jk += rk
            }
            nk.push({
              arrayCompleteness: Yk,
              nalUnitType: Qk,
              nalUnits: Tk
            })
          }
          return {
            configurationVersion: rk,
            generalProfileSpace: wk,
            generalTierFlag: Tk,
            generalProfileIdc: ck,
            generalProfileCompatibilityFlags: yk,
            generalConstraintIndicatorFlags: Uk,
            generalLevelIdc: Ak,
            minSpatialSegmentationIdc: Ck,
            parallelismType: Ek,
            chromaFormatIdc: Gk,
            bitDepthLumaMinus8: Lk,
            bitDepthChromaMinus8: Dk,
            avgFrameRate: bk,
            constantFrameRate: Ik,
            numTemporalLayers: dk,
            temporalIdNested: lk,
            lengthSizeMinusOne: Sk,
            arrays: nk
          }
        } catch (Rk) {
          return Qk.b._error("Error deserializing HEVC Decoder Configuration Record:", Rk), null
        }
      };
    var vk;
    ! function(kk) {
      kk[kk.audAllowed = 0] = "audAllowed", kk[kk.beforeFirstVcl = 1] = "beforeFirstVcl", kk[kk.afterFirstVcl = 2] = "afterFirstVcl", kk[kk.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", kk[kk.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(vk || (vk = {}));
    const fk = {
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
      ik = kk => {
        const Rk = new Uk.b(kk);
        if (2 !== Rk.readBits(2)) return null;
        const jk = Rk.readBits(1),
          Qk = (Rk.readBits(1) << 1) + jk;
        3 === Qk && Rk.skipBits(1);
        if (1 === Rk.readBits(1)) return null;
        if (0 !== Rk.readBits(1)) return null;
        Rk.skipBits(2);
        if (4817730 !== Rk.readBits(24)) return null;
        let wk = 8;
        if (Qk >= 2) {
          wk = Rk.readBits(1) ? 12 : 10
        }
        const Tk = Rk.readBits(3);
        let ck = 0,
          yk = 0;
        if (7 !== Tk) {
          if (yk = Rk.readBits(1), 1 === Qk || 3 === Qk) {
            const kk = Rk.readBits(1),
              jk = Rk.readBits(1);
            ck = kk || jk ? kk && !jk ? 2 : 1 : 3, Rk.skipBits(1)
          } else ck = 1
        } else ck = 3, yk = 1;
        const Ak = (Rk.readBits(16) + 1) * (Rk.readBits(16) + 1);
        let Ck = (0, Yk.nc)(rk.r).level;
        for (const Yk of rk.r)
          if (Ak <= Yk.maxPictureSize) {
            Ck = Yk.level;
            break
          } const Ek = fk[Tk];
        return {
          profile: Qk,
          level: Ck,
          bitDepth: wk,
          chromaSubsampling: ck,
          videoFullRangeFlag: yk,
          colourPrimaries: Ek?.colourPrimaries ?? 2,
          transferCharacteristics: Ek?.transferCharacteristics ?? 2,
          matrixCoefficients: Ek?.matrixCoefficients ?? 2
        }
      },
      Vk = function*(kk) {
        const Rk = new Uk.b(kk),
          jk = () => {
            let kk = 0;
            for (let jk = 0; jk < 8; jk++) {
              const rk = Rk.readAlignedByte();
              if (kk += (127 & rk) * 2 ** (7 * jk), !(128 & rk)) break;
              if (7 === jk && 128 & rk) return null
            }
            return kk > 2 ** 32 - 1 ? null : kk
          };
        for (; Rk.getBitsLeft() >= 8;) {
          Rk.skipBits(1);
          const rk = Rk.readBits(4),
            Qk = Rk.readBits(1),
            wk = Rk.readBits(1);
          let Tk;
          if (Rk.skipBits(1), Qk && Rk.skipBits(8), wk) {
            const kk = jk();
            if (null === kk) return;
            Tk = kk
          } else Tk = Math.floor(Rk.getBitsLeft() / 8);
          (0, Yk.O)(Rk.pos % 8 === 0), yield {
            type: rk,
            data: kk.subarray(Rk.pos / 8, Rk.pos / 8 + Tk)
          }, Rk.skipBits(8 * Tk)
        }
      },
      sk = kk => {
        for (const {
            type: Rk,
            data: jk
          }
          of Vk(kk)) {
          if (1 !== Rk) continue;
          const kk = new Uk.b(jk),
            rk = kk.readBits(3),
            Yk = (kk.readBits(1), kk.readBits(1));
          let Qk = 0,
            wk = 0,
            Tk = 0;
          if (Yk) Qk = kk.readBits(5);
          else {
            let Rk = 0;
            if (kk.readBits(1)) {
              kk.skipBits(32), kk.skipBits(32);
              if (kk.readBits(1)) {
                let Rk = 0;
                for (; Rk < 32 && !kk.readBits(1);) Rk++;
                Rk < 32 && kk.skipBits(Rk)
              }
              Rk = kk.readBits(1), Rk && (Tk = kk.readBits(5), kk.skipBits(32), kk.skipBits(5), kk.skipBits(5))
            }
            const jk = kk.readBits(1),
              rk = kk.readBits(5);
            for (let Yk = 0; Yk <= rk; Yk++) {
              kk.skipBits(12);
              const rk = kk.readBits(5);
              if (0 === Yk && (Qk = rk), rk > 7) {
                const Rk = kk.readBits(1);
                0 === Yk && (wk = Rk)
              }
              if (Rk) {
                if (kk.readBits(1)) {
                  const Rk = Tk + 1;
                  kk.skipBits(Rk), kk.skipBits(Rk), kk.skipBits(1)
                }
              }
              if (jk) {
                kk.readBits(1) && kk.skipBits(4)
              }
            }
          }
          const ck = kk.readBits(4),
            yk = kk.readBits(4),
            Ak = ck + 1;
          kk.skipBits(Ak);
          const Ck = yk + 1;
          kk.skipBits(Ck);
          let Ek = 0;
          if (Ek = Yk ? 0 : kk.readBits(1), Ek && (kk.skipBits(4), kk.skipBits(3)), kk.skipBits(1), kk.skipBits(1), kk.skipBits(1), !Yk) {
            kk.skipBits(1), kk.skipBits(1), kk.skipBits(1), kk.skipBits(1);
            const Rk = kk.readBits(1);
            Rk && (kk.skipBits(1), kk.skipBits(1));
            let jk = 0;
            if (jk = kk.readBits(1) ? 2 : kk.readBits(1), jk > 0) {
              kk.readBits(1) || kk.skipBits(1)
            }
            Rk && kk.skipBits(3)
          }
          kk.skipBits(1), kk.skipBits(1), kk.skipBits(1);
          const Gk = kk.readBits(1);
          let Lk = 8;
          if (2 === rk && Gk) {
            Lk = kk.readBits(1) ? 12 : 10
          } else rk <= 2 && (Lk = Gk ? 10 : 8);
          let Dk = 0;
          1 !== rk && (Dk = kk.readBits(1));
          let bk = 2,
            Bk = 2,
            Ik = 2;
          kk.readBits(1) && (bk = kk.readBits(8), Bk = kk.readBits(8), Ik = kk.readBits(8));
          let dk = 0,
            lk = 1,
            Sk = 1,
            qk = 0;
          return Dk ? dk = kk.readBits(1) : 1 === bk && 13 === Bk && 0 === Ik ? (dk = 1, lk = 0, Sk = 0) : (dk = kk.readBits(1), 0 === rk ? (lk = 1, Sk = 1) : 1 === rk ? (lk = 0, Sk = 0) : 12 === Lk ? (lk = kk.readBits(1), Sk = lk ? kk.readBits(1) : 0) : (lk = 1, Sk = 0), lk && Sk && (qk = kk.readBits(2))), {
            profile: rk,
            level: Qk,
            tier: wk,
            bitDepth: Lk,
            monochrome: Dk,
            chromaSubsamplingX: lk,
            chromaSubsamplingY: Sk,
            chromaSamplePosition: qk,
            videoFullRangeFlag: dk,
            colourPrimaries: bk,
            transferCharacteristics: Bk,
            matrixCoefficients: Ik
          }
        }
        return null
      },
      uk = kk => 2 !== kk.colourPrimaries || 2 !== kk.transferCharacteristics || 2 !== kk.matrixCoefficients,
      Pk = kk => {
        const Rk = (0, Yk.nd)(kk),
          jk = Rk.getUint8(9),
          rk = Rk.getUint16(10, !0),
          Qk = Rk.getUint32(12, !0),
          wk = Rk.getInt16(16, !0),
          Tk = Rk.getUint8(18);
        let ck = null;
        return Tk && (ck = kk.subarray(19, 21 + jk)), {
          outputChannelCount: jk,
          preSkip: rk,
          inputSampleRate: Qk,
          outputGain: wk,
          channelMappingFamily: Tk,
          channelMappingTable: ck
        }
      },
      mk = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      hk = kk => {
        const Rk = kk[0] >> 3,
          jk = 3 & kk[0];
        let rk;
        return rk = 0 === jk ? 1 : 1 === jk || 2 === jk ? 2 : 63 & kk[1], {
          durationInSamples: mk[Rk] * rk
        }
      },
      gk = kk => {
        if (kk.length < 7) throw new Error("Setup header is too short.");
        if (5 !== kk[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...kk.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const Rk = kk.length,
          jk = new Uint8Array(Rk);
        for (let Uk = 0; Uk < Rk; Uk++) jk[Uk] = kk[Rk - 1 - Uk];
        const rk = new Uk.b(jk);
        let Yk = 0;
        for (; rk.getBitsLeft() > 97;)
          if (1 === rk.readBits(1)) {
            Yk = rk.pos;
            break
          } if (0 === Yk) throw new Error("Invalid Setup header: framing bit not found.");
        let Qk = 0,
          wk = !1,
          Tk = 0;
        for (; rk.getBitsLeft() >= 97;) {
          const kk = rk.pos,
            Rk = rk.readBits(8),
            jk = rk.readBits(16),
            Yk = rk.readBits(16);
          if (Rk > 63 || 0 !== jk || 0 !== Yk) {
            rk.pos = kk;
            break
          }
          if (rk.skipBits(1), Qk++, Qk > 64) break;
          rk.clone().readBits(6) + 1 === Qk && (wk = !0, Tk = Qk)
        }
        if (!wk) throw new Error("Invalid Setup header: mode header not found.");
        if (Tk > 63) throw new Error(`Unsupported mode count: ${Tk}.`);
        const ck = Tk;
        rk.pos = 0, rk.skipBits(Yk);
        const yk = Array(ck).fill(0);
        for (let Uk = ck - 1; Uk >= 0; Uk--) rk.skipBits(40), yk[Uk] = rk.readBits(1);
        return {
          modeBlockflags: yk
        }
      },
      ek = (kk, Rk, jk) => {
        switch (kk) {
          case "avc":
            for (const kk of ((kk, Rk) => {
                if (Rk.description) {
                  const jk = 3 & (0, Yk.qd)(Rk.description)[4];
                  return Ek(kk, jk + 1)
                }
                return Ck(kk)
              })(jk, Rk)) {
              const Rk = jk[kk.offset],
                rk = Gk(Rk);
              if (rk >= ck.NON_IDR_SLICE && rk <= ck.SLICE_DPC) return "delta";
              if (rk === ck.IDR) return "key";
              if (rk === ck.SEI && !(0, Yk.Hb)()) {
                const Rk = jk.subarray(kk.offset, kk.offset + kk.length),
                  rk = Lk(Rk);
                let Qk = 1;
                do {
                  let kk = 0;
                  for (;;) {
                    const Rk = rk[Qk++];
                    if (void 0 === Rk) break;
                    if (kk += Rk, Rk < 255) break
                  }
                  let Rk = 0;
                  for (;;) {
                    const kk = rk[Qk++];
                    if (void 0 === kk) break;
                    if (Rk += kk, kk < 255) break
                  }
                  if (kk === 6) {
                    const kk = new Uk.b(rk);
                    kk.pos = 8 * Qk;
                    const Rk = (0, Yk.Hc)(kk),
                      jk = kk.readBits(1);
                    if (0 === Rk && 1 === jk) return "key"
                  }
                  Qk += Rk
                } while (Qk < rk.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const kk of Kk(jk, Rk)) {
              const Rk = ak(jk[kk.offset]);
              if (Rk < yk.BLA_W_LP) return "delta";
              if (Rk <= yk.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & jk[0]) ? "key" : "delta";
          case "vp9": {
            const kk = new Uk.b(jk);
            if (2 !== kk.readBits(2)) return null;
            const Rk = kk.readBits(1);
            3 === (kk.readBits(1) << 1) + Rk && kk.skipBits(1);
            if (kk.readBits(1)) return null;
            return 0 === kk.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let kk = !1;
            for (const {
                type: Rk,
                data: rk
              }
              of Vk(jk))
              if (1 === Rk) {
                const Rk = new Uk.b(rk);
                Rk.skipBits(4), kk = !!Rk.readBits(1)
              } else if (3 === Rk || 6 === Rk || 7 === Rk) {
              if (kk) return "key";
              const Rk = new Uk.b(rk);
              if (Rk.readBits(1)) return null;
              return 0 === Rk.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, Yk.N)(kk), (0, Yk.O)(!1)
        }
      };
    var Wk;
    ! function(kk) {
      kk[kk.STREAMINFO = 0] = "STREAMINFO", kk[kk.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", kk[kk.PICTURE = 6] = "PICTURE"
    }(Wk || (Wk = {}));
    const Ok = (kk, Rk, jk) => {
        const rk = [kk],
          Qk = Yk.gd.encode(Ak.b);
        let wk = new Uint8Array(4 + Qk.length),
          Tk = new DataView(wk.buffer);
        Tk.setUint32(0, Qk.length, !0), wk.set(Qk, 4), rk.push(wk);
        const ck = [],
          yk = (kk, Rk) => {
            const jk = `${kk}=${Rk}`,
              Qk = Yk.gd.encode(jk);
            wk = new Uint8Array(4 + Qk.length), Tk = new DataView(wk.buffer), Tk.setUint32(0, Qk.length, !0), wk.set(Qk, 4), rk.push(wk), ck.push(kk)
          };
        for (const {
            key: Ak,
            value: Lk
          }
          of(0, Yk.mc)(Rk)) switch (Ak) {
          case "title":
            yk("TITLE", Lk);
            break;
          case "description":
            yk("DESCRIPTION", Lk);
            break;
          case "artist":
            yk("ARTIST", Lk);
            break;
          case "album":
            yk("ALBUM", Lk);
            break;
          case "albumArtist":
            yk("ALBUMARTIST", Lk);
            break;
          case "genre":
            yk("GENRE", Lk);
            break;
          case "date":
            yk("DATE", Lk.toISOString().slice(0, 10));
            break;
          case "comment":
            yk("COMMENT", Lk);
            break;
          case "lyrics":
            yk("LYRICS", Lk);
            break;
          case "trackNumber":
            yk("TRACKNUMBER", Lk.toString());
            break;
          case "tracksTotal":
            yk("TRACKTOTAL", Lk.toString());
            break;
          case "discNumber":
            yk("DISCNUMBER", Lk.toString());
            break;
          case "discsTotal":
            yk("DISCTOTAL", Lk.toString());
            break;
          case "beatsPerMinute":
            yk("BPM", Lk.toString());
            break;
          case "images":
            if (!jk) break;
            for (const kk of Lk) {
              const Rk = "coverFront" === kk.kind ? 3 : "coverBack" === kk.kind ? 4 : 0,
                jk = new Uint8Array(kk.mimeType.length);
              for (let Yk = 0; Yk < kk.mimeType.length; Yk++) jk[Yk] = kk.mimeType.charCodeAt(Yk);
              const rk = Yk.gd.encode(kk.description ?? ""),
                Qk = new Uint8Array(8 + jk.length + 4 + rk.length + 16 + 4 + kk.data.length),
                wk = (0, Yk.nd)(Qk);
              wk.setUint32(0, Rk, !1), wk.setUint32(4, jk.length, !1), Qk.set(jk, 8), wk.setUint32(8 + jk.length, rk.length, !1), Qk.set(rk, 12 + jk.length), wk.setUint32(28 + jk.length + rk.length, kk.data.length, !1), Qk.set(kk.data, 32 + jk.length + rk.length);
              yk("METADATA_BLOCK_PICTURE", (0, Yk.T)(Qk))
            }
            break;
          case "raw":
            break;
          default:
            (0, Yk.N)(Ak)
        }
        if (Rk.raw)
          for (const Yk in Rk.raw) {
            const kk = Rk.raw[Yk] ?? Rk.raw[Yk.toLowerCase()];
            if ("vendor" !== Yk && null != kk && !ck.includes(Yk))
              if ("string" === typeof kk) yk(Yk, kk);
              else if (Array.isArray(kk)) {
              if (kk.every((kk => "string" === typeof kk)))
                for (const Rk of kk) yk(Yk, Rk)
            }
          }
        const Uk = new Uint8Array(4);
        (0, Yk.nd)(Uk).setUint32(0, ck.length, !0), rk.splice(2, 0, Uk);
        const Ck = rk.reduce(((kk, Rk) => kk + Rk.length), 0),
          Ek = new Uint8Array(Ck);
        let Gk = 0;
        for (const Yk of rk) Ek.set(Yk, Gk), Gk += Yk.length;
        return Ek
      },
      Mk = kk => {
        if (kk.length < 7) return null;
        if (11 !== kk[0] || 119 !== kk[1]) return null;
        const Rk = new Uk.b(kk);
        Rk.skipBits(16), Rk.skipBits(16);
        const jk = Rk.readBits(2);
        if (3 === jk) return null;
        const rk = Rk.readBits(6),
          Yk = Rk.readBits(5);
        if (Yk > 8) return null;
        const Qk = Rk.readBits(3),
          wk = Rk.readBits(3);
        0 !== (1 & wk) && 1 !== wk && Rk.skipBits(2), 0 !== (4 & wk) && Rk.skipBits(2), 2 === wk && Rk.skipBits(2);
        return {
          fscod: jk,
          bsid: Yk,
          bsmod: Qk,
          acmod: wk,
          lfeon: Rk.readBits(1),
          bitRateCode: Math.floor(rk / 2)
        }
      },
      kR = new Uint8Array([5, 4, 65, 67, 45, 51]),
      RR = new Uint8Array([5, 4, 69, 65, 67, 51]),
      jR = [1, 2, 3, 6],
      rR = kk => {
        if (kk.length < 6) return null;
        if (11 !== kk[0] || 119 !== kk[1]) return null;
        const Rk = new Uk.b(kk);
        Rk.skipBits(16);
        const jk = Rk.readBits(2);
        if (Rk.skipBits(3), 0 !== jk && 2 !== jk) return null;
        const rk = Rk.readBits(11),
          Yk = Rk.readBits(2);
        let Qk, ck = 0;
        3 === Yk ? (ck = Rk.readBits(2), Qk = 3) : Qk = Rk.readBits(2);
        const yk = Rk.readBits(3),
          Ak = Rk.readBits(1),
          Ck = Rk.readBits(5);
        if (Ck < 11 || Ck > 16) return null;
        const Ek = jR[Qk];
        let Gk;
        Gk = Yk < 3 ? wk[Yk] / 1e3 : Tk[ck] / 1e3;
        return {
          dataRate: Math.round((rk + 1) * Gk / (16 * Ek)),
          substreams: [{
            fscod: Yk,
            fscod2: ck,
            bsid: Ck,
            bsmod: 0,
            acmod: yk,
            lfeon: Ak,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      YR = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      QR = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      wR = [16, 16, 20, 20, 0, 24, 24, 0],
      TR = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      cR = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      yR = [32e3, 44100, 48e3, 0],
      UR = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      AR = [512, 1024, 2048, 4096],
      CR = kk => {
        const Rk = ER(kk),
          jk = (0, Yk.nd)(kk);
        let rk = Rk ? 4 * Math.ceil(Rk.frameSize / 4) : 0,
          Qk = null;
        for (; rk + 4 <= kk.length && 1683496997 === jk.getUint32(rk);) {
          const Rk = GR(kk.subarray(rk));
          if (!Rk) break;
          Qk ??= Rk, rk += Rk.frameSize
        }
        if (Rk) return {
          frameSize: Qk ? rk : Rk.frameSize,
          sampleRate: Rk.sampleRate,
          numberOfChannels: Rk.numberOfChannels,
          sampleCount: Rk.sampleCount,
          channelLayout: Rk.channelLayout,
          pcmResolution: Rk.pcmResolution,
          bitRate: Rk.bitRate,
          core: Rk,
          hasExtensions: null !== Qk
        };
        if (!Qk?.asset) return null;
        const {
          asset: wk
        } = Qk;
        return {
          frameSize: rk,
          sampleRate: wk.sampleRate,
          numberOfChannels: wk.numberOfChannels,
          sampleCount: wk.sampleCount,
          channelLayout: wk.channelLayout,
          pcmResolution: wk.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      ER = kk => {
        if (kk.length < 18) return null;
        if (127 !== kk[0] || 254 !== kk[1] || 128 !== kk[2] || 1 !== kk[3]) return null;
        const Rk = new Uk.b(kk);
        if (Rk.skipBits(32), Rk.skipBits(1), 31 !== Rk.readBits(5)) return null;
        const jk = Rk.readBits(1),
          rk = Rk.readBits(7) + 1;
        if (rk % 8 !== 0) return null;
        const Yk = Rk.readBits(14) + 1;
        if (Yk < 96) return null;
        const Qk = Rk.readBits(6);
        if (Qk >= TR.length) return null;
        const wk = YR[Rk.readBits(4)];
        if (0 === wk) return null;
        const Tk = QR[Rk.readBits(5)];
        if (0 !== Rk.readBits(1)) return null;
        Rk.skipBits(4), Rk.skipBits(5);
        const ck = Rk.readBits(2);
        if (3 === ck) return null;
        Rk.skipBits(1), jk && Rk.skipBits(16), Rk.skipBits(7);
        const yk = wR[Rk.readBits(3)];
        if (0 === yk) return null;
        const Ak = 0 !== ck;
        return {
          frameSize: Yk,
          sampleRate: wk,
          numberOfChannels: TR[Qk] + (Ak ? 1 : 0),
          sampleCount: 32 * rk,
          channelLayout: cR[Qk] | (Ak ? 8 : 0),
          amode: Qk,
          lfePresent: Ak,
          bitRate: Tk,
          pcmResolution: yk
        }
      },
      GR = kk => {
        if (kk.length < 10) return null;
        if (100 !== kk[0] || 88 !== kk[1] || 32 !== kk[2] || 37 !== kk[3]) return null;
        const Rk = new Uk.b(kk);
        Rk.skipBits(32), Rk.skipBits(8);
        const jk = Rk.readBits(2),
          rk = Rk.readBits(1),
          Qk = 8 + 4 * rk,
          wk = 16 + 4 * rk;
        Rk.skipBits(Qk);
        const Tk = Rk.readBits(wk) + 1,
          ck = {
            frameSize: Tk,
            asset: null
          };
        if (!Rk.readBits(1)) return ck;
        const yk = yR[Rk.readBits(2)],
          Ak = 512 * (Rk.readBits(3) + 1);
        Rk.readBits(1) && Rk.skipBits(36);
        const Ck = Rk.readBits(3) + 1,
          Ek = Rk.readBits(3) + 1,
          Gk = [];
        for (let Yk = 0; Yk < Ck; Yk++) Gk.push(Rk.readBits(jk + 1));
        for (const Uk of Gk) Rk.skipBits(8 * (0, Yk.Ec)(Uk));
        if (Rk.readBits(1)) {
          Rk.skipBits(2);
          const kk = Rk.readBits(2) + 1 << 2,
            jk = Rk.readBits(2) + 1;
          Rk.skipBits(jk * kk)
        }
        for (let Yk = 0; Yk < Ek; Yk++) Rk.skipBits(wk);
        Rk.skipBits(9), Rk.skipBits(3), Rk.readBits(1) && Rk.skipBits(4), Rk.readBits(1) && Rk.skipBits(24), Rk.readBits(1) && Rk.skipBits(8 * (Rk.readBits(10) + 1));
        const Lk = Rk.readBits(5) + 1,
          Dk = UR[Rk.readBits(4)],
          bk = Rk.readBits(8) + 1;
        let Bk = 0;
        if (Rk.readBits(1) && (bk > 2 && Rk.skipBits(1), bk > 6 && Rk.skipBits(1), Rk.readBits(1))) {
          const kk = Rk.readBits(2) + 1 << 2;
          Bk = Rk.readBits(kk)
        }
        return 0 === yk || Rk.getBitsLeft() < 0 ? ck : {
          frameSize: Tk,
          asset: {
            sampleRate: Dk,
            numberOfChannels: bk,
            sampleCount: Math.round(Ak * Dk / yk),
            channelLayout: Bk,
            pcmResolution: Lk
          }
        }
      },
      LR = kk => {
        const Rk = new Uint8Array(20),
          jk = (0, Yk.nd)(Rk);
        jk.setUint32(0, kk.sampleRate), jk.setUint32(4, kk.bitRate), jk.setUint32(8, kk.bitRate), Rk[12] = kk.pcmResolution;
        const rk = kk.core && !kk.hasExtensions ? 1 : 0,
          Qk = new Uk.b(Rk);
        return Qk.seekToByte(13), Qk.writeBits(2, Math.max(AR.indexOf(kk.sampleCount), 0)), Qk.writeBits(5, rk), Qk.writeBits(1, kk.core?.lfePresent ? 1 : 0), Qk.writeBits(6, kk.core?.amode ?? 0), Qk.writeBits(14, kk.core ? kk.core.frameSize - 1 : 0), Qk.writeBits(1, 0), Qk.writeBits(3, 0), Qk.writeBits(16, kk.channelLayout), Qk.writeBits(1, 0), Qk.writeBits(1, 0), Qk.writeBits(1, 0), Qk.writeBits(5, 0), Rk
      }
  },
  42817: (kk, Rk, jk) => {
    jk.d(Rk, {
      B: () => Sk,
      D: () => lk,
      H: () => dk,
      L: () => Fk,
      M: () => zk,
      N: () => pk,
      R: () => ak,
      T: () => vk,
      W: () => fk,
      Y: () => Jk,
      d: () => ck,
      e: () => Uk,
      h: () => Tk,
      i: () => nk,
      l: () => wk,
      o: () => yk,
      p: () => Qk,
      r: () => Ck,
      v: () => qk,
      y: () => Ik
    });
    var rk = jk(42825),
      Yk = jk(42794);
    const Qk = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      wk = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      Tk = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      ck = [...Tk, ...wk],
      yk = ["webvtt"],
      Uk = [{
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
      Ak = [{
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
      Ck = [{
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
      Ek = [{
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
      Gk = ".01.01.01.01.00",
      Lk = ".0.110.01.01.01.0",
      Dk = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      bk = ["dtsc", "dtsh", "dtsl", "dtse"],
      Bk = [{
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
      Ik = (kk, Rk, jk, rk, Qk) => {
        if ("avc" === kk) {
          const kk = 100,
            Qk = Math.ceil(Rk / 16) * Math.ceil(jk / 16),
            wk = Uk.find((kk => Qk <= kk.maxMacroblocks && rk <= kk.maxBitrate)) ?? (0, Yk.nc)(Uk),
            Tk = wk ? wk.level : 0;
          return `avc1.${kk.toString(16).padStart(2,"0")}${"00"}${Tk.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === kk) {
          const kk = "",
            Qk = 1,
            wk = "6",
            Tk = Rk * jk,
            ck = Ak.find((kk => Tk <= kk.maxPictureSize && rk <= kk.maxBitrate)) ?? (0, Yk.nc)(Ak),
            yk = "B0";
          return `hev1.${kk}${Qk}.${wk}.${ck.tier}${ck.level}.${yk}`
        }
        if ("vp8" === kk) return "vp8";
        if ("vp9" === kk) {
          const kk = Rk * jk,
            Qk = "08";
          return `vp09.${"00"}.${(Ck.find((Rk=>kk<=Rk.maxPictureSize&&rk<=Rk.maxBitrate))??(0,Yk.nc)(Ck)).level.toString().padStart(2,"0")}.${Qk}`
        }
        if ("av1" === kk) {
          const kk = 0,
            Qk = Rk * jk,
            wk = Ek.find((kk => Qk <= kk.maxPictureSize && rk <= kk.maxBitrate)) ?? (0, Yk.nc)(Ek),
            Tk = "08";
          return `av01.${kk}.${wk.level.toString().padStart(2,"0")}${wk.tier}.${Tk}`
        }
        if ("prores" === kk) {
          const kk = 2073600,
            Yk = Math.pow(Rk * jk / kk, .95),
            wk = Bk.filter((kk => kk.alpha === Qk));
          let Tk = wk[0].fourCc,
            ck = 1 / 0;
          for (const {
              fourCc: Rk,
              bitrate: jk
            }
            of wk) {
            const kk = Math.abs(jk * Yk - rk);
            kk < ck && (ck = kk, Tk = Rk)
          }
          return Tk
        }
        throw (0, Yk.N)(kk), new TypeError(`Unhandled codec '${String(kk)}'.`)
      },
      dk = kk => {
        const Rk = kk.split(".");
        return [1, 1, Number(Rk[1]), 2, 1, Number(Rk[2]), 3, 1, Number(Rk[3]), 4, 1, Rk[4] ? Number(Rk[4]) : 1]
      },
      lk = kk => {
        const Rk = kk.split("."),
          jk = Number(Rk[1]),
          rk = Rk[2],
          Yk = (jk << 5) + Number(rk.slice(0, -1)),
          Qk = "H" === rk.slice(-1) ? 1 : 0,
          wk = Number(Rk[3]);
        return [129, Yk, (Qk << 7) + ((8 === wk ? 0 : 1) << 6) + ((12 === wk ? 1 : 0) << 5) + ((Rk[4] ? Number(Rk[4]) : 0) << 4) + ((Rk[5] ? Number(Rk[5][0]) : 1) << 3) + ((Rk[5] ? Number(Rk[5][1]) : 1) << 2) + (Rk[5] ? Number(Rk[5][2]) : 0), 0]
      },
      Sk = kk => {
        const {
          codec: Rk,
          codecDescription: jk,
          colorSpace: Qk,
          avcCodecInfo: wk,
          hevcCodecInfo: Tk,
          vp9CodecInfo: ck,
          av1CodecInfo: yk,
          proresFormat: Uk
        } = kk;
        if ("avc" === Rk) {
          if ((0, Yk.O)(null !== kk.avcType), wk) {
            const Rk = new Uint8Array([wk.avcProfileIndication, wk.profileCompatibility, wk.avcLevelIndication]);
            return `avc${kk.avcType}.${(0,Yk.X)(Rk)}`
          }
          if (!jk || jk.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${kk.avcType}.${(0,Yk.X)(jk.subarray(1,4))}`
        }
        if ("hevc" === Rk) {
          let kk, Rk, rk, Qk, wk, ck;
          if (Tk) kk = Tk.generalProfileSpace, Rk = Tk.generalProfileIdc, rk = (0, Yk.Mc)(Tk.generalProfileCompatibilityFlags), Qk = Tk.generalTierFlag, wk = Tk.generalLevelIdc, ck = [...Tk.generalConstraintIndicatorFlags];
          else {
            if (!jk || jk.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const Tk = (0, Yk.nd)(jk),
              yk = Tk.getUint8(1);
            kk = yk >> 6 & 3, Rk = 31 & yk, rk = (0, Yk.Mc)(Tk.getUint32(2)), Qk = yk >> 5 & 1, wk = Tk.getUint8(12), ck = [];
            for (let kk = 0; kk < 6; kk++) ck.push(Tk.getUint8(6 + kk))
          }
          let yk = "hev1.";
          for (yk += ["", "A", "B", "C"][kk] + Rk, yk += ".", yk += rk.toString(16).toUpperCase(), yk += ".", yk += 0 === Qk ? "L" : "H", yk += wk; ck.length > 0 && 0 === ck[ck.length - 1];) ck.pop();
          return ck.length > 0 && (yk += ".", yk += ck.map((kk => kk.toString(16).toUpperCase())).join(".")), yk
        }
        if ("vp8" === Rk) return "vp8";
        if ("vp9" === Rk) {
          if (!ck) {
            const Rk = kk.width * kk.height;
            let jk = (0, Yk.nc)(Ck).level;
            for (const kk of Ck)
              if (Rk <= kk.maxPictureSize) {
                jk = kk.level;
                break
              } return `vp09.00.${jk.toString().padStart(2,"0")}.08`
          }
          let Rk = `vp09.${ck.profile.toString().padStart(2,"0")}.${ck.level.toString().padStart(2,"0")}.${ck.bitDepth.toString().padStart(2,"0")}.${ck.chromaSubsampling.toString().padStart(2,"0")}`;
          return Rk += `.${ck.colourPrimaries.toString().padStart(2,"0")}.${ck.transferCharacteristics.toString().padStart(2,"0")}.${ck.matrixCoefficients.toString().padStart(2,"0")}.${ck.videoFullRangeFlag.toString().padStart(2,"0")}`, Rk.endsWith(Gk) && (Rk = Rk.slice(0, -15)), Rk
        }
        if ("av1" === Rk) {
          if (!yk) {
            const Rk = kk.width * kk.height;
            let jk = (0, Yk.nc)(Ck).level;
            for (const kk of Ck)
              if (Rk <= kk.maxPictureSize) {
                jk = kk.level;
                break
              } return `av01.0.${jk.toString().padStart(2,"0")}M.08`
          }
          const Rk = yk.profile,
            jk = yk.level.toString().padStart(2, "0"),
            wk = yk.tier ? "H" : "M",
            Tk = yk.bitDepth.toString().padStart(2, "0"),
            ck = yk.monochrome ? "1" : "0",
            Uk = 100 * yk.chromaSubsamplingX + 10 * yk.chromaSubsamplingY + 1 * (yk.chromaSubsamplingX && yk.chromaSubsamplingY ? yk.chromaSamplePosition : 0);
          let Ak, Ek, Gk, Dk;
          (0, rk.t)(yk) ? (Ak = yk.colourPrimaries, Ek = yk.transferCharacteristics, Gk = yk.matrixCoefficients, Dk = yk.videoFullRangeFlag) : (Ak = Qk?.primaries ? Yk.h[Qk.primaries] : 1, Ek = Qk?.transfer ? Yk.y[Qk.transfer] : 1, Gk = Qk?.matrix ? Yk.r[Qk.matrix] : 1, Dk = Qk?.fullRange ? 1 : 0);
          let bk = `av01.${Rk}.${jk}${wk}.${Tk}`;
          return bk += `.${ck}.${Uk.toString().padStart(3,"0")}`, bk += `.${Ak.toString().padStart(2,"0")}`, bk += `.${Ek.toString().padStart(2,"0")}`, bk += `.${Gk.toString().padStart(2,"0")}`, bk += `.${Dk}`, bk.endsWith(Lk) && (bk = bk.slice(0, -17)), bk
        }
        if ("prores" === Rk) return Uk ?? "apch";
        throw null !== Rk && (0, Yk.N)(Rk), new TypeError(`Unhandled codec '${Rk}'.`)
      },
      qk = (kk, Rk, jk) => {
        if ("aac" === kk) return Rk >= 2 && jk <= 24e3 ? "mp4a.40.29" : jk <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === kk) return "mp3";
        if ("opus" === kk) return "opus";
        if ("vorbis" === kk) return "vorbis";
        if ("flac" === kk) return "flac";
        if ("ac3" === kk) return "ac-3";
        if ("eac3" === kk) return "ec-3";
        if ("dts" === kk) return "dtsc";
        if (wk.includes(kk)) return kk;
        throw new TypeError(`Unhandled codec '${kk}'.`)
      },
      nk = 48e3,
      Kk = /^pcm-([usf])(\d+)(be)?$/,
      ak = kk => {
        if ((0, Yk.O)(wk.includes(kk)), "ulaw" === kk) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === kk) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const Rk = Kk.exec(kk);
        let jk;
        (0, Yk.O)(Rk), jk = "u" === Rk[1] ? "unsigned" : "s" === Rk[1] ? "signed" : "float";
        return {
          dataType: jk,
          sampleSize: Number(Rk[2]) / 8,
          littleEndian: "be" !== Rk[3],
          silentValue: "pcm-u8" === kk ? 128 : 0
        }
      },
      pk = kk => kk.startsWith("avc1") || kk.startsWith("avc3") ? "avc" : kk.startsWith("hev1") || kk.startsWith("hvc1") ? "hevc" : "vp8" === kk ? "vp8" : kk.startsWith("vp09") ? "vp9" : kk.startsWith("av01") ? "av1" : Dk.includes(kk) ? "prores" : "mp3" === kk || "mp4a.69" === kk || "mp4a.6B" === kk || "mp4a.6b" === kk || "mp4a.40.34" === kk ? "mp3" : kk.startsWith("mp4a.40.") || "mp4a.67" === kk ? "aac" : "opus" === kk || "Opus" === kk ? "opus" : "vorbis" === kk ? "vorbis" : "flac" === kk ? "flac" : "ac-3" === kk || "ac3" === kk ? "ac3" : "ec-3" === kk || "eac3" === kk ? "eac3" : bk.includes(kk) ? "dts" : "ulaw" === kk ? "ulaw" : "alaw" === kk ? "alaw" : Kk.test(kk) ? kk : "webvtt" === kk ? "webvtt" : null,
      zk = kk => "avc" === kk ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === kk ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      Fk = kk => "aac" === kk ? {
        aac: {
          format: "aac"
        }
      } : "opus" === kk ? {
        opus: {
          format: "opus"
        }
      } : {},
      Hk = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...Dk],
      Zk = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      tk = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      Xk = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      xk = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      Jk = (kk, Rk) => {
        if (!kk) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof kk) throw new TypeError("Video chunk metadata must be an object.");
        if (!kk.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof kk.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof kk.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!Hk.some((Rk => kk.decoderConfig.codec.startsWith(Rk)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(kk.decoderConfig.codedWidth) || kk.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(kk.decoderConfig.codedHeight) || kk.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== kk.decoderConfig.displayAspectWidth && (!Number.isInteger(kk.decoderConfig.displayAspectWidth) || kk.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== kk.decoderConfig.displayAspectHeight && (!Number.isInteger(kk.decoderConfig.displayAspectHeight) || kk.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== kk.decoderConfig.displayAspectWidth !== (void 0 !== kk.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== kk.decoderConfig.description && !(0, Yk.Fb)(kk.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== kk.decoderConfig.colorSpace) {
          const {
            colorSpace: Rk
          } = kk.decoderConfig;
          if ("object" !== typeof Rk) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const jk = Object.keys(Yk.h);
          if (null != Rk.primaries && !jk.includes(Rk.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${jk.join(", ")}.`);
          const rk = Object.keys(Yk.y);
          if (null != Rk.transfer && !rk.includes(Rk.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${rk.join(", ")}.`);
          const Qk = Object.keys(Yk.r);
          if (null != Rk.matrix && !Qk.includes(Rk.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${Qk.join(", ")}.`);
          if (null != Rk.fullRange && "boolean" !== typeof Rk.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (kk.decoderConfig.codec.startsWith("avc1") || kk.decoderConfig.codec.startsWith("avc3")) {
          if (!Zk.test(kk.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (kk.decoderConfig.codec.startsWith("hev1") || kk.decoderConfig.codec.startsWith("hvc1")) {
          if (!tk.test(kk.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (kk.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== kk.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (kk.decoderConfig.codec.startsWith("vp09")) {
          if (!Xk.test(kk.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (kk.decoderConfig.codec.startsWith("av01")) {
          if (!xk.test(kk.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (Dk.some((Rk => kk.decoderConfig.codec.startsWith(Rk))) && !Dk.some((Rk => kk.decoderConfig.codec === Rk))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Dk.join(", ")}.`);
        if (null !== Rk && pk(kk.decoderConfig.codec) !== Rk) throw new TypeError(`Video chunk metadata decoder configuration codec string '${kk.decoderConfig.codec}' does not fit to the track codec '${Rk}'.`)
      },
      Nk = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      vk = (kk, Rk) => {
        if (!kk) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof kk) throw new TypeError("Audio chunk metadata must be an object.");
        if (!kk.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof kk.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof kk.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!Nk.some((Rk => kk.decoderConfig.codec.startsWith(Rk)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(kk.decoderConfig.sampleRate) || kk.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(kk.decoderConfig.numberOfChannels) || kk.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== kk.decoderConfig.description && !(0, Yk.Fb)(kk.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (kk.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== kk.decoderConfig.codec && "mp4a.6B" !== kk.decoderConfig.codec && "mp4a.6b" !== kk.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(kk.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (kk.decoderConfig.codec.startsWith("mp3") || kk.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== kk.decoderConfig.codec && "mp4a.69" !== kk.decoderConfig.codec && "mp4a.6B" !== kk.decoderConfig.codec && "mp4a.6b" !== kk.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (kk.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== kk.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (kk.decoderConfig.description && kk.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (kk.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== kk.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!kk.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (kk.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== kk.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const Rk = 42;
          if (!kk.decoderConfig.description || kk.decoderConfig.description.byteLength < Rk) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (kk.decoderConfig.codec.startsWith("ac-3") || kk.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== kk.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (kk.decoderConfig.codec.startsWith("ec-3") || kk.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== kk.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (kk.decoderConfig.codec.startsWith("dts")) {
          if (!bk.includes(kk.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${bk.join(", ")}.`)
        } else if ((kk.decoderConfig.codec.startsWith("pcm") || kk.decoderConfig.codec.startsWith("ulaw") || kk.decoderConfig.codec.startsWith("alaw")) && !wk.includes(kk.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${wk.join(", ")}).`);
        if (null !== Rk && pk(kk.decoderConfig.codec) !== Rk) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${kk.decoderConfig.codec}' does not fit to the track codec '${Rk}'.`)
      },
      fk = kk => {
        if (!kk) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof kk) throw new TypeError("Subtitle metadata must be an object.");
        if (!kk.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof kk.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof kk.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  42871: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Ck,
      g: () => Ak,
      h: () => bk,
      l: () => ck,
      p: () => Bk,
      s: () => yk,
      t: () => wk
    });
    var rk = jk(42817),
      Yk = jk(42794),
      Qk = jk(42880);
    new Map, new Map;
    const wk = kk => {
        if (!kk || "object" !== typeof kk) throw new TypeError("Encoding config must be an object.");
        if (!rk.p.includes(kk.codec)) throw new TypeError(`Invalid video codec '${kk.codec}'. Must be one of: ${rk.p.join(", ")}.`);
        const Rk = kk.bitrate;
        if (void 0 === kk.quality && void 0 === Rk) throw new TypeError("config.quality must be provided.");
        if (void 0 !== kk.quality && void 0 !== Rk) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== kk.quality && !(kk.quality instanceof Ck)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== Rk && !(Rk instanceof Ck) && (!Number.isInteger(Rk) || Rk <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== kk.keyFrameInterval && (!Number.isFinite(kk.keyFrameInterval) || kk.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== kk.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(kk.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== kk.transform) {
          if ("object" !== typeof kk.transform || !kk.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== kk.transform.width && (!Number.isInteger(kk.transform.width) || kk.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== kk.transform.height && (!Number.isInteger(kk.transform.height) || kk.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== kk.transform.fit && !["fill", "contain", "cover"].includes(kk.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== kk.transform.width && void 0 !== kk.transform.height && void 0 === kk.transform.fit && !["fill", "contain", "cover"].includes(kk.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== kk.transform.fit && ["fill", "contain", "cover"].includes(kk.sizeChangeBehavior) && kk.transform.fit !== kk.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== kk.transform.rotate && ![0, 90, 180, 270].includes(kk.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== kk.transform.flip && "boolean" !== typeof kk.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== kk.transform.crop && (0, Qk.l)(kk.transform.crop, "config.transform."), void 0 !== kk.transform.process && "function" !== typeof kk.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== kk.transform.frameRate && (!Number.isFinite(kk.transform.frameRate) || kk.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== kk.transform.force && "boolean" !== typeof kk.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== kk.onEncodedPacket && "function" !== typeof kk.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== kk.onEncoderConfig && "function" !== typeof kk.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== kk.onEncodedSample && "function" !== typeof kk.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        Tk(kk.codec, kk)
      },
      Tk = (kk, Rk) => {
        if (!Rk || "object" !== typeof Rk) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== Rk.alpha && !["discard", "keep"].includes(Rk.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const jk = Rk.bitrateMode;
        if (void 0 !== jk && !["constant", "variable"].includes(jk)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== Rk.latencyMode && !["quality", "realtime"].includes(Rk.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== Rk.fullCodecString && "string" !== typeof Rk.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== Rk.fullCodecString && (0, rk.N)(Rk.fullCodecString) !== kk) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${kk}).`);
        if (void 0 !== Rk.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(Rk.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== Rk.scalabilityMode && "string" !== typeof Rk.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== Rk.contentHint && "string" !== typeof Rk.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      ck = kk => {
        const Rk = kk.bitrateMode,
          jk = kk.quality._toVideoRateControl(kk.codec, kk.width, kk.height, Rk),
          Qk = (Rk, jk, Yk) => ({
            codec: kk.fullCodecString ?? (0, rk.y)(kk.codec, kk.width, kk.height, Yk, "keep" === kk.alpha),
            width: kk.width,
            height: kk.height,
            displayWidth: kk.squarePixelWidth,
            displayHeight: kk.squarePixelHeight,
            bitrate: Rk,
            bitrateMode: jk,
            alpha: kk.alpha ?? "discard",
            framerate: kk.framerate,
            latencyMode: kk.latencyMode,
            hardwareAcceleration: kk.hardwareAcceleration,
            scalabilityMode: kk.scalabilityMode,
            contentHint: kk.contentHint,
            ...(0, rk.M)(kk.codec)
          }),
          wk = [];
        return null !== jk.quantizer && wk.push({
          config: Qk(void 0, "quantizer", jk.bitrate),
          quantizer: jk.quantizer
        }), "quantizer" !== jk.bitrateMode && wk.push({
          config: Qk(jk.bitrate, jk.bitrateMode, jk.bitrate),
          quantizer: null
        }), (0, Yk.O)(wk.length > 0), wk
      },
      yk = kk => {
        if (!kk || "object" !== typeof kk) throw new TypeError("Encoding config must be an object.");
        if (!rk.d.includes(kk.codec)) throw new TypeError(`Invalid audio codec '${kk.codec}'. Must be one of: ${rk.d.join(", ")}.`);
        const Rk = kk.bitrate;
        if (void 0 === kk.quality && void 0 === Rk && !rk.l.includes(kk.codec) && "flac" !== kk.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== kk.quality && void 0 !== Rk) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== kk.quality && !(kk.quality instanceof Ck)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== Rk && !(Rk instanceof Ck) && (!Number.isInteger(Rk) || Rk <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== kk.transform) {
          if ("object" !== typeof kk.transform || !kk.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== kk.transform.numberOfChannels && (!Number.isInteger(kk.transform.numberOfChannels) || kk.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== kk.transform.sampleRate && (!Number.isInteger(kk.transform.sampleRate) || kk.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== kk.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(kk.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== kk.transform.process && "function" !== typeof kk.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== kk.onEncodedPacket && "function" !== typeof kk.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== kk.onEncoderConfig && "function" !== typeof kk.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== kk.onEncodedSample && "function" !== typeof kk.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        Uk(kk.codec, kk)
      },
      Uk = (kk, Rk) => {
        if (!Rk || "object" !== typeof Rk) throw new TypeError("Encoding options must be an object.");
        const jk = Rk.bitrateMode;
        if (void 0 !== jk && !["constant", "variable"].includes(jk)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== Rk.fullCodecString && "string" !== typeof Rk.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== Rk.fullCodecString && (0, rk.N)(Rk.fullCodecString) !== kk) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${kk}).`)
      },
      Ak = kk => {
        const Rk = kk.bitrateMode;
        return {
          codec: kk.fullCodecString ?? (0, rk.v)(kk.codec, kk.numberOfChannels, kk.sampleRate),
          numberOfChannels: kk.numberOfChannels,
          sampleRate: kk.sampleRate,
          bitrate: kk.quality?._toAudioBitrate(kk.codec),
          bitrateMode: kk.quality?._bitrateMode ?? Rk,
          ...(0, rk.L)(kk.codec)
        }
      };
    class Ck {
      constructor(kk) {
        if ("number" !== typeof kk && "string" !== typeof kk || (kk = {
            quality: kk
          }), !kk || "object" !== typeof kk) throw new TypeError("options must be an object.");
        if (void 0 !== kk.bitrateMode && !["constant", "variable"].includes(kk.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in kk) {
          if ("string" === typeof kk.quality ? !(kk.quality in Ek) : "number" !== typeof kk.quality || Number.isNaN(kk.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== kk.preferBitrate && "boolean" !== typeof kk.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in kk || "quantizer" in kk) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof kk.quality ? Ek[kk.quality] : kk.quality, this._preferBitrate = kk.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== kk.bitrate && (!Number.isInteger(kk.bitrate) || kk.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== kk.quantizer && (!Number.isInteger(kk.quantizer) || kk.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === kk.bitrate && void 0 === kk.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in kk) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = kk.bitrate, this._quantizer = kk.quantizer
        }
        this._bitrateMode = kk.bitrateMode
      }
      _toVideoRateControl(kk, Rk, jk, rk) {
        const Qk = Gk[kk];
        let wk, Tk = null,
          ck = this._bitrateMode ?? rk ?? "variable";
        if (void 0 !== this._quantizer) {
          if (Qk)
            if (this._quantizer < Qk.min || this._quantizer > Qk.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${kk}'; must be between ${Qk.min} and ${Qk.max}.`)
            } else Tk = this._quantizer, void 0 === this._bitrate && (ck = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${kk}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && Qk && !this._preferBitrate && ((0, Yk.O)(void 0 !== this._quality), Tk = (0, Yk.$)(Math.round((0, Yk.oc)(Qk.worst, Qk.best, this._quality)), Qk.min, Qk.max));
        if (void 0 !== this._bitrate) wk = this._bitrate;
        else {
          let rk = this._quality;
          void 0 === rk && ((0, Yk.O)(null !== Tk && Qk), rk = (0, Yk.$)((Tk - Qk.worst) / (Qk.best - Qk.worst), 0, 1)), wk = Dk(kk, Rk, jk, Lk(rk))
        }
        return {
          quantizer: Tk,
          bitrate: wk,
          bitrateMode: ck
        }
      }
      _toVideoBitrate(kk, Rk, jk) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, Yk.O)(void 0 !== this._quality), Dk(kk, Rk, jk, Lk(this._quality)))
      }
      _toAudioBitrate(kk) {
        if (rk.l.includes(kk) || "flac" === kk) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const Rk = Lk(this._quality),
          jk = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [kk];
        if (!jk) throw new Error(`Unhandled codec: ${kk}`);
        let Yk = jk * Rk;
        if ("aac" === kk) {
          Yk = [96e3, 128e3, 16e4, 192e3].reduce(((kk, Rk) => Math.abs(Rk - Yk) < Math.abs(kk - Yk) ? Rk : kk))
        } else if ("opus" === kk || "vorbis" === kk) Yk = Math.max(6e3, Yk);
        else if ("mp3" === kk) {
          Yk = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((kk, Rk) => Math.abs(Rk - Yk) < Math.abs(kk - Yk) ? Rk : kk))
        }
        return 1e3 * Math.round(Yk / 1e3)
      }
    }
    const Ek = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      Gk = {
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
      Lk = kk => .3 * Math.exp(2.5538 * kk),
      Dk = (kk, Rk, jk, rk) => {
        const Yk = Rk * jk,
          Qk = 3e6,
          wk = Qk * Math.pow(Yk / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [kk] * rk;
        return 1e3 * Math.ceil(wk / 1e3)
      },
      bk = (kk, Rk) => "avc" === kk ? {
        avc: {
          quantizer: Rk
        }
      } : "hevc" === kk ? {
        hevc: {
          quantizer: Rk
        }
      } : "vp9" === kk ? {
        vp9: {
          quantizer: Rk
        }
      } : "av1" === kk ? {
        av1: {
          quantizer: Rk
        }
      } : void(0, Yk.O)(!1),
      Bk = (kk, Rk) => void 0 !== kk ? kk : void 0 !== Rk ? Rk instanceof Ck ? Rk : new Ck({
        bitrate: Rk
      }) : void 0
  },
  42833: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk
    });
    var rk, Yk = jk(42794);
    ! function(kk) {
      kk[kk.Silent = 0] = "Silent", kk[kk.Errors = 1] = "Errors", kk[kk.Warnings = 2] = "Warnings", kk[kk.Info = 3] = "Info"
    }(rk || (rk = {}));
    class Qk {
      constructor() {}
      static get level() {
        return Qk._level
      }
      static set level(kk) {
        if (kk !== rk.Silent && kk !== rk.Errors && kk !== rk.Warnings && kk !== rk.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        Qk._level = kk
      }
      static get _emitter() {
        return Qk._emitterInstance ??= new Yk.m
      }
      static on(kk, Rk, jk) {
        return Qk._emitter.on(kk, Rk, jk)
      }
      static _error() {
        for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
        Qk._emitter._emit("error", Rk), Qk._level >= rk.Errors && console.error(...Rk)
      }
      static _warn() {
        for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
        Qk._emitter._emit("warn", Rk), Qk._level >= rk.Warnings && console.warn(...Rk)
      }
      static _info() {
        for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
        Qk._emitter._emit("info", Rk), Qk._level >= rk.Info && console.info(...Rk)
      }
    }
    Qk._level = rk.Info, Qk._emitterInstance = null
  },
  42889: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => yk,
      g: () => Uk,
      i: () => ck,
      j: () => Ak,
      k: () => wk
    });
    jk(42808);
    var rk = jk(42817);
    jk(42794), jk(42843);
    var Yk = jk(42864);
    jk(42880), jk(42871);
    jk(42825), jk(42833), "function" === typeof SuppressedError && SuppressedError;
    class Qk {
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
      async _flushAndClose(kk) {}
      close() {
        if (this._closingPromise) return;
        const kk = this._connectedTrack;
        if (!kk) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === kk.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== kk.output.state && "finalized" !== kk.output.state && kk.output._muxer.onTrackClose(kk)
        })()
      }
      async _flushOrWaitForOngoingClose(kk) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(kk), this._closed = !0
        })()
      }
    }
    class wk extends Qk {
      constructor(kk) {
        if (super(), !rk.p.includes(kk)) throw new TypeError(`Invalid video codec '${kk}'. Must be one of: ${rk.p.join(", ")}.`);
        this._codec = kk
      }
    }
    const Tk = (kk, Rk) => {
      if (kk.metadata.hasOnlyKeyPackets && "key" !== Rk.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class ck extends wk {
      constructor(kk) {
        super(kk)
      }
      add(kk, Rk) {
        if (!(kk instanceof Yk.d)) throw new TypeError("packet must be an EncodedPacket.");
        if (kk.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== Rk && (!Rk || "object" !== typeof Rk)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), Tk(this._connectedTrack, kk), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, kk, Rk)
      }
    }
    class yk extends Qk {
      constructor(kk) {
        if (super(), !rk.d.includes(kk)) throw new TypeError(`Invalid audio codec '${kk}'. Must be one of: ${rk.d.join(", ")}.`);
        this._codec = kk
      }
    }
    class Uk extends yk {
      constructor(kk) {
        super(kk)
      }
      add(kk, Rk) {
        if (!(kk instanceof Yk.d)) throw new TypeError("packet must be an EncodedPacket.");
        if (kk.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== Rk && (!Rk || "object" !== typeof Rk)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, kk, Rk)
      }
    }
    class Ak extends Qk {
      constructor(kk) {
        if (super(), !rk.o.includes(kk)) throw new TypeError(`Invalid subtitle codec '${kk}'. Must be one of: ${rk.o.join(", ")}.`);
        this._codec = kk
      }
    }
  },
  42798: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Qk,
      d: () => ck,
      e: () => Yk,
      i: () => Tk,
      k: () => wk,
      o: () => yk
    });
    var rk = jk(42794);
    class Yk {
      constructor(kk, Rk) {
        if (this.data = kk, this.mimeType = Rk, !(kk instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof Rk) throw new TypeError("mimeType must be a string.")
      }
    }
    class Qk {
      constructor(kk, Rk, jk, rk) {
        if (this.data = kk, this.mimeType = Rk, this.name = jk, this.description = rk, !(kk instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== Rk && "string" !== typeof Rk) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== jk && "string" !== typeof jk) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== rk && "string" !== typeof rk) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const wk = kk => {
        if (!kk || "object" !== typeof kk) throw new TypeError("tags must be an object.");
        if (void 0 !== kk.title && "string" !== typeof kk.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== kk.description && "string" !== typeof kk.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== kk.artist && "string" !== typeof kk.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== kk.album && "string" !== typeof kk.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== kk.albumArtist && "string" !== typeof kk.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== kk.trackNumber && (!Number.isInteger(kk.trackNumber) || kk.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== kk.tracksTotal && (!Number.isInteger(kk.tracksTotal) || kk.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== kk.discNumber && (!Number.isInteger(kk.discNumber) || kk.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== kk.discsTotal && (!Number.isInteger(kk.discsTotal) || kk.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== kk.genre && "string" !== typeof kk.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== kk.date && (!(kk.date instanceof Date) || Number.isNaN(kk.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== kk.beatsPerMinute && (!Number.isInteger(kk.beatsPerMinute) || kk.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== kk.lyrics && "string" !== typeof kk.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== kk.images) {
          if (!Array.isArray(kk.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const Rk of kk.images) {
            if (!Rk || "object" !== typeof Rk) throw new TypeError("Each image in tags.images must be an object.");
            if (!(Rk.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof Rk.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(Rk.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== kk.comment && "string" !== typeof kk.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== kk.raw) {
          if (!kk.raw || "object" !== typeof kk.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const Rk of Object.values(kk.raw))
            if (null !== Rk && "string" !== typeof Rk && (!Array.isArray(Rk) || !Rk.every((kk => "string" === typeof kk))) && !(Rk instanceof Uint8Array) && !(Rk instanceof Yk) && !(Rk instanceof Qk) && !(0, rk.$b)(Rk)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      Tk = kk => void 0 === kk.title && void 0 === kk.description && void 0 === kk.artist && void 0 === kk.album && void 0 === kk.albumArtist && void 0 === kk.trackNumber && void 0 === kk.tracksTotal && void 0 === kk.discNumber && void 0 === kk.discsTotal && void 0 === kk.genre && void 0 === kk.beatsPerMinute && void 0 === kk.date && void 0 === kk.lyrics && (!kk.images || 0 === kk.images.length) && void 0 === kk.comment && (void 0 === kk.raw || 0 === Object.keys(kk.raw).length),
      ck = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      yk = kk => {
        if (!kk || "object" !== typeof kk) throw new TypeError("disposition must be an object.");
        if (void 0 !== kk.default && "boolean" !== typeof kk.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== kk.primary && "boolean" !== typeof kk.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== kk.forced && "boolean" !== typeof kk.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== kk.original && "boolean" !== typeof kk.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== kk.commentary && "boolean" !== typeof kk.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== kk.hearingImpaired && "boolean" !== typeof kk.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== kk.visuallyImpaired && "boolean" !== typeof kk.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  42794: (kk, Rk, jk) => {
    function rk(kk) {
      if (!kk) throw new Error("Assertion failed.")
    }
    jk.d(Rk, {
      $: () => hk,
      $b: () => sR,
      $c: () => mk,
      Ab: () => RR,
      Ac: () => qR,
      C: () => Kk,
      Cb: () => dR,
      D: () => Wk,
      Ec: () => jR,
      Fb: () => Xk,
      G: () => pR,
      Gc: () => fk,
      Hb: () => ER,
      Hc: () => Ik,
      J: () => aR,
      Jb: () => LR,
      Kc: () => dk,
      Mc: () => Nk,
      N: () => Vk,
      Nb: () => AR,
      O: () => rk,
      P: () => vk,
      Qc: () => Ak,
      Rb: () => YR,
      Rc: () => Mk,
      Sc: () => Ok,
      T: () => lR,
      Vb: () => zk,
      Vc: () => Ek,
      X: () => Jk,
      Yb: () => Bk,
      Yc: () => NR,
      _: () => ck,
      _b: () => nR,
      _c: () => Pk,
      ad: () => uk,
      cc: () => bR,
      d: () => xk,
      db: () => vR,
      dc: () => bk,
      dd: () => zR,
      eb: () => BR,
      ec: () => yR,
      ed: () => ak,
      fb: () => tk,
      gd: () => pk,
      h: () => Fk,
      hb: () => Lk,
      ic: () => KR,
      jb: () => wR,
      kb: () => yk,
      kd: () => iR,
      l: () => TR,
      m: () => VR,
      mc: () => IR,
      nc: () => Dk,
      nd: () => qk,
      ob: () => ik,
      oc: () => gk,
      p: () => Tk,
      qc: () => GR,
      qd: () => Sk,
      r: () => Zk,
      sb: () => kR,
      t: () => Qk,
      td: () => SR,
      uc: () => ek,
      wb: () => sk,
      wc: () => Gk,
      wd: () => FR,
      x: () => QR,
      xd: () => fR,
      y: () => Hk,
      yc: () => wk,
      yd: () => lk
    });
    const Yk = Math.PI / 180,
      Qk = 180 / Math.PI,
      wk = kk => {
        const Rk = (kk % 360 + 360) % 360;
        if (0 === Rk || 90 === Rk || 180 === Rk || 270 === Rk) return Rk;
        throw new Error(`Invalid rotation ${kk}.`)
      },
      Tk = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      ck = (kk, Rk, jk) => {
        const [rk, Yk, , Qk, wk] = kk, Tk = Math.abs(rk) * Rk + Math.abs(Qk) * jk, ck = Math.abs(Yk) * Rk + Math.abs(wk) * jk;
        return Gk(Gk(Ck(-Rk / 2, -jk / 2), kk), Ck(Tk / 2, ck / 2))
      },
      yk = kk => {
        const [Rk, jk] = kk, rk = Math.atan2(jk, Uk(kk) ? -Rk : Rk);
        return wk(Ok(rk * Qk, 90))
      },
      Uk = kk => {
        const [Rk, jk, , rk, Yk] = kk;
        return Rk * Yk - jk * rk < 0
      },
      Ak = kk => {
        const Rk = kk * Yk,
          jk = Math.round(Math.cos(Rk)),
          rk = Math.round(Math.sin(Rk));
        return [jk, rk, 0, -rk, jk, 0, 0, 0, 1]
      },
      Ck = (kk, Rk) => [1, 0, 0, 0, 1, 0, kk, Rk, 1],
      Ek = (kk, Rk) => [kk, 0, 0, 0, Rk, 0, 0, 0, 1],
      Gk = (kk, Rk) => {
        const jk = new Array(9);
        for (let rk = 0; rk < 3; rk++)
          for (let Yk = 0; Yk < 3; Yk++) jk[3 * rk + Yk] = kk[3 * rk] * Rk[Yk] + kk[3 * rk + 1] * Rk[3 + Yk] + kk[3 * rk + 2] * Rk[6 + Yk];
        return jk
      },
      Lk = (kk, Rk, jk, rk) => ({
        rotation: wk(kk + (Rk ? -jk : jk)),
        flip: Rk !== rk
      }),
      Dk = kk => kk && kk[kk.length - 1],
      bk = kk => kk >= 0 && kk < 2 ** 32,
      Bk = kk => kk >= -(2 ** 31) && kk < 2 ** 31,
      Ik = kk => {
        let Rk = 0;
        for (; 0 === kk.readBits(1) && Rk < 32;) Rk++;
        if (Rk >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << Rk) - 1 + kk.readBits(Rk)
      },
      dk = kk => {
        const Rk = Ik(kk);
        return 0 === (1 & Rk) ? -(Rk >> 1) : Rk + 1 >> 1
      },
      lk = (kk, Rk, jk, rk) => {
        for (let Yk = Rk; Yk < jk; Yk++) {
          const Rk = Math.floor(Yk / 8);
          let Qk = kk[Rk];
          const wk = 7 - (7 & Yk);
          Qk &= ~(1 << wk), Qk |= (rk & 1 << jk - Yk - 1) >> jk - Yk - 1 << wk, kk[Rk] = Qk
        }
      },
      Sk = kk => kk.constructor === Uint8Array ? kk : ArrayBuffer.isView(kk) ? new Uint8Array(kk.buffer, kk.byteOffset, kk.byteLength) : new Uint8Array(kk),
      qk = kk => kk.constructor === DataView ? kk : ArrayBuffer.isView(kk) ? new DataView(kk.buffer, kk.byteOffset, kk.byteLength) : new DataView(kk),
      nk = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const Rk = new Uint8Array(3 * kk.length);
          let jk = 0;
          for (let rk = 0; rk < kk.length; rk++) {
            let Yk = kk.charCodeAt(rk);
            if (Yk < 128) Rk[jk++] = Yk;
            else if (Yk < 2048) Rk[jk++] = 192 | Yk >> 6, Rk[jk++] = 128 | 63 & Yk;
            else if (Yk < 55296 || Yk > 57343) Rk[jk++] = 224 | Yk >> 12, Rk[jk++] = 128 | Yk >> 6 & 63, Rk[jk++] = 128 | 63 & Yk;
            else {
              const Qk = rk + 1 < kk.length ? kk.charCodeAt(rk + 1) : 0;
              Yk < 56320 && Qk >= 56320 && Qk <= 57343 ? (Yk = 65536 + (Yk - 55296 << 10) + (Qk - 56320), rk++, Rk[jk++] = 240 | Yk >> 18, Rk[jk++] = 128 | Yk >> 12 & 63, Rk[jk++] = 128 | Yk >> 6 & 63, Rk[jk++] = 128 | 63 & Yk) : (Rk[jk++] = 239, Rk[jk++] = 191, Rk[jk++] = 189)
            }
          }
          return Rk.slice(0, jk)
        }
      },
      Kk = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const Rk = kk.trim().toLowerCase();
          if ("utf-8" === Rk || "utf8" === Rk || "unicode-1-1-utf-8" === Rk) this.encoding = "utf-8";
          else if ("utf-16le" === Rk || "utf-16" === Rk) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== Rk) throw new RangeError(`The encoding label provided ('${kk}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(kk) {
          const Rk = kk ? Sk(kk) : new Uint8Array(0),
            jk = [];
          if ("utf-8" === this.encoding) {
            let kk = Rk.length >= 3 && 239 === Rk[0] && 187 === Rk[1] && 191 === Rk[2] ? 3 : 0;
            for (; kk < Rk.length;) {
              const rk = Rk[kk];
              if (rk < 128) {
                jk.push(rk), kk++;
                continue
              }
              let Yk, Qk;
              if (rk >= 194 && rk < 224) Yk = 1, Qk = 31 & rk;
              else if (rk >= 224 && rk < 240) Yk = 2, Qk = 15 & rk;
              else {
                if (!(rk >= 240 && rk < 245)) {
                  jk.push(65533), kk++;
                  continue
                }
                Yk = 3, Qk = 7 & rk
              }
              let wk = 224 === rk ? 160 : 240 === rk ? 144 : 128,
                Tk = 237 === rk ? 159 : 244 === rk ? 143 : 191,
                ck = 1;
              for (; ck <= Yk; ck++) {
                const jk = kk + ck < Rk.length ? Rk[kk + ck] : 0;
                if (jk < wk || jk > Tk) break;
                Qk = Qk << 6 | 63 & jk, wk = 128, Tk = 191
              }
              kk += ck, ck <= Yk ? jk.push(65533) : Qk >= 65536 ? (Qk -= 65536, jk.push(55296 | Qk >> 10, 56320 | 1023 & Qk)) : jk.push(Qk)
            }
          } else {
            const kk = "utf-16le" === this.encoding,
              rk = kk ? 255 : 254,
              Yk = kk ? 254 : 255;
            let Qk = Rk.length >= 2 && Rk[0] === rk && Rk[1] === Yk ? 2 : 0;
            for (; Qk + 1 < Rk.length;) {
              const rk = kk ? Rk[Qk] | Rk[Qk + 1] << 8 : Rk[Qk] << 8 | Rk[Qk + 1];
              if (Qk += 2, rk >= 55296 && rk <= 56319) {
                const Yk = Qk + 1 < Rk.length ? kk ? Rk[Qk] | Rk[Qk + 1] << 8 : Rk[Qk] << 8 | Rk[Qk + 1] : -1;
                Yk >= 56320 && Yk <= 57343 ? (jk.push(rk, Yk), Qk += 2) : jk.push(65533)
              } else rk >= 56320 && rk <= 57343 ? jk.push(65533) : jk.push(rk)
            }
            Qk < Rk.length && jk.push(65533)
          }
          let rk = "";
          for (let Yk = 0; Yk < jk.length; Yk += 8192) rk += String.fromCharCode(...jk.slice(Yk, Yk + 8192));
          return rk
        }
      },
      ak = new Kk,
      pk = new nk,
      zk = kk => {
        for (let Rk = 0; Rk < kk.length; Rk++) {
          if (kk.charCodeAt(Rk) > 255) return !1
        }
        return !0
      },
      Fk = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      Hk = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      Zk = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      tk = kk => !kk || null == kk.primaries && null == kk.transfer && null == kk.matrix && null == kk.fullRange,
      Xk = kk => kk instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && kk instanceof SharedArrayBuffer || ArrayBuffer.isView(kk);
    class xk {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let kk;
        const Rk = new Promise((Rk => {
            let jk = !1;
            kk = () => {
              jk || (Rk(), this.pending--, jk = !0)
            }
          })),
          jk = this.currentPromise;
        return this.currentPromise = Rk, this.pending++, await jk, kk
      }
    }
    const Jk = kk => [...kk].map((kk => kk.toString(16).padStart(2, "0"))).join(""),
      Nk = kk => (kk = (kk = (kk = (kk = (kk = kk >> 1 & 1431655765 | (1431655765 & kk) << 1) >> 2 & 858993459 | (858993459 & kk) << 2) >> 4 & 252645135 | (252645135 & kk) << 4) >> 8 & 16711935 | (16711935 & kk) << 8) >> 16 & 65535 | (65535 & kk) << 16) >>> 0,
      vk = (kk, Rk, jk) => {
        let rk = 0,
          Yk = kk.length - 1,
          Qk = -1;
        for (; rk <= Yk;) {
          const wk = rk + (Yk - rk + 1) / 2 | 0;
          jk(kk[wk]) <= Rk ? (Qk = wk, rk = wk + 1) : Yk = wk - 1
        }
        return Qk
      },
      fk = () => {
        let kk, Rk;
        return {
          promise: new Promise(((jk, rk) => {
            kk = jk, Rk = rk
          })),
          resolve: kk,
          reject: Rk
        }
      },
      ik = (kk, Rk) => {
        for (let jk = kk.length - 1; jk >= 0; jk--)
          if (Rk(kk[jk])) return jk;
        return -1
      },
      Vk = kk => {
        throw new Error(`Unexpected value: ${kk}`)
      },
      sk = (kk, Rk, jk) => {
        const rk = kk.getUint8(Rk),
          Yk = kk.getUint8(Rk + 1),
          Qk = kk.getUint8(Rk + 2);
        return jk ? rk | Yk << 8 | Qk << 16 : rk << 16 | Yk << 8 | Qk
      },
      uk = (kk, Rk, jk, rk) => {
        jk >>>= 0, jk &= 16777215, rk ? (kk.setUint8(Rk, 255 & jk), kk.setUint8(Rk + 1, jk >>> 8 & 255), kk.setUint8(Rk + 2, jk >>> 16 & 255)) : (kk.setUint8(Rk, jk >>> 16 & 255), kk.setUint8(Rk + 1, jk >>> 8 & 255), kk.setUint8(Rk + 2, 255 & jk))
      },
      Pk = (kk, Rk, jk, rk) => {
        (jk = hk(jk, -8388608, 8388607)) < 0 && (jk = jk + 16777216 & 16777215), uk(kk, Rk, jk, rk)
      },
      mk = (kk, Rk, jk, rk) => {
        rk ? (kk.setUint32(Rk + 0, jk, !0), kk.setInt32(Rk + 4, Math.floor(jk / 2 ** 32), !0)) : (kk.setInt32(Rk + 0, Math.floor(jk / 2 ** 32), !0), kk.setUint32(Rk + 4, jk, !0))
      },
      hk = (kk, Rk, jk) => Math.max(Rk, Math.min(jk, kk)),
      gk = (kk, Rk, jk) => kk + (Rk - kk) * jk,
      ek = (kk, Rk) => kk - Math.floor(kk / Rk) * Rk,
      Wk = "und",
      Ok = (kk, Rk) => Math.round(kk / Rk) * Rk,
      Mk = (kk, Rk) => Math.round(kk * Rk) / Rk,
      kR = (kk, Rk) => Math.floor(kk * Rk) / Rk,
      RR = kk => {
        let Rk = 0;
        for (; kk;) Rk++, kk >>= 1;
        return Rk
      },
      jR = kk => {
        let Rk = 0;
        for (; 0 !== kk;) kk &= kk - 1, Rk++;
        return Rk
      },
      rR = /^[a-z]{3}$/,
      YR = kk => rR.test(kk),
      QR = 1e6 * (1 + Number.EPSILON),
      wR = (kk, Rk) => {
        const jk = kk < 0 ? -1 : 1;
        let rk = 0,
          Yk = 1,
          Qk = 1,
          wk = 0,
          Tk = kk = Math.abs(kk);
        for (;;) {
          const kk = Math.floor(Tk),
            ck = kk * Qk + rk,
            yk = kk * wk + Yk;
          if (yk > Rk) return {
            num: jk * Qk,
            den: wk
          };
          if (rk = Qk, Yk = wk, Qk = ck, wk = yk, Tk = 1 / (Tk - kk), !isFinite(Tk)) break
        }
        return {
          num: jk * Qk,
          den: wk
        }
      };
    class TR {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(kk) {
        return this.currentPromise = this.currentPromise.then(kk)
      }
    }
    let cR = null;
    const yR = () => null !== cR ? cR : cR = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let UR = null;
    const AR = () => null !== UR ? UR : UR = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let CR = null;
    const ER = () => null !== CR ? CR : CR = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const GR = kk => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${kk} is not available in this environment.` : `${kk} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      LR = kk => kk instanceof DOMException && "QuotaExceededError" === kk.name && /reclaimed/i.test(kk.message),
      DR = (async () => {})().constructor,
      bR = kk => kk instanceof DR || kk instanceof Promise || "function" === typeof kk?.then,
      BR = (kk, Rk) => -1 !== kk ? kk : Rk,
      IR = function*(kk) {
        for (const Rk in kk) {
          const jk = kk[Rk];
          void 0 !== jk && (yield {
            key: Rk,
            value: jk
          })
        }
      },
      dR = kk => {
        switch (kk.toLowerCase()) {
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
      lR = kk => {
        let Rk = "";
        for (let jk = 0; jk < kk.length; jk++) Rk += String.fromCharCode(kk[jk]);
        return btoa(Rk)
      },
      SR = (kk, Rk) => {
        if (kk.length !== Rk.length) return !1;
        for (let jk = 0; jk < kk.length; jk++)
          if (kk[jk] !== Rk[jk]) return !1;
        return !0
      },
      qR = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      nR = kk => "number" === typeof kk && !Number.isNaN(kk),
      KR = (kk, Rk) => {
        if (Rk.includes("://")) return Rk;
        if (kk.includes("://")) {
          const Rk = kk.indexOf("?"); - 1 !== Rk && (kk = kk.slice(0, Rk))
        }
        let jk;
        if (Rk.startsWith("/")) {
          const rk = kk.indexOf("://");
          if (-1 === rk) jk = Rk;
          else {
            const Yk = kk.indexOf("/", rk + 3);
            jk = -1 === Yk ? kk + Rk : kk.slice(0, Yk) + Rk
          }
        } else {
          const rk = kk.lastIndexOf("/");
          jk = -1 === rk ? Rk : kk.slice(0, rk + 1) + Rk
        }
        let rk = "";
        const Yk = jk.indexOf("://");
        if (-1 !== Yk) {
          const kk = jk.indexOf("/", Yk + 3); - 1 !== kk && (rk = jk.slice(0, kk), jk = jk.slice(kk))
        }
        const Qk = jk.split("/"),
          wk = [];
        for (const Tk of Qk) ".." === Tk ? wk.pop() : "." !== Tk && wk.push(Tk);
        return rk + wk.join("/")
      },
      aR = (kk, Rk) => {
        let jk = -1,
          rk = 1 / 0;
        for (let Yk = 0; Yk < kk.length; Yk++) {
          const Qk = Rk(kk[Yk]);
          Qk < rk && (rk = Qk, jk = Yk)
        }
        return jk
      },
      pR = (kk, Rk) => {
        let jk = -1,
          rk = -1 / 0;
        for (let Yk = 0; Yk < kk.length; Yk++) {
          const Qk = Rk(kk[Yk]);
          Qk > rk && (rk = Qk, jk = Yk)
        }
        return jk
      },
      zR = kk => {
        rk(Number.isInteger(kk.num)), rk(Number.isInteger(kk.den)), rk(0 !== kk.den);
        let Rk = Math.abs(kk.num),
          jk = Math.abs(kk.den);
        for (; 0 !== jk;) {
          const kk = Rk % jk;
          Rk = jk, jk = kk
        }
        const Yk = Rk || 1;
        return {
          num: kk.num / Yk,
          den: kk.den / Yk
        }
      },
      FR = (kk, Rk) => {
        if ("object" !== typeof kk || !kk) throw new TypeError(`${Rk} must be an object.`);
        if (!Number.isInteger(kk.left) || kk.left < 0) throw new TypeError(`${Rk}.left must be a non-negative integer.`);
        if (!Number.isInteger(kk.top) || kk.top < 0) throw new TypeError(`${Rk}.top must be a non-negative integer.`);
        if (!Number.isInteger(kk.width) || kk.width < 0) throw new TypeError(`${Rk}.width must be a non-negative integer.`);
        if (!Number.isInteger(kk.height) || kk.height < 0) throw new TypeError(`${Rk}.height must be a non-negative integer.`)
      };
    let HR, ZR = 1;
    const oR = new Map,
      tR = new Map,
      XR = () => "undefined" === typeof window,
      xR = () => {
        const kk = new Map,
          Rk = new Map;
        self.onmessage = jk => {
          const rk = jk.data;
          switch (rk.type) {
            case "set-timeout": {
              const Rk = setTimeout((() => {
                kk.delete(rk.timerId), self.postMessage({
                  type: "fire",
                  timerId: rk.timerId
                })
              }), rk.delay);
              kk.set(rk.timerId, Rk)
            }
            break;
            case "set-interval": {
              const kk = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: rk.timerId
                })
              }), rk.delay);
              Rk.set(rk.timerId, kk)
            }
            break;
            case "clear-timeout": {
              const Rk = kk.get(rk.timerId);
              void 0 !== Rk && (clearTimeout(Rk), kk.delete(rk.timerId))
            }
            break;
            case "clear-interval": {
              const kk = Rk.get(rk.timerId);
              void 0 !== kk && (clearInterval(kk), Rk.delete(rk.timerId))
            }
          }
        }
      },
      JR = () => {
        if (HR) return HR;
        const kk = `(${xR.toString()})();`,
          Rk = URL.createObjectURL(new Blob([kk], {
            type: "text/javascript"
          }));
        return HR = new Worker(Rk), URL.revokeObjectURL(Rk), HR.onmessage = kk => {
          const Rk = kk.data,
            jk = oR.get(Rk.timerId);
          if (jk) return oR.delete(Rk.timerId), void jk();
          const rk = tR.get(Rk.timerId);
          rk && rk()
        }, HR
      },
      NR = (kk, Rk) => {
        if (XR()) return {
          id: setInterval(kk, Rk)
        };
        const jk = ZR++;
        return tR.set(jk, (() => {
          kk()
        })), JR().postMessage({
          type: "set-interval",
          timerId: jk,
          delay: Rk
        }), {
          id: jk
        }
      },
      vR = kk => {
        XR() ? clearInterval(kk.id) : (rk("number" === typeof kk.id), tR.delete(kk.id), JR().postMessage({
          type: "clear-interval",
          timerId: kk.id
        }))
      },
      fR = kk => new Promise((Rk => setTimeout(Rk, kk))),
      iR = kk => Array.isArray(kk) ? kk : [kk];
    class VR {
      constructor() {
        this._listeners = new Map
      }
      on(kk, Rk, jk) {
        this._listeners.has(kk) || this._listeners.set(kk, new Set);
        const rk = {
          dA: Rk,
          once: jk?.once ?? !1
        };
        return this._listeners.get(kk).add(rk), () => {
          this._listeners.get(kk)?.delete(rk)
        }
      }
      _emit() {
        for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
        const [rk, Yk] = Rk, Qk = this._listeners.get(rk);
        if (Qk)
          for (const Tk of Qk) {
            try {
              Tk.dA(Yk)
            } catch (wk) {
              console.error(wk)
            }
            Tk.once && Qk.delete(Tk)
          }
      }
    }
    const sR = kk => null !== kk && "object" === typeof kk && Object.getPrototypeOf(kk) === Object.prototype && Object.values(kk).every((kk => "string" === typeof kk))
  },
  42801: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Jj,
      h: () => Nj,
      i: () => xj,
      l: () => tj,
      n: () => fj
    });
    var rk = jk(42808),
      Yk = jk(42817);
    var Qk;
    ! function(kk) {
      kk[kk.FrameCount = 1] = "FrameCount", kk[kk.FileSize = 2] = "FileSize", kk[kk.Toc = 4] = "Toc"
    }(Qk || (Qk = {}));
    var wk = jk(42833),
      Tk = jk(42794);
    class ck {
      constructor(kk, Rk, jk, rk, Yk) {
        this.bytes = kk, this.view = Rk, this.offset = jk, this.start = rk, this.end = Yk, this.bufferPos = rk - jk
      }
      static tempFromBytes(kk) {
        return new ck(kk, (0, Tk.nd)(kk), 0, 0, kk.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(kk) {
        this.bufferPos = kk - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(kk) {
        this.bufferPos += kk
      }
      slice(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - kk;
        if (kk < this.start || kk + Rk > this.end) throw new RangeError("Slicing outside of original slice.");
        return new ck(this.bytes, this.view, this.offset, kk, kk + Rk)
      }
    }
    const yk = (kk, Rk) => {
        if (kk.filePos < kk.start || kk.filePos + Rk > kk.end) throw new RangeError(`Tried reading [${kk.filePos}, ${kk.filePos+Rk}), but slice is [${kk.start}, ${kk.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      Uk = (kk, Rk) => {
        yk(kk, Rk);
        const jk = kk.bytes.subarray(kk.bufferPos, kk.bufferPos + Rk);
        return kk.bufferPos += Rk, jk
      };
    var Ak, Ck;
    ! function(kk) {
      kk[kk.Unsynchronisation = 128] = "Unsynchronisation", kk[kk.ExtendedHeader = 64] = "ExtendedHeader", kk[kk.ExperimentalIndicator = 32] = "ExperimentalIndicator", kk[kk.Footer = 16] = "Footer"
    }(Ak || (Ak = {})),
    function(kk) {
      kk[kk.ISO_8859_1 = 0] = "ISO_8859_1", kk[kk.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", kk[kk.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", kk[kk.UTF_8 = 3] = "UTF_8"
    }(Ck || (Ck = {}));
    var Ek = jk(42798);
    class Gk {
      constructor(kk) {
        this.mutex = new Tk.d, this.trackTimestampInfo = new WeakMap, this.output = kk
      }
      onTrackClose(kk) {}
      validateTimestamp(kk, Rk, jk) {
        let rk = this.trackTimestampInfo.get(kk);
        if (rk) {
          if (jk && (rk.maxTimestampBeforeLastKeyPacket = rk.maxTimestamp), null !== rk.maxTimestampBeforeLastKeyPacket && Rk < rk.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${Rk}s, but largest timestamp is ${rk.maxTimestampBeforeLastKeyPacket}s.`);
          rk.maxTimestamp = Math.max(rk.maxTimestamp, Rk)
        } else {
          if (!jk) throw new Error("First packet must be a key packet.");
          rk = {
            maxTimestamp: Rk,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(kk, rk)
        }
      }
    }
    var Lk = jk(42825),
      Dk = jk(42810);
    var bk = jk(42843),
      Bk = jk(42838);
    class Ik {
      constructor(kk) {
        this.writer = kk, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(kk) {
        this.helperView.setUint32(0, kk, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(kk) {
        this.helperView.setUint32(0, Math.floor(kk / 2 ** 32), !1), this.helperView.setUint32(4, kk, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(kk) {
        for (let Rk = 0; Rk < kk.length; Rk++) this.helperView.setUint8(Rk % 8, kk.charCodeAt(Rk)), Rk % 8 === 7 && this.writer.write(this.helper);
        kk.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, kk.length % 8))
      }
      writeBox(kk) {
        if (this.offsets.set(kk, this.writer.getPos()), kk.contents && !kk.children) this.writeBoxHeader(kk, kk.size ?? kk.contents.byteLength + 8), this.writer.write(kk.contents);
        else {
          const Rk = this.writer.getPos();
          if (this.writeBoxHeader(kk, 0), kk.contents && this.writer.write(kk.contents), kk.children)
            for (const Yk of kk.children) Yk && this.writeBox(Yk);
          const jk = this.writer.getPos(),
            rk = kk.size ?? jk - Rk;
          this.writer.seek(Rk), this.writeBoxHeader(kk, rk), this.writer.seek(jk)
        }
      }
      writeBoxHeader(kk, Rk) {
        this.writeU32(kk.largeSize ? 1 : Rk), this.writeAscii(kk.type), kk.largeSize && this.writeU64(Rk)
      }
      measureBoxHeader(kk) {
        return 8 + (kk.largeSize ? 8 : 0)
      }
      patchBox(kk) {
        const Rk = this.offsets.get(kk);
        (0, Tk.O)(void 0 !== Rk);
        const jk = this.writer.getPos();
        this.writer.seek(Rk), this.writeBox(kk), this.writer.seek(jk)
      }
      measureBox(kk) {
        if (kk.contents && !kk.children) {
          return this.measureBoxHeader(kk) + kk.contents.byteLength
        } {
          let Rk = this.measureBoxHeader(kk);
          if (kk.contents && (Rk += kk.contents.byteLength), kk.children)
            for (const jk of kk.children) jk && (Rk += this.measureBox(jk));
          return Rk
        }
      }
    }
    const dk = new Uint8Array(8),
      lk = new DataView(dk.buffer),
      Sk = kk => [(kk % 256 + 256) % 256],
      qk = kk => (lk.setUint16(0, kk, !1), [dk[0], dk[1]]),
      nk = kk => (lk.setInt16(0, kk, !1), [dk[0], dk[1]]),
      Kk = kk => (lk.setUint32(0, kk, !1), [dk[1], dk[2], dk[3]]),
      ak = kk => (lk.setUint32(0, kk, !1), [dk[0], dk[1], dk[2], dk[3]]),
      pk = kk => (lk.setInt32(0, kk, !1), [dk[0], dk[1], dk[2], dk[3]]),
      zk = kk => (lk.setUint32(0, Math.floor(kk / 2 ** 32), !1), lk.setUint32(4, kk, !1), [dk[0], dk[1], dk[2], dk[3], dk[4], dk[5], dk[6], dk[7]]),
      Fk = kk => (lk.setInt32(0, Math.floor(kk / 2 ** 32), !1), lk.setUint32(4, kk, !1), [dk[0], dk[1], dk[2], dk[3], dk[4], dk[5], dk[6], dk[7]]),
      Hk = kk => (lk.setInt16(0, 256 * kk, !1), [dk[0], dk[1]]),
      Zk = kk => (lk.setInt32(0, 65536 * kk, !1), [dk[0], dk[1], dk[2], dk[3]]),
      tk = kk => (lk.setInt32(0, 2 ** 30 * kk, !1), [dk[0], dk[1], dk[2], dk[3]]),
      Xk = (kk, Rk) => {
        const jk = [];
        let rk = kk;
        do {
          let kk = 127 & rk;
          rk >>= 7, jk.length > 0 && (kk |= 128), jk.push(kk), void 0 !== Rk && Rk--
        } while (rk > 0 || Rk);
        return jk.reverse()
      },
      xk = function(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const jk = Array(kk.length).fill(null).map(((Rk, jk) => kk.charCodeAt(jk)));
        return Rk && jk.push(0), jk
      },
      Jk = kk => [Zk(kk[0]), Zk(kk[1]), tk(kk[2]), Zk(kk[3]), Zk(kk[4]), tk(kk[5]), Zk(kk[6]), Zk(kk[7]), tk(kk[8])],
      Nk = (kk, Rk, jk) => ({
        type: kk,
        contents: Rk && new Uint8Array(Rk.flat(10)),
        children: jk
      }),
      vk = (kk, Rk, jk, rk, Yk) => Nk(kk, [Sk(Rk), Kk(jk), rk ?? []], Yk),
      fk = () => Nk("styp", [xk("iso5"), ak(0), xk("iso5"), xk("iso6"), xk("mp41"), xk("cmfc"), xk("dash")]),
      ik = (kk, Rk) => {
        const jk = Math.max(0, kk.minWrittenTimestamp);
        let rk = Math.max(0, kk.maxWrittenEndTimestamp - jk);
        return Number.isFinite(rk) || (rk = 0), vk("sidx", 1, 0, [ak(1), ak(Aj), zk(Ej(jk, Aj)), zk(0), qk(0), qk(1), ak(2147483647 & Rk), ak(Ej(rk, Aj)), ak(0)])
      },
      Vk = kk => ({
        type: "mdat",
        largeSize: kk
      }),
      sk = kk => Nk("moov", void 0, [uk(kk.creationTime, kk.trackDatas), ...kk.trackDatas.map((Rk => Pk(Rk, kk.creationTime))), kk.isFragmented ? ZR(kk.trackDatas) : null, mR(kk)]),
      uk = (kk, Rk) => {
        const jk = Math.max(0, ...Rk.map((kk => Math.max(0, Ej(Gj(kk), Aj) + Ej(kk.startTimestampOffset ?? 0, Aj))))),
          rk = Math.max(0, ...Rk.map((kk => kk.track.id))) + 1,
          Yk = !(0, Tk.dc)(kk) || !(0, Tk.dc)(jk),
          Qk = Yk ? zk : ak;
        return vk("mvhd", +Yk, 0, [Qk(kk), Qk(kk), ak(Aj), Qk(jk), Zk(1), Hk(1), Array(10).fill(0), Jk(Tk.p), Array(24).fill(0), ak(rk)])
      },
      Pk = (kk, Rk) => {
        const jk = Cj(kk),
          rk = null !== kk.startTimestampOffset && 0 !== kk.startTimestampOffset;
        return Nk("trak", void 0, [mk(kk, Rk), rk ? hk(kk) : null, gk(kk, Rk), void 0 !== jk.name ? Nk("udta", void 0, [Nk("name", [...Tk.gd.encode(jk.name)])]) : null])
      },
      mk = (kk, Rk) => {
        const jk = Math.max(0, Ej(Gj(kk), Aj) + Ej(kk.startTimestampOffset ?? 0, Aj)),
          rk = !(0, Tk.dc)(Rk) || !(0, Tk.dc)(jk),
          Yk = rk ? zk : ak;
        let Qk;
        if ("video" === kk.type && kk.track.metadata.transformationMatrix) Qk = kk.track.metadata.transformationMatrix;
        else if ("video" === kk.type) {
          const {
            rotation: Rk,
            flip: jk
          } = kk.track.metadata, rk = (0, Tk.wc)((0, Tk.Qc)(Rk ?? 0), (0, Tk.Vc)(jk ? -1 : 1, 1));
          Qk = (0, Tk._)(rk, kk.info.width, kk.info.height)
        } else Qk = Tk.p;
        let wk = 2;
        !1 !== kk.track.metadata.disposition?.default && (wk |= 1);
        const ck = "video" === kk.type ? 0 : "audio" === kk.type ? 1 : "subtitle" === kk.type ? 2 : (0, Tk.N)(kk);
        return vk("tkhd", +rk, wk, [Yk(Rk), Yk(Rk), ak(kk.track.id), ak(0), Yk(jk), Array(8).fill(0), qk(0), qk(ck), Hk("audio" === kk.type ? 1 : 0), qk(0), Jk(Qk), Zk("video" === kk.type ? kk.info.width : 0), Zk("video" === kk.type ? kk.info.height : 0)])
      },
      hk = kk => {
        const Rk = kk.startTimestampOffset;
        if ((0, Tk.O)(null !== Rk), Rk > 0) {
          const jk = Ej(Rk, Aj),
            rk = Ej(Gj(kk), Aj),
            Yk = !(0, Tk.dc)(jk) || !(0, Tk.dc)(rk),
            Qk = Yk ? zk : ak,
            wk = Yk ? Fk : pk;
          return Nk("edts", void 0, [vk("elst", Yk ? 1 : 0, 0, [ak(2), Qk(jk), wk(-1), Zk(1), Qk(rk), wk(0), Zk(1)])])
        } {
          const jk = Ej(-Rk, kk.timescale),
            rk = Math.max(0, Ej(Gj(kk), Aj) + Ej(Rk, Aj)),
            Yk = !(0, Tk.Yb)(jk) || !(0, Tk.dc)(rk),
            Qk = Yk ? zk : ak,
            wk = Yk ? Fk : pk;
          return Nk("edts", void 0, [vk("elst", Yk ? 1 : 0, 0, [ak(1), Qk(rk), wk(jk), Zk(1)])])
        }
      },
      gk = (kk, Rk) => Nk("mdia", void 0, [ek(kk, Rk), Mk(!0, Wk[kk.type], Ok[kk.type]), kR(kk)]),
      ek = (kk, Rk) => {
        const jk = Ej(Gj(kk), kk.timescale),
          rk = !(0, Tk.dc)(Rk) || !(0, Tk.dc)(jk),
          Yk = rk ? zk : ak;
        return vk("mdhd", +rk, 0, [Yk(Rk), Yk(Rk), ak(kk.timescale), Yk(jk), qk(Tj(kk.track.metadata.languageCode ?? Tk.D)), qk(0)])
      },
      Wk = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      Ok = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      Mk = function(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return vk("hdlr", 0, 0, [kk ? xk("mhlr") : ak(0), xk(Rk), xk(rk), ak(0), ak(0), xk(jk, !0)])
      },
      kR = kk => Nk("minf", void 0, [RR[kk.type](), jR(), QR(kk)]),
      RR = {
        video: () => vk("vmhd", 0, 1, [qk(0), qk(0), qk(0), qk(0)]),
        audio: () => vk("smhd", 0, 0, [qk(0), qk(0)]),
        subtitle: () => vk("nmhd", 0, 0)
      },
      jR = () => Nk("dinf", void 0, [rR()]),
      rR = () => vk("dref", 0, 0, [ak(1)], [YR()]),
      YR = () => vk("url ", 0, 1),
      QR = kk => {
        const Rk = kk.compositionTimeOffsetTable.length > 1 || kk.compositionTimeOffsetTable.some((kk => 0 !== kk.sampleCompositionTimeOffset));
        return Nk("stbl", void 0, [wR(kk), nR(kk), Rk ? FR(kk) : null, Rk ? HR(kk) : null, aR(kk), pR(kk), zR(kk), KR(kk)])
      },
      wR = kk => {
        let Rk;
        if ("video" === kk.type) Rk = TR(Rj(kk.track.source._codec, kk.info.decoderConfig.codec), kk);
        else if ("audio" === kk.type) {
          const jk = rj(kk.track.source._codec, kk.info.decoderConfig.codec, kk.muxer.isQuickTime);
          (0, Tk.O)(jk), Rk = CR(jk, kk)
        } else "subtitle" === kk.type && (Rk = qR(Qj[kk.track.source._codec], kk));
        return (0, Tk.O)(Rk), vk("stsd", 0, 0, [ak(1)], [Rk])
      },
      TR = (kk, Rk) => Nk(kk, [Array(6).fill(0), qk(1), qk(0), qk(0), Array(12).fill(0), qk(Rk.info.width), qk(Rk.info.height), ak(4718592), ak(4718592), ak(0), qk(1), Sk(Bk.b.length), xk(Bk.b), Array(31 - Bk.b.length).fill(0), qk(Rk.info.hasAlphaChannel ? 32 : 24), nk(65535)], [jj[Rk.track.source._codec]?.(Rk) ?? null, yR(Rk), (0, Tk.fb)(Rk.info.decoderConfig.colorSpace) ? null : UR(Rk), cR(Rk)]),
      cR = kk => 0 === kk.avgBitrate && 0 === kk.maxBitrate ? null : Nk("btrt", [ak(0), ak(kk.maxBitrate), ak(kk.avgBitrate)]),
      yR = kk => kk.info.pixelAspectRatio.num === kk.info.pixelAspectRatio.den ? null : Nk("pasp", [ak(kk.info.pixelAspectRatio.num), ak(kk.info.pixelAspectRatio.den)]),
      UR = kk => {
        const Rk = kk.info.decoderConfig.colorSpace;
        return Nk("colr", [xk(kk.muxer.isQuickTime ? "nclc" : "nclx"), qk(null != Rk?.primaries ? Tk.h[Rk.primaries] : 2), qk(null != Rk?.transfer ? Tk.y[Rk.transfer] : 2), qk(null != Rk?.matrix ? Tk.r[Rk.matrix] : 2), kk.muxer.isQuickTime ? [] : Sk((Rk?.fullRange ? 1 : 0) << 7)])
      },
      AR = kk => {
        if (!kk.info.decoderConfig) return null;
        const Rk = kk.info.decoderConfig,
          jk = Rk.codec.split("."),
          rk = Number(jk[1]),
          Yk = Number(jk[2]),
          Qk = (Number(jk[3]) << 4) + ((jk[4] ? Number(jk[4]) : 1) << 1) + (jk[8] ? Number(jk[8]) : Number(Rk.colorSpace?.fullRange ?? 0)),
          wk = jk[5] ? Number(jk[5]) : Rk.colorSpace?.primaries ? Tk.h[Rk.colorSpace.primaries] : 1,
          ck = jk[6] ? Number(jk[6]) : Rk.colorSpace?.transfer ? Tk.y[Rk.colorSpace.transfer] : 1,
          yk = jk[7] ? Number(jk[7]) : Rk.colorSpace?.matrix ? Tk.r[Rk.colorSpace.matrix] : 1;
        return vk("vpcC", 1, 0, [Sk(rk), Sk(Yk), Sk(Qk), Sk(wk), Sk(ck), Sk(yk), qk(0)])
      },
      CR = (kk, Rk) => {
        let jk, rk = 0,
          Qk = 16;
        const wk = Yk.l.includes(Rk.track.source._codec);
        if (wk) {
          const kk = Rk.track.source._codec,
            {
              sampleSize: jk
            } = (0, Yk.R)(kk);
          Qk = 8 * jk, Qk > 16 && (rk = 1)
        }
        if (Rk.muxer.isQuickTime && (rk = 1), 0 === rk) jk = [Array(6).fill(0), qk(1), qk(rk), qk(0), ak(0), qk(Rk.info.numberOfChannels), qk(Qk), qk(0), qk(0), qk(Rk.info.sampleRate < 65536 ? Rk.info.sampleRate : 0), qk(0)];
        else {
          const kk = wk ? 0 : -2;
          jk = [Array(6).fill(0), qk(1), qk(rk), qk(0), ak(0), qk(Rk.info.numberOfChannels), qk(Math.min(Qk, 16)), nk(kk), qk(0), qk(Rk.info.sampleRate < 65536 ? Rk.info.sampleRate : 0), qk(0), wk ? [ak(1), ak(Qk / 8), ak(Rk.info.numberOfChannels * Qk / 8)] : [ak(0), ak(0), ak(0)], ak(2)]
        }
        return Nk(kk, jk, [Yj(Rk.track.source._codec, Rk.muxer.isQuickTime)?.(Rk) ?? null, cR(Rk)])
      },
      ER = kk => {
        let Rk;
        switch (kk.track.source._codec) {
          case "aac":
            Rk = 64;
            break;
          case "mp3":
            Rk = 107;
            break;
          case "vorbis":
            Rk = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${kk.track.source._codec}`)
        }
        let jk = [...Sk(Rk), ...Sk(21), ...Kk(0), ...ak(kk.maxBitrate), ...ak(kk.avgBitrate)];
        if (kk.info.decoderConfig.description) {
          const Rk = (0, Tk.qd)(kk.info.decoderConfig.description);
          jk = [...jk, ...Sk(5), ...Xk(Rk.byteLength), ...Rk]
        }
        return jk = [...qk(1), ...Sk(0), ...Sk(4), ...Xk(jk.length), ...jk, ...Sk(6), ...Sk(1), ...Sk(2)], jk = [...Sk(3), ...Xk(jk.length), ...jk], vk("esds", 0, 0, jk)
      },
      GR = kk => Nk("wave", void 0, [LR(kk), DR(kk), Nk("\0\0\0\0")]),
      LR = kk => Nk("frma", [xk(rj(kk.track.source._codec, kk.info.decoderConfig.codec, kk.muxer.isQuickTime))]),
      DR = kk => {
        const {
          littleEndian: Rk
        } = (0, Yk.R)(kk.track.source._codec);
        return Nk("enda", [qk(+Rk)])
      },
      bR = kk => {
        let Rk = kk.info.numberOfChannels,
          jk = 3840,
          rk = kk.info.sampleRate,
          Yk = 0,
          Qk = 0,
          wk = new Uint8Array(0);
        const ck = kk.info.decoderConfig?.description;
        if (ck) {
          (0, Tk.O)(ck.byteLength >= 18);
          const kk = (0, Tk.qd)(ck),
            yk = (0, Lk.tb)(kk);
          Rk = yk.outputChannelCount, jk = yk.preSkip, rk = yk.inputSampleRate, Yk = yk.outputGain, Qk = yk.channelMappingFamily, yk.channelMappingTable && (wk = yk.channelMappingTable)
        }
        return Nk("dOps", [Sk(0), Sk(Rk), qk(jk), ak(rk), nk(Yk), Sk(Qk), ...wk])
      },
      BR = kk => {
        const Rk = kk.info.decoderConfig?.description;
        (0, Tk.O)(Rk);
        const jk = (0, Tk.qd)(Rk);
        return vk("dfLa", 0, 0, [...jk.subarray(4)])
      },
      IR = kk => {
        const {
          littleEndian: Rk,
          sampleSize: jk
        } = (0, Yk.R)(kk.track.source._codec);
        return vk("pcmC", 0, 0, [Sk(+Rk), Sk(8 * jk)])
      },
      dR = kk => {
        (0, Tk.O)(kk.info.primingPacket);
        const Rk = (0, Lk.lb)(kk.info.primingPacket.data);
        if (!Rk) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const jk = new Uint8Array(3),
          rk = new Dk.b(jk);
        return rk.writeBits(2, Rk.fscod), rk.writeBits(5, Rk.bsid), rk.writeBits(3, Rk.bsmod), rk.writeBits(3, Rk.acmod), rk.writeBits(1, Rk.lfeon), rk.writeBits(5, Rk.bitRateCode), rk.writeBits(5, 0), Nk("dac3", [...jk])
      },
      lR = kk => {
        (0, Tk.O)(kk.info.primingPacket);
        const Rk = (0, Lk.qb)(kk.info.primingPacket.data);
        if (!Rk) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let jk = 16;
        for (const wk of Rk.substreams) jk += 23, wk.numDepSub > 0 ? jk += 9 : jk += 1;
        const rk = Math.ceil(jk / 8),
          Yk = new Uint8Array(rk),
          Qk = new Dk.b(Yk);
        Qk.writeBits(13, Rk.dataRate), Qk.writeBits(3, Rk.substreams.length - 1);
        for (const wk of Rk.substreams) Qk.writeBits(2, wk.fscod), Qk.writeBits(5, wk.bsid), Qk.writeBits(1, 0), Qk.writeBits(1, 0), Qk.writeBits(3, wk.bsmod), Qk.writeBits(3, wk.acmod), Qk.writeBits(1, wk.lfeon), Qk.writeBits(3, 0), Qk.writeBits(4, wk.numDepSub), wk.numDepSub > 0 ? Qk.writeBits(9, wk.chanLoc) : Qk.writeBits(1, 0);
        return Nk("dec3", [...Yk])
      },
      SR = kk => {
        (0, Tk.O)(kk.info.primingPacket);
        const Rk = (0, Lk.mb)(kk.info.primingPacket.data);
        if (!Rk) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return Nk("ddts", [...(0, Lk.v)(Rk)])
      },
      qR = (kk, Rk) => Nk(kk, [Array(6).fill(0), qk(1)], [wj[Rk.track.source._codec](Rk), cR(Rk)]),
      nR = kk => vk("stts", 0, 0, [ak(kk.timeToSampleTable.length), kk.timeToSampleTable.map((kk => [ak(kk.sampleCount), ak(kk.sampleDelta)]))]),
      KR = kk => {
        if (kk.samples.every((kk => "key" === kk.type))) return null;
        const Rk = [...kk.samples.entries()].filter((kk => {
          let [, Rk] = kk;
          return "key" === Rk.type
        }));
        return vk("stss", 0, 0, [ak(Rk.length), Rk.map((kk => {
          let [Rk] = kk;
          return ak(Rk + 1)
        }))])
      },
      aR = kk => vk("stsc", 0, 0, [ak(kk.compactlyCodedChunkTable.length), kk.compactlyCodedChunkTable.map((kk => [ak(kk.firstChunk), ak(kk.samplesPerChunk), ak(1)]))]),
      pR = kk => {
        if ("audio" === kk.type && kk.info.requiresPcmTransformation) {
          const {
            sampleSize: Rk
          } = (0, Yk.R)(kk.track.source._codec);
          return vk("stsz", 0, 0, [ak(Rk * kk.info.numberOfChannels), ak(kk.samples.reduce(((Rk, jk) => Rk + Ej(jk.duration, kk.timescale)), 0))])
        }
        return vk("stsz", 0, 0, [ak(0), ak(kk.samples.length), kk.samples.map((kk => ak(kk.size)))])
      },
      zR = kk => kk.finalizedChunks.length > 0 && (0, Tk.nc)(kk.finalizedChunks).offset >= 2 ** 32 ? vk("co64", 0, 0, [ak(kk.finalizedChunks.length), kk.finalizedChunks.map((kk => zk(kk.offset)))]) : vk("stco", 0, 0, [ak(kk.finalizedChunks.length), kk.finalizedChunks.map((kk => ak(kk.offset)))]),
      FR = kk => vk("ctts", 1, 0, [ak(kk.compositionTimeOffsetTable.length), kk.compositionTimeOffsetTable.map((kk => [ak(kk.sampleCount), pk(kk.sampleCompositionTimeOffset)]))]),
      HR = kk => {
        let Rk = 1 / 0,
          jk = -1 / 0,
          rk = 1 / 0,
          Yk = -1 / 0;
        (0, Tk.O)(kk.compositionTimeOffsetTable.length > 0), (0, Tk.O)(kk.samples.length > 0);
        for (let wk = 0; wk < kk.compositionTimeOffsetTable.length; wk++) {
          const rk = kk.compositionTimeOffsetTable[wk];
          Rk = Math.min(Rk, rk.sampleCompositionTimeOffset), jk = Math.max(jk, rk.sampleCompositionTimeOffset)
        }
        for (let wk = 0; wk < kk.samples.length; wk++) {
          const Rk = kk.samples[wk];
          rk = Math.min(rk, Ej(Rk.timestamp, kk.timescale)), Yk = Math.max(Yk, Ej(Rk.timestamp + Rk.duration, kk.timescale))
        }
        const Qk = Math.max(-Rk, 0);
        return Yk >= 2 ** 31 ? null : vk("cslg", 0, 0, [pk(Qk), pk(Rk), pk(jk), pk(rk), pk(Yk)])
      },
      ZR = kk => Nk("mvex", void 0, kk.map(oR)),
      oR = kk => vk("trex", 0, 0, [ak(kk.track.id), ak(1), ak(0), ak(0), ak(0)]),
      tR = (kk, Rk) => Nk("moof", void 0, [XR(kk), ...Rk.map(JR)]),
      XR = kk => vk("mfhd", 0, 0, [ak(kk)]),
      xR = kk => {
        let Rk = 0,
          jk = 0;
        const rk = "delta" === kk.type;
        return jk |= +rk, Rk |= rk ? 1 : 2, Rk << 24 | jk << 16
      },
      JR = kk => Nk("traf", void 0, [NR(kk), vR(kk), fR(kk)]),
      NR = kk => {
        (0, Tk.O)(kk.currentChunk);
        let Rk = 0;
        Rk |= 8, Rk |= 16, Rk |= 32, Rk |= 131072;
        const jk = kk.currentChunk.samples[1] ?? kk.currentChunk.samples[0],
          rk = {
            duration: jk.timescaleUnitsToNextSample,
            size: jk.size,
            flags: xR(jk)
          };
        return vk("tfhd", 0, 131128, [ak(kk.track.id), ak(rk.duration), ak(rk.size), ak(rk.flags)])
      },
      vR = kk => ((0, Tk.O)(kk.currentChunk), vk("tfdt", 1, 0, [zk(Ej(kk.currentChunk.startTimestamp, kk.timescale))])),
      fR = kk => {
        (0, Tk.O)(kk.currentChunk);
        const Rk = kk.currentChunk.samples.map((kk => kk.timescaleUnitsToNextSample)),
          jk = kk.currentChunk.samples.map((kk => kk.size)),
          rk = kk.currentChunk.samples.map(xR),
          Yk = kk.currentChunk.samples.map((Rk => Ej(Rk.timestamp - Rk.decodeTimestamp, kk.timescale))),
          Qk = new Set(Rk),
          wk = new Set(jk),
          ck = new Set(rk),
          yk = new Set(Yk),
          Uk = 2 === ck.size && rk[0] !== rk[1],
          Ak = Qk.size > 1,
          Ck = wk.size > 1,
          Ek = !Uk && ck.size > 1,
          Gk = yk.size > 1 || [...yk].some((kk => 0 !== kk));
        let Lk = 0;
        return Lk |= 1, Lk |= 4 * +Uk, Lk |= 256 * +Ak, Lk |= 512 * +Ck, Lk |= 1024 * +Ek, Lk |= 2048 * +Gk, vk("trun", 1, Lk, [ak(kk.currentChunk.samples.length), ak(kk.currentChunk.offset - kk.currentChunk.moofOffset || 0), Uk ? ak(rk[0]) : [], kk.currentChunk.samples.map(((kk, Qk) => [Ak ? ak(Rk[Qk]) : [], Ck ? ak(jk[Qk]) : [], Ek ? ak(rk[Qk]) : [], Gk ? pk(Yk[Qk]) : []]))])
      },
      iR = kk => vk("tfra", 1, 0, [ak(kk.track.id), ak(63), ak(kk.finalizedChunks.length), kk.finalizedChunks.map((Rk => [zk(Ej(Rk.samples[0].timestamp, kk.timescale)), zk(Rk.moofOffset), ak(Rk.trafIndex + 1), ak(1), ak(1)]))]),
      VR = () => vk("mfro", 0, 0, [ak(0)]),
      sR = () => Nk("vtte"),
      uR = (kk, Rk, jk, rk, Yk) => Nk("vttc", void 0, [null !== Yk ? Nk("vsid", [pk(Yk)]) : null, null !== jk ? Nk("iden", [...Tk.gd.encode(jk)]) : null, null !== Rk ? Nk("ctim", [...Tk.gd.encode((0, bk.g)(Rk))]) : null, null !== rk ? Nk("sttg", [...Tk.gd.encode(rk)]) : null, Nk("payl", [...Tk.gd.encode(kk)])]),
      PR = kk => Nk("vtta", [...Tk.gd.encode(kk)]),
      mR = kk => {
        const Rk = [],
          jk = kk.format._options.metadataFormat ?? "auto",
          rk = kk.output._metadataTags;
        if ("mdir" === jk || "auto" === jk && !kk.isQuickTime) {
          const kk = OR(rk);
          kk && Rk.push(kk)
        } else if ("mdta" === jk) {
          const kk = MR(rk);
          kk && Rk.push(kk)
        } else("udta" === jk || "auto" === jk && kk.isQuickTime) && hR(Rk, kk.output._metadataTags);
        return 0 === Rk.length ? null : Nk("udta", void 0, Rk)
      },
      hR = (kk, Rk) => {
        for (const {
            key: jk,
            value: rk
          }
          of(0, Tk.mc)(Rk)) switch (jk) {
          case "title":
            kk.push(gR("\xa9nam", rk));
            break;
          case "description":
            kk.push(gR("\xa9des", rk));
            break;
          case "artist":
            kk.push(gR("\xa9ART", rk));
            break;
          case "album":
            kk.push(gR("\xa9alb", rk));
            break;
          case "albumArtist":
            kk.push(gR("albr", rk));
            break;
          case "genre":
            kk.push(gR("\xa9gen", rk));
            break;
          case "date":
            kk.push(gR("\xa9day", rk.toISOString().slice(0, 10)));
            break;
          case "comment":
            kk.push(gR("\xa9cmt", rk));
            break;
          case "lyrics":
            kk.push(gR("\xa9lyr", rk));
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
            (0, Tk.N)(jk)
        }
        if (Rk.raw)
          for (const jk in Rk.raw) {
            const rk = Rk.raw[jk];
            null == rk || 4 !== jk.length || kk.some((kk => kk.type === jk)) || ("string" === typeof rk ? kk.push(gR(jk, rk)) : rk instanceof Uint8Array && kk.push(Nk(jk, Array.from(rk))))
          }
      },
      gR = (kk, Rk) => {
        const jk = Tk.gd.encode(Rk);
        return Nk(kk, [qk(jk.length), qk(Tj("und")), Array.from(jk)])
      },
      eR = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      WR = (kk, Rk) => {
        const jk = [];
        for (const {
            key: rk,
            value: Yk
          }
          of(0, Tk.mc)(kk)) switch (rk) {
          case "title":
            jk.push({
              key: Rk ? "title" : "\xa9nam",
              value: kj(Yk)
            });
            break;
          case "description":
            jk.push({
              key: Rk ? "description" : "\xa9des",
              value: kj(Yk)
            });
            break;
          case "artist":
            jk.push({
              key: Rk ? "artist" : "\xa9ART",
              value: kj(Yk)
            });
            break;
          case "album":
            jk.push({
              key: Rk ? "album" : "\xa9alb",
              value: kj(Yk)
            });
            break;
          case "albumArtist":
            jk.push({
              key: Rk ? "album_artist" : "aART",
              value: kj(Yk)
            });
            break;
          case "comment":
            jk.push({
              key: Rk ? "comment" : "\xa9cmt",
              value: kj(Yk)
            });
            break;
          case "genre":
            jk.push({
              key: Rk ? "genre" : "\xa9gen",
              value: kj(Yk)
            });
            break;
          case "beatsPerMinute":
            Rk || jk.push({
              key: "tmpo",
              value: Nk("data", [ak(21), ak(0), qk(Yk)])
            });
            break;
          case "lyrics":
            jk.push({
              key: Rk ? "lyrics" : "\xa9lyr",
              value: kj(Yk)
            });
            break;
          case "date":
            jk.push({
              key: Rk ? "date" : "\xa9day",
              value: kj(Yk.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const kk of Yk) "coverFront" === kk.kind && jk.push({
              key: "covr",
              value: Nk("data", [ak(eR[kk.mimeType] ?? 0), ak(0), Array.from(kk.data)])
            });
            break;
          case "trackNumber":
            if (Rk) {
              const Rk = void 0 !== kk.tracksTotal ? `${Yk}/${kk.tracksTotal}` : Yk.toString();
              jk.push({
                key: "track",
                value: kj(Rk)
              })
            } else jk.push({
              key: "trkn",
              value: Nk("data", [ak(0), ak(0), qk(0), qk(Yk), qk(kk.tracksTotal ?? 0), qk(0)])
            });
            break;
          case "discNumber":
            Rk || jk.push({
              key: "disc",
              value: Nk("data", [ak(0), ak(0), qk(0), qk(Yk), qk(kk.discsTotal ?? 0), qk(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, Tk.N)(rk)
        }
        if (kk.raw)
          for (const rk in kk.raw) {
            const Yk = kk.raw[rk];
            null == Yk || !Rk && 4 !== rk.length || jk.some((kk => kk.key === rk)) || ("string" === typeof Yk ? jk.push({
              key: rk,
              value: kj(Yk)
            }) : Yk instanceof Uint8Array ? jk.push({
              key: rk,
              value: Nk("data", [ak(0), ak(0), Array.from(Yk)])
            }) : Yk instanceof Ek.e && jk.push({
              key: rk,
              value: Nk("data", [ak(eR[Yk.mimeType] ?? 0), ak(0), Array.from(Yk.data)])
            }))
          }
        return jk
      },
      OR = kk => {
        const Rk = WR(kk, !1);
        return 0 === Rk.length ? null : vk("meta", 0, 0, void 0, [Mk(!1, "mdir", "", "appl"), Nk("ilst", void 0, Rk.map((kk => Nk(kk.key, void 0, [kk.value]))))])
      },
      MR = kk => {
        const Rk = WR(kk, !0);
        return 0 === Rk.length ? null : Nk("meta", void 0, [Mk(!1, "mdta", ""), vk("keys", 0, 0, [ak(Rk.length)], Rk.map((kk => Nk("mdta", [...Tk.gd.encode(kk.key)])))), Nk("ilst", void 0, Rk.map(((kk, Rk) => {
          const jk = String.fromCharCode(...ak(Rk + 1));
          return Nk(jk, void 0, [kk.value])
        })))])
      },
      kj = kk => Nk("data", [ak(1), ak(0), ...Tk.gd.encode(kk)]),
      Rj = (kk, Rk) => {
        switch (kk) {
          case "avc":
            return Rk.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return Rk
        }
      },
      jj = {
        avc: kk => kk.info.decoderConfig && Nk("avcC", [...(0, Tk.qd)(kk.info.decoderConfig.description)]),
        hevc: kk => kk.info.decoderConfig && Nk("hvcC", [...(0, Tk.qd)(kk.info.decoderConfig.description)]),
        vp8: AR,
        vp9: AR,
        av1: kk => Nk("av1C", (0, Yk.D)(kk.info.decoderConfig.codec)),
        prores: null
      },
      rj = (kk, Rk, jk) => {
        switch (kk) {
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
            return Rk
        }
        if (jk) switch (kk) {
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
        } else switch (kk) {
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
      Yj = (kk, Rk) => {
        switch (kk) {
          case "aac":
          case "mp3":
          case "vorbis":
            return ER;
          case "opus":
            return bR;
          case "flac":
            return BR;
          case "ac3":
            return dR;
          case "eac3":
            return lR;
          case "dts":
            return SR
        }
        if (Rk) switch (kk) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return GR
        } else switch (kk) {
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
            return IR
        }
        return null
      },
      Qj = {
        webvtt: "wvtt"
      },
      wj = {
        webvtt: kk => Nk("vttC", [...Tk.gd.encode(kk.info.config.description)])
      },
      Tj = kk => {
        (0, Tk.O)(3 === kk.length);
        let Rk = 0;
        for (let jk = 0; jk < 3; jk++) Rk <<= 5, Rk += kk.charCodeAt(jk) - 96;
        return Rk
      };
    var cj = jk(42847),
      yj = jk(42853);
    const Uj = kk => {
        const Rk = kk.filePos,
          jk = Uk(kk, 9),
          rk = new Dk.b(jk);
        if (4095 !== rk.readBits(12)) return null;
        rk.skipBits(1);
        if (0 !== rk.readBits(2)) return null;
        const Yk = rk.readBits(1),
          Qk = rk.readBits(2) + 1,
          wk = rk.readBits(4);
        if (15 === wk) return null;
        rk.skipBits(1);
        const Tk = rk.readBits(3);
        if (0 === Tk) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        rk.skipBits(1), rk.skipBits(1), rk.skipBits(1), rk.skipBits(1);
        const ck = rk.readBits(13);
        rk.skipBits(11);
        const yk = rk.readBits(2) + 1;
        if (1 !== yk) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let Ak = null;
        return 1 === Yk ? kk.filePos -= 2 : Ak = rk.readBits(16), {
          objectType: Qk,
          samplingFrequencyIndex: wk,
          channelConfiguration: Tk,
          frameLength: ck,
          numberOfAacFrames: yk,
          crcCheck: Ak,
          startPos: Rk
        }
      },
      Aj = 57600,
      Cj = kk => {
        const Rk = {},
          jk = kk.track;
        return void 0 !== jk.metadata.name && (Rk.name = jk.metadata.name), Rk
      },
      Ej = function(kk, Rk) {
        const jk = kk * Rk;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(jk) : jk
      },
      Gj = kk => {
        if (0 === kk.samples.length) return 0;
        let Rk = 1 / 0,
          jk = -1 / 0;
        for (let rk = 0; rk < kk.samples.length; rk++) {
          const Yk = kk.samples[rk];
          Yk.timestamp < Rk && (Rk = Yk.timestamp), Yk.timestamp + Yk.duration > jk && (jk = Yk.timestamp + Yk.duration)
        }
        return Rk === 1 / 0 ? 0 : jk - Rk
      };
    class Lj extends Gk {
      constructor(kk, Rk) {
        super(kk), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new yj.b, this.auxWriter = new cj.e(this.auxTarget, !1), this.auxBoxWriter = new Ik(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, Tk.Gc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = Rk, this.formatOptions = {
          ...Rk._options
        }, this.isQuickTime = Rk instanceof Nj, this.isCmaf = Rk instanceof Jj, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (Rk instanceof Jj ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const kk = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((kk => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : kk instanceof yj.b)), this.boxWriter = new Ik(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof yj.b && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const kk = await this.output._getInitTarget(),
            Rk = new cj.e(kk, !0);
          Rk.start(), this.initWriter = Rk, this.initBoxWriter = new Ik(Rk)
        }
        const Rk = this.output.tracks.some((kk => kk.isVideoTrack() && "avc" === kk.source._codec));
        {
          const kk = this.initBoxWriter ?? this.boxWriter;
          if ((0, Tk.O)(kk), this.formatOptions.onFtyp && kk.writer.startTrackingWrites(), kk.writeBox((kk => {
              const Rk = 512;
              return kk.isQuickTime ? Nk("ftyp", [xk("qt  "), ak(Rk), xk("qt  ")]) : kk.fragmented ? kk.cmaf ? Nk("ftyp", [xk("iso5"), ak(Rk), xk("iso5"), xk("iso6"), xk("mp41"), xk("cmfc"), xk("dash")]) : Nk("ftyp", [xk("iso5"), ak(Rk), xk("iso5"), xk("iso6"), xk("mp41")]) : Nk("ftyp", [xk("isom"), ak(Rk), xk("isom"), kk.holdsAvc ? xk("avc1") : [], xk("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: Rk,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: Rk,
              start: jk
            } = kk.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(Rk, jk)
          }
          this.ftypSize = kk.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const jk of this.output.tracks)
            if (void 0 === jk.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, Tk.O)(this.writer), (0, Tk.O)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = Vk(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const jk of this.output.tracks) jk.isVideoTrack() && jk.metadata.decoderConfig ? this.getVideoTrackData(jk, jk.metadata.primingPacket ?? null, {
          decoderConfig: jk.metadata.decoderConfig
        }) : jk.isAudioTrack() && jk.metadata.decoderConfig && this.getAudioTrackData(jk, jk.metadata.primingPacket ?? null, {
          decoderConfig: jk.metadata.decoderConfig
        });
        kk()
      }
      allTracksAreKnown() {
        for (const kk of this.output.tracks)
          if (!kk.source._closed && !this.trackDatas.some((Rk => Rk.track === kk))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const kk = this.trackDatas.map((kk => {
          if ("video" === kk.type) return kk.info.decoderConfig.codec;
          if ("audio" === kk.type) return kk.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [kk.track.source._codec]
        }));
        return (kk => {
          let Rk = (kk.hasVideo ? "video/" : kk.hasAudio ? "audio/" : "application/") + (kk.isQuickTime ? "quicktime" : "mp4");
          kk.codecStrings.length > 0 && (Rk += `; codecs="${[...new Set(kk.codecStrings)].join(", ")}"`);
          return Rk
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((kk => "video" === kk.type)),
          hasAudio: this.trackDatas.some((kk => "audio" === kk.type)),
          codecStrings: kk
        })
      }
      getVideoTrackData(kk, Rk, jk) {
        const rk = this.trackDatas.find((Rk => Rk.track === kk));
        if (rk) return rk;
        (0, Yk.Y)(jk, kk.source._codec), (0, Tk.O)(jk), (0, Tk.O)(jk.decoderConfig);
        const Qk = {
          ...jk.decoderConfig
        };
        (0, Tk.O)(void 0 !== Qk.codedWidth), (0, Tk.O)(void 0 !== Qk.codedHeight);
        let wk = !1;
        if ("avc" !== kk.source._codec || Qk.description) {
          if ("hevc" === kk.source._codec && !Qk.description) {
            if (!Rk) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const kk = (0, Lk.X)(Rk.data);
            if (!kk) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            Qk.description = (0, Lk.Ab)(kk), wk = !0
          }
        } else {
          if (!Rk) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const kk = (0, Lk.S)(Rk.data);
          if (!kk) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          Qk.description = (0, Lk.zb)(kk), wk = !0
        }
        const ck = (0, Tk.jb)(1 / (kk.metadata.frameRate ?? Aj), 1e6).den,
          yk = Qk.displayAspectWidth,
          Uk = Qk.displayAspectHeight,
          Ak = void 0 === yk || void 0 === Uk ? {
            num: 1,
            den: 1
          } : (0, Tk.dd)({
            num: yk * Qk.codedHeight,
            den: Uk * Qk.codedWidth
          }),
          Ck = "ap4h" === Qk.codec || "ap4x" === Qk.codec,
          Ek = {
            muxer: this,
            track: kk,
            type: "video",
            info: {
              width: Qk.codedWidth,
              height: Qk.codedHeight,
              pixelAspectRatio: Ak,
              decoderConfig: Qk,
              requiresAnnexBTransformation: wk,
              hasAlphaChannel: Ck
            },
            timescale: ck,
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
            avgBitrate: kk.source._nominalBitrate ?? kk.metadata.averageBitrate ?? 0,
            maxBitrate: kk.source._nominalBitrate ?? kk.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(Ek), this.trackDatas.sort(((kk, Rk) => kk.track.id - Rk.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Ek
      }
      getAudioTrackData(kk, Rk, jk) {
        const Qk = this.trackDatas.find((Rk => Rk.track === kk));
        if (Qk) return Qk;
        (0, Yk.T)(jk, kk.source._codec), (0, Tk.O)(jk), (0, Tk.O)(jk.decoderConfig);
        const wk = {
          ...jk.decoderConfig
        };
        let yk = !1;
        if ("aac" === kk.source._codec && !wk.description) {
          if (!Rk) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const kk = Uj(ck.tempFromBytes(Rk.data));
          if (!kk) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const jk = rk.d[kk.samplingFrequencyIndex],
            Yk = rk.b[kk.channelConfiguration];
          if (void 0 === jk || void 0 === Yk) throw new Error("Invalid ADTS frame header.");
          wk.description = (0, rk.e)({
            objectType: kk.objectType,
            outputSampleRate: jk,
            outputNumberOfChannels: Yk
          }), yk = !0
        }
        if (!Rk) {
          if ("ac3" === kk.source._codec || "eac3" === kk.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === kk.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const Uk = {
          muxer: this,
          track: kk,
          type: "audio",
          info: {
            numberOfChannels: jk.decoderConfig.numberOfChannels,
            sampleRate: jk.decoderConfig.sampleRate,
            decoderConfig: wk,
            requiresPcmTransformation: !this.isFragmented && Yk.l.includes(kk.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: yk,
            primingPacket: Rk
          },
          timescale: wk.sampleRate,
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
          avgBitrate: kk.source._nominalBitrate ?? kk.metadata.averageBitrate ?? 0,
          maxBitrate: kk.source._nominalBitrate ?? kk.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(Uk), this.trackDatas.sort(((kk, Rk) => kk.track.id - Rk.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Uk
      }
      getSubtitleTrackData(kk, Rk) {
        const jk = this.trackDatas.find((Rk => Rk.track === kk));
        if (jk) return jk;
        (0, Yk.W)(Rk), (0, Tk.O)(Rk), (0, Tk.O)(Rk.config);
        const rk = {
          muxer: this,
          track: kk,
          type: "subtitle",
          info: {
            config: Rk.config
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
          avgBitrate: kk.source._nominalBitrate ?? kk.metadata.averageBitrate ?? 0,
          maxBitrate: kk.source._nominalBitrate ?? kk.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(rk), this.trackDatas.sort(((kk, Rk) => kk.track.id - Rk.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), rk
      }
      async addEncodedVideoPacket(kk, Rk, jk) {
        const rk = await this.mutex.acquire();
        try {
          const rk = this.getVideoTrackData(kk, Rk, jk);
          let Yk = Rk.data;
          if (rk.info.requiresAnnexBTransformation) {
            const kk = [...(0, Lk.gb)(Yk)].map((kk => Yk.subarray(kk.offset, kk.offset + kk.length)));
            if (0 === kk.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            Yk = (0, Lk.C)(kk, 4)
          }
          this.validateTimestamp(rk.track, Rk.timestamp, "key" === Rk.type);
          const Qk = this.createSampleForTrack(rk, Yk, Rk.timestamp, Rk.duration, Rk.type);
          await this.registerSample(rk, Qk)
        } finally {
          rk()
        }
      }
      async addEncodedAudioPacket(kk, Rk, jk) {
        const rk = await this.mutex.acquire();
        try {
          const rk = this.getAudioTrackData(kk, Rk, jk);
          let Qk = Rk.data;
          if (rk.info.requiresAdtsStripping) {
            const kk = Uj(ck.tempFromBytes(Qk));
            if (!kk) throw new Error("Expected ADTS frame, didn't get one.");
            const Rk = null === kk.crcCheck ? 7 : 9;
            Qk = Qk.subarray(Rk)
          }
          this.validateTimestamp(rk.track, Rk.timestamp, "key" === Rk.type);
          let wk = Rk.timestamp,
            Tk = Rk.duration;
          if (rk.info.requiresPcmTransformation) {
            const kk = (0, Yk.R)(rk.info.decoderConfig.codec).sampleSize * rk.info.numberOfChannels;
            if (Tk = Qk.byteLength / kk / rk.info.sampleRate, null !== rk.info.expectedNextPcmPacketTimestamp) {
              const kk = wk - rk.info.expectedNextPcmPacketTimestamp;
              if (kk < .01) wk = rk.info.expectedNextPcmPacketTimestamp;
              else {
                const Rk = await this.padWithSilence(rk, rk.info.expectedNextPcmPacketTimestamp, kk);
                wk = rk.info.expectedNextPcmPacketTimestamp + Rk
              }
            }
            rk.info.expectedNextPcmPacketTimestamp = wk + Tk
          }
          const yk = this.createSampleForTrack(rk, Qk, wk, Tk, Rk.type);
          await this.registerSample(rk, yk)
        } finally {
          rk()
        }
      }
      async padWithSilence(kk, Rk, jk) {
        const rk = Ej(jk, kk.timescale);
        if (jk = rk / kk.timescale, rk > 0) {
          const {
            sampleSize: Qk,
            silentValue: wk
          } = (0, Yk.R)(kk.info.decoderConfig.codec), Tk = rk * kk.info.numberOfChannels, ck = new Uint8Array(Qk * Tk).fill(wk), yk = this.createSampleForTrack(kk, new Uint8Array(ck.buffer), Rk, jk, "key");
          await this.registerSample(kk, yk)
        }
        return jk
      }
      async addSubtitleCue(kk, Rk, jk) {
        const rk = await this.mutex.acquire();
        try {
          const rk = this.getSubtitleTrackData(kk, jk);
          this.validateTimestamp(rk.track, Rk.timestamp, !0), "webvtt" === kk.source._codec && (rk.cueQueue.push(Rk), await this.processWebVTTCues(rk, Rk.timestamp))
        } finally {
          rk()
        }
      }
      async processWebVTTCues(kk, Rk) {
        for (; kk.cueQueue.length > 0;) {
          kk.lastCueEndTimestamp ??= Math.min(0, kk.cueQueue[0].timestamp);
          const jk = new Set([]);
          for (const yk of kk.cueQueue)(0, Tk.O)(yk.timestamp <= Rk), (0, Tk.O)(kk.lastCueEndTimestamp <= yk.timestamp + yk.duration), jk.add(Math.max(yk.timestamp, kk.lastCueEndTimestamp)), jk.add(yk.timestamp + yk.duration);
          const rk = [...jk].sort(((kk, Rk) => kk - Rk)),
            Yk = rk[0],
            Qk = rk[1] ?? Yk;
          if (Rk < Qk) break;
          if (kk.lastCueEndTimestamp < Yk) {
            this.auxWriter.seek(0);
            const Rk = sR();
            this.auxBoxWriter.writeBox(Rk);
            const jk = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              rk = this.createSampleForTrack(kk, jk, kk.lastCueEndTimestamp, Yk - kk.lastCueEndTimestamp, "key");
            await this.registerSample(kk, rk), kk.lastCueEndTimestamp = Yk
          }
          this.auxWriter.seek(0);
          for (let Rk = 0; Rk < kk.cueQueue.length; Rk++) {
            const jk = kk.cueQueue[Rk];
            if (jk.timestamp >= Qk) break;
            bk.k.lastIndex = 0;
            const rk = bk.k.test(jk.text),
              wk = jk.timestamp + jk.duration;
            let Tk = kk.cueToSourceId.get(jk);
            if (void 0 === Tk && Qk < wk && (Tk = kk.nextSourceId++, kk.cueToSourceId.set(jk, Tk)), jk.notes) {
              const kk = PR(jk.notes);
              this.auxBoxWriter.writeBox(kk)
            }
            const ck = uR(jk.text, rk ? Yk : null, jk.identifier ?? null, jk.settings ?? null, Tk ?? null);
            this.auxBoxWriter.writeBox(ck), wk === Qk && kk.cueQueue.splice(Rk--, 1)
          }
          const wk = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            ck = this.createSampleForTrack(kk, wk, Yk, Qk - Yk, "key");
          await this.registerSample(kk, ck), kk.lastCueEndTimestamp = Qk
        }
      }
      createSampleForTrack(kk, Rk, jk, rk, Yk) {
        return {
          timestamp: jk,
          decodeTimestamp: jk,
          duration: rk,
          data: Rk,
          size: Rk.byteLength,
          type: Yk,
          timescaleUnitsToNextSample: Ej(rk, kk.timescale)
        }
      }
      processTimestamps(kk, Rk) {
        if (0 === kk.timestampProcessingQueue.length) return;
        if ("audio" === kk.type && kk.info.requiresPcmTransformation) {
          (0, Tk.O)(!this.isFragmented), kk.startTimestampOffset ??= kk.timestampProcessingQueue[0].timestamp;
          let Rk = 0;
          for (let jk = 0; jk < kk.timestampProcessingQueue.length; jk++) {
            const rk = kk.timestampProcessingQueue[jk];
            Rk += Ej(rk.duration, kk.timescale)
          }
          if (0 === kk.timeToSampleTable.length) kk.timeToSampleTable.push({
            sampleCount: Rk,
            sampleDelta: 1
          });
          else {
            (0, Tk.nc)(kk.timeToSampleTable).sampleCount += Rk
          }
          return void(kk.timestampProcessingQueue.length = 0)
        }
        const jk = kk.timestampProcessingQueue.map((kk => kk.timestamp)).sort(((kk, Rk) => kk - Rk));
        this.isFragmented ? kk.startTimestampOffset ??= Math.min(jk[0], 0) : kk.startTimestampOffset ??= jk[0];
        for (let rk = 0; rk < kk.timestampProcessingQueue.length; rk++) {
          const Rk = kk.timestampProcessingQueue[rk];
          Rk.decodeTimestamp = jk[rk];
          const Yk = Ej(Rk.timestamp - Rk.decodeTimestamp, kk.timescale),
            Qk = Ej(Rk.duration, kk.timescale);
          if (null !== kk.lastTimescaleUnits) {
            (0, Tk.O)(kk.lastSample);
            const jk = Ej(Rk.decodeTimestamp, kk.timescale, !1),
              rk = Math.round(jk - kk.lastTimescaleUnits);
            if ((0, Tk.O)(rk >= 0), kk.lastTimescaleUnits += rk, kk.lastSample.timescaleUnitsToNextSample = rk, !this.isFragmented) {
              let Rk = (0, Tk.nc)(kk.timeToSampleTable);
              if ((0, Tk.O)(Rk), 1 === Rk.sampleCount) {
                Rk.sampleDelta = rk;
                const jk = kk.timeToSampleTable[kk.timeToSampleTable.length - 2];
                jk && jk.sampleDelta === rk && (jk.sampleCount++, kk.timeToSampleTable.pop(), Rk = jk)
              } else Rk.sampleDelta !== rk && (Rk.sampleCount--, kk.timeToSampleTable.push(Rk = {
                sampleCount: 1,
                sampleDelta: rk
              }));
              Rk.sampleDelta === Qk ? Rk.sampleCount++ : kk.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: Qk
              });
              const jk = (0, Tk.nc)(kk.compositionTimeOffsetTable);
              (0, Tk.O)(jk), jk.sampleCompositionTimeOffset === Yk ? jk.sampleCount++ : kk.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: Yk
              })
            }
          } else kk.lastTimescaleUnits = Ej(Rk.decodeTimestamp, kk.timescale, !1), this.isFragmented || (kk.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: Qk
          }), kk.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: Yk
          }));
          kk.lastSample = Rk
        }
        if (kk.timestampProcessingQueue.length = 0, (0, Tk.O)(kk.lastSample), (0, Tk.O)(null !== kk.lastTimescaleUnits), void 0 !== Rk && 0 === kk.lastSample.timescaleUnitsToNextSample) {
          (0, Tk.O)("key" === Rk.type);
          const jk = Ej(Rk.timestamp, kk.timescale, !1),
            rk = Math.round(jk - kk.lastTimescaleUnits);
          kk.lastSample.timescaleUnitsToNextSample = rk
        }
      }
      async registerSample(kk, Rk) {
        "key" === Rk.type && this.processTimestamps(kk, Rk), kk.timestampProcessingQueue.push(Rk), this.isFragmented ? (kk.sampleQueue.push(Rk), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(kk, Rk) : await this.addSampleToTrack(kk, Rk)
      }
      async addSampleToTrack(kk, Rk) {
        if (!this.isFragmented && (kk.samples.push(Rk), "reserve" === this.fastStart)) {
          const Rk = kk.track.metadata.maximumPacketCount;
          if ((0, Tk.O)(void 0 !== Rk), kk.samples.length > Rk) throw new Error(`Track #${kk.track.id} has already reached the maximum packet count (${Rk}). Either add less packets or increase the maximum packet count.`)
        }
        let jk = !1;
        if (kk.currentChunk) {
          kk.currentChunk.startTimestamp = Math.min(kk.currentChunk.startTimestamp, Rk.timestamp);
          const rk = Rk.timestamp - kk.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const Yk = this.trackDatas.every((jk => {
              if (kk === jk) return "key" === Rk.type;
              const rk = jk.sampleQueue[0];
              return rk ? "key" === rk.type : jk.closed
            }));
            rk >= this.minimumFragmentDuration && Yk && Rk.timestamp > this.maxWrittenTimestamp && (jk = !0, await this.finalizeFragment())
          } else jk = rk >= .5
        } else jk = !0;
        jk && (kk.currentChunk && await this.finalizeCurrentChunk(kk), kk.currentChunk = {
          startTimestamp: Rk.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, Tk.O)(kk.currentChunk), kk.currentChunk.samples.push(Rk), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, Rk.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, Rk.timestamp + Rk.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, Rk.timestamp))
      }
      async finalizeCurrentChunk(kk) {
        if ((0, Tk.O)(!this.isFragmented), (0, Tk.O)(this.writer), !kk.currentChunk) return;
        kk.finalizedChunks.push(kk.currentChunk), this.finalizedChunks.push(kk.currentChunk);
        let Rk = kk.currentChunk.samples.length;
        if ("audio" === kk.type && kk.info.requiresPcmTransformation && (Rk = kk.currentChunk.samples.reduce(((Rk, jk) => Rk + Ej(jk.duration, kk.timescale)), 0)), 0 !== kk.compactlyCodedChunkTable.length && (0, Tk.nc)(kk.compactlyCodedChunkTable).samplesPerChunk === Rk || kk.compactlyCodedChunkTable.push({
            firstChunk: kk.finalizedChunks.length,
            samplesPerChunk: Rk
          }), "in-memory" !== this.fastStart) {
          kk.currentChunk.offset = this.writer.getPos();
          for (const Rk of kk.currentChunk.samples)(0, Tk.O)(Rk.data), this.writer.write(Rk.data), Rk.data = null;
          await this.writer.flush()
        } else kk.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, Tk.O)(this.isFragmented), kk || this.allTracksAreKnown()) kk: for (;;) {
          let Rk = null,
            jk = 1 / 0;
          for (const Yk of this.trackDatas) {
            if (!kk && 0 === Yk.sampleQueue.length && !Yk.closed) break kk;
            Yk.sampleQueue.length > 0 && Yk.sampleQueue[0].timestamp < jk && (Rk = Yk, jk = Yk.sampleQueue[0].timestamp)
          }
          if (!Rk) break;
          const rk = Rk.sampleQueue.shift();
          await this.addSampleToTrack(Rk, rk)
        }
      }
      async finalizeFragment() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, Tk.O)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const kk = this.initBoxWriter ?? this.boxWriter;
          (0, Tk.O)(kk), this.formatOptions.onMoov && kk.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const Rk = sk(this);
          if (kk.writeBox(Rk), this.formatOptions.onMoov) {
            const {
              data: Rk,
              start: jk
            } = kk.writer.stopTrackingWrites();
            this.formatOptions.onMoov(Rk, jk)
          }
          if (this.isCmaf) {
            (0, Tk.O)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new Ik(this.writer);
            const kk = this.boxWriter.measureBox(fk()),
              Rk = this.boxWriter.measureBox(ik(this, 0));
            this.segmentHeaderSize = kk + Rk, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, Tk.O)(this.writer), (0, Tk.O)(this.boxWriter);
        const Rk = this.trackDatas.filter((kk => kk.currentChunk));
        if (0 === Rk.length) return void(kk && await this.writer.flush());
        const jk = this.nextFragmentNumber++,
          rk = tR(jk, Rk),
          Yk = this.writer.getPos(),
          Qk = Yk + this.boxWriter.measureBox(rk);
        let wk = Qk + 8,
          ck = 1 / 0;
        for (let Ek = 0; Ek < Rk.length; Ek++) {
          const kk = Rk[Ek];
          (0, Tk.O)(kk.currentChunk), (0, Tk.O)(null !== kk.startTimestampOffset), kk.currentChunk.offset = wk, kk.currentChunk.moofOffset = Yk, kk.currentChunk.trafIndex = Ek, kk.currentChunk.startTimestamp -= kk.startTimestampOffset;
          for (const Rk of kk.currentChunk.samples) wk += Rk.size, Rk.timestamp -= kk.startTimestampOffset, Rk.decodeTimestamp -= kk.startTimestampOffset;
          ck = Math.min(ck, kk.currentChunk.startTimestamp)
        }
        const yk = wk - Qk,
          Uk = yk >= 2 ** 32;
        if (Uk)
          for (const Tk of Rk) Tk.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const Ak = tR(jk, Rk);
        if (this.boxWriter.writeBox(Ak), this.formatOptions.onMoof) {
          const {
            data: kk,
            start: Rk
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(kk, Rk, ck)
        }(0, Tk.O)(this.writer.getPos() === Qk), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const Ck = Vk(Uk);
        Ck.size = yk, this.boxWriter.writeBox(Ck), this.writer.seek(Qk + (Uk ? 16 : 8));
        for (const Tk of Rk)
          for (const kk of Tk.currentChunk.samples) this.writer.write(kk.data), kk.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: kk,
            start: Rk
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(kk, Rk)
        }
        for (const Tk of Rk) Tk.finalizedChunks.push(Tk.currentChunk), this.finalizedChunks.push(Tk.currentChunk), Tk.currentChunk = null;
        kk && await this.writer.flush()
      }
      async registerSampleFastStartReserve(kk, Rk) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(kk, Rk)) : kk.sampleQueue.push(Rk)
      }
      async createFastStartReserveMdat() {
        (0, Tk.O)(this.writer), (0, Tk.O)(this.boxWriter), this.ensureOneEnabledTrack();
        const kk = sk(this),
          Rk = this.boxWriter.measureBox(kk) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, Tk.O)(null !== this.ftypSize), this.writer.seek(this.ftypSize + Rk), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = Vk(!0), this.boxWriter.writeBox(this.mdat);
        for (const jk of this.trackDatas) {
          for (const kk of jk.sampleQueue) await this.addSampleToTrack(jk, kk);
          jk.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, Tk.O)("reserve" === this.fastStart);
        let kk = 0;
        for (const Rk of this.trackDatas) {
          const jk = Rk.track.metadata.maximumPacketCount;
          (0, Tk.O)(void 0 !== jk), kk += 8 * Math.ceil(2 / 3 * jk), kk += 4 * jk, kk += 8 * Math.ceil(2 / 3 * jk), kk += 12 * Math.ceil(2 / 3 * jk), kk += 4 * jk, kk += 8 * jk
        }
        return kk
      }
      async onTrackClose(kk) {
        const Rk = await this.mutex.acquire(),
          jk = this.trackDatas.find((Rk => Rk.track === kk));
        jk && (jk.closed = !0, "subtitle" === jk.type && "webvtt" === kk.source._codec && await this.processWebVTTCues(jk, 1 / 0), this.processTimestamps(jk)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), Rk()
      }
      ensureOneEnabledTrack() {
        for (const kk of ["video", "audio", "subtitle"]) {
          const Rk = this.trackDatas.filter((Rk => Rk.type === kk));
          if (0 === Rk.length) continue;
          if (!Rk.some((kk => !1 !== kk.track.metadata.disposition?.default))) {
            const kk = Rk[0];
            kk.track.metadata.disposition = {
              ...kk.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, Tk.O)(this.isFragmented);
        const kk = await this.mutex.acquire();
        try {
          for (const kk of this.trackDatas) "subtitle" === kk.type && "webvtt" === kk.track.source._codec && await this.processWebVTTCues(kk, 1 / 0), this.processTimestamps(kk);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          kk()
        }
      }
      async finalize() {
        const kk = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const jk of this.trackDatas) jk.closed = !0, "subtitle" === jk.type && "webvtt" === jk.track.source._codec && await this.processWebVTTCues(jk, 1 / 0), this.processTimestamps(jk);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const jk of this.trackDatas) {
            await this.finalizeCurrentChunk(jk);
            const kk = Gj(jk);
            if (kk > 0) {
              let Rk = 0;
              for (const kk of jk.samples) Rk += kk.size;
              jk.avgBitrate = Math.round(8 * Rk / kk)
            } else jk.avgBitrate = 0;
            let Rk = 0,
              rk = 0,
              Yk = 0;
            for (let Qk = 0; Qk < jk.samples.length; Qk++) {
              const kk = jk.samples[Qk];
              for (rk += kk.size; kk.decodeTimestamp - jk.samples[Rk].decodeTimestamp >= 1;) rk -= jk.samples[Rk].size, Rk++;
              Yk = Math.max(Yk, rk)
            }
            if (jk.maxBitrate = 8 * Yk, null !== jk.startTimestampOffset)
              for (let Qk = 0; Qk < jk.samples.length; Qk++) {
                const kk = jk.samples[Qk];
                kk.timestamp -= jk.startTimestampOffset, kk.decodeTimestamp -= jk.startTimestampOffset
              }
          }
        if ((0, Tk.O)(this.writer), (0, Tk.O)(this.boxWriter), "in-memory" === this.fastStart) {
          let kk;
          this.mdat = Vk(!1);
          for (let jk = 0; jk < 2; jk++) {
            const Rk = sk(this),
              jk = this.boxWriter.measureBox(Rk);
            kk = this.boxWriter.measureBox(this.mdat);
            let rk = this.writer.getPos() + jk + kk;
            for (const Yk of this.finalizedChunks) {
              Yk.offset = rk;
              for (const {
                  data: Rk
                }
                of Yk.samples)(0, Tk.O)(Rk), rk += Rk.byteLength, kk += Rk.byteLength
            }
            if (rk < 2 ** 32) break;
            kk >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const Rk = sk(this);
          if (this.boxWriter.writeBox(Rk), this.formatOptions.onMoov) {
            const {
              data: kk,
              start: Rk
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(kk, Rk)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = kk, this.boxWriter.writeBox(this.mdat);
          for (const jk of this.finalizedChunks)
            for (const kk of jk.samples)(0, Tk.O)(kk.data), this.writer.write(kk.data), kk.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: kk,
              start: Rk
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(kk, Rk)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const kk = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(fk()), this.boxWriter.writeBox(ik(this, kk))
          } else {
            const kk = this.writer.getPos(),
              jk = (Rk = this.trackDatas, Nk("mfra", void 0, [...Rk.map(iR), VR()]));
            this.boxWriter.writeBox(jk);
            const rk = this.writer.getPos() - kk;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(rk)
          }
        else {
          (0, Tk.O)(this.mdat);
          const kk = this.boxWriter.offsets.get(this.mdat);
          (0, Tk.O)(void 0 !== kk);
          const Rk = this.writer.getPos() - kk;
          if (this.mdat.size = Rk, this.mdat.largeSize = Rk >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: kk,
              start: Rk
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(kk, Rk)
          }
          const jk = sk(this);
          if ("reserve" === this.fastStart) {
            (0, Tk.O)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(jk);
            const kk = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: kk
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(jk);
          if (this.formatOptions.onMoov) {
            const {
              data: kk,
              start: Rk
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(kk, Rk)
          }
        }
        var Rk;
        kk()
      }
    }
    class Dj {
      constructor(kk) {
        this.value = kk
      }
    }
    class bj {
      constructor(kk) {
        this.value = kk
      }
    }
    class Bj {
      constructor(kk) {
        this.value = kk
      }
    }
    class Ij {
      constructor(kk) {
        this.value = kk
      }
    }
    var dj;
    ! function(kk) {
      kk[kk.EBML = 440786851] = "EBML", kk[kk.EBMLVersion = 17030] = "EBMLVersion", kk[kk.EBMLReadVersion = 17143] = "EBMLReadVersion", kk[kk.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", kk[kk.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", kk[kk.DocType = 17026] = "DocType", kk[kk.DocTypeVersion = 17031] = "DocTypeVersion", kk[kk.DocTypeReadVersion = 17029] = "DocTypeReadVersion", kk[kk.Void = 236] = "Void", kk[kk.Segment = 408125543] = "Segment", kk[kk.SeekHead = 290298740] = "SeekHead", kk[kk.Seek = 19899] = "Seek", kk[kk.SeekID = 21419] = "SeekID", kk[kk.SeekPosition = 21420] = "SeekPosition", kk[kk.Duration = 17545] = "Duration", kk[kk.Info = 357149030] = "Info", kk[kk.TimestampScale = 2807729] = "TimestampScale", kk[kk.MuxingApp = 19840] = "MuxingApp", kk[kk.WritingApp = 22337] = "WritingApp", kk[kk.Tracks = 374648427] = "Tracks", kk[kk.TrackEntry = 174] = "TrackEntry", kk[kk.TrackNumber = 215] = "TrackNumber", kk[kk.TrackUID = 29637] = "TrackUID", kk[kk.TrackType = 131] = "TrackType", kk[kk.FlagEnabled = 185] = "FlagEnabled", kk[kk.FlagDefault = 136] = "FlagDefault", kk[kk.FlagForced = 21930] = "FlagForced", kk[kk.FlagOriginal = 21934] = "FlagOriginal", kk[kk.FlagHearingImpaired = 21931] = "FlagHearingImpaired", kk[kk.FlagVisualImpaired = 21932] = "FlagVisualImpaired", kk[kk.FlagCommentary = 21935] = "FlagCommentary", kk[kk.FlagLacing = 156] = "FlagLacing", kk[kk.Name = 21358] = "Name", kk[kk.Language = 2274716] = "Language", kk[kk.LanguageBCP47 = 2274717] = "LanguageBCP47", kk[kk.CodecID = 134] = "CodecID", kk[kk.CodecPrivate = 25506] = "CodecPrivate", kk[kk.CodecDelay = 22186] = "CodecDelay", kk[kk.SeekPreRoll = 22203] = "SeekPreRoll", kk[kk.DefaultDuration = 2352003] = "DefaultDuration", kk[kk.Video = 224] = "Video", kk[kk.PixelWidth = 176] = "PixelWidth", kk[kk.PixelHeight = 186] = "PixelHeight", kk[kk.DisplayWidth = 21680] = "DisplayWidth", kk[kk.DisplayHeight = 21690] = "DisplayHeight", kk[kk.DisplayUnit = 21682] = "DisplayUnit", kk[kk.AlphaMode = 21440] = "AlphaMode", kk[kk.Audio = 225] = "Audio", kk[kk.SamplingFrequency = 181] = "SamplingFrequency", kk[kk.Channels = 159] = "Channels", kk[kk.BitDepth = 25188] = "BitDepth", kk[kk.SimpleBlock = 163] = "SimpleBlock", kk[kk.BlockGroup = 160] = "BlockGroup", kk[kk.Block = 161] = "Block", kk[kk.BlockAdditions = 30113] = "BlockAdditions", kk[kk.BlockMore = 166] = "BlockMore", kk[kk.BlockAdditional = 165] = "BlockAdditional", kk[kk.BlockAddID = 238] = "BlockAddID", kk[kk.BlockDuration = 155] = "BlockDuration", kk[kk.ReferenceBlock = 251] = "ReferenceBlock", kk[kk.Cluster = 524531317] = "Cluster", kk[kk.Timestamp = 231] = "Timestamp", kk[kk.Cues = 475249515] = "Cues", kk[kk.CuePoint = 187] = "CuePoint", kk[kk.CueTime = 179] = "CueTime", kk[kk.CueTrackPositions = 183] = "CueTrackPositions", kk[kk.CueTrack = 247] = "CueTrack", kk[kk.CueClusterPosition = 241] = "CueClusterPosition", kk[kk.Colour = 21936] = "Colour", kk[kk.MatrixCoefficients = 21937] = "MatrixCoefficients", kk[kk.TransferCharacteristics = 21946] = "TransferCharacteristics", kk[kk.Primaries = 21947] = "Primaries", kk[kk.Range = 21945] = "Range", kk[kk.Projection = 30320] = "Projection", kk[kk.ProjectionType = 30321] = "ProjectionType", kk[kk.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", kk[kk.ProjectionPosePitch = 30324] = "ProjectionPosePitch", kk[kk.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", kk[kk.Attachments = 423732329] = "Attachments", kk[kk.AttachedFile = 24999] = "AttachedFile", kk[kk.FileDescription = 18046] = "FileDescription", kk[kk.FileName = 18030] = "FileName", kk[kk.FileMediaType = 18016] = "FileMediaType", kk[kk.FileData = 18012] = "FileData", kk[kk.FileUID = 18094] = "FileUID", kk[kk.Chapters = 272869232] = "Chapters", kk[kk.Tags = 307544935] = "Tags", kk[kk.Tag = 29555] = "Tag", kk[kk.Targets = 25536] = "Targets", kk[kk.TargetTypeValue = 26826] = "TargetTypeValue", kk[kk.TargetType = 25546] = "TargetType", kk[kk.TagTrackUID = 25541] = "TagTrackUID", kk[kk.TagEditionUID = 25545] = "TagEditionUID", kk[kk.TagChapterUID = 25540] = "TagChapterUID", kk[kk.TagAttachmentUID = 25542] = "TagAttachmentUID", kk[kk.SimpleTag = 26568] = "SimpleTag", kk[kk.TagName = 17827] = "TagName", kk[kk.TagLanguage = 17530] = "TagLanguage", kk[kk.TagString = 17543] = "TagString", kk[kk.TagBinary = 17541] = "TagBinary", kk[kk.ContentEncodings = 28032] = "ContentEncodings", kk[kk.ContentEncoding = 25152] = "ContentEncoding", kk[kk.ContentEncodingOrder = 20529] = "ContentEncodingOrder", kk[kk.ContentEncodingScope = 20530] = "ContentEncodingScope", kk[kk.ContentCompression = 20532] = "ContentCompression", kk[kk.ContentCompAlgo = 16980] = "ContentCompAlgo", kk[kk.ContentCompSettings = 16981] = "ContentCompSettings", kk[kk.ContentEncryption = 20533] = "ContentEncryption"
    }(dj || (dj = {}));
    dj.EBML, dj.Segment, dj.SeekHead, dj.Info, dj.Cluster, dj.Tracks, dj.Cues, dj.Attachments, dj.Chapters, dj.Tags;
    const lj = kk => kk < 256 ? 1 : kk < 65536 ? 2 : kk < 1 << 24 ? 3 : kk < 2 ** 32 ? 4 : kk < 2 ** 40 ? 5 : 6,
      Sj = kk => kk < 256n ? 1 : kk < 65536n ? 2 : kk < 1n << 24n ? 3 : kk < 1n << 32n ? 4 : kk < 1n << 40n ? 5 : kk < 1n << 48n ? 6 : kk < 1n << 56n ? 7 : 8,
      qj = kk => kk >= -64 && kk < 64 ? 1 : kk >= -8192 && kk < 8192 ? 2 : kk >= -1048576 && kk < 1 << 20 ? 3 : kk >= -(1 << 27) && kk < 1 << 27 ? 4 : kk >= -(2 ** 34) && kk < 2 ** 34 ? 5 : 6;
    class nj {
      constructor(kk) {
        this.writer = kk, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(kk) {
        this.helperView.setUint8(0, kk), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(kk) {
        this.helperView.setFloat32(0, kk, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(kk) {
        this.helperView.setFloat64(0, kk, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lj(kk),
          jk = 0;
        switch (Rk) {
          case 6:
            this.helperView.setUint8(jk++, kk / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(jk++, kk / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(jk++, kk >> 24);
          case 3:
            this.helperView.setUint8(jk++, kk >> 16);
          case 2:
            this.helperView.setUint8(jk++, kk >> 8);
          case 1:
            this.helperView.setUint8(jk++, kk);
            break;
          default:
            throw new Error("Bad unsigned int size " + Rk)
        }
        this.writer.write(this.helper.subarray(0, jk))
      }
      writeUnsignedBigInt(kk) {
        let Rk = 0;
        for (let jk = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sj(kk)) - 1; jk >= 0; jk--) this.helperView.setUint8(Rk++, Number(kk >> BigInt(8 * jk) & 0xffn));
        this.writer.write(this.helper.subarray(0, Rk))
      }
      writeSignedInt(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qj(kk);
        kk < 0 && (kk += 2 ** (8 * Rk)), this.writeUnsignedInt(kk, Rk)
      }
      writeVarInt(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (kk => {
            if (kk < 127) return 1;
            if (kk < 16383) return 2;
            if (kk < 2097151) return 3;
            if (kk < 268435455) return 4;
            if (kk < 2 ** 35 - 1) return 5;
            if (kk < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + kk)
          })(kk),
          jk = 0;
        switch (Rk) {
          case 1:
            this.helperView.setUint8(jk++, 128 | kk);
            break;
          case 2:
            this.helperView.setUint8(jk++, 64 | kk >> 8), this.helperView.setUint8(jk++, kk);
            break;
          case 3:
            this.helperView.setUint8(jk++, 32 | kk >> 16), this.helperView.setUint8(jk++, kk >> 8), this.helperView.setUint8(jk++, kk);
            break;
          case 4:
            this.helperView.setUint8(jk++, 16 | kk >> 24), this.helperView.setUint8(jk++, kk >> 16), this.helperView.setUint8(jk++, kk >> 8), this.helperView.setUint8(jk++, kk);
            break;
          case 5:
            this.helperView.setUint8(jk++, 8 | kk / 2 ** 32 & 7), this.helperView.setUint8(jk++, kk >> 24), this.helperView.setUint8(jk++, kk >> 16), this.helperView.setUint8(jk++, kk >> 8), this.helperView.setUint8(jk++, kk);
            break;
          case 6:
            this.helperView.setUint8(jk++, 4 | kk / 2 ** 40 & 3), this.helperView.setUint8(jk++, kk / 2 ** 32 | 0), this.helperView.setUint8(jk++, kk >> 24), this.helperView.setUint8(jk++, kk >> 16), this.helperView.setUint8(jk++, kk >> 8), this.helperView.setUint8(jk++, kk);
            break;
          default:
            throw new Error("Bad EBML varint size " + Rk)
        }
        this.writer.write(this.helper.subarray(0, jk))
      }
      writeAsciiString(kk) {
        this.writer.write(new Uint8Array(kk.split("").map((kk => kk.charCodeAt(0)))))
      }
      writeEBML(kk) {
        if (null !== kk)
          if (kk instanceof Uint8Array) this.writer.write(kk);
          else if (Array.isArray(kk))
          for (const Rk of kk) this.writeEBML(Rk);
        else if (this.offsets.set(kk, this.writer.getPos()), this.writeUnsignedInt(kk.id), Array.isArray(kk.data)) {
          const Rk = this.writer.getPos(),
            jk = -1 === kk.size ? 1 : kk.size ?? 4; - 1 === kk.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + jk);
          const rk = this.writer.getPos();
          if (this.dataOffsets.set(kk, rk), this.writeEBML(kk.data), -1 !== kk.size) {
            const kk = this.writer.getPos() - rk,
              Yk = this.writer.getPos();
            this.writer.seek(Rk), this.writeVarInt(kk, jk), this.writer.seek(Yk)
          }
        } else if ("number" === typeof kk.data) {
          const Rk = kk.size ?? lj(kk.data);
          this.writeVarInt(Rk), this.writeUnsignedInt(kk.data, Rk)
        } else if ("bigint" === typeof kk.data) {
          const Rk = kk.size ?? Sj(kk.data);
          this.writeVarInt(Rk), this.writeUnsignedBigInt(kk.data, Rk)
        } else if ("string" === typeof kk.data) this.writeVarInt(kk.data.length), this.writeAsciiString(kk.data);
        else if (kk.data instanceof Uint8Array) this.writeVarInt(kk.data.byteLength, kk.size), this.writer.write(kk.data);
        else if (kk.data instanceof Dj) this.writeVarInt(4), this.writeFloat32(kk.data.value);
        else if (kk.data instanceof bj) this.writeVarInt(8), this.writeFloat64(kk.data.value);
        else if (kk.data instanceof Bj) {
          const Rk = kk.size ?? qj(kk.data.value);
          this.writeVarInt(Rk), this.writeSignedInt(kk.data.value, Rk)
        } else if (kk.data instanceof Ij) {
          const Rk = Tk.gd.encode(kk.data.value);
          this.writeVarInt(Rk.length), this.writer.write(Rk)
        } else(0, Tk.N)(kk.data)
      }
    }
    const Kj = {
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
    const aj = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class pj extends Gk {
      constructor(kk, Rk) {
        super(kk), this.trackDatas = [], this.allTracksKnown = (0, Tk.Gc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = Rk
      }
      async start() {
        const kk = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new nj(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const Rk of this.output.tracks) Rk.isVideoTrack() && Rk.metadata.decoderConfig ? this.getVideoTrackData(Rk, Rk.metadata.primingPacket ?? null, {
          decoderConfig: Rk.metadata.decoderConfig
        }) : Rk.isAudioTrack() && Rk.metadata.decoderConfig && this.getAudioTrackData(Rk, Rk.metadata.primingPacket ?? null, {
          decoderConfig: Rk.metadata.decoderConfig
        });
        kk()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const kk = {
          id: dj.EBML,
          data: [{
            id: dj.EBMLVersion,
            data: 1
          }, {
            id: dj.EBMLReadVersion,
            data: 1
          }, {
            id: dj.EBMLMaxIDLength,
            data: 4
          }, {
            id: dj.EBMLMaxSizeLength,
            data: 8
          }, {
            id: dj.DocType,
            data: this.format instanceof fj ? "webm" : "matroska"
          }, {
            id: dj.DocTypeVersion,
            data: 4
          }, {
            id: dj.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(kk), this.format._options.onEbmlHeader) {
          const {
            data: kk,
            start: Rk
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(kk, Rk)
        }
      }
      maybeCreateSeekHead(kk) {
        if (this.format._options.appendOnly) return;
        const Rk = new Uint8Array([28, 83, 187, 107]),
          jk = new Uint8Array([21, 73, 169, 102]),
          rk = new Uint8Array([22, 84, 174, 107]),
          Yk = new Uint8Array([25, 65, 164, 105]),
          Qk = new Uint8Array([18, 84, 195, 103]),
          wk = {
            id: dj.SeekHead,
            data: [{
              id: dj.Seek,
              data: [{
                id: dj.SeekID,
                data: jk
              }, {
                id: dj.SeekPosition,
                size: 5,
                data: kk ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: dj.Seek,
              data: [{
                id: dj.SeekID,
                data: rk
              }, {
                id: dj.SeekPosition,
                size: 5,
                data: kk ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: dj.Seek,
              data: [{
                id: dj.SeekID,
                data: Yk
              }, {
                id: dj.SeekPosition,
                size: 5,
                data: kk ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: dj.Seek,
              data: [{
                id: dj.SeekID,
                data: Qk
              }, {
                id: dj.SeekPosition,
                size: 5,
                data: kk ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: dj.Seek,
              data: [{
                id: dj.SeekID,
                data: Rk
              }, {
                id: dj.SeekPosition,
                size: 5,
                data: kk ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = wk
      }
      createSegmentInfo() {
        const kk = {
          id: dj.Duration,
          data: new bj(0)
        };
        this.segmentDuration = kk;
        const Rk = {
          id: dj.Info,
          data: [{
            id: dj.TimestampScale,
            data: 1e6
          }, {
            id: dj.MuxingApp,
            data: Bk.b
          }, {
            id: dj.WritingApp,
            data: Bk.b
          }, this.format._options.appendOnly ? null : kk]
        };
        this.segmentInfo = Rk
      }
      createTracks() {
        const kk = {
          id: dj.Tracks,
          data: []
        };
        this.tracksElement = kk;
        for (const Rk of this.trackDatas) {
          let jk = Kj[Rk.track.source._codec];
          (0, Tk.O)(jk), "audio" === Rk.type && "dts" === Rk.track.source._codec && ("dtse" === Rk.info.decoderConfig.codec ? jk = "A_DTS/EXPRESS" : "dtsl" === Rk.info.decoderConfig.codec && (jk = "A_DTS/LOSSLESS"));
          let rk = 0;
          if ("audio" === Rk.type && "opus" === Rk.track.source._codec) {
            rk = 8e7;
            const kk = Rk.info.decoderConfig.description;
            if (kk) {
              const Rk = (0, Tk.qd)(kk),
                jk = (0, Lk.tb)(Rk);
              rk = Math.round(jk.preSkip / Yk.i * 1e9)
            }
          }
          kk.data.push({
            id: dj.TrackEntry,
            data: [{
              id: dj.TrackNumber,
              data: Rk.track.id
            }, {
              id: dj.TrackUID,
              data: Rk.track.id
            }, {
              id: dj.TrackType,
              data: aj[Rk.type]
            }, !1 === Rk.track.metadata.disposition?.default ? {
              id: dj.FlagDefault,
              data: 0
            } : null, Rk.track.metadata.disposition?.forced ? {
              id: dj.FlagForced,
              data: 1
            } : null, Rk.track.metadata.disposition?.hearingImpaired ? {
              id: dj.FlagHearingImpaired,
              data: 1
            } : null, Rk.track.metadata.disposition?.visuallyImpaired ? {
              id: dj.FlagVisualImpaired,
              data: 1
            } : null, Rk.track.metadata.disposition?.original ? {
              id: dj.FlagOriginal,
              data: 1
            } : null, Rk.track.metadata.disposition?.commentary ? {
              id: dj.FlagCommentary,
              data: 1
            } : null, {
              id: dj.FlagLacing,
              data: 0
            }, {
              id: dj.Language,
              data: Rk.track.metadata.languageCode ?? Tk.D
            }, {
              id: dj.CodecID,
              data: jk
            }, Rk.codecPrivate ? {
              id: dj.CodecPrivate,
              data: (0, Tk.qd)(Rk.codecPrivate)
            } : null, rk > 0 ? {
              id: dj.SeekPreRoll,
              data: rk
            } : null, void 0 !== Rk.track.metadata.name ? {
              id: dj.Name,
              data: new Ij(Rk.track.metadata.name)
            } : null, "video" === Rk.type ? this.videoSpecificTrackInfo(Rk) : null, "audio" === Rk.type ? this.audioSpecificTrackInfo(Rk) : null, "subtitle" === Rk.type ? this.subtitleSpecificTrackInfo(Rk) : null]
          })
        }
      }
      videoSpecificTrackInfo(kk) {
        const {
          frameRate: Rk,
          transformationMatrix: jk
        } = kk.track.metadata, rk = [Rk ? {
          id: dj.DefaultDuration,
          data: 1e9 / Rk
        } : null];
        let Yk, Qk, wk;
        if (jk) {
          Yk = (0, Tk.kb)(jk);
          const kk = (0, Tk.wc)((0, Tk.Qc)(-Yk), jk);
          Qk = Math.sign(kk[0]), wk = Math.sign(kk[4]), -1 === wk && (wk = 1, Qk = -Qk, Yk = (0, Tk.yc)(Yk + 180))
        } else Yk = kk.track.metadata.rotation ?? 0, Qk = kk.track.metadata.flip ? -1 : 1, wk = 1;
        const ck = Yk ? (0, Tk.yc)(-1 === Qk ? Yk : -Yk) : 0,
          yk = Math.round(Math.acos(Qk) * Tk.t),
          Uk = Math.round(Math.acos(wk) * Tk.t),
          Ak = !!kk.info.aspectRatio && kk.info.aspectRatio.num * kk.info.height !== kk.info.aspectRatio.den * kk.info.width,
          Ck = kk.info.decoderConfig.colorSpace,
          Ek = {
            id: dj.Video,
            data: [{
              id: dj.PixelWidth,
              data: kk.info.width
            }, {
              id: dj.PixelHeight,
              data: kk.info.height
            }, Ak ? {
              id: dj.DisplayWidth,
              data: kk.info.aspectRatio.num
            } : null, Ak ? {
              id: dj.DisplayHeight,
              data: kk.info.aspectRatio.den
            } : null, Ak ? {
              id: dj.DisplayUnit,
              data: 3
            } : null, kk.info.alphaMode ? {
              id: dj.AlphaMode,
              data: 1
            } : null, (0, Tk.fb)(Ck) ? null : {
              id: dj.Colour,
              data: [{
                id: dj.MatrixCoefficients,
                data: null != Ck?.matrix ? Tk.r[Ck.matrix] : 2
              }, {
                id: dj.TransferCharacteristics,
                data: null != Ck?.transfer ? Tk.y[Ck.transfer] : 2
              }, {
                id: dj.Primaries,
                data: null != Ck?.primaries ? Tk.h[Ck.primaries] : 2
              }, {
                id: dj.Range,
                data: null != Ck?.fullRange ? Ck.fullRange ? 2 : 1 : 0
              }]
            }, ck || yk || Uk ? {
              id: dj.Projection,
              data: [{
                id: dj.ProjectionType,
                data: 0
              }, yk ? {
                id: dj.ProjectionPoseYaw,
                data: new Dj(yk)
              } : null, Uk ? {
                id: dj.ProjectionPosePitch,
                data: new Dj(Uk)
              } : null, ck ? {
                id: dj.ProjectionPoseRoll,
                data: new Dj((ck + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return rk.push(Ek), rk
      }
      audioSpecificTrackInfo(kk) {
        const Rk = Yk.l.includes(kk.track.source._codec) ? (0, Yk.R)(kk.track.source._codec) : null;
        return [{
          id: dj.Audio,
          data: [{
            id: dj.SamplingFrequency,
            data: new Dj(kk.info.sampleRate)
          }, {
            id: dj.Channels,
            data: kk.info.numberOfChannels
          }, Rk ? {
            id: dj.BitDepth,
            data: 8 * Rk.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(kk) {
        return []
      }
      maybeCreateTags() {
        const kk = [],
          Rk = (Rk, jk) => {
            kk.push({
              id: dj.SimpleTag,
              data: [{
                id: dj.TagName,
                data: new Ij(Rk)
              }, "string" === typeof jk ? {
                id: dj.TagString,
                data: new Ij(jk)
              } : {
                id: dj.TagBinary,
                data: jk
              }]
            })
          },
          jk = this.output._metadataTags,
          rk = new Set;
        for (const {
            key: Yk,
            value: Qk
          }
          of(0, Tk.mc)(jk)) switch (Yk) {
          case "title":
            Rk("TITLE", Qk), rk.add("TITLE");
            break;
          case "description":
            Rk("DESCRIPTION", Qk), rk.add("DESCRIPTION");
            break;
          case "artist":
            Rk("ARTIST", Qk), rk.add("ARTIST");
            break;
          case "album":
            Rk("ALBUM", Qk), rk.add("ALBUM");
            break;
          case "albumArtist":
            Rk("ALBUM_ARTIST", Qk), rk.add("ALBUM_ARTIST");
            break;
          case "genre":
            Rk("GENRE", Qk), rk.add("GENRE");
            break;
          case "beatsPerMinute":
            Rk("BPM", Qk.toString()), rk.add("BPM");
            break;
          case "comment":
            Rk("COMMENT", Qk), rk.add("COMMENT");
            break;
          case "lyrics":
            Rk("LYRICS", Qk), rk.add("LYRICS");
            break;
          case "date":
            Rk("DATE", Qk.toISOString().slice(0, 10)), rk.add("DATE");
            break;
          case "trackNumber":
            Rk("PART_NUMBER", void 0 !== jk.tracksTotal ? `${Qk}/${jk.tracksTotal}` : Qk.toString()), rk.add("PART_NUMBER");
            break;
          case "discNumber":
            Rk("DISC", void 0 !== jk.discsTotal ? `${Qk}/${jk.discsTotal}` : Qk.toString()), rk.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, Tk.N)(Yk)
        }
        if (jk.raw)
          for (const Yk in jk.raw) {
            const kk = jk.raw[Yk];
            null == kk || rk.has(Yk) || ("string" === typeof kk || kk instanceof Uint8Array) && Rk(Yk, kk)
          }
        0 !== kk.length && (this.tagsElement = {
          id: dj.Tags,
          data: [{
            id: dj.Tag,
            data: [{
              id: dj.Targets,
              data: [{
                id: dj.TargetTypeValue,
                data: 50
              }, {
                id: dj.TargetType,
                data: "MOVIE"
              }]
            }, ...kk]
          }]
        })
      }
      maybeCreateAttachments() {
        const kk = this.output._metadataTags,
          Rk = [],
          jk = new Set,
          rk = kk.images ?? [];
        for (const Yk of rk) {
          let kk, rk = Yk.name;
          if (void 0 === rk) {
            rk = ("coverFront" === Yk.kind ? "cover" : "coverBack" === Yk.kind ? "back" : "image") + ((0, Tk.Cb)(Yk.mimeType) ?? "")
          }
          for (;;) {
            kk = 0n;
            for (let Rk = 0; Rk < 8; Rk++) kk <<= 8n, kk |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== kk && !jk.has(kk)) break
          }
          jk.add(kk), Rk.push({
            id: dj.AttachedFile,
            data: [void 0 !== Yk.description ? {
              id: dj.FileDescription,
              data: new Ij(Yk.description)
            } : null, {
              id: dj.FileName,
              data: new Ij(rk)
            }, {
              id: dj.FileMediaType,
              data: Yk.mimeType
            }, {
              id: dj.FileData,
              data: Yk.data
            }, {
              id: dj.FileUID,
              data: kk
            }]
          })
        }
        for (const [Yk, Qk] of Object.entries(kk.raw ?? {})) {
          if (!(Qk instanceof Ek.c)) continue;
          /^\d+$/.test(Yk) && (rk.find((kk => kk.mimeType === Qk.mimeType && (0, Tk.td)(kk.data, Qk.data))) || Rk.push({
            id: dj.AttachedFile,
            data: [void 0 !== Qk.description ? {
              id: dj.FileDescription,
              data: new Ij(Qk.description)
            } : null, {
              id: dj.FileName,
              data: new Ij(Qk.name ?? "")
            }, {
              id: dj.FileMediaType,
              data: Qk.mimeType ?? ""
            }, {
              id: dj.FileData,
              data: Qk.data
            }, {
              id: dj.FileUID,
              data: BigInt(Yk)
            }]
          }))
        }
        0 !== Rk.length && (this.attachmentsElement = {
          id: dj.Attachments,
          data: Rk
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const kk = {
          id: dj.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = kk, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(kk), this.format._options.onSegmentHeader) {
          const {
            data: kk,
            start: Rk
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(kk, Rk)
        }
      }
      createCues() {
        this.cues = {
          id: dj.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, Tk.O)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const kk of this.output.tracks)
          if (!kk.source._closed && !this.trackDatas.some((Rk => Rk.track === kk))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const kk = this.trackDatas.map((kk => {
          if ("video" === kk.type) return kk.info.decoderConfig.codec;
          if ("audio" === kk.type) return kk.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [kk.track.source._codec]
        }));
        return (kk => {
          let Rk = (kk.hasVideo ? "video/" : kk.hasAudio ? "audio/" : "application/") + (kk.isWebM ? "webm" : "x-matroska");
          kk.codecStrings.length > 0 && (Rk += `; codecs="${[...new Set(kk.codecStrings.filter(Boolean))].join(", ")}"`);
          return Rk
        })({
          isWebM: this.format instanceof fj,
          hasVideo: this.trackDatas.some((kk => "video" === kk.type)),
          hasAudio: this.trackDatas.some((kk => "audio" === kk.type)),
          codecStrings: kk
        })
      }
      getVideoTrackData(kk, Rk, jk) {
        const rk = this.trackDatas.find((Rk => Rk.track === kk));
        if (rk) return rk;
        (0, Yk.Y)(jk, kk.source._codec), (0, Tk.O)(jk), (0, Tk.O)(jk.decoderConfig), (0, Tk.O)(void 0 !== jk.decoderConfig.codedWidth), (0, Tk.O)(void 0 !== jk.decoderConfig.codedHeight);
        const Qk = jk.decoderConfig.displayAspectWidth,
          wk = jk.decoderConfig.displayAspectHeight,
          ck = void 0 === Qk || void 0 === wk ? null : (0, Tk.dd)({
            num: Qk,
            den: wk
          }),
          yk = {
            track: kk,
            type: "video",
            info: {
              width: jk.decoderConfig.codedWidth,
              height: jk.decoderConfig.codedHeight,
              aspectRatio: ck,
              decoderConfig: jk.decoderConfig,
              alphaMode: kk.metadata.canBeTransparent || (Rk ? !!Rk.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: jk.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === kk.source._codec ? yk.codecPrivate = new Uint8Array((0, Yk.H)(yk.info.decoderConfig.codec)) : "av1" === kk.source._codec ? yk.codecPrivate = new Uint8Array((0, Yk.D)(yk.info.decoderConfig.codec)) : "prores" === kk.source._codec && (yk.codecPrivate = Tk.gd.encode(jk.decoderConfig.codec)), this.trackDatas.push(yk), this.trackDatas.sort(((kk, Rk) => kk.track.id - Rk.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), yk
      }
      getAudioTrackData(kk, Rk, jk) {
        const Qk = this.trackDatas.find((Rk => Rk.track === kk));
        if (Qk) return Qk;
        (0, Yk.T)(jk, kk.source._codec), (0, Tk.O)(jk), (0, Tk.O)(jk.decoderConfig);
        const wk = {
          ...jk.decoderConfig
        };
        let yk = !1;
        if ("aac" === kk.source._codec && !wk.description) {
          if (!Rk) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const kk = Uj(ck.tempFromBytes(Rk.data));
          if (!kk) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const jk = rk.d[kk.samplingFrequencyIndex],
            Yk = rk.b[kk.channelConfiguration];
          if (void 0 === jk || void 0 === Yk) throw new Error("Invalid ADTS frame header.");
          wk.description = (0, rk.e)({
            objectType: kk.objectType,
            outputSampleRate: jk,
            outputNumberOfChannels: Yk
          }), yk = !0
        }
        const Uk = {
          track: kk,
          type: "audio",
          info: {
            numberOfChannels: jk.decoderConfig.numberOfChannels,
            sampleRate: jk.decoderConfig.sampleRate,
            decoderConfig: wk,
            requiresAdtsStripping: yk
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: wk.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(Uk), this.trackDatas.sort(((kk, Rk) => kk.track.id - Rk.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Uk
      }
      getSubtitleTrackData(kk, Rk) {
        const jk = this.trackDatas.find((Rk => Rk.track === kk));
        if (jk) return jk;
        (0, Yk.W)(Rk), (0, Tk.O)(Rk), (0, Tk.O)(Rk.config);
        const rk = {
          track: kk,
          type: "subtitle",
          info: {
            config: Rk.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: Tk.gd.encode(Rk.config.description),
          closed: !1
        };
        return this.trackDatas.push(rk), this.trackDatas.sort(((kk, Rk) => kk.track.id - Rk.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), rk
      }
      async addEncodedVideoPacket(kk, Rk, jk) {
        const rk = await this.mutex.acquire();
        try {
          const rk = this.getVideoTrackData(kk, Rk, jk);
          rk.info.alphaMode ??= !!Rk.sideData.alpha;
          let Yk = Rk.data;
          if ("prores" === kk.source._codec) {
            if (Yk.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            Yk = Yk.subarray(8)
          }
          const Qk = "key" === Rk.type;
          this.validateTimestamp(rk.track, Rk.timestamp, Qk);
          let wk = Rk.timestamp,
            ck = Rk.duration;
          void 0 !== kk.metadata.frameRate && (wk = (0, Tk.Rc)(wk, kk.metadata.frameRate), ck = (0, Tk.Rc)(ck, kk.metadata.frameRate));
          const yk = rk.info.alphaMode ? Rk.sideData.alpha ?? null : null,
            Uk = this.createInternalChunk(Yk, wk, ck, Rk.type, yk);
          "vp9" === kk.source._codec && this.fixVP9ColorSpace(rk, Uk), rk.chunkQueue.push(Uk), await this.interleaveChunks()
        } finally {
          rk()
        }
      }
      async addEncodedAudioPacket(kk, Rk, jk) {
        const rk = await this.mutex.acquire();
        try {
          const rk = this.getAudioTrackData(kk, Rk, jk);
          let Yk = Rk.data;
          if (rk.info.requiresAdtsStripping) {
            const kk = Uj(ck.tempFromBytes(Yk));
            if (!kk) throw new Error("Expected ADTS frame, didn't get one.");
            const Rk = null === kk.crcCheck ? 7 : 9;
            Yk = Yk.subarray(Rk)
          }
          const Qk = "key" === Rk.type;
          this.validateTimestamp(rk.track, Rk.timestamp, Qk);
          const wk = this.createInternalChunk(Yk, Rk.timestamp, Rk.duration, Rk.type);
          rk.chunkQueue.push(wk), await this.interleaveChunks()
        } finally {
          rk()
        }
      }
      async addSubtitleCue(kk, Rk, jk) {
        const rk = await this.mutex.acquire();
        try {
          const rk = this.getSubtitleTrackData(kk, jk);
          this.validateTimestamp(rk.track, Rk.timestamp, !0);
          let Yk = Rk.text;
          const Qk = Math.round(1e3 * Rk.timestamp);
          bk.k.lastIndex = 0, Yk = Yk.replace(bk.k, (kk => {
            const Rk = (0, bk.n)(kk.slice(1, -1)) - Qk;
            return `<${(0,bk.g)(Rk)}>`
          }));
          const wk = Tk.gd.encode(Yk),
            ck = `${Rk.settings??""}\n${Rk.identifier??""}\n${Rk.notes??""}`,
            yk = this.createInternalChunk(wk, Rk.timestamp, Rk.duration, "key", ck.trim() ? Tk.gd.encode(ck) : null);
          rk.chunkQueue.push(yk), await this.interleaveChunks()
        } finally {
          rk()
        }
      }
      async interleaveChunks() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (kk || this.allTracksAreKnown()) {
          kk: for (;;) {
            let Rk = null,
              jk = 1 / 0;
            for (const Yk of this.trackDatas) {
              if (!kk && 0 === Yk.chunkQueue.length && !Yk.closed) break kk;
              Yk.chunkQueue.length > 0 && Yk.chunkQueue[0].timestamp < jk && (Rk = Yk, jk = Yk.chunkQueue[0].timestamp)
            }
            if (!Rk) break;
            const rk = Rk.chunkQueue.shift();
            this.writeBlock(Rk, rk)
          }
          kk || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(kk, Rk) {
        if ("key" !== Rk.type) return;
        if (!kk.info.decoderConfig.colorSpace || !kk.info.decoderConfig.colorSpace.matrix) return;
        const jk = new Dk.b(Rk.data);
        jk.skipBits(2);
        const rk = jk.readBits(1),
          Yk = (jk.readBits(1) << 1) + rk;
        3 === Yk && jk.skipBits(1);
        if (jk.readBits(1)) return;
        if (0 !== jk.readBits(1)) return;
        jk.skipBits(2);
        if (4817730 !== jk.readBits(24)) return;
        Yk >= 2 && jk.skipBits(1);
        const Qk = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [kk.info.decoderConfig.colorSpace.matrix];
        (0, Tk.yd)(Rk.data, jk.pos, jk.pos + 3, Qk)
      }
      createInternalChunk(kk, Rk, jk, rk) {
        return {
          data: kk,
          type: rk,
          timestamp: Rk,
          duration: jk,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(kk, Rk) {
        this.segment || this.createSegment();
        const jk = Math.round(1e3 * Rk.timestamp),
          rk = this.trackDatas.every((jk => {
            if (kk === jk) return "key" === Rk.type;
            const rk = jk.chunkQueue[0];
            return rk ? "key" === rk.type : jk.closed
          }));
        let Yk = !1;
        if (this.currentCluster) {
          (0, Tk.O)(null !== this.currentClusterStartMsTimestamp), (0, Tk.O)(null !== this.currentClusterMaxMsTimestamp);
          const kk = jk - this.currentClusterStartMsTimestamp;
          Yk = rk && jk > this.currentClusterMaxMsTimestamp && kk >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || kk > 32767
        } else Yk = !0;
        Yk && this.createNewCluster(jk);
        const Qk = jk - this.currentClusterStartMsTimestamp;
        if (Qk < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const kk = this.format instanceof fj ? "WebM" : "Matroska";
            wk.b._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${kk}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const ck = new Uint8Array(4),
          yk = new DataView(ck.buffer);
        yk.setUint8(0, 128 | kk.track.id), yk.setInt16(1, Qk, !1);
        const Uk = Math.round(1e3 * Rk.duration);
        if (!!Rk.additions || "subtitle" === kk.type) {
          const rk = {
            id: dj.BlockGroup,
            data: [{
              id: dj.Block,
              data: [ck, Rk.data]
            }, "delta" === Rk.type ? {
              id: dj.ReferenceBlock,
              data: new Bj(kk.lastWrittenMsTimestamp - jk)
            } : null, Rk.additions ? {
              id: dj.BlockAdditions,
              data: [{
                id: dj.BlockMore,
                data: [{
                  id: dj.BlockAddID,
                  data: 1
                }, {
                  id: dj.BlockAdditional,
                  data: Rk.additions
                }]
              }]
            } : null, Uk > 0 ? {
              id: dj.BlockDuration,
              data: Uk
            } : null]
          };
          this.ebmlWriter.writeEBML(rk)
        } else {
          yk.setUint8(3, Number("key" === Rk.type) << 7);
          const kk = {
            id: dj.SimpleBlock,
            data: [ck, Rk.data]
          };
          this.ebmlWriter.writeEBML(kk)
        }
        this.startTimestamp = Math.min(this.startTimestamp, jk), this.endTimestamp = Math.max(this.endTimestamp, jk + Uk), kk.lastWrittenMsTimestamp = jk, this.trackDatasInCurrentCluster.has(kk) || this.trackDatasInCurrentCluster.set(kk, {
          firstMsTimestamp: jk
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, jk)
      }
      createNewCluster(kk) {
        kk = Math.max(0, kk), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: dj.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: dj.Timestamp,
            data: kk
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = kk, this.currentClusterMaxMsTimestamp = kk, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, Tk.O)(this.currentCluster), !this.format._options.appendOnly) {
          const kk = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            Rk = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(kk, 5), this.writer.seek(Rk)
        }
        if (this.format._options.onCluster) {
          (0, Tk.O)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: kk,
            start: Rk
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(kk, Rk, this.currentClusterStartMsTimestamp / 1e3)
        }
        const kk = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          Rk = new Map;
        for (const [rk, {
            firstMsTimestamp: Yk
          }] of this.trackDatasInCurrentCluster) Rk.has(Yk) || Rk.set(Yk, []), Rk.get(Yk).push(rk);
        const jk = [...Rk.entries()].sort(((kk, Rk) => kk[0] - Rk[0]));
        for (const [rk, Yk] of jk)(0, Tk.O)(this.cues), this.cues.data.push({
          id: dj.CuePoint,
          data: [{
            id: dj.CueTime,
            data: Math.max(0, rk)
          }, ...Yk.map((Rk => ({
            id: dj.CueTrackPositions,
            data: [{
              id: dj.CueTrack,
              data: Rk.track.id
            }, {
              id: dj.CueClusterPosition,
              data: kk
            }]
          })))]
        })
      }
      async onTrackClose(kk) {
        const Rk = await this.mutex.acquire(),
          jk = this.trackDatas.find((Rk => Rk.track === kk));
        jk && (jk.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), Rk()
      }
      async finalize() {
        const kk = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const Rk of this.trackDatas) Rk.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, Tk.O)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const kk = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(kk, 6);
          const Rk = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new bj(Rk), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, Tk.O)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        kk()
      }
    }
    const zj = new Uint32Array(256);
    for (let ij = 0; ij < 256; ij++) {
      let kk = ij << 24;
      for (let Rk = 0; Rk < 8; Rk++) kk = 2147483648 & kk ? kk << 1 ^ 79764919 : kk << 1;
      zj[ij] = kk >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const Fj = new Uint32Array(256);
    for (let ij = 0; ij < 256; ij++) {
      let kk = ij << 24;
      for (let Rk = 0; Rk < 8; Rk++) kk = 2147483648 & kk ? kk << 1 ^ 79764919 : kk << 1;
      Fj[ij] = kk >>> 0 & 4294967295
    }
    const Hj = kk => {
        let Rk = 4294967295;
        for (let jk = 0; jk < kk.length; jk++) {
          const rk = kk[jk];
          Rk = (Rk << 8 ^ Fj[Rk >>> 24 ^ rk]) >>> 0
        }
        return Rk
      },
      Zj = new Uint8Array(16);
    {
      const kk = (0, Tk.nd)(Zj);
      Zj[0] = 0, kk.setUint16(1, 45069, !1), kk.setUint16(3, 1, !1), Zj[5] = 193, Zj[6] = 0, Zj[7] = 0, kk.setUint16(8, 1, !1), kk.setUint16(10, 61440, !1), kk.setUint32(12, Hj(Zj.subarray(0, 12)), !1)
    }
    var oj;
    jk(42864);
    ! function(kk) {
      kk[kk.PCM = 1] = "PCM", kk[kk.IEEE_FLOAT = 3] = "IEEE_FLOAT", kk[kk.ALAW = 6] = "ALAW", kk[kk.MULAW = 7] = "MULAW", kk[kk.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(oj || (oj = {}));
    jk(42871), jk(42889), jk(42790);
    class tj {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((kk => Yk.p.includes(kk)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((kk => Yk.d.includes(kk)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((kk => Yk.o.includes(kk)))
      }
      _codecUnsupportedHint(kk) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class Xj extends tj {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!kk || "object" !== typeof kk) throw new TypeError("options must be an object.");
        if (void 0 !== kk.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(kk.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== kk.minimumFragmentDuration && (!(0, Tk._b)(kk.minimumFragmentDuration) || kk.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== kk.onFtyp && "function" !== typeof kk.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== kk.onMoov && "function" !== typeof kk.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== kk.onMdat && "function" !== typeof kk.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== kk.onMoof && "function" !== typeof kk.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== kk.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(kk.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = kk
      }
      getSupportedTrackCounts() {
        const kk = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: kk
          },
          audio: {
            min: 0,
            max: kk
          },
          subtitle: {
            min: 0,
            max: kk
          },
          total: {
            min: 0,
            max: kk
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
      _createMuxer(kk) {
        return new Lj(kk, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class xj extends Xj {
      constructor(kk) {
        super(kk)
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
        return [...Yk.p, ...Yk.h, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...Yk.o]
      }
      _codecUnsupportedHint(kk) {
        return (new Nj).getSupportedCodecs().includes(kk) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class Jj extends Xj {
      constructor(kk) {
        super(kk)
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
        return [...Yk.p, ...Yk.h, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...Yk.o]
      }
    }
    class Nj extends Xj {
      constructor(kk) {
        super(kk)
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
        return [...Yk.p, ...Yk.d]
      }
      _codecUnsupportedHint(kk) {
        return (new xj).getSupportedCodecs().includes(kk) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class vj extends tj {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!kk || "object" !== typeof kk) throw new TypeError("options must be an object.");
        if (void 0 !== kk.appendOnly && "boolean" !== typeof kk.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== kk.minimumClusterDuration && (!(0, Tk._b)(kk.minimumClusterDuration) || kk.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== kk.onEbmlHeader && "function" !== typeof kk.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== kk.onSegmentHeader && "function" !== typeof kk.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== kk.onCluster && "function" !== typeof kk.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = kk
      }
      _createMuxer(kk) {
        return new pj(kk, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const kk = 127;
        return {
          video: {
            min: 0,
            max: kk
          },
          audio: {
            min: 0,
            max: kk
          },
          subtitle: {
            min: 0,
            max: kk
          },
          total: {
            min: 0,
            max: kk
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
        return [...Yk.p, ...Yk.h, ...Yk.l.filter((kk => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(kk))), ...Yk.o]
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
    class fj extends vj {
      constructor(kk) {
        super(kk)
      }
      getSupportedCodecs() {
        return [...Yk.p.filter((kk => ["vp8", "vp9", "av1"].includes(kk))), ...Yk.d.filter((kk => ["opus", "vorbis"].includes(kk))), ...Yk.o]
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
      _codecUnsupportedHint(kk) {
        return (new vj).getSupportedCodecs().includes(kk) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  42790: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Ik
    });
    var rk = jk(42794),
      Yk = jk(42798),
      Qk = jk(42801),
      wk = jk(42889),
      Tk = jk(42853),
      ck = jk(42847),
      yk = jk(42833),
      Uk = jk(42864),
      Ak = jk(42817);
    const Ck = ["video", "audio", "subtitle"];
    class Ek {
      constructor(kk, Rk, jk, rk, Yk) {
        this.id = kk, this.output = Rk, this.type = jk, this.source = rk, this.metadata = Yk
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
      canBePairedWith(kk) {
        if (!(kk instanceof Ek)) throw new TypeError("other must be an OutputTrack.");
        if (this === kk) return !1;
        const Rk = (0, rk.kd)(this.metadata.group),
          jk = (0, rk.kd)(kk.metadata.group);
        for (const rk of Rk) {
          if (this.type !== kk.type && jk.some((kk => rk === kk))) return !0;
          if (jk.some((kk => rk._pairedGroups.has(kk)))) return !0
        }
        return !1
      }
    }
    class Gk extends Ek {
      constructor(kk, Rk, jk, rk) {
        super(kk, Rk, "video", jk, rk)
      }
    }
    class Lk extends Ek {
      constructor(kk, Rk, jk, rk) {
        super(kk, Rk, "audio", jk, rk)
      }
    }
    class Dk extends Ek {
      constructor(kk, Rk, jk, rk) {
        super(kk, Rk, "subtitle", jk, rk)
      }
    }
    class bk {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(kk) {
        if (!(kk instanceof bk)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === kk) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(kk), kk._pairedGroups.add(this)
      }
    }
    const Bk = kk => {
      if (!kk || "object" !== typeof kk) throw new TypeError("metadata must be an object.");
      if (void 0 !== kk.languageCode && !(0, rk.Rb)(kk.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== kk.name && "string" !== typeof kk.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== kk.disposition && (0, Yk.o)(kk.disposition), void 0 !== kk.maximumPacketCount && (!Number.isInteger(kk.maximumPacketCount) || kk.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== kk.bitrate && (!Number.isFinite(kk.bitrate) || kk.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== kk.averageBitrate && (!Number.isFinite(kk.averageBitrate) || kk.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== kk.group && !(kk.group instanceof bk) && (!Array.isArray(kk.group) || kk.group.some((kk => !(kk instanceof bk))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class Ik extends rk.m {
      get target() {
        const kk = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(kk);
        const Rk = this._getRootTarget();
        if ((0, rk.cc)(Rk)) throw new TypeError(kk);
        return Rk
      }
      constructor(kk) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new bk, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new rk.d, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !kk || "object" !== typeof kk) throw new TypeError("options must be an object.");
        if (!(kk.format instanceof Qk.l)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(kk.target instanceof Tk.k || kk.target instanceof Tk.h)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (kk.target instanceof Tk.k && this._rememberTarget(kk.target), void 0 !== kk.initTarget && !(kk.initTarget instanceof Tk.k) && "function" !== typeof kk.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== kk.onFinalize && "function" !== typeof kk.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = kk.format, this.iA = kk.target, this._onFinalize = kk.onFinalize ?? null, this._initTarget = kk.initTarget ?? null, this._initTarget instanceof Tk.k && this._rememberTarget(this._initTarget), this._muxer = kk.format._createMuxer(this)
      }
      _getTargetValidated(kk) {
        (0, rk.O)(this.iA instanceof Tk.h);
        const Rk = this.iA.getTarget(kk),
          jk = kk => {
            if (!(kk instanceof Tk.k)) throw new TypeError("getTarget must return a Target.");
            return kk
          };
        return (0, rk.cc)(Rk) ? Rk.then(jk) : jk(Rk)
      }
      async _getTarget(kk) {
        (0, rk.O)(this.iA instanceof Tk.h);
        const Rk = await this._getTargetValidated(kk);
        return this._emit("target", {
          target: Rk,
          request: kk,
          isRoot: kk.isRoot
        }), "canceled" === this.state ? await Rk._close() : this._rememberTarget(Rk), Rk
      }
      _rememberTarget(kk) {
        this._unfinalizedTargets.add(kk), kk.on("finalized", (() => this._unfinalizedTargets.delete(kk)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, rk.O)(null !== this._initTarget), this._initTarget instanceof Tk.k) return this._initTarget;
        const kk = await this._initTarget();
        return "canceled" === this.state ? await kk._close() : this._rememberTarget(kk), kk
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.iA instanceof Tk.k) return this._emit("target", {
          target: this.iA,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.iA, this.iA;
        const kk = {
            path: this.iA.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          Rk = this._getTargetValidated(kk),
          jk = Rk => ("canceled" === this.state ? Rk._close() : this._rememberTarget(Rk), this._emit("target", {
            target: Rk,
            request: kk,
            isRoot: !0
          }), this._rootTarget = Rk, Rk);
        return (0, rk.cc)(Rk) ? this._rootTargetPromise = Rk.then(jk) : jk(Rk)
      }
      _getRootWriter(kk) {
        return this._rootWriterPromise ??= (async () => {
          const Rk = await this._getRootTarget(),
            jk = new ck.e(Rk, "boolean" === typeof kk ? kk : kk(Rk));
          return jk.start(), jk
        })()
      }
      addVideoTrack(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(kk instanceof wk.k)) throw new TypeError("source must be a VideoSource.");
        if (Bk(Rk), void 0 !== Rk.rotation && ![0, 90, 180, 270].includes(Rk.rotation)) throw new TypeError(`Invalid video rotation: ${Rk.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== Rk.flip && "boolean" !== typeof Rk.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== Rk.transformationMatrix && (!Array.isArray(Rk.transformationMatrix) || 9 !== Rk.transformationMatrix.length || !Rk.transformationMatrix.every((kk => Number.isFinite(kk))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== Rk.frameRate && (!Number.isFinite(Rk.frameRate) || Rk.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${Rk.frameRate}. Must be a positive number.`);
        if (void 0 !== Rk.hasOnlyKeyPackets && "boolean" !== typeof Rk.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== Rk.canBeTransparent && "boolean" !== typeof Rk.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== Rk.decoderConfig && (0, Ak.Y)({
            decoderConfig: Rk.decoderConfig
          }, kk._codec), void 0 !== Rk.primingPacket) {
          if (!(Rk.primingPacket instanceof Uk.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === Rk.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const jk = {
          ...Rk
        };
        return jk.group ??= this.defaultTrackGroup, this._addTrack(new Gk(this.tracks.length + 1, this, kk, jk))
      }
      addAudioTrack(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(kk instanceof wk.d)) throw new TypeError("source must be an AudioSource.");
        if (Bk(Rk), void 0 !== Rk.decoderConfig && (0, Ak.T)({
            decoderConfig: Rk.decoderConfig
          }, kk._codec), void 0 !== Rk.primingPacket) {
          if (!(Rk.primingPacket instanceof Uk.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === Rk.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const jk = {
          ...Rk
        };
        return jk.group ??= this.defaultTrackGroup, this._addTrack(new Lk(this.tracks.length + 1, this, kk, jk))
      }
      addSubtitleTrack(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(kk instanceof wk.j)) throw new TypeError("source must be a SubtitleSource.");
        Bk(Rk);
        const jk = {
          ...Rk
        };
        return jk.group ??= this.defaultTrackGroup, this._addTrack(new Dk(this.tracks.length + 1, this, kk, jk))
      }
      setMetadataTags(kk) {
        if ((0, Yk.k)(kk), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = kk
      }
      _addTrack(kk) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (kk.source._connectedTrack) throw new Error("Source is already used for a track.");
        const Rk = this.format.getSupportedTrackCounts(),
          jk = this.tracks.reduce(((Rk, jk) => Rk + (jk.type === kk.type ? 1 : 0)), 0),
          rk = Rk[kk.type].max;
        if (jk === rk) throw new Error(0 === rk ? `${this.format._name} does not support ${kk.type} tracks.` : `${this.format._name} does not support more than ${rk} ${kk.type} track` + (1 === rk ? "" : "s") + ".");
        const Yk = Rk.total.max;
        if (this.tracks.length === Yk) throw new Error(`${this.format._name} does not support more than ${Yk} tracks` + (1 === Yk ? "" : "s") + " in total.");
        if (kk.isVideoTrack()) {
          const Rk = this.format.getSupportedVideoCodecs();
          if (0 === Rk.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(kk.source._codec));
          if (!Rk.includes(kk.source._codec)) throw new Error(`Codec '${kk.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${Rk.map((kk=>`'${kk}'`)).join(", ")}.` + this.format._codecUnsupportedHint(kk.source._codec))
        } else if (kk.isAudioTrack()) {
          const Rk = this.format.getSupportedAudioCodecs();
          if (0 === Rk.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(kk.source._codec));
          if (!Rk.includes(kk.source._codec)) throw new Error(`Codec '${kk.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${Rk.map((kk=>`'${kk}'`)).join(", ")}.` + this.format._codecUnsupportedHint(kk.source._codec))
        } else if (kk.isSubtitleTrack()) {
          const Rk = this.format.getSupportedSubtitleCodecs();
          if (0 === Rk.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(kk.source._codec));
          if (!Rk.includes(kk.source._codec)) throw new Error(`Codec '${kk.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${Rk.map((kk=>`'${kk}'`)).join(", ")}.` + this.format._codecUnsupportedHint(kk.source._codec))
        }
        return this.tracks.push(kk), kk.source._connectedTrack = kk, kk
      }
      hasEnoughTracks() {
        const kk = this.format.getSupportedTrackCounts();
        for (const jk of Ck) {
          if (this.tracks.reduce(((kk, Rk) => kk + (Rk.type === jk ? 1 : 0)), 0) < kk[jk].min) return !1
        }
        const Rk = kk.total.min;
        return !(this.tracks.length < Rk)
      }
      async start() {
        const kk = this.format.getSupportedTrackCounts();
        for (const jk of Ck) {
          const Rk = this.tracks.reduce(((kk, Rk) => kk + (Rk.type === jk ? 1 : 0)), 0),
            rk = kk[jk].min;
          if (Rk < rk) throw new Error(rk === kk[jk].max ? `${this.format._name} requires exactly ${rk} ${jk} track${1===rk?"":"s"}.` : `${this.format._name} requires at least ${rk} ${jk} track${1===rk?"":"s"}.`)
        }
        const Rk = kk.total.min;
        if (this.tracks.length < Rk) throw new Error(Rk === kk.total.max ? `${this.format._name} requires exactly ${Rk} track` + (1 === Rk ? "" : "s") + "." : `${this.format._name} requires at least ${Rk} track` + (1 === Rk ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (yk.b._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const kk = this._mutex.acquire();
          try {
            await this._muxer.start();
            const kk = this.tracks.map((kk => kk.source._start()));
            await Promise.all(kk)
          } finally {
            (await kk)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const kk = await this._mutex.acquire();
          try {
            const kk = this.tracks.map((kk => kk.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(kk), await Promise.all([...this._unfinalizedTargets].map((kk => kk._close()))), this._unfinalizedTargets.clear()
          } finally {
            kk()
          }
        })() : void("finalized" === this.state && yk.b._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (yk.b._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const kk = await this._mutex.acquire();
          try {
            const kk = this.tracks.map((kk => kk.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(kk), await this._muxer.finalize(), this._rootWriterPromise) {
              const kk = await this._rootWriterPromise;
              kk.finalized || (await kk.flush(), await kk.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (Rk) {
            throw this.state = "canceled", Rk
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((kk => kk._close().catch((() => {}))))), this._unfinalizedTargets.clear(), kk()
          }
        })()
      }
    }
  },
  42864: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Qk,
      f: () => Yk
    });
    var rk = jk(42794);
    const Yk = new Uint8Array(0);
    class Qk {
      constructor(kk, Rk, jk, rk) {
        let Qk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          wk = arguments.length > 5 ? arguments[5] : void 0,
          Tk = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = kk, this.type = Rk, this.timestamp = jk, this.duration = rk, this.sequenceNumber = Qk, kk === Yk && void 0 === wk) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === wk && (wk = kk.byteLength), !(kk instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== Rk && "delta" !== Rk) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(jk)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(rk) || rk < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(Qk)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(wk) || wk < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== Tk && ("object" !== typeof Tk || !Tk)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== Tk?.alpha && !(Tk.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== Tk?.alphaByteLength && (!Number.isInteger(Tk.alphaByteLength) || Tk.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = wk, this.sideData = Tk ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === Yk
      }
      get microsecondTimestamp() {
        return Math.trunc(rk.x * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(rk.x * this.duration)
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
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: kk,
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
      static fromEncodedChunk(kk, Rk) {
        if (!(kk instanceof EncodedVideoChunk || kk instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const jk = new Uint8Array(kk.byteLength);
        return kk.copyTo(jk), new Qk(jk, kk.type, kk.timestamp / 1e6, (kk.duration ?? 0) / 1e6, void 0, void 0, Rk)
      }
      clone(kk) {
        if (void 0 !== kk && ("object" !== typeof kk || null === kk)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== kk?.data && !(kk.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== kk?.type && "key" !== kk.type && "delta" !== kk.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== kk?.timestamp && !Number.isFinite(kk.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== kk?.duration && !Number.isFinite(kk.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== kk?.sequenceNumber && !Number.isFinite(kk.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== kk?.sideData && ("object" !== typeof kk.sideData || null === kk.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new Qk(kk?.data ?? this.data, kk?.type ?? this.type, kk?.timestamp ?? this.timestamp, kk?.duration ?? this.duration, kk?.sequenceNumber ?? this.sequenceNumber, this.byteLength, kk?.sideData ?? this.sideData)
      }
    }
  },
  42880: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Zk,
      c: () => Ek,
      d: () => ik,
      h: () => vk,
      l: () => lk
    });
    var rk = jk(42794),
      Yk = jk(42833),
      Qk = function(kk, Rk, jk) {
        if (null !== Rk && void 0 !== Rk) {
          if ("object" !== typeof Rk && "function" !== typeof Rk) throw new TypeError("Object expected.");
          var rk, Yk;
          if (jk) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            rk = Rk[Symbol.asyncDispose]
          }
          if (void 0 === rk) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            rk = Rk[Symbol.dispose], jk && (Yk = rk)
          }
          if ("function" !== typeof rk) throw new TypeError("Object not disposable.");
          Yk && (rk = function() {
            try {
              Yk.call(this)
            } catch (kk) {
              return Promise.reject(kk)
            }
          }), kk.stack.push({
            value: Rk,
            dispose: rk,
            async: jk
          })
        } else jk && kk.stack.push({
          async: !0
        });
        return Rk
      },
      wk = function(kk) {
        return function(Rk) {
          function jk(jk) {
            Rk.error = Rk.hasError ? new kk(jk, Rk.error, "An error was suppressed during disposal.") : jk, Rk.hasError = !0
          }
          var rk, Yk = 0;
          return function kk() {
            for (; rk = Rk.stack.pop();) try {
              if (!rk.async && 1 === Yk) return Yk = 0, Rk.stack.push(rk), Promise.resolve().then(kk);
              if (rk.dispose) {
                var Qk = rk.dispose.call(rk.value);
                if (rk.async) return Yk |= 2, Promise.resolve(Qk).then(kk, (function(Rk) {
                  return jk(Rk), kk()
                }))
              } else Yk |= 1
            } catch (wk) {
              jk(wk)
            }
            if (1 === Yk) return Rk.hasError ? Promise.reject(Rk.error) : Promise.resolve();
            if (Rk.hasError) throw Rk.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(kk, Rk, jk) {
        var rk = new Error(jk);
        return rk.name = "SuppressedError", rk.error = kk, rk.suppressed = Rk, rk
      });
    (0, rk.Ac)();
    let Tk = -1 / 0,
      ck = -1 / 0,
      yk = null;
    "undefined" !== typeof FinalizationRegistry && (yk = new FinalizationRegistry((kk => {
      const Rk = performance.now();
      "video" === kk.type ? (Rk - Tk >= 1e3 && (Yk.b._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), Tk = Rk), "undefined" !== typeof VideoFrame && kk.data instanceof VideoFrame && kk.data.close()) : (Rk - ck >= 1e3 && (Yk.b._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), ck = Rk), "undefined" !== typeof AudioData && kk.data instanceof AudioData && kk.data.close())
    })));
    class Uk {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const Ak = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      Ck = new Set(Ak);
    class Ek {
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
        return Math.trunc(rk.x * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(rk.x * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(kk, Rk) {
        if (this._closed = !1, kk instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && kk instanceof SharedArrayBuffer || ArrayBuffer.isView(kk)) {
          if (!Rk || "object" !== typeof Rk) throw new TypeError("init must be an object.");
          if (void 0 === Rk.format || !Ck.has(Rk.format)) throw new TypeError("init.format must be one of: " + Ak.join(", "));
          if (!Number.isInteger(Rk.codedWidth) || Rk.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(Rk.codedHeight) || Rk.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== Rk.rotation && ![0, 90, 180, 270].includes(Rk.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Rk.flip && "boolean" !== typeof Rk.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Rk.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Rk.duration && (!Number.isFinite(Rk.duration) || Rk.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== Rk.layout) {
            if (!Array.isArray(Rk.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const kk of Rk.layout) {
              if (!kk || "object" !== typeof kk || Array.isArray(kk)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(kk.offset) || kk.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(kk.stride) || kk.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== Rk.visibleRect && (0, rk.wd)(Rk.visibleRect, "init.visibleRect"), void 0 !== Rk.displayWidth && (!Number.isInteger(Rk.displayWidth) || Rk.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== Rk.displayHeight && (!Number.isInteger(Rk.displayHeight) || Rk.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== Rk.displayWidth !== (void 0 !== Rk.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = Rk.format, this.rotation = Rk.rotation ?? 0, this.flip = Rk.flip ?? !1, this.timestamp = Rk.timestamp, this.duration = Rk.duration ?? 0;
          const jk = Rk.layout ?? qk(Rk.format, Rk.codedWidth, Rk.codedHeight);
          let Yk = Rk.colorSpace ?? null;
          null === Yk && (Yk = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: Rk.visibleRect?.left ?? 0,
            top: Rk.visibleRect?.top ?? 0,
            width: Rk.visibleRect?.width ?? Rk.codedWidth,
            height: Rk.visibleRect?.height ?? Rk.codedHeight
          }, void 0 !== Rk.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? Rk.displayWidth : Rk.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? Rk.displayHeight : Rk.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = Rk._doNotCopy ? (0, rk.qd)(kk) : (0, rk.qd)(kk).slice(), this._layout = jk, this.colorSpace = new Bk(Yk)
        } else if ("undefined" !== typeof VideoFrame && kk instanceof VideoFrame) {
          if (void 0 !== Rk?.rotation && ![0, 90, 180, 270].includes(Rk.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Rk?.flip && "boolean" !== typeof Rk.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== Rk?.timestamp && !Number.isFinite(Rk?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== Rk?.duration && (!Number.isFinite(Rk.duration) || Rk.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== Rk?.visibleRect && (0, rk.wd)(Rk.visibleRect, "init.visibleRect"), this._data = kk, this._layout = null, this.format = kk.format, this.visibleRect = {
            left: kk.visibleRect?.x ?? 0,
            top: kk.visibleRect?.y ?? 0,
            width: kk.visibleRect?.width ?? kk.codedWidth,
            height: kk.visibleRect?.height ?? kk.codedHeight
          }, this.rotation = Rk?.rotation ?? 0, this.flip = Rk?.flip ?? !1, this.squarePixelWidth = kk.displayWidth, this.squarePixelHeight = kk.displayHeight, this.timestamp = Rk?.timestamp ?? kk.timestamp / 1e6, this.duration = Rk?.duration ?? (kk.duration ?? 0) / 1e6, this.colorSpace = new Bk(kk.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && kk instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && kk instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && kk instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && kk instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && kk instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && kk instanceof OffscreenCanvas) {
          if (!Rk || "object" !== typeof Rk) throw new TypeError("init must be an object.");
          if (void 0 !== Rk.rotation && ![0, 90, 180, 270].includes(Rk.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Rk.flip && "boolean" !== typeof Rk.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Rk.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Rk.duration && (!Number.isFinite(Rk.duration) || Rk.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== Rk.visibleRect && (0, rk.wd)(Rk.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new Ek(new VideoFrame(kk, {
            timestamp: Math.trunc(Rk.timestamp * rk.x),
            duration: Math.trunc((Rk.duration ?? 0) * rk.x) || void 0,
            visibleRect: Rk.visibleRect && {
              x: Rk.visibleRect.left,
              y: Rk.visibleRect.top,
              width: Rk.visibleRect.width,
              height: Rk.visibleRect.height
            }
          }), Rk);
          let jk = 0,
            Yk = 0;
          if ("naturalWidth" in kk ? (jk = kk.naturalWidth, Yk = kk.naturalHeight) : "videoWidth" in kk ? (jk = kk.videoWidth, Yk = kk.videoHeight) : "width" in kk && (jk = Number(kk.width), Yk = Number(kk.height)), !jk || !Yk) throw new TypeError("Could not determine dimensions.");
          const Qk = Rk.visibleRect ?? {
              left: 0,
              top: 0,
              width: jk,
              height: Yk
            },
            wk = new OffscreenCanvas(Qk.width, Qk.height),
            Tk = wk.getContext("2d", {
              alpha: (0, rk.Nb)(),
              willReadFrequently: !0
            });
          if (!Tk) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          Tk.drawImage(kk, -Qk.left, -Qk.top), this._data = wk, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: Qk.width,
            height: Qk.height
          }, this.squarePixelWidth = Qk.width, this.squarePixelHeight = Qk.height, this.rotation = Rk.rotation ?? 0, this.flip = Rk.flip ?? !1, this.timestamp = Rk.timestamp, this.duration = Rk.duration ?? 0, this.colorSpace = new Bk({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(kk instanceof Uk)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!Rk || "object" !== typeof Rk) throw new TypeError("init must be an object.");
          if (void 0 !== Rk.rotation && ![0, 90, 180, 270].includes(Rk.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Rk.flip && "boolean" !== typeof Rk.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Rk.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Rk.duration && (!Number.isFinite(Rk.duration) || Rk.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = kk, kk._referenceCount++, this.format = kk.getFormat(), null !== this.format && !Ak.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: kk.getCodedWidth(),
              height: kk.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = kk.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = kk.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = Rk.rotation ?? 0, this.flip = Rk.flip ?? !1, this.timestamp = Rk.timestamp, this.duration = Rk.duration ?? 0, this.colorSpace = kk.getColorSpace()
        }
        this.encodeOptions = Rk?.encodeOptions ?? {}, this.pixelAspectRatio = (0, rk.dd)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), yk?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, rk.O)(null !== this._data), this._data instanceof Uk ? new Ek(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : Ik(this._data) ? new Ek(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, rk.O)(this._layout), new Ek(this._data, {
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
        })) : new Ek(this._data, {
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
        this._closed || (yk?.unregister(this), this._data instanceof Uk ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : Ik(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (Sk(kk), this._closed) throw new Error("VideoSample is closed.");
        if (null == (kk.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (Ik(this._data)) return this._data.allocationSize(kk);
        return Kk(this, kk).allocationSize
      }
      async copyTo(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, rk.Fb)(kk)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (Sk(Rk), this._closed) throw new Error("VideoSample is closed.");
        if (null == (Rk.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, rk.O)(null !== this._data), Ik(this._data)) return this._data.copyTo(kk, Rk);
        if (Rk.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(Rk.format)) {
          if (!(this._data instanceof Uk)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const jk = this.toVideoFrame(),
              rk = await jk.copyTo(kk, Rk);
            return jk.close(), rk
          } {
            const jk = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const rk = Qk(jk, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, Rk.colorSpace ?? "srgb"), !1);
              if (!(rk instanceof Ek)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(rk.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${rk.format}' instead.`);
              return await rk.copyTo(kk, Rk)
            } catch (Ck) {
              jk.error = Ck, jk.hasError = !0
            } finally {
              wk(jk)
            }
          }
        }
        const jk = Kk(this, Rk);
        (0, rk.O)(this.format);
        const Yk = (0, rk.qd)(kk);
        if (Yk.byteLength < jk.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${jk.allocationSize}, Available: ${Yk.byteLength}`);
        const Tk = nk(this.format);
        let ck;
        if (this._data instanceof Uk) {
          let kk = this._data.getDataPlanes();
          if ((0, rk.cc)(kk) && (kk = await kk), !Array.isArray(kk) || kk.some((kk => !(kk.data instanceof Uint8Array) || !Number.isInteger(kk.stride) || kk.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          ck = kk
        } else if (this._data instanceof Uint8Array)(0, rk.O)(this._layout), (0, rk.O)(this._layout.length === Tk.length), ck = this._layout.map(((kk, Rk) => {
          const jk = Math.ceil(this.codedHeight / Tk[Rk].heightDivisor);
          return {
            data: this._data.subarray(kk.offset, kk.offset + kk.stride * jk),
            stride: kk.stride
          }
        }));
        else {
          const kk = this._data.getContext("2d");
          (0, rk.O)(kk);
          const Rk = kk.getImageData(0, 0, this.codedWidth, this.codedHeight);
          ck = [{
            data: (0, rk.qd)(Rk.data),
            stride: 4 * this.codedWidth
          }]
        }
        const yk = [],
          Ak = Tk.length;
        for (let rk = 0; rk < Ak; rk++) {
          const kk = jk.computedLayouts[rk],
            Rk = ck[rk].stride,
            Qk = ck[rk].data;
          let wk = kk.sourceTop * Rk;
          wk += kk.sourceLeftBytes;
          let Tk = kk.destinationOffset;
          const Uk = kk.sourceWidthBytes,
            Ak = {
              offset: Tk,
              stride: kk.destinationStride
            };
          for (let jk = 0; jk < kk.sourceHeight; jk++) {
            if (wk + Uk > Qk.byteLength) throw new Error("Source buffer OOB read.");
            if (Tk + Uk > Yk.byteLength) throw new Error("Destination buffer OOB write.");
            const jk = Qk.subarray(wk, wk + Uk);
            Yk.set(jk, Tk), wk += Rk, Tk += kk.destinationStride
          }
          yk.push(Ak)
        }
        if (void 0 !== Rk.format) {
          const kk = this.format.startsWith("RGB") !== Rk.format.startsWith("RGB"),
            rk = this.format.includes("X") && Rk.format.includes("A");
          if (kk || rk)
            for (let Rk = 0; Rk < jk.allocationSize; Rk += 4) {
              if (kk) {
                const kk = Yk[Rk],
                  jk = Yk[Rk + 2];
                Yk[Rk] = jk, Yk[Rk + 2] = kk
              }
              rk && (Yk[Rk + 3] = 255)
            }
        }
        return yk
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, rk.O)(null !== this._data), this._data instanceof Uk) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const kk = this._data.getDataPlanes();
          if ((0, rk.cc)(kk)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const Rk = kk.reduce(((kk, Rk) => kk + Rk.data.byteLength), 0),
            jk = new Uint8Array(Rk);
          let Yk = 0;
          const Qk = [];
          for (const rk of kk) jk.set(rk.data, Yk), Qk.push(Yk), Yk += rk.data.byteLength;
          return new VideoFrame(jk, {
            format: this.format,
            layout: kk.map(((kk, Rk) => ({
              offset: Qk[Rk],
              stride: kk.stride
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
        return Ik(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, rk.O)(this._layout), new VideoFrame(this._data, {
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
      draw(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck) {
        let yk = 0,
          Uk = 0,
          Ak = this.displayWidth,
          Ck = this.displayHeight,
          Ek = 0,
          Gk = 0,
          Lk = this.displayWidth,
          Dk = this.displayHeight;
        if (void 0 !== Qk ? (yk = Rk, Uk = jk, Ak = rk, Ck = Yk, Ek = Qk, Gk = wk, void 0 !== Tk ? (Lk = Tk, Dk = ck) : (Lk = Ak, Dk = Ck)) : (Ek = Rk, Gk = jk, void 0 !== rk && (Lk = rk, Dk = Yk)), !("undefined" !== typeof CanvasRenderingContext2D && kk instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && kk instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(yk)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(Uk)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(Ak) || Ak < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(Ck) || Ck < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(Ek)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(Gk)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(Lk) || Lk < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(Dk) || Dk < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: yk,
          sy: Uk,
          sWidth: Ak,
          sHeight: Ck
        } = this._unmapSourceRegion(yk, Uk, Ak, Ck, this.rotation, this.flip));
        const bk = this.toCanvasImageSource();
        kk.save();
        const Bk = Ek + Lk / 2,
          Ik = Gk + Dk / 2;
        kk.translate(Bk, Ik), this.flip && kk.scale(-1, 1), kk.rotate(this.rotation * Math.PI / 180);
        const dk = this.rotation % 180 === 0 ? 1 : Lk / Dk;
        kk.scale(1 / dk, dk), kk.drawImage(bk, yk, Uk, Ak, Ck, -Lk / 2, -Dk / 2, Lk, Dk), kk.restore()
      }
      drawWithFit(kk, Rk) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && kk instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && kk instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Rk || "object" !== typeof Rk) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(Rk.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== Rk.rotation && ![0, 90, 180, 270].includes(Rk.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== Rk.flip && "boolean" !== typeof Rk.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== Rk.crop && lk(Rk.crop, "options.");
        const jk = kk.canvas.width,
          rk = kk.canvas.height,
          Yk = Rk.rotation ?? this.rotation,
          Qk = Rk.flip ?? this.flip,
          [wk, Tk] = Yk % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let ck, yk, Uk, Ak, Ck = Rk.crop;
        Ck && (Ck = dk(Ck, wk, Tk));
        const {
          sx: Ek,
          sy: Gk,
          sWidth: Lk,
          sHeight: Dk
        } = this._unmapSourceRegion(Rk.crop?.left ?? 0, Rk.crop?.top ?? 0, Rk.crop?.width ?? wk, Rk.crop?.height ?? Tk, Yk, Qk);
        if ("fill" === Rk.fit) ck = 0, yk = 0, Uk = jk, Ak = rk;
        else {
          const [kk, Yk] = Rk.crop ? [Rk.crop.width, Rk.crop.height] : [wk, Tk], Qk = "contain" === Rk.fit ? Math.min(jk / kk, rk / Yk) : Math.max(jk / kk, rk / Yk);
          Uk = kk * Qk, Ak = Yk * Qk, ck = (jk - Uk) / 2, yk = (rk - Ak) / 2
        }
        kk.save();
        const bk = Yk % 180 === 0 ? 1 : Uk / Ak;
        kk.translate(jk / 2, rk / 2), Qk && kk.scale(-1, 1), kk.rotate(Yk * Math.PI / 180), kk.scale(1 / bk, bk), kk.translate(-jk / 2, -rk / 2), kk.drawImage(this.toCanvasImageSource(), Ek, Gk, Lk, Dk, ck, yk, Uk, Ak), kk.restore()
      }
      _unmapSourceRegion(kk, Rk, jk, rk, Yk, Qk) {
        if (Qk) {
          kk = (Yk % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - kk - jk
        }
        return 90 === Yk ? [kk, Rk, jk, rk] = [Rk, this.squarePixelHeight - kk - jk, rk, jk] : 180 === Yk ? [kk, Rk] = [this.squarePixelWidth - kk - jk, this.squarePixelHeight - Rk - rk] : 270 === Yk && ([kk, Rk, jk, rk] = [this.squarePixelWidth - Rk - rk, kk, rk, jk]), {
          sx: kk,
          sy: Rk,
          sWidth: jk,
          sHeight: rk
        }
      }
      _drawWithFitAndMipmapping(kk, Rk, jk) {
        const rk = kk.width,
          Yk = kk.height,
          [Qk, wk] = jk.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          Tk = jk.crop ? jk.crop.width : Qk,
          ck = jk.crop ? jk.crop.height : wk;
        let yk = 0;
        2 * rk < Tk && 2 * Yk < ck && (yk = Math.floor(Math.log2(Math.min(Tk / rk, ck / Yk))));
        const Uk = rk * 2 ** yk,
          Ak = Yk * 2 ** yk,
          {
            canvas: Ck,
            context: Ek,
            isNew: Gk
          } = yk > 0 ? bk(Uk, Ak) : {
            canvas: kk,
            context: Rk,
            isNew: jk.targetIsFresh
          };
        Ek.imageSmoothingQuality = "high", jk.fillBlack ? (Ek.fillStyle = "black", Ek.fillRect(0, 0, Uk, Ak)) : Gk || Ek.clearRect(0, 0, Uk, Ak), this.drawWithFit(Ek, {
          fit: jk.fit,
          rotation: jk.rotation,
          flip: jk.flip,
          crop: jk.crop
        }), Ek.globalCompositeOperation = "copy";
        for (let Lk = yk; Lk > 1; Lk--) {
          const kk = rk * 2 ** Lk,
            Rk = Yk * 2 ** Lk;
          Ek.drawImage(Ck, 0, 0, kk, Rk, 0, 0, kk / 2, Rk / 2)
        }
        Ek.globalCompositeOperation = "source-over", yk > 0 && (Rk.imageSmoothingQuality = "high", Rk.globalCompositeOperation = "copy", Rk.drawImage(Ck, 0, 0, 2 * rk, 2 * Yk, 0, 0, rk, Yk), Rk.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, rk.O)(null !== this._data), this._data instanceof Uk || this._data instanceof Uint8Array) {
          const kk = this.toVideoFrame();
          return queueMicrotask((() => kk.close())), kk
        }
        return this._data
      }
      async transform(kk) {
        if (!kk || "object" !== typeof kk) throw new TypeError("options must be an object.");
        if (void 0 !== kk.width && (!Number.isInteger(kk.width) || kk.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== kk.height && (!Number.isInteger(kk.height) || kk.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== kk.roundDimensionsTo && (!Number.isInteger(kk.roundDimensionsTo) || kk.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== kk.fit && !["fill", "contain", "cover"].includes(kk.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== kk.width && void 0 !== kk.height && void 0 === kk.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== kk.rotate && ![0, 90, 180, 270].includes(kk.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== kk.flip && "boolean" !== typeof kk.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== kk.crop && lk(kk.crop, "options."), void 0 !== kk.alpha && !["keep", "discard"].includes(kk.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: Rk,
          flip: jk
        } = (0, rk.hb)(this.rotation, this.flip, kk.rotate ?? 0, kk.flip ?? !1), [Yk, Qk] = Rk % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let wk = kk.crop;
        wk && (wk = dk(wk, Yk, Qk));
        const Tk = wk ? wk.width : Yk,
          ck = wk ? wk.height : Qk,
          yk = Tk / ck;
        let Uk, Ak;
        void 0 !== kk.width && void 0 === kk.height ? (Uk = kk.width, Ak = Uk / yk) : void 0 === kk.width && void 0 !== kk.height ? (Ak = kk.height, Uk = Ak * yk) : void 0 !== kk.width && void 0 !== kk.height ? (Uk = kk.width, Ak = kk.height) : (Uk = Tk, Ak = ck), Uk = (0, rk.Sc)(Uk, kk.roundDimensionsTo ?? 1), Ak = (0, rk.Sc)(Ak, kk.roundDimensionsTo ?? 1);
        const Ck = {
          width: Uk,
          height: Ak,
          fit: kk.fit ?? "fill",
          rotation: Rk,
          flip: jk,
          crop: wk ?? {
            left: 0,
            top: 0,
            width: Yk,
            height: Qk
          },
          alpha: kk.alpha ?? "keep"
        };
        for (const Ek of Gk) {
          let kk = Ek(this, Ck);
          if ((0, rk.cc)(kk) && (kk = await kk), null !== kk) return kk
        }
        const {
          canvas: Lk,
          context: Dk,
          isNew: Bk
        } = bk(Ck.width, Ck.height);
        return this._drawWithFitAndMipmapping(Lk, Dk, {
          fit: Ck.fit,
          rotation: Ck.rotation,
          flip: Ck.flip,
          crop: Ck.crop,
          targetIsFresh: Bk,
          fillBlack: "discard" === Ck.alpha
        }), new Ek(Lk, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(kk) {
        if (![0, 90, 180, 270].includes(kk)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = kk
      }
      setFlip(kk) {
        if ("boolean" !== typeof kk) throw new TypeError("newFlip must be a boolean.");
        this.flip = kk
      }
      setTimestamp(kk) {
        if (!Number.isFinite(kk)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = kk
      }
      setDuration(kk) {
        if (!Number.isFinite(kk) || kk < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = kk
      }
      setEncodeOptions(kk) {
        if (!kk || "object" !== typeof kk) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = kk
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const Gk = [],
      Lk = [];
    let Dk = 0;
    const bk = (kk, Rk) => {
      for (const rk of Lk)
        if (rk.canvas.width === kk && rk.canvas.height === Rk) return rk.age = Dk++, {
          canvas: rk.canvas,
          context: rk.context,
          isNew: !1
        };
      let jk;
      if ("undefined" !== typeof OffscreenCanvas) jk = new OffscreenCanvas(kk, Rk);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        jk = document.createElement("canvas"), jk.width = kk, jk.height = Rk
      }
      const Yk = jk.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!Yk) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return Lk.length >= 3 && Lk.splice((0, rk.J)(Lk, (kk => kk.age)), 1), Lk.push({
        canvas: jk,
        context: Yk,
        age: Dk++
      }), {
        canvas: jk,
        context: Yk,
        isNew: !0
      }
    };
    class Bk {
      constructor(kk) {
        if (void 0 !== kk) {
          if (!kk || "object" !== typeof kk) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const Rk = Object.keys(rk.h);
          if (null != kk.primaries && !Rk.includes(kk.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${Rk.join(", ")}.`);
          const jk = Object.keys(rk.y);
          if (null != kk.transfer && !jk.includes(kk.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${jk.join(", ")}.`);
          const Yk = Object.keys(rk.r);
          if (null != kk.matrix && !Yk.includes(kk.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${Yk.join(", ")}.`);
          if (null != kk.fullRange && "boolean" !== typeof kk.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = kk?.primaries ?? null, this.transfer = kk?.transfer ?? null, this.matrix = kk?.matrix ?? null, this.fullRange = kk?.fullRange ?? null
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
    const Ik = kk => "undefined" !== typeof VideoFrame && kk instanceof VideoFrame,
      dk = (kk, Rk, jk) => {
        const Yk = Math.min(kk.left, Rk),
          Qk = Math.min(kk.top, jk),
          wk = Math.min(kk.width, Rk - Yk),
          Tk = Math.min(kk.height, jk - Qk);
        return (0, rk.O)(wk >= 0), (0, rk.O)(Tk >= 0), {
          left: Yk,
          top: Qk,
          width: wk,
          height: Tk
        }
      },
      lk = (kk, Rk) => {
        if (!kk || "object" !== typeof kk) throw new TypeError(Rk + "crop, when provided, must be an object.");
        if (!Number.isInteger(kk.left) || kk.left < 0) throw new TypeError(Rk + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(kk.top) || kk.top < 0) throw new TypeError(Rk + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(kk.width) || kk.width < 0) throw new TypeError(Rk + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(kk.height) || kk.height < 0) throw new TypeError(Rk + "crop.height must be a non-negative integer.")
      },
      Sk = kk => {
        if (!kk || "object" !== typeof kk) throw new TypeError("options must be an object.");
        if (void 0 !== kk.colorSpace && !["display-p3", "srgb"].includes(kk.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== kk.format && "string" !== typeof kk.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== kk.layout) {
          if (!Array.isArray(kk.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const Rk of kk.layout) {
            if (!Rk || "object" !== typeof Rk) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(Rk.offset) || Rk.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(Rk.stride) || Rk.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== kk.rect) {
          if (!kk.rect || "object" !== typeof kk.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== kk.rect.x && (!Number.isInteger(kk.rect.x) || kk.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== kk.rect.y && (!Number.isInteger(kk.rect.y) || kk.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== kk.rect.width && (!Number.isInteger(kk.rect.width) || kk.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== kk.rect.height && (!Number.isInteger(kk.rect.height) || kk.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      qk = (kk, Rk, jk) => {
        const rk = nk(kk),
          Yk = [];
        let Qk = 0;
        for (const wk of rk) {
          const kk = Math.ceil(Rk / wk.widthDivisor),
            rk = Math.ceil(jk / wk.heightDivisor),
            Tk = kk * wk.sampleBytes,
            ck = Tk * rk;
          Yk.push({
            offset: Qk,
            stride: Tk
          }), Qk += ck
        }
        return Yk
      },
      nk = kk => {
        const Rk = (kk, Rk, jk, rk, Yk) => {
          const Qk = [{
            sampleBytes: kk,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: Rk,
            widthDivisor: jk,
            heightDivisor: rk
          }, {
            sampleBytes: Rk,
            widthDivisor: jk,
            heightDivisor: rk
          }];
          return Yk && Qk.push({
            sampleBytes: kk,
            widthDivisor: 1,
            heightDivisor: 1
          }), Qk
        };
        switch (kk) {
          case "I420":
            return Rk(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return Rk(2, 2, 2, 2, !1);
          case "I420A":
            return Rk(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return Rk(2, 2, 2, 2, !0);
          case "I422":
            return Rk(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return Rk(2, 2, 2, 1, !1);
          case "I422A":
            return Rk(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return Rk(2, 2, 2, 1, !0);
          case "I444":
            return Rk(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return Rk(2, 2, 1, 1, !1);
          case "I444A":
            return Rk(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return Rk(2, 2, 1, 1, !0);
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
            (0, rk.N)(kk), (0, rk.O)(!1)
        }
      },
      Kk = (kk, Rk) => {
        const jk = {
            left: 0,
            top: 0,
            width: kk.codedWidth,
            height: kk.codedHeight
          },
          rk = Rk.rect,
          Yk = ak(jk, rk, kk.codedWidth, kk.codedHeight, kk.format),
          Qk = Rk.layout;
        let wk;
        if (Rk.format && Rk.format !== kk.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(Rk.format)) throw new Error("NotSupportedError: Invalid destination format.");
          wk = Rk.format
        } else wk = kk.format;
        return zk(Yk, wk, Qk)
      },
      ak = (kk, Rk, jk, rk, Yk) => {
        const Qk = {
          ...kk
        };
        if (void 0 !== Rk) {
          if (0 === Rk.width || 0 === Rk.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((Rk.x || 0) + (Rk.width || 0) > jk) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((Rk.y || 0) + (Rk.height || 0) > rk) throw new TypeError("visibleRect exceeds codedHeight.");
          Qk.x = Rk.x || 0, Qk.y = Rk.y || 0, Qk.width = Rk.width || 0, Qk.height = Rk.height || 0
        }
        if (!pk(Yk, Qk)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return Qk
      },
      pk = (kk, Rk) => {
        if (null === kk) return !0;
        const jk = nk(kk);
        for (let rk = 0; rk < jk.length; rk++) {
          const kk = jk[rk],
            Yk = kk.widthDivisor,
            Qk = kk.heightDivisor;
          if ((Rk.x || 0) % Yk !== 0) return !1;
          if ((Rk.y || 0) % Qk !== 0) return !1
        }
        return !0
      },
      zk = (kk, Rk, jk) => {
        const rk = nk(Rk),
          Yk = rk.length;
        if (void 0 !== jk && jk.length !== Yk) throw new TypeError(`Layout must have ${Yk} planes.`);
        let Qk = 0;
        const wk = [],
          Tk = [];
        for (let ck = 0; ck < Yk; ck++) {
          const Rk = rk[ck],
            Yk = Rk.sampleBytes,
            yk = Rk.widthDivisor,
            Uk = Rk.heightDivisor,
            Ak = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (Ak.sourceTop = Math.ceil(Math.trunc(kk.y || 0) / Uk), Ak.sourceHeight = Math.ceil(Math.trunc(kk.height || 0) / Uk), Ak.sourceLeftBytes = Math.floor(Math.trunc(kk.x || 0) / yk) * Yk, Ak.sourceWidthBytes = Math.floor(Math.trunc(kk.width || 0) / yk) * Yk, void 0 !== jk) {
            const kk = jk[ck];
            if (kk.stride < Ak.sourceWidthBytes) throw new TypeError(`Stride for plane ${ck} is too small.`);
            Ak.destinationOffset = kk.offset, Ak.destinationStride = kk.stride
          } else Ak.destinationOffset = Qk, Ak.destinationStride = Ak.sourceWidthBytes;
          const Ck = Ak.destinationStride * Ak.sourceHeight + Ak.destinationOffset;
          if (Ck > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          Tk.push(Ck), Qk = Math.max(Qk, Ck);
          for (let kk = 0; kk < ck; kk++) {
            const Rk = wk[kk];
            if (!(Tk[ck] <= Rk.destinationOffset || Tk[kk] <= Ak.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          wk.push(Ak)
        }
        return {
          allocationSize: Qk,
          computedLayouts: wk
        }
      },
      Fk = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class Hk {
      constructor() {
        this._referenceCount = 0
      }
    }
    class Zk {
      get microsecondTimestamp() {
        return Math.trunc(rk.x * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(rk.x * this.duration)
      }
      constructor(kk) {
        if (this._closed = !1, Nk(kk)) {
          if (null === kk.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = kk, this.format = kk.format, this.sampleRate = kk.sampleRate, this.numberOfFrames = kk.numberOfFrames, this.numberOfChannels = kk.numberOfChannels, this.timestamp = kk.timestamp / 1e6, this.duration = kk.numberOfFrames / kk.sampleRate
        } else if (kk instanceof Hk) {
          if (this._data = kk, kk._referenceCount++, this.format = kk.getFormat(), !Fk.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = kk.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = kk.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = kk.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = kk.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!kk || "object" !== typeof kk) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!Fk.has(kk.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(kk.sampleRate) || kk.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(kk.numberOfChannels) || 0 === kk.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(kk?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const Rk = kk.data.byteLength / (tk(kk.format) * kk.numberOfChannels);
          if (!Number.isInteger(Rk)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let jk;
          if (this.format = kk.format, this.sampleRate = kk.sampleRate, this.numberOfFrames = Rk, this.numberOfChannels = kk.numberOfChannels, this.timestamp = kk.timestamp, this.duration = Rk / kk.sampleRate, kk.data instanceof ArrayBuffer) jk = new Uint8Array(kk.data);
          else {
            if (!ArrayBuffer.isView(kk.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            jk = new Uint8Array(kk.data.buffer, kk.data.byteOffset, kk.data.byteLength)
          }
          const rk = this.numberOfFrames * this.numberOfChannels * tk(this.format);
          if (jk.byteLength < rk) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = jk
        }
        yk?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(kk) {
        if (!kk || "object" !== typeof kk) throw new TypeError("options must be an object.");
        if (!Number.isInteger(kk.planeIndex) || kk.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== kk.format && !Fk.has(kk.format)) throw new TypeError("Invalid format.");
        if (void 0 !== kk.frameOffset && (!Number.isInteger(kk.frameOffset) || kk.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== kk.frameCount && (!Number.isInteger(kk.frameCount) || kk.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const Rk = kk.format ?? this.format,
          jk = kk.frameOffset ?? 0;
        if (jk >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const rk = void 0 !== kk.frameCount ? kk.frameCount : this.numberOfFrames - jk;
        if (rk > this.numberOfFrames - jk) throw new RangeError("frameCount out of range");
        const Yk = tk(Rk),
          Qk = Xk(Rk);
        if (Qk && kk.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!Qk && 0 !== kk.planeIndex) throw new RangeError("planeIndex out of range");
        return (Qk ? rk : rk * this.numberOfChannels) * Yk
      }
      copyTo(kk, Rk) {
        if (!(0, rk.Fb)(kk)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!Rk || "object" !== typeof Rk) throw new TypeError("options must be an object.");
        if (!Number.isInteger(Rk.planeIndex) || Rk.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== Rk.format && !Fk.has(Rk.format)) throw new TypeError("Invalid format.");
        if (void 0 !== Rk.frameOffset && (!Number.isInteger(Rk.frameOffset) || Rk.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== Rk.frameCount && (!Number.isInteger(Rk.frameCount) || Rk.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: jk,
          frameCount: Yk,
          frameOffset: Qk
        } = Rk;
        let {
          planeIndex: wk
        } = Rk, Tk = this.format;
        const ck = jk ?? this.format;
        if (!ck) throw new Error("Destination format not determined");
        const yk = this.numberOfFrames,
          Uk = this.numberOfChannels,
          Ak = Qk ?? 0;
        if (Ak >= yk) throw new RangeError("frameOffset out of range");
        const Ck = void 0 !== Yk ? Yk : yk - Ak;
        if (Ck > yk - Ak) throw new RangeError("frameCount out of range");
        const Ek = tk(ck),
          Gk = Xk(ck);
        if (Gk && wk >= Uk) throw new RangeError("planeIndex out of range");
        if (!Gk && 0 !== wk) throw new RangeError("planeIndex out of range");
        const Lk = (Gk ? Ck : Ck * Uk) * Ek;
        if (kk.byteLength < Lk) throw new RangeError("Destination buffer is too small");
        const Dk = (0, rk.nd)(kk),
          bk = Jk(ck);
        if (Nk(this._data)) {
          if ((0, rk.ec)() && Uk > 2 && ck !== Tk) return void fk(this._data, Dk, Tk, ck, Uk, wk, Ak, Ck);
          try {
            return void this._data.copyTo(kk, {
              planeIndex: wk,
              frameOffset: Ak,
              frameCount: Ck,
              format: ck
            })
          } catch (qk) {
            if ("f32-planar" === ck) throw qk;
            Tk = "f32-planar"
          }
        }
        const Bk = xk(Tk),
          Ik = tk(Tk),
          dk = Xk(Tk);
        let lk;
        if (this._data instanceof Hk) {
          const kk = kk => {
            const Rk = this._data.getDataPlane(kk);
            if (!(Rk instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const jk = yk * Ik * (dk ? 1 : Uk);
            if (Rk.byteLength !== jk) throw new TypeError(`Data plane ${kk} has invalid size. Expected exactly ${jk} bytes, got ${Rk.byteLength} bytes.`);
            return Rk
          };
          if (dk)
            if (Gk) lk = kk(wk), wk = 0;
            else {
              lk = new Uint8Array(yk * Ik * Uk);
              for (let Rk = 0; Rk < Uk; Rk++) {
                const jk = kk(Rk);
                lk.set(jk, Rk * yk * Ik)
              }
            }
          else lk = kk(0)
        } else if (this._data instanceof Uint8Array) lk = this._data;
        else if ((0, rk.O)("f32-planar" === Tk), Gk) lk = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: wk
        })), this._data.copyTo(lk, {
          format: "f32-planar",
          planeIndex: wk
        }), wk = 0;
        else {
          lk = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * Uk);
          for (let kk = 0; kk < Uk; kk++) this._data.copyTo(lk.subarray(kk * yk * Ik, (kk + 1) * yk * Ik), {
            format: "f32-planar",
            planeIndex: kk
          })
        }
        const Sk = (0, rk.nd)(lk);
        for (let rk = 0; rk < Ck; rk++)
          if (Gk) {
            let kk;
            kk = dk ? (wk * yk + (rk + Ak)) * Ik : ((rk + Ak) * Uk + wk) * Ik;
            bk(Dk, rk * Ek, Bk(Sk, kk))
          } else
            for (let kk = 0; kk < Uk; kk++) {
              let Rk;
              Rk = dk ? (kk * yk + (rk + Ak)) * Ik : ((rk + Ak) * Uk + kk) * Ik;
              bk(Dk, (rk * Uk + kk) * Ek, Bk(Sk, Rk))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof Hk) {
          const kk = new Zk(this._data);
          return kk.setTimestamp(this.timestamp), kk
        }
        if (Nk(this._data)) {
          const kk = new Zk(this._data.clone());
          return kk.setTimestamp(this.timestamp), kk
        }
        return new Zk({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(kk) || kk < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(Rk) || Rk < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (kk > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (Rk > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (Rk < kk) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const jk = Rk - kk,
          rk = tk(this.format);
        let Yk;
        if (Xk(this.format)) {
          const Rk = jk * rk;
          if (Yk = new Uint8Array(Rk * this.numberOfChannels), jk > 0)
            for (let rk = 0; rk < this.numberOfChannels; rk++) this.copyTo(Yk.subarray(rk * Rk, (rk + 1) * Rk), {
              planeIndex: rk,
              format: this.format,
              frameOffset: kk,
              frameCount: jk
            })
        } else Yk = new Uint8Array(jk * this.numberOfChannels * rk), jk > 0 && this.copyTo(Yk, {
          planeIndex: 0,
          format: this.format,
          frameOffset: kk,
          frameCount: jk
        });
        return new Zk({
          data: Yk,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + kk / this.sampleRate
        })
      }
      close() {
        this._closed || (yk?.unregister(this), this._data instanceof Hk ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : Nk(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof Hk ? this._createAudioDataFromData() : Nk(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (Xk(this.format)) {
          const kk = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            Rk = new ArrayBuffer(kk * this.numberOfChannels);
          for (let jk = 0; jk < this.numberOfChannels; jk++) this.copyTo(new Uint8Array(Rk, jk * kk, kk), {
            planeIndex: jk,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: Rk
          })
        } {
          const kk = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(kk, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: kk
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const kk = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          Rk = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let jk = 0; jk < this.numberOfChannels; jk++) this.copyTo(Rk, {
          planeIndex: jk,
          format: "f32-planar"
        }), kk.copyToChannel(Rk, jk);
        return kk
      }
      setTimestamp(kk) {
        if (!Number.isFinite(kk)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = kk
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(kk, Rk) {
        if (!(kk instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const jk = kk.numberOfChannels,
          rk = kk.sampleRate,
          Yk = kk.length,
          Qk = Math.floor(24e4 / jk);
        let wk = 0,
          Tk = Yk;
        for (; Tk > 0;) {
          const Yk = Math.min(Qk, Tk),
            ck = new Float32Array(jk * Yk);
          for (let Rk = 0; Rk < jk; Rk++) kk.copyFromChannel(ck.subarray(Rk * Yk, (Rk + 1) * Yk), Rk, wk);
          yield new Zk({
            format: "f32-planar",
            sampleRate: rk,
            numberOfFrames: Yk,
            numberOfChannels: jk,
            timestamp: Rk + wk / rk,
            data: ck
          }), wk += Yk, Tk -= Yk
        }
      }
      static fromAudioBuffer(kk, Rk) {
        if (!(kk instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const jk = kk.numberOfChannels,
          rk = kk.sampleRate,
          Yk = kk.length,
          Qk = Math.floor(24e4 / jk);
        let wk = 0,
          Tk = Yk;
        const ck = [];
        for (; Tk > 0;) {
          const Yk = Math.min(Qk, Tk),
            yk = new Float32Array(jk * Yk);
          for (let Rk = 0; Rk < jk; Rk++) kk.copyFromChannel(yk.subarray(Rk * Yk, (Rk + 1) * Yk), Rk, wk);
          const Uk = new Zk({
            format: "f32-planar",
            sampleRate: rk,
            numberOfFrames: Yk,
            numberOfChannels: jk,
            timestamp: Rk + wk / rk,
            data: yk
          });
          ck.push(Uk), wk += Yk, Tk -= Yk
        }
        return ck
      }
    }
    const tk = kk => {
        switch (kk) {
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
      Xk = kk => {
        switch (kk) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      xk = kk => {
        switch (kk) {
          case "u8":
          case "u8-planar":
            return (kk, Rk) => (kk.getUint8(Rk) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (kk, Rk) => kk.getInt16(Rk, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (kk, Rk) => kk.getInt32(Rk, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (kk, Rk) => kk.getFloat32(Rk, !0)
        }
      },
      Jk = kk => {
        switch (kk) {
          case "u8":
          case "u8-planar":
            return (kk, Rk, jk) => kk.setUint8(Rk, (0, rk.$)(Math.round(128 * jk) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (kk, Rk, jk) => kk.setInt16(Rk, (0, rk.$)(Math.round(32768 * jk), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (kk, Rk, jk) => kk.setInt32(Rk, (0, rk.$)(Math.round(2147483648 * jk), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (kk, Rk, jk) => kk.setFloat32(Rk, jk, !0)
        }
      },
      Nk = kk => "undefined" !== typeof AudioData && kk instanceof AudioData,
      vk = kk => {
        switch (kk) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return kk
        }
      },
      fk = (kk, Rk, jk, Yk, Qk, wk, Tk, ck) => {
        const yk = xk(jk),
          Uk = Jk(Yk),
          Ak = tk(jk),
          Ck = tk(Yk),
          Ek = Xk(jk);
        if (Xk(Yk))
          if (Ek) {
            const Yk = new ArrayBuffer(ck * Ak),
              Qk = (0, rk.nd)(Yk);
            kk.copyTo(Yk, {
              planeIndex: wk,
              frameOffset: Tk,
              frameCount: ck,
              format: jk
            });
            for (let kk = 0; kk < ck; kk++) {
              Uk(Rk, kk * Ck, yk(Qk, kk * Ak))
            }
          } else {
            const Yk = new ArrayBuffer(ck * Qk * Ak),
              Ek = (0, rk.nd)(Yk);
            kk.copyTo(Yk, {
              planeIndex: 0,
              frameOffset: Tk,
              frameCount: ck,
              format: jk
            });
            for (let kk = 0; kk < ck; kk++) {
              Uk(Rk, kk * Ck, yk(Ek, (kk * Qk + wk) * Ak))
            }
          }
        else if (Ek) {
          const Yk = new ArrayBuffer(ck * Ak),
            wk = (0, rk.nd)(Yk);
          for (let rk = 0; rk < Qk; rk++) {
            kk.copyTo(Yk, {
              planeIndex: rk,
              frameOffset: Tk,
              frameCount: ck,
              format: jk
            });
            for (let kk = 0; kk < ck; kk++) {
              Uk(Rk, (kk * Qk + rk) * Ck, yk(wk, kk * Ak))
            }
          }
        } else {
          const Yk = new ArrayBuffer(ck * Qk * Ak),
            wk = (0, rk.nd)(Yk);
          kk.copyTo(Yk, {
            planeIndex: 0,
            frameOffset: Tk,
            frameCount: ck,
            format: jk
          });
          for (let kk = 0; kk < ck; kk++)
            for (let jk = 0; jk < Qk; jk++) {
              const rk = kk * Qk + jk;
              Uk(Rk, rk * Ck, yk(wk, rk * Ak))
            }
        }
      },
      ik = (kk, Rk) => {
        const jk = kk.allocationSize({
            format: Rk,
            planeIndex: 0
          }),
          rk = new ArrayBuffer(jk);
        return kk.copyTo(rk, {
          format: Rk,
          planeIndex: 0
        }), new Zk({
          data: rk,
          format: Rk,
          numberOfChannels: kk.numberOfChannels,
          sampleRate: kk.sampleRate,
          timestamp: kk.timestamp,
          duration: kk.duration
        })
      }
  },
  42843: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk,
      g: () => yk,
      k: () => Qk,
      n: () => ck
    });
    const rk = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      Yk = /^WEBVTT(.|\n)*?\n{2}/,
      Qk = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class wk {
      constructor(kk) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = kk
      }
      parse(kk) {
        let Rk;
        if (kk = kk.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), rk.lastIndex = 0, !this.preambleText) {
          if (!Yk.test(kk)) throw new Error("WebVTT preamble incorrect.");
          Rk = rk.exec(kk);
          const jk = kk.slice(0, Rk?.index ?? kk.length).trimEnd();
          if (!jk) throw new Error("No WebVTT preamble provided.");
          this.preambleText = jk, Rk && (kk = kk.slice(Rk.index), rk.lastIndex = 0)
        }
        for (; Rk = rk.exec(kk);) {
          const jk = kk.slice(0, Rk.index),
            Yk = Rk[1],
            Qk = Rk.index + Rk[0].length,
            wk = kk.indexOf("\n", Qk) + 1,
            Tk = kk.slice(Qk, wk).trim();
          let yk = kk.indexOf("\n\n", Qk); - 1 === yk && (yk = kk.length);
          const Uk = ck(Rk[2]),
            Ak = ck(Rk[3]) - Uk,
            Ck = kk.slice(wk, yk).trim();
          kk = kk.slice(yk).trimStart(), rk.lastIndex = 0;
          const Ek = {
              timestamp: Uk / 1e3,
              duration: Ak / 1e3,
              text: Ck,
              identifier: Yk,
              settings: Tk,
              notes: jk
            },
            Gk = {};
          this.preambleEmitted || (Gk.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(Ek, Gk)
        }
      }
    }
    const Tk = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      ck = kk => {
        const Rk = Tk.exec(kk);
        if (!Rk) throw new Error("Expected match.");
        return 36e5 * Number(Rk[1] || "0") + 6e4 * Number(Rk[2]) + 1e3 * Number(Rk[3]) + Number(Rk[4])
      },
      yk = kk => {
        const Rk = Math.floor(kk / 36e5),
          jk = Math.floor(kk % 36e5 / 6e4),
          rk = Math.floor(kk % 6e4 / 1e3),
          Yk = kk % 1e3;
        return Rk.toString().padStart(2, "0") + ":" + jk.toString().padStart(2, "0") + ":" + rk.toString().padStart(2, "0") + "." + Yk.toString().padStart(3, "0")
      }
  },
  42853: (kk, Rk, jk) => {
    var rk;
    jk.d(Rk, {
      b: () => yk,
      e: () => Uk,
      h: () => Ck,
      k: () => wk
    });
    var Yk = jk(42858),
      Qk = jk(42794);
    "undefined" !== typeof(rk || (rk = jk.t(Yk, 2))) && (rk || (rk = jk.t(Yk, 2)));
    class wk extends Qk.m {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(kk) {
        !1 !== this._monotonicity && (this._monotonicity = kk)
      }
      _dispatchWrite(kk, Rk) {
        this.onwrite?.(kk, Rk), this._emit("write", {
          start: kk,
          end: Rk
        })
      }
      slice(kk) {
        if (!Number.isInteger(kk) || kk < 0) throw new TypeError("offset must be a non-negative integer.");
        return new Ak(this, kk)
      }
    }
    const Tk = 65536,
      ck = 2 ** 32;
    class yk extends wk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !kk || "object" !== typeof kk) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== kk.onFinalize && "function" !== typeof kk.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = kk, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(Tk, {
            maxByteLength: ck
          })
        } catch {
          this._buffer = new ArrayBuffer(Tk), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(Tk);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(kk) {
        let Rk = this._buffer.byteLength;
        for (; Rk < kk;) Rk *= 2;
        if (Rk !== this._buffer.byteLength) {
          if (Rk > ck) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(Rk);
          else {
            const kk = new ArrayBuffer(Rk),
              jk = new Uint8Array(kk);
            jk.set(this._bytes, 0), this._buffer = kk, this._bytes = jk
          }
        }
      }
      _start() {}
      _write(kk, Rk) {
        this._ensureSize(Rk + kk.byteLength), this._bytes.set(kk, Rk), this._maxPos = Math.max(this._maxPos, Rk + kk.byteLength), this._dispatchWrite(Rk, Rk + kk.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(kk, Rk) {
        return this._bytes.slice(kk, Rk)
      }
    }
    class Uk extends wk {
      _start() {}
      _write(kk, Rk) {
        this._dispatchWrite(Rk, Rk + kk.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class Ak extends wk {
      constructor(kk, Rk) {
        super(), this._baseTarget = kk, this._offset = Rk
      }
      _start() {}
      _write(kk, Rk) {
        this._baseTarget._write(kk, this._offset + Rk), this._dispatchWrite(Rk, Rk + kk.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(kk) {
        super._setMonotonicity(kk), this._baseTarget._setMonotonicity(kk)
      }
    }
    class Ck {
      constructor(kk, Rk) {
        if (this.rootPath = kk, this.getTarget = Rk, "string" !== typeof kk) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof Rk) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  42838: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => rk
    });
    const rk = "Mediabunny v1.61.3"
  },
  42847: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk
    });
    var rk = jk(42794);
    class Yk {
      constructor(kk, Rk) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, kk._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = kk, kk._setMonotonicity(Rk), kk._writerAcquired = !0
      }
      start() {
        (0, rk.O)(!this.started), this.target._start(), this.started = !0
      }
      write(kk) {
        (0, rk.O)(this.started && !this.finalized), this.maybeTrackWrites(kk), this.target._write(kk, this.pos), this.pos += kk.byteLength
      }
      seek(kk) {
        this.pos = kk
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, rk.O)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, rk.O)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(kk) {
        if (!this.trackedWrites) return;
        let Rk = this.getPos();
        if (Rk < this.trackedStart) {
          if (Rk + kk.byteLength <= this.trackedStart) return;
          kk = kk.subarray(this.trackedStart - Rk), Rk = 0
        }
        const jk = Rk + kk.byteLength - this.trackedStart;
        let rk = this.trackedWrites.byteLength;
        for (; rk < jk;) rk *= 2;
        if (rk !== this.trackedWrites.byteLength) {
          const kk = new Uint8Array(rk);
          kk.set(this.trackedWrites, 0), this.trackedWrites = kk
        }
        this.trackedWrites.set(kk, Rk - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, Rk + kk.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const kk = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, kk
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);