export const id = 216;
export const ids = [216];
export const modules = {
  43355: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => tx,
      e: () => Jx,
      g: () => cx
    });
    var rx = Ox(43357),
      Kx = Ox(5956),
      hx = Ox(43362);

    function cx(xx) {
      return xx.payloadKind === Kx.ac.Msgpack ? (0, rx.b)(xx.payload) : void 0
    }

    function Jx(xx, Hx) {
      if (Hx.payloadKind === Kx.ac.Bytes || Hx.payloadKind === Kx.ac.MsgpackBin) return (0, hx.b)(xx, Hx.payload)
    }

    function tx(xx) {
      return null !== xx && "object" === typeof xx
    }
  },
  43367: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => ox,
      d: () => ix,
      g: () => Xx,
      j: () => Dx,
      k: () => Nx
    });
    var rx = Ox(5956),
      Kx = Ox(38560);
    const hx = new Map,
      cx = new Set,
      Jx = new Set;
    let tx = 0,
      Sx = 0;

    function Dx(xx, Hx) {
      let Ox = hx.get(xx);
      return Ox || (Ox = new Set, hx.set(xx, Ox)), Ox.add(Hx), () => {
        Ox.delete(Hx)
      }
    }

    function ox() {
      return 0 !== tx
    }

    function ix(xx) {
      return cx.add(xx), () => {
        cx.delete(xx)
      }
    }

    function Xx(xx) {
      return Jx.add(xx), () => {
        Jx.delete(xx)
      }
    }
    const Ix = "A raw message listener threw";

    function jx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cx;
      for (const rx of Hx) try {
        rx()
      } catch (Ox) {
        xx ? (0, Kx.p)(Ox, Ix) : console.error(Ix, Ox)
      }
    }
    const Nx = {
      fire: function(xx) {
        if ("connection" === xx.type) {
          const Hx = xx.phase === rx.A.Activated && xx.conn !== tx && xx.conn > Sx,
            Ox = (xx.phase === rx.A.Left || xx.phase === rx.A.Closed) && xx.conn === tx;
          return void(Hx || Ox ? (tx = Hx ? xx.conn : 0, jx(!0)) : xx.phase === rx.A.Resumed && 0 !== tx && xx.conn > Sx && (tx = xx.conn, jx(!0, Jx)))
        }
        const Hx = hx.get(xx.Uc);
        if (Hx && xx.conn === tx && 0 !== tx)
          for (const rx of Hx) try {
            rx(xx)
          } catch (Ox) {
            (0, Kx.p)(Ox, Ix)
          }
      },
      close: function(xx) {
        Sx = Math.max(Sx, xx, tx), 0 !== tx && (tx = 0, jx(!1))
      }
    }
  },
  43340: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Sx,
      d: () => tx,
      f: () => Jx
    });
    var rx = Ox(1452),
      Kx = Ox(43324);
    const hx = new TextDecoder,
      cx = new TextEncoder;

    function Jx(xx, Hx) {
      const Ox = xx.queries.entityName(Hx);
      if (Ox === Kx.Oc) return;
      const cx = xx.memoryData(xx.scratch(), 4 + Ox, 4, "entity_name's answer");
      if (!cx) return;
      const Jx = cx.getUint32(0, !0),
        tx = hx.decode(new Uint8Array(cx.buffer, cx.byteOffset + 4, Ox));
      return (0, rx.e)(tx, !1, Jx === Kx.Sd ? null : Jx)
    }

    function tx(xx, Hx, Ox) {
      const rx = cx.encode(Ox);
      if (rx.length > Kx.Eb) return !1;
      const hx = xx.memoryView(Uint8Array, xx.scratch(), rx.length, "has_effect's name");
      return !!hx && (hx.set(rx), 1 === xx.queries.hasEffect(Hx, rx.length))
    }

    function Sx(xx, Hx, Ox, rx) {
      const cx = xx.queries.blockData(Hx, Ox, rx);
      if (cx === Kx.Oc) return;
      const Jx = xx.memoryView(Uint8Array, xx.scratch(), cx, "block_data's answer");
      return Jx ? JSON.parse(hx.decode(Jx)) : void 0
    }
  },
  43357: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Kx,
      f: () => Dx
    });
    const rx = new TextDecoder;

    function Kx(xx) {
      const Hx = new hx(xx),
        Ox = Hx.value();
      if (Hx.at !== xx.length) throw new Error(`msgpack: ${xx.length-Hx.at} bytes after the value`);
      return Ox
    }
    class hx {
      constructor(xx) {
        this.bytes = xx, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(xx.buffer, xx.byteOffset, xx.byteLength)
      }
      value() {
        const xx = this.u8();
        if (xx <= 127) return xx;
        if (xx >= 224) return xx - 256;
        if (xx >= 128 && xx <= 143) return this.map(15 & xx);
        if (xx >= 144 && xx <= 159) return this.array(15 & xx);
        if (xx >= 160 && xx <= 191) return this.str(31 & xx);
        switch (xx) {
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
            throw new Error(`msgpack: unknown byte 0x${xx.toString(16)} at ${this.at-1}`)
        }
      }
      take(xx) {
        const Hx = this.at;
        if (Hx + xx > this.bytes.length) throw new Error(`msgpack: ${xx} bytes past the end at ${Hx}`);
        return this.at = Hx + xx, Hx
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
      int64(xx) {
        const Hx = this.take(8);
        return xx ? this.view.getBigInt64(Hx, !1) : this.view.getBigUint64(Hx, !1)
      }
      str(xx) {
        const Hx = this.take(xx),
          Ox = this.bytes;
        if (xx < 16) {
          let Kx = "";
          for (let hx = Hx; hx < Hx + xx; hx++) {
            const cx = Ox[hx];
            if (cx >= 128) return rx.decode(Ox.subarray(Hx, Hx + xx));
            Kx += String.fromCharCode(cx)
          }
          return Kx
        }
        return rx.decode(Ox.subarray(Hx, Hx + xx))
      }
      bin(xx) {
        const Hx = this.take(xx);
        return this.bytes.subarray(Hx, Hx + xx)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(xx) {
        this.enter();
        const Hx = [];
        for (let Ox = 0; Ox < xx; Ox++) Hx.push(this.value());
        return this.depth--, Hx
      }
      map(xx) {
        this.enter();
        const Hx = {};
        for (let Ox = 0; Ox < xx; Ox++) {
          const xx = this.value(),
            Ox = this.value();
          Hx["__proto__" === xx ? "__proto_" : String(xx)] = Ox
        }
        return this.depth--, Hx
      }
      ext(xx) {
        const Hx = this.view.getInt8(this.take(1)),
          Ox = this.take(xx);
        if (0 !== Hx) {
          if (-1 === Hx) {
            if (1 === xx) return new Date(NaN);
            if (4 === xx) return new Date(1e3 * this.view.getUint32(Ox, !1));
            if (8 === xx) {
              const xx = this.view.getUint32(Ox, !1),
                Hx = xx >>> 2,
                rx = 4294967296 * (3 & xx) + this.view.getUint32(Ox + 4, !1);
              return new Date(1e3 * rx + Hx / 1e6)
            }
            if (12 === xx) {
              const xx = this.view.getUint32(Ox, !1),
                Hx = 4294967296 * this.view.getInt32(Ox + 4, !1) + this.view.getUint32(Ox + 8, !1);
              return new Date(1e3 * Hx + xx / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${Hx} of ${xx} bytes`)
        }
      }
    }
    const cx = new TextEncoder,
      Jx = -(2n ** 63n),
      tx = 2n ** 63n - 1n,
      Sx = 2n ** 64n - 1n;

    function Dx(xx) {
      const Hx = new ox;
      return Hx.value(xx, 0), Hx.bytes()
    }
    class ox {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(xx, Hx) {
        if (Hx > 512) throw new Error("msgpack: nested too deep");
        switch (typeof xx) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(xx ? 195 : 194);
          case "number":
            return void this.number(xx);
          case "bigint":
            return void this.bigint(xx);
          case "string":
            return void this.string(xx);
          case "object":
            if (null === xx) this.u8(192);
            else if (xx instanceof Uint8Array) this.head(xx.length, 196, -1, 197, 198), this.room(xx.length), this.buf.set(xx, this.at), this.at += xx.length;
            else if (Array.isArray(xx)) {
              this.head(xx.length, 220, 144, 220, 221);
              for (const Ox of xx) this.value(Ox, Hx + 1)
            } else {
              var Ox, rx;
              if (Object.getPrototypeOf(xx) !== Object.prototype && null !== Object.getPrototypeOf(xx)) throw new Error(`msgpack: can't encode a ${null!==(Ox=null===(rx=xx.constructor)||void 0===rx?void 0:rx.name)&&void 0!==Ox?Ox:"object"}`);
              {
                const Ox = Object.keys(xx);
                this.head(Ox.length, 222, 128, 222, 223);
                for (const rx of Ox) this.string(rx), this.value(xx[rx], Hx + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof xx)
        }
      }
      number(xx) {
        Number.isInteger(xx) && xx >= -2147483648 && xx <= 4294967295 ? xx >= 0 ? xx < 128 ? this.u8(xx) : xx < 256 ? (this.u8(204), this.u8(xx)) : xx < 65536 ? (this.u8(205), this.u16(xx)) : (this.u8(206), this.u32(xx)) : xx >= -32 ? this.u8(xx + 256) : xx >= -128 ? (this.u8(208), this.u8(xx + 256)) : xx >= -32768 ? (this.u8(209), this.u16(xx + 65536)) : (this.u8(210), this.u32(xx >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, xx, !1), this.at += 8)
      }
      bigint(xx) {
        const Hx = xx >= Jx && xx <= tx;
        if (!Hx && (xx < 0n || xx > Sx)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(Hx ? 211 : 207), this.room(8), Hx ? this.view.setBigInt64(this.at, xx, !1) : this.view.setBigUint64(this.at, xx, !1), this.at += 8
      }
      string(xx) {
        const Hx = cx.encode(xx);
        this.head(Hx.length, 217, 160, 218, 219), this.room(Hx.length), this.buf.set(Hx, this.at), this.at += Hx.length
      }
      head(xx, Hx, Ox, rx, Kx) {
        Ox >= 0 && xx < (160 === Ox ? 32 : 16) ? this.u8(Ox | xx) : Hx !== rx && xx < 256 ? (this.u8(Hx), this.u8(xx)) : xx < 65536 ? (this.u8(rx), this.u16(xx)) : (this.u8(Kx), this.u32(xx))
      }
      room(xx) {
        if (this.at + xx <= this.buf.length) return;
        let Hx = 2 * this.buf.length;
        for (; Hx < this.at + xx;) Hx *= 2;
        const Ox = new Uint8Array(Hx);
        Ox.set(this.buf.subarray(0, this.at)), this.buf = Ox, this.view = new DataView(Ox.buffer)
      }
      u8(xx) {
        this.room(1), this.buf[this.at++] = xx
      }
      u16(xx) {
        this.room(2), this.view.setUint16(this.at, xx, !1), this.at += 2
      }
      u32(xx) {
        this.room(4), this.view.setUint32(this.at, xx, !1), this.at += 4
      }
    }
  },
  43362: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => cx
    });
    var rx = Ox(43349);
    const Kx = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class hx {
      constructor(xx) {
        this.buf = xx, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let xx = this.u8(),
          Hx = 127 & xx,
          Ox = 128;
        for (; 128 & xx;) {
          if (Ox > 2 ** 63) throw new RangeError("avro: varint too long");
          xx = this.u8(), Hx += (127 & xx) * Ox, Ox *= 128
        }
        return Hx % 2 === 1 ? -(Hx + 1) / 2 : Hx / 2
      }
      float() {
        const xx = this.take(4);
        return this.floats().getFloat32(xx, !0)
      }
      double() {
        const xx = this.take(8);
        return this.floats().getFloat64(xx, !0)
      }
      str() {
        const xx = this.size(),
          Hx = this.take(xx),
          Ox = Hx + xx;
        if (xx <= 32) {
          let xx = "";
          for (let rx = Hx; rx < Ox; rx++) {
            const hx = this.buf[rx];
            if (hx >= 128) return Kx.decode(this.buf.subarray(Hx, Ox));
            xx += String.fromCharCode(hx)
          }
          return xx
        }
        return Kx.decode(this.buf.subarray(Hx, Ox))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(xx) {
        const Hx = this.take(xx);
        return this.buf.slice(Hx, Hx + xx)
      }
      index(xx) {
        const Hx = this.long();
        if (!(Hx >= 0 && Hx < xx)) throw new RangeError(`avro: index ${Hx} of ${xx}`);
        return Hx
      }
      uo(xx) {
        const Hx = [];
        for (let Ox = this.long(); 0 !== Ox; Ox = this.long()) {
          Ox = this.block(Ox);
          for (let rx = 0; rx < Ox; rx++) Hx.push(xx(this))
        }
        return Hx
      }
      map(xx) {
        const Hx = {};
        for (let Ox = this.long(); 0 !== Ox; Ox = this.long()) {
          Ox = this.block(Ox);
          for (let rx = 0; rx < Ox; rx++) {
            Hx[this.str()] = xx(this)
          }
        }
        return Hx
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(xx) {
        let Hx = xx;
        if (Hx < 0 && (Hx = -Hx, this.long()), Hx > this.buf.length - this.at) throw new RangeError(`avro: block of ${Hx} items in ${this.buf.length-this.at} bytes`);
        return Hx
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const xx = this.long();
        if (xx < 0) throw new RangeError(`avro: length ${xx}`);
        return xx
      }
      u8() {
        const xx = this.buf[this.at];
        if (void 0 === xx) throw new RangeError("avro: truncated");
        return this.at++, xx
      }
      take(xx) {
        const Hx = this.at;
        if (xx > this.buf.length - Hx) throw new RangeError("avro: truncated");
        return this.at = Hx + xx, Hx
      }
    }

    function cx(xx, Hx) {
      const Ox = new hx(Hx),
        Kx = (0, rx.mb)(xx, Ox);
      return Ox.end(), Kx
    }
  },
  43349: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      B: () => dx,
      D: () => Kx,
      F: () => Jx,
      J: () => Xx,
      M: () => Fx,
      N: () => Yx,
      R: () => zx,
      V: () => Dx,
      Z: () => ox,
      ab: () => ux,
      c: () => Px,
      eb: () => Ix,
      f: () => Nx,
      h: () => Ax,
      hb: () => Tx,
      ib: () => jx,
      j: () => fx,
      jb: () => tx,
      m: () => Wx,
      mb: () => Gx,
      n: () => rx,
      p: () => hx,
      t: () => ax,
      v: () => ix,
      y: () => Sx,
      z: () => cx
    });
    const rx = 2,
      Kx = 12,
      hx = 27,
      cx = 40,
      Jx = 52,
      tx = 59,
      Sx = 63,
      Dx = 83,
      ox = 84,
      ix = 89,
      Xx = 91,
      Ix = 93,
      jx = 94,
      Nx = 95,
      Ax = 97,
      fx = 101,
      Tx = 102,
      ax = 73,
      Px = 16,
      zx = 86,
      Wx = 60,
      Yx = 17,
      Fx = 56,
      ux = 100,
      dx = 81;

    function Gx(xx, Hx) {
      switch (xx) {
        case rx:
          return function(xx) {
            return {
              mx: gx(xx),
              Ex: xx.float(),
              Rx: xx.long()
            }
          }(Hx);
        case Kx:
          return function(xx) {
            return {
              EH: sx(xx),
              RH: sx(xx)
            }
          }(Hx);
        case hx:
          return function(xx) {
            return {
              yh: xx.bool(),
              xc: sx(xx)
            }
          }(Hx);
        case cx:
          return Hx.str();
        case Jx:
          return function(xx) {
            return {
              id: xx.long(),
              EO: cH(xx)
            }
          }(Hx);
        case tx:
          return function(xx) {
            return {
              iK: sx(xx),
              XK: tH(xx)
            }
          }(Hx);
        case Sx:
          return Hx.str();
        case Dx:
        case ox:
          return Hx.long();
        case ix:
          return function(xx) {
            return {
              Lh: xx.long(),
              Vh: xx.bool(),
              wh: xx.float()
            }
          }(Hx);
        case Xx:
          return Hx.long();
        case Ix:
          return function(xx) {
            return {
              qh: xx.bool(),
              cK: oH(xx)
            }
          }(Hx);
        case jx:
          return function(xx) {
            return {
              id: xx.str(),
              position: DH(xx),
              lH: iH(xx),
              style: Rx(xx),
              pH: xx.bool()
            }
          }(Hx);
        case Nx:
          return function(xx) {
            return {
              id: sx(xx)
            }
          }(Hx);
        case Ax:
          return function(xx) {
            return {
              KH: xx.long(),
              hH: xx.str(),
              cH: KH(xx),
              JH: KH(xx),
              tH: sx(xx),
              SH: sx(xx),
              DH: sx(xx),
              oH: sx(xx),
              iH: sx(xx),
              XH: KH(xx),
              IH: KH(xx),
              jH: sx(xx),
              NH: sx(xx),
              AH: sx(xx)
            }
          }(Hx);
        case fx:
          return Hx.str();
        case Tx:
          return Hx.long();
        case ax:
          return function(xx) {
            return {
              ar: xx.long(),
              Pr: xx.str(),
              zr: xx.float()
            }
          }(Hx);
        case Px:
          return function(xx) {
            return {
              Ax: xx.bool(),
              Tx: sx(xx),
              Px: xx.str(),
              zx: IH(xx),
              Wx: IH(xx),
              Yx: xx.bool(),
              Fx: xx.long(),
              ux: jH(xx)
            }
          }(Hx);
        case zx:
          return function(xx) {
            return {
              VH: sx(xx)
            }
          }(Hx);
        case Wx:
          return function(xx) {
            return {
              xx: xx.str(),
              Hx: xx.str(),
              Ox: NH(xx),
              Kx: xx.str(),
              hx: yx(xx),
              Jx: xx.float()
            }
          }(Hx);
        case Yx:
          return function(xx) {
            return {
              xx: xx.str(),
              Hx: xx.str(),
              Ox: NH(xx)
            }
          }(Hx);
        case Fx:
          return function(xx) {
            return xx.uo(AH)
          }(Hx);
        case ux:
          return function(xx) {
            return {
              Br: TH(xx),
              yr: Lx(xx)
            }
          }(Hx);
        case dx:
          return function(xx) {
            return {
              ZH: xx.bool(),
              gH: sx(xx),
              CH: PH(xx),
              yH: eH(xx)
            }
          }(Hx);
        default:
          throw new Error(`no reader for to-client message ${xx}`)
      }
    }

    function bx(xx) {
      return {
        entityName: xx.str()
      }
    }

    function Mx(xx) {
      const Hx = xx.index(4);
      return 0 === Hx ? xx.str() : 1 === Hx ? xx.long() : 2 === Hx ? xx.bool() : bx(xx)
    }

    function Qx(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return xx.map(Mx)
      }(xx)
    }

    function mx(xx) {
      return {
        translationKey: xx.str(),
        params: Qx(xx)
      }
    }

    function sx(xx) {
      return 0 === xx.index(2) ? null : xx.str()
    }

    function nx(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          color: sx(xx),
          colour: sx(xx),
          fontSize: sx(xx)
        }
      }(xx)
    }

    function lx(xx) {
      return {
        icon: xx.str(),
        style: nx(xx)
      }
    }

    function ex(xx) {
      const Hx = xx.index(3);
      return 0 === Hx ? {
        string: xx.str()
      } : 1 === Hx ? {
        styledEntityName: bx(xx)
      } : {
        styledTranslatedText: mx(xx)
      }
    }

    function px(xx) {
      const Hx = xx.index(3);
      return 0 === Hx ? null : 1 === Hx ? xx.str() : xx.long()
    }

    function Ex(xx) {
      return 0 === xx.index(2) ? null : xx.float()
    }

    function Rx(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          color: sx(xx),
          colour: sx(xx),
          fontWeight: px(xx),
          fontStyle: sx(xx),
          fontSize: sx(xx),
          opacity: Ex(xx)
        }
      }(xx)
    }

    function Ux(xx) {
      return {
        str: ex(xx),
        style: Rx(xx),
        clickableUrl: sx(xx)
      }
    }

    function qx(xx) {
      return xx.str()
    }

    function Lx(xx) {
      return xx.uo(qx)
    }

    function Vx(xx) {
      return 0 === xx.index(2) ? null : Lx(xx)
    }

    function wx(xx) {
      return {
        type: xx.str(),
        progress: xx.float(),
        width: sx(xx),
        height: sx(xx),
        colours: Vx(xx),
        backgroundColour: sx(xx)
      }
    }

    function Bx(xx) {
      return {
        type: xx.str(),
        action: xx.str(),
        style: Rx(xx)
      }
    }

    function Zx(xx) {
      const Hx = xx.index(7);
      return 0 === Hx ? {
        string: xx.str()
      } : 1 === Hx ? {
        entityName: bx(xx)
      } : 2 === Hx ? {
        translatedText: mx(xx)
      } : 3 === Hx ? {
        styledIcon: lx(xx)
      } : 4 === Hx ? {
        nx: Ux(xx)
      } : 5 === Hx ? {
        styledProgressBar: wx(xx)
      } : {
        styledKeyBinding: Bx(xx)
      }
    }

    function gx(xx) {
      return xx.uo(Zx)
    }
    const Cx = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function kx(xx) {
      return Cx[xx.index(5)]
    }

    function yx(xx) {
      return 0 === xx.index(2) ? null : xx.double()
    }

    function vx(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          LO: yx(xx),
          VO: xx.double(),
          wO: xx.double(),
          BO: xx.bool(),
          description: gx(xx),
          ZO: xx.str(),
          scale: yx(xx),
          rotation: yx(xx)
        }
      }(xx)
    }

    function xH(xx) {
      return 0 === xx.index(2) ? null : xx.bool()
    }

    function HH(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          CO: xx.double(),
          icon: xx.str(),
          label: gx(xx),
          kO: xx.bool(),
          scale: yx(xx),
          rotation: yx(xx),
          yO: xH(xx)
        }
      }(xx)
    }

    function OH(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          LO: yx(xx),
          Hr: xx.double(),
          rr: xx.double(),
          Kr: xx.double(),
          gravity: xx.double(),
          hr: xx.double(),
          cr: xx.double(),
          Jr: xx.double(),
          BO: xx.bool(),
          description: gx(xx),
          icon: sx(xx)
        }
      }(xx)
    }

    function rH(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          speed: xx.double(),
          Sr: xx.double(),
          label: gx(xx),
          icon: sx(xx),
          scale: yx(xx),
          rotation: yx(xx)
        }
      }(xx)
    }

    function KH(xx) {
      return 0 === xx.index(2) ? null : xx.long()
    }

    function hH(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          ir: xx.long(),
          Xr: xx.double(),
          Ir: xx.double(),
          jr: KH(xx),
          label: gx(xx),
          icon: sx(xx)
        }
      }(xx)
    }

    function cH(xx) {
      return {
        type: kx(xx),
        progressBar: vx(xx),
        timedClick: HH(xx),
        gravityBar: OH(xx),
        precisionBar: rH(xx),
        rhythmClick: hH(xx)
      }
    }
    const JH = ["playerGone", "rateLimited"];

    function tH(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return JH[xx.index(2)]
      }(xx)
    }

    function SH(xx) {
      return xx.float()
    }

    function DH(xx) {
      return xx.uo(SH)
    }

    function oH(xx) {
      return 0 === xx.index(2) ? null : DH(xx)
    }

    function iH(xx) {
      return 0 === xx.index(2) ? null : gx(xx)
    }

    function XH(xx) {
      return xx.long()
    }

    function IH(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return xx.uo(XH)
      }(xx)
    }

    function jH(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          Dx: xx.str(),
          Nx: xx.long()
        }
      }(xx)
    }

    function NH(xx) {
      const Hx = xx.index(3);
      return 0 === Hx ? null : 1 === Hx ? xx.str() : mx(xx)
    }

    function AH(xx) {
      return {
        mH: xx.str(),
        sH: xx.str(),
        nH: xx.str()
      }
    }

    function fH(xx) {
      return {
        Zr: xx.str(),
        gr: sx(xx),
        Cr: sx(xx),
        kr: Lx(xx)
      }
    }

    function TH(xx) {
      return xx.uo(fH)
    }

    function aH(xx) {
      return {
        kH: xx.str(),
        x: xx.long(),
        y: xx.long(),
        z: xx.long()
      }
    }

    function PH(xx) {
      return xx.uo(aH)
    }

    function zH(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          aO: xx.float(),
          PO: xx.long(),
          zO: xx.long()
        }
      }(xx)
    }

    function WH(xx) {
      return {
        blockName: xx.str(),
        DO: xx.bool(),
        oO: xx.bool(),
        iO: xx.bool(),
        XO: xx.float(),
        IO: xx.float(),
        jO: xx.long(),
        AO: zH(xx)
      }
    }

    function YH(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return xx.uo(WH)
      }(xx)
    }

    function FH(xx) {
      return {
        JO: xx.str(),
        tO: YH(xx)
      }
    }

    function uH(xx) {
      return {
        blockName: xx.str(),
        frequency: xx.float()
      }
    }

    function dH(xx) {
      return xx.uo(uH)
    }

    function GH(xx) {
      return {
        FO: xx.str(),
        uO: xx.str(),
        frequency: xx.float(),
        dO: dH(xx)
      }
    }

    function bH(xx) {
      return xx.uo(GH)
    }

    function MH(xx) {
      return {
        blockName: xx.str(),
        radius: xx.long(),
        QO: xx.long(),
        HO: xx.long(),
        OO: xx.long(),
        mO: xx.float()
      }
    }

    function QH(xx) {
      return xx.uo(MH)
    }

    function mH(xx) {
      return {
        HO: xx.long(),
        OO: xx.long(),
        rO: xx.long(),
        KO: xx.bool(),
        hO: FH(xx),
        WO: bH(xx),
        bO: QH(xx)
      }
    }

    function sH(xx) {
      return xx.uo(mH)
    }

    function nH(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          name: xx.str(),
          eO: sx(xx)
        }
      }(xx)
    }

    function lH(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          terrain: nH(xx),
          pO: QH(xx)
        }
      }(xx)
    }

    function eH(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          layers: sH(xx),
          sO: lH(xx)
        }
      }(xx)
    }
  },
  43330: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      D: () => Nx,
      F: () => ux,
      H: () => Qx,
      I: () => Ix,
      J: () => sx,
      M: () => fx,
      N: () => Ax,
      O: () => Tx,
      S: () => zx,
      c: () => Kx,
      g: () => mx,
      i: () => Mx,
      k: () => Xx,
      l: () => jx,
      p: () => Gx,
      q: () => Yx,
      r: () => dx,
      s: () => Fx,
      v: () => Wx,
      x: () => bx,
      y: () => ax,
      z: () => Px
    });
    var rx = Ox(3200);
    const Kx = {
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

    function hx(xx, Hx) {
      return !ArrayBuffer.isView(xx) || xx instanceof DataView ? Array.isArray(xx) ? xx.map((xx => Hx(xx))) : xx : Array.from(xx, (xx => Hx(xx)))
    }

    function cx(xx) {
      if ("string" !== typeof xx) return xx;
      for (let Hx = 0; Hx < xx.length; Hx++) {
        const Ox = xx.charCodeAt(Hx);
        if (Ox >= 55296 && Ox <= 57343) return tx.decode(Jx.encode(xx))
      }
      return xx
    }
    const Jx = new TextEncoder,
      tx = new TextDecoder;

    function Sx(xx) {
      return xx
    }
    let Dx;

    function ox(xx) {
      return null === xx || "object" !== typeof xx ? xx : [cx(xx.policy), cx(xx.Nc)]
    }

    function ix(xx) {
      return null === xx || "object" !== typeof xx ? xx : [hx(xx.zx, Sx), hx(xx.Lc, Sx)]
    }

    function Xx(xx) {
      return null === (Hx = xx) || "object" !== typeof Hx ? Hx : [cx(Hx.Uc), cx(Hx.qc)];
      var Hx
    }

    function Ix(xx) {
      return null === (Hx = xx) || "object" !== typeof Hx ? Hx : [Hx.id, Hx.St];
      var Hx
    }

    function jx(xx) {
      return null === (Hx = xx) || "object" !== typeof Hx ? Hx : [Hx.KH, cx(Hx.hH), Hx.cH, cx(Hx.SH), Hx.XH, Hx.IH, Hx.QJ, cx(Hx.mJ), cx(Hx.sJ)];
      var Hx
    }

    function Nx(xx) {
      return null === (Hx = xx) || "object" !== typeof Hx ? Hx : [hx(Hx.FJ, Sx), Hx.uJ];
      var Hx
    }

    function Ax(xx) {
      return null === (Hx = xx) || "object" !== typeof Hx ? Hx : [hx(Hx.zc, (xx => cx(xx))), cx(Hx.Wc), Hx.Yc];
      var Hx
    }

    function fx(xx) {
      return null === (Hx = xx) || "object" !== typeof Hx ? Hx : [hx(Hx.jJ, Sx), cx(Hx.NJ), cx(Hx.AJ), Hx.fJ];
      var Hx
    }

    function Tx(xx) {
      return null === (Hx = xx) || "object" !== typeof Hx ? Hx : [cx(Hx.sH), cx(Hx.nH)];
      var Hx
    }

    function ax(xx) {
      return null === (Hx = xx) || "object" !== typeof Hx ? Hx : [cx(Hx.Ic)];
      var Hx
    }

    function Px(xx) {
      return cx(xx)
    }

    function zx(xx) {
      return null === (Hx = xx) || "object" !== typeof Hx ? Hx : [cx(Hx.Mt), cx(Hx.Qt), cx(Hx.policy), cx(Hx.Nc), hx(Hx.st, (xx => cx(xx)))];
      var Hx
    }

    function Wx(xx) {
      return ox(xx)
    }

    function Yx(xx) {
      return ox(xx)
    }

    function Fx(xx) {
      return null === (Hx = xx) || "object" !== typeof Hx ? Hx : [cx(Hx.dJ)];
      var Hx
    }

    function ux(xx) {
      return xx
    }

    function dx(xx) {
      return null === (Hx = xx) || "object" !== typeof Hx ? Hx : [cx(Hx.Zc), cx(Hx.gc)];
      var Hx
    }

    function Gx(xx) {
      return cx(xx)
    }

    function bx(xx) {
      return ix(xx)
    }

    function Mx(xx) {
      return ix(xx)
    }

    function Qx(xx) {
      return null === (Hx = xx) || "object" !== typeof Hx ? Hx : [cx(Hx.gJ)];
      var Hx
    }

    function mx(xx) {
      return (Dx ??= (0, rx.d)().map((xx => xx.name)), Dx).map((Hx => {
        return "string" === typeof(Ox = xx[Hx]) ? cx(Ox) : hx(Ox, Sx);
        var Ox
      }))
    }

    function sx(xx) {
      return null === (Hx = xx) || "object" !== typeof Hx ? Hx : [Hx.Ft, Hx.ut, Hx.dt];
      var Hx
    }
  },
  10872: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Kx,
      g: () => hx
    });
    var rx = Ox(10824);
    const Kx = "Air",
      hx = Object.freeze(new rx.f(Kx, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  41632: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx,
      f: () => Jx
    });
    var rx = Ox(409),
      Kx = Ox(5555);
    const hx = new Set(Kx.k),
      cx = new Map;

    function Jx(xx, Hx) {
      let Ox = cx.get(Hx);
      void 0 === Ox && (Ox = new Map, cx.set(Hx, Ox));
      let Kx = Ox.get(xx);
      return void 0 === Kx && (Kx = `${xx}${(0,rx.z)(Hx)}`, Ox.set(xx, Kx)), Kx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);