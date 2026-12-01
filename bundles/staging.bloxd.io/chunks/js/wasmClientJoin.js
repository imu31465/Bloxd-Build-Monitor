export const id = 74;
export const ids = [74];
export const modules = {
  43613: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => fe,
      d: () => Ue
    });
    const Be = new TextDecoder;

    function fe(ee) {
      const Me = new Ee(ee),
        Pe = Me.value();
      if (Me.at !== ee.length) throw new Error(`msgpack: ${ee.length-Me.at} bytes after the value`);
      return Pe
    }
    class Ee {
      constructor(ee) {
        this.bytes = ee, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(ee.buffer, ee.byteOffset, ee.byteLength)
      }
      value() {
        const ee = this.u8();
        if (ee <= 127) return ee;
        if (ee >= 224) return ee - 256;
        if (ee >= 128 && ee <= 143) return this.map(15 & ee);
        if (ee >= 144 && ee <= 159) return this.array(15 & ee);
        if (ee >= 160 && ee <= 191) return this.str(31 & ee);
        switch (ee) {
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
            throw new Error(`msgpack: unknown byte 0x${ee.toString(16)} at ${this.at-1}`)
        }
      }
      take(ee) {
        const Me = this.at;
        if (Me + ee > this.bytes.length) throw new Error(`msgpack: ${ee} bytes past the end at ${Me}`);
        return this.at = Me + ee, Me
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
      int64(ee) {
        const Me = this.take(8);
        return ee ? this.view.getBigInt64(Me, !1) : this.view.getBigUint64(Me, !1)
      }
      str(ee) {
        const Me = this.take(ee),
          Pe = this.bytes;
        if (ee < 16) {
          let fe = "";
          for (let Ee = Me; Ee < Me + ee; Ee++) {
            const Ne = Pe[Ee];
            if (Ne >= 128) return Be.decode(Pe.subarray(Me, Me + ee));
            fe += String.fromCharCode(Ne)
          }
          return fe
        }
        return Be.decode(Pe.subarray(Me, Me + ee))
      }
      bin(ee) {
        const Me = this.take(ee);
        return this.bytes.subarray(Me, Me + ee)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(ee) {
        this.enter();
        const Me = [];
        for (let Pe = 0; Pe < ee; Pe++) Me.push(this.value());
        return this.depth--, Me
      }
      map(ee) {
        this.enter();
        const Me = {};
        for (let Pe = 0; Pe < ee; Pe++) {
          const ee = this.value(),
            Pe = this.value();
          Me["__proto__" === ee ? "__proto_" : String(ee)] = Pe
        }
        return this.depth--, Me
      }
      ext(ee) {
        const Me = this.view.getInt8(this.take(1)),
          Pe = this.take(ee);
        if (0 !== Me) {
          if (-1 === Me) {
            if (1 === ee) return new Date(NaN);
            if (4 === ee) return new Date(1e3 * this.view.getUint32(Pe, !1));
            if (8 === ee) {
              const ee = this.view.getUint32(Pe, !1),
                Me = ee >>> 2,
                Be = 4294967296 * (3 & ee) + this.view.getUint32(Pe + 4, !1);
              return new Date(1e3 * Be + Me / 1e6)
            }
            if (12 === ee) {
              const ee = this.view.getUint32(Pe, !1),
                Me = 4294967296 * this.view.getInt32(Pe + 4, !1) + this.view.getUint32(Pe + 8, !1);
              return new Date(1e3 * Me + ee / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${Me} of ${ee} bytes`)
        }
      }
    }
    const Ne = new TextEncoder,
      Qe = -(2n ** 63n),
      Fe = 2n ** 63n - 1n,
      ge = 2n ** 64n - 1n;

    function Ue(ee) {
      const Me = new Ke;
      return Me.value(ee, 0), Me.bytes()
    }
    class Ke {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(ee, Me) {
        if (Me > 512) throw new Error("msgpack: nested too deep");
        switch (typeof ee) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(ee ? 195 : 194);
          case "number":
            return void this.number(ee);
          case "bigint":
            return void this.bigint(ee);
          case "string":
            return void this.string(ee);
          case "object":
            if (null === ee) this.u8(192);
            else if (ee instanceof Uint8Array) this.head(ee.length, 196, -1, 197, 198), this.room(ee.length), this.buf.set(ee, this.at), this.at += ee.length;
            else if (Array.isArray(ee)) {
              this.head(ee.length, 220, 144, 220, 221);
              for (const Pe of ee) this.value(Pe, Me + 1)
            } else {
              var Pe, Be;
              if (Object.getPrototypeOf(ee) !== Object.prototype && null !== Object.getPrototypeOf(ee)) throw new Error(`msgpack: can't encode a ${null!==(Pe=null===(Be=ee.constructor)||void 0===Be?void 0:Be.name)&&void 0!==Pe?Pe:"object"}`);
              {
                const Pe = Object.keys(ee);
                this.head(Pe.length, 222, 128, 222, 223);
                for (const Be of Pe) this.string(Be), this.value(ee[Be], Me + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof ee)
        }
      }
      number(ee) {
        Number.isInteger(ee) && ee >= -2147483648 && ee <= 4294967295 ? ee >= 0 ? ee < 128 ? this.u8(ee) : ee < 256 ? (this.u8(204), this.u8(ee)) : ee < 65536 ? (this.u8(205), this.u16(ee)) : (this.u8(206), this.u32(ee)) : ee >= -32 ? this.u8(ee + 256) : ee >= -128 ? (this.u8(208), this.u8(ee + 256)) : ee >= -32768 ? (this.u8(209), this.u16(ee + 65536)) : (this.u8(210), this.u32(ee >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, ee, !1), this.at += 8)
      }
      bigint(ee) {
        const Me = ee >= Qe && ee <= Fe;
        if (!Me && (ee < 0n || ee > ge)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(Me ? 211 : 207), this.room(8), Me ? this.view.setBigInt64(this.at, ee, !1) : this.view.setBigUint64(this.at, ee, !1), this.at += 8
      }
      string(ee) {
        const Me = Ne.encode(ee);
        this.head(Me.length, 217, 160, 218, 219), this.room(Me.length), this.buf.set(Me, this.at), this.at += Me.length
      }
      head(ee, Me, Pe, Be, fe) {
        Pe >= 0 && ee < (160 === Pe ? 32 : 16) ? this.u8(Pe | ee) : Me !== Be && ee < 256 ? (this.u8(Me), this.u8(ee)) : ee < 65536 ? (this.u8(Be), this.u16(ee)) : (this.u8(fe), this.u32(ee))
      }
      room(ee) {
        if (this.at + ee <= this.buf.length) return;
        let Me = 2 * this.buf.length;
        for (; Me < this.at + ee;) Me *= 2;
        const Pe = new Uint8Array(Me);
        Pe.set(this.buf.subarray(0, this.at)), this.buf = Pe, this.view = new DataView(Pe.buffer)
      }
      u8(ee) {
        this.room(1), this.buf[this.at++] = ee
      }
      u16(ee) {
        this.room(2), this.view.setUint16(this.at, ee, !1), this.at += 2
      }
      u32(ee) {
        this.room(4), this.view.setUint32(this.at, ee, !1), this.at += 4
      }
    }
  },
  56291: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      joinRoom: () => Ke,
      leaveHeldSeat: () => Re,
      resumeRoom: () => ie
    });
    var Be = Pe(177),
      fe = Pe(1378),
      Ee = Pe(7661),
      Ne = Pe(43613),
      Qe = Pe(5944),
      Fe = Pe(38719),
      ge = Pe(43735);
    const Ue = Uint8Array.of(13, ...(0, Ne.d)(Be.i));
    async function Ke(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await ke(ee, Me, Pe)
      } catch (fe) {
        var Be;
        const Ee = await (null === (Be = Me.optionsAfterRefusal) || void 0 === Be ? void 0 : Be.call(Me, fe));
        if (!Ee) throw fe;
        return ke(ee, {
          ...Me,
          joinOptions: Ee
        }, {
          ...Pe,
          early: void 0
        })
      }
    }
    async function ke(ee, Me, Pe) {
      var Be;
      const {
        signal: Ee
      } = Pe, Ne = () => (0, ge.j)(Me.endpoint, Me.roomName, Me.joinOptions, Pe), {
        early: Qe
      } = Pe, Fe = Qe ? null !== (Be = await Qe.take(Ee)) && void 0 !== Be ? Be : await Qe.reserveInstead(Ne, Ee) : await Ne();
      return (0, fe.u)(Ee), Oe(ee, Me.endpoint, Fe, Pe, !1)
    }
    async function ie(ee, Me, Pe, Be) {
      let Ee = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const Ne = await (0, ge.h)(Me, Pe, Be, Ee);
      return (0, fe.u)(Ee.signal), Oe(ee, Me, Ne, Ee, !0)
    }

    function de(ee, Me, Pe) {
      const Be = (0, ge.m)(ee, Me);
      return Pe.createSocket ? Pe.createSocket(Be) : new WebSocket(Be)
    }

    function me(ee, Me, Pe) {
      var Be;
      let fe = !1;
      return (null !== (Be = ee.setTimer) && void 0 !== Be ? Be : (ee, Me) => {
        setTimeout(ee, Me)
      })((() => {
        fe || Me()
      }), Pe), () => {
        fe = !0
      }
    }
    async function Oe(ee, Me, Pe, Be, Ne) {
      const {
        signal: ge
      } = Be, Ke = de(Me, Pe, Be);
      let ke = !1,
        ie = null,
        Oe = null;
      const Re = [];
      let ue = !1,
        Ze = !1;
      const Se = ee => {
        var Me;
        Ze = !0, null === (Me = Oe) || void 0 === Me || Me.reject(new Fe.c("the room socket closed before the resume", "closed", ee.code))
      };
      Ne && Ke.addEventListener("close", Se);
      const re = (ee, Me) => {
          var Pe;
          if (ee === (Ne ? Qe.x.Resumed : Qe.x.Activated)) ue = !0, null === (Pe = Oe) || void 0 === Pe || Pe.resolve();
          else if (!Ne || ee !== Qe.x.ResumeRefused && ee !== Qe.x.Activated)
            if (ee === Qe.x.Error) {
              var Be;
              null === (Be = Oe) || void 0 === Be || Be.reject(new Fe.c(`the room refused the join (code ${Me})`, "roomError", Me))
            } else {
              var fe;
              null === (fe = Oe) || void 0 === fe || fe.reject(new Fe.c("the room socket closed before the join", "closed", Me, null, ke))
            }
          else {
            var Ee;
            null === (Ee = Oe) || void 0 === Ee || Ee.reject(new Fe.m("the core refused the resume: it held no game"))
          }
        },
        Ie = ee.onConnection(((ee, Me, Pe) => {
          null === ie ? Re.push([ee, Me, Pe]) : ee === ie && re(Me, Pe)
        })),
        De = ee.attachSocket(Ke);
      if (null === De) throw Ie(), new Fe.c("the core could not take the room socket", "attach");
      var be;
      (ie = De, Ne) && (null === (be = Be.onAttached) || void 0 === be || be.call(Be));
      const ve = Ne ? null : new Ee.e((() => {
        var Me, Pe;
        null === (Me = ee.flushNet) || void 0 === Me || Me.call(ee), null === (Pe = Oe) || void 0 === Pe || Pe.reject(new Ee.i(ke ? "socket" : "socket_unopened"))
      }));
      Ke.addEventListener("open", (() => {
        ke = !0, null === ve || void 0 === ve || ve.socketOpened()
      }), {
        once: !0
      });
      let ne = !1;
      const Ae = () => {
        if (ne) return;
        if (ne = !0, Ie(), Ne && (Ke.removeEventListener("close", Se), !ue && !(null !== ge && void 0 !== ge && ge.aborted && (0, fe.f)(ge) instanceof Fe.o))) return void(Ze || ee.closeSocket(De));
        ue && ee.leaveRoom(De) || ee.sendRaw(De, Fe.h) ? me(Be, (() => {
          ee.closeSocket(De)
        }), Fe.e) : ee.closeSocket(De)
      };
      try {
        await new Promise(((Me, Pe) => {
          const Be = () => {
            var Me;
            Ne && (null === (Me = ee.flushNet) || void 0 === Me || Me.call(ee));
            Pe((0, fe.f)(ge))
          };
          null === ge || void 0 === ge || ge.addEventListener("abort", Be, {
            once: !0
          }), Oe = {
            resolve: () => {
              null === ge || void 0 === ge || ge.removeEventListener("abort", Be), Me()
            },
            reject: ee => {
              null === ge || void 0 === ge || ge.removeEventListener("abort", Be), Pe(ee)
            }
          };
          for (const [ee, fe, Ee] of Re.splice(0)) ee === ie && re(fe, Ee)
        })), null === ve || void 0 === ve || ve.answered()
      } catch (ae) {
        throw Ae(), ae
      } finally {
        null === ve || void 0 === ve || ve.stop()
      }
      Ne && Ke.removeEventListener("close", Se);
      return {
        conn: De,
        seat: Pe,
        leave: Ae,
        detach: () => {
          ne = !0, Ie()
        },
        endJoinAd: () => !ne && ee.sendRaw(De, Ue)
      }
    }
    async function Re(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const fe = de(ee, await (0, ge.h)(ee, Me, Pe, Be), Be);
        fe.binaryType = "arraybuffer", await new Promise((ee => {
          const Me = me(Be, (() => {
            fe.close(), ee()
          }), Fe.e);
          fe.addEventListener("open", (() => {
            fe.send(Fe.h)
          })), fe.addEventListener("close", (() => {
            Me(), ee()
          }))
        }))
      } catch (fe) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", fe)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);