export const id = 77;
export const ids = [77];
export const modules = {
  44241: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI,
      h: () => lI
    });
    const WI = new TextDecoder;

    function QI(II) {
      const RI = new TI(II),
        sI = RI.value();
      if (RI.at !== II.length) throw new Error(`msgpack: ${II.length-RI.at} bytes after the value`);
      return sI
    }
    class TI {
      constructor(II) {
        this.bytes = II, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(II.buffer, II.byteOffset, II.byteLength)
      }
      value() {
        const II = this.u8();
        if (II <= 127) return II;
        if (II >= 224) return II - 256;
        if (II >= 128 && II <= 143) return this.map(15 & II);
        if (II >= 144 && II <= 159) return this.array(15 & II);
        if (II >= 160 && II <= 191) return this.str(31 & II);
        switch (II) {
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
            throw new Error(`msgpack: unknown byte 0x${II.toString(16)} at ${this.at-1}`)
        }
      }
      take(II) {
        const RI = this.at;
        if (RI + II > this.bytes.length) throw new Error(`msgpack: ${II} bytes past the end at ${RI}`);
        return this.at = RI + II, RI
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
      int64(II) {
        const RI = this.take(8);
        return II ? this.view.getBigInt64(RI, !1) : this.view.getBigUint64(RI, !1)
      }
      str(II) {
        const RI = this.take(II),
          sI = this.bytes;
        if (II < 16) {
          let QI = "";
          for (let TI = RI; TI < RI + II; TI++) {
            const eI = sI[TI];
            if (eI >= 128) return WI.decode(sI.subarray(RI, RI + II));
            QI += String.fromCharCode(eI)
          }
          return QI
        }
        return WI.decode(sI.subarray(RI, RI + II))
      }
      bin(II) {
        const RI = this.take(II);
        return this.bytes.subarray(RI, RI + II)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(II) {
        this.enter();
        const RI = [];
        for (let sI = 0; sI < II; sI++) RI.push(this.value());
        return this.depth--, RI
      }
      map(II) {
        this.enter();
        const RI = {};
        for (let sI = 0; sI < II; sI++) {
          const II = this.value(),
            sI = this.value();
          RI["__proto__" === II ? "__proto_" : String(II)] = sI
        }
        return this.depth--, RI
      }
      ext(II) {
        const RI = this.view.getInt8(this.take(1)),
          sI = this.take(II);
        if (0 !== RI) {
          if (-1 === RI) {
            if (1 === II) return new Date(NaN);
            if (4 === II) return new Date(1e3 * this.view.getUint32(sI, !1));
            if (8 === II) {
              const II = this.view.getUint32(sI, !1),
                RI = II >>> 2,
                WI = 4294967296 * (3 & II) + this.view.getUint32(sI + 4, !1);
              return new Date(1e3 * WI + RI / 1e6)
            }
            if (12 === II) {
              const II = this.view.getUint32(sI, !1),
                RI = 4294967296 * this.view.getInt32(sI + 4, !1) + this.view.getUint32(sI + 8, !1);
              return new Date(1e3 * RI + II / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${RI} of ${II} bytes`)
        }
      }
    }
    const eI = new TextEncoder,
      gI = -(2n ** 63n),
      MI = 2n ** 63n - 1n,
      OI = 2n ** 64n - 1n;

    function lI(II) {
      const RI = new AI;
      return RI.value(II, 0), RI.bytes()
    }
    class AI {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(II, RI) {
        if (RI > 512) throw new Error("msgpack: nested too deep");
        switch (typeof II) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(II ? 195 : 194);
          case "number":
            return void this.number(II);
          case "bigint":
            return void this.bigint(II);
          case "string":
            return void this.string(II);
          case "object":
            if (null === II) this.u8(192);
            else if (II instanceof Uint8Array) this.head(II.length, 196, -1, 197, 198), this.room(II.length), this.buf.set(II, this.at), this.at += II.length;
            else if (Array.isArray(II)) {
              this.head(II.length, 220, 144, 220, 221);
              for (const sI of II) this.value(sI, RI + 1)
            } else {
              var sI, WI;
              if (Object.getPrototypeOf(II) !== Object.prototype && null !== Object.getPrototypeOf(II)) throw new Error(`msgpack: can't encode a ${null!==(sI=null===(WI=II.constructor)||void 0===WI?void 0:WI.name)&&void 0!==sI?sI:"object"}`);
              {
                const sI = Object.keys(II);
                this.head(sI.length, 222, 128, 222, 223);
                for (const WI of sI) this.string(WI), this.value(II[WI], RI + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof II)
        }
      }
      number(II) {
        Number.isInteger(II) && II >= -2147483648 && II <= 4294967295 ? II >= 0 ? II < 128 ? this.u8(II) : II < 256 ? (this.u8(204), this.u8(II)) : II < 65536 ? (this.u8(205), this.u16(II)) : (this.u8(206), this.u32(II)) : II >= -32 ? this.u8(II + 256) : II >= -128 ? (this.u8(208), this.u8(II + 256)) : II >= -32768 ? (this.u8(209), this.u16(II + 65536)) : (this.u8(210), this.u32(II >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, II, !1), this.at += 8)
      }
      bigint(II) {
        const RI = II >= gI && II <= MI;
        if (!RI && (II < 0n || II > OI)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(RI ? 211 : 207), this.room(8), RI ? this.view.setBigInt64(this.at, II, !1) : this.view.setBigUint64(this.at, II, !1), this.at += 8
      }
      string(II) {
        const RI = eI.encode(II);
        this.head(RI.length, 217, 160, 218, 219), this.room(RI.length), this.buf.set(RI, this.at), this.at += RI.length
      }
      head(II, RI, sI, WI, QI) {
        sI >= 0 && II < (160 === sI ? 32 : 16) ? this.u8(sI | II) : RI !== WI && II < 256 ? (this.u8(RI), this.u8(II)) : II < 65536 ? (this.u8(WI), this.u16(II)) : (this.u8(QI), this.u32(II))
      }
      room(II) {
        if (this.at + II <= this.buf.length) return;
        let RI = 2 * this.buf.length;
        for (; RI < this.at + II;) RI *= 2;
        const sI = new Uint8Array(RI);
        sI.set(this.buf.subarray(0, this.at)), this.buf = sI, this.view = new DataView(sI.buffer)
      }
      u8(II) {
        this.room(1), this.buf[this.at++] = II
      }
      u16(II) {
        this.room(2), this.view.setUint16(this.at, II, !1), this.at += 2
      }
      u32(II) {
        this.room(4), this.view.setUint32(this.at, II, !1), this.at += 4
      }
    }
  },
  57459: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      joinRoom: () => AI,
      leaveHeldSeat: () => wI,
      resumeRoom: () => zI
    });
    var WI = sI(197),
      QI = sI(1485),
      TI = sI(8238),
      eI = sI(44241),
      gI = sI(6446),
      MI = sI(39249),
      OI = sI(44357);
    const lI = Uint8Array.of(13, ...(0, eI.h)(WI.f));
    async function AI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await cI(II, RI, sI)
      } catch (QI) {
        var WI;
        const TI = await (null === (WI = RI.optionsAfterRefusal) || void 0 === WI ? void 0 : WI.call(RI, QI));
        if (!TI) throw QI;
        return cI(II, {
          ...RI,
          joinOptions: TI
        }, {
          ...sI,
          early: void 0
        })
      }
    }
    async function cI(II, RI, sI) {
      var WI;
      const {
        signal: TI
      } = sI, eI = () => (0, OI.i)(RI.endpoint, RI.roomName, RI.joinOptions, sI), {
        early: gI
      } = sI, MI = gI ? null !== (WI = await gI.take(TI)) && void 0 !== WI ? WI : await gI.reserveInstead(eI, TI) : await eI();
      return (0, QI.z)(TI), XI(II, RI.endpoint, MI, sI, !1)
    }
    async function zI(II, RI, sI, WI) {
      let TI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const eI = await (0, OI.e)(RI, sI, WI, TI);
      return (0, QI.z)(TI.signal), XI(II, RI, eI, TI, !0)
    }

    function JI(II, RI, sI) {
      const WI = (0, OI.l)(II, RI);
      return sI.createSocket ? sI.createSocket(WI) : new WebSocket(WI)
    }

    function qI(II, RI, sI) {
      var WI;
      let QI = !1;
      return (null !== (WI = II.setTimer) && void 0 !== WI ? WI : (II, RI) => {
        setTimeout(II, RI)
      })((() => {
        QI || RI()
      }), sI), () => {
        QI = !0
      }
    }
    async function XI(II, RI, sI, WI, eI) {
      const {
        signal: OI
      } = WI, AI = JI(RI, sI, WI);
      let cI = !1,
        zI = null,
        XI = null;
      const wI = [];
      let EI = !1,
        kI = !1;
      const bI = II => {
        var RI;
        kI = !0, null === (RI = XI) || void 0 === RI || RI.reject(new MI.e("the room socket closed before the resume", "closed", II.code))
      };
      eI && AI.addEventListener("close", bI);
      const xI = (II, RI) => {
          var sI;
          if (II === (eI ? gI.E.Resumed : gI.E.Activated)) EI = !0, null === (sI = XI) || void 0 === sI || sI.resolve();
          else if (!eI || II !== gI.E.ResumeRefused && II !== gI.E.Activated)
            if (II === gI.E.Error) {
              var WI;
              null === (WI = XI) || void 0 === WI || WI.reject(new MI.e(`the room refused the join (code ${RI})`, "roomError", RI))
            } else {
              var QI;
              null === (QI = XI) || void 0 === QI || QI.reject(new MI.e("the room socket closed before the join", "closed", RI, null, cI))
            }
          else {
            var TI;
            null === (TI = XI) || void 0 === TI || TI.reject(new MI.n("the core refused the resume: it held no game"))
          }
        },
        SI = II.onConnection(((II, RI, sI) => {
          null === zI ? wI.push([II, RI, sI]) : II === zI && xI(RI, sI)
        })),
        HI = II.attachSocket(AI);
      if (null === HI) throw SI(), new MI.e("the core could not take the room socket", "attach");
      var pI;
      (zI = HI, eI) && (null === (pI = WI.onAttached) || void 0 === pI || pI.call(WI));
      const vI = eI ? null : new TI.e((() => {
        var RI, sI;
        null === (RI = II.flushNet) || void 0 === RI || RI.call(II), null === (sI = XI) || void 0 === sI || sI.reject(new TI.h(cI ? "socket" : "socket_unopened"))
      }));
      AI.addEventListener("open", (() => {
        cI = !0, null === vI || void 0 === vI || vI.socketOpened()
      }), {
        once: !0
      });
      let KI = !1;
      const rI = () => {
        if (KI) return;
        if (KI = !0, SI(), eI && (AI.removeEventListener("close", bI), !EI && !(null !== OI && void 0 !== OI && OI.aborted && (0, QI.i)(OI) instanceof MI.o))) return void(kI || II.closeSocket(HI));
        EI && II.leaveRoom(HI) || II.sendRaw(HI, MI.k) ? qI(WI, (() => {
          II.closeSocket(HI)
        }), MI.f) : II.closeSocket(HI)
      };
      try {
        await new Promise(((RI, sI) => {
          const WI = () => {
            var RI;
            eI && (null === (RI = II.flushNet) || void 0 === RI || RI.call(II));
            sI((0, QI.i)(OI))
          };
          null === OI || void 0 === OI || OI.addEventListener("abort", WI, {
            once: !0
          }), XI = {
            resolve: () => {
              null === OI || void 0 === OI || OI.removeEventListener("abort", WI), RI()
            },
            reject: II => {
              null === OI || void 0 === OI || OI.removeEventListener("abort", WI), sI(II)
            }
          };
          for (const [II, QI, TI] of wI.splice(0)) II === zI && xI(QI, TI)
        })), null === vI || void 0 === vI || vI.answered()
      } catch (dI) {
        throw rI(), dI
      } finally {
        null === vI || void 0 === vI || vI.stop()
      }
      eI && AI.removeEventListener("close", bI);
      return {
        conn: HI,
        seat: sI,
        leave: rI,
        detach: () => {
          KI = !0, SI()
        },
        endJoinAd: () => !KI && II.sendRaw(HI, lI)
      }
    }
    async function wI(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const QI = JI(II, await (0, OI.e)(II, RI, sI, WI), WI);
        QI.binaryType = "arraybuffer", await new Promise((II => {
          const RI = qI(WI, (() => {
            QI.close(), II()
          }), MI.f);
          QI.addEventListener("open", (() => {
            QI.send(MI.k)
          })), QI.addEventListener("close", (() => {
            RI(), II()
          }))
        }))
      } catch (QI) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", QI)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);