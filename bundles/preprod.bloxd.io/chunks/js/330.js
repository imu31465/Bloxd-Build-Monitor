export const id = 330;
export const ids = [330];
export const modules = {
  42921: (pp, op, gp) => {
    gp.d(op, {
      e: () => ap,
      f: () => Dp,
      i: () => Op
    });
    var Zp = gp(42929),
      Tp = gp(7417),
      zp = gp(42932);

    function Op(pp) {
      return pp.payloadKind === Tp.Cc.Msgpack ? (0, Zp.e)(pp.payload) : void 0
    }

    function Dp(pp, op) {
      if (op.payloadKind === Tp.Cc.Bytes || op.payloadKind === Tp.Cc.MsgpackBin) return (0, zp.c)(pp, op.payload)
    }

    function ap(pp) {
      return null !== pp && "object" === typeof pp
    }
  },
  42936: (pp, op, gp) => {
    gp.d(op, {
      b: () => lp,
      f: () => bp,
      h: () => jp,
      l: () => Ip,
      m: () => ip
    });
    var Zp = gp(7417),
      Tp = gp(40894);
    const zp = new Map,
      Op = new Set,
      Dp = new Set;
    let ap = 0,
      Bp = 0;

    function Ip(pp, op) {
      let gp = zp.get(pp);
      return gp || (gp = new Set, zp.set(pp, gp)), gp.add(op), () => {
        gp.delete(op)
      }
    }

    function lp() {
      return 0 !== ap
    }

    function bp(pp) {
      return Op.add(pp), () => {
        Op.delete(pp)
      }
    }

    function jp(pp) {
      return Dp.add(pp), () => {
        Dp.delete(pp)
      }
    }
    const qp = "A raw message listener threw";

    function Cp(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Op;
      for (const Zp of op) try {
        Zp()
      } catch (gp) {
        pp ? (0, Tp.n)(gp, qp) : console.error(qp, gp)
      }
    }
    const ip = {
      fire: function(pp) {
        if ("connection" === pp.type) {
          const op = pp.phase === Zp.G.Activated && pp.conn !== ap && pp.conn > Bp,
            gp = (pp.phase === Zp.G.Left || pp.phase === Zp.G.Closed) && pp.conn === ap;
          return void(op || gp ? (ap = op ? pp.conn : 0, Cp(!0)) : pp.phase === Zp.G.Resumed && 0 !== ap && pp.conn > Bp && (ap = pp.conn, Cp(!0, Dp)))
        }
        const op = zp.get(pp.dD);
        if (op && pp.conn === ap && 0 !== ap)
          for (const Zp of op) try {
            Zp(pp)
          } catch (gp) {
            (0, Tp.n)(gp, qp)
          }
      },
      close: function(pp) {
        Bp = Math.max(Bp, pp, ap), 0 !== ap && (ap = 0, Cp(!1))
      }
    }
  },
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
  42932: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op
    });
    var Zp = gp(42912);
    const Tp = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class zp {
      constructor(pp) {
        this.buf = pp, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let pp = this.u8(),
          op = 127 & pp,
          gp = 128;
        for (; 128 & pp;) {
          if (gp > 2 ** 63) throw new RangeError("avro: varint too long");
          pp = this.u8(), op += (127 & pp) * gp, gp *= 128
        }
        return op % 2 === 1 ? -(op + 1) / 2 : op / 2
      }
      float() {
        const pp = this.take(4);
        return this.floats().getFloat32(pp, !0)
      }
      double() {
        const pp = this.take(8);
        return this.floats().getFloat64(pp, !0)
      }
      str() {
        const pp = this.size(),
          op = this.take(pp),
          gp = op + pp;
        if (pp <= 32) {
          let pp = "";
          for (let Zp = op; Zp < gp; Zp++) {
            const zp = this.buf[Zp];
            if (zp >= 128) return Tp.decode(this.buf.subarray(op, gp));
            pp += String.fromCharCode(zp)
          }
          return pp
        }
        return Tp.decode(this.buf.subarray(op, gp))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(pp) {
        const op = this.take(pp);
        return this.buf.slice(op, op + pp)
      }
      index(pp) {
        const op = this.long();
        if (!(op >= 0 && op < pp)) throw new RangeError(`avro: index ${op} of ${pp}`);
        return op
      }
      Bl(pp) {
        const op = [];
        for (let gp = this.long(); 0 !== gp; gp = this.long()) {
          gp = this.block(gp);
          for (let Zp = 0; Zp < gp; Zp++) op.push(pp(this))
        }
        return op
      }
      map(pp) {
        const op = {};
        for (let gp = this.long(); 0 !== gp; gp = this.long()) {
          gp = this.block(gp);
          for (let Zp = 0; Zp < gp; Zp++) {
            op[this.str()] = pp(this)
          }
        }
        return op
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(pp) {
        let op = pp;
        if (op < 0 && (op = -op, this.long()), op > this.buf.length - this.at) throw new RangeError(`avro: block of ${op} items in ${this.buf.length-this.at} bytes`);
        return op
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const pp = this.long();
        if (pp < 0) throw new RangeError(`avro: length ${pp}`);
        return pp
      }
      u8() {
        const pp = this.buf[this.at];
        if (void 0 === pp) throw new RangeError("avro: truncated");
        return this.at++, pp
      }
      take(pp) {
        const op = this.at;
        if (pp > this.buf.length - op) throw new RangeError("avro: truncated");
        return this.at = op + pp, op
      }
    }

    function Op(pp, op) {
      const gp = new zp(op),
        Tp = (0, Zp.db)(pp, gp);
      return gp.end(), Tp
    }
  },
  42912: (pp, op, gp) => {
    gp.d(op, {
      $: () => ap,
      D: () => sp,
      E: () => Tp,
      H: () => Dp,
      K: () => jp,
      L: () => Ap,
      M: () => Fp,
      N: () => Sp,
      Q: () => Ip,
      S: () => lp,
      V: () => yp,
      W: () => qp,
      X: () => dp,
      Y: () => Cp,
      d: () => vp,
      db: () => Jp,
      g: () => ip,
      k: () => Up,
      l: () => rp,
      o: () => Rp,
      s: () => Zp,
      t: () => zp,
      u: () => Vp,
      v: () => bp,
      x: () => Bp,
      z: () => Op
    });
    const Zp = 2,
      Tp = 12,
      zp = 27,
      Op = 40,
      Dp = 52,
      ap = 59,
      Bp = 63,
      Ip = 83,
      lp = 84,
      bp = 89,
      jp = 91,
      qp = 93,
      Cp = 94,
      ip = 95,
      Up = 97,
      rp = 101,
      dp = 102,
      Vp = 73,
      vp = 16,
      Sp = 86,
      Rp = 60,
      Fp = 17,
      Ap = 56,
      yp = 100,
      sp = 81;

    function Jp(pp, op) {
      switch (pp) {
        case Zp:
          return function(pp) {
            return {
              Mp: ep(pp),
              np: pp.float(),
              Xp: pp.long()
            }
          }(op);
        case Tp:
          return function(pp) {
            return {
              Op: Xp(pp),
              Dp: Xp(pp)
            }
          }(op);
        case zp:
          return function(pp) {
            return {
              Zz: pp.bool(),
              Tz: Xp(pp)
            }
          }(op);
        case Op:
          return op.str();
        case Dp:
          return function(pp) {
            return {
              id: pp.long(),
              mg: Do(pp)
            }
          }(op);
        case ap:
          return function(pp) {
            return {
              Ho: Xp(pp),
              uo: Bo(pp)
            }
          }(op);
        case Bp:
          return op.str();
        case Ip:
        case lp:
          return op.long();
        case bp:
          return function(pp) {
            return {
              Bo: pp.long(),
              Io: pp.bool(),
              bo: pp.float()
            }
          }(op);
        case jp:
          return op.long();
        case qp:
          return function(pp) {
            return {
              Yp: pp.bool(),
              xp: jo(pp)
            }
          }(op);
        case Cp:
          return function(pp) {
            return {
              id: pp.str(),
              position: bo(pp),
              Ip: qo(pp),
              style: Pp(pp),
              qp: pp.bool()
            }
          }(op);
        case ip:
          return function(pp) {
            return {
              id: Xp(pp)
            }
          }(op);
        case Up:
          return function(pp) {
            return {
              dz: pp.long(),
              Vz: pp.str(),
              vz: zo(pp),
              Sz: zo(pp),
              Rz: Xp(pp),
              Fz: Xp(pp),
              Az: Xp(pp),
              yz: Xp(pp),
              sz: Xp(pp),
              Jz: zo(pp),
              Lz: zo(pp),
              kz: Xp(pp),
              Mz: Xp(pp),
              nz: Xp(pp)
            }
          }(op);
        case rp:
          return op.str();
        case dp:
          return op.long();
        case Vp:
          return function(pp) {
            return {
              sT: pp.long(),
              JT: pp.str(),
              kT: pp.float()
            }
          }(op);
        case vp:
          return function(pp) {
            return {
              vg: pp.bool(),
              Sg: Xp(pp),
              Rg: pp.str(),
              Fg: io(pp),
              Ag: io(pp),
              yg: pp.bool(),
              sg: pp.long(),
              Jg: Uo(pp)
            }
          }(op);
        case Sp:
          return function(pp) {
            return {
              rz: Xp(pp)
            }
          }(op);
        case Rp:
          return function(pp) {
            return {
              Iz: pp.str(),
              lz: pp.str(),
              bz: ro(pp),
              Xz: pp.str(),
              mz: Np(pp),
              Wz: pp.float()
            }
          }(op);
        case Fp:
          return function(pp) {
            return {
              Iz: pp.str(),
              lz: pp.str(),
              bz: ro(pp)
            }
          }(op);
        case Ap:
          return function(pp) {
            return pp.Bl(Vo)
          }(op);
        case yp:
          return function(pp) {
            return {
              Vp: So(pp),
              Ap: xp(pp)
            }
          }(op);
        case sp:
          return function(pp) {
            return {
              FZ: pp.bool(),
              AZ: Xp(pp),
              yZ: Fo(pp),
              JZ: Po(pp)
            }
          }(op);
        default:
          throw new Error(`no reader for to-client message ${pp}`)
      }
    }

    function Lp(pp) {
      return {
        entityName: pp.str()
      }
    }

    function kp(pp) {
      const op = pp.index(4);
      return 0 === op ? pp.str() : 1 === op ? pp.long() : 2 === op ? pp.bool() : Lp(pp)
    }

    function Mp(pp) {
      return 0 === pp.index(2) ? null : function(pp) {
        return pp.map(kp)
      }(pp)
    }

    function np(pp) {
      return {
        translationKey: pp.str(),
        params: Mp(pp)
      }
    }

    function Xp(pp) {
      return 0 === pp.index(2) ? null : pp.str()
    }

    function mp(pp) {
      return 0 === pp.index(2) ? null : function(pp) {
        return {
          color: Xp(pp),
          colour: Xp(pp),
          fontSize: Xp(pp)
        }
      }(pp)
    }

    function Wp(pp) {
      return {
        icon: pp.str(),
        style: mp(pp)
      }
    }

    function cp(pp) {
      const op = pp.index(3);
      return 0 === op ? {
        string: pp.str()
      } : 1 === op ? {
        styledEntityName: Lp(pp)
      } : {
        styledTranslatedText: np(pp)
      }
    }

    function Gp(pp) {
      const op = pp.index(3);
      return 0 === op ? null : 1 === op ? pp.str() : pp.long()
    }

    function wp(pp) {
      return 0 === pp.index(2) ? null : pp.float()
    }

    function Pp(pp) {
      return 0 === pp.index(2) ? null : function(pp) {
        return {
          color: Xp(pp),
          colour: Xp(pp),
          fontWeight: Gp(pp),
          fontStyle: Xp(pp),
          fontSize: Xp(pp),
          opacity: wp(pp)
        }
      }(pp)
    }

    function Hp(pp) {
      return {
        str: cp(pp),
        style: Pp(pp),
        clickableUrl: Xp(pp)
      }
    }

    function Yp(pp) {
      return pp.str()
    }

    function xp(pp) {
      return pp.Bl(Yp)
    }

    function Qp(pp) {
      return 0 === pp.index(2) ? null : xp(pp)
    }

    function Ep(pp) {
      return {
        type: pp.str(),
        progress: pp.float(),
        width: Xp(pp),
        height: Xp(pp),
        colours: Qp(pp),
        backgroundColour: Xp(pp)
      }
    }

    function hp(pp) {
      return {
        type: pp.str(),
        action: pp.str(),
        style: Pp(pp)
      }
    }

    function tp(pp) {
      const op = pp.index(7);
      return 0 === op ? {
        string: pp.str()
      } : 1 === op ? {
        entityName: Lp(pp)
      } : 2 === op ? {
        translatedText: np(pp)
      } : 3 === op ? {
        styledIcon: Wp(pp)
      } : 4 === op ? {
        lp: Hp(pp)
      } : 5 === op ? {
        styledProgressBar: Ep(pp)
      } : {
        styledKeyBinding: hp(pp)
      }
    }

    function ep(pp) {
      return pp.Bl(tp)
    }
    const fp = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function Kp(pp) {
      return fp[pp.index(5)]
    }

    function Np(pp) {
      return 0 === pp.index(2) ? null : pp.double()
    }

    function po(pp) {
      return 0 === pp.index(2) ? null : function(pp) {
        return {
          Pg: Np(pp),
          Hg: pp.double(),
          ug: pp.double(),
          Yg: pp.bool(),
          description: ep(pp),
          xg: pp.str(),
          scale: Np(pp),
          rotation: Np(pp)
        }
      }(pp)
    }

    function oo(pp) {
      return 0 === pp.index(2) ? null : pp.bool()
    }

    function go(pp) {
      return 0 === pp.index(2) ? null : function(pp) {
        return {
          Eg: pp.double(),
          icon: pp.str(),
          label: ep(pp),
          hg: pp.bool(),
          scale: Np(pp),
          rotation: Np(pp),
          tg: oo(pp)
        }
      }(pp)
    }

    function Zo(pp) {
      return 0 === pp.index(2) ? null : function(pp) {
        return {
          Pg: Np(pp),
          Kg: pp.double(),
          Ng: pp.double(),
          pZ: pp.double(),
          gravity: pp.double(),
          oZ: pp.double(),
          gZ: pp.double(),
          ZZ: pp.double(),
          Yg: pp.bool(),
          description: ep(pp),
          icon: Xp(pp)
        }
      }(pp)
    }

    function To(pp) {
      return 0 === pp.index(2) ? null : function(pp) {
        return {
          speed: pp.double(),
          zZ: pp.double(),
          label: ep(pp),
          icon: Xp(pp),
          scale: Np(pp),
          rotation: Np(pp)
        }
      }(pp)
    }

    function zo(pp) {
      return 0 === pp.index(2) ? null : pp.long()
    }

    function Oo(pp) {
      return 0 === pp.index(2) ? null : function(pp) {
        return {
          DZ: pp.long(),
          aZ: pp.double(),
          BZ: pp.double(),
          IZ: zo(pp),
          label: ep(pp),
          icon: Xp(pp)
        }
      }(pp)
    }

    function Do(pp) {
      return {
        type: Kp(pp),
        progressBar: po(pp),
        timedClick: go(pp),
        gravityBar: Zo(pp),
        precisionBar: To(pp),
        rhythmClick: Oo(pp)
      }
    }
    const ao = ["playerGone", "rateLimited"];

    function Bo(pp) {
      return 0 === pp.index(2) ? null : function(pp) {
        return ao[pp.index(2)]
      }(pp)
    }

    function Io(pp) {
      return pp.float()
    }

    function bo(pp) {
      return pp.Bl(Io)
    }

    function jo(pp) {
      return 0 === pp.index(2) ? null : bo(pp)
    }

    function qo(pp) {
      return 0 === pp.index(2) ? null : ep(pp)
    }

    function Co(pp) {
      return pp.long()
    }

    function io(pp) {
      return 0 === pp.index(2) ? null : function(pp) {
        return pp.Bl(Co)
      }(pp)
    }

    function Uo(pp) {
      return 0 === pp.index(2) ? null : function(pp) {
        return {
          fp: pp.str(),
          zo: pp.long()
        }
      }(pp)
    }

    function ro(pp) {
      const op = pp.index(3);
      return 0 === op ? null : 1 === op ? pp.str() : np(pp)
    }

    function Vo(pp) {
      return {
        lZ: pp.str(),
        bZ: pp.str(),
        jZ: pp.str()
      }
    }

    function vo(pp) {
      return {
        vp: pp.str(),
        Sp: Xp(pp),
        Rp: Xp(pp),
        Fp: xp(pp)
      }
    }

    function So(pp) {
      return pp.Bl(vo)
    }

    function Ro(pp) {
      return {
        sZ: pp.str(),
        x: pp.long(),
        y: pp.long(),
        z: pp.long()
      }
    }

    function Fo(pp) {
      return pp.Bl(Ro)
    }

    function Ao(pp) {
      return 0 === pp.index(2) ? null : function(pp) {
        return {
          eZ: pp.float(),
          fZ: pp.long(),
          KZ: pp.long()
        }
      }(pp)
    }

    function yo(pp) {
      return {
        blockName: pp.str(),
        HZ: pp.bool(),
        uZ: pp.bool(),
        YZ: pp.bool(),
        xZ: pp.float(),
        QZ: pp.float(),
        EZ: pp.long(),
        hZ: Ao(pp)
      }
    }

    function so(pp) {
      return 0 === pp.index(2) ? null : function(pp) {
        return pp.Bl(yo)
      }(pp)
    }

    function Jo(pp) {
      return {
        GZ: pp.str(),
        wZ: so(pp)
      }
    }

    function Lo(pp) {
      return {
        blockName: pp.str(),
        frequency: pp.float()
      }
    }

    function ko(pp) {
      return pp.Bl(Lo)
    }

    function Mo(pp) {
      return {
        oT: pp.str(),
        gT: pp.str(),
        frequency: pp.float(),
        ZT: ko(pp)
      }
    }

    function no(pp) {
      return pp.Bl(Mo)
    }

    function Xo(pp) {
      return {
        blockName: pp.str(),
        radius: pp.long(),
        DT: pp.long(),
        MZ: pp.long(),
        nZ: pp.long(),
        aT: pp.float()
      }
    }

    function mo(pp) {
      return pp.Bl(Xo)
    }

    function Wo(pp) {
      return {
        MZ: pp.long(),
        nZ: pp.long(),
        XZ: pp.long(),
        mZ: pp.bool(),
        WZ: Jo(pp),
        NZ: no(pp),
        zT: mo(pp)
      }
    }

    function co(pp) {
      return pp.Bl(Wo)
    }

    function Go(pp) {
      return 0 === pp.index(2) ? null : function(pp) {
        return {
          name: pp.str(),
          jT: Xp(pp)
        }
      }(pp)
    }

    function wo(pp) {
      return 0 === pp.index(2) ? null : function(pp) {
        return {
          terrain: Go(pp),
          qT: mo(pp)
        }
      }(pp)
    }

    function Po(pp) {
      return 0 === pp.index(2) ? null : function(pp) {
        return {
          layers: co(pp),
          IT: wo(pp)
        }
      }(pp)
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);