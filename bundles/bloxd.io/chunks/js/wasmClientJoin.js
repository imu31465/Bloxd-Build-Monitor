export const id = 70;
export const ids = [70];
export const modules = {
  42603: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => aX,
      i: () => cX
    });
    const fX = new TextDecoder;

    function aX(XX) {
      const RX = new nX(XX),
        CX = RX.value();
      if (RX.at !== XX.length) throw new Error(`msgpack: ${XX.length-RX.at} bytes after the value`);
      return CX
    }
    class nX {
      constructor(XX) {
        this.bytes = XX, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(XX.buffer, XX.byteOffset, XX.byteLength)
      }
      value() {
        const XX = this.u8();
        if (XX <= 127) return XX;
        if (XX >= 224) return XX - 256;
        if (XX >= 128 && XX <= 143) return this.map(15 & XX);
        if (XX >= 144 && XX <= 159) return this.array(15 & XX);
        if (XX >= 160 && XX <= 191) return this.str(31 & XX);
        switch (XX) {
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
            throw new Error(`msgpack: unknown byte 0x${XX.toString(16)} at ${this.at-1}`)
        }
      }
      take(XX) {
        const RX = this.at;
        if (RX + XX > this.bytes.length) throw new Error(`msgpack: ${XX} bytes past the end at ${RX}`);
        return this.at = RX + XX, RX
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
      int64(XX) {
        const RX = this.take(8);
        return XX ? this.view.getBigInt64(RX, !1) : this.view.getBigUint64(RX, !1)
      }
      str(XX) {
        const RX = this.take(XX),
          CX = this.bytes;
        if (XX < 16) {
          let aX = "";
          for (let nX = RX; nX < RX + XX; nX++) {
            const AX = CX[nX];
            if (AX >= 128) return fX.decode(CX.subarray(RX, RX + XX));
            aX += String.fromCharCode(AX)
          }
          return aX
        }
        return fX.decode(CX.subarray(RX, RX + XX))
      }
      bin(XX) {
        const RX = this.take(XX);
        return this.bytes.subarray(RX, RX + XX)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(XX) {
        this.enter();
        const RX = [];
        for (let CX = 0; CX < XX; CX++) RX.push(this.value());
        return this.depth--, RX
      }
      map(XX) {
        this.enter();
        const RX = {};
        for (let CX = 0; CX < XX; CX++) {
          const XX = this.value(),
            CX = this.value();
          RX["__proto__" === XX ? "__proto_" : String(XX)] = CX
        }
        return this.depth--, RX
      }
      ext(XX) {
        const RX = this.view.getInt8(this.take(1)),
          CX = this.take(XX);
        if (0 !== RX) {
          if (-1 === RX) {
            if (1 === XX) return new Date(NaN);
            if (4 === XX) return new Date(1e3 * this.view.getUint32(CX, !1));
            if (8 === XX) {
              const XX = this.view.getUint32(CX, !1),
                RX = XX >>> 2,
                fX = 4294967296 * (3 & XX) + this.view.getUint32(CX + 4, !1);
              return new Date(1e3 * fX + RX / 1e6)
            }
            if (12 === XX) {
              const XX = this.view.getUint32(CX, !1),
                RX = 4294967296 * this.view.getInt32(CX + 4, !1) + this.view.getUint32(CX + 8, !1);
              return new Date(1e3 * RX + XX / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${RX} of ${XX} bytes`)
        }
      }
    }
    const AX = new TextEncoder,
      oX = -(2n ** 63n),
      iX = 2n ** 63n - 1n,
      LX = 2n ** 64n - 1n;

    function cX(XX) {
      const RX = new dX;
      return RX.value(XX, 0), RX.bytes()
    }
    class dX {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(XX, RX) {
        if (RX > 512) throw new Error("msgpack: nested too deep");
        switch (typeof XX) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(XX ? 195 : 194);
          case "number":
            return void this.number(XX);
          case "bigint":
            return void this.bigint(XX);
          case "string":
            return void this.string(XX);
          case "object":
            if (null === XX) this.u8(192);
            else if (XX instanceof Uint8Array) this.head(XX.length, 196, -1, 197, 198), this.room(XX.length), this.buf.set(XX, this.at), this.at += XX.length;
            else if (Array.isArray(XX)) {
              this.head(XX.length, 220, 144, 220, 221);
              for (const CX of XX) this.value(CX, RX + 1)
            } else {
              var CX, fX;
              if (Object.getPrototypeOf(XX) !== Object.prototype && null !== Object.getPrototypeOf(XX)) throw new Error(`msgpack: can't encode a ${null!==(CX=null===(fX=XX.constructor)||void 0===fX?void 0:fX.name)&&void 0!==CX?CX:"object"}`);
              {
                const CX = Object.keys(XX);
                this.head(CX.length, 222, 128, 222, 223);
                for (const fX of CX) this.string(fX), this.value(XX[fX], RX + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof XX)
        }
      }
      number(XX) {
        Number.isInteger(XX) && XX >= -2147483648 && XX <= 4294967295 ? XX >= 0 ? XX < 128 ? this.u8(XX) : XX < 256 ? (this.u8(204), this.u8(XX)) : XX < 65536 ? (this.u8(205), this.u16(XX)) : (this.u8(206), this.u32(XX)) : XX >= -32 ? this.u8(XX + 256) : XX >= -128 ? (this.u8(208), this.u8(XX + 256)) : XX >= -32768 ? (this.u8(209), this.u16(XX + 65536)) : (this.u8(210), this.u32(XX >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, XX, !1), this.at += 8)
      }
      bigint(XX) {
        const RX = XX >= oX && XX <= iX;
        if (!RX && (XX < 0n || XX > LX)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(RX ? 211 : 207), this.room(8), RX ? this.view.setBigInt64(this.at, XX, !1) : this.view.setBigUint64(this.at, XX, !1), this.at += 8
      }
      string(XX) {
        const RX = AX.encode(XX);
        this.head(RX.length, 217, 160, 218, 219), this.room(RX.length), this.buf.set(RX, this.at), this.at += RX.length
      }
      head(XX, RX, CX, fX, aX) {
        CX >= 0 && XX < (160 === CX ? 32 : 16) ? this.u8(CX | XX) : RX !== fX && XX < 256 ? (this.u8(RX), this.u8(XX)) : XX < 65536 ? (this.u8(fX), this.u16(XX)) : (this.u8(aX), this.u32(XX))
      }
      room(XX) {
        if (this.at + XX <= this.buf.length) return;
        let RX = 2 * this.buf.length;
        for (; RX < this.at + XX;) RX *= 2;
        const CX = new Uint8Array(RX);
        CX.set(this.buf.subarray(0, this.at)), this.buf = CX, this.view = new DataView(CX.buffer)
      }
      u8(XX) {
        this.room(1), this.buf[this.at++] = XX
      }
      u16(XX) {
        this.room(2), this.view.setUint16(this.at, XX, !1), this.at += 2
      }
      u32(XX) {
        this.room(4), this.view.setUint32(this.at, XX, !1), this.at += 4
      }
    }
  },
  55040: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      joinRoom: () => dX,
      leaveHeldSeat: () => bX,
      resumeRoom: () => PX
    });
    var fX = CX(177),
      aX = CX(1298),
      nX = CX(38010),
      AX = CX(42603),
      oX = CX(5536),
      iX = CX(42793),
      LX = CX(42938);
    const cX = Uint8Array.of(13, ...(0, AX.i)(fX.i));
    async function dX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await hX(XX, RX, CX)
      } catch (aX) {
        var fX;
        const nX = await (null === (fX = RX.optionsAfterRefusal) || void 0 === fX ? void 0 : fX.call(RX, aX));
        if (!nX) throw aX;
        return hX(XX, {
          ...RX,
          joinOptions: nX
        }, {
          ...CX,
          early: void 0
        })
      }
    }
    async function hX(XX, RX, CX) {
      var fX;
      const {
        signal: nX
      } = CX, AX = () => (0, LX.h)(RX.endpoint, RX.roomName, RX.joinOptions, CX), {
        early: oX
      } = CX, iX = oX ? null !== (fX = await oX.take(nX)) && void 0 !== fX ? fX : await oX.reserveInstead(AX, nX) : await AX();
      return (0, aX.s)(nX), eX(XX, RX.endpoint, iX, CX, !1)
    }
    async function PX(XX, RX, CX, fX) {
      let nX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const AX = await (0, LX.d)(RX, CX, fX, nX);
      return (0, aX.s)(nX.signal), eX(XX, RX, AX, nX, !0)
    }

    function GX(XX, RX, CX) {
      const fX = (0, LX.l)(XX, RX);
      return CX.createSocket ? CX.createSocket(fX) : new WebSocket(fX)
    }

    function NX(XX, RX, CX) {
      var fX;
      let aX = !1;
      return (null !== (fX = XX.setTimer) && void 0 !== fX ? fX : (XX, RX) => {
        setTimeout(XX, RX)
      })((() => {
        aX || RX()
      }), CX), () => {
        aX = !0
      }
    }
    async function eX(XX, RX, CX, fX, AX) {
      const {
        signal: LX
      } = fX, dX = GX(RX, CX, fX);
      let hX = !1,
        PX = null,
        eX = null;
      const bX = [];
      let QX = !1,
        TX = !1;
      const uX = XX => {
        var RX;
        TX = !0, null === (RX = eX) || void 0 === RX || RX.reject(new iX.e("the room socket closed before the resume", "closed", XX.code))
      };
      AX && dX.addEventListener("close", uX);
      const jX = (XX, RX) => {
          var CX;
          if (XX === (AX ? oX.G.Resumed : oX.G.Activated)) QX = !0, null === (CX = eX) || void 0 === CX || CX.resolve();
          else if (!AX || XX !== oX.G.ResumeRefused && XX !== oX.G.Activated)
            if (XX === oX.G.Error) {
              var fX;
              null === (fX = eX) || void 0 === fX || fX.reject(new iX.e(`the room refused the join (code ${RX})`, "roomError", RX))
            } else {
              var aX;
              null === (aX = eX) || void 0 === aX || aX.reject(new iX.e("the room socket closed before the join", "closed", RX, null, hX))
            }
          else {
            var nX;
            null === (nX = eX) || void 0 === nX || nX.reject(new iX.p("the core refused the resume: it held no game"))
          }
        },
        SX = XX.onConnection(((XX, RX, CX) => {
          null === PX ? bX.push([XX, RX, CX]) : XX === PX && jX(RX, CX)
        })),
        zX = XX.attachSocket(dX);
      if (null === zX) throw SX(), new iX.e("the core could not take the room socket", "attach");
      var WX;
      (PX = zX, AX) && (null === (WX = fX.onAttached) || void 0 === WX || WX.call(fX));
      const ZX = AX ? null : new nX.e((() => {
        var RX, CX;
        null === (RX = XX.flushNet) || void 0 === RX || RX.call(XX), null === (CX = eX) || void 0 === CX || CX.reject(new nX.g(hX ? "socket" : "socket_unopened"))
      }));
      dX.addEventListener("open", (() => {
        hX = !0, null === ZX || void 0 === ZX || ZX.socketOpened()
      }), {
        once: !0
      });
      let JX = !1;
      const pX = () => {
        if (JX) return;
        if (JX = !0, SX(), AX && (dX.removeEventListener("close", uX), !QX && !(null !== LX && void 0 !== LX && LX.aborted && (0, aX.h)(LX) instanceof iX.s))) return void(TX || XX.closeSocket(zX));
        QX && XX.leaveRoom(zX) || XX.sendRaw(zX, iX.j) ? NX(fX, (() => {
          XX.closeSocket(zX)
        }), iX.g) : XX.closeSocket(zX)
      };
      try {
        await new Promise(((RX, CX) => {
          const fX = () => {
            var RX;
            AX && (null === (RX = XX.flushNet) || void 0 === RX || RX.call(XX));
            CX((0, aX.h)(LX))
          };
          null === LX || void 0 === LX || LX.addEventListener("abort", fX, {
            once: !0
          }), eX = {
            resolve: () => {
              null === LX || void 0 === LX || LX.removeEventListener("abort", fX), RX()
            },
            reject: XX => {
              null === LX || void 0 === LX || LX.removeEventListener("abort", fX), CX(XX)
            }
          };
          for (const [XX, aX, nX] of bX.splice(0)) XX === PX && jX(aX, nX)
        })), null === ZX || void 0 === ZX || ZX.answered()
      } catch (BX) {
        throw pX(), BX
      } finally {
        null === ZX || void 0 === ZX || ZX.stop()
      }
      AX && dX.removeEventListener("close", uX);
      return {
        conn: zX,
        seat: CX,
        leave: pX,
        detach: () => {
          JX = !0, SX()
        },
        endJoinAd: () => !JX && XX.sendRaw(zX, cX)
      }
    }
    async function bX(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const aX = GX(XX, await (0, LX.d)(XX, RX, CX, fX), fX);
        aX.binaryType = "arraybuffer", await new Promise((XX => {
          const RX = NX(fX, (() => {
            aX.close(), XX()
          }), iX.g);
          aX.addEventListener("open", (() => {
            aX.send(iX.j)
          })), aX.addEventListener("close", (() => {
            RX(), XX()
          }))
        }))
      } catch (aX) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", aX)
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);