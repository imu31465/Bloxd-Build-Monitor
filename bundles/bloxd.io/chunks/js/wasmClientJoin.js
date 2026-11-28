export const id = 70;
export const ids = [70];
export const modules = {
  42472: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => qt,
      f: () => Jt
    });
    const dt = new TextDecoder;

    function qt(tt) {
      const jt = new Kt(tt),
        bt = jt.value();
      if (jt.at !== tt.length) throw new Error(`msgpack: ${tt.length-jt.at} bytes after the value`);
      return bt
    }
    class Kt {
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
        const jt = this.at;
        if (jt + tt > this.bytes.length) throw new Error(`msgpack: ${tt} bytes past the end at ${jt}`);
        return this.at = jt + tt, jt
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
        const jt = this.take(8);
        return tt ? this.view.getBigInt64(jt, !1) : this.view.getBigUint64(jt, !1)
      }
      str(tt) {
        const jt = this.take(tt),
          bt = this.bytes;
        if (tt < 16) {
          let qt = "";
          for (let Kt = jt; Kt < jt + tt; Kt++) {
            const Wt = bt[Kt];
            if (Wt >= 128) return dt.decode(bt.subarray(jt, jt + tt));
            qt += String.fromCharCode(Wt)
          }
          return qt
        }
        return dt.decode(bt.subarray(jt, jt + tt))
      }
      bin(tt) {
        const jt = this.take(tt);
        return this.bytes.subarray(jt, jt + tt)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(tt) {
        this.enter();
        const jt = [];
        for (let bt = 0; bt < tt; bt++) jt.push(this.value());
        return this.depth--, jt
      }
      map(tt) {
        this.enter();
        const jt = {};
        for (let bt = 0; bt < tt; bt++) {
          const tt = this.value(),
            bt = this.value();
          jt["__proto__" === tt ? "__proto_" : String(tt)] = bt
        }
        return this.depth--, jt
      }
      ext(tt) {
        const jt = this.view.getInt8(this.take(1)),
          bt = this.take(tt);
        if (0 !== jt) {
          if (-1 === jt) {
            if (1 === tt) return new Date(NaN);
            if (4 === tt) return new Date(1e3 * this.view.getUint32(bt, !1));
            if (8 === tt) {
              const tt = this.view.getUint32(bt, !1),
                jt = tt >>> 2,
                dt = 4294967296 * (3 & tt) + this.view.getUint32(bt + 4, !1);
              return new Date(1e3 * dt + jt / 1e6)
            }
            if (12 === tt) {
              const tt = this.view.getUint32(bt, !1),
                jt = 4294967296 * this.view.getInt32(bt + 4, !1) + this.view.getUint32(bt + 8, !1);
              return new Date(1e3 * jt + tt / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${jt} of ${tt} bytes`)
        }
      }
    }
    const Wt = new TextEncoder,
      Dt = -(2n ** 63n),
      Qt = 2n ** 63n - 1n,
      Ct = 2n ** 64n - 1n;

    function Jt(tt) {
      const jt = new Vt;
      return jt.value(tt, 0), jt.bytes()
    }
    class Vt {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(tt, jt) {
        if (jt > 512) throw new Error("msgpack: nested too deep");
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
              for (const bt of tt) this.value(bt, jt + 1)
            } else {
              var bt, dt;
              if (Object.getPrototypeOf(tt) !== Object.prototype && null !== Object.getPrototypeOf(tt)) throw new Error(`msgpack: can't encode a ${null!==(bt=null===(dt=tt.constructor)||void 0===dt?void 0:dt.name)&&void 0!==bt?bt:"object"}`);
              {
                const bt = Object.keys(tt);
                this.head(bt.length, 222, 128, 222, 223);
                for (const dt of bt) this.string(dt), this.value(tt[dt], jt + 1)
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
        const jt = tt >= Dt && tt <= Qt;
        if (!jt && (tt < 0n || tt > Ct)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(jt ? 211 : 207), this.room(8), jt ? this.view.setBigInt64(this.at, tt, !1) : this.view.setBigUint64(this.at, tt, !1), this.at += 8
      }
      string(tt) {
        const jt = Wt.encode(tt);
        this.head(jt.length, 217, 160, 218, 219), this.room(jt.length), this.buf.set(jt, this.at), this.at += jt.length
      }
      head(tt, jt, bt, dt, qt) {
        bt >= 0 && tt < (160 === bt ? 32 : 16) ? this.u8(bt | tt) : jt !== dt && tt < 256 ? (this.u8(jt), this.u8(tt)) : tt < 65536 ? (this.u8(dt), this.u16(tt)) : (this.u8(qt), this.u32(tt))
      }
      room(tt) {
        if (this.at + tt <= this.buf.length) return;
        let jt = 2 * this.buf.length;
        for (; jt < this.at + tt;) jt *= 2;
        const bt = new Uint8Array(jt);
        bt.set(this.buf.subarray(0, this.at)), this.buf = bt, this.view = new DataView(bt.buffer)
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
  55030: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      joinRoom: () => Vt,
      leaveHeldSeat: () => rt,
      resumeRoom: () => It
    });
    var dt = bt(142),
      qt = bt(1226),
      Kt = bt(37988),
      Wt = bt(42472),
      Dt = bt(5589),
      Qt = bt(42641),
      Ct = bt(42751);
    const Jt = Uint8Array.of(13, ...(0, Wt.f)(dt.g));
    async function Vt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await pt(tt, jt, bt)
      } catch (qt) {
        var dt;
        const Kt = await (null === (dt = jt.optionsAfterRefusal) || void 0 === dt ? void 0 : dt.call(jt, qt));
        if (!Kt) throw qt;
        return pt(tt, {
          ...jt,
          joinOptions: Kt
        }, {
          ...bt,
          early: void 0
        })
      }
    }
    async function pt(tt, jt, bt) {
      var dt;
      const {
        signal: Kt
      } = bt, Wt = () => (0, Ct.h)(jt.endpoint, jt.roomName, jt.joinOptions, bt), {
        early: Dt
      } = bt, Qt = Dt ? null !== (dt = await Dt.take(Kt)) && void 0 !== dt ? dt : await Dt.reserveInstead(Wt, Kt) : await Wt();
      return (0, qt.t)(Kt), ot(tt, jt.endpoint, Qt, bt, !1)
    }
    async function It(tt, jt, bt, dt) {
      let Kt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const Wt = await (0, Ct.g)(jt, bt, dt, Kt);
      return (0, qt.t)(Kt.signal), ot(tt, jt, Wt, Kt, !0)
    }

    function Tt(tt, jt, bt) {
      const dt = (0, Ct.k)(tt, jt);
      return bt.createSocket ? bt.createSocket(dt) : new WebSocket(dt)
    }

    function nt(tt, jt, bt) {
      var dt;
      let qt = !1;
      return (null !== (dt = tt.setTimer) && void 0 !== dt ? dt : (tt, jt) => {
        setTimeout(tt, jt)
      })((() => {
        qt || jt()
      }), bt), () => {
        qt = !0
      }
    }
    async function ot(tt, jt, bt, dt, Wt) {
      const {
        signal: Ct
      } = dt, Vt = Tt(jt, bt, dt);
      let pt = !1,
        It = null,
        ot = null;
      const rt = [];
      let it = !1,
        Rt = !1;
      const zt = tt => {
        var jt;
        Rt = !0, null === (jt = ot) || void 0 === jt || jt.reject(new Qt.b("the room socket closed before the resume", "closed", tt.code))
      };
      Wt && Vt.addEventListener("close", zt);
      const lt = (tt, jt) => {
          var bt;
          if (tt === (Wt ? Dt.M.Resumed : Dt.M.Activated)) it = !0, null === (bt = ot) || void 0 === bt || bt.resolve();
          else if (!Wt || tt !== Dt.M.ResumeRefused && tt !== Dt.M.Activated)
            if (tt === Dt.M.Error) {
              var dt;
              null === (dt = ot) || void 0 === dt || dt.reject(new Qt.b(`the room refused the join (code ${jt})`, "roomError", jt))
            } else {
              var qt;
              null === (qt = ot) || void 0 === qt || qt.reject(new Qt.b("the room socket closed before the join", "closed", jt, null, pt))
            }
          else {
            var Kt;
            null === (Kt = ot) || void 0 === Kt || Kt.reject(new Qt.n("the core refused the resume: it held no game"))
          }
        },
        Bt = tt.onConnection(((tt, jt, bt) => {
          null === It ? rt.push([tt, jt, bt]) : tt === It && lt(jt, bt)
        })),
        Yt = tt.attachSocket(Vt);
      if (null === Yt) throw Bt(), new Qt.b("the core could not take the room socket", "attach");
      var Nt;
      (It = Yt, Wt) && (null === (Nt = dt.onAttached) || void 0 === Nt || Nt.call(dt));
      const vt = Wt ? null : new Kt.e((() => {
        var jt, bt;
        null === (jt = tt.flushNet) || void 0 === jt || jt.call(tt), null === (bt = ot) || void 0 === bt || bt.reject(new Kt.g(pt ? "socket" : "socket_unopened"))
      }));
      Vt.addEventListener("open", (() => {
        pt = !0, null === vt || void 0 === vt || vt.socketOpened()
      }), {
        once: !0
      });
      let Ot = !1;
      const St = () => {
        if (Ot) return;
        if (Ot = !0, Bt(), Wt && (Vt.removeEventListener("close", zt), !it && !(null !== Ct && void 0 !== Ct && Ct.aborted && (0, qt.h)(Ct) instanceof Qt.p))) return void(Rt || tt.closeSocket(Yt));
        it && tt.leaveRoom(Yt) || tt.sendRaw(Yt, Qt.k) ? nt(dt, (() => {
          tt.closeSocket(Yt)
        }), Qt.d) : tt.closeSocket(Yt)
      };
      try {
        await new Promise(((jt, bt) => {
          const dt = () => {
            var jt;
            Wt && (null === (jt = tt.flushNet) || void 0 === jt || jt.call(tt));
            bt((0, qt.h)(Ct))
          };
          null === Ct || void 0 === Ct || Ct.addEventListener("abort", dt, {
            once: !0
          }), ot = {
            resolve: () => {
              null === Ct || void 0 === Ct || Ct.removeEventListener("abort", dt), jt()
            },
            reject: tt => {
              null === Ct || void 0 === Ct || Ct.removeEventListener("abort", dt), bt(tt)
            }
          };
          for (const [tt, qt, Kt] of rt.splice(0)) tt === It && lt(qt, Kt)
        })), null === vt || void 0 === vt || vt.answered()
      } catch (Mt) {
        throw St(), Mt
      } finally {
        null === vt || void 0 === vt || vt.stop()
      }
      Wt && Vt.removeEventListener("close", zt);
      return {
        conn: Yt,
        seat: bt,
        leave: St,
        detach: () => {
          Ot = !0, Bt()
        },
        endJoinAd: () => !Ot && tt.sendRaw(Yt, Jt)
      }
    }
    async function rt(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const qt = Tt(tt, await (0, Ct.g)(tt, jt, bt, dt), dt);
        qt.binaryType = "arraybuffer", await new Promise((tt => {
          const jt = nt(dt, (() => {
            qt.close(), tt()
          }), Qt.d);
          qt.addEventListener("open", (() => {
            qt.send(Qt.k)
          })), qt.addEventListener("close", (() => {
            jt(), tt()
          }))
        }))
      } catch (qt) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", qt)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);