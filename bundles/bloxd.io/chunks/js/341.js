export const id = 341;
export const ids = [341];
export const modules = {
  44695: (xx, px, gx) => {
    gx.d(px, {
      d: () => fx,
      e: () => Fx,
      i: () => bx
    });
    var Zx = gx(44701),
      Px = gx(6824),
      Ux = gx(44706);

    function bx(xx) {
      return xx.payloadKind === Px.yc.Msgpack ? (0, Zx.c)(xx.payload) : void 0
    }

    function Fx(xx, px) {
      if (px.payloadKind === Px.yc.Bytes || px.payloadKind === Px.yc.MsgpackBin) return (0, Ux.d)(xx, px.payload)
    }

    function fx(xx) {
      return null !== xx && "object" === typeof xx
    }
  },
  44714: (xx, px, gx) => {
    gx.d(px, {
      d: () => sx,
      h: () => ax,
      k: () => wx,
      o: () => kx,
      s: () => Ix
    });
    var Zx = gx(6824),
      Px = gx(39519);
    const Ux = new Map,
      bx = new Set,
      Fx = new Set;
    let fx = 0,
      zx = 0;

    function kx(xx, px) {
      let gx = Ux.get(xx);
      return gx || (gx = new Set, Ux.set(xx, gx)), gx.add(px), () => {
        gx.delete(px)
      }
    }

    function sx() {
      return 0 !== fx
    }

    function ax(xx) {
      return bx.add(xx), () => {
        bx.delete(xx)
      }
    }

    function wx(xx) {
      return Fx.add(xx), () => {
        Fx.delete(xx)
      }
    }
    const Nx = "A raw message listener threw";

    function lx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bx;
      for (const Zx of px) try {
        Zx()
      } catch (gx) {
        xx ? (0, Px.l)(gx, Nx) : console.error(Nx, gx)
      }
    }
    const Ix = {
      fire: function(xx) {
        if ("connection" === xx.type) {
          const px = xx.phase === Zx.J.Activated && xx.conn !== fx && xx.conn > zx,
            gx = (xx.phase === Zx.J.Left || xx.phase === Zx.J.Closed) && xx.conn === fx;
          return void(px || gx ? (fx = px ? xx.conn : 0, lx(!0)) : xx.phase === Zx.J.Resumed && 0 !== fx && xx.conn > zx && (fx = xx.conn, lx(!0, Fx)))
        }
        const px = Ux.get(xx.vz);
        if (px && xx.conn === fx && 0 !== fx)
          for (const Zx of px) try {
            Zx(xx)
          } catch (gx) {
            (0, Px.l)(gx, Nx)
          }
      },
      close: function(xx) {
        zx = Math.max(zx, xx, fx), 0 !== fx && (fx = 0, lx(!1))
      }
    }
  },
  44701: (xx, px, gx) => {
    gx.d(px, {
      c: () => Px,
      f: () => kx
    });
    const Zx = new TextDecoder;

    function Px(xx) {
      const px = new Ux(xx),
        gx = px.value();
      if (px.at !== xx.length) throw new Error(`msgpack: ${xx.length-px.at} bytes after the value`);
      return gx
    }
    class Ux {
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
        const px = this.at;
        if (px + xx > this.bytes.length) throw new Error(`msgpack: ${xx} bytes past the end at ${px}`);
        return this.at = px + xx, px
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
        const px = this.take(8);
        return xx ? this.view.getBigInt64(px, !1) : this.view.getBigUint64(px, !1)
      }
      str(xx) {
        const px = this.take(xx),
          gx = this.bytes;
        if (xx < 16) {
          let Px = "";
          for (let Ux = px; Ux < px + xx; Ux++) {
            const bx = gx[Ux];
            if (bx >= 128) return Zx.decode(gx.subarray(px, px + xx));
            Px += String.fromCharCode(bx)
          }
          return Px
        }
        return Zx.decode(gx.subarray(px, px + xx))
      }
      bin(xx) {
        const px = this.take(xx);
        return this.bytes.subarray(px, px + xx)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(xx) {
        this.enter();
        const px = [];
        for (let gx = 0; gx < xx; gx++) px.push(this.value());
        return this.depth--, px
      }
      map(xx) {
        this.enter();
        const px = {};
        for (let gx = 0; gx < xx; gx++) {
          const xx = this.value(),
            gx = this.value();
          px["__proto__" === xx ? "__proto_" : String(xx)] = gx
        }
        return this.depth--, px
      }
      ext(xx) {
        const px = this.view.getInt8(this.take(1)),
          gx = this.take(xx);
        if (0 !== px) {
          if (-1 === px) {
            if (1 === xx) return new Date(NaN);
            if (4 === xx) return new Date(1e3 * this.view.getUint32(gx, !1));
            if (8 === xx) {
              const xx = this.view.getUint32(gx, !1),
                px = xx >>> 2,
                Zx = 4294967296 * (3 & xx) + this.view.getUint32(gx + 4, !1);
              return new Date(1e3 * Zx + px / 1e6)
            }
            if (12 === xx) {
              const xx = this.view.getUint32(gx, !1),
                px = 4294967296 * this.view.getInt32(gx + 4, !1) + this.view.getUint32(gx + 8, !1);
              return new Date(1e3 * px + xx / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${px} of ${xx} bytes`)
        }
      }
    }
    const bx = new TextEncoder,
      Fx = -(2n ** 63n),
      fx = 2n ** 63n - 1n,
      zx = 2n ** 64n - 1n;

    function kx(xx) {
      const px = new sx;
      return px.value(xx, 0), px.bytes()
    }
    class sx {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(xx, px) {
        if (px > 512) throw new Error("msgpack: nested too deep");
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
              for (const gx of xx) this.value(gx, px + 1)
            } else {
              var gx, Zx;
              if (Object.getPrototypeOf(xx) !== Object.prototype && null !== Object.getPrototypeOf(xx)) throw new Error(`msgpack: can't encode a ${null!==(gx=null===(Zx=xx.constructor)||void 0===Zx?void 0:Zx.name)&&void 0!==gx?gx:"object"}`);
              {
                const gx = Object.keys(xx);
                this.head(gx.length, 222, 128, 222, 223);
                for (const Zx of gx) this.string(Zx), this.value(xx[Zx], px + 1)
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
        const px = xx >= Fx && xx <= fx;
        if (!px && (xx < 0n || xx > zx)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(px ? 211 : 207), this.room(8), px ? this.view.setBigInt64(this.at, xx, !1) : this.view.setBigUint64(this.at, xx, !1), this.at += 8
      }
      string(xx) {
        const px = bx.encode(xx);
        this.head(px.length, 217, 160, 218, 219), this.room(px.length), this.buf.set(px, this.at), this.at += px.length
      }
      head(xx, px, gx, Zx, Px) {
        gx >= 0 && xx < (160 === gx ? 32 : 16) ? this.u8(gx | xx) : px !== Zx && xx < 256 ? (this.u8(px), this.u8(xx)) : xx < 65536 ? (this.u8(Zx), this.u16(xx)) : (this.u8(Px), this.u32(xx))
      }
      room(xx) {
        if (this.at + xx <= this.buf.length) return;
        let px = 2 * this.buf.length;
        for (; px < this.at + xx;) px *= 2;
        const gx = new Uint8Array(px);
        gx.set(this.buf.subarray(0, this.at)), this.buf = gx, this.view = new DataView(gx.buffer)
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
  44706: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx
    });
    var Zx = gx(44691);
    const Px = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class Ux {
      constructor(xx) {
        this.buf = xx, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let xx = this.u8(),
          px = 127 & xx,
          gx = 128;
        for (; 128 & xx;) {
          if (gx > 2 ** 63) throw new RangeError("avro: varint too long");
          xx = this.u8(), px += (127 & xx) * gx, gx *= 128
        }
        return px % 2 === 1 ? -(px + 1) / 2 : px / 2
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
          px = this.take(xx),
          gx = px + xx;
        if (xx <= 32) {
          let xx = "";
          for (let Zx = px; Zx < gx; Zx++) {
            const Ux = this.buf[Zx];
            if (Ux >= 128) return Px.decode(this.buf.subarray(px, gx));
            xx += String.fromCharCode(Ux)
          }
          return xx
        }
        return Px.decode(this.buf.subarray(px, gx))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(xx) {
        const px = this.take(xx);
        return this.buf.slice(px, px + xx)
      }
      index(xx) {
        const px = this.long();
        if (!(px >= 0 && px < xx)) throw new RangeError(`avro: index ${px} of ${xx}`);
        return px
      }
      Us(xx) {
        const px = [];
        for (let gx = this.long(); 0 !== gx; gx = this.long()) {
          gx = this.block(gx);
          for (let Zx = 0; Zx < gx; Zx++) px.push(xx(this))
        }
        return px
      }
      map(xx) {
        const px = {};
        for (let gx = this.long(); 0 !== gx; gx = this.long()) {
          gx = this.block(gx);
          for (let Zx = 0; Zx < gx; Zx++) {
            px[this.str()] = xx(this)
          }
        }
        return px
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(xx) {
        let px = xx;
        if (px < 0 && (px = -px, this.long()), px > this.buf.length - this.at) throw new RangeError(`avro: block of ${px} items in ${this.buf.length-this.at} bytes`);
        return px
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
        const px = this.at;
        if (xx > this.buf.length - px) throw new RangeError("avro: truncated");
        return this.at = px + xx, px
      }
    }

    function bx(xx, px) {
      const gx = new Ux(px),
        Px = (0, Zx.lb)(xx, gx);
      return gx.end(), Px
    }
  },
  44691: (xx, px, gx) => {
    gx.d(px, {
      $: () => Tx,
      A: () => bx,
      B: () => Cx,
      F: () => Px,
      J: () => Fx,
      N: () => wx,
      O: () => Lx,
      R: () => ox,
      T: () => hx,
      X: () => kx,
      Z: () => sx,
      cb: () => Nx,
      db: () => dx,
      e: () => qx,
      f: () => Ix,
      g: () => cx,
      gb: () => lx,
      hb: () => fx,
      k: () => vx,
      lb: () => Hx,
      m: () => nx,
      p: () => Zx,
      q: () => Ux,
      u: () => Yx,
      w: () => ax,
      x: () => zx
    });
    const Zx = 2,
      Px = 12,
      Ux = 27,
      bx = 40,
      Fx = 52,
      fx = 59,
      zx = 63,
      kx = 83,
      sx = 84,
      ax = 89,
      wx = 91,
      Nx = 93,
      lx = 94,
      Ix = 95,
      cx = 97,
      vx = 101,
      dx = 102,
      Yx = 73,
      qx = 16,
      hx = 86,
      nx = 60,
      ox = 17,
      Lx = 56,
      Tx = 100,
      Cx = 81;

    function Hx(xx, px) {
      switch (xx) {
        case Zx:
          return function(xx) {
            return {
              jZ: mx(xx),
              RZ: xx.float(),
              AZ: xx.long()
            }
          }(px);
        case Px:
          return function(xx) {
            return {
              WU: Dx(xx),
              tU: Dx(xx)
            }
          }(px);
        case Ux:
          return function(xx) {
            return {
              GU: xx.bool(),
              SU: Dx(xx)
            }
          }(px);
        case bx:
          return px.str();
        case Fx:
          return function(xx) {
            return {
              id: xx.long(),
              zg: bp(xx)
            }
          }(px);
        case fx:
          return function(xx) {
            return {
              OU: Dx(xx),
              VU: fp(xx)
            }
          }(px);
        case zx:
          return px.str();
        case kx:
        case sx:
          return px.long();
        case ax:
          return function(xx) {
            return {
              XP: xx.long(),
              yP: xx.bool(),
              DP: xx.float()
            }
          }(px);
        case wx:
          return px.long();
        case Nx:
          return function(xx) {
            return {
              dp: xx.bool(),
              Mx: sp(xx)
            }
          }(px);
        case lx:
          return function(xx) {
            return {
              id: xx.str(),
              position: kp(xx),
              xp: ap(xx),
              style: Ox(xx),
              Pp: xx.bool()
            }
          }(px);
        case Ix:
          return function(xx) {
            return {
              id: Dx(xx)
            }
          }(px);
        case cx:
          return function(xx) {
            return {
              Yp: xx.long(),
              qp: xx.str(),
              hp: Pp(xx),
              np: Pp(xx),
              Lp: Dx(xx),
              Tp: Dx(xx),
              Cp: Dx(xx),
              Hp: Dx(xx),
              Bp: Dx(xx),
              ep: Pp(xx),
              Xp: Pp(xx),
              yp: Dx(xx),
              Dp: Dx(xx),
              Jp: Dx(xx)
            }
          }(px);
        case vx:
          return px.str();
        case dx:
          return px.long();
        case Yx:
          return function(xx) {
            return {
              tg: xx.long(),
              Og: xx.str(),
              Vg: xx.float()
            }
          }(px);
        case qx:
          return function(xx) {
            return {
              Fp: xx.bool(),
              fp: Dx(xx),
              zp: xx.str(),
              kp: Np(xx),
              sp: Np(xx),
              ap: xx.bool(),
              wp: xx.long(),
              Np: lp(xx)
            }
          }(px);
        case hx:
          return function(xx) {
            return {
              OP: Dx(xx)
            }
          }(px);
        case nx:
          return function(xx) {
            return {
              Sp: xx.str(),
              rp: xx.str(),
              mp: Ip(xx),
              gU: xx.str(),
              ZU: Rx(xx),
              PU: xx.float()
            }
          }(px);
        case ox:
          return function(xx) {
            return {
              Sp: xx.str(),
              rp: xx.str(),
              mp: Ip(xx)
            }
          }(px);
        case Lx:
          return function(xx) {
            return xx.Us(cp)
          }(px);
        case Tx:
          return function(xx) {
            return {
              XU: dp(xx),
              KU: Gx(xx)
            }
          }(px);
        case Cx:
          return function(xx) {
            return {
              Sg: xx.bool(),
              ug: Dx(xx),
              ig: qp(xx),
              mg: Kp(xx)
            }
          }(px);
        default:
          throw new Error(`no reader for to-client message ${xx}`)
      }
    }

    function Bx(xx) {
      return {
        entityName: xx.str()
      }
    }

    function ex(xx) {
      const px = xx.index(4);
      return 0 === px ? xx.str() : 1 === px ? xx.long() : 2 === px ? xx.bool() : Bx(xx)
    }

    function Xx(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return xx.map(ex)
      }(xx)
    }

    function yx(xx) {
      return {
        translationKey: xx.str(),
        params: Xx(xx)
      }
    }

    function Dx(xx) {
      return 0 === xx.index(2) ? null : xx.str()
    }

    function Jx(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          color: Dx(xx),
          colour: Dx(xx),
          fontSize: Dx(xx)
        }
      }(xx)
    }

    function Qx(xx) {
      return {
        icon: xx.str(),
        style: Jx(xx)
      }
    }

    function Kx(xx) {
      const px = xx.index(3);
      return 0 === px ? {
        string: xx.str()
      } : 1 === px ? {
        styledEntityName: Bx(xx)
      } : {
        styledTranslatedText: yx(xx)
      }
    }

    function Wx(xx) {
      const px = xx.index(3);
      return 0 === px ? null : 1 === px ? xx.str() : xx.long()
    }

    function tx(xx) {
      return 0 === xx.index(2) ? null : xx.float()
    }

    function Ox(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          color: Dx(xx),
          colour: Dx(xx),
          fontWeight: Wx(xx),
          fontStyle: Dx(xx),
          fontSize: Dx(xx),
          opacity: tx(xx)
        }
      }(xx)
    }

    function Vx(xx) {
      return {
        str: Kx(xx),
        style: Ox(xx),
        clickableUrl: Dx(xx)
      }
    }

    function Mx(xx) {
      return xx.str()
    }

    function Gx(xx) {
      return xx.Us(Mx)
    }

    function Sx(xx) {
      return 0 === xx.index(2) ? null : Gx(xx)
    }

    function ux(xx) {
      return {
        type: xx.str(),
        progress: xx.float(),
        width: Dx(xx),
        height: Dx(xx),
        colours: Sx(xx),
        backgroundColour: Dx(xx)
      }
    }

    function ix(xx) {
      return {
        type: xx.str(),
        action: xx.str(),
        style: Ox(xx)
      }
    }

    function rx(xx) {
      const px = xx.index(7);
      return 0 === px ? {
        string: xx.str()
      } : 1 === px ? {
        entityName: Bx(xx)
      } : 2 === px ? {
        translatedText: yx(xx)
      } : 3 === px ? {
        styledIcon: Qx(xx)
      } : 4 === px ? {
        pp: Vx(xx)
      } : 5 === px ? {
        styledProgressBar: ux(xx)
      } : {
        styledKeyBinding: ix(xx)
      }
    }

    function mx(xx) {
      return xx.Us(rx)
    }
    const Ex = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function jx(xx) {
      return Ex[xx.index(5)]
    }

    function Rx(xx) {
      return 0 === xx.index(2) ? null : xx.double()
    }

    function Ax(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          Ng: Rx(xx),
          lg: xx.double(),
          Ig: xx.double(),
          cg: xx.bool(),
          description: mx(xx),
          vg: xx.str(),
          scale: Rx(xx),
          rotation: Rx(xx)
        }
      }(xx)
    }

    function xp(xx) {
      return 0 === xx.index(2) ? null : xx.bool()
    }

    function pp(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          Yg: xx.double(),
          icon: xx.str(),
          label: mx(xx),
          qg: xx.bool(),
          scale: Rx(xx),
          rotation: Rx(xx),
          hg: xp(xx)
        }
      }(xx)
    }

    function gp(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          Ng: Rx(xx),
          og: xx.double(),
          Lg: xx.double(),
          Tg: xx.double(),
          gravity: xx.double(),
          Cg: xx.double(),
          Hg: xx.double(),
          Bg: xx.double(),
          cg: xx.bool(),
          description: mx(xx),
          icon: Dx(xx)
        }
      }(xx)
    }

    function Zp(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          speed: xx.double(),
          yg: xx.double(),
          label: mx(xx),
          icon: Dx(xx),
          scale: Rx(xx),
          rotation: Rx(xx)
        }
      }(xx)
    }

    function Pp(xx) {
      return 0 === xx.index(2) ? null : xx.long()
    }

    function Up(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          Jg: xx.long(),
          Qg: xx.double(),
          Kg: xx.double(),
          Wg: Pp(xx),
          label: mx(xx),
          icon: Dx(xx)
        }
      }(xx)
    }

    function bp(xx) {
      return {
        type: jx(xx),
        progressBar: Ax(xx),
        timedClick: pp(xx),
        gravityBar: gp(xx),
        precisionBar: Zp(xx),
        rhythmClick: Up(xx)
      }
    }
    const Fp = ["playerGone", "rateLimited"];

    function fp(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return Fp[xx.index(2)]
      }(xx)
    }

    function zp(xx) {
      return xx.float()
    }

    function kp(xx) {
      return xx.Us(zp)
    }

    function sp(xx) {
      return 0 === xx.index(2) ? null : kp(xx)
    }

    function ap(xx) {
      return 0 === xx.index(2) ? null : mx(xx)
    }

    function wp(xx) {
      return xx.long()
    }

    function Np(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return xx.Us(wp)
      }(xx)
    }

    function lp(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          Nx: xx.str(),
          hx: xx.long()
        }
      }(xx)
    }

    function Ip(xx) {
      const px = xx.index(3);
      return 0 === px ? null : 1 === px ? xx.str() : yx(xx)
    }

    function cp(xx) {
      return {
        jP: xx.str(),
        RP: xx.str(),
        AP: xx.str()
      }
    }

    function vp(xx) {
      return {
        yU: xx.str(),
        DU: Dx(xx),
        JU: Dx(xx),
        QU: Gx(xx)
      }
    }

    function dp(xx) {
      return xx.Us(vp)
    }

    function Yp(xx) {
      return {
        rg: xx.str(),
        x: xx.long(),
        y: xx.long(),
        z: xx.long()
      }
    }

    function qp(xx) {
      return xx.Us(Yp)
    }

    function hp(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          lZ: xx.float(),
          IZ: xx.long(),
          cZ: xx.long()
        }
      }(xx)
    }

    function np(xx) {
      return {
        blockName: xx.str(),
        FZ: xx.bool(),
        fZ: xx.bool(),
        zZ: xx.bool(),
        kZ: xx.float(),
        sZ: xx.float(),
        aZ: xx.long(),
        wZ: hp(xx)
      }
    }

    function op(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return xx.Us(np)
      }(xx)
    }

    function Lp(xx) {
      return {
        PZ: xx.str(),
        UZ: op(xx)
      }
    }

    function Tp(xx) {
      return {
        blockName: xx.str(),
        frequency: xx.float()
      }
    }

    function Cp(xx) {
      return xx.Us(Tp)
    }

    function Hp(xx) {
      return {
        YZ: xx.str(),
        qZ: xx.str(),
        frequency: xx.float(),
        hZ: Cp(xx)
      }
    }

    function Bp(xx) {
      return xx.Us(Hp)
    }

    function ep(xx) {
      return {
        blockName: xx.str(),
        radius: xx.long(),
        TZ: xx.long(),
        Rg: xx.long(),
        Ag: xx.long(),
        CZ: xx.float()
      }
    }

    function Xp(xx) {
      return xx.Us(ep)
    }

    function yp(xx) {
      return {
        Rg: xx.long(),
        Ag: xx.long(),
        xZ: xx.long(),
        pZ: xx.bool(),
        gZ: Lp(xx),
        vZ: Bp(xx),
        oZ: Xp(xx)
      }
    }

    function Dp(xx) {
      return xx.Us(yp)
    }

    function Jp(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          name: xx.str(),
          XZ: Dx(xx)
        }
      }(xx)
    }

    function Qp(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          terrain: Jp(xx),
          yZ: Xp(xx)
        }
      }(xx)
    }

    function Kp(xx) {
      return 0 === xx.index(2) ? null : function(xx) {
        return {
          layers: Dp(xx),
          HZ: Qp(xx)
        }
      }(xx)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);