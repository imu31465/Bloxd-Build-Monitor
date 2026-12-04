export const id = 334;
export const ids = [334];
export const modules = {
  44156: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => vs,
      f: () => gs,
      g: () => bs
    });
    var Ps = qs(44160),
      as = qs(6510),
      Ys = qs(44162);

    function bs(ss) {
      return ss.payloadKind === as.Bc.Msgpack ? (0, Ps.e)(ss.payload) : void 0
    }

    function gs(ss, Ms) {
      if (Ms.payloadKind === as.Bc.Bytes || Ms.payloadKind === as.Bc.MsgpackBin) return (0, Ys.e)(ss, Ms.payload)
    }

    function vs(ss) {
      return null !== ss && "object" === typeof ss
    }
  },
  44171: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Xs,
      e: () => ds,
      h: () => os,
      j: () => zs,
      n: () => is
    });
    var Ps = qs(6510),
      as = qs(38966);
    const Ys = new Map,
      bs = new Set,
      gs = new Set;
    let vs = 0,
      Fs = 0;

    function zs(ss, Ms) {
      let qs = Ys.get(ss);
      return qs || (qs = new Set, Ys.set(ss, qs)), qs.add(Ms), () => {
        qs.delete(Ms)
      }
    }

    function Xs() {
      return 0 !== vs
    }

    function ds(ss) {
      return bs.add(ss), () => {
        bs.delete(ss)
      }
    }

    function os(ss) {
      return gs.add(ss), () => {
        gs.delete(ss)
      }
    }
    const Bs = "A raw message listener threw";

    function Os(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bs;
      for (const Ps of Ms) try {
        Ps()
      } catch (qs) {
        ss ? (0, as.i)(qs, Bs) : console.error(Bs, qs)
      }
    }
    const is = {
      fire: function(ss) {
        if ("connection" === ss.type) {
          const Ms = ss.phase === Ps.G.Activated && ss.conn !== vs && ss.conn > Fs,
            qs = (ss.phase === Ps.G.Left || ss.phase === Ps.G.Closed) && ss.conn === vs;
          return void(Ms || qs ? (vs = Ms ? ss.conn : 0, Os(!0)) : ss.phase === Ps.G.Resumed && 0 !== vs && ss.conn > Fs && (vs = ss.conn, Os(!0, gs)))
        }
        const Ms = Ys.get(ss.pz);
        if (Ms && ss.conn === vs && 0 !== vs)
          for (const Ps of Ms) try {
            Ps(ss)
          } catch (qs) {
            (0, as.i)(qs, Bs)
          }
      },
      close: function(ss) {
        Fs = Math.max(Fs, ss, vs), 0 !== vs && (vs = 0, Os(!1))
      }
    }
  },
  44160: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => as,
      f: () => zs
    });
    const Ps = new TextDecoder;

    function as(ss) {
      const Ms = new Ys(ss),
        qs = Ms.value();
      if (Ms.at !== ss.length) throw new Error(`msgpack: ${ss.length-Ms.at} bytes after the value`);
      return qs
    }
    class Ys {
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
        const Ms = this.at;
        if (Ms + ss > this.bytes.length) throw new Error(`msgpack: ${ss} bytes past the end at ${Ms}`);
        return this.at = Ms + ss, Ms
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
        const Ms = this.take(8);
        return ss ? this.view.getBigInt64(Ms, !1) : this.view.getBigUint64(Ms, !1)
      }
      str(ss) {
        const Ms = this.take(ss),
          qs = this.bytes;
        if (ss < 16) {
          let as = "";
          for (let Ys = Ms; Ys < Ms + ss; Ys++) {
            const bs = qs[Ys];
            if (bs >= 128) return Ps.decode(qs.subarray(Ms, Ms + ss));
            as += String.fromCharCode(bs)
          }
          return as
        }
        return Ps.decode(qs.subarray(Ms, Ms + ss))
      }
      bin(ss) {
        const Ms = this.take(ss);
        return this.bytes.subarray(Ms, Ms + ss)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(ss) {
        this.enter();
        const Ms = [];
        for (let qs = 0; qs < ss; qs++) Ms.push(this.value());
        return this.depth--, Ms
      }
      map(ss) {
        this.enter();
        const Ms = {};
        for (let qs = 0; qs < ss; qs++) {
          const ss = this.value(),
            qs = this.value();
          Ms["__proto__" === ss ? "__proto_" : String(ss)] = qs
        }
        return this.depth--, Ms
      }
      ext(ss) {
        const Ms = this.view.getInt8(this.take(1)),
          qs = this.take(ss);
        if (0 !== Ms) {
          if (-1 === Ms) {
            if (1 === ss) return new Date(NaN);
            if (4 === ss) return new Date(1e3 * this.view.getUint32(qs, !1));
            if (8 === ss) {
              const ss = this.view.getUint32(qs, !1),
                Ms = ss >>> 2,
                Ps = 4294967296 * (3 & ss) + this.view.getUint32(qs + 4, !1);
              return new Date(1e3 * Ps + Ms / 1e6)
            }
            if (12 === ss) {
              const ss = this.view.getUint32(qs, !1),
                Ms = 4294967296 * this.view.getInt32(qs + 4, !1) + this.view.getUint32(qs + 8, !1);
              return new Date(1e3 * Ms + ss / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${Ms} of ${ss} bytes`)
        }
      }
    }
    const bs = new TextEncoder,
      gs = -(2n ** 63n),
      vs = 2n ** 63n - 1n,
      Fs = 2n ** 64n - 1n;

    function zs(ss) {
      const Ms = new Xs;
      return Ms.value(ss, 0), Ms.bytes()
    }
    class Xs {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(ss, Ms) {
        if (Ms > 512) throw new Error("msgpack: nested too deep");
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
              for (const qs of ss) this.value(qs, Ms + 1)
            } else {
              var qs, Ps;
              if (Object.getPrototypeOf(ss) !== Object.prototype && null !== Object.getPrototypeOf(ss)) throw new Error(`msgpack: can't encode a ${null!==(qs=null===(Ps=ss.constructor)||void 0===Ps?void 0:Ps.name)&&void 0!==qs?qs:"object"}`);
              {
                const qs = Object.keys(ss);
                this.head(qs.length, 222, 128, 222, 223);
                for (const Ps of qs) this.string(Ps), this.value(ss[Ps], Ms + 1)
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
        const Ms = ss >= gs && ss <= vs;
        if (!Ms && (ss < 0n || ss > Fs)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(Ms ? 211 : 207), this.room(8), Ms ? this.view.setBigInt64(this.at, ss, !1) : this.view.setBigUint64(this.at, ss, !1), this.at += 8
      }
      string(ss) {
        const Ms = bs.encode(ss);
        this.head(Ms.length, 217, 160, 218, 219), this.room(Ms.length), this.buf.set(Ms, this.at), this.at += Ms.length
      }
      head(ss, Ms, qs, Ps, as) {
        qs >= 0 && ss < (160 === qs ? 32 : 16) ? this.u8(qs | ss) : Ms !== Ps && ss < 256 ? (this.u8(Ms), this.u8(ss)) : ss < 65536 ? (this.u8(Ps), this.u16(ss)) : (this.u8(as), this.u32(ss))
      }
      room(ss) {
        if (this.at + ss <= this.buf.length) return;
        let Ms = 2 * this.buf.length;
        for (; Ms < this.at + ss;) Ms *= 2;
        const qs = new Uint8Array(Ms);
        qs.set(this.buf.subarray(0, this.at)), this.buf = qs, this.view = new DataView(qs.buffer)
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
  44162: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => bs
    });
    var Ps = qs(44153);
    const as = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class Ys {
      constructor(ss) {
        this.buf = ss, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let ss = this.u8(),
          Ms = 127 & ss,
          qs = 128;
        for (; 128 & ss;) {
          if (qs > 2 ** 63) throw new RangeError("avro: varint too long");
          ss = this.u8(), Ms += (127 & ss) * qs, qs *= 128
        }
        return Ms % 2 === 1 ? -(Ms + 1) / 2 : Ms / 2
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
          Ms = this.take(ss),
          qs = Ms + ss;
        if (ss <= 32) {
          let ss = "";
          for (let Ps = Ms; Ps < qs; Ps++) {
            const Ys = this.buf[Ps];
            if (Ys >= 128) return as.decode(this.buf.subarray(Ms, qs));
            ss += String.fromCharCode(Ys)
          }
          return ss
        }
        return as.decode(this.buf.subarray(Ms, qs))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(ss) {
        const Ms = this.take(ss);
        return this.buf.slice(Ms, Ms + ss)
      }
      index(ss) {
        const Ms = this.long();
        if (!(Ms >= 0 && Ms < ss)) throw new RangeError(`avro: index ${Ms} of ${ss}`);
        return Ms
      }
      rz(ss) {
        const Ms = [];
        for (let qs = this.long(); 0 !== qs; qs = this.long()) {
          qs = this.block(qs);
          for (let Ps = 0; Ps < qs; Ps++) Ms.push(ss(this))
        }
        return Ms
      }
      map(ss) {
        const Ms = {};
        for (let qs = this.long(); 0 !== qs; qs = this.long()) {
          qs = this.block(qs);
          for (let Ps = 0; Ps < qs; Ps++) {
            Ms[this.str()] = ss(this)
          }
        }
        return Ms
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(ss) {
        let Ms = ss;
        if (Ms < 0 && (Ms = -Ms, this.long()), Ms > this.buf.length - this.at) throw new RangeError(`avro: block of ${Ms} items in ${this.buf.length-this.at} bytes`);
        return Ms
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
        const Ms = this.at;
        if (ss > this.buf.length - Ms) throw new RangeError("avro: truncated");
        return this.at = Ms + ss, Ms
      }
    }

    function bs(ss, Ms) {
      const qs = new Ys(Ms),
        as = (0, Ps.jb)(ss, qs);
      return qs.end(), as
    }
  },
  44153: (ss, Ms, qs) => {
    qs.d(Ms, {
      $: () => Bs,
      D: () => Fs,
      F: () => bs,
      G: () => ps,
      I: () => as,
      J: () => gs,
      K: () => os,
      O: () => cs,
      R: () => Es,
      U: () => Qs,
      V: () => zs,
      W: () => Xs,
      Z: () => Ss,
      db: () => Gs,
      e: () => Us,
      gb: () => Os,
      h: () => is,
      i: () => Ds,
      ib: () => vs,
      jb: () => Hs,
      m: () => ts,
      o: () => Ws,
      r: () => Ps,
      t: () => Ys,
      x: () => Zs,
      z: () => ds
    });
    const Ps = 2,
      as = 12,
      Ys = 27,
      bs = 40,
      gs = 52,
      vs = 59,
      Fs = 63,
      zs = 83,
      Xs = 84,
      ds = 89,
      os = 91,
      Bs = 93,
      Os = 94,
      is = 95,
      Ds = 97,
      ts = 101,
      Gs = 102,
      Zs = 73,
      Us = 16,
      Qs = 86,
      Ws = 60,
      Es = 17,
      cs = 56,
      Ss = 100,
      ps = 81;

    function Hs(ss, Ms) {
      switch (ss) {
        case Ps:
          return function(ss) {
            return {
              cs: ws(ss),
              Hs: ss.float(),
              Ks: ss.long()
            }
          }(Ms);
        case as:
          return function(ss) {
            return {
              Us: xs(ss),
              Qs: xs(ss)
            }
          }(Ms);
        case Ys:
          return function(ss) {
            return {
              UM: ss.bool(),
              QM: xs(ss)
            }
          }(Ms);
        case bs:
          return Ms.str();
        case gs:
          return function(ss) {
            return {
              id: ss.long(),
              oq: vM(ss)
            }
          }(Ms);
        case vs:
          return function(ss) {
            return {
              gq: xs(ss),
              vq: zM(ss)
            }
          }(Ms);
        case Fs:
          return Ms.str();
        case zs:
        case Xs:
          return Ms.long();
        case ds:
          return function(ss) {
            return {
              qY: ss.long(),
              PY: ss.bool(),
              aY: ss.float()
            }
          }(Ms);
        case os:
          return Ms.long();
        case Bs:
          return function(ss) {
            return {
              Da: ss.bool(),
              ta: oM(ss)
            }
          }(Ms);
        case Os:
          return function(ss) {
            return {
              id: ss.str(),
              position: dM(ss),
              Mq: BM(ss),
              style: Rs(ss),
              Pq: ss.bool()
            }
          }(Ms);
        case is:
          return function(ss) {
            return {
              id: xs(ss)
            }
          }(Ms);
        case Ds:
          return function(ss) {
            return {
              YY: ss.long(),
              bY: ss.str(),
              gY: bM(ss),
              vY: bM(ss),
              FY: xs(ss),
              zY: xs(ss),
              XY: xs(ss),
              dY: xs(ss),
              oY: xs(ss),
              BY: bM(ss),
              OY: bM(ss),
              JY: xs(ss),
              iY: xs(ss),
              DY: xs(ss)
            }
          }(Ms);
        case ts:
          return Ms.str();
        case Gs:
          return Ms.long();
        case Zs:
          return function(ss) {
            return {
              Ga: ss.long(),
              Ua: ss.str(),
              Qa: ss.float()
            }
          }(Ms);
        case Us:
          return function(ss) {
            return {
              KM: ss.bool(),
              nM: xs(ss),
              IM: ss.str(),
              kM: JM(ss),
              xM: JM(ss),
              LM: ss.bool(),
              TM: ss.long(),
              lM: iM(ss)
            }
          }(Ms);
        case Qs:
          return function(ss) {
            return {
              ea: xs(ss)
            }
          }(Ms);
        case Ws:
          return function(ss) {
            return {
              Is: ss.str(),
              ks: ss.str(),
              xs: DM(ss),
              tY: ss.str(),
              GY: sM(ss),
              ZY: ss.float()
            }
          }(Ms);
        case Es:
          return function(ss) {
            return {
              Is: ss.str(),
              ks: ss.str(),
              xs: DM(ss)
            }
          }(Ms);
        case cs:
          return function(ss) {
            return ss.rz(tM)
          }(Ms);
        case Ss:
          return function(ss) {
            return {
              WM: ZM(ss),
              HM: es(ss)
            }
          }(Ms);
        case ps:
          return function(ss) {
            return {
              WP: ss.bool(),
              EP: xs(ss),
              cP: QM(ss),
              pP: AM(ss)
            }
          }(Ms);
        default:
          throw new Error(`no reader for to-client message ${ss}`)
      }
    }

    function Ks(ss) {
      return {
        entityName: ss.str()
      }
    }

    function ns(ss) {
      const Ms = ss.index(4);
      return 0 === Ms ? ss.str() : 1 === Ms ? ss.long() : 2 === Ms ? ss.bool() : Ks(ss)
    }

    function Is(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return ss.map(ns)
      }(ss)
    }

    function ks(ss) {
      return {
        translationKey: ss.str(),
        params: Is(ss)
      }
    }

    function xs(ss) {
      return 0 === ss.index(2) ? null : ss.str()
    }

    function Ls(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          color: xs(ss),
          colour: xs(ss),
          fontSize: xs(ss)
        }
      }(ss)
    }

    function Ts(ss) {
      return {
        icon: ss.str(),
        style: Ls(ss)
      }
    }

    function ls(ss) {
      const Ms = ss.index(3);
      return 0 === Ms ? {
        string: ss.str()
      } : 1 === Ms ? {
        styledEntityName: Ks(ss)
      } : {
        styledTranslatedText: ks(ss)
      }
    }

    function As(ss) {
      const Ms = ss.index(3);
      return 0 === Ms ? null : 1 === Ms ? ss.str() : ss.long()
    }

    function fs(ss) {
      return 0 === ss.index(2) ? null : ss.float()
    }

    function Rs(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          color: xs(ss),
          colour: xs(ss),
          fontWeight: As(ss),
          fontStyle: xs(ss),
          fontSize: xs(ss),
          opacity: fs(ss)
        }
      }(ss)
    }

    function ys(ss) {
      return {
        str: ls(ss),
        style: Rs(ss),
        clickableUrl: xs(ss)
      }
    }

    function Cs(ss) {
      return ss.str()
    }

    function es(ss) {
      return ss.rz(Cs)
    }

    function hs(ss) {
      return 0 === ss.index(2) ? null : es(ss)
    }

    function Ns(ss) {
      return {
        type: ss.str(),
        progress: ss.float(),
        width: xs(ss),
        height: xs(ss),
        colours: hs(ss),
        backgroundColour: xs(ss)
      }
    }

    function us(ss) {
      return {
        type: ss.str(),
        action: ss.str(),
        style: Rs(ss)
      }
    }

    function Vs(ss) {
      const Ms = ss.index(7);
      return 0 === Ms ? {
        string: ss.str()
      } : 1 === Ms ? {
        entityName: Ks(ss)
      } : 2 === Ms ? {
        translatedText: ks(ss)
      } : 3 === Ms ? {
        styledIcon: Ts(ss)
      } : 4 === Ms ? {
        Ss: ys(ss)
      } : 5 === Ms ? {
        styledProgressBar: Ns(ss)
      } : {
        styledKeyBinding: us(ss)
      }
    }

    function ws(ss) {
      return ss.rz(Vs)
    }
    const rs = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function ms(ss) {
      return rs[ss.index(5)]
    }

    function sM(ss) {
      return 0 === ss.index(2) ? null : ss.double()
    }

    function MM(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          iq: sM(ss),
          Dq: ss.double(),
          tq: ss.double(),
          Gq: ss.bool(),
          description: ws(ss),
          Zq: ss.str(),
          scale: sM(ss),
          rotation: sM(ss)
        }
      }(ss)
    }

    function qM(ss) {
      return 0 === ss.index(2) ? null : ss.bool()
    }

    function PM(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          Qq: ss.double(),
          icon: ss.str(),
          label: ws(ss),
          Wq: ss.bool(),
          scale: sM(ss),
          rotation: sM(ss),
          Eq: qM(ss)
        }
      }(ss)
    }

    function aM(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          iq: sM(ss),
          Sq: ss.double(),
          Hq: ss.double(),
          Kq: ss.double(),
          gravity: ss.double(),
          nq: ss.double(),
          Iq: ss.double(),
          kq: ss.double(),
          Gq: ss.bool(),
          description: ws(ss),
          icon: xs(ss)
        }
      }(ss)
    }

    function YM(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          speed: ss.double(),
          Lq: ss.double(),
          label: ws(ss),
          icon: xs(ss),
          scale: sM(ss),
          rotation: sM(ss)
        }
      }(ss)
    }

    function bM(ss) {
      return 0 === ss.index(2) ? null : ss.long()
    }

    function gM(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          lq: ss.long(),
          Aq: ss.double(),
          fq: ss.double(),
          Rq: bM(ss),
          label: ws(ss),
          icon: xs(ss)
        }
      }(ss)
    }

    function vM(ss) {
      return {
        type: ms(ss),
        progressBar: MM(ss),
        timedClick: PM(ss),
        gravityBar: aM(ss),
        precisionBar: YM(ss),
        rhythmClick: gM(ss)
      }
    }
    const FM = ["playerGone", "rateLimited"];

    function zM(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return FM[ss.index(2)]
      }(ss)
    }

    function XM(ss) {
      return ss.float()
    }

    function dM(ss) {
      return ss.rz(XM)
    }

    function oM(ss) {
      return 0 === ss.index(2) ? null : dM(ss)
    }

    function BM(ss) {
      return 0 === ss.index(2) ? null : ws(ss)
    }

    function OM(ss) {
      return ss.long()
    }

    function JM(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return ss.rz(OM)
      }(ss)
    }

    function iM(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          oM: ss.str(),
          tM: ss.long()
        }
      }(ss)
    }

    function DM(ss) {
      const Ms = ss.index(3);
      return 0 === Ms ? null : 1 === Ms ? ss.str() : ks(ss)
    }

    function tM(ss) {
      return {
        yq: ss.str(),
        Cq: ss.str(),
        eq: ss.str()
      }
    }

    function GM(ss) {
      return {
        EM: ss.str(),
        cM: xs(ss),
        SM: xs(ss),
        pM: es(ss)
      }
    }

    function ZM(ss) {
      return ss.rz(GM)
    }

    function UM(ss) {
      return {
        SP: ss.str(),
        x: ss.long(),
        y: ss.long(),
        z: ss.long()
      }
    }

    function QM(ss) {
      return ss.rz(UM)
    }

    function WM(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          rP: ss.float(),
          jP: ss.long(),
          mP: ss.long()
        }
      }(ss)
    }

    function EM(ss) {
      return {
        blockName: ss.str(),
        RP: ss.bool(),
        yP: ss.bool(),
        CP: ss.bool(),
        eP: ss.float(),
        hP: ss.float(),
        NP: ss.long(),
        uP: WM(ss)
      }
    }

    function cM(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return ss.rz(EM)
      }(ss)
    }

    function SM(ss) {
      return {
        lP: ss.str(),
        AP: cM(ss)
      }
    }

    function pM(ss) {
      return {
        blockName: ss.str(),
        frequency: ss.float()
      }
    }

    function HM(ss) {
      return ss.rz(pM)
    }

    function KM(ss) {
      return {
        qa: ss.str(),
        Pa: ss.str(),
        frequency: ss.float(),
        aa: HM(ss)
      }
    }

    function nM(ss) {
      return ss.rz(KM)
    }

    function IM(ss) {
      return {
        blockName: ss.str(),
        radius: ss.long(),
        va: ss.long(),
        nP: ss.long(),
        IP: ss.long(),
        Fa: ss.float()
      }
    }

    function kM(ss) {
      return ss.rz(IM)
    }

    function xM(ss) {
      return {
        nP: ss.long(),
        IP: ss.long(),
        kP: ss.long(),
        xP: ss.bool(),
        LP: SM(ss),
        sa: nM(ss),
        ba: kM(ss)
      }
    }

    function LM(ss) {
      return ss.rz(xM)
    }

    function TM(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          name: ss.str(),
          oa: xs(ss)
        }
      }(ss)
    }

    function lM(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          terrain: TM(ss),
          Ba: kM(ss)
        }
      }(ss)
    }

    function AM(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          layers: LM(ss),
          za: lM(ss)
        }
      }(ss)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);