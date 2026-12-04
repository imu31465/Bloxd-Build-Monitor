export const id = 77;
export const ids = [77];
export const modules = {
  44383: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs,
      g: () => qs
    });
    const fs = new TextDecoder;

    function Bs(ss) {
      const ds = new Gs(ss),
        xs = ds.value();
      if (ds.at !== ss.length) throw new Error(`msgpack: ${ss.length-ds.at} bytes after the value`);
      return xs
    }
    class Gs {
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
        const ds = this.at;
        if (ds + ss > this.bytes.length) throw new Error(`msgpack: ${ss} bytes past the end at ${ds}`);
        return this.at = ds + ss, ds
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
        const ds = this.take(8);
        return ss ? this.view.getBigInt64(ds, !1) : this.view.getBigUint64(ds, !1)
      }
      str(ss) {
        const ds = this.take(ss),
          xs = this.bytes;
        if (ss < 16) {
          let Bs = "";
          for (let Gs = ds; Gs < ds + ss; Gs++) {
            const Ys = xs[Gs];
            if (Ys >= 128) return fs.decode(xs.subarray(ds, ds + ss));
            Bs += String.fromCharCode(Ys)
          }
          return Bs
        }
        return fs.decode(xs.subarray(ds, ds + ss))
      }
      bin(ss) {
        const ds = this.take(ss);
        return this.bytes.subarray(ds, ds + ss)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(ss) {
        this.enter();
        const ds = [];
        for (let xs = 0; xs < ss; xs++) ds.push(this.value());
        return this.depth--, ds
      }
      map(ss) {
        this.enter();
        const ds = {};
        for (let xs = 0; xs < ss; xs++) {
          const ss = this.value(),
            xs = this.value();
          ds["__proto__" === ss ? "__proto_" : String(ss)] = xs
        }
        return this.depth--, ds
      }
      ext(ss) {
        const ds = this.view.getInt8(this.take(1)),
          xs = this.take(ss);
        if (0 !== ds) {
          if (-1 === ds) {
            if (1 === ss) return new Date(NaN);
            if (4 === ss) return new Date(1e3 * this.view.getUint32(xs, !1));
            if (8 === ss) {
              const ss = this.view.getUint32(xs, !1),
                ds = ss >>> 2,
                fs = 4294967296 * (3 & ss) + this.view.getUint32(xs + 4, !1);
              return new Date(1e3 * fs + ds / 1e6)
            }
            if (12 === ss) {
              const ss = this.view.getUint32(xs, !1),
                ds = 4294967296 * this.view.getInt32(xs + 4, !1) + this.view.getUint32(xs + 8, !1);
              return new Date(1e3 * ds + ss / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${ds} of ${ss} bytes`)
        }
      }
    }
    const Ys = new TextEncoder,
      Xs = -(2n ** 63n),
      rs = 2n ** 63n - 1n,
      Es = 2n ** 64n - 1n;

    function qs(ss) {
      const ds = new Ns;
      return ds.value(ss, 0), ds.bytes()
    }
    class Ns {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(ss, ds) {
        if (ds > 512) throw new Error("msgpack: nested too deep");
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
              for (const xs of ss) this.value(xs, ds + 1)
            } else {
              var xs, fs;
              if (Object.getPrototypeOf(ss) !== Object.prototype && null !== Object.getPrototypeOf(ss)) throw new Error(`msgpack: can't encode a ${null!==(xs=null===(fs=ss.constructor)||void 0===fs?void 0:fs.name)&&void 0!==xs?xs:"object"}`);
              {
                const xs = Object.keys(ss);
                this.head(xs.length, 222, 128, 222, 223);
                for (const fs of xs) this.string(fs), this.value(ss[fs], ds + 1)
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
        const ds = ss >= Xs && ss <= rs;
        if (!ds && (ss < 0n || ss > Es)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(ds ? 211 : 207), this.room(8), ds ? this.view.setBigInt64(this.at, ss, !1) : this.view.setBigUint64(this.at, ss, !1), this.at += 8
      }
      string(ss) {
        const ds = Ys.encode(ss);
        this.head(ds.length, 217, 160, 218, 219), this.room(ds.length), this.buf.set(ds, this.at), this.at += ds.length
      }
      head(ss, ds, xs, fs, Bs) {
        xs >= 0 && ss < (160 === xs ? 32 : 16) ? this.u8(xs | ss) : ds !== fs && ss < 256 ? (this.u8(ds), this.u8(ss)) : ss < 65536 ? (this.u8(fs), this.u16(ss)) : (this.u8(Bs), this.u32(ss))
      }
      room(ss) {
        if (this.at + ss <= this.buf.length) return;
        let ds = 2 * this.buf.length;
        for (; ds < this.at + ss;) ds *= 2;
        const xs = new Uint8Array(ds);
        xs.set(this.buf.subarray(0, this.at)), this.buf = xs, this.view = new DataView(xs.buffer)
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
  57471: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      joinRoom: () => Ns,
      leaveHeldSeat: () => is,
      resumeRoom: () => ws
    });
    var fs = xs(724),
      Bs = xs(1446),
      Gs = xs(8247),
      Ys = xs(44383),
      Xs = xs(6603),
      rs = xs(39231),
      Es = xs(44525);
    const qs = Uint8Array.of(13, ...(0, Ys.g)(fs.f));
    async function Ns(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await Ks(ss, ds, xs)
      } catch (Bs) {
        var fs;
        const Gs = await (null === (fs = ds.optionsAfterRefusal) || void 0 === fs ? void 0 : fs.call(ds, Bs));
        if (!Gs) throw Bs;
        return Ks(ss, {
          ...ds,
          joinOptions: Gs
        }, {
          ...xs,
          early: void 0
        })
      }
    }
    async function Ks(ss, ds, xs) {
      var fs;
      const {
        signal: Gs
      } = xs, Ys = () => (0, Es.h)(ds.endpoint, ds.roomName, ds.joinOptions, xs), {
        early: Xs
      } = xs, rs = Xs ? null !== (fs = await Xs.take(Gs)) && void 0 !== fs ? fs : await Xs.reserveInstead(Ys, Gs) : await Ys();
      return (0, Bs.t)(Gs), Fs(ss, ds.endpoint, rs, xs, !1)
    }
    async function ws(ss, ds, xs, fs) {
      let Gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const Ys = await (0, Es.f)(ds, xs, fs, Gs);
      return (0, Bs.t)(Gs.signal), Fs(ss, ds, Ys, Gs, !0)
    }

    function Ls(ss, ds, xs) {
      const fs = (0, Es.i)(ss, ds);
      return xs.createSocket ? xs.createSocket(fs) : new WebSocket(fs)
    }

    function Vs(ss, ds, xs) {
      var fs;
      let Bs = !1;
      return (null !== (fs = ss.setTimer) && void 0 !== fs ? fs : (ss, ds) => {
        setTimeout(ss, ds)
      })((() => {
        Bs || ds()
      }), xs), () => {
        Bs = !0
      }
    }
    async function Fs(ss, ds, xs, fs, Ys) {
      const {
        signal: Es
      } = fs, Ns = Ls(ds, xs, fs);
      let Ks = !1,
        ws = null,
        Fs = null;
      const is = [];
      let Os = !1,
        ps = !1;
      const us = ss => {
        var ds;
        ps = !0, null === (ds = Fs) || void 0 === ds || ds.reject(new rs.d("the room socket closed before the resume", "closed", ss.code))
      };
      Ys && Ns.addEventListener("close", us);
      const gs = (ss, ds) => {
          var xs;
          if (ss === (Ys ? Xs.I.Resumed : Xs.I.Activated)) Os = !0, null === (xs = Fs) || void 0 === xs || xs.resolve();
          else if (!Ys || ss !== Xs.I.ResumeRefused && ss !== Xs.I.Activated)
            if (ss === Xs.I.Error) {
              var fs;
              null === (fs = Fs) || void 0 === fs || fs.reject(new rs.d(`the room refused the join (code ${ds})`, "roomError", ds))
            } else {
              var Bs;
              null === (Bs = Fs) || void 0 === Bs || Bs.reject(new rs.d("the room socket closed before the join", "closed", ds, null, Ks))
            }
          else {
            var Gs;
            null === (Gs = Fs) || void 0 === Gs || Gs.reject(new rs.r("the core refused the resume: it held no game"))
          }
        },
        es = ss.onConnection(((ss, ds, xs) => {
          null === ws ? is.push([ss, ds, xs]) : ss === ws && gs(ds, xs)
        })),
        Rs = ss.attachSocket(Ns);
      if (null === Rs) throw es(), new rs.d("the core could not take the room socket", "attach");
      var Ss;
      (ws = Rs, Ys) && (null === (Ss = fs.onAttached) || void 0 === Ss || Ss.call(fs));
      const bs = Ys ? null : new Gs.e((() => {
        var ds, xs;
        null === (ds = ss.flushNet) || void 0 === ds || ds.call(ss), null === (xs = Fs) || void 0 === xs || xs.reject(new Gs.i(Ks ? "socket" : "socket_unopened"))
      }));
      Ns.addEventListener("open", (() => {
        Ks = !0, null === bs || void 0 === bs || bs.socketOpened()
      }), {
        once: !0
      });
      let Ws = !1;
      const cs = () => {
        if (Ws) return;
        if (Ws = !0, es(), Ys && (Ns.removeEventListener("close", us), !Os && !(null !== Es && void 0 !== Es && Es.aborted && (0, Bs.e)(Es) instanceof rs.v))) return void(ps || ss.closeSocket(Rs));
        Os && ss.leaveRoom(Rs) || ss.sendRaw(Rs, rs.l) ? Vs(fs, (() => {
          ss.closeSocket(Rs)
        }), rs.h) : ss.closeSocket(Rs)
      };
      try {
        await new Promise(((ds, xs) => {
          const fs = () => {
            var ds;
            Ys && (null === (ds = ss.flushNet) || void 0 === ds || ds.call(ss));
            xs((0, Bs.e)(Es))
          };
          null === Es || void 0 === Es || Es.addEventListener("abort", fs, {
            once: !0
          }), Fs = {
            resolve: () => {
              null === Es || void 0 === Es || Es.removeEventListener("abort", fs), ds()
            },
            reject: ss => {
              null === Es || void 0 === Es || Es.removeEventListener("abort", fs), xs(ss)
            }
          };
          for (const [ss, Bs, Gs] of is.splice(0)) ss === ws && gs(Bs, Gs)
        })), null === bs || void 0 === bs || bs.answered()
      } catch (Hs) {
        throw cs(), Hs
      } finally {
        null === bs || void 0 === bs || bs.stop()
      }
      Ys && Ns.removeEventListener("close", us);
      return {
        conn: Rs,
        seat: xs,
        leave: cs,
        detach: () => {
          Ws = !0, es()
        },
        endJoinAd: () => !Ws && ss.sendRaw(Rs, qs)
      }
    }
    async function is(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const Bs = Ls(ss, await (0, Es.f)(ss, ds, xs, fs), fs);
        Bs.binaryType = "arraybuffer", await new Promise((ss => {
          const ds = Vs(fs, (() => {
            Bs.close(), ss()
          }), rs.h);
          Bs.addEventListener("open", (() => {
            Bs.send(rs.l)
          })), Bs.addEventListener("close", (() => {
            ds(), ss()
          }))
        }))
      } catch (Bs) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", Bs)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);