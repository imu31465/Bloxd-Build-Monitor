export const id = 167;
export const ids = [167];
export const modules = {
  8424: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => LY,
      c: () => sP,
      d: () => rq
    });
    var Ps = {};
    qs.r(Ps), qs.d(Ps, {
      d: () => AP,
      j: () => yP,
      g: () => RP,
      m: () => pP,
      n: () => SP,
      q: () => Xa,
      u: () => IP,
      t: () => kP,
      w: () => Ba,
      z: () => Ya,
      B: () => oa,
      C: () => HP,
      D: () => KP,
      H: () => ga,
      L: () => za,
      O: () => da,
      S: () => nP,
      Q: () => TP,
      T: () => Fa,
      V: () => va
    });
    var as = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function Ys(ss) {
      return ss && ss.__esModule && Object.prototype.hasOwnProperty.call(ss, "default") ? ss.default : ss
    }
    var bs, gs = {
      exports: {}
    };
    var vs, Fs, zs = (bs || (bs = 1, function(ss) {
        var Ms = Object.prototype.hasOwnProperty,
          qs = "~";

        function Ps() {}

        function as(ss, Ms, qs) {
          this.jz = ss, this.context = Ms, this.once = qs || !1
        }

        function Ys(ss, Ms, Ps, Ys, bs) {
          if ("function" !== typeof Ps) throw new TypeError("The listener must be a function");
          var gs = new as(Ps, Ys || ss, bs),
            vs = qs ? qs + Ms : Ms;
          return ss._events[vs] ? ss._events[vs].jz ? ss._events[vs] = [ss._events[vs], gs] : ss._events[vs].push(gs) : (ss._events[vs] = gs, ss._eventsCount++), ss
        }

        function bs(ss, Ms) {
          0 === --ss._eventsCount ? ss._events = new Ps : delete ss._events[Ms]
        }

        function gs() {
          this._events = new Ps, this._eventsCount = 0
        }
        Object.create && (Ps.prototype = Object.create(null), (new Ps).__proto__ || (qs = !1)), gs.prototype.eventNames = function() {
          var ss, Ps, as = [];
          if (0 === this._eventsCount) return as;
          for (Ps in ss = this._events) Ms.call(ss, Ps) && as.push(qs ? Ps.slice(1) : Ps);
          return Object.getOwnPropertySymbols ? as.concat(Object.getOwnPropertySymbols(ss)) : as
        }, gs.prototype.listeners = function(ss) {
          var Ms = qs ? qs + ss : ss,
            Ps = this._events[Ms];
          if (!Ps) return [];
          if (Ps.jz) return [Ps.jz];
          for (var as = 0, Ys = Ps.length, bs = new Array(Ys); as < Ys; as++) bs[as] = Ps[as].jz;
          return bs
        }, gs.prototype.listenerCount = function(ss) {
          var Ms = qs ? qs + ss : ss,
            Ps = this._events[Ms];
          return Ps ? Ps.jz ? 1 : Ps.length : 0
        }, gs.prototype.emit = function(ss, Ms, Ps, as, Ys, bs) {
          var gs = qs ? qs + ss : ss;
          if (!this._events[gs]) return !1;
          var vs, Fs, zs = this._events[gs],
            Xs = arguments.length;
          if (zs.jz) {
            switch (zs.once && this.removeListener(ss, zs.jz, void 0, !0), Xs) {
              case 1:
                return zs.jz.call(zs.context), !0;
              case 2:
                return zs.jz.call(zs.context, Ms), !0;
              case 3:
                return zs.jz.call(zs.context, Ms, Ps), !0;
              case 4:
                return zs.jz.call(zs.context, Ms, Ps, as), !0;
              case 5:
                return zs.jz.call(zs.context, Ms, Ps, as, Ys), !0;
              case 6:
                return zs.jz.call(zs.context, Ms, Ps, as, Ys, bs), !0
            }
            for (Fs = 1, vs = new Array(Xs - 1); Fs < Xs; Fs++) vs[Fs - 1] = arguments[Fs];
            zs.jz.apply(zs.context, vs)
          } else {
            var ds, os = zs.length;
            for (Fs = 0; Fs < os; Fs++) switch (zs[Fs].once && this.removeListener(ss, zs[Fs].jz, void 0, !0), Xs) {
              case 1:
                zs[Fs].jz.call(zs[Fs].context);
                break;
              case 2:
                zs[Fs].jz.call(zs[Fs].context, Ms);
                break;
              case 3:
                zs[Fs].jz.call(zs[Fs].context, Ms, Ps);
                break;
              case 4:
                zs[Fs].jz.call(zs[Fs].context, Ms, Ps, as);
                break;
              default:
                if (!vs)
                  for (ds = 1, vs = new Array(Xs - 1); ds < Xs; ds++) vs[ds - 1] = arguments[ds];
                zs[Fs].jz.apply(zs[Fs].context, vs)
            }
          }
          return !0
        }, gs.prototype.on = function(ss, Ms, qs) {
          return Ys(this, ss, Ms, qs, !1)
        }, gs.prototype.once = function(ss, Ms, qs) {
          return Ys(this, ss, Ms, qs, !0)
        }, gs.prototype.removeListener = function(ss, Ms, Ps, as) {
          var Ys = qs ? qs + ss : ss;
          if (!this._events[Ys]) return this;
          if (!Ms) return bs(this, Ys), this;
          var gs = this._events[Ys];
          if (gs.jz) gs.jz !== Ms || as && !gs.once || Ps && gs.context !== Ps || bs(this, Ys);
          else {
            for (var vs = 0, Fs = [], zs = gs.length; vs < zs; vs++)(gs[vs].jz !== Ms || as && !gs[vs].once || Ps && gs[vs].context !== Ps) && Fs.push(gs[vs]);
            Fs.length ? this._events[Ys] = 1 === Fs.length ? Fs[0] : Fs : bs(this, Ys)
          }
          return this
        }, gs.prototype.eJ = function(ss) {
          var Ms;
          return ss ? (Ms = qs ? qs + ss : ss, this._events[Ms] && bs(this, Ms)) : (this._events = new Ps, this._eventsCount = 0), this
        }, gs.prototype.off = gs.prototype.removeListener, gs.prototype.addListener = gs.prototype.on, gs.prefixed = qs, gs.EventEmitter = gs, ss.exports = gs
      }(gs)), gs.exports),
      Xs = Ys(zs);
    ! function(ss) {
      ss.assertEqual = ss => ss, ss.assertIs = function(ss) {}, ss.assertNever = function(ss) {
        throw new Error
      }, ss.arrayToEnum = ss => {
        const Ms = {};
        for (const qs of ss) Ms[qs] = qs;
        return Ms
      }, ss.getValidEnumValues = Ms => {
        const qs = ss.objectKeys(Ms).filter((ss => "number" !== typeof Ms[Ms[ss]])),
          Ps = {};
        for (const ss of qs) Ps[ss] = Ms[ss];
        return ss.objectValues(Ps)
      }, ss.objectValues = Ms => ss.objectKeys(Ms).map((function(ss) {
        return Ms[ss]
      })), ss.objectKeys = "function" === typeof Object.keys ? ss => Object.keys(ss) : ss => {
        const Ms = [];
        for (const qs in ss) Object.prototype.hasOwnProperty.call(ss, qs) && Ms.push(qs);
        return Ms
      }, ss.find = (ss, Ms) => {
        for (const qs of ss)
          if (Ms(qs)) return qs
      }, ss.isInteger = "function" === typeof Number.isInteger ? ss => Number.isInteger(ss) : ss => "number" === typeof ss && isFinite(ss) && Math.floor(ss) === ss, ss.joinValues = function(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return ss.map((ss => "string" === typeof ss ? `'${ss}'` : ss)).join(Ms)
      }, ss.jsonStringifyReplacer = (ss, Ms) => "bigint" === typeof Ms ? Ms.toString() : Ms
    }(vs || (vs = {})),
    function(ss) {
      ss.mergeShapes = (ss, Ms) => ({
        ...ss,
        ...Ms
      })
    }(Fs || (Fs = {}));
    const ds = vs.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      os = ss => {
        switch (typeof ss) {
          case "undefined":
            return ds.undefined;
          case "string":
            return ds.string;
          case "number":
            return isNaN(ss) ? ds.nan : ds.number;
          case "boolean":
            return ds.boolean;
          case "function":
            return ds.function;
          case "bigint":
            return ds.bigint;
          case "symbol":
            return ds.symbol;
          case "object":
            return Array.isArray(ss) ? ds.array : null === ss ? ds.null : ss.then && "function" === typeof ss.then && ss.catch && "function" === typeof ss.catch ? ds.promise : "undefined" !== typeof Map && ss instanceof Map ? ds.map : "undefined" !== typeof Set && ss instanceof Set ? ds.set : "undefined" !== typeof Date && ss instanceof Date ? ds.date : ds.object;
          default:
            return ds.unknown
        }
      },
      Bs = vs.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class Os extends Error {
      constructor(ss) {
        var Ms;
        super(), Ms = this, this.issues = [], this.addIssue = ss => {
          this.issues = [...this.issues, ss]
        }, this.addIssues = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          Ms.issues = [...Ms.issues, ...ss]
        };
        const qs = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, qs) : this.__proto__ = qs, this.name = "ZodError", this.issues = ss
      }
      get errors() {
        return this.issues
      }
      format(ss) {
        const Ms = ss || function(ss) {
            return ss.message
          },
          qs = {
            _errors: []
          },
          Ps = ss => {
            for (const as of ss.issues)
              if ("invalid_union" === as.code) as.unionErrors.map(Ps);
              else if ("invalid_return_type" === as.code) Ps(as.returnTypeError);
            else if ("invalid_arguments" === as.code) Ps(as.argumentsError);
            else if (0 === as.path.length) qs._errors.push(Ms(as));
            else {
              let ss = qs,
                Ps = 0;
              for (; Ps < as.path.length;) {
                const qs = as.path[Ps];
                Ps === as.path.length - 1 ? (ss[qs] = ss[qs] || {
                  _errors: []
                }, ss[qs]._errors.push(Ms(as))) : ss[qs] = ss[qs] || {
                  _errors: []
                }, ss = ss[qs], Ps++
              }
            }
          };
        return Ps(this), qs
      }
      static assert(ss) {
        if (!(ss instanceof Os)) throw new Error(`Not a ZodError: ${ss}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, vs.jsonStringifyReplacer, 2)
      }
      get FX() {
        return 0 === this.issues.length
      }
      flatten() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ss => ss.message;
        const Ms = {},
          qs = [];
        for (const Ps of this.issues) Ps.path.length > 0 ? (Ms[Ps.path[0]] = Ms[Ps.path[0]] || [], Ms[Ps.path[0]].push(ss(Ps))) : qs.push(ss(Ps));
        return {
          formErrors: qs,
          fieldErrors: Ms
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    Os.create = ss => new Os(ss);
    const is = (ss, Ms) => {
      let qs;
      switch (ss.code) {
        case Bs.invalid_type:
          qs = ss.received === ds.undefined ? "Required" : `Expected ${ss.expected}, received ${ss.received}`;
          break;
        case Bs.invalid_literal:
          qs = `Invalid literal value, expected ${JSON.stringify(ss.expected,vs.jsonStringifyReplacer)}`;
          break;
        case Bs.unrecognized_keys:
          qs = `Unrecognized key(s) in object: ${vs.joinValues(ss.keys,", ")}`;
          break;
        case Bs.invalid_union:
          qs = "Invalid input";
          break;
        case Bs.invalid_union_discriminator:
          qs = `Invalid discriminator value. Expected ${vs.joinValues(ss.options)}`;
          break;
        case Bs.invalid_enum_value:
          qs = `Invalid enum value. Expected ${vs.joinValues(ss.options)}, received '${ss.received}'`;
          break;
        case Bs.invalid_arguments:
          qs = "Invalid function arguments";
          break;
        case Bs.invalid_return_type:
          qs = "Invalid function return type";
          break;
        case Bs.invalid_date:
          qs = "Invalid date";
          break;
        case Bs.invalid_string:
          "object" === typeof ss.validation ? "includes" in ss.validation ? (qs = `Invalid input: must include "${ss.validation.includes}"`, "number" === typeof ss.validation.position && (qs = `${qs} at one or more positions greater than or equal to ${ss.validation.position}`)) : "startsWith" in ss.validation ? qs = `Invalid input: must start with "${ss.validation.startsWith}"` : "endsWith" in ss.validation ? qs = `Invalid input: must end with "${ss.validation.endsWith}"` : vs.assertNever(ss.validation) : qs = "regex" !== ss.validation ? `Invalid ${ss.validation}` : "Invalid";
          break;
        case Bs.too_small:
          qs = "array" === ss.type ? `Array must contain ${ss.exact?"exactly":ss.inclusive?"at least":"more than"} ${ss.minimum} element(s)` : "string" === ss.type ? `String must contain ${ss.exact?"exactly":ss.inclusive?"at least":"over"} ${ss.minimum} character(s)` : "number" === ss.type ? `Number must be ${ss.exact?"exactly equal to ":ss.inclusive?"greater than or equal to ":"greater than "}${ss.minimum}` : "date" === ss.type ? `Date must be ${ss.exact?"exactly equal to ":ss.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(ss.minimum))}` : "Invalid input";
          break;
        case Bs.too_big:
          qs = "array" === ss.type ? `Array must contain ${ss.exact?"exactly":ss.inclusive?"at most":"less than"} ${ss.maximum} element(s)` : "string" === ss.type ? `String must contain ${ss.exact?"exactly":ss.inclusive?"at most":"under"} ${ss.maximum} character(s)` : "number" === ss.type ? `Number must be ${ss.exact?"exactly":ss.inclusive?"less than or equal to":"less than"} ${ss.maximum}` : "bigint" === ss.type ? `BigInt must be ${ss.exact?"exactly":ss.inclusive?"less than or equal to":"less than"} ${ss.maximum}` : "date" === ss.type ? `Date must be ${ss.exact?"exactly":ss.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(ss.maximum))}` : "Invalid input";
          break;
        case Bs.custom:
          qs = "Invalid input";
          break;
        case Bs.invalid_intersection_types:
          qs = "Intersection results could not be merged";
          break;
        case Bs.not_multiple_of:
          qs = `Number must be a multiple of ${ss.multipleOf}`;
          break;
        case Bs.not_finite:
          qs = "Number must be finite";
          break;
        default:
          qs = Ms.defaultError, vs.assertNever(ss)
      }
      return {
        message: qs
      }
    };
    let Ds = is;

    function ts() {
      return Ds
    }
    const Gs = ss => {
      const {
        data: Ms,
        path: qs,
        errorMaps: Ps,
        issueData: as
      } = ss, Ys = [...qs, ...as.path || []], bs = {
        ...as,
        path: Ys
      };
      if (void 0 !== as.message) return {
        ...as,
        path: Ys,
        message: as.message
      };
      let gs = "";
      const vs = Ps.filter((ss => !!ss)).slice().reverse();
      for (const Fs of vs) gs = Fs(bs, {
        data: Ms,
        defaultError: gs
      }).message;
      return {
        ...as,
        path: Ys,
        message: gs
      }
    };

    function Zs(ss, Ms) {
      const qs = ts(),
        Ps = Gs({
          issueData: Ms,
          data: ss.data,
          path: ss.path,
          errorMaps: [ss.common.contextualErrorMap, ss.schemaErrorMap, qs, qs === is ? void 0 : is].filter((ss => !!ss))
        });
      ss.common.issues.push(Ps)
    }
    class Us {
      constructor() {
        this.value = "valid"
      }
      mB() {
        "valid" === this.value && (this.value = "mB")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(ss, Ms) {
        const qs = [];
        for (const Ps of Ms) {
          if ("aborted" === Ps.status) return Qs;
          "mB" === Ps.status && ss.mB(), qs.push(Ps.value)
        }
        return {
          status: ss.value,
          value: qs
        }
      }
      static async mergeObjectAsync(ss, Ms) {
        const qs = [];
        for (const Ps of Ms) {
          const ss = await Ps.key,
            Ms = await Ps.value;
          qs.push({
            key: ss,
            value: Ms
          })
        }
        return Us.mergeObjectSync(ss, qs)
      }
      static mergeObjectSync(ss, Ms) {
        const qs = {};
        for (const Ps of Ms) {
          const {
            key: Ms,
            value: as
          } = Ps;
          if ("aborted" === Ms.status) return Qs;
          if ("aborted" === as.status) return Qs;
          "mB" === Ms.status && ss.mB(), "mB" === as.status && ss.mB(), "__proto__" === Ms.value || "undefined" === typeof as.value && !Ps.alwaysSet || (qs[Ms.value] = as.value)
        }
        return {
          status: ss.value,
          value: qs
        }
      }
    }
    const Qs = Object.freeze({
        status: "aborted"
      }),
      Ws = ss => ({
        status: "mB",
        value: ss
      }),
      Es = ss => ({
        status: "valid",
        value: ss
      }),
      cs = ss => "aborted" === ss.status,
      Ss = ss => "mB" === ss.status,
      ps = ss => "valid" === ss.status,
      Hs = ss => "undefined" !== typeof Promise && ss instanceof Promise;

    function Ks(ss, Ms, qs, Ps) {
      if ("function" === typeof Ms ? ss !== Ms || !Ps : !Ms.has(ss)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return Ms.get(ss)
    }

    function ns(ss, Ms, qs, Ps, as) {
      if ("function" === typeof Ms ? ss !== Ms || !as : !Ms.has(ss)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return Ms.set(ss, qs), qs
    }
    var Is, ks, xs;
    "function" === typeof SuppressedError && SuppressedError,
      function(ss) {
        ss.errToObj = ss => "string" === typeof ss ? {
          message: ss
        } : ss || {}, ss.toString = ss => "string" === typeof ss ? ss : null === ss || void 0 === ss ? void 0 : ss.message
      }(Is || (Is = {}));
    class Ls {
      constructor(ss, Ms, qs, Ps) {
        this._cachedPath = [], this.parent = ss, this.data = Ms, this._path = qs, this._key = Ps
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const Ts = (ss, Ms) => {
      if (ps(Ms)) return {
        success: !0,
        data: Ms.value
      };
      if (!ss.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const Ms = new Os(ss.common.issues);
          return this._error = Ms, this._error
        }
      }
    };

    function ls(ss) {
      if (!ss) return {};
      const {
        errorMap: Ms,
        invalid_type_error: qs,
        required_error: Ps,
        description: as
      } = ss;
      if (Ms && (qs || Ps)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (Ms) return {
        errorMap: Ms,
        description: as
      };
      return {
        errorMap: (Ms, as) => {
          var Ys, bs;
          const {
            message: gs
          } = ss;
          return "invalid_enum_value" === Ms.code ? {
            message: null !== gs && void 0 !== gs ? gs : as.defaultError
          } : "undefined" === typeof as.data ? {
            message: null !== (Ys = null !== gs && void 0 !== gs ? gs : Ps) && void 0 !== Ys ? Ys : as.defaultError
          } : "invalid_type" !== Ms.code ? {
            message: as.defaultError
          } : {
            message: null !== (bs = null !== gs && void 0 !== gs ? gs : qs) && void 0 !== bs ? bs : as.defaultError
          }
        },
        description: as
      }
    }
    class As {
      constructor(ss) {
        this.spa = this.safeParseAsync, this._def = ss, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(ss) {
        return os(ss.data)
      }
      _getOrReturnCtx(ss, Ms) {
        return Ms || {
          common: ss.parent.common,
          data: ss.data,
          parsedType: os(ss.data),
          schemaErrorMap: this._def.errorMap,
          path: ss.path,
          parent: ss.parent
        }
      }
      _processInputParams(ss) {
        return {
          status: new Us,
          ctx: {
            common: ss.parent.common,
            data: ss.data,
            parsedType: os(ss.data),
            schemaErrorMap: this._def.errorMap,
            path: ss.path,
            parent: ss.parent
          }
        }
      }
      _parseSync(ss) {
        const Ms = this._parse(ss);
        if (Hs(Ms)) throw new Error("Synchronous parse encountered promise.");
        return Ms
      }
      _parseAsync(ss) {
        const Ms = this._parse(ss);
        return Promise.resolve(Ms)
      }
      parse(ss, Ms) {
        const qs = this.safeParse(ss, Ms);
        if (qs.success) return qs.data;
        throw qs.error
      }
      safeParse(ss, Ms) {
        var qs;
        const Ps = {
            common: {
              issues: [],
              async: null !== (qs = null === Ms || void 0 === Ms ? void 0 : Ms.async) && void 0 !== qs && qs,
              contextualErrorMap: null === Ms || void 0 === Ms ? void 0 : Ms.errorMap
            },
            path: (null === Ms || void 0 === Ms ? void 0 : Ms.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: ss,
            parsedType: os(ss)
          },
          as = this._parseSync({
            data: ss,
            path: Ps.path,
            parent: Ps
          });
        return Ts(Ps, as)
      }
      async parseAsync(ss, Ms) {
        const qs = await this.safeParseAsync(ss, Ms);
        if (qs.success) return qs.data;
        throw qs.error
      }
      async safeParseAsync(ss, Ms) {
        const qs = {
            common: {
              issues: [],
              contextualErrorMap: null === Ms || void 0 === Ms ? void 0 : Ms.errorMap,
              async: !0
            },
            path: (null === Ms || void 0 === Ms ? void 0 : Ms.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: ss,
            parsedType: os(ss)
          },
          Ps = this._parse({
            data: ss,
            path: qs.path,
            parent: qs
          }),
          as = await (Hs(Ps) ? Ps : Promise.resolve(Ps));
        return Ts(qs, as)
      }
      refine(ss, Ms) {
        const qs = ss => "string" === typeof Ms || "undefined" === typeof Ms ? {
          message: Ms
        } : "function" === typeof Ms ? Ms(ss) : Ms;
        return this._refinement(((Ms, Ps) => {
          const as = ss(Ms),
            Ys = () => Ps.addIssue({
              code: Bs.custom,
              ...qs(Ms)
            });
          return "undefined" !== typeof Promise && as instanceof Promise ? as.then((ss => !!ss || (Ys(), !1))) : !!as || (Ys(), !1)
        }))
      }
      refinement(ss, Ms) {
        return this._refinement(((qs, Ps) => !!ss(qs) || (Ps.addIssue("function" === typeof Ms ? Ms(qs, Ps) : Ms), !1)))
      }
      _refinement(ss) {
        return new TM({
          schema: this,
          typeName: wM.ZodEffects,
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
        return lM.create(this, this._def)
      }
      nullable() {
        return AM.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return iM.create(this, this._def)
      }
      promise() {
        return LM.create(this, this._def)
      }
      or(ss) {
        return GM.create([this, ss], this._def)
      }
      and(ss) {
        return WM.create(this, ss, this._def)
      }
      transform(ss) {
        return new TM({
          ...ls(this._def),
          schema: this,
          typeName: wM.ZodEffects,
          effect: {
            type: "transform",
            transform: ss
          }
        })
      }
      default (ss) {
        const Ms = "function" === typeof ss ? ss : () => ss;
        return new fM({
          ...ls(this._def),
          innerType: this,
          defaultValue: Ms,
          typeName: wM.ZodDefault
        })
      }
      brand() {
        return new eM({
          typeName: wM.ZodBranded,
          type: this,
          ...ls(this._def)
        })
      } catch (ss) {
        const Ms = "function" === typeof ss ? ss : () => ss;
        return new RM({
          ...ls(this._def),
          innerType: this,
          catchValue: Ms,
          typeName: wM.ZodCatch
        })
      }
      describe(ss) {
        return new(0, this.constructor)({
          ...this._def,
          description: ss
        })
      }
      pipe(ss) {
        return hM.create(this, ss)
      }
      readonly() {
        return NM.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const fs = /^c[^\s-]{8,}$/i,
      Rs = /^[0-9a-z]+$/,
      ys = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      Cs = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      es = /^[a-z0-9_-]{21}$/i,
      hs = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      Ns = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let us;
    const Vs = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      ws = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      rs = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      ms = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      sM = new RegExp(`^${ms}$`);

    function MM(ss) {
      let Ms = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return ss.precision ? Ms = `${Ms}\\.\\d{${ss.precision}}` : null == ss.precision && (Ms = `${Ms}(\\.\\d+)?`), Ms
    }

    function qM(ss) {
      let Ms = `${ms}T${MM(ss)}`;
      const qs = [];
      return qs.push(ss.local ? "Z?" : "Z"), ss.offset && qs.push("([+-]\\d{2}:?\\d{2})"), Ms = `${Ms}(${qs.join("|")})`, new RegExp(`^${Ms}$`)
    }

    function PM(ss, Ms) {
      return !("v4" !== Ms && Ms || !Vs.test(ss)) || !("v6" !== Ms && Ms || !ws.test(ss))
    }
    class aM extends As {
      _parse(ss) {
        this._def.coerce && (ss.data = String(ss.data));
        if (this._getType(ss) !== ds.string) {
          const Ms = this._getOrReturnCtx(ss);
          return Zs(Ms, {
            code: Bs.invalid_type,
            expected: ds.string,
            received: Ms.parsedType
          }), Qs
        }
        const Ms = new Us;
        let qs;
        for (const as of this._def.checks)
          if ("min" === as.kind) ss.data.length < as.value && (qs = this._getOrReturnCtx(ss, qs), Zs(qs, {
            code: Bs.too_small,
            minimum: as.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: as.message
          }), Ms.mB());
          else if ("max" === as.kind) ss.data.length > as.value && (qs = this._getOrReturnCtx(ss, qs), Zs(qs, {
          code: Bs.too_big,
          maximum: as.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: as.message
        }), Ms.mB());
        else if ("length" === as.kind) {
          const Ps = ss.data.length > as.value,
            Ys = ss.data.length < as.value;
          (Ps || Ys) && (qs = this._getOrReturnCtx(ss, qs), Ps ? Zs(qs, {
            code: Bs.too_big,
            maximum: as.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: as.message
          }) : Ys && Zs(qs, {
            code: Bs.too_small,
            minimum: as.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: as.message
          }), Ms.mB())
        } else if ("email" === as.kind) Ns.test(ss.data) || (qs = this._getOrReturnCtx(ss, qs), Zs(qs, {
          validation: "email",
          code: Bs.invalid_string,
          message: as.message
        }), Ms.mB());
        else if ("emoji" === as.kind) us || (us = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), us.test(ss.data) || (qs = this._getOrReturnCtx(ss, qs), Zs(qs, {
          validation: "emoji",
          code: Bs.invalid_string,
          message: as.message
        }), Ms.mB());
        else if ("uuid" === as.kind) Cs.test(ss.data) || (qs = this._getOrReturnCtx(ss, qs), Zs(qs, {
          validation: "uuid",
          code: Bs.invalid_string,
          message: as.message
        }), Ms.mB());
        else if ("nanoid" === as.kind) es.test(ss.data) || (qs = this._getOrReturnCtx(ss, qs), Zs(qs, {
          validation: "nanoid",
          code: Bs.invalid_string,
          message: as.message
        }), Ms.mB());
        else if ("cuid" === as.kind) fs.test(ss.data) || (qs = this._getOrReturnCtx(ss, qs), Zs(qs, {
          validation: "cuid",
          code: Bs.invalid_string,
          message: as.message
        }), Ms.mB());
        else if ("cuid2" === as.kind) Rs.test(ss.data) || (qs = this._getOrReturnCtx(ss, qs), Zs(qs, {
          validation: "cuid2",
          code: Bs.invalid_string,
          message: as.message
        }), Ms.mB());
        else if ("ulid" === as.kind) ys.test(ss.data) || (qs = this._getOrReturnCtx(ss, qs), Zs(qs, {
          validation: "ulid",
          code: Bs.invalid_string,
          message: as.message
        }), Ms.mB());
        else if ("url" === as.kind) try {
          new URL(ss.data)
        } catch (Ps) {
          qs = this._getOrReturnCtx(ss, qs), Zs(qs, {
            validation: "url",
            code: Bs.invalid_string,
            message: as.message
          }), Ms.mB()
        } else if ("regex" === as.kind) {
          as.regex.lastIndex = 0;
          as.regex.test(ss.data) || (qs = this._getOrReturnCtx(ss, qs), Zs(qs, {
            validation: "regex",
            code: Bs.invalid_string,
            message: as.message
          }), Ms.mB())
        } else if ("trim" === as.kind) ss.data = ss.data.trim();
        else if ("includes" === as.kind) ss.data.includes(as.value, as.position) || (qs = this._getOrReturnCtx(ss, qs), Zs(qs, {
          code: Bs.invalid_string,
          validation: {
            includes: as.value,
            position: as.position
          },
          message: as.message
        }), Ms.mB());
        else if ("toLowerCase" === as.kind) ss.data = ss.data.toLowerCase();
        else if ("toUpperCase" === as.kind) ss.data = ss.data.toUpperCase();
        else if ("startsWith" === as.kind) ss.data.startsWith(as.value) || (qs = this._getOrReturnCtx(ss, qs), Zs(qs, {
          code: Bs.invalid_string,
          validation: {
            startsWith: as.value
          },
          message: as.message
        }), Ms.mB());
        else if ("endsWith" === as.kind) ss.data.endsWith(as.value) || (qs = this._getOrReturnCtx(ss, qs), Zs(qs, {
          code: Bs.invalid_string,
          validation: {
            endsWith: as.value
          },
          message: as.message
        }), Ms.mB());
        else if ("datetime" === as.kind) {
          qM(as).test(ss.data) || (qs = this._getOrReturnCtx(ss, qs), Zs(qs, {
            code: Bs.invalid_string,
            validation: "datetime",
            message: as.message
          }), Ms.mB())
        } else if ("date" === as.kind) {
          sM.test(ss.data) || (qs = this._getOrReturnCtx(ss, qs), Zs(qs, {
            code: Bs.invalid_string,
            validation: "date",
            message: as.message
          }), Ms.mB())
        } else if ("time" === as.kind) {
          new RegExp(`^${MM(as)}$`).test(ss.data) || (qs = this._getOrReturnCtx(ss, qs), Zs(qs, {
            code: Bs.invalid_string,
            validation: "time",
            message: as.message
          }), Ms.mB())
        } else "duration" === as.kind ? hs.test(ss.data) || (qs = this._getOrReturnCtx(ss, qs), Zs(qs, {
          validation: "duration",
          code: Bs.invalid_string,
          message: as.message
        }), Ms.mB()) : "ip" === as.kind ? PM(ss.data, as.version) || (qs = this._getOrReturnCtx(ss, qs), Zs(qs, {
          validation: "ip",
          code: Bs.invalid_string,
          message: as.message
        }), Ms.mB()) : "base64" === as.kind ? rs.test(ss.data) || (qs = this._getOrReturnCtx(ss, qs), Zs(qs, {
          validation: "base64",
          code: Bs.invalid_string,
          message: as.message
        }), Ms.mB()) : vs.assertNever(as);
        return {
          status: Ms.value,
          value: ss.data
        }
      }
      _regex(ss, Ms, qs) {
        return this.refinement((Ms => ss.test(Ms)), {
          validation: Ms,
          code: Bs.invalid_string,
          ...Is.errToObj(qs)
        })
      }
      _addCheck(ss) {
        return new aM({
          ...this._def,
          checks: [...this._def.checks, ss]
        })
      }
      email(ss) {
        return this._addCheck({
          kind: "email",
          ...Is.errToObj(ss)
        })
      }
      url(ss) {
        return this._addCheck({
          kind: "url",
          ...Is.errToObj(ss)
        })
      }
      emoji(ss) {
        return this._addCheck({
          kind: "emoji",
          ...Is.errToObj(ss)
        })
      }
      uuid(ss) {
        return this._addCheck({
          kind: "uuid",
          ...Is.errToObj(ss)
        })
      }
      nanoid(ss) {
        return this._addCheck({
          kind: "nanoid",
          ...Is.errToObj(ss)
        })
      }
      cuid(ss) {
        return this._addCheck({
          kind: "cuid",
          ...Is.errToObj(ss)
        })
      }
      cuid2(ss) {
        return this._addCheck({
          kind: "cuid2",
          ...Is.errToObj(ss)
        })
      }
      ulid(ss) {
        return this._addCheck({
          kind: "ulid",
          ...Is.errToObj(ss)
        })
      }
      base64(ss) {
        return this._addCheck({
          kind: "base64",
          ...Is.errToObj(ss)
        })
      }
      ip(ss) {
        return this._addCheck({
          kind: "ip",
          ...Is.errToObj(ss)
        })
      }
      datetime(ss) {
        var Ms, qs;
        return "string" === typeof ss ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: ss
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === ss || void 0 === ss ? void 0 : ss.precision) ? null : null === ss || void 0 === ss ? void 0 : ss.precision,
          offset: null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.offset) && void 0 !== Ms && Ms,
          local: null !== (qs = null === ss || void 0 === ss ? void 0 : ss.local) && void 0 !== qs && qs,
          ...Is.errToObj(null === ss || void 0 === ss ? void 0 : ss.message)
        })
      }
      date(ss) {
        return this._addCheck({
          kind: "date",
          message: ss
        })
      }
      time(ss) {
        return "string" === typeof ss ? this._addCheck({
          kind: "time",
          precision: null,
          message: ss
        }) : this._addCheck({
          kind: "time",
          precision: "undefined" === typeof(null === ss || void 0 === ss ? void 0 : ss.precision) ? null : null === ss || void 0 === ss ? void 0 : ss.precision,
          ...Is.errToObj(null === ss || void 0 === ss ? void 0 : ss.message)
        })
      }
      duration(ss) {
        return this._addCheck({
          kind: "duration",
          ...Is.errToObj(ss)
        })
      }
      regex(ss, Ms) {
        return this._addCheck({
          kind: "regex",
          regex: ss,
          ...Is.errToObj(Ms)
        })
      }
      includes(ss, Ms) {
        return this._addCheck({
          kind: "includes",
          value: ss,
          position: null === Ms || void 0 === Ms ? void 0 : Ms.position,
          ...Is.errToObj(null === Ms || void 0 === Ms ? void 0 : Ms.message)
        })
      }
      startsWith(ss, Ms) {
        return this._addCheck({
          kind: "startsWith",
          value: ss,
          ...Is.errToObj(Ms)
        })
      }
      endsWith(ss, Ms) {
        return this._addCheck({
          kind: "endsWith",
          value: ss,
          ...Is.errToObj(Ms)
        })
      }
      min(ss, Ms) {
        return this._addCheck({
          kind: "min",
          value: ss,
          ...Is.errToObj(Ms)
        })
      }
      max(ss, Ms) {
        return this._addCheck({
          kind: "max",
          value: ss,
          ...Is.errToObj(Ms)
        })
      }
      length(ss, Ms) {
        return this._addCheck({
          kind: "length",
          value: ss,
          ...Is.errToObj(Ms)
        })
      }
      nonempty(ss) {
        return this.min(1, Is.errToObj(ss))
      }
      trim() {
        return new aM({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new aM({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new aM({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((ss => "datetime" === ss.kind))
      }
      get isDate() {
        return !!this._def.checks.find((ss => "date" === ss.kind))
      }
      get isTime() {
        return !!this._def.checks.find((ss => "time" === ss.kind))
      }
      get isDuration() {
        return !!this._def.checks.find((ss => "duration" === ss.kind))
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
      get isNANOID() {
        return !!this._def.checks.find((ss => "nanoid" === ss.kind))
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
      get isBase64() {
        return !!this._def.checks.find((ss => "base64" === ss.kind))
      }
      get minLength() {
        let ss = null;
        for (const Ms of this._def.checks) "min" === Ms.kind && (null === ss || Ms.value > ss) && (ss = Ms.value);
        return ss
      }
      get maxLength() {
        let ss = null;
        for (const Ms of this._def.checks) "max" === Ms.kind && (null === ss || Ms.value < ss) && (ss = Ms.value);
        return ss
      }
    }

    function YM(ss, Ms) {
      const qs = (ss.toString().split(".")[1] || "").length,
        Ps = (Ms.toString().split(".")[1] || "").length,
        as = qs > Ps ? qs : Ps;
      return parseInt(ss.toFixed(as).replace(".", "")) % parseInt(Ms.toFixed(as).replace(".", "")) / Math.pow(10, as)
    }
    aM.create = ss => {
      var Ms;
      return new aM({
        checks: [],
        typeName: wM.ZodString,
        coerce: null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.coerce) && void 0 !== Ms && Ms,
        ...ls(ss)
      })
    };
    class bM extends As {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(ss) {
        this._def.coerce && (ss.data = Number(ss.data));
        if (this._getType(ss) !== ds.number) {
          const Ms = this._getOrReturnCtx(ss);
          return Zs(Ms, {
            code: Bs.invalid_type,
            expected: ds.number,
            received: Ms.parsedType
          }), Qs
        }
        let Ms;
        const qs = new Us;
        for (const Ps of this._def.checks)
          if ("int" === Ps.kind) vs.isInteger(ss.data) || (Ms = this._getOrReturnCtx(ss, Ms), Zs(Ms, {
            code: Bs.invalid_type,
            expected: "integer",
            received: "float",
            message: Ps.message
          }), qs.mB());
          else if ("min" === Ps.kind) {
          (Ps.inclusive ? ss.data < Ps.value : ss.data <= Ps.value) && (Ms = this._getOrReturnCtx(ss, Ms), Zs(Ms, {
            code: Bs.too_small,
            minimum: Ps.value,
            type: "number",
            inclusive: Ps.inclusive,
            exact: !1,
            message: Ps.message
          }), qs.mB())
        } else if ("max" === Ps.kind) {
          (Ps.inclusive ? ss.data > Ps.value : ss.data >= Ps.value) && (Ms = this._getOrReturnCtx(ss, Ms), Zs(Ms, {
            code: Bs.too_big,
            maximum: Ps.value,
            type: "number",
            inclusive: Ps.inclusive,
            exact: !1,
            message: Ps.message
          }), qs.mB())
        } else "multipleOf" === Ps.kind ? 0 !== YM(ss.data, Ps.value) && (Ms = this._getOrReturnCtx(ss, Ms), Zs(Ms, {
          code: Bs.not_multiple_of,
          multipleOf: Ps.value,
          message: Ps.message
        }), qs.mB()) : "finite" === Ps.kind ? Number.isFinite(ss.data) || (Ms = this._getOrReturnCtx(ss, Ms), Zs(Ms, {
          code: Bs.not_finite,
          message: Ps.message
        }), qs.mB()) : vs.assertNever(Ps);
        return {
          status: qs.value,
          value: ss.data
        }
      }
      gte(ss, Ms) {
        return this.setLimit("min", ss, !0, Is.toString(Ms))
      }
      gt(ss, Ms) {
        return this.setLimit("min", ss, !1, Is.toString(Ms))
      }
      lte(ss, Ms) {
        return this.setLimit("max", ss, !0, Is.toString(Ms))
      }
      lt(ss, Ms) {
        return this.setLimit("max", ss, !1, Is.toString(Ms))
      }
      setLimit(ss, Ms, qs, Ps) {
        return new bM({
          ...this._def,
          checks: [...this._def.checks, {
            kind: ss,
            value: Ms,
            inclusive: qs,
            message: Is.toString(Ps)
          }]
        })
      }
      _addCheck(ss) {
        return new bM({
          ...this._def,
          checks: [...this._def.checks, ss]
        })
      }
      int(ss) {
        return this._addCheck({
          kind: "int",
          message: Is.toString(ss)
        })
      }
      positive(ss) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: Is.toString(ss)
        })
      }
      negative(ss) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: Is.toString(ss)
        })
      }
      nonpositive(ss) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: Is.toString(ss)
        })
      }
      nonnegative(ss) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: Is.toString(ss)
        })
      }
      multipleOf(ss, Ms) {
        return this._addCheck({
          kind: "multipleOf",
          value: ss,
          message: Is.toString(Ms)
        })
      }
      finite(ss) {
        return this._addCheck({
          kind: "finite",
          message: Is.toString(ss)
        })
      }
      safe(ss) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: Is.toString(ss)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: Is.toString(ss)
        })
      }
      get minValue() {
        let ss = null;
        for (const Ms of this._def.checks) "min" === Ms.kind && (null === ss || Ms.value > ss) && (ss = Ms.value);
        return ss
      }
      get maxValue() {
        let ss = null;
        for (const Ms of this._def.checks) "max" === Ms.kind && (null === ss || Ms.value < ss) && (ss = Ms.value);
        return ss
      }
      get isInt() {
        return !!this._def.checks.find((ss => "int" === ss.kind || "multipleOf" === ss.kind && vs.isInteger(ss.value)))
      }
      get isFinite() {
        let ss = null,
          Ms = null;
        for (const qs of this._def.checks) {
          if ("finite" === qs.kind || "int" === qs.kind || "multipleOf" === qs.kind) return !0;
          "min" === qs.kind ? (null === Ms || qs.value > Ms) && (Ms = qs.value) : "max" === qs.kind && (null === ss || qs.value < ss) && (ss = qs.value)
        }
        return Number.isFinite(Ms) && Number.isFinite(ss)
      }
    }
    bM.create = ss => new bM({
      checks: [],
      typeName: wM.ZodNumber,
      coerce: (null === ss || void 0 === ss ? void 0 : ss.coerce) || !1,
      ...ls(ss)
    });
    class gM extends As {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(ss) {
        this._def.coerce && (ss.data = BigInt(ss.data));
        if (this._getType(ss) !== ds.bigint) {
          const Ms = this._getOrReturnCtx(ss);
          return Zs(Ms, {
            code: Bs.invalid_type,
            expected: ds.bigint,
            received: Ms.parsedType
          }), Qs
        }
        let Ms;
        const qs = new Us;
        for (const Ps of this._def.checks)
          if ("min" === Ps.kind) {
            (Ps.inclusive ? ss.data < Ps.value : ss.data <= Ps.value) && (Ms = this._getOrReturnCtx(ss, Ms), Zs(Ms, {
              code: Bs.too_small,
              type: "bigint",
              minimum: Ps.value,
              inclusive: Ps.inclusive,
              message: Ps.message
            }), qs.mB())
          } else if ("max" === Ps.kind) {
          (Ps.inclusive ? ss.data > Ps.value : ss.data >= Ps.value) && (Ms = this._getOrReturnCtx(ss, Ms), Zs(Ms, {
            code: Bs.too_big,
            type: "bigint",
            maximum: Ps.value,
            inclusive: Ps.inclusive,
            message: Ps.message
          }), qs.mB())
        } else "multipleOf" === Ps.kind ? ss.data % Ps.value !== BigInt(0) && (Ms = this._getOrReturnCtx(ss, Ms), Zs(Ms, {
          code: Bs.not_multiple_of,
          multipleOf: Ps.value,
          message: Ps.message
        }), qs.mB()) : vs.assertNever(Ps);
        return {
          status: qs.value,
          value: ss.data
        }
      }
      gte(ss, Ms) {
        return this.setLimit("min", ss, !0, Is.toString(Ms))
      }
      gt(ss, Ms) {
        return this.setLimit("min", ss, !1, Is.toString(Ms))
      }
      lte(ss, Ms) {
        return this.setLimit("max", ss, !0, Is.toString(Ms))
      }
      lt(ss, Ms) {
        return this.setLimit("max", ss, !1, Is.toString(Ms))
      }
      setLimit(ss, Ms, qs, Ps) {
        return new gM({
          ...this._def,
          checks: [...this._def.checks, {
            kind: ss,
            value: Ms,
            inclusive: qs,
            message: Is.toString(Ps)
          }]
        })
      }
      _addCheck(ss) {
        return new gM({
          ...this._def,
          checks: [...this._def.checks, ss]
        })
      }
      positive(ss) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: Is.toString(ss)
        })
      }
      negative(ss) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: Is.toString(ss)
        })
      }
      nonpositive(ss) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: Is.toString(ss)
        })
      }
      nonnegative(ss) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: Is.toString(ss)
        })
      }
      multipleOf(ss, Ms) {
        return this._addCheck({
          kind: "multipleOf",
          value: ss,
          message: Is.toString(Ms)
        })
      }
      get minValue() {
        let ss = null;
        for (const Ms of this._def.checks) "min" === Ms.kind && (null === ss || Ms.value > ss) && (ss = Ms.value);
        return ss
      }
      get maxValue() {
        let ss = null;
        for (const Ms of this._def.checks) "max" === Ms.kind && (null === ss || Ms.value < ss) && (ss = Ms.value);
        return ss
      }
    }
    gM.create = ss => {
      var Ms;
      return new gM({
        checks: [],
        typeName: wM.ZodBigInt,
        coerce: null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.coerce) && void 0 !== Ms && Ms,
        ...ls(ss)
      })
    };
    class vM extends As {
      _parse(ss) {
        this._def.coerce && (ss.data = Boolean(ss.data));
        if (this._getType(ss) !== ds.boolean) {
          const Ms = this._getOrReturnCtx(ss);
          return Zs(Ms, {
            code: Bs.invalid_type,
            expected: ds.boolean,
            received: Ms.parsedType
          }), Qs
        }
        return Es(ss.data)
      }
    }
    vM.create = ss => new vM({
      typeName: wM.ZodBoolean,
      coerce: (null === ss || void 0 === ss ? void 0 : ss.coerce) || !1,
      ...ls(ss)
    });
    class FM extends As {
      _parse(ss) {
        this._def.coerce && (ss.data = new Date(ss.data));
        if (this._getType(ss) !== ds.date) {
          const Ms = this._getOrReturnCtx(ss);
          return Zs(Ms, {
            code: Bs.invalid_type,
            expected: ds.date,
            received: Ms.parsedType
          }), Qs
        }
        if (isNaN(ss.data.getTime())) {
          return Zs(this._getOrReturnCtx(ss), {
            code: Bs.invalid_date
          }), Qs
        }
        const Ms = new Us;
        let qs;
        for (const Ps of this._def.checks) "min" === Ps.kind ? ss.data.getTime() < Ps.value && (qs = this._getOrReturnCtx(ss, qs), Zs(qs, {
          code: Bs.too_small,
          message: Ps.message,
          inclusive: !0,
          exact: !1,
          minimum: Ps.value,
          type: "date"
        }), Ms.mB()) : "max" === Ps.kind ? ss.data.getTime() > Ps.value && (qs = this._getOrReturnCtx(ss, qs), Zs(qs, {
          code: Bs.too_big,
          message: Ps.message,
          inclusive: !0,
          exact: !1,
          maximum: Ps.value,
          type: "date"
        }), Ms.mB()) : vs.assertNever(Ps);
        return {
          status: Ms.value,
          value: new Date(ss.data.getTime())
        }
      }
      _addCheck(ss) {
        return new FM({
          ...this._def,
          checks: [...this._def.checks, ss]
        })
      }
      min(ss, Ms) {
        return this._addCheck({
          kind: "min",
          value: ss.getTime(),
          message: Is.toString(Ms)
        })
      }
      max(ss, Ms) {
        return this._addCheck({
          kind: "max",
          value: ss.getTime(),
          message: Is.toString(Ms)
        })
      }
      get minDate() {
        let ss = null;
        for (const Ms of this._def.checks) "min" === Ms.kind && (null === ss || Ms.value > ss) && (ss = Ms.value);
        return null != ss ? new Date(ss) : null
      }
      get maxDate() {
        let ss = null;
        for (const Ms of this._def.checks) "max" === Ms.kind && (null === ss || Ms.value < ss) && (ss = Ms.value);
        return null != ss ? new Date(ss) : null
      }
    }
    FM.create = ss => new FM({
      checks: [],
      coerce: (null === ss || void 0 === ss ? void 0 : ss.coerce) || !1,
      typeName: wM.ZodDate,
      ...ls(ss)
    });
    class zM extends As {
      _parse(ss) {
        if (this._getType(ss) !== ds.symbol) {
          const Ms = this._getOrReturnCtx(ss);
          return Zs(Ms, {
            code: Bs.invalid_type,
            expected: ds.symbol,
            received: Ms.parsedType
          }), Qs
        }
        return Es(ss.data)
      }
    }
    zM.create = ss => new zM({
      typeName: wM.ZodSymbol,
      ...ls(ss)
    });
    class XM extends As {
      _parse(ss) {
        if (this._getType(ss) !== ds.undefined) {
          const Ms = this._getOrReturnCtx(ss);
          return Zs(Ms, {
            code: Bs.invalid_type,
            expected: ds.undefined,
            received: Ms.parsedType
          }), Qs
        }
        return Es(ss.data)
      }
    }
    XM.create = ss => new XM({
      typeName: wM.ZodUndefined,
      ...ls(ss)
    });
    class dM extends As {
      _parse(ss) {
        if (this._getType(ss) !== ds.null) {
          const Ms = this._getOrReturnCtx(ss);
          return Zs(Ms, {
            code: Bs.invalid_type,
            expected: ds.null,
            received: Ms.parsedType
          }), Qs
        }
        return Es(ss.data)
      }
    }
    dM.create = ss => new dM({
      typeName: wM.ZodNull,
      ...ls(ss)
    });
    class oM extends As {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(ss) {
        return Es(ss.data)
      }
    }
    oM.create = ss => new oM({
      typeName: wM.ZodAny,
      ...ls(ss)
    });
    class BM extends As {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(ss) {
        return Es(ss.data)
      }
    }
    BM.create = ss => new BM({
      typeName: wM.ZodUnknown,
      ...ls(ss)
    });
    class OM extends As {
      _parse(ss) {
        const Ms = this._getOrReturnCtx(ss);
        return Zs(Ms, {
          code: Bs.invalid_type,
          expected: ds.never,
          received: Ms.parsedType
        }), Qs
      }
    }
    OM.create = ss => new OM({
      typeName: wM.ZodNever,
      ...ls(ss)
    });
    class JM extends As {
      _parse(ss) {
        if (this._getType(ss) !== ds.undefined) {
          const Ms = this._getOrReturnCtx(ss);
          return Zs(Ms, {
            code: Bs.invalid_type,
            expected: ds.void,
            received: Ms.parsedType
          }), Qs
        }
        return Es(ss.data)
      }
    }
    JM.create = ss => new JM({
      typeName: wM.ZodVoid,
      ...ls(ss)
    });
    class iM extends As {
      _parse(ss) {
        const {
          ctx: Ms,
          status: qs
        } = this._processInputParams(ss), Ps = this._def;
        if (Ms.parsedType !== ds.array) return Zs(Ms, {
          code: Bs.invalid_type,
          expected: ds.array,
          received: Ms.parsedType
        }), Qs;
        if (null !== Ps.exactLength) {
          const ss = Ms.data.length > Ps.exactLength.value,
            as = Ms.data.length < Ps.exactLength.value;
          (ss || as) && (Zs(Ms, {
            code: ss ? Bs.too_big : Bs.too_small,
            minimum: as ? Ps.exactLength.value : void 0,
            maximum: ss ? Ps.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: Ps.exactLength.message
          }), qs.mB())
        }
        if (null !== Ps.minLength && Ms.data.length < Ps.minLength.value && (Zs(Ms, {
            code: Bs.too_small,
            minimum: Ps.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: Ps.minLength.message
          }), qs.mB()), null !== Ps.maxLength && Ms.data.length > Ps.maxLength.value && (Zs(Ms, {
            code: Bs.too_big,
            maximum: Ps.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: Ps.maxLength.message
          }), qs.mB()), Ms.common.async) return Promise.all([...Ms.data].map(((ss, qs) => Ps.type._parseAsync(new Ls(Ms, ss, Ms.path, qs))))).then((ss => Us.mergeArray(qs, ss)));
        const as = [...Ms.data].map(((ss, qs) => Ps.type._parseSync(new Ls(Ms, ss, Ms.path, qs))));
        return Us.mergeArray(qs, as)
      }
      get element() {
        return this._def.type
      }
      min(ss, Ms) {
        return new iM({
          ...this._def,
          minLength: {
            value: ss,
            message: Is.toString(Ms)
          }
        })
      }
      max(ss, Ms) {
        return new iM({
          ...this._def,
          maxLength: {
            value: ss,
            message: Is.toString(Ms)
          }
        })
      }
      length(ss, Ms) {
        return new iM({
          ...this._def,
          exactLength: {
            value: ss,
            message: Is.toString(Ms)
          }
        })
      }
      nonempty(ss) {
        return this.min(1, ss)
      }
    }

    function DM(ss) {
      if (ss instanceof tM) {
        const Ms = {};
        for (const qs in ss.shape) {
          const Ps = ss.shape[qs];
          Ms[qs] = lM.create(DM(Ps))
        }
        return new tM({
          ...ss._def,
          shape: () => Ms
        })
      }
      return ss instanceof iM ? new iM({
        ...ss._def,
        type: DM(ss.element)
      }) : ss instanceof lM ? lM.create(DM(ss.unwrap())) : ss instanceof AM ? AM.create(DM(ss.unwrap())) : ss instanceof EM ? EM.create(ss.items.map((ss => DM(ss)))) : ss
    }
    iM.create = (ss, Ms) => new iM({
      type: ss,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: wM.ZodArray,
      ...ls(Ms)
    });
    class tM extends As {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const ss = this._def.shape(),
          Ms = vs.objectKeys(ss);
        return this._cached = {
          shape: ss,
          keys: Ms
        }
      }
      _parse(ss) {
        if (this._getType(ss) !== ds.object) {
          const Ms = this._getOrReturnCtx(ss);
          return Zs(Ms, {
            code: Bs.invalid_type,
            expected: ds.object,
            received: Ms.parsedType
          }), Qs
        }
        const {
          status: Ms,
          ctx: qs
        } = this._processInputParams(ss), {
          shape: Ps,
          keys: as
        } = this._getCached(), Ys = [];
        if (!(this._def.catchall instanceof OM && "strip" === this._def.unknownKeys))
          for (const gs in qs.data) as.includes(gs) || Ys.push(gs);
        const bs = [];
        for (const gs of as) {
          const ss = Ps[gs],
            Ms = qs.data[gs];
          bs.push({
            key: {
              status: "valid",
              value: gs
            },
            value: ss._parse(new Ls(qs, Ms, qs.path, gs)),
            alwaysSet: gs in qs.data
          })
        }
        if (this._def.catchall instanceof OM) {
          const ss = this._def.unknownKeys;
          if ("passthrough" === ss)
            for (const Ms of Ys) bs.push({
              key: {
                status: "valid",
                value: Ms
              },
              value: {
                status: "valid",
                value: qs.data[Ms]
              }
            });
          else if ("strict" === ss) Ys.length > 0 && (Zs(qs, {
            code: Bs.unrecognized_keys,
            keys: Ys
          }), Ms.mB());
          else if ("strip" !== ss) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const ss = this._def.catchall;
          for (const Ms of Ys) {
            const Ps = qs.data[Ms];
            bs.push({
              key: {
                status: "valid",
                value: Ms
              },
              value: ss._parse(new Ls(qs, Ps, qs.path, Ms)),
              alwaysSet: Ms in qs.data
            })
          }
        }
        return qs.common.async ? Promise.resolve().then((async () => {
          const ss = [];
          for (const Ms of bs) {
            const qs = await Ms.key,
              Ps = await Ms.value;
            ss.push({
              key: qs,
              value: Ps,
              alwaysSet: Ms.alwaysSet
            })
          }
          return ss
        })).then((ss => Us.mergeObjectSync(Ms, ss))) : Us.mergeObjectSync(Ms, bs)
      }
      get shape() {
        return this._def.shape()
      }
      strict(ss) {
        return Is.errToObj, new tM({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== ss ? {
            errorMap: (Ms, qs) => {
              var Ps, as, Ys, bs;
              const gs = null !== (Ys = null === (as = (Ps = this._def).errorMap) || void 0 === as ? void 0 : as.call(Ps, Ms, qs).message) && void 0 !== Ys ? Ys : qs.defaultError;
              return "unrecognized_keys" === Ms.code ? {
                message: null !== (bs = Is.errToObj(ss).message) && void 0 !== bs ? bs : gs
              } : {
                message: gs
              }
            }
          } : {}
        })
      }
      strip() {
        return new tM({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new tM({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(ss) {
        return new tM({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...ss
          })
        })
      }
      merge(ss) {
        return new tM({
          unknownKeys: ss._def.unknownKeys,
          catchall: ss._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...ss._def.shape()
          }),
          typeName: wM.ZodObject
        })
      }
      setKey(ss, Ms) {
        return this.augment({
          [ss]: Ms
        })
      }
      catchall(ss) {
        return new tM({
          ...this._def,
          catchall: ss
        })
      }
      Jo(ss) {
        const Ms = {};
        return vs.objectKeys(ss).forEach((qs => {
          ss[qs] && this.shape[qs] && (Ms[qs] = this.shape[qs])
        })), new tM({
          ...this._def,
          shape: () => Ms
        })
      }
      omit(ss) {
        const Ms = {};
        return vs.objectKeys(this.shape).forEach((qs => {
          ss[qs] || (Ms[qs] = this.shape[qs])
        })), new tM({
          ...this._def,
          shape: () => Ms
        })
      }
      deepPartial() {
        return DM(this)
      }
      partial(ss) {
        const Ms = {};
        return vs.objectKeys(this.shape).forEach((qs => {
          const Ps = this.shape[qs];
          ss && !ss[qs] ? Ms[qs] = Ps : Ms[qs] = Ps.optional()
        })), new tM({
          ...this._def,
          shape: () => Ms
        })
      }
      required(ss) {
        const Ms = {};
        return vs.objectKeys(this.shape).forEach((qs => {
          if (ss && !ss[qs]) Ms[qs] = this.shape[qs];
          else {
            let ss = this.shape[qs];
            for (; ss instanceof lM;) ss = ss._def.innerType;
            Ms[qs] = ss
          }
        })), new tM({
          ...this._def,
          shape: () => Ms
        })
      }
      keyof() {
        return IM(vs.objectKeys(this.shape))
      }
    }
    tM.create = (ss, Ms) => new tM({
      shape: () => ss,
      unknownKeys: "strip",
      catchall: OM.create(),
      typeName: wM.ZodObject,
      ...ls(Ms)
    }), tM.strictCreate = (ss, Ms) => new tM({
      shape: () => ss,
      unknownKeys: "strict",
      catchall: OM.create(),
      typeName: wM.ZodObject,
      ...ls(Ms)
    }), tM.lazycreate = (ss, Ms) => new tM({
      shape: ss,
      unknownKeys: "strip",
      catchall: OM.create(),
      typeName: wM.ZodObject,
      ...ls(Ms)
    });
    class GM extends As {
      _parse(ss) {
        const {
          ctx: Ms
        } = this._processInputParams(ss), qs = this._def.options;
        if (Ms.common.async) return Promise.all(qs.map((async ss => {
          const qs = {
            ...Ms,
            common: {
              ...Ms.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await ss._parseAsync({
              data: Ms.data,
              path: Ms.path,
              parent: qs
            }),
            ctx: qs
          }
        }))).then((function(ss) {
          for (const Ms of ss)
            if ("valid" === Ms.result.status) return Ms.result;
          for (const Ps of ss)
            if ("mB" === Ps.result.status) return Ms.common.issues.push(...Ps.ctx.common.issues), Ps.result;
          const qs = ss.map((ss => new Os(ss.ctx.common.issues)));
          return Zs(Ms, {
            code: Bs.invalid_union,
            unionErrors: qs
          }), Qs
        }));
        {
          let ss;
          const Ps = [];
          for (const Ys of qs) {
            const qs = {
                ...Ms,
                common: {
                  ...Ms.common,
                  issues: []
                },
                parent: null
              },
              as = Ys._parseSync({
                data: Ms.data,
                path: Ms.path,
                parent: qs
              });
            if ("valid" === as.status) return as;
            "mB" !== as.status || ss || (ss = {
              result: as,
              ctx: qs
            }), qs.common.issues.length && Ps.push(qs.common.issues)
          }
          if (ss) return Ms.common.issues.push(...ss.ctx.common.issues), ss.result;
          const as = Ps.map((ss => new Os(ss)));
          return Zs(Ms, {
            code: Bs.invalid_union,
            unionErrors: as
          }), Qs
        }
      }
      get options() {
        return this._def.options
      }
    }
    GM.create = (ss, Ms) => new GM({
      options: ss,
      typeName: wM.ZodUnion,
      ...ls(Ms)
    });
    const ZM = ss => ss instanceof KM ? ZM(ss.schema) : ss instanceof TM ? ZM(ss.innerType()) : ss instanceof nM ? [ss.value] : ss instanceof kM ? ss.options : ss instanceof xM ? vs.objectValues(ss.enum) : ss instanceof fM ? ZM(ss._def.innerType) : ss instanceof XM ? [void 0] : ss instanceof dM ? [null] : ss instanceof lM ? [void 0, ...ZM(ss.unwrap())] : ss instanceof AM ? [null, ...ZM(ss.unwrap())] : ss instanceof eM || ss instanceof NM ? ZM(ss.unwrap()) : ss instanceof RM ? ZM(ss._def.innerType) : [];
    class UM extends As {
      _parse(ss) {
        const {
          ctx: Ms
        } = this._processInputParams(ss);
        if (Ms.parsedType !== ds.object) return Zs(Ms, {
          code: Bs.invalid_type,
          expected: ds.object,
          received: Ms.parsedType
        }), Qs;
        const qs = this.discriminator,
          Ps = Ms.data[qs],
          as = this.optionsMap.get(Ps);
        return as ? Ms.common.async ? as._parseAsync({
          data: Ms.data,
          path: Ms.path,
          parent: Ms
        }) : as._parseSync({
          data: Ms.data,
          path: Ms.path,
          parent: Ms
        }) : (Zs(Ms, {
          code: Bs.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [qs]
        }), Qs)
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
      static create(ss, Ms, qs) {
        const Ps = new Map;
        for (const as of Ms) {
          const Ms = ZM(as.shape[ss]);
          if (!Ms.length) throw new Error(`A discriminator value for key \`${ss}\` could not be extracted from all schema options`);
          for (const qs of Ms) {
            if (Ps.has(qs)) throw new Error(`Discriminator property ${String(ss)} has duplicate value ${String(qs)}`);
            Ps.set(qs, as)
          }
        }
        return new UM({
          typeName: wM.ZodDiscriminatedUnion,
          discriminator: ss,
          options: Ms,
          optionsMap: Ps,
          ...ls(qs)
        })
      }
    }

    function QM(ss, Ms) {
      const qs = os(ss),
        Ps = os(Ms);
      if (ss === Ms) return {
        valid: !0,
        data: ss
      };
      if (qs === ds.object && Ps === ds.object) {
        const qs = vs.objectKeys(Ms),
          Ps = vs.objectKeys(ss).filter((ss => -1 !== qs.indexOf(ss))),
          as = {
            ...ss,
            ...Ms
          };
        for (const Ys of Ps) {
          const qs = QM(ss[Ys], Ms[Ys]);
          if (!qs.valid) return {
            valid: !1
          };
          as[Ys] = qs.data
        }
        return {
          valid: !0,
          data: as
        }
      }
      if (qs === ds.array && Ps === ds.array) {
        if (ss.length !== Ms.length) return {
          valid: !1
        };
        const qs = [];
        for (let Ps = 0; Ps < ss.length; Ps++) {
          const as = QM(ss[Ps], Ms[Ps]);
          if (!as.valid) return {
            valid: !1
          };
          qs.push(as.data)
        }
        return {
          valid: !0,
          data: qs
        }
      }
      return qs === ds.date && Ps === ds.date && +ss === +Ms ? {
        valid: !0,
        data: ss
      } : {
        valid: !1
      }
    }
    class WM extends As {
      _parse(ss) {
        const {
          status: Ms,
          ctx: qs
        } = this._processInputParams(ss), Ps = (ss, Ps) => {
          if (cs(ss) || cs(Ps)) return Qs;
          const as = QM(ss.value, Ps.value);
          return as.valid ? ((Ss(ss) || Ss(Ps)) && Ms.mB(), {
            status: Ms.value,
            value: as.data
          }) : (Zs(qs, {
            code: Bs.invalid_intersection_types
          }), Qs)
        };
        return qs.common.async ? Promise.all([this._def.left._parseAsync({
          data: qs.data,
          path: qs.path,
          parent: qs
        }), this._def.right._parseAsync({
          data: qs.data,
          path: qs.path,
          parent: qs
        })]).then((ss => {
          let [Ms, qs] = ss;
          return Ps(Ms, qs)
        })) : Ps(this._def.left._parseSync({
          data: qs.data,
          path: qs.path,
          parent: qs
        }), this._def.right._parseSync({
          data: qs.data,
          path: qs.path,
          parent: qs
        }))
      }
    }
    WM.create = (ss, Ms, qs) => new WM({
      left: ss,
      right: Ms,
      typeName: wM.ZodIntersection,
      ...ls(qs)
    });
    class EM extends As {
      _parse(ss) {
        const {
          status: Ms,
          ctx: qs
        } = this._processInputParams(ss);
        if (qs.parsedType !== ds.array) return Zs(qs, {
          code: Bs.invalid_type,
          expected: ds.array,
          received: qs.parsedType
        }), Qs;
        if (qs.data.length < this._def.items.length) return Zs(qs, {
          code: Bs.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), Qs;
        !this._def.rest && qs.data.length > this._def.items.length && (Zs(qs, {
          code: Bs.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), Ms.mB());
        const Ps = [...qs.data].map(((ss, Ms) => {
          const Ps = this._def.items[Ms] || this._def.rest;
          return Ps ? Ps._parse(new Ls(qs, ss, qs.path, Ms)) : null
        })).filter((ss => !!ss));
        return qs.common.async ? Promise.all(Ps).then((ss => Us.mergeArray(Ms, ss))) : Us.mergeArray(Ms, Ps)
      }
      get items() {
        return this._def.items
      }
      rest(ss) {
        return new EM({
          ...this._def,
          rest: ss
        })
      }
    }
    EM.create = (ss, Ms) => {
      if (!Array.isArray(ss)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new EM({
        items: ss,
        typeName: wM.ZodTuple,
        rest: null,
        ...ls(Ms)
      })
    };
    class cM extends As {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(ss) {
        const {
          status: Ms,
          ctx: qs
        } = this._processInputParams(ss);
        if (qs.parsedType !== ds.object) return Zs(qs, {
          code: Bs.invalid_type,
          expected: ds.object,
          received: qs.parsedType
        }), Qs;
        const Ps = [],
          as = this._def.keyType,
          Ys = this._def.valueType;
        for (const bs in qs.data) Ps.push({
          key: as._parse(new Ls(qs, bs, qs.path, bs)),
          value: Ys._parse(new Ls(qs, qs.data[bs], qs.path, bs)),
          alwaysSet: bs in qs.data
        });
        return qs.common.async ? Us.mergeObjectAsync(Ms, Ps) : Us.mergeObjectSync(Ms, Ps)
      }
      get element() {
        return this._def.valueType
      }
      static create(ss, Ms, qs) {
        return new cM(Ms instanceof As ? {
          keyType: ss,
          valueType: Ms,
          typeName: wM.ZodRecord,
          ...ls(qs)
        } : {
          keyType: aM.create(),
          valueType: ss,
          typeName: wM.ZodRecord,
          ...ls(Ms)
        })
      }
    }
    class SM extends As {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(ss) {
        const {
          status: Ms,
          ctx: qs
        } = this._processInputParams(ss);
        if (qs.parsedType !== ds.map) return Zs(qs, {
          code: Bs.invalid_type,
          expected: ds.map,
          received: qs.parsedType
        }), Qs;
        const Ps = this._def.keyType,
          as = this._def.valueType,
          Ys = [...qs.data.entries()].map(((ss, Ms) => {
            let [Ys, bs] = ss;
            return {
              key: Ps._parse(new Ls(qs, Ys, qs.path, [Ms, "key"])),
              value: as._parse(new Ls(qs, bs, qs.path, [Ms, "value"]))
            }
          }));
        if (qs.common.async) {
          const ss = new Map;
          return Promise.resolve().then((async () => {
            for (const qs of Ys) {
              const Ps = await qs.key,
                as = await qs.value;
              if ("aborted" === Ps.status || "aborted" === as.status) return Qs;
              "mB" !== Ps.status && "mB" !== as.status || Ms.mB(), ss.set(Ps.value, as.value)
            }
            return {
              status: Ms.value,
              value: ss
            }
          }))
        } {
          const ss = new Map;
          for (const qs of Ys) {
            const Ps = qs.key,
              as = qs.value;
            if ("aborted" === Ps.status || "aborted" === as.status) return Qs;
            "mB" !== Ps.status && "mB" !== as.status || Ms.mB(), ss.set(Ps.value, as.value)
          }
          return {
            status: Ms.value,
            value: ss
          }
        }
      }
    }
    SM.create = (ss, Ms, qs) => new SM({
      valueType: Ms,
      keyType: ss,
      typeName: wM.ZodMap,
      ...ls(qs)
    });
    class pM extends As {
      _parse(ss) {
        const {
          status: Ms,
          ctx: qs
        } = this._processInputParams(ss);
        if (qs.parsedType !== ds.set) return Zs(qs, {
          code: Bs.invalid_type,
          expected: ds.set,
          received: qs.parsedType
        }), Qs;
        const Ps = this._def;
        null !== Ps.minSize && qs.data.size < Ps.minSize.value && (Zs(qs, {
          code: Bs.too_small,
          minimum: Ps.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: Ps.minSize.message
        }), Ms.mB()), null !== Ps.maxSize && qs.data.size > Ps.maxSize.value && (Zs(qs, {
          code: Bs.too_big,
          maximum: Ps.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: Ps.maxSize.message
        }), Ms.mB());
        const as = this._def.valueType;

        function Ys(ss) {
          const qs = new Set;
          for (const Ps of ss) {
            if ("aborted" === Ps.status) return Qs;
            "mB" === Ps.status && Ms.mB(), qs.add(Ps.value)
          }
          return {
            status: Ms.value,
            value: qs
          }
        }
        const bs = [...qs.data.values()].map(((ss, Ms) => as._parse(new Ls(qs, ss, qs.path, Ms))));
        return qs.common.async ? Promise.all(bs).then((ss => Ys(ss))) : Ys(bs)
      }
      min(ss, Ms) {
        return new pM({
          ...this._def,
          minSize: {
            value: ss,
            message: Is.toString(Ms)
          }
        })
      }
      max(ss, Ms) {
        return new pM({
          ...this._def,
          maxSize: {
            value: ss,
            message: Is.toString(Ms)
          }
        })
      }
      size(ss, Ms) {
        return this.min(ss, Ms).max(ss, Ms)
      }
      nonempty(ss) {
        return this.min(1, ss)
      }
    }
    pM.create = (ss, Ms) => new pM({
      valueType: ss,
      minSize: null,
      maxSize: null,
      typeName: wM.ZodSet,
      ...ls(Ms)
    });
    class HM extends As {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(ss) {
        const {
          ctx: Ms
        } = this._processInputParams(ss);
        if (Ms.parsedType !== ds.function) return Zs(Ms, {
          code: Bs.invalid_type,
          expected: ds.function,
          received: Ms.parsedType
        }), Qs;

        function qs(ss, qs) {
          return Gs({
            data: ss,
            path: Ms.path,
            errorMaps: [Ms.common.contextualErrorMap, Ms.schemaErrorMap, ts(), is].filter((ss => !!ss)),
            issueData: {
              code: Bs.invalid_arguments,
              argumentsError: qs
            }
          })
        }

        function Ps(ss, qs) {
          return Gs({
            data: ss,
            path: Ms.path,
            errorMaps: [Ms.common.contextualErrorMap, Ms.schemaErrorMap, ts(), is].filter((ss => !!ss)),
            issueData: {
              code: Bs.invalid_return_type,
              returnTypeError: qs
            }
          })
        }
        const as = {
            errorMap: Ms.common.contextualErrorMap
          },
          Ys = Ms.data;
        if (this._def.returns instanceof LM) {
          const ss = this;
          return Es((async function() {
            for (var Ms = arguments.length, bs = new Array(Ms), gs = 0; gs < Ms; gs++) bs[gs] = arguments[gs];
            const vs = new Os([]),
              Fs = await ss._def.args.parseAsync(bs, as).catch((ss => {
                throw vs.addIssue(qs(bs, ss)), vs
              })),
              zs = await Reflect.apply(Ys, this, Fs);
            return await ss._def.returns._def.type.parseAsync(zs, as).catch((ss => {
              throw vs.addIssue(Ps(zs, ss)), vs
            }))
          }))
        } {
          const ss = this;
          return Es((function() {
            for (var Ms = arguments.length, bs = new Array(Ms), gs = 0; gs < Ms; gs++) bs[gs] = arguments[gs];
            const vs = ss._def.args.safeParse(bs, as);
            if (!vs.success) throw new Os([qs(bs, vs.error)]);
            const Fs = Reflect.apply(Ys, this, vs.data),
              zs = ss._def.returns.safeParse(Fs, as);
            if (!zs.success) throw new Os([Ps(Fs, zs.error)]);
            return zs.data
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
        for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
        return new HM({
          ...this._def,
          args: EM.create(Ms).rest(BM.create())
        })
      }
      returns(ss) {
        return new HM({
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
      static create(ss, Ms, qs) {
        return new HM({
          args: ss || EM.create([]).rest(BM.create()),
          returns: Ms || BM.create(),
          typeName: wM.ZodFunction,
          ...ls(qs)
        })
      }
    }
    class KM extends As {
      get schema() {
        return this._def.getter()
      }
      _parse(ss) {
        const {
          ctx: Ms
        } = this._processInputParams(ss);
        return this._def.getter()._parse({
          data: Ms.data,
          path: Ms.path,
          parent: Ms
        })
      }
    }
    KM.create = (ss, Ms) => new KM({
      getter: ss,
      typeName: wM.ZodLazy,
      ...ls(Ms)
    });
    class nM extends As {
      _parse(ss) {
        if (ss.data !== this._def.value) {
          const Ms = this._getOrReturnCtx(ss);
          return Zs(Ms, {
            received: Ms.data,
            code: Bs.invalid_literal,
            expected: this._def.value
          }), Qs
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

    function IM(ss, Ms) {
      return new kM({
        values: ss,
        typeName: wM.ZodEnum,
        ...ls(Ms)
      })
    }
    nM.create = (ss, Ms) => new nM({
      value: ss,
      typeName: wM.ZodLiteral,
      ...ls(Ms)
    });
    class kM extends As {
      constructor() {
        super(...arguments), ks.set(this, void 0)
      }
      _parse(ss) {
        if ("string" !== typeof ss.data) {
          const Ms = this._getOrReturnCtx(ss),
            qs = this._def.values;
          return Zs(Ms, {
            expected: vs.joinValues(qs),
            received: Ms.parsedType,
            code: Bs.invalid_type
          }), Qs
        }
        if (Ks(this, ks) || ns(this, ks, new Set(this._def.values)), !Ks(this, ks).has(ss.data)) {
          const Ms = this._getOrReturnCtx(ss),
            qs = this._def.values;
          return Zs(Ms, {
            received: Ms.data,
            code: Bs.invalid_enum_value,
            options: qs
          }), Qs
        }
        return Es(ss.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const ss = {};
        for (const Ms of this._def.values) ss[Ms] = Ms;
        return ss
      }
      get Values() {
        const ss = {};
        for (const Ms of this._def.values) ss[Ms] = Ms;
        return ss
      }
      get Enum() {
        const ss = {};
        for (const Ms of this._def.values) ss[Ms] = Ms;
        return ss
      }
      extract(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return kM.create(ss, {
          ...this._def,
          ...Ms
        })
      }
      exclude(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return kM.create(this.options.filter((Ms => !ss.includes(Ms))), {
          ...this._def,
          ...Ms
        })
      }
    }
    ks = new WeakMap, kM.create = IM;
    class xM extends As {
      constructor() {
        super(...arguments), xs.set(this, void 0)
      }
      _parse(ss) {
        const Ms = vs.getValidEnumValues(this._def.values),
          qs = this._getOrReturnCtx(ss);
        if (qs.parsedType !== ds.string && qs.parsedType !== ds.number) {
          const ss = vs.objectValues(Ms);
          return Zs(qs, {
            expected: vs.joinValues(ss),
            received: qs.parsedType,
            code: Bs.invalid_type
          }), Qs
        }
        if (Ks(this, xs) || ns(this, xs, new Set(vs.getValidEnumValues(this._def.values))), !Ks(this, xs).has(ss.data)) {
          const ss = vs.objectValues(Ms);
          return Zs(qs, {
            received: qs.data,
            code: Bs.invalid_enum_value,
            options: ss
          }), Qs
        }
        return Es(ss.data)
      }
      get enum() {
        return this._def.values
      }
    }
    xs = new WeakMap, xM.create = (ss, Ms) => new xM({
      values: ss,
      typeName: wM.ZodNativeEnum,
      ...ls(Ms)
    });
    class LM extends As {
      unwrap() {
        return this._def.type
      }
      _parse(ss) {
        const {
          ctx: Ms
        } = this._processInputParams(ss);
        if (Ms.parsedType !== ds.promise && !1 === Ms.common.async) return Zs(Ms, {
          code: Bs.invalid_type,
          expected: ds.promise,
          received: Ms.parsedType
        }), Qs;
        const qs = Ms.parsedType === ds.promise ? Ms.data : Promise.resolve(Ms.data);
        return Es(qs.then((ss => this._def.type.parseAsync(ss, {
          path: Ms.path,
          errorMap: Ms.common.contextualErrorMap
        }))))
      }
    }
    LM.create = (ss, Ms) => new LM({
      type: ss,
      typeName: wM.ZodPromise,
      ...ls(Ms)
    });
    class TM extends As {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === wM.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(ss) {
        const {
          status: Ms,
          ctx: qs
        } = this._processInputParams(ss), Ps = this._def.effect || null, as = {
          addIssue: ss => {
            Zs(qs, ss), ss.fatal ? Ms.abort() : Ms.mB()
          },
          get path() {
            return qs.path
          }
        };
        if (as.addIssue = as.addIssue.bind(as), "preprocess" === Ps.type) {
          const ss = Ps.transform(qs.data, as);
          if (qs.common.async) return Promise.resolve(ss).then((async ss => {
            if ("aborted" === Ms.value) return Qs;
            const Ps = await this._def.schema._parseAsync({
              data: ss,
              path: qs.path,
              parent: qs
            });
            return "aborted" === Ps.status ? Qs : "mB" === Ps.status || "mB" === Ms.value ? Ws(Ps.value) : Ps
          }));
          {
            if ("aborted" === Ms.value) return Qs;
            const Ps = this._def.schema._parseSync({
              data: ss,
              path: qs.path,
              parent: qs
            });
            return "aborted" === Ps.status ? Qs : "mB" === Ps.status || "mB" === Ms.value ? Ws(Ps.value) : Ps
          }
        }
        if ("refinement" === Ps.type) {
          const ss = ss => {
            const Ms = Ps.refinement(ss, as);
            if (qs.common.async) return Promise.resolve(Ms);
            if (Ms instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return ss
          };
          if (!1 === qs.common.async) {
            const Ps = this._def.schema._parseSync({
              data: qs.data,
              path: qs.path,
              parent: qs
            });
            return "aborted" === Ps.status ? Qs : ("mB" === Ps.status && Ms.mB(), ss(Ps.value), {
              status: Ms.value,
              value: Ps.value
            })
          }
          return this._def.schema._parseAsync({
            data: qs.data,
            path: qs.path,
            parent: qs
          }).then((qs => "aborted" === qs.status ? Qs : ("mB" === qs.status && Ms.mB(), ss(qs.value).then((() => ({
            status: Ms.value,
            value: qs.value
          }))))))
        }
        if ("transform" === Ps.type) {
          if (!1 === qs.common.async) {
            const ss = this._def.schema._parseSync({
              data: qs.data,
              path: qs.path,
              parent: qs
            });
            if (!ps(ss)) return ss;
            const Ys = Ps.transform(ss.value, as);
            if (Ys instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: Ms.value,
              value: Ys
            }
          }
          return this._def.schema._parseAsync({
            data: qs.data,
            path: qs.path,
            parent: qs
          }).then((ss => ps(ss) ? Promise.resolve(Ps.transform(ss.value, as)).then((ss => ({
            status: Ms.value,
            value: ss
          }))) : ss))
        }
        vs.assertNever(Ps)
      }
    }
    TM.create = (ss, Ms, qs) => new TM({
      schema: ss,
      typeName: wM.ZodEffects,
      effect: Ms,
      ...ls(qs)
    }), TM.createWithPreprocess = (ss, Ms, qs) => new TM({
      schema: Ms,
      effect: {
        type: "preprocess",
        transform: ss
      },
      typeName: wM.ZodEffects,
      ...ls(qs)
    });
    class lM extends As {
      _parse(ss) {
        return this._getType(ss) === ds.undefined ? Es(void 0) : this._def.innerType._parse(ss)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    lM.create = (ss, Ms) => new lM({
      innerType: ss,
      typeName: wM.ZodOptional,
      ...ls(Ms)
    });
    class AM extends As {
      _parse(ss) {
        return this._getType(ss) === ds.null ? Es(null) : this._def.innerType._parse(ss)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    AM.create = (ss, Ms) => new AM({
      innerType: ss,
      typeName: wM.ZodNullable,
      ...ls(Ms)
    });
    class fM extends As {
      _parse(ss) {
        const {
          ctx: Ms
        } = this._processInputParams(ss);
        let qs = Ms.data;
        return Ms.parsedType === ds.undefined && (qs = this._def.defaultValue()), this._def.innerType._parse({
          data: qs,
          path: Ms.path,
          parent: Ms
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    fM.create = (ss, Ms) => new fM({
      innerType: ss,
      typeName: wM.ZodDefault,
      defaultValue: "function" === typeof Ms.default ? Ms.default : () => Ms.default,
      ...ls(Ms)
    });
    class RM extends As {
      _parse(ss) {
        const {
          ctx: Ms
        } = this._processInputParams(ss), qs = {
          ...Ms,
          common: {
            ...Ms.common,
            issues: []
          }
        }, Ps = this._def.innerType._parse({
          data: qs.data,
          path: qs.path,
          parent: {
            ...qs
          }
        });
        return Hs(Ps) ? Ps.then((ss => ({
          status: "valid",
          value: "valid" === ss.status ? ss.value : this._def.catchValue({
            get error() {
              return new Os(qs.common.issues)
            },
            input: qs.data
          })
        }))) : {
          status: "valid",
          value: "valid" === Ps.status ? Ps.value : this._def.catchValue({
            get error() {
              return new Os(qs.common.issues)
            },
            input: qs.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    RM.create = (ss, Ms) => new RM({
      innerType: ss,
      typeName: wM.ZodCatch,
      catchValue: "function" === typeof Ms.catch ? Ms.catch : () => Ms.catch,
      ...ls(Ms)
    });
    class yM extends As {
      _parse(ss) {
        if (this._getType(ss) !== ds.nan) {
          const Ms = this._getOrReturnCtx(ss);
          return Zs(Ms, {
            code: Bs.invalid_type,
            expected: ds.nan,
            received: Ms.parsedType
          }), Qs
        }
        return {
          status: "valid",
          value: ss.data
        }
      }
    }
    yM.create = ss => new yM({
      typeName: wM.ZodNaN,
      ...ls(ss)
    });
    const CM = Symbol("zod_brand");
    class eM extends As {
      _parse(ss) {
        const {
          ctx: Ms
        } = this._processInputParams(ss), qs = Ms.data;
        return this._def.type._parse({
          data: qs,
          path: Ms.path,
          parent: Ms
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class hM extends As {
      _parse(ss) {
        const {
          status: Ms,
          ctx: qs
        } = this._processInputParams(ss);
        if (qs.common.async) {
          return (async () => {
            const ss = await this._def.in._parseAsync({
              data: qs.data,
              path: qs.path,
              parent: qs
            });
            return "aborted" === ss.status ? Qs : "mB" === ss.status ? (Ms.mB(), Ws(ss.value)) : this._def.out._parseAsync({
              data: ss.value,
              path: qs.path,
              parent: qs
            })
          })()
        } {
          const ss = this._def.in._parseSync({
            data: qs.data,
            path: qs.path,
            parent: qs
          });
          return "aborted" === ss.status ? Qs : "mB" === ss.status ? (Ms.mB(), {
            status: "mB",
            value: ss.value
          }) : this._def.out._parseSync({
            data: ss.value,
            path: qs.path,
            parent: qs
          })
        }
      }
      static create(ss, Ms) {
        return new hM({
          in: ss,
          out: Ms,
          typeName: wM.ZodPipeline
        })
      }
    }
    class NM extends As {
      _parse(ss) {
        const Ms = this._def.innerType._parse(ss),
          qs = ss => (ps(ss) && (ss.value = Object.freeze(ss.value)), ss);
        return Hs(Ms) ? Ms.then((ss => qs(ss))) : qs(Ms)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function uM(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        qs = arguments.length > 2 ? arguments[2] : void 0;
      return ss ? oM.create().superRefine(((Ps, as) => {
        var Ys, bs;
        if (!ss(Ps)) {
          const ss = "function" === typeof Ms ? Ms(Ps) : "string" === typeof Ms ? {
              message: Ms
            } : Ms,
            gs = null === (bs = null !== (Ys = ss.fatal) && void 0 !== Ys ? Ys : qs) || void 0 === bs || bs,
            vs = "string" === typeof ss ? {
              message: ss
            } : ss;
          as.addIssue({
            code: "custom",
            ...vs,
            fatal: gs
          })
        }
      })) : oM.create()
    }
    NM.create = (ss, Ms) => new NM({
      innerType: ss,
      typeName: wM.ZodReadonly,
      ...ls(Ms)
    });
    const VM = {
      object: tM.lazycreate
    };
    var wM;
    ! function(ss) {
      ss.ZodString = "ZodString", ss.ZodNumber = "ZodNumber", ss.ZodNaN = "ZodNaN", ss.ZodBigInt = "ZodBigInt", ss.ZodBoolean = "ZodBoolean", ss.ZodDate = "ZodDate", ss.ZodSymbol = "ZodSymbol", ss.ZodUndefined = "ZodUndefined", ss.ZodNull = "ZodNull", ss.ZodAny = "ZodAny", ss.ZodUnknown = "ZodUnknown", ss.ZodNever = "ZodNever", ss.ZodVoid = "ZodVoid", ss.ZodArray = "ZodArray", ss.ZodObject = "ZodObject", ss.ZodUnion = "ZodUnion", ss.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", ss.ZodIntersection = "ZodIntersection", ss.ZodTuple = "ZodTuple", ss.ZodRecord = "ZodRecord", ss.ZodMap = "ZodMap", ss.ZodSet = "ZodSet", ss.ZodFunction = "ZodFunction", ss.ZodLazy = "ZodLazy", ss.ZodLiteral = "ZodLiteral", ss.ZodEnum = "ZodEnum", ss.ZodEffects = "ZodEffects", ss.ZodNativeEnum = "ZodNativeEnum", ss.ZodOptional = "ZodOptional", ss.ZodNullable = "ZodNullable", ss.ZodDefault = "ZodDefault", ss.ZodCatch = "ZodCatch", ss.ZodPromise = "ZodPromise", ss.ZodBranded = "ZodBranded", ss.ZodPipeline = "ZodPipeline", ss.ZodReadonly = "ZodReadonly"
    }(wM || (wM = {}));
    const rM = aM.create,
      jM = bM.create,
      mM = yM.create,
      sq = gM.create,
      Mq = vM.create,
      qq = FM.create,
      Pq = zM.create,
      aq = XM.create,
      Yq = dM.create,
      bq = oM.create,
      gq = BM.create,
      vq = OM.create,
      Fq = JM.create,
      zq = iM.create,
      Xq = tM.create,
      dq = tM.strictCreate,
      oq = GM.create,
      Bq = UM.create,
      Oq = WM.create,
      Jq = EM.create,
      iq = cM.create,
      Dq = SM.create,
      tq = pM.create,
      Gq = HM.create,
      Zq = KM.create,
      Uq = nM.create,
      Qq = kM.create,
      Wq = xM.create,
      Eq = LM.create,
      cq = TM.create,
      Sq = lM.create,
      pq = AM.create,
      Hq = TM.createWithPreprocess,
      Kq = hM.create,
      nq = {
        string: ss => aM.create({
          ...ss,
          coerce: !0
        }),
        number: ss => bM.create({
          ...ss,
          coerce: !0
        }),
        boolean: ss => vM.create({
          ...ss,
          coerce: !0
        }),
        bigint: ss => gM.create({
          ...ss,
          coerce: !0
        }),
        date: ss => FM.create({
          ...ss,
          coerce: !0
        })
      },
      Iq = Qs;
    var kq, xq = Object.freeze({
        __proto__: null,
        defaultErrorMap: is,
        setErrorMap: function(ss) {
          Ds = ss
        },
        getErrorMap: ts,
        makeIssue: Gs,
        EMPTY_PATH: [],
        addIssueToContext: Zs,
        ParseStatus: Us,
        INVALID: Qs,
        DIRTY: Ws,
        OK: Es,
        isAborted: cs,
        isDirty: Ss,
        isValid: ps,
        isAsync: Hs,
        get util() {
          return vs
        },
        get objectUtil() {
          return Fs
        },
        ZodParsedType: ds,
        getParsedType: os,
        ZodType: As,
        datetimeRegex: qM,
        ZodString: aM,
        ZodNumber: bM,
        ZodBigInt: gM,
        ZodBoolean: vM,
        ZodDate: FM,
        ZodSymbol: zM,
        ZodUndefined: XM,
        ZodNull: dM,
        ZodAny: oM,
        ZodUnknown: BM,
        ZodNever: OM,
        ZodVoid: JM,
        ZodArray: iM,
        ZodObject: tM,
        ZodUnion: GM,
        ZodDiscriminatedUnion: UM,
        ZodIntersection: WM,
        ZodTuple: EM,
        ZodRecord: cM,
        ZodMap: SM,
        ZodSet: pM,
        ZodFunction: HM,
        ZodLazy: KM,
        ZodLiteral: nM,
        ZodEnum: kM,
        ZodNativeEnum: xM,
        ZodPromise: LM,
        ZodEffects: TM,
        ZodTransformer: TM,
        ZodOptional: lM,
        ZodNullable: AM,
        ZodDefault: fM,
        ZodCatch: RM,
        ZodNaN: yM,
        BRAND: CM,
        ZodBranded: eM,
        ZodPipeline: hM,
        ZodReadonly: NM,
        custom: uM,
        Schema: As,
        ZodSchema: As,
        late: VM,
        get ZodFirstPartyTypeKind() {
          return wM
        },
        coerce: nq,
        any: bq,
        array: zq,
        bigint: sq,
        boolean: Mq,
        date: qq,
        discriminatedUnion: Bq,
        effect: cq,
        enum: Qq,
        function: Gq,
        instanceof: function(ss) {
          return uM((Ms => Ms instanceof ss), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${ss.name}`
          })
        },
        intersection: Oq,
        lazy: Zq,
        literal: Uq,
        map: Dq,
        nan: mM,
        nativeEnum: Wq,
        never: vq,
        null: Yq,
        nullable: pq,
        number: jM,
        object: Xq,
        oboolean: () => Mq().optional(),
        onumber: () => jM().optional(),
        optional: Sq,
        ostring: () => rM().optional(),
        pipeline: Kq,
        preprocess: Hq,
        promise: Eq,
        record: iq,
        set: tq,
        strictObject: dq,
        string: rM,
        symbol: Pq,
        transformer: cq,
        tuple: Jq,
        undefined: aq,
        union: oq,
        unknown: gq,
        void: Fq,
        NEVER: Iq,
        ZodIssueCode: Bs,
        quotelessJson: ss => JSON.stringify(ss, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: Os
      }),
      Lq = {
        exports: {}
      };
    var Tq = (kq || (kq = 1, function(ss) {
        var Ms = function(ss) {
          var qs = 1e7,
            Ps = 9007199254740992,
            as = ds(Ps),
            Ys = "0123456789abcdefghijklmnopqrstuvwxyz",
            bs = "function" === typeof BigInt;

          function gs(ss, Ms, qs, Ps) {
            return "undefined" === typeof ss ? gs[0] : "undefined" === typeof Ms || 10 === +Ms && !qs ? ms(ss) : Ns(ss, Ms, qs, Ps)
          }

          function vs(ss, Ms) {
            this.value = ss, this.sign = Ms, this.isSmall = !1
          }

          function Fs(ss) {
            this.value = ss, this.sign = ss < 0, this.isSmall = !0
          }

          function zs(ss) {
            this.value = ss
          }

          function Xs(ss) {
            return -Ps < ss && ss < Ps
          }

          function ds(ss) {
            return ss < 1e7 ? [ss] : ss < 1e14 ? [ss % 1e7, Math.floor(ss / 1e7)] : [ss % 1e7, Math.floor(ss / 1e7) % 1e7, Math.floor(ss / 1e14)]
          }

          function os(ss) {
            Bs(ss);
            var Ms = ss.length;
            if (Ms < 4 && ns(ss, as) < 0) switch (Ms) {
              case 0:
                return 0;
              case 1:
                return ss[0];
              case 2:
                return ss[0] + ss[1] * qs;
              default:
                return ss[0] + (ss[1] + ss[2] * qs) * qs
            }
            return ss
          }

          function Bs(ss) {
            for (var Ms = ss.length; 0 === ss[--Ms];);
            ss.length = Ms + 1
          }

          function Os(ss) {
            for (var Ms = new Array(ss), qs = -1; ++qs < ss;) Ms[qs] = 0;
            return Ms
          }

          function is(ss) {
            return ss > 0 ? Math.floor(ss) : Math.ceil(ss)
          }

          function Ds(ss, Ms) {
            var Ps, as, Ys = ss.length,
              bs = Ms.length,
              gs = new Array(Ys),
              vs = 0,
              Fs = qs;
            for (as = 0; as < bs; as++) vs = (Ps = ss[as] + Ms[as] + vs) >= Fs ? 1 : 0, gs[as] = Ps - vs * Fs;
            for (; as < Ys;) vs = (Ps = ss[as] + vs) === Fs ? 1 : 0, gs[as++] = Ps - vs * Fs;
            return vs > 0 && gs.push(vs), gs
          }

          function ts(ss, Ms) {
            return ss.length >= Ms.length ? Ds(ss, Ms) : Ds(Ms, ss)
          }

          function Gs(ss, Ms) {
            var Ps, as, Ys = ss.length,
              bs = new Array(Ys),
              gs = qs;
            for (as = 0; as < Ys; as++) Ps = ss[as] - gs + Ms, Ms = Math.floor(Ps / gs), bs[as] = Ps - Ms * gs, Ms += 1;
            for (; Ms > 0;) bs[as++] = Ms % gs, Ms = Math.floor(Ms / gs);
            return bs
          }

          function Zs(ss, Ms) {
            var Ps, as, Ys = ss.length,
              bs = Ms.length,
              gs = new Array(Ys),
              vs = 0,
              Fs = qs;
            for (Ps = 0; Ps < bs; Ps++)(as = ss[Ps] - vs - Ms[Ps]) < 0 ? (as += Fs, vs = 1) : vs = 0, gs[Ps] = as;
            for (Ps = bs; Ps < Ys; Ps++) {
              if (!((as = ss[Ps] - vs) < 0)) {
                gs[Ps++] = as;
                break
              }
              as += Fs, gs[Ps] = as
            }
            for (; Ps < Ys; Ps++) gs[Ps] = ss[Ps];
            return Bs(gs), gs
          }

          function Us(ss, Ms, Ps) {
            var as, Ys, bs = ss.length,
              gs = new Array(bs),
              zs = -Ms,
              Xs = qs;
            for (as = 0; as < bs; as++) Ys = ss[as] + zs, zs = Math.floor(Ys / Xs), Ys %= Xs, gs[as] = Ys < 0 ? Ys + Xs : Ys;
            return "number" === typeof(gs = os(gs)) ? (Ps && (gs = -gs), new Fs(gs)) : new vs(gs, Ps)
          }

          function Qs(ss, Ms) {
            var Ps, as, Ys, bs, gs = ss.length,
              vs = Ms.length,
              Fs = Os(gs + vs),
              zs = qs;
            for (Ys = 0; Ys < gs; ++Ys) {
              bs = ss[Ys];
              for (var Xs = 0; Xs < vs; ++Xs) Ps = bs * Ms[Xs] + Fs[Ys + Xs], as = Math.floor(Ps / zs), Fs[Ys + Xs] = Ps - as * zs, Fs[Ys + Xs + 1] += as
            }
            return Bs(Fs), Fs
          }

          function Ws(ss, Ms) {
            var Ps, as, Ys = ss.length,
              bs = new Array(Ys),
              gs = qs,
              vs = 0;
            for (as = 0; as < Ys; as++) Ps = ss[as] * Ms + vs, vs = Math.floor(Ps / gs), bs[as] = Ps - vs * gs;
            for (; vs > 0;) bs[as++] = vs % gs, vs = Math.floor(vs / gs);
            return bs
          }

          function Es(ss, Ms) {
            for (var qs = []; Ms-- > 0;) qs.push(0);
            return qs.concat(ss)
          }

          function cs(ss, Ms) {
            var qs = Math.max(ss.length, Ms.length);
            if (qs <= 30) return Qs(ss, Ms);
            qs = Math.ceil(qs / 2);
            var Ps = ss.slice(qs),
              as = ss.slice(0, qs),
              Ys = Ms.slice(qs),
              bs = Ms.slice(0, qs),
              gs = cs(as, bs),
              vs = cs(Ps, Ys),
              Fs = cs(ts(as, Ps), ts(bs, Ys)),
              zs = ts(ts(gs, Es(Zs(Zs(Fs, gs), vs), qs)), Es(vs, 2 * qs));
            return Bs(zs), zs
          }

          function Ss(ss, Ms, Ps) {
            return new vs(ss < qs ? Ws(Ms, ss) : Qs(Ms, ds(ss)), Ps)
          }

          function ps(ss) {
            var Ms, Ps, as, Ys, bs = ss.length,
              gs = Os(bs + bs),
              vs = qs;
            for (as = 0; as < bs; as++) {
              Ps = 0 - (Ys = ss[as]) * Ys;
              for (var Fs = as; Fs < bs; Fs++) Ms = Ys * ss[Fs] * 2 + gs[as + Fs] + Ps, Ps = Math.floor(Ms / vs), gs[as + Fs] = Ms - Ps * vs;
              gs[as + bs] = Ps
            }
            return Bs(gs), gs
          }

          function Hs(ss, Ms) {
            var Ps, as, Ys, bs, gs = ss.length,
              vs = Os(gs),
              Fs = qs;
            for (Ys = 0, Ps = gs - 1; Ps >= 0; --Ps) Ys = (bs = Ys * Fs + ss[Ps]) - (as = is(bs / Ms)) * Ms, vs[Ps] = 0 | as;
            return [vs, 0 | Ys]
          }

          function Ks(ss, Ms) {
            var Ps, as = ms(Ms);
            if (bs) return [new zs(ss.value / as.value), new zs(ss.value % as.value)];
            var Ys, Xs = ss.value,
              Ds = as.value;
            if (0 === Ds) throw new Error("Cannot divide by zero");
            if (ss.isSmall) return as.isSmall ? [new Fs(is(Xs / Ds)), new Fs(Xs % Ds)] : [gs[0], ss];
            if (as.isSmall) {
              if (1 === Ds) return [ss, gs[0]];
              if (-1 == Ds) return [ss.zJ(), gs[0]];
              var ts = Math.abs(Ds);
              if (ts < qs) {
                Ys = os((Ps = Hs(Xs, ts))[0]);
                var Gs = Ps[1];
                return ss.sign && (Gs = -Gs), "number" === typeof Ys ? (ss.sign !== as.sign && (Ys = -Ys), [new Fs(Ys), new Fs(Gs)]) : [new vs(Ys, ss.sign !== as.sign), new Fs(Gs)]
              }
              Ds = ds(ts)
            }
            var Us = ns(Xs, Ds);
            if (-1 === Us) return [gs[0], ss];
            if (0 === Us) return [gs[ss.sign === as.sign ? 1 : -1], gs[0]];
            Ps = Xs.length + Ds.length <= 200 ? function(ss, Ms) {
              var Ps, as, Ys, bs, gs, vs, Fs, zs = ss.length,
                Xs = Ms.length,
                ds = qs,
                Bs = Os(Ms.length),
                is = Ms[Xs - 1],
                Ds = Math.ceil(ds / (2 * is)),
                ts = Ws(ss, Ds),
                Gs = Ws(Ms, Ds);
              for (ts.length <= zs && ts.push(0), Gs.push(0), is = Gs[Xs - 1], as = zs - Xs; as >= 0; as--) {
                for (Ps = ds - 1, ts[as + Xs] !== is && (Ps = Math.floor((ts[as + Xs] * ds + ts[as + Xs - 1]) / is)), Ys = 0, bs = 0, vs = Gs.length, gs = 0; gs < vs; gs++) Ys += Ps * Gs[gs], Fs = Math.floor(Ys / ds), bs += ts[as + gs] - (Ys - Fs * ds), Ys = Fs, bs < 0 ? (ts[as + gs] = bs + ds, bs = -1) : (ts[as + gs] = bs, bs = 0);
                for (; 0 !== bs;) {
                  for (Ps -= 1, Ys = 0, gs = 0; gs < vs; gs++)(Ys += ts[as + gs] - ds + Gs[gs]) < 0 ? (ts[as + gs] = Ys + ds, Ys = 0) : (ts[as + gs] = Ys, Ys = 1);
                  bs += Ys
                }
                Bs[as] = Ps
              }
              return ts = Hs(ts, Ds)[0], [os(Bs), os(ts)]
            }(Xs, Ds) : function(ss, Ms) {
              for (var Ps, as, Ys, bs, gs, vs = ss.length, Fs = Ms.length, zs = [], Xs = [], ds = qs; vs;)
                if (Xs.unshift(ss[--vs]), Bs(Xs), ns(Xs, Ms) < 0) zs.push(0);
                else {
                  Ys = Xs[(as = Xs.length) - 1] * ds + Xs[as - 2], bs = Ms[Fs - 1] * ds + Ms[Fs - 2], as > Fs && (Ys = (Ys + 1) * ds), Ps = Math.ceil(Ys / bs);
                  do {
                    if (ns(gs = Ws(Ms, Ps), Xs) <= 0) break;
                    Ps--
                  } while (Ps);
                  zs.push(Ps), Xs = Zs(Xs, gs)
                } return zs.reverse(), [os(zs), os(Xs)]
            }(Xs, Ds), Ys = Ps[0];
            var Qs = ss.sign !== as.sign,
              Es = Ps[1],
              cs = ss.sign;
            return "number" === typeof Ys ? (Qs && (Ys = -Ys), Ys = new Fs(Ys)) : Ys = new vs(Ys, Qs), "number" === typeof Es ? (cs && (Es = -Es), Es = new Fs(Es)) : Es = new vs(Es, cs), [Ys, Es]
          }

          function ns(ss, Ms) {
            if (ss.length !== Ms.length) return ss.length > Ms.length ? 1 : -1;
            for (var qs = ss.length - 1; qs >= 0; qs--)
              if (ss[qs] !== Ms[qs]) return ss[qs] > Ms[qs] ? 1 : -1;
            return 0
          }

          function Is(ss) {
            var Ms = ss.abs();
            return !Ms.isUnit() && (!!(Ms.equals(2) || Ms.equals(3) || Ms.equals(5)) || !(Ms.isEven() || Ms.isDivisibleBy(3) || Ms.isDivisibleBy(5)) && (!!Ms.lesser(49) || void 0))
          }

          function ks(ss, qs) {
            for (var Ps, as, Ys, bs = ss.prev(), gs = bs, vs = 0; gs.isEven();) gs = gs.divide(2), vs++;
            ss: for (as = 0; as < qs.length; as++)
              if (!ss.lesser(qs[as]) && !(Ys = Ms(qs[as]).modPow(gs, ss)).isUnit() && !Ys.equals(bs)) {
                for (Ps = vs - 1; 0 != Ps; Ps--) {
                  if ((Ys = Ys.square().mod(ss)).isUnit()) return !1;
                  if (Ys.equals(bs)) continue ss
                }
                return !1
              }
            return !0
          }
          vs.prototype = Object.create(gs.prototype), Fs.prototype = Object.create(gs.prototype), zs.prototype = Object.create(gs.prototype), vs.prototype.add = function(ss) {
            var Ms = ms(ss);
            if (this.sign !== Ms.sign) return this.subtract(Ms.zJ());
            var qs = this.value,
              Ps = Ms.value;
            return Ms.isSmall ? new vs(Gs(qs, Math.abs(Ps)), this.sign) : new vs(ts(qs, Ps), this.sign)
          }, vs.prototype.plus = vs.prototype.add, Fs.prototype.add = function(ss) {
            var Ms = ms(ss),
              qs = this.value;
            if (qs < 0 !== Ms.sign) return this.subtract(Ms.zJ());
            var Ps = Ms.value;
            if (Ms.isSmall) {
              if (Xs(qs + Ps)) return new Fs(qs + Ps);
              Ps = ds(Math.abs(Ps))
            }
            return new vs(Gs(Ps, Math.abs(qs)), qs < 0)
          }, Fs.prototype.plus = Fs.prototype.add, zs.prototype.add = function(ss) {
            return new zs(this.value + ms(ss).value)
          }, zs.prototype.plus = zs.prototype.add, vs.prototype.subtract = function(ss) {
            var Ms = ms(ss);
            if (this.sign !== Ms.sign) return this.add(Ms.zJ());
            var qs = this.value,
              Ps = Ms.value;
            return Ms.isSmall ? Us(qs, Math.abs(Ps), this.sign) : function(ss, Ms, qs) {
              var Ps;
              return ns(ss, Ms) >= 0 ? Ps = Zs(ss, Ms) : (Ps = Zs(Ms, ss), qs = !qs), "number" === typeof(Ps = os(Ps)) ? (qs && (Ps = -Ps), new Fs(Ps)) : new vs(Ps, qs)
            }(qs, Ps, this.sign)
          }, vs.prototype.minus = vs.prototype.subtract, Fs.prototype.subtract = function(ss) {
            var Ms = ms(ss),
              qs = this.value;
            if (qs < 0 !== Ms.sign) return this.add(Ms.zJ());
            var Ps = Ms.value;
            return Ms.isSmall ? new Fs(qs - Ps) : Us(Ps, Math.abs(qs), qs >= 0)
          }, Fs.prototype.minus = Fs.prototype.subtract, zs.prototype.subtract = function(ss) {
            return new zs(this.value - ms(ss).value)
          }, zs.prototype.minus = zs.prototype.subtract, vs.prototype.zJ = function() {
            return new vs(this.value, !this.sign)
          }, Fs.prototype.zJ = function() {
            var ss = this.sign,
              Ms = new Fs(-this.value);
            return Ms.sign = !ss, Ms
          }, zs.prototype.zJ = function() {
            return new zs(-this.value)
          }, vs.prototype.abs = function() {
            return new vs(this.value, !1)
          }, Fs.prototype.abs = function() {
            return new Fs(Math.abs(this.value))
          }, zs.prototype.abs = function() {
            return new zs(this.value >= 0 ? this.value : -this.value)
          }, vs.prototype.multiply = function(ss) {
            var Ms, Ps, as, Ys = ms(ss),
              bs = this.value,
              Fs = Ys.value,
              zs = this.sign !== Ys.sign;
            if (Ys.isSmall) {
              if (0 === Fs) return gs[0];
              if (1 === Fs) return this;
              if (-1 === Fs) return this.zJ();
              if ((Ms = Math.abs(Fs)) < qs) return new vs(Ws(bs, Ms), zs);
              Fs = ds(Ms)
            }
            return Ps = bs.length, as = Fs.length, new vs(-.012 * Ps - .012 * as + 15e-6 * Ps * as > 0 ? cs(bs, Fs) : Qs(bs, Fs), zs)
          }, vs.prototype.times = vs.prototype.multiply, Fs.prototype._multiplyBySmall = function(ss) {
            return Xs(ss.value * this.value) ? new Fs(ss.value * this.value) : Ss(Math.abs(ss.value), ds(Math.abs(this.value)), this.sign !== ss.sign)
          }, vs.prototype._multiplyBySmall = function(ss) {
            return 0 === ss.value ? gs[0] : 1 === ss.value ? this : -1 === ss.value ? this.zJ() : Ss(Math.abs(ss.value), this.value, this.sign !== ss.sign)
          }, Fs.prototype.multiply = function(ss) {
            return ms(ss)._multiplyBySmall(this)
          }, Fs.prototype.times = Fs.prototype.multiply, zs.prototype.multiply = function(ss) {
            return new zs(this.value * ms(ss).value)
          }, zs.prototype.times = zs.prototype.multiply, vs.prototype.square = function() {
            return new vs(ps(this.value), !1)
          }, Fs.prototype.square = function() {
            var ss = this.value * this.value;
            return Xs(ss) ? new Fs(ss) : new vs(ps(ds(Math.abs(this.value))), !1)
          }, zs.prototype.square = function(ss) {
            return new zs(this.value * this.value)
          }, vs.prototype.divmod = function(ss) {
            var Ms = Ks(this, ss);
            return {
              quotient: Ms[0],
              remainder: Ms[1]
            }
          }, zs.prototype.divmod = Fs.prototype.divmod = vs.prototype.divmod, vs.prototype.divide = function(ss) {
            return Ks(this, ss)[0]
          }, zs.prototype.over = zs.prototype.divide = function(ss) {
            return new zs(this.value / ms(ss).value)
          }, Fs.prototype.over = Fs.prototype.divide = vs.prototype.over = vs.prototype.divide, vs.prototype.mod = function(ss) {
            return Ks(this, ss)[1]
          }, zs.prototype.mod = zs.prototype.remainder = function(ss) {
            return new zs(this.value % ms(ss).value)
          }, Fs.prototype.remainder = Fs.prototype.mod = vs.prototype.remainder = vs.prototype.mod, vs.prototype.pow = function(ss) {
            var Ms, qs, Ps, as = ms(ss),
              Ys = this.value,
              bs = as.value;
            if (0 === bs) return gs[1];
            if (0 === Ys) return gs[0];
            if (1 === Ys) return gs[1];
            if (-1 === Ys) return as.isEven() ? gs[1] : gs[-1];
            if (as.sign) return gs[0];
            if (!as.isSmall) throw new Error("The exponent " + as.toString() + " is too large.");
            if (this.isSmall && Xs(Ms = Math.pow(Ys, bs))) return new Fs(is(Ms));
            for (qs = this, Ps = gs[1]; !0 & bs && (Ps = Ps.times(qs), --bs), 0 !== bs;) bs /= 2, qs = qs.square();
            return Ps
          }, Fs.prototype.pow = vs.prototype.pow, zs.prototype.pow = function(ss) {
            var Ms = ms(ss),
              qs = this.value,
              Ps = Ms.value,
              as = BigInt(0),
              Ys = BigInt(1),
              bs = BigInt(2);
            if (Ps === as) return gs[1];
            if (qs === as) return gs[0];
            if (qs === Ys) return gs[1];
            if (qs === BigInt(-1)) return Ms.isEven() ? gs[1] : gs[-1];
            if (Ms.isNegative()) return new zs(as);
            for (var vs = this, Fs = gs[1];
              (Ps & Ys) === Ys && (Fs = Fs.times(vs), --Ps), Ps !== as;) Ps /= bs, vs = vs.square();
            return Fs
          }, vs.prototype.modPow = function(ss, Ms) {
            if (ss = ms(ss), (Ms = ms(Ms)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var qs = gs[1],
              Ps = this.mod(Ms);
            for (ss.isNegative() && (ss = ss.multiply(gs[-1]), Ps = Ps.modInv(Ms)); ss.isPositive();) {
              if (Ps.isZero()) return gs[0];
              ss.isOdd() && (qs = qs.multiply(Ps).mod(Ms)), ss = ss.divide(2), Ps = Ps.square().mod(Ms)
            }
            return qs
          }, zs.prototype.modPow = Fs.prototype.modPow = vs.prototype.modPow, vs.prototype.compareAbs = function(ss) {
            var Ms = ms(ss),
              qs = this.value,
              Ps = Ms.value;
            return Ms.isSmall ? 1 : ns(qs, Ps)
          }, Fs.prototype.compareAbs = function(ss) {
            var Ms = ms(ss),
              qs = Math.abs(this.value),
              Ps = Ms.value;
            return Ms.isSmall ? qs === (Ps = Math.abs(Ps)) ? 0 : qs > Ps ? 1 : -1 : -1
          }, zs.prototype.compareAbs = function(ss) {
            var Ms = this.value,
              qs = ms(ss).value;
            return (Ms = Ms >= 0 ? Ms : -Ms) === (qs = qs >= 0 ? qs : -qs) ? 0 : Ms > qs ? 1 : -1
          }, vs.prototype.compare = function(ss) {
            if (ss === 1 / 0) return -1;
            if (ss === -1 / 0) return 1;
            var Ms = ms(ss),
              qs = this.value,
              Ps = Ms.value;
            return this.sign !== Ms.sign ? Ms.sign ? 1 : -1 : Ms.isSmall ? this.sign ? -1 : 1 : ns(qs, Ps) * (this.sign ? -1 : 1)
          }, vs.prototype.compareTo = vs.prototype.compare, Fs.prototype.compare = function(ss) {
            if (ss === 1 / 0) return -1;
            if (ss === -1 / 0) return 1;
            var Ms = ms(ss),
              qs = this.value,
              Ps = Ms.value;
            return Ms.isSmall ? qs == Ps ? 0 : qs > Ps ? 1 : -1 : qs < 0 !== Ms.sign ? qs < 0 ? -1 : 1 : qs < 0 ? 1 : -1
          }, Fs.prototype.compareTo = Fs.prototype.compare, zs.prototype.compare = function(ss) {
            if (ss === 1 / 0) return -1;
            if (ss === -1 / 0) return 1;
            var Ms = this.value,
              qs = ms(ss).value;
            return Ms === qs ? 0 : Ms > qs ? 1 : -1
          }, zs.prototype.compareTo = zs.prototype.compare, vs.prototype.equals = function(ss) {
            return 0 === this.compare(ss)
          }, zs.prototype.eq = zs.prototype.equals = Fs.prototype.eq = Fs.prototype.equals = vs.prototype.eq = vs.prototype.equals, vs.prototype.notEquals = function(ss) {
            return 0 !== this.compare(ss)
          }, zs.prototype.neq = zs.prototype.notEquals = Fs.prototype.neq = Fs.prototype.notEquals = vs.prototype.neq = vs.prototype.notEquals, vs.prototype.greater = function(ss) {
            return this.compare(ss) > 0
          }, zs.prototype.gt = zs.prototype.greater = Fs.prototype.gt = Fs.prototype.greater = vs.prototype.gt = vs.prototype.greater, vs.prototype.lesser = function(ss) {
            return this.compare(ss) < 0
          }, zs.prototype.lt = zs.prototype.lesser = Fs.prototype.lt = Fs.prototype.lesser = vs.prototype.lt = vs.prototype.lesser, vs.prototype.greaterOrEquals = function(ss) {
            return this.compare(ss) >= 0
          }, zs.prototype.geq = zs.prototype.greaterOrEquals = Fs.prototype.geq = Fs.prototype.greaterOrEquals = vs.prototype.geq = vs.prototype.greaterOrEquals, vs.prototype.lesserOrEquals = function(ss) {
            return this.compare(ss) <= 0
          }, zs.prototype.leq = zs.prototype.lesserOrEquals = Fs.prototype.leq = Fs.prototype.lesserOrEquals = vs.prototype.leq = vs.prototype.lesserOrEquals, vs.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, Fs.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, zs.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, vs.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, Fs.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, zs.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, vs.prototype.isPositive = function() {
            return !this.sign
          }, Fs.prototype.isPositive = function() {
            return this.value > 0
          }, zs.prototype.isPositive = Fs.prototype.isPositive, vs.prototype.isNegative = function() {
            return this.sign
          }, Fs.prototype.isNegative = function() {
            return this.value < 0
          }, zs.prototype.isNegative = Fs.prototype.isNegative, vs.prototype.isUnit = function() {
            return !1
          }, Fs.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, zs.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, vs.prototype.isZero = function() {
            return !1
          }, Fs.prototype.isZero = function() {
            return 0 === this.value
          }, zs.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, vs.prototype.isDivisibleBy = function(ss) {
            var Ms = ms(ss);
            return !Ms.isZero() && (!!Ms.isUnit() || (0 === Ms.compareAbs(2) ? this.isEven() : this.mod(Ms).isZero()))
          }, zs.prototype.isDivisibleBy = Fs.prototype.isDivisibleBy = vs.prototype.isDivisibleBy, vs.prototype.isPrime = function(qs) {
            var Ps = Is(this);
            if (Ps !== ss) return Ps;
            var as = this.abs(),
              Ys = as.bitLength();
            if (Ys <= 64) return ks(as, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var bs = Math.log(2) * Ys.toJSNumber(), gs = Math.ceil(!0 === qs ? 2 * Math.pow(bs, 2) : bs), vs = [], Fs = 0; Fs < gs; Fs++) vs.push(Ms(Fs + 2));
            return ks(as, vs)
          }, zs.prototype.isPrime = Fs.prototype.isPrime = vs.prototype.isPrime, vs.prototype.isProbablePrime = function(qs, Ps) {
            var as = Is(this);
            if (as !== ss) return as;
            for (var Ys = this.abs(), bs = qs === ss ? 5 : qs, gs = [], vs = 0; vs < bs; vs++) gs.push(Ms.randBetween(2, Ys.minus(2), Ps));
            return ks(Ys, gs)
          }, zs.prototype.isProbablePrime = Fs.prototype.isProbablePrime = vs.prototype.isProbablePrime, vs.prototype.modInv = function(ss) {
            for (var qs, Ps, as, Ys = Ms.zero, bs = Ms.one, gs = ms(ss), vs = this.abs(); !vs.isZero();) qs = gs.divide(vs), Ps = Ys, as = gs, Ys = bs, gs = vs, bs = Ps.subtract(qs.multiply(bs)), vs = as.subtract(qs.multiply(vs));
            if (!gs.isUnit()) throw new Error(this.toString() + " and " + ss.toString() + " are not co-prime");
            return -1 === Ys.compare(0) && (Ys = Ys.add(ss)), this.isNegative() ? Ys.zJ() : Ys
          }, zs.prototype.modInv = Fs.prototype.modInv = vs.prototype.modInv, vs.prototype.next = function() {
            var ss = this.value;
            return this.sign ? Us(ss, 1, this.sign) : new vs(Gs(ss, 1), this.sign)
          }, Fs.prototype.next = function() {
            var ss = this.value;
            return ss + 1 < Ps ? new Fs(ss + 1) : new vs(as, !1)
          }, zs.prototype.next = function() {
            return new zs(this.value + BigInt(1))
          }, vs.prototype.prev = function() {
            var ss = this.value;
            return this.sign ? new vs(Gs(ss, 1), !0) : Us(ss, 1, this.sign)
          }, Fs.prototype.prev = function() {
            var ss = this.value;
            return ss - 1 > -Ps ? new Fs(ss - 1) : new vs(as, !0)
          }, zs.prototype.prev = function() {
            return new zs(this.value - BigInt(1))
          };
          for (var xs = [1]; 2 * xs[xs.length - 1] <= qs;) xs.push(2 * xs[xs.length - 1]);
          var Ls = xs.length,
            Ts = xs[Ls - 1];

          function ls(ss) {
            return Math.abs(ss) <= qs
          }

          function As(ss, qs, Ps) {
            qs = ms(qs);
            for (var as = ss.isNegative(), Ys = qs.isNegative(), bs = as ? ss.not() : ss, gs = Ys ? qs.not() : qs, vs = 0, Fs = 0, zs = null, Xs = null, ds = []; !bs.isZero() || !gs.isZero();) vs = (zs = Ks(bs, Ts))[1].toJSNumber(), as && (vs = Ts - 1 - vs), Fs = (Xs = Ks(gs, Ts))[1].toJSNumber(), Ys && (Fs = Ts - 1 - Fs), bs = zs[0], gs = Xs[0], ds.push(Ps(vs, Fs));
            for (var os = 0 !== Ps(as ? 1 : 0, Ys ? 1 : 0) ? Ms(-1) : Ms(0), Bs = ds.length - 1; Bs >= 0; Bs -= 1) os = os.multiply(Ts).add(Ms(ds[Bs]));
            return os
          }
          vs.prototype.shiftLeft = function(ss) {
            var Ms = ms(ss).toJSNumber();
            if (!ls(Ms)) throw new Error(String(Ms) + " is too large for shifting.");
            if (Ms < 0) return this.shiftRight(-Ms);
            var qs = this;
            if (qs.isZero()) return qs;
            for (; Ms >= Ls;) qs = qs.multiply(Ts), Ms -= Ls - 1;
            return qs.multiply(xs[Ms])
          }, zs.prototype.shiftLeft = Fs.prototype.shiftLeft = vs.prototype.shiftLeft, vs.prototype.shiftRight = function(ss) {
            var Ms, qs = ms(ss).toJSNumber();
            if (!ls(qs)) throw new Error(String(qs) + " is too large for shifting.");
            if (qs < 0) return this.shiftLeft(-qs);
            for (var Ps = this; qs >= Ls;) {
              if (Ps.isZero() || Ps.isNegative() && Ps.isUnit()) return Ps;
              Ps = (Ms = Ks(Ps, Ts))[1].isNegative() ? Ms[0].prev() : Ms[0], qs -= Ls - 1
            }
            return (Ms = Ks(Ps, xs[qs]))[1].isNegative() ? Ms[0].prev() : Ms[0]
          }, zs.prototype.shiftRight = Fs.prototype.shiftRight = vs.prototype.shiftRight, vs.prototype.not = function() {
            return this.zJ().prev()
          }, zs.prototype.not = Fs.prototype.not = vs.prototype.not, vs.prototype.and = function(ss) {
            return As(this, ss, (function(ss, Ms) {
              return ss & Ms
            }))
          }, zs.prototype.and = Fs.prototype.and = vs.prototype.and, vs.prototype.or = function(ss) {
            return As(this, ss, (function(ss, Ms) {
              return ss | Ms
            }))
          }, zs.prototype.or = Fs.prototype.or = vs.prototype.or, vs.prototype.xor = function(ss) {
            return As(this, ss, (function(ss, Ms) {
              return ss ^ Ms
            }))
          }, zs.prototype.xor = Fs.prototype.xor = vs.prototype.xor;
          var fs = 1 << 30;

          function Rs(ss) {
            var Ms = ss.value,
              Ps = "number" === typeof Ms ? Ms | fs : "bigint" === typeof Ms ? Ms | BigInt(fs) : Ms[0] + Ms[1] * qs | 1073758208;
            return Ps & -Ps
          }

          function ys(ss, qs) {
            if (qs.compareTo(ss) <= 0) {
              var Ps = ys(ss, qs.square(qs)),
                as = Ps.p,
                Ys = Ps.e,
                bs = as.multiply(qs);
              return bs.compareTo(ss) <= 0 ? {
                p: bs,
                e: 2 * Ys + 1
              } : {
                p: as,
                e: 2 * Ys
              }
            }
            return {
              p: Ms(1),
              e: 0
            }
          }

          function Cs(ss, Ms) {
            return ss = ms(ss), Ms = ms(Ms), ss.greater(Ms) ? ss : Ms
          }

          function es(ss, Ms) {
            return ss = ms(ss), Ms = ms(Ms), ss.lesser(Ms) ? ss : Ms
          }

          function hs(ss, Ms) {
            if (ss = ms(ss).abs(), Ms = ms(Ms).abs(), ss.equals(Ms)) return ss;
            if (ss.isZero()) return Ms;
            if (Ms.isZero()) return ss;
            for (var qs, Ps, as = gs[1]; ss.isEven() && Ms.isEven();) qs = es(Rs(ss), Rs(Ms)), ss = ss.divide(qs), Ms = Ms.divide(qs), as = as.multiply(qs);
            for (; ss.isEven();) ss = ss.divide(Rs(ss));
            do {
              for (; Ms.isEven();) Ms = Ms.divide(Rs(Ms));
              ss.greater(Ms) && (Ps = Ms, Ms = ss, ss = Ps), Ms = Ms.subtract(ss)
            } while (!Ms.isZero());
            return as.isUnit() ? ss : ss.multiply(as)
          }
          vs.prototype.bitLength = function() {
            var ss = this;
            return ss.compareTo(Ms(0)) < 0 && (ss = ss.zJ().subtract(Ms(1))), 0 === ss.compareTo(Ms(0)) ? Ms(0) : Ms(ys(ss, Ms(2)).e).add(Ms(1))
          }, zs.prototype.bitLength = Fs.prototype.bitLength = vs.prototype.bitLength;
          var Ns = function(ss, Ms, qs, Ps) {
            qs = qs || Ys, ss = String(ss), Ps || (ss = ss.toLowerCase(), qs = qs.toLowerCase());
            var as, bs = ss.length,
              gs = Math.abs(Ms),
              vs = {};
            for (as = 0; as < qs.length; as++) vs[qs[as]] = as;
            for (as = 0; as < bs; as++)
              if ("-" !== (Xs = ss[as]) && Xs in vs && vs[Xs] >= gs) {
                if ("1" === Xs && 1 === gs) continue;
                throw new Error(Xs + " is not a valid digit in base " + Ms + ".")
              } Ms = ms(Ms);
            var Fs = [],
              zs = "-" === ss[0];
            for (as = zs ? 1 : 0; as < ss.length; as++) {
              var Xs;
              if ((Xs = ss[as]) in vs) Fs.push(ms(vs[Xs]));
              else {
                if ("<" !== Xs) throw new Error(Xs + " is not a valid character");
                var ds = as;
                do {
                  as++
                } while (">" !== ss[as] && as < ss.length);
                Fs.push(ms(ss.slice(ds + 1, as)))
              }
            }
            return us(Fs, Ms, zs)
          };

          function us(ss, Ms, qs) {
            var Ps, as = gs[0],
              Ys = gs[1];
            for (Ps = ss.length - 1; Ps >= 0; Ps--) as = as.add(ss[Ps].times(Ys)), Ys = Ys.times(Ms);
            return qs ? as.zJ() : as
          }

          function Vs(ss, qs) {
            if ((qs = Ms(qs)).isZero()) {
              if (ss.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (qs.equals(-1)) {
              if (ss.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (ss.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-ss.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var Ps = Array.apply(null, Array(ss.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return Ps.unshift([1]), {
                value: [].concat.apply([], Ps),
                isNegative: !1
              }
            }
            var as = !1;
            if (ss.isNegative() && qs.isPositive() && (as = !0, ss = ss.abs()), qs.isUnit()) return ss.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(ss.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: as
            };
            for (var Ys, bs = [], gs = ss; gs.isNegative() || gs.compareAbs(qs) >= 0;) {
              Ys = gs.divmod(qs), gs = Ys.quotient;
              var vs = Ys.remainder;
              vs.isNegative() && (vs = qs.minus(vs).abs(), gs = gs.next()), bs.push(vs.toJSNumber())
            }
            return bs.push(gs.toJSNumber()), {
              value: bs.reverse(),
              isNegative: as
            }
          }

          function ws(ss, Ms, qs) {
            var Ps = Vs(ss, Ms);
            return (Ps.isNegative ? "-" : "") + Ps.value.map((function(ss) {
              return function(ss, Ms) {
                return ss < (Ms = Ms || Ys).length ? Ms[ss] : "<" + ss + ">"
              }(ss, qs)
            })).join("")
          }

          function rs(ss) {
            if (Xs(+ss)) {
              var Ms = +ss;
              if (Ms === is(Ms)) return bs ? new zs(BigInt(Ms)) : new Fs(Ms);
              throw new Error("Invalid integer: " + ss)
            }
            var qs = "-" === ss[0];
            qs && (ss = ss.slice(1));
            var Ps = ss.split(/e/i);
            if (Ps.length > 2) throw new Error("Invalid integer: " + Ps.join("e"));
            if (2 === Ps.length) {
              var as = Ps[1];
              if ("+" === as[0] && (as = as.slice(1)), (as = +as) !== is(as) || !Xs(as)) throw new Error("Invalid integer: " + as + " is not a valid exponent.");
              var Ys = Ps[0],
                gs = Ys.indexOf(".");
              if (gs >= 0 && (as -= Ys.length - gs - 1, Ys = Ys.slice(0, gs) + Ys.slice(gs + 1)), as < 0) throw new Error("Cannot include negative exponent part for integers");
              ss = Ys += new Array(as + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(ss)) throw new Error("Invalid integer: " + ss);
            if (bs) return new zs(BigInt(qs ? "-" + ss : ss));
            for (var ds = [], os = ss.length, Os = os - 7; os > 0;) ds.push(+ss.slice(Os, os)), (Os -= 7) < 0 && (Os = 0), os -= 7;
            return Bs(ds), new vs(ds, qs)
          }

          function ms(ss) {
            return "number" === typeof ss ? function(ss) {
              if (bs) return new zs(BigInt(ss));
              if (Xs(ss)) {
                if (ss !== is(ss)) throw new Error(ss + " is not an integer.");
                return new Fs(ss)
              }
              return rs(ss.toString())
            }(ss) : "string" === typeof ss ? rs(ss) : "bigint" === typeof ss ? new zs(ss) : ss
          }
          vs.prototype.toArray = function(ss) {
            return Vs(this, ss)
          }, Fs.prototype.toArray = function(ss) {
            return Vs(this, ss)
          }, zs.prototype.toArray = function(ss) {
            return Vs(this, ss)
          }, vs.prototype.toString = function(Ms, qs) {
            if (Ms === ss && (Ms = 10), 10 !== Ms || qs) return ws(this, Ms, qs);
            for (var Ps, as = this.value, Ys = as.length, bs = String(as[--Ys]); --Ys >= 0;) Ps = String(as[Ys]), bs += "0000000".slice(Ps.length) + Ps;
            return (this.sign ? "-" : "") + bs
          }, Fs.prototype.toString = function(Ms, qs) {
            return Ms === ss && (Ms = 10), 10 != Ms || qs ? ws(this, Ms, qs) : String(this.value)
          }, zs.prototype.toString = Fs.prototype.toString, zs.prototype.toJSON = vs.prototype.toJSON = Fs.prototype.toJSON = function() {
            return this.toString()
          }, vs.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, vs.prototype.toJSNumber = vs.prototype.valueOf, Fs.prototype.valueOf = function() {
            return this.value
          }, Fs.prototype.toJSNumber = Fs.prototype.valueOf, zs.prototype.valueOf = zs.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var sM = 0; sM < 1e3; sM++) gs[sM] = ms(sM), sM > 0 && (gs[-sM] = ms(-sM));
          return gs.one = gs[1], gs.zero = gs[0], gs.minusOne = gs[-1], gs.max = Cs, gs.min = es, gs.gcd = hs, gs.lcm = function(ss, Ms) {
            return ss = ms(ss).abs(), Ms = ms(Ms).abs(), ss.divide(hs(ss, Ms)).multiply(Ms)
          }, gs.isInstance = function(ss) {
            return ss instanceof vs || ss instanceof Fs || ss instanceof zs
          }, gs.randBetween = function(ss, Ms, Ps) {
            ss = ms(ss), Ms = ms(Ms);
            var as = Ps || Math.random,
              Ys = es(ss, Ms),
              bs = Cs(ss, Ms).subtract(Ys).add(1);
            if (bs.isSmall) return Ys.add(Math.floor(as() * bs));
            for (var vs = Vs(bs, qs).value, Fs = [], zs = !0, Xs = 0; Xs < vs.length; Xs++) {
              var ds = zs ? vs[Xs] + (Xs + 1 < vs.length ? vs[Xs + 1] / qs : 0) : qs,
                os = is(as() * ds);
              Fs.push(os), os < vs[Xs] && (zs = !1)
            }
            return Ys.add(gs.Nz(Fs, qs, !1))
          }, gs.Nz = function(ss, Ms, qs) {
            return us(ss.map(ms), ms(Ms || 10), qs)
          }, gs
        }();
        ss.hasOwnProperty("exports") && (ss.exports = Ms)
      }(Lq)), Lq.exports),
      lq = Ys(Tq);

    function Aq(ss, Ms, qs) {
      let Ps = 0;
      for (let as = 0; as < qs; as++) {
        const qs = ss[Ms + as];
        if (void 0 === qs) break;
        Ps += qs * 16 ** as
      }
      return Ps
    }

    function fq(ss) {
      const Ms = [];
      for (let qs = 0; qs < ss.length; qs++) {
        let Ps = Number(ss[qs]);
        for (let ss = 0; Ps || ss < Ms.length; ss++) Ps += 10 * (Ms[ss] || 0), Ms[ss] = Ps % 16, Ps = (Ps - Ms[ss]) / 16
      }
      return Ms
    }
    class Rq {
      static fromString(ss) {
        return new Rq(function(ss) {
          const Ms = fq(ss),
            qs = Array(4);
          for (let Ps = 0; Ps < 4; Ps++) qs[3 - Ps] = Aq(Ms, 4 * Ps, 4);
          return qs
        }(ss), ss)
      }
      static fromBit(ss) {
        const Ms = Array(4),
          qs = Math.floor(ss / 16);
        for (let Ps = 0; Ps < 4; Ps++) Ms[3 - Ps] = Ps === qs ? 1 << ss - 16 * qs : 0;
        return new Rq(Ms)
      }
      constructor(ss, Ms) {
        this.parts = ss, this.str = Ms
      }
      and(ss) {
        let {
          parts: Ms
        } = ss;
        return new Rq(this.parts.map(((ss, qs) => ss & Ms[qs])))
      }
      or(ss) {
        let {
          parts: Ms
        } = ss;
        return new Rq(this.parts.map(((ss, qs) => ss | Ms[qs])))
      }
      xor(ss) {
        let {
          parts: Ms
        } = ss;
        return new Rq(this.parts.map(((ss, qs) => ss ^ Ms[qs])))
      }
      not() {
        return new Rq(this.parts.map((ss => ~ss)))
      }
      equals(ss) {
        let {
          parts: Ms
        } = ss;
        return this.parts.every(((ss, qs) => ss === Ms[qs]))
      }
      toString() {
        if (null != this.str) return this.str;
        const ss = new Array(16);
        return this.parts.forEach(((Ms, qs) => {
          const Ps = fq(Ms.toString());
          for (let as = 0; as < 4; as++) ss[as + 4 * qs] = Ps[3 - as] || 0
        })), this.str = lq.Nz(ss, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const yq = function() {
      try {
        return BigInt, !0
      } catch (ss) {
        return !1
      }
    }();
    yq && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const Cq = {},
      eq = yq ? function(ss) {
        return BigInt(ss)
      } : function(ss) {
        return ss instanceof Rq ? ss : ("number" === typeof ss && (ss = ss.toString()), null != Cq[ss] || (Cq[ss] = Rq.fromString(ss)), Cq[ss])
      },
      hq = eq(0),
      Nq = yq ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hq) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hq)
      } : function() {
        let ss = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hq;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hq).and(ss)
      },
      uq = yq ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hq) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hq)
      } : function() {
        let ss = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hq;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hq).or(ss)
      },
      Vq = yq ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hq) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hq)
      } : function() {
        let ss = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hq;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hq).xor(ss)
      },
      wq = yq ? function(ss, Ms) {
        return ss === Ms
      } : function(ss, Ms) {
        return null == ss || null == Ms ? ss == Ms : ss.equals(Ms)
      };
    var rq, jq, mq, sP, MP = {
      combine: function() {
        let ss = arguments.length <= 0 ? void 0 : arguments[0];
        for (let Ms = 1; Ms < arguments.length; Ms++) ss = uq(ss, Ms < 0 || arguments.length <= Ms ? void 0 : arguments[Ms]);
        return ss
      },
      add: function(ss, Ms) {
        return Ms === hq ? ss : uq(ss, Ms)
      },
      remove: function(ss, Ms) {
        return Ms === hq ? ss : Vq(ss, Nq(ss, Ms))
      },
      filter: Nq,
      invert: yq ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hq)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hq).not()
      },
      has: function(ss, Ms) {
        return wq(Nq(ss, Ms), Ms)
      },
      hasAny: function(ss, Ms) {
        return !wq(Nq(ss, Ms), hq)
      },
      equals: wq,
      deserialize: eq,
      getFlag: yq ? function(ss) {
        return BigInt(1) << BigInt(ss)
      } : function(ss) {
        return Rq.fromBit(ss)
      }
    };
    ! function(ss) {
      ss[ss.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", ss[ss.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", ss[ss.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", ss[ss.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", ss[ss.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", ss[ss.RATELIMITED = 4002] = "RATELIMITED", ss[ss.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", ss[ss.INVALID_VERSION = 4004] = "INVALID_VERSION", ss[ss.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(rq || (rq = {})),
    function(ss) {
      ss[ss.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", ss[ss.INVALID_COMMAND = 4002] = "INVALID_COMMAND", ss[ss.INVALID_GUILD = 4003] = "INVALID_GUILD", ss[ss.INVALID_EVENT = 4004] = "INVALID_EVENT", ss[ss.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", ss[ss.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", ss[ss.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", ss[ss.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", ss[ss.INVALID_TOKEN = 4009] = "INVALID_TOKEN", ss[ss.INVALID_USER = 4010] = "INVALID_USER"
    }(jq || (jq = {})),
    function(ss) {
      ss.LANDSCAPE = "landscape", ss.PORTRAIT = "portrait"
    }(mq || (mq = {})),
    function(ss) {
      ss.MOBILE = "mobile", ss.DESKTOP = "desktop"
    }(sP || (sP = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: MP.getFlag(0),
      KICK_MEMBERS: MP.getFlag(1),
      BAN_MEMBERS: MP.getFlag(2),
      ADMINISTRATOR: MP.getFlag(3),
      MANAGE_CHANNELS: MP.getFlag(4),
      MANAGE_GUILD: MP.getFlag(5),
      ADD_REACTIONS: MP.getFlag(6),
      VIEW_AUDIT_LOG: MP.getFlag(7),
      PRIORITY_SPEAKER: MP.getFlag(8),
      STREAM: MP.getFlag(9),
      VIEW_CHANNEL: MP.getFlag(10),
      SEND_MESSAGES: MP.getFlag(11),
      SEND_TTS_MESSAGES: MP.getFlag(12),
      MANAGE_MESSAGES: MP.getFlag(13),
      EMBED_LINKS: MP.getFlag(14),
      ATTACH_FILES: MP.getFlag(15),
      READ_MESSAGE_HISTORY: MP.getFlag(16),
      MENTION_EVERYONE: MP.getFlag(17),
      USE_EXTERNAL_EMOJIS: MP.getFlag(18),
      VIEW_GUILD_INSIGHTS: MP.getFlag(19),
      CONNECT: MP.getFlag(20),
      SPEAK: MP.getFlag(21),
      MUTE_MEMBERS: MP.getFlag(22),
      DEAFEN_MEMBERS: MP.getFlag(23),
      MOVE_MEMBERS: MP.getFlag(24),
      USE_VAD: MP.getFlag(25),
      CHANGE_NICKNAME: MP.getFlag(26),
      MANAGE_NICKNAMES: MP.getFlag(27),
      MANAGE_ROLES: MP.getFlag(28),
      MANAGE_WEBHOOKS: MP.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: MP.getFlag(30),
      USE_APPLICATION_COMMANDS: MP.getFlag(31),
      REQUEST_TO_SPEAK: MP.getFlag(32),
      MANAGE_EVENTS: MP.getFlag(33),
      MANAGE_THREADS: MP.getFlag(34),
      CREATE_PUBLIC_THREADS: MP.getFlag(35),
      CREATE_PRIVATE_THREADS: MP.getFlag(36),
      USE_EXTERNAL_STICKERS: MP.getFlag(37),
      SEND_MESSAGES_IN_THREADS: MP.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: MP.getFlag(39),
      MODERATE_MEMBERS: MP.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: MP.getFlag(41),
      USE_SOUNDBOARD: MP.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: MP.getFlag(43),
      CREATE_EVENTS: MP.getFlag(44),
      USE_EXTERNAL_SOUNDS: MP.getFlag(45),
      SEND_VOICE_MESSAGES: MP.getFlag(46),
      SEND_POLLS: MP.getFlag(49),
      USE_EXTERNAL_APPS: MP.getFlag(50)
    });

    function qP(ss) {
      return Hq((Ms => {
        var qs;
        const [Ps] = null !== (qs = Object.entries(ss).find((ss => {
          let [, qs] = ss;
          return qs === Ms
        }))) && void 0 !== qs ? qs : [];
        return null != Ms && void 0 === Ps ? ss.UNHANDLED : Ms
      }), rM().or(jM()))
    }

    function PP(ss) {
      const Ms = uM().transform((Ms => {
        const qs = ss.safeParse(Ms);
        return qs.success ? qs.data : ss._def.defaultValue()
      }));
      return Ms.overlayType = ss, Ms
    }
    const aP = xq.object({
        image_url: xq.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      YP = xq.object({
        mediaUrl: xq.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      bP = xq.object({
        access_token: xq.union([xq.string(), xq.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      gP = xq.object({
        access_token: xq.string(),
        user: xq.object({
          username: xq.string(),
          discriminator: xq.string(),
          id: xq.string(),
          avatar: xq.union([xq.string(), xq.null()]).optional(),
          public_flags: xq.number(),
          global_name: xq.union([xq.string(), xq.null()]).optional()
        }),
        scopes: xq.array(PP(xq.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(xq.literal(-1)).default(-1))),
        expires: xq.string(),
        application: xq.object({
          description: xq.string(),
          icon: xq.union([xq.string(), xq.null()]).optional(),
          id: xq.string(),
          rpc_origins: xq.array(xq.string()).optional(),
          name: xq.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      vP = xq.object({
        participants: xq.array(xq.object({
          id: xq.string(),
          username: xq.string(),
          global_name: xq.union([xq.string(), xq.null()]).optional(),
          discriminator: xq.string(),
          avatar: xq.union([xq.string(), xq.null()]).optional(),
          flags: xq.number(),
          bot: xq.boolean(),
          avatar_decoration_data: xq.union([xq.object({
            asset: xq.union([xq.string(), xq.null()]).optional(),
            skuId: xq.string().optional(),
            expiresAt: xq.number().optional()
          }), xq.null()]).optional(),
          premium_type: xq.union([xq.number(), xq.null()]).optional(),
          nickname: xq.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      FP = xq.object({
        command: xq.string(),
        options: xq.array(xq.object({
          name: xq.string(),
          value: xq.string()
        })).optional(),
        content: xq.string().max(2e3).optional(),
        require_launch_channel: xq.boolean().optional(),
        preview_image: xq.object({
          height: xq.number(),
          url: xq.string(),
          width: xq.number()
        }).optional(),
        components: xq.array(xq.object({
          type: xq.literal(1),
          components: xq.array(xq.object({
            type: xq.literal(2),
            style: xq.number().gte(1).lte(5),
            label: xq.string().max(80).optional(),
            custom_id: xq.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: xq.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      zP = xq.object({
        success: xq.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      XP = xq.object({
        custom_id: xq.string().max(64).optional(),
        message: xq.string().max(1e3),
        link_id: xq.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      dP = xq.object({
        success: xq.boolean(),
        didCopyLink: xq.boolean(),
        didSendMessage: xq.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      oP = xq.object({
        relationships: xq.array(xq.object({
          type: xq.number(),
          user: xq.object({
            id: xq.string(),
            username: xq.string(),
            global_name: xq.union([xq.string(), xq.null()]).optional(),
            discriminator: xq.string(),
            avatar: xq.union([xq.string(), xq.null()]).optional(),
            flags: xq.number(),
            bot: xq.boolean(),
            avatar_decoration_data: xq.union([xq.object({
              asset: xq.union([xq.string(), xq.null()]).optional(),
              skuId: xq.string().optional(),
              expiresAt: xq.number().optional()
            }), xq.null()]).optional(),
            premium_type: xq.union([xq.number(), xq.null()]).optional()
          }),
          presence: xq.object({
            status: xq.string(),
            activity: xq.union([xq.object({
              session_id: xq.string().optional(),
              type: xq.number().optional(),
              name: xq.string(),
              url: xq.union([xq.string(), xq.null()]).optional(),
              application_id: xq.string().optional(),
              status_display_type: xq.number().optional(),
              state: xq.string().optional(),
              state_url: xq.string().optional(),
              details: xq.string().optional(),
              details_url: xq.string().optional(),
              emoji: xq.union([xq.object({
                name: xq.string(),
                id: xq.union([xq.string(), xq.null()]).optional(),
                animated: xq.union([xq.boolean(), xq.null()]).optional()
              }), xq.null()]).optional(),
              assets: xq.object({
                large_image: xq.string().optional(),
                large_text: xq.string().optional(),
                large_url: xq.string().optional(),
                small_image: xq.string().optional(),
                small_text: xq.string().optional(),
                small_url: xq.string().optional()
              }).optional(),
              timestamps: xq.object({
                start: xq.number().optional(),
                end: xq.number().optional()
              }).optional(),
              party: xq.object({
                id: xq.string().optional(),
                size: xq.array(xq.number()).min(2).max(2).optional(),
                privacy: xq.number().optional()
              }).optional(),
              secrets: xq.object({
                match: xq.string().optional(),
                join: xq.string().optional()
              }).optional(),
              sync_id: xq.string().optional(),
              created_at: xq.number().optional(),
              instance: xq.boolean().optional(),
              flags: xq.number().optional(),
              metadata: xq.object({}).optional(),
              platform: xq.string().optional(),
              supported_platforms: xq.array(xq.string()).optional(),
              buttons: xq.array(xq.string()).optional(),
              hangStatus: xq.string().optional()
            }), xq.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      BP = xq.object({
        user_id: xq.string(),
        content: xq.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      OP = xq.object({
        id: xq.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      JP = xq.union([xq.object({
        id: xq.string(),
        username: xq.string(),
        global_name: xq.union([xq.string(), xq.null()]).optional(),
        discriminator: xq.string(),
        avatar: xq.union([xq.string(), xq.null()]).optional(),
        flags: xq.number(),
        bot: xq.boolean(),
        avatar_decoration_data: xq.union([xq.object({
          asset: xq.union([xq.string(), xq.null()]).optional(),
          skuId: xq.string().optional(),
          expiresAt: xq.number().optional()
        }), xq.null()]).optional(),
        premium_type: xq.union([xq.number(), xq.null()]).optional()
      }), xq.null()]),
      iP = xq.object({
        quest_id: xq.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      DP = xq.object({
        quest_id: xq.string(),
        is_enrolled: xq.boolean(),
        enrolled_at: xq.union([xq.string(), xq.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      tP = xq.object({
        quest_id: xq.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      GP = xq.object({
        success: xq.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      ZP = xq.object({
        quest_id: xq.string(),
        enrolled_at: xq.union([xq.string(), xq.null()]).optional(),
        completed_at: xq.union([xq.string(), xq.null()]).optional(),
        external_cta_url: xq.string()
      }).describe('Response for "GET_QUEST" Command'),
      UP = xq.object({
        ticket: xq.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var QP;
    ! function(ss) {
      ss.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", ss.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", ss.AUTHENTICATE = "AUTHENTICATE", ss.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", ss.SHARE_INTERACTION = "SHARE_INTERACTION", ss.SHARE_LINK = "SHARE_LINK", ss.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", ss.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", ss.GET_USER = "GET_USER", ss.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", ss.QUEST_START_TIMER = "QUEST_START_TIMER", ss.GET_QUEST = "GET_QUEST", ss.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(QP || (QP = {}));
    const WP = xq.object({}).optional().nullable(),
      EP = xq.void(),
      cP = {
        [QP.INITIATE_IMAGE_UPLOAD]: {
          request: EP,
          response: aP
        },
        [QP.OPEN_SHARE_MOMENT_DIALOG]: {
          request: YP,
          response: WP
        },
        [QP.AUTHENTICATE]: {
          request: bP,
          response: gP
        },
        [QP.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: EP,
          response: vP
        },
        [QP.SHARE_INTERACTION]: {
          request: FP,
          response: zP
        },
        [QP.SHARE_LINK]: {
          request: XP,
          response: dP
        },
        [QP.GET_RELATIONSHIPS]: {
          request: EP,
          response: oP
        },
        [QP.INVITE_USER_EMBEDDED]: {
          request: BP,
          response: WP
        },
        [QP.GET_USER]: {
          request: OP,
          response: JP
        },
        [QP.GET_QUEST_ENROLLMENT_STATUS]: {
          request: iP,
          response: DP
        },
        [QP.QUEST_START_TIMER]: {
          request: tP,
          response: GP
        },
        [QP.GET_QUEST]: {
          request: EP,
          response: ZP
        },
        [QP.REQUEST_PROXY_TICKET_REFRESH]: {
          request: EP,
          response: UP
        }
      },
      SP = "DISPATCH";
    var pP;
    ! function(ss) {
      ss.AUTHORIZE = "AUTHORIZE", ss.GET_GUILDS = "GET_GUILDS", ss.GET_GUILD = "GET_GUILD", ss.GET_CHANNEL = "GET_CHANNEL", ss.GET_CHANNELS = "GET_CHANNELS", ss.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", ss.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", ss.SUBSCRIBE = "SUBSCRIBE", ss.UNSUBSCRIBE = "UNSUBSCRIBE", ss.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", ss.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", ss.SET_ACTIVITY = "SET_ACTIVITY", ss.GET_SKUS = "GET_SKUS", ss.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", ss.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", ss.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", ss.START_PURCHASE = "START_PURCHASE", ss.SET_CONFIG = "SET_CONFIG", ss.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", ss.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", ss.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", ss.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", ss.CAPTURE_LOG = "CAPTURE_LOG", ss.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", ss.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", ss.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", ss.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", ss.AUTHENTICATE = "AUTHENTICATE", ss.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", ss.GET_QUEST = "GET_QUEST", ss.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", ss.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", ss.GET_USER = "GET_USER", ss.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", ss.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", ss.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", ss.QUEST_START_TIMER = "QUEST_START_TIMER", ss.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", ss.SHARE_INTERACTION = "SHARE_INTERACTION", ss.SHARE_LINK = "SHARE_LINK"
    }(pP || (pP = {}));
    const HP = Xq({
        cmd: rM(),
        data: gq(),
        evt: Yq(),
        nonce: rM()
      }).passthrough(),
      KP = (qP(Object.assign(Object.assign({}, gP.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), oP.shape.relationships.element),
      nP = Xq({
        id: rM(),
        username: rM(),
        discriminator: rM(),
        global_name: rM().optional().nullable(),
        avatar: rM().optional().nullable(),
        avatar_decoration_data: Xq({
          asset: rM(),
          sku_id: rM().optional()
        }).nullable(),
        bot: Mq(),
        flags: jM().optional().nullable(),
        premium_type: jM().optional().nullable()
      }),
      IP = Xq({
        user: nP,
        nick: rM().optional().nullable(),
        roles: zq(rM()),
        joined_at: rM(),
        deaf: Mq(),
        mute: Mq()
      }),
      kP = Xq({
        user_id: rM(),
        nick: rM().optional().nullable(),
        guild_id: rM(),
        avatar: rM().optional().nullable(),
        avatar_decoration_data: Xq({
          asset: rM(),
          sku_id: rM().optional().nullable()
        }).optional().nullable(),
        color_string: rM().optional().nullable()
      }),
      xP = Xq({
        id: rM(),
        name: rM().optional().nullable(),
        roles: zq(rM()).optional().nullable(),
        user: nP.optional().nullable(),
        require_colons: Mq().optional().nullable(),
        managed: Mq().optional().nullable(),
        animated: Mq().optional().nullable(),
        available: Mq().optional().nullable()
      }),
      LP = Xq({
        mute: Mq(),
        deaf: Mq(),
        self_mute: Mq(),
        self_deaf: Mq(),
        suppress: Mq()
      }),
      TP = Xq({
        mute: Mq(),
        nick: rM(),
        user: nP,
        voice_state: LP,
        volume: jM()
      }),
      lP = qP({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      AP = Xq({
        name: rM(),
        type: jM(),
        url: rM().optional().nullable(),
        created_at: jM().optional().nullable(),
        timestamps: Xq({
          start: jM(),
          end: jM()
        }).partial().optional().nullable(),
        application_id: rM().optional().nullable(),
        details: rM().optional().nullable(),
        details_url: rM().url().optional().nullable(),
        state: rM().optional().nullable(),
        state_url: rM().url().optional().nullable(),
        emoji: xP.optional().nullable(),
        party: Xq({
          id: rM().optional().nullable(),
          size: zq(jM()).optional().nullable()
        }).optional().nullable(),
        assets: Xq({
          large_image: rM().nullable(),
          large_text: rM().nullable(),
          large_url: rM().url().optional().nullable(),
          small_image: rM().nullable(),
          small_text: rM().nullable(),
          small_url: rM().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: Xq({
          join: rM(),
          match: rM()
        }).partial().optional().nullable(),
        instance: Mq().optional().nullable(),
        flags: jM().optional().nullable()
      }),
      fP = Xq({
        id: rM(),
        type: qP({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: rM(),
        deny: rM()
      }),
      RP = {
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
      yP = Xq({
        id: rM(),
        type: qP(RP),
        guild_id: rM().optional().nullable(),
        position: jM().optional().nullable(),
        permission_overwrites: zq(fP).optional().nullable(),
        name: rM().optional().nullable(),
        topic: rM().optional().nullable(),
        nsfw: Mq().optional().nullable(),
        last_message_id: rM().optional().nullable(),
        bitrate: jM().optional().nullable(),
        user_limit: jM().optional().nullable(),
        rate_limit_per_user: jM().optional().nullable(),
        recipients: zq(nP).optional().nullable(),
        icon: rM().optional().nullable(),
        owner_id: rM().optional().nullable(),
        application_id: rM().optional().nullable(),
        parent_id: rM().optional().nullable(),
        last_pin_timestamp: rM().optional().nullable()
      }),
      CP = Xq({
        user: nP,
        guild_id: rM(),
        status: lP,
        activities: zq(AP),
        client_status: Xq({
          desktop: lP,
          mobile: lP,
          web: lP
        }).partial()
      }),
      eP = Xq({
        id: rM(),
        name: rM(),
        color: jM(),
        hoist: Mq(),
        position: jM(),
        permissions: rM(),
        managed: Mq(),
        mentionable: Mq()
      }),
      hP = (Xq({
        id: rM(),
        name: rM(),
        owner_id: rM(),
        icon: rM().nullable(),
        icon_hash: rM().optional().nullable(),
        splash: rM().nullable(),
        discovery_splash: rM().nullable(),
        owner: Mq().optional().nullable(),
        permissions: rM().optional().nullable(),
        region: rM(),
        afk_channel_id: rM().nullable(),
        afk_timeout: jM(),
        widget_enabled: Mq().optional().nullable(),
        widget_channel_id: rM().optional().nullable(),
        verification_level: jM(),
        default_message_notifications: jM(),
        explicit_content_filter: jM(),
        roles: zq(eP),
        emojis: zq(xP),
        features: zq(rM()),
        mfa_level: jM(),
        application_id: rM().nullable(),
        system_channel_id: rM().nullable(),
        system_channel_flags: jM(),
        rules_channel_id: rM().nullable(),
        joined_at: rM().optional().nullable(),
        large: Mq().optional().nullable(),
        unavailable: Mq().optional().nullable(),
        member_count: jM().optional().nullable(),
        voice_states: zq(LP).optional().nullable(),
        members: zq(IP).optional().nullable(),
        channels: zq(yP).optional().nullable(),
        presences: zq(CP).optional().nullable(),
        max_presences: jM().optional().nullable(),
        max_members: jM().optional().nullable(),
        vanity_url_code: rM().nullable(),
        description: rM().nullable(),
        banner: rM().nullable(),
        premium_tier: jM(),
        premium_subscription_count: jM().optional().nullable(),
        preferred_locale: rM(),
        public_updates_channel_id: rM().nullable(),
        max_video_channel_users: jM().optional().nullable(),
        approximate_member_count: jM().optional().nullable(),
        approximate_presence_count: jM().optional().nullable()
      }), Xq({
        id: rM(),
        guild_id: rM(),
        type: jM(),
        name: rM()
      })),
      NP = Xq({
        id: rM(),
        filename: rM(),
        size: jM(),
        url: rM(),
        proxy_url: rM(),
        height: jM().optional().nullable(),
        width: jM().optional().nullable()
      }),
      uP = Xq({
        text: rM(),
        icon_url: rM().optional().nullable(),
        proxy_icon_url: rM().optional().nullable()
      }),
      VP = Xq({
        url: rM().optional().nullable(),
        proxy_url: rM().optional().nullable(),
        height: jM().optional().nullable(),
        width: jM().optional().nullable()
      }),
      wP = VP.omit({
        proxy_url: !0
      }),
      rP = Xq({
        name: rM().optional().nullable(),
        url: rM().optional().nullable()
      }),
      jP = Xq({
        name: rM().optional().nullable(),
        url: rM().optional().nullable(),
        icon_url: rM().optional().nullable(),
        proxy_icon_url: rM().optional().nullable()
      }),
      mP = Xq({
        name: rM(),
        value: rM(),
        inline: Mq()
      }),
      sa = Xq({
        title: rM().optional().nullable(),
        type: rM().optional().nullable(),
        description: rM().optional().nullable(),
        url: rM().optional().nullable(),
        timestamp: rM().optional().nullable(),
        color: jM().optional().nullable(),
        footer: uP.optional().nullable(),
        image: VP.optional().nullable(),
        thumbnail: VP.optional().nullable(),
        video: wP.optional().nullable(),
        provider: rP.optional().nullable(),
        author: jP.optional().nullable(),
        fields: zq(mP).optional().nullable()
      }),
      Ma = Xq({
        count: jM(),
        me: Mq(),
        emoji: xP
      }),
      qa = Xq({
        type: jM(),
        party_id: rM().optional().nullable()
      }),
      Pa = Xq({
        id: rM(),
        cover_image: rM().optional().nullable(),
        description: rM(),
        icon: rM().optional().nullable(),
        name: rM()
      }),
      aa = Xq({
        message_id: rM().optional().nullable(),
        channel_id: rM().optional().nullable(),
        guild_id: rM().optional().nullable()
      }),
      Ya = Xq({
        id: rM(),
        channel_id: rM(),
        guild_id: rM().optional().nullable(),
        author: nP.optional().nullable(),
        member: IP.optional().nullable(),
        content: rM(),
        timestamp: rM(),
        edited_timestamp: rM().optional().nullable(),
        tts: Mq(),
        mention_everyone: Mq(),
        mentions: zq(nP),
        mention_roles: zq(rM()),
        mention_channels: zq(hP),
        attachments: zq(NP),
        embeds: zq(sa),
        reactions: zq(Ma).optional().nullable(),
        nonce: oq([rM(), jM()]).optional().nullable(),
        pinned: Mq(),
        webhook_id: rM().optional().nullable(),
        type: jM(),
        activity: qa.optional().nullable(),
        application: Pa.optional().nullable(),
        message_reference: aa.optional().nullable(),
        flags: jM().optional().nullable(),
        stickers: zq(gq()).optional().nullable(),
        referenced_message: gq().optional().nullable()
      }),
      ba = Xq({
        id: rM(),
        name: rM()
      }),
      ga = Xq({
        type: qP({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: jM(),
        name: rM()
      }),
      va = Xq({
        type: qP({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: Mq(),
        threshold: jM(),
        shortcut: zq(ga),
        delay: jM()
      }),
      Fa = Xq({
        device_id: rM(),
        volume: jM(),
        available_devices: zq(ba)
      }),
      za = (Xq({
        type: qP({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: rM(),
        vendor: Xq({
          name: rM(),
          url: rM()
        }),
        model: Xq({
          name: rM(),
          url: rM()
        }),
        related: zq(rM()),
        echo_cancellation: Mq().optional().nullable(),
        noise_suppression: Mq().optional().nullable(),
        automatic_gain_control: Mq().optional().nullable(),
        hardware_mute: Mq().optional().nullable()
      }), Xq({
        id: rM(),
        name: rM(),
        type: qP({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: Xq({
          amount: jM(),
          currency: rM()
        }),
        application_id: rM(),
        flags: jM(),
        release_date: rM().nullable()
      })),
      Xa = Xq({
        id: rM(),
        sku_id: rM(),
        application_id: rM(),
        user_id: rM(),
        gift_code_flags: jM(),
        type: qP({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: rM().optional().nullable(),
        branches: zq(rM()).optional().nullable(),
        starts_at: rM().optional().nullable(),
        ends_at: rM().optional().nullable(),
        parent_id: rM().optional().nullable(),
        consumed: Mq().optional().nullable(),
        deleted: Mq().optional().nullable(),
        gift_code_batch_id: rM().optional().nullable()
      }),
      da = (qP({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), qP({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      oa = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      Ba = (qP(oa), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      Oa = (qP(Ba), "ERROR");
    var Ja;
    ! function(ss) {
      ss.READY = "READY", ss.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", ss.SPEAKING_START = "SPEAKING_START", ss.SPEAKING_STOP = "SPEAKING_STOP", ss.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", ss.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", ss.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", ss.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", ss.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", ss.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", ss.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", ss.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", ss.ACTIVITY_JOIN = "ACTIVITY_JOIN", ss.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(Ja || (Ja = {}));
    const ia = HP.extend({
        evt: Wq(Ja),
        nonce: rM().nullable(),
        cmd: Uq(SP),
        data: Xq({}).passthrough()
      }),
      Da = HP.extend({
        evt: Uq(Oa),
        data: Xq({
          code: jM(),
          message: rM().optional()
        }).passthrough(),
        cmd: Wq(pP),
        nonce: rM().nullable()
      }),
      ta = ia.extend({
        evt: rM()
      }),
      Ga = oq([ia, ta, Da]);
    const Za = {
      [Ja.READY]: {
        payload: ia.extend({
          evt: Uq(Ja.READY),
          data: Xq({
            v: jM(),
            config: Xq({
              cdn_host: rM().optional(),
              api_endpoint: rM(),
              environment: rM()
            }),
            user: Xq({
              id: rM(),
              username: rM(),
              discriminator: rM(),
              avatar: rM().optional()
            }).optional()
          })
        })
      },
      [Ja.VOICE_STATE_UPDATE]: {
        payload: ia.extend({
          evt: Uq(Ja.VOICE_STATE_UPDATE),
          data: TP
        }),
        subscribeArgs: Xq({
          channel_id: rM()
        })
      },
      [Ja.SPEAKING_START]: {
        payload: ia.extend({
          evt: Uq(Ja.SPEAKING_START),
          data: Xq({
            lobby_id: rM().optional(),
            channel_id: rM().optional(),
            user_id: rM()
          })
        }),
        subscribeArgs: Xq({
          lobby_id: rM().nullable().optional(),
          channel_id: rM().nullable().optional()
        })
      },
      [Ja.SPEAKING_STOP]: {
        payload: ia.extend({
          evt: Uq(Ja.SPEAKING_STOP),
          data: Xq({
            lobby_id: rM().optional(),
            channel_id: rM().optional(),
            user_id: rM()
          })
        }),
        subscribeArgs: Xq({
          lobby_id: rM().nullable().optional(),
          channel_id: rM().nullable().optional()
        })
      },
      [Ja.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: ia.extend({
          evt: Uq(Ja.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: Xq({
            layout_mode: qP(Ba)
          })
        })
      },
      [Ja.ORIENTATION_UPDATE]: {
        payload: ia.extend({
          evt: Uq(Ja.ORIENTATION_UPDATE),
          data: Xq({
            screen_orientation: qP(oa),
            orientation: Wq(mq)
          })
        })
      },
      [Ja.CURRENT_USER_UPDATE]: {
        payload: ia.extend({
          evt: Uq(Ja.CURRENT_USER_UPDATE),
          data: nP
        })
      },
      [Ja.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: ia.extend({
          evt: Uq(Ja.CURRENT_GUILD_MEMBER_UPDATE),
          data: kP
        }),
        subscribeArgs: Xq({
          guild_id: rM()
        })
      },
      [Ja.ENTITLEMENT_CREATE]: {
        payload: ia.extend({
          evt: Uq(Ja.ENTITLEMENT_CREATE),
          data: Xq({
            entitlement: Xa
          })
        })
      },
      [Ja.THERMAL_STATE_UPDATE]: {
        payload: ia.extend({
          evt: Uq(Ja.THERMAL_STATE_UPDATE),
          data: Xq({
            thermal_state: da
          })
        })
      },
      [Ja.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: ia.extend({
          evt: Uq(Ja.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: Xq({
            participants: vP.shape.participants
          })
        })
      },
      [Ja.RELATIONSHIP_UPDATE]: {
        payload: ia.extend({
          evt: Uq(Ja.RELATIONSHIP_UPDATE),
          data: KP
        })
      },
      [Ja.ACTIVITY_JOIN]: {
        payload: ia.extend({
          evt: Uq(Ja.ACTIVITY_JOIN),
          data: Xq({
            applicationId: rM(),
            secret: rM()
          })
        })
      },
      [Ja.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: ia.extend({
          evt: Uq(Ja.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: Xq({
            quest_id: rM(),
            is_enrolled: Mq(),
            enrolled_at: rM().date()
          })
        })
      }
    };
    const Ua = Xq({}).nullable(),
      Qa = Xq({
        code: rM()
      }),
      Wa = Xq({
        guilds: zq(Xq({
          id: rM(),
          name: rM()
        }))
      }),
      Ea = Xq({
        id: rM(),
        name: rM(),
        icon_url: rM().optional(),
        members: zq(IP)
      }),
      ca = Xq({
        id: rM(),
        type: qP(RP),
        guild_id: rM().optional().nullable(),
        name: rM().optional().nullable(),
        topic: rM().optional().nullable(),
        bitrate: jM().optional().nullable(),
        user_limit: jM().optional().nullable(),
        position: jM().optional().nullable(),
        voice_states: zq(TP),
        messages: zq(Ya)
      }),
      Sa = Xq({
        channels: zq(yP)
      }),
      pa = (ca.nullable(), ca.nullable()),
      Ha = ca.nullable(),
      Ka = (Xq({
        input: Fa,
        output: Fa,
        mode: va,
        automatic_gain_control: Mq(),
        echo_cancellation: Mq(),
        noise_suppression: Mq(),
        qos: Mq(),
        silence_warning: Mq(),
        deaf: Mq(),
        mute: Mq()
      }), Xq({
        evt: rM()
      })),
      na = Xq({
        shortcut: ga
      }),
      Ia = AP,
      ka = Xq({
        skus: zq(za)
      }),
      xa = Xq({
        entitlements: zq(Xa)
      }),
      La = zq(Xa).nullable(),
      Ta = Xq({
        use_interactive_pip: Mq()
      }),
      la = Xq({
        locale: rM()
      }),
      Aa = Xq({
        enabled: Mq()
      }),
      fa = Xq({
        permissions: sq().or(rM())
      }),
      Ra = PP(Xq({
        opened: Mq().or(Yq())
      }).default({
        opened: null
      })),
      ya = Xq({
        iosKeyboardResizesView: Sq(Mq())
      }),
      Ca = HP.extend({
        cmd: Wq(pP),
        evt: Yq()
      });

    function ea(ss) {
      let {
        cmd: Ms,
        data: qs
      } = ss;
      switch (Ms) {
        case pP.AUTHORIZE:
          return Qa.parse(qs);
        case pP.CAPTURE_SHORTCUT:
          return na.parse(qs);
        case pP.ENCOURAGE_HW_ACCELERATION:
          return Aa.parse(qs);
        case pP.GET_CHANNEL:
          return ca.parse(qs);
        case pP.GET_CHANNELS:
          return Sa.parse(qs);
        case pP.GET_CHANNEL_PERMISSIONS:
          return fa.parse(qs);
        case pP.GET_GUILD:
          return Ea.parse(qs);
        case pP.GET_GUILDS:
          return Wa.parse(qs);
        case pP.GET_PLATFORM_BEHAVIORS:
          return ya.parse(qs);
        case pP.GET_CHANNEL:
          return ca.parse(qs);
        case pP.SELECT_TEXT_CHANNEL:
          return Ha.parse(qs);
        case pP.SELECT_VOICE_CHANNEL:
          return pa.parse(qs);
        case pP.SET_ACTIVITY:
          return Ia.parse(qs);
        case pP.GET_SKUS_EMBEDDED:
          return ka.parse(qs);
        case pP.GET_ENTITLEMENTS_EMBEDDED:
          return xa.parse(qs);
        case pP.SET_CONFIG:
          return Ta.parse(qs);
        case pP.START_PURCHASE:
          return La.parse(qs);
        case pP.SUBSCRIBE:
        case pP.UNSUBSCRIBE:
          return Ka.parse(qs);
        case pP.USER_SETTINGS_GET_LOCALE:
          return la.parse(qs);
        case pP.OPEN_EXTERNAL_LINK:
          return Ra.parse(qs);
        case pP.SET_ORIENTATION_LOCK_STATE:
        case pP.SET_CERTIFIED_DEVICES:
        case pP.SEND_ANALYTICS_EVENT:
        case pP.OPEN_INVITE_DIALOG:
        case pP.CAPTURE_LOG:
        case pP.GET_SKUS:
        case pP.GET_ENTITLEMENTS:
          return Ua.parse(qs);
        case pP.AUTHENTICATE:
        case pP.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case pP.GET_QUEST:
        case pP.GET_QUEST_ENROLLMENT_STATUS:
        case pP.GET_RELATIONSHIPS:
        case pP.GET_USER:
        case pP.INITIATE_IMAGE_UPLOAD:
        case pP.INVITE_USER_EMBEDDED:
        case pP.OPEN_SHARE_MOMENT_DIALOG:
        case pP.QUEST_START_TIMER:
        case pP.REQUEST_PROXY_TICKET_REFRESH:
        case pP.SHARE_INTERACTION:
        case pP.SHARE_LINK:
          const {
            response: ss
          } = cP[Ms];
          return ss.parse(qs);
        default:
          ! function(ss, Ms) {
            throw Ms
          }(0, new Error(`Unrecognized command ${Ms}`))
      }
    }
    Xq({
      frame_id: rM(),
      platform: Wq(sP).optional().nullable()
    }), Xq({
      v: Uq(1),
      encoding: Uq("json").optional(),
      client_id: rM(),
      frame_id: rM()
    });
    const ha = Xq({
        code: jM(),
        message: rM().optional()
      }),
      Na = Xq({
        evt: rM().nullable(),
        nonce: rM().nullable(),
        data: gq().nullable(),
        cmd: rM()
      }).passthrough();

    function ua(ss) {
      const Ms = Na.parse(ss);
      return null != Ms.evt ? Ms.evt === Oa ? Da.parse(Ms) : function(ss) {
        const Ms = ss.evt;
        if (!(Ms in Ja)) throw new Error(`Unrecognized event type ${ss.evt}`);
        return Za[Ms].payload.parse(ss)
      }(Ga.parse(Ms)) : function(ss) {
        return Object.assign(Object.assign({}, ss), {
          data: ea(ss)
        })
      }(Ca.passthrough().parse(Ms))
    }

    function Va(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const as = HP.extend({
        cmd: Uq(Ms),
        data: qs
      });
      return async qs => {
        const Ys = await ss({
          cmd: Ms,
          args: qs,
          transfer: Ps(qs)
        });
        return as.parse(Ys).data
      }
    }

    function wa(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const qs = cP[ss].response,
        Ps = HP.extend({
          cmd: Uq(ss),
          data: qs
        });
      return qs => async as => {
        const Ys = await qs({
          cmd: ss,
          args: as,
          transfer: Ms(as)
        });
        return Ps.parse(Ys).data
      }
    }
    const ra = ss => Va(ss, pP.AUTHORIZE, Qa),
      ja = ss => Va(ss, pP.CAPTURE_LOG, Ua),
      ma = ss => Va(ss, pP.ENCOURAGE_HW_ACCELERATION, Aa),
      sY = ss => Va(ss, pP.GET_CHANNEL, ca),
      MY = ss => Va(ss, pP.GET_ENTITLEMENTS_EMBEDDED, xa),
      qY = ss => Va(ss, pP.GET_SKUS_EMBEDDED, ka),
      PY = ss => Va(ss, pP.GET_CHANNEL_PERMISSIONS, fa),
      aY = ss => Va(ss, pP.GET_PLATFORM_BEHAVIORS, ya),
      YY = ss => Va(ss, pP.OPEN_EXTERNAL_LINK, Ra),
      bY = ss => Va(ss, pP.OPEN_INVITE_DIALOG, Ua);
    AP.Jo({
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
      type: AP.shape.type.optional(),
      instance: AP.shape.instance.optional()
    }).nullable();
    const gY = ss => Va(ss, pP.SET_ACTIVITY, Ia),
      vY = ss => Va(ss, pP.SET_CONFIG, Ta);
    const FY = ss => ({
        lock_state: ss.lock_state,
        picture_in_picture_lock_state: ss.picture_in_picture_lock_state
      }),
      zY = ss => function(ss) {
        let {
          sendCommand: Ms,
          cmd: qs,
          response: Ps,
          fallbackTransform: as,
          transferTransform: Ys = () => {}
        } = ss;
        const bs = HP.extend({
          cmd: Uq(qs),
          data: Ps
        });
        return async ss => {
          try {
            const Ps = await Ms({
              cmd: qs,
              args: ss,
              transfer: Ys(ss)
            });
            return bs.parse(Ps).data
          } catch (Ps) {
            if (Ps.code === jq.INVALID_PAYLOAD) {
              const Ps = as(ss),
                gs = await Ms({
                  cmd: qs,
                  args: Ps,
                  transfer: Ys(Ps)
                });
              return bs.parse(gs).data
            }
            throw Ps
          }
        }
      }({
        sendCommand: ss,
        cmd: pP.SET_ORIENTATION_LOCK_STATE,
        response: Ua,
        fallbackTransform: FY
      }),
      XY = ss => Va(ss, pP.START_PURCHASE, La),
      dY = ss => Va(ss, pP.USER_SETTINGS_GET_LOCALE, la),
      oY = wa(QP.AUTHENTICATE),
      BY = wa(QP.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      OY = wa(QP.GET_QUEST),
      JY = wa(QP.GET_QUEST_ENROLLMENT_STATUS),
      iY = wa(QP.GET_RELATIONSHIPS),
      DY = wa(QP.GET_USER),
      tY = wa(QP.INITIATE_IMAGE_UPLOAD),
      GY = wa(QP.INVITE_USER_EMBEDDED),
      ZY = wa(QP.OPEN_SHARE_MOMENT_DIALOG),
      UY = wa(QP.QUEST_START_TIMER),
      QY = wa(QP.REQUEST_PROXY_TICKET_REFRESH),
      WY = wa(QP.SHARE_INTERACTION),
      EY = wa(QP.SHARE_LINK);
    class cY extends Error {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(Ms), this.code = ss, this.message = Ms, this.name = "Discord SDK Error"
      }
    }
    const SY = ["log", "warn", "debug", "info", "error"];
    var pY = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let HY;
    const KY = new Uint8Array(16);
    const nY = [];
    for (let ib = 0; ib < 256; ++ib) nY.push((ib + 256).toString(16).slice(1));

    function IY(ss, Ms, qs) {
      if (pY.randomUUID && !Ms && !ss) return pY.randomUUID();
      const Ps = (ss = ss || {}).random ?? ss.rng?.() ?? function() {
        if (!HY) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          HY = crypto.getRandomValues.bind(crypto)
        }
        return HY(KY)
      }();
      if (Ps.length < 16) throw new Error("Random bytes length must be >= 16");
      return Ps[6] = 15 & Ps[6] | 64, Ps[8] = 63 & Ps[8] | 128,
        function(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (nY[ss[Ms + 0]] + nY[ss[Ms + 1]] + nY[ss[Ms + 2]] + nY[ss[Ms + 3]] + "-" + nY[ss[Ms + 4]] + nY[ss[Ms + 5]] + "-" + nY[ss[Ms + 6]] + nY[ss[Ms + 7]] + "-" + nY[ss[Ms + 8]] + nY[ss[Ms + 9]] + "-" + nY[ss[Ms + 10]] + nY[ss[Ms + 11]] + nY[ss[Ms + 12]] + nY[ss[Ms + 13]] + nY[ss[Ms + 14]] + nY[ss[Ms + 15]]).toLowerCase()
        }(Ps)
    }
    var kY;
    ! function(ss) {
      ss[ss.HANDSHAKE = 0] = "HANDSHAKE", ss[ss.FRAME = 1] = "FRAME", ss[ss.CLOSE = 2] = "CLOSE", ss[ss.HELLO = 3] = "HELLO"
    }(kY || (kY = {}));
    const xY = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class LY {
      getTransfer(ss) {
        var Ms;
        switch (ss.cmd) {
          case pP.SUBSCRIBE:
          case pP.UNSUBSCRIBE:
            return;
          default:
            return null !== (Ms = ss.transfer) && void 0 !== Ms ? Ms : void 0
        }
      }
      constructor(ss, Ms) {
        var qs;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new Xs, this.pendingCommands = new Map, this.sendCommand = ss => {
            var Ms;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const qs = IY();
            null === (Ms = this.source) || void 0 === Ms || Ms.postMessage([kY.FRAME, Object.assign(Object.assign({}, ss), {
              nonce: qs
            })], this.sourceOrigin, this.getTransfer(ss));
            return new Promise(((ss, Ms) => {
              this.pendingCommands.set(qs, {
                resolve: ss,
                reject: Ms
              })
            }))
          }, this.commands = (qs = this.sendCommand, {
            authorize: ra(qs),
            captureLog: ja(qs),
            encourageHardwareAcceleration: ma(qs),
            getChannel: sY(qs),
            getChannelPermissions: PY(qs),
            getEntitlements: MY(qs),
            getPlatformBehaviors: aY(qs),
            getSkus: qY(qs),
            openExternalLink: YY(qs),
            openInviteDialog: bY(qs),
            setActivity: gY(qs),
            setConfig: vY(qs),
            setOrientationLockState: zY(qs),
            startPurchase: XY(qs),
            userSettingsGetLocale: dY(qs),
            getInstanceConnectedParticipants: BY(qs),
            authenticate: oY(qs),
            getActivityInstanceConnectedParticipants: BY(qs),
            getQuest: OY(qs),
            getQuestEnrollmentStatus: JY(qs),
            getRelationships: iY(qs),
            getUser: DY(qs),
            initiateImageUpload: tY(qs),
            inviteUserEmbedded: GY(qs),
            openShareMomentDialog: ZY(qs),
            questStartTimer: UY(qs),
            requestProxyTicketRefresh: QY(qs),
            shareInteraction: WY(qs),
            shareLink: EY(qs)
          }), this.handleMessage = ss => {
            if (!xY.has(ss.origin)) return;
            const Ms = ss.data;
            if (!Array.isArray(Ms)) return;
            const [qs, Ps] = Ms;
            switch (qs) {
              case kY.HELLO:
                return;
              case kY.CLOSE:
                return this.handleClose(Ps);
              case kY.HANDSHAKE:
                return this.handleHandshake();
              case kY.FRAME:
                return this.handleFrame(Ps);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = ss, this.configuration = null !== Ms && void 0 !== Ms ? Ms : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = sP.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const Ps = new URLSearchParams(this._getSearch()),
          as = Ps.get("frame_id");
        if (!as) throw new Error("frame_id query param is not defined");
        this.frameId = as;
        const Ys = Ps.get("instance_id");
        if (!Ys) throw new Error("instance_id query param is not defined");
        this.instanceId = Ys;
        const bs = Ps.get("platform");
        if (!bs) throw new Error("platform query param is not defined");
        if (bs !== sP.DESKTOP && bs !== sP.MOBILE) throw new Error(`Invalid query param "platform" of "${bs}". Valid values are "${sP.DESKTOP}" or "${sP.MOBILE}"`);
        this.platform = bs, this.customId = Ps.get("custom_id"), this.referrerId = Ps.get("referrer_id"), this.guildId = Ps.get("guild_id"), this.channelId = Ps.get("channel_id"), this.locationId = Ps.get("location_id"), this.mobileAppVersion = Ps.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var ss;
          return [null !== (ss = window.parent.opener) && void 0 !== ss ? ss : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(ss, Ms) {
        var qs;
        window.removeEventListener("message", this.handleMessage);
        const Ps = IY();
        null === (qs = this.source) || void 0 === qs || qs.postMessage([kY.CLOSE, {
          code: ss,
          message: Ms,
          nonce: Ps
        }], this.sourceOrigin)
      }
      async subscribe(ss, Ms) {
        for (var qs = arguments.length, Ps = new Array(qs > 2 ? qs - 2 : 0), as = 2; as < qs; as++) Ps[as - 2] = arguments[as];
        const [Ys] = Ps, bs = this.eventBus.listenerCount(ss), gs = this.eventBus.on(ss, Ms);
        return Object.values(Ja).includes(ss) && ss !== Ja.READY && 0 === bs && await this.sendCommand({
          cmd: pP.SUBSCRIBE,
          args: Ys,
          evt: ss
        }), gs
      }
      async unsubscribe(ss, Ms) {
        for (var qs = arguments.length, Ps = new Array(qs > 2 ? qs - 2 : 0), as = 2; as < qs; as++) Ps[as - 2] = arguments[as];
        const [Ys] = Ps;
        return ss !== Ja.READY && 1 === this.eventBus.listenerCount(ss) && await this.sendCommand({
          cmd: pP.UNSUBSCRIBE,
          evt: ss,
          args: Ys
        }), this.eventBus.off(ss, Ms)
      }
      async ready() {
        this.isReady || await new Promise((ss => {
          this.eventBus.once(Ja.READY, ss)
        }))
      }
      parseMajorMobileVersion() {
        if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
          return parseInt(this.mobileAppVersion.split(".")[0])
        } catch (ss) {
          return -1
        }
        return -1
      }
      handshake() {
        var ss;
        const Ms = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          qs = this.parseMajorMobileVersion();
        (this.platform === sP.DESKTOP || qs >= 250) && (Ms.sdk_version = this.sdkVersion), null === (ss = this.source) || void 0 === ss || ss.postMessage([kY.HANDSHAKE, Ms], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(Ja.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const ss = (ss, Ms) => {
          this.commands.captureLog({
            level: ss,
            message: Ms
          })
        };
        SY.forEach((Ms => {
          ! function(ss, Ms, qs) {
            const Ps = ss[Ms],
              as = ss;
            Ps && (ss[Ms] = function() {
              const ss = [].slice.call(arguments),
                Ys = "" + ss.join(" ");
              qs(Ms, Ys), Ps.apply(as, ss)
            })
          }(console, Ms, ss)
        }))
      }
      handleClose(ss) {
        ha.parse(ss)
      }
      handleHandshake() {}
      handleFrame(ss) {
        var Ms, qs;
        let Ps;
        try {
          Ps = ua(ss)
        } catch (as) {
          return console.error("Failed to parse", ss), void console.error(as)
        }
        if ("DISPATCH" === Ps.cmd) this.eventBus.emit(Ps.evt, Ps.data);
        else {
          if (Ps.evt === Oa) {
            if (null != Ps.nonce) return null === (Ms = this.pendingCommands.get(Ps.nonce)) || void 0 === Ms || Ms.reject(Ps.data), void this.pendingCommands.delete(Ps.nonce);
            this.eventBus.emit("error", new cY(Ps.data.code, Ps.data.message))
          }
          if (null == Ps.nonce) return void console.error("Missing nonce", ss);
          null === (qs = this.pendingCommands.get(Ps.nonce)) || void 0 === qs || qs.resolve(Ps), this.pendingCommands.delete(Ps.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var TY, lY = 1e9,
      AY = !0,
      fY = "[DecimalError] ",
      RY = fY + "Invalid argument: ",
      yY = fY + "Exponent out of range: ",
      CY = Math.floor,
      eY = Math.pow,
      hY = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      NY = 1e7,
      uY = 9007199254740991,
      VY = CY(1286742750677284.5),
      wY = {};

    function rY(ss, Ms) {
      var qs, Ps, as, Ys, bs, gs, vs, Fs, zs = ss.constructor,
        Xs = zs.precision;
      if (!ss.s || !Ms.s) return Ms.s || (Ms = new zs(ss)), AY ? gb(Ms, Xs) : Ms;
      if (vs = ss.d, Fs = Ms.d, bs = ss.e, as = Ms.e, vs = vs.slice(), Ys = bs - as) {
        for (Ys < 0 ? (Ps = vs, Ys = -Ys, gs = Fs.length) : (Ps = Fs, as = bs, gs = vs.length), Ys > (gs = (bs = Math.ceil(Xs / 7)) > gs ? bs + 1 : gs + 1) && (Ys = gs, Ps.length = 1), Ps.reverse(); Ys--;) Ps.push(0);
        Ps.reverse()
      }
      for ((gs = vs.length) - (Ys = Fs.length) < 0 && (Ys = gs, Ps = Fs, Fs = vs, vs = Ps), qs = 0; Ys;) qs = (vs[--Ys] = vs[Ys] + Fs[Ys] + qs) / NY | 0, vs[Ys] %= NY;
      for (qs && (vs.unshift(qs), ++as), gs = vs.length; 0 == vs[--gs];) vs.pop();
      return Ms.d = vs, Ms.e = as, AY ? gb(Ms, Xs) : Ms
    }

    function jY(ss, Ms, qs) {
      if (ss !== ~~ss || ss < Ms || ss > qs) throw Error(RY + ss)
    }

    function mY(ss) {
      var Ms, qs, Ps, as = ss.length - 1,
        Ys = "",
        bs = ss[0];
      if (as > 0) {
        for (Ys += bs, Ms = 1; Ms < as; Ms++)(qs = 7 - (Ps = ss[Ms] + "").length) && (Ys += ab(qs)), Ys += Ps;
        (qs = 7 - (Ps = (bs = ss[Ms]) + "").length) && (Ys += ab(qs))
      } else if (0 === bs) return "0";
      for (; bs % 10 === 0;) bs /= 10;
      return Ys + bs
    }
    wY.absoluteValue = wY.abs = function() {
      var ss = new this.constructor(this);
      return ss.s && (ss.s = 1), ss
    }, wY.comparedTo = wY.cmp = function(ss) {
      var Ms, qs, Ps, as, Ys = this;
      if (ss = new Ys.constructor(ss), Ys.s !== ss.s) return Ys.s || -ss.s;
      if (Ys.e !== ss.e) return Ys.e > ss.e ^ Ys.s < 0 ? 1 : -1;
      for (Ms = 0, qs = (Ps = Ys.d.length) < (as = ss.d.length) ? Ps : as; Ms < qs; ++Ms)
        if (Ys.d[Ms] !== ss.d[Ms]) return Ys.d[Ms] > ss.d[Ms] ^ Ys.s < 0 ? 1 : -1;
      return Ps === as ? 0 : Ps > as ^ Ys.s < 0 ? 1 : -1
    }, wY.decimalPlaces = wY.dp = function() {
      var ss = this,
        Ms = ss.d.length - 1,
        qs = 7 * (Ms - ss.e);
      if (Ms = ss.d[Ms])
        for (; Ms % 10 == 0; Ms /= 10) qs--;
      return qs < 0 ? 0 : qs
    }, wY.dividedBy = wY.div = function(ss) {
      return sb(this, new this.constructor(ss))
    }, wY.dividedToIntegerBy = wY.idiv = function(ss) {
      var Ms = this.constructor;
      return gb(sb(this, new Ms(ss), 0, 1), Ms.precision)
    }, wY.equals = wY.eq = function(ss) {
      return !this.cmp(ss)
    }, wY.exponent = function() {
      return qb(this)
    }, wY.greaterThan = wY.gt = function(ss) {
      return this.cmp(ss) > 0
    }, wY.greaterThanOrEqualTo = wY.gte = function(ss) {
      return this.cmp(ss) >= 0
    }, wY.isInteger = wY.isint = function() {
      return this.e > this.d.length - 2
    }, wY.isNegative = wY.isneg = function() {
      return this.s < 0
    }, wY.isPositive = wY.ispos = function() {
      return this.s > 0
    }, wY.isZero = function() {
      return 0 === this.s
    }, wY.lessThan = wY.lt = function(ss) {
      return this.cmp(ss) < 0
    }, wY.lessThanOrEqualTo = wY.lte = function(ss) {
      return this.cmp(ss) < 1
    }, wY.logarithm = wY.log = function(ss) {
      var Ms, qs = this,
        Ps = qs.constructor,
        as = Ps.precision,
        Ys = as + 5;
      if (void 0 === ss) ss = new Ps(10);
      else if ((ss = new Ps(ss)).s < 1 || ss.eq(TY)) throw Error(fY + "NaN");
      if (qs.s < 1) throw Error(fY + (qs.s ? "NaN" : "-Infinity"));
      return qs.eq(TY) ? new Ps(0) : (AY = !1, Ms = sb(Yb(qs, Ys), Yb(ss, Ys), Ys), AY = !0, gb(Ms, as))
    }, wY.minus = wY.sub = function(ss) {
      var Ms = this;
      return ss = new Ms.constructor(ss), Ms.s == ss.s ? vb(Ms, ss) : rY(Ms, (ss.s = -ss.s, ss))
    }, wY.modulo = wY.mod = function(ss) {
      var Ms, qs = this,
        Ps = qs.constructor,
        as = Ps.precision;
      if (!(ss = new Ps(ss)).s) throw Error(fY + "NaN");
      return qs.s ? (AY = !1, Ms = sb(qs, ss, 0, 1).times(ss), AY = !0, qs.minus(Ms)) : gb(new Ps(qs), as)
    }, wY.naturalExponential = wY.exp = function() {
      return Mb(this)
    }, wY.naturalLogarithm = wY.ln = function() {
      return Yb(this)
    }, wY.negated = wY.neg = function() {
      var ss = new this.constructor(this);
      return ss.s = -ss.s || 0, ss
    }, wY.plus = wY.add = function(ss) {
      var Ms = this;
      return ss = new Ms.constructor(ss), Ms.s == ss.s ? rY(Ms, ss) : vb(Ms, (ss.s = -ss.s, ss))
    }, wY.precision = wY.sd = function(ss) {
      var Ms, qs, Ps, as = this;
      if (void 0 !== ss && ss !== !!ss && 1 !== ss && 0 !== ss) throw Error(RY + ss);
      if (Ms = qb(as) + 1, qs = 7 * (Ps = as.d.length - 1) + 1, Ps = as.d[Ps]) {
        for (; Ps % 10 == 0; Ps /= 10) qs--;
        for (Ps = as.d[0]; Ps >= 10; Ps /= 10) qs++
      }
      return ss && Ms > qs ? Ms : qs
    }, wY.squareRoot = wY.sqrt = function() {
      var ss, Ms, qs, Ps, as, Ys, bs, gs = this,
        vs = gs.constructor;
      if (gs.s < 1) {
        if (!gs.s) return new vs(0);
        throw Error(fY + "NaN")
      }
      for (ss = qb(gs), AY = !1, 0 == (as = Math.sqrt(+gs)) || as == 1 / 0 ? (((Ms = mY(gs.d)).length + ss) % 2 == 0 && (Ms += "0"), as = Math.sqrt(Ms), ss = CY((ss + 1) / 2) - (ss < 0 || ss % 2), Ps = new vs(Ms = as == 1 / 0 ? "5e" + ss : (Ms = as.toExponential()).slice(0, Ms.indexOf("e") + 1) + ss)) : Ps = new vs(as.toString()), as = bs = (qs = vs.precision) + 3;;)
        if (Ps = (Ys = Ps).plus(sb(gs, Ys, bs + 2)).times(.5), mY(Ys.d).slice(0, bs) === (Ms = mY(Ps.d)).slice(0, bs)) {
          if (Ms = Ms.slice(bs - 3, bs + 1), as == bs && "4999" == Ms) {
            if (gb(Ys, qs + 1, 0), Ys.times(Ys).eq(gs)) {
              Ps = Ys;
              break
            }
          } else if ("9999" != Ms) break;
          bs += 4
        } return AY = !0, gb(Ps, qs)
    }, wY.times = wY.mul = function(ss) {
      var Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs = this,
        Xs = zs.constructor,
        ds = zs.d,
        os = (ss = new Xs(ss)).d;
      if (!zs.s || !ss.s) return new Xs(0);
      for (ss.s *= zs.s, qs = zs.e + ss.e, (vs = ds.length) < (Fs = os.length) && (Ys = ds, ds = os, os = Ys, bs = vs, vs = Fs, Fs = bs), Ys = [], Ps = bs = vs + Fs; Ps--;) Ys.push(0);
      for (Ps = Fs; --Ps >= 0;) {
        for (Ms = 0, as = vs + Ps; as > Ps;) gs = Ys[as] + os[Ps] * ds[as - Ps - 1] + Ms, Ys[as--] = gs % NY | 0, Ms = gs / NY | 0;
        Ys[as] = (Ys[as] + Ms) % NY | 0
      }
      for (; !Ys[--bs];) Ys.pop();
      return Ms ? ++qs : Ys.shift(), ss.d = Ys, ss.e = qs, AY ? gb(ss, Xs.precision) : ss
    }, wY.toDecimalPlaces = wY.todp = function(ss, Ms) {
      var qs = this,
        Ps = qs.constructor;
      return qs = new Ps(qs), void 0 === ss ? qs : (jY(ss, 0, lY), void 0 === Ms ? Ms = Ps.rounding : jY(Ms, 0, 8), gb(qs, ss + qb(qs) + 1, Ms))
    }, wY.toExponential = function(ss, Ms) {
      var qs, Ps = this,
        as = Ps.constructor;
      return void 0 === ss ? qs = Fb(Ps, !0) : (jY(ss, 0, lY), void 0 === Ms ? Ms = as.rounding : jY(Ms, 0, 8), qs = Fb(Ps = gb(new as(Ps), ss + 1, Ms), !0, ss + 1)), qs
    }, wY.toFixed = function(ss, Ms) {
      var qs, Ps, as = this,
        Ys = as.constructor;
      return void 0 === ss ? Fb(as) : (jY(ss, 0, lY), void 0 === Ms ? Ms = Ys.rounding : jY(Ms, 0, 8), qs = Fb((Ps = gb(new Ys(as), ss + qb(as) + 1, Ms)).abs(), !1, ss + qb(Ps) + 1), as.isneg() && !as.isZero() ? "-" + qs : qs)
    }, wY.toInteger = wY.toint = function() {
      var ss = this,
        Ms = ss.constructor;
      return gb(new Ms(ss), qb(ss) + 1, Ms.rounding)
    }, wY.toNumber = function() {
      return +this
    }, wY.toPower = wY.pow = function(ss) {
      var Ms, qs, Ps, as, Ys, bs, gs = this,
        vs = gs.constructor,
        Fs = +(ss = new vs(ss));
      if (!ss.s) return new vs(TY);
      if (!(gs = new vs(gs)).s) {
        if (ss.s < 1) throw Error(fY + "Infinity");
        return gs
      }
      if (gs.eq(TY)) return gs;
      if (Ps = vs.precision, ss.eq(TY)) return gb(gs, Ps);
      if (bs = (Ms = ss.e) >= (qs = ss.d.length - 1), Ys = gs.s, bs) {
        if ((qs = Fs < 0 ? -Fs : Fs) <= uY) {
          for (as = new vs(TY), Ms = Math.ceil(Ps / 7 + 4), AY = !1; qs % 2 && zb((as = as.times(gs)).d, Ms), 0 !== (qs = CY(qs / 2));) zb((gs = gs.times(gs)).d, Ms);
          return AY = !0, ss.s < 0 ? new vs(TY).div(as) : gb(as, Ps)
        }
      } else if (Ys < 0) throw Error(fY + "NaN");
      return Ys = Ys < 0 && 1 & ss.d[Math.max(Ms, qs)] ? -1 : 1, gs.s = 1, AY = !1, as = ss.times(Yb(gs, Ps + 12)), AY = !0, (as = Mb(as)).s = Ys, as
    }, wY.toPrecision = function(ss, Ms) {
      var qs, Ps, as = this,
        Ys = as.constructor;
      return void 0 === ss ? Ps = Fb(as, (qs = qb(as)) <= Ys.toExpNeg || qs >= Ys.toExpPos) : (jY(ss, 1, lY), void 0 === Ms ? Ms = Ys.rounding : jY(Ms, 0, 8), Ps = Fb(as = gb(new Ys(as), ss, Ms), ss <= (qs = qb(as)) || qs <= Ys.toExpNeg, ss)), Ps
    }, wY.toSignificantDigits = wY.tosd = function(ss, Ms) {
      var qs = this.constructor;
      return void 0 === ss ? (ss = qs.precision, Ms = qs.rounding) : (jY(ss, 1, lY), void 0 === Ms ? Ms = qs.rounding : jY(Ms, 0, 8)), gb(new qs(this), ss, Ms)
    }, wY.toString = wY.valueOf = wY.val = wY.toJSON = wY[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var ss = this,
        Ms = qb(ss),
        qs = ss.constructor;
      return Fb(ss, Ms <= qs.toExpNeg || Ms >= qs.toExpPos)
    };
    var sb = function() {
      function ss(ss, Ms) {
        var qs, Ps = 0,
          as = ss.length;
        for (ss = ss.slice(); as--;) qs = ss[as] * Ms + Ps, ss[as] = qs % NY | 0, Ps = qs / NY | 0;
        return Ps && ss.unshift(Ps), ss
      }

      function Ms(ss, Ms, qs, Ps) {
        var as, Ys;
        if (qs != Ps) Ys = qs > Ps ? 1 : -1;
        else
          for (as = Ys = 0; as < qs; as++)
            if (ss[as] != Ms[as]) {
              Ys = ss[as] > Ms[as] ? 1 : -1;
              break
            } return Ys
      }

      function qs(ss, Ms, qs) {
        for (var Ps = 0; qs--;) ss[qs] -= Ps, Ps = ss[qs] < Ms[qs] ? 1 : 0, ss[qs] = Ps * NY + ss[qs] - Ms[qs];
        for (; !ss[0] && ss.length > 1;) ss.shift()
      }
      return function(Ps, as, Ys, bs) {
        var gs, vs, Fs, zs, Xs, ds, os, Bs, Os, is, Ds, ts, Gs, Zs, Us, Qs, Ws, Es, cs = Ps.constructor,
          Ss = Ps.s == as.s ? 1 : -1,
          ps = Ps.d,
          Hs = as.d;
        if (!Ps.s) return new cs(Ps);
        if (!as.s) throw Error(fY + "Division by zero");
        for (vs = Ps.e - as.e, Ws = Hs.length, Us = ps.length, Bs = (os = new cs(Ss)).d = [], Fs = 0; Hs[Fs] == (ps[Fs] || 0);) ++Fs;
        if (Hs[Fs] > (ps[Fs] || 0) && --vs, (ts = null == Ys ? Ys = cs.precision : bs ? Ys + (qb(Ps) - qb(as)) + 1 : Ys) < 0) return new cs(0);
        if (ts = ts / 7 + 2 | 0, Fs = 0, 1 == Ws)
          for (zs = 0, Hs = Hs[0], ts++;
            (Fs < Us || zs) && ts--; Fs++) Gs = zs * NY + (ps[Fs] || 0), Bs[Fs] = Gs / Hs | 0, zs = Gs % Hs | 0;
        else {
          for ((zs = NY / (Hs[0] + 1) | 0) > 1 && (Hs = ss(Hs, zs), ps = ss(ps, zs), Ws = Hs.length, Us = ps.length), Zs = Ws, is = (Os = ps.slice(0, Ws)).length; is < Ws;) Os[is++] = 0;
          (Es = Hs.slice()).unshift(0), Qs = Hs[0], Hs[1] >= NY / 2 && ++Qs;
          do {
            zs = 0, (gs = Ms(Hs, Os, Ws, is)) < 0 ? (Ds = Os[0], Ws != is && (Ds = Ds * NY + (Os[1] || 0)), (zs = Ds / Qs | 0) > 1 ? (zs >= NY && (zs = NY - 1), 1 == (gs = Ms(Xs = ss(Hs, zs), Os, ds = Xs.length, is = Os.length)) && (zs--, qs(Xs, Ws < ds ? Es : Hs, ds))) : (0 == zs && (gs = zs = 1), Xs = Hs.slice()), (ds = Xs.length) < is && Xs.unshift(0), qs(Os, Xs, is), -1 == gs && (gs = Ms(Hs, Os, Ws, is = Os.length)) < 1 && (zs++, qs(Os, Ws < is ? Es : Hs, is)), is = Os.length) : 0 === gs && (zs++, Os = [0]), Bs[Fs++] = zs, gs && Os[0] ? Os[is++] = ps[Zs] || 0 : (Os = [ps[Zs]], is = 1)
          } while ((Zs++ < Us || void 0 !== Os[0]) && ts--)
        }
        return Bs[0] || Bs.shift(), os.e = vs, gb(os, bs ? Ys + qb(os) + 1 : Ys)
      }
    }();

    function Mb(ss, Ms) {
      var qs, Ps, as, Ys, bs, gs = 0,
        vs = 0,
        Fs = ss.constructor,
        zs = Fs.precision;
      if (qb(ss) > 16) throw Error(yY + qb(ss));
      if (!ss.s) return new Fs(TY);
      for (null == Ms ? (AY = !1, bs = zs) : bs = Ms, Ys = new Fs(.03125); ss.abs().gte(.1);) ss = ss.times(Ys), vs += 5;
      for (bs += Math.log(eY(2, vs)) / Math.LN10 * 2 + 5 | 0, qs = Ps = as = new Fs(TY), Fs.precision = bs;;) {
        if (Ps = gb(Ps.times(ss), bs), qs = qs.times(++gs), mY((Ys = as.plus(sb(Ps, qs, bs))).d).slice(0, bs) === mY(as.d).slice(0, bs)) {
          for (; vs--;) as = gb(as.times(as), bs);
          return Fs.precision = zs, null == Ms ? (AY = !0, gb(as, zs)) : as
        }
        as = Ys
      }
    }

    function qb(ss) {
      for (var Ms = 7 * ss.e, qs = ss.d[0]; qs >= 10; qs /= 10) Ms++;
      return Ms
    }

    function Pb(ss, Ms, qs) {
      if (Ms > ss.LN10.sd()) throw AY = !0, qs && (ss.precision = qs), Error(fY + "LN10 precision limit exceeded");
      return gb(new ss(ss.LN10), Ms)
    }

    function ab(ss) {
      for (var Ms = ""; ss--;) Ms += "0";
      return Ms
    }

    function Yb(ss, Ms) {
      var qs, Ps, as, Ys, bs, gs, vs, Fs, zs, Xs = 1,
        ds = ss,
        os = ds.d,
        Bs = ds.constructor,
        Os = Bs.precision;
      if (ds.s < 1) throw Error(fY + (ds.s ? "NaN" : "-Infinity"));
      if (ds.eq(TY)) return new Bs(0);
      if (null == Ms ? (AY = !1, Fs = Os) : Fs = Ms, ds.eq(10)) return null == Ms && (AY = !0), Pb(Bs, Fs);
      if (Fs += 10, Bs.precision = Fs, Ps = (qs = mY(os)).charAt(0), Ys = qb(ds), !(Math.abs(Ys) < 15e14)) return vs = Pb(Bs, Fs + 2, Os).times(Ys + ""), ds = Yb(new Bs(Ps + "." + qs.slice(1)), Fs - 10).plus(vs), Bs.precision = Os, null == Ms ? (AY = !0, gb(ds, Os)) : ds;
      for (; Ps < 7 && 1 != Ps || 1 == Ps && qs.charAt(1) > 3;) Ps = (qs = mY((ds = ds.times(ss)).d)).charAt(0), Xs++;
      for (Ys = qb(ds), Ps > 1 ? (ds = new Bs("0." + qs), Ys++) : ds = new Bs(Ps + "." + qs.slice(1)), gs = bs = ds = sb(ds.minus(TY), ds.plus(TY), Fs), zs = gb(ds.times(ds), Fs), as = 3;;) {
        if (bs = gb(bs.times(zs), Fs), mY((vs = gs.plus(sb(bs, new Bs(as), Fs))).d).slice(0, Fs) === mY(gs.d).slice(0, Fs)) return gs = gs.times(2), 0 !== Ys && (gs = gs.plus(Pb(Bs, Fs + 2, Os).times(Ys + ""))), gs = sb(gs, new Bs(Xs), Fs), Bs.precision = Os, null == Ms ? (AY = !0, gb(gs, Os)) : gs;
        gs = vs, as += 2
      }
    }

    function bb(ss, Ms) {
      var qs, Ps, as;
      for ((qs = Ms.indexOf(".")) > -1 && (Ms = Ms.replace(".", "")), (Ps = Ms.search(/e/i)) > 0 ? (qs < 0 && (qs = Ps), qs += +Ms.slice(Ps + 1), Ms = Ms.substring(0, Ps)) : qs < 0 && (qs = Ms.length), Ps = 0; 48 === Ms.charCodeAt(Ps);) ++Ps;
      for (as = Ms.length; 48 === Ms.charCodeAt(as - 1);) --as;
      if (Ms = Ms.slice(Ps, as)) {
        if (as -= Ps, qs = qs - Ps - 1, ss.e = CY(qs / 7), ss.d = [], Ps = (qs + 1) % 7, qs < 0 && (Ps += 7), Ps < as) {
          for (Ps && ss.d.push(+Ms.slice(0, Ps)), as -= 7; Ps < as;) ss.d.push(+Ms.slice(Ps, Ps += 7));
          Ps = 7 - (Ms = Ms.slice(Ps)).length
        } else Ps -= as;
        for (; Ps--;) Ms += "0";
        if (ss.d.push(+Ms), AY && (ss.e > VY || ss.e < -VY)) throw Error(yY + qs)
      } else ss.s = 0, ss.e = 0, ss.d = [0];
      return ss
    }

    function gb(ss, Ms, qs) {
      var Ps, as, Ys, bs, gs, vs, Fs, zs, Xs = ss.d;
      for (bs = 1, Ys = Xs[0]; Ys >= 10; Ys /= 10) bs++;
      if ((Ps = Ms - bs) < 0) Ps += 7, as = Ms, Fs = Xs[zs = 0];
      else {
        if ((zs = Math.ceil((Ps + 1) / 7)) >= (Ys = Xs.length)) return ss;
        for (Fs = Ys = Xs[zs], bs = 1; Ys >= 10; Ys /= 10) bs++;
        as = (Ps %= 7) - 7 + bs
      }
      if (void 0 !== qs && (gs = Fs / (Ys = eY(10, bs - as - 1)) % 10 | 0, vs = Ms < 0 || void 0 !== Xs[zs + 1] || Fs % Ys, vs = qs < 4 ? (gs || vs) && (0 == qs || qs == (ss.s < 0 ? 3 : 2)) : gs > 5 || 5 == gs && (4 == qs || vs || 6 == qs && (Ps > 0 ? as > 0 ? Fs / eY(10, bs - as) : 0 : Xs[zs - 1]) % 10 & 1 || qs == (ss.s < 0 ? 8 : 7))), Ms < 1 || !Xs[0]) return vs ? (Ys = qb(ss), Xs.length = 1, Ms = Ms - Ys - 1, Xs[0] = eY(10, (7 - Ms % 7) % 7), ss.e = CY(-Ms / 7) || 0) : (Xs.length = 1, Xs[0] = ss.e = ss.s = 0), ss;
      if (0 == Ps ? (Xs.length = zs, Ys = 1, zs--) : (Xs.length = zs + 1, Ys = eY(10, 7 - Ps), Xs[zs] = as > 0 ? (Fs / eY(10, bs - as) % eY(10, as) | 0) * Ys : 0), vs)
        for (;;) {
          if (0 == zs) {
            (Xs[0] += Ys) == NY && (Xs[0] = 1, ++ss.e);
            break
          }
          if (Xs[zs] += Ys, Xs[zs] != NY) break;
          Xs[zs--] = 0, Ys = 1
        }
      for (Ps = Xs.length; 0 === Xs[--Ps];) Xs.pop();
      if (AY && (ss.e > VY || ss.e < -VY)) throw Error(yY + qb(ss));
      return ss
    }

    function vb(ss, Ms) {
      var qs, Ps, as, Ys, bs, gs, vs, Fs, zs, Xs, ds = ss.constructor,
        os = ds.precision;
      if (!ss.s || !Ms.s) return Ms.s ? Ms.s = -Ms.s : Ms = new ds(ss), AY ? gb(Ms, os) : Ms;
      if (vs = ss.d, Xs = Ms.d, Ps = Ms.e, Fs = ss.e, vs = vs.slice(), bs = Fs - Ps) {
        for ((zs = bs < 0) ? (qs = vs, bs = -bs, gs = Xs.length) : (qs = Xs, Ps = Fs, gs = vs.length), bs > (as = Math.max(Math.ceil(os / 7), gs) + 2) && (bs = as, qs.length = 1), qs.reverse(), as = bs; as--;) qs.push(0);
        qs.reverse()
      } else {
        for ((zs = (as = vs.length) < (gs = Xs.length)) && (gs = as), as = 0; as < gs; as++)
          if (vs[as] != Xs[as]) {
            zs = vs[as] < Xs[as];
            break
          } bs = 0
      }
      for (zs && (qs = vs, vs = Xs, Xs = qs, Ms.s = -Ms.s), gs = vs.length, as = Xs.length - gs; as > 0; --as) vs[gs++] = 0;
      for (as = Xs.length; as > bs;) {
        if (vs[--as] < Xs[as]) {
          for (Ys = as; Ys && 0 === vs[--Ys];) vs[Ys] = NY - 1;
          --vs[Ys], vs[as] += NY
        }
        vs[as] -= Xs[as]
      }
      for (; 0 === vs[--gs];) vs.pop();
      for (; 0 === vs[0]; vs.shift()) --Ps;
      return vs[0] ? (Ms.d = vs, Ms.e = Ps, AY ? gb(Ms, os) : Ms) : new ds(0)
    }

    function Fb(ss, Ms, qs) {
      var Ps, as = qb(ss),
        Ys = mY(ss.d),
        bs = Ys.length;
      return Ms ? (qs && (Ps = qs - bs) > 0 ? Ys = Ys.charAt(0) + "." + Ys.slice(1) + ab(Ps) : bs > 1 && (Ys = Ys.charAt(0) + "." + Ys.slice(1)), Ys = Ys + (as < 0 ? "e" : "e+") + as) : as < 0 ? (Ys = "0." + ab(-as - 1) + Ys, qs && (Ps = qs - bs) > 0 && (Ys += ab(Ps))) : as >= bs ? (Ys += ab(as + 1 - bs), qs && (Ps = qs - as - 1) > 0 && (Ys = Ys + "." + ab(Ps))) : ((Ps = as + 1) < bs && (Ys = Ys.slice(0, Ps) + "." + Ys.slice(Ps)), qs && (Ps = qs - bs) > 0 && (as + 1 === bs && (Ys += "."), Ys += ab(Ps))), ss.s < 0 ? "-" + Ys : Ys
    }

    function zb(ss, Ms) {
      if (ss.length > Ms) return ss.length = Ms, !0
    }

    function Xb(ss) {
      if (!ss || "object" !== typeof ss) throw Error(fY + "Object expected");
      var Ms, qs, Ps, as = ["precision", 1, lY, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (Ms = 0; Ms < as.length; Ms += 3)
        if (void 0 !== (Ps = ss[qs = as[Ms]])) {
          if (!(CY(Ps) === Ps && Ps >= as[Ms + 1] && Ps <= as[Ms + 2])) throw Error(RY + qs + ": " + Ps);
          this[qs] = Ps
        } if (void 0 !== (Ps = ss[qs = "LN10"])) {
        if (Ps != Math.LN10) throw Error(RY + qs + ": " + Ps);
        this[qs] = new this(Ps)
      }
      return this
    }
    var db = function ss(Ms) {
      var qs, Ps, as;

      function Ys(ss) {
        var Ms = this;
        if (!(Ms instanceof Ys)) return new Ys(ss);
        if (Ms.constructor = Ys, ss instanceof Ys) return Ms.s = ss.s, Ms.e = ss.e, void(Ms.d = (ss = ss.d) ? ss.slice() : ss);
        if ("number" === typeof ss) {
          if (0 * ss !== 0) throw Error(RY + ss);
          if (ss > 0) Ms.s = 1;
          else {
            if (!(ss < 0)) return Ms.s = 0, Ms.e = 0, void(Ms.d = [0]);
            ss = -ss, Ms.s = -1
          }
          return ss === ~~ss && ss < 1e7 ? (Ms.e = 0, void(Ms.d = [ss])) : bb(Ms, ss.toString())
        }
        if ("string" !== typeof ss) throw Error(RY + ss);
        if (45 === ss.charCodeAt(0) ? (ss = ss.slice(1), Ms.s = -1) : Ms.s = 1, !hY.test(ss)) throw Error(RY + ss);
        bb(Ms, ss)
      }
      if (Ys.prototype = wY, Ys.ROUND_UP = 0, Ys.ROUND_DOWN = 1, Ys.ROUND_CEIL = 2, Ys.ROUND_FLOOR = 3, Ys.ROUND_HALF_UP = 4, Ys.ROUND_HALF_DOWN = 5, Ys.ROUND_HALF_EVEN = 6, Ys.ROUND_HALF_CEIL = 7, Ys.ROUND_HALF_FLOOR = 8, Ys.clone = ss, Ys.config = Ys.set = Xb, void 0 === Ms && (Ms = {}), Ms)
        for (as = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], qs = 0; qs < as.length;) Ms.hasOwnProperty(Ps = as[qs++]) || (Ms[Ps] = this[Ps]);
      return Ys.config(Ms), Ys
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    TY = new db(1);
    var ob;
    ! function(ss) {
      ss.AED = "aed", ss.AFN = "afn", ss.ALL = "all", ss.AMD = "amd", ss.ANG = "ang", ss.AOA = "aoa", ss.ARS = "ars", ss.AUD = "aud", ss.AWG = "awg", ss.AZN = "azn", ss.BAM = "bam", ss.BBD = "bbd", ss.BDT = "bdt", ss.BGN = "bgn", ss.BHD = "bhd", ss.BIF = "bif", ss.BMD = "bmd", ss.BND = "bnd", ss.BOB = "bob", ss.BOV = "bov", ss.BRL = "brl", ss.BSD = "bsd", ss.BTN = "btn", ss.BWP = "bwp", ss.BYN = "byn", ss.BYR = "byr", ss.BZD = "bzd", ss.CAD = "cad", ss.CDF = "cdf", ss.CHE = "che", ss.CHF = "chf", ss.CHW = "chw", ss.CLF = "clf", ss.CLP = "clp", ss.CNY = "cny", ss.COP = "cop", ss.COU = "cou", ss.CRC = "crc", ss.CUC = "cuc", ss.CUP = "cup", ss.CVE = "cve", ss.CZK = "czk", ss.DJF = "djf", ss.DKK = "dkk", ss.DOP = "dop", ss.DZD = "dzd", ss.EGP = "egp", ss.ERN = "ern", ss.ETB = "etb", ss.EUR = "eur", ss.FJD = "fjd", ss.FKP = "fkp", ss.GBP = "gbp", ss.GEL = "gel", ss.GHS = "ghs", ss.GIP = "gip", ss.GMD = "gmd", ss.GNF = "gnf", ss.GTQ = "gtq", ss.GYD = "gyd", ss.HKD = "hkd", ss.HNL = "hnl", ss.HRK = "hrk", ss.HTG = "htg", ss.HUF = "huf", ss.IDR = "idr", ss.ILS = "ils", ss.INR = "inr", ss.IQD = "iqd", ss.IRR = "irr", ss.ISK = "isk", ss.JMD = "jmd", ss.JOD = "jod", ss.JPY = "jpy", ss.KES = "kes", ss.KGS = "kgs", ss.KHR = "khr", ss.KMF = "kmf", ss.KPW = "kpw", ss.KRW = "krw", ss.KWD = "kwd", ss.KYD = "kyd", ss.KZT = "kzt", ss.LAK = "lak", ss.LBP = "lbp", ss.LKR = "lkr", ss.LRD = "lrd", ss.LSL = "lsl", ss.LTL = "ltl", ss.LVL = "lvl", ss.LYD = "lyd", ss.MAD = "mad", ss.MDL = "mdl", ss.MGA = "mga", ss.MKD = "mkd", ss.MMK = "mmk", ss.MNT = "mnt", ss.MOP = "mop", ss.MRO = "mro", ss.MUR = "mur", ss.MVR = "mvr", ss.MWK = "mwk", ss.MXN = "mxn", ss.MXV = "mxv", ss.MYR = "myr", ss.MZN = "mzn", ss.NAD = "nad", ss.NGN = "ngn", ss.NIO = "nio", ss.NOK = "nok", ss.NPR = "npr", ss.NZD = "nzd", ss.OMR = "omr", ss.PAB = "pab", ss.PEN = "pen", ss.PGK = "pgk", ss.PHP = "php", ss.PKR = "pkr", ss.PLN = "pln", ss.PYG = "pyg", ss.QAR = "qar", ss.RON = "ron", ss.RSD = "rsd", ss.RUB = "rub", ss.RWF = "rwf", ss.SAR = "sar", ss.SBD = "sbd", ss.SCR = "scr", ss.SDG = "sdg", ss.SEK = "sek", ss.SGD = "sgd", ss.SHP = "shp", ss.SLL = "sll", ss.SOS = "sos", ss.SRD = "srd", ss.SSP = "ssp", ss.STD = "std", ss.SVC = "svc", ss.SYP = "syp", ss.SZL = "szl", ss.THB = "thb", ss.TJS = "tjs", ss.TMT = "tmt", ss.TND = "tnd", ss.TOP = "top", ss.TRY = "try", ss.TTD = "ttd", ss.TWD = "twd", ss.TZS = "tzs", ss.UAH = "uah", ss.UGX = "ugx", ss.USD = "usd", ss.USN = "usn", ss.USS = "uss", ss.UYI = "uyi", ss.UYU = "uyu", ss.UZS = "uzs", ss.VEF = "vef", ss.VND = "vnd", ss.VUV = "vuv", ss.WST = "wst", ss.XAF = "xaf", ss.XAG = "xag", ss.XAU = "xau", ss.XBA = "xba", ss.XBB = "xbb", ss.XBC = "xbc", ss.XBD = "xbd", ss.XCD = "xcd", ss.XDR = "xdr", ss.XFU = "xfu", ss.XOF = "xof", ss.XPD = "xpd", ss.XPF = "xpf", ss.XPT = "xpt", ss.XSU = "xsu", ss.XTS = "xts", ss.XUA = "xua", ss.YER = "yer", ss.ZAR = "zar", ss.ZMW = "zmw", ss.ZWL = "zwl"
    }(ob || (ob = {}));
    ob.AED, ob.AFN, ob.ALL, ob.AMD, ob.ANG, ob.AOA, ob.ARS, ob.AUD, ob.AWG, ob.AZN, ob.BAM, ob.BBD, ob.BDT, ob.BGN, ob.BHD, ob.BIF, ob.BMD, ob.BND, ob.BOB, ob.BOV, ob.BRL, ob.BSD, ob.BTN, ob.BWP, ob.BYR, ob.BYN, ob.BZD, ob.CAD, ob.CDF, ob.CHE, ob.CHF, ob.CHW, ob.CLF, ob.CLP, ob.CNY, ob.COP, ob.COU, ob.CRC, ob.CUC, ob.CUP, ob.CVE, ob.CZK, ob.DJF, ob.DKK, ob.DOP, ob.DZD, ob.EGP, ob.ERN, ob.ETB, ob.EUR, ob.FJD, ob.FKP, ob.GBP, ob.GEL, ob.GHS, ob.GIP, ob.GMD, ob.GNF, ob.GTQ, ob.GYD, ob.HKD, ob.HNL, ob.HRK, ob.HTG, ob.HUF, ob.IDR, ob.ILS, ob.INR, ob.IQD, ob.IRR, ob.ISK, ob.JMD, ob.JOD, ob.JPY, ob.KES, ob.KGS, ob.KHR, ob.KMF, ob.KPW, ob.KRW, ob.KWD, ob.KYD, ob.KZT, ob.LAK, ob.LBP, ob.LKR, ob.LRD, ob.LSL, ob.LTL, ob.LVL, ob.LYD, ob.MAD, ob.MDL, ob.MGA, ob.MKD, ob.MMK, ob.MNT, ob.MOP, ob.MRO, ob.MUR, ob.MVR, ob.MWK, ob.MXN, ob.MXV, ob.MYR, ob.MZN, ob.NAD, ob.NGN, ob.NIO, ob.NOK, ob.NPR, ob.NZD, ob.OMR, ob.PAB, ob.PEN, ob.PGK, ob.PHP, ob.PKR, ob.PLN, ob.PYG, ob.QAR, ob.RON, ob.RSD, ob.RUB, ob.RWF, ob.SAR, ob.SBD, ob.SCR, ob.SDG, ob.SEK, ob.SGD, ob.SHP, ob.SLL, ob.SOS, ob.SRD, ob.SSP, ob.STD, ob.SVC, ob.SYP, ob.SZL, ob.THB, ob.TJS, ob.TMT, ob.TND, ob.TOP, ob.TRY, ob.TTD, ob.TWD, ob.TZS, ob.UAH, ob.UGX, ob.USD, ob.USN, ob.USS, ob.UYI, ob.UYU, ob.UZS, ob.VEF, ob.VND, ob.VUV, ob.WST, ob.XAF, ob.XAG, ob.XAU, ob.XBA, ob.XBB, ob.XBC, ob.XBD, ob.XCD, ob.XDR, ob.XFU, ob.XOF, ob.XPD, ob.XPF, ob.XPT, ob.XSU, ob.XTS, ob.XUA, ob.YER, ob.ZAR, ob.ZMW, ob.ZWL;
    var Bb, Ob = {
      exports: {}
    };
    Bb || (Bb = 1, function(ss, Ms) {
      var qs = "__lodash_hash_undefined__",
        Ps = 9007199254740991,
        Ys = "[object Arguments]",
        bs = "[object Array]",
        gs = "[object Boolean]",
        vs = "[object Date]",
        Fs = "[object Error]",
        zs = "[object Function]",
        Xs = "[object Map]",
        ds = "[object Number]",
        os = "[object Object]",
        Bs = "[object Promise]",
        Os = "[object RegExp]",
        is = "[object Set]",
        Ds = "[object String]",
        ts = "[object Symbol]",
        Gs = "[object WeakMap]",
        Zs = "[object ArrayBuffer]",
        Us = "[object DataView]",
        Qs = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        Ws = /^\w*$/,
        Es = /^\./,
        cs = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        Ss = /\\(\\)?/g,
        ps = /^\[object .+?Constructor\]$/,
        Hs = /^(?:0|[1-9]\d*)$/,
        Ks = {};
      Ks["[object Float32Array]"] = Ks["[object Float64Array]"] = Ks["[object Int8Array]"] = Ks["[object Int16Array]"] = Ks["[object Int32Array]"] = Ks["[object Uint8Array]"] = Ks["[object Uint8ClampedArray]"] = Ks["[object Uint16Array]"] = Ks["[object Uint32Array]"] = !0, Ks[Ys] = Ks[bs] = Ks[Zs] = Ks[gs] = Ks[Us] = Ks[vs] = Ks[Fs] = Ks[zs] = Ks[Xs] = Ks[ds] = Ks[os] = Ks[Os] = Ks[is] = Ks[Ds] = Ks[Gs] = !1;
      var ns = "object" == typeof as && as && as.Object === Object && as,
        Is = "object" == typeof self && self && self.Object === Object && self,
        ks = ns || Is || Function("return this")(),
        xs = Ms && !Ms.nodeType && Ms,
        Ls = xs && ss && !ss.nodeType && ss,
        Ts = Ls && Ls.exports === xs && ns.process,
        ls = function() {
          try {
            return Ts && Ts.binding("util")
          } catch (ss) {}
        }(),
        As = ls && ls.isTypedArray;

      function fs(ss, Ms) {
        for (var qs = -1, Ps = ss ? ss.length : 0; ++qs < Ps && !1 !== Ms(ss[qs], qs, ss););
        return ss
      }

      function Rs(ss, Ms) {
        for (var qs = -1, Ps = ss ? ss.length : 0; ++qs < Ps;)
          if (Ms(ss[qs], qs, ss)) return !0;
        return !1
      }

      function ys(ss) {
        var Ms = !1;
        if (null != ss && "function" != typeof ss.toString) try {
          Ms = !!(ss + "")
        } catch (qs) {}
        return Ms
      }

      function Cs(ss) {
        var Ms = -1,
          qs = Array(ss.size);
        return ss.forEach((function(ss, Ps) {
          qs[++Ms] = [Ps, ss]
        })), qs
      }

      function es(ss, Ms) {
        return function(qs) {
          return ss(Ms(qs))
        }
      }

      function hs(ss) {
        var Ms = -1,
          qs = Array(ss.size);
        return ss.forEach((function(ss) {
          qs[++Ms] = ss
        })), qs
      }
      var Ns = Array.prototype,
        us = Function.prototype,
        Vs = Object.prototype,
        ws = ks["__core-js_shared__"],
        rs = function() {
          var ss = /[^.]+$/.exec(ws && ws.keys && ws.keys.IE_PROTO || "");
          return ss ? "Symbol(src)_1." + ss : ""
        }(),
        ms = us.toString,
        sM = Vs.hasOwnProperty,
        MM = Vs.toString,
        qM = RegExp("^" + ms.call(sM).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        PM = ks.Symbol,
        aM = ks.Uint8Array,
        YM = es(Object.getPrototypeOf, Object),
        bM = Object.create,
        gM = Vs.propertyIsEnumerable,
        vM = Ns.splice,
        FM = es(Object.keys, Object),
        zM = CM(ks, "DataView"),
        XM = CM(ks, "Map"),
        dM = CM(ks, "Promise"),
        oM = CM(ks, "Set"),
        BM = CM(ks, "WeakMap"),
        OM = CM(Object, "create"),
        JM = jM(zM),
        iM = jM(XM),
        DM = jM(dM),
        tM = jM(oM),
        GM = jM(BM),
        ZM = PM ? PM.prototype : void 0,
        UM = ZM ? ZM.valueOf : void 0,
        QM = ZM ? ZM.toString : void 0;

      function WM(ss) {
        var Ms = -1,
          qs = ss ? ss.length : 0;
        for (this.clear(); ++Ms < qs;) {
          var Ps = ss[Ms];
          this.set(Ps[0], Ps[1])
        }
      }

      function EM(ss) {
        var Ms = -1,
          qs = ss ? ss.length : 0;
        for (this.clear(); ++Ms < qs;) {
          var Ps = ss[Ms];
          this.set(Ps[0], Ps[1])
        }
      }

      function cM(ss) {
        var Ms = -1,
          qs = ss ? ss.length : 0;
        for (this.clear(); ++Ms < qs;) {
          var Ps = ss[Ms];
          this.set(Ps[0], Ps[1])
        }
      }

      function SM(ss) {
        var Ms = -1,
          qs = ss ? ss.length : 0;
        for (this.__data__ = new cM; ++Ms < qs;) this.add(ss[Ms])
      }

      function pM(ss) {
        this.__data__ = new EM(ss)
      }

      function HM(ss, Ms) {
        var qs = qq(ss) || Mq(ss) ? function(ss, Ms) {
            for (var qs = -1, Ps = Array(ss); ++qs < ss;) Ps[qs] = Ms(qs);
            return Ps
          }(ss.length, String) : [],
          Ps = qs.length,
          as = !!Ps;
        for (var Ys in ss) !sM.call(ss, Ys) || as && ("length" == Ys || hM(Ys, Ps)) || qs.push(Ys);
        return qs
      }

      function KM(ss, Ms) {
        for (var qs = ss.length; qs--;)
          if (sq(ss[qs][0], Ms)) return qs;
        return -1
      }
      WM.prototype.clear = function() {
        this.__data__ = OM ? OM(null) : {}
      }, WM.prototype.delete = function(ss) {
        return this.has(ss) && delete this.__data__[ss]
      }, WM.prototype.get = function(ss) {
        var Ms = this.__data__;
        if (OM) {
          var Ps = Ms[ss];
          return Ps === qs ? void 0 : Ps
        }
        return sM.call(Ms, ss) ? Ms[ss] : void 0
      }, WM.prototype.has = function(ss) {
        var Ms = this.__data__;
        return OM ? void 0 !== Ms[ss] : sM.call(Ms, ss)
      }, WM.prototype.set = function(ss, Ms) {
        return this.__data__[ss] = OM && void 0 === Ms ? qs : Ms, this
      }, EM.prototype.clear = function() {
        this.__data__ = []
      }, EM.prototype.delete = function(ss) {
        var Ms = this.__data__,
          qs = KM(Ms, ss);
        return !(qs < 0) && (qs == Ms.length - 1 ? Ms.pop() : vM.call(Ms, qs, 1), !0)
      }, EM.prototype.get = function(ss) {
        var Ms = this.__data__,
          qs = KM(Ms, ss);
        return qs < 0 ? void 0 : Ms[qs][1]
      }, EM.prototype.has = function(ss) {
        return KM(this.__data__, ss) > -1
      }, EM.prototype.set = function(ss, Ms) {
        var qs = this.__data__,
          Ps = KM(qs, ss);
        return Ps < 0 ? qs.push([ss, Ms]) : qs[Ps][1] = Ms, this
      }, cM.prototype.clear = function() {
        this.__data__ = {
          hash: new WM,
          map: new(XM || EM),
          string: new WM
        }
      }, cM.prototype.delete = function(ss) {
        return yM(this, ss).delete(ss)
      }, cM.prototype.get = function(ss) {
        return yM(this, ss).get(ss)
      }, cM.prototype.has = function(ss) {
        return yM(this, ss).has(ss)
      }, cM.prototype.set = function(ss, Ms) {
        return yM(this, ss).set(ss, Ms), this
      }, SM.prototype.add = SM.prototype.push = function(ss) {
        return this.__data__.set(ss, qs), this
      }, SM.prototype.has = function(ss) {
        return this.__data__.has(ss)
      }, pM.prototype.clear = function() {
        this.__data__ = new EM
      }, pM.prototype.delete = function(ss) {
        return this.__data__.delete(ss)
      }, pM.prototype.get = function(ss) {
        return this.__data__.get(ss)
      }, pM.prototype.has = function(ss) {
        return this.__data__.has(ss)
      }, pM.prototype.set = function(ss, Ms) {
        var qs = this.__data__;
        if (qs instanceof EM) {
          var Ps = qs.__data__;
          if (!XM || Ps.length < 199) return Ps.push([ss, Ms]), this;
          qs = this.__data__ = new cM(Ps)
        }
        return qs.set(ss, Ms), this
      };
      var nM = function(ss, Ms, qs) {
        for (var Ps = -1, as = Object(ss), Ys = qs(ss), bs = Ys.length; bs--;) {
          var gs = Ys[++Ps];
          if (!1 === Ms(as[gs], gs, as)) break
        }
        return ss
      };

      function IM(ss, Ms) {
        return ss && nM(ss, Ms, Xq)
      }

      function kM(ss, Ms) {
        for (var qs = 0, Ps = (Ms = NM(Ms, ss) ? [Ms] : fM(Ms)).length; null != ss && qs < Ps;) ss = ss[rM(Ms[qs++])];
        return qs && qs == Ps ? ss : void 0
      }

      function xM(ss, Ms) {
        return null != ss && Ms in Object(ss)
      }

      function LM(ss, Ms, qs, Ps, as) {
        return ss === Ms || (null == ss || null == Ms || !bq(ss) && !gq(Ms) ? ss !== ss && Ms !== Ms : function(ss, Ms, qs, Ps, as, zs) {
          var Bs = qq(ss),
            Gs = qq(Ms),
            Qs = bs,
            Ws = bs;
          Bs || (Qs = (Qs = eM(ss)) == Ys ? os : Qs), Gs || (Ws = (Ws = eM(Ms)) == Ys ? os : Ws);
          var Es = Qs == os && !ys(ss),
            cs = Ws == os && !ys(Ms),
            Ss = Qs == Ws;
          if (Ss && !Es) return zs || (zs = new pM), Bs || zq(ss) ? RM(ss, Ms, qs, Ps, as, zs) : function(ss, Ms, qs, Ps, as, Ys, bs) {
            switch (qs) {
              case Us:
                if (ss.byteLength != Ms.byteLength || ss.byteOffset != Ms.byteOffset) return !1;
                ss = ss.buffer, Ms = Ms.buffer;
              case Zs:
                return !(ss.byteLength != Ms.byteLength || !Ps(new aM(ss), new aM(Ms)));
              case gs:
              case vs:
              case ds:
                return sq(+ss, +Ms);
              case Fs:
                return ss.name == Ms.name && ss.message == Ms.message;
              case Os:
              case Ds:
                return ss == Ms + "";
              case Xs:
                var zs = Cs;
              case is:
                var os = 2 & Ys;
                if (zs || (zs = hs), ss.size != Ms.size && !os) return !1;
                var Bs = bs.get(ss);
                if (Bs) return Bs == Ms;
                Ys |= 1, bs.set(ss, Ms);
                var Gs = RM(zs(ss), zs(Ms), Ps, as, Ys, bs);
                return bs.delete(ss), Gs;
              case ts:
                if (UM) return UM.call(ss) == UM.call(Ms)
            }
            return !1
          }(ss, Ms, Qs, qs, Ps, as, zs);
          if (!(2 & as)) {
            var ps = Es && sM.call(ss, "__wrapped__"),
              Hs = cs && sM.call(Ms, "__wrapped__");
            if (ps || Hs) {
              var Ks = ps ? ss.value() : ss,
                ns = Hs ? Ms.value() : Ms;
              return zs || (zs = new pM), qs(Ks, ns, Ps, as, zs)
            }
          }
          return !!Ss && (zs || (zs = new pM), function(ss, Ms, qs, Ps, as, Ys) {
            var bs = 2 & as,
              gs = Xq(ss),
              vs = gs.length,
              Fs = Xq(Ms),
              zs = Fs.length;
            if (vs != zs && !bs) return !1;
            for (var Xs = vs; Xs--;) {
              var ds = gs[Xs];
              if (!(bs ? ds in Ms : sM.call(Ms, ds))) return !1
            }
            var os = Ys.get(ss);
            if (os && Ys.get(Ms)) return os == Ms;
            var Bs = !0;
            Ys.set(ss, Ms), Ys.set(Ms, ss);
            for (var Os = bs; ++Xs < vs;) {
              var is = ss[ds = gs[Xs]],
                Ds = Ms[ds];
              if (Ps) var ts = bs ? Ps(Ds, is, ds, Ms, ss, Ys) : Ps(is, Ds, ds, ss, Ms, Ys);
              if (!(void 0 === ts ? is === Ds || qs(is, Ds, Ps, as, Ys) : ts)) {
                Bs = !1;
                break
              }
              Os || (Os = "constructor" == ds)
            }
            if (Bs && !Os) {
              var Gs = ss.constructor,
                Zs = Ms.constructor;
              Gs == Zs || !("constructor" in ss) || !("constructor" in Ms) || "function" == typeof Gs && Gs instanceof Gs && "function" == typeof Zs && Zs instanceof Zs || (Bs = !1)
            }
            return Ys.delete(ss), Ys.delete(Ms), Bs
          }(ss, Ms, qs, Ps, as, zs))
        }(ss, Ms, LM, qs, Ps, as))
      }

      function TM(ss) {
        return !(!bq(ss) || (Ms = ss, rs && rs in Ms)) && (aq(ss) || ys(ss) ? qM : ps).test(jM(ss));
        var Ms
      }

      function lM(ss) {
        return "function" == typeof ss ? ss : null == ss ? dq : "object" == typeof ss ? qq(ss) ? (Ms = ss[0], qs = ss[1], NM(Ms) && uM(qs) ? VM(rM(Ms), qs) : function(ss) {
          var Ps = function(ss, Ms, qs) {
            var Ps = null == ss ? void 0 : kM(ss, Ms);
            return void 0 === Ps ? qs : Ps
          }(ss, Ms);
          return void 0 === Ps && Ps === qs ? function(ss, Ms) {
            return null != ss && function(ss, Ms, qs) {
              Ms = NM(Ms, ss) ? [Ms] : fM(Ms);
              for (var Ps, as = -1, Ys = Ms.length; ++as < Ys;) {
                var bs = rM(Ms[as]);
                if (!(Ps = null != ss && qs(ss, bs))) break;
                ss = ss[bs]
              }
              return Ps || !!(Ys = ss ? ss.length : 0) && Yq(Ys) && hM(bs, Ys) && (qq(ss) || Mq(ss))
            }(ss, Ms, xM)
          }(ss, Ms) : LM(qs, Ps, void 0, 3)
        }) : function(ss) {
          var Ms = function(ss) {
            for (var Ms = Xq(ss), qs = Ms.length; qs--;) {
              var Ps = Ms[qs],
                as = ss[Ps];
              Ms[qs] = [Ps, as, uM(as)]
            }
            return Ms
          }(ss);
          return 1 == Ms.length && Ms[0][2] ? VM(Ms[0][0], Ms[0][1]) : function(qs) {
            return qs === ss || function(ss, Ms, qs, Ps) {
              var as = qs.length,
                Ys = as;
              if (null == ss) return !Ys;
              for (ss = Object(ss); as--;) {
                var bs = qs[as];
                if (bs[2] ? bs[1] !== ss[bs[0]] : !(bs[0] in ss)) return !1
              }
              for (; ++as < Ys;) {
                var gs = (bs = qs[as])[0],
                  vs = ss[gs],
                  Fs = bs[1];
                if (bs[2]) {
                  if (void 0 === vs && !(gs in ss)) return !1
                } else if (!LM(Fs, vs, Ps, 3, new pM)) return !1
              }
              return !0
            }(qs, 0, Ms)
          }
        }(ss) : function(ss) {
          return NM(ss) ? (Ms = rM(ss), function(ss) {
            return null == ss ? void 0 : ss[Ms]
          }) : function(ss) {
            return function(Ms) {
              return kM(Ms, ss)
            }
          }(ss);
          var Ms
        }(ss);
        var Ms, qs
      }

      function AM(ss) {
        if (! function(ss) {
            var Ms = ss && ss.constructor,
              qs = "function" == typeof Ms && Ms.prototype || Vs;
            return ss === qs
          }(ss)) return FM(ss);
        var Ms = [];
        for (var qs in Object(ss)) sM.call(ss, qs) && "constructor" != qs && Ms.push(qs);
        return Ms
      }

      function fM(ss) {
        return qq(ss) ? ss : wM(ss)
      }

      function RM(ss, Ms, qs, Ps, as, Ys) {
        var bs = 2 & as,
          gs = ss.length,
          vs = Ms.length;
        if (gs != vs && !(bs && vs > gs)) return !1;
        var Fs = Ys.get(ss);
        if (Fs && Ys.get(Ms)) return Fs == Ms;
        var zs = -1,
          Xs = !0,
          ds = 1 & as ? new SM : void 0;
        for (Ys.set(ss, Ms), Ys.set(Ms, ss); ++zs < gs;) {
          var os = ss[zs],
            Bs = Ms[zs];
          if (Ps) var Os = bs ? Ps(Bs, os, zs, Ms, ss, Ys) : Ps(os, Bs, zs, ss, Ms, Ys);
          if (void 0 !== Os) {
            if (Os) continue;
            Xs = !1;
            break
          }
          if (ds) {
            if (!Rs(Ms, (function(ss, Ms) {
                if (!ds.has(Ms) && (os === ss || qs(os, ss, Ps, as, Ys))) return ds.add(Ms)
              }))) {
              Xs = !1;
              break
            }
          } else if (os !== Bs && !qs(os, Bs, Ps, as, Ys)) {
            Xs = !1;
            break
          }
        }
        return Ys.delete(ss), Ys.delete(Ms), Xs
      }

      function yM(ss, Ms) {
        var qs = ss.__data__;
        return function(ss) {
          var Ms = typeof ss;
          return "string" == Ms || "number" == Ms || "symbol" == Ms || "boolean" == Ms ? "__proto__" !== ss : null === ss
        }(Ms) ? qs["string" == typeof Ms ? "string" : "hash"] : qs.map
      }

      function CM(ss, Ms) {
        var qs = function(ss, Ms) {
          return null == ss ? void 0 : ss[Ms]
        }(ss, Ms);
        return TM(qs) ? qs : void 0
      }
      var eM = function(ss) {
        return MM.call(ss)
      };

      function hM(ss, Ms) {
        return !!(Ms = null == Ms ? Ps : Ms) && ("number" == typeof ss || Hs.test(ss)) && ss > -1 && ss % 1 == 0 && ss < Ms
      }

      function NM(ss, Ms) {
        if (qq(ss)) return !1;
        var qs = typeof ss;
        return !("number" != qs && "symbol" != qs && "boolean" != qs && null != ss && !vq(ss)) || Ws.test(ss) || !Qs.test(ss) || null != Ms && ss in Object(Ms)
      }

      function uM(ss) {
        return ss === ss && !bq(ss)
      }

      function VM(ss, Ms) {
        return function(qs) {
          return null != qs && qs[ss] === Ms && (void 0 !== Ms || ss in Object(qs))
        }
      }(zM && eM(new zM(new ArrayBuffer(1))) != Us || XM && eM(new XM) != Xs || dM && eM(dM.resolve()) != Bs || oM && eM(new oM) != is || BM && eM(new BM) != Gs) && (eM = function(ss) {
        var Ms = MM.call(ss),
          qs = Ms == os ? ss.constructor : void 0,
          Ps = qs ? jM(qs) : void 0;
        if (Ps) switch (Ps) {
          case JM:
            return Us;
          case iM:
            return Xs;
          case DM:
            return Bs;
          case tM:
            return is;
          case GM:
            return Gs
        }
        return Ms
      });
      var wM = mM((function(ss) {
        var Ms;
        ss = null == (Ms = ss) ? "" : function(ss) {
          if ("string" == typeof ss) return ss;
          if (vq(ss)) return QM ? QM.call(ss) : "";
          var Ms = ss + "";
          return "0" == Ms && 1 / ss == -1 / 0 ? "-0" : Ms
        }(Ms);
        var qs = [];
        return Es.test(ss) && qs.push(""), ss.replace(cs, (function(ss, Ms, Ps, as) {
          qs.push(Ps ? as.replace(Ss, "$1") : Ms || ss)
        })), qs
      }));

      function rM(ss) {
        if ("string" == typeof ss || vq(ss)) return ss;
        var Ms = ss + "";
        return "0" == Ms && 1 / ss == -1 / 0 ? "-0" : Ms
      }

      function jM(ss) {
        if (null != ss) {
          try {
            return ms.call(ss)
          } catch (Ms) {}
          try {
            return ss + ""
          } catch (Ms) {}
        }
        return ""
      }

      function mM(ss, Ms) {
        if ("function" != typeof ss || Ms && "function" != typeof Ms) throw new TypeError("Expected a function");
        var qs = function() {
          var Ps = arguments,
            as = Ms ? Ms.apply(this, Ps) : Ps[0],
            Ys = qs.cache;
          if (Ys.has(as)) return Ys.get(as);
          var bs = ss.apply(this, Ps);
          return qs.cache = Ys.set(as, bs), bs
        };
        return qs.cache = new(mM.Cache || cM), qs
      }

      function sq(ss, Ms) {
        return ss === Ms || ss !== ss && Ms !== Ms
      }

      function Mq(ss) {
        return function(ss) {
          return gq(ss) && Pq(ss)
        }(ss) && sM.call(ss, "callee") && (!gM.call(ss, "callee") || MM.call(ss) == Ys)
      }
      mM.Cache = cM;
      var qq = Array.isArray;

      function Pq(ss) {
        return null != ss && Yq(ss.length) && !aq(ss)
      }

      function aq(ss) {
        var Ms = bq(ss) ? MM.call(ss) : "";
        return Ms == zs || "[object GeneratorFunction]" == Ms
      }

      function Yq(ss) {
        return "number" == typeof ss && ss > -1 && ss % 1 == 0 && ss <= Ps
      }

      function bq(ss) {
        var Ms = typeof ss;
        return !!ss && ("object" == Ms || "function" == Ms)
      }

      function gq(ss) {
        return !!ss && "object" == typeof ss
      }

      function vq(ss) {
        return "symbol" == typeof ss || gq(ss) && MM.call(ss) == ts
      }
      var Fq, zq = As ? (Fq = As, function(ss) {
        return Fq(ss)
      }) : function(ss) {
        return gq(ss) && Yq(ss.length) && !!Ks[MM.call(ss)]
      };

      function Xq(ss) {
        return Pq(ss) ? HM(ss) : AM(ss)
      }

      function dq(ss) {
        return ss
      }
      ss.exports = function(ss, Ms, qs) {
        var Ps, as = qq(ss) || zq(ss);
        if (Ms = lM(Ms), null == qs)
          if (as || bq(ss)) {
            var Ys = ss.constructor;
            qs = as ? qq(ss) ? new Ys : [] : aq(Ys) && bq(Ps = YM(ss)) ? bM(Ps) : {}
          } else qs = {};
        return (as ? fs : IM)(ss, (function(ss, Ps, as) {
          return Ms(qs, ss, Ps, as)
        })), qs
      }
    }(Ob, Ob.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      m: Jb
    } = Ps
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);