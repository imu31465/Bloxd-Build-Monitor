export const id = 216;
export const ids = [216];
export const modules = {
  43e3: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Fs,
      e: () => ls,
      h: () => Ks
    });
    var Ts = fs(43005),
      ws = fs(5926),
      Ds = fs(43014);

    function Ks(ss) {
      return ss.payloadKind === ws.pc.Msgpack ? (0, Ts.b)(ss.payload) : void 0
    }

    function ls(ss, Qs) {
      if (Qs.payloadKind === ws.pc.Bytes || Qs.payloadKind === ws.pc.MsgpackBin) return (0, Ds.e)(ss, Qs.payload)
    }

    function Fs(ss) {
      return null !== ss && "object" === typeof ss
    }
  },
  43023: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Hs,
      g: () => as,
      h: () => Bs,
      k: () => Us,
      o: () => Ms
    });
    var Ts = fs(5926),
      ws = fs(38240);
    const Ds = new Map,
      Ks = new Set,
      ls = new Set;
    let Fs = 0,
      vs = 0;

    function Us(ss, Qs) {
      let fs = Ds.get(ss);
      return fs || (fs = new Set, Ds.set(ss, fs)), fs.add(Qs), () => {
        fs.delete(Qs)
      }
    }

    function Hs() {
      return 0 !== Fs
    }

    function as(ss) {
      return Ks.add(ss), () => {
        Ks.delete(ss)
      }
    }

    function Bs(ss) {
      return ls.add(ss), () => {
        ls.delete(ss)
      }
    }
    const Os = "A raw message listener threw";

    function As(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ks;
      for (const Ts of Qs) try {
        Ts()
      } catch (fs) {
        ss ? (0, ws.p)(fs, Os) : console.error(Os, fs)
      }
    }
    const Ms = {
      fire: function(ss) {
        if ("connection" === ss.type) {
          const Qs = ss.phase === Ts.y.Activated && ss.conn !== Fs && ss.conn > vs,
            fs = (ss.phase === Ts.y.Left || ss.phase === Ts.y.Closed) && ss.conn === Fs;
          return void(Qs || fs ? (Fs = Qs ? ss.conn : 0, As(!0)) : ss.phase === Ts.y.Resumed && 0 !== Fs && ss.conn > vs && (Fs = ss.conn, As(!0, ls)))
        }
        const Qs = Ds.get(ss.iK);
        if (Qs && ss.conn === Fs && 0 !== Fs)
          for (const Ts of Qs) try {
            Ts(ss)
          } catch (fs) {
            (0, ws.p)(fs, Os)
          }
      },
      close: function(ss) {
        vs = Math.max(vs, ss, Fs), 0 !== Fs && (Fs = 0, As(!1))
      }
    }
  },
  42990: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => vs,
      h: () => Fs,
      j: () => ls
    });
    var Ts = fs(1338),
      ws = fs(42973);
    const Ds = new TextDecoder,
      Ks = new TextEncoder;

    function ls(ss, Qs) {
      const fs = ss.queries.entityName(Qs);
      if (fs === ws.xc) return;
      const Ks = ss.memoryData(ss.scratch(), 4 + fs, 4, "entity_name's answer");
      if (!Ks) return;
      const ls = Ks.getUint32(0, !0),
        Fs = Ds.decode(new Uint8Array(Ks.buffer, Ks.byteOffset + 4, fs));
      return (0, Ts.d)(Fs, !1, ls === ws.Ld ? null : ls)
    }

    function Fs(ss, Qs, fs) {
      const Ts = Ks.encode(fs);
      if (Ts.length > ws.Eb) return !1;
      const Ds = ss.memoryView(Uint8Array, ss.scratch(), Ts.length, "has_effect's name");
      return !!Ds && (Ds.set(Ts), 1 === ss.queries.hasEffect(Qs, Ts.length))
    }

    function vs(ss, Qs, fs, Ts) {
      const Ks = ss.queries.blockData(Qs, fs, Ts);
      if (Ks === ws.xc) return;
      const ls = ss.memoryView(Uint8Array, ss.scratch(), Ks, "block_data's answer");
      return ls ? JSON.parse(Ds.decode(ls)) : void 0
    }
  },
  43005: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ws,
      c: () => Us
    });
    const Ts = new TextDecoder;

    function ws(ss) {
      const Qs = new Ds(ss),
        fs = Qs.value();
      if (Qs.at !== ss.length) throw new Error(`msgpack: ${ss.length-Qs.at} bytes after the value`);
      return fs
    }
    class Ds {
      constructor(ss) {
        this.bytes = ss, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(ss.buffer, ss.byteOffset, ss.byteLength)
      }
      value() {
        const ss = this.u8();
        if (ss <= 127) return ss;
        if (ss >= 224) return ss - 256;
        if (ss >= 128 && ss <= 143) return this.map(15 & ss);
        if (ss >= 144 && ss <= 159) return this.array(15 & ss);
        if (ss >= 160 && ss <= 191) return this.str(31 & ss);
        switch (ss) {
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
            throw new Error(`msgpack: unknown byte 0x${ss.toString(16)} at ${this.at-1}`)
        }
      }
      take(ss) {
        const Qs = this.at;
        if (Qs + ss > this.bytes.length) throw new Error(`msgpack: ${ss} bytes past the end at ${Qs}`);
        return this.at = Qs + ss, Qs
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
      int64(ss) {
        const Qs = this.take(8);
        return ss ? this.view.getBigInt64(Qs, !1) : this.view.getBigUint64(Qs, !1)
      }
      str(ss) {
        const Qs = this.take(ss),
          fs = this.bytes;
        if (ss < 16) {
          let ws = "";
          for (let Ds = Qs; Ds < Qs + ss; Ds++) {
            const Ks = fs[Ds];
            if (Ks >= 128) return Ts.decode(fs.subarray(Qs, Qs + ss));
            ws += String.fromCharCode(Ks)
          }
          return ws
        }
        return Ts.decode(fs.subarray(Qs, Qs + ss))
      }
      bin(ss) {
        const Qs = this.take(ss);
        return this.bytes.subarray(Qs, Qs + ss)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(ss) {
        this.enter();
        const Qs = [];
        for (let fs = 0; fs < ss; fs++) Qs.push(this.value());
        return this.depth--, Qs
      }
      map(ss) {
        this.enter();
        const Qs = {};
        for (let fs = 0; fs < ss; fs++) {
          const ss = this.value(),
            fs = this.value();
          Qs["__proto__" === ss ? "__proto_" : String(ss)] = fs
        }
        return this.depth--, Qs
      }
      ext(ss) {
        const Qs = this.view.getInt8(this.take(1)),
          fs = this.take(ss);
        if (0 !== Qs) {
          if (-1 === Qs) {
            if (1 === ss) return new Date(NaN);
            if (4 === ss) return new Date(1e3 * this.view.getUint32(fs, !1));
            if (8 === ss) {
              const ss = this.view.getUint32(fs, !1),
                Qs = ss >>> 2,
                Ts = 4294967296 * (3 & ss) + this.view.getUint32(fs + 4, !1);
              return new Date(1e3 * Ts + Qs / 1e6)
            }
            if (12 === ss) {
              const ss = this.view.getUint32(fs, !1),
                Qs = 4294967296 * this.view.getInt32(fs + 4, !1) + this.view.getUint32(fs + 8, !1);
              return new Date(1e3 * Qs + ss / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${Qs} of ${ss} bytes`)
        }
      }
    }
    const Ks = new TextEncoder,
      ls = -(2n ** 63n),
      Fs = 2n ** 63n - 1n,
      vs = 2n ** 64n - 1n;

    function Us(ss) {
      const Qs = new Hs;
      return Qs.value(ss, 0), Qs.bytes()
    }
    class Hs {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(ss, Qs) {
        if (Qs > 512) throw new Error("msgpack: nested too deep");
        switch (typeof ss) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(ss ? 195 : 194);
          case "number":
            return void this.number(ss);
          case "bigint":
            return void this.bigint(ss);
          case "string":
            return void this.string(ss);
          case "object":
            if (null === ss) this.u8(192);
            else if (ss instanceof Uint8Array) this.head(ss.length, 196, -1, 197, 198), this.room(ss.length), this.buf.set(ss, this.at), this.at += ss.length;
            else if (Array.isArray(ss)) {
              this.head(ss.length, 220, 144, 220, 221);
              for (const fs of ss) this.value(fs, Qs + 1)
            } else {
              var fs, Ts;
              if (Object.getPrototypeOf(ss) !== Object.prototype && null !== Object.getPrototypeOf(ss)) throw new Error(`msgpack: can't encode a ${null!==(fs=null===(Ts=ss.constructor)||void 0===Ts?void 0:Ts.name)&&void 0!==fs?fs:"object"}`);
              {
                const fs = Object.keys(ss);
                this.head(fs.length, 222, 128, 222, 223);
                for (const Ts of fs) this.string(Ts), this.value(ss[Ts], Qs + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof ss)
        }
      }
      number(ss) {
        Number.isInteger(ss) && ss >= -2147483648 && ss <= 4294967295 ? ss >= 0 ? ss < 128 ? this.u8(ss) : ss < 256 ? (this.u8(204), this.u8(ss)) : ss < 65536 ? (this.u8(205), this.u16(ss)) : (this.u8(206), this.u32(ss)) : ss >= -32 ? this.u8(ss + 256) : ss >= -128 ? (this.u8(208), this.u8(ss + 256)) : ss >= -32768 ? (this.u8(209), this.u16(ss + 65536)) : (this.u8(210), this.u32(ss >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, ss, !1), this.at += 8)
      }
      bigint(ss) {
        const Qs = ss >= ls && ss <= Fs;
        if (!Qs && (ss < 0n || ss > vs)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(Qs ? 211 : 207), this.room(8), Qs ? this.view.setBigInt64(this.at, ss, !1) : this.view.setBigUint64(this.at, ss, !1), this.at += 8
      }
      string(ss) {
        const Qs = Ks.encode(ss);
        this.head(Qs.length, 217, 160, 218, 219), this.room(Qs.length), this.buf.set(Qs, this.at), this.at += Qs.length
      }
      head(ss, Qs, fs, Ts, ws) {
        fs >= 0 && ss < (160 === fs ? 32 : 16) ? this.u8(fs | ss) : Qs !== Ts && ss < 256 ? (this.u8(Qs), this.u8(ss)) : ss < 65536 ? (this.u8(Ts), this.u16(ss)) : (this.u8(ws), this.u32(ss))
      }
      room(ss) {
        if (this.at + ss <= this.buf.length) return;
        let Qs = 2 * this.buf.length;
        for (; Qs < this.at + ss;) Qs *= 2;
        const fs = new Uint8Array(Qs);
        fs.set(this.buf.subarray(0, this.at)), this.buf = fs, this.view = new DataView(fs.buffer)
      }
      u8(ss) {
        this.room(1), this.buf[this.at++] = ss
      }
      u16(ss) {
        this.room(2), this.view.setUint16(this.at, ss, !1), this.at += 2
      }
      u32(ss) {
        this.room(4), this.view.setUint32(this.at, ss, !1), this.at += 4
      }
    }
  },
  43014: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ks
    });
    var Ts = fs(42997);
    const ws = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class Ds {
      constructor(ss) {
        this.buf = ss, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let ss = this.u8(),
          Qs = 127 & ss,
          fs = 128;
        for (; 128 & ss;) {
          if (fs > 2 ** 63) throw new RangeError("avro: varint too long");
          ss = this.u8(), Qs += (127 & ss) * fs, fs *= 128
        }
        return Qs % 2 === 1 ? -(Qs + 1) / 2 : Qs / 2
      }
      float() {
        const ss = this.take(4);
        return this.floats().getFloat32(ss, !0)
      }
      double() {
        const ss = this.take(8);
        return this.floats().getFloat64(ss, !0)
      }
      str() {
        const ss = this.size(),
          Qs = this.take(ss),
          fs = Qs + ss;
        if (ss <= 32) {
          let ss = "";
          for (let Ts = Qs; Ts < fs; Ts++) {
            const Ds = this.buf[Ts];
            if (Ds >= 128) return ws.decode(this.buf.subarray(Qs, fs));
            ss += String.fromCharCode(Ds)
          }
          return ss
        }
        return ws.decode(this.buf.subarray(Qs, fs))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(ss) {
        const Qs = this.take(ss);
        return this.buf.slice(Qs, Qs + ss)
      }
      index(ss) {
        const Qs = this.long();
        if (!(Qs >= 0 && Qs < ss)) throw new RangeError(`avro: index ${Qs} of ${ss}`);
        return Qs
      }
      wH(ss) {
        const Qs = [];
        for (let fs = this.long(); 0 !== fs; fs = this.long()) {
          fs = this.block(fs);
          for (let Ts = 0; Ts < fs; Ts++) Qs.push(ss(this))
        }
        return Qs
      }
      map(ss) {
        const Qs = {};
        for (let fs = this.long(); 0 !== fs; fs = this.long()) {
          fs = this.block(fs);
          for (let Ts = 0; Ts < fs; Ts++) {
            Qs[this.str()] = ss(this)
          }
        }
        return Qs
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(ss) {
        let Qs = ss;
        if (Qs < 0 && (Qs = -Qs, this.long()), Qs > this.buf.length - this.at) throw new RangeError(`avro: block of ${Qs} items in ${this.buf.length-this.at} bytes`);
        return Qs
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const ss = this.long();
        if (ss < 0) throw new RangeError(`avro: length ${ss}`);
        return ss
      }
      u8() {
        const ss = this.buf[this.at];
        if (void 0 === ss) throw new RangeError("avro: truncated");
        return this.at++, ss
      }
      take(ss) {
        const Qs = this.at;
        if (ss > this.buf.length - Qs) throw new RangeError("avro: truncated");
        return this.at = Qs + ss, Qs
      }
    }

    function Ks(ss, Qs) {
      const fs = new Ds(Qs),
        ws = (0, Ts.hb)(ss, fs);
      return fs.end(), ws
    }
  },
  42997: (ss, Qs, fs) => {
    fs.d(Qs, {
      $: () => ns,
      A: () => vs,
      D: () => Ks,
      G: () => Ls,
      H: () => ws,
      J: () => ls,
      M: () => Bs,
      O: () => hs,
      R: () => ks,
      T: () => Gs,
      U: () => Us,
      V: () => Hs,
      Z: () => Zs,
      _: () => Os,
      cb: () => As,
      d: () => cs,
      e: () => Ms,
      eb: () => Fs,
      g: () => ys,
      h: () => es,
      hb: () => ds,
      l: () => Cs,
      p: () => Ts,
      s: () => Ds,
      v: () => Ns,
      w: () => as
    });
    const Ts = 2,
      ws = 12,
      Ds = 27,
      Ks = 40,
      ls = 52,
      Fs = 59,
      vs = 63,
      Us = 83,
      Hs = 84,
      as = 89,
      Bs = 91,
      Os = 93,
      As = 94,
      Ms = 95,
      ys = 97,
      es = 101,
      ns = 102,
      Ns = 73,
      cs = 16,
      Gs = 86,
      Cs = 60,
      ks = 17,
      hs = 56,
      Zs = 100,
      Ls = 81;

    function ds(ss, Qs) {
      switch (ss) {
        case Ts:
          return function(ss) {
            return {
              Is: Ps(ss),
              qs: ss.float(),
              Vs: ss.long()
            }
          }(Qs);
        case ws:
          return function(ss) {
            return {
              iQ: ps(ss),
              VQ: ps(ss)
            }
          }(Qs);
        case Ds:
          return function(ss) {
            return {
              fK: ss.bool(),
              TK: ps(ss)
            }
          }(Qs);
        case Ks:
          return Qs.str();
        case ls:
          return function(ss) {
            return {
              id: ss.long(),
              zf: FQ(ss)
            }
          }(Qs);
        case Fs:
          return function(ss) {
            return {
              Mw: ps(ss),
              yw: UQ(ss)
            }
          }(Qs);
        case vs:
          return Qs.str();
        case Us:
        case Hs:
          return Qs.long();
        case as:
          return function(ss) {
            return {
              WD: ss.long(),
              XD: ss.bool(),
              RD: ss.float()
            }
          }(Qs);
        case Bs:
          return Qs.long();
        case Os:
          return function(ss) {
            return {
              bD: ss.bool(),
              Uw: BQ(ss)
            }
          }(Qs);
        case As:
          return function(ss) {
            return {
              id: ss.str(),
              position: aQ(ss),
              xQ: OQ(ss),
              style: Es(ss),
              mQ: ss.bool()
            }
          }(Qs);
        case Ms:
          return function(ss) {
            return {
              id: ps(ss)
            }
          }(Qs);
        case ys:
          return function(ss) {
            return {
              DQ: ss.long(),
              KQ: ss.str(),
              lQ: KQ(ss),
              FQ: KQ(ss),
              vQ: ps(ss),
              UQ: ps(ss),
              aQ: ps(ss),
              BQ: ps(ss),
              OQ: ps(ss),
              AQ: KQ(ss),
              MQ: KQ(ss),
              yQ: ps(ss),
              eQ: ps(ss),
              nQ: ps(ss)
            }
          }(Qs);
        case es:
          return Qs.str();
        case ns:
          return Qs.long();
        case Ns:
          return function(ss) {
            return {
              GT: ss.long(),
              jT: ss.str(),
              CT: ss.float()
            }
          }(Qs);
        case cs:
          return function(ss) {
            return {
              ys: ss.bool(),
              es: ps(ss),
              Ns: ss.str(),
              cs: MQ(ss),
              Gs: MQ(ss),
              Cs: ss.bool(),
              ks: ss.long(),
              hs: yQ(ss)
            }
          }(Qs);
        case Gs:
          return function(ss) {
            return {
              YQ: ps(ss)
            }
          }(Qs);
        case Cs:
          return function(ss) {
            return {
              ss: ss.str(),
              Qs: ss.str(),
              Ts: eQ(ss),
              ws: ss.str(),
              Ds: sQ(ss),
              Ks: ss.float()
            }
          }(Qs);
        case ks:
          return function(ss) {
            return {
              ss: ss.str(),
              Qs: ss.str(),
              Ts: eQ(ss)
            }
          }(Qs);
        case hs:
          return function(ss) {
            return ss.wH(nQ)
          }(Qs);
        case Zs:
          return function(ss) {
            return {
              RT: cQ(ss),
              fw: gs(ss)
            }
          }(Qs);
        case Ls:
          return function(ss) {
            return {
              WQ: ss.bool(),
              RQ: ps(ss),
              oQ: jQ(ss),
              sf: mQ(ss)
            }
          }(Qs);
        default:
          throw new Error(`no reader for to-client message ${ss}`)
      }
    }

    function ts(ss) {
      return {
        entityName: ss.str()
      }
    }

    function rs(ss) {
      const Qs = ss.index(4);
      return 0 === Qs ? ss.str() : 1 === Qs ? ss.long() : 2 === Qs ? ss.bool() : ts(ss)
    }

    function us(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return ss.map(rs)
      }(ss)
    }

    function Is(ss) {
      return {
        translationKey: ss.str(),
        params: us(ss)
      }
    }

    function ps(ss) {
      return 0 === ss.index(2) ? null : ss.str()
    }

    function xs(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          color: ps(ss),
          colour: ps(ss),
          fontSize: ps(ss)
        }
      }(ss)
    }

    function qs(ss) {
      return {
        icon: ss.str(),
        style: xs(ss)
      }
    }

    function ms(ss) {
      const Qs = ss.index(3);
      return 0 === Qs ? {
        string: ss.str()
      } : 1 === Qs ? {
        styledEntityName: ts(ss)
      } : {
        styledTranslatedText: Is(ss)
      }
    }

    function is(ss) {
      const Qs = ss.index(3);
      return 0 === Qs ? null : 1 === Qs ? ss.str() : ss.long()
    }

    function Vs(ss) {
      return 0 === ss.index(2) ? null : ss.float()
    }

    function Es(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          color: ps(ss),
          colour: ps(ss),
          fontWeight: is(ss),
          fontStyle: ps(ss),
          fontSize: ps(ss),
          opacity: Vs(ss)
        }
      }(ss)
    }

    function zs(ss) {
      return {
        str: ms(ss),
        style: Es(ss),
        clickableUrl: ps(ss)
      }
    }

    function Ys(ss) {
      return ss.str()
    }

    function gs(ss) {
      return ss.wH(Ys)
    }

    function bs(ss) {
      return 0 === ss.index(2) ? null : gs(ss)
    }

    function Ws(ss) {
      return {
        type: ss.str(),
        progress: ss.float(),
        width: ps(ss),
        height: ps(ss),
        colours: bs(ss),
        backgroundColour: ps(ss)
      }
    }

    function Xs(ss) {
      return {
        type: ss.str(),
        action: ss.str(),
        style: Es(ss)
      }
    }

    function Rs(ss) {
      const Qs = ss.index(7);
      return 0 === Qs ? {
        string: ss.str()
      } : 1 === Qs ? {
        entityName: ts(ss)
      } : 2 === Qs ? {
        translatedText: Is(ss)
      } : 3 === Qs ? {
        styledIcon: qs(ss)
      } : 4 === Qs ? {
        ps: zs(ss)
      } : 5 === Qs ? {
        styledProgressBar: Ws(ss)
      } : {
        styledKeyBinding: Xs(ss)
      }
    }

    function Ps(ss) {
      return ss.wH(Rs)
    }
    const os = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function Ss(ss) {
      return os[ss.index(5)]
    }

    function sQ(ss) {
      return 0 === ss.index(2) ? null : ss.double()
    }

    function QQ(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          Wf: sQ(ss),
          Xf: ss.double(),
          Rf: ss.double(),
          Pf: ss.bool(),
          description: Ps(ss),
          Sf: ss.str(),
          scale: sQ(ss),
          rotation: sQ(ss)
        }
      }(ss)
    }

    function fQ(ss) {
      return 0 === ss.index(2) ? null : ss.bool()
    }

    function TQ(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          QT: ss.double(),
          icon: ss.str(),
          label: Ps(ss),
          fT: ss.bool(),
          scale: sQ(ss),
          rotation: sQ(ss),
          TT: fQ(ss)
        }
      }(ss)
    }

    function wQ(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          Wf: sQ(ss),
          DT: ss.double(),
          KT: ss.double(),
          lT: ss.double(),
          gravity: ss.double(),
          FT: ss.double(),
          vT: ss.double(),
          UT: ss.double(),
          Pf: ss.bool(),
          description: Ps(ss),
          icon: ps(ss)
        }
      }(ss)
    }

    function DQ(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          speed: ss.double(),
          aT: ss.double(),
          label: Ps(ss),
          icon: ps(ss),
          scale: sQ(ss),
          rotation: sQ(ss)
        }
      }(ss)
    }

    function KQ(ss) {
      return 0 === ss.index(2) ? null : ss.long()
    }

    function lQ(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          AT: ss.long(),
          MT: ss.double(),
          yT: ss.double(),
          eT: KQ(ss),
          label: Ps(ss),
          icon: ps(ss)
        }
      }(ss)
    }

    function FQ(ss) {
      return {
        type: Ss(ss),
        progressBar: QQ(ss),
        timedClick: TQ(ss),
        gravityBar: wQ(ss),
        precisionBar: DQ(ss),
        rhythmClick: lQ(ss)
      }
    }
    const vQ = ["playerGone", "rateLimited"];

    function UQ(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return vQ[ss.index(2)]
      }(ss)
    }

    function HQ(ss) {
      return ss.float()
    }

    function aQ(ss) {
      return ss.wH(HQ)
    }

    function BQ(ss) {
      return 0 === ss.index(2) ? null : aQ(ss)
    }

    function OQ(ss) {
      return 0 === ss.index(2) ? null : Ps(ss)
    }

    function AQ(ss) {
      return ss.long()
    }

    function MQ(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return ss.wH(AQ)
      }(ss)
    }

    function yQ(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          Fs: ss.str(),
          Ms: ss.long()
        }
      }(ss)
    }

    function eQ(ss) {
      const Qs = ss.index(3);
      return 0 === Qs ? null : 1 === Qs ? ss.str() : Is(ss)
    }

    function nQ(ss) {
      return {
        uQ: ss.str(),
        IQ: ss.str(),
        pQ: ss.str()
      }
    }

    function NQ(ss) {
      return {
        PT: ss.str(),
        oT: ps(ss),
        ST: ps(ss),
        Qw: gs(ss)
      }
    }

    function cQ(ss) {
      return ss.wH(NQ)
    }

    function GQ(ss) {
      return {
        SQ: ss.str(),
        x: ss.long(),
        y: ss.long(),
        z: ss.long()
      }
    }

    function jQ(ss) {
      return ss.wH(GQ)
    }

    function CQ(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          Nf: ss.float(),
          Gf: ss.long(),
          jf: ss.long()
        }
      }(ss)
    }

    function kQ(ss) {
      return {
        blockName: ss.str(),
        af: ss.bool(),
        Bf: ss.bool(),
        Of: ss.bool(),
        Af: ss.float(),
        Mf: ss.float(),
        yf: ss.long(),
        ef: CQ(ss)
      }
    }

    function hQ(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return ss.wH(kQ)
      }(ss)
    }

    function ZQ(ss) {
      return {
        vf: ss.str(),
        Uf: hQ(ss)
      }
    }

    function LQ(ss) {
      return {
        blockName: ss.str(),
        frequency: ss.float()
      }
    }

    function dQ(ss) {
      return ss.wH(LQ)
    }

    function tQ(ss) {
      return {
        hf: ss.str(),
        Zf: ss.str(),
        frequency: ss.float(),
        Lf: dQ(ss)
      }
    }

    function JQ(ss) {
      return ss.wH(tQ)
    }

    function rQ(ss) {
      return {
        blockName: ss.str(),
        radius: ss.long(),
        rf: ss.long(),
        Tf: ss.long(),
        wf: ss.long(),
        uf: ss.float()
      }
    }

    function uQ(ss) {
      return ss.wH(rQ)
    }

    function IQ(ss) {
      return {
        Tf: ss.long(),
        wf: ss.long(),
        Df: ss.long(),
        Kf: ss.bool(),
        lf: ZQ(ss),
        Cf: JQ(ss),
        tf: uQ(ss)
      }
    }

    function pQ(ss) {
      return ss.wH(IQ)
    }

    function xQ(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          name: ss.str(),
          Vf: ps(ss)
        }
      }(ss)
    }

    function qQ(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          terrain: xQ(ss),
          Ef: uQ(ss)
        }
      }(ss)
    }

    function mQ(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          layers: pQ(ss),
          pf: qQ(ss)
        }
      }(ss)
    }
  },
  42981: (ss, Qs, fs) => {
    fs.d(Qs, {
      A: () => Cs,
      D: () => ts,
      H: () => Ns,
      I: () => cs,
      K: () => Ms,
      N: () => Zs,
      P: () => us,
      T: () => Os,
      W: () => ps,
      Y: () => es,
      Z: () => ys,
      ab: () => ns,
      c: () => ws,
      eb: () => Gs,
      g: () => Is,
      k: () => rs,
      l: () => Bs,
      o: () => As,
      p: () => ds,
      t: () => ks,
      x: () => Ls,
      y: () => hs
    });
    var Ts = fs(3025);
    const ws = {
      Chat: 49,
      UiRequestResponded: 91,
      CodeCollab: 89,
      SetCustomLobbyBlock: 60,
      UpdateBook: 56,
      UpdateBoard: 33,
      UpdateMyCosmetic: 45,
      PlayEmote: 90,
      ReqDiscordReportKey: 9,
      UserReport: 11,
      LobbyReport: 12,
      CustomGameReport: 13,
      IgnoreUser: 34,
      ShopMenuChanged: 26,
      GeneralCookieSet: 72,
      CompleteTask: 69,
      OpenIronChest: 80,
      ChangeIronChestPasskey: 81,
      StopSleeping: 78,
      AnalyticsUpdate: 3,
      UiRequestResp: 15,
      QteResponse: 16,
      ItemBought: 25,
      LeaderboardRequest: 40,
      UpdateNameTag: 53,
      LobbyManage: 96
    };

    function Ds(ss, Qs) {
      return !ArrayBuffer.isView(ss) || ss instanceof DataView ? Array.isArray(ss) ? ss.map((ss => Qs(ss))) : ss : Array.from(ss, (ss => Qs(ss)))
    }

    function Ks(ss) {
      if ("string" !== typeof ss) return ss;
      for (let Qs = 0; Qs < ss.length; Qs++) {
        const fs = ss.charCodeAt(Qs);
        if (fs >= 55296 && fs <= 57343) return Fs.decode(ls.encode(ss))
      }
      return ss
    }
    const ls = new TextEncoder,
      Fs = new TextDecoder;

    function vs(ss) {
      return ss
    }
    let Us;

    function Hs(ss) {
      return null === ss || "object" !== typeof ss ? ss : [Ks(ss.policy), Ks(ss.eK)]
    }

    function as(ss) {
      return null === ss || "object" !== typeof ss ? ss : [Ds(ss.cs, vs), Ds(ss.EK, vs)]
    }

    function Bs(ss) {
      return null === (Qs = ss) || "object" !== typeof Qs ? Qs : [Ks(Qs.iK), Ks(Qs.VK)];
      var Qs
    }

    function Os(ss) {
      return null === (Qs = ss) || "object" !== typeof Qs ? Qs : [Qs.id, Qs.vF];
      var Qs
    }

    function As(ss) {
      return null === (Qs = ss) || "object" !== typeof Qs ? Qs : [Qs.DQ, Ks(Qs.KQ), Qs.lQ, Ks(Qs.UQ), Qs.AQ, Qs.MQ, Qs.Jl, Ks(Qs.rl), Ks(Qs.ul)];
      var Qs
    }

    function Ms(ss) {
      return null === (Qs = ss) || "object" !== typeof Qs ? Qs : [Ds(Qs.kl, vs), Qs.hl];
      var Qs
    }

    function ys(ss) {
      return null === (Qs = ss) || "object" !== typeof Qs ? Qs : [Ds(Qs.jK, (ss => Ks(ss))), Ks(Qs.CK), Qs.kK];
      var Qs
    }

    function es(ss) {
      return null === (Qs = ss) || "object" !== typeof Qs ? Qs : [Ds(Qs.Al, vs), Ks(Qs.Ml), Ks(Qs.yl), Qs.el];
      var Qs
    }

    function ns(ss) {
      return null === (Qs = ss) || "object" !== typeof Qs ? Qs : [Ks(Qs.IQ), Ks(Qs.pQ)];
      var Qs
    }

    function Ns(ss) {
      return null === (Qs = ss) || "object" !== typeof Qs ? Qs : [Ks(Qs.MK)];
      var Qs
    }

    function cs(ss) {
      return Ks(ss)
    }

    function Gs(ss) {
      return null === (Qs = ss) || "object" !== typeof Qs ? Qs : [Ks(Qs.ZF), Ks(Qs.LF), Ks(Qs.policy), Ks(Qs.eK), Ds(Qs.dF, (ss => Ks(ss)))];
      var Qs
    }

    function Cs(ss) {
      return Hs(ss)
    }

    function ks(ss) {
      return Hs(ss)
    }

    function hs(ss) {
      return null === (Qs = ss) || "object" !== typeof Qs ? Qs : [Ks(Qs.Zl)];
      var Qs
    }

    function Zs(ss) {
      return ss
    }

    function Ls(ss) {
      return null === (Qs = ss) || "object" !== typeof Qs ? Qs : [Ks(Qs.bK), Ks(Qs.WK)];
      var Qs
    }

    function ds(ss) {
      return Ks(ss)
    }

    function ts(ss) {
      return as(ss)
    }

    function rs(ss) {
      return as(ss)
    }

    function us(ss) {
      return null === (Qs = ss) || "object" !== typeof Qs ? Qs : [Ks(Qs.Xl)];
      var Qs
    }

    function Is(ss) {
      return (Us ??= (0, Ts.f)().map((ss => ss.name)), Us).map((Qs => {
        return "string" === typeof(fs = ss[Qs]) ? Ks(fs) : Ds(fs, vs);
        var fs
      }))
    }

    function ps(ss) {
      return null === (Qs = ss) || "object" !== typeof Qs ? Qs : [Qs.GF, Qs.jF, Qs.CF];
      var Qs
    }
  },
  10767: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws,
      g: () => Ds
    });
    var Ts = fs(10712);
    const ws = "Air",
      Ds = Object.freeze(new Ts.h(ws, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  41314: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds,
      h: () => ls
    });
    var Ts = fs(351),
      ws = fs(5505);
    const Ds = new Set(ws.m),
      Ks = new Map;

    function ls(ss, Qs) {
      let fs = Ks.get(Qs);
      void 0 === fs && (fs = new Map, Ks.set(Qs, fs));
      let ws = fs.get(ss);
      return void 0 === ws && (ws = `${ss}${(0,Ts.A)(Qs)}`, fs.set(ss, ws)), ws
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);