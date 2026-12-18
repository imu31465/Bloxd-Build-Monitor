export const id = 85;
export const ids = [85];
export const modules = {
  43702: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => qe,
      e: () => Qe
    });
    const Me = new TextDecoder;

    function qe(ee) {
      const Pe = new ye(ee),
        Ne = Pe.value();
      if (Pe.at !== ee.length) throw new Error(`msgpack: ${ee.length-Pe.at} bytes after the value`);
      return Ne
    }
    class ye {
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
        const Pe = this.at;
        if (Pe + ee > this.bytes.length) throw new Error(`msgpack: ${ee} bytes past the end at ${Pe}`);
        return this.at = Pe + ee, Pe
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
        const Pe = this.take(8);
        return ee ? this.view.getBigInt64(Pe, !1) : this.view.getBigUint64(Pe, !1)
      }
      str(ee) {
        const Pe = this.take(ee),
          Ne = this.bytes;
        if (ee < 16) {
          let qe = "";
          for (let ye = Pe; ye < Pe + ee; ye++) {
            const Ye = Ne[ye];
            if (Ye >= 128) return Me.decode(Ne.subarray(Pe, Pe + ee));
            qe += String.fromCharCode(Ye)
          }
          return qe
        }
        return Me.decode(Ne.subarray(Pe, Pe + ee))
      }
      bin(ee) {
        const Pe = this.take(ee);
        return this.bytes.subarray(Pe, Pe + ee)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(ee) {
        this.enter();
        const Pe = [];
        for (let Ne = 0; Ne < ee; Ne++) Pe.push(this.value());
        return this.depth--, Pe
      }
      map(ee) {
        this.enter();
        const Pe = {};
        for (let Ne = 0; Ne < ee; Ne++) {
          const ee = this.value(),
            Ne = this.value();
          Pe["__proto__" === ee ? "__proto_" : String(ee)] = Ne
        }
        return this.depth--, Pe
      }
      ext(ee) {
        const Pe = this.view.getInt8(this.take(1)),
          Ne = this.take(ee);
        if (0 !== Pe) {
          if (-1 === Pe) {
            if (1 === ee) return new Date(NaN);
            if (4 === ee) return new Date(1e3 * this.view.getUint32(Ne, !1));
            if (8 === ee) {
              const ee = this.view.getUint32(Ne, !1),
                Pe = ee >>> 2,
                Me = 4294967296 * (3 & ee) + this.view.getUint32(Ne + 4, !1);
              return new Date(1e3 * Me + Pe / 1e6)
            }
            if (12 === ee) {
              const ee = this.view.getUint32(Ne, !1),
                Pe = 4294967296 * this.view.getInt32(Ne + 4, !1) + this.view.getUint32(Ne + 8, !1);
              return new Date(1e3 * Pe + ee / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${Pe} of ${ee} bytes`)
        }
      }
    }
    const Ye = new TextEncoder,
      te = -(2n ** 63n),
      le = 2n ** 63n - 1n,
      se = 2n ** 64n - 1n;

    function Qe(ee) {
      const Pe = new xe;
      return Pe.value(ee, 0), Pe.bytes()
    }
    class xe {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(ee, Pe) {
        if (Pe > 512) throw new Error("msgpack: nested too deep");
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
              for (const Ne of ee) this.value(Ne, Pe + 1)
            } else {
              var Ne, Me;
              if (Object.getPrototypeOf(ee) !== Object.prototype && null !== Object.getPrototypeOf(ee)) throw new Error(`msgpack: can't encode a ${null!==(Ne=null===(Me=ee.constructor)||void 0===Me?void 0:Me.name)&&void 0!==Ne?Ne:"object"}`);
              {
                const Ne = Object.keys(ee);
                this.head(Ne.length, 222, 128, 222, 223);
                for (const Me of Ne) this.string(Me), this.value(ee[Me], Pe + 1)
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
        const Pe = ee >= te && ee <= le;
        if (!Pe && (ee < 0n || ee > se)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(Pe ? 211 : 207), this.room(8), Pe ? this.view.setBigInt64(this.at, ee, !1) : this.view.setBigUint64(this.at, ee, !1), this.at += 8
      }
      string(ee) {
        const Pe = Ye.encode(ee);
        this.head(Pe.length, 217, 160, 218, 219), this.room(Pe.length), this.buf.set(Pe, this.at), this.at += Pe.length
      }
      head(ee, Pe, Ne, Me, qe) {
        Ne >= 0 && ee < (160 === Ne ? 32 : 16) ? this.u8(Ne | ee) : Pe !== Me && ee < 256 ? (this.u8(Pe), this.u8(ee)) : ee < 65536 ? (this.u8(Me), this.u16(ee)) : (this.u8(qe), this.u32(ee))
      }
      room(ee) {
        if (this.at + ee <= this.buf.length) return;
        let Pe = 2 * this.buf.length;
        for (; Pe < this.at + ee;) Pe *= 2;
        const Ne = new Uint8Array(Pe);
        Ne.set(this.buf.subarray(0, this.at)), this.buf = Ne, this.view = new DataView(Ne.buffer)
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
  56009: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      joinRoom: () => xe,
      leaveHeldSeat: () => He,
      resumeRoom: () => Le
    });
    var Me = Ne(742),
      qe = Ne(1565),
      ye = Ne(9605),
      Ye = Ne(43702),
      te = Ne(7847),
      le = Ne(41503),
      se = Ne(43917);
    const Qe = Uint8Array.of(13, ...(0, Ye.e)(Me.f));
    async function xe(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await Re(ee, Pe, Ne)
      } catch (qe) {
        var Me;
        const ye = await (null === (Me = Pe.optionsAfterRefusal) || void 0 === Me ? void 0 : Me.call(Pe, qe));
        if (!ye) throw qe;
        return Re(ee, {
          ...Pe,
          joinOptions: ye
        }, {
          ...Ne,
          early: void 0
        })
      }
    }
    async function Re(ee, Pe, Ne) {
      var Me;
      const {
        signal: ye
      } = Ne, Ye = () => (0, se.k)(Pe.endpoint, Pe.roomName, Pe.joinOptions, Ne), {
        early: te
      } = Ne, le = te ? null !== (Me = await te.take(ye)) && void 0 !== Me ? Me : await te.reserveInstead(Ye, ye) : await Ye();
      return (0, qe.u)(ye), ue(ee, Pe.endpoint, le, Ne, !1)
    }
    async function Le(ee, Pe, Ne, Me) {
      let ye = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const Ye = await (0, se.h)(Pe, Ne, Me, ye);
      return (0, qe.u)(ye.signal), ue(ee, Pe, Ye, ye, !0)
    }

    function me(ee, Pe, Ne) {
      const Me = (0, se.m)(ee, Pe);
      return Ne.createSocket ? Ne.createSocket(Me) : new WebSocket(Me)
    }

    function he(ee, Pe, Ne) {
      var Me;
      let qe = !1;
      return (null !== (Me = ee.setTimer) && void 0 !== Me ? Me : (ee, Pe) => {
        setTimeout(ee, Pe)
      })((() => {
        qe || Pe()
      }), Ne), () => {
        qe = !0
      }
    }
    async function ue(ee, Pe, Ne, Me, Ye) {
      const {
        signal: se
      } = Me, xe = me(Pe, Ne, Me);
      let Re = !1,
        Le = null,
        ue = null;
      const He = [];
      let Xe = !1,
        de = !1;
      const Ve = ee => {
        var Pe;
        de = !0, null === (Pe = ue) || void 0 === Pe || Pe.reject(new le.d("the room socket closed before the resume", "closed", ee.code))
      };
      Ye && xe.addEventListener("close", Ve);
      const Fe = (ee, Pe) => {
          var Ne;
          if (ee === (Ye ? te.F.Resumed : te.F.Activated)) Xe = !0, null === (Ne = ue) || void 0 === Ne || Ne.resolve();
          else if (!Ye || ee !== te.F.ResumeRefused && ee !== te.F.Activated)
            if (ee === te.F.Error) {
              var Me;
              null === (Me = ue) || void 0 === Me || Me.reject(new le.d(`the room refused the join (code ${Pe})`, "roomError", Pe))
            } else {
              var qe;
              null === (qe = ue) || void 0 === qe || qe.reject(new le.d("the room socket closed before the join", "closed", Pe, null, Re))
            }
          else {
            var ye;
            null === (ye = ue) || void 0 === ye || ye.reject(new le.r("the core refused the resume: it held no game"))
          }
        },
        Se = ee.onConnection(((ee, Pe, Ne) => {
          null === Le ? He.push([ee, Pe, Ne]) : ee === Le && Fe(Pe, Ne)
        })),
        Ze = ee.attachSocket(xe);
      if (null === Ze) throw Se(), new le.d("the core could not take the room socket", "attach");
      var je;
      (Le = Ze, Ye) && (null === (je = Me.onAttached) || void 0 === je || je.call(Me));
      const Ke = Ye ? null : new ye.b((() => {
        var Pe, Ne;
        null === (Pe = ee.flushNet) || void 0 === Pe || Pe.call(ee), null === (Ne = ue) || void 0 === Ne || Ne.reject(new ye.d(Re ? "socket" : "socket_unopened"))
      }));
      xe.addEventListener("open", (() => {
        Re = !0, null === Ke || void 0 === Ke || Ke.socketOpened()
      }), {
        once: !0
      });
      let ze = !1;
      const We = () => {
        if (ze) return;
        if (ze = !0, Se(), Ye && (xe.removeEventListener("close", Ve), !Xe && !(null !== se && void 0 !== se && se.aborted && (0, qe.f)(se) instanceof le.s))) return void(de || ee.closeSocket(Ze));
        Xe && ee.leaveRoom(Ze) || ee.sendRaw(Ze, le.k) ? he(Me, (() => {
          ee.closeSocket(Ze)
        }), le.f) : ee.closeSocket(Ze)
      };
      try {
        await new Promise(((Pe, Ne) => {
          const Me = () => {
            var Pe;
            Ye && (null === (Pe = ee.flushNet) || void 0 === Pe || Pe.call(ee));
            Ne((0, qe.f)(se))
          };
          null === se || void 0 === se || se.addEventListener("abort", Me, {
            once: !0
          }), ue = {
            resolve: () => {
              null === se || void 0 === se || se.removeEventListener("abort", Me), Pe()
            },
            reject: ee => {
              null === se || void 0 === se || se.removeEventListener("abort", Me), Ne(ee)
            }
          };
          for (const [ee, qe, ye] of He.splice(0)) ee === Le && Fe(qe, ye)
        })), null === Ke || void 0 === Ke || Ke.answered()
      } catch (ke) {
        throw We(), ke
      } finally {
        null === Ke || void 0 === Ke || Ke.stop()
      }
      Ye && xe.removeEventListener("close", Ve);
      return {
        conn: Ze,
        seat: Ne,
        leave: We,
        detach: () => {
          ze = !0, Se()
        },
        endJoinAd: () => !ze && ee.sendRaw(Ze, Qe)
      }
    }
    async function He(ee, Pe, Ne) {
      let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const qe = me(ee, await (0, se.h)(ee, Pe, Ne, Me), Me);
        qe.binaryType = "arraybuffer", await new Promise((ee => {
          const Pe = he(Me, (() => {
            qe.close(), ee()
          }), le.f);
          qe.addEventListener("open", (() => {
            qe.send(le.k)
          })), qe.addEventListener("close", (() => {
            Pe(), ee()
          }))
        }))
      } catch (qe) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", qe)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);