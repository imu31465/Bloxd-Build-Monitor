export const id = 79;
export const ids = [79];
export const modules = {
  45159: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => fP,
      i: () => IP
    });
    const AP = new TextDecoder;

    function fP(PP) {
      const JP = new sP(PP),
        RP = JP.value();
      if (JP.at !== PP.length) throw new Error(`msgpack: ${PP.length-JP.at} bytes after the value`);
      return RP
    }
    class sP {
      constructor(PP) {
        this.bytes = PP, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(PP.buffer, PP.byteOffset, PP.byteLength)
      }
      value() {
        const PP = this.u8();
        if (PP <= 127) return PP;
        if (PP >= 224) return PP - 256;
        if (PP >= 128 && PP <= 143) return this.map(15 & PP);
        if (PP >= 144 && PP <= 159) return this.array(15 & PP);
        if (PP >= 160 && PP <= 191) return this.str(31 & PP);
        switch (PP) {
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
            throw new Error(`msgpack: unknown byte 0x${PP.toString(16)} at ${this.at-1}`)
        }
      }
      take(PP) {
        const JP = this.at;
        if (JP + PP > this.bytes.length) throw new Error(`msgpack: ${PP} bytes past the end at ${JP}`);
        return this.at = JP + PP, JP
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
      int64(PP) {
        const JP = this.take(8);
        return PP ? this.view.getBigInt64(JP, !1) : this.view.getBigUint64(JP, !1)
      }
      str(PP) {
        const JP = this.take(PP),
          RP = this.bytes;
        if (PP < 16) {
          let fP = "";
          for (let sP = JP; sP < JP + PP; sP++) {
            const SP = RP[sP];
            if (SP >= 128) return AP.decode(RP.subarray(JP, JP + PP));
            fP += String.fromCharCode(SP)
          }
          return fP
        }
        return AP.decode(RP.subarray(JP, JP + PP))
      }
      bin(PP) {
        const JP = this.take(PP);
        return this.bytes.subarray(JP, JP + PP)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(PP) {
        this.enter();
        const JP = [];
        for (let RP = 0; RP < PP; RP++) JP.push(this.value());
        return this.depth--, JP
      }
      map(PP) {
        this.enter();
        const JP = {};
        for (let RP = 0; RP < PP; RP++) {
          const PP = this.value(),
            RP = this.value();
          JP["__proto__" === PP ? "__proto_" : String(PP)] = RP
        }
        return this.depth--, JP
      }
      ext(PP) {
        const JP = this.view.getInt8(this.take(1)),
          RP = this.take(PP);
        if (0 !== JP) {
          if (-1 === JP) {
            if (1 === PP) return new Date(NaN);
            if (4 === PP) return new Date(1e3 * this.view.getUint32(RP, !1));
            if (8 === PP) {
              const PP = this.view.getUint32(RP, !1),
                JP = PP >>> 2,
                AP = 4294967296 * (3 & PP) + this.view.getUint32(RP + 4, !1);
              return new Date(1e3 * AP + JP / 1e6)
            }
            if (12 === PP) {
              const PP = this.view.getUint32(RP, !1),
                JP = 4294967296 * this.view.getInt32(RP + 4, !1) + this.view.getUint32(RP + 8, !1);
              return new Date(1e3 * JP + PP / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${JP} of ${PP} bytes`)
        }
      }
    }
    const SP = new TextEncoder,
      GP = -(2n ** 63n),
      lP = 2n ** 63n - 1n,
      wP = 2n ** 64n - 1n;

    function IP(PP) {
      const JP = new gP;
      return JP.value(PP, 0), JP.bytes()
    }
    class gP {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(PP, JP) {
        if (JP > 512) throw new Error("msgpack: nested too deep");
        switch (typeof PP) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(PP ? 195 : 194);
          case "number":
            return void this.number(PP);
          case "bigint":
            return void this.bigint(PP);
          case "string":
            return void this.string(PP);
          case "object":
            if (null === PP) this.u8(192);
            else if (PP instanceof Uint8Array) this.head(PP.length, 196, -1, 197, 198), this.room(PP.length), this.buf.set(PP, this.at), this.at += PP.length;
            else if (Array.isArray(PP)) {
              this.head(PP.length, 220, 144, 220, 221);
              for (const RP of PP) this.value(RP, JP + 1)
            } else {
              var RP, AP;
              if (Object.getPrototypeOf(PP) !== Object.prototype && null !== Object.getPrototypeOf(PP)) throw new Error(`msgpack: can't encode a ${null!==(RP=null===(AP=PP.constructor)||void 0===AP?void 0:AP.name)&&void 0!==RP?RP:"object"}`);
              {
                const RP = Object.keys(PP);
                this.head(RP.length, 222, 128, 222, 223);
                for (const AP of RP) this.string(AP), this.value(PP[AP], JP + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof PP)
        }
      }
      number(PP) {
        Number.isInteger(PP) && PP >= -2147483648 && PP <= 4294967295 ? PP >= 0 ? PP < 128 ? this.u8(PP) : PP < 256 ? (this.u8(204), this.u8(PP)) : PP < 65536 ? (this.u8(205), this.u16(PP)) : (this.u8(206), this.u32(PP)) : PP >= -32 ? this.u8(PP + 256) : PP >= -128 ? (this.u8(208), this.u8(PP + 256)) : PP >= -32768 ? (this.u8(209), this.u16(PP + 65536)) : (this.u8(210), this.u32(PP >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, PP, !1), this.at += 8)
      }
      bigint(PP) {
        const JP = PP >= GP && PP <= lP;
        if (!JP && (PP < 0n || PP > wP)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(JP ? 211 : 207), this.room(8), JP ? this.view.setBigInt64(this.at, PP, !1) : this.view.setBigUint64(this.at, PP, !1), this.at += 8
      }
      string(PP) {
        const JP = SP.encode(PP);
        this.head(JP.length, 217, 160, 218, 219), this.room(JP.length), this.buf.set(JP, this.at), this.at += JP.length
      }
      head(PP, JP, RP, AP, fP) {
        RP >= 0 && PP < (160 === RP ? 32 : 16) ? this.u8(RP | PP) : JP !== AP && PP < 256 ? (this.u8(JP), this.u8(PP)) : PP < 65536 ? (this.u8(AP), this.u16(PP)) : (this.u8(fP), this.u32(PP))
      }
      room(PP) {
        if (this.at + PP <= this.buf.length) return;
        let JP = 2 * this.buf.length;
        for (; JP < this.at + PP;) JP *= 2;
        const RP = new Uint8Array(JP);
        RP.set(this.buf.subarray(0, this.at)), this.buf = RP, this.view = new DataView(RP.buffer)
      }
      u8(PP) {
        this.room(1), this.buf[this.at++] = PP
      }
      u16(PP) {
        this.room(2), this.view.setUint16(this.at, PP, !1), this.at += 2
      }
      u32(PP) {
        this.room(4), this.view.setUint32(this.at, PP, !1), this.at += 4
      }
    }
  },
  58603: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      joinRoom: () => gP,
      leaveHeldSeat: () => xP,
      resumeRoom: () => vP
    });
    var AP = RP(756),
      fP = RP(1471),
      sP = RP(8550),
      SP = RP(45159),
      GP = RP(6846),
      lP = RP(39790),
      wP = RP(45275);
    const IP = Uint8Array.of(13, ...(0, SP.i)(AP.h));
    async function gP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await jP(PP, JP, RP)
      } catch (fP) {
        var AP;
        const sP = await (null === (AP = JP.optionsAfterRefusal) || void 0 === AP ? void 0 : AP.call(JP, fP));
        if (!sP) throw fP;
        return jP(PP, {
          ...JP,
          joinOptions: sP
        }, {
          ...RP,
          early: void 0
        })
      }
    }
    async function jP(PP, JP, RP) {
      var AP;
      const {
        signal: sP
      } = RP, SP = () => (0, wP.e)(JP.endpoint, JP.roomName, JP.joinOptions, RP), {
        early: GP
      } = RP, lP = GP ? null !== (AP = await GP.take(sP)) && void 0 !== AP ? AP : await GP.reserveInstead(SP, sP) : await SP();
      return (0, fP.u)(sP), pP(PP, JP.endpoint, lP, RP, !1)
    }
    async function vP(PP, JP, RP, AP) {
      let sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const SP = await (0, wP.d)(JP, RP, AP, sP);
      return (0, fP.u)(sP.signal), pP(PP, JP, SP, sP, !0)
    }

    function yP(PP, JP, RP) {
      const AP = (0, wP.h)(PP, JP);
      return RP.createSocket ? RP.createSocket(AP) : new WebSocket(AP)
    }

    function zP(PP, JP, RP) {
      var AP;
      let fP = !1;
      return (null !== (AP = PP.setTimer) && void 0 !== AP ? AP : (PP, JP) => {
        setTimeout(PP, JP)
      })((() => {
        fP || JP()
      }), RP), () => {
        fP = !0
      }
    }
    async function pP(PP, JP, RP, AP, SP) {
      const {
        signal: wP
      } = AP, gP = yP(JP, RP, AP);
      let jP = !1,
        vP = null,
        pP = null;
      const xP = [];
      let LP = !1,
        HP = !1;
      const ZP = PP => {
        var JP;
        HP = !0, null === (JP = pP) || void 0 === JP || JP.reject(new lP.d("the room socket closed before the resume", "closed", PP.code))
      };
      SP && gP.addEventListener("close", ZP);
      const nP = (PP, JP) => {
          var RP;
          if (PP === (SP ? GP.z.Resumed : GP.z.Activated)) LP = !0, null === (RP = pP) || void 0 === RP || RP.resolve();
          else if (!SP || PP !== GP.z.ResumeRefused && PP !== GP.z.Activated)
            if (PP === GP.z.Error) {
              var AP;
              null === (AP = pP) || void 0 === AP || AP.reject(new lP.d(`the room refused the join (code ${JP})`, "roomError", JP))
            } else {
              var fP;
              null === (fP = pP) || void 0 === fP || fP.reject(new lP.d("the room socket closed before the join", "closed", JP, null, jP))
            }
          else {
            var sP;
            null === (sP = pP) || void 0 === sP || sP.reject(new lP.o("the core refused the resume: it held no game"))
          }
        },
        DP = PP.onConnection(((PP, JP, RP) => {
          null === vP ? xP.push([PP, JP, RP]) : PP === vP && nP(JP, RP)
        })),
        TP = PP.attachSocket(gP);
      if (null === TP) throw DP(), new lP.d("the core could not take the room socket", "attach");
      var hP;
      (vP = TP, SP) && (null === (hP = AP.onAttached) || void 0 === hP || hP.call(AP));
      const aP = SP ? null : new sP.c((() => {
        var JP, RP;
        null === (JP = PP.flushNet) || void 0 === JP || JP.call(PP), null === (RP = pP) || void 0 === RP || RP.reject(new sP.e(jP ? "socket" : "socket_unopened"))
      }));
      gP.addEventListener("open", (() => {
        jP = !0, null === aP || void 0 === aP || aP.socketOpened()
      }), {
        once: !0
      });
      let YP = !1;
      const iP = () => {
        if (YP) return;
        if (YP = !0, DP(), SP && (gP.removeEventListener("close", ZP), !LP && !(null !== wP && void 0 !== wP && wP.aborted && (0, fP.f)(wP) instanceof lP.q))) return void(HP || PP.closeSocket(TP));
        LP && PP.leaveRoom(TP) || PP.sendRaw(TP, lP.j) ? zP(AP, (() => {
          PP.closeSocket(TP)
        }), lP.e) : PP.closeSocket(TP)
      };
      try {
        await new Promise(((JP, RP) => {
          const AP = () => {
            var JP;
            SP && (null === (JP = PP.flushNet) || void 0 === JP || JP.call(PP));
            RP((0, fP.f)(wP))
          };
          null === wP || void 0 === wP || wP.addEventListener("abort", AP, {
            once: !0
          }), pP = {
            resolve: () => {
              null === wP || void 0 === wP || wP.removeEventListener("abort", AP), JP()
            },
            reject: PP => {
              null === wP || void 0 === wP || wP.removeEventListener("abort", AP), RP(PP)
            }
          };
          for (const [PP, fP, sP] of xP.splice(0)) PP === vP && nP(fP, sP)
        })), null === aP || void 0 === aP || aP.answered()
      } catch (WP) {
        throw iP(), WP
      } finally {
        null === aP || void 0 === aP || aP.stop()
      }
      SP && gP.removeEventListener("close", ZP);
      return {
        conn: TP,
        seat: RP,
        leave: iP,
        detach: () => {
          YP = !0, DP()
        },
        endJoinAd: () => !YP && PP.sendRaw(TP, IP)
      }
    }
    async function xP(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const fP = yP(PP, await (0, wP.d)(PP, JP, RP, AP), AP);
        fP.binaryType = "arraybuffer", await new Promise((PP => {
          const JP = zP(AP, (() => {
            fP.close(), PP()
          }), lP.e);
          fP.addEventListener("open", (() => {
            fP.send(lP.j)
          })), fP.addEventListener("close", (() => {
            JP(), PP()
          }))
        }))
      } catch (fP) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", fP)
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);