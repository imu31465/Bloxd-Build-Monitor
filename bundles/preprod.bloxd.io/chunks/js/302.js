/*! For license information please see gzjsf9.302.2ee74952.chunk.js.LICENSE.txt */
export const id = 302;
export const ids = [302];
export const modules = {
  43447: (kk, ek, Ck) => {
    function Xk() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function Sk(kk) {
      return kk instanceof Uint8Array && (!Xk() || !Buffer.isBuffer(kk))
    }

    function Tk(kk) {
      return kk instanceof ArrayBuffer
    }

    function wk(kk) {
      return !!Xk() && Buffer.isBuffer(kk)
    }
    var ik = Ck(43456).b,
      Gk = Ck(43465).d,
      Vk = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    ek.d = function(kk) {
      if (!Sk(kk) && !Tk(kk) && !wk(kk)) throw new TypeError(Vk);
      var ek = !1,
        Ck = !1;
      Sk(kk) ? ek = !0 : Tk(kk) && (Ck = !0, kk = new Uint8Array(kk));
      var Xk, ik, Yk, dk = new Gk(kk),
        uk = dk.maxCompressedLength();
      if (ek ? (Xk = new Uint8Array(uk), Yk = dk.compressToBuffer(Xk)) : Ck ? (Xk = new ArrayBuffer(uk), ik = new Uint8Array(Xk), Yk = dk.compressToBuffer(ik)) : (Xk = Buffer.alloc(uk), Yk = dk.compressToBuffer(Xk)), !Xk.slice) {
        var Kk = new Uint8Array(Array.prototype.slice.call(Xk, 0, Yk));
        if (ek) return Kk;
        if (Ck) return Kk.buffer;
        throw new Error("Not implemented")
      }
      return Xk.slice(0, Yk)
    }
  },
  43465: (kk, ek) => {
    var Ck = new Array(15);

    function Xk(kk, ek) {
      return 506832829 * kk >>> ek
    }

    function Sk(kk, ek) {
      return kk[ek] + (kk[ek + 1] << 8) + (kk[ek + 2] << 16) + (kk[ek + 3] << 24)
    }

    function Tk(kk, ek, Ck) {
      return kk[ek] === kk[Ck] && kk[ek + 1] === kk[Ck + 1] && kk[ek + 2] === kk[Ck + 2] && kk[ek + 3] === kk[Ck + 3]
    }

    function wk(kk, ek, Ck, Xk, Sk) {
      return Ck <= 60 ? (Xk[Sk] = Ck - 1 << 2, Sk += 1) : Ck < 256 ? (Xk[Sk] = 240, Xk[Sk + 1] = Ck - 1, Sk += 2) : (Xk[Sk] = 244, Xk[Sk + 1] = Ck - 1 & 255, Xk[Sk + 2] = Ck - 1 >>> 8, Sk += 3),
        function(kk, ek, Ck, Xk, Sk) {
          var Tk;
          for (Tk = 0; Tk < Sk; Tk++) Ck[Xk + Tk] = kk[ek + Tk]
        }(kk, ek, Xk, Sk, Ck), Sk + Ck
    }

    function ik(kk, ek, Ck, Xk) {
      return Xk < 12 && Ck < 2048 ? (kk[ek] = 1 + (Xk - 4 << 2) + (Ck >>> 8 << 5), kk[ek + 1] = 255 & Ck, ek + 2) : (kk[ek] = 2 + (Xk - 1 << 2), kk[ek + 1] = 255 & Ck, kk[ek + 2] = Ck >>> 8, ek + 3)
    }

    function Gk(kk, ek, Ck, Xk) {
      for (; Xk >= 68;) ek = ik(kk, ek, Ck, 64), Xk -= 64;
      return Xk > 64 && (ek = ik(kk, ek, Ck, 60), Xk -= 60), ik(kk, ek, Ck, Xk)
    }

    function Vk(kk, ek, ik, Vk, Yk) {
      for (var dk = 1; 1 << dk <= ik && dk <= 14;) dk += 1;
      var uk = 32 - (dk -= 1);
      "undefined" === typeof Ck[dk] && (Ck[dk] = new Uint16Array(1 << dk));
      var Kk, Qk = Ck[dk];
      for (Kk = 0; Kk < Qk.length; Kk++) Qk[Kk] = 0;
      var Jk, Pk, xk, ck, Ak, yk, Uk, Rk, lk, pk, nk = ek + ik,
        fk = ek,
        Zk = ek,
        ak = !0;
      if (ik >= 15)
        for (Jk = nk - 15, xk = Xk(Sk(kk, ek += 1), uk); ak;) {
          yk = 32, ck = ek;
          do {
            if (Pk = xk, Uk = yk >>> 5, yk += 1, ck = (ek = ck) + Uk, ek > Jk) {
              ak = !1;
              break
            }
            xk = Xk(Sk(kk, ck), uk), Ak = fk + Qk[Pk], Qk[Pk] = ek - fk
          } while (!Tk(kk, ek, Ak));
          if (!ak) break;
          Yk = wk(kk, Zk, ek - Zk, Vk, Yk);
          do {
            for (Rk = ek, lk = 4; ek + lk < nk && kk[ek + lk] === kk[Ak + lk];) lk += 1;
            if (ek += lk, Yk = Gk(Vk, Yk, Rk - Ak, lk), Zk = ek, ek >= Jk) {
              ak = !1;
              break
            }
            Qk[Xk(Sk(kk, ek - 1), uk)] = ek - 1 - fk, Ak = fk + Qk[pk = Xk(Sk(kk, ek), uk)], Qk[pk] = ek - fk
          } while (Tk(kk, ek, Ak));
          if (!ak) break;
          xk = Xk(Sk(kk, ek += 1), uk)
        }
      return Zk < nk && (Yk = wk(kk, Zk, nk - Zk, Vk, Yk)), Yk
    }

    function Yk(kk) {
      this.array = kk
    }
    Yk.prototype.maxCompressedLength = function() {
      var kk = this.array.length;
      return 32 + kk + Math.floor(kk / 6)
    }, Yk.prototype.compressToBuffer = function(kk) {
      var ek, Ck = this.array,
        Xk = Ck.length,
        Sk = 0,
        Tk = 0;
      for (Tk = function(kk, ek, Ck) {
          do {
            ek[Ck] = 127 & kk, (kk >>>= 7) > 0 && (ek[Ck] += 128), Ck += 1
          } while (kk > 0);
          return Ck
        }(Xk, kk, Tk); Sk < Xk;) Tk = Vk(Ck, Sk, ek = Math.min(Xk - Sk, 65536), kk, Tk), Sk += ek;
      return Tk
    }, ek.d = Yk
  },
  43456: (kk, ek) => {
    var Ck = [0, 255, 65535, 16777215, 4294967295];

    function Xk(kk, ek, Ck, Xk, Sk) {
      var Tk;
      for (Tk = 0; Tk < Sk; Tk++) Ck[Xk + Tk] = kk[ek + Tk]
    }

    function Sk(kk, ek, Ck, Xk) {
      var Sk;
      for (Sk = 0; Sk < Xk; Sk++) kk[ek + Sk] = kk[ek - Ck + Sk]
    }

    function Tk(kk) {
      this.array = kk, this.pos = 0
    }
    Tk.prototype.readUncompressedLength = function() {
      for (var kk, ek, Ck = 0, Xk = 0; Xk < 32 && this.pos < this.array.length;) {
        if (kk = this.array[this.pos], this.pos += 1, (ek = 127 & kk) << Xk >>> Xk !== ek) return -1;
        if (Ck |= ek << Xk, kk < 128) return Ck;
        Xk += 7
      }
      return -1
    }, Tk.prototype.uncompressToBuffer = function(kk) {
      for (var ek, Tk, wk, ik, Gk = this.array, Vk = Gk.length, Yk = this.pos, dk = 0; Yk < Gk.length;)
        if (ek = Gk[Yk], Yk += 1, 0 === (3 & ek)) {
          if ((Tk = 1 + (ek >>> 2)) > 60) {
            if (Yk + 3 >= Vk) return !1;
            wk = Tk - 60, Tk = 1 + ((Tk = Gk[Yk] + (Gk[Yk + 1] << 8) + (Gk[Yk + 2] << 16) + (Gk[Yk + 3] << 24)) & Ck[wk]), Yk += wk
          }
          if (Yk + Tk > Vk) return !1;
          Xk(Gk, Yk, kk, dk, Tk), Yk += Tk, dk += Tk
        } else {
          switch (3 & ek) {
            case 1:
              Tk = 4 + (ek >>> 2 & 7), ik = Gk[Yk] + (ek >>> 5 << 8), Yk += 1;
              break;
            case 2:
              if (Yk + 1 >= Vk) return !1;
              Tk = 1 + (ek >>> 2), ik = Gk[Yk] + (Gk[Yk + 1] << 8), Yk += 2;
              break;
            case 3:
              if (Yk + 3 >= Vk) return !1;
              Tk = 1 + (ek >>> 2), ik = Gk[Yk] + (Gk[Yk + 1] << 8) + (Gk[Yk + 2] << 16) + (Gk[Yk + 3] << 24), Yk += 4
          }
          if (0 === ik || ik > dk) return !1;
          Sk(kk, dk, ik, Tk), dk += Tk
        } return !0
    }, ek.b = Tk
  },
  42245: kk => {
    kk.exports = function(kk, ek, Ck, Xk) {
      var Sk = self || window;
      try {
        try {
          var Tk;
          try {
            Tk = new Sk.Blob([kk])
          } catch (Vk) {
            (Tk = new(Sk.BlobBuilder || Sk.WebKitBlobBuilder || Sk.MozBlobBuilder || Sk.MSBlobBuilder)).append(kk), Tk = Tk.getBlob()
          }
          var wk = Sk.URL || Sk.webkitURL,
            ik = wk.createObjectURL(Tk),
            Gk = new Sk[ek](ik, Ck);
          return wk.revokeObjectURL(ik), Gk
        } catch (Vk) {
          return new Sk[ek]("data:application/javascript,".concat(encodeURIComponent(kk)), Ck)
        }
      } catch (Vk) {
        if (!Xk) throw Error("Inline worker is not supported");
        return new Sk[ek](Xk, Ck)
      }
    }
  },
  43627: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Tk,
      d: () => Sk,
      f: () => Vk,
      i: () => Kk,
      j: () => wk,
      k: () => Qk
    });
    var Xk = Ck(43632);
    const Sk = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      Tk = [-1, 1, 2, 3, 4, 5, 6, 8],
      wk = kk => {
        if (!kk || kk.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const ek = new Xk.d(kk),
          Ck = ik(ek),
          {
            frequencyIndex: Sk,
            sampleRate: wk
          } = Gk(ek),
          Vk = ek.readBits(4);
        let Yk = null;
        Vk >= 1 && Vk <= 7 && (Yk = Tk[Vk]);
        let dk = Ck,
          uk = !1,
          Kk = wk;
        if (5 === Ck || 29 === Ck) uk = 29 === Ck, Kk = Gk(ek).sampleRate, dk = ik(ek), 22 === dk && ek.skipBits(4);
        else
          for (; ek.getBitsLeft() > 15;) {
            const kk = ek.pos;
            if (695 === ek.readBits(11)) {
              5 === ik(ek) && ek.readBits(1) && (Kk = Gk(ek).sampleRate, ek.getBitsLeft() > 11 && 1352 === ek.readBits(11) && (uk = !!ek.readBits(1)));
              break
            }
            ek.pos = kk + 1
          }
        return null !== Yk && Yk > 1 && (uk = !1), {
          objectType: Ck,
          coreObjectType: dk,
          frequencyIndex: Sk,
          channelConfiguration: Vk,
          outputSampleRate: Kk,
          outputNumberOfChannels: uk && 1 === Yk ? 2 : Yk
        }
      },
      ik = kk => {
        const ek = kk.readBits(5);
        return 31 === ek ? 32 + kk.readBits(6) : ek
      },
      Gk = kk => {
        const ek = kk.readBits(4);
        return 15 === ek ? {
          frequencyIndex: ek,
          sampleRate: kk.readBits(24)
        } : {
          frequencyIndex: ek,
          sampleRate: ek < Sk.length ? Sk[ek] : null
        }
      },
      Vk = kk => {
        const ek = 5 === kk.objectType || 29 === kk.objectType,
          Ck = 29 === kk.objectType,
          Sk = ek ? kk.outputSampleRate / 2 : kk.outputSampleRate,
          wk = Ck ? 1 : kk.outputNumberOfChannels,
          ik = Tk.indexOf(wk);
        if (-1 === ik) throw new TypeError(`Unsupported number of channels: ${kk.outputNumberOfChannels}`);
        let Gk = 16;
        kk.objectType >= 32 && (Gk += 6), 15 === uk(Sk) && (Gk += 24), ek && (Gk += 9, 15 === uk(kk.outputSampleRate) && (Gk += 24));
        const Vk = Math.ceil(Gk / 8),
          Kk = new Uint8Array(Vk),
          Qk = new Xk.d(Kk);
        return Yk(Qk, kk.objectType), dk(Qk, Sk), Qk.writeBits(4, ik), ek && (dk(Qk, kk.outputSampleRate), Yk(Qk, 2)), Qk.writeBits(3, 0), Kk
      },
      Yk = (kk, ek) => {
        ek < 32 ? kk.writeBits(5, ek) : (kk.writeBits(5, 31), kk.writeBits(6, ek - 32))
      },
      dk = (kk, ek) => {
        const Ck = uk(ek);
        kk.writeBits(4, Ck), 15 === Ck && kk.writeBits(24, ek)
      },
      uk = kk => {
        const ek = Sk.indexOf(kk);
        return -1 === ek ? 15 : ek
      },
      Kk = kk => {
        const ek = new Uint8Array(7),
          Ck = new Xk.d(ek),
          {
            coreObjectType: Sk,
            frequencyIndex: Tk,
            channelConfiguration: wk
          } = kk,
          ik = Sk - 1;
        return Ck.writeBits(12, 4095), Ck.writeBits(1, 0), Ck.writeBits(2, 0), Ck.writeBits(1, 1), Ck.writeBits(2, ik), Ck.writeBits(4, Tk), Ck.writeBits(1, 0), Ck.writeBits(3, wk), Ck.writeBits(1, 0), Ck.writeBits(1, 0), Ck.writeBits(1, 0), Ck.writeBits(1, 0), Ck.skipBits(13), Ck.writeBits(11, 2047), Ck.writeBits(2, 0), {
          header: ek,
          bitstream: Ck
        }
      },
      Qk = (kk, ek) => {
        kk.pos = 30, kk.writeBits(13, ek)
      }
  },
  43632: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Xk
    });
    class Xk {
      constructor(kk) {
        this.bytes = kk, this.pos = 0
      }
      seekToByte(kk) {
        this.pos = 8 * kk
      }
      readBit() {
        const kk = Math.floor(this.pos / 8),
          ek = this.bytes[kk] ?? 0,
          Ck = 7 - (7 & this.pos),
          Xk = (ek & 1 << Ck) >> Ck;
        return this.pos++, Xk
      }
      readBits(kk) {
        if (1 === kk) return this.readBit();
        let ek = 0;
        for (let Ck = 0; Ck < kk; Ck++) ek <<= 1, ek |= this.readBit();
        return ek
      }
      writeBits(kk, ek) {
        const Ck = this.pos + kk;
        for (let Xk = this.pos; Xk < Ck; Xk++) {
          const kk = Math.floor(Xk / 8);
          let Sk = this.bytes[kk];
          const Tk = 7 - (7 & Xk);
          Sk &= ~(1 << Tk), Sk |= (ek & 1 << Ck - Xk - 1) >> Ck - Xk - 1 << Tk, this.bytes[kk] = Sk
        }
        this.pos = Ck
      }
      copyBits(kk, ek) {
        let Ck = 0;
        for (; Ck < kk - 7; Ck += 8) this.writeBits(8, ek.readBits(8));
        const Xk = kk - Ck;
        Xk > 0 && this.writeBits(Xk, ek.readBits(Xk))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const kk = this.pos / 8,
          ek = this.bytes[kk] ?? 0;
        return this.pos += 8, ek
      }
      skipBits(kk) {
        this.pos += kk
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const kk = new Xk(this.bytes);
        return kk.pos = this.pos, kk
      }
    }
  },
  43648: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => ke,
      f: () => Gk,
      i: () => ee,
      l: () => Nk,
      p: () => Vk,
      s: () => Wk,
      u: () => Qe,
      w: () => xk,
      y: () => ck,
      z: () => Bk,
      B: () => Uk,
      D: () => hk,
      H: () => gk,
      O: () => tk,
      K: () => Ak,
      P: () => Zk,
      T: () => Qk,
      W: () => fk,
      _: () => sk,
      bb: () => uk,
      db: () => Kk,
      eb: () => Fk,
      gb: () => de,
      hb: () => Xe,
      lb: () => Ok,
      ob: () => Hk,
      rb: () => mk,
      ub: () => yk,
      vb: () => zk
    });
    var Xk = Ck(43640),
      Sk = Ck(43617),
      Tk = Ck(43652);
    const wk = [48e3, 44100, 32e3],
      ik = [24e3, 22050, 16e3];
    var Gk, Vk, Yk = Ck(43632),
      dk = Ck(43658);
    ! function(kk) {
      kk[kk.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", kk[kk.SLICE_DPA = 2] = "SLICE_DPA", kk[kk.SLICE_DPB = 3] = "SLICE_DPB", kk[kk.SLICE_DPC = 4] = "SLICE_DPC", kk[kk.IDR = 5] = "IDR", kk[kk.SEI = 6] = "SEI", kk[kk.SPS = 7] = "SPS", kk[kk.PPS = 8] = "PPS", kk[kk.AUD = 9] = "AUD", kk[kk.SPS_EXT = 13] = "SPS_EXT"
    }(Gk || (Gk = {})),
    function(kk) {
      kk[kk.RASL_N = 8] = "RASL_N", kk[kk.RASL_R = 9] = "RASL_R", kk[kk.BLA_W_LP = 16] = "BLA_W_LP", kk[kk.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", kk[kk.VPS_NUT = 32] = "VPS_NUT", kk[kk.SPS_NUT = 33] = "SPS_NUT", kk[kk.PPS_NUT = 34] = "PPS_NUT", kk[kk.AUD_NUT = 35] = "AUD_NUT", kk[kk.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", kk[kk.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(Vk || (Vk = {}));
    const uk = function*(kk) {
        let ek = 0,
          Ck = -1;
        for (; ek < kk.length - 2;) {
          const Xk = kk.indexOf(0, ek);
          if (-1 === Xk || Xk >= kk.length - 2) break;
          ek = Xk;
          let Sk = 0;
          ek + 3 < kk.length && 0 === kk[ek + 1] && 0 === kk[ek + 2] && 1 === kk[ek + 3] ? Sk = 4 : 0 === kk[ek + 1] && 1 === kk[ek + 2] && (Sk = 3), 0 !== Sk ? (-1 !== Ck && ek > Ck && (yield {
            offset: Ck,
            length: ek - Ck
          }), Ck = ek + Sk, ek = Ck) : ek++
        } - 1 !== Ck && Ck < kk.length && (yield {
          offset: Ck,
          length: kk.length - Ck
        })
      },
      Kk = function*(kk, ek) {
        let Ck = 0;
        const Xk = new DataView(kk.buffer, kk.byteOffset, kk.byteLength);
        for (; Ck + ek <= kk.length;) {
          let kk;
          1 === ek ? kk = Xk.getUint8(Ck) : 2 === ek ? kk = Xk.getUint16(Ck, !1) : 3 === ek ? kk = (0, Sk.pb)(Xk, Ck, !1) : ((0, Sk.K)(4 === ek), kk = Xk.getUint32(Ck, !1)), Ck += ek, yield {
            offset: Ck,
            length: kk
          }, Ck += kk
        }
      },
      Qk = kk => 31 & kk,
      Jk = kk => {
        const ek = [],
          Ck = kk.length;
        for (let Xk = 0; Xk < Ck; Xk++) Xk + 2 < Ck && 0 === kk[Xk] && 0 === kk[Xk + 1] && 3 === kk[Xk + 2] ? (ek.push(0, 0), Xk += 2) : ek.push(kk[Xk]);
        return new Uint8Array(ek)
      },
      Pk = new Uint8Array([0, 0, 0, 1]),
      xk = kk => {
        const ek = kk.reduce(((kk, ek) => kk + Pk.byteLength + ek.byteLength), 0),
          Ck = new Uint8Array(ek);
        let Xk = 0;
        for (const Sk of kk) Ck.set(Pk, Xk), Xk += Pk.byteLength, Ck.set(Sk, Xk), Xk += Sk.byteLength;
        return Ck
      },
      ck = (kk, ek) => {
        const Ck = kk.reduce(((kk, Ck) => kk + ek + Ck.byteLength), 0),
          Xk = new Uint8Array(Ck);
        let Tk = 0;
        for (const wk of kk) {
          const kk = new DataView(Xk.buffer, Xk.byteOffset, Xk.byteLength);
          switch (ek) {
            case 1:
              kk.setUint8(Tk, wk.byteLength);
              break;
            case 2:
              kk.setUint16(Tk, wk.byteLength, !1);
              break;
            case 3:
              (0, Sk.dd)(kk, Tk, wk.byteLength, !1);
              break;
            case 4:
              kk.setUint32(Tk, wk.byteLength, !1)
          }
          Tk += ek, Xk.set(wk, Tk), Tk += wk.byteLength
        }
        return Xk
      },
      Ak = kk => {
        try {
          const ek = [],
            Ck = [],
            Xk = [];
          for (const Sk of uk(kk)) {
            const Tk = kk.subarray(Sk.offset, Sk.offset + Sk.length),
              wk = Qk(Tk[0]);
            wk === Gk.SPS ? ek.push(Tk) : wk === Gk.PPS ? Ck.push(Tk) : wk === Gk.SPS_EXT && Xk.push(Tk)
          }
          if (0 === ek.length) return null;
          if (0 === Ck.length) return null;
          const Tk = ek[0],
            wk = lk(Tk);
          (0, Sk.K)(null !== wk);
          const ik = 100 === wk.profileIdc || 110 === wk.profileIdc || 122 === wk.profileIdc || 144 === wk.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: wk.profileIdc,
            profileCompatibility: wk.constraintFlags,
            avcLevelIndication: wk.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: ek,
            pictureParameterSets: Ck,
            chromaFormat: ik ? wk.chromaFormatIdc : null,
            bitDepthLumaMinus8: ik ? wk.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: ik ? wk.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: ik ? Xk : null
          }
        } catch (ek) {
          return Tk.d._error("Error building AVC Decoder Configuration Record:", ek), null
        }
      },
      yk = kk => {
        const ek = [];
        ek.push(kk.configurationVersion), ek.push(kk.avcProfileIndication), ek.push(kk.profileCompatibility), ek.push(kk.avcLevelIndication), ek.push(252 | 3 & kk.lengthSizeMinusOne), ek.push(224 | 31 & kk.sequenceParameterSets.length);
        for (const Ck of kk.sequenceParameterSets) {
          const kk = Ck.byteLength;
          ek.push(kk >> 8), ek.push(255 & kk);
          for (let Xk = 0; Xk < kk; Xk++) ek.push(Ck[Xk])
        }
        ek.push(kk.pictureParameterSets.length);
        for (const Ck of kk.pictureParameterSets) {
          const kk = Ck.byteLength;
          ek.push(kk >> 8), ek.push(255 & kk);
          for (let Xk = 0; Xk < kk; Xk++) ek.push(Ck[Xk])
        }
        if ((100 === kk.avcProfileIndication || 110 === kk.avcProfileIndication || 122 === kk.avcProfileIndication || 144 === kk.avcProfileIndication) && null !== kk.chromaFormat) {
          (0, Sk.K)(null !== kk.bitDepthLumaMinus8), (0, Sk.K)(null !== kk.bitDepthChromaMinus8), (0, Sk.K)(null !== kk.sequenceParameterSetExt), ek.push(252 | 3 & kk.chromaFormat), ek.push(248 | 7 & kk.bitDepthLumaMinus8), ek.push(248 | 7 & kk.bitDepthChromaMinus8), ek.push(kk.sequenceParameterSetExt.length);
          for (const Ck of kk.sequenceParameterSetExt) {
            const kk = Ck.byteLength;
            ek.push(kk >> 8), ek.push(255 & kk);
            for (let Xk = 0; Xk < kk; Xk++) ek.push(Ck[Xk])
          }
        }
        return new Uint8Array(ek)
      },
      Uk = kk => {
        try {
          const ek = (0, Sk.rd)(kk);
          let Ck = 0;
          const Xk = ek.getUint8(Ck++),
            Tk = ek.getUint8(Ck++),
            wk = ek.getUint8(Ck++),
            ik = ek.getUint8(Ck++),
            Gk = 3 & ek.getUint8(Ck++),
            Vk = 31 & ek.getUint8(Ck++),
            Yk = [];
          for (let Sk = 0; Sk < Vk; Sk++) {
            const Xk = ek.getUint16(Ck, !1);
            Ck += 2, Yk.push(kk.subarray(Ck, Ck + Xk)), Ck += Xk
          }
          const dk = ek.getUint8(Ck++),
            uk = [];
          for (let Sk = 0; Sk < dk; Sk++) {
            const Xk = ek.getUint16(Ck, !1);
            Ck += 2, uk.push(kk.subarray(Ck, Ck + Xk)), Ck += Xk
          }
          const Kk = {
            configurationVersion: Xk,
            avcProfileIndication: Tk,
            profileCompatibility: wk,
            avcLevelIndication: ik,
            lengthSizeMinusOne: Gk,
            sequenceParameterSets: Yk,
            pictureParameterSets: uk,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === Tk || 110 === Tk || 122 === Tk || 144 === Tk) && Ck + 4 <= kk.length) {
            const Xk = 3 & ek.getUint8(Ck++),
              Sk = 7 & ek.getUint8(Ck++),
              Tk = 7 & ek.getUint8(Ck++),
              wk = ek.getUint8(Ck++);
            Kk.chromaFormat = Xk, Kk.bitDepthLumaMinus8 = Sk, Kk.bitDepthChromaMinus8 = Tk;
            const ik = [];
            for (let Gk = 0; Gk < wk; Gk++) {
              const Xk = ek.getUint16(Ck, !1);
              Ck += 2, ik.push(kk.subarray(Ck, Ck + Xk)), Ck += Xk
            }
            Kk.sequenceParameterSetExt = ik
          }
          return Kk
        } catch (ek) {
          return Tk.d._error("Error deserializing AVC Decoder Configuration Record:", ek), null
        }
      },
      Rk = {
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
      lk = kk => {
        try {
          const ek = Jk(kk),
            Ck = new Yk.d(ek);
          Ck.skipBits(1), Ck.skipBits(2);
          if (7 !== Ck.readBits(5)) return null;
          const Tk = Ck.readAlignedByte(),
            wk = Ck.readAlignedByte(),
            ik = Ck.readAlignedByte();
          (0, Sk.Dc)(Ck);
          let Gk = 1,
            Vk = 0,
            dk = 0,
            uk = 0;
          if (100 === Tk || 110 === Tk || 122 === Tk || 244 === Tk || 44 === Tk || 83 === Tk || 86 === Tk || 118 === Tk || 128 === Tk) {
            Gk = (0, Sk.Dc)(Ck), 3 === Gk && (uk = Ck.readBits(1)), Vk = (0, Sk.Dc)(Ck), dk = (0, Sk.Dc)(Ck), Ck.skipBits(1);
            if (Ck.readBits(1))
              for (let kk = 0; kk < (3 !== Gk ? 8 : 12); kk++) {
                if (Ck.readBits(1)) {
                  const ek = kk < 6 ? 16 : 64;
                  let Xk = 8,
                    Tk = 8;
                  for (let kk = 0; kk < ek; kk++) {
                    if (0 !== Tk) {
                      Tk = (Xk + (0, Sk.Gc)(Ck) + 256) % 256
                    }
                    Xk = 0 === Tk ? Xk : Tk
                  }
                }
              }
          }(0, Sk.Dc)(Ck);
          const Kk = (0, Sk.Dc)(Ck);
          if (0 === Kk)(0, Sk.Dc)(Ck);
          else if (1 === Kk) {
            Ck.skipBits(1), (0, Sk.Gc)(Ck), (0, Sk.Gc)(Ck);
            const kk = (0, Sk.Dc)(Ck);
            for (let ek = 0; ek < kk; ek++)(0, Sk.Gc)(Ck)
          }(0, Sk.Dc)(Ck), Ck.skipBits(1);
          const Qk = (0, Sk.Dc)(Ck),
            Pk = (0, Sk.Dc)(Ck),
            xk = 16 * (Qk + 1),
            ck = 16 * (Pk + 1);
          let Ak = xk,
            yk = ck;
          const Uk = Ck.readBits(1);
          Uk || Ck.skipBits(1), Ck.skipBits(1);
          if (Ck.readBits(1)) {
            const kk = (0, Sk.Dc)(Ck),
              ek = (0, Sk.Dc)(Ck),
              Xk = (0, Sk.Dc)(Ck),
              Tk = (0, Sk.Dc)(Ck);
            let wk, ik;
            if (0 === (0 === uk ? Gk : 0)) wk = 1, ik = 2 - Uk;
            else {
              wk = 3 === Gk ? 1 : 2, ik = (1 === Gk ? 2 : 1) * (2 - Uk)
            }
            Ak -= wk * (kk + ek), yk -= ik * (Xk + Tk)
          }
          let lk = 2,
            nk = 2,
            fk = 2,
            Zk = 0,
            ak = {
              num: 1,
              den: 1
            },
            qk = null,
            bk = null,
            rk = null,
            Mk = null;
          const jk = Ck.pos;
          if (Ck.readBits(1)) {
            if (Ck.readBits(1)) {
              const kk = Ck.readBits(8);
              if (255 === kk) ak = {
                num: Ck.readBits(16),
                den: Ck.readBits(16)
              };
              else {
                const ek = Rk[kk];
                ek && (ak = ek)
              }
            }
            Ck.readBits(1) && Ck.skipBits(1);
            if (Ck.readBits(1)) {
              Ck.skipBits(3), Zk = Ck.readBits(1);
              Ck.readBits(1) && (lk = Ck.readBits(8), nk = Ck.readBits(8), fk = Ck.readBits(8))
            }
            Ck.readBits(1) && ((0, Sk.Dc)(Ck), (0, Sk.Dc)(Ck));
            Ck.readBits(1) && (Ck.skipBits(32), Ck.skipBits(32), Ck.skipBits(1));
            const kk = Ck.readBits(1);
            kk && pk(Ck);
            const ek = Ck.readBits(1);
            ek && pk(Ck), (kk || ek) && Ck.skipBits(1), Ck.skipBits(1), rk = Ck.pos, Mk = Ck.readBits(1), Mk && (Ck.skipBits(1), (0, Sk.Dc)(Ck), (0, Sk.Dc)(Ck), (0, Sk.Dc)(Ck), (0, Sk.Dc)(Ck), qk = (0, Sk.Dc)(Ck), bk = (0, Sk.Dc)(Ck))
          }
          if (null === qk) {
            (0, Sk.K)(null === bk);
            if (44 !== Tk && 86 !== Tk && 100 !== Tk && 110 !== Tk && 122 !== Tk && 244 !== Tk || !(16 & wk)) {
              const kk = Qk + 1,
                ek = (2 - Uk) * (Pk + 1),
                Ck = Xk.c.find((kk => kk.level >= ik)) ?? (0, Sk.ic)(Xk.c),
                Tk = Math.min(Math.floor(Ck.maxDpbMbs / (kk * ek)), 16);
              qk = Tk, bk = Tk
            } else qk = 0, bk = 0
          }
          return (0, Sk.K)(null !== bk), {
            emulationUnpreventedBytes: ek,
            profileIdc: Tk,
            constraintFlags: wk,
            levelIdc: ik,
            frameMbsOnlyFlag: Uk,
            chromaFormatIdc: Gk,
            bitDepthLumaMinus8: Vk,
            bitDepthChromaMinus8: dk,
            codedWidth: xk,
            codedHeight: ck,
            displayWidth: Ak,
            displayHeight: yk,
            pixelAspectRatio: ak,
            colourPrimaries: lk,
            matrixCoefficients: fk,
            transferCharacteristics: nk,
            fullRangeFlag: Zk,
            numReorderFrames: qk,
            maxDecFrameBuffering: bk,
            vuiParametersFlagBitOffset: jk,
            bitstreamRestrictionFlagBitOffset: rk,
            bitstreamRestrictionFlag: Mk
          }
        } catch (ek) {
          return Tk.d._error("Error parsing AVC SPS:", ek), null
        }
      },
      pk = kk => {
        const ek = (0, Sk.Dc)(kk);
        kk.skipBits(4), kk.skipBits(4);
        for (let Ck = 0; Ck <= ek; Ck++)(0, Sk.Dc)(kk), (0, Sk.Dc)(kk), kk.skipBits(1);
        kk.skipBits(5), kk.skipBits(5), kk.skipBits(5), kk.skipBits(5)
      },
      nk = (kk, ek) => {
        if (ek.description) {
          const Ck = 3 & (0, Sk.vd)(ek.description)[21];
          return Kk(kk, Ck + 1)
        }
        return uk(kk)
      },
      fk = kk => kk >> 1 & 63,
      Zk = kk => {
        try {
          const ek = [],
            Ck = [],
            Xk = [],
            wk = [];
          for (const Sk of uk(kk)) {
            const Tk = kk.subarray(Sk.offset, Sk.offset + Sk.length),
              ik = fk(Tk[0]);
            ik === Vk.VPS_NUT ? ek.push(Tk) : ik === Vk.SPS_NUT ? Ck.push(Tk) : ik === Vk.PPS_NUT ? Xk.push(Tk) : ik !== Vk.PREFIX_SEI_NUT && ik !== Vk.SUFFIX_SEI_NUT || wk.push(Tk)
          }
          if (0 === Ck.length || 0 === Xk.length) return null;
          const ik = (kk => {
            try {
              const ek = new Yk.d(Jk(kk));
              ek.skipBits(16), ek.readBits(4);
              const Ck = ek.readBits(3),
                Xk = ek.readBits(1),
                {
                  general_profile_space: Tk,
                  general_tier_flag: wk,
                  general_profile_idc: ik,
                  general_profile_compatibility_flags: Gk,
                  general_constraint_indicator_flags: Vk,
                  general_level_idc: dk
                } = ak(ek, Ck);
              (0, Sk.Dc)(ek);
              const uk = (0, Sk.Dc)(ek);
              let Kk = 0;
              3 === uk && (Kk = ek.readBits(1));
              const Qk = (0, Sk.Dc)(ek),
                Pk = (0, Sk.Dc)(ek);
              let xk = Qk,
                ck = Pk;
              if (ek.readBits(1)) {
                const kk = (0, Sk.Dc)(ek),
                  Ck = (0, Sk.Dc)(ek),
                  Xk = (0, Sk.Dc)(ek),
                  Tk = (0, Sk.Dc)(ek);
                let wk = 1,
                  ik = 1;
                const Gk = 0 === Kk ? uk : 0;
                1 === Gk ? (wk = 2, ik = 2) : 2 === Gk && (wk = 2, ik = 1), xk -= (kk + Ck) * wk, ck -= (Xk + Tk) * ik
              }
              const Ak = (0, Sk.Dc)(ek),
                yk = (0, Sk.Dc)(ek);
              (0, Sk.Dc)(ek);
              const Uk = ek.readBits(1);
              let Rk = 0;
              for (let kk = Uk ? 0 : Ck; kk <= Ck; kk++)(0, Sk.Dc)(ek), Rk = (0, Sk.Dc)(ek), (0, Sk.Dc)(ek);
              (0, Sk.Dc)(ek), (0, Sk.Dc)(ek), (0, Sk.Dc)(ek), (0, Sk.Dc)(ek), (0, Sk.Dc)(ek), (0, Sk.Dc)(ek), ek.readBits(1) && ek.readBits(1) && qk(ek), ek.skipBits(1), ek.skipBits(1), ek.readBits(1) && (ek.skipBits(4), ek.skipBits(4), (0, Sk.Dc)(ek), (0, Sk.Dc)(ek), ek.skipBits(1));
              const lk = (0, Sk.Dc)(ek);
              if (bk(ek, lk), ek.readBits(1)) {
                const kk = (0, Sk.Dc)(ek);
                for (let Ck = 0; Ck < kk; Ck++)(0, Sk.Dc)(ek), ek.skipBits(1)
              }
              ek.skipBits(1), ek.skipBits(1);
              let pk = 2,
                nk = 2,
                fk = 2,
                Zk = 0,
                rk = 0,
                jk = {
                  num: 1,
                  den: 1
                };
              if (ek.readBits(1)) {
                const kk = Mk(ek, Ck);
                jk = kk.pixelAspectRatio, pk = kk.colourPrimaries, nk = kk.transferCharacteristics, fk = kk.matrixCoefficients, Zk = kk.fullRangeFlag, rk = kk.minSpatialSegmentationIdc
              }
              return {
                displayWidth: xk,
                displayHeight: ck,
                pixelAspectRatio: jk,
                colourPrimaries: pk,
                transferCharacteristics: nk,
                matrixCoefficients: fk,
                fullRangeFlag: Zk,
                maxDecFrameBuffering: Rk + 1,
                spsMaxSubLayersMinus1: Ck,
                spsTemporalIdNestingFlag: Xk,
                generalProfileSpace: Tk,
                generalTierFlag: wk,
                generalProfileIdc: ik,
                generalProfileCompatibilityFlags: Gk,
                generalConstraintIndicatorFlags: Vk,
                generalLevelIdc: dk,
                chromaFormatIdc: uk,
                bitDepthLumaMinus8: Ak,
                bitDepthChromaMinus8: yk,
                minSpatialSegmentationIdc: rk
              }
            } catch (ek) {
              return Tk.d._error("Error parsing HEVC SPS:", ek), null
            }
          })(Ck[0]);
          if (!ik) return null;
          let Gk = 0;
          if (Xk.length > 0) {
            const kk = Xk[0],
              ek = new Yk.d(Jk(kk));
            ek.skipBits(16), (0, Sk.Dc)(ek), (0, Sk.Dc)(ek), ek.skipBits(1), ek.skipBits(1), ek.skipBits(3), ek.skipBits(1), ek.skipBits(1), (0, Sk.Dc)(ek), (0, Sk.Dc)(ek), (0, Sk.Gc)(ek), ek.skipBits(1), ek.skipBits(1), ek.readBits(1) && (0, Sk.Dc)(ek), (0, Sk.Gc)(ek), (0, Sk.Gc)(ek), ek.skipBits(1), ek.skipBits(1), ek.skipBits(1), ek.skipBits(1);
            const Ck = ek.readBits(1),
              Tk = ek.readBits(1);
            Gk = Ck || Tk ? Ck && !Tk ? 2 : !Ck && Tk ? 3 : 0 : 0
          }
          const dk = [...ek.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Vk.VPS_NUT,
            nalUnits: ek
          }] : [], ...Ck.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Vk.SPS_NUT,
            nalUnits: Ck
          }] : [], ...Xk.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Vk.PPS_NUT,
            nalUnits: Xk
          }] : [], ...wk.length ? [{
            arrayCompleteness: 1,
            nalUnitType: fk(wk[0][0]),
            nalUnits: wk
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: ik.generalProfileSpace,
            generalTierFlag: ik.generalTierFlag,
            generalProfileIdc: ik.generalProfileIdc,
            generalProfileCompatibilityFlags: ik.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: ik.generalConstraintIndicatorFlags,
            generalLevelIdc: ik.generalLevelIdc,
            minSpatialSegmentationIdc: ik.minSpatialSegmentationIdc,
            parallelismType: Gk,
            chromaFormatIdc: ik.chromaFormatIdc,
            bitDepthLumaMinus8: ik.bitDepthLumaMinus8,
            bitDepthChromaMinus8: ik.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: ik.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: ik.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: dk
          }
        } catch (ek) {
          return Tk.d._error("Error building HEVC Decoder Configuration Record:", ek), null
        }
      },
      ak = (kk, ek) => {
        const Ck = kk.readBits(2),
          Xk = kk.readBits(1),
          Sk = kk.readBits(5);
        let Tk = 0;
        for (let Yk = 0; Yk < 32; Yk++) Tk = Tk << 1 | kk.readBits(1);
        const wk = new Uint8Array(6);
        for (let Yk = 0; Yk < 6; Yk++) wk[Yk] = kk.readBits(8);
        const ik = kk.readBits(8),
          Gk = [],
          Vk = [];
        for (let Yk = 0; Yk < ek; Yk++) Gk.push(kk.readBits(1)), Vk.push(kk.readBits(1));
        if (ek > 0)
          for (let Yk = ek; Yk < 8; Yk++) kk.skipBits(2);
        for (let Yk = 0; Yk < ek; Yk++) Gk[Yk] && kk.skipBits(88), Vk[Yk] && kk.skipBits(8);
        return {
          general_profile_space: Ck,
          general_tier_flag: Xk,
          general_profile_idc: Sk,
          general_profile_compatibility_flags: Tk,
          general_constraint_indicator_flags: wk,
          general_level_idc: ik
        }
      },
      qk = kk => {
        for (let ek = 0; ek < 4; ek++)
          for (let Ck = 0; Ck < (3 === ek ? 2 : 6); Ck++) {
            if (kk.readBits(1)) {
              const Ck = Math.min(64, 1 << 4 + (ek << 1));
              ek > 1 && (0, Sk.Gc)(kk);
              for (let ek = 0; ek < Ck; ek++)(0, Sk.Gc)(kk)
            } else(0, Sk.Dc)(kk)
          }
      },
      bk = (kk, ek) => {
        const Ck = [];
        for (let Xk = 0; Xk < ek; Xk++) Ck[Xk] = rk(kk, Xk, ek, Ck)
      },
      rk = (kk, ek, Ck, Xk) => {
        let Tk = 0,
          wk = 0,
          ik = 0;
        if (0 !== ek && (wk = kk.readBits(1)), wk) {
          if (ek === Ck) {
            ik = ek - ((0, Sk.Dc)(kk) + 1)
          } else ik = ek - 1;
          kk.readBits(1), (0, Sk.Dc)(kk);
          const wk = Xk[ik] ?? 0;
          for (let ek = 0; ek <= wk; ek++) {
            kk.readBits(1) || kk.readBits(1)
          }
          Tk = Xk[ik]
        } else {
          const ek = (0, Sk.Dc)(kk),
            Ck = (0, Sk.Dc)(kk);
          for (let Xk = 0; Xk < ek; Xk++)(0, Sk.Dc)(kk), kk.readBits(1);
          for (let Xk = 0; Xk < Ck; Xk++)(0, Sk.Dc)(kk), kk.readBits(1);
          Tk = ek + Ck
        }
        return Tk
      },
      Mk = (kk, ek) => {
        let Ck = 2,
          Xk = 2,
          Tk = 2,
          wk = 0,
          ik = 0,
          Gk = {
            num: 1,
            den: 1
          };
        if (kk.readBits(1)) {
          const ek = kk.readBits(8);
          if (255 === ek) Gk = {
            num: kk.readBits(16),
            den: kk.readBits(16)
          };
          else {
            const kk = Rk[ek];
            kk && (Gk = kk)
          }
        }
        return kk.readBits(1) && kk.readBits(1), kk.readBits(1) && (kk.readBits(3), wk = kk.readBits(1), kk.readBits(1) && (Ck = kk.readBits(8), Xk = kk.readBits(8), Tk = kk.readBits(8))), kk.readBits(1) && ((0, Sk.Dc)(kk), (0, Sk.Dc)(kk)), kk.readBits(1), kk.readBits(1), kk.readBits(1), kk.readBits(1) && ((0, Sk.Dc)(kk), (0, Sk.Dc)(kk), (0, Sk.Dc)(kk), (0, Sk.Dc)(kk)), kk.readBits(1) && (kk.readBits(32), kk.readBits(32), kk.readBits(1) && (0, Sk.Dc)(kk), kk.readBits(1) && jk(kk, !0, ek)), kk.readBits(1) && (kk.readBits(1), kk.readBits(1), kk.readBits(1), ik = (0, Sk.Dc)(kk), (0, Sk.Dc)(kk), (0, Sk.Dc)(kk), (0, Sk.Dc)(kk), (0, Sk.Dc)(kk)), {
          pixelAspectRatio: Gk,
          colourPrimaries: Ck,
          transferCharacteristics: Xk,
          matrixCoefficients: Tk,
          fullRangeFlag: wk,
          minSpatialSegmentationIdc: ik
        }
      },
      jk = (kk, ek, Ck) => {
        let Xk = !1,
          Tk = !1,
          wk = !1;
        ek && (Xk = 1 === kk.readBits(1), Tk = 1 === kk.readBits(1), (Xk || Tk) && (wk = 1 === kk.readBits(1), wk && (kk.readBits(8), kk.readBits(5), kk.readBits(1), kk.readBits(5)), kk.readBits(4), kk.readBits(4), wk && kk.readBits(4), kk.readBits(5), kk.readBits(5), kk.readBits(5)));
        for (let ik = 0; ik <= Ck; ik++) {
          let ek = !0;
          1 === kk.readBits(1) || (ek = 1 === kk.readBits(1));
          let Ck = !1;
          ek ? (0, Sk.Dc)(kk) : Ck = 1 === kk.readBits(1);
          let ik = 1;
          if (!Ck) {
            ik = (0, Sk.Dc)(kk) + 1
          }
          Xk && Lk(kk, ik, wk), Tk && Lk(kk, ik, wk)
        }
      },
      Lk = (kk, ek, Ck) => {
        for (let Xk = 0; Xk < ek; Xk++)(0, Sk.Dc)(kk), (0, Sk.Dc)(kk), Ck && ((0, Sk.Dc)(kk), (0, Sk.Dc)(kk)), kk.readBits(1)
      },
      zk = kk => {
        const ek = [];
        ek.push(kk.configurationVersion), ek.push((3 & kk.generalProfileSpace) << 6 | (1 & kk.generalTierFlag) << 5 | 31 & kk.generalProfileIdc), ek.push(kk.generalProfileCompatibilityFlags >>> 24 & 255), ek.push(kk.generalProfileCompatibilityFlags >>> 16 & 255), ek.push(kk.generalProfileCompatibilityFlags >>> 8 & 255), ek.push(255 & kk.generalProfileCompatibilityFlags), ek.push(...kk.generalConstraintIndicatorFlags), ek.push(255 & kk.generalLevelIdc), ek.push(240 | kk.minSpatialSegmentationIdc >> 8 & 15), ek.push(255 & kk.minSpatialSegmentationIdc), ek.push(252 | 3 & kk.parallelismType), ek.push(252 | 3 & kk.chromaFormatIdc), ek.push(248 | 7 & kk.bitDepthLumaMinus8), ek.push(248 | 7 & kk.bitDepthChromaMinus8), ek.push(kk.avgFrameRate >> 8 & 255), ek.push(255 & kk.avgFrameRate), ek.push((3 & kk.constantFrameRate) << 6 | (7 & kk.numTemporalLayers) << 3 | (1 & kk.temporalIdNested) << 2 | 3 & kk.lengthSizeMinusOne), ek.push(255 & kk.arrays.length);
        for (const Ck of kk.arrays) {
          ek.push((1 & Ck.arrayCompleteness) << 7 | 63 & Ck.nalUnitType), ek.push(Ck.nalUnits.length >> 8 & 255), ek.push(255 & Ck.nalUnits.length);
          for (const kk of Ck.nalUnits) {
            ek.push(kk.length >> 8 & 255), ek.push(255 & kk.length);
            for (let Ck = 0; Ck < kk.length; Ck++) ek.push(kk[Ck])
          }
        }
        return new Uint8Array(ek)
      },
      hk = kk => {
        try {
          const ek = (0, Sk.rd)(kk);
          let Ck = 0;
          const Xk = ek.getUint8(Ck++),
            Tk = ek.getUint8(Ck++),
            wk = Tk >> 6 & 3,
            ik = Tk >> 5 & 1,
            Gk = 31 & Tk,
            Vk = ek.getUint32(Ck, !1);
          Ck += 4;
          const Yk = kk.subarray(Ck, Ck + 6);
          Ck += 6;
          const dk = ek.getUint8(Ck++),
            uk = (15 & ek.getUint8(Ck++)) << 8 | ek.getUint8(Ck++),
            Kk = 3 & ek.getUint8(Ck++),
            Qk = 3 & ek.getUint8(Ck++),
            Jk = 7 & ek.getUint8(Ck++),
            Pk = 7 & ek.getUint8(Ck++),
            xk = ek.getUint16(Ck, !1);
          Ck += 2;
          const ck = ek.getUint8(Ck++),
            Ak = ck >> 6 & 3,
            yk = ck >> 3 & 7,
            Uk = ck >> 2 & 1,
            Rk = 3 & ck,
            lk = ek.getUint8(Ck++),
            pk = [];
          for (let Sk = 0; Sk < lk; Sk++) {
            const Xk = ek.getUint8(Ck++),
              Sk = Xk >> 7 & 1,
              Tk = 63 & Xk,
              wk = ek.getUint16(Ck, !1);
            Ck += 2;
            const ik = [];
            for (let Gk = 0; Gk < wk; Gk++) {
              const Xk = ek.getUint16(Ck, !1);
              Ck += 2, ik.push(kk.subarray(Ck, Ck + Xk)), Ck += Xk
            }
            pk.push({
              arrayCompleteness: Sk,
              nalUnitType: Tk,
              nalUnits: ik
            })
          }
          return {
            configurationVersion: Xk,
            generalProfileSpace: wk,
            generalTierFlag: ik,
            generalProfileIdc: Gk,
            generalProfileCompatibilityFlags: Vk,
            generalConstraintIndicatorFlags: Yk,
            generalLevelIdc: dk,
            minSpatialSegmentationIdc: uk,
            parallelismType: Kk,
            chromaFormatIdc: Qk,
            bitDepthLumaMinus8: Jk,
            bitDepthChromaMinus8: Pk,
            avgFrameRate: xk,
            constantFrameRate: Ak,
            numTemporalLayers: yk,
            temporalIdNested: Uk,
            lengthSizeMinusOne: Rk,
            arrays: pk
          }
        } catch (ek) {
          return Tk.d._error("Error deserializing HEVC Decoder Configuration Record:", ek), null
        }
      };
    var Dk;
    ! function(kk) {
      kk[kk.audAllowed = 0] = "audAllowed", kk[kk.beforeFirstVcl = 1] = "beforeFirstVcl", kk[kk.afterFirstVcl = 2] = "afterFirstVcl", kk[kk.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", kk[kk.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(Dk || (Dk = {}));
    const Ek = {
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
      sk = kk => {
        const ek = new Yk.d(kk);
        if (2 !== ek.readBits(2)) return null;
        const Ck = ek.readBits(1),
          Tk = (ek.readBits(1) << 1) + Ck;
        3 === Tk && ek.skipBits(1);
        if (1 === ek.readBits(1)) return null;
        if (0 !== ek.readBits(1)) return null;
        ek.skipBits(2);
        if (4817730 !== ek.readBits(24)) return null;
        let wk = 8;
        if (Tk >= 2) {
          wk = ek.readBits(1) ? 12 : 10
        }
        const ik = ek.readBits(3);
        let Gk = 0,
          Vk = 0;
        if (7 !== ik) {
          if (Vk = ek.readBits(1), 1 === Tk || 3 === Tk) {
            const kk = ek.readBits(1),
              Ck = ek.readBits(1);
            Gk = kk || Ck ? kk && !Ck ? 2 : 1 : 3, ek.skipBits(1)
          } else Gk = 1
        } else Gk = 3, Vk = 1;
        const dk = (ek.readBits(16) + 1) * (ek.readBits(16) + 1);
        let uk = (0, Sk.ic)(Xk.n).level;
        for (const Sk of Xk.n)
          if (dk <= Sk.maxPictureSize) {
            uk = Sk.level;
            break
          } const Kk = Ek[ik];
        return {
          profile: Tk,
          level: uk,
          bitDepth: wk,
          chromaSubsampling: Gk,
          videoFullRangeFlag: Vk,
          colourPrimaries: Kk?.colourPrimaries ?? 2,
          transferCharacteristics: Kk?.transferCharacteristics ?? 2,
          matrixCoefficients: Kk?.matrixCoefficients ?? 2
        }
      },
      Ik = function*(kk) {
        const ek = new Yk.d(kk),
          Ck = () => {
            let kk = 0;
            for (let Ck = 0; Ck < 8; Ck++) {
              const Xk = ek.readAlignedByte();
              if (kk += (127 & Xk) * 2 ** (7 * Ck), !(128 & Xk)) break;
              if (7 === Ck && 128 & Xk) return null
            }
            return kk > 2 ** 32 - 1 ? null : kk
          };
        for (; ek.getBitsLeft() >= 8;) {
          ek.skipBits(1);
          const Xk = ek.readBits(4),
            Tk = ek.readBits(1),
            wk = ek.readBits(1);
          let ik;
          if (ek.skipBits(1), Tk && ek.skipBits(8), wk) {
            const kk = Ck();
            if (null === kk) return;
            ik = kk
          } else ik = Math.floor(ek.getBitsLeft() / 8);
          (0, Sk.K)(ek.pos % 8 === 0), yield {
            type: Xk,
            data: kk.subarray(ek.pos / 8, ek.pos / 8 + ik)
          }, ek.skipBits(8 * ik)
        }
      },
      tk = kk => {
        for (const {
            type: ek,
            data: Ck
          }
          of Ik(kk)) {
          if (1 !== ek) continue;
          const kk = new Yk.d(Ck),
            Xk = kk.readBits(3),
            Sk = (kk.readBits(1), kk.readBits(1));
          let Tk = 0,
            wk = 0,
            ik = 0;
          if (Sk) Tk = kk.readBits(5);
          else {
            let ek = 0;
            if (kk.readBits(1)) {
              kk.skipBits(32), kk.skipBits(32);
              if (kk.readBits(1)) {
                let ek = 0;
                for (; ek < 32 && !kk.readBits(1);) ek++;
                ek < 32 && kk.skipBits(ek)
              }
              ek = kk.readBits(1), ek && (ik = kk.readBits(5), kk.skipBits(32), kk.skipBits(5), kk.skipBits(5))
            }
            const Ck = kk.readBits(1),
              Xk = kk.readBits(5);
            for (let Sk = 0; Sk <= Xk; Sk++) {
              kk.skipBits(12);
              const Xk = kk.readBits(5);
              if (0 === Sk && (Tk = Xk), Xk > 7) {
                const ek = kk.readBits(1);
                0 === Sk && (wk = ek)
              }
              if (ek) {
                if (kk.readBits(1)) {
                  const ek = ik + 1;
                  kk.skipBits(ek), kk.skipBits(ek), kk.skipBits(1)
                }
              }
              if (Ck) {
                kk.readBits(1) && kk.skipBits(4)
              }
            }
          }
          const Gk = kk.readBits(4),
            Vk = kk.readBits(4),
            dk = Gk + 1;
          kk.skipBits(dk);
          const uk = Vk + 1;
          kk.skipBits(uk);
          let Kk = 0;
          if (Kk = Sk ? 0 : kk.readBits(1), Kk && (kk.skipBits(4), kk.skipBits(3)), kk.skipBits(1), kk.skipBits(1), kk.skipBits(1), !Sk) {
            kk.skipBits(1), kk.skipBits(1), kk.skipBits(1), kk.skipBits(1);
            const ek = kk.readBits(1);
            ek && (kk.skipBits(1), kk.skipBits(1));
            let Ck = 0;
            if (Ck = kk.readBits(1) ? 2 : kk.readBits(1), Ck > 0) {
              kk.readBits(1) || kk.skipBits(1)
            }
            ek && kk.skipBits(3)
          }
          kk.skipBits(1), kk.skipBits(1), kk.skipBits(1);
          const Qk = kk.readBits(1);
          let Jk = 8;
          if (2 === Xk && Qk) {
            Jk = kk.readBits(1) ? 12 : 10
          } else Xk <= 2 && (Jk = Qk ? 10 : 8);
          let Pk = 0;
          1 !== Xk && (Pk = kk.readBits(1));
          let xk = 2,
            ck = 2,
            Ak = 2;
          kk.readBits(1) && (xk = kk.readBits(8), ck = kk.readBits(8), Ak = kk.readBits(8));
          let yk = 0,
            Uk = 1,
            Rk = 1,
            lk = 0;
          return Pk ? yk = kk.readBits(1) : 1 === xk && 13 === ck && 0 === Ak ? (yk = 1, Uk = 0, Rk = 0) : (yk = kk.readBits(1), 0 === Xk ? (Uk = 1, Rk = 1) : 1 === Xk ? (Uk = 0, Rk = 0) : 12 === Jk ? (Uk = kk.readBits(1), Rk = Uk ? kk.readBits(1) : 0) : (Uk = 1, Rk = 0), Uk && Rk && (lk = kk.readBits(2))), {
            profile: Xk,
            level: Tk,
            tier: wk,
            bitDepth: Jk,
            monochrome: Pk,
            chromaSubsamplingX: Uk,
            chromaSubsamplingY: Rk,
            chromaSamplePosition: lk,
            videoFullRangeFlag: yk,
            colourPrimaries: xk,
            transferCharacteristics: ck,
            matrixCoefficients: Ak
          }
        }
        return null
      },
      Wk = kk => 2 !== kk.colourPrimaries || 2 !== kk.transferCharacteristics || 2 !== kk.matrixCoefficients,
      Hk = kk => {
        const ek = (0, Sk.rd)(kk),
          Ck = ek.getUint8(9),
          Xk = ek.getUint16(10, !0),
          Tk = ek.getUint32(12, !0),
          wk = ek.getInt16(16, !0),
          ik = ek.getUint8(18);
        let Gk = null;
        return ik && (Gk = kk.subarray(19, 21 + Ck)), {
          outputChannelCount: Ck,
          preSkip: Xk,
          inputSampleRate: Tk,
          outputGain: wk,
          channelMappingFamily: ik,
          channelMappingTable: Gk
        }
      },
      vk = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      mk = kk => {
        const ek = kk[0] >> 3,
          Ck = 3 & kk[0];
        let Xk;
        return Xk = 0 === Ck ? 1 : 1 === Ck || 2 === Ck ? 2 : 63 & kk[1], {
          durationInSamples: vk[ek] * Xk
        }
      },
      Ok = kk => {
        if (kk.length < 7) throw new Error("Setup header is too short.");
        if (5 !== kk[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...kk.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const ek = kk.length,
          Ck = new Uint8Array(ek);
        for (let Yk = 0; Yk < ek; Yk++) Ck[Yk] = kk[ek - 1 - Yk];
        const Xk = new Yk.d(Ck);
        let Sk = 0;
        for (; Xk.getBitsLeft() > 97;)
          if (1 === Xk.readBits(1)) {
            Sk = Xk.pos;
            break
          } if (0 === Sk) throw new Error("Invalid Setup header: framing bit not found.");
        let Tk = 0,
          wk = !1,
          ik = 0;
        for (; Xk.getBitsLeft() >= 97;) {
          const kk = Xk.pos,
            ek = Xk.readBits(8),
            Ck = Xk.readBits(16),
            Sk = Xk.readBits(16);
          if (ek > 63 || 0 !== Ck || 0 !== Sk) {
            Xk.pos = kk;
            break
          }
          if (Xk.skipBits(1), Tk++, Tk > 64) break;
          Xk.clone().readBits(6) + 1 === Tk && (wk = !0, ik = Tk)
        }
        if (!wk) throw new Error("Invalid Setup header: mode header not found.");
        if (ik > 63) throw new Error(`Unsupported mode count: ${ik}.`);
        const Gk = ik;
        Xk.pos = 0, Xk.skipBits(Sk);
        const Vk = Array(Gk).fill(0);
        for (let Yk = Gk - 1; Yk >= 0; Yk--) Xk.skipBits(40), Vk[Yk] = Xk.readBits(1);
        return {
          modeBlockflags: Vk
        }
      },
      gk = (kk, ek, Ck) => {
        switch (kk) {
          case "avc":
            for (const kk of ((kk, ek) => {
                if (ek.description) {
                  const Ck = 3 & (0, Sk.vd)(ek.description)[4];
                  return Kk(kk, Ck + 1)
                }
                return uk(kk)
              })(Ck, ek)) {
              const ek = Ck[kk.offset],
                Xk = Qk(ek);
              if (Xk >= Gk.NON_IDR_SLICE && Xk <= Gk.SLICE_DPC) return "delta";
              if (Xk === Gk.IDR) return "key";
              if (Xk === Gk.SEI && !(0, Sk.Ab)()) {
                const ek = Ck.subarray(kk.offset, kk.offset + kk.length),
                  Xk = Jk(ek);
                let Tk = 1;
                do {
                  let kk = 0;
                  for (;;) {
                    const ek = Xk[Tk++];
                    if (void 0 === ek) break;
                    if (kk += ek, ek < 255) break
                  }
                  let ek = 0;
                  for (;;) {
                    const kk = Xk[Tk++];
                    if (void 0 === kk) break;
                    if (ek += kk, kk < 255) break
                  }
                  if (kk === 6) {
                    const kk = new Yk.d(Xk);
                    kk.pos = 8 * Tk;
                    const ek = (0, Sk.Dc)(kk),
                      Ck = kk.readBits(1);
                    if (0 === ek && 1 === Ck) return "key"
                  }
                  Tk += ek
                } while (Tk < Xk.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const kk of nk(Ck, ek)) {
              const ek = fk(Ck[kk.offset]);
              if (ek < Vk.BLA_W_LP) return "delta";
              if (ek <= Vk.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & Ck[0]) ? "key" : "delta";
          case "vp9": {
            const kk = new Yk.d(Ck);
            if (2 !== kk.readBits(2)) return null;
            const ek = kk.readBits(1);
            3 === (kk.readBits(1) << 1) + ek && kk.skipBits(1);
            if (kk.readBits(1)) return null;
            return 0 === kk.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let kk = !1;
            for (const {
                type: ek,
                data: Xk
              }
              of Ik(Ck))
              if (1 === ek) {
                const ek = new Yk.d(Xk);
                ek.skipBits(4), kk = !!ek.readBits(1)
              } else if (3 === ek || 6 === ek || 7 === ek) {
              if (kk) return "key";
              const ek = new Yk.d(Xk);
              if (ek.readBits(1)) return null;
              return 0 === ek.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, Sk.J)(kk), (0, Sk.K)(!1)
        }
      };
    var Nk;
    ! function(kk) {
      kk[kk.STREAMINFO = 0] = "STREAMINFO", kk[kk.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", kk[kk.PICTURE = 6] = "PICTURE"
    }(Nk || (Nk = {}));
    const Bk = (kk, ek, Ck) => {
        const Xk = [kk],
          Tk = Sk.kd.encode(dk.c);
        let wk = new Uint8Array(4 + Tk.length),
          ik = new DataView(wk.buffer);
        ik.setUint32(0, Tk.length, !0), wk.set(Tk, 4), Xk.push(wk);
        const Gk = [],
          Vk = (kk, ek) => {
            const Ck = `${kk}=${ek}`,
              Tk = Sk.kd.encode(Ck);
            wk = new Uint8Array(4 + Tk.length), ik = new DataView(wk.buffer), ik.setUint32(0, Tk.length, !0), wk.set(Tk, 4), Xk.push(wk), Gk.push(kk)
          };
        for (const {
            key: dk,
            value: Jk
          }
          of(0, Sk.fc)(ek)) switch (dk) {
          case "title":
            Vk("TITLE", Jk);
            break;
          case "description":
            Vk("DESCRIPTION", Jk);
            break;
          case "artist":
            Vk("ARTIST", Jk);
            break;
          case "album":
            Vk("ALBUM", Jk);
            break;
          case "albumArtist":
            Vk("ALBUMARTIST", Jk);
            break;
          case "genre":
            Vk("GENRE", Jk);
            break;
          case "date":
            Vk("DATE", Jk.toISOString().slice(0, 10));
            break;
          case "comment":
            Vk("COMMENT", Jk);
            break;
          case "lyrics":
            Vk("LYRICS", Jk);
            break;
          case "trackNumber":
            Vk("TRACKNUMBER", Jk.toString());
            break;
          case "tracksTotal":
            Vk("TRACKTOTAL", Jk.toString());
            break;
          case "discNumber":
            Vk("DISCNUMBER", Jk.toString());
            break;
          case "discsTotal":
            Vk("DISCTOTAL", Jk.toString());
            break;
          case "beatsPerMinute":
            Vk("BPM", Jk.toString());
            break;
          case "images":
            if (!Ck) break;
            for (const kk of Jk) {
              const ek = "coverFront" === kk.kind ? 3 : "coverBack" === kk.kind ? 4 : 0,
                Ck = new Uint8Array(kk.mimeType.length);
              for (let Sk = 0; Sk < kk.mimeType.length; Sk++) Ck[Sk] = kk.mimeType.charCodeAt(Sk);
              const Xk = Sk.kd.encode(kk.description ?? ""),
                Tk = new Uint8Array(8 + Ck.length + 4 + Xk.length + 16 + 4 + kk.data.length),
                wk = (0, Sk.rd)(Tk);
              wk.setUint32(0, ek, !1), wk.setUint32(4, Ck.length, !1), Tk.set(Ck, 8), wk.setUint32(8 + Ck.length, Xk.length, !1), Tk.set(Xk, 12 + Ck.length), wk.setUint32(28 + Ck.length + Xk.length, kk.data.length, !1), Tk.set(kk.data, 32 + Ck.length + Xk.length);
              Vk("METADATA_BLOCK_PICTURE", (0, Sk.N)(Tk))
            }
            break;
          case "raw":
            break;
          default:
            (0, Sk.J)(dk)
        }
        if (ek.raw)
          for (const Sk in ek.raw) {
            const kk = ek.raw[Sk] ?? ek.raw[Sk.toLowerCase()];
            if ("vendor" !== Sk && null != kk && !Gk.includes(Sk))
              if ("string" === typeof kk) Vk(Sk, kk);
              else if (Array.isArray(kk)) {
              if (kk.every((kk => "string" === typeof kk)))
                for (const ek of kk) Vk(Sk, ek)
            }
          }
        const Yk = new Uint8Array(4);
        (0, Sk.rd)(Yk).setUint32(0, Gk.length, !0), Xk.splice(2, 0, Yk);
        const uk = Xk.reduce(((kk, ek) => kk + ek.length), 0),
          Kk = new Uint8Array(uk);
        let Qk = 0;
        for (const Sk of Xk) Kk.set(Sk, Qk), Qk += Sk.length;
        return Kk
      },
      Fk = kk => {
        if (kk.length < 7) return null;
        if (11 !== kk[0] || 119 !== kk[1]) return null;
        const ek = new Yk.d(kk);
        ek.skipBits(16), ek.skipBits(16);
        const Ck = ek.readBits(2);
        if (3 === Ck) return null;
        const Xk = ek.readBits(6),
          Sk = ek.readBits(5);
        if (Sk > 8) return null;
        const Tk = ek.readBits(3),
          wk = ek.readBits(3);
        0 !== (1 & wk) && 1 !== wk && ek.skipBits(2), 0 !== (4 & wk) && ek.skipBits(2), 2 === wk && ek.skipBits(2);
        return {
          fscod: Ck,
          bsid: Sk,
          bsmod: Tk,
          acmod: wk,
          lfeon: ek.readBits(1),
          bitRateCode: Math.floor(Xk / 2)
        }
      },
      ke = new Uint8Array([5, 4, 65, 67, 45, 51]),
      ee = new Uint8Array([5, 4, 69, 65, 67, 51]),
      Ce = [1, 2, 3, 6],
      Xe = kk => {
        if (kk.length < 6) return null;
        if (11 !== kk[0] || 119 !== kk[1]) return null;
        const ek = new Yk.d(kk);
        ek.skipBits(16);
        const Ck = ek.readBits(2);
        if (ek.skipBits(3), 0 !== Ck && 2 !== Ck) return null;
        const Xk = ek.readBits(11),
          Sk = ek.readBits(2);
        let Tk, Gk = 0;
        3 === Sk ? (Gk = ek.readBits(2), Tk = 3) : Tk = ek.readBits(2);
        const Vk = ek.readBits(3),
          dk = ek.readBits(1),
          uk = ek.readBits(5);
        if (uk < 11 || uk > 16) return null;
        const Kk = Ce[Tk];
        let Qk;
        Qk = Sk < 3 ? wk[Sk] / 1e3 : ik[Gk] / 1e3;
        return {
          dataRate: Math.round((Xk + 1) * Qk / (16 * Kk)),
          substreams: [{
            fscod: Sk,
            fscod2: Gk,
            bsid: uk,
            bsmod: 0,
            acmod: Vk,
            lfeon: dk,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      Se = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      oe = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      Te = [16, 16, 20, 20, 0, 24, 24, 0],
      we = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      ie = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      Ge = [32e3, 44100, 48e3, 0],
      Ve = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      Ye = [512, 1024, 2048, 4096],
      de = kk => {
        const ek = ue(kk),
          Ck = (0, Sk.rd)(kk);
        let Xk = ek ? 4 * Math.ceil(ek.frameSize / 4) : 0,
          Tk = null;
        for (; Xk + 4 <= kk.length && 1683496997 === Ck.getUint32(Xk);) {
          const ek = Ke(kk.subarray(Xk));
          if (!ek) break;
          Tk ??= ek, Xk += ek.frameSize
        }
        if (ek) return {
          frameSize: Tk ? Xk : ek.frameSize,
          sampleRate: ek.sampleRate,
          numberOfChannels: ek.numberOfChannels,
          sampleCount: ek.sampleCount,
          channelLayout: ek.channelLayout,
          pcmResolution: ek.pcmResolution,
          bitRate: ek.bitRate,
          core: ek,
          hasExtensions: null !== Tk
        };
        if (!Tk?.asset) return null;
        const {
          asset: wk
        } = Tk;
        return {
          frameSize: Xk,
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
      ue = kk => {
        if (kk.length < 18) return null;
        if (127 !== kk[0] || 254 !== kk[1] || 128 !== kk[2] || 1 !== kk[3]) return null;
        const ek = new Yk.d(kk);
        if (ek.skipBits(32), ek.skipBits(1), 31 !== ek.readBits(5)) return null;
        const Ck = ek.readBits(1),
          Xk = ek.readBits(7) + 1;
        if (Xk % 8 !== 0) return null;
        const Sk = ek.readBits(14) + 1;
        if (Sk < 96) return null;
        const Tk = ek.readBits(6);
        if (Tk >= we.length) return null;
        const wk = Se[ek.readBits(4)];
        if (0 === wk) return null;
        const ik = oe[ek.readBits(5)];
        if (0 !== ek.readBits(1)) return null;
        ek.skipBits(4), ek.skipBits(5);
        const Gk = ek.readBits(2);
        if (3 === Gk) return null;
        ek.skipBits(1), Ck && ek.skipBits(16), ek.skipBits(7);
        const Vk = Te[ek.readBits(3)];
        if (0 === Vk) return null;
        const dk = 0 !== Gk;
        return {
          frameSize: Sk,
          sampleRate: wk,
          numberOfChannels: we[Tk] + (dk ? 1 : 0),
          sampleCount: 32 * Xk,
          channelLayout: ie[Tk] | (dk ? 8 : 0),
          amode: Tk,
          lfePresent: dk,
          bitRate: ik,
          pcmResolution: Vk
        }
      },
      Ke = kk => {
        if (kk.length < 10) return null;
        if (100 !== kk[0] || 88 !== kk[1] || 32 !== kk[2] || 37 !== kk[3]) return null;
        const ek = new Yk.d(kk);
        ek.skipBits(32), ek.skipBits(8);
        const Ck = ek.readBits(2),
          Xk = ek.readBits(1),
          Tk = 8 + 4 * Xk,
          wk = 16 + 4 * Xk;
        ek.skipBits(Tk);
        const ik = ek.readBits(wk) + 1,
          Gk = {
            frameSize: ik,
            asset: null
          };
        if (!ek.readBits(1)) return Gk;
        const Vk = Ge[ek.readBits(2)],
          dk = 512 * (ek.readBits(3) + 1);
        ek.readBits(1) && ek.skipBits(36);
        const uk = ek.readBits(3) + 1,
          Kk = ek.readBits(3) + 1,
          Qk = [];
        for (let Sk = 0; Sk < uk; Sk++) Qk.push(ek.readBits(Ck + 1));
        for (const Yk of Qk) ek.skipBits(8 * (0, Sk.Ac)(Yk));
        if (ek.readBits(1)) {
          ek.skipBits(2);
          const kk = ek.readBits(2) + 1 << 2,
            Ck = ek.readBits(2) + 1;
          ek.skipBits(Ck * kk)
        }
        for (let Sk = 0; Sk < Kk; Sk++) ek.skipBits(wk);
        ek.skipBits(9), ek.skipBits(3), ek.readBits(1) && ek.skipBits(4), ek.readBits(1) && ek.skipBits(24), ek.readBits(1) && ek.skipBits(8 * (ek.readBits(10) + 1));
        const Jk = ek.readBits(5) + 1,
          Pk = Ve[ek.readBits(4)],
          xk = ek.readBits(8) + 1;
        let ck = 0;
        if (ek.readBits(1) && (xk > 2 && ek.skipBits(1), xk > 6 && ek.skipBits(1), ek.readBits(1))) {
          const kk = ek.readBits(2) + 1 << 2;
          ck = ek.readBits(kk)
        }
        return 0 === Vk || ek.getBitsLeft() < 0 ? Gk : {
          frameSize: ik,
          asset: {
            sampleRate: Pk,
            numberOfChannels: xk,
            sampleCount: Math.round(dk * Pk / Vk),
            channelLayout: ck,
            pcmResolution: Jk
          }
        }
      },
      Qe = kk => {
        const ek = new Uint8Array(20),
          Ck = (0, Sk.rd)(ek);
        Ck.setUint32(0, kk.sampleRate), Ck.setUint32(4, kk.bitRate), Ck.setUint32(8, kk.bitRate), ek[12] = kk.pcmResolution;
        const Xk = kk.core && !kk.hasExtensions ? 1 : 0,
          Tk = new Yk.d(ek);
        return Tk.seekToByte(13), Tk.writeBits(2, Math.max(Ye.indexOf(kk.sampleCount), 0)), Tk.writeBits(5, Xk), Tk.writeBits(1, kk.core?.lfePresent ? 1 : 0), Tk.writeBits(6, kk.core?.amode ?? 0), Tk.writeBits(14, kk.core ? kk.core.frameSize - 1 : 0), Tk.writeBits(1, 0), Tk.writeBits(3, 0), Tk.writeBits(16, kk.channelLayout), Tk.writeBits(1, 0), Tk.writeBits(1, 0), Tk.writeBits(1, 0), Tk.writeBits(5, 0), ek
      }
  },
  43640: (kk, ek, Ck) => {
    Ck.d(ek, {
      A: () => qk,
      D: () => ak,
      F: () => Zk,
      G: () => fk,
      H: () => Dk,
      I: () => Ek,
      M: () => zk,
      b: () => Gk,
      c: () => Yk,
      e: () => ik,
      g: () => pk,
      k: () => wk,
      l: () => Vk,
      m: () => Tk,
      n: () => uk,
      o: () => lk,
      r: () => Ak,
      u: () => Rk,
      w: () => Uk,
      z: () => yk
    });
    var Xk = Ck(43648),
      Sk = Ck(43617);
    const Tk = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      wk = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      ik = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      Gk = [...ik, ...wk],
      Vk = ["webvtt"],
      Yk = [{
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
      dk = [{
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
      uk = [{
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
      Kk = [{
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
      Qk = ".01.01.01.01.00",
      Jk = ".0.110.01.01.01.0",
      Pk = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      xk = ["dtsc", "dtsh", "dtsl", "dtse"],
      ck = [{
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
      Ak = (kk, ek, Ck, Xk, Tk) => {
        if ("avc" === kk) {
          const kk = 100,
            Tk = Math.ceil(ek / 16) * Math.ceil(Ck / 16),
            wk = Yk.find((kk => Tk <= kk.maxMacroblocks && Xk <= kk.maxBitrate)) ?? (0, Sk.ic)(Yk),
            ik = wk ? wk.level : 0;
          return `avc1.${kk.toString(16).padStart(2,"0")}${"00"}${ik.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === kk) {
          const kk = "",
            Tk = 1,
            wk = "6",
            ik = ek * Ck,
            Gk = dk.find((kk => ik <= kk.maxPictureSize && Xk <= kk.maxBitrate)) ?? (0, Sk.ic)(dk),
            Vk = "B0";
          return `hev1.${kk}${Tk}.${wk}.${Gk.tier}${Gk.level}.${Vk}`
        }
        if ("vp8" === kk) return "vp8";
        if ("vp9" === kk) {
          const kk = ek * Ck,
            Tk = "08";
          return `vp09.${"00"}.${(uk.find((ek=>kk<=ek.maxPictureSize&&Xk<=ek.maxBitrate))??(0,Sk.ic)(uk)).level.toString().padStart(2,"0")}.${Tk}`
        }
        if ("av1" === kk) {
          const kk = 0,
            Tk = ek * Ck,
            wk = Kk.find((kk => Tk <= kk.maxPictureSize && Xk <= kk.maxBitrate)) ?? (0, Sk.ic)(Kk),
            ik = "08";
          return `av01.${kk}.${wk.level.toString().padStart(2,"0")}${wk.tier}.${ik}`
        }
        if ("prores" === kk) {
          const kk = 2073600,
            Sk = Math.pow(ek * Ck / kk, .95),
            wk = ck.filter((kk => kk.alpha === Tk));
          let ik = wk[0].fourCc,
            Gk = 1 / 0;
          for (const {
              fourCc: ek,
              bitrate: Ck
            }
            of wk) {
            const kk = Math.abs(Ck * Sk - Xk);
            kk < Gk && (Gk = kk, ik = ek)
          }
          return ik
        }
        throw (0, Sk.J)(kk), new TypeError(`Unhandled codec '${String(kk)}'.`)
      },
      yk = kk => {
        const ek = kk.split(".");
        return [1, 1, Number(ek[1]), 2, 1, Number(ek[2]), 3, 1, Number(ek[3]), 4, 1, ek[4] ? Number(ek[4]) : 1]
      },
      Uk = kk => {
        const ek = kk.split("."),
          Ck = Number(ek[1]),
          Xk = ek[2],
          Sk = (Ck << 5) + Number(Xk.slice(0, -1)),
          Tk = "H" === Xk.slice(-1) ? 1 : 0,
          wk = Number(ek[3]);
        return [129, Sk, (Tk << 7) + ((8 === wk ? 0 : 1) << 6) + ((12 === wk ? 1 : 0) << 5) + ((ek[4] ? Number(ek[4]) : 0) << 4) + ((ek[5] ? Number(ek[5][0]) : 1) << 3) + ((ek[5] ? Number(ek[5][1]) : 1) << 2) + (ek[5] ? Number(ek[5][2]) : 0), 0]
      },
      Rk = kk => {
        const {
          codec: ek,
          codecDescription: Ck,
          colorSpace: Tk,
          avcCodecInfo: wk,
          hevcCodecInfo: ik,
          vp9CodecInfo: Gk,
          av1CodecInfo: Vk,
          proresFormat: Yk
        } = kk;
        if ("avc" === ek) {
          if ((0, Sk.K)(null !== kk.avcType), wk) {
            const ek = new Uint8Array([wk.avcProfileIndication, wk.profileCompatibility, wk.avcLevelIndication]);
            return `avc${kk.avcType}.${(0,Sk.Q)(ek)}`
          }
          if (!Ck || Ck.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${kk.avcType}.${(0,Sk.Q)(Ck.subarray(1,4))}`
        }
        if ("hevc" === ek) {
          let kk, ek, Xk, Tk, wk, Gk;
          if (ik) kk = ik.generalProfileSpace, ek = ik.generalProfileIdc, Xk = (0, Sk.Jc)(ik.generalProfileCompatibilityFlags), Tk = ik.generalTierFlag, wk = ik.generalLevelIdc, Gk = [...ik.generalConstraintIndicatorFlags];
          else {
            if (!Ck || Ck.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const ik = (0, Sk.rd)(Ck),
              Vk = ik.getUint8(1);
            kk = Vk >> 6 & 3, ek = 31 & Vk, Xk = (0, Sk.Jc)(ik.getUint32(2)), Tk = Vk >> 5 & 1, wk = ik.getUint8(12), Gk = [];
            for (let kk = 0; kk < 6; kk++) Gk.push(ik.getUint8(6 + kk))
          }
          let Vk = "hev1.";
          for (Vk += ["", "A", "B", "C"][kk] + ek, Vk += ".", Vk += Xk.toString(16).toUpperCase(), Vk += ".", Vk += 0 === Tk ? "L" : "H", Vk += wk; Gk.length > 0 && 0 === Gk[Gk.length - 1];) Gk.pop();
          return Gk.length > 0 && (Vk += ".", Vk += Gk.map((kk => kk.toString(16).toUpperCase())).join(".")), Vk
        }
        if ("vp8" === ek) return "vp8";
        if ("vp9" === ek) {
          if (!Gk) {
            const ek = kk.width * kk.height;
            let Ck = (0, Sk.ic)(uk).level;
            for (const kk of uk)
              if (ek <= kk.maxPictureSize) {
                Ck = kk.level;
                break
              } return `vp09.00.${Ck.toString().padStart(2,"0")}.08`
          }
          let ek = `vp09.${Gk.profile.toString().padStart(2,"0")}.${Gk.level.toString().padStart(2,"0")}.${Gk.bitDepth.toString().padStart(2,"0")}.${Gk.chromaSubsampling.toString().padStart(2,"0")}`;
          return ek += `.${Gk.colourPrimaries.toString().padStart(2,"0")}.${Gk.transferCharacteristics.toString().padStart(2,"0")}.${Gk.matrixCoefficients.toString().padStart(2,"0")}.${Gk.videoFullRangeFlag.toString().padStart(2,"0")}`, ek.endsWith(Qk) && (ek = ek.slice(0, -15)), ek
        }
        if ("av1" === ek) {
          if (!Vk) {
            const ek = kk.width * kk.height;
            let Ck = (0, Sk.ic)(uk).level;
            for (const kk of uk)
              if (ek <= kk.maxPictureSize) {
                Ck = kk.level;
                break
              } return `av01.0.${Ck.toString().padStart(2,"0")}M.08`
          }
          const ek = Vk.profile,
            Ck = Vk.level.toString().padStart(2, "0"),
            wk = Vk.tier ? "H" : "M",
            ik = Vk.bitDepth.toString().padStart(2, "0"),
            Gk = Vk.monochrome ? "1" : "0",
            Yk = 100 * Vk.chromaSubsamplingX + 10 * Vk.chromaSubsamplingY + 1 * (Vk.chromaSubsamplingX && Vk.chromaSubsamplingY ? Vk.chromaSamplePosition : 0);
          let dk, Kk, Qk, Pk;
          (0, Xk.s)(Vk) ? (dk = Vk.colourPrimaries, Kk = Vk.transferCharacteristics, Qk = Vk.matrixCoefficients, Pk = Vk.videoFullRangeFlag) : (dk = Tk?.primaries ? Sk.h[Tk.primaries] : 1, Kk = Tk?.transfer ? Sk.B[Tk.transfer] : 1, Qk = Tk?.matrix ? Sk.q[Tk.matrix] : 1, Pk = Tk?.fullRange ? 1 : 0);
          let xk = `av01.${ek}.${Ck}${wk}.${ik}`;
          return xk += `.${Gk}.${Yk.toString().padStart(3,"0")}`, xk += `.${dk.toString().padStart(2,"0")}`, xk += `.${Kk.toString().padStart(2,"0")}`, xk += `.${Qk.toString().padStart(2,"0")}`, xk += `.${Pk}`, xk.endsWith(Jk) && (xk = xk.slice(0, -17)), xk
        }
        if ("prores" === ek) return Yk ?? "apch";
        throw null !== ek && (0, Sk.J)(ek), new TypeError(`Unhandled codec '${ek}'.`)
      },
      lk = (kk, ek, Ck) => {
        if ("aac" === kk) return ek >= 2 && Ck <= 24e3 ? "mp4a.40.29" : Ck <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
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
      pk = 48e3,
      nk = /^pcm-([usf])(\d+)(be)?$/,
      fk = kk => {
        if ((0, Sk.K)(wk.includes(kk)), "ulaw" === kk) return {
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
        const ek = nk.exec(kk);
        let Ck;
        (0, Sk.K)(ek), Ck = "u" === ek[1] ? "unsigned" : "s" === ek[1] ? "signed" : "float";
        return {
          dataType: Ck,
          sampleSize: Number(ek[2]) / 8,
          littleEndian: "be" !== ek[3],
          silentValue: "pcm-u8" === kk ? 128 : 0
        }
      },
      Zk = kk => kk.startsWith("avc1") || kk.startsWith("avc3") ? "avc" : kk.startsWith("hev1") || kk.startsWith("hvc1") ? "hevc" : "vp8" === kk ? "vp8" : kk.startsWith("vp09") ? "vp9" : kk.startsWith("av01") ? "av1" : Pk.includes(kk) ? "prores" : "mp3" === kk || "mp4a.69" === kk || "mp4a.6B" === kk || "mp4a.6b" === kk || "mp4a.40.34" === kk ? "mp3" : kk.startsWith("mp4a.40.") || "mp4a.67" === kk ? "aac" : "opus" === kk || "Opus" === kk ? "opus" : "vorbis" === kk ? "vorbis" : "flac" === kk ? "flac" : "ac-3" === kk || "ac3" === kk ? "ac3" : "ec-3" === kk || "eac3" === kk ? "eac3" : xk.includes(kk) ? "dts" : "ulaw" === kk ? "ulaw" : "alaw" === kk ? "alaw" : nk.test(kk) ? kk : "webvtt" === kk ? "webvtt" : null,
      ak = kk => "avc" === kk ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === kk ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      qk = kk => "aac" === kk ? {
        aac: {
          format: "aac"
        }
      } : "opus" === kk ? {
        opus: {
          format: "opus"
        }
      } : {},
      bk = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...Pk],
      rk = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      Mk = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      jk = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      Lk = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      zk = (kk, ek) => {
        if (!kk) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof kk) throw new TypeError("Video chunk metadata must be an object.");
        if (!kk.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof kk.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof kk.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!bk.some((ek => kk.decoderConfig.codec.startsWith(ek)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(kk.decoderConfig.codedWidth) || kk.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(kk.decoderConfig.codedHeight) || kk.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== kk.decoderConfig.displayAspectWidth && (!Number.isInteger(kk.decoderConfig.displayAspectWidth) || kk.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== kk.decoderConfig.displayAspectHeight && (!Number.isInteger(kk.decoderConfig.displayAspectHeight) || kk.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== kk.decoderConfig.displayAspectWidth !== (void 0 !== kk.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== kk.decoderConfig.description && !(0, Sk.wb)(kk.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== kk.decoderConfig.colorSpace) {
          const {
            colorSpace: ek
          } = kk.decoderConfig;
          if ("object" !== typeof ek) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const Ck = Object.keys(Sk.h);
          if (null != ek.primaries && !Ck.includes(ek.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${Ck.join(", ")}.`);
          const Xk = Object.keys(Sk.B);
          if (null != ek.transfer && !Xk.includes(ek.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${Xk.join(", ")}.`);
          const Tk = Object.keys(Sk.q);
          if (null != ek.matrix && !Tk.includes(ek.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${Tk.join(", ")}.`);
          if (null != ek.fullRange && "boolean" !== typeof ek.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (kk.decoderConfig.codec.startsWith("avc1") || kk.decoderConfig.codec.startsWith("avc3")) {
          if (!rk.test(kk.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (kk.decoderConfig.codec.startsWith("hev1") || kk.decoderConfig.codec.startsWith("hvc1")) {
          if (!Mk.test(kk.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (kk.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== kk.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (kk.decoderConfig.codec.startsWith("vp09")) {
          if (!jk.test(kk.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (kk.decoderConfig.codec.startsWith("av01")) {
          if (!Lk.test(kk.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (Pk.some((ek => kk.decoderConfig.codec.startsWith(ek))) && !Pk.some((ek => kk.decoderConfig.codec === ek))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Pk.join(", ")}.`);
        if (null !== ek && Zk(kk.decoderConfig.codec) !== ek) throw new TypeError(`Video chunk metadata decoder configuration codec string '${kk.decoderConfig.codec}' does not fit to the track codec '${ek}'.`)
      },
      hk = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      Dk = (kk, ek) => {
        if (!kk) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof kk) throw new TypeError("Audio chunk metadata must be an object.");
        if (!kk.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof kk.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof kk.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!hk.some((ek => kk.decoderConfig.codec.startsWith(ek)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(kk.decoderConfig.sampleRate) || kk.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(kk.decoderConfig.numberOfChannels) || kk.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== kk.decoderConfig.description && !(0, Sk.wb)(kk.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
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
          const ek = 42;
          if (!kk.decoderConfig.description || kk.decoderConfig.description.byteLength < ek) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (kk.decoderConfig.codec.startsWith("ac-3") || kk.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== kk.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (kk.decoderConfig.codec.startsWith("ec-3") || kk.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== kk.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (kk.decoderConfig.codec.startsWith("dts")) {
          if (!xk.includes(kk.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${xk.join(", ")}.`)
        } else if ((kk.decoderConfig.codec.startsWith("pcm") || kk.decoderConfig.codec.startsWith("ulaw") || kk.decoderConfig.codec.startsWith("alaw")) && !wk.includes(kk.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${wk.join(", ")}).`);
        if (null !== ek && Zk(kk.decoderConfig.codec) !== ek) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${kk.decoderConfig.codec}' does not fit to the track codec '${ek}'.`)
      },
      Ek = kk => {
        if (!kk) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof kk) throw new TypeError("Subtitle metadata must be an object.");
        if (!kk.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof kk.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof kk.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  43694: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => uk,
      f: () => dk,
      i: () => xk,
      l: () => Gk,
      m: () => ck,
      n: () => Vk,
      p: () => wk
    });
    var Xk = Ck(43640),
      Sk = Ck(43617),
      Tk = Ck(43699);
    new Map, new Map;
    const wk = kk => {
        if (!kk || "object" !== typeof kk) throw new TypeError("Encoding config must be an object.");
        if (!Xk.m.includes(kk.codec)) throw new TypeError(`Invalid video codec '${kk.codec}'. Must be one of: ${Xk.m.join(", ")}.`);
        const ek = kk.bitrate;
        if (void 0 === kk.quality && void 0 === ek) throw new TypeError("config.quality must be provided.");
        if (void 0 !== kk.quality && void 0 !== ek) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== kk.quality && !(kk.quality instanceof uk)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== ek && !(ek instanceof uk) && (!Number.isInteger(ek) || ek <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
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
          if (void 0 !== kk.transform.crop && (0, Tk.o)(kk.transform.crop, "config.transform."), void 0 !== kk.transform.process && "function" !== typeof kk.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== kk.transform.frameRate && (!Number.isFinite(kk.transform.frameRate) || kk.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== kk.transform.force && "boolean" !== typeof kk.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== kk.onEncodedPacket && "function" !== typeof kk.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== kk.onEncoderConfig && "function" !== typeof kk.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== kk.onEncodedSample && "function" !== typeof kk.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        ik(kk.codec, kk)
      },
      ik = (kk, ek) => {
        if (!ek || "object" !== typeof ek) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== ek.alpha && !["discard", "keep"].includes(ek.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const Ck = ek.bitrateMode;
        if (void 0 !== Ck && !["constant", "variable"].includes(Ck)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== ek.latencyMode && !["quality", "realtime"].includes(ek.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== ek.fullCodecString && "string" !== typeof ek.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== ek.fullCodecString && (0, Xk.F)(ek.fullCodecString) !== kk) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${kk}).`);
        if (void 0 !== ek.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(ek.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== ek.scalabilityMode && "string" !== typeof ek.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== ek.contentHint && "string" !== typeof ek.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      Gk = kk => {
        const ek = kk.bitrateMode,
          Ck = kk.quality._toVideoRateControl(kk.codec, kk.width, kk.height, ek),
          Tk = (ek, Ck, Sk) => ({
            codec: kk.fullCodecString ?? (0, Xk.r)(kk.codec, kk.width, kk.height, Sk, "keep" === kk.alpha),
            width: kk.width,
            height: kk.height,
            displayWidth: kk.squarePixelWidth,
            displayHeight: kk.squarePixelHeight,
            bitrate: ek,
            bitrateMode: Ck,
            alpha: kk.alpha ?? "discard",
            framerate: kk.framerate,
            latencyMode: kk.latencyMode,
            hardwareAcceleration: kk.hardwareAcceleration,
            scalabilityMode: kk.scalabilityMode,
            contentHint: kk.contentHint,
            ...(0, Xk.D)(kk.codec)
          }),
          wk = [];
        return null !== Ck.quantizer && wk.push({
          config: Tk(void 0, "quantizer", Ck.bitrate),
          quantizer: Ck.quantizer
        }), "quantizer" !== Ck.bitrateMode && wk.push({
          config: Tk(Ck.bitrate, Ck.bitrateMode, Ck.bitrate),
          quantizer: null
        }), (0, Sk.K)(wk.length > 0), wk
      },
      Vk = kk => {
        if (!kk || "object" !== typeof kk) throw new TypeError("Encoding config must be an object.");
        if (!Xk.b.includes(kk.codec)) throw new TypeError(`Invalid audio codec '${kk.codec}'. Must be one of: ${Xk.b.join(", ")}.`);
        const ek = kk.bitrate;
        if (void 0 === kk.quality && void 0 === ek && !Xk.k.includes(kk.codec) && "flac" !== kk.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== kk.quality && void 0 !== ek) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== kk.quality && !(kk.quality instanceof uk)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== ek && !(ek instanceof uk) && (!Number.isInteger(ek) || ek <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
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
        Yk(kk.codec, kk)
      },
      Yk = (kk, ek) => {
        if (!ek || "object" !== typeof ek) throw new TypeError("Encoding options must be an object.");
        const Ck = ek.bitrateMode;
        if (void 0 !== Ck && !["constant", "variable"].includes(Ck)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== ek.fullCodecString && "string" !== typeof ek.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== ek.fullCodecString && (0, Xk.F)(ek.fullCodecString) !== kk) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${kk}).`)
      },
      dk = kk => {
        const ek = kk.bitrateMode;
        return {
          codec: kk.fullCodecString ?? (0, Xk.o)(kk.codec, kk.numberOfChannels, kk.sampleRate),
          numberOfChannels: kk.numberOfChannels,
          sampleRate: kk.sampleRate,
          bitrate: kk.quality?._toAudioBitrate(kk.codec),
          bitrateMode: kk.quality?._bitrateMode ?? ek,
          ...(0, Xk.A)(kk.codec)
        }
      };
    class uk {
      constructor(kk) {
        if ("number" !== typeof kk && "string" !== typeof kk || (kk = {
            quality: kk
          }), !kk || "object" !== typeof kk) throw new TypeError("options must be an object.");
        if (void 0 !== kk.bitrateMode && !["constant", "variable"].includes(kk.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in kk) {
          if ("string" === typeof kk.quality ? !(kk.quality in Kk) : "number" !== typeof kk.quality || Number.isNaN(kk.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== kk.preferBitrate && "boolean" !== typeof kk.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in kk || "quantizer" in kk) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof kk.quality ? Kk[kk.quality] : kk.quality, this._preferBitrate = kk.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== kk.bitrate && (!Number.isInteger(kk.bitrate) || kk.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== kk.quantizer && (!Number.isInteger(kk.quantizer) || kk.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === kk.bitrate && void 0 === kk.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in kk) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = kk.bitrate, this._quantizer = kk.quantizer
        }
        this._bitrateMode = kk.bitrateMode
      }
      _toVideoRateControl(kk, ek, Ck, Xk) {
        const Tk = Qk[kk];
        let wk, ik = null,
          Gk = this._bitrateMode ?? Xk ?? "variable";
        if (void 0 !== this._quantizer) {
          if (Tk)
            if (this._quantizer < Tk.min || this._quantizer > Tk.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${kk}'; must be between ${Tk.min} and ${Tk.max}.`)
            } else ik = this._quantizer, void 0 === this._bitrate && (Gk = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${kk}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && Tk && !this._preferBitrate && ((0, Sk.K)(void 0 !== this._quality), ik = (0, Sk.W)(Math.round((0, Sk.lc)(Tk.worst, Tk.best, this._quality)), Tk.min, Tk.max));
        if (void 0 !== this._bitrate) wk = this._bitrate;
        else {
          let Xk = this._quality;
          void 0 === Xk && ((0, Sk.K)(null !== ik && Tk), Xk = (0, Sk.W)((ik - Tk.worst) / (Tk.best - Tk.worst), 0, 1)), wk = Pk(kk, ek, Ck, Jk(Xk))
        }
        return {
          quantizer: ik,
          bitrate: wk,
          bitrateMode: Gk
        }
      }
      _toVideoBitrate(kk, ek, Ck) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, Sk.K)(void 0 !== this._quality), Pk(kk, ek, Ck, Jk(this._quality)))
      }
      _toAudioBitrate(kk) {
        if (Xk.k.includes(kk) || "flac" === kk) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const ek = Jk(this._quality),
          Ck = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [kk];
        if (!Ck) throw new Error(`Unhandled codec: ${kk}`);
        let Sk = Ck * ek;
        if ("aac" === kk) {
          Sk = [96e3, 128e3, 16e4, 192e3].reduce(((kk, ek) => Math.abs(ek - Sk) < Math.abs(kk - Sk) ? ek : kk))
        } else if ("opus" === kk || "vorbis" === kk) Sk = Math.max(6e3, Sk);
        else if ("mp3" === kk) {
          Sk = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((kk, ek) => Math.abs(ek - Sk) < Math.abs(kk - Sk) ? ek : kk))
        }
        return 1e3 * Math.round(Sk / 1e3)
      }
    }
    const Kk = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      Qk = {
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
      Jk = kk => .3 * Math.exp(2.5538 * kk),
      Pk = (kk, ek, Ck, Xk) => {
        const Sk = ek * Ck,
          Tk = 3e6,
          wk = Tk * Math.pow(Sk / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [kk] * Xk;
        return 1e3 * Math.ceil(wk / 1e3)
      },
      xk = (kk, ek) => "avc" === kk ? {
        avc: {
          quantizer: ek
        }
      } : "hevc" === kk ? {
        hevc: {
          quantizer: ek
        }
      } : "vp9" === kk ? {
        vp9: {
          quantizer: ek
        }
      } : "av1" === kk ? {
        av1: {
          quantizer: ek
        }
      } : void(0, Sk.K)(!1),
      ck = (kk, ek) => void 0 !== kk ? kk : void 0 !== ek ? ek instanceof uk ? ek : new uk({
        bitrate: ek
      }) : void 0
  },
  43652: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Tk
    });
    var Xk, Sk = Ck(43617);
    ! function(kk) {
      kk[kk.Silent = 0] = "Silent", kk[kk.Errors = 1] = "Errors", kk[kk.Warnings = 2] = "Warnings", kk[kk.Info = 3] = "Info"
    }(Xk || (Xk = {}));
    class Tk {
      constructor() {}
      static get level() {
        return Tk._level
      }
      static set level(kk) {
        if (kk !== Xk.Silent && kk !== Xk.Errors && kk !== Xk.Warnings && kk !== Xk.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        Tk._level = kk
      }
      static get _emitter() {
        return Tk._emitterInstance ??= new Sk.k
      }
      static on(kk, ek, Ck) {
        return Tk._emitter.on(kk, ek, Ck)
      }
      static _error() {
        for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
        Tk._emitter._emit("error", ek), Tk._level >= Xk.Errors && console.error(...ek)
      }
      static _warn() {
        for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
        Tk._emitter._emit("warn", ek), Tk._level >= Xk.Warnings && console.warn(...ek)
      }
      static _info() {
        for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
        Tk._emitter._emit("info", ek), Tk._level >= Xk.Info && console.info(...ek)
      }
    }
    Tk._level = Xk.Info, Tk._emitterInstance = null
  },
  43705: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Vk,
      h: () => Yk,
      l: () => Gk,
      n: () => dk,
      r: () => wk
    });
    Ck(43627);
    var Xk = Ck(43640);
    Ck(43617), Ck(43665);
    var Sk = Ck(43691);
    Ck(43699), Ck(43694);
    Ck(43648), Ck(43652), "function" === typeof SuppressedError && SuppressedError;
    class Tk {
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
    class wk extends Tk {
      constructor(kk) {
        if (super(), !Xk.m.includes(kk)) throw new TypeError(`Invalid video codec '${kk}'. Must be one of: ${Xk.m.join(", ")}.`);
        this._codec = kk
      }
    }
    const ik = (kk, ek) => {
      if (kk.metadata.hasOnlyKeyPackets && "key" !== ek.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class Gk extends wk {
      constructor(kk) {
        super(kk)
      }
      add(kk, ek) {
        if (!(kk instanceof Sk.d)) throw new TypeError("packet must be an EncodedPacket.");
        if (kk.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== ek && (!ek || "object" !== typeof ek)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), ik(this._connectedTrack, kk), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, kk, ek)
      }
    }
    class Vk extends Tk {
      constructor(kk) {
        if (super(), !Xk.b.includes(kk)) throw new TypeError(`Invalid audio codec '${kk}'. Must be one of: ${Xk.b.join(", ")}.`);
        this._codec = kk
      }
    }
    class Yk extends Vk {
      constructor(kk) {
        super(kk)
      }
      add(kk, ek) {
        if (!(kk instanceof Sk.d)) throw new TypeError("packet must be an EncodedPacket.");
        if (kk.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== ek && (!ek || "object" !== typeof ek)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, kk, ek)
      }
    }
    class dk extends Tk {
      constructor(kk) {
        if (super(), !Xk.l.includes(kk)) throw new TypeError(`Invalid subtitle codec '${kk}'. Must be one of: ${Xk.l.join(", ")}.`);
        this._codec = kk
      }
    }
  },
  43619: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Tk,
      i: () => Gk,
      l: () => Sk,
      p: () => ik,
      s: () => wk,
      t: () => Vk
    });
    var Xk = Ck(43617);
    class Sk {
      constructor(kk, ek) {
        if (this.data = kk, this.mimeType = ek, !(kk instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof ek) throw new TypeError("mimeType must be a string.")
      }
    }
    class Tk {
      constructor(kk, ek, Ck, Xk) {
        if (this.data = kk, this.mimeType = ek, this.name = Ck, this.description = Xk, !(kk instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== ek && "string" !== typeof ek) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== Ck && "string" !== typeof Ck) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== Xk && "string" !== typeof Xk) throw new TypeError("description, when provided, must be a string.")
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
          for (const ek of kk.images) {
            if (!ek || "object" !== typeof ek) throw new TypeError("Each image in tags.images must be an object.");
            if (!(ek.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof ek.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(ek.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== kk.comment && "string" !== typeof kk.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== kk.raw) {
          if (!kk.raw || "object" !== typeof kk.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const ek of Object.values(kk.raw))
            if (null !== ek && "string" !== typeof ek && (!Array.isArray(ek) || !ek.every((kk => "string" === typeof kk))) && !(ek instanceof Uint8Array) && !(ek instanceof Sk) && !(ek instanceof Tk) && !(0, Xk.Tb)(ek)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      ik = kk => void 0 === kk.title && void 0 === kk.description && void 0 === kk.artist && void 0 === kk.album && void 0 === kk.albumArtist && void 0 === kk.trackNumber && void 0 === kk.tracksTotal && void 0 === kk.discNumber && void 0 === kk.discsTotal && void 0 === kk.genre && void 0 === kk.beatsPerMinute && void 0 === kk.date && void 0 === kk.lyrics && (!kk.images || 0 === kk.images.length) && void 0 === kk.comment && (void 0 === kk.raw || 0 === Object.keys(kk.raw).length),
      Gk = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      Vk = kk => {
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
  43617: (kk, ek, Ck) => {
    function Xk(kk) {
      if (!kk) throw new Error("Assertion failed.")
    }
    Ck.d(ek, {
      $b: () => Ge,
      $c: () => vk,
      Ab: () => ue,
      Ac: () => Ce,
      B: () => bk,
      Bc: () => Ek,
      Bd: () => ae,
      C: () => nk,
      Cb: () => Qe,
      D: () => Nk,
      Dc: () => Ak,
      Ed: () => Ee,
      F: () => fe,
      G: () => ne,
      Gb: () => Ye,
      Gc: () => yk,
      Gd: () => Uk,
      J: () => Ik,
      Jb: () => Se,
      Jc: () => hk,
      K: () => Xk,
      Kc: () => dk,
      M: () => Dk,
      Mc: () => Fk,
      N: () => ye,
      Nb: () => ak,
      Pb: () => ck,
      Pc: () => Bk,
      Q: () => zk,
      Rb: () => le,
      S: () => Gk,
      Tb: () => te,
      Tc: () => Kk,
      W: () => mk,
      Wb: () => Pe,
      Xc: () => he,
      Y: () => De,
      Yc: () => Hk,
      Zb: () => xk,
      _: () => xe,
      ab: () => Mk,
      bb: () => Jk,
      cc: () => pe,
      d: () => Lk,
      db: () => Te,
      dd: () => Wk,
      eb: () => Vk,
      fc: () => ce,
      gd: () => Ze,
      h: () => qk,
      hd: () => fk,
      i: () => we,
      ib: () => sk,
      ic: () => Pk,
      k: () => Ie,
      kd: () => Zk,
      lc: () => Ok,
      mb: () => ke,
      n: () => ik,
      nc: () => Ke,
      nd: () => se,
      pb: () => tk,
      q: () => rk,
      qc: () => gk,
      rd: () => lk,
      sb: () => ee,
      u: () => Tk,
      uc: () => Qk,
      vb: () => Ae,
      vd: () => Rk,
      wb: () => jk,
      xc: () => wk,
      y: () => oe,
      yd: () => Ue,
      zc: () => Re
    });
    const Sk = Math.PI / 180,
      Tk = 180 / Math.PI,
      wk = kk => {
        const ek = (kk % 360 + 360) % 360;
        if (0 === ek || 90 === ek || 180 === ek || 270 === ek) return ek;
        throw new Error(`Invalid rotation ${kk}.`)
      },
      ik = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      Gk = (kk, ek, Ck) => {
        const [Xk, Sk, , Tk, wk] = kk, ik = Math.abs(Xk) * ek + Math.abs(Tk) * Ck, Gk = Math.abs(Sk) * ek + Math.abs(wk) * Ck;
        return Qk(Qk(uk(-ek / 2, -Ck / 2), kk), uk(ik / 2, Gk / 2))
      },
      Vk = kk => {
        const [ek, Ck] = kk, Xk = Math.atan2(Ck, Yk(kk) ? -ek : ek);
        return wk(Bk(Xk * Tk, 90))
      },
      Yk = kk => {
        const [ek, Ck, , Xk, Sk] = kk;
        return ek * Sk - Ck * Xk < 0
      },
      dk = kk => {
        const ek = kk * Sk,
          Ck = Math.round(Math.cos(ek)),
          Xk = Math.round(Math.sin(ek));
        return [Ck, Xk, 0, -Xk, Ck, 0, 0, 0, 1]
      },
      uk = (kk, ek) => [1, 0, 0, 0, 1, 0, kk, ek, 1],
      Kk = (kk, ek) => [kk, 0, 0, 0, ek, 0, 0, 0, 1],
      Qk = (kk, ek) => {
        const Ck = new Array(9);
        for (let Xk = 0; Xk < 3; Xk++)
          for (let Sk = 0; Sk < 3; Sk++) Ck[3 * Xk + Sk] = kk[3 * Xk] * ek[Sk] + kk[3 * Xk + 1] * ek[3 + Sk] + kk[3 * Xk + 2] * ek[6 + Sk];
        return Ck
      },
      Jk = (kk, ek, Ck, Xk) => ({
        rotation: wk(kk + (ek ? -Ck : Ck)),
        flip: ek !== Xk
      }),
      Pk = kk => kk && kk[kk.length - 1],
      xk = kk => kk >= 0 && kk < 2 ** 32,
      ck = kk => kk >= -(2 ** 31) && kk < 2 ** 31,
      Ak = kk => {
        let ek = 0;
        for (; 0 === kk.readBits(1) && ek < 32;) ek++;
        if (ek >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << ek) - 1 + kk.readBits(ek)
      },
      yk = kk => {
        const ek = Ak(kk);
        return 0 === (1 & ek) ? -(ek >> 1) : ek + 1 >> 1
      },
      Uk = (kk, ek, Ck, Xk) => {
        for (let Sk = ek; Sk < Ck; Sk++) {
          const ek = Math.floor(Sk / 8);
          let Tk = kk[ek];
          const wk = 7 - (7 & Sk);
          Tk &= ~(1 << wk), Tk |= (Xk & 1 << Ck - Sk - 1) >> Ck - Sk - 1 << wk, kk[ek] = Tk
        }
      },
      Rk = kk => kk.constructor === Uint8Array ? kk : ArrayBuffer.isView(kk) ? new Uint8Array(kk.buffer, kk.byteOffset, kk.byteLength) : new Uint8Array(kk),
      lk = kk => kk.constructor === DataView ? kk : ArrayBuffer.isView(kk) ? new DataView(kk.buffer, kk.byteOffset, kk.byteLength) : new DataView(kk),
      pk = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const ek = new Uint8Array(3 * kk.length);
          let Ck = 0;
          for (let Xk = 0; Xk < kk.length; Xk++) {
            let Sk = kk.charCodeAt(Xk);
            if (Sk < 128) ek[Ck++] = Sk;
            else if (Sk < 2048) ek[Ck++] = 192 | Sk >> 6, ek[Ck++] = 128 | 63 & Sk;
            else if (Sk < 55296 || Sk > 57343) ek[Ck++] = 224 | Sk >> 12, ek[Ck++] = 128 | Sk >> 6 & 63, ek[Ck++] = 128 | 63 & Sk;
            else {
              const Tk = Xk + 1 < kk.length ? kk.charCodeAt(Xk + 1) : 0;
              Sk < 56320 && Tk >= 56320 && Tk <= 57343 ? (Sk = 65536 + (Sk - 55296 << 10) + (Tk - 56320), Xk++, ek[Ck++] = 240 | Sk >> 18, ek[Ck++] = 128 | Sk >> 12 & 63, ek[Ck++] = 128 | Sk >> 6 & 63, ek[Ck++] = 128 | 63 & Sk) : (ek[Ck++] = 239, ek[Ck++] = 191, ek[Ck++] = 189)
            }
          }
          return ek.slice(0, Ck)
        }
      },
      nk = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const ek = kk.trim().toLowerCase();
          if ("utf-8" === ek || "utf8" === ek || "unicode-1-1-utf-8" === ek) this.encoding = "utf-8";
          else if ("utf-16le" === ek || "utf-16" === ek) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== ek) throw new RangeError(`The encoding label provided ('${kk}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(kk) {
          const ek = kk ? Rk(kk) : new Uint8Array(0),
            Ck = [];
          if ("utf-8" === this.encoding) {
            let kk = ek.length >= 3 && 239 === ek[0] && 187 === ek[1] && 191 === ek[2] ? 3 : 0;
            for (; kk < ek.length;) {
              const Xk = ek[kk];
              if (Xk < 128) {
                Ck.push(Xk), kk++;
                continue
              }
              let Sk, Tk;
              if (Xk >= 194 && Xk < 224) Sk = 1, Tk = 31 & Xk;
              else if (Xk >= 224 && Xk < 240) Sk = 2, Tk = 15 & Xk;
              else {
                if (!(Xk >= 240 && Xk < 245)) {
                  Ck.push(65533), kk++;
                  continue
                }
                Sk = 3, Tk = 7 & Xk
              }
              let wk = 224 === Xk ? 160 : 240 === Xk ? 144 : 128,
                ik = 237 === Xk ? 159 : 244 === Xk ? 143 : 191,
                Gk = 1;
              for (; Gk <= Sk; Gk++) {
                const Ck = kk + Gk < ek.length ? ek[kk + Gk] : 0;
                if (Ck < wk || Ck > ik) break;
                Tk = Tk << 6 | 63 & Ck, wk = 128, ik = 191
              }
              kk += Gk, Gk <= Sk ? Ck.push(65533) : Tk >= 65536 ? (Tk -= 65536, Ck.push(55296 | Tk >> 10, 56320 | 1023 & Tk)) : Ck.push(Tk)
            }
          } else {
            const kk = "utf-16le" === this.encoding,
              Xk = kk ? 255 : 254,
              Sk = kk ? 254 : 255;
            let Tk = ek.length >= 2 && ek[0] === Xk && ek[1] === Sk ? 2 : 0;
            for (; Tk + 1 < ek.length;) {
              const Xk = kk ? ek[Tk] | ek[Tk + 1] << 8 : ek[Tk] << 8 | ek[Tk + 1];
              if (Tk += 2, Xk >= 55296 && Xk <= 56319) {
                const Sk = Tk + 1 < ek.length ? kk ? ek[Tk] | ek[Tk + 1] << 8 : ek[Tk] << 8 | ek[Tk + 1] : -1;
                Sk >= 56320 && Sk <= 57343 ? (Ck.push(Xk, Sk), Tk += 2) : Ck.push(65533)
              } else Xk >= 56320 && Xk <= 57343 ? Ck.push(65533) : Ck.push(Xk)
            }
            Tk < ek.length && Ck.push(65533)
          }
          let Xk = "";
          for (let Sk = 0; Sk < Ck.length; Sk += 8192) Xk += String.fromCharCode(...Ck.slice(Sk, Sk + 8192));
          return Xk
        }
      },
      fk = new nk,
      Zk = new pk,
      ak = kk => {
        for (let ek = 0; ek < kk.length; ek++) {
          if (kk.charCodeAt(ek) > 255) return !1
        }
        return !0
      },
      qk = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      bk = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      rk = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      Mk = kk => !kk || null == kk.primaries && null == kk.transfer && null == kk.matrix && null == kk.fullRange,
      jk = kk => kk instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && kk instanceof SharedArrayBuffer || ArrayBuffer.isView(kk);
    class Lk {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let kk;
        const ek = new Promise((ek => {
            let Ck = !1;
            kk = () => {
              Ck || (ek(), this.pending--, Ck = !0)
            }
          })),
          Ck = this.currentPromise;
        return this.currentPromise = ek, this.pending++, await Ck, kk
      }
    }
    const zk = kk => [...kk].map((kk => kk.toString(16).padStart(2, "0"))).join(""),
      hk = kk => (kk = (kk = (kk = (kk = (kk = kk >> 1 & 1431655765 | (1431655765 & kk) << 1) >> 2 & 858993459 | (858993459 & kk) << 2) >> 4 & 252645135 | (252645135 & kk) << 4) >> 8 & 16711935 | (16711935 & kk) << 8) >> 16 & 65535 | (65535 & kk) << 16) >>> 0,
      Dk = (kk, ek, Ck) => {
        let Xk = 0,
          Sk = kk.length - 1,
          Tk = -1;
        for (; Xk <= Sk;) {
          const wk = Xk + (Sk - Xk + 1) / 2 | 0;
          Ck(kk[wk]) <= ek ? (Tk = wk, Xk = wk + 1) : Sk = wk - 1
        }
        return Tk
      },
      Ek = () => {
        let kk, ek;
        return {
          promise: new Promise(((Ck, Xk) => {
            kk = Ck, ek = Xk
          })),
          resolve: kk,
          reject: ek
        }
      },
      sk = (kk, ek) => {
        for (let Ck = kk.length - 1; Ck >= 0; Ck--)
          if (ek(kk[Ck])) return Ck;
        return -1
      },
      Ik = kk => {
        throw new Error(`Unexpected value: ${kk}`)
      },
      tk = (kk, ek, Ck) => {
        const Xk = kk.getUint8(ek),
          Sk = kk.getUint8(ek + 1),
          Tk = kk.getUint8(ek + 2);
        return Ck ? Xk | Sk << 8 | Tk << 16 : Xk << 16 | Sk << 8 | Tk
      },
      Wk = (kk, ek, Ck, Xk) => {
        Ck >>>= 0, Ck &= 16777215, Xk ? (kk.setUint8(ek, 255 & Ck), kk.setUint8(ek + 1, Ck >>> 8 & 255), kk.setUint8(ek + 2, Ck >>> 16 & 255)) : (kk.setUint8(ek, Ck >>> 16 & 255), kk.setUint8(ek + 1, Ck >>> 8 & 255), kk.setUint8(ek + 2, 255 & Ck))
      },
      Hk = (kk, ek, Ck, Xk) => {
        (Ck = mk(Ck, -8388608, 8388607)) < 0 && (Ck = Ck + 16777216 & 16777215), Wk(kk, ek, Ck, Xk)
      },
      vk = (kk, ek, Ck, Xk) => {
        Xk ? (kk.setUint32(ek + 0, Ck, !0), kk.setInt32(ek + 4, Math.floor(Ck / 2 ** 32), !0)) : (kk.setInt32(ek + 0, Math.floor(Ck / 2 ** 32), !0), kk.setUint32(ek + 4, Ck, !0))
      },
      mk = (kk, ek, Ck) => Math.max(ek, Math.min(Ck, kk)),
      Ok = (kk, ek, Ck) => kk + (ek - kk) * Ck,
      gk = (kk, ek) => kk - Math.floor(kk / ek) * ek,
      Nk = "und",
      Bk = (kk, ek) => Math.round(kk / ek) * ek,
      Fk = (kk, ek) => Math.round(kk * ek) / ek,
      ke = (kk, ek) => Math.floor(kk * ek) / ek,
      ee = kk => {
        let ek = 0;
        for (; kk;) ek++, kk >>= 1;
        return ek
      },
      Ce = kk => {
        let ek = 0;
        for (; 0 !== kk;) kk &= kk - 1, ek++;
        return ek
      },
      Xe = /^[a-z]{3}$/,
      Se = kk => Xe.test(kk),
      oe = 1e6 * (1 + Number.EPSILON),
      Te = (kk, ek) => {
        const Ck = kk < 0 ? -1 : 1;
        let Xk = 0,
          Sk = 1,
          Tk = 1,
          wk = 0,
          ik = kk = Math.abs(kk);
        for (;;) {
          const kk = Math.floor(ik),
            Gk = kk * Tk + Xk,
            Vk = kk * wk + Sk;
          if (Vk > ek) return {
            num: Ck * Tk,
            den: wk
          };
          if (Xk = Tk, Sk = wk, Tk = Gk, wk = Vk, ik = 1 / (ik - kk), !isFinite(ik)) break
        }
        return {
          num: Ck * Tk,
          den: wk
        }
      };
    class we {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(kk) {
        return this.currentPromise = this.currentPromise.then(kk)
      }
    }
    let ie = null;
    const Ge = () => null !== ie ? ie : ie = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let Ve = null;
    const Ye = () => null !== Ve ? Ve : Ve = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let de = null;
    const ue = () => null !== de ? de : de = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const Ke = kk => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${kk} is not available in this environment.` : `${kk} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      Qe = kk => kk instanceof DOMException && "QuotaExceededError" === kk.name && /reclaimed/i.test(kk.message),
      Je = (async () => {})().constructor,
      Pe = kk => kk instanceof Je || kk instanceof Promise || "function" === typeof kk?.then,
      xe = (kk, ek) => -1 !== kk ? kk : ek,
      ce = function*(kk) {
        for (const ek in kk) {
          const Ck = kk[ek];
          void 0 !== Ck && (yield {
            key: ek,
            value: Ck
          })
        }
      },
      Ae = kk => {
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
      ye = kk => {
        let ek = "";
        for (let Ck = 0; Ck < kk.length; Ck++) ek += String.fromCharCode(kk[Ck]);
        return btoa(ek)
      },
      Ue = (kk, ek) => {
        if (kk.length !== ek.length) return !1;
        for (let Ck = 0; Ck < kk.length; Ck++)
          if (kk[Ck] !== ek[Ck]) return !1;
        return !0
      },
      Re = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      le = kk => "number" === typeof kk && !Number.isNaN(kk),
      pe = (kk, ek) => {
        if (ek.includes("://")) return ek;
        if (kk.includes("://")) {
          const ek = kk.indexOf("?"); - 1 !== ek && (kk = kk.slice(0, ek))
        }
        let Ck;
        if (ek.startsWith("/")) {
          const Xk = kk.indexOf("://");
          if (-1 === Xk) Ck = ek;
          else {
            const Sk = kk.indexOf("/", Xk + 3);
            Ck = -1 === Sk ? kk + ek : kk.slice(0, Sk) + ek
          }
        } else {
          const Xk = kk.lastIndexOf("/");
          Ck = -1 === Xk ? ek : kk.slice(0, Xk + 1) + ek
        }
        let Xk = "";
        const Sk = Ck.indexOf("://");
        if (-1 !== Sk) {
          const kk = Ck.indexOf("/", Sk + 3); - 1 !== kk && (Xk = Ck.slice(0, kk), Ck = Ck.slice(kk))
        }
        const Tk = Ck.split("/"),
          wk = [];
        for (const ik of Tk) ".." === ik ? wk.pop() : "." !== ik && wk.push(ik);
        return Xk + wk.join("/")
      },
      ne = (kk, ek) => {
        let Ck = -1,
          Xk = 1 / 0;
        for (let Sk = 0; Sk < kk.length; Sk++) {
          const Tk = ek(kk[Sk]);
          Tk < Xk && (Xk = Tk, Ck = Sk)
        }
        return Ck
      },
      fe = (kk, ek) => {
        let Ck = -1,
          Xk = -1 / 0;
        for (let Sk = 0; Sk < kk.length; Sk++) {
          const Tk = ek(kk[Sk]);
          Tk > Xk && (Xk = Tk, Ck = Sk)
        }
        return Ck
      },
      Ze = kk => {
        Xk(Number.isInteger(kk.num)), Xk(Number.isInteger(kk.den)), Xk(0 !== kk.den);
        let ek = Math.abs(kk.num),
          Ck = Math.abs(kk.den);
        for (; 0 !== Ck;) {
          const kk = ek % Ck;
          ek = Ck, Ck = kk
        }
        const Sk = ek || 1;
        return {
          num: kk.num / Sk,
          den: kk.den / Sk
        }
      },
      ae = (kk, ek) => {
        if ("object" !== typeof kk || !kk) throw new TypeError(`${ek} must be an object.`);
        if (!Number.isInteger(kk.left) || kk.left < 0) throw new TypeError(`${ek}.left must be a non-negative integer.`);
        if (!Number.isInteger(kk.top) || kk.top < 0) throw new TypeError(`${ek}.top must be a non-negative integer.`);
        if (!Number.isInteger(kk.width) || kk.width < 0) throw new TypeError(`${ek}.width must be a non-negative integer.`);
        if (!Number.isInteger(kk.height) || kk.height < 0) throw new TypeError(`${ek}.height must be a non-negative integer.`)
      };
    let qe, be = 1;
    const re = new Map,
      Me = new Map,
      je = () => "undefined" === typeof window,
      Le = () => {
        const kk = new Map,
          ek = new Map;
        self.onmessage = Ck => {
          const Xk = Ck.data;
          switch (Xk.type) {
            case "set-timeout": {
              const ek = setTimeout((() => {
                kk.delete(Xk.timerId), self.postMessage({
                  type: "fire",
                  timerId: Xk.timerId
                })
              }), Xk.delay);
              kk.set(Xk.timerId, ek)
            }
            break;
            case "set-interval": {
              const kk = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: Xk.timerId
                })
              }), Xk.delay);
              ek.set(Xk.timerId, kk)
            }
            break;
            case "clear-timeout": {
              const ek = kk.get(Xk.timerId);
              void 0 !== ek && (clearTimeout(ek), kk.delete(Xk.timerId))
            }
            break;
            case "clear-interval": {
              const kk = ek.get(Xk.timerId);
              void 0 !== kk && (clearInterval(kk), ek.delete(Xk.timerId))
            }
          }
        }
      },
      ze = () => {
        if (qe) return qe;
        const kk = `(${Le.toString()})();`,
          ek = URL.createObjectURL(new Blob([kk], {
            type: "text/javascript"
          }));
        return qe = new Worker(ek), URL.revokeObjectURL(ek), qe.onmessage = kk => {
          const ek = kk.data,
            Ck = re.get(ek.timerId);
          if (Ck) return re.delete(ek.timerId), void Ck();
          const Xk = Me.get(ek.timerId);
          Xk && Xk()
        }, qe
      },
      he = (kk, ek) => {
        if (je()) return {
          id: setInterval(kk, ek)
        };
        const Ck = be++;
        return Me.set(Ck, (() => {
          kk()
        })), ze().postMessage({
          type: "set-interval",
          timerId: Ck,
          delay: ek
        }), {
          id: Ck
        }
      },
      De = kk => {
        je() ? clearInterval(kk.id) : (Xk("number" === typeof kk.id), Me.delete(kk.id), ze().postMessage({
          type: "clear-interval",
          timerId: kk.id
        }))
      },
      Ee = kk => new Promise((ek => setTimeout(ek, kk))),
      se = kk => Array.isArray(kk) ? kk : [kk];
    class Ie {
      constructor() {
        this._listeners = new Map
      }
      on(kk, ek, Ck) {
        this._listeners.has(kk) || this._listeners.set(kk, new Set);
        const Xk = {
          fn: ek,
          once: Ck?.once ?? !1
        };
        return this._listeners.get(kk).add(Xk), () => {
          this._listeners.get(kk)?.delete(Xk)
        }
      }
      _emit() {
        for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
        const [Xk, Sk] = ek, Tk = this._listeners.get(Xk);
        if (Tk)
          for (const ik of Tk) {
            try {
              ik.fn(Sk)
            } catch (wk) {
              console.error(wk)
            }
            ik.once && Tk.delete(ik)
          }
      }
    }
    const te = kk => null !== kk && "object" === typeof kk && Object.getPrototypeOf(kk) === Object.prototype && Object.values(kk).every((kk => "string" === typeof kk))
  },
  43625: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => zC,
      d: () => hC,
      h: () => LC,
      k: () => MC,
      n: () => EC
    });
    var Xk = Ck(43627),
      Sk = Ck(43640);
    var Tk;
    ! function(kk) {
      kk[kk.FrameCount = 1] = "FrameCount", kk[kk.FileSize = 2] = "FileSize", kk[kk.Toc = 4] = "Toc"
    }(Tk || (Tk = {}));
    var wk = Ck(43652),
      ik = Ck(43617);
    class Gk {
      constructor(kk, ek, Ck, Xk, Sk) {
        this.bytes = kk, this.view = ek, this.offset = Ck, this.start = Xk, this.end = Sk, this.bufferPos = Xk - Ck
      }
      static tempFromBytes(kk) {
        return new Gk(kk, (0, ik.rd)(kk), 0, 0, kk.length)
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
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - kk;
        if (kk < this.start || kk + ek > this.end) throw new RangeError("Slicing outside of original slice.");
        return new Gk(this.bytes, this.view, this.offset, kk, kk + ek)
      }
    }
    const Vk = (kk, ek) => {
        if (kk.filePos < kk.start || kk.filePos + ek > kk.end) throw new RangeError(`Tried reading [${kk.filePos}, ${kk.filePos+ek}), but slice is [${kk.start}, ${kk.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      Yk = (kk, ek) => {
        Vk(kk, ek);
        const Ck = kk.bytes.subarray(kk.bufferPos, kk.bufferPos + ek);
        return kk.bufferPos += ek, Ck
      };
    var dk, uk;
    ! function(kk) {
      kk[kk.Unsynchronisation = 128] = "Unsynchronisation", kk[kk.ExtendedHeader = 64] = "ExtendedHeader", kk[kk.ExperimentalIndicator = 32] = "ExperimentalIndicator", kk[kk.Footer = 16] = "Footer"
    }(dk || (dk = {})),
    function(kk) {
      kk[kk.ISO_8859_1 = 0] = "ISO_8859_1", kk[kk.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", kk[kk.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", kk[kk.UTF_8 = 3] = "UTF_8"
    }(uk || (uk = {}));
    var Kk = Ck(43619);
    class Qk {
      constructor(kk) {
        this.mutex = new ik.d, this.trackTimestampInfo = new WeakMap, this.output = kk
      }
      onTrackClose(kk) {}
      validateTimestamp(kk, ek, Ck) {
        let Xk = this.trackTimestampInfo.get(kk);
        if (Xk) {
          if (Ck && (Xk.maxTimestampBeforeLastKeyPacket = Xk.maxTimestamp), null !== Xk.maxTimestampBeforeLastKeyPacket && ek < Xk.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${ek}s, but largest timestamp is ${Xk.maxTimestampBeforeLastKeyPacket}s.`);
          Xk.maxTimestamp = Math.max(Xk.maxTimestamp, ek)
        } else {
          if (!Ck) throw new Error("First packet must be a key packet.");
          Xk = {
            maxTimestamp: ek,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(kk, Xk)
        }
      }
    }
    var Jk = Ck(43648),
      Pk = Ck(43632);
    var xk = Ck(43665),
      ck = Ck(43658);
    class Ak {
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
        for (let ek = 0; ek < kk.length; ek++) this.helperView.setUint8(ek % 8, kk.charCodeAt(ek)), ek % 8 === 7 && this.writer.write(this.helper);
        kk.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, kk.length % 8))
      }
      writeBox(kk) {
        if (this.offsets.set(kk, this.writer.getPos()), kk.contents && !kk.children) this.writeBoxHeader(kk, kk.size ?? kk.contents.byteLength + 8), this.writer.write(kk.contents);
        else {
          const ek = this.writer.getPos();
          if (this.writeBoxHeader(kk, 0), kk.contents && this.writer.write(kk.contents), kk.children)
            for (const Sk of kk.children) Sk && this.writeBox(Sk);
          const Ck = this.writer.getPos(),
            Xk = kk.size ?? Ck - ek;
          this.writer.seek(ek), this.writeBoxHeader(kk, Xk), this.writer.seek(Ck)
        }
      }
      writeBoxHeader(kk, ek) {
        this.writeU32(kk.largeSize ? 1 : ek), this.writeAscii(kk.type), kk.largeSize && this.writeU64(ek)
      }
      measureBoxHeader(kk) {
        return 8 + (kk.largeSize ? 8 : 0)
      }
      patchBox(kk) {
        const ek = this.offsets.get(kk);
        (0, ik.K)(void 0 !== ek);
        const Ck = this.writer.getPos();
        this.writer.seek(ek), this.writeBox(kk), this.writer.seek(Ck)
      }
      measureBox(kk) {
        if (kk.contents && !kk.children) {
          return this.measureBoxHeader(kk) + kk.contents.byteLength
        } {
          let ek = this.measureBoxHeader(kk);
          if (kk.contents && (ek += kk.contents.byteLength), kk.children)
            for (const Ck of kk.children) Ck && (ek += this.measureBox(Ck));
          return ek
        }
      }
    }
    const yk = new Uint8Array(8),
      Uk = new DataView(yk.buffer),
      Rk = kk => [(kk % 256 + 256) % 256],
      lk = kk => (Uk.setUint16(0, kk, !1), [yk[0], yk[1]]),
      pk = kk => (Uk.setInt16(0, kk, !1), [yk[0], yk[1]]),
      nk = kk => (Uk.setUint32(0, kk, !1), [yk[1], yk[2], yk[3]]),
      fk = kk => (Uk.setUint32(0, kk, !1), [yk[0], yk[1], yk[2], yk[3]]),
      Zk = kk => (Uk.setInt32(0, kk, !1), [yk[0], yk[1], yk[2], yk[3]]),
      ak = kk => (Uk.setUint32(0, Math.floor(kk / 2 ** 32), !1), Uk.setUint32(4, kk, !1), [yk[0], yk[1], yk[2], yk[3], yk[4], yk[5], yk[6], yk[7]]),
      qk = kk => (Uk.setInt32(0, Math.floor(kk / 2 ** 32), !1), Uk.setUint32(4, kk, !1), [yk[0], yk[1], yk[2], yk[3], yk[4], yk[5], yk[6], yk[7]]),
      bk = kk => (Uk.setInt16(0, 256 * kk, !1), [yk[0], yk[1]]),
      rk = kk => (Uk.setInt32(0, 65536 * kk, !1), [yk[0], yk[1], yk[2], yk[3]]),
      Mk = kk => (Uk.setInt32(0, 2 ** 30 * kk, !1), [yk[0], yk[1], yk[2], yk[3]]),
      jk = (kk, ek) => {
        const Ck = [];
        let Xk = kk;
        do {
          let kk = 127 & Xk;
          Xk >>= 7, Ck.length > 0 && (kk |= 128), Ck.push(kk), void 0 !== ek && ek--
        } while (Xk > 0 || ek);
        return Ck.reverse()
      },
      Lk = function(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ck = Array(kk.length).fill(null).map(((ek, Ck) => kk.charCodeAt(Ck)));
        return ek && Ck.push(0), Ck
      },
      zk = kk => [rk(kk[0]), rk(kk[1]), Mk(kk[2]), rk(kk[3]), rk(kk[4]), Mk(kk[5]), rk(kk[6]), rk(kk[7]), Mk(kk[8])],
      hk = (kk, ek, Ck) => ({
        type: kk,
        contents: ek && new Uint8Array(ek.flat(10)),
        children: Ck
      }),
      Dk = (kk, ek, Ck, Xk, Sk) => hk(kk, [Rk(ek), nk(Ck), Xk ?? []], Sk),
      Ek = () => hk("styp", [Lk("iso5"), fk(0), Lk("iso5"), Lk("iso6"), Lk("mp41"), Lk("cmfc"), Lk("dash")]),
      sk = (kk, ek) => {
        const Ck = Math.max(0, kk.minWrittenTimestamp);
        let Xk = Math.max(0, kk.maxWrittenEndTimestamp - Ck);
        return Number.isFinite(Xk) || (Xk = 0), Dk("sidx", 1, 0, [fk(1), fk(YC), ak(uC(Ck, YC)), ak(0), lk(0), lk(1), fk(2147483647 & ek), fk(uC(Xk, YC)), fk(0)])
      },
      Ik = kk => ({
        type: "mdat",
        largeSize: kk
      }),
      tk = kk => hk("moov", void 0, [Wk(kk.creationTime, kk.trackDatas), ...kk.trackDatas.map((ek => Hk(ek, kk.creationTime))), kk.isFragmented ? be(kk.trackDatas) : null, ve(kk)]),
      Wk = (kk, ek) => {
        const Ck = Math.max(0, ...ek.map((kk => Math.max(0, uC(KC(kk), YC) + uC(kk.startTimestampOffset ?? 0, YC))))),
          Xk = Math.max(0, ...ek.map((kk => kk.track.id))) + 1,
          Sk = !(0, ik.Zb)(kk) || !(0, ik.Zb)(Ck),
          Tk = Sk ? ak : fk;
        return Dk("mvhd", +Sk, 0, [Tk(kk), Tk(kk), fk(YC), Tk(Ck), rk(1), bk(1), Array(10).fill(0), zk(ik.n), Array(24).fill(0), fk(Xk)])
      },
      Hk = (kk, ek) => {
        const Ck = dC(kk),
          Xk = null !== kk.startTimestampOffset && 0 !== kk.startTimestampOffset;
        return hk("trak", void 0, [vk(kk, ek), Xk ? mk(kk) : null, Ok(kk, ek), void 0 !== Ck.name ? hk("udta", void 0, [hk("name", [...ik.kd.encode(Ck.name)])]) : null])
      },
      vk = (kk, ek) => {
        const Ck = Math.max(0, uC(KC(kk), YC) + uC(kk.startTimestampOffset ?? 0, YC)),
          Xk = !(0, ik.Zb)(ek) || !(0, ik.Zb)(Ck),
          Sk = Xk ? ak : fk;
        let Tk;
        if ("video" === kk.type && kk.track.metadata.transformationMatrix) Tk = kk.track.metadata.transformationMatrix;
        else if ("video" === kk.type) {
          const {
            rotation: ek,
            flip: Ck
          } = kk.track.metadata, Xk = (0, ik.uc)((0, ik.Kc)(ek ?? 0), (0, ik.Tc)(Ck ? -1 : 1, 1));
          Tk = (0, ik.S)(Xk, kk.info.width, kk.info.height)
        } else Tk = ik.n;
        let wk = 2;
        !1 !== kk.track.metadata.disposition?.default && (wk |= 1);
        const Gk = "video" === kk.type ? 0 : "audio" === kk.type ? 1 : "subtitle" === kk.type ? 2 : (0, ik.J)(kk);
        return Dk("tkhd", +Xk, wk, [Sk(ek), Sk(ek), fk(kk.track.id), fk(0), Sk(Ck), Array(8).fill(0), lk(0), lk(Gk), bk("audio" === kk.type ? 1 : 0), lk(0), zk(Tk), rk("video" === kk.type ? kk.info.width : 0), rk("video" === kk.type ? kk.info.height : 0)])
      },
      mk = kk => {
        const ek = kk.startTimestampOffset;
        if ((0, ik.K)(null !== ek), ek > 0) {
          const Ck = uC(ek, YC),
            Xk = uC(KC(kk), YC),
            Sk = !(0, ik.Zb)(Ck) || !(0, ik.Zb)(Xk),
            Tk = Sk ? ak : fk,
            wk = Sk ? qk : Zk;
          return hk("edts", void 0, [Dk("elst", Sk ? 1 : 0, 0, [fk(2), Tk(Ck), wk(-1), rk(1), Tk(Xk), wk(0), rk(1)])])
        } {
          const Ck = uC(-ek, kk.timescale),
            Xk = Math.max(0, uC(KC(kk), YC) + uC(ek, YC)),
            Sk = !(0, ik.Pb)(Ck) || !(0, ik.Zb)(Xk),
            Tk = Sk ? ak : fk,
            wk = Sk ? qk : Zk;
          return hk("edts", void 0, [Dk("elst", Sk ? 1 : 0, 0, [fk(1), Tk(Xk), wk(Ck), rk(1)])])
        }
      },
      Ok = (kk, ek) => hk("mdia", void 0, [gk(kk, ek), Fk(!0, Nk[kk.type], Bk[kk.type]), ke(kk)]),
      gk = (kk, ek) => {
        const Ck = uC(KC(kk), kk.timescale),
          Xk = !(0, ik.Zb)(ek) || !(0, ik.Zb)(Ck),
          Sk = Xk ? ak : fk;
        return Dk("mdhd", +Xk, 0, [Sk(ek), Sk(ek), fk(kk.timescale), Sk(Ck), lk(wC(kk.track.metadata.languageCode ?? ik.D)), lk(0)])
      },
      Nk = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      Bk = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      Fk = function(kk, ek, Ck) {
        let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return Dk("hdlr", 0, 0, [kk ? Lk("mhlr") : fk(0), Lk(ek), Lk(Xk), fk(0), fk(0), Lk(Ck, !0)])
      },
      ke = kk => hk("minf", void 0, [ee[kk.type](), Ce(), oe(kk)]),
      ee = {
        video: () => Dk("vmhd", 0, 1, [lk(0), lk(0), lk(0), lk(0)]),
        audio: () => Dk("smhd", 0, 0, [lk(0), lk(0)]),
        subtitle: () => Dk("nmhd", 0, 0)
      },
      Ce = () => hk("dinf", void 0, [Xe()]),
      Xe = () => Dk("dref", 0, 0, [fk(1)], [Se()]),
      Se = () => Dk("url ", 0, 1),
      oe = kk => {
        const ek = kk.compositionTimeOffsetTable.length > 1 || kk.compositionTimeOffsetTable.some((kk => 0 !== kk.sampleCompositionTimeOffset));
        return hk("stbl", void 0, [Te(kk), le(kk), ek ? ae(kk) : null, ek ? qe(kk) : null, ne(kk), fe(kk), Ze(kk), pe(kk)])
      },
      Te = kk => {
        let ek;
        if ("video" === kk.type) ek = we(eC(kk.track.source._codec, kk.info.decoderConfig.codec), kk);
        else if ("audio" === kk.type) {
          const Ck = XC(kk.track.source._codec, kk.info.decoderConfig.codec, kk.muxer.isQuickTime);
          (0, ik.K)(Ck), ek = de(Ck, kk)
        } else "subtitle" === kk.type && (ek = Re(oC[kk.track.source._codec], kk));
        return (0, ik.K)(ek), Dk("stsd", 0, 0, [fk(1)], [ek])
      },
      we = (kk, ek) => hk(kk, [Array(6).fill(0), lk(1), lk(0), lk(0), Array(12).fill(0), lk(ek.info.width), lk(ek.info.height), fk(4718592), fk(4718592), fk(0), lk(1), Rk(ck.c.length), Lk(ck.c), Array(31 - ck.c.length).fill(0), lk(ek.info.hasAlphaChannel ? 32 : 24), pk(65535)], [CC[ek.track.source._codec]?.(ek) ?? null, Ge(ek), (0, ik.ab)(ek.info.decoderConfig.colorSpace) ? null : Ve(ek), ie(ek)]),
      ie = kk => 0 === kk.avgBitrate && 0 === kk.maxBitrate ? null : hk("btrt", [fk(0), fk(kk.maxBitrate), fk(kk.avgBitrate)]),
      Ge = kk => kk.info.pixelAspectRatio.num === kk.info.pixelAspectRatio.den ? null : hk("pasp", [fk(kk.info.pixelAspectRatio.num), fk(kk.info.pixelAspectRatio.den)]),
      Ve = kk => {
        const ek = kk.info.decoderConfig.colorSpace;
        return hk("colr", [Lk(kk.muxer.isQuickTime ? "nclc" : "nclx"), lk(null != ek?.primaries ? ik.h[ek.primaries] : 2), lk(null != ek?.transfer ? ik.B[ek.transfer] : 2), lk(null != ek?.matrix ? ik.q[ek.matrix] : 2), kk.muxer.isQuickTime ? [] : Rk((ek?.fullRange ? 1 : 0) << 7)])
      },
      Ye = kk => {
        if (!kk.info.decoderConfig) return null;
        const ek = kk.info.decoderConfig,
          Ck = ek.codec.split("."),
          Xk = Number(Ck[1]),
          Sk = Number(Ck[2]),
          Tk = (Number(Ck[3]) << 4) + ((Ck[4] ? Number(Ck[4]) : 1) << 1) + (Ck[8] ? Number(Ck[8]) : Number(ek.colorSpace?.fullRange ?? 0)),
          wk = Ck[5] ? Number(Ck[5]) : ek.colorSpace?.primaries ? ik.h[ek.colorSpace.primaries] : 1,
          Gk = Ck[6] ? Number(Ck[6]) : ek.colorSpace?.transfer ? ik.B[ek.colorSpace.transfer] : 1,
          Vk = Ck[7] ? Number(Ck[7]) : ek.colorSpace?.matrix ? ik.q[ek.colorSpace.matrix] : 1;
        return Dk("vpcC", 1, 0, [Rk(Xk), Rk(Sk), Rk(Tk), Rk(wk), Rk(Gk), Rk(Vk), lk(0)])
      },
      de = (kk, ek) => {
        let Ck, Xk = 0,
          Tk = 16;
        const wk = Sk.k.includes(ek.track.source._codec);
        if (wk) {
          const kk = ek.track.source._codec,
            {
              sampleSize: Ck
            } = (0, Sk.G)(kk);
          Tk = 8 * Ck, Tk > 16 && (Xk = 1)
        }
        if (ek.muxer.isQuickTime && (Xk = 1), 0 === Xk) Ck = [Array(6).fill(0), lk(1), lk(Xk), lk(0), fk(0), lk(ek.info.numberOfChannels), lk(Tk), lk(0), lk(0), lk(ek.info.sampleRate < 65536 ? ek.info.sampleRate : 0), lk(0)];
        else {
          const kk = wk ? 0 : -2;
          Ck = [Array(6).fill(0), lk(1), lk(Xk), lk(0), fk(0), lk(ek.info.numberOfChannels), lk(Math.min(Tk, 16)), pk(kk), lk(0), lk(ek.info.sampleRate < 65536 ? ek.info.sampleRate : 0), lk(0), wk ? [fk(1), fk(Tk / 8), fk(ek.info.numberOfChannels * Tk / 8)] : [fk(0), fk(0), fk(0)], fk(2)]
        }
        return hk(kk, Ck, [SC(ek.track.source._codec, ek.muxer.isQuickTime)?.(ek) ?? null, ie(ek)])
      },
      ue = kk => {
        let ek;
        switch (kk.track.source._codec) {
          case "aac":
            ek = 64;
            break;
          case "mp3":
            ek = 107;
            break;
          case "vorbis":
            ek = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${kk.track.source._codec}`)
        }
        let Ck = [...Rk(ek), ...Rk(21), ...nk(0), ...fk(kk.maxBitrate), ...fk(kk.avgBitrate)];
        if (kk.info.decoderConfig.description) {
          const ek = (0, ik.vd)(kk.info.decoderConfig.description);
          Ck = [...Ck, ...Rk(5), ...jk(ek.byteLength), ...ek]
        }
        return Ck = [...lk(1), ...Rk(0), ...Rk(4), ...jk(Ck.length), ...Ck, ...Rk(6), ...Rk(1), ...Rk(2)], Ck = [...Rk(3), ...jk(Ck.length), ...Ck], Dk("esds", 0, 0, Ck)
      },
      Ke = kk => hk("wave", void 0, [Qe(kk), Je(kk), hk("\0\0\0\0")]),
      Qe = kk => hk("frma", [Lk(XC(kk.track.source._codec, kk.info.decoderConfig.codec, kk.muxer.isQuickTime))]),
      Je = kk => {
        const {
          littleEndian: ek
        } = (0, Sk.G)(kk.track.source._codec);
        return hk("enda", [lk(+ek)])
      },
      Pe = kk => {
        let ek = kk.info.numberOfChannels,
          Ck = 3840,
          Xk = kk.info.sampleRate,
          Sk = 0,
          Tk = 0,
          wk = new Uint8Array(0);
        const Gk = kk.info.decoderConfig?.description;
        if (Gk) {
          (0, ik.K)(Gk.byteLength >= 18);
          const kk = (0, ik.vd)(Gk),
            Vk = (0, Jk.ob)(kk);
          ek = Vk.outputChannelCount, Ck = Vk.preSkip, Xk = Vk.inputSampleRate, Sk = Vk.outputGain, Tk = Vk.channelMappingFamily, Vk.channelMappingTable && (wk = Vk.channelMappingTable)
        }
        return hk("dOps", [Rk(0), Rk(ek), lk(Ck), fk(Xk), pk(Sk), Rk(Tk), ...wk])
      },
      xe = kk => {
        const ek = kk.info.decoderConfig?.description;
        (0, ik.K)(ek);
        const Ck = (0, ik.vd)(ek);
        return Dk("dfLa", 0, 0, [...Ck.subarray(4)])
      },
      ce = kk => {
        const {
          littleEndian: ek,
          sampleSize: Ck
        } = (0, Sk.G)(kk.track.source._codec);
        return Dk("pcmC", 0, 0, [Rk(+ek), Rk(8 * Ck)])
      },
      Ae = kk => {
        (0, ik.K)(kk.info.primingPacket);
        const ek = (0, Jk.eb)(kk.info.primingPacket.data);
        if (!ek) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const Ck = new Uint8Array(3),
          Xk = new Pk.d(Ck);
        return Xk.writeBits(2, ek.fscod), Xk.writeBits(5, ek.bsid), Xk.writeBits(3, ek.bsmod), Xk.writeBits(3, ek.acmod), Xk.writeBits(1, ek.lfeon), Xk.writeBits(5, ek.bitRateCode), Xk.writeBits(5, 0), hk("dac3", [...Ck])
      },
      ye = kk => {
        (0, ik.K)(kk.info.primingPacket);
        const ek = (0, Jk.hb)(kk.info.primingPacket.data);
        if (!ek) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let Ck = 16;
        for (const wk of ek.substreams) Ck += 23, wk.numDepSub > 0 ? Ck += 9 : Ck += 1;
        const Xk = Math.ceil(Ck / 8),
          Sk = new Uint8Array(Xk),
          Tk = new Pk.d(Sk);
        Tk.writeBits(13, ek.dataRate), Tk.writeBits(3, ek.substreams.length - 1);
        for (const wk of ek.substreams) Tk.writeBits(2, wk.fscod), Tk.writeBits(5, wk.bsid), Tk.writeBits(1, 0), Tk.writeBits(1, 0), Tk.writeBits(3, wk.bsmod), Tk.writeBits(3, wk.acmod), Tk.writeBits(1, wk.lfeon), Tk.writeBits(3, 0), Tk.writeBits(4, wk.numDepSub), wk.numDepSub > 0 ? Tk.writeBits(9, wk.chanLoc) : Tk.writeBits(1, 0);
        return hk("dec3", [...Sk])
      },
      Ue = kk => {
        (0, ik.K)(kk.info.primingPacket);
        const ek = (0, Jk.gb)(kk.info.primingPacket.data);
        if (!ek) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return hk("ddts", [...(0, Jk.u)(ek)])
      },
      Re = (kk, ek) => hk(kk, [Array(6).fill(0), lk(1)], [TC[ek.track.source._codec](ek), ie(ek)]),
      le = kk => Dk("stts", 0, 0, [fk(kk.timeToSampleTable.length), kk.timeToSampleTable.map((kk => [fk(kk.sampleCount), fk(kk.sampleDelta)]))]),
      pe = kk => {
        if (kk.samples.every((kk => "key" === kk.type))) return null;
        const ek = [...kk.samples.entries()].filter((kk => {
          let [, ek] = kk;
          return "key" === ek.type
        }));
        return Dk("stss", 0, 0, [fk(ek.length), ek.map((kk => {
          let [ek] = kk;
          return fk(ek + 1)
        }))])
      },
      ne = kk => Dk("stsc", 0, 0, [fk(kk.compactlyCodedChunkTable.length), kk.compactlyCodedChunkTable.map((kk => [fk(kk.firstChunk), fk(kk.samplesPerChunk), fk(1)]))]),
      fe = kk => {
        if ("audio" === kk.type && kk.info.requiresPcmTransformation) {
          const {
            sampleSize: ek
          } = (0, Sk.G)(kk.track.source._codec);
          return Dk("stsz", 0, 0, [fk(ek * kk.info.numberOfChannels), fk(kk.samples.reduce(((ek, Ck) => ek + uC(Ck.duration, kk.timescale)), 0))])
        }
        return Dk("stsz", 0, 0, [fk(0), fk(kk.samples.length), kk.samples.map((kk => fk(kk.size)))])
      },
      Ze = kk => kk.finalizedChunks.length > 0 && (0, ik.ic)(kk.finalizedChunks).offset >= 2 ** 32 ? Dk("co64", 0, 0, [fk(kk.finalizedChunks.length), kk.finalizedChunks.map((kk => ak(kk.offset)))]) : Dk("stco", 0, 0, [fk(kk.finalizedChunks.length), kk.finalizedChunks.map((kk => fk(kk.offset)))]),
      ae = kk => Dk("ctts", 1, 0, [fk(kk.compositionTimeOffsetTable.length), kk.compositionTimeOffsetTable.map((kk => [fk(kk.sampleCount), Zk(kk.sampleCompositionTimeOffset)]))]),
      qe = kk => {
        let ek = 1 / 0,
          Ck = -1 / 0,
          Xk = 1 / 0,
          Sk = -1 / 0;
        (0, ik.K)(kk.compositionTimeOffsetTable.length > 0), (0, ik.K)(kk.samples.length > 0);
        for (let wk = 0; wk < kk.compositionTimeOffsetTable.length; wk++) {
          const Xk = kk.compositionTimeOffsetTable[wk];
          ek = Math.min(ek, Xk.sampleCompositionTimeOffset), Ck = Math.max(Ck, Xk.sampleCompositionTimeOffset)
        }
        for (let wk = 0; wk < kk.samples.length; wk++) {
          const ek = kk.samples[wk];
          Xk = Math.min(Xk, uC(ek.timestamp, kk.timescale)), Sk = Math.max(Sk, uC(ek.timestamp + ek.duration, kk.timescale))
        }
        const Tk = Math.max(-ek, 0);
        return Sk >= 2 ** 31 ? null : Dk("cslg", 0, 0, [Zk(Tk), Zk(ek), Zk(Ck), Zk(Xk), Zk(Sk)])
      },
      be = kk => hk("mvex", void 0, kk.map(re)),
      re = kk => Dk("trex", 0, 0, [fk(kk.track.id), fk(1), fk(0), fk(0), fk(0)]),
      Me = (kk, ek) => hk("moof", void 0, [je(kk), ...ek.map(ze)]),
      je = kk => Dk("mfhd", 0, 0, [fk(kk)]),
      Le = kk => {
        let ek = 0,
          Ck = 0;
        const Xk = "delta" === kk.type;
        return Ck |= +Xk, ek |= Xk ? 1 : 2, ek << 24 | Ck << 16
      },
      ze = kk => hk("traf", void 0, [he(kk), De(kk), Ee(kk)]),
      he = kk => {
        (0, ik.K)(kk.currentChunk);
        let ek = 0;
        ek |= 8, ek |= 16, ek |= 32, ek |= 131072;
        const Ck = kk.currentChunk.samples[1] ?? kk.currentChunk.samples[0],
          Xk = {
            duration: Ck.timescaleUnitsToNextSample,
            size: Ck.size,
            flags: Le(Ck)
          };
        return Dk("tfhd", 0, 131128, [fk(kk.track.id), fk(Xk.duration), fk(Xk.size), fk(Xk.flags)])
      },
      De = kk => ((0, ik.K)(kk.currentChunk), Dk("tfdt", 1, 0, [ak(uC(kk.currentChunk.startTimestamp, kk.timescale))])),
      Ee = kk => {
        (0, ik.K)(kk.currentChunk);
        const ek = kk.currentChunk.samples.map((kk => kk.timescaleUnitsToNextSample)),
          Ck = kk.currentChunk.samples.map((kk => kk.size)),
          Xk = kk.currentChunk.samples.map(Le),
          Sk = kk.currentChunk.samples.map((ek => uC(ek.timestamp - ek.decodeTimestamp, kk.timescale))),
          Tk = new Set(ek),
          wk = new Set(Ck),
          Gk = new Set(Xk),
          Vk = new Set(Sk),
          Yk = 2 === Gk.size && Xk[0] !== Xk[1],
          dk = Tk.size > 1,
          uk = wk.size > 1,
          Kk = !Yk && Gk.size > 1,
          Qk = Vk.size > 1 || [...Vk].some((kk => 0 !== kk));
        let Jk = 0;
        return Jk |= 1, Jk |= 4 * +Yk, Jk |= 256 * +dk, Jk |= 512 * +uk, Jk |= 1024 * +Kk, Jk |= 2048 * +Qk, Dk("trun", 1, Jk, [fk(kk.currentChunk.samples.length), fk(kk.currentChunk.offset - kk.currentChunk.moofOffset || 0), Yk ? fk(Xk[0]) : [], kk.currentChunk.samples.map(((kk, Tk) => [dk ? fk(ek[Tk]) : [], uk ? fk(Ck[Tk]) : [], Kk ? fk(Xk[Tk]) : [], Qk ? Zk(Sk[Tk]) : []]))])
      },
      se = kk => Dk("tfra", 1, 0, [fk(kk.track.id), fk(63), fk(kk.finalizedChunks.length), kk.finalizedChunks.map((ek => [ak(uC(ek.samples[0].timestamp, kk.timescale)), ak(ek.moofOffset), fk(ek.trafIndex + 1), fk(1), fk(1)]))]),
      Ie = () => Dk("mfro", 0, 0, [fk(0)]),
      te = () => hk("vtte"),
      We = (kk, ek, Ck, Xk, Sk) => hk("vttc", void 0, [null !== Sk ? hk("vsid", [Zk(Sk)]) : null, null !== Ck ? hk("iden", [...ik.kd.encode(Ck)]) : null, null !== ek ? hk("ctim", [...ik.kd.encode((0, xk.f)(ek))]) : null, null !== Xk ? hk("sttg", [...ik.kd.encode(Xk)]) : null, hk("payl", [...ik.kd.encode(kk)])]),
      He = kk => hk("vtta", [...ik.kd.encode(kk)]),
      ve = kk => {
        const ek = [],
          Ck = kk.format._options.metadataFormat ?? "auto",
          Xk = kk.output._metadataTags;
        if ("mdir" === Ck || "auto" === Ck && !kk.isQuickTime) {
          const kk = Be(Xk);
          kk && ek.push(kk)
        } else if ("mdta" === Ck) {
          const kk = Fe(Xk);
          kk && ek.push(kk)
        } else("udta" === Ck || "auto" === Ck && kk.isQuickTime) && me(ek, kk.output._metadataTags);
        return 0 === ek.length ? null : hk("udta", void 0, ek)
      },
      me = (kk, ek) => {
        for (const {
            key: Ck,
            value: Xk
          }
          of(0, ik.fc)(ek)) switch (Ck) {
          case "title":
            kk.push(Oe("\xa9nam", Xk));
            break;
          case "description":
            kk.push(Oe("\xa9des", Xk));
            break;
          case "artist":
            kk.push(Oe("\xa9ART", Xk));
            break;
          case "album":
            kk.push(Oe("\xa9alb", Xk));
            break;
          case "albumArtist":
            kk.push(Oe("albr", Xk));
            break;
          case "genre":
            kk.push(Oe("\xa9gen", Xk));
            break;
          case "date":
            kk.push(Oe("\xa9day", Xk.toISOString().slice(0, 10)));
            break;
          case "comment":
            kk.push(Oe("\xa9cmt", Xk));
            break;
          case "lyrics":
            kk.push(Oe("\xa9lyr", Xk));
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
            (0, ik.J)(Ck)
        }
        if (ek.raw)
          for (const Ck in ek.raw) {
            const Xk = ek.raw[Ck];
            null == Xk || 4 !== Ck.length || kk.some((kk => kk.type === Ck)) || ("string" === typeof Xk ? kk.push(Oe(Ck, Xk)) : Xk instanceof Uint8Array && kk.push(hk(Ck, Array.from(Xk))))
          }
      },
      Oe = (kk, ek) => {
        const Ck = ik.kd.encode(ek);
        return hk(kk, [lk(Ck.length), lk(wC("und")), Array.from(Ck)])
      },
      ge = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      Ne = (kk, ek) => {
        const Ck = [];
        for (const {
            key: Xk,
            value: Sk
          }
          of(0, ik.fc)(kk)) switch (Xk) {
          case "title":
            Ck.push({
              key: ek ? "title" : "\xa9nam",
              value: kC(Sk)
            });
            break;
          case "description":
            Ck.push({
              key: ek ? "description" : "\xa9des",
              value: kC(Sk)
            });
            break;
          case "artist":
            Ck.push({
              key: ek ? "artist" : "\xa9ART",
              value: kC(Sk)
            });
            break;
          case "album":
            Ck.push({
              key: ek ? "album" : "\xa9alb",
              value: kC(Sk)
            });
            break;
          case "albumArtist":
            Ck.push({
              key: ek ? "album_artist" : "aART",
              value: kC(Sk)
            });
            break;
          case "comment":
            Ck.push({
              key: ek ? "comment" : "\xa9cmt",
              value: kC(Sk)
            });
            break;
          case "genre":
            Ck.push({
              key: ek ? "genre" : "\xa9gen",
              value: kC(Sk)
            });
            break;
          case "beatsPerMinute":
            ek || Ck.push({
              key: "tmpo",
              value: hk("data", [fk(21), fk(0), lk(Sk)])
            });
            break;
          case "lyrics":
            Ck.push({
              key: ek ? "lyrics" : "\xa9lyr",
              value: kC(Sk)
            });
            break;
          case "date":
            Ck.push({
              key: ek ? "date" : "\xa9day",
              value: kC(Sk.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const kk of Sk) "coverFront" === kk.kind && Ck.push({
              key: "covr",
              value: hk("data", [fk(ge[kk.mimeType] ?? 0), fk(0), Array.from(kk.data)])
            });
            break;
          case "trackNumber":
            if (ek) {
              const ek = void 0 !== kk.tracksTotal ? `${Sk}/${kk.tracksTotal}` : Sk.toString();
              Ck.push({
                key: "track",
                value: kC(ek)
              })
            } else Ck.push({
              key: "trkn",
              value: hk("data", [fk(0), fk(0), lk(0), lk(Sk), lk(kk.tracksTotal ?? 0), lk(0)])
            });
            break;
          case "discNumber":
            ek || Ck.push({
              key: "disc",
              value: hk("data", [fk(0), fk(0), lk(0), lk(Sk), lk(kk.discsTotal ?? 0), lk(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, ik.J)(Xk)
        }
        if (kk.raw)
          for (const Xk in kk.raw) {
            const Sk = kk.raw[Xk];
            null == Sk || !ek && 4 !== Xk.length || Ck.some((kk => kk.key === Xk)) || ("string" === typeof Sk ? Ck.push({
              key: Xk,
              value: kC(Sk)
            }) : Sk instanceof Uint8Array ? Ck.push({
              key: Xk,
              value: hk("data", [fk(0), fk(0), Array.from(Sk)])
            }) : Sk instanceof Kk.l && Ck.push({
              key: Xk,
              value: hk("data", [fk(ge[Sk.mimeType] ?? 0), fk(0), Array.from(Sk.data)])
            }))
          }
        return Ck
      },
      Be = kk => {
        const ek = Ne(kk, !1);
        return 0 === ek.length ? null : Dk("meta", 0, 0, void 0, [Fk(!1, "mdir", "", "appl"), hk("ilst", void 0, ek.map((kk => hk(kk.key, void 0, [kk.value]))))])
      },
      Fe = kk => {
        const ek = Ne(kk, !0);
        return 0 === ek.length ? null : hk("meta", void 0, [Fk(!1, "mdta", ""), Dk("keys", 0, 0, [fk(ek.length)], ek.map((kk => hk("mdta", [...ik.kd.encode(kk.key)])))), hk("ilst", void 0, ek.map(((kk, ek) => {
          const Ck = String.fromCharCode(...fk(ek + 1));
          return hk(Ck, void 0, [kk.value])
        })))])
      },
      kC = kk => hk("data", [fk(1), fk(0), ...ik.kd.encode(kk)]),
      eC = (kk, ek) => {
        switch (kk) {
          case "avc":
            return ek.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return ek
        }
      },
      CC = {
        avc: kk => kk.info.decoderConfig && hk("avcC", [...(0, ik.vd)(kk.info.decoderConfig.description)]),
        hevc: kk => kk.info.decoderConfig && hk("hvcC", [...(0, ik.vd)(kk.info.decoderConfig.description)]),
        vp8: Ye,
        vp9: Ye,
        av1: kk => hk("av1C", (0, Sk.w)(kk.info.decoderConfig.codec)),
        prores: null
      },
      XC = (kk, ek, Ck) => {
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
            return ek
        }
        if (Ck) switch (kk) {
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
      SC = (kk, ek) => {
        switch (kk) {
          case "aac":
          case "mp3":
          case "vorbis":
            return ue;
          case "opus":
            return Pe;
          case "flac":
            return xe;
          case "ac3":
            return Ae;
          case "eac3":
            return ye;
          case "dts":
            return Ue
        }
        if (ek) switch (kk) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return Ke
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
            return ce
        }
        return null
      },
      oC = {
        webvtt: "wvtt"
      },
      TC = {
        webvtt: kk => hk("vttC", [...ik.kd.encode(kk.info.config.description)])
      },
      wC = kk => {
        (0, ik.K)(3 === kk.length);
        let ek = 0;
        for (let Ck = 0; Ck < 3; Ck++) ek <<= 5, ek += kk.charCodeAt(Ck) - 96;
        return ek
      };
    var iC = Ck(43672),
      GC = Ck(43678);
    const VC = kk => {
        const ek = kk.filePos,
          Ck = Yk(kk, 9),
          Xk = new Pk.d(Ck);
        if (4095 !== Xk.readBits(12)) return null;
        Xk.skipBits(1);
        if (0 !== Xk.readBits(2)) return null;
        const Sk = Xk.readBits(1),
          Tk = Xk.readBits(2) + 1,
          wk = Xk.readBits(4);
        if (15 === wk) return null;
        Xk.skipBits(1);
        const ik = Xk.readBits(3);
        if (0 === ik) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        Xk.skipBits(1), Xk.skipBits(1), Xk.skipBits(1), Xk.skipBits(1);
        const Gk = Xk.readBits(13);
        Xk.skipBits(11);
        const Vk = Xk.readBits(2) + 1;
        if (1 !== Vk) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let dk = null;
        return 1 === Sk ? kk.filePos -= 2 : dk = Xk.readBits(16), {
          objectType: Tk,
          samplingFrequencyIndex: wk,
          channelConfiguration: ik,
          frameLength: Gk,
          numberOfAacFrames: Vk,
          crcCheck: dk,
          startPos: ek
        }
      },
      YC = 57600,
      dC = kk => {
        const ek = {},
          Ck = kk.track;
        return void 0 !== Ck.metadata.name && (ek.name = Ck.metadata.name), ek
      },
      uC = function(kk, ek) {
        const Ck = kk * ek;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(Ck) : Ck
      },
      KC = kk => {
        if (0 === kk.samples.length) return 0;
        let ek = 1 / 0,
          Ck = -1 / 0;
        for (let Xk = 0; Xk < kk.samples.length; Xk++) {
          const Sk = kk.samples[Xk];
          Sk.timestamp < ek && (ek = Sk.timestamp), Sk.timestamp + Sk.duration > Ck && (Ck = Sk.timestamp + Sk.duration)
        }
        return ek === 1 / 0 ? 0 : Ck - ek
      };
    class QC extends Qk {
      constructor(kk, ek) {
        super(kk), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new GC.e, this.auxWriter = new iC.d(this.auxTarget, !1), this.auxBoxWriter = new Ak(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, ik.Bc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = ek, this.formatOptions = {
          ...ek._options
        }, this.isQuickTime = ek instanceof hC, this.isCmaf = ek instanceof zC, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (ek instanceof zC ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const kk = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((kk => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : kk instanceof GC.e)), this.boxWriter = new Ak(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof GC.e && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const kk = await this.output._getInitTarget(),
            ek = new iC.d(kk, !0);
          ek.start(), this.initWriter = ek, this.initBoxWriter = new Ak(ek)
        }
        const ek = this.output.tracks.some((kk => kk.isVideoTrack() && "avc" === kk.source._codec));
        {
          const kk = this.initBoxWriter ?? this.boxWriter;
          if ((0, ik.K)(kk), this.formatOptions.onFtyp && kk.writer.startTrackingWrites(), kk.writeBox((kk => {
              const ek = 512;
              return kk.isQuickTime ? hk("ftyp", [Lk("qt  "), fk(ek), Lk("qt  ")]) : kk.fragmented ? kk.cmaf ? hk("ftyp", [Lk("iso5"), fk(ek), Lk("iso5"), Lk("iso6"), Lk("mp41"), Lk("cmfc"), Lk("dash")]) : hk("ftyp", [Lk("iso5"), fk(ek), Lk("iso5"), Lk("iso6"), Lk("mp41")]) : hk("ftyp", [Lk("isom"), fk(ek), Lk("isom"), kk.holdsAvc ? Lk("avc1") : [], Lk("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: ek,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: ek,
              start: Ck
            } = kk.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(ek, Ck)
          }
          this.ftypSize = kk.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const Ck of this.output.tracks)
            if (void 0 === Ck.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, ik.K)(this.writer), (0, ik.K)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = Ik(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const Ck of this.output.tracks) Ck.isVideoTrack() && Ck.metadata.decoderConfig ? this.getVideoTrackData(Ck, Ck.metadata.primingPacket ?? null, {
          decoderConfig: Ck.metadata.decoderConfig
        }) : Ck.isAudioTrack() && Ck.metadata.decoderConfig && this.getAudioTrackData(Ck, Ck.metadata.primingPacket ?? null, {
          decoderConfig: Ck.metadata.decoderConfig
        });
        kk()
      }
      allTracksAreKnown() {
        for (const kk of this.output.tracks)
          if (!kk.source._closed && !this.trackDatas.some((ek => ek.track === kk))) return !1;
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
          let ek = (kk.hasVideo ? "video/" : kk.hasAudio ? "audio/" : "application/") + (kk.isQuickTime ? "quicktime" : "mp4");
          kk.codecStrings.length > 0 && (ek += `; codecs="${[...new Set(kk.codecStrings)].join(", ")}"`);
          return ek
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((kk => "video" === kk.type)),
          hasAudio: this.trackDatas.some((kk => "audio" === kk.type)),
          codecStrings: kk
        })
      }
      getVideoTrackData(kk, ek, Ck) {
        const Xk = this.trackDatas.find((ek => ek.track === kk));
        if (Xk) return Xk;
        (0, Sk.M)(Ck, kk.source._codec), (0, ik.K)(Ck), (0, ik.K)(Ck.decoderConfig);
        const Tk = {
          ...Ck.decoderConfig
        };
        (0, ik.K)(void 0 !== Tk.codedWidth), (0, ik.K)(void 0 !== Tk.codedHeight);
        let wk = !1;
        if ("avc" !== kk.source._codec || Tk.description) {
          if ("hevc" === kk.source._codec && !Tk.description) {
            if (!ek) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const kk = (0, Jk.P)(ek.data);
            if (!kk) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            Tk.description = (0, Jk.vb)(kk), wk = !0
          }
        } else {
          if (!ek) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const kk = (0, Jk.K)(ek.data);
          if (!kk) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          Tk.description = (0, Jk.ub)(kk), wk = !0
        }
        const Gk = (0, ik.db)(1 / (kk.metadata.frameRate ?? YC), 1e6).den,
          Vk = Tk.displayAspectWidth,
          Yk = Tk.displayAspectHeight,
          dk = void 0 === Vk || void 0 === Yk ? {
            num: 1,
            den: 1
          } : (0, ik.gd)({
            num: Vk * Tk.codedHeight,
            den: Yk * Tk.codedWidth
          }),
          uk = "ap4h" === Tk.codec || "ap4x" === Tk.codec,
          Kk = {
            muxer: this,
            track: kk,
            type: "video",
            info: {
              width: Tk.codedWidth,
              height: Tk.codedHeight,
              pixelAspectRatio: dk,
              decoderConfig: Tk,
              requiresAnnexBTransformation: wk,
              hasAlphaChannel: uk
            },
            timescale: Gk,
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
        return this.trackDatas.push(Kk), this.trackDatas.sort(((kk, ek) => kk.track.id - ek.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Kk
      }
      getAudioTrackData(kk, ek, Ck) {
        const Tk = this.trackDatas.find((ek => ek.track === kk));
        if (Tk) return Tk;
        (0, Sk.H)(Ck, kk.source._codec), (0, ik.K)(Ck), (0, ik.K)(Ck.decoderConfig);
        const wk = {
          ...Ck.decoderConfig
        };
        let Vk = !1;
        if ("aac" === kk.source._codec && !wk.description) {
          if (!ek) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const kk = VC(Gk.tempFromBytes(ek.data));
          if (!kk) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const Ck = Xk.d[kk.samplingFrequencyIndex],
            Sk = Xk.b[kk.channelConfiguration];
          if (void 0 === Ck || void 0 === Sk) throw new Error("Invalid ADTS frame header.");
          wk.description = (0, Xk.f)({
            objectType: kk.objectType,
            outputSampleRate: Ck,
            outputNumberOfChannels: Sk
          }), Vk = !0
        }
        if (!ek) {
          if ("ac3" === kk.source._codec || "eac3" === kk.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === kk.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const Yk = {
          muxer: this,
          track: kk,
          type: "audio",
          info: {
            numberOfChannels: Ck.decoderConfig.numberOfChannels,
            sampleRate: Ck.decoderConfig.sampleRate,
            decoderConfig: wk,
            requiresPcmTransformation: !this.isFragmented && Sk.k.includes(kk.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: Vk,
            primingPacket: ek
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
        return this.trackDatas.push(Yk), this.trackDatas.sort(((kk, ek) => kk.track.id - ek.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Yk
      }
      getSubtitleTrackData(kk, ek) {
        const Ck = this.trackDatas.find((ek => ek.track === kk));
        if (Ck) return Ck;
        (0, Sk.I)(ek), (0, ik.K)(ek), (0, ik.K)(ek.config);
        const Xk = {
          muxer: this,
          track: kk,
          type: "subtitle",
          info: {
            config: ek.config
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
        return this.trackDatas.push(Xk), this.trackDatas.sort(((kk, ek) => kk.track.id - ek.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Xk
      }
      async addEncodedVideoPacket(kk, ek, Ck) {
        const Xk = await this.mutex.acquire();
        try {
          const Xk = this.getVideoTrackData(kk, ek, Ck);
          let Sk = ek.data;
          if (Xk.info.requiresAnnexBTransformation) {
            const kk = [...(0, Jk.bb)(Sk)].map((kk => Sk.subarray(kk.offset, kk.offset + kk.length)));
            if (0 === kk.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            Sk = (0, Jk.y)(kk, 4)
          }
          this.validateTimestamp(Xk.track, ek.timestamp, "key" === ek.type);
          const Tk = this.createSampleForTrack(Xk, Sk, ek.timestamp, ek.duration, ek.type);
          await this.registerSample(Xk, Tk)
        } finally {
          Xk()
        }
      }
      async addEncodedAudioPacket(kk, ek, Ck) {
        const Xk = await this.mutex.acquire();
        try {
          const Xk = this.getAudioTrackData(kk, ek, Ck);
          let Tk = ek.data;
          if (Xk.info.requiresAdtsStripping) {
            const kk = VC(Gk.tempFromBytes(Tk));
            if (!kk) throw new Error("Expected ADTS frame, didn't get one.");
            const ek = null === kk.crcCheck ? 7 : 9;
            Tk = Tk.subarray(ek)
          }
          this.validateTimestamp(Xk.track, ek.timestamp, "key" === ek.type);
          let wk = ek.timestamp,
            ik = ek.duration;
          if (Xk.info.requiresPcmTransformation) {
            const kk = (0, Sk.G)(Xk.info.decoderConfig.codec).sampleSize * Xk.info.numberOfChannels;
            if (ik = Tk.byteLength / kk / Xk.info.sampleRate, null !== Xk.info.expectedNextPcmPacketTimestamp) {
              const kk = wk - Xk.info.expectedNextPcmPacketTimestamp;
              if (kk < .01) wk = Xk.info.expectedNextPcmPacketTimestamp;
              else {
                const ek = await this.padWithSilence(Xk, Xk.info.expectedNextPcmPacketTimestamp, kk);
                wk = Xk.info.expectedNextPcmPacketTimestamp + ek
              }
            }
            Xk.info.expectedNextPcmPacketTimestamp = wk + ik
          }
          const Vk = this.createSampleForTrack(Xk, Tk, wk, ik, ek.type);
          await this.registerSample(Xk, Vk)
        } finally {
          Xk()
        }
      }
      async padWithSilence(kk, ek, Ck) {
        const Xk = uC(Ck, kk.timescale);
        if (Ck = Xk / kk.timescale, Xk > 0) {
          const {
            sampleSize: Tk,
            silentValue: wk
          } = (0, Sk.G)(kk.info.decoderConfig.codec), ik = Xk * kk.info.numberOfChannels, Gk = new Uint8Array(Tk * ik).fill(wk), Vk = this.createSampleForTrack(kk, new Uint8Array(Gk.buffer), ek, Ck, "key");
          await this.registerSample(kk, Vk)
        }
        return Ck
      }
      async addSubtitleCue(kk, ek, Ck) {
        const Xk = await this.mutex.acquire();
        try {
          const Xk = this.getSubtitleTrackData(kk, Ck);
          this.validateTimestamp(Xk.track, ek.timestamp, !0), "webvtt" === kk.source._codec && (Xk.cueQueue.push(ek), await this.processWebVTTCues(Xk, ek.timestamp))
        } finally {
          Xk()
        }
      }
      async processWebVTTCues(kk, ek) {
        for (; kk.cueQueue.length > 0;) {
          kk.lastCueEndTimestamp ??= Math.min(0, kk.cueQueue[0].timestamp);
          const Ck = new Set([]);
          for (const Vk of kk.cueQueue)(0, ik.K)(Vk.timestamp <= ek), (0, ik.K)(kk.lastCueEndTimestamp <= Vk.timestamp + Vk.duration), Ck.add(Math.max(Vk.timestamp, kk.lastCueEndTimestamp)), Ck.add(Vk.timestamp + Vk.duration);
          const Xk = [...Ck].sort(((kk, ek) => kk - ek)),
            Sk = Xk[0],
            Tk = Xk[1] ?? Sk;
          if (ek < Tk) break;
          if (kk.lastCueEndTimestamp < Sk) {
            this.auxWriter.seek(0);
            const ek = te();
            this.auxBoxWriter.writeBox(ek);
            const Ck = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              Xk = this.createSampleForTrack(kk, Ck, kk.lastCueEndTimestamp, Sk - kk.lastCueEndTimestamp, "key");
            await this.registerSample(kk, Xk), kk.lastCueEndTimestamp = Sk
          }
          this.auxWriter.seek(0);
          for (let ek = 0; ek < kk.cueQueue.length; ek++) {
            const Ck = kk.cueQueue[ek];
            if (Ck.timestamp >= Tk) break;
            xk.h.lastIndex = 0;
            const Xk = xk.h.test(Ck.text),
              wk = Ck.timestamp + Ck.duration;
            let ik = kk.cueToSourceId.get(Ck);
            if (void 0 === ik && Tk < wk && (ik = kk.nextSourceId++, kk.cueToSourceId.set(Ck, ik)), Ck.notes) {
              const kk = He(Ck.notes);
              this.auxBoxWriter.writeBox(kk)
            }
            const Gk = We(Ck.text, Xk ? Sk : null, Ck.identifier ?? null, Ck.settings ?? null, ik ?? null);
            this.auxBoxWriter.writeBox(Gk), wk === Tk && kk.cueQueue.splice(ek--, 1)
          }
          const wk = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            Gk = this.createSampleForTrack(kk, wk, Sk, Tk - Sk, "key");
          await this.registerSample(kk, Gk), kk.lastCueEndTimestamp = Tk
        }
      }
      createSampleForTrack(kk, ek, Ck, Xk, Sk) {
        return {
          timestamp: Ck,
          decodeTimestamp: Ck,
          duration: Xk,
          data: ek,
          size: ek.byteLength,
          type: Sk,
          timescaleUnitsToNextSample: uC(Xk, kk.timescale)
        }
      }
      processTimestamps(kk, ek) {
        if (0 === kk.timestampProcessingQueue.length) return;
        if ("audio" === kk.type && kk.info.requiresPcmTransformation) {
          (0, ik.K)(!this.isFragmented), kk.startTimestampOffset ??= kk.timestampProcessingQueue[0].timestamp;
          let ek = 0;
          for (let Ck = 0; Ck < kk.timestampProcessingQueue.length; Ck++) {
            const Xk = kk.timestampProcessingQueue[Ck];
            ek += uC(Xk.duration, kk.timescale)
          }
          if (0 === kk.timeToSampleTable.length) kk.timeToSampleTable.push({
            sampleCount: ek,
            sampleDelta: 1
          });
          else {
            (0, ik.ic)(kk.timeToSampleTable).sampleCount += ek
          }
          return void(kk.timestampProcessingQueue.length = 0)
        }
        const Ck = kk.timestampProcessingQueue.map((kk => kk.timestamp)).sort(((kk, ek) => kk - ek));
        this.isFragmented ? kk.startTimestampOffset ??= Math.min(Ck[0], 0) : kk.startTimestampOffset ??= Ck[0];
        for (let Xk = 0; Xk < kk.timestampProcessingQueue.length; Xk++) {
          const ek = kk.timestampProcessingQueue[Xk];
          ek.decodeTimestamp = Ck[Xk];
          const Sk = uC(ek.timestamp - ek.decodeTimestamp, kk.timescale),
            Tk = uC(ek.duration, kk.timescale);
          if (null !== kk.lastTimescaleUnits) {
            (0, ik.K)(kk.lastSample);
            const Ck = uC(ek.decodeTimestamp, kk.timescale, !1),
              Xk = Math.round(Ck - kk.lastTimescaleUnits);
            if ((0, ik.K)(Xk >= 0), kk.lastTimescaleUnits += Xk, kk.lastSample.timescaleUnitsToNextSample = Xk, !this.isFragmented) {
              let ek = (0, ik.ic)(kk.timeToSampleTable);
              if ((0, ik.K)(ek), 1 === ek.sampleCount) {
                ek.sampleDelta = Xk;
                const Ck = kk.timeToSampleTable[kk.timeToSampleTable.length - 2];
                Ck && Ck.sampleDelta === Xk && (Ck.sampleCount++, kk.timeToSampleTable.pop(), ek = Ck)
              } else ek.sampleDelta !== Xk && (ek.sampleCount--, kk.timeToSampleTable.push(ek = {
                sampleCount: 1,
                sampleDelta: Xk
              }));
              ek.sampleDelta === Tk ? ek.sampleCount++ : kk.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: Tk
              });
              const Ck = (0, ik.ic)(kk.compositionTimeOffsetTable);
              (0, ik.K)(Ck), Ck.sampleCompositionTimeOffset === Sk ? Ck.sampleCount++ : kk.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: Sk
              })
            }
          } else kk.lastTimescaleUnits = uC(ek.decodeTimestamp, kk.timescale, !1), this.isFragmented || (kk.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: Tk
          }), kk.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: Sk
          }));
          kk.lastSample = ek
        }
        if (kk.timestampProcessingQueue.length = 0, (0, ik.K)(kk.lastSample), (0, ik.K)(null !== kk.lastTimescaleUnits), void 0 !== ek && 0 === kk.lastSample.timescaleUnitsToNextSample) {
          (0, ik.K)("key" === ek.type);
          const Ck = uC(ek.timestamp, kk.timescale, !1),
            Xk = Math.round(Ck - kk.lastTimescaleUnits);
          kk.lastSample.timescaleUnitsToNextSample = Xk
        }
      }
      async registerSample(kk, ek) {
        "key" === ek.type && this.processTimestamps(kk, ek), kk.timestampProcessingQueue.push(ek), this.isFragmented ? (kk.sampleQueue.push(ek), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(kk, ek) : await this.addSampleToTrack(kk, ek)
      }
      async addSampleToTrack(kk, ek) {
        if (!this.isFragmented && (kk.samples.push(ek), "reserve" === this.fastStart)) {
          const ek = kk.track.metadata.maximumPacketCount;
          if ((0, ik.K)(void 0 !== ek), kk.samples.length > ek) throw new Error(`Track #${kk.track.id} has already reached the maximum packet count (${ek}). Either add less packets or increase the maximum packet count.`)
        }
        let Ck = !1;
        if (kk.currentChunk) {
          kk.currentChunk.startTimestamp = Math.min(kk.currentChunk.startTimestamp, ek.timestamp);
          const Xk = ek.timestamp - kk.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const Sk = this.trackDatas.every((Ck => {
              if (kk === Ck) return "key" === ek.type;
              const Xk = Ck.sampleQueue[0];
              return Xk ? "key" === Xk.type : Ck.closed
            }));
            Xk >= this.minimumFragmentDuration && Sk && ek.timestamp > this.maxWrittenTimestamp && (Ck = !0, await this.finalizeFragment())
          } else Ck = Xk >= .5
        } else Ck = !0;
        Ck && (kk.currentChunk && await this.finalizeCurrentChunk(kk), kk.currentChunk = {
          startTimestamp: ek.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, ik.K)(kk.currentChunk), kk.currentChunk.samples.push(ek), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, ek.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, ek.timestamp + ek.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, ek.timestamp))
      }
      async finalizeCurrentChunk(kk) {
        if ((0, ik.K)(!this.isFragmented), (0, ik.K)(this.writer), !kk.currentChunk) return;
        kk.finalizedChunks.push(kk.currentChunk), this.finalizedChunks.push(kk.currentChunk);
        let ek = kk.currentChunk.samples.length;
        if ("audio" === kk.type && kk.info.requiresPcmTransformation && (ek = kk.currentChunk.samples.reduce(((ek, Ck) => ek + uC(Ck.duration, kk.timescale)), 0)), 0 !== kk.compactlyCodedChunkTable.length && (0, ik.ic)(kk.compactlyCodedChunkTable).samplesPerChunk === ek || kk.compactlyCodedChunkTable.push({
            firstChunk: kk.finalizedChunks.length,
            samplesPerChunk: ek
          }), "in-memory" !== this.fastStart) {
          kk.currentChunk.offset = this.writer.getPos();
          for (const ek of kk.currentChunk.samples)(0, ik.K)(ek.data), this.writer.write(ek.data), ek.data = null;
          await this.writer.flush()
        } else kk.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, ik.K)(this.isFragmented), kk || this.allTracksAreKnown()) kk: for (;;) {
          let ek = null,
            Ck = 1 / 0;
          for (const Sk of this.trackDatas) {
            if (!kk && 0 === Sk.sampleQueue.length && !Sk.closed) break kk;
            Sk.sampleQueue.length > 0 && Sk.sampleQueue[0].timestamp < Ck && (ek = Sk, Ck = Sk.sampleQueue[0].timestamp)
          }
          if (!ek) break;
          const Xk = ek.sampleQueue.shift();
          await this.addSampleToTrack(ek, Xk)
        }
      }
      async finalizeFragment() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, ik.K)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const kk = this.initBoxWriter ?? this.boxWriter;
          (0, ik.K)(kk), this.formatOptions.onMoov && kk.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const ek = tk(this);
          if (kk.writeBox(ek), this.formatOptions.onMoov) {
            const {
              data: ek,
              start: Ck
            } = kk.writer.stopTrackingWrites();
            this.formatOptions.onMoov(ek, Ck)
          }
          if (this.isCmaf) {
            (0, ik.K)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new Ak(this.writer);
            const kk = this.boxWriter.measureBox(Ek()),
              ek = this.boxWriter.measureBox(sk(this, 0));
            this.segmentHeaderSize = kk + ek, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, ik.K)(this.writer), (0, ik.K)(this.boxWriter);
        const ek = this.trackDatas.filter((kk => kk.currentChunk));
        if (0 === ek.length) return void(kk && await this.writer.flush());
        const Ck = this.nextFragmentNumber++,
          Xk = Me(Ck, ek),
          Sk = this.writer.getPos(),
          Tk = Sk + this.boxWriter.measureBox(Xk);
        let wk = Tk + 8,
          Gk = 1 / 0;
        for (let Kk = 0; Kk < ek.length; Kk++) {
          const kk = ek[Kk];
          (0, ik.K)(kk.currentChunk), (0, ik.K)(null !== kk.startTimestampOffset), kk.currentChunk.offset = wk, kk.currentChunk.moofOffset = Sk, kk.currentChunk.trafIndex = Kk, kk.currentChunk.startTimestamp -= kk.startTimestampOffset;
          for (const ek of kk.currentChunk.samples) wk += ek.size, ek.timestamp -= kk.startTimestampOffset, ek.decodeTimestamp -= kk.startTimestampOffset;
          Gk = Math.min(Gk, kk.currentChunk.startTimestamp)
        }
        const Vk = wk - Tk,
          Yk = Vk >= 2 ** 32;
        if (Yk)
          for (const ik of ek) ik.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const dk = Me(Ck, ek);
        if (this.boxWriter.writeBox(dk), this.formatOptions.onMoof) {
          const {
            data: kk,
            start: ek
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(kk, ek, Gk)
        }(0, ik.K)(this.writer.getPos() === Tk), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const uk = Ik(Yk);
        uk.size = Vk, this.boxWriter.writeBox(uk), this.writer.seek(Tk + (Yk ? 16 : 8));
        for (const ik of ek)
          for (const kk of ik.currentChunk.samples) this.writer.write(kk.data), kk.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: kk,
            start: ek
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(kk, ek)
        }
        for (const ik of ek) ik.finalizedChunks.push(ik.currentChunk), this.finalizedChunks.push(ik.currentChunk), ik.currentChunk = null;
        kk && await this.writer.flush()
      }
      async registerSampleFastStartReserve(kk, ek) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(kk, ek)) : kk.sampleQueue.push(ek)
      }
      async createFastStartReserveMdat() {
        (0, ik.K)(this.writer), (0, ik.K)(this.boxWriter), this.ensureOneEnabledTrack();
        const kk = tk(this),
          ek = this.boxWriter.measureBox(kk) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, ik.K)(null !== this.ftypSize), this.writer.seek(this.ftypSize + ek), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = Ik(!0), this.boxWriter.writeBox(this.mdat);
        for (const Ck of this.trackDatas) {
          for (const kk of Ck.sampleQueue) await this.addSampleToTrack(Ck, kk);
          Ck.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, ik.K)("reserve" === this.fastStart);
        let kk = 0;
        for (const ek of this.trackDatas) {
          const Ck = ek.track.metadata.maximumPacketCount;
          (0, ik.K)(void 0 !== Ck), kk += 8 * Math.ceil(2 / 3 * Ck), kk += 4 * Ck, kk += 8 * Math.ceil(2 / 3 * Ck), kk += 12 * Math.ceil(2 / 3 * Ck), kk += 4 * Ck, kk += 8 * Ck
        }
        return kk
      }
      async onTrackClose(kk) {
        const ek = await this.mutex.acquire(),
          Ck = this.trackDatas.find((ek => ek.track === kk));
        Ck && (Ck.closed = !0, "subtitle" === Ck.type && "webvtt" === kk.source._codec && await this.processWebVTTCues(Ck, 1 / 0), this.processTimestamps(Ck)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), ek()
      }
      ensureOneEnabledTrack() {
        for (const kk of ["video", "audio", "subtitle"]) {
          const ek = this.trackDatas.filter((ek => ek.type === kk));
          if (0 === ek.length) continue;
          if (!ek.some((kk => !1 !== kk.track.metadata.disposition?.default))) {
            const kk = ek[0];
            kk.track.metadata.disposition = {
              ...kk.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, ik.K)(this.isFragmented);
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
        for (const Ck of this.trackDatas) Ck.closed = !0, "subtitle" === Ck.type && "webvtt" === Ck.track.source._codec && await this.processWebVTTCues(Ck, 1 / 0), this.processTimestamps(Ck);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const Ck of this.trackDatas) {
            await this.finalizeCurrentChunk(Ck);
            const kk = KC(Ck);
            if (kk > 0) {
              let ek = 0;
              for (const kk of Ck.samples) ek += kk.size;
              Ck.avgBitrate = Math.round(8 * ek / kk)
            } else Ck.avgBitrate = 0;
            let ek = 0,
              Xk = 0,
              Sk = 0;
            for (let Tk = 0; Tk < Ck.samples.length; Tk++) {
              const kk = Ck.samples[Tk];
              for (Xk += kk.size; kk.decodeTimestamp - Ck.samples[ek].decodeTimestamp >= 1;) Xk -= Ck.samples[ek].size, ek++;
              Sk = Math.max(Sk, Xk)
            }
            if (Ck.maxBitrate = 8 * Sk, null !== Ck.startTimestampOffset)
              for (let Tk = 0; Tk < Ck.samples.length; Tk++) {
                const kk = Ck.samples[Tk];
                kk.timestamp -= Ck.startTimestampOffset, kk.decodeTimestamp -= Ck.startTimestampOffset
              }
          }
        if ((0, ik.K)(this.writer), (0, ik.K)(this.boxWriter), "in-memory" === this.fastStart) {
          let kk;
          this.mdat = Ik(!1);
          for (let Ck = 0; Ck < 2; Ck++) {
            const ek = tk(this),
              Ck = this.boxWriter.measureBox(ek);
            kk = this.boxWriter.measureBox(this.mdat);
            let Xk = this.writer.getPos() + Ck + kk;
            for (const Sk of this.finalizedChunks) {
              Sk.offset = Xk;
              for (const {
                  data: ek
                }
                of Sk.samples)(0, ik.K)(ek), Xk += ek.byteLength, kk += ek.byteLength
            }
            if (Xk < 2 ** 32) break;
            kk >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const ek = tk(this);
          if (this.boxWriter.writeBox(ek), this.formatOptions.onMoov) {
            const {
              data: kk,
              start: ek
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(kk, ek)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = kk, this.boxWriter.writeBox(this.mdat);
          for (const Ck of this.finalizedChunks)
            for (const kk of Ck.samples)(0, ik.K)(kk.data), this.writer.write(kk.data), kk.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: kk,
              start: ek
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(kk, ek)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const kk = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(Ek()), this.boxWriter.writeBox(sk(this, kk))
          } else {
            const kk = this.writer.getPos(),
              Ck = (ek = this.trackDatas, hk("mfra", void 0, [...ek.map(se), Ie()]));
            this.boxWriter.writeBox(Ck);
            const Xk = this.writer.getPos() - kk;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(Xk)
          }
        else {
          (0, ik.K)(this.mdat);
          const kk = this.boxWriter.offsets.get(this.mdat);
          (0, ik.K)(void 0 !== kk);
          const ek = this.writer.getPos() - kk;
          if (this.mdat.size = ek, this.mdat.largeSize = ek >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: kk,
              start: ek
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(kk, ek)
          }
          const Ck = tk(this);
          if ("reserve" === this.fastStart) {
            (0, ik.K)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(Ck);
            const kk = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: kk
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(Ck);
          if (this.formatOptions.onMoov) {
            const {
              data: kk,
              start: ek
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(kk, ek)
          }
        }
        var ek;
        kk()
      }
    }
    class JC {
      constructor(kk) {
        this.value = kk
      }
    }
    class PC {
      constructor(kk) {
        this.value = kk
      }
    }
    class xC {
      constructor(kk) {
        this.value = kk
      }
    }
    class cC {
      constructor(kk) {
        this.value = kk
      }
    }
    var AC;
    ! function(kk) {
      kk[kk.EBML = 440786851] = "EBML", kk[kk.EBMLVersion = 17030] = "EBMLVersion", kk[kk.EBMLReadVersion = 17143] = "EBMLReadVersion", kk[kk.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", kk[kk.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", kk[kk.DocType = 17026] = "DocType", kk[kk.DocTypeVersion = 17031] = "DocTypeVersion", kk[kk.DocTypeReadVersion = 17029] = "DocTypeReadVersion", kk[kk.Void = 236] = "Void", kk[kk.Segment = 408125543] = "Segment", kk[kk.SeekHead = 290298740] = "SeekHead", kk[kk.Seek = 19899] = "Seek", kk[kk.SeekID = 21419] = "SeekID", kk[kk.SeekPosition = 21420] = "SeekPosition", kk[kk.Duration = 17545] = "Duration", kk[kk.Info = 357149030] = "Info", kk[kk.TimestampScale = 2807729] = "TimestampScale", kk[kk.MuxingApp = 19840] = "MuxingApp", kk[kk.WritingApp = 22337] = "WritingApp", kk[kk.Tracks = 374648427] = "Tracks", kk[kk.TrackEntry = 174] = "TrackEntry", kk[kk.TrackNumber = 215] = "TrackNumber", kk[kk.TrackUID = 29637] = "TrackUID", kk[kk.TrackType = 131] = "TrackType", kk[kk.FlagEnabled = 185] = "FlagEnabled", kk[kk.FlagDefault = 136] = "FlagDefault", kk[kk.FlagForced = 21930] = "FlagForced", kk[kk.FlagOriginal = 21934] = "FlagOriginal", kk[kk.FlagHearingImpaired = 21931] = "FlagHearingImpaired", kk[kk.FlagVisualImpaired = 21932] = "FlagVisualImpaired", kk[kk.FlagCommentary = 21935] = "FlagCommentary", kk[kk.FlagLacing = 156] = "FlagLacing", kk[kk.Name = 21358] = "Name", kk[kk.Language = 2274716] = "Language", kk[kk.LanguageBCP47 = 2274717] = "LanguageBCP47", kk[kk.CodecID = 134] = "CodecID", kk[kk.CodecPrivate = 25506] = "CodecPrivate", kk[kk.CodecDelay = 22186] = "CodecDelay", kk[kk.SeekPreRoll = 22203] = "SeekPreRoll", kk[kk.DefaultDuration = 2352003] = "DefaultDuration", kk[kk.Video = 224] = "Video", kk[kk.PixelWidth = 176] = "PixelWidth", kk[kk.PixelHeight = 186] = "PixelHeight", kk[kk.DisplayWidth = 21680] = "DisplayWidth", kk[kk.DisplayHeight = 21690] = "DisplayHeight", kk[kk.DisplayUnit = 21682] = "DisplayUnit", kk[kk.AlphaMode = 21440] = "AlphaMode", kk[kk.Audio = 225] = "Audio", kk[kk.SamplingFrequency = 181] = "SamplingFrequency", kk[kk.Channels = 159] = "Channels", kk[kk.BitDepth = 25188] = "BitDepth", kk[kk.SimpleBlock = 163] = "SimpleBlock", kk[kk.BlockGroup = 160] = "BlockGroup", kk[kk.Block = 161] = "Block", kk[kk.BlockAdditions = 30113] = "BlockAdditions", kk[kk.BlockMore = 166] = "BlockMore", kk[kk.BlockAdditional = 165] = "BlockAdditional", kk[kk.BlockAddID = 238] = "BlockAddID", kk[kk.BlockDuration = 155] = "BlockDuration", kk[kk.ReferenceBlock = 251] = "ReferenceBlock", kk[kk.Cluster = 524531317] = "Cluster", kk[kk.Timestamp = 231] = "Timestamp", kk[kk.Cues = 475249515] = "Cues", kk[kk.CuePoint = 187] = "CuePoint", kk[kk.CueTime = 179] = "CueTime", kk[kk.CueTrackPositions = 183] = "CueTrackPositions", kk[kk.CueTrack = 247] = "CueTrack", kk[kk.CueClusterPosition = 241] = "CueClusterPosition", kk[kk.Colour = 21936] = "Colour", kk[kk.MatrixCoefficients = 21937] = "MatrixCoefficients", kk[kk.TransferCharacteristics = 21946] = "TransferCharacteristics", kk[kk.Primaries = 21947] = "Primaries", kk[kk.Range = 21945] = "Range", kk[kk.Projection = 30320] = "Projection", kk[kk.ProjectionType = 30321] = "ProjectionType", kk[kk.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", kk[kk.ProjectionPosePitch = 30324] = "ProjectionPosePitch", kk[kk.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", kk[kk.Attachments = 423732329] = "Attachments", kk[kk.AttachedFile = 24999] = "AttachedFile", kk[kk.FileDescription = 18046] = "FileDescription", kk[kk.FileName = 18030] = "FileName", kk[kk.FileMediaType = 18016] = "FileMediaType", kk[kk.FileData = 18012] = "FileData", kk[kk.FileUID = 18094] = "FileUID", kk[kk.Chapters = 272869232] = "Chapters", kk[kk.Tags = 307544935] = "Tags", kk[kk.Tag = 29555] = "Tag", kk[kk.Targets = 25536] = "Targets", kk[kk.TargetTypeValue = 26826] = "TargetTypeValue", kk[kk.TargetType = 25546] = "TargetType", kk[kk.TagTrackUID = 25541] = "TagTrackUID", kk[kk.TagEditionUID = 25545] = "TagEditionUID", kk[kk.TagChapterUID = 25540] = "TagChapterUID", kk[kk.TagAttachmentUID = 25542] = "TagAttachmentUID", kk[kk.SimpleTag = 26568] = "SimpleTag", kk[kk.TagName = 17827] = "TagName", kk[kk.TagLanguage = 17530] = "TagLanguage", kk[kk.TagString = 17543] = "TagString", kk[kk.TagBinary = 17541] = "TagBinary", kk[kk.ContentEncodings = 28032] = "ContentEncodings", kk[kk.ContentEncoding = 25152] = "ContentEncoding", kk[kk.ContentEncodingOrder = 20529] = "ContentEncodingOrder", kk[kk.ContentEncodingScope = 20530] = "ContentEncodingScope", kk[kk.ContentCompression = 20532] = "ContentCompression", kk[kk.ContentCompAlgo = 16980] = "ContentCompAlgo", kk[kk.ContentCompSettings = 16981] = "ContentCompSettings", kk[kk.ContentEncryption = 20533] = "ContentEncryption"
    }(AC || (AC = {}));
    AC.EBML, AC.Segment, AC.SeekHead, AC.Info, AC.Cluster, AC.Tracks, AC.Cues, AC.Attachments, AC.Chapters, AC.Tags;
    const yC = kk => kk < 256 ? 1 : kk < 65536 ? 2 : kk < 1 << 24 ? 3 : kk < 2 ** 32 ? 4 : kk < 2 ** 40 ? 5 : 6,
      UC = kk => kk < 256n ? 1 : kk < 65536n ? 2 : kk < 1n << 24n ? 3 : kk < 1n << 32n ? 4 : kk < 1n << 40n ? 5 : kk < 1n << 48n ? 6 : kk < 1n << 56n ? 7 : 8,
      RC = kk => kk >= -64 && kk < 64 ? 1 : kk >= -8192 && kk < 8192 ? 2 : kk >= -1048576 && kk < 1 << 20 ? 3 : kk >= -(1 << 27) && kk < 1 << 27 ? 4 : kk >= -(2 ** 34) && kk < 2 ** 34 ? 5 : 6;
    class lC {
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
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yC(kk),
          Ck = 0;
        switch (ek) {
          case 6:
            this.helperView.setUint8(Ck++, kk / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(Ck++, kk / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(Ck++, kk >> 24);
          case 3:
            this.helperView.setUint8(Ck++, kk >> 16);
          case 2:
            this.helperView.setUint8(Ck++, kk >> 8);
          case 1:
            this.helperView.setUint8(Ck++, kk);
            break;
          default:
            throw new Error("Bad unsigned int size " + ek)
        }
        this.writer.write(this.helper.subarray(0, Ck))
      }
      writeUnsignedBigInt(kk) {
        let ek = 0;
        for (let Ck = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UC(kk)) - 1; Ck >= 0; Ck--) this.helperView.setUint8(ek++, Number(kk >> BigInt(8 * Ck) & 0xffn));
        this.writer.write(this.helper.subarray(0, ek))
      }
      writeSignedInt(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RC(kk);
        kk < 0 && (kk += 2 ** (8 * ek)), this.writeUnsignedInt(kk, ek)
      }
      writeVarInt(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (kk => {
            if (kk < 127) return 1;
            if (kk < 16383) return 2;
            if (kk < 2097151) return 3;
            if (kk < 268435455) return 4;
            if (kk < 2 ** 35 - 1) return 5;
            if (kk < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + kk)
          })(kk),
          Ck = 0;
        switch (ek) {
          case 1:
            this.helperView.setUint8(Ck++, 128 | kk);
            break;
          case 2:
            this.helperView.setUint8(Ck++, 64 | kk >> 8), this.helperView.setUint8(Ck++, kk);
            break;
          case 3:
            this.helperView.setUint8(Ck++, 32 | kk >> 16), this.helperView.setUint8(Ck++, kk >> 8), this.helperView.setUint8(Ck++, kk);
            break;
          case 4:
            this.helperView.setUint8(Ck++, 16 | kk >> 24), this.helperView.setUint8(Ck++, kk >> 16), this.helperView.setUint8(Ck++, kk >> 8), this.helperView.setUint8(Ck++, kk);
            break;
          case 5:
            this.helperView.setUint8(Ck++, 8 | kk / 2 ** 32 & 7), this.helperView.setUint8(Ck++, kk >> 24), this.helperView.setUint8(Ck++, kk >> 16), this.helperView.setUint8(Ck++, kk >> 8), this.helperView.setUint8(Ck++, kk);
            break;
          case 6:
            this.helperView.setUint8(Ck++, 4 | kk / 2 ** 40 & 3), this.helperView.setUint8(Ck++, kk / 2 ** 32 | 0), this.helperView.setUint8(Ck++, kk >> 24), this.helperView.setUint8(Ck++, kk >> 16), this.helperView.setUint8(Ck++, kk >> 8), this.helperView.setUint8(Ck++, kk);
            break;
          default:
            throw new Error("Bad EBML varint size " + ek)
        }
        this.writer.write(this.helper.subarray(0, Ck))
      }
      writeAsciiString(kk) {
        this.writer.write(new Uint8Array(kk.split("").map((kk => kk.charCodeAt(0)))))
      }
      writeEBML(kk) {
        if (null !== kk)
          if (kk instanceof Uint8Array) this.writer.write(kk);
          else if (Array.isArray(kk))
          for (const ek of kk) this.writeEBML(ek);
        else if (this.offsets.set(kk, this.writer.getPos()), this.writeUnsignedInt(kk.id), Array.isArray(kk.data)) {
          const ek = this.writer.getPos(),
            Ck = -1 === kk.size ? 1 : kk.size ?? 4; - 1 === kk.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + Ck);
          const Xk = this.writer.getPos();
          if (this.dataOffsets.set(kk, Xk), this.writeEBML(kk.data), -1 !== kk.size) {
            const kk = this.writer.getPos() - Xk,
              Sk = this.writer.getPos();
            this.writer.seek(ek), this.writeVarInt(kk, Ck), this.writer.seek(Sk)
          }
        } else if ("number" === typeof kk.data) {
          const ek = kk.size ?? yC(kk.data);
          this.writeVarInt(ek), this.writeUnsignedInt(kk.data, ek)
        } else if ("bigint" === typeof kk.data) {
          const ek = kk.size ?? UC(kk.data);
          this.writeVarInt(ek), this.writeUnsignedBigInt(kk.data, ek)
        } else if ("string" === typeof kk.data) this.writeVarInt(kk.data.length), this.writeAsciiString(kk.data);
        else if (kk.data instanceof Uint8Array) this.writeVarInt(kk.data.byteLength, kk.size), this.writer.write(kk.data);
        else if (kk.data instanceof JC) this.writeVarInt(4), this.writeFloat32(kk.data.value);
        else if (kk.data instanceof PC) this.writeVarInt(8), this.writeFloat64(kk.data.value);
        else if (kk.data instanceof xC) {
          const ek = kk.size ?? RC(kk.data.value);
          this.writeVarInt(ek), this.writeSignedInt(kk.data.value, ek)
        } else if (kk.data instanceof cC) {
          const ek = ik.kd.encode(kk.data.value);
          this.writeVarInt(ek.length), this.writer.write(ek)
        } else(0, ik.J)(kk.data)
      }
    }
    const pC = {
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
    const nC = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class fC extends Qk {
      constructor(kk, ek) {
        super(kk), this.trackDatas = [], this.allTracksKnown = (0, ik.Bc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = ek
      }
      async start() {
        const kk = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new lC(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const ek of this.output.tracks) ek.isVideoTrack() && ek.metadata.decoderConfig ? this.getVideoTrackData(ek, ek.metadata.primingPacket ?? null, {
          decoderConfig: ek.metadata.decoderConfig
        }) : ek.isAudioTrack() && ek.metadata.decoderConfig && this.getAudioTrackData(ek, ek.metadata.primingPacket ?? null, {
          decoderConfig: ek.metadata.decoderConfig
        });
        kk()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const kk = {
          id: AC.EBML,
          data: [{
            id: AC.EBMLVersion,
            data: 1
          }, {
            id: AC.EBMLReadVersion,
            data: 1
          }, {
            id: AC.EBMLMaxIDLength,
            data: 4
          }, {
            id: AC.EBMLMaxSizeLength,
            data: 8
          }, {
            id: AC.DocType,
            data: this.format instanceof EC ? "webm" : "matroska"
          }, {
            id: AC.DocTypeVersion,
            data: 4
          }, {
            id: AC.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(kk), this.format._options.onEbmlHeader) {
          const {
            data: kk,
            start: ek
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(kk, ek)
        }
      }
      maybeCreateSeekHead(kk) {
        if (this.format._options.appendOnly) return;
        const ek = new Uint8Array([28, 83, 187, 107]),
          Ck = new Uint8Array([21, 73, 169, 102]),
          Xk = new Uint8Array([22, 84, 174, 107]),
          Sk = new Uint8Array([25, 65, 164, 105]),
          Tk = new Uint8Array([18, 84, 195, 103]),
          wk = {
            id: AC.SeekHead,
            data: [{
              id: AC.Seek,
              data: [{
                id: AC.SeekID,
                data: Ck
              }, {
                id: AC.SeekPosition,
                size: 5,
                data: kk ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: AC.Seek,
              data: [{
                id: AC.SeekID,
                data: Xk
              }, {
                id: AC.SeekPosition,
                size: 5,
                data: kk ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: AC.Seek,
              data: [{
                id: AC.SeekID,
                data: Sk
              }, {
                id: AC.SeekPosition,
                size: 5,
                data: kk ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: AC.Seek,
              data: [{
                id: AC.SeekID,
                data: Tk
              }, {
                id: AC.SeekPosition,
                size: 5,
                data: kk ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: AC.Seek,
              data: [{
                id: AC.SeekID,
                data: ek
              }, {
                id: AC.SeekPosition,
                size: 5,
                data: kk ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = wk
      }
      createSegmentInfo() {
        const kk = {
          id: AC.Duration,
          data: new PC(0)
        };
        this.segmentDuration = kk;
        const ek = {
          id: AC.Info,
          data: [{
            id: AC.TimestampScale,
            data: 1e6
          }, {
            id: AC.MuxingApp,
            data: ck.c
          }, {
            id: AC.WritingApp,
            data: ck.c
          }, this.format._options.appendOnly ? null : kk]
        };
        this.segmentInfo = ek
      }
      createTracks() {
        const kk = {
          id: AC.Tracks,
          data: []
        };
        this.tracksElement = kk;
        for (const ek of this.trackDatas) {
          let Ck = pC[ek.track.source._codec];
          (0, ik.K)(Ck), "audio" === ek.type && "dts" === ek.track.source._codec && ("dtse" === ek.info.decoderConfig.codec ? Ck = "A_DTS/EXPRESS" : "dtsl" === ek.info.decoderConfig.codec && (Ck = "A_DTS/LOSSLESS"));
          let Xk = 0;
          if ("audio" === ek.type && "opus" === ek.track.source._codec) {
            Xk = 8e7;
            const kk = ek.info.decoderConfig.description;
            if (kk) {
              const ek = (0, ik.vd)(kk),
                Ck = (0, Jk.ob)(ek);
              Xk = Math.round(Ck.preSkip / Sk.g * 1e9)
            }
          }
          kk.data.push({
            id: AC.TrackEntry,
            data: [{
              id: AC.TrackNumber,
              data: ek.track.id
            }, {
              id: AC.TrackUID,
              data: ek.track.id
            }, {
              id: AC.TrackType,
              data: nC[ek.type]
            }, !1 === ek.track.metadata.disposition?.default ? {
              id: AC.FlagDefault,
              data: 0
            } : null, ek.track.metadata.disposition?.forced ? {
              id: AC.FlagForced,
              data: 1
            } : null, ek.track.metadata.disposition?.hearingImpaired ? {
              id: AC.FlagHearingImpaired,
              data: 1
            } : null, ek.track.metadata.disposition?.visuallyImpaired ? {
              id: AC.FlagVisualImpaired,
              data: 1
            } : null, ek.track.metadata.disposition?.original ? {
              id: AC.FlagOriginal,
              data: 1
            } : null, ek.track.metadata.disposition?.commentary ? {
              id: AC.FlagCommentary,
              data: 1
            } : null, {
              id: AC.FlagLacing,
              data: 0
            }, {
              id: AC.Language,
              data: ek.track.metadata.languageCode ?? ik.D
            }, {
              id: AC.CodecID,
              data: Ck
            }, ek.codecPrivate ? {
              id: AC.CodecPrivate,
              data: (0, ik.vd)(ek.codecPrivate)
            } : null, Xk > 0 ? {
              id: AC.SeekPreRoll,
              data: Xk
            } : null, void 0 !== ek.track.metadata.name ? {
              id: AC.Name,
              data: new cC(ek.track.metadata.name)
            } : null, "video" === ek.type ? this.videoSpecificTrackInfo(ek) : null, "audio" === ek.type ? this.audioSpecificTrackInfo(ek) : null, "subtitle" === ek.type ? this.subtitleSpecificTrackInfo(ek) : null]
          })
        }
      }
      videoSpecificTrackInfo(kk) {
        const {
          frameRate: ek,
          transformationMatrix: Ck
        } = kk.track.metadata, Xk = [ek ? {
          id: AC.DefaultDuration,
          data: 1e9 / ek
        } : null];
        let Sk, Tk, wk;
        if (Ck) {
          Sk = (0, ik.eb)(Ck);
          const kk = (0, ik.uc)((0, ik.Kc)(-Sk), Ck);
          Tk = Math.sign(kk[0]), wk = Math.sign(kk[4]), -1 === wk && (wk = 1, Tk = -Tk, Sk = (0, ik.xc)(Sk + 180))
        } else Sk = kk.track.metadata.rotation ?? 0, Tk = kk.track.metadata.flip ? -1 : 1, wk = 1;
        const Gk = Sk ? (0, ik.xc)(-1 === Tk ? Sk : -Sk) : 0,
          Vk = Math.round(Math.acos(Tk) * ik.u),
          Yk = Math.round(Math.acos(wk) * ik.u),
          dk = !!kk.info.aspectRatio && kk.info.aspectRatio.num * kk.info.height !== kk.info.aspectRatio.den * kk.info.width,
          uk = kk.info.decoderConfig.colorSpace,
          Kk = {
            id: AC.Video,
            data: [{
              id: AC.PixelWidth,
              data: kk.info.width
            }, {
              id: AC.PixelHeight,
              data: kk.info.height
            }, dk ? {
              id: AC.DisplayWidth,
              data: kk.info.aspectRatio.num
            } : null, dk ? {
              id: AC.DisplayHeight,
              data: kk.info.aspectRatio.den
            } : null, dk ? {
              id: AC.DisplayUnit,
              data: 3
            } : null, kk.info.alphaMode ? {
              id: AC.AlphaMode,
              data: 1
            } : null, (0, ik.ab)(uk) ? null : {
              id: AC.Colour,
              data: [{
                id: AC.MatrixCoefficients,
                data: null != uk?.matrix ? ik.q[uk.matrix] : 2
              }, {
                id: AC.TransferCharacteristics,
                data: null != uk?.transfer ? ik.B[uk.transfer] : 2
              }, {
                id: AC.Primaries,
                data: null != uk?.primaries ? ik.h[uk.primaries] : 2
              }, {
                id: AC.Range,
                data: null != uk?.fullRange ? uk.fullRange ? 2 : 1 : 0
              }]
            }, Gk || Vk || Yk ? {
              id: AC.Projection,
              data: [{
                id: AC.ProjectionType,
                data: 0
              }, Vk ? {
                id: AC.ProjectionPoseYaw,
                data: new JC(Vk)
              } : null, Yk ? {
                id: AC.ProjectionPosePitch,
                data: new JC(Yk)
              } : null, Gk ? {
                id: AC.ProjectionPoseRoll,
                data: new JC((Gk + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return Xk.push(Kk), Xk
      }
      audioSpecificTrackInfo(kk) {
        const ek = Sk.k.includes(kk.track.source._codec) ? (0, Sk.G)(kk.track.source._codec) : null;
        return [{
          id: AC.Audio,
          data: [{
            id: AC.SamplingFrequency,
            data: new JC(kk.info.sampleRate)
          }, {
            id: AC.Channels,
            data: kk.info.numberOfChannels
          }, ek ? {
            id: AC.BitDepth,
            data: 8 * ek.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(kk) {
        return []
      }
      maybeCreateTags() {
        const kk = [],
          ek = (ek, Ck) => {
            kk.push({
              id: AC.SimpleTag,
              data: [{
                id: AC.TagName,
                data: new cC(ek)
              }, "string" === typeof Ck ? {
                id: AC.TagString,
                data: new cC(Ck)
              } : {
                id: AC.TagBinary,
                data: Ck
              }]
            })
          },
          Ck = this.output._metadataTags,
          Xk = new Set;
        for (const {
            key: Sk,
            value: Tk
          }
          of(0, ik.fc)(Ck)) switch (Sk) {
          case "title":
            ek("TITLE", Tk), Xk.add("TITLE");
            break;
          case "description":
            ek("DESCRIPTION", Tk), Xk.add("DESCRIPTION");
            break;
          case "artist":
            ek("ARTIST", Tk), Xk.add("ARTIST");
            break;
          case "album":
            ek("ALBUM", Tk), Xk.add("ALBUM");
            break;
          case "albumArtist":
            ek("ALBUM_ARTIST", Tk), Xk.add("ALBUM_ARTIST");
            break;
          case "genre":
            ek("GENRE", Tk), Xk.add("GENRE");
            break;
          case "beatsPerMinute":
            ek("BPM", Tk.toString()), Xk.add("BPM");
            break;
          case "comment":
            ek("COMMENT", Tk), Xk.add("COMMENT");
            break;
          case "lyrics":
            ek("LYRICS", Tk), Xk.add("LYRICS");
            break;
          case "date":
            ek("DATE", Tk.toISOString().slice(0, 10)), Xk.add("DATE");
            break;
          case "trackNumber":
            ek("PART_NUMBER", void 0 !== Ck.tracksTotal ? `${Tk}/${Ck.tracksTotal}` : Tk.toString()), Xk.add("PART_NUMBER");
            break;
          case "discNumber":
            ek("DISC", void 0 !== Ck.discsTotal ? `${Tk}/${Ck.discsTotal}` : Tk.toString()), Xk.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, ik.J)(Sk)
        }
        if (Ck.raw)
          for (const Sk in Ck.raw) {
            const kk = Ck.raw[Sk];
            null == kk || Xk.has(Sk) || ("string" === typeof kk || kk instanceof Uint8Array) && ek(Sk, kk)
          }
        0 !== kk.length && (this.tagsElement = {
          id: AC.Tags,
          data: [{
            id: AC.Tag,
            data: [{
              id: AC.Targets,
              data: [{
                id: AC.TargetTypeValue,
                data: 50
              }, {
                id: AC.TargetType,
                data: "MOVIE"
              }]
            }, ...kk]
          }]
        })
      }
      maybeCreateAttachments() {
        const kk = this.output._metadataTags,
          ek = [],
          Ck = new Set,
          Xk = kk.images ?? [];
        for (const Sk of Xk) {
          let kk, Xk = Sk.name;
          if (void 0 === Xk) {
            Xk = ("coverFront" === Sk.kind ? "cover" : "coverBack" === Sk.kind ? "back" : "image") + ((0, ik.vb)(Sk.mimeType) ?? "")
          }
          for (;;) {
            kk = 0n;
            for (let ek = 0; ek < 8; ek++) kk <<= 8n, kk |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== kk && !Ck.has(kk)) break
          }
          Ck.add(kk), ek.push({
            id: AC.AttachedFile,
            data: [void 0 !== Sk.description ? {
              id: AC.FileDescription,
              data: new cC(Sk.description)
            } : null, {
              id: AC.FileName,
              data: new cC(Xk)
            }, {
              id: AC.FileMediaType,
              data: Sk.mimeType
            }, {
              id: AC.FileData,
              data: Sk.data
            }, {
              id: AC.FileUID,
              data: kk
            }]
          })
        }
        for (const [Sk, Tk] of Object.entries(kk.raw ?? {})) {
          if (!(Tk instanceof Kk.e)) continue;
          /^\d+$/.test(Sk) && (Xk.find((kk => kk.mimeType === Tk.mimeType && (0, ik.yd)(kk.data, Tk.data))) || ek.push({
            id: AC.AttachedFile,
            data: [void 0 !== Tk.description ? {
              id: AC.FileDescription,
              data: new cC(Tk.description)
            } : null, {
              id: AC.FileName,
              data: new cC(Tk.name ?? "")
            }, {
              id: AC.FileMediaType,
              data: Tk.mimeType ?? ""
            }, {
              id: AC.FileData,
              data: Tk.data
            }, {
              id: AC.FileUID,
              data: BigInt(Sk)
            }]
          }))
        }
        0 !== ek.length && (this.attachmentsElement = {
          id: AC.Attachments,
          data: ek
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const kk = {
          id: AC.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = kk, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(kk), this.format._options.onSegmentHeader) {
          const {
            data: kk,
            start: ek
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(kk, ek)
        }
      }
      createCues() {
        this.cues = {
          id: AC.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, ik.K)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const kk of this.output.tracks)
          if (!kk.source._closed && !this.trackDatas.some((ek => ek.track === kk))) return !1;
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
          let ek = (kk.hasVideo ? "video/" : kk.hasAudio ? "audio/" : "application/") + (kk.isWebM ? "webm" : "x-matroska");
          kk.codecStrings.length > 0 && (ek += `; codecs="${[...new Set(kk.codecStrings.filter(Boolean))].join(", ")}"`);
          return ek
        })({
          isWebM: this.format instanceof EC,
          hasVideo: this.trackDatas.some((kk => "video" === kk.type)),
          hasAudio: this.trackDatas.some((kk => "audio" === kk.type)),
          codecStrings: kk
        })
      }
      getVideoTrackData(kk, ek, Ck) {
        const Xk = this.trackDatas.find((ek => ek.track === kk));
        if (Xk) return Xk;
        (0, Sk.M)(Ck, kk.source._codec), (0, ik.K)(Ck), (0, ik.K)(Ck.decoderConfig), (0, ik.K)(void 0 !== Ck.decoderConfig.codedWidth), (0, ik.K)(void 0 !== Ck.decoderConfig.codedHeight);
        const Tk = Ck.decoderConfig.displayAspectWidth,
          wk = Ck.decoderConfig.displayAspectHeight,
          Gk = void 0 === Tk || void 0 === wk ? null : (0, ik.gd)({
            num: Tk,
            den: wk
          }),
          Vk = {
            track: kk,
            type: "video",
            info: {
              width: Ck.decoderConfig.codedWidth,
              height: Ck.decoderConfig.codedHeight,
              aspectRatio: Gk,
              decoderConfig: Ck.decoderConfig,
              alphaMode: kk.metadata.canBeTransparent || (ek ? !!ek.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: Ck.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === kk.source._codec ? Vk.codecPrivate = new Uint8Array((0, Sk.z)(Vk.info.decoderConfig.codec)) : "av1" === kk.source._codec ? Vk.codecPrivate = new Uint8Array((0, Sk.w)(Vk.info.decoderConfig.codec)) : "prores" === kk.source._codec && (Vk.codecPrivate = ik.kd.encode(Ck.decoderConfig.codec)), this.trackDatas.push(Vk), this.trackDatas.sort(((kk, ek) => kk.track.id - ek.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Vk
      }
      getAudioTrackData(kk, ek, Ck) {
        const Tk = this.trackDatas.find((ek => ek.track === kk));
        if (Tk) return Tk;
        (0, Sk.H)(Ck, kk.source._codec), (0, ik.K)(Ck), (0, ik.K)(Ck.decoderConfig);
        const wk = {
          ...Ck.decoderConfig
        };
        let Vk = !1;
        if ("aac" === kk.source._codec && !wk.description) {
          if (!ek) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const kk = VC(Gk.tempFromBytes(ek.data));
          if (!kk) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const Ck = Xk.d[kk.samplingFrequencyIndex],
            Sk = Xk.b[kk.channelConfiguration];
          if (void 0 === Ck || void 0 === Sk) throw new Error("Invalid ADTS frame header.");
          wk.description = (0, Xk.f)({
            objectType: kk.objectType,
            outputSampleRate: Ck,
            outputNumberOfChannels: Sk
          }), Vk = !0
        }
        const Yk = {
          track: kk,
          type: "audio",
          info: {
            numberOfChannels: Ck.decoderConfig.numberOfChannels,
            sampleRate: Ck.decoderConfig.sampleRate,
            decoderConfig: wk,
            requiresAdtsStripping: Vk
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: wk.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(Yk), this.trackDatas.sort(((kk, ek) => kk.track.id - ek.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Yk
      }
      getSubtitleTrackData(kk, ek) {
        const Ck = this.trackDatas.find((ek => ek.track === kk));
        if (Ck) return Ck;
        (0, Sk.I)(ek), (0, ik.K)(ek), (0, ik.K)(ek.config);
        const Xk = {
          track: kk,
          type: "subtitle",
          info: {
            config: ek.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: ik.kd.encode(ek.config.description),
          closed: !1
        };
        return this.trackDatas.push(Xk), this.trackDatas.sort(((kk, ek) => kk.track.id - ek.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Xk
      }
      async addEncodedVideoPacket(kk, ek, Ck) {
        const Xk = await this.mutex.acquire();
        try {
          const Xk = this.getVideoTrackData(kk, ek, Ck);
          Xk.info.alphaMode ??= !!ek.sideData.alpha;
          let Sk = ek.data;
          if ("prores" === kk.source._codec) {
            if (Sk.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            Sk = Sk.subarray(8)
          }
          const Tk = "key" === ek.type;
          this.validateTimestamp(Xk.track, ek.timestamp, Tk);
          let wk = ek.timestamp,
            Gk = ek.duration;
          void 0 !== kk.metadata.frameRate && (wk = (0, ik.Mc)(wk, kk.metadata.frameRate), Gk = (0, ik.Mc)(Gk, kk.metadata.frameRate));
          const Vk = Xk.info.alphaMode ? ek.sideData.alpha ?? null : null,
            Yk = this.createInternalChunk(Sk, wk, Gk, ek.type, Vk);
          "vp9" === kk.source._codec && this.fixVP9ColorSpace(Xk, Yk), Xk.chunkQueue.push(Yk), await this.interleaveChunks()
        } finally {
          Xk()
        }
      }
      async addEncodedAudioPacket(kk, ek, Ck) {
        const Xk = await this.mutex.acquire();
        try {
          const Xk = this.getAudioTrackData(kk, ek, Ck);
          let Sk = ek.data;
          if (Xk.info.requiresAdtsStripping) {
            const kk = VC(Gk.tempFromBytes(Sk));
            if (!kk) throw new Error("Expected ADTS frame, didn't get one.");
            const ek = null === kk.crcCheck ? 7 : 9;
            Sk = Sk.subarray(ek)
          }
          const Tk = "key" === ek.type;
          this.validateTimestamp(Xk.track, ek.timestamp, Tk);
          const wk = this.createInternalChunk(Sk, ek.timestamp, ek.duration, ek.type);
          Xk.chunkQueue.push(wk), await this.interleaveChunks()
        } finally {
          Xk()
        }
      }
      async addSubtitleCue(kk, ek, Ck) {
        const Xk = await this.mutex.acquire();
        try {
          const Xk = this.getSubtitleTrackData(kk, Ck);
          this.validateTimestamp(Xk.track, ek.timestamp, !0);
          let Sk = ek.text;
          const Tk = Math.round(1e3 * ek.timestamp);
          xk.h.lastIndex = 0, Sk = Sk.replace(xk.h, (kk => {
            const ek = (0, xk.j)(kk.slice(1, -1)) - Tk;
            return `<${(0,xk.f)(ek)}>`
          }));
          const wk = ik.kd.encode(Sk),
            Gk = `${ek.settings??""}\n${ek.identifier??""}\n${ek.notes??""}`,
            Vk = this.createInternalChunk(wk, ek.timestamp, ek.duration, "key", Gk.trim() ? ik.kd.encode(Gk) : null);
          Xk.chunkQueue.push(Vk), await this.interleaveChunks()
        } finally {
          Xk()
        }
      }
      async interleaveChunks() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (kk || this.allTracksAreKnown()) {
          kk: for (;;) {
            let ek = null,
              Ck = 1 / 0;
            for (const Sk of this.trackDatas) {
              if (!kk && 0 === Sk.chunkQueue.length && !Sk.closed) break kk;
              Sk.chunkQueue.length > 0 && Sk.chunkQueue[0].timestamp < Ck && (ek = Sk, Ck = Sk.chunkQueue[0].timestamp)
            }
            if (!ek) break;
            const Xk = ek.chunkQueue.shift();
            this.writeBlock(ek, Xk)
          }
          kk || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(kk, ek) {
        if ("key" !== ek.type) return;
        if (!kk.info.decoderConfig.colorSpace || !kk.info.decoderConfig.colorSpace.matrix) return;
        const Ck = new Pk.d(ek.data);
        Ck.skipBits(2);
        const Xk = Ck.readBits(1),
          Sk = (Ck.readBits(1) << 1) + Xk;
        3 === Sk && Ck.skipBits(1);
        if (Ck.readBits(1)) return;
        if (0 !== Ck.readBits(1)) return;
        Ck.skipBits(2);
        if (4817730 !== Ck.readBits(24)) return;
        Sk >= 2 && Ck.skipBits(1);
        const Tk = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [kk.info.decoderConfig.colorSpace.matrix];
        (0, ik.Gd)(ek.data, Ck.pos, Ck.pos + 3, Tk)
      }
      createInternalChunk(kk, ek, Ck, Xk) {
        return {
          data: kk,
          type: Xk,
          timestamp: ek,
          duration: Ck,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(kk, ek) {
        this.segment || this.createSegment();
        const Ck = Math.round(1e3 * ek.timestamp),
          Xk = this.trackDatas.every((Ck => {
            if (kk === Ck) return "key" === ek.type;
            const Xk = Ck.chunkQueue[0];
            return Xk ? "key" === Xk.type : Ck.closed
          }));
        let Sk = !1;
        if (this.currentCluster) {
          (0, ik.K)(null !== this.currentClusterStartMsTimestamp), (0, ik.K)(null !== this.currentClusterMaxMsTimestamp);
          const kk = Ck - this.currentClusterStartMsTimestamp;
          Sk = Xk && Ck > this.currentClusterMaxMsTimestamp && kk >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || kk > 32767
        } else Sk = !0;
        Sk && this.createNewCluster(Ck);
        const Tk = Ck - this.currentClusterStartMsTimestamp;
        if (Tk < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const kk = this.format instanceof EC ? "WebM" : "Matroska";
            wk.d._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${kk}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const Gk = new Uint8Array(4),
          Vk = new DataView(Gk.buffer);
        Vk.setUint8(0, 128 | kk.track.id), Vk.setInt16(1, Tk, !1);
        const Yk = Math.round(1e3 * ek.duration);
        if (!!ek.additions || "subtitle" === kk.type) {
          const Xk = {
            id: AC.BlockGroup,
            data: [{
              id: AC.Block,
              data: [Gk, ek.data]
            }, "delta" === ek.type ? {
              id: AC.ReferenceBlock,
              data: new xC(kk.lastWrittenMsTimestamp - Ck)
            } : null, ek.additions ? {
              id: AC.BlockAdditions,
              data: [{
                id: AC.BlockMore,
                data: [{
                  id: AC.BlockAddID,
                  data: 1
                }, {
                  id: AC.BlockAdditional,
                  data: ek.additions
                }]
              }]
            } : null, Yk > 0 ? {
              id: AC.BlockDuration,
              data: Yk
            } : null]
          };
          this.ebmlWriter.writeEBML(Xk)
        } else {
          Vk.setUint8(3, Number("key" === ek.type) << 7);
          const kk = {
            id: AC.SimpleBlock,
            data: [Gk, ek.data]
          };
          this.ebmlWriter.writeEBML(kk)
        }
        this.startTimestamp = Math.min(this.startTimestamp, Ck), this.endTimestamp = Math.max(this.endTimestamp, Ck + Yk), kk.lastWrittenMsTimestamp = Ck, this.trackDatasInCurrentCluster.has(kk) || this.trackDatasInCurrentCluster.set(kk, {
          firstMsTimestamp: Ck
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, Ck)
      }
      createNewCluster(kk) {
        kk = Math.max(0, kk), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: AC.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: AC.Timestamp,
            data: kk
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = kk, this.currentClusterMaxMsTimestamp = kk, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, ik.K)(this.currentCluster), !this.format._options.appendOnly) {
          const kk = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            ek = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(kk, 5), this.writer.seek(ek)
        }
        if (this.format._options.onCluster) {
          (0, ik.K)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: kk,
            start: ek
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(kk, ek, this.currentClusterStartMsTimestamp / 1e3)
        }
        const kk = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          ek = new Map;
        for (const [Xk, {
            firstMsTimestamp: Sk
          }] of this.trackDatasInCurrentCluster) ek.has(Sk) || ek.set(Sk, []), ek.get(Sk).push(Xk);
        const Ck = [...ek.entries()].sort(((kk, ek) => kk[0] - ek[0]));
        for (const [Xk, Sk] of Ck)(0, ik.K)(this.cues), this.cues.data.push({
          id: AC.CuePoint,
          data: [{
            id: AC.CueTime,
            data: Math.max(0, Xk)
          }, ...Sk.map((ek => ({
            id: AC.CueTrackPositions,
            data: [{
              id: AC.CueTrack,
              data: ek.track.id
            }, {
              id: AC.CueClusterPosition,
              data: kk
            }]
          })))]
        })
      }
      async onTrackClose(kk) {
        const ek = await this.mutex.acquire(),
          Ck = this.trackDatas.find((ek => ek.track === kk));
        Ck && (Ck.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), ek()
      }
      async finalize() {
        const kk = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const ek of this.trackDatas) ek.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, ik.K)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const kk = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(kk, 6);
          const ek = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new PC(ek), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, ik.K)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        kk()
      }
    }
    const ZC = new Uint32Array(256);
    for (let sC = 0; sC < 256; sC++) {
      let kk = sC << 24;
      for (let ek = 0; ek < 8; ek++) kk = 2147483648 & kk ? kk << 1 ^ 79764919 : kk << 1;
      ZC[sC] = kk >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const aC = new Uint32Array(256);
    for (let sC = 0; sC < 256; sC++) {
      let kk = sC << 24;
      for (let ek = 0; ek < 8; ek++) kk = 2147483648 & kk ? kk << 1 ^ 79764919 : kk << 1;
      aC[sC] = kk >>> 0 & 4294967295
    }
    const qC = kk => {
        let ek = 4294967295;
        for (let Ck = 0; Ck < kk.length; Ck++) {
          const Xk = kk[Ck];
          ek = (ek << 8 ^ aC[ek >>> 24 ^ Xk]) >>> 0
        }
        return ek
      },
      bC = new Uint8Array(16);
    {
      const kk = (0, ik.rd)(bC);
      bC[0] = 0, kk.setUint16(1, 45069, !1), kk.setUint16(3, 1, !1), bC[5] = 193, bC[6] = 0, bC[7] = 0, kk.setUint16(8, 1, !1), kk.setUint16(10, 61440, !1), kk.setUint32(12, qC(bC.subarray(0, 12)), !1)
    }
    var rC;
    Ck(43691);
    ! function(kk) {
      kk[kk.PCM = 1] = "PCM", kk[kk.IEEE_FLOAT = 3] = "IEEE_FLOAT", kk[kk.ALAW = 6] = "ALAW", kk[kk.MULAW = 7] = "MULAW", kk[kk.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(rC || (rC = {}));
    Ck(43694), Ck(43705), Ck(43609);
    class MC {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((kk => Sk.m.includes(kk)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((kk => Sk.b.includes(kk)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((kk => Sk.l.includes(kk)))
      }
      _codecUnsupportedHint(kk) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class jC extends MC {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!kk || "object" !== typeof kk) throw new TypeError("options must be an object.");
        if (void 0 !== kk.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(kk.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== kk.minimumFragmentDuration && (!(0, ik.Rb)(kk.minimumFragmentDuration) || kk.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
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
        return new QC(kk, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class LC extends jC {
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
        return [...Sk.m, ...Sk.e, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...Sk.l]
      }
      _codecUnsupportedHint(kk) {
        return (new hC).getSupportedCodecs().includes(kk) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class zC extends jC {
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
        return [...Sk.m, ...Sk.e, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...Sk.l]
      }
    }
    class hC extends jC {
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
        return [...Sk.m, ...Sk.b]
      }
      _codecUnsupportedHint(kk) {
        return (new LC).getSupportedCodecs().includes(kk) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class DC extends MC {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!kk || "object" !== typeof kk) throw new TypeError("options must be an object.");
        if (void 0 !== kk.appendOnly && "boolean" !== typeof kk.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== kk.minimumClusterDuration && (!(0, ik.Rb)(kk.minimumClusterDuration) || kk.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== kk.onEbmlHeader && "function" !== typeof kk.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== kk.onSegmentHeader && "function" !== typeof kk.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== kk.onCluster && "function" !== typeof kk.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = kk
      }
      _createMuxer(kk) {
        return new fC(kk, this)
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
        return [...Sk.m, ...Sk.e, ...Sk.k.filter((kk => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(kk))), ...Sk.l]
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
    class EC extends DC {
      constructor(kk) {
        super(kk)
      }
      getSupportedCodecs() {
        return [...Sk.m.filter((kk => ["vp8", "vp9", "av1"].includes(kk))), ...Sk.b.filter((kk => ["opus", "vorbis"].includes(kk))), ...Sk.l]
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
        return (new DC).getSupportedCodecs().includes(kk) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  43609: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Ak
    });
    var Xk = Ck(43617),
      Sk = Ck(43619),
      Tk = Ck(43625),
      wk = Ck(43705),
      ik = Ck(43678),
      Gk = Ck(43672),
      Vk = Ck(43652),
      Yk = Ck(43691),
      dk = Ck(43640);
    const uk = ["video", "audio", "subtitle"];
    class Kk {
      constructor(kk, ek, Ck, Xk, Sk) {
        this.id = kk, this.output = ek, this.type = Ck, this.source = Xk, this.metadata = Sk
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
        if (!(kk instanceof Kk)) throw new TypeError("other must be an OutputTrack.");
        if (this === kk) return !1;
        const ek = (0, Xk.nd)(this.metadata.group),
          Ck = (0, Xk.nd)(kk.metadata.group);
        for (const Xk of ek) {
          if (this.type !== kk.type && Ck.some((kk => Xk === kk))) return !0;
          if (Ck.some((kk => Xk._pairedGroups.has(kk)))) return !0
        }
        return !1
      }
    }
    class Qk extends Kk {
      constructor(kk, ek, Ck, Xk) {
        super(kk, ek, "video", Ck, Xk)
      }
    }
    class Jk extends Kk {
      constructor(kk, ek, Ck, Xk) {
        super(kk, ek, "audio", Ck, Xk)
      }
    }
    class Pk extends Kk {
      constructor(kk, ek, Ck, Xk) {
        super(kk, ek, "subtitle", Ck, Xk)
      }
    }
    class xk {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(kk) {
        if (!(kk instanceof xk)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === kk) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(kk), kk._pairedGroups.add(this)
      }
    }
    const ck = kk => {
      if (!kk || "object" !== typeof kk) throw new TypeError("metadata must be an object.");
      if (void 0 !== kk.languageCode && !(0, Xk.Jb)(kk.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== kk.name && "string" !== typeof kk.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== kk.disposition && (0, Sk.t)(kk.disposition), void 0 !== kk.maximumPacketCount && (!Number.isInteger(kk.maximumPacketCount) || kk.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== kk.bitrate && (!Number.isFinite(kk.bitrate) || kk.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== kk.averageBitrate && (!Number.isFinite(kk.averageBitrate) || kk.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== kk.group && !(kk.group instanceof xk) && (!Array.isArray(kk.group) || kk.group.some((kk => !(kk instanceof xk))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class Ak extends Xk.k {
      get target() {
        const kk = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(kk);
        const ek = this._getRootTarget();
        if ((0, Xk.Wb)(ek)) throw new TypeError(kk);
        return ek
      }
      constructor(kk) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new xk, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new Xk.d, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !kk || "object" !== typeof kk) throw new TypeError("options must be an object.");
        if (!(kk.format instanceof Tk.k)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(kk.target instanceof ik.l || kk.target instanceof ik.j)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (kk.target instanceof ik.l && this._rememberTarget(kk.target), void 0 !== kk.initTarget && !(kk.initTarget instanceof ik.l) && "function" !== typeof kk.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== kk.onFinalize && "function" !== typeof kk.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = kk.format, this._target = kk.target, this._onFinalize = kk.onFinalize ?? null, this._initTarget = kk.initTarget ?? null, this._initTarget instanceof ik.l && this._rememberTarget(this._initTarget), this._muxer = kk.format._createMuxer(this)
      }
      _getTargetValidated(kk) {
        (0, Xk.K)(this._target instanceof ik.j);
        const ek = this._target.getTarget(kk),
          Ck = kk => {
            if (!(kk instanceof ik.l)) throw new TypeError("getTarget must return a Target.");
            return kk
          };
        return (0, Xk.Wb)(ek) ? ek.then(Ck) : Ck(ek)
      }
      async _getTarget(kk) {
        (0, Xk.K)(this._target instanceof ik.j);
        const ek = await this._getTargetValidated(kk);
        return this._emit("target", {
          target: ek,
          request: kk,
          isRoot: kk.isRoot
        }), "canceled" === this.state ? await ek._close() : this._rememberTarget(ek), ek
      }
      _rememberTarget(kk) {
        this._unfinalizedTargets.add(kk), kk.on("finalized", (() => this._unfinalizedTargets.delete(kk)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, Xk.K)(null !== this._initTarget), this._initTarget instanceof ik.l) return this._initTarget;
        const kk = await this._initTarget();
        return "canceled" === this.state ? await kk._close() : this._rememberTarget(kk), kk
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this._target instanceof ik.l) return this._emit("target", {
          target: this._target,
          request: null,
          isRoot: !0
        }), this._rootTarget = this._target, this._target;
        const kk = {
            path: this._target.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          ek = this._getTargetValidated(kk),
          Ck = ek => ("canceled" === this.state ? ek._close() : this._rememberTarget(ek), this._emit("target", {
            target: ek,
            request: kk,
            isRoot: !0
          }), this._rootTarget = ek, ek);
        return (0, Xk.Wb)(ek) ? this._rootTargetPromise = ek.then(Ck) : Ck(ek)
      }
      _getRootWriter(kk) {
        return this._rootWriterPromise ??= (async () => {
          const ek = await this._getRootTarget(),
            Ck = new Gk.d(ek, "boolean" === typeof kk ? kk : kk(ek));
          return Ck.start(), Ck
        })()
      }
      addVideoTrack(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(kk instanceof wk.r)) throw new TypeError("source must be a VideoSource.");
        if (ck(ek), void 0 !== ek.rotation && ![0, 90, 180, 270].includes(ek.rotation)) throw new TypeError(`Invalid video rotation: ${ek.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== ek.flip && "boolean" !== typeof ek.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== ek.transformationMatrix && (!Array.isArray(ek.transformationMatrix) || 9 !== ek.transformationMatrix.length || !ek.transformationMatrix.every((kk => Number.isFinite(kk))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== ek.frameRate && (!Number.isFinite(ek.frameRate) || ek.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${ek.frameRate}. Must be a positive number.`);
        if (void 0 !== ek.hasOnlyKeyPackets && "boolean" !== typeof ek.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== ek.canBeTransparent && "boolean" !== typeof ek.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== ek.decoderConfig && (0, dk.M)({
            decoderConfig: ek.decoderConfig
          }, kk._codec), void 0 !== ek.primingPacket) {
          if (!(ek.primingPacket instanceof Yk.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === ek.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const Ck = {
          ...ek
        };
        return Ck.group ??= this.defaultTrackGroup, this._addTrack(new Qk(this.tracks.length + 1, this, kk, Ck))
      }
      addAudioTrack(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(kk instanceof wk.e)) throw new TypeError("source must be an AudioSource.");
        if (ck(ek), void 0 !== ek.decoderConfig && (0, dk.H)({
            decoderConfig: ek.decoderConfig
          }, kk._codec), void 0 !== ek.primingPacket) {
          if (!(ek.primingPacket instanceof Yk.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === ek.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const Ck = {
          ...ek
        };
        return Ck.group ??= this.defaultTrackGroup, this._addTrack(new Jk(this.tracks.length + 1, this, kk, Ck))
      }
      addSubtitleTrack(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(kk instanceof wk.n)) throw new TypeError("source must be a SubtitleSource.");
        ck(ek);
        const Ck = {
          ...ek
        };
        return Ck.group ??= this.defaultTrackGroup, this._addTrack(new Pk(this.tracks.length + 1, this, kk, Ck))
      }
      setMetadataTags(kk) {
        if ((0, Sk.s)(kk), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = kk
      }
      _addTrack(kk) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (kk.source._connectedTrack) throw new Error("Source is already used for a track.");
        const ek = this.format.getSupportedTrackCounts(),
          Ck = this.tracks.reduce(((ek, Ck) => ek + (Ck.type === kk.type ? 1 : 0)), 0),
          Xk = ek[kk.type].max;
        if (Ck === Xk) throw new Error(0 === Xk ? `${this.format._name} does not support ${kk.type} tracks.` : `${this.format._name} does not support more than ${Xk} ${kk.type} track` + (1 === Xk ? "" : "s") + ".");
        const Sk = ek.total.max;
        if (this.tracks.length === Sk) throw new Error(`${this.format._name} does not support more than ${Sk} tracks` + (1 === Sk ? "" : "s") + " in total.");
        if (kk.isVideoTrack()) {
          const ek = this.format.getSupportedVideoCodecs();
          if (0 === ek.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(kk.source._codec));
          if (!ek.includes(kk.source._codec)) throw new Error(`Codec '${kk.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${ek.map((kk=>`'${kk}'`)).join(", ")}.` + this.format._codecUnsupportedHint(kk.source._codec))
        } else if (kk.isAudioTrack()) {
          const ek = this.format.getSupportedAudioCodecs();
          if (0 === ek.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(kk.source._codec));
          if (!ek.includes(kk.source._codec)) throw new Error(`Codec '${kk.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${ek.map((kk=>`'${kk}'`)).join(", ")}.` + this.format._codecUnsupportedHint(kk.source._codec))
        } else if (kk.isSubtitleTrack()) {
          const ek = this.format.getSupportedSubtitleCodecs();
          if (0 === ek.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(kk.source._codec));
          if (!ek.includes(kk.source._codec)) throw new Error(`Codec '${kk.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${ek.map((kk=>`'${kk}'`)).join(", ")}.` + this.format._codecUnsupportedHint(kk.source._codec))
        }
        return this.tracks.push(kk), kk.source._connectedTrack = kk, kk
      }
      hasEnoughTracks() {
        const kk = this.format.getSupportedTrackCounts();
        for (const Ck of uk) {
          if (this.tracks.reduce(((kk, ek) => kk + (ek.type === Ck ? 1 : 0)), 0) < kk[Ck].min) return !1
        }
        const ek = kk.total.min;
        return !(this.tracks.length < ek)
      }
      async start() {
        const kk = this.format.getSupportedTrackCounts();
        for (const Ck of uk) {
          const ek = this.tracks.reduce(((kk, ek) => kk + (ek.type === Ck ? 1 : 0)), 0),
            Xk = kk[Ck].min;
          if (ek < Xk) throw new Error(Xk === kk[Ck].max ? `${this.format._name} requires exactly ${Xk} ${Ck} track${1===Xk?"":"s"}.` : `${this.format._name} requires at least ${Xk} ${Ck} track${1===Xk?"":"s"}.`)
        }
        const ek = kk.total.min;
        if (this.tracks.length < ek) throw new Error(ek === kk.total.max ? `${this.format._name} requires exactly ${ek} track` + (1 === ek ? "" : "s") + "." : `${this.format._name} requires at least ${ek} track` + (1 === ek ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (Vk.d._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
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
        })() : void("finalized" === this.state && Vk.d._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (Vk.d._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const kk = await this._mutex.acquire();
          try {
            const kk = this.tracks.map((kk => kk.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(kk), await this._muxer.finalize(), this._rootWriterPromise) {
              const kk = await this._rootWriterPromise;
              kk.finalized || (await kk.flush(), await kk.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (ek) {
            throw this.state = "canceled", ek
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((kk => kk._close().catch((() => {}))))), this._unfinalizedTargets.clear(), kk()
          }
        })()
      }
    }
  },
  43691: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Tk,
      e: () => Sk
    });
    var Xk = Ck(43617);
    const Sk = new Uint8Array(0);
    class Tk {
      constructor(kk, ek, Ck, Xk) {
        let Tk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          wk = arguments.length > 5 ? arguments[5] : void 0,
          ik = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = kk, this.type = ek, this.timestamp = Ck, this.duration = Xk, this.sequenceNumber = Tk, kk === Sk && void 0 === wk) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === wk && (wk = kk.byteLength), !(kk instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== ek && "delta" !== ek) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(Ck)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(Xk) || Xk < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(Tk)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(wk) || wk < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== ik && ("object" !== typeof ik || !ik)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== ik?.alpha && !(ik.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== ik?.alphaByteLength && (!Number.isInteger(ik.alphaByteLength) || ik.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = wk, this.sideData = ik ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === Sk
      }
      get microsecondTimestamp() {
        return Math.trunc(Xk.y * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Xk.y * this.duration)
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
      static fromEncodedChunk(kk, ek) {
        if (!(kk instanceof EncodedVideoChunk || kk instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const Ck = new Uint8Array(kk.byteLength);
        return kk.copyTo(Ck), new Tk(Ck, kk.type, kk.timestamp / 1e6, (kk.duration ?? 0) / 1e6, void 0, void 0, ek)
      }
      clone(kk) {
        if (void 0 !== kk && ("object" !== typeof kk || null === kk)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== kk?.data && !(kk.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== kk?.type && "key" !== kk.type && "delta" !== kk.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== kk?.timestamp && !Number.isFinite(kk.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== kk?.duration && !Number.isFinite(kk.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== kk?.sequenceNumber && !Number.isFinite(kk.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== kk?.sideData && ("object" !== typeof kk.sideData || null === kk.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new Tk(kk?.data ?? this.data, kk?.type ?? this.type, kk?.timestamp ?? this.timestamp, kk?.duration ?? this.duration, kk?.sequenceNumber ?? this.sequenceNumber, this.byteLength, kk?.sideData ?? this.sideData)
      }
    }
  },
  43699: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => rk,
      g: () => Kk,
      k: () => sk,
      m: () => Dk,
      o: () => Uk
    });
    var Xk = Ck(43617),
      Sk = Ck(43652),
      Tk = function(kk, ek, Ck) {
        if (null !== ek && void 0 !== ek) {
          if ("object" !== typeof ek && "function" !== typeof ek) throw new TypeError("Object expected.");
          var Xk, Sk;
          if (Ck) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            Xk = ek[Symbol.asyncDispose]
          }
          if (void 0 === Xk) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            Xk = ek[Symbol.dispose], Ck && (Sk = Xk)
          }
          if ("function" !== typeof Xk) throw new TypeError("Object not disposable.");
          Sk && (Xk = function() {
            try {
              Sk.call(this)
            } catch (kk) {
              return Promise.reject(kk)
            }
          }), kk.stack.push({
            value: ek,
            dispose: Xk,
            async: Ck
          })
        } else Ck && kk.stack.push({
          async: !0
        });
        return ek
      },
      wk = function(kk) {
        return function(ek) {
          function Ck(Ck) {
            ek.error = ek.hasError ? new kk(Ck, ek.error, "An error was suppressed during disposal.") : Ck, ek.hasError = !0
          }
          var Xk, Sk = 0;
          return function kk() {
            for (; Xk = ek.stack.pop();) try {
              if (!Xk.async && 1 === Sk) return Sk = 0, ek.stack.push(Xk), Promise.resolve().then(kk);
              if (Xk.dispose) {
                var Tk = Xk.dispose.call(Xk.value);
                if (Xk.async) return Sk |= 2, Promise.resolve(Tk).then(kk, (function(ek) {
                  return Ck(ek), kk()
                }))
              } else Sk |= 1
            } catch (wk) {
              Ck(wk)
            }
            if (1 === Sk) return ek.hasError ? Promise.reject(ek.error) : Promise.resolve();
            if (ek.hasError) throw ek.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(kk, ek, Ck) {
        var Xk = new Error(Ck);
        return Xk.name = "SuppressedError", Xk.error = kk, Xk.suppressed = ek, Xk
      });
    (0, Xk.zc)();
    let ik = -1 / 0,
      Gk = -1 / 0,
      Vk = null;
    "undefined" !== typeof FinalizationRegistry && (Vk = new FinalizationRegistry((kk => {
      const ek = performance.now();
      "video" === kk.type ? (ek - ik >= 1e3 && (Sk.d._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), ik = ek), "undefined" !== typeof VideoFrame && kk.data instanceof VideoFrame && kk.data.close()) : (ek - Gk >= 1e3 && (Sk.d._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), Gk = ek), "undefined" !== typeof AudioData && kk.data instanceof AudioData && kk.data.close())
    })));
    class Yk {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const dk = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      uk = new Set(dk);
    class Kk {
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
        return Math.trunc(Xk.y * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Xk.y * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(kk, ek) {
        if (this._closed = !1, kk instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && kk instanceof SharedArrayBuffer || ArrayBuffer.isView(kk)) {
          if (!ek || "object" !== typeof ek) throw new TypeError("init must be an object.");
          if (void 0 === ek.format || !uk.has(ek.format)) throw new TypeError("init.format must be one of: " + dk.join(", "));
          if (!Number.isInteger(ek.codedWidth) || ek.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(ek.codedHeight) || ek.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== ek.rotation && ![0, 90, 180, 270].includes(ek.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== ek.flip && "boolean" !== typeof ek.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(ek.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== ek.duration && (!Number.isFinite(ek.duration) || ek.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== ek.layout) {
            if (!Array.isArray(ek.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const kk of ek.layout) {
              if (!kk || "object" !== typeof kk || Array.isArray(kk)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(kk.offset) || kk.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(kk.stride) || kk.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== ek.visibleRect && (0, Xk.Bd)(ek.visibleRect, "init.visibleRect"), void 0 !== ek.displayWidth && (!Number.isInteger(ek.displayWidth) || ek.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== ek.displayHeight && (!Number.isInteger(ek.displayHeight) || ek.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== ek.displayWidth !== (void 0 !== ek.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = ek.format, this.rotation = ek.rotation ?? 0, this.flip = ek.flip ?? !1, this.timestamp = ek.timestamp, this.duration = ek.duration ?? 0;
          const Ck = ek.layout ?? lk(ek.format, ek.codedWidth, ek.codedHeight);
          let Sk = ek.colorSpace ?? null;
          null === Sk && (Sk = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: ek.visibleRect?.left ?? 0,
            top: ek.visibleRect?.top ?? 0,
            width: ek.visibleRect?.width ?? ek.codedWidth,
            height: ek.visibleRect?.height ?? ek.codedHeight
          }, void 0 !== ek.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? ek.displayWidth : ek.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? ek.displayHeight : ek.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = ek._doNotCopy ? (0, Xk.vd)(kk) : (0, Xk.vd)(kk).slice(), this._layout = Ck, this.colorSpace = new ck(Sk)
        } else if ("undefined" !== typeof VideoFrame && kk instanceof VideoFrame) {
          if (void 0 !== ek?.rotation && ![0, 90, 180, 270].includes(ek.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== ek?.flip && "boolean" !== typeof ek.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== ek?.timestamp && !Number.isFinite(ek?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== ek?.duration && (!Number.isFinite(ek.duration) || ek.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== ek?.visibleRect && (0, Xk.Bd)(ek.visibleRect, "init.visibleRect"), this._data = kk, this._layout = null, this.format = kk.format, this.visibleRect = {
            left: kk.visibleRect?.x ?? 0,
            top: kk.visibleRect?.y ?? 0,
            width: kk.visibleRect?.width ?? kk.codedWidth,
            height: kk.visibleRect?.height ?? kk.codedHeight
          }, this.rotation = ek?.rotation ?? 0, this.flip = ek?.flip ?? !1, this.squarePixelWidth = kk.displayWidth, this.squarePixelHeight = kk.displayHeight, this.timestamp = ek?.timestamp ?? kk.timestamp / 1e6, this.duration = ek?.duration ?? (kk.duration ?? 0) / 1e6, this.colorSpace = new ck(kk.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && kk instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && kk instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && kk instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && kk instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && kk instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && kk instanceof OffscreenCanvas) {
          if (!ek || "object" !== typeof ek) throw new TypeError("init must be an object.");
          if (void 0 !== ek.rotation && ![0, 90, 180, 270].includes(ek.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== ek.flip && "boolean" !== typeof ek.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(ek.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== ek.duration && (!Number.isFinite(ek.duration) || ek.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== ek.visibleRect && (0, Xk.Bd)(ek.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new Kk(new VideoFrame(kk, {
            timestamp: Math.trunc(ek.timestamp * Xk.y),
            duration: Math.trunc((ek.duration ?? 0) * Xk.y) || void 0,
            visibleRect: ek.visibleRect && {
              x: ek.visibleRect.left,
              y: ek.visibleRect.top,
              width: ek.visibleRect.width,
              height: ek.visibleRect.height
            }
          }), ek);
          let Ck = 0,
            Sk = 0;
          if ("naturalWidth" in kk ? (Ck = kk.naturalWidth, Sk = kk.naturalHeight) : "videoWidth" in kk ? (Ck = kk.videoWidth, Sk = kk.videoHeight) : "width" in kk && (Ck = Number(kk.width), Sk = Number(kk.height)), !Ck || !Sk) throw new TypeError("Could not determine dimensions.");
          const Tk = ek.visibleRect ?? {
              left: 0,
              top: 0,
              width: Ck,
              height: Sk
            },
            wk = new OffscreenCanvas(Tk.width, Tk.height),
            ik = wk.getContext("2d", {
              alpha: (0, Xk.Gb)(),
              willReadFrequently: !0
            });
          if (!ik) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          ik.drawImage(kk, -Tk.left, -Tk.top), this._data = wk, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: Tk.width,
            height: Tk.height
          }, this.squarePixelWidth = Tk.width, this.squarePixelHeight = Tk.height, this.rotation = ek.rotation ?? 0, this.flip = ek.flip ?? !1, this.timestamp = ek.timestamp, this.duration = ek.duration ?? 0, this.colorSpace = new ck({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(kk instanceof Yk)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!ek || "object" !== typeof ek) throw new TypeError("init must be an object.");
          if (void 0 !== ek.rotation && ![0, 90, 180, 270].includes(ek.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== ek.flip && "boolean" !== typeof ek.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(ek.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== ek.duration && (!Number.isFinite(ek.duration) || ek.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = kk, kk._referenceCount++, this.format = kk.getFormat(), null !== this.format && !dk.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: kk.getCodedWidth(),
              height: kk.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = kk.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = kk.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = ek.rotation ?? 0, this.flip = ek.flip ?? !1, this.timestamp = ek.timestamp, this.duration = ek.duration ?? 0, this.colorSpace = kk.getColorSpace()
        }
        this.encodeOptions = ek?.encodeOptions ?? {}, this.pixelAspectRatio = (0, Xk.gd)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), Vk?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, Xk.K)(null !== this._data), this._data instanceof Yk ? new Kk(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : Ak(this._data) ? new Kk(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, Xk.K)(this._layout), new Kk(this._data, {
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
        })) : new Kk(this._data, {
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
        this._closed || (Vk?.unregister(this), this._data instanceof Yk ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : Ak(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (Rk(kk), this._closed) throw new Error("VideoSample is closed.");
        if (null == (kk.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (Ak(this._data)) return this._data.allocationSize(kk);
        return nk(this, kk).allocationSize
      }
      async copyTo(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, Xk.wb)(kk)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (Rk(ek), this._closed) throw new Error("VideoSample is closed.");
        if (null == (ek.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, Xk.K)(null !== this._data), Ak(this._data)) return this._data.copyTo(kk, ek);
        if (ek.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(ek.format)) {
          if (!(this._data instanceof Yk)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const Ck = this.toVideoFrame(),
              Xk = await Ck.copyTo(kk, ek);
            return Ck.close(), Xk
          } {
            const Ck = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const Xk = Tk(Ck, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, ek.colorSpace ?? "srgb"), !1);
              if (!(Xk instanceof Kk)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(Xk.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${Xk.format}' instead.`);
              return await Xk.copyTo(kk, ek)
            } catch (uk) {
              Ck.error = uk, Ck.hasError = !0
            } finally {
              wk(Ck)
            }
          }
        }
        const Ck = nk(this, ek);
        (0, Xk.K)(this.format);
        const Sk = (0, Xk.vd)(kk);
        if (Sk.byteLength < Ck.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${Ck.allocationSize}, Available: ${Sk.byteLength}`);
        const ik = pk(this.format);
        let Gk;
        if (this._data instanceof Yk) {
          let kk = this._data.getDataPlanes();
          if ((0, Xk.Wb)(kk) && (kk = await kk), !Array.isArray(kk) || kk.some((kk => !(kk.data instanceof Uint8Array) || !Number.isInteger(kk.stride) || kk.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          Gk = kk
        } else if (this._data instanceof Uint8Array)(0, Xk.K)(this._layout), (0, Xk.K)(this._layout.length === ik.length), Gk = this._layout.map(((kk, ek) => {
          const Ck = Math.ceil(this.codedHeight / ik[ek].heightDivisor);
          return {
            data: this._data.subarray(kk.offset, kk.offset + kk.stride * Ck),
            stride: kk.stride
          }
        }));
        else {
          const kk = this._data.getContext("2d");
          (0, Xk.K)(kk);
          const ek = kk.getImageData(0, 0, this.codedWidth, this.codedHeight);
          Gk = [{
            data: (0, Xk.vd)(ek.data),
            stride: 4 * this.codedWidth
          }]
        }
        const Vk = [],
          dk = ik.length;
        for (let Xk = 0; Xk < dk; Xk++) {
          const kk = Ck.computedLayouts[Xk],
            ek = Gk[Xk].stride,
            Tk = Gk[Xk].data;
          let wk = kk.sourceTop * ek;
          wk += kk.sourceLeftBytes;
          let ik = kk.destinationOffset;
          const Yk = kk.sourceWidthBytes,
            dk = {
              offset: ik,
              stride: kk.destinationStride
            };
          for (let Ck = 0; Ck < kk.sourceHeight; Ck++) {
            if (wk + Yk > Tk.byteLength) throw new Error("Source buffer OOB read.");
            if (ik + Yk > Sk.byteLength) throw new Error("Destination buffer OOB write.");
            const Ck = Tk.subarray(wk, wk + Yk);
            Sk.set(Ck, ik), wk += ek, ik += kk.destinationStride
          }
          Vk.push(dk)
        }
        if (void 0 !== ek.format) {
          const kk = this.format.startsWith("RGB") !== ek.format.startsWith("RGB"),
            Xk = this.format.includes("X") && ek.format.includes("A");
          if (kk || Xk)
            for (let ek = 0; ek < Ck.allocationSize; ek += 4) {
              if (kk) {
                const kk = Sk[ek],
                  Ck = Sk[ek + 2];
                Sk[ek] = Ck, Sk[ek + 2] = kk
              }
              Xk && (Sk[ek + 3] = 255)
            }
        }
        return Vk
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, Xk.K)(null !== this._data), this._data instanceof Yk) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const kk = this._data.getDataPlanes();
          if ((0, Xk.Wb)(kk)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const ek = kk.reduce(((kk, ek) => kk + ek.data.byteLength), 0),
            Ck = new Uint8Array(ek);
          let Sk = 0;
          const Tk = [];
          for (const Xk of kk) Ck.set(Xk.data, Sk), Tk.push(Sk), Sk += Xk.data.byteLength;
          return new VideoFrame(Ck, {
            format: this.format,
            layout: kk.map(((kk, ek) => ({
              offset: Tk[ek],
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
        return Ak(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, Xk.K)(this._layout), new VideoFrame(this._data, {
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
      draw(kk, ek, Ck, Xk, Sk, Tk, wk, ik, Gk) {
        let Vk = 0,
          Yk = 0,
          dk = this.displayWidth,
          uk = this.displayHeight,
          Kk = 0,
          Qk = 0,
          Jk = this.displayWidth,
          Pk = this.displayHeight;
        if (void 0 !== Tk ? (Vk = ek, Yk = Ck, dk = Xk, uk = Sk, Kk = Tk, Qk = wk, void 0 !== ik ? (Jk = ik, Pk = Gk) : (Jk = dk, Pk = uk)) : (Kk = ek, Qk = Ck, void 0 !== Xk && (Jk = Xk, Pk = Sk)), !("undefined" !== typeof CanvasRenderingContext2D && kk instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && kk instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(Vk)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(Yk)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(dk) || dk < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(uk) || uk < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(Kk)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(Qk)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(Jk) || Jk < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(Pk) || Pk < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: Vk,
          sy: Yk,
          sWidth: dk,
          sHeight: uk
        } = this._unmapSourceRegion(Vk, Yk, dk, uk, this.rotation, this.flip));
        const xk = this.toCanvasImageSource();
        kk.save();
        const ck = Kk + Jk / 2,
          Ak = Qk + Pk / 2;
        kk.translate(ck, Ak), this.flip && kk.scale(-1, 1), kk.rotate(this.rotation * Math.PI / 180);
        const yk = this.rotation % 180 === 0 ? 1 : Jk / Pk;
        kk.scale(1 / yk, yk), kk.drawImage(xk, Vk, Yk, dk, uk, -Jk / 2, -Pk / 2, Jk, Pk), kk.restore()
      }
      drawWithFit(kk, ek) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && kk instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && kk instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!ek || "object" !== typeof ek) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(ek.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== ek.rotation && ![0, 90, 180, 270].includes(ek.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== ek.flip && "boolean" !== typeof ek.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== ek.crop && Uk(ek.crop, "options.");
        const Ck = kk.canvas.width,
          Xk = kk.canvas.height,
          Sk = ek.rotation ?? this.rotation,
          Tk = ek.flip ?? this.flip,
          [wk, ik] = Sk % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let Gk, Vk, Yk, dk, uk = ek.crop;
        uk && (uk = yk(uk, wk, ik));
        const {
          sx: Kk,
          sy: Qk,
          sWidth: Jk,
          sHeight: Pk
        } = this._unmapSourceRegion(ek.crop?.left ?? 0, ek.crop?.top ?? 0, ek.crop?.width ?? wk, ek.crop?.height ?? ik, Sk, Tk);
        if ("fill" === ek.fit) Gk = 0, Vk = 0, Yk = Ck, dk = Xk;
        else {
          const [kk, Sk] = ek.crop ? [ek.crop.width, ek.crop.height] : [wk, ik], Tk = "contain" === ek.fit ? Math.min(Ck / kk, Xk / Sk) : Math.max(Ck / kk, Xk / Sk);
          Yk = kk * Tk, dk = Sk * Tk, Gk = (Ck - Yk) / 2, Vk = (Xk - dk) / 2
        }
        kk.save();
        const xk = Sk % 180 === 0 ? 1 : Yk / dk;
        kk.translate(Ck / 2, Xk / 2), Tk && kk.scale(-1, 1), kk.rotate(Sk * Math.PI / 180), kk.scale(1 / xk, xk), kk.translate(-Ck / 2, -Xk / 2), kk.drawImage(this.toCanvasImageSource(), Kk, Qk, Jk, Pk, Gk, Vk, Yk, dk), kk.restore()
      }
      _unmapSourceRegion(kk, ek, Ck, Xk, Sk, Tk) {
        if (Tk) {
          kk = (Sk % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - kk - Ck
        }
        return 90 === Sk ? [kk, ek, Ck, Xk] = [ek, this.squarePixelHeight - kk - Ck, Xk, Ck] : 180 === Sk ? [kk, ek] = [this.squarePixelWidth - kk - Ck, this.squarePixelHeight - ek - Xk] : 270 === Sk && ([kk, ek, Ck, Xk] = [this.squarePixelWidth - ek - Xk, kk, Xk, Ck]), {
          sx: kk,
          sy: ek,
          sWidth: Ck,
          sHeight: Xk
        }
      }
      _drawWithFitAndMipmapping(kk, ek, Ck) {
        const Xk = kk.width,
          Sk = kk.height,
          [Tk, wk] = Ck.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          ik = Ck.crop ? Ck.crop.width : Tk,
          Gk = Ck.crop ? Ck.crop.height : wk;
        let Vk = 0;
        2 * Xk < ik && 2 * Sk < Gk && (Vk = Math.floor(Math.log2(Math.min(ik / Xk, Gk / Sk))));
        const Yk = Xk * 2 ** Vk,
          dk = Sk * 2 ** Vk,
          {
            canvas: uk,
            context: Kk,
            isNew: Qk
          } = Vk > 0 ? xk(Yk, dk) : {
            canvas: kk,
            context: ek,
            isNew: Ck.targetIsFresh
          };
        Kk.imageSmoothingQuality = "high", Ck.fillBlack ? (Kk.fillStyle = "black", Kk.fillRect(0, 0, Yk, dk)) : Qk || Kk.clearRect(0, 0, Yk, dk), this.drawWithFit(Kk, {
          fit: Ck.fit,
          rotation: Ck.rotation,
          flip: Ck.flip,
          crop: Ck.crop
        }), Kk.globalCompositeOperation = "copy";
        for (let Jk = Vk; Jk > 1; Jk--) {
          const kk = Xk * 2 ** Jk,
            ek = Sk * 2 ** Jk;
          Kk.drawImage(uk, 0, 0, kk, ek, 0, 0, kk / 2, ek / 2)
        }
        Kk.globalCompositeOperation = "source-over", Vk > 0 && (ek.imageSmoothingQuality = "high", ek.globalCompositeOperation = "copy", ek.drawImage(uk, 0, 0, 2 * Xk, 2 * Sk, 0, 0, Xk, Sk), ek.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, Xk.K)(null !== this._data), this._data instanceof Yk || this._data instanceof Uint8Array) {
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
        if (void 0 !== kk.crop && Uk(kk.crop, "options."), void 0 !== kk.alpha && !["keep", "discard"].includes(kk.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: ek,
          flip: Ck
        } = (0, Xk.bb)(this.rotation, this.flip, kk.rotate ?? 0, kk.flip ?? !1), [Sk, Tk] = ek % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let wk = kk.crop;
        wk && (wk = yk(wk, Sk, Tk));
        const ik = wk ? wk.width : Sk,
          Gk = wk ? wk.height : Tk,
          Vk = ik / Gk;
        let Yk, dk;
        void 0 !== kk.width && void 0 === kk.height ? (Yk = kk.width, dk = Yk / Vk) : void 0 === kk.width && void 0 !== kk.height ? (dk = kk.height, Yk = dk * Vk) : void 0 !== kk.width && void 0 !== kk.height ? (Yk = kk.width, dk = kk.height) : (Yk = ik, dk = Gk), Yk = (0, Xk.Pc)(Yk, kk.roundDimensionsTo ?? 1), dk = (0, Xk.Pc)(dk, kk.roundDimensionsTo ?? 1);
        const uk = {
          width: Yk,
          height: dk,
          fit: kk.fit ?? "fill",
          rotation: ek,
          flip: Ck,
          crop: wk ?? {
            left: 0,
            top: 0,
            width: Sk,
            height: Tk
          },
          alpha: kk.alpha ?? "keep"
        };
        for (const Kk of Qk) {
          let kk = Kk(this, uk);
          if ((0, Xk.Wb)(kk) && (kk = await kk), null !== kk) return kk
        }
        const {
          canvas: Jk,
          context: Pk,
          isNew: ck
        } = xk(uk.width, uk.height);
        return this._drawWithFitAndMipmapping(Jk, Pk, {
          fit: uk.fit,
          rotation: uk.rotation,
          flip: uk.flip,
          crop: uk.crop,
          targetIsFresh: ck,
          fillBlack: "discard" === uk.alpha
        }), new Kk(Jk, {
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
    const Qk = [],
      Jk = [];
    let Pk = 0;
    const xk = (kk, ek) => {
      for (const Xk of Jk)
        if (Xk.canvas.width === kk && Xk.canvas.height === ek) return Xk.age = Pk++, {
          canvas: Xk.canvas,
          context: Xk.context,
          isNew: !1
        };
      let Ck;
      if ("undefined" !== typeof OffscreenCanvas) Ck = new OffscreenCanvas(kk, ek);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        Ck = document.createElement("canvas"), Ck.width = kk, Ck.height = ek
      }
      const Sk = Ck.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!Sk) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return Jk.length >= 3 && Jk.splice((0, Xk.G)(Jk, (kk => kk.age)), 1), Jk.push({
        canvas: Ck,
        context: Sk,
        age: Pk++
      }), {
        canvas: Ck,
        context: Sk,
        isNew: !0
      }
    };
    class ck {
      constructor(kk) {
        if (void 0 !== kk) {
          if (!kk || "object" !== typeof kk) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const ek = Object.keys(Xk.h);
          if (null != kk.primaries && !ek.includes(kk.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${ek.join(", ")}.`);
          const Ck = Object.keys(Xk.B);
          if (null != kk.transfer && !Ck.includes(kk.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${Ck.join(", ")}.`);
          const Sk = Object.keys(Xk.q);
          if (null != kk.matrix && !Sk.includes(kk.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${Sk.join(", ")}.`);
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
    const Ak = kk => "undefined" !== typeof VideoFrame && kk instanceof VideoFrame,
      yk = (kk, ek, Ck) => {
        const Sk = Math.min(kk.left, ek),
          Tk = Math.min(kk.top, Ck),
          wk = Math.min(kk.width, ek - Sk),
          ik = Math.min(kk.height, Ck - Tk);
        return (0, Xk.K)(wk >= 0), (0, Xk.K)(ik >= 0), {
          left: Sk,
          top: Tk,
          width: wk,
          height: ik
        }
      },
      Uk = (kk, ek) => {
        if (!kk || "object" !== typeof kk) throw new TypeError(ek + "crop, when provided, must be an object.");
        if (!Number.isInteger(kk.left) || kk.left < 0) throw new TypeError(ek + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(kk.top) || kk.top < 0) throw new TypeError(ek + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(kk.width) || kk.width < 0) throw new TypeError(ek + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(kk.height) || kk.height < 0) throw new TypeError(ek + "crop.height must be a non-negative integer.")
      },
      Rk = kk => {
        if (!kk || "object" !== typeof kk) throw new TypeError("options must be an object.");
        if (void 0 !== kk.colorSpace && !["display-p3", "srgb"].includes(kk.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== kk.format && "string" !== typeof kk.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== kk.layout) {
          if (!Array.isArray(kk.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const ek of kk.layout) {
            if (!ek || "object" !== typeof ek) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(ek.offset) || ek.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(ek.stride) || ek.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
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
      lk = (kk, ek, Ck) => {
        const Xk = pk(kk),
          Sk = [];
        let Tk = 0;
        for (const wk of Xk) {
          const kk = Math.ceil(ek / wk.widthDivisor),
            Xk = Math.ceil(Ck / wk.heightDivisor),
            ik = kk * wk.sampleBytes,
            Gk = ik * Xk;
          Sk.push({
            offset: Tk,
            stride: ik
          }), Tk += Gk
        }
        return Sk
      },
      pk = kk => {
        const ek = (kk, ek, Ck, Xk, Sk) => {
          const Tk = [{
            sampleBytes: kk,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: ek,
            widthDivisor: Ck,
            heightDivisor: Xk
          }, {
            sampleBytes: ek,
            widthDivisor: Ck,
            heightDivisor: Xk
          }];
          return Sk && Tk.push({
            sampleBytes: kk,
            widthDivisor: 1,
            heightDivisor: 1
          }), Tk
        };
        switch (kk) {
          case "I420":
            return ek(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return ek(2, 2, 2, 2, !1);
          case "I420A":
            return ek(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return ek(2, 2, 2, 2, !0);
          case "I422":
            return ek(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return ek(2, 2, 2, 1, !1);
          case "I422A":
            return ek(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return ek(2, 2, 2, 1, !0);
          case "I444":
            return ek(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return ek(2, 2, 1, 1, !1);
          case "I444A":
            return ek(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return ek(2, 2, 1, 1, !0);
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
            (0, Xk.J)(kk), (0, Xk.K)(!1)
        }
      },
      nk = (kk, ek) => {
        const Ck = {
            left: 0,
            top: 0,
            width: kk.codedWidth,
            height: kk.codedHeight
          },
          Xk = ek.rect,
          Sk = fk(Ck, Xk, kk.codedWidth, kk.codedHeight, kk.format),
          Tk = ek.layout;
        let wk;
        if (ek.format && ek.format !== kk.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(ek.format)) throw new Error("NotSupportedError: Invalid destination format.");
          wk = ek.format
        } else wk = kk.format;
        return ak(Sk, wk, Tk)
      },
      fk = (kk, ek, Ck, Xk, Sk) => {
        const Tk = {
          ...kk
        };
        if (void 0 !== ek) {
          if (0 === ek.width || 0 === ek.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((ek.x || 0) + (ek.width || 0) > Ck) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((ek.y || 0) + (ek.height || 0) > Xk) throw new TypeError("visibleRect exceeds codedHeight.");
          Tk.x = ek.x || 0, Tk.y = ek.y || 0, Tk.width = ek.width || 0, Tk.height = ek.height || 0
        }
        if (!Zk(Sk, Tk)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return Tk
      },
      Zk = (kk, ek) => {
        if (null === kk) return !0;
        const Ck = pk(kk);
        for (let Xk = 0; Xk < Ck.length; Xk++) {
          const kk = Ck[Xk],
            Sk = kk.widthDivisor,
            Tk = kk.heightDivisor;
          if ((ek.x || 0) % Sk !== 0) return !1;
          if ((ek.y || 0) % Tk !== 0) return !1
        }
        return !0
      },
      ak = (kk, ek, Ck) => {
        const Xk = pk(ek),
          Sk = Xk.length;
        if (void 0 !== Ck && Ck.length !== Sk) throw new TypeError(`Layout must have ${Sk} planes.`);
        let Tk = 0;
        const wk = [],
          ik = [];
        for (let Gk = 0; Gk < Sk; Gk++) {
          const ek = Xk[Gk],
            Sk = ek.sampleBytes,
            Vk = ek.widthDivisor,
            Yk = ek.heightDivisor,
            dk = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (dk.sourceTop = Math.ceil(Math.trunc(kk.y || 0) / Yk), dk.sourceHeight = Math.ceil(Math.trunc(kk.height || 0) / Yk), dk.sourceLeftBytes = Math.floor(Math.trunc(kk.x || 0) / Vk) * Sk, dk.sourceWidthBytes = Math.floor(Math.trunc(kk.width || 0) / Vk) * Sk, void 0 !== Ck) {
            const kk = Ck[Gk];
            if (kk.stride < dk.sourceWidthBytes) throw new TypeError(`Stride for plane ${Gk} is too small.`);
            dk.destinationOffset = kk.offset, dk.destinationStride = kk.stride
          } else dk.destinationOffset = Tk, dk.destinationStride = dk.sourceWidthBytes;
          const uk = dk.destinationStride * dk.sourceHeight + dk.destinationOffset;
          if (uk > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          ik.push(uk), Tk = Math.max(Tk, uk);
          for (let kk = 0; kk < Gk; kk++) {
            const ek = wk[kk];
            if (!(ik[Gk] <= ek.destinationOffset || ik[kk] <= dk.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          wk.push(dk)
        }
        return {
          allocationSize: Tk,
          computedLayouts: wk
        }
      },
      qk = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class bk {
      constructor() {
        this._referenceCount = 0
      }
    }
    class rk {
      get microsecondTimestamp() {
        return Math.trunc(Xk.y * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Xk.y * this.duration)
      }
      constructor(kk) {
        if (this._closed = !1, hk(kk)) {
          if (null === kk.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = kk, this.format = kk.format, this.sampleRate = kk.sampleRate, this.numberOfFrames = kk.numberOfFrames, this.numberOfChannels = kk.numberOfChannels, this.timestamp = kk.timestamp / 1e6, this.duration = kk.numberOfFrames / kk.sampleRate
        } else if (kk instanceof bk) {
          if (this._data = kk, kk._referenceCount++, this.format = kk.getFormat(), !qk.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = kk.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = kk.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = kk.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = kk.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!kk || "object" !== typeof kk) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!qk.has(kk.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(kk.sampleRate) || kk.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(kk.numberOfChannels) || 0 === kk.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(kk?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const ek = kk.data.byteLength / (Mk(kk.format) * kk.numberOfChannels);
          if (!Number.isInteger(ek)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let Ck;
          if (this.format = kk.format, this.sampleRate = kk.sampleRate, this.numberOfFrames = ek, this.numberOfChannels = kk.numberOfChannels, this.timestamp = kk.timestamp, this.duration = ek / kk.sampleRate, kk.data instanceof ArrayBuffer) Ck = new Uint8Array(kk.data);
          else {
            if (!ArrayBuffer.isView(kk.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            Ck = new Uint8Array(kk.data.buffer, kk.data.byteOffset, kk.data.byteLength)
          }
          const Xk = this.numberOfFrames * this.numberOfChannels * Mk(this.format);
          if (Ck.byteLength < Xk) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = Ck
        }
        Vk?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(kk) {
        if (!kk || "object" !== typeof kk) throw new TypeError("options must be an object.");
        if (!Number.isInteger(kk.planeIndex) || kk.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== kk.format && !qk.has(kk.format)) throw new TypeError("Invalid format.");
        if (void 0 !== kk.frameOffset && (!Number.isInteger(kk.frameOffset) || kk.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== kk.frameCount && (!Number.isInteger(kk.frameCount) || kk.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const ek = kk.format ?? this.format,
          Ck = kk.frameOffset ?? 0;
        if (Ck >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const Xk = void 0 !== kk.frameCount ? kk.frameCount : this.numberOfFrames - Ck;
        if (Xk > this.numberOfFrames - Ck) throw new RangeError("frameCount out of range");
        const Sk = Mk(ek),
          Tk = jk(ek);
        if (Tk && kk.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!Tk && 0 !== kk.planeIndex) throw new RangeError("planeIndex out of range");
        return (Tk ? Xk : Xk * this.numberOfChannels) * Sk
      }
      copyTo(kk, ek) {
        if (!(0, Xk.wb)(kk)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!ek || "object" !== typeof ek) throw new TypeError("options must be an object.");
        if (!Number.isInteger(ek.planeIndex) || ek.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== ek.format && !qk.has(ek.format)) throw new TypeError("Invalid format.");
        if (void 0 !== ek.frameOffset && (!Number.isInteger(ek.frameOffset) || ek.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== ek.frameCount && (!Number.isInteger(ek.frameCount) || ek.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: Ck,
          frameCount: Sk,
          frameOffset: Tk
        } = ek;
        let {
          planeIndex: wk
        } = ek, ik = this.format;
        const Gk = Ck ?? this.format;
        if (!Gk) throw new Error("Destination format not determined");
        const Vk = this.numberOfFrames,
          Yk = this.numberOfChannels,
          dk = Tk ?? 0;
        if (dk >= Vk) throw new RangeError("frameOffset out of range");
        const uk = void 0 !== Sk ? Sk : Vk - dk;
        if (uk > Vk - dk) throw new RangeError("frameCount out of range");
        const Kk = Mk(Gk),
          Qk = jk(Gk);
        if (Qk && wk >= Yk) throw new RangeError("planeIndex out of range");
        if (!Qk && 0 !== wk) throw new RangeError("planeIndex out of range");
        const Jk = (Qk ? uk : uk * Yk) * Kk;
        if (kk.byteLength < Jk) throw new RangeError("Destination buffer is too small");
        const Pk = (0, Xk.rd)(kk),
          xk = zk(Gk);
        if (hk(this._data)) {
          if ((0, Xk.$b)() && Yk > 2 && Gk !== ik) return void Ek(this._data, Pk, ik, Gk, Yk, wk, dk, uk);
          try {
            return void this._data.copyTo(kk, {
              planeIndex: wk,
              frameOffset: dk,
              frameCount: uk,
              format: Gk
            })
          } catch (lk) {
            if ("f32-planar" === Gk) throw lk;
            ik = "f32-planar"
          }
        }
        const ck = Lk(ik),
          Ak = Mk(ik),
          yk = jk(ik);
        let Uk;
        if (this._data instanceof bk) {
          const kk = kk => {
            const ek = this._data.getDataPlane(kk);
            if (!(ek instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const Ck = Vk * Ak * (yk ? 1 : Yk);
            if (ek.byteLength !== Ck) throw new TypeError(`Data plane ${kk} has invalid size. Expected exactly ${Ck} bytes, got ${ek.byteLength} bytes.`);
            return ek
          };
          if (yk)
            if (Qk) Uk = kk(wk), wk = 0;
            else {
              Uk = new Uint8Array(Vk * Ak * Yk);
              for (let ek = 0; ek < Yk; ek++) {
                const Ck = kk(ek);
                Uk.set(Ck, ek * Vk * Ak)
              }
            }
          else Uk = kk(0)
        } else if (this._data instanceof Uint8Array) Uk = this._data;
        else if ((0, Xk.K)("f32-planar" === ik), Qk) Uk = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: wk
        })), this._data.copyTo(Uk, {
          format: "f32-planar",
          planeIndex: wk
        }), wk = 0;
        else {
          Uk = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * Yk);
          for (let kk = 0; kk < Yk; kk++) this._data.copyTo(Uk.subarray(kk * Vk * Ak, (kk + 1) * Vk * Ak), {
            format: "f32-planar",
            planeIndex: kk
          })
        }
        const Rk = (0, Xk.rd)(Uk);
        for (let Xk = 0; Xk < uk; Xk++)
          if (Qk) {
            let kk;
            kk = yk ? (wk * Vk + (Xk + dk)) * Ak : ((Xk + dk) * Yk + wk) * Ak;
            xk(Pk, Xk * Kk, ck(Rk, kk))
          } else
            for (let kk = 0; kk < Yk; kk++) {
              let ek;
              ek = yk ? (kk * Vk + (Xk + dk)) * Ak : ((Xk + dk) * Yk + kk) * Ak;
              xk(Pk, (Xk * Yk + kk) * Kk, ck(Rk, ek))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof bk) {
          const kk = new rk(this._data);
          return kk.setTimestamp(this.timestamp), kk
        }
        if (hk(this._data)) {
          const kk = new rk(this._data.clone());
          return kk.setTimestamp(this.timestamp), kk
        }
        return new rk({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(kk) || kk < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(ek) || ek < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (kk > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (ek > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (ek < kk) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const Ck = ek - kk,
          Xk = Mk(this.format);
        let Sk;
        if (jk(this.format)) {
          const ek = Ck * Xk;
          if (Sk = new Uint8Array(ek * this.numberOfChannels), Ck > 0)
            for (let Xk = 0; Xk < this.numberOfChannels; Xk++) this.copyTo(Sk.subarray(Xk * ek, (Xk + 1) * ek), {
              planeIndex: Xk,
              format: this.format,
              frameOffset: kk,
              frameCount: Ck
            })
        } else Sk = new Uint8Array(Ck * this.numberOfChannels * Xk), Ck > 0 && this.copyTo(Sk, {
          planeIndex: 0,
          format: this.format,
          frameOffset: kk,
          frameCount: Ck
        });
        return new rk({
          data: Sk,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + kk / this.sampleRate
        })
      }
      close() {
        this._closed || (Vk?.unregister(this), this._data instanceof bk ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : hk(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof bk ? this._createAudioDataFromData() : hk(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (jk(this.format)) {
          const kk = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            ek = new ArrayBuffer(kk * this.numberOfChannels);
          for (let Ck = 0; Ck < this.numberOfChannels; Ck++) this.copyTo(new Uint8Array(ek, Ck * kk, kk), {
            planeIndex: Ck,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: ek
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
          ek = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let Ck = 0; Ck < this.numberOfChannels; Ck++) this.copyTo(ek, {
          planeIndex: Ck,
          format: "f32-planar"
        }), kk.copyToChannel(ek, Ck);
        return kk
      }
      setTimestamp(kk) {
        if (!Number.isFinite(kk)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = kk
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(kk, ek) {
        if (!(kk instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const Ck = kk.numberOfChannels,
          Xk = kk.sampleRate,
          Sk = kk.length,
          Tk = Math.floor(24e4 / Ck);
        let wk = 0,
          ik = Sk;
        for (; ik > 0;) {
          const Sk = Math.min(Tk, ik),
            Gk = new Float32Array(Ck * Sk);
          for (let ek = 0; ek < Ck; ek++) kk.copyFromChannel(Gk.subarray(ek * Sk, (ek + 1) * Sk), ek, wk);
          yield new rk({
            format: "f32-planar",
            sampleRate: Xk,
            numberOfFrames: Sk,
            numberOfChannels: Ck,
            timestamp: ek + wk / Xk,
            data: Gk
          }), wk += Sk, ik -= Sk
        }
      }
      static fromAudioBuffer(kk, ek) {
        if (!(kk instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const Ck = kk.numberOfChannels,
          Xk = kk.sampleRate,
          Sk = kk.length,
          Tk = Math.floor(24e4 / Ck);
        let wk = 0,
          ik = Sk;
        const Gk = [];
        for (; ik > 0;) {
          const Sk = Math.min(Tk, ik),
            Vk = new Float32Array(Ck * Sk);
          for (let ek = 0; ek < Ck; ek++) kk.copyFromChannel(Vk.subarray(ek * Sk, (ek + 1) * Sk), ek, wk);
          const Yk = new rk({
            format: "f32-planar",
            sampleRate: Xk,
            numberOfFrames: Sk,
            numberOfChannels: Ck,
            timestamp: ek + wk / Xk,
            data: Vk
          });
          Gk.push(Yk), wk += Sk, ik -= Sk
        }
        return Gk
      }
    }
    const Mk = kk => {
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
      jk = kk => {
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
      Lk = kk => {
        switch (kk) {
          case "u8":
          case "u8-planar":
            return (kk, ek) => (kk.getUint8(ek) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (kk, ek) => kk.getInt16(ek, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (kk, ek) => kk.getInt32(ek, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (kk, ek) => kk.getFloat32(ek, !0)
        }
      },
      zk = kk => {
        switch (kk) {
          case "u8":
          case "u8-planar":
            return (kk, ek, Ck) => kk.setUint8(ek, (0, Xk.W)(Math.round(128 * Ck) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (kk, ek, Ck) => kk.setInt16(ek, (0, Xk.W)(Math.round(32768 * Ck), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (kk, ek, Ck) => kk.setInt32(ek, (0, Xk.W)(Math.round(2147483648 * Ck), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (kk, ek, Ck) => kk.setFloat32(ek, Ck, !0)
        }
      },
      hk = kk => "undefined" !== typeof AudioData && kk instanceof AudioData,
      Dk = kk => {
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
      Ek = (kk, ek, Ck, Sk, Tk, wk, ik, Gk) => {
        const Vk = Lk(Ck),
          Yk = zk(Sk),
          dk = Mk(Ck),
          uk = Mk(Sk),
          Kk = jk(Ck);
        if (jk(Sk))
          if (Kk) {
            const Sk = new ArrayBuffer(Gk * dk),
              Tk = (0, Xk.rd)(Sk);
            kk.copyTo(Sk, {
              planeIndex: wk,
              frameOffset: ik,
              frameCount: Gk,
              format: Ck
            });
            for (let kk = 0; kk < Gk; kk++) {
              Yk(ek, kk * uk, Vk(Tk, kk * dk))
            }
          } else {
            const Sk = new ArrayBuffer(Gk * Tk * dk),
              Kk = (0, Xk.rd)(Sk);
            kk.copyTo(Sk, {
              planeIndex: 0,
              frameOffset: ik,
              frameCount: Gk,
              format: Ck
            });
            for (let kk = 0; kk < Gk; kk++) {
              Yk(ek, kk * uk, Vk(Kk, (kk * Tk + wk) * dk))
            }
          }
        else if (Kk) {
          const Sk = new ArrayBuffer(Gk * dk),
            wk = (0, Xk.rd)(Sk);
          for (let Xk = 0; Xk < Tk; Xk++) {
            kk.copyTo(Sk, {
              planeIndex: Xk,
              frameOffset: ik,
              frameCount: Gk,
              format: Ck
            });
            for (let kk = 0; kk < Gk; kk++) {
              Yk(ek, (kk * Tk + Xk) * uk, Vk(wk, kk * dk))
            }
          }
        } else {
          const Sk = new ArrayBuffer(Gk * Tk * dk),
            wk = (0, Xk.rd)(Sk);
          kk.copyTo(Sk, {
            planeIndex: 0,
            frameOffset: ik,
            frameCount: Gk,
            format: Ck
          });
          for (let kk = 0; kk < Gk; kk++)
            for (let Ck = 0; Ck < Tk; Ck++) {
              const Xk = kk * Tk + Ck;
              Yk(ek, Xk * uk, Vk(wk, Xk * dk))
            }
        }
      },
      sk = (kk, ek) => {
        const Ck = kk.allocationSize({
            format: ek,
            planeIndex: 0
          }),
          Xk = new ArrayBuffer(Ck);
        return kk.copyTo(Xk, {
          format: ek,
          planeIndex: 0
        }), new rk({
          data: Xk,
          format: ek,
          numberOfChannels: kk.numberOfChannels,
          sampleRate: kk.sampleRate,
          timestamp: kk.timestamp,
          duration: kk.duration
        })
      }
  },
  43665: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk,
      f: () => Vk,
      h: () => Tk,
      j: () => Gk
    });
    const Xk = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      Sk = /^WEBVTT(.|\n)*?\n{2}/,
      Tk = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class wk {
      constructor(kk) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = kk
      }
      parse(kk) {
        let ek;
        if (kk = kk.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), Xk.lastIndex = 0, !this.preambleText) {
          if (!Sk.test(kk)) throw new Error("WebVTT preamble incorrect.");
          ek = Xk.exec(kk);
          const Ck = kk.slice(0, ek?.index ?? kk.length).trimEnd();
          if (!Ck) throw new Error("No WebVTT preamble provided.");
          this.preambleText = Ck, ek && (kk = kk.slice(ek.index), Xk.lastIndex = 0)
        }
        for (; ek = Xk.exec(kk);) {
          const Ck = kk.slice(0, ek.index),
            Sk = ek[1],
            Tk = ek.index + ek[0].length,
            wk = kk.indexOf("\n", Tk) + 1,
            ik = kk.slice(Tk, wk).trim();
          let Vk = kk.indexOf("\n\n", Tk); - 1 === Vk && (Vk = kk.length);
          const Yk = Gk(ek[2]),
            dk = Gk(ek[3]) - Yk,
            uk = kk.slice(wk, Vk).trim();
          kk = kk.slice(Vk).trimStart(), Xk.lastIndex = 0;
          const Kk = {
              timestamp: Yk / 1e3,
              duration: dk / 1e3,
              text: uk,
              identifier: Sk,
              settings: ik,
              notes: Ck
            },
            Qk = {};
          this.preambleEmitted || (Qk.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(Kk, Qk)
        }
      }
    }
    const ik = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      Gk = kk => {
        const ek = ik.exec(kk);
        if (!ek) throw new Error("Expected match.");
        return 36e5 * Number(ek[1] || "0") + 6e4 * Number(ek[2]) + 1e3 * Number(ek[3]) + Number(ek[4])
      },
      Vk = kk => {
        const ek = Math.floor(kk / 36e5),
          Ck = Math.floor(kk % 36e5 / 6e4),
          Xk = Math.floor(kk % 6e4 / 1e3),
          Sk = kk % 1e3;
        return ek.toString().padStart(2, "0") + ":" + Ck.toString().padStart(2, "0") + ":" + Xk.toString().padStart(2, "0") + "." + Sk.toString().padStart(3, "0")
      }
  },
  43678: (kk, ek, Ck) => {
    var Xk;
    Ck.d(ek, {
      e: () => Vk,
      g: () => Yk,
      j: () => uk,
      l: () => wk
    });
    var Sk = Ck(43682),
      Tk = Ck(43617);
    "undefined" !== typeof(Xk || (Xk = Ck.t(Sk, 2))) && (Xk || (Xk = Ck.t(Sk, 2)));
    class wk extends Tk.k {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(kk) {
        !1 !== this._monotonicity && (this._monotonicity = kk)
      }
      _dispatchWrite(kk, ek) {
        this.onwrite?.(kk, ek), this._emit("write", {
          start: kk,
          end: ek
        })
      }
      slice(kk) {
        if (!Number.isInteger(kk) || kk < 0) throw new TypeError("offset must be a non-negative integer.");
        return new dk(this, kk)
      }
    }
    const ik = 65536,
      Gk = 2 ** 32;
    class Vk extends wk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !kk || "object" !== typeof kk) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== kk.onFinalize && "function" !== typeof kk.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = kk, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(ik, {
            maxByteLength: Gk
          })
        } catch {
          this._buffer = new ArrayBuffer(ik), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(ik);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(kk) {
        let ek = this._buffer.byteLength;
        for (; ek < kk;) ek *= 2;
        if (ek !== this._buffer.byteLength) {
          if (ek > Gk) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(ek);
          else {
            const kk = new ArrayBuffer(ek),
              Ck = new Uint8Array(kk);
            Ck.set(this._bytes, 0), this._buffer = kk, this._bytes = Ck
          }
        }
      }
      _start() {}
      _write(kk, ek) {
        this._ensureSize(ek + kk.byteLength), this._bytes.set(kk, ek), this._maxPos = Math.max(this._maxPos, ek + kk.byteLength), this._dispatchWrite(ek, ek + kk.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(kk, ek) {
        return this._bytes.slice(kk, ek)
      }
    }
    class Yk extends wk {
      _start() {}
      _write(kk, ek) {
        this._dispatchWrite(ek, ek + kk.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class dk extends wk {
      constructor(kk, ek) {
        super(), this._baseTarget = kk, this._offset = ek
      }
      _start() {}
      _write(kk, ek) {
        this._baseTarget._write(kk, this._offset + ek), this._dispatchWrite(ek, ek + kk.byteLength)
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
    class uk {
      constructor(kk, ek) {
        if (this.rootPath = kk, this.getTarget = ek, "string" !== typeof kk) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof ek) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  43658: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk
    });
    const Xk = "Mediabunny v1.61.3"
  },
  43672: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Sk
    });
    var Xk = Ck(43617);
    class Sk {
      constructor(kk, ek) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, kk._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = kk, kk._setMonotonicity(ek), kk._writerAcquired = !0
      }
      start() {
        (0, Xk.K)(!this.started), this.target._start(), this.started = !0
      }
      write(kk) {
        (0, Xk.K)(this.started && !this.finalized), this.maybeTrackWrites(kk), this.target._write(kk, this.pos), this.pos += kk.byteLength
      }
      seek(kk) {
        this.pos = kk
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, Xk.K)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, Xk.K)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(kk) {
        if (!this.trackedWrites) return;
        let ek = this.getPos();
        if (ek < this.trackedStart) {
          if (ek + kk.byteLength <= this.trackedStart) return;
          kk = kk.subarray(this.trackedStart - ek), ek = 0
        }
        const Ck = ek + kk.byteLength - this.trackedStart;
        let Xk = this.trackedWrites.byteLength;
        for (; Xk < Ck;) Xk *= 2;
        if (Xk !== this.trackedWrites.byteLength) {
          const kk = new Uint8Array(Xk);
          kk.set(this.trackedWrites, 0), this.trackedWrites = kk
        }
        this.trackedWrites.set(kk, ek - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, ek + kk.byteLength)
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