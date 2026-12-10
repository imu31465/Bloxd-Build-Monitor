export const id = 309;
export const ids = [309];
export const modules = {
  41956: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Rr,
      d: () => dr,
      h: () => Zr
    });
    var mr = or(41960),
      xr = or(6995),
      Vr = or(41963);

    function Zr(rr) {
      return rr.payloadKind === xr.Ac.Msgpack ? (0, mr.d)(rr.payload) : void 0
    }

    function dr(rr, Wr) {
      if (Wr.payloadKind === xr.Ac.Bytes || Wr.payloadKind === xr.Ac.MsgpackBin) return (0, Vr.c)(rr, Wr.payload)
    }

    function Rr(rr) {
      return null !== rr && "object" === typeof rr
    }
  },
  41967: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => nr,
      f: () => Sr,
      i: () => Er,
      m: () => Xr,
      n: () => Ur
    });
    var mr = or(6995),
      xr = or(39841);
    const Vr = new Map,
      Zr = new Set,
      dr = new Set;
    let Rr = 0,
      gr = 0;

    function Xr(rr, Wr) {
      let or = Vr.get(rr);
      return or || (or = new Set, Vr.set(rr, or)), or.add(Wr), () => {
        or.delete(Wr)
      }
    }

    function nr() {
      return 0 !== Rr
    }

    function Sr(rr) {
      return Zr.add(rr), () => {
        Zr.delete(rr)
      }
    }

    function Er(rr) {
      return dr.add(rr), () => {
        dr.delete(rr)
      }
    }
    const Br = "A raw message listener threw";

    function Nr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zr;
      for (const mr of Wr) try {
        mr()
      } catch (or) {
        rr ? (0, xr.n)(or, Br) : console.error(Br, or)
      }
    }
    const Ur = {
      fire: function(rr) {
        if ("connection" === rr.type) {
          const Wr = rr.phase === mr.H.Activated && rr.conn !== Rr && rr.conn > gr,
            or = (rr.phase === mr.H.Left || rr.phase === mr.H.Closed) && rr.conn === Rr;
          return void(Wr || or ? (Rr = Wr ? rr.conn : 0, Nr(!0)) : rr.phase === mr.H.Resumed && 0 !== Rr && rr.conn > gr && (Rr = rr.conn, Nr(!0, dr)))
        }
        const Wr = Vr.get(rr.LZ);
        if (Wr && rr.conn === Rr && 0 !== Rr)
          for (const mr of Wr) try {
            mr(rr)
          } catch (or) {
            (0, xr.n)(or, Br)
          }
      },
      close: function(rr) {
        gr = Math.max(gr, rr, Rr), 0 !== Rr && (Rr = 0, Nr(!1))
      }
    }
  },
  41960: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => xr,
      e: () => Xr
    });
    const mr = new TextDecoder;

    function xr(rr) {
      const Wr = new Vr(rr),
        or = Wr.value();
      if (Wr.at !== rr.length) throw new Error(`msgpack: ${rr.length-Wr.at} bytes after the value`);
      return or
    }
    class Vr {
      constructor(rr) {
        this.bytes = rr, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(rr.buffer, rr.byteOffset, rr.byteLength)
      }
      value() {
        const rr = this.u8();
        if (rr <= 127) return rr;
        if (rr >= 224) return rr - 256;
        if (rr >= 128 && rr <= 143) return this.map(15 & rr);
        if (rr >= 144 && rr <= 159) return this.array(15 & rr);
        if (rr >= 160 && rr <= 191) return this.str(31 & rr);
        switch (rr) {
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
            throw new Error(`msgpack: unknown byte 0x${rr.toString(16)} at ${this.at-1}`)
        }
      }
      take(rr) {
        const Wr = this.at;
        if (Wr + rr > this.bytes.length) throw new Error(`msgpack: ${rr} bytes past the end at ${Wr}`);
        return this.at = Wr + rr, Wr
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
      int64(rr) {
        const Wr = this.take(8);
        return rr ? this.view.getBigInt64(Wr, !1) : this.view.getBigUint64(Wr, !1)
      }
      str(rr) {
        const Wr = this.take(rr),
          or = this.bytes;
        if (rr < 16) {
          let xr = "";
          for (let Vr = Wr; Vr < Wr + rr; Vr++) {
            const Zr = or[Vr];
            if (Zr >= 128) return mr.decode(or.subarray(Wr, Wr + rr));
            xr += String.fromCharCode(Zr)
          }
          return xr
        }
        return mr.decode(or.subarray(Wr, Wr + rr))
      }
      bin(rr) {
        const Wr = this.take(rr);
        return this.bytes.subarray(Wr, Wr + rr)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(rr) {
        this.enter();
        const Wr = [];
        for (let or = 0; or < rr; or++) Wr.push(this.value());
        return this.depth--, Wr
      }
      map(rr) {
        this.enter();
        const Wr = {};
        for (let or = 0; or < rr; or++) {
          const rr = this.value(),
            or = this.value();
          Wr["__proto__" === rr ? "__proto_" : String(rr)] = or
        }
        return this.depth--, Wr
      }
      ext(rr) {
        const Wr = this.view.getInt8(this.take(1)),
          or = this.take(rr);
        if (0 !== Wr) {
          if (-1 === Wr) {
            if (1 === rr) return new Date(NaN);
            if (4 === rr) return new Date(1e3 * this.view.getUint32(or, !1));
            if (8 === rr) {
              const rr = this.view.getUint32(or, !1),
                Wr = rr >>> 2,
                mr = 4294967296 * (3 & rr) + this.view.getUint32(or + 4, !1);
              return new Date(1e3 * mr + Wr / 1e6)
            }
            if (12 === rr) {
              const rr = this.view.getUint32(or, !1),
                Wr = 4294967296 * this.view.getInt32(or + 4, !1) + this.view.getUint32(or + 8, !1);
              return new Date(1e3 * Wr + rr / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${Wr} of ${rr} bytes`)
        }
      }
    }
    const Zr = new TextEncoder,
      dr = -(2n ** 63n),
      Rr = 2n ** 63n - 1n,
      gr = 2n ** 64n - 1n;

    function Xr(rr) {
      const Wr = new nr;
      return Wr.value(rr, 0), Wr.bytes()
    }
    class nr {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(rr, Wr) {
        if (Wr > 512) throw new Error("msgpack: nested too deep");
        switch (typeof rr) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(rr ? 195 : 194);
          case "number":
            return void this.number(rr);
          case "bigint":
            return void this.bigint(rr);
          case "string":
            return void this.string(rr);
          case "object":
            if (null === rr) this.u8(192);
            else if (rr instanceof Uint8Array) this.head(rr.length, 196, -1, 197, 198), this.room(rr.length), this.buf.set(rr, this.at), this.at += rr.length;
            else if (Array.isArray(rr)) {
              this.head(rr.length, 220, 144, 220, 221);
              for (const or of rr) this.value(or, Wr + 1)
            } else {
              var or, mr;
              if (Object.getPrototypeOf(rr) !== Object.prototype && null !== Object.getPrototypeOf(rr)) throw new Error(`msgpack: can't encode a ${null!==(or=null===(mr=rr.constructor)||void 0===mr?void 0:mr.name)&&void 0!==or?or:"object"}`);
              {
                const or = Object.keys(rr);
                this.head(or.length, 222, 128, 222, 223);
                for (const mr of or) this.string(mr), this.value(rr[mr], Wr + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof rr)
        }
      }
      number(rr) {
        Number.isInteger(rr) && rr >= -2147483648 && rr <= 4294967295 ? rr >= 0 ? rr < 128 ? this.u8(rr) : rr < 256 ? (this.u8(204), this.u8(rr)) : rr < 65536 ? (this.u8(205), this.u16(rr)) : (this.u8(206), this.u32(rr)) : rr >= -32 ? this.u8(rr + 256) : rr >= -128 ? (this.u8(208), this.u8(rr + 256)) : rr >= -32768 ? (this.u8(209), this.u16(rr + 65536)) : (this.u8(210), this.u32(rr >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, rr, !1), this.at += 8)
      }
      bigint(rr) {
        const Wr = rr >= dr && rr <= Rr;
        if (!Wr && (rr < 0n || rr > gr)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(Wr ? 211 : 207), this.room(8), Wr ? this.view.setBigInt64(this.at, rr, !1) : this.view.setBigUint64(this.at, rr, !1), this.at += 8
      }
      string(rr) {
        const Wr = Zr.encode(rr);
        this.head(Wr.length, 217, 160, 218, 219), this.room(Wr.length), this.buf.set(Wr, this.at), this.at += Wr.length
      }
      head(rr, Wr, or, mr, xr) {
        or >= 0 && rr < (160 === or ? 32 : 16) ? this.u8(or | rr) : Wr !== mr && rr < 256 ? (this.u8(Wr), this.u8(rr)) : rr < 65536 ? (this.u8(mr), this.u16(rr)) : (this.u8(xr), this.u32(rr))
      }
      room(rr) {
        if (this.at + rr <= this.buf.length) return;
        let Wr = 2 * this.buf.length;
        for (; Wr < this.at + rr;) Wr *= 2;
        const or = new Uint8Array(Wr);
        or.set(this.buf.subarray(0, this.at)), this.buf = or, this.view = new DataView(or.buffer)
      }
      u8(rr) {
        this.room(1), this.buf[this.at++] = rr
      }
      u16(rr) {
        this.room(2), this.view.setUint16(this.at, rr, !1), this.at += 2
      }
      u32(rr) {
        this.room(4), this.view.setUint32(this.at, rr, !1), this.at += 4
      }
    }
  },
  41963: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Zr
    });
    var mr = or(41947);
    const xr = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class Vr {
      constructor(rr) {
        this.buf = rr, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let rr = this.u8(),
          Wr = 127 & rr,
          or = 128;
        for (; 128 & rr;) {
          if (or > 2 ** 63) throw new RangeError("avro: varint too long");
          rr = this.u8(), Wr += (127 & rr) * or, or *= 128
        }
        return Wr % 2 === 1 ? -(Wr + 1) / 2 : Wr / 2
      }
      float() {
        const rr = this.take(4);
        return this.floats().getFloat32(rr, !0)
      }
      double() {
        const rr = this.take(8);
        return this.floats().getFloat64(rr, !0)
      }
      str() {
        const rr = this.size(),
          Wr = this.take(rr),
          or = Wr + rr;
        if (rr <= 32) {
          let rr = "";
          for (let mr = Wr; mr < or; mr++) {
            const Vr = this.buf[mr];
            if (Vr >= 128) return xr.decode(this.buf.subarray(Wr, or));
            rr += String.fromCharCode(Vr)
          }
          return rr
        }
        return xr.decode(this.buf.subarray(Wr, or))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(rr) {
        const Wr = this.take(rr);
        return this.buf.slice(Wr, Wr + rr)
      }
      index(rr) {
        const Wr = this.long();
        if (!(Wr >= 0 && Wr < rr)) throw new RangeError(`avro: index ${Wr} of ${rr}`);
        return Wr
      }
      Qn(rr) {
        const Wr = [];
        for (let or = this.long(); 0 !== or; or = this.long()) {
          or = this.block(or);
          for (let mr = 0; mr < or; mr++) Wr.push(rr(this))
        }
        return Wr
      }
      map(rr) {
        const Wr = {};
        for (let or = this.long(); 0 !== or; or = this.long()) {
          or = this.block(or);
          for (let mr = 0; mr < or; mr++) {
            Wr[this.str()] = rr(this)
          }
        }
        return Wr
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(rr) {
        let Wr = rr;
        if (Wr < 0 && (Wr = -Wr, this.long()), Wr > this.buf.length - this.at) throw new RangeError(`avro: block of ${Wr} items in ${this.buf.length-this.at} bytes`);
        return Wr
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const rr = this.long();
        if (rr < 0) throw new RangeError(`avro: length ${rr}`);
        return rr
      }
      u8() {
        const rr = this.buf[this.at];
        if (void 0 === rr) throw new RangeError("avro: truncated");
        return this.at++, rr
      }
      take(rr) {
        const Wr = this.at;
        if (rr > this.buf.length - Wr) throw new RangeError("avro: truncated");
        return this.at = Wr + rr, Wr
      }
    }

    function Zr(rr, Wr) {
      const or = new Vr(Wr),
        xr = (0, mr.ub)(rr, or);
      return or.end(), xr
    }
  },
  41947: (rr, Wr, or) => {
    or.d(Wr, {
      $: () => Xr,
      B: () => gr,
      E: () => Zr,
      I: () => Ar,
      K: () => xr,
      O: () => dr,
      Q: () => Er,
      S: () => ar,
      V: () => Fr,
      X: () => lr,
      d: () => Lr,
      db: () => nr,
      e: () => Ur,
      gb: () => Cr,
      i: () => zr,
      ib: () => Br,
      jb: () => pr,
      l: () => Dr,
      n: () => Qr,
      nb: () => Nr,
      o: () => mr,
      q: () => Vr,
      rb: () => Rr,
      u: () => Kr,
      ub: () => fr,
      y: () => Sr
    });
    const mr = 2,
      xr = 12,
      Vr = 27,
      Zr = 40,
      dr = 52,
      Rr = 59,
      gr = 63,
      Xr = 83,
      nr = 84,
      Sr = 89,
      Er = 91,
      Br = 93,
      Nr = 94,
      Ur = 95,
      zr = 97,
      Dr = 101,
      pr = 102,
      Kr = 73,
      Lr = 16,
      lr = 86,
      Qr = 60,
      Fr = 17,
      ar = 56,
      Cr = 100,
      Ar = 81;

    function fr(rr, Wr) {
      switch (rr) {
        case mr:
          return function(rr) {
            return {
              IW: sr(rr),
              JW: rr.float(),
              qW: rr.long()
            }
          }(Wr);
        case xr:
          return function(rr) {
            return {
              zx: cr(rr),
              Dx: cr(rr)
            }
          }(Wr);
        case Vr:
          return function(rr) {
            return {
              Ir: rr.bool(),
              vr: cr(rr)
            }
          }(Wr);
        case Zr:
          return Wr.str();
        case dr:
          return function(rr) {
            return {
              id: rr.long(),
              Qx: ZW(rr)
            }
          }(Wr);
        case Rr:
          return function(rr) {
            return {
              Bo: cr(rr),
              Uo: RW(rr)
            }
          }(Wr);
        case gr:
          return Wr.str();
        case Xr:
        case nr:
          return Wr.long();
        case Sr:
          return function(rr) {
            return {
              aV: rr.long(),
              CV: rr.bool(),
              AV: rr.float()
            }
          }(Wr);
        case Er:
          return Wr.long();
        case Br:
          return function(rr) {
            return {
              VW: rr.bool(),
              ZW: nW(rr)
            }
          }(Wr);
        case Nr:
          return function(rr) {
            return {
              id: rr.str(),
              position: XW(rr),
              qo: SW(rr),
              style: vr(rr),
              uo: rr.bool()
            }
          }(Wr);
        case Ur:
          return function(rr) {
            return {
              id: cr(rr)
            }
          }(Wr);
        case zr:
          return function(rr) {
            return {
              po: rr.long(),
              Ko: rr.str(),
              Qo: xW(rr),
              Fo: xW(rr),
              ao: cr(rr),
              Co: cr(rr),
              Ao: cr(rr),
              fo: cr(rr),
              wo: cr(rr),
              Oo: xW(rr),
              ko: xW(rr),
              ho: cr(rr),
              co: cr(rr),
              bo: cr(rr)
            }
          }(Wr);
        case Dr:
          return Wr.str();
        case pr:
          return Wr.long();
        case Kr:
          return function(rr) {
            return {
              Pm: rr.long(),
              jm: rr.str(),
              Wx: rr.float()
            }
          }(Wr);
        case Lr:
          return function(rr) {
            return {
              AW: rr.bool(),
              fW: cr(rr),
              wW: rr.str(),
              OW: BW(rr),
              kW: BW(rr),
              hW: rr.bool(),
              cW: rr.long(),
              bW: NW(rr)
            }
          }(Wr);
        case lr:
          return function(rr) {
            return {
              fV: cr(rr)
            }
          }(Wr);
        case Qr:
          return function(rr) {
            return {
              Ro: rr.str(),
              Xo: rr.str(),
              Eo: UW(rr),
              SV: rr.str(),
              EV: Pr(rr),
              BV: rr.float()
            }
          }(Wr);
        case Fr:
          return function(rr) {
            return {
              Ro: rr.str(),
              Xo: rr.str(),
              Eo: UW(rr)
            }
          }(Wr);
        case ar:
          return function(rr) {
            return rr.Qn(zW)
          }(Wr);
        case Cr:
          return function(rr) {
            return {
              sV: pW(rr),
              rZ: qr(rr)
            }
          }(Wr);
        case Ar:
          return function(rr) {
            return {
              Yo: rr.bool(),
              yo: cr(rr),
              Po: LW(rr),
              rm: tW(rr)
            }
          }(Wr);
        default:
          throw new Error(`no reader for to-client message ${rr}`)
      }
    }

    function wr(rr) {
      return {
        entityName: rr.str()
      }
    }

    function Or(rr) {
      const Wr = rr.index(4);
      return 0 === Wr ? rr.str() : 1 === Wr ? rr.long() : 2 === Wr ? rr.bool() : wr(rr)
    }

    function kr(rr) {
      return 0 === rr.index(2) ? null : function(rr) {
        return rr.map(Or)
      }(rr)
    }

    function hr(rr) {
      return {
        translationKey: rr.str(),
        params: kr(rr)
      }
    }

    function cr(rr) {
      return 0 === rr.index(2) ? null : rr.str()
    }

    function br(rr) {
      return 0 === rr.index(2) ? null : function(rr) {
        return {
          color: cr(rr),
          colour: cr(rr),
          fontSize: cr(rr)
        }
      }(rr)
    }

    function Gr(rr) {
      return {
        icon: rr.str(),
        style: br(rr)
      }
    }

    function tr(rr) {
      const Wr = rr.index(3);
      return 0 === Wr ? {
        string: rr.str()
      } : 1 === Wr ? {
        styledEntityName: wr(rr)
      } : {
        styledTranslatedText: hr(rr)
      }
    }

    function er(rr) {
      const Wr = rr.index(3);
      return 0 === Wr ? null : 1 === Wr ? rr.str() : rr.long()
    }

    function Ir(rr) {
      return 0 === rr.index(2) ? null : rr.float()
    }

    function vr(rr) {
      return 0 === rr.index(2) ? null : function(rr) {
        return {
          color: cr(rr),
          colour: cr(rr),
          fontWeight: er(rr),
          fontStyle: cr(rr),
          fontSize: cr(rr),
          opacity: Ir(rr)
        }
      }(rr)
    }

    function Mr(rr) {
      return {
        str: tr(rr),
        style: vr(rr),
        clickableUrl: cr(rr)
      }
    }

    function Jr(rr) {
      return rr.str()
    }

    function qr(rr) {
      return rr.Qn(Jr)
    }

    function Hr(rr) {
      return 0 === rr.index(2) ? null : qr(rr)
    }

    function ur(rr) {
      return {
        type: rr.str(),
        progress: rr.float(),
        width: cr(rr),
        height: cr(rr),
        colours: Hr(rr),
        backgroundColour: cr(rr)
      }
    }

    function Tr(rr) {
      return {
        type: rr.str(),
        action: rr.str(),
        style: vr(rr)
      }
    }

    function Yr(rr) {
      const Wr = rr.index(7);
      return 0 === Wr ? {
        string: rr.str()
      } : 1 === Wr ? {
        entityName: wr(rr)
      } : 2 === Wr ? {
        translatedText: hr(rr)
      } : 3 === Wr ? {
        styledIcon: Gr(rr)
      } : 4 === Wr ? {
        vW: Mr(rr)
      } : 5 === Wr ? {
        styledProgressBar: ur(rr)
      } : {
        styledKeyBinding: Tr(rr)
      }
    }

    function sr(rr) {
      return rr.Qn(Yr)
    }
    const yr = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function ir(rr) {
      return yr[rr.index(5)]
    }

    function Pr(rr) {
      return 0 === rr.index(2) ? null : rr.double()
    }

    function jr(rr) {
      return 0 === rr.index(2) ? null : function(rr) {
        return {
          wx: Pr(rr),
          Ox: rr.double(),
          kx: rr.double(),
          hx: rr.bool(),
          description: sr(rr),
          bx: rr.str(),
          scale: Pr(rr),
          rotation: Pr(rr)
        }
      }(rr)
    }

    function rW(rr) {
      return 0 === rr.index(2) ? null : rr.bool()
    }

    function WW(rr) {
      return 0 === rr.index(2) ? null : function(rr) {
        return {
          Ix: rr.double(),
          icon: rr.str(),
          label: sr(rr),
          vx: rr.bool(),
          scale: Pr(rr),
          rotation: Pr(rr),
          Mx: rW(rr)
        }
      }(rr)
    }

    function oW(rr) {
      return 0 === rr.index(2) ? null : function(rr) {
        return {
          wx: Pr(rr),
          qx: rr.double(),
          Hx: rr.double(),
          ux: rr.double(),
          gravity: rr.double(),
          Tx: rr.double(),
          Yx: rr.double(),
          yx: rr.double(),
          hx: rr.bool(),
          description: sr(rr),
          icon: cr(rr)
        }
      }(rr)
    }

    function mW(rr) {
      return 0 === rr.index(2) ? null : function(rr) {
        return {
          speed: rr.double(),
          Px: rr.double(),
          label: sr(rr),
          icon: cr(rr),
          scale: Pr(rr),
          rotation: Pr(rr)
        }
      }(rr)
    }

    function xW(rr) {
      return 0 === rr.index(2) ? null : rr.long()
    }

    function VW(rr) {
      return 0 === rr.index(2) ? null : function(rr) {
        return {
          rV: rr.long(),
          WV: rr.double(),
          oV: rr.double(),
          mV: xW(rr),
          label: sr(rr),
          icon: cr(rr)
        }
      }(rr)
    }

    function ZW(rr) {
      return {
        type: ir(rr),
        progressBar: jr(rr),
        timedClick: WW(rr),
        gravityBar: oW(rr),
        precisionBar: mW(rr),
        rhythmClick: VW(rr)
      }
    }
    const dW = ["playerGone", "rateLimited"];

    function RW(rr) {
      return 0 === rr.index(2) ? null : function(rr) {
        return dW[rr.index(2)]
      }(rr)
    }

    function gW(rr) {
      return rr.float()
    }

    function XW(rr) {
      return rr.Qn(gW)
    }

    function nW(rr) {
      return 0 === rr.index(2) ? null : XW(rr)
    }

    function SW(rr) {
      return 0 === rr.index(2) ? null : sr(rr)
    }

    function EW(rr) {
      return rr.long()
    }

    function BW(rr) {
      return 0 === rr.index(2) ? null : function(rr) {
        return rr.Qn(EW)
      }(rr)
    }

    function NW(rr) {
      return 0 === rr.index(2) ? null : function(rr) {
        return {
          tW: rr.str(),
          eW: rr.long()
        }
      }(rr)
    }

    function UW(rr) {
      const Wr = rr.index(3);
      return 0 === Wr ? null : 1 === Wr ? rr.str() : hr(rr)
    }

    function zW(rr) {
      return {
        wV: rr.str(),
        OV: rr.str(),
        kV: rr.str()
      }
    }

    function DW(rr) {
      return {
        yV: rr.str(),
        iV: cr(rr),
        PV: cr(rr),
        jV: qr(rr)
      }
    }

    function pW(rr) {
      return rr.Qn(DW)
    }

    function KW(rr) {
      return {
        jo: rr.str(),
        x: rr.long(),
        y: rr.long(),
        z: rr.long()
      }
    }

    function LW(rr) {
      return rr.Qn(KW)
    }

    function lW(rr) {
      return 0 === rr.index(2) ? null : function(rr) {
        return {
          Lm: rr.float(),
          lm: rr.long(),
          Qm: rr.long()
        }
      }(rr)
    }

    function QW(rr) {
      return {
        blockName: rr.str(),
        Em: rr.bool(),
        Bm: rr.bool(),
        Nm: rr.bool(),
        Um: rr.float(),
        zm: rr.float(),
        Dm: rr.long(),
        pm: lW(rr)
      }
    }

    function FW(rr) {
      return 0 === rr.index(2) ? null : function(rr) {
        return rr.Qn(QW)
      }(rr)
    }

    function aW(rr) {
      return {
        Xm: rr.str(),
        nm: FW(rr)
      }
    }

    function CW(rr) {
      return {
        blockName: rr.str(),
        frequency: rr.float()
      }
    }

    function AW(rr) {
      return rr.Qn(CW)
    }

    function fW(rr) {
      return {
        Cm: rr.str(),
        Am: rr.str(),
        frequency: rr.float(),
        fm: AW(rr)
      }
    }

    function wW(rr) {
      return rr.Qn(fW)
    }

    function OW(rr) {
      return {
        blockName: rr.str(),
        radius: rr.long(),
        hm: rr.long(),
        xm: rr.long(),
        Vm: rr.long(),
        bm: rr.float()
      }
    }

    function kW(rr) {
      return rr.Qn(OW)
    }

    function hW(rr) {
      return {
        xm: rr.long(),
        Vm: rr.long(),
        Zm: rr.long(),
        dm: rr.bool(),
        Rm: aW(rr),
        Fm: wW(rr),
        Om: kW(rr)
      }
    }

    function cW(rr) {
      return rr.Qn(hW)
    }

    function bW(rr) {
      return 0 === rr.index(2) ? null : function(rr) {
        return {
          name: rr.str(),
          Mm: cr(rr)
        }
      }(rr)
    }

    function GW(rr) {
      return 0 === rr.index(2) ? null : function(rr) {
        return {
          terrain: bW(rr),
          Jm: kW(rr)
        }
      }(rr)
    }

    function tW(rr) {
      return 0 === rr.index(2) ? null : function(rr) {
        return {
          layers: cW(rr),
          Gm: GW(rr)
        }
      }(rr)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);