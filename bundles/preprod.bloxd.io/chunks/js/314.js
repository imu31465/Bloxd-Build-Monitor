export const id = 314;
export const ids = [314];
export const modules = {
  42103: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => fx,
      f: () => ox,
      h: () => Bx
    });
    var Kx = Hx(42108),
      rx = Hx(7155),
      vx = Hx(42110);

    function Bx(xx) {
      return xx.payloadKind === rx.tc.Msgpack ? (0, Kx.b)(xx.payload) : void 0
    }

    function ox(xx, Ex) {
      if (Ex.payloadKind === rx.tc.Bytes || Ex.payloadKind === rx.tc.MsgpackBin) return (0, vx.d)(xx, Ex.payload)
    }

    function fx(xx) {
      return null !== xx && "object" === typeof xx
    }
  },
  42115: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => px,
      d: () => hx,
      f: () => Px,
      g: () => Tx,
      j: () => Yx
    });
    var Kx = Hx(7155),
      rx = Hx(40052);
    const vx = new Map,
      Bx = new Set,
      ox = new Set;
    let fx = 0,
      cx = 0;

    function Tx(xx, Ex) {
      let Hx = vx.get(xx);
      return Hx || (Hx = new Set, vx.set(xx, Hx)), Hx.add(Ex), () => {
        Hx.delete(Ex)
      }
    }

    function px() {
      return 0 !== fx
    }

    function hx(xx) {
      return Bx.add(xx), () => {
        Bx.delete(xx)
      }
    }

    function Px(xx) {
      return ox.add(xx), () => {
        ox.delete(xx)
      }
    }
    const Zx = "A raw message listener threw";

    function jx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bx;
      for (const Kx of Ex) try {
        Kx()
      } catch (Hx) {
        xx ? (0, rx.k)(Hx, Zx) : console.error(Zx, Hx)
      }
    }
    const Yx = {
      fire: function(xx) {
        if ("connection" === xx.type) {
          const Ex = xx.phase === Kx.G.Activated && xx.conn !== fx && xx.conn > cx,
            Hx = (xx.phase === Kx.G.Left || xx.phase === Kx.G.Closed) && xx.conn === fx;
          return void(Ex || Hx ? (fx = Ex ? xx.conn : 0, jx(!0)) : xx.phase === Kx.G.Resumed && 0 !== fx && xx.conn > cx && (fx = xx.conn, jx(!0, ox)))
        }
        const Ex = vx.get(xx.TT);
        if (Ex && xx.conn === fx && 0 !== fx)
          for (const Kx of Ex) try {
            Kx(xx)
          } catch (Hx) {
            (0, rx.k)(Hx, Zx)
          }
      },
      close: function(xx) {
        cx = Math.max(cx, xx, fx), 0 !== fx && (fx = 0, jx(!1))
      }
    }
  },
  42108: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => rx,
      f: () => Tx
    });
    const Kx = new TextDecoder;

    function rx(xx) {
      const Ex = new vx(xx),
        Hx = Ex.value();
      if (Ex.at !== xx.length) throw new Error(`msgpack: ${xx.length-Ex.at} bytes after the value`);
      return Hx
    }
    class vx {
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
        const Ex = this.at;
        if (Ex + xx > this.bytes.length) throw new Error(`msgpack: ${xx} bytes past the end at ${Ex}`);
        return this.at = Ex + xx, Ex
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
        const Ex = this.take(8);
        return xx ? this.view.getBigInt64(Ex, !1) : this.view.getBigUint64(Ex, !1)
      }
      str(xx) {
        const Ex = this.take(xx),
          Hx = this.bytes;
        if (xx < 16) {
          let rx = "";
          for (let vx = Ex; vx < Ex + xx; vx++) {
            const Bx = Hx[vx];
            if (Bx >= 128) return Kx.decode(Hx.subarray(Ex, Ex + xx));
            rx += String.fromCharCode(Bx)
          }
          return rx
        }
        return Kx.decode(Hx.subarray(Ex, Ex + xx))
      }
      bin(xx) {
        const Ex = this.take(xx);
        return this.bytes.subarray(Ex, Ex + xx)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(xx) {
        this.enter();
        const Ex = [];
        for (let Hx = 0; Hx < xx; Hx++) Ex.push(this.value());
        return this.depth--, Ex
      }
      map(xx) {
        this.enter();
        const Ex = {};
        for (let Hx = 0; Hx < xx; Hx++) {
          const xx = this.value(),
            Hx = this.value();
          Ex["__proto__" === xx ? "__proto_" : String(xx)] = Hx
        }
        return this.depth--, Ex
      }
      ext(xx) {
        const Ex = this.view.getInt8(this.take(1)),
          Hx = this.take(xx);
        if (0 !== Ex) {
          if (-1 === Ex) {
            if (1 === xx) return new Date(NaN);
            if (4 === xx) return new Date(1e3 * this.view.getUint32(Hx, !1));
            if (8 === xx) {
              const xx = this.view.getUint32(Hx, !1),
                Ex = xx >>> 2,
                Kx = 4294967296 * (3 & xx) + this.view.getUint32(Hx + 4, !1);
              return new Date(1e3 * Kx + Ex / 1e6)
            }
            if (12 === xx) {
              const xx = this.view.getUint32(Hx, !1),
                Ex = 4294967296 * this.view.getInt32(Hx + 4, !1) + this.view.getUint32(Hx + 8, !1);
              return new Date(1e3 * Ex + xx / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${Ex} of ${xx} bytes`)
        }
      }
    }
    const Bx = new TextEncoder,
      ox = -(2n ** 63n),
      fx = 2n ** 63n - 1n,
      cx = 2n ** 64n - 1n;

    function Tx(xx) {
      const Ex = new px;
      return Ex.value(xx, 0), Ex.bytes()
    }
    class px {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(xx, Ex) {
        if (Ex > 512) throw new Error("msgpack: nested too deep");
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
              for (const Hx of xx) this.value(Hx, Ex + 1)
            } else {
              var Hx, Kx;
              if (Object.getPrototypeOf(xx) !== Object.prototype && null !== Object.getPrototypeOf(xx)) throw new Error(`msgpack: can't encode a ${null!==(Hx=null===(Kx=xx.constructor)||void 0===Kx?void 0:Kx.name)&&void 0!==Hx?Hx:"object"}`);
              {
                const Hx = Object.keys(xx);
                this.head(Hx.length, 222, 128, 222, 223);
                for (const Kx of Hx) this.string(Kx), this.value(xx[Kx], Ex + 1)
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
        const Ex = xx >= ox && xx <= fx;
        if (!Ex && (xx < 0n || xx > cx)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(Ex ? 211 : 207), this.room(8), Ex ? this.view.setBigInt64(this.at, xx, !1) : this.view.setBigUint64(this.at, xx, !1), this.at += 8
      }
      string(xx) {
        const Ex = Bx.encode(xx);
        this.head(Ex.length, 217, 160, 218, 219), this.room(Ex.length), this.buf.set(Ex, this.at), this.at += Ex.length
      }
      head(xx, Ex, Hx, Kx, rx) {
        Hx >= 0 && xx < (160 === Hx ? 32 : 16) ? this.u8(Hx | xx) : Ex !== Kx && xx < 256 ? (this.u8(Ex), this.u8(xx)) : xx < 65536 ? (this.u8(Kx), this.u16(xx)) : (this.u8(rx), this.u32(xx))
      }
      room(xx) {
        if (this.at + xx <= this.buf.length) return;
        let Ex = 2 * this.buf.length;
        for (; Ex < this.at + xx;) Ex *= 2;
        const Hx = new Uint8Array(Ex);
        Hx.set(this.buf.subarray(0, this.at)), this.buf = Hx, this.view = new DataView(Hx.buffer)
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
  42110: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx
    });
    var Kx = Hx(42100);
    const rx = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class vx {
      constructor(xx) {
        this.buf = xx, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let xx = this.u8(),
          Ex = 127 & xx,
          Hx = 128;
        for (; 128 & xx;) {
          if (Hx > 2 ** 63) throw new RangeError("avro: varint too long");
          xx = this.u8(), Ex += (127 & xx) * Hx, Hx *= 128
        }
        return Ex % 2 === 1 ? -(Ex + 1) / 2 : Ex / 2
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
          Ex = this.take(xx),
          Hx = Ex + xx;
        if (xx <= 32) {
          let xx = "";
          for (let Kx = Ex; Kx < Hx; Kx++) {
            const vx = this.buf[Kx];
            if (vx >= 128) return rx.decode(this.buf.subarray(Ex, Hx));
            xx += String.fromCharCode(vx)
          }
          return xx
        }
        return rx.decode(this.buf.subarray(Ex, Hx))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(xx) {
        const Ex = this.take(xx);
        return this.buf.slice(Ex, Ex + xx)
      }
      index(xx) {
        const Ex = this.long();
        if (!(Ex >= 0 && Ex < xx)) throw new RangeError(`avro: index ${Ex} of ${xx}`);
        return Ex
      }
      np(xx) {
        const Ex = [];
        for (let Hx = this.long(); 0 !== Hx; Hx = this.long()) {
          Hx = this.block(Hx);
          for (let Kx = 0; Kx < Hx; Kx++) Ex.push(xx(this))
        }
        return Ex
      }
      map(xx) {
        const Ex = {};
        for (let Hx = this.long(); 0 !== Hx; Hx = this.long()) {
          Hx = this.block(Hx);
          for (let Kx = 0; Kx < Hx; Kx++) {
            Ex[this.str()] = xx(this)
          }
        }
        return Ex
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(xx) {
        let Ex = xx;
        if (Ex < 0 && (Ex = -Ex, this.long()), Ex > this.buf.length - this.at) throw new RangeError(`avro: block of ${Ex} items in ${this.buf.length-this.at} bytes`);
        return Ex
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
        const Ex = this.at;
        if (xx > this.buf.length - Ex) throw new RangeError("avro: truncated");
        return this.at = Ex + xx, Ex
      }
    }

    function Bx(xx, Ex) {
      const Hx = new vx(Ex),
        rx = (0, Kx.jb)(xx, Hx);
      return Hx.end(), rx
    }
  },
  42100: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      $: () => Zx,
      D: () => nx,
      E: () => rx,
      G: () => ox,
      K: () => Px,
      N: () => bx,
      Q: () => Ax,
      U: () => Rx,
      V: () => Tx,
      Y: () => px,
      _: () => Qx,
      b: () => ax,
      d: () => Yx,
      db: () => Gx,
      f: () => Sx,
      fb: () => jx,
      i: () => dx,
      ib: () => fx,
      jb: () => wx,
      m: () => tx,
      o: () => Kx,
      r: () => vx,
      s: () => ux,
      u: () => hx,
      x: () => cx,
      z: () => Bx
    });
    const Kx = 2,
      rx = 12,
      vx = 27,
      Bx = 40,
      ox = 52,
      fx = 59,
      cx = 63,
      Tx = 83,
      px = 84,
      hx = 89,
      Px = 91,
      Zx = 93,
      jx = 94,
      Yx = 95,
      Sx = 97,
      dx = 101,
      Gx = 102,
      ux = 73,
      ax = 16,
      Rx = 86,
      tx = 60,
      Ax = 17,
      bx = 56,
      Qx = 100,
      nx = 81;

    function wx(xx, Ex) {
      switch (xx) {
        case Kx:
          return function(xx) {
            return {
              ux: ix(xx),
              bx: xx.float(),
              Qx: xx.long()
            }
          }(Ex);
        case rx:
          return function(xx) {
            return {
              aH: gx(xx),
              RH: gx(xx)
            }
          }(Ex);
        case vx:
          return function(xx) {
            return {
              Vx: xx.bool(),
              Ix: gx(xx)
            }
          }(Ex);
        case Bx:
          return Ex.str();
        case ox:
          return function(xx) {
            return {
              id: xx.long(),
              zr: BE(xx)
            }
          }(Ex);
        case fx:
          return function(xx) {
            return {
              Mx: gx(xx),
              Jx: fE(xx)
            }
          }(Ex);
        case cx:
          return Ex.str();
        case Tx:
        case px:
          return Ex.long();
        case hx:
          return function(xx) {
            return {
              VH: xx.long(),
              IH: xx.bool(),
              lH: xx.float()
            }
          }(Ex);
        case Px:
          return Ex.long();
        case Zx:
          return function(xx) {
            return {
              kx: xx.bool(),
              ox: pE(xx)
            }
          }(Ex);
        case jx:
          return function(xx) {
            return {
              id: xx.str(),
              position: TE(xx),
              AK: hE(xx),
              style: kx(xx),
              QK: xx.bool()
            }
          }(Ex);
        case Yx:
          return function(xx) {
            return {
              id: gx(xx)
            }
          }(Ex);
        case Sx:
          return function(xx) {
            return {
              KE: xx.long(),
              rE: xx.str(),
              vE: rE(xx),
              oE: rE(xx),
              fE: gx(xx),
              cE: gx(xx),
              TE: gx(xx),
              pE: gx(xx),
              hE: gx(xx),
              PE: rE(xx),
              ZE: rE(xx),
              jE: gx(xx),
              YE: gx(xx),
              SE: gx(xx)
            }
          }(Ex);
        case dx:
          return Ex.str();
        case Gx:
          return Ex.long();
        case ux:
          return function(xx) {
            return {
              uK: xx.long(),
              aK: xx.str(),
              RK: xx.float()
            }
          }(Ex);
        case ax:
          return function(xx) {
            return {
              fH: xx.bool(),
              cH: gx(xx),
              TH: xx.str(),
              pH: ZE(xx),
              hH: ZE(xx),
              PH: xx.bool(),
              ZH: xx.long(),
              jH: jE(xx)
            }
          }(Ex);
        case Rx:
          return function(xx) {
            return {
              tK: gx(xx)
            }
          }(Ex);
        case tx:
          return function(xx) {
            return {
              XE: xx.str(),
              qE: xx.str(),
              gE: YE(xx),
              VE: xx.str(),
              IE: Cx(xx),
              lE: xx.float()
            }
          }(Ex);
        case Ax:
          return function(xx) {
            return {
              XE: xx.str(),
              qE: xx.str(),
              gE: YE(xx)
            }
          }(Ex);
        case bx:
          return function(xx) {
            return xx.np(SE)
          }(Ex);
        case Qx:
          return function(xx) {
            return {
              HH: GE(xx),
              oH: ex(xx)
            }
          }(Ex);
        case nx:
          return function(xx) {
            return {
              DK: xx.bool(),
              FK: gx(xx),
              XK: aE(xx),
              gK: lE(xx)
            }
          }(Ex);
        default:
          throw new Error(`no reader for to-client message ${xx}`)
      }
    }

    function Dx(xx) {
      return {
        entityName: xx.str()
      }
    }

    function Fx(xx) {
      const Ex = xx.index(4);
      return 0 === Ex ? xx.str() : 1 === Ex ? xx.long() : 2 === Ex ? xx.bool() : Dx(xx)
    }

    function Xx(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return xx.map(Fx)
      }(xx)
    }

    function qx(xx) {
      return {
        translationKey: xx.str(),
        params: Xx(xx)
      }
    }

    function gx(xx) {
      return 0 === xx.index(2) ? null : xx.str()
    }

    function Vx(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          color: gx(xx),
          colour: gx(xx),
          fontSize: gx(xx)
        }
      }(xx)
    }

    function Ix(xx) {
      return {
        icon: xx.str(),
        style: Vx(xx)
      }
    }

    function lx(xx) {
      const Ex = xx.index(3);
      return 0 === Ex ? {
        string: xx.str()
      } : 1 === Ex ? {
        styledEntityName: Dx(xx)
      } : {
        styledTranslatedText: qx(xx)
      }
    }

    function yx(xx) {
      const Ex = xx.index(3);
      return 0 === Ex ? null : 1 === Ex ? xx.str() : xx.long()
    }

    function Ux(xx) {
      return 0 === xx.index(2) ? null : xx.float()
    }

    function kx(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          color: gx(xx),
          colour: gx(xx),
          fontWeight: yx(xx),
          fontStyle: gx(xx),
          fontSize: gx(xx),
          opacity: Ux(xx)
        }
      }(xx)
    }

    function Mx(xx) {
      return {
        str: lx(xx),
        style: kx(xx),
        clickableUrl: gx(xx)
      }
    }

    function Jx(xx) {
      return xx.str()
    }

    function ex(xx) {
      return xx.np(Jx)
    }

    function mx(xx) {
      return 0 === xx.index(2) ? null : ex(xx)
    }

    function Lx(xx) {
      return {
        type: xx.str(),
        progress: xx.float(),
        width: gx(xx),
        height: gx(xx),
        colours: mx(xx),
        backgroundColour: gx(xx)
      }
    }

    function Ox(xx) {
      return {
        type: xx.str(),
        action: xx.str(),
        style: kx(xx)
      }
    }

    function Wx(xx) {
      const Ex = xx.index(7);
      return 0 === Ex ? {
        string: xx.str()
      } : 1 === Ex ? {
        entityName: Dx(xx)
      } : 2 === Ex ? {
        translatedText: qx(xx)
      } : 3 === Ex ? {
        styledIcon: Ix(xx)
      } : 4 === Ex ? {
        Rx: Mx(xx)
      } : 5 === Ex ? {
        styledProgressBar: Lx(xx)
      } : {
        styledKeyBinding: Ox(xx)
      }
    }

    function ix(xx) {
      return xx.np(Wx)
    }
    const zx = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function Nx(xx) {
      return zx[xx.index(5)]
    }

    function Cx(xx) {
      return 0 === xx.index(2) ? null : xx.double()
    }

    function sx(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          xv: Cx(xx),
          Ev: xx.double(),
          Hv: xx.double(),
          Kv: xx.bool(),
          description: ix(xx),
          rv: xx.str(),
          scale: Cx(xx),
          rotation: Cx(xx)
        }
      }(xx)
    }

    function xE(xx) {
      return 0 === xx.index(2) ? null : xx.bool()
    }

    function EE(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          Bv: xx.double(),
          icon: xx.str(),
          label: ix(xx),
          ov: xx.bool(),
          scale: Cx(xx),
          rotation: Cx(xx),
          fv: xE(xx)
        }
      }(xx)
    }

    function HE(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          xv: Cx(xx),
          Tv: xx.double(),
          pv: xx.double(),
          hv: xx.double(),
          gravity: xx.double(),
          Pv: xx.double(),
          Zv: xx.double(),
          jv: xx.double(),
          Kv: xx.bool(),
          description: ix(xx),
          icon: gx(xx)
        }
      }(xx)
    }

    function KE(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          speed: xx.double(),
          Sv: xx.double(),
          label: ix(xx),
          icon: gx(xx),
          scale: Cx(xx),
          rotation: Cx(xx)
        }
      }(xx)
    }

    function rE(xx) {
      return 0 === xx.index(2) ? null : xx.long()
    }

    function vE(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          Gv: xx.long(),
          uv: xx.double(),
          av: xx.double(),
          Rv: rE(xx),
          label: ix(xx),
          icon: gx(xx)
        }
      }(xx)
    }

    function BE(xx) {
      return {
        type: Nx(xx),
        progressBar: sx(xx),
        timedClick: EE(xx),
        gravityBar: HE(xx),
        precisionBar: KE(xx),
        rhythmClick: vE(xx)
      }
    }
    const oE = ["playerGone", "rateLimited"];

    function fE(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return oE[xx.index(2)]
      }(xx)
    }

    function cE(xx) {
      return xx.float()
    }

    function TE(xx) {
      return xx.np(cE)
    }

    function pE(xx) {
      return 0 === xx.index(2) ? null : TE(xx)
    }

    function hE(xx) {
      return 0 === xx.index(2) ? null : ix(xx)
    }

    function PE(xx) {
      return xx.long()
    }

    function ZE(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return xx.np(PE)
      }(xx)
    }

    function jE(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          SH: xx.str(),
          dH: xx.long()
        }
      }(xx)
    }

    function YE(xx) {
      const Ex = xx.index(3);
      return 0 === Ex ? null : 1 === Ex ? xx.str() : qx(xx)
    }

    function SE(xx) {
      return {
        QH: xx.str(),
        nH: xx.str(),
        wH: xx.str()
      }
    }

    function dE(xx) {
      return {
        KH: xx.str(),
        rH: gx(xx),
        vH: gx(xx),
        BH: ex(xx)
      }
    }

    function GE(xx) {
      return xx.np(dE)
    }

    function uE(xx) {
      return {
        qK: xx.str(),
        x: xx.long(),
        y: xx.long(),
        z: xx.long()
      }
    }

    function aE(xx) {
      return xx.np(uE)
    }

    function RE(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          Kr: xx.float(),
          rr: xx.long(),
          vr: xx.long()
        }
      }(xx)
    }

    function tE(xx) {
      return {
        blockName: xx.str(),
        WK: xx.bool(),
        iK: xx.bool(),
        zK: xx.bool(),
        NK: xx.float(),
        CK: xx.float(),
        sK: xx.long(),
        Er: RE(xx)
      }
    }

    function AE(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return xx.np(tE)
      }(xx)
    }

    function bE(xx) {
      return {
        eK: xx.str(),
        mK: AE(xx)
      }
    }

    function QE(xx) {
      return {
        blockName: xx.str(),
        frequency: xx.float()
      }
    }

    function nE(xx) {
      return xx.np(QE)
    }

    function wE(xx) {
      return {
        Tr: xx.str(),
        pr: xx.str(),
        frequency: xx.float(),
        hr: nE(xx)
      }
    }

    function DE(xx) {
      return xx.np(wE)
    }

    function FE(xx) {
      return {
        blockName: xx.str(),
        radius: xx.long(),
        Yr: xx.long(),
        lK: xx.long(),
        yK: xx.long(),
        Sr: xx.float()
      }
    }

    function XE(xx) {
      return xx.np(FE)
    }

    function qE(xx) {
      return {
        lK: xx.long(),
        yK: xx.long(),
        UK: xx.long(),
        kK: xx.bool(),
        MK: bE(xx),
        Br: DE(xx),
        Zr: XE(xx)
      }
    }

    function gE(xx) {
      return xx.np(qE)
    }

    function VE(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          name: xx.str(),
          ar: gx(xx)
        }
      }(xx)
    }

    function IE(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          terrain: VE(xx),
          Rr: XE(xx)
        }
      }(xx)
    }

    function lE(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          layers: gE(xx),
          dr: IE(xx)
        }
      }(xx)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);