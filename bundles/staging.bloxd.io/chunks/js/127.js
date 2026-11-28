export const id = 127;
export const ids = [127];
export const modules = {
  42463: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Qt,
      f: () => Dt,
      i: () => Wt
    });
    var dt = bt(42472),
      qt = bt(5589),
      Kt = bt(42481);

    function Wt(tt) {
      return tt.payloadKind === qt.xc.Msgpack ? (0, dt.b)(tt.payload) : void 0
    }

    function Dt(tt, jt) {
      if (jt.payloadKind === qt.xc.Bytes || jt.payloadKind === qt.xc.MsgpackBin) return (0, Kt.c)(tt, jt.payload)
    }

    function Qt(tt) {
      return null !== tt && "object" === typeof tt
    }
  },
  42483: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Vt,
      g: () => pt,
      i: () => It,
      m: () => Jt,
      q: () => ot
    });
    var dt = bt(5589),
      qt = bt(42485);
    const Kt = new Map,
      Wt = new Set,
      Dt = new Set;
    let Qt = 0,
      Ct = 0;

    function Jt(tt, jt) {
      let bt = Kt.get(tt);
      return bt || (bt = new Set, Kt.set(tt, bt)), bt.add(jt), () => {
        bt.delete(jt)
      }
    }

    function Vt() {
      return 0 !== Qt
    }

    function pt(tt) {
      return Wt.add(tt), () => {
        Wt.delete(tt)
      }
    }

    function It(tt) {
      return Dt.add(tt), () => {
        Dt.delete(tt)
      }
    }
    const Tt = "A raw message listener threw";

    function nt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wt;
      for (const dt of jt) try {
        dt()
      } catch (bt) {
        tt ? (0, qt.j)(bt, Tt) : console.error(Tt, bt)
      }
    }
    const ot = {
      fire: function(tt) {
        if ("connection" === tt.type) {
          const jt = tt.phase === dt.M.Activated && tt.conn !== Qt && tt.conn > Ct,
            bt = (tt.phase === dt.M.Left || tt.phase === dt.M.Closed) && tt.conn === Qt;
          return void(jt || bt ? (Qt = jt ? tt.conn : 0, nt(!0)) : tt.phase === dt.M.Resumed && 0 !== Qt && tt.conn > Ct && (Qt = tt.conn, nt(!0, Dt)))
        }
        const jt = Kt.get(tt.VW);
        if (jt && tt.conn === Qt && 0 !== Qt)
          for (const dt of jt) try {
            dt(tt)
          } catch (bt) {
            (0, qt.j)(bt, Tt)
          }
      },
      close: function(tt) {
        Ct = Math.max(Ct, tt, Qt), 0 !== Qt && (Qt = 0, nt(!1))
      }
    }
  },
  42454: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Ct,
      g: () => Qt,
      h: () => Dt
    });
    var dt = bt(1295),
      qt = bt(42419);
    const Kt = new TextDecoder,
      Wt = new TextEncoder;

    function Dt(tt, jt) {
      const bt = tt.queries.entityName(jt);
      if (bt === qt.Qc) return;
      const Wt = tt.memoryData(tt.scratch(), 4 + bt, 4, "entity_name's answer");
      if (!Wt) return;
      const Dt = Wt.getUint32(0, !0),
        Qt = Kt.decode(new Uint8Array(Wt.buffer, Wt.byteOffset + 4, bt));
      return (0, dt.d)(Qt, !1, Dt === qt.Vd ? null : Dt)
    }

    function Qt(tt, jt, bt) {
      const dt = Wt.encode(bt);
      if (dt.length > qt.Lb) return !1;
      const Kt = tt.memoryView(Uint8Array, tt.scratch(), dt.length, "has_effect's name");
      return !!Kt && (Kt.set(dt), 1 === tt.queries.hasEffect(jt, dt.length))
    }

    function Ct(tt, jt, bt, dt) {
      const Wt = tt.queries.blockData(jt, bt, dt);
      if (Wt === qt.Qc) return;
      const Dt = tt.memoryView(Uint8Array, tt.scratch(), Wt, "block_data's answer");
      return Dt ? JSON.parse(Kt.decode(Dt)) : void 0
    }
  },
  42472: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => qt,
      f: () => Jt
    });
    const dt = new TextDecoder;

    function qt(tt) {
      const jt = new Kt(tt),
        bt = jt.value();
      if (jt.at !== tt.length) throw new Error(`msgpack: ${tt.length-jt.at} bytes after the value`);
      return bt
    }
    class Kt {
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
        const jt = this.at;
        if (jt + tt > this.bytes.length) throw new Error(`msgpack: ${tt} bytes past the end at ${jt}`);
        return this.at = jt + tt, jt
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
        const jt = this.take(8);
        return tt ? this.view.getBigInt64(jt, !1) : this.view.getBigUint64(jt, !1)
      }
      str(tt) {
        const jt = this.take(tt),
          bt = this.bytes;
        if (tt < 16) {
          let qt = "";
          for (let Kt = jt; Kt < jt + tt; Kt++) {
            const Wt = bt[Kt];
            if (Wt >= 128) return dt.decode(bt.subarray(jt, jt + tt));
            qt += String.fromCharCode(Wt)
          }
          return qt
        }
        return dt.decode(bt.subarray(jt, jt + tt))
      }
      bin(tt) {
        const jt = this.take(tt);
        return this.bytes.subarray(jt, jt + tt)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(tt) {
        this.enter();
        const jt = [];
        for (let bt = 0; bt < tt; bt++) jt.push(this.value());
        return this.depth--, jt
      }
      map(tt) {
        this.enter();
        const jt = {};
        for (let bt = 0; bt < tt; bt++) {
          const tt = this.value(),
            bt = this.value();
          jt["__proto__" === tt ? "__proto_" : String(tt)] = bt
        }
        return this.depth--, jt
      }
      ext(tt) {
        const jt = this.view.getInt8(this.take(1)),
          bt = this.take(tt);
        if (0 !== jt) {
          if (-1 === jt) {
            if (1 === tt) return new Date(NaN);
            if (4 === tt) return new Date(1e3 * this.view.getUint32(bt, !1));
            if (8 === tt) {
              const tt = this.view.getUint32(bt, !1),
                jt = tt >>> 2,
                dt = 4294967296 * (3 & tt) + this.view.getUint32(bt + 4, !1);
              return new Date(1e3 * dt + jt / 1e6)
            }
            if (12 === tt) {
              const tt = this.view.getUint32(bt, !1),
                jt = 4294967296 * this.view.getInt32(bt + 4, !1) + this.view.getUint32(bt + 8, !1);
              return new Date(1e3 * jt + tt / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${jt} of ${tt} bytes`)
        }
      }
    }
    const Wt = new TextEncoder,
      Dt = -(2n ** 63n),
      Qt = 2n ** 63n - 1n,
      Ct = 2n ** 64n - 1n;

    function Jt(tt) {
      const jt = new Vt;
      return jt.value(tt, 0), jt.bytes()
    }
    class Vt {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(tt, jt) {
        if (jt > 512) throw new Error("msgpack: nested too deep");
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
              for (const bt of tt) this.value(bt, jt + 1)
            } else {
              var bt, dt;
              if (Object.getPrototypeOf(tt) !== Object.prototype && null !== Object.getPrototypeOf(tt)) throw new Error(`msgpack: can't encode a ${null!==(bt=null===(dt=tt.constructor)||void 0===dt?void 0:dt.name)&&void 0!==bt?bt:"object"}`);
              {
                const bt = Object.keys(tt);
                this.head(bt.length, 222, 128, 222, 223);
                for (const dt of bt) this.string(dt), this.value(tt[dt], jt + 1)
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
        const jt = tt >= Dt && tt <= Qt;
        if (!jt && (tt < 0n || tt > Ct)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(jt ? 211 : 207), this.room(8), jt ? this.view.setBigInt64(this.at, tt, !1) : this.view.setBigUint64(this.at, tt, !1), this.at += 8
      }
      string(tt) {
        const jt = Wt.encode(tt);
        this.head(jt.length, 217, 160, 218, 219), this.room(jt.length), this.buf.set(jt, this.at), this.at += jt.length
      }
      head(tt, jt, bt, dt, qt) {
        bt >= 0 && tt < (160 === bt ? 32 : 16) ? this.u8(bt | tt) : jt !== dt && tt < 256 ? (this.u8(jt), this.u8(tt)) : tt < 65536 ? (this.u8(dt), this.u16(tt)) : (this.u8(qt), this.u32(tt))
      }
      room(tt) {
        if (this.at + tt <= this.buf.length) return;
        let jt = 2 * this.buf.length;
        for (; jt < this.at + tt;) jt *= 2;
        const bt = new Uint8Array(jt);
        bt.set(this.buf.subarray(0, this.at)), this.buf = bt, this.view = new DataView(bt.buffer)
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
  42481: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Wt
    });
    var dt = bt(42456);
    const qt = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class Kt {
      constructor(tt) {
        this.buf = tt, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let tt = this.u8(),
          jt = 127 & tt,
          bt = 128;
        for (; 128 & tt;) {
          if (bt > 2 ** 63) throw new RangeError("avro: varint too long");
          tt = this.u8(), jt += (127 & tt) * bt, bt *= 128
        }
        return jt % 2 === 1 ? -(jt + 1) / 2 : jt / 2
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
          jt = this.take(tt),
          bt = jt + tt;
        if (tt <= 32) {
          let tt = "";
          for (let dt = jt; dt < bt; dt++) {
            const Kt = this.buf[dt];
            if (Kt >= 128) return qt.decode(this.buf.subarray(jt, bt));
            tt += String.fromCharCode(Kt)
          }
          return tt
        }
        return qt.decode(this.buf.subarray(jt, bt))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(tt) {
        const jt = this.take(tt);
        return this.buf.slice(jt, jt + tt)
      }
      index(tt) {
        const jt = this.long();
        if (!(jt >= 0 && jt < tt)) throw new RangeError(`avro: index ${jt} of ${tt}`);
        return jt
      }
      dJ(tt) {
        const jt = [];
        for (let bt = this.long(); 0 !== bt; bt = this.long()) {
          bt = this.block(bt);
          for (let dt = 0; dt < bt; dt++) jt.push(tt(this))
        }
        return jt
      }
      map(tt) {
        const jt = {};
        for (let bt = this.long(); 0 !== bt; bt = this.long()) {
          bt = this.block(bt);
          for (let dt = 0; dt < bt; dt++) {
            jt[this.str()] = tt(this)
          }
        }
        return jt
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(tt) {
        let jt = tt;
        if (jt < 0 && (jt = -jt, this.long()), jt > this.buf.length - this.at) throw new RangeError(`avro: block of ${jt} items in ${this.buf.length-this.at} bytes`);
        return jt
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
        const jt = this.at;
        if (tt > this.buf.length - jt) throw new RangeError("avro: truncated");
        return this.at = jt + tt, jt
      }
    }

    function Wt(tt, jt) {
      const bt = new Kt(jt),
        qt = (0, dt.jb)(tt, bt);
      return bt.end(), qt
    }
  },
  42456: (tt, jt, bt) => {
    bt.d(jt, {
      $: () => Vt,
      D: () => Ct,
      G: () => Wt,
      J: () => St,
      K: () => qt,
      L: () => Dt,
      N: () => It,
      Q: () => vt,
      T: () => Nt,
      U: () => Bt,
      Y: () => Jt,
      cb: () => Ot,
      d: () => lt,
      db: () => Tt,
      eb: () => Rt,
      h: () => ot,
      hb: () => nt,
      ib: () => Qt,
      jb: () => Mt,
      k: () => rt,
      m: () => it,
      n: () => Yt,
      q: () => dt,
      u: () => Kt,
      y: () => zt,
      z: () => pt
    });
    const dt = 2,
      qt = 12,
      Kt = 27,
      Wt = 40,
      Dt = 52,
      Qt = 59,
      Ct = 63,
      Jt = 83,
      Vt = 84,
      pt = 89,
      It = 91,
      Tt = 93,
      nt = 94,
      ot = 95,
      rt = 97,
      it = 101,
      Rt = 102,
      zt = 73,
      lt = 16,
      Bt = 86,
      Yt = 60,
      Nt = 17,
      vt = 56,
      Ot = 100,
      St = 81;

    function Mt(tt, jt) {
      switch (tt) {
        case dt:
          return function(tt) {
            return {
              FK: kt(tt),
              yK: tt.float(),
              LK: tt.long()
            }
          }(jt);
        case qt:
          return function(tt) {
            return {
              CK: et(tt),
              JK: et(tt)
            }
          }(jt);
        case Kt:
          return function(tt) {
            return {
              mj: tt.bool(),
              ej: et(tt)
            }
          }(jt);
        case Wt:
          return jt.str();
        case Dt:
          return function(tt) {
            return {
              id: tt.long(),
              oK: Dj(tt)
            }
          }(jt);
        case Qt:
          return function(tt) {
            return {
              Hj: et(tt),
              cj: Qj(tt)
            }
          }(jt);
        case Ct:
          return jt.str();
        case Jt:
        case Vt:
          return jt.long();
        case pt:
          return function(tt) {
            return {
              IK: tt.long(),
              TK: tt.bool(),
              nK: tt.float()
            }
          }(jt);
        case It:
          return jt.long();
        case Tt:
          return function(tt) {
            return {
              Uj: tt.bool(),
              Gj: Vj(tt)
            }
          }(jt);
        case nt:
          return function(tt) {
            return {
              id: tt.str(),
              position: Jj(tt),
              Lj: pj(tt),
              style: Pt(tt),
              Aj: tt.bool()
            }
          }(jt);
        case ot:
          return function(tt) {
            return {
              id: et(tt)
            }
          }(jt);
        case rt:
          return function(tt) {
            return {
              sb: tt.long(),
              mb: tt.str(),
              eb: Kj(tt),
              Ub: Kj(tt),
              Gb: et(tt),
              xb: et(tt),
              hb: et(tt),
              Zb: et(tt),
              Pb: et(tt),
              ub: Kj(tt),
              gb: Kj(tt),
              Xb: et(tt),
              Eb: et(tt),
              Fb: et(tt)
            }
          }(jt);
        case it:
          return jt.str();
        case Rt:
          return jt.long();
        case zt:
          return function(tt) {
            return {
              Bq: tt.long(),
              Yq: tt.str(),
              Nq: tt.float()
            }
          }(jt);
        case lt:
          return function(tt) {
            return {
              Pq: tt.bool(),
              uq: et(tt),
              gq: tt.str(),
              Xq: Tj(tt),
              Eq: Tj(tt),
              Fq: tt.bool(),
              yq: tt.long(),
              Lq: nj(tt)
            }
          }(jt);
        case Bt:
          return function(tt) {
            return {
              aj: et(tt)
            }
          }(jt);
        case Yt:
          return function(tt) {
            return {
              AK: tt.str(),
              tW: tt.str(),
              jW: oj(tt),
              bW: tt.str(),
              dW: At(tt),
              qW: tt.float()
            }
          }(jt);
        case Nt:
          return function(tt) {
            return {
              AK: tt.str(),
              tW: tt.str(),
              jW: oj(tt)
            }
          }(jt);
        case vt:
          return function(tt) {
            return tt.dJ(rj)
          }(jt);
        case Ot:
          return function(tt) {
            return {
              vq: Rj(tt),
              cq: Xt(tt)
            }
          }(jt);
        case St:
          return function(tt) {
            return {
              Qd: tt.bool(),
              Cd: et(tt),
              Jd: lj(tt),
              pd: xj(tt)
            }
          }(jt);
        default:
          throw new Error(`no reader for to-client message ${tt}`)
      }
    }

    function Ht(tt) {
      return {
        entityName: tt.str()
      }
    }

    function ct(tt) {
      const jt = tt.index(4);
      return 0 === jt ? tt.str() : 1 === jt ? tt.long() : 2 === jt ? tt.bool() : Ht(tt)
    }

    function st(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return tt.map(ct)
      }(tt)
    }

    function mt(tt) {
      return {
        translationKey: tt.str(),
        params: st(tt)
      }
    }

    function et(tt) {
      return 0 === tt.index(2) ? null : tt.str()
    }

    function Ut(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          color: et(tt),
          colour: et(tt),
          fontSize: et(tt)
        }
      }(tt)
    }

    function Gt(tt) {
      return {
        icon: tt.str(),
        style: Ut(tt)
      }
    }

    function xt(tt) {
      const jt = tt.index(3);
      return 0 === jt ? {
        string: tt.str()
      } : 1 === jt ? {
        styledEntityName: Ht(tt)
      } : {
        styledTranslatedText: mt(tt)
      }
    }

    function ht(tt) {
      const jt = tt.index(3);
      return 0 === jt ? null : 1 === jt ? tt.str() : tt.long()
    }

    function Zt(tt) {
      return 0 === tt.index(2) ? null : tt.float()
    }

    function Pt(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          color: et(tt),
          colour: et(tt),
          fontWeight: ht(tt),
          fontStyle: et(tt),
          fontSize: et(tt),
          opacity: Zt(tt)
        }
      }(tt)
    }

    function ut(tt) {
      return {
        str: xt(tt),
        style: Pt(tt),
        clickableUrl: et(tt)
      }
    }

    function gt(tt) {
      return tt.str()
    }

    function Xt(tt) {
      return tt.dJ(gt)
    }

    function Et(tt) {
      return 0 === tt.index(2) ? null : Xt(tt)
    }

    function Ft(tt) {
      return {
        type: tt.str(),
        progress: tt.float(),
        width: et(tt),
        height: et(tt),
        colours: Et(tt),
        backgroundColour: et(tt)
      }
    }

    function yt(tt) {
      return {
        type: tt.str(),
        action: tt.str(),
        style: Pt(tt)
      }
    }

    function Lt(tt) {
      const jt = tt.index(7);
      return 0 === jt ? {
        string: tt.str()
      } : 1 === jt ? {
        entityName: Ht(tt)
      } : 2 === jt ? {
        translatedText: mt(tt)
      } : 3 === jt ? {
        styledIcon: Gt(tt)
      } : 4 === jt ? {
        kj: ut(tt)
      } : 5 === jt ? {
        styledProgressBar: Ft(tt)
      } : {
        styledKeyBinding: yt(tt)
      }
    }

    function kt(tt) {
      return tt.dJ(Lt)
    }
    const ft = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function wt(tt) {
      return ft[tt.index(5)]
    }

    function At(tt) {
      return 0 === tt.index(2) ? null : tt.double()
    }

    function tj(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          zK: At(tt),
          lK: tt.double(),
          BK: tt.double(),
          YK: tt.bool(),
          description: kt(tt),
          NK: tt.str(),
          scale: At(tt),
          rotation: At(tt)
        }
      }(tt)
    }

    function jj(tt) {
      return 0 === tt.index(2) ? null : tt.bool()
    }

    function bj(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          SK: tt.double(),
          icon: tt.str(),
          label: kt(tt),
          MK: tt.bool(),
          scale: At(tt),
          rotation: At(tt),
          HK: jj(tt)
        }
      }(tt)
    }

    function dj(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          zK: At(tt),
          sK: tt.double(),
          mK: tt.double(),
          eK: tt.double(),
          gravity: tt.double(),
          UK: tt.double(),
          GK: tt.double(),
          xK: tt.double(),
          YK: tt.bool(),
          description: kt(tt),
          icon: et(tt)
        }
      }(tt)
    }

    function qj(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          speed: tt.double(),
          ZK: tt.double(),
          label: kt(tt),
          icon: et(tt),
          scale: At(tt),
          rotation: At(tt)
        }
      }(tt)
    }

    function Kj(tt) {
      return 0 === tt.index(2) ? null : tt.long()
    }

    function Wj(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          uK: tt.long(),
          gK: tt.double(),
          XK: tt.double(),
          EK: Kj(tt),
          label: kt(tt),
          icon: et(tt)
        }
      }(tt)
    }

    function Dj(tt) {
      return {
        type: wt(tt),
        progressBar: tj(tt),
        timedClick: bj(tt),
        gravityBar: dj(tt),
        precisionBar: qj(tt),
        rhythmClick: Wj(tt)
      }
    }
    const aj = ["playerGone", "rateLimited"];

    function Qj(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return aj[tt.index(2)]
      }(tt)
    }

    function Cj(tt) {
      return tt.float()
    }

    function Jj(tt) {
      return tt.dJ(Cj)
    }

    function Vj(tt) {
      return 0 === tt.index(2) ? null : Jj(tt)
    }

    function pj(tt) {
      return 0 === tt.index(2) ? null : kt(tt)
    }

    function Ij(tt) {
      return tt.long()
    }

    function Tj(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return tt.dJ(Ij)
      }(tt)
    }

    function nj(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          Wb: tt.str(),
          Vb: tt.long()
        }
      }(tt)
    }

    function oj(tt) {
      const jt = tt.index(3);
      return 0 === jt ? null : 1 === jt ? tt.str() : mt(tt)
    }

    function rj(tt) {
      return {
        Dq: tt.str(),
        aq: tt.str(),
        Qq: tt.str()
      }
    }

    function ij(tt) {
      return {
        Oq: tt.str(),
        Sq: et(tt),
        Mq: et(tt),
        Hq: Xt(tt)
      }
    }

    function Rj(tt) {
      return tt.dJ(ij)
    }

    function zj(tt) {
      return {
        Vd: tt.str(),
        x: tt.long(),
        y: tt.long(),
        z: tt.long()
      }
    }

    function lj(tt) {
      return tt.dJ(zj)
    }

    function Bj(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          Gd: tt.float(),
          xd: tt.long(),
          hd: tt.long()
        }
      }(tt)
    }

    function Yj(tt) {
      return {
        blockName: tt.str(),
        vd: tt.bool(),
        Od: tt.bool(),
        Sd: tt.bool(),
        Md: tt.float(),
        Hd: tt.float(),
        sd: tt.long(),
        ed: Bj(tt)
      }
    }

    function Nj(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return tt.dJ(Yj)
      }(tt)
    }

    function vj(tt) {
      return {
        Bd: tt.str(),
        Yd: Nj(tt)
      }
    }

    function Oj(tt) {
      return {
        blockName: tt.str(),
        frequency: tt.float()
      }
    }

    function Sj(tt) {
      return tt.dJ(Oj)
    }

    function Mj(tt) {
      return {
        ud: tt.str(),
        gd: tt.str(),
        frequency: tt.float(),
        Xd: Sj(tt)
      }
    }

    function Hj(tt) {
      return tt.dJ(Mj)
    }

    function cj(tt) {
      return {
        blockName: tt.str(),
        radius: tt.long(),
        Ld: tt.long(),
        nd: tt.long(),
        od: tt.long(),
        kd: tt.float()
      }
    }

    function sj(tt) {
      return tt.dJ(cj)
    }

    function mj(tt) {
      return {
        nd: tt.long(),
        od: tt.long(),
        rd: tt.long(),
        Rd: tt.bool(),
        zd: vj(tt),
        Zd: Hj(tt),
        Fd: sj(tt)
      }
    }

    function ej(tt) {
      return tt.dJ(mj)
    }

    function Uj(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          name: tt.str(),
          tq: et(tt)
        }
      }(tt)
    }

    function Gj(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          terrain: Uj(tt),
          jq: sj(tt)
        }
      }(tt)
    }

    function xj(tt) {
      return 0 === tt.index(2) ? null : function(tt) {
        return {
          layers: ej(tt),
          fd: Gj(tt)
        }
      }(tt)
    }
  },
  42442: (tt, jt, bt) => {
    bt.d(jt, {
      A: () => Ht,
      E: () => zt,
      F: () => lt,
      J: () => ot,
      K: () => Ot,
      O: () => st,
      P: () => Tt,
      S: () => et,
      U: () => it,
      X: () => rt,
      Y: () => Rt,
      _: () => Bt,
      c: () => qt,
      g: () => mt,
      h: () => ct,
      k: () => It,
      m: () => nt,
      n: () => Mt,
      q: () => Nt,
      u: () => St,
      w: () => vt,
      x: () => Yt
    });
    var dt = bt(2939);
    const qt = {
      Chat: 49,
      UiRequestResponded: 91,
      CodeCollab: 89,
      SetCustomLobbyBlock: 60,
      UpdateBook: 56,
      UpdateBoard: 33,
      UpdateMyCosmetic: 45,
      PlayEmote: 90,
      ReqDiscordReportKey: 9,
      UserReport: 11,
      LobbyReport: 12,
      CustomGameReport: 13,
      IgnoreUser: 34,
      ShopMenuChanged: 26,
      GeneralCookieSet: 72,
      CompleteTask: 69,
      OpenIronChest: 80,
      ChangeIronChestPasskey: 81,
      StopSleeping: 78,
      AnalyticsUpdate: 3,
      UiRequestResp: 15,
      QteResponse: 16,
      ItemBought: 25,
      LeaderboardRequest: 40,
      UpdateNameTag: 53,
      LobbyManage: 96
    };

    function Kt(tt, jt) {
      return !ArrayBuffer.isView(tt) || tt instanceof DataView ? Array.isArray(tt) ? tt.map((tt => jt(tt))) : tt : Array.from(tt, (tt => jt(tt)))
    }

    function Wt(tt) {
      if ("string" !== typeof tt) return tt;
      for (let jt = 0; jt < tt.length; jt++) {
        const bt = tt.charCodeAt(jt);
        if (bt >= 55296 && bt <= 57343) return Qt.decode(Dt.encode(tt))
      }
      return tt
    }
    const Dt = new TextEncoder,
      Qt = new TextDecoder;

    function Ct(tt) {
      return tt
    }
    let Jt;

    function Vt(tt) {
      return null === tt || "object" !== typeof tt ? tt : [Wt(tt.policy), Wt(tt.DD)]
    }

    function pt(tt) {
      return null === tt || "object" !== typeof tt ? tt : [Kt(tt.Xq, Ct), Kt(tt.AD, Ct)]
    }

    function It(tt) {
      return null === (jt = tt) || "object" !== typeof jt ? jt : [Wt(jt.VW), Wt(jt.pW)];
      var jt
    }

    function Tt(tt) {
      return null === (jt = tt) || "object" !== typeof jt ? jt : [jt.id, jt.KC];
      var jt
    }

    function nt(tt) {
      return null === (jt = tt) || "object" !== typeof jt ? jt : [jt.sb, Wt(jt.mb), jt.eb, Wt(jt.xb), jt.ub, jt.gb, jt.aW, Wt(jt.QW), Wt(jt.JW)];
      var jt
    }

    function ot(tt) {
      return null === (jt = tt) || "object" !== typeof jt ? jt : [Kt(jt.KD, Ct), jt.WD];
      var jt
    }

    function rt(tt) {
      return null === (jt = tt) || "object" !== typeof jt ? jt : [Kt(jt.pC, (tt => Wt(tt))), Wt(jt.IC), jt.TC];
      var jt
    }

    function it(tt) {
      return null === (jt = tt) || "object" !== typeof jt ? jt : [Kt(jt.ba, Ct), Wt(jt.da), Wt(jt.qa), jt.Ka];
      var jt
    }

    function Rt(tt) {
      return null === (jt = tt) || "object" !== typeof jt ? jt : [Wt(jt.aq), Wt(jt.Qq)];
      var jt
    }

    function zt(tt) {
      return null === (jt = tt) || "object" !== typeof jt ? jt : [Wt(jt.aD)];
      var jt
    }

    function lt(tt) {
      return Wt(tt)
    }

    function Bt(tt) {
      return null === (jt = tt) || "object" !== typeof jt ? jt : [Wt(jt.MC), Wt(jt.HC), Wt(jt.policy), Wt(jt.DD), Kt(jt.cC, (tt => Wt(tt)))];
      var jt
    }

    function Yt(tt) {
      return Vt(tt)
    }

    function Nt(tt) {
      return Vt(tt)
    }

    function vt(tt) {
      return null === (jt = tt) || "object" !== typeof jt ? jt : [Wt(jt.bC)];
      var jt
    }

    function Ot(tt) {
      return tt
    }

    function St(tt) {
      return null === (jt = tt) || "object" !== typeof jt ? jt : [Wt(jt.JC), Wt(jt.VC)];
      var jt
    }

    function Mt(tt) {
      return Wt(tt)
    }

    function Ht(tt) {
      return pt(tt)
    }

    function ct(tt) {
      return pt(tt)
    }

    function st(tt) {
      return null === (jt = tt) || "object" !== typeof jt ? jt : [Wt(jt.LQ)];
      var jt
    }

    function mt(tt) {
      return (Jt ??= (0, dt.i)().map((tt => tt.name)), Jt).map((jt => {
        return "string" === typeof(bt = tt[jt]) ? Wt(bt) : Kt(bt, Ct);
        var bt
      }))
    }

    function et(tt) {
      return null === (jt = tt) || "object" !== typeof jt ? jt : [jt.rW, jt.iW, jt.RW];
      var jt
    }
  },
  5847: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt,
      g: () => Kt
    });
    var dt = bt(5798);
    const qt = "Air",
      Kt = Object.freeze(new dt.f(qt, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  40732: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt,
      d: () => Dt
    });
    var dt = bt(348),
      qt = bt(5212);
    const Kt = new Set(qt.m),
      Wt = new Map;

    function Dt(tt, jt) {
      let bt = Wt.get(jt);
      void 0 === bt && (bt = new Map, Wt.set(jt, bt));
      let qt = bt.get(tt);
      return void 0 === qt && (qt = `${tt}${(0,dt.F)(jt)}`, bt.set(tt, qt)), qt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);