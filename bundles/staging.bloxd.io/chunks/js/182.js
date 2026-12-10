export const id = 182;
export const ids = [182];
export const modules = {
  8881: (ff, tf, If) => {
    If.d(tf, {
      b: () => yL,
      d: () => tb,
      h: () => Un,
      j: () => FI
    });
    var bf = {};
    If.r(bf), If.d(bf, {
      c: () => vb,
      k: () => Zb,
      g: () => Gb,
      m: () => Yb,
      q: () => Qb,
      r: () => De,
      v: () => jb,
      s: () => Rb,
      w: () => Xe,
      A: () => ne,
      B: () => ue,
      C: () => Ab,
      F: () => Sb,
      J: () => ae,
      N: () => se,
      R: () => ze,
      W: () => Vb,
      T: () => mb,
      Y: () => ce,
      Z: () => de
    });
    var ef = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function Lf(ff) {
      return ff && ff.__esModule && Object.prototype.hasOwnProperty.call(ff, "default") ? ff.default : ff
    }
    var nf, Ef = {
      exports: {}
    };
    var af, df, sf = (nf || (nf = 1, function(ff) {
        var tf = Object.prototype.hasOwnProperty,
          If = "~";

        function bf() {}

        function ef(ff, tf, If) {
          this.Ss = ff, this.context = tf, this.once = If || !1
        }

        function Lf(ff, tf, bf, Lf, nf) {
          if ("function" !== typeof bf) throw new TypeError("The listener must be a function");
          var Ef = new ef(bf, Lf || ff, nf),
            af = If ? If + tf : tf;
          return ff._events[af] ? ff._events[af].Ss ? ff._events[af] = [ff._events[af], Ef] : ff._events[af].push(Ef) : (ff._events[af] = Ef, ff._eventsCount++), ff
        }

        function nf(ff, tf) {
          0 === --ff._eventsCount ? ff._events = new bf : delete ff._events[tf]
        }

        function Ef() {
          this._events = new bf, this._eventsCount = 0
        }
        Object.create && (bf.prototype = Object.create(null), (new bf).__proto__ || (If = !1)), Ef.prototype.eventNames = function() {
          var ff, bf, ef = [];
          if (0 === this._eventsCount) return ef;
          for (bf in ff = this._events) tf.call(ff, bf) && ef.push(If ? bf.slice(1) : bf);
          return Object.getOwnPropertySymbols ? ef.concat(Object.getOwnPropertySymbols(ff)) : ef
        }, Ef.prototype.listeners = function(ff) {
          var tf = If ? If + ff : ff,
            bf = this._events[tf];
          if (!bf) return [];
          if (bf.Ss) return [bf.Ss];
          for (var ef = 0, Lf = bf.length, nf = new Array(Lf); ef < Lf; ef++) nf[ef] = bf[ef].Ss;
          return nf
        }, Ef.prototype.listenerCount = function(ff) {
          var tf = If ? If + ff : ff,
            bf = this._events[tf];
          return bf ? bf.Ss ? 1 : bf.length : 0
        }, Ef.prototype.emit = function(ff, tf, bf, ef, Lf, nf) {
          var Ef = If ? If + ff : ff;
          if (!this._events[Ef]) return !1;
          var af, df, sf = this._events[Ef],
            Df = arguments.length;
          if (sf.Ss) {
            switch (sf.once && this.removeListener(ff, sf.Ss, void 0, !0), Df) {
              case 1:
                return sf.Ss.call(sf.context), !0;
              case 2:
                return sf.Ss.call(sf.context, tf), !0;
              case 3:
                return sf.Ss.call(sf.context, tf, bf), !0;
              case 4:
                return sf.Ss.call(sf.context, tf, bf, ef), !0;
              case 5:
                return sf.Ss.call(sf.context, tf, bf, ef, Lf), !0;
              case 6:
                return sf.Ss.call(sf.context, tf, bf, ef, Lf, nf), !0
            }
            for (df = 1, af = new Array(Df - 1); df < Df; df++) af[df - 1] = arguments[df];
            sf.Ss.apply(sf.context, af)
          } else {
            var zf, uf = sf.length;
            for (df = 0; df < uf; df++) switch (sf[df].once && this.removeListener(ff, sf[df].Ss, void 0, !0), Df) {
              case 1:
                sf[df].Ss.call(sf[df].context);
                break;
              case 2:
                sf[df].Ss.call(sf[df].context, tf);
                break;
              case 3:
                sf[df].Ss.call(sf[df].context, tf, bf);
                break;
              case 4:
                sf[df].Ss.call(sf[df].context, tf, bf, ef);
                break;
              default:
                if (!af)
                  for (zf = 1, af = new Array(Df - 1); zf < Df; zf++) af[zf - 1] = arguments[zf];
                sf[df].Ss.apply(sf[df].context, af)
            }
          }
          return !0
        }, Ef.prototype.on = function(ff, tf, If) {
          return Lf(this, ff, tf, If, !1)
        }, Ef.prototype.once = function(ff, tf, If) {
          return Lf(this, ff, tf, If, !0)
        }, Ef.prototype.removeListener = function(ff, tf, bf, ef) {
          var Lf = If ? If + ff : ff;
          if (!this._events[Lf]) return this;
          if (!tf) return nf(this, Lf), this;
          var Ef = this._events[Lf];
          if (Ef.Ss) Ef.Ss !== tf || ef && !Ef.once || bf && Ef.context !== bf || nf(this, Lf);
          else {
            for (var af = 0, df = [], sf = Ef.length; af < sf; af++)(Ef[af].Ss !== tf || ef && !Ef[af].once || bf && Ef[af].context !== bf) && df.push(Ef[af]);
            df.length ? this._events[Lf] = 1 === df.length ? df[0] : df : nf(this, Lf)
          }
          return this
        }, Ef.prototype.uD = function(ff) {
          var tf;
          return ff ? (tf = If ? If + ff : ff, this._events[tf] && nf(this, tf)) : (this._events = new bf, this._eventsCount = 0), this
        }, Ef.prototype.off = Ef.prototype.removeListener, Ef.prototype.addListener = Ef.prototype.on, Ef.prefixed = If, Ef.EventEmitter = Ef, ff.exports = Ef
      }(Ef)), Ef.exports),
      Df = Lf(sf);
    ! function(ff) {
      ff.assertEqual = ff => ff, ff.assertIs = function(ff) {}, ff.assertNever = function(ff) {
        throw new Error
      }, ff.arrayToEnum = ff => {
        const tf = {};
        for (const If of ff) tf[If] = If;
        return tf
      }, ff.getValidEnumValues = tf => {
        const If = ff.objectKeys(tf).filter((ff => "number" !== typeof tf[tf[ff]])),
          bf = {};
        for (const ff of If) bf[ff] = tf[ff];
        return ff.objectValues(bf)
      }, ff.objectValues = tf => ff.objectKeys(tf).map((function(ff) {
        return tf[ff]
      })), ff.objectKeys = "function" === typeof Object.keys ? ff => Object.keys(ff) : ff => {
        const tf = [];
        for (const If in ff) Object.prototype.hasOwnProperty.call(ff, If) && tf.push(If);
        return tf
      }, ff.find = (ff, tf) => {
        for (const If of ff)
          if (tf(If)) return If
      }, ff.isInteger = "function" === typeof Number.isInteger ? ff => Number.isInteger(ff) : ff => "number" === typeof ff && isFinite(ff) && Math.floor(ff) === ff, ff.joinValues = function(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return ff.map((ff => "string" === typeof ff ? `'${ff}'` : ff)).join(tf)
      }, ff.jsonStringifyReplacer = (ff, tf) => "bigint" === typeof tf ? tf.toString() : tf
    }(af || (af = {})),
    function(ff) {
      ff.mergeShapes = (ff, tf) => ({
        ...ff,
        ...tf
      })
    }(df || (df = {}));
    const zf = af.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      uf = ff => {
        switch (typeof ff) {
          case "undefined":
            return zf.undefined;
          case "string":
            return zf.string;
          case "number":
            return isNaN(ff) ? zf.nan : zf.number;
          case "boolean":
            return zf.boolean;
          case "function":
            return zf.function;
          case "bigint":
            return zf.bigint;
          case "symbol":
            return zf.symbol;
          case "object":
            return Array.isArray(ff) ? zf.array : null === ff ? zf.null : ff.then && "function" === typeof ff.then && ff.catch && "function" === typeof ff.catch ? zf.promise : "undefined" !== typeof Map && ff instanceof Map ? zf.map : "undefined" !== typeof Set && ff instanceof Set ? zf.set : "undefined" !== typeof Date && ff instanceof Date ? zf.date : zf.object;
          default:
            return zf.unknown
        }
      },
      Xf = af.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class of extends Error {
      constructor(ff) {
        var tf;
        super(), tf = this, this.issues = [], this.addIssue = ff => {
          this.issues = [...this.issues, ff]
        }, this.addIssues = function() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          tf.issues = [...tf.issues, ...ff]
        };
        const If = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, If) : this.__proto__ = If, this.name = "ZodError", this.issues = ff
      }
      get errors() {
        return this.issues
      }
      format(ff) {
        const tf = ff || function(ff) {
            return ff.message
          },
          If = {
            _errors: []
          },
          bf = ff => {
            for (const ef of ff.issues)
              if ("invalid_union" === ef.code) ef.unionErrors.map(bf);
              else if ("invalid_return_type" === ef.code) bf(ef.returnTypeError);
            else if ("invalid_arguments" === ef.code) bf(ef.argumentsError);
            else if (0 === ef.path.length) If._errors.push(tf(ef));
            else {
              let ff = If,
                bf = 0;
              for (; bf < ef.path.length;) {
                const If = ef.path[bf];
                bf === ef.path.length - 1 ? (ff[If] = ff[If] || {
                  _errors: []
                }, ff[If]._errors.push(tf(ef))) : ff[If] = ff[If] || {
                  _errors: []
                }, ff = ff[If], bf++
              }
            }
          };
        return bf(this), If
      }
      static assert(ff) {
        if (!(ff instanceof of )) throw new Error(`Not a ZodError: ${ff}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, af.jsonStringifyReplacer, 2)
      }
      get Ms() {
        return 0 === this.issues.length
      }
      flatten() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ff => ff.message;
        const tf = {},
          If = [];
        for (const bf of this.issues) bf.path.length > 0 ? (tf[bf.path[0]] = tf[bf.path[0]] || [], tf[bf.path[0]].push(ff(bf))) : If.push(ff(bf));
        return {
          formErrors: If,
          fieldErrors: tf
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    of.create = ff => new of(ff);
    const Cf = (ff, tf) => {
      let If;
      switch (ff.code) {
        case Xf.invalid_type:
          If = ff.received === zf.undefined ? "Required" : `Expected ${ff.expected}, received ${ff.received}`;
          break;
        case Xf.invalid_literal:
          If = `Invalid literal value, expected ${JSON.stringify(ff.expected,af.jsonStringifyReplacer)}`;
          break;
        case Xf.unrecognized_keys:
          If = `Unrecognized key(s) in object: ${af.joinValues(ff.keys,", ")}`;
          break;
        case Xf.invalid_union:
          If = "Invalid input";
          break;
        case Xf.invalid_union_discriminator:
          If = `Invalid discriminator value. Expected ${af.joinValues(ff.options)}`;
          break;
        case Xf.invalid_enum_value:
          If = `Invalid enum value. Expected ${af.joinValues(ff.options)}, received '${ff.received}'`;
          break;
        case Xf.invalid_arguments:
          If = "Invalid function arguments";
          break;
        case Xf.invalid_return_type:
          If = "Invalid function return type";
          break;
        case Xf.invalid_date:
          If = "Invalid date";
          break;
        case Xf.invalid_string:
          "object" === typeof ff.validation ? "includes" in ff.validation ? (If = `Invalid input: must include "${ff.validation.includes}"`, "number" === typeof ff.validation.position && (If = `${If} at one or more positions greater than or equal to ${ff.validation.position}`)) : "startsWith" in ff.validation ? If = `Invalid input: must start with "${ff.validation.startsWith}"` : "endsWith" in ff.validation ? If = `Invalid input: must end with "${ff.validation.endsWith}"` : af.assertNever(ff.validation) : If = "regex" !== ff.validation ? `Invalid ${ff.validation}` : "Invalid";
          break;
        case Xf.too_small:
          If = "array" === ff.type ? `Array must contain ${ff.exact?"exactly":ff.inclusive?"at least":"more than"} ${ff.minimum} element(s)` : "string" === ff.type ? `String must contain ${ff.exact?"exactly":ff.inclusive?"at least":"over"} ${ff.minimum} character(s)` : "number" === ff.type ? `Number must be ${ff.exact?"exactly equal to ":ff.inclusive?"greater than or equal to ":"greater than "}${ff.minimum}` : "date" === ff.type ? `Date must be ${ff.exact?"exactly equal to ":ff.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(ff.minimum))}` : "Invalid input";
          break;
        case Xf.too_big:
          If = "array" === ff.type ? `Array must contain ${ff.exact?"exactly":ff.inclusive?"at most":"less than"} ${ff.maximum} element(s)` : "string" === ff.type ? `String must contain ${ff.exact?"exactly":ff.inclusive?"at most":"under"} ${ff.maximum} character(s)` : "number" === ff.type ? `Number must be ${ff.exact?"exactly":ff.inclusive?"less than or equal to":"less than"} ${ff.maximum}` : "bigint" === ff.type ? `BigInt must be ${ff.exact?"exactly":ff.inclusive?"less than or equal to":"less than"} ${ff.maximum}` : "date" === ff.type ? `Date must be ${ff.exact?"exactly":ff.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(ff.maximum))}` : "Invalid input";
          break;
        case Xf.custom:
          If = "Invalid input";
          break;
        case Xf.invalid_intersection_types:
          If = "Intersection results could not be merged";
          break;
        case Xf.not_multiple_of:
          If = `Number must be a multiple of ${ff.multipleOf}`;
          break;
        case Xf.not_finite:
          If = "Number must be finite";
          break;
        default:
          If = tf.defaultError, af.assertNever(ff)
      }
      return {
        message: If
      }
    };
    let wf = Cf;

    function Uf() {
      return wf
    }
    const Jf = ff => {
      const {
        data: tf,
        path: If,
        errorMaps: bf,
        issueData: ef
      } = ff, Lf = [...If, ...ef.path || []], nf = {
        ...ef,
        path: Lf
      };
      if (void 0 !== ef.message) return {
        ...ef,
        path: Lf,
        message: ef.message
      };
      let Ef = "";
      const af = bf.filter((ff => !!ff)).slice().reverse();
      for (const df of af) Ef = df(nf, {
        data: tf,
        defaultError: Ef
      }).message;
      return {
        ...ef,
        path: Lf,
        message: Ef
      }
    };

    function rf(ff, tf) {
      const If = Uf(),
        bf = Jf({
          issueData: tf,
          data: ff.data,
          path: ff.path,
          errorMaps: [ff.common.contextualErrorMap, ff.schemaErrorMap, If, If === Cf ? void 0 : Cf].filter((ff => !!ff))
        });
      ff.common.issues.push(bf)
    }
    class Tf {
      constructor() {
        this.value = "valid"
      }
      bS() {
        "valid" === this.value && (this.value = "bS")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(ff, tf) {
        const If = [];
        for (const bf of tf) {
          if ("aborted" === bf.status) return Of;
          "bS" === bf.status && ff.bS(), If.push(bf.value)
        }
        return {
          status: ff.value,
          value: If
        }
      }
      static async mergeObjectAsync(ff, tf) {
        const If = [];
        for (const bf of tf) {
          const ff = await bf.key,
            tf = await bf.value;
          If.push({
            key: ff,
            value: tf
          })
        }
        return Tf.mergeObjectSync(ff, If)
      }
      static mergeObjectSync(ff, tf) {
        const If = {};
        for (const bf of tf) {
          const {
            key: tf,
            value: ef
          } = bf;
          if ("aborted" === tf.status) return Of;
          if ("aborted" === ef.status) return Of;
          "bS" === tf.status && ff.bS(), "bS" === ef.status && ff.bS(), "__proto__" === tf.value || "undefined" === typeof ef.value && !bf.alwaysSet || (If[tf.value] = ef.value)
        }
        return {
          status: ff.value,
          value: If
        }
      }
    }
    const Of = Object.freeze({
        status: "aborted"
      }),
      kf = ff => ({
        status: "bS",
        value: ff
      }),
      Kf = ff => ({
        status: "valid",
        value: ff
      }),
      lf = ff => "aborted" === ff.status,
      Bf = ff => "bS" === ff.status,
      Qf = ff => "valid" === ff.status,
      Yf = ff => "undefined" !== typeof Promise && ff instanceof Promise;

    function Af(ff, tf, If, bf) {
      if ("function" === typeof tf ? ff !== tf || !bf : !tf.has(ff)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return tf.get(ff)
    }

    function Sf(ff, tf, If, bf, ef) {
      if ("function" === typeof tf ? ff !== tf || !ef : !tf.has(ff)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return tf.set(ff, If), If
    }
    var Vf, jf, Rf;
    "function" === typeof SuppressedError && SuppressedError,
      function(ff) {
        ff.errToObj = ff => "string" === typeof ff ? {
          message: ff
        } : ff || {}, ff.toString = ff => "string" === typeof ff ? ff : null === ff || void 0 === ff ? void 0 : ff.message
      }(Vf || (Vf = {}));
    class Pf {
      constructor(ff, tf, If, bf) {
        this._cachedPath = [], this.parent = ff, this.data = tf, this._path = If, this._key = bf
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const yf = (ff, tf) => {
      if (Qf(tf)) return {
        success: !0,
        data: tf.value
      };
      if (!ff.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const tf = new of(ff.common.issues);
          return this._error = tf, this._error
        }
      }
    };

    function mf(ff) {
      if (!ff) return {};
      const {
        errorMap: tf,
        invalid_type_error: If,
        required_error: bf,
        description: ef
      } = ff;
      if (tf && (If || bf)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (tf) return {
        errorMap: tf,
        description: ef
      };
      return {
        errorMap: (tf, ef) => {
          var Lf, nf;
          const {
            message: Ef
          } = ff;
          return "invalid_enum_value" === tf.code ? {
            message: null !== Ef && void 0 !== Ef ? Ef : ef.defaultError
          } : "undefined" === typeof ef.data ? {
            message: null !== (Lf = null !== Ef && void 0 !== Ef ? Ef : bf) && void 0 !== Lf ? Lf : ef.defaultError
          } : "invalid_type" !== tf.code ? {
            message: ef.defaultError
          } : {
            message: null !== (nf = null !== Ef && void 0 !== Ef ? Ef : If) && void 0 !== nf ? nf : ef.defaultError
          }
        },
        description: ef
      }
    }
    class hf {
      constructor(ff) {
        this.spa = this.safeParseAsync, this._def = ff, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(ff) {
        return uf(ff.data)
      }
      _getOrReturnCtx(ff, tf) {
        return tf || {
          common: ff.parent.common,
          data: ff.data,
          parsedType: uf(ff.data),
          schemaErrorMap: this._def.errorMap,
          path: ff.path,
          parent: ff.parent
        }
      }
      _processInputParams(ff) {
        return {
          status: new Tf,
          ctx: {
            common: ff.parent.common,
            data: ff.data,
            parsedType: uf(ff.data),
            schemaErrorMap: this._def.errorMap,
            path: ff.path,
            parent: ff.parent
          }
        }
      }
      _parseSync(ff) {
        const tf = this._parse(ff);
        if (Yf(tf)) throw new Error("Synchronous parse encountered promise.");
        return tf
      }
      _parseAsync(ff) {
        const tf = this._parse(ff);
        return Promise.resolve(tf)
      }
      parse(ff, tf) {
        const If = this.safeParse(ff, tf);
        if (If.success) return If.data;
        throw If.error
      }
      safeParse(ff, tf) {
        var If;
        const bf = {
            common: {
              issues: [],
              async: null !== (If = null === tf || void 0 === tf ? void 0 : tf.async) && void 0 !== If && If,
              contextualErrorMap: null === tf || void 0 === tf ? void 0 : tf.errorMap
            },
            path: (null === tf || void 0 === tf ? void 0 : tf.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: ff,
            parsedType: uf(ff)
          },
          ef = this._parseSync({
            data: ff,
            path: bf.path,
            parent: bf
          });
        return yf(bf, ef)
      }
      async parseAsync(ff, tf) {
        const If = await this.safeParseAsync(ff, tf);
        if (If.success) return If.data;
        throw If.error
      }
      async safeParseAsync(ff, tf) {
        const If = {
            common: {
              issues: [],
              contextualErrorMap: null === tf || void 0 === tf ? void 0 : tf.errorMap,
              async: !0
            },
            path: (null === tf || void 0 === tf ? void 0 : tf.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: ff,
            parsedType: uf(ff)
          },
          bf = this._parse({
            data: ff,
            path: If.path,
            parent: If
          }),
          ef = await (Yf(bf) ? bf : Promise.resolve(bf));
        return yf(If, ef)
      }
      refine(ff, tf) {
        const If = ff => "string" === typeof tf || "undefined" === typeof tf ? {
          message: tf
        } : "function" === typeof tf ? tf(ff) : tf;
        return this._refinement(((tf, bf) => {
          const ef = ff(tf),
            Lf = () => bf.addIssue({
              code: Xf.custom,
              ...If(tf)
            });
          return "undefined" !== typeof Promise && ef instanceof Promise ? ef.then((ff => !!ff || (Lf(), !1))) : !!ef || (Lf(), !1)
        }))
      }
      refinement(ff, tf) {
        return this._refinement(((If, bf) => !!ff(If) || (bf.addIssue("function" === typeof tf ? tf(If, bf) : tf), !1)))
      }
      _refinement(ff) {
        return new mt({
          schema: this,
          typeName: pt.ZodEffects,
          effect: {
            type: "refinement",
            refinement: ff
          }
        })
      }
      superRefine(ff) {
        return this._refinement(ff)
      }
      optional() {
        return ht.create(this, this._def)
      }
      nullable() {
        return vt.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return wt.create(this, this._def)
      }
      promise() {
        return yt.create(this, this._def)
      }
      or(ff) {
        return rt.create([this, ff], this._def)
      }
      and(ff) {
        return Kt.create(this, ff, this._def)
      }
      transform(ff) {
        return new mt({
          ...mf(this._def),
          schema: this,
          typeName: pt.ZodEffects,
          effect: {
            type: "transform",
            transform: ff
          }
        })
      }
      default (ff) {
        const tf = "function" === typeof ff ? ff : () => ff;
        return new Nt({
          ...mf(this._def),
          innerType: this,
          defaultValue: tf,
          typeName: pt.ZodDefault
        })
      }
      brand() {
        return new it({
          typeName: pt.ZodBranded,
          type: this,
          ...mf(this._def)
        })
      } catch (ff) {
        const tf = "function" === typeof ff ? ff : () => ff;
        return new Gt({
          ...mf(this._def),
          innerType: this,
          catchValue: tf,
          typeName: pt.ZodCatch
        })
      }
      describe(ff) {
        return new(0, this.constructor)({
          ...this._def,
          description: ff
        })
      }
      pipe(ff) {
        return Mt.create(this, ff)
      }
      readonly() {
        return Wt.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const vf = /^c[^\s-]{8,}$/i,
      Nf = /^[0-9a-z]+$/,
      Gf = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      Zf = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      xf = /^[a-z0-9_-]{21}$/i,
      Mf = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      Wf = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let qf;
    const gf = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      pf = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      Ff = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      Hf = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      ft = new RegExp(`^${Hf}$`);

    function tt(ff) {
      let tf = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return ff.precision ? tf = `${tf}\\.\\d{${ff.precision}}` : null == ff.precision && (tf = `${tf}(\\.\\d+)?`), tf
    }

    function It(ff) {
      let tf = `${Hf}T${tt(ff)}`;
      const If = [];
      return If.push(ff.local ? "Z?" : "Z"), ff.offset && If.push("([+-]\\d{2}:?\\d{2})"), tf = `${tf}(${If.join("|")})`, new RegExp(`^${tf}$`)
    }

    function bt(ff, tf) {
      return !("v4" !== tf && tf || !gf.test(ff)) || !("v6" !== tf && tf || !pf.test(ff))
    }
    class et extends hf {
      _parse(ff) {
        this._def.coerce && (ff.data = String(ff.data));
        if (this._getType(ff) !== zf.string) {
          const tf = this._getOrReturnCtx(ff);
          return rf(tf, {
            code: Xf.invalid_type,
            expected: zf.string,
            received: tf.parsedType
          }), Of
        }
        const tf = new Tf;
        let If;
        for (const ef of this._def.checks)
          if ("min" === ef.kind) ff.data.length < ef.value && (If = this._getOrReturnCtx(ff, If), rf(If, {
            code: Xf.too_small,
            minimum: ef.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: ef.message
          }), tf.bS());
          else if ("max" === ef.kind) ff.data.length > ef.value && (If = this._getOrReturnCtx(ff, If), rf(If, {
          code: Xf.too_big,
          maximum: ef.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: ef.message
        }), tf.bS());
        else if ("length" === ef.kind) {
          const bf = ff.data.length > ef.value,
            Lf = ff.data.length < ef.value;
          (bf || Lf) && (If = this._getOrReturnCtx(ff, If), bf ? rf(If, {
            code: Xf.too_big,
            maximum: ef.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: ef.message
          }) : Lf && rf(If, {
            code: Xf.too_small,
            minimum: ef.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: ef.message
          }), tf.bS())
        } else if ("email" === ef.kind) Wf.test(ff.data) || (If = this._getOrReturnCtx(ff, If), rf(If, {
          validation: "email",
          code: Xf.invalid_string,
          message: ef.message
        }), tf.bS());
        else if ("emoji" === ef.kind) qf || (qf = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), qf.test(ff.data) || (If = this._getOrReturnCtx(ff, If), rf(If, {
          validation: "emoji",
          code: Xf.invalid_string,
          message: ef.message
        }), tf.bS());
        else if ("uuid" === ef.kind) Zf.test(ff.data) || (If = this._getOrReturnCtx(ff, If), rf(If, {
          validation: "uuid",
          code: Xf.invalid_string,
          message: ef.message
        }), tf.bS());
        else if ("nanoid" === ef.kind) xf.test(ff.data) || (If = this._getOrReturnCtx(ff, If), rf(If, {
          validation: "nanoid",
          code: Xf.invalid_string,
          message: ef.message
        }), tf.bS());
        else if ("cuid" === ef.kind) vf.test(ff.data) || (If = this._getOrReturnCtx(ff, If), rf(If, {
          validation: "cuid",
          code: Xf.invalid_string,
          message: ef.message
        }), tf.bS());
        else if ("cuid2" === ef.kind) Nf.test(ff.data) || (If = this._getOrReturnCtx(ff, If), rf(If, {
          validation: "cuid2",
          code: Xf.invalid_string,
          message: ef.message
        }), tf.bS());
        else if ("ulid" === ef.kind) Gf.test(ff.data) || (If = this._getOrReturnCtx(ff, If), rf(If, {
          validation: "ulid",
          code: Xf.invalid_string,
          message: ef.message
        }), tf.bS());
        else if ("url" === ef.kind) try {
          new URL(ff.data)
        } catch (bf) {
          If = this._getOrReturnCtx(ff, If), rf(If, {
            validation: "url",
            code: Xf.invalid_string,
            message: ef.message
          }), tf.bS()
        } else if ("regex" === ef.kind) {
          ef.regex.lastIndex = 0;
          ef.regex.test(ff.data) || (If = this._getOrReturnCtx(ff, If), rf(If, {
            validation: "regex",
            code: Xf.invalid_string,
            message: ef.message
          }), tf.bS())
        } else if ("trim" === ef.kind) ff.data = ff.data.trim();
        else if ("includes" === ef.kind) ff.data.includes(ef.value, ef.position) || (If = this._getOrReturnCtx(ff, If), rf(If, {
          code: Xf.invalid_string,
          validation: {
            includes: ef.value,
            position: ef.position
          },
          message: ef.message
        }), tf.bS());
        else if ("toLowerCase" === ef.kind) ff.data = ff.data.toLowerCase();
        else if ("toUpperCase" === ef.kind) ff.data = ff.data.toUpperCase();
        else if ("startsWith" === ef.kind) ff.data.startsWith(ef.value) || (If = this._getOrReturnCtx(ff, If), rf(If, {
          code: Xf.invalid_string,
          validation: {
            startsWith: ef.value
          },
          message: ef.message
        }), tf.bS());
        else if ("endsWith" === ef.kind) ff.data.endsWith(ef.value) || (If = this._getOrReturnCtx(ff, If), rf(If, {
          code: Xf.invalid_string,
          validation: {
            endsWith: ef.value
          },
          message: ef.message
        }), tf.bS());
        else if ("datetime" === ef.kind) {
          It(ef).test(ff.data) || (If = this._getOrReturnCtx(ff, If), rf(If, {
            code: Xf.invalid_string,
            validation: "datetime",
            message: ef.message
          }), tf.bS())
        } else if ("date" === ef.kind) {
          ft.test(ff.data) || (If = this._getOrReturnCtx(ff, If), rf(If, {
            code: Xf.invalid_string,
            validation: "date",
            message: ef.message
          }), tf.bS())
        } else if ("time" === ef.kind) {
          new RegExp(`^${tt(ef)}$`).test(ff.data) || (If = this._getOrReturnCtx(ff, If), rf(If, {
            code: Xf.invalid_string,
            validation: "time",
            message: ef.message
          }), tf.bS())
        } else "duration" === ef.kind ? Mf.test(ff.data) || (If = this._getOrReturnCtx(ff, If), rf(If, {
          validation: "duration",
          code: Xf.invalid_string,
          message: ef.message
        }), tf.bS()) : "ip" === ef.kind ? bt(ff.data, ef.version) || (If = this._getOrReturnCtx(ff, If), rf(If, {
          validation: "ip",
          code: Xf.invalid_string,
          message: ef.message
        }), tf.bS()) : "base64" === ef.kind ? Ff.test(ff.data) || (If = this._getOrReturnCtx(ff, If), rf(If, {
          validation: "base64",
          code: Xf.invalid_string,
          message: ef.message
        }), tf.bS()) : af.assertNever(ef);
        return {
          status: tf.value,
          value: ff.data
        }
      }
      _regex(ff, tf, If) {
        return this.refinement((tf => ff.test(tf)), {
          validation: tf,
          code: Xf.invalid_string,
          ...Vf.errToObj(If)
        })
      }
      _addCheck(ff) {
        return new et({
          ...this._def,
          checks: [...this._def.checks, ff]
        })
      }
      email(ff) {
        return this._addCheck({
          kind: "email",
          ...Vf.errToObj(ff)
        })
      }
      url(ff) {
        return this._addCheck({
          kind: "url",
          ...Vf.errToObj(ff)
        })
      }
      emoji(ff) {
        return this._addCheck({
          kind: "emoji",
          ...Vf.errToObj(ff)
        })
      }
      uuid(ff) {
        return this._addCheck({
          kind: "uuid",
          ...Vf.errToObj(ff)
        })
      }
      nanoid(ff) {
        return this._addCheck({
          kind: "nanoid",
          ...Vf.errToObj(ff)
        })
      }
      cuid(ff) {
        return this._addCheck({
          kind: "cuid",
          ...Vf.errToObj(ff)
        })
      }
      cuid2(ff) {
        return this._addCheck({
          kind: "cuid2",
          ...Vf.errToObj(ff)
        })
      }
      ulid(ff) {
        return this._addCheck({
          kind: "ulid",
          ...Vf.errToObj(ff)
        })
      }
      base64(ff) {
        return this._addCheck({
          kind: "base64",
          ...Vf.errToObj(ff)
        })
      }
      ip(ff) {
        return this._addCheck({
          kind: "ip",
          ...Vf.errToObj(ff)
        })
      }
      datetime(ff) {
        var tf, If;
        return "string" === typeof ff ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: ff
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === ff || void 0 === ff ? void 0 : ff.precision) ? null : null === ff || void 0 === ff ? void 0 : ff.precision,
          offset: null !== (tf = null === ff || void 0 === ff ? void 0 : ff.offset) && void 0 !== tf && tf,
          local: null !== (If = null === ff || void 0 === ff ? void 0 : ff.local) && void 0 !== If && If,
          ...Vf.errToObj(null === ff || void 0 === ff ? void 0 : ff.message)
        })
      }
      date(ff) {
        return this._addCheck({
          kind: "date",
          message: ff
        })
      }
      time(ff) {
        return "string" === typeof ff ? this._addCheck({
          kind: "time",
          precision: null,
          message: ff
        }) : this._addCheck({
          kind: "time",
          precision: "undefined" === typeof(null === ff || void 0 === ff ? void 0 : ff.precision) ? null : null === ff || void 0 === ff ? void 0 : ff.precision,
          ...Vf.errToObj(null === ff || void 0 === ff ? void 0 : ff.message)
        })
      }
      duration(ff) {
        return this._addCheck({
          kind: "duration",
          ...Vf.errToObj(ff)
        })
      }
      regex(ff, tf) {
        return this._addCheck({
          kind: "regex",
          regex: ff,
          ...Vf.errToObj(tf)
        })
      }
      includes(ff, tf) {
        return this._addCheck({
          kind: "includes",
          value: ff,
          position: null === tf || void 0 === tf ? void 0 : tf.position,
          ...Vf.errToObj(null === tf || void 0 === tf ? void 0 : tf.message)
        })
      }
      startsWith(ff, tf) {
        return this._addCheck({
          kind: "startsWith",
          value: ff,
          ...Vf.errToObj(tf)
        })
      }
      endsWith(ff, tf) {
        return this._addCheck({
          kind: "endsWith",
          value: ff,
          ...Vf.errToObj(tf)
        })
      }
      min(ff, tf) {
        return this._addCheck({
          kind: "min",
          value: ff,
          ...Vf.errToObj(tf)
        })
      }
      max(ff, tf) {
        return this._addCheck({
          kind: "max",
          value: ff,
          ...Vf.errToObj(tf)
        })
      }
      length(ff, tf) {
        return this._addCheck({
          kind: "length",
          value: ff,
          ...Vf.errToObj(tf)
        })
      }
      nonempty(ff) {
        return this.min(1, Vf.errToObj(ff))
      }
      trim() {
        return new et({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new et({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new et({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((ff => "datetime" === ff.kind))
      }
      get isDate() {
        return !!this._def.checks.find((ff => "date" === ff.kind))
      }
      get isTime() {
        return !!this._def.checks.find((ff => "time" === ff.kind))
      }
      get isDuration() {
        return !!this._def.checks.find((ff => "duration" === ff.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((ff => "email" === ff.kind))
      }
      get isURL() {
        return !!this._def.checks.find((ff => "url" === ff.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((ff => "emoji" === ff.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((ff => "uuid" === ff.kind))
      }
      get isNANOID() {
        return !!this._def.checks.find((ff => "nanoid" === ff.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((ff => "cuid" === ff.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((ff => "cuid2" === ff.kind))
      }
      get isULID() {
        return !!this._def.checks.find((ff => "ulid" === ff.kind))
      }
      get isIP() {
        return !!this._def.checks.find((ff => "ip" === ff.kind))
      }
      get isBase64() {
        return !!this._def.checks.find((ff => "base64" === ff.kind))
      }
      get minLength() {
        let ff = null;
        for (const tf of this._def.checks) "min" === tf.kind && (null === ff || tf.value > ff) && (ff = tf.value);
        return ff
      }
      get maxLength() {
        let ff = null;
        for (const tf of this._def.checks) "max" === tf.kind && (null === ff || tf.value < ff) && (ff = tf.value);
        return ff
      }
    }

    function Lt(ff, tf) {
      const If = (ff.toString().split(".")[1] || "").length,
        bf = (tf.toString().split(".")[1] || "").length,
        ef = If > bf ? If : bf;
      return parseInt(ff.toFixed(ef).replace(".", "")) % parseInt(tf.toFixed(ef).replace(".", "")) / Math.pow(10, ef)
    }
    et.create = ff => {
      var tf;
      return new et({
        checks: [],
        typeName: pt.ZodString,
        coerce: null !== (tf = null === ff || void 0 === ff ? void 0 : ff.coerce) && void 0 !== tf && tf,
        ...mf(ff)
      })
    };
    class nt extends hf {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(ff) {
        this._def.coerce && (ff.data = Number(ff.data));
        if (this._getType(ff) !== zf.number) {
          const tf = this._getOrReturnCtx(ff);
          return rf(tf, {
            code: Xf.invalid_type,
            expected: zf.number,
            received: tf.parsedType
          }), Of
        }
        let tf;
        const If = new Tf;
        for (const bf of this._def.checks)
          if ("int" === bf.kind) af.isInteger(ff.data) || (tf = this._getOrReturnCtx(ff, tf), rf(tf, {
            code: Xf.invalid_type,
            expected: "integer",
            received: "float",
            message: bf.message
          }), If.bS());
          else if ("min" === bf.kind) {
          (bf.inclusive ? ff.data < bf.value : ff.data <= bf.value) && (tf = this._getOrReturnCtx(ff, tf), rf(tf, {
            code: Xf.too_small,
            minimum: bf.value,
            type: "number",
            inclusive: bf.inclusive,
            exact: !1,
            message: bf.message
          }), If.bS())
        } else if ("max" === bf.kind) {
          (bf.inclusive ? ff.data > bf.value : ff.data >= bf.value) && (tf = this._getOrReturnCtx(ff, tf), rf(tf, {
            code: Xf.too_big,
            maximum: bf.value,
            type: "number",
            inclusive: bf.inclusive,
            exact: !1,
            message: bf.message
          }), If.bS())
        } else "multipleOf" === bf.kind ? 0 !== Lt(ff.data, bf.value) && (tf = this._getOrReturnCtx(ff, tf), rf(tf, {
          code: Xf.not_multiple_of,
          multipleOf: bf.value,
          message: bf.message
        }), If.bS()) : "finite" === bf.kind ? Number.isFinite(ff.data) || (tf = this._getOrReturnCtx(ff, tf), rf(tf, {
          code: Xf.not_finite,
          message: bf.message
        }), If.bS()) : af.assertNever(bf);
        return {
          status: If.value,
          value: ff.data
        }
      }
      gte(ff, tf) {
        return this.setLimit("min", ff, !0, Vf.toString(tf))
      }
      gt(ff, tf) {
        return this.setLimit("min", ff, !1, Vf.toString(tf))
      }
      lte(ff, tf) {
        return this.setLimit("max", ff, !0, Vf.toString(tf))
      }
      lt(ff, tf) {
        return this.setLimit("max", ff, !1, Vf.toString(tf))
      }
      setLimit(ff, tf, If, bf) {
        return new nt({
          ...this._def,
          checks: [...this._def.checks, {
            kind: ff,
            value: tf,
            inclusive: If,
            message: Vf.toString(bf)
          }]
        })
      }
      _addCheck(ff) {
        return new nt({
          ...this._def,
          checks: [...this._def.checks, ff]
        })
      }
      int(ff) {
        return this._addCheck({
          kind: "int",
          message: Vf.toString(ff)
        })
      }
      positive(ff) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: Vf.toString(ff)
        })
      }
      negative(ff) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: Vf.toString(ff)
        })
      }
      nonpositive(ff) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: Vf.toString(ff)
        })
      }
      nonnegative(ff) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: Vf.toString(ff)
        })
      }
      multipleOf(ff, tf) {
        return this._addCheck({
          kind: "multipleOf",
          value: ff,
          message: Vf.toString(tf)
        })
      }
      finite(ff) {
        return this._addCheck({
          kind: "finite",
          message: Vf.toString(ff)
        })
      }
      safe(ff) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: Vf.toString(ff)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: Vf.toString(ff)
        })
      }
      get minValue() {
        let ff = null;
        for (const tf of this._def.checks) "min" === tf.kind && (null === ff || tf.value > ff) && (ff = tf.value);
        return ff
      }
      get maxValue() {
        let ff = null;
        for (const tf of this._def.checks) "max" === tf.kind && (null === ff || tf.value < ff) && (ff = tf.value);
        return ff
      }
      get isInt() {
        return !!this._def.checks.find((ff => "int" === ff.kind || "multipleOf" === ff.kind && af.isInteger(ff.value)))
      }
      get isFinite() {
        let ff = null,
          tf = null;
        for (const If of this._def.checks) {
          if ("finite" === If.kind || "int" === If.kind || "multipleOf" === If.kind) return !0;
          "min" === If.kind ? (null === tf || If.value > tf) && (tf = If.value) : "max" === If.kind && (null === ff || If.value < ff) && (ff = If.value)
        }
        return Number.isFinite(tf) && Number.isFinite(ff)
      }
    }
    nt.create = ff => new nt({
      checks: [],
      typeName: pt.ZodNumber,
      coerce: (null === ff || void 0 === ff ? void 0 : ff.coerce) || !1,
      ...mf(ff)
    });
    class Et extends hf {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(ff) {
        this._def.coerce && (ff.data = BigInt(ff.data));
        if (this._getType(ff) !== zf.bigint) {
          const tf = this._getOrReturnCtx(ff);
          return rf(tf, {
            code: Xf.invalid_type,
            expected: zf.bigint,
            received: tf.parsedType
          }), Of
        }
        let tf;
        const If = new Tf;
        for (const bf of this._def.checks)
          if ("min" === bf.kind) {
            (bf.inclusive ? ff.data < bf.value : ff.data <= bf.value) && (tf = this._getOrReturnCtx(ff, tf), rf(tf, {
              code: Xf.too_small,
              type: "bigint",
              minimum: bf.value,
              inclusive: bf.inclusive,
              message: bf.message
            }), If.bS())
          } else if ("max" === bf.kind) {
          (bf.inclusive ? ff.data > bf.value : ff.data >= bf.value) && (tf = this._getOrReturnCtx(ff, tf), rf(tf, {
            code: Xf.too_big,
            type: "bigint",
            maximum: bf.value,
            inclusive: bf.inclusive,
            message: bf.message
          }), If.bS())
        } else "multipleOf" === bf.kind ? ff.data % bf.value !== BigInt(0) && (tf = this._getOrReturnCtx(ff, tf), rf(tf, {
          code: Xf.not_multiple_of,
          multipleOf: bf.value,
          message: bf.message
        }), If.bS()) : af.assertNever(bf);
        return {
          status: If.value,
          value: ff.data
        }
      }
      gte(ff, tf) {
        return this.setLimit("min", ff, !0, Vf.toString(tf))
      }
      gt(ff, tf) {
        return this.setLimit("min", ff, !1, Vf.toString(tf))
      }
      lte(ff, tf) {
        return this.setLimit("max", ff, !0, Vf.toString(tf))
      }
      lt(ff, tf) {
        return this.setLimit("max", ff, !1, Vf.toString(tf))
      }
      setLimit(ff, tf, If, bf) {
        return new Et({
          ...this._def,
          checks: [...this._def.checks, {
            kind: ff,
            value: tf,
            inclusive: If,
            message: Vf.toString(bf)
          }]
        })
      }
      _addCheck(ff) {
        return new Et({
          ...this._def,
          checks: [...this._def.checks, ff]
        })
      }
      positive(ff) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: Vf.toString(ff)
        })
      }
      negative(ff) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: Vf.toString(ff)
        })
      }
      nonpositive(ff) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: Vf.toString(ff)
        })
      }
      nonnegative(ff) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: Vf.toString(ff)
        })
      }
      multipleOf(ff, tf) {
        return this._addCheck({
          kind: "multipleOf",
          value: ff,
          message: Vf.toString(tf)
        })
      }
      get minValue() {
        let ff = null;
        for (const tf of this._def.checks) "min" === tf.kind && (null === ff || tf.value > ff) && (ff = tf.value);
        return ff
      }
      get maxValue() {
        let ff = null;
        for (const tf of this._def.checks) "max" === tf.kind && (null === ff || tf.value < ff) && (ff = tf.value);
        return ff
      }
    }
    Et.create = ff => {
      var tf;
      return new Et({
        checks: [],
        typeName: pt.ZodBigInt,
        coerce: null !== (tf = null === ff || void 0 === ff ? void 0 : ff.coerce) && void 0 !== tf && tf,
        ...mf(ff)
      })
    };
    class dt extends hf {
      _parse(ff) {
        this._def.coerce && (ff.data = Boolean(ff.data));
        if (this._getType(ff) !== zf.boolean) {
          const tf = this._getOrReturnCtx(ff);
          return rf(tf, {
            code: Xf.invalid_type,
            expected: zf.boolean,
            received: tf.parsedType
          }), Of
        }
        return Kf(ff.data)
      }
    }
    dt.create = ff => new dt({
      typeName: pt.ZodBoolean,
      coerce: (null === ff || void 0 === ff ? void 0 : ff.coerce) || !1,
      ...mf(ff)
    });
    class ct extends hf {
      _parse(ff) {
        this._def.coerce && (ff.data = new Date(ff.data));
        if (this._getType(ff) !== zf.date) {
          const tf = this._getOrReturnCtx(ff);
          return rf(tf, {
            code: Xf.invalid_type,
            expected: zf.date,
            received: tf.parsedType
          }), Of
        }
        if (isNaN(ff.data.getTime())) {
          return rf(this._getOrReturnCtx(ff), {
            code: Xf.invalid_date
          }), Of
        }
        const tf = new Tf;
        let If;
        for (const bf of this._def.checks) "min" === bf.kind ? ff.data.getTime() < bf.value && (If = this._getOrReturnCtx(ff, If), rf(If, {
          code: Xf.too_small,
          message: bf.message,
          inclusive: !0,
          exact: !1,
          minimum: bf.value,
          type: "date"
        }), tf.bS()) : "max" === bf.kind ? ff.data.getTime() > bf.value && (If = this._getOrReturnCtx(ff, If), rf(If, {
          code: Xf.too_big,
          message: bf.message,
          inclusive: !0,
          exact: !1,
          maximum: bf.value,
          type: "date"
        }), tf.bS()) : af.assertNever(bf);
        return {
          status: tf.value,
          value: new Date(ff.data.getTime())
        }
      }
      _addCheck(ff) {
        return new ct({
          ...this._def,
          checks: [...this._def.checks, ff]
        })
      }
      min(ff, tf) {
        return this._addCheck({
          kind: "min",
          value: ff.getTime(),
          message: Vf.toString(tf)
        })
      }
      max(ff, tf) {
        return this._addCheck({
          kind: "max",
          value: ff.getTime(),
          message: Vf.toString(tf)
        })
      }
      get minDate() {
        let ff = null;
        for (const tf of this._def.checks) "min" === tf.kind && (null === ff || tf.value > ff) && (ff = tf.value);
        return null != ff ? new Date(ff) : null
      }
      get maxDate() {
        let ff = null;
        for (const tf of this._def.checks) "max" === tf.kind && (null === ff || tf.value < ff) && (ff = tf.value);
        return null != ff ? new Date(ff) : null
      }
    }
    ct.create = ff => new ct({
      checks: [],
      coerce: (null === ff || void 0 === ff ? void 0 : ff.coerce) || !1,
      typeName: pt.ZodDate,
      ...mf(ff)
    });
    class st extends hf {
      _parse(ff) {
        if (this._getType(ff) !== zf.symbol) {
          const tf = this._getOrReturnCtx(ff);
          return rf(tf, {
            code: Xf.invalid_type,
            expected: zf.symbol,
            received: tf.parsedType
          }), Of
        }
        return Kf(ff.data)
      }
    }
    st.create = ff => new st({
      typeName: pt.ZodSymbol,
      ...mf(ff)
    });
    class Dt extends hf {
      _parse(ff) {
        if (this._getType(ff) !== zf.undefined) {
          const tf = this._getOrReturnCtx(ff);
          return rf(tf, {
            code: Xf.invalid_type,
            expected: zf.undefined,
            received: tf.parsedType
          }), Of
        }
        return Kf(ff.data)
      }
    }
    Dt.create = ff => new Dt({
      typeName: pt.ZodUndefined,
      ...mf(ff)
    });
    class zt extends hf {
      _parse(ff) {
        if (this._getType(ff) !== zf.null) {
          const tf = this._getOrReturnCtx(ff);
          return rf(tf, {
            code: Xf.invalid_type,
            expected: zf.null,
            received: tf.parsedType
          }), Of
        }
        return Kf(ff.data)
      }
    }
    zt.create = ff => new zt({
      typeName: pt.ZodNull,
      ...mf(ff)
    });
    class ut extends hf {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(ff) {
        return Kf(ff.data)
      }
    }
    ut.create = ff => new ut({
      typeName: pt.ZodAny,
      ...mf(ff)
    });
    class Xt extends hf {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(ff) {
        return Kf(ff.data)
      }
    }
    Xt.create = ff => new Xt({
      typeName: pt.ZodUnknown,
      ...mf(ff)
    });
    class ot extends hf {
      _parse(ff) {
        const tf = this._getOrReturnCtx(ff);
        return rf(tf, {
          code: Xf.invalid_type,
          expected: zf.never,
          received: tf.parsedType
        }), Of
      }
    }
    ot.create = ff => new ot({
      typeName: pt.ZodNever,
      ...mf(ff)
    });
    class Ct extends hf {
      _parse(ff) {
        if (this._getType(ff) !== zf.undefined) {
          const tf = this._getOrReturnCtx(ff);
          return rf(tf, {
            code: Xf.invalid_type,
            expected: zf.void,
            received: tf.parsedType
          }), Of
        }
        return Kf(ff.data)
      }
    }
    Ct.create = ff => new Ct({
      typeName: pt.ZodVoid,
      ...mf(ff)
    });
    class wt extends hf {
      _parse(ff) {
        const {
          ctx: tf,
          status: If
        } = this._processInputParams(ff), bf = this._def;
        if (tf.parsedType !== zf.array) return rf(tf, {
          code: Xf.invalid_type,
          expected: zf.array,
          received: tf.parsedType
        }), Of;
        if (null !== bf.exactLength) {
          const ff = tf.data.length > bf.exactLength.value,
            ef = tf.data.length < bf.exactLength.value;
          (ff || ef) && (rf(tf, {
            code: ff ? Xf.too_big : Xf.too_small,
            minimum: ef ? bf.exactLength.value : void 0,
            maximum: ff ? bf.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: bf.exactLength.message
          }), If.bS())
        }
        if (null !== bf.minLength && tf.data.length < bf.minLength.value && (rf(tf, {
            code: Xf.too_small,
            minimum: bf.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: bf.minLength.message
          }), If.bS()), null !== bf.maxLength && tf.data.length > bf.maxLength.value && (rf(tf, {
            code: Xf.too_big,
            maximum: bf.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: bf.maxLength.message
          }), If.bS()), tf.common.async) return Promise.all([...tf.data].map(((ff, If) => bf.type._parseAsync(new Pf(tf, ff, tf.path, If))))).then((ff => Tf.mergeArray(If, ff)));
        const ef = [...tf.data].map(((ff, If) => bf.type._parseSync(new Pf(tf, ff, tf.path, If))));
        return Tf.mergeArray(If, ef)
      }
      get element() {
        return this._def.type
      }
      min(ff, tf) {
        return new wt({
          ...this._def,
          minLength: {
            value: ff,
            message: Vf.toString(tf)
          }
        })
      }
      max(ff, tf) {
        return new wt({
          ...this._def,
          maxLength: {
            value: ff,
            message: Vf.toString(tf)
          }
        })
      }
      length(ff, tf) {
        return new wt({
          ...this._def,
          exactLength: {
            value: ff,
            message: Vf.toString(tf)
          }
        })
      }
      nonempty(ff) {
        return this.min(1, ff)
      }
    }

    function Ut(ff) {
      if (ff instanceof Jt) {
        const tf = {};
        for (const If in ff.shape) {
          const bf = ff.shape[If];
          tf[If] = ht.create(Ut(bf))
        }
        return new Jt({
          ...ff._def,
          shape: () => tf
        })
      }
      return ff instanceof wt ? new wt({
        ...ff._def,
        type: Ut(ff.element)
      }) : ff instanceof ht ? ht.create(Ut(ff.unwrap())) : ff instanceof vt ? vt.create(Ut(ff.unwrap())) : ff instanceof lt ? lt.create(ff.items.map((ff => Ut(ff)))) : ff
    }
    wt.create = (ff, tf) => new wt({
      type: ff,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: pt.ZodArray,
      ...mf(tf)
    });
    class Jt extends hf {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const ff = this._def.shape(),
          tf = af.objectKeys(ff);
        return this._cached = {
          shape: ff,
          keys: tf
        }
      }
      _parse(ff) {
        if (this._getType(ff) !== zf.object) {
          const tf = this._getOrReturnCtx(ff);
          return rf(tf, {
            code: Xf.invalid_type,
            expected: zf.object,
            received: tf.parsedType
          }), Of
        }
        const {
          status: tf,
          ctx: If
        } = this._processInputParams(ff), {
          shape: bf,
          keys: ef
        } = this._getCached(), Lf = [];
        if (!(this._def.catchall instanceof ot && "strip" === this._def.unknownKeys))
          for (const Ef in If.data) ef.includes(Ef) || Lf.push(Ef);
        const nf = [];
        for (const Ef of ef) {
          const ff = bf[Ef],
            tf = If.data[Ef];
          nf.push({
            key: {
              status: "valid",
              value: Ef
            },
            value: ff._parse(new Pf(If, tf, If.path, Ef)),
            alwaysSet: Ef in If.data
          })
        }
        if (this._def.catchall instanceof ot) {
          const ff = this._def.unknownKeys;
          if ("passthrough" === ff)
            for (const tf of Lf) nf.push({
              key: {
                status: "valid",
                value: tf
              },
              value: {
                status: "valid",
                value: If.data[tf]
              }
            });
          else if ("strict" === ff) Lf.length > 0 && (rf(If, {
            code: Xf.unrecognized_keys,
            keys: Lf
          }), tf.bS());
          else if ("strip" !== ff) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const ff = this._def.catchall;
          for (const tf of Lf) {
            const bf = If.data[tf];
            nf.push({
              key: {
                status: "valid",
                value: tf
              },
              value: ff._parse(new Pf(If, bf, If.path, tf)),
              alwaysSet: tf in If.data
            })
          }
        }
        return If.common.async ? Promise.resolve().then((async () => {
          const ff = [];
          for (const tf of nf) {
            const If = await tf.key,
              bf = await tf.value;
            ff.push({
              key: If,
              value: bf,
              alwaysSet: tf.alwaysSet
            })
          }
          return ff
        })).then((ff => Tf.mergeObjectSync(tf, ff))) : Tf.mergeObjectSync(tf, nf)
      }
      get shape() {
        return this._def.shape()
      }
      strict(ff) {
        return Vf.errToObj, new Jt({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== ff ? {
            errorMap: (tf, If) => {
              var bf, ef, Lf, nf;
              const Ef = null !== (Lf = null === (ef = (bf = this._def).errorMap) || void 0 === ef ? void 0 : ef.call(bf, tf, If).message) && void 0 !== Lf ? Lf : If.defaultError;
              return "unrecognized_keys" === tf.code ? {
                message: null !== (nf = Vf.errToObj(ff).message) && void 0 !== nf ? nf : Ef
              } : {
                message: Ef
              }
            }
          } : {}
        })
      }
      strip() {
        return new Jt({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new Jt({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(ff) {
        return new Jt({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...ff
          })
        })
      }
      merge(ff) {
        return new Jt({
          unknownKeys: ff._def.unknownKeys,
          catchall: ff._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...ff._def.shape()
          }),
          typeName: pt.ZodObject
        })
      }
      setKey(ff, tf) {
        return this.augment({
          [ff]: tf
        })
      }
      catchall(ff) {
        return new Jt({
          ...this._def,
          catchall: ff
        })
      }
      wz(ff) {
        const tf = {};
        return af.objectKeys(ff).forEach((If => {
          ff[If] && this.shape[If] && (tf[If] = this.shape[If])
        })), new Jt({
          ...this._def,
          shape: () => tf
        })
      }
      omit(ff) {
        const tf = {};
        return af.objectKeys(this.shape).forEach((If => {
          ff[If] || (tf[If] = this.shape[If])
        })), new Jt({
          ...this._def,
          shape: () => tf
        })
      }
      deepPartial() {
        return Ut(this)
      }
      partial(ff) {
        const tf = {};
        return af.objectKeys(this.shape).forEach((If => {
          const bf = this.shape[If];
          ff && !ff[If] ? tf[If] = bf : tf[If] = bf.optional()
        })), new Jt({
          ...this._def,
          shape: () => tf
        })
      }
      required(ff) {
        const tf = {};
        return af.objectKeys(this.shape).forEach((If => {
          if (ff && !ff[If]) tf[If] = this.shape[If];
          else {
            let ff = this.shape[If];
            for (; ff instanceof ht;) ff = ff._def.innerType;
            tf[If] = ff
          }
        })), new Jt({
          ...this._def,
          shape: () => tf
        })
      }
      keyof() {
        return jt(af.objectKeys(this.shape))
      }
    }
    Jt.create = (ff, tf) => new Jt({
      shape: () => ff,
      unknownKeys: "strip",
      catchall: ot.create(),
      typeName: pt.ZodObject,
      ...mf(tf)
    }), Jt.strictCreate = (ff, tf) => new Jt({
      shape: () => ff,
      unknownKeys: "strict",
      catchall: ot.create(),
      typeName: pt.ZodObject,
      ...mf(tf)
    }), Jt.lazycreate = (ff, tf) => new Jt({
      shape: ff,
      unknownKeys: "strip",
      catchall: ot.create(),
      typeName: pt.ZodObject,
      ...mf(tf)
    });
    class rt extends hf {
      _parse(ff) {
        const {
          ctx: tf
        } = this._processInputParams(ff), If = this._def.options;
        if (tf.common.async) return Promise.all(If.map((async ff => {
          const If = {
            ...tf,
            common: {
              ...tf.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await ff._parseAsync({
              data: tf.data,
              path: tf.path,
              parent: If
            }),
            ctx: If
          }
        }))).then((function(ff) {
          for (const tf of ff)
            if ("valid" === tf.result.status) return tf.result;
          for (const bf of ff)
            if ("bS" === bf.result.status) return tf.common.issues.push(...bf.ctx.common.issues), bf.result;
          const If = ff.map((ff => new of(ff.ctx.common.issues)));
          return rf(tf, {
            code: Xf.invalid_union,
            unionErrors: If
          }), Of
        }));
        {
          let ff;
          const bf = [];
          for (const Lf of If) {
            const If = {
                ...tf,
                common: {
                  ...tf.common,
                  issues: []
                },
                parent: null
              },
              ef = Lf._parseSync({
                data: tf.data,
                path: tf.path,
                parent: If
              });
            if ("valid" === ef.status) return ef;
            "bS" !== ef.status || ff || (ff = {
              result: ef,
              ctx: If
            }), If.common.issues.length && bf.push(If.common.issues)
          }
          if (ff) return tf.common.issues.push(...ff.ctx.common.issues), ff.result;
          const ef = bf.map((ff => new of(ff)));
          return rf(tf, {
            code: Xf.invalid_union,
            unionErrors: ef
          }), Of
        }
      }
      get options() {
        return this._def.options
      }
    }
    rt.create = (ff, tf) => new rt({
      options: ff,
      typeName: pt.ZodUnion,
      ...mf(tf)
    });
    const Tt = ff => ff instanceof St ? Tt(ff.schema) : ff instanceof mt ? Tt(ff.innerType()) : ff instanceof Vt ? [ff.value] : ff instanceof Rt ? ff.options : ff instanceof Pt ? af.objectValues(ff.enum) : ff instanceof Nt ? Tt(ff._def.innerType) : ff instanceof Dt ? [void 0] : ff instanceof zt ? [null] : ff instanceof ht ? [void 0, ...Tt(ff.unwrap())] : ff instanceof vt ? [null, ...Tt(ff.unwrap())] : ff instanceof it || ff instanceof Wt ? Tt(ff.unwrap()) : ff instanceof Gt ? Tt(ff._def.innerType) : [];
    class Ot extends hf {
      _parse(ff) {
        const {
          ctx: tf
        } = this._processInputParams(ff);
        if (tf.parsedType !== zf.object) return rf(tf, {
          code: Xf.invalid_type,
          expected: zf.object,
          received: tf.parsedType
        }), Of;
        const If = this.discriminator,
          bf = tf.data[If],
          ef = this.optionsMap.get(bf);
        return ef ? tf.common.async ? ef._parseAsync({
          data: tf.data,
          path: tf.path,
          parent: tf
        }) : ef._parseSync({
          data: tf.data,
          path: tf.path,
          parent: tf
        }) : (rf(tf, {
          code: Xf.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [If]
        }), Of)
      }
      get discriminator() {
        return this._def.discriminator
      }
      get options() {
        return this._def.options
      }
      get optionsMap() {
        return this._def.optionsMap
      }
      static create(ff, tf, If) {
        const bf = new Map;
        for (const ef of tf) {
          const tf = Tt(ef.shape[ff]);
          if (!tf.length) throw new Error(`A discriminator value for key \`${ff}\` could not be extracted from all schema options`);
          for (const If of tf) {
            if (bf.has(If)) throw new Error(`Discriminator property ${String(ff)} has duplicate value ${String(If)}`);
            bf.set(If, ef)
          }
        }
        return new Ot({
          typeName: pt.ZodDiscriminatedUnion,
          discriminator: ff,
          options: tf,
          optionsMap: bf,
          ...mf(If)
        })
      }
    }

    function kt(ff, tf) {
      const If = uf(ff),
        bf = uf(tf);
      if (ff === tf) return {
        valid: !0,
        data: ff
      };
      if (If === zf.object && bf === zf.object) {
        const If = af.objectKeys(tf),
          bf = af.objectKeys(ff).filter((ff => -1 !== If.indexOf(ff))),
          ef = {
            ...ff,
            ...tf
          };
        for (const Lf of bf) {
          const If = kt(ff[Lf], tf[Lf]);
          if (!If.valid) return {
            valid: !1
          };
          ef[Lf] = If.data
        }
        return {
          valid: !0,
          data: ef
        }
      }
      if (If === zf.array && bf === zf.array) {
        if (ff.length !== tf.length) return {
          valid: !1
        };
        const If = [];
        for (let bf = 0; bf < ff.length; bf++) {
          const ef = kt(ff[bf], tf[bf]);
          if (!ef.valid) return {
            valid: !1
          };
          If.push(ef.data)
        }
        return {
          valid: !0,
          data: If
        }
      }
      return If === zf.date && bf === zf.date && +ff === +tf ? {
        valid: !0,
        data: ff
      } : {
        valid: !1
      }
    }
    class Kt extends hf {
      _parse(ff) {
        const {
          status: tf,
          ctx: If
        } = this._processInputParams(ff), bf = (ff, bf) => {
          if (lf(ff) || lf(bf)) return Of;
          const ef = kt(ff.value, bf.value);
          return ef.valid ? ((Bf(ff) || Bf(bf)) && tf.bS(), {
            status: tf.value,
            value: ef.data
          }) : (rf(If, {
            code: Xf.invalid_intersection_types
          }), Of)
        };
        return If.common.async ? Promise.all([this._def.left._parseAsync({
          data: If.data,
          path: If.path,
          parent: If
        }), this._def.right._parseAsync({
          data: If.data,
          path: If.path,
          parent: If
        })]).then((ff => {
          let [tf, If] = ff;
          return bf(tf, If)
        })) : bf(this._def.left._parseSync({
          data: If.data,
          path: If.path,
          parent: If
        }), this._def.right._parseSync({
          data: If.data,
          path: If.path,
          parent: If
        }))
      }
    }
    Kt.create = (ff, tf, If) => new Kt({
      left: ff,
      right: tf,
      typeName: pt.ZodIntersection,
      ...mf(If)
    });
    class lt extends hf {
      _parse(ff) {
        const {
          status: tf,
          ctx: If
        } = this._processInputParams(ff);
        if (If.parsedType !== zf.array) return rf(If, {
          code: Xf.invalid_type,
          expected: zf.array,
          received: If.parsedType
        }), Of;
        if (If.data.length < this._def.items.length) return rf(If, {
          code: Xf.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), Of;
        !this._def.rest && If.data.length > this._def.items.length && (rf(If, {
          code: Xf.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), tf.bS());
        const bf = [...If.data].map(((ff, tf) => {
          const bf = this._def.items[tf] || this._def.rest;
          return bf ? bf._parse(new Pf(If, ff, If.path, tf)) : null
        })).filter((ff => !!ff));
        return If.common.async ? Promise.all(bf).then((ff => Tf.mergeArray(tf, ff))) : Tf.mergeArray(tf, bf)
      }
      get items() {
        return this._def.items
      }
      rest(ff) {
        return new lt({
          ...this._def,
          rest: ff
        })
      }
    }
    lt.create = (ff, tf) => {
      if (!Array.isArray(ff)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new lt({
        items: ff,
        typeName: pt.ZodTuple,
        rest: null,
        ...mf(tf)
      })
    };
    class Bt extends hf {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(ff) {
        const {
          status: tf,
          ctx: If
        } = this._processInputParams(ff);
        if (If.parsedType !== zf.object) return rf(If, {
          code: Xf.invalid_type,
          expected: zf.object,
          received: If.parsedType
        }), Of;
        const bf = [],
          ef = this._def.keyType,
          Lf = this._def.valueType;
        for (const nf in If.data) bf.push({
          key: ef._parse(new Pf(If, nf, If.path, nf)),
          value: Lf._parse(new Pf(If, If.data[nf], If.path, nf)),
          alwaysSet: nf in If.data
        });
        return If.common.async ? Tf.mergeObjectAsync(tf, bf) : Tf.mergeObjectSync(tf, bf)
      }
      get element() {
        return this._def.valueType
      }
      static create(ff, tf, If) {
        return new Bt(tf instanceof hf ? {
          keyType: ff,
          valueType: tf,
          typeName: pt.ZodRecord,
          ...mf(If)
        } : {
          keyType: et.create(),
          valueType: ff,
          typeName: pt.ZodRecord,
          ...mf(tf)
        })
      }
    }
    class Qt extends hf {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(ff) {
        const {
          status: tf,
          ctx: If
        } = this._processInputParams(ff);
        if (If.parsedType !== zf.map) return rf(If, {
          code: Xf.invalid_type,
          expected: zf.map,
          received: If.parsedType
        }), Of;
        const bf = this._def.keyType,
          ef = this._def.valueType,
          Lf = [...If.data.entries()].map(((ff, tf) => {
            let [Lf, nf] = ff;
            return {
              key: bf._parse(new Pf(If, Lf, If.path, [tf, "key"])),
              value: ef._parse(new Pf(If, nf, If.path, [tf, "value"]))
            }
          }));
        if (If.common.async) {
          const ff = new Map;
          return Promise.resolve().then((async () => {
            for (const If of Lf) {
              const bf = await If.key,
                ef = await If.value;
              if ("aborted" === bf.status || "aborted" === ef.status) return Of;
              "bS" !== bf.status && "bS" !== ef.status || tf.bS(), ff.set(bf.value, ef.value)
            }
            return {
              status: tf.value,
              value: ff
            }
          }))
        } {
          const ff = new Map;
          for (const If of Lf) {
            const bf = If.key,
              ef = If.value;
            if ("aborted" === bf.status || "aborted" === ef.status) return Of;
            "bS" !== bf.status && "bS" !== ef.status || tf.bS(), ff.set(bf.value, ef.value)
          }
          return {
            status: tf.value,
            value: ff
          }
        }
      }
    }
    Qt.create = (ff, tf, If) => new Qt({
      valueType: tf,
      keyType: ff,
      typeName: pt.ZodMap,
      ...mf(If)
    });
    class Yt extends hf {
      _parse(ff) {
        const {
          status: tf,
          ctx: If
        } = this._processInputParams(ff);
        if (If.parsedType !== zf.set) return rf(If, {
          code: Xf.invalid_type,
          expected: zf.set,
          received: If.parsedType
        }), Of;
        const bf = this._def;
        null !== bf.minSize && If.data.size < bf.minSize.value && (rf(If, {
          code: Xf.too_small,
          minimum: bf.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: bf.minSize.message
        }), tf.bS()), null !== bf.maxSize && If.data.size > bf.maxSize.value && (rf(If, {
          code: Xf.too_big,
          maximum: bf.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: bf.maxSize.message
        }), tf.bS());
        const ef = this._def.valueType;

        function Lf(ff) {
          const If = new Set;
          for (const bf of ff) {
            if ("aborted" === bf.status) return Of;
            "bS" === bf.status && tf.bS(), If.add(bf.value)
          }
          return {
            status: tf.value,
            value: If
          }
        }
        const nf = [...If.data.values()].map(((ff, tf) => ef._parse(new Pf(If, ff, If.path, tf))));
        return If.common.async ? Promise.all(nf).then((ff => Lf(ff))) : Lf(nf)
      }
      min(ff, tf) {
        return new Yt({
          ...this._def,
          minSize: {
            value: ff,
            message: Vf.toString(tf)
          }
        })
      }
      max(ff, tf) {
        return new Yt({
          ...this._def,
          maxSize: {
            value: ff,
            message: Vf.toString(tf)
          }
        })
      }
      size(ff, tf) {
        return this.min(ff, tf).max(ff, tf)
      }
      nonempty(ff) {
        return this.min(1, ff)
      }
    }
    Yt.create = (ff, tf) => new Yt({
      valueType: ff,
      minSize: null,
      maxSize: null,
      typeName: pt.ZodSet,
      ...mf(tf)
    });
    class At extends hf {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(ff) {
        const {
          ctx: tf
        } = this._processInputParams(ff);
        if (tf.parsedType !== zf.function) return rf(tf, {
          code: Xf.invalid_type,
          expected: zf.function,
          received: tf.parsedType
        }), Of;

        function If(ff, If) {
          return Jf({
            data: ff,
            path: tf.path,
            errorMaps: [tf.common.contextualErrorMap, tf.schemaErrorMap, Uf(), Cf].filter((ff => !!ff)),
            issueData: {
              code: Xf.invalid_arguments,
              argumentsError: If
            }
          })
        }

        function bf(ff, If) {
          return Jf({
            data: ff,
            path: tf.path,
            errorMaps: [tf.common.contextualErrorMap, tf.schemaErrorMap, Uf(), Cf].filter((ff => !!ff)),
            issueData: {
              code: Xf.invalid_return_type,
              returnTypeError: If
            }
          })
        }
        const ef = {
            errorMap: tf.common.contextualErrorMap
          },
          Lf = tf.data;
        if (this._def.returns instanceof yt) {
          const ff = this;
          return Kf((async function() {
            for (var tf = arguments.length, nf = new Array(tf), Ef = 0; Ef < tf; Ef++) nf[Ef] = arguments[Ef];
            const af = new of([]),
              df = await ff._def.args.parseAsync(nf, ef).catch((ff => {
                throw af.addIssue(If(nf, ff)), af
              })),
              sf = await Reflect.apply(Lf, this, df);
            return await ff._def.returns._def.type.parseAsync(sf, ef).catch((ff => {
              throw af.addIssue(bf(sf, ff)), af
            }))
          }))
        } {
          const ff = this;
          return Kf((function() {
            for (var tf = arguments.length, nf = new Array(tf), Ef = 0; Ef < tf; Ef++) nf[Ef] = arguments[Ef];
            const af = ff._def.args.safeParse(nf, ef);
            if (!af.success) throw new of([If(nf, af.error)]);
            const df = Reflect.apply(Lf, this, af.data),
              sf = ff._def.returns.safeParse(df, ef);
            if (!sf.success) throw new of([bf(df, sf.error)]);
            return sf.data
          }))
        }
      }
      parameters() {
        return this._def.args
      }
      returnType() {
        return this._def.returns
      }
      args() {
        for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
        return new At({
          ...this._def,
          args: lt.create(tf).rest(Xt.create())
        })
      }
      returns(ff) {
        return new At({
          ...this._def,
          returns: ff
        })
      }
      implement(ff) {
        return this.parse(ff)
      }
      strictImplement(ff) {
        return this.parse(ff)
      }
      static create(ff, tf, If) {
        return new At({
          args: ff || lt.create([]).rest(Xt.create()),
          returns: tf || Xt.create(),
          typeName: pt.ZodFunction,
          ...mf(If)
        })
      }
    }
    class St extends hf {
      get schema() {
        return this._def.getter()
      }
      _parse(ff) {
        const {
          ctx: tf
        } = this._processInputParams(ff);
        return this._def.getter()._parse({
          data: tf.data,
          path: tf.path,
          parent: tf
        })
      }
    }
    St.create = (ff, tf) => new St({
      getter: ff,
      typeName: pt.ZodLazy,
      ...mf(tf)
    });
    class Vt extends hf {
      _parse(ff) {
        if (ff.data !== this._def.value) {
          const tf = this._getOrReturnCtx(ff);
          return rf(tf, {
            received: tf.data,
            code: Xf.invalid_literal,
            expected: this._def.value
          }), Of
        }
        return {
          status: "valid",
          value: ff.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function jt(ff, tf) {
      return new Rt({
        values: ff,
        typeName: pt.ZodEnum,
        ...mf(tf)
      })
    }
    Vt.create = (ff, tf) => new Vt({
      value: ff,
      typeName: pt.ZodLiteral,
      ...mf(tf)
    });
    class Rt extends hf {
      constructor() {
        super(...arguments), jf.set(this, void 0)
      }
      _parse(ff) {
        if ("string" !== typeof ff.data) {
          const tf = this._getOrReturnCtx(ff),
            If = this._def.values;
          return rf(tf, {
            expected: af.joinValues(If),
            received: tf.parsedType,
            code: Xf.invalid_type
          }), Of
        }
        if (Af(this, jf) || Sf(this, jf, new Set(this._def.values)), !Af(this, jf).has(ff.data)) {
          const tf = this._getOrReturnCtx(ff),
            If = this._def.values;
          return rf(tf, {
            received: tf.data,
            code: Xf.invalid_enum_value,
            options: If
          }), Of
        }
        return Kf(ff.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const ff = {};
        for (const tf of this._def.values) ff[tf] = tf;
        return ff
      }
      get Values() {
        const ff = {};
        for (const tf of this._def.values) ff[tf] = tf;
        return ff
      }
      get Enum() {
        const ff = {};
        for (const tf of this._def.values) ff[tf] = tf;
        return ff
      }
      extract(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return Rt.create(ff, {
          ...this._def,
          ...tf
        })
      }
      exclude(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return Rt.create(this.options.filter((tf => !ff.includes(tf))), {
          ...this._def,
          ...tf
        })
      }
    }
    jf = new WeakMap, Rt.create = jt;
    class Pt extends hf {
      constructor() {
        super(...arguments), Rf.set(this, void 0)
      }
      _parse(ff) {
        const tf = af.getValidEnumValues(this._def.values),
          If = this._getOrReturnCtx(ff);
        if (If.parsedType !== zf.string && If.parsedType !== zf.number) {
          const ff = af.objectValues(tf);
          return rf(If, {
            expected: af.joinValues(ff),
            received: If.parsedType,
            code: Xf.invalid_type
          }), Of
        }
        if (Af(this, Rf) || Sf(this, Rf, new Set(af.getValidEnumValues(this._def.values))), !Af(this, Rf).has(ff.data)) {
          const ff = af.objectValues(tf);
          return rf(If, {
            received: If.data,
            code: Xf.invalid_enum_value,
            options: ff
          }), Of
        }
        return Kf(ff.data)
      }
      get enum() {
        return this._def.values
      }
    }
    Rf = new WeakMap, Pt.create = (ff, tf) => new Pt({
      values: ff,
      typeName: pt.ZodNativeEnum,
      ...mf(tf)
    });
    class yt extends hf {
      unwrap() {
        return this._def.type
      }
      _parse(ff) {
        const {
          ctx: tf
        } = this._processInputParams(ff);
        if (tf.parsedType !== zf.promise && !1 === tf.common.async) return rf(tf, {
          code: Xf.invalid_type,
          expected: zf.promise,
          received: tf.parsedType
        }), Of;
        const If = tf.parsedType === zf.promise ? tf.data : Promise.resolve(tf.data);
        return Kf(If.then((ff => this._def.type.parseAsync(ff, {
          path: tf.path,
          errorMap: tf.common.contextualErrorMap
        }))))
      }
    }
    yt.create = (ff, tf) => new yt({
      type: ff,
      typeName: pt.ZodPromise,
      ...mf(tf)
    });
    class mt extends hf {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === pt.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(ff) {
        const {
          status: tf,
          ctx: If
        } = this._processInputParams(ff), bf = this._def.effect || null, ef = {
          addIssue: ff => {
            rf(If, ff), ff.fatal ? tf.abort() : tf.bS()
          },
          get path() {
            return If.path
          }
        };
        if (ef.addIssue = ef.addIssue.bind(ef), "preprocess" === bf.type) {
          const ff = bf.transform(If.data, ef);
          if (If.common.async) return Promise.resolve(ff).then((async ff => {
            if ("aborted" === tf.value) return Of;
            const bf = await this._def.schema._parseAsync({
              data: ff,
              path: If.path,
              parent: If
            });
            return "aborted" === bf.status ? Of : "bS" === bf.status || "bS" === tf.value ? kf(bf.value) : bf
          }));
          {
            if ("aborted" === tf.value) return Of;
            const bf = this._def.schema._parseSync({
              data: ff,
              path: If.path,
              parent: If
            });
            return "aborted" === bf.status ? Of : "bS" === bf.status || "bS" === tf.value ? kf(bf.value) : bf
          }
        }
        if ("refinement" === bf.type) {
          const ff = ff => {
            const tf = bf.refinement(ff, ef);
            if (If.common.async) return Promise.resolve(tf);
            if (tf instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return ff
          };
          if (!1 === If.common.async) {
            const bf = this._def.schema._parseSync({
              data: If.data,
              path: If.path,
              parent: If
            });
            return "aborted" === bf.status ? Of : ("bS" === bf.status && tf.bS(), ff(bf.value), {
              status: tf.value,
              value: bf.value
            })
          }
          return this._def.schema._parseAsync({
            data: If.data,
            path: If.path,
            parent: If
          }).then((If => "aborted" === If.status ? Of : ("bS" === If.status && tf.bS(), ff(If.value).then((() => ({
            status: tf.value,
            value: If.value
          }))))))
        }
        if ("transform" === bf.type) {
          if (!1 === If.common.async) {
            const ff = this._def.schema._parseSync({
              data: If.data,
              path: If.path,
              parent: If
            });
            if (!Qf(ff)) return ff;
            const Lf = bf.transform(ff.value, ef);
            if (Lf instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: tf.value,
              value: Lf
            }
          }
          return this._def.schema._parseAsync({
            data: If.data,
            path: If.path,
            parent: If
          }).then((ff => Qf(ff) ? Promise.resolve(bf.transform(ff.value, ef)).then((ff => ({
            status: tf.value,
            value: ff
          }))) : ff))
        }
        af.assertNever(bf)
      }
    }
    mt.create = (ff, tf, If) => new mt({
      schema: ff,
      typeName: pt.ZodEffects,
      effect: tf,
      ...mf(If)
    }), mt.createWithPreprocess = (ff, tf, If) => new mt({
      schema: tf,
      effect: {
        type: "preprocess",
        transform: ff
      },
      typeName: pt.ZodEffects,
      ...mf(If)
    });
    class ht extends hf {
      _parse(ff) {
        return this._getType(ff) === zf.undefined ? Kf(void 0) : this._def.innerType._parse(ff)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    ht.create = (ff, tf) => new ht({
      innerType: ff,
      typeName: pt.ZodOptional,
      ...mf(tf)
    });
    class vt extends hf {
      _parse(ff) {
        return this._getType(ff) === zf.null ? Kf(null) : this._def.innerType._parse(ff)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    vt.create = (ff, tf) => new vt({
      innerType: ff,
      typeName: pt.ZodNullable,
      ...mf(tf)
    });
    class Nt extends hf {
      _parse(ff) {
        const {
          ctx: tf
        } = this._processInputParams(ff);
        let If = tf.data;
        return tf.parsedType === zf.undefined && (If = this._def.defaultValue()), this._def.innerType._parse({
          data: If,
          path: tf.path,
          parent: tf
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    Nt.create = (ff, tf) => new Nt({
      innerType: ff,
      typeName: pt.ZodDefault,
      defaultValue: "function" === typeof tf.default ? tf.default : () => tf.default,
      ...mf(tf)
    });
    class Gt extends hf {
      _parse(ff) {
        const {
          ctx: tf
        } = this._processInputParams(ff), If = {
          ...tf,
          common: {
            ...tf.common,
            issues: []
          }
        }, bf = this._def.innerType._parse({
          data: If.data,
          path: If.path,
          parent: {
            ...If
          }
        });
        return Yf(bf) ? bf.then((ff => ({
          status: "valid",
          value: "valid" === ff.status ? ff.value : this._def.catchValue({
            get error() {
              return new of(If.common.issues)
            },
            input: If.data
          })
        }))) : {
          status: "valid",
          value: "valid" === bf.status ? bf.value : this._def.catchValue({
            get error() {
              return new of(If.common.issues)
            },
            input: If.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    Gt.create = (ff, tf) => new Gt({
      innerType: ff,
      typeName: pt.ZodCatch,
      catchValue: "function" === typeof tf.catch ? tf.catch : () => tf.catch,
      ...mf(tf)
    });
    class Zt extends hf {
      _parse(ff) {
        if (this._getType(ff) !== zf.nan) {
          const tf = this._getOrReturnCtx(ff);
          return rf(tf, {
            code: Xf.invalid_type,
            expected: zf.nan,
            received: tf.parsedType
          }), Of
        }
        return {
          status: "valid",
          value: ff.data
        }
      }
    }
    Zt.create = ff => new Zt({
      typeName: pt.ZodNaN,
      ...mf(ff)
    });
    const xt = Symbol("zod_brand");
    class it extends hf {
      _parse(ff) {
        const {
          ctx: tf
        } = this._processInputParams(ff), If = tf.data;
        return this._def.type._parse({
          data: If,
          path: tf.path,
          parent: tf
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class Mt extends hf {
      _parse(ff) {
        const {
          status: tf,
          ctx: If
        } = this._processInputParams(ff);
        if (If.common.async) {
          return (async () => {
            const ff = await this._def.in._parseAsync({
              data: If.data,
              path: If.path,
              parent: If
            });
            return "aborted" === ff.status ? Of : "bS" === ff.status ? (tf.bS(), kf(ff.value)) : this._def.out._parseAsync({
              data: ff.value,
              path: If.path,
              parent: If
            })
          })()
        } {
          const ff = this._def.in._parseSync({
            data: If.data,
            path: If.path,
            parent: If
          });
          return "aborted" === ff.status ? Of : "bS" === ff.status ? (tf.bS(), {
            status: "bS",
            value: ff.value
          }) : this._def.out._parseSync({
            data: ff.value,
            path: If.path,
            parent: If
          })
        }
      }
      static create(ff, tf) {
        return new Mt({
          in: ff,
          out: tf,
          typeName: pt.ZodPipeline
        })
      }
    }
    class Wt extends hf {
      _parse(ff) {
        const tf = this._def.innerType._parse(ff),
          If = ff => (Qf(ff) && (ff.value = Object.freeze(ff.value)), ff);
        return Yf(tf) ? tf.then((ff => If(ff))) : If(tf)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function qt(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        If = arguments.length > 2 ? arguments[2] : void 0;
      return ff ? ut.create().superRefine(((bf, ef) => {
        var Lf, nf;
        if (!ff(bf)) {
          const ff = "function" === typeof tf ? tf(bf) : "string" === typeof tf ? {
              message: tf
            } : tf,
            Ef = null === (nf = null !== (Lf = ff.fatal) && void 0 !== Lf ? Lf : If) || void 0 === nf || nf,
            af = "string" === typeof ff ? {
              message: ff
            } : ff;
          ef.addIssue({
            code: "custom",
            ...af,
            fatal: Ef
          })
        }
      })) : ut.create()
    }
    Wt.create = (ff, tf) => new Wt({
      innerType: ff,
      typeName: pt.ZodReadonly,
      ...mf(tf)
    });
    const gt = {
      object: Jt.lazycreate
    };
    var pt;
    ! function(ff) {
      ff.ZodString = "ZodString", ff.ZodNumber = "ZodNumber", ff.ZodNaN = "ZodNaN", ff.ZodBigInt = "ZodBigInt", ff.ZodBoolean = "ZodBoolean", ff.ZodDate = "ZodDate", ff.ZodSymbol = "ZodSymbol", ff.ZodUndefined = "ZodUndefined", ff.ZodNull = "ZodNull", ff.ZodAny = "ZodAny", ff.ZodUnknown = "ZodUnknown", ff.ZodNever = "ZodNever", ff.ZodVoid = "ZodVoid", ff.ZodArray = "ZodArray", ff.ZodObject = "ZodObject", ff.ZodUnion = "ZodUnion", ff.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", ff.ZodIntersection = "ZodIntersection", ff.ZodTuple = "ZodTuple", ff.ZodRecord = "ZodRecord", ff.ZodMap = "ZodMap", ff.ZodSet = "ZodSet", ff.ZodFunction = "ZodFunction", ff.ZodLazy = "ZodLazy", ff.ZodLiteral = "ZodLiteral", ff.ZodEnum = "ZodEnum", ff.ZodEffects = "ZodEffects", ff.ZodNativeEnum = "ZodNativeEnum", ff.ZodOptional = "ZodOptional", ff.ZodNullable = "ZodNullable", ff.ZodDefault = "ZodDefault", ff.ZodCatch = "ZodCatch", ff.ZodPromise = "ZodPromise", ff.ZodBranded = "ZodBranded", ff.ZodPipeline = "ZodPipeline", ff.ZodReadonly = "ZodReadonly"
    }(pt || (pt = {}));
    const Ft = et.create,
      Ht = nt.create,
      fI = Zt.create,
      tI = Et.create,
      II = dt.create,
      bI = ct.create,
      eI = st.create,
      LI = Dt.create,
      nI = zt.create,
      EI = ut.create,
      aI = Xt.create,
      dI = ot.create,
      cI = Ct.create,
      sI = wt.create,
      DI = Jt.create,
      zI = Jt.strictCreate,
      uI = rt.create,
      XI = Ot.create,
      oI = Kt.create,
      CI = lt.create,
      wI = Bt.create,
      UI = Qt.create,
      JI = Yt.create,
      rI = At.create,
      TI = St.create,
      OI = Vt.create,
      kI = Rt.create,
      KI = Pt.create,
      lI = yt.create,
      BI = mt.create,
      QI = ht.create,
      YI = vt.create,
      AI = mt.createWithPreprocess,
      SI = Mt.create,
      VI = {
        string: ff => et.create({
          ...ff,
          coerce: !0
        }),
        number: ff => nt.create({
          ...ff,
          coerce: !0
        }),
        boolean: ff => dt.create({
          ...ff,
          coerce: !0
        }),
        bigint: ff => Et.create({
          ...ff,
          coerce: !0
        }),
        date: ff => ct.create({
          ...ff,
          coerce: !0
        })
      },
      jI = Of;
    var RI, PI = Object.freeze({
        __proto__: null,
        defaultErrorMap: Cf,
        setErrorMap: function(ff) {
          wf = ff
        },
        getErrorMap: Uf,
        makeIssue: Jf,
        EMPTY_PATH: [],
        addIssueToContext: rf,
        ParseStatus: Tf,
        INVALID: Of,
        DIRTY: kf,
        OK: Kf,
        isAborted: lf,
        isDirty: Bf,
        isValid: Qf,
        isAsync: Yf,
        get util() {
          return af
        },
        get objectUtil() {
          return df
        },
        ZodParsedType: zf,
        getParsedType: uf,
        ZodType: hf,
        datetimeRegex: It,
        ZodString: et,
        ZodNumber: nt,
        ZodBigInt: Et,
        ZodBoolean: dt,
        ZodDate: ct,
        ZodSymbol: st,
        ZodUndefined: Dt,
        ZodNull: zt,
        ZodAny: ut,
        ZodUnknown: Xt,
        ZodNever: ot,
        ZodVoid: Ct,
        ZodArray: wt,
        ZodObject: Jt,
        ZodUnion: rt,
        ZodDiscriminatedUnion: Ot,
        ZodIntersection: Kt,
        ZodTuple: lt,
        ZodRecord: Bt,
        ZodMap: Qt,
        ZodSet: Yt,
        ZodFunction: At,
        ZodLazy: St,
        ZodLiteral: Vt,
        ZodEnum: Rt,
        ZodNativeEnum: Pt,
        ZodPromise: yt,
        ZodEffects: mt,
        ZodTransformer: mt,
        ZodOptional: ht,
        ZodNullable: vt,
        ZodDefault: Nt,
        ZodCatch: Gt,
        ZodNaN: Zt,
        BRAND: xt,
        ZodBranded: it,
        ZodPipeline: Mt,
        ZodReadonly: Wt,
        custom: qt,
        Schema: hf,
        ZodSchema: hf,
        late: gt,
        get ZodFirstPartyTypeKind() {
          return pt
        },
        coerce: VI,
        any: EI,
        array: sI,
        bigint: tI,
        boolean: II,
        date: bI,
        discriminatedUnion: XI,
        effect: BI,
        enum: kI,
        function: rI,
        instanceof: function(ff) {
          return qt((tf => tf instanceof ff), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${ff.name}`
          })
        },
        intersection: oI,
        lazy: TI,
        literal: OI,
        map: UI,
        nan: fI,
        nativeEnum: KI,
        never: dI,
        null: nI,
        nullable: YI,
        number: Ht,
        object: DI,
        oboolean: () => II().optional(),
        onumber: () => Ht().optional(),
        optional: QI,
        ostring: () => Ft().optional(),
        pipeline: SI,
        preprocess: AI,
        promise: lI,
        record: wI,
        set: JI,
        strictObject: zI,
        string: Ft,
        symbol: eI,
        transformer: BI,
        tuple: CI,
        undefined: LI,
        union: uI,
        unknown: aI,
        void: cI,
        NEVER: jI,
        ZodIssueCode: Xf,
        quotelessJson: ff => JSON.stringify(ff, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: of
      }),
      yI = {
        exports: {}
      };
    var mI = (RI || (RI = 1, function(ff) {
        var tf = function(ff) {
          var If = 1e7,
            bf = 9007199254740992,
            ef = zf(bf),
            Lf = "0123456789abcdefghijklmnopqrstuvwxyz",
            nf = "function" === typeof BigInt;

          function Ef(ff, tf, If, bf) {
            return "undefined" === typeof ff ? Ef[0] : "undefined" === typeof tf || 10 === +tf && !If ? Hf(ff) : Wf(ff, tf, If, bf)
          }

          function af(ff, tf) {
            this.value = ff, this.sign = tf, this.isSmall = !1
          }

          function df(ff) {
            this.value = ff, this.sign = ff < 0, this.isSmall = !0
          }

          function sf(ff) {
            this.value = ff
          }

          function Df(ff) {
            return -bf < ff && ff < bf
          }

          function zf(ff) {
            return ff < 1e7 ? [ff] : ff < 1e14 ? [ff % 1e7, Math.floor(ff / 1e7)] : [ff % 1e7, Math.floor(ff / 1e7) % 1e7, Math.floor(ff / 1e14)]
          }

          function uf(ff) {
            Xf(ff);
            var tf = ff.length;
            if (tf < 4 && Sf(ff, ef) < 0) switch (tf) {
              case 0:
                return 0;
              case 1:
                return ff[0];
              case 2:
                return ff[0] + ff[1] * If;
              default:
                return ff[0] + (ff[1] + ff[2] * If) * If
            }
            return ff
          }

          function Xf(ff) {
            for (var tf = ff.length; 0 === ff[--tf];);
            ff.length = tf + 1
          }

          function of(ff) {
            for (var tf = new Array(ff), If = -1; ++If < ff;) tf[If] = 0;
            return tf
          }

          function Cf(ff) {
            return ff > 0 ? Math.floor(ff) : Math.ceil(ff)
          }

          function wf(ff, tf) {
            var bf, ef, Lf = ff.length,
              nf = tf.length,
              Ef = new Array(Lf),
              af = 0,
              df = If;
            for (ef = 0; ef < nf; ef++) af = (bf = ff[ef] + tf[ef] + af) >= df ? 1 : 0, Ef[ef] = bf - af * df;
            for (; ef < Lf;) af = (bf = ff[ef] + af) === df ? 1 : 0, Ef[ef++] = bf - af * df;
            return af > 0 && Ef.push(af), Ef
          }

          function Uf(ff, tf) {
            return ff.length >= tf.length ? wf(ff, tf) : wf(tf, ff)
          }

          function Jf(ff, tf) {
            var bf, ef, Lf = ff.length,
              nf = new Array(Lf),
              Ef = If;
            for (ef = 0; ef < Lf; ef++) bf = ff[ef] - Ef + tf, tf = Math.floor(bf / Ef), nf[ef] = bf - tf * Ef, tf += 1;
            for (; tf > 0;) nf[ef++] = tf % Ef, tf = Math.floor(tf / Ef);
            return nf
          }

          function rf(ff, tf) {
            var bf, ef, Lf = ff.length,
              nf = tf.length,
              Ef = new Array(Lf),
              af = 0,
              df = If;
            for (bf = 0; bf < nf; bf++)(ef = ff[bf] - af - tf[bf]) < 0 ? (ef += df, af = 1) : af = 0, Ef[bf] = ef;
            for (bf = nf; bf < Lf; bf++) {
              if (!((ef = ff[bf] - af) < 0)) {
                Ef[bf++] = ef;
                break
              }
              ef += df, Ef[bf] = ef
            }
            for (; bf < Lf; bf++) Ef[bf] = ff[bf];
            return Xf(Ef), Ef
          }

          function Tf(ff, tf, bf) {
            var ef, Lf, nf = ff.length,
              Ef = new Array(nf),
              sf = -tf,
              Df = If;
            for (ef = 0; ef < nf; ef++) Lf = ff[ef] + sf, sf = Math.floor(Lf / Df), Lf %= Df, Ef[ef] = Lf < 0 ? Lf + Df : Lf;
            return "number" === typeof(Ef = uf(Ef)) ? (bf && (Ef = -Ef), new df(Ef)) : new af(Ef, bf)
          }

          function Of(ff, tf) {
            var bf, ef, Lf, nf, Ef = ff.length,
              af = tf.length,
              df = of(Ef + af),
              sf = If;
            for (Lf = 0; Lf < Ef; ++Lf) {
              nf = ff[Lf];
              for (var Df = 0; Df < af; ++Df) bf = nf * tf[Df] + df[Lf + Df], ef = Math.floor(bf / sf), df[Lf + Df] = bf - ef * sf, df[Lf + Df + 1] += ef
            }
            return Xf(df), df
          }

          function kf(ff, tf) {
            var bf, ef, Lf = ff.length,
              nf = new Array(Lf),
              Ef = If,
              af = 0;
            for (ef = 0; ef < Lf; ef++) bf = ff[ef] * tf + af, af = Math.floor(bf / Ef), nf[ef] = bf - af * Ef;
            for (; af > 0;) nf[ef++] = af % Ef, af = Math.floor(af / Ef);
            return nf
          }

          function Kf(ff, tf) {
            for (var If = []; tf-- > 0;) If.push(0);
            return If.concat(ff)
          }

          function lf(ff, tf) {
            var If = Math.max(ff.length, tf.length);
            if (If <= 30) return Of(ff, tf);
            If = Math.ceil(If / 2);
            var bf = ff.slice(If),
              ef = ff.slice(0, If),
              Lf = tf.slice(If),
              nf = tf.slice(0, If),
              Ef = lf(ef, nf),
              af = lf(bf, Lf),
              df = lf(Uf(ef, bf), Uf(nf, Lf)),
              sf = Uf(Uf(Ef, Kf(rf(rf(df, Ef), af), If)), Kf(af, 2 * If));
            return Xf(sf), sf
          }

          function Bf(ff, tf, bf) {
            return new af(ff < If ? kf(tf, ff) : Of(tf, zf(ff)), bf)
          }

          function Qf(ff) {
            var tf, bf, ef, Lf, nf = ff.length,
              Ef = of(nf + nf),
              af = If;
            for (ef = 0; ef < nf; ef++) {
              bf = 0 - (Lf = ff[ef]) * Lf;
              for (var df = ef; df < nf; df++) tf = Lf * ff[df] * 2 + Ef[ef + df] + bf, bf = Math.floor(tf / af), Ef[ef + df] = tf - bf * af;
              Ef[ef + nf] = bf
            }
            return Xf(Ef), Ef
          }

          function Yf(ff, tf) {
            var bf, ef, Lf, nf, Ef = ff.length,
              af = of(Ef),
              df = If;
            for (Lf = 0, bf = Ef - 1; bf >= 0; --bf) Lf = (nf = Lf * df + ff[bf]) - (ef = Cf(nf / tf)) * tf, af[bf] = 0 | ef;
            return [af, 0 | Lf]
          }

          function Af(ff, tf) {
            var bf, ef = Hf(tf);
            if (nf) return [new sf(ff.value / ef.value), new sf(ff.value % ef.value)];
            var Lf, Df = ff.value,
              wf = ef.value;
            if (0 === wf) throw new Error("Cannot divide by zero");
            if (ff.isSmall) return ef.isSmall ? [new df(Cf(Df / wf)), new df(Df % wf)] : [Ef[0], ff];
            if (ef.isSmall) {
              if (1 === wf) return [ff, Ef[0]];
              if (-1 == wf) return [ff.MD(), Ef[0]];
              var Uf = Math.abs(wf);
              if (Uf < If) {
                Lf = uf((bf = Yf(Df, Uf))[0]);
                var Jf = bf[1];
                return ff.sign && (Jf = -Jf), "number" === typeof Lf ? (ff.sign !== ef.sign && (Lf = -Lf), [new df(Lf), new df(Jf)]) : [new af(Lf, ff.sign !== ef.sign), new df(Jf)]
              }
              wf = zf(Uf)
            }
            var Tf = Sf(Df, wf);
            if (-1 === Tf) return [Ef[0], ff];
            if (0 === Tf) return [Ef[ff.sign === ef.sign ? 1 : -1], Ef[0]];
            bf = Df.length + wf.length <= 200 ? function(ff, tf) {
              var bf, ef, Lf, nf, Ef, af, df, sf = ff.length,
                Df = tf.length,
                zf = If,
                Xf = of(tf.length),
                Cf = tf[Df - 1],
                wf = Math.ceil(zf / (2 * Cf)),
                Uf = kf(ff, wf),
                Jf = kf(tf, wf);
              for (Uf.length <= sf && Uf.push(0), Jf.push(0), Cf = Jf[Df - 1], ef = sf - Df; ef >= 0; ef--) {
                for (bf = zf - 1, Uf[ef + Df] !== Cf && (bf = Math.floor((Uf[ef + Df] * zf + Uf[ef + Df - 1]) / Cf)), Lf = 0, nf = 0, af = Jf.length, Ef = 0; Ef < af; Ef++) Lf += bf * Jf[Ef], df = Math.floor(Lf / zf), nf += Uf[ef + Ef] - (Lf - df * zf), Lf = df, nf < 0 ? (Uf[ef + Ef] = nf + zf, nf = -1) : (Uf[ef + Ef] = nf, nf = 0);
                for (; 0 !== nf;) {
                  for (bf -= 1, Lf = 0, Ef = 0; Ef < af; Ef++)(Lf += Uf[ef + Ef] - zf + Jf[Ef]) < 0 ? (Uf[ef + Ef] = Lf + zf, Lf = 0) : (Uf[ef + Ef] = Lf, Lf = 1);
                  nf += Lf
                }
                Xf[ef] = bf
              }
              return Uf = Yf(Uf, wf)[0], [uf(Xf), uf(Uf)]
            }(Df, wf) : function(ff, tf) {
              for (var bf, ef, Lf, nf, Ef, af = ff.length, df = tf.length, sf = [], Df = [], zf = If; af;)
                if (Df.unshift(ff[--af]), Xf(Df), Sf(Df, tf) < 0) sf.push(0);
                else {
                  Lf = Df[(ef = Df.length) - 1] * zf + Df[ef - 2], nf = tf[df - 1] * zf + tf[df - 2], ef > df && (Lf = (Lf + 1) * zf), bf = Math.ceil(Lf / nf);
                  do {
                    if (Sf(Ef = kf(tf, bf), Df) <= 0) break;
                    bf--
                  } while (bf);
                  sf.push(bf), Df = rf(Df, Ef)
                } return sf.reverse(), [uf(sf), uf(Df)]
            }(Df, wf), Lf = bf[0];
            var Of = ff.sign !== ef.sign,
              Kf = bf[1],
              lf = ff.sign;
            return "number" === typeof Lf ? (Of && (Lf = -Lf), Lf = new df(Lf)) : Lf = new af(Lf, Of), "number" === typeof Kf ? (lf && (Kf = -Kf), Kf = new df(Kf)) : Kf = new af(Kf, lf), [Lf, Kf]
          }

          function Sf(ff, tf) {
            if (ff.length !== tf.length) return ff.length > tf.length ? 1 : -1;
            for (var If = ff.length - 1; If >= 0; If--)
              if (ff[If] !== tf[If]) return ff[If] > tf[If] ? 1 : -1;
            return 0
          }

          function Vf(ff) {
            var tf = ff.abs();
            return !tf.isUnit() && (!!(tf.equals(2) || tf.equals(3) || tf.equals(5)) || !(tf.isEven() || tf.isDivisibleBy(3) || tf.isDivisibleBy(5)) && (!!tf.lesser(49) || void 0))
          }

          function jf(ff, If) {
            for (var bf, ef, Lf, nf = ff.prev(), Ef = nf, af = 0; Ef.isEven();) Ef = Ef.divide(2), af++;
            ff: for (ef = 0; ef < If.length; ef++)
              if (!ff.lesser(If[ef]) && !(Lf = tf(If[ef]).modPow(Ef, ff)).isUnit() && !Lf.equals(nf)) {
                for (bf = af - 1; 0 != bf; bf--) {
                  if ((Lf = Lf.square().mod(ff)).isUnit()) return !1;
                  if (Lf.equals(nf)) continue ff
                }
                return !1
              }
            return !0
          }
          af.prototype = Object.create(Ef.prototype), df.prototype = Object.create(Ef.prototype), sf.prototype = Object.create(Ef.prototype), af.prototype.add = function(ff) {
            var tf = Hf(ff);
            if (this.sign !== tf.sign) return this.subtract(tf.MD());
            var If = this.value,
              bf = tf.value;
            return tf.isSmall ? new af(Jf(If, Math.abs(bf)), this.sign) : new af(Uf(If, bf), this.sign)
          }, af.prototype.plus = af.prototype.add, df.prototype.add = function(ff) {
            var tf = Hf(ff),
              If = this.value;
            if (If < 0 !== tf.sign) return this.subtract(tf.MD());
            var bf = tf.value;
            if (tf.isSmall) {
              if (Df(If + bf)) return new df(If + bf);
              bf = zf(Math.abs(bf))
            }
            return new af(Jf(bf, Math.abs(If)), If < 0)
          }, df.prototype.plus = df.prototype.add, sf.prototype.add = function(ff) {
            return new sf(this.value + Hf(ff).value)
          }, sf.prototype.plus = sf.prototype.add, af.prototype.subtract = function(ff) {
            var tf = Hf(ff);
            if (this.sign !== tf.sign) return this.add(tf.MD());
            var If = this.value,
              bf = tf.value;
            return tf.isSmall ? Tf(If, Math.abs(bf), this.sign) : function(ff, tf, If) {
              var bf;
              return Sf(ff, tf) >= 0 ? bf = rf(ff, tf) : (bf = rf(tf, ff), If = !If), "number" === typeof(bf = uf(bf)) ? (If && (bf = -bf), new df(bf)) : new af(bf, If)
            }(If, bf, this.sign)
          }, af.prototype.minus = af.prototype.subtract, df.prototype.subtract = function(ff) {
            var tf = Hf(ff),
              If = this.value;
            if (If < 0 !== tf.sign) return this.add(tf.MD());
            var bf = tf.value;
            return tf.isSmall ? new df(If - bf) : Tf(bf, Math.abs(If), If >= 0)
          }, df.prototype.minus = df.prototype.subtract, sf.prototype.subtract = function(ff) {
            return new sf(this.value - Hf(ff).value)
          }, sf.prototype.minus = sf.prototype.subtract, af.prototype.MD = function() {
            return new af(this.value, !this.sign)
          }, df.prototype.MD = function() {
            var ff = this.sign,
              tf = new df(-this.value);
            return tf.sign = !ff, tf
          }, sf.prototype.MD = function() {
            return new sf(-this.value)
          }, af.prototype.abs = function() {
            return new af(this.value, !1)
          }, df.prototype.abs = function() {
            return new df(Math.abs(this.value))
          }, sf.prototype.abs = function() {
            return new sf(this.value >= 0 ? this.value : -this.value)
          }, af.prototype.multiply = function(ff) {
            var tf, bf, ef, Lf = Hf(ff),
              nf = this.value,
              df = Lf.value,
              sf = this.sign !== Lf.sign;
            if (Lf.isSmall) {
              if (0 === df) return Ef[0];
              if (1 === df) return this;
              if (-1 === df) return this.MD();
              if ((tf = Math.abs(df)) < If) return new af(kf(nf, tf), sf);
              df = zf(tf)
            }
            return bf = nf.length, ef = df.length, new af(-.012 * bf - .012 * ef + 15e-6 * bf * ef > 0 ? lf(nf, df) : Of(nf, df), sf)
          }, af.prototype.times = af.prototype.multiply, df.prototype._multiplyBySmall = function(ff) {
            return Df(ff.value * this.value) ? new df(ff.value * this.value) : Bf(Math.abs(ff.value), zf(Math.abs(this.value)), this.sign !== ff.sign)
          }, af.prototype._multiplyBySmall = function(ff) {
            return 0 === ff.value ? Ef[0] : 1 === ff.value ? this : -1 === ff.value ? this.MD() : Bf(Math.abs(ff.value), this.value, this.sign !== ff.sign)
          }, df.prototype.multiply = function(ff) {
            return Hf(ff)._multiplyBySmall(this)
          }, df.prototype.times = df.prototype.multiply, sf.prototype.multiply = function(ff) {
            return new sf(this.value * Hf(ff).value)
          }, sf.prototype.times = sf.prototype.multiply, af.prototype.square = function() {
            return new af(Qf(this.value), !1)
          }, df.prototype.square = function() {
            var ff = this.value * this.value;
            return Df(ff) ? new df(ff) : new af(Qf(zf(Math.abs(this.value))), !1)
          }, sf.prototype.square = function(ff) {
            return new sf(this.value * this.value)
          }, af.prototype.divmod = function(ff) {
            var tf = Af(this, ff);
            return {
              quotient: tf[0],
              remainder: tf[1]
            }
          }, sf.prototype.divmod = df.prototype.divmod = af.prototype.divmod, af.prototype.divide = function(ff) {
            return Af(this, ff)[0]
          }, sf.prototype.over = sf.prototype.divide = function(ff) {
            return new sf(this.value / Hf(ff).value)
          }, df.prototype.over = df.prototype.divide = af.prototype.over = af.prototype.divide, af.prototype.mod = function(ff) {
            return Af(this, ff)[1]
          }, sf.prototype.mod = sf.prototype.remainder = function(ff) {
            return new sf(this.value % Hf(ff).value)
          }, df.prototype.remainder = df.prototype.mod = af.prototype.remainder = af.prototype.mod, af.prototype.pow = function(ff) {
            var tf, If, bf, ef = Hf(ff),
              Lf = this.value,
              nf = ef.value;
            if (0 === nf) return Ef[1];
            if (0 === Lf) return Ef[0];
            if (1 === Lf) return Ef[1];
            if (-1 === Lf) return ef.isEven() ? Ef[1] : Ef[-1];
            if (ef.sign) return Ef[0];
            if (!ef.isSmall) throw new Error("The exponent " + ef.toString() + " is too large.");
            if (this.isSmall && Df(tf = Math.pow(Lf, nf))) return new df(Cf(tf));
            for (If = this, bf = Ef[1]; !0 & nf && (bf = bf.times(If), --nf), 0 !== nf;) nf /= 2, If = If.square();
            return bf
          }, df.prototype.pow = af.prototype.pow, sf.prototype.pow = function(ff) {
            var tf = Hf(ff),
              If = this.value,
              bf = tf.value,
              ef = BigInt(0),
              Lf = BigInt(1),
              nf = BigInt(2);
            if (bf === ef) return Ef[1];
            if (If === ef) return Ef[0];
            if (If === Lf) return Ef[1];
            if (If === BigInt(-1)) return tf.isEven() ? Ef[1] : Ef[-1];
            if (tf.isNegative()) return new sf(ef);
            for (var af = this, df = Ef[1];
              (bf & Lf) === Lf && (df = df.times(af), --bf), bf !== ef;) bf /= nf, af = af.square();
            return df
          }, af.prototype.modPow = function(ff, tf) {
            if (ff = Hf(ff), (tf = Hf(tf)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var If = Ef[1],
              bf = this.mod(tf);
            for (ff.isNegative() && (ff = ff.multiply(Ef[-1]), bf = bf.modInv(tf)); ff.isPositive();) {
              if (bf.isZero()) return Ef[0];
              ff.isOdd() && (If = If.multiply(bf).mod(tf)), ff = ff.divide(2), bf = bf.square().mod(tf)
            }
            return If
          }, sf.prototype.modPow = df.prototype.modPow = af.prototype.modPow, af.prototype.compareAbs = function(ff) {
            var tf = Hf(ff),
              If = this.value,
              bf = tf.value;
            return tf.isSmall ? 1 : Sf(If, bf)
          }, df.prototype.compareAbs = function(ff) {
            var tf = Hf(ff),
              If = Math.abs(this.value),
              bf = tf.value;
            return tf.isSmall ? If === (bf = Math.abs(bf)) ? 0 : If > bf ? 1 : -1 : -1
          }, sf.prototype.compareAbs = function(ff) {
            var tf = this.value,
              If = Hf(ff).value;
            return (tf = tf >= 0 ? tf : -tf) === (If = If >= 0 ? If : -If) ? 0 : tf > If ? 1 : -1
          }, af.prototype.compare = function(ff) {
            if (ff === 1 / 0) return -1;
            if (ff === -1 / 0) return 1;
            var tf = Hf(ff),
              If = this.value,
              bf = tf.value;
            return this.sign !== tf.sign ? tf.sign ? 1 : -1 : tf.isSmall ? this.sign ? -1 : 1 : Sf(If, bf) * (this.sign ? -1 : 1)
          }, af.prototype.compareTo = af.prototype.compare, df.prototype.compare = function(ff) {
            if (ff === 1 / 0) return -1;
            if (ff === -1 / 0) return 1;
            var tf = Hf(ff),
              If = this.value,
              bf = tf.value;
            return tf.isSmall ? If == bf ? 0 : If > bf ? 1 : -1 : If < 0 !== tf.sign ? If < 0 ? -1 : 1 : If < 0 ? 1 : -1
          }, df.prototype.compareTo = df.prototype.compare, sf.prototype.compare = function(ff) {
            if (ff === 1 / 0) return -1;
            if (ff === -1 / 0) return 1;
            var tf = this.value,
              If = Hf(ff).value;
            return tf === If ? 0 : tf > If ? 1 : -1
          }, sf.prototype.compareTo = sf.prototype.compare, af.prototype.equals = function(ff) {
            return 0 === this.compare(ff)
          }, sf.prototype.eq = sf.prototype.equals = df.prototype.eq = df.prototype.equals = af.prototype.eq = af.prototype.equals, af.prototype.notEquals = function(ff) {
            return 0 !== this.compare(ff)
          }, sf.prototype.neq = sf.prototype.notEquals = df.prototype.neq = df.prototype.notEquals = af.prototype.neq = af.prototype.notEquals, af.prototype.greater = function(ff) {
            return this.compare(ff) > 0
          }, sf.prototype.gt = sf.prototype.greater = df.prototype.gt = df.prototype.greater = af.prototype.gt = af.prototype.greater, af.prototype.lesser = function(ff) {
            return this.compare(ff) < 0
          }, sf.prototype.lt = sf.prototype.lesser = df.prototype.lt = df.prototype.lesser = af.prototype.lt = af.prototype.lesser, af.prototype.greaterOrEquals = function(ff) {
            return this.compare(ff) >= 0
          }, sf.prototype.geq = sf.prototype.greaterOrEquals = df.prototype.geq = df.prototype.greaterOrEquals = af.prototype.geq = af.prototype.greaterOrEquals, af.prototype.lesserOrEquals = function(ff) {
            return this.compare(ff) <= 0
          }, sf.prototype.leq = sf.prototype.lesserOrEquals = df.prototype.leq = df.prototype.lesserOrEquals = af.prototype.leq = af.prototype.lesserOrEquals, af.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, df.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, sf.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, af.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, df.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, sf.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, af.prototype.isPositive = function() {
            return !this.sign
          }, df.prototype.isPositive = function() {
            return this.value > 0
          }, sf.prototype.isPositive = df.prototype.isPositive, af.prototype.isNegative = function() {
            return this.sign
          }, df.prototype.isNegative = function() {
            return this.value < 0
          }, sf.prototype.isNegative = df.prototype.isNegative, af.prototype.isUnit = function() {
            return !1
          }, df.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, sf.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, af.prototype.isZero = function() {
            return !1
          }, df.prototype.isZero = function() {
            return 0 === this.value
          }, sf.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, af.prototype.isDivisibleBy = function(ff) {
            var tf = Hf(ff);
            return !tf.isZero() && (!!tf.isUnit() || (0 === tf.compareAbs(2) ? this.isEven() : this.mod(tf).isZero()))
          }, sf.prototype.isDivisibleBy = df.prototype.isDivisibleBy = af.prototype.isDivisibleBy, af.prototype.isPrime = function(If) {
            var bf = Vf(this);
            if (bf !== ff) return bf;
            var ef = this.abs(),
              Lf = ef.bitLength();
            if (Lf <= 64) return jf(ef, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var nf = Math.log(2) * Lf.toJSNumber(), Ef = Math.ceil(!0 === If ? 2 * Math.pow(nf, 2) : nf), af = [], df = 0; df < Ef; df++) af.push(tf(df + 2));
            return jf(ef, af)
          }, sf.prototype.isPrime = df.prototype.isPrime = af.prototype.isPrime, af.prototype.isProbablePrime = function(If, bf) {
            var ef = Vf(this);
            if (ef !== ff) return ef;
            for (var Lf = this.abs(), nf = If === ff ? 5 : If, Ef = [], af = 0; af < nf; af++) Ef.push(tf.randBetween(2, Lf.minus(2), bf));
            return jf(Lf, Ef)
          }, sf.prototype.isProbablePrime = df.prototype.isProbablePrime = af.prototype.isProbablePrime, af.prototype.modInv = function(ff) {
            for (var If, bf, ef, Lf = tf.zero, nf = tf.one, Ef = Hf(ff), af = this.abs(); !af.isZero();) If = Ef.divide(af), bf = Lf, ef = Ef, Lf = nf, Ef = af, nf = bf.subtract(If.multiply(nf)), af = ef.subtract(If.multiply(af));
            if (!Ef.isUnit()) throw new Error(this.toString() + " and " + ff.toString() + " are not co-prime");
            return -1 === Lf.compare(0) && (Lf = Lf.add(ff)), this.isNegative() ? Lf.MD() : Lf
          }, sf.prototype.modInv = df.prototype.modInv = af.prototype.modInv, af.prototype.next = function() {
            var ff = this.value;
            return this.sign ? Tf(ff, 1, this.sign) : new af(Jf(ff, 1), this.sign)
          }, df.prototype.next = function() {
            var ff = this.value;
            return ff + 1 < bf ? new df(ff + 1) : new af(ef, !1)
          }, sf.prototype.next = function() {
            return new sf(this.value + BigInt(1))
          }, af.prototype.prev = function() {
            var ff = this.value;
            return this.sign ? new af(Jf(ff, 1), !0) : Tf(ff, 1, this.sign)
          }, df.prototype.prev = function() {
            var ff = this.value;
            return ff - 1 > -bf ? new df(ff - 1) : new af(ef, !0)
          }, sf.prototype.prev = function() {
            return new sf(this.value - BigInt(1))
          };
          for (var Rf = [1]; 2 * Rf[Rf.length - 1] <= If;) Rf.push(2 * Rf[Rf.length - 1]);
          var Pf = Rf.length,
            yf = Rf[Pf - 1];

          function mf(ff) {
            return Math.abs(ff) <= If
          }

          function hf(ff, If, bf) {
            If = Hf(If);
            for (var ef = ff.isNegative(), Lf = If.isNegative(), nf = ef ? ff.not() : ff, Ef = Lf ? If.not() : If, af = 0, df = 0, sf = null, Df = null, zf = []; !nf.isZero() || !Ef.isZero();) af = (sf = Af(nf, yf))[1].toJSNumber(), ef && (af = yf - 1 - af), df = (Df = Af(Ef, yf))[1].toJSNumber(), Lf && (df = yf - 1 - df), nf = sf[0], Ef = Df[0], zf.push(bf(af, df));
            for (var uf = 0 !== bf(ef ? 1 : 0, Lf ? 1 : 0) ? tf(-1) : tf(0), Xf = zf.length - 1; Xf >= 0; Xf -= 1) uf = uf.multiply(yf).add(tf(zf[Xf]));
            return uf
          }
          af.prototype.shiftLeft = function(ff) {
            var tf = Hf(ff).toJSNumber();
            if (!mf(tf)) throw new Error(String(tf) + " is too large for shifting.");
            if (tf < 0) return this.shiftRight(-tf);
            var If = this;
            if (If.isZero()) return If;
            for (; tf >= Pf;) If = If.multiply(yf), tf -= Pf - 1;
            return If.multiply(Rf[tf])
          }, sf.prototype.shiftLeft = df.prototype.shiftLeft = af.prototype.shiftLeft, af.prototype.shiftRight = function(ff) {
            var tf, If = Hf(ff).toJSNumber();
            if (!mf(If)) throw new Error(String(If) + " is too large for shifting.");
            if (If < 0) return this.shiftLeft(-If);
            for (var bf = this; If >= Pf;) {
              if (bf.isZero() || bf.isNegative() && bf.isUnit()) return bf;
              bf = (tf = Af(bf, yf))[1].isNegative() ? tf[0].prev() : tf[0], If -= Pf - 1
            }
            return (tf = Af(bf, Rf[If]))[1].isNegative() ? tf[0].prev() : tf[0]
          }, sf.prototype.shiftRight = df.prototype.shiftRight = af.prototype.shiftRight, af.prototype.not = function() {
            return this.MD().prev()
          }, sf.prototype.not = df.prototype.not = af.prototype.not, af.prototype.and = function(ff) {
            return hf(this, ff, (function(ff, tf) {
              return ff & tf
            }))
          }, sf.prototype.and = df.prototype.and = af.prototype.and, af.prototype.or = function(ff) {
            return hf(this, ff, (function(ff, tf) {
              return ff | tf
            }))
          }, sf.prototype.or = df.prototype.or = af.prototype.or, af.prototype.xor = function(ff) {
            return hf(this, ff, (function(ff, tf) {
              return ff ^ tf
            }))
          }, sf.prototype.xor = df.prototype.xor = af.prototype.xor;
          var vf = 1 << 30;

          function Nf(ff) {
            var tf = ff.value,
              bf = "number" === typeof tf ? tf | vf : "bigint" === typeof tf ? tf | BigInt(vf) : tf[0] + tf[1] * If | 1073758208;
            return bf & -bf
          }

          function Gf(ff, If) {
            if (If.compareTo(ff) <= 0) {
              var bf = Gf(ff, If.square(If)),
                ef = bf.p,
                Lf = bf.e,
                nf = ef.multiply(If);
              return nf.compareTo(ff) <= 0 ? {
                p: nf,
                e: 2 * Lf + 1
              } : {
                p: ef,
                e: 2 * Lf
              }
            }
            return {
              p: tf(1),
              e: 0
            }
          }

          function Zf(ff, tf) {
            return ff = Hf(ff), tf = Hf(tf), ff.greater(tf) ? ff : tf
          }

          function xf(ff, tf) {
            return ff = Hf(ff), tf = Hf(tf), ff.lesser(tf) ? ff : tf
          }

          function Mf(ff, tf) {
            if (ff = Hf(ff).abs(), tf = Hf(tf).abs(), ff.equals(tf)) return ff;
            if (ff.isZero()) return tf;
            if (tf.isZero()) return ff;
            for (var If, bf, ef = Ef[1]; ff.isEven() && tf.isEven();) If = xf(Nf(ff), Nf(tf)), ff = ff.divide(If), tf = tf.divide(If), ef = ef.multiply(If);
            for (; ff.isEven();) ff = ff.divide(Nf(ff));
            do {
              for (; tf.isEven();) tf = tf.divide(Nf(tf));
              ff.greater(tf) && (bf = tf, tf = ff, ff = bf), tf = tf.subtract(ff)
            } while (!tf.isZero());
            return ef.isUnit() ? ff : ff.multiply(ef)
          }
          af.prototype.bitLength = function() {
            var ff = this;
            return ff.compareTo(tf(0)) < 0 && (ff = ff.MD().subtract(tf(1))), 0 === ff.compareTo(tf(0)) ? tf(0) : tf(Gf(ff, tf(2)).e).add(tf(1))
          }, sf.prototype.bitLength = df.prototype.bitLength = af.prototype.bitLength;
          var Wf = function(ff, tf, If, bf) {
            If = If || Lf, ff = String(ff), bf || (ff = ff.toLowerCase(), If = If.toLowerCase());
            var ef, nf = ff.length,
              Ef = Math.abs(tf),
              af = {};
            for (ef = 0; ef < If.length; ef++) af[If[ef]] = ef;
            for (ef = 0; ef < nf; ef++)
              if ("-" !== (Df = ff[ef]) && Df in af && af[Df] >= Ef) {
                if ("1" === Df && 1 === Ef) continue;
                throw new Error(Df + " is not a valid digit in base " + tf + ".")
              } tf = Hf(tf);
            var df = [],
              sf = "-" === ff[0];
            for (ef = sf ? 1 : 0; ef < ff.length; ef++) {
              var Df;
              if ((Df = ff[ef]) in af) df.push(Hf(af[Df]));
              else {
                if ("<" !== Df) throw new Error(Df + " is not a valid character");
                var zf = ef;
                do {
                  ef++
                } while (">" !== ff[ef] && ef < ff.length);
                df.push(Hf(ff.slice(zf + 1, ef)))
              }
            }
            return qf(df, tf, sf)
          };

          function qf(ff, tf, If) {
            var bf, ef = Ef[0],
              Lf = Ef[1];
            for (bf = ff.length - 1; bf >= 0; bf--) ef = ef.add(ff[bf].times(Lf)), Lf = Lf.times(tf);
            return If ? ef.MD() : ef
          }

          function gf(ff, If) {
            if ((If = tf(If)).isZero()) {
              if (ff.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (If.equals(-1)) {
              if (ff.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (ff.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-ff.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var bf = Array.apply(null, Array(ff.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return bf.unshift([1]), {
                value: [].concat.apply([], bf),
                isNegative: !1
              }
            }
            var ef = !1;
            if (ff.isNegative() && If.isPositive() && (ef = !0, ff = ff.abs()), If.isUnit()) return ff.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(ff.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: ef
            };
            for (var Lf, nf = [], Ef = ff; Ef.isNegative() || Ef.compareAbs(If) >= 0;) {
              Lf = Ef.divmod(If), Ef = Lf.quotient;
              var af = Lf.remainder;
              af.isNegative() && (af = If.minus(af).abs(), Ef = Ef.next()), nf.push(af.toJSNumber())
            }
            return nf.push(Ef.toJSNumber()), {
              value: nf.reverse(),
              isNegative: ef
            }
          }

          function pf(ff, tf, If) {
            var bf = gf(ff, tf);
            return (bf.isNegative ? "-" : "") + bf.value.map((function(ff) {
              return function(ff, tf) {
                return ff < (tf = tf || Lf).length ? tf[ff] : "<" + ff + ">"
              }(ff, If)
            })).join("")
          }

          function Ff(ff) {
            if (Df(+ff)) {
              var tf = +ff;
              if (tf === Cf(tf)) return nf ? new sf(BigInt(tf)) : new df(tf);
              throw new Error("Invalid integer: " + ff)
            }
            var If = "-" === ff[0];
            If && (ff = ff.slice(1));
            var bf = ff.split(/e/i);
            if (bf.length > 2) throw new Error("Invalid integer: " + bf.join("e"));
            if (2 === bf.length) {
              var ef = bf[1];
              if ("+" === ef[0] && (ef = ef.slice(1)), (ef = +ef) !== Cf(ef) || !Df(ef)) throw new Error("Invalid integer: " + ef + " is not a valid exponent.");
              var Lf = bf[0],
                Ef = Lf.indexOf(".");
              if (Ef >= 0 && (ef -= Lf.length - Ef - 1, Lf = Lf.slice(0, Ef) + Lf.slice(Ef + 1)), ef < 0) throw new Error("Cannot include negative exponent part for integers");
              ff = Lf += new Array(ef + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(ff)) throw new Error("Invalid integer: " + ff);
            if (nf) return new sf(BigInt(If ? "-" + ff : ff));
            for (var zf = [], uf = ff.length, of = uf - 7; uf > 0;) zf.push(+ff.slice(of, uf)), (of -= 7) < 0 && (of = 0), uf -= 7;
            return Xf(zf), new af(zf, If)
          }

          function Hf(ff) {
            return "number" === typeof ff ? function(ff) {
              if (nf) return new sf(BigInt(ff));
              if (Df(ff)) {
                if (ff !== Cf(ff)) throw new Error(ff + " is not an integer.");
                return new df(ff)
              }
              return Ff(ff.toString())
            }(ff) : "string" === typeof ff ? Ff(ff) : "bigint" === typeof ff ? new sf(ff) : ff
          }
          af.prototype.toArray = function(ff) {
            return gf(this, ff)
          }, df.prototype.toArray = function(ff) {
            return gf(this, ff)
          }, sf.prototype.toArray = function(ff) {
            return gf(this, ff)
          }, af.prototype.toString = function(tf, If) {
            if (tf === ff && (tf = 10), 10 !== tf || If) return pf(this, tf, If);
            for (var bf, ef = this.value, Lf = ef.length, nf = String(ef[--Lf]); --Lf >= 0;) bf = String(ef[Lf]), nf += "0000000".slice(bf.length) + bf;
            return (this.sign ? "-" : "") + nf
          }, df.prototype.toString = function(tf, If) {
            return tf === ff && (tf = 10), 10 != tf || If ? pf(this, tf, If) : String(this.value)
          }, sf.prototype.toString = df.prototype.toString, sf.prototype.toJSON = af.prototype.toJSON = df.prototype.toJSON = function() {
            return this.toString()
          }, af.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, af.prototype.toJSNumber = af.prototype.valueOf, df.prototype.valueOf = function() {
            return this.value
          }, df.prototype.toJSNumber = df.prototype.valueOf, sf.prototype.valueOf = sf.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var ft = 0; ft < 1e3; ft++) Ef[ft] = Hf(ft), ft > 0 && (Ef[-ft] = Hf(-ft));
          return Ef.one = Ef[1], Ef.zero = Ef[0], Ef.minusOne = Ef[-1], Ef.max = Zf, Ef.min = xf, Ef.gcd = Mf, Ef.lcm = function(ff, tf) {
            return ff = Hf(ff).abs(), tf = Hf(tf).abs(), ff.divide(Mf(ff, tf)).multiply(tf)
          }, Ef.isInstance = function(ff) {
            return ff instanceof af || ff instanceof df || ff instanceof sf
          }, Ef.randBetween = function(ff, tf, bf) {
            ff = Hf(ff), tf = Hf(tf);
            var ef = bf || Math.random,
              Lf = xf(ff, tf),
              nf = Zf(ff, tf).subtract(Lf).add(1);
            if (nf.isSmall) return Lf.add(Math.floor(ef() * nf));
            for (var af = gf(nf, If).value, df = [], sf = !0, Df = 0; Df < af.length; Df++) {
              var zf = sf ? af[Df] + (Df + 1 < af.length ? af[Df + 1] / If : 0) : If,
                uf = Cf(ef() * zf);
              df.push(uf), uf < af[Df] && (sf = !1)
            }
            return Lf.add(Ef.Ks(df, If, !1))
          }, Ef.Ks = function(ff, tf, If) {
            return qf(ff.map(Hf), Hf(tf || 10), If)
          }, Ef
        }();
        ff.hasOwnProperty("exports") && (ff.exports = tf)
      }(yI)), yI.exports),
      hI = Lf(mI);

    function vI(ff, tf, If) {
      let bf = 0;
      for (let ef = 0; ef < If; ef++) {
        const If = ff[tf + ef];
        if (void 0 === If) break;
        bf += If * 16 ** ef
      }
      return bf
    }

    function NI(ff) {
      const tf = [];
      for (let If = 0; If < ff.length; If++) {
        let bf = Number(ff[If]);
        for (let ff = 0; bf || ff < tf.length; ff++) bf += 10 * (tf[ff] || 0), tf[ff] = bf % 16, bf = (bf - tf[ff]) / 16
      }
      return tf
    }
    class GI {
      static fromString(ff) {
        return new GI(function(ff) {
          const tf = NI(ff),
            If = Array(4);
          for (let bf = 0; bf < 4; bf++) If[3 - bf] = vI(tf, 4 * bf, 4);
          return If
        }(ff), ff)
      }
      static fromBit(ff) {
        const tf = Array(4),
          If = Math.floor(ff / 16);
        for (let bf = 0; bf < 4; bf++) tf[3 - bf] = bf === If ? 1 << ff - 16 * If : 0;
        return new GI(tf)
      }
      constructor(ff, tf) {
        this.parts = ff, this.str = tf
      }
      and(ff) {
        let {
          parts: tf
        } = ff;
        return new GI(this.parts.map(((ff, If) => ff & tf[If])))
      }
      or(ff) {
        let {
          parts: tf
        } = ff;
        return new GI(this.parts.map(((ff, If) => ff | tf[If])))
      }
      xor(ff) {
        let {
          parts: tf
        } = ff;
        return new GI(this.parts.map(((ff, If) => ff ^ tf[If])))
      }
      not() {
        return new GI(this.parts.map((ff => ~ff)))
      }
      equals(ff) {
        let {
          parts: tf
        } = ff;
        return this.parts.every(((ff, If) => ff === tf[If]))
      }
      toString() {
        if (null != this.str) return this.str;
        const ff = new Array(16);
        return this.parts.forEach(((tf, If) => {
          const bf = NI(tf.toString());
          for (let ef = 0; ef < 4; ef++) ff[ef + 4 * If] = bf[3 - ef] || 0
        })), this.str = hI.Ks(ff, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const ZI = function() {
      try {
        return BigInt, !0
      } catch (ff) {
        return !1
      }
    }();
    ZI && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const xI = {},
      iI = ZI ? function(ff) {
        return BigInt(ff)
      } : function(ff) {
        return ff instanceof GI ? ff : ("number" === typeof ff && (ff = ff.toString()), null != xI[ff] || (xI[ff] = GI.fromString(ff)), xI[ff])
      },
      MI = iI(0),
      WI = ZI ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : MI) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MI)
      } : function() {
        let ff = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MI;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : MI).and(ff)
      },
      qI = ZI ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : MI) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MI)
      } : function() {
        let ff = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MI;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : MI).or(ff)
      },
      gI = ZI ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : MI) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MI)
      } : function() {
        let ff = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MI;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : MI).xor(ff)
      },
      pI = ZI ? function(ff, tf) {
        return ff === tf
      } : function(ff, tf) {
        return null == ff || null == tf ? ff == tf : ff.equals(tf)
      };
    var FI, HI, fb, tb, Ib = {
      combine: function() {
        let ff = arguments.length <= 0 ? void 0 : arguments[0];
        for (let tf = 1; tf < arguments.length; tf++) ff = qI(ff, tf < 0 || arguments.length <= tf ? void 0 : arguments[tf]);
        return ff
      },
      add: function(ff, tf) {
        return tf === MI ? ff : qI(ff, tf)
      },
      remove: function(ff, tf) {
        return tf === MI ? ff : gI(ff, WI(ff, tf))
      },
      filter: WI,
      invert: ZI ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : MI)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : MI).not()
      },
      has: function(ff, tf) {
        return pI(WI(ff, tf), tf)
      },
      hasAny: function(ff, tf) {
        return !pI(WI(ff, tf), MI)
      },
      equals: pI,
      deserialize: iI,
      getFlag: ZI ? function(ff) {
        return BigInt(1) << BigInt(ff)
      } : function(ff) {
        return GI.fromBit(ff)
      }
    };
    ! function(ff) {
      ff[ff.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", ff[ff.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", ff[ff.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", ff[ff.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", ff[ff.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", ff[ff.RATELIMITED = 4002] = "RATELIMITED", ff[ff.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", ff[ff.INVALID_VERSION = 4004] = "INVALID_VERSION", ff[ff.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(FI || (FI = {})),
    function(ff) {
      ff[ff.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", ff[ff.INVALID_COMMAND = 4002] = "INVALID_COMMAND", ff[ff.INVALID_GUILD = 4003] = "INVALID_GUILD", ff[ff.INVALID_EVENT = 4004] = "INVALID_EVENT", ff[ff.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", ff[ff.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", ff[ff.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", ff[ff.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", ff[ff.INVALID_TOKEN = 4009] = "INVALID_TOKEN", ff[ff.INVALID_USER = 4010] = "INVALID_USER"
    }(HI || (HI = {})),
    function(ff) {
      ff.LANDSCAPE = "landscape", ff.PORTRAIT = "portrait"
    }(fb || (fb = {})),
    function(ff) {
      ff.MOBILE = "mobile", ff.DESKTOP = "desktop"
    }(tb || (tb = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: Ib.getFlag(0),
      KICK_MEMBERS: Ib.getFlag(1),
      BAN_MEMBERS: Ib.getFlag(2),
      ADMINISTRATOR: Ib.getFlag(3),
      MANAGE_CHANNELS: Ib.getFlag(4),
      MANAGE_GUILD: Ib.getFlag(5),
      ADD_REACTIONS: Ib.getFlag(6),
      VIEW_AUDIT_LOG: Ib.getFlag(7),
      PRIORITY_SPEAKER: Ib.getFlag(8),
      STREAM: Ib.getFlag(9),
      VIEW_CHANNEL: Ib.getFlag(10),
      SEND_MESSAGES: Ib.getFlag(11),
      SEND_TTS_MESSAGES: Ib.getFlag(12),
      MANAGE_MESSAGES: Ib.getFlag(13),
      EMBED_LINKS: Ib.getFlag(14),
      ATTACH_FILES: Ib.getFlag(15),
      READ_MESSAGE_HISTORY: Ib.getFlag(16),
      MENTION_EVERYONE: Ib.getFlag(17),
      USE_EXTERNAL_EMOJIS: Ib.getFlag(18),
      VIEW_GUILD_INSIGHTS: Ib.getFlag(19),
      CONNECT: Ib.getFlag(20),
      SPEAK: Ib.getFlag(21),
      MUTE_MEMBERS: Ib.getFlag(22),
      DEAFEN_MEMBERS: Ib.getFlag(23),
      MOVE_MEMBERS: Ib.getFlag(24),
      USE_VAD: Ib.getFlag(25),
      CHANGE_NICKNAME: Ib.getFlag(26),
      MANAGE_NICKNAMES: Ib.getFlag(27),
      MANAGE_ROLES: Ib.getFlag(28),
      MANAGE_WEBHOOKS: Ib.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: Ib.getFlag(30),
      USE_APPLICATION_COMMANDS: Ib.getFlag(31),
      REQUEST_TO_SPEAK: Ib.getFlag(32),
      MANAGE_EVENTS: Ib.getFlag(33),
      MANAGE_THREADS: Ib.getFlag(34),
      CREATE_PUBLIC_THREADS: Ib.getFlag(35),
      CREATE_PRIVATE_THREADS: Ib.getFlag(36),
      USE_EXTERNAL_STICKERS: Ib.getFlag(37),
      SEND_MESSAGES_IN_THREADS: Ib.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: Ib.getFlag(39),
      MODERATE_MEMBERS: Ib.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: Ib.getFlag(41),
      USE_SOUNDBOARD: Ib.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: Ib.getFlag(43),
      CREATE_EVENTS: Ib.getFlag(44),
      USE_EXTERNAL_SOUNDS: Ib.getFlag(45),
      SEND_VOICE_MESSAGES: Ib.getFlag(46),
      SEND_POLLS: Ib.getFlag(49),
      USE_EXTERNAL_APPS: Ib.getFlag(50)
    });

    function bb(ff) {
      return AI((tf => {
        var If;
        const [bf] = null !== (If = Object.entries(ff).find((ff => {
          let [, If] = ff;
          return If === tf
        }))) && void 0 !== If ? If : [];
        return null != tf && void 0 === bf ? ff.UNHANDLED : tf
      }), Ft().or(Ht()))
    }

    function eb(ff) {
      const tf = qt().transform((tf => {
        const If = ff.safeParse(tf);
        return If.success ? If.data : ff._def.defaultValue()
      }));
      return tf.overlayType = ff, tf
    }
    const Lb = PI.object({
        image_url: PI.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      nb = PI.object({
        mediaUrl: PI.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      Eb = PI.object({
        access_token: PI.union([PI.string(), PI.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      ab = PI.object({
        access_token: PI.string(),
        user: PI.object({
          username: PI.string(),
          discriminator: PI.string(),
          id: PI.string(),
          avatar: PI.union([PI.string(), PI.null()]).optional(),
          public_flags: PI.number(),
          global_name: PI.union([PI.string(), PI.null()]).optional()
        }),
        scopes: PI.array(eb(PI.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(PI.literal(-1)).default(-1))),
        expires: PI.string(),
        application: PI.object({
          description: PI.string(),
          icon: PI.union([PI.string(), PI.null()]).optional(),
          id: PI.string(),
          rpc_origins: PI.array(PI.string()).optional(),
          name: PI.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      db = PI.object({
        participants: PI.array(PI.object({
          id: PI.string(),
          username: PI.string(),
          global_name: PI.union([PI.string(), PI.null()]).optional(),
          discriminator: PI.string(),
          avatar: PI.union([PI.string(), PI.null()]).optional(),
          flags: PI.number(),
          bot: PI.boolean(),
          avatar_decoration_data: PI.union([PI.object({
            asset: PI.union([PI.string(), PI.null()]).optional(),
            skuId: PI.string().optional(),
            expiresAt: PI.number().optional()
          }), PI.null()]).optional(),
          premium_type: PI.union([PI.number(), PI.null()]).optional(),
          nickname: PI.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      cb = PI.object({
        command: PI.string(),
        options: PI.array(PI.object({
          name: PI.string(),
          value: PI.string()
        })).optional(),
        content: PI.string().max(2e3).optional(),
        require_launch_channel: PI.boolean().optional(),
        preview_image: PI.object({
          height: PI.number(),
          url: PI.string(),
          width: PI.number()
        }).optional(),
        components: PI.array(PI.object({
          type: PI.literal(1),
          components: PI.array(PI.object({
            type: PI.literal(2),
            style: PI.number().gte(1).lte(5),
            label: PI.string().max(80).optional(),
            custom_id: PI.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: PI.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      sb = PI.object({
        success: PI.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      Db = PI.object({
        custom_id: PI.string().max(64).optional(),
        message: PI.string().max(1e3),
        link_id: PI.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      zb = PI.object({
        success: PI.boolean(),
        didCopyLink: PI.boolean(),
        didSendMessage: PI.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      ub = PI.object({
        relationships: PI.array(PI.object({
          type: PI.number(),
          user: PI.object({
            id: PI.string(),
            username: PI.string(),
            global_name: PI.union([PI.string(), PI.null()]).optional(),
            discriminator: PI.string(),
            avatar: PI.union([PI.string(), PI.null()]).optional(),
            flags: PI.number(),
            bot: PI.boolean(),
            avatar_decoration_data: PI.union([PI.object({
              asset: PI.union([PI.string(), PI.null()]).optional(),
              skuId: PI.string().optional(),
              expiresAt: PI.number().optional()
            }), PI.null()]).optional(),
            premium_type: PI.union([PI.number(), PI.null()]).optional()
          }),
          presence: PI.object({
            status: PI.string(),
            activity: PI.union([PI.object({
              session_id: PI.string().optional(),
              type: PI.number().optional(),
              name: PI.string(),
              url: PI.union([PI.string(), PI.null()]).optional(),
              application_id: PI.string().optional(),
              status_display_type: PI.number().optional(),
              state: PI.string().optional(),
              state_url: PI.string().optional(),
              details: PI.string().optional(),
              details_url: PI.string().optional(),
              emoji: PI.union([PI.object({
                name: PI.string(),
                id: PI.union([PI.string(), PI.null()]).optional(),
                animated: PI.union([PI.boolean(), PI.null()]).optional()
              }), PI.null()]).optional(),
              assets: PI.object({
                large_image: PI.string().optional(),
                large_text: PI.string().optional(),
                large_url: PI.string().optional(),
                small_image: PI.string().optional(),
                small_text: PI.string().optional(),
                small_url: PI.string().optional()
              }).optional(),
              timestamps: PI.object({
                start: PI.number().optional(),
                end: PI.number().optional()
              }).optional(),
              party: PI.object({
                id: PI.string().optional(),
                size: PI.array(PI.number()).min(2).max(2).optional(),
                privacy: PI.number().optional()
              }).optional(),
              secrets: PI.object({
                match: PI.string().optional(),
                join: PI.string().optional()
              }).optional(),
              sync_id: PI.string().optional(),
              created_at: PI.number().optional(),
              instance: PI.boolean().optional(),
              flags: PI.number().optional(),
              metadata: PI.object({}).optional(),
              platform: PI.string().optional(),
              supported_platforms: PI.array(PI.string()).optional(),
              buttons: PI.array(PI.string()).optional(),
              hangStatus: PI.string().optional()
            }), PI.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      Xb = PI.object({
        user_id: PI.string(),
        content: PI.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      ob = PI.object({
        id: PI.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      Cb = PI.union([PI.object({
        id: PI.string(),
        username: PI.string(),
        global_name: PI.union([PI.string(), PI.null()]).optional(),
        discriminator: PI.string(),
        avatar: PI.union([PI.string(), PI.null()]).optional(),
        flags: PI.number(),
        bot: PI.boolean(),
        avatar_decoration_data: PI.union([PI.object({
          asset: PI.union([PI.string(), PI.null()]).optional(),
          skuId: PI.string().optional(),
          expiresAt: PI.number().optional()
        }), PI.null()]).optional(),
        premium_type: PI.union([PI.number(), PI.null()]).optional()
      }), PI.null()]),
      wb = PI.object({
        quest_id: PI.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      Ub = PI.object({
        quest_id: PI.string(),
        is_enrolled: PI.boolean(),
        enrolled_at: PI.union([PI.string(), PI.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      Jb = PI.object({
        quest_id: PI.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      rb = PI.object({
        success: PI.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      Tb = PI.object({
        quest_id: PI.string(),
        enrolled_at: PI.union([PI.string(), PI.null()]).optional(),
        completed_at: PI.union([PI.string(), PI.null()]).optional(),
        external_cta_url: PI.string()
      }).describe('Response for "GET_QUEST" Command'),
      Ob = PI.object({
        ticket: PI.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var kb;
    ! function(ff) {
      ff.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", ff.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", ff.AUTHENTICATE = "AUTHENTICATE", ff.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", ff.SHARE_INTERACTION = "SHARE_INTERACTION", ff.SHARE_LINK = "SHARE_LINK", ff.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", ff.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", ff.GET_USER = "GET_USER", ff.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", ff.QUEST_START_TIMER = "QUEST_START_TIMER", ff.GET_QUEST = "GET_QUEST", ff.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(kb || (kb = {}));
    const Kb = PI.object({}).optional().nullable(),
      lb = PI.void(),
      Bb = {
        [kb.INITIATE_IMAGE_UPLOAD]: {
          request: lb,
          response: Lb
        },
        [kb.OPEN_SHARE_MOMENT_DIALOG]: {
          request: nb,
          response: Kb
        },
        [kb.AUTHENTICATE]: {
          request: Eb,
          response: ab
        },
        [kb.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: lb,
          response: db
        },
        [kb.SHARE_INTERACTION]: {
          request: cb,
          response: sb
        },
        [kb.SHARE_LINK]: {
          request: Db,
          response: zb
        },
        [kb.GET_RELATIONSHIPS]: {
          request: lb,
          response: ub
        },
        [kb.INVITE_USER_EMBEDDED]: {
          request: Xb,
          response: Kb
        },
        [kb.GET_USER]: {
          request: ob,
          response: Cb
        },
        [kb.GET_QUEST_ENROLLMENT_STATUS]: {
          request: wb,
          response: Ub
        },
        [kb.QUEST_START_TIMER]: {
          request: Jb,
          response: rb
        },
        [kb.GET_QUEST]: {
          request: lb,
          response: Tb
        },
        [kb.REQUEST_PROXY_TICKET_REFRESH]: {
          request: lb,
          response: Ob
        }
      },
      Qb = "DISPATCH";
    var Yb;
    ! function(ff) {
      ff.AUTHORIZE = "AUTHORIZE", ff.GET_GUILDS = "GET_GUILDS", ff.GET_GUILD = "GET_GUILD", ff.GET_CHANNEL = "GET_CHANNEL", ff.GET_CHANNELS = "GET_CHANNELS", ff.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", ff.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", ff.SUBSCRIBE = "SUBSCRIBE", ff.UNSUBSCRIBE = "UNSUBSCRIBE", ff.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", ff.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", ff.SET_ACTIVITY = "SET_ACTIVITY", ff.GET_SKUS = "GET_SKUS", ff.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", ff.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", ff.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", ff.START_PURCHASE = "START_PURCHASE", ff.SET_CONFIG = "SET_CONFIG", ff.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", ff.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", ff.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", ff.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", ff.CAPTURE_LOG = "CAPTURE_LOG", ff.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", ff.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", ff.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", ff.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", ff.AUTHENTICATE = "AUTHENTICATE", ff.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", ff.GET_QUEST = "GET_QUEST", ff.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", ff.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", ff.GET_USER = "GET_USER", ff.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", ff.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", ff.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", ff.QUEST_START_TIMER = "QUEST_START_TIMER", ff.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", ff.SHARE_INTERACTION = "SHARE_INTERACTION", ff.SHARE_LINK = "SHARE_LINK"
    }(Yb || (Yb = {}));
    const Ab = DI({
        cmd: Ft(),
        data: aI(),
        evt: nI(),
        nonce: Ft()
      }).passthrough(),
      Sb = (bb(Object.assign(Object.assign({}, ab.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), ub.shape.relationships.element),
      Vb = DI({
        id: Ft(),
        username: Ft(),
        discriminator: Ft(),
        global_name: Ft().optional().nullable(),
        avatar: Ft().optional().nullable(),
        avatar_decoration_data: DI({
          asset: Ft(),
          sku_id: Ft().optional()
        }).nullable(),
        bot: II(),
        flags: Ht().optional().nullable(),
        premium_type: Ht().optional().nullable()
      }),
      jb = DI({
        user: Vb,
        nick: Ft().optional().nullable(),
        roles: sI(Ft()),
        joined_at: Ft(),
        deaf: II(),
        mute: II()
      }),
      Rb = DI({
        user_id: Ft(),
        nick: Ft().optional().nullable(),
        guild_id: Ft(),
        avatar: Ft().optional().nullable(),
        avatar_decoration_data: DI({
          asset: Ft(),
          sku_id: Ft().optional().nullable()
        }).optional().nullable(),
        color_string: Ft().optional().nullable()
      }),
      Pb = DI({
        id: Ft(),
        name: Ft().optional().nullable(),
        roles: sI(Ft()).optional().nullable(),
        user: Vb.optional().nullable(),
        require_colons: II().optional().nullable(),
        managed: II().optional().nullable(),
        animated: II().optional().nullable(),
        available: II().optional().nullable()
      }),
      yb = DI({
        mute: II(),
        deaf: II(),
        self_mute: II(),
        self_deaf: II(),
        suppress: II()
      }),
      mb = DI({
        mute: II(),
        nick: Ft(),
        user: Vb,
        voice_state: yb,
        volume: Ht()
      }),
      hb = bb({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      vb = DI({
        name: Ft(),
        type: Ht(),
        url: Ft().optional().nullable(),
        created_at: Ht().optional().nullable(),
        timestamps: DI({
          start: Ht(),
          end: Ht()
        }).partial().optional().nullable(),
        application_id: Ft().optional().nullable(),
        details: Ft().optional().nullable(),
        details_url: Ft().url().optional().nullable(),
        state: Ft().optional().nullable(),
        state_url: Ft().url().optional().nullable(),
        emoji: Pb.optional().nullable(),
        party: DI({
          id: Ft().optional().nullable(),
          size: sI(Ht()).optional().nullable()
        }).optional().nullable(),
        assets: DI({
          large_image: Ft().nullable(),
          large_text: Ft().nullable(),
          large_url: Ft().url().optional().nullable(),
          small_image: Ft().nullable(),
          small_text: Ft().nullable(),
          small_url: Ft().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: DI({
          join: Ft(),
          match: Ft()
        }).partial().optional().nullable(),
        instance: II().optional().nullable(),
        flags: Ht().optional().nullable()
      }),
      Nb = DI({
        id: Ft(),
        type: bb({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: Ft(),
        deny: Ft()
      }),
      Gb = {
        UNHANDLED: -1,
        DM: 1,
        GROUP_DM: 3,
        GUILD_TEXT: 0,
        GUILD_VOICE: 2,
        GUILD_CATEGORY: 4,
        GUILD_ANNOUNCEMENT: 5,
        GUILD_STORE: 6,
        ANNOUNCEMENT_THREAD: 10,
        PUBLIC_THREAD: 11,
        PRIVATE_THREAD: 12,
        GUILD_STAGE_VOICE: 13,
        GUILD_DIRECTORY: 14,
        GUILD_FORUM: 15
      },
      Zb = DI({
        id: Ft(),
        type: bb(Gb),
        guild_id: Ft().optional().nullable(),
        position: Ht().optional().nullable(),
        permission_overwrites: sI(Nb).optional().nullable(),
        name: Ft().optional().nullable(),
        topic: Ft().optional().nullable(),
        nsfw: II().optional().nullable(),
        last_message_id: Ft().optional().nullable(),
        bitrate: Ht().optional().nullable(),
        user_limit: Ht().optional().nullable(),
        rate_limit_per_user: Ht().optional().nullable(),
        recipients: sI(Vb).optional().nullable(),
        icon: Ft().optional().nullable(),
        owner_id: Ft().optional().nullable(),
        application_id: Ft().optional().nullable(),
        parent_id: Ft().optional().nullable(),
        last_pin_timestamp: Ft().optional().nullable()
      }),
      xb = DI({
        user: Vb,
        guild_id: Ft(),
        status: hb,
        activities: sI(vb),
        client_status: DI({
          desktop: hb,
          mobile: hb,
          web: hb
        }).partial()
      }),
      ib = DI({
        id: Ft(),
        name: Ft(),
        color: Ht(),
        hoist: II(),
        position: Ht(),
        permissions: Ft(),
        managed: II(),
        mentionable: II()
      }),
      Mb = (DI({
        id: Ft(),
        name: Ft(),
        owner_id: Ft(),
        icon: Ft().nullable(),
        icon_hash: Ft().optional().nullable(),
        splash: Ft().nullable(),
        discovery_splash: Ft().nullable(),
        owner: II().optional().nullable(),
        permissions: Ft().optional().nullable(),
        region: Ft(),
        afk_channel_id: Ft().nullable(),
        afk_timeout: Ht(),
        widget_enabled: II().optional().nullable(),
        widget_channel_id: Ft().optional().nullable(),
        verification_level: Ht(),
        default_message_notifications: Ht(),
        explicit_content_filter: Ht(),
        roles: sI(ib),
        emojis: sI(Pb),
        features: sI(Ft()),
        mfa_level: Ht(),
        application_id: Ft().nullable(),
        system_channel_id: Ft().nullable(),
        system_channel_flags: Ht(),
        rules_channel_id: Ft().nullable(),
        joined_at: Ft().optional().nullable(),
        large: II().optional().nullable(),
        unavailable: II().optional().nullable(),
        member_count: Ht().optional().nullable(),
        voice_states: sI(yb).optional().nullable(),
        members: sI(jb).optional().nullable(),
        channels: sI(Zb).optional().nullable(),
        presences: sI(xb).optional().nullable(),
        max_presences: Ht().optional().nullable(),
        max_members: Ht().optional().nullable(),
        vanity_url_code: Ft().nullable(),
        description: Ft().nullable(),
        banner: Ft().nullable(),
        premium_tier: Ht(),
        premium_subscription_count: Ht().optional().nullable(),
        preferred_locale: Ft(),
        public_updates_channel_id: Ft().nullable(),
        max_video_channel_users: Ht().optional().nullable(),
        approximate_member_count: Ht().optional().nullable(),
        approximate_presence_count: Ht().optional().nullable()
      }), DI({
        id: Ft(),
        guild_id: Ft(),
        type: Ht(),
        name: Ft()
      })),
      Wb = DI({
        id: Ft(),
        filename: Ft(),
        size: Ht(),
        url: Ft(),
        proxy_url: Ft(),
        height: Ht().optional().nullable(),
        width: Ht().optional().nullable()
      }),
      qb = DI({
        text: Ft(),
        icon_url: Ft().optional().nullable(),
        proxy_icon_url: Ft().optional().nullable()
      }),
      gb = DI({
        url: Ft().optional().nullable(),
        proxy_url: Ft().optional().nullable(),
        height: Ht().optional().nullable(),
        width: Ht().optional().nullable()
      }),
      pb = gb.omit({
        proxy_url: !0
      }),
      Fb = DI({
        name: Ft().optional().nullable(),
        url: Ft().optional().nullable()
      }),
      Hb = DI({
        name: Ft().optional().nullable(),
        url: Ft().optional().nullable(),
        icon_url: Ft().optional().nullable(),
        proxy_icon_url: Ft().optional().nullable()
      }),
      fe = DI({
        name: Ft(),
        value: Ft(),
        inline: II()
      }),
      te = DI({
        title: Ft().optional().nullable(),
        type: Ft().optional().nullable(),
        description: Ft().optional().nullable(),
        url: Ft().optional().nullable(),
        timestamp: Ft().optional().nullable(),
        color: Ht().optional().nullable(),
        footer: qb.optional().nullable(),
        image: gb.optional().nullable(),
        thumbnail: gb.optional().nullable(),
        video: pb.optional().nullable(),
        provider: Fb.optional().nullable(),
        author: Hb.optional().nullable(),
        fields: sI(fe).optional().nullable()
      }),
      Ie = DI({
        count: Ht(),
        me: II(),
        emoji: Pb
      }),
      be = DI({
        type: Ht(),
        party_id: Ft().optional().nullable()
      }),
      ee = DI({
        id: Ft(),
        cover_image: Ft().optional().nullable(),
        description: Ft(),
        icon: Ft().optional().nullable(),
        name: Ft()
      }),
      Le = DI({
        message_id: Ft().optional().nullable(),
        channel_id: Ft().optional().nullable(),
        guild_id: Ft().optional().nullable()
      }),
      ne = DI({
        id: Ft(),
        channel_id: Ft(),
        guild_id: Ft().optional().nullable(),
        author: Vb.optional().nullable(),
        member: jb.optional().nullable(),
        content: Ft(),
        timestamp: Ft(),
        edited_timestamp: Ft().optional().nullable(),
        tts: II(),
        mention_everyone: II(),
        mentions: sI(Vb),
        mention_roles: sI(Ft()),
        mention_channels: sI(Mb),
        attachments: sI(Wb),
        embeds: sI(te),
        reactions: sI(Ie).optional().nullable(),
        nonce: uI([Ft(), Ht()]).optional().nullable(),
        pinned: II(),
        webhook_id: Ft().optional().nullable(),
        type: Ht(),
        activity: be.optional().nullable(),
        application: ee.optional().nullable(),
        message_reference: Le.optional().nullable(),
        flags: Ht().optional().nullable(),
        stickers: sI(aI()).optional().nullable(),
        referenced_message: aI().optional().nullable()
      }),
      Ee = DI({
        id: Ft(),
        name: Ft()
      }),
      ae = DI({
        type: bb({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: Ht(),
        name: Ft()
      }),
      de = DI({
        type: bb({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: II(),
        threshold: Ht(),
        shortcut: sI(ae),
        delay: Ht()
      }),
      ce = DI({
        device_id: Ft(),
        volume: Ht(),
        available_devices: sI(Ee)
      }),
      se = (DI({
        type: bb({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: Ft(),
        vendor: DI({
          name: Ft(),
          url: Ft()
        }),
        model: DI({
          name: Ft(),
          url: Ft()
        }),
        related: sI(Ft()),
        echo_cancellation: II().optional().nullable(),
        noise_suppression: II().optional().nullable(),
        automatic_gain_control: II().optional().nullable(),
        hardware_mute: II().optional().nullable()
      }), DI({
        id: Ft(),
        name: Ft(),
        type: bb({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: DI({
          amount: Ht(),
          currency: Ft()
        }),
        application_id: Ft(),
        flags: Ht(),
        release_date: Ft().nullable()
      })),
      De = DI({
        id: Ft(),
        sku_id: Ft(),
        application_id: Ft(),
        user_id: Ft(),
        gift_code_flags: Ht(),
        type: bb({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: Ft().optional().nullable(),
        branches: sI(Ft()).optional().nullable(),
        starts_at: Ft().optional().nullable(),
        ends_at: Ft().optional().nullable(),
        parent_id: Ft().optional().nullable(),
        consumed: II().optional().nullable(),
        deleted: II().optional().nullable(),
        gift_code_batch_id: Ft().optional().nullable()
      }),
      ze = (bb({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), bb({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      ue = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      Xe = (bb(ue), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      oe = (bb(Xe), "ERROR");
    var Ce;
    ! function(ff) {
      ff.READY = "READY", ff.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", ff.SPEAKING_START = "SPEAKING_START", ff.SPEAKING_STOP = "SPEAKING_STOP", ff.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", ff.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", ff.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", ff.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", ff.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", ff.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", ff.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", ff.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", ff.ACTIVITY_JOIN = "ACTIVITY_JOIN", ff.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(Ce || (Ce = {}));
    const we = Ab.extend({
        evt: KI(Ce),
        nonce: Ft().nullable(),
        cmd: OI(Qb),
        data: DI({}).passthrough()
      }),
      Ue = Ab.extend({
        evt: OI(oe),
        data: DI({
          code: Ht(),
          message: Ft().optional()
        }).passthrough(),
        cmd: KI(Yb),
        nonce: Ft().nullable()
      }),
      Je = we.extend({
        evt: Ft()
      }),
      re = uI([we, Je, Ue]);
    const Te = {
      [Ce.READY]: {
        payload: we.extend({
          evt: OI(Ce.READY),
          data: DI({
            v: Ht(),
            config: DI({
              cdn_host: Ft().optional(),
              api_endpoint: Ft(),
              environment: Ft()
            }),
            user: DI({
              id: Ft(),
              username: Ft(),
              discriminator: Ft(),
              avatar: Ft().optional()
            }).optional()
          })
        })
      },
      [Ce.VOICE_STATE_UPDATE]: {
        payload: we.extend({
          evt: OI(Ce.VOICE_STATE_UPDATE),
          data: mb
        }),
        subscribeArgs: DI({
          channel_id: Ft()
        })
      },
      [Ce.SPEAKING_START]: {
        payload: we.extend({
          evt: OI(Ce.SPEAKING_START),
          data: DI({
            lobby_id: Ft().optional(),
            channel_id: Ft().optional(),
            user_id: Ft()
          })
        }),
        subscribeArgs: DI({
          lobby_id: Ft().nullable().optional(),
          channel_id: Ft().nullable().optional()
        })
      },
      [Ce.SPEAKING_STOP]: {
        payload: we.extend({
          evt: OI(Ce.SPEAKING_STOP),
          data: DI({
            lobby_id: Ft().optional(),
            channel_id: Ft().optional(),
            user_id: Ft()
          })
        }),
        subscribeArgs: DI({
          lobby_id: Ft().nullable().optional(),
          channel_id: Ft().nullable().optional()
        })
      },
      [Ce.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: we.extend({
          evt: OI(Ce.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: DI({
            layout_mode: bb(Xe)
          })
        })
      },
      [Ce.ORIENTATION_UPDATE]: {
        payload: we.extend({
          evt: OI(Ce.ORIENTATION_UPDATE),
          data: DI({
            screen_orientation: bb(ue),
            orientation: KI(fb)
          })
        })
      },
      [Ce.CURRENT_USER_UPDATE]: {
        payload: we.extend({
          evt: OI(Ce.CURRENT_USER_UPDATE),
          data: Vb
        })
      },
      [Ce.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: we.extend({
          evt: OI(Ce.CURRENT_GUILD_MEMBER_UPDATE),
          data: Rb
        }),
        subscribeArgs: DI({
          guild_id: Ft()
        })
      },
      [Ce.ENTITLEMENT_CREATE]: {
        payload: we.extend({
          evt: OI(Ce.ENTITLEMENT_CREATE),
          data: DI({
            entitlement: De
          })
        })
      },
      [Ce.THERMAL_STATE_UPDATE]: {
        payload: we.extend({
          evt: OI(Ce.THERMAL_STATE_UPDATE),
          data: DI({
            thermal_state: ze
          })
        })
      },
      [Ce.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: we.extend({
          evt: OI(Ce.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: DI({
            participants: db.shape.participants
          })
        })
      },
      [Ce.RELATIONSHIP_UPDATE]: {
        payload: we.extend({
          evt: OI(Ce.RELATIONSHIP_UPDATE),
          data: Sb
        })
      },
      [Ce.ACTIVITY_JOIN]: {
        payload: we.extend({
          evt: OI(Ce.ACTIVITY_JOIN),
          data: DI({
            applicationId: Ft(),
            secret: Ft()
          })
        })
      },
      [Ce.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: we.extend({
          evt: OI(Ce.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: DI({
            quest_id: Ft(),
            is_enrolled: II(),
            enrolled_at: Ft().date()
          })
        })
      }
    };
    const Oe = DI({}).nullable(),
      ke = DI({
        code: Ft()
      }),
      Ke = DI({
        guilds: sI(DI({
          id: Ft(),
          name: Ft()
        }))
      }),
      le = DI({
        id: Ft(),
        name: Ft(),
        icon_url: Ft().optional(),
        members: sI(jb)
      }),
      Be = DI({
        id: Ft(),
        type: bb(Gb),
        guild_id: Ft().optional().nullable(),
        name: Ft().optional().nullable(),
        topic: Ft().optional().nullable(),
        bitrate: Ht().optional().nullable(),
        user_limit: Ht().optional().nullable(),
        position: Ht().optional().nullable(),
        voice_states: sI(mb),
        messages: sI(ne)
      }),
      Qe = DI({
        channels: sI(Zb)
      }),
      Ye = (Be.nullable(), Be.nullable()),
      Ae = Be.nullable(),
      Se = (DI({
        input: ce,
        output: ce,
        mode: de,
        automatic_gain_control: II(),
        echo_cancellation: II(),
        noise_suppression: II(),
        qos: II(),
        silence_warning: II(),
        deaf: II(),
        mute: II()
      }), DI({
        evt: Ft()
      })),
      Ve = DI({
        shortcut: ae
      }),
      je = vb,
      Re = DI({
        skus: sI(se)
      }),
      Pe = DI({
        entitlements: sI(De)
      }),
      ye = sI(De).nullable(),
      me = DI({
        use_interactive_pip: II()
      }),
      he = DI({
        locale: Ft()
      }),
      ve = DI({
        enabled: II()
      }),
      Ne = DI({
        permissions: tI().or(Ft())
      }),
      Ge = eb(DI({
        opened: II().or(nI())
      }).default({
        opened: null
      })),
      Ze = DI({
        iosKeyboardResizesView: QI(II())
      }),
      xe = Ab.extend({
        cmd: KI(Yb),
        evt: nI()
      });

    function ie(ff) {
      let {
        cmd: tf,
        data: If
      } = ff;
      switch (tf) {
        case Yb.AUTHORIZE:
          return ke.parse(If);
        case Yb.CAPTURE_SHORTCUT:
          return Ve.parse(If);
        case Yb.ENCOURAGE_HW_ACCELERATION:
          return ve.parse(If);
        case Yb.GET_CHANNEL:
          return Be.parse(If);
        case Yb.GET_CHANNELS:
          return Qe.parse(If);
        case Yb.GET_CHANNEL_PERMISSIONS:
          return Ne.parse(If);
        case Yb.GET_GUILD:
          return le.parse(If);
        case Yb.GET_GUILDS:
          return Ke.parse(If);
        case Yb.GET_PLATFORM_BEHAVIORS:
          return Ze.parse(If);
        case Yb.GET_CHANNEL:
          return Be.parse(If);
        case Yb.SELECT_TEXT_CHANNEL:
          return Ae.parse(If);
        case Yb.SELECT_VOICE_CHANNEL:
          return Ye.parse(If);
        case Yb.SET_ACTIVITY:
          return je.parse(If);
        case Yb.GET_SKUS_EMBEDDED:
          return Re.parse(If);
        case Yb.GET_ENTITLEMENTS_EMBEDDED:
          return Pe.parse(If);
        case Yb.SET_CONFIG:
          return me.parse(If);
        case Yb.START_PURCHASE:
          return ye.parse(If);
        case Yb.SUBSCRIBE:
        case Yb.UNSUBSCRIBE:
          return Se.parse(If);
        case Yb.USER_SETTINGS_GET_LOCALE:
          return he.parse(If);
        case Yb.OPEN_EXTERNAL_LINK:
          return Ge.parse(If);
        case Yb.SET_ORIENTATION_LOCK_STATE:
        case Yb.SET_CERTIFIED_DEVICES:
        case Yb.SEND_ANALYTICS_EVENT:
        case Yb.OPEN_INVITE_DIALOG:
        case Yb.CAPTURE_LOG:
        case Yb.GET_SKUS:
        case Yb.GET_ENTITLEMENTS:
          return Oe.parse(If);
        case Yb.AUTHENTICATE:
        case Yb.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case Yb.GET_QUEST:
        case Yb.GET_QUEST_ENROLLMENT_STATUS:
        case Yb.GET_RELATIONSHIPS:
        case Yb.GET_USER:
        case Yb.INITIATE_IMAGE_UPLOAD:
        case Yb.INVITE_USER_EMBEDDED:
        case Yb.OPEN_SHARE_MOMENT_DIALOG:
        case Yb.QUEST_START_TIMER:
        case Yb.REQUEST_PROXY_TICKET_REFRESH:
        case Yb.SHARE_INTERACTION:
        case Yb.SHARE_LINK:
          const {
            response: ff
          } = Bb[tf];
          return ff.parse(If);
        default:
          ! function(ff, tf) {
            throw tf
          }(0, new Error(`Unrecognized command ${tf}`))
      }
    }
    DI({
      frame_id: Ft(),
      platform: KI(tb).optional().nullable()
    }), DI({
      v: OI(1),
      encoding: OI("json").optional(),
      client_id: Ft(),
      frame_id: Ft()
    });
    const Me = DI({
        code: Ht(),
        message: Ft().optional()
      }),
      We = DI({
        evt: Ft().nullable(),
        nonce: Ft().nullable(),
        data: aI().nullable(),
        cmd: Ft()
      }).passthrough();

    function qe(ff) {
      const tf = We.parse(ff);
      return null != tf.evt ? tf.evt === oe ? Ue.parse(tf) : function(ff) {
        const tf = ff.evt;
        if (!(tf in Ce)) throw new Error(`Unrecognized event type ${ff.evt}`);
        return Te[tf].payload.parse(ff)
      }(re.parse(tf)) : function(ff) {
        return Object.assign(Object.assign({}, ff), {
          data: ie(ff)
        })
      }(xe.passthrough().parse(tf))
    }

    function ge(ff, tf, If) {
      let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const ef = Ab.extend({
        cmd: OI(tf),
        data: If
      });
      return async If => {
        const Lf = await ff({
          cmd: tf,
          args: If,
          transfer: bf(If)
        });
        return ef.parse(Lf).data
      }
    }

    function pe(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const If = Bb[ff].response,
        bf = Ab.extend({
          cmd: OI(ff),
          data: If
        });
      return If => async ef => {
        const Lf = await If({
          cmd: ff,
          args: ef,
          transfer: tf(ef)
        });
        return bf.parse(Lf).data
      }
    }
    const Fe = ff => ge(ff, Yb.AUTHORIZE, ke),
      He = ff => ge(ff, Yb.CAPTURE_LOG, Oe),
      fL = ff => ge(ff, Yb.ENCOURAGE_HW_ACCELERATION, ve),
      tL = ff => ge(ff, Yb.GET_CHANNEL, Be),
      IL = ff => ge(ff, Yb.GET_ENTITLEMENTS_EMBEDDED, Pe),
      bL = ff => ge(ff, Yb.GET_SKUS_EMBEDDED, Re),
      eL = ff => ge(ff, Yb.GET_CHANNEL_PERMISSIONS, Ne),
      LL = ff => ge(ff, Yb.GET_PLATFORM_BEHAVIORS, Ze),
      nL = ff => ge(ff, Yb.OPEN_EXTERNAL_LINK, Ge),
      EL = ff => ge(ff, Yb.OPEN_INVITE_DIALOG, Oe);
    vb.wz({
      state: !0,
      state_url: !0,
      details: !0,
      details_url: !0,
      timestamps: !0,
      assets: !0,
      party: !0,
      secrets: !0,
      instance: !0,
      type: !0
    }).extend({
      type: vb.shape.type.optional(),
      instance: vb.shape.instance.optional()
    }).nullable();
    const aL = ff => ge(ff, Yb.SET_ACTIVITY, je),
      dL = ff => ge(ff, Yb.SET_CONFIG, me);
    const cL = ff => ({
        lock_state: ff.lock_state,
        picture_in_picture_lock_state: ff.picture_in_picture_lock_state
      }),
      sL = ff => function(ff) {
        let {
          sendCommand: tf,
          cmd: If,
          response: bf,
          fallbackTransform: ef,
          transferTransform: Lf = () => {}
        } = ff;
        const nf = Ab.extend({
          cmd: OI(If),
          data: bf
        });
        return async ff => {
          try {
            const bf = await tf({
              cmd: If,
              args: ff,
              transfer: Lf(ff)
            });
            return nf.parse(bf).data
          } catch (bf) {
            if (bf.code === HI.INVALID_PAYLOAD) {
              const bf = ef(ff),
                Ef = await tf({
                  cmd: If,
                  args: bf,
                  transfer: Lf(bf)
                });
              return nf.parse(Ef).data
            }
            throw bf
          }
        }
      }({
        sendCommand: ff,
        cmd: Yb.SET_ORIENTATION_LOCK_STATE,
        response: Oe,
        fallbackTransform: cL
      }),
      DL = ff => ge(ff, Yb.START_PURCHASE, ye),
      zL = ff => ge(ff, Yb.USER_SETTINGS_GET_LOCALE, he),
      uL = pe(kb.AUTHENTICATE),
      XL = pe(kb.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      oL = pe(kb.GET_QUEST),
      CL = pe(kb.GET_QUEST_ENROLLMENT_STATUS),
      wL = pe(kb.GET_RELATIONSHIPS),
      UL = pe(kb.GET_USER),
      JL = pe(kb.INITIATE_IMAGE_UPLOAD),
      rL = pe(kb.INVITE_USER_EMBEDDED),
      TL = pe(kb.OPEN_SHARE_MOMENT_DIALOG),
      OL = pe(kb.QUEST_START_TIMER),
      kL = pe(kb.REQUEST_PROXY_TICKET_REFRESH),
      KL = pe(kb.SHARE_INTERACTION),
      lL = pe(kb.SHARE_LINK);
    class BL extends Error {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(tf), this.code = ff, this.message = tf, this.name = "Discord SDK Error"
      }
    }
    const QL = ["log", "warn", "debug", "info", "error"];
    var YL = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let AL;
    const SL = new Uint8Array(16);
    const VL = [];
    for (let Tn = 0; Tn < 256; ++Tn) VL.push((Tn + 256).toString(16).slice(1));

    function jL(ff, tf, If) {
      if (YL.randomUUID && !tf && !ff) return YL.randomUUID();
      const bf = (ff = ff || {}).random ?? ff.rng?.() ?? function() {
        if (!AL) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          AL = crypto.getRandomValues.bind(crypto)
        }
        return AL(SL)
      }();
      if (bf.length < 16) throw new Error("Random bytes length must be >= 16");
      return bf[6] = 15 & bf[6] | 64, bf[8] = 63 & bf[8] | 128,
        function(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (VL[ff[tf + 0]] + VL[ff[tf + 1]] + VL[ff[tf + 2]] + VL[ff[tf + 3]] + "-" + VL[ff[tf + 4]] + VL[ff[tf + 5]] + "-" + VL[ff[tf + 6]] + VL[ff[tf + 7]] + "-" + VL[ff[tf + 8]] + VL[ff[tf + 9]] + "-" + VL[ff[tf + 10]] + VL[ff[tf + 11]] + VL[ff[tf + 12]] + VL[ff[tf + 13]] + VL[ff[tf + 14]] + VL[ff[tf + 15]]).toLowerCase()
        }(bf)
    }
    var RL;
    ! function(ff) {
      ff[ff.HANDSHAKE = 0] = "HANDSHAKE", ff[ff.FRAME = 1] = "FRAME", ff[ff.CLOSE = 2] = "CLOSE", ff[ff.HELLO = 3] = "HELLO"
    }(RL || (RL = {}));
    const PL = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class yL {
      getTransfer(ff) {
        var tf;
        switch (ff.cmd) {
          case Yb.SUBSCRIBE:
          case Yb.UNSUBSCRIBE:
            return;
          default:
            return null !== (tf = ff.transfer) && void 0 !== tf ? tf : void 0
        }
      }
      constructor(ff, tf) {
        var If;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new Df, this.pendingCommands = new Map, this.sendCommand = ff => {
            var tf;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const If = jL();
            null === (tf = this.source) || void 0 === tf || tf.postMessage([RL.FRAME, Object.assign(Object.assign({}, ff), {
              nonce: If
            })], this.sourceOrigin, this.getTransfer(ff));
            return new Promise(((ff, tf) => {
              this.pendingCommands.set(If, {
                resolve: ff,
                reject: tf
              })
            }))
          }, this.commands = (If = this.sendCommand, {
            authorize: Fe(If),
            captureLog: He(If),
            encourageHardwareAcceleration: fL(If),
            getChannel: tL(If),
            getChannelPermissions: eL(If),
            getEntitlements: IL(If),
            getPlatformBehaviors: LL(If),
            getSkus: bL(If),
            openExternalLink: nL(If),
            openInviteDialog: EL(If),
            setActivity: aL(If),
            setConfig: dL(If),
            setOrientationLockState: sL(If),
            startPurchase: DL(If),
            userSettingsGetLocale: zL(If),
            getInstanceConnectedParticipants: XL(If),
            authenticate: uL(If),
            getActivityInstanceConnectedParticipants: XL(If),
            getQuest: oL(If),
            getQuestEnrollmentStatus: CL(If),
            getRelationships: wL(If),
            getUser: UL(If),
            initiateImageUpload: JL(If),
            inviteUserEmbedded: rL(If),
            openShareMomentDialog: TL(If),
            questStartTimer: OL(If),
            requestProxyTicketRefresh: kL(If),
            shareInteraction: KL(If),
            shareLink: lL(If)
          }), this.handleMessage = ff => {
            if (!PL.has(ff.origin)) return;
            const tf = ff.data;
            if (!Array.isArray(tf)) return;
            const [If, bf] = tf;
            switch (If) {
              case RL.HELLO:
                return;
              case RL.CLOSE:
                return this.handleClose(bf);
              case RL.HANDSHAKE:
                return this.handleHandshake();
              case RL.FRAME:
                return this.handleFrame(bf);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = ff, this.configuration = null !== tf && void 0 !== tf ? tf : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = tb.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const bf = new URLSearchParams(this._getSearch()),
          ef = bf.get("frame_id");
        if (!ef) throw new Error("frame_id query param is not defined");
        this.frameId = ef;
        const Lf = bf.get("instance_id");
        if (!Lf) throw new Error("instance_id query param is not defined");
        this.instanceId = Lf;
        const nf = bf.get("platform");
        if (!nf) throw new Error("platform query param is not defined");
        if (nf !== tb.DESKTOP && nf !== tb.MOBILE) throw new Error(`Invalid query param "platform" of "${nf}". Valid values are "${tb.DESKTOP}" or "${tb.MOBILE}"`);
        this.platform = nf, this.customId = bf.get("custom_id"), this.referrerId = bf.get("referrer_id"), this.guildId = bf.get("guild_id"), this.channelId = bf.get("channel_id"), this.locationId = bf.get("location_id"), this.mobileAppVersion = bf.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var ff;
          return [null !== (ff = window.parent.opener) && void 0 !== ff ? ff : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(ff, tf) {
        var If;
        window.removeEventListener("message", this.handleMessage);
        const bf = jL();
        null === (If = this.source) || void 0 === If || If.postMessage([RL.CLOSE, {
          code: ff,
          message: tf,
          nonce: bf
        }], this.sourceOrigin)
      }
      async subscribe(ff, tf) {
        for (var If = arguments.length, bf = new Array(If > 2 ? If - 2 : 0), ef = 2; ef < If; ef++) bf[ef - 2] = arguments[ef];
        const [Lf] = bf, nf = this.eventBus.listenerCount(ff), Ef = this.eventBus.on(ff, tf);
        return Object.values(Ce).includes(ff) && ff !== Ce.READY && 0 === nf && await this.sendCommand({
          cmd: Yb.SUBSCRIBE,
          args: Lf,
          evt: ff
        }), Ef
      }
      async unsubscribe(ff, tf) {
        for (var If = arguments.length, bf = new Array(If > 2 ? If - 2 : 0), ef = 2; ef < If; ef++) bf[ef - 2] = arguments[ef];
        const [Lf] = bf;
        return ff !== Ce.READY && 1 === this.eventBus.listenerCount(ff) && await this.sendCommand({
          cmd: Yb.UNSUBSCRIBE,
          evt: ff,
          args: Lf
        }), this.eventBus.off(ff, tf)
      }
      async ready() {
        this.isReady || await new Promise((ff => {
          this.eventBus.once(Ce.READY, ff)
        }))
      }
      parseMajorMobileVersion() {
        if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
          return parseInt(this.mobileAppVersion.split(".")[0])
        } catch (ff) {
          return -1
        }
        return -1
      }
      handshake() {
        var ff;
        const tf = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          If = this.parseMajorMobileVersion();
        (this.platform === tb.DESKTOP || If >= 250) && (tf.sdk_version = this.sdkVersion), null === (ff = this.source) || void 0 === ff || ff.postMessage([RL.HANDSHAKE, tf], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(Ce.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const ff = (ff, tf) => {
          this.commands.captureLog({
            level: ff,
            message: tf
          })
        };
        QL.forEach((tf => {
          ! function(ff, tf, If) {
            const bf = ff[tf],
              ef = ff;
            bf && (ff[tf] = function() {
              const ff = [].slice.call(arguments),
                Lf = "" + ff.join(" ");
              If(tf, Lf), bf.apply(ef, ff)
            })
          }(console, tf, ff)
        }))
      }
      handleClose(ff) {
        Me.parse(ff)
      }
      handleHandshake() {}
      handleFrame(ff) {
        var tf, If;
        let bf;
        try {
          bf = qe(ff)
        } catch (ef) {
          return console.error("Failed to parse", ff), void console.error(ef)
        }
        if ("DISPATCH" === bf.cmd) this.eventBus.emit(bf.evt, bf.data);
        else {
          if (bf.evt === oe) {
            if (null != bf.nonce) return null === (tf = this.pendingCommands.get(bf.nonce)) || void 0 === tf || tf.reject(bf.data), void this.pendingCommands.delete(bf.nonce);
            this.eventBus.emit("error", new BL(bf.data.code, bf.data.message))
          }
          if (null == bf.nonce) return void console.error("Missing nonce", ff);
          null === (If = this.pendingCommands.get(bf.nonce)) || void 0 === If || If.resolve(bf), this.pendingCommands.delete(bf.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var mL, hL = 1e9,
      vL = !0,
      NL = "[DecimalError] ",
      GL = NL + "Invalid argument: ",
      ZL = NL + "Exponent out of range: ",
      xL = Math.floor,
      iL = Math.pow,
      ML = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      WL = 1e7,
      qL = 9007199254740991,
      gL = xL(1286742750677284.5),
      pL = {};

    function FL(ff, tf) {
      var If, bf, ef, Lf, nf, Ef, af, df, sf = ff.constructor,
        Df = sf.precision;
      if (!ff.s || !tf.s) return tf.s || (tf = new sf(ff)), vL ? an(tf, Df) : tf;
      if (af = ff.d, df = tf.d, nf = ff.e, ef = tf.e, af = af.slice(), Lf = nf - ef) {
        for (Lf < 0 ? (bf = af, Lf = -Lf, Ef = df.length) : (bf = df, ef = nf, Ef = af.length), Lf > (Ef = (nf = Math.ceil(Df / 7)) > Ef ? nf + 1 : Ef + 1) && (Lf = Ef, bf.length = 1), bf.reverse(); Lf--;) bf.push(0);
        bf.reverse()
      }
      for ((Ef = af.length) - (Lf = df.length) < 0 && (Lf = Ef, bf = df, df = af, af = bf), If = 0; Lf;) If = (af[--Lf] = af[Lf] + df[Lf] + If) / WL | 0, af[Lf] %= WL;
      for (If && (af.unshift(If), ++ef), Ef = af.length; 0 == af[--Ef];) af.pop();
      return tf.d = af, tf.e = ef, vL ? an(tf, Df) : tf
    }

    function HL(ff, tf, If) {
      if (ff !== ~~ff || ff < tf || ff > If) throw Error(GL + ff)
    }

    function fn(ff) {
      var tf, If, bf, ef = ff.length - 1,
        Lf = "",
        nf = ff[0];
      if (ef > 0) {
        for (Lf += nf, tf = 1; tf < ef; tf++)(If = 7 - (bf = ff[tf] + "").length) && (Lf += Ln(If)), Lf += bf;
        (If = 7 - (bf = (nf = ff[tf]) + "").length) && (Lf += Ln(If))
      } else if (0 === nf) return "0";
      for (; nf % 10 === 0;) nf /= 10;
      return Lf + nf
    }
    pL.absoluteValue = pL.abs = function() {
      var ff = new this.constructor(this);
      return ff.s && (ff.s = 1), ff
    }, pL.comparedTo = pL.cmp = function(ff) {
      var tf, If, bf, ef, Lf = this;
      if (ff = new Lf.constructor(ff), Lf.s !== ff.s) return Lf.s || -ff.s;
      if (Lf.e !== ff.e) return Lf.e > ff.e ^ Lf.s < 0 ? 1 : -1;
      for (tf = 0, If = (bf = Lf.d.length) < (ef = ff.d.length) ? bf : ef; tf < If; ++tf)
        if (Lf.d[tf] !== ff.d[tf]) return Lf.d[tf] > ff.d[tf] ^ Lf.s < 0 ? 1 : -1;
      return bf === ef ? 0 : bf > ef ^ Lf.s < 0 ? 1 : -1
    }, pL.decimalPlaces = pL.dp = function() {
      var ff = this,
        tf = ff.d.length - 1,
        If = 7 * (tf - ff.e);
      if (tf = ff.d[tf])
        for (; tf % 10 == 0; tf /= 10) If--;
      return If < 0 ? 0 : If
    }, pL.dividedBy = pL.div = function(ff) {
      return tn(this, new this.constructor(ff))
    }, pL.dividedToIntegerBy = pL.idiv = function(ff) {
      var tf = this.constructor;
      return an(tn(this, new tf(ff), 0, 1), tf.precision)
    }, pL.equals = pL.eq = function(ff) {
      return !this.cmp(ff)
    }, pL.exponent = function() {
      return bn(this)
    }, pL.greaterThan = pL.gt = function(ff) {
      return this.cmp(ff) > 0
    }, pL.greaterThanOrEqualTo = pL.gte = function(ff) {
      return this.cmp(ff) >= 0
    }, pL.isInteger = pL.isint = function() {
      return this.e > this.d.length - 2
    }, pL.isNegative = pL.isneg = function() {
      return this.s < 0
    }, pL.isPositive = pL.ispos = function() {
      return this.s > 0
    }, pL.isZero = function() {
      return 0 === this.s
    }, pL.lessThan = pL.lt = function(ff) {
      return this.cmp(ff) < 0
    }, pL.lessThanOrEqualTo = pL.lte = function(ff) {
      return this.cmp(ff) < 1
    }, pL.logarithm = pL.log = function(ff) {
      var tf, If = this,
        bf = If.constructor,
        ef = bf.precision,
        Lf = ef + 5;
      if (void 0 === ff) ff = new bf(10);
      else if ((ff = new bf(ff)).s < 1 || ff.eq(mL)) throw Error(NL + "NaN");
      if (If.s < 1) throw Error(NL + (If.s ? "NaN" : "-Infinity"));
      return If.eq(mL) ? new bf(0) : (vL = !1, tf = tn(nn(If, Lf), nn(ff, Lf), Lf), vL = !0, an(tf, ef))
    }, pL.minus = pL.sub = function(ff) {
      var tf = this;
      return ff = new tf.constructor(ff), tf.s == ff.s ? dn(tf, ff) : FL(tf, (ff.s = -ff.s, ff))
    }, pL.modulo = pL.mod = function(ff) {
      var tf, If = this,
        bf = If.constructor,
        ef = bf.precision;
      if (!(ff = new bf(ff)).s) throw Error(NL + "NaN");
      return If.s ? (vL = !1, tf = tn(If, ff, 0, 1).times(ff), vL = !0, If.minus(tf)) : an(new bf(If), ef)
    }, pL.naturalExponential = pL.exp = function() {
      return In(this)
    }, pL.naturalLogarithm = pL.ln = function() {
      return nn(this)
    }, pL.negated = pL.neg = function() {
      var ff = new this.constructor(this);
      return ff.s = -ff.s || 0, ff
    }, pL.plus = pL.add = function(ff) {
      var tf = this;
      return ff = new tf.constructor(ff), tf.s == ff.s ? FL(tf, ff) : dn(tf, (ff.s = -ff.s, ff))
    }, pL.precision = pL.sd = function(ff) {
      var tf, If, bf, ef = this;
      if (void 0 !== ff && ff !== !!ff && 1 !== ff && 0 !== ff) throw Error(GL + ff);
      if (tf = bn(ef) + 1, If = 7 * (bf = ef.d.length - 1) + 1, bf = ef.d[bf]) {
        for (; bf % 10 == 0; bf /= 10) If--;
        for (bf = ef.d[0]; bf >= 10; bf /= 10) If++
      }
      return ff && tf > If ? tf : If
    }, pL.squareRoot = pL.sqrt = function() {
      var ff, tf, If, bf, ef, Lf, nf, Ef = this,
        af = Ef.constructor;
      if (Ef.s < 1) {
        if (!Ef.s) return new af(0);
        throw Error(NL + "NaN")
      }
      for (ff = bn(Ef), vL = !1, 0 == (ef = Math.sqrt(+Ef)) || ef == 1 / 0 ? (((tf = fn(Ef.d)).length + ff) % 2 == 0 && (tf += "0"), ef = Math.sqrt(tf), ff = xL((ff + 1) / 2) - (ff < 0 || ff % 2), bf = new af(tf = ef == 1 / 0 ? "5e" + ff : (tf = ef.toExponential()).slice(0, tf.indexOf("e") + 1) + ff)) : bf = new af(ef.toString()), ef = nf = (If = af.precision) + 3;;)
        if (bf = (Lf = bf).plus(tn(Ef, Lf, nf + 2)).times(.5), fn(Lf.d).slice(0, nf) === (tf = fn(bf.d)).slice(0, nf)) {
          if (tf = tf.slice(nf - 3, nf + 1), ef == nf && "4999" == tf) {
            if (an(Lf, If + 1, 0), Lf.times(Lf).eq(Ef)) {
              bf = Lf;
              break
            }
          } else if ("9999" != tf) break;
          nf += 4
        } return vL = !0, an(bf, If)
    }, pL.times = pL.mul = function(ff) {
      var tf, If, bf, ef, Lf, nf, Ef, af, df, sf = this,
        Df = sf.constructor,
        zf = sf.d,
        uf = (ff = new Df(ff)).d;
      if (!sf.s || !ff.s) return new Df(0);
      for (ff.s *= sf.s, If = sf.e + ff.e, (af = zf.length) < (df = uf.length) && (Lf = zf, zf = uf, uf = Lf, nf = af, af = df, df = nf), Lf = [], bf = nf = af + df; bf--;) Lf.push(0);
      for (bf = df; --bf >= 0;) {
        for (tf = 0, ef = af + bf; ef > bf;) Ef = Lf[ef] + uf[bf] * zf[ef - bf - 1] + tf, Lf[ef--] = Ef % WL | 0, tf = Ef / WL | 0;
        Lf[ef] = (Lf[ef] + tf) % WL | 0
      }
      for (; !Lf[--nf];) Lf.pop();
      return tf ? ++If : Lf.shift(), ff.d = Lf, ff.e = If, vL ? an(ff, Df.precision) : ff
    }, pL.toDecimalPlaces = pL.todp = function(ff, tf) {
      var If = this,
        bf = If.constructor;
      return If = new bf(If), void 0 === ff ? If : (HL(ff, 0, hL), void 0 === tf ? tf = bf.rounding : HL(tf, 0, 8), an(If, ff + bn(If) + 1, tf))
    }, pL.toExponential = function(ff, tf) {
      var If, bf = this,
        ef = bf.constructor;
      return void 0 === ff ? If = cn(bf, !0) : (HL(ff, 0, hL), void 0 === tf ? tf = ef.rounding : HL(tf, 0, 8), If = cn(bf = an(new ef(bf), ff + 1, tf), !0, ff + 1)), If
    }, pL.toFixed = function(ff, tf) {
      var If, bf, ef = this,
        Lf = ef.constructor;
      return void 0 === ff ? cn(ef) : (HL(ff, 0, hL), void 0 === tf ? tf = Lf.rounding : HL(tf, 0, 8), If = cn((bf = an(new Lf(ef), ff + bn(ef) + 1, tf)).abs(), !1, ff + bn(bf) + 1), ef.isneg() && !ef.isZero() ? "-" + If : If)
    }, pL.toInteger = pL.toint = function() {
      var ff = this,
        tf = ff.constructor;
      return an(new tf(ff), bn(ff) + 1, tf.rounding)
    }, pL.toNumber = function() {
      return +this
    }, pL.toPower = pL.pow = function(ff) {
      var tf, If, bf, ef, Lf, nf, Ef = this,
        af = Ef.constructor,
        df = +(ff = new af(ff));
      if (!ff.s) return new af(mL);
      if (!(Ef = new af(Ef)).s) {
        if (ff.s < 1) throw Error(NL + "Infinity");
        return Ef
      }
      if (Ef.eq(mL)) return Ef;
      if (bf = af.precision, ff.eq(mL)) return an(Ef, bf);
      if (nf = (tf = ff.e) >= (If = ff.d.length - 1), Lf = Ef.s, nf) {
        if ((If = df < 0 ? -df : df) <= qL) {
          for (ef = new af(mL), tf = Math.ceil(bf / 7 + 4), vL = !1; If % 2 && sn((ef = ef.times(Ef)).d, tf), 0 !== (If = xL(If / 2));) sn((Ef = Ef.times(Ef)).d, tf);
          return vL = !0, ff.s < 0 ? new af(mL).div(ef) : an(ef, bf)
        }
      } else if (Lf < 0) throw Error(NL + "NaN");
      return Lf = Lf < 0 && 1 & ff.d[Math.max(tf, If)] ? -1 : 1, Ef.s = 1, vL = !1, ef = ff.times(nn(Ef, bf + 12)), vL = !0, (ef = In(ef)).s = Lf, ef
    }, pL.toPrecision = function(ff, tf) {
      var If, bf, ef = this,
        Lf = ef.constructor;
      return void 0 === ff ? bf = cn(ef, (If = bn(ef)) <= Lf.toExpNeg || If >= Lf.toExpPos) : (HL(ff, 1, hL), void 0 === tf ? tf = Lf.rounding : HL(tf, 0, 8), bf = cn(ef = an(new Lf(ef), ff, tf), ff <= (If = bn(ef)) || If <= Lf.toExpNeg, ff)), bf
    }, pL.toSignificantDigits = pL.tosd = function(ff, tf) {
      var If = this.constructor;
      return void 0 === ff ? (ff = If.precision, tf = If.rounding) : (HL(ff, 1, hL), void 0 === tf ? tf = If.rounding : HL(tf, 0, 8)), an(new If(this), ff, tf)
    }, pL.toString = pL.valueOf = pL.val = pL.toJSON = pL[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var ff = this,
        tf = bn(ff),
        If = ff.constructor;
      return cn(ff, tf <= If.toExpNeg || tf >= If.toExpPos)
    };
    var tn = function() {
      function ff(ff, tf) {
        var If, bf = 0,
          ef = ff.length;
        for (ff = ff.slice(); ef--;) If = ff[ef] * tf + bf, ff[ef] = If % WL | 0, bf = If / WL | 0;
        return bf && ff.unshift(bf), ff
      }

      function tf(ff, tf, If, bf) {
        var ef, Lf;
        if (If != bf) Lf = If > bf ? 1 : -1;
        else
          for (ef = Lf = 0; ef < If; ef++)
            if (ff[ef] != tf[ef]) {
              Lf = ff[ef] > tf[ef] ? 1 : -1;
              break
            } return Lf
      }

      function If(ff, tf, If) {
        for (var bf = 0; If--;) ff[If] -= bf, bf = ff[If] < tf[If] ? 1 : 0, ff[If] = bf * WL + ff[If] - tf[If];
        for (; !ff[0] && ff.length > 1;) ff.shift()
      }
      return function(bf, ef, Lf, nf) {
        var Ef, af, df, sf, Df, zf, uf, Xf, of, Cf, wf, Uf, Jf, rf, Tf, Of, kf, Kf, lf = bf.constructor,
          Bf = bf.s == ef.s ? 1 : -1,
          Qf = bf.d,
          Yf = ef.d;
        if (!bf.s) return new lf(bf);
        if (!ef.s) throw Error(NL + "Division by zero");
        for (af = bf.e - ef.e, kf = Yf.length, Tf = Qf.length, Xf = (uf = new lf(Bf)).d = [], df = 0; Yf[df] == (Qf[df] || 0);) ++df;
        if (Yf[df] > (Qf[df] || 0) && --af, (Uf = null == Lf ? Lf = lf.precision : nf ? Lf + (bn(bf) - bn(ef)) + 1 : Lf) < 0) return new lf(0);
        if (Uf = Uf / 7 + 2 | 0, df = 0, 1 == kf)
          for (sf = 0, Yf = Yf[0], Uf++;
            (df < Tf || sf) && Uf--; df++) Jf = sf * WL + (Qf[df] || 0), Xf[df] = Jf / Yf | 0, sf = Jf % Yf | 0;
        else {
          for ((sf = WL / (Yf[0] + 1) | 0) > 1 && (Yf = ff(Yf, sf), Qf = ff(Qf, sf), kf = Yf.length, Tf = Qf.length), rf = kf, Cf = (of = Qf.slice(0, kf)).length; Cf < kf;) of [Cf++] = 0;
          (Kf = Yf.slice()).unshift(0), Of = Yf[0], Yf[1] >= WL / 2 && ++Of;
          do {
            sf = 0, (Ef = tf(Yf, of, kf, Cf)) < 0 ? (wf = of [0], kf != Cf && (wf = wf * WL + (of [1] || 0)), (sf = wf / Of | 0) > 1 ? (sf >= WL && (sf = WL - 1), 1 == (Ef = tf(Df = ff(Yf, sf), of, zf = Df.length, Cf = of.length)) && (sf--, If(Df, kf < zf ? Kf : Yf, zf))) : (0 == sf && (Ef = sf = 1), Df = Yf.slice()), (zf = Df.length) < Cf && Df.unshift(0), If(of, Df, Cf), -1 == Ef && (Ef = tf(Yf, of, kf, Cf = of.length)) < 1 && (sf++, If(of, kf < Cf ? Kf : Yf, Cf)), Cf = of.length) : 0 === Ef && (sf++, of = [0]), Xf[df++] = sf, Ef && of [0] ? of [Cf++] = Qf[rf] || 0 : (of = [Qf[rf]], Cf = 1)
          } while ((rf++ < Tf || void 0 !== of [0]) && Uf--)
        }
        return Xf[0] || Xf.shift(), uf.e = af, an(uf, nf ? Lf + bn(uf) + 1 : Lf)
      }
    }();

    function In(ff, tf) {
      var If, bf, ef, Lf, nf, Ef = 0,
        af = 0,
        df = ff.constructor,
        sf = df.precision;
      if (bn(ff) > 16) throw Error(ZL + bn(ff));
      if (!ff.s) return new df(mL);
      for (null == tf ? (vL = !1, nf = sf) : nf = tf, Lf = new df(.03125); ff.abs().gte(.1);) ff = ff.times(Lf), af += 5;
      for (nf += Math.log(iL(2, af)) / Math.LN10 * 2 + 5 | 0, If = bf = ef = new df(mL), df.precision = nf;;) {
        if (bf = an(bf.times(ff), nf), If = If.times(++Ef), fn((Lf = ef.plus(tn(bf, If, nf))).d).slice(0, nf) === fn(ef.d).slice(0, nf)) {
          for (; af--;) ef = an(ef.times(ef), nf);
          return df.precision = sf, null == tf ? (vL = !0, an(ef, sf)) : ef
        }
        ef = Lf
      }
    }

    function bn(ff) {
      for (var tf = 7 * ff.e, If = ff.d[0]; If >= 10; If /= 10) tf++;
      return tf
    }

    function en(ff, tf, If) {
      if (tf > ff.LN10.sd()) throw vL = !0, If && (ff.precision = If), Error(NL + "LN10 precision limit exceeded");
      return an(new ff(ff.LN10), tf)
    }

    function Ln(ff) {
      for (var tf = ""; ff--;) tf += "0";
      return tf
    }

    function nn(ff, tf) {
      var If, bf, ef, Lf, nf, Ef, af, df, sf, Df = 1,
        zf = ff,
        uf = zf.d,
        Xf = zf.constructor,
        of = Xf.precision;
      if (zf.s < 1) throw Error(NL + (zf.s ? "NaN" : "-Infinity"));
      if (zf.eq(mL)) return new Xf(0);
      if (null == tf ? (vL = !1, df = of) : df = tf, zf.eq(10)) return null == tf && (vL = !0), en(Xf, df);
      if (df += 10, Xf.precision = df, bf = (If = fn(uf)).charAt(0), Lf = bn(zf), !(Math.abs(Lf) < 15e14)) return af = en(Xf, df + 2, of).times(Lf + ""), zf = nn(new Xf(bf + "." + If.slice(1)), df - 10).plus(af), Xf.precision = of, null == tf ? (vL = !0, an(zf, of)) : zf;
      for (; bf < 7 && 1 != bf || 1 == bf && If.charAt(1) > 3;) bf = (If = fn((zf = zf.times(ff)).d)).charAt(0), Df++;
      for (Lf = bn(zf), bf > 1 ? (zf = new Xf("0." + If), Lf++) : zf = new Xf(bf + "." + If.slice(1)), Ef = nf = zf = tn(zf.minus(mL), zf.plus(mL), df), sf = an(zf.times(zf), df), ef = 3;;) {
        if (nf = an(nf.times(sf), df), fn((af = Ef.plus(tn(nf, new Xf(ef), df))).d).slice(0, df) === fn(Ef.d).slice(0, df)) return Ef = Ef.times(2), 0 !== Lf && (Ef = Ef.plus(en(Xf, df + 2, of).times(Lf + ""))), Ef = tn(Ef, new Xf(Df), df), Xf.precision = of, null == tf ? (vL = !0, an(Ef, of)) : Ef;
        Ef = af, ef += 2
      }
    }

    function En(ff, tf) {
      var If, bf, ef;
      for ((If = tf.indexOf(".")) > -1 && (tf = tf.replace(".", "")), (bf = tf.search(/e/i)) > 0 ? (If < 0 && (If = bf), If += +tf.slice(bf + 1), tf = tf.substring(0, bf)) : If < 0 && (If = tf.length), bf = 0; 48 === tf.charCodeAt(bf);) ++bf;
      for (ef = tf.length; 48 === tf.charCodeAt(ef - 1);) --ef;
      if (tf = tf.slice(bf, ef)) {
        if (ef -= bf, If = If - bf - 1, ff.e = xL(If / 7), ff.d = [], bf = (If + 1) % 7, If < 0 && (bf += 7), bf < ef) {
          for (bf && ff.d.push(+tf.slice(0, bf)), ef -= 7; bf < ef;) ff.d.push(+tf.slice(bf, bf += 7));
          bf = 7 - (tf = tf.slice(bf)).length
        } else bf -= ef;
        for (; bf--;) tf += "0";
        if (ff.d.push(+tf), vL && (ff.e > gL || ff.e < -gL)) throw Error(ZL + If)
      } else ff.s = 0, ff.e = 0, ff.d = [0];
      return ff
    }

    function an(ff, tf, If) {
      var bf, ef, Lf, nf, Ef, af, df, sf, Df = ff.d;
      for (nf = 1, Lf = Df[0]; Lf >= 10; Lf /= 10) nf++;
      if ((bf = tf - nf) < 0) bf += 7, ef = tf, df = Df[sf = 0];
      else {
        if ((sf = Math.ceil((bf + 1) / 7)) >= (Lf = Df.length)) return ff;
        for (df = Lf = Df[sf], nf = 1; Lf >= 10; Lf /= 10) nf++;
        ef = (bf %= 7) - 7 + nf
      }
      if (void 0 !== If && (Ef = df / (Lf = iL(10, nf - ef - 1)) % 10 | 0, af = tf < 0 || void 0 !== Df[sf + 1] || df % Lf, af = If < 4 ? (Ef || af) && (0 == If || If == (ff.s < 0 ? 3 : 2)) : Ef > 5 || 5 == Ef && (4 == If || af || 6 == If && (bf > 0 ? ef > 0 ? df / iL(10, nf - ef) : 0 : Df[sf - 1]) % 10 & 1 || If == (ff.s < 0 ? 8 : 7))), tf < 1 || !Df[0]) return af ? (Lf = bn(ff), Df.length = 1, tf = tf - Lf - 1, Df[0] = iL(10, (7 - tf % 7) % 7), ff.e = xL(-tf / 7) || 0) : (Df.length = 1, Df[0] = ff.e = ff.s = 0), ff;
      if (0 == bf ? (Df.length = sf, Lf = 1, sf--) : (Df.length = sf + 1, Lf = iL(10, 7 - bf), Df[sf] = ef > 0 ? (df / iL(10, nf - ef) % iL(10, ef) | 0) * Lf : 0), af)
        for (;;) {
          if (0 == sf) {
            (Df[0] += Lf) == WL && (Df[0] = 1, ++ff.e);
            break
          }
          if (Df[sf] += Lf, Df[sf] != WL) break;
          Df[sf--] = 0, Lf = 1
        }
      for (bf = Df.length; 0 === Df[--bf];) Df.pop();
      if (vL && (ff.e > gL || ff.e < -gL)) throw Error(ZL + bn(ff));
      return ff
    }

    function dn(ff, tf) {
      var If, bf, ef, Lf, nf, Ef, af, df, sf, Df, zf = ff.constructor,
        uf = zf.precision;
      if (!ff.s || !tf.s) return tf.s ? tf.s = -tf.s : tf = new zf(ff), vL ? an(tf, uf) : tf;
      if (af = ff.d, Df = tf.d, bf = tf.e, df = ff.e, af = af.slice(), nf = df - bf) {
        for ((sf = nf < 0) ? (If = af, nf = -nf, Ef = Df.length) : (If = Df, bf = df, Ef = af.length), nf > (ef = Math.max(Math.ceil(uf / 7), Ef) + 2) && (nf = ef, If.length = 1), If.reverse(), ef = nf; ef--;) If.push(0);
        If.reverse()
      } else {
        for ((sf = (ef = af.length) < (Ef = Df.length)) && (Ef = ef), ef = 0; ef < Ef; ef++)
          if (af[ef] != Df[ef]) {
            sf = af[ef] < Df[ef];
            break
          } nf = 0
      }
      for (sf && (If = af, af = Df, Df = If, tf.s = -tf.s), Ef = af.length, ef = Df.length - Ef; ef > 0; --ef) af[Ef++] = 0;
      for (ef = Df.length; ef > nf;) {
        if (af[--ef] < Df[ef]) {
          for (Lf = ef; Lf && 0 === af[--Lf];) af[Lf] = WL - 1;
          --af[Lf], af[ef] += WL
        }
        af[ef] -= Df[ef]
      }
      for (; 0 === af[--Ef];) af.pop();
      for (; 0 === af[0]; af.shift()) --bf;
      return af[0] ? (tf.d = af, tf.e = bf, vL ? an(tf, uf) : tf) : new zf(0)
    }

    function cn(ff, tf, If) {
      var bf, ef = bn(ff),
        Lf = fn(ff.d),
        nf = Lf.length;
      return tf ? (If && (bf = If - nf) > 0 ? Lf = Lf.charAt(0) + "." + Lf.slice(1) + Ln(bf) : nf > 1 && (Lf = Lf.charAt(0) + "." + Lf.slice(1)), Lf = Lf + (ef < 0 ? "e" : "e+") + ef) : ef < 0 ? (Lf = "0." + Ln(-ef - 1) + Lf, If && (bf = If - nf) > 0 && (Lf += Ln(bf))) : ef >= nf ? (Lf += Ln(ef + 1 - nf), If && (bf = If - ef - 1) > 0 && (Lf = Lf + "." + Ln(bf))) : ((bf = ef + 1) < nf && (Lf = Lf.slice(0, bf) + "." + Lf.slice(bf)), If && (bf = If - nf) > 0 && (ef + 1 === nf && (Lf += "."), Lf += Ln(bf))), ff.s < 0 ? "-" + Lf : Lf
    }

    function sn(ff, tf) {
      if (ff.length > tf) return ff.length = tf, !0
    }

    function Dn(ff) {
      if (!ff || "object" !== typeof ff) throw Error(NL + "Object expected");
      var tf, If, bf, ef = ["precision", 1, hL, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (tf = 0; tf < ef.length; tf += 3)
        if (void 0 !== (bf = ff[If = ef[tf]])) {
          if (!(xL(bf) === bf && bf >= ef[tf + 1] && bf <= ef[tf + 2])) throw Error(GL + If + ": " + bf);
          this[If] = bf
        } if (void 0 !== (bf = ff[If = "LN10"])) {
        if (bf != Math.LN10) throw Error(GL + If + ": " + bf);
        this[If] = new this(bf)
      }
      return this
    }
    var zn = function ff(tf) {
      var If, bf, ef;

      function Lf(ff) {
        var tf = this;
        if (!(tf instanceof Lf)) return new Lf(ff);
        if (tf.constructor = Lf, ff instanceof Lf) return tf.s = ff.s, tf.e = ff.e, void(tf.d = (ff = ff.d) ? ff.slice() : ff);
        if ("number" === typeof ff) {
          if (0 * ff !== 0) throw Error(GL + ff);
          if (ff > 0) tf.s = 1;
          else {
            if (!(ff < 0)) return tf.s = 0, tf.e = 0, void(tf.d = [0]);
            ff = -ff, tf.s = -1
          }
          return ff === ~~ff && ff < 1e7 ? (tf.e = 0, void(tf.d = [ff])) : En(tf, ff.toString())
        }
        if ("string" !== typeof ff) throw Error(GL + ff);
        if (45 === ff.charCodeAt(0) ? (ff = ff.slice(1), tf.s = -1) : tf.s = 1, !ML.test(ff)) throw Error(GL + ff);
        En(tf, ff)
      }
      if (Lf.prototype = pL, Lf.ROUND_UP = 0, Lf.ROUND_DOWN = 1, Lf.ROUND_CEIL = 2, Lf.ROUND_FLOOR = 3, Lf.ROUND_HALF_UP = 4, Lf.ROUND_HALF_DOWN = 5, Lf.ROUND_HALF_EVEN = 6, Lf.ROUND_HALF_CEIL = 7, Lf.ROUND_HALF_FLOOR = 8, Lf.clone = ff, Lf.config = Lf.set = Dn, void 0 === tf && (tf = {}), tf)
        for (ef = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], If = 0; If < ef.length;) tf.hasOwnProperty(bf = ef[If++]) || (tf[bf] = this[bf]);
      return Lf.config(tf), Lf
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    mL = new zn(1);
    var un, Xn = zn;
    ! function(ff) {
      ff.AED = "aed", ff.AFN = "afn", ff.ALL = "all", ff.AMD = "amd", ff.ANG = "ang", ff.AOA = "aoa", ff.ARS = "ars", ff.AUD = "aud", ff.AWG = "awg", ff.AZN = "azn", ff.BAM = "bam", ff.BBD = "bbd", ff.BDT = "bdt", ff.BGN = "bgn", ff.BHD = "bhd", ff.BIF = "bif", ff.BMD = "bmd", ff.BND = "bnd", ff.BOB = "bob", ff.BOV = "bov", ff.BRL = "brl", ff.BSD = "bsd", ff.BTN = "btn", ff.BWP = "bwp", ff.BYN = "byn", ff.BYR = "byr", ff.BZD = "bzd", ff.CAD = "cad", ff.CDF = "cdf", ff.CHE = "che", ff.CHF = "chf", ff.CHW = "chw", ff.CLF = "clf", ff.CLP = "clp", ff.CNY = "cny", ff.COP = "cop", ff.COU = "cou", ff.CRC = "crc", ff.CUC = "cuc", ff.CUP = "cup", ff.CVE = "cve", ff.CZK = "czk", ff.DJF = "djf", ff.DKK = "dkk", ff.DOP = "dop", ff.DZD = "dzd", ff.EGP = "egp", ff.ERN = "ern", ff.ETB = "etb", ff.EUR = "eur", ff.FJD = "fjd", ff.FKP = "fkp", ff.GBP = "gbp", ff.GEL = "gel", ff.GHS = "ghs", ff.GIP = "gip", ff.GMD = "gmd", ff.GNF = "gnf", ff.GTQ = "gtq", ff.GYD = "gyd", ff.HKD = "hkd", ff.HNL = "hnl", ff.HRK = "hrk", ff.HTG = "htg", ff.HUF = "huf", ff.IDR = "idr", ff.ILS = "ils", ff.INR = "inr", ff.IQD = "iqd", ff.IRR = "irr", ff.ISK = "isk", ff.JMD = "jmd", ff.JOD = "jod", ff.JPY = "jpy", ff.KES = "kes", ff.KGS = "kgs", ff.KHR = "khr", ff.KMF = "kmf", ff.KPW = "kpw", ff.KRW = "krw", ff.KWD = "kwd", ff.KYD = "kyd", ff.KZT = "kzt", ff.LAK = "lak", ff.LBP = "lbp", ff.LKR = "lkr", ff.LRD = "lrd", ff.LSL = "lsl", ff.LTL = "ltl", ff.LVL = "lvl", ff.LYD = "lyd", ff.MAD = "mad", ff.MDL = "mdl", ff.MGA = "mga", ff.MKD = "mkd", ff.MMK = "mmk", ff.MNT = "mnt", ff.MOP = "mop", ff.MRO = "mro", ff.MUR = "mur", ff.MVR = "mvr", ff.MWK = "mwk", ff.MXN = "mxn", ff.MXV = "mxv", ff.MYR = "myr", ff.MZN = "mzn", ff.NAD = "nad", ff.NGN = "ngn", ff.NIO = "nio", ff.NOK = "nok", ff.NPR = "npr", ff.NZD = "nzd", ff.OMR = "omr", ff.PAB = "pab", ff.PEN = "pen", ff.PGK = "pgk", ff.PHP = "php", ff.PKR = "pkr", ff.PLN = "pln", ff.PYG = "pyg", ff.QAR = "qar", ff.RON = "ron", ff.RSD = "rsd", ff.RUB = "rub", ff.RWF = "rwf", ff.SAR = "sar", ff.SBD = "sbd", ff.SCR = "scr", ff.SDG = "sdg", ff.SEK = "sek", ff.SGD = "sgd", ff.SHP = "shp", ff.SLL = "sll", ff.SOS = "sos", ff.SRD = "srd", ff.SSP = "ssp", ff.STD = "std", ff.SVC = "svc", ff.SYP = "syp", ff.SZL = "szl", ff.THB = "thb", ff.TJS = "tjs", ff.TMT = "tmt", ff.TND = "tnd", ff.TOP = "top", ff.TRY = "try", ff.TTD = "ttd", ff.TWD = "twd", ff.TZS = "tzs", ff.UAH = "uah", ff.UGX = "ugx", ff.USD = "usd", ff.USN = "usn", ff.USS = "uss", ff.UYI = "uyi", ff.UYU = "uyu", ff.UZS = "uzs", ff.VEF = "vef", ff.VND = "vnd", ff.VUV = "vuv", ff.WST = "wst", ff.XAF = "xaf", ff.XAG = "xag", ff.XAU = "xau", ff.XBA = "xba", ff.XBB = "xbb", ff.XBC = "xbc", ff.XBD = "xbd", ff.XCD = "xcd", ff.XDR = "xdr", ff.XFU = "xfu", ff.XOF = "xof", ff.XPD = "xpd", ff.XPF = "xpf", ff.XPT = "xpt", ff.XSU = "xsu", ff.XTS = "xts", ff.XUA = "xua", ff.YER = "yer", ff.ZAR = "zar", ff.ZMW = "zmw", ff.ZWL = "zwl"
    }(un || (un = {}));
    const Cn = {
      [un.AED]: 2,
      [un.AFN]: 2,
      [un.ALL]: 2,
      [un.AMD]: 2,
      [un.ANG]: 2,
      [un.AOA]: 2,
      [un.ARS]: 2,
      [un.AUD]: 2,
      [un.AWG]: 2,
      [un.AZN]: 2,
      [un.BAM]: 2,
      [un.BBD]: 2,
      [un.BDT]: 2,
      [un.BGN]: 2,
      [un.BHD]: 3,
      [un.BIF]: 0,
      [un.BMD]: 2,
      [un.BND]: 2,
      [un.BOB]: 2,
      [un.BOV]: 2,
      [un.BRL]: 2,
      [un.BSD]: 2,
      [un.BTN]: 2,
      [un.BWP]: 2,
      [un.BYR]: 0,
      [un.BYN]: 2,
      [un.BZD]: 2,
      [un.CAD]: 2,
      [un.CDF]: 2,
      [un.CHE]: 2,
      [un.CHF]: 2,
      [un.CHW]: 2,
      [un.CLF]: 0,
      [un.CLP]: 0,
      [un.CNY]: 2,
      [un.COP]: 2,
      [un.COU]: 2,
      [un.CRC]: 2,
      [un.CUC]: 2,
      [un.CUP]: 2,
      [un.CVE]: 2,
      [un.CZK]: 2,
      [un.DJF]: 0,
      [un.DKK]: 2,
      [un.DOP]: 2,
      [un.DZD]: 2,
      [un.EGP]: 2,
      [un.ERN]: 2,
      [un.ETB]: 2,
      [un.EUR]: 2,
      [un.FJD]: 2,
      [un.FKP]: 2,
      [un.GBP]: 2,
      [un.GEL]: 2,
      [un.GHS]: 2,
      [un.GIP]: 2,
      [un.GMD]: 2,
      [un.GNF]: 0,
      [un.GTQ]: 2,
      [un.GYD]: 2,
      [un.HKD]: 2,
      [un.HNL]: 2,
      [un.HRK]: 2,
      [un.HTG]: 2,
      [un.HUF]: 2,
      [un.IDR]: 2,
      [un.ILS]: 2,
      [un.INR]: 2,
      [un.IQD]: 3,
      [un.IRR]: 2,
      [un.ISK]: 0,
      [un.JMD]: 2,
      [un.JOD]: 3,
      [un.JPY]: 0,
      [un.KES]: 2,
      [un.KGS]: 2,
      [un.KHR]: 2,
      [un.KMF]: 0,
      [un.KPW]: 2,
      [un.KRW]: 0,
      [un.KWD]: 3,
      [un.KYD]: 2,
      [un.KZT]: 2,
      [un.LAK]: 2,
      [un.LBP]: 2,
      [un.LKR]: 2,
      [un.LRD]: 2,
      [un.LSL]: 2,
      [un.LTL]: 2,
      [un.LVL]: 2,
      [un.LYD]: 3,
      [un.MAD]: 2,
      [un.MDL]: 2,
      [un.MGA]: 2,
      [un.MKD]: 2,
      [un.MMK]: 2,
      [un.MNT]: 2,
      [un.MOP]: 2,
      [un.MRO]: 2,
      [un.MUR]: 2,
      [un.MVR]: 2,
      [un.MWK]: 2,
      [un.MXN]: 2,
      [un.MXV]: 2,
      [un.MYR]: 2,
      [un.MZN]: 2,
      [un.NAD]: 2,
      [un.NGN]: 2,
      [un.NIO]: 2,
      [un.NOK]: 2,
      [un.NPR]: 2,
      [un.NZD]: 2,
      [un.OMR]: 3,
      [un.PAB]: 2,
      [un.PEN]: 2,
      [un.PGK]: 2,
      [un.PHP]: 2,
      [un.PKR]: 2,
      [un.PLN]: 2,
      [un.PYG]: 0,
      [un.QAR]: 2,
      [un.RON]: 2,
      [un.RSD]: 2,
      [un.RUB]: 2,
      [un.RWF]: 0,
      [un.SAR]: 2,
      [un.SBD]: 2,
      [un.SCR]: 2,
      [un.SDG]: 2,
      [un.SEK]: 2,
      [un.SGD]: 2,
      [un.SHP]: 2,
      [un.SLL]: 2,
      [un.SOS]: 2,
      [un.SRD]: 2,
      [un.SSP]: 2,
      [un.STD]: 2,
      [un.SVC]: 2,
      [un.SYP]: 2,
      [un.SZL]: 2,
      [un.THB]: 2,
      [un.TJS]: 2,
      [un.TMT]: 2,
      [un.TND]: 3,
      [un.TOP]: 2,
      [un.TRY]: 2,
      [un.TTD]: 2,
      [un.TWD]: 2,
      [un.TZS]: 2,
      [un.UAH]: 2,
      [un.UGX]: 0,
      [un.USD]: 2,
      [un.USN]: 2,
      [un.USS]: 2,
      [un.UYI]: 0,
      [un.UYU]: 2,
      [un.UZS]: 2,
      [un.VEF]: 2,
      [un.VND]: 0,
      [un.VUV]: 0,
      [un.WST]: 2,
      [un.XAF]: 0,
      [un.XAG]: 0,
      [un.XAU]: 0,
      [un.XBA]: 0,
      [un.XBB]: 0,
      [un.XBC]: 0,
      [un.XBD]: 0,
      [un.XCD]: 2,
      [un.XDR]: 0,
      [un.XFU]: 0,
      [un.XOF]: 0,
      [un.XPD]: 0,
      [un.XPF]: 0,
      [un.XPT]: 0,
      [un.XSU]: 0,
      [un.XTS]: 0,
      [un.XUA]: 0,
      [un.YER]: 2,
      [un.ZAR]: 2,
      [un.ZMW]: 2,
      [un.ZWL]: 2
    };
    var wn, Un = {
        formatPrice: function(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "en-US";
          const {
            amount: If,
            currency: bf
          } = ff;
          return Intl.NumberFormat(tf, {
            style: "currency",
            currency: bf
          }).format(function(ff, tf) {
            const If = Cn[tf];
            if (null == If) return console.warn(`Unexpected currency ${tf}`), ff;
            return new Xn(ff).dividedBy(10 ** If).toNumber()
          }(If, bf))
        }
      },
      Jn = {
        exports: {}
      };
    wn || (wn = 1, function(ff, tf) {
      var If = "__lodash_hash_undefined__",
        bf = 9007199254740991,
        Lf = "[object Arguments]",
        nf = "[object Array]",
        Ef = "[object Boolean]",
        af = "[object Date]",
        df = "[object Error]",
        sf = "[object Function]",
        Df = "[object Map]",
        zf = "[object Number]",
        uf = "[object Object]",
        Xf = "[object Promise]",
        of = "[object RegExp]",
        Cf = "[object Set]",
        wf = "[object String]",
        Uf = "[object Symbol]",
        Jf = "[object WeakMap]",
        rf = "[object ArrayBuffer]",
        Tf = "[object DataView]",
        Of = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        kf = /^\w*$/,
        Kf = /^\./,
        lf = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        Bf = /\\(\\)?/g,
        Qf = /^\[object .+?Constructor\]$/,
        Yf = /^(?:0|[1-9]\d*)$/,
        Af = {};
      Af["[object Float32Array]"] = Af["[object Float64Array]"] = Af["[object Int8Array]"] = Af["[object Int16Array]"] = Af["[object Int32Array]"] = Af["[object Uint8Array]"] = Af["[object Uint8ClampedArray]"] = Af["[object Uint16Array]"] = Af["[object Uint32Array]"] = !0, Af[Lf] = Af[nf] = Af[rf] = Af[Ef] = Af[Tf] = Af[af] = Af[df] = Af[sf] = Af[Df] = Af[zf] = Af[uf] = Af[of] = Af[Cf] = Af[wf] = Af[Jf] = !1;
      var Sf = "object" == typeof ef && ef && ef.Object === Object && ef,
        Vf = "object" == typeof self && self && self.Object === Object && self,
        jf = Sf || Vf || Function("return this")(),
        Rf = tf && !tf.nodeType && tf,
        Pf = Rf && ff && !ff.nodeType && ff,
        yf = Pf && Pf.exports === Rf && Sf.process,
        mf = function() {
          try {
            return yf && yf.binding("util")
          } catch (ff) {}
        }(),
        hf = mf && mf.isTypedArray;

      function vf(ff, tf) {
        for (var If = -1, bf = ff ? ff.length : 0; ++If < bf && !1 !== tf(ff[If], If, ff););
        return ff
      }

      function Nf(ff, tf) {
        for (var If = -1, bf = ff ? ff.length : 0; ++If < bf;)
          if (tf(ff[If], If, ff)) return !0;
        return !1
      }

      function Gf(ff) {
        var tf = !1;
        if (null != ff && "function" != typeof ff.toString) try {
          tf = !!(ff + "")
        } catch (If) {}
        return tf
      }

      function Zf(ff) {
        var tf = -1,
          If = Array(ff.size);
        return ff.forEach((function(ff, bf) {
          If[++tf] = [bf, ff]
        })), If
      }

      function xf(ff, tf) {
        return function(If) {
          return ff(tf(If))
        }
      }

      function Mf(ff) {
        var tf = -1,
          If = Array(ff.size);
        return ff.forEach((function(ff) {
          If[++tf] = ff
        })), If
      }
      var Wf = Array.prototype,
        qf = Function.prototype,
        gf = Object.prototype,
        pf = jf["__core-js_shared__"],
        Ff = function() {
          var ff = /[^.]+$/.exec(pf && pf.keys && pf.keys.IE_PROTO || "");
          return ff ? "Symbol(src)_1." + ff : ""
        }(),
        Hf = qf.toString,
        ft = gf.hasOwnProperty,
        tt = gf.toString,
        It = RegExp("^" + Hf.call(ft).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        bt = jf.Symbol,
        et = jf.Uint8Array,
        Lt = xf(Object.getPrototypeOf, Object),
        nt = Object.create,
        Et = gf.propertyIsEnumerable,
        dt = Wf.splice,
        ct = xf(Object.keys, Object),
        st = xt(jf, "DataView"),
        Dt = xt(jf, "Map"),
        zt = xt(jf, "Promise"),
        ut = xt(jf, "Set"),
        Xt = xt(jf, "WeakMap"),
        ot = xt(Object, "create"),
        Ct = Ht(st),
        wt = Ht(Dt),
        Ut = Ht(zt),
        Jt = Ht(ut),
        rt = Ht(Xt),
        Tt = bt ? bt.prototype : void 0,
        Ot = Tt ? Tt.valueOf : void 0,
        kt = Tt ? Tt.toString : void 0;

      function Kt(ff) {
        var tf = -1,
          If = ff ? ff.length : 0;
        for (this.clear(); ++tf < If;) {
          var bf = ff[tf];
          this.set(bf[0], bf[1])
        }
      }

      function lt(ff) {
        var tf = -1,
          If = ff ? ff.length : 0;
        for (this.clear(); ++tf < If;) {
          var bf = ff[tf];
          this.set(bf[0], bf[1])
        }
      }

      function Bt(ff) {
        var tf = -1,
          If = ff ? ff.length : 0;
        for (this.clear(); ++tf < If;) {
          var bf = ff[tf];
          this.set(bf[0], bf[1])
        }
      }

      function Qt(ff) {
        var tf = -1,
          If = ff ? ff.length : 0;
        for (this.__data__ = new Bt; ++tf < If;) this.add(ff[tf])
      }

      function Yt(ff) {
        this.__data__ = new lt(ff)
      }

      function At(ff, tf) {
        var If = bI(ff) || II(ff) ? function(ff, tf) {
            for (var If = -1, bf = Array(ff); ++If < ff;) bf[If] = tf(If);
            return bf
          }(ff.length, String) : [],
          bf = If.length,
          ef = !!bf;
        for (var Lf in ff) !ft.call(ff, Lf) || ef && ("length" == Lf || Mt(Lf, bf)) || If.push(Lf);
        return If
      }

      function St(ff, tf) {
        for (var If = ff.length; If--;)
          if (tI(ff[If][0], tf)) return If;
        return -1
      }
      Kt.prototype.clear = function() {
        this.__data__ = ot ? ot(null) : {}
      }, Kt.prototype.delete = function(ff) {
        return this.has(ff) && delete this.__data__[ff]
      }, Kt.prototype.get = function(ff) {
        var tf = this.__data__;
        if (ot) {
          var bf = tf[ff];
          return bf === If ? void 0 : bf
        }
        return ft.call(tf, ff) ? tf[ff] : void 0
      }, Kt.prototype.has = function(ff) {
        var tf = this.__data__;
        return ot ? void 0 !== tf[ff] : ft.call(tf, ff)
      }, Kt.prototype.set = function(ff, tf) {
        return this.__data__[ff] = ot && void 0 === tf ? If : tf, this
      }, lt.prototype.clear = function() {
        this.__data__ = []
      }, lt.prototype.delete = function(ff) {
        var tf = this.__data__,
          If = St(tf, ff);
        return !(If < 0) && (If == tf.length - 1 ? tf.pop() : dt.call(tf, If, 1), !0)
      }, lt.prototype.get = function(ff) {
        var tf = this.__data__,
          If = St(tf, ff);
        return If < 0 ? void 0 : tf[If][1]
      }, lt.prototype.has = function(ff) {
        return St(this.__data__, ff) > -1
      }, lt.prototype.set = function(ff, tf) {
        var If = this.__data__,
          bf = St(If, ff);
        return bf < 0 ? If.push([ff, tf]) : If[bf][1] = tf, this
      }, Bt.prototype.clear = function() {
        this.__data__ = {
          hash: new Kt,
          map: new(Dt || lt),
          string: new Kt
        }
      }, Bt.prototype.delete = function(ff) {
        return Zt(this, ff).delete(ff)
      }, Bt.prototype.get = function(ff) {
        return Zt(this, ff).get(ff)
      }, Bt.prototype.has = function(ff) {
        return Zt(this, ff).has(ff)
      }, Bt.prototype.set = function(ff, tf) {
        return Zt(this, ff).set(ff, tf), this
      }, Qt.prototype.add = Qt.prototype.push = function(ff) {
        return this.__data__.set(ff, If), this
      }, Qt.prototype.has = function(ff) {
        return this.__data__.has(ff)
      }, Yt.prototype.clear = function() {
        this.__data__ = new lt
      }, Yt.prototype.delete = function(ff) {
        return this.__data__.delete(ff)
      }, Yt.prototype.get = function(ff) {
        return this.__data__.get(ff)
      }, Yt.prototype.has = function(ff) {
        return this.__data__.has(ff)
      }, Yt.prototype.set = function(ff, tf) {
        var If = this.__data__;
        if (If instanceof lt) {
          var bf = If.__data__;
          if (!Dt || bf.length < 199) return bf.push([ff, tf]), this;
          If = this.__data__ = new Bt(bf)
        }
        return If.set(ff, tf), this
      };
      var Vt = function(ff, tf, If) {
        for (var bf = -1, ef = Object(ff), Lf = If(ff), nf = Lf.length; nf--;) {
          var Ef = Lf[++bf];
          if (!1 === tf(ef[Ef], Ef, ef)) break
        }
        return ff
      };

      function jt(ff, tf) {
        return ff && Vt(ff, tf, DI)
      }

      function Rt(ff, tf) {
        for (var If = 0, bf = (tf = Wt(tf, ff) ? [tf] : Nt(tf)).length; null != ff && If < bf;) ff = ff[Ft(tf[If++])];
        return If && If == bf ? ff : void 0
      }

      function Pt(ff, tf) {
        return null != ff && tf in Object(ff)
      }

      function yt(ff, tf, If, bf, ef) {
        return ff === tf || (null == ff || null == tf || !EI(ff) && !aI(tf) ? ff !== ff && tf !== tf : function(ff, tf, If, bf, ef, sf) {
          var Xf = bI(ff),
            Jf = bI(tf),
            Of = nf,
            kf = nf;
          Xf || (Of = (Of = it(ff)) == Lf ? uf : Of), Jf || (kf = (kf = it(tf)) == Lf ? uf : kf);
          var Kf = Of == uf && !Gf(ff),
            lf = kf == uf && !Gf(tf),
            Bf = Of == kf;
          if (Bf && !Kf) return sf || (sf = new Yt), Xf || sI(ff) ? Gt(ff, tf, If, bf, ef, sf) : function(ff, tf, If, bf, ef, Lf, nf) {
            switch (If) {
              case Tf:
                if (ff.byteLength != tf.byteLength || ff.byteOffset != tf.byteOffset) return !1;
                ff = ff.buffer, tf = tf.buffer;
              case rf:
                return !(ff.byteLength != tf.byteLength || !bf(new et(ff), new et(tf)));
              case Ef:
              case af:
              case zf:
                return tI(+ff, +tf);
              case df:
                return ff.name == tf.name && ff.message == tf.message;
              case of:
              case wf:
                return ff == tf + "";
              case Df:
                var sf = Zf;
              case Cf:
                var uf = 2 & Lf;
                if (sf || (sf = Mf), ff.size != tf.size && !uf) return !1;
                var Xf = nf.get(ff);
                if (Xf) return Xf == tf;
                Lf |= 1, nf.set(ff, tf);
                var Jf = Gt(sf(ff), sf(tf), bf, ef, Lf, nf);
                return nf.delete(ff), Jf;
              case Uf:
                if (Ot) return Ot.call(ff) == Ot.call(tf)
            }
            return !1
          }(ff, tf, Of, If, bf, ef, sf);
          if (!(2 & ef)) {
            var Qf = Kf && ft.call(ff, "__wrapped__"),
              Yf = lf && ft.call(tf, "__wrapped__");
            if (Qf || Yf) {
              var Af = Qf ? ff.value() : ff,
                Sf = Yf ? tf.value() : tf;
              return sf || (sf = new Yt), If(Af, Sf, bf, ef, sf)
            }
          }
          return !!Bf && (sf || (sf = new Yt), function(ff, tf, If, bf, ef, Lf) {
            var nf = 2 & ef,
              Ef = DI(ff),
              af = Ef.length,
              df = DI(tf),
              sf = df.length;
            if (af != sf && !nf) return !1;
            for (var Df = af; Df--;) {
              var zf = Ef[Df];
              if (!(nf ? zf in tf : ft.call(tf, zf))) return !1
            }
            var uf = Lf.get(ff);
            if (uf && Lf.get(tf)) return uf == tf;
            var Xf = !0;
            Lf.set(ff, tf), Lf.set(tf, ff);
            for (var of = nf; ++Df < af;) {
              var Cf = ff[zf = Ef[Df]],
                wf = tf[zf];
              if (bf) var Uf = nf ? bf(wf, Cf, zf, tf, ff, Lf) : bf(Cf, wf, zf, ff, tf, Lf);
              if (!(void 0 === Uf ? Cf === wf || If(Cf, wf, bf, ef, Lf) : Uf)) {
                Xf = !1;
                break
              }
              of || (of = "constructor" == zf)
            }
            if (Xf && !of) {
              var Jf = ff.constructor,
                rf = tf.constructor;
              Jf == rf || !("constructor" in ff) || !("constructor" in tf) || "function" == typeof Jf && Jf instanceof Jf && "function" == typeof rf && rf instanceof rf || (Xf = !1)
            }
            return Lf.delete(ff), Lf.delete(tf), Xf
          }(ff, tf, If, bf, ef, sf))
        }(ff, tf, yt, If, bf, ef))
      }

      function mt(ff) {
        return !(!EI(ff) || (tf = ff, Ff && Ff in tf)) && (LI(ff) || Gf(ff) ? It : Qf).test(Ht(ff));
        var tf
      }

      function ht(ff) {
        return "function" == typeof ff ? ff : null == ff ? zI : "object" == typeof ff ? bI(ff) ? (tf = ff[0], If = ff[1], Wt(tf) && qt(If) ? gt(Ft(tf), If) : function(ff) {
          var bf = function(ff, tf, If) {
            var bf = null == ff ? void 0 : Rt(ff, tf);
            return void 0 === bf ? If : bf
          }(ff, tf);
          return void 0 === bf && bf === If ? function(ff, tf) {
            return null != ff && function(ff, tf, If) {
              tf = Wt(tf, ff) ? [tf] : Nt(tf);
              for (var bf, ef = -1, Lf = tf.length; ++ef < Lf;) {
                var nf = Ft(tf[ef]);
                if (!(bf = null != ff && If(ff, nf))) break;
                ff = ff[nf]
              }
              return bf || !!(Lf = ff ? ff.length : 0) && nI(Lf) && Mt(nf, Lf) && (bI(ff) || II(ff))
            }(ff, tf, Pt)
          }(ff, tf) : yt(If, bf, void 0, 3)
        }) : function(ff) {
          var tf = function(ff) {
            for (var tf = DI(ff), If = tf.length; If--;) {
              var bf = tf[If],
                ef = ff[bf];
              tf[If] = [bf, ef, qt(ef)]
            }
            return tf
          }(ff);
          return 1 == tf.length && tf[0][2] ? gt(tf[0][0], tf[0][1]) : function(If) {
            return If === ff || function(ff, tf, If, bf) {
              var ef = If.length,
                Lf = ef;
              if (null == ff) return !Lf;
              for (ff = Object(ff); ef--;) {
                var nf = If[ef];
                if (nf[2] ? nf[1] !== ff[nf[0]] : !(nf[0] in ff)) return !1
              }
              for (; ++ef < Lf;) {
                var Ef = (nf = If[ef])[0],
                  af = ff[Ef],
                  df = nf[1];
                if (nf[2]) {
                  if (void 0 === af && !(Ef in ff)) return !1
                } else if (!yt(df, af, bf, 3, new Yt)) return !1
              }
              return !0
            }(If, 0, tf)
          }
        }(ff) : function(ff) {
          return Wt(ff) ? (tf = Ft(ff), function(ff) {
            return null == ff ? void 0 : ff[tf]
          }) : function(ff) {
            return function(tf) {
              return Rt(tf, ff)
            }
          }(ff);
          var tf
        }(ff);
        var tf, If
      }

      function vt(ff) {
        if (! function(ff) {
            var tf = ff && ff.constructor,
              If = "function" == typeof tf && tf.prototype || gf;
            return ff === If
          }(ff)) return ct(ff);
        var tf = [];
        for (var If in Object(ff)) ft.call(ff, If) && "constructor" != If && tf.push(If);
        return tf
      }

      function Nt(ff) {
        return bI(ff) ? ff : pt(ff)
      }

      function Gt(ff, tf, If, bf, ef, Lf) {
        var nf = 2 & ef,
          Ef = ff.length,
          af = tf.length;
        if (Ef != af && !(nf && af > Ef)) return !1;
        var df = Lf.get(ff);
        if (df && Lf.get(tf)) return df == tf;
        var sf = -1,
          Df = !0,
          zf = 1 & ef ? new Qt : void 0;
        for (Lf.set(ff, tf), Lf.set(tf, ff); ++sf < Ef;) {
          var uf = ff[sf],
            Xf = tf[sf];
          if (bf) var of = nf ? bf(Xf, uf, sf, tf, ff, Lf) : bf(uf, Xf, sf, ff, tf, Lf);
          if (void 0 !== of) {
            if (of) continue;
            Df = !1;
            break
          }
          if (zf) {
            if (!Nf(tf, (function(ff, tf) {
                if (!zf.has(tf) && (uf === ff || If(uf, ff, bf, ef, Lf))) return zf.add(tf)
              }))) {
              Df = !1;
              break
            }
          } else if (uf !== Xf && !If(uf, Xf, bf, ef, Lf)) {
            Df = !1;
            break
          }
        }
        return Lf.delete(ff), Lf.delete(tf), Df
      }

      function Zt(ff, tf) {
        var If = ff.__data__;
        return function(ff) {
          var tf = typeof ff;
          return "string" == tf || "number" == tf || "symbol" == tf || "boolean" == tf ? "__proto__" !== ff : null === ff
        }(tf) ? If["string" == typeof tf ? "string" : "hash"] : If.map
      }

      function xt(ff, tf) {
        var If = function(ff, tf) {
          return null == ff ? void 0 : ff[tf]
        }(ff, tf);
        return mt(If) ? If : void 0
      }
      var it = function(ff) {
        return tt.call(ff)
      };

      function Mt(ff, tf) {
        return !!(tf = null == tf ? bf : tf) && ("number" == typeof ff || Yf.test(ff)) && ff > -1 && ff % 1 == 0 && ff < tf
      }

      function Wt(ff, tf) {
        if (bI(ff)) return !1;
        var If = typeof ff;
        return !("number" != If && "symbol" != If && "boolean" != If && null != ff && !dI(ff)) || kf.test(ff) || !Of.test(ff) || null != tf && ff in Object(tf)
      }

      function qt(ff) {
        return ff === ff && !EI(ff)
      }

      function gt(ff, tf) {
        return function(If) {
          return null != If && If[ff] === tf && (void 0 !== tf || ff in Object(If))
        }
      }(st && it(new st(new ArrayBuffer(1))) != Tf || Dt && it(new Dt) != Df || zt && it(zt.resolve()) != Xf || ut && it(new ut) != Cf || Xt && it(new Xt) != Jf) && (it = function(ff) {
        var tf = tt.call(ff),
          If = tf == uf ? ff.constructor : void 0,
          bf = If ? Ht(If) : void 0;
        if (bf) switch (bf) {
          case Ct:
            return Tf;
          case wt:
            return Df;
          case Ut:
            return Xf;
          case Jt:
            return Cf;
          case rt:
            return Jf
        }
        return tf
      });
      var pt = fI((function(ff) {
        var tf;
        ff = null == (tf = ff) ? "" : function(ff) {
          if ("string" == typeof ff) return ff;
          if (dI(ff)) return kt ? kt.call(ff) : "";
          var tf = ff + "";
          return "0" == tf && 1 / ff == -1 / 0 ? "-0" : tf
        }(tf);
        var If = [];
        return Kf.test(ff) && If.push(""), ff.replace(lf, (function(ff, tf, bf, ef) {
          If.push(bf ? ef.replace(Bf, "$1") : tf || ff)
        })), If
      }));

      function Ft(ff) {
        if ("string" == typeof ff || dI(ff)) return ff;
        var tf = ff + "";
        return "0" == tf && 1 / ff == -1 / 0 ? "-0" : tf
      }

      function Ht(ff) {
        if (null != ff) {
          try {
            return Hf.call(ff)
          } catch (tf) {}
          try {
            return ff + ""
          } catch (tf) {}
        }
        return ""
      }

      function fI(ff, tf) {
        if ("function" != typeof ff || tf && "function" != typeof tf) throw new TypeError("Expected a function");
        var If = function() {
          var bf = arguments,
            ef = tf ? tf.apply(this, bf) : bf[0],
            Lf = If.cache;
          if (Lf.has(ef)) return Lf.get(ef);
          var nf = ff.apply(this, bf);
          return If.cache = Lf.set(ef, nf), nf
        };
        return If.cache = new(fI.Cache || Bt), If
      }

      function tI(ff, tf) {
        return ff === tf || ff !== ff && tf !== tf
      }

      function II(ff) {
        return function(ff) {
          return aI(ff) && eI(ff)
        }(ff) && ft.call(ff, "callee") && (!Et.call(ff, "callee") || tt.call(ff) == Lf)
      }
      fI.Cache = Bt;
      var bI = Array.isArray;

      function eI(ff) {
        return null != ff && nI(ff.length) && !LI(ff)
      }

      function LI(ff) {
        var tf = EI(ff) ? tt.call(ff) : "";
        return tf == sf || "[object GeneratorFunction]" == tf
      }

      function nI(ff) {
        return "number" == typeof ff && ff > -1 && ff % 1 == 0 && ff <= bf
      }

      function EI(ff) {
        var tf = typeof ff;
        return !!ff && ("object" == tf || "function" == tf)
      }

      function aI(ff) {
        return !!ff && "object" == typeof ff
      }

      function dI(ff) {
        return "symbol" == typeof ff || aI(ff) && tt.call(ff) == Uf
      }
      var cI, sI = hf ? (cI = hf, function(ff) {
        return cI(ff)
      }) : function(ff) {
        return aI(ff) && nI(ff.length) && !!Af[tt.call(ff)]
      };

      function DI(ff) {
        return eI(ff) ? At(ff) : vt(ff)
      }

      function zI(ff) {
        return ff
      }
      ff.exports = function(ff, tf, If) {
        var bf, ef = bI(ff) || sI(ff);
        if (tf = ht(tf), null == If)
          if (ef || EI(ff)) {
            var Lf = ff.constructor;
            If = ef ? bI(ff) ? new Lf : [] : LI(Lf) && EI(bf = Lt(ff)) ? nt(bf) : {}
          } else If = {};
        return (ef ? vf : jt)(ff, (function(ff, bf, ef) {
          return tf(If, ff, bf, ef)
        })), If
      }
    }(Jn, Jn.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      m: rn
    } = bf
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);