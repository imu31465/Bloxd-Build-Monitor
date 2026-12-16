export const id = 85;
export const ids = [85];
export const modules = {
  44212: (II, JI, iI) => {
    iI.d(JI, {
      c: () => rI,
      f: () => uI
    });
    const pI = new TextDecoder;

    function rI(II) {
      const JI = new mI(II),
        iI = JI.value();
      if (JI.at !== II.length) throw new Error(`msgpack: ${II.length-JI.at} bytes after the value`);
      return iI
    }
    class mI {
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
        const JI = this.at;
        if (JI + II > this.bytes.length) throw new Error(`msgpack: ${II} bytes past the end at ${JI}`);
        return this.at = JI + II, JI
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
        const JI = this.take(8);
        return II ? this.view.getBigInt64(JI, !1) : this.view.getBigUint64(JI, !1)
      }
      str(II) {
        const JI = this.take(II),
          iI = this.bytes;
        if (II < 16) {
          let rI = "";
          for (let mI = JI; mI < JI + II; mI++) {
            const EI = iI[mI];
            if (EI >= 128) return pI.decode(iI.subarray(JI, JI + II));
            rI += String.fromCharCode(EI)
          }
          return rI
        }
        return pI.decode(iI.subarray(JI, JI + II))
      }
      bin(II) {
        const JI = this.take(II);
        return this.bytes.subarray(JI, JI + II)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(II) {
        this.enter();
        const JI = [];
        for (let iI = 0; iI < II; iI++) JI.push(this.value());
        return this.depth--, JI
      }
      map(II) {
        this.enter();
        const JI = {};
        for (let iI = 0; iI < II; iI++) {
          const II = this.value(),
            iI = this.value();
          JI["__proto__" === II ? "__proto_" : String(II)] = iI
        }
        return this.depth--, JI
      }
      ext(II) {
        const JI = this.view.getInt8(this.take(1)),
          iI = this.take(II);
        if (0 !== JI) {
          if (-1 === JI) {
            if (1 === II) return new Date(NaN);
            if (4 === II) return new Date(1e3 * this.view.getUint32(iI, !1));
            if (8 === II) {
              const II = this.view.getUint32(iI, !1),
                JI = II >>> 2,
                pI = 4294967296 * (3 & II) + this.view.getUint32(iI + 4, !1);
              return new Date(1e3 * pI + JI / 1e6)
            }
            if (12 === II) {
              const II = this.view.getUint32(iI, !1),
                JI = 4294967296 * this.view.getInt32(iI + 4, !1) + this.view.getUint32(iI + 8, !1);
              return new Date(1e3 * JI + II / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${JI} of ${II} bytes`)
        }
      }
    }
    const EI = new TextEncoder,
      gI = -(2n ** 63n),
      wI = 2n ** 63n - 1n,
      MI = 2n ** 64n - 1n;

    function uI(II) {
      const JI = new xI;
      return JI.value(II, 0), JI.bytes()
    }
    class xI {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(II, JI) {
        if (JI > 512) throw new Error("msgpack: nested too deep");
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
              for (const iI of II) this.value(iI, JI + 1)
            } else {
              var iI, pI;
              if (Object.getPrototypeOf(II) !== Object.prototype && null !== Object.getPrototypeOf(II)) throw new Error(`msgpack: can't encode a ${null!==(iI=null===(pI=II.constructor)||void 0===pI?void 0:pI.name)&&void 0!==iI?iI:"object"}`);
              {
                const iI = Object.keys(II);
                this.head(iI.length, 222, 128, 222, 223);
                for (const pI of iI) this.string(pI), this.value(II[pI], JI + 1)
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
        const JI = II >= gI && II <= wI;
        if (!JI && (II < 0n || II > MI)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(JI ? 211 : 207), this.room(8), JI ? this.view.setBigInt64(this.at, II, !1) : this.view.setBigUint64(this.at, II, !1), this.at += 8
      }
      string(II) {
        const JI = EI.encode(II);
        this.head(JI.length, 217, 160, 218, 219), this.room(JI.length), this.buf.set(JI, this.at), this.at += JI.length
      }
      head(II, JI, iI, pI, rI) {
        iI >= 0 && II < (160 === iI ? 32 : 16) ? this.u8(iI | II) : JI !== pI && II < 256 ? (this.u8(JI), this.u8(II)) : II < 65536 ? (this.u8(pI), this.u16(II)) : (this.u8(rI), this.u32(II))
      }
      room(II) {
        if (this.at + II <= this.buf.length) return;
        let JI = 2 * this.buf.length;
        for (; JI < this.at + II;) JI *= 2;
        const iI = new Uint8Array(JI);
        iI.set(this.buf.subarray(0, this.at)), this.buf = iI, this.view = new DataView(iI.buffer)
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
  57138: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      joinRoom: () => xI,
      leaveHeldSeat: () => XI,
      resumeRoom: () => eI
    });
    var pI = iI(765),
      rI = iI(1592),
      mI = iI(9666),
      EI = iI(44212),
      gI = iI(7856),
      wI = iI(41952),
      MI = iI(44395);
    const uI = Uint8Array.of(13, ...(0, EI.f)(pI.e));
    async function xI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await kI(II, JI, iI)
      } catch (rI) {
        var pI;
        const mI = await (null === (pI = JI.optionsAfterRefusal) || void 0 === pI ? void 0 : pI.call(JI, rI));
        if (!mI) throw rI;
        return kI(II, {
          ...JI,
          joinOptions: mI
        }, {
          ...iI,
          early: void 0
        })
      }
    }
    async function kI(II, JI, iI) {
      var pI;
      const {
        signal: mI
      } = iI, EI = () => (0, MI.i)(JI.endpoint, JI.roomName, JI.joinOptions, iI), {
        early: gI
      } = iI, wI = gI ? null !== (pI = await gI.take(mI)) && void 0 !== pI ? pI : await gI.reserveInstead(EI, mI) : await EI();
      return (0, rI.u)(mI), LI(II, JI.endpoint, wI, iI, !1)
    }
    async function eI(II, JI, iI, pI) {
      let mI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const EI = await (0, MI.h)(JI, iI, pI, mI);
      return (0, rI.u)(mI.signal), LI(II, JI, EI, mI, !0)
    }

    function PI(II, JI, iI) {
      const pI = (0, MI.j)(II, JI);
      return iI.createSocket ? iI.createSocket(pI) : new WebSocket(pI)
    }

    function DI(II, JI, iI) {
      var pI;
      let rI = !1;
      return (null !== (pI = II.setTimer) && void 0 !== pI ? pI : (II, JI) => {
        setTimeout(II, JI)
      })((() => {
        rI || JI()
      }), iI), () => {
        rI = !0
      }
    }
    async function LI(II, JI, iI, pI, EI) {
      const {
        signal: MI
      } = pI, xI = PI(JI, iI, pI);
      let kI = !1,
        eI = null,
        LI = null;
      const XI = [];
      let HI = !1,
        qI = !1;
      const hI = II => {
        var JI;
        qI = !0, null === (JI = LI) || void 0 === JI || JI.reject(new wI.b("the room socket closed before the resume", "closed", II.code))
      };
      EI && xI.addEventListener("close", hI);
      const ZI = (II, JI) => {
          var iI;
          if (II === (EI ? gI.E.Resumed : gI.E.Activated)) HI = !0, null === (iI = LI) || void 0 === iI || iI.resolve();
          else if (!EI || II !== gI.E.ResumeRefused && II !== gI.E.Activated)
            if (II === gI.E.Error) {
              var pI;
              null === (pI = LI) || void 0 === pI || pI.reject(new wI.b(`the room refused the join (code ${JI})`, "roomError", JI))
            } else {
              var rI;
              null === (rI = LI) || void 0 === rI || rI.reject(new wI.b("the room socket closed before the join", "closed", JI, null, kI))
            }
          else {
            var mI;
            null === (mI = LI) || void 0 === mI || mI.reject(new wI.m("the core refused the resume: it held no game"))
          }
        },
        KI = II.onConnection(((II, JI, iI) => {
          null === eI ? XI.push([II, JI, iI]) : II === eI && ZI(JI, iI)
        })),
        yI = II.attachSocket(xI);
      if (null === yI) throw KI(), new wI.b("the core could not take the room socket", "attach");
      var cI;
      (eI = yI, EI) && (null === (cI = pI.onAttached) || void 0 === cI || cI.call(pI));
      const nI = EI ? null : new mI.b((() => {
        var JI, iI;
        null === (JI = II.flushNet) || void 0 === JI || JI.call(II), null === (iI = LI) || void 0 === iI || iI.reject(new mI.f(kI ? "socket" : "socket_unopened"))
      }));
      xI.addEventListener("open", (() => {
        kI = !0, null === nI || void 0 === nI || nI.socketOpened()
      }), {
        once: !0
      });
      let CI = !1;
      const FI = () => {
        if (CI) return;
        if (CI = !0, KI(), EI && (xI.removeEventListener("close", hI), !HI && !(null !== MI && void 0 !== MI && MI.aborted && (0, rI.g)(MI) instanceof wI.q))) return void(qI || II.closeSocket(yI));
        HI && II.leaveRoom(yI) || II.sendRaw(yI, wI.i) ? DI(pI, (() => {
          II.closeSocket(yI)
        }), wI.c) : II.closeSocket(yI)
      };
      try {
        await new Promise(((JI, iI) => {
          const pI = () => {
            var JI;
            EI && (null === (JI = II.flushNet) || void 0 === JI || JI.call(II));
            iI((0, rI.g)(MI))
          };
          null === MI || void 0 === MI || MI.addEventListener("abort", pI, {
            once: !0
          }), LI = {
            resolve: () => {
              null === MI || void 0 === MI || MI.removeEventListener("abort", pI), JI()
            },
            reject: II => {
              null === MI || void 0 === MI || MI.removeEventListener("abort", pI), iI(II)
            }
          };
          for (const [II, rI, mI] of XI.splice(0)) II === eI && ZI(rI, mI)
        })), null === nI || void 0 === nI || nI.answered()
      } catch (NI) {
        throw FI(), NI
      } finally {
        null === nI || void 0 === nI || nI.stop()
      }
      EI && xI.removeEventListener("close", hI);
      return {
        conn: yI,
        seat: iI,
        leave: FI,
        detach: () => {
          CI = !0, KI()
        },
        endJoinAd: () => !CI && II.sendRaw(yI, uI)
      }
    }
    async function XI(II, JI, iI) {
      let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const rI = PI(II, await (0, MI.h)(II, JI, iI, pI), pI);
        rI.binaryType = "arraybuffer", await new Promise((II => {
          const JI = DI(pI, (() => {
            rI.close(), II()
          }), wI.c);
          rI.addEventListener("open", (() => {
            rI.send(wI.i)
          })), rI.addEventListener("close", (() => {
            JI(), II()
          }))
        }))
      } catch (rI) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", rI)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);