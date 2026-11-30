export const id = 71;
export const ids = [71];
export const modules = {
  43005: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ws,
      c: () => Us
    });
    const Ts = new TextDecoder;

    function ws(ss) {
      const Qs = new Ds(ss),
        fs = Qs.value();
      if (Qs.at !== ss.length) throw new Error(`msgpack: ${ss.length-Qs.at} bytes after the value`);
      return fs
    }
    class Ds {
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
        const Qs = this.at;
        if (Qs + ss > this.bytes.length) throw new Error(`msgpack: ${ss} bytes past the end at ${Qs}`);
        return this.at = Qs + ss, Qs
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
        const Qs = this.take(8);
        return ss ? this.view.getBigInt64(Qs, !1) : this.view.getBigUint64(Qs, !1)
      }
      str(ss) {
        const Qs = this.take(ss),
          fs = this.bytes;
        if (ss < 16) {
          let ws = "";
          for (let Ds = Qs; Ds < Qs + ss; Ds++) {
            const Ks = fs[Ds];
            if (Ks >= 128) return Ts.decode(fs.subarray(Qs, Qs + ss));
            ws += String.fromCharCode(Ks)
          }
          return ws
        }
        return Ts.decode(fs.subarray(Qs, Qs + ss))
      }
      bin(ss) {
        const Qs = this.take(ss);
        return this.bytes.subarray(Qs, Qs + ss)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(ss) {
        this.enter();
        const Qs = [];
        for (let fs = 0; fs < ss; fs++) Qs.push(this.value());
        return this.depth--, Qs
      }
      map(ss) {
        this.enter();
        const Qs = {};
        for (let fs = 0; fs < ss; fs++) {
          const ss = this.value(),
            fs = this.value();
          Qs["__proto__" === ss ? "__proto_" : String(ss)] = fs
        }
        return this.depth--, Qs
      }
      ext(ss) {
        const Qs = this.view.getInt8(this.take(1)),
          fs = this.take(ss);
        if (0 !== Qs) {
          if (-1 === Qs) {
            if (1 === ss) return new Date(NaN);
            if (4 === ss) return new Date(1e3 * this.view.getUint32(fs, !1));
            if (8 === ss) {
              const ss = this.view.getUint32(fs, !1),
                Qs = ss >>> 2,
                Ts = 4294967296 * (3 & ss) + this.view.getUint32(fs + 4, !1);
              return new Date(1e3 * Ts + Qs / 1e6)
            }
            if (12 === ss) {
              const ss = this.view.getUint32(fs, !1),
                Qs = 4294967296 * this.view.getInt32(fs + 4, !1) + this.view.getUint32(fs + 8, !1);
              return new Date(1e3 * Qs + ss / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${Qs} of ${ss} bytes`)
        }
      }
    }
    const Ks = new TextEncoder,
      ls = -(2n ** 63n),
      Fs = 2n ** 63n - 1n,
      vs = 2n ** 64n - 1n;

    function Us(ss) {
      const Qs = new Hs;
      return Qs.value(ss, 0), Qs.bytes()
    }
    class Hs {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(ss, Qs) {
        if (Qs > 512) throw new Error("msgpack: nested too deep");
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
              for (const fs of ss) this.value(fs, Qs + 1)
            } else {
              var fs, Ts;
              if (Object.getPrototypeOf(ss) !== Object.prototype && null !== Object.getPrototypeOf(ss)) throw new Error(`msgpack: can't encode a ${null!==(fs=null===(Ts=ss.constructor)||void 0===Ts?void 0:Ts.name)&&void 0!==fs?fs:"object"}`);
              {
                const fs = Object.keys(ss);
                this.head(fs.length, 222, 128, 222, 223);
                for (const Ts of fs) this.string(Ts), this.value(ss[Ts], Qs + 1)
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
        const Qs = ss >= ls && ss <= Fs;
        if (!Qs && (ss < 0n || ss > vs)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(Qs ? 211 : 207), this.room(8), Qs ? this.view.setBigInt64(this.at, ss, !1) : this.view.setBigUint64(this.at, ss, !1), this.at += 8
      }
      string(ss) {
        const Qs = Ks.encode(ss);
        this.head(Qs.length, 217, 160, 218, 219), this.room(Qs.length), this.buf.set(Qs, this.at), this.at += Qs.length
      }
      head(ss, Qs, fs, Ts, ws) {
        fs >= 0 && ss < (160 === fs ? 32 : 16) ? this.u8(fs | ss) : Qs !== Ts && ss < 256 ? (this.u8(Qs), this.u8(ss)) : ss < 65536 ? (this.u8(Ts), this.u16(ss)) : (this.u8(ws), this.u32(ss))
      }
      room(ss) {
        if (this.at + ss <= this.buf.length) return;
        let Qs = 2 * this.buf.length;
        for (; Qs < this.at + ss;) Qs *= 2;
        const fs = new Uint8Array(Qs);
        fs.set(this.buf.subarray(0, this.at)), this.buf = fs, this.view = new DataView(fs.buffer)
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
  55410: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      joinRoom: () => Hs,
      leaveHeldSeat: () => ys,
      resumeRoom: () => Bs
    });
    var Ts = fs(155),
      ws = fs(1284),
      Ds = fs(38223),
      Ks = fs(43005),
      ls = fs(5926),
      Fs = fs(38270),
      vs = fs(43150);
    const Us = Uint8Array.of(13, ...(0, Ks.c)(Ts.f));
    async function Hs(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await as(ss, Qs, fs)
      } catch (ws) {
        var Ts;
        const Ds = await (null === (Ts = Qs.optionsAfterRefusal) || void 0 === Ts ? void 0 : Ts.call(Qs, ws));
        if (!Ds) throw ws;
        return as(ss, {
          ...Qs,
          joinOptions: Ds
        }, {
          ...fs,
          early: void 0
        })
      }
    }
    async function as(ss, Qs, fs) {
      var Ts;
      const {
        signal: Ds
      } = fs, Ks = () => (0, vs.i)(Qs.endpoint, Qs.roomName, Qs.joinOptions, fs), {
        early: ls
      } = fs, Fs = ls ? null !== (Ts = await ls.take(Ds)) && void 0 !== Ts ? Ts : await ls.reserveInstead(Ks, Ds) : await Ks();
      return (0, ws.p)(Ds), Ms(ss, Qs.endpoint, Fs, fs, !1)
    }
    async function Bs(ss, Qs, fs, Ts) {
      let Ds = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const Ks = await (0, vs.f)(Qs, fs, Ts, Ds);
      return (0, ws.p)(Ds.signal), Ms(ss, Qs, Ks, Ds, !0)
    }

    function Os(ss, Qs, fs) {
      const Ts = (0, vs.m)(ss, Qs);
      return fs.createSocket ? fs.createSocket(Ts) : new WebSocket(Ts)
    }

    function As(ss, Qs, fs) {
      var Ts;
      let ws = !1;
      return (null !== (Ts = ss.setTimer) && void 0 !== Ts ? Ts : (ss, Qs) => {
        setTimeout(ss, Qs)
      })((() => {
        ws || Qs()
      }), fs), () => {
        ws = !0
      }
    }
    async function Ms(ss, Qs, fs, Ts, Ks) {
      const {
        signal: vs
      } = Ts, Hs = Os(Qs, fs, Ts);
      let as = !1,
        Bs = null,
        Ms = null;
      const ys = [];
      let es = !1,
        ns = !1;
      const Ns = ss => {
        var Qs;
        ns = !0, null === (Qs = Ms) || void 0 === Qs || Qs.reject(new Fs.d("the room socket closed before the resume", "closed", ss.code))
      };
      Ks && Hs.addEventListener("close", Ns);
      const cs = (ss, Qs) => {
          var fs;
          if (ss === (Ks ? ls.y.Resumed : ls.y.Activated)) es = !0, null === (fs = Ms) || void 0 === fs || fs.resolve();
          else if (!Ks || ss !== ls.y.ResumeRefused && ss !== ls.y.Activated)
            if (ss === ls.y.Error) {
              var Ts;
              null === (Ts = Ms) || void 0 === Ts || Ts.reject(new Fs.d(`the room refused the join (code ${Qs})`, "roomError", Qs))
            } else {
              var ws;
              null === (ws = Ms) || void 0 === ws || ws.reject(new Fs.d("the room socket closed before the join", "closed", Qs, null, as))
            }
          else {
            var Ds;
            null === (Ds = Ms) || void 0 === Ds || Ds.reject(new Fs.k("the core refused the resume: it held no game"))
          }
        },
        Gs = ss.onConnection(((ss, Qs, fs) => {
          null === Bs ? ys.push([ss, Qs, fs]) : ss === Bs && cs(Qs, fs)
        })),
        Cs = ss.attachSocket(Hs);
      if (null === Cs) throw Gs(), new Fs.d("the core could not take the room socket", "attach");
      var ks;
      (Bs = Cs, Ks) && (null === (ks = Ts.onAttached) || void 0 === ks || ks.call(Ts));
      const hs = Ks ? null : new Ds.d((() => {
        var Qs, fs;
        null === (Qs = ss.flushNet) || void 0 === Qs || Qs.call(ss), null === (fs = Ms) || void 0 === fs || fs.reject(new Ds.g(as ? "socket" : "socket_unopened"))
      }));
      Hs.addEventListener("open", (() => {
        as = !0, null === hs || void 0 === hs || hs.socketOpened()
      }), {
        once: !0
      });
      let Zs = !1;
      const Ls = () => {
        if (Zs) return;
        if (Zs = !0, Gs(), Ks && (Hs.removeEventListener("close", Ns), !es && !(null !== vs && void 0 !== vs && vs.aborted && (0, ws.d)(vs) instanceof Fs.m))) return void(ns || ss.closeSocket(Cs));
        es && ss.leaveRoom(Cs) || ss.sendRaw(Cs, Fs.i) ? As(Ts, (() => {
          ss.closeSocket(Cs)
        }), Fs.e) : ss.closeSocket(Cs)
      };
      try {
        await new Promise(((Qs, fs) => {
          const Ts = () => {
            var Qs;
            Ks && (null === (Qs = ss.flushNet) || void 0 === Qs || Qs.call(ss));
            fs((0, ws.d)(vs))
          };
          null === vs || void 0 === vs || vs.addEventListener("abort", Ts, {
            once: !0
          }), Ms = {
            resolve: () => {
              null === vs || void 0 === vs || vs.removeEventListener("abort", Ts), Qs()
            },
            reject: ss => {
              null === vs || void 0 === vs || vs.removeEventListener("abort", Ts), fs(ss)
            }
          };
          for (const [ss, ws, Ds] of ys.splice(0)) ss === Bs && cs(ws, Ds)
        })), null === hs || void 0 === hs || hs.answered()
      } catch (ds) {
        throw Ls(), ds
      } finally {
        null === hs || void 0 === hs || hs.stop()
      }
      Ks && Hs.removeEventListener("close", Ns);
      return {
        conn: Cs,
        seat: fs,
        leave: Ls,
        detach: () => {
          Zs = !0, Gs()
        },
        endJoinAd: () => !Zs && ss.sendRaw(Cs, Us)
      }
    }
    async function ys(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const ws = Os(ss, await (0, vs.f)(ss, Qs, fs, Ts), Ts);
        ws.binaryType = "arraybuffer", await new Promise((ss => {
          const Qs = As(Ts, (() => {
            ws.close(), ss()
          }), Fs.e);
          ws.addEventListener("open", (() => {
            ws.send(Fs.i)
          })), ws.addEventListener("close", (() => {
            Qs(), ss()
          }))
        }))
      } catch (ws) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", ws)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);