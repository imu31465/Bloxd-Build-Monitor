export const id = 334;
export const ids = [334];
export const modules = {
  44172: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => zs,
      e: () => Os,
      i: () => Ps
    });
    var ks = ts(44181),
      os = ts(6656),
      Es = ts(44188);

    function Ps(ss) {
      return ss.payloadKind === os.wc.Msgpack ? (0, ks.b)(ss.payload) : void 0
    }

    function Os(ss, Cs) {
      if (Cs.payloadKind === os.wc.Bytes || Cs.payloadKind === os.wc.MsgpackBin) return (0, Es.c)(ss, Cs.payload)
    }

    function zs(ss) {
      return null !== ss && "object" === typeof ss
    }
  },
  44191: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => xs,
      f: () => Ds,
      g: () => qs,
      j: () => ps,
      l: () => Ts
    });
    var ks = ts(6656),
      os = ts(39123);
    const Es = new Map,
      Ps = new Set,
      Os = new Set;
    let zs = 0,
      hs = 0;

    function ps(ss, Cs) {
      let ts = Es.get(ss);
      return ts || (ts = new Set, Es.set(ss, ts)), ts.add(Cs), () => {
        ts.delete(Cs)
      }
    }

    function xs() {
      return 0 !== zs
    }

    function Ds(ss) {
      return Ps.add(ss), () => {
        Ps.delete(ss)
      }
    }

    function qs(ss) {
      return Os.add(ss), () => {
        Os.delete(ss)
      }
    }
    const fs = "A raw message listener threw";

    function Hs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ps;
      for (const ks of Cs) try {
        ks()
      } catch (ts) {
        ss ? (0, os.n)(ts, fs) : console.error(fs, ts)
      }
    }
    const Ts = {
      fire: function(ss) {
        if ("connection" === ss.type) {
          const Cs = ss.phase === ks.J.Activated && ss.conn !== zs && ss.conn > hs,
            ts = (ss.phase === ks.J.Left || ss.phase === ks.J.Closed) && ss.conn === zs;
          return void(Cs || ts ? (zs = Cs ? ss.conn : 0, Hs(!0)) : ss.phase === ks.J.Resumed && 0 !== zs && ss.conn > hs && (zs = ss.conn, Hs(!0, Os)))
        }
        const Cs = Es.get(ss.zx);
        if (Cs && ss.conn === zs && 0 !== zs)
          for (const ks of Cs) try {
            ks(ss)
          } catch (ts) {
            (0, os.n)(ts, fs)
          }
      },
      close: function(ss) {
        hs = Math.max(hs, ss, zs), 0 !== zs && (zs = 0, Hs(!1))
      }
    }
  },
  44181: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os,
      c: () => ps
    });
    const ks = new TextDecoder;

    function os(ss) {
      const Cs = new Es(ss),
        ts = Cs.value();
      if (Cs.at !== ss.length) throw new Error(`msgpack: ${ss.length-Cs.at} bytes after the value`);
      return ts
    }
    class Es {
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
        const Cs = this.at;
        if (Cs + ss > this.bytes.length) throw new Error(`msgpack: ${ss} bytes past the end at ${Cs}`);
        return this.at = Cs + ss, Cs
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
        const Cs = this.take(8);
        return ss ? this.view.getBigInt64(Cs, !1) : this.view.getBigUint64(Cs, !1)
      }
      str(ss) {
        const Cs = this.take(ss),
          ts = this.bytes;
        if (ss < 16) {
          let os = "";
          for (let Es = Cs; Es < Cs + ss; Es++) {
            const Ps = ts[Es];
            if (Ps >= 128) return ks.decode(ts.subarray(Cs, Cs + ss));
            os += String.fromCharCode(Ps)
          }
          return os
        }
        return ks.decode(ts.subarray(Cs, Cs + ss))
      }
      bin(ss) {
        const Cs = this.take(ss);
        return this.bytes.subarray(Cs, Cs + ss)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(ss) {
        this.enter();
        const Cs = [];
        for (let ts = 0; ts < ss; ts++) Cs.push(this.value());
        return this.depth--, Cs
      }
      map(ss) {
        this.enter();
        const Cs = {};
        for (let ts = 0; ts < ss; ts++) {
          const ss = this.value(),
            ts = this.value();
          Cs["__proto__" === ss ? "__proto_" : String(ss)] = ts
        }
        return this.depth--, Cs
      }
      ext(ss) {
        const Cs = this.view.getInt8(this.take(1)),
          ts = this.take(ss);
        if (0 !== Cs) {
          if (-1 === Cs) {
            if (1 === ss) return new Date(NaN);
            if (4 === ss) return new Date(1e3 * this.view.getUint32(ts, !1));
            if (8 === ss) {
              const ss = this.view.getUint32(ts, !1),
                Cs = ss >>> 2,
                ks = 4294967296 * (3 & ss) + this.view.getUint32(ts + 4, !1);
              return new Date(1e3 * ks + Cs / 1e6)
            }
            if (12 === ss) {
              const ss = this.view.getUint32(ts, !1),
                Cs = 4294967296 * this.view.getInt32(ts + 4, !1) + this.view.getUint32(ts + 8, !1);
              return new Date(1e3 * Cs + ss / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${Cs} of ${ss} bytes`)
        }
      }
    }
    const Ps = new TextEncoder,
      Os = -(2n ** 63n),
      zs = 2n ** 63n - 1n,
      hs = 2n ** 64n - 1n;

    function ps(ss) {
      const Cs = new xs;
      return Cs.value(ss, 0), Cs.bytes()
    }
    class xs {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(ss, Cs) {
        if (Cs > 512) throw new Error("msgpack: nested too deep");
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
              for (const ts of ss) this.value(ts, Cs + 1)
            } else {
              var ts, ks;
              if (Object.getPrototypeOf(ss) !== Object.prototype && null !== Object.getPrototypeOf(ss)) throw new Error(`msgpack: can't encode a ${null!==(ts=null===(ks=ss.constructor)||void 0===ks?void 0:ks.name)&&void 0!==ts?ts:"object"}`);
              {
                const ts = Object.keys(ss);
                this.head(ts.length, 222, 128, 222, 223);
                for (const ks of ts) this.string(ks), this.value(ss[ks], Cs + 1)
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
        const Cs = ss >= Os && ss <= zs;
        if (!Cs && (ss < 0n || ss > hs)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(Cs ? 211 : 207), this.room(8), Cs ? this.view.setBigInt64(this.at, ss, !1) : this.view.setBigUint64(this.at, ss, !1), this.at += 8
      }
      string(ss) {
        const Cs = Ps.encode(ss);
        this.head(Cs.length, 217, 160, 218, 219), this.room(Cs.length), this.buf.set(Cs, this.at), this.at += Cs.length
      }
      head(ss, Cs, ts, ks, os) {
        ts >= 0 && ss < (160 === ts ? 32 : 16) ? this.u8(ts | ss) : Cs !== ks && ss < 256 ? (this.u8(Cs), this.u8(ss)) : ss < 65536 ? (this.u8(ks), this.u16(ss)) : (this.u8(os), this.u32(ss))
      }
      room(ss) {
        if (this.at + ss <= this.buf.length) return;
        let Cs = 2 * this.buf.length;
        for (; Cs < this.at + ss;) Cs *= 2;
        const ts = new Uint8Array(Cs);
        ts.set(this.buf.subarray(0, this.at)), this.buf = ts, this.view = new DataView(ts.buffer)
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
  44188: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ps
    });
    var ks = ts(44166);
    const os = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class Es {
      constructor(ss) {
        this.buf = ss, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let ss = this.u8(),
          Cs = 127 & ss,
          ts = 128;
        for (; 128 & ss;) {
          if (ts > 2 ** 63) throw new RangeError("avro: varint too long");
          ss = this.u8(), Cs += (127 & ss) * ts, ts *= 128
        }
        return Cs % 2 === 1 ? -(Cs + 1) / 2 : Cs / 2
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
          Cs = this.take(ss),
          ts = Cs + ss;
        if (ss <= 32) {
          let ss = "";
          for (let ks = Cs; ks < ts; ks++) {
            const Es = this.buf[ks];
            if (Es >= 128) return os.decode(this.buf.subarray(Cs, ts));
            ss += String.fromCharCode(Es)
          }
          return ss
        }
        return os.decode(this.buf.subarray(Cs, ts))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(ss) {
        const Cs = this.take(ss);
        return this.buf.slice(Cs, Cs + ss)
      }
      index(ss) {
        const Cs = this.long();
        if (!(Cs >= 0 && Cs < ss)) throw new RangeError(`avro: index ${Cs} of ${ss}`);
        return Cs
      }
      bx(ss) {
        const Cs = [];
        for (let ts = this.long(); 0 !== ts; ts = this.long()) {
          ts = this.block(ts);
          for (let ks = 0; ks < ts; ks++) Cs.push(ss(this))
        }
        return Cs
      }
      map(ss) {
        const Cs = {};
        for (let ts = this.long(); 0 !== ts; ts = this.long()) {
          ts = this.block(ts);
          for (let ks = 0; ks < ts; ks++) {
            Cs[this.str()] = ss(this)
          }
        }
        return Cs
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(ss) {
        let Cs = ss;
        if (Cs < 0 && (Cs = -Cs, this.long()), Cs > this.buf.length - this.at) throw new RangeError(`avro: block of ${Cs} items in ${this.buf.length-this.at} bytes`);
        return Cs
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
        const Cs = this.at;
        if (ss > this.buf.length - Cs) throw new RangeError("avro: truncated");
        return this.at = Cs + ss, Cs
      }
    }

    function Ps(ss, Cs) {
      const ts = new Es(Cs),
        os = (0, ks.db)(ss, ts);
      return ts.end(), os
    }
  },
  44166: (ss, Cs, ts) => {
    ts.d(Cs, {
      A: () => Gs,
      C: () => os,
      G: () => Os,
      H: () => qs,
      I: () => ls,
      K: () => vs,
      M: () => us,
      Q: () => ps,
      R: () => xs,
      S: () => Vs,
      T: () => fs,
      W: () => Xs,
      Z: () => Hs,
      ab: () => zs,
      b: () => Ss,
      c: () => Ts,
      db: () => as,
      g: () => Ms,
      i: () => ws,
      j: () => ns,
      l: () => ks,
      n: () => Es,
      q: () => As,
      u: () => Ds,
      w: () => hs,
      z: () => Ps
    });
    const ks = 2,
      os = 12,
      Es = 27,
      Ps = 40,
      Os = 52,
      zs = 59,
      hs = 63,
      ps = 83,
      xs = 84,
      Ds = 89,
      qs = 91,
      fs = 93,
      Hs = 94,
      Ts = 95,
      Ms = 97,
      ws = 101,
      Xs = 102,
      As = 73,
      Ss = 16,
      us = 86,
      ns = 60,
      vs = 17,
      ls = 56,
      Vs = 100,
      Gs = 81;

    function as(ss, Cs) {
      switch (ss) {
        case ks:
          return function(ss) {
            return {
              Gs: es(ss),
              bs: ss.float(),
              cs: ss.long()
            }
          }(Cs);
        case os:
          return function(ss) {
            return {
              Ss: Ks(ss),
              vs: Ks(ss)
            }
          }(Cs);
        case Es:
          return function(ss) {
            return {
              vC: ss.bool(),
              lC: Ks(ss)
            }
          }(Cs);
        case Ps:
          return Cs.str();
        case Os:
          return function(ss) {
            return {
              id: ss.long(),
              Xt: zC(ss)
            }
          }(Cs);
        case zs:
          return function(ss) {
            return {
              Dt: Ks(ss),
              ft: pC(ss)
            }
          }(Cs);
        case hs:
          return Cs.str();
        case ps:
        case xs:
          return Cs.long();
        case Ds:
          return function(ss) {
            return {
              vE: ss.long(),
              lE: ss.bool(),
              VE: ss.float()
            }
          }(Cs);
        case qs:
          return Cs.long();
        case fs:
          return function(ss) {
            return {
              Uo: ss.bool(),
              yo: qC(ss)
            }
          }(Cs);
        case Hs:
          return function(ss) {
            return {
              id: ss.str(),
              position: DC(ss),
              Et: fC(ss),
              style: Ws(ss),
              Ot: ss.bool()
            }
          }(Cs);
        case Ts:
          return function(ss) {
            return {
              id: Ks(ss)
            }
          }(Cs);
        case Ms:
          return function(ss) {
            return {
              GE: ss.long(),
              aE: ss.str(),
              FE: PC(ss),
              bE: PC(ss),
              cE: Ks(ss),
              KE: Ks(ss),
              RE: Ks(ss),
              LE: Ks(ss),
              gE: Ks(ss),
              UE: PC(ss),
              yE: PC(ss),
              WE: Ks(ss),
              iE: Ks(ss),
              rE: Ks(ss)
            }
          }(Cs);
        case ws:
          return Cs.str();
        case Xs:
          return Cs.long();
        case As:
          return function(ss) {
            return {
              Wo: ss.long(),
              ro: ss.str(),
              Zo: ss.float()
            }
          }(Cs);
        case Ss:
          return function(ss) {
            return {
              KC: ss.bool(),
              RC: Ks(ss),
              gC: ss.str(),
              UC: TC(ss),
              yC: TC(ss),
              WC: ss.bool(),
              iC: ss.long(),
              rC: MC(ss)
            }
          }(Cs);
        case us:
          return function(ss) {
            return {
              DE: Ks(ss)
            }
          }(Cs);
        case ns:
          return function(ss) {
            return {
              Ks: ss.str(),
              Rs: ss.str(),
              Ls: wC(ss),
              ZE: ss.str(),
              QE: sC(ss),
              JE: ss.float()
            }
          }(Cs);
        case vs:
          return function(ss) {
            return {
              Ks: ss.str(),
              Rs: ss.str(),
              Ls: wC(ss)
            }
          }(Cs);
        case ls:
          return function(ss) {
            return ss.bx(XC)
          }(Cs);
        case Vs:
          return function(ss) {
            return {
              VC: SC(ss),
              cC: Zs(ss)
            }
          }(Cs);
        case Gs:
          return function(ss) {
            return {
              Lk: ss.bool(),
              gk: Ks(ss),
              Uk: nC(ss),
              Wk: yC(ss)
            }
          }(Cs);
        default:
          throw new Error(`no reader for to-client message ${ss}`)
      }
    }

    function Fs(ss) {
      return {
        entityName: ss.str()
      }
    }

    function Bs(ss) {
      const Cs = ss.index(4);
      return 0 === Cs ? ss.str() : 1 === Cs ? ss.long() : 2 === Cs ? ss.bool() : Fs(ss)
    }

    function bs(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return ss.map(Bs)
      }(ss)
    }

    function cs(ss) {
      return {
        translationKey: ss.str(),
        params: bs(ss)
      }
    }

    function Ks(ss) {
      return 0 === ss.index(2) ? null : ss.str()
    }

    function Rs(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          color: Ks(ss),
          colour: Ks(ss),
          fontSize: Ks(ss)
        }
      }(ss)
    }

    function Ls(ss) {
      return {
        icon: ss.str(),
        style: Rs(ss)
      }
    }

    function gs(ss) {
      const Cs = ss.index(3);
      return 0 === Cs ? {
        string: ss.str()
      } : 1 === Cs ? {
        styledEntityName: Fs(ss)
      } : {
        styledTranslatedText: cs(ss)
      }
    }

    function Us(ss) {
      const Cs = ss.index(3);
      return 0 === Cs ? null : 1 === Cs ? ss.str() : ss.long()
    }

    function ys(ss) {
      return 0 === ss.index(2) ? null : ss.float()
    }

    function Ws(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          color: Ks(ss),
          colour: Ks(ss),
          fontWeight: Us(ss),
          fontStyle: Ks(ss),
          fontSize: Ks(ss),
          opacity: ys(ss)
        }
      }(ss)
    }

    function is(ss) {
      return {
        str: gs(ss),
        style: Ws(ss),
        clickableUrl: Ks(ss)
      }
    }

    function rs(ss) {
      return ss.str()
    }

    function Zs(ss) {
      return ss.bx(rs)
    }

    function Qs(ss) {
      return 0 === ss.index(2) ? null : Zs(ss)
    }

    function Is(ss) {
      return {
        type: ss.str(),
        progress: ss.float(),
        width: Ks(ss),
        height: Ks(ss),
        colours: Qs(ss),
        backgroundColour: Ks(ss)
      }
    }

    function Ys(ss) {
      return {
        type: ss.str(),
        action: ss.str(),
        style: Ws(ss)
      }
    }

    function ds(ss) {
      const Cs = ss.index(7);
      return 0 === Cs ? {
        string: ss.str()
      } : 1 === Cs ? {
        entityName: Fs(ss)
      } : 2 === Cs ? {
        translatedText: cs(ss)
      } : 3 === Cs ? {
        styledIcon: Ls(ss)
      } : 4 === Cs ? {
        Fs: is(ss)
      } : 5 === Cs ? {
        styledProgressBar: Is(ss)
      } : {
        styledKeyBinding: Ys(ss)
      }
    }

    function es(ss) {
      return ss.bx(ds)
    }
    const Ns = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function ms(ss) {
      return Ns[ss.index(5)]
    }

    function sC(ss) {
      return 0 === ss.index(2) ? null : ss.double()
    }

    function CC(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          vt: sC(ss),
          lt: ss.double(),
          Vt: ss.double(),
          Gt: ss.bool(),
          description: es(ss),
          Ft: ss.str(),
          scale: sC(ss),
          rotation: sC(ss)
        }
      }(ss)
    }

    function tC(ss) {
      return 0 === ss.index(2) ? null : ss.bool()
    }

    function kC(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          bt: ss.double(),
          icon: ss.str(),
          label: es(ss),
          ct: ss.bool(),
          scale: sC(ss),
          rotation: sC(ss),
          Kt: tC(ss)
        }
      }(ss)
    }

    function oC(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          vt: sC(ss),
          Lt: ss.double(),
          gt: ss.double(),
          Ut: ss.double(),
          gravity: ss.double(),
          yt: ss.double(),
          Wt: ss.double(),
          rt: ss.double(),
          Gt: ss.bool(),
          description: es(ss),
          icon: Ks(ss)
        }
      }(ss)
    }

    function EC(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          speed: ss.double(),
          Qt: ss.double(),
          label: es(ss),
          icon: Ks(ss),
          scale: sC(ss),
          rotation: sC(ss)
        }
      }(ss)
    }

    function PC(ss) {
      return 0 === ss.index(2) ? null : ss.long()
    }

    function OC(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          Yt: ss.long(),
          dt: ss.double(),
          et: ss.double(),
          Nt: PC(ss),
          label: es(ss),
          icon: Ks(ss)
        }
      }(ss)
    }

    function zC(ss) {
      return {
        type: ms(ss),
        progressBar: CC(ss),
        timedClick: kC(ss),
        gravityBar: oC(ss),
        precisionBar: EC(ss),
        rhythmClick: OC(ss)
      }
    }
    const hC = ["playerGone", "rateLimited"];

    function pC(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return hC[ss.index(2)]
      }(ss)
    }

    function xC(ss) {
      return ss.float()
    }

    function DC(ss) {
      return ss.bx(xC)
    }

    function qC(ss) {
      return 0 === ss.index(2) ? null : DC(ss)
    }

    function fC(ss) {
      return 0 === ss.index(2) ? null : es(ss)
    }

    function HC(ss) {
      return ss.long()
    }

    function TC(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return ss.bx(HC)
      }(ss)
    }

    function MC(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          fC: ss.str(),
          SC: ss.long()
        }
      }(ss)
    }

    function wC(ss) {
      const Cs = ss.index(3);
      return 0 === Cs ? null : 1 === Cs ? ss.str() : cs(ss)
    }

    function XC(ss) {
      return {
        jt: ss.str(),
        sk: ss.str(),
        Ck: ss.str()
      }
    }

    function AC(ss) {
      return {
        aC: ss.str(),
        FC: Ks(ss),
        BC: Ks(ss),
        bC: Zs(ss)
      }
    }

    function SC(ss) {
      return ss.bx(AC)
    }

    function uC(ss) {
      return {
        yk: ss.str(),
        x: ss.long(),
        y: ss.long(),
        z: ss.long()
      }
    }

    function nC(ss) {
      return ss.bx(uC)
    }

    function vC(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          ho: ss.float(),
          po: ss.long(),
          xo: ss.long()
        }
      }(ss)
    }

    function lC(ss) {
      return {
        blockName: ss.str(),
        jk: ss.bool(),
        Co: ss.bool(),
        ko: ss.bool(),
        oo: ss.float(),
        Eo: ss.float(),
        Po: ss.long(),
        Oo: vC(ss)
      }
    }

    function VC(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return ss.bx(lC)
      }(ss)
    }

    function GC(ss) {
      return {
        ek: ss.str(),
        Nk: VC(ss)
      }
    }

    function aC(ss) {
      return {
        blockName: ss.str(),
        frequency: ss.float()
      }
    }

    function FC(ss) {
      return ss.bx(aC)
    }

    function BC(ss) {
      return {
        Ho: ss.str(),
        Mo: ss.str(),
        frequency: ss.float(),
        wo: FC(ss)
      }
    }

    function bC(ss) {
      return ss.bx(BC)
    }

    function cC(ss) {
      return {
        blockName: ss.str(),
        radius: ss.long(),
        vo: ss.long(),
        Zk: ss.long(),
        Qk: ss.long(),
        Vo: ss.float()
      }
    }

    function KC(ss) {
      return ss.bx(cC)
    }

    function RC(ss) {
      return {
        Zk: ss.long(),
        Qk: ss.long(),
        Jk: ss.long(),
        Ik: ss.bool(),
        Yk: GC(ss),
        qo: bC(ss),
        Ao: KC(ss)
      }
    }

    function LC(ss) {
      return ss.bx(RC)
    }

    function gC(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          name: ss.str(),
          Bo: Ks(ss)
        }
      }(ss)
    }

    function UC(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          terrain: gC(ss),
          bo: KC(ss)
        }
      }(ss)
    }

    function yC(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          layers: LC(ss),
          Go: UC(ss)
        }
      }(ss)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);