export const id = 74;
export const ids = [74];
export const modules = {
  43390: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => oF,
      g: () => CF
    });
    const HF = new TextDecoder;

    function oF(FF) {
      const jF = new vF(FF),
        pF = jF.value();
      if (jF.at !== FF.length) throw new Error(`msgpack: ${FF.length-jF.at} bytes after the value`);
      return pF
    }
    class vF {
      constructor(FF) {
        this.bytes = FF, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(FF.buffer, FF.byteOffset, FF.byteLength)
      }
      value() {
        const FF = this.u8();
        if (FF <= 127) return FF;
        if (FF >= 224) return FF - 256;
        if (FF >= 128 && FF <= 143) return this.map(15 & FF);
        if (FF >= 144 && FF <= 159) return this.array(15 & FF);
        if (FF >= 160 && FF <= 191) return this.str(31 & FF);
        switch (FF) {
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
            throw new Error(`msgpack: unknown byte 0x${FF.toString(16)} at ${this.at-1}`)
        }
      }
      take(FF) {
        const jF = this.at;
        if (jF + FF > this.bytes.length) throw new Error(`msgpack: ${FF} bytes past the end at ${jF}`);
        return this.at = jF + FF, jF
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
      int64(FF) {
        const jF = this.take(8);
        return FF ? this.view.getBigInt64(jF, !1) : this.view.getBigUint64(jF, !1)
      }
      str(FF) {
        const jF = this.take(FF),
          pF = this.bytes;
        if (FF < 16) {
          let oF = "";
          for (let vF = jF; vF < jF + FF; vF++) {
            const WF = pF[vF];
            if (WF >= 128) return HF.decode(pF.subarray(jF, jF + FF));
            oF += String.fromCharCode(WF)
          }
          return oF
        }
        return HF.decode(pF.subarray(jF, jF + FF))
      }
      bin(FF) {
        const jF = this.take(FF);
        return this.bytes.subarray(jF, jF + FF)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(FF) {
        this.enter();
        const jF = [];
        for (let pF = 0; pF < FF; pF++) jF.push(this.value());
        return this.depth--, jF
      }
      map(FF) {
        this.enter();
        const jF = {};
        for (let pF = 0; pF < FF; pF++) {
          const FF = this.value(),
            pF = this.value();
          jF["__proto__" === FF ? "__proto_" : String(FF)] = pF
        }
        return this.depth--, jF
      }
      ext(FF) {
        const jF = this.view.getInt8(this.take(1)),
          pF = this.take(FF);
        if (0 !== jF) {
          if (-1 === jF) {
            if (1 === FF) return new Date(NaN);
            if (4 === FF) return new Date(1e3 * this.view.getUint32(pF, !1));
            if (8 === FF) {
              const FF = this.view.getUint32(pF, !1),
                jF = FF >>> 2,
                HF = 4294967296 * (3 & FF) + this.view.getUint32(pF + 4, !1);
              return new Date(1e3 * HF + jF / 1e6)
            }
            if (12 === FF) {
              const FF = this.view.getUint32(pF, !1),
                jF = 4294967296 * this.view.getInt32(pF + 4, !1) + this.view.getUint32(pF + 8, !1);
              return new Date(1e3 * jF + FF / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${jF} of ${FF} bytes`)
        }
      }
    }
    const WF = new TextEncoder,
      tF = -(2n ** 63n),
      KF = 2n ** 63n - 1n,
      zF = 2n ** 64n - 1n;

    function CF(FF) {
      const jF = new qF;
      return jF.value(FF, 0), jF.bytes()
    }
    class qF {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(FF, jF) {
        if (jF > 512) throw new Error("msgpack: nested too deep");
        switch (typeof FF) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(FF ? 195 : 194);
          case "number":
            return void this.number(FF);
          case "bigint":
            return void this.bigint(FF);
          case "string":
            return void this.string(FF);
          case "object":
            if (null === FF) this.u8(192);
            else if (FF instanceof Uint8Array) this.head(FF.length, 196, -1, 197, 198), this.room(FF.length), this.buf.set(FF, this.at), this.at += FF.length;
            else if (Array.isArray(FF)) {
              this.head(FF.length, 220, 144, 220, 221);
              for (const pF of FF) this.value(pF, jF + 1)
            } else {
              var pF, HF;
              if (Object.getPrototypeOf(FF) !== Object.prototype && null !== Object.getPrototypeOf(FF)) throw new Error(`msgpack: can't encode a ${null!==(pF=null===(HF=FF.constructor)||void 0===HF?void 0:HF.name)&&void 0!==pF?pF:"object"}`);
              {
                const pF = Object.keys(FF);
                this.head(pF.length, 222, 128, 222, 223);
                for (const HF of pF) this.string(HF), this.value(FF[HF], jF + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof FF)
        }
      }
      number(FF) {
        Number.isInteger(FF) && FF >= -2147483648 && FF <= 4294967295 ? FF >= 0 ? FF < 128 ? this.u8(FF) : FF < 256 ? (this.u8(204), this.u8(FF)) : FF < 65536 ? (this.u8(205), this.u16(FF)) : (this.u8(206), this.u32(FF)) : FF >= -32 ? this.u8(FF + 256) : FF >= -128 ? (this.u8(208), this.u8(FF + 256)) : FF >= -32768 ? (this.u8(209), this.u16(FF + 65536)) : (this.u8(210), this.u32(FF >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, FF, !1), this.at += 8)
      }
      bigint(FF) {
        const jF = FF >= tF && FF <= KF;
        if (!jF && (FF < 0n || FF > zF)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(jF ? 211 : 207), this.room(8), jF ? this.view.setBigInt64(this.at, FF, !1) : this.view.setBigUint64(this.at, FF, !1), this.at += 8
      }
      string(FF) {
        const jF = WF.encode(FF);
        this.head(jF.length, 217, 160, 218, 219), this.room(jF.length), this.buf.set(jF, this.at), this.at += jF.length
      }
      head(FF, jF, pF, HF, oF) {
        pF >= 0 && FF < (160 === pF ? 32 : 16) ? this.u8(pF | FF) : jF !== HF && FF < 256 ? (this.u8(jF), this.u8(FF)) : FF < 65536 ? (this.u8(HF), this.u16(FF)) : (this.u8(oF), this.u32(FF))
      }
      room(FF) {
        if (this.at + FF <= this.buf.length) return;
        let jF = 2 * this.buf.length;
        for (; jF < this.at + FF;) jF *= 2;
        const pF = new Uint8Array(jF);
        pF.set(this.buf.subarray(0, this.at)), this.buf = pF, this.view = new DataView(pF.buffer)
      }
      u8(FF) {
        this.room(1), this.buf[this.at++] = FF
      }
      u16(FF) {
        this.room(2), this.view.setUint16(this.at, FF, !1), this.at += 2
      }
      u32(FF) {
        this.room(4), this.view.setUint32(this.at, FF, !1), this.at += 4
      }
    }
  },
  56010: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      joinRoom: () => qF,
      leaveHeldSeat: () => yF,
      resumeRoom: () => iF
    });
    var HF = pF(147),
      oF = pF(1335),
      vF = pF(7786),
      WF = pF(43390),
      tF = pF(6064),
      KF = pF(38599),
      zF = pF(43530);
    const CF = Uint8Array.of(13, ...(0, WF.g)(HF.f));
    async function qF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await gF(FF, jF, pF)
      } catch (oF) {
        var HF;
        const vF = await (null === (HF = jF.optionsAfterRefusal) || void 0 === HF ? void 0 : HF.call(jF, oF));
        if (!vF) throw oF;
        return gF(FF, {
          ...jF,
          joinOptions: vF
        }, {
          ...pF,
          early: void 0
        })
      }
    }
    async function gF(FF, jF, pF) {
      var HF;
      const {
        signal: vF
      } = pF, WF = () => (0, zF.k)(jF.endpoint, jF.roomName, jF.joinOptions, pF), {
        early: tF
      } = pF, KF = tF ? null !== (HF = await tF.take(vF)) && void 0 !== HF ? HF : await tF.reserveInstead(WF, vF) : await WF();
      return (0, oF.x)(vF), ZF(FF, jF.endpoint, KF, pF, !1)
    }
    async function iF(FF, jF, pF, HF) {
      let vF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const WF = await (0, zF.h)(jF, pF, HF, vF);
      return (0, oF.x)(vF.signal), ZF(FF, jF, WF, vF, !0)
    }

    function lF(FF, jF, pF) {
      const HF = (0, zF.o)(FF, jF);
      return pF.createSocket ? pF.createSocket(HF) : new WebSocket(HF)
    }

    function sF(FF, jF, pF) {
      var HF;
      let oF = !1;
      return (null !== (HF = FF.setTimer) && void 0 !== HF ? HF : (FF, jF) => {
        setTimeout(FF, jF)
      })((() => {
        oF || jF()
      }), pF), () => {
        oF = !0
      }
    }
    async function ZF(FF, jF, pF, HF, WF) {
      const {
        signal: zF
      } = HF, qF = lF(jF, pF, HF);
      let gF = !1,
        iF = null,
        ZF = null;
      const yF = [];
      let JF = !1,
        RF = !1;
      const DF = FF => {
        var jF;
        RF = !0, null === (jF = ZF) || void 0 === jF || jF.reject(new KF.b("the room socket closed before the resume", "closed", FF.code))
      };
      WF && qF.addEventListener("close", DF);
      const hF = (FF, jF) => {
          var pF;
          if (FF === (WF ? tF.B.Resumed : tF.B.Activated)) JF = !0, null === (pF = ZF) || void 0 === pF || pF.resolve();
          else if (!WF || FF !== tF.B.ResumeRefused && FF !== tF.B.Activated)
            if (FF === tF.B.Error) {
              var HF;
              null === (HF = ZF) || void 0 === HF || HF.reject(new KF.b(`the room refused the join (code ${jF})`, "roomError", jF))
            } else {
              var oF;
              null === (oF = ZF) || void 0 === oF || oF.reject(new KF.b("the room socket closed before the join", "closed", jF, null, gF))
            }
          else {
            var vF;
            null === (vF = ZF) || void 0 === vF || vF.reject(new KF.n("the core refused the resume: it held no game"))
          }
        },
        bF = FF.onConnection(((FF, jF, pF) => {
          null === iF ? yF.push([FF, jF, pF]) : FF === iF && hF(jF, pF)
        })),
        OF = FF.attachSocket(qF);
      if (null === OF) throw bF(), new KF.b("the core could not take the room socket", "attach");
      var YF;
      (iF = OF, WF) && (null === (YF = HF.onAttached) || void 0 === YF || YF.call(HF));
      const XF = WF ? null : new vF.c((() => {
        var jF, pF;
        null === (jF = FF.flushNet) || void 0 === jF || jF.call(FF), null === (pF = ZF) || void 0 === pF || pF.reject(new vF.e(gF ? "socket" : "socket_unopened"))
      }));
      qF.addEventListener("open", (() => {
        gF = !0, null === XF || void 0 === XF || XF.socketOpened()
      }), {
        once: !0
      });
      let QF = !1;
      const mF = () => {
        if (QF) return;
        if (QF = !0, bF(), WF && (qF.removeEventListener("close", DF), !JF && !(null !== zF && void 0 !== zF && zF.aborted && (0, oF.g)(zF) instanceof KF.p))) return void(RF || FF.closeSocket(OF));
        JF && FF.leaveRoom(OF) || FF.sendRaw(OF, KF.i) ? sF(HF, (() => {
          FF.closeSocket(OF)
        }), KF.c) : FF.closeSocket(OF)
      };
      try {
        await new Promise(((jF, pF) => {
          const HF = () => {
            var jF;
            WF && (null === (jF = FF.flushNet) || void 0 === jF || jF.call(FF));
            pF((0, oF.g)(zF))
          };
          null === zF || void 0 === zF || zF.addEventListener("abort", HF, {
            once: !0
          }), ZF = {
            resolve: () => {
              null === zF || void 0 === zF || zF.removeEventListener("abort", HF), jF()
            },
            reject: FF => {
              null === zF || void 0 === zF || zF.removeEventListener("abort", HF), pF(FF)
            }
          };
          for (const [FF, oF, vF] of yF.splice(0)) FF === iF && hF(oF, vF)
        })), null === XF || void 0 === XF || XF.answered()
      } catch (IF) {
        throw mF(), IF
      } finally {
        null === XF || void 0 === XF || XF.stop()
      }
      WF && qF.removeEventListener("close", DF);
      return {
        conn: OF,
        seat: pF,
        leave: mF,
        detach: () => {
          QF = !0, bF()
        },
        endJoinAd: () => !QF && FF.sendRaw(OF, CF)
      }
    }
    async function yF(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const oF = lF(FF, await (0, zF.h)(FF, jF, pF, HF), HF);
        oF.binaryType = "arraybuffer", await new Promise((FF => {
          const jF = sF(HF, (() => {
            oF.close(), FF()
          }), KF.c);
          oF.addEventListener("open", (() => {
            oF.send(KF.i)
          })), oF.addEventListener("close", (() => {
            jF(), FF()
          }))
        }))
      } catch (oF) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", oF)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);