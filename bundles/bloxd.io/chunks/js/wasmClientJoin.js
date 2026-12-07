export const id = 78;
export const ids = [78];
export const modules = {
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
  57995: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      joinRoom: () => sx,
      leaveHeldSeat: () => cx,
      resumeRoom: () => wx
    });
    var Zx = gx(739),
      Px = gx(1455),
      Ux = gx(8568),
      bx = gx(44701),
      Fx = gx(6824),
      fx = gx(39558),
      zx = gx(44837);
    const kx = Uint8Array.of(13, ...(0, bx.f)(Zx.d));
    async function sx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await ax(xx, px, gx)
      } catch (Px) {
        var Zx;
        const Ux = await (null === (Zx = px.optionsAfterRefusal) || void 0 === Zx ? void 0 : Zx.call(px, Px));
        if (!Ux) throw Px;
        return ax(xx, {
          ...px,
          joinOptions: Ux
        }, {
          ...gx,
          early: void 0
        })
      }
    }
    async function ax(xx, px, gx) {
      var Zx;
      const {
        signal: Ux
      } = gx, bx = () => (0, zx.g)(px.endpoint, px.roomName, px.joinOptions, gx), {
        early: Fx
      } = gx, fx = Fx ? null !== (Zx = await Fx.take(Ux)) && void 0 !== Zx ? Zx : await Fx.reserveInstead(bx, Ux) : await bx();
      return (0, Px.o)(Ux), Ix(xx, px.endpoint, fx, gx, !1)
    }
    async function wx(xx, px, gx, Zx) {
      let Ux = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const bx = await (0, zx.f)(px, gx, Zx, Ux);
      return (0, Px.o)(Ux.signal), Ix(xx, px, bx, Ux, !0)
    }

    function Nx(xx, px, gx) {
      const Zx = (0, zx.i)(xx, px);
      return gx.createSocket ? gx.createSocket(Zx) : new WebSocket(Zx)
    }

    function lx(xx, px, gx) {
      var Zx;
      let Px = !1;
      return (null !== (Zx = xx.setTimer) && void 0 !== Zx ? Zx : (xx, px) => {
        setTimeout(xx, px)
      })((() => {
        Px || px()
      }), gx), () => {
        Px = !0
      }
    }
    async function Ix(xx, px, gx, Zx, bx) {
      const {
        signal: zx
      } = Zx, sx = Nx(px, gx, Zx);
      let ax = !1,
        wx = null,
        Ix = null;
      const cx = [];
      let vx = !1,
        dx = !1;
      const Yx = xx => {
        var px;
        dx = !0, null === (px = Ix) || void 0 === px || px.reject(new fx.e("the room socket closed before the resume", "closed", xx.code))
      };
      bx && sx.addEventListener("close", Yx);
      const qx = (xx, px) => {
          var gx;
          if (xx === (bx ? Fx.J.Resumed : Fx.J.Activated)) vx = !0, null === (gx = Ix) || void 0 === gx || gx.resolve();
          else if (!bx || xx !== Fx.J.ResumeRefused && xx !== Fx.J.Activated)
            if (xx === Fx.J.Error) {
              var Zx;
              null === (Zx = Ix) || void 0 === Zx || Zx.reject(new fx.e(`the room refused the join (code ${px})`, "roomError", px))
            } else {
              var Px;
              null === (Px = Ix) || void 0 === Px || Px.reject(new fx.e("the room socket closed before the join", "closed", px, null, ax))
            }
          else {
            var Ux;
            null === (Ux = Ix) || void 0 === Ux || Ux.reject(new fx.t("the core refused the resume: it held no game"))
          }
        },
        hx = xx.onConnection(((xx, px, gx) => {
          null === wx ? cx.push([xx, px, gx]) : xx === wx && qx(px, gx)
        })),
        nx = xx.attachSocket(sx);
      if (null === nx) throw hx(), new fx.e("the core could not take the room socket", "attach");
      var ox;
      (wx = nx, bx) && (null === (ox = Zx.onAttached) || void 0 === ox || ox.call(Zx));
      const Lx = bx ? null : new Ux.d((() => {
        var px, gx;
        null === (px = xx.flushNet) || void 0 === px || px.call(xx), null === (gx = Ix) || void 0 === gx || gx.reject(new Ux.f(ax ? "socket" : "socket_unopened"))
      }));
      sx.addEventListener("open", (() => {
        ax = !0, null === Lx || void 0 === Lx || Lx.socketOpened()
      }), {
        once: !0
      });
      let Tx = !1;
      const Cx = () => {
        if (Tx) return;
        if (Tx = !0, hx(), bx && (sx.removeEventListener("close", Yx), !vx && !(null !== zx && void 0 !== zx && zx.aborted && (0, Px.d)(zx) instanceof fx.v))) return void(dx || xx.closeSocket(nx));
        vx && xx.leaveRoom(nx) || xx.sendRaw(nx, fx.n) ? lx(Zx, (() => {
          xx.closeSocket(nx)
        }), fx.g) : xx.closeSocket(nx)
      };
      try {
        await new Promise(((px, gx) => {
          const Zx = () => {
            var px;
            bx && (null === (px = xx.flushNet) || void 0 === px || px.call(xx));
            gx((0, Px.d)(zx))
          };
          null === zx || void 0 === zx || zx.addEventListener("abort", Zx, {
            once: !0
          }), Ix = {
            resolve: () => {
              null === zx || void 0 === zx || zx.removeEventListener("abort", Zx), px()
            },
            reject: xx => {
              null === zx || void 0 === zx || zx.removeEventListener("abort", Zx), gx(xx)
            }
          };
          for (const [xx, Px, Ux] of cx.splice(0)) xx === wx && qx(Px, Ux)
        })), null === Lx || void 0 === Lx || Lx.answered()
      } catch (Hx) {
        throw Cx(), Hx
      } finally {
        null === Lx || void 0 === Lx || Lx.stop()
      }
      bx && sx.removeEventListener("close", Yx);
      return {
        conn: nx,
        seat: gx,
        leave: Cx,
        detach: () => {
          Tx = !0, hx()
        },
        endJoinAd: () => !Tx && xx.sendRaw(nx, kx)
      }
    }
    async function cx(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const Px = Nx(xx, await (0, zx.f)(xx, px, gx, Zx), Zx);
        Px.binaryType = "arraybuffer", await new Promise((xx => {
          const px = lx(Zx, (() => {
            Px.close(), xx()
          }), fx.g);
          Px.addEventListener("open", (() => {
            Px.send(fx.n)
          })), Px.addEventListener("close", (() => {
            px(), xx()
          }))
        }))
      } catch (Px) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", Px)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);