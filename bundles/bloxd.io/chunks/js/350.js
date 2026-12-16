export const id = 350;
export const ids = [350];
export const modules = {
  43694: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => ow,
      e: () => pw,
      h: () => jw
    });
    var Fw = Uw(43701),
      Dw = Uw(7773),
      uw = Uw(43710);

    function jw(ww) {
      return ww.payloadKind === Dw.kc.Msgpack ? (0, Fw.b)(ww.payload) : void 0
    }

    function pw(ww, Pw) {
      if (Pw.payloadKind === Dw.kc.Bytes || Pw.payloadKind === Dw.kc.MsgpackBin) return (0, uw.e)(ww, Pw.payload)
    }

    function ow(ww) {
      return null !== ww && "object" === typeof ww
    }
  },
  43718: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => tw,
      g: () => ew,
      h: () => Qw,
      l: () => Kw,
      p: () => Zw
    });
    var Fw = Uw(7773),
      Dw = Uw(41417);
    const uw = new Map,
      jw = new Set,
      pw = new Set;
    let ow = 0,
      Lw = 0;

    function Kw(ww, Pw) {
      let Uw = uw.get(ww);
      return Uw || (Uw = new Set, uw.set(ww, Uw)), Uw.add(Pw), () => {
        Uw.delete(Pw)
      }
    }

    function tw() {
      return 0 !== ow
    }

    function ew(ww) {
      return jw.add(ww), () => {
        jw.delete(ww)
      }
    }

    function Qw(ww) {
      return pw.add(ww), () => {
        pw.delete(ww)
      }
    }
    const hw = "A raw message listener threw";

    function Ew(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jw;
      for (const Fw of Pw) try {
        Fw()
      } catch (Uw) {
        ww ? (0, Dw.o)(Uw, hw) : console.error(hw, Uw)
      }
    }
    const Zw = {
      fire: function(ww) {
        if ("connection" === ww.type) {
          const Pw = ww.phase === Fw.C.Activated && ww.conn !== ow && ww.conn > Lw,
            Uw = (ww.phase === Fw.C.Left || ww.phase === Fw.C.Closed) && ww.conn === ow;
          return void(Pw || Uw ? (ow = Pw ? ww.conn : 0, Ew(!0)) : ww.phase === Fw.C.Resumed && 0 !== ow && ww.conn > Lw && (ow = ww.conn, Ew(!0, pw)))
        }
        const Pw = uw.get(ww.Uj);
        if (Pw && ww.conn === ow && 0 !== ow)
          for (const Fw of Pw) try {
            Fw(ww)
          } catch (Uw) {
            (0, Dw.o)(Uw, hw)
          }
      },
      close: function(ww) {
        Lw = Math.max(Lw, ww, ow), 0 !== ow && (ow = 0, Ew(!1))
      }
    }
  },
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
  43710: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw
    });
    var Fw = Uw(43685);
    const Dw = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class uw {
      constructor(ww) {
        this.buf = ww, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let ww = this.u8(),
          Pw = 127 & ww,
          Uw = 128;
        for (; 128 & ww;) {
          if (Uw > 2 ** 63) throw new RangeError("avro: varint too long");
          ww = this.u8(), Pw += (127 & ww) * Uw, Uw *= 128
        }
        return Pw % 2 === 1 ? -(Pw + 1) / 2 : Pw / 2
      }
      float() {
        const ww = this.take(4);
        return this.floats().getFloat32(ww, !0)
      }
      double() {
        const ww = this.take(8);
        return this.floats().getFloat64(ww, !0)
      }
      str() {
        const ww = this.size(),
          Pw = this.take(ww),
          Uw = Pw + ww;
        if (ww <= 32) {
          let ww = "";
          for (let Fw = Pw; Fw < Uw; Fw++) {
            const uw = this.buf[Fw];
            if (uw >= 128) return Dw.decode(this.buf.subarray(Pw, Uw));
            ww += String.fromCharCode(uw)
          }
          return ww
        }
        return Dw.decode(this.buf.subarray(Pw, Uw))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(ww) {
        const Pw = this.take(ww);
        return this.buf.slice(Pw, Pw + ww)
      }
      index(ww) {
        const Pw = this.long();
        if (!(Pw >= 0 && Pw < ww)) throw new RangeError(`avro: index ${Pw} of ${ww}`);
        return Pw
      }
      Zt(ww) {
        const Pw = [];
        for (let Uw = this.long(); 0 !== Uw; Uw = this.long()) {
          Uw = this.block(Uw);
          for (let Fw = 0; Fw < Uw; Fw++) Pw.push(ww(this))
        }
        return Pw
      }
      map(ww) {
        const Pw = {};
        for (let Uw = this.long(); 0 !== Uw; Uw = this.long()) {
          Uw = this.block(Uw);
          for (let Fw = 0; Fw < Uw; Fw++) {
            Pw[this.str()] = ww(this)
          }
        }
        return Pw
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(ww) {
        let Pw = ww;
        if (Pw < 0 && (Pw = -Pw, this.long()), Pw > this.buf.length - this.at) throw new RangeError(`avro: block of ${Pw} items in ${this.buf.length-this.at} bytes`);
        return Pw
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const ww = this.long();
        if (ww < 0) throw new RangeError(`avro: length ${ww}`);
        return ww
      }
      u8() {
        const ww = this.buf[this.at];
        if (void 0 === ww) throw new RangeError("avro: truncated");
        return this.at++, ww
      }
      take(ww) {
        const Pw = this.at;
        if (ww > this.buf.length - Pw) throw new RangeError("avro: truncated");
        return this.at = Pw + ww, Pw
      }
    }

    function jw(ww, Pw) {
      const Uw = new uw(Pw),
        Dw = (0, Fw.jb)(ww, Uw);
      return Uw.end(), Dw
    }
  },
  43685: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      A: () => jw,
      B: () => Mw,
      E: () => Dw,
      F: () => pw,
      G: () => Qw,
      K: () => Hw,
      L: () => dw,
      O: () => Aw,
      S: () => Kw,
      T: () => tw,
      X: () => qw,
      Z: () => hw,
      _: () => nw,
      cb: () => Ew,
      d: () => aw,
      g: () => Zw,
      gb: () => ow,
      i: () => gw,
      j: () => Ww,
      jb: () => mw,
      m: () => lw,
      n: () => Fw,
      r: () => uw,
      t: () => sw,
      v: () => ew,
      w: () => Lw
    });
    const Fw = 2,
      Dw = 12,
      uw = 27,
      jw = 40,
      pw = 52,
      ow = 59,
      Lw = 63,
      Kw = 83,
      tw = 84,
      ew = 89,
      Qw = 91,
      hw = 93,
      Ew = 94,
      Zw = 95,
      gw = 97,
      Ww = 101,
      nw = 102,
      sw = 73,
      aw = 16,
      Aw = 86,
      lw = 60,
      dw = 17,
      Hw = 56,
      qw = 100,
      Mw = 81;

    function mw(ww, Pw) {
      switch (ww) {
        case Fw:
          return function(ww) {
            return {
              ww: Iw(ww),
              Fw: ww.float(),
              Dw: ww.long()
            }
          }(Pw);
        case Dw:
          return function(ww) {
            return {
              jD: Sw(ww),
              pD: Sw(ww)
            }
          }(Pw);
        case uw:
          return function(ww) {
            return {
              Iu: ww.bool(),
              Xu: Sw(ww)
            }
          }(Pw);
        case jw:
          return Pw.str();
        case pw:
          return function(ww) {
            return {
              id: ww.long(),
              OU: pP(ww)
            }
          }(Pw);
        case ow:
          return function(ww) {
            return {
              zU: Sw(ww),
              YU: LP(ww)
            }
          }(Pw);
        case Lw:
          return Pw.str();
        case Kw:
        case tw:
          return Pw.long();
        case ew:
          return function(ww) {
            return {
              gF: ww.long(),
              WF: ww.bool(),
              nF: ww.float()
            }
          }(Pw);
        case Qw:
          return Pw.long();
        case hw:
          return function(ww) {
            return {
              DD: ww.bool(),
              uD: eP(ww)
            }
          }(Pw);
        case Ew:
          return function(ww) {
            return {
              id: ww.str(),
              position: tP(ww),
              CP: QP(ww),
              style: Cw(ww),
              RP: ww.bool()
            }
          }(Pw);
        case Zw:
          return function(ww) {
            return {
              id: Sw(ww)
            }
          }(Pw);
        case gw:
          return function(ww) {
            return {
              sF: ww.long(),
              aF: ww.str(),
              AF: uP(ww),
              lF: uP(ww),
              dF: Sw(ww),
              HF: Sw(ww),
              qF: Sw(ww),
              MF: Sw(ww),
              mF: Sw(ww),
              fF: uP(ww),
              BF: uP(ww),
              zF: Sw(ww),
              YF: Sw(ww),
              SF: Sw(ww)
            }
          }(Pw);
        case Ww:
          return Pw.str();
        case nw:
          return Pw.long();
        case sw:
          return function(ww) {
            return {
              xF: ww.long(),
              GF: ww.str(),
              vF: ww.float()
            }
          }(Pw);
        case aw:
          return function(ww) {
            return {
              ew: ww.bool(),
              Qw: Sw(ww),
              hw: ww.str(),
              Ew: EP(ww),
              Zw: EP(ww),
              gw: ww.bool(),
              Ww: ww.long(),
              nw: ZP(ww)
            }
          }(Pw);
        case Aw:
          return function(ww) {
            return {
              sP: Sw(ww)
            }
          }(Pw);
        case lw:
          return function(ww) {
            return {
              iU: ww.str(),
              kU: ww.str(),
              xU: gP(ww),
              au: ww.str(),
              Au: bw(ww),
              lu: ww.float()
            }
          }(Pw);
        case dw:
          return function(ww) {
            return {
              iU: ww.str(),
              kU: ww.str(),
              xU: gP(ww)
            }
          }(Pw);
        case Hw:
          return function(ww) {
            return ww.Zt(WP)
          }(Pw);
        case qw:
          return function(ww) {
            return {
              QP: sP(ww),
              WP: Ow(ww)
            }
          }(Pw);
        case Mw:
          return function(ww) {
            return {
              fD: ww.bool(),
              BD: Sw(ww),
              zD: AP(ww),
              SD: GP(ww),
              su: ww.bool()
            }
          }(Pw);
        default:
          throw new Error(`no reader for to-client message ${ww}`)
      }
    }

    function fw(ww) {
      return {
        entityName: ww.str()
      }
    }

    function Bw(ww) {
      const Pw = ww.index(4);
      return 0 === Pw ? ww.str() : 1 === Pw ? ww.long() : 2 === Pw ? ww.bool() : fw(ww)
    }

    function zw(ww) {
      return 0 === ww.index(2) ? null : function(ww) {
        return ww.map(Bw)
      }(ww)
    }

    function Yw(ww) {
      return {
        translationKey: ww.str(),
        params: zw(ww)
      }
    }

    function Sw(ww) {
      return 0 === ww.index(2) ? null : ww.str()
    }

    function iw(ww) {
      return 0 === ww.index(2) ? null : function(ww) {
        return {
          color: Sw(ww),
          colour: Sw(ww),
          fontSize: Sw(ww)
        }
      }(ww)
    }

    function kw(ww) {
      return {
        icon: ww.str(),
        style: iw(ww)
      }
    }

    function xw(ww) {
      const Pw = ww.index(3);
      return 0 === Pw ? {
        string: ww.str()
      } : 1 === Pw ? {
        styledEntityName: fw(ww)
      } : {
        styledTranslatedText: Yw(ww)
      }
    }

    function Gw(ww) {
      const Pw = ww.index(3);
      return 0 === Pw ? null : 1 === Pw ? ww.str() : ww.long()
    }

    function vw(ww) {
      return 0 === ww.index(2) ? null : ww.float()
    }

    function Cw(ww) {
      return 0 === ww.index(2) ? null : function(ww) {
        return {
          color: Sw(ww),
          colour: Sw(ww),
          fontWeight: Gw(ww),
          fontStyle: Sw(ww),
          fontSize: Sw(ww),
          opacity: vw(ww)
        }
      }(ww)
    }

    function yw(ww) {
      return {
        str: xw(ww),
        style: Cw(ww),
        clickableUrl: Sw(ww)
      }
    }

    function Rw(ww) {
      return ww.str()
    }

    function Ow(ww) {
      return ww.Zt(Rw)
    }

    function Tw(ww) {
      return 0 === ww.index(2) ? null : Ow(ww)
    }

    function Jw(ww) {
      return {
        type: ww.str(),
        progress: ww.float(),
        width: Sw(ww),
        height: Sw(ww),
        colours: Tw(ww),
        backgroundColour: Sw(ww)
      }
    }

    function Vw(ww) {
      return {
        type: ww.str(),
        action: ww.str(),
        style: Cw(ww)
      }
    }

    function rw(ww) {
      const Pw = ww.index(7);
      return 0 === Pw ? {
        string: ww.str()
      } : 1 === Pw ? {
        entityName: fw(ww)
      } : 2 === Pw ? {
        translatedText: Yw(ww)
      } : 3 === Pw ? {
        styledIcon: kw(ww)
      } : 4 === Pw ? {
        Pw: yw(ww)
      } : 5 === Pw ? {
        styledProgressBar: Jw(ww)
      } : {
        styledKeyBinding: Vw(ww)
      }
    }

    function Iw(ww) {
      return ww.Zt(rw)
    }
    const Xw = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function Nw(ww) {
      return Xw[ww.index(5)]
    }

    function bw(ww) {
      return 0 === ww.index(2) ? null : ww.double()
    }

    function wP(ww) {
      return 0 === ww.index(2) ? null : function(ww) {
        return {
          VU: bw(ww),
          rU: ww.double(),
          IU: ww.double(),
          XU: ww.bool(),
          description: Iw(ww),
          NU: ww.str(),
          scale: bw(ww),
          rotation: bw(ww)
        }
      }(ww)
    }

    function PP(ww) {
      return 0 === ww.index(2) ? null : ww.bool()
    }

    function UP(ww) {
      return 0 === ww.index(2) ? null : function(ww) {
        return {
          wF: ww.double(),
          icon: ww.str(),
          label: Iw(ww),
          PF: ww.bool(),
          scale: bw(ww),
          rotation: bw(ww),
          UF: PP(ww)
        }
      }(ww)
    }

    function FP(ww) {
      return 0 === ww.index(2) ? null : function(ww) {
        return {
          VU: bw(ww),
          DF: ww.double(),
          uF: ww.double(),
          jF: ww.double(),
          gravity: ww.double(),
          pF: ww.double(),
          oF: ww.double(),
          LF: ww.double(),
          XU: ww.bool(),
          description: Iw(ww),
          icon: Sw(ww)
        }
      }(ww)
    }

    function DP(ww) {
      return 0 === ww.index(2) ? null : function(ww) {
        return {
          speed: ww.double(),
          tF: ww.double(),
          label: Iw(ww),
          icon: Sw(ww),
          scale: bw(ww),
          rotation: bw(ww)
        }
      }(ww)
    }

    function uP(ww) {
      return 0 === ww.index(2) ? null : ww.long()
    }

    function jP(ww) {
      return 0 === ww.index(2) ? null : function(ww) {
        return {
          QF: ww.long(),
          hF: ww.double(),
          EF: ww.double(),
          ZF: uP(ww),
          label: Iw(ww),
          icon: Sw(ww)
        }
      }(ww)
    }

    function pP(ww) {
      return {
        type: Nw(ww),
        progressBar: wP(ww),
        timedClick: UP(ww),
        gravityBar: FP(ww),
        precisionBar: DP(ww),
        rhythmClick: jP(ww)
      }
    }
    const oP = ["playerGone", "rateLimited"];

    function LP(ww) {
      return 0 === ww.index(2) ? null : function(ww) {
        return oP[ww.index(2)]
      }(ww)
    }

    function KP(ww) {
      return ww.float()
    }

    function tP(ww) {
      return ww.Zt(KP)
    }

    function eP(ww) {
      return 0 === ww.index(2) ? null : tP(ww)
    }

    function QP(ww) {
      return 0 === ww.index(2) ? null : Iw(ww)
    }

    function hP(ww) {
      return ww.long()
    }

    function EP(ww) {
      return 0 === ww.index(2) ? null : function(ww) {
        return ww.Zt(hP)
      }(ww)
    }

    function ZP(ww) {
      return 0 === ww.index(2) ? null : function(ww) {
        return {
          Aw: ww.str(),
          lw: ww.long()
        }
      }(ww)
    }

    function gP(ww) {
      const Pw = ww.index(3);
      return 0 === Pw ? null : 1 === Pw ? ww.str() : Yw(ww)
    }

    function WP(ww) {
      return {
        uw: ww.str(),
        jw: ww.str(),
        pw: ww.str()
      }
    }

    function nP(ww) {
      return {
        hP: ww.str(),
        EP: Sw(ww),
        ZP: Sw(ww),
        gP: Ow(ww)
      }
    }

    function sP(ww) {
      return ww.Zt(nP)
    }

    function aP(ww) {
      return {
        YD: ww.str(),
        x: ww.long(),
        y: ww.long(),
        z: ww.long()
      }
    }

    function AP(ww) {
      return ww.Zt(aP)
    }

    function lP(ww) {
      return 0 === ww.index(2) ? null : function(ww) {
        return {
          Uu: ww.float(),
          Fu: ww.long(),
          Du: ww.long()
        }
      }(ww)
    }

    function dP(ww) {
      return {
        blockName: ww.str(),
        JD: ww.bool(),
        VD: ww.bool(),
        rD: ww.bool(),
        XD: ww.float(),
        ND: ww.float(),
        bD: ww.long(),
        wu: lP(ww)
      }
    }

    function HP(ww) {
      return 0 === ww.index(2) ? null : function(ww) {
        return ww.Zt(dP)
      }(ww)
    }

    function qP(ww) {
      return {
        OD: ww.str(),
        cD: HP(ww)
      }
    }

    function MP(ww) {
      return {
        blockName: ww.str(),
        frequency: ww.float()
      }
    }

    function mP(ww) {
      return ww.Zt(MP)
    }

    function fP(ww) {
      return {
        pu: ww.str(),
        ou: ww.str(),
        frequency: ww.float(),
        Lu: mP(ww)
      }
    }

    function BP(ww) {
      return ww.Zt(fP)
    }

    function zP(ww) {
      return {
        blockName: ww.str(),
        radius: ww.long(),
        Qu: ww.long(),
        xD: ww.long(),
        GD: ww.long(),
        hu: ww.float()
      }
    }

    function YP(ww) {
      return ww.Zt(zP)
    }

    function SP(ww) {
      return {
        xD: ww.long(),
        GD: ww.long(),
        vD: ww.long(),
        CD: ww.bool(),
        yD: qP(ww),
        uu: BP(ww),
        tu: YP(ww)
      }
    }

    function iP(ww) {
      return ww.Zt(SP)
    }

    function kP(ww) {
      return 0 === ww.index(2) ? null : function(ww) {
        return {
          name: ww.str(),
          Wu: Sw(ww)
        }
      }(ww)
    }

    function xP(ww) {
      return 0 === ww.index(2) ? null : function(ww) {
        return {
          terrain: kP(ww),
          nu: YP(ww)
        }
      }(ww)
    }

    function GP(ww) {
      return 0 === ww.index(2) ? null : function(ww) {
        return {
          layers: iP(ww),
          Eu: xP(ww)
        }
      }(ww)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);