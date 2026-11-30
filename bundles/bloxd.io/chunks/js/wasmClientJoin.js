export const id = 71;
export const ids = [71];
export const modules = {
  43141: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => aC,
      e: () => bC
    });
    const oC = new TextDecoder;

    function aC(CC) {
      const DC = new PC(CC),
        lC = DC.value();
      if (DC.at !== CC.length) throw new Error(`msgpack: ${CC.length-DC.at} bytes after the value`);
      return lC
    }
    class PC {
      constructor(CC) {
        this.bytes = CC, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(CC.buffer, CC.byteOffset, CC.byteLength)
      }
      value() {
        const CC = this.u8();
        if (CC <= 127) return CC;
        if (CC >= 224) return CC - 256;
        if (CC >= 128 && CC <= 143) return this.map(15 & CC);
        if (CC >= 144 && CC <= 159) return this.array(15 & CC);
        if (CC >= 160 && CC <= 191) return this.str(31 & CC);
        switch (CC) {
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
            throw new Error(`msgpack: unknown byte 0x${CC.toString(16)} at ${this.at-1}`)
        }
      }
      take(CC) {
        const DC = this.at;
        if (DC + CC > this.bytes.length) throw new Error(`msgpack: ${CC} bytes past the end at ${DC}`);
        return this.at = DC + CC, DC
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
      int64(CC) {
        const DC = this.take(8);
        return CC ? this.view.getBigInt64(DC, !1) : this.view.getBigUint64(DC, !1)
      }
      str(CC) {
        const DC = this.take(CC),
          lC = this.bytes;
        if (CC < 16) {
          let aC = "";
          for (let PC = DC; PC < DC + CC; PC++) {
            const AC = lC[PC];
            if (AC >= 128) return oC.decode(lC.subarray(DC, DC + CC));
            aC += String.fromCharCode(AC)
          }
          return aC
        }
        return oC.decode(lC.subarray(DC, DC + CC))
      }
      bin(CC) {
        const DC = this.take(CC);
        return this.bytes.subarray(DC, DC + CC)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(CC) {
        this.enter();
        const DC = [];
        for (let lC = 0; lC < CC; lC++) DC.push(this.value());
        return this.depth--, DC
      }
      map(CC) {
        this.enter();
        const DC = {};
        for (let lC = 0; lC < CC; lC++) {
          const CC = this.value(),
            lC = this.value();
          DC["__proto__" === CC ? "__proto_" : String(CC)] = lC
        }
        return this.depth--, DC
      }
      ext(CC) {
        const DC = this.view.getInt8(this.take(1)),
          lC = this.take(CC);
        if (0 !== DC) {
          if (-1 === DC) {
            if (1 === CC) return new Date(NaN);
            if (4 === CC) return new Date(1e3 * this.view.getUint32(lC, !1));
            if (8 === CC) {
              const CC = this.view.getUint32(lC, !1),
                DC = CC >>> 2,
                oC = 4294967296 * (3 & CC) + this.view.getUint32(lC + 4, !1);
              return new Date(1e3 * oC + DC / 1e6)
            }
            if (12 === CC) {
              const CC = this.view.getUint32(lC, !1),
                DC = 4294967296 * this.view.getInt32(lC + 4, !1) + this.view.getUint32(lC + 8, !1);
              return new Date(1e3 * DC + CC / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${DC} of ${CC} bytes`)
        }
      }
    }
    const AC = new TextEncoder,
      KC = -(2n ** 63n),
      LC = 2n ** 63n - 1n,
      vC = 2n ** 64n - 1n;

    function bC(CC) {
      const DC = new cC;
      return DC.value(CC, 0), DC.bytes()
    }
    class cC {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(CC, DC) {
        if (DC > 512) throw new Error("msgpack: nested too deep");
        switch (typeof CC) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(CC ? 195 : 194);
          case "number":
            return void this.number(CC);
          case "bigint":
            return void this.bigint(CC);
          case "string":
            return void this.string(CC);
          case "object":
            if (null === CC) this.u8(192);
            else if (CC instanceof Uint8Array) this.head(CC.length, 196, -1, 197, 198), this.room(CC.length), this.buf.set(CC, this.at), this.at += CC.length;
            else if (Array.isArray(CC)) {
              this.head(CC.length, 220, 144, 220, 221);
              for (const lC of CC) this.value(lC, DC + 1)
            } else {
              var lC, oC;
              if (Object.getPrototypeOf(CC) !== Object.prototype && null !== Object.getPrototypeOf(CC)) throw new Error(`msgpack: can't encode a ${null!==(lC=null===(oC=CC.constructor)||void 0===oC?void 0:oC.name)&&void 0!==lC?lC:"object"}`);
              {
                const lC = Object.keys(CC);
                this.head(lC.length, 222, 128, 222, 223);
                for (const oC of lC) this.string(oC), this.value(CC[oC], DC + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof CC)
        }
      }
      number(CC) {
        Number.isInteger(CC) && CC >= -2147483648 && CC <= 4294967295 ? CC >= 0 ? CC < 128 ? this.u8(CC) : CC < 256 ? (this.u8(204), this.u8(CC)) : CC < 65536 ? (this.u8(205), this.u16(CC)) : (this.u8(206), this.u32(CC)) : CC >= -32 ? this.u8(CC + 256) : CC >= -128 ? (this.u8(208), this.u8(CC + 256)) : CC >= -32768 ? (this.u8(209), this.u16(CC + 65536)) : (this.u8(210), this.u32(CC >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, CC, !1), this.at += 8)
      }
      bigint(CC) {
        const DC = CC >= KC && CC <= LC;
        if (!DC && (CC < 0n || CC > vC)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(DC ? 211 : 207), this.room(8), DC ? this.view.setBigInt64(this.at, CC, !1) : this.view.setBigUint64(this.at, CC, !1), this.at += 8
      }
      string(CC) {
        const DC = AC.encode(CC);
        this.head(DC.length, 217, 160, 218, 219), this.room(DC.length), this.buf.set(DC, this.at), this.at += DC.length
      }
      head(CC, DC, lC, oC, aC) {
        lC >= 0 && CC < (160 === lC ? 32 : 16) ? this.u8(lC | CC) : DC !== oC && CC < 256 ? (this.u8(DC), this.u8(CC)) : CC < 65536 ? (this.u8(oC), this.u16(CC)) : (this.u8(aC), this.u32(CC))
      }
      room(CC) {
        if (this.at + CC <= this.buf.length) return;
        let DC = 2 * this.buf.length;
        for (; DC < this.at + CC;) DC *= 2;
        const lC = new Uint8Array(DC);
        lC.set(this.buf.subarray(0, this.at)), this.buf = lC, this.view = new DataView(lC.buffer)
      }
      u8(CC) {
        this.room(1), this.buf[this.at++] = CC
      }
      u16(CC) {
        this.room(2), this.view.setUint16(this.at, CC, !1), this.at += 2
      }
      u32(CC) {
        this.room(4), this.view.setUint32(this.at, CC, !1), this.at += 4
      }
    }
  },
  55438: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      joinRoom: () => cC,
      leaveHeldSeat: () => iC,
      resumeRoom: () => kC
    });
    var oC = lC(191),
      aC = lC(1331),
      PC = lC(38277),
      AC = lC(43141),
      KC = lC(5928),
      LC = lC(38320),
      vC = lC(43265);
    const bC = Uint8Array.of(13, ...(0, AC.e)(oC.f));
    async function cC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await hC(CC, DC, lC)
      } catch (aC) {
        var oC;
        const PC = await (null === (oC = DC.optionsAfterRefusal) || void 0 === oC ? void 0 : oC.call(DC, aC));
        if (!PC) throw aC;
        return hC(CC, {
          ...DC,
          joinOptions: PC
        }, {
          ...lC,
          early: void 0
        })
      }
    }
    async function hC(CC, DC, lC) {
      var oC;
      const {
        signal: PC
      } = lC, AC = () => (0, vC.l)(DC.endpoint, DC.roomName, DC.joinOptions, lC), {
        early: KC
      } = lC, LC = KC ? null !== (oC = await KC.take(PC)) && void 0 !== oC ? oC : await KC.reserveInstead(AC, PC) : await AC();
      return (0, aC.s)(PC), yC(CC, DC.endpoint, LC, lC, !1)
    }
    async function kC(CC, DC, lC, oC) {
      let PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const AC = await (0, vC.h)(DC, lC, oC, PC);
      return (0, aC.s)(PC.signal), yC(CC, DC, AC, PC, !0)
    }

    function QC(CC, DC, lC) {
      const oC = (0, vC.n)(CC, DC);
      return lC.createSocket ? lC.createSocket(oC) : new WebSocket(oC)
    }

    function rC(CC, DC, lC) {
      var oC;
      let aC = !1;
      return (null !== (oC = CC.setTimer) && void 0 !== oC ? oC : (CC, DC) => {
        setTimeout(CC, DC)
      })((() => {
        aC || DC()
      }), lC), () => {
        aC = !0
      }
    }
    async function yC(CC, DC, lC, oC, AC) {
      const {
        signal: vC
      } = oC, cC = QC(DC, lC, oC);
      let hC = !1,
        kC = null,
        yC = null;
      const iC = [];
      let XC = !1,
        RC = !1;
      const EC = CC => {
        var DC;
        RC = !0, null === (DC = yC) || void 0 === DC || DC.reject(new LC.e("the room socket closed before the resume", "closed", CC.code))
      };
      AC && cC.addEventListener("close", EC);
      const xC = (CC, DC) => {
          var lC;
          if (CC === (AC ? KC.C.Resumed : KC.C.Activated)) XC = !0, null === (lC = yC) || void 0 === lC || lC.resolve();
          else if (!AC || CC !== KC.C.ResumeRefused && CC !== KC.C.Activated)
            if (CC === KC.C.Error) {
              var oC;
              null === (oC = yC) || void 0 === oC || oC.reject(new LC.e(`the room refused the join (code ${DC})`, "roomError", DC))
            } else {
              var aC;
              null === (aC = yC) || void 0 === aC || aC.reject(new LC.e("the room socket closed before the join", "closed", DC, null, hC))
            }
          else {
            var PC;
            null === (PC = yC) || void 0 === PC || PC.reject(new LC.s("the core refused the resume: it held no game"))
          }
        },
        nC = CC.onConnection(((CC, DC, lC) => {
          null === kC ? iC.push([CC, DC, lC]) : CC === kC && xC(DC, lC)
        })),
        wC = CC.attachSocket(cC);
      if (null === wC) throw nC(), new LC.e("the core could not take the room socket", "attach");
      var uC;
      (kC = wC, AC) && (null === (uC = oC.onAttached) || void 0 === uC || uC.call(oC));
      const jC = AC ? null : new PC.c((() => {
        var DC, lC;
        null === (DC = CC.flushNet) || void 0 === DC || DC.call(CC), null === (lC = yC) || void 0 === lC || lC.reject(new PC.d(hC ? "socket" : "socket_unopened"))
      }));
      cC.addEventListener("open", (() => {
        hC = !0, null === jC || void 0 === jC || jC.socketOpened()
      }), {
        once: !0
      });
      let SC = !1;
      const BC = () => {
        if (SC) return;
        if (SC = !0, nC(), AC && (cC.removeEventListener("close", EC), !XC && !(null !== vC && void 0 !== vC && vC.aborted && (0, aC.i)(vC) instanceof LC.w))) return void(RC || CC.closeSocket(wC));
        XC && CC.leaveRoom(wC) || CC.sendRaw(wC, LC.m) ? rC(oC, (() => {
          CC.closeSocket(wC)
        }), LC.i) : CC.closeSocket(wC)
      };
      try {
        await new Promise(((DC, lC) => {
          const oC = () => {
            var DC;
            AC && (null === (DC = CC.flushNet) || void 0 === DC || DC.call(CC));
            lC((0, aC.i)(vC))
          };
          null === vC || void 0 === vC || vC.addEventListener("abort", oC, {
            once: !0
          }), yC = {
            resolve: () => {
              null === vC || void 0 === vC || vC.removeEventListener("abort", oC), DC()
            },
            reject: CC => {
              null === vC || void 0 === vC || vC.removeEventListener("abort", oC), lC(CC)
            }
          };
          for (const [CC, aC, PC] of iC.splice(0)) CC === kC && xC(aC, PC)
        })), null === jC || void 0 === jC || jC.answered()
      } catch (sC) {
        throw BC(), sC
      } finally {
        null === jC || void 0 === jC || jC.stop()
      }
      AC && cC.removeEventListener("close", EC);
      return {
        conn: wC,
        seat: lC,
        leave: BC,
        detach: () => {
          SC = !0, nC()
        },
        endJoinAd: () => !SC && CC.sendRaw(wC, bC)
      }
    }
    async function iC(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const aC = QC(CC, await (0, vC.h)(CC, DC, lC, oC), oC);
        aC.binaryType = "arraybuffer", await new Promise((CC => {
          const DC = rC(oC, (() => {
            aC.close(), CC()
          }), LC.i);
          aC.addEventListener("open", (() => {
            aC.send(LC.m)
          })), aC.addEventListener("close", (() => {
            DC(), CC()
          }))
        }))
      } catch (aC) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", aC)
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);