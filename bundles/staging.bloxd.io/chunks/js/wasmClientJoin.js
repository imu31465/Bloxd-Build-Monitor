export const id = 79;
export const ids = [79];
export const modules = {
  45371: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => ON,
      e: () => fN
    });
    const tN = new TextDecoder;

    function ON(NN) {
      const nN = new VN(NN),
        eN = nN.value();
      if (nN.at !== NN.length) throw new Error(`msgpack: ${NN.length-nN.at} bytes after the value`);
      return eN
    }
    class VN {
      constructor(NN) {
        this.bytes = NN, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(NN.buffer, NN.byteOffset, NN.byteLength)
      }
      value() {
        const NN = this.u8();
        if (NN <= 127) return NN;
        if (NN >= 224) return NN - 256;
        if (NN >= 128 && NN <= 143) return this.map(15 & NN);
        if (NN >= 144 && NN <= 159) return this.array(15 & NN);
        if (NN >= 160 && NN <= 191) return this.str(31 & NN);
        switch (NN) {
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
            throw new Error(`msgpack: unknown byte 0x${NN.toString(16)} at ${this.at-1}`)
        }
      }
      take(NN) {
        const nN = this.at;
        if (nN + NN > this.bytes.length) throw new Error(`msgpack: ${NN} bytes past the end at ${nN}`);
        return this.at = nN + NN, nN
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
      int64(NN) {
        const nN = this.take(8);
        return NN ? this.view.getBigInt64(nN, !1) : this.view.getBigUint64(nN, !1)
      }
      str(NN) {
        const nN = this.take(NN),
          eN = this.bytes;
        if (NN < 16) {
          let ON = "";
          for (let VN = nN; VN < nN + NN; VN++) {
            const uN = eN[VN];
            if (uN >= 128) return tN.decode(eN.subarray(nN, nN + NN));
            ON += String.fromCharCode(uN)
          }
          return ON
        }
        return tN.decode(eN.subarray(nN, nN + NN))
      }
      bin(NN) {
        const nN = this.take(NN);
        return this.bytes.subarray(nN, nN + NN)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(NN) {
        this.enter();
        const nN = [];
        for (let eN = 0; eN < NN; eN++) nN.push(this.value());
        return this.depth--, nN
      }
      map(NN) {
        this.enter();
        const nN = {};
        for (let eN = 0; eN < NN; eN++) {
          const NN = this.value(),
            eN = this.value();
          nN["__proto__" === NN ? "__proto_" : String(NN)] = eN
        }
        return this.depth--, nN
      }
      ext(NN) {
        const nN = this.view.getInt8(this.take(1)),
          eN = this.take(NN);
        if (0 !== nN) {
          if (-1 === nN) {
            if (1 === NN) return new Date(NaN);
            if (4 === NN) return new Date(1e3 * this.view.getUint32(eN, !1));
            if (8 === NN) {
              const NN = this.view.getUint32(eN, !1),
                nN = NN >>> 2,
                tN = 4294967296 * (3 & NN) + this.view.getUint32(eN + 4, !1);
              return new Date(1e3 * tN + nN / 1e6)
            }
            if (12 === NN) {
              const NN = this.view.getUint32(eN, !1),
                nN = 4294967296 * this.view.getInt32(eN + 4, !1) + this.view.getUint32(eN + 8, !1);
              return new Date(1e3 * nN + NN / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${nN} of ${NN} bytes`)
        }
      }
    }
    const uN = new TextEncoder,
      KN = -(2n ** 63n),
      HN = 2n ** 63n - 1n,
      FN = 2n ** 64n - 1n;

    function fN(NN) {
      const nN = new rN;
      return nN.value(NN, 0), nN.bytes()
    }
    class rN {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(NN, nN) {
        if (nN > 512) throw new Error("msgpack: nested too deep");
        switch (typeof NN) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(NN ? 195 : 194);
          case "number":
            return void this.number(NN);
          case "bigint":
            return void this.bigint(NN);
          case "string":
            return void this.string(NN);
          case "object":
            if (null === NN) this.u8(192);
            else if (NN instanceof Uint8Array) this.head(NN.length, 196, -1, 197, 198), this.room(NN.length), this.buf.set(NN, this.at), this.at += NN.length;
            else if (Array.isArray(NN)) {
              this.head(NN.length, 220, 144, 220, 221);
              for (const eN of NN) this.value(eN, nN + 1)
            } else {
              var eN, tN;
              if (Object.getPrototypeOf(NN) !== Object.prototype && null !== Object.getPrototypeOf(NN)) throw new Error(`msgpack: can't encode a ${null!==(eN=null===(tN=NN.constructor)||void 0===tN?void 0:tN.name)&&void 0!==eN?eN:"object"}`);
              {
                const eN = Object.keys(NN);
                this.head(eN.length, 222, 128, 222, 223);
                for (const tN of eN) this.string(tN), this.value(NN[tN], nN + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof NN)
        }
      }
      number(NN) {
        Number.isInteger(NN) && NN >= -2147483648 && NN <= 4294967295 ? NN >= 0 ? NN < 128 ? this.u8(NN) : NN < 256 ? (this.u8(204), this.u8(NN)) : NN < 65536 ? (this.u8(205), this.u16(NN)) : (this.u8(206), this.u32(NN)) : NN >= -32 ? this.u8(NN + 256) : NN >= -128 ? (this.u8(208), this.u8(NN + 256)) : NN >= -32768 ? (this.u8(209), this.u16(NN + 65536)) : (this.u8(210), this.u32(NN >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, NN, !1), this.at += 8)
      }
      bigint(NN) {
        const nN = NN >= KN && NN <= HN;
        if (!nN && (NN < 0n || NN > FN)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(nN ? 211 : 207), this.room(8), nN ? this.view.setBigInt64(this.at, NN, !1) : this.view.setBigUint64(this.at, NN, !1), this.at += 8
      }
      string(NN) {
        const nN = uN.encode(NN);
        this.head(nN.length, 217, 160, 218, 219), this.room(nN.length), this.buf.set(nN, this.at), this.at += nN.length
      }
      head(NN, nN, eN, tN, ON) {
        eN >= 0 && NN < (160 === eN ? 32 : 16) ? this.u8(eN | NN) : nN !== tN && NN < 256 ? (this.u8(nN), this.u8(NN)) : NN < 65536 ? (this.u8(tN), this.u16(NN)) : (this.u8(ON), this.u32(NN))
      }
      room(NN) {
        if (this.at + NN <= this.buf.length) return;
        let nN = 2 * this.buf.length;
        for (; nN < this.at + NN;) nN *= 2;
        const eN = new Uint8Array(nN);
        eN.set(this.buf.subarray(0, this.at)), this.buf = eN, this.view = new DataView(eN.buffer)
      }
      u8(NN) {
        this.room(1), this.buf[this.at++] = NN
      }
      u16(NN) {
        this.room(2), this.view.setUint16(this.at, NN, !1), this.at += 2
      }
      u32(NN) {
        this.room(4), this.view.setUint32(this.at, NN, !1), this.at += 4
      }
    }
  },
  58803: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      joinRoom: () => rN,
      leaveHeldSeat: () => hN,
      resumeRoom: () => LN
    });
    var tN = eN(730),
      ON = eN(1459),
      VN = eN(8963),
      uN = eN(45371),
      KN = eN(7215),
      HN = eN(40088),
      FN = eN(45484);
    const fN = Uint8Array.of(13, ...(0, uN.e)(tN.g));
    async function rN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await dN(NN, nN, eN)
      } catch (ON) {
        var tN;
        const VN = await (null === (tN = nN.optionsAfterRefusal) || void 0 === tN ? void 0 : tN.call(nN, ON));
        if (!VN) throw ON;
        return dN(NN, {
          ...nN,
          joinOptions: VN
        }, {
          ...eN,
          early: void 0
        })
      }
    }
    async function dN(NN, nN, eN) {
      var tN;
      const {
        signal: VN
      } = eN, uN = () => (0, FN.h)(nN.endpoint, nN.roomName, nN.joinOptions, eN), {
        early: KN
      } = eN, HN = KN ? null !== (tN = await KN.take(VN)) && void 0 !== tN ? tN : await KN.reserveInstead(uN, VN) : await uN();
      return (0, ON.u)(VN), TN(NN, nN.endpoint, HN, eN, !1)
    }
    async function LN(NN, nN, eN, tN) {
      let VN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const uN = await (0, FN.g)(nN, eN, tN, VN);
      return (0, ON.u)(VN.signal), TN(NN, nN, uN, VN, !0)
    }

    function BN(NN, nN, eN) {
      const tN = (0, FN.k)(NN, nN);
      return eN.createSocket ? eN.createSocket(tN) : new WebSocket(tN)
    }

    function jN(NN, nN, eN) {
      var tN;
      let ON = !1;
      return (null !== (tN = NN.setTimer) && void 0 !== tN ? tN : (NN, nN) => {
        setTimeout(NN, nN)
      })((() => {
        ON || nN()
      }), eN), () => {
        ON = !0
      }
    }
    async function TN(NN, nN, eN, tN, uN) {
      const {
        signal: FN
      } = tN, rN = BN(nN, eN, tN);
      let dN = !1,
        LN = null,
        TN = null;
      const hN = [];
      let RN = !1,
        XN = !1;
      const YN = NN => {
        var nN;
        XN = !0, null === (nN = TN) || void 0 === nN || nN.reject(new HN.b("the room socket closed before the resume", "closed", NN.code))
      };
      uN && rN.addEventListener("close", YN);
      const gN = (NN, nN) => {
          var eN;
          if (NN === (uN ? KN.B.Resumed : KN.B.Activated)) RN = !0, null === (eN = TN) || void 0 === eN || eN.resolve();
          else if (!uN || NN !== KN.B.ResumeRefused && NN !== KN.B.Activated)
            if (NN === KN.B.Error) {
              var tN;
              null === (tN = TN) || void 0 === tN || tN.reject(new HN.b(`the room refused the join (code ${nN})`, "roomError", nN))
            } else {
              var ON;
              null === (ON = TN) || void 0 === ON || ON.reject(new HN.b("the room socket closed before the join", "closed", nN, null, dN))
            }
          else {
            var VN;
            null === (VN = TN) || void 0 === VN || VN.reject(new HN.o("the core refused the resume: it held no game"))
          }
        },
        JN = NN.onConnection(((NN, nN, eN) => {
          null === LN ? hN.push([NN, nN, eN]) : NN === LN && gN(nN, eN)
        })),
        iN = NN.attachSocket(rN);
      if (null === iN) throw JN(), new HN.b("the core could not take the room socket", "attach");
      var wN;
      (LN = iN, uN) && (null === (wN = tN.onAttached) || void 0 === wN || wN.call(tN));
      const ZN = uN ? null : new VN.e((() => {
        var nN, eN;
        null === (nN = NN.flushNet) || void 0 === nN || nN.call(NN), null === (eN = TN) || void 0 === eN || eN.reject(new VN.f(dN ? "socket" : "socket_unopened"))
      }));
      rN.addEventListener("open", (() => {
        dN = !0, null === ZN || void 0 === ZN || ZN.socketOpened()
      }), {
        once: !0
      });
      let bN = !1;
      const GN = () => {
        if (bN) return;
        if (bN = !0, JN(), uN && (rN.removeEventListener("close", YN), !RN && !(null !== FN && void 0 !== FN && FN.aborted && (0, ON.f)(FN) instanceof HN.q))) return void(XN || NN.closeSocket(iN));
        RN && NN.leaveRoom(iN) || NN.sendRaw(iN, HN.i) ? jN(tN, (() => {
          NN.closeSocket(iN)
        }), HN.d) : NN.closeSocket(iN)
      };
      try {
        await new Promise(((nN, eN) => {
          const tN = () => {
            var nN;
            uN && (null === (nN = NN.flushNet) || void 0 === nN || nN.call(NN));
            eN((0, ON.f)(FN))
          };
          null === FN || void 0 === FN || FN.addEventListener("abort", tN, {
            once: !0
          }), TN = {
            resolve: () => {
              null === FN || void 0 === FN || FN.removeEventListener("abort", tN), nN()
            },
            reject: NN => {
              null === FN || void 0 === FN || FN.removeEventListener("abort", tN), eN(NN)
            }
          };
          for (const [NN, ON, VN] of hN.splice(0)) NN === LN && gN(ON, VN)
        })), null === ZN || void 0 === ZN || ZN.answered()
      } catch (sN) {
        throw GN(), sN
      } finally {
        null === ZN || void 0 === ZN || ZN.stop()
      }
      uN && rN.removeEventListener("close", YN);
      return {
        conn: iN,
        seat: eN,
        leave: GN,
        detach: () => {
          bN = !0, JN()
        },
        endJoinAd: () => !bN && NN.sendRaw(iN, fN)
      }
    }
    async function hN(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const ON = BN(NN, await (0, FN.g)(NN, nN, eN, tN), tN);
        ON.binaryType = "arraybuffer", await new Promise((NN => {
          const nN = jN(tN, (() => {
            ON.close(), NN()
          }), HN.d);
          ON.addEventListener("open", (() => {
            ON.send(HN.i)
          })), ON.addEventListener("close", (() => {
            nN(), NN()
          }))
        }))
      } catch (ON) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", ON)
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);