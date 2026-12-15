export const id = 83;
export const ids = [83];
export const modules = {
  43861: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => sD,
      f: () => zD
    });
    const kD = new TextDecoder;

    function sD(DD) {
      const JD = new UD(DD),
        FD = JD.value();
      if (JD.at !== DD.length) throw new Error(`msgpack: ${DD.length-JD.at} bytes after the value`);
      return FD
    }
    class UD {
      constructor(DD) {
        this.bytes = DD, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(DD.buffer, DD.byteOffset, DD.byteLength)
      }
      value() {
        const DD = this.u8();
        if (DD <= 127) return DD;
        if (DD >= 224) return DD - 256;
        if (DD >= 128 && DD <= 143) return this.map(15 & DD);
        if (DD >= 144 && DD <= 159) return this.array(15 & DD);
        if (DD >= 160 && DD <= 191) return this.str(31 & DD);
        switch (DD) {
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
            throw new Error(`msgpack: unknown byte 0x${DD.toString(16)} at ${this.at-1}`)
        }
      }
      take(DD) {
        const JD = this.at;
        if (JD + DD > this.bytes.length) throw new Error(`msgpack: ${DD} bytes past the end at ${JD}`);
        return this.at = JD + DD, JD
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
      int64(DD) {
        const JD = this.take(8);
        return DD ? this.view.getBigInt64(JD, !1) : this.view.getBigUint64(JD, !1)
      }
      str(DD) {
        const JD = this.take(DD),
          FD = this.bytes;
        if (DD < 16) {
          let sD = "";
          for (let UD = JD; UD < JD + DD; UD++) {
            const xD = FD[UD];
            if (xD >= 128) return kD.decode(FD.subarray(JD, JD + DD));
            sD += String.fromCharCode(xD)
          }
          return sD
        }
        return kD.decode(FD.subarray(JD, JD + DD))
      }
      bin(DD) {
        const JD = this.take(DD);
        return this.bytes.subarray(JD, JD + DD)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(DD) {
        this.enter();
        const JD = [];
        for (let FD = 0; FD < DD; FD++) JD.push(this.value());
        return this.depth--, JD
      }
      map(DD) {
        this.enter();
        const JD = {};
        for (let FD = 0; FD < DD; FD++) {
          const DD = this.value(),
            FD = this.value();
          JD["__proto__" === DD ? "__proto_" : String(DD)] = FD
        }
        return this.depth--, JD
      }
      ext(DD) {
        const JD = this.view.getInt8(this.take(1)),
          FD = this.take(DD);
        if (0 !== JD) {
          if (-1 === JD) {
            if (1 === DD) return new Date(NaN);
            if (4 === DD) return new Date(1e3 * this.view.getUint32(FD, !1));
            if (8 === DD) {
              const DD = this.view.getUint32(FD, !1),
                JD = DD >>> 2,
                kD = 4294967296 * (3 & DD) + this.view.getUint32(FD + 4, !1);
              return new Date(1e3 * kD + JD / 1e6)
            }
            if (12 === DD) {
              const DD = this.view.getUint32(FD, !1),
                JD = 4294967296 * this.view.getInt32(FD + 4, !1) + this.view.getUint32(FD + 8, !1);
              return new Date(1e3 * JD + DD / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${JD} of ${DD} bytes`)
        }
      }
    }
    const xD = new TextEncoder,
      dD = -(2n ** 63n),
      uD = 2n ** 63n - 1n,
      pD = 2n ** 64n - 1n;

    function zD(DD) {
      const JD = new jD;
      return JD.value(DD, 0), JD.bytes()
    }
    class jD {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(DD, JD) {
        if (JD > 512) throw new Error("msgpack: nested too deep");
        switch (typeof DD) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(DD ? 195 : 194);
          case "number":
            return void this.number(DD);
          case "bigint":
            return void this.bigint(DD);
          case "string":
            return void this.string(DD);
          case "object":
            if (null === DD) this.u8(192);
            else if (DD instanceof Uint8Array) this.head(DD.length, 196, -1, 197, 198), this.room(DD.length), this.buf.set(DD, this.at), this.at += DD.length;
            else if (Array.isArray(DD)) {
              this.head(DD.length, 220, 144, 220, 221);
              for (const FD of DD) this.value(FD, JD + 1)
            } else {
              var FD, kD;
              if (Object.getPrototypeOf(DD) !== Object.prototype && null !== Object.getPrototypeOf(DD)) throw new Error(`msgpack: can't encode a ${null!==(FD=null===(kD=DD.constructor)||void 0===kD?void 0:kD.name)&&void 0!==FD?FD:"object"}`);
              {
                const FD = Object.keys(DD);
                this.head(FD.length, 222, 128, 222, 223);
                for (const kD of FD) this.string(kD), this.value(DD[kD], JD + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof DD)
        }
      }
      number(DD) {
        Number.isInteger(DD) && DD >= -2147483648 && DD <= 4294967295 ? DD >= 0 ? DD < 128 ? this.u8(DD) : DD < 256 ? (this.u8(204), this.u8(DD)) : DD < 65536 ? (this.u8(205), this.u16(DD)) : (this.u8(206), this.u32(DD)) : DD >= -32 ? this.u8(DD + 256) : DD >= -128 ? (this.u8(208), this.u8(DD + 256)) : DD >= -32768 ? (this.u8(209), this.u16(DD + 65536)) : (this.u8(210), this.u32(DD >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, DD, !1), this.at += 8)
      }
      bigint(DD) {
        const JD = DD >= dD && DD <= uD;
        if (!JD && (DD < 0n || DD > pD)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(JD ? 211 : 207), this.room(8), JD ? this.view.setBigInt64(this.at, DD, !1) : this.view.setBigUint64(this.at, DD, !1), this.at += 8
      }
      string(DD) {
        const JD = xD.encode(DD);
        this.head(JD.length, 217, 160, 218, 219), this.room(JD.length), this.buf.set(JD, this.at), this.at += JD.length
      }
      head(DD, JD, FD, kD, sD) {
        FD >= 0 && DD < (160 === FD ? 32 : 16) ? this.u8(FD | DD) : JD !== kD && DD < 256 ? (this.u8(JD), this.u8(DD)) : DD < 65536 ? (this.u8(kD), this.u16(DD)) : (this.u8(sD), this.u32(DD))
      }
      room(DD) {
        if (this.at + DD <= this.buf.length) return;
        let JD = 2 * this.buf.length;
        for (; JD < this.at + DD;) JD *= 2;
        const FD = new Uint8Array(JD);
        FD.set(this.buf.subarray(0, this.at)), this.buf = FD, this.view = new DataView(FD.buffer)
      }
      u8(DD) {
        this.room(1), this.buf[this.at++] = DD
      }
      u16(DD) {
        this.room(2), this.view.setUint16(this.at, DD, !1), this.at += 2
      }
      u32(DD) {
        this.room(4), this.view.setUint32(this.at, DD, !1), this.at += 4
      }
    }
  },
  56446: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      joinRoom: () => jD,
      leaveHeldSeat: () => GD,
      resumeRoom: () => eD
    });
    var kD = FD(708),
      sD = FD(1473),
      UD = FD(9311),
      xD = FD(43861),
      dD = FD(7543),
      uD = FD(41555),
      pD = FD(44026);
    const zD = Uint8Array.of(13, ...(0, xD.f)(kD.d));
    async function jD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await tD(DD, JD, FD)
      } catch (sD) {
        var kD;
        const UD = await (null === (kD = JD.optionsAfterRefusal) || void 0 === kD ? void 0 : kD.call(JD, sD));
        if (!UD) throw sD;
        return tD(DD, {
          ...JD,
          joinOptions: UD
        }, {
          ...FD,
          early: void 0
        })
      }
    }
    async function tD(DD, JD, FD) {
      var kD;
      const {
        signal: UD
      } = FD, xD = () => (0, pD.h)(JD.endpoint, JD.roomName, JD.joinOptions, FD), {
        early: dD
      } = FD, uD = dD ? null !== (kD = await dD.take(UD)) && void 0 !== kD ? kD : await dD.reserveInstead(xD, UD) : await xD();
      return (0, sD.q)(UD), rD(DD, JD.endpoint, uD, FD, !1)
    }
    async function eD(DD, JD, FD, kD) {
      let UD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const xD = await (0, pD.e)(JD, FD, kD, UD);
      return (0, sD.q)(UD.signal), rD(DD, JD, xD, UD, !0)
    }

    function yD(DD, JD, FD) {
      const kD = (0, pD.i)(DD, JD);
      return FD.createSocket ? FD.createSocket(kD) : new WebSocket(kD)
    }

    function hD(DD, JD, FD) {
      var kD;
      let sD = !1;
      return (null !== (kD = DD.setTimer) && void 0 !== kD ? kD : (DD, JD) => {
        setTimeout(DD, JD)
      })((() => {
        sD || JD()
      }), FD), () => {
        sD = !0
      }
    }
    async function rD(DD, JD, FD, kD, xD) {
      const {
        signal: pD
      } = kD, jD = yD(JD, FD, kD);
      let tD = !1,
        eD = null,
        rD = null;
      const GD = [];
      let BD = !1,
        LD = !1;
      const SD = DD => {
        var JD;
        LD = !0, null === (JD = rD) || void 0 === JD || JD.reject(new uD.b("the room socket closed before the resume", "closed", DD.code))
      };
      xD && jD.addEventListener("close", SD);
      const fD = (DD, JD) => {
          var FD;
          if (DD === (xD ? dD.F.Resumed : dD.F.Activated)) BD = !0, null === (FD = rD) || void 0 === FD || FD.resolve();
          else if (!xD || DD !== dD.F.ResumeRefused && DD !== dD.F.Activated)
            if (DD === dD.F.Error) {
              var kD;
              null === (kD = rD) || void 0 === kD || kD.reject(new uD.b(`the room refused the join (code ${JD})`, "roomError", JD))
            } else {
              var sD;
              null === (sD = rD) || void 0 === sD || sD.reject(new uD.b("the room socket closed before the join", "closed", JD, null, tD))
            }
          else {
            var UD;
            null === (UD = rD) || void 0 === UD || UD.reject(new uD.q("the core refused the resume: it held no game"))
          }
        },
        nD = DD.onConnection(((DD, JD, FD) => {
          null === eD ? GD.push([DD, JD, FD]) : DD === eD && fD(JD, FD)
        })),
        qD = DD.attachSocket(jD);
      if (null === qD) throw nD(), new uD.b("the core could not take the room socket", "attach");
      var ID;
      (eD = qD, xD) && (null === (ID = kD.onAttached) || void 0 === ID || ID.call(kD));
      const cD = xD ? null : new UD.d((() => {
        var JD, FD;
        null === (JD = DD.flushNet) || void 0 === JD || JD.call(DD), null === (FD = rD) || void 0 === FD || FD.reject(new UD.g(tD ? "socket" : "socket_unopened"))
      }));
      jD.addEventListener("open", (() => {
        tD = !0, null === cD || void 0 === cD || cD.socketOpened()
      }), {
        once: !0
      });
      let CD = !1;
      const ZD = () => {
        if (CD) return;
        if (CD = !0, nD(), xD && (jD.removeEventListener("close", SD), !BD && !(null !== pD && void 0 !== pD && pD.aborted && (0, sD.e)(pD) instanceof uD.t))) return void(LD || DD.closeSocket(qD));
        BD && DD.leaveRoom(qD) || DD.sendRaw(qD, uD.l) ? hD(kD, (() => {
          DD.closeSocket(qD)
        }), uD.f) : DD.closeSocket(qD)
      };
      try {
        await new Promise(((JD, FD) => {
          const kD = () => {
            var JD;
            xD && (null === (JD = DD.flushNet) || void 0 === JD || JD.call(DD));
            FD((0, sD.e)(pD))
          };
          null === pD || void 0 === pD || pD.addEventListener("abort", kD, {
            once: !0
          }), rD = {
            resolve: () => {
              null === pD || void 0 === pD || pD.removeEventListener("abort", kD), JD()
            },
            reject: DD => {
              null === pD || void 0 === pD || pD.removeEventListener("abort", kD), FD(DD)
            }
          };
          for (const [DD, sD, UD] of GD.splice(0)) DD === eD && fD(sD, UD)
        })), null === cD || void 0 === cD || cD.answered()
      } catch (VD) {
        throw ZD(), VD
      } finally {
        null === cD || void 0 === cD || cD.stop()
      }
      xD && jD.removeEventListener("close", SD);
      return {
        conn: qD,
        seat: FD,
        leave: ZD,
        detach: () => {
          CD = !0, nD()
        },
        endJoinAd: () => !CD && DD.sendRaw(qD, zD)
      }
    }
    async function GD(DD, JD, FD) {
      let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const sD = yD(DD, await (0, pD.e)(DD, JD, FD, kD), kD);
        sD.binaryType = "arraybuffer", await new Promise((DD => {
          const JD = hD(kD, (() => {
            sD.close(), DD()
          }), uD.f);
          sD.addEventListener("open", (() => {
            sD.send(uD.l)
          })), sD.addEventListener("close", (() => {
            JD(), DD()
          }))
        }))
      } catch (sD) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", sD)
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);