export const id = 309;
export const ids = [309];
export const modules = {
  41908: (ff, tf, If) => {
    If.d(tf, {
      c: () => af,
      f: () => Ef,
      h: () => nf
    });
    var bf = If(41911),
      ef = If(6959),
      Lf = If(41919);

    function nf(ff) {
      return ff.payloadKind === ef.ic.Msgpack ? (0, bf.e)(ff.payload) : void 0
    }

    function Ef(ff, tf) {
      if (tf.payloadKind === ef.ic.Bytes || tf.payloadKind === ef.ic.MsgpackBin) return (0, Lf.b)(ff, tf.payload)
    }

    function af(ff) {
      return null !== ff && "object" === typeof ff
    }
  },
  41923: (ff, tf, If) => {
    If.d(tf, {
      b: () => Df,
      d: () => zf,
      f: () => uf,
      g: () => sf,
      k: () => Cf
    });
    var bf = If(6959),
      ef = If(39865);
    const Lf = new Map,
      nf = new Set,
      Ef = new Set;
    let af = 0,
      df = 0;

    function sf(ff, tf) {
      let If = Lf.get(ff);
      return If || (If = new Set, Lf.set(ff, If)), If.add(tf), () => {
        If.delete(tf)
      }
    }

    function Df() {
      return 0 !== af
    }

    function zf(ff) {
      return nf.add(ff), () => {
        nf.delete(ff)
      }
    }

    function uf(ff) {
      return Ef.add(ff), () => {
        Ef.delete(ff)
      }
    }
    const Xf = "A raw message listener threw";

    function of(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nf;
      for (const bf of tf) try {
        bf()
      } catch (If) {
        ff ? (0, ef.m)(If, Xf) : console.error(Xf, If)
      }
    }
    const Cf = {
      fire: function(ff) {
        if ("connection" === ff.type) {
          const tf = ff.phase === bf.M.Activated && ff.conn !== af && ff.conn > df,
            If = (ff.phase === bf.M.Left || ff.phase === bf.M.Closed) && ff.conn === af;
          return void(tf || If ? (af = tf ? ff.conn : 0, of(!0)) : ff.phase === bf.M.Resumed && 0 !== af && ff.conn > df && (af = ff.conn, of(!0, Ef)))
        }
        const tf = Lf.get(ff.Xn);
        if (tf && ff.conn === af && 0 !== af)
          for (const bf of tf) try {
            bf(ff)
          } catch (If) {
            (0, ef.m)(If, Xf)
          }
      },
      close: function(ff) {
        df = Math.max(df, ff, af), 0 !== af && (af = 0, of(!1))
      }
    }
  },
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
  41919: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf
    });
    var bf = If(41904);
    const ef = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class Lf {
      constructor(ff) {
        this.buf = ff, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let ff = this.u8(),
          tf = 127 & ff,
          If = 128;
        for (; 128 & ff;) {
          if (If > 2 ** 63) throw new RangeError("avro: varint too long");
          ff = this.u8(), tf += (127 & ff) * If, If *= 128
        }
        return tf % 2 === 1 ? -(tf + 1) / 2 : tf / 2
      }
      float() {
        const ff = this.take(4);
        return this.floats().getFloat32(ff, !0)
      }
      double() {
        const ff = this.take(8);
        return this.floats().getFloat64(ff, !0)
      }
      str() {
        const ff = this.size(),
          tf = this.take(ff),
          If = tf + ff;
        if (ff <= 32) {
          let ff = "";
          for (let bf = tf; bf < If; bf++) {
            const Lf = this.buf[bf];
            if (Lf >= 128) return ef.decode(this.buf.subarray(tf, If));
            ff += String.fromCharCode(Lf)
          }
          return ff
        }
        return ef.decode(this.buf.subarray(tf, If))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(ff) {
        const tf = this.take(ff);
        return this.buf.slice(tf, tf + ff)
      }
      index(ff) {
        const tf = this.long();
        if (!(tf >= 0 && tf < ff)) throw new RangeError(`avro: index ${tf} of ${ff}`);
        return tf
      }
      Ys(ff) {
        const tf = [];
        for (let If = this.long(); 0 !== If; If = this.long()) {
          If = this.block(If);
          for (let bf = 0; bf < If; bf++) tf.push(ff(this))
        }
        return tf
      }
      map(ff) {
        const tf = {};
        for (let If = this.long(); 0 !== If; If = this.long()) {
          If = this.block(If);
          for (let bf = 0; bf < If; bf++) {
            tf[this.str()] = ff(this)
          }
        }
        return tf
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(ff) {
        let tf = ff;
        if (tf < 0 && (tf = -tf, this.long()), tf > this.buf.length - this.at) throw new RangeError(`avro: block of ${tf} items in ${this.buf.length-this.at} bytes`);
        return tf
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const ff = this.long();
        if (ff < 0) throw new RangeError(`avro: length ${ff}`);
        return ff
      }
      u8() {
        const ff = this.buf[this.at];
        if (void 0 === ff) throw new RangeError("avro: truncated");
        return this.at++, ff
      }
      take(ff) {
        const tf = this.at;
        if (ff > this.buf.length - tf) throw new RangeError("avro: truncated");
        return this.at = tf + ff, tf
      }
    }

    function nf(ff, tf) {
      const If = new Lf(tf),
        ef = (0, bf.lb)(ff, If);
      return If.end(), ef
    }
  },
  41904: (ff, tf, If) => {
    If.d(tf, {
      $: () => Xf,
      B: () => df,
      F: () => nf,
      G: () => Qf,
      H: () => ef,
      L: () => Ef,
      O: () => uf,
      P: () => lf,
      Q: () => Kf,
      R: () => Of,
      T: () => sf,
      V: () => Df,
      Z: () => Bf,
      bb: () => Jf,
      d: () => Tf,
      f: () => Cf,
      fb: () => of,
      g: () => wf,
      jb: () => af,
      k: () => Uf,
      l: () => kf,
      lb: () => Yf,
      n: () => bf,
      q: () => Lf,
      u: () => rf,
      x: () => zf
    });
    const bf = 2,
      ef = 12,
      Lf = 27,
      nf = 40,
      Ef = 52,
      af = 59,
      df = 63,
      sf = 83,
      Df = 84,
      zf = 89,
      uf = 91,
      Xf = 93,
      of = 94,
      Cf = 95,
      wf = 97,
      Uf = 101,
      Jf = 102,
      rf = 73,
      Tf = 16,
      Of = 86,
      kf = 60,
      Kf = 17,
      lf = 56,
      Bf = 100,
      Qf = 81;

    function Yf(ff, tf) {
      switch (ff) {
        case bf:
          return function(ff) {
            return {
              Zt: pf(ff),
              Wt: ff.float(),
              gt: ff.long()
            }
          }(tf);
        case ef:
          return function(ff) {
            return {
              de: Rf(ff),
              ce: Rf(ff)
            }
          }(tf);
        case Lf:
          return function(ff) {
            return {
              mf: ff.bool(),
              hf: Rf(ff)
            }
          }(tf);
        case nf:
          return tf.str();
        case Ef:
          return function(ff) {
            return {
              id: ff.long(),
              ue: dt(ff)
            }
          }(tf);
        case af:
          return function(ff) {
            return {
              CI: Rf(ff),
              wI: st(ff)
            }
          }(tf);
        case df:
          return tf.str();
        case sf:
        case Df:
          return tf.long();
        case zf:
          return function(ff) {
            return {
              XL: ff.long(),
              oL: ff.bool(),
              CL: ff.float()
            }
          }(tf);
        case uf:
          return tf.long();
        case Xf:
          return function(ff) {
            return {
              Et: ff.bool(),
              dt: ut(ff)
            }
          }(tf);
        case of:
          return function(ff) {
            return {
              id: ff.str(),
              position: zt(ff),
              GI: Xt(ff),
              style: Nf(ff),
              xI: ff.bool()
            }
          }(tf);
        case Cf:
          return function(ff) {
            return {
              id: Rf(ff)
            }
          }(tf);
        case wf:
          return function(ff) {
            return {
              JI: ff.long(),
              rI: ff.str(),
              TI: nt(ff),
              OI: nt(ff),
              kI: Rf(ff),
              KI: Rf(ff),
              lI: Rf(ff),
              BI: Rf(ff),
              QI: Rf(ff),
              YI: nt(ff),
              AI: nt(ff),
              SI: Rf(ff),
              VI: Rf(ff),
              jI: Rf(ff)
            }
          }(tf);
        case Uf:
          return tf.str();
        case Jf:
          return tf.long();
        case rf:
          return function(ff) {
            return {
              ib: ff.long(),
              Mb: ff.str(),
              Wb: ff.float()
            }
          }(tf);
        case Tf:
          return function(ff) {
            return {
              Yt: ff.bool(),
              St: Rf(ff),
              Vt: ff.str(),
              jt: Ct(ff),
              Rt: Ct(ff),
              Pt: ff.bool(),
              yt: ff.long(),
              ht: wt(ff)
            }
          }(tf);
        case Of:
          return function(ff) {
            return {
              wL: Rf(ff)
            }
          }(tf);
        case kf:
          return function(ff) {
            return {
              uI: ff.str(),
              XI: ff.str(),
              oI: Ut(ff),
              bL: ff.str(),
              eL: ft(ff),
              LL: ff.float()
            }
          }(tf);
        case Kf:
          return function(ff) {
            return {
              uI: ff.str(),
              XI: ff.str(),
              oI: Ut(ff)
            }
          }(tf);
        case lf:
          return function(ff) {
            return ff.Ys(Jt)
          }(tf);
        case Bf:
          return function(ff) {
            return {
              hL: Tt(ff),
              xL: xf(ff)
            }
          }(tf);
        case Qf:
          return function(ff) {
            return {
              iI: ff.bool(),
              MI: Rf(ff),
              WI: kt(ff),
              gI: vt(ff)
            }
          }(tf);
        default:
          throw new Error(`no reader for to-client message ${ff}`)
      }
    }

    function Af(ff) {
      return {
        entityName: ff.str()
      }
    }

    function Sf(ff) {
      const tf = ff.index(4);
      return 0 === tf ? ff.str() : 1 === tf ? ff.long() : 2 === tf ? ff.bool() : Af(ff)
    }

    function Vf(ff) {
      return 0 === ff.index(2) ? null : function(ff) {
        return ff.map(Sf)
      }(ff)
    }

    function jf(ff) {
      return {
        translationKey: ff.str(),
        params: Vf(ff)
      }
    }

    function Rf(ff) {
      return 0 === ff.index(2) ? null : ff.str()
    }

    function Pf(ff) {
      return 0 === ff.index(2) ? null : function(ff) {
        return {
          color: Rf(ff),
          colour: Rf(ff),
          fontSize: Rf(ff)
        }
      }(ff)
    }

    function yf(ff) {
      return {
        icon: ff.str(),
        style: Pf(ff)
      }
    }

    function mf(ff) {
      const tf = ff.index(3);
      return 0 === tf ? {
        string: ff.str()
      } : 1 === tf ? {
        styledEntityName: Af(ff)
      } : {
        styledTranslatedText: jf(ff)
      }
    }

    function hf(ff) {
      const tf = ff.index(3);
      return 0 === tf ? null : 1 === tf ? ff.str() : ff.long()
    }

    function vf(ff) {
      return 0 === ff.index(2) ? null : ff.float()
    }

    function Nf(ff) {
      return 0 === ff.index(2) ? null : function(ff) {
        return {
          color: Rf(ff),
          colour: Rf(ff),
          fontWeight: hf(ff),
          fontStyle: Rf(ff),
          fontSize: Rf(ff),
          opacity: vf(ff)
        }
      }(ff)
    }

    function Gf(ff) {
      return {
        str: mf(ff),
        style: Nf(ff),
        clickableUrl: Rf(ff)
      }
    }

    function Zf(ff) {
      return ff.str()
    }

    function xf(ff) {
      return ff.Ys(Zf)
    }

    function Mf(ff) {
      return 0 === ff.index(2) ? null : xf(ff)
    }

    function Wf(ff) {
      return {
        type: ff.str(),
        progress: ff.float(),
        width: Rf(ff),
        height: Rf(ff),
        colours: Mf(ff),
        backgroundColour: Rf(ff)
      }
    }

    function qf(ff) {
      return {
        type: ff.str(),
        action: ff.str(),
        style: Nf(ff)
      }
    }

    function gf(ff) {
      const tf = ff.index(7);
      return 0 === tf ? {
        string: ff.str()
      } : 1 === tf ? {
        entityName: Af(ff)
      } : 2 === tf ? {
        translatedText: jf(ff)
      } : 3 === tf ? {
        styledIcon: yf(ff)
      } : 4 === tf ? {
        xt: Gf(ff)
      } : 5 === tf ? {
        styledProgressBar: Wf(ff)
      } : {
        styledKeyBinding: qf(ff)
      }
    }

    function pf(ff) {
      return ff.Ys(gf)
    }
    const Ff = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function Hf(ff) {
      return Ff[ff.index(5)]
    }

    function ft(ff) {
      return 0 === ff.index(2) ? null : ff.double()
    }

    function tt(ff) {
      return 0 === ff.index(2) ? null : function(ff) {
        return {
          Ue: ft(ff),
          Je: ff.double(),
          Te: ff.double(),
          Oe: ff.bool(),
          description: pf(ff),
          ke: ff.str(),
          scale: ft(ff),
          rotation: ft(ff)
        }
      }(ff)
    }

    function It(ff) {
      return 0 === ff.index(2) ? null : ff.bool()
    }

    function bt(ff) {
      return 0 === ff.index(2) ? null : function(ff) {
        return {
          Be: ff.double(),
          icon: ff.str(),
          label: pf(ff),
          Qe: ff.bool(),
          scale: ft(ff),
          rotation: ft(ff),
          Ye: It(ff)
        }
      }(ff)
    }

    function et(ff) {
      return 0 === ff.index(2) ? null : function(ff) {
        return {
          Ue: ft(ff),
          Se: ff.double(),
          Ve: ff.double(),
          je: ff.double(),
          gravity: ff.double(),
          Re: ff.double(),
          Pe: ff.double(),
          ye: ff.double(),
          Oe: ff.bool(),
          description: pf(ff),
          icon: Rf(ff)
        }
      }(ff)
    }

    function Lt(ff) {
      return 0 === ff.index(2) ? null : function(ff) {
        return {
          speed: ff.double(),
          Ne: ff.double(),
          label: pf(ff),
          icon: Rf(ff),
          scale: ft(ff),
          rotation: ft(ff)
        }
      }(ff)
    }

    function nt(ff) {
      return 0 === ff.index(2) ? null : ff.long()
    }

    function Et(ff) {
      return 0 === ff.index(2) ? null : function(ff) {
        return {
          Ze: ff.long(),
          xe: ff.double(),
          ie: ff.double(),
          Me: nt(ff),
          label: pf(ff),
          icon: Rf(ff)
        }
      }(ff)
    }

    function dt(ff) {
      return {
        type: Hf(ff),
        progressBar: tt(ff),
        timedClick: bt(ff),
        gravityBar: et(ff),
        precisionBar: Lt(ff),
        rhythmClick: Et(ff)
      }
    }
    const ct = ["playerGone", "rateLimited"];

    function st(ff) {
      return 0 === ff.index(2) ? null : function(ff) {
        return ct[ff.index(2)]
      }(ff)
    }

    function Dt(ff) {
      return ff.float()
    }

    function zt(ff) {
      return ff.Ys(Dt)
    }

    function ut(ff) {
      return 0 === ff.index(2) ? null : zt(ff)
    }

    function Xt(ff) {
      return 0 === ff.index(2) ? null : pf(ff)
    }

    function ot(ff) {
      return ff.long()
    }

    function Ct(ff) {
      return 0 === ff.index(2) ? null : function(ff) {
        return ff.Ys(ot)
      }(ff)
    }

    function wt(ff) {
      return 0 === ff.index(2) ? null : function(ff) {
        return {
          Nt: ff.str(),
          Gt: ff.long()
        }
      }(ff)
    }

    function Ut(ff) {
      const tf = ff.index(3);
      return 0 === tf ? null : 1 === tf ? ff.str() : jf(ff)
    }

    function Jt(ff) {
      return {
        UL: ff.str(),
        JL: ff.str(),
        rL: ff.str()
      }
    }

    function rt(ff) {
      return {
        vL: ff.str(),
        NL: Rf(ff),
        GL: Rf(ff),
        ZL: xf(ff)
      }
    }

    function Tt(ff) {
      return ff.Ys(rt)
    }

    function Ot(ff) {
      return {
        qI: ff.str(),
        x: ff.long(),
        y: ff.long(),
        z: ff.long()
      }
    }

    function kt(ff) {
      return ff.Ys(Ot)
    }

    function Kt(ff) {
      return 0 === ff.index(2) ? null : function(ff) {
        return {
          Cb: ff.float(),
          wb: ff.long(),
          Ub: ff.long()
        }
      }(ff)
    }

    function lt(ff) {
      return {
        blockName: ff.str(),
        ab: ff.bool(),
        cb: ff.bool(),
        sb: ff.bool(),
        Db: ff.float(),
        zb: ff.float(),
        ub: ff.long(),
        Xb: Kt(ff)
      }
    }

    function Bt(ff) {
      return 0 === ff.index(2) ? null : function(ff) {
        return ff.Ys(lt)
      }(ff)
    }

    function Qt(ff) {
      return {
        Lb: ff.str(),
        nb: Bt(ff)
      }
    }

    function Yt(ff) {
      return {
        blockName: ff.str(),
        frequency: ff.float()
      }
    }

    function At(ff) {
      return ff.Ys(Yt)
    }

    function St(ff) {
      return {
        Tb: ff.str(),
        Ob: ff.str(),
        frequency: ff.float(),
        kb: At(ff)
      }
    }

    function Vt(ff) {
      return ff.Ys(St)
    }

    function jt(ff) {
      return {
        blockName: ff.str(),
        radius: ff.long(),
        Qb: ff.long(),
        HI: ff.long(),
        fb: ff.long(),
        Yb: ff.float()
      }
    }

    function Rt(ff) {
      return ff.Ys(jt)
    }

    function Pt(ff) {
      return {
        HI: ff.long(),
        fb: ff.long(),
        tb: ff.long(),
        Ib: ff.bool(),
        bb: Qt(ff),
        Jb: Vt(ff),
        lb: Rt(ff)
      }
    }

    function yt(ff) {
      return ff.Ys(Pt)
    }

    function mt(ff) {
      return 0 === ff.index(2) ? null : function(ff) {
        return {
          name: ff.str(),
          jb: Rf(ff)
        }
      }(ff)
    }

    function ht(ff) {
      return 0 === ff.index(2) ? null : function(ff) {
        return {
          terrain: mt(ff),
          Rb: Rt(ff)
        }
      }(ff)
    }

    function vt(ff) {
      return 0 === ff.index(2) ? null : function(ff) {
        return {
          layers: yt(ff),
          Ab: ht(ff)
        }
      }(ff)
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);