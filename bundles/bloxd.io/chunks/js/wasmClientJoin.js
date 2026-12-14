export const id = 80;
export const ids = [80];
export const modules = {
  43179: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => HY,
      d: () => pY
    });
    const lY = new TextDecoder;

    function HY(YY) {
      const QY = new vY(YY),
        bY = QY.value();
      if (QY.at !== YY.length) throw new Error(`msgpack: ${YY.length-QY.at} bytes after the value`);
      return bY
    }
    class vY {
      constructor(YY) {
        this.bytes = YY, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(YY.buffer, YY.byteOffset, YY.byteLength)
      }
      value() {
        const YY = this.u8();
        if (YY <= 127) return YY;
        if (YY >= 224) return YY - 256;
        if (YY >= 128 && YY <= 143) return this.map(15 & YY);
        if (YY >= 144 && YY <= 159) return this.array(15 & YY);
        if (YY >= 160 && YY <= 191) return this.str(31 & YY);
        switch (YY) {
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
            throw new Error(`msgpack: unknown byte 0x${YY.toString(16)} at ${this.at-1}`)
        }
      }
      take(YY) {
        const QY = this.at;
        if (QY + YY > this.bytes.length) throw new Error(`msgpack: ${YY} bytes past the end at ${QY}`);
        return this.at = QY + YY, QY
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
      int64(YY) {
        const QY = this.take(8);
        return YY ? this.view.getBigInt64(QY, !1) : this.view.getBigUint64(QY, !1)
      }
      str(YY) {
        const QY = this.take(YY),
          bY = this.bytes;
        if (YY < 16) {
          let HY = "";
          for (let vY = QY; vY < QY + YY; vY++) {
            const qY = bY[vY];
            if (qY >= 128) return lY.decode(bY.subarray(QY, QY + YY));
            HY += String.fromCharCode(qY)
          }
          return HY
        }
        return lY.decode(bY.subarray(QY, QY + YY))
      }
      bin(YY) {
        const QY = this.take(YY);
        return this.bytes.subarray(QY, QY + YY)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(YY) {
        this.enter();
        const QY = [];
        for (let bY = 0; bY < YY; bY++) QY.push(this.value());
        return this.depth--, QY
      }
      map(YY) {
        this.enter();
        const QY = {};
        for (let bY = 0; bY < YY; bY++) {
          const YY = this.value(),
            bY = this.value();
          QY["__proto__" === YY ? "__proto_" : String(YY)] = bY
        }
        return this.depth--, QY
      }
      ext(YY) {
        const QY = this.view.getInt8(this.take(1)),
          bY = this.take(YY);
        if (0 !== QY) {
          if (-1 === QY) {
            if (1 === YY) return new Date(NaN);
            if (4 === YY) return new Date(1e3 * this.view.getUint32(bY, !1));
            if (8 === YY) {
              const YY = this.view.getUint32(bY, !1),
                QY = YY >>> 2,
                lY = 4294967296 * (3 & YY) + this.view.getUint32(bY + 4, !1);
              return new Date(1e3 * lY + QY / 1e6)
            }
            if (12 === YY) {
              const YY = this.view.getUint32(bY, !1),
                QY = 4294967296 * this.view.getInt32(bY + 4, !1) + this.view.getUint32(bY + 8, !1);
              return new Date(1e3 * QY + YY / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${QY} of ${YY} bytes`)
        }
      }
    }
    const qY = new TextEncoder,
      BY = -(2n ** 63n),
      VY = 2n ** 63n - 1n,
      yY = 2n ** 64n - 1n;

    function pY(YY) {
      const QY = new ZY;
      return QY.value(YY, 0), QY.bytes()
    }
    class ZY {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(YY, QY) {
        if (QY > 512) throw new Error("msgpack: nested too deep");
        switch (typeof YY) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(YY ? 195 : 194);
          case "number":
            return void this.number(YY);
          case "bigint":
            return void this.bigint(YY);
          case "string":
            return void this.string(YY);
          case "object":
            if (null === YY) this.u8(192);
            else if (YY instanceof Uint8Array) this.head(YY.length, 196, -1, 197, 198), this.room(YY.length), this.buf.set(YY, this.at), this.at += YY.length;
            else if (Array.isArray(YY)) {
              this.head(YY.length, 220, 144, 220, 221);
              for (const bY of YY) this.value(bY, QY + 1)
            } else {
              var bY, lY;
              if (Object.getPrototypeOf(YY) !== Object.prototype && null !== Object.getPrototypeOf(YY)) throw new Error(`msgpack: can't encode a ${null!==(bY=null===(lY=YY.constructor)||void 0===lY?void 0:lY.name)&&void 0!==bY?bY:"object"}`);
              {
                const bY = Object.keys(YY);
                this.head(bY.length, 222, 128, 222, 223);
                for (const lY of bY) this.string(lY), this.value(YY[lY], QY + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof YY)
        }
      }
      number(YY) {
        Number.isInteger(YY) && YY >= -2147483648 && YY <= 4294967295 ? YY >= 0 ? YY < 128 ? this.u8(YY) : YY < 256 ? (this.u8(204), this.u8(YY)) : YY < 65536 ? (this.u8(205), this.u16(YY)) : (this.u8(206), this.u32(YY)) : YY >= -32 ? this.u8(YY + 256) : YY >= -128 ? (this.u8(208), this.u8(YY + 256)) : YY >= -32768 ? (this.u8(209), this.u16(YY + 65536)) : (this.u8(210), this.u32(YY >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, YY, !1), this.at += 8)
      }
      bigint(YY) {
        const QY = YY >= BY && YY <= VY;
        if (!QY && (YY < 0n || YY > yY)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(QY ? 211 : 207), this.room(8), QY ? this.view.setBigInt64(this.at, YY, !1) : this.view.setBigUint64(this.at, YY, !1), this.at += 8
      }
      string(YY) {
        const QY = qY.encode(YY);
        this.head(QY.length, 217, 160, 218, 219), this.room(QY.length), this.buf.set(QY, this.at), this.at += QY.length
      }
      head(YY, QY, bY, lY, HY) {
        bY >= 0 && YY < (160 === bY ? 32 : 16) ? this.u8(bY | YY) : QY !== lY && YY < 256 ? (this.u8(QY), this.u8(YY)) : YY < 65536 ? (this.u8(lY), this.u16(YY)) : (this.u8(HY), this.u32(YY))
      }
      room(YY) {
        if (this.at + YY <= this.buf.length) return;
        let QY = 2 * this.buf.length;
        for (; QY < this.at + YY;) QY *= 2;
        const bY = new Uint8Array(QY);
        bY.set(this.buf.subarray(0, this.at)), this.buf = bY, this.view = new DataView(bY.buffer)
      }
      u8(YY) {
        this.room(1), this.buf[this.at++] = YY
      }
      u16(YY) {
        this.room(2), this.view.setUint16(this.at, YY, !1), this.at += 2
      }
      u32(YY) {
        this.room(4), this.view.setUint32(this.at, YY, !1), this.at += 4
      }
    }
  },
  55754: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      joinRoom: () => ZY,
      leaveHeldSeat: () => KY,
      resumeRoom: () => CY
    });
    var lY = bY(720),
      HY = bY(1538),
      vY = bY(9267),
      qY = bY(43179),
      BY = bY(7455),
      VY = bY(41146),
      yY = bY(43329);
    const pY = Uint8Array.of(13, ...(0, qY.d)(lY.f));
    async function ZY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      try {
        return await fY(YY, QY, bY)
      } catch (HY) {
        var lY;
        const vY = await (null === (lY = QY.optionsAfterRefusal) || void 0 === lY ? void 0 : lY.call(QY, HY));
        if (!vY) throw HY;
        return fY(YY, {
          ...QY,
          joinOptions: vY
        }, {
          ...bY,
          early: void 0
        })
      }
    }
    async function fY(YY, QY, bY) {
      var lY;
      const {
        signal: vY
      } = bY, qY = () => (0, yY.h)(QY.endpoint, QY.roomName, QY.joinOptions, bY), {
        early: BY
      } = bY, VY = BY ? null !== (lY = await BY.take(vY)) && void 0 !== lY ? lY : await BY.reserveInstead(qY, vY) : await qY();
      return (0, HY.p)(vY), xY(YY, QY.endpoint, VY, bY, !1)
    }
    async function CY(YY, QY, bY, lY) {
      let vY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const qY = await (0, yY.g)(QY, bY, lY, vY);
      return (0, HY.p)(vY.signal), xY(YY, QY, qY, vY, !0)
    }

    function oY(YY, QY, bY) {
      const lY = (0, yY.k)(YY, QY);
      return bY.createSocket ? bY.createSocket(lY) : new WebSocket(lY)
    }

    function FY(YY, QY, bY) {
      var lY;
      let HY = !1;
      return (null !== (lY = YY.setTimer) && void 0 !== lY ? lY : (YY, QY) => {
        setTimeout(YY, QY)
      })((() => {
        HY || QY()
      }), bY), () => {
        HY = !0
      }
    }
    async function xY(YY, QY, bY, lY, qY) {
      const {
        signal: yY
      } = lY, ZY = oY(QY, bY, lY);
      let fY = !1,
        CY = null,
        xY = null;
      const KY = [];
      let eY = !1,
        DY = !1;
      const GY = YY => {
        var QY;
        DY = !0, null === (QY = xY) || void 0 === QY || QY.reject(new VY.c("the room socket closed before the resume", "closed", YY.code))
      };
      qY && ZY.addEventListener("close", GY);
      const AY = (YY, QY) => {
          var bY;
          if (YY === (qY ? BY.D.Resumed : BY.D.Activated)) eY = !0, null === (bY = xY) || void 0 === bY || bY.resolve();
          else if (!qY || YY !== BY.D.ResumeRefused && YY !== BY.D.Activated)
            if (YY === BY.D.Error) {
              var lY;
              null === (lY = xY) || void 0 === lY || lY.reject(new VY.c(`the room refused the join (code ${QY})`, "roomError", QY))
            } else {
              var HY;
              null === (HY = xY) || void 0 === HY || HY.reject(new VY.c("the room socket closed before the join", "closed", QY, null, fY))
            }
          else {
            var vY;
            null === (vY = xY) || void 0 === vY || vY.reject(new VY.l("the core refused the resume: it held no game"))
          }
        },
        LY = YY.onConnection(((YY, QY, bY) => {
          null === CY ? KY.push([YY, QY, bY]) : YY === CY && AY(QY, bY)
        })),
        mY = YY.attachSocket(ZY);
      if (null === mY) throw LY(), new VY.c("the core could not take the room socket", "attach");
      var PY;
      (CY = mY, qY) && (null === (PY = lY.onAttached) || void 0 === PY || PY.call(lY));
      const rY = qY ? null : new vY.c((() => {
        var QY, bY;
        null === (QY = YY.flushNet) || void 0 === QY || QY.call(YY), null === (bY = xY) || void 0 === bY || bY.reject(new vY.d(fY ? "socket" : "socket_unopened"))
      }));
      ZY.addEventListener("open", (() => {
        fY = !0, null === rY || void 0 === rY || rY.socketOpened()
      }), {
        once: !0
      });
      let jY = !1;
      const cY = () => {
        if (jY) return;
        if (jY = !0, LY(), qY && (ZY.removeEventListener("close", GY), !eY && !(null !== yY && void 0 !== yY && yY.aborted && (0, HY.e)(yY) instanceof VY.n))) return void(DY || YY.closeSocket(mY));
        eY && YY.leaveRoom(mY) || YY.sendRaw(mY, VY.g) ? FY(lY, (() => {
          YY.closeSocket(mY)
        }), VY.d) : YY.closeSocket(mY)
      };
      try {
        await new Promise(((QY, bY) => {
          const lY = () => {
            var QY;
            qY && (null === (QY = YY.flushNet) || void 0 === QY || QY.call(YY));
            bY((0, HY.e)(yY))
          };
          null === yY || void 0 === yY || yY.addEventListener("abort", lY, {
            once: !0
          }), xY = {
            resolve: () => {
              null === yY || void 0 === yY || yY.removeEventListener("abort", lY), QY()
            },
            reject: YY => {
              null === yY || void 0 === yY || yY.removeEventListener("abort", lY), bY(YY)
            }
          };
          for (const [YY, HY, vY] of KY.splice(0)) YY === CY && AY(HY, vY)
        })), null === rY || void 0 === rY || rY.answered()
      } catch (hY) {
        throw cY(), hY
      } finally {
        null === rY || void 0 === rY || rY.stop()
      }
      qY && ZY.removeEventListener("close", GY);
      return {
        conn: mY,
        seat: bY,
        leave: cY,
        detach: () => {
          jY = !0, LY()
        },
        endJoinAd: () => !jY && YY.sendRaw(mY, pY)
      }
    }
    async function KY(YY, QY, bY) {
      let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      try {
        const HY = oY(YY, await (0, yY.g)(YY, QY, bY, lY), lY);
        HY.binaryType = "arraybuffer", await new Promise((YY => {
          const QY = FY(lY, (() => {
            HY.close(), YY()
          }), VY.d);
          HY.addEventListener("open", (() => {
            HY.send(VY.g)
          })), HY.addEventListener("close", (() => {
            QY(), YY()
          }))
        }))
      } catch (HY) {
        console.warn("[bloxd-wasm-client] the held seat of a game left while it reconnected couldn't be released", HY)
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);