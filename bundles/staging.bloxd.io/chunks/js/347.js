export const id = 347;
export const ids = [347];
export const modules = {
  45112: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => bs,
      f: () => Ks,
      i: () => Es
    });
    var us = Gs(45114),
      ns = Gs(7073),
      cs = Gs(45120);

    function Es(ss) {
      return ss.payloadKind === ns.yc.Msgpack ? (0, us.c)(ss.payload) : void 0
    }

    function Ks(ss, ws) {
      if (ws.payloadKind === ns.yc.Bytes || ws.payloadKind === ns.yc.MsgpackBin) return (0, cs.b)(ss, ws.payload)
    }

    function bs(ss) {
      return null !== ss && "object" === typeof ss
    }
  },
  45123: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Us,
      i: () => Ps,
      l: () => xs,
      o: () => Zs,
      r: () => Qs
    });
    var us = Gs(7073),
      ns = Gs(39913);
    const cs = new Map,
      Es = new Set,
      Ks = new Set;
    let bs = 0,
      os = 0;

    function Zs(ss, ws) {
      let Gs = cs.get(ss);
      return Gs || (Gs = new Set, cs.set(ss, Gs)), Gs.add(ws), () => {
        Gs.delete(ws)
      }
    }

    function Us() {
      return 0 !== bs
    }

    function Ps(ss) {
      return Es.add(ss), () => {
        Es.delete(ss)
      }
    }

    function xs(ss) {
      return Ks.add(ss), () => {
        Ks.delete(ss)
      }
    }
    const qs = "A raw message listener threw";

    function ks(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Es;
      for (const us of ws) try {
        us()
      } catch (Gs) {
        ss ? (0, ns.n)(Gs, qs) : console.error(qs, Gs)
      }
    }
    const Qs = {
      fire: function(ss) {
        if ("connection" === ss.type) {
          const ws = ss.phase === us.G.Activated && ss.conn !== bs && ss.conn > os,
            Gs = (ss.phase === us.G.Left || ss.phase === us.G.Closed) && ss.conn === bs;
          return void(ws || Gs ? (bs = ws ? ss.conn : 0, ks(!0)) : ss.phase === us.G.Resumed && 0 !== bs && ss.conn > os && (bs = ss.conn, ks(!0, Ks)))
        }
        const ws = cs.get(ss.Go);
        if (ws && ss.conn === bs && 0 !== bs)
          for (const us of ws) try {
            us(ss)
          } catch (Gs) {
            (0, ns.n)(Gs, qs)
          }
      },
      close: function(ss) {
        os = Math.max(os, ss, bs), 0 !== bs && (bs = 0, ks(!1))
      }
    }
  },
  45114: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns,
      e: () => Zs
    });
    const us = new TextDecoder;

    function ns(ss) {
      const ws = new cs(ss),
        Gs = ws.value();
      if (ws.at !== ss.length) throw new Error(`msgpack: ${ss.length-ws.at} bytes after the value`);
      return Gs
    }
    class cs {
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
        const ws = this.at;
        if (ws + ss > this.bytes.length) throw new Error(`msgpack: ${ss} bytes past the end at ${ws}`);
        return this.at = ws + ss, ws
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
        const ws = this.take(8);
        return ss ? this.view.getBigInt64(ws, !1) : this.view.getBigUint64(ws, !1)
      }
      str(ss) {
        const ws = this.take(ss),
          Gs = this.bytes;
        if (ss < 16) {
          let ns = "";
          for (let cs = ws; cs < ws + ss; cs++) {
            const Es = Gs[cs];
            if (Es >= 128) return us.decode(Gs.subarray(ws, ws + ss));
            ns += String.fromCharCode(Es)
          }
          return ns
        }
        return us.decode(Gs.subarray(ws, ws + ss))
      }
      bin(ss) {
        const ws = this.take(ss);
        return this.bytes.subarray(ws, ws + ss)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(ss) {
        this.enter();
        const ws = [];
        for (let Gs = 0; Gs < ss; Gs++) ws.push(this.value());
        return this.depth--, ws
      }
      map(ss) {
        this.enter();
        const ws = {};
        for (let Gs = 0; Gs < ss; Gs++) {
          const ss = this.value(),
            Gs = this.value();
          ws["__proto__" === ss ? "__proto_" : String(ss)] = Gs
        }
        return this.depth--, ws
      }
      ext(ss) {
        const ws = this.view.getInt8(this.take(1)),
          Gs = this.take(ss);
        if (0 !== ws) {
          if (-1 === ws) {
            if (1 === ss) return new Date(NaN);
            if (4 === ss) return new Date(1e3 * this.view.getUint32(Gs, !1));
            if (8 === ss) {
              const ss = this.view.getUint32(Gs, !1),
                ws = ss >>> 2,
                us = 4294967296 * (3 & ss) + this.view.getUint32(Gs + 4, !1);
              return new Date(1e3 * us + ws / 1e6)
            }
            if (12 === ss) {
              const ss = this.view.getUint32(Gs, !1),
                ws = 4294967296 * this.view.getInt32(Gs + 4, !1) + this.view.getUint32(Gs + 8, !1);
              return new Date(1e3 * ws + ss / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${ws} of ${ss} bytes`)
        }
      }
    }
    const Es = new TextEncoder,
      Ks = -(2n ** 63n),
      bs = 2n ** 63n - 1n,
      os = 2n ** 64n - 1n;

    function Zs(ss) {
      const ws = new Us;
      return ws.value(ss, 0), ws.bytes()
    }
    class Us {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(ss, ws) {
        if (ws > 512) throw new Error("msgpack: nested too deep");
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
              for (const Gs of ss) this.value(Gs, ws + 1)
            } else {
              var Gs, us;
              if (Object.getPrototypeOf(ss) !== Object.prototype && null !== Object.getPrototypeOf(ss)) throw new Error(`msgpack: can't encode a ${null!==(Gs=null===(us=ss.constructor)||void 0===us?void 0:us.name)&&void 0!==Gs?Gs:"object"}`);
              {
                const Gs = Object.keys(ss);
                this.head(Gs.length, 222, 128, 222, 223);
                for (const us of Gs) this.string(us), this.value(ss[us], ws + 1)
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
        const ws = ss >= Ks && ss <= bs;
        if (!ws && (ss < 0n || ss > os)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(ws ? 211 : 207), this.room(8), ws ? this.view.setBigInt64(this.at, ss, !1) : this.view.setBigUint64(this.at, ss, !1), this.at += 8
      }
      string(ss) {
        const ws = Es.encode(ss);
        this.head(ws.length, 217, 160, 218, 219), this.room(ws.length), this.buf.set(ws, this.at), this.at += ws.length
      }
      head(ss, ws, Gs, us, ns) {
        Gs >= 0 && ss < (160 === Gs ? 32 : 16) ? this.u8(Gs | ss) : ws !== us && ss < 256 ? (this.u8(ws), this.u8(ss)) : ss < 65536 ? (this.u8(us), this.u16(ss)) : (this.u8(ns), this.u32(ss))
      }
      room(ss) {
        if (this.at + ss <= this.buf.length) return;
        let ws = 2 * this.buf.length;
        for (; ws < this.at + ss;) ws *= 2;
        const Gs = new Uint8Array(ws);
        Gs.set(this.buf.subarray(0, this.at)), this.buf = Gs, this.view = new DataView(Gs.buffer)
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
  45120: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Es
    });
    var us = Gs(45108);
    const ns = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class cs {
      constructor(ss) {
        this.buf = ss, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let ss = this.u8(),
          ws = 127 & ss,
          Gs = 128;
        for (; 128 & ss;) {
          if (Gs > 2 ** 63) throw new RangeError("avro: varint too long");
          ss = this.u8(), ws += (127 & ss) * Gs, Gs *= 128
        }
        return ws % 2 === 1 ? -(ws + 1) / 2 : ws / 2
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
          ws = this.take(ss),
          Gs = ws + ss;
        if (ss <= 32) {
          let ss = "";
          for (let us = ws; us < Gs; us++) {
            const cs = this.buf[us];
            if (cs >= 128) return ns.decode(this.buf.subarray(ws, Gs));
            ss += String.fromCharCode(cs)
          }
          return ss
        }
        return ns.decode(this.buf.subarray(ws, Gs))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(ss) {
        const ws = this.take(ss);
        return this.buf.slice(ws, ws + ss)
      }
      index(ss) {
        const ws = this.long();
        if (!(ws >= 0 && ws < ss)) throw new RangeError(`avro: index ${ws} of ${ss}`);
        return ws
      }
      qo(ss) {
        const ws = [];
        for (let Gs = this.long(); 0 !== Gs; Gs = this.long()) {
          Gs = this.block(Gs);
          for (let us = 0; us < Gs; us++) ws.push(ss(this))
        }
        return ws
      }
      map(ss) {
        const ws = {};
        for (let Gs = this.long(); 0 !== Gs; Gs = this.long()) {
          Gs = this.block(Gs);
          for (let us = 0; us < Gs; us++) {
            ws[this.str()] = ss(this)
          }
        }
        return ws
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(ss) {
        let ws = ss;
        if (ws < 0 && (ws = -ws, this.long()), ws > this.buf.length - this.at) throw new RangeError(`avro: block of ${ws} items in ${this.buf.length-this.at} bytes`);
        return ws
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
        const ws = this.at;
        if (ss > this.buf.length - ws) throw new RangeError("avro: truncated");
        return this.at = ws + ss, ws
      }
    }

    function Es(ss, ws) {
      const Gs = new cs(ws),
        ns = (0, us.kb)(ss, Gs);
      return Gs.end(), ns
    }
  },
  45108: (ss, ws, Gs) => {
    Gs.d(ws, {
      A: () => Es,
      E: () => Os,
      G: () => ns,
      H: () => Ks,
      K: () => xs,
      M: () => Fs,
      N: () => ys,
      O: () => rs,
      Q: () => Zs,
      T: () => Us,
      V: () => zs,
      Z: () => qs,
      bb: () => Cs,
      e: () => gs,
      fb: () => ks,
      hb: () => bs,
      i: () => Qs,
      j: () => Ms,
      kb: () => Is,
      n: () => ls,
      o: () => Ds,
      s: () => us,
      u: () => cs,
      w: () => ms,
      x: () => Ps,
      y: () => os
    });
    const us = 2,
      ns = 12,
      cs = 27,
      Es = 40,
      Ks = 52,
      bs = 59,
      os = 63,
      Zs = 83,
      Us = 84,
      Ps = 89,
      xs = 91,
      qs = 93,
      ks = 94,
      Qs = 95,
      Ms = 97,
      ls = 101,
      Cs = 102,
      ms = 73,
      gs = 16,
      rs = 86,
      Ds = 60,
      ys = 17,
      Fs = 56,
      zs = 100,
      Os = 81;

    function Is(ss, ws) {
      switch (ss) {
        case us:
          return function(ss) {
            return {
              hc: As(ss),
              Sc: ss.float(),
              tc: ss.long()
            }
          }(ws);
        case ns:
          return function(ss) {
            return {
              Xs: hs(ss),
              ds: hs(ss)
            }
          }(ws);
        case cs:
          return function(ss) {
            return {
              LG: ss.bool(),
              pG: hs(ss)
            }
          }(ws);
        case Es:
          return ws.str();
        case Ks:
          return function(ss) {
            return {
              id: ss.long(),
              Dn: jw(ss)
            }
          }(ws);
        case bs:
          return function(ss) {
            return {
              hG: hs(ss),
              SG: ow(ss)
            }
          }(ws);
        case os:
          return ws.str();
        case Zs:
        case Us:
          return ws.long();
        case Ps:
          return function(ss) {
            return {
              bu: ss.long(),
              ou: ss.bool(),
              Zu: ss.float()
            }
          }(ws);
        case xs:
          return ws.long();
        case qs:
          return function(ss) {
            return {
              Cs: ss.bool(),
              gs: Pw(ss)
            }
          }(ws);
        case ks:
          return function(ss) {
            return {
              id: ss.str(),
              position: Uw(ss),
              ww: xw(ss),
              style: Ls(ss),
              Ew: ss.bool()
            }
          }(ws);
        case Qs:
          return function(ss) {
            return {
              id: hs(ss)
            }
          }(ws);
        case Ms:
          return function(ss) {
            return {
              jn: ss.long(),
              bn: ss.str(),
              Zn: Jw(ss),
              Un: Jw(ss),
              Pn: hs(ss),
              xn: hs(ss),
              qn: hs(ss),
              kn: hs(ss),
              Qn: hs(ss),
              Mn: Jw(ss),
              Cn: Jw(ss),
              mn: hs(ss),
              gn: hs(ss),
              rn: hs(ss)
            }
          }(ws);
        case ls:
          return ws.str();
        case Cs:
          return ws.long();
        case ms:
          return function(ss) {
            return {
              Qc: ss.long(),
              Mc: ss.str(),
              lc: ss.float()
            }
          }(ws);
        case gs:
          return function(ss) {
            return {
              sn: ss.bool(),
              wn: hs(ss),
              Gn: ss.str(),
              un: kw(ss),
              nn: kw(ss),
              cn: ss.bool(),
              En: ss.long(),
              Jn: Qw(ss)
            }
          }(ws);
        case rs:
          return function(ss) {
            return {
              Ac: hs(ss)
            }
          }(ws);
        case Ds:
          return function(ss) {
            return {
              zG: ss.str(),
              OG: ss.str(),
              IG: Mw(ss),
              eG: ss.str(),
              HG: sw(ss),
              TG: ss.float()
            }
          }(ws);
        case ys:
          return function(ss) {
            return {
              zG: ss.str(),
              OG: ss.str(),
              IG: Mw(ss)
            }
          }(ws);
        case Fs:
          return function(ss) {
            return ss.qo(lw)
          }(ws);
        case zs:
          return function(ss) {
            return {
              dc: mw(ss),
              nE: Ys(ss)
            }
          }(ws);
        case Os:
          return function(ss) {
            return {
              Pw: ss.bool(),
              xw: hs(ss),
              qw: rw(ss),
              Qw: Ww(ss)
            }
          }(ws);
        default:
          throw new Error(`no reader for to-client message ${ss}`)
      }
    }

    function es(ss) {
      return {
        entityName: ss.str()
      }
    }

    function Bs(ss) {
      const ws = ss.index(4);
      return 0 === ws ? ss.str() : 1 === ws ? ss.long() : 2 === ws ? ss.bool() : es(ss)
    }

    function Hs(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return ss.map(Bs)
      }(ss)
    }

    function Ts(ss) {
      return {
        translationKey: ss.str(),
        params: Hs(ss)
      }
    }

    function hs(ss) {
      return 0 === ss.index(2) ? null : ss.str()
    }

    function Ss(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          color: hs(ss),
          colour: hs(ss),
          fontSize: hs(ss)
        }
      }(ss)
    }

    function ts(ss) {
      return {
        icon: ss.str(),
        style: Ss(ss)
      }
    }

    function Rs(ss) {
      const ws = ss.index(3);
      return 0 === ws ? {
        string: ss.str()
      } : 1 === ws ? {
        styledEntityName: es(ss)
      } : {
        styledTranslatedText: Ts(ss)
      }
    }

    function Ws(ss) {
      const ws = ss.index(3);
      return 0 === ws ? null : 1 === ws ? ss.str() : ss.long()
    }

    function Vs(ss) {
      return 0 === ss.index(2) ? null : ss.float()
    }

    function Ls(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          color: hs(ss),
          colour: hs(ss),
          fontWeight: Ws(ss),
          fontStyle: hs(ss),
          fontSize: hs(ss),
          opacity: Vs(ss)
        }
      }(ss)
    }

    function ps(ss) {
      return {
        str: Rs(ss),
        style: Ls(ss),
        clickableUrl: hs(ss)
      }
    }

    function vs(ss) {
      return ss.str()
    }

    function Ys(ss) {
      return ss.qo(vs)
    }

    function as(ss) {
      return 0 === ss.index(2) ? null : Ys(ss)
    }

    function fs(ss) {
      return {
        type: ss.str(),
        progress: ss.float(),
        width: hs(ss),
        height: hs(ss),
        colours: as(ss),
        backgroundColour: hs(ss)
      }
    }

    function Ns(ss) {
      return {
        type: ss.str(),
        action: ss.str(),
        style: Ls(ss)
      }
    }

    function Xs(ss) {
      const ws = ss.index(7);
      return 0 === ws ? {
        string: ss.str()
      } : 1 === ws ? {
        entityName: es(ss)
      } : 2 === ws ? {
        translatedText: Ts(ss)
      } : 3 === ws ? {
        styledIcon: ts(ss)
      } : 4 === ws ? {
        Gw: ps(ss)
      } : 5 === ws ? {
        styledProgressBar: fs(ss)
      } : {
        styledKeyBinding: Ns(ss)
      }
    }

    function As(ss) {
      return ss.qo(Xs)
    }
    const ds = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function is(ss) {
      return ds[ss.index(5)]
    }

    function sw(ss) {
      return 0 === ss.index(2) ? null : ss.double()
    }

    function ww(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          Bn: sw(ss),
          Hn: ss.double(),
          Tn: ss.double(),
          hn: ss.bool(),
          description: As(ss),
          Sn: ss.str(),
          scale: sw(ss),
          rotation: sw(ss)
        }
      }(ss)
    }

    function Gw(ss) {
      return 0 === ss.index(2) ? null : ss.bool()
    }

    function uw(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          Rn: ss.double(),
          icon: ss.str(),
          label: As(ss),
          Wn: ss.bool(),
          scale: sw(ss),
          rotation: sw(ss),
          Vn: Gw(ss)
        }
      }(ss)
    }

    function nw(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          Bn: sw(ss),
          pn: ss.double(),
          vn: ss.double(),
          Yn: ss.double(),
          gravity: ss.double(),
          fn: ss.double(),
          Nn: ss.double(),
          Xn: ss.double(),
          hn: ss.bool(),
          description: As(ss),
          icon: hs(ss)
        }
      }(ss)
    }

    function Ew(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          speed: ss.double(),
          sc: ss.double(),
          label: As(ss),
          icon: hs(ss),
          scale: sw(ss),
          rotation: sw(ss)
        }
      }(ss)
    }

    function Jw(ss) {
      return 0 === ss.index(2) ? null : ss.long()
    }

    function Kw(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          Gc: ss.long(),
          uc: ss.double(),
          nc: ss.double(),
          Ec: Jw(ss),
          label: As(ss),
          icon: hs(ss)
        }
      }(ss)
    }

    function jw(ss) {
      return {
        type: is(ss),
        progressBar: ww(ss),
        timedClick: uw(ss),
        gravityBar: nw(ss),
        precisionBar: Ew(ss),
        rhythmClick: Kw(ss)
      }
    }
    const bw = ["playerGone", "rateLimited"];

    function ow(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return bw[ss.index(2)]
      }(ss)
    }

    function Zw(ss) {
      return ss.float()
    }

    function Uw(ss) {
      return ss.qo(Zw)
    }

    function Pw(ss) {
      return 0 === ss.index(2) ? null : Uw(ss)
    }

    function xw(ss) {
      return 0 === ss.index(2) ? null : As(ss)
    }

    function qw(ss) {
      return ss.long()
    }

    function kw(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return ss.qo(qw)
      }(ss)
    }

    function Qw(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          hs: ss.str(),
          ps: ss.long()
        }
      }(ss)
    }

    function Mw(ss) {
      const ws = ss.index(3);
      return 0 === ws ? null : 1 === ws ? ss.str() : Ts(ss)
    }

    function lw(ss) {
      return {
        Yu: ss.str(),
        au: ss.str(),
        fu: ss.str()
      }
    }

    function Cw(ss) {
      return {
        sE: ss.str(),
        wE: hs(ss),
        GE: hs(ss),
        uE: Ys(ss)
      }
    }

    function mw(ss) {
      return ss.qo(Cw)
    }

    function gw(ss) {
      return {
        kw: ss.str(),
        x: ss.long(),
        y: ss.long(),
        z: ss.long()
      }
    }

    function rw(ss) {
      return ss.qo(gw)
    }

    function Dw(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          Rw: ss.float(),
          Ww: ss.long(),
          Vw: ss.long()
        }
      }(ss)
    }

    function yw(ss) {
      return {
        blockName: ss.str(),
        Iw: ss.bool(),
        ew: ss.bool(),
        Bw: ss.bool(),
        Hw: ss.float(),
        Tw: ss.float(),
        hw: ss.long(),
        Sw: Dw(ss)
      }
    }

    function Fw(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return ss.qo(yw)
      }(ss)
    }

    function zw(ss) {
      return {
        Fw: ss.str(),
        zw: Fw(ss)
      }
    }

    function Ow(ss) {
      return {
        blockName: ss.str(),
        frequency: ss.float()
      }
    }

    function Iw(ss) {
      return ss.qo(Ow)
    }

    function ew(ss) {
      return {
        Yw: ss.str(),
        aw: ss.str(),
        frequency: ss.float(),
        fw: Iw(ss)
      }
    }

    function Bw(ss) {
      return ss.qo(ew)
    }

    function Hw(ss) {
      return {
        blockName: ss.str(),
        radius: ss.long(),
        dw: ss.long(),
        Cw: ss.long(),
        mw: ss.long(),
        iw: ss.float()
      }
    }

    function Tw(ss) {
      return ss.qo(Hw)
    }

    function hw(ss) {
      return {
        Cw: ss.long(),
        mw: ss.long(),
        gw: ss.long(),
        rw: ss.bool(),
        Dw: zw(ss),
        Lw: Bw(ss),
        Xw: Tw(ss)
      }
    }

    function Sw(ss) {
      return ss.qo(hw)
    }

    function tw(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          name: ss.str(),
          uG: hs(ss)
        }
      }(ss)
    }

    function Rw(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          terrain: tw(ss),
          nG: Tw(ss)
        }
      }(ss)
    }

    function Ww(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          layers: Sw(ss),
          sG: Rw(ss)
        }
      }(ss)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);