export const id = 335;
export const ids = [335];
export const modules = {
  44376: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => rs,
      f: () => Xs,
      g: () => Ys
    });
    var fs = xs(44383),
      Bs = xs(6603),
      Gs = xs(44386);

    function Ys(ss) {
      return ss.payloadKind === Bs.pc.Msgpack ? (0, fs.c)(ss.payload) : void 0
    }

    function Xs(ss, ds) {
      if (ds.payloadKind === Bs.pc.Bytes || ds.payloadKind === Bs.pc.MsgpackBin) return (0, Gs.b)(ss, ds.payload)
    }

    function rs(ss) {
      return null !== ss && "object" === typeof ss
    }
  },
  44394: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ns,
      g: () => Ks,
      k: () => ws,
      m: () => qs,
      o: () => Fs
    });
    var fs = xs(6603),
      Bs = xs(39200);
    const Gs = new Map,
      Ys = new Set,
      Xs = new Set;
    let rs = 0,
      Es = 0;

    function qs(ss, ds) {
      let xs = Gs.get(ss);
      return xs || (xs = new Set, Gs.set(ss, xs)), xs.add(ds), () => {
        xs.delete(ds)
      }
    }

    function Ns() {
      return 0 !== rs
    }

    function Ks(ss) {
      return Ys.add(ss), () => {
        Ys.delete(ss)
      }
    }

    function ws(ss) {
      return Xs.add(ss), () => {
        Xs.delete(ss)
      }
    }
    const Ls = "A raw message listener threw";

    function Vs(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ys;
      for (const fs of ds) try {
        fs()
      } catch (xs) {
        ss ? (0, Bs.m)(xs, Ls) : console.error(Ls, xs)
      }
    }
    const Fs = {
      fire: function(ss) {
        if ("connection" === ss.type) {
          const ds = ss.phase === fs.I.Activated && ss.conn !== rs && ss.conn > Es,
            xs = (ss.phase === fs.I.Left || ss.phase === fs.I.Closed) && ss.conn === rs;
          return void(ds || xs ? (rs = ds ? ss.conn : 0, Vs(!0)) : ss.phase === fs.I.Resumed && 0 !== rs && ss.conn > Es && (rs = ss.conn, Vs(!0, Xs)))
        }
        const ds = Gs.get(ss.XX);
        if (ds && ss.conn === rs && 0 !== rs)
          for (const fs of ds) try {
            fs(ss)
          } catch (xs) {
            (0, Bs.m)(xs, Ls)
          }
      },
      close: function(ss) {
        Es = Math.max(Es, ss, rs), 0 !== rs && (rs = 0, Vs(!1))
      }
    }
  },
  44383: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs,
      g: () => qs
    });
    const fs = new TextDecoder;

    function Bs(ss) {
      const ds = new Gs(ss),
        xs = ds.value();
      if (ds.at !== ss.length) throw new Error(`msgpack: ${ss.length-ds.at} bytes after the value`);
      return xs
    }
    class Gs {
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
        const ds = this.at;
        if (ds + ss > this.bytes.length) throw new Error(`msgpack: ${ss} bytes past the end at ${ds}`);
        return this.at = ds + ss, ds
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
        const ds = this.take(8);
        return ss ? this.view.getBigInt64(ds, !1) : this.view.getBigUint64(ds, !1)
      }
      str(ss) {
        const ds = this.take(ss),
          xs = this.bytes;
        if (ss < 16) {
          let Bs = "";
          for (let Gs = ds; Gs < ds + ss; Gs++) {
            const Ys = xs[Gs];
            if (Ys >= 128) return fs.decode(xs.subarray(ds, ds + ss));
            Bs += String.fromCharCode(Ys)
          }
          return Bs
        }
        return fs.decode(xs.subarray(ds, ds + ss))
      }
      bin(ss) {
        const ds = this.take(ss);
        return this.bytes.subarray(ds, ds + ss)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(ss) {
        this.enter();
        const ds = [];
        for (let xs = 0; xs < ss; xs++) ds.push(this.value());
        return this.depth--, ds
      }
      map(ss) {
        this.enter();
        const ds = {};
        for (let xs = 0; xs < ss; xs++) {
          const ss = this.value(),
            xs = this.value();
          ds["__proto__" === ss ? "__proto_" : String(ss)] = xs
        }
        return this.depth--, ds
      }
      ext(ss) {
        const ds = this.view.getInt8(this.take(1)),
          xs = this.take(ss);
        if (0 !== ds) {
          if (-1 === ds) {
            if (1 === ss) return new Date(NaN);
            if (4 === ss) return new Date(1e3 * this.view.getUint32(xs, !1));
            if (8 === ss) {
              const ss = this.view.getUint32(xs, !1),
                ds = ss >>> 2,
                fs = 4294967296 * (3 & ss) + this.view.getUint32(xs + 4, !1);
              return new Date(1e3 * fs + ds / 1e6)
            }
            if (12 === ss) {
              const ss = this.view.getUint32(xs, !1),
                ds = 4294967296 * this.view.getInt32(xs + 4, !1) + this.view.getUint32(xs + 8, !1);
              return new Date(1e3 * ds + ss / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${ds} of ${ss} bytes`)
        }
      }
    }
    const Ys = new TextEncoder,
      Xs = -(2n ** 63n),
      rs = 2n ** 63n - 1n,
      Es = 2n ** 64n - 1n;

    function qs(ss) {
      const ds = new Ns;
      return ds.value(ss, 0), ds.bytes()
    }
    class Ns {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(ss, ds) {
        if (ds > 512) throw new Error("msgpack: nested too deep");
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
              for (const xs of ss) this.value(xs, ds + 1)
            } else {
              var xs, fs;
              if (Object.getPrototypeOf(ss) !== Object.prototype && null !== Object.getPrototypeOf(ss)) throw new Error(`msgpack: can't encode a ${null!==(xs=null===(fs=ss.constructor)||void 0===fs?void 0:fs.name)&&void 0!==xs?xs:"object"}`);
              {
                const xs = Object.keys(ss);
                this.head(xs.length, 222, 128, 222, 223);
                for (const fs of xs) this.string(fs), this.value(ss[fs], ds + 1)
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
        const ds = ss >= Xs && ss <= rs;
        if (!ds && (ss < 0n || ss > Es)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(ds ? 211 : 207), this.room(8), ds ? this.view.setBigInt64(this.at, ss, !1) : this.view.setBigUint64(this.at, ss, !1), this.at += 8
      }
      string(ss) {
        const ds = Ys.encode(ss);
        this.head(ds.length, 217, 160, 218, 219), this.room(ds.length), this.buf.set(ds, this.at), this.at += ds.length
      }
      head(ss, ds, xs, fs, Bs) {
        xs >= 0 && ss < (160 === xs ? 32 : 16) ? this.u8(xs | ss) : ds !== fs && ss < 256 ? (this.u8(ds), this.u8(ss)) : ss < 65536 ? (this.u8(fs), this.u16(ss)) : (this.u8(Bs), this.u32(ss))
      }
      room(ss) {
        if (this.at + ss <= this.buf.length) return;
        let ds = 2 * this.buf.length;
        for (; ds < this.at + ss;) ds *= 2;
        const xs = new Uint8Array(ds);
        xs.set(this.buf.subarray(0, this.at)), this.buf = xs, this.view = new DataView(xs.buffer)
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
  44386: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys
    });
    var fs = xs(44367);
    const Bs = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class Gs {
      constructor(ss) {
        this.buf = ss, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let ss = this.u8(),
          ds = 127 & ss,
          xs = 128;
        for (; 128 & ss;) {
          if (xs > 2 ** 63) throw new RangeError("avro: varint too long");
          ss = this.u8(), ds += (127 & ss) * xs, xs *= 128
        }
        return ds % 2 === 1 ? -(ds + 1) / 2 : ds / 2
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
          ds = this.take(ss),
          xs = ds + ss;
        if (ss <= 32) {
          let ss = "";
          for (let fs = ds; fs < xs; fs++) {
            const Gs = this.buf[fs];
            if (Gs >= 128) return Bs.decode(this.buf.subarray(ds, xs));
            ss += String.fromCharCode(Gs)
          }
          return ss
        }
        return Bs.decode(this.buf.subarray(ds, xs))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(ss) {
        const ds = this.take(ss);
        return this.buf.slice(ds, ds + ss)
      }
      index(ss) {
        const ds = this.long();
        if (!(ds >= 0 && ds < ss)) throw new RangeError(`avro: index ${ds} of ${ss}`);
        return ds
      }
      VE(ss) {
        const ds = [];
        for (let xs = this.long(); 0 !== xs; xs = this.long()) {
          xs = this.block(xs);
          for (let fs = 0; fs < xs; fs++) ds.push(ss(this))
        }
        return ds
      }
      map(ss) {
        const ds = {};
        for (let xs = this.long(); 0 !== xs; xs = this.long()) {
          xs = this.block(xs);
          for (let fs = 0; fs < xs; fs++) {
            ds[this.str()] = ss(this)
          }
        }
        return ds
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(ss) {
        let ds = ss;
        if (ds < 0 && (ds = -ds, this.long()), ds > this.buf.length - this.at) throw new RangeError(`avro: block of ${ds} items in ${this.buf.length-this.at} bytes`);
        return ds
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
        const ds = this.at;
        if (ss > this.buf.length - ds) throw new RangeError("avro: truncated");
        return this.at = ds + ss, ds
      }
    }

    function Ys(ss, ds) {
      const xs = new Gs(ds),
        Bs = (0, fs.lb)(ss, xs);
      return xs.end(), Bs
    }
  },
  44367: (ss, ds, xs) => {
    xs.d(ds, {
      $: () => Ls,
      C: () => Bs,
      F: () => Xs,
      G: () => ws,
      J: () => bs,
      L: () => Ss,
      P: () => es,
      T: () => qs,
      W: () => Ns,
      X: () => Ws,
      b: () => gs,
      cb: () => ps,
      e: () => Fs,
      f: () => is,
      fb: () => Vs,
      g: () => Os,
      hb: () => rs,
      j: () => Rs,
      lb: () => Hs,
      m: () => fs,
      n: () => Gs,
      q: () => us,
      s: () => Ks,
      u: () => Es,
      x: () => Ys,
      z: () => cs
    });
    const fs = 2,
      Bs = 12,
      Gs = 27,
      Ys = 40,
      Xs = 52,
      rs = 59,
      Es = 63,
      qs = 83,
      Ns = 84,
      Ks = 89,
      ws = 91,
      Ls = 93,
      Vs = 94,
      Fs = 95,
      is = 97,
      Os = 101,
      ps = 102,
      us = 73,
      gs = 16,
      es = 86,
      Rs = 60,
      Ss = 17,
      bs = 56,
      Ws = 100,
      cs = 81;

    function Hs(ss, ds) {
      switch (ss) {
        case fs:
          return function(ss) {
            return {
              dB: ts(ss),
              xB: ss.float(),
              fB: ss.long()
            }
          }(ds);
        case Bs:
          return function(ss) {
            return {
              Ld: Zs(ss),
              Vd: Zs(ss)
            }
          }(ds);
        case Gs:
          return function(ss) {
            return {
              Yf: ss.bool(),
              Xf: Zs(ss)
            }
          }(ds);
        case Ys:
          return ds.str();
        case Xs:
          return function(ss) {
            return {
              id: ss.long(),
              Hf: Yj(ss)
            }
          }(ds);
        case rs:
          return function(ss) {
            return {
              kd: Zs(ss),
              Pd: rj(ss)
            }
          }(ds);
        case Es:
          return ds.str();
        case qs:
        case Ns:
          return ds.long();
        case Ks:
          return function(ss) {
            return {
              Md: ss.long(),
              hd: ss.bool(),
              Dd: ss.float()
            }
          }(ds);
        case ws:
          return ds.long();
        case Ls:
          return function(ss) {
            return {
              ss: ss.bool(),
              ds: Nj(ss)
            }
          }(ds);
        case Vs:
          return function(ss) {
            return {
              id: ss.str(),
              position: qj(ss),
              XB: Kj(ss),
              style: os(ss),
              EB: ss.bool()
            }
          }(ds);
        case Fs:
          return function(ss) {
            return {
              id: Zs(ss)
            }
          }(ds);
        case is:
          return function(ss) {
            return {
              cj: ss.long(),
              Hj: ss.str(),
              vj: Bj(ss),
              Uj: Bj(ss),
              Tj: Zs(ss),
              yj: Zs(ss),
              Zj: Zs(ss),
              Cj: Zs(ss),
              Aj: Zs(ss),
              zj: Bj(ss),
              aj: Bj(ss),
              lj: Zs(ss),
              oj: Zs(ss),
              mj: Zs(ss)
            }
          }(ds);
        case Os:
          return ds.str();
        case ps:
          return ds.long();
        case us:
          return function(ss) {
            return {
              Lf: ss.long(),
              Vf: ss.str(),
              Ff: ss.float()
            }
          }(ds);
        case gs:
          return function(ss) {
            return {
              Of: ss.bool(),
              pf: Zs(ss),
              uf: ss.str(),
              gf: Lj(ss),
              ef: Lj(ss),
              Rf: ss.bool(),
              Sf: ss.long(),
              bf: Vj(ss)
            }
          }(ds);
        case es:
          return function(ss) {
            return {
              Zs: Zs(ss)
            }
          }(ds);
        case Rs:
          return function(ss) {
            return {
              Kj: ss.str(),
              wj: ss.str(),
              Lj: Fj(ss),
              Vj: ss.str(),
              Fj: sj(ss),
              ij: ss.float()
            }
          }(ds);
        case Ss:
          return function(ss) {
            return {
              Kj: ss.str(),
              wj: ss.str(),
              Lj: Fj(ss)
            }
          }(ds);
        case bs:
          return function(ss) {
            return ss.VE(ij)
          }(ds);
        case Ws:
          return function(ss) {
            return {
              XJ: pj(ss),
              KJ: Qs(ss)
            }
          }(ds);
        case cs:
          return function(ss) {
            return {
              qx: ss.bool(),
              Nx: Zs(ss),
              Kx: gj(ss),
              Lx: zj(ss)
            }
          }(ds);
        default:
          throw new Error(`no reader for to-client message ${ss}`)
      }
    }

    function vs(ss) {
      return {
        entityName: ss.str()
      }
    }

    function Us(ss) {
      const ds = ss.index(4);
      return 0 === ds ? ss.str() : 1 === ds ? ss.long() : 2 === ds ? ss.bool() : vs(ss)
    }

    function Ts(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return ss.map(Us)
      }(ss)
    }

    function ys(ss) {
      return {
        translationKey: ss.str(),
        params: Ts(ss)
      }
    }

    function Zs(ss) {
      return 0 === ss.index(2) ? null : ss.str()
    }

    function Cs(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          color: Zs(ss),
          colour: Zs(ss),
          fontSize: Zs(ss)
        }
      }(ss)
    }

    function As(ss) {
      return {
        icon: ss.str(),
        style: Cs(ss)
      }
    }

    function zs(ss) {
      const ds = ss.index(3);
      return 0 === ds ? {
        string: ss.str()
      } : 1 === ds ? {
        styledEntityName: vs(ss)
      } : {
        styledTranslatedText: ys(ss)
      }
    }

    function as(ss) {
      const ds = ss.index(3);
      return 0 === ds ? null : 1 === ds ? ss.str() : ss.long()
    }

    function ls(ss) {
      return 0 === ss.index(2) ? null : ss.float()
    }

    function os(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          color: Zs(ss),
          colour: Zs(ss),
          fontWeight: as(ss),
          fontStyle: Zs(ss),
          fontSize: Zs(ss),
          opacity: ls(ss)
        }
      }(ss)
    }

    function ms(ss) {
      return {
        str: zs(ss),
        style: os(ss),
        clickableUrl: Zs(ss)
      }
    }

    function Is(ss) {
      return ss.str()
    }

    function Qs(ss) {
      return ss.VE(Is)
    }

    function ks(ss) {
      return 0 === ss.index(2) ? null : Qs(ss)
    }

    function Ps(ss) {
      return {
        type: ss.str(),
        progress: ss.float(),
        width: Zs(ss),
        height: Zs(ss),
        colours: ks(ss),
        backgroundColour: Zs(ss)
      }
    }

    function ns(ss) {
      return {
        type: ss.str(),
        action: ss.str(),
        style: os(ss)
      }
    }

    function Ms(ss) {
      const ds = ss.index(7);
      return 0 === ds ? {
        string: ss.str()
      } : 1 === ds ? {
        entityName: vs(ss)
      } : 2 === ds ? {
        translatedText: ys(ss)
      } : 3 === ds ? {
        styledIcon: As(ss)
      } : 4 === ds ? {
        zf: ms(ss)
      } : 5 === ds ? {
        styledProgressBar: Ps(ss)
      } : {
        styledKeyBinding: ns(ss)
      }
    }

    function ts(ss) {
      return ss.VE(Ms)
    }
    const hs = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function Ds(ss) {
      return hs[ss.index(5)]
    }

    function sj(ss) {
      return 0 === ss.index(2) ? null : ss.double()
    }

    function jj(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          yf: sj(ss),
          Zf: ss.double(),
          Cf: ss.double(),
          Af: ss.bool(),
          description: ts(ss),
          lf: ss.str(),
          scale: sj(ss),
          rotation: sj(ss)
        }
      }(ss)
    }

    function dj(ss) {
      return 0 === ss.index(2) ? null : ss.bool()
    }

    function xj(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          Qf: ss.double(),
          icon: ss.str(),
          label: ts(ss),
          kf: ss.bool(),
          scale: sj(ss),
          rotation: sj(ss),
          Pf: dj(ss)
        }
      }(ss)
    }

    function fj(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          yf: sj(ss),
          Mf: ss.double(),
          tf: ss.double(),
          hf: ss.double(),
          gravity: ss.double(),
          Df: ss.double(),
          sJ: ss.double(),
          jJ: ss.double(),
          Af: ss.bool(),
          description: ts(ss),
          icon: Zs(ss)
        }
      }(ss)
    }

    function Jj(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          speed: ss.double(),
          xJ: ss.double(),
          label: ts(ss),
          icon: Zs(ss),
          scale: sj(ss),
          rotation: sj(ss)
        }
      }(ss)
    }

    function Bj(ss) {
      return 0 === ss.index(2) ? null : ss.long()
    }

    function Gj(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          JJ: ss.long(),
          BJ: ss.double(),
          GJ: ss.double(),
          YJ: Bj(ss),
          label: ts(ss),
          icon: Zs(ss)
        }
      }(ss)
    }

    function Yj(ss) {
      return {
        type: Ds(ss),
        progressBar: jj(ss),
        timedClick: xj(ss),
        gravityBar: fj(ss),
        precisionBar: Jj(ss),
        rhythmClick: Gj(ss)
      }
    }
    const Xj = ["playerGone", "rateLimited"];

    function rj(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return Xj[ss.index(2)]
      }(ss)
    }

    function Ej(ss) {
      return ss.float()
    }

    function qj(ss) {
      return ss.VE(Ej)
    }

    function Nj(ss) {
      return 0 === ss.index(2) ? null : qj(ss)
    }

    function Kj(ss) {
      return 0 === ss.index(2) ? null : ts(ss)
    }

    function wj(ss) {
      return ss.long()
    }

    function Lj(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return ss.VE(wj)
      }(ss)
    }

    function Vj(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          Od: ss.str(),
          Sd: ss.long()
        }
      }(ss)
    }

    function Fj(ss) {
      const ds = ss.index(3);
      return 0 === ds ? null : 1 === ds ? ss.str() : ys(ss)
    }

    function ij(ss) {
      return {
        Oj: ss.str(),
        pj: ss.str(),
        uj: ss.str()
      }
    }

    function Oj(ss) {
      return {
        rJ: ss.str(),
        EJ: Zs(ss),
        qJ: Zs(ss),
        NJ: Qs(ss)
      }
    }

    function pj(ss) {
      return ss.VE(Oj)
    }

    function uj(ss) {
      return {
        wx: ss.str(),
        x: ss.long(),
        y: ss.long(),
        z: ss.long()
      }
    }

    function gj(ss) {
      return ss.VE(uj)
    }

    function ej(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          lx: ss.float(),
          ox: ss.long(),
          mx: ss.long()
        }
      }(ss)
    }

    function Rj(ss) {
      return {
        blockName: ss.str(),
        vx: ss.bool(),
        Ux: ss.bool(),
        Tx: ss.bool(),
        yx: ss.float(),
        Zx: ss.float(),
        Cx: ss.long(),
        Ax: ej(ss)
      }
    }

    function Sj(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return ss.VE(Rj)
      }(ss)
    }

    function bj(ss) {
      return {
        bx: ss.str(),
        Wx: Sj(ss)
      }
    }

    function Wj(ss) {
      return {
        blockName: ss.str(),
        frequency: ss.float()
      }
    }

    function cj(ss) {
      return ss.VE(Wj)
    }

    function Hj(ss) {
      return {
        kx: ss.str(),
        Px: ss.str(),
        frequency: ss.float(),
        nx: cj(ss)
      }
    }

    function vj(ss) {
      return ss.VE(Hj)
    }

    function Uj(ss) {
      return {
        blockName: ss.str(),
        radius: ss.long(),
        sf: ss.long(),
        ix: ss.long(),
        Ox: ss.long(),
        jf: ss.float()
      }
    }

    function Tj(ss) {
      return ss.VE(Uj)
    }

    function yj(ss) {
      return {
        ix: ss.long(),
        Ox: ss.long(),
        ux: ss.long(),
        gx: ss.bool(),
        Rx: bj(ss),
        Ix: vj(ss),
        hx: Tj(ss)
      }
    }

    function Zj(ss) {
      return ss.VE(yj)
    }

    function Cj(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          name: ss.str(),
          Bf: Zs(ss)
        }
      }(ss)
    }

    function Aj(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          terrain: Cj(ss),
          Gf: Tj(ss)
        }
      }(ss)
    }

    function zj(ss) {
      return 0 === ss.index(2) ? null : function(ss) {
        return {
          layers: Zj(ss),
          df: Aj(ss)
        }
      }(ss)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);