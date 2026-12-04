export const id = 77;
export const ids = [77];
export const modules = {
  44160: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => as,
      f: () => zs
    });
    const Ps = new TextDecoder;

    function as(ss) {
      const Ms = new Ys(ss),
        qs = Ms.value();
      if (Ms.at !== ss.length) throw new Error(`msgpack: ${ss.length-Ms.at} bytes after the value`);
      return qs
    }
    class Ys {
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
        const Ms = this.at;
        if (Ms + ss > this.bytes.length) throw new Error(`msgpack: ${ss} bytes past the end at ${Ms}`);
        return this.at = Ms + ss, Ms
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
        const Ms = this.take(8);
        return ss ? this.view.getBigInt64(Ms, !1) : this.view.getBigUint64(Ms, !1)
      }
      str(ss) {
        const Ms = this.take(ss),
          qs = this.bytes;
        if (ss < 16) {
          let as = "";
          for (let Ys = Ms; Ys < Ms + ss; Ys++) {
            const bs = qs[Ys];
            if (bs >= 128) return Ps.decode(qs.subarray(Ms, Ms + ss));
            as += String.fromCharCode(bs)
          }
          return as
        }
        return Ps.decode(qs.subarray(Ms, Ms + ss))
      }
      bin(ss) {
        const Ms = this.take(ss);
        return this.bytes.subarray(Ms, Ms + ss)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(ss) {
        this.enter();
        const Ms = [];
        for (let qs = 0; qs < ss; qs++) Ms.push(this.value());
        return this.depth--, Ms
      }
      map(ss) {
        this.enter();
        const Ms = {};
        for (let qs = 0; qs < ss; qs++) {
          const ss = this.value(),
            qs = this.value();
          Ms["__proto__" === ss ? "__proto_" : String(ss)] = qs
        }
        return this.depth--, Ms
      }
      ext(ss) {
        const Ms = this.view.getInt8(this.take(1)),
          qs = this.take(ss);
        if (0 !== Ms) {
          if (-1 === Ms) {
            if (1 === ss) return new Date(NaN);
            if (4 === ss) return new Date(1e3 * this.view.getUint32(qs, !1));
            if (8 === ss) {
              const ss = this.view.getUint32(qs, !1),
                Ms = ss >>> 2,
                Ps = 4294967296 * (3 & ss) + this.view.getUint32(qs + 4, !1);
              return new Date(1e3 * Ps + Ms / 1e6)
            }
            if (12 === ss) {
              const ss = this.view.getUint32(qs, !1),
                Ms = 4294967296 * this.view.getInt32(qs + 4, !1) + this.view.getUint32(qs + 8, !1);
              return new Date(1e3 * Ms + ss / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${Ms} of ${ss} bytes`)
        }
      }
    }
    const bs = new TextEncoder,
      gs = -(2n ** 63n),
      vs = 2n ** 63n - 1n,
      Fs = 2n ** 64n - 1n;

    function zs(ss) {
      const Ms = new Xs;
      return Ms.value(ss, 0), Ms.bytes()
    }
    class Xs {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(ss, Ms) {
        if (Ms > 512) throw new Error("msgpack: nested too deep");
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
              for (const qs of ss) this.value(qs, Ms + 1)
            } else {
              var qs, Ps;
              if (Object.getPrototypeOf(ss) !== Object.prototype && null !== Object.getPrototypeOf(ss)) throw new Error(`msgpack: can't encode a ${null!==(qs=null===(Ps=ss.constructor)||void 0===Ps?void 0:Ps.name)&&void 0!==qs?qs:"object"}`);
              {
                const qs = Object.keys(ss);
                this.head(qs.length, 222, 128, 222, 223);
                for (const Ps of qs) this.string(Ps), this.value(ss[Ps], Ms + 1)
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
        const Ms = ss >= gs && ss <= vs;
        if (!Ms && (ss < 0n || ss > Fs)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(Ms ? 211 : 207), this.room(8), Ms ? this.view.setBigInt64(this.at, ss, !1) : this.view.setBigUint64(this.at, ss, !1), this.at += 8
      }
      string(ss) {
        const Ms = bs.encode(ss);
        this.head(Ms.length, 217, 160, 218, 219), this.room(Ms.length), this.buf.set(Ms, this.at), this.at += Ms.length
      }
      head(ss, Ms, qs, Ps, as) {
        qs >= 0 && ss < (160 === qs ? 32 : 16) ? this.u8(qs | ss) : Ms !== Ps && ss < 256 ? (this.u8(Ms), this.u8(ss)) : ss < 65536 ? (this.u8(Ps), this.u16(ss)) : (this.u8(as), this.u32(ss))
      }
      room(ss) {
        if (this.at + ss <= this.buf.length) return;
        let Ms = 2 * this.buf.length;
        for (; Ms < this.at + ss;) Ms *= 2;
        const qs = new Uint8Array(Ms);
        qs.set(this.buf.subarray(0, this.at)), this.buf = qs, this.view = new DataView(qs.buffer)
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
  57458: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      joinRoom: () => Xs,
      leaveHeldSeat: () => Ds,
      resumeRoom: () => os
    });
    var Ps = qs(753),
      as = qs(1492),
      Ys = qs(8188),
      bs = qs(44160),
      gs = qs(6510),
      vs = qs(39003),
      Fs = qs(44265);
    const zs = Uint8Array.of(13, ...(0, bs.f)(Ps.d));
    async function Xs(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await ds(ss, Ms, qs)
      } catch (as) {
        var Ps;
        const Ys = await (null === (Ps = Ms.optionsAfterRefusal) || void 0 === Ps ? void 0 : Ps.call(Ms, as));
        if (!Ys) throw as;
        return ds(ss, {
          ...Ms,
          joinOptions: Ys
        }, {
          ...qs,
          early: void 0
        })
      }
    }
    async function ds(ss, Ms, qs) {
      var Ps;
      const {
        signal: Ys
      } = qs, bs = () => (0, Fs.g)(Ms.endpoint, Ms.roomName, Ms.joinOptions, qs), {
        early: gs
      } = qs, vs = gs ? null !== (Ps = await gs.take(Ys)) && void 0 !== Ps ? Ps : await gs.reserveInstead(bs, Ys) : await bs();
      return (0, as.r)(Ys), is(ss, Ms.endpoint, vs, qs, !1)
    }
    async function os(ss, Ms, qs, Ps) {
      let Ys = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const bs = await (0, Fs.e)(Ms, qs, Ps, Ys);
      return (0, as.r)(Ys.signal), is(ss, Ms, bs, Ys, !0)
    }

    function Bs(ss, Ms, qs) {
      const Ps = (0, Fs.k)(ss, Ms);
      return qs.createSocket ? qs.createSocket(Ps) : new WebSocket(Ps)
    }

    function Os(ss, Ms, qs) {
      var Ps;
      let as = !1;
      return (null !== (Ps = ss.setTimer) && void 0 !== Ps ? Ps : (ss, Ms) => {
        setTimeout(ss, Ms)
      })((() => {
        as || Ms()
      }), qs), () => {
        as = !0
      }
    }
    async function is(ss, Ms, qs, Ps, bs) {
      const {
        signal: Fs
      } = Ps, Xs = Bs(Ms, qs, Ps);
      let ds = !1,
        os = null,
        is = null;
      const Ds = [];
      let ts = !1,
        Gs = !1;
      const Zs = ss => {
        var Ms;
        Gs = !0, null === (Ms = is) || void 0 === Ms || Ms.reject(new vs.b("the room socket closed before the resume", "closed", ss.code))
      };
      bs && Xs.addEventListener("close", Zs);
      const Us = (ss, Ms) => {
          var qs;
          if (ss === (bs ? gs.G.Resumed : gs.G.Activated)) ts = !0, null === (qs = is) || void 0 === qs || qs.resolve();
          else if (!bs || ss !== gs.G.ResumeRefused && ss !== gs.G.Activated)
            if (ss === gs.G.Error) {
              var Ps;
              null === (Ps = is) || void 0 === Ps || Ps.reject(new vs.b(`the room refused the join (code ${Ms})`, "roomError", Ms))
            } else {
              var as;
              null === (as = is) || void 0 === as || as.reject(new vs.b("the room socket closed before the join", "closed", Ms, null, ds))
            }
          else {
            var Ys;
            null === (Ys = is) || void 0 === Ys || Ys.reject(new vs.n("the core refused the resume: it held no game"))
          }
        },
        Qs = ss.onConnection(((ss, Ms, qs) => {
          null === os ? Ds.push([ss, Ms, qs]) : ss === os && Us(Ms, qs)
        })),
        Ws = ss.attachSocket(Xs);
      if (null === Ws) throw Qs(), new vs.b("the core could not take the room socket", "attach");
      var Es;
      (os = Ws, bs) && (null === (Es = Ps.onAttached) || void 0 === Es || Es.call(Ps));
      const cs = bs ? null : new Ys.c((() => {
        var Ms, qs;
        null === (Ms = ss.flushNet) || void 0 === Ms || Ms.call(ss), null === (qs = is) || void 0 === qs || qs.reject(new Ys.d(ds ? "socket" : "socket_unopened"))
      }));
      Xs.addEventListener("open", (() => {
        ds = !0, null === cs || void 0 === cs || cs.socketOpened()
      }), {
        once: !0
      });
      let Ss = !1;
      const ps = () => {
        if (Ss) return;
        if (Ss = !0, Qs(), bs && (Xs.removeEventListener("close", Zs), !ts && !(null !== Fs && void 0 !== Fs && Fs.aborted && (0, as.f)(Fs) instanceof vs.r))) return void(Gs || ss.closeSocket(Ws));
        ts && ss.leaveRoom(Ws) || ss.sendRaw(Ws, vs.j) ? Os(Ps, (() => {
          ss.closeSocket(Ws)
        }), vs.d) : ss.closeSocket(Ws)
      };
      try {
        await new Promise(((Ms, qs) => {
          const Ps = () => {
            var Ms;
            bs && (null === (Ms = ss.flushNet) || void 0 === Ms || Ms.call(ss));
            qs((0, as.f)(Fs))
          };
          null === Fs || void 0 === Fs || Fs.addEventListener("abort", Ps, {
            once: !0
          }), is = {
            resolve: () => {
              null === Fs || void 0 === Fs || Fs.removeEventListener("abort", Ps), Ms()
            },
            reject: ss => {
              null === Fs || void 0 === Fs || Fs.removeEventListener("abort", Ps), qs(ss)
            }
          };
          for (const [ss, as, Ys] of Ds.splice(0)) ss === os && Us(as, Ys)
        })), null === cs || void 0 === cs || cs.answered()
      } catch (Hs) {
        throw ps(), Hs
      } finally {
        null === cs || void 0 === cs || cs.stop()
      }
      bs && Xs.removeEventListener("close", Zs);
      return {
        conn: Ws,
        seat: qs,
        leave: ps,
        detach: () => {
          Ss = !0, Qs()
        },
        endJoinAd: () => !Ss && ss.sendRaw(Ws, zs)
      }
    }
    async function Ds(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const as = Bs(ss, await (0, Fs.e)(ss, Ms, qs, Ps), Ps);
        as.binaryType = "arraybuffer", await new Promise((ss => {
          const Ms = Os(Ps, (() => {
            as.close(), ss()
          }), vs.d);
          as.addEventListener("open", (() => {
            as.send(vs.j)
          })), as.addEventListener("close", (() => {
            Ms(), ss()
          }))
        }))
      } catch (as) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", as)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);