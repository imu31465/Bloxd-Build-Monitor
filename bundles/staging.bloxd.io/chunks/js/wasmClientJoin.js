export const id = 79;
export const ids = [79];
export const modules = {
  45069: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me,
      d: () => oe
    });
    const le = new TextDecoder;

    function Me(ee) {
      const Qe = new ae(ee),
        je = Qe.value();
      if (Qe.at !== ee.length) throw new Error(`msgpack: ${ee.length-Qe.at} bytes after the value`);
      return je
    }
    class ae {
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
        const Qe = this.at;
        if (Qe + ee > this.bytes.length) throw new Error(`msgpack: ${ee} bytes past the end at ${Qe}`);
        return this.at = Qe + ee, Qe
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
        const Qe = this.take(8);
        return ee ? this.view.getBigInt64(Qe, !1) : this.view.getBigUint64(Qe, !1)
      }
      str(ee) {
        const Qe = this.take(ee),
          je = this.bytes;
        if (ee < 16) {
          let Me = "";
          for (let ae = Qe; ae < Qe + ee; ae++) {
            const Re = je[ae];
            if (Re >= 128) return le.decode(je.subarray(Qe, Qe + ee));
            Me += String.fromCharCode(Re)
          }
          return Me
        }
        return le.decode(je.subarray(Qe, Qe + ee))
      }
      bin(ee) {
        const Qe = this.take(ee);
        return this.bytes.subarray(Qe, Qe + ee)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(ee) {
        this.enter();
        const Qe = [];
        for (let je = 0; je < ee; je++) Qe.push(this.value());
        return this.depth--, Qe
      }
      map(ee) {
        this.enter();
        const Qe = {};
        for (let je = 0; je < ee; je++) {
          const ee = this.value(),
            je = this.value();
          Qe["__proto__" === ee ? "__proto_" : String(ee)] = je
        }
        return this.depth--, Qe
      }
      ext(ee) {
        const Qe = this.view.getInt8(this.take(1)),
          je = this.take(ee);
        if (0 !== Qe) {
          if (-1 === Qe) {
            if (1 === ee) return new Date(NaN);
            if (4 === ee) return new Date(1e3 * this.view.getUint32(je, !1));
            if (8 === ee) {
              const ee = this.view.getUint32(je, !1),
                Qe = ee >>> 2,
                le = 4294967296 * (3 & ee) + this.view.getUint32(je + 4, !1);
              return new Date(1e3 * le + Qe / 1e6)
            }
            if (12 === ee) {
              const ee = this.view.getUint32(je, !1),
                Qe = 4294967296 * this.view.getInt32(je + 4, !1) + this.view.getUint32(je + 8, !1);
              return new Date(1e3 * Qe + ee / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${Qe} of ${ee} bytes`)
        }
      }
    }
    const Re = new TextEncoder,
      ne = -(2n ** 63n),
      Ye = 2n ** 63n - 1n,
      re = 2n ** 64n - 1n;

    function oe(ee) {
      const Qe = new Ke;
      return Qe.value(ee, 0), Qe.bytes()
    }
    class Ke {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(ee, Qe) {
        if (Qe > 512) throw new Error("msgpack: nested too deep");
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
              for (const je of ee) this.value(je, Qe + 1)
            } else {
              var je, le;
              if (Object.getPrototypeOf(ee) !== Object.prototype && null !== Object.getPrototypeOf(ee)) throw new Error(`msgpack: can't encode a ${null!==(je=null===(le=ee.constructor)||void 0===le?void 0:le.name)&&void 0!==je?je:"object"}`);
              {
                const je = Object.keys(ee);
                this.head(je.length, 222, 128, 222, 223);
                for (const le of je) this.string(le), this.value(ee[le], Qe + 1)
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
        const Qe = ee >= ne && ee <= Ye;
        if (!Qe && (ee < 0n || ee > re)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(Qe ? 211 : 207), this.room(8), Qe ? this.view.setBigInt64(this.at, ee, !1) : this.view.setBigUint64(this.at, ee, !1), this.at += 8
      }
      string(ee) {
        const Qe = Re.encode(ee);
        this.head(Qe.length, 217, 160, 218, 219), this.room(Qe.length), this.buf.set(Qe, this.at), this.at += Qe.length
      }
      head(ee, Qe, je, le, Me) {
        je >= 0 && ee < (160 === je ? 32 : 16) ? this.u8(je | ee) : Qe !== le && ee < 256 ? (this.u8(Qe), this.u8(ee)) : ee < 65536 ? (this.u8(le), this.u16(ee)) : (this.u8(Me), this.u32(ee))
      }
      room(ee) {
        if (this.at + ee <= this.buf.length) return;
        let Qe = 2 * this.buf.length;
        for (; Qe < this.at + ee;) Qe *= 2;
        const je = new Uint8Array(Qe);
        je.set(this.buf.subarray(0, this.at)), this.buf = je, this.view = new DataView(je.buffer)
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
  58350: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      joinRoom: () => Ke,
      leaveHeldSeat: () => Pe,
      resumeRoom: () => Ae
    });
    var le = je(713),
      Me = je(1441),
      ae = je(8515),
      Re = je(45069),
      ne = je(6834),
      Ye = je(39742),
      re = je(45199);
    const oe = Uint8Array.of(13, ...(0, Re.d)(le.g));
    async function Ke(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await ie(ee, Qe, je)
      } catch (Me) {
        var le;
        const ae = await (null === (le = Qe.optionsAfterRefusal) || void 0 === le ? void 0 : le.call(Qe, Me));
        if (!ae) throw Me;
        return ie(ee, {
          ...Qe,
          joinOptions: ae
        }, {
          ...je,
          early: void 0
        })
      }
    }
    async function ie(ee, Qe, je) {
      var le;
      const {
        signal: ae
      } = je, Re = () => (0, re.f)(Qe.endpoint, Qe.roomName, Qe.joinOptions, je), {
        early: ne
      } = je, Ye = ne ? null !== (le = await ne.take(ae)) && void 0 !== le ? le : await ne.reserveInstead(Re, ae) : await Re();
      return (0, Me.w)(ae), Ne(ee, Qe.endpoint, Ye, je, !1)
    }
    async function Ae(ee, Qe, je, le) {
      let ae = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const Re = await (0, re.e)(Qe, je, le, ae);
      return (0, Me.w)(ae.signal), Ne(ee, Qe, Re, ae, !0)
    }

    function we(ee, Qe, je) {
      const le = (0, re.h)(ee, Qe);
      return je.createSocket ? je.createSocket(le) : new WebSocket(le)
    }

    function fe(ee, Qe, je) {
      var le;
      let Me = !1;
      return (null !== (le = ee.setTimer) && void 0 !== le ? le : (ee, Qe) => {
        setTimeout(ee, Qe)
      })((() => {
        Me || Qe()
      }), je), () => {
        Me = !0
      }
    }
    async function Ne(ee, Qe, je, le, Re) {
      const {
        signal: re
      } = le, Ke = we(Qe, je, le);
      let ie = !1,
        Ae = null,
        Ne = null;
      const Pe = [];
      let me = !1,
        pe = !1;
      const ce = ee => {
        var Qe;
        pe = !0, null === (Qe = Ne) || void 0 === Qe || Qe.reject(new Ye.d("the room socket closed before the resume", "closed", ee.code))
      };
      Re && Ke.addEventListener("close", ce);
      const ve = (ee, Qe) => {
          var je;
          if (ee === (Re ? ne.D.Resumed : ne.D.Activated)) me = !0, null === (je = Ne) || void 0 === je || je.resolve();
          else if (!Re || ee !== ne.D.ResumeRefused && ee !== ne.D.Activated)
            if (ee === ne.D.Error) {
              var le;
              null === (le = Ne) || void 0 === le || le.reject(new Ye.d(`the room refused the join (code ${Qe})`, "roomError", Qe))
            } else {
              var Me;
              null === (Me = Ne) || void 0 === Me || Me.reject(new Ye.d("the room socket closed before the join", "closed", Qe, null, ie))
            }
          else {
            var ae;
            null === (ae = Ne) || void 0 === ae || ae.reject(new Ye.p("the core refused the resume: it held no game"))
          }
        },
        Se = ee.onConnection(((ee, Qe, je) => {
          null === Ae ? Pe.push([ee, Qe, je]) : ee === Ae && ve(Qe, je)
        })),
        he = ee.attachSocket(Ke);
      if (null === he) throw Se(), new Ye.d("the core could not take the room socket", "attach");
      var Ge;
      (Ae = he, Re) && (null === (Ge = le.onAttached) || void 0 === Ge || Ge.call(le));
      const Fe = Re ? null : new ae.e((() => {
        var Qe, je;
        null === (Qe = ee.flushNet) || void 0 === Qe || Qe.call(ee), null === (je = Ne) || void 0 === je || je.reject(new ae.h(ie ? "socket" : "socket_unopened"))
      }));
      Ke.addEventListener("open", (() => {
        ie = !0, null === Fe || void 0 === Fe || Fe.socketOpened()
      }), {
        once: !0
      });
      let ge = !1;
      const te = () => {
        if (ge) return;
        if (ge = !0, Se(), Re && (Ke.removeEventListener("close", ce), !me && !(null !== re && void 0 !== re && re.aborted && (0, Me.g)(re) instanceof Ye.s))) return void(pe || ee.closeSocket(he));
        me && ee.leaveRoom(he) || ee.sendRaw(he, Ye.j) ? fe(le, (() => {
          ee.closeSocket(he)
        }), Ye.e) : ee.closeSocket(he)
      };
      try {
        await new Promise(((Qe, je) => {
          const le = () => {
            var Qe;
            Re && (null === (Qe = ee.flushNet) || void 0 === Qe || Qe.call(ee));
            je((0, Me.g)(re))
          };
          null === re || void 0 === re || re.addEventListener("abort", le, {
            once: !0
          }), Ne = {
            resolve: () => {
              null === re || void 0 === re || re.removeEventListener("abort", le), Qe()
            },
            reject: ee => {
              null === re || void 0 === re || re.removeEventListener("abort", le), je(ee)
            }
          };
          for (const [ee, Me, ae] of Pe.splice(0)) ee === Ae && ve(Me, ae)
        })), null === Fe || void 0 === Fe || Fe.answered()
      } catch (Be) {
        throw te(), Be
      } finally {
        null === Fe || void 0 === Fe || Fe.stop()
      }
      Re && Ke.removeEventListener("close", ce);
      return {
        conn: he,
        seat: je,
        leave: te,
        detach: () => {
          ge = !0, Se()
        },
        endJoinAd: () => !ge && ee.sendRaw(he, oe)
      }
    }
    async function Pe(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const Me = we(ee, await (0, re.e)(ee, Qe, je, le), le);
        Me.binaryType = "arraybuffer", await new Promise((ee => {
          const Qe = fe(le, (() => {
            Me.close(), ee()
          }), Ye.e);
          Me.addEventListener("open", (() => {
            Me.send(Ye.j)
          })), Me.addEventListener("close", (() => {
            Qe(), ee()
          }))
        }))
      } catch (Me) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", Me)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);