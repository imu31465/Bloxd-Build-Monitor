export const id = 348;
export const ids = [348];
export const modules = {
  44664: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Gk,
      g: () => ik,
      j: () => wk
    });
    var Xk = Ck(44672),
      Sk = Ck(8610),
      Tk = Ck(44680);

    function wk(kk) {
      return kk.payloadKind === Sk.Qc.Msgpack ? (0, Xk.c)(kk.payload) : void 0
    }

    function ik(kk, ek) {
      if (ek.payloadKind === Sk.Qc.Bytes || ek.payloadKind === Sk.Qc.MsgpackBin) return (0, Tk.e)(kk, ek.payload)
    }

    function Gk(kk) {
      return null !== kk && "object" === typeof kk
    }
  },
  44683: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => dk,
      d: () => uk,
      e: () => Kk,
      g: () => Yk,
      k: () => Pk
    });
    var Xk = Ck(8610),
      Sk = Ck(42553);
    const Tk = new Map,
      wk = new Set,
      ik = new Set;
    let Gk = 0,
      Vk = 0;

    function Yk(kk, ek) {
      let Ck = Tk.get(kk);
      return Ck || (Ck = new Set, Tk.set(kk, Ck)), Ck.add(ek), () => {
        Ck.delete(ek)
      }
    }

    function dk() {
      return 0 !== Gk
    }

    function uk(kk) {
      return wk.add(kk), () => {
        wk.delete(kk)
      }
    }

    function Kk(kk) {
      return ik.add(kk), () => {
        ik.delete(kk)
      }
    }
    const Qk = "A raw message listener threw";

    function Jk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wk;
      for (const Xk of ek) try {
        Xk()
      } catch (Ck) {
        kk ? (0, Sk.n)(Ck, Qk) : console.error(Qk, Ck)
      }
    }
    const Pk = {
      fire: function(kk) {
        if ("connection" === kk.type) {
          const ek = kk.phase === Xk._.Activated && kk.conn !== Gk && kk.conn > Vk,
            Ck = (kk.phase === Xk._.Left || kk.phase === Xk._.Closed) && kk.conn === Gk;
          return void(ek || Ck ? (Gk = ek ? kk.conn : 0, Jk(!0)) : kk.phase === Xk._.Resumed && 0 !== Gk && kk.conn > Vk && (Gk = kk.conn, Jk(!0, ik)))
        }
        const ek = Tk.get(kk.Qw);
        if (ek && kk.conn === Gk && 0 !== Gk)
          for (const Xk of ek) try {
            Xk(kk)
          } catch (Ck) {
            (0, Sk.n)(Ck, Qk)
          }
      },
      close: function(kk) {
        Vk = Math.max(Vk, kk, Gk), 0 !== Gk && (Gk = 0, Jk(!1))
      }
    }
  },
  44672: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Sk,
      f: () => Yk
    });
    const Xk = new TextDecoder;

    function Sk(kk) {
      const ek = new Tk(kk),
        Ck = ek.value();
      if (ek.at !== kk.length) throw new Error(`msgpack: ${kk.length-ek.at} bytes after the value`);
      return Ck
    }
    class Tk {
      constructor(kk) {
        this.bytes = kk, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(kk.buffer, kk.byteOffset, kk.byteLength)
      }
      value() {
        const kk = this.u8();
        if (kk <= 127) return kk;
        if (kk >= 224) return kk - 256;
        if (kk >= 128 && kk <= 143) return this.map(15 & kk);
        if (kk >= 144 && kk <= 159) return this.array(15 & kk);
        if (kk >= 160 && kk <= 191) return this.str(31 & kk);
        switch (kk) {
          case 192:
            return null;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            return this.bin(this.u8());
          case 197:
            return this.bin(this.u16());
          case 198:
            return this.bin(this.u32());
          case 199:
            return this.ext(this.u8());
          case 200:
            return this.ext(this.u16());
          case 201:
            return this.ext(this.u32());
          case 202:
            return this.view.getFloat32(this.take(4), !1);
          case 203:
            return this.view.getFloat64(this.take(8), !1);
          case 204:
            return this.u8();
          case 205:
            return this.u16();
          case 206:
            return this.u32();
          case 207:
            return this.int64(!1);
          case 208:
            return this.view.getInt8(this.take(1));
          case 209:
            return this.view.getInt16(this.take(2), !1);
          case 210:
            return this.view.getInt32(this.take(4), !1);
          case 211:
            return this.int64(!0);
          case 212:
            return this.ext(1);
          case 213:
            return this.ext(2);
          case 214:
            return this.ext(4);
          case 215:
            return this.ext(8);
          case 216:
            return this.ext(16);
          case 217:
            return this.str(this.u8());
          case 218:
            return this.str(this.u16());
          case 219:
            return this.str(this.u32());
          case 220:
            return this.array(this.u16());
          case 221:
            return this.array(this.u32());
          case 222:
            return this.map(this.u16());
          case 223:
            return this.map(this.u32());
          default:
            throw new Error(`msgpack: unknown byte 0x${kk.toString(16)} at ${this.at-1}`)
        }
      }
      take(kk) {
        const ek = this.at;
        if (ek + kk > this.bytes.length) throw new Error(`msgpack: ${kk} bytes past the end at ${ek}`);
        return this.at = ek + kk, ek
      }
      u8() {
        return this.view.getUint8(this.take(1))
      }
      u16() {
        return this.view.getUint16(this.take(2), !1)
      }
      u32() {
        return this.view.getUint32(this.take(4), !1)
      }
      int64(kk) {
        const ek = this.take(8);
        return kk ? this.view.getBigInt64(ek, !1) : this.view.getBigUint64(ek, !1)
      }
      str(kk) {
        const ek = this.take(kk),
          Ck = this.bytes;
        if (kk < 16) {
          let Sk = "";
          for (let Tk = ek; Tk < ek + kk; Tk++) {
            const wk = Ck[Tk];
            if (wk >= 128) return Xk.decode(Ck.subarray(ek, ek + kk));
            Sk += String.fromCharCode(wk)
          }
          return Sk
        }
        return Xk.decode(Ck.subarray(ek, ek + kk))
      }
      bin(kk) {
        const ek = this.take(kk);
        return this.bytes.subarray(ek, ek + kk)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(kk) {
        this.enter();
        const ek = [];
        for (let Ck = 0; Ck < kk; Ck++) ek.push(this.value());
        return this.depth--, ek
      }
      map(kk) {
        this.enter();
        const ek = {};
        for (let Ck = 0; Ck < kk; Ck++) {
          const kk = this.value(),
            Ck = this.value();
          ek["__proto__" === kk ? "__proto_" : String(kk)] = Ck
        }
        return this.depth--, ek
      }
      ext(kk) {
        const ek = this.view.getInt8(this.take(1)),
          Ck = this.take(kk);
        if (0 !== ek) {
          if (-1 === ek) {
            if (1 === kk) return new Date(NaN);
            if (4 === kk) return new Date(1e3 * this.view.getUint32(Ck, !1));
            if (8 === kk) {
              const kk = this.view.getUint32(Ck, !1),
                ek = kk >>> 2,
                Xk = 4294967296 * (3 & kk) + this.view.getUint32(Ck + 4, !1);
              return new Date(1e3 * Xk + ek / 1e6)
            }
            if (12 === kk) {
              const kk = this.view.getUint32(Ck, !1),
                ek = 4294967296 * this.view.getInt32(Ck + 4, !1) + this.view.getUint32(Ck + 8, !1);
              return new Date(1e3 * ek + kk / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${ek} of ${kk} bytes`)
        }
      }
    }
    const wk = new TextEncoder,
      ik = -(2n ** 63n),
      Gk = 2n ** 63n - 1n,
      Vk = 2n ** 64n - 1n;

    function Yk(kk) {
      const ek = new dk;
      return ek.value(kk, 0), ek.bytes()
    }
    class dk {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(kk, ek) {
        if (ek > 512) throw new Error("msgpack: nested too deep");
        switch (typeof kk) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(kk ? 195 : 194);
          case "number":
            return void this.number(kk);
          case "bigint":
            return void this.bigint(kk);
          case "string":
            return void this.string(kk);
          case "object":
            if (null === kk) this.u8(192);
            else if (kk instanceof Uint8Array) this.head(kk.length, 196, -1, 197, 198), this.room(kk.length), this.buf.set(kk, this.at), this.at += kk.length;
            else if (Array.isArray(kk)) {
              this.head(kk.length, 220, 144, 220, 221);
              for (const Ck of kk) this.value(Ck, ek + 1)
            } else {
              var Ck, Xk;
              if (Object.getPrototypeOf(kk) !== Object.prototype && null !== Object.getPrototypeOf(kk)) throw new Error(`msgpack: can't encode a ${null!==(Ck=null===(Xk=kk.constructor)||void 0===Xk?void 0:Xk.name)&&void 0!==Ck?Ck:"object"}`);
              {
                const Ck = Object.keys(kk);
                this.head(Ck.length, 222, 128, 222, 223);
                for (const Xk of Ck) this.string(Xk), this.value(kk[Xk], ek + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof kk)
        }
      }
      number(kk) {
        Number.isInteger(kk) && kk >= -2147483648 && kk <= 4294967295 ? kk >= 0 ? kk < 128 ? this.u8(kk) : kk < 256 ? (this.u8(204), this.u8(kk)) : kk < 65536 ? (this.u8(205), this.u16(kk)) : (this.u8(206), this.u32(kk)) : kk >= -32 ? this.u8(kk + 256) : kk >= -128 ? (this.u8(208), this.u8(kk + 256)) : kk >= -32768 ? (this.u8(209), this.u16(kk + 65536)) : (this.u8(210), this.u32(kk >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, kk, !1), this.at += 8)
      }
      bigint(kk) {
        const ek = kk >= ik && kk <= Gk;
        if (!ek && (kk < 0n || kk > Vk)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(ek ? 211 : 207), this.room(8), ek ? this.view.setBigInt64(this.at, kk, !1) : this.view.setBigUint64(this.at, kk, !1), this.at += 8
      }
      string(kk) {
        const ek = wk.encode(kk);
        this.head(ek.length, 217, 160, 218, 219), this.room(ek.length), this.buf.set(ek, this.at), this.at += ek.length
      }
      head(kk, ek, Ck, Xk, Sk) {
        Ck >= 0 && kk < (160 === Ck ? 32 : 16) ? this.u8(Ck | kk) : ek !== Xk && kk < 256 ? (this.u8(ek), this.u8(kk)) : kk < 65536 ? (this.u8(Xk), this.u16(kk)) : (this.u8(Sk), this.u32(kk))
      }
      room(kk) {
        if (this.at + kk <= this.buf.length) return;
        let ek = 2 * this.buf.length;
        for (; ek < this.at + kk;) ek *= 2;
        const Ck = new Uint8Array(ek);
        Ck.set(this.buf.subarray(0, this.at)), this.buf = Ck, this.view = new DataView(Ck.buffer)
      }
      u8(kk) {
        this.room(1), this.buf[this.at++] = kk
      }
      u16(kk) {
        this.room(2), this.view.setUint16(this.at, kk, !1), this.at += 2
      }
      u32(kk) {
        this.room(4), this.view.setUint32(this.at, kk, !1), this.at += 4
      }
    }
  },
  44680: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => wk
    });
    var Xk = Ck(44657);
    const Sk = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class Tk {
      constructor(kk) {
        this.buf = kk, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let kk = this.u8(),
          ek = 127 & kk,
          Ck = 128;
        for (; 128 & kk;) {
          if (Ck > 2 ** 63) throw new RangeError("avro: varint too long");
          kk = this.u8(), ek += (127 & kk) * Ck, Ck *= 128
        }
        return ek % 2 === 1 ? -(ek + 1) / 2 : ek / 2
      }
      float() {
        const kk = this.take(4);
        return this.floats().getFloat32(kk, !0)
      }
      double() {
        const kk = this.take(8);
        return this.floats().getFloat64(kk, !0)
      }
      str() {
        const kk = this.size(),
          ek = this.take(kk),
          Ck = ek + kk;
        if (kk <= 32) {
          let kk = "";
          for (let Xk = ek; Xk < Ck; Xk++) {
            const Tk = this.buf[Xk];
            if (Tk >= 128) return Sk.decode(this.buf.subarray(ek, Ck));
            kk += String.fromCharCode(Tk)
          }
          return kk
        }
        return Sk.decode(this.buf.subarray(ek, Ck))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(kk) {
        const ek = this.take(kk);
        return this.buf.slice(ek, ek + kk)
      }
      index(kk) {
        const ek = this.long();
        if (!(ek >= 0 && ek < kk)) throw new RangeError(`avro: index ${ek} of ${kk}`);
        return ek
      }
      Gd(kk) {
        const ek = [];
        for (let Ck = this.long(); 0 !== Ck; Ck = this.long()) {
          Ck = this.block(Ck);
          for (let Xk = 0; Xk < Ck; Xk++) ek.push(kk(this))
        }
        return ek
      }
      map(kk) {
        const ek = {};
        for (let Ck = this.long(); 0 !== Ck; Ck = this.long()) {
          Ck = this.block(Ck);
          for (let Xk = 0; Xk < Ck; Xk++) {
            ek[this.str()] = kk(this)
          }
        }
        return ek
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(kk) {
        let ek = kk;
        if (ek < 0 && (ek = -ek, this.long()), ek > this.buf.length - this.at) throw new RangeError(`avro: block of ${ek} items in ${this.buf.length-this.at} bytes`);
        return ek
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const kk = this.long();
        if (kk < 0) throw new RangeError(`avro: length ${kk}`);
        return kk
      }
      u8() {
        const kk = this.buf[this.at];
        if (void 0 === kk) throw new RangeError("avro: truncated");
        return this.at++, kk
      }
      take(kk) {
        const ek = this.at;
        if (kk > this.buf.length - ek) throw new RangeError("avro: truncated");
        return this.at = ek + kk, ek
      }
    }

    function wk(kk, ek) {
      const Ck = new Tk(ek),
        Sk = (0, Xk.pb)(kk, Ck);
      return Ck.end(), Sk
    }
  },
  44657: (kk, ek, Ck) => {
    Ck.d(ek, {
      $: () => fk,
      C: () => wk,
      G: () => Zk,
      I: () => Sk,
      M: () => ik,
      Q: () => Kk,
      S: () => nk,
      T: () => pk,
      V: () => Rk,
      X: () => Yk,
      Z: () => dk,
      db: () => Qk,
      e: () => Uk,
      h: () => Pk,
      hb: () => Ak,
      i: () => xk,
      ib: () => Jk,
      j: () => ck,
      lb: () => Gk,
      n: () => lk,
      pb: () => ak,
      q: () => Xk,
      r: () => Tk,
      u: () => yk,
      w: () => uk,
      y: () => Vk
    });
    const Xk = 2,
      Sk = 12,
      Tk = 27,
      wk = 40,
      ik = 52,
      Gk = 59,
      Vk = 63,
      Yk = 83,
      dk = 84,
      uk = 89,
      Kk = 91,
      Qk = 93,
      Jk = 94,
      Pk = 95,
      xk = 97,
      ck = 101,
      Ak = 102,
      yk = 73,
      Uk = 16,
      Rk = 86,
      lk = 60,
      pk = 17,
      nk = 56,
      fk = 100,
      Zk = 81;

    function ak(kk, ek) {
      switch (kk) {
        case Xk:
          return function(kk) {
            return {
              XX: gk(kk),
              TX: kk.float(),
              wX: kk.long()
            }
          }(ek);
        case Sk:
          return function(kk) {
            return {
              YS: jk(kk),
              dS: jk(kk)
            }
          }(ek);
        case Tk:
          return function(kk) {
            return {
              Vk: kk.bool(),
              Yk: jk(kk)
            }
          }(ek);
        case wk:
          return ek.str();
        case ik:
          return function(kk) {
            return {
              id: kk.long(),
              RS: we(kk)
            }
          }(ek);
        case Gk:
          return function(kk) {
            return {
              BX: jk(kk),
              FX: Ge(kk)
            }
          }(ek);
        case Vk:
          return ek.str();
        case Yk:
        case dk:
          return ek.long();
        case uk:
          return function(kk) {
            return {
              sT: kk.long(),
              IT: kk.bool(),
              tT: kk.float()
            }
          }(ek);
        case Kk:
          return ek.long();
        case Qk:
          return function(kk) {
            return {
              Oo: kk.bool(),
              Bo: de(kk)
            }
          }(ek);
        case Jk:
          return function(kk) {
            return {
              id: kk.str(),
              position: Ye(kk),
              xS: ue(kk),
              style: sk(kk),
              yS: kk.bool()
            }
          }(ek);
        case Pk:
          return function(kk) {
            return {
              id: jk(kk)
            }
          }(ek);
        case xk:
          return function(kk) {
            return {
              VX: kk.long(),
              YX: kk.str(),
              dX: oe(kk),
              uX: oe(kk),
              KX: jk(kk),
              QX: jk(kk),
              JX: jk(kk),
              PX: jk(kk),
              xX: jk(kk),
              cX: oe(kk),
              AX: oe(kk),
              yX: jk(kk),
              UX: jk(kk),
              RX: jk(kk)
            }
          }(ek);
        case ck:
          return ek.str();
        case Ak:
          return ek.long();
        case yk:
          return function(kk) {
            return {
              QT: kk.long(),
              JT: kk.str(),
              PT: kk.float()
            }
          }(ek);
        case Uk:
          return function(kk) {
            return {
              Fo: kk.bool(),
              kT: jk(kk),
              eT: kk.str(),
              CT: Qe(kk),
              XT: Qe(kk),
              ST: kk.bool(),
              oT: kk.long(),
              TT: Je(kk)
            }
          }(ek);
        case Rk:
          return function(kk) {
            return {
              Gk: jk(kk)
            }
          }(ek);
        case lk:
          return function(kk) {
            return {
              KC: kk.str(),
              QC: kk.str(),
              JC: Pe(kk),
              PC: kk.str(),
              xC: Fk(kk),
              cC: kk.float()
            }
          }(ek);
        case pk:
          return function(kk) {
            return {
              KC: kk.str(),
              QC: kk.str(),
              JC: Pe(kk)
            }
          }(ek);
        case nk:
          return function(kk) {
            return kk.Gd(xe)
          }(ek);
        case fk:
          return function(kk) {
            return {
              UT: Ae(kk),
              fT: Wk(kk)
            }
          }(ek);
        case Zk:
          return function(kk) {
            return {
              Xe: kk.bool(),
              Se: jk(kk),
              oe: Ue(kk),
              ie: Ee(kk),
              CC: kk.bool()
            }
          }(ek);
        default:
          throw new Error(`no reader for to-client message ${kk}`)
      }
    }

    function qk(kk) {
      return {
        entityName: kk.str()
      }
    }

    function bk(kk) {
      const ek = kk.index(4);
      return 0 === ek ? kk.str() : 1 === ek ? kk.long() : 2 === ek ? kk.bool() : qk(kk)
    }

    function rk(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return kk.map(bk)
      }(kk)
    }

    function Mk(kk) {
      return {
        translationKey: kk.str(),
        params: rk(kk)
      }
    }

    function jk(kk) {
      return 0 === kk.index(2) ? null : kk.str()
    }

    function Lk(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          color: jk(kk),
          colour: jk(kk),
          fontSize: jk(kk)
        }
      }(kk)
    }

    function zk(kk) {
      return {
        icon: kk.str(),
        style: Lk(kk)
      }
    }

    function hk(kk) {
      const ek = kk.index(3);
      return 0 === ek ? {
        string: kk.str()
      } : 1 === ek ? {
        styledEntityName: qk(kk)
      } : {
        styledTranslatedText: Mk(kk)
      }
    }

    function Dk(kk) {
      const ek = kk.index(3);
      return 0 === ek ? null : 1 === ek ? kk.str() : kk.long()
    }

    function Ek(kk) {
      return 0 === kk.index(2) ? null : kk.float()
    }

    function sk(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          color: jk(kk),
          colour: jk(kk),
          fontWeight: Dk(kk),
          fontStyle: jk(kk),
          fontSize: jk(kk),
          opacity: Ek(kk)
        }
      }(kk)
    }

    function Ik(kk) {
      return {
        str: hk(kk),
        style: sk(kk),
        clickableUrl: jk(kk)
      }
    }

    function tk(kk) {
      return kk.str()
    }

    function Wk(kk) {
      return kk.Gd(tk)
    }

    function Hk(kk) {
      return 0 === kk.index(2) ? null : Wk(kk)
    }

    function vk(kk) {
      return {
        type: kk.str(),
        progress: kk.float(),
        width: jk(kk),
        height: jk(kk),
        colours: Hk(kk),
        backgroundColour: jk(kk)
      }
    }

    function mk(kk) {
      return {
        type: kk.str(),
        action: kk.str(),
        style: sk(kk)
      }
    }

    function Ok(kk) {
      const ek = kk.index(7);
      return 0 === ek ? {
        string: kk.str()
      } : 1 === ek ? {
        entityName: qk(kk)
      } : 2 === ek ? {
        translatedText: Mk(kk)
      } : 3 === ek ? {
        styledIcon: zk(kk)
      } : 4 === ek ? {
        SX: Ik(kk)
      } : 5 === ek ? {
        styledProgressBar: vk(kk)
      } : {
        styledKeyBinding: mk(kk)
      }
    }

    function gk(kk) {
      return kk.Gd(Ok)
    }
    const Nk = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function Bk(kk) {
      return Nk[kk.index(5)]
    }

    function Fk(kk) {
      return 0 === kk.index(2) ? null : kk.double()
    }

    function ke(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          fS: Fk(kk),
          ZS: kk.double(),
          aS: kk.double(),
          qS: kk.bool(),
          description: gk(kk),
          bS: kk.str(),
          scale: Fk(kk),
          rotation: Fk(kk)
        }
      }(kk)
    }

    function ee(kk) {
      return 0 === kk.index(2) ? null : kk.bool()
    }

    function Ce(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          MS: kk.double(),
          icon: kk.str(),
          label: gk(kk),
          jS: kk.bool(),
          scale: Fk(kk),
          rotation: Fk(kk),
          LS: ee(kk)
        }
      }(kk)
    }

    function Xe(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          fS: Fk(kk),
          hS: kk.double(),
          DS: kk.double(),
          sS: kk.double(),
          gravity: kk.double(),
          tS: kk.double(),
          WS: kk.double(),
          HS: kk.double(),
          qS: kk.bool(),
          description: gk(kk),
          icon: jk(kk)
        }
      }(kk)
    }

    function Se(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          speed: kk.double(),
          mS: kk.double(),
          label: gk(kk),
          icon: jk(kk),
          scale: Fk(kk),
          rotation: Fk(kk)
        }
      }(kk)
    }

    function oe(kk) {
      return 0 === kk.index(2) ? null : kk.long()
    }

    function Te(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          gS: kk.long(),
          NS: kk.double(),
          BS: kk.double(),
          FS: oe(kk),
          label: gk(kk),
          icon: jk(kk)
        }
      }(kk)
    }

    function we(kk) {
      return {
        type: Bk(kk),
        progressBar: ke(kk),
        timedClick: Ce(kk),
        gravityBar: Xe(kk),
        precisionBar: Se(kk),
        rhythmClick: Te(kk)
      }
    }
    const ie = ["playerGone", "rateLimited"];

    function Ge(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return ie[kk.index(2)]
      }(kk)
    }

    function Ve(kk) {
      return kk.float()
    }

    function Ye(kk) {
      return kk.Gd(Ve)
    }

    function de(kk) {
      return 0 === kk.index(2) ? null : Ye(kk)
    }

    function ue(kk) {
      return 0 === kk.index(2) ? null : gk(kk)
    }

    function Ke(kk) {
      return kk.long()
    }

    function Qe(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return kk.Gd(Ke)
      }(kk)
    }

    function Je(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          SC: kk.str(),
          YC: kk.long()
        }
      }(kk)
    }

    function Pe(kk) {
      const ek = kk.index(3);
      return 0 === ek ? null : 1 === ek ? kk.str() : Mk(kk)
    }

    function xe(kk) {
      return {
        eS: kk.str(),
        CS: kk.str(),
        XS: kk.str()
      }
    }

    function ce(kk) {
      return {
        RT: kk.str(),
        lT: jk(kk),
        pT: jk(kk),
        nT: Wk(kk)
      }
    }

    function Ae(kk) {
      return kk.Gd(ce)
    }

    function ye(kk) {
      return {
        Te: kk.str(),
        x: kk.long(),
        y: kk.long(),
        z: kk.long()
      }
    }

    function Ue(kk) {
      return kk.Gd(ye)
    }

    function Re(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          ae: kk.float(),
          qe: kk.long(),
          Me: kk.long()
        }
      }(kk)
    }

    function le(kk) {
      return {
        blockName: kk.str(),
        Ae: kk.bool(),
        ye: kk.bool(),
        Ue: kk.bool(),
        Re: kk.float(),
        pe: kk.float(),
        ne: kk.long(),
        fe: Re(kk)
      }
    }

    function pe(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return kk.Gd(le)
      }(kk)
    }

    function ne(kk) {
      return {
        Pe: kk.str(),
        xe: pe(kk)
      }
    }

    function fe(kk) {
      return {
        blockName: kk.str(),
        frequency: kk.float()
      }
    }

    function Ze(kk) {
      return kk.Gd(fe)
    }

    function ae(kk) {
      return {
        ze: kk.str(),
        he: kk.str(),
        frequency: kk.float(),
        De: Ze(kk)
      }
    }

    function qe(kk) {
      return kk.Gd(ae)
    }

    function be(kk) {
      return {
        blockName: kk.str(),
        radius: kk.long(),
        te: kk.long(),
        Ye: kk.long(),
        de: kk.long(),
        He: kk.float()
      }
    }

    function re(kk) {
      return kk.Gd(be)
    }

    function Me(kk) {
      return {
        Ye: kk.long(),
        de: kk.long(),
        ue: kk.long(),
        Ke: kk.bool(),
        Qe: ne(kk),
        je: qe(kk),
        se: re(kk)
      }
    }

    function je(kk) {
      return kk.Gd(Me)
    }

    function Le(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          name: kk.str(),
          Be: jk(kk)
        }
      }(kk)
    }

    function ze(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          terrain: Le(kk),
          Fe: re(kk)
        }
      }(kk)
    }

    function he(kk) {
      return {
        x: kk.long(),
        z: kk.long()
      }
    }

    function De(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return kk.Gd(he)
      }(kk)
    }

    function Ee(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          layers: je(kk),
          Oe: ze(kk),
          kC: De(kk)
        }
      }(kk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);