export const id = 77;
export const ids = [77];
export const modules = {
  44181: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os,
      c: () => ps
    });
    const ks = new TextDecoder;

    function os(ss) {
      const Cs = new Es(ss),
        ts = Cs.value();
      if (Cs.at !== ss.length) throw new Error(`msgpack: ${ss.length-Cs.at} bytes after the value`);
      return ts
    }
    class Es {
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
        const Cs = this.at;
        if (Cs + ss > this.bytes.length) throw new Error(`msgpack: ${ss} bytes past the end at ${Cs}`);
        return this.at = Cs + ss, Cs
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
        const Cs = this.take(8);
        return ss ? this.view.getBigInt64(Cs, !1) : this.view.getBigUint64(Cs, !1)
      }
      str(ss) {
        const Cs = this.take(ss),
          ts = this.bytes;
        if (ss < 16) {
          let os = "";
          for (let Es = Cs; Es < Cs + ss; Es++) {
            const Ps = ts[Es];
            if (Ps >= 128) return ks.decode(ts.subarray(Cs, Cs + ss));
            os += String.fromCharCode(Ps)
          }
          return os
        }
        return ks.decode(ts.subarray(Cs, Cs + ss))
      }
      bin(ss) {
        const Cs = this.take(ss);
        return this.bytes.subarray(Cs, Cs + ss)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(ss) {
        this.enter();
        const Cs = [];
        for (let ts = 0; ts < ss; ts++) Cs.push(this.value());
        return this.depth--, Cs
      }
      map(ss) {
        this.enter();
        const Cs = {};
        for (let ts = 0; ts < ss; ts++) {
          const ss = this.value(),
            ts = this.value();
          Cs["__proto__" === ss ? "__proto_" : String(ss)] = ts
        }
        return this.depth--, Cs
      }
      ext(ss) {
        const Cs = this.view.getInt8(this.take(1)),
          ts = this.take(ss);
        if (0 !== Cs) {
          if (-1 === Cs) {
            if (1 === ss) return new Date(NaN);
            if (4 === ss) return new Date(1e3 * this.view.getUint32(ts, !1));
            if (8 === ss) {
              const ss = this.view.getUint32(ts, !1),
                Cs = ss >>> 2,
                ks = 4294967296 * (3 & ss) + this.view.getUint32(ts + 4, !1);
              return new Date(1e3 * ks + Cs / 1e6)
            }
            if (12 === ss) {
              const ss = this.view.getUint32(ts, !1),
                Cs = 4294967296 * this.view.getInt32(ts + 4, !1) + this.view.getUint32(ts + 8, !1);
              return new Date(1e3 * Cs + ss / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${Cs} of ${ss} bytes`)
        }
      }
    }
    const Ps = new TextEncoder,
      Os = -(2n ** 63n),
      zs = 2n ** 63n - 1n,
      hs = 2n ** 64n - 1n;

    function ps(ss) {
      const Cs = new xs;
      return Cs.value(ss, 0), Cs.bytes()
    }
    class xs {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(ss, Cs) {
        if (Cs > 512) throw new Error("msgpack: nested too deep");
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
              for (const ts of ss) this.value(ts, Cs + 1)
            } else {
              var ts, ks;
              if (Object.getPrototypeOf(ss) !== Object.prototype && null !== Object.getPrototypeOf(ss)) throw new Error(`msgpack: can't encode a ${null!==(ts=null===(ks=ss.constructor)||void 0===ks?void 0:ks.name)&&void 0!==ts?ts:"object"}`);
              {
                const ts = Object.keys(ss);
                this.head(ts.length, 222, 128, 222, 223);
                for (const ks of ts) this.string(ks), this.value(ss[ks], Cs + 1)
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
        const Cs = ss >= Os && ss <= zs;
        if (!Cs && (ss < 0n || ss > hs)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(Cs ? 211 : 207), this.room(8), Cs ? this.view.setBigInt64(this.at, ss, !1) : this.view.setBigUint64(this.at, ss, !1), this.at += 8
      }
      string(ss) {
        const Cs = Ps.encode(ss);
        this.head(Cs.length, 217, 160, 218, 219), this.room(Cs.length), this.buf.set(Cs, this.at), this.at += Cs.length
      }
      head(ss, Cs, ts, ks, os) {
        ts >= 0 && ss < (160 === ts ? 32 : 16) ? this.u8(ts | ss) : Cs !== ks && ss < 256 ? (this.u8(Cs), this.u8(ss)) : ss < 65536 ? (this.u8(ks), this.u16(ss)) : (this.u8(os), this.u32(ss))
      }
      room(ss) {
        if (this.at + ss <= this.buf.length) return;
        let Cs = 2 * this.buf.length;
        for (; Cs < this.at + ss;) Cs *= 2;
        const ts = new Uint8Array(Cs);
        ts.set(this.buf.subarray(0, this.at)), this.buf = ts, this.view = new DataView(ts.buffer)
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
  57439: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      joinRoom: () => xs,
      leaveHeldSeat: () => Ms,
      resumeRoom: () => qs
    });
    var ks = ts(692),
      os = ts(1444),
      Es = ts(8403),
      Ps = ts(44181),
      Os = ts(6656),
      zs = ts(39163),
      hs = ts(44309);
    const ps = Uint8Array.of(13, ...(0, Ps.c)(ks.d));
    async function xs(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await Ds(ss, Cs, ts)
      } catch (os) {
        var ks;
        const Es = await (null === (ks = Cs.optionsAfterRefusal) || void 0 === ks ? void 0 : ks.call(Cs, os));
        if (!Es) throw os;
        return Ds(ss, {
          ...Cs,
          joinOptions: Es
        }, {
          ...ts,
          early: void 0
        })
      }
    }
    async function Ds(ss, Cs, ts) {
      var ks;
      const {
        signal: Es
      } = ts, Ps = () => (0, hs.g)(Cs.endpoint, Cs.roomName, Cs.joinOptions, ts), {
        early: Os
      } = ts, zs = Os ? null !== (ks = await Os.take(Es)) && void 0 !== ks ? ks : await Os.reserveInstead(Ps, Es) : await Ps();
      return (0, os.x)(Es), Ts(ss, Cs.endpoint, zs, ts, !1)
    }
    async function qs(ss, Cs, ts, ks) {
      let Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const Ps = await (0, hs.c)(Cs, ts, ks, Es);
      return (0, os.x)(Es.signal), Ts(ss, Cs, Ps, Es, !0)
    }

    function fs(ss, Cs, ts) {
      const ks = (0, hs.k)(ss, Cs);
      return ts.createSocket ? ts.createSocket(ks) : new WebSocket(ks)
    }

    function Hs(ss, Cs, ts) {
      var ks;
      let os = !1;
      return (null !== (ks = ss.setTimer) && void 0 !== ks ? ks : (ss, Cs) => {
        setTimeout(ss, Cs)
      })((() => {
        os || Cs()
      }), ts), () => {
        os = !0
      }
    }
    async function Ts(ss, Cs, ts, ks, Ps) {
      const {
        signal: hs
      } = ks, xs = fs(Cs, ts, ks);
      let Ds = !1,
        qs = null,
        Ts = null;
      const Ms = [];
      let ws = !1,
        Xs = !1;
      const As = ss => {
        var Cs;
        Xs = !0, null === (Cs = Ts) || void 0 === Cs || Cs.reject(new zs.e("the room socket closed before the resume", "closed", ss.code))
      };
      Ps && xs.addEventListener("close", As);
      const Ss = (ss, Cs) => {
          var ts;
          if (ss === (Ps ? Os.J.Resumed : Os.J.Activated)) ws = !0, null === (ts = Ts) || void 0 === ts || ts.resolve();
          else if (!Ps || ss !== Os.J.ResumeRefused && ss !== Os.J.Activated)
            if (ss === Os.J.Error) {
              var ks;
              null === (ks = Ts) || void 0 === ks || ks.reject(new zs.e(`the room refused the join (code ${Cs})`, "roomError", Cs))
            } else {
              var os;
              null === (os = Ts) || void 0 === os || os.reject(new zs.e("the room socket closed before the join", "closed", Cs, null, Ds))
            }
          else {
            var Es;
            null === (Es = Ts) || void 0 === Es || Es.reject(new zs.x("the core refused the resume: it held no game"))
          }
        },
        us = ss.onConnection(((ss, Cs, ts) => {
          null === qs ? Ms.push([ss, Cs, ts]) : ss === qs && Ss(Cs, ts)
        })),
        ns = ss.attachSocket(xs);
      if (null === ns) throw us(), new zs.e("the core could not take the room socket", "attach");
      var vs;
      (qs = ns, Ps) && (null === (vs = ks.onAttached) || void 0 === vs || vs.call(ks));
      const ls = Ps ? null : new Es.c((() => {
        var Cs, ts;
        null === (Cs = ss.flushNet) || void 0 === Cs || Cs.call(ss), null === (ts = Ts) || void 0 === ts || ts.reject(new Es.d(Ds ? "socket" : "socket_unopened"))
      }));
      xs.addEventListener("open", (() => {
        Ds = !0, null === ls || void 0 === ls || ls.socketOpened()
      }), {
        once: !0
      });
      let Vs = !1;
      const Gs = () => {
        if (Vs) return;
        if (Vs = !0, us(), Ps && (xs.removeEventListener("close", As), !ws && !(null !== hs && void 0 !== hs && hs.aborted && (0, os.f)(hs) instanceof zs.B))) return void(Xs || ss.closeSocket(ns));
        ws && ss.leaveRoom(ns) || ss.sendRaw(ns, zs.q) ? Hs(ks, (() => {
          ss.closeSocket(ns)
        }), zs.i) : ss.closeSocket(ns)
      };
      try {
        await new Promise(((Cs, ts) => {
          const ks = () => {
            var Cs;
            Ps && (null === (Cs = ss.flushNet) || void 0 === Cs || Cs.call(ss));
            ts((0, os.f)(hs))
          };
          null === hs || void 0 === hs || hs.addEventListener("abort", ks, {
            once: !0
          }), Ts = {
            resolve: () => {
              null === hs || void 0 === hs || hs.removeEventListener("abort", ks), Cs()
            },
            reject: ss => {
              null === hs || void 0 === hs || hs.removeEventListener("abort", ks), ts(ss)
            }
          };
          for (const [ss, os, Es] of Ms.splice(0)) ss === qs && Ss(os, Es)
        })), null === ls || void 0 === ls || ls.answered()
      } catch (as) {
        throw Gs(), as
      } finally {
        null === ls || void 0 === ls || ls.stop()
      }
      Ps && xs.removeEventListener("close", As);
      return {
        conn: ns,
        seat: ts,
        leave: Gs,
        detach: () => {
          Vs = !0, us()
        },
        endJoinAd: () => !Vs && ss.sendRaw(ns, ps)
      }
    }
    async function Ms(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const os = fs(ss, await (0, hs.c)(ss, Cs, ts, ks), ks);
        os.binaryType = "arraybuffer", await new Promise((ss => {
          const Cs = Hs(ks, (() => {
            os.close(), ss()
          }), zs.i);
          os.addEventListener("open", (() => {
            os.send(zs.q)
          })), os.addEventListener("close", (() => {
            Cs(), ss()
          }))
        }))
      } catch (os) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", os)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);