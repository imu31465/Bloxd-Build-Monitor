export const id = 167;
export const ids = [167];
export const modules = {
  8491: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => aJ,
      h: () => dx,
      l: () => Dd
    });
    var fs = {};
    xs.r(fs), xs.d(fs, {
      b: () => lx,
      f: () => Ix,
      c: () => mx,
      i: () => Hx,
      k: () => cx,
      n: () => Nf,
      s: () => yx,
      r: () => Zx,
      u: () => Lf,
      w: () => Gf,
      A: () => wf,
      C: () => vx,
      F: () => Ux,
      I: () => Xf,
      L: () => qf,
      N: () => Kf,
      U: () => Tx,
      R: () => zx,
      V: () => Ef,
      Y: () => rf
    });
    var Bs = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function Gs(ss) {
      return ss && ss.__esModule && Object.prototype.hasOwnProperty.call(ss, "default") ? ss.default : ss
    }
    var Ys, Xs = {
      exports: {}
    };
    var rs, Es, qs = (Ys || (Ys = 1, function(ss) {
        var ds = Object.prototype.hasOwnProperty,
          xs = "~";

        function fs() {}

        function Bs(ss, ds, xs) {
          this.FE = ss, this.context = ds, this.once = xs || !1
        }

        function Gs(ss, ds, fs, Gs, Ys) {
          if ("function" !== typeof fs) throw new TypeError("The listener must be a function");
          var Xs = new Bs(fs, Gs || ss, Ys),
            rs = xs ? xs + ds : ds;
          return ss._events[rs] ? ss._events[rs].FE ? ss._events[rs] = [ss._events[rs], Xs] : ss._events[rs].push(Xs) : (ss._events[rs] = Xs, ss._eventsCount++), ss
        }

        function Ys(ss, ds) {
          0 === --ss._eventsCount ? ss._events = new fs : delete ss._events[ds]
        }

        function Xs() {
          this._events = new fs, this._eventsCount = 0
        }
        Object.create && (fs.prototype = Object.create(null), (new fs).__proto__ || (xs = !1)), Xs.prototype.eventNames = function() {
          var ss, fs, Bs = [];
          if (0 === this._eventsCount) return Bs;
          for (fs in ss = this._events) ds.call(ss, fs) && Bs.push(xs ? fs.slice(1) : fs);
          return Object.getOwnPropertySymbols ? Bs.concat(Object.getOwnPropertySymbols(ss)) : Bs
        }, Xs.prototype.listeners = function(ss) {
          var ds = xs ? xs + ss : ss,
            fs = this._events[ds];
          if (!fs) return [];
          if (fs.FE) return [fs.FE];
          for (var Bs = 0, Gs = fs.length, Ys = new Array(Gs); Bs < Gs; Bs++) Ys[Bs] = fs[Bs].FE;
          return Ys
        }, Xs.prototype.listenerCount = function(ss) {
          var ds = xs ? xs + ss : ss,
            fs = this._events[ds];
          return fs ? fs.FE ? 1 : fs.length : 0
        }, Xs.prototype.emit = function(ss, ds, fs, Bs, Gs, Ys) {
          var Xs = xs ? xs + ss : ss;
          if (!this._events[Xs]) return !1;
          var rs, Es, qs = this._events[Xs],
            Ns = arguments.length;
          if (qs.FE) {
            switch (qs.once && this.removeListener(ss, qs.FE, void 0, !0), Ns) {
              case 1:
                return qs.FE.call(qs.context), !0;
              case 2:
                return qs.FE.call(qs.context, ds), !0;
              case 3:
                return qs.FE.call(qs.context, ds, fs), !0;
              case 4:
                return qs.FE.call(qs.context, ds, fs, Bs), !0;
              case 5:
                return qs.FE.call(qs.context, ds, fs, Bs, Gs), !0;
              case 6:
                return qs.FE.call(qs.context, ds, fs, Bs, Gs, Ys), !0
            }
            for (Es = 1, rs = new Array(Ns - 1); Es < Ns; Es++) rs[Es - 1] = arguments[Es];
            qs.FE.apply(qs.context, rs)
          } else {
            var Ks, ws = qs.length;
            for (Es = 0; Es < ws; Es++) switch (qs[Es].once && this.removeListener(ss, qs[Es].FE, void 0, !0), Ns) {
              case 1:
                qs[Es].FE.call(qs[Es].context);
                break;
              case 2:
                qs[Es].FE.call(qs[Es].context, ds);
                break;
              case 3:
                qs[Es].FE.call(qs[Es].context, ds, fs);
                break;
              case 4:
                qs[Es].FE.call(qs[Es].context, ds, fs, Bs);
                break;
              default:
                if (!rs)
                  for (Ks = 1, rs = new Array(Ns - 1); Ks < Ns; Ks++) rs[Ks - 1] = arguments[Ks];
                qs[Es].FE.apply(qs[Es].context, rs)
            }
          }
          return !0
        }, Xs.prototype.on = function(ss, ds, xs) {
          return Gs(this, ss, ds, xs, !1)
        }, Xs.prototype.once = function(ss, ds, xs) {
          return Gs(this, ss, ds, xs, !0)
        }, Xs.prototype.removeListener = function(ss, ds, fs, Bs) {
          var Gs = xs ? xs + ss : ss;
          if (!this._events[Gs]) return this;
          if (!ds) return Ys(this, Gs), this;
          var Xs = this._events[Gs];
          if (Xs.FE) Xs.FE !== ds || Bs && !Xs.once || fs && Xs.context !== fs || Ys(this, Gs);
          else {
            for (var rs = 0, Es = [], qs = Xs.length; rs < qs; rs++)(Xs[rs].FE !== ds || Bs && !Xs[rs].once || fs && Xs[rs].context !== fs) && Es.push(Xs[rs]);
            Es.length ? this._events[Gs] = 1 === Es.length ? Es[0] : Es : Ys(this, Gs)
          }
          return this
        }, Xs.prototype.DL = function(ss) {
          var ds;
          return ss ? (ds = xs ? xs + ss : ss, this._events[ds] && Ys(this, ds)) : (this._events = new fs, this._eventsCount = 0), this
        }, Xs.prototype.off = Xs.prototype.removeListener, Xs.prototype.addListener = Xs.prototype.on, Xs.prefixed = xs, Xs.EventEmitter = Xs, ss.exports = Xs
      }(Xs)), Xs.exports),
      Ns = Gs(qs);
    ! function(ss) {
      ss.assertEqual = ss => ss, ss.assertIs = function(ss) {}, ss.assertNever = function(ss) {
        throw new Error
      }, ss.arrayToEnum = ss => {
        const ds = {};
        for (const xs of ss) ds[xs] = xs;
        return ds
      }, ss.getValidEnumValues = ds => {
        const xs = ss.objectKeys(ds).filter((ss => "number" !== typeof ds[ds[ss]])),
          fs = {};
        for (const ss of xs) fs[ss] = ds[ss];
        return ss.objectValues(fs)
      }, ss.objectValues = ds => ss.objectKeys(ds).map((function(ss) {
        return ds[ss]
      })), ss.objectKeys = "function" === typeof Object.keys ? ss => Object.keys(ss) : ss => {
        const ds = [];
        for (const xs in ss) Object.prototype.hasOwnProperty.call(ss, xs) && ds.push(xs);
        return ds
      }, ss.find = (ss, ds) => {
        for (const xs of ss)
          if (ds(xs)) return xs
      }, ss.isInteger = "function" === typeof Number.isInteger ? ss => Number.isInteger(ss) : ss => "number" === typeof ss && isFinite(ss) && Math.floor(ss) === ss, ss.joinValues = function(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return ss.map((ss => "string" === typeof ss ? `'${ss}'` : ss)).join(ds)
      }, ss.jsonStringifyReplacer = (ss, ds) => "bigint" === typeof ds ? ds.toString() : ds
    }(rs || (rs = {})),
    function(ss) {
      ss.mergeShapes = (ss, ds) => ({
        ...ss,
        ...ds
      })
    }(Es || (Es = {}));
    const Ks = rs.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      ws = ss => {
        switch (typeof ss) {
          case "undefined":
            return Ks.undefined;
          case "string":
            return Ks.string;
          case "number":
            return isNaN(ss) ? Ks.nan : Ks.number;
          case "boolean":
            return Ks.boolean;
          case "function":
            return Ks.function;
          case "bigint":
            return Ks.bigint;
          case "symbol":
            return Ks.symbol;
          case "object":
            return Array.isArray(ss) ? Ks.array : null === ss ? Ks.null : ss.then && "function" === typeof ss.then && ss.catch && "function" === typeof ss.catch ? Ks.promise : "undefined" !== typeof Map && ss instanceof Map ? Ks.map : "undefined" !== typeof Set && ss instanceof Set ? Ks.set : "undefined" !== typeof Date && ss instanceof Date ? Ks.date : Ks.object;
          default:
            return Ks.unknown
        }
      },
      Ls = rs.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class Vs extends Error {
      constructor(ss) {
        var ds;
        super(), ds = this, this.issues = [], this.addIssue = ss => {
          this.issues = [...this.issues, ss]
        }, this.addIssues = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          ds.issues = [...ds.issues, ...ss]
        };
        const xs = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, xs) : this.__proto__ = xs, this.name = "ZodError", this.issues = ss
      }
      get errors() {
        return this.issues
      }
      format(ss) {
        const ds = ss || function(ss) {
            return ss.message
          },
          xs = {
            _errors: []
          },
          fs = ss => {
            for (const Bs of ss.issues)
              if ("invalid_union" === Bs.code) Bs.unionErrors.map(fs);
              else if ("invalid_return_type" === Bs.code) fs(Bs.returnTypeError);
            else if ("invalid_arguments" === Bs.code) fs(Bs.argumentsError);
            else if (0 === Bs.path.length) xs._errors.push(ds(Bs));
            else {
              let ss = xs,
                fs = 0;
              for (; fs < Bs.path.length;) {
                const xs = Bs.path[fs];
                fs === Bs.path.length - 1 ? (ss[xs] = ss[xs] || {
                  _errors: []
                }, ss[xs]._errors.push(ds(Bs))) : ss[xs] = ss[xs] || {
                  _errors: []
                }, ss = ss[xs], fs++
              }
            }
          };
        return fs(this), xs
      }
      static assert(ss) {
        if (!(ss instanceof Vs)) throw new Error(`Not a ZodError: ${ss}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, rs.jsonStringifyReplacer, 2)
      }
      get cE() {
        return 0 === this.issues.length
      }
      flatten() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ss => ss.message;
        const ds = {},
          xs = [];
        for (const fs of this.issues) fs.path.length > 0 ? (ds[fs.path[0]] = ds[fs.path[0]] || [], ds[fs.path[0]].push(ss(fs))) : xs.push(ss(fs));
        return {
          formErrors: xs,
          fieldErrors: ds
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    Vs.create = ss => new Vs(ss);
    const Fs = (ss, ds) => {
      let xs;
      switch (ss.code) {
        case Ls.invalid_type:
          xs = ss.received === Ks.undefined ? "Required" : `Expected ${ss.expected}, received ${ss.received}`;
          break;
        case Ls.invalid_literal:
          xs = `Invalid literal value, expected ${JSON.stringify(ss.expected,rs.jsonStringifyReplacer)}`;
          break;
        case Ls.unrecognized_keys:
          xs = `Unrecognized key(s) in object: ${rs.joinValues(ss.keys,", ")}`;
          break;
        case Ls.invalid_union:
          xs = "Invalid input";
          break;
        case Ls.invalid_union_discriminator:
          xs = `Invalid discriminator value. Expected ${rs.joinValues(ss.options)}`;
          break;
        case Ls.invalid_enum_value:
          xs = `Invalid enum value. Expected ${rs.joinValues(ss.options)}, received '${ss.received}'`;
          break;
        case Ls.invalid_arguments:
          xs = "Invalid function arguments";
          break;
        case Ls.invalid_return_type:
          xs = "Invalid function return type";
          break;
        case Ls.invalid_date:
          xs = "Invalid date";
          break;
        case Ls.invalid_string:
          "object" === typeof ss.validation ? "includes" in ss.validation ? (xs = `Invalid input: must include "${ss.validation.includes}"`, "number" === typeof ss.validation.position && (xs = `${xs} at one or more positions greater than or equal to ${ss.validation.position}`)) : "startsWith" in ss.validation ? xs = `Invalid input: must start with "${ss.validation.startsWith}"` : "endsWith" in ss.validation ? xs = `Invalid input: must end with "${ss.validation.endsWith}"` : rs.assertNever(ss.validation) : xs = "regex" !== ss.validation ? `Invalid ${ss.validation}` : "Invalid";
          break;
        case Ls.too_small:
          xs = "array" === ss.type ? `Array must contain ${ss.exact?"exactly":ss.inclusive?"at least":"more than"} ${ss.minimum} element(s)` : "string" === ss.type ? `String must contain ${ss.exact?"exactly":ss.inclusive?"at least":"over"} ${ss.minimum} character(s)` : "number" === ss.type ? `Number must be ${ss.exact?"exactly equal to ":ss.inclusive?"greater than or equal to ":"greater than "}${ss.minimum}` : "date" === ss.type ? `Date must be ${ss.exact?"exactly equal to ":ss.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(ss.minimum))}` : "Invalid input";
          break;
        case Ls.too_big:
          xs = "array" === ss.type ? `Array must contain ${ss.exact?"exactly":ss.inclusive?"at most":"less than"} ${ss.maximum} element(s)` : "string" === ss.type ? `String must contain ${ss.exact?"exactly":ss.inclusive?"at most":"under"} ${ss.maximum} character(s)` : "number" === ss.type ? `Number must be ${ss.exact?"exactly":ss.inclusive?"less than or equal to":"less than"} ${ss.maximum}` : "bigint" === ss.type ? `BigInt must be ${ss.exact?"exactly":ss.inclusive?"less than or equal to":"less than"} ${ss.maximum}` : "date" === ss.type ? `Date must be ${ss.exact?"exactly":ss.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(ss.maximum))}` : "Invalid input";
          break;
        case Ls.custom:
          xs = "Invalid input";
          break;
        case Ls.invalid_intersection_types:
          xs = "Intersection results could not be merged";
          break;
        case Ls.not_multiple_of:
          xs = `Number must be a multiple of ${ss.multipleOf}`;
          break;
        case Ls.not_finite:
          xs = "Number must be finite";
          break;
        default:
          xs = ds.defaultError, rs.assertNever(ss)
      }
      return {
        message: xs
      }
    };
    let is = Fs;

    function Os() {
      return is
    }
    const ps = ss => {
      const {
        data: ds,
        path: xs,
        errorMaps: fs,
        issueData: Bs
      } = ss, Gs = [...xs, ...Bs.path || []], Ys = {
        ...Bs,
        path: Gs
      };
      if (void 0 !== Bs.message) return {
        ...Bs,
        path: Gs,
        message: Bs.message
      };
      let Xs = "";
      const rs = fs.filter((ss => !!ss)).slice().reverse();
      for (const Es of rs) Xs = Es(Ys, {
        data: ds,
        defaultError: Xs
      }).message;
      return {
        ...Bs,
        path: Gs,
        message: Xs
      }
    };

    function us(ss, ds) {
      const xs = Os(),
        fs = ps({
          issueData: ds,
          data: ss.data,
          path: ss.path,
          errorMaps: [ss.common.contextualErrorMap, ss.schemaErrorMap, xs, xs === Fs ? void 0 : Fs].filter((ss => !!ss))
        });
      ss.common.issues.push(fs)
    }
    class gs {
      constructor() {
        this.value = "valid"
      }
      hK() {
        "valid" === this.value && (this.value = "hK")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(ss, ds) {
        const xs = [];
        for (const fs of ds) {
          if ("aborted" === fs.status) return es;
          "hK" === fs.status && ss.hK(), xs.push(fs.value)
        }
        return {
          status: ss.value,
          value: xs
        }
      }
      static async mergeObjectAsync(ss, ds) {
        const xs = [];
        for (const fs of ds) {
          const ss = await fs.key,
            ds = await fs.value;
          xs.push({
            key: ss,
            value: ds
          })
        }
        return gs.mergeObjectSync(ss, xs)
      }
      static mergeObjectSync(ss, ds) {
        const xs = {};
        for (const fs of ds) {
          const {
            key: ds,
            value: Bs
          } = fs;
          if ("aborted" === ds.status) return es;
          if ("aborted" === Bs.status) return es;
          "hK" === ds.status && ss.hK(), "hK" === Bs.status && ss.hK(), "__proto__" === ds.value || "undefined" === typeof Bs.value && !fs.alwaysSet || (xs[ds.value] = Bs.value)
        }
        return {
          status: ss.value,
          value: xs
        }
      }
    }
    const es = Object.freeze({
        status: "aborted"
      }),
      Rs = ss => ({
        status: "hK",
        value: ss
      }),
      Ss = ss => ({
        status: "valid",
        value: ss
      }),
      bs = ss => "aborted" === ss.status,
      Ws = ss => "hK" === ss.status,
      cs = ss => "valid" === ss.status,
      Hs = ss => "undefined" !== typeof Promise && ss instanceof Promise;

    function vs(ss, ds, xs, fs) {
      if ("function" === typeof ds ? ss !== ds || !fs : !ds.has(ss)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return ds.get(ss)
    }

    function Us(ss, ds, xs, fs, Bs) {
      if ("function" === typeof ds ? ss !== ds || !Bs : !ds.has(ss)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return ds.set(ss, xs), xs
    }
    var Ts, ys, Zs;
    "function" === typeof SuppressedError && SuppressedError,
      function(ss) {
        ss.errToObj = ss => "string" === typeof ss ? {
          message: ss
        } : ss || {}, ss.toString = ss => "string" === typeof ss ? ss : null === ss || void 0 === ss ? void 0 : ss.message
      }(Ts || (Ts = {}));
    class Cs {
      constructor(ss, ds, xs, fs) {
        this._cachedPath = [], this.parent = ss, this.data = ds, this._path = xs, this._key = fs
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const As = (ss, ds) => {
      if (cs(ds)) return {
        success: !0,
        data: ds.value
      };
      if (!ss.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const ds = new Vs(ss.common.issues);
          return this._error = ds, this._error
        }
      }
    };

    function zs(ss) {
      if (!ss) return {};
      const {
        errorMap: ds,
        invalid_type_error: xs,
        required_error: fs,
        description: Bs
      } = ss;
      if (ds && (xs || fs)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (ds) return {
        errorMap: ds,
        description: Bs
      };
      return {
        errorMap: (ds, Bs) => {
          var Gs, Ys;
          const {
            message: Xs
          } = ss;
          return "invalid_enum_value" === ds.code ? {
            message: null !== Xs && void 0 !== Xs ? Xs : Bs.defaultError
          } : "undefined" === typeof Bs.data ? {
            message: null !== (Gs = null !== Xs && void 0 !== Xs ? Xs : fs) && void 0 !== Gs ? Gs : Bs.defaultError
          } : "invalid_type" !== ds.code ? {
            message: Bs.defaultError
          } : {
            message: null !== (Ys = null !== Xs && void 0 !== Xs ? Xs : xs) && void 0 !== Ys ? Ys : Bs.defaultError
          }
        },
        description: Bs
      }
    }
    class as {
      constructor(ss) {
        this.spa = this.safeParseAsync, this._def = ss, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(ss) {
        return ws(ss.data)
      }
      _getOrReturnCtx(ss, ds) {
        return ds || {
          common: ss.parent.common,
          data: ss.data,
          parsedType: ws(ss.data),
          schemaErrorMap: this._def.errorMap,
          path: ss.path,
          parent: ss.parent
        }
      }
      _processInputParams(ss) {
        return {
          status: new gs,
          ctx: {
            common: ss.parent.common,
            data: ss.data,
            parsedType: ws(ss.data),
            schemaErrorMap: this._def.errorMap,
            path: ss.path,
            parent: ss.parent
          }
        }
      }
      _parseSync(ss) {
        const ds = this._parse(ss);
        if (Hs(ds)) throw new Error("Synchronous parse encountered promise.");
        return ds
      }
      _parseAsync(ss) {
        const ds = this._parse(ss);
        return Promise.resolve(ds)
      }
      parse(ss, ds) {
        const xs = this.safeParse(ss, ds);
        if (xs.success) return xs.data;
        throw xs.error
      }
      safeParse(ss, ds) {
        var xs;
        const fs = {
            common: {
              issues: [],
              async: null !== (xs = null === ds || void 0 === ds ? void 0 : ds.async) && void 0 !== xs && xs,
              contextualErrorMap: null === ds || void 0 === ds ? void 0 : ds.errorMap
            },
            path: (null === ds || void 0 === ds ? void 0 : ds.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: ss,
            parsedType: ws(ss)
          },
          Bs = this._parseSync({
            data: ss,
            path: fs.path,
            parent: fs
          });
        return As(fs, Bs)
      }
      async parseAsync(ss, ds) {
        const xs = await this.safeParseAsync(ss, ds);
        if (xs.success) return xs.data;
        throw xs.error
      }
      async safeParseAsync(ss, ds) {
        const xs = {
            common: {
              issues: [],
              contextualErrorMap: null === ds || void 0 === ds ? void 0 : ds.errorMap,
              async: !0
            },
            path: (null === ds || void 0 === ds ? void 0 : ds.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: ss,
            parsedType: ws(ss)
          },
          fs = this._parse({
            data: ss,
            path: xs.path,
            parent: xs
          }),
          Bs = await (Hs(fs) ? fs : Promise.resolve(fs));
        return As(xs, Bs)
      }
      refine(ss, ds) {
        const xs = ss => "string" === typeof ds || "undefined" === typeof ds ? {
          message: ds
        } : "function" === typeof ds ? ds(ss) : ds;
        return this._refinement(((ds, fs) => {
          const Bs = ss(ds),
            Gs = () => fs.addIssue({
              code: Ls.custom,
              ...xs(ds)
            });
          return "undefined" !== typeof Promise && Bs instanceof Promise ? Bs.then((ss => !!ss || (Gs(), !1))) : !!Bs || (Gs(), !1)
        }))
      }
      refinement(ss, ds) {
        return this._refinement(((xs, fs) => !!ss(xs) || (fs.addIssue("function" === typeof ds ? ds(xs, fs) : ds), !1)))
      }
      _refinement(ss) {
        return new Cj({
          schema: this,
          typeName: Mj.ZodEffects,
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
        return Aj.create(this, this._def)
      }
      nullable() {
        return zj.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return Vj.create(this, this._def)
      }
      promise() {
        return Zj.create(this, this._def)
      }
      or(ss) {
        return Oj.create([this, ss], this._def)
      }
      and(ss) {
        return ej.create(this, ss, this._def)
      }
      transform(ss) {
        return new Cj({
          ...zs(this._def),
          schema: this,
          typeName: Mj.ZodEffects,
          effect: {
            type: "transform",
            transform: ss
          }
        })
      }
      default (ss) {
        const ds = "function" === typeof ss ? ss : () => ss;
        return new aj({
          ...zs(this._def),
          innerType: this,
          defaultValue: ds,
          typeName: Mj.ZodDefault
        })
      }
      brand() {
        return new Ij({
          typeName: Mj.ZodBranded,
          type: this,
          ...zs(this._def)
        })
      } catch (ss) {
        const ds = "function" === typeof ss ? ss : () => ss;
        return new lj({
          ...zs(this._def),
          innerType: this,
          catchValue: ds,
          typeName: Mj.ZodCatch
        })
      }
      describe(ss) {
        return new(0, this.constructor)({
          ...this._def,
          description: ss
        })
      }
      pipe(ss) {
        return Qj.create(this, ss)
      }
      readonly() {
        return kj.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const ls = /^c[^\s-]{8,}$/i,
      os = /^[0-9a-z]+$/,
      ms = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      Is = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      Qs = /^[a-z0-9_-]{21}$/i,
      ks = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      Ps = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let ns;
    const Ms = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      ts = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      hs = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      Ds = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      sj = new RegExp(`^${Ds}$`);

    function jj(ss) {
      let ds = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return ss.precision ? ds = `${ds}\\.\\d{${ss.precision}}` : null == ss.precision && (ds = `${ds}(\\.\\d+)?`), ds
    }

    function dj(ss) {
      let ds = `${Ds}T${jj(ss)}`;
      const xs = [];
      return xs.push(ss.local ? "Z?" : "Z"), ss.offset && xs.push("([+-]\\d{2}:?\\d{2})"), ds = `${ds}(${xs.join("|")})`, new RegExp(`^${ds}$`)
    }

    function xj(ss, ds) {
      return !("v4" !== ds && ds || !Ms.test(ss)) || !("v6" !== ds && ds || !ts.test(ss))
    }
    class fj extends as {
      _parse(ss) {
        this._def.coerce && (ss.data = String(ss.data));
        if (this._getType(ss) !== Ks.string) {
          const ds = this._getOrReturnCtx(ss);
          return us(ds, {
            code: Ls.invalid_type,
            expected: Ks.string,
            received: ds.parsedType
          }), es
        }
        const ds = new gs;
        let xs;
        for (const Bs of this._def.checks)
          if ("min" === Bs.kind) ss.data.length < Bs.value && (xs = this._getOrReturnCtx(ss, xs), us(xs, {
            code: Ls.too_small,
            minimum: Bs.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: Bs.message
          }), ds.hK());
          else if ("max" === Bs.kind) ss.data.length > Bs.value && (xs = this._getOrReturnCtx(ss, xs), us(xs, {
          code: Ls.too_big,
          maximum: Bs.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: Bs.message
        }), ds.hK());
        else if ("length" === Bs.kind) {
          const fs = ss.data.length > Bs.value,
            Gs = ss.data.length < Bs.value;
          (fs || Gs) && (xs = this._getOrReturnCtx(ss, xs), fs ? us(xs, {
            code: Ls.too_big,
            maximum: Bs.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: Bs.message
          }) : Gs && us(xs, {
            code: Ls.too_small,
            minimum: Bs.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: Bs.message
          }), ds.hK())
        } else if ("email" === Bs.kind) Ps.test(ss.data) || (xs = this._getOrReturnCtx(ss, xs), us(xs, {
          validation: "email",
          code: Ls.invalid_string,
          message: Bs.message
        }), ds.hK());
        else if ("emoji" === Bs.kind) ns || (ns = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), ns.test(ss.data) || (xs = this._getOrReturnCtx(ss, xs), us(xs, {
          validation: "emoji",
          code: Ls.invalid_string,
          message: Bs.message
        }), ds.hK());
        else if ("uuid" === Bs.kind) Is.test(ss.data) || (xs = this._getOrReturnCtx(ss, xs), us(xs, {
          validation: "uuid",
          code: Ls.invalid_string,
          message: Bs.message
        }), ds.hK());
        else if ("nanoid" === Bs.kind) Qs.test(ss.data) || (xs = this._getOrReturnCtx(ss, xs), us(xs, {
          validation: "nanoid",
          code: Ls.invalid_string,
          message: Bs.message
        }), ds.hK());
        else if ("cuid" === Bs.kind) ls.test(ss.data) || (xs = this._getOrReturnCtx(ss, xs), us(xs, {
          validation: "cuid",
          code: Ls.invalid_string,
          message: Bs.message
        }), ds.hK());
        else if ("cuid2" === Bs.kind) os.test(ss.data) || (xs = this._getOrReturnCtx(ss, xs), us(xs, {
          validation: "cuid2",
          code: Ls.invalid_string,
          message: Bs.message
        }), ds.hK());
        else if ("ulid" === Bs.kind) ms.test(ss.data) || (xs = this._getOrReturnCtx(ss, xs), us(xs, {
          validation: "ulid",
          code: Ls.invalid_string,
          message: Bs.message
        }), ds.hK());
        else if ("url" === Bs.kind) try {
          new URL(ss.data)
        } catch (fs) {
          xs = this._getOrReturnCtx(ss, xs), us(xs, {
            validation: "url",
            code: Ls.invalid_string,
            message: Bs.message
          }), ds.hK()
        } else if ("regex" === Bs.kind) {
          Bs.regex.lastIndex = 0;
          Bs.regex.test(ss.data) || (xs = this._getOrReturnCtx(ss, xs), us(xs, {
            validation: "regex",
            code: Ls.invalid_string,
            message: Bs.message
          }), ds.hK())
        } else if ("trim" === Bs.kind) ss.data = ss.data.trim();
        else if ("includes" === Bs.kind) ss.data.includes(Bs.value, Bs.position) || (xs = this._getOrReturnCtx(ss, xs), us(xs, {
          code: Ls.invalid_string,
          validation: {
            includes: Bs.value,
            position: Bs.position
          },
          message: Bs.message
        }), ds.hK());
        else if ("toLowerCase" === Bs.kind) ss.data = ss.data.toLowerCase();
        else if ("toUpperCase" === Bs.kind) ss.data = ss.data.toUpperCase();
        else if ("startsWith" === Bs.kind) ss.data.startsWith(Bs.value) || (xs = this._getOrReturnCtx(ss, xs), us(xs, {
          code: Ls.invalid_string,
          validation: {
            startsWith: Bs.value
          },
          message: Bs.message
        }), ds.hK());
        else if ("endsWith" === Bs.kind) ss.data.endsWith(Bs.value) || (xs = this._getOrReturnCtx(ss, xs), us(xs, {
          code: Ls.invalid_string,
          validation: {
            endsWith: Bs.value
          },
          message: Bs.message
        }), ds.hK());
        else if ("datetime" === Bs.kind) {
          dj(Bs).test(ss.data) || (xs = this._getOrReturnCtx(ss, xs), us(xs, {
            code: Ls.invalid_string,
            validation: "datetime",
            message: Bs.message
          }), ds.hK())
        } else if ("date" === Bs.kind) {
          sj.test(ss.data) || (xs = this._getOrReturnCtx(ss, xs), us(xs, {
            code: Ls.invalid_string,
            validation: "date",
            message: Bs.message
          }), ds.hK())
        } else if ("time" === Bs.kind) {
          new RegExp(`^${jj(Bs)}$`).test(ss.data) || (xs = this._getOrReturnCtx(ss, xs), us(xs, {
            code: Ls.invalid_string,
            validation: "time",
            message: Bs.message
          }), ds.hK())
        } else "duration" === Bs.kind ? ks.test(ss.data) || (xs = this._getOrReturnCtx(ss, xs), us(xs, {
          validation: "duration",
          code: Ls.invalid_string,
          message: Bs.message
        }), ds.hK()) : "ip" === Bs.kind ? xj(ss.data, Bs.version) || (xs = this._getOrReturnCtx(ss, xs), us(xs, {
          validation: "ip",
          code: Ls.invalid_string,
          message: Bs.message
        }), ds.hK()) : "base64" === Bs.kind ? hs.test(ss.data) || (xs = this._getOrReturnCtx(ss, xs), us(xs, {
          validation: "base64",
          code: Ls.invalid_string,
          message: Bs.message
        }), ds.hK()) : rs.assertNever(Bs);
        return {
          status: ds.value,
          value: ss.data
        }
      }
      _regex(ss, ds, xs) {
        return this.refinement((ds => ss.test(ds)), {
          validation: ds,
          code: Ls.invalid_string,
          ...Ts.errToObj(xs)
        })
      }
      _addCheck(ss) {
        return new fj({
          ...this._def,
          checks: [...this._def.checks, ss]
        })
      }
      email(ss) {
        return this._addCheck({
          kind: "email",
          ...Ts.errToObj(ss)
        })
      }
      url(ss) {
        return this._addCheck({
          kind: "url",
          ...Ts.errToObj(ss)
        })
      }
      emoji(ss) {
        return this._addCheck({
          kind: "emoji",
          ...Ts.errToObj(ss)
        })
      }
      uuid(ss) {
        return this._addCheck({
          kind: "uuid",
          ...Ts.errToObj(ss)
        })
      }
      nanoid(ss) {
        return this._addCheck({
          kind: "nanoid",
          ...Ts.errToObj(ss)
        })
      }
      cuid(ss) {
        return this._addCheck({
          kind: "cuid",
          ...Ts.errToObj(ss)
        })
      }
      cuid2(ss) {
        return this._addCheck({
          kind: "cuid2",
          ...Ts.errToObj(ss)
        })
      }
      ulid(ss) {
        return this._addCheck({
          kind: "ulid",
          ...Ts.errToObj(ss)
        })
      }
      base64(ss) {
        return this._addCheck({
          kind: "base64",
          ...Ts.errToObj(ss)
        })
      }
      ip(ss) {
        return this._addCheck({
          kind: "ip",
          ...Ts.errToObj(ss)
        })
      }
      datetime(ss) {
        var ds, xs;
        return "string" === typeof ss ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: ss
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === ss || void 0 === ss ? void 0 : ss.precision) ? null : null === ss || void 0 === ss ? void 0 : ss.precision,
          offset: null !== (ds = null === ss || void 0 === ss ? void 0 : ss.offset) && void 0 !== ds && ds,
          local: null !== (xs = null === ss || void 0 === ss ? void 0 : ss.local) && void 0 !== xs && xs,
          ...Ts.errToObj(null === ss || void 0 === ss ? void 0 : ss.message)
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
          ...Ts.errToObj(null === ss || void 0 === ss ? void 0 : ss.message)
        })
      }
      duration(ss) {
        return this._addCheck({
          kind: "duration",
          ...Ts.errToObj(ss)
        })
      }
      regex(ss, ds) {
        return this._addCheck({
          kind: "regex",
          regex: ss,
          ...Ts.errToObj(ds)
        })
      }
      includes(ss, ds) {
        return this._addCheck({
          kind: "includes",
          value: ss,
          position: null === ds || void 0 === ds ? void 0 : ds.position,
          ...Ts.errToObj(null === ds || void 0 === ds ? void 0 : ds.message)
        })
      }
      startsWith(ss, ds) {
        return this._addCheck({
          kind: "startsWith",
          value: ss,
          ...Ts.errToObj(ds)
        })
      }
      endsWith(ss, ds) {
        return this._addCheck({
          kind: "endsWith",
          value: ss,
          ...Ts.errToObj(ds)
        })
      }
      min(ss, ds) {
        return this._addCheck({
          kind: "min",
          value: ss,
          ...Ts.errToObj(ds)
        })
      }
      max(ss, ds) {
        return this._addCheck({
          kind: "max",
          value: ss,
          ...Ts.errToObj(ds)
        })
      }
      length(ss, ds) {
        return this._addCheck({
          kind: "length",
          value: ss,
          ...Ts.errToObj(ds)
        })
      }
      nonempty(ss) {
        return this.min(1, Ts.errToObj(ss))
      }
      trim() {
        return new fj({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new fj({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new fj({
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
        for (const ds of this._def.checks) "min" === ds.kind && (null === ss || ds.value > ss) && (ss = ds.value);
        return ss
      }
      get maxLength() {
        let ss = null;
        for (const ds of this._def.checks) "max" === ds.kind && (null === ss || ds.value < ss) && (ss = ds.value);
        return ss
      }
    }

    function Jj(ss, ds) {
      const xs = (ss.toString().split(".")[1] || "").length,
        fs = (ds.toString().split(".")[1] || "").length,
        Bs = xs > fs ? xs : fs;
      return parseInt(ss.toFixed(Bs).replace(".", "")) % parseInt(ds.toFixed(Bs).replace(".", "")) / Math.pow(10, Bs)
    }
    fj.create = ss => {
      var ds;
      return new fj({
        checks: [],
        typeName: Mj.ZodString,
        coerce: null !== (ds = null === ss || void 0 === ss ? void 0 : ss.coerce) && void 0 !== ds && ds,
        ...zs(ss)
      })
    };
    class Bj extends as {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(ss) {
        this._def.coerce && (ss.data = Number(ss.data));
        if (this._getType(ss) !== Ks.number) {
          const ds = this._getOrReturnCtx(ss);
          return us(ds, {
            code: Ls.invalid_type,
            expected: Ks.number,
            received: ds.parsedType
          }), es
        }
        let ds;
        const xs = new gs;
        for (const fs of this._def.checks)
          if ("int" === fs.kind) rs.isInteger(ss.data) || (ds = this._getOrReturnCtx(ss, ds), us(ds, {
            code: Ls.invalid_type,
            expected: "integer",
            received: "float",
            message: fs.message
          }), xs.hK());
          else if ("min" === fs.kind) {
          (fs.inclusive ? ss.data < fs.value : ss.data <= fs.value) && (ds = this._getOrReturnCtx(ss, ds), us(ds, {
            code: Ls.too_small,
            minimum: fs.value,
            type: "number",
            inclusive: fs.inclusive,
            exact: !1,
            message: fs.message
          }), xs.hK())
        } else if ("max" === fs.kind) {
          (fs.inclusive ? ss.data > fs.value : ss.data >= fs.value) && (ds = this._getOrReturnCtx(ss, ds), us(ds, {
            code: Ls.too_big,
            maximum: fs.value,
            type: "number",
            inclusive: fs.inclusive,
            exact: !1,
            message: fs.message
          }), xs.hK())
        } else "multipleOf" === fs.kind ? 0 !== Jj(ss.data, fs.value) && (ds = this._getOrReturnCtx(ss, ds), us(ds, {
          code: Ls.not_multiple_of,
          multipleOf: fs.value,
          message: fs.message
        }), xs.hK()) : "finite" === fs.kind ? Number.isFinite(ss.data) || (ds = this._getOrReturnCtx(ss, ds), us(ds, {
          code: Ls.not_finite,
          message: fs.message
        }), xs.hK()) : rs.assertNever(fs);
        return {
          status: xs.value,
          value: ss.data
        }
      }
      gte(ss, ds) {
        return this.setLimit("min", ss, !0, Ts.toString(ds))
      }
      gt(ss, ds) {
        return this.setLimit("min", ss, !1, Ts.toString(ds))
      }
      lte(ss, ds) {
        return this.setLimit("max", ss, !0, Ts.toString(ds))
      }
      lt(ss, ds) {
        return this.setLimit("max", ss, !1, Ts.toString(ds))
      }
      setLimit(ss, ds, xs, fs) {
        return new Bj({
          ...this._def,
          checks: [...this._def.checks, {
            kind: ss,
            value: ds,
            inclusive: xs,
            message: Ts.toString(fs)
          }]
        })
      }
      _addCheck(ss) {
        return new Bj({
          ...this._def,
          checks: [...this._def.checks, ss]
        })
      }
      int(ss) {
        return this._addCheck({
          kind: "int",
          message: Ts.toString(ss)
        })
      }
      positive(ss) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: Ts.toString(ss)
        })
      }
      negative(ss) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: Ts.toString(ss)
        })
      }
      nonpositive(ss) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: Ts.toString(ss)
        })
      }
      nonnegative(ss) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: Ts.toString(ss)
        })
      }
      multipleOf(ss, ds) {
        return this._addCheck({
          kind: "multipleOf",
          value: ss,
          message: Ts.toString(ds)
        })
      }
      finite(ss) {
        return this._addCheck({
          kind: "finite",
          message: Ts.toString(ss)
        })
      }
      safe(ss) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: Ts.toString(ss)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: Ts.toString(ss)
        })
      }
      get minValue() {
        let ss = null;
        for (const ds of this._def.checks) "min" === ds.kind && (null === ss || ds.value > ss) && (ss = ds.value);
        return ss
      }
      get maxValue() {
        let ss = null;
        for (const ds of this._def.checks) "max" === ds.kind && (null === ss || ds.value < ss) && (ss = ds.value);
        return ss
      }
      get isInt() {
        return !!this._def.checks.find((ss => "int" === ss.kind || "multipleOf" === ss.kind && rs.isInteger(ss.value)))
      }
      get isFinite() {
        let ss = null,
          ds = null;
        for (const xs of this._def.checks) {
          if ("finite" === xs.kind || "int" === xs.kind || "multipleOf" === xs.kind) return !0;
          "min" === xs.kind ? (null === ds || xs.value > ds) && (ds = xs.value) : "max" === xs.kind && (null === ss || xs.value < ss) && (ss = xs.value)
        }
        return Number.isFinite(ds) && Number.isFinite(ss)
      }
    }
    Bj.create = ss => new Bj({
      checks: [],
      typeName: Mj.ZodNumber,
      coerce: (null === ss || void 0 === ss ? void 0 : ss.coerce) || !1,
      ...zs(ss)
    });
    class Gj extends as {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(ss) {
        this._def.coerce && (ss.data = BigInt(ss.data));
        if (this._getType(ss) !== Ks.bigint) {
          const ds = this._getOrReturnCtx(ss);
          return us(ds, {
            code: Ls.invalid_type,
            expected: Ks.bigint,
            received: ds.parsedType
          }), es
        }
        let ds;
        const xs = new gs;
        for (const fs of this._def.checks)
          if ("min" === fs.kind) {
            (fs.inclusive ? ss.data < fs.value : ss.data <= fs.value) && (ds = this._getOrReturnCtx(ss, ds), us(ds, {
              code: Ls.too_small,
              type: "bigint",
              minimum: fs.value,
              inclusive: fs.inclusive,
              message: fs.message
            }), xs.hK())
          } else if ("max" === fs.kind) {
          (fs.inclusive ? ss.data > fs.value : ss.data >= fs.value) && (ds = this._getOrReturnCtx(ss, ds), us(ds, {
            code: Ls.too_big,
            type: "bigint",
            maximum: fs.value,
            inclusive: fs.inclusive,
            message: fs.message
          }), xs.hK())
        } else "multipleOf" === fs.kind ? ss.data % fs.value !== BigInt(0) && (ds = this._getOrReturnCtx(ss, ds), us(ds, {
          code: Ls.not_multiple_of,
          multipleOf: fs.value,
          message: fs.message
        }), xs.hK()) : rs.assertNever(fs);
        return {
          status: xs.value,
          value: ss.data
        }
      }
      gte(ss, ds) {
        return this.setLimit("min", ss, !0, Ts.toString(ds))
      }
      gt(ss, ds) {
        return this.setLimit("min", ss, !1, Ts.toString(ds))
      }
      lte(ss, ds) {
        return this.setLimit("max", ss, !0, Ts.toString(ds))
      }
      lt(ss, ds) {
        return this.setLimit("max", ss, !1, Ts.toString(ds))
      }
      setLimit(ss, ds, xs, fs) {
        return new Gj({
          ...this._def,
          checks: [...this._def.checks, {
            kind: ss,
            value: ds,
            inclusive: xs,
            message: Ts.toString(fs)
          }]
        })
      }
      _addCheck(ss) {
        return new Gj({
          ...this._def,
          checks: [...this._def.checks, ss]
        })
      }
      positive(ss) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: Ts.toString(ss)
        })
      }
      negative(ss) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: Ts.toString(ss)
        })
      }
      nonpositive(ss) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: Ts.toString(ss)
        })
      }
      nonnegative(ss) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: Ts.toString(ss)
        })
      }
      multipleOf(ss, ds) {
        return this._addCheck({
          kind: "multipleOf",
          value: ss,
          message: Ts.toString(ds)
        })
      }
      get minValue() {
        let ss = null;
        for (const ds of this._def.checks) "min" === ds.kind && (null === ss || ds.value > ss) && (ss = ds.value);
        return ss
      }
      get maxValue() {
        let ss = null;
        for (const ds of this._def.checks) "max" === ds.kind && (null === ss || ds.value < ss) && (ss = ds.value);
        return ss
      }
    }
    Gj.create = ss => {
      var ds;
      return new Gj({
        checks: [],
        typeName: Mj.ZodBigInt,
        coerce: null !== (ds = null === ss || void 0 === ss ? void 0 : ss.coerce) && void 0 !== ds && ds,
        ...zs(ss)
      })
    };
    class Yj extends as {
      _parse(ss) {
        this._def.coerce && (ss.data = Boolean(ss.data));
        if (this._getType(ss) !== Ks.boolean) {
          const ds = this._getOrReturnCtx(ss);
          return us(ds, {
            code: Ls.invalid_type,
            expected: Ks.boolean,
            received: ds.parsedType
          }), es
        }
        return Ss(ss.data)
      }
    }
    Yj.create = ss => new Yj({
      typeName: Mj.ZodBoolean,
      coerce: (null === ss || void 0 === ss ? void 0 : ss.coerce) || !1,
      ...zs(ss)
    });
    class Xj extends as {
      _parse(ss) {
        this._def.coerce && (ss.data = new Date(ss.data));
        if (this._getType(ss) !== Ks.date) {
          const ds = this._getOrReturnCtx(ss);
          return us(ds, {
            code: Ls.invalid_type,
            expected: Ks.date,
            received: ds.parsedType
          }), es
        }
        if (isNaN(ss.data.getTime())) {
          return us(this._getOrReturnCtx(ss), {
            code: Ls.invalid_date
          }), es
        }
        const ds = new gs;
        let xs;
        for (const fs of this._def.checks) "min" === fs.kind ? ss.data.getTime() < fs.value && (xs = this._getOrReturnCtx(ss, xs), us(xs, {
          code: Ls.too_small,
          message: fs.message,
          inclusive: !0,
          exact: !1,
          minimum: fs.value,
          type: "date"
        }), ds.hK()) : "max" === fs.kind ? ss.data.getTime() > fs.value && (xs = this._getOrReturnCtx(ss, xs), us(xs, {
          code: Ls.too_big,
          message: fs.message,
          inclusive: !0,
          exact: !1,
          maximum: fs.value,
          type: "date"
        }), ds.hK()) : rs.assertNever(fs);
        return {
          status: ds.value,
          value: new Date(ss.data.getTime())
        }
      }
      _addCheck(ss) {
        return new Xj({
          ...this._def,
          checks: [...this._def.checks, ss]
        })
      }
      min(ss, ds) {
        return this._addCheck({
          kind: "min",
          value: ss.getTime(),
          message: Ts.toString(ds)
        })
      }
      max(ss, ds) {
        return this._addCheck({
          kind: "max",
          value: ss.getTime(),
          message: Ts.toString(ds)
        })
      }
      get minDate() {
        let ss = null;
        for (const ds of this._def.checks) "min" === ds.kind && (null === ss || ds.value > ss) && (ss = ds.value);
        return null != ss ? new Date(ss) : null
      }
      get maxDate() {
        let ss = null;
        for (const ds of this._def.checks) "max" === ds.kind && (null === ss || ds.value < ss) && (ss = ds.value);
        return null != ss ? new Date(ss) : null
      }
    }
    Xj.create = ss => new Xj({
      checks: [],
      coerce: (null === ss || void 0 === ss ? void 0 : ss.coerce) || !1,
      typeName: Mj.ZodDate,
      ...zs(ss)
    });
    class rj extends as {
      _parse(ss) {
        if (this._getType(ss) !== Ks.symbol) {
          const ds = this._getOrReturnCtx(ss);
          return us(ds, {
            code: Ls.invalid_type,
            expected: Ks.symbol,
            received: ds.parsedType
          }), es
        }
        return Ss(ss.data)
      }
    }
    rj.create = ss => new rj({
      typeName: Mj.ZodSymbol,
      ...zs(ss)
    });
    class Ej extends as {
      _parse(ss) {
        if (this._getType(ss) !== Ks.undefined) {
          const ds = this._getOrReturnCtx(ss);
          return us(ds, {
            code: Ls.invalid_type,
            expected: Ks.undefined,
            received: ds.parsedType
          }), es
        }
        return Ss(ss.data)
      }
    }
    Ej.create = ss => new Ej({
      typeName: Mj.ZodUndefined,
      ...zs(ss)
    });
    class qj extends as {
      _parse(ss) {
        if (this._getType(ss) !== Ks.null) {
          const ds = this._getOrReturnCtx(ss);
          return us(ds, {
            code: Ls.invalid_type,
            expected: Ks.null,
            received: ds.parsedType
          }), es
        }
        return Ss(ss.data)
      }
    }
    qj.create = ss => new qj({
      typeName: Mj.ZodNull,
      ...zs(ss)
    });
    class Nj extends as {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(ss) {
        return Ss(ss.data)
      }
    }
    Nj.create = ss => new Nj({
      typeName: Mj.ZodAny,
      ...zs(ss)
    });
    class Kj extends as {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(ss) {
        return Ss(ss.data)
      }
    }
    Kj.create = ss => new Kj({
      typeName: Mj.ZodUnknown,
      ...zs(ss)
    });
    class wj extends as {
      _parse(ss) {
        const ds = this._getOrReturnCtx(ss);
        return us(ds, {
          code: Ls.invalid_type,
          expected: Ks.never,
          received: ds.parsedType
        }), es
      }
    }
    wj.create = ss => new wj({
      typeName: Mj.ZodNever,
      ...zs(ss)
    });
    class Lj extends as {
      _parse(ss) {
        if (this._getType(ss) !== Ks.undefined) {
          const ds = this._getOrReturnCtx(ss);
          return us(ds, {
            code: Ls.invalid_type,
            expected: Ks.void,
            received: ds.parsedType
          }), es
        }
        return Ss(ss.data)
      }
    }
    Lj.create = ss => new Lj({
      typeName: Mj.ZodVoid,
      ...zs(ss)
    });
    class Vj extends as {
      _parse(ss) {
        const {
          ctx: ds,
          status: xs
        } = this._processInputParams(ss), fs = this._def;
        if (ds.parsedType !== Ks.array) return us(ds, {
          code: Ls.invalid_type,
          expected: Ks.array,
          received: ds.parsedType
        }), es;
        if (null !== fs.exactLength) {
          const ss = ds.data.length > fs.exactLength.value,
            Bs = ds.data.length < fs.exactLength.value;
          (ss || Bs) && (us(ds, {
            code: ss ? Ls.too_big : Ls.too_small,
            minimum: Bs ? fs.exactLength.value : void 0,
            maximum: ss ? fs.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: fs.exactLength.message
          }), xs.hK())
        }
        if (null !== fs.minLength && ds.data.length < fs.minLength.value && (us(ds, {
            code: Ls.too_small,
            minimum: fs.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: fs.minLength.message
          }), xs.hK()), null !== fs.maxLength && ds.data.length > fs.maxLength.value && (us(ds, {
            code: Ls.too_big,
            maximum: fs.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: fs.maxLength.message
          }), xs.hK()), ds.common.async) return Promise.all([...ds.data].map(((ss, xs) => fs.type._parseAsync(new Cs(ds, ss, ds.path, xs))))).then((ss => gs.mergeArray(xs, ss)));
        const Bs = [...ds.data].map(((ss, xs) => fs.type._parseSync(new Cs(ds, ss, ds.path, xs))));
        return gs.mergeArray(xs, Bs)
      }
      get element() {
        return this._def.type
      }
      min(ss, ds) {
        return new Vj({
          ...this._def,
          minLength: {
            value: ss,
            message: Ts.toString(ds)
          }
        })
      }
      max(ss, ds) {
        return new Vj({
          ...this._def,
          maxLength: {
            value: ss,
            message: Ts.toString(ds)
          }
        })
      }
      length(ss, ds) {
        return new Vj({
          ...this._def,
          exactLength: {
            value: ss,
            message: Ts.toString(ds)
          }
        })
      }
      nonempty(ss) {
        return this.min(1, ss)
      }
    }

    function Fj(ss) {
      if (ss instanceof ij) {
        const ds = {};
        for (const xs in ss.shape) {
          const fs = ss.shape[xs];
          ds[xs] = Aj.create(Fj(fs))
        }
        return new ij({
          ...ss._def,
          shape: () => ds
        })
      }
      return ss instanceof Vj ? new Vj({
        ...ss._def,
        type: Fj(ss.element)
      }) : ss instanceof Aj ? Aj.create(Fj(ss.unwrap())) : ss instanceof zj ? zj.create(Fj(ss.unwrap())) : ss instanceof Rj ? Rj.create(ss.items.map((ss => Fj(ss)))) : ss
    }
    Vj.create = (ss, ds) => new Vj({
      type: ss,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: Mj.ZodArray,
      ...zs(ds)
    });
    class ij extends as {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const ss = this._def.shape(),
          ds = rs.objectKeys(ss);
        return this._cached = {
          shape: ss,
          keys: ds
        }
      }
      _parse(ss) {
        if (this._getType(ss) !== Ks.object) {
          const ds = this._getOrReturnCtx(ss);
          return us(ds, {
            code: Ls.invalid_type,
            expected: Ks.object,
            received: ds.parsedType
          }), es
        }
        const {
          status: ds,
          ctx: xs
        } = this._processInputParams(ss), {
          shape: fs,
          keys: Bs
        } = this._getCached(), Gs = [];
        if (!(this._def.catchall instanceof wj && "strip" === this._def.unknownKeys))
          for (const Xs in xs.data) Bs.includes(Xs) || Gs.push(Xs);
        const Ys = [];
        for (const Xs of Bs) {
          const ss = fs[Xs],
            ds = xs.data[Xs];
          Ys.push({
            key: {
              status: "valid",
              value: Xs
            },
            value: ss._parse(new Cs(xs, ds, xs.path, Xs)),
            alwaysSet: Xs in xs.data
          })
        }
        if (this._def.catchall instanceof wj) {
          const ss = this._def.unknownKeys;
          if ("passthrough" === ss)
            for (const ds of Gs) Ys.push({
              key: {
                status: "valid",
                value: ds
              },
              value: {
                status: "valid",
                value: xs.data[ds]
              }
            });
          else if ("strict" === ss) Gs.length > 0 && (us(xs, {
            code: Ls.unrecognized_keys,
            keys: Gs
          }), ds.hK());
          else if ("strip" !== ss) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const ss = this._def.catchall;
          for (const ds of Gs) {
            const fs = xs.data[ds];
            Ys.push({
              key: {
                status: "valid",
                value: ds
              },
              value: ss._parse(new Cs(xs, fs, xs.path, ds)),
              alwaysSet: ds in xs.data
            })
          }
        }
        return xs.common.async ? Promise.resolve().then((async () => {
          const ss = [];
          for (const ds of Ys) {
            const xs = await ds.key,
              fs = await ds.value;
            ss.push({
              key: xs,
              value: fs,
              alwaysSet: ds.alwaysSet
            })
          }
          return ss
        })).then((ss => gs.mergeObjectSync(ds, ss))) : gs.mergeObjectSync(ds, Ys)
      }
      get shape() {
        return this._def.shape()
      }
      strict(ss) {
        return Ts.errToObj, new ij({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== ss ? {
            errorMap: (ds, xs) => {
              var fs, Bs, Gs, Ys;
              const Xs = null !== (Gs = null === (Bs = (fs = this._def).errorMap) || void 0 === Bs ? void 0 : Bs.call(fs, ds, xs).message) && void 0 !== Gs ? Gs : xs.defaultError;
              return "unrecognized_keys" === ds.code ? {
                message: null !== (Ys = Ts.errToObj(ss).message) && void 0 !== Ys ? Ys : Xs
              } : {
                message: Xs
              }
            }
          } : {}
        })
      }
      strip() {
        return new ij({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new ij({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(ss) {
        return new ij({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...ss
          })
        })
      }
      merge(ss) {
        return new ij({
          unknownKeys: ss._def.unknownKeys,
          catchall: ss._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...ss._def.shape()
          }),
          typeName: Mj.ZodObject
        })
      }
      setKey(ss, ds) {
        return this.augment({
          [ss]: ds
        })
      }
      catchall(ss) {
        return new ij({
          ...this._def,
          catchall: ss
        })
      }
      RN(ss) {
        const ds = {};
        return rs.objectKeys(ss).forEach((xs => {
          ss[xs] && this.shape[xs] && (ds[xs] = this.shape[xs])
        })), new ij({
          ...this._def,
          shape: () => ds
        })
      }
      omit(ss) {
        const ds = {};
        return rs.objectKeys(this.shape).forEach((xs => {
          ss[xs] || (ds[xs] = this.shape[xs])
        })), new ij({
          ...this._def,
          shape: () => ds
        })
      }
      deepPartial() {
        return Fj(this)
      }
      partial(ss) {
        const ds = {};
        return rs.objectKeys(this.shape).forEach((xs => {
          const fs = this.shape[xs];
          ss && !ss[xs] ? ds[xs] = fs : ds[xs] = fs.optional()
        })), new ij({
          ...this._def,
          shape: () => ds
        })
      }
      required(ss) {
        const ds = {};
        return rs.objectKeys(this.shape).forEach((xs => {
          if (ss && !ss[xs]) ds[xs] = this.shape[xs];
          else {
            let ss = this.shape[xs];
            for (; ss instanceof Aj;) ss = ss._def.innerType;
            ds[xs] = ss
          }
        })), new ij({
          ...this._def,
          shape: () => ds
        })
      }
      keyof() {
        return Uj(rs.objectKeys(this.shape))
      }
    }
    ij.create = (ss, ds) => new ij({
      shape: () => ss,
      unknownKeys: "strip",
      catchall: wj.create(),
      typeName: Mj.ZodObject,
      ...zs(ds)
    }), ij.strictCreate = (ss, ds) => new ij({
      shape: () => ss,
      unknownKeys: "strict",
      catchall: wj.create(),
      typeName: Mj.ZodObject,
      ...zs(ds)
    }), ij.lazycreate = (ss, ds) => new ij({
      shape: ss,
      unknownKeys: "strip",
      catchall: wj.create(),
      typeName: Mj.ZodObject,
      ...zs(ds)
    });
    class Oj extends as {
      _parse(ss) {
        const {
          ctx: ds
        } = this._processInputParams(ss), xs = this._def.options;
        if (ds.common.async) return Promise.all(xs.map((async ss => {
          const xs = {
            ...ds,
            common: {
              ...ds.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await ss._parseAsync({
              data: ds.data,
              path: ds.path,
              parent: xs
            }),
            ctx: xs
          }
        }))).then((function(ss) {
          for (const ds of ss)
            if ("valid" === ds.result.status) return ds.result;
          for (const fs of ss)
            if ("hK" === fs.result.status) return ds.common.issues.push(...fs.ctx.common.issues), fs.result;
          const xs = ss.map((ss => new Vs(ss.ctx.common.issues)));
          return us(ds, {
            code: Ls.invalid_union,
            unionErrors: xs
          }), es
        }));
        {
          let ss;
          const fs = [];
          for (const Gs of xs) {
            const xs = {
                ...ds,
                common: {
                  ...ds.common,
                  issues: []
                },
                parent: null
              },
              Bs = Gs._parseSync({
                data: ds.data,
                path: ds.path,
                parent: xs
              });
            if ("valid" === Bs.status) return Bs;
            "hK" !== Bs.status || ss || (ss = {
              result: Bs,
              ctx: xs
            }), xs.common.issues.length && fs.push(xs.common.issues)
          }
          if (ss) return ds.common.issues.push(...ss.ctx.common.issues), ss.result;
          const Bs = fs.map((ss => new Vs(ss)));
          return us(ds, {
            code: Ls.invalid_union,
            unionErrors: Bs
          }), es
        }
      }
      get options() {
        return this._def.options
      }
    }
    Oj.create = (ss, ds) => new Oj({
      options: ss,
      typeName: Mj.ZodUnion,
      ...zs(ds)
    });
    const pj = ss => ss instanceof Hj ? pj(ss.schema) : ss instanceof Cj ? pj(ss.innerType()) : ss instanceof vj ? [ss.value] : ss instanceof Tj ? ss.options : ss instanceof yj ? rs.objectValues(ss.enum) : ss instanceof aj ? pj(ss._def.innerType) : ss instanceof Ej ? [void 0] : ss instanceof qj ? [null] : ss instanceof Aj ? [void 0, ...pj(ss.unwrap())] : ss instanceof zj ? [null, ...pj(ss.unwrap())] : ss instanceof Ij || ss instanceof kj ? pj(ss.unwrap()) : ss instanceof lj ? pj(ss._def.innerType) : [];
    class uj extends as {
      _parse(ss) {
        const {
          ctx: ds
        } = this._processInputParams(ss);
        if (ds.parsedType !== Ks.object) return us(ds, {
          code: Ls.invalid_type,
          expected: Ks.object,
          received: ds.parsedType
        }), es;
        const xs = this.discriminator,
          fs = ds.data[xs],
          Bs = this.optionsMap.get(fs);
        return Bs ? ds.common.async ? Bs._parseAsync({
          data: ds.data,
          path: ds.path,
          parent: ds
        }) : Bs._parseSync({
          data: ds.data,
          path: ds.path,
          parent: ds
        }) : (us(ds, {
          code: Ls.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [xs]
        }), es)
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
      static create(ss, ds, xs) {
        const fs = new Map;
        for (const Bs of ds) {
          const ds = pj(Bs.shape[ss]);
          if (!ds.length) throw new Error(`A discriminator value for key \`${ss}\` could not be extracted from all schema options`);
          for (const xs of ds) {
            if (fs.has(xs)) throw new Error(`Discriminator property ${String(ss)} has duplicate value ${String(xs)}`);
            fs.set(xs, Bs)
          }
        }
        return new uj({
          typeName: Mj.ZodDiscriminatedUnion,
          discriminator: ss,
          options: ds,
          optionsMap: fs,
          ...zs(xs)
        })
      }
    }

    function gj(ss, ds) {
      const xs = ws(ss),
        fs = ws(ds);
      if (ss === ds) return {
        valid: !0,
        data: ss
      };
      if (xs === Ks.object && fs === Ks.object) {
        const xs = rs.objectKeys(ds),
          fs = rs.objectKeys(ss).filter((ss => -1 !== xs.indexOf(ss))),
          Bs = {
            ...ss,
            ...ds
          };
        for (const Gs of fs) {
          const xs = gj(ss[Gs], ds[Gs]);
          if (!xs.valid) return {
            valid: !1
          };
          Bs[Gs] = xs.data
        }
        return {
          valid: !0,
          data: Bs
        }
      }
      if (xs === Ks.array && fs === Ks.array) {
        if (ss.length !== ds.length) return {
          valid: !1
        };
        const xs = [];
        for (let fs = 0; fs < ss.length; fs++) {
          const Bs = gj(ss[fs], ds[fs]);
          if (!Bs.valid) return {
            valid: !1
          };
          xs.push(Bs.data)
        }
        return {
          valid: !0,
          data: xs
        }
      }
      return xs === Ks.date && fs === Ks.date && +ss === +ds ? {
        valid: !0,
        data: ss
      } : {
        valid: !1
      }
    }
    class ej extends as {
      _parse(ss) {
        const {
          status: ds,
          ctx: xs
        } = this._processInputParams(ss), fs = (ss, fs) => {
          if (bs(ss) || bs(fs)) return es;
          const Bs = gj(ss.value, fs.value);
          return Bs.valid ? ((Ws(ss) || Ws(fs)) && ds.hK(), {
            status: ds.value,
            value: Bs.data
          }) : (us(xs, {
            code: Ls.invalid_intersection_types
          }), es)
        };
        return xs.common.async ? Promise.all([this._def.left._parseAsync({
          data: xs.data,
          path: xs.path,
          parent: xs
        }), this._def.right._parseAsync({
          data: xs.data,
          path: xs.path,
          parent: xs
        })]).then((ss => {
          let [ds, xs] = ss;
          return fs(ds, xs)
        })) : fs(this._def.left._parseSync({
          data: xs.data,
          path: xs.path,
          parent: xs
        }), this._def.right._parseSync({
          data: xs.data,
          path: xs.path,
          parent: xs
        }))
      }
    }
    ej.create = (ss, ds, xs) => new ej({
      left: ss,
      right: ds,
      typeName: Mj.ZodIntersection,
      ...zs(xs)
    });
    class Rj extends as {
      _parse(ss) {
        const {
          status: ds,
          ctx: xs
        } = this._processInputParams(ss);
        if (xs.parsedType !== Ks.array) return us(xs, {
          code: Ls.invalid_type,
          expected: Ks.array,
          received: xs.parsedType
        }), es;
        if (xs.data.length < this._def.items.length) return us(xs, {
          code: Ls.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), es;
        !this._def.rest && xs.data.length > this._def.items.length && (us(xs, {
          code: Ls.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), ds.hK());
        const fs = [...xs.data].map(((ss, ds) => {
          const fs = this._def.items[ds] || this._def.rest;
          return fs ? fs._parse(new Cs(xs, ss, xs.path, ds)) : null
        })).filter((ss => !!ss));
        return xs.common.async ? Promise.all(fs).then((ss => gs.mergeArray(ds, ss))) : gs.mergeArray(ds, fs)
      }
      get items() {
        return this._def.items
      }
      rest(ss) {
        return new Rj({
          ...this._def,
          rest: ss
        })
      }
    }
    Rj.create = (ss, ds) => {
      if (!Array.isArray(ss)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new Rj({
        items: ss,
        typeName: Mj.ZodTuple,
        rest: null,
        ...zs(ds)
      })
    };
    class Sj extends as {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(ss) {
        const {
          status: ds,
          ctx: xs
        } = this._processInputParams(ss);
        if (xs.parsedType !== Ks.object) return us(xs, {
          code: Ls.invalid_type,
          expected: Ks.object,
          received: xs.parsedType
        }), es;
        const fs = [],
          Bs = this._def.keyType,
          Gs = this._def.valueType;
        for (const Ys in xs.data) fs.push({
          key: Bs._parse(new Cs(xs, Ys, xs.path, Ys)),
          value: Gs._parse(new Cs(xs, xs.data[Ys], xs.path, Ys)),
          alwaysSet: Ys in xs.data
        });
        return xs.common.async ? gs.mergeObjectAsync(ds, fs) : gs.mergeObjectSync(ds, fs)
      }
      get element() {
        return this._def.valueType
      }
      static create(ss, ds, xs) {
        return new Sj(ds instanceof as ? {
          keyType: ss,
          valueType: ds,
          typeName: Mj.ZodRecord,
          ...zs(xs)
        } : {
          keyType: fj.create(),
          valueType: ss,
          typeName: Mj.ZodRecord,
          ...zs(ds)
        })
      }
    }
    class bj extends as {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(ss) {
        const {
          status: ds,
          ctx: xs
        } = this._processInputParams(ss);
        if (xs.parsedType !== Ks.map) return us(xs, {
          code: Ls.invalid_type,
          expected: Ks.map,
          received: xs.parsedType
        }), es;
        const fs = this._def.keyType,
          Bs = this._def.valueType,
          Gs = [...xs.data.entries()].map(((ss, ds) => {
            let [Gs, Ys] = ss;
            return {
              key: fs._parse(new Cs(xs, Gs, xs.path, [ds, "key"])),
              value: Bs._parse(new Cs(xs, Ys, xs.path, [ds, "value"]))
            }
          }));
        if (xs.common.async) {
          const ss = new Map;
          return Promise.resolve().then((async () => {
            for (const xs of Gs) {
              const fs = await xs.key,
                Bs = await xs.value;
              if ("aborted" === fs.status || "aborted" === Bs.status) return es;
              "hK" !== fs.status && "hK" !== Bs.status || ds.hK(), ss.set(fs.value, Bs.value)
            }
            return {
              status: ds.value,
              value: ss
            }
          }))
        } {
          const ss = new Map;
          for (const xs of Gs) {
            const fs = xs.key,
              Bs = xs.value;
            if ("aborted" === fs.status || "aborted" === Bs.status) return es;
            "hK" !== fs.status && "hK" !== Bs.status || ds.hK(), ss.set(fs.value, Bs.value)
          }
          return {
            status: ds.value,
            value: ss
          }
        }
      }
    }
    bj.create = (ss, ds, xs) => new bj({
      valueType: ds,
      keyType: ss,
      typeName: Mj.ZodMap,
      ...zs(xs)
    });
    class Wj extends as {
      _parse(ss) {
        const {
          status: ds,
          ctx: xs
        } = this._processInputParams(ss);
        if (xs.parsedType !== Ks.set) return us(xs, {
          code: Ls.invalid_type,
          expected: Ks.set,
          received: xs.parsedType
        }), es;
        const fs = this._def;
        null !== fs.minSize && xs.data.size < fs.minSize.value && (us(xs, {
          code: Ls.too_small,
          minimum: fs.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: fs.minSize.message
        }), ds.hK()), null !== fs.maxSize && xs.data.size > fs.maxSize.value && (us(xs, {
          code: Ls.too_big,
          maximum: fs.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: fs.maxSize.message
        }), ds.hK());
        const Bs = this._def.valueType;

        function Gs(ss) {
          const xs = new Set;
          for (const fs of ss) {
            if ("aborted" === fs.status) return es;
            "hK" === fs.status && ds.hK(), xs.add(fs.value)
          }
          return {
            status: ds.value,
            value: xs
          }
        }
        const Ys = [...xs.data.values()].map(((ss, ds) => Bs._parse(new Cs(xs, ss, xs.path, ds))));
        return xs.common.async ? Promise.all(Ys).then((ss => Gs(ss))) : Gs(Ys)
      }
      min(ss, ds) {
        return new Wj({
          ...this._def,
          minSize: {
            value: ss,
            message: Ts.toString(ds)
          }
        })
      }
      max(ss, ds) {
        return new Wj({
          ...this._def,
          maxSize: {
            value: ss,
            message: Ts.toString(ds)
          }
        })
      }
      size(ss, ds) {
        return this.min(ss, ds).max(ss, ds)
      }
      nonempty(ss) {
        return this.min(1, ss)
      }
    }
    Wj.create = (ss, ds) => new Wj({
      valueType: ss,
      minSize: null,
      maxSize: null,
      typeName: Mj.ZodSet,
      ...zs(ds)
    });
    class cj extends as {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(ss) {
        const {
          ctx: ds
        } = this._processInputParams(ss);
        if (ds.parsedType !== Ks.function) return us(ds, {
          code: Ls.invalid_type,
          expected: Ks.function,
          received: ds.parsedType
        }), es;

        function xs(ss, xs) {
          return ps({
            data: ss,
            path: ds.path,
            errorMaps: [ds.common.contextualErrorMap, ds.schemaErrorMap, Os(), Fs].filter((ss => !!ss)),
            issueData: {
              code: Ls.invalid_arguments,
              argumentsError: xs
            }
          })
        }

        function fs(ss, xs) {
          return ps({
            data: ss,
            path: ds.path,
            errorMaps: [ds.common.contextualErrorMap, ds.schemaErrorMap, Os(), Fs].filter((ss => !!ss)),
            issueData: {
              code: Ls.invalid_return_type,
              returnTypeError: xs
            }
          })
        }
        const Bs = {
            errorMap: ds.common.contextualErrorMap
          },
          Gs = ds.data;
        if (this._def.returns instanceof Zj) {
          const ss = this;
          return Ss((async function() {
            for (var ds = arguments.length, Ys = new Array(ds), Xs = 0; Xs < ds; Xs++) Ys[Xs] = arguments[Xs];
            const rs = new Vs([]),
              Es = await ss._def.args.parseAsync(Ys, Bs).catch((ss => {
                throw rs.addIssue(xs(Ys, ss)), rs
              })),
              qs = await Reflect.apply(Gs, this, Es);
            return await ss._def.returns._def.type.parseAsync(qs, Bs).catch((ss => {
              throw rs.addIssue(fs(qs, ss)), rs
            }))
          }))
        } {
          const ss = this;
          return Ss((function() {
            for (var ds = arguments.length, Ys = new Array(ds), Xs = 0; Xs < ds; Xs++) Ys[Xs] = arguments[Xs];
            const rs = ss._def.args.safeParse(Ys, Bs);
            if (!rs.success) throw new Vs([xs(Ys, rs.error)]);
            const Es = Reflect.apply(Gs, this, rs.data),
              qs = ss._def.returns.safeParse(Es, Bs);
            if (!qs.success) throw new Vs([fs(Es, qs.error)]);
            return qs.data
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
        for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
        return new cj({
          ...this._def,
          args: Rj.create(ds).rest(Kj.create())
        })
      }
      returns(ss) {
        return new cj({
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
      static create(ss, ds, xs) {
        return new cj({
          args: ss || Rj.create([]).rest(Kj.create()),
          returns: ds || Kj.create(),
          typeName: Mj.ZodFunction,
          ...zs(xs)
        })
      }
    }
    class Hj extends as {
      get schema() {
        return this._def.getter()
      }
      _parse(ss) {
        const {
          ctx: ds
        } = this._processInputParams(ss);
        return this._def.getter()._parse({
          data: ds.data,
          path: ds.path,
          parent: ds
        })
      }
    }
    Hj.create = (ss, ds) => new Hj({
      getter: ss,
      typeName: Mj.ZodLazy,
      ...zs(ds)
    });
    class vj extends as {
      _parse(ss) {
        if (ss.data !== this._def.value) {
          const ds = this._getOrReturnCtx(ss);
          return us(ds, {
            received: ds.data,
            code: Ls.invalid_literal,
            expected: this._def.value
          }), es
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

    function Uj(ss, ds) {
      return new Tj({
        values: ss,
        typeName: Mj.ZodEnum,
        ...zs(ds)
      })
    }
    vj.create = (ss, ds) => new vj({
      value: ss,
      typeName: Mj.ZodLiteral,
      ...zs(ds)
    });
    class Tj extends as {
      constructor() {
        super(...arguments), ys.set(this, void 0)
      }
      _parse(ss) {
        if ("string" !== typeof ss.data) {
          const ds = this._getOrReturnCtx(ss),
            xs = this._def.values;
          return us(ds, {
            expected: rs.joinValues(xs),
            received: ds.parsedType,
            code: Ls.invalid_type
          }), es
        }
        if (vs(this, ys) || Us(this, ys, new Set(this._def.values)), !vs(this, ys).has(ss.data)) {
          const ds = this._getOrReturnCtx(ss),
            xs = this._def.values;
          return us(ds, {
            received: ds.data,
            code: Ls.invalid_enum_value,
            options: xs
          }), es
        }
        return Ss(ss.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const ss = {};
        for (const ds of this._def.values) ss[ds] = ds;
        return ss
      }
      get Values() {
        const ss = {};
        for (const ds of this._def.values) ss[ds] = ds;
        return ss
      }
      get Enum() {
        const ss = {};
        for (const ds of this._def.values) ss[ds] = ds;
        return ss
      }
      extract(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return Tj.create(ss, {
          ...this._def,
          ...ds
        })
      }
      exclude(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return Tj.create(this.options.filter((ds => !ss.includes(ds))), {
          ...this._def,
          ...ds
        })
      }
    }
    ys = new WeakMap, Tj.create = Uj;
    class yj extends as {
      constructor() {
        super(...arguments), Zs.set(this, void 0)
      }
      _parse(ss) {
        const ds = rs.getValidEnumValues(this._def.values),
          xs = this._getOrReturnCtx(ss);
        if (xs.parsedType !== Ks.string && xs.parsedType !== Ks.number) {
          const ss = rs.objectValues(ds);
          return us(xs, {
            expected: rs.joinValues(ss),
            received: xs.parsedType,
            code: Ls.invalid_type
          }), es
        }
        if (vs(this, Zs) || Us(this, Zs, new Set(rs.getValidEnumValues(this._def.values))), !vs(this, Zs).has(ss.data)) {
          const ss = rs.objectValues(ds);
          return us(xs, {
            received: xs.data,
            code: Ls.invalid_enum_value,
            options: ss
          }), es
        }
        return Ss(ss.data)
      }
      get enum() {
        return this._def.values
      }
    }
    Zs = new WeakMap, yj.create = (ss, ds) => new yj({
      values: ss,
      typeName: Mj.ZodNativeEnum,
      ...zs(ds)
    });
    class Zj extends as {
      unwrap() {
        return this._def.type
      }
      _parse(ss) {
        const {
          ctx: ds
        } = this._processInputParams(ss);
        if (ds.parsedType !== Ks.promise && !1 === ds.common.async) return us(ds, {
          code: Ls.invalid_type,
          expected: Ks.promise,
          received: ds.parsedType
        }), es;
        const xs = ds.parsedType === Ks.promise ? ds.data : Promise.resolve(ds.data);
        return Ss(xs.then((ss => this._def.type.parseAsync(ss, {
          path: ds.path,
          errorMap: ds.common.contextualErrorMap
        }))))
      }
    }
    Zj.create = (ss, ds) => new Zj({
      type: ss,
      typeName: Mj.ZodPromise,
      ...zs(ds)
    });
    class Cj extends as {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === Mj.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(ss) {
        const {
          status: ds,
          ctx: xs
        } = this._processInputParams(ss), fs = this._def.effect || null, Bs = {
          addIssue: ss => {
            us(xs, ss), ss.fatal ? ds.abort() : ds.hK()
          },
          get path() {
            return xs.path
          }
        };
        if (Bs.addIssue = Bs.addIssue.bind(Bs), "preprocess" === fs.type) {
          const ss = fs.transform(xs.data, Bs);
          if (xs.common.async) return Promise.resolve(ss).then((async ss => {
            if ("aborted" === ds.value) return es;
            const fs = await this._def.schema._parseAsync({
              data: ss,
              path: xs.path,
              parent: xs
            });
            return "aborted" === fs.status ? es : "hK" === fs.status || "hK" === ds.value ? Rs(fs.value) : fs
          }));
          {
            if ("aborted" === ds.value) return es;
            const fs = this._def.schema._parseSync({
              data: ss,
              path: xs.path,
              parent: xs
            });
            return "aborted" === fs.status ? es : "hK" === fs.status || "hK" === ds.value ? Rs(fs.value) : fs
          }
        }
        if ("refinement" === fs.type) {
          const ss = ss => {
            const ds = fs.refinement(ss, Bs);
            if (xs.common.async) return Promise.resolve(ds);
            if (ds instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return ss
          };
          if (!1 === xs.common.async) {
            const fs = this._def.schema._parseSync({
              data: xs.data,
              path: xs.path,
              parent: xs
            });
            return "aborted" === fs.status ? es : ("hK" === fs.status && ds.hK(), ss(fs.value), {
              status: ds.value,
              value: fs.value
            })
          }
          return this._def.schema._parseAsync({
            data: xs.data,
            path: xs.path,
            parent: xs
          }).then((xs => "aborted" === xs.status ? es : ("hK" === xs.status && ds.hK(), ss(xs.value).then((() => ({
            status: ds.value,
            value: xs.value
          }))))))
        }
        if ("transform" === fs.type) {
          if (!1 === xs.common.async) {
            const ss = this._def.schema._parseSync({
              data: xs.data,
              path: xs.path,
              parent: xs
            });
            if (!cs(ss)) return ss;
            const Gs = fs.transform(ss.value, Bs);
            if (Gs instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: ds.value,
              value: Gs
            }
          }
          return this._def.schema._parseAsync({
            data: xs.data,
            path: xs.path,
            parent: xs
          }).then((ss => cs(ss) ? Promise.resolve(fs.transform(ss.value, Bs)).then((ss => ({
            status: ds.value,
            value: ss
          }))) : ss))
        }
        rs.assertNever(fs)
      }
    }
    Cj.create = (ss, ds, xs) => new Cj({
      schema: ss,
      typeName: Mj.ZodEffects,
      effect: ds,
      ...zs(xs)
    }), Cj.createWithPreprocess = (ss, ds, xs) => new Cj({
      schema: ds,
      effect: {
        type: "preprocess",
        transform: ss
      },
      typeName: Mj.ZodEffects,
      ...zs(xs)
    });
    class Aj extends as {
      _parse(ss) {
        return this._getType(ss) === Ks.undefined ? Ss(void 0) : this._def.innerType._parse(ss)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    Aj.create = (ss, ds) => new Aj({
      innerType: ss,
      typeName: Mj.ZodOptional,
      ...zs(ds)
    });
    class zj extends as {
      _parse(ss) {
        return this._getType(ss) === Ks.null ? Ss(null) : this._def.innerType._parse(ss)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    zj.create = (ss, ds) => new zj({
      innerType: ss,
      typeName: Mj.ZodNullable,
      ...zs(ds)
    });
    class aj extends as {
      _parse(ss) {
        const {
          ctx: ds
        } = this._processInputParams(ss);
        let xs = ds.data;
        return ds.parsedType === Ks.undefined && (xs = this._def.defaultValue()), this._def.innerType._parse({
          data: xs,
          path: ds.path,
          parent: ds
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    aj.create = (ss, ds) => new aj({
      innerType: ss,
      typeName: Mj.ZodDefault,
      defaultValue: "function" === typeof ds.default ? ds.default : () => ds.default,
      ...zs(ds)
    });
    class lj extends as {
      _parse(ss) {
        const {
          ctx: ds
        } = this._processInputParams(ss), xs = {
          ...ds,
          common: {
            ...ds.common,
            issues: []
          }
        }, fs = this._def.innerType._parse({
          data: xs.data,
          path: xs.path,
          parent: {
            ...xs
          }
        });
        return Hs(fs) ? fs.then((ss => ({
          status: "valid",
          value: "valid" === ss.status ? ss.value : this._def.catchValue({
            get error() {
              return new Vs(xs.common.issues)
            },
            input: xs.data
          })
        }))) : {
          status: "valid",
          value: "valid" === fs.status ? fs.value : this._def.catchValue({
            get error() {
              return new Vs(xs.common.issues)
            },
            input: xs.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    lj.create = (ss, ds) => new lj({
      innerType: ss,
      typeName: Mj.ZodCatch,
      catchValue: "function" === typeof ds.catch ? ds.catch : () => ds.catch,
      ...zs(ds)
    });
    class oj extends as {
      _parse(ss) {
        if (this._getType(ss) !== Ks.nan) {
          const ds = this._getOrReturnCtx(ss);
          return us(ds, {
            code: Ls.invalid_type,
            expected: Ks.nan,
            received: ds.parsedType
          }), es
        }
        return {
          status: "valid",
          value: ss.data
        }
      }
    }
    oj.create = ss => new oj({
      typeName: Mj.ZodNaN,
      ...zs(ss)
    });
    const mj = Symbol("zod_brand");
    class Ij extends as {
      _parse(ss) {
        const {
          ctx: ds
        } = this._processInputParams(ss), xs = ds.data;
        return this._def.type._parse({
          data: xs,
          path: ds.path,
          parent: ds
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class Qj extends as {
      _parse(ss) {
        const {
          status: ds,
          ctx: xs
        } = this._processInputParams(ss);
        if (xs.common.async) {
          return (async () => {
            const ss = await this._def.in._parseAsync({
              data: xs.data,
              path: xs.path,
              parent: xs
            });
            return "aborted" === ss.status ? es : "hK" === ss.status ? (ds.hK(), Rs(ss.value)) : this._def.out._parseAsync({
              data: ss.value,
              path: xs.path,
              parent: xs
            })
          })()
        } {
          const ss = this._def.in._parseSync({
            data: xs.data,
            path: xs.path,
            parent: xs
          });
          return "aborted" === ss.status ? es : "hK" === ss.status ? (ds.hK(), {
            status: "hK",
            value: ss.value
          }) : this._def.out._parseSync({
            data: ss.value,
            path: xs.path,
            parent: xs
          })
        }
      }
      static create(ss, ds) {
        return new Qj({
          in: ss,
          out: ds,
          typeName: Mj.ZodPipeline
        })
      }
    }
    class kj extends as {
      _parse(ss) {
        const ds = this._def.innerType._parse(ss),
          xs = ss => (cs(ss) && (ss.value = Object.freeze(ss.value)), ss);
        return Hs(ds) ? ds.then((ss => xs(ss))) : xs(ds)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function Pj(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        xs = arguments.length > 2 ? arguments[2] : void 0;
      return ss ? Nj.create().superRefine(((fs, Bs) => {
        var Gs, Ys;
        if (!ss(fs)) {
          const ss = "function" === typeof ds ? ds(fs) : "string" === typeof ds ? {
              message: ds
            } : ds,
            Xs = null === (Ys = null !== (Gs = ss.fatal) && void 0 !== Gs ? Gs : xs) || void 0 === Ys || Ys,
            rs = "string" === typeof ss ? {
              message: ss
            } : ss;
          Bs.addIssue({
            code: "custom",
            ...rs,
            fatal: Xs
          })
        }
      })) : Nj.create()
    }
    kj.create = (ss, ds) => new kj({
      innerType: ss,
      typeName: Mj.ZodReadonly,
      ...zs(ds)
    });
    const nj = {
      object: ij.lazycreate
    };
    var Mj;
    ! function(ss) {
      ss.ZodString = "ZodString", ss.ZodNumber = "ZodNumber", ss.ZodNaN = "ZodNaN", ss.ZodBigInt = "ZodBigInt", ss.ZodBoolean = "ZodBoolean", ss.ZodDate = "ZodDate", ss.ZodSymbol = "ZodSymbol", ss.ZodUndefined = "ZodUndefined", ss.ZodNull = "ZodNull", ss.ZodAny = "ZodAny", ss.ZodUnknown = "ZodUnknown", ss.ZodNever = "ZodNever", ss.ZodVoid = "ZodVoid", ss.ZodArray = "ZodArray", ss.ZodObject = "ZodObject", ss.ZodUnion = "ZodUnion", ss.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", ss.ZodIntersection = "ZodIntersection", ss.ZodTuple = "ZodTuple", ss.ZodRecord = "ZodRecord", ss.ZodMap = "ZodMap", ss.ZodSet = "ZodSet", ss.ZodFunction = "ZodFunction", ss.ZodLazy = "ZodLazy", ss.ZodLiteral = "ZodLiteral", ss.ZodEnum = "ZodEnum", ss.ZodEffects = "ZodEffects", ss.ZodNativeEnum = "ZodNativeEnum", ss.ZodOptional = "ZodOptional", ss.ZodNullable = "ZodNullable", ss.ZodDefault = "ZodDefault", ss.ZodCatch = "ZodCatch", ss.ZodPromise = "ZodPromise", ss.ZodBranded = "ZodBranded", ss.ZodPipeline = "ZodPipeline", ss.ZodReadonly = "ZodReadonly"
    }(Mj || (Mj = {}));
    const tj = fj.create,
      hj = Bj.create,
      Dj = oj.create,
      sd = Gj.create,
      jd = Yj.create,
      dd = Xj.create,
      xd = rj.create,
      fd = Ej.create,
      Jd = qj.create,
      Bd = Nj.create,
      Gd = Kj.create,
      Yd = wj.create,
      Xd = Lj.create,
      rd = Vj.create,
      Ed = ij.create,
      qd = ij.strictCreate,
      Nd = Oj.create,
      Kd = uj.create,
      wd = ej.create,
      Ld = Rj.create,
      Vd = Sj.create,
      Fd = bj.create,
      Od = Wj.create,
      pd = cj.create,
      ud = Hj.create,
      gd = vj.create,
      ed = Tj.create,
      Rd = yj.create,
      Sd = Zj.create,
      bd = Cj.create,
      Wd = Aj.create,
      cd = zj.create,
      Hd = Cj.createWithPreprocess,
      vd = Qj.create,
      Ud = {
        string: ss => fj.create({
          ...ss,
          coerce: !0
        }),
        number: ss => Bj.create({
          ...ss,
          coerce: !0
        }),
        boolean: ss => Yj.create({
          ...ss,
          coerce: !0
        }),
        bigint: ss => Gj.create({
          ...ss,
          coerce: !0
        }),
        date: ss => Xj.create({
          ...ss,
          coerce: !0
        })
      },
      Td = es;
    var yd, Zd = Object.freeze({
        __proto__: null,
        defaultErrorMap: Fs,
        setErrorMap: function(ss) {
          is = ss
        },
        getErrorMap: Os,
        makeIssue: ps,
        EMPTY_PATH: [],
        addIssueToContext: us,
        ParseStatus: gs,
        INVALID: es,
        DIRTY: Rs,
        OK: Ss,
        isAborted: bs,
        isDirty: Ws,
        isValid: cs,
        isAsync: Hs,
        get util() {
          return rs
        },
        get objectUtil() {
          return Es
        },
        ZodParsedType: Ks,
        getParsedType: ws,
        ZodType: as,
        datetimeRegex: dj,
        ZodString: fj,
        ZodNumber: Bj,
        ZodBigInt: Gj,
        ZodBoolean: Yj,
        ZodDate: Xj,
        ZodSymbol: rj,
        ZodUndefined: Ej,
        ZodNull: qj,
        ZodAny: Nj,
        ZodUnknown: Kj,
        ZodNever: wj,
        ZodVoid: Lj,
        ZodArray: Vj,
        ZodObject: ij,
        ZodUnion: Oj,
        ZodDiscriminatedUnion: uj,
        ZodIntersection: ej,
        ZodTuple: Rj,
        ZodRecord: Sj,
        ZodMap: bj,
        ZodSet: Wj,
        ZodFunction: cj,
        ZodLazy: Hj,
        ZodLiteral: vj,
        ZodEnum: Tj,
        ZodNativeEnum: yj,
        ZodPromise: Zj,
        ZodEffects: Cj,
        ZodTransformer: Cj,
        ZodOptional: Aj,
        ZodNullable: zj,
        ZodDefault: aj,
        ZodCatch: lj,
        ZodNaN: oj,
        BRAND: mj,
        ZodBranded: Ij,
        ZodPipeline: Qj,
        ZodReadonly: kj,
        custom: Pj,
        Schema: as,
        ZodSchema: as,
        late: nj,
        get ZodFirstPartyTypeKind() {
          return Mj
        },
        coerce: Ud,
        any: Bd,
        array: rd,
        bigint: sd,
        boolean: jd,
        date: dd,
        discriminatedUnion: Kd,
        effect: bd,
        enum: ed,
        function: pd,
        instanceof: function(ss) {
          return Pj((ds => ds instanceof ss), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${ss.name}`
          })
        },
        intersection: wd,
        lazy: ud,
        literal: gd,
        map: Fd,
        nan: Dj,
        nativeEnum: Rd,
        never: Yd,
        null: Jd,
        nullable: cd,
        number: hj,
        object: Ed,
        oboolean: () => jd().optional(),
        onumber: () => hj().optional(),
        optional: Wd,
        ostring: () => tj().optional(),
        pipeline: vd,
        preprocess: Hd,
        promise: Sd,
        record: Vd,
        set: Od,
        strictObject: qd,
        string: tj,
        symbol: xd,
        transformer: bd,
        tuple: Ld,
        undefined: fd,
        union: Nd,
        unknown: Gd,
        void: Xd,
        NEVER: Td,
        ZodIssueCode: Ls,
        quotelessJson: ss => JSON.stringify(ss, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: Vs
      }),
      Cd = {
        exports: {}
      };
    var Ad = (yd || (yd = 1, function(ss) {
        var ds = function(ss) {
          var xs = 1e7,
            fs = 9007199254740992,
            Bs = Ks(fs),
            Gs = "0123456789abcdefghijklmnopqrstuvwxyz",
            Ys = "function" === typeof BigInt;

          function Xs(ss, ds, xs, fs) {
            return "undefined" === typeof ss ? Xs[0] : "undefined" === typeof ds || 10 === +ds && !xs ? Ds(ss) : Ps(ss, ds, xs, fs)
          }

          function rs(ss, ds) {
            this.value = ss, this.sign = ds, this.isSmall = !1
          }

          function Es(ss) {
            this.value = ss, this.sign = ss < 0, this.isSmall = !0
          }

          function qs(ss) {
            this.value = ss
          }

          function Ns(ss) {
            return -fs < ss && ss < fs
          }

          function Ks(ss) {
            return ss < 1e7 ? [ss] : ss < 1e14 ? [ss % 1e7, Math.floor(ss / 1e7)] : [ss % 1e7, Math.floor(ss / 1e7) % 1e7, Math.floor(ss / 1e14)]
          }

          function ws(ss) {
            Ls(ss);
            var ds = ss.length;
            if (ds < 4 && Us(ss, Bs) < 0) switch (ds) {
              case 0:
                return 0;
              case 1:
                return ss[0];
              case 2:
                return ss[0] + ss[1] * xs;
              default:
                return ss[0] + (ss[1] + ss[2] * xs) * xs
            }
            return ss
          }

          function Ls(ss) {
            for (var ds = ss.length; 0 === ss[--ds];);
            ss.length = ds + 1
          }

          function Vs(ss) {
            for (var ds = new Array(ss), xs = -1; ++xs < ss;) ds[xs] = 0;
            return ds
          }

          function Fs(ss) {
            return ss > 0 ? Math.floor(ss) : Math.ceil(ss)
          }

          function is(ss, ds) {
            var fs, Bs, Gs = ss.length,
              Ys = ds.length,
              Xs = new Array(Gs),
              rs = 0,
              Es = xs;
            for (Bs = 0; Bs < Ys; Bs++) rs = (fs = ss[Bs] + ds[Bs] + rs) >= Es ? 1 : 0, Xs[Bs] = fs - rs * Es;
            for (; Bs < Gs;) rs = (fs = ss[Bs] + rs) === Es ? 1 : 0, Xs[Bs++] = fs - rs * Es;
            return rs > 0 && Xs.push(rs), Xs
          }

          function Os(ss, ds) {
            return ss.length >= ds.length ? is(ss, ds) : is(ds, ss)
          }

          function ps(ss, ds) {
            var fs, Bs, Gs = ss.length,
              Ys = new Array(Gs),
              Xs = xs;
            for (Bs = 0; Bs < Gs; Bs++) fs = ss[Bs] - Xs + ds, ds = Math.floor(fs / Xs), Ys[Bs] = fs - ds * Xs, ds += 1;
            for (; ds > 0;) Ys[Bs++] = ds % Xs, ds = Math.floor(ds / Xs);
            return Ys
          }

          function us(ss, ds) {
            var fs, Bs, Gs = ss.length,
              Ys = ds.length,
              Xs = new Array(Gs),
              rs = 0,
              Es = xs;
            for (fs = 0; fs < Ys; fs++)(Bs = ss[fs] - rs - ds[fs]) < 0 ? (Bs += Es, rs = 1) : rs = 0, Xs[fs] = Bs;
            for (fs = Ys; fs < Gs; fs++) {
              if (!((Bs = ss[fs] - rs) < 0)) {
                Xs[fs++] = Bs;
                break
              }
              Bs += Es, Xs[fs] = Bs
            }
            for (; fs < Gs; fs++) Xs[fs] = ss[fs];
            return Ls(Xs), Xs
          }

          function gs(ss, ds, fs) {
            var Bs, Gs, Ys = ss.length,
              Xs = new Array(Ys),
              qs = -ds,
              Ns = xs;
            for (Bs = 0; Bs < Ys; Bs++) Gs = ss[Bs] + qs, qs = Math.floor(Gs / Ns), Gs %= Ns, Xs[Bs] = Gs < 0 ? Gs + Ns : Gs;
            return "number" === typeof(Xs = ws(Xs)) ? (fs && (Xs = -Xs), new Es(Xs)) : new rs(Xs, fs)
          }

          function es(ss, ds) {
            var fs, Bs, Gs, Ys, Xs = ss.length,
              rs = ds.length,
              Es = Vs(Xs + rs),
              qs = xs;
            for (Gs = 0; Gs < Xs; ++Gs) {
              Ys = ss[Gs];
              for (var Ns = 0; Ns < rs; ++Ns) fs = Ys * ds[Ns] + Es[Gs + Ns], Bs = Math.floor(fs / qs), Es[Gs + Ns] = fs - Bs * qs, Es[Gs + Ns + 1] += Bs
            }
            return Ls(Es), Es
          }

          function Rs(ss, ds) {
            var fs, Bs, Gs = ss.length,
              Ys = new Array(Gs),
              Xs = xs,
              rs = 0;
            for (Bs = 0; Bs < Gs; Bs++) fs = ss[Bs] * ds + rs, rs = Math.floor(fs / Xs), Ys[Bs] = fs - rs * Xs;
            for (; rs > 0;) Ys[Bs++] = rs % Xs, rs = Math.floor(rs / Xs);
            return Ys
          }

          function Ss(ss, ds) {
            for (var xs = []; ds-- > 0;) xs.push(0);
            return xs.concat(ss)
          }

          function bs(ss, ds) {
            var xs = Math.max(ss.length, ds.length);
            if (xs <= 30) return es(ss, ds);
            xs = Math.ceil(xs / 2);
            var fs = ss.slice(xs),
              Bs = ss.slice(0, xs),
              Gs = ds.slice(xs),
              Ys = ds.slice(0, xs),
              Xs = bs(Bs, Ys),
              rs = bs(fs, Gs),
              Es = bs(Os(Bs, fs), Os(Ys, Gs)),
              qs = Os(Os(Xs, Ss(us(us(Es, Xs), rs), xs)), Ss(rs, 2 * xs));
            return Ls(qs), qs
          }

          function Ws(ss, ds, fs) {
            return new rs(ss < xs ? Rs(ds, ss) : es(ds, Ks(ss)), fs)
          }

          function cs(ss) {
            var ds, fs, Bs, Gs, Ys = ss.length,
              Xs = Vs(Ys + Ys),
              rs = xs;
            for (Bs = 0; Bs < Ys; Bs++) {
              fs = 0 - (Gs = ss[Bs]) * Gs;
              for (var Es = Bs; Es < Ys; Es++) ds = Gs * ss[Es] * 2 + Xs[Bs + Es] + fs, fs = Math.floor(ds / rs), Xs[Bs + Es] = ds - fs * rs;
              Xs[Bs + Ys] = fs
            }
            return Ls(Xs), Xs
          }

          function Hs(ss, ds) {
            var fs, Bs, Gs, Ys, Xs = ss.length,
              rs = Vs(Xs),
              Es = xs;
            for (Gs = 0, fs = Xs - 1; fs >= 0; --fs) Gs = (Ys = Gs * Es + ss[fs]) - (Bs = Fs(Ys / ds)) * ds, rs[fs] = 0 | Bs;
            return [rs, 0 | Gs]
          }

          function vs(ss, ds) {
            var fs, Bs = Ds(ds);
            if (Ys) return [new qs(ss.value / Bs.value), new qs(ss.value % Bs.value)];
            var Gs, Ns = ss.value,
              is = Bs.value;
            if (0 === is) throw new Error("Cannot divide by zero");
            if (ss.isSmall) return Bs.isSmall ? [new Es(Fs(Ns / is)), new Es(Ns % is)] : [Xs[0], ss];
            if (Bs.isSmall) {
              if (1 === is) return [ss, Xs[0]];
              if (-1 == is) return [ss.EL(), Xs[0]];
              var Os = Math.abs(is);
              if (Os < xs) {
                Gs = ws((fs = Hs(Ns, Os))[0]);
                var ps = fs[1];
                return ss.sign && (ps = -ps), "number" === typeof Gs ? (ss.sign !== Bs.sign && (Gs = -Gs), [new Es(Gs), new Es(ps)]) : [new rs(Gs, ss.sign !== Bs.sign), new Es(ps)]
              }
              is = Ks(Os)
            }
            var gs = Us(Ns, is);
            if (-1 === gs) return [Xs[0], ss];
            if (0 === gs) return [Xs[ss.sign === Bs.sign ? 1 : -1], Xs[0]];
            fs = Ns.length + is.length <= 200 ? function(ss, ds) {
              var fs, Bs, Gs, Ys, Xs, rs, Es, qs = ss.length,
                Ns = ds.length,
                Ks = xs,
                Ls = Vs(ds.length),
                Fs = ds[Ns - 1],
                is = Math.ceil(Ks / (2 * Fs)),
                Os = Rs(ss, is),
                ps = Rs(ds, is);
              for (Os.length <= qs && Os.push(0), ps.push(0), Fs = ps[Ns - 1], Bs = qs - Ns; Bs >= 0; Bs--) {
                for (fs = Ks - 1, Os[Bs + Ns] !== Fs && (fs = Math.floor((Os[Bs + Ns] * Ks + Os[Bs + Ns - 1]) / Fs)), Gs = 0, Ys = 0, rs = ps.length, Xs = 0; Xs < rs; Xs++) Gs += fs * ps[Xs], Es = Math.floor(Gs / Ks), Ys += Os[Bs + Xs] - (Gs - Es * Ks), Gs = Es, Ys < 0 ? (Os[Bs + Xs] = Ys + Ks, Ys = -1) : (Os[Bs + Xs] = Ys, Ys = 0);
                for (; 0 !== Ys;) {
                  for (fs -= 1, Gs = 0, Xs = 0; Xs < rs; Xs++)(Gs += Os[Bs + Xs] - Ks + ps[Xs]) < 0 ? (Os[Bs + Xs] = Gs + Ks, Gs = 0) : (Os[Bs + Xs] = Gs, Gs = 1);
                  Ys += Gs
                }
                Ls[Bs] = fs
              }
              return Os = Hs(Os, is)[0], [ws(Ls), ws(Os)]
            }(Ns, is) : function(ss, ds) {
              for (var fs, Bs, Gs, Ys, Xs, rs = ss.length, Es = ds.length, qs = [], Ns = [], Ks = xs; rs;)
                if (Ns.unshift(ss[--rs]), Ls(Ns), Us(Ns, ds) < 0) qs.push(0);
                else {
                  Gs = Ns[(Bs = Ns.length) - 1] * Ks + Ns[Bs - 2], Ys = ds[Es - 1] * Ks + ds[Es - 2], Bs > Es && (Gs = (Gs + 1) * Ks), fs = Math.ceil(Gs / Ys);
                  do {
                    if (Us(Xs = Rs(ds, fs), Ns) <= 0) break;
                    fs--
                  } while (fs);
                  qs.push(fs), Ns = us(Ns, Xs)
                } return qs.reverse(), [ws(qs), ws(Ns)]
            }(Ns, is), Gs = fs[0];
            var es = ss.sign !== Bs.sign,
              Ss = fs[1],
              bs = ss.sign;
            return "number" === typeof Gs ? (es && (Gs = -Gs), Gs = new Es(Gs)) : Gs = new rs(Gs, es), "number" === typeof Ss ? (bs && (Ss = -Ss), Ss = new Es(Ss)) : Ss = new rs(Ss, bs), [Gs, Ss]
          }

          function Us(ss, ds) {
            if (ss.length !== ds.length) return ss.length > ds.length ? 1 : -1;
            for (var xs = ss.length - 1; xs >= 0; xs--)
              if (ss[xs] !== ds[xs]) return ss[xs] > ds[xs] ? 1 : -1;
            return 0
          }

          function Ts(ss) {
            var ds = ss.abs();
            return !ds.isUnit() && (!!(ds.equals(2) || ds.equals(3) || ds.equals(5)) || !(ds.isEven() || ds.isDivisibleBy(3) || ds.isDivisibleBy(5)) && (!!ds.lesser(49) || void 0))
          }

          function ys(ss, xs) {
            for (var fs, Bs, Gs, Ys = ss.prev(), Xs = Ys, rs = 0; Xs.isEven();) Xs = Xs.divide(2), rs++;
            ss: for (Bs = 0; Bs < xs.length; Bs++)
              if (!ss.lesser(xs[Bs]) && !(Gs = ds(xs[Bs]).modPow(Xs, ss)).isUnit() && !Gs.equals(Ys)) {
                for (fs = rs - 1; 0 != fs; fs--) {
                  if ((Gs = Gs.square().mod(ss)).isUnit()) return !1;
                  if (Gs.equals(Ys)) continue ss
                }
                return !1
              }
            return !0
          }
          rs.prototype = Object.create(Xs.prototype), Es.prototype = Object.create(Xs.prototype), qs.prototype = Object.create(Xs.prototype), rs.prototype.add = function(ss) {
            var ds = Ds(ss);
            if (this.sign !== ds.sign) return this.subtract(ds.EL());
            var xs = this.value,
              fs = ds.value;
            return ds.isSmall ? new rs(ps(xs, Math.abs(fs)), this.sign) : new rs(Os(xs, fs), this.sign)
          }, rs.prototype.plus = rs.prototype.add, Es.prototype.add = function(ss) {
            var ds = Ds(ss),
              xs = this.value;
            if (xs < 0 !== ds.sign) return this.subtract(ds.EL());
            var fs = ds.value;
            if (ds.isSmall) {
              if (Ns(xs + fs)) return new Es(xs + fs);
              fs = Ks(Math.abs(fs))
            }
            return new rs(ps(fs, Math.abs(xs)), xs < 0)
          }, Es.prototype.plus = Es.prototype.add, qs.prototype.add = function(ss) {
            return new qs(this.value + Ds(ss).value)
          }, qs.prototype.plus = qs.prototype.add, rs.prototype.subtract = function(ss) {
            var ds = Ds(ss);
            if (this.sign !== ds.sign) return this.add(ds.EL());
            var xs = this.value,
              fs = ds.value;
            return ds.isSmall ? gs(xs, Math.abs(fs), this.sign) : function(ss, ds, xs) {
              var fs;
              return Us(ss, ds) >= 0 ? fs = us(ss, ds) : (fs = us(ds, ss), xs = !xs), "number" === typeof(fs = ws(fs)) ? (xs && (fs = -fs), new Es(fs)) : new rs(fs, xs)
            }(xs, fs, this.sign)
          }, rs.prototype.minus = rs.prototype.subtract, Es.prototype.subtract = function(ss) {
            var ds = Ds(ss),
              xs = this.value;
            if (xs < 0 !== ds.sign) return this.add(ds.EL());
            var fs = ds.value;
            return ds.isSmall ? new Es(xs - fs) : gs(fs, Math.abs(xs), xs >= 0)
          }, Es.prototype.minus = Es.prototype.subtract, qs.prototype.subtract = function(ss) {
            return new qs(this.value - Ds(ss).value)
          }, qs.prototype.minus = qs.prototype.subtract, rs.prototype.EL = function() {
            return new rs(this.value, !this.sign)
          }, Es.prototype.EL = function() {
            var ss = this.sign,
              ds = new Es(-this.value);
            return ds.sign = !ss, ds
          }, qs.prototype.EL = function() {
            return new qs(-this.value)
          }, rs.prototype.abs = function() {
            return new rs(this.value, !1)
          }, Es.prototype.abs = function() {
            return new Es(Math.abs(this.value))
          }, qs.prototype.abs = function() {
            return new qs(this.value >= 0 ? this.value : -this.value)
          }, rs.prototype.multiply = function(ss) {
            var ds, fs, Bs, Gs = Ds(ss),
              Ys = this.value,
              Es = Gs.value,
              qs = this.sign !== Gs.sign;
            if (Gs.isSmall) {
              if (0 === Es) return Xs[0];
              if (1 === Es) return this;
              if (-1 === Es) return this.EL();
              if ((ds = Math.abs(Es)) < xs) return new rs(Rs(Ys, ds), qs);
              Es = Ks(ds)
            }
            return fs = Ys.length, Bs = Es.length, new rs(-.012 * fs - .012 * Bs + 15e-6 * fs * Bs > 0 ? bs(Ys, Es) : es(Ys, Es), qs)
          }, rs.prototype.times = rs.prototype.multiply, Es.prototype._multiplyBySmall = function(ss) {
            return Ns(ss.value * this.value) ? new Es(ss.value * this.value) : Ws(Math.abs(ss.value), Ks(Math.abs(this.value)), this.sign !== ss.sign)
          }, rs.prototype._multiplyBySmall = function(ss) {
            return 0 === ss.value ? Xs[0] : 1 === ss.value ? this : -1 === ss.value ? this.EL() : Ws(Math.abs(ss.value), this.value, this.sign !== ss.sign)
          }, Es.prototype.multiply = function(ss) {
            return Ds(ss)._multiplyBySmall(this)
          }, Es.prototype.times = Es.prototype.multiply, qs.prototype.multiply = function(ss) {
            return new qs(this.value * Ds(ss).value)
          }, qs.prototype.times = qs.prototype.multiply, rs.prototype.square = function() {
            return new rs(cs(this.value), !1)
          }, Es.prototype.square = function() {
            var ss = this.value * this.value;
            return Ns(ss) ? new Es(ss) : new rs(cs(Ks(Math.abs(this.value))), !1)
          }, qs.prototype.square = function(ss) {
            return new qs(this.value * this.value)
          }, rs.prototype.divmod = function(ss) {
            var ds = vs(this, ss);
            return {
              quotient: ds[0],
              remainder: ds[1]
            }
          }, qs.prototype.divmod = Es.prototype.divmod = rs.prototype.divmod, rs.prototype.divide = function(ss) {
            return vs(this, ss)[0]
          }, qs.prototype.over = qs.prototype.divide = function(ss) {
            return new qs(this.value / Ds(ss).value)
          }, Es.prototype.over = Es.prototype.divide = rs.prototype.over = rs.prototype.divide, rs.prototype.mod = function(ss) {
            return vs(this, ss)[1]
          }, qs.prototype.mod = qs.prototype.remainder = function(ss) {
            return new qs(this.value % Ds(ss).value)
          }, Es.prototype.remainder = Es.prototype.mod = rs.prototype.remainder = rs.prototype.mod, rs.prototype.pow = function(ss) {
            var ds, xs, fs, Bs = Ds(ss),
              Gs = this.value,
              Ys = Bs.value;
            if (0 === Ys) return Xs[1];
            if (0 === Gs) return Xs[0];
            if (1 === Gs) return Xs[1];
            if (-1 === Gs) return Bs.isEven() ? Xs[1] : Xs[-1];
            if (Bs.sign) return Xs[0];
            if (!Bs.isSmall) throw new Error("The exponent " + Bs.toString() + " is too large.");
            if (this.isSmall && Ns(ds = Math.pow(Gs, Ys))) return new Es(Fs(ds));
            for (xs = this, fs = Xs[1]; !0 & Ys && (fs = fs.times(xs), --Ys), 0 !== Ys;) Ys /= 2, xs = xs.square();
            return fs
          }, Es.prototype.pow = rs.prototype.pow, qs.prototype.pow = function(ss) {
            var ds = Ds(ss),
              xs = this.value,
              fs = ds.value,
              Bs = BigInt(0),
              Gs = BigInt(1),
              Ys = BigInt(2);
            if (fs === Bs) return Xs[1];
            if (xs === Bs) return Xs[0];
            if (xs === Gs) return Xs[1];
            if (xs === BigInt(-1)) return ds.isEven() ? Xs[1] : Xs[-1];
            if (ds.isNegative()) return new qs(Bs);
            for (var rs = this, Es = Xs[1];
              (fs & Gs) === Gs && (Es = Es.times(rs), --fs), fs !== Bs;) fs /= Ys, rs = rs.square();
            return Es
          }, rs.prototype.modPow = function(ss, ds) {
            if (ss = Ds(ss), (ds = Ds(ds)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var xs = Xs[1],
              fs = this.mod(ds);
            for (ss.isNegative() && (ss = ss.multiply(Xs[-1]), fs = fs.modInv(ds)); ss.isPositive();) {
              if (fs.isZero()) return Xs[0];
              ss.isOdd() && (xs = xs.multiply(fs).mod(ds)), ss = ss.divide(2), fs = fs.square().mod(ds)
            }
            return xs
          }, qs.prototype.modPow = Es.prototype.modPow = rs.prototype.modPow, rs.prototype.compareAbs = function(ss) {
            var ds = Ds(ss),
              xs = this.value,
              fs = ds.value;
            return ds.isSmall ? 1 : Us(xs, fs)
          }, Es.prototype.compareAbs = function(ss) {
            var ds = Ds(ss),
              xs = Math.abs(this.value),
              fs = ds.value;
            return ds.isSmall ? xs === (fs = Math.abs(fs)) ? 0 : xs > fs ? 1 : -1 : -1
          }, qs.prototype.compareAbs = function(ss) {
            var ds = this.value,
              xs = Ds(ss).value;
            return (ds = ds >= 0 ? ds : -ds) === (xs = xs >= 0 ? xs : -xs) ? 0 : ds > xs ? 1 : -1
          }, rs.prototype.compare = function(ss) {
            if (ss === 1 / 0) return -1;
            if (ss === -1 / 0) return 1;
            var ds = Ds(ss),
              xs = this.value,
              fs = ds.value;
            return this.sign !== ds.sign ? ds.sign ? 1 : -1 : ds.isSmall ? this.sign ? -1 : 1 : Us(xs, fs) * (this.sign ? -1 : 1)
          }, rs.prototype.compareTo = rs.prototype.compare, Es.prototype.compare = function(ss) {
            if (ss === 1 / 0) return -1;
            if (ss === -1 / 0) return 1;
            var ds = Ds(ss),
              xs = this.value,
              fs = ds.value;
            return ds.isSmall ? xs == fs ? 0 : xs > fs ? 1 : -1 : xs < 0 !== ds.sign ? xs < 0 ? -1 : 1 : xs < 0 ? 1 : -1
          }, Es.prototype.compareTo = Es.prototype.compare, qs.prototype.compare = function(ss) {
            if (ss === 1 / 0) return -1;
            if (ss === -1 / 0) return 1;
            var ds = this.value,
              xs = Ds(ss).value;
            return ds === xs ? 0 : ds > xs ? 1 : -1
          }, qs.prototype.compareTo = qs.prototype.compare, rs.prototype.equals = function(ss) {
            return 0 === this.compare(ss)
          }, qs.prototype.eq = qs.prototype.equals = Es.prototype.eq = Es.prototype.equals = rs.prototype.eq = rs.prototype.equals, rs.prototype.notEquals = function(ss) {
            return 0 !== this.compare(ss)
          }, qs.prototype.neq = qs.prototype.notEquals = Es.prototype.neq = Es.prototype.notEquals = rs.prototype.neq = rs.prototype.notEquals, rs.prototype.greater = function(ss) {
            return this.compare(ss) > 0
          }, qs.prototype.gt = qs.prototype.greater = Es.prototype.gt = Es.prototype.greater = rs.prototype.gt = rs.prototype.greater, rs.prototype.lesser = function(ss) {
            return this.compare(ss) < 0
          }, qs.prototype.lt = qs.prototype.lesser = Es.prototype.lt = Es.prototype.lesser = rs.prototype.lt = rs.prototype.lesser, rs.prototype.greaterOrEquals = function(ss) {
            return this.compare(ss) >= 0
          }, qs.prototype.geq = qs.prototype.greaterOrEquals = Es.prototype.geq = Es.prototype.greaterOrEquals = rs.prototype.geq = rs.prototype.greaterOrEquals, rs.prototype.lesserOrEquals = function(ss) {
            return this.compare(ss) <= 0
          }, qs.prototype.leq = qs.prototype.lesserOrEquals = Es.prototype.leq = Es.prototype.lesserOrEquals = rs.prototype.leq = rs.prototype.lesserOrEquals, rs.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, Es.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, qs.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, rs.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, Es.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, qs.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, rs.prototype.isPositive = function() {
            return !this.sign
          }, Es.prototype.isPositive = function() {
            return this.value > 0
          }, qs.prototype.isPositive = Es.prototype.isPositive, rs.prototype.isNegative = function() {
            return this.sign
          }, Es.prototype.isNegative = function() {
            return this.value < 0
          }, qs.prototype.isNegative = Es.prototype.isNegative, rs.prototype.isUnit = function() {
            return !1
          }, Es.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, qs.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, rs.prototype.isZero = function() {
            return !1
          }, Es.prototype.isZero = function() {
            return 0 === this.value
          }, qs.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, rs.prototype.isDivisibleBy = function(ss) {
            var ds = Ds(ss);
            return !ds.isZero() && (!!ds.isUnit() || (0 === ds.compareAbs(2) ? this.isEven() : this.mod(ds).isZero()))
          }, qs.prototype.isDivisibleBy = Es.prototype.isDivisibleBy = rs.prototype.isDivisibleBy, rs.prototype.isPrime = function(xs) {
            var fs = Ts(this);
            if (fs !== ss) return fs;
            var Bs = this.abs(),
              Gs = Bs.bitLength();
            if (Gs <= 64) return ys(Bs, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var Ys = Math.log(2) * Gs.toJSNumber(), Xs = Math.ceil(!0 === xs ? 2 * Math.pow(Ys, 2) : Ys), rs = [], Es = 0; Es < Xs; Es++) rs.push(ds(Es + 2));
            return ys(Bs, rs)
          }, qs.prototype.isPrime = Es.prototype.isPrime = rs.prototype.isPrime, rs.prototype.isProbablePrime = function(xs, fs) {
            var Bs = Ts(this);
            if (Bs !== ss) return Bs;
            for (var Gs = this.abs(), Ys = xs === ss ? 5 : xs, Xs = [], rs = 0; rs < Ys; rs++) Xs.push(ds.randBetween(2, Gs.minus(2), fs));
            return ys(Gs, Xs)
          }, qs.prototype.isProbablePrime = Es.prototype.isProbablePrime = rs.prototype.isProbablePrime, rs.prototype.modInv = function(ss) {
            for (var xs, fs, Bs, Gs = ds.zero, Ys = ds.one, Xs = Ds(ss), rs = this.abs(); !rs.isZero();) xs = Xs.divide(rs), fs = Gs, Bs = Xs, Gs = Ys, Xs = rs, Ys = fs.subtract(xs.multiply(Ys)), rs = Bs.subtract(xs.multiply(rs));
            if (!Xs.isUnit()) throw new Error(this.toString() + " and " + ss.toString() + " are not co-prime");
            return -1 === Gs.compare(0) && (Gs = Gs.add(ss)), this.isNegative() ? Gs.EL() : Gs
          }, qs.prototype.modInv = Es.prototype.modInv = rs.prototype.modInv, rs.prototype.next = function() {
            var ss = this.value;
            return this.sign ? gs(ss, 1, this.sign) : new rs(ps(ss, 1), this.sign)
          }, Es.prototype.next = function() {
            var ss = this.value;
            return ss + 1 < fs ? new Es(ss + 1) : new rs(Bs, !1)
          }, qs.prototype.next = function() {
            return new qs(this.value + BigInt(1))
          }, rs.prototype.prev = function() {
            var ss = this.value;
            return this.sign ? new rs(ps(ss, 1), !0) : gs(ss, 1, this.sign)
          }, Es.prototype.prev = function() {
            var ss = this.value;
            return ss - 1 > -fs ? new Es(ss - 1) : new rs(Bs, !0)
          }, qs.prototype.prev = function() {
            return new qs(this.value - BigInt(1))
          };
          for (var Zs = [1]; 2 * Zs[Zs.length - 1] <= xs;) Zs.push(2 * Zs[Zs.length - 1]);
          var Cs = Zs.length,
            As = Zs[Cs - 1];

          function zs(ss) {
            return Math.abs(ss) <= xs
          }

          function as(ss, xs, fs) {
            xs = Ds(xs);
            for (var Bs = ss.isNegative(), Gs = xs.isNegative(), Ys = Bs ? ss.not() : ss, Xs = Gs ? xs.not() : xs, rs = 0, Es = 0, qs = null, Ns = null, Ks = []; !Ys.isZero() || !Xs.isZero();) rs = (qs = vs(Ys, As))[1].toJSNumber(), Bs && (rs = As - 1 - rs), Es = (Ns = vs(Xs, As))[1].toJSNumber(), Gs && (Es = As - 1 - Es), Ys = qs[0], Xs = Ns[0], Ks.push(fs(rs, Es));
            for (var ws = 0 !== fs(Bs ? 1 : 0, Gs ? 1 : 0) ? ds(-1) : ds(0), Ls = Ks.length - 1; Ls >= 0; Ls -= 1) ws = ws.multiply(As).add(ds(Ks[Ls]));
            return ws
          }
          rs.prototype.shiftLeft = function(ss) {
            var ds = Ds(ss).toJSNumber();
            if (!zs(ds)) throw new Error(String(ds) + " is too large for shifting.");
            if (ds < 0) return this.shiftRight(-ds);
            var xs = this;
            if (xs.isZero()) return xs;
            for (; ds >= Cs;) xs = xs.multiply(As), ds -= Cs - 1;
            return xs.multiply(Zs[ds])
          }, qs.prototype.shiftLeft = Es.prototype.shiftLeft = rs.prototype.shiftLeft, rs.prototype.shiftRight = function(ss) {
            var ds, xs = Ds(ss).toJSNumber();
            if (!zs(xs)) throw new Error(String(xs) + " is too large for shifting.");
            if (xs < 0) return this.shiftLeft(-xs);
            for (var fs = this; xs >= Cs;) {
              if (fs.isZero() || fs.isNegative() && fs.isUnit()) return fs;
              fs = (ds = vs(fs, As))[1].isNegative() ? ds[0].prev() : ds[0], xs -= Cs - 1
            }
            return (ds = vs(fs, Zs[xs]))[1].isNegative() ? ds[0].prev() : ds[0]
          }, qs.prototype.shiftRight = Es.prototype.shiftRight = rs.prototype.shiftRight, rs.prototype.not = function() {
            return this.EL().prev()
          }, qs.prototype.not = Es.prototype.not = rs.prototype.not, rs.prototype.and = function(ss) {
            return as(this, ss, (function(ss, ds) {
              return ss & ds
            }))
          }, qs.prototype.and = Es.prototype.and = rs.prototype.and, rs.prototype.or = function(ss) {
            return as(this, ss, (function(ss, ds) {
              return ss | ds
            }))
          }, qs.prototype.or = Es.prototype.or = rs.prototype.or, rs.prototype.xor = function(ss) {
            return as(this, ss, (function(ss, ds) {
              return ss ^ ds
            }))
          }, qs.prototype.xor = Es.prototype.xor = rs.prototype.xor;
          var ls = 1 << 30;

          function os(ss) {
            var ds = ss.value,
              fs = "number" === typeof ds ? ds | ls : "bigint" === typeof ds ? ds | BigInt(ls) : ds[0] + ds[1] * xs | 1073758208;
            return fs & -fs
          }

          function ms(ss, xs) {
            if (xs.compareTo(ss) <= 0) {
              var fs = ms(ss, xs.square(xs)),
                Bs = fs.p,
                Gs = fs.e,
                Ys = Bs.multiply(xs);
              return Ys.compareTo(ss) <= 0 ? {
                p: Ys,
                e: 2 * Gs + 1
              } : {
                p: Bs,
                e: 2 * Gs
              }
            }
            return {
              p: ds(1),
              e: 0
            }
          }

          function Is(ss, ds) {
            return ss = Ds(ss), ds = Ds(ds), ss.greater(ds) ? ss : ds
          }

          function Qs(ss, ds) {
            return ss = Ds(ss), ds = Ds(ds), ss.lesser(ds) ? ss : ds
          }

          function ks(ss, ds) {
            if (ss = Ds(ss).abs(), ds = Ds(ds).abs(), ss.equals(ds)) return ss;
            if (ss.isZero()) return ds;
            if (ds.isZero()) return ss;
            for (var xs, fs, Bs = Xs[1]; ss.isEven() && ds.isEven();) xs = Qs(os(ss), os(ds)), ss = ss.divide(xs), ds = ds.divide(xs), Bs = Bs.multiply(xs);
            for (; ss.isEven();) ss = ss.divide(os(ss));
            do {
              for (; ds.isEven();) ds = ds.divide(os(ds));
              ss.greater(ds) && (fs = ds, ds = ss, ss = fs), ds = ds.subtract(ss)
            } while (!ds.isZero());
            return Bs.isUnit() ? ss : ss.multiply(Bs)
          }
          rs.prototype.bitLength = function() {
            var ss = this;
            return ss.compareTo(ds(0)) < 0 && (ss = ss.EL().subtract(ds(1))), 0 === ss.compareTo(ds(0)) ? ds(0) : ds(ms(ss, ds(2)).e).add(ds(1))
          }, qs.prototype.bitLength = Es.prototype.bitLength = rs.prototype.bitLength;
          var Ps = function(ss, ds, xs, fs) {
            xs = xs || Gs, ss = String(ss), fs || (ss = ss.toLowerCase(), xs = xs.toLowerCase());
            var Bs, Ys = ss.length,
              Xs = Math.abs(ds),
              rs = {};
            for (Bs = 0; Bs < xs.length; Bs++) rs[xs[Bs]] = Bs;
            for (Bs = 0; Bs < Ys; Bs++)
              if ("-" !== (Ns = ss[Bs]) && Ns in rs && rs[Ns] >= Xs) {
                if ("1" === Ns && 1 === Xs) continue;
                throw new Error(Ns + " is not a valid digit in base " + ds + ".")
              } ds = Ds(ds);
            var Es = [],
              qs = "-" === ss[0];
            for (Bs = qs ? 1 : 0; Bs < ss.length; Bs++) {
              var Ns;
              if ((Ns = ss[Bs]) in rs) Es.push(Ds(rs[Ns]));
              else {
                if ("<" !== Ns) throw new Error(Ns + " is not a valid character");
                var Ks = Bs;
                do {
                  Bs++
                } while (">" !== ss[Bs] && Bs < ss.length);
                Es.push(Ds(ss.slice(Ks + 1, Bs)))
              }
            }
            return ns(Es, ds, qs)
          };

          function ns(ss, ds, xs) {
            var fs, Bs = Xs[0],
              Gs = Xs[1];
            for (fs = ss.length - 1; fs >= 0; fs--) Bs = Bs.add(ss[fs].times(Gs)), Gs = Gs.times(ds);
            return xs ? Bs.EL() : Bs
          }

          function Ms(ss, xs) {
            if ((xs = ds(xs)).isZero()) {
              if (ss.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (xs.equals(-1)) {
              if (ss.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (ss.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-ss.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var fs = Array.apply(null, Array(ss.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return fs.unshift([1]), {
                value: [].concat.apply([], fs),
                isNegative: !1
              }
            }
            var Bs = !1;
            if (ss.isNegative() && xs.isPositive() && (Bs = !0, ss = ss.abs()), xs.isUnit()) return ss.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(ss.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: Bs
            };
            for (var Gs, Ys = [], Xs = ss; Xs.isNegative() || Xs.compareAbs(xs) >= 0;) {
              Gs = Xs.divmod(xs), Xs = Gs.quotient;
              var rs = Gs.remainder;
              rs.isNegative() && (rs = xs.minus(rs).abs(), Xs = Xs.next()), Ys.push(rs.toJSNumber())
            }
            return Ys.push(Xs.toJSNumber()), {
              value: Ys.reverse(),
              isNegative: Bs
            }
          }

          function ts(ss, ds, xs) {
            var fs = Ms(ss, ds);
            return (fs.isNegative ? "-" : "") + fs.value.map((function(ss) {
              return function(ss, ds) {
                return ss < (ds = ds || Gs).length ? ds[ss] : "<" + ss + ">"
              }(ss, xs)
            })).join("")
          }

          function hs(ss) {
            if (Ns(+ss)) {
              var ds = +ss;
              if (ds === Fs(ds)) return Ys ? new qs(BigInt(ds)) : new Es(ds);
              throw new Error("Invalid integer: " + ss)
            }
            var xs = "-" === ss[0];
            xs && (ss = ss.slice(1));
            var fs = ss.split(/e/i);
            if (fs.length > 2) throw new Error("Invalid integer: " + fs.join("e"));
            if (2 === fs.length) {
              var Bs = fs[1];
              if ("+" === Bs[0] && (Bs = Bs.slice(1)), (Bs = +Bs) !== Fs(Bs) || !Ns(Bs)) throw new Error("Invalid integer: " + Bs + " is not a valid exponent.");
              var Gs = fs[0],
                Xs = Gs.indexOf(".");
              if (Xs >= 0 && (Bs -= Gs.length - Xs - 1, Gs = Gs.slice(0, Xs) + Gs.slice(Xs + 1)), Bs < 0) throw new Error("Cannot include negative exponent part for integers");
              ss = Gs += new Array(Bs + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(ss)) throw new Error("Invalid integer: " + ss);
            if (Ys) return new qs(BigInt(xs ? "-" + ss : ss));
            for (var Ks = [], ws = ss.length, Vs = ws - 7; ws > 0;) Ks.push(+ss.slice(Vs, ws)), (Vs -= 7) < 0 && (Vs = 0), ws -= 7;
            return Ls(Ks), new rs(Ks, xs)
          }

          function Ds(ss) {
            return "number" === typeof ss ? function(ss) {
              if (Ys) return new qs(BigInt(ss));
              if (Ns(ss)) {
                if (ss !== Fs(ss)) throw new Error(ss + " is not an integer.");
                return new Es(ss)
              }
              return hs(ss.toString())
            }(ss) : "string" === typeof ss ? hs(ss) : "bigint" === typeof ss ? new qs(ss) : ss
          }
          rs.prototype.toArray = function(ss) {
            return Ms(this, ss)
          }, Es.prototype.toArray = function(ss) {
            return Ms(this, ss)
          }, qs.prototype.toArray = function(ss) {
            return Ms(this, ss)
          }, rs.prototype.toString = function(ds, xs) {
            if (ds === ss && (ds = 10), 10 !== ds || xs) return ts(this, ds, xs);
            for (var fs, Bs = this.value, Gs = Bs.length, Ys = String(Bs[--Gs]); --Gs >= 0;) fs = String(Bs[Gs]), Ys += "0000000".slice(fs.length) + fs;
            return (this.sign ? "-" : "") + Ys
          }, Es.prototype.toString = function(ds, xs) {
            return ds === ss && (ds = 10), 10 != ds || xs ? ts(this, ds, xs) : String(this.value)
          }, qs.prototype.toString = Es.prototype.toString, qs.prototype.toJSON = rs.prototype.toJSON = Es.prototype.toJSON = function() {
            return this.toString()
          }, rs.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, rs.prototype.toJSNumber = rs.prototype.valueOf, Es.prototype.valueOf = function() {
            return this.value
          }, Es.prototype.toJSNumber = Es.prototype.valueOf, qs.prototype.valueOf = qs.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var sj = 0; sj < 1e3; sj++) Xs[sj] = Ds(sj), sj > 0 && (Xs[-sj] = Ds(-sj));
          return Xs.one = Xs[1], Xs.zero = Xs[0], Xs.minusOne = Xs[-1], Xs.max = Is, Xs.min = Qs, Xs.gcd = ks, Xs.lcm = function(ss, ds) {
            return ss = Ds(ss).abs(), ds = Ds(ds).abs(), ss.divide(ks(ss, ds)).multiply(ds)
          }, Xs.isInstance = function(ss) {
            return ss instanceof rs || ss instanceof Es || ss instanceof qs
          }, Xs.randBetween = function(ss, ds, fs) {
            ss = Ds(ss), ds = Ds(ds);
            var Bs = fs || Math.random,
              Gs = Qs(ss, ds),
              Ys = Is(ss, ds).subtract(Gs).add(1);
            if (Ys.isSmall) return Gs.add(Math.floor(Bs() * Ys));
            for (var rs = Ms(Ys, xs).value, Es = [], qs = !0, Ns = 0; Ns < rs.length; Ns++) {
              var Ks = qs ? rs[Ns] + (Ns + 1 < rs.length ? rs[Ns + 1] / xs : 0) : xs,
                ws = Fs(Bs() * Ks);
              Es.push(ws), ws < rs[Ns] && (qs = !1)
            }
            return Gs.add(Xs.NE(Es, xs, !1))
          }, Xs.NE = function(ss, ds, xs) {
            return ns(ss.map(Ds), Ds(ds || 10), xs)
          }, Xs
        }();
        ss.hasOwnProperty("exports") && (ss.exports = ds)
      }(Cd)), Cd.exports),
      zd = Gs(Ad);

    function ld(ss, ds, xs) {
      let fs = 0;
      for (let Bs = 0; Bs < xs; Bs++) {
        const xs = ss[ds + Bs];
        if (void 0 === xs) break;
        fs += xs * 16 ** Bs
      }
      return fs
    }

    function od(ss) {
      const ds = [];
      for (let xs = 0; xs < ss.length; xs++) {
        let fs = Number(ss[xs]);
        for (let ss = 0; fs || ss < ds.length; ss++) fs += 10 * (ds[ss] || 0), ds[ss] = fs % 16, fs = (fs - ds[ss]) / 16
      }
      return ds
    }
    class md {
      static fromString(ss) {
        return new md(function(ss) {
          const ds = od(ss),
            xs = Array(4);
          for (let fs = 0; fs < 4; fs++) xs[3 - fs] = ld(ds, 4 * fs, 4);
          return xs
        }(ss), ss)
      }
      static fromBit(ss) {
        const ds = Array(4),
          xs = Math.floor(ss / 16);
        for (let fs = 0; fs < 4; fs++) ds[3 - fs] = fs === xs ? 1 << ss - 16 * xs : 0;
        return new md(ds)
      }
      constructor(ss, ds) {
        this.parts = ss, this.str = ds
      }
      and(ss) {
        let {
          parts: ds
        } = ss;
        return new md(this.parts.map(((ss, xs) => ss & ds[xs])))
      }
      or(ss) {
        let {
          parts: ds
        } = ss;
        return new md(this.parts.map(((ss, xs) => ss | ds[xs])))
      }
      xor(ss) {
        let {
          parts: ds
        } = ss;
        return new md(this.parts.map(((ss, xs) => ss ^ ds[xs])))
      }
      not() {
        return new md(this.parts.map((ss => ~ss)))
      }
      equals(ss) {
        let {
          parts: ds
        } = ss;
        return this.parts.every(((ss, xs) => ss === ds[xs]))
      }
      toString() {
        if (null != this.str) return this.str;
        const ss = new Array(16);
        return this.parts.forEach(((ds, xs) => {
          const fs = od(ds.toString());
          for (let Bs = 0; Bs < 4; Bs++) ss[Bs + 4 * xs] = fs[3 - Bs] || 0
        })), this.str = zd.NE(ss, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const Id = function() {
      try {
        return BigInt, !0
      } catch (ss) {
        return !1
      }
    }();
    Id && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const Qd = {},
      kd = Id ? function(ss) {
        return BigInt(ss)
      } : function(ss) {
        return ss instanceof md ? ss : ("number" === typeof ss && (ss = ss.toString()), null != Qd[ss] || (Qd[ss] = md.fromString(ss)), Qd[ss])
      },
      Pd = kd(0),
      nd = Id ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Pd) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pd)
      } : function() {
        let ss = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pd;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Pd).and(ss)
      },
      Md = Id ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Pd) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pd)
      } : function() {
        let ss = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pd;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Pd).or(ss)
      },
      td = Id ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Pd) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pd)
      } : function() {
        let ss = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pd;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Pd).xor(ss)
      },
      hd = Id ? function(ss, ds) {
        return ss === ds
      } : function(ss, ds) {
        return null == ss || null == ds ? ss == ds : ss.equals(ds)
      };
    var Dd, sx, jx, dx, xx = {
      combine: function() {
        let ss = arguments.length <= 0 ? void 0 : arguments[0];
        for (let ds = 1; ds < arguments.length; ds++) ss = Md(ss, ds < 0 || arguments.length <= ds ? void 0 : arguments[ds]);
        return ss
      },
      add: function(ss, ds) {
        return ds === Pd ? ss : Md(ss, ds)
      },
      remove: function(ss, ds) {
        return ds === Pd ? ss : td(ss, nd(ss, ds))
      },
      filter: nd,
      invert: Id ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Pd)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Pd).not()
      },
      has: function(ss, ds) {
        return hd(nd(ss, ds), ds)
      },
      hasAny: function(ss, ds) {
        return !hd(nd(ss, ds), Pd)
      },
      equals: hd,
      deserialize: kd,
      getFlag: Id ? function(ss) {
        return BigInt(1) << BigInt(ss)
      } : function(ss) {
        return md.fromBit(ss)
      }
    };
    ! function(ss) {
      ss[ss.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", ss[ss.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", ss[ss.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", ss[ss.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", ss[ss.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", ss[ss.RATELIMITED = 4002] = "RATELIMITED", ss[ss.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", ss[ss.INVALID_VERSION = 4004] = "INVALID_VERSION", ss[ss.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(Dd || (Dd = {})),
    function(ss) {
      ss[ss.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", ss[ss.INVALID_COMMAND = 4002] = "INVALID_COMMAND", ss[ss.INVALID_GUILD = 4003] = "INVALID_GUILD", ss[ss.INVALID_EVENT = 4004] = "INVALID_EVENT", ss[ss.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", ss[ss.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", ss[ss.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", ss[ss.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", ss[ss.INVALID_TOKEN = 4009] = "INVALID_TOKEN", ss[ss.INVALID_USER = 4010] = "INVALID_USER"
    }(sx || (sx = {})),
    function(ss) {
      ss.LANDSCAPE = "landscape", ss.PORTRAIT = "portrait"
    }(jx || (jx = {})),
    function(ss) {
      ss.MOBILE = "mobile", ss.DESKTOP = "desktop"
    }(dx || (dx = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: xx.getFlag(0),
      KICK_MEMBERS: xx.getFlag(1),
      BAN_MEMBERS: xx.getFlag(2),
      ADMINISTRATOR: xx.getFlag(3),
      MANAGE_CHANNELS: xx.getFlag(4),
      MANAGE_GUILD: xx.getFlag(5),
      ADD_REACTIONS: xx.getFlag(6),
      VIEW_AUDIT_LOG: xx.getFlag(7),
      PRIORITY_SPEAKER: xx.getFlag(8),
      STREAM: xx.getFlag(9),
      VIEW_CHANNEL: xx.getFlag(10),
      SEND_MESSAGES: xx.getFlag(11),
      SEND_TTS_MESSAGES: xx.getFlag(12),
      MANAGE_MESSAGES: xx.getFlag(13),
      EMBED_LINKS: xx.getFlag(14),
      ATTACH_FILES: xx.getFlag(15),
      READ_MESSAGE_HISTORY: xx.getFlag(16),
      MENTION_EVERYONE: xx.getFlag(17),
      USE_EXTERNAL_EMOJIS: xx.getFlag(18),
      VIEW_GUILD_INSIGHTS: xx.getFlag(19),
      CONNECT: xx.getFlag(20),
      SPEAK: xx.getFlag(21),
      MUTE_MEMBERS: xx.getFlag(22),
      DEAFEN_MEMBERS: xx.getFlag(23),
      MOVE_MEMBERS: xx.getFlag(24),
      USE_VAD: xx.getFlag(25),
      CHANGE_NICKNAME: xx.getFlag(26),
      MANAGE_NICKNAMES: xx.getFlag(27),
      MANAGE_ROLES: xx.getFlag(28),
      MANAGE_WEBHOOKS: xx.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: xx.getFlag(30),
      USE_APPLICATION_COMMANDS: xx.getFlag(31),
      REQUEST_TO_SPEAK: xx.getFlag(32),
      MANAGE_EVENTS: xx.getFlag(33),
      MANAGE_THREADS: xx.getFlag(34),
      CREATE_PUBLIC_THREADS: xx.getFlag(35),
      CREATE_PRIVATE_THREADS: xx.getFlag(36),
      USE_EXTERNAL_STICKERS: xx.getFlag(37),
      SEND_MESSAGES_IN_THREADS: xx.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: xx.getFlag(39),
      MODERATE_MEMBERS: xx.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: xx.getFlag(41),
      USE_SOUNDBOARD: xx.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: xx.getFlag(43),
      CREATE_EVENTS: xx.getFlag(44),
      USE_EXTERNAL_SOUNDS: xx.getFlag(45),
      SEND_VOICE_MESSAGES: xx.getFlag(46),
      SEND_POLLS: xx.getFlag(49),
      USE_EXTERNAL_APPS: xx.getFlag(50)
    });

    function fx(ss) {
      return Hd((ds => {
        var xs;
        const [fs] = null !== (xs = Object.entries(ss).find((ss => {
          let [, xs] = ss;
          return xs === ds
        }))) && void 0 !== xs ? xs : [];
        return null != ds && void 0 === fs ? ss.UNHANDLED : ds
      }), tj().or(hj()))
    }

    function Jx(ss) {
      const ds = Pj().transform((ds => {
        const xs = ss.safeParse(ds);
        return xs.success ? xs.data : ss._def.defaultValue()
      }));
      return ds.overlayType = ss, ds
    }
    const Bx = Zd.object({
        image_url: Zd.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      Gx = Zd.object({
        mediaUrl: Zd.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      Yx = Zd.object({
        access_token: Zd.union([Zd.string(), Zd.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      Xx = Zd.object({
        access_token: Zd.string(),
        user: Zd.object({
          username: Zd.string(),
          discriminator: Zd.string(),
          id: Zd.string(),
          avatar: Zd.union([Zd.string(), Zd.null()]).optional(),
          public_flags: Zd.number(),
          global_name: Zd.union([Zd.string(), Zd.null()]).optional()
        }),
        scopes: Zd.array(Jx(Zd.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(Zd.literal(-1)).default(-1))),
        expires: Zd.string(),
        application: Zd.object({
          description: Zd.string(),
          icon: Zd.union([Zd.string(), Zd.null()]).optional(),
          id: Zd.string(),
          rpc_origins: Zd.array(Zd.string()).optional(),
          name: Zd.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      rx = Zd.object({
        participants: Zd.array(Zd.object({
          id: Zd.string(),
          username: Zd.string(),
          global_name: Zd.union([Zd.string(), Zd.null()]).optional(),
          discriminator: Zd.string(),
          avatar: Zd.union([Zd.string(), Zd.null()]).optional(),
          flags: Zd.number(),
          bot: Zd.boolean(),
          avatar_decoration_data: Zd.union([Zd.object({
            asset: Zd.union([Zd.string(), Zd.null()]).optional(),
            skuId: Zd.string().optional(),
            expiresAt: Zd.number().optional()
          }), Zd.null()]).optional(),
          premium_type: Zd.union([Zd.number(), Zd.null()]).optional(),
          nickname: Zd.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      Ex = Zd.object({
        command: Zd.string(),
        options: Zd.array(Zd.object({
          name: Zd.string(),
          value: Zd.string()
        })).optional(),
        content: Zd.string().max(2e3).optional(),
        require_launch_channel: Zd.boolean().optional(),
        preview_image: Zd.object({
          height: Zd.number(),
          url: Zd.string(),
          width: Zd.number()
        }).optional(),
        components: Zd.array(Zd.object({
          type: Zd.literal(1),
          components: Zd.array(Zd.object({
            type: Zd.literal(2),
            style: Zd.number().gte(1).lte(5),
            label: Zd.string().max(80).optional(),
            custom_id: Zd.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: Zd.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      qx = Zd.object({
        success: Zd.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      Nx = Zd.object({
        custom_id: Zd.string().max(64).optional(),
        message: Zd.string().max(1e3),
        link_id: Zd.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      Kx = Zd.object({
        success: Zd.boolean(),
        didCopyLink: Zd.boolean(),
        didSendMessage: Zd.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      wx = Zd.object({
        relationships: Zd.array(Zd.object({
          type: Zd.number(),
          user: Zd.object({
            id: Zd.string(),
            username: Zd.string(),
            global_name: Zd.union([Zd.string(), Zd.null()]).optional(),
            discriminator: Zd.string(),
            avatar: Zd.union([Zd.string(), Zd.null()]).optional(),
            flags: Zd.number(),
            bot: Zd.boolean(),
            avatar_decoration_data: Zd.union([Zd.object({
              asset: Zd.union([Zd.string(), Zd.null()]).optional(),
              skuId: Zd.string().optional(),
              expiresAt: Zd.number().optional()
            }), Zd.null()]).optional(),
            premium_type: Zd.union([Zd.number(), Zd.null()]).optional()
          }),
          presence: Zd.object({
            status: Zd.string(),
            activity: Zd.union([Zd.object({
              session_id: Zd.string().optional(),
              type: Zd.number().optional(),
              name: Zd.string(),
              url: Zd.union([Zd.string(), Zd.null()]).optional(),
              application_id: Zd.string().optional(),
              status_display_type: Zd.number().optional(),
              state: Zd.string().optional(),
              state_url: Zd.string().optional(),
              details: Zd.string().optional(),
              details_url: Zd.string().optional(),
              emoji: Zd.union([Zd.object({
                name: Zd.string(),
                id: Zd.union([Zd.string(), Zd.null()]).optional(),
                animated: Zd.union([Zd.boolean(), Zd.null()]).optional()
              }), Zd.null()]).optional(),
              assets: Zd.object({
                large_image: Zd.string().optional(),
                large_text: Zd.string().optional(),
                large_url: Zd.string().optional(),
                small_image: Zd.string().optional(),
                small_text: Zd.string().optional(),
                small_url: Zd.string().optional()
              }).optional(),
              timestamps: Zd.object({
                start: Zd.number().optional(),
                end: Zd.number().optional()
              }).optional(),
              party: Zd.object({
                id: Zd.string().optional(),
                size: Zd.array(Zd.number()).min(2).max(2).optional(),
                privacy: Zd.number().optional()
              }).optional(),
              secrets: Zd.object({
                match: Zd.string().optional(),
                join: Zd.string().optional()
              }).optional(),
              sync_id: Zd.string().optional(),
              created_at: Zd.number().optional(),
              instance: Zd.boolean().optional(),
              flags: Zd.number().optional(),
              metadata: Zd.object({}).optional(),
              platform: Zd.string().optional(),
              supported_platforms: Zd.array(Zd.string()).optional(),
              buttons: Zd.array(Zd.string()).optional(),
              hangStatus: Zd.string().optional()
            }), Zd.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      Lx = Zd.object({
        user_id: Zd.string(),
        content: Zd.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      Vx = Zd.object({
        id: Zd.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      Fx = Zd.union([Zd.object({
        id: Zd.string(),
        username: Zd.string(),
        global_name: Zd.union([Zd.string(), Zd.null()]).optional(),
        discriminator: Zd.string(),
        avatar: Zd.union([Zd.string(), Zd.null()]).optional(),
        flags: Zd.number(),
        bot: Zd.boolean(),
        avatar_decoration_data: Zd.union([Zd.object({
          asset: Zd.union([Zd.string(), Zd.null()]).optional(),
          skuId: Zd.string().optional(),
          expiresAt: Zd.number().optional()
        }), Zd.null()]).optional(),
        premium_type: Zd.union([Zd.number(), Zd.null()]).optional()
      }), Zd.null()]),
      ix = Zd.object({
        quest_id: Zd.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      Ox = Zd.object({
        quest_id: Zd.string(),
        is_enrolled: Zd.boolean(),
        enrolled_at: Zd.union([Zd.string(), Zd.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      px = Zd.object({
        quest_id: Zd.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      ux = Zd.object({
        success: Zd.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      gx = Zd.object({
        quest_id: Zd.string(),
        enrolled_at: Zd.union([Zd.string(), Zd.null()]).optional(),
        completed_at: Zd.union([Zd.string(), Zd.null()]).optional(),
        external_cta_url: Zd.string()
      }).describe('Response for "GET_QUEST" Command'),
      ex = Zd.object({
        ticket: Zd.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var Rx;
    ! function(ss) {
      ss.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", ss.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", ss.AUTHENTICATE = "AUTHENTICATE", ss.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", ss.SHARE_INTERACTION = "SHARE_INTERACTION", ss.SHARE_LINK = "SHARE_LINK", ss.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", ss.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", ss.GET_USER = "GET_USER", ss.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", ss.QUEST_START_TIMER = "QUEST_START_TIMER", ss.GET_QUEST = "GET_QUEST", ss.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(Rx || (Rx = {}));
    const Sx = Zd.object({}).optional().nullable(),
      bx = Zd.void(),
      Wx = {
        [Rx.INITIATE_IMAGE_UPLOAD]: {
          request: bx,
          response: Bx
        },
        [Rx.OPEN_SHARE_MOMENT_DIALOG]: {
          request: Gx,
          response: Sx
        },
        [Rx.AUTHENTICATE]: {
          request: Yx,
          response: Xx
        },
        [Rx.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: bx,
          response: rx
        },
        [Rx.SHARE_INTERACTION]: {
          request: Ex,
          response: qx
        },
        [Rx.SHARE_LINK]: {
          request: Nx,
          response: Kx
        },
        [Rx.GET_RELATIONSHIPS]: {
          request: bx,
          response: wx
        },
        [Rx.INVITE_USER_EMBEDDED]: {
          request: Lx,
          response: Sx
        },
        [Rx.GET_USER]: {
          request: Vx,
          response: Fx
        },
        [Rx.GET_QUEST_ENROLLMENT_STATUS]: {
          request: ix,
          response: Ox
        },
        [Rx.QUEST_START_TIMER]: {
          request: px,
          response: ux
        },
        [Rx.GET_QUEST]: {
          request: bx,
          response: gx
        },
        [Rx.REQUEST_PROXY_TICKET_REFRESH]: {
          request: bx,
          response: ex
        }
      },
      cx = "DISPATCH";
    var Hx;
    ! function(ss) {
      ss.AUTHORIZE = "AUTHORIZE", ss.GET_GUILDS = "GET_GUILDS", ss.GET_GUILD = "GET_GUILD", ss.GET_CHANNEL = "GET_CHANNEL", ss.GET_CHANNELS = "GET_CHANNELS", ss.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", ss.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", ss.SUBSCRIBE = "SUBSCRIBE", ss.UNSUBSCRIBE = "UNSUBSCRIBE", ss.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", ss.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", ss.SET_ACTIVITY = "SET_ACTIVITY", ss.GET_SKUS = "GET_SKUS", ss.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", ss.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", ss.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", ss.START_PURCHASE = "START_PURCHASE", ss.SET_CONFIG = "SET_CONFIG", ss.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", ss.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", ss.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", ss.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", ss.CAPTURE_LOG = "CAPTURE_LOG", ss.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", ss.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", ss.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", ss.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", ss.AUTHENTICATE = "AUTHENTICATE", ss.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", ss.GET_QUEST = "GET_QUEST", ss.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", ss.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", ss.GET_USER = "GET_USER", ss.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", ss.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", ss.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", ss.QUEST_START_TIMER = "QUEST_START_TIMER", ss.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", ss.SHARE_INTERACTION = "SHARE_INTERACTION", ss.SHARE_LINK = "SHARE_LINK"
    }(Hx || (Hx = {}));
    const vx = Ed({
        cmd: tj(),
        data: Gd(),
        evt: Jd(),
        nonce: tj()
      }).passthrough(),
      Ux = (fx(Object.assign(Object.assign({}, Xx.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), wx.shape.relationships.element),
      Tx = Ed({
        id: tj(),
        username: tj(),
        discriminator: tj(),
        global_name: tj().optional().nullable(),
        avatar: tj().optional().nullable(),
        avatar_decoration_data: Ed({
          asset: tj(),
          sku_id: tj().optional()
        }).nullable(),
        bot: jd(),
        flags: hj().optional().nullable(),
        premium_type: hj().optional().nullable()
      }),
      yx = Ed({
        user: Tx,
        nick: tj().optional().nullable(),
        roles: rd(tj()),
        joined_at: tj(),
        deaf: jd(),
        mute: jd()
      }),
      Zx = Ed({
        user_id: tj(),
        nick: tj().optional().nullable(),
        guild_id: tj(),
        avatar: tj().optional().nullable(),
        avatar_decoration_data: Ed({
          asset: tj(),
          sku_id: tj().optional().nullable()
        }).optional().nullable(),
        color_string: tj().optional().nullable()
      }),
      Cx = Ed({
        id: tj(),
        name: tj().optional().nullable(),
        roles: rd(tj()).optional().nullable(),
        user: Tx.optional().nullable(),
        require_colons: jd().optional().nullable(),
        managed: jd().optional().nullable(),
        animated: jd().optional().nullable(),
        available: jd().optional().nullable()
      }),
      Ax = Ed({
        mute: jd(),
        deaf: jd(),
        self_mute: jd(),
        self_deaf: jd(),
        suppress: jd()
      }),
      zx = Ed({
        mute: jd(),
        nick: tj(),
        user: Tx,
        voice_state: Ax,
        volume: hj()
      }),
      ax = fx({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      lx = Ed({
        name: tj(),
        type: hj(),
        url: tj().optional().nullable(),
        created_at: hj().optional().nullable(),
        timestamps: Ed({
          start: hj(),
          end: hj()
        }).partial().optional().nullable(),
        application_id: tj().optional().nullable(),
        details: tj().optional().nullable(),
        details_url: tj().url().optional().nullable(),
        state: tj().optional().nullable(),
        state_url: tj().url().optional().nullable(),
        emoji: Cx.optional().nullable(),
        party: Ed({
          id: tj().optional().nullable(),
          size: rd(hj()).optional().nullable()
        }).optional().nullable(),
        assets: Ed({
          large_image: tj().nullable(),
          large_text: tj().nullable(),
          large_url: tj().url().optional().nullable(),
          small_image: tj().nullable(),
          small_text: tj().nullable(),
          small_url: tj().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: Ed({
          join: tj(),
          match: tj()
        }).partial().optional().nullable(),
        instance: jd().optional().nullable(),
        flags: hj().optional().nullable()
      }),
      ox = Ed({
        id: tj(),
        type: fx({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: tj(),
        deny: tj()
      }),
      mx = {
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
      Ix = Ed({
        id: tj(),
        type: fx(mx),
        guild_id: tj().optional().nullable(),
        position: hj().optional().nullable(),
        permission_overwrites: rd(ox).optional().nullable(),
        name: tj().optional().nullable(),
        topic: tj().optional().nullable(),
        nsfw: jd().optional().nullable(),
        last_message_id: tj().optional().nullable(),
        bitrate: hj().optional().nullable(),
        user_limit: hj().optional().nullable(),
        rate_limit_per_user: hj().optional().nullable(),
        recipients: rd(Tx).optional().nullable(),
        icon: tj().optional().nullable(),
        owner_id: tj().optional().nullable(),
        application_id: tj().optional().nullable(),
        parent_id: tj().optional().nullable(),
        last_pin_timestamp: tj().optional().nullable()
      }),
      Qx = Ed({
        user: Tx,
        guild_id: tj(),
        status: ax,
        activities: rd(lx),
        client_status: Ed({
          desktop: ax,
          mobile: ax,
          web: ax
        }).partial()
      }),
      kx = Ed({
        id: tj(),
        name: tj(),
        color: hj(),
        hoist: jd(),
        position: hj(),
        permissions: tj(),
        managed: jd(),
        mentionable: jd()
      }),
      Px = (Ed({
        id: tj(),
        name: tj(),
        owner_id: tj(),
        icon: tj().nullable(),
        icon_hash: tj().optional().nullable(),
        splash: tj().nullable(),
        discovery_splash: tj().nullable(),
        owner: jd().optional().nullable(),
        permissions: tj().optional().nullable(),
        region: tj(),
        afk_channel_id: tj().nullable(),
        afk_timeout: hj(),
        widget_enabled: jd().optional().nullable(),
        widget_channel_id: tj().optional().nullable(),
        verification_level: hj(),
        default_message_notifications: hj(),
        explicit_content_filter: hj(),
        roles: rd(kx),
        emojis: rd(Cx),
        features: rd(tj()),
        mfa_level: hj(),
        application_id: tj().nullable(),
        system_channel_id: tj().nullable(),
        system_channel_flags: hj(),
        rules_channel_id: tj().nullable(),
        joined_at: tj().optional().nullable(),
        large: jd().optional().nullable(),
        unavailable: jd().optional().nullable(),
        member_count: hj().optional().nullable(),
        voice_states: rd(Ax).optional().nullable(),
        members: rd(yx).optional().nullable(),
        channels: rd(Ix).optional().nullable(),
        presences: rd(Qx).optional().nullable(),
        max_presences: hj().optional().nullable(),
        max_members: hj().optional().nullable(),
        vanity_url_code: tj().nullable(),
        description: tj().nullable(),
        banner: tj().nullable(),
        premium_tier: hj(),
        premium_subscription_count: hj().optional().nullable(),
        preferred_locale: tj(),
        public_updates_channel_id: tj().nullable(),
        max_video_channel_users: hj().optional().nullable(),
        approximate_member_count: hj().optional().nullable(),
        approximate_presence_count: hj().optional().nullable()
      }), Ed({
        id: tj(),
        guild_id: tj(),
        type: hj(),
        name: tj()
      })),
      nx = Ed({
        id: tj(),
        filename: tj(),
        size: hj(),
        url: tj(),
        proxy_url: tj(),
        height: hj().optional().nullable(),
        width: hj().optional().nullable()
      }),
      Mx = Ed({
        text: tj(),
        icon_url: tj().optional().nullable(),
        proxy_icon_url: tj().optional().nullable()
      }),
      tx = Ed({
        url: tj().optional().nullable(),
        proxy_url: tj().optional().nullable(),
        height: hj().optional().nullable(),
        width: hj().optional().nullable()
      }),
      hx = tx.omit({
        proxy_url: !0
      }),
      Dx = Ed({
        name: tj().optional().nullable(),
        url: tj().optional().nullable()
      }),
      sf = Ed({
        name: tj().optional().nullable(),
        url: tj().optional().nullable(),
        icon_url: tj().optional().nullable(),
        proxy_icon_url: tj().optional().nullable()
      }),
      jf = Ed({
        name: tj(),
        value: tj(),
        inline: jd()
      }),
      df = Ed({
        title: tj().optional().nullable(),
        type: tj().optional().nullable(),
        description: tj().optional().nullable(),
        url: tj().optional().nullable(),
        timestamp: tj().optional().nullable(),
        color: hj().optional().nullable(),
        footer: Mx.optional().nullable(),
        image: tx.optional().nullable(),
        thumbnail: tx.optional().nullable(),
        video: hx.optional().nullable(),
        provider: Dx.optional().nullable(),
        author: sf.optional().nullable(),
        fields: rd(jf).optional().nullable()
      }),
      xf = Ed({
        count: hj(),
        me: jd(),
        emoji: Cx
      }),
      ff = Ed({
        type: hj(),
        party_id: tj().optional().nullable()
      }),
      Jf = Ed({
        id: tj(),
        cover_image: tj().optional().nullable(),
        description: tj(),
        icon: tj().optional().nullable(),
        name: tj()
      }),
      Bf = Ed({
        message_id: tj().optional().nullable(),
        channel_id: tj().optional().nullable(),
        guild_id: tj().optional().nullable()
      }),
      Gf = Ed({
        id: tj(),
        channel_id: tj(),
        guild_id: tj().optional().nullable(),
        author: Tx.optional().nullable(),
        member: yx.optional().nullable(),
        content: tj(),
        timestamp: tj(),
        edited_timestamp: tj().optional().nullable(),
        tts: jd(),
        mention_everyone: jd(),
        mentions: rd(Tx),
        mention_roles: rd(tj()),
        mention_channels: rd(Px),
        attachments: rd(nx),
        embeds: rd(df),
        reactions: rd(xf).optional().nullable(),
        nonce: Nd([tj(), hj()]).optional().nullable(),
        pinned: jd(),
        webhook_id: tj().optional().nullable(),
        type: hj(),
        activity: ff.optional().nullable(),
        application: Jf.optional().nullable(),
        message_reference: Bf.optional().nullable(),
        flags: hj().optional().nullable(),
        stickers: rd(Gd()).optional().nullable(),
        referenced_message: Gd().optional().nullable()
      }),
      Yf = Ed({
        id: tj(),
        name: tj()
      }),
      Xf = Ed({
        type: fx({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: hj(),
        name: tj()
      }),
      rf = Ed({
        type: fx({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: jd(),
        threshold: hj(),
        shortcut: rd(Xf),
        delay: hj()
      }),
      Ef = Ed({
        device_id: tj(),
        volume: hj(),
        available_devices: rd(Yf)
      }),
      qf = (Ed({
        type: fx({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: tj(),
        vendor: Ed({
          name: tj(),
          url: tj()
        }),
        model: Ed({
          name: tj(),
          url: tj()
        }),
        related: rd(tj()),
        echo_cancellation: jd().optional().nullable(),
        noise_suppression: jd().optional().nullable(),
        automatic_gain_control: jd().optional().nullable(),
        hardware_mute: jd().optional().nullable()
      }), Ed({
        id: tj(),
        name: tj(),
        type: fx({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: Ed({
          amount: hj(),
          currency: tj()
        }),
        application_id: tj(),
        flags: hj(),
        release_date: tj().nullable()
      })),
      Nf = Ed({
        id: tj(),
        sku_id: tj(),
        application_id: tj(),
        user_id: tj(),
        gift_code_flags: hj(),
        type: fx({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: tj().optional().nullable(),
        branches: rd(tj()).optional().nullable(),
        starts_at: tj().optional().nullable(),
        ends_at: tj().optional().nullable(),
        parent_id: tj().optional().nullable(),
        consumed: jd().optional().nullable(),
        deleted: jd().optional().nullable(),
        gift_code_batch_id: tj().optional().nullable()
      }),
      Kf = (fx({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), fx({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      wf = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      Lf = (fx(wf), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      Vf = (fx(Lf), "ERROR");
    var Ff;
    ! function(ss) {
      ss.READY = "READY", ss.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", ss.SPEAKING_START = "SPEAKING_START", ss.SPEAKING_STOP = "SPEAKING_STOP", ss.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", ss.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", ss.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", ss.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", ss.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", ss.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", ss.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", ss.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", ss.ACTIVITY_JOIN = "ACTIVITY_JOIN", ss.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(Ff || (Ff = {}));
    const Of = vx.extend({
        evt: Rd(Ff),
        nonce: tj().nullable(),
        cmd: gd(cx),
        data: Ed({}).passthrough()
      }),
      pf = vx.extend({
        evt: gd(Vf),
        data: Ed({
          code: hj(),
          message: tj().optional()
        }).passthrough(),
        cmd: Rd(Hx),
        nonce: tj().nullable()
      }),
      uf = Of.extend({
        evt: tj()
      }),
      gf = Nd([Of, uf, pf]);
    const ef = {
      [Ff.READY]: {
        payload: Of.extend({
          evt: gd(Ff.READY),
          data: Ed({
            v: hj(),
            config: Ed({
              cdn_host: tj().optional(),
              api_endpoint: tj(),
              environment: tj()
            }),
            user: Ed({
              id: tj(),
              username: tj(),
              discriminator: tj(),
              avatar: tj().optional()
            }).optional()
          })
        })
      },
      [Ff.VOICE_STATE_UPDATE]: {
        payload: Of.extend({
          evt: gd(Ff.VOICE_STATE_UPDATE),
          data: zx
        }),
        subscribeArgs: Ed({
          channel_id: tj()
        })
      },
      [Ff.SPEAKING_START]: {
        payload: Of.extend({
          evt: gd(Ff.SPEAKING_START),
          data: Ed({
            lobby_id: tj().optional(),
            channel_id: tj().optional(),
            user_id: tj()
          })
        }),
        subscribeArgs: Ed({
          lobby_id: tj().nullable().optional(),
          channel_id: tj().nullable().optional()
        })
      },
      [Ff.SPEAKING_STOP]: {
        payload: Of.extend({
          evt: gd(Ff.SPEAKING_STOP),
          data: Ed({
            lobby_id: tj().optional(),
            channel_id: tj().optional(),
            user_id: tj()
          })
        }),
        subscribeArgs: Ed({
          lobby_id: tj().nullable().optional(),
          channel_id: tj().nullable().optional()
        })
      },
      [Ff.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: Of.extend({
          evt: gd(Ff.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: Ed({
            layout_mode: fx(Lf)
          })
        })
      },
      [Ff.ORIENTATION_UPDATE]: {
        payload: Of.extend({
          evt: gd(Ff.ORIENTATION_UPDATE),
          data: Ed({
            screen_orientation: fx(wf),
            orientation: Rd(jx)
          })
        })
      },
      [Ff.CURRENT_USER_UPDATE]: {
        payload: Of.extend({
          evt: gd(Ff.CURRENT_USER_UPDATE),
          data: Tx
        })
      },
      [Ff.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: Of.extend({
          evt: gd(Ff.CURRENT_GUILD_MEMBER_UPDATE),
          data: Zx
        }),
        subscribeArgs: Ed({
          guild_id: tj()
        })
      },
      [Ff.ENTITLEMENT_CREATE]: {
        payload: Of.extend({
          evt: gd(Ff.ENTITLEMENT_CREATE),
          data: Ed({
            entitlement: Nf
          })
        })
      },
      [Ff.THERMAL_STATE_UPDATE]: {
        payload: Of.extend({
          evt: gd(Ff.THERMAL_STATE_UPDATE),
          data: Ed({
            thermal_state: Kf
          })
        })
      },
      [Ff.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: Of.extend({
          evt: gd(Ff.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: Ed({
            participants: rx.shape.participants
          })
        })
      },
      [Ff.RELATIONSHIP_UPDATE]: {
        payload: Of.extend({
          evt: gd(Ff.RELATIONSHIP_UPDATE),
          data: Ux
        })
      },
      [Ff.ACTIVITY_JOIN]: {
        payload: Of.extend({
          evt: gd(Ff.ACTIVITY_JOIN),
          data: Ed({
            applicationId: tj(),
            secret: tj()
          })
        })
      },
      [Ff.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: Of.extend({
          evt: gd(Ff.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: Ed({
            quest_id: tj(),
            is_enrolled: jd(),
            enrolled_at: tj().date()
          })
        })
      }
    };
    const Rf = Ed({}).nullable(),
      Sf = Ed({
        code: tj()
      }),
      bf = Ed({
        guilds: rd(Ed({
          id: tj(),
          name: tj()
        }))
      }),
      Wf = Ed({
        id: tj(),
        name: tj(),
        icon_url: tj().optional(),
        members: rd(yx)
      }),
      Hf = Ed({
        id: tj(),
        type: fx(mx),
        guild_id: tj().optional().nullable(),
        name: tj().optional().nullable(),
        topic: tj().optional().nullable(),
        bitrate: hj().optional().nullable(),
        user_limit: hj().optional().nullable(),
        position: hj().optional().nullable(),
        voice_states: rd(zx),
        messages: rd(Gf)
      }),
      vf = Ed({
        channels: rd(Ix)
      }),
      Uf = (Hf.nullable(), Hf.nullable()),
      Tf = Hf.nullable(),
      yf = (Ed({
        input: Ef,
        output: Ef,
        mode: rf,
        automatic_gain_control: jd(),
        echo_cancellation: jd(),
        noise_suppression: jd(),
        qos: jd(),
        silence_warning: jd(),
        deaf: jd(),
        mute: jd()
      }), Ed({
        evt: tj()
      })),
      Zf = Ed({
        shortcut: Xf
      }),
      Cf = lx,
      Af = Ed({
        skus: rd(qf)
      }),
      zf = Ed({
        entitlements: rd(Nf)
      }),
      af = rd(Nf).nullable(),
      lf = Ed({
        use_interactive_pip: jd()
      }),
      of = Ed({
        locale: tj()
      }),
      mf = Ed({
        enabled: jd()
      }),
      If = Ed({
        permissions: sd().or(tj())
      }),
      Qf = Jx(Ed({
        opened: jd().or(Jd())
      }).default({
        opened: null
      })),
      kf = Ed({
        iosKeyboardResizesView: Wd(jd())
      }),
      Pf = vx.extend({
        cmd: Rd(Hx),
        evt: Jd()
      });

    function nf(ss) {
      let {
        cmd: ds,
        data: xs
      } = ss;
      switch (ds) {
        case Hx.AUTHORIZE:
          return Sf.parse(xs);
        case Hx.CAPTURE_SHORTCUT:
          return Zf.parse(xs);
        case Hx.ENCOURAGE_HW_ACCELERATION:
          return mf.parse(xs);
        case Hx.GET_CHANNEL:
          return Hf.parse(xs);
        case Hx.GET_CHANNELS:
          return vf.parse(xs);
        case Hx.GET_CHANNEL_PERMISSIONS:
          return If.parse(xs);
        case Hx.GET_GUILD:
          return Wf.parse(xs);
        case Hx.GET_GUILDS:
          return bf.parse(xs);
        case Hx.GET_PLATFORM_BEHAVIORS:
          return kf.parse(xs);
        case Hx.GET_CHANNEL:
          return Hf.parse(xs);
        case Hx.SELECT_TEXT_CHANNEL:
          return Tf.parse(xs);
        case Hx.SELECT_VOICE_CHANNEL:
          return Uf.parse(xs);
        case Hx.SET_ACTIVITY:
          return Cf.parse(xs);
        case Hx.GET_SKUS_EMBEDDED:
          return Af.parse(xs);
        case Hx.GET_ENTITLEMENTS_EMBEDDED:
          return zf.parse(xs);
        case Hx.SET_CONFIG:
          return lf.parse(xs);
        case Hx.START_PURCHASE:
          return af.parse(xs);
        case Hx.SUBSCRIBE:
        case Hx.UNSUBSCRIBE:
          return yf.parse(xs);
        case Hx.USER_SETTINGS_GET_LOCALE:
          return of.parse(xs);
        case Hx.OPEN_EXTERNAL_LINK:
          return Qf.parse(xs);
        case Hx.SET_ORIENTATION_LOCK_STATE:
        case Hx.SET_CERTIFIED_DEVICES:
        case Hx.SEND_ANALYTICS_EVENT:
        case Hx.OPEN_INVITE_DIALOG:
        case Hx.CAPTURE_LOG:
        case Hx.GET_SKUS:
        case Hx.GET_ENTITLEMENTS:
          return Rf.parse(xs);
        case Hx.AUTHENTICATE:
        case Hx.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case Hx.GET_QUEST:
        case Hx.GET_QUEST_ENROLLMENT_STATUS:
        case Hx.GET_RELATIONSHIPS:
        case Hx.GET_USER:
        case Hx.INITIATE_IMAGE_UPLOAD:
        case Hx.INVITE_USER_EMBEDDED:
        case Hx.OPEN_SHARE_MOMENT_DIALOG:
        case Hx.QUEST_START_TIMER:
        case Hx.REQUEST_PROXY_TICKET_REFRESH:
        case Hx.SHARE_INTERACTION:
        case Hx.SHARE_LINK:
          const {
            response: ss
          } = Wx[ds];
          return ss.parse(xs);
        default:
          ! function(ss, ds) {
            throw ds
          }(0, new Error(`Unrecognized command ${ds}`))
      }
    }
    Ed({
      frame_id: tj(),
      platform: Rd(dx).optional().nullable()
    }), Ed({
      v: gd(1),
      encoding: gd("json").optional(),
      client_id: tj(),
      frame_id: tj()
    });
    const Mf = Ed({
        code: hj(),
        message: tj().optional()
      }),
      tf = Ed({
        evt: tj().nullable(),
        nonce: tj().nullable(),
        data: Gd().nullable(),
        cmd: tj()
      }).passthrough();

    function hf(ss) {
      const ds = tf.parse(ss);
      return null != ds.evt ? ds.evt === Vf ? pf.parse(ds) : function(ss) {
        const ds = ss.evt;
        if (!(ds in Ff)) throw new Error(`Unrecognized event type ${ss.evt}`);
        return ef[ds].payload.parse(ss)
      }(gf.parse(ds)) : function(ss) {
        return Object.assign(Object.assign({}, ss), {
          data: nf(ss)
        })
      }(Pf.passthrough().parse(ds))
    }

    function Df(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const Bs = vx.extend({
        cmd: gd(ds),
        data: xs
      });
      return async xs => {
        const Gs = await ss({
          cmd: ds,
          args: xs,
          transfer: fs(xs)
        });
        return Bs.parse(Gs).data
      }
    }

    function sJ(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const xs = Wx[ss].response,
        fs = vx.extend({
          cmd: gd(ss),
          data: xs
        });
      return xs => async Bs => {
        const Gs = await xs({
          cmd: ss,
          args: Bs,
          transfer: ds(Bs)
        });
        return fs.parse(Gs).data
      }
    }
    const jJ = ss => Df(ss, Hx.AUTHORIZE, Sf),
      dJ = ss => Df(ss, Hx.CAPTURE_LOG, Rf),
      xJ = ss => Df(ss, Hx.ENCOURAGE_HW_ACCELERATION, mf),
      fJ = ss => Df(ss, Hx.GET_CHANNEL, Hf),
      JJ = ss => Df(ss, Hx.GET_ENTITLEMENTS_EMBEDDED, zf),
      BJ = ss => Df(ss, Hx.GET_SKUS_EMBEDDED, Af),
      GJ = ss => Df(ss, Hx.GET_CHANNEL_PERMISSIONS, If),
      YJ = ss => Df(ss, Hx.GET_PLATFORM_BEHAVIORS, kf),
      XJ = ss => Df(ss, Hx.OPEN_EXTERNAL_LINK, Qf),
      rJ = ss => Df(ss, Hx.OPEN_INVITE_DIALOG, Rf);
    lx.RN({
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
      type: lx.shape.type.optional(),
      instance: lx.shape.instance.optional()
    }).nullable();
    const EJ = ss => Df(ss, Hx.SET_ACTIVITY, Cf),
      qJ = ss => Df(ss, Hx.SET_CONFIG, lf);
    const NJ = ss => ({
        lock_state: ss.lock_state,
        picture_in_picture_lock_state: ss.picture_in_picture_lock_state
      }),
      KJ = ss => function(ss) {
        let {
          sendCommand: ds,
          cmd: xs,
          response: fs,
          fallbackTransform: Bs,
          transferTransform: Gs = () => {}
        } = ss;
        const Ys = vx.extend({
          cmd: gd(xs),
          data: fs
        });
        return async ss => {
          try {
            const fs = await ds({
              cmd: xs,
              args: ss,
              transfer: Gs(ss)
            });
            return Ys.parse(fs).data
          } catch (fs) {
            if (fs.code === sx.INVALID_PAYLOAD) {
              const fs = Bs(ss),
                Xs = await ds({
                  cmd: xs,
                  args: fs,
                  transfer: Gs(fs)
                });
              return Ys.parse(Xs).data
            }
            throw fs
          }
        }
      }({
        sendCommand: ss,
        cmd: Hx.SET_ORIENTATION_LOCK_STATE,
        response: Rf,
        fallbackTransform: NJ
      }),
      wJ = ss => Df(ss, Hx.START_PURCHASE, af),
      LJ = ss => Df(ss, Hx.USER_SETTINGS_GET_LOCALE, of),
      VJ = sJ(Rx.AUTHENTICATE),
      FJ = sJ(Rx.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      iJ = sJ(Rx.GET_QUEST),
      OJ = sJ(Rx.GET_QUEST_ENROLLMENT_STATUS),
      pJ = sJ(Rx.GET_RELATIONSHIPS),
      uJ = sJ(Rx.GET_USER),
      gJ = sJ(Rx.INITIATE_IMAGE_UPLOAD),
      eJ = sJ(Rx.INVITE_USER_EMBEDDED),
      RJ = sJ(Rx.OPEN_SHARE_MOMENT_DIALOG),
      SJ = sJ(Rx.QUEST_START_TIMER),
      bJ = sJ(Rx.REQUEST_PROXY_TICKET_REFRESH),
      WJ = sJ(Rx.SHARE_INTERACTION),
      cJ = sJ(Rx.SHARE_LINK);
    class HJ extends Error {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(ds), this.code = ss, this.message = ds, this.name = "Discord SDK Error"
      }
    }
    const vJ = ["log", "warn", "debug", "info", "error"];
    var UJ = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let TJ;
    const yJ = new Uint8Array(16);
    const ZJ = [];
    for (let pB = 0; pB < 256; ++pB) ZJ.push((pB + 256).toString(16).slice(1));

    function CJ(ss, ds, xs) {
      if (UJ.randomUUID && !ds && !ss) return UJ.randomUUID();
      const fs = (ss = ss || {}).random ?? ss.rng?.() ?? function() {
        if (!TJ) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          TJ = crypto.getRandomValues.bind(crypto)
        }
        return TJ(yJ)
      }();
      if (fs.length < 16) throw new Error("Random bytes length must be >= 16");
      return fs[6] = 15 & fs[6] | 64, fs[8] = 63 & fs[8] | 128,
        function(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (ZJ[ss[ds + 0]] + ZJ[ss[ds + 1]] + ZJ[ss[ds + 2]] + ZJ[ss[ds + 3]] + "-" + ZJ[ss[ds + 4]] + ZJ[ss[ds + 5]] + "-" + ZJ[ss[ds + 6]] + ZJ[ss[ds + 7]] + "-" + ZJ[ss[ds + 8]] + ZJ[ss[ds + 9]] + "-" + ZJ[ss[ds + 10]] + ZJ[ss[ds + 11]] + ZJ[ss[ds + 12]] + ZJ[ss[ds + 13]] + ZJ[ss[ds + 14]] + ZJ[ss[ds + 15]]).toLowerCase()
        }(fs)
    }
    var AJ;
    ! function(ss) {
      ss[ss.HANDSHAKE = 0] = "HANDSHAKE", ss[ss.FRAME = 1] = "FRAME", ss[ss.CLOSE = 2] = "CLOSE", ss[ss.HELLO = 3] = "HELLO"
    }(AJ || (AJ = {}));
    const zJ = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class aJ {
      getTransfer(ss) {
        var ds;
        switch (ss.cmd) {
          case Hx.SUBSCRIBE:
          case Hx.UNSUBSCRIBE:
            return;
          default:
            return null !== (ds = ss.transfer) && void 0 !== ds ? ds : void 0
        }
      }
      constructor(ss, ds) {
        var xs;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new Ns, this.pendingCommands = new Map, this.sendCommand = ss => {
            var ds;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const xs = CJ();
            null === (ds = this.source) || void 0 === ds || ds.postMessage([AJ.FRAME, Object.assign(Object.assign({}, ss), {
              nonce: xs
            })], this.sourceOrigin, this.getTransfer(ss));
            return new Promise(((ss, ds) => {
              this.pendingCommands.set(xs, {
                resolve: ss,
                reject: ds
              })
            }))
          }, this.commands = (xs = this.sendCommand, {
            authorize: jJ(xs),
            captureLog: dJ(xs),
            encourageHardwareAcceleration: xJ(xs),
            getChannel: fJ(xs),
            getChannelPermissions: GJ(xs),
            getEntitlements: JJ(xs),
            getPlatformBehaviors: YJ(xs),
            getSkus: BJ(xs),
            openExternalLink: XJ(xs),
            openInviteDialog: rJ(xs),
            setActivity: EJ(xs),
            setConfig: qJ(xs),
            setOrientationLockState: KJ(xs),
            startPurchase: wJ(xs),
            userSettingsGetLocale: LJ(xs),
            getInstanceConnectedParticipants: FJ(xs),
            authenticate: VJ(xs),
            getActivityInstanceConnectedParticipants: FJ(xs),
            getQuest: iJ(xs),
            getQuestEnrollmentStatus: OJ(xs),
            getRelationships: pJ(xs),
            getUser: uJ(xs),
            initiateImageUpload: gJ(xs),
            inviteUserEmbedded: eJ(xs),
            openShareMomentDialog: RJ(xs),
            questStartTimer: SJ(xs),
            requestProxyTicketRefresh: bJ(xs),
            shareInteraction: WJ(xs),
            shareLink: cJ(xs)
          }), this.handleMessage = ss => {
            if (!zJ.has(ss.origin)) return;
            const ds = ss.data;
            if (!Array.isArray(ds)) return;
            const [xs, fs] = ds;
            switch (xs) {
              case AJ.HELLO:
                return;
              case AJ.CLOSE:
                return this.handleClose(fs);
              case AJ.HANDSHAKE:
                return this.handleHandshake();
              case AJ.FRAME:
                return this.handleFrame(fs);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = ss, this.configuration = null !== ds && void 0 !== ds ? ds : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = dx.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const fs = new URLSearchParams(this._getSearch()),
          Bs = fs.get("frame_id");
        if (!Bs) throw new Error("frame_id query param is not defined");
        this.frameId = Bs;
        const Gs = fs.get("instance_id");
        if (!Gs) throw new Error("instance_id query param is not defined");
        this.instanceId = Gs;
        const Ys = fs.get("platform");
        if (!Ys) throw new Error("platform query param is not defined");
        if (Ys !== dx.DESKTOP && Ys !== dx.MOBILE) throw new Error(`Invalid query param "platform" of "${Ys}". Valid values are "${dx.DESKTOP}" or "${dx.MOBILE}"`);
        this.platform = Ys, this.customId = fs.get("custom_id"), this.referrerId = fs.get("referrer_id"), this.guildId = fs.get("guild_id"), this.channelId = fs.get("channel_id"), this.locationId = fs.get("location_id"), this.mobileAppVersion = fs.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var ss;
          return [null !== (ss = window.parent.opener) && void 0 !== ss ? ss : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(ss, ds) {
        var xs;
        window.removeEventListener("message", this.handleMessage);
        const fs = CJ();
        null === (xs = this.source) || void 0 === xs || xs.postMessage([AJ.CLOSE, {
          code: ss,
          message: ds,
          nonce: fs
        }], this.sourceOrigin)
      }
      async subscribe(ss, ds) {
        for (var xs = arguments.length, fs = new Array(xs > 2 ? xs - 2 : 0), Bs = 2; Bs < xs; Bs++) fs[Bs - 2] = arguments[Bs];
        const [Gs] = fs, Ys = this.eventBus.listenerCount(ss), Xs = this.eventBus.on(ss, ds);
        return Object.values(Ff).includes(ss) && ss !== Ff.READY && 0 === Ys && await this.sendCommand({
          cmd: Hx.SUBSCRIBE,
          args: Gs,
          evt: ss
        }), Xs
      }
      async unsubscribe(ss, ds) {
        for (var xs = arguments.length, fs = new Array(xs > 2 ? xs - 2 : 0), Bs = 2; Bs < xs; Bs++) fs[Bs - 2] = arguments[Bs];
        const [Gs] = fs;
        return ss !== Ff.READY && 1 === this.eventBus.listenerCount(ss) && await this.sendCommand({
          cmd: Hx.UNSUBSCRIBE,
          evt: ss,
          args: Gs
        }), this.eventBus.off(ss, ds)
      }
      async ready() {
        this.isReady || await new Promise((ss => {
          this.eventBus.once(Ff.READY, ss)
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
        const ds = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          xs = this.parseMajorMobileVersion();
        (this.platform === dx.DESKTOP || xs >= 250) && (ds.sdk_version = this.sdkVersion), null === (ss = this.source) || void 0 === ss || ss.postMessage([AJ.HANDSHAKE, ds], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(Ff.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const ss = (ss, ds) => {
          this.commands.captureLog({
            level: ss,
            message: ds
          })
        };
        vJ.forEach((ds => {
          ! function(ss, ds, xs) {
            const fs = ss[ds],
              Bs = ss;
            fs && (ss[ds] = function() {
              const ss = [].slice.call(arguments),
                Gs = "" + ss.join(" ");
              xs(ds, Gs), fs.apply(Bs, ss)
            })
          }(console, ds, ss)
        }))
      }
      handleClose(ss) {
        Mf.parse(ss)
      }
      handleHandshake() {}
      handleFrame(ss) {
        var ds, xs;
        let fs;
        try {
          fs = hf(ss)
        } catch (Bs) {
          return console.error("Failed to parse", ss), void console.error(Bs)
        }
        if ("DISPATCH" === fs.cmd) this.eventBus.emit(fs.evt, fs.data);
        else {
          if (fs.evt === Vf) {
            if (null != fs.nonce) return null === (ds = this.pendingCommands.get(fs.nonce)) || void 0 === ds || ds.reject(fs.data), void this.pendingCommands.delete(fs.nonce);
            this.eventBus.emit("error", new HJ(fs.data.code, fs.data.message))
          }
          if (null == fs.nonce) return void console.error("Missing nonce", ss);
          null === (xs = this.pendingCommands.get(fs.nonce)) || void 0 === xs || xs.resolve(fs), this.pendingCommands.delete(fs.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var lJ, oJ = 1e9,
      mJ = !0,
      IJ = "[DecimalError] ",
      QJ = IJ + "Invalid argument: ",
      kJ = IJ + "Exponent out of range: ",
      PJ = Math.floor,
      nJ = Math.pow,
      MJ = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      tJ = 1e7,
      hJ = 9007199254740991,
      DJ = PJ(1286742750677284.5),
      sB = {};

    function jB(ss, ds) {
      var xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs = ss.constructor,
        Ns = qs.precision;
      if (!ss.s || !ds.s) return ds.s || (ds = new qs(ss)), mJ ? EB(ds, Ns) : ds;
      if (rs = ss.d, Es = ds.d, Ys = ss.e, Bs = ds.e, rs = rs.slice(), Gs = Ys - Bs) {
        for (Gs < 0 ? (fs = rs, Gs = -Gs, Xs = Es.length) : (fs = Es, Bs = Ys, Xs = rs.length), Gs > (Xs = (Ys = Math.ceil(Ns / 7)) > Xs ? Ys + 1 : Xs + 1) && (Gs = Xs, fs.length = 1), fs.reverse(); Gs--;) fs.push(0);
        fs.reverse()
      }
      for ((Xs = rs.length) - (Gs = Es.length) < 0 && (Gs = Xs, fs = Es, Es = rs, rs = fs), xs = 0; Gs;) xs = (rs[--Gs] = rs[Gs] + Es[Gs] + xs) / tJ | 0, rs[Gs] %= tJ;
      for (xs && (rs.unshift(xs), ++Bs), Xs = rs.length; 0 == rs[--Xs];) rs.pop();
      return ds.d = rs, ds.e = Bs, mJ ? EB(ds, Ns) : ds
    }

    function dB(ss, ds, xs) {
      if (ss !== ~~ss || ss < ds || ss > xs) throw Error(QJ + ss)
    }

    function xB(ss) {
      var ds, xs, fs, Bs = ss.length - 1,
        Gs = "",
        Ys = ss[0];
      if (Bs > 0) {
        for (Gs += Ys, ds = 1; ds < Bs; ds++)(xs = 7 - (fs = ss[ds] + "").length) && (Gs += YB(xs)), Gs += fs;
        (xs = 7 - (fs = (Ys = ss[ds]) + "").length) && (Gs += YB(xs))
      } else if (0 === Ys) return "0";
      for (; Ys % 10 === 0;) Ys /= 10;
      return Gs + Ys
    }
    sB.absoluteValue = sB.abs = function() {
      var ss = new this.constructor(this);
      return ss.s && (ss.s = 1), ss
    }, sB.comparedTo = sB.cmp = function(ss) {
      var ds, xs, fs, Bs, Gs = this;
      if (ss = new Gs.constructor(ss), Gs.s !== ss.s) return Gs.s || -ss.s;
      if (Gs.e !== ss.e) return Gs.e > ss.e ^ Gs.s < 0 ? 1 : -1;
      for (ds = 0, xs = (fs = Gs.d.length) < (Bs = ss.d.length) ? fs : Bs; ds < xs; ++ds)
        if (Gs.d[ds] !== ss.d[ds]) return Gs.d[ds] > ss.d[ds] ^ Gs.s < 0 ? 1 : -1;
      return fs === Bs ? 0 : fs > Bs ^ Gs.s < 0 ? 1 : -1
    }, sB.decimalPlaces = sB.dp = function() {
      var ss = this,
        ds = ss.d.length - 1,
        xs = 7 * (ds - ss.e);
      if (ds = ss.d[ds])
        for (; ds % 10 == 0; ds /= 10) xs--;
      return xs < 0 ? 0 : xs
    }, sB.dividedBy = sB.div = function(ss) {
      return fB(this, new this.constructor(ss))
    }, sB.dividedToIntegerBy = sB.idiv = function(ss) {
      var ds = this.constructor;
      return EB(fB(this, new ds(ss), 0, 1), ds.precision)
    }, sB.equals = sB.eq = function(ss) {
      return !this.cmp(ss)
    }, sB.exponent = function() {
      return BB(this)
    }, sB.greaterThan = sB.gt = function(ss) {
      return this.cmp(ss) > 0
    }, sB.greaterThanOrEqualTo = sB.gte = function(ss) {
      return this.cmp(ss) >= 0
    }, sB.isInteger = sB.isint = function() {
      return this.e > this.d.length - 2
    }, sB.isNegative = sB.isneg = function() {
      return this.s < 0
    }, sB.isPositive = sB.ispos = function() {
      return this.s > 0
    }, sB.isZero = function() {
      return 0 === this.s
    }, sB.lessThan = sB.lt = function(ss) {
      return this.cmp(ss) < 0
    }, sB.lessThanOrEqualTo = sB.lte = function(ss) {
      return this.cmp(ss) < 1
    }, sB.logarithm = sB.log = function(ss) {
      var ds, xs = this,
        fs = xs.constructor,
        Bs = fs.precision,
        Gs = Bs + 5;
      if (void 0 === ss) ss = new fs(10);
      else if ((ss = new fs(ss)).s < 1 || ss.eq(lJ)) throw Error(IJ + "NaN");
      if (xs.s < 1) throw Error(IJ + (xs.s ? "NaN" : "-Infinity"));
      return xs.eq(lJ) ? new fs(0) : (mJ = !1, ds = fB(XB(xs, Gs), XB(ss, Gs), Gs), mJ = !0, EB(ds, Bs))
    }, sB.minus = sB.sub = function(ss) {
      var ds = this;
      return ss = new ds.constructor(ss), ds.s == ss.s ? qB(ds, ss) : jB(ds, (ss.s = -ss.s, ss))
    }, sB.modulo = sB.mod = function(ss) {
      var ds, xs = this,
        fs = xs.constructor,
        Bs = fs.precision;
      if (!(ss = new fs(ss)).s) throw Error(IJ + "NaN");
      return xs.s ? (mJ = !1, ds = fB(xs, ss, 0, 1).times(ss), mJ = !0, xs.minus(ds)) : EB(new fs(xs), Bs)
    }, sB.naturalExponential = sB.exp = function() {
      return JB(this)
    }, sB.naturalLogarithm = sB.ln = function() {
      return XB(this)
    }, sB.negated = sB.neg = function() {
      var ss = new this.constructor(this);
      return ss.s = -ss.s || 0, ss
    }, sB.plus = sB.add = function(ss) {
      var ds = this;
      return ss = new ds.constructor(ss), ds.s == ss.s ? jB(ds, ss) : qB(ds, (ss.s = -ss.s, ss))
    }, sB.precision = sB.sd = function(ss) {
      var ds, xs, fs, Bs = this;
      if (void 0 !== ss && ss !== !!ss && 1 !== ss && 0 !== ss) throw Error(QJ + ss);
      if (ds = BB(Bs) + 1, xs = 7 * (fs = Bs.d.length - 1) + 1, fs = Bs.d[fs]) {
        for (; fs % 10 == 0; fs /= 10) xs--;
        for (fs = Bs.d[0]; fs >= 10; fs /= 10) xs++
      }
      return ss && ds > xs ? ds : xs
    }, sB.squareRoot = sB.sqrt = function() {
      var ss, ds, xs, fs, Bs, Gs, Ys, Xs = this,
        rs = Xs.constructor;
      if (Xs.s < 1) {
        if (!Xs.s) return new rs(0);
        throw Error(IJ + "NaN")
      }
      for (ss = BB(Xs), mJ = !1, 0 == (Bs = Math.sqrt(+Xs)) || Bs == 1 / 0 ? (((ds = xB(Xs.d)).length + ss) % 2 == 0 && (ds += "0"), Bs = Math.sqrt(ds), ss = PJ((ss + 1) / 2) - (ss < 0 || ss % 2), fs = new rs(ds = Bs == 1 / 0 ? "5e" + ss : (ds = Bs.toExponential()).slice(0, ds.indexOf("e") + 1) + ss)) : fs = new rs(Bs.toString()), Bs = Ys = (xs = rs.precision) + 3;;)
        if (fs = (Gs = fs).plus(fB(Xs, Gs, Ys + 2)).times(.5), xB(Gs.d).slice(0, Ys) === (ds = xB(fs.d)).slice(0, Ys)) {
          if (ds = ds.slice(Ys - 3, Ys + 1), Bs == Ys && "4999" == ds) {
            if (EB(Gs, xs + 1, 0), Gs.times(Gs).eq(Xs)) {
              fs = Gs;
              break
            }
          } else if ("9999" != ds) break;
          Ys += 4
        } return mJ = !0, EB(fs, xs)
    }, sB.times = sB.mul = function(ss) {
      var ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs = this,
        Ns = qs.constructor,
        Ks = qs.d,
        ws = (ss = new Ns(ss)).d;
      if (!qs.s || !ss.s) return new Ns(0);
      for (ss.s *= qs.s, xs = qs.e + ss.e, (rs = Ks.length) < (Es = ws.length) && (Gs = Ks, Ks = ws, ws = Gs, Ys = rs, rs = Es, Es = Ys), Gs = [], fs = Ys = rs + Es; fs--;) Gs.push(0);
      for (fs = Es; --fs >= 0;) {
        for (ds = 0, Bs = rs + fs; Bs > fs;) Xs = Gs[Bs] + ws[fs] * Ks[Bs - fs - 1] + ds, Gs[Bs--] = Xs % tJ | 0, ds = Xs / tJ | 0;
        Gs[Bs] = (Gs[Bs] + ds) % tJ | 0
      }
      for (; !Gs[--Ys];) Gs.pop();
      return ds ? ++xs : Gs.shift(), ss.d = Gs, ss.e = xs, mJ ? EB(ss, Ns.precision) : ss
    }, sB.toDecimalPlaces = sB.todp = function(ss, ds) {
      var xs = this,
        fs = xs.constructor;
      return xs = new fs(xs), void 0 === ss ? xs : (dB(ss, 0, oJ), void 0 === ds ? ds = fs.rounding : dB(ds, 0, 8), EB(xs, ss + BB(xs) + 1, ds))
    }, sB.toExponential = function(ss, ds) {
      var xs, fs = this,
        Bs = fs.constructor;
      return void 0 === ss ? xs = NB(fs, !0) : (dB(ss, 0, oJ), void 0 === ds ? ds = Bs.rounding : dB(ds, 0, 8), xs = NB(fs = EB(new Bs(fs), ss + 1, ds), !0, ss + 1)), xs
    }, sB.toFixed = function(ss, ds) {
      var xs, fs, Bs = this,
        Gs = Bs.constructor;
      return void 0 === ss ? NB(Bs) : (dB(ss, 0, oJ), void 0 === ds ? ds = Gs.rounding : dB(ds, 0, 8), xs = NB((fs = EB(new Gs(Bs), ss + BB(Bs) + 1, ds)).abs(), !1, ss + BB(fs) + 1), Bs.isneg() && !Bs.isZero() ? "-" + xs : xs)
    }, sB.toInteger = sB.toint = function() {
      var ss = this,
        ds = ss.constructor;
      return EB(new ds(ss), BB(ss) + 1, ds.rounding)
    }, sB.toNumber = function() {
      return +this
    }, sB.toPower = sB.pow = function(ss) {
      var ds, xs, fs, Bs, Gs, Ys, Xs = this,
        rs = Xs.constructor,
        Es = +(ss = new rs(ss));
      if (!ss.s) return new rs(lJ);
      if (!(Xs = new rs(Xs)).s) {
        if (ss.s < 1) throw Error(IJ + "Infinity");
        return Xs
      }
      if (Xs.eq(lJ)) return Xs;
      if (fs = rs.precision, ss.eq(lJ)) return EB(Xs, fs);
      if (Ys = (ds = ss.e) >= (xs = ss.d.length - 1), Gs = Xs.s, Ys) {
        if ((xs = Es < 0 ? -Es : Es) <= hJ) {
          for (Bs = new rs(lJ), ds = Math.ceil(fs / 7 + 4), mJ = !1; xs % 2 && KB((Bs = Bs.times(Xs)).d, ds), 0 !== (xs = PJ(xs / 2));) KB((Xs = Xs.times(Xs)).d, ds);
          return mJ = !0, ss.s < 0 ? new rs(lJ).div(Bs) : EB(Bs, fs)
        }
      } else if (Gs < 0) throw Error(IJ + "NaN");
      return Gs = Gs < 0 && 1 & ss.d[Math.max(ds, xs)] ? -1 : 1, Xs.s = 1, mJ = !1, Bs = ss.times(XB(Xs, fs + 12)), mJ = !0, (Bs = JB(Bs)).s = Gs, Bs
    }, sB.toPrecision = function(ss, ds) {
      var xs, fs, Bs = this,
        Gs = Bs.constructor;
      return void 0 === ss ? fs = NB(Bs, (xs = BB(Bs)) <= Gs.toExpNeg || xs >= Gs.toExpPos) : (dB(ss, 1, oJ), void 0 === ds ? ds = Gs.rounding : dB(ds, 0, 8), fs = NB(Bs = EB(new Gs(Bs), ss, ds), ss <= (xs = BB(Bs)) || xs <= Gs.toExpNeg, ss)), fs
    }, sB.toSignificantDigits = sB.tosd = function(ss, ds) {
      var xs = this.constructor;
      return void 0 === ss ? (ss = xs.precision, ds = xs.rounding) : (dB(ss, 1, oJ), void 0 === ds ? ds = xs.rounding : dB(ds, 0, 8)), EB(new xs(this), ss, ds)
    }, sB.toString = sB.valueOf = sB.val = sB.toJSON = sB[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var ss = this,
        ds = BB(ss),
        xs = ss.constructor;
      return NB(ss, ds <= xs.toExpNeg || ds >= xs.toExpPos)
    };
    var fB = function() {
      function ss(ss, ds) {
        var xs, fs = 0,
          Bs = ss.length;
        for (ss = ss.slice(); Bs--;) xs = ss[Bs] * ds + fs, ss[Bs] = xs % tJ | 0, fs = xs / tJ | 0;
        return fs && ss.unshift(fs), ss
      }

      function ds(ss, ds, xs, fs) {
        var Bs, Gs;
        if (xs != fs) Gs = xs > fs ? 1 : -1;
        else
          for (Bs = Gs = 0; Bs < xs; Bs++)
            if (ss[Bs] != ds[Bs]) {
              Gs = ss[Bs] > ds[Bs] ? 1 : -1;
              break
            } return Gs
      }

      function xs(ss, ds, xs) {
        for (var fs = 0; xs--;) ss[xs] -= fs, fs = ss[xs] < ds[xs] ? 1 : 0, ss[xs] = fs * tJ + ss[xs] - ds[xs];
        for (; !ss[0] && ss.length > 1;) ss.shift()
      }
      return function(fs, Bs, Gs, Ys) {
        var Xs, rs, Es, qs, Ns, Ks, ws, Ls, Vs, Fs, is, Os, ps, us, gs, es, Rs, Ss, bs = fs.constructor,
          Ws = fs.s == Bs.s ? 1 : -1,
          cs = fs.d,
          Hs = Bs.d;
        if (!fs.s) return new bs(fs);
        if (!Bs.s) throw Error(IJ + "Division by zero");
        for (rs = fs.e - Bs.e, Rs = Hs.length, gs = cs.length, Ls = (ws = new bs(Ws)).d = [], Es = 0; Hs[Es] == (cs[Es] || 0);) ++Es;
        if (Hs[Es] > (cs[Es] || 0) && --rs, (Os = null == Gs ? Gs = bs.precision : Ys ? Gs + (BB(fs) - BB(Bs)) + 1 : Gs) < 0) return new bs(0);
        if (Os = Os / 7 + 2 | 0, Es = 0, 1 == Rs)
          for (qs = 0, Hs = Hs[0], Os++;
            (Es < gs || qs) && Os--; Es++) ps = qs * tJ + (cs[Es] || 0), Ls[Es] = ps / Hs | 0, qs = ps % Hs | 0;
        else {
          for ((qs = tJ / (Hs[0] + 1) | 0) > 1 && (Hs = ss(Hs, qs), cs = ss(cs, qs), Rs = Hs.length, gs = cs.length), us = Rs, Fs = (Vs = cs.slice(0, Rs)).length; Fs < Rs;) Vs[Fs++] = 0;
          (Ss = Hs.slice()).unshift(0), es = Hs[0], Hs[1] >= tJ / 2 && ++es;
          do {
            qs = 0, (Xs = ds(Hs, Vs, Rs, Fs)) < 0 ? (is = Vs[0], Rs != Fs && (is = is * tJ + (Vs[1] || 0)), (qs = is / es | 0) > 1 ? (qs >= tJ && (qs = tJ - 1), 1 == (Xs = ds(Ns = ss(Hs, qs), Vs, Ks = Ns.length, Fs = Vs.length)) && (qs--, xs(Ns, Rs < Ks ? Ss : Hs, Ks))) : (0 == qs && (Xs = qs = 1), Ns = Hs.slice()), (Ks = Ns.length) < Fs && Ns.unshift(0), xs(Vs, Ns, Fs), -1 == Xs && (Xs = ds(Hs, Vs, Rs, Fs = Vs.length)) < 1 && (qs++, xs(Vs, Rs < Fs ? Ss : Hs, Fs)), Fs = Vs.length) : 0 === Xs && (qs++, Vs = [0]), Ls[Es++] = qs, Xs && Vs[0] ? Vs[Fs++] = cs[us] || 0 : (Vs = [cs[us]], Fs = 1)
          } while ((us++ < gs || void 0 !== Vs[0]) && Os--)
        }
        return Ls[0] || Ls.shift(), ws.e = rs, EB(ws, Ys ? Gs + BB(ws) + 1 : Gs)
      }
    }();

    function JB(ss, ds) {
      var xs, fs, Bs, Gs, Ys, Xs = 0,
        rs = 0,
        Es = ss.constructor,
        qs = Es.precision;
      if (BB(ss) > 16) throw Error(kJ + BB(ss));
      if (!ss.s) return new Es(lJ);
      for (null == ds ? (mJ = !1, Ys = qs) : Ys = ds, Gs = new Es(.03125); ss.abs().gte(.1);) ss = ss.times(Gs), rs += 5;
      for (Ys += Math.log(nJ(2, rs)) / Math.LN10 * 2 + 5 | 0, xs = fs = Bs = new Es(lJ), Es.precision = Ys;;) {
        if (fs = EB(fs.times(ss), Ys), xs = xs.times(++Xs), xB((Gs = Bs.plus(fB(fs, xs, Ys))).d).slice(0, Ys) === xB(Bs.d).slice(0, Ys)) {
          for (; rs--;) Bs = EB(Bs.times(Bs), Ys);
          return Es.precision = qs, null == ds ? (mJ = !0, EB(Bs, qs)) : Bs
        }
        Bs = Gs
      }
    }

    function BB(ss) {
      for (var ds = 7 * ss.e, xs = ss.d[0]; xs >= 10; xs /= 10) ds++;
      return ds
    }

    function GB(ss, ds, xs) {
      if (ds > ss.LN10.sd()) throw mJ = !0, xs && (ss.precision = xs), Error(IJ + "LN10 precision limit exceeded");
      return EB(new ss(ss.LN10), ds)
    }

    function YB(ss) {
      for (var ds = ""; ss--;) ds += "0";
      return ds
    }

    function XB(ss, ds) {
      var xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs, Ns = 1,
        Ks = ss,
        ws = Ks.d,
        Ls = Ks.constructor,
        Vs = Ls.precision;
      if (Ks.s < 1) throw Error(IJ + (Ks.s ? "NaN" : "-Infinity"));
      if (Ks.eq(lJ)) return new Ls(0);
      if (null == ds ? (mJ = !1, Es = Vs) : Es = ds, Ks.eq(10)) return null == ds && (mJ = !0), GB(Ls, Es);
      if (Es += 10, Ls.precision = Es, fs = (xs = xB(ws)).charAt(0), Gs = BB(Ks), !(Math.abs(Gs) < 15e14)) return rs = GB(Ls, Es + 2, Vs).times(Gs + ""), Ks = XB(new Ls(fs + "." + xs.slice(1)), Es - 10).plus(rs), Ls.precision = Vs, null == ds ? (mJ = !0, EB(Ks, Vs)) : Ks;
      for (; fs < 7 && 1 != fs || 1 == fs && xs.charAt(1) > 3;) fs = (xs = xB((Ks = Ks.times(ss)).d)).charAt(0), Ns++;
      for (Gs = BB(Ks), fs > 1 ? (Ks = new Ls("0." + xs), Gs++) : Ks = new Ls(fs + "." + xs.slice(1)), Xs = Ys = Ks = fB(Ks.minus(lJ), Ks.plus(lJ), Es), qs = EB(Ks.times(Ks), Es), Bs = 3;;) {
        if (Ys = EB(Ys.times(qs), Es), xB((rs = Xs.plus(fB(Ys, new Ls(Bs), Es))).d).slice(0, Es) === xB(Xs.d).slice(0, Es)) return Xs = Xs.times(2), 0 !== Gs && (Xs = Xs.plus(GB(Ls, Es + 2, Vs).times(Gs + ""))), Xs = fB(Xs, new Ls(Ns), Es), Ls.precision = Vs, null == ds ? (mJ = !0, EB(Xs, Vs)) : Xs;
        Xs = rs, Bs += 2
      }
    }

    function rB(ss, ds) {
      var xs, fs, Bs;
      for ((xs = ds.indexOf(".")) > -1 && (ds = ds.replace(".", "")), (fs = ds.search(/e/i)) > 0 ? (xs < 0 && (xs = fs), xs += +ds.slice(fs + 1), ds = ds.substring(0, fs)) : xs < 0 && (xs = ds.length), fs = 0; 48 === ds.charCodeAt(fs);) ++fs;
      for (Bs = ds.length; 48 === ds.charCodeAt(Bs - 1);) --Bs;
      if (ds = ds.slice(fs, Bs)) {
        if (Bs -= fs, xs = xs - fs - 1, ss.e = PJ(xs / 7), ss.d = [], fs = (xs + 1) % 7, xs < 0 && (fs += 7), fs < Bs) {
          for (fs && ss.d.push(+ds.slice(0, fs)), Bs -= 7; fs < Bs;) ss.d.push(+ds.slice(fs, fs += 7));
          fs = 7 - (ds = ds.slice(fs)).length
        } else fs -= Bs;
        for (; fs--;) ds += "0";
        if (ss.d.push(+ds), mJ && (ss.e > DJ || ss.e < -DJ)) throw Error(kJ + xs)
      } else ss.s = 0, ss.e = 0, ss.d = [0];
      return ss
    }

    function EB(ss, ds, xs) {
      var fs, Bs, Gs, Ys, Xs, rs, Es, qs, Ns = ss.d;
      for (Ys = 1, Gs = Ns[0]; Gs >= 10; Gs /= 10) Ys++;
      if ((fs = ds - Ys) < 0) fs += 7, Bs = ds, Es = Ns[qs = 0];
      else {
        if ((qs = Math.ceil((fs + 1) / 7)) >= (Gs = Ns.length)) return ss;
        for (Es = Gs = Ns[qs], Ys = 1; Gs >= 10; Gs /= 10) Ys++;
        Bs = (fs %= 7) - 7 + Ys
      }
      if (void 0 !== xs && (Xs = Es / (Gs = nJ(10, Ys - Bs - 1)) % 10 | 0, rs = ds < 0 || void 0 !== Ns[qs + 1] || Es % Gs, rs = xs < 4 ? (Xs || rs) && (0 == xs || xs == (ss.s < 0 ? 3 : 2)) : Xs > 5 || 5 == Xs && (4 == xs || rs || 6 == xs && (fs > 0 ? Bs > 0 ? Es / nJ(10, Ys - Bs) : 0 : Ns[qs - 1]) % 10 & 1 || xs == (ss.s < 0 ? 8 : 7))), ds < 1 || !Ns[0]) return rs ? (Gs = BB(ss), Ns.length = 1, ds = ds - Gs - 1, Ns[0] = nJ(10, (7 - ds % 7) % 7), ss.e = PJ(-ds / 7) || 0) : (Ns.length = 1, Ns[0] = ss.e = ss.s = 0), ss;
      if (0 == fs ? (Ns.length = qs, Gs = 1, qs--) : (Ns.length = qs + 1, Gs = nJ(10, 7 - fs), Ns[qs] = Bs > 0 ? (Es / nJ(10, Ys - Bs) % nJ(10, Bs) | 0) * Gs : 0), rs)
        for (;;) {
          if (0 == qs) {
            (Ns[0] += Gs) == tJ && (Ns[0] = 1, ++ss.e);
            break
          }
          if (Ns[qs] += Gs, Ns[qs] != tJ) break;
          Ns[qs--] = 0, Gs = 1
        }
      for (fs = Ns.length; 0 === Ns[--fs];) Ns.pop();
      if (mJ && (ss.e > DJ || ss.e < -DJ)) throw Error(kJ + BB(ss));
      return ss
    }

    function qB(ss, ds) {
      var xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs, Ns, Ks = ss.constructor,
        ws = Ks.precision;
      if (!ss.s || !ds.s) return ds.s ? ds.s = -ds.s : ds = new Ks(ss), mJ ? EB(ds, ws) : ds;
      if (rs = ss.d, Ns = ds.d, fs = ds.e, Es = ss.e, rs = rs.slice(), Ys = Es - fs) {
        for ((qs = Ys < 0) ? (xs = rs, Ys = -Ys, Xs = Ns.length) : (xs = Ns, fs = Es, Xs = rs.length), Ys > (Bs = Math.max(Math.ceil(ws / 7), Xs) + 2) && (Ys = Bs, xs.length = 1), xs.reverse(), Bs = Ys; Bs--;) xs.push(0);
        xs.reverse()
      } else {
        for ((qs = (Bs = rs.length) < (Xs = Ns.length)) && (Xs = Bs), Bs = 0; Bs < Xs; Bs++)
          if (rs[Bs] != Ns[Bs]) {
            qs = rs[Bs] < Ns[Bs];
            break
          } Ys = 0
      }
      for (qs && (xs = rs, rs = Ns, Ns = xs, ds.s = -ds.s), Xs = rs.length, Bs = Ns.length - Xs; Bs > 0; --Bs) rs[Xs++] = 0;
      for (Bs = Ns.length; Bs > Ys;) {
        if (rs[--Bs] < Ns[Bs]) {
          for (Gs = Bs; Gs && 0 === rs[--Gs];) rs[Gs] = tJ - 1;
          --rs[Gs], rs[Bs] += tJ
        }
        rs[Bs] -= Ns[Bs]
      }
      for (; 0 === rs[--Xs];) rs.pop();
      for (; 0 === rs[0]; rs.shift()) --fs;
      return rs[0] ? (ds.d = rs, ds.e = fs, mJ ? EB(ds, ws) : ds) : new Ks(0)
    }

    function NB(ss, ds, xs) {
      var fs, Bs = BB(ss),
        Gs = xB(ss.d),
        Ys = Gs.length;
      return ds ? (xs && (fs = xs - Ys) > 0 ? Gs = Gs.charAt(0) + "." + Gs.slice(1) + YB(fs) : Ys > 1 && (Gs = Gs.charAt(0) + "." + Gs.slice(1)), Gs = Gs + (Bs < 0 ? "e" : "e+") + Bs) : Bs < 0 ? (Gs = "0." + YB(-Bs - 1) + Gs, xs && (fs = xs - Ys) > 0 && (Gs += YB(fs))) : Bs >= Ys ? (Gs += YB(Bs + 1 - Ys), xs && (fs = xs - Bs - 1) > 0 && (Gs = Gs + "." + YB(fs))) : ((fs = Bs + 1) < Ys && (Gs = Gs.slice(0, fs) + "." + Gs.slice(fs)), xs && (fs = xs - Ys) > 0 && (Bs + 1 === Ys && (Gs += "."), Gs += YB(fs))), ss.s < 0 ? "-" + Gs : Gs
    }

    function KB(ss, ds) {
      if (ss.length > ds) return ss.length = ds, !0
    }

    function wB(ss) {
      if (!ss || "object" !== typeof ss) throw Error(IJ + "Object expected");
      var ds, xs, fs, Bs = ["precision", 1, oJ, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (ds = 0; ds < Bs.length; ds += 3)
        if (void 0 !== (fs = ss[xs = Bs[ds]])) {
          if (!(PJ(fs) === fs && fs >= Bs[ds + 1] && fs <= Bs[ds + 2])) throw Error(QJ + xs + ": " + fs);
          this[xs] = fs
        } if (void 0 !== (fs = ss[xs = "LN10"])) {
        if (fs != Math.LN10) throw Error(QJ + xs + ": " + fs);
        this[xs] = new this(fs)
      }
      return this
    }
    var LB = function ss(ds) {
      var xs, fs, Bs;

      function Gs(ss) {
        var ds = this;
        if (!(ds instanceof Gs)) return new Gs(ss);
        if (ds.constructor = Gs, ss instanceof Gs) return ds.s = ss.s, ds.e = ss.e, void(ds.d = (ss = ss.d) ? ss.slice() : ss);
        if ("number" === typeof ss) {
          if (0 * ss !== 0) throw Error(QJ + ss);
          if (ss > 0) ds.s = 1;
          else {
            if (!(ss < 0)) return ds.s = 0, ds.e = 0, void(ds.d = [0]);
            ss = -ss, ds.s = -1
          }
          return ss === ~~ss && ss < 1e7 ? (ds.e = 0, void(ds.d = [ss])) : rB(ds, ss.toString())
        }
        if ("string" !== typeof ss) throw Error(QJ + ss);
        if (45 === ss.charCodeAt(0) ? (ss = ss.slice(1), ds.s = -1) : ds.s = 1, !MJ.test(ss)) throw Error(QJ + ss);
        rB(ds, ss)
      }
      if (Gs.prototype = sB, Gs.ROUND_UP = 0, Gs.ROUND_DOWN = 1, Gs.ROUND_CEIL = 2, Gs.ROUND_FLOOR = 3, Gs.ROUND_HALF_UP = 4, Gs.ROUND_HALF_DOWN = 5, Gs.ROUND_HALF_EVEN = 6, Gs.ROUND_HALF_CEIL = 7, Gs.ROUND_HALF_FLOOR = 8, Gs.clone = ss, Gs.config = Gs.set = wB, void 0 === ds && (ds = {}), ds)
        for (Bs = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], xs = 0; xs < Bs.length;) ds.hasOwnProperty(fs = Bs[xs++]) || (ds[fs] = this[fs]);
      return Gs.config(ds), Gs
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    lJ = new LB(1);
    var VB;
    ! function(ss) {
      ss.AED = "aed", ss.AFN = "afn", ss.ALL = "all", ss.AMD = "amd", ss.ANG = "ang", ss.AOA = "aoa", ss.ARS = "ars", ss.AUD = "aud", ss.AWG = "awg", ss.AZN = "azn", ss.BAM = "bam", ss.BBD = "bbd", ss.BDT = "bdt", ss.BGN = "bgn", ss.BHD = "bhd", ss.BIF = "bif", ss.BMD = "bmd", ss.BND = "bnd", ss.BOB = "bob", ss.BOV = "bov", ss.BRL = "brl", ss.BSD = "bsd", ss.BTN = "btn", ss.BWP = "bwp", ss.BYN = "byn", ss.BYR = "byr", ss.BZD = "bzd", ss.CAD = "cad", ss.CDF = "cdf", ss.CHE = "che", ss.CHF = "chf", ss.CHW = "chw", ss.CLF = "clf", ss.CLP = "clp", ss.CNY = "cny", ss.COP = "cop", ss.COU = "cou", ss.CRC = "crc", ss.CUC = "cuc", ss.CUP = "cup", ss.CVE = "cve", ss.CZK = "czk", ss.DJF = "djf", ss.DKK = "dkk", ss.DOP = "dop", ss.DZD = "dzd", ss.EGP = "egp", ss.ERN = "ern", ss.ETB = "etb", ss.EUR = "eur", ss.FJD = "fjd", ss.FKP = "fkp", ss.GBP = "gbp", ss.GEL = "gel", ss.GHS = "ghs", ss.GIP = "gip", ss.GMD = "gmd", ss.GNF = "gnf", ss.GTQ = "gtq", ss.GYD = "gyd", ss.HKD = "hkd", ss.HNL = "hnl", ss.HRK = "hrk", ss.HTG = "htg", ss.HUF = "huf", ss.IDR = "idr", ss.ILS = "ils", ss.INR = "inr", ss.IQD = "iqd", ss.IRR = "irr", ss.ISK = "isk", ss.JMD = "jmd", ss.JOD = "jod", ss.JPY = "jpy", ss.KES = "kes", ss.KGS = "kgs", ss.KHR = "khr", ss.KMF = "kmf", ss.KPW = "kpw", ss.KRW = "krw", ss.KWD = "kwd", ss.KYD = "kyd", ss.KZT = "kzt", ss.LAK = "lak", ss.LBP = "lbp", ss.LKR = "lkr", ss.LRD = "lrd", ss.LSL = "lsl", ss.LTL = "ltl", ss.LVL = "lvl", ss.LYD = "lyd", ss.MAD = "mad", ss.MDL = "mdl", ss.MGA = "mga", ss.MKD = "mkd", ss.MMK = "mmk", ss.MNT = "mnt", ss.MOP = "mop", ss.MRO = "mro", ss.MUR = "mur", ss.MVR = "mvr", ss.MWK = "mwk", ss.MXN = "mxn", ss.MXV = "mxv", ss.MYR = "myr", ss.MZN = "mzn", ss.NAD = "nad", ss.NGN = "ngn", ss.NIO = "nio", ss.NOK = "nok", ss.NPR = "npr", ss.NZD = "nzd", ss.OMR = "omr", ss.PAB = "pab", ss.PEN = "pen", ss.PGK = "pgk", ss.PHP = "php", ss.PKR = "pkr", ss.PLN = "pln", ss.PYG = "pyg", ss.QAR = "qar", ss.RON = "ron", ss.RSD = "rsd", ss.RUB = "rub", ss.RWF = "rwf", ss.SAR = "sar", ss.SBD = "sbd", ss.SCR = "scr", ss.SDG = "sdg", ss.SEK = "sek", ss.SGD = "sgd", ss.SHP = "shp", ss.SLL = "sll", ss.SOS = "sos", ss.SRD = "srd", ss.SSP = "ssp", ss.STD = "std", ss.SVC = "svc", ss.SYP = "syp", ss.SZL = "szl", ss.THB = "thb", ss.TJS = "tjs", ss.TMT = "tmt", ss.TND = "tnd", ss.TOP = "top", ss.TRY = "try", ss.TTD = "ttd", ss.TWD = "twd", ss.TZS = "tzs", ss.UAH = "uah", ss.UGX = "ugx", ss.USD = "usd", ss.USN = "usn", ss.USS = "uss", ss.UYI = "uyi", ss.UYU = "uyu", ss.UZS = "uzs", ss.VEF = "vef", ss.VND = "vnd", ss.VUV = "vuv", ss.WST = "wst", ss.XAF = "xaf", ss.XAG = "xag", ss.XAU = "xau", ss.XBA = "xba", ss.XBB = "xbb", ss.XBC = "xbc", ss.XBD = "xbd", ss.XCD = "xcd", ss.XDR = "xdr", ss.XFU = "xfu", ss.XOF = "xof", ss.XPD = "xpd", ss.XPF = "xpf", ss.XPT = "xpt", ss.XSU = "xsu", ss.XTS = "xts", ss.XUA = "xua", ss.YER = "yer", ss.ZAR = "zar", ss.ZMW = "zmw", ss.ZWL = "zwl"
    }(VB || (VB = {}));
    VB.AED, VB.AFN, VB.ALL, VB.AMD, VB.ANG, VB.AOA, VB.ARS, VB.AUD, VB.AWG, VB.AZN, VB.BAM, VB.BBD, VB.BDT, VB.BGN, VB.BHD, VB.BIF, VB.BMD, VB.BND, VB.BOB, VB.BOV, VB.BRL, VB.BSD, VB.BTN, VB.BWP, VB.BYR, VB.BYN, VB.BZD, VB.CAD, VB.CDF, VB.CHE, VB.CHF, VB.CHW, VB.CLF, VB.CLP, VB.CNY, VB.COP, VB.COU, VB.CRC, VB.CUC, VB.CUP, VB.CVE, VB.CZK, VB.DJF, VB.DKK, VB.DOP, VB.DZD, VB.EGP, VB.ERN, VB.ETB, VB.EUR, VB.FJD, VB.FKP, VB.GBP, VB.GEL, VB.GHS, VB.GIP, VB.GMD, VB.GNF, VB.GTQ, VB.GYD, VB.HKD, VB.HNL, VB.HRK, VB.HTG, VB.HUF, VB.IDR, VB.ILS, VB.INR, VB.IQD, VB.IRR, VB.ISK, VB.JMD, VB.JOD, VB.JPY, VB.KES, VB.KGS, VB.KHR, VB.KMF, VB.KPW, VB.KRW, VB.KWD, VB.KYD, VB.KZT, VB.LAK, VB.LBP, VB.LKR, VB.LRD, VB.LSL, VB.LTL, VB.LVL, VB.LYD, VB.MAD, VB.MDL, VB.MGA, VB.MKD, VB.MMK, VB.MNT, VB.MOP, VB.MRO, VB.MUR, VB.MVR, VB.MWK, VB.MXN, VB.MXV, VB.MYR, VB.MZN, VB.NAD, VB.NGN, VB.NIO, VB.NOK, VB.NPR, VB.NZD, VB.OMR, VB.PAB, VB.PEN, VB.PGK, VB.PHP, VB.PKR, VB.PLN, VB.PYG, VB.QAR, VB.RON, VB.RSD, VB.RUB, VB.RWF, VB.SAR, VB.SBD, VB.SCR, VB.SDG, VB.SEK, VB.SGD, VB.SHP, VB.SLL, VB.SOS, VB.SRD, VB.SSP, VB.STD, VB.SVC, VB.SYP, VB.SZL, VB.THB, VB.TJS, VB.TMT, VB.TND, VB.TOP, VB.TRY, VB.TTD, VB.TWD, VB.TZS, VB.UAH, VB.UGX, VB.USD, VB.USN, VB.USS, VB.UYI, VB.UYU, VB.UZS, VB.VEF, VB.VND, VB.VUV, VB.WST, VB.XAF, VB.XAG, VB.XAU, VB.XBA, VB.XBB, VB.XBC, VB.XBD, VB.XCD, VB.XDR, VB.XFU, VB.XOF, VB.XPD, VB.XPF, VB.XPT, VB.XSU, VB.XTS, VB.XUA, VB.YER, VB.ZAR, VB.ZMW, VB.ZWL;
    var FB, iB = {
      exports: {}
    };
    FB || (FB = 1, function(ss, ds) {
      var xs = "__lodash_hash_undefined__",
        fs = 9007199254740991,
        Gs = "[object Arguments]",
        Ys = "[object Array]",
        Xs = "[object Boolean]",
        rs = "[object Date]",
        Es = "[object Error]",
        qs = "[object Function]",
        Ns = "[object Map]",
        Ks = "[object Number]",
        ws = "[object Object]",
        Ls = "[object Promise]",
        Vs = "[object RegExp]",
        Fs = "[object Set]",
        is = "[object String]",
        Os = "[object Symbol]",
        ps = "[object WeakMap]",
        us = "[object ArrayBuffer]",
        gs = "[object DataView]",
        es = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        Rs = /^\w*$/,
        Ss = /^\./,
        bs = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        Ws = /\\(\\)?/g,
        cs = /^\[object .+?Constructor\]$/,
        Hs = /^(?:0|[1-9]\d*)$/,
        vs = {};
      vs["[object Float32Array]"] = vs["[object Float64Array]"] = vs["[object Int8Array]"] = vs["[object Int16Array]"] = vs["[object Int32Array]"] = vs["[object Uint8Array]"] = vs["[object Uint8ClampedArray]"] = vs["[object Uint16Array]"] = vs["[object Uint32Array]"] = !0, vs[Gs] = vs[Ys] = vs[us] = vs[Xs] = vs[gs] = vs[rs] = vs[Es] = vs[qs] = vs[Ns] = vs[Ks] = vs[ws] = vs[Vs] = vs[Fs] = vs[is] = vs[ps] = !1;
      var Us = "object" == typeof Bs && Bs && Bs.Object === Object && Bs,
        Ts = "object" == typeof self && self && self.Object === Object && self,
        ys = Us || Ts || Function("return this")(),
        Zs = ds && !ds.nodeType && ds,
        Cs = Zs && ss && !ss.nodeType && ss,
        As = Cs && Cs.exports === Zs && Us.process,
        zs = function() {
          try {
            return As && As.binding("util")
          } catch (ss) {}
        }(),
        as = zs && zs.isTypedArray;

      function ls(ss, ds) {
        for (var xs = -1, fs = ss ? ss.length : 0; ++xs < fs && !1 !== ds(ss[xs], xs, ss););
        return ss
      }

      function os(ss, ds) {
        for (var xs = -1, fs = ss ? ss.length : 0; ++xs < fs;)
          if (ds(ss[xs], xs, ss)) return !0;
        return !1
      }

      function ms(ss) {
        var ds = !1;
        if (null != ss && "function" != typeof ss.toString) try {
          ds = !!(ss + "")
        } catch (xs) {}
        return ds
      }

      function Is(ss) {
        var ds = -1,
          xs = Array(ss.size);
        return ss.forEach((function(ss, fs) {
          xs[++ds] = [fs, ss]
        })), xs
      }

      function Qs(ss, ds) {
        return function(xs) {
          return ss(ds(xs))
        }
      }

      function ks(ss) {
        var ds = -1,
          xs = Array(ss.size);
        return ss.forEach((function(ss) {
          xs[++ds] = ss
        })), xs
      }
      var Ps = Array.prototype,
        ns = Function.prototype,
        Ms = Object.prototype,
        ts = ys["__core-js_shared__"],
        hs = function() {
          var ss = /[^.]+$/.exec(ts && ts.keys && ts.keys.IE_PROTO || "");
          return ss ? "Symbol(src)_1." + ss : ""
        }(),
        Ds = ns.toString,
        sj = Ms.hasOwnProperty,
        jj = Ms.toString,
        dj = RegExp("^" + Ds.call(sj).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        xj = ys.Symbol,
        fj = ys.Uint8Array,
        Jj = Qs(Object.getPrototypeOf, Object),
        Bj = Object.create,
        Gj = Ms.propertyIsEnumerable,
        Yj = Ps.splice,
        Xj = Qs(Object.keys, Object),
        rj = mj(ys, "DataView"),
        Ej = mj(ys, "Map"),
        qj = mj(ys, "Promise"),
        Nj = mj(ys, "Set"),
        Kj = mj(ys, "WeakMap"),
        wj = mj(Object, "create"),
        Lj = hj(rj),
        Vj = hj(Ej),
        Fj = hj(qj),
        ij = hj(Nj),
        Oj = hj(Kj),
        pj = xj ? xj.prototype : void 0,
        uj = pj ? pj.valueOf : void 0,
        gj = pj ? pj.toString : void 0;

      function ej(ss) {
        var ds = -1,
          xs = ss ? ss.length : 0;
        for (this.clear(); ++ds < xs;) {
          var fs = ss[ds];
          this.set(fs[0], fs[1])
        }
      }

      function Rj(ss) {
        var ds = -1,
          xs = ss ? ss.length : 0;
        for (this.clear(); ++ds < xs;) {
          var fs = ss[ds];
          this.set(fs[0], fs[1])
        }
      }

      function Sj(ss) {
        var ds = -1,
          xs = ss ? ss.length : 0;
        for (this.clear(); ++ds < xs;) {
          var fs = ss[ds];
          this.set(fs[0], fs[1])
        }
      }

      function bj(ss) {
        var ds = -1,
          xs = ss ? ss.length : 0;
        for (this.__data__ = new Sj; ++ds < xs;) this.add(ss[ds])
      }

      function Wj(ss) {
        this.__data__ = new Rj(ss)
      }

      function cj(ss, ds) {
        var xs = dd(ss) || jd(ss) ? function(ss, ds) {
            for (var xs = -1, fs = Array(ss); ++xs < ss;) fs[xs] = ds(xs);
            return fs
          }(ss.length, String) : [],
          fs = xs.length,
          Bs = !!fs;
        for (var Gs in ss) !sj.call(ss, Gs) || Bs && ("length" == Gs || Qj(Gs, fs)) || xs.push(Gs);
        return xs
      }

      function Hj(ss, ds) {
        for (var xs = ss.length; xs--;)
          if (sd(ss[xs][0], ds)) return xs;
        return -1
      }
      ej.prototype.clear = function() {
        this.__data__ = wj ? wj(null) : {}
      }, ej.prototype.delete = function(ss) {
        return this.has(ss) && delete this.__data__[ss]
      }, ej.prototype.get = function(ss) {
        var ds = this.__data__;
        if (wj) {
          var fs = ds[ss];
          return fs === xs ? void 0 : fs
        }
        return sj.call(ds, ss) ? ds[ss] : void 0
      }, ej.prototype.has = function(ss) {
        var ds = this.__data__;
        return wj ? void 0 !== ds[ss] : sj.call(ds, ss)
      }, ej.prototype.set = function(ss, ds) {
        return this.__data__[ss] = wj && void 0 === ds ? xs : ds, this
      }, Rj.prototype.clear = function() {
        this.__data__ = []
      }, Rj.prototype.delete = function(ss) {
        var ds = this.__data__,
          xs = Hj(ds, ss);
        return !(xs < 0) && (xs == ds.length - 1 ? ds.pop() : Yj.call(ds, xs, 1), !0)
      }, Rj.prototype.get = function(ss) {
        var ds = this.__data__,
          xs = Hj(ds, ss);
        return xs < 0 ? void 0 : ds[xs][1]
      }, Rj.prototype.has = function(ss) {
        return Hj(this.__data__, ss) > -1
      }, Rj.prototype.set = function(ss, ds) {
        var xs = this.__data__,
          fs = Hj(xs, ss);
        return fs < 0 ? xs.push([ss, ds]) : xs[fs][1] = ds, this
      }, Sj.prototype.clear = function() {
        this.__data__ = {
          hash: new ej,
          map: new(Ej || Rj),
          string: new ej
        }
      }, Sj.prototype.delete = function(ss) {
        return oj(this, ss).delete(ss)
      }, Sj.prototype.get = function(ss) {
        return oj(this, ss).get(ss)
      }, Sj.prototype.has = function(ss) {
        return oj(this, ss).has(ss)
      }, Sj.prototype.set = function(ss, ds) {
        return oj(this, ss).set(ss, ds), this
      }, bj.prototype.add = bj.prototype.push = function(ss) {
        return this.__data__.set(ss, xs), this
      }, bj.prototype.has = function(ss) {
        return this.__data__.has(ss)
      }, Wj.prototype.clear = function() {
        this.__data__ = new Rj
      }, Wj.prototype.delete = function(ss) {
        return this.__data__.delete(ss)
      }, Wj.prototype.get = function(ss) {
        return this.__data__.get(ss)
      }, Wj.prototype.has = function(ss) {
        return this.__data__.has(ss)
      }, Wj.prototype.set = function(ss, ds) {
        var xs = this.__data__;
        if (xs instanceof Rj) {
          var fs = xs.__data__;
          if (!Ej || fs.length < 199) return fs.push([ss, ds]), this;
          xs = this.__data__ = new Sj(fs)
        }
        return xs.set(ss, ds), this
      };
      var vj = function(ss, ds, xs) {
        for (var fs = -1, Bs = Object(ss), Gs = xs(ss), Ys = Gs.length; Ys--;) {
          var Xs = Gs[++fs];
          if (!1 === ds(Bs[Xs], Xs, Bs)) break
        }
        return ss
      };

      function Uj(ss, ds) {
        return ss && vj(ss, ds, Ed)
      }

      function Tj(ss, ds) {
        for (var xs = 0, fs = (ds = kj(ds, ss) ? [ds] : aj(ds)).length; null != ss && xs < fs;) ss = ss[tj(ds[xs++])];
        return xs && xs == fs ? ss : void 0
      }

      function yj(ss, ds) {
        return null != ss && ds in Object(ss)
      }

      function Zj(ss, ds, xs, fs, Bs) {
        return ss === ds || (null == ss || null == ds || !Bd(ss) && !Gd(ds) ? ss !== ss && ds !== ds : function(ss, ds, xs, fs, Bs, qs) {
          var Ls = dd(ss),
            ps = dd(ds),
            es = Ys,
            Rs = Ys;
          Ls || (es = (es = Ij(ss)) == Gs ? ws : es), ps || (Rs = (Rs = Ij(ds)) == Gs ? ws : Rs);
          var Ss = es == ws && !ms(ss),
            bs = Rs == ws && !ms(ds),
            Ws = es == Rs;
          if (Ws && !Ss) return qs || (qs = new Wj), Ls || rd(ss) ? lj(ss, ds, xs, fs, Bs, qs) : function(ss, ds, xs, fs, Bs, Gs, Ys) {
            switch (xs) {
              case gs:
                if (ss.byteLength != ds.byteLength || ss.byteOffset != ds.byteOffset) return !1;
                ss = ss.buffer, ds = ds.buffer;
              case us:
                return !(ss.byteLength != ds.byteLength || !fs(new fj(ss), new fj(ds)));
              case Xs:
              case rs:
              case Ks:
                return sd(+ss, +ds);
              case Es:
                return ss.name == ds.name && ss.message == ds.message;
              case Vs:
              case is:
                return ss == ds + "";
              case Ns:
                var qs = Is;
              case Fs:
                var ws = 2 & Gs;
                if (qs || (qs = ks), ss.size != ds.size && !ws) return !1;
                var Ls = Ys.get(ss);
                if (Ls) return Ls == ds;
                Gs |= 1, Ys.set(ss, ds);
                var ps = lj(qs(ss), qs(ds), fs, Bs, Gs, Ys);
                return Ys.delete(ss), ps;
              case Os:
                if (uj) return uj.call(ss) == uj.call(ds)
            }
            return !1
          }(ss, ds, es, xs, fs, Bs, qs);
          if (!(2 & Bs)) {
            var cs = Ss && sj.call(ss, "__wrapped__"),
              Hs = bs && sj.call(ds, "__wrapped__");
            if (cs || Hs) {
              var vs = cs ? ss.value() : ss,
                Us = Hs ? ds.value() : ds;
              return qs || (qs = new Wj), xs(vs, Us, fs, Bs, qs)
            }
          }
          return !!Ws && (qs || (qs = new Wj), function(ss, ds, xs, fs, Bs, Gs) {
            var Ys = 2 & Bs,
              Xs = Ed(ss),
              rs = Xs.length,
              Es = Ed(ds),
              qs = Es.length;
            if (rs != qs && !Ys) return !1;
            for (var Ns = rs; Ns--;) {
              var Ks = Xs[Ns];
              if (!(Ys ? Ks in ds : sj.call(ds, Ks))) return !1
            }
            var ws = Gs.get(ss);
            if (ws && Gs.get(ds)) return ws == ds;
            var Ls = !0;
            Gs.set(ss, ds), Gs.set(ds, ss);
            for (var Vs = Ys; ++Ns < rs;) {
              var Fs = ss[Ks = Xs[Ns]],
                is = ds[Ks];
              if (fs) var Os = Ys ? fs(is, Fs, Ks, ds, ss, Gs) : fs(Fs, is, Ks, ss, ds, Gs);
              if (!(void 0 === Os ? Fs === is || xs(Fs, is, fs, Bs, Gs) : Os)) {
                Ls = !1;
                break
              }
              Vs || (Vs = "constructor" == Ks)
            }
            if (Ls && !Vs) {
              var ps = ss.constructor,
                us = ds.constructor;
              ps == us || !("constructor" in ss) || !("constructor" in ds) || "function" == typeof ps && ps instanceof ps && "function" == typeof us && us instanceof us || (Ls = !1)
            }
            return Gs.delete(ss), Gs.delete(ds), Ls
          }(ss, ds, xs, fs, Bs, qs))
        }(ss, ds, Zj, xs, fs, Bs))
      }

      function Cj(ss) {
        return !(!Bd(ss) || (ds = ss, hs && hs in ds)) && (fd(ss) || ms(ss) ? dj : cs).test(hj(ss));
        var ds
      }

      function Aj(ss) {
        return "function" == typeof ss ? ss : null == ss ? qd : "object" == typeof ss ? dd(ss) ? (ds = ss[0], xs = ss[1], kj(ds) && Pj(xs) ? nj(tj(ds), xs) : function(ss) {
          var fs = function(ss, ds, xs) {
            var fs = null == ss ? void 0 : Tj(ss, ds);
            return void 0 === fs ? xs : fs
          }(ss, ds);
          return void 0 === fs && fs === xs ? function(ss, ds) {
            return null != ss && function(ss, ds, xs) {
              ds = kj(ds, ss) ? [ds] : aj(ds);
              for (var fs, Bs = -1, Gs = ds.length; ++Bs < Gs;) {
                var Ys = tj(ds[Bs]);
                if (!(fs = null != ss && xs(ss, Ys))) break;
                ss = ss[Ys]
              }
              return fs || !!(Gs = ss ? ss.length : 0) && Jd(Gs) && Qj(Ys, Gs) && (dd(ss) || jd(ss))
            }(ss, ds, yj)
          }(ss, ds) : Zj(xs, fs, void 0, 3)
        }) : function(ss) {
          var ds = function(ss) {
            for (var ds = Ed(ss), xs = ds.length; xs--;) {
              var fs = ds[xs],
                Bs = ss[fs];
              ds[xs] = [fs, Bs, Pj(Bs)]
            }
            return ds
          }(ss);
          return 1 == ds.length && ds[0][2] ? nj(ds[0][0], ds[0][1]) : function(xs) {
            return xs === ss || function(ss, ds, xs, fs) {
              var Bs = xs.length,
                Gs = Bs;
              if (null == ss) return !Gs;
              for (ss = Object(ss); Bs--;) {
                var Ys = xs[Bs];
                if (Ys[2] ? Ys[1] !== ss[Ys[0]] : !(Ys[0] in ss)) return !1
              }
              for (; ++Bs < Gs;) {
                var Xs = (Ys = xs[Bs])[0],
                  rs = ss[Xs],
                  Es = Ys[1];
                if (Ys[2]) {
                  if (void 0 === rs && !(Xs in ss)) return !1
                } else if (!Zj(Es, rs, fs, 3, new Wj)) return !1
              }
              return !0
            }(xs, 0, ds)
          }
        }(ss) : function(ss) {
          return kj(ss) ? (ds = tj(ss), function(ss) {
            return null == ss ? void 0 : ss[ds]
          }) : function(ss) {
            return function(ds) {
              return Tj(ds, ss)
            }
          }(ss);
          var ds
        }(ss);
        var ds, xs
      }

      function zj(ss) {
        if (! function(ss) {
            var ds = ss && ss.constructor,
              xs = "function" == typeof ds && ds.prototype || Ms;
            return ss === xs
          }(ss)) return Xj(ss);
        var ds = [];
        for (var xs in Object(ss)) sj.call(ss, xs) && "constructor" != xs && ds.push(xs);
        return ds
      }

      function aj(ss) {
        return dd(ss) ? ss : Mj(ss)
      }

      function lj(ss, ds, xs, fs, Bs, Gs) {
        var Ys = 2 & Bs,
          Xs = ss.length,
          rs = ds.length;
        if (Xs != rs && !(Ys && rs > Xs)) return !1;
        var Es = Gs.get(ss);
        if (Es && Gs.get(ds)) return Es == ds;
        var qs = -1,
          Ns = !0,
          Ks = 1 & Bs ? new bj : void 0;
        for (Gs.set(ss, ds), Gs.set(ds, ss); ++qs < Xs;) {
          var ws = ss[qs],
            Ls = ds[qs];
          if (fs) var Vs = Ys ? fs(Ls, ws, qs, ds, ss, Gs) : fs(ws, Ls, qs, ss, ds, Gs);
          if (void 0 !== Vs) {
            if (Vs) continue;
            Ns = !1;
            break
          }
          if (Ks) {
            if (!os(ds, (function(ss, ds) {
                if (!Ks.has(ds) && (ws === ss || xs(ws, ss, fs, Bs, Gs))) return Ks.add(ds)
              }))) {
              Ns = !1;
              break
            }
          } else if (ws !== Ls && !xs(ws, Ls, fs, Bs, Gs)) {
            Ns = !1;
            break
          }
        }
        return Gs.delete(ss), Gs.delete(ds), Ns
      }

      function oj(ss, ds) {
        var xs = ss.__data__;
        return function(ss) {
          var ds = typeof ss;
          return "string" == ds || "number" == ds || "symbol" == ds || "boolean" == ds ? "__proto__" !== ss : null === ss
        }(ds) ? xs["string" == typeof ds ? "string" : "hash"] : xs.map
      }

      function mj(ss, ds) {
        var xs = function(ss, ds) {
          return null == ss ? void 0 : ss[ds]
        }(ss, ds);
        return Cj(xs) ? xs : void 0
      }
      var Ij = function(ss) {
        return jj.call(ss)
      };

      function Qj(ss, ds) {
        return !!(ds = null == ds ? fs : ds) && ("number" == typeof ss || Hs.test(ss)) && ss > -1 && ss % 1 == 0 && ss < ds
      }

      function kj(ss, ds) {
        if (dd(ss)) return !1;
        var xs = typeof ss;
        return !("number" != xs && "symbol" != xs && "boolean" != xs && null != ss && !Yd(ss)) || Rs.test(ss) || !es.test(ss) || null != ds && ss in Object(ds)
      }

      function Pj(ss) {
        return ss === ss && !Bd(ss)
      }

      function nj(ss, ds) {
        return function(xs) {
          return null != xs && xs[ss] === ds && (void 0 !== ds || ss in Object(xs))
        }
      }(rj && Ij(new rj(new ArrayBuffer(1))) != gs || Ej && Ij(new Ej) != Ns || qj && Ij(qj.resolve()) != Ls || Nj && Ij(new Nj) != Fs || Kj && Ij(new Kj) != ps) && (Ij = function(ss) {
        var ds = jj.call(ss),
          xs = ds == ws ? ss.constructor : void 0,
          fs = xs ? hj(xs) : void 0;
        if (fs) switch (fs) {
          case Lj:
            return gs;
          case Vj:
            return Ns;
          case Fj:
            return Ls;
          case ij:
            return Fs;
          case Oj:
            return ps
        }
        return ds
      });
      var Mj = Dj((function(ss) {
        var ds;
        ss = null == (ds = ss) ? "" : function(ss) {
          if ("string" == typeof ss) return ss;
          if (Yd(ss)) return gj ? gj.call(ss) : "";
          var ds = ss + "";
          return "0" == ds && 1 / ss == -1 / 0 ? "-0" : ds
        }(ds);
        var xs = [];
        return Ss.test(ss) && xs.push(""), ss.replace(bs, (function(ss, ds, fs, Bs) {
          xs.push(fs ? Bs.replace(Ws, "$1") : ds || ss)
        })), xs
      }));

      function tj(ss) {
        if ("string" == typeof ss || Yd(ss)) return ss;
        var ds = ss + "";
        return "0" == ds && 1 / ss == -1 / 0 ? "-0" : ds
      }

      function hj(ss) {
        if (null != ss) {
          try {
            return Ds.call(ss)
          } catch (ds) {}
          try {
            return ss + ""
          } catch (ds) {}
        }
        return ""
      }

      function Dj(ss, ds) {
        if ("function" != typeof ss || ds && "function" != typeof ds) throw new TypeError("Expected a function");
        var xs = function() {
          var fs = arguments,
            Bs = ds ? ds.apply(this, fs) : fs[0],
            Gs = xs.cache;
          if (Gs.has(Bs)) return Gs.get(Bs);
          var Ys = ss.apply(this, fs);
          return xs.cache = Gs.set(Bs, Ys), Ys
        };
        return xs.cache = new(Dj.Cache || Sj), xs
      }

      function sd(ss, ds) {
        return ss === ds || ss !== ss && ds !== ds
      }

      function jd(ss) {
        return function(ss) {
          return Gd(ss) && xd(ss)
        }(ss) && sj.call(ss, "callee") && (!Gj.call(ss, "callee") || jj.call(ss) == Gs)
      }
      Dj.Cache = Sj;
      var dd = Array.isArray;

      function xd(ss) {
        return null != ss && Jd(ss.length) && !fd(ss)
      }

      function fd(ss) {
        var ds = Bd(ss) ? jj.call(ss) : "";
        return ds == qs || "[object GeneratorFunction]" == ds
      }

      function Jd(ss) {
        return "number" == typeof ss && ss > -1 && ss % 1 == 0 && ss <= fs
      }

      function Bd(ss) {
        var ds = typeof ss;
        return !!ss && ("object" == ds || "function" == ds)
      }

      function Gd(ss) {
        return !!ss && "object" == typeof ss
      }

      function Yd(ss) {
        return "symbol" == typeof ss || Gd(ss) && jj.call(ss) == Os
      }
      var Xd, rd = as ? (Xd = as, function(ss) {
        return Xd(ss)
      }) : function(ss) {
        return Gd(ss) && Jd(ss.length) && !!vs[jj.call(ss)]
      };

      function Ed(ss) {
        return xd(ss) ? cj(ss) : zj(ss)
      }

      function qd(ss) {
        return ss
      }
      ss.exports = function(ss, ds, xs) {
        var fs, Bs = dd(ss) || rd(ss);
        if (ds = Aj(ds), null == xs)
          if (Bs || Bd(ss)) {
            var Gs = ss.constructor;
            xs = Bs ? dd(ss) ? new Gs : [] : fd(Gs) && Bd(fs = Jj(ss)) ? Bj(fs) : {}
          } else xs = {};
        return (Bs ? ls : Uj)(ss, (function(ss, fs, Bs) {
          return ds(xs, ss, fs, Bs)
        })), xs
      }
    }(iB, iB.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      i: OB
    } = fs
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);