export const id = 347;
export const ids = [347];
export const modules = {
  45451: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Gt,
      h: () => Ut,
      j: () => bt
    });
    var Lt = ht(45455),
      Rt = ht(7139),
      At = ht(45460);

    function bt(tt) {
      return tt.payloadKind === Rt.nc.Msgpack ? (0, Lt.c)(tt.payload) : void 0
    }

    function Ut(tt, pt) {
      if (pt.payloadKind === Rt.nc.Bytes || pt.payloadKind === Rt.nc.MsgpackBin) return (0, At.e)(tt, pt.payload)
    }

    function Gt(tt) {
      return null !== tt && "object" === typeof tt
    }
  },
  45463: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => mt,
      f: () => Tt,
      i: () => Ot,
      m: () => kt,
      q: () => Kt
    });
    var Lt = ht(7139),
      Rt = ht(40049);
    const At = new Map,
      bt = new Set,
      Ut = new Set;
    let Gt = 0,
      et = 0;

    function kt(tt, pt) {
      let ht = At.get(tt);
      return ht || (ht = new Set, At.set(tt, ht)), ht.add(pt), () => {
        ht.delete(pt)
      }
    }

    function mt() {
      return 0 !== Gt
    }

    function Tt(tt) {
      return bt.add(tt), () => {
        bt.delete(tt)
      }
    }

    function Ot(tt) {
      return Ut.add(tt), () => {
        Ut.delete(tt)
      }
    }
    const rt = "A raw message listener threw";

    function ft(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bt;
      for (const Lt of pt) try {
        Lt()
      } catch (ht) {
        tt ? (0, Rt.m)(ht, rt) : console.error(rt, ht)
      }
    }
    const Kt = {
      fire: function(tt) {
        if ("connection" === tt.type) {
          const pt = tt.phase === Lt.D.Activated && tt.conn !== Gt && tt.conn > et,
            ht = (tt.phase === Lt.D.Left || tt.phase === Lt.D.Closed) && tt.conn === Gt;
          return void(pt || ht ? (Gt = pt ? tt.conn : 0, ft(!0)) : tt.phase === Lt.D.Resumed && 0 !== Gt && tt.conn > et && (Gt = tt.conn, ft(!0, Ut)))
        }
        const pt = At.get(tt.Jk);
        if (pt && tt.conn === Gt && 0 !== Gt)
          for (const Lt of pt) try {
            Lt(tt)
          } catch (ht) {
            (0, Rt.m)(ht, rt)
          }
      },
      close: function(tt) {
        et = Math.max(et, tt, Gt), 0 !== Gt && (Gt = 0, ft(!1))
      }
    }
  },
  45455: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt,
      g: () => kt
    });
    const Lt = new TextDecoder;

    function Rt(tt) {
      const pt = new At(tt),
        ht = pt.value();
      if (pt.at !== tt.length) throw new Error(`msgpack: ${tt.length-pt.at} bytes after the value`);
      return ht
    }
    class At {
      constructor(tt) {
        this.bytes = tt, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(tt.buffer, tt.byteOffset, tt.byteLength)
      }
      value() {
        const tt = this.u8();
        if (tt <= 127) return tt;
        if (tt >= 224) return tt - 256;
        if (tt >= 128 && tt <= 143) return this.map(15 & tt);
        if (tt >= 144 && tt <= 159) return this.array(15 & tt);
        if (tt >= 160 && tt <= 191) return this.str(31 & tt);
        switch (tt) {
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
            throw new Error(`msgpack: unknown byte 0x${tt.toString(16)} at ${this.at-1}`)
        }
      }
      take(tt) {
        const pt = this.at;
        if (pt + tt > this.bytes.length) throw new Error(`msgpack: ${tt} bytes past the end at ${pt}`);
        return this.at = pt + tt, pt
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
      int64(tt) {
        const pt = this.take(8);
        return tt ? this.view.getBigInt64(pt, !1) : this.view.getBigUint64(pt, !1)
      }
      str(tt) {
        const pt = this.take(tt),
          ht = this.bytes;
        if (tt < 16) {
          let Rt = "";
          for (let At = pt; At < pt + tt; At++) {
            const bt = ht[At];
            if (bt >= 128) return Lt.decode(ht.subarray(pt, pt + tt));
            Rt += String.fromCharCode(bt)
          }
          return Rt
        }
        return Lt.decode(ht.subarray(pt, pt + tt))
      }
      bin(tt) {
        const pt = this.take(tt);
        return this.bytes.subarray(pt, pt + tt)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(tt) {
        this.enter();
        const pt = [];
        for (let ht = 0; ht < tt; ht++) pt.push(this.value());
        return this.depth--, pt
      }
      map(tt) {
        this.enter();
        const pt = {};
        for (let ht = 0; ht < tt; ht++) {
          const tt = this.value(),
            ht = this.value();
          pt["__proto__" === tt ? "__proto_" : String(tt)] = ht
        }
        return this.depth--, pt
      }
      ext(tt) {
        const pt = this.view.getInt8(this.take(1)),
          ht = this.take(tt);
        if (0 !== pt) {
          if (-1 === pt) {
            if (1 === tt) return new Date(NaN);
            if (4 === tt) return new Date(1e3 * this.view.getUint32(ht, !1));
            if (8 === tt) {
              const tt = this.view.getUint32(ht, !1),
                pt = tt >>> 2,
                Lt = 4294967296 * (3 & tt) + this.view.getUint32(ht + 4, !1);
              return new Date(1e3 * Lt + pt / 1e6)
            }
            if (12 === tt) {
              const tt = this.view.getUint32(ht, !1),
                pt = 4294967296 * this.view.getInt32(ht + 4, !1) + this.view.getUint32(ht + 8, !1);
              return new Date(1e3 * pt + tt / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${pt} of ${tt} bytes`)
        }
      }
    }
    const bt = new TextEncoder,
      Ut = -(2n ** 63n),
      Gt = 2n ** 63n - 1n,
      et = 2n ** 64n - 1n;

    function kt(tt) {
      const pt = new mt;
      return pt.value(tt, 0), pt.bytes()
    }
    class mt {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(tt, pt) {
        if (pt > 512) throw new Error("msgpack: nested too deep");
        switch (typeof tt) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(tt ? 195 : 194);
          case "number":
            return void this.number(tt);
          case "bigint":
            return void this.bigint(tt);
          case "string":
            return void this.string(tt);
          case "object":
            if (null === tt) this.u8(192);
            else if (tt instanceof Uint8Array) this.head(tt.length, 196, -1, 197, 198), this.room(tt.length), this.buf.set(tt, this.at), this.at += tt.length;
            else if (Array.isArray(tt)) {
              this.head(tt.length, 220, 144, 220, 221);
              for (const ht of tt) this.value(ht, pt + 1)
            } else {
              var ht, Lt;
              if (Object.getPrototypeOf(tt) !== Object.prototype && null !== Object.getPrototypeOf(tt)) throw new Error(`msgpack: can't encode a ${null!==(ht=null===(Lt=tt.constructor)||void 0===Lt?void 0:Lt.name)&&void 0!==ht?ht:"object"}`);
              {
                const ht = Object.keys(tt);
                this.head(ht.length, 222, 128, 222, 223);
                for (const Lt of ht) this.string(Lt), this.value(tt[Lt], pt + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof tt)
        }
      }
      number(tt) {
        Number.isInteger(tt) && tt >= -2147483648 && tt <= 4294967295 ? tt >= 0 ? tt < 128 ? this.u8(tt) : tt < 256 ? (this.u8(204), this.u8(tt)) : tt < 65536 ? (this.u8(205), this.u16(tt)) : (this.u8(206), this.u32(tt)) : tt >= -32 ? this.u8(tt + 256) : tt >= -128 ? (this.u8(208), this.u8(tt + 256)) : tt >= -32768 ? (this.u8(209), this.u16(tt + 65536)) : (this.u8(210), this.u32(tt >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, tt, !1), this.at += 8)
      }
      bigint(tt) {
        const pt = tt >= Ut && tt <= Gt;
        if (!pt && (tt < 0n || tt > et)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(pt ? 211 : 207), this.room(8), pt ? this.view.setBigInt64(this.at, tt, !1) : this.view.setBigUint64(this.at, tt, !1), this.at += 8
      }
      string(tt) {
        const pt = bt.encode(tt);
        this.head(pt.length, 217, 160, 218, 219), this.room(pt.length), this.buf.set(pt, this.at), this.at += pt.length
      }
      head(tt, pt, ht, Lt, Rt) {
        ht >= 0 && tt < (160 === ht ? 32 : 16) ? this.u8(ht | tt) : pt !== Lt && tt < 256 ? (this.u8(pt), this.u8(tt)) : tt < 65536 ? (this.u8(Lt), this.u16(tt)) : (this.u8(Rt), this.u32(tt))
      }
      room(tt) {
        if (this.at + tt <= this.buf.length) return;
        let pt = 2 * this.buf.length;
        for (; pt < this.at + tt;) pt *= 2;
        const ht = new Uint8Array(pt);
        ht.set(this.buf.subarray(0, this.at)), this.buf = ht, this.view = new DataView(ht.buffer)
      }
      u8(tt) {
        this.room(1), this.buf[this.at++] = tt
      }
      u16(tt) {
        this.room(2), this.view.setUint16(this.at, tt, !1), this.at += 2
      }
      u32(tt) {
        this.room(4), this.view.setUint32(this.at, tt, !1), this.at += 4
      }
    }
  },
  45460: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => bt
    });
    var Lt = ht(45445);
    const Rt = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class At {
      constructor(tt) {
        this.buf = tt, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let tt = this.u8(),
          pt = 127 & tt,
          ht = 128;
        for (; 128 & tt;) {
          if (ht > 2 ** 63) throw new RangeError("avro: varint too long");
          tt = this.u8(), pt += (127 & tt) * ht, ht *= 128
        }
        return pt % 2 === 1 ? -(pt + 1) / 2 : pt / 2
      }
      float() {
        const tt = this.take(4);
        return this.floats().getFloat32(tt, !0)
      }
      double() {
        const tt = this.take(8);
        return this.floats().getFloat64(tt, !0)
      }
      str() {
        const tt = this.size(),
          pt = this.take(tt),
          ht = pt + tt;
        if (tt <= 32) {
          let tt = "";
          for (let Lt = pt; Lt < ht; Lt++) {
            const At = this.buf[Lt];
            if (At >= 128) return Rt.decode(this.buf.subarray(pt, ht));
            tt += String.fromCharCode(At)
          }
          return tt
        }
        return Rt.decode(this.buf.subarray(pt, ht))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(tt) {
        const pt = this.take(tt);
        return this.buf.slice(pt, pt + tt)
      }
      index(tt) {
        const pt = this.long();
        if (!(pt >= 0 && pt < tt)) throw new RangeError(`avro: index ${pt} of ${tt}`);
        return pt
      }
      rm(tt) {
        const pt = [];
        for (let ht = this.long(); 0 !== ht; ht = this.long()) {
          ht = this.block(ht);
          for (let Lt = 0; Lt < ht; Lt++) pt.push(tt(this))
        }
        return pt
      }
      map(tt) {
        const pt = {};
        for (let ht = this.long(); 0 !== ht; ht = this.long()) {
          ht = this.block(ht);
          for (let Lt = 0; Lt < ht; Lt++) {
            pt[this.str()] = tt(this)
          }
        }
        return pt
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(tt) {
        let pt = tt;
        if (pt < 0 && (pt = -pt, this.long()), pt > this.buf.length - this.at) throw new RangeError(`avro: block of ${pt} items in ${this.buf.length-this.at} bytes`);
        return pt
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const tt = this.long();
        if (tt < 0) throw new RangeError(`avro: length ${tt}`);
        return tt
      }
      u8() {
        const tt = this.buf[this.at];
        if (void 0 === tt) throw new RangeError("avro: truncated");
        return this.at++, tt
      }
      take(tt) {
        const pt = this.at;
        if (tt > this.buf.length - pt) throw new RangeError("avro: truncated");
        return this.at = pt + tt, pt
      }
    }

    function bt(tt, pt) {
      const ht = new At(pt),
        Rt = (0, Lt.jb)(tt, ht);
      return ht.end(), Rt
    }
  },
  45445: (tt, pt, ht) => {
    ht.d(pt, {
      D: () => jt,
      G: () => Rt,
      H: () => Ut,
      I: () => Ot,
      K: () => Mt,
      M: () => Dt,
      N: () => Yt,
      P: () => kt,
      T: () => mt,
      W: () => Ct,
      _: () => rt,
      ab: () => ot,
      db: () => ft,
      e: () => Qt,
      g: () => Kt,
      hb: () => Gt,
      i: () => it,
      jb: () => lt,
      k: () => qt,
      m: () => Bt,
      o: () => Lt,
      p: () => At,
      t: () => It,
      v: () => Tt,
      y: () => et,
      z: () => bt
    });
    const Lt = 2,
      Rt = 12,
      At = 27,
      bt = 40,
      Ut = 52,
      Gt = 59,
      et = 63,
      kt = 83,
      mt = 84,
      Tt = 89,
      Ot = 91,
      rt = 93,
      ft = 94,
      Kt = 95,
      it = 97,
      qt = 101,
      ot = 102,
      It = 73,
      Qt = 16,
      Yt = 86,
      Bt = 60,
      Dt = 17,
      Mt = 56,
      Ct = 100,
      jt = 81;

    function lt(tt, pt) {
      switch (tt) {
        case Lt:
          return function(tt) {
            return {
              lA: zt(tt),
              XA: tt.float(),
              sA: tt.long()
            }
          }(pt);
        case Rt:
          return function(tt) {
            return {
              ct: ut(tt),
              zt: ut(tt)
            }
          }(pt);
        case At:
          return function(tt) {
            return {
              Zh: tt.bool(),
              yh: ut(tt)
            }
          }(pt);
        case bt:
          return pt.str();
        case Ut:
          return function(tt) {
            return {
              id: tt.long(),
              DR: Up(tt)
            }
          }(pt);
        case Gt:
          return function(tt) {
            return {
              uh: ut(tt),
              Ph: ep(tt)
            }
          }(pt);
        case et:
          return pt.str();
        case kt:
        case mt:
          return pt.long();
        case Tt:
          return function(tt) {
            return {
              eL: tt.long(),
              kL: tt.bool(),
              mL: tt.float()
            }
          }(pt);
        case Ot:
          return pt.long();
        case rt:
          return function(tt) {
            return {
              Bt: tt.bool(),
              Dt: Tp(tt)
            }
          }(pt);
        case ft:
          return function(tt) {
            return {
              id: tt.str(),
              position: mp(tt),
              Et: Op(tt),
              style: Zt(tt),
              pp: tt.bool()
            }
          }(pt);
        case Kt:
          return function(tt) {
            return {
              id: ut(tt)
            }
          }(pt);
        case it:
          return function(tt) {
            return {
              GR: tt.long(),
              eR: tt.str(),
              kR: Ap(tt),
              mR: Ap(tt),
              rR: ut(tt),
              fR: ut(tt),
              KR: ut(tt),
              iR: ut(tt),
              qR: ut(tt),
              oR: Ap(tt),
              IR: Ap(tt),
              QR: ut(tt),
              YR: ut(tt),
              BR: ut(tt)
            }
          }(pt);
        case qt:
          return pt.str();
        case ot:
          return pt.long();
        case It:
          return function(tt) {
            return {
              mA: tt.long(),
              TA: tt.str(),
              OA: tt.float()
            }
          }(pt);
        case Qt:
          return function(tt) {
            return {
              JL: tt.bool(),
              tR: ut(tt),
              pR: tt.str(),
              hR: fp(tt),
              LR: fp(tt),
              RR: tt.bool(),
              AR: tt.long(),
              bR: Kp(tt)
            }
          }(pt);
        case Yt:
          return function(tt) {
            return {
              yA: ut(tt)
            }
          }(pt);
        case Bt:
          return function(tt) {
            return {
              Ch: tt.str(),
              jh: tt.str(),
              Xh: ip(tt),
              sh: tt.str(),
              dh: Jt(tt),
              Wh: tt.float()
            }
          }(pt);
        case Dt:
          return function(tt) {
            return {
              Ch: tt.str(),
              jh: tt.str(),
              Xh: ip(tt)
            }
          }(pt);
        case Mt:
          return function(tt) {
            return tt.rm(qp)
          }(pt);
        case Ct:
          return function(tt) {
            return {
              NA: Ip(tt),
              cA: wt(tt)
            }
          }(pt);
        case jt:
          return function(tt) {
            return {
              ep: tt.bool(),
              kp: ut(tt),
              mp: Yp(tt),
              Op: vp(tt)
            }
          }(pt);
        default:
          throw new Error(`no reader for to-client message ${tt}`)
      }
    }

    function Xt(tt) {
      return {
        entityName: tt.str()
      }
    }

    function st(tt) {
      const pt = tt.index(4);
      return 0 === pt ? tt.str() : 1 === pt ? tt.long() : 2 === pt ? tt.bool() : Xt(tt)
    }

    function dt(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return tt.map(st)
      }(tt)
    }

    function Wt(tt) {
      return {
        translationKey: tt.str(),
        params: dt(tt)
      }
    }

    function ut(tt) {
      return 0 === tt.index(2) ? null : tt.str()
    }

    function Pt(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          color: ut(tt),
          colour: ut(tt),
          fontSize: ut(tt)
        }
      }(tt)
    }

    function gt(tt) {
      return {
        icon: tt.str(),
        style: Pt(tt)
      }
    }

    function Ft(tt) {
      const pt = tt.index(3);
      return 0 === pt ? {
        string: tt.str()
      } : 1 === pt ? {
        styledEntityName: Xt(tt)
      } : {
        styledTranslatedText: Wt(tt)
      }
    }

    function nt(tt) {
      const pt = tt.index(3);
      return 0 === pt ? null : 1 === pt ? tt.str() : tt.long()
    }

    function vt(tt) {
      return 0 === tt.index(2) ? null : tt.float()
    }

    function Zt(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          color: ut(tt),
          colour: ut(tt),
          fontWeight: nt(tt),
          fontStyle: ut(tt),
          fontSize: ut(tt),
          opacity: vt(tt)
        }
      }(tt)
    }

    function yt(tt) {
      return {
        str: Ft(tt),
        style: Zt(tt),
        clickableUrl: ut(tt)
      }
    }

    function Nt(tt) {
      return tt.str()
    }

    function wt(tt) {
      return tt.rm(Nt)
    }

    function xt(tt) {
      return 0 === tt.index(2) ? null : wt(tt)
    }

    function Ht(tt) {
      return {
        type: tt.str(),
        progress: tt.float(),
        width: ut(tt),
        height: ut(tt),
        colours: xt(tt),
        backgroundColour: ut(tt)
      }
    }

    function Vt(tt) {
      return {
        type: tt.str(),
        action: tt.str(),
        style: Zt(tt)
      }
    }

    function ct(tt) {
      const pt = tt.index(7);
      return 0 === pt ? {
        string: tt.str()
      } : 1 === pt ? {
        entityName: Xt(tt)
      } : 2 === pt ? {
        translatedText: Wt(tt)
      } : 3 === pt ? {
        styledIcon: gt(tt)
      } : 4 === pt ? {
        St: yt(tt)
      } : 5 === pt ? {
        styledProgressBar: Ht(tt)
      } : {
        styledKeyBinding: Vt(tt)
      }
    }

    function zt(tt) {
      return tt.rm(ct)
    }
    const Et = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function St(tt) {
      return Et[tt.index(5)]
    }

    function Jt(tt) {
      return 0 === tt.index(2) ? null : tt.double()
    }

    function tp(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          lR: Jt(tt),
          XR: tt.double(),
          sR: tt.double(),
          dR: tt.bool(),
          description: zt(tt),
          WR: tt.str(),
          scale: Jt(tt),
          rotation: Jt(tt)
        }
      }(tt)
    }

    function pp(tt) {
      return 0 === tt.index(2) ? null : tt.bool()
    }

    function hp(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          PR: tt.double(),
          icon: tt.str(),
          label: zt(tt),
          gR: tt.bool(),
          scale: Jt(tt),
          rotation: Jt(tt),
          FR: pp(tt)
        }
      }(tt)
    }

    function Lp(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          lR: Jt(tt),
          vR: tt.double(),
          ZR: tt.double(),
          yR: tt.double(),
          gravity: tt.double(),
          NR: tt.double(),
          wR: tt.double(),
          xR: tt.double(),
          dR: tt.bool(),
          description: zt(tt),
          icon: ut(tt)
        }
      }(tt)
    }

    function Rp(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          speed: tt.double(),
          VR: tt.double(),
          label: zt(tt),
          icon: ut(tt),
          scale: Jt(tt),
          rotation: Jt(tt)
        }
      }(tt)
    }

    function Ap(tt) {
      return 0 === tt.index(2) ? null : tt.long()
    }

    function bp(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          zR: tt.long(),
          aR: tt.double(),
          ER: tt.double(),
          JR: Ap(tt),
          label: zt(tt),
          icon: ut(tt)
        }
      }(tt)
    }

    function Up(tt) {
      return {
        type: St(tt),
        progressBar: tp(tt),
        timedClick: hp(tt),
        gravityBar: Lp(tt),
        precisionBar: Rp(tt),
        rhythmClick: bp(tt)
      }
    }
    const Gp = ["playerGone", "rateLimited"];

    function ep(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return Gp[tt.index(2)]
      }(tt)
    }

    function kp(tt) {
      return tt.float()
    }

    function mp(tt) {
      return tt.rm(kp)
    }

    function Tp(tt) {
      return 0 === tt.index(2) ? null : mp(tt)
    }

    function Op(tt) {
      return 0 === tt.index(2) ? null : zt(tt)
    }

    function rp(tt) {
      return tt.long()
    }

    function fp(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return tt.rm(rp)
      }(tt)
    }

    function Kp(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          Ft: tt.str(),
          wt: tt.long()
        }
      }(tt)
    }

    function ip(tt) {
      const pt = tt.index(3);
      return 0 === pt ? null : 1 === pt ? tt.str() : Wt(tt)
    }

    function qp(tt) {
      return {
        xL: tt.str(),
        HL: tt.str(),
        VL: tt.str()
      }
    }

    function op(tt) {
      return {
        wA: tt.str(),
        xA: ut(tt),
        HA: ut(tt),
        VA: wt(tt)
      }
    }

    function Ip(tt) {
      return tt.rm(op)
    }

    function Qp(tt) {
      return {
        Tp: tt.str(),
        x: tt.long(),
        y: tt.long(),
        z: tt.long()
      }
    }

    function Yp(tt) {
      return tt.rm(Qp)
    }

    function Bp(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          Fp: tt.float(),
          np: tt.long(),
          vp: tt.long()
        }
      }(tt)
    }

    function Dp(tt) {
      return {
        blockName: tt.str(),
        jp: tt.bool(),
        lp: tt.bool(),
        Xp: tt.bool(),
        sp: tt.float(),
        dp: tt.float(),
        Wp: tt.long(),
        Pp: Bp(tt)
      }
    }

    function Mp(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return tt.rm(Dp)
      }(tt)
    }

    function Cp(tt) {
      return {
        Dp: tt.str(),
        Mp: Mp(tt)
      }
    }

    function jp(tt) {
      return {
        blockName: tt.str(),
        frequency: tt.float()
      }
    }

    function lp(tt) {
      return tt.rm(jp)
    }

    function Xp(tt) {
      return {
        Np: tt.str(),
        wp: tt.str(),
        frequency: tt.float(),
        xp: lp(tt)
      }
    }

    function sp(tt) {
      return tt.rm(Xp)
    }

    function dp(tt) {
      return {
        blockName: tt.str(),
        radius: tt.long(),
        zp: tt.long(),
        Kp: tt.long(),
        qp: tt.long(),
        ap: tt.float()
      }
    }

    function Wp(tt) {
      return tt.rm(dp)
    }

    function Pp(tt) {
      return {
        Kp: tt.long(),
        qp: tt.long(),
        Ip: tt.long(),
        Qp: tt.bool(),
        Yp: Cp(tt),
        Zp: sp(tt),
        Vp: Wp(tt)
      }
    }

    function gp(tt) {
      return tt.rm(Pp)
    }

    function Fp(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          name: tt.str(),
          ph: ut(tt)
        }
      }(tt)
    }

    function np(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          terrain: Fp(tt),
          hh: Wp(tt)
        }
      }(tt)
    }

    function vp(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          layers: gp(tt),
          Ep: np(tt)
        }
      }(tt)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);