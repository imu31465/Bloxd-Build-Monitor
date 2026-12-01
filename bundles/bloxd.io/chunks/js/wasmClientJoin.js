export const id = 74;
export const ids = [74];
export const modules = {
  43388: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => sr,
      d: () => Rr
    });
    const pr = new TextDecoder;

    function sr(rr) {
      const Lr = new Kr(rr),
        tr = Lr.value();
      if (Lr.at !== rr.length) throw new Error(`msgpack: ${rr.length-Lr.at} bytes after the value`);
      return tr
    }
    class Kr {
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
        const Lr = this.at;
        if (Lr + rr > this.bytes.length) throw new Error(`msgpack: ${rr} bytes past the end at ${Lr}`);
        return this.at = Lr + rr, Lr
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
        const Lr = this.take(8);
        return rr ? this.view.getBigInt64(Lr, !1) : this.view.getBigUint64(Lr, !1)
      }
      str(rr) {
        const Lr = this.take(rr),
          tr = this.bytes;
        if (rr < 16) {
          let sr = "";
          for (let Kr = Lr; Kr < Lr + rr; Kr++) {
            const Cr = tr[Kr];
            if (Cr >= 128) return pr.decode(tr.subarray(Lr, Lr + rr));
            sr += String.fromCharCode(Cr)
          }
          return sr
        }
        return pr.decode(tr.subarray(Lr, Lr + rr))
      }
      bin(rr) {
        const Lr = this.take(rr);
        return this.bytes.subarray(Lr, Lr + rr)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(rr) {
        this.enter();
        const Lr = [];
        for (let tr = 0; tr < rr; tr++) Lr.push(this.value());
        return this.depth--, Lr
      }
      map(rr) {
        this.enter();
        const Lr = {};
        for (let tr = 0; tr < rr; tr++) {
          const rr = this.value(),
            tr = this.value();
          Lr["__proto__" === rr ? "__proto_" : String(rr)] = tr
        }
        return this.depth--, Lr
      }
      ext(rr) {
        const Lr = this.view.getInt8(this.take(1)),
          tr = this.take(rr);
        if (0 !== Lr) {
          if (-1 === Lr) {
            if (1 === rr) return new Date(NaN);
            if (4 === rr) return new Date(1e3 * this.view.getUint32(tr, !1));
            if (8 === rr) {
              const rr = this.view.getUint32(tr, !1),
                Lr = rr >>> 2,
                pr = 4294967296 * (3 & rr) + this.view.getUint32(tr + 4, !1);
              return new Date(1e3 * pr + Lr / 1e6)
            }
            if (12 === rr) {
              const rr = this.view.getUint32(tr, !1),
                Lr = 4294967296 * this.view.getInt32(tr + 4, !1) + this.view.getUint32(tr + 8, !1);
              return new Date(1e3 * Lr + rr / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${Lr} of ${rr} bytes`)
        }
      }
    }
    const Cr = new TextEncoder,
      br = -(2n ** 63n),
      kr = 2n ** 63n - 1n,
      Sr = 2n ** 64n - 1n;

    function Rr(rr) {
      const Lr = new Nr;
      return Lr.value(rr, 0), Lr.bytes()
    }
    class Nr {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(rr, Lr) {
        if (Lr > 512) throw new Error("msgpack: nested too deep");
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
              for (const tr of rr) this.value(tr, Lr + 1)
            } else {
              var tr, pr;
              if (Object.getPrototypeOf(rr) !== Object.prototype && null !== Object.getPrototypeOf(rr)) throw new Error(`msgpack: can't encode a ${null!==(tr=null===(pr=rr.constructor)||void 0===pr?void 0:pr.name)&&void 0!==tr?tr:"object"}`);
              {
                const tr = Object.keys(rr);
                this.head(tr.length, 222, 128, 222, 223);
                for (const pr of tr) this.string(pr), this.value(rr[pr], Lr + 1)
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
        const Lr = rr >= br && rr <= kr;
        if (!Lr && (rr < 0n || rr > Sr)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(Lr ? 211 : 207), this.room(8), Lr ? this.view.setBigInt64(this.at, rr, !1) : this.view.setBigUint64(this.at, rr, !1), this.at += 8
      }
      string(rr) {
        const Lr = Cr.encode(rr);
        this.head(Lr.length, 217, 160, 218, 219), this.room(Lr.length), this.buf.set(Lr, this.at), this.at += Lr.length
      }
      head(rr, Lr, tr, pr, sr) {
        tr >= 0 && rr < (160 === tr ? 32 : 16) ? this.u8(tr | rr) : Lr !== pr && rr < 256 ? (this.u8(Lr), this.u8(rr)) : rr < 65536 ? (this.u8(pr), this.u16(rr)) : (this.u8(sr), this.u32(rr))
      }
      room(rr) {
        if (this.at + rr <= this.buf.length) return;
        let Lr = 2 * this.buf.length;
        for (; Lr < this.at + rr;) Lr *= 2;
        const tr = new Uint8Array(Lr);
        tr.set(this.buf.subarray(0, this.at)), this.buf = tr, this.view = new DataView(tr.buffer)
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
  55833: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      joinRoom: () => Nr,
      leaveHeldSeat: () => Zr,
      resumeRoom: () => qr
    });
    var pr = tr(160),
      sr = tr(1344),
      Kr = tr(7747),
      Cr = tr(43388),
      br = tr(6077),
      kr = tr(38425),
      Sr = tr(43515);
    const Rr = Uint8Array.of(13, ...(0, Cr.d)(pr.g));
    async function Nr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await yr(rr, Lr, tr)
      } catch (sr) {
        var pr;
        const Kr = await (null === (pr = Lr.optionsAfterRefusal) || void 0 === pr ? void 0 : pr.call(Lr, sr));
        if (!Kr) throw sr;
        return yr(rr, {
          ...Lr,
          joinOptions: Kr
        }, {
          ...tr,
          early: void 0
        })
      }
    }
    async function yr(rr, Lr, tr) {
      var pr;
      const {
        signal: Kr
      } = tr, Cr = () => (0, Sr.i)(Lr.endpoint, Lr.roomName, Lr.joinOptions, tr), {
        early: br
      } = tr, kr = br ? null !== (pr = await br.take(Kr)) && void 0 !== pr ? pr : await br.reserveInstead(Cr, Kr) : await Cr();
      return (0, sr.s)(Kr), er(rr, Lr.endpoint, kr, tr, !1)
    }
    async function qr(rr, Lr, tr, pr) {
      let Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const Cr = await (0, Sr.h)(Lr, tr, pr, Kr);
      return (0, sr.s)(Kr.signal), er(rr, Lr, Cr, Kr, !0)
    }

    function Br(rr, Lr, tr) {
      const pr = (0, Sr.l)(rr, Lr);
      return tr.createSocket ? tr.createSocket(pr) : new WebSocket(pr)
    }

    function ar(rr, Lr, tr) {
      var pr;
      let sr = !1;
      return (null !== (pr = rr.setTimer) && void 0 !== pr ? pr : (rr, Lr) => {
        setTimeout(rr, Lr)
      })((() => {
        sr || Lr()
      }), tr), () => {
        sr = !0
      }
    }
    async function er(rr, Lr, tr, pr, Cr) {
      const {
        signal: Sr
      } = pr, Nr = Br(Lr, tr, pr);
      let yr = !1,
        qr = null,
        er = null;
      const Zr = [];
      let vr = !1,
        wr = !1;
      const xr = rr => {
        var Lr;
        wr = !0, null === (Lr = er) || void 0 === Lr || Lr.reject(new kr.c("the room socket closed before the resume", "closed", rr.code))
      };
      Cr && Nr.addEventListener("close", xr);
      const jr = (rr, Lr) => {
          var tr;
          if (rr === (Cr ? br.L.Resumed : br.L.Activated)) vr = !0, null === (tr = er) || void 0 === tr || tr.resolve();
          else if (!Cr || rr !== br.L.ResumeRefused && rr !== br.L.Activated)
            if (rr === br.L.Error) {
              var pr;
              null === (pr = er) || void 0 === pr || pr.reject(new kr.c(`the room refused the join (code ${Lr})`, "roomError", Lr))
            } else {
              var sr;
              null === (sr = er) || void 0 === sr || sr.reject(new kr.c("the room socket closed before the join", "closed", Lr, null, yr))
            }
          else {
            var Kr;
            null === (Kr = er) || void 0 === Kr || Kr.reject(new kr.m("the core refused the resume: it held no game"))
          }
        },
        gr = rr.onConnection(((rr, Lr, tr) => {
          null === qr ? Zr.push([rr, Lr, tr]) : rr === qr && jr(Lr, tr)
        })),
        cr = rr.attachSocket(Nr);
      if (null === cr) throw gr(), new kr.c("the core could not take the room socket", "attach");
      var lr;
      (qr = cr, Cr) && (null === (lr = pr.onAttached) || void 0 === lr || lr.call(pr));
      const fr = Cr ? null : new Kr.e((() => {
        var Lr, tr;
        null === (Lr = rr.flushNet) || void 0 === Lr || Lr.call(rr), null === (tr = er) || void 0 === tr || tr.reject(new Kr.i(yr ? "socket" : "socket_unopened"))
      }));
      Nr.addEventListener("open", (() => {
        yr = !0, null === fr || void 0 === fr || fr.socketOpened()
      }), {
        once: !0
      });
      let ur = !1;
      const Hr = () => {
        if (ur) return;
        if (ur = !0, gr(), Cr && (Nr.removeEventListener("close", xr), !vr && !(null !== Sr && void 0 !== Sr && Sr.aborted && (0, sr.g)(Sr) instanceof kr.p))) return void(wr || rr.closeSocket(cr));
        vr && rr.leaveRoom(cr) || rr.sendRaw(cr, kr.i) ? ar(pr, (() => {
          rr.closeSocket(cr)
        }), kr.d) : rr.closeSocket(cr)
      };
      try {
        await new Promise(((Lr, tr) => {
          const pr = () => {
            var Lr;
            Cr && (null === (Lr = rr.flushNet) || void 0 === Lr || Lr.call(rr));
            tr((0, sr.g)(Sr))
          };
          null === Sr || void 0 === Sr || Sr.addEventListener("abort", pr, {
            once: !0
          }), er = {
            resolve: () => {
              null === Sr || void 0 === Sr || Sr.removeEventListener("abort", pr), Lr()
            },
            reject: rr => {
              null === Sr || void 0 === Sr || Sr.removeEventListener("abort", pr), tr(rr)
            }
          };
          for (const [rr, sr, Kr] of Zr.splice(0)) rr === qr && jr(sr, Kr)
        })), null === fr || void 0 === fr || fr.answered()
      } catch (Er) {
        throw Hr(), Er
      } finally {
        null === fr || void 0 === fr || fr.stop()
      }
      Cr && Nr.removeEventListener("close", xr);
      return {
        conn: cr,
        seat: tr,
        leave: Hr,
        detach: () => {
          ur = !0, gr()
        },
        endJoinAd: () => !ur && rr.sendRaw(cr, Rr)
      }
    }
    async function Zr(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const sr = Br(rr, await (0, Sr.h)(rr, Lr, tr, pr), pr);
        sr.binaryType = "arraybuffer", await new Promise((rr => {
          const Lr = ar(pr, (() => {
            sr.close(), rr()
          }), kr.d);
          sr.addEventListener("open", (() => {
            sr.send(kr.i)
          })), sr.addEventListener("close", (() => {
            Lr(), rr()
          }))
        }))
      } catch (sr) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", sr)
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);