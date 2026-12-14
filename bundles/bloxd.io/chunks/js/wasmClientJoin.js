export const id = 80;
export const ids = [80];
export const modules = {
  42929: (pp, op, gp) => {
    gp.d(op, {
      e: () => Tp,
      i: () => Ip
    });
    const Zp = new TextDecoder;

    function Tp(pp) {
      const op = new zp(pp),
        gp = op.value();
      if (op.at !== pp.length) throw new Error(`msgpack: ${pp.length-op.at} bytes after the value`);
      return gp
    }
    class zp {
      constructor(pp) {
        this.bytes = pp, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(pp.buffer, pp.byteOffset, pp.byteLength)
      }
      value() {
        const pp = this.u8();
        if (pp <= 127) return pp;
        if (pp >= 224) return pp - 256;
        if (pp >= 128 && pp <= 143) return this.map(15 & pp);
        if (pp >= 144 && pp <= 159) return this.array(15 & pp);
        if (pp >= 160 && pp <= 191) return this.str(31 & pp);
        switch (pp) {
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
            throw new Error(`msgpack: unknown byte 0x${pp.toString(16)} at ${this.at-1}`)
        }
      }
      take(pp) {
        const op = this.at;
        if (op + pp > this.bytes.length) throw new Error(`msgpack: ${pp} bytes past the end at ${op}`);
        return this.at = op + pp, op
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
      int64(pp) {
        const op = this.take(8);
        return pp ? this.view.getBigInt64(op, !1) : this.view.getBigUint64(op, !1)
      }
      str(pp) {
        const op = this.take(pp),
          gp = this.bytes;
        if (pp < 16) {
          let Tp = "";
          for (let zp = op; zp < op + pp; zp++) {
            const Op = gp[zp];
            if (Op >= 128) return Zp.decode(gp.subarray(op, op + pp));
            Tp += String.fromCharCode(Op)
          }
          return Tp
        }
        return Zp.decode(gp.subarray(op, op + pp))
      }
      bin(pp) {
        const op = this.take(pp);
        return this.bytes.subarray(op, op + pp)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(pp) {
        this.enter();
        const op = [];
        for (let gp = 0; gp < pp; gp++) op.push(this.value());
        return this.depth--, op
      }
      map(pp) {
        this.enter();
        const op = {};
        for (let gp = 0; gp < pp; gp++) {
          const pp = this.value(),
            gp = this.value();
          op["__proto__" === pp ? "__proto_" : String(pp)] = gp
        }
        return this.depth--, op
      }
      ext(pp) {
        const op = this.view.getInt8(this.take(1)),
          gp = this.take(pp);
        if (0 !== op) {
          if (-1 === op) {
            if (1 === pp) return new Date(NaN);
            if (4 === pp) return new Date(1e3 * this.view.getUint32(gp, !1));
            if (8 === pp) {
              const pp = this.view.getUint32(gp, !1),
                op = pp >>> 2,
                Zp = 4294967296 * (3 & pp) + this.view.getUint32(gp + 4, !1);
              return new Date(1e3 * Zp + op / 1e6)
            }
            if (12 === pp) {
              const pp = this.view.getUint32(gp, !1),
                op = 4294967296 * this.view.getInt32(gp + 4, !1) + this.view.getUint32(gp + 8, !1);
              return new Date(1e3 * op + pp / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${op} of ${pp} bytes`)
        }
      }
    }
    const Op = new TextEncoder,
      Dp = -(2n ** 63n),
      ap = 2n ** 63n - 1n,
      Bp = 2n ** 64n - 1n;

    function Ip(pp) {
      const op = new lp;
      return op.value(pp, 0), op.bytes()
    }
    class lp {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(pp, op) {
        if (op > 512) throw new Error("msgpack: nested too deep");
        switch (typeof pp) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(pp ? 195 : 194);
          case "number":
            return void this.number(pp);
          case "bigint":
            return void this.bigint(pp);
          case "string":
            return void this.string(pp);
          case "object":
            if (null === pp) this.u8(192);
            else if (pp instanceof Uint8Array) this.head(pp.length, 196, -1, 197, 198), this.room(pp.length), this.buf.set(pp, this.at), this.at += pp.length;
            else if (Array.isArray(pp)) {
              this.head(pp.length, 220, 144, 220, 221);
              for (const gp of pp) this.value(gp, op + 1)
            } else {
              var gp, Zp;
              if (Object.getPrototypeOf(pp) !== Object.prototype && null !== Object.getPrototypeOf(pp)) throw new Error(`msgpack: can't encode a ${null!==(gp=null===(Zp=pp.constructor)||void 0===Zp?void 0:Zp.name)&&void 0!==gp?gp:"object"}`);
              {
                const gp = Object.keys(pp);
                this.head(gp.length, 222, 128, 222, 223);
                for (const Zp of gp) this.string(Zp), this.value(pp[Zp], op + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof pp)
        }
      }
      number(pp) {
        Number.isInteger(pp) && pp >= -2147483648 && pp <= 4294967295 ? pp >= 0 ? pp < 128 ? this.u8(pp) : pp < 256 ? (this.u8(204), this.u8(pp)) : pp < 65536 ? (this.u8(205), this.u16(pp)) : (this.u8(206), this.u32(pp)) : pp >= -32 ? this.u8(pp + 256) : pp >= -128 ? (this.u8(208), this.u8(pp + 256)) : pp >= -32768 ? (this.u8(209), this.u16(pp + 65536)) : (this.u8(210), this.u32(pp >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, pp, !1), this.at += 8)
      }
      bigint(pp) {
        const op = pp >= Dp && pp <= ap;
        if (!op && (pp < 0n || pp > Bp)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(op ? 211 : 207), this.room(8), op ? this.view.setBigInt64(this.at, pp, !1) : this.view.setBigUint64(this.at, pp, !1), this.at += 8
      }
      string(pp) {
        const op = Op.encode(pp);
        this.head(op.length, 217, 160, 218, 219), this.room(op.length), this.buf.set(op, this.at), this.at += op.length
      }
      head(pp, op, gp, Zp, Tp) {
        gp >= 0 && pp < (160 === gp ? 32 : 16) ? this.u8(gp | pp) : op !== Zp && pp < 256 ? (this.u8(op), this.u8(pp)) : pp < 65536 ? (this.u8(Zp), this.u16(pp)) : (this.u8(Tp), this.u32(pp))
      }
      room(pp) {
        if (this.at + pp <= this.buf.length) return;
        let op = 2 * this.buf.length;
        for (; op < this.at + pp;) op *= 2;
        const gp = new Uint8Array(op);
        gp.set(this.buf.subarray(0, this.at)), this.buf = gp, this.view = new DataView(gp.buffer)
      }
      u8(pp) {
        this.room(1), this.buf[this.at++] = pp
      }
      u16(pp) {
        this.room(2), this.view.setUint16(this.at, pp, !1), this.at += 2
      }
      u32(pp) {
        this.room(4), this.view.setUint32(this.at, pp, !1), this.at += 4
      }
    }
  },
  55555: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      joinRoom: () => lp,
      leaveHeldSeat: () => Up,
      resumeRoom: () => jp
    });
    var Zp = gp(762),
      Tp = gp(1549),
      zp = gp(9091),
      Op = gp(42929),
      Dp = gp(7417),
      ap = gp(40931),
      Bp = gp(43087);
    const Ip = Uint8Array.of(13, ...(0, Op.i)(Zp.f));
    async function lp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await bp(pp, op, gp)
      } catch (Tp) {
        var Zp;
        const zp = await (null === (Zp = op.optionsAfterRefusal) || void 0 === Zp ? void 0 : Zp.call(op, Tp));
        if (!zp) throw Tp;
        return bp(pp, {
          ...op,
          joinOptions: zp
        }, {
          ...gp,
          early: void 0
        })
      }
    }
    async function bp(pp, op, gp) {
      var Zp;
      const {
        signal: zp
      } = gp, Op = () => (0, Bp.e)(op.endpoint, op.roomName, op.joinOptions, gp), {
        early: Dp
      } = gp, ap = Dp ? null !== (Zp = await Dp.take(zp)) && void 0 !== Zp ? Zp : await Dp.reserveInstead(Op, zp) : await Op();
      return (0, Tp.s)(zp), ip(pp, op.endpoint, ap, gp, !1)
    }
    async function jp(pp, op, gp, Zp) {
      let zp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const Op = await (0, Bp.d)(op, gp, Zp, zp);
      return (0, Tp.s)(zp.signal), ip(pp, op, Op, zp, !0)
    }

    function qp(pp, op, gp) {
      const Zp = (0, Bp.i)(pp, op);
      return gp.createSocket ? gp.createSocket(Zp) : new WebSocket(Zp)
    }

    function Cp(pp, op, gp) {
      var Zp;
      let Tp = !1;
      return (null !== (Zp = pp.setTimer) && void 0 !== Zp ? Zp : (pp, op) => {
        setTimeout(pp, op)
      })((() => {
        Tp || op()
      }), gp), () => {
        Tp = !0
      }
    }
    async function ip(pp, op, gp, Zp, Op) {
      const {
        signal: Bp
      } = Zp, lp = qp(op, gp, Zp);
      let bp = !1,
        jp = null,
        ip = null;
      const Up = [];
      let rp = !1,
        dp = !1;
      const Vp = pp => {
        var op;
        dp = !0, null === (op = ip) || void 0 === op || op.reject(new ap.b("the room socket closed before the resume", "closed", pp.code))
      };
      Op && lp.addEventListener("close", Vp);
      const vp = (pp, op) => {
          var gp;
          if (pp === (Op ? Dp.G.Resumed : Dp.G.Activated)) rp = !0, null === (gp = ip) || void 0 === gp || gp.resolve();
          else if (!Op || pp !== Dp.G.ResumeRefused && pp !== Dp.G.Activated)
            if (pp === Dp.G.Error) {
              var Zp;
              null === (Zp = ip) || void 0 === Zp || Zp.reject(new ap.b(`the room refused the join (code ${op})`, "roomError", op))
            } else {
              var Tp;
              null === (Tp = ip) || void 0 === Tp || Tp.reject(new ap.b("the room socket closed before the join", "closed", op, null, bp))
            }
          else {
            var zp;
            null === (zp = ip) || void 0 === zp || zp.reject(new ap.o("the core refused the resume: it held no game"))
          }
        },
        Sp = pp.onConnection(((pp, op, gp) => {
          null === jp ? Up.push([pp, op, gp]) : pp === jp && vp(op, gp)
        })),
        Rp = pp.attachSocket(lp);
      if (null === Rp) throw Sp(), new ap.b("the core could not take the room socket", "attach");
      var Fp;
      (jp = Rp, Op) && (null === (Fp = Zp.onAttached) || void 0 === Fp || Fp.call(Zp));
      const Ap = Op ? null : new zp.d((() => {
        var op, gp;
        null === (op = pp.flushNet) || void 0 === op || op.call(pp), null === (gp = ip) || void 0 === gp || gp.reject(new zp.g(bp ? "socket" : "socket_unopened"))
      }));
      lp.addEventListener("open", (() => {
        bp = !0, null === Ap || void 0 === Ap || Ap.socketOpened()
      }), {
        once: !0
      });
      let yp = !1;
      const sp = () => {
        if (yp) return;
        if (yp = !0, Sp(), Op && (lp.removeEventListener("close", Vp), !rp && !(null !== Bp && void 0 !== Bp && Bp.aborted && (0, Tp.d)(Bp) instanceof ap.p))) return void(dp || pp.closeSocket(Rp));
        rp && pp.leaveRoom(Rp) || pp.sendRaw(Rp, ap.j) ? Cp(Zp, (() => {
          pp.closeSocket(Rp)
        }), ap.f) : pp.closeSocket(Rp)
      };
      try {
        await new Promise(((op, gp) => {
          const Zp = () => {
            var op;
            Op && (null === (op = pp.flushNet) || void 0 === op || op.call(pp));
            gp((0, Tp.d)(Bp))
          };
          null === Bp || void 0 === Bp || Bp.addEventListener("abort", Zp, {
            once: !0
          }), ip = {
            resolve: () => {
              null === Bp || void 0 === Bp || Bp.removeEventListener("abort", Zp), op()
            },
            reject: pp => {
              null === Bp || void 0 === Bp || Bp.removeEventListener("abort", Zp), gp(pp)
            }
          };
          for (const [pp, Tp, zp] of Up.splice(0)) pp === jp && vp(Tp, zp)
        })), null === Ap || void 0 === Ap || Ap.answered()
      } catch (Jp) {
        throw sp(), Jp
      } finally {
        null === Ap || void 0 === Ap || Ap.stop()
      }
      Op && lp.removeEventListener("close", Vp);
      return {
        conn: Rp,
        seat: gp,
        leave: sp,
        detach: () => {
          yp = !0, Sp()
        },
        endJoinAd: () => !yp && pp.sendRaw(Rp, Ip)
      }
    }
    async function Up(pp, op, gp) {
      let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const Tp = qp(pp, await (0, Bp.d)(pp, op, gp, Zp), Zp);
        Tp.binaryType = "arraybuffer", await new Promise((pp => {
          const op = Cp(Zp, (() => {
            Tp.close(), pp()
          }), ap.f);
          Tp.addEventListener("open", (() => {
            Tp.send(ap.j)
          })), Tp.addEventListener("close", (() => {
            op(), pp()
          }))
        }))
      } catch (Tp) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", Tp)
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);