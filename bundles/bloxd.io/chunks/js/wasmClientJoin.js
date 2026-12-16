export const id = 85;
export const ids = [85];
export const modules = {
  43701: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Dw,
      c: () => Kw
    });
    const Fw = new TextDecoder;

    function Dw(ww) {
      const Pw = new uw(ww),
        Uw = Pw.value();
      if (Pw.at !== ww.length) throw new Error(`msgpack: ${ww.length-Pw.at} bytes after the value`);
      return Uw
    }
    class uw {
      constructor(ww) {
        this.bytes = ww, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(ww.buffer, ww.byteOffset, ww.byteLength)
      }
      value() {
        const ww = this.u8();
        if (ww <= 127) return ww;
        if (ww >= 224) return ww - 256;
        if (ww >= 128 && ww <= 143) return this.map(15 & ww);
        if (ww >= 144 && ww <= 159) return this.array(15 & ww);
        if (ww >= 160 && ww <= 191) return this.str(31 & ww);
        switch (ww) {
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
            throw new Error(`msgpack: unknown byte 0x${ww.toString(16)} at ${this.at-1}`)
        }
      }
      take(ww) {
        const Pw = this.at;
        if (Pw + ww > this.bytes.length) throw new Error(`msgpack: ${ww} bytes past the end at ${Pw}`);
        return this.at = Pw + ww, Pw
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
      int64(ww) {
        const Pw = this.take(8);
        return ww ? this.view.getBigInt64(Pw, !1) : this.view.getBigUint64(Pw, !1)
      }
      str(ww) {
        const Pw = this.take(ww),
          Uw = this.bytes;
        if (ww < 16) {
          let Dw = "";
          for (let uw = Pw; uw < Pw + ww; uw++) {
            const jw = Uw[uw];
            if (jw >= 128) return Fw.decode(Uw.subarray(Pw, Pw + ww));
            Dw += String.fromCharCode(jw)
          }
          return Dw
        }
        return Fw.decode(Uw.subarray(Pw, Pw + ww))
      }
      bin(ww) {
        const Pw = this.take(ww);
        return this.bytes.subarray(Pw, Pw + ww)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(ww) {
        this.enter();
        const Pw = [];
        for (let Uw = 0; Uw < ww; Uw++) Pw.push(this.value());
        return this.depth--, Pw
      }
      map(ww) {
        this.enter();
        const Pw = {};
        for (let Uw = 0; Uw < ww; Uw++) {
          const ww = this.value(),
            Uw = this.value();
          Pw["__proto__" === ww ? "__proto_" : String(ww)] = Uw
        }
        return this.depth--, Pw
      }
      ext(ww) {
        const Pw = this.view.getInt8(this.take(1)),
          Uw = this.take(ww);
        if (0 !== Pw) {
          if (-1 === Pw) {
            if (1 === ww) return new Date(NaN);
            if (4 === ww) return new Date(1e3 * this.view.getUint32(Uw, !1));
            if (8 === ww) {
              const ww = this.view.getUint32(Uw, !1),
                Pw = ww >>> 2,
                Fw = 4294967296 * (3 & ww) + this.view.getUint32(Uw + 4, !1);
              return new Date(1e3 * Fw + Pw / 1e6)
            }
            if (12 === ww) {
              const ww = this.view.getUint32(Uw, !1),
                Pw = 4294967296 * this.view.getInt32(Uw + 4, !1) + this.view.getUint32(Uw + 8, !1);
              return new Date(1e3 * Pw + ww / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${Pw} of ${ww} bytes`)
        }
      }
    }
    const jw = new TextEncoder,
      pw = -(2n ** 63n),
      ow = 2n ** 63n - 1n,
      Lw = 2n ** 64n - 1n;

    function Kw(ww) {
      const Pw = new tw;
      return Pw.value(ww, 0), Pw.bytes()
    }
    class tw {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(ww, Pw) {
        if (Pw > 512) throw new Error("msgpack: nested too deep");
        switch (typeof ww) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(ww ? 195 : 194);
          case "number":
            return void this.number(ww);
          case "bigint":
            return void this.bigint(ww);
          case "string":
            return void this.string(ww);
          case "object":
            if (null === ww) this.u8(192);
            else if (ww instanceof Uint8Array) this.head(ww.length, 196, -1, 197, 198), this.room(ww.length), this.buf.set(ww, this.at), this.at += ww.length;
            else if (Array.isArray(ww)) {
              this.head(ww.length, 220, 144, 220, 221);
              for (const Uw of ww) this.value(Uw, Pw + 1)
            } else {
              var Uw, Fw;
              if (Object.getPrototypeOf(ww) !== Object.prototype && null !== Object.getPrototypeOf(ww)) throw new Error(`msgpack: can't encode a ${null!==(Uw=null===(Fw=ww.constructor)||void 0===Fw?void 0:Fw.name)&&void 0!==Uw?Uw:"object"}`);
              {
                const Uw = Object.keys(ww);
                this.head(Uw.length, 222, 128, 222, 223);
                for (const Fw of Uw) this.string(Fw), this.value(ww[Fw], Pw + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof ww)
        }
      }
      number(ww) {
        Number.isInteger(ww) && ww >= -2147483648 && ww <= 4294967295 ? ww >= 0 ? ww < 128 ? this.u8(ww) : ww < 256 ? (this.u8(204), this.u8(ww)) : ww < 65536 ? (this.u8(205), this.u16(ww)) : (this.u8(206), this.u32(ww)) : ww >= -32 ? this.u8(ww + 256) : ww >= -128 ? (this.u8(208), this.u8(ww + 256)) : ww >= -32768 ? (this.u8(209), this.u16(ww + 65536)) : (this.u8(210), this.u32(ww >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, ww, !1), this.at += 8)
      }
      bigint(ww) {
        const Pw = ww >= pw && ww <= ow;
        if (!Pw && (ww < 0n || ww > Lw)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(Pw ? 211 : 207), this.room(8), Pw ? this.view.setBigInt64(this.at, ww, !1) : this.view.setBigUint64(this.at, ww, !1), this.at += 8
      }
      string(ww) {
        const Pw = jw.encode(ww);
        this.head(Pw.length, 217, 160, 218, 219), this.room(Pw.length), this.buf.set(Pw, this.at), this.at += Pw.length
      }
      head(ww, Pw, Uw, Fw, Dw) {
        Uw >= 0 && ww < (160 === Uw ? 32 : 16) ? this.u8(Uw | ww) : Pw !== Fw && ww < 256 ? (this.u8(Pw), this.u8(ww)) : ww < 65536 ? (this.u8(Fw), this.u16(ww)) : (this.u8(Dw), this.u32(ww))
      }
      room(ww) {
        if (this.at + ww <= this.buf.length) return;
        let Pw = 2 * this.buf.length;
        for (; Pw < this.at + ww;) Pw *= 2;
        const Uw = new Uint8Array(Pw);
        Uw.set(this.buf.subarray(0, this.at)), this.buf = Uw, this.view = new DataView(Uw.buffer)
      }
      u8(ww) {
        this.room(1), this.buf[this.at++] = ww
      }
      u16(ww) {
        this.room(2), this.view.setUint16(this.at, ww, !1), this.at += 2
      }
      u32(ww) {
        this.room(4), this.view.setUint32(this.at, ww, !1), this.at += 4
      }
    }
  },
  56385: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      joinRoom: () => tw,
      leaveHeldSeat: () => gw,
      resumeRoom: () => Qw
    });
    var Fw = Uw(776),
      Dw = Uw(1555),
      uw = Uw(9423),
      jw = Uw(43701),
      pw = Uw(7773),
      ow = Uw(41472),
      Lw = Uw(43877);
    const Kw = Uint8Array.of(13, ...(0, jw.c)(Fw.f));
    async function tw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await ew(ww, Pw, Uw)
      } catch (Dw) {
        var Fw;
        const uw = await (null === (Fw = Pw.optionsAfterRefusal) || void 0 === Fw ? void 0 : Fw.call(Pw, Dw));
        if (!uw) throw Dw;
        return ew(ww, {
          ...Pw,
          joinOptions: uw
        }, {
          ...Uw,
          early: void 0
        })
      }
    }
    async function ew(ww, Pw, Uw) {
      var Fw;
      const {
        signal: uw
      } = Uw, jw = () => (0, Lw.g)(Pw.endpoint, Pw.roomName, Pw.joinOptions, Uw), {
        early: pw
      } = Uw, ow = pw ? null !== (Fw = await pw.take(uw)) && void 0 !== Fw ? Fw : await pw.reserveInstead(jw, uw) : await jw();
      return (0, Dw.p)(uw), Zw(ww, Pw.endpoint, ow, Uw, !1)
    }
    async function Qw(ww, Pw, Uw, Fw) {
      let uw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const jw = await (0, Lw.e)(Pw, Uw, Fw, uw);
      return (0, Dw.p)(uw.signal), Zw(ww, Pw, jw, uw, !0)
    }

    function hw(ww, Pw, Uw) {
      const Fw = (0, Lw.k)(ww, Pw);
      return Uw.createSocket ? Uw.createSocket(Fw) : new WebSocket(Fw)
    }

    function Ew(ww, Pw, Uw) {
      var Fw;
      let Dw = !1;
      return (null !== (Fw = ww.setTimer) && void 0 !== Fw ? Fw : (ww, Pw) => {
        setTimeout(ww, Pw)
      })((() => {
        Dw || Pw()
      }), Uw), () => {
        Dw = !0
      }
    }
    async function Zw(ww, Pw, Uw, Fw, jw) {
      const {
        signal: Lw
      } = Fw, tw = hw(Pw, Uw, Fw);
      let ew = !1,
        Qw = null,
        Zw = null;
      const gw = [];
      let Ww = !1,
        nw = !1;
      const sw = ww => {
        var Pw;
        nw = !0, null === (Pw = Zw) || void 0 === Pw || Pw.reject(new ow.d("the room socket closed before the resume", "closed", ww.code))
      };
      jw && tw.addEventListener("close", sw);
      const aw = (ww, Pw) => {
          var Uw;
          if (ww === (jw ? pw.C.Resumed : pw.C.Activated)) Ww = !0, null === (Uw = Zw) || void 0 === Uw || Uw.resolve();
          else if (!jw || ww !== pw.C.ResumeRefused && ww !== pw.C.Activated)
            if (ww === pw.C.Error) {
              var Fw;
              null === (Fw = Zw) || void 0 === Fw || Fw.reject(new ow.d(`the room refused the join (code ${Pw})`, "roomError", Pw))
            } else {
              var Dw;
              null === (Dw = Zw) || void 0 === Dw || Dw.reject(new ow.d("the room socket closed before the join", "closed", Pw, null, ew))
            }
          else {
            var uw;
            null === (uw = Zw) || void 0 === uw || uw.reject(new ow.p("the core refused the resume: it held no game"))
          }
        },
        Aw = ww.onConnection(((ww, Pw, Uw) => {
          null === Qw ? gw.push([ww, Pw, Uw]) : ww === Qw && aw(Pw, Uw)
        })),
        lw = ww.attachSocket(tw);
      if (null === lw) throw Aw(), new ow.d("the core could not take the room socket", "attach");
      var dw;
      (Qw = lw, jw) && (null === (dw = Fw.onAttached) || void 0 === dw || dw.call(Fw));
      const Hw = jw ? null : new uw.c((() => {
        var Pw, Uw;
        null === (Pw = ww.flushNet) || void 0 === Pw || Pw.call(ww), null === (Uw = Zw) || void 0 === Uw || Uw.reject(new uw.g(ew ? "socket" : "socket_unopened"))
      }));
      tw.addEventListener("open", (() => {
        ew = !0, null === Hw || void 0 === Hw || Hw.socketOpened()
      }), {
        once: !0
      });
      let qw = !1;
      const Mw = () => {
        if (qw) return;
        if (qw = !0, Aw(), jw && (tw.removeEventListener("close", sw), !Ww && !(null !== Lw && void 0 !== Lw && Lw.aborted && (0, Dw.i)(Lw) instanceof ow.t))) return void(nw || ww.closeSocket(lw));
        Ww && ww.leaveRoom(lw) || ww.sendRaw(lw, ow.m) ? Ew(Fw, (() => {
          ww.closeSocket(lw)
        }), ow.h) : ww.closeSocket(lw)
      };
      try {
        await new Promise(((Pw, Uw) => {
          const Fw = () => {
            var Pw;
            jw && (null === (Pw = ww.flushNet) || void 0 === Pw || Pw.call(ww));
            Uw((0, Dw.i)(Lw))
          };
          null === Lw || void 0 === Lw || Lw.addEventListener("abort", Fw, {
            once: !0
          }), Zw = {
            resolve: () => {
              null === Lw || void 0 === Lw || Lw.removeEventListener("abort", Fw), Pw()
            },
            reject: ww => {
              null === Lw || void 0 === Lw || Lw.removeEventListener("abort", Fw), Uw(ww)
            }
          };
          for (const [ww, Dw, uw] of gw.splice(0)) ww === Qw && aw(Dw, uw)
        })), null === Hw || void 0 === Hw || Hw.answered()
      } catch (mw) {
        throw Mw(), mw
      } finally {
        null === Hw || void 0 === Hw || Hw.stop()
      }
      jw && tw.removeEventListener("close", sw);
      return {
        conn: lw,
        seat: Uw,
        leave: Mw,
        detach: () => {
          qw = !0, Aw()
        },
        endJoinAd: () => !qw && ww.sendRaw(lw, Kw)
      }
    }
    async function gw(ww, Pw, Uw) {
      let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const Dw = hw(ww, await (0, Lw.e)(ww, Pw, Uw, Fw), Fw);
        Dw.binaryType = "arraybuffer", await new Promise((ww => {
          const Pw = Ew(Fw, (() => {
            Dw.close(), ww()
          }), ow.h);
          Dw.addEventListener("open", (() => {
            Dw.send(ow.m)
          })), Dw.addEventListener("close", (() => {
            Pw(), ww()
          }))
        }))
      } catch (Dw) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", Dw)
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);