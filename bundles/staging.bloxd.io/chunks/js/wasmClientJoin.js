export const id = 85;
export const ids = [85];
export const modules = {
  44159: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => FU,
      g: () => qU
    });
    const nU = new TextDecoder;

    function FU(UU) {
      const jU = new OU(UU),
        eU = jU.value();
      if (jU.at !== UU.length) throw new Error(`msgpack: ${UU.length-jU.at} bytes after the value`);
      return eU
    }
    class OU {
      constructor(UU) {
        this.bytes = UU, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(UU.buffer, UU.byteOffset, UU.byteLength)
      }
      value() {
        const UU = this.u8();
        if (UU <= 127) return UU;
        if (UU >= 224) return UU - 256;
        if (UU >= 128 && UU <= 143) return this.map(15 & UU);
        if (UU >= 144 && UU <= 159) return this.array(15 & UU);
        if (UU >= 160 && UU <= 191) return this.str(31 & UU);
        switch (UU) {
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
            throw new Error(`msgpack: unknown byte 0x${UU.toString(16)} at ${this.at-1}`)
        }
      }
      take(UU) {
        const jU = this.at;
        if (jU + UU > this.bytes.length) throw new Error(`msgpack: ${UU} bytes past the end at ${jU}`);
        return this.at = jU + UU, jU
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
      int64(UU) {
        const jU = this.take(8);
        return UU ? this.view.getBigInt64(jU, !1) : this.view.getBigUint64(jU, !1)
      }
      str(UU) {
        const jU = this.take(UU),
          eU = this.bytes;
        if (UU < 16) {
          let FU = "";
          for (let OU = jU; OU < jU + UU; OU++) {
            const pU = eU[OU];
            if (pU >= 128) return nU.decode(eU.subarray(jU, jU + UU));
            FU += String.fromCharCode(pU)
          }
          return FU
        }
        return nU.decode(eU.subarray(jU, jU + UU))
      }
      bin(UU) {
        const jU = this.take(UU);
        return this.bytes.subarray(jU, jU + UU)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(UU) {
        this.enter();
        const jU = [];
        for (let eU = 0; eU < UU; eU++) jU.push(this.value());
        return this.depth--, jU
      }
      map(UU) {
        this.enter();
        const jU = {};
        for (let eU = 0; eU < UU; eU++) {
          const UU = this.value(),
            eU = this.value();
          jU["__proto__" === UU ? "__proto_" : String(UU)] = eU
        }
        return this.depth--, jU
      }
      ext(UU) {
        const jU = this.view.getInt8(this.take(1)),
          eU = this.take(UU);
        if (0 !== jU) {
          if (-1 === jU) {
            if (1 === UU) return new Date(NaN);
            if (4 === UU) return new Date(1e3 * this.view.getUint32(eU, !1));
            if (8 === UU) {
              const UU = this.view.getUint32(eU, !1),
                jU = UU >>> 2,
                nU = 4294967296 * (3 & UU) + this.view.getUint32(eU + 4, !1);
              return new Date(1e3 * nU + jU / 1e6)
            }
            if (12 === UU) {
              const UU = this.view.getUint32(eU, !1),
                jU = 4294967296 * this.view.getInt32(eU + 4, !1) + this.view.getUint32(eU + 8, !1);
              return new Date(1e3 * jU + UU / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${jU} of ${UU} bytes`)
        }
      }
    }
    const pU = new TextEncoder,
      KU = -(2n ** 63n),
      TU = 2n ** 63n - 1n,
      wU = 2n ** 64n - 1n;

    function qU(UU) {
      const jU = new uU;
      return jU.value(UU, 0), jU.bytes()
    }
    class uU {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(UU, jU) {
        if (jU > 512) throw new Error("msgpack: nested too deep");
        switch (typeof UU) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(UU ? 195 : 194);
          case "number":
            return void this.number(UU);
          case "bigint":
            return void this.bigint(UU);
          case "string":
            return void this.string(UU);
          case "object":
            if (null === UU) this.u8(192);
            else if (UU instanceof Uint8Array) this.head(UU.length, 196, -1, 197, 198), this.room(UU.length), this.buf.set(UU, this.at), this.at += UU.length;
            else if (Array.isArray(UU)) {
              this.head(UU.length, 220, 144, 220, 221);
              for (const eU of UU) this.value(eU, jU + 1)
            } else {
              var eU, nU;
              if (Object.getPrototypeOf(UU) !== Object.prototype && null !== Object.getPrototypeOf(UU)) throw new Error(`msgpack: can't encode a ${null!==(eU=null===(nU=UU.constructor)||void 0===nU?void 0:nU.name)&&void 0!==eU?eU:"object"}`);
              {
                const eU = Object.keys(UU);
                this.head(eU.length, 222, 128, 222, 223);
                for (const nU of eU) this.string(nU), this.value(UU[nU], jU + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof UU)
        }
      }
      number(UU) {
        Number.isInteger(UU) && UU >= -2147483648 && UU <= 4294967295 ? UU >= 0 ? UU < 128 ? this.u8(UU) : UU < 256 ? (this.u8(204), this.u8(UU)) : UU < 65536 ? (this.u8(205), this.u16(UU)) : (this.u8(206), this.u32(UU)) : UU >= -32 ? this.u8(UU + 256) : UU >= -128 ? (this.u8(208), this.u8(UU + 256)) : UU >= -32768 ? (this.u8(209), this.u16(UU + 65536)) : (this.u8(210), this.u32(UU >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, UU, !1), this.at += 8)
      }
      bigint(UU) {
        const jU = UU >= KU && UU <= TU;
        if (!jU && (UU < 0n || UU > wU)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(jU ? 211 : 207), this.room(8), jU ? this.view.setBigInt64(this.at, UU, !1) : this.view.setBigUint64(this.at, UU, !1), this.at += 8
      }
      string(UU) {
        const jU = pU.encode(UU);
        this.head(jU.length, 217, 160, 218, 219), this.room(jU.length), this.buf.set(jU, this.at), this.at += jU.length
      }
      head(UU, jU, eU, nU, FU) {
        eU >= 0 && UU < (160 === eU ? 32 : 16) ? this.u8(eU | UU) : jU !== nU && UU < 256 ? (this.u8(jU), this.u8(UU)) : UU < 65536 ? (this.u8(nU), this.u16(UU)) : (this.u8(FU), this.u32(UU))
      }
      room(UU) {
        if (this.at + UU <= this.buf.length) return;
        let jU = 2 * this.buf.length;
        for (; jU < this.at + UU;) jU *= 2;
        const eU = new Uint8Array(jU);
        eU.set(this.buf.subarray(0, this.at)), this.buf = eU, this.view = new DataView(eU.buffer)
      }
      u8(UU) {
        this.room(1), this.buf[this.at++] = UU
      }
      u16(UU) {
        this.room(2), this.view.setUint16(this.at, UU, !1), this.at += 2
      }
      u32(UU) {
        this.room(4), this.view.setUint32(this.at, UU, !1), this.at += 4
      }
    }
  },
  56704: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      joinRoom: () => uU,
      leaveHeldSeat: () => zU,
      resumeRoom: () => lU
    });
    var nU = eU(769),
      FU = eU(1560),
      OU = eU(9828),
      pU = eU(44159),
      KU = eU(7964),
      TU = eU(41952),
      wU = eU(44339);
    const qU = Uint8Array.of(13, ...(0, pU.g)(nU.f));
    async function uU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await AU(UU, jU, eU)
      } catch (FU) {
        var nU;
        const OU = await (null === (nU = jU.optionsAfterRefusal) || void 0 === nU ? void 0 : nU.call(jU, FU));
        if (!OU) throw FU;
        return AU(UU, {
          ...jU,
          joinOptions: OU
        }, {
          ...eU,
          early: void 0
        })
      }
    }
    async function AU(UU, jU, eU) {
      var nU;
      const {
        signal: OU
      } = eU, pU = () => (0, wU.g)(jU.endpoint, jU.roomName, jU.joinOptions, eU), {
        early: KU
      } = eU, TU = KU ? null !== (nU = await KU.take(OU)) && void 0 !== nU ? nU : await KU.reserveInstead(pU, OU) : await pU();
      return (0, FU.w)(OU), aU(UU, jU.endpoint, TU, eU, !1)
    }
    async function lU(UU, jU, eU, nU) {
      let OU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const pU = await (0, wU.d)(jU, eU, nU, OU);
      return (0, FU.w)(OU.signal), aU(UU, jU, pU, OU, !0)
    }

    function JU(UU, jU, eU) {
      const nU = (0, wU.i)(UU, jU);
      return eU.createSocket ? eU.createSocket(nU) : new WebSocket(nU)
    }

    function WU(UU, jU, eU) {
      var nU;
      let FU = !1;
      return (null !== (nU = UU.setTimer) && void 0 !== nU ? nU : (UU, jU) => {
        setTimeout(UU, jU)
      })((() => {
        FU || jU()
      }), eU), () => {
        FU = !0
      }
    }
    async function aU(UU, jU, eU, nU, pU) {
      const {
        signal: wU
      } = nU, uU = JU(jU, eU, nU);
      let AU = !1,
        lU = null,
        aU = null;
      const zU = [];
      let fU = !1,
        tU = !1;
      const HU = UU => {
        var jU;
        tU = !0, null === (jU = aU) || void 0 === jU || jU.reject(new TU.d("the room socket closed before the resume", "closed", UU.code))
      };
      pU && uU.addEventListener("close", HU);
      const DU = (UU, jU) => {
          var eU;
          if (UU === (pU ? KU.H.Resumed : KU.H.Activated)) fU = !0, null === (eU = aU) || void 0 === eU || eU.resolve();
          else if (!pU || UU !== KU.H.ResumeRefused && UU !== KU.H.Activated)
            if (UU === KU.H.Error) {
              var nU;
              null === (nU = aU) || void 0 === nU || nU.reject(new TU.d(`the room refused the join (code ${jU})`, "roomError", jU))
            } else {
              var FU;
              null === (FU = aU) || void 0 === FU || FU.reject(new TU.d("the room socket closed before the join", "closed", jU, null, AU))
            }
          else {
            var OU;
            null === (OU = aU) || void 0 === OU || OU.reject(new TU.v("the core refused the resume: it held no game"))
          }
        },
        RU = UU.onConnection(((UU, jU, eU) => {
          null === lU ? zU.push([UU, jU, eU]) : UU === lU && DU(jU, eU)
        })),
        LU = UU.attachSocket(uU);
      if (null === LU) throw RU(), new TU.d("the core could not take the room socket", "attach");
      var SU;
      (lU = LU, pU) && (null === (SU = nU.onAttached) || void 0 === SU || SU.call(nU));
      const cU = pU ? null : new OU.b((() => {
        var jU, eU;
        null === (jU = UU.flushNet) || void 0 === jU || jU.call(UU), null === (eU = aU) || void 0 === eU || eU.reject(new OU.e(AU ? "socket" : "socket_unopened"))
      }));
      uU.addEventListener("open", (() => {
        AU = !0, null === cU || void 0 === cU || cU.socketOpened()
      }), {
        once: !0
      });
      let NU = !1;
      const XU = () => {
        if (NU) return;
        if (NU = !0, RU(), pU && (uU.removeEventListener("close", HU), !fU && !(null !== wU && void 0 !== wU && wU.aborted && (0, FU.g)(wU) instanceof TU.w))) return void(tU || UU.closeSocket(LU));
        fU && UU.leaveRoom(LU) || UU.sendRaw(LU, TU.n) ? WU(nU, (() => {
          UU.closeSocket(LU)
        }), TU.h) : UU.closeSocket(LU)
      };
      try {
        await new Promise(((jU, eU) => {
          const nU = () => {
            var jU;
            pU && (null === (jU = UU.flushNet) || void 0 === jU || jU.call(UU));
            eU((0, FU.g)(wU))
          };
          null === wU || void 0 === wU || wU.addEventListener("abort", nU, {
            once: !0
          }), aU = {
            resolve: () => {
              null === wU || void 0 === wU || wU.removeEventListener("abort", nU), jU()
            },
            reject: UU => {
              null === wU || void 0 === wU || wU.removeEventListener("abort", nU), eU(UU)
            }
          };
          for (const [UU, FU, OU] of zU.splice(0)) UU === lU && DU(FU, OU)
        })), null === cU || void 0 === cU || cU.answered()
      } catch (oU) {
        throw XU(), oU
      } finally {
        null === cU || void 0 === cU || cU.stop()
      }
      pU && uU.removeEventListener("close", HU);
      return {
        conn: LU,
        seat: eU,
        leave: XU,
        detach: () => {
          NU = !0, RU()
        },
        endJoinAd: () => !NU && UU.sendRaw(LU, qU)
      }
    }
    async function zU(UU, jU, eU) {
      let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const FU = JU(UU, await (0, wU.d)(UU, jU, eU, nU), nU);
        FU.binaryType = "arraybuffer", await new Promise((UU => {
          const jU = WU(nU, (() => {
            FU.close(), UU()
          }), TU.h);
          FU.addEventListener("open", (() => {
            FU.send(TU.n)
          })), FU.addEventListener("close", (() => {
            jU(), UU()
          }))
        }))
      } catch (FU) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", FU)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);