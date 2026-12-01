export const id = 71;
export const ids = [71];
export const modules = {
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
  55979: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      joinRoom: () => ox,
      leaveHeldSeat: () => Ax,
      resumeRoom: () => Xx
    });
    var rx = Ox(170),
      Kx = Ox(1379),
      hx = Ox(38547),
      cx = Ox(43357),
      Jx = Ox(5956),
      tx = Ox(38603),
      Sx = Ox(43503);
    const Dx = Uint8Array.of(13, ...(0, cx.f)(rx.g));
    async function ox(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await ix(xx, Hx, Ox)
      } catch (Kx) {
        var rx;
        const hx = await (null === (rx = Hx.optionsAfterRefusal) || void 0 === rx ? void 0 : rx.call(Hx, Kx));
        if (!hx) throw Kx;
        return ix(xx, {
          ...Hx,
          joinOptions: hx
        }, {
          ...Ox,
          early: void 0
        })
      }
    }
    async function ix(xx, Hx, Ox) {
      var rx;
      const {
        signal: hx
      } = Ox, cx = () => (0, Sx.f)(Hx.endpoint, Hx.roomName, Hx.joinOptions, Ox), {
        early: Jx
      } = Ox, tx = Jx ? null !== (rx = await Jx.take(hx)) && void 0 !== rx ? rx : await Jx.reserveInstead(cx, hx) : await cx();
      return (0, Kx.p)(hx), Nx(xx, Hx.endpoint, tx, Ox, !1)
    }
    async function Xx(xx, Hx, Ox, rx) {
      let hx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const cx = await (0, Sx.d)(Hx, Ox, rx, hx);
      return (0, Kx.p)(hx.signal), Nx(xx, Hx, cx, hx, !0)
    }

    function Ix(xx, Hx, Ox) {
      const rx = (0, Sx.h)(xx, Hx);
      return Ox.createSocket ? Ox.createSocket(rx) : new WebSocket(rx)
    }

    function jx(xx, Hx, Ox) {
      var rx;
      let Kx = !1;
      return (null !== (rx = xx.setTimer) && void 0 !== rx ? rx : (xx, Hx) => {
        setTimeout(xx, Hx)
      })((() => {
        Kx || Hx()
      }), Ox), () => {
        Kx = !0
      }
    }
    async function Nx(xx, Hx, Ox, rx, cx) {
      const {
        signal: Sx
      } = rx, ox = Ix(Hx, Ox, rx);
      let ix = !1,
        Xx = null,
        Nx = null;
      const Ax = [];
      let fx = !1,
        Tx = !1;
      const ax = xx => {
        var Hx;
        Tx = !0, null === (Hx = Nx) || void 0 === Hx || Hx.reject(new tx.d("the room socket closed before the resume", "closed", xx.code))
      };
      cx && ox.addEventListener("close", ax);
      const Px = (xx, Hx) => {
          var Ox;
          if (xx === (cx ? Jx.A.Resumed : Jx.A.Activated)) fx = !0, null === (Ox = Nx) || void 0 === Ox || Ox.resolve();
          else if (!cx || xx !== Jx.A.ResumeRefused && xx !== Jx.A.Activated)
            if (xx === Jx.A.Error) {
              var rx;
              null === (rx = Nx) || void 0 === rx || rx.reject(new tx.d(`the room refused the join (code ${Hx})`, "roomError", Hx))
            } else {
              var Kx;
              null === (Kx = Nx) || void 0 === Kx || Kx.reject(new tx.d("the room socket closed before the join", "closed", Hx, null, ix))
            }
          else {
            var hx;
            null === (hx = Nx) || void 0 === hx || hx.reject(new tx.o("the core refused the resume: it held no game"))
          }
        },
        zx = xx.onConnection(((xx, Hx, Ox) => {
          null === Xx ? Ax.push([xx, Hx, Ox]) : xx === Xx && Px(Hx, Ox)
        })),
        Wx = xx.attachSocket(ox);
      if (null === Wx) throw zx(), new tx.d("the core could not take the room socket", "attach");
      var Yx;
      (Xx = Wx, cx) && (null === (Yx = rx.onAttached) || void 0 === Yx || Yx.call(rx));
      const Fx = cx ? null : new hx.d((() => {
        var Hx, Ox;
        null === (Hx = xx.flushNet) || void 0 === Hx || Hx.call(xx), null === (Ox = Nx) || void 0 === Ox || Ox.reject(new hx.e(ix ? "socket" : "socket_unopened"))
      }));
      ox.addEventListener("open", (() => {
        ix = !0, null === Fx || void 0 === Fx || Fx.socketOpened()
      }), {
        once: !0
      });
      let ux = !1;
      const dx = () => {
        if (ux) return;
        if (ux = !0, zx(), cx && (ox.removeEventListener("close", ax), !fx && !(null !== Sx && void 0 !== Sx && Sx.aborted && (0, Kx.g)(Sx) instanceof tx.s))) return void(Tx || xx.closeSocket(Wx));
        fx && xx.leaveRoom(Wx) || xx.sendRaw(Wx, tx.k) ? jx(rx, (() => {
          xx.closeSocket(Wx)
        }), tx.f) : xx.closeSocket(Wx)
      };
      try {
        await new Promise(((Hx, Ox) => {
          const rx = () => {
            var Hx;
            cx && (null === (Hx = xx.flushNet) || void 0 === Hx || Hx.call(xx));
            Ox((0, Kx.g)(Sx))
          };
          null === Sx || void 0 === Sx || Sx.addEventListener("abort", rx, {
            once: !0
          }), Nx = {
            resolve: () => {
              null === Sx || void 0 === Sx || Sx.removeEventListener("abort", rx), Hx()
            },
            reject: xx => {
              null === Sx || void 0 === Sx || Sx.removeEventListener("abort", rx), Ox(xx)
            }
          };
          for (const [xx, Kx, hx] of Ax.splice(0)) xx === Xx && Px(Kx, hx)
        })), null === Fx || void 0 === Fx || Fx.answered()
      } catch (Gx) {
        throw dx(), Gx
      } finally {
        null === Fx || void 0 === Fx || Fx.stop()
      }
      cx && ox.removeEventListener("close", ax);
      return {
        conn: Wx,
        seat: Ox,
        leave: dx,
        detach: () => {
          ux = !0, zx()
        },
        endJoinAd: () => !ux && xx.sendRaw(Wx, Dx)
      }
    }
    async function Ax(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const Kx = Ix(xx, await (0, Sx.d)(xx, Hx, Ox, rx), rx);
        Kx.binaryType = "arraybuffer", await new Promise((xx => {
          const Hx = jx(rx, (() => {
            Kx.close(), xx()
          }), tx.f);
          Kx.addEventListener("open", (() => {
            Kx.send(tx.k)
          })), Kx.addEventListener("close", (() => {
            Hx(), xx()
          }))
        }))
      } catch (Kx) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", Kx)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);