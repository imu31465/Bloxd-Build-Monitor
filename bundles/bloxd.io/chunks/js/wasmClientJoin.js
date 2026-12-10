export const id = 79;
export const ids = [79];
export const modules = {
  45114: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns,
      e: () => Zs
    });
    const us = new TextDecoder;

    function ns(ss) {
      const ws = new cs(ss),
        Gs = ws.value();
      if (ws.at !== ss.length) throw new Error(`msgpack: ${ss.length-ws.at} bytes after the value`);
      return Gs
    }
    class cs {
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
        const ws = this.at;
        if (ws + ss > this.bytes.length) throw new Error(`msgpack: ${ss} bytes past the end at ${ws}`);
        return this.at = ws + ss, ws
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
        const ws = this.take(8);
        return ss ? this.view.getBigInt64(ws, !1) : this.view.getBigUint64(ws, !1)
      }
      str(ss) {
        const ws = this.take(ss),
          Gs = this.bytes;
        if (ss < 16) {
          let ns = "";
          for (let cs = ws; cs < ws + ss; cs++) {
            const Es = Gs[cs];
            if (Es >= 128) return us.decode(Gs.subarray(ws, ws + ss));
            ns += String.fromCharCode(Es)
          }
          return ns
        }
        return us.decode(Gs.subarray(ws, ws + ss))
      }
      bin(ss) {
        const ws = this.take(ss);
        return this.bytes.subarray(ws, ws + ss)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(ss) {
        this.enter();
        const ws = [];
        for (let Gs = 0; Gs < ss; Gs++) ws.push(this.value());
        return this.depth--, ws
      }
      map(ss) {
        this.enter();
        const ws = {};
        for (let Gs = 0; Gs < ss; Gs++) {
          const ss = this.value(),
            Gs = this.value();
          ws["__proto__" === ss ? "__proto_" : String(ss)] = Gs
        }
        return this.depth--, ws
      }
      ext(ss) {
        const ws = this.view.getInt8(this.take(1)),
          Gs = this.take(ss);
        if (0 !== ws) {
          if (-1 === ws) {
            if (1 === ss) return new Date(NaN);
            if (4 === ss) return new Date(1e3 * this.view.getUint32(Gs, !1));
            if (8 === ss) {
              const ss = this.view.getUint32(Gs, !1),
                ws = ss >>> 2,
                us = 4294967296 * (3 & ss) + this.view.getUint32(Gs + 4, !1);
              return new Date(1e3 * us + ws / 1e6)
            }
            if (12 === ss) {
              const ss = this.view.getUint32(Gs, !1),
                ws = 4294967296 * this.view.getInt32(Gs + 4, !1) + this.view.getUint32(Gs + 8, !1);
              return new Date(1e3 * ws + ss / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${ws} of ${ss} bytes`)
        }
      }
    }
    const Es = new TextEncoder,
      Ks = -(2n ** 63n),
      bs = 2n ** 63n - 1n,
      os = 2n ** 64n - 1n;

    function Zs(ss) {
      const ws = new Us;
      return ws.value(ss, 0), ws.bytes()
    }
    class Us {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(ss, ws) {
        if (ws > 512) throw new Error("msgpack: nested too deep");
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
              for (const Gs of ss) this.value(Gs, ws + 1)
            } else {
              var Gs, us;
              if (Object.getPrototypeOf(ss) !== Object.prototype && null !== Object.getPrototypeOf(ss)) throw new Error(`msgpack: can't encode a ${null!==(Gs=null===(us=ss.constructor)||void 0===us?void 0:us.name)&&void 0!==Gs?Gs:"object"}`);
              {
                const Gs = Object.keys(ss);
                this.head(Gs.length, 222, 128, 222, 223);
                for (const us of Gs) this.string(us), this.value(ss[us], ws + 1)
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
        const ws = ss >= Ks && ss <= bs;
        if (!ws && (ss < 0n || ss > os)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(ws ? 211 : 207), this.room(8), ws ? this.view.setBigInt64(this.at, ss, !1) : this.view.setBigUint64(this.at, ss, !1), this.at += 8
      }
      string(ss) {
        const ws = Es.encode(ss);
        this.head(ws.length, 217, 160, 218, 219), this.room(ws.length), this.buf.set(ws, this.at), this.at += ws.length
      }
      head(ss, ws, Gs, us, ns) {
        Gs >= 0 && ss < (160 === Gs ? 32 : 16) ? this.u8(Gs | ss) : ws !== us && ss < 256 ? (this.u8(ws), this.u8(ss)) : ss < 65536 ? (this.u8(us), this.u16(ss)) : (this.u8(ns), this.u32(ss))
      }
      room(ss) {
        if (this.at + ss <= this.buf.length) return;
        let ws = 2 * this.buf.length;
        for (; ws < this.at + ss;) ws *= 2;
        const Gs = new Uint8Array(ws);
        Gs.set(this.buf.subarray(0, this.at)), this.buf = Gs, this.view = new DataView(Gs.buffer)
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
  58445: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      joinRoom: () => Us,
      leaveHeldSeat: () => Ms,
      resumeRoom: () => xs
    });
    var us = Gs(676),
      ns = Gs(1412),
      cs = Gs(8727),
      Es = Gs(45114),
      Ks = Gs(7073),
      bs = Gs(39965),
      os = Gs(45215);
    const Zs = Uint8Array.of(13, ...(0, Es.e)(us.g));
    async function Us(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await Ps(ss, ws, Gs)
      } catch (ns) {
        var us;
        const cs = await (null === (us = ws.optionsAfterRefusal) || void 0 === us ? void 0 : us.call(ws, ns));
        if (!cs) throw ns;
        return Ps(ss, {
          ...ws,
          joinOptions: cs
        }, {
          ...Gs,
          early: void 0
        })
      }
    }
    async function Ps(ss, ws, Gs) {
      var us;
      const {
        signal: cs
      } = Gs, Es = () => (0, os.i)(ws.endpoint, ws.roomName, ws.joinOptions, Gs), {
        early: Ks
      } = Gs, bs = Ks ? null !== (us = await Ks.take(cs)) && void 0 !== us ? us : await Ks.reserveInstead(Es, cs) : await Es();
      return (0, ns.u)(cs), Qs(ss, ws.endpoint, bs, Gs, !1)
    }
    async function xs(ss, ws, Gs, us) {
      let cs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const Es = await (0, os.e)(ws, Gs, us, cs);
      return (0, ns.u)(cs.signal), Qs(ss, ws, Es, cs, !0)
    }

    function qs(ss, ws, Gs) {
      const us = (0, os.k)(ss, ws);
      return Gs.createSocket ? Gs.createSocket(us) : new WebSocket(us)
    }

    function ks(ss, ws, Gs) {
      var us;
      let ns = !1;
      return (null !== (us = ss.setTimer) && void 0 !== us ? us : (ss, ws) => {
        setTimeout(ss, ws)
      })((() => {
        ns || ws()
      }), Gs), () => {
        ns = !0
      }
    }
    async function Qs(ss, ws, Gs, us, Es) {
      const {
        signal: os
      } = us, Us = qs(ws, Gs, us);
      let Ps = !1,
        xs = null,
        Qs = null;
      const Ms = [];
      let ls = !1,
        Cs = !1;
      const ms = ss => {
        var ws;
        Cs = !0, null === (ws = Qs) || void 0 === ws || ws.reject(new bs.e("the room socket closed before the resume", "closed", ss.code))
      };
      Es && Us.addEventListener("close", ms);
      const gs = (ss, ws) => {
          var Gs;
          if (ss === (Es ? Ks.G.Resumed : Ks.G.Activated)) ls = !0, null === (Gs = Qs) || void 0 === Gs || Gs.resolve();
          else if (!Es || ss !== Ks.G.ResumeRefused && ss !== Ks.G.Activated)
            if (ss === Ks.G.Error) {
              var us;
              null === (us = Qs) || void 0 === us || us.reject(new bs.e(`the room refused the join (code ${ws})`, "roomError", ws))
            } else {
              var ns;
              null === (ns = Qs) || void 0 === ns || ns.reject(new bs.e("the room socket closed before the join", "closed", ws, null, Ps))
            }
          else {
            var cs;
            null === (cs = Qs) || void 0 === cs || cs.reject(new bs.u("the core refused the resume: it held no game"))
          }
        },
        rs = ss.onConnection(((ss, ws, Gs) => {
          null === xs ? Ms.push([ss, ws, Gs]) : ss === xs && gs(ws, Gs)
        })),
        Ds = ss.attachSocket(Us);
      if (null === Ds) throw rs(), new bs.e("the core could not take the room socket", "attach");
      var ys;
      (xs = Ds, Es) && (null === (ys = us.onAttached) || void 0 === ys || ys.call(us));
      const Fs = Es ? null : new cs.d((() => {
        var ws, Gs;
        null === (ws = ss.flushNet) || void 0 === ws || ws.call(ss), null === (Gs = Qs) || void 0 === Gs || Gs.reject(new cs.f(Ps ? "socket" : "socket_unopened"))
      }));
      Us.addEventListener("open", (() => {
        Ps = !0, null === Fs || void 0 === Fs || Fs.socketOpened()
      }), {
        once: !0
      });
      let zs = !1;
      const Os = () => {
        if (zs) return;
        if (zs = !0, rs(), Es && (Us.removeEventListener("close", ms), !ls && !(null !== os && void 0 !== os && os.aborted && (0, ns.g)(os) instanceof bs.w))) return void(Cs || ss.closeSocket(Ds));
        ls && ss.leaveRoom(Ds) || ss.sendRaw(Ds, bs.o) ? ks(us, (() => {
          ss.closeSocket(Ds)
        }), bs.h) : ss.closeSocket(Ds)
      };
      try {
        await new Promise(((ws, Gs) => {
          const us = () => {
            var ws;
            Es && (null === (ws = ss.flushNet) || void 0 === ws || ws.call(ss));
            Gs((0, ns.g)(os))
          };
          null === os || void 0 === os || os.addEventListener("abort", us, {
            once: !0
          }), Qs = {
            resolve: () => {
              null === os || void 0 === os || os.removeEventListener("abort", us), ws()
            },
            reject: ss => {
              null === os || void 0 === os || os.removeEventListener("abort", us), Gs(ss)
            }
          };
          for (const [ss, ns, cs] of Ms.splice(0)) ss === xs && gs(ns, cs)
        })), null === Fs || void 0 === Fs || Fs.answered()
      } catch (Is) {
        throw Os(), Is
      } finally {
        null === Fs || void 0 === Fs || Fs.stop()
      }
      Es && Us.removeEventListener("close", ms);
      return {
        conn: Ds,
        seat: Gs,
        leave: Os,
        detach: () => {
          zs = !0, rs()
        },
        endJoinAd: () => !zs && ss.sendRaw(Ds, Zs)
      }
    }
    async function Ms(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const ns = qs(ss, await (0, os.e)(ss, ws, Gs, us), us);
        ns.binaryType = "arraybuffer", await new Promise((ss => {
          const ws = ks(us, (() => {
            ns.close(), ss()
          }), bs.h);
          ns.addEventListener("open", (() => {
            ns.send(bs.o)
          })), ns.addEventListener("close", (() => {
            ws(), ss()
          }))
        }))
      } catch (ns) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", ns)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);