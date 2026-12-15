export const id = 80;
export const ids = [80];
export const modules = {
  42833: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => LO,
      e: () => QO
    });
    const kO = new TextDecoder;

    function LO(OO) {
      const yO = new zO(OO),
        EO = yO.value();
      if (yO.at !== OO.length) throw new Error(`msgpack: ${OO.length-yO.at} bytes after the value`);
      return EO
    }
    class zO {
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
        const yO = this.at;
        if (yO + OO > this.bytes.length) throw new Error(`msgpack: ${OO} bytes past the end at ${yO}`);
        return this.at = yO + OO, yO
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
        const yO = this.take(8);
        return OO ? this.view.getBigInt64(yO, !1) : this.view.getBigUint64(yO, !1)
      }
      str(OO) {
        const yO = this.take(OO),
          EO = this.bytes;
        if (OO < 16) {
          let LO = "";
          for (let zO = yO; zO < yO + OO; zO++) {
            const nO = EO[zO];
            if (nO >= 128) return kO.decode(EO.subarray(yO, yO + OO));
            LO += String.fromCharCode(nO)
          }
          return LO
        }
        return kO.decode(EO.subarray(yO, yO + OO))
      }
      bin(OO) {
        const yO = this.take(OO);
        return this.bytes.subarray(yO, yO + OO)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(OO) {
        this.enter();
        const yO = [];
        for (let EO = 0; EO < OO; EO++) yO.push(this.value());
        return this.depth--, yO
      }
      map(OO) {
        this.enter();
        const yO = {};
        for (let EO = 0; EO < OO; EO++) {
          const OO = this.value(),
            EO = this.value();
          yO["__proto__" === OO ? "__proto_" : String(OO)] = EO
        }
        return this.depth--, yO
      }
      ext(OO) {
        const yO = this.view.getInt8(this.take(1)),
          EO = this.take(OO);
        if (0 !== yO) {
          if (-1 === yO) {
            if (1 === OO) return new Date(NaN);
            if (4 === OO) return new Date(1e3 * this.view.getUint32(EO, !1));
            if (8 === OO) {
              const OO = this.view.getUint32(EO, !1),
                yO = OO >>> 2,
                kO = 4294967296 * (3 & OO) + this.view.getUint32(EO + 4, !1);
              return new Date(1e3 * kO + yO / 1e6)
            }
            if (12 === OO) {
              const OO = this.view.getUint32(EO, !1),
                yO = 4294967296 * this.view.getInt32(EO + 4, !1) + this.view.getUint32(EO + 8, !1);
              return new Date(1e3 * yO + OO / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${yO} of ${OO} bytes`)
        }
      }
    }
    const nO = new TextEncoder,
      dO = -(2n ** 63n),
      BO = 2n ** 63n - 1n,
      HO = 2n ** 64n - 1n;

    function QO(OO) {
      const yO = new hO;
      return yO.value(OO, 0), yO.bytes()
    }
    class hO {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(OO, yO) {
        if (yO > 512) throw new Error("msgpack: nested too deep");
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
              for (const EO of OO) this.value(EO, yO + 1)
            } else {
              var EO, kO;
              if (Object.getPrototypeOf(OO) !== Object.prototype && null !== Object.getPrototypeOf(OO)) throw new Error(`msgpack: can't encode a ${null!==(EO=null===(kO=OO.constructor)||void 0===kO?void 0:kO.name)&&void 0!==EO?EO:"object"}`);
              {
                const EO = Object.keys(OO);
                this.head(EO.length, 222, 128, 222, 223);
                for (const kO of EO) this.string(kO), this.value(OO[kO], yO + 1)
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
        const yO = OO >= dO && OO <= BO;
        if (!yO && (OO < 0n || OO > HO)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(yO ? 211 : 207), this.room(8), yO ? this.view.setBigInt64(this.at, OO, !1) : this.view.setBigUint64(this.at, OO, !1), this.at += 8
      }
      string(OO) {
        const yO = nO.encode(OO);
        this.head(yO.length, 217, 160, 218, 219), this.room(yO.length), this.buf.set(yO, this.at), this.at += yO.length
      }
      head(OO, yO, EO, kO, LO) {
        EO >= 0 && OO < (160 === EO ? 32 : 16) ? this.u8(EO | OO) : yO !== kO && OO < 256 ? (this.u8(yO), this.u8(OO)) : OO < 65536 ? (this.u8(kO), this.u16(OO)) : (this.u8(LO), this.u32(OO))
      }
      room(OO) {
        if (this.at + OO <= this.buf.length) return;
        let yO = 2 * this.buf.length;
        for (; yO < this.at + OO;) yO *= 2;
        const EO = new Uint8Array(yO);
        EO.set(this.buf.subarray(0, this.at)), this.buf = EO, this.view = new DataView(EO.buffer)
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
  55415: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      joinRoom: () => hO,
      leaveHeldSeat: () => DO,
      resumeRoom: () => tO
    });
    var kO = EO(685),
      LO = EO(1378),
      zO = EO(8980),
      nO = EO(42833),
      dO = EO(7266),
      BO = EO(40812),
      HO = EO(43030);
    const QO = Uint8Array.of(13, ...(0, nO.e)(kO.d));
    async function hO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await VO(OO, yO, EO)
      } catch (LO) {
        var kO;
        const zO = await (null === (kO = yO.optionsAfterRefusal) || void 0 === kO ? void 0 : kO.call(yO, LO));
        if (!zO) throw LO;
        return VO(OO, {
          ...yO,
          joinOptions: zO
        }, {
          ...EO,
          early: void 0
        })
      }
    }
    async function VO(OO, yO, EO) {
      var kO;
      const {
        signal: zO
      } = EO, nO = () => (0, HO.g)(yO.endpoint, yO.roomName, yO.joinOptions, EO), {
        early: dO
      } = EO, BO = dO ? null !== (kO = await dO.take(zO)) && void 0 !== kO ? kO : await dO.reserveInstead(nO, zO) : await nO();
      return (0, LO.y)(zO), bO(OO, yO.endpoint, BO, EO, !1)
    }
    async function tO(OO, yO, EO, kO) {
      let zO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const nO = await (0, HO.f)(yO, EO, kO, zO);
      return (0, LO.y)(zO.signal), bO(OO, yO, nO, zO, !0)
    }

    function gO(OO, yO, EO) {
      const kO = (0, HO.k)(OO, yO);
      return EO.createSocket ? EO.createSocket(kO) : new WebSocket(kO)
    }

    function wO(OO, yO, EO) {
      var kO;
      let LO = !1;
      return (null !== (kO = OO.setTimer) && void 0 !== kO ? kO : (OO, yO) => {
        setTimeout(OO, yO)
      })((() => {
        LO || yO()
      }), EO), () => {
        LO = !0
      }
    }
    async function bO(OO, yO, EO, kO, nO) {
      const {
        signal: HO
      } = kO, hO = gO(yO, EO, kO);
      let VO = !1,
        tO = null,
        bO = null;
      const DO = [];
      let UO = !1,
        RO = !1;
      const KO = OO => {
        var yO;
        RO = !0, null === (yO = bO) || void 0 === yO || yO.reject(new BO.e("the room socket closed before the resume", "closed", OO.code))
      };
      nO && hO.addEventListener("close", KO);
      const cO = (OO, yO) => {
          var EO;
          if (OO === (nO ? dO.C.Resumed : dO.C.Activated)) UO = !0, null === (EO = bO) || void 0 === EO || EO.resolve();
          else if (!nO || OO !== dO.C.ResumeRefused && OO !== dO.C.Activated)
            if (OO === dO.C.Error) {
              var kO;
              null === (kO = bO) || void 0 === kO || kO.reject(new BO.e(`the room refused the join (code ${yO})`, "roomError", yO))
            } else {
              var LO;
              null === (LO = bO) || void 0 === LO || LO.reject(new BO.e("the room socket closed before the join", "closed", yO, null, VO))
            }
          else {
            var zO;
            null === (zO = bO) || void 0 === zO || zO.reject(new BO.n("the core refused the resume: it held no game"))
          }
        },
        FO = OO.onConnection(((OO, yO, EO) => {
          null === tO ? DO.push([OO, yO, EO]) : OO === tO && cO(yO, EO)
        })),
        fO = OO.attachSocket(hO);
      if (null === fO) throw FO(), new BO.e("the core could not take the room socket", "attach");
      var GO;
      (tO = fO, nO) && (null === (GO = kO.onAttached) || void 0 === GO || GO.call(kO));
      const ZO = nO ? null : new zO.b((() => {
        var yO, EO;
        null === (yO = OO.flushNet) || void 0 === yO || yO.call(OO), null === (EO = bO) || void 0 === EO || EO.reject(new zO.e(VO ? "socket" : "socket_unopened"))
      }));
      hO.addEventListener("open", (() => {
        VO = !0, null === ZO || void 0 === ZO || ZO.socketOpened()
      }), {
        once: !0
      });
      let vO = !1;
      const JO = () => {
        if (vO) return;
        if (vO = !0, FO(), nO && (hO.removeEventListener("close", KO), !UO && !(null !== HO && void 0 !== HO && HO.aborted && (0, LO.f)(HO) instanceof BO.p))) return void(RO || OO.closeSocket(fO));
        UO && OO.leaveRoom(fO) || OO.sendRaw(fO, BO.j) ? wO(kO, (() => {
          OO.closeSocket(fO)
        }), BO.f) : OO.closeSocket(fO)
      };
      try {
        await new Promise(((yO, EO) => {
          const kO = () => {
            var yO;
            nO && (null === (yO = OO.flushNet) || void 0 === yO || yO.call(OO));
            EO((0, LO.f)(HO))
          };
          null === HO || void 0 === HO || HO.addEventListener("abort", kO, {
            once: !0
          }), bO = {
            resolve: () => {
              null === HO || void 0 === HO || HO.removeEventListener("abort", kO), yO()
            },
            reject: OO => {
              null === HO || void 0 === HO || HO.removeEventListener("abort", kO), EO(OO)
            }
          };
          for (const [OO, LO, zO] of DO.splice(0)) OO === tO && cO(LO, zO)
        })), null === ZO || void 0 === ZO || ZO.answered()
      } catch (pO) {
        throw JO(), pO
      } finally {
        null === ZO || void 0 === ZO || ZO.stop()
      }
      nO && hO.removeEventListener("close", KO);
      return {
        conn: fO,
        seat: EO,
        leave: JO,
        detach: () => {
          vO = !0, FO()
        },
        endJoinAd: () => !vO && OO.sendRaw(fO, QO)
      }
    }
    async function DO(OO, yO, EO) {
      let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const LO = gO(OO, await (0, HO.f)(OO, yO, EO, kO), kO);
        LO.binaryType = "arraybuffer", await new Promise((OO => {
          const yO = wO(kO, (() => {
            LO.close(), OO()
          }), BO.f);
          LO.addEventListener("open", (() => {
            LO.send(BO.j)
          })), LO.addEventListener("close", (() => {
            yO(), OO()
          }))
        }))
      } catch (LO) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", LO)
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);