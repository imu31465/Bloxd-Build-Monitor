export const id = 70;
export const ids = [70];
export const modules = {
  42606: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ,
      i: () => iJ
    });
    const eJ = new TextDecoder;

    function sJ(JJ) {
      const ZJ = new nJ(JJ),
        cJ = ZJ.value();
      if (ZJ.at !== JJ.length) throw new Error(`msgpack: ${JJ.length-ZJ.at} bytes after the value`);
      return cJ
    }
    class nJ {
      constructor(JJ) {
        this.bytes = JJ, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(JJ.buffer, JJ.byteOffset, JJ.byteLength)
      }
      value() {
        const JJ = this.u8();
        if (JJ <= 127) return JJ;
        if (JJ >= 224) return JJ - 256;
        if (JJ >= 128 && JJ <= 143) return this.map(15 & JJ);
        if (JJ >= 144 && JJ <= 159) return this.array(15 & JJ);
        if (JJ >= 160 && JJ <= 191) return this.str(31 & JJ);
        switch (JJ) {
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
            throw new Error(`msgpack: unknown byte 0x${JJ.toString(16)} at ${this.at-1}`)
        }
      }
      take(JJ) {
        const ZJ = this.at;
        if (ZJ + JJ > this.bytes.length) throw new Error(`msgpack: ${JJ} bytes past the end at ${ZJ}`);
        return this.at = ZJ + JJ, ZJ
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
      int64(JJ) {
        const ZJ = this.take(8);
        return JJ ? this.view.getBigInt64(ZJ, !1) : this.view.getBigUint64(ZJ, !1)
      }
      str(JJ) {
        const ZJ = this.take(JJ),
          cJ = this.bytes;
        if (JJ < 16) {
          let sJ = "";
          for (let nJ = ZJ; nJ < ZJ + JJ; nJ++) {
            const WJ = cJ[nJ];
            if (WJ >= 128) return eJ.decode(cJ.subarray(ZJ, ZJ + JJ));
            sJ += String.fromCharCode(WJ)
          }
          return sJ
        }
        return eJ.decode(cJ.subarray(ZJ, ZJ + JJ))
      }
      bin(JJ) {
        const ZJ = this.take(JJ);
        return this.bytes.subarray(ZJ, ZJ + JJ)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(JJ) {
        this.enter();
        const ZJ = [];
        for (let cJ = 0; cJ < JJ; cJ++) ZJ.push(this.value());
        return this.depth--, ZJ
      }
      map(JJ) {
        this.enter();
        const ZJ = {};
        for (let cJ = 0; cJ < JJ; cJ++) {
          const JJ = this.value(),
            cJ = this.value();
          ZJ["__proto__" === JJ ? "__proto_" : String(JJ)] = cJ
        }
        return this.depth--, ZJ
      }
      ext(JJ) {
        const ZJ = this.view.getInt8(this.take(1)),
          cJ = this.take(JJ);
        if (0 !== ZJ) {
          if (-1 === ZJ) {
            if (1 === JJ) return new Date(NaN);
            if (4 === JJ) return new Date(1e3 * this.view.getUint32(cJ, !1));
            if (8 === JJ) {
              const JJ = this.view.getUint32(cJ, !1),
                ZJ = JJ >>> 2,
                eJ = 4294967296 * (3 & JJ) + this.view.getUint32(cJ + 4, !1);
              return new Date(1e3 * eJ + ZJ / 1e6)
            }
            if (12 === JJ) {
              const JJ = this.view.getUint32(cJ, !1),
                ZJ = 4294967296 * this.view.getInt32(cJ + 4, !1) + this.view.getUint32(cJ + 8, !1);
              return new Date(1e3 * ZJ + JJ / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${ZJ} of ${JJ} bytes`)
        }
      }
    }
    const WJ = new TextEncoder,
      PJ = -(2n ** 63n),
      xJ = 2n ** 63n - 1n,
      FJ = 2n ** 64n - 1n;

    function iJ(JJ) {
      const ZJ = new hJ;
      return ZJ.value(JJ, 0), ZJ.bytes()
    }
    class hJ {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(JJ, ZJ) {
        if (ZJ > 512) throw new Error("msgpack: nested too deep");
        switch (typeof JJ) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(JJ ? 195 : 194);
          case "number":
            return void this.number(JJ);
          case "bigint":
            return void this.bigint(JJ);
          case "string":
            return void this.string(JJ);
          case "object":
            if (null === JJ) this.u8(192);
            else if (JJ instanceof Uint8Array) this.head(JJ.length, 196, -1, 197, 198), this.room(JJ.length), this.buf.set(JJ, this.at), this.at += JJ.length;
            else if (Array.isArray(JJ)) {
              this.head(JJ.length, 220, 144, 220, 221);
              for (const cJ of JJ) this.value(cJ, ZJ + 1)
            } else {
              var cJ, eJ;
              if (Object.getPrototypeOf(JJ) !== Object.prototype && null !== Object.getPrototypeOf(JJ)) throw new Error(`msgpack: can't encode a ${null!==(cJ=null===(eJ=JJ.constructor)||void 0===eJ?void 0:eJ.name)&&void 0!==cJ?cJ:"object"}`);
              {
                const cJ = Object.keys(JJ);
                this.head(cJ.length, 222, 128, 222, 223);
                for (const eJ of cJ) this.string(eJ), this.value(JJ[eJ], ZJ + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof JJ)
        }
      }
      number(JJ) {
        Number.isInteger(JJ) && JJ >= -2147483648 && JJ <= 4294967295 ? JJ >= 0 ? JJ < 128 ? this.u8(JJ) : JJ < 256 ? (this.u8(204), this.u8(JJ)) : JJ < 65536 ? (this.u8(205), this.u16(JJ)) : (this.u8(206), this.u32(JJ)) : JJ >= -32 ? this.u8(JJ + 256) : JJ >= -128 ? (this.u8(208), this.u8(JJ + 256)) : JJ >= -32768 ? (this.u8(209), this.u16(JJ + 65536)) : (this.u8(210), this.u32(JJ >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, JJ, !1), this.at += 8)
      }
      bigint(JJ) {
        const ZJ = JJ >= PJ && JJ <= xJ;
        if (!ZJ && (JJ < 0n || JJ > FJ)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(ZJ ? 211 : 207), this.room(8), ZJ ? this.view.setBigInt64(this.at, JJ, !1) : this.view.setBigUint64(this.at, JJ, !1), this.at += 8
      }
      string(JJ) {
        const ZJ = WJ.encode(JJ);
        this.head(ZJ.length, 217, 160, 218, 219), this.room(ZJ.length), this.buf.set(ZJ, this.at), this.at += ZJ.length
      }
      head(JJ, ZJ, cJ, eJ, sJ) {
        cJ >= 0 && JJ < (160 === cJ ? 32 : 16) ? this.u8(cJ | JJ) : ZJ !== eJ && JJ < 256 ? (this.u8(ZJ), this.u8(JJ)) : JJ < 65536 ? (this.u8(eJ), this.u16(JJ)) : (this.u8(sJ), this.u32(JJ))
      }
      room(JJ) {
        if (this.at + JJ <= this.buf.length) return;
        let ZJ = 2 * this.buf.length;
        for (; ZJ < this.at + JJ;) ZJ *= 2;
        const cJ = new Uint8Array(ZJ);
        cJ.set(this.buf.subarray(0, this.at)), this.buf = cJ, this.view = new DataView(cJ.buffer)
      }
      u8(JJ) {
        this.room(1), this.buf[this.at++] = JJ
      }
      u16(JJ) {
        this.room(2), this.view.setUint16(this.at, JJ, !1), this.at += 2
      }
      u32(JJ) {
        this.room(4), this.view.setUint32(this.at, JJ, !1), this.at += 4
      }
    }
  },
  55263: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      joinRoom: () => hJ,
      leaveHeldSeat: () => pJ,
      resumeRoom: () => RJ
    });
    var eJ = cJ(150),
      sJ = cJ(1229),
      nJ = cJ(38044),
      WJ = cJ(42606),
      PJ = cJ(5680),
      xJ = cJ(42765),
      FJ = cJ(42890);
    const iJ = Uint8Array.of(13, ...(0, WJ.i)(eJ.c));
    async function hJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await SJ(JJ, ZJ, cJ)
      } catch (sJ) {
        var eJ;
        const nJ = await (null === (eJ = ZJ.optionsAfterRefusal) || void 0 === eJ ? void 0 : eJ.call(ZJ, sJ));
        if (!nJ) throw sJ;
        return SJ(JJ, {
          ...ZJ,
          joinOptions: nJ
        }, {
          ...cJ,
          early: void 0
        })
      }
    }
    async function SJ(JJ, ZJ, cJ) {
      var eJ;
      const {
        signal: nJ
      } = cJ, WJ = () => (0, FJ.e)(ZJ.endpoint, ZJ.roomName, ZJ.joinOptions, cJ), {
        early: PJ
      } = cJ, xJ = PJ ? null !== (eJ = await PJ.take(nJ)) && void 0 !== eJ ? eJ : await PJ.reserveInstead(WJ, nJ) : await WJ();
      return (0, sJ.k)(nJ), gJ(JJ, ZJ.endpoint, xJ, cJ, !1)
    }
    async function RJ(JJ, ZJ, cJ, eJ) {
      let nJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const WJ = await (0, FJ.c)(ZJ, cJ, eJ, nJ);
      return (0, sJ.k)(nJ.signal), gJ(JJ, ZJ, WJ, nJ, !0)
    }

    function CJ(JJ, ZJ, cJ) {
      const eJ = (0, FJ.i)(JJ, ZJ);
      return cJ.createSocket ? cJ.createSocket(eJ) : new WebSocket(eJ)
    }

    function tJ(JJ, ZJ, cJ) {
      var eJ;
      let sJ = !1;
      return (null !== (eJ = JJ.setTimer) && void 0 !== eJ ? eJ : (JJ, ZJ) => {
        setTimeout(JJ, ZJ)
      })((() => {
        sJ || ZJ()
      }), cJ), () => {
        sJ = !0
      }
    }
    async function gJ(JJ, ZJ, cJ, eJ, WJ) {
      const {
        signal: FJ
      } = eJ, hJ = CJ(ZJ, cJ, eJ);
      let SJ = !1,
        RJ = null,
        gJ = null;
      const pJ = [];
      let qJ = !1,
        jJ = !1;
      const IJ = JJ => {
        var ZJ;
        jJ = !0, null === (ZJ = gJ) || void 0 === ZJ || ZJ.reject(new xJ.b("the room socket closed before the resume", "closed", JJ.code))
      };
      WJ && hJ.addEventListener("close", IJ);
      const wJ = (JJ, ZJ) => {
          var cJ;
          if (JJ === (WJ ? PJ.y.Resumed : PJ.y.Activated)) qJ = !0, null === (cJ = gJ) || void 0 === cJ || cJ.resolve();
          else if (!WJ || JJ !== PJ.y.ResumeRefused && JJ !== PJ.y.Activated)
            if (JJ === PJ.y.Error) {
              var eJ;
              null === (eJ = gJ) || void 0 === eJ || eJ.reject(new xJ.b(`the room refused the join (code ${ZJ})`, "roomError", ZJ))
            } else {
              var sJ;
              null === (sJ = gJ) || void 0 === sJ || sJ.reject(new xJ.b("the room socket closed before the join", "closed", ZJ, null, SJ))
            }
          else {
            var nJ;
            null === (nJ = gJ) || void 0 === nJ || nJ.reject(new xJ.q("the core refused the resume: it held no game"))
          }
        },
        LJ = JJ.onConnection(((JJ, ZJ, cJ) => {
          null === RJ ? pJ.push([JJ, ZJ, cJ]) : JJ === RJ && wJ(ZJ, cJ)
        })),
        AJ = JJ.attachSocket(hJ);
      if (null === AJ) throw LJ(), new xJ.b("the core could not take the room socket", "attach");
      var bJ;
      (RJ = AJ, WJ) && (null === (bJ = eJ.onAttached) || void 0 === bJ || bJ.call(eJ));
      const EJ = WJ ? null : new nJ.b((() => {
        var ZJ, cJ;
        null === (ZJ = JJ.flushNet) || void 0 === ZJ || ZJ.call(JJ), null === (cJ = gJ) || void 0 === cJ || cJ.reject(new nJ.d(SJ ? "socket" : "socket_unopened"))
      }));
      hJ.addEventListener("open", (() => {
        SJ = !0, null === EJ || void 0 === EJ || EJ.socketOpened()
      }), {
        once: !0
      });
      let HJ = !1;
      const aJ = () => {
        if (HJ) return;
        if (HJ = !0, LJ(), WJ && (hJ.removeEventListener("close", IJ), !qJ && !(null !== FJ && void 0 !== FJ && FJ.aborted && (0, sJ.e)(FJ) instanceof xJ.u))) return void(jJ || JJ.closeSocket(AJ));
        qJ && JJ.leaveRoom(AJ) || JJ.sendRaw(AJ, xJ.m) ? tJ(eJ, (() => {
          JJ.closeSocket(AJ)
        }), xJ.e) : JJ.closeSocket(AJ)
      };
      try {
        await new Promise(((ZJ, cJ) => {
          const eJ = () => {
            var ZJ;
            WJ && (null === (ZJ = JJ.flushNet) || void 0 === ZJ || ZJ.call(JJ));
            cJ((0, sJ.e)(FJ))
          };
          null === FJ || void 0 === FJ || FJ.addEventListener("abort", eJ, {
            once: !0
          }), gJ = {
            resolve: () => {
              null === FJ || void 0 === FJ || FJ.removeEventListener("abort", eJ), ZJ()
            },
            reject: JJ => {
              null === FJ || void 0 === FJ || FJ.removeEventListener("abort", eJ), cJ(JJ)
            }
          };
          for (const [JJ, sJ, nJ] of pJ.splice(0)) JJ === RJ && wJ(sJ, nJ)
        })), null === EJ || void 0 === EJ || EJ.answered()
      } catch (vJ) {
        throw aJ(), vJ
      } finally {
        null === EJ || void 0 === EJ || EJ.stop()
      }
      WJ && hJ.removeEventListener("close", IJ);
      return {
        conn: AJ,
        seat: cJ,
        leave: aJ,
        detach: () => {
          HJ = !0, LJ()
        },
        endJoinAd: () => !HJ && JJ.sendRaw(AJ, iJ)
      }
    }
    async function pJ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const sJ = CJ(JJ, await (0, FJ.c)(JJ, ZJ, cJ, eJ), eJ);
        sJ.binaryType = "arraybuffer", await new Promise((JJ => {
          const ZJ = tJ(eJ, (() => {
            sJ.close(), JJ()
          }), xJ.e);
          sJ.addEventListener("open", (() => {
            sJ.send(xJ.m)
          })), sJ.addEventListener("close", (() => {
            ZJ(), JJ()
          }))
        }))
      } catch (sJ) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", sJ)
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);