export const id = 80;
export const ids = [80];
export const modules = {
  41871: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT,
      d: () => VT
    });
    const dT = new TextDecoder;

    function yT(TT) {
      const wT = new rT(TT),
        NT = wT.value();
      if (wT.at !== TT.length) throw new Error(`msgpack: ${TT.length-wT.at} bytes after the value`);
      return NT
    }
    class rT {
      constructor(TT) {
        this.bytes = TT, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(TT.buffer, TT.byteOffset, TT.byteLength)
      }
      value() {
        const TT = this.u8();
        if (TT <= 127) return TT;
        if (TT >= 224) return TT - 256;
        if (TT >= 128 && TT <= 143) return this.map(15 & TT);
        if (TT >= 144 && TT <= 159) return this.array(15 & TT);
        if (TT >= 160 && TT <= 191) return this.str(31 & TT);
        switch (TT) {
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
            throw new Error(`msgpack: unknown byte 0x${TT.toString(16)} at ${this.at-1}`)
        }
      }
      take(TT) {
        const wT = this.at;
        if (wT + TT > this.bytes.length) throw new Error(`msgpack: ${TT} bytes past the end at ${wT}`);
        return this.at = wT + TT, wT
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
      int64(TT) {
        const wT = this.take(8);
        return TT ? this.view.getBigInt64(wT, !1) : this.view.getBigUint64(wT, !1)
      }
      str(TT) {
        const wT = this.take(TT),
          NT = this.bytes;
        if (TT < 16) {
          let yT = "";
          for (let rT = wT; rT < wT + TT; rT++) {
            const xT = NT[rT];
            if (xT >= 128) return dT.decode(NT.subarray(wT, wT + TT));
            yT += String.fromCharCode(xT)
          }
          return yT
        }
        return dT.decode(NT.subarray(wT, wT + TT))
      }
      bin(TT) {
        const wT = this.take(TT);
        return this.bytes.subarray(wT, wT + TT)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(TT) {
        this.enter();
        const wT = [];
        for (let NT = 0; NT < TT; NT++) wT.push(this.value());
        return this.depth--, wT
      }
      map(TT) {
        this.enter();
        const wT = {};
        for (let NT = 0; NT < TT; NT++) {
          const TT = this.value(),
            NT = this.value();
          wT["__proto__" === TT ? "__proto_" : String(TT)] = NT
        }
        return this.depth--, wT
      }
      ext(TT) {
        const wT = this.view.getInt8(this.take(1)),
          NT = this.take(TT);
        if (0 !== wT) {
          if (-1 === wT) {
            if (1 === TT) return new Date(NaN);
            if (4 === TT) return new Date(1e3 * this.view.getUint32(NT, !1));
            if (8 === TT) {
              const TT = this.view.getUint32(NT, !1),
                wT = TT >>> 2,
                dT = 4294967296 * (3 & TT) + this.view.getUint32(NT + 4, !1);
              return new Date(1e3 * dT + wT / 1e6)
            }
            if (12 === TT) {
              const TT = this.view.getUint32(NT, !1),
                wT = 4294967296 * this.view.getInt32(NT + 4, !1) + this.view.getUint32(NT + 8, !1);
              return new Date(1e3 * wT + TT / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${wT} of ${TT} bytes`)
        }
      }
    }
    const xT = new TextEncoder,
      YT = -(2n ** 63n),
      GT = 2n ** 63n - 1n,
      oT = 2n ** 64n - 1n;

    function VT(TT) {
      const wT = new hT;
      return wT.value(TT, 0), wT.bytes()
    }
    class hT {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(TT, wT) {
        if (wT > 512) throw new Error("msgpack: nested too deep");
        switch (typeof TT) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(TT ? 195 : 194);
          case "number":
            return void this.number(TT);
          case "bigint":
            return void this.bigint(TT);
          case "string":
            return void this.string(TT);
          case "object":
            if (null === TT) this.u8(192);
            else if (TT instanceof Uint8Array) this.head(TT.length, 196, -1, 197, 198), this.room(TT.length), this.buf.set(TT, this.at), this.at += TT.length;
            else if (Array.isArray(TT)) {
              this.head(TT.length, 220, 144, 220, 221);
              for (const NT of TT) this.value(NT, wT + 1)
            } else {
              var NT, dT;
              if (Object.getPrototypeOf(TT) !== Object.prototype && null !== Object.getPrototypeOf(TT)) throw new Error(`msgpack: can't encode a ${null!==(NT=null===(dT=TT.constructor)||void 0===dT?void 0:dT.name)&&void 0!==NT?NT:"object"}`);
              {
                const NT = Object.keys(TT);
                this.head(NT.length, 222, 128, 222, 223);
                for (const dT of NT) this.string(dT), this.value(TT[dT], wT + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof TT)
        }
      }
      number(TT) {
        Number.isInteger(TT) && TT >= -2147483648 && TT <= 4294967295 ? TT >= 0 ? TT < 128 ? this.u8(TT) : TT < 256 ? (this.u8(204), this.u8(TT)) : TT < 65536 ? (this.u8(205), this.u16(TT)) : (this.u8(206), this.u32(TT)) : TT >= -32 ? this.u8(TT + 256) : TT >= -128 ? (this.u8(208), this.u8(TT + 256)) : TT >= -32768 ? (this.u8(209), this.u16(TT + 65536)) : (this.u8(210), this.u32(TT >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, TT, !1), this.at += 8)
      }
      bigint(TT) {
        const wT = TT >= YT && TT <= GT;
        if (!wT && (TT < 0n || TT > oT)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(wT ? 211 : 207), this.room(8), wT ? this.view.setBigInt64(this.at, TT, !1) : this.view.setBigUint64(this.at, TT, !1), this.at += 8
      }
      string(TT) {
        const wT = xT.encode(TT);
        this.head(wT.length, 217, 160, 218, 219), this.room(wT.length), this.buf.set(wT, this.at), this.at += wT.length
      }
      head(TT, wT, NT, dT, yT) {
        NT >= 0 && TT < (160 === NT ? 32 : 16) ? this.u8(NT | TT) : wT !== dT && TT < 256 ? (this.u8(wT), this.u8(TT)) : TT < 65536 ? (this.u8(dT), this.u16(TT)) : (this.u8(yT), this.u32(TT))
      }
      room(TT) {
        if (this.at + TT <= this.buf.length) return;
        let wT = 2 * this.buf.length;
        for (; wT < this.at + TT;) wT *= 2;
        const NT = new Uint8Array(wT);
        NT.set(this.buf.subarray(0, this.at)), this.buf = NT, this.view = new DataView(NT.buffer)
      }
      u8(TT) {
        this.room(1), this.buf[this.at++] = TT
      }
      u16(TT) {
        this.room(2), this.view.setUint16(this.at, TT, !1), this.at += 2
      }
      u32(TT) {
        this.room(4), this.view.setUint32(this.at, TT, !1), this.at += 4
      }
    }
  },
  54346: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      joinRoom: () => hT,
      leaveHeldSeat: () => ST,
      resumeRoom: () => WT
    });
    var dT = NT(714),
      yT = NT(1444),
      rT = NT(8851),
      xT = NT(41871),
      YT = NT(7249),
      GT = NT(39910),
      oT = NT(42041);
    const VT = Uint8Array.of(13, ...(0, xT.d)(dT.i));
    async function hT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await mT(TT, wT, NT)
      } catch (yT) {
        var dT;
        const rT = await (null === (dT = wT.optionsAfterRefusal) || void 0 === dT ? void 0 : dT.call(wT, yT));
        if (!rT) throw yT;
        return mT(TT, {
          ...wT,
          joinOptions: rT
        }, {
          ...NT,
          early: void 0
        })
      }
    }
    async function mT(TT, wT, NT) {
      var dT;
      const {
        signal: rT
      } = NT, xT = () => (0, oT.f)(wT.endpoint, wT.roomName, wT.joinOptions, NT), {
        early: YT
      } = NT, GT = YT ? null !== (dT = await YT.take(rT)) && void 0 !== dT ? dT : await YT.reserveInstead(xT, rT) : await xT();
      return (0, yT.p)(rT), RT(TT, wT.endpoint, GT, NT, !1)
    }
    async function WT(TT, wT, NT, dT) {
      let rT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const xT = await (0, oT.e)(wT, NT, dT, rT);
      return (0, yT.p)(rT.signal), RT(TT, wT, xT, rT, !0)
    }

    function BT(TT, wT, NT) {
      const dT = (0, oT.h)(TT, wT);
      return NT.createSocket ? NT.createSocket(dT) : new WebSocket(dT)
    }

    function FT(TT, wT, NT) {
      var dT;
      let yT = !1;
      return (null !== (dT = TT.setTimer) && void 0 !== dT ? dT : (TT, wT) => {
        setTimeout(TT, wT)
      })((() => {
        yT || wT()
      }), NT), () => {
        yT = !0
      }
    }
    async function RT(TT, wT, NT, dT, xT) {
      const {
        signal: oT
      } = dT, hT = BT(wT, NT, dT);
      let mT = !1,
        WT = null,
        RT = null;
      const ST = [];
      let AT = !1,
        DT = !1;
      const MT = TT => {
        var wT;
        DT = !0, null === (wT = RT) || void 0 === wT || wT.reject(new GT.d("the room socket closed before the resume", "closed", TT.code))
      };
      xT && hT.addEventListener("close", MT);
      const uT = (TT, wT) => {
          var NT;
          if (TT === (xT ? YT.z.Resumed : YT.z.Activated)) AT = !0, null === (NT = RT) || void 0 === NT || NT.resolve();
          else if (!xT || TT !== YT.z.ResumeRefused && TT !== YT.z.Activated)
            if (TT === YT.z.Error) {
              var dT;
              null === (dT = RT) || void 0 === dT || dT.reject(new GT.d(`the room refused the join (code ${wT})`, "roomError", wT))
            } else {
              var yT;
              null === (yT = RT) || void 0 === yT || yT.reject(new GT.d("the room socket closed before the join", "closed", wT, null, mT))
            }
          else {
            var rT;
            null === (rT = RT) || void 0 === rT || rT.reject(new GT.q("the core refused the resume: it held no game"))
          }
        },
        fT = TT.onConnection(((TT, wT, NT) => {
          null === WT ? ST.push([TT, wT, NT]) : TT === WT && uT(wT, NT)
        })),
        kT = TT.attachSocket(hT);
      if (null === kT) throw fT(), new GT.d("the core could not take the room socket", "attach");
      var XT;
      (WT = kT, xT) && (null === (XT = dT.onAttached) || void 0 === XT || XT.call(dT));
      const UT = xT ? null : new rT.c((() => {
        var wT, NT;
        null === (wT = TT.flushNet) || void 0 === wT || wT.call(TT), null === (NT = RT) || void 0 === NT || NT.reject(new rT.f(mT ? "socket" : "socket_unopened"))
      }));
      hT.addEventListener("open", (() => {
        mT = !0, null === UT || void 0 === UT || UT.socketOpened()
      }), {
        once: !0
      });
      let lT = !1;
      const bT = () => {
        if (lT) return;
        if (lT = !0, fT(), xT && (hT.removeEventListener("close", MT), !AT && !(null !== oT && void 0 !== oT && oT.aborted && (0, yT.d)(oT) instanceof GT.t))) return void(DT || TT.closeSocket(kT));
        AT && TT.leaveRoom(kT) || TT.sendRaw(kT, GT.m) ? FT(dT, (() => {
          TT.closeSocket(kT)
        }), GT.f) : TT.closeSocket(kT)
      };
      try {
        await new Promise(((wT, NT) => {
          const dT = () => {
            var wT;
            xT && (null === (wT = TT.flushNet) || void 0 === wT || wT.call(TT));
            NT((0, yT.d)(oT))
          };
          null === oT || void 0 === oT || oT.addEventListener("abort", dT, {
            once: !0
          }), RT = {
            resolve: () => {
              null === oT || void 0 === oT || oT.removeEventListener("abort", dT), wT()
            },
            reject: TT => {
              null === oT || void 0 === oT || oT.removeEventListener("abort", dT), NT(TT)
            }
          };
          for (const [TT, yT, rT] of ST.splice(0)) TT === WT && uT(yT, rT)
        })), null === UT || void 0 === UT || UT.answered()
      } catch (gT) {
        throw bT(), gT
      } finally {
        null === UT || void 0 === UT || UT.stop()
      }
      xT && hT.removeEventListener("close", MT);
      return {
        conn: kT,
        seat: NT,
        leave: bT,
        detach: () => {
          lT = !0, fT()
        },
        endJoinAd: () => !lT && TT.sendRaw(kT, VT)
      }
    }
    async function ST(TT, wT, NT) {
      let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const yT = BT(TT, await (0, oT.e)(TT, wT, NT, dT), dT);
        yT.binaryType = "arraybuffer", await new Promise((TT => {
          const wT = FT(dT, (() => {
            yT.close(), TT()
          }), GT.f);
          yT.addEventListener("open", (() => {
            yT.send(GT.m)
          })), yT.addEventListener("close", (() => {
            wT(), TT()
          }))
        }))
      } catch (yT) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", yT)
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);