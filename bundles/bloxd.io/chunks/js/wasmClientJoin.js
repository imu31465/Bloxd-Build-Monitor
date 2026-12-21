export const id = 85;
export const ids = [85];
export const modules = {
  43901: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk,
      f: () => Uk
    });
    const rk = new TextDecoder;

    function Yk(kk) {
      const Rk = new Qk(kk),
        jk = Rk.value();
      if (Rk.at !== kk.length) throw new Error(`msgpack: ${kk.length-Rk.at} bytes after the value`);
      return jk
    }
    class Qk {
      constructor(kk) {
        this.bytes = kk, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(kk.buffer, kk.byteOffset, kk.byteLength)
      }
      value() {
        const kk = this.u8();
        if (kk <= 127) return kk;
        if (kk >= 224) return kk - 256;
        if (kk >= 128 && kk <= 143) return this.map(15 & kk);
        if (kk >= 144 && kk <= 159) return this.array(15 & kk);
        if (kk >= 160 && kk <= 191) return this.str(31 & kk);
        switch (kk) {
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
            throw new Error(`msgpack: unknown byte 0x${kk.toString(16)} at ${this.at-1}`)
        }
      }
      take(kk) {
        const Rk = this.at;
        if (Rk + kk > this.bytes.length) throw new Error(`msgpack: ${kk} bytes past the end at ${Rk}`);
        return this.at = Rk + kk, Rk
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
      int64(kk) {
        const Rk = this.take(8);
        return kk ? this.view.getBigInt64(Rk, !1) : this.view.getBigUint64(Rk, !1)
      }
      str(kk) {
        const Rk = this.take(kk),
          jk = this.bytes;
        if (kk < 16) {
          let Yk = "";
          for (let Qk = Rk; Qk < Rk + kk; Qk++) {
            const wk = jk[Qk];
            if (wk >= 128) return rk.decode(jk.subarray(Rk, Rk + kk));
            Yk += String.fromCharCode(wk)
          }
          return Yk
        }
        return rk.decode(jk.subarray(Rk, Rk + kk))
      }
      bin(kk) {
        const Rk = this.take(kk);
        return this.bytes.subarray(Rk, Rk + kk)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(kk) {
        this.enter();
        const Rk = [];
        for (let jk = 0; jk < kk; jk++) Rk.push(this.value());
        return this.depth--, Rk
      }
      map(kk) {
        this.enter();
        const Rk = {};
        for (let jk = 0; jk < kk; jk++) {
          const kk = this.value(),
            jk = this.value();
          Rk["__proto__" === kk ? "__proto_" : String(kk)] = jk
        }
        return this.depth--, Rk
      }
      ext(kk) {
        const Rk = this.view.getInt8(this.take(1)),
          jk = this.take(kk);
        if (0 !== Rk) {
          if (-1 === Rk) {
            if (1 === kk) return new Date(NaN);
            if (4 === kk) return new Date(1e3 * this.view.getUint32(jk, !1));
            if (8 === kk) {
              const kk = this.view.getUint32(jk, !1),
                Rk = kk >>> 2,
                rk = 4294967296 * (3 & kk) + this.view.getUint32(jk + 4, !1);
              return new Date(1e3 * rk + Rk / 1e6)
            }
            if (12 === kk) {
              const kk = this.view.getUint32(jk, !1),
                Rk = 4294967296 * this.view.getInt32(jk + 4, !1) + this.view.getUint32(jk + 8, !1);
              return new Date(1e3 * Rk + kk / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${Rk} of ${kk} bytes`)
        }
      }
    }
    const wk = new TextEncoder,
      Tk = -(2n ** 63n),
      ck = 2n ** 63n - 1n,
      yk = 2n ** 64n - 1n;

    function Uk(kk) {
      const Rk = new Ak;
      return Rk.value(kk, 0), Rk.bytes()
    }
    class Ak {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(kk, Rk) {
        if (Rk > 512) throw new Error("msgpack: nested too deep");
        switch (typeof kk) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(kk ? 195 : 194);
          case "number":
            return void this.number(kk);
          case "bigint":
            return void this.bigint(kk);
          case "string":
            return void this.string(kk);
          case "object":
            if (null === kk) this.u8(192);
            else if (kk instanceof Uint8Array) this.head(kk.length, 196, -1, 197, 198), this.room(kk.length), this.buf.set(kk, this.at), this.at += kk.length;
            else if (Array.isArray(kk)) {
              this.head(kk.length, 220, 144, 220, 221);
              for (const jk of kk) this.value(jk, Rk + 1)
            } else {
              var jk, rk;
              if (Object.getPrototypeOf(kk) !== Object.prototype && null !== Object.getPrototypeOf(kk)) throw new Error(`msgpack: can't encode a ${null!==(jk=null===(rk=kk.constructor)||void 0===rk?void 0:rk.name)&&void 0!==jk?jk:"object"}`);
              {
                const jk = Object.keys(kk);
                this.head(jk.length, 222, 128, 222, 223);
                for (const rk of jk) this.string(rk), this.value(kk[rk], Rk + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof kk)
        }
      }
      number(kk) {
        Number.isInteger(kk) && kk >= -2147483648 && kk <= 4294967295 ? kk >= 0 ? kk < 128 ? this.u8(kk) : kk < 256 ? (this.u8(204), this.u8(kk)) : kk < 65536 ? (this.u8(205), this.u16(kk)) : (this.u8(206), this.u32(kk)) : kk >= -32 ? this.u8(kk + 256) : kk >= -128 ? (this.u8(208), this.u8(kk + 256)) : kk >= -32768 ? (this.u8(209), this.u16(kk + 65536)) : (this.u8(210), this.u32(kk >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, kk, !1), this.at += 8)
      }
      bigint(kk) {
        const Rk = kk >= Tk && kk <= ck;
        if (!Rk && (kk < 0n || kk > yk)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(Rk ? 211 : 207), this.room(8), Rk ? this.view.setBigInt64(this.at, kk, !1) : this.view.setBigUint64(this.at, kk, !1), this.at += 8
      }
      string(kk) {
        const Rk = wk.encode(kk);
        this.head(Rk.length, 217, 160, 218, 219), this.room(Rk.length), this.buf.set(Rk, this.at), this.at += Rk.length
      }
      head(kk, Rk, jk, rk, Yk) {
        jk >= 0 && kk < (160 === jk ? 32 : 16) ? this.u8(jk | kk) : Rk !== rk && kk < 256 ? (this.u8(Rk), this.u8(kk)) : kk < 65536 ? (this.u8(rk), this.u16(kk)) : (this.u8(Yk), this.u32(kk))
      }
      room(kk) {
        if (this.at + kk <= this.buf.length) return;
        let Rk = 2 * this.buf.length;
        for (; Rk < this.at + kk;) Rk *= 2;
        const jk = new Uint8Array(Rk);
        jk.set(this.buf.subarray(0, this.at)), this.buf = jk, this.view = new DataView(jk.buffer)
      }
      u8(kk) {
        this.room(1), this.buf[this.at++] = kk
      }
      u16(kk) {
        this.room(2), this.view.setUint16(this.at, kk, !1), this.at += 2
      }
      u32(kk) {
        this.room(4), this.view.setUint32(this.at, kk, !1), this.at += 4
      }
    }
  },
  56288: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      joinRoom: () => Ak,
      leaveHeldSeat: () => bk,
      resumeRoom: () => Ek
    });
    var rk = jk(761),
      Yk = jk(1556),
      Qk = jk(9562),
      wk = jk(43901),
      Tk = jk(7800),
      ck = jk(41720),
      yk = jk(44085);
    const Uk = Uint8Array.of(13, ...(0, wk.f)(rk.f));
    async function Ak(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await Ck(kk, Rk, jk)
      } catch (Yk) {
        var rk;
        const Qk = await (null === (rk = Rk.optionsAfterRefusal) || void 0 === rk ? void 0 : rk.call(Rk, Yk));
        if (!Qk) throw Yk;
        return Ck(kk, {
          ...Rk,
          joinOptions: Qk
        }, {
          ...jk,
          early: void 0
        })
      }
    }
    async function Ck(kk, Rk, jk) {
      var rk;
      const {
        signal: Qk
      } = jk, wk = () => (0, yk.k)(Rk.endpoint, Rk.roomName, Rk.joinOptions, jk), {
        early: Tk
      } = jk, ck = Tk ? null !== (rk = await Tk.take(Qk)) && void 0 !== rk ? rk : await Tk.reserveInstead(wk, Qk) : await wk();
      return (0, Yk.t)(Qk), Dk(kk, Rk.endpoint, ck, jk, !1)
    }
    async function Ek(kk, Rk, jk, rk) {
      let Qk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const wk = await (0, yk.h)(Rk, jk, rk, Qk);
      return (0, Yk.t)(Qk.signal), Dk(kk, Rk, wk, Qk, !0)
    }

    function Gk(kk, Rk, jk) {
      const rk = (0, yk.o)(kk, Rk);
      return jk.createSocket ? jk.createSocket(rk) : new WebSocket(rk)
    }

    function Lk(kk, Rk, jk) {
      var rk;
      let Yk = !1;
      return (null !== (rk = kk.setTimer) && void 0 !== rk ? rk : (kk, Rk) => {
        setTimeout(kk, Rk)
      })((() => {
        Yk || Rk()
      }), jk), () => {
        Yk = !0
      }
    }
    async function Dk(kk, Rk, jk, rk, wk) {
      const {
        signal: yk
      } = rk, Ak = Gk(Rk, jk, rk);
      let Ck = !1,
        Ek = null,
        Dk = null;
      const bk = [];
      let Bk = !1,
        Ik = !1;
      const dk = kk => {
        var Rk;
        Ik = !0, null === (Rk = Dk) || void 0 === Rk || Rk.reject(new ck.c("the room socket closed before the resume", "closed", kk.code))
      };
      wk && Ak.addEventListener("close", dk);
      const lk = (kk, Rk) => {
          var jk;
          if (kk === (wk ? Tk.w.Resumed : Tk.w.Activated)) Bk = !0, null === (jk = Dk) || void 0 === jk || jk.resolve();
          else if (!wk || kk !== Tk.w.ResumeRefused && kk !== Tk.w.Activated)
            if (kk === Tk.w.Error) {
              var rk;
              null === (rk = Dk) || void 0 === rk || rk.reject(new ck.c(`the room refused the join (code ${Rk})`, "roomError", Rk))
            } else {
              var Yk;
              null === (Yk = Dk) || void 0 === Yk || Yk.reject(new ck.c("the room socket closed before the join", "closed", Rk, null, Ck))
            }
          else {
            var Qk;
            null === (Qk = Dk) || void 0 === Qk || Qk.reject(new ck.o("the core refused the resume: it held no game"))
          }
        },
        Sk = kk.onConnection(((kk, Rk, jk) => {
          null === Ek ? bk.push([kk, Rk, jk]) : kk === Ek && lk(Rk, jk)
        })),
        qk = kk.attachSocket(Ak);
      if (null === qk) throw Sk(), new ck.c("the core could not take the room socket", "attach");
      var nk;
      (Ek = qk, wk) && (null === (nk = rk.onAttached) || void 0 === nk || nk.call(rk));
      const Kk = wk ? null : new Qk.c((() => {
        var Rk, jk;
        null === (Rk = kk.flushNet) || void 0 === Rk || Rk.call(kk), null === (jk = Dk) || void 0 === jk || jk.reject(new Qk.e(Ck ? "socket" : "socket_unopened"))
      }));
      Ak.addEventListener("open", (() => {
        Ck = !0, null === Kk || void 0 === Kk || Kk.socketOpened()
      }), {
        once: !0
      });
      let ak = !1;
      const pk = () => {
        if (ak) return;
        if (ak = !0, Sk(), wk && (Ak.removeEventListener("close", dk), !Bk && !(null !== yk && void 0 !== yk && yk.aborted && (0, Yk.f)(yk) instanceof ck.s))) return void(Ik || kk.closeSocket(qk));
        Bk && kk.leaveRoom(qk) || kk.sendRaw(qk, ck.i) ? Lk(rk, (() => {
          kk.closeSocket(qk)
        }), ck.d) : kk.closeSocket(qk)
      };
      try {
        await new Promise(((Rk, jk) => {
          const rk = () => {
            var Rk;
            wk && (null === (Rk = kk.flushNet) || void 0 === Rk || Rk.call(kk));
            jk((0, Yk.f)(yk))
          };
          null === yk || void 0 === yk || yk.addEventListener("abort", rk, {
            once: !0
          }), Dk = {
            resolve: () => {
              null === yk || void 0 === yk || yk.removeEventListener("abort", rk), Rk()
            },
            reject: kk => {
              null === yk || void 0 === yk || yk.removeEventListener("abort", rk), jk(kk)
            }
          };
          for (const [kk, Yk, Qk] of bk.splice(0)) kk === Ek && lk(Yk, Qk)
        })), null === Kk || void 0 === Kk || Kk.answered()
      } catch (zk) {
        throw pk(), zk
      } finally {
        null === Kk || void 0 === Kk || Kk.stop()
      }
      wk && Ak.removeEventListener("close", dk);
      return {
        conn: qk,
        seat: jk,
        leave: pk,
        detach: () => {
          ak = !0, Sk()
        },
        endJoinAd: () => !ak && kk.sendRaw(qk, Uk)
      }
    }
    async function bk(kk, Rk, jk) {
      let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const Yk = Gk(kk, await (0, yk.h)(kk, Rk, jk, rk), rk);
        Yk.binaryType = "arraybuffer", await new Promise((kk => {
          const Rk = Lk(rk, (() => {
            Yk.close(), kk()
          }), ck.d);
          Yk.addEventListener("open", (() => {
            Yk.send(ck.i)
          })), Yk.addEventListener("close", (() => {
            Rk(), kk()
          }))
        }))
      } catch (Yk) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", Yk)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);