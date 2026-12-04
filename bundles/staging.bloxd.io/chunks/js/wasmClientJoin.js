export const id = 77;
export const ids = [77];
export const modules = {
  44060: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => sF,
      g: () => rF
    });
    const KF = new TextDecoder;

    function sF(FF) {
      const cF = new AF(FF),
        IF = cF.value();
      if (cF.at !== FF.length) throw new Error(`msgpack: ${FF.length-cF.at} bytes after the value`);
      return IF
    }
    class AF {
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
        const cF = this.at;
        if (cF + FF > this.bytes.length) throw new Error(`msgpack: ${FF} bytes past the end at ${cF}`);
        return this.at = cF + FF, cF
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
        const cF = this.take(8);
        return FF ? this.view.getBigInt64(cF, !1) : this.view.getBigUint64(cF, !1)
      }
      str(FF) {
        const cF = this.take(FF),
          IF = this.bytes;
        if (FF < 16) {
          let sF = "";
          for (let AF = cF; AF < cF + FF; AF++) {
            const uF = IF[AF];
            if (uF >= 128) return KF.decode(IF.subarray(cF, cF + FF));
            sF += String.fromCharCode(uF)
          }
          return sF
        }
        return KF.decode(IF.subarray(cF, cF + FF))
      }
      bin(FF) {
        const cF = this.take(FF);
        return this.bytes.subarray(cF, cF + FF)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(FF) {
        this.enter();
        const cF = [];
        for (let IF = 0; IF < FF; IF++) cF.push(this.value());
        return this.depth--, cF
      }
      map(FF) {
        this.enter();
        const cF = {};
        for (let IF = 0; IF < FF; IF++) {
          const FF = this.value(),
            IF = this.value();
          cF["__proto__" === FF ? "__proto_" : String(FF)] = IF
        }
        return this.depth--, cF
      }
      ext(FF) {
        const cF = this.view.getInt8(this.take(1)),
          IF = this.take(FF);
        if (0 !== cF) {
          if (-1 === cF) {
            if (1 === FF) return new Date(NaN);
            if (4 === FF) return new Date(1e3 * this.view.getUint32(IF, !1));
            if (8 === FF) {
              const FF = this.view.getUint32(IF, !1),
                cF = FF >>> 2,
                KF = 4294967296 * (3 & FF) + this.view.getUint32(IF + 4, !1);
              return new Date(1e3 * KF + cF / 1e6)
            }
            if (12 === FF) {
              const FF = this.view.getUint32(IF, !1),
                cF = 4294967296 * this.view.getInt32(IF + 4, !1) + this.view.getUint32(IF + 8, !1);
              return new Date(1e3 * cF + FF / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${cF} of ${FF} bytes`)
        }
      }
    }
    const uF = new TextEncoder,
      iF = -(2n ** 63n),
      bF = 2n ** 63n - 1n,
      oF = 2n ** 64n - 1n;

    function rF(FF) {
      const cF = new GF;
      return cF.value(FF, 0), cF.bytes()
    }
    class GF {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(FF, cF) {
        if (cF > 512) throw new Error("msgpack: nested too deep");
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
              for (const IF of FF) this.value(IF, cF + 1)
            } else {
              var IF, KF;
              if (Object.getPrototypeOf(FF) !== Object.prototype && null !== Object.getPrototypeOf(FF)) throw new Error(`msgpack: can't encode a ${null!==(IF=null===(KF=FF.constructor)||void 0===KF?void 0:KF.name)&&void 0!==IF?IF:"object"}`);
              {
                const IF = Object.keys(FF);
                this.head(IF.length, 222, 128, 222, 223);
                for (const KF of IF) this.string(KF), this.value(FF[KF], cF + 1)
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
        const cF = FF >= iF && FF <= bF;
        if (!cF && (FF < 0n || FF > oF)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(cF ? 211 : 207), this.room(8), cF ? this.view.setBigInt64(this.at, FF, !1) : this.view.setBigUint64(this.at, FF, !1), this.at += 8
      }
      string(FF) {
        const cF = uF.encode(FF);
        this.head(cF.length, 217, 160, 218, 219), this.room(cF.length), this.buf.set(cF, this.at), this.at += cF.length
      }
      head(FF, cF, IF, KF, sF) {
        IF >= 0 && FF < (160 === IF ? 32 : 16) ? this.u8(IF | FF) : cF !== KF && FF < 256 ? (this.u8(cF), this.u8(FF)) : FF < 65536 ? (this.u8(KF), this.u16(FF)) : (this.u8(sF), this.u32(FF))
      }
      room(FF) {
        if (this.at + FF <= this.buf.length) return;
        let cF = 2 * this.buf.length;
        for (; cF < this.at + FF;) cF *= 2;
        const IF = new Uint8Array(cF);
        IF.set(this.buf.subarray(0, this.at)), this.buf = IF, this.view = new DataView(IF.buffer)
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
  57417: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      joinRoom: () => GF,
      leaveHeldSeat: () => JF,
      resumeRoom: () => QF
    });
    var KF = IF(727),
      sF = IF(1413),
      AF = IF(8304),
      uF = IF(44060),
      iF = IF(6506),
      bF = IF(39094),
      oF = IF(44186);
    const rF = Uint8Array.of(13, ...(0, uF.g)(KF.e));
    async function GF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await kF(FF, cF, IF)
      } catch (sF) {
        var KF;
        const AF = await (null === (KF = cF.optionsAfterRefusal) || void 0 === KF ? void 0 : KF.call(cF, sF));
        if (!AF) throw sF;
        return kF(FF, {
          ...cF,
          joinOptions: AF
        }, {
          ...IF,
          early: void 0
        })
      }
    }
    async function kF(FF, cF, IF) {
      var KF;
      const {
        signal: AF
      } = IF, uF = () => (0, oF.f)(cF.endpoint, cF.roomName, cF.joinOptions, IF), {
        early: iF
      } = IF, bF = iF ? null !== (KF = await iF.take(AF)) && void 0 !== KF ? KF : await iF.reserveInstead(uF, AF) : await uF();
      return (0, sF.y)(AF), BF(FF, cF.endpoint, bF, IF, !1)
    }
    async function QF(FF, cF, IF, KF) {
      let AF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const uF = await (0, oF.e)(cF, IF, KF, AF);
      return (0, sF.y)(AF.signal), BF(FF, cF, uF, AF, !0)
    }

    function YF(FF, cF, IF) {
      const KF = (0, oF.i)(FF, cF);
      return IF.createSocket ? IF.createSocket(KF) : new WebSocket(KF)
    }

    function zF(FF, cF, IF) {
      var KF;
      let sF = !1;
      return (null !== (KF = FF.setTimer) && void 0 !== KF ? KF : (FF, cF) => {
        setTimeout(FF, cF)
      })((() => {
        sF || cF()
      }), IF), () => {
        sF = !0
      }
    }
    async function BF(FF, cF, IF, KF, uF) {
      const {
        signal: oF
      } = KF, GF = YF(cF, IF, KF);
      let kF = !1,
        QF = null,
        BF = null;
      const JF = [];
      let SF = !1,
        VF = !1;
      const tF = FF => {
        var cF;
        VF = !0, null === (cF = BF) || void 0 === cF || cF.reject(new bF.d("the room socket closed before the resume", "closed", FF.code))
      };
      uF && GF.addEventListener("close", tF);
      const RF = (FF, cF) => {
          var IF;
          if (FF === (uF ? iF.E.Resumed : iF.E.Activated)) SF = !0, null === (IF = BF) || void 0 === IF || IF.resolve();
          else if (!uF || FF !== iF.E.ResumeRefused && FF !== iF.E.Activated)
            if (FF === iF.E.Error) {
              var KF;
              null === (KF = BF) || void 0 === KF || KF.reject(new bF.d(`the room refused the join (code ${cF})`, "roomError", cF))
            } else {
              var sF;
              null === (sF = BF) || void 0 === sF || sF.reject(new bF.d("the room socket closed before the join", "closed", cF, null, kF))
            }
          else {
            var AF;
            null === (AF = BF) || void 0 === AF || AF.reject(new bF.r("the core refused the resume: it held no game"))
          }
        },
        pF = FF.onConnection(((FF, cF, IF) => {
          null === QF ? JF.push([FF, cF, IF]) : FF === QF && RF(cF, IF)
        })),
        fF = FF.attachSocket(GF);
      if (null === fF) throw pF(), new bF.d("the core could not take the room socket", "attach");
      var MF;
      (QF = fF, uF) && (null === (MF = KF.onAttached) || void 0 === MF || MF.call(KF));
      const eF = uF ? null : new AF.d((() => {
        var cF, IF;
        null === (cF = FF.flushNet) || void 0 === cF || cF.call(FF), null === (IF = BF) || void 0 === IF || IF.reject(new AF.g(kF ? "socket" : "socket_unopened"))
      }));
      GF.addEventListener("open", (() => {
        kF = !0, null === eF || void 0 === eF || eF.socketOpened()
      }), {
        once: !0
      });
      let DF = !1;
      const LF = () => {
        if (DF) return;
        if (DF = !0, pF(), uF && (GF.removeEventListener("close", tF), !SF && !(null !== oF && void 0 !== oF && oF.aborted && (0, sF.g)(oF) instanceof bF.u))) return void(VF || FF.closeSocket(fF));
        SF && FF.leaveRoom(fF) || FF.sendRaw(fF, bF.m) ? zF(KF, (() => {
          FF.closeSocket(fF)
        }), bF.e) : FF.closeSocket(fF)
      };
      try {
        await new Promise(((cF, IF) => {
          const KF = () => {
            var cF;
            uF && (null === (cF = FF.flushNet) || void 0 === cF || cF.call(FF));
            IF((0, sF.g)(oF))
          };
          null === oF || void 0 === oF || oF.addEventListener("abort", KF, {
            once: !0
          }), BF = {
            resolve: () => {
              null === oF || void 0 === oF || oF.removeEventListener("abort", KF), cF()
            },
            reject: FF => {
              null === oF || void 0 === oF || oF.removeEventListener("abort", KF), IF(FF)
            }
          };
          for (const [FF, sF, AF] of JF.splice(0)) FF === QF && RF(sF, AF)
        })), null === eF || void 0 === eF || eF.answered()
      } catch (CF) {
        throw LF(), CF
      } finally {
        null === eF || void 0 === eF || eF.stop()
      }
      uF && GF.removeEventListener("close", tF);
      return {
        conn: fF,
        seat: IF,
        leave: LF,
        detach: () => {
          DF = !0, pF()
        },
        endJoinAd: () => !DF && FF.sendRaw(fF, rF)
      }
    }
    async function JF(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const sF = YF(FF, await (0, oF.e)(FF, cF, IF, KF), KF);
        sF.binaryType = "arraybuffer", await new Promise((FF => {
          const cF = zF(KF, (() => {
            sF.close(), FF()
          }), bF.e);
          sF.addEventListener("open", (() => {
            sF.send(bF.m)
          })), sF.addEventListener("close", (() => {
            cF(), FF()
          }))
        }))
      } catch (sF) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", sF)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);