export const id = 352;
export const ids = [352];
export const modules = {
  43698: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => le,
      g: () => te,
      h: () => Ye
    });
    var Me = Ne(43702),
      qe = Ne(7847),
      ye = Ne(43709);

    function Ye(ee) {
      return ee.payloadKind === qe.zc.Msgpack ? (0, Me.b)(ee.payload) : void 0
    }

    function te(ee, Pe) {
      if (Pe.payloadKind === qe.zc.Bytes || Pe.payloadKind === qe.zc.MsgpackBin) return (0, ye.d)(ee, Pe.payload)
    }

    function le(ee) {
      return null !== ee && "object" === typeof ee
    }
  },
  43713: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => xe,
      h: () => Re,
      k: () => Le,
      o: () => Qe,
      q: () => ue
    });
    var Me = Ne(7847),
      qe = Ne(41447);
    const ye = new Map,
      Ye = new Set,
      te = new Set;
    let le = 0,
      se = 0;

    function Qe(ee, Pe) {
      let Ne = ye.get(ee);
      return Ne || (Ne = new Set, ye.set(ee, Ne)), Ne.add(Pe), () => {
        Ne.delete(Pe)
      }
    }

    function xe() {
      return 0 !== le
    }

    function Re(ee) {
      return Ye.add(ee), () => {
        Ye.delete(ee)
      }
    }

    function Le(ee) {
      return te.add(ee), () => {
        te.delete(ee)
      }
    }
    const me = "A raw message listener threw";

    function he(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ye;
      for (const Me of Pe) try {
        Me()
      } catch (Ne) {
        ee ? (0, qe.k)(Ne, me) : console.error(me, Ne)
      }
    }
    const ue = {
      fire: function(ee) {
        if ("connection" === ee.type) {
          const Pe = ee.phase === Me.F.Activated && ee.conn !== le && ee.conn > se,
            Ne = (ee.phase === Me.F.Left || ee.phase === Me.F.Closed) && ee.conn === le;
          return void(Pe || Ne ? (le = Pe ? ee.conn : 0, he(!0)) : ee.phase === Me.F.Resumed && 0 !== le && ee.conn > se && (le = ee.conn, he(!0, te)))
        }
        const Pe = ye.get(ee.Rt);
        if (Pe && ee.conn === le && 0 !== le)
          for (const Me of Pe) try {
            Me(ee)
          } catch (Ne) {
            (0, qe.k)(Ne, me)
          }
      },
      close: function(ee) {
        se = Math.max(se, ee, le), 0 !== le && (le = 0, he(!1))
      }
    }
  },
  43702: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => qe,
      e: () => Qe
    });
    const Me = new TextDecoder;

    function qe(ee) {
      const Pe = new ye(ee),
        Ne = Pe.value();
      if (Pe.at !== ee.length) throw new Error(`msgpack: ${ee.length-Pe.at} bytes after the value`);
      return Ne
    }
    class ye {
      constructor(ee) {
        this.bytes = ee, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(ee.buffer, ee.byteOffset, ee.byteLength)
      }
      value() {
        const ee = this.u8();
        if (ee <= 127) return ee;
        if (ee >= 224) return ee - 256;
        if (ee >= 128 && ee <= 143) return this.map(15 & ee);
        if (ee >= 144 && ee <= 159) return this.array(15 & ee);
        if (ee >= 160 && ee <= 191) return this.str(31 & ee);
        switch (ee) {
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
            throw new Error(`msgpack: unknown byte 0x${ee.toString(16)} at ${this.at-1}`)
        }
      }
      take(ee) {
        const Pe = this.at;
        if (Pe + ee > this.bytes.length) throw new Error(`msgpack: ${ee} bytes past the end at ${Pe}`);
        return this.at = Pe + ee, Pe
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
      int64(ee) {
        const Pe = this.take(8);
        return ee ? this.view.getBigInt64(Pe, !1) : this.view.getBigUint64(Pe, !1)
      }
      str(ee) {
        const Pe = this.take(ee),
          Ne = this.bytes;
        if (ee < 16) {
          let qe = "";
          for (let ye = Pe; ye < Pe + ee; ye++) {
            const Ye = Ne[ye];
            if (Ye >= 128) return Me.decode(Ne.subarray(Pe, Pe + ee));
            qe += String.fromCharCode(Ye)
          }
          return qe
        }
        return Me.decode(Ne.subarray(Pe, Pe + ee))
      }
      bin(ee) {
        const Pe = this.take(ee);
        return this.bytes.subarray(Pe, Pe + ee)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(ee) {
        this.enter();
        const Pe = [];
        for (let Ne = 0; Ne < ee; Ne++) Pe.push(this.value());
        return this.depth--, Pe
      }
      map(ee) {
        this.enter();
        const Pe = {};
        for (let Ne = 0; Ne < ee; Ne++) {
          const ee = this.value(),
            Ne = this.value();
          Pe["__proto__" === ee ? "__proto_" : String(ee)] = Ne
        }
        return this.depth--, Pe
      }
      ext(ee) {
        const Pe = this.view.getInt8(this.take(1)),
          Ne = this.take(ee);
        if (0 !== Pe) {
          if (-1 === Pe) {
            if (1 === ee) return new Date(NaN);
            if (4 === ee) return new Date(1e3 * this.view.getUint32(Ne, !1));
            if (8 === ee) {
              const ee = this.view.getUint32(Ne, !1),
                Pe = ee >>> 2,
                Me = 4294967296 * (3 & ee) + this.view.getUint32(Ne + 4, !1);
              return new Date(1e3 * Me + Pe / 1e6)
            }
            if (12 === ee) {
              const ee = this.view.getUint32(Ne, !1),
                Pe = 4294967296 * this.view.getInt32(Ne + 4, !1) + this.view.getUint32(Ne + 8, !1);
              return new Date(1e3 * Pe + ee / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${Pe} of ${ee} bytes`)
        }
      }
    }
    const Ye = new TextEncoder,
      te = -(2n ** 63n),
      le = 2n ** 63n - 1n,
      se = 2n ** 64n - 1n;

    function Qe(ee) {
      const Pe = new xe;
      return Pe.value(ee, 0), Pe.bytes()
    }
    class xe {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(ee, Pe) {
        if (Pe > 512) throw new Error("msgpack: nested too deep");
        switch (typeof ee) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(ee ? 195 : 194);
          case "number":
            return void this.number(ee);
          case "bigint":
            return void this.bigint(ee);
          case "string":
            return void this.string(ee);
          case "object":
            if (null === ee) this.u8(192);
            else if (ee instanceof Uint8Array) this.head(ee.length, 196, -1, 197, 198), this.room(ee.length), this.buf.set(ee, this.at), this.at += ee.length;
            else if (Array.isArray(ee)) {
              this.head(ee.length, 220, 144, 220, 221);
              for (const Ne of ee) this.value(Ne, Pe + 1)
            } else {
              var Ne, Me;
              if (Object.getPrototypeOf(ee) !== Object.prototype && null !== Object.getPrototypeOf(ee)) throw new Error(`msgpack: can't encode a ${null!==(Ne=null===(Me=ee.constructor)||void 0===Me?void 0:Me.name)&&void 0!==Ne?Ne:"object"}`);
              {
                const Ne = Object.keys(ee);
                this.head(Ne.length, 222, 128, 222, 223);
                for (const Me of Ne) this.string(Me), this.value(ee[Me], Pe + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof ee)
        }
      }
      number(ee) {
        Number.isInteger(ee) && ee >= -2147483648 && ee <= 4294967295 ? ee >= 0 ? ee < 128 ? this.u8(ee) : ee < 256 ? (this.u8(204), this.u8(ee)) : ee < 65536 ? (this.u8(205), this.u16(ee)) : (this.u8(206), this.u32(ee)) : ee >= -32 ? this.u8(ee + 256) : ee >= -128 ? (this.u8(208), this.u8(ee + 256)) : ee >= -32768 ? (this.u8(209), this.u16(ee + 65536)) : (this.u8(210), this.u32(ee >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, ee, !1), this.at += 8)
      }
      bigint(ee) {
        const Pe = ee >= te && ee <= le;
        if (!Pe && (ee < 0n || ee > se)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(Pe ? 211 : 207), this.room(8), Pe ? this.view.setBigInt64(this.at, ee, !1) : this.view.setBigUint64(this.at, ee, !1), this.at += 8
      }
      string(ee) {
        const Pe = Ye.encode(ee);
        this.head(Pe.length, 217, 160, 218, 219), this.room(Pe.length), this.buf.set(Pe, this.at), this.at += Pe.length
      }
      head(ee, Pe, Ne, Me, qe) {
        Ne >= 0 && ee < (160 === Ne ? 32 : 16) ? this.u8(Ne | ee) : Pe !== Me && ee < 256 ? (this.u8(Pe), this.u8(ee)) : ee < 65536 ? (this.u8(Me), this.u16(ee)) : (this.u8(qe), this.u32(ee))
      }
      room(ee) {
        if (this.at + ee <= this.buf.length) return;
        let Pe = 2 * this.buf.length;
        for (; Pe < this.at + ee;) Pe *= 2;
        const Ne = new Uint8Array(Pe);
        Ne.set(this.buf.subarray(0, this.at)), this.buf = Ne, this.view = new DataView(Ne.buffer)
      }
      u8(ee) {
        this.room(1), this.buf[this.at++] = ee
      }
      u16(ee) {
        this.room(2), this.view.setUint16(this.at, ee, !1), this.at += 2
      }
      u32(ee) {
        this.room(4), this.view.setUint32(this.at, ee, !1), this.at += 4
      }
    }
  },
  43709: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye
    });
    var Me = Ne(43694);
    const qe = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class ye {
      constructor(ee) {
        this.buf = ee, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let ee = this.u8(),
          Pe = 127 & ee,
          Ne = 128;
        for (; 128 & ee;) {
          if (Ne > 2 ** 63) throw new RangeError("avro: varint too long");
          ee = this.u8(), Pe += (127 & ee) * Ne, Ne *= 128
        }
        return Pe % 2 === 1 ? -(Pe + 1) / 2 : Pe / 2
      }
      float() {
        const ee = this.take(4);
        return this.floats().getFloat32(ee, !0)
      }
      double() {
        const ee = this.take(8);
        return this.floats().getFloat64(ee, !0)
      }
      str() {
        const ee = this.size(),
          Pe = this.take(ee),
          Ne = Pe + ee;
        if (ee <= 32) {
          let ee = "";
          for (let Me = Pe; Me < Ne; Me++) {
            const ye = this.buf[Me];
            if (ye >= 128) return qe.decode(this.buf.subarray(Pe, Ne));
            ee += String.fromCharCode(ye)
          }
          return ee
        }
        return qe.decode(this.buf.subarray(Pe, Ne))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(ee) {
        const Pe = this.take(ee);
        return this.buf.slice(Pe, Pe + ee)
      }
      index(ee) {
        const Pe = this.long();
        if (!(Pe >= 0 && Pe < ee)) throw new RangeError(`avro: index ${Pe} of ${ee}`);
        return Pe
      }
      wx(ee) {
        const Pe = [];
        for (let Ne = this.long(); 0 !== Ne; Ne = this.long()) {
          Ne = this.block(Ne);
          for (let Me = 0; Me < Ne; Me++) Pe.push(ee(this))
        }
        return Pe
      }
      map(ee) {
        const Pe = {};
        for (let Ne = this.long(); 0 !== Ne; Ne = this.long()) {
          Ne = this.block(Ne);
          for (let Me = 0; Me < Ne; Me++) {
            Pe[this.str()] = ee(this)
          }
        }
        return Pe
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(ee) {
        let Pe = ee;
        if (Pe < 0 && (Pe = -Pe, this.long()), Pe > this.buf.length - this.at) throw new RangeError(`avro: block of ${Pe} items in ${this.buf.length-this.at} bytes`);
        return Pe
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const ee = this.long();
        if (ee < 0) throw new RangeError(`avro: length ${ee}`);
        return ee
      }
      u8() {
        const ee = this.buf[this.at];
        if (void 0 === ee) throw new RangeError("avro: truncated");
        return this.at++, ee
      }
      take(ee) {
        const Pe = this.at;
        if (ee > this.buf.length - Pe) throw new RangeError("avro: truncated");
        return this.at = Pe + ee, Pe
      }
    }

    function Ye(ee, Pe) {
      const Ne = new ye(Pe),
        qe = (0, Me.ib)(ee, Ne);
      return Ne.end(), qe
    }
  },
  43694: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      $: () => Qe,
      B: () => Ye,
      F: () => We,
      J: () => qe,
      N: () => te,
      Q: () => Le,
      U: () => Ke,
      W: () => je,
      X: () => Se,
      ab: () => xe,
      bb: () => ze,
      cb: () => me,
      e: () => Fe,
      fb: () => de,
      g: () => ue,
      gb: () => he,
      h: () => He,
      hb: () => le,
      ib: () => ke,
      l: () => Xe,
      n: () => Ze,
      o: () => Me,
      s: () => ye,
      t: () => Ve,
      w: () => Re,
      z: () => se
    });
    const Me = 2,
      qe = 12,
      ye = 27,
      Ye = 40,
      te = 52,
      le = 59,
      se = 63,
      Qe = 83,
      xe = 84,
      Re = 89,
      Le = 91,
      me = 93,
      he = 94,
      ue = 95,
      He = 97,
      Xe = 101,
      de = 102,
      Ve = 73,
      Fe = 16,
      Se = 86,
      Ze = 60,
      je = 17,
      Ke = 56,
      ze = 100,
      We = 81;

    function ke(ee, Pe) {
      switch (ee) {
        case Me:
          return function(ee) {
            return {
              RP: ie(ee),
              hP: ee.float(),
              uP: ee.long()
            }
          }(Pe);
        case qe:
          return function(ee) {
            return {
              Wq: Ae(ee),
              kq: Ae(ee)
            }
          }(Pe);
        case ye:
          return function(ee) {
            return {
              Kq: ee.bool(),
              zq: Ae(ee)
            }
          }(Pe);
        case Ye:
          return Pe.str();
        case te:
          return function(ee) {
            return {
              id: ee.long(),
              qy: YP(ee)
            }
          }(Pe);
        case le:
          return function(ee) {
            return {
              HP: Ae(ee),
              XP: lP(ee)
            }
          }(Pe);
        case se:
          return Pe.str();
        case Qe:
        case xe:
          return Pe.long();
        case Re:
          return function(ee) {
            return {
              tP: ee.long(),
              lP: ee.bool(),
              sP: ee.float()
            }
          }(Pe);
        case Le:
          return Pe.long();
        case me:
          return function(ee) {
            return {
              QP: ee.bool(),
              xP: xP(ee)
            }
          }(Pe);
        case he:
          return function(ee) {
            return {
              id: ee.str(),
              position: QP(ee),
              qq: RP(ee),
              style: oe(ee),
              Yq: ee.bool()
            }
          }(Pe);
        case ue:
          return function(ee) {
            return {
              id: Ae(ee)
            }
          }(Pe);
        case He:
          return function(ee) {
            return {
              Aq: ee.long(),
              nq: ee.str(),
              Uq: qP(ee),
              wq: qP(ee),
              Eq: Ae(ee),
              Tq: Ae(ee),
              oq: Ae(ee),
              gq: Ae(ee),
              Gq: Ae(ee),
              rq: qP(ee),
              Bq: qP(ee),
              Cq: Ae(ee),
              fq: Ae(ee),
              Iq: Ae(ee)
            }
          }(Pe);
        case Xe:
          return Pe.str();
        case de:
          return Pe.long();
        case Ve:
          return function(ee) {
            return {
              qP: ee.long(),
              yP: ee.str(),
              YP: ee.float()
            }
          }(Pe);
        case Fe:
          return function(ee) {
            return {
              FP: ee.bool(),
              SP: Ae(ee),
              ZP: ee.str(),
              jP: mP(ee),
              KP: mP(ee),
              zP: ee.bool(),
              WP: ee.long(),
              kP: hP(ee)
            }
          }(Pe);
        case Se:
          return function(ee) {
            return {
              ZN: Ae(ee)
            }
          }(Pe);
        case Ze:
          return function(ee) {
            return {
              FM: ee.str(),
              SM: ee.str(),
              ZM: uP(ee),
              jM: ee.str(),
              KM: ae(ee),
              zM: ee.float()
            }
          }(Pe);
        case je:
          return function(ee) {
            return {
              FM: ee.str(),
              SM: ee.str(),
              ZM: uP(ee)
            }
          }(Pe);
        case Ke:
          return function(ee) {
            return ee.wx(HP)
          }(Pe);
        case ze:
          return function(ee) {
            return {
              ge: dP(ee),
              Ie: re(ee)
            }
          }(Pe);
        case We:
          return function(ee) {
            return {
              pP: ee.bool(),
              AP: Ae(ee),
              nP: FP(ee),
              wP: wP(ee),
              SN: ee.bool()
            }
          }(Pe);
        default:
          throw new Error(`no reader for to-client message ${ee}`)
      }
    }

    function De(ee) {
      return {
        entityName: ee.str()
      }
    }

    function Je(ee) {
      const Pe = ee.index(4);
      return 0 === Pe ? ee.str() : 1 === Pe ? ee.long() : 2 === Pe ? ee.bool() : De(ee)
    }

    function ve(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return ee.map(Je)
      }(ee)
    }

    function pe(ee) {
      return {
        translationKey: ee.str(),
        params: ve(ee)
      }
    }

    function Ae(ee) {
      return 0 === ee.index(2) ? null : ee.str()
    }

    function ne(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          color: Ae(ee),
          colour: Ae(ee),
          fontSize: Ae(ee)
        }
      }(ee)
    }

    function Ue(ee) {
      return {
        icon: ee.str(),
        style: ne(ee)
      }
    }

    function we(ee) {
      const Pe = ee.index(3);
      return 0 === Pe ? {
        string: ee.str()
      } : 1 === Pe ? {
        styledEntityName: De(ee)
      } : {
        styledTranslatedText: pe(ee)
      }
    }

    function Ee(ee) {
      const Pe = ee.index(3);
      return 0 === Pe ? null : 1 === Pe ? ee.str() : ee.long()
    }

    function Te(ee) {
      return 0 === ee.index(2) ? null : ee.float()
    }

    function oe(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          color: Ae(ee),
          colour: Ae(ee),
          fontWeight: Ee(ee),
          fontStyle: Ae(ee),
          fontSize: Ae(ee),
          opacity: Te(ee)
        }
      }(ee)
    }

    function ge(ee) {
      return {
        str: we(ee),
        style: oe(ee),
        clickableUrl: Ae(ee)
      }
    }

    function Ge(ee) {
      return ee.str()
    }

    function re(ee) {
      return ee.wx(Ge)
    }

    function Be(ee) {
      return 0 === ee.index(2) ? null : re(ee)
    }

    function Ce(ee) {
      return {
        type: ee.str(),
        progress: ee.float(),
        width: Ae(ee),
        height: Ae(ee),
        colours: Be(ee),
        backgroundColour: Ae(ee)
      }
    }

    function fe(ee) {
      return {
        type: ee.str(),
        action: ee.str(),
        style: oe(ee)
      }
    }

    function Ie(ee) {
      const Pe = ee.index(7);
      return 0 === Pe ? {
        string: ee.str()
      } : 1 === Pe ? {
        entityName: De(ee)
      } : 2 === Pe ? {
        translatedText: pe(ee)
      } : 3 === Pe ? {
        styledIcon: Ue(ee)
      } : 4 === Pe ? {
        LP: ge(ee)
      } : 5 === Pe ? {
        styledProgressBar: Ce(ee)
      } : {
        styledKeyBinding: fe(ee)
      }
    }

    function ie(ee) {
      return ee.wx(Ie)
    }
    const Oe = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function ce(ee) {
      return Oe[ee.index(5)]
    }

    function ae(ee) {
      return 0 === ee.index(2) ? null : ee.double()
    }

    function be(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          ly: ae(ee),
          Qy: ee.double(),
          xy: ee.double(),
          Ry: ee.bool(),
          description: ie(ee),
          Ly: ee.str(),
          scale: ae(ee),
          rotation: ae(ee)
        }
      }(ee)
    }

    function eP(ee) {
      return 0 === ee.index(2) ? null : ee.bool()
    }

    function PP(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          hy: ee.double(),
          icon: ee.str(),
          label: ie(ee),
          uy: ee.bool(),
          scale: ae(ee),
          rotation: ae(ee),
          Hy: eP(ee)
        }
      }(ee)
    }

    function NP(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          ly: ae(ee),
          Vy: ee.double(),
          Fy: ee.double(),
          Sy: ee.double(),
          gravity: ee.double(),
          Zy: ee.double(),
          jy: ee.double(),
          Ky: ee.double(),
          Ry: ee.bool(),
          description: ie(ee),
          icon: Ae(ee)
        }
      }(ee)
    }

    function MP(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          speed: ee.double(),
          Wy: ee.double(),
          label: ie(ee),
          icon: Ae(ee),
          scale: ae(ee),
          rotation: ae(ee)
        }
      }(ee)
    }

    function qP(ee) {
      return 0 === ee.index(2) ? null : ee.long()
    }

    function yP(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          Dy: ee.long(),
          Jy: ee.double(),
          vy: ee.double(),
          py: qP(ee),
          label: ie(ee),
          icon: Ae(ee)
        }
      }(ee)
    }

    function YP(ee) {
      return {
        type: ce(ee),
        progressBar: be(ee),
        timedClick: PP(ee),
        gravityBar: NP(ee),
        precisionBar: MP(ee),
        rhythmClick: yP(ee)
      }
    }
    const tP = ["playerGone", "rateLimited"];

    function lP(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return tP[ee.index(2)]
      }(ee)
    }

    function sP(ee) {
      return ee.float()
    }

    function QP(ee) {
      return ee.wx(sP)
    }

    function xP(ee) {
      return 0 === ee.index(2) ? null : QP(ee)
    }

    function RP(ee) {
      return 0 === ee.index(2) ? null : ie(ee)
    }

    function LP(ee) {
      return ee.long()
    }

    function mP(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return ee.wx(LP)
      }(ee)
    }

    function hP(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          JP: ee.str(),
          vP: ee.long()
        }
      }(ee)
    }

    function uP(ee) {
      const Pe = ee.index(3);
      return 0 === Pe ? null : 1 === Pe ? ee.str() : pe(ee)
    }

    function HP(ee) {
      return {
        jN: ee.str(),
        KN: ee.str(),
        zN: ee.str()
      }
    }

    function XP(ee) {
      return {
        Ge: ee.str(),
        Be: Ae(ee),
        Ce: Ae(ee),
        fe: re(ee)
      }
    }

    function dP(ee) {
      return ee.wx(XP)
    }

    function VP(ee) {
      return {
        UP: ee.str(),
        x: ee.long(),
        y: ee.long(),
        z: ee.long()
      }
    }

    function FP(ee) {
      return ee.wx(VP)
    }

    function SP(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          qN: ee.float(),
          yN: ee.long(),
          YN: ee.long()
        }
      }(ee)
    }

    function ZP(ee) {
      return {
        blockName: ee.str(),
        OP: ee.bool(),
        cP: ee.bool(),
        aP: ee.bool(),
        bP: ee.float(),
        eN: ee.float(),
        PN: ee.long(),
        NN: SP(ee)
      }
    }

    function jP(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return ee.wx(ZP)
      }(ee)
    }

    function KP(ee) {
      return {
        fP: ee.str(),
        IP: jP(ee)
      }
    }

    function zP(ee) {
      return {
        blockName: ee.str(),
        frequency: ee.float()
      }
    }

    function WP(ee) {
      return ee.wx(zP)
    }

    function kP(ee) {
      return {
        sN: ee.str(),
        QN: ee.str(),
        frequency: ee.float(),
        xN: WP(ee)
      }
    }

    function DP(ee) {
      return ee.wx(kP)
    }

    function JP(ee) {
      return {
        blockName: ee.str(),
        radius: ee.long(),
        hN: ee.long(),
        oP: ee.long(),
        gP: ee.long(),
        uN: ee.float()
      }
    }

    function vP(ee) {
      return ee.wx(JP)
    }

    function pP(ee) {
      return {
        oP: ee.long(),
        gP: ee.long(),
        GP: ee.long(),
        rP: ee.bool(),
        BP: KP(ee),
        tN: DP(ee),
        LN: vP(ee)
      }
    }

    function AP(ee) {
      return ee.wx(pP)
    }

    function nP(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          name: ee.str(),
          VN: Ae(ee)
        }
      }(ee)
    }

    function UP(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          terrain: nP(ee),
          FN: vP(ee)
        }
      }(ee)
    }

    function wP(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          layers: AP(ee),
          HN: UP(ee)
        }
      }(ee)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);