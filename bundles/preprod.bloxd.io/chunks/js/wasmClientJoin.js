export const id = 85;
export const ids = [85];
export const modules = {
  43816: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO,
      h: () => QO
    });
    const TO = new TextDecoder;

    function SO(OO) {
      const DO = new HO(OO),
        MO = DO.value();
      if (DO.at !== OO.length) throw new Error(`msgpack: ${OO.length-DO.at} bytes after the value`);
      return MO
    }
    class HO {
      constructor(OO) {
        this.bytes = OO, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(OO.buffer, OO.byteOffset, OO.byteLength)
      }
      value() {
        const OO = this.u8();
        if (OO <= 127) return OO;
        if (OO >= 224) return OO - 256;
        if (OO >= 128 && OO <= 143) return this.map(15 & OO);
        if (OO >= 144 && OO <= 159) return this.array(15 & OO);
        if (OO >= 160 && OO <= 191) return this.str(31 & OO);
        switch (OO) {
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
            throw new Error(`msgpack: unknown byte 0x${OO.toString(16)} at ${this.at-1}`)
        }
      }
      take(OO) {
        const DO = this.at;
        if (DO + OO > this.bytes.length) throw new Error(`msgpack: ${OO} bytes past the end at ${DO}`);
        return this.at = DO + OO, DO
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
      int64(OO) {
        const DO = this.take(8);
        return OO ? this.view.getBigInt64(DO, !1) : this.view.getBigUint64(DO, !1)
      }
      str(OO) {
        const DO = this.take(OO),
          MO = this.bytes;
        if (OO < 16) {
          let SO = "";
          for (let HO = DO; HO < DO + OO; HO++) {
            const IO = MO[HO];
            if (IO >= 128) return TO.decode(MO.subarray(DO, DO + OO));
            SO += String.fromCharCode(IO)
          }
          return SO
        }
        return TO.decode(MO.subarray(DO, DO + OO))
      }
      bin(OO) {
        const DO = this.take(OO);
        return this.bytes.subarray(DO, DO + OO)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(OO) {
        this.enter();
        const DO = [];
        for (let MO = 0; MO < OO; MO++) DO.push(this.value());
        return this.depth--, DO
      }
      map(OO) {
        this.enter();
        const DO = {};
        for (let MO = 0; MO < OO; MO++) {
          const OO = this.value(),
            MO = this.value();
          DO["__proto__" === OO ? "__proto_" : String(OO)] = MO
        }
        return this.depth--, DO
      }
      ext(OO) {
        const DO = this.view.getInt8(this.take(1)),
          MO = this.take(OO);
        if (0 !== DO) {
          if (-1 === DO) {
            if (1 === OO) return new Date(NaN);
            if (4 === OO) return new Date(1e3 * this.view.getUint32(MO, !1));
            if (8 === OO) {
              const OO = this.view.getUint32(MO, !1),
                DO = OO >>> 2,
                TO = 4294967296 * (3 & OO) + this.view.getUint32(MO + 4, !1);
              return new Date(1e3 * TO + DO / 1e6)
            }
            if (12 === OO) {
              const OO = this.view.getUint32(MO, !1),
                DO = 4294967296 * this.view.getInt32(MO + 4, !1) + this.view.getUint32(MO + 8, !1);
              return new Date(1e3 * DO + OO / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${DO} of ${OO} bytes`)
        }
      }
    }
    const IO = new TextEncoder,
      uO = -(2n ** 63n),
      kO = 2n ** 63n - 1n,
      aO = 2n ** 64n - 1n;

    function QO(OO) {
      const DO = new LO;
      return DO.value(OO, 0), DO.bytes()
    }
    class LO {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(OO, DO) {
        if (DO > 512) throw new Error("msgpack: nested too deep");
        switch (typeof OO) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(OO ? 195 : 194);
          case "number":
            return void this.number(OO);
          case "bigint":
            return void this.bigint(OO);
          case "string":
            return void this.string(OO);
          case "object":
            if (null === OO) this.u8(192);
            else if (OO instanceof Uint8Array) this.head(OO.length, 196, -1, 197, 198), this.room(OO.length), this.buf.set(OO, this.at), this.at += OO.length;
            else if (Array.isArray(OO)) {
              this.head(OO.length, 220, 144, 220, 221);
              for (const MO of OO) this.value(MO, DO + 1)
            } else {
              var MO, TO;
              if (Object.getPrototypeOf(OO) !== Object.prototype && null !== Object.getPrototypeOf(OO)) throw new Error(`msgpack: can't encode a ${null!==(MO=null===(TO=OO.constructor)||void 0===TO?void 0:TO.name)&&void 0!==MO?MO:"object"}`);
              {
                const MO = Object.keys(OO);
                this.head(MO.length, 222, 128, 222, 223);
                for (const TO of MO) this.string(TO), this.value(OO[TO], DO + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof OO)
        }
      }
      number(OO) {
        Number.isInteger(OO) && OO >= -2147483648 && OO <= 4294967295 ? OO >= 0 ? OO < 128 ? this.u8(OO) : OO < 256 ? (this.u8(204), this.u8(OO)) : OO < 65536 ? (this.u8(205), this.u16(OO)) : (this.u8(206), this.u32(OO)) : OO >= -32 ? this.u8(OO + 256) : OO >= -128 ? (this.u8(208), this.u8(OO + 256)) : OO >= -32768 ? (this.u8(209), this.u16(OO + 65536)) : (this.u8(210), this.u32(OO >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, OO, !1), this.at += 8)
      }
      bigint(OO) {
        const DO = OO >= uO && OO <= kO;
        if (!DO && (OO < 0n || OO > aO)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(DO ? 211 : 207), this.room(8), DO ? this.view.setBigInt64(this.at, OO, !1) : this.view.setBigUint64(this.at, OO, !1), this.at += 8
      }
      string(OO) {
        const DO = IO.encode(OO);
        this.head(DO.length, 217, 160, 218, 219), this.room(DO.length), this.buf.set(DO, this.at), this.at += DO.length
      }
      head(OO, DO, MO, TO, SO) {
        MO >= 0 && OO < (160 === MO ? 32 : 16) ? this.u8(MO | OO) : DO !== TO && OO < 256 ? (this.u8(DO), this.u8(OO)) : OO < 65536 ? (this.u8(TO), this.u16(OO)) : (this.u8(SO), this.u32(OO))
      }
      room(OO) {
        if (this.at + OO <= this.buf.length) return;
        let DO = 2 * this.buf.length;
        for (; DO < this.at + OO;) DO *= 2;
        const MO = new Uint8Array(DO);
        MO.set(this.buf.subarray(0, this.at)), this.buf = MO, this.view = new DataView(MO.buffer)
      }
      u8(OO) {
        this.room(1), this.buf[this.at++] = OO
      }
      u16(OO) {
        this.room(2), this.view.setUint16(this.at, OO, !1), this.at += 2
      }
      u32(OO) {
        this.room(4), this.view.setUint32(this.at, OO, !1), this.at += 4
      }
    }
  },
  56485: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      joinRoom: () => LO,
      leaveHeldSeat: () => XO,
      resumeRoom: () => zO
    });
    var TO = MO(662),
      SO = MO(1520),
      HO = MO(9472),
      IO = MO(43816),
      uO = MO(7734),
      kO = MO(41539),
      aO = MO(43996);
    const QO = Uint8Array.of(13, ...(0, IO.h)(TO.f));
    async function LO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await gO(OO, DO, MO)
      } catch (SO) {
        var TO;
        const HO = await (null === (TO = DO.optionsAfterRefusal) || void 0 === TO ? void 0 : TO.call(DO, SO));
        if (!HO) throw SO;
        return gO(OO, {
          ...DO,
          joinOptions: HO
        }, {
          ...MO,
          early: void 0
        })
      }
    }
    async function gO(OO, DO, MO) {
      var TO;
      const {
        signal: HO
      } = MO, IO = () => (0, aO.j)(DO.endpoint, DO.roomName, DO.joinOptions, MO), {
        early: uO
      } = MO, kO = uO ? null !== (TO = await uO.take(HO)) && void 0 !== TO ? TO : await uO.reserveInstead(IO, HO) : await IO();
      return (0, SO.x)(HO), xO(OO, DO.endpoint, kO, MO, !1)
    }
    async function zO(OO, DO, MO, TO) {
      let HO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const IO = await (0, aO.g)(DO, MO, TO, HO);
      return (0, SO.x)(HO.signal), xO(OO, DO, IO, HO, !0)
    }

    function EO(OO, DO, MO) {
      const TO = (0, aO.l)(OO, DO);
      return MO.createSocket ? MO.createSocket(TO) : new WebSocket(TO)
    }

    function PO(OO, DO, MO) {
      var TO;
      let SO = !1;
      return (null !== (TO = OO.setTimer) && void 0 !== TO ? TO : (OO, DO) => {
        setTimeout(OO, DO)
      })((() => {
        SO || DO()
      }), MO), () => {
        SO = !0
      }
    }
    async function xO(OO, DO, MO, TO, IO) {
      const {
        signal: aO
      } = TO, LO = EO(DO, MO, TO);
      let gO = !1,
        zO = null,
        xO = null;
      const XO = [];
      let pO = !1,
        wO = !1;
      const CO = OO => {
        var DO;
        wO = !0, null === (DO = xO) || void 0 === DO || DO.reject(new kO.c("the room socket closed before the resume", "closed", OO.code))
      };
      IO && LO.addEventListener("close", CO);
      const ZO = (OO, DO) => {
          var MO;
          if (OO === (IO ? uO.D.Resumed : uO.D.Activated)) pO = !0, null === (MO = xO) || void 0 === MO || MO.resolve();
          else if (!IO || OO !== uO.D.ResumeRefused && OO !== uO.D.Activated)
            if (OO === uO.D.Error) {
              var TO;
              null === (TO = xO) || void 0 === TO || TO.reject(new kO.c(`the room refused the join (code ${DO})`, "roomError", DO))
            } else {
              var SO;
              null === (SO = xO) || void 0 === SO || SO.reject(new kO.c("the room socket closed before the join", "closed", DO, null, gO))
            }
          else {
            var HO;
            null === (HO = xO) || void 0 === HO || HO.reject(new kO.j("the core refused the resume: it held no game"))
          }
        },
        KO = OO.onConnection(((OO, DO, MO) => {
          null === zO ? XO.push([OO, DO, MO]) : OO === zO && ZO(DO, MO)
        })),
        UO = OO.attachSocket(LO);
      if (null === UO) throw KO(), new kO.c("the core could not take the room socket", "attach");
      var sO;
      (zO = UO, IO) && (null === (sO = TO.onAttached) || void 0 === sO || sO.call(TO));
      const AO = IO ? null : new HO.e((() => {
        var DO, MO;
        null === (DO = OO.flushNet) || void 0 === DO || DO.call(OO), null === (MO = xO) || void 0 === MO || MO.reject(new HO.g(gO ? "socket" : "socket_unopened"))
      }));
      LO.addEventListener("open", (() => {
        gO = !0, null === AO || void 0 === AO || AO.socketOpened()
      }), {
        once: !0
      });
      let RO = !1;
      const jO = () => {
        if (RO) return;
        if (RO = !0, KO(), IO && (LO.removeEventListener("close", CO), !pO && !(null !== aO && void 0 !== aO && aO.aborted && (0, SO.g)(aO) instanceof kO.l))) return void(wO || OO.closeSocket(UO));
        pO && OO.leaveRoom(UO) || OO.sendRaw(UO, kO.g) ? PO(TO, (() => {
          OO.closeSocket(UO)
        }), kO.d) : OO.closeSocket(UO)
      };
      try {
        await new Promise(((DO, MO) => {
          const TO = () => {
            var DO;
            IO && (null === (DO = OO.flushNet) || void 0 === DO || DO.call(OO));
            MO((0, SO.g)(aO))
          };
          null === aO || void 0 === aO || aO.addEventListener("abort", TO, {
            once: !0
          }), xO = {
            resolve: () => {
              null === aO || void 0 === aO || aO.removeEventListener("abort", TO), DO()
            },
            reject: OO => {
              null === aO || void 0 === aO || aO.removeEventListener("abort", TO), MO(OO)
            }
          };
          for (const [OO, SO, HO] of XO.splice(0)) OO === zO && ZO(SO, HO)
        })), null === AO || void 0 === AO || AO.answered()
      } catch (eO) {
        throw jO(), eO
      } finally {
        null === AO || void 0 === AO || AO.stop()
      }
      IO && LO.removeEventListener("close", CO);
      return {
        conn: UO,
        seat: MO,
        leave: jO,
        detach: () => {
          RO = !0, KO()
        },
        endJoinAd: () => !RO && OO.sendRaw(UO, QO)
      }
    }
    async function XO(OO, DO, MO) {
      let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const SO = EO(OO, await (0, aO.g)(OO, DO, MO, TO), TO);
        SO.binaryType = "arraybuffer", await new Promise((OO => {
          const DO = PO(TO, (() => {
            SO.close(), OO()
          }), kO.d);
          SO.addEventListener("open", (() => {
            SO.send(kO.g)
          })), SO.addEventListener("close", (() => {
            DO(), OO()
          }))
        }))
      } catch (SO) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", SO)
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);