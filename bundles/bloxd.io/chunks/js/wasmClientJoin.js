export const id = 78;
export const ids = [78];
export const modules = {
  44803: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Vb,
      e: () => Ab
    });
    const Yb = new TextDecoder;

    function Vb(bb) {
      const Lb = new Hb(bb),
        Qb = Lb.value();
      if (Lb.at !== bb.length) throw new Error(`msgpack: ${bb.length-Lb.at} bytes after the value`);
      return Qb
    }
    class Hb {
      constructor(bb) {
        this.bytes = bb, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(bb.buffer, bb.byteOffset, bb.byteLength)
      }
      value() {
        const bb = this.u8();
        if (bb <= 127) return bb;
        if (bb >= 224) return bb - 256;
        if (bb >= 128 && bb <= 143) return this.map(15 & bb);
        if (bb >= 144 && bb <= 159) return this.array(15 & bb);
        if (bb >= 160 && bb <= 191) return this.str(31 & bb);
        switch (bb) {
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
            throw new Error(`msgpack: unknown byte 0x${bb.toString(16)} at ${this.at-1}`)
        }
      }
      take(bb) {
        const Lb = this.at;
        if (Lb + bb > this.bytes.length) throw new Error(`msgpack: ${bb} bytes past the end at ${Lb}`);
        return this.at = Lb + bb, Lb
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
      int64(bb) {
        const Lb = this.take(8);
        return bb ? this.view.getBigInt64(Lb, !1) : this.view.getBigUint64(Lb, !1)
      }
      str(bb) {
        const Lb = this.take(bb),
          Qb = this.bytes;
        if (bb < 16) {
          let Vb = "";
          for (let Hb = Lb; Hb < Lb + bb; Hb++) {
            const Sb = Qb[Hb];
            if (Sb >= 128) return Yb.decode(Qb.subarray(Lb, Lb + bb));
            Vb += String.fromCharCode(Sb)
          }
          return Vb
        }
        return Yb.decode(Qb.subarray(Lb, Lb + bb))
      }
      bin(bb) {
        const Lb = this.take(bb);
        return this.bytes.subarray(Lb, Lb + bb)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(bb) {
        this.enter();
        const Lb = [];
        for (let Qb = 0; Qb < bb; Qb++) Lb.push(this.value());
        return this.depth--, Lb
      }
      map(bb) {
        this.enter();
        const Lb = {};
        for (let Qb = 0; Qb < bb; Qb++) {
          const bb = this.value(),
            Qb = this.value();
          Lb["__proto__" === bb ? "__proto_" : String(bb)] = Qb
        }
        return this.depth--, Lb
      }
      ext(bb) {
        const Lb = this.view.getInt8(this.take(1)),
          Qb = this.take(bb);
        if (0 !== Lb) {
          if (-1 === Lb) {
            if (1 === bb) return new Date(NaN);
            if (4 === bb) return new Date(1e3 * this.view.getUint32(Qb, !1));
            if (8 === bb) {
              const bb = this.view.getUint32(Qb, !1),
                Lb = bb >>> 2,
                Yb = 4294967296 * (3 & bb) + this.view.getUint32(Qb + 4, !1);
              return new Date(1e3 * Yb + Lb / 1e6)
            }
            if (12 === bb) {
              const bb = this.view.getUint32(Qb, !1),
                Lb = 4294967296 * this.view.getInt32(Qb + 4, !1) + this.view.getUint32(Qb + 8, !1);
              return new Date(1e3 * Lb + bb / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${Lb} of ${bb} bytes`)
        }
      }
    }
    const Sb = new TextEncoder,
      rb = -(2n ** 63n),
      fb = 2n ** 63n - 1n,
      mb = 2n ** 64n - 1n;

    function Ab(bb) {
      const Lb = new Fb;
      return Lb.value(bb, 0), Lb.bytes()
    }
    class Fb {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(bb, Lb) {
        if (Lb > 512) throw new Error("msgpack: nested too deep");
        switch (typeof bb) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(bb ? 195 : 194);
          case "number":
            return void this.number(bb);
          case "bigint":
            return void this.bigint(bb);
          case "string":
            return void this.string(bb);
          case "object":
            if (null === bb) this.u8(192);
            else if (bb instanceof Uint8Array) this.head(bb.length, 196, -1, 197, 198), this.room(bb.length), this.buf.set(bb, this.at), this.at += bb.length;
            else if (Array.isArray(bb)) {
              this.head(bb.length, 220, 144, 220, 221);
              for (const Qb of bb) this.value(Qb, Lb + 1)
            } else {
              var Qb, Yb;
              if (Object.getPrototypeOf(bb) !== Object.prototype && null !== Object.getPrototypeOf(bb)) throw new Error(`msgpack: can't encode a ${null!==(Qb=null===(Yb=bb.constructor)||void 0===Yb?void 0:Yb.name)&&void 0!==Qb?Qb:"object"}`);
              {
                const Qb = Object.keys(bb);
                this.head(Qb.length, 222, 128, 222, 223);
                for (const Yb of Qb) this.string(Yb), this.value(bb[Yb], Lb + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof bb)
        }
      }
      number(bb) {
        Number.isInteger(bb) && bb >= -2147483648 && bb <= 4294967295 ? bb >= 0 ? bb < 128 ? this.u8(bb) : bb < 256 ? (this.u8(204), this.u8(bb)) : bb < 65536 ? (this.u8(205), this.u16(bb)) : (this.u8(206), this.u32(bb)) : bb >= -32 ? this.u8(bb + 256) : bb >= -128 ? (this.u8(208), this.u8(bb + 256)) : bb >= -32768 ? (this.u8(209), this.u16(bb + 65536)) : (this.u8(210), this.u32(bb >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, bb, !1), this.at += 8)
      }
      bigint(bb) {
        const Lb = bb >= rb && bb <= fb;
        if (!Lb && (bb < 0n || bb > mb)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(Lb ? 211 : 207), this.room(8), Lb ? this.view.setBigInt64(this.at, bb, !1) : this.view.setBigUint64(this.at, bb, !1), this.at += 8
      }
      string(bb) {
        const Lb = Sb.encode(bb);
        this.head(Lb.length, 217, 160, 218, 219), this.room(Lb.length), this.buf.set(Lb, this.at), this.at += Lb.length
      }
      head(bb, Lb, Qb, Yb, Vb) {
        Qb >= 0 && bb < (160 === Qb ? 32 : 16) ? this.u8(Qb | bb) : Lb !== Yb && bb < 256 ? (this.u8(Lb), this.u8(bb)) : bb < 65536 ? (this.u8(Yb), this.u16(bb)) : (this.u8(Vb), this.u32(bb))
      }
      room(bb) {
        if (this.at + bb <= this.buf.length) return;
        let Lb = 2 * this.buf.length;
        for (; Lb < this.at + bb;) Lb *= 2;
        const Qb = new Uint8Array(Lb);
        Qb.set(this.buf.subarray(0, this.at)), this.buf = Qb, this.view = new DataView(Qb.buffer)
      }
      u8(bb) {
        this.room(1), this.buf[this.at++] = bb
      }
      u16(bb) {
        this.room(2), this.view.setUint16(this.at, bb, !1), this.at += 2
      }
      u32(bb) {
        this.room(4), this.view.setUint32(this.at, bb, !1), this.at += 4
      }
    }
  },
  58173: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      joinRoom: () => Fb,
      leaveHeldSeat: () => ib,
      resumeRoom: () => Xb
    });
    var Yb = Qb(725),
      Vb = Qb(1497),
      Hb = Qb(8486),
      Sb = Qb(44803),
      rb = Qb(6814),
      fb = Qb(39491),
      mb = Qb(44906);
    const Ab = Uint8Array.of(13, ...(0, Sb.e)(Yb.f));
    async function Fb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await wb(bb, Lb, Qb)
      } catch (Vb) {
        var Yb;
        const Hb = await (null === (Yb = Lb.optionsAfterRefusal) || void 0 === Yb ? void 0 : Yb.call(Lb, Vb));
        if (!Hb) throw Vb;
        return wb(bb, {
          ...Lb,
          joinOptions: Hb
        }, {
          ...Qb,
          early: void 0
        })
      }
    }
    async function wb(bb, Lb, Qb) {
      var Yb;
      const {
        signal: Hb
      } = Qb, Sb = () => (0, mb.i)(Lb.endpoint, Lb.roomName, Lb.joinOptions, Qb), {
        early: rb
      } = Qb, fb = rb ? null !== (Yb = await rb.take(Hb)) && void 0 !== Yb ? Yb : await rb.reserveInstead(Sb, Hb) : await Sb();
      return (0, Vb.t)(Hb), kb(bb, Lb.endpoint, fb, Qb, !1)
    }
    async function Xb(bb, Lb, Qb, Yb) {
      let Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const Sb = await (0, mb.f)(Lb, Qb, Yb, Hb);
      return (0, Vb.t)(Hb.signal), kb(bb, Lb, Sb, Hb, !0)
    }

    function Gb(bb, Lb, Qb) {
      const Yb = (0, mb.m)(bb, Lb);
      return Qb.createSocket ? Qb.createSocket(Yb) : new WebSocket(Yb)
    }

    function Tb(bb, Lb, Qb) {
      var Yb;
      let Vb = !1;
      return (null !== (Yb = bb.setTimer) && void 0 !== Yb ? Yb : (bb, Lb) => {
        setTimeout(bb, Lb)
      })((() => {
        Vb || Lb()
      }), Qb), () => {
        Vb = !0
      }
    }
    async function kb(bb, Lb, Qb, Yb, Sb) {
      const {
        signal: mb
      } = Yb, Fb = Gb(Lb, Qb, Yb);
      let wb = !1,
        Xb = null,
        kb = null;
      const ib = [];
      let ab = !1,
        lb = !1;
      const Nb = bb => {
        var Lb;
        lb = !0, null === (Lb = kb) || void 0 === Lb || Lb.reject(new fb.c("the room socket closed before the resume", "closed", bb.code))
      };
      Sb && Fb.addEventListener("close", Nb);
      const sb = (bb, Lb) => {
          var Qb;
          if (bb === (Sb ? rb.A.Resumed : rb.A.Activated)) ab = !0, null === (Qb = kb) || void 0 === Qb || Qb.resolve();
          else if (!Sb || bb !== rb.A.ResumeRefused && bb !== rb.A.Activated)
            if (bb === rb.A.Error) {
              var Yb;
              null === (Yb = kb) || void 0 === Yb || Yb.reject(new fb.c(`the room refused the join (code ${Lb})`, "roomError", Lb))
            } else {
              var Vb;
              null === (Vb = kb) || void 0 === Vb || Vb.reject(new fb.c("the room socket closed before the join", "closed", Lb, null, wb))
            }
          else {
            var Hb;
            null === (Hb = kb) || void 0 === Hb || Hb.reject(new fb.q("the core refused the resume: it held no game"))
          }
        },
        xb = bb.onConnection(((bb, Lb, Qb) => {
          null === Xb ? ib.push([bb, Lb, Qb]) : bb === Xb && sb(Lb, Qb)
        })),
        zb = bb.attachSocket(Fb);
      if (null === zb) throw xb(), new fb.c("the core could not take the room socket", "attach");
      var Pb;
      (Xb = zb, Sb) && (null === (Pb = Yb.onAttached) || void 0 === Pb || Pb.call(Yb));
      const gb = Sb ? null : new Hb.e((() => {
        var Lb, Qb;
        null === (Lb = bb.flushNet) || void 0 === Lb || Lb.call(bb), null === (Qb = kb) || void 0 === Qb || Qb.reject(new Hb.f(wb ? "socket" : "socket_unopened"))
      }));
      Fb.addEventListener("open", (() => {
        wb = !0, null === gb || void 0 === gb || gb.socketOpened()
      }), {
        once: !0
      });
      let Jb = !1;
      const eb = () => {
        if (Jb) return;
        if (Jb = !0, xb(), Sb && (Fb.removeEventListener("close", Nb), !ab && !(null !== mb && void 0 !== mb && mb.aborted && (0, Vb.e)(mb) instanceof fb.r))) return void(lb || bb.closeSocket(zb));
        ab && bb.leaveRoom(zb) || bb.sendRaw(zb, fb.l) ? Tb(Yb, (() => {
          bb.closeSocket(zb)
        }), fb.g) : bb.closeSocket(zb)
      };
      try {
        await new Promise(((Lb, Qb) => {
          const Yb = () => {
            var Lb;
            Sb && (null === (Lb = bb.flushNet) || void 0 === Lb || Lb.call(bb));
            Qb((0, Vb.e)(mb))
          };
          null === mb || void 0 === mb || mb.addEventListener("abort", Yb, {
            once: !0
          }), kb = {
            resolve: () => {
              null === mb || void 0 === mb || mb.removeEventListener("abort", Yb), Lb()
            },
            reject: bb => {
              null === mb || void 0 === mb || mb.removeEventListener("abort", Yb), Qb(bb)
            }
          };
          for (const [bb, Vb, Hb] of ib.splice(0)) bb === Xb && sb(Vb, Hb)
        })), null === gb || void 0 === gb || gb.answered()
      } catch (Kb) {
        throw eb(), Kb
      } finally {
        null === gb || void 0 === gb || gb.stop()
      }
      Sb && Fb.removeEventListener("close", Nb);
      return {
        conn: zb,
        seat: Qb,
        leave: eb,
        detach: () => {
          Jb = !0, xb()
        },
        endJoinAd: () => !Jb && bb.sendRaw(zb, Ab)
      }
    }
    async function ib(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const Vb = Gb(bb, await (0, mb.f)(bb, Lb, Qb, Yb), Yb);
        Vb.binaryType = "arraybuffer", await new Promise((bb => {
          const Lb = Tb(Yb, (() => {
            Vb.close(), bb()
          }), fb.g);
          Vb.addEventListener("open", (() => {
            Vb.send(fb.l)
          })), Vb.addEventListener("close", (() => {
            Lb(), bb()
          }))
        }))
      } catch (Vb) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", Vb)
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);