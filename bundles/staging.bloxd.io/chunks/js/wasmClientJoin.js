export const id = 80;
export const ids = [80];
export const modules = {
  41911: (ff, tf, If) => {
    If.d(tf, {
      e: () => ef,
      g: () => sf
    });
    const bf = new TextDecoder;

    function ef(ff) {
      const tf = new Lf(ff),
        If = tf.value();
      if (tf.at !== ff.length) throw new Error(`msgpack: ${ff.length-tf.at} bytes after the value`);
      return If
    }
    class Lf {
      constructor(ff) {
        this.bytes = ff, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(ff.buffer, ff.byteOffset, ff.byteLength)
      }
      value() {
        const ff = this.u8();
        if (ff <= 127) return ff;
        if (ff >= 224) return ff - 256;
        if (ff >= 128 && ff <= 143) return this.map(15 & ff);
        if (ff >= 144 && ff <= 159) return this.array(15 & ff);
        if (ff >= 160 && ff <= 191) return this.str(31 & ff);
        switch (ff) {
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
            throw new Error(`msgpack: unknown byte 0x${ff.toString(16)} at ${this.at-1}`)
        }
      }
      take(ff) {
        const tf = this.at;
        if (tf + ff > this.bytes.length) throw new Error(`msgpack: ${ff} bytes past the end at ${tf}`);
        return this.at = tf + ff, tf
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
      int64(ff) {
        const tf = this.take(8);
        return ff ? this.view.getBigInt64(tf, !1) : this.view.getBigUint64(tf, !1)
      }
      str(ff) {
        const tf = this.take(ff),
          If = this.bytes;
        if (ff < 16) {
          let ef = "";
          for (let Lf = tf; Lf < tf + ff; Lf++) {
            const nf = If[Lf];
            if (nf >= 128) return bf.decode(If.subarray(tf, tf + ff));
            ef += String.fromCharCode(nf)
          }
          return ef
        }
        return bf.decode(If.subarray(tf, tf + ff))
      }
      bin(ff) {
        const tf = this.take(ff);
        return this.bytes.subarray(tf, tf + ff)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(ff) {
        this.enter();
        const tf = [];
        for (let If = 0; If < ff; If++) tf.push(this.value());
        return this.depth--, tf
      }
      map(ff) {
        this.enter();
        const tf = {};
        for (let If = 0; If < ff; If++) {
          const ff = this.value(),
            If = this.value();
          tf["__proto__" === ff ? "__proto_" : String(ff)] = If
        }
        return this.depth--, tf
      }
      ext(ff) {
        const tf = this.view.getInt8(this.take(1)),
          If = this.take(ff);
        if (0 !== tf) {
          if (-1 === tf) {
            if (1 === ff) return new Date(NaN);
            if (4 === ff) return new Date(1e3 * this.view.getUint32(If, !1));
            if (8 === ff) {
              const ff = this.view.getUint32(If, !1),
                tf = ff >>> 2,
                bf = 4294967296 * (3 & ff) + this.view.getUint32(If + 4, !1);
              return new Date(1e3 * bf + tf / 1e6)
            }
            if (12 === ff) {
              const ff = this.view.getUint32(If, !1),
                tf = 4294967296 * this.view.getInt32(If + 4, !1) + this.view.getUint32(If + 8, !1);
              return new Date(1e3 * tf + ff / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${tf} of ${ff} bytes`)
        }
      }
    }
    const nf = new TextEncoder,
      Ef = -(2n ** 63n),
      af = 2n ** 63n - 1n,
      df = 2n ** 64n - 1n;

    function sf(ff) {
      const tf = new Df;
      return tf.value(ff, 0), tf.bytes()
    }
    class Df {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(ff, tf) {
        if (tf > 512) throw new Error("msgpack: nested too deep");
        switch (typeof ff) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(ff ? 195 : 194);
          case "number":
            return void this.number(ff);
          case "bigint":
            return void this.bigint(ff);
          case "string":
            return void this.string(ff);
          case "object":
            if (null === ff) this.u8(192);
            else if (ff instanceof Uint8Array) this.head(ff.length, 196, -1, 197, 198), this.room(ff.length), this.buf.set(ff, this.at), this.at += ff.length;
            else if (Array.isArray(ff)) {
              this.head(ff.length, 220, 144, 220, 221);
              for (const If of ff) this.value(If, tf + 1)
            } else {
              var If, bf;
              if (Object.getPrototypeOf(ff) !== Object.prototype && null !== Object.getPrototypeOf(ff)) throw new Error(`msgpack: can't encode a ${null!==(If=null===(bf=ff.constructor)||void 0===bf?void 0:bf.name)&&void 0!==If?If:"object"}`);
              {
                const If = Object.keys(ff);
                this.head(If.length, 222, 128, 222, 223);
                for (const bf of If) this.string(bf), this.value(ff[bf], tf + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof ff)
        }
      }
      number(ff) {
        Number.isInteger(ff) && ff >= -2147483648 && ff <= 4294967295 ? ff >= 0 ? ff < 128 ? this.u8(ff) : ff < 256 ? (this.u8(204), this.u8(ff)) : ff < 65536 ? (this.u8(205), this.u16(ff)) : (this.u8(206), this.u32(ff)) : ff >= -32 ? this.u8(ff + 256) : ff >= -128 ? (this.u8(208), this.u8(ff + 256)) : ff >= -32768 ? (this.u8(209), this.u16(ff + 65536)) : (this.u8(210), this.u32(ff >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, ff, !1), this.at += 8)
      }
      bigint(ff) {
        const tf = ff >= Ef && ff <= af;
        if (!tf && (ff < 0n || ff > df)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(tf ? 211 : 207), this.room(8), tf ? this.view.setBigInt64(this.at, ff, !1) : this.view.setBigUint64(this.at, ff, !1), this.at += 8
      }
      string(ff) {
        const tf = nf.encode(ff);
        this.head(tf.length, 217, 160, 218, 219), this.room(tf.length), this.buf.set(tf, this.at), this.at += tf.length
      }
      head(ff, tf, If, bf, ef) {
        If >= 0 && ff < (160 === If ? 32 : 16) ? this.u8(If | ff) : tf !== bf && ff < 256 ? (this.u8(tf), this.u8(ff)) : ff < 65536 ? (this.u8(bf), this.u16(ff)) : (this.u8(ef), this.u32(ff))
      }
      room(ff) {
        if (this.at + ff <= this.buf.length) return;
        let tf = 2 * this.buf.length;
        for (; tf < this.at + ff;) tf *= 2;
        const If = new Uint8Array(tf);
        If.set(this.buf.subarray(0, this.at)), this.buf = If, this.view = new DataView(If.buffer)
      }
      u8(ff) {
        this.room(1), this.buf[this.at++] = ff
      }
      u16(ff) {
        this.room(2), this.view.setUint16(this.at, ff, !1), this.at += 2
      }
      u32(ff) {
        this.room(4), this.view.setUint32(this.at, ff, !1), this.at += 4
      }
    }
  },
  54207: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      joinRoom: () => Df,
      leaveHeldSeat: () => wf,
      resumeRoom: () => uf
    });
    var bf = If(723),
      ef = If(1404),
      Lf = If(8601),
      nf = If(41911),
      Ef = If(6959),
      af = If(39904),
      df = If(42085);
    const sf = Uint8Array.of(13, ...(0, nf.g)(bf.h));
    async function Df(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await zf(ff, tf, If)
      } catch (ef) {
        var bf;
        const Lf = await (null === (bf = tf.optionsAfterRefusal) || void 0 === bf ? void 0 : bf.call(tf, ef));
        if (!Lf) throw ef;
        return zf(ff, {
          ...tf,
          joinOptions: Lf
        }, {
          ...If,
          early: void 0
        })
      }
    }
    async function zf(ff, tf, If) {
      var bf;
      const {
        signal: Lf
      } = If, nf = () => (0, df.h)(tf.endpoint, tf.roomName, tf.joinOptions, If), {
        early: Ef
      } = If, af = Ef ? null !== (bf = await Ef.take(Lf)) && void 0 !== bf ? bf : await Ef.reserveInstead(nf, Lf) : await nf();
      return (0, ef.s)(Lf), Cf(ff, tf.endpoint, af, If, !1)
    }
    async function uf(ff, tf, If, bf) {
      let Lf = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const nf = await (0, df.f)(tf, If, bf, Lf);
      return (0, ef.s)(Lf.signal), Cf(ff, tf, nf, Lf, !0)
    }

    function Xf(ff, tf, If) {
      const bf = (0, df.i)(ff, tf);
      return If.createSocket ? If.createSocket(bf) : new WebSocket(bf)
    }

    function of(ff, tf, If) {
      var bf;
      let ef = !1;
      return (null !== (bf = ff.setTimer) && void 0 !== bf ? bf : (ff, tf) => {
        setTimeout(ff, tf)
      })((() => {
        ef || tf()
      }), If), () => {
        ef = !0
      }
    }
    async function Cf(ff, tf, If, bf, nf) {
      const {
        signal: df
      } = bf, Df = Xf(tf, If, bf);
      let zf = !1,
        uf = null,
        Cf = null;
      const wf = [];
      let Uf = !1,
        Jf = !1;
      const rf = ff => {
        var tf;
        Jf = !0, null === (tf = Cf) || void 0 === tf || tf.reject(new af.d("the room socket closed before the resume", "closed", ff.code))
      };
      nf && Df.addEventListener("close", rf);
      const Tf = (ff, tf) => {
          var If;
          if (ff === (nf ? Ef.M.Resumed : Ef.M.Activated)) Uf = !0, null === (If = Cf) || void 0 === If || If.resolve();
          else if (!nf || ff !== Ef.M.ResumeRefused && ff !== Ef.M.Activated)
            if (ff === Ef.M.Error) {
              var bf;
              null === (bf = Cf) || void 0 === bf || bf.reject(new af.d(`the room refused the join (code ${tf})`, "roomError", tf))
            } else {
              var ef;
              null === (ef = Cf) || void 0 === ef || ef.reject(new af.d("the room socket closed before the join", "closed", tf, null, zf))
            }
          else {
            var Lf;
            null === (Lf = Cf) || void 0 === Lf || Lf.reject(new af.o("the core refused the resume: it held no game"))
          }
        },
        Of = ff.onConnection(((ff, tf, If) => {
          null === uf ? wf.push([ff, tf, If]) : ff === uf && Tf(tf, If)
        })),
        kf = ff.attachSocket(Df);
      if (null === kf) throw Of(), new af.d("the core could not take the room socket", "attach");
      var Kf;
      (uf = kf, nf) && (null === (Kf = bf.onAttached) || void 0 === Kf || Kf.call(bf));
      const lf = nf ? null : new Lf.c((() => {
        var tf, If;
        null === (tf = ff.flushNet) || void 0 === tf || tf.call(ff), null === (If = Cf) || void 0 === If || If.reject(new Lf.d(zf ? "socket" : "socket_unopened"))
      }));
      Df.addEventListener("open", (() => {
        zf = !0, null === lf || void 0 === lf || lf.socketOpened()
      }), {
        once: !0
      });
      let Bf = !1;
      const Qf = () => {
        if (Bf) return;
        if (Bf = !0, Of(), nf && (Df.removeEventListener("close", rf), !Uf && !(null !== df && void 0 !== df && df.aborted && (0, ef.f)(df) instanceof af.p))) return void(Jf || ff.closeSocket(kf));
        Uf && ff.leaveRoom(kf) || ff.sendRaw(kf, af.l) ? of(bf, (() => {
          ff.closeSocket(kf)
        }), af.g) : ff.closeSocket(kf)
      };
      try {
        await new Promise(((tf, If) => {
          const bf = () => {
            var tf;
            nf && (null === (tf = ff.flushNet) || void 0 === tf || tf.call(ff));
            If((0, ef.f)(df))
          };
          null === df || void 0 === df || df.addEventListener("abort", bf, {
            once: !0
          }), Cf = {
            resolve: () => {
              null === df || void 0 === df || df.removeEventListener("abort", bf), tf()
            },
            reject: ff => {
              null === df || void 0 === df || df.removeEventListener("abort", bf), If(ff)
            }
          };
          for (const [ff, ef, Lf] of wf.splice(0)) ff === uf && Tf(ef, Lf)
        })), null === lf || void 0 === lf || lf.answered()
      } catch (Yf) {
        throw Qf(), Yf
      } finally {
        null === lf || void 0 === lf || lf.stop()
      }
      nf && Df.removeEventListener("close", rf);
      return {
        conn: kf,
        seat: If,
        leave: Qf,
        detach: () => {
          Bf = !0, Of()
        },
        endJoinAd: () => !Bf && ff.sendRaw(kf, sf)
      }
    }
    async function wf(ff, tf, If) {
      let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const ef = Xf(ff, await (0, df.f)(ff, tf, If, bf), bf);
        ef.binaryType = "arraybuffer", await new Promise((ff => {
          const tf = of(bf, (() => {
            ef.close(), ff()
          }), af.g);
          ef.addEventListener("open", (() => {
            ef.send(af.l)
          })), ef.addEventListener("close", (() => {
            tf(), ff()
          }))
        }))
      } catch (ef) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", ef)
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);