export const id = 341;
export const ids = [341];
export const modules = {
  44801: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => fb,
      g: () => rb,
      j: () => Sb
    });
    var Yb = Qb(44803),
      Vb = Qb(6814),
      Hb = Qb(44805);

    function Sb(bb) {
      return bb.payloadKind === Vb.lc.Msgpack ? (0, Yb.b)(bb.payload) : void 0
    }

    function rb(bb, Lb) {
      if (Lb.payloadKind === Vb.lc.Bytes || Lb.payloadKind === Vb.lc.MsgpackBin) return (0, Hb.b)(bb, Lb.payload)
    }

    function fb(bb) {
      return null !== bb && "object" === typeof bb
    }
  },
  44813: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Fb,
      f: () => wb,
      h: () => Xb,
      l: () => Ab,
      n: () => kb
    });
    var Yb = Qb(6814),
      Vb = Qb(39446);
    const Hb = new Map,
      Sb = new Set,
      rb = new Set;
    let fb = 0,
      mb = 0;

    function Ab(bb, Lb) {
      let Qb = Hb.get(bb);
      return Qb || (Qb = new Set, Hb.set(bb, Qb)), Qb.add(Lb), () => {
        Qb.delete(Lb)
      }
    }

    function Fb() {
      return 0 !== fb
    }

    function wb(bb) {
      return Sb.add(bb), () => {
        Sb.delete(bb)
      }
    }

    function Xb(bb) {
      return rb.add(bb), () => {
        rb.delete(bb)
      }
    }
    const Gb = "A raw message listener threw";

    function Tb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sb;
      for (const Yb of Lb) try {
        Yb()
      } catch (Qb) {
        bb ? (0, Vb.l)(Qb, Gb) : console.error(Gb, Qb)
      }
    }
    const kb = {
      fire: function(bb) {
        if ("connection" === bb.type) {
          const Lb = bb.phase === Yb.A.Activated && bb.conn !== fb && bb.conn > mb,
            Qb = (bb.phase === Yb.A.Left || bb.phase === Yb.A.Closed) && bb.conn === fb;
          return void(Lb || Qb ? (fb = Lb ? bb.conn : 0, Tb(!0)) : bb.phase === Yb.A.Resumed && 0 !== fb && bb.conn > mb && (fb = bb.conn, Tb(!0, rb)))
        }
        const Lb = Hb.get(bb.Nm);
        if (Lb && bb.conn === fb && 0 !== fb)
          for (const Yb of Lb) try {
            Yb(bb)
          } catch (Qb) {
            (0, Vb.l)(Qb, Gb)
          }
      },
      close: function(bb) {
        mb = Math.max(mb, bb, fb), 0 !== fb && (fb = 0, Tb(!1))
      }
    }
  },
  44803: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Vb,
      e: () => Ab
    });
    const Yb = new TextDecoder;

    function Vb(bb) {
      const Lb = new Hb(bb),
        Qb = Lb.value();
      if (Lb.at !== bb.length) throw new Error(`msgpack: ${bb.length-Lb.at} bytes after the value`);
      return Qb
    }
    class Hb {
      constructor(bb) {
        this.bytes = bb, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(bb.buffer, bb.byteOffset, bb.byteLength)
      }
      value() {
        const bb = this.u8();
        if (bb <= 127) return bb;
        if (bb >= 224) return bb - 256;
        if (bb >= 128 && bb <= 143) return this.map(15 & bb);
        if (bb >= 144 && bb <= 159) return this.array(15 & bb);
        if (bb >= 160 && bb <= 191) return this.str(31 & bb);
        switch (bb) {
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
            throw new Error(`msgpack: unknown byte 0x${bb.toString(16)} at ${this.at-1}`)
        }
      }
      take(bb) {
        const Lb = this.at;
        if (Lb + bb > this.bytes.length) throw new Error(`msgpack: ${bb} bytes past the end at ${Lb}`);
        return this.at = Lb + bb, Lb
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
      int64(bb) {
        const Lb = this.take(8);
        return bb ? this.view.getBigInt64(Lb, !1) : this.view.getBigUint64(Lb, !1)
      }
      str(bb) {
        const Lb = this.take(bb),
          Qb = this.bytes;
        if (bb < 16) {
          let Vb = "";
          for (let Hb = Lb; Hb < Lb + bb; Hb++) {
            const Sb = Qb[Hb];
            if (Sb >= 128) return Yb.decode(Qb.subarray(Lb, Lb + bb));
            Vb += String.fromCharCode(Sb)
          }
          return Vb
        }
        return Yb.decode(Qb.subarray(Lb, Lb + bb))
      }
      bin(bb) {
        const Lb = this.take(bb);
        return this.bytes.subarray(Lb, Lb + bb)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(bb) {
        this.enter();
        const Lb = [];
        for (let Qb = 0; Qb < bb; Qb++) Lb.push(this.value());
        return this.depth--, Lb
      }
      map(bb) {
        this.enter();
        const Lb = {};
        for (let Qb = 0; Qb < bb; Qb++) {
          const bb = this.value(),
            Qb = this.value();
          Lb["__proto__" === bb ? "__proto_" : String(bb)] = Qb
        }
        return this.depth--, Lb
      }
      ext(bb) {
        const Lb = this.view.getInt8(this.take(1)),
          Qb = this.take(bb);
        if (0 !== Lb) {
          if (-1 === Lb) {
            if (1 === bb) return new Date(NaN);
            if (4 === bb) return new Date(1e3 * this.view.getUint32(Qb, !1));
            if (8 === bb) {
              const bb = this.view.getUint32(Qb, !1),
                Lb = bb >>> 2,
                Yb = 4294967296 * (3 & bb) + this.view.getUint32(Qb + 4, !1);
              return new Date(1e3 * Yb + Lb / 1e6)
            }
            if (12 === bb) {
              const bb = this.view.getUint32(Qb, !1),
                Lb = 4294967296 * this.view.getInt32(Qb + 4, !1) + this.view.getUint32(Qb + 8, !1);
              return new Date(1e3 * Lb + bb / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${Lb} of ${bb} bytes`)
        }
      }
    }
    const Sb = new TextEncoder,
      rb = -(2n ** 63n),
      fb = 2n ** 63n - 1n,
      mb = 2n ** 64n - 1n;

    function Ab(bb) {
      const Lb = new Fb;
      return Lb.value(bb, 0), Lb.bytes()
    }
    class Fb {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(bb, Lb) {
        if (Lb > 512) throw new Error("msgpack: nested too deep");
        switch (typeof bb) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(bb ? 195 : 194);
          case "number":
            return void this.number(bb);
          case "bigint":
            return void this.bigint(bb);
          case "string":
            return void this.string(bb);
          case "object":
            if (null === bb) this.u8(192);
            else if (bb instanceof Uint8Array) this.head(bb.length, 196, -1, 197, 198), this.room(bb.length), this.buf.set(bb, this.at), this.at += bb.length;
            else if (Array.isArray(bb)) {
              this.head(bb.length, 220, 144, 220, 221);
              for (const Qb of bb) this.value(Qb, Lb + 1)
            } else {
              var Qb, Yb;
              if (Object.getPrototypeOf(bb) !== Object.prototype && null !== Object.getPrototypeOf(bb)) throw new Error(`msgpack: can't encode a ${null!==(Qb=null===(Yb=bb.constructor)||void 0===Yb?void 0:Yb.name)&&void 0!==Qb?Qb:"object"}`);
              {
                const Qb = Object.keys(bb);
                this.head(Qb.length, 222, 128, 222, 223);
                for (const Yb of Qb) this.string(Yb), this.value(bb[Yb], Lb + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof bb)
        }
      }
      number(bb) {
        Number.isInteger(bb) && bb >= -2147483648 && bb <= 4294967295 ? bb >= 0 ? bb < 128 ? this.u8(bb) : bb < 256 ? (this.u8(204), this.u8(bb)) : bb < 65536 ? (this.u8(205), this.u16(bb)) : (this.u8(206), this.u32(bb)) : bb >= -32 ? this.u8(bb + 256) : bb >= -128 ? (this.u8(208), this.u8(bb + 256)) : bb >= -32768 ? (this.u8(209), this.u16(bb + 65536)) : (this.u8(210), this.u32(bb >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, bb, !1), this.at += 8)
      }
      bigint(bb) {
        const Lb = bb >= rb && bb <= fb;
        if (!Lb && (bb < 0n || bb > mb)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(Lb ? 211 : 207), this.room(8), Lb ? this.view.setBigInt64(this.at, bb, !1) : this.view.setBigUint64(this.at, bb, !1), this.at += 8
      }
      string(bb) {
        const Lb = Sb.encode(bb);
        this.head(Lb.length, 217, 160, 218, 219), this.room(Lb.length), this.buf.set(Lb, this.at), this.at += Lb.length
      }
      head(bb, Lb, Qb, Yb, Vb) {
        Qb >= 0 && bb < (160 === Qb ? 32 : 16) ? this.u8(Qb | bb) : Lb !== Yb && bb < 256 ? (this.u8(Lb), this.u8(bb)) : bb < 65536 ? (this.u8(Yb), this.u16(bb)) : (this.u8(Vb), this.u32(bb))
      }
      room(bb) {
        if (this.at + bb <= this.buf.length) return;
        let Lb = 2 * this.buf.length;
        for (; Lb < this.at + bb;) Lb *= 2;
        const Qb = new Uint8Array(Lb);
        Qb.set(this.buf.subarray(0, this.at)), this.buf = Qb, this.view = new DataView(Qb.buffer)
      }
      u8(bb) {
        this.room(1), this.buf[this.at++] = bb
      }
      u16(bb) {
        this.room(2), this.view.setUint16(this.at, bb, !1), this.at += 2
      }
      u32(bb) {
        this.room(4), this.view.setUint32(this.at, bb, !1), this.at += 4
      }
    }
  },
  44805: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Sb
    });
    var Yb = Qb(44797);
    const Vb = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class Hb {
      constructor(bb) {
        this.buf = bb, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let bb = this.u8(),
          Lb = 127 & bb,
          Qb = 128;
        for (; 128 & bb;) {
          if (Qb > 2 ** 63) throw new RangeError("avro: varint too long");
          bb = this.u8(), Lb += (127 & bb) * Qb, Qb *= 128
        }
        return Lb % 2 === 1 ? -(Lb + 1) / 2 : Lb / 2
      }
      float() {
        const bb = this.take(4);
        return this.floats().getFloat32(bb, !0)
      }
      double() {
        const bb = this.take(8);
        return this.floats().getFloat64(bb, !0)
      }
      str() {
        const bb = this.size(),
          Lb = this.take(bb),
          Qb = Lb + bb;
        if (bb <= 32) {
          let bb = "";
          for (let Yb = Lb; Yb < Qb; Yb++) {
            const Hb = this.buf[Yb];
            if (Hb >= 128) return Vb.decode(this.buf.subarray(Lb, Qb));
            bb += String.fromCharCode(Hb)
          }
          return bb
        }
        return Vb.decode(this.buf.subarray(Lb, Qb))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(bb) {
        const Lb = this.take(bb);
        return this.buf.slice(Lb, Lb + bb)
      }
      index(bb) {
        const Lb = this.long();
        if (!(Lb >= 0 && Lb < bb)) throw new RangeError(`avro: index ${Lb} of ${bb}`);
        return Lb
      }
      mF(bb) {
        const Lb = [];
        for (let Qb = this.long(); 0 !== Qb; Qb = this.long()) {
          Qb = this.block(Qb);
          for (let Yb = 0; Yb < Qb; Yb++) Lb.push(bb(this))
        }
        return Lb
      }
      map(bb) {
        const Lb = {};
        for (let Qb = this.long(); 0 !== Qb; Qb = this.long()) {
          Qb = this.block(Qb);
          for (let Yb = 0; Yb < Qb; Yb++) {
            Lb[this.str()] = bb(this)
          }
        }
        return Lb
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(bb) {
        let Lb = bb;
        if (Lb < 0 && (Lb = -Lb, this.long()), Lb > this.buf.length - this.at) throw new RangeError(`avro: block of ${Lb} items in ${this.buf.length-this.at} bytes`);
        return Lb
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const bb = this.long();
        if (bb < 0) throw new RangeError(`avro: length ${bb}`);
        return bb
      }
      u8() {
        const bb = this.buf[this.at];
        if (void 0 === bb) throw new RangeError("avro: truncated");
        return this.at++, bb
      }
      take(bb) {
        const Lb = this.at;
        if (bb > this.buf.length - Lb) throw new RangeError("avro: truncated");
        return this.at = Lb + bb, Lb
      }
    }

    function Sb(bb, Lb) {
      const Qb = new Hb(Lb),
        Vb = (0, Yb.jb)(bb, Qb);
      return Qb.end(), Vb
    }
  },
  44797: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      $: () => Jb,
      B: () => Sb,
      E: () => eb,
      G: () => Vb,
      H: () => rb,
      K: () => Xb,
      O: () => gb,
      R: () => Pb,
      V: () => xb,
      X: () => Ab,
      Y: () => Fb,
      bb: () => Gb,
      d: () => sb,
      eb: () => lb,
      gb: () => Tb,
      h: () => kb,
      ib: () => fb,
      j: () => ib,
      jb: () => Kb,
      m: () => ab,
      p: () => zb,
      q: () => Yb,
      t: () => Hb,
      v: () => Nb,
      x: () => wb,
      z: () => mb
    });
    const Yb = 2,
      Vb = 12,
      Hb = 27,
      Sb = 40,
      rb = 52,
      fb = 59,
      mb = 63,
      Ab = 83,
      Fb = 84,
      wb = 89,
      Xb = 91,
      Gb = 93,
      Tb = 94,
      kb = 95,
      ib = 97,
      ab = 101,
      lb = 102,
      Nb = 73,
      sb = 16,
      xb = 86,
      zb = 60,
      Pb = 17,
      gb = 56,
      Jb = 100,
      eb = 81;

    function Kb(bb, Lb) {
      switch (bb) {
        case Yb:
          return function(bb) {
            return {
              qY: Zb(bb),
              uY: bb.float(),
              cY: bb.long()
            }
          }(Lb);
        case Vb:
          return function(bb) {
            return {
              pH: Ib(bb),
              oH: Ib(bb)
            }
          }(Lb);
        case Hb:
          return function(bb) {
            return {
              OH: bb.bool(),
              BH: Ib(bb)
            }
          }(Lb);
        case Sb:
          return Lb.str();
        case rb:
          return function(bb) {
            return {
              id: bb.long(),
              dL: SL(bb)
            }
          }(Lb);
        case fb:
          return function(bb) {
            return {
              jH: Ib(bb),
              IH: fL(bb)
            }
          }(Lb);
        case mb:
          return Lb.str();
        case Ab:
        case Fb:
          return Lb.long();
        case wb:
          return function(bb) {
            return {
              xV: bb.long(),
              zV: bb.bool(),
              PV: bb.float()
            }
          }(Lb);
        case Xb:
          return Lb.long();
        case Gb:
          return function(bb) {
            return {
              wL: bb.bool(),
              jb: FL(bb)
            }
          }(Lb);
        case Tb:
          return function(bb) {
            return {
              id: bb.str(),
              position: AL(bb),
              cb: wL(bb),
              style: Cb(bb),
              Ub: bb.bool()
            }
          }(Lb);
        case kb:
          return function(bb) {
            return {
              id: Ib(bb)
            }
          }(Lb);
        case ib:
          return function(bb) {
            return {
              XL: bb.long(),
              GL: bb.str(),
              TL: VL(bb),
              kL: VL(bb),
              iL: Ib(bb),
              aL: Ib(bb),
              lL: Ib(bb),
              NL: Ib(bb),
              sL: Ib(bb),
              xL: VL(bb),
              zL: VL(bb),
              PL: Ib(bb),
              gL: Ib(bb),
              JL: Ib(bb)
            }
          }(Lb);
        case ab:
          return Lb.str();
        case lb:
          return Lb.long();
        case Nb:
          return function(bb) {
            return {
              pQ: bb.long(),
              MQ: bb.str(),
              oQ: bb.float()
            }
          }(Lb);
        case sb:
          return function(bb) {
            return {
              Rb: bb.bool(),
              bL: Ib(bb),
              LL: bb.str(),
              QL: GL(bb),
              YL: GL(bb),
              VL: bb.bool(),
              HL: bb.long(),
              rL: TL(bb)
            }
          }(Lb);
        case xb:
          return function(bb) {
            return {
              MV: Ib(bb)
            }
          }(Lb);
        case zb:
          return function(bb) {
            return {
              OL: bb.str(),
              BL: bb.str(),
              hL: kL(bb),
              WV: bb.str(),
              DV: Rb(bb),
              ZV: bb.float()
            }
          }(Lb);
        case Pb:
          return function(bb) {
            return {
              OL: bb.str(),
              BL: bb.str(),
              hL: kL(bb)
            }
          }(Lb);
        case gb:
          return function(bb) {
            return bb.mF(iL)
          }(Lb);
        case Jb:
          return function(bb) {
            return {
              zH: lL(bb),
              KH: cb(bb)
            }
          }(Lb);
        case eb:
          return function(bb) {
            return {
              EQ: bb.bool(),
              OQ: Ib(bb),
              BQ: sL(bb),
              tQ: BL(bb)
            }
          }(Lb);
        default:
          throw new Error(`no reader for to-client message ${bb}`)
      }
    }

    function pb(bb) {
      return {
        entityName: bb.str()
      }
    }

    function Mb(bb) {
      const Lb = bb.index(4);
      return 0 === Lb ? bb.str() : 1 === Lb ? bb.long() : 2 === Lb ? bb.bool() : pb(bb)
    }

    function ob(bb) {
      return 0 === bb.index(2) ? null : function(bb) {
        return bb.map(Mb)
      }(bb)
    }

    function jb(bb) {
      return {
        translationKey: bb.str(),
        params: ob(bb)
      }
    }

    function Ib(bb) {
      return 0 === bb.index(2) ? null : bb.str()
    }

    function Eb(bb) {
      return 0 === bb.index(2) ? null : function(bb) {
        return {
          color: Ib(bb),
          colour: Ib(bb),
          fontSize: Ib(bb)
        }
      }(bb)
    }

    function Ob(bb) {
      return {
        icon: bb.str(),
        style: Eb(bb)
      }
    }

    function Bb(bb) {
      const Lb = bb.index(3);
      return 0 === Lb ? {
        string: bb.str()
      } : 1 === Lb ? {
        styledEntityName: pb(bb)
      } : {
        styledTranslatedText: jb(bb)
      }
    }

    function hb(bb) {
      const Lb = bb.index(3);
      return 0 === Lb ? null : 1 === Lb ? bb.str() : bb.long()
    }

    function tb(bb) {
      return 0 === bb.index(2) ? null : bb.float()
    }

    function Cb(bb) {
      return 0 === bb.index(2) ? null : function(bb) {
        return {
          color: Ib(bb),
          colour: Ib(bb),
          fontWeight: hb(bb),
          fontStyle: Ib(bb),
          fontSize: Ib(bb),
          opacity: tb(bb)
        }
      }(bb)
    }

    function qb(bb) {
      return {
        str: Bb(bb),
        style: Cb(bb),
        clickableUrl: Ib(bb)
      }
    }

    function ub(bb) {
      return bb.str()
    }

    function cb(bb) {
      return bb.mF(ub)
    }

    function yb(bb) {
      return 0 === bb.index(2) ? null : cb(bb)
    }

    function Wb(bb) {
      return {
        type: bb.str(),
        progress: bb.float(),
        width: Ib(bb),
        height: Ib(bb),
        colours: yb(bb),
        backgroundColour: Ib(bb)
      }
    }

    function Db(bb) {
      return {
        type: bb.str(),
        action: bb.str(),
        style: Cb(bb)
      }
    }

    function Ub(bb) {
      const Lb = bb.index(7);
      return 0 === Lb ? {
        string: bb.str()
      } : 1 === Lb ? {
        entityName: pb(bb)
      } : 2 === Lb ? {
        translatedText: jb(bb)
      } : 3 === Lb ? {
        styledIcon: Ob(bb)
      } : 4 === Lb ? {
        yb: qb(bb)
      } : 5 === Lb ? {
        styledProgressBar: Wb(bb)
      } : {
        styledKeyBinding: Db(bb)
      }
    }

    function Zb(bb) {
      return bb.mF(Ub)
    }
    const nb = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function vb(bb) {
      return nb[bb.index(5)]
    }

    function Rb(bb) {
      return 0 === bb.index(2) ? null : bb.double()
    }

    function db(bb) {
      return 0 === bb.index(2) ? null : function(bb) {
        return {
          YQ: Rb(bb),
          VQ: bb.double(),
          SQ: bb.double(),
          rQ: bb.bool(),
          description: Zb(bb),
          fQ: bb.str(),
          scale: Rb(bb),
          rotation: Rb(bb)
        }
      }(bb)
    }

    function bL(bb) {
      return 0 === bb.index(2) ? null : bb.bool()
    }

    function LL(bb) {
      return 0 === bb.index(2) ? null : function(bb) {
        return {
          AQ: bb.double(),
          icon: bb.str(),
          label: Zb(bb),
          FQ: bb.bool(),
          scale: Rb(bb),
          rotation: Rb(bb),
          wQ: bL(bb)
        }
      }(bb)
    }

    function QL(bb) {
      return 0 === bb.index(2) ? null : function(bb) {
        return {
          YQ: Rb(bb),
          TQ: bb.double(),
          kQ: bb.double(),
          iQ: bb.double(),
          gravity: bb.double(),
          aQ: bb.double(),
          lQ: bb.double(),
          NQ: bb.double(),
          rQ: bb.bool(),
          description: Zb(bb),
          icon: Ib(bb)
        }
      }(bb)
    }

    function YL(bb) {
      return 0 === bb.index(2) ? null : function(bb) {
        return {
          speed: bb.double(),
          xQ: bb.double(),
          label: Zb(bb),
          icon: Ib(bb),
          scale: Rb(bb),
          rotation: Rb(bb)
        }
      }(bb)
    }

    function VL(bb) {
      return 0 === bb.index(2) ? null : bb.long()
    }

    function HL(bb) {
      return 0 === bb.index(2) ? null : function(bb) {
        return {
          gQ: bb.long(),
          JQ: bb.double(),
          eQ: bb.double(),
          KQ: VL(bb),
          label: Zb(bb),
          icon: Ib(bb)
        }
      }(bb)
    }

    function SL(bb) {
      return {
        type: vb(bb),
        progressBar: db(bb),
        timedClick: LL(bb),
        gravityBar: QL(bb),
        precisionBar: YL(bb),
        rhythmClick: HL(bb)
      }
    }
    const rL = ["playerGone", "rateLimited"];

    function fL(bb) {
      return 0 === bb.index(2) ? null : function(bb) {
        return rL[bb.index(2)]
      }(bb)
    }

    function mL(bb) {
      return bb.float()
    }

    function AL(bb) {
      return bb.mF(mL)
    }

    function FL(bb) {
      return 0 === bb.index(2) ? null : AL(bb)
    }

    function wL(bb) {
      return 0 === bb.index(2) ? null : Zb(bb)
    }

    function XL(bb) {
      return bb.long()
    }

    function GL(bb) {
      return 0 === bb.index(2) ? null : function(bb) {
        return bb.mF(XL)
      }(bb)
    }

    function TL(bb) {
      return 0 === bb.index(2) ? null : function(bb) {
        return {
          mb: bb.str(),
          Tb: bb.long()
        }
      }(bb)
    }

    function kL(bb) {
      const Lb = bb.index(3);
      return 0 === Lb ? null : 1 === Lb ? bb.str() : jb(bb)
    }

    function iL(bb) {
      return {
        CV: bb.str(),
        qV: bb.str(),
        uV: bb.str()
      }
    }

    function aL(bb) {
      return {
        PH: bb.str(),
        gH: Ib(bb),
        JH: Ib(bb),
        eH: cb(bb)
      }
    }

    function lL(bb) {
      return bb.mF(aL)
    }

    function NL(bb) {
      return {
        hQ: bb.str(),
        x: bb.long(),
        y: bb.long(),
        z: bb.long()
      }
    }

    function sL(bb) {
      return bb.mF(NL)
    }

    function xL(bb) {
      return 0 === bb.index(2) ? null : function(bb) {
        return {
          SY: bb.float(),
          rY: bb.long(),
          fY: bb.long()
        }
      }(bb)
    }

    function zL(bb) {
      return {
        blockName: bb.str(),
        RQ: bb.bool(),
        dQ: bb.bool(),
        bY: bb.bool(),
        LY: bb.float(),
        QY: bb.float(),
        YY: bb.long(),
        VY: xL(bb)
      }
    }

    function PL(bb) {
      return 0 === bb.index(2) ? null : function(bb) {
        return bb.mF(zL)
      }(bb)
    }

    function gL(bb) {
      return {
        ZQ: bb.str(),
        nQ: PL(bb)
      }
    }

    function JL(bb) {
      return {
        blockName: bb.str(),
        frequency: bb.float()
      }
    }

    function eL(bb) {
      return bb.mF(JL)
    }

    function KL(bb) {
      return {
        FY: bb.str(),
        wY: bb.str(),
        frequency: bb.float(),
        XY: eL(bb)
      }
    }

    function pL(bb) {
      return bb.mF(KL)
    }

    function ML(bb) {
      return {
        blockName: bb.str(),
        radius: bb.long(),
        iY: bb.long(),
        uQ: bb.long(),
        cQ: bb.long(),
        aY: bb.float()
      }
    }

    function oL(bb) {
      return bb.mF(ML)
    }

    function jL(bb) {
      return {
        uQ: bb.long(),
        cQ: bb.long(),
        yQ: bb.long(),
        WQ: bb.bool(),
        DQ: gL(bb),
        mY: pL(bb),
        TY: oL(bb)
      }
    }

    function IL(bb) {
      return bb.mF(jL)
    }

    function EL(bb) {
      return 0 === bb.index(2) ? null : function(bb) {
        return {
          name: bb.str(),
          xY: Ib(bb)
        }
      }(bb)
    }

    function OL(bb) {
      return 0 === bb.index(2) ? null : function(bb) {
        return {
          terrain: EL(bb),
          zY: oL(bb)
        }
      }(bb)
    }

    function BL(bb) {
      return 0 === bb.index(2) ? null : function(bb) {
        return {
          layers: IL(bb),
          lY: OL(bb)
        }
      }(bb)
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);