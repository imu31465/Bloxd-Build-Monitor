export const id = 77;
export const ids = [77];
export const modules = {
  44420: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU,
      g: () => AU
    });
    const tU = new TextDecoder;

    function aU(UU) {
      const uU = new gU(UU),
        FU = uU.value();
      if (uU.at !== UU.length) throw new Error(`msgpack: ${UU.length-uU.at} bytes after the value`);
      return FU
    }
    class gU {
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
        const uU = this.at;
        if (uU + UU > this.bytes.length) throw new Error(`msgpack: ${UU} bytes past the end at ${uU}`);
        return this.at = uU + UU, uU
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
        const uU = this.take(8);
        return UU ? this.view.getBigInt64(uU, !1) : this.view.getBigUint64(uU, !1)
      }
      str(UU) {
        const uU = this.take(UU),
          FU = this.bytes;
        if (UU < 16) {
          let aU = "";
          for (let gU = uU; gU < uU + UU; gU++) {
            const pU = FU[gU];
            if (pU >= 128) return tU.decode(FU.subarray(uU, uU + UU));
            aU += String.fromCharCode(pU)
          }
          return aU
        }
        return tU.decode(FU.subarray(uU, uU + UU))
      }
      bin(UU) {
        const uU = this.take(UU);
        return this.bytes.subarray(uU, uU + UU)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(UU) {
        this.enter();
        const uU = [];
        for (let FU = 0; FU < UU; FU++) uU.push(this.value());
        return this.depth--, uU
      }
      map(UU) {
        this.enter();
        const uU = {};
        for (let FU = 0; FU < UU; FU++) {
          const UU = this.value(),
            FU = this.value();
          uU["__proto__" === UU ? "__proto_" : String(UU)] = FU
        }
        return this.depth--, uU
      }
      ext(UU) {
        const uU = this.view.getInt8(this.take(1)),
          FU = this.take(UU);
        if (0 !== uU) {
          if (-1 === uU) {
            if (1 === UU) return new Date(NaN);
            if (4 === UU) return new Date(1e3 * this.view.getUint32(FU, !1));
            if (8 === UU) {
              const UU = this.view.getUint32(FU, !1),
                uU = UU >>> 2,
                tU = 4294967296 * (3 & UU) + this.view.getUint32(FU + 4, !1);
              return new Date(1e3 * tU + uU / 1e6)
            }
            if (12 === UU) {
              const UU = this.view.getUint32(FU, !1),
                uU = 4294967296 * this.view.getInt32(FU + 4, !1) + this.view.getUint32(FU + 8, !1);
              return new Date(1e3 * uU + UU / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${uU} of ${UU} bytes`)
        }
      }
    }
    const pU = new TextEncoder,
      nU = -(2n ** 63n),
      NU = 2n ** 63n - 1n,
      dU = 2n ** 64n - 1n;

    function AU(UU) {
      const uU = new oU;
      return uU.value(UU, 0), uU.bytes()
    }
    class oU {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(UU, uU) {
        if (uU > 512) throw new Error("msgpack: nested too deep");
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
              for (const FU of UU) this.value(FU, uU + 1)
            } else {
              var FU, tU;
              if (Object.getPrototypeOf(UU) !== Object.prototype && null !== Object.getPrototypeOf(UU)) throw new Error(`msgpack: can't encode a ${null!==(FU=null===(tU=UU.constructor)||void 0===tU?void 0:tU.name)&&void 0!==FU?FU:"object"}`);
              {
                const FU = Object.keys(UU);
                this.head(FU.length, 222, 128, 222, 223);
                for (const tU of FU) this.string(tU), this.value(UU[tU], uU + 1)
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
        const uU = UU >= nU && UU <= NU;
        if (!uU && (UU < 0n || UU > dU)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(uU ? 211 : 207), this.room(8), uU ? this.view.setBigInt64(this.at, UU, !1) : this.view.setBigUint64(this.at, UU, !1), this.at += 8
      }
      string(UU) {
        const uU = pU.encode(UU);
        this.head(uU.length, 217, 160, 218, 219), this.room(uU.length), this.buf.set(uU, this.at), this.at += uU.length
      }
      head(UU, uU, FU, tU, aU) {
        FU >= 0 && UU < (160 === FU ? 32 : 16) ? this.u8(FU | UU) : uU !== tU && UU < 256 ? (this.u8(uU), this.u8(UU)) : UU < 65536 ? (this.u8(tU), this.u16(UU)) : (this.u8(aU), this.u32(UU))
      }
      room(UU) {
        if (this.at + UU <= this.buf.length) return;
        let uU = 2 * this.buf.length;
        for (; uU < this.at + UU;) uU *= 2;
        const FU = new Uint8Array(uU);
        FU.set(this.buf.subarray(0, this.at)), this.buf = FU, this.view = new DataView(FU.buffer)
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
  57647: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      joinRoom: () => oU,
      leaveHeldSeat: () => bU,
      resumeRoom: () => KU
    });
    var tU = FU(177),
      aU = FU(1448),
      gU = FU(8166),
      pU = FU(44420),
      nU = FU(6432),
      NU = FU(39383),
      dU = FU(44569);
    const AU = Uint8Array.of(13, ...(0, pU.g)(tU.d));
    async function oU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await WU(UU, uU, FU)
      } catch (aU) {
        var tU;
        const gU = await (null === (tU = uU.optionsAfterRefusal) || void 0 === tU ? void 0 : tU.call(uU, aU));
        if (!gU) throw aU;
        return WU(UU, {
          ...uU,
          joinOptions: gU
        }, {
          ...FU,
          early: void 0
        })
      }
    }
    async function WU(UU, uU, FU) {
      var tU;
      const {
        signal: gU
      } = FU, pU = () => (0, dU.f)(uU.endpoint, uU.roomName, uU.joinOptions, FU), {
        early: nU
      } = FU, NU = nU ? null !== (tU = await nU.take(gU)) && void 0 !== tU ? tU : await nU.reserveInstead(pU, gU) : await pU();
      return (0, aU.r)(gU), eU(UU, uU.endpoint, NU, FU, !1)
    }
    async function KU(UU, uU, FU, tU) {
      let gU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const pU = await (0, dU.d)(uU, FU, tU, gU);
      return (0, aU.r)(gU.signal), eU(UU, uU, pU, gU, !0)
    }

    function xU(UU, uU, FU) {
      const tU = (0, dU.g)(UU, uU);
      return FU.createSocket ? FU.createSocket(tU) : new WebSocket(tU)
    }

    function LU(UU, uU, FU) {
      var tU;
      let aU = !1;
      return (null !== (tU = UU.setTimer) && void 0 !== tU ? tU : (UU, uU) => {
        setTimeout(UU, uU)
      })((() => {
        aU || uU()
      }), FU), () => {
        aU = !0
      }
    }
    async function eU(UU, uU, FU, tU, pU) {
      const {
        signal: dU
      } = tU, oU = xU(uU, FU, tU);
      let WU = !1,
        KU = null,
        eU = null;
      const bU = [];
      let qU = !1,
        CU = !1;
      const vU = UU => {
        var uU;
        CU = !0, null === (uU = eU) || void 0 === uU || uU.reject(new NU.e("the room socket closed before the resume", "closed", UU.code))
      };
      pU && oU.addEventListener("close", vU);
      const iU = (UU, uU) => {
          var FU;
          if (UU === (pU ? nU.F.Resumed : nU.F.Activated)) qU = !0, null === (FU = eU) || void 0 === FU || FU.resolve();
          else if (!pU || UU !== nU.F.ResumeRefused && UU !== nU.F.Activated)
            if (UU === nU.F.Error) {
              var tU;
              null === (tU = eU) || void 0 === tU || tU.reject(new NU.e(`the room refused the join (code ${uU})`, "roomError", uU))
            } else {
              var aU;
              null === (aU = eU) || void 0 === aU || aU.reject(new NU.e("the room socket closed before the join", "closed", uU, null, WU))
            }
          else {
            var gU;
            null === (gU = eU) || void 0 === gU || gU.reject(new NU.p("the core refused the resume: it held no game"))
          }
        },
        sU = UU.onConnection(((UU, uU, FU) => {
          null === KU ? bU.push([UU, uU, FU]) : UU === KU && iU(uU, FU)
        })),
        GU = UU.attachSocket(oU);
      if (null === GU) throw sU(), new NU.e("the core could not take the room socket", "attach");
      var PU;
      (KU = GU, pU) && (null === (PU = tU.onAttached) || void 0 === PU || PU.call(tU));
      const hU = pU ? null : new gU.e((() => {
        var uU, FU;
        null === (uU = UU.flushNet) || void 0 === uU || uU.call(UU), null === (FU = eU) || void 0 === FU || FU.reject(new gU.h(WU ? "socket" : "socket_unopened"))
      }));
      oU.addEventListener("open", (() => {
        WU = !0, null === hU || void 0 === hU || hU.socketOpened()
      }), {
        once: !0
      });
      let EU = !1;
      const yU = () => {
        if (EU) return;
        if (EU = !0, sU(), pU && (oU.removeEventListener("close", vU), !qU && !(null !== dU && void 0 !== dU && dU.aborted && (0, aU.g)(dU) instanceof NU.t))) return void(CU || UU.closeSocket(GU));
        qU && UU.leaveRoom(GU) || UU.sendRaw(GU, NU.k) ? LU(tU, (() => {
          UU.closeSocket(GU)
        }), NU.f) : UU.closeSocket(GU)
      };
      try {
        await new Promise(((uU, FU) => {
          const tU = () => {
            var uU;
            pU && (null === (uU = UU.flushNet) || void 0 === uU || uU.call(UU));
            FU((0, aU.g)(dU))
          };
          null === dU || void 0 === dU || dU.addEventListener("abort", tU, {
            once: !0
          }), eU = {
            resolve: () => {
              null === dU || void 0 === dU || dU.removeEventListener("abort", tU), uU()
            },
            reject: UU => {
              null === dU || void 0 === dU || dU.removeEventListener("abort", tU), FU(UU)
            }
          };
          for (const [UU, aU, gU] of bU.splice(0)) UU === KU && iU(aU, gU)
        })), null === hU || void 0 === hU || hU.answered()
      } catch (cU) {
        throw yU(), cU
      } finally {
        null === hU || void 0 === hU || hU.stop()
      }
      pU && oU.removeEventListener("close", vU);
      return {
        conn: GU,
        seat: FU,
        leave: yU,
        detach: () => {
          EU = !0, sU()
        },
        endJoinAd: () => !EU && UU.sendRaw(GU, AU)
      }
    }
    async function bU(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const aU = xU(UU, await (0, dU.d)(UU, uU, FU, tU), tU);
        aU.binaryType = "arraybuffer", await new Promise((UU => {
          const uU = LU(tU, (() => {
            aU.close(), UU()
          }), NU.f);
          aU.addEventListener("open", (() => {
            aU.send(NU.k)
          })), aU.addEventListener("close", (() => {
            uU(), UU()
          }))
        }))
      } catch (aU) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", aU)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);