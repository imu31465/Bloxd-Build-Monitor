export const id = 80;
export const ids = [80];
export const modules = {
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
  54379: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      joinRoom: () => px,
      leaveHeldSeat: () => Sx,
      resumeRoom: () => Px
    });
    var Kx = Hx(727),
      rx = Hx(1415),
      vx = Hx(8868),
      Bx = Hx(42108),
      ox = Hx(7155),
      fx = Hx(40094),
      cx = Hx(42272);
    const Tx = Uint8Array.of(13, ...(0, Bx.f)(Kx.f));
    async function px(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await hx(xx, Ex, Hx)
      } catch (rx) {
        var Kx;
        const vx = await (null === (Kx = Ex.optionsAfterRefusal) || void 0 === Kx ? void 0 : Kx.call(Ex, rx));
        if (!vx) throw rx;
        return hx(xx, {
          ...Ex,
          joinOptions: vx
        }, {
          ...Hx,
          early: void 0
        })
      }
    }
    async function hx(xx, Ex, Hx) {
      var Kx;
      const {
        signal: vx
      } = Hx, Bx = () => (0, cx.g)(Ex.endpoint, Ex.roomName, Ex.joinOptions, Hx), {
        early: ox
      } = Hx, fx = ox ? null !== (Kx = await ox.take(vx)) && void 0 !== Kx ? Kx : await ox.reserveInstead(Bx, vx) : await Bx();
      return (0, rx.x)(vx), Yx(xx, Ex.endpoint, fx, Hx, !1)
    }
    async function Px(xx, Ex, Hx, Kx) {
      let vx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const Bx = await (0, cx.f)(Ex, Hx, Kx, vx);
      return (0, rx.x)(vx.signal), Yx(xx, Ex, Bx, vx, !0)
    }

    function Zx(xx, Ex, Hx) {
      const Kx = (0, cx.i)(xx, Ex);
      return Hx.createSocket ? Hx.createSocket(Kx) : new WebSocket(Kx)
    }

    function jx(xx, Ex, Hx) {
      var Kx;
      let rx = !1;
      return (null !== (Kx = xx.setTimer) && void 0 !== Kx ? Kx : (xx, Ex) => {
        setTimeout(xx, Ex)
      })((() => {
        rx || Ex()
      }), Hx), () => {
        rx = !0
      }
    }
    async function Yx(xx, Ex, Hx, Kx, Bx) {
      const {
        signal: cx
      } = Kx, px = Zx(Ex, Hx, Kx);
      let hx = !1,
        Px = null,
        Yx = null;
      const Sx = [];
      let dx = !1,
        Gx = !1;
      const ux = xx => {
        var Ex;
        Gx = !0, null === (Ex = Yx) || void 0 === Ex || Ex.reject(new fx.e("the room socket closed before the resume", "closed", xx.code))
      };
      Bx && px.addEventListener("close", ux);
      const ax = (xx, Ex) => {
          var Hx;
          if (xx === (Bx ? ox.G.Resumed : ox.G.Activated)) dx = !0, null === (Hx = Yx) || void 0 === Hx || Hx.resolve();
          else if (!Bx || xx !== ox.G.ResumeRefused && xx !== ox.G.Activated)
            if (xx === ox.G.Error) {
              var Kx;
              null === (Kx = Yx) || void 0 === Kx || Kx.reject(new fx.e(`the room refused the join (code ${Ex})`, "roomError", Ex))
            } else {
              var rx;
              null === (rx = Yx) || void 0 === rx || rx.reject(new fx.e("the room socket closed before the join", "closed", Ex, null, hx))
            }
          else {
            var vx;
            null === (vx = Yx) || void 0 === vx || vx.reject(new fx.r("the core refused the resume: it held no game"))
          }
        },
        Rx = xx.onConnection(((xx, Ex, Hx) => {
          null === Px ? Sx.push([xx, Ex, Hx]) : xx === Px && ax(Ex, Hx)
        })),
        tx = xx.attachSocket(px);
      if (null === tx) throw Rx(), new fx.e("the core could not take the room socket", "attach");
      var Ax;
      (Px = tx, Bx) && (null === (Ax = Kx.onAttached) || void 0 === Ax || Ax.call(Kx));
      const bx = Bx ? null : new vx.c((() => {
        var Ex, Hx;
        null === (Ex = xx.flushNet) || void 0 === Ex || Ex.call(xx), null === (Hx = Yx) || void 0 === Hx || Hx.reject(new vx.d(hx ? "socket" : "socket_unopened"))
      }));
      px.addEventListener("open", (() => {
        hx = !0, null === bx || void 0 === bx || bx.socketOpened()
      }), {
        once: !0
      });
      let Qx = !1;
      const nx = () => {
        if (Qx) return;
        if (Qx = !0, Rx(), Bx && (px.removeEventListener("close", ux), !dx && !(null !== cx && void 0 !== cx && cx.aborted && (0, rx.i)(cx) instanceof fx.v))) return void(Gx || xx.closeSocket(tx));
        dx && xx.leaveRoom(tx) || xx.sendRaw(tx, fx.l) ? jx(Kx, (() => {
          xx.closeSocket(tx)
        }), fx.g) : xx.closeSocket(tx)
      };
      try {
        await new Promise(((Ex, Hx) => {
          const Kx = () => {
            var Ex;
            Bx && (null === (Ex = xx.flushNet) || void 0 === Ex || Ex.call(xx));
            Hx((0, rx.i)(cx))
          };
          null === cx || void 0 === cx || cx.addEventListener("abort", Kx, {
            once: !0
          }), Yx = {
            resolve: () => {
              null === cx || void 0 === cx || cx.removeEventListener("abort", Kx), Ex()
            },
            reject: xx => {
              null === cx || void 0 === cx || cx.removeEventListener("abort", Kx), Hx(xx)
            }
          };
          for (const [xx, rx, vx] of Sx.splice(0)) xx === Px && ax(rx, vx)
        })), null === bx || void 0 === bx || bx.answered()
      } catch (wx) {
        throw nx(), wx
      } finally {
        null === bx || void 0 === bx || bx.stop()
      }
      Bx && px.removeEventListener("close", ux);
      return {
        conn: tx,
        seat: Hx,
        leave: nx,
        detach: () => {
          Qx = !0, Rx()
        },
        endJoinAd: () => !Qx && xx.sendRaw(tx, Tx)
      }
    }
    async function Sx(xx, Ex, Hx) {
      let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const rx = Zx(xx, await (0, cx.f)(xx, Ex, Hx, Kx), Kx);
        rx.binaryType = "arraybuffer", await new Promise((xx => {
          const Ex = jx(Kx, (() => {
            rx.close(), xx()
          }), fx.g);
          rx.addEventListener("open", (() => {
            rx.send(fx.l)
          })), rx.addEventListener("close", (() => {
            Ex(), xx()
          }))
        }))
      } catch (rx) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", rx)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);