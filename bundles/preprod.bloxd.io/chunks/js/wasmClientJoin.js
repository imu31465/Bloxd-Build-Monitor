export const id = 79;
export const ids = [79];
export const modules = {
  45455: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt,
      g: () => kt
    });
    const Lt = new TextDecoder;

    function Rt(tt) {
      const pt = new At(tt),
        ht = pt.value();
      if (pt.at !== tt.length) throw new Error(`msgpack: ${tt.length-pt.at} bytes after the value`);
      return ht
    }
    class At {
      constructor(tt) {
        this.bytes = tt, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(tt.buffer, tt.byteOffset, tt.byteLength)
      }
      value() {
        const tt = this.u8();
        if (tt <= 127) return tt;
        if (tt >= 224) return tt - 256;
        if (tt >= 128 && tt <= 143) return this.map(15 & tt);
        if (tt >= 144 && tt <= 159) return this.array(15 & tt);
        if (tt >= 160 && tt <= 191) return this.str(31 & tt);
        switch (tt) {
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
            throw new Error(`msgpack: unknown byte 0x${tt.toString(16)} at ${this.at-1}`)
        }
      }
      take(tt) {
        const pt = this.at;
        if (pt + tt > this.bytes.length) throw new Error(`msgpack: ${tt} bytes past the end at ${pt}`);
        return this.at = pt + tt, pt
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
      int64(tt) {
        const pt = this.take(8);
        return tt ? this.view.getBigInt64(pt, !1) : this.view.getBigUint64(pt, !1)
      }
      str(tt) {
        const pt = this.take(tt),
          ht = this.bytes;
        if (tt < 16) {
          let Rt = "";
          for (let At = pt; At < pt + tt; At++) {
            const bt = ht[At];
            if (bt >= 128) return Lt.decode(ht.subarray(pt, pt + tt));
            Rt += String.fromCharCode(bt)
          }
          return Rt
        }
        return Lt.decode(ht.subarray(pt, pt + tt))
      }
      bin(tt) {
        const pt = this.take(tt);
        return this.bytes.subarray(pt, pt + tt)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(tt) {
        this.enter();
        const pt = [];
        for (let ht = 0; ht < tt; ht++) pt.push(this.value());
        return this.depth--, pt
      }
      map(tt) {
        this.enter();
        const pt = {};
        for (let ht = 0; ht < tt; ht++) {
          const tt = this.value(),
            ht = this.value();
          pt["__proto__" === tt ? "__proto_" : String(tt)] = ht
        }
        return this.depth--, pt
      }
      ext(tt) {
        const pt = this.view.getInt8(this.take(1)),
          ht = this.take(tt);
        if (0 !== pt) {
          if (-1 === pt) {
            if (1 === tt) return new Date(NaN);
            if (4 === tt) return new Date(1e3 * this.view.getUint32(ht, !1));
            if (8 === tt) {
              const tt = this.view.getUint32(ht, !1),
                pt = tt >>> 2,
                Lt = 4294967296 * (3 & tt) + this.view.getUint32(ht + 4, !1);
              return new Date(1e3 * Lt + pt / 1e6)
            }
            if (12 === tt) {
              const tt = this.view.getUint32(ht, !1),
                pt = 4294967296 * this.view.getInt32(ht + 4, !1) + this.view.getUint32(ht + 8, !1);
              return new Date(1e3 * pt + tt / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${pt} of ${tt} bytes`)
        }
      }
    }
    const bt = new TextEncoder,
      Ut = -(2n ** 63n),
      Gt = 2n ** 63n - 1n,
      et = 2n ** 64n - 1n;

    function kt(tt) {
      const pt = new mt;
      return pt.value(tt, 0), pt.bytes()
    }
    class mt {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(tt, pt) {
        if (pt > 512) throw new Error("msgpack: nested too deep");
        switch (typeof tt) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(tt ? 195 : 194);
          case "number":
            return void this.number(tt);
          case "bigint":
            return void this.bigint(tt);
          case "string":
            return void this.string(tt);
          case "object":
            if (null === tt) this.u8(192);
            else if (tt instanceof Uint8Array) this.head(tt.length, 196, -1, 197, 198), this.room(tt.length), this.buf.set(tt, this.at), this.at += tt.length;
            else if (Array.isArray(tt)) {
              this.head(tt.length, 220, 144, 220, 221);
              for (const ht of tt) this.value(ht, pt + 1)
            } else {
              var ht, Lt;
              if (Object.getPrototypeOf(tt) !== Object.prototype && null !== Object.getPrototypeOf(tt)) throw new Error(`msgpack: can't encode a ${null!==(ht=null===(Lt=tt.constructor)||void 0===Lt?void 0:Lt.name)&&void 0!==ht?ht:"object"}`);
              {
                const ht = Object.keys(tt);
                this.head(ht.length, 222, 128, 222, 223);
                for (const Lt of ht) this.string(Lt), this.value(tt[Lt], pt + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof tt)
        }
      }
      number(tt) {
        Number.isInteger(tt) && tt >= -2147483648 && tt <= 4294967295 ? tt >= 0 ? tt < 128 ? this.u8(tt) : tt < 256 ? (this.u8(204), this.u8(tt)) : tt < 65536 ? (this.u8(205), this.u16(tt)) : (this.u8(206), this.u32(tt)) : tt >= -32 ? this.u8(tt + 256) : tt >= -128 ? (this.u8(208), this.u8(tt + 256)) : tt >= -32768 ? (this.u8(209), this.u16(tt + 65536)) : (this.u8(210), this.u32(tt >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, tt, !1), this.at += 8)
      }
      bigint(tt) {
        const pt = tt >= Ut && tt <= Gt;
        if (!pt && (tt < 0n || tt > et)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(pt ? 211 : 207), this.room(8), pt ? this.view.setBigInt64(this.at, tt, !1) : this.view.setBigUint64(this.at, tt, !1), this.at += 8
      }
      string(tt) {
        const pt = bt.encode(tt);
        this.head(pt.length, 217, 160, 218, 219), this.room(pt.length), this.buf.set(pt, this.at), this.at += pt.length
      }
      head(tt, pt, ht, Lt, Rt) {
        ht >= 0 && tt < (160 === ht ? 32 : 16) ? this.u8(ht | tt) : pt !== Lt && tt < 256 ? (this.u8(pt), this.u8(tt)) : tt < 65536 ? (this.u8(Lt), this.u16(tt)) : (this.u8(Rt), this.u32(tt))
      }
      room(tt) {
        if (this.at + tt <= this.buf.length) return;
        let pt = 2 * this.buf.length;
        for (; pt < this.at + tt;) pt *= 2;
        const ht = new Uint8Array(pt);
        ht.set(this.buf.subarray(0, this.at)), this.buf = ht, this.view = new DataView(ht.buffer)
      }
      u8(tt) {
        this.room(1), this.buf[this.at++] = tt
      }
      u16(tt) {
        this.room(2), this.view.setUint16(this.at, tt, !1), this.at += 2
      }
      u32(tt) {
        this.room(4), this.view.setUint32(this.at, tt, !1), this.at += 4
      }
    }
  },
  58728: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      joinRoom: () => mt,
      leaveHeldSeat: () => it,
      resumeRoom: () => Ot
    });
    var Lt = ht(707),
      Rt = ht(1434),
      At = ht(8860),
      bt = ht(45455),
      Ut = ht(7139),
      Gt = ht(40102),
      et = ht(45585);
    const kt = Uint8Array.of(13, ...(0, bt.g)(Lt.c));
    async function mt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await Tt(tt, pt, ht)
      } catch (Rt) {
        var Lt;
        const At = await (null === (Lt = pt.optionsAfterRefusal) || void 0 === Lt ? void 0 : Lt.call(pt, Rt));
        if (!At) throw Rt;
        return Tt(tt, {
          ...pt,
          joinOptions: At
        }, {
          ...ht,
          early: void 0
        })
      }
    }
    async function Tt(tt, pt, ht) {
      var Lt;
      const {
        signal: At
      } = ht, bt = () => (0, et.g)(pt.endpoint, pt.roomName, pt.joinOptions, ht), {
        early: Ut
      } = ht, Gt = Ut ? null !== (Lt = await Ut.take(At)) && void 0 !== Lt ? Lt : await Ut.reserveInstead(bt, At) : await bt();
      return (0, Rt.s)(At), Kt(tt, pt.endpoint, Gt, ht, !1)
    }
    async function Ot(tt, pt, ht, Lt) {
      let At = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const bt = await (0, et.d)(pt, ht, Lt, At);
      return (0, Rt.s)(At.signal), Kt(tt, pt, bt, At, !0)
    }

    function rt(tt, pt, ht) {
      const Lt = (0, et.h)(tt, pt);
      return ht.createSocket ? ht.createSocket(Lt) : new WebSocket(Lt)
    }

    function ft(tt, pt, ht) {
      var Lt;
      let Rt = !1;
      return (null !== (Lt = tt.setTimer) && void 0 !== Lt ? Lt : (tt, pt) => {
        setTimeout(tt, pt)
      })((() => {
        Rt || pt()
      }), ht), () => {
        Rt = !0
      }
    }
    async function Kt(tt, pt, ht, Lt, bt) {
      const {
        signal: et
      } = Lt, mt = rt(pt, ht, Lt);
      let Tt = !1,
        Ot = null,
        Kt = null;
      const it = [];
      let qt = !1,
        ot = !1;
      const It = tt => {
        var pt;
        ot = !0, null === (pt = Kt) || void 0 === pt || pt.reject(new Gt.e("the room socket closed before the resume", "closed", tt.code))
      };
      bt && mt.addEventListener("close", It);
      const Qt = (tt, pt) => {
          var ht;
          if (tt === (bt ? Ut.D.Resumed : Ut.D.Activated)) qt = !0, null === (ht = Kt) || void 0 === ht || ht.resolve();
          else if (!bt || tt !== Ut.D.ResumeRefused && tt !== Ut.D.Activated)
            if (tt === Ut.D.Error) {
              var Lt;
              null === (Lt = Kt) || void 0 === Lt || Lt.reject(new Gt.e(`the room refused the join (code ${pt})`, "roomError", pt))
            } else {
              var Rt;
              null === (Rt = Kt) || void 0 === Rt || Rt.reject(new Gt.e("the room socket closed before the join", "closed", pt, null, Tt))
            }
          else {
            var At;
            null === (At = Kt) || void 0 === At || At.reject(new Gt.p("the core refused the resume: it held no game"))
          }
        },
        Yt = tt.onConnection(((tt, pt, ht) => {
          null === Ot ? it.push([tt, pt, ht]) : tt === Ot && Qt(pt, ht)
        })),
        Bt = tt.attachSocket(mt);
      if (null === Bt) throw Yt(), new Gt.e("the core could not take the room socket", "attach");
      var Dt;
      (Ot = Bt, bt) && (null === (Dt = Lt.onAttached) || void 0 === Dt || Dt.call(Lt));
      const Mt = bt ? null : new At.e((() => {
        var pt, ht;
        null === (pt = tt.flushNet) || void 0 === pt || pt.call(tt), null === (ht = Kt) || void 0 === ht || ht.reject(new At.i(Tt ? "socket" : "socket_unopened"))
      }));
      mt.addEventListener("open", (() => {
        Tt = !0, null === Mt || void 0 === Mt || Mt.socketOpened()
      }), {
        once: !0
      });
      let Ct = !1;
      const jt = () => {
        if (Ct) return;
        if (Ct = !0, Yt(), bt && (mt.removeEventListener("close", It), !qt && !(null !== et && void 0 !== et && et.aborted && (0, Rt.e)(et) instanceof Gt.r))) return void(ot || tt.closeSocket(Bt));
        qt && tt.leaveRoom(Bt) || tt.sendRaw(Bt, Gt.l) ? ft(Lt, (() => {
          tt.closeSocket(Bt)
        }), Gt.g) : tt.closeSocket(Bt)
      };
      try {
        await new Promise(((pt, ht) => {
          const Lt = () => {
            var pt;
            bt && (null === (pt = tt.flushNet) || void 0 === pt || pt.call(tt));
            ht((0, Rt.e)(et))
          };
          null === et || void 0 === et || et.addEventListener("abort", Lt, {
            once: !0
          }), Kt = {
            resolve: () => {
              null === et || void 0 === et || et.removeEventListener("abort", Lt), pt()
            },
            reject: tt => {
              null === et || void 0 === et || et.removeEventListener("abort", Lt), ht(tt)
            }
          };
          for (const [tt, Rt, At] of it.splice(0)) tt === Ot && Qt(Rt, At)
        })), null === Mt || void 0 === Mt || Mt.answered()
      } catch (lt) {
        throw jt(), lt
      } finally {
        null === Mt || void 0 === Mt || Mt.stop()
      }
      bt && mt.removeEventListener("close", It);
      return {
        conn: Bt,
        seat: ht,
        leave: jt,
        detach: () => {
          Ct = !0, Yt()
        },
        endJoinAd: () => !Ct && tt.sendRaw(Bt, kt)
      }
    }
    async function it(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const Rt = rt(tt, await (0, et.d)(tt, pt, ht, Lt), Lt);
        Rt.binaryType = "arraybuffer", await new Promise((tt => {
          const pt = ft(Lt, (() => {
            Rt.close(), tt()
          }), Gt.g);
          Rt.addEventListener("open", (() => {
            Rt.send(Gt.l)
          })), Rt.addEventListener("close", (() => {
            pt(), tt()
          }))
        }))
      } catch (Rt) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", Rt)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);