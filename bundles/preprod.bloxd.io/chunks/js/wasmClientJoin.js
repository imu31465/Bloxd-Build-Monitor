export const id = 80;
export const ids = [80];
export const modules = {
  41960: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => xr,
      e: () => Xr
    });
    const mr = new TextDecoder;

    function xr(rr) {
      const Wr = new Vr(rr),
        or = Wr.value();
      if (Wr.at !== rr.length) throw new Error(`msgpack: ${rr.length-Wr.at} bytes after the value`);
      return or
    }
    class Vr {
      constructor(rr) {
        this.bytes = rr, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(rr.buffer, rr.byteOffset, rr.byteLength)
      }
      value() {
        const rr = this.u8();
        if (rr <= 127) return rr;
        if (rr >= 224) return rr - 256;
        if (rr >= 128 && rr <= 143) return this.map(15 & rr);
        if (rr >= 144 && rr <= 159) return this.array(15 & rr);
        if (rr >= 160 && rr <= 191) return this.str(31 & rr);
        switch (rr) {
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
            throw new Error(`msgpack: unknown byte 0x${rr.toString(16)} at ${this.at-1}`)
        }
      }
      take(rr) {
        const Wr = this.at;
        if (Wr + rr > this.bytes.length) throw new Error(`msgpack: ${rr} bytes past the end at ${Wr}`);
        return this.at = Wr + rr, Wr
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
      int64(rr) {
        const Wr = this.take(8);
        return rr ? this.view.getBigInt64(Wr, !1) : this.view.getBigUint64(Wr, !1)
      }
      str(rr) {
        const Wr = this.take(rr),
          or = this.bytes;
        if (rr < 16) {
          let xr = "";
          for (let Vr = Wr; Vr < Wr + rr; Vr++) {
            const Zr = or[Vr];
            if (Zr >= 128) return mr.decode(or.subarray(Wr, Wr + rr));
            xr += String.fromCharCode(Zr)
          }
          return xr
        }
        return mr.decode(or.subarray(Wr, Wr + rr))
      }
      bin(rr) {
        const Wr = this.take(rr);
        return this.bytes.subarray(Wr, Wr + rr)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(rr) {
        this.enter();
        const Wr = [];
        for (let or = 0; or < rr; or++) Wr.push(this.value());
        return this.depth--, Wr
      }
      map(rr) {
        this.enter();
        const Wr = {};
        for (let or = 0; or < rr; or++) {
          const rr = this.value(),
            or = this.value();
          Wr["__proto__" === rr ? "__proto_" : String(rr)] = or
        }
        return this.depth--, Wr
      }
      ext(rr) {
        const Wr = this.view.getInt8(this.take(1)),
          or = this.take(rr);
        if (0 !== Wr) {
          if (-1 === Wr) {
            if (1 === rr) return new Date(NaN);
            if (4 === rr) return new Date(1e3 * this.view.getUint32(or, !1));
            if (8 === rr) {
              const rr = this.view.getUint32(or, !1),
                Wr = rr >>> 2,
                mr = 4294967296 * (3 & rr) + this.view.getUint32(or + 4, !1);
              return new Date(1e3 * mr + Wr / 1e6)
            }
            if (12 === rr) {
              const rr = this.view.getUint32(or, !1),
                Wr = 4294967296 * this.view.getInt32(or + 4, !1) + this.view.getUint32(or + 8, !1);
              return new Date(1e3 * Wr + rr / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${Wr} of ${rr} bytes`)
        }
      }
    }
    const Zr = new TextEncoder,
      dr = -(2n ** 63n),
      Rr = 2n ** 63n - 1n,
      gr = 2n ** 64n - 1n;

    function Xr(rr) {
      const Wr = new nr;
      return Wr.value(rr, 0), Wr.bytes()
    }
    class nr {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(rr, Wr) {
        if (Wr > 512) throw new Error("msgpack: nested too deep");
        switch (typeof rr) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(rr ? 195 : 194);
          case "number":
            return void this.number(rr);
          case "bigint":
            return void this.bigint(rr);
          case "string":
            return void this.string(rr);
          case "object":
            if (null === rr) this.u8(192);
            else if (rr instanceof Uint8Array) this.head(rr.length, 196, -1, 197, 198), this.room(rr.length), this.buf.set(rr, this.at), this.at += rr.length;
            else if (Array.isArray(rr)) {
              this.head(rr.length, 220, 144, 220, 221);
              for (const or of rr) this.value(or, Wr + 1)
            } else {
              var or, mr;
              if (Object.getPrototypeOf(rr) !== Object.prototype && null !== Object.getPrototypeOf(rr)) throw new Error(`msgpack: can't encode a ${null!==(or=null===(mr=rr.constructor)||void 0===mr?void 0:mr.name)&&void 0!==or?or:"object"}`);
              {
                const or = Object.keys(rr);
                this.head(or.length, 222, 128, 222, 223);
                for (const mr of or) this.string(mr), this.value(rr[mr], Wr + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof rr)
        }
      }
      number(rr) {
        Number.isInteger(rr) && rr >= -2147483648 && rr <= 4294967295 ? rr >= 0 ? rr < 128 ? this.u8(rr) : rr < 256 ? (this.u8(204), this.u8(rr)) : rr < 65536 ? (this.u8(205), this.u16(rr)) : (this.u8(206), this.u32(rr)) : rr >= -32 ? this.u8(rr + 256) : rr >= -128 ? (this.u8(208), this.u8(rr + 256)) : rr >= -32768 ? (this.u8(209), this.u16(rr + 65536)) : (this.u8(210), this.u32(rr >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, rr, !1), this.at += 8)
      }
      bigint(rr) {
        const Wr = rr >= dr && rr <= Rr;
        if (!Wr && (rr < 0n || rr > gr)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(Wr ? 211 : 207), this.room(8), Wr ? this.view.setBigInt64(this.at, rr, !1) : this.view.setBigUint64(this.at, rr, !1), this.at += 8
      }
      string(rr) {
        const Wr = Zr.encode(rr);
        this.head(Wr.length, 217, 160, 218, 219), this.room(Wr.length), this.buf.set(Wr, this.at), this.at += Wr.length
      }
      head(rr, Wr, or, mr, xr) {
        or >= 0 && rr < (160 === or ? 32 : 16) ? this.u8(or | rr) : Wr !== mr && rr < 256 ? (this.u8(Wr), this.u8(rr)) : rr < 65536 ? (this.u8(mr), this.u16(rr)) : (this.u8(xr), this.u32(rr))
      }
      room(rr) {
        if (this.at + rr <= this.buf.length) return;
        let Wr = 2 * this.buf.length;
        for (; Wr < this.at + rr;) Wr *= 2;
        const or = new Uint8Array(Wr);
        or.set(this.buf.subarray(0, this.at)), this.buf = or, this.view = new DataView(or.buffer)
      }
      u8(rr) {
        this.room(1), this.buf[this.at++] = rr
      }
      u16(rr) {
        this.room(2), this.view.setUint16(this.at, rr, !1), this.at += 2
      }
      u32(rr) {
        this.room(4), this.view.setUint32(this.at, rr, !1), this.at += 4
      }
    }
  },
  54209: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      joinRoom: () => nr,
      leaveHeldSeat: () => zr,
      resumeRoom: () => Er
    });
    var mr = or(684),
      xr = or(1354),
      Vr = or(8699),
      Zr = or(41960),
      dr = or(6995),
      Rr = or(39887),
      gr = or(42116);
    const Xr = Uint8Array.of(13, ...(0, Zr.e)(mr.h));
    async function nr(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await Sr(rr, Wr, or)
      } catch (xr) {
        var mr;
        const Vr = await (null === (mr = Wr.optionsAfterRefusal) || void 0 === mr ? void 0 : mr.call(Wr, xr));
        if (!Vr) throw xr;
        return Sr(rr, {
          ...Wr,
          joinOptions: Vr
        }, {
          ...or,
          early: void 0
        })
      }
    }
    async function Sr(rr, Wr, or) {
      var mr;
      const {
        signal: Vr
      } = or, Zr = () => (0, gr.i)(Wr.endpoint, Wr.roomName, Wr.joinOptions, or), {
        early: dr
      } = or, Rr = dr ? null !== (mr = await dr.take(Vr)) && void 0 !== mr ? mr : await dr.reserveInstead(Zr, Vr) : await Zr();
      return (0, xr.t)(Vr), Ur(rr, Wr.endpoint, Rr, or, !1)
    }
    async function Er(rr, Wr, or, mr) {
      let Vr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const Zr = await (0, gr.f)(Wr, or, mr, Vr);
      return (0, xr.t)(Vr.signal), Ur(rr, Wr, Zr, Vr, !0)
    }

    function Br(rr, Wr, or) {
      const mr = (0, gr.k)(rr, Wr);
      return or.createSocket ? or.createSocket(mr) : new WebSocket(mr)
    }

    function Nr(rr, Wr, or) {
      var mr;
      let xr = !1;
      return (null !== (mr = rr.setTimer) && void 0 !== mr ? mr : (rr, Wr) => {
        setTimeout(rr, Wr)
      })((() => {
        xr || Wr()
      }), or), () => {
        xr = !0
      }
    }
    async function Ur(rr, Wr, or, mr, Zr) {
      const {
        signal: gr
      } = mr, nr = Br(Wr, or, mr);
      let Sr = !1,
        Er = null,
        Ur = null;
      const zr = [];
      let Dr = !1,
        pr = !1;
      const Kr = rr => {
        var Wr;
        pr = !0, null === (Wr = Ur) || void 0 === Wr || Wr.reject(new Rr.e("the room socket closed before the resume", "closed", rr.code))
      };
      Zr && nr.addEventListener("close", Kr);
      const Lr = (rr, Wr) => {
          var or;
          if (rr === (Zr ? dr.H.Resumed : dr.H.Activated)) Dr = !0, null === (or = Ur) || void 0 === or || or.resolve();
          else if (!Zr || rr !== dr.H.ResumeRefused && rr !== dr.H.Activated)
            if (rr === dr.H.Error) {
              var mr;
              null === (mr = Ur) || void 0 === mr || mr.reject(new Rr.e(`the room refused the join (code ${Wr})`, "roomError", Wr))
            } else {
              var xr;
              null === (xr = Ur) || void 0 === xr || xr.reject(new Rr.e("the room socket closed before the join", "closed", Wr, null, Sr))
            }
          else {
            var Vr;
            null === (Vr = Ur) || void 0 === Vr || Vr.reject(new Rr.r("the core refused the resume: it held no game"))
          }
        },
        lr = rr.onConnection(((rr, Wr, or) => {
          null === Er ? zr.push([rr, Wr, or]) : rr === Er && Lr(Wr, or)
        })),
        Qr = rr.attachSocket(nr);
      if (null === Qr) throw lr(), new Rr.e("the core could not take the room socket", "attach");
      var Fr;
      (Er = Qr, Zr) && (null === (Fr = mr.onAttached) || void 0 === Fr || Fr.call(mr));
      const ar = Zr ? null : new Vr.d((() => {
        var Wr, or;
        null === (Wr = rr.flushNet) || void 0 === Wr || Wr.call(rr), null === (or = Ur) || void 0 === or || or.reject(new Vr.e(Sr ? "socket" : "socket_unopened"))
      }));
      nr.addEventListener("open", (() => {
        Sr = !0, null === ar || void 0 === ar || ar.socketOpened()
      }), {
        once: !0
      });
      let Cr = !1;
      const Ar = () => {
        if (Cr) return;
        if (Cr = !0, lr(), Zr && (nr.removeEventListener("close", Kr), !Dr && !(null !== gr && void 0 !== gr && gr.aborted && (0, xr.c)(gr) instanceof Rr.t))) return void(pr || rr.closeSocket(Qr));
        Dr && rr.leaveRoom(Qr) || rr.sendRaw(Qr, Rr.n) ? Nr(mr, (() => {
          rr.closeSocket(Qr)
        }), Rr.h) : rr.closeSocket(Qr)
      };
      try {
        await new Promise(((Wr, or) => {
          const mr = () => {
            var Wr;
            Zr && (null === (Wr = rr.flushNet) || void 0 === Wr || Wr.call(rr));
            or((0, xr.c)(gr))
          };
          null === gr || void 0 === gr || gr.addEventListener("abort", mr, {
            once: !0
          }), Ur = {
            resolve: () => {
              null === gr || void 0 === gr || gr.removeEventListener("abort", mr), Wr()
            },
            reject: rr => {
              null === gr || void 0 === gr || gr.removeEventListener("abort", mr), or(rr)
            }
          };
          for (const [rr, xr, Vr] of zr.splice(0)) rr === Er && Lr(xr, Vr)
        })), null === ar || void 0 === ar || ar.answered()
      } catch (fr) {
        throw Ar(), fr
      } finally {
        null === ar || void 0 === ar || ar.stop()
      }
      Zr && nr.removeEventListener("close", Kr);
      return {
        conn: Qr,
        seat: or,
        leave: Ar,
        detach: () => {
          Cr = !0, lr()
        },
        endJoinAd: () => !Cr && rr.sendRaw(Qr, Xr)
      }
    }
    async function zr(rr, Wr, or) {
      let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const xr = Br(rr, await (0, gr.f)(rr, Wr, or, mr), mr);
        xr.binaryType = "arraybuffer", await new Promise((rr => {
          const Wr = Nr(mr, (() => {
            xr.close(), rr()
          }), Rr.h);
          xr.addEventListener("open", (() => {
            xr.send(Rr.n)
          })), xr.addEventListener("close", (() => {
            Wr(), rr()
          }))
        }))
      } catch (xr) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", xr)
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);