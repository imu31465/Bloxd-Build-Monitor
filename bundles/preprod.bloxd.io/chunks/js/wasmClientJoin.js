export const id = 74;
export const ids = [74];
export const modules = {
  43931: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => pV,
      f: () => ZV
    });
    const tV = new TextDecoder;

    function pV(VV) {
      const XV = new fV(VV),
        PV = XV.value();
      if (XV.at !== VV.length) throw new Error(`msgpack: ${VV.length-XV.at} bytes after the value`);
      return PV
    }
    class fV {
      constructor(VV) {
        this.bytes = VV, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(VV.buffer, VV.byteOffset, VV.byteLength)
      }
      value() {
        const VV = this.u8();
        if (VV <= 127) return VV;
        if (VV >= 224) return VV - 256;
        if (VV >= 128 && VV <= 143) return this.map(15 & VV);
        if (VV >= 144 && VV <= 159) return this.array(15 & VV);
        if (VV >= 160 && VV <= 191) return this.str(31 & VV);
        switch (VV) {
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
            throw new Error(`msgpack: unknown byte 0x${VV.toString(16)} at ${this.at-1}`)
        }
      }
      take(VV) {
        const XV = this.at;
        if (XV + VV > this.bytes.length) throw new Error(`msgpack: ${VV} bytes past the end at ${XV}`);
        return this.at = XV + VV, XV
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
      int64(VV) {
        const XV = this.take(8);
        return VV ? this.view.getBigInt64(XV, !1) : this.view.getBigUint64(XV, !1)
      }
      str(VV) {
        const XV = this.take(VV),
          PV = this.bytes;
        if (VV < 16) {
          let pV = "";
          for (let fV = XV; fV < XV + VV; fV++) {
            const IV = PV[fV];
            if (IV >= 128) return tV.decode(PV.subarray(XV, XV + VV));
            pV += String.fromCharCode(IV)
          }
          return pV
        }
        return tV.decode(PV.subarray(XV, XV + VV))
      }
      bin(VV) {
        const XV = this.take(VV);
        return this.bytes.subarray(XV, XV + VV)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(VV) {
        this.enter();
        const XV = [];
        for (let PV = 0; PV < VV; PV++) XV.push(this.value());
        return this.depth--, XV
      }
      map(VV) {
        this.enter();
        const XV = {};
        for (let PV = 0; PV < VV; PV++) {
          const VV = this.value(),
            PV = this.value();
          XV["__proto__" === VV ? "__proto_" : String(VV)] = PV
        }
        return this.depth--, XV
      }
      ext(VV) {
        const XV = this.view.getInt8(this.take(1)),
          PV = this.take(VV);
        if (0 !== XV) {
          if (-1 === XV) {
            if (1 === VV) return new Date(NaN);
            if (4 === VV) return new Date(1e3 * this.view.getUint32(PV, !1));
            if (8 === VV) {
              const VV = this.view.getUint32(PV, !1),
                XV = VV >>> 2,
                tV = 4294967296 * (3 & VV) + this.view.getUint32(PV + 4, !1);
              return new Date(1e3 * tV + XV / 1e6)
            }
            if (12 === VV) {
              const VV = this.view.getUint32(PV, !1),
                XV = 4294967296 * this.view.getInt32(PV + 4, !1) + this.view.getUint32(PV + 8, !1);
              return new Date(1e3 * XV + VV / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${XV} of ${VV} bytes`)
        }
      }
    }
    const IV = new TextEncoder,
      SV = -(2n ** 63n),
      gV = 2n ** 63n - 1n,
      jV = 2n ** 64n - 1n;

    function ZV(VV) {
      const XV = new cV;
      return XV.value(VV, 0), XV.bytes()
    }
    class cV {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(VV, XV) {
        if (XV > 512) throw new Error("msgpack: nested too deep");
        switch (typeof VV) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(VV ? 195 : 194);
          case "number":
            return void this.number(VV);
          case "bigint":
            return void this.bigint(VV);
          case "string":
            return void this.string(VV);
          case "object":
            if (null === VV) this.u8(192);
            else if (VV instanceof Uint8Array) this.head(VV.length, 196, -1, 197, 198), this.room(VV.length), this.buf.set(VV, this.at), this.at += VV.length;
            else if (Array.isArray(VV)) {
              this.head(VV.length, 220, 144, 220, 221);
              for (const PV of VV) this.value(PV, XV + 1)
            } else {
              var PV, tV;
              if (Object.getPrototypeOf(VV) !== Object.prototype && null !== Object.getPrototypeOf(VV)) throw new Error(`msgpack: can't encode a ${null!==(PV=null===(tV=VV.constructor)||void 0===tV?void 0:tV.name)&&void 0!==PV?PV:"object"}`);
              {
                const PV = Object.keys(VV);
                this.head(PV.length, 222, 128, 222, 223);
                for (const tV of PV) this.string(tV), this.value(VV[tV], XV + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof VV)
        }
      }
      number(VV) {
        Number.isInteger(VV) && VV >= -2147483648 && VV <= 4294967295 ? VV >= 0 ? VV < 128 ? this.u8(VV) : VV < 256 ? (this.u8(204), this.u8(VV)) : VV < 65536 ? (this.u8(205), this.u16(VV)) : (this.u8(206), this.u32(VV)) : VV >= -32 ? this.u8(VV + 256) : VV >= -128 ? (this.u8(208), this.u8(VV + 256)) : VV >= -32768 ? (this.u8(209), this.u16(VV + 65536)) : (this.u8(210), this.u32(VV >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, VV, !1), this.at += 8)
      }
      bigint(VV) {
        const XV = VV >= SV && VV <= gV;
        if (!XV && (VV < 0n || VV > jV)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(XV ? 211 : 207), this.room(8), XV ? this.view.setBigInt64(this.at, VV, !1) : this.view.setBigUint64(this.at, VV, !1), this.at += 8
      }
      string(VV) {
        const XV = IV.encode(VV);
        this.head(XV.length, 217, 160, 218, 219), this.room(XV.length), this.buf.set(XV, this.at), this.at += XV.length
      }
      head(VV, XV, PV, tV, pV) {
        PV >= 0 && VV < (160 === PV ? 32 : 16) ? this.u8(PV | VV) : XV !== tV && VV < 256 ? (this.u8(XV), this.u8(VV)) : VV < 65536 ? (this.u8(tV), this.u16(VV)) : (this.u8(pV), this.u32(VV))
      }
      room(VV) {
        if (this.at + VV <= this.buf.length) return;
        let XV = 2 * this.buf.length;
        for (; XV < this.at + VV;) XV *= 2;
        const PV = new Uint8Array(XV);
        PV.set(this.buf.subarray(0, this.at)), this.buf = PV, this.view = new DataView(PV.buffer)
      }
      u8(VV) {
        this.room(1), this.buf[this.at++] = VV
      }
      u16(VV) {
        this.room(2), this.view.setUint16(this.at, VV, !1), this.at += 2
      }
      u32(VV) {
        this.room(4), this.view.setUint32(this.at, VV, !1), this.at += 4
      }
    }
  },
  56328: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      joinRoom: () => cV,
      leaveHeldSeat: () => nV,
      resumeRoom: () => kV
    });
    var tV = PV(185),
      pV = PV(1360),
      fV = PV(7962),
      IV = PV(43931),
      SV = PV(6229),
      gV = PV(39056),
      jV = PV(44040);
    const ZV = Uint8Array.of(13, ...(0, IV.f)(tV.g));
    async function cV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await bV(VV, XV, PV)
      } catch (pV) {
        var tV;
        const fV = await (null === (tV = XV.optionsAfterRefusal) || void 0 === tV ? void 0 : tV.call(XV, pV));
        if (!fV) throw pV;
        return bV(VV, {
          ...XV,
          joinOptions: fV
        }, {
          ...PV,
          early: void 0
        })
      }
    }
    async function bV(VV, XV, PV) {
      var tV;
      const {
        signal: fV
      } = PV, IV = () => (0, jV.j)(XV.endpoint, XV.roomName, XV.joinOptions, PV), {
        early: SV
      } = PV, gV = SV ? null !== (tV = await SV.take(fV)) && void 0 !== tV ? tV : await SV.reserveInstead(IV, fV) : await IV();
      return (0, pV.v)(fV), wV(VV, XV.endpoint, gV, PV, !1)
    }
    async function kV(VV, XV, PV, tV) {
      let fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const IV = await (0, jV.g)(XV, PV, tV, fV);
      return (0, pV.v)(fV.signal), wV(VV, XV, IV, fV, !0)
    }

    function LV(VV, XV, PV) {
      const tV = (0, jV.l)(VV, XV);
      return PV.createSocket ? PV.createSocket(tV) : new WebSocket(tV)
    }

    function TV(VV, XV, PV) {
      var tV;
      let pV = !1;
      return (null !== (tV = VV.setTimer) && void 0 !== tV ? tV : (VV, XV) => {
        setTimeout(VV, XV)
      })((() => {
        pV || XV()
      }), PV), () => {
        pV = !0
      }
    }
    async function wV(VV, XV, PV, tV, IV) {
      const {
        signal: jV
      } = tV, cV = LV(XV, PV, tV);
      let bV = !1,
        kV = null,
        wV = null;
      const nV = [];
      let eV = !1,
        sV = !1;
      const YV = VV => {
        var XV;
        sV = !0, null === (XV = wV) || void 0 === XV || XV.reject(new gV.c("the room socket closed before the resume", "closed", VV.code))
      };
      IV && cV.addEventListener("close", YV);
      const UV = (VV, XV) => {
          var PV;
          if (VV === (IV ? SV.H.Resumed : SV.H.Activated)) eV = !0, null === (PV = wV) || void 0 === PV || PV.resolve();
          else if (!IV || VV !== SV.H.ResumeRefused && VV !== SV.H.Activated)
            if (VV === SV.H.Error) {
              var tV;
              null === (tV = wV) || void 0 === tV || tV.reject(new gV.c(`the room refused the join (code ${XV})`, "roomError", XV))
            } else {
              var pV;
              null === (pV = wV) || void 0 === pV || pV.reject(new gV.c("the room socket closed before the join", "closed", XV, null, bV))
            }
          else {
            var fV;
            null === (fV = wV) || void 0 === fV || fV.reject(new gV.l("the core refused the resume: it held no game"))
          }
        },
        CV = VV.onConnection(((VV, XV, PV) => {
          null === kV ? nV.push([VV, XV, PV]) : VV === kV && UV(XV, PV)
        })),
        lV = VV.attachSocket(cV);
      if (null === lV) throw CV(), new gV.c("the core could not take the room socket", "attach");
      var EV;
      (kV = lV, IV) && (null === (EV = tV.onAttached) || void 0 === EV || EV.call(tV));
      const OV = IV ? null : new fV.d((() => {
        var XV, PV;
        null === (XV = VV.flushNet) || void 0 === XV || XV.call(VV), null === (PV = wV) || void 0 === PV || PV.reject(new fV.h(bV ? "socket" : "socket_unopened"))
      }));
      cV.addEventListener("open", (() => {
        bV = !0, null === OV || void 0 === OV || OV.socketOpened()
      }), {
        once: !0
      });
      let FV = !1;
      const KV = () => {
        if (FV) return;
        if (FV = !0, CV(), IV && (cV.removeEventListener("close", YV), !eV && !(null !== jV && void 0 !== jV && jV.aborted && (0, pV.i)(jV) instanceof gV.n))) return void(sV || VV.closeSocket(lV));
        eV && VV.leaveRoom(lV) || VV.sendRaw(lV, gV.i) ? TV(tV, (() => {
          VV.closeSocket(lV)
        }), gV.d) : VV.closeSocket(lV)
      };
      try {
        await new Promise(((XV, PV) => {
          const tV = () => {
            var XV;
            IV && (null === (XV = VV.flushNet) || void 0 === XV || XV.call(VV));
            PV((0, pV.i)(jV))
          };
          null === jV || void 0 === jV || jV.addEventListener("abort", tV, {
            once: !0
          }), wV = {
            resolve: () => {
              null === jV || void 0 === jV || jV.removeEventListener("abort", tV), XV()
            },
            reject: VV => {
              null === jV || void 0 === jV || jV.removeEventListener("abort", tV), PV(VV)
            }
          };
          for (const [VV, pV, fV] of nV.splice(0)) VV === kV && UV(pV, fV)
        })), null === OV || void 0 === OV || OV.answered()
      } catch (rV) {
        throw KV(), rV
      } finally {
        null === OV || void 0 === OV || OV.stop()
      }
      IV && cV.removeEventListener("close", YV);
      return {
        conn: lV,
        seat: PV,
        leave: KV,
        detach: () => {
          FV = !0, CV()
        },
        endJoinAd: () => !FV && VV.sendRaw(lV, ZV)
      }
    }
    async function nV(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const pV = LV(VV, await (0, jV.g)(VV, XV, PV, tV), tV);
        pV.binaryType = "arraybuffer", await new Promise((VV => {
          const XV = TV(tV, (() => {
            pV.close(), VV()
          }), gV.d);
          pV.addEventListener("open", (() => {
            pV.send(gV.i)
          })), pV.addEventListener("close", (() => {
            XV(), VV()
          }))
        }))
      } catch (pV) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", pV)
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);