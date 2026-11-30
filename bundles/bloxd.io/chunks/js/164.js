export const id = 164;
export const ids = [164];
export const modules = {
  7889: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => vD,
      h: () => qf
    });
    var Ts = {};
    fs.r(Ts), fs.d(Ts, {
      d: () => lT,
      i: () => UT,
      h: () => vT,
      l: () => Sf,
      p: () => of,
      q: () => rT,
      r: () => fT,
      v: () => pT,
      z: () => hT,
      D: () => IT,
      F: () => sT,
      G: () => LT,
      I: () => JT,
      K: () => uT,
      Q: () => QT,
      N: () => DT,
      S: () => tT,
      T: () => dT
    });
    var ws = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function Ds(ss) {
      return ss && ss.__esModule && Object.prototype.hasOwnProperty.call(ss, "default") ? ss.default : ss
    }
    var Ks = {
      exports: {}
    };
    ! function(ss) {
      var Qs = Object.prototype.hasOwnProperty,
        fs = "~";

      function Ts() {}

      function ws(ss, Qs, fs) {
        this.DH = ss, this.context = Qs, this.once = fs || !1
      }

      function Ds(ss, Qs, Ts, Ds, Ks) {
        if ("function" !== typeof Ts) throw new TypeError("The listener must be a function");
        var ls = new ws(Ts, Ds || ss, Ks),
          Fs = fs ? fs + Qs : Qs;
        return ss._events[Fs] ? ss._events[Fs].DH ? ss._events[Fs] = [ss._events[Fs], ls] : ss._events[Fs].push(ls) : (ss._events[Fs] = ls, ss._eventsCount++), ss
      }

      function Ks(ss, Qs) {
        0 === --ss._eventsCount ? ss._events = new Ts : delete ss._events[Qs]
      }

      function ls() {
        this._events = new Ts, this._eventsCount = 0
      }
      Object.create && (Ts.prototype = Object.create(null), (new Ts).__proto__ || (fs = !1)), ls.prototype.eventNames = function() {
        var ss, Ts, ws = [];
        if (0 === this._eventsCount) return ws;
        for (Ts in ss = this._events) Qs.call(ss, Ts) && ws.push(fs ? Ts.slice(1) : Ts);
        return Object.getOwnPropertySymbols ? ws.concat(Object.getOwnPropertySymbols(ss)) : ws
      }, ls.prototype.listeners = function(ss) {
        var Qs = fs ? fs + ss : ss,
          Ts = this._events[Qs];
        if (!Ts) return [];
        if (Ts.DH) return [Ts.DH];
        for (var ws = 0, Ds = Ts.length, Ks = new Array(Ds); ws < Ds; ws++) Ks[ws] = Ts[ws].DH;
        return Ks
      }, ls.prototype.listenerCount = function(ss) {
        var Qs = fs ? fs + ss : ss,
          Ts = this._events[Qs];
        return Ts ? Ts.DH ? 1 : Ts.length : 0
      }, ls.prototype.emit = function(ss, Qs, Ts, ws, Ds, Ks) {
        var ls = fs ? fs + ss : ss;
        if (!this._events[ls]) return !1;
        var Fs, vs, Us = this._events[ls],
          Hs = arguments.length;
        if (Us.DH) {
          switch (Us.once && this.removeListener(ss, Us.DH, void 0, !0), Hs) {
            case 1:
              return Us.DH.call(Us.context), !0;
            case 2:
              return Us.DH.call(Us.context, Qs), !0;
            case 3:
              return Us.DH.call(Us.context, Qs, Ts), !0;
            case 4:
              return Us.DH.call(Us.context, Qs, Ts, ws), !0;
            case 5:
              return Us.DH.call(Us.context, Qs, Ts, ws, Ds), !0;
            case 6:
              return Us.DH.call(Us.context, Qs, Ts, ws, Ds, Ks), !0
          }
          for (vs = 1, Fs = new Array(Hs - 1); vs < Hs; vs++) Fs[vs - 1] = arguments[vs];
          Us.DH.apply(Us.context, Fs)
        } else {
          var as, Bs = Us.length;
          for (vs = 0; vs < Bs; vs++) switch (Us[vs].once && this.removeListener(ss, Us[vs].DH, void 0, !0), Hs) {
            case 1:
              Us[vs].DH.call(Us[vs].context);
              break;
            case 2:
              Us[vs].DH.call(Us[vs].context, Qs);
              break;
            case 3:
              Us[vs].DH.call(Us[vs].context, Qs, Ts);
              break;
            case 4:
              Us[vs].DH.call(Us[vs].context, Qs, Ts, ws);
              break;
            default:
              if (!Fs)
                for (as = 1, Fs = new Array(Hs - 1); as < Hs; as++) Fs[as - 1] = arguments[as];
              Us[vs].DH.apply(Us[vs].context, Fs)
          }
        }
        return !0
      }, ls.prototype.on = function(ss, Qs, fs) {
        return Ds(this, ss, Qs, fs, !1)
      }, ls.prototype.once = function(ss, Qs, fs) {
        return Ds(this, ss, Qs, fs, !0)
      }, ls.prototype.removeListener = function(ss, Qs, Ts, ws) {
        var Ds = fs ? fs + ss : ss;
        if (!this._events[Ds]) return this;
        if (!Qs) return Ks(this, Ds), this;
        var ls = this._events[Ds];
        if (ls.DH) ls.DH !== Qs || ws && !ls.once || Ts && ls.context !== Ts || Ks(this, Ds);
        else {
          for (var Fs = 0, vs = [], Us = ls.length; Fs < Us; Fs++)(ls[Fs].DH !== Qs || ws && !ls[Fs].once || Ts && ls[Fs].context !== Ts) && vs.push(ls[Fs]);
          vs.length ? this._events[Ds] = 1 === vs.length ? vs[0] : vs : Ks(this, Ds)
        }
        return this
      }, ls.prototype.IM = function(ss) {
        var Qs;
        return ss ? (Qs = fs ? fs + ss : ss, this._events[Qs] && Ks(this, Qs)) : (this._events = new Ts, this._eventsCount = 0), this
      }, ls.prototype.off = ls.prototype.removeListener, ls.prototype.addListener = ls.prototype.on, ls.prefixed = fs, ls.EventEmitter = ls, ss.exports = ls
    }(Ks);
    var ls, Fs, vs = Ds(Ks.exports);
    ! function(ss) {
      ss.assertEqual = ss => ss, ss.assertIs = function(ss) {}, ss.assertNever = function(ss) {
        throw new Error
      }, ss.arrayToEnum = ss => {
        const Qs = {};
        for (const fs of ss) Qs[fs] = fs;
        return Qs
      }, ss.getValidEnumValues = Qs => {
        const fs = ss.objectKeys(Qs).filter((ss => "number" !== typeof Qs[Qs[ss]])),
          Ts = {};
        for (const ss of fs) Ts[ss] = Qs[ss];
        return ss.objectValues(Ts)
      }, ss.objectValues = Qs => ss.objectKeys(Qs).map((function(ss) {
        return Qs[ss]
      })), ss.objectKeys = "function" === typeof Object.keys ? ss => Object.keys(ss) : ss => {
        const Qs = [];
        for (const fs in ss) Object.prototype.hasOwnProperty.call(ss, fs) && Qs.push(fs);
        return Qs
      }, ss.find = (ss, Qs) => {
        for (const fs of ss)
          if (Qs(fs)) return fs
      }, ss.isInteger = "function" === typeof Number.isInteger ? ss => Number.isInteger(ss) : ss => "number" === typeof ss && isFinite(ss) && Math.floor(ss) === ss, ss.joinValues = function(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return ss.map((ss => "string" === typeof ss ? `'${ss}'` : ss)).join(Qs)
      }, ss.jsonStringifyReplacer = (ss, Qs) => "bigint" === typeof Qs ? Qs.toString() : Qs
    }(ls || (ls = {})),
    function(ss) {
      ss.mergeShapes = (ss, Qs) => ({
        ...ss,
        ...Qs
      })
    }(Fs || (Fs = {}));
    const Us = ls.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      Hs = ss => {
        switch (typeof ss) {
          case "undefined":
            return Us.undefined;
          case "string":
            return Us.string;
          case "number":
            return isNaN(ss) ? Us.nan : Us.number;
          case "boolean":
            return Us.boolean;
          case "function":
            return Us.function;
          case "bigint":
            return Us.bigint;
          case "symbol":
            return Us.symbol;
          case "object":
            return Array.isArray(ss) ? Us.array : null === ss ? Us.null : ss.then && "function" === typeof ss.then && ss.catch && "function" === typeof ss.catch ? Us.promise : "undefined" !== typeof Map && ss instanceof Map ? Us.map : "undefined" !== typeof Set && ss instanceof Set ? Us.set : "undefined" !== typeof Date && ss instanceof Date ? Us.date : Us.object;
          default:
            return Us.unknown
        }
      },
      as = ls.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class Bs extends Error {
      constructor(ss) {
        var Qs;
        super(), Qs = this, this.issues = [], this.addIssue = ss => {
          this.issues = [...this.issues, ss]
        }, this.addIssues = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          Qs.issues = [...Qs.issues, ...ss]
        };
        const fs = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, fs) : this.__proto__ = fs, this.name = "ZodError", this.issues = ss
      }
      get errors() {
        return this.issues
      }
      format(ss) {
        const Qs = ss || function(ss) {
            return ss.message
          },
          fs = {
            _errors: []
          },
          Ts = ss => {
            for (const ws of ss.issues)
              if ("invalid_union" === ws.code) ws.unionErrors.map(Ts);
              else if ("invalid_return_type" === ws.code) Ts(ws.returnTypeError);
            else if ("invalid_arguments" === ws.code) Ts(ws.argumentsError);
            else if (0 === ws.path.length) fs._errors.push(Qs(ws));
            else {
              let ss = fs,
                Ts = 0;
              for (; Ts < ws.path.length;) {
                const fs = ws.path[Ts];
                Ts === ws.path.length - 1 ? (ss[fs] = ss[fs] || {
                  _errors: []
                }, ss[fs]._errors.push(Qs(ws))) : ss[fs] = ss[fs] || {
                  _errors: []
                }, ss = ss[fs], Ts++
              }
            }
          };
        return Ts(this), fs
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, ls.jsonStringifyReplacer, 2)
      }
      get yH() {
        return 0 === this.issues.length
      }
      flatten() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ss => ss.message;
        const Qs = {},
          fs = [];
        for (const Ts of this.issues) Ts.path.length > 0 ? (Qs[Ts.path[0]] = Qs[Ts.path[0]] || [], Qs[Ts.path[0]].push(ss(Ts))) : fs.push(ss(Ts));
        return {
          formErrors: fs,
          fieldErrors: Qs
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    Bs.create = ss => new Bs(ss);
    const Os = (ss, Qs) => {
      let fs;
      switch (ss.code) {
        case as.invalid_type:
          fs = ss.received === Us.undefined ? "Required" : `Expected ${ss.expected}, received ${ss.received}`;
          break;
        case as.invalid_literal:
          fs = `Invalid literal value, expected ${JSON.stringify(ss.expected,ls.jsonStringifyReplacer)}`;
          break;
        case as.unrecognized_keys:
          fs = `Unrecognized key(s) in object: ${ls.joinValues(ss.keys,", ")}`;
          break;
        case as.invalid_union:
          fs = "Invalid input";
          break;
        case as.invalid_union_discriminator:
          fs = `Invalid discriminator value. Expected ${ls.joinValues(ss.options)}`;
          break;
        case as.invalid_enum_value:
          fs = `Invalid enum value. Expected ${ls.joinValues(ss.options)}, received '${ss.received}'`;
          break;
        case as.invalid_arguments:
          fs = "Invalid function arguments";
          break;
        case as.invalid_return_type:
          fs = "Invalid function return type";
          break;
        case as.invalid_date:
          fs = "Invalid date";
          break;
        case as.invalid_string:
          "object" === typeof ss.validation ? "includes" in ss.validation ? (fs = `Invalid input: must include "${ss.validation.includes}"`, "number" === typeof ss.validation.position && (fs = `${fs} at one or more positions greater than or equal to ${ss.validation.position}`)) : "startsWith" in ss.validation ? fs = `Invalid input: must start with "${ss.validation.startsWith}"` : "endsWith" in ss.validation ? fs = `Invalid input: must end with "${ss.validation.endsWith}"` : ls.assertNever(ss.validation) : fs = "regex" !== ss.validation ? `Invalid ${ss.validation}` : "Invalid";
          break;
        case as.too_small:
          fs = "array" === ss.type ? `Array must contain ${ss.exact?"exactly":ss.inclusive?"at least":"more than"} ${ss.minimum} element(s)` : "string" === ss.type ? `String must contain ${ss.exact?"exactly":ss.inclusive?"at least":"over"} ${ss.minimum} character(s)` : "number" === ss.type ? `Number must be ${ss.exact?"exactly equal to ":ss.inclusive?"greater than or equal to ":"greater than "}${ss.minimum}` : "date" === ss.type ? `Date must be ${ss.exact?"exactly equal to ":ss.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(ss.minimum))}` : "Invalid input";
          break;
        case as.too_big:
          fs = "array" === ss.type ? `Array must contain ${ss.exact?"exactly":ss.inclusive?"at most":"less than"} ${ss.maximum} element(s)` : "string" === ss.type ? `String must contain ${ss.exact?"exactly":ss.inclusive?"at most":"under"} ${ss.maximum} character(s)` : "number" === ss.type ? `Number must be ${ss.exact?"exactly":ss.inclusive?"less than or equal to":"less than"} ${ss.maximum}` : "bigint" === ss.type ? `BigInt must be ${ss.exact?"exactly":ss.inclusive?"less than or equal to":"less than"} ${ss.maximum}` : "date" === ss.type ? `Date must be ${ss.exact?"exactly":ss.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(ss.maximum))}` : "Invalid input";
          break;
        case as.custom:
          fs = "Invalid input";
          break;
        case as.invalid_intersection_types:
          fs = "Intersection results could not be merged";
          break;
        case as.not_multiple_of:
          fs = `Number must be a multiple of ${ss.multipleOf}`;
          break;
        case as.not_finite:
          fs = "Number must be finite";
          break;
        default:
          fs = Qs.defaultError, ls.assertNever(ss)
      }
      return {
        message: fs
      }
    };
    let As = Os;

    function Ms() {
      return As
    }
    const ys = ss => {
      const {
        data: Qs,
        path: fs,
        errorMaps: Ts,
        issueData: ws
      } = ss, Ds = [...fs, ...ws.path || []], Ks = {
        ...ws,
        path: Ds
      };
      let ls = "";
      const Fs = Ts.filter((ss => !!ss)).slice().reverse();
      for (const vs of Fs) ls = vs(Ks, {
        data: Qs,
        defaultError: ls
      }).message;
      return {
        ...ws,
        path: Ds,
        message: ws.message || ls
      }
    };

    function es(ss, Qs) {
      const fs = ys({
        issueData: Qs,
        data: ss.data,
        path: ss.path,
        errorMaps: [ss.common.contextualErrorMap, ss.schemaErrorMap, Ms(), Os].filter((ss => !!ss))
      });
      ss.common.issues.push(fs)
    }
    class ns {
      constructor() {
        this.value = "valid"
      }
      qO() {
        "valid" === this.value && (this.value = "qO")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(ss, Qs) {
        const fs = [];
        for (const Ts of Qs) {
          if ("aborted" === Ts.status) return Ns;
          "qO" === Ts.status && ss.qO(), fs.push(Ts.value)
        }
        return {
          status: ss.value,
          value: fs
        }
      }
      static async mergeObjectAsync(ss, Qs) {
        const fs = [];
        for (const Ts of Qs) fs.push({
          key: await Ts.key,
          value: await Ts.value
        });
        return ns.mergeObjectSync(ss, fs)
      }
      static mergeObjectSync(ss, Qs) {
        const fs = {};
        for (const Ts of Qs) {
          const {
            key: Qs,
            value: ws
          } = Ts;
          if ("aborted" === Qs.status) return Ns;
          if ("aborted" === ws.status) return Ns;
          "qO" === Qs.status && ss.qO(), "qO" === ws.status && ss.qO(), "__proto__" === Qs.value || "undefined" === typeof ws.value && !Ts.alwaysSet || (fs[Qs.value] = ws.value)
        }
        return {
          status: ss.value,
          value: fs
        }
      }
    }
    const Ns = Object.freeze({
        status: "aborted"
      }),
      cs = ss => ({
        status: "qO",
        value: ss
      }),
      Gs = ss => ({
        status: "valid",
        value: ss
      }),
      Cs = ss => "aborted" === ss.status,
      ks = ss => "qO" === ss.status,
      hs = ss => "valid" === ss.status,
      Zs = ss => "undefined" !== typeof Promise && ss instanceof Promise;
    var Ls;
    ! function(ss) {
      ss.errToObj = ss => "string" === typeof ss ? {
        message: ss
      } : ss || {}, ss.toString = ss => "string" === typeof ss ? ss : null === ss || void 0 === ss ? void 0 : ss.message
    }(Ls || (Ls = {}));
    class ds {
      constructor(ss, Qs, fs, Ts) {
        this._cachedPath = [], this.parent = ss, this.data = Qs, this._path = fs, this._key = Ts
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const ts = (ss, Qs) => {
      if (hs(Qs)) return {
        success: !0,
        data: Qs.value
      };
      if (!ss.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const Qs = new Bs(ss.common.issues);
          return this._error = Qs, this._error
        }
      }
    };

    function rs(ss) {
      if (!ss) return {};
      const {
        errorMap: Qs,
        invalid_type_error: fs,
        required_error: Ts,
        description: ws
      } = ss;
      if (Qs && (fs || Ts)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (Qs) return {
        errorMap: Qs,
        description: ws
      };
      return {
        errorMap: (ss, Qs) => "invalid_type" !== ss.code ? {
          message: Qs.defaultError
        } : "undefined" === typeof Qs.data ? {
          message: null !== Ts && void 0 !== Ts ? Ts : Qs.defaultError
        } : {
          message: null !== fs && void 0 !== fs ? fs : Qs.defaultError
        },
        description: ws
      }
    }
    class us {
      constructor(ss) {
        this.spa = this.safeParseAsync, this._def = ss, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(ss) {
        return Hs(ss.data)
      }
      _getOrReturnCtx(ss, Qs) {
        return Qs || {
          common: ss.parent.common,
          data: ss.data,
          parsedType: Hs(ss.data),
          schemaErrorMap: this._def.errorMap,
          path: ss.path,
          parent: ss.parent
        }
      }
      _processInputParams(ss) {
        return {
          status: new ns,
          ctx: {
            common: ss.parent.common,
            data: ss.data,
            parsedType: Hs(ss.data),
            schemaErrorMap: this._def.errorMap,
            path: ss.path,
            parent: ss.parent
          }
        }
      }
      _parseSync(ss) {
        const Qs = this._parse(ss);
        if (Zs(Qs)) throw new Error("Synchronous parse encountered promise.");
        return Qs
      }
      _parseAsync(ss) {
        const Qs = this._parse(ss);
        return Promise.resolve(Qs)
      }
      parse(ss, Qs) {
        const fs = this.safeParse(ss, Qs);
        if (fs.success) return fs.data;
        throw fs.error
      }
      safeParse(ss, Qs) {
        var fs;
        const Ts = {
            common: {
              issues: [],
              async: null !== (fs = null === Qs || void 0 === Qs ? void 0 : Qs.async) && void 0 !== fs && fs,
              contextualErrorMap: null === Qs || void 0 === Qs ? void 0 : Qs.errorMap
            },
            path: (null === Qs || void 0 === Qs ? void 0 : Qs.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: ss,
            parsedType: Hs(ss)
          },
          ws = this._parseSync({
            data: ss,
            path: Ts.path,
            parent: Ts
          });
        return ts(Ts, ws)
      }
      async parseAsync(ss, Qs) {
        const fs = await this.safeParseAsync(ss, Qs);
        if (fs.success) return fs.data;
        throw fs.error
      }
      async safeParseAsync(ss, Qs) {
        const fs = {
            common: {
              issues: [],
              contextualErrorMap: null === Qs || void 0 === Qs ? void 0 : Qs.errorMap,
              async: !0
            },
            path: (null === Qs || void 0 === Qs ? void 0 : Qs.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: ss,
            parsedType: Hs(ss)
          },
          Ts = this._parse({
            data: ss,
            path: fs.path,
            parent: fs
          }),
          ws = await (Zs(Ts) ? Ts : Promise.resolve(Ts));
        return ts(fs, ws)
      }
      refine(ss, Qs) {
        const fs = ss => "string" === typeof Qs || "undefined" === typeof Qs ? {
          message: Qs
        } : "function" === typeof Qs ? Qs(ss) : Qs;
        return this._refinement(((Qs, Ts) => {
          const ws = ss(Qs),
            Ds = () => Ts.addIssue({
              code: as.custom,
              ...fs(Qs)
            });
          return "undefined" !== typeof Promise && ws instanceof Promise ? ws.then((ss => !!ss || (Ds(), !1))) : !!ws || (Ds(), !1)
        }))
      }
      refinement(ss, Qs) {
        return this._refinement(((fs, Ts) => !!ss(fs) || (Ts.addIssue("function" === typeof Qs ? Qs(fs, Ts) : Qs), !1)))
      }
      _refinement(ss) {
        return new GQ({
          schema: this,
          typeName: IQ.ZodEffects,
          effect: {
            type: "refinement",
            refinement: ss
          }
        })
      }
      superRefine(ss) {
        return this._refinement(ss)
      }
      optional() {
        return jQ.create(this, this._def)
      }
      nullable() {
        return CQ.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return TQ.create(this, this._def)
      }
      promise() {
        return cQ.create(this, this._def)
      }
      or(ss) {
        return KQ.create([this, ss], this._def)
      }
      and(ss) {
        return UQ.create(this, ss, this._def)
      }
      transform(ss) {
        return new GQ({
          ...rs(this._def),
          schema: this,
          typeName: IQ.ZodEffects,
          effect: {
            type: "transform",
            transform: ss
          }
        })
      }
      default (ss) {
        const Qs = "function" === typeof ss ? ss : () => ss;
        return new kQ({
          ...rs(this._def),
          innerType: this,
          defaultValue: Qs,
          typeName: IQ.ZodDefault
        })
      }
      brand() {
        return new dQ({
          typeName: IQ.ZodBranded,
          type: this,
          ...rs(this._def)
        })
      } catch (ss) {
        const Qs = "function" === typeof ss ? ss : () => ss;
        return new hQ({
          ...rs(this._def),
          innerType: this,
          catchValue: Qs,
          typeName: IQ.ZodCatch
        })
      }
      describe(ss) {
        return new(0, this.constructor)({
          ...this._def,
          description: ss
        })
      }
      pipe(ss) {
        return tQ.create(this, ss)
      }
      readonly() {
        return JQ.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const Is = /^c[^\s-]{8,}$/i,
      ps = /^[a-z][a-z0-9]*$/,
      xs = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      qs = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      ms = /^(?!\.)(?!.*\.\.)([A-Z0-9_+-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let is;
    const Vs = /^(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))$/,
      Es = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/;
    class zs extends us {
      _parse(ss) {
        this._def.coerce && (ss.data = String(ss.data));
        if (this._getType(ss) !== Us.string) {
          const Qs = this._getOrReturnCtx(ss);
          return es(Qs, {
            code: as.invalid_type,
            expected: Us.string,
            received: Qs.parsedType
          }), Ns
        }
        const Qs = new ns;
        let fs;
        for (const Fs of this._def.checks)
          if ("min" === Fs.kind) ss.data.length < Fs.value && (fs = this._getOrReturnCtx(ss, fs), es(fs, {
            code: as.too_small,
            minimum: Fs.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: Fs.message
          }), Qs.qO());
          else if ("max" === Fs.kind) ss.data.length > Fs.value && (fs = this._getOrReturnCtx(ss, fs), es(fs, {
          code: as.too_big,
          maximum: Fs.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: Fs.message
        }), Qs.qO());
        else if ("length" === Fs.kind) {
          const Ts = ss.data.length > Fs.value,
            ws = ss.data.length < Fs.value;
          (Ts || ws) && (fs = this._getOrReturnCtx(ss, fs), Ts ? es(fs, {
            code: as.too_big,
            maximum: Fs.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: Fs.message
          }) : ws && es(fs, {
            code: as.too_small,
            minimum: Fs.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: Fs.message
          }), Qs.qO())
        } else if ("email" === Fs.kind) ms.test(ss.data) || (fs = this._getOrReturnCtx(ss, fs), es(fs, {
          validation: "email",
          code: as.invalid_string,
          message: Fs.message
        }), Qs.qO());
        else if ("emoji" === Fs.kind) is || (is = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), is.test(ss.data) || (fs = this._getOrReturnCtx(ss, fs), es(fs, {
          validation: "emoji",
          code: as.invalid_string,
          message: Fs.message
        }), Qs.qO());
        else if ("uuid" === Fs.kind) qs.test(ss.data) || (fs = this._getOrReturnCtx(ss, fs), es(fs, {
          validation: "uuid",
          code: as.invalid_string,
          message: Fs.message
        }), Qs.qO());
        else if ("cuid" === Fs.kind) Is.test(ss.data) || (fs = this._getOrReturnCtx(ss, fs), es(fs, {
          validation: "cuid",
          code: as.invalid_string,
          message: Fs.message
        }), Qs.qO());
        else if ("cuid2" === Fs.kind) ps.test(ss.data) || (fs = this._getOrReturnCtx(ss, fs), es(fs, {
          validation: "cuid2",
          code: as.invalid_string,
          message: Fs.message
        }), Qs.qO());
        else if ("ulid" === Fs.kind) xs.test(ss.data) || (fs = this._getOrReturnCtx(ss, fs), es(fs, {
          validation: "ulid",
          code: as.invalid_string,
          message: Fs.message
        }), Qs.qO());
        else if ("url" === Fs.kind) try {
          new URL(ss.data)
        } catch (Ks) {
          fs = this._getOrReturnCtx(ss, fs), es(fs, {
            validation: "url",
            code: as.invalid_string,
            message: Fs.message
          }), Qs.qO()
        } else if ("regex" === Fs.kind) {
          Fs.regex.lastIndex = 0;
          Fs.regex.test(ss.data) || (fs = this._getOrReturnCtx(ss, fs), es(fs, {
            validation: "regex",
            code: as.invalid_string,
            message: Fs.message
          }), Qs.qO())
        } else if ("trim" === Fs.kind) ss.data = ss.data.trim();
        else if ("includes" === Fs.kind) ss.data.includes(Fs.value, Fs.position) || (fs = this._getOrReturnCtx(ss, fs), es(fs, {
          code: as.invalid_string,
          validation: {
            includes: Fs.value,
            position: Fs.position
          },
          message: Fs.message
        }), Qs.qO());
        else if ("toLowerCase" === Fs.kind) ss.data = ss.data.toLowerCase();
        else if ("toUpperCase" === Fs.kind) ss.data = ss.data.toUpperCase();
        else if ("startsWith" === Fs.kind) ss.data.startsWith(Fs.value) || (fs = this._getOrReturnCtx(ss, fs), es(fs, {
          code: as.invalid_string,
          validation: {
            startsWith: Fs.value
          },
          message: Fs.message
        }), Qs.qO());
        else if ("endsWith" === Fs.kind) ss.data.endsWith(Fs.value) || (fs = this._getOrReturnCtx(ss, fs), es(fs, {
          code: as.invalid_string,
          validation: {
            endsWith: Fs.value
          },
          message: Fs.message
        }), Qs.qO());
        else if ("datetime" === Fs.kind) {
          ((Ds = Fs).precision ? Ds.offset ? new RegExp(`^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{${Ds.precision}}(([+-]\\d{2}(:?\\d{2})?)|Z)$`) : new RegExp(`^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{${Ds.precision}}Z$`) : 0 === Ds.precision ? Ds.offset ? new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(([+-]\\d{2}(:?\\d{2})?)|Z)$") : new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}Z$") : Ds.offset ? new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?(([+-]\\d{2}(:?\\d{2})?)|Z)$") : new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$")).test(ss.data) || (fs = this._getOrReturnCtx(ss, fs), es(fs, {
            code: as.invalid_string,
            validation: "datetime",
            message: Fs.message
          }), Qs.qO())
        } else "ip" === Fs.kind ? (Ts = ss.data, ("v4" !== (ws = Fs.version) && ws || !Vs.test(Ts)) && ("v6" !== ws && ws || !Es.test(Ts)) && (fs = this._getOrReturnCtx(ss, fs), es(fs, {
          validation: "ip",
          code: as.invalid_string,
          message: Fs.message
        }), Qs.qO())) : ls.assertNever(Fs);
        var Ts, ws, Ds;
        return {
          status: Qs.value,
          value: ss.data
        }
      }
      _regex(ss, Qs, fs) {
        return this.refinement((Qs => ss.test(Qs)), {
          validation: Qs,
          code: as.invalid_string,
          ...Ls.errToObj(fs)
        })
      }
      _addCheck(ss) {
        return new zs({
          ...this._def,
          checks: [...this._def.checks, ss]
        })
      }
      email(ss) {
        return this._addCheck({
          kind: "email",
          ...Ls.errToObj(ss)
        })
      }
      url(ss) {
        return this._addCheck({
          kind: "url",
          ...Ls.errToObj(ss)
        })
      }
      emoji(ss) {
        return this._addCheck({
          kind: "emoji",
          ...Ls.errToObj(ss)
        })
      }
      uuid(ss) {
        return this._addCheck({
          kind: "uuid",
          ...Ls.errToObj(ss)
        })
      }
      cuid(ss) {
        return this._addCheck({
          kind: "cuid",
          ...Ls.errToObj(ss)
        })
      }
      cuid2(ss) {
        return this._addCheck({
          kind: "cuid2",
          ...Ls.errToObj(ss)
        })
      }
      ulid(ss) {
        return this._addCheck({
          kind: "ulid",
          ...Ls.errToObj(ss)
        })
      }
      ip(ss) {
        return this._addCheck({
          kind: "ip",
          ...Ls.errToObj(ss)
        })
      }
      datetime(ss) {
        var Qs;
        return "string" === typeof ss ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          message: ss
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === ss || void 0 === ss ? void 0 : ss.precision) ? null : null === ss || void 0 === ss ? void 0 : ss.precision,
          offset: null !== (Qs = null === ss || void 0 === ss ? void 0 : ss.offset) && void 0 !== Qs && Qs,
          ...Ls.errToObj(null === ss || void 0 === ss ? void 0 : ss.message)
        })
      }
      regex(ss, Qs) {
        return this._addCheck({
          kind: "regex",
          regex: ss,
          ...Ls.errToObj(Qs)
        })
      }
      includes(ss, Qs) {
        return this._addCheck({
          kind: "includes",
          value: ss,
          position: null === Qs || void 0 === Qs ? void 0 : Qs.position,
          ...Ls.errToObj(null === Qs || void 0 === Qs ? void 0 : Qs.message)
        })
      }
      startsWith(ss, Qs) {
        return this._addCheck({
          kind: "startsWith",
          value: ss,
          ...Ls.errToObj(Qs)
        })
      }
      endsWith(ss, Qs) {
        return this._addCheck({
          kind: "endsWith",
          value: ss,
          ...Ls.errToObj(Qs)
        })
      }
      min(ss, Qs) {
        return this._addCheck({
          kind: "min",
          value: ss,
          ...Ls.errToObj(Qs)
        })
      }
      max(ss, Qs) {
        return this._addCheck({
          kind: "max",
          value: ss,
          ...Ls.errToObj(Qs)
        })
      }
      length(ss, Qs) {
        return this._addCheck({
          kind: "length",
          value: ss,
          ...Ls.errToObj(Qs)
        })
      }
      nonempty(ss) {
        return this.min(1, Ls.errToObj(ss))
      }
      trim() {
        return new zs({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new zs({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new zs({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((ss => "datetime" === ss.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((ss => "email" === ss.kind))
      }
      get isURL() {
        return !!this._def.checks.find((ss => "url" === ss.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((ss => "emoji" === ss.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((ss => "uuid" === ss.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((ss => "cuid" === ss.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((ss => "cuid2" === ss.kind))
      }
      get isULID() {
        return !!this._def.checks.find((ss => "ulid" === ss.kind))
      }
      get isIP() {
        return !!this._def.checks.find((ss => "ip" === ss.kind))
      }
      get minLength() {
        let ss = null;
        for (const Qs of this._def.checks) "min" === Qs.kind && (null === ss || Qs.value > ss) && (ss = Qs.value);
        return ss
      }
      get maxLength() {
        let ss = null;
        for (const Qs of this._def.checks) "max" === Qs.kind && (null === ss || Qs.value < ss) && (ss = Qs.value);
        return ss
      }
    }

    function Ys(ss, Qs) {
      const fs = (ss.toString().split(".")[1] || "").length,
        Ts = (Qs.toString().split(".")[1] || "").length,
        ws = fs > Ts ? fs : Ts;
      return parseInt(ss.toFixed(ws).replace(".", "")) % parseInt(Qs.toFixed(ws).replace(".", "")) / Math.pow(10, ws)
    }
    zs.create = ss => {
      var Qs;
      return new zs({
        checks: [],
        typeName: IQ.ZodString,
        coerce: null !== (Qs = null === ss || void 0 === ss ? void 0 : ss.coerce) && void 0 !== Qs && Qs,
        ...rs(ss)
      })
    };
    class gs extends us {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(ss) {
        this._def.coerce && (ss.data = Number(ss.data));
        if (this._getType(ss) !== Us.number) {
          const Qs = this._getOrReturnCtx(ss);
          return es(Qs, {
            code: as.invalid_type,
            expected: Us.number,
            received: Qs.parsedType
          }), Ns
        }
        let Qs;
        const fs = new ns;
        for (const Ts of this._def.checks)
          if ("int" === Ts.kind) ls.isInteger(ss.data) || (Qs = this._getOrReturnCtx(ss, Qs), es(Qs, {
            code: as.invalid_type,
            expected: "integer",
            received: "float",
            message: Ts.message
          }), fs.qO());
          else if ("min" === Ts.kind) {
          (Ts.inclusive ? ss.data < Ts.value : ss.data <= Ts.value) && (Qs = this._getOrReturnCtx(ss, Qs), es(Qs, {
            code: as.too_small,
            minimum: Ts.value,
            type: "number",
            inclusive: Ts.inclusive,
            exact: !1,
            message: Ts.message
          }), fs.qO())
        } else if ("max" === Ts.kind) {
          (Ts.inclusive ? ss.data > Ts.value : ss.data >= Ts.value) && (Qs = this._getOrReturnCtx(ss, Qs), es(Qs, {
            code: as.too_big,
            maximum: Ts.value,
            type: "number",
            inclusive: Ts.inclusive,
            exact: !1,
            message: Ts.message
          }), fs.qO())
        } else "multipleOf" === Ts.kind ? 0 !== Ys(ss.data, Ts.value) && (Qs = this._getOrReturnCtx(ss, Qs), es(Qs, {
          code: as.not_multiple_of,
          multipleOf: Ts.value,
          message: Ts.message
        }), fs.qO()) : "finite" === Ts.kind ? Number.isFinite(ss.data) || (Qs = this._getOrReturnCtx(ss, Qs), es(Qs, {
          code: as.not_finite,
          message: Ts.message
        }), fs.qO()) : ls.assertNever(Ts);
        return {
          status: fs.value,
          value: ss.data
        }
      }
      gte(ss, Qs) {
        return this.setLimit("min", ss, !0, Ls.toString(Qs))
      }
      gt(ss, Qs) {
        return this.setLimit("min", ss, !1, Ls.toString(Qs))
      }
      lte(ss, Qs) {
        return this.setLimit("max", ss, !0, Ls.toString(Qs))
      }
      lt(ss, Qs) {
        return this.setLimit("max", ss, !1, Ls.toString(Qs))
      }
      setLimit(ss, Qs, fs, Ts) {
        return new gs({
          ...this._def,
          checks: [...this._def.checks, {
            kind: ss,
            value: Qs,
            inclusive: fs,
            message: Ls.toString(Ts)
          }]
        })
      }
      _addCheck(ss) {
        return new gs({
          ...this._def,
          checks: [...this._def.checks, ss]
        })
      }
      int(ss) {
        return this._addCheck({
          kind: "int",
          message: Ls.toString(ss)
        })
      }
      positive(ss) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: Ls.toString(ss)
        })
      }
      negative(ss) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: Ls.toString(ss)
        })
      }
      nonpositive(ss) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: Ls.toString(ss)
        })
      }
      nonnegative(ss) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: Ls.toString(ss)
        })
      }
      multipleOf(ss, Qs) {
        return this._addCheck({
          kind: "multipleOf",
          value: ss,
          message: Ls.toString(Qs)
        })
      }
      finite(ss) {
        return this._addCheck({
          kind: "finite",
          message: Ls.toString(ss)
        })
      }
      safe(ss) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: Ls.toString(ss)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: Ls.toString(ss)
        })
      }
      get minValue() {
        let ss = null;
        for (const Qs of this._def.checks) "min" === Qs.kind && (null === ss || Qs.value > ss) && (ss = Qs.value);
        return ss
      }
      get maxValue() {
        let ss = null;
        for (const Qs of this._def.checks) "max" === Qs.kind && (null === ss || Qs.value < ss) && (ss = Qs.value);
        return ss
      }
      get isInt() {
        return !!this._def.checks.find((ss => "int" === ss.kind || "multipleOf" === ss.kind && ls.isInteger(ss.value)))
      }
      get isFinite() {
        let ss = null,
          Qs = null;
        for (const fs of this._def.checks) {
          if ("finite" === fs.kind || "int" === fs.kind || "multipleOf" === fs.kind) return !0;
          "min" === fs.kind ? (null === Qs || fs.value > Qs) && (Qs = fs.value) : "max" === fs.kind && (null === ss || fs.value < ss) && (ss = fs.value)
        }
        return Number.isFinite(Qs) && Number.isFinite(ss)
      }
    }
    gs.create = ss => new gs({
      checks: [],
      typeName: IQ.ZodNumber,
      coerce: (null === ss || void 0 === ss ? void 0 : ss.coerce) || !1,
      ...rs(ss)
    });
    class bs extends us {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(ss) {
        this._def.coerce && (ss.data = BigInt(ss.data));
        if (this._getType(ss) !== Us.bigint) {
          const Qs = this._getOrReturnCtx(ss);
          return es(Qs, {
            code: as.invalid_type,
            expected: Us.bigint,
            received: Qs.parsedType
          }), Ns
        }
        let Qs;
        const fs = new ns;
        for (const Ts of this._def.checks)
          if ("min" === Ts.kind) {
            (Ts.inclusive ? ss.data < Ts.value : ss.data <= Ts.value) && (Qs = this._getOrReturnCtx(ss, Qs), es(Qs, {
              code: as.too_small,
              type: "bigint",
              minimum: Ts.value,
              inclusive: Ts.inclusive,
              message: Ts.message
            }), fs.qO())
          } else if ("max" === Ts.kind) {
          (Ts.inclusive ? ss.data > Ts.value : ss.data >= Ts.value) && (Qs = this._getOrReturnCtx(ss, Qs), es(Qs, {
            code: as.too_big,
            type: "bigint",
            maximum: Ts.value,
            inclusive: Ts.inclusive,
            message: Ts.message
          }), fs.qO())
        } else "multipleOf" === Ts.kind ? ss.data % Ts.value !== BigInt(0) && (Qs = this._getOrReturnCtx(ss, Qs), es(Qs, {
          code: as.not_multiple_of,
          multipleOf: Ts.value,
          message: Ts.message
        }), fs.qO()) : ls.assertNever(Ts);
        return {
          status: fs.value,
          value: ss.data
        }
      }
      gte(ss, Qs) {
        return this.setLimit("min", ss, !0, Ls.toString(Qs))
      }
      gt(ss, Qs) {
        return this.setLimit("min", ss, !1, Ls.toString(Qs))
      }
      lte(ss, Qs) {
        return this.setLimit("max", ss, !0, Ls.toString(Qs))
      }
      lt(ss, Qs) {
        return this.setLimit("max", ss, !1, Ls.toString(Qs))
      }
      setLimit(ss, Qs, fs, Ts) {
        return new bs({
          ...this._def,
          checks: [...this._def.checks, {
            kind: ss,
            value: Qs,
            inclusive: fs,
            message: Ls.toString(Ts)
          }]
        })
      }
      _addCheck(ss) {
        return new bs({
          ...this._def,
          checks: [...this._def.checks, ss]
        })
      }
      positive(ss) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: Ls.toString(ss)
        })
      }
      negative(ss) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: Ls.toString(ss)
        })
      }
      nonpositive(ss) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: Ls.toString(ss)
        })
      }
      nonnegative(ss) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: Ls.toString(ss)
        })
      }
      multipleOf(ss, Qs) {
        return this._addCheck({
          kind: "multipleOf",
          value: ss,
          message: Ls.toString(Qs)
        })
      }
      get minValue() {
        let ss = null;
        for (const Qs of this._def.checks) "min" === Qs.kind && (null === ss || Qs.value > ss) && (ss = Qs.value);
        return ss
      }
      get maxValue() {
        let ss = null;
        for (const Qs of this._def.checks) "max" === Qs.kind && (null === ss || Qs.value < ss) && (ss = Qs.value);
        return ss
      }
    }
    bs.create = ss => {
      var Qs;
      return new bs({
        checks: [],
        typeName: IQ.ZodBigInt,
        coerce: null !== (Qs = null === ss || void 0 === ss ? void 0 : ss.coerce) && void 0 !== Qs && Qs,
        ...rs(ss)
      })
    };
    class Ws extends us {
      _parse(ss) {
        this._def.coerce && (ss.data = Boolean(ss.data));
        if (this._getType(ss) !== Us.boolean) {
          const Qs = this._getOrReturnCtx(ss);
          return es(Qs, {
            code: as.invalid_type,
            expected: Us.boolean,
            received: Qs.parsedType
          }), Ns
        }
        return Gs(ss.data)
      }
    }
    Ws.create = ss => new Ws({
      typeName: IQ.ZodBoolean,
      coerce: (null === ss || void 0 === ss ? void 0 : ss.coerce) || !1,
      ...rs(ss)
    });
    class Xs extends us {
      _parse(ss) {
        this._def.coerce && (ss.data = new Date(ss.data));
        if (this._getType(ss) !== Us.date) {
          const Qs = this._getOrReturnCtx(ss);
          return es(Qs, {
            code: as.invalid_type,
            expected: Us.date,
            received: Qs.parsedType
          }), Ns
        }
        if (isNaN(ss.data.getTime())) {
          return es(this._getOrReturnCtx(ss), {
            code: as.invalid_date
          }), Ns
        }
        const Qs = new ns;
        let fs;
        for (const Ts of this._def.checks) "min" === Ts.kind ? ss.data.getTime() < Ts.value && (fs = this._getOrReturnCtx(ss, fs), es(fs, {
          code: as.too_small,
          message: Ts.message,
          inclusive: !0,
          exact: !1,
          minimum: Ts.value,
          type: "date"
        }), Qs.qO()) : "max" === Ts.kind ? ss.data.getTime() > Ts.value && (fs = this._getOrReturnCtx(ss, fs), es(fs, {
          code: as.too_big,
          message: Ts.message,
          inclusive: !0,
          exact: !1,
          maximum: Ts.value,
          type: "date"
        }), Qs.qO()) : ls.assertNever(Ts);
        return {
          status: Qs.value,
          value: new Date(ss.data.getTime())
        }
      }
      _addCheck(ss) {
        return new Xs({
          ...this._def,
          checks: [...this._def.checks, ss]
        })
      }
      min(ss, Qs) {
        return this._addCheck({
          kind: "min",
          value: ss.getTime(),
          message: Ls.toString(Qs)
        })
      }
      max(ss, Qs) {
        return this._addCheck({
          kind: "max",
          value: ss.getTime(),
          message: Ls.toString(Qs)
        })
      }
      get minDate() {
        let ss = null;
        for (const Qs of this._def.checks) "min" === Qs.kind && (null === ss || Qs.value > ss) && (ss = Qs.value);
        return null != ss ? new Date(ss) : null
      }
      get maxDate() {
        let ss = null;
        for (const Qs of this._def.checks) "max" === Qs.kind && (null === ss || Qs.value < ss) && (ss = Qs.value);
        return null != ss ? new Date(ss) : null
      }
    }
    Xs.create = ss => new Xs({
      checks: [],
      coerce: (null === ss || void 0 === ss ? void 0 : ss.coerce) || !1,
      typeName: IQ.ZodDate,
      ...rs(ss)
    });
    class Rs extends us {
      _parse(ss) {
        if (this._getType(ss) !== Us.symbol) {
          const Qs = this._getOrReturnCtx(ss);
          return es(Qs, {
            code: as.invalid_type,
            expected: Us.symbol,
            received: Qs.parsedType
          }), Ns
        }
        return Gs(ss.data)
      }
    }
    Rs.create = ss => new Rs({
      typeName: IQ.ZodSymbol,
      ...rs(ss)
    });
    class Ps extends us {
      _parse(ss) {
        if (this._getType(ss) !== Us.undefined) {
          const Qs = this._getOrReturnCtx(ss);
          return es(Qs, {
            code: as.invalid_type,
            expected: Us.undefined,
            received: Qs.parsedType
          }), Ns
        }
        return Gs(ss.data)
      }
    }
    Ps.create = ss => new Ps({
      typeName: IQ.ZodUndefined,
      ...rs(ss)
    });
    class os extends us {
      _parse(ss) {
        if (this._getType(ss) !== Us.null) {
          const Qs = this._getOrReturnCtx(ss);
          return es(Qs, {
            code: as.invalid_type,
            expected: Us.null,
            received: Qs.parsedType
          }), Ns
        }
        return Gs(ss.data)
      }
    }
    os.create = ss => new os({
      typeName: IQ.ZodNull,
      ...rs(ss)
    });
    class Ss extends us {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(ss) {
        return Gs(ss.data)
      }
    }
    Ss.create = ss => new Ss({
      typeName: IQ.ZodAny,
      ...rs(ss)
    });
    class sQ extends us {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(ss) {
        return Gs(ss.data)
      }
    }
    sQ.create = ss => new sQ({
      typeName: IQ.ZodUnknown,
      ...rs(ss)
    });
    class QQ extends us {
      _parse(ss) {
        const Qs = this._getOrReturnCtx(ss);
        return es(Qs, {
          code: as.invalid_type,
          expected: Us.never,
          received: Qs.parsedType
        }), Ns
      }
    }
    QQ.create = ss => new QQ({
      typeName: IQ.ZodNever,
      ...rs(ss)
    });
    class fQ extends us {
      _parse(ss) {
        if (this._getType(ss) !== Us.undefined) {
          const Qs = this._getOrReturnCtx(ss);
          return es(Qs, {
            code: as.invalid_type,
            expected: Us.void,
            received: Qs.parsedType
          }), Ns
        }
        return Gs(ss.data)
      }
    }
    fQ.create = ss => new fQ({
      typeName: IQ.ZodVoid,
      ...rs(ss)
    });
    class TQ extends us {
      _parse(ss) {
        const {
          ctx: Qs,
          status: fs
        } = this._processInputParams(ss), Ts = this._def;
        if (Qs.parsedType !== Us.array) return es(Qs, {
          code: as.invalid_type,
          expected: Us.array,
          received: Qs.parsedType
        }), Ns;
        if (null !== Ts.exactLength) {
          const ss = Qs.data.length > Ts.exactLength.value,
            ws = Qs.data.length < Ts.exactLength.value;
          (ss || ws) && (es(Qs, {
            code: ss ? as.too_big : as.too_small,
            minimum: ws ? Ts.exactLength.value : void 0,
            maximum: ss ? Ts.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: Ts.exactLength.message
          }), fs.qO())
        }
        if (null !== Ts.minLength && Qs.data.length < Ts.minLength.value && (es(Qs, {
            code: as.too_small,
            minimum: Ts.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: Ts.minLength.message
          }), fs.qO()), null !== Ts.maxLength && Qs.data.length > Ts.maxLength.value && (es(Qs, {
            code: as.too_big,
            maximum: Ts.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: Ts.maxLength.message
          }), fs.qO()), Qs.common.async) return Promise.all([...Qs.data].map(((ss, fs) => Ts.type._parseAsync(new ds(Qs, ss, Qs.path, fs))))).then((ss => ns.mergeArray(fs, ss)));
        const ws = [...Qs.data].map(((ss, fs) => Ts.type._parseSync(new ds(Qs, ss, Qs.path, fs))));
        return ns.mergeArray(fs, ws)
      }
      get element() {
        return this._def.type
      }
      min(ss, Qs) {
        return new TQ({
          ...this._def,
          minLength: {
            value: ss,
            message: Ls.toString(Qs)
          }
        })
      }
      max(ss, Qs) {
        return new TQ({
          ...this._def,
          maxLength: {
            value: ss,
            message: Ls.toString(Qs)
          }
        })
      }
      length(ss, Qs) {
        return new TQ({
          ...this._def,
          exactLength: {
            value: ss,
            message: Ls.toString(Qs)
          }
        })
      }
      nonempty(ss) {
        return this.min(1, ss)
      }
    }

    function wQ(ss) {
      if (ss instanceof DQ) {
        const Qs = {};
        for (const fs in ss.shape) {
          const Ts = ss.shape[fs];
          Qs[fs] = jQ.create(wQ(Ts))
        }
        return new DQ({
          ...ss._def,
          shape: () => Qs
        })
      }
      return ss instanceof TQ ? new TQ({
        ...ss._def,
        type: wQ(ss.element)
      }) : ss instanceof jQ ? jQ.create(wQ(ss.unwrap())) : ss instanceof CQ ? CQ.create(wQ(ss.unwrap())) : ss instanceof HQ ? HQ.create(ss.items.map((ss => wQ(ss)))) : ss
    }
    TQ.create = (ss, Qs) => new TQ({
      type: ss,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: IQ.ZodArray,
      ...rs(Qs)
    });
    class DQ extends us {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const ss = this._def.shape(),
          Qs = ls.objectKeys(ss);
        return this._cached = {
          shape: ss,
          keys: Qs
        }
      }
      _parse(ss) {
        if (this._getType(ss) !== Us.object) {
          const Qs = this._getOrReturnCtx(ss);
          return es(Qs, {
            code: as.invalid_type,
            expected: Us.object,
            received: Qs.parsedType
          }), Ns
        }
        const {
          status: Qs,
          ctx: fs
        } = this._processInputParams(ss), {
          shape: Ts,
          keys: ws
        } = this._getCached(), Ds = [];
        if (!(this._def.catchall instanceof QQ && "strip" === this._def.unknownKeys))
          for (const ls in fs.data) ws.includes(ls) || Ds.push(ls);
        const Ks = [];
        for (const ls of ws) {
          const ss = Ts[ls],
            Qs = fs.data[ls];
          Ks.push({
            key: {
              status: "valid",
              value: ls
            },
            value: ss._parse(new ds(fs, Qs, fs.path, ls)),
            alwaysSet: ls in fs.data
          })
        }
        if (this._def.catchall instanceof QQ) {
          const ss = this._def.unknownKeys;
          if ("passthrough" === ss)
            for (const Qs of Ds) Ks.push({
              key: {
                status: "valid",
                value: Qs
              },
              value: {
                status: "valid",
                value: fs.data[Qs]
              }
            });
          else if ("strict" === ss) Ds.length > 0 && (es(fs, {
            code: as.unrecognized_keys,
            keys: Ds
          }), Qs.qO());
          else if ("strip" !== ss) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const ss = this._def.catchall;
          for (const Qs of Ds) {
            const Ts = fs.data[Qs];
            Ks.push({
              key: {
                status: "valid",
                value: Qs
              },
              value: ss._parse(new ds(fs, Ts, fs.path, Qs)),
              alwaysSet: Qs in fs.data
            })
          }
        }
        return fs.common.async ? Promise.resolve().then((async () => {
          const ss = [];
          for (const Qs of Ks) {
            const fs = await Qs.key;
            ss.push({
              key: fs,
              value: await Qs.value,
              alwaysSet: Qs.alwaysSet
            })
          }
          return ss
        })).then((ss => ns.mergeObjectSync(Qs, ss))) : ns.mergeObjectSync(Qs, Ks)
      }
      get shape() {
        return this._def.shape()
      }
      strict(ss) {
        return Ls.errToObj, new DQ({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== ss ? {
            errorMap: (Qs, fs) => {
              var Ts, ws, Ds, Ks;
              const ls = null !== (Ds = null === (ws = (Ts = this._def).errorMap) || void 0 === ws ? void 0 : ws.call(Ts, Qs, fs).message) && void 0 !== Ds ? Ds : fs.defaultError;
              return "unrecognized_keys" === Qs.code ? {
                message: null !== (Ks = Ls.errToObj(ss).message) && void 0 !== Ks ? Ks : ls
              } : {
                message: ls
              }
            }
          } : {}
        })
      }
      strip() {
        return new DQ({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new DQ({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(ss) {
        return new DQ({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...ss
          })
        })
      }
      merge(ss) {
        return new DQ({
          unknownKeys: ss._def.unknownKeys,
          catchall: ss._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...ss._def.shape()
          }),
          typeName: IQ.ZodObject
        })
      }
      setKey(ss, Qs) {
        return this.augment({
          [ss]: Qs
        })
      }
      catchall(ss) {
        return new DQ({
          ...this._def,
          catchall: ss
        })
      }
      aB(ss) {
        const Qs = {};
        return ls.objectKeys(ss).forEach((fs => {
          ss[fs] && this.shape[fs] && (Qs[fs] = this.shape[fs])
        })), new DQ({
          ...this._def,
          shape: () => Qs
        })
      }
      omit(ss) {
        const Qs = {};
        return ls.objectKeys(this.shape).forEach((fs => {
          ss[fs] || (Qs[fs] = this.shape[fs])
        })), new DQ({
          ...this._def,
          shape: () => Qs
        })
      }
      deepPartial() {
        return wQ(this)
      }
      partial(ss) {
        const Qs = {};
        return ls.objectKeys(this.shape).forEach((fs => {
          const Ts = this.shape[fs];
          ss && !ss[fs] ? Qs[fs] = Ts : Qs[fs] = Ts.optional()
        })), new DQ({
          ...this._def,
          shape: () => Qs
        })
      }
      required(ss) {
        const Qs = {};
        return ls.objectKeys(this.shape).forEach((fs => {
          if (ss && !ss[fs]) Qs[fs] = this.shape[fs];
          else {
            let ss = this.shape[fs];
            for (; ss instanceof jQ;) ss = ss._def.innerType;
            Qs[fs] = ss
          }
        })), new DQ({
          ...this._def,
          shape: () => Qs
        })
      }
      keyof() {
        return eQ(ls.objectKeys(this.shape))
      }
    }
    DQ.create = (ss, Qs) => new DQ({
      shape: () => ss,
      unknownKeys: "strip",
      catchall: QQ.create(),
      typeName: IQ.ZodObject,
      ...rs(Qs)
    }), DQ.strictCreate = (ss, Qs) => new DQ({
      shape: () => ss,
      unknownKeys: "strict",
      catchall: QQ.create(),
      typeName: IQ.ZodObject,
      ...rs(Qs)
    }), DQ.lazycreate = (ss, Qs) => new DQ({
      shape: ss,
      unknownKeys: "strip",
      catchall: QQ.create(),
      typeName: IQ.ZodObject,
      ...rs(Qs)
    });
    class KQ extends us {
      _parse(ss) {
        const {
          ctx: Qs
        } = this._processInputParams(ss), fs = this._def.options;
        if (Qs.common.async) return Promise.all(fs.map((async ss => {
          const fs = {
            ...Qs,
            common: {
              ...Qs.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await ss._parseAsync({
              data: Qs.data,
              path: Qs.path,
              parent: fs
            }),
            ctx: fs
          }
        }))).then((function(ss) {
          for (const Qs of ss)
            if ("valid" === Qs.result.status) return Qs.result;
          for (const Ts of ss)
            if ("qO" === Ts.result.status) return Qs.common.issues.push(...Ts.ctx.common.issues), Ts.result;
          const fs = ss.map((ss => new Bs(ss.ctx.common.issues)));
          return es(Qs, {
            code: as.invalid_union,
            unionErrors: fs
          }), Ns
        }));
        {
          let ss;
          const Ts = [];
          for (const Ds of fs) {
            const fs = {
                ...Qs,
                common: {
                  ...Qs.common,
                  issues: []
                },
                parent: null
              },
              ws = Ds._parseSync({
                data: Qs.data,
                path: Qs.path,
                parent: fs
              });
            if ("valid" === ws.status) return ws;
            "qO" !== ws.status || ss || (ss = {
              result: ws,
              ctx: fs
            }), fs.common.issues.length && Ts.push(fs.common.issues)
          }
          if (ss) return Qs.common.issues.push(...ss.ctx.common.issues), ss.result;
          const ws = Ts.map((ss => new Bs(ss)));
          return es(Qs, {
            code: as.invalid_union,
            unionErrors: ws
          }), Ns
        }
      }
      get options() {
        return this._def.options
      }
    }
    KQ.create = (ss, Qs) => new KQ({
      options: ss,
      typeName: IQ.ZodUnion,
      ...rs(Qs)
    });
    const lQ = ss => ss instanceof MQ ? lQ(ss.schema) : ss instanceof GQ ? lQ(ss.innerType()) : ss instanceof yQ ? [ss.value] : ss instanceof nQ ? ss.options : ss instanceof NQ ? Object.keys(ss.enum) : ss instanceof kQ ? lQ(ss._def.innerType) : ss instanceof Ps ? [void 0] : ss instanceof os ? [null] : null;
    class FQ extends us {
      _parse(ss) {
        const {
          ctx: Qs
        } = this._processInputParams(ss);
        if (Qs.parsedType !== Us.object) return es(Qs, {
          code: as.invalid_type,
          expected: Us.object,
          received: Qs.parsedType
        }), Ns;
        const fs = this.discriminator,
          Ts = Qs.data[fs],
          ws = this.optionsMap.get(Ts);
        return ws ? Qs.common.async ? ws._parseAsync({
          data: Qs.data,
          path: Qs.path,
          parent: Qs
        }) : ws._parseSync({
          data: Qs.data,
          path: Qs.path,
          parent: Qs
        }) : (es(Qs, {
          code: as.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [fs]
        }), Ns)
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
      static create(ss, Qs, fs) {
        const Ts = new Map;
        for (const ws of Qs) {
          const Qs = lQ(ws.shape[ss]);
          if (!Qs) throw new Error(`A discriminator value for key \`${ss}\` could not be extracted from all schema options`);
          for (const fs of Qs) {
            if (Ts.has(fs)) throw new Error(`Discriminator property ${String(ss)} has duplicate value ${String(fs)}`);
            Ts.set(fs, ws)
          }
        }
        return new FQ({
          typeName: IQ.ZodDiscriminatedUnion,
          discriminator: ss,
          options: Qs,
          optionsMap: Ts,
          ...rs(fs)
        })
      }
    }

    function vQ(ss, Qs) {
      const fs = Hs(ss),
        Ts = Hs(Qs);
      if (ss === Qs) return {
        valid: !0,
        data: ss
      };
      if (fs === Us.object && Ts === Us.object) {
        const fs = ls.objectKeys(Qs),
          Ts = ls.objectKeys(ss).filter((ss => -1 !== fs.indexOf(ss))),
          ws = {
            ...ss,
            ...Qs
          };
        for (const Ds of Ts) {
          const fs = vQ(ss[Ds], Qs[Ds]);
          if (!fs.valid) return {
            valid: !1
          };
          ws[Ds] = fs.data
        }
        return {
          valid: !0,
          data: ws
        }
      }
      if (fs === Us.array && Ts === Us.array) {
        if (ss.length !== Qs.length) return {
          valid: !1
        };
        const fs = [];
        for (let Ts = 0; Ts < ss.length; Ts++) {
          const ws = vQ(ss[Ts], Qs[Ts]);
          if (!ws.valid) return {
            valid: !1
          };
          fs.push(ws.data)
        }
        return {
          valid: !0,
          data: fs
        }
      }
      return fs === Us.date && Ts === Us.date && +ss === +Qs ? {
        valid: !0,
        data: ss
      } : {
        valid: !1
      }
    }
    class UQ extends us {
      _parse(ss) {
        const {
          status: Qs,
          ctx: fs
        } = this._processInputParams(ss), Ts = (ss, Ts) => {
          if (Cs(ss) || Cs(Ts)) return Ns;
          const ws = vQ(ss.value, Ts.value);
          return ws.valid ? ((ks(ss) || ks(Ts)) && Qs.qO(), {
            status: Qs.value,
            value: ws.data
          }) : (es(fs, {
            code: as.invalid_intersection_types
          }), Ns)
        };
        return fs.common.async ? Promise.all([this._def.left._parseAsync({
          data: fs.data,
          path: fs.path,
          parent: fs
        }), this._def.right._parseAsync({
          data: fs.data,
          path: fs.path,
          parent: fs
        })]).then((ss => {
          let [Qs, fs] = ss;
          return Ts(Qs, fs)
        })) : Ts(this._def.left._parseSync({
          data: fs.data,
          path: fs.path,
          parent: fs
        }), this._def.right._parseSync({
          data: fs.data,
          path: fs.path,
          parent: fs
        }))
      }
    }
    UQ.create = (ss, Qs, fs) => new UQ({
      left: ss,
      right: Qs,
      typeName: IQ.ZodIntersection,
      ...rs(fs)
    });
    class HQ extends us {
      _parse(ss) {
        const {
          status: Qs,
          ctx: fs
        } = this._processInputParams(ss);
        if (fs.parsedType !== Us.array) return es(fs, {
          code: as.invalid_type,
          expected: Us.array,
          received: fs.parsedType
        }), Ns;
        if (fs.data.length < this._def.items.length) return es(fs, {
          code: as.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), Ns;
        !this._def.rest && fs.data.length > this._def.items.length && (es(fs, {
          code: as.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), Qs.qO());
        const Ts = [...fs.data].map(((ss, Qs) => {
          const Ts = this._def.items[Qs] || this._def.rest;
          return Ts ? Ts._parse(new ds(fs, ss, fs.path, Qs)) : null
        })).filter((ss => !!ss));
        return fs.common.async ? Promise.all(Ts).then((ss => ns.mergeArray(Qs, ss))) : ns.mergeArray(Qs, Ts)
      }
      get items() {
        return this._def.items
      }
      rest(ss) {
        return new HQ({
          ...this._def,
          rest: ss
        })
      }
    }
    HQ.create = (ss, Qs) => {
      if (!Array.isArray(ss)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new HQ({
        items: ss,
        typeName: IQ.ZodTuple,
        rest: null,
        ...rs(Qs)
      })
    };
    class aQ extends us {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(ss) {
        const {
          status: Qs,
          ctx: fs
        } = this._processInputParams(ss);
        if (fs.parsedType !== Us.object) return es(fs, {
          code: as.invalid_type,
          expected: Us.object,
          received: fs.parsedType
        }), Ns;
        const Ts = [],
          ws = this._def.keyType,
          Ds = this._def.valueType;
        for (const Ks in fs.data) Ts.push({
          key: ws._parse(new ds(fs, Ks, fs.path, Ks)),
          value: Ds._parse(new ds(fs, fs.data[Ks], fs.path, Ks))
        });
        return fs.common.async ? ns.mergeObjectAsync(Qs, Ts) : ns.mergeObjectSync(Qs, Ts)
      }
      get element() {
        return this._def.valueType
      }
      static create(ss, Qs, fs) {
        return new aQ(Qs instanceof us ? {
          keyType: ss,
          valueType: Qs,
          typeName: IQ.ZodRecord,
          ...rs(fs)
        } : {
          keyType: zs.create(),
          valueType: ss,
          typeName: IQ.ZodRecord,
          ...rs(Qs)
        })
      }
    }
    class BQ extends us {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(ss) {
        const {
          status: Qs,
          ctx: fs
        } = this._processInputParams(ss);
        if (fs.parsedType !== Us.map) return es(fs, {
          code: as.invalid_type,
          expected: Us.map,
          received: fs.parsedType
        }), Ns;
        const Ts = this._def.keyType,
          ws = this._def.valueType,
          Ds = [...fs.data.entries()].map(((ss, Qs) => {
            let [Ds, Ks] = ss;
            return {
              key: Ts._parse(new ds(fs, Ds, fs.path, [Qs, "key"])),
              value: ws._parse(new ds(fs, Ks, fs.path, [Qs, "value"]))
            }
          }));
        if (fs.common.async) {
          const ss = new Map;
          return Promise.resolve().then((async () => {
            for (const fs of Ds) {
              const Ts = await fs.key,
                ws = await fs.value;
              if ("aborted" === Ts.status || "aborted" === ws.status) return Ns;
              "qO" !== Ts.status && "qO" !== ws.status || Qs.qO(), ss.set(Ts.value, ws.value)
            }
            return {
              status: Qs.value,
              value: ss
            }
          }))
        } {
          const ss = new Map;
          for (const fs of Ds) {
            const Ts = fs.key,
              ws = fs.value;
            if ("aborted" === Ts.status || "aborted" === ws.status) return Ns;
            "qO" !== Ts.status && "qO" !== ws.status || Qs.qO(), ss.set(Ts.value, ws.value)
          }
          return {
            status: Qs.value,
            value: ss
          }
        }
      }
    }
    BQ.create = (ss, Qs, fs) => new BQ({
      valueType: Qs,
      keyType: ss,
      typeName: IQ.ZodMap,
      ...rs(fs)
    });
    class OQ extends us {
      _parse(ss) {
        const {
          status: Qs,
          ctx: fs
        } = this._processInputParams(ss);
        if (fs.parsedType !== Us.set) return es(fs, {
          code: as.invalid_type,
          expected: Us.set,
          received: fs.parsedType
        }), Ns;
        const Ts = this._def;
        null !== Ts.minSize && fs.data.size < Ts.minSize.value && (es(fs, {
          code: as.too_small,
          minimum: Ts.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: Ts.minSize.message
        }), Qs.qO()), null !== Ts.maxSize && fs.data.size > Ts.maxSize.value && (es(fs, {
          code: as.too_big,
          maximum: Ts.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: Ts.maxSize.message
        }), Qs.qO());
        const ws = this._def.valueType;

        function Ds(ss) {
          const fs = new Set;
          for (const Ts of ss) {
            if ("aborted" === Ts.status) return Ns;
            "qO" === Ts.status && Qs.qO(), fs.add(Ts.value)
          }
          return {
            status: Qs.value,
            value: fs
          }
        }
        const Ks = [...fs.data.values()].map(((ss, Qs) => ws._parse(new ds(fs, ss, fs.path, Qs))));
        return fs.common.async ? Promise.all(Ks).then((ss => Ds(ss))) : Ds(Ks)
      }
      min(ss, Qs) {
        return new OQ({
          ...this._def,
          minSize: {
            value: ss,
            message: Ls.toString(Qs)
          }
        })
      }
      max(ss, Qs) {
        return new OQ({
          ...this._def,
          maxSize: {
            value: ss,
            message: Ls.toString(Qs)
          }
        })
      }
      size(ss, Qs) {
        return this.min(ss, Qs).max(ss, Qs)
      }
      nonempty(ss) {
        return this.min(1, ss)
      }
    }
    OQ.create = (ss, Qs) => new OQ({
      valueType: ss,
      minSize: null,
      maxSize: null,
      typeName: IQ.ZodSet,
      ...rs(Qs)
    });
    class AQ extends us {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(ss) {
        const {
          ctx: Qs
        } = this._processInputParams(ss);
        if (Qs.parsedType !== Us.function) return es(Qs, {
          code: as.invalid_type,
          expected: Us.function,
          received: Qs.parsedType
        }), Ns;

        function fs(ss, fs) {
          return ys({
            data: ss,
            path: Qs.path,
            errorMaps: [Qs.common.contextualErrorMap, Qs.schemaErrorMap, Ms(), Os].filter((ss => !!ss)),
            issueData: {
              code: as.invalid_arguments,
              argumentsError: fs
            }
          })
        }

        function Ts(ss, fs) {
          return ys({
            data: ss,
            path: Qs.path,
            errorMaps: [Qs.common.contextualErrorMap, Qs.schemaErrorMap, Ms(), Os].filter((ss => !!ss)),
            issueData: {
              code: as.invalid_return_type,
              returnTypeError: fs
            }
          })
        }
        const ws = {
            errorMap: Qs.common.contextualErrorMap
          },
          Ds = Qs.data;
        if (this._def.returns instanceof cQ) {
          const ss = this;
          return Gs((async function() {
            for (var Qs = arguments.length, Ks = new Array(Qs), ls = 0; ls < Qs; ls++) Ks[ls] = arguments[ls];
            const Fs = new Bs([]),
              vs = await ss._def.args.parseAsync(Ks, ws).catch((ss => {
                throw Fs.addIssue(fs(Ks, ss)), Fs
              })),
              Us = await Reflect.apply(Ds, this, vs);
            return await ss._def.returns._def.type.parseAsync(Us, ws).catch((ss => {
              throw Fs.addIssue(Ts(Us, ss)), Fs
            }))
          }))
        } {
          const ss = this;
          return Gs((function() {
            for (var Qs = arguments.length, Ks = new Array(Qs), ls = 0; ls < Qs; ls++) Ks[ls] = arguments[ls];
            const Fs = ss._def.args.safeParse(Ks, ws);
            if (!Fs.success) throw new Bs([fs(Ks, Fs.error)]);
            const vs = Reflect.apply(Ds, this, Fs.data),
              Us = ss._def.returns.safeParse(vs, ws);
            if (!Us.success) throw new Bs([Ts(vs, Us.error)]);
            return Us.data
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
        for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
        return new AQ({
          ...this._def,
          args: HQ.create(Qs).rest(sQ.create())
        })
      }
      returns(ss) {
        return new AQ({
          ...this._def,
          returns: ss
        })
      }
      implement(ss) {
        return this.parse(ss)
      }
      strictImplement(ss) {
        return this.parse(ss)
      }
      static create(ss, Qs, fs) {
        return new AQ({
          args: ss || HQ.create([]).rest(sQ.create()),
          returns: Qs || sQ.create(),
          typeName: IQ.ZodFunction,
          ...rs(fs)
        })
      }
    }
    class MQ extends us {
      get schema() {
        return this._def.getter()
      }
      _parse(ss) {
        const {
          ctx: Qs
        } = this._processInputParams(ss);
        return this._def.getter()._parse({
          data: Qs.data,
          path: Qs.path,
          parent: Qs
        })
      }
    }
    MQ.create = (ss, Qs) => new MQ({
      getter: ss,
      typeName: IQ.ZodLazy,
      ...rs(Qs)
    });
    class yQ extends us {
      _parse(ss) {
        if (ss.data !== this._def.value) {
          const Qs = this._getOrReturnCtx(ss);
          return es(Qs, {
            received: Qs.data,
            code: as.invalid_literal,
            expected: this._def.value
          }), Ns
        }
        return {
          status: "valid",
          value: ss.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function eQ(ss, Qs) {
      return new nQ({
        values: ss,
        typeName: IQ.ZodEnum,
        ...rs(Qs)
      })
    }
    yQ.create = (ss, Qs) => new yQ({
      value: ss,
      typeName: IQ.ZodLiteral,
      ...rs(Qs)
    });
    class nQ extends us {
      _parse(ss) {
        if ("string" !== typeof ss.data) {
          const Qs = this._getOrReturnCtx(ss),
            fs = this._def.values;
          return es(Qs, {
            expected: ls.joinValues(fs),
            received: Qs.parsedType,
            code: as.invalid_type
          }), Ns
        }
        if (-1 === this._def.values.indexOf(ss.data)) {
          const Qs = this._getOrReturnCtx(ss),
            fs = this._def.values;
          return es(Qs, {
            received: Qs.data,
            code: as.invalid_enum_value,
            options: fs
          }), Ns
        }
        return Gs(ss.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const ss = {};
        for (const Qs of this._def.values) ss[Qs] = Qs;
        return ss
      }
      get Values() {
        const ss = {};
        for (const Qs of this._def.values) ss[Qs] = Qs;
        return ss
      }
      get Enum() {
        const ss = {};
        for (const Qs of this._def.values) ss[Qs] = Qs;
        return ss
      }
      extract(ss) {
        return nQ.create(ss)
      }
      exclude(ss) {
        return nQ.create(this.options.filter((Qs => !ss.includes(Qs))))
      }
    }
    nQ.create = eQ;
    class NQ extends us {
      _parse(ss) {
        const Qs = ls.getValidEnumValues(this._def.values),
          fs = this._getOrReturnCtx(ss);
        if (fs.parsedType !== Us.string && fs.parsedType !== Us.number) {
          const ss = ls.objectValues(Qs);
          return es(fs, {
            expected: ls.joinValues(ss),
            received: fs.parsedType,
            code: as.invalid_type
          }), Ns
        }
        if (-1 === Qs.indexOf(ss.data)) {
          const ss = ls.objectValues(Qs);
          return es(fs, {
            received: fs.data,
            code: as.invalid_enum_value,
            options: ss
          }), Ns
        }
        return Gs(ss.data)
      }
      get enum() {
        return this._def.values
      }
    }
    NQ.create = (ss, Qs) => new NQ({
      values: ss,
      typeName: IQ.ZodNativeEnum,
      ...rs(Qs)
    });
    class cQ extends us {
      unwrap() {
        return this._def.type
      }
      _parse(ss) {
        const {
          ctx: Qs
        } = this._processInputParams(ss);
        if (Qs.parsedType !== Us.promise && !1 === Qs.common.async) return es(Qs, {
          code: as.invalid_type,
          expected: Us.promise,
          received: Qs.parsedType
        }), Ns;
        const fs = Qs.parsedType === Us.promise ? Qs.data : Promise.resolve(Qs.data);
        return Gs(fs.then((ss => this._def.type.parseAsync(ss, {
          path: Qs.path,
          errorMap: Qs.common.contextualErrorMap
        }))))
      }
    }
    cQ.create = (ss, Qs) => new cQ({
      type: ss,
      typeName: IQ.ZodPromise,
      ...rs(Qs)
    });
    class GQ extends us {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === IQ.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(ss) {
        const {
          status: Qs,
          ctx: fs
        } = this._processInputParams(ss), Ts = this._def.effect || null, ws = {
          addIssue: ss => {
            es(fs, ss), ss.fatal ? Qs.abort() : Qs.qO()
          },
          get path() {
            return fs.path
          }
        };
        if (ws.addIssue = ws.addIssue.bind(ws), "preprocess" === Ts.type) {
          const ss = Ts.transform(fs.data, ws);
          return fs.common.issues.length ? {
            status: "qO",
            value: fs.data
          } : fs.common.async ? Promise.resolve(ss).then((ss => this._def.schema._parseAsync({
            data: ss,
            path: fs.path,
            parent: fs
          }))) : this._def.schema._parseSync({
            data: ss,
            path: fs.path,
            parent: fs
          })
        }
        if ("refinement" === Ts.type) {
          const ss = ss => {
            const Qs = Ts.refinement(ss, ws);
            if (fs.common.async) return Promise.resolve(Qs);
            if (Qs instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return ss
          };
          if (!1 === fs.common.async) {
            const Ts = this._def.schema._parseSync({
              data: fs.data,
              path: fs.path,
              parent: fs
            });
            return "aborted" === Ts.status ? Ns : ("qO" === Ts.status && Qs.qO(), ss(Ts.value), {
              status: Qs.value,
              value: Ts.value
            })
          }
          return this._def.schema._parseAsync({
            data: fs.data,
            path: fs.path,
            parent: fs
          }).then((fs => "aborted" === fs.status ? Ns : ("qO" === fs.status && Qs.qO(), ss(fs.value).then((() => ({
            status: Qs.value,
            value: fs.value
          }))))))
        }
        if ("transform" === Ts.type) {
          if (!1 === fs.common.async) {
            const ss = this._def.schema._parseSync({
              data: fs.data,
              path: fs.path,
              parent: fs
            });
            if (!hs(ss)) return ss;
            const Ds = Ts.transform(ss.value, ws);
            if (Ds instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: Qs.value,
              value: Ds
            }
          }
          return this._def.schema._parseAsync({
            data: fs.data,
            path: fs.path,
            parent: fs
          }).then((ss => hs(ss) ? Promise.resolve(Ts.transform(ss.value, ws)).then((ss => ({
            status: Qs.value,
            value: ss
          }))) : ss))
        }
        ls.assertNever(Ts)
      }
    }
    GQ.create = (ss, Qs, fs) => new GQ({
      schema: ss,
      typeName: IQ.ZodEffects,
      effect: Qs,
      ...rs(fs)
    }), GQ.createWithPreprocess = (ss, Qs, fs) => new GQ({
      schema: Qs,
      effect: {
        type: "preprocess",
        transform: ss
      },
      typeName: IQ.ZodEffects,
      ...rs(fs)
    });
    class jQ extends us {
      _parse(ss) {
        return this._getType(ss) === Us.undefined ? Gs(void 0) : this._def.innerType._parse(ss)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    jQ.create = (ss, Qs) => new jQ({
      innerType: ss,
      typeName: IQ.ZodOptional,
      ...rs(Qs)
    });
    class CQ extends us {
      _parse(ss) {
        return this._getType(ss) === Us.null ? Gs(null) : this._def.innerType._parse(ss)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    CQ.create = (ss, Qs) => new CQ({
      innerType: ss,
      typeName: IQ.ZodNullable,
      ...rs(Qs)
    });
    class kQ extends us {
      _parse(ss) {
        const {
          ctx: Qs
        } = this._processInputParams(ss);
        let fs = Qs.data;
        return Qs.parsedType === Us.undefined && (fs = this._def.defaultValue()), this._def.innerType._parse({
          data: fs,
          path: Qs.path,
          parent: Qs
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    kQ.create = (ss, Qs) => new kQ({
      innerType: ss,
      typeName: IQ.ZodDefault,
      defaultValue: "function" === typeof Qs.default ? Qs.default : () => Qs.default,
      ...rs(Qs)
    });
    class hQ extends us {
      _parse(ss) {
        const {
          ctx: Qs
        } = this._processInputParams(ss), fs = {
          ...Qs,
          common: {
            ...Qs.common,
            issues: []
          }
        }, Ts = this._def.innerType._parse({
          data: fs.data,
          path: fs.path,
          parent: {
            ...fs
          }
        });
        return Zs(Ts) ? Ts.then((ss => ({
          status: "valid",
          value: "valid" === ss.status ? ss.value : this._def.catchValue({
            get error() {
              return new Bs(fs.common.issues)
            },
            input: fs.data
          })
        }))) : {
          status: "valid",
          value: "valid" === Ts.status ? Ts.value : this._def.catchValue({
            get error() {
              return new Bs(fs.common.issues)
            },
            input: fs.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    hQ.create = (ss, Qs) => new hQ({
      innerType: ss,
      typeName: IQ.ZodCatch,
      catchValue: "function" === typeof Qs.catch ? Qs.catch : () => Qs.catch,
      ...rs(Qs)
    });
    class ZQ extends us {
      _parse(ss) {
        if (this._getType(ss) !== Us.nan) {
          const Qs = this._getOrReturnCtx(ss);
          return es(Qs, {
            code: as.invalid_type,
            expected: Us.nan,
            received: Qs.parsedType
          }), Ns
        }
        return {
          status: "valid",
          value: ss.data
        }
      }
    }
    ZQ.create = ss => new ZQ({
      typeName: IQ.ZodNaN,
      ...rs(ss)
    });
    const LQ = Symbol("zod_brand");
    class dQ extends us {
      _parse(ss) {
        const {
          ctx: Qs
        } = this._processInputParams(ss), fs = Qs.data;
        return this._def.type._parse({
          data: fs,
          path: Qs.path,
          parent: Qs
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class tQ extends us {
      _parse(ss) {
        const {
          status: Qs,
          ctx: fs
        } = this._processInputParams(ss);
        if (fs.common.async) {
          return (async () => {
            const ss = await this._def.in._parseAsync({
              data: fs.data,
              path: fs.path,
              parent: fs
            });
            return "aborted" === ss.status ? Ns : "qO" === ss.status ? (Qs.qO(), cs(ss.value)) : this._def.out._parseAsync({
              data: ss.value,
              path: fs.path,
              parent: fs
            })
          })()
        } {
          const ss = this._def.in._parseSync({
            data: fs.data,
            path: fs.path,
            parent: fs
          });
          return "aborted" === ss.status ? Ns : "qO" === ss.status ? (Qs.qO(), {
            status: "qO",
            value: ss.value
          }) : this._def.out._parseSync({
            data: ss.value,
            path: fs.path,
            parent: fs
          })
        }
      }
      static create(ss, Qs) {
        return new tQ({
          in: ss,
          out: Qs,
          typeName: IQ.ZodPipeline
        })
      }
    }
    class JQ extends us {
      _parse(ss) {
        const Qs = this._def.innerType._parse(ss);
        return hs(Qs) && (Qs.value = Object.freeze(Qs.value)), Qs
      }
    }
    JQ.create = (ss, Qs) => new JQ({
      innerType: ss,
      typeName: IQ.ZodReadonly,
      ...rs(Qs)
    });
    const rQ = function(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          fs = arguments.length > 2 ? arguments[2] : void 0;
        return ss ? Ss.create().superRefine(((Ts, ws) => {
          var Ds, Ks;
          if (!ss(Ts)) {
            const ss = "function" === typeof Qs ? Qs(Ts) : "string" === typeof Qs ? {
                message: Qs
              } : Qs,
              ls = null === (Ks = null !== (Ds = ss.fatal) && void 0 !== Ds ? Ds : fs) || void 0 === Ks || Ks,
              Fs = "string" === typeof ss ? {
                message: ss
              } : ss;
            ws.addIssue({
              code: "custom",
              ...Fs,
              fatal: ls
            })
          }
        })) : Ss.create()
      },
      uQ = {
        object: DQ.lazycreate
      };
    var IQ;
    ! function(ss) {
      ss.ZodString = "ZodString", ss.ZodNumber = "ZodNumber", ss.ZodNaN = "ZodNaN", ss.ZodBigInt = "ZodBigInt", ss.ZodBoolean = "ZodBoolean", ss.ZodDate = "ZodDate", ss.ZodSymbol = "ZodSymbol", ss.ZodUndefined = "ZodUndefined", ss.ZodNull = "ZodNull", ss.ZodAny = "ZodAny", ss.ZodUnknown = "ZodUnknown", ss.ZodNever = "ZodNever", ss.ZodVoid = "ZodVoid", ss.ZodArray = "ZodArray", ss.ZodObject = "ZodObject", ss.ZodUnion = "ZodUnion", ss.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", ss.ZodIntersection = "ZodIntersection", ss.ZodTuple = "ZodTuple", ss.ZodRecord = "ZodRecord", ss.ZodMap = "ZodMap", ss.ZodSet = "ZodSet", ss.ZodFunction = "ZodFunction", ss.ZodLazy = "ZodLazy", ss.ZodLiteral = "ZodLiteral", ss.ZodEnum = "ZodEnum", ss.ZodEffects = "ZodEffects", ss.ZodNativeEnum = "ZodNativeEnum", ss.ZodOptional = "ZodOptional", ss.ZodNullable = "ZodNullable", ss.ZodDefault = "ZodDefault", ss.ZodCatch = "ZodCatch", ss.ZodPromise = "ZodPromise", ss.ZodBranded = "ZodBranded", ss.ZodPipeline = "ZodPipeline", ss.ZodReadonly = "ZodReadonly"
    }(IQ || (IQ = {}));
    const pQ = zs.create,
      xQ = gs.create,
      qQ = ZQ.create,
      mQ = bs.create,
      iQ = Ws.create,
      VQ = Xs.create,
      EQ = Rs.create,
      zQ = Ps.create,
      YQ = os.create,
      gQ = Ss.create,
      bQ = sQ.create,
      WQ = QQ.create,
      XQ = fQ.create,
      RQ = TQ.create,
      PQ = DQ.create,
      oQ = DQ.strictCreate,
      SQ = KQ.create,
      sf = FQ.create,
      Qf = UQ.create,
      ff = HQ.create,
      Tf = aQ.create,
      wf = BQ.create,
      Df = OQ.create,
      Kf = AQ.create,
      lf = MQ.create,
      Ff = yQ.create,
      vf = nQ.create,
      Uf = NQ.create,
      Hf = cQ.create,
      af = GQ.create,
      Bf = jQ.create,
      Of = CQ.create,
      Af = GQ.createWithPreprocess,
      Mf = tQ.create,
      yf = {
        string: ss => zs.create({
          ...ss,
          coerce: !0
        }),
        number: ss => gs.create({
          ...ss,
          coerce: !0
        }),
        boolean: ss => Ws.create({
          ...ss,
          coerce: !0
        }),
        bigint: ss => bs.create({
          ...ss,
          coerce: !0
        }),
        date: ss => Xs.create({
          ...ss,
          coerce: !0
        })
      },
      ef = Ns;
    var nf = Object.freeze({
        __proto__: null,
        defaultErrorMap: Os,
        setErrorMap: function(ss) {
          As = ss
        },
        getErrorMap: Ms,
        makeIssue: ys,
        EMPTY_PATH: [],
        addIssueToContext: es,
        ParseStatus: ns,
        INVALID: Ns,
        DIRTY: cs,
        OK: Gs,
        isAborted: Cs,
        isDirty: ks,
        isValid: hs,
        isAsync: Zs,
        get util() {
          return ls
        },
        get objectUtil() {
          return Fs
        },
        ZodParsedType: Us,
        getParsedType: Hs,
        ZodType: us,
        ZodString: zs,
        ZodNumber: gs,
        ZodBigInt: bs,
        ZodBoolean: Ws,
        ZodDate: Xs,
        ZodSymbol: Rs,
        ZodUndefined: Ps,
        ZodNull: os,
        ZodAny: Ss,
        ZodUnknown: sQ,
        ZodNever: QQ,
        ZodVoid: fQ,
        ZodArray: TQ,
        ZodObject: DQ,
        ZodUnion: KQ,
        ZodDiscriminatedUnion: FQ,
        ZodIntersection: UQ,
        ZodTuple: HQ,
        ZodRecord: aQ,
        ZodMap: BQ,
        ZodSet: OQ,
        ZodFunction: AQ,
        ZodLazy: MQ,
        ZodLiteral: yQ,
        ZodEnum: nQ,
        ZodNativeEnum: NQ,
        ZodPromise: cQ,
        ZodEffects: GQ,
        ZodTransformer: GQ,
        ZodOptional: jQ,
        ZodNullable: CQ,
        ZodDefault: kQ,
        ZodCatch: hQ,
        ZodNaN: ZQ,
        BRAND: LQ,
        ZodBranded: dQ,
        ZodPipeline: tQ,
        ZodReadonly: JQ,
        custom: rQ,
        Schema: us,
        ZodSchema: us,
        late: uQ,
        get ZodFirstPartyTypeKind() {
          return IQ
        },
        coerce: yf,
        any: gQ,
        array: RQ,
        bigint: mQ,
        boolean: iQ,
        date: VQ,
        discriminatedUnion: sf,
        effect: af,
        enum: vf,
        function: Kf,
        instanceof: function(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${ss.name}`
          };
          return rQ((Qs => Qs instanceof ss), Qs)
        },
        intersection: Qf,
        lazy: lf,
        literal: Ff,
        map: wf,
        nan: qQ,
        nativeEnum: Uf,
        never: WQ,
        null: YQ,
        nullable: Of,
        number: xQ,
        object: PQ,
        oboolean: () => iQ().optional(),
        onumber: () => xQ().optional(),
        optional: Bf,
        ostring: () => pQ().optional(),
        pipeline: Mf,
        preprocess: Af,
        promise: Hf,
        record: Tf,
        set: Df,
        strictObject: oQ,
        string: pQ,
        symbol: EQ,
        transformer: af,
        tuple: ff,
        undefined: zQ,
        union: SQ,
        unknown: bQ,
        void: XQ,
        NEVER: ef,
        ZodIssueCode: as,
        quotelessJson: ss => JSON.stringify(ss, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: Bs
      }),
      Nf = {
        exports: {}
      };
    ! function(ss) {
      var Qs = function(ss) {
        var fs = 1e7,
          Ts = 9007199254740992,
          ws = as(Ts),
          Ds = "0123456789abcdefghijklmnopqrstuvwxyz",
          Ks = "function" === typeof BigInt;

        function ls(ss, Qs, fs, Ts) {
          return "undefined" === typeof ss ? ls[0] : "undefined" !== typeof Qs && (10 !== +Qs || fs) ? Ws(ss, Qs, fs, Ts) : Ss(ss)
        }

        function Fs(ss, Qs) {
          this.value = ss, this.sign = Qs, this.isSmall = !1
        }

        function vs(ss) {
          this.value = ss, this.sign = ss < 0, this.isSmall = !0
        }

        function Us(ss) {
          this.value = ss
        }

        function Hs(ss) {
          return -Ts < ss && ss < Ts
        }

        function as(ss) {
          return ss < 1e7 ? [ss] : ss < 1e14 ? [ss % 1e7, Math.floor(ss / 1e7)] : [ss % 1e7, Math.floor(ss / 1e7) % 1e7, Math.floor(ss / 1e14)]
        }

        function Bs(ss) {
          Os(ss);
          var Qs = ss.length;
          if (Qs < 4 && rs(ss, ws) < 0) switch (Qs) {
            case 0:
              return 0;
            case 1:
              return ss[0];
            case 2:
              return ss[0] + ss[1] * fs;
            default:
              return ss[0] + (ss[1] + ss[2] * fs) * fs
          }
          return ss
        }

        function Os(ss) {
          for (var Qs = ss.length; 0 === ss[--Qs];);
          ss.length = Qs + 1
        }

        function As(ss) {
          for (var Qs = new Array(ss), fs = -1; ++fs < ss;) Qs[fs] = 0;
          return Qs
        }

        function Ms(ss) {
          return ss > 0 ? Math.floor(ss) : Math.ceil(ss)
        }

        function ys(ss, Qs) {
          var Ts, ws, Ds = ss.length,
            Ks = Qs.length,
            ls = new Array(Ds),
            Fs = 0,
            vs = fs;
          for (ws = 0; ws < Ks; ws++) Fs = (Ts = ss[ws] + Qs[ws] + Fs) >= vs ? 1 : 0, ls[ws] = Ts - Fs * vs;
          for (; ws < Ds;) Fs = (Ts = ss[ws] + Fs) === vs ? 1 : 0, ls[ws++] = Ts - Fs * vs;
          return Fs > 0 && ls.push(Fs), ls
        }

        function es(ss, Qs) {
          return ss.length >= Qs.length ? ys(ss, Qs) : ys(Qs, ss)
        }

        function ns(ss, Qs) {
          var Ts, ws, Ds = ss.length,
            Ks = new Array(Ds),
            ls = fs;
          for (ws = 0; ws < Ds; ws++) Ts = ss[ws] - ls + Qs, Qs = Math.floor(Ts / ls), Ks[ws] = Ts - Qs * ls, Qs += 1;
          for (; Qs > 0;) Ks[ws++] = Qs % ls, Qs = Math.floor(Qs / ls);
          return Ks
        }

        function Ns(ss, Qs) {
          var Ts, ws, Ds = ss.length,
            Ks = Qs.length,
            ls = new Array(Ds),
            Fs = 0,
            vs = fs;
          for (Ts = 0; Ts < Ks; Ts++)(ws = ss[Ts] - Fs - Qs[Ts]) < 0 ? (ws += vs, Fs = 1) : Fs = 0, ls[Ts] = ws;
          for (Ts = Ks; Ts < Ds; Ts++) {
            if (!((ws = ss[Ts] - Fs) < 0)) {
              ls[Ts++] = ws;
              break
            }
            ws += vs, ls[Ts] = ws
          }
          for (; Ts < Ds; Ts++) ls[Ts] = ss[Ts];
          return Os(ls), ls
        }

        function cs(ss, Qs, Ts) {
          var ws, Ds, Ks = ss.length,
            ls = new Array(Ks),
            Us = -Qs,
            Hs = fs;
          for (ws = 0; ws < Ks; ws++) Ds = ss[ws] + Us, Us = Math.floor(Ds / Hs), Ds %= Hs, ls[ws] = Ds < 0 ? Ds + Hs : Ds;
          return "number" === typeof(ls = Bs(ls)) ? (Ts && (ls = -ls), new vs(ls)) : new Fs(ls, Ts)
        }

        function Gs(ss, Qs) {
          var Ts, ws, Ds, Ks, ls = ss.length,
            Fs = Qs.length,
            vs = As(ls + Fs),
            Us = fs;
          for (Ds = 0; Ds < ls; ++Ds) {
            Ks = ss[Ds];
            for (var Hs = 0; Hs < Fs; ++Hs) Ts = Ks * Qs[Hs] + vs[Ds + Hs], ws = Math.floor(Ts / Us), vs[Ds + Hs] = Ts - ws * Us, vs[Ds + Hs + 1] += ws
          }
          return Os(vs), vs
        }

        function Cs(ss, Qs) {
          var Ts, ws, Ds = ss.length,
            Ks = new Array(Ds),
            ls = fs,
            Fs = 0;
          for (ws = 0; ws < Ds; ws++) Ts = ss[ws] * Qs + Fs, Fs = Math.floor(Ts / ls), Ks[ws] = Ts - Fs * ls;
          for (; Fs > 0;) Ks[ws++] = Fs % ls, Fs = Math.floor(Fs / ls);
          return Ks
        }

        function ks(ss, Qs) {
          for (var fs = []; Qs-- > 0;) fs.push(0);
          return fs.concat(ss)
        }

        function hs(ss, Qs) {
          var fs = Math.max(ss.length, Qs.length);
          if (fs <= 30) return Gs(ss, Qs);
          fs = Math.ceil(fs / 2);
          var Ts = ss.slice(fs),
            ws = ss.slice(0, fs),
            Ds = Qs.slice(fs),
            Ks = Qs.slice(0, fs),
            ls = hs(ws, Ks),
            Fs = hs(Ts, Ds),
            vs = hs(es(ws, Ts), es(Ks, Ds)),
            Us = es(es(ls, ks(Ns(Ns(vs, ls), Fs), fs)), ks(Fs, 2 * fs));
          return Os(Us), Us
        }

        function Zs(ss, Qs, Ts) {
          return new Fs(ss < fs ? Cs(Qs, ss) : Gs(Qs, as(ss)), Ts)
        }

        function Ls(ss) {
          var Qs, Ts, ws, Ds, Ks = ss.length,
            ls = As(Ks + Ks),
            Fs = fs;
          for (ws = 0; ws < Ks; ws++) {
            Ts = 0 - (Ds = ss[ws]) * Ds;
            for (var vs = ws; vs < Ks; vs++) Qs = Ds * ss[vs] * 2 + ls[ws + vs] + Ts, Ts = Math.floor(Qs / Fs), ls[ws + vs] = Qs - Ts * Fs;
            ls[ws + Ks] = Ts
          }
          return Os(ls), ls
        }

        function ds(ss, Qs) {
          var Ts, ws, Ds, Ks, ls = ss.length,
            Fs = As(ls),
            vs = fs;
          for (Ds = 0, Ts = ls - 1; Ts >= 0; --Ts) Ds = (Ks = Ds * vs + ss[Ts]) - (ws = Ms(Ks / Qs)) * Qs, Fs[Ts] = 0 | ws;
          return [Fs, 0 | Ds]
        }

        function ts(ss, Qs) {
          var Ts, ws = Ss(Qs);
          if (Ks) return [new Us(ss.value / ws.value), new Us(ss.value % ws.value)];
          var Ds, Hs = ss.value,
            ys = ws.value;
          if (0 === ys) throw new Error("Cannot divide by zero");
          if (ss.isSmall) return ws.isSmall ? [new vs(Ms(Hs / ys)), new vs(Hs % ys)] : [ls[0], ss];
          if (ws.isSmall) {
            if (1 === ys) return [ss, ls[0]];
            if (-1 == ys) return [ss.GA(), ls[0]];
            var es = Math.abs(ys);
            if (es < fs) {
              Ds = Bs((Ts = ds(Hs, es))[0]);
              var ns = Ts[1];
              return ss.sign && (ns = -ns), "number" === typeof Ds ? (ss.sign !== ws.sign && (Ds = -Ds), [new vs(Ds), new vs(ns)]) : [new Fs(Ds, ss.sign !== ws.sign), new vs(ns)]
            }
            ys = as(es)
          }
          var cs = rs(Hs, ys);
          if (-1 === cs) return [ls[0], ss];
          if (0 === cs) return [ls[ss.sign === ws.sign ? 1 : -1], ls[0]];
          Ts = Hs.length + ys.length <= 200 ? function(ss, Qs) {
            var Ts, ws, Ds, Ks, ls, Fs, vs, Us = ss.length,
              Hs = Qs.length,
              as = fs,
              Os = As(Qs.length),
              Ms = Qs[Hs - 1],
              ys = Math.ceil(as / (2 * Ms)),
              es = Cs(ss, ys),
              ns = Cs(Qs, ys);
            for (es.length <= Us && es.push(0), ns.push(0), Ms = ns[Hs - 1], ws = Us - Hs; ws >= 0; ws--) {
              for (Ts = as - 1, es[ws + Hs] !== Ms && (Ts = Math.floor((es[ws + Hs] * as + es[ws + Hs - 1]) / Ms)), Ds = 0, Ks = 0, Fs = ns.length, ls = 0; ls < Fs; ls++) Ds += Ts * ns[ls], vs = Math.floor(Ds / as), Ks += es[ws + ls] - (Ds - vs * as), Ds = vs, Ks < 0 ? (es[ws + ls] = Ks + as, Ks = -1) : (es[ws + ls] = Ks, Ks = 0);
              for (; 0 !== Ks;) {
                for (Ts -= 1, Ds = 0, ls = 0; ls < Fs; ls++)(Ds += es[ws + ls] - as + ns[ls]) < 0 ? (es[ws + ls] = Ds + as, Ds = 0) : (es[ws + ls] = Ds, Ds = 1);
                Ks += Ds
              }
              Os[ws] = Ts
            }
            return es = ds(es, ys)[0], [Bs(Os), Bs(es)]
          }(Hs, ys) : function(ss, Qs) {
            for (var Ts, ws, Ds, Ks, ls, Fs = ss.length, vs = Qs.length, Us = [], Hs = [], as = fs; Fs;)
              if (Hs.unshift(ss[--Fs]), Os(Hs), rs(Hs, Qs) < 0) Us.push(0);
              else {
                Ds = Hs[(ws = Hs.length) - 1] * as + Hs[ws - 2], Ks = Qs[vs - 1] * as + Qs[vs - 2], ws > vs && (Ds = (Ds + 1) * as), Ts = Math.ceil(Ds / Ks);
                do {
                  if (rs(ls = Cs(Qs, Ts), Hs) <= 0) break;
                  Ts--
                } while (Ts);
                Us.push(Ts), Hs = Ns(Hs, ls)
              } return Us.reverse(), [Bs(Us), Bs(Hs)]
          }(Hs, ys), Ds = Ts[0];
          var Gs = ss.sign !== ws.sign,
            ks = Ts[1],
            hs = ss.sign;
          return "number" === typeof Ds ? (Gs && (Ds = -Ds), Ds = new vs(Ds)) : Ds = new Fs(Ds, Gs), "number" === typeof ks ? (hs && (ks = -ks), ks = new vs(ks)) : ks = new Fs(ks, hs), [Ds, ks]
        }

        function rs(ss, Qs) {
          if (ss.length !== Qs.length) return ss.length > Qs.length ? 1 : -1;
          for (var fs = ss.length - 1; fs >= 0; fs--)
            if (ss[fs] !== Qs[fs]) return ss[fs] > Qs[fs] ? 1 : -1;
          return 0
        }

        function us(ss) {
          var Qs = ss.abs();
          return !Qs.isUnit() && (!!(Qs.equals(2) || Qs.equals(3) || Qs.equals(5)) || !(Qs.isEven() || Qs.isDivisibleBy(3) || Qs.isDivisibleBy(5)) && (!!Qs.lesser(49) || void 0))
        }

        function Is(ss, fs) {
          for (var Ts, ws, Ds, Ks = ss.prev(), ls = Ks, Fs = 0; ls.isEven();) ls = ls.divide(2), Fs++;
          ss: for (ws = 0; ws < fs.length; ws++)
            if (!ss.lesser(fs[ws]) && !(Ds = Qs(fs[ws]).modPow(ls, ss)).isUnit() && !Ds.equals(Ks)) {
              for (Ts = Fs - 1; 0 != Ts; Ts--) {
                if ((Ds = Ds.square().mod(ss)).isUnit()) return !1;
                if (Ds.equals(Ks)) continue ss
              }
              return !1
            }
          return !0
        }
        Fs.prototype = Object.create(ls.prototype), vs.prototype = Object.create(ls.prototype), Us.prototype = Object.create(ls.prototype), Fs.prototype.add = function(ss) {
          var Qs = Ss(ss);
          if (this.sign !== Qs.sign) return this.subtract(Qs.GA());
          var fs = this.value,
            Ts = Qs.value;
          return Qs.isSmall ? new Fs(ns(fs, Math.abs(Ts)), this.sign) : new Fs(es(fs, Ts), this.sign)
        }, Fs.prototype.plus = Fs.prototype.add, vs.prototype.add = function(ss) {
          var Qs = Ss(ss),
            fs = this.value;
          if (fs < 0 !== Qs.sign) return this.subtract(Qs.GA());
          var Ts = Qs.value;
          if (Qs.isSmall) {
            if (Hs(fs + Ts)) return new vs(fs + Ts);
            Ts = as(Math.abs(Ts))
          }
          return new Fs(ns(Ts, Math.abs(fs)), fs < 0)
        }, vs.prototype.plus = vs.prototype.add, Us.prototype.add = function(ss) {
          return new Us(this.value + Ss(ss).value)
        }, Us.prototype.plus = Us.prototype.add, Fs.prototype.subtract = function(ss) {
          var Qs = Ss(ss);
          if (this.sign !== Qs.sign) return this.add(Qs.GA());
          var fs = this.value,
            Ts = Qs.value;
          return Qs.isSmall ? cs(fs, Math.abs(Ts), this.sign) : function(ss, Qs, fs) {
            var Ts;
            return rs(ss, Qs) >= 0 ? Ts = Ns(ss, Qs) : (Ts = Ns(Qs, ss), fs = !fs), "number" === typeof(Ts = Bs(Ts)) ? (fs && (Ts = -Ts), new vs(Ts)) : new Fs(Ts, fs)
          }(fs, Ts, this.sign)
        }, Fs.prototype.minus = Fs.prototype.subtract, vs.prototype.subtract = function(ss) {
          var Qs = Ss(ss),
            fs = this.value;
          if (fs < 0 !== Qs.sign) return this.add(Qs.GA());
          var Ts = Qs.value;
          return Qs.isSmall ? new vs(fs - Ts) : cs(Ts, Math.abs(fs), fs >= 0)
        }, vs.prototype.minus = vs.prototype.subtract, Us.prototype.subtract = function(ss) {
          return new Us(this.value - Ss(ss).value)
        }, Us.prototype.minus = Us.prototype.subtract, Fs.prototype.GA = function() {
          return new Fs(this.value, !this.sign)
        }, vs.prototype.GA = function() {
          var ss = this.sign,
            Qs = new vs(-this.value);
          return Qs.sign = !ss, Qs
        }, Us.prototype.GA = function() {
          return new Us(-this.value)
        }, Fs.prototype.abs = function() {
          return new Fs(this.value, !1)
        }, vs.prototype.abs = function() {
          return new vs(Math.abs(this.value))
        }, Us.prototype.abs = function() {
          return new Us(this.value >= 0 ? this.value : -this.value)
        }, Fs.prototype.multiply = function(ss) {
          var Qs, Ts, ws, Ds = Ss(ss),
            Ks = this.value,
            vs = Ds.value,
            Us = this.sign !== Ds.sign;
          if (Ds.isSmall) {
            if (0 === vs) return ls[0];
            if (1 === vs) return this;
            if (-1 === vs) return this.GA();
            if ((Qs = Math.abs(vs)) < fs) return new Fs(Cs(Ks, Qs), Us);
            vs = as(Qs)
          }
          return Ts = Ks.length, ws = vs.length, new Fs(-.012 * Ts - .012 * ws + 15e-6 * Ts * ws > 0 ? hs(Ks, vs) : Gs(Ks, vs), Us)
        }, Fs.prototype.times = Fs.prototype.multiply, vs.prototype._multiplyBySmall = function(ss) {
          return Hs(ss.value * this.value) ? new vs(ss.value * this.value) : Zs(Math.abs(ss.value), as(Math.abs(this.value)), this.sign !== ss.sign)
        }, Fs.prototype._multiplyBySmall = function(ss) {
          return 0 === ss.value ? ls[0] : 1 === ss.value ? this : -1 === ss.value ? this.GA() : Zs(Math.abs(ss.value), this.value, this.sign !== ss.sign)
        }, vs.prototype.multiply = function(ss) {
          return Ss(ss)._multiplyBySmall(this)
        }, vs.prototype.times = vs.prototype.multiply, Us.prototype.multiply = function(ss) {
          return new Us(this.value * Ss(ss).value)
        }, Us.prototype.times = Us.prototype.multiply, Fs.prototype.square = function() {
          return new Fs(Ls(this.value), !1)
        }, vs.prototype.square = function() {
          var ss = this.value * this.value;
          return Hs(ss) ? new vs(ss) : new Fs(Ls(as(Math.abs(this.value))), !1)
        }, Us.prototype.square = function(ss) {
          return new Us(this.value * this.value)
        }, Fs.prototype.divmod = function(ss) {
          var Qs = ts(this, ss);
          return {
            quotient: Qs[0],
            remainder: Qs[1]
          }
        }, Us.prototype.divmod = vs.prototype.divmod = Fs.prototype.divmod, Fs.prototype.divide = function(ss) {
          return ts(this, ss)[0]
        }, Us.prototype.over = Us.prototype.divide = function(ss) {
          return new Us(this.value / Ss(ss).value)
        }, vs.prototype.over = vs.prototype.divide = Fs.prototype.over = Fs.prototype.divide, Fs.prototype.mod = function(ss) {
          return ts(this, ss)[1]
        }, Us.prototype.mod = Us.prototype.remainder = function(ss) {
          return new Us(this.value % Ss(ss).value)
        }, vs.prototype.remainder = vs.prototype.mod = Fs.prototype.remainder = Fs.prototype.mod, Fs.prototype.pow = function(ss) {
          var Qs, fs, Ts, ws = Ss(ss),
            Ds = this.value,
            Ks = ws.value;
          if (0 === Ks) return ls[1];
          if (0 === Ds) return ls[0];
          if (1 === Ds) return ls[1];
          if (-1 === Ds) return ws.isEven() ? ls[1] : ls[-1];
          if (ws.sign) return ls[0];
          if (!ws.isSmall) throw new Error("The exponent " + ws.toString() + " is too large.");
          if (this.isSmall && Hs(Qs = Math.pow(Ds, Ks))) return new vs(Ms(Qs));
          for (fs = this, Ts = ls[1]; !0 & Ks && (Ts = Ts.times(fs), --Ks), 0 !== Ks;) Ks /= 2, fs = fs.square();
          return Ts
        }, vs.prototype.pow = Fs.prototype.pow, Us.prototype.pow = function(ss) {
          var Qs = Ss(ss),
            fs = this.value,
            Ts = Qs.value,
            ws = BigInt(0),
            Ds = BigInt(1),
            Ks = BigInt(2);
          if (Ts === ws) return ls[1];
          if (fs === ws) return ls[0];
          if (fs === Ds) return ls[1];
          if (fs === BigInt(-1)) return Qs.isEven() ? ls[1] : ls[-1];
          if (Qs.isNegative()) return new Us(ws);
          for (var Fs = this, vs = ls[1];
            (Ts & Ds) === Ds && (vs = vs.times(Fs), --Ts), Ts !== ws;) Ts /= Ks, Fs = Fs.square();
          return vs
        }, Fs.prototype.modPow = function(ss, Qs) {
          if (ss = Ss(ss), (Qs = Ss(Qs)).isZero()) throw new Error("Cannot take modPow with modulus 0");
          var fs = ls[1],
            Ts = this.mod(Qs);
          for (ss.isNegative() && (ss = ss.multiply(ls[-1]), Ts = Ts.modInv(Qs)); ss.isPositive();) {
            if (Ts.isZero()) return ls[0];
            ss.isOdd() && (fs = fs.multiply(Ts).mod(Qs)), ss = ss.divide(2), Ts = Ts.square().mod(Qs)
          }
          return fs
        }, Us.prototype.modPow = vs.prototype.modPow = Fs.prototype.modPow, Fs.prototype.compareAbs = function(ss) {
          var Qs = Ss(ss),
            fs = this.value,
            Ts = Qs.value;
          return Qs.isSmall ? 1 : rs(fs, Ts)
        }, vs.prototype.compareAbs = function(ss) {
          var Qs = Ss(ss),
            fs = Math.abs(this.value),
            Ts = Qs.value;
          return Qs.isSmall ? fs === (Ts = Math.abs(Ts)) ? 0 : fs > Ts ? 1 : -1 : -1
        }, Us.prototype.compareAbs = function(ss) {
          var Qs = this.value,
            fs = Ss(ss).value;
          return (Qs = Qs >= 0 ? Qs : -Qs) === (fs = fs >= 0 ? fs : -fs) ? 0 : Qs > fs ? 1 : -1
        }, Fs.prototype.compare = function(ss) {
          if (ss === 1 / 0) return -1;
          if (ss === -1 / 0) return 1;
          var Qs = Ss(ss),
            fs = this.value,
            Ts = Qs.value;
          return this.sign !== Qs.sign ? Qs.sign ? 1 : -1 : Qs.isSmall ? this.sign ? -1 : 1 : rs(fs, Ts) * (this.sign ? -1 : 1)
        }, Fs.prototype.compareTo = Fs.prototype.compare, vs.prototype.compare = function(ss) {
          if (ss === 1 / 0) return -1;
          if (ss === -1 / 0) return 1;
          var Qs = Ss(ss),
            fs = this.value,
            Ts = Qs.value;
          return Qs.isSmall ? fs == Ts ? 0 : fs > Ts ? 1 : -1 : fs < 0 !== Qs.sign ? fs < 0 ? -1 : 1 : fs < 0 ? 1 : -1
        }, vs.prototype.compareTo = vs.prototype.compare, Us.prototype.compare = function(ss) {
          if (ss === 1 / 0) return -1;
          if (ss === -1 / 0) return 1;
          var Qs = this.value,
            fs = Ss(ss).value;
          return Qs === fs ? 0 : Qs > fs ? 1 : -1
        }, Us.prototype.compareTo = Us.prototype.compare, Fs.prototype.equals = function(ss) {
          return 0 === this.compare(ss)
        }, Us.prototype.eq = Us.prototype.equals = vs.prototype.eq = vs.prototype.equals = Fs.prototype.eq = Fs.prototype.equals, Fs.prototype.notEquals = function(ss) {
          return 0 !== this.compare(ss)
        }, Us.prototype.neq = Us.prototype.notEquals = vs.prototype.neq = vs.prototype.notEquals = Fs.prototype.neq = Fs.prototype.notEquals, Fs.prototype.greater = function(ss) {
          return this.compare(ss) > 0
        }, Us.prototype.gt = Us.prototype.greater = vs.prototype.gt = vs.prototype.greater = Fs.prototype.gt = Fs.prototype.greater, Fs.prototype.lesser = function(ss) {
          return this.compare(ss) < 0
        }, Us.prototype.lt = Us.prototype.lesser = vs.prototype.lt = vs.prototype.lesser = Fs.prototype.lt = Fs.prototype.lesser, Fs.prototype.greaterOrEquals = function(ss) {
          return this.compare(ss) >= 0
        }, Us.prototype.geq = Us.prototype.greaterOrEquals = vs.prototype.geq = vs.prototype.greaterOrEquals = Fs.prototype.geq = Fs.prototype.greaterOrEquals, Fs.prototype.lesserOrEquals = function(ss) {
          return this.compare(ss) <= 0
        }, Us.prototype.leq = Us.prototype.lesserOrEquals = vs.prototype.leq = vs.prototype.lesserOrEquals = Fs.prototype.leq = Fs.prototype.lesserOrEquals, Fs.prototype.isEven = function() {
          return 0 === (1 & this.value[0])
        }, vs.prototype.isEven = function() {
          return 0 === (1 & this.value)
        }, Us.prototype.isEven = function() {
          return (this.value & BigInt(1)) === BigInt(0)
        }, Fs.prototype.isOdd = function() {
          return 1 === (1 & this.value[0])
        }, vs.prototype.isOdd = function() {
          return 1 === (1 & this.value)
        }, Us.prototype.isOdd = function() {
          return (this.value & BigInt(1)) === BigInt(1)
        }, Fs.prototype.isPositive = function() {
          return !this.sign
        }, vs.prototype.isPositive = function() {
          return this.value > 0
        }, Us.prototype.isPositive = vs.prototype.isPositive, Fs.prototype.isNegative = function() {
          return this.sign
        }, vs.prototype.isNegative = function() {
          return this.value < 0
        }, Us.prototype.isNegative = vs.prototype.isNegative, Fs.prototype.isUnit = function() {
          return !1
        }, vs.prototype.isUnit = function() {
          return 1 === Math.abs(this.value)
        }, Us.prototype.isUnit = function() {
          return this.abs().value === BigInt(1)
        }, Fs.prototype.isZero = function() {
          return !1
        }, vs.prototype.isZero = function() {
          return 0 === this.value
        }, Us.prototype.isZero = function() {
          return this.value === BigInt(0)
        }, Fs.prototype.isDivisibleBy = function(ss) {
          var Qs = Ss(ss);
          return !Qs.isZero() && (!!Qs.isUnit() || (0 === Qs.compareAbs(2) ? this.isEven() : this.mod(Qs).isZero()))
        }, Us.prototype.isDivisibleBy = vs.prototype.isDivisibleBy = Fs.prototype.isDivisibleBy, Fs.prototype.isPrime = function(fs) {
          var Ts = us(this);
          if (Ts !== ss) return Ts;
          var ws = this.abs(),
            Ds = ws.bitLength();
          if (Ds <= 64) return Is(ws, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
          for (var Ks = Math.log(2) * Ds.toJSNumber(), ls = Math.ceil(!0 === fs ? 2 * Math.pow(Ks, 2) : Ks), Fs = [], vs = 0; vs < ls; vs++) Fs.push(Qs(vs + 2));
          return Is(ws, Fs)
        }, Us.prototype.isPrime = vs.prototype.isPrime = Fs.prototype.isPrime, Fs.prototype.isProbablePrime = function(fs, Ts) {
          var ws = us(this);
          if (ws !== ss) return ws;
          for (var Ds = this.abs(), Ks = fs === ss ? 5 : fs, ls = [], Fs = 0; Fs < Ks; Fs++) ls.push(Qs.randBetween(2, Ds.minus(2), Ts));
          return Is(Ds, ls)
        }, Us.prototype.isProbablePrime = vs.prototype.isProbablePrime = Fs.prototype.isProbablePrime, Fs.prototype.modInv = function(ss) {
          for (var fs, Ts, ws, Ds = Qs.zero, Ks = Qs.one, ls = Ss(ss), Fs = this.abs(); !Fs.isZero();) fs = ls.divide(Fs), Ts = Ds, ws = ls, Ds = Ks, ls = Fs, Ks = Ts.subtract(fs.multiply(Ks)), Fs = ws.subtract(fs.multiply(Fs));
          if (!ls.isUnit()) throw new Error(this.toString() + " and " + ss.toString() + " are not co-prime");
          return -1 === Ds.compare(0) && (Ds = Ds.add(ss)), this.isNegative() ? Ds.GA() : Ds
        }, Us.prototype.modInv = vs.prototype.modInv = Fs.prototype.modInv, Fs.prototype.next = function() {
          var ss = this.value;
          return this.sign ? cs(ss, 1, this.sign) : new Fs(ns(ss, 1), this.sign)
        }, vs.prototype.next = function() {
          var ss = this.value;
          return ss + 1 < Ts ? new vs(ss + 1) : new Fs(ws, !1)
        }, Us.prototype.next = function() {
          return new Us(this.value + BigInt(1))
        }, Fs.prototype.prev = function() {
          var ss = this.value;
          return this.sign ? new Fs(ns(ss, 1), !0) : cs(ss, 1, this.sign)
        }, vs.prototype.prev = function() {
          var ss = this.value;
          return ss - 1 > -Ts ? new vs(ss - 1) : new Fs(ws, !0)
        }, Us.prototype.prev = function() {
          return new Us(this.value - BigInt(1))
        };
        for (var ps = [1]; 2 * ps[ps.length - 1] <= fs;) ps.push(2 * ps[ps.length - 1]);
        var xs = ps.length,
          qs = ps[xs - 1];

        function ms(ss) {
          return Math.abs(ss) <= fs
        }

        function is(ss, fs, Ts) {
          fs = Ss(fs);
          for (var ws = ss.isNegative(), Ds = fs.isNegative(), Ks = ws ? ss.not() : ss, ls = Ds ? fs.not() : fs, Fs = 0, vs = 0, Us = null, Hs = null, as = []; !Ks.isZero() || !ls.isZero();) Fs = (Us = ts(Ks, qs))[1].toJSNumber(), ws && (Fs = qs - 1 - Fs), vs = (Hs = ts(ls, qs))[1].toJSNumber(), Ds && (vs = qs - 1 - vs), Ks = Us[0], ls = Hs[0], as.push(Ts(Fs, vs));
          for (var Bs = 0 !== Ts(ws ? 1 : 0, Ds ? 1 : 0) ? Qs(-1) : Qs(0), Os = as.length - 1; Os >= 0; Os -= 1) Bs = Bs.multiply(qs).add(Qs(as[Os]));
          return Bs
        }
        Fs.prototype.shiftLeft = function(ss) {
          var Qs = Ss(ss).toJSNumber();
          if (!ms(Qs)) throw new Error(String(Qs) + " is too large for shifting.");
          if (Qs < 0) return this.shiftRight(-Qs);
          var fs = this;
          if (fs.isZero()) return fs;
          for (; Qs >= xs;) fs = fs.multiply(qs), Qs -= xs - 1;
          return fs.multiply(ps[Qs])
        }, Us.prototype.shiftLeft = vs.prototype.shiftLeft = Fs.prototype.shiftLeft, Fs.prototype.shiftRight = function(ss) {
          var Qs, fs = Ss(ss).toJSNumber();
          if (!ms(fs)) throw new Error(String(fs) + " is too large for shifting.");
          if (fs < 0) return this.shiftLeft(-fs);
          for (var Ts = this; fs >= xs;) {
            if (Ts.isZero() || Ts.isNegative() && Ts.isUnit()) return Ts;
            Ts = (Qs = ts(Ts, qs))[1].isNegative() ? Qs[0].prev() : Qs[0], fs -= xs - 1
          }
          return (Qs = ts(Ts, ps[fs]))[1].isNegative() ? Qs[0].prev() : Qs[0]
        }, Us.prototype.shiftRight = vs.prototype.shiftRight = Fs.prototype.shiftRight, Fs.prototype.not = function() {
          return this.GA().prev()
        }, Us.prototype.not = vs.prototype.not = Fs.prototype.not, Fs.prototype.and = function(ss) {
          return is(this, ss, (function(ss, Qs) {
            return ss & Qs
          }))
        }, Us.prototype.and = vs.prototype.and = Fs.prototype.and, Fs.prototype.or = function(ss) {
          return is(this, ss, (function(ss, Qs) {
            return ss | Qs
          }))
        }, Us.prototype.or = vs.prototype.or = Fs.prototype.or, Fs.prototype.xor = function(ss) {
          return is(this, ss, (function(ss, Qs) {
            return ss ^ Qs
          }))
        }, Us.prototype.xor = vs.prototype.xor = Fs.prototype.xor;
        var Vs = 1 << 30;

        function Es(ss) {
          var Qs = ss.value,
            Ts = "number" === typeof Qs ? Qs | Vs : "bigint" === typeof Qs ? Qs | BigInt(Vs) : Qs[0] + Qs[1] * fs | 1073758208;
          return Ts & -Ts
        }

        function zs(ss, fs) {
          if (fs.compareTo(ss) <= 0) {
            var Ts = zs(ss, fs.square(fs)),
              ws = Ts.p,
              Ds = Ts.e,
              Ks = ws.multiply(fs);
            return Ks.compareTo(ss) <= 0 ? {
              p: Ks,
              e: 2 * Ds + 1
            } : {
              p: ws,
              e: 2 * Ds
            }
          }
          return {
            p: Qs(1),
            e: 0
          }
        }

        function Ys(ss, Qs) {
          return ss = Ss(ss), Qs = Ss(Qs), ss.greater(Qs) ? ss : Qs
        }

        function gs(ss, Qs) {
          return ss = Ss(ss), Qs = Ss(Qs), ss.lesser(Qs) ? ss : Qs
        }

        function bs(ss, Qs) {
          if (ss = Ss(ss).abs(), Qs = Ss(Qs).abs(), ss.equals(Qs)) return ss;
          if (ss.isZero()) return Qs;
          if (Qs.isZero()) return ss;
          for (var fs, Ts, ws = ls[1]; ss.isEven() && Qs.isEven();) fs = gs(Es(ss), Es(Qs)), ss = ss.divide(fs), Qs = Qs.divide(fs), ws = ws.multiply(fs);
          for (; ss.isEven();) ss = ss.divide(Es(ss));
          do {
            for (; Qs.isEven();) Qs = Qs.divide(Es(Qs));
            ss.greater(Qs) && (Ts = Qs, Qs = ss, ss = Ts), Qs = Qs.subtract(ss)
          } while (!Qs.isZero());
          return ws.isUnit() ? ss : ss.multiply(ws)
        }
        Fs.prototype.bitLength = function() {
          var ss = this;
          return ss.compareTo(Qs(0)) < 0 && (ss = ss.GA().subtract(Qs(1))), 0 === ss.compareTo(Qs(0)) ? Qs(0) : Qs(zs(ss, Qs(2)).e).add(Qs(1))
        }, Us.prototype.bitLength = vs.prototype.bitLength = Fs.prototype.bitLength;
        var Ws = function(ss, Qs, fs, Ts) {
          fs = fs || Ds, ss = String(ss), Ts || (ss = ss.toLowerCase(), fs = fs.toLowerCase());
          var ws, Ks = ss.length,
            ls = Math.abs(Qs),
            Fs = {};
          for (ws = 0; ws < fs.length; ws++) Fs[fs[ws]] = ws;
          for (ws = 0; ws < Ks; ws++) {
            if ("-" !== (Hs = ss[ws]) && (Hs in Fs && Fs[Hs] >= ls)) {
              if ("1" === Hs && 1 === ls) continue;
              throw new Error(Hs + " is not a valid digit in base " + Qs + ".")
            }
          }
          Qs = Ss(Qs);
          var vs = [],
            Us = "-" === ss[0];
          for (ws = Us ? 1 : 0; ws < ss.length; ws++) {
            var Hs;
            if ((Hs = ss[ws]) in Fs) vs.push(Ss(Fs[Hs]));
            else {
              if ("<" !== Hs) throw new Error(Hs + " is not a valid character");
              var as = ws;
              do {
                ws++
              } while (">" !== ss[ws] && ws < ss.length);
              vs.push(Ss(ss.slice(as + 1, ws)))
            }
          }
          return Xs(vs, Qs, Us)
        };

        function Xs(ss, Qs, fs) {
          var Ts, ws = ls[0],
            Ds = ls[1];
          for (Ts = ss.length - 1; Ts >= 0; Ts--) ws = ws.add(ss[Ts].times(Ds)), Ds = Ds.times(Qs);
          return fs ? ws.GA() : ws
        }

        function Rs(ss, fs) {
          if ((fs = Qs(fs)).isZero()) {
            if (ss.isZero()) return {
              value: [0],
              isNegative: !1
            };
            throw new Error("Cannot convert nonzero numbers to base 0.")
          }
          if (fs.equals(-1)) {
            if (ss.isZero()) return {
              value: [0],
              isNegative: !1
            };
            if (ss.isNegative()) return {
              value: [].concat.apply([], Array.apply(null, Array(-ss.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
              isNegative: !1
            };
            var Ts = Array.apply(null, Array(ss.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
            return Ts.unshift([1]), {
              value: [].concat.apply([], Ts),
              isNegative: !1
            }
          }
          var ws = !1;
          if (ss.isNegative() && fs.isPositive() && (ws = !0, ss = ss.abs()), fs.isUnit()) return ss.isZero() ? {
            value: [0],
            isNegative: !1
          } : {
            value: Array.apply(null, Array(ss.toJSNumber())).map(Number.prototype.valueOf, 1),
            isNegative: ws
          };
          for (var Ds, Ks = [], ls = ss; ls.isNegative() || ls.compareAbs(fs) >= 0;) {
            Ds = ls.divmod(fs), ls = Ds.quotient;
            var Fs = Ds.remainder;
            Fs.isNegative() && (Fs = fs.minus(Fs).abs(), ls = ls.next()), Ks.push(Fs.toJSNumber())
          }
          return Ks.push(ls.toJSNumber()), {
            value: Ks.reverse(),
            isNegative: ws
          }
        }

        function Ps(ss, Qs, fs) {
          var Ts = Rs(ss, Qs);
          return (Ts.isNegative ? "-" : "") + Ts.value.map((function(ss) {
            return function(ss, Qs) {
              return ss < (Qs = Qs || Ds).length ? Qs[ss] : "<" + ss + ">"
            }(ss, fs)
          })).join("")
        }

        function os(ss) {
          if (Hs(+ss)) {
            var Qs = +ss;
            if (Qs === Ms(Qs)) return Ks ? new Us(BigInt(Qs)) : new vs(Qs);
            throw new Error("Invalid integer: " + ss)
          }
          var fs = "-" === ss[0];
          fs && (ss = ss.slice(1));
          var Ts = ss.split(/e/i);
          if (Ts.length > 2) throw new Error("Invalid integer: " + Ts.join("e"));
          if (2 === Ts.length) {
            var ws = Ts[1];
            if ("+" === ws[0] && (ws = ws.slice(1)), (ws = +ws) !== Ms(ws) || !Hs(ws)) throw new Error("Invalid integer: " + ws + " is not a valid exponent.");
            var Ds = Ts[0],
              ls = Ds.indexOf(".");
            if (ls >= 0 && (ws -= Ds.length - ls - 1, Ds = Ds.slice(0, ls) + Ds.slice(ls + 1)), ws < 0) throw new Error("Cannot include negative exponent part for integers");
            ss = Ds += new Array(ws + 1).join("0")
          }
          if (!/^([0-9][0-9]*)$/.test(ss)) throw new Error("Invalid integer: " + ss);
          if (Ks) return new Us(BigInt(fs ? "-" + ss : ss));
          for (var as = [], Bs = ss.length, As = Bs - 7; Bs > 0;) as.push(+ss.slice(As, Bs)), (As -= 7) < 0 && (As = 0), Bs -= 7;
          return Os(as), new Fs(as, fs)
        }

        function Ss(ss) {
          return "number" === typeof ss ? function(ss) {
            if (Ks) return new Us(BigInt(ss));
            if (Hs(ss)) {
              if (ss !== Ms(ss)) throw new Error(ss + " is not an integer.");
              return new vs(ss)
            }
            return os(ss.toString())
          }(ss) : "string" === typeof ss ? os(ss) : "bigint" === typeof ss ? new Us(ss) : ss
        }
        Fs.prototype.toArray = function(ss) {
          return Rs(this, ss)
        }, vs.prototype.toArray = function(ss) {
          return Rs(this, ss)
        }, Us.prototype.toArray = function(ss) {
          return Rs(this, ss)
        }, Fs.prototype.toString = function(Qs, fs) {
          if (Qs === ss && (Qs = 10), 10 !== Qs) return Ps(this, Qs, fs);
          for (var Ts, ws = this.value, Ds = ws.length, Ks = String(ws[--Ds]); --Ds >= 0;) Ts = String(ws[Ds]), Ks += "0000000".slice(Ts.length) + Ts;
          return (this.sign ? "-" : "") + Ks
        }, vs.prototype.toString = function(Qs, fs) {
          return Qs === ss && (Qs = 10), 10 != Qs ? Ps(this, Qs, fs) : String(this.value)
        }, Us.prototype.toString = vs.prototype.toString, Us.prototype.toJSON = Fs.prototype.toJSON = vs.prototype.toJSON = function() {
          return this.toString()
        }, Fs.prototype.valueOf = function() {
          return parseInt(this.toString(), 10)
        }, Fs.prototype.toJSNumber = Fs.prototype.valueOf, vs.prototype.valueOf = function() {
          return this.value
        }, vs.prototype.toJSNumber = vs.prototype.valueOf, Us.prototype.valueOf = Us.prototype.toJSNumber = function() {
          return parseInt(this.toString(), 10)
        };
        for (var sQ = 0; sQ < 1e3; sQ++) ls[sQ] = Ss(sQ), sQ > 0 && (ls[-sQ] = Ss(-sQ));
        return ls.one = ls[1], ls.zero = ls[0], ls.minusOne = ls[-1], ls.max = Ys, ls.min = gs, ls.gcd = bs, ls.lcm = function(ss, Qs) {
          return ss = Ss(ss).abs(), Qs = Ss(Qs).abs(), ss.divide(bs(ss, Qs)).multiply(Qs)
        }, ls.isInstance = function(ss) {
          return ss instanceof Fs || ss instanceof vs || ss instanceof Us
        }, ls.randBetween = function(ss, Qs, Ts) {
          ss = Ss(ss), Qs = Ss(Qs);
          var ws = Ts || Math.random,
            Ds = gs(ss, Qs),
            Ks = Ys(ss, Qs).subtract(Ds).add(1);
          if (Ks.isSmall) return Ds.add(Math.floor(ws() * Ks));
          for (var Fs = Rs(Ks, fs).value, vs = [], Us = !0, Hs = 0; Hs < Fs.length; Hs++) {
            var as = Us ? Fs[Hs] : fs,
              Bs = Ms(ws() * as);
            vs.push(Bs), Bs < as && (Us = !1)
          }
          return Ds.add(ls.sH(vs, fs, !1))
        }, ls.sH = function(ss, Qs, fs) {
          return Xs(ss.map(Ss), Ss(Qs || 10), fs)
        }, ls
      }();
      ss.hasOwnProperty("exports") && (ss.exports = Qs)
    }(Nf);
    var Gf = Ds(Nf.exports);

    function jf(ss, Qs, fs) {
      let Ts = 0;
      for (let ws = 0; ws < fs; ws++) {
        const fs = ss[Qs + ws];
        if (void 0 === fs) break;
        Ts += fs * 16 ** ws
      }
      return Ts
    }

    function Cf(ss) {
      const Qs = [];
      for (let fs = 0; fs < ss.length; fs++) {
        let Ts = Number(ss[fs]);
        for (let ss = 0; Ts || ss < Qs.length; ss++) Ts += 10 * (Qs[ss] || 0), Qs[ss] = Ts % 16, Ts = (Ts - Qs[ss]) / 16
      }
      return Qs
    }
    class kf {
      static fromString(ss) {
        return new kf(function(ss) {
          const Qs = Cf(ss),
            fs = Array(4);
          for (let Ts = 0; Ts < 4; Ts++) fs[3 - Ts] = jf(Qs, 4 * Ts, 4);
          return fs
        }(ss), ss)
      }
      static fromBit(ss) {
        const Qs = Array(4),
          fs = Math.floor(ss / 16);
        for (let Ts = 0; Ts < 4; Ts++) Qs[3 - Ts] = Ts === fs ? 1 << ss - 16 * fs : 0;
        return new kf(Qs)
      }
      constructor(ss, Qs) {
        this.parts = ss, this.str = Qs
      }
      and(ss) {
        let {
          parts: Qs
        } = ss;
        return new kf(this.parts.map(((ss, fs) => ss & Qs[fs])))
      }
      or(ss) {
        let {
          parts: Qs
        } = ss;
        return new kf(this.parts.map(((ss, fs) => ss | Qs[fs])))
      }
      xor(ss) {
        let {
          parts: Qs
        } = ss;
        return new kf(this.parts.map(((ss, fs) => ss ^ Qs[fs])))
      }
      not() {
        return new kf(this.parts.map((ss => ~ss)))
      }
      equals(ss) {
        let {
          parts: Qs
        } = ss;
        return this.parts.every(((ss, fs) => ss === Qs[fs]))
      }
      toString() {
        if (null != this.str) return this.str;
        const ss = new Array(16);
        return this.parts.forEach(((Qs, fs) => {
          const Ts = Cf(Qs.toString());
          for (let ws = 0; ws < 4; ws++) ss[ws + 4 * fs] = Ts[3 - ws] || 0
        })), this.str = Gf.sH(ss, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const hf = function() {
      try {
        return BigInt, !0
      } catch (ss) {
        return !1
      }
    }();
    hf && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const Zf = {},
      Lf = hf ? function(ss) {
        return BigInt(ss)
      } : function(ss) {
        return ss instanceof kf ? ss : ("number" === typeof ss && (ss = ss.toString()), null != Zf[ss] || (Zf[ss] = kf.fromString(ss)), Zf[ss])
      },
      df = Lf(0),
      tf = hf ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : df) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : df)
      } : function() {
        let ss = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : df;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : df).and(ss)
      },
      Jf = hf ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : df) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : df)
      } : function() {
        let ss = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : df;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : df).or(ss)
      },
      rf = hf ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : df) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : df)
      } : function() {
        let ss = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : df;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : df).xor(ss)
      },
      uf = hf ? function(ss, Qs) {
        return ss === Qs
      } : function(ss, Qs) {
        return null == ss || null == Qs ? ss == Qs : ss.equals(Qs)
      };
    var If, pf, xf, qf, mf = {
      combine: function() {
        let ss = arguments.length <= 0 ? void 0 : arguments[0];
        for (let Qs = 1; Qs < arguments.length; Qs++) ss = Jf(ss, Qs < 0 || arguments.length <= Qs ? void 0 : arguments[Qs]);
        return ss
      },
      add: function(ss, Qs) {
        return Qs === df ? ss : Jf(ss, Qs)
      },
      remove: function(ss, Qs) {
        return Qs === df ? ss : rf(ss, tf(ss, Qs))
      },
      filter: tf,
      invert: hf ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : df)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : df).not()
      },
      has: function(ss, Qs) {
        return uf(tf(ss, Qs), Qs)
      },
      hasAny: function(ss, Qs) {
        return !uf(tf(ss, Qs), df)
      },
      equals: uf,
      deserialize: Lf,
      getFlag: hf ? function(ss) {
        return BigInt(1) << BigInt(ss)
      } : function(ss) {
        return kf.fromBit(ss)
      }
    };
    ! function(ss) {
      ss[ss.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", ss[ss.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", ss[ss.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", ss[ss.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", ss[ss.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", ss[ss.RATELIMITED = 4002] = "RATELIMITED", ss[ss.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", ss[ss.INVALID_VERSION = 4004] = "INVALID_VERSION", ss[ss.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(If || (If = {})),
    function(ss) {
      ss[ss.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", ss[ss.INVALID_COMMAND = 4002] = "INVALID_COMMAND", ss[ss.INVALID_EVENT = 4004] = "INVALID_EVENT", ss[ss.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS"
    }(pf || (pf = {})),
    function(ss) {
      ss.LANDSCAPE = "landscape", ss.PORTRAIT = "portrait"
    }(xf || (xf = {})),
    function(ss) {
      ss.MOBILE = "mobile", ss.DESKTOP = "desktop"
    }(qf || (qf = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: mf.getFlag(0),
      ADMINISTRATOR: mf.getFlag(3)
    });

    function Vf(ss) {
      return Af((Qs => {
        var fs;
        const [Ts] = null !== (fs = Object.entries(ss).find((ss => {
          let [, fs] = ss;
          return fs === Qs
        }))) && void 0 !== fs ? fs : [];
        return null != Qs && void 0 === Ts ? ss.UNHANDLED : Qs
      }), pQ().or(xQ()))
    }
    const Ef = nf.object({
        image_url: nf.string()
      }),
      zf = nf.object({
        mediaUrl: nf.string().max(1024)
      }),
      Yf = nf.object({
        access_token: nf.union([nf.string(), nf.null()]).optional()
      }),
      gf = nf.object({
        access_token: nf.string(),
        user: nf.object({
          username: nf.string(),
          discriminator: nf.string(),
          id: nf.string(),
          avatar: nf.union([nf.string(), nf.null()]).optional(),
          public_flags: nf.number(),
          global_name: nf.union([nf.string(), nf.null()]).optional()
        }),
        scopes: nf.array(function(ss) {
          const Qs = rQ().transform((Qs => {
            const fs = ss.safeParse(Qs);
            return fs.success ? fs.data : ss._def.defaultValue()
          }));
          return Qs.overlayType = ss, Qs
        }(nf.enum(["identify", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "gdm.join", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "bot", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.update", "applications.commands.permissions.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "relationships.read", "voice", "dm_channels.read", "role_connections.write"]).or(nf.literal(-1)).default(-1))),
        expires: nf.string(),
        application: nf.object({
          description: nf.string(),
          icon: nf.union([nf.string(), nf.null()]).optional(),
          id: nf.string(),
          rpc_origins: nf.array(nf.string()).optional(),
          name: nf.string()
        })
      }),
      bf = nf.object({
        participants: nf.array(nf.object({
          id: nf.string(),
          username: nf.string(),
          global_name: nf.union([nf.string(), nf.null()]).optional(),
          discriminator: nf.string(),
          avatar: nf.union([nf.string(), nf.null()]).optional(),
          flags: nf.number(),
          bot: nf.boolean(),
          avatar_decoration_data: nf.union([nf.object({
            asset: nf.string(),
            skuId: nf.string().optional()
          }), nf.null()]).optional(),
          premium_type: nf.union([nf.number(), nf.null()]).optional(),
          nickname: nf.string().optional()
        }))
      });
    var Wf;
    ! function(ss) {
      ss.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", ss.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", ss.AUTHENTICATE = "AUTHENTICATE", ss.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS"
    }(Wf || (Wf = {}));
    const Xf = nf.object({}).optional().nullable(),
      Rf = nf.void(),
      Pf = {
        [Wf.INITIATE_IMAGE_UPLOAD]: {
          request: Rf,
          response: Ef
        },
        [Wf.OPEN_SHARE_MOMENT_DIALOG]: {
          request: zf,
          response: Xf
        },
        [Wf.AUTHENTICATE]: {
          request: Yf,
          response: gf
        },
        [Wf.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: Rf,
          response: bf
        }
      },
      of = "DISPATCH";
    var Sf;
    ! function(ss) {
      ss.AUTHORIZE = "AUTHORIZE", ss.AUTHENTICATE = "AUTHENTICATE", ss.GET_GUILDS = "GET_GUILDS", ss.GET_GUILD = "GET_GUILD", ss.GET_CHANNEL = "GET_CHANNEL", ss.GET_CHANNELS = "GET_CHANNELS", ss.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", ss.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", ss.SUBSCRIBE = "SUBSCRIBE", ss.UNSUBSCRIBE = "UNSUBSCRIBE", ss.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", ss.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", ss.SET_ACTIVITY = "SET_ACTIVITY", ss.GET_SKUS = "GET_SKUS", ss.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", ss.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", ss.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", ss.START_PURCHASE = "START_PURCHASE", ss.SET_CONFIG = "SET_CONFIG", ss.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", ss.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", ss.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", ss.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", ss.CAPTURE_LOG = "CAPTURE_LOG", ss.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", ss.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", ss.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", ss.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", ss.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", ss.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", ss.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS"
    }(Sf || (Sf = {}));
    const sT = PQ({
        cmd: pQ(),
        data: bQ(),
        evt: YQ(),
        nonce: pQ()
      }).passthrough(),
      QT = (Vf(Object.assign(Object.assign({}, gf.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), PQ({
        id: pQ(),
        username: pQ(),
        discriminator: pQ(),
        global_name: pQ().optional().nullable(),
        avatar: pQ().optional().nullable(),
        avatar_decoration_data: PQ({
          asset: pQ(),
          sku_id: pQ().optional()
        }).nullable(),
        bot: iQ(),
        flags: xQ().optional().nullable(),
        premium_type: xQ().optional().nullable()
      })),
      fT = PQ({
        user: QT,
        nick: pQ().optional().nullable(),
        roles: RQ(pQ()),
        joined_at: pQ(),
        deaf: iQ(),
        mute: iQ()
      }),
      TT = PQ({
        id: pQ(),
        name: pQ().optional().nullable(),
        roles: RQ(pQ()).optional().nullable(),
        user: QT.optional().nullable(),
        require_colons: iQ().optional().nullable(),
        managed: iQ().optional().nullable(),
        animated: iQ().optional().nullable(),
        available: iQ().optional().nullable()
      }),
      wT = PQ({
        mute: iQ(),
        deaf: iQ(),
        self_mute: iQ(),
        self_deaf: iQ(),
        suppress: iQ()
      }),
      DT = PQ({
        mute: iQ(),
        nick: pQ(),
        user: QT,
        voice_state: wT,
        volume: xQ()
      }),
      KT = Vf({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      lT = PQ({
        name: pQ(),
        type: xQ(),
        url: pQ().optional().nullable(),
        created_at: xQ().optional().nullable(),
        timestamps: PQ({
          start: xQ(),
          end: xQ()
        }).partial().optional().nullable(),
        application_id: pQ().optional().nullable(),
        details: pQ().optional().nullable(),
        state: pQ().optional().nullable(),
        emoji: TT.optional().nullable(),
        party: PQ({
          id: pQ().optional().nullable(),
          size: RQ(xQ()).optional().nullable()
        }).optional().nullable(),
        assets: PQ({
          large_image: pQ().nullable(),
          large_text: pQ().nullable(),
          small_image: pQ().nullable(),
          small_text: pQ().nullable()
        }).partial().optional().nullable(),
        secrets: PQ({
          join: pQ(),
          match: pQ()
        }).partial().optional().nullable(),
        instance: iQ().optional().nullable(),
        flags: xQ().optional().nullable()
      }),
      FT = PQ({
        id: pQ(),
        type: Vf({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: pQ(),
        deny: pQ()
      }),
      vT = {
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
      UT = PQ({
        id: pQ(),
        type: Vf(vT),
        guild_id: pQ().optional().nullable(),
        position: xQ().optional().nullable(),
        permission_overwrites: RQ(FT).optional().nullable(),
        name: pQ().optional().nullable(),
        topic: pQ().optional().nullable(),
        nsfw: iQ().optional().nullable(),
        last_message_id: pQ().optional().nullable(),
        bitrate: xQ().optional().nullable(),
        user_limit: xQ().optional().nullable(),
        rate_limit_per_user: xQ().optional().nullable(),
        recipients: RQ(QT).optional().nullable(),
        icon: pQ().optional().nullable(),
        owner_id: pQ().optional().nullable(),
        application_id: pQ().optional().nullable(),
        parent_id: pQ().optional().nullable(),
        last_pin_timestamp: pQ().optional().nullable()
      }),
      HT = PQ({
        user: QT,
        guild_id: pQ(),
        status: KT,
        activities: RQ(lT),
        client_status: PQ({
          desktop: KT,
          mobile: KT,
          web: KT
        }).partial()
      }),
      aT = PQ({
        id: pQ(),
        name: pQ(),
        color: xQ(),
        hoist: iQ(),
        position: xQ(),
        permissions: pQ(),
        managed: iQ(),
        mentionable: iQ()
      }),
      BT = (PQ({
        id: pQ(),
        name: pQ(),
        owner_id: pQ(),
        icon: pQ().nullable(),
        icon_hash: pQ().optional().nullable(),
        splash: pQ().nullable(),
        discovery_splash: pQ().nullable(),
        owner: iQ().optional().nullable(),
        permissions: pQ().optional().nullable(),
        region: pQ(),
        afk_channel_id: pQ().nullable(),
        afk_timeout: xQ(),
        widget_enabled: iQ().optional().nullable(),
        widget_channel_id: pQ().optional().nullable(),
        verification_level: xQ(),
        default_message_notifications: xQ(),
        explicit_content_filter: xQ(),
        roles: RQ(aT),
        emojis: RQ(TT),
        features: RQ(pQ()),
        mfa_level: xQ(),
        application_id: pQ().nullable(),
        system_channel_id: pQ().nullable(),
        system_channel_flags: xQ(),
        rules_channel_id: pQ().nullable(),
        joined_at: pQ().optional().nullable(),
        large: iQ().optional().nullable(),
        unavailable: iQ().optional().nullable(),
        member_count: xQ().optional().nullable(),
        voice_states: RQ(wT).optional().nullable(),
        members: RQ(fT).optional().nullable(),
        channels: RQ(UT).optional().nullable(),
        presences: RQ(HT).optional().nullable(),
        max_presences: xQ().optional().nullable(),
        max_members: xQ().optional().nullable(),
        vanity_url_code: pQ().nullable(),
        description: pQ().nullable(),
        banner: pQ().nullable(),
        premium_tier: xQ(),
        premium_subscription_count: xQ().optional().nullable(),
        preferred_locale: pQ(),
        public_updates_channel_id: pQ().nullable(),
        max_video_channel_users: xQ().optional().nullable(),
        approximate_member_count: xQ().optional().nullable(),
        approximate_presence_count: xQ().optional().nullable()
      }), PQ({
        id: pQ(),
        guild_id: pQ(),
        type: xQ(),
        name: pQ()
      })),
      OT = PQ({
        id: pQ(),
        filename: pQ(),
        size: xQ(),
        url: pQ(),
        proxy_url: pQ(),
        height: xQ().optional().nullable(),
        width: xQ().optional().nullable()
      }),
      AT = PQ({
        text: pQ(),
        icon_url: pQ().optional().nullable(),
        proxy_icon_url: pQ().optional().nullable()
      }),
      MT = PQ({
        url: pQ().optional().nullable(),
        proxy_url: pQ().optional().nullable(),
        height: xQ().optional().nullable(),
        width: xQ().optional().nullable()
      }),
      yT = MT.omit({
        proxy_url: !0
      }),
      eT = PQ({
        name: pQ().optional().nullable(),
        url: pQ().optional().nullable()
      }),
      nT = PQ({
        name: pQ().optional().nullable(),
        url: pQ().optional().nullable(),
        icon_url: pQ().optional().nullable(),
        proxy_icon_url: pQ().optional().nullable()
      }),
      NT = PQ({
        name: pQ(),
        value: pQ(),
        inline: iQ()
      }),
      cT = PQ({
        title: pQ().optional().nullable(),
        type: pQ().optional().nullable(),
        description: pQ().optional().nullable(),
        url: pQ().optional().nullable(),
        timestamp: pQ().optional().nullable(),
        color: xQ().optional().nullable(),
        footer: AT.optional().nullable(),
        image: MT.optional().nullable(),
        thumbnail: MT.optional().nullable(),
        video: yT.optional().nullable(),
        provider: eT.optional().nullable(),
        author: nT.optional().nullable(),
        fields: RQ(NT).optional().nullable()
      }),
      GT = PQ({
        count: xQ(),
        me: iQ(),
        emoji: TT
      }),
      jT = PQ({
        type: xQ(),
        party_id: pQ().optional().nullable()
      }),
      CT = PQ({
        id: pQ(),
        cover_image: pQ().optional().nullable(),
        description: pQ(),
        icon: pQ().optional().nullable(),
        name: pQ()
      }),
      kT = PQ({
        message_id: pQ().optional().nullable(),
        channel_id: pQ().optional().nullable(),
        guild_id: pQ().optional().nullable()
      }),
      hT = PQ({
        id: pQ(),
        channel_id: pQ(),
        guild_id: pQ().optional().nullable(),
        author: QT.optional().nullable(),
        member: fT.optional().nullable(),
        content: pQ(),
        timestamp: pQ(),
        edited_timestamp: pQ().optional().nullable(),
        tts: iQ(),
        mention_everyone: iQ(),
        mentions: RQ(QT),
        mention_roles: RQ(pQ()),
        mention_channels: RQ(BT),
        attachments: RQ(OT),
        embeds: RQ(cT),
        reactions: RQ(GT).optional().nullable(),
        nonce: SQ([pQ(), xQ()]).optional().nullable(),
        pinned: iQ(),
        webhook_id: pQ().optional().nullable(),
        type: xQ(),
        activity: jT.optional().nullable(),
        application: CT.optional().nullable(),
        message_reference: kT.optional().nullable(),
        flags: xQ().optional().nullable(),
        stickers: RQ(bQ()).optional().nullable(),
        referenced_message: bQ().optional().nullable()
      }),
      ZT = PQ({
        id: pQ(),
        name: pQ()
      }),
      LT = PQ({
        type: Vf({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: xQ(),
        name: pQ()
      }),
      dT = PQ({
        type: Vf({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: iQ(),
        threshold: xQ(),
        shortcut: RQ(LT),
        delay: xQ()
      }),
      tT = PQ({
        device_id: pQ(),
        volume: xQ(),
        available_devices: RQ(ZT)
      }),
      JT = (PQ({
        type: Vf({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: pQ(),
        vendor: PQ({
          name: pQ(),
          url: pQ()
        }),
        model: PQ({
          name: pQ(),
          url: pQ()
        }),
        related: RQ(pQ()),
        echo_cancellation: iQ().optional().nullable(),
        noise_suppression: iQ().optional().nullable(),
        automatic_gain_control: iQ().optional().nullable(),
        hardware_mute: iQ().optional().nullable()
      }), PQ({
        id: pQ(),
        name: pQ(),
        type: Vf({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: PQ({
          amount: xQ(),
          currency: pQ()
        }),
        application_id: pQ(),
        flags: xQ(),
        release_date: pQ().nullable()
      })),
      rT = PQ({
        id: pQ(),
        sku_id: pQ(),
        application_id: pQ(),
        user_id: pQ(),
        gift_code_flags: xQ(),
        type: Vf({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: pQ().optional().nullable(),
        branches: RQ(pQ()).optional().nullable(),
        starts_at: pQ().optional().nullable(),
        ends_at: pQ().optional().nullable(),
        parent_id: pQ().optional().nullable(),
        consumed: iQ().optional().nullable(),
        deleted: iQ().optional().nullable(),
        gift_code_batch_id: pQ().optional().nullable()
      }),
      uT = (Vf({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), Vf({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      IT = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      pT = (Vf(IT), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      xT = (Vf(pT), "ERROR");
    var qT;
    ! function(ss) {
      ss.READY = "READY", ss.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", ss.SPEAKING_START = "SPEAKING_START", ss.SPEAKING_STOP = "SPEAKING_STOP", ss.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", ss.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", ss.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", ss.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", ss.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", ss.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE"
    }(qT || (qT = {}));
    const mT = sT.extend({
        evt: Uf(qT),
        nonce: pQ().nullable(),
        cmd: Ff(of),
        data: PQ({}).passthrough()
      }),
      iT = sT.extend({
        evt: Ff(xT),
        data: PQ({
          code: xQ(),
          message: pQ().optional()
        }).passthrough(),
        cmd: Uf(Sf),
        nonce: pQ().nullable()
      }),
      VT = mT.extend({
        evt: pQ()
      }),
      ET = SQ([mT, VT, iT]);
    const zT = {
      [qT.READY]: {
        payload: mT.extend({
          evt: Ff(qT.READY),
          data: PQ({
            v: xQ(),
            config: PQ({
              cdn_host: pQ().optional(),
              api_endpoint: pQ(),
              environment: pQ()
            }),
            user: PQ({
              id: pQ(),
              username: pQ(),
              discriminator: pQ(),
              avatar: pQ().optional()
            }).optional()
          })
        })
      },
      [qT.VOICE_STATE_UPDATE]: {
        payload: mT.extend({
          evt: Ff(qT.VOICE_STATE_UPDATE),
          data: DT
        }),
        subscribeArgs: PQ({
          channel_id: pQ()
        })
      },
      [qT.SPEAKING_START]: {
        payload: mT.extend({
          evt: Ff(qT.SPEAKING_START),
          data: PQ({
            lobby_id: pQ().optional(),
            channel_id: pQ().optional(),
            user_id: pQ()
          })
        }),
        subscribeArgs: PQ({
          lobby_id: pQ().nullable().optional(),
          channel_id: pQ().nullable().optional()
        })
      },
      [qT.SPEAKING_STOP]: {
        payload: mT.extend({
          evt: Ff(qT.SPEAKING_STOP),
          data: PQ({
            lobby_id: pQ().optional(),
            channel_id: pQ().optional(),
            user_id: pQ()
          })
        }),
        subscribeArgs: PQ({
          lobby_id: pQ().nullable().optional(),
          channel_id: pQ().nullable().optional()
        })
      },
      [qT.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: mT.extend({
          evt: Ff(qT.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: PQ({
            layout_mode: Vf(pT)
          })
        })
      },
      [qT.ORIENTATION_UPDATE]: {
        payload: mT.extend({
          evt: Ff(qT.ORIENTATION_UPDATE),
          data: PQ({
            screen_orientation: Vf(IT),
            orientation: Uf(xf)
          })
        })
      },
      [qT.CURRENT_USER_UPDATE]: {
        payload: mT.extend({
          evt: Ff(qT.CURRENT_USER_UPDATE),
          data: QT
        })
      },
      [qT.ENTITLEMENT_CREATE]: {
        payload: mT.extend({
          evt: Ff(qT.ENTITLEMENT_CREATE),
          data: PQ({
            entitlement: rT
          })
        })
      },
      [qT.THERMAL_STATE_UPDATE]: {
        payload: mT.extend({
          evt: Ff(qT.THERMAL_STATE_UPDATE),
          data: PQ({
            thermal_state: uT
          })
        })
      },
      [qT.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: mT.extend({
          evt: Ff(qT.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: PQ({
            participants: bf.shape.participants
          })
        })
      }
    };
    const YT = PQ({}).nullable(),
      gT = PQ({
        code: pQ()
      }),
      bT = PQ({
        guilds: RQ(PQ({
          id: pQ(),
          name: pQ()
        }))
      }),
      WT = PQ({
        id: pQ(),
        name: pQ(),
        icon_url: pQ().optional(),
        members: RQ(fT)
      }),
      XT = PQ({
        id: pQ(),
        type: Vf(vT),
        guild_id: pQ().optional().nullable(),
        name: pQ().optional().nullable(),
        topic: pQ().optional().nullable(),
        bitrate: xQ().optional().nullable(),
        user_limit: xQ().optional().nullable(),
        position: xQ().optional().nullable(),
        voice_states: RQ(DT),
        messages: RQ(hT)
      }),
      RT = PQ({
        channels: RQ(UT)
      }),
      PT = (XT.nullable(), XT.nullable()),
      oT = XT.nullable(),
      ST = (PQ({
        input: tT,
        output: tT,
        mode: dT,
        automatic_gain_control: iQ(),
        echo_cancellation: iQ(),
        noise_suppression: iQ(),
        qos: iQ(),
        silence_warning: iQ(),
        deaf: iQ(),
        mute: iQ()
      }), PQ({
        evt: pQ()
      })),
      sw = PQ({
        shortcut: LT
      }),
      Qw = lT,
      fw = PQ({
        skus: RQ(JT)
      }),
      Tw = PQ({
        entitlements: RQ(rT)
      }),
      ww = RQ(rT).nullable(),
      Dw = PQ({
        use_interactive_pip: iQ()
      }),
      Kw = PQ({
        locale: pQ()
      }),
      lw = PQ({
        enabled: iQ()
      }),
      Fw = PQ({
        permissions: mQ().or(pQ())
      }),
      vw = PQ({
        iosKeyboardResizesView: Bf(iQ())
      }),
      Uw = sT.extend({
        cmd: Uf(Sf),
        evt: YQ()
      });

    function Hw(ss) {
      let {
        cmd: Qs,
        data: fs
      } = ss;
      switch (Qs) {
        case Sf.AUTHORIZE:
          return gT.parse(fs);
        case Sf.CAPTURE_SHORTCUT:
          return sw.parse(fs);
        case Sf.ENCOURAGE_HW_ACCELERATION:
          return lw.parse(fs);
        case Sf.GET_CHANNEL:
          return XT.parse(fs);
        case Sf.GET_CHANNELS:
          return RT.parse(fs);
        case Sf.GET_CHANNEL_PERMISSIONS:
          return Fw.parse(fs);
        case Sf.GET_GUILD:
          return WT.parse(fs);
        case Sf.GET_GUILDS:
          return bT.parse(fs);
        case Sf.GET_PLATFORM_BEHAVIORS:
          return vw.parse(fs);
        case Sf.GET_CHANNEL:
          return XT.parse(fs);
        case Sf.SELECT_TEXT_CHANNEL:
          return oT.parse(fs);
        case Sf.SELECT_VOICE_CHANNEL:
          return PT.parse(fs);
        case Sf.SET_ACTIVITY:
          return Qw.parse(fs);
        case Sf.GET_SKUS_EMBEDDED:
          return fw.parse(fs);
        case Sf.GET_ENTITLEMENTS_EMBEDDED:
          return Tw.parse(fs);
        case Sf.SET_CONFIG:
          return Dw.parse(fs);
        case Sf.START_PURCHASE:
          return ww.parse(fs);
        case Sf.SUBSCRIBE:
        case Sf.UNSUBSCRIBE:
          return ST.parse(fs);
        case Sf.USER_SETTINGS_GET_LOCALE:
          return Kw.parse(fs);
        case Sf.OPEN_EXTERNAL_LINK:
        case Sf.SET_ORIENTATION_LOCK_STATE:
        case Sf.SET_CERTIFIED_DEVICES:
        case Sf.SEND_ANALYTICS_EVENT:
        case Sf.OPEN_INVITE_DIALOG:
        case Sf.CAPTURE_LOG:
        case Sf.GET_SKUS:
        case Sf.GET_ENTITLEMENTS:
          return YT.parse(fs);
        case Sf.AUTHENTICATE:
        case Sf.INITIATE_IMAGE_UPLOAD:
        case Sf.OPEN_SHARE_MOMENT_DIALOG:
        case Sf.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
          const {
            response: ss
          } = Pf[Qs];
          return ss.parse(fs);
        default:
          ! function(ss, Qs) {
            throw Qs
          }(0, new Error(`Unrecognized command ${Qs}`))
      }
    }
    PQ({
      frame_id: pQ(),
      platform: Uf(qf).optional().nullable()
    }), PQ({
      v: Ff(1),
      encoding: Ff("json").optional(),
      client_id: pQ(),
      frame_id: pQ()
    });
    const aw = PQ({
        code: xQ(),
        message: pQ().optional()
      }),
      Bw = PQ({
        evt: pQ().nullable(),
        nonce: pQ().nullable(),
        data: bQ().nullable(),
        cmd: pQ()
      }).passthrough();

    function Ow(ss) {
      const Qs = Bw.parse(ss);
      return null != Qs.evt ? Qs.evt === xT ? iT.parse(Qs) : function(ss) {
        const Qs = ss.evt;
        if (!(Qs in qT)) throw new Error(`Unrecognized event type ${ss.evt}`);
        return zT[Qs].payload.parse(ss)
      }(ET.parse(Qs)) : function(ss) {
        return Object.assign(Object.assign({}, ss), {
          data: Hw(ss)
        })
      }(Uw.passthrough().parse(Qs))
    }

    function Aw(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const ws = sT.extend({
        cmd: Ff(Qs),
        data: fs
      });
      return async fs => {
        const Ds = await ss({
          cmd: Qs,
          args: fs,
          transfer: Ts(fs)
        });
        return ws.parse(Ds).data
      }
    }

    function Mw(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const fs = Pf[ss].response,
        Ts = sT.extend({
          cmd: Ff(ss),
          data: fs
        });
      return fs => async ws => {
        const Ds = await fs({
          cmd: ss,
          args: ws,
          transfer: Qs(ws)
        });
        return Ts.parse(Ds).data
      }
    }
    const yw = Mw(Wf.AUTHENTICATE),
      ew = ss => Aw(ss, Sf.AUTHORIZE, gT),
      nw = ss => Aw(ss, Sf.CAPTURE_LOG, YT),
      Nw = ss => Aw(ss, Sf.ENCOURAGE_HW_ACCELERATION, lw),
      Gw = ss => Aw(ss, Sf.GET_ENTITLEMENTS_EMBEDDED, Tw),
      jw = ss => Aw(ss, Sf.GET_SKUS_EMBEDDED, fw),
      Cw = ss => Aw(ss, Sf.GET_CHANNEL_PERMISSIONS, Fw),
      kw = ss => Aw(ss, Sf.GET_PLATFORM_BEHAVIORS, vw),
      hw = ss => Aw(ss, Sf.OPEN_EXTERNAL_LINK, YT),
      Zw = ss => Aw(ss, Sf.OPEN_INVITE_DIALOG, YT),
      Lw = Mw(Wf.OPEN_SHARE_MOMENT_DIALOG);
    lT.aB({
      state: !0,
      details: !0,
      timestamps: !0,
      assets: !0,
      party: !0,
      secrets: !0,
      buttons: !0,
      instance: !0,
      supported_platforms: !0,
      type: !0
    }).extend({
      type: lT.shape.type.optional(),
      instance: lT.shape.instance.optional()
    }).nullable();
    const dw = ss => Aw(ss, Sf.SET_ACTIVITY, Qw),
      tw = ss => Aw(ss, Sf.SET_CONFIG, Dw);
    const Jw = ss => ({
        lock_state: ss.lock_state,
        picture_in_picture_lock_state: ss.picture_in_picture_lock_state
      }),
      rw = ss => function(ss) {
        let {
          sendCommand: Qs,
          cmd: fs,
          response: Ts,
          fallbackTransform: ws,
          transferTransform: Ds = () => {}
        } = ss;
        const Ks = sT.extend({
          cmd: Ff(fs),
          data: Ts
        });
        return async ss => {
          try {
            const Ts = await Qs({
              cmd: fs,
              args: ss,
              transfer: Ds(ss)
            });
            return Ks.parse(Ts).data
          } catch (Ts) {
            if (Ts.code === pf.INVALID_PAYLOAD) {
              const Ts = ws(ss),
                ls = await Qs({
                  cmd: fs,
                  args: Ts,
                  transfer: Ds(Ts)
                });
              return Ks.parse(ls).data
            }
            throw Ts
          }
        }
      }({
        sendCommand: ss,
        cmd: Sf.SET_ORIENTATION_LOCK_STATE,
        response: YT,
        fallbackTransform: Jw
      }),
      uw = ss => Aw(ss, Sf.START_PURCHASE, ww),
      Iw = ss => Aw(ss, Sf.USER_SETTINGS_GET_LOCALE, Kw),
      pw = Mw(Wf.INITIATE_IMAGE_UPLOAD),
      xw = ss => Aw(ss, Sf.GET_CHANNEL, XT),
      qw = Mw(Wf.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS);
    var mw = /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000)$/i;

    function iw(ss) {
      return "string" === typeof ss && mw.test(ss)
    }
    for (var Vw = [], Ew = 0; Ew < 256; ++Ew) Vw.push((Ew + 256).toString(16).substr(1));

    function zw(ss) {
      var Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        fs = (Vw[ss[Qs + 0]] + Vw[ss[Qs + 1]] + Vw[ss[Qs + 2]] + Vw[ss[Qs + 3]] + "-" + Vw[ss[Qs + 4]] + Vw[ss[Qs + 5]] + "-" + Vw[ss[Qs + 6]] + Vw[ss[Qs + 7]] + "-" + Vw[ss[Qs + 8]] + Vw[ss[Qs + 9]] + "-" + Vw[ss[Qs + 10]] + Vw[ss[Qs + 11]] + Vw[ss[Qs + 12]] + Vw[ss[Qs + 13]] + Vw[ss[Qs + 14]] + Vw[ss[Qs + 15]]).toLowerCase();
      if (!iw(fs)) throw TypeError("Stringified UUID is invalid");
      return fs
    }
    var Yw;

    function gw(ss, Qs, fs) {
      function Ts(ss, Ts, ws, Ds) {
        if ("string" === typeof ss && (ss = function(ss) {
            ss = unescape(encodeURIComponent(ss));
            for (var Qs = [], fs = 0; fs < ss.length; ++fs) Qs.push(ss.charCodeAt(fs));
            return Qs
          }(ss)), "string" === typeof Ts && (Ts = function(ss) {
            if (!iw(ss)) throw TypeError("Invalid UUID");
            var Qs, fs = new Uint8Array(16);
            return fs[0] = (Qs = parseInt(ss.slice(0, 8), 16)) >>> 24, fs[1] = Qs >>> 16 & 255, fs[2] = Qs >>> 8 & 255, fs[3] = 255 & Qs, fs[4] = (Qs = parseInt(ss.slice(9, 13), 16)) >>> 8, fs[5] = 255 & Qs, fs[6] = (Qs = parseInt(ss.slice(14, 18), 16)) >>> 8, fs[7] = 255 & Qs, fs[8] = (Qs = parseInt(ss.slice(19, 23), 16)) >>> 8, fs[9] = 255 & Qs, fs[10] = (Qs = parseInt(ss.slice(24, 36), 16)) / 1099511627776 & 255, fs[11] = Qs / 4294967296 & 255, fs[12] = Qs >>> 24 & 255, fs[13] = Qs >>> 16 & 255, fs[14] = Qs >>> 8 & 255, fs[15] = 255 & Qs, fs
          }(Ts)), 16 !== Ts.length) throw TypeError("Namespace must be array-like (16 iterable integer values, 0-255)");
        var Ks = new Uint8Array(16 + ss.length);
        if (Ks.set(Ts), Ks.set(ss, Ts.length), (Ks = fs(Ks))[6] = 15 & Ks[6] | Qs, Ks[8] = 63 & Ks[8] | 128, ws) {
          Ds = Ds || 0;
          for (var ls = 0; ls < 16; ++ls) ws[Ds + ls] = Ks[ls];
          return ws
        }
        return zw(Ks)
      }
      try {
        Ts.name = ss
      } catch (ws) {}
      return Ts.DNS = "6ba7b810-9dad-11d1-80b4-00c04fd430c8", Ts.URL = "6ba7b811-9dad-11d1-80b4-00c04fd430c8", Ts
    }

    function bw(ss) {
      return 14 + (ss + 64 >>> 9 << 4) + 1
    }

    function Ww(ss, Qs) {
      var fs = (65535 & ss) + (65535 & Qs);
      return (ss >> 16) + (Qs >> 16) + (fs >> 16) << 16 | 65535 & fs
    }

    function Xw(ss, Qs, fs, Ts, ws, Ds) {
      return Ww((Ks = Ww(Ww(Qs, ss), Ww(Ts, Ds))) << (ls = ws) | Ks >>> 32 - ls, fs);
      var Ks, ls
    }

    function Rw(ss, Qs, fs, Ts, ws, Ds, Ks) {
      return Xw(Qs & fs | ~Qs & Ts, ss, Qs, ws, Ds, Ks)
    }

    function Pw(ss, Qs, fs, Ts, ws, Ds, Ks) {
      return Xw(Qs & Ts | fs & ~Ts, ss, Qs, ws, Ds, Ks)
    }

    function ow(ss, Qs, fs, Ts, ws, Ds, Ks) {
      return Xw(Qs ^ fs ^ Ts, ss, Qs, ws, Ds, Ks)
    }

    function Sw(ss, Qs, fs, Ts, ws, Ds, Ks) {
      return Xw(fs ^ (Qs | ~Ts), ss, Qs, ws, Ds, Ks)
    }
    gw("v3", 48, (function(ss) {
      if ("string" === typeof ss) {
        var Qs = unescape(encodeURIComponent(ss));
        ss = new Uint8Array(Qs.length);
        for (var fs = 0; fs < Qs.length; ++fs) ss[fs] = Qs.charCodeAt(fs)
      }
      return function(ss) {
        for (var Qs = [], fs = 32 * ss.length, Ts = "0123456789abcdef", ws = 0; ws < fs; ws += 8) {
          var Ds = ss[ws >> 5] >>> ws % 32 & 255,
            Ks = parseInt(Ts.charAt(Ds >>> 4 & 15) + Ts.charAt(15 & Ds), 16);
          Qs.push(Ks)
        }
        return Qs
      }(function(ss, Qs) {
        ss[Qs >> 5] |= 128 << Qs % 32, ss[bw(Qs) - 1] = Qs;
        for (var fs = 1732584193, Ts = -271733879, ws = -1732584194, Ds = 271733878, Ks = 0; Ks < ss.length; Ks += 16) {
          var ls = fs,
            Fs = Ts,
            vs = ws,
            Us = Ds;
          fs = Rw(fs, Ts, ws, Ds, ss[Ks], 7, -680876936), Ds = Rw(Ds, fs, Ts, ws, ss[Ks + 1], 12, -389564586), ws = Rw(ws, Ds, fs, Ts, ss[Ks + 2], 17, 606105819), Ts = Rw(Ts, ws, Ds, fs, ss[Ks + 3], 22, -1044525330), fs = Rw(fs, Ts, ws, Ds, ss[Ks + 4], 7, -176418897), Ds = Rw(Ds, fs, Ts, ws, ss[Ks + 5], 12, 1200080426), ws = Rw(ws, Ds, fs, Ts, ss[Ks + 6], 17, -1473231341), Ts = Rw(Ts, ws, Ds, fs, ss[Ks + 7], 22, -45705983), fs = Rw(fs, Ts, ws, Ds, ss[Ks + 8], 7, 1770035416), Ds = Rw(Ds, fs, Ts, ws, ss[Ks + 9], 12, -1958414417), ws = Rw(ws, Ds, fs, Ts, ss[Ks + 10], 17, -42063), Ts = Rw(Ts, ws, Ds, fs, ss[Ks + 11], 22, -1990404162), fs = Rw(fs, Ts, ws, Ds, ss[Ks + 12], 7, 1804603682), Ds = Rw(Ds, fs, Ts, ws, ss[Ks + 13], 12, -40341101), ws = Rw(ws, Ds, fs, Ts, ss[Ks + 14], 17, -1502002290), fs = Pw(fs, Ts = Rw(Ts, ws, Ds, fs, ss[Ks + 15], 22, 1236535329), ws, Ds, ss[Ks + 1], 5, -165796510), Ds = Pw(Ds, fs, Ts, ws, ss[Ks + 6], 9, -1069501632), ws = Pw(ws, Ds, fs, Ts, ss[Ks + 11], 14, 643717713), Ts = Pw(Ts, ws, Ds, fs, ss[Ks], 20, -373897302), fs = Pw(fs, Ts, ws, Ds, ss[Ks + 5], 5, -701558691), Ds = Pw(Ds, fs, Ts, ws, ss[Ks + 10], 9, 38016083), ws = Pw(ws, Ds, fs, Ts, ss[Ks + 15], 14, -660478335), Ts = Pw(Ts, ws, Ds, fs, ss[Ks + 4], 20, -405537848), fs = Pw(fs, Ts, ws, Ds, ss[Ks + 9], 5, 568446438), Ds = Pw(Ds, fs, Ts, ws, ss[Ks + 14], 9, -1019803690), ws = Pw(ws, Ds, fs, Ts, ss[Ks + 3], 14, -187363961), Ts = Pw(Ts, ws, Ds, fs, ss[Ks + 8], 20, 1163531501), fs = Pw(fs, Ts, ws, Ds, ss[Ks + 13], 5, -1444681467), Ds = Pw(Ds, fs, Ts, ws, ss[Ks + 2], 9, -51403784), ws = Pw(ws, Ds, fs, Ts, ss[Ks + 7], 14, 1735328473), fs = ow(fs, Ts = Pw(Ts, ws, Ds, fs, ss[Ks + 12], 20, -1926607734), ws, Ds, ss[Ks + 5], 4, -378558), Ds = ow(Ds, fs, Ts, ws, ss[Ks + 8], 11, -2022574463), ws = ow(ws, Ds, fs, Ts, ss[Ks + 11], 16, 1839030562), Ts = ow(Ts, ws, Ds, fs, ss[Ks + 14], 23, -35309556), fs = ow(fs, Ts, ws, Ds, ss[Ks + 1], 4, -1530992060), Ds = ow(Ds, fs, Ts, ws, ss[Ks + 4], 11, 1272893353), ws = ow(ws, Ds, fs, Ts, ss[Ks + 7], 16, -155497632), Ts = ow(Ts, ws, Ds, fs, ss[Ks + 10], 23, -1094730640), fs = ow(fs, Ts, ws, Ds, ss[Ks + 13], 4, 681279174), Ds = ow(Ds, fs, Ts, ws, ss[Ks], 11, -358537222), ws = ow(ws, Ds, fs, Ts, ss[Ks + 3], 16, -722521979), Ts = ow(Ts, ws, Ds, fs, ss[Ks + 6], 23, 76029189), fs = ow(fs, Ts, ws, Ds, ss[Ks + 9], 4, -640364487), Ds = ow(Ds, fs, Ts, ws, ss[Ks + 12], 11, -421815835), ws = ow(ws, Ds, fs, Ts, ss[Ks + 15], 16, 530742520), fs = Sw(fs, Ts = ow(Ts, ws, Ds, fs, ss[Ks + 2], 23, -995338651), ws, Ds, ss[Ks], 6, -198630844), Ds = Sw(Ds, fs, Ts, ws, ss[Ks + 7], 10, 1126891415), ws = Sw(ws, Ds, fs, Ts, ss[Ks + 14], 15, -1416354905), Ts = Sw(Ts, ws, Ds, fs, ss[Ks + 5], 21, -57434055), fs = Sw(fs, Ts, ws, Ds, ss[Ks + 12], 6, 1700485571), Ds = Sw(Ds, fs, Ts, ws, ss[Ks + 3], 10, -1894986606), ws = Sw(ws, Ds, fs, Ts, ss[Ks + 10], 15, -1051523), Ts = Sw(Ts, ws, Ds, fs, ss[Ks + 1], 21, -2054922799), fs = Sw(fs, Ts, ws, Ds, ss[Ks + 8], 6, 1873313359), Ds = Sw(Ds, fs, Ts, ws, ss[Ks + 15], 10, -30611744), ws = Sw(ws, Ds, fs, Ts, ss[Ks + 6], 15, -1560198380), Ts = Sw(Ts, ws, Ds, fs, ss[Ks + 13], 21, 1309151649), fs = Sw(fs, Ts, ws, Ds, ss[Ks + 4], 6, -145523070), Ds = Sw(Ds, fs, Ts, ws, ss[Ks + 11], 10, -1120210379), ws = Sw(ws, Ds, fs, Ts, ss[Ks + 2], 15, 718787259), Ts = Sw(Ts, ws, Ds, fs, ss[Ks + 9], 21, -343485551), fs = Ww(fs, ls), Ts = Ww(Ts, Fs), ws = Ww(ws, vs), Ds = Ww(Ds, Us)
        }
        return [fs, Ts, ws, Ds]
      }(function(ss) {
        if (0 === ss.length) return [];
        for (var Qs = 8 * ss.length, fs = new Uint32Array(bw(Qs)), Ts = 0; Ts < Qs; Ts += 8) fs[Ts >> 5] |= (255 & ss[Ts / 8]) << Ts % 32;
        return fs
      }(ss), 8 * ss.length))
    }));
    var sD = new Uint8Array(16);

    function QD() {
      if (!Yw && !(Yw = "undefined" !== typeof crypto && crypto.getRandomValues && crypto.getRandomValues.bind(crypto) || "undefined" !== typeof msCrypto && "function" === typeof msCrypto.getRandomValues && msCrypto.getRandomValues.bind(msCrypto))) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
      return Yw(sD)
    }

    function fD(ss, Qs, fs) {
      var Ts = (ss = ss || {}).random || (ss.rng || QD)();
      if (Ts[6] = 15 & Ts[6] | 64, Ts[8] = 63 & Ts[8] | 128, Qs) {
        fs = fs || 0;
        for (var ws = 0; ws < 16; ++ws) Qs[fs + ws] = Ts[ws];
        return Qs
      }
      return zw(Ts)
    }

    function TD(ss, Qs, fs, Ts) {
      switch (ss) {
        case 0:
          return Qs & fs ^ ~Qs & Ts;
        case 1:
        case 3:
          return Qs ^ fs ^ Ts;
        case 2:
          return Qs & fs ^ Qs & Ts ^ fs & Ts
      }
    }

    function wD(ss, Qs) {
      return ss << Qs | ss >>> 32 - Qs
    }
    gw("v5", 80, (function(ss) {
      var Qs = [1518500249, 1859775393, 2400959708, 3395469782],
        fs = [1732584193, 4023233417, 2562383102, 271733878, 3285377520];
      if ("string" === typeof ss) {
        var Ts = unescape(encodeURIComponent(ss));
        ss = [];
        for (var ws = 0; ws < Ts.length; ++ws) ss.push(Ts.charCodeAt(ws))
      } else Array.isArray(ss) || (ss = Array.prototype.slice.call(ss));
      ss.push(128);
      for (var Ds = ss.length / 4 + 2, Ks = Math.ceil(Ds / 16), ls = new Array(Ks), Fs = 0; Fs < Ks; ++Fs) {
        for (var vs = new Uint32Array(16), Us = 0; Us < 16; ++Us) vs[Us] = ss[64 * Fs + 4 * Us] << 24 | ss[64 * Fs + 4 * Us + 1] << 16 | ss[64 * Fs + 4 * Us + 2] << 8 | ss[64 * Fs + 4 * Us + 3];
        ls[Fs] = vs
      }
      ls[Ks - 1][14] = 8 * (ss.length - 1) / Math.pow(2, 32), ls[Ks - 1][14] = Math.floor(ls[Ks - 1][14]), ls[Ks - 1][15] = 8 * (ss.length - 1) & 4294967295;
      for (var Hs = 0; Hs < Ks; ++Hs) {
        for (var as = new Uint32Array(80), Bs = 0; Bs < 16; ++Bs) as[Bs] = ls[Hs][Bs];
        for (var Os = 16; Os < 80; ++Os) as[Os] = wD(as[Os - 3] ^ as[Os - 8] ^ as[Os - 14] ^ as[Os - 16], 1);
        for (var As = fs[0], Ms = fs[1], ys = fs[2], es = fs[3], ns = fs[4], Ns = 0; Ns < 80; ++Ns) {
          var cs = Math.floor(Ns / 20),
            Gs = wD(As, 5) + TD(cs, Ms, ys, es) + ns + Qs[cs] + as[Ns] >>> 0;
          ns = es, es = ys, ys = wD(Ms, 30) >>> 0, Ms = As, As = Gs
        }
        fs[0] = fs[0] + As >>> 0, fs[1] = fs[1] + Ms >>> 0, fs[2] = fs[2] + ys >>> 0, fs[3] = fs[3] + es >>> 0, fs[4] = fs[4] + ns >>> 0
      }
      return [fs[0] >> 24 & 255, fs[0] >> 16 & 255, fs[0] >> 8 & 255, 255 & fs[0], fs[1] >> 24 & 255, fs[1] >> 16 & 255, fs[1] >> 8 & 255, 255 & fs[1], fs[2] >> 24 & 255, fs[2] >> 16 & 255, fs[2] >> 8 & 255, 255 & fs[2], fs[3] >> 24 & 255, fs[3] >> 16 & 255, fs[3] >> 8 & 255, 255 & fs[3], fs[4] >> 24 & 255, fs[4] >> 16 & 255, fs[4] >> 8 & 255, 255 & fs[4]]
    }));
    class DD extends Error {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(Qs), this.code = ss, this.message = Qs, this.name = "Discord SDK Error"
      }
    }
    const KD = ["log", "warn", "debug", "info", "error"];
    var lD;
    ! function(ss) {
      ss[ss.HANDSHAKE = 0] = "HANDSHAKE", ss[ss.FRAME = 1] = "FRAME", ss[ss.CLOSE = 2] = "CLOSE", ss[ss.HELLO = 3] = "HELLO"
    }(lD || (lD = {}));
    const FD = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class vD {
      getTransfer(ss) {
        var Qs;
        switch (ss.cmd) {
          case Sf.SUBSCRIBE:
          case Sf.UNSUBSCRIBE:
            return;
          default:
            return null !== (Qs = ss.transfer) && void 0 !== Qs ? Qs : void 0
        }
      }
      constructor(ss, Qs) {
        var fs;
        if (this.eventBus = new vs, this.source = null, this.sourceOrigin = "", this.pendingCommands = new Map, this.sendCommand = ss => {
            var Qs;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const fs = fD();
            null === (Qs = this.source) || void 0 === Qs || Qs.postMessage([lD.FRAME, Object.assign(Object.assign({}, ss), {
              nonce: fs
            })], this.sourceOrigin, this.getTransfer(ss));
            return new Promise(((ss, Qs) => {
              this.pendingCommands.set(fs, {
                resolve: ss,
                reject: Qs
              })
            }))
          }, this.commands = (fs = this.sendCommand, {
            authenticate: yw(fs),
            authorize: ew(fs),
            captureLog: nw(fs),
            encourageHardwareAcceleration: Nw(fs),
            getChannel: xw(fs),
            getChannelPermissions: Cw(fs),
            getEntitlements: Gw(fs),
            getPlatformBehaviors: kw(fs),
            getSkus: jw(fs),
            openExternalLink: hw(fs),
            openInviteDialog: Zw(fs),
            openShareMomentDialog: Lw(fs),
            setActivity: dw(fs),
            setConfig: tw(fs),
            setOrientationLockState: rw(fs),
            startPurchase: uw(fs),
            userSettingsGetLocale: Iw(fs),
            initiateImageUpload: pw(fs),
            getInstanceConnectedParticipants: qw(fs)
          }), this.handleMessage = ss => {
            if (!FD.has(ss.origin)) return;
            const Qs = ss.data;
            if (!Array.isArray(Qs)) return;
            const [fs, Ts] = Qs;
            switch (fs) {
              case lD.HELLO:
                return;
              case lD.CLOSE:
                return this.handleClose(Ts);
              case lD.HANDSHAKE:
                return this.handleHandshake();
              case lD.FRAME:
                return this.handleFrame(Ts);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = ss, this.configuration = null !== Qs && void 0 !== Qs ? Qs : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.platform = qf.DESKTOP, this.guildId = null, void(this.channelId = null);
        const Ts = new URLSearchParams(this._getSearch()),
          ws = Ts.get("frame_id");
        if (!ws) throw new Error("frame_id query param is not defined");
        this.frameId = ws;
        const Ds = Ts.get("instance_id");
        if (!Ds) throw new Error("instance_id query param is not defined");
        this.instanceId = Ds;
        const Ks = Ts.get("platform");
        if (!Ks) throw new Error("platform query param is not defined");
        if (Ks !== qf.DESKTOP && Ks !== qf.MOBILE) throw new Error(`Invalid query param "platform" of "${Ks}". Valid values are "${qf.DESKTOP}" or "${qf.MOBILE}"`);
        this.platform = Ks, this.guildId = Ts.get("guild_id"), this.channelId = Ts.get("channel_id"), [this.source, this.sourceOrigin] = function() {
          var ss;
          return [null !== (ss = window.parent.opener) && void 0 !== ss ? ss : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(ss, Qs) {
        var fs;
        window.removeEventListener("message", this.handleMessage);
        const Ts = fD();
        null === (fs = this.source) || void 0 === fs || fs.postMessage([lD.CLOSE, {
          code: ss,
          message: Qs,
          nonce: Ts
        }], this.sourceOrigin)
      }
      async subscribe(ss, Qs) {
        for (var fs = arguments.length, Ts = new Array(fs > 2 ? fs - 2 : 0), ws = 2; ws < fs; ws++) Ts[ws - 2] = arguments[ws];
        const [Ds] = Ts, Ks = this.eventBus.listenerCount(ss), ls = this.eventBus.on(ss, Qs);
        return Object.values(qT).includes(ss) && ss !== qT.READY && 0 === Ks && await this.sendCommand({
          cmd: Sf.SUBSCRIBE,
          args: Ds,
          evt: ss
        }), ls
      }
      async unsubscribe(ss, Qs) {
        for (var fs = arguments.length, Ts = new Array(fs > 2 ? fs - 2 : 0), ws = 2; ws < fs; ws++) Ts[ws - 2] = arguments[ws];
        const [Ds] = Ts;
        return ss !== qT.READY && 1 === this.eventBus.listenerCount(ss) && await this.sendCommand({
          cmd: Sf.UNSUBSCRIBE,
          evt: ss,
          args: Ds
        }), this.eventBus.off(ss, Qs)
      }
      async ready() {
        this.isReady || await new Promise((ss => {
          this.eventBus.once(qT.READY, ss)
        }))
      }
      handshake() {
        var ss;
        null === (ss = this.source) || void 0 === ss || ss.postMessage([lD.HANDSHAKE, {
          v: 1,
          encoding: "json",
          client_id: this.clientId,
          frame_id: this.frameId
        }], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(qT.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const ss = (ss, Qs) => {
          this.commands.captureLog({
            level: ss,
            message: Qs
          })
        };
        KD.forEach((Qs => {
          ! function(ss, Qs, fs) {
            const Ts = ss[Qs],
              ws = ss;
            Ts && (ss[Qs] = function() {
              const ss = [].slice.call(arguments),
                Ds = "" + ss.join(" ");
              fs(Qs, Ds), Ts.apply(ws, ss)
            })
          }(console, Qs, ss)
        }))
      }
      handleClose(ss) {
        aw.parse(ss)
      }
      handleHandshake() {}
      handleFrame(ss) {
        var Qs, fs;
        let Ts;
        try {
          Ts = Ow(ss)
        } catch (ws) {
          return console.error("Failed to parse", ss), void console.error(ws)
        }
        if ("DISPATCH" === Ts.cmd) this.eventBus.emit(Ts.evt, Ts.data);
        else {
          if (Ts.evt === xT) {
            if (null != Ts.nonce) return null === (Qs = this.pendingCommands.get(Ts.nonce)) || void 0 === Qs || Qs.reject(Ts.data), void this.pendingCommands.delete(Ts.nonce);
            this.eventBus.emit("error", new DD(Ts.data.code, Ts.data.message))
          }
          if (null == Ts.nonce) return void console.error("Missing nonce", ss);
          null === (fs = this.pendingCommands.get(Ts.nonce)) || void 0 === fs || fs.resolve(Ts), this.pendingCommands.delete(Ts.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var UD, HD = 1e9,
      aD = !0,
      BD = "[DecimalError] ",
      OD = BD + "Invalid argument: ",
      AD = BD + "Exponent out of range: ",
      MD = Math.floor,
      yD = Math.pow,
      eD = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      nD = 1e7,
      ND = 9007199254740991,
      cD = MD(1286742750677284.5),
      GD = {};

    function jD(ss, Qs) {
      var fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us = ss.constructor,
        Hs = Us.precision;
      if (!ss.s || !Qs.s) return Qs.s || (Qs = new Us(ss)), aD ? uD(Qs, Hs) : Qs;
      if (Fs = ss.d, vs = Qs.d, Ks = ss.e, ws = Qs.e, Fs = Fs.slice(), Ds = Ks - ws) {
        for (Ds < 0 ? (Ts = Fs, Ds = -Ds, ls = vs.length) : (Ts = vs, ws = Ks, ls = Fs.length), Ds > (ls = (Ks = Math.ceil(Hs / 7)) > ls ? Ks + 1 : ls + 1) && (Ds = ls, Ts.length = 1), Ts.reverse(); Ds--;) Ts.push(0);
        Ts.reverse()
      }
      for ((ls = Fs.length) - (Ds = vs.length) < 0 && (Ds = ls, Ts = vs, vs = Fs, Fs = Ts), fs = 0; Ds;) fs = (Fs[--Ds] = Fs[Ds] + vs[Ds] + fs) / nD | 0, Fs[Ds] %= nD;
      for (fs && (Fs.unshift(fs), ++ws), ls = Fs.length; 0 == Fs[--ls];) Fs.pop();
      return Qs.d = Fs, Qs.e = ws, aD ? uD(Qs, Hs) : Qs
    }

    function CD(ss, Qs, fs) {
      if (ss !== ~~ss || ss < Qs || ss > fs) throw Error(OD + ss)
    }

    function kD(ss) {
      var Qs, fs, Ts, ws = ss.length - 1,
        Ds = "",
        Ks = ss[0];
      if (ws > 0) {
        for (Ds += Ks, Qs = 1; Qs < ws; Qs++)(fs = 7 - (Ts = ss[Qs] + "").length) && (Ds += tD(fs)), Ds += Ts;
        (fs = 7 - (Ts = (Ks = ss[Qs]) + "").length) && (Ds += tD(fs))
      } else if (0 === Ks) return "0";
      for (; Ks % 10 === 0;) Ks /= 10;
      return Ds + Ks
    }
    GD.absoluteValue = GD.abs = function() {
      var ss = new this.constructor(this);
      return ss.s && (ss.s = 1), ss
    }, GD.comparedTo = GD.cmp = function(ss) {
      var Qs, fs, Ts, ws, Ds = this;
      if (ss = new Ds.constructor(ss), Ds.s !== ss.s) return Ds.s || -ss.s;
      if (Ds.e !== ss.e) return Ds.e > ss.e ^ Ds.s < 0 ? 1 : -1;
      for (Qs = 0, fs = (Ts = Ds.d.length) < (ws = ss.d.length) ? Ts : ws; Qs < fs; ++Qs)
        if (Ds.d[Qs] !== ss.d[Qs]) return Ds.d[Qs] > ss.d[Qs] ^ Ds.s < 0 ? 1 : -1;
      return Ts === ws ? 0 : Ts > ws ^ Ds.s < 0 ? 1 : -1
    }, GD.decimalPlaces = GD.dp = function() {
      var ss = this,
        Qs = ss.d.length - 1,
        fs = 7 * (Qs - ss.e);
      if (Qs = ss.d[Qs])
        for (; Qs % 10 == 0; Qs /= 10) fs--;
      return fs < 0 ? 0 : fs
    }, GD.dividedBy = GD.div = function(ss) {
      return hD(this, new this.constructor(ss))
    }, GD.dividedToIntegerBy = GD.idiv = function(ss) {
      var Qs = this.constructor;
      return uD(hD(this, new Qs(ss), 0, 1), Qs.precision)
    }, GD.equals = GD.eq = function(ss) {
      return !this.cmp(ss)
    }, GD.exponent = function() {
      return LD(this)
    }, GD.greaterThan = GD.gt = function(ss) {
      return this.cmp(ss) > 0
    }, GD.greaterThanOrEqualTo = GD.gte = function(ss) {
      return this.cmp(ss) >= 0
    }, GD.isInteger = GD.isint = function() {
      return this.e > this.d.length - 2
    }, GD.isNegative = GD.isneg = function() {
      return this.s < 0
    }, GD.isPositive = GD.ispos = function() {
      return this.s > 0
    }, GD.isZero = function() {
      return 0 === this.s
    }, GD.lessThan = GD.lt = function(ss) {
      return this.cmp(ss) < 0
    }, GD.lessThanOrEqualTo = GD.lte = function(ss) {
      return this.cmp(ss) < 1
    }, GD.logarithm = GD.log = function(ss) {
      var Qs, fs = this,
        Ts = fs.constructor,
        ws = Ts.precision,
        Ds = ws + 5;
      if (void 0 === ss) ss = new Ts(10);
      else if ((ss = new Ts(ss)).s < 1 || ss.eq(UD)) throw Error(BD + "NaN");
      if (fs.s < 1) throw Error(BD + (fs.s ? "NaN" : "-Infinity"));
      return fs.eq(UD) ? new Ts(0) : (aD = !1, Qs = hD(JD(fs, Ds), JD(ss, Ds), Ds), aD = !0, uD(Qs, ws))
    }, GD.minus = GD.sub = function(ss) {
      var Qs = this;
      return ss = new Qs.constructor(ss), Qs.s == ss.s ? ID(Qs, ss) : jD(Qs, (ss.s = -ss.s, ss))
    }, GD.modulo = GD.mod = function(ss) {
      var Qs, fs = this,
        Ts = fs.constructor,
        ws = Ts.precision;
      if (!(ss = new Ts(ss)).s) throw Error(BD + "NaN");
      return fs.s ? (aD = !1, Qs = hD(fs, ss, 0, 1).times(ss), aD = !0, fs.minus(Qs)) : uD(new Ts(fs), ws)
    }, GD.naturalExponential = GD.exp = function() {
      return ZD(this)
    }, GD.naturalLogarithm = GD.ln = function() {
      return JD(this)
    }, GD.negated = GD.neg = function() {
      var ss = new this.constructor(this);
      return ss.s = -ss.s || 0, ss
    }, GD.plus = GD.add = function(ss) {
      var Qs = this;
      return ss = new Qs.constructor(ss), Qs.s == ss.s ? jD(Qs, ss) : ID(Qs, (ss.s = -ss.s, ss))
    }, GD.precision = GD.sd = function(ss) {
      var Qs, fs, Ts, ws = this;
      if (void 0 !== ss && ss !== !!ss && 1 !== ss && 0 !== ss) throw Error(OD + ss);
      if (Qs = LD(ws) + 1, fs = 7 * (Ts = ws.d.length - 1) + 1, Ts = ws.d[Ts]) {
        for (; Ts % 10 == 0; Ts /= 10) fs--;
        for (Ts = ws.d[0]; Ts >= 10; Ts /= 10) fs++
      }
      return ss && Qs > fs ? Qs : fs
    }, GD.squareRoot = GD.sqrt = function() {
      var ss, Qs, fs, Ts, ws, Ds, Ks, ls = this,
        Fs = ls.constructor;
      if (ls.s < 1) {
        if (!ls.s) return new Fs(0);
        throw Error(BD + "NaN")
      }
      for (ss = LD(ls), aD = !1, 0 == (ws = Math.sqrt(+ls)) || ws == 1 / 0 ? (((Qs = kD(ls.d)).length + ss) % 2 == 0 && (Qs += "0"), ws = Math.sqrt(Qs), ss = MD((ss + 1) / 2) - (ss < 0 || ss % 2), Ts = new Fs(Qs = ws == 1 / 0 ? "1e" + ss : (Qs = ws.toExponential()).slice(0, Qs.indexOf("e") + 1) + ss)) : Ts = new Fs(ws.toString()), ws = Ks = (fs = Fs.precision) + 3;;)
        if (Ts = (Ds = Ts).plus(hD(ls, Ds, Ks + 2)).times(.5), kD(Ds.d).slice(0, Ks) === (Qs = kD(Ts.d)).slice(0, Ks)) {
          if (Qs = Qs.slice(Ks - 3, Ks + 1), ws == Ks && "4999" == Qs) {
            if (uD(Ds, fs + 1, 0), Ds.times(Ds).eq(ls)) {
              Ts = Ds;
              break
            }
          } else if ("9999" != Qs) break;
          Ks += 4
        } return aD = !0, uD(Ts, fs)
    }, GD.times = GD.mul = function(ss) {
      var Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us = this,
        Hs = Us.constructor,
        as = Us.d,
        Bs = (ss = new Hs(ss)).d;
      if (!Us.s || !ss.s) return new Hs(0);
      for (ss.s *= Us.s, fs = Us.e + ss.e, (Fs = as.length) < (vs = Bs.length) && (Ds = as, as = Bs, Bs = Ds, Ks = Fs, Fs = vs, vs = Ks), Ds = [], Ts = Ks = Fs + vs; Ts--;) Ds.push(0);
      for (Ts = vs; --Ts >= 0;) {
        for (Qs = 0, ws = Fs + Ts; ws > Ts;) ls = Ds[ws] + Bs[Ts] * as[ws - Ts - 1] + Qs, Ds[ws--] = ls % nD | 0, Qs = ls / nD | 0;
        Ds[ws] = (Ds[ws] + Qs) % nD | 0
      }
      for (; !Ds[--Ks];) Ds.pop();
      return Qs ? ++fs : Ds.shift(), ss.d = Ds, ss.e = fs, aD ? uD(ss, Hs.precision) : ss
    }, GD.toDecimalPlaces = GD.todp = function(ss, Qs) {
      var fs = this,
        Ts = fs.constructor;
      return fs = new Ts(fs), void 0 === ss ? fs : (CD(ss, 0, HD), void 0 === Qs ? Qs = Ts.rounding : CD(Qs, 0, 8), uD(fs, ss + LD(fs) + 1, Qs))
    }, GD.toExponential = function(ss, Qs) {
      var fs, Ts = this,
        ws = Ts.constructor;
      return void 0 === ss ? fs = pD(Ts, !0) : (CD(ss, 0, HD), void 0 === Qs ? Qs = ws.rounding : CD(Qs, 0, 8), fs = pD(Ts = uD(new ws(Ts), ss + 1, Qs), !0, ss + 1)), fs
    }, GD.toFixed = function(ss, Qs) {
      var fs, Ts, ws = this,
        Ds = ws.constructor;
      return void 0 === ss ? pD(ws) : (CD(ss, 0, HD), void 0 === Qs ? Qs = Ds.rounding : CD(Qs, 0, 8), fs = pD((Ts = uD(new Ds(ws), ss + LD(ws) + 1, Qs)).abs(), !1, ss + LD(Ts) + 1), ws.isneg() && !ws.isZero() ? "-" + fs : fs)
    }, GD.toInteger = GD.toint = function() {
      var ss = this,
        Qs = ss.constructor;
      return uD(new Qs(ss), LD(ss) + 1, Qs.rounding)
    }, GD.toNumber = function() {
      return +this
    }, GD.toPower = GD.pow = function(ss) {
      var Qs, fs, Ts, ws, Ds, Ks, ls = this,
        Fs = ls.constructor,
        vs = +(ss = new Fs(ss));
      if (!ss.s) return new Fs(UD);
      if (!(ls = new Fs(ls)).s) {
        if (ss.s < 1) throw Error(BD + "Infinity");
        return ls
      }
      if (ls.eq(UD)) return ls;
      if (Ts = Fs.precision, ss.eq(UD)) return uD(ls, Ts);
      if (Ks = (Qs = ss.e) >= (fs = ss.d.length - 1), Ds = ls.s, Ks) {
        if ((fs = vs < 0 ? -vs : vs) <= ND) {
          for (ws = new Fs(UD), Qs = Math.ceil(Ts / 7 + 4), aD = !1; fs % 2 && xD((ws = ws.times(ls)).d, Qs), 0 !== (fs = MD(fs / 2));) xD((ls = ls.times(ls)).d, Qs);
          return aD = !0, ss.s < 0 ? new Fs(UD).div(ws) : uD(ws, Ts)
        }
      } else if (Ds < 0) throw Error(BD + "NaN");
      return Ds = Ds < 0 && 1 & ss.d[Math.max(Qs, fs)] ? -1 : 1, ls.s = 1, aD = !1, ws = ss.times(JD(ls, Ts + 12)), aD = !0, (ws = ZD(ws)).s = Ds, ws
    }, GD.toPrecision = function(ss, Qs) {
      var fs, Ts, ws = this,
        Ds = ws.constructor;
      return void 0 === ss ? Ts = pD(ws, (fs = LD(ws)) <= Ds.toExpNeg || fs >= Ds.toExpPos) : (CD(ss, 1, HD), void 0 === Qs ? Qs = Ds.rounding : CD(Qs, 0, 8), Ts = pD(ws = uD(new Ds(ws), ss, Qs), ss <= (fs = LD(ws)) || fs <= Ds.toExpNeg, ss)), Ts
    }, GD.toSignificantDigits = GD.tosd = function(ss, Qs) {
      var fs = this.constructor;
      return void 0 === ss ? (ss = fs.precision, Qs = fs.rounding) : (CD(ss, 1, HD), void 0 === Qs ? Qs = fs.rounding : CD(Qs, 0, 8)), uD(new fs(this), ss, Qs)
    }, GD.toString = GD.valueOf = GD.val = GD.toJSON = GD[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var ss = this,
        Qs = LD(ss),
        fs = ss.constructor;
      return pD(ss, Qs <= fs.toExpNeg || Qs >= fs.toExpPos)
    };
    var hD = function() {
      function ss(ss, Qs) {
        var fs, Ts = 0,
          ws = ss.length;
        for (ss = ss.slice(); ws--;) fs = ss[ws] * Qs + Ts, ss[ws] = fs % nD | 0, Ts = fs / nD | 0;
        return Ts && ss.unshift(Ts), ss
      }

      function Qs(ss, Qs, fs, Ts) {
        var ws, Ds;
        if (fs != Ts) Ds = fs > Ts ? 1 : -1;
        else
          for (ws = Ds = 0; ws < fs; ws++)
            if (ss[ws] != Qs[ws]) {
              Ds = ss[ws] > Qs[ws] ? 1 : -1;
              break
            } return Ds
      }

      function fs(ss, Qs, fs) {
        for (var Ts = 0; fs--;) ss[fs] -= Ts, Ts = ss[fs] < Qs[fs] ? 1 : 0, ss[fs] = Ts * nD + ss[fs] - Qs[fs];
        for (; !ss[0] && ss.length > 1;) ss.shift()
      }
      return function(Ts, ws, Ds, Ks) {
        var ls, Fs, vs, Us, Hs, as, Bs, Os, As, Ms, ys, es, ns, Ns, cs, Gs, Cs, ks, hs = Ts.constructor,
          Zs = Ts.s == ws.s ? 1 : -1,
          Ls = Ts.d,
          ds = ws.d;
        if (!Ts.s) return new hs(Ts);
        if (!ws.s) throw Error(BD + "Division by zero");
        for (Fs = Ts.e - ws.e, Cs = ds.length, cs = Ls.length, Os = (Bs = new hs(Zs)).d = [], vs = 0; ds[vs] == (Ls[vs] || 0);) ++vs;
        if (ds[vs] > (Ls[vs] || 0) && --Fs, (es = null == Ds ? Ds = hs.precision : Ks ? Ds + (LD(Ts) - LD(ws)) + 1 : Ds) < 0) return new hs(0);
        if (es = es / 7 + 2 | 0, vs = 0, 1 == Cs)
          for (Us = 0, ds = ds[0], es++;
            (vs < cs || Us) && es--; vs++) ns = Us * nD + (Ls[vs] || 0), Os[vs] = ns / ds | 0, Us = ns % ds | 0;
        else {
          for ((Us = nD / (ds[0] + 1) | 0) > 1 && (ds = ss(ds, Us), Ls = ss(Ls, Us), Cs = ds.length, cs = Ls.length), Ns = Cs, Ms = (As = Ls.slice(0, Cs)).length; Ms < Cs;) As[Ms++] = 0;
          (ks = ds.slice()).unshift(0), Gs = ds[0], ds[1] >= nD / 2 && ++Gs;
          do {
            Us = 0, (ls = Qs(ds, As, Cs, Ms)) < 0 ? (ys = As[0], Cs != Ms && (ys = ys * nD + (As[1] || 0)), (Us = ys / Gs | 0) > 1 ? (Us >= nD && (Us = nD - 1), 1 == (ls = Qs(Hs = ss(ds, Us), As, as = Hs.length, Ms = As.length)) && (Us--, fs(Hs, Cs < as ? ks : ds, as))) : (0 == Us && (ls = Us = 1), Hs = ds.slice()), (as = Hs.length) < Ms && Hs.unshift(0), fs(As, Hs, Ms), -1 == ls && (ls = Qs(ds, As, Cs, Ms = As.length)) < 1 && (Us++, fs(As, Cs < Ms ? ks : ds, Ms)), Ms = As.length) : 0 === ls && (Us++, As = [0]), Os[vs++] = Us, ls && As[0] ? As[Ms++] = Ls[Ns] || 0 : (As = [Ls[Ns]], Ms = 1)
          } while ((Ns++ < cs || void 0 !== As[0]) && es--)
        }
        return Os[0] || Os.shift(), Bs.e = Fs, uD(Bs, Ks ? Ds + LD(Bs) + 1 : Ds)
      }
    }();

    function ZD(ss, Qs) {
      var fs, Ts, ws, Ds, Ks, ls = 0,
        Fs = 0,
        vs = ss.constructor,
        Us = vs.precision;
      if (LD(ss) > 16) throw Error(AD + LD(ss));
      if (!ss.s) return new vs(UD);
      for (null == Qs ? (aD = !1, Ks = Us) : Ks = Qs, Ds = new vs(.03125); ss.abs().gte(.1);) ss = ss.times(Ds), Fs += 5;
      for (Ks += Math.log(yD(2, Fs)) / Math.LN10 * 2 + 5 | 0, fs = Ts = ws = new vs(UD), vs.precision = Ks;;) {
        if (Ts = uD(Ts.times(ss), Ks), fs = fs.times(++ls), kD((Ds = ws.plus(hD(Ts, fs, Ks))).d).slice(0, Ks) === kD(ws.d).slice(0, Ks)) {
          for (; Fs--;) ws = uD(ws.times(ws), Ks);
          return vs.precision = Us, null == Qs ? (aD = !0, uD(ws, Us)) : ws
        }
        ws = Ds
      }
    }

    function LD(ss) {
      for (var Qs = 7 * ss.e, fs = ss.d[0]; fs >= 10; fs /= 10) Qs++;
      return Qs
    }

    function dD(ss, Qs, fs) {
      if (Qs > ss.LN10.sd()) throw aD = !0, fs && (ss.precision = fs), Error(BD + "LN10 precision limit exceeded");
      return uD(new ss(ss.LN10), Qs)
    }

    function tD(ss) {
      for (var Qs = ""; ss--;) Qs += "0";
      return Qs
    }

    function JD(ss, Qs) {
      var fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us, Hs = 1,
        as = ss,
        Bs = as.d,
        Os = as.constructor,
        As = Os.precision;
      if (as.s < 1) throw Error(BD + (as.s ? "NaN" : "-Infinity"));
      if (as.eq(UD)) return new Os(0);
      if (null == Qs ? (aD = !1, vs = As) : vs = Qs, as.eq(10)) return null == Qs && (aD = !0), dD(Os, vs);
      if (vs += 10, Os.precision = vs, Ts = (fs = kD(Bs)).charAt(0), Ds = LD(as), !(Math.abs(Ds) < 15e14)) return Fs = dD(Os, vs + 2, As).times(Ds + ""), as = JD(new Os(Ts + "." + fs.slice(1)), vs - 10).plus(Fs), Os.precision = As, null == Qs ? (aD = !0, uD(as, As)) : as;
      for (; Ts < 7 && 1 != Ts || 1 == Ts && fs.charAt(1) > 3;) Ts = (fs = kD((as = as.times(ss)).d)).charAt(0), Hs++;
      for (Ds = LD(as), Ts > 1 ? (as = new Os("0." + fs), Ds++) : as = new Os(Ts + "." + fs.slice(1)), ls = Ks = as = hD(as.minus(UD), as.plus(UD), vs), Us = uD(as.times(as), vs), ws = 3;;) {
        if (Ks = uD(Ks.times(Us), vs), kD((Fs = ls.plus(hD(Ks, new Os(ws), vs))).d).slice(0, vs) === kD(ls.d).slice(0, vs)) return ls = ls.times(2), 0 !== Ds && (ls = ls.plus(dD(Os, vs + 2, As).times(Ds + ""))), ls = hD(ls, new Os(Hs), vs), Os.precision = As, null == Qs ? (aD = !0, uD(ls, As)) : ls;
        ls = Fs, ws += 2
      }
    }

    function rD(ss, Qs) {
      var fs, Ts, ws;
      for ((fs = Qs.indexOf(".")) > -1 && (Qs = Qs.replace(".", "")), (Ts = Qs.search(/e/i)) > 0 ? (fs < 0 && (fs = Ts), fs += +Qs.slice(Ts + 1), Qs = Qs.substring(0, Ts)) : fs < 0 && (fs = Qs.length), Ts = 0; 48 === Qs.charCodeAt(Ts);) ++Ts;
      for (ws = Qs.length; 48 === Qs.charCodeAt(ws - 1);) --ws;
      if (Qs = Qs.slice(Ts, ws)) {
        if (ws -= Ts, fs = fs - Ts - 1, ss.e = MD(fs / 7), ss.d = [], Ts = (fs + 1) % 7, fs < 0 && (Ts += 7), Ts < ws) {
          for (Ts && ss.d.push(+Qs.slice(0, Ts)), ws -= 7; Ts < ws;) ss.d.push(+Qs.slice(Ts, Ts += 7));
          Ts = 7 - (Qs = Qs.slice(Ts)).length
        } else Ts -= ws;
        for (; Ts--;) Qs += "0";
        if (ss.d.push(+Qs), aD && (ss.e > cD || ss.e < -cD)) throw Error(AD + fs)
      } else ss.s = 0, ss.e = 0, ss.d = [0];
      return ss
    }

    function uD(ss, Qs, fs) {
      var Ts, ws, Ds, Ks, ls, Fs, vs, Us, Hs = ss.d;
      for (Ks = 1, Ds = Hs[0]; Ds >= 10; Ds /= 10) Ks++;
      if ((Ts = Qs - Ks) < 0) Ts += 7, ws = Qs, vs = Hs[Us = 0];
      else {
        if ((Us = Math.ceil((Ts + 1) / 7)) >= (Ds = Hs.length)) return ss;
        for (vs = Ds = Hs[Us], Ks = 1; Ds >= 10; Ds /= 10) Ks++;
        ws = (Ts %= 7) - 7 + Ks
      }
      if (void 0 !== fs && (ls = vs / (Ds = yD(10, Ks - ws - 1)) % 10 | 0, Fs = Qs < 0 || void 0 !== Hs[Us + 1] || vs % Ds, Fs = fs < 4 ? (ls || Fs) && (0 == fs || fs == (ss.s < 0 ? 3 : 2)) : ls > 5 || 5 == ls && (4 == fs || Fs || 6 == fs && (Ts > 0 ? ws > 0 ? vs / yD(10, Ks - ws) : 0 : Hs[Us - 1]) % 10 & 1 || fs == (ss.s < 0 ? 8 : 7))), Qs < 1 || !Hs[0]) return Fs ? (Ds = LD(ss), Hs.length = 1, Qs = Qs - Ds - 1, Hs[0] = yD(10, (7 - Qs % 7) % 7), ss.e = MD(-Qs / 7) || 0) : (Hs.length = 1, Hs[0] = ss.e = ss.s = 0), ss;
      if (0 == Ts ? (Hs.length = Us, Ds = 1, Us--) : (Hs.length = Us + 1, Ds = yD(10, 7 - Ts), Hs[Us] = ws > 0 ? (vs / yD(10, Ks - ws) % yD(10, ws) | 0) * Ds : 0), Fs)
        for (;;) {
          if (0 == Us) {
            (Hs[0] += Ds) == nD && (Hs[0] = 1, ++ss.e);
            break
          }
          if (Hs[Us] += Ds, Hs[Us] != nD) break;
          Hs[Us--] = 0, Ds = 1
        }
      for (Ts = Hs.length; 0 === Hs[--Ts];) Hs.pop();
      if (aD && (ss.e > cD || ss.e < -cD)) throw Error(AD + LD(ss));
      return ss
    }

    function ID(ss, Qs) {
      var fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us, Hs, as = ss.constructor,
        Bs = as.precision;
      if (!ss.s || !Qs.s) return Qs.s ? Qs.s = -Qs.s : Qs = new as(ss), aD ? uD(Qs, Bs) : Qs;
      if (Fs = ss.d, Hs = Qs.d, Ts = Qs.e, vs = ss.e, Fs = Fs.slice(), Ks = vs - Ts) {
        for ((Us = Ks < 0) ? (fs = Fs, Ks = -Ks, ls = Hs.length) : (fs = Hs, Ts = vs, ls = Fs.length), Ks > (ws = Math.max(Math.ceil(Bs / 7), ls) + 2) && (Ks = ws, fs.length = 1), fs.reverse(), ws = Ks; ws--;) fs.push(0);
        fs.reverse()
      } else {
        for ((Us = (ws = Fs.length) < (ls = Hs.length)) && (ls = ws), ws = 0; ws < ls; ws++)
          if (Fs[ws] != Hs[ws]) {
            Us = Fs[ws] < Hs[ws];
            break
          } Ks = 0
      }
      for (Us && (fs = Fs, Fs = Hs, Hs = fs, Qs.s = -Qs.s), ls = Fs.length, ws = Hs.length - ls; ws > 0; --ws) Fs[ls++] = 0;
      for (ws = Hs.length; ws > Ks;) {
        if (Fs[--ws] < Hs[ws]) {
          for (Ds = ws; Ds && 0 === Fs[--Ds];) Fs[Ds] = nD - 1;
          --Fs[Ds], Fs[ws] += nD
        }
        Fs[ws] -= Hs[ws]
      }
      for (; 0 === Fs[--ls];) Fs.pop();
      for (; 0 === Fs[0]; Fs.shift()) --Ts;
      return Fs[0] ? (Qs.d = Fs, Qs.e = Ts, aD ? uD(Qs, Bs) : Qs) : new as(0)
    }

    function pD(ss, Qs, fs) {
      var Ts, ws = LD(ss),
        Ds = kD(ss.d),
        Ks = Ds.length;
      return Qs ? (fs && (Ts = fs - Ks) > 0 ? Ds = Ds.charAt(0) + "." + Ds.slice(1) + tD(Ts) : Ks > 1 && (Ds = Ds.charAt(0) + "." + Ds.slice(1)), Ds = Ds + (ws < 0 ? "e" : "e+") + ws) : ws < 0 ? (Ds = "0." + tD(-ws - 1) + Ds, fs && (Ts = fs - Ks) > 0 && (Ds += tD(Ts))) : ws >= Ks ? (Ds += tD(ws + 1 - Ks), fs && (Ts = fs - ws - 1) > 0 && (Ds = Ds + "." + tD(Ts))) : ((Ts = ws + 1) < Ks && (Ds = Ds.slice(0, Ts) + "." + Ds.slice(Ts)), fs && (Ts = fs - Ks) > 0 && (ws + 1 === Ks && (Ds += "."), Ds += tD(Ts))), ss.s < 0 ? "-" + Ds : Ds
    }

    function xD(ss, Qs) {
      if (ss.length > Qs) return ss.length = Qs, !0
    }

    function qD(ss) {
      if (!ss || "object" !== typeof ss) throw Error(BD + "Object expected");
      var Qs, fs, Ts, ws = ["precision", 1, HD, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (Qs = 0; Qs < ws.length; Qs += 3)
        if (void 0 !== (Ts = ss[fs = ws[Qs]])) {
          if (!(MD(Ts) === Ts && Ts >= ws[Qs + 1] && Ts <= ws[Qs + 2])) throw Error(OD + fs + ": " + Ts);
          this[fs] = Ts
        } if (void 0 !== (Ts = ss[fs = "LN10"])) {
        if (Ts != Math.LN10) throw Error(OD + fs + ": " + Ts);
        this[fs] = new this(Ts)
      }
      return this
    }
    var mD = function ss(Qs) {
      var fs, Ts, ws;

      function Ds(ss) {
        var Qs = this;
        if (!(Qs instanceof Ds)) return new Ds(ss);
        if (Qs.constructor = Ds, ss instanceof Ds) return Qs.s = ss.s, Qs.e = ss.e, void(Qs.d = (ss = ss.d) ? ss.slice() : ss);
        if ("number" === typeof ss) {
          if (0 * ss !== 0) throw Error(OD + ss);
          if (ss > 0) Qs.s = 1;
          else {
            if (!(ss < 0)) return Qs.s = 0, Qs.e = 0, void(Qs.d = [0]);
            ss = -ss, Qs.s = -1
          }
          return ss === ~~ss && ss < 1e7 ? (Qs.e = 0, void(Qs.d = [ss])) : rD(Qs, ss.toString())
        }
        if ("string" !== typeof ss) throw Error(OD + ss);
        if (45 === ss.charCodeAt(0) ? (ss = ss.slice(1), Qs.s = -1) : Qs.s = 1, !eD.test(ss)) throw Error(OD + ss);
        rD(Qs, ss)
      }
      if (Ds.prototype = GD, Ds.ROUND_UP = 0, Ds.ROUND_DOWN = 1, Ds.ROUND_CEIL = 2, Ds.ROUND_FLOOR = 3, Ds.ROUND_HALF_UP = 4, Ds.ROUND_HALF_DOWN = 5, Ds.ROUND_HALF_EVEN = 6, Ds.ROUND_HALF_CEIL = 7, Ds.ROUND_HALF_FLOOR = 8, Ds.clone = ss, Ds.config = Ds.set = qD, void 0 === Qs && (Qs = {}), Qs)
        for (ws = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], fs = 0; fs < ws.length;) Qs.hasOwnProperty(Ts = ws[fs++]) || (Qs[Ts] = this[Ts]);
      return Ds.config(Qs), Ds
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    UD = new mD(1);
    var iD;
    ! function(ss) {
      ss.AED = "aed", ss.AFN = "afn", ss.ALL = "all", ss.AMD = "amd", ss.ANG = "ang", ss.AOA = "aoa", ss.ARS = "ars", ss.AUD = "aud", ss.AWG = "awg", ss.AZN = "azn", ss.BAM = "bam", ss.BBD = "bbd", ss.BDT = "bdt", ss.BGN = "bgn", ss.BHD = "bhd", ss.BIF = "bif", ss.BMD = "bmd", ss.BND = "bnd", ss.BOB = "bob", ss.BOV = "bov", ss.BRL = "brl", ss.BSD = "bsd", ss.BTN = "btn", ss.BWP = "bwp", ss.BYN = "byn", ss.BYR = "byr", ss.BZD = "bzd", ss.CAD = "cad", ss.CDF = "cdf", ss.CHE = "che", ss.CHF = "chf", ss.CHW = "chw", ss.CLF = "clf", ss.CLP = "clp", ss.CNY = "cny", ss.COP = "cop", ss.COU = "cou", ss.CRC = "crc", ss.CUC = "cuc", ss.CUP = "cup", ss.CVE = "cve", ss.CZK = "czk", ss.DJF = "djf", ss.DKK = "dkk", ss.DOP = "dop", ss.DZD = "dzd", ss.EGP = "egp", ss.ERN = "ern", ss.ETB = "etb", ss.EUR = "eur", ss.FJD = "fjd", ss.FKP = "fkp", ss.GBP = "gbp", ss.GEL = "gel", ss.GHS = "ghs", ss.GIP = "gip", ss.GMD = "gmd", ss.GNF = "gnf", ss.GTQ = "gtq", ss.GYD = "gyd", ss.HKD = "hkd", ss.HNL = "hnl", ss.HRK = "hrk", ss.HTG = "htg", ss.HUF = "huf", ss.IDR = "idr", ss.ILS = "ils", ss.INR = "inr", ss.IQD = "iqd", ss.IRR = "irr", ss.ISK = "isk", ss.JMD = "jmd", ss.JOD = "jod", ss.JPY = "jpy", ss.KES = "kes", ss.KGS = "kgs", ss.KHR = "khr", ss.KMF = "kmf", ss.KPW = "kpw", ss.KRW = "krw", ss.KWD = "kwd", ss.KYD = "kyd", ss.KZT = "kzt", ss.LAK = "lak", ss.LBP = "lbp", ss.LKR = "lkr", ss.LRD = "lrd", ss.LSL = "lsl", ss.LTL = "ltl", ss.LVL = "lvl", ss.LYD = "lyd", ss.MAD = "mad", ss.MDL = "mdl", ss.MGA = "mga", ss.MKD = "mkd", ss.MMK = "mmk", ss.MNT = "mnt", ss.MOP = "mop", ss.MRO = "mro", ss.MUR = "mur", ss.MVR = "mvr", ss.MWK = "mwk", ss.MXN = "mxn", ss.MXV = "mxv", ss.MYR = "myr", ss.MZN = "mzn", ss.NAD = "nad", ss.NGN = "ngn", ss.NIO = "nio", ss.NOK = "nok", ss.NPR = "npr", ss.NZD = "nzd", ss.OMR = "omr", ss.PAB = "pab", ss.PEN = "pen", ss.PGK = "pgk", ss.PHP = "php", ss.PKR = "pkr", ss.PLN = "pln", ss.PYG = "pyg", ss.QAR = "qar", ss.RON = "ron", ss.RSD = "rsd", ss.RUB = "rub", ss.RWF = "rwf", ss.SAR = "sar", ss.SBD = "sbd", ss.SCR = "scr", ss.SDG = "sdg", ss.SEK = "sek", ss.SGD = "sgd", ss.SHP = "shp", ss.SLL = "sll", ss.SOS = "sos", ss.SRD = "srd", ss.SSP = "ssp", ss.STD = "std", ss.SVC = "svc", ss.SYP = "syp", ss.SZL = "szl", ss.THB = "thb", ss.TJS = "tjs", ss.TMT = "tmt", ss.TND = "tnd", ss.TOP = "top", ss.TRY = "try", ss.TTD = "ttd", ss.TWD = "twd", ss.TZS = "tzs", ss.UAH = "uah", ss.UGX = "ugx", ss.USD = "usd", ss.USN = "usn", ss.USS = "uss", ss.UYI = "uyi", ss.UYU = "uyu", ss.UZS = "uzs", ss.VEF = "vef", ss.VND = "vnd", ss.VUV = "vuv", ss.WST = "wst", ss.XAF = "xaf", ss.XAG = "xag", ss.XAU = "xau", ss.XBA = "xba", ss.XBB = "xbb", ss.XBC = "xbc", ss.XBD = "xbd", ss.XCD = "xcd", ss.XDR = "xdr", ss.XFU = "xfu", ss.XOF = "xof", ss.XPD = "xpd", ss.XPF = "xpf", ss.XPT = "xpt", ss.XSU = "xsu", ss.XTS = "xts", ss.XUA = "xua", ss.YER = "yer", ss.ZAR = "zar", ss.ZMW = "zmw", ss.ZWL = "zwl"
    }(iD || (iD = {}));
    iD.AED, iD.AFN, iD.ALL, iD.AMD, iD.ANG, iD.AOA, iD.ARS, iD.AUD, iD.AWG, iD.AZN, iD.BAM, iD.BBD, iD.BDT, iD.BGN, iD.BHD, iD.BIF, iD.BMD, iD.BND, iD.BOB, iD.BOV, iD.BRL, iD.BSD, iD.BTN, iD.BWP, iD.BYR, iD.BYN, iD.BZD, iD.CAD, iD.CDF, iD.CHE, iD.CHF, iD.CHW, iD.CLF, iD.CLP, iD.CNY, iD.COP, iD.COU, iD.CRC, iD.CUC, iD.CUP, iD.CVE, iD.CZK, iD.DJF, iD.DKK, iD.DOP, iD.DZD, iD.EGP, iD.ERN, iD.ETB, iD.EUR, iD.FJD, iD.FKP, iD.GBP, iD.GEL, iD.GHS, iD.GIP, iD.GMD, iD.GNF, iD.GTQ, iD.GYD, iD.HKD, iD.HNL, iD.HRK, iD.HTG, iD.HUF, iD.IDR, iD.ILS, iD.INR, iD.IQD, iD.IRR, iD.ISK, iD.JMD, iD.JOD, iD.JPY, iD.KES, iD.KGS, iD.KHR, iD.KMF, iD.KPW, iD.KRW, iD.KWD, iD.KYD, iD.KZT, iD.LAK, iD.LBP, iD.LKR, iD.LRD, iD.LSL, iD.LTL, iD.LVL, iD.LYD, iD.MAD, iD.MDL, iD.MGA, iD.MKD, iD.MMK, iD.MNT, iD.MOP, iD.MRO, iD.MUR, iD.MVR, iD.MWK, iD.MXN, iD.MXV, iD.MYR, iD.MZN, iD.NAD, iD.NGN, iD.NIO, iD.NOK, iD.NPR, iD.NZD, iD.OMR, iD.PAB, iD.PEN, iD.PGK, iD.PHP, iD.PKR, iD.PLN, iD.PYG, iD.QAR, iD.RON, iD.RSD, iD.RUB, iD.RWF, iD.SAR, iD.SBD, iD.SCR, iD.SDG, iD.SEK, iD.SGD, iD.SHP, iD.SLL, iD.SOS, iD.SRD, iD.SSP, iD.STD, iD.SVC, iD.SYP, iD.SZL, iD.THB, iD.TJS, iD.TMT, iD.TND, iD.TOP, iD.TRY, iD.TTD, iD.TWD, iD.TZS, iD.UAH, iD.UGX, iD.USD, iD.USN, iD.USS, iD.UYI, iD.UYU, iD.UZS, iD.VEF, iD.VND, iD.VUV, iD.WST, iD.XAF, iD.XAG, iD.XAU, iD.XBA, iD.XBB, iD.XBC, iD.XBD, iD.XCD, iD.XDR, iD.XFU, iD.XOF, iD.XPD, iD.XPF, iD.XPT, iD.XSU, iD.XTS, iD.XUA, iD.YER, iD.ZAR, iD.ZMW, iD.ZWL;
    var VD = {
      exports: {}
    };
    ! function(ss, Qs) {
      var fs = "__lodash_hash_undefined__",
        Ts = 9007199254740991,
        Ds = "[object Arguments]",
        Ks = "[object Array]",
        ls = "[object Boolean]",
        Fs = "[object Date]",
        vs = "[object Error]",
        Us = "[object Function]",
        Hs = "[object Map]",
        as = "[object Number]",
        Bs = "[object Object]",
        Os = "[object Promise]",
        As = "[object RegExp]",
        Ms = "[object Set]",
        ys = "[object String]",
        es = "[object Symbol]",
        ns = "[object WeakMap]",
        Ns = "[object ArrayBuffer]",
        cs = "[object DataView]",
        Gs = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        Cs = /^\w*$/,
        ks = /^\./,
        hs = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        Zs = /\\(\\)?/g,
        Ls = /^\[object .+?Constructor\]$/,
        ds = /^(?:0|[1-9]\d*)$/,
        ts = {};
      ts["[object Float32Array]"] = ts["[object Float64Array]"] = ts["[object Int8Array]"] = ts["[object Int16Array]"] = ts["[object Int32Array]"] = ts["[object Uint8Array]"] = ts["[object Uint8ClampedArray]"] = ts["[object Uint16Array]"] = ts["[object Uint32Array]"] = !0, ts[Ds] = ts[Ks] = ts[Ns] = ts[ls] = ts[cs] = ts[Fs] = ts[vs] = ts[Us] = ts[Hs] = ts[as] = ts[Bs] = ts[As] = ts[Ms] = ts[ys] = ts[ns] = !1;
      var rs = "object" == typeof ws && ws && ws.Object === Object && ws,
        us = "object" == typeof self && self && self.Object === Object && self,
        Is = rs || us || Function("return this")(),
        ps = Qs && !Qs.nodeType && Qs,
        xs = ps && ss && !ss.nodeType && ss,
        qs = xs && xs.exports === ps && rs.process,
        ms = function() {
          try {
            return qs && qs.binding("util")
          } catch (ss) {}
        }(),
        is = ms && ms.isTypedArray;

      function Vs(ss, Qs) {
        for (var fs = -1, Ts = ss ? ss.length : 0; ++fs < Ts && !1 !== Qs(ss[fs], fs, ss););
        return ss
      }

      function Es(ss, Qs) {
        for (var fs = -1, Ts = ss ? ss.length : 0; ++fs < Ts;)
          if (Qs(ss[fs], fs, ss)) return !0;
        return !1
      }

      function zs(ss) {
        var Qs = !1;
        if (null != ss && "function" != typeof ss.toString) try {
          Qs = !!(ss + "")
        } catch (fs) {}
        return Qs
      }

      function Ys(ss) {
        var Qs = -1,
          fs = Array(ss.size);
        return ss.forEach((function(ss, Ts) {
          fs[++Qs] = [Ts, ss]
        })), fs
      }

      function gs(ss, Qs) {
        return function(fs) {
          return ss(Qs(fs))
        }
      }

      function bs(ss) {
        var Qs = -1,
          fs = Array(ss.size);
        return ss.forEach((function(ss) {
          fs[++Qs] = ss
        })), fs
      }
      var Ws = Array.prototype,
        Xs = Function.prototype,
        Rs = Object.prototype,
        Ps = Is["__core-js_shared__"],
        os = function() {
          var ss = /[^.]+$/.exec(Ps && Ps.keys && Ps.keys.IE_PROTO || "");
          return ss ? "Symbol(src)_1." + ss : ""
        }(),
        Ss = Xs.toString,
        sQ = Rs.hasOwnProperty,
        QQ = Rs.toString,
        fQ = RegExp("^" + Ss.call(sQ).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        TQ = Is.Symbol,
        wQ = Is.Uint8Array,
        DQ = gs(Object.getPrototypeOf, Object),
        KQ = Object.create,
        lQ = Rs.propertyIsEnumerable,
        FQ = Ws.splice,
        vQ = gs(Object.keys, Object),
        UQ = YQ(Is, "DataView"),
        HQ = YQ(Is, "Map"),
        aQ = YQ(Is, "Promise"),
        BQ = YQ(Is, "Set"),
        OQ = YQ(Is, "WeakMap"),
        AQ = YQ(Object, "create"),
        MQ = SQ(UQ),
        yQ = SQ(HQ),
        eQ = SQ(aQ),
        nQ = SQ(BQ),
        NQ = SQ(OQ),
        cQ = TQ ? TQ.prototype : void 0,
        GQ = cQ ? cQ.valueOf : void 0,
        jQ = cQ ? cQ.toString : void 0;

      function CQ(ss) {
        var Qs = -1,
          fs = ss ? ss.length : 0;
        for (this.clear(); ++Qs < fs;) {
          var Ts = ss[Qs];
          this.set(Ts[0], Ts[1])
        }
      }

      function kQ(ss) {
        var Qs = -1,
          fs = ss ? ss.length : 0;
        for (this.clear(); ++Qs < fs;) {
          var Ts = ss[Qs];
          this.set(Ts[0], Ts[1])
        }
      }

      function hQ(ss) {
        var Qs = -1,
          fs = ss ? ss.length : 0;
        for (this.clear(); ++Qs < fs;) {
          var Ts = ss[Qs];
          this.set(Ts[0], Ts[1])
        }
      }

      function ZQ(ss) {
        var Qs = -1,
          fs = ss ? ss.length : 0;
        for (this.__data__ = new hQ; ++Qs < fs;) this.add(ss[Qs])
      }

      function LQ(ss) {
        this.__data__ = new kQ(ss)
      }

      function dQ(ss, Qs) {
        var fs = Tf(ss) || ff(ss) ? function(ss, Qs) {
            for (var fs = -1, Ts = Array(ss); ++fs < ss;) Ts[fs] = Qs(fs);
            return Ts
          }(ss.length, String) : [],
          Ts = fs.length,
          ws = !!Ts;
        for (var Ds in ss) !Qs && !sQ.call(ss, Ds) || ws && ("length" == Ds || bQ(Ds, Ts)) || fs.push(Ds);
        return fs
      }

      function tQ(ss, Qs) {
        for (var fs = ss.length; fs--;)
          if (Qf(ss[fs][0], Qs)) return fs;
        return -1
      }
      CQ.prototype.clear = function() {
        this.__data__ = AQ ? AQ(null) : {}
      }, CQ.prototype.delete = function(ss) {
        return this.has(ss) && delete this.__data__[ss]
      }, CQ.prototype.get = function(ss) {
        var Qs = this.__data__;
        if (AQ) {
          var Ts = Qs[ss];
          return Ts === fs ? void 0 : Ts
        }
        return sQ.call(Qs, ss) ? Qs[ss] : void 0
      }, CQ.prototype.has = function(ss) {
        var Qs = this.__data__;
        return AQ ? void 0 !== Qs[ss] : sQ.call(Qs, ss)
      }, CQ.prototype.set = function(ss, Qs) {
        return this.__data__[ss] = AQ && void 0 === Qs ? fs : Qs, this
      }, kQ.prototype.clear = function() {
        this.__data__ = []
      }, kQ.prototype.delete = function(ss) {
        var Qs = this.__data__,
          fs = tQ(Qs, ss);
        return !(fs < 0) && (fs == Qs.length - 1 ? Qs.pop() : FQ.call(Qs, fs, 1), !0)
      }, kQ.prototype.get = function(ss) {
        var Qs = this.__data__,
          fs = tQ(Qs, ss);
        return fs < 0 ? void 0 : Qs[fs][1]
      }, kQ.prototype.has = function(ss) {
        return tQ(this.__data__, ss) > -1
      }, kQ.prototype.set = function(ss, Qs) {
        var fs = this.__data__,
          Ts = tQ(fs, ss);
        return Ts < 0 ? fs.push([ss, Qs]) : fs[Ts][1] = Qs, this
      }, hQ.prototype.clear = function() {
        this.__data__ = {
          hash: new CQ,
          map: new(HQ || kQ),
          string: new CQ
        }
      }, hQ.prototype.delete = function(ss) {
        return zQ(this, ss).delete(ss)
      }, hQ.prototype.get = function(ss) {
        return zQ(this, ss).get(ss)
      }, hQ.prototype.has = function(ss) {
        return zQ(this, ss).has(ss)
      }, hQ.prototype.set = function(ss, Qs) {
        return zQ(this, ss).set(ss, Qs), this
      }, ZQ.prototype.add = ZQ.prototype.push = function(ss) {
        return this.__data__.set(ss, fs), this
      }, ZQ.prototype.has = function(ss) {
        return this.__data__.has(ss)
      }, LQ.prototype.clear = function() {
        this.__data__ = new kQ
      }, LQ.prototype.delete = function(ss) {
        return this.__data__.delete(ss)
      }, LQ.prototype.get = function(ss) {
        return this.__data__.get(ss)
      }, LQ.prototype.has = function(ss) {
        return this.__data__.has(ss)
      }, LQ.prototype.set = function(ss, Qs) {
        var fs = this.__data__;
        if (fs instanceof kQ) {
          var Ts = fs.__data__;
          if (!HQ || Ts.length < 199) return Ts.push([ss, Qs]), this;
          fs = this.__data__ = new hQ(Ts)
        }
        return fs.set(ss, Qs), this
      };
      var JQ, rQ = function(ss, Qs, fs) {
        for (var Ts = -1, ws = Object(ss), Ds = fs(ss), Ks = Ds.length; Ks--;) {
          var ls = Ds[JQ ? Ks : ++Ts];
          if (!1 === Qs(ws[ls], ls, ws)) break
        }
        return ss
      };

      function uQ(ss, Qs) {
        return ss && rQ(ss, Qs, af)
      }

      function IQ(ss, Qs) {
        for (var fs = 0, Ts = (Qs = WQ(Qs, ss) ? [Qs] : VQ(Qs)).length; null != ss && fs < Ts;) ss = ss[oQ(Qs[fs++])];
        return fs && fs == Ts ? ss : void 0
      }

      function pQ(ss, Qs) {
        return null != ss && Qs in Object(ss)
      }

      function xQ(ss, Qs, fs, Ts, ws) {
        return ss === Qs || (null == ss || null == Qs || !lf(ss) && !Ff(Qs) ? ss !== ss && Qs !== Qs : function(ss, Qs, fs, Ts, ws, Us) {
          var Os = Tf(ss),
            ns = Tf(Qs),
            Gs = Ks,
            Cs = Ks;
          Os || (Gs = (Gs = gQ(ss)) == Ds ? Bs : Gs);
          ns || (Cs = (Cs = gQ(Qs)) == Ds ? Bs : Cs);
          var ks = Gs == Bs && !zs(ss),
            hs = Cs == Bs && !zs(Qs),
            Zs = Gs == Cs;
          if (Zs && !ks) return Us || (Us = new LQ), Os || Hf(ss) ? EQ(ss, Qs, fs, Ts, ws, Us) : function(ss, Qs, fs, Ts, ws, Ds, Ks) {
            switch (fs) {
              case cs:
                if (ss.byteLength != Qs.byteLength || ss.byteOffset != Qs.byteOffset) return !1;
                ss = ss.buffer, Qs = Qs.buffer;
              case Ns:
                return !(ss.byteLength != Qs.byteLength || !Ts(new wQ(ss), new wQ(Qs)));
              case ls:
              case Fs:
              case as:
                return Qf(+ss, +Qs);
              case vs:
                return ss.name == Qs.name && ss.message == Qs.message;
              case As:
              case ys:
                return ss == Qs + "";
              case Hs:
                var Us = Ys;
              case Ms:
                var Bs = 2 & Ds;
                if (Us || (Us = bs), ss.size != Qs.size && !Bs) return !1;
                var Os = Ks.get(ss);
                if (Os) return Os == Qs;
                Ds |= 1, Ks.set(ss, Qs);
                var ns = EQ(Us(ss), Us(Qs), Ts, ws, Ds, Ks);
                return Ks.delete(ss), ns;
              case es:
                if (GQ) return GQ.call(ss) == GQ.call(Qs)
            }
            return !1
          }(ss, Qs, Gs, fs, Ts, ws, Us);
          if (!(2 & ws)) {
            var Ls = ks && sQ.call(ss, "__wrapped__"),
              ds = hs && sQ.call(Qs, "__wrapped__");
            if (Ls || ds) {
              var ts = Ls ? ss.value() : ss,
                rs = ds ? Qs.value() : Qs;
              return Us || (Us = new LQ), fs(ts, rs, Ts, ws, Us)
            }
          }
          if (!Zs) return !1;
          return Us || (Us = new LQ),
            function(ss, Qs, fs, Ts, ws, Ds) {
              var Ks = 2 & ws,
                ls = af(ss),
                Fs = ls.length,
                vs = af(Qs),
                Us = vs.length;
              if (Fs != Us && !Ks) return !1;
              var Hs = Fs;
              for (; Hs--;) {
                var as = ls[Hs];
                if (!(Ks ? as in Qs : sQ.call(Qs, as))) return !1
              }
              var Bs = Ds.get(ss);
              if (Bs && Ds.get(Qs)) return Bs == Qs;
              var Os = !0;
              Ds.set(ss, Qs), Ds.set(Qs, ss);
              var As = Ks;
              for (; ++Hs < Fs;) {
                var Ms = ss[as = ls[Hs]],
                  ys = Qs[as];
                if (Ts) var es = Ks ? Ts(ys, Ms, as, Qs, ss, Ds) : Ts(Ms, ys, as, ss, Qs, Ds);
                if (!(void 0 === es ? Ms === ys || fs(Ms, ys, Ts, ws, Ds) : es)) {
                  Os = !1;
                  break
                }
                As || (As = "constructor" == as)
              }
              if (Os && !As) {
                var ns = ss.constructor,
                  Ns = Qs.constructor;
                ns == Ns || !("constructor" in ss) || !("constructor" in Qs) || "function" == typeof ns && ns instanceof ns && "function" == typeof Ns && Ns instanceof Ns || (Os = !1)
              }
              return Ds.delete(ss), Ds.delete(Qs), Os
            }(ss, Qs, fs, Ts, ws, Us)
        }(ss, Qs, xQ, fs, Ts, ws))
      }

      function qQ(ss) {
        return !(!lf(ss) || (Qs = ss, os && os in Qs)) && (Df(ss) || zs(ss) ? fQ : Ls).test(SQ(ss));
        var Qs
      }

      function mQ(ss) {
        return "function" == typeof ss ? ss : null == ss ? Bf : "object" == typeof ss ? Tf(ss) ? function(ss, Qs) {
          if (WQ(ss) && XQ(Qs)) return RQ(oQ(ss), Qs);
          return function(fs) {
            var Ts = function(ss, Qs, fs) {
              var Ts = null == ss ? void 0 : IQ(ss, Qs);
              return void 0 === Ts ? fs : Ts
            }(fs, ss);
            return void 0 === Ts && Ts === Qs ? function(ss, Qs) {
              return null != ss && function(ss, Qs, fs) {
                Qs = WQ(Qs, ss) ? [Qs] : VQ(Qs);
                var Ts, ws = -1,
                  Ds = Qs.length;
                for (; ++ws < Ds;) {
                  var Ks = oQ(Qs[ws]);
                  if (!(Ts = null != ss && fs(ss, Ks))) break;
                  ss = ss[Ks]
                }
                if (Ts) return Ts;
                Ds = ss ? ss.length : 0;
                return !!Ds && Kf(Ds) && bQ(Ks, Ds) && (Tf(ss) || ff(ss))
              }(ss, Qs, pQ)
            }(fs, ss) : xQ(Qs, Ts, void 0, 3)
          }
        }(ss[0], ss[1]) : function(ss) {
          var Qs = function(ss) {
            var Qs = af(ss),
              fs = Qs.length;
            for (; fs--;) {
              var Ts = Qs[fs],
                ws = ss[Ts];
              Qs[fs] = [Ts, ws, XQ(ws)]
            }
            return Qs
          }(ss);
          if (1 == Qs.length && Qs[0][2]) return RQ(Qs[0][0], Qs[0][1]);
          return function(fs) {
            return fs === ss || function(ss, Qs, fs, Ts) {
              var ws = fs.length,
                Ds = ws,
                Ks = !Ts;
              if (null == ss) return !Ds;
              for (ss = Object(ss); ws--;) {
                var ls = fs[ws];
                if (Ks && ls[2] ? ls[1] !== ss[ls[0]] : !(ls[0] in ss)) return !1
              }
              for (; ++ws < Ds;) {
                var Fs = (ls = fs[ws])[0],
                  vs = ss[Fs],
                  Us = ls[1];
                if (Ks && ls[2]) {
                  if (void 0 === vs && !(Fs in ss)) return !1
                } else {
                  var Hs = new LQ;
                  if (Ts) var as = Ts(vs, Us, Fs, ss, Qs, Hs);
                  if (!(void 0 === as ? xQ(Us, vs, Ts, 3, Hs) : as)) return !1
                }
              }
              return !0
            }(fs, ss, Qs)
          }
        }(ss) : function(ss) {
          return WQ(ss) ? (Qs = oQ(ss), function(ss) {
            return null == ss ? void 0 : ss[Qs]
          }) : function(ss) {
            return function(Qs) {
              return IQ(Qs, ss)
            }
          }(ss);
          var Qs
        }(ss)
      }

      function iQ(ss) {
        if (! function(ss) {
            var Qs = ss && ss.constructor,
              fs = "function" == typeof Qs && Qs.prototype || Rs;
            return ss === fs
          }(ss)) return vQ(ss);
        var Qs = [];
        for (var fs in Object(ss)) sQ.call(ss, fs) && "constructor" != fs && Qs.push(fs);
        return Qs
      }

      function VQ(ss) {
        return Tf(ss) ? ss : PQ(ss)
      }

      function EQ(ss, Qs, fs, Ts, ws, Ds) {
        var Ks = 2 & ws,
          ls = ss.length,
          Fs = Qs.length;
        if (ls != Fs && !(Ks && Fs > ls)) return !1;
        var vs = Ds.get(ss);
        if (vs && Ds.get(Qs)) return vs == Qs;
        var Us = -1,
          Hs = !0,
          as = 1 & ws ? new ZQ : void 0;
        for (Ds.set(ss, Qs), Ds.set(Qs, ss); ++Us < ls;) {
          var Bs = ss[Us],
            Os = Qs[Us];
          if (Ts) var As = Ks ? Ts(Os, Bs, Us, Qs, ss, Ds) : Ts(Bs, Os, Us, ss, Qs, Ds);
          if (void 0 !== As) {
            if (As) continue;
            Hs = !1;
            break
          }
          if (as) {
            if (!Es(Qs, (function(ss, Qs) {
                if (!as.has(Qs) && (Bs === ss || fs(Bs, ss, Ts, ws, Ds))) return as.add(Qs)
              }))) {
              Hs = !1;
              break
            }
          } else if (Bs !== Os && !fs(Bs, Os, Ts, ws, Ds)) {
            Hs = !1;
            break
          }
        }
        return Ds.delete(ss), Ds.delete(Qs), Hs
      }

      function zQ(ss, Qs) {
        var fs = ss.__data__;
        return function(ss) {
          var Qs = typeof ss;
          return "string" == Qs || "number" == Qs || "symbol" == Qs || "boolean" == Qs ? "__proto__" !== ss : null === ss
        }(Qs) ? fs["string" == typeof Qs ? "string" : "hash"] : fs.map
      }

      function YQ(ss, Qs) {
        var fs = function(ss, Qs) {
          return null == ss ? void 0 : ss[Qs]
        }(ss, Qs);
        return qQ(fs) ? fs : void 0
      }
      var gQ = function(ss) {
        return QQ.call(ss)
      };

      function bQ(ss, Qs) {
        return !!(Qs = null == Qs ? Ts : Qs) && ("number" == typeof ss || ds.test(ss)) && ss > -1 && ss % 1 == 0 && ss < Qs
      }

      function WQ(ss, Qs) {
        if (Tf(ss)) return !1;
        var fs = typeof ss;
        return !("number" != fs && "symbol" != fs && "boolean" != fs && null != ss && !vf(ss)) || (Cs.test(ss) || !Gs.test(ss) || null != Qs && ss in Object(Qs))
      }

      function XQ(ss) {
        return ss === ss && !lf(ss)
      }

      function RQ(ss, Qs) {
        return function(fs) {
          return null != fs && (fs[ss] === Qs && (void 0 !== Qs || ss in Object(fs)))
        }
      }(UQ && gQ(new UQ(new ArrayBuffer(1))) != cs || HQ && gQ(new HQ) != Hs || aQ && gQ(aQ.resolve()) != Os || BQ && gQ(new BQ) != Ms || OQ && gQ(new OQ) != ns) && (gQ = function(ss) {
        var Qs = QQ.call(ss),
          fs = Qs == Bs ? ss.constructor : void 0,
          Ts = fs ? SQ(fs) : void 0;
        if (Ts) switch (Ts) {
          case MQ:
            return cs;
          case yQ:
            return Hs;
          case eQ:
            return Os;
          case nQ:
            return Ms;
          case NQ:
            return ns
        }
        return Qs
      });
      var PQ = sf((function(ss) {
        var Qs;
        ss = null == (Qs = ss) ? "" : function(ss) {
          if ("string" == typeof ss) return ss;
          if (vf(ss)) return jQ ? jQ.call(ss) : "";
          var Qs = ss + "";
          return "0" == Qs && 1 / ss == -1 / 0 ? "-0" : Qs
        }(Qs);
        var fs = [];
        return ks.test(ss) && fs.push(""), ss.replace(hs, (function(ss, Qs, Ts, ws) {
          fs.push(Ts ? ws.replace(Zs, "$1") : Qs || ss)
        })), fs
      }));

      function oQ(ss) {
        if ("string" == typeof ss || vf(ss)) return ss;
        var Qs = ss + "";
        return "0" == Qs && 1 / ss == -1 / 0 ? "-0" : Qs
      }

      function SQ(ss) {
        if (null != ss) {
          try {
            return Ss.call(ss)
          } catch (Qs) {}
          try {
            return ss + ""
          } catch (Qs) {}
        }
        return ""
      }

      function sf(ss, Qs) {
        if ("function" != typeof ss || Qs && "function" != typeof Qs) throw new TypeError("Expected a function");
        var fs = function() {
          var Ts = arguments,
            ws = Qs ? Qs.apply(this, Ts) : Ts[0],
            Ds = fs.cache;
          if (Ds.has(ws)) return Ds.get(ws);
          var Ks = ss.apply(this, Ts);
          return fs.cache = Ds.set(ws, Ks), Ks
        };
        return fs.cache = new(sf.Cache || hQ), fs
      }

      function Qf(ss, Qs) {
        return ss === Qs || ss !== ss && Qs !== Qs
      }

      function ff(ss) {
        return function(ss) {
          return Ff(ss) && wf(ss)
        }(ss) && sQ.call(ss, "callee") && (!lQ.call(ss, "callee") || QQ.call(ss) == Ds)
      }
      sf.Cache = hQ;
      var Tf = Array.isArray;

      function wf(ss) {
        return null != ss && Kf(ss.length) && !Df(ss)
      }

      function Df(ss) {
        var Qs = lf(ss) ? QQ.call(ss) : "";
        return Qs == Us || "[object GeneratorFunction]" == Qs
      }

      function Kf(ss) {
        return "number" == typeof ss && ss > -1 && ss % 1 == 0 && ss <= Ts
      }

      function lf(ss) {
        var Qs = typeof ss;
        return !!ss && ("object" == Qs || "function" == Qs)
      }

      function Ff(ss) {
        return !!ss && "object" == typeof ss
      }

      function vf(ss) {
        return "symbol" == typeof ss || Ff(ss) && QQ.call(ss) == es
      }
      var Uf, Hf = is ? (Uf = is, function(ss) {
        return Uf(ss)
      }) : function(ss) {
        return Ff(ss) && Kf(ss.length) && !!ts[QQ.call(ss)]
      };

      function af(ss) {
        return wf(ss) ? dQ(ss) : iQ(ss)
      }

      function Bf(ss) {
        return ss
      }
      ss.exports = function(ss, Qs, fs) {
        var Ts, ws = Tf(ss) || Hf(ss);
        if (Qs = mQ(Qs), null == fs)
          if (ws || lf(ss)) {
            var Ds = ss.constructor;
            fs = ws ? Tf(ss) ? new Ds : [] : Df(Ds) ? lf(Ts = DQ(ss)) ? KQ(Ts) : {} : {}
          } else fs = {};
        return (ws ? Vs : uQ)(ss, (function(ss, Ts, ws) {
          return Qs(fs, ss, Ts, ws)
        })), fs
      }
    }(VD, VD.exports);
    "function" === typeof SuppressedError && SuppressedError;
    const {
      l: ED
    } = Ts
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);