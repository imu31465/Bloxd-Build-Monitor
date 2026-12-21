export const id = 352;
export const ids = [352];
export const modules = {
  43894: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => ck,
      e: () => Tk,
      g: () => wk
    });
    var rk = jk(43901),
      Yk = jk(7800),
      Qk = jk(43906);

    function wk(kk) {
      return kk.payloadKind === Yk.jc.Msgpack ? (0, rk.e)(kk.payload) : void 0
    }

    function Tk(kk, Rk) {
      if (Rk.payloadKind === Yk.jc.Bytes || Rk.payloadKind === Yk.jc.MsgpackBin) return (0, Qk.d)(kk, Rk.payload)
    }

    function ck(kk) {
      return null !== kk && "object" === typeof kk
    }
  },
  43912: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ak,
      f: () => Ck,
      j: () => Ek,
      l: () => Uk,
      n: () => Dk
    });
    var rk = jk(7800),
      Yk = jk(41673);
    const Qk = new Map,
      wk = new Set,
      Tk = new Set;
    let ck = 0,
      yk = 0;

    function Uk(kk, Rk) {
      let jk = Qk.get(kk);
      return jk || (jk = new Set, Qk.set(kk, jk)), jk.add(Rk), () => {
        jk.delete(Rk)
      }
    }

    function Ak() {
      return 0 !== ck
    }

    function Ck(kk) {
      return wk.add(kk), () => {
        wk.delete(kk)
      }
    }

    function Ek(kk) {
      return Tk.add(kk), () => {
        Tk.delete(kk)
      }
    }
    const Gk = "A raw message listener threw";

    function Lk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wk;
      for (const rk of Rk) try {
        rk()
      } catch (jk) {
        kk ? (0, Yk.n)(jk, Gk) : console.error(Gk, jk)
      }
    }
    const Dk = {
      fire: function(kk) {
        if ("connection" === kk.type) {
          const Rk = kk.phase === rk.w.Activated && kk.conn !== ck && kk.conn > yk,
            jk = (kk.phase === rk.w.Left || kk.phase === rk.w.Closed) && kk.conn === ck;
          return void(Rk || jk ? (ck = Rk ? kk.conn : 0, Lk(!0)) : kk.phase === rk.w.Resumed && 0 !== ck && kk.conn > yk && (ck = kk.conn, Lk(!0, Tk)))
        }
        const Rk = Qk.get(kk.TT);
        if (Rk && kk.conn === ck && 0 !== ck)
          for (const rk of Rk) try {
            rk(kk)
          } catch (jk) {
            (0, Yk.n)(jk, Gk)
          }
      },
      close: function(kk) {
        yk = Math.max(yk, kk, ck), 0 !== ck && (ck = 0, Lk(!1))
      }
    }
  },
  43901: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk,
      f: () => Uk
    });
    const rk = new TextDecoder;

    function Yk(kk) {
      const Rk = new Qk(kk),
        jk = Rk.value();
      if (Rk.at !== kk.length) throw new Error(`msgpack: ${kk.length-Rk.at} bytes after the value`);
      return jk
    }
    class Qk {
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
        const Rk = this.at;
        if (Rk + kk > this.bytes.length) throw new Error(`msgpack: ${kk} bytes past the end at ${Rk}`);
        return this.at = Rk + kk, Rk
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
        const Rk = this.take(8);
        return kk ? this.view.getBigInt64(Rk, !1) : this.view.getBigUint64(Rk, !1)
      }
      str(kk) {
        const Rk = this.take(kk),
          jk = this.bytes;
        if (kk < 16) {
          let Yk = "";
          for (let Qk = Rk; Qk < Rk + kk; Qk++) {
            const wk = jk[Qk];
            if (wk >= 128) return rk.decode(jk.subarray(Rk, Rk + kk));
            Yk += String.fromCharCode(wk)
          }
          return Yk
        }
        return rk.decode(jk.subarray(Rk, Rk + kk))
      }
      bin(kk) {
        const Rk = this.take(kk);
        return this.bytes.subarray(Rk, Rk + kk)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(kk) {
        this.enter();
        const Rk = [];
        for (let jk = 0; jk < kk; jk++) Rk.push(this.value());
        return this.depth--, Rk
      }
      map(kk) {
        this.enter();
        const Rk = {};
        for (let jk = 0; jk < kk; jk++) {
          const kk = this.value(),
            jk = this.value();
          Rk["__proto__" === kk ? "__proto_" : String(kk)] = jk
        }
        return this.depth--, Rk
      }
      ext(kk) {
        const Rk = this.view.getInt8(this.take(1)),
          jk = this.take(kk);
        if (0 !== Rk) {
          if (-1 === Rk) {
            if (1 === kk) return new Date(NaN);
            if (4 === kk) return new Date(1e3 * this.view.getUint32(jk, !1));
            if (8 === kk) {
              const kk = this.view.getUint32(jk, !1),
                Rk = kk >>> 2,
                rk = 4294967296 * (3 & kk) + this.view.getUint32(jk + 4, !1);
              return new Date(1e3 * rk + Rk / 1e6)
            }
            if (12 === kk) {
              const kk = this.view.getUint32(jk, !1),
                Rk = 4294967296 * this.view.getInt32(jk + 4, !1) + this.view.getUint32(jk + 8, !1);
              return new Date(1e3 * Rk + kk / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${Rk} of ${kk} bytes`)
        }
      }
    }
    const wk = new TextEncoder,
      Tk = -(2n ** 63n),
      ck = 2n ** 63n - 1n,
      yk = 2n ** 64n - 1n;

    function Uk(kk) {
      const Rk = new Ak;
      return Rk.value(kk, 0), Rk.bytes()
    }
    class Ak {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(kk, Rk) {
        if (Rk > 512) throw new Error("msgpack: nested too deep");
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
              for (const jk of kk) this.value(jk, Rk + 1)
            } else {
              var jk, rk;
              if (Object.getPrototypeOf(kk) !== Object.prototype && null !== Object.getPrototypeOf(kk)) throw new Error(`msgpack: can't encode a ${null!==(jk=null===(rk=kk.constructor)||void 0===rk?void 0:rk.name)&&void 0!==jk?jk:"object"}`);
              {
                const jk = Object.keys(kk);
                this.head(jk.length, 222, 128, 222, 223);
                for (const rk of jk) this.string(rk), this.value(kk[rk], Rk + 1)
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
        const Rk = kk >= Tk && kk <= ck;
        if (!Rk && (kk < 0n || kk > yk)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(Rk ? 211 : 207), this.room(8), Rk ? this.view.setBigInt64(this.at, kk, !1) : this.view.setBigUint64(this.at, kk, !1), this.at += 8
      }
      string(kk) {
        const Rk = wk.encode(kk);
        this.head(Rk.length, 217, 160, 218, 219), this.room(Rk.length), this.buf.set(Rk, this.at), this.at += Rk.length
      }
      head(kk, Rk, jk, rk, Yk) {
        jk >= 0 && kk < (160 === jk ? 32 : 16) ? this.u8(jk | kk) : Rk !== rk && kk < 256 ? (this.u8(Rk), this.u8(kk)) : kk < 65536 ? (this.u8(rk), this.u16(kk)) : (this.u8(Yk), this.u32(kk))
      }
      room(kk) {
        if (this.at + kk <= this.buf.length) return;
        let Rk = 2 * this.buf.length;
        for (; Rk < this.at + kk;) Rk *= 2;
        const jk = new Uint8Array(Rk);
        jk.set(this.buf.subarray(0, this.at)), this.buf = jk, this.view = new DataView(jk.buffer)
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
  43906: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk
    });
    var rk = jk(43886);
    const Yk = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class Qk {
      constructor(kk) {
        this.buf = kk, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let kk = this.u8(),
          Rk = 127 & kk,
          jk = 128;
        for (; 128 & kk;) {
          if (jk > 2 ** 63) throw new RangeError("avro: varint too long");
          kk = this.u8(), Rk += (127 & kk) * jk, jk *= 128
        }
        return Rk % 2 === 1 ? -(Rk + 1) / 2 : Rk / 2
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
          Rk = this.take(kk),
          jk = Rk + kk;
        if (kk <= 32) {
          let kk = "";
          for (let rk = Rk; rk < jk; rk++) {
            const Qk = this.buf[rk];
            if (Qk >= 128) return Yk.decode(this.buf.subarray(Rk, jk));
            kk += String.fromCharCode(Qk)
          }
          return kk
        }
        return Yk.decode(this.buf.subarray(Rk, jk))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(kk) {
        const Rk = this.take(kk);
        return this.buf.slice(Rk, Rk + kk)
      }
      index(kk) {
        const Rk = this.long();
        if (!(Rk >= 0 && Rk < kk)) throw new RangeError(`avro: index ${Rk} of ${kk}`);
        return Rk
      }
      IA(kk) {
        const Rk = [];
        for (let jk = this.long(); 0 !== jk; jk = this.long()) {
          jk = this.block(jk);
          for (let rk = 0; rk < jk; rk++) Rk.push(kk(this))
        }
        return Rk
      }
      map(kk) {
        const Rk = {};
        for (let jk = this.long(); 0 !== jk; jk = this.long()) {
          jk = this.block(jk);
          for (let rk = 0; rk < jk; rk++) {
            Rk[this.str()] = kk(this)
          }
        }
        return Rk
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(kk) {
        let Rk = kk;
        if (Rk < 0 && (Rk = -Rk, this.long()), Rk > this.buf.length - this.at) throw new RangeError(`avro: block of ${Rk} items in ${this.buf.length-this.at} bytes`);
        return Rk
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
        const Rk = this.at;
        if (kk > this.buf.length - Rk) throw new RangeError("avro: truncated");
        return this.at = Rk + kk, Rk
      }
    }

    function wk(kk, Rk) {
      const jk = new Qk(Rk),
        Yk = (0, rk.ib)(kk, jk);
      return jk.end(), Yk
    }
  },
  43886: (kk, Rk, jk) => {
    jk.d(Rk, {
      B: () => Yk,
      E: () => Tk,
      F: () => Ek,
      I: () => Kk,
      J: () => nk,
      K: () => Sk,
      N: () => Uk,
      R: () => Ak,
      U: () => ak,
      X: () => Gk,
      _: () => Ik,
      b: () => lk,
      bb: () => Lk,
      f: () => Dk,
      fb: () => ck,
      h: () => bk,
      ib: () => zk,
      j: () => Bk,
      m: () => qk,
      n: () => rk,
      p: () => Qk,
      s: () => dk,
      u: () => Ck,
      w: () => yk,
      y: () => wk,
      z: () => pk
    });
    const rk = 2,
      Yk = 12,
      Qk = 27,
      wk = 40,
      Tk = 52,
      ck = 59,
      yk = 63,
      Uk = 83,
      Ak = 84,
      Ck = 89,
      Ek = 91,
      Gk = 93,
      Lk = 94,
      Dk = 95,
      bk = 97,
      Bk = 101,
      Ik = 102,
      dk = 73,
      lk = 16,
      Sk = 86,
      qk = 60,
      nk = 17,
      Kk = 56,
      ak = 100,
      pk = 81;

    function zk(kk, Rk) {
      switch (kk) {
        case rk:
          return function(kk) {
            return {
              wR: ek(kk),
              UR: kk.float(),
              AR: kk.long()
            }
          }(Rk);
        case Yk:
          return function(kk) {
            return {
              KY: Xk(kk),
              aY: Xk(kk)
            }
          }(Rk);
        case Qk:
          return function(kk) {
            return {
              qY: kk.bool(),
              nY: Xk(kk)
            }
          }(Rk);
        case wk:
          return Rk.str();
        case Tk:
          return function(kk) {
            return {
              id: kk.long(),
              RQ: TR(kk)
            }
          }(Rk);
        case ck:
          return function(kk) {
            return {
              CR: Xk(kk),
              ER: yR(kk)
            }
          }(Rk);
        case yk:
          return Rk.str();
        case Uk:
        case Ak:
          return Rk.long();
        case Ck:
          return function(kk) {
            return {
              RR: kk.long(),
              jR: kk.bool(),
              rR: kk.float()
            }
          }(Rk);
        case Ek:
          return Rk.long();
        case Gk:
          return function(kk) {
            return {
              YR: kk.bool(),
              QR: CR(kk)
            }
          }(Rk);
        case Lk:
          return function(kk) {
            return {
              id: kk.str(),
              position: AR(kk),
              jY: ER(kk),
              style: ik(kk),
              YY: kk.bool()
            }
          }(Rk);
        case Dk:
          return function(kk) {
            return {
              id: Xk(kk)
            }
          }(Rk);
        case bk:
          return function(kk) {
            return {
              HY: kk.long(),
              ZY: kk.str(),
              oY: QR(kk),
              tY: QR(kk),
              XY: Xk(kk),
              xY: Xk(kk),
              JY: Xk(kk),
              NY: Xk(kk),
              vY: Xk(kk),
              fY: QR(kk),
              iY: QR(kk),
              VY: Xk(kk),
              sY: Xk(kk),
              uY: Xk(kk)
            }
          }(Rk);
        case Bk:
          return Rk.str();
        case Ik:
          return Rk.long();
        case dk:
          return function(kk) {
            return {
              Ok: kk.long(),
              Mk: kk.str(),
              kR: kk.float()
            }
          }(Rk);
        case lk:
          return function(kk) {
            return {
              LR: kk.bool(),
              DR: Xk(kk),
              bR: kk.str(),
              BR: LR(kk),
              IR: LR(kk),
              dR: kk.bool(),
              lR: kk.long(),
              qR: DR(kk)
            }
          }(Rk);
        case Sk:
          return function(kk) {
            return {
              Ij: Xk(kk)
            }
          }(Rk);
        case qk:
          return function(kk) {
            return {
              Lr: kk.str(),
              Dr: kk.str(),
              br: bR(kk),
              Br: kk.str(),
              Ir: Mk(kk),
              dr: kk.float()
            }
          }(Rk);
        case nk:
          return function(kk) {
            return {
              Lr: kk.str(),
              Dr: kk.str(),
              br: bR(kk)
            }
          }(Rk);
        case Kk:
          return function(kk) {
            return kk.IA(BR)
          }(Rk);
        case ak:
          return function(kk) {
            return {
              Jk: dR(kk),
              Vk: uk(kk)
            }
          }(Rk);
        case pk:
          return function(kk) {
            return {
              pR: kk.bool(),
              zR: Xk(kk),
              FR: SR(kk),
              ZR: NR(kk),
              Bj: kk.bool()
            }
          }(Rk);
        default:
          throw new Error(`no reader for to-client message ${kk}`)
      }
    }

    function Fk(kk) {
      return {
        entityName: kk.str()
      }
    }

    function Hk(kk) {
      const Rk = kk.index(4);
      return 0 === Rk ? kk.str() : 1 === Rk ? kk.long() : 2 === Rk ? kk.bool() : Fk(kk)
    }

    function Zk(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return kk.map(Hk)
      }(kk)
    }

    function tk(kk) {
      return {
        translationKey: kk.str(),
        params: Zk(kk)
      }
    }

    function Xk(kk) {
      return 0 === kk.index(2) ? null : kk.str()
    }

    function xk(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          color: Xk(kk),
          colour: Xk(kk),
          fontSize: Xk(kk)
        }
      }(kk)
    }

    function Jk(kk) {
      return {
        icon: kk.str(),
        style: xk(kk)
      }
    }

    function Nk(kk) {
      const Rk = kk.index(3);
      return 0 === Rk ? {
        string: kk.str()
      } : 1 === Rk ? {
        styledEntityName: Fk(kk)
      } : {
        styledTranslatedText: tk(kk)
      }
    }

    function vk(kk) {
      const Rk = kk.index(3);
      return 0 === Rk ? null : 1 === Rk ? kk.str() : kk.long()
    }

    function fk(kk) {
      return 0 === kk.index(2) ? null : kk.float()
    }

    function ik(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          color: Xk(kk),
          colour: Xk(kk),
          fontWeight: vk(kk),
          fontStyle: Xk(kk),
          fontSize: Xk(kk),
          opacity: fk(kk)
        }
      }(kk)
    }

    function Vk(kk) {
      return {
        str: Nk(kk),
        style: ik(kk),
        clickableUrl: Xk(kk)
      }
    }

    function sk(kk) {
      return kk.str()
    }

    function uk(kk) {
      return kk.IA(sk)
    }

    function Pk(kk) {
      return 0 === kk.index(2) ? null : uk(kk)
    }

    function mk(kk) {
      return {
        type: kk.str(),
        progress: kk.float(),
        width: Xk(kk),
        height: Xk(kk),
        colours: Pk(kk),
        backgroundColour: Xk(kk)
      }
    }

    function hk(kk) {
      return {
        type: kk.str(),
        action: kk.str(),
        style: ik(kk)
      }
    }

    function gk(kk) {
      const Rk = kk.index(7);
      return 0 === Rk ? {
        string: kk.str()
      } : 1 === Rk ? {
        entityName: Fk(kk)
      } : 2 === Rk ? {
        translatedText: tk(kk)
      } : 3 === Rk ? {
        styledIcon: Jk(kk)
      } : 4 === Rk ? {
        cR: Vk(kk)
      } : 5 === Rk ? {
        styledProgressBar: mk(kk)
      } : {
        styledKeyBinding: hk(kk)
      }
    }

    function ek(kk) {
      return kk.IA(gk)
    }
    const Wk = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function Ok(kk) {
      return Wk[kk.index(5)]
    }

    function Mk(kk) {
      return 0 === kk.index(2) ? null : kk.double()
    }

    function kR(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          QQ: Mk(kk),
          wQ: kk.double(),
          TQ: kk.double(),
          cQ: kk.bool(),
          description: ek(kk),
          yQ: kk.str(),
          scale: Mk(kk),
          rotation: Mk(kk)
        }
      }(kk)
    }

    function RR(kk) {
      return 0 === kk.index(2) ? null : kk.bool()
    }

    function jR(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          AQ: kk.double(),
          icon: kk.str(),
          label: ek(kk),
          CQ: kk.bool(),
          scale: Mk(kk),
          rotation: Mk(kk),
          EQ: RR(kk)
        }
      }(kk)
    }

    function rR(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          QQ: Mk(kk),
          LQ: kk.double(),
          DQ: kk.double(),
          bQ: kk.double(),
          gravity: kk.double(),
          BQ: kk.double(),
          IQ: kk.double(),
          dQ: kk.double(),
          cQ: kk.bool(),
          description: ek(kk),
          icon: Xk(kk)
        }
      }(kk)
    }

    function YR(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          speed: kk.double(),
          SQ: kk.double(),
          label: ek(kk),
          icon: Xk(kk),
          scale: Mk(kk),
          rotation: Mk(kk)
        }
      }(kk)
    }

    function QR(kk) {
      return 0 === kk.index(2) ? null : kk.long()
    }

    function wR(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          nQ: kk.long(),
          KQ: kk.double(),
          aQ: kk.double(),
          pQ: QR(kk),
          label: ek(kk),
          icon: Xk(kk)
        }
      }(kk)
    }

    function TR(kk) {
      return {
        type: Ok(kk),
        progressBar: kR(kk),
        timedClick: jR(kk),
        gravityBar: rR(kk),
        precisionBar: YR(kk),
        rhythmClick: wR(kk)
      }
    }
    const cR = ["playerGone", "rateLimited"];

    function yR(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return cR[kk.index(2)]
      }(kk)
    }

    function UR(kk) {
      return kk.float()
    }

    function AR(kk) {
      return kk.IA(UR)
    }

    function CR(kk) {
      return 0 === kk.index(2) ? null : AR(kk)
    }

    function ER(kk) {
      return 0 === kk.index(2) ? null : ek(kk)
    }

    function GR(kk) {
      return kk.long()
    }

    function LR(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return kk.IA(GR)
      }(kk)
    }

    function DR(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          KR: kk.str(),
          aR: kk.long()
        }
      }(kk)
    }

    function bR(kk) {
      const Rk = kk.index(3);
      return 0 === Rk ? null : 1 === Rk ? kk.str() : tk(kk)
    }

    function BR(kk) {
      return {
        dj: kk.str(),
        lj: kk.str(),
        Sj: kk.str()
      }
    }

    function IR(kk) {
      return {
        Nk: kk.str(),
        vk: Xk(kk),
        fk: Xk(kk),
        ik: uk(kk)
      }
    }

    function dR(kk) {
      return kk.IA(IR)
    }

    function lR(kk) {
      return {
        HR: kk.str(),
        x: kk.long(),
        y: kk.long(),
        z: kk.long()
      }
    }

    function SR(kk) {
      return kk.IA(lR)
    }

    function qR(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          kj: kk.float(),
          Rj: kk.long(),
          jj: kk.long()
        }
      }(kk)
    }

    function nR(kk) {
      return {
        blockName: kk.str(),
        uR: kk.bool(),
        PR: kk.bool(),
        mR: kk.bool(),
        hR: kk.float(),
        gR: kk.float(),
        eR: kk.long(),
        WR: qR(kk)
      }
    }

    function KR(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return kk.IA(nR)
      }(kk)
    }

    function aR(kk) {
      return {
        iR: kk.str(),
        VR: KR(kk)
      }
    }

    function pR(kk) {
      return {
        blockName: kk.str(),
        frequency: kk.float()
      }
    }

    function zR(kk) {
      return kk.IA(pR)
    }

    function FR(kk) {
      return {
        Qj: kk.str(),
        wj: kk.str(),
        frequency: kk.float(),
        Tj: zR(kk)
      }
    }

    function HR(kk) {
      return kk.IA(FR)
    }

    function ZR(kk) {
      return {
        blockName: kk.str(),
        radius: kk.long(),
        Aj: kk.long(),
        XR: kk.long(),
        xR: kk.long(),
        Cj: kk.float()
      }
    }

    function oR(kk) {
      return kk.IA(ZR)
    }

    function tR(kk) {
      return {
        XR: kk.long(),
        xR: kk.long(),
        JR: kk.long(),
        NR: kk.bool(),
        vR: aR(kk),
        rj: HR(kk),
        yj: oR(kk)
      }
    }

    function XR(kk) {
      return kk.IA(tR)
    }

    function xR(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          name: kk.str(),
          Dj: Xk(kk)
        }
      }(kk)
    }

    function JR(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          terrain: xR(kk),
          bj: oR(kk)
        }
      }(kk)
    }

    function NR(kk) {
      return 0 === kk.index(2) ? null : function(kk) {
        return {
          layers: XR(kk),
          Ej: JR(kk)
        }
      }(kk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);