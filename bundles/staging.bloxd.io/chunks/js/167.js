export const id = 167;
export const ids = [167];
export const modules = {
  8651: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => WE,
      d: () => Ck,
      g: () => mt
    });
    var ks = {};
    ts.r(ks), ts.d(ks, {
      b: () => ik,
      e: () => Qk,
      d: () => Zk,
      g: () => Bk,
      i: () => Fk,
      m: () => qo,
      s: () => Rk,
      q: () => Lk,
      t: () => To,
      v: () => Oo,
      y: () => Ho,
      z: () => bk,
      A: () => ck,
      C: () => ho,
      E: () => Do,
      G: () => fo,
      N: () => Kk,
      J: () => yk,
      R: () => xo,
      S: () => po
    });
    var os = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function Es(ss) {
      return ss && ss.__esModule && Object.prototype.hasOwnProperty.call(ss, "default") ? ss.default : ss
    }
    var Ps, Os = {
      exports: {}
    };
    var zs, hs, ps = (Ps || (Ps = 1, function(ss) {
        var Cs = Object.prototype.hasOwnProperty,
          ts = "~";

        function ks() {}

        function os(ss, Cs, ts) {
          this.Kx = ss, this.context = Cs, this.once = ts || !1
        }

        function Es(ss, Cs, ks, Es, Ps) {
          if ("function" !== typeof ks) throw new TypeError("The listener must be a function");
          var Os = new os(ks, Es || ss, Ps),
            zs = ts ? ts + Cs : Cs;
          return ss._events[zs] ? ss._events[zs].Kx ? ss._events[zs] = [ss._events[zs], Os] : ss._events[zs].push(Os) : (ss._events[zs] = Os, ss._eventsCount++), ss
        }

        function Ps(ss, Cs) {
          0 === --ss._eventsCount ? ss._events = new ks : delete ss._events[Cs]
        }

        function Os() {
          this._events = new ks, this._eventsCount = 0
        }
        Object.create && (ks.prototype = Object.create(null), (new ks).__proto__ || (ts = !1)), Os.prototype.eventNames = function() {
          var ss, ks, os = [];
          if (0 === this._eventsCount) return os;
          for (ks in ss = this._events) Cs.call(ss, ks) && os.push(ts ? ks.slice(1) : ks);
          return Object.getOwnPropertySymbols ? os.concat(Object.getOwnPropertySymbols(ss)) : os
        }, Os.prototype.listeners = function(ss) {
          var Cs = ts ? ts + ss : ss,
            ks = this._events[Cs];
          if (!ks) return [];
          if (ks.Kx) return [ks.Kx];
          for (var os = 0, Es = ks.length, Ps = new Array(Es); os < Es; os++) Ps[os] = ks[os].Kx;
          return Ps
        }, Os.prototype.listenerCount = function(ss) {
          var Cs = ts ? ts + ss : ss,
            ks = this._events[Cs];
          return ks ? ks.Kx ? 1 : ks.length : 0
        }, Os.prototype.emit = function(ss, Cs, ks, os, Es, Ps) {
          var Os = ts ? ts + ss : ss;
          if (!this._events[Os]) return !1;
          var zs, hs, ps = this._events[Os],
            xs = arguments.length;
          if (ps.Kx) {
            switch (ps.once && this.removeListener(ss, ps.Kx, void 0, !0), xs) {
              case 1:
                return ps.Kx.call(ps.context), !0;
              case 2:
                return ps.Kx.call(ps.context, Cs), !0;
              case 3:
                return ps.Kx.call(ps.context, Cs, ks), !0;
              case 4:
                return ps.Kx.call(ps.context, Cs, ks, os), !0;
              case 5:
                return ps.Kx.call(ps.context, Cs, ks, os, Es), !0;
              case 6:
                return ps.Kx.call(ps.context, Cs, ks, os, Es, Ps), !0
            }
            for (hs = 1, zs = new Array(xs - 1); hs < xs; hs++) zs[hs - 1] = arguments[hs];
            ps.Kx.apply(ps.context, zs)
          } else {
            var Ds, qs = ps.length;
            for (hs = 0; hs < qs; hs++) switch (ps[hs].once && this.removeListener(ss, ps[hs].Kx, void 0, !0), xs) {
              case 1:
                ps[hs].Kx.call(ps[hs].context);
                break;
              case 2:
                ps[hs].Kx.call(ps[hs].context, Cs);
                break;
              case 3:
                ps[hs].Kx.call(ps[hs].context, Cs, ks);
                break;
              case 4:
                ps[hs].Kx.call(ps[hs].context, Cs, ks, os);
                break;
              default:
                if (!zs)
                  for (Ds = 1, zs = new Array(xs - 1); Ds < xs; Ds++) zs[Ds - 1] = arguments[Ds];
                ps[hs].Kx.apply(ps[hs].context, zs)
            }
          }
          return !0
        }, Os.prototype.on = function(ss, Cs, ts) {
          return Es(this, ss, Cs, ts, !1)
        }, Os.prototype.once = function(ss, Cs, ts) {
          return Es(this, ss, Cs, ts, !0)
        }, Os.prototype.removeListener = function(ss, Cs, ks, os) {
          var Es = ts ? ts + ss : ss;
          if (!this._events[Es]) return this;
          if (!Cs) return Ps(this, Es), this;
          var Os = this._events[Es];
          if (Os.Kx) Os.Kx !== Cs || os && !Os.once || ks && Os.context !== ks || Ps(this, Es);
          else {
            for (var zs = 0, hs = [], ps = Os.length; zs < ps; zs++)(Os[zs].Kx !== Cs || os && !Os[zs].once || ks && Os[zs].context !== ks) && hs.push(Os[zs]);
            hs.length ? this._events[Es] = 1 === hs.length ? hs[0] : hs : Ps(this, Es)
          }
          return this
        }, Os.prototype.EM = function(ss) {
          var Cs;
          return ss ? (Cs = ts ? ts + ss : ss, this._events[Cs] && Ps(this, Cs)) : (this._events = new ks, this._eventsCount = 0), this
        }, Os.prototype.off = Os.prototype.removeListener, Os.prototype.addListener = Os.prototype.on, Os.prefixed = ts, Os.EventEmitter = Os, ss.exports = Os
      }(Os)), Os.exports),
      xs = Es(ps);
    ! function(ss) {
      ss.assertEqual = ss => ss, ss.assertIs = function(ss) {}, ss.assertNever = function(ss) {
        throw new Error
      }, ss.arrayToEnum = ss => {
        const Cs = {};
        for (const ts of ss) Cs[ts] = ts;
        return Cs
      }, ss.getValidEnumValues = Cs => {
        const ts = ss.objectKeys(Cs).filter((ss => "number" !== typeof Cs[Cs[ss]])),
          ks = {};
        for (const ss of ts) ks[ss] = Cs[ss];
        return ss.objectValues(ks)
      }, ss.objectValues = Cs => ss.objectKeys(Cs).map((function(ss) {
        return Cs[ss]
      })), ss.objectKeys = "function" === typeof Object.keys ? ss => Object.keys(ss) : ss => {
        const Cs = [];
        for (const ts in ss) Object.prototype.hasOwnProperty.call(ss, ts) && Cs.push(ts);
        return Cs
      }, ss.find = (ss, Cs) => {
        for (const ts of ss)
          if (Cs(ts)) return ts
      }, ss.isInteger = "function" === typeof Number.isInteger ? ss => Number.isInteger(ss) : ss => "number" === typeof ss && isFinite(ss) && Math.floor(ss) === ss, ss.joinValues = function(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return ss.map((ss => "string" === typeof ss ? `'${ss}'` : ss)).join(Cs)
      }, ss.jsonStringifyReplacer = (ss, Cs) => "bigint" === typeof Cs ? Cs.toString() : Cs
    }(zs || (zs = {})),
    function(ss) {
      ss.mergeShapes = (ss, Cs) => ({
        ...ss,
        ...Cs
      })
    }(hs || (hs = {}));
    const Ds = zs.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      qs = ss => {
        switch (typeof ss) {
          case "undefined":
            return Ds.undefined;
          case "string":
            return Ds.string;
          case "number":
            return isNaN(ss) ? Ds.nan : Ds.number;
          case "boolean":
            return Ds.boolean;
          case "function":
            return Ds.function;
          case "bigint":
            return Ds.bigint;
          case "symbol":
            return Ds.symbol;
          case "object":
            return Array.isArray(ss) ? Ds.array : null === ss ? Ds.null : ss.then && "function" === typeof ss.then && ss.catch && "function" === typeof ss.catch ? Ds.promise : "undefined" !== typeof Map && ss instanceof Map ? Ds.map : "undefined" !== typeof Set && ss instanceof Set ? Ds.set : "undefined" !== typeof Date && ss instanceof Date ? Ds.date : Ds.object;
          default:
            return Ds.unknown
        }
      },
      fs = zs.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class Hs extends Error {
      constructor(ss) {
        var Cs;
        super(), Cs = this, this.issues = [], this.addIssue = ss => {
          this.issues = [...this.issues, ss]
        }, this.addIssues = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          Cs.issues = [...Cs.issues, ...ss]
        };
        const ts = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, ts) : this.__proto__ = ts, this.name = "ZodError", this.issues = ss
      }
      get errors() {
        return this.issues
      }
      format(ss) {
        const Cs = ss || function(ss) {
            return ss.message
          },
          ts = {
            _errors: []
          },
          ks = ss => {
            for (const os of ss.issues)
              if ("invalid_union" === os.code) os.unionErrors.map(ks);
              else if ("invalid_return_type" === os.code) ks(os.returnTypeError);
            else if ("invalid_arguments" === os.code) ks(os.argumentsError);
            else if (0 === os.path.length) ts._errors.push(Cs(os));
            else {
              let ss = ts,
                ks = 0;
              for (; ks < os.path.length;) {
                const ts = os.path[ks];
                ks === os.path.length - 1 ? (ss[ts] = ss[ts] || {
                  _errors: []
                }, ss[ts]._errors.push(Cs(os))) : ss[ts] = ss[ts] || {
                  _errors: []
                }, ss = ss[ts], ks++
              }
            }
          };
        return ks(this), ts
      }
      static assert(ss) {
        if (!(ss instanceof Hs)) throw new Error(`Not a ZodError: ${ss}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, zs.jsonStringifyReplacer, 2)
      }
      get Ix() {
        return 0 === this.issues.length
      }
      flatten() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ss => ss.message;
        const Cs = {},
          ts = [];
        for (const ks of this.issues) ks.path.length > 0 ? (Cs[ks.path[0]] = Cs[ks.path[0]] || [], Cs[ks.path[0]].push(ss(ks))) : ts.push(ss(ks));
        return {
          formErrors: ts,
          fieldErrors: Cs
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    Hs.create = ss => new Hs(ss);
    const Ts = (ss, Cs) => {
      let ts;
      switch (ss.code) {
        case fs.invalid_type:
          ts = ss.received === Ds.undefined ? "Required" : `Expected ${ss.expected}, received ${ss.received}`;
          break;
        case fs.invalid_literal:
          ts = `Invalid literal value, expected ${JSON.stringify(ss.expected,zs.jsonStringifyReplacer)}`;
          break;
        case fs.unrecognized_keys:
          ts = `Unrecognized key(s) in object: ${zs.joinValues(ss.keys,", ")}`;
          break;
        case fs.invalid_union:
          ts = "Invalid input";
          break;
        case fs.invalid_union_discriminator:
          ts = `Invalid discriminator value. Expected ${zs.joinValues(ss.options)}`;
          break;
        case fs.invalid_enum_value:
          ts = `Invalid enum value. Expected ${zs.joinValues(ss.options)}, received '${ss.received}'`;
          break;
        case fs.invalid_arguments:
          ts = "Invalid function arguments";
          break;
        case fs.invalid_return_type:
          ts = "Invalid function return type";
          break;
        case fs.invalid_date:
          ts = "Invalid date";
          break;
        case fs.invalid_string:
          "object" === typeof ss.validation ? "includes" in ss.validation ? (ts = `Invalid input: must include "${ss.validation.includes}"`, "number" === typeof ss.validation.position && (ts = `${ts} at one or more positions greater than or equal to ${ss.validation.position}`)) : "startsWith" in ss.validation ? ts = `Invalid input: must start with "${ss.validation.startsWith}"` : "endsWith" in ss.validation ? ts = `Invalid input: must end with "${ss.validation.endsWith}"` : zs.assertNever(ss.validation) : ts = "regex" !== ss.validation ? `Invalid ${ss.validation}` : "Invalid";
          break;
        case fs.too_small:
          ts = "array" === ss.type ? `Array must contain ${ss.exact?"exactly":ss.inclusive?"at least":"more than"} ${ss.minimum} element(s)` : "string" === ss.type ? `String must contain ${ss.exact?"exactly":ss.inclusive?"at least":"over"} ${ss.minimum} character(s)` : "number" === ss.type ? `Number must be ${ss.exact?"exactly equal to ":ss.inclusive?"greater than or equal to ":"greater than "}${ss.minimum}` : "date" === ss.type ? `Date must be ${ss.exact?"exactly equal to ":ss.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(ss.minimum))}` : "Invalid input";
          break;
        case fs.too_big:
          ts = "array" === ss.type ? `Array must contain ${ss.exact?"exactly":ss.inclusive?"at most":"less than"} ${ss.maximum} element(s)` : "string" === ss.type ? `String must contain ${ss.exact?"exactly":ss.inclusive?"at most":"under"} ${ss.maximum} character(s)` : "number" === ss.type ? `Number must be ${ss.exact?"exactly":ss.inclusive?"less than or equal to":"less than"} ${ss.maximum}` : "bigint" === ss.type ? `BigInt must be ${ss.exact?"exactly":ss.inclusive?"less than or equal to":"less than"} ${ss.maximum}` : "date" === ss.type ? `Date must be ${ss.exact?"exactly":ss.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(ss.maximum))}` : "Invalid input";
          break;
        case fs.custom:
          ts = "Invalid input";
          break;
        case fs.invalid_intersection_types:
          ts = "Intersection results could not be merged";
          break;
        case fs.not_multiple_of:
          ts = `Number must be a multiple of ${ss.multipleOf}`;
          break;
        case fs.not_finite:
          ts = "Number must be finite";
          break;
        default:
          ts = Cs.defaultError, zs.assertNever(ss)
      }
      return {
        message: ts
      }
    };
    let Ms = Ts;

    function ws() {
      return Ms
    }
    const Xs = ss => {
      const {
        data: Cs,
        path: ts,
        errorMaps: ks,
        issueData: os
      } = ss, Es = [...ts, ...os.path || []], Ps = {
        ...os,
        path: Es
      };
      if (void 0 !== os.message) return {
        ...os,
        path: Es,
        message: os.message
      };
      let Os = "";
      const zs = ks.filter((ss => !!ss)).slice().reverse();
      for (const hs of zs) Os = hs(Ps, {
        data: Cs,
        defaultError: Os
      }).message;
      return {
        ...os,
        path: Es,
        message: Os
      }
    };

    function As(ss, Cs) {
      const ts = ws(),
        ks = Xs({
          issueData: Cs,
          data: ss.data,
          path: ss.path,
          errorMaps: [ss.common.contextualErrorMap, ss.schemaErrorMap, ts, ts === Ts ? void 0 : Ts].filter((ss => !!ss))
        });
      ss.common.issues.push(ks)
    }
    class Ss {
      constructor() {
        this.value = "valid"
      }
      HH() {
        "valid" === this.value && (this.value = "HH")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(ss, Cs) {
        const ts = [];
        for (const ks of Cs) {
          if ("aborted" === ks.status) return us;
          "HH" === ks.status && ss.HH(), ts.push(ks.value)
        }
        return {
          status: ss.value,
          value: ts
        }
      }
      static async mergeObjectAsync(ss, Cs) {
        const ts = [];
        for (const ks of Cs) {
          const ss = await ks.key,
            Cs = await ks.value;
          ts.push({
            key: ss,
            value: Cs
          })
        }
        return Ss.mergeObjectSync(ss, ts)
      }
      static mergeObjectSync(ss, Cs) {
        const ts = {};
        for (const ks of Cs) {
          const {
            key: Cs,
            value: os
          } = ks;
          if ("aborted" === Cs.status) return us;
          if ("aborted" === os.status) return us;
          "HH" === Cs.status && ss.HH(), "HH" === os.status && ss.HH(), "__proto__" === Cs.value || "undefined" === typeof os.value && !ks.alwaysSet || (ts[Cs.value] = os.value)
        }
        return {
          status: ss.value,
          value: ts
        }
      }
    }
    const us = Object.freeze({
        status: "aborted"
      }),
      ns = ss => ({
        status: "HH",
        value: ss
      }),
      vs = ss => ({
        status: "valid",
        value: ss
      }),
      ls = ss => "aborted" === ss.status,
      Vs = ss => "HH" === ss.status,
      Gs = ss => "valid" === ss.status,
      as = ss => "undefined" !== typeof Promise && ss instanceof Promise;

    function Fs(ss, Cs, ts, ks) {
      if ("function" === typeof Cs ? ss !== Cs || !ks : !Cs.has(ss)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return Cs.get(ss)
    }

    function Bs(ss, Cs, ts, ks, os) {
      if ("function" === typeof Cs ? ss !== Cs || !os : !Cs.has(ss)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return Cs.set(ss, ts), ts
    }
    var bs, cs, Ks;
    "function" === typeof SuppressedError && SuppressedError,
      function(ss) {
        ss.errToObj = ss => "string" === typeof ss ? {
          message: ss
        } : ss || {}, ss.toString = ss => "string" === typeof ss ? ss : null === ss || void 0 === ss ? void 0 : ss.message
      }(bs || (bs = {}));
    class Rs {
      constructor(ss, Cs, ts, ks) {
        this._cachedPath = [], this.parent = ss, this.data = Cs, this._path = ts, this._key = ks
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const Ls = (ss, Cs) => {
      if (Gs(Cs)) return {
        success: !0,
        data: Cs.value
      };
      if (!ss.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const Cs = new Hs(ss.common.issues);
          return this._error = Cs, this._error
        }
      }
    };

    function gs(ss) {
      if (!ss) return {};
      const {
        errorMap: Cs,
        invalid_type_error: ts,
        required_error: ks,
        description: os
      } = ss;
      if (Cs && (ts || ks)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (Cs) return {
        errorMap: Cs,
        description: os
      };
      return {
        errorMap: (Cs, os) => {
          var Es, Ps;
          const {
            message: Os
          } = ss;
          return "invalid_enum_value" === Cs.code ? {
            message: null !== Os && void 0 !== Os ? Os : os.defaultError
          } : "undefined" === typeof os.data ? {
            message: null !== (Es = null !== Os && void 0 !== Os ? Os : ks) && void 0 !== Es ? Es : os.defaultError
          } : "invalid_type" !== Cs.code ? {
            message: os.defaultError
          } : {
            message: null !== (Ps = null !== Os && void 0 !== Os ? Os : ts) && void 0 !== Ps ? Ps : os.defaultError
          }
        },
        description: os
      }
    }
    class Us {
      constructor(ss) {
        this.spa = this.safeParseAsync, this._def = ss, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(ss) {
        return qs(ss.data)
      }
      _getOrReturnCtx(ss, Cs) {
        return Cs || {
          common: ss.parent.common,
          data: ss.data,
          parsedType: qs(ss.data),
          schemaErrorMap: this._def.errorMap,
          path: ss.path,
          parent: ss.parent
        }
      }
      _processInputParams(ss) {
        return {
          status: new Ss,
          ctx: {
            common: ss.parent.common,
            data: ss.data,
            parsedType: qs(ss.data),
            schemaErrorMap: this._def.errorMap,
            path: ss.path,
            parent: ss.parent
          }
        }
      }
      _parseSync(ss) {
        const Cs = this._parse(ss);
        if (as(Cs)) throw new Error("Synchronous parse encountered promise.");
        return Cs
      }
      _parseAsync(ss) {
        const Cs = this._parse(ss);
        return Promise.resolve(Cs)
      }
      parse(ss, Cs) {
        const ts = this.safeParse(ss, Cs);
        if (ts.success) return ts.data;
        throw ts.error
      }
      safeParse(ss, Cs) {
        var ts;
        const ks = {
            common: {
              issues: [],
              async: null !== (ts = null === Cs || void 0 === Cs ? void 0 : Cs.async) && void 0 !== ts && ts,
              contextualErrorMap: null === Cs || void 0 === Cs ? void 0 : Cs.errorMap
            },
            path: (null === Cs || void 0 === Cs ? void 0 : Cs.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: ss,
            parsedType: qs(ss)
          },
          os = this._parseSync({
            data: ss,
            path: ks.path,
            parent: ks
          });
        return Ls(ks, os)
      }
      async parseAsync(ss, Cs) {
        const ts = await this.safeParseAsync(ss, Cs);
        if (ts.success) return ts.data;
        throw ts.error
      }
      async safeParseAsync(ss, Cs) {
        const ts = {
            common: {
              issues: [],
              contextualErrorMap: null === Cs || void 0 === Cs ? void 0 : Cs.errorMap,
              async: !0
            },
            path: (null === Cs || void 0 === Cs ? void 0 : Cs.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: ss,
            parsedType: qs(ss)
          },
          ks = this._parse({
            data: ss,
            path: ts.path,
            parent: ts
          }),
          os = await (as(ks) ? ks : Promise.resolve(ks));
        return Ls(ts, os)
      }
      refine(ss, Cs) {
        const ts = ss => "string" === typeof Cs || "undefined" === typeof Cs ? {
          message: Cs
        } : "function" === typeof Cs ? Cs(ss) : Cs;
        return this._refinement(((Cs, ks) => {
          const os = ss(Cs),
            Es = () => ks.addIssue({
              code: fs.custom,
              ...ts(Cs)
            });
          return "undefined" !== typeof Promise && os instanceof Promise ? os.then((ss => !!ss || (Es(), !1))) : !!os || (Es(), !1)
        }))
      }
      refinement(ss, Cs) {
        return this._refinement(((ts, ks) => !!ss(ts) || (ks.addIssue("function" === typeof Cs ? Cs(ts, ks) : Cs), !1)))
      }
      _refinement(ss) {
        return new gC({
          schema: this,
          typeName: eC.ZodEffects,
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
        return UC.create(this, this._def)
      }
      nullable() {
        return yC.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return MC.create(this, this._def)
      }
      promise() {
        return LC.create(this, this._def)
      }
      or(ss) {
        return AC.create([this, ss], this._def)
      }
      and(ss) {
        return vC.create(this, ss, this._def)
      }
      transform(ss) {
        return new gC({
          ...gs(this._def),
          schema: this,
          typeName: eC.ZodEffects,
          effect: {
            type: "transform",
            transform: ss
          }
        })
      }
      default (ss) {
        const Cs = "function" === typeof ss ? ss : () => ss;
        return new WC({
          ...gs(this._def),
          innerType: this,
          defaultValue: Cs,
          typeName: eC.ZodDefault
        })
      }
      brand() {
        return new QC({
          typeName: eC.ZodBranded,
          type: this,
          ...gs(this._def)
        })
      } catch (ss) {
        const Cs = "function" === typeof ss ? ss : () => ss;
        return new iC({
          ...gs(this._def),
          innerType: this,
          catchValue: Cs,
          typeName: eC.ZodCatch
        })
      }
      describe(ss) {
        return new(0, this.constructor)({
          ...this._def,
          description: ss
        })
      }
      pipe(ss) {
        return JC.create(this, ss)
      }
      readonly() {
        return IC.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const ys = /^c[^\s-]{8,}$/i,
      Ws = /^[0-9a-z]+$/,
      is = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      rs = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      Zs = /^[a-z0-9_-]{21}$/i,
      Qs = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      Is = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let Ys;
    const ds = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      es = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      Ns = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      ms = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      sC = new RegExp(`^${ms}$`);

    function CC(ss) {
      let Cs = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return ss.precision ? Cs = `${Cs}\\.\\d{${ss.precision}}` : null == ss.precision && (Cs = `${Cs}(\\.\\d+)?`), Cs
    }

    function tC(ss) {
      let Cs = `${ms}T${CC(ss)}`;
      const ts = [];
      return ts.push(ss.local ? "Z?" : "Z"), ss.offset && ts.push("([+-]\\d{2}:?\\d{2})"), Cs = `${Cs}(${ts.join("|")})`, new RegExp(`^${Cs}$`)
    }

    function kC(ss, Cs) {
      return !("v4" !== Cs && Cs || !ds.test(ss)) || !("v6" !== Cs && Cs || !es.test(ss))
    }
    class oC extends Us {
      _parse(ss) {
        this._def.coerce && (ss.data = String(ss.data));
        if (this._getType(ss) !== Ds.string) {
          const Cs = this._getOrReturnCtx(ss);
          return As(Cs, {
            code: fs.invalid_type,
            expected: Ds.string,
            received: Cs.parsedType
          }), us
        }
        const Cs = new Ss;
        let ts;
        for (const os of this._def.checks)
          if ("min" === os.kind) ss.data.length < os.value && (ts = this._getOrReturnCtx(ss, ts), As(ts, {
            code: fs.too_small,
            minimum: os.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: os.message
          }), Cs.HH());
          else if ("max" === os.kind) ss.data.length > os.value && (ts = this._getOrReturnCtx(ss, ts), As(ts, {
          code: fs.too_big,
          maximum: os.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: os.message
        }), Cs.HH());
        else if ("length" === os.kind) {
          const ks = ss.data.length > os.value,
            Es = ss.data.length < os.value;
          (ks || Es) && (ts = this._getOrReturnCtx(ss, ts), ks ? As(ts, {
            code: fs.too_big,
            maximum: os.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: os.message
          }) : Es && As(ts, {
            code: fs.too_small,
            minimum: os.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: os.message
          }), Cs.HH())
        } else if ("email" === os.kind) Is.test(ss.data) || (ts = this._getOrReturnCtx(ss, ts), As(ts, {
          validation: "email",
          code: fs.invalid_string,
          message: os.message
        }), Cs.HH());
        else if ("emoji" === os.kind) Ys || (Ys = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), Ys.test(ss.data) || (ts = this._getOrReturnCtx(ss, ts), As(ts, {
          validation: "emoji",
          code: fs.invalid_string,
          message: os.message
        }), Cs.HH());
        else if ("uuid" === os.kind) rs.test(ss.data) || (ts = this._getOrReturnCtx(ss, ts), As(ts, {
          validation: "uuid",
          code: fs.invalid_string,
          message: os.message
        }), Cs.HH());
        else if ("nanoid" === os.kind) Zs.test(ss.data) || (ts = this._getOrReturnCtx(ss, ts), As(ts, {
          validation: "nanoid",
          code: fs.invalid_string,
          message: os.message
        }), Cs.HH());
        else if ("cuid" === os.kind) ys.test(ss.data) || (ts = this._getOrReturnCtx(ss, ts), As(ts, {
          validation: "cuid",
          code: fs.invalid_string,
          message: os.message
        }), Cs.HH());
        else if ("cuid2" === os.kind) Ws.test(ss.data) || (ts = this._getOrReturnCtx(ss, ts), As(ts, {
          validation: "cuid2",
          code: fs.invalid_string,
          message: os.message
        }), Cs.HH());
        else if ("ulid" === os.kind) is.test(ss.data) || (ts = this._getOrReturnCtx(ss, ts), As(ts, {
          validation: "ulid",
          code: fs.invalid_string,
          message: os.message
        }), Cs.HH());
        else if ("url" === os.kind) try {
          new URL(ss.data)
        } catch (ks) {
          ts = this._getOrReturnCtx(ss, ts), As(ts, {
            validation: "url",
            code: fs.invalid_string,
            message: os.message
          }), Cs.HH()
        } else if ("regex" === os.kind) {
          os.regex.lastIndex = 0;
          os.regex.test(ss.data) || (ts = this._getOrReturnCtx(ss, ts), As(ts, {
            validation: "regex",
            code: fs.invalid_string,
            message: os.message
          }), Cs.HH())
        } else if ("trim" === os.kind) ss.data = ss.data.trim();
        else if ("includes" === os.kind) ss.data.includes(os.value, os.position) || (ts = this._getOrReturnCtx(ss, ts), As(ts, {
          code: fs.invalid_string,
          validation: {
            includes: os.value,
            position: os.position
          },
          message: os.message
        }), Cs.HH());
        else if ("toLowerCase" === os.kind) ss.data = ss.data.toLowerCase();
        else if ("toUpperCase" === os.kind) ss.data = ss.data.toUpperCase();
        else if ("startsWith" === os.kind) ss.data.startsWith(os.value) || (ts = this._getOrReturnCtx(ss, ts), As(ts, {
          code: fs.invalid_string,
          validation: {
            startsWith: os.value
          },
          message: os.message
        }), Cs.HH());
        else if ("endsWith" === os.kind) ss.data.endsWith(os.value) || (ts = this._getOrReturnCtx(ss, ts), As(ts, {
          code: fs.invalid_string,
          validation: {
            endsWith: os.value
          },
          message: os.message
        }), Cs.HH());
        else if ("datetime" === os.kind) {
          tC(os).test(ss.data) || (ts = this._getOrReturnCtx(ss, ts), As(ts, {
            code: fs.invalid_string,
            validation: "datetime",
            message: os.message
          }), Cs.HH())
        } else if ("date" === os.kind) {
          sC.test(ss.data) || (ts = this._getOrReturnCtx(ss, ts), As(ts, {
            code: fs.invalid_string,
            validation: "date",
            message: os.message
          }), Cs.HH())
        } else if ("time" === os.kind) {
          new RegExp(`^${CC(os)}$`).test(ss.data) || (ts = this._getOrReturnCtx(ss, ts), As(ts, {
            code: fs.invalid_string,
            validation: "time",
            message: os.message
          }), Cs.HH())
        } else "duration" === os.kind ? Qs.test(ss.data) || (ts = this._getOrReturnCtx(ss, ts), As(ts, {
          validation: "duration",
          code: fs.invalid_string,
          message: os.message
        }), Cs.HH()) : "ip" === os.kind ? kC(ss.data, os.version) || (ts = this._getOrReturnCtx(ss, ts), As(ts, {
          validation: "ip",
          code: fs.invalid_string,
          message: os.message
        }), Cs.HH()) : "base64" === os.kind ? Ns.test(ss.data) || (ts = this._getOrReturnCtx(ss, ts), As(ts, {
          validation: "base64",
          code: fs.invalid_string,
          message: os.message
        }), Cs.HH()) : zs.assertNever(os);
        return {
          status: Cs.value,
          value: ss.data
        }
      }
      _regex(ss, Cs, ts) {
        return this.refinement((Cs => ss.test(Cs)), {
          validation: Cs,
          code: fs.invalid_string,
          ...bs.errToObj(ts)
        })
      }
      _addCheck(ss) {
        return new oC({
          ...this._def,
          checks: [...this._def.checks, ss]
        })
      }
      email(ss) {
        return this._addCheck({
          kind: "email",
          ...bs.errToObj(ss)
        })
      }
      url(ss) {
        return this._addCheck({
          kind: "url",
          ...bs.errToObj(ss)
        })
      }
      emoji(ss) {
        return this._addCheck({
          kind: "emoji",
          ...bs.errToObj(ss)
        })
      }
      uuid(ss) {
        return this._addCheck({
          kind: "uuid",
          ...bs.errToObj(ss)
        })
      }
      nanoid(ss) {
        return this._addCheck({
          kind: "nanoid",
          ...bs.errToObj(ss)
        })
      }
      cuid(ss) {
        return this._addCheck({
          kind: "cuid",
          ...bs.errToObj(ss)
        })
      }
      cuid2(ss) {
        return this._addCheck({
          kind: "cuid2",
          ...bs.errToObj(ss)
        })
      }
      ulid(ss) {
        return this._addCheck({
          kind: "ulid",
          ...bs.errToObj(ss)
        })
      }
      base64(ss) {
        return this._addCheck({
          kind: "base64",
          ...bs.errToObj(ss)
        })
      }
      ip(ss) {
        return this._addCheck({
          kind: "ip",
          ...bs.errToObj(ss)
        })
      }
      datetime(ss) {
        var Cs, ts;
        return "string" === typeof ss ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: ss
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === ss || void 0 === ss ? void 0 : ss.precision) ? null : null === ss || void 0 === ss ? void 0 : ss.precision,
          offset: null !== (Cs = null === ss || void 0 === ss ? void 0 : ss.offset) && void 0 !== Cs && Cs,
          local: null !== (ts = null === ss || void 0 === ss ? void 0 : ss.local) && void 0 !== ts && ts,
          ...bs.errToObj(null === ss || void 0 === ss ? void 0 : ss.message)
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
          ...bs.errToObj(null === ss || void 0 === ss ? void 0 : ss.message)
        })
      }
      duration(ss) {
        return this._addCheck({
          kind: "duration",
          ...bs.errToObj(ss)
        })
      }
      regex(ss, Cs) {
        return this._addCheck({
          kind: "regex",
          regex: ss,
          ...bs.errToObj(Cs)
        })
      }
      includes(ss, Cs) {
        return this._addCheck({
          kind: "includes",
          value: ss,
          position: null === Cs || void 0 === Cs ? void 0 : Cs.position,
          ...bs.errToObj(null === Cs || void 0 === Cs ? void 0 : Cs.message)
        })
      }
      startsWith(ss, Cs) {
        return this._addCheck({
          kind: "startsWith",
          value: ss,
          ...bs.errToObj(Cs)
        })
      }
      endsWith(ss, Cs) {
        return this._addCheck({
          kind: "endsWith",
          value: ss,
          ...bs.errToObj(Cs)
        })
      }
      min(ss, Cs) {
        return this._addCheck({
          kind: "min",
          value: ss,
          ...bs.errToObj(Cs)
        })
      }
      max(ss, Cs) {
        return this._addCheck({
          kind: "max",
          value: ss,
          ...bs.errToObj(Cs)
        })
      }
      length(ss, Cs) {
        return this._addCheck({
          kind: "length",
          value: ss,
          ...bs.errToObj(Cs)
        })
      }
      nonempty(ss) {
        return this.min(1, bs.errToObj(ss))
      }
      trim() {
        return new oC({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new oC({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new oC({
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
        for (const Cs of this._def.checks) "min" === Cs.kind && (null === ss || Cs.value > ss) && (ss = Cs.value);
        return ss
      }
      get maxLength() {
        let ss = null;
        for (const Cs of this._def.checks) "max" === Cs.kind && (null === ss || Cs.value < ss) && (ss = Cs.value);
        return ss
      }
    }

    function EC(ss, Cs) {
      const ts = (ss.toString().split(".")[1] || "").length,
        ks = (Cs.toString().split(".")[1] || "").length,
        os = ts > ks ? ts : ks;
      return parseInt(ss.toFixed(os).replace(".", "")) % parseInt(Cs.toFixed(os).replace(".", "")) / Math.pow(10, os)
    }
    oC.create = ss => {
      var Cs;
      return new oC({
        checks: [],
        typeName: eC.ZodString,
        coerce: null !== (Cs = null === ss || void 0 === ss ? void 0 : ss.coerce) && void 0 !== Cs && Cs,
        ...gs(ss)
      })
    };
    class PC extends Us {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(ss) {
        this._def.coerce && (ss.data = Number(ss.data));
        if (this._getType(ss) !== Ds.number) {
          const Cs = this._getOrReturnCtx(ss);
          return As(Cs, {
            code: fs.invalid_type,
            expected: Ds.number,
            received: Cs.parsedType
          }), us
        }
        let Cs;
        const ts = new Ss;
        for (const ks of this._def.checks)
          if ("int" === ks.kind) zs.isInteger(ss.data) || (Cs = this._getOrReturnCtx(ss, Cs), As(Cs, {
            code: fs.invalid_type,
            expected: "integer",
            received: "float",
            message: ks.message
          }), ts.HH());
          else if ("min" === ks.kind) {
          (ks.inclusive ? ss.data < ks.value : ss.data <= ks.value) && (Cs = this._getOrReturnCtx(ss, Cs), As(Cs, {
            code: fs.too_small,
            minimum: ks.value,
            type: "number",
            inclusive: ks.inclusive,
            exact: !1,
            message: ks.message
          }), ts.HH())
        } else if ("max" === ks.kind) {
          (ks.inclusive ? ss.data > ks.value : ss.data >= ks.value) && (Cs = this._getOrReturnCtx(ss, Cs), As(Cs, {
            code: fs.too_big,
            maximum: ks.value,
            type: "number",
            inclusive: ks.inclusive,
            exact: !1,
            message: ks.message
          }), ts.HH())
        } else "multipleOf" === ks.kind ? 0 !== EC(ss.data, ks.value) && (Cs = this._getOrReturnCtx(ss, Cs), As(Cs, {
          code: fs.not_multiple_of,
          multipleOf: ks.value,
          message: ks.message
        }), ts.HH()) : "finite" === ks.kind ? Number.isFinite(ss.data) || (Cs = this._getOrReturnCtx(ss, Cs), As(Cs, {
          code: fs.not_finite,
          message: ks.message
        }), ts.HH()) : zs.assertNever(ks);
        return {
          status: ts.value,
          value: ss.data
        }
      }
      gte(ss, Cs) {
        return this.setLimit("min", ss, !0, bs.toString(Cs))
      }
      gt(ss, Cs) {
        return this.setLimit("min", ss, !1, bs.toString(Cs))
      }
      lte(ss, Cs) {
        return this.setLimit("max", ss, !0, bs.toString(Cs))
      }
      lt(ss, Cs) {
        return this.setLimit("max", ss, !1, bs.toString(Cs))
      }
      setLimit(ss, Cs, ts, ks) {
        return new PC({
          ...this._def,
          checks: [...this._def.checks, {
            kind: ss,
            value: Cs,
            inclusive: ts,
            message: bs.toString(ks)
          }]
        })
      }
      _addCheck(ss) {
        return new PC({
          ...this._def,
          checks: [...this._def.checks, ss]
        })
      }
      int(ss) {
        return this._addCheck({
          kind: "int",
          message: bs.toString(ss)
        })
      }
      positive(ss) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: bs.toString(ss)
        })
      }
      negative(ss) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: bs.toString(ss)
        })
      }
      nonpositive(ss) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: bs.toString(ss)
        })
      }
      nonnegative(ss) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: bs.toString(ss)
        })
      }
      multipleOf(ss, Cs) {
        return this._addCheck({
          kind: "multipleOf",
          value: ss,
          message: bs.toString(Cs)
        })
      }
      finite(ss) {
        return this._addCheck({
          kind: "finite",
          message: bs.toString(ss)
        })
      }
      safe(ss) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: bs.toString(ss)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: bs.toString(ss)
        })
      }
      get minValue() {
        let ss = null;
        for (const Cs of this._def.checks) "min" === Cs.kind && (null === ss || Cs.value > ss) && (ss = Cs.value);
        return ss
      }
      get maxValue() {
        let ss = null;
        for (const Cs of this._def.checks) "max" === Cs.kind && (null === ss || Cs.value < ss) && (ss = Cs.value);
        return ss
      }
      get isInt() {
        return !!this._def.checks.find((ss => "int" === ss.kind || "multipleOf" === ss.kind && zs.isInteger(ss.value)))
      }
      get isFinite() {
        let ss = null,
          Cs = null;
        for (const ts of this._def.checks) {
          if ("finite" === ts.kind || "int" === ts.kind || "multipleOf" === ts.kind) return !0;
          "min" === ts.kind ? (null === Cs || ts.value > Cs) && (Cs = ts.value) : "max" === ts.kind && (null === ss || ts.value < ss) && (ss = ts.value)
        }
        return Number.isFinite(Cs) && Number.isFinite(ss)
      }
    }
    PC.create = ss => new PC({
      checks: [],
      typeName: eC.ZodNumber,
      coerce: (null === ss || void 0 === ss ? void 0 : ss.coerce) || !1,
      ...gs(ss)
    });
    class OC extends Us {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(ss) {
        this._def.coerce && (ss.data = BigInt(ss.data));
        if (this._getType(ss) !== Ds.bigint) {
          const Cs = this._getOrReturnCtx(ss);
          return As(Cs, {
            code: fs.invalid_type,
            expected: Ds.bigint,
            received: Cs.parsedType
          }), us
        }
        let Cs;
        const ts = new Ss;
        for (const ks of this._def.checks)
          if ("min" === ks.kind) {
            (ks.inclusive ? ss.data < ks.value : ss.data <= ks.value) && (Cs = this._getOrReturnCtx(ss, Cs), As(Cs, {
              code: fs.too_small,
              type: "bigint",
              minimum: ks.value,
              inclusive: ks.inclusive,
              message: ks.message
            }), ts.HH())
          } else if ("max" === ks.kind) {
          (ks.inclusive ? ss.data > ks.value : ss.data >= ks.value) && (Cs = this._getOrReturnCtx(ss, Cs), As(Cs, {
            code: fs.too_big,
            type: "bigint",
            maximum: ks.value,
            inclusive: ks.inclusive,
            message: ks.message
          }), ts.HH())
        } else "multipleOf" === ks.kind ? ss.data % ks.value !== BigInt(0) && (Cs = this._getOrReturnCtx(ss, Cs), As(Cs, {
          code: fs.not_multiple_of,
          multipleOf: ks.value,
          message: ks.message
        }), ts.HH()) : zs.assertNever(ks);
        return {
          status: ts.value,
          value: ss.data
        }
      }
      gte(ss, Cs) {
        return this.setLimit("min", ss, !0, bs.toString(Cs))
      }
      gt(ss, Cs) {
        return this.setLimit("min", ss, !1, bs.toString(Cs))
      }
      lte(ss, Cs) {
        return this.setLimit("max", ss, !0, bs.toString(Cs))
      }
      lt(ss, Cs) {
        return this.setLimit("max", ss, !1, bs.toString(Cs))
      }
      setLimit(ss, Cs, ts, ks) {
        return new OC({
          ...this._def,
          checks: [...this._def.checks, {
            kind: ss,
            value: Cs,
            inclusive: ts,
            message: bs.toString(ks)
          }]
        })
      }
      _addCheck(ss) {
        return new OC({
          ...this._def,
          checks: [...this._def.checks, ss]
        })
      }
      positive(ss) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: bs.toString(ss)
        })
      }
      negative(ss) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: bs.toString(ss)
        })
      }
      nonpositive(ss) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: bs.toString(ss)
        })
      }
      nonnegative(ss) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: bs.toString(ss)
        })
      }
      multipleOf(ss, Cs) {
        return this._addCheck({
          kind: "multipleOf",
          value: ss,
          message: bs.toString(Cs)
        })
      }
      get minValue() {
        let ss = null;
        for (const Cs of this._def.checks) "min" === Cs.kind && (null === ss || Cs.value > ss) && (ss = Cs.value);
        return ss
      }
      get maxValue() {
        let ss = null;
        for (const Cs of this._def.checks) "max" === Cs.kind && (null === ss || Cs.value < ss) && (ss = Cs.value);
        return ss
      }
    }
    OC.create = ss => {
      var Cs;
      return new OC({
        checks: [],
        typeName: eC.ZodBigInt,
        coerce: null !== (Cs = null === ss || void 0 === ss ? void 0 : ss.coerce) && void 0 !== Cs && Cs,
        ...gs(ss)
      })
    };
    class zC extends Us {
      _parse(ss) {
        this._def.coerce && (ss.data = Boolean(ss.data));
        if (this._getType(ss) !== Ds.boolean) {
          const Cs = this._getOrReturnCtx(ss);
          return As(Cs, {
            code: fs.invalid_type,
            expected: Ds.boolean,
            received: Cs.parsedType
          }), us
        }
        return vs(ss.data)
      }
    }
    zC.create = ss => new zC({
      typeName: eC.ZodBoolean,
      coerce: (null === ss || void 0 === ss ? void 0 : ss.coerce) || !1,
      ...gs(ss)
    });
    class hC extends Us {
      _parse(ss) {
        this._def.coerce && (ss.data = new Date(ss.data));
        if (this._getType(ss) !== Ds.date) {
          const Cs = this._getOrReturnCtx(ss);
          return As(Cs, {
            code: fs.invalid_type,
            expected: Ds.date,
            received: Cs.parsedType
          }), us
        }
        if (isNaN(ss.data.getTime())) {
          return As(this._getOrReturnCtx(ss), {
            code: fs.invalid_date
          }), us
        }
        const Cs = new Ss;
        let ts;
        for (const ks of this._def.checks) "min" === ks.kind ? ss.data.getTime() < ks.value && (ts = this._getOrReturnCtx(ss, ts), As(ts, {
          code: fs.too_small,
          message: ks.message,
          inclusive: !0,
          exact: !1,
          minimum: ks.value,
          type: "date"
        }), Cs.HH()) : "max" === ks.kind ? ss.data.getTime() > ks.value && (ts = this._getOrReturnCtx(ss, ts), As(ts, {
          code: fs.too_big,
          message: ks.message,
          inclusive: !0,
          exact: !1,
          maximum: ks.value,
          type: "date"
        }), Cs.HH()) : zs.assertNever(ks);
        return {
          status: Cs.value,
          value: new Date(ss.data.getTime())
        }
      }
      _addCheck(ss) {
        return new hC({
          ...this._def,
          checks: [...this._def.checks, ss]
        })
      }
      min(ss, Cs) {
        return this._addCheck({
          kind: "min",
          value: ss.getTime(),
          message: bs.toString(Cs)
        })
      }
      max(ss, Cs) {
        return this._addCheck({
          kind: "max",
          value: ss.getTime(),
          message: bs.toString(Cs)
        })
      }
      get minDate() {
        let ss = null;
        for (const Cs of this._def.checks) "min" === Cs.kind && (null === ss || Cs.value > ss) && (ss = Cs.value);
        return null != ss ? new Date(ss) : null
      }
      get maxDate() {
        let ss = null;
        for (const Cs of this._def.checks) "max" === Cs.kind && (null === ss || Cs.value < ss) && (ss = Cs.value);
        return null != ss ? new Date(ss) : null
      }
    }
    hC.create = ss => new hC({
      checks: [],
      coerce: (null === ss || void 0 === ss ? void 0 : ss.coerce) || !1,
      typeName: eC.ZodDate,
      ...gs(ss)
    });
    class pC extends Us {
      _parse(ss) {
        if (this._getType(ss) !== Ds.symbol) {
          const Cs = this._getOrReturnCtx(ss);
          return As(Cs, {
            code: fs.invalid_type,
            expected: Ds.symbol,
            received: Cs.parsedType
          }), us
        }
        return vs(ss.data)
      }
    }
    pC.create = ss => new pC({
      typeName: eC.ZodSymbol,
      ...gs(ss)
    });
    class xC extends Us {
      _parse(ss) {
        if (this._getType(ss) !== Ds.undefined) {
          const Cs = this._getOrReturnCtx(ss);
          return As(Cs, {
            code: fs.invalid_type,
            expected: Ds.undefined,
            received: Cs.parsedType
          }), us
        }
        return vs(ss.data)
      }
    }
    xC.create = ss => new xC({
      typeName: eC.ZodUndefined,
      ...gs(ss)
    });
    class DC extends Us {
      _parse(ss) {
        if (this._getType(ss) !== Ds.null) {
          const Cs = this._getOrReturnCtx(ss);
          return As(Cs, {
            code: fs.invalid_type,
            expected: Ds.null,
            received: Cs.parsedType
          }), us
        }
        return vs(ss.data)
      }
    }
    DC.create = ss => new DC({
      typeName: eC.ZodNull,
      ...gs(ss)
    });
    class qC extends Us {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(ss) {
        return vs(ss.data)
      }
    }
    qC.create = ss => new qC({
      typeName: eC.ZodAny,
      ...gs(ss)
    });
    class fC extends Us {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(ss) {
        return vs(ss.data)
      }
    }
    fC.create = ss => new fC({
      typeName: eC.ZodUnknown,
      ...gs(ss)
    });
    class HC extends Us {
      _parse(ss) {
        const Cs = this._getOrReturnCtx(ss);
        return As(Cs, {
          code: fs.invalid_type,
          expected: Ds.never,
          received: Cs.parsedType
        }), us
      }
    }
    HC.create = ss => new HC({
      typeName: eC.ZodNever,
      ...gs(ss)
    });
    class TC extends Us {
      _parse(ss) {
        if (this._getType(ss) !== Ds.undefined) {
          const Cs = this._getOrReturnCtx(ss);
          return As(Cs, {
            code: fs.invalid_type,
            expected: Ds.void,
            received: Cs.parsedType
          }), us
        }
        return vs(ss.data)
      }
    }
    TC.create = ss => new TC({
      typeName: eC.ZodVoid,
      ...gs(ss)
    });
    class MC extends Us {
      _parse(ss) {
        const {
          ctx: Cs,
          status: ts
        } = this._processInputParams(ss), ks = this._def;
        if (Cs.parsedType !== Ds.array) return As(Cs, {
          code: fs.invalid_type,
          expected: Ds.array,
          received: Cs.parsedType
        }), us;
        if (null !== ks.exactLength) {
          const ss = Cs.data.length > ks.exactLength.value,
            os = Cs.data.length < ks.exactLength.value;
          (ss || os) && (As(Cs, {
            code: ss ? fs.too_big : fs.too_small,
            minimum: os ? ks.exactLength.value : void 0,
            maximum: ss ? ks.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: ks.exactLength.message
          }), ts.HH())
        }
        if (null !== ks.minLength && Cs.data.length < ks.minLength.value && (As(Cs, {
            code: fs.too_small,
            minimum: ks.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: ks.minLength.message
          }), ts.HH()), null !== ks.maxLength && Cs.data.length > ks.maxLength.value && (As(Cs, {
            code: fs.too_big,
            maximum: ks.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: ks.maxLength.message
          }), ts.HH()), Cs.common.async) return Promise.all([...Cs.data].map(((ss, ts) => ks.type._parseAsync(new Rs(Cs, ss, Cs.path, ts))))).then((ss => Ss.mergeArray(ts, ss)));
        const os = [...Cs.data].map(((ss, ts) => ks.type._parseSync(new Rs(Cs, ss, Cs.path, ts))));
        return Ss.mergeArray(ts, os)
      }
      get element() {
        return this._def.type
      }
      min(ss, Cs) {
        return new MC({
          ...this._def,
          minLength: {
            value: ss,
            message: bs.toString(Cs)
          }
        })
      }
      max(ss, Cs) {
        return new MC({
          ...this._def,
          maxLength: {
            value: ss,
            message: bs.toString(Cs)
          }
        })
      }
      length(ss, Cs) {
        return new MC({
          ...this._def,
          exactLength: {
            value: ss,
            message: bs.toString(Cs)
          }
        })
      }
      nonempty(ss) {
        return this.min(1, ss)
      }
    }

    function wC(ss) {
      if (ss instanceof XC) {
        const Cs = {};
        for (const ts in ss.shape) {
          const ks = ss.shape[ts];
          Cs[ts] = UC.create(wC(ks))
        }
        return new XC({
          ...ss._def,
          shape: () => Cs
        })
      }
      return ss instanceof MC ? new MC({
        ...ss._def,
        type: wC(ss.element)
      }) : ss instanceof UC ? UC.create(wC(ss.unwrap())) : ss instanceof yC ? yC.create(wC(ss.unwrap())) : ss instanceof lC ? lC.create(ss.items.map((ss => wC(ss)))) : ss
    }
    MC.create = (ss, Cs) => new MC({
      type: ss,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: eC.ZodArray,
      ...gs(Cs)
    });
    class XC extends Us {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const ss = this._def.shape(),
          Cs = zs.objectKeys(ss);
        return this._cached = {
          shape: ss,
          keys: Cs
        }
      }
      _parse(ss) {
        if (this._getType(ss) !== Ds.object) {
          const Cs = this._getOrReturnCtx(ss);
          return As(Cs, {
            code: fs.invalid_type,
            expected: Ds.object,
            received: Cs.parsedType
          }), us
        }
        const {
          status: Cs,
          ctx: ts
        } = this._processInputParams(ss), {
          shape: ks,
          keys: os
        } = this._getCached(), Es = [];
        if (!(this._def.catchall instanceof HC && "strip" === this._def.unknownKeys))
          for (const Os in ts.data) os.includes(Os) || Es.push(Os);
        const Ps = [];
        for (const Os of os) {
          const ss = ks[Os],
            Cs = ts.data[Os];
          Ps.push({
            key: {
              status: "valid",
              value: Os
            },
            value: ss._parse(new Rs(ts, Cs, ts.path, Os)),
            alwaysSet: Os in ts.data
          })
        }
        if (this._def.catchall instanceof HC) {
          const ss = this._def.unknownKeys;
          if ("passthrough" === ss)
            for (const Cs of Es) Ps.push({
              key: {
                status: "valid",
                value: Cs
              },
              value: {
                status: "valid",
                value: ts.data[Cs]
              }
            });
          else if ("strict" === ss) Es.length > 0 && (As(ts, {
            code: fs.unrecognized_keys,
            keys: Es
          }), Cs.HH());
          else if ("strip" !== ss) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const ss = this._def.catchall;
          for (const Cs of Es) {
            const ks = ts.data[Cs];
            Ps.push({
              key: {
                status: "valid",
                value: Cs
              },
              value: ss._parse(new Rs(ts, ks, ts.path, Cs)),
              alwaysSet: Cs in ts.data
            })
          }
        }
        return ts.common.async ? Promise.resolve().then((async () => {
          const ss = [];
          for (const Cs of Ps) {
            const ts = await Cs.key,
              ks = await Cs.value;
            ss.push({
              key: ts,
              value: ks,
              alwaysSet: Cs.alwaysSet
            })
          }
          return ss
        })).then((ss => Ss.mergeObjectSync(Cs, ss))) : Ss.mergeObjectSync(Cs, Ps)
      }
      get shape() {
        return this._def.shape()
      }
      strict(ss) {
        return bs.errToObj, new XC({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== ss ? {
            errorMap: (Cs, ts) => {
              var ks, os, Es, Ps;
              const Os = null !== (Es = null === (os = (ks = this._def).errorMap) || void 0 === os ? void 0 : os.call(ks, Cs, ts).message) && void 0 !== Es ? Es : ts.defaultError;
              return "unrecognized_keys" === Cs.code ? {
                message: null !== (Ps = bs.errToObj(ss).message) && void 0 !== Ps ? Ps : Os
              } : {
                message: Os
              }
            }
          } : {}
        })
      }
      strip() {
        return new XC({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new XC({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(ss) {
        return new XC({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...ss
          })
        })
      }
      merge(ss) {
        return new XC({
          unknownKeys: ss._def.unknownKeys,
          catchall: ss._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...ss._def.shape()
          }),
          typeName: eC.ZodObject
        })
      }
      setKey(ss, Cs) {
        return this.augment({
          [ss]: Cs
        })
      }
      catchall(ss) {
        return new XC({
          ...this._def,
          catchall: ss
        })
      }
      Uq(ss) {
        const Cs = {};
        return zs.objectKeys(ss).forEach((ts => {
          ss[ts] && this.shape[ts] && (Cs[ts] = this.shape[ts])
        })), new XC({
          ...this._def,
          shape: () => Cs
        })
      }
      omit(ss) {
        const Cs = {};
        return zs.objectKeys(this.shape).forEach((ts => {
          ss[ts] || (Cs[ts] = this.shape[ts])
        })), new XC({
          ...this._def,
          shape: () => Cs
        })
      }
      deepPartial() {
        return wC(this)
      }
      partial(ss) {
        const Cs = {};
        return zs.objectKeys(this.shape).forEach((ts => {
          const ks = this.shape[ts];
          ss && !ss[ts] ? Cs[ts] = ks : Cs[ts] = ks.optional()
        })), new XC({
          ...this._def,
          shape: () => Cs
        })
      }
      required(ss) {
        const Cs = {};
        return zs.objectKeys(this.shape).forEach((ts => {
          if (ss && !ss[ts]) Cs[ts] = this.shape[ts];
          else {
            let ss = this.shape[ts];
            for (; ss instanceof UC;) ss = ss._def.innerType;
            Cs[ts] = ss
          }
        })), new XC({
          ...this._def,
          shape: () => Cs
        })
      }
      keyof() {
        return cC(zs.objectKeys(this.shape))
      }
    }
    XC.create = (ss, Cs) => new XC({
      shape: () => ss,
      unknownKeys: "strip",
      catchall: HC.create(),
      typeName: eC.ZodObject,
      ...gs(Cs)
    }), XC.strictCreate = (ss, Cs) => new XC({
      shape: () => ss,
      unknownKeys: "strict",
      catchall: HC.create(),
      typeName: eC.ZodObject,
      ...gs(Cs)
    }), XC.lazycreate = (ss, Cs) => new XC({
      shape: ss,
      unknownKeys: "strip",
      catchall: HC.create(),
      typeName: eC.ZodObject,
      ...gs(Cs)
    });
    class AC extends Us {
      _parse(ss) {
        const {
          ctx: Cs
        } = this._processInputParams(ss), ts = this._def.options;
        if (Cs.common.async) return Promise.all(ts.map((async ss => {
          const ts = {
            ...Cs,
            common: {
              ...Cs.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await ss._parseAsync({
              data: Cs.data,
              path: Cs.path,
              parent: ts
            }),
            ctx: ts
          }
        }))).then((function(ss) {
          for (const Cs of ss)
            if ("valid" === Cs.result.status) return Cs.result;
          for (const ks of ss)
            if ("HH" === ks.result.status) return Cs.common.issues.push(...ks.ctx.common.issues), ks.result;
          const ts = ss.map((ss => new Hs(ss.ctx.common.issues)));
          return As(Cs, {
            code: fs.invalid_union,
            unionErrors: ts
          }), us
        }));
        {
          let ss;
          const ks = [];
          for (const Es of ts) {
            const ts = {
                ...Cs,
                common: {
                  ...Cs.common,
                  issues: []
                },
                parent: null
              },
              os = Es._parseSync({
                data: Cs.data,
                path: Cs.path,
                parent: ts
              });
            if ("valid" === os.status) return os;
            "HH" !== os.status || ss || (ss = {
              result: os,
              ctx: ts
            }), ts.common.issues.length && ks.push(ts.common.issues)
          }
          if (ss) return Cs.common.issues.push(...ss.ctx.common.issues), ss.result;
          const os = ks.map((ss => new Hs(ss)));
          return As(Cs, {
            code: fs.invalid_union,
            unionErrors: os
          }), us
        }
      }
      get options() {
        return this._def.options
      }
    }
    AC.create = (ss, Cs) => new AC({
      options: ss,
      typeName: eC.ZodUnion,
      ...gs(Cs)
    });
    const SC = ss => ss instanceof BC ? SC(ss.schema) : ss instanceof gC ? SC(ss.innerType()) : ss instanceof bC ? [ss.value] : ss instanceof KC ? ss.options : ss instanceof RC ? zs.objectValues(ss.enum) : ss instanceof WC ? SC(ss._def.innerType) : ss instanceof xC ? [void 0] : ss instanceof DC ? [null] : ss instanceof UC ? [void 0, ...SC(ss.unwrap())] : ss instanceof yC ? [null, ...SC(ss.unwrap())] : ss instanceof QC || ss instanceof IC ? SC(ss.unwrap()) : ss instanceof iC ? SC(ss._def.innerType) : [];
    class uC extends Us {
      _parse(ss) {
        const {
          ctx: Cs
        } = this._processInputParams(ss);
        if (Cs.parsedType !== Ds.object) return As(Cs, {
          code: fs.invalid_type,
          expected: Ds.object,
          received: Cs.parsedType
        }), us;
        const ts = this.discriminator,
          ks = Cs.data[ts],
          os = this.optionsMap.get(ks);
        return os ? Cs.common.async ? os._parseAsync({
          data: Cs.data,
          path: Cs.path,
          parent: Cs
        }) : os._parseSync({
          data: Cs.data,
          path: Cs.path,
          parent: Cs
        }) : (As(Cs, {
          code: fs.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [ts]
        }), us)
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
      static create(ss, Cs, ts) {
        const ks = new Map;
        for (const os of Cs) {
          const Cs = SC(os.shape[ss]);
          if (!Cs.length) throw new Error(`A discriminator value for key \`${ss}\` could not be extracted from all schema options`);
          for (const ts of Cs) {
            if (ks.has(ts)) throw new Error(`Discriminator property ${String(ss)} has duplicate value ${String(ts)}`);
            ks.set(ts, os)
          }
        }
        return new uC({
          typeName: eC.ZodDiscriminatedUnion,
          discriminator: ss,
          options: Cs,
          optionsMap: ks,
          ...gs(ts)
        })
      }
    }

    function nC(ss, Cs) {
      const ts = qs(ss),
        ks = qs(Cs);
      if (ss === Cs) return {
        valid: !0,
        data: ss
      };
      if (ts === Ds.object && ks === Ds.object) {
        const ts = zs.objectKeys(Cs),
          ks = zs.objectKeys(ss).filter((ss => -1 !== ts.indexOf(ss))),
          os = {
            ...ss,
            ...Cs
          };
        for (const Es of ks) {
          const ts = nC(ss[Es], Cs[Es]);
          if (!ts.valid) return {
            valid: !1
          };
          os[Es] = ts.data
        }
        return {
          valid: !0,
          data: os
        }
      }
      if (ts === Ds.array && ks === Ds.array) {
        if (ss.length !== Cs.length) return {
          valid: !1
        };
        const ts = [];
        for (let ks = 0; ks < ss.length; ks++) {
          const os = nC(ss[ks], Cs[ks]);
          if (!os.valid) return {
            valid: !1
          };
          ts.push(os.data)
        }
        return {
          valid: !0,
          data: ts
        }
      }
      return ts === Ds.date && ks === Ds.date && +ss === +Cs ? {
        valid: !0,
        data: ss
      } : {
        valid: !1
      }
    }
    class vC extends Us {
      _parse(ss) {
        const {
          status: Cs,
          ctx: ts
        } = this._processInputParams(ss), ks = (ss, ks) => {
          if (ls(ss) || ls(ks)) return us;
          const os = nC(ss.value, ks.value);
          return os.valid ? ((Vs(ss) || Vs(ks)) && Cs.HH(), {
            status: Cs.value,
            value: os.data
          }) : (As(ts, {
            code: fs.invalid_intersection_types
          }), us)
        };
        return ts.common.async ? Promise.all([this._def.left._parseAsync({
          data: ts.data,
          path: ts.path,
          parent: ts
        }), this._def.right._parseAsync({
          data: ts.data,
          path: ts.path,
          parent: ts
        })]).then((ss => {
          let [Cs, ts] = ss;
          return ks(Cs, ts)
        })) : ks(this._def.left._parseSync({
          data: ts.data,
          path: ts.path,
          parent: ts
        }), this._def.right._parseSync({
          data: ts.data,
          path: ts.path,
          parent: ts
        }))
      }
    }
    vC.create = (ss, Cs, ts) => new vC({
      left: ss,
      right: Cs,
      typeName: eC.ZodIntersection,
      ...gs(ts)
    });
    class lC extends Us {
      _parse(ss) {
        const {
          status: Cs,
          ctx: ts
        } = this._processInputParams(ss);
        if (ts.parsedType !== Ds.array) return As(ts, {
          code: fs.invalid_type,
          expected: Ds.array,
          received: ts.parsedType
        }), us;
        if (ts.data.length < this._def.items.length) return As(ts, {
          code: fs.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), us;
        !this._def.rest && ts.data.length > this._def.items.length && (As(ts, {
          code: fs.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), Cs.HH());
        const ks = [...ts.data].map(((ss, Cs) => {
          const ks = this._def.items[Cs] || this._def.rest;
          return ks ? ks._parse(new Rs(ts, ss, ts.path, Cs)) : null
        })).filter((ss => !!ss));
        return ts.common.async ? Promise.all(ks).then((ss => Ss.mergeArray(Cs, ss))) : Ss.mergeArray(Cs, ks)
      }
      get items() {
        return this._def.items
      }
      rest(ss) {
        return new lC({
          ...this._def,
          rest: ss
        })
      }
    }
    lC.create = (ss, Cs) => {
      if (!Array.isArray(ss)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new lC({
        items: ss,
        typeName: eC.ZodTuple,
        rest: null,
        ...gs(Cs)
      })
    };
    class VC extends Us {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(ss) {
        const {
          status: Cs,
          ctx: ts
        } = this._processInputParams(ss);
        if (ts.parsedType !== Ds.object) return As(ts, {
          code: fs.invalid_type,
          expected: Ds.object,
          received: ts.parsedType
        }), us;
        const ks = [],
          os = this._def.keyType,
          Es = this._def.valueType;
        for (const Ps in ts.data) ks.push({
          key: os._parse(new Rs(ts, Ps, ts.path, Ps)),
          value: Es._parse(new Rs(ts, ts.data[Ps], ts.path, Ps)),
          alwaysSet: Ps in ts.data
        });
        return ts.common.async ? Ss.mergeObjectAsync(Cs, ks) : Ss.mergeObjectSync(Cs, ks)
      }
      get element() {
        return this._def.valueType
      }
      static create(ss, Cs, ts) {
        return new VC(Cs instanceof Us ? {
          keyType: ss,
          valueType: Cs,
          typeName: eC.ZodRecord,
          ...gs(ts)
        } : {
          keyType: oC.create(),
          valueType: ss,
          typeName: eC.ZodRecord,
          ...gs(Cs)
        })
      }
    }
    class GC extends Us {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(ss) {
        const {
          status: Cs,
          ctx: ts
        } = this._processInputParams(ss);
        if (ts.parsedType !== Ds.map) return As(ts, {
          code: fs.invalid_type,
          expected: Ds.map,
          received: ts.parsedType
        }), us;
        const ks = this._def.keyType,
          os = this._def.valueType,
          Es = [...ts.data.entries()].map(((ss, Cs) => {
            let [Es, Ps] = ss;
            return {
              key: ks._parse(new Rs(ts, Es, ts.path, [Cs, "key"])),
              value: os._parse(new Rs(ts, Ps, ts.path, [Cs, "value"]))
            }
          }));
        if (ts.common.async) {
          const ss = new Map;
          return Promise.resolve().then((async () => {
            for (const ts of Es) {
              const ks = await ts.key,
                os = await ts.value;
              if ("aborted" === ks.status || "aborted" === os.status) return us;
              "HH" !== ks.status && "HH" !== os.status || Cs.HH(), ss.set(ks.value, os.value)
            }
            return {
              status: Cs.value,
              value: ss
            }
          }))
        } {
          const ss = new Map;
          for (const ts of Es) {
            const ks = ts.key,
              os = ts.value;
            if ("aborted" === ks.status || "aborted" === os.status) return us;
            "HH" !== ks.status && "HH" !== os.status || Cs.HH(), ss.set(ks.value, os.value)
          }
          return {
            status: Cs.value,
            value: ss
          }
        }
      }
    }
    GC.create = (ss, Cs, ts) => new GC({
      valueType: Cs,
      keyType: ss,
      typeName: eC.ZodMap,
      ...gs(ts)
    });
    class aC extends Us {
      _parse(ss) {
        const {
          status: Cs,
          ctx: ts
        } = this._processInputParams(ss);
        if (ts.parsedType !== Ds.set) return As(ts, {
          code: fs.invalid_type,
          expected: Ds.set,
          received: ts.parsedType
        }), us;
        const ks = this._def;
        null !== ks.minSize && ts.data.size < ks.minSize.value && (As(ts, {
          code: fs.too_small,
          minimum: ks.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: ks.minSize.message
        }), Cs.HH()), null !== ks.maxSize && ts.data.size > ks.maxSize.value && (As(ts, {
          code: fs.too_big,
          maximum: ks.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: ks.maxSize.message
        }), Cs.HH());
        const os = this._def.valueType;

        function Es(ss) {
          const ts = new Set;
          for (const ks of ss) {
            if ("aborted" === ks.status) return us;
            "HH" === ks.status && Cs.HH(), ts.add(ks.value)
          }
          return {
            status: Cs.value,
            value: ts
          }
        }
        const Ps = [...ts.data.values()].map(((ss, Cs) => os._parse(new Rs(ts, ss, ts.path, Cs))));
        return ts.common.async ? Promise.all(Ps).then((ss => Es(ss))) : Es(Ps)
      }
      min(ss, Cs) {
        return new aC({
          ...this._def,
          minSize: {
            value: ss,
            message: bs.toString(Cs)
          }
        })
      }
      max(ss, Cs) {
        return new aC({
          ...this._def,
          maxSize: {
            value: ss,
            message: bs.toString(Cs)
          }
        })
      }
      size(ss, Cs) {
        return this.min(ss, Cs).max(ss, Cs)
      }
      nonempty(ss) {
        return this.min(1, ss)
      }
    }
    aC.create = (ss, Cs) => new aC({
      valueType: ss,
      minSize: null,
      maxSize: null,
      typeName: eC.ZodSet,
      ...gs(Cs)
    });
    class FC extends Us {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(ss) {
        const {
          ctx: Cs
        } = this._processInputParams(ss);
        if (Cs.parsedType !== Ds.function) return As(Cs, {
          code: fs.invalid_type,
          expected: Ds.function,
          received: Cs.parsedType
        }), us;

        function ts(ss, ts) {
          return Xs({
            data: ss,
            path: Cs.path,
            errorMaps: [Cs.common.contextualErrorMap, Cs.schemaErrorMap, ws(), Ts].filter((ss => !!ss)),
            issueData: {
              code: fs.invalid_arguments,
              argumentsError: ts
            }
          })
        }

        function ks(ss, ts) {
          return Xs({
            data: ss,
            path: Cs.path,
            errorMaps: [Cs.common.contextualErrorMap, Cs.schemaErrorMap, ws(), Ts].filter((ss => !!ss)),
            issueData: {
              code: fs.invalid_return_type,
              returnTypeError: ts
            }
          })
        }
        const os = {
            errorMap: Cs.common.contextualErrorMap
          },
          Es = Cs.data;
        if (this._def.returns instanceof LC) {
          const ss = this;
          return vs((async function() {
            for (var Cs = arguments.length, Ps = new Array(Cs), Os = 0; Os < Cs; Os++) Ps[Os] = arguments[Os];
            const zs = new Hs([]),
              hs = await ss._def.args.parseAsync(Ps, os).catch((ss => {
                throw zs.addIssue(ts(Ps, ss)), zs
              })),
              ps = await Reflect.apply(Es, this, hs);
            return await ss._def.returns._def.type.parseAsync(ps, os).catch((ss => {
              throw zs.addIssue(ks(ps, ss)), zs
            }))
          }))
        } {
          const ss = this;
          return vs((function() {
            for (var Cs = arguments.length, Ps = new Array(Cs), Os = 0; Os < Cs; Os++) Ps[Os] = arguments[Os];
            const zs = ss._def.args.safeParse(Ps, os);
            if (!zs.success) throw new Hs([ts(Ps, zs.error)]);
            const hs = Reflect.apply(Es, this, zs.data),
              ps = ss._def.returns.safeParse(hs, os);
            if (!ps.success) throw new Hs([ks(hs, ps.error)]);
            return ps.data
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
        for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
        return new FC({
          ...this._def,
          args: lC.create(Cs).rest(fC.create())
        })
      }
      returns(ss) {
        return new FC({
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
      static create(ss, Cs, ts) {
        return new FC({
          args: ss || lC.create([]).rest(fC.create()),
          returns: Cs || fC.create(),
          typeName: eC.ZodFunction,
          ...gs(ts)
        })
      }
    }
    class BC extends Us {
      get schema() {
        return this._def.getter()
      }
      _parse(ss) {
        const {
          ctx: Cs
        } = this._processInputParams(ss);
        return this._def.getter()._parse({
          data: Cs.data,
          path: Cs.path,
          parent: Cs
        })
      }
    }
    BC.create = (ss, Cs) => new BC({
      getter: ss,
      typeName: eC.ZodLazy,
      ...gs(Cs)
    });
    class bC extends Us {
      _parse(ss) {
        if (ss.data !== this._def.value) {
          const Cs = this._getOrReturnCtx(ss);
          return As(Cs, {
            received: Cs.data,
            code: fs.invalid_literal,
            expected: this._def.value
          }), us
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

    function cC(ss, Cs) {
      return new KC({
        values: ss,
        typeName: eC.ZodEnum,
        ...gs(Cs)
      })
    }
    bC.create = (ss, Cs) => new bC({
      value: ss,
      typeName: eC.ZodLiteral,
      ...gs(Cs)
    });
    class KC extends Us {
      constructor() {
        super(...arguments), cs.set(this, void 0)
      }
      _parse(ss) {
        if ("string" !== typeof ss.data) {
          const Cs = this._getOrReturnCtx(ss),
            ts = this._def.values;
          return As(Cs, {
            expected: zs.joinValues(ts),
            received: Cs.parsedType,
            code: fs.invalid_type
          }), us
        }
        if (Fs(this, cs) || Bs(this, cs, new Set(this._def.values)), !Fs(this, cs).has(ss.data)) {
          const Cs = this._getOrReturnCtx(ss),
            ts = this._def.values;
          return As(Cs, {
            received: Cs.data,
            code: fs.invalid_enum_value,
            options: ts
          }), us
        }
        return vs(ss.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const ss = {};
        for (const Cs of this._def.values) ss[Cs] = Cs;
        return ss
      }
      get Values() {
        const ss = {};
        for (const Cs of this._def.values) ss[Cs] = Cs;
        return ss
      }
      get Enum() {
        const ss = {};
        for (const Cs of this._def.values) ss[Cs] = Cs;
        return ss
      }
      extract(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return KC.create(ss, {
          ...this._def,
          ...Cs
        })
      }
      exclude(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return KC.create(this.options.filter((Cs => !ss.includes(Cs))), {
          ...this._def,
          ...Cs
        })
      }
    }
    cs = new WeakMap, KC.create = cC;
    class RC extends Us {
      constructor() {
        super(...arguments), Ks.set(this, void 0)
      }
      _parse(ss) {
        const Cs = zs.getValidEnumValues(this._def.values),
          ts = this._getOrReturnCtx(ss);
        if (ts.parsedType !== Ds.string && ts.parsedType !== Ds.number) {
          const ss = zs.objectValues(Cs);
          return As(ts, {
            expected: zs.joinValues(ss),
            received: ts.parsedType,
            code: fs.invalid_type
          }), us
        }
        if (Fs(this, Ks) || Bs(this, Ks, new Set(zs.getValidEnumValues(this._def.values))), !Fs(this, Ks).has(ss.data)) {
          const ss = zs.objectValues(Cs);
          return As(ts, {
            received: ts.data,
            code: fs.invalid_enum_value,
            options: ss
          }), us
        }
        return vs(ss.data)
      }
      get enum() {
        return this._def.values
      }
    }
    Ks = new WeakMap, RC.create = (ss, Cs) => new RC({
      values: ss,
      typeName: eC.ZodNativeEnum,
      ...gs(Cs)
    });
    class LC extends Us {
      unwrap() {
        return this._def.type
      }
      _parse(ss) {
        const {
          ctx: Cs
        } = this._processInputParams(ss);
        if (Cs.parsedType !== Ds.promise && !1 === Cs.common.async) return As(Cs, {
          code: fs.invalid_type,
          expected: Ds.promise,
          received: Cs.parsedType
        }), us;
        const ts = Cs.parsedType === Ds.promise ? Cs.data : Promise.resolve(Cs.data);
        return vs(ts.then((ss => this._def.type.parseAsync(ss, {
          path: Cs.path,
          errorMap: Cs.common.contextualErrorMap
        }))))
      }
    }
    LC.create = (ss, Cs) => new LC({
      type: ss,
      typeName: eC.ZodPromise,
      ...gs(Cs)
    });
    class gC extends Us {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === eC.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(ss) {
        const {
          status: Cs,
          ctx: ts
        } = this._processInputParams(ss), ks = this._def.effect || null, os = {
          addIssue: ss => {
            As(ts, ss), ss.fatal ? Cs.abort() : Cs.HH()
          },
          get path() {
            return ts.path
          }
        };
        if (os.addIssue = os.addIssue.bind(os), "preprocess" === ks.type) {
          const ss = ks.transform(ts.data, os);
          if (ts.common.async) return Promise.resolve(ss).then((async ss => {
            if ("aborted" === Cs.value) return us;
            const ks = await this._def.schema._parseAsync({
              data: ss,
              path: ts.path,
              parent: ts
            });
            return "aborted" === ks.status ? us : "HH" === ks.status || "HH" === Cs.value ? ns(ks.value) : ks
          }));
          {
            if ("aborted" === Cs.value) return us;
            const ks = this._def.schema._parseSync({
              data: ss,
              path: ts.path,
              parent: ts
            });
            return "aborted" === ks.status ? us : "HH" === ks.status || "HH" === Cs.value ? ns(ks.value) : ks
          }
        }
        if ("refinement" === ks.type) {
          const ss = ss => {
            const Cs = ks.refinement(ss, os);
            if (ts.common.async) return Promise.resolve(Cs);
            if (Cs instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return ss
          };
          if (!1 === ts.common.async) {
            const ks = this._def.schema._parseSync({
              data: ts.data,
              path: ts.path,
              parent: ts
            });
            return "aborted" === ks.status ? us : ("HH" === ks.status && Cs.HH(), ss(ks.value), {
              status: Cs.value,
              value: ks.value
            })
          }
          return this._def.schema._parseAsync({
            data: ts.data,
            path: ts.path,
            parent: ts
          }).then((ts => "aborted" === ts.status ? us : ("HH" === ts.status && Cs.HH(), ss(ts.value).then((() => ({
            status: Cs.value,
            value: ts.value
          }))))))
        }
        if ("transform" === ks.type) {
          if (!1 === ts.common.async) {
            const ss = this._def.schema._parseSync({
              data: ts.data,
              path: ts.path,
              parent: ts
            });
            if (!Gs(ss)) return ss;
            const Es = ks.transform(ss.value, os);
            if (Es instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: Cs.value,
              value: Es
            }
          }
          return this._def.schema._parseAsync({
            data: ts.data,
            path: ts.path,
            parent: ts
          }).then((ss => Gs(ss) ? Promise.resolve(ks.transform(ss.value, os)).then((ss => ({
            status: Cs.value,
            value: ss
          }))) : ss))
        }
        zs.assertNever(ks)
      }
    }
    gC.create = (ss, Cs, ts) => new gC({
      schema: ss,
      typeName: eC.ZodEffects,
      effect: Cs,
      ...gs(ts)
    }), gC.createWithPreprocess = (ss, Cs, ts) => new gC({
      schema: Cs,
      effect: {
        type: "preprocess",
        transform: ss
      },
      typeName: eC.ZodEffects,
      ...gs(ts)
    });
    class UC extends Us {
      _parse(ss) {
        return this._getType(ss) === Ds.undefined ? vs(void 0) : this._def.innerType._parse(ss)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    UC.create = (ss, Cs) => new UC({
      innerType: ss,
      typeName: eC.ZodOptional,
      ...gs(Cs)
    });
    class yC extends Us {
      _parse(ss) {
        return this._getType(ss) === Ds.null ? vs(null) : this._def.innerType._parse(ss)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    yC.create = (ss, Cs) => new yC({
      innerType: ss,
      typeName: eC.ZodNullable,
      ...gs(Cs)
    });
    class WC extends Us {
      _parse(ss) {
        const {
          ctx: Cs
        } = this._processInputParams(ss);
        let ts = Cs.data;
        return Cs.parsedType === Ds.undefined && (ts = this._def.defaultValue()), this._def.innerType._parse({
          data: ts,
          path: Cs.path,
          parent: Cs
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    WC.create = (ss, Cs) => new WC({
      innerType: ss,
      typeName: eC.ZodDefault,
      defaultValue: "function" === typeof Cs.default ? Cs.default : () => Cs.default,
      ...gs(Cs)
    });
    class iC extends Us {
      _parse(ss) {
        const {
          ctx: Cs
        } = this._processInputParams(ss), ts = {
          ...Cs,
          common: {
            ...Cs.common,
            issues: []
          }
        }, ks = this._def.innerType._parse({
          data: ts.data,
          path: ts.path,
          parent: {
            ...ts
          }
        });
        return as(ks) ? ks.then((ss => ({
          status: "valid",
          value: "valid" === ss.status ? ss.value : this._def.catchValue({
            get error() {
              return new Hs(ts.common.issues)
            },
            input: ts.data
          })
        }))) : {
          status: "valid",
          value: "valid" === ks.status ? ks.value : this._def.catchValue({
            get error() {
              return new Hs(ts.common.issues)
            },
            input: ts.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    iC.create = (ss, Cs) => new iC({
      innerType: ss,
      typeName: eC.ZodCatch,
      catchValue: "function" === typeof Cs.catch ? Cs.catch : () => Cs.catch,
      ...gs(Cs)
    });
    class rC extends Us {
      _parse(ss) {
        if (this._getType(ss) !== Ds.nan) {
          const Cs = this._getOrReturnCtx(ss);
          return As(Cs, {
            code: fs.invalid_type,
            expected: Ds.nan,
            received: Cs.parsedType
          }), us
        }
        return {
          status: "valid",
          value: ss.data
        }
      }
    }
    rC.create = ss => new rC({
      typeName: eC.ZodNaN,
      ...gs(ss)
    });
    const ZC = Symbol("zod_brand");
    class QC extends Us {
      _parse(ss) {
        const {
          ctx: Cs
        } = this._processInputParams(ss), ts = Cs.data;
        return this._def.type._parse({
          data: ts,
          path: Cs.path,
          parent: Cs
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class JC extends Us {
      _parse(ss) {
        const {
          status: Cs,
          ctx: ts
        } = this._processInputParams(ss);
        if (ts.common.async) {
          return (async () => {
            const ss = await this._def.in._parseAsync({
              data: ts.data,
              path: ts.path,
              parent: ts
            });
            return "aborted" === ss.status ? us : "HH" === ss.status ? (Cs.HH(), ns(ss.value)) : this._def.out._parseAsync({
              data: ss.value,
              path: ts.path,
              parent: ts
            })
          })()
        } {
          const ss = this._def.in._parseSync({
            data: ts.data,
            path: ts.path,
            parent: ts
          });
          return "aborted" === ss.status ? us : "HH" === ss.status ? (Cs.HH(), {
            status: "HH",
            value: ss.value
          }) : this._def.out._parseSync({
            data: ss.value,
            path: ts.path,
            parent: ts
          })
        }
      }
      static create(ss, Cs) {
        return new JC({
          in: ss,
          out: Cs,
          typeName: eC.ZodPipeline
        })
      }
    }
    class IC extends Us {
      _parse(ss) {
        const Cs = this._def.innerType._parse(ss),
          ts = ss => (Gs(ss) && (ss.value = Object.freeze(ss.value)), ss);
        return as(Cs) ? Cs.then((ss => ts(ss))) : ts(Cs)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function YC(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        ts = arguments.length > 2 ? arguments[2] : void 0;
      return ss ? qC.create().superRefine(((ks, os) => {
        var Es, Ps;
        if (!ss(ks)) {
          const ss = "function" === typeof Cs ? Cs(ks) : "string" === typeof Cs ? {
              message: Cs
            } : Cs,
            Os = null === (Ps = null !== (Es = ss.fatal) && void 0 !== Es ? Es : ts) || void 0 === Ps || Ps,
            zs = "string" === typeof ss ? {
              message: ss
            } : ss;
          os.addIssue({
            code: "custom",
            ...zs,
            fatal: Os
          })
        }
      })) : qC.create()
    }
    IC.create = (ss, Cs) => new IC({
      innerType: ss,
      typeName: eC.ZodReadonly,
      ...gs(Cs)
    });
    const dC = {
      object: XC.lazycreate
    };
    var eC;
    ! function(ss) {
      ss.ZodString = "ZodString", ss.ZodNumber = "ZodNumber", ss.ZodNaN = "ZodNaN", ss.ZodBigInt = "ZodBigInt", ss.ZodBoolean = "ZodBoolean", ss.ZodDate = "ZodDate", ss.ZodSymbol = "ZodSymbol", ss.ZodUndefined = "ZodUndefined", ss.ZodNull = "ZodNull", ss.ZodAny = "ZodAny", ss.ZodUnknown = "ZodUnknown", ss.ZodNever = "ZodNever", ss.ZodVoid = "ZodVoid", ss.ZodArray = "ZodArray", ss.ZodObject = "ZodObject", ss.ZodUnion = "ZodUnion", ss.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", ss.ZodIntersection = "ZodIntersection", ss.ZodTuple = "ZodTuple", ss.ZodRecord = "ZodRecord", ss.ZodMap = "ZodMap", ss.ZodSet = "ZodSet", ss.ZodFunction = "ZodFunction", ss.ZodLazy = "ZodLazy", ss.ZodLiteral = "ZodLiteral", ss.ZodEnum = "ZodEnum", ss.ZodEffects = "ZodEffects", ss.ZodNativeEnum = "ZodNativeEnum", ss.ZodOptional = "ZodOptional", ss.ZodNullable = "ZodNullable", ss.ZodDefault = "ZodDefault", ss.ZodCatch = "ZodCatch", ss.ZodPromise = "ZodPromise", ss.ZodBranded = "ZodBranded", ss.ZodPipeline = "ZodPipeline", ss.ZodReadonly = "ZodReadonly"
    }(eC || (eC = {}));
    const NC = oC.create,
      mC = PC.create,
      jC = rC.create,
      st = OC.create,
      Ct = zC.create,
      tt = hC.create,
      kt = pC.create,
      ot = xC.create,
      Et = DC.create,
      Pt = qC.create,
      Ot = fC.create,
      zt = HC.create,
      ht = TC.create,
      pt = MC.create,
      xt = XC.create,
      Dt = XC.strictCreate,
      qt = AC.create,
      ft = uC.create,
      Ht = vC.create,
      Tt = lC.create,
      Mt = VC.create,
      wt = GC.create,
      Xt = aC.create,
      At = FC.create,
      St = BC.create,
      ut = bC.create,
      nt = KC.create,
      vt = RC.create,
      lt = LC.create,
      Vt = gC.create,
      Gt = UC.create,
      Ft = yC.create,
      Bt = gC.createWithPreprocess,
      bt = JC.create,
      ct = {
        string: ss => oC.create({
          ...ss,
          coerce: !0
        }),
        number: ss => PC.create({
          ...ss,
          coerce: !0
        }),
        boolean: ss => zC.create({
          ...ss,
          coerce: !0
        }),
        bigint: ss => OC.create({
          ...ss,
          coerce: !0
        }),
        date: ss => hC.create({
          ...ss,
          coerce: !0
        })
      },
      Kt = us;
    var Rt, Lt = Object.freeze({
        __proto__: null,
        defaultErrorMap: Ts,
        setErrorMap: function(ss) {
          Ms = ss
        },
        getErrorMap: ws,
        makeIssue: Xs,
        EMPTY_PATH: [],
        addIssueToContext: As,
        ParseStatus: Ss,
        INVALID: us,
        DIRTY: ns,
        OK: vs,
        isAborted: ls,
        isDirty: Vs,
        isValid: Gs,
        isAsync: as,
        get util() {
          return zs
        },
        get objectUtil() {
          return hs
        },
        ZodParsedType: Ds,
        getParsedType: qs,
        ZodType: Us,
        datetimeRegex: tC,
        ZodString: oC,
        ZodNumber: PC,
        ZodBigInt: OC,
        ZodBoolean: zC,
        ZodDate: hC,
        ZodSymbol: pC,
        ZodUndefined: xC,
        ZodNull: DC,
        ZodAny: qC,
        ZodUnknown: fC,
        ZodNever: HC,
        ZodVoid: TC,
        ZodArray: MC,
        ZodObject: XC,
        ZodUnion: AC,
        ZodDiscriminatedUnion: uC,
        ZodIntersection: vC,
        ZodTuple: lC,
        ZodRecord: VC,
        ZodMap: GC,
        ZodSet: aC,
        ZodFunction: FC,
        ZodLazy: BC,
        ZodLiteral: bC,
        ZodEnum: KC,
        ZodNativeEnum: RC,
        ZodPromise: LC,
        ZodEffects: gC,
        ZodTransformer: gC,
        ZodOptional: UC,
        ZodNullable: yC,
        ZodDefault: WC,
        ZodCatch: iC,
        ZodNaN: rC,
        BRAND: ZC,
        ZodBranded: QC,
        ZodPipeline: JC,
        ZodReadonly: IC,
        custom: YC,
        Schema: Us,
        ZodSchema: Us,
        late: dC,
        get ZodFirstPartyTypeKind() {
          return eC
        },
        coerce: ct,
        any: Pt,
        array: pt,
        bigint: st,
        boolean: Ct,
        date: tt,
        discriminatedUnion: ft,
        effect: Vt,
        enum: nt,
        function: At,
        instanceof: function(ss) {
          return YC((Cs => Cs instanceof ss), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${ss.name}`
          })
        },
        intersection: Ht,
        lazy: St,
        literal: ut,
        map: wt,
        nan: jC,
        nativeEnum: vt,
        never: zt,
        null: Et,
        nullable: Ft,
        number: mC,
        object: xt,
        oboolean: () => Ct().optional(),
        onumber: () => mC().optional(),
        optional: Gt,
        ostring: () => NC().optional(),
        pipeline: bt,
        preprocess: Bt,
        promise: lt,
        record: Mt,
        set: Xt,
        strictObject: Dt,
        string: NC,
        symbol: kt,
        transformer: Vt,
        tuple: Tt,
        undefined: ot,
        union: qt,
        unknown: Ot,
        void: ht,
        NEVER: Kt,
        ZodIssueCode: fs,
        quotelessJson: ss => JSON.stringify(ss, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: Hs
      }),
      gt = {
        exports: {}
      };
    var Ut = (Rt || (Rt = 1, function(ss) {
        var Cs = function(ss) {
          var ts = 1e7,
            ks = 9007199254740992,
            os = Ds(ks),
            Es = "0123456789abcdefghijklmnopqrstuvwxyz",
            Ps = "function" === typeof BigInt;

          function Os(ss, Cs, ts, ks) {
            return "undefined" === typeof ss ? Os[0] : "undefined" === typeof Cs || 10 === +Cs && !ts ? ms(ss) : Is(ss, Cs, ts, ks)
          }

          function zs(ss, Cs) {
            this.value = ss, this.sign = Cs, this.isSmall = !1
          }

          function hs(ss) {
            this.value = ss, this.sign = ss < 0, this.isSmall = !0
          }

          function ps(ss) {
            this.value = ss
          }

          function xs(ss) {
            return -ks < ss && ss < ks
          }

          function Ds(ss) {
            return ss < 1e7 ? [ss] : ss < 1e14 ? [ss % 1e7, Math.floor(ss / 1e7)] : [ss % 1e7, Math.floor(ss / 1e7) % 1e7, Math.floor(ss / 1e14)]
          }

          function qs(ss) {
            fs(ss);
            var Cs = ss.length;
            if (Cs < 4 && Bs(ss, os) < 0) switch (Cs) {
              case 0:
                return 0;
              case 1:
                return ss[0];
              case 2:
                return ss[0] + ss[1] * ts;
              default:
                return ss[0] + (ss[1] + ss[2] * ts) * ts
            }
            return ss
          }

          function fs(ss) {
            for (var Cs = ss.length; 0 === ss[--Cs];);
            ss.length = Cs + 1
          }

          function Hs(ss) {
            for (var Cs = new Array(ss), ts = -1; ++ts < ss;) Cs[ts] = 0;
            return Cs
          }

          function Ts(ss) {
            return ss > 0 ? Math.floor(ss) : Math.ceil(ss)
          }

          function Ms(ss, Cs) {
            var ks, os, Es = ss.length,
              Ps = Cs.length,
              Os = new Array(Es),
              zs = 0,
              hs = ts;
            for (os = 0; os < Ps; os++) zs = (ks = ss[os] + Cs[os] + zs) >= hs ? 1 : 0, Os[os] = ks - zs * hs;
            for (; os < Es;) zs = (ks = ss[os] + zs) === hs ? 1 : 0, Os[os++] = ks - zs * hs;
            return zs > 0 && Os.push(zs), Os
          }

          function ws(ss, Cs) {
            return ss.length >= Cs.length ? Ms(ss, Cs) : Ms(Cs, ss)
          }

          function Xs(ss, Cs) {
            var ks, os, Es = ss.length,
              Ps = new Array(Es),
              Os = ts;
            for (os = 0; os < Es; os++) ks = ss[os] - Os + Cs, Cs = Math.floor(ks / Os), Ps[os] = ks - Cs * Os, Cs += 1;
            for (; Cs > 0;) Ps[os++] = Cs % Os, Cs = Math.floor(Cs / Os);
            return Ps
          }

          function As(ss, Cs) {
            var ks, os, Es = ss.length,
              Ps = Cs.length,
              Os = new Array(Es),
              zs = 0,
              hs = ts;
            for (ks = 0; ks < Ps; ks++)(os = ss[ks] - zs - Cs[ks]) < 0 ? (os += hs, zs = 1) : zs = 0, Os[ks] = os;
            for (ks = Ps; ks < Es; ks++) {
              if (!((os = ss[ks] - zs) < 0)) {
                Os[ks++] = os;
                break
              }
              os += hs, Os[ks] = os
            }
            for (; ks < Es; ks++) Os[ks] = ss[ks];
            return fs(Os), Os
          }

          function Ss(ss, Cs, ks) {
            var os, Es, Ps = ss.length,
              Os = new Array(Ps),
              ps = -Cs,
              xs = ts;
            for (os = 0; os < Ps; os++) Es = ss[os] + ps, ps = Math.floor(Es / xs), Es %= xs, Os[os] = Es < 0 ? Es + xs : Es;
            return "number" === typeof(Os = qs(Os)) ? (ks && (Os = -Os), new hs(Os)) : new zs(Os, ks)
          }

          function us(ss, Cs) {
            var ks, os, Es, Ps, Os = ss.length,
              zs = Cs.length,
              hs = Hs(Os + zs),
              ps = ts;
            for (Es = 0; Es < Os; ++Es) {
              Ps = ss[Es];
              for (var xs = 0; xs < zs; ++xs) ks = Ps * Cs[xs] + hs[Es + xs], os = Math.floor(ks / ps), hs[Es + xs] = ks - os * ps, hs[Es + xs + 1] += os
            }
            return fs(hs), hs
          }

          function ns(ss, Cs) {
            var ks, os, Es = ss.length,
              Ps = new Array(Es),
              Os = ts,
              zs = 0;
            for (os = 0; os < Es; os++) ks = ss[os] * Cs + zs, zs = Math.floor(ks / Os), Ps[os] = ks - zs * Os;
            for (; zs > 0;) Ps[os++] = zs % Os, zs = Math.floor(zs / Os);
            return Ps
          }

          function vs(ss, Cs) {
            for (var ts = []; Cs-- > 0;) ts.push(0);
            return ts.concat(ss)
          }

          function ls(ss, Cs) {
            var ts = Math.max(ss.length, Cs.length);
            if (ts <= 30) return us(ss, Cs);
            ts = Math.ceil(ts / 2);
            var ks = ss.slice(ts),
              os = ss.slice(0, ts),
              Es = Cs.slice(ts),
              Ps = Cs.slice(0, ts),
              Os = ls(os, Ps),
              zs = ls(ks, Es),
              hs = ls(ws(os, ks), ws(Ps, Es)),
              ps = ws(ws(Os, vs(As(As(hs, Os), zs), ts)), vs(zs, 2 * ts));
            return fs(ps), ps
          }

          function Vs(ss, Cs, ks) {
            return new zs(ss < ts ? ns(Cs, ss) : us(Cs, Ds(ss)), ks)
          }

          function Gs(ss) {
            var Cs, ks, os, Es, Ps = ss.length,
              Os = Hs(Ps + Ps),
              zs = ts;
            for (os = 0; os < Ps; os++) {
              ks = 0 - (Es = ss[os]) * Es;
              for (var hs = os; hs < Ps; hs++) Cs = Es * ss[hs] * 2 + Os[os + hs] + ks, ks = Math.floor(Cs / zs), Os[os + hs] = Cs - ks * zs;
              Os[os + Ps] = ks
            }
            return fs(Os), Os
          }

          function as(ss, Cs) {
            var ks, os, Es, Ps, Os = ss.length,
              zs = Hs(Os),
              hs = ts;
            for (Es = 0, ks = Os - 1; ks >= 0; --ks) Es = (Ps = Es * hs + ss[ks]) - (os = Ts(Ps / Cs)) * Cs, zs[ks] = 0 | os;
            return [zs, 0 | Es]
          }

          function Fs(ss, Cs) {
            var ks, os = ms(Cs);
            if (Ps) return [new ps(ss.value / os.value), new ps(ss.value % os.value)];
            var Es, xs = ss.value,
              Ms = os.value;
            if (0 === Ms) throw new Error("Cannot divide by zero");
            if (ss.isSmall) return os.isSmall ? [new hs(Ts(xs / Ms)), new hs(xs % Ms)] : [Os[0], ss];
            if (os.isSmall) {
              if (1 === Ms) return [ss, Os[0]];
              if (-1 == Ms) return [ss.lT(), Os[0]];
              var ws = Math.abs(Ms);
              if (ws < ts) {
                Es = qs((ks = as(xs, ws))[0]);
                var Xs = ks[1];
                return ss.sign && (Xs = -Xs), "number" === typeof Es ? (ss.sign !== os.sign && (Es = -Es), [new hs(Es), new hs(Xs)]) : [new zs(Es, ss.sign !== os.sign), new hs(Xs)]
              }
              Ms = Ds(ws)
            }
            var Ss = Bs(xs, Ms);
            if (-1 === Ss) return [Os[0], ss];
            if (0 === Ss) return [Os[ss.sign === os.sign ? 1 : -1], Os[0]];
            ks = xs.length + Ms.length <= 200 ? function(ss, Cs) {
              var ks, os, Es, Ps, Os, zs, hs, ps = ss.length,
                xs = Cs.length,
                Ds = ts,
                fs = Hs(Cs.length),
                Ts = Cs[xs - 1],
                Ms = Math.ceil(Ds / (2 * Ts)),
                ws = ns(ss, Ms),
                Xs = ns(Cs, Ms);
              for (ws.length <= ps && ws.push(0), Xs.push(0), Ts = Xs[xs - 1], os = ps - xs; os >= 0; os--) {
                for (ks = Ds - 1, ws[os + xs] !== Ts && (ks = Math.floor((ws[os + xs] * Ds + ws[os + xs - 1]) / Ts)), Es = 0, Ps = 0, zs = Xs.length, Os = 0; Os < zs; Os++) Es += ks * Xs[Os], hs = Math.floor(Es / Ds), Ps += ws[os + Os] - (Es - hs * Ds), Es = hs, Ps < 0 ? (ws[os + Os] = Ps + Ds, Ps = -1) : (ws[os + Os] = Ps, Ps = 0);
                for (; 0 !== Ps;) {
                  for (ks -= 1, Es = 0, Os = 0; Os < zs; Os++)(Es += ws[os + Os] - Ds + Xs[Os]) < 0 ? (ws[os + Os] = Es + Ds, Es = 0) : (ws[os + Os] = Es, Es = 1);
                  Ps += Es
                }
                fs[os] = ks
              }
              return ws = as(ws, Ms)[0], [qs(fs), qs(ws)]
            }(xs, Ms) : function(ss, Cs) {
              for (var ks, os, Es, Ps, Os, zs = ss.length, hs = Cs.length, ps = [], xs = [], Ds = ts; zs;)
                if (xs.unshift(ss[--zs]), fs(xs), Bs(xs, Cs) < 0) ps.push(0);
                else {
                  Es = xs[(os = xs.length) - 1] * Ds + xs[os - 2], Ps = Cs[hs - 1] * Ds + Cs[hs - 2], os > hs && (Es = (Es + 1) * Ds), ks = Math.ceil(Es / Ps);
                  do {
                    if (Bs(Os = ns(Cs, ks), xs) <= 0) break;
                    ks--
                  } while (ks);
                  ps.push(ks), xs = As(xs, Os)
                } return ps.reverse(), [qs(ps), qs(xs)]
            }(xs, Ms), Es = ks[0];
            var us = ss.sign !== os.sign,
              vs = ks[1],
              ls = ss.sign;
            return "number" === typeof Es ? (us && (Es = -Es), Es = new hs(Es)) : Es = new zs(Es, us), "number" === typeof vs ? (ls && (vs = -vs), vs = new hs(vs)) : vs = new zs(vs, ls), [Es, vs]
          }

          function Bs(ss, Cs) {
            if (ss.length !== Cs.length) return ss.length > Cs.length ? 1 : -1;
            for (var ts = ss.length - 1; ts >= 0; ts--)
              if (ss[ts] !== Cs[ts]) return ss[ts] > Cs[ts] ? 1 : -1;
            return 0
          }

          function bs(ss) {
            var Cs = ss.abs();
            return !Cs.isUnit() && (!!(Cs.equals(2) || Cs.equals(3) || Cs.equals(5)) || !(Cs.isEven() || Cs.isDivisibleBy(3) || Cs.isDivisibleBy(5)) && (!!Cs.lesser(49) || void 0))
          }

          function cs(ss, ts) {
            for (var ks, os, Es, Ps = ss.prev(), Os = Ps, zs = 0; Os.isEven();) Os = Os.divide(2), zs++;
            ss: for (os = 0; os < ts.length; os++)
              if (!ss.lesser(ts[os]) && !(Es = Cs(ts[os]).modPow(Os, ss)).isUnit() && !Es.equals(Ps)) {
                for (ks = zs - 1; 0 != ks; ks--) {
                  if ((Es = Es.square().mod(ss)).isUnit()) return !1;
                  if (Es.equals(Ps)) continue ss
                }
                return !1
              }
            return !0
          }
          zs.prototype = Object.create(Os.prototype), hs.prototype = Object.create(Os.prototype), ps.prototype = Object.create(Os.prototype), zs.prototype.add = function(ss) {
            var Cs = ms(ss);
            if (this.sign !== Cs.sign) return this.subtract(Cs.lT());
            var ts = this.value,
              ks = Cs.value;
            return Cs.isSmall ? new zs(Xs(ts, Math.abs(ks)), this.sign) : new zs(ws(ts, ks), this.sign)
          }, zs.prototype.plus = zs.prototype.add, hs.prototype.add = function(ss) {
            var Cs = ms(ss),
              ts = this.value;
            if (ts < 0 !== Cs.sign) return this.subtract(Cs.lT());
            var ks = Cs.value;
            if (Cs.isSmall) {
              if (xs(ts + ks)) return new hs(ts + ks);
              ks = Ds(Math.abs(ks))
            }
            return new zs(Xs(ks, Math.abs(ts)), ts < 0)
          }, hs.prototype.plus = hs.prototype.add, ps.prototype.add = function(ss) {
            return new ps(this.value + ms(ss).value)
          }, ps.prototype.plus = ps.prototype.add, zs.prototype.subtract = function(ss) {
            var Cs = ms(ss);
            if (this.sign !== Cs.sign) return this.add(Cs.lT());
            var ts = this.value,
              ks = Cs.value;
            return Cs.isSmall ? Ss(ts, Math.abs(ks), this.sign) : function(ss, Cs, ts) {
              var ks;
              return Bs(ss, Cs) >= 0 ? ks = As(ss, Cs) : (ks = As(Cs, ss), ts = !ts), "number" === typeof(ks = qs(ks)) ? (ts && (ks = -ks), new hs(ks)) : new zs(ks, ts)
            }(ts, ks, this.sign)
          }, zs.prototype.minus = zs.prototype.subtract, hs.prototype.subtract = function(ss) {
            var Cs = ms(ss),
              ts = this.value;
            if (ts < 0 !== Cs.sign) return this.add(Cs.lT());
            var ks = Cs.value;
            return Cs.isSmall ? new hs(ts - ks) : Ss(ks, Math.abs(ts), ts >= 0)
          }, hs.prototype.minus = hs.prototype.subtract, ps.prototype.subtract = function(ss) {
            return new ps(this.value - ms(ss).value)
          }, ps.prototype.minus = ps.prototype.subtract, zs.prototype.lT = function() {
            return new zs(this.value, !this.sign)
          }, hs.prototype.lT = function() {
            var ss = this.sign,
              Cs = new hs(-this.value);
            return Cs.sign = !ss, Cs
          }, ps.prototype.lT = function() {
            return new ps(-this.value)
          }, zs.prototype.abs = function() {
            return new zs(this.value, !1)
          }, hs.prototype.abs = function() {
            return new hs(Math.abs(this.value))
          }, ps.prototype.abs = function() {
            return new ps(this.value >= 0 ? this.value : -this.value)
          }, zs.prototype.multiply = function(ss) {
            var Cs, ks, os, Es = ms(ss),
              Ps = this.value,
              hs = Es.value,
              ps = this.sign !== Es.sign;
            if (Es.isSmall) {
              if (0 === hs) return Os[0];
              if (1 === hs) return this;
              if (-1 === hs) return this.lT();
              if ((Cs = Math.abs(hs)) < ts) return new zs(ns(Ps, Cs), ps);
              hs = Ds(Cs)
            }
            return ks = Ps.length, os = hs.length, new zs(-.012 * ks - .012 * os + 15e-6 * ks * os > 0 ? ls(Ps, hs) : us(Ps, hs), ps)
          }, zs.prototype.times = zs.prototype.multiply, hs.prototype._multiplyBySmall = function(ss) {
            return xs(ss.value * this.value) ? new hs(ss.value * this.value) : Vs(Math.abs(ss.value), Ds(Math.abs(this.value)), this.sign !== ss.sign)
          }, zs.prototype._multiplyBySmall = function(ss) {
            return 0 === ss.value ? Os[0] : 1 === ss.value ? this : -1 === ss.value ? this.lT() : Vs(Math.abs(ss.value), this.value, this.sign !== ss.sign)
          }, hs.prototype.multiply = function(ss) {
            return ms(ss)._multiplyBySmall(this)
          }, hs.prototype.times = hs.prototype.multiply, ps.prototype.multiply = function(ss) {
            return new ps(this.value * ms(ss).value)
          }, ps.prototype.times = ps.prototype.multiply, zs.prototype.square = function() {
            return new zs(Gs(this.value), !1)
          }, hs.prototype.square = function() {
            var ss = this.value * this.value;
            return xs(ss) ? new hs(ss) : new zs(Gs(Ds(Math.abs(this.value))), !1)
          }, ps.prototype.square = function(ss) {
            return new ps(this.value * this.value)
          }, zs.prototype.divmod = function(ss) {
            var Cs = Fs(this, ss);
            return {
              quotient: Cs[0],
              remainder: Cs[1]
            }
          }, ps.prototype.divmod = hs.prototype.divmod = zs.prototype.divmod, zs.prototype.divide = function(ss) {
            return Fs(this, ss)[0]
          }, ps.prototype.over = ps.prototype.divide = function(ss) {
            return new ps(this.value / ms(ss).value)
          }, hs.prototype.over = hs.prototype.divide = zs.prototype.over = zs.prototype.divide, zs.prototype.mod = function(ss) {
            return Fs(this, ss)[1]
          }, ps.prototype.mod = ps.prototype.remainder = function(ss) {
            return new ps(this.value % ms(ss).value)
          }, hs.prototype.remainder = hs.prototype.mod = zs.prototype.remainder = zs.prototype.mod, zs.prototype.pow = function(ss) {
            var Cs, ts, ks, os = ms(ss),
              Es = this.value,
              Ps = os.value;
            if (0 === Ps) return Os[1];
            if (0 === Es) return Os[0];
            if (1 === Es) return Os[1];
            if (-1 === Es) return os.isEven() ? Os[1] : Os[-1];
            if (os.sign) return Os[0];
            if (!os.isSmall) throw new Error("The exponent " + os.toString() + " is too large.");
            if (this.isSmall && xs(Cs = Math.pow(Es, Ps))) return new hs(Ts(Cs));
            for (ts = this, ks = Os[1]; !0 & Ps && (ks = ks.times(ts), --Ps), 0 !== Ps;) Ps /= 2, ts = ts.square();
            return ks
          }, hs.prototype.pow = zs.prototype.pow, ps.prototype.pow = function(ss) {
            var Cs = ms(ss),
              ts = this.value,
              ks = Cs.value,
              os = BigInt(0),
              Es = BigInt(1),
              Ps = BigInt(2);
            if (ks === os) return Os[1];
            if (ts === os) return Os[0];
            if (ts === Es) return Os[1];
            if (ts === BigInt(-1)) return Cs.isEven() ? Os[1] : Os[-1];
            if (Cs.isNegative()) return new ps(os);
            for (var zs = this, hs = Os[1];
              (ks & Es) === Es && (hs = hs.times(zs), --ks), ks !== os;) ks /= Ps, zs = zs.square();
            return hs
          }, zs.prototype.modPow = function(ss, Cs) {
            if (ss = ms(ss), (Cs = ms(Cs)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var ts = Os[1],
              ks = this.mod(Cs);
            for (ss.isNegative() && (ss = ss.multiply(Os[-1]), ks = ks.modInv(Cs)); ss.isPositive();) {
              if (ks.isZero()) return Os[0];
              ss.isOdd() && (ts = ts.multiply(ks).mod(Cs)), ss = ss.divide(2), ks = ks.square().mod(Cs)
            }
            return ts
          }, ps.prototype.modPow = hs.prototype.modPow = zs.prototype.modPow, zs.prototype.compareAbs = function(ss) {
            var Cs = ms(ss),
              ts = this.value,
              ks = Cs.value;
            return Cs.isSmall ? 1 : Bs(ts, ks)
          }, hs.prototype.compareAbs = function(ss) {
            var Cs = ms(ss),
              ts = Math.abs(this.value),
              ks = Cs.value;
            return Cs.isSmall ? ts === (ks = Math.abs(ks)) ? 0 : ts > ks ? 1 : -1 : -1
          }, ps.prototype.compareAbs = function(ss) {
            var Cs = this.value,
              ts = ms(ss).value;
            return (Cs = Cs >= 0 ? Cs : -Cs) === (ts = ts >= 0 ? ts : -ts) ? 0 : Cs > ts ? 1 : -1
          }, zs.prototype.compare = function(ss) {
            if (ss === 1 / 0) return -1;
            if (ss === -1 / 0) return 1;
            var Cs = ms(ss),
              ts = this.value,
              ks = Cs.value;
            return this.sign !== Cs.sign ? Cs.sign ? 1 : -1 : Cs.isSmall ? this.sign ? -1 : 1 : Bs(ts, ks) * (this.sign ? -1 : 1)
          }, zs.prototype.compareTo = zs.prototype.compare, hs.prototype.compare = function(ss) {
            if (ss === 1 / 0) return -1;
            if (ss === -1 / 0) return 1;
            var Cs = ms(ss),
              ts = this.value,
              ks = Cs.value;
            return Cs.isSmall ? ts == ks ? 0 : ts > ks ? 1 : -1 : ts < 0 !== Cs.sign ? ts < 0 ? -1 : 1 : ts < 0 ? 1 : -1
          }, hs.prototype.compareTo = hs.prototype.compare, ps.prototype.compare = function(ss) {
            if (ss === 1 / 0) return -1;
            if (ss === -1 / 0) return 1;
            var Cs = this.value,
              ts = ms(ss).value;
            return Cs === ts ? 0 : Cs > ts ? 1 : -1
          }, ps.prototype.compareTo = ps.prototype.compare, zs.prototype.equals = function(ss) {
            return 0 === this.compare(ss)
          }, ps.prototype.eq = ps.prototype.equals = hs.prototype.eq = hs.prototype.equals = zs.prototype.eq = zs.prototype.equals, zs.prototype.notEquals = function(ss) {
            return 0 !== this.compare(ss)
          }, ps.prototype.neq = ps.prototype.notEquals = hs.prototype.neq = hs.prototype.notEquals = zs.prototype.neq = zs.prototype.notEquals, zs.prototype.greater = function(ss) {
            return this.compare(ss) > 0
          }, ps.prototype.gt = ps.prototype.greater = hs.prototype.gt = hs.prototype.greater = zs.prototype.gt = zs.prototype.greater, zs.prototype.lesser = function(ss) {
            return this.compare(ss) < 0
          }, ps.prototype.lt = ps.prototype.lesser = hs.prototype.lt = hs.prototype.lesser = zs.prototype.lt = zs.prototype.lesser, zs.prototype.greaterOrEquals = function(ss) {
            return this.compare(ss) >= 0
          }, ps.prototype.geq = ps.prototype.greaterOrEquals = hs.prototype.geq = hs.prototype.greaterOrEquals = zs.prototype.geq = zs.prototype.greaterOrEquals, zs.prototype.lesserOrEquals = function(ss) {
            return this.compare(ss) <= 0
          }, ps.prototype.leq = ps.prototype.lesserOrEquals = hs.prototype.leq = hs.prototype.lesserOrEquals = zs.prototype.leq = zs.prototype.lesserOrEquals, zs.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, hs.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, ps.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, zs.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, hs.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, ps.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, zs.prototype.isPositive = function() {
            return !this.sign
          }, hs.prototype.isPositive = function() {
            return this.value > 0
          }, ps.prototype.isPositive = hs.prototype.isPositive, zs.prototype.isNegative = function() {
            return this.sign
          }, hs.prototype.isNegative = function() {
            return this.value < 0
          }, ps.prototype.isNegative = hs.prototype.isNegative, zs.prototype.isUnit = function() {
            return !1
          }, hs.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, ps.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, zs.prototype.isZero = function() {
            return !1
          }, hs.prototype.isZero = function() {
            return 0 === this.value
          }, ps.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, zs.prototype.isDivisibleBy = function(ss) {
            var Cs = ms(ss);
            return !Cs.isZero() && (!!Cs.isUnit() || (0 === Cs.compareAbs(2) ? this.isEven() : this.mod(Cs).isZero()))
          }, ps.prototype.isDivisibleBy = hs.prototype.isDivisibleBy = zs.prototype.isDivisibleBy, zs.prototype.isPrime = function(ts) {
            var ks = bs(this);
            if (ks !== ss) return ks;
            var os = this.abs(),
              Es = os.bitLength();
            if (Es <= 64) return cs(os, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var Ps = Math.log(2) * Es.toJSNumber(), Os = Math.ceil(!0 === ts ? 2 * Math.pow(Ps, 2) : Ps), zs = [], hs = 0; hs < Os; hs++) zs.push(Cs(hs + 2));
            return cs(os, zs)
          }, ps.prototype.isPrime = hs.prototype.isPrime = zs.prototype.isPrime, zs.prototype.isProbablePrime = function(ts, ks) {
            var os = bs(this);
            if (os !== ss) return os;
            for (var Es = this.abs(), Ps = ts === ss ? 5 : ts, Os = [], zs = 0; zs < Ps; zs++) Os.push(Cs.randBetween(2, Es.minus(2), ks));
            return cs(Es, Os)
          }, ps.prototype.isProbablePrime = hs.prototype.isProbablePrime = zs.prototype.isProbablePrime, zs.prototype.modInv = function(ss) {
            for (var ts, ks, os, Es = Cs.zero, Ps = Cs.one, Os = ms(ss), zs = this.abs(); !zs.isZero();) ts = Os.divide(zs), ks = Es, os = Os, Es = Ps, Os = zs, Ps = ks.subtract(ts.multiply(Ps)), zs = os.subtract(ts.multiply(zs));
            if (!Os.isUnit()) throw new Error(this.toString() + " and " + ss.toString() + " are not co-prime");
            return -1 === Es.compare(0) && (Es = Es.add(ss)), this.isNegative() ? Es.lT() : Es
          }, ps.prototype.modInv = hs.prototype.modInv = zs.prototype.modInv, zs.prototype.next = function() {
            var ss = this.value;
            return this.sign ? Ss(ss, 1, this.sign) : new zs(Xs(ss, 1), this.sign)
          }, hs.prototype.next = function() {
            var ss = this.value;
            return ss + 1 < ks ? new hs(ss + 1) : new zs(os, !1)
          }, ps.prototype.next = function() {
            return new ps(this.value + BigInt(1))
          }, zs.prototype.prev = function() {
            var ss = this.value;
            return this.sign ? new zs(Xs(ss, 1), !0) : Ss(ss, 1, this.sign)
          }, hs.prototype.prev = function() {
            var ss = this.value;
            return ss - 1 > -ks ? new hs(ss - 1) : new zs(os, !0)
          }, ps.prototype.prev = function() {
            return new ps(this.value - BigInt(1))
          };
          for (var Ks = [1]; 2 * Ks[Ks.length - 1] <= ts;) Ks.push(2 * Ks[Ks.length - 1]);
          var Rs = Ks.length,
            Ls = Ks[Rs - 1];

          function gs(ss) {
            return Math.abs(ss) <= ts
          }

          function Us(ss, ts, ks) {
            ts = ms(ts);
            for (var os = ss.isNegative(), Es = ts.isNegative(), Ps = os ? ss.not() : ss, Os = Es ? ts.not() : ts, zs = 0, hs = 0, ps = null, xs = null, Ds = []; !Ps.isZero() || !Os.isZero();) zs = (ps = Fs(Ps, Ls))[1].toJSNumber(), os && (zs = Ls - 1 - zs), hs = (xs = Fs(Os, Ls))[1].toJSNumber(), Es && (hs = Ls - 1 - hs), Ps = ps[0], Os = xs[0], Ds.push(ks(zs, hs));
            for (var qs = 0 !== ks(os ? 1 : 0, Es ? 1 : 0) ? Cs(-1) : Cs(0), fs = Ds.length - 1; fs >= 0; fs -= 1) qs = qs.multiply(Ls).add(Cs(Ds[fs]));
            return qs
          }
          zs.prototype.shiftLeft = function(ss) {
            var Cs = ms(ss).toJSNumber();
            if (!gs(Cs)) throw new Error(String(Cs) + " is too large for shifting.");
            if (Cs < 0) return this.shiftRight(-Cs);
            var ts = this;
            if (ts.isZero()) return ts;
            for (; Cs >= Rs;) ts = ts.multiply(Ls), Cs -= Rs - 1;
            return ts.multiply(Ks[Cs])
          }, ps.prototype.shiftLeft = hs.prototype.shiftLeft = zs.prototype.shiftLeft, zs.prototype.shiftRight = function(ss) {
            var Cs, ts = ms(ss).toJSNumber();
            if (!gs(ts)) throw new Error(String(ts) + " is too large for shifting.");
            if (ts < 0) return this.shiftLeft(-ts);
            for (var ks = this; ts >= Rs;) {
              if (ks.isZero() || ks.isNegative() && ks.isUnit()) return ks;
              ks = (Cs = Fs(ks, Ls))[1].isNegative() ? Cs[0].prev() : Cs[0], ts -= Rs - 1
            }
            return (Cs = Fs(ks, Ks[ts]))[1].isNegative() ? Cs[0].prev() : Cs[0]
          }, ps.prototype.shiftRight = hs.prototype.shiftRight = zs.prototype.shiftRight, zs.prototype.not = function() {
            return this.lT().prev()
          }, ps.prototype.not = hs.prototype.not = zs.prototype.not, zs.prototype.and = function(ss) {
            return Us(this, ss, (function(ss, Cs) {
              return ss & Cs
            }))
          }, ps.prototype.and = hs.prototype.and = zs.prototype.and, zs.prototype.or = function(ss) {
            return Us(this, ss, (function(ss, Cs) {
              return ss | Cs
            }))
          }, ps.prototype.or = hs.prototype.or = zs.prototype.or, zs.prototype.xor = function(ss) {
            return Us(this, ss, (function(ss, Cs) {
              return ss ^ Cs
            }))
          }, ps.prototype.xor = hs.prototype.xor = zs.prototype.xor;
          var ys = 1 << 30;

          function Ws(ss) {
            var Cs = ss.value,
              ks = "number" === typeof Cs ? Cs | ys : "bigint" === typeof Cs ? Cs | BigInt(ys) : Cs[0] + Cs[1] * ts | 1073758208;
            return ks & -ks
          }

          function is(ss, ts) {
            if (ts.compareTo(ss) <= 0) {
              var ks = is(ss, ts.square(ts)),
                os = ks.p,
                Es = ks.e,
                Ps = os.multiply(ts);
              return Ps.compareTo(ss) <= 0 ? {
                p: Ps,
                e: 2 * Es + 1
              } : {
                p: os,
                e: 2 * Es
              }
            }
            return {
              p: Cs(1),
              e: 0
            }
          }

          function rs(ss, Cs) {
            return ss = ms(ss), Cs = ms(Cs), ss.greater(Cs) ? ss : Cs
          }

          function Zs(ss, Cs) {
            return ss = ms(ss), Cs = ms(Cs), ss.lesser(Cs) ? ss : Cs
          }

          function Qs(ss, Cs) {
            if (ss = ms(ss).abs(), Cs = ms(Cs).abs(), ss.equals(Cs)) return ss;
            if (ss.isZero()) return Cs;
            if (Cs.isZero()) return ss;
            for (var ts, ks, os = Os[1]; ss.isEven() && Cs.isEven();) ts = Zs(Ws(ss), Ws(Cs)), ss = ss.divide(ts), Cs = Cs.divide(ts), os = os.multiply(ts);
            for (; ss.isEven();) ss = ss.divide(Ws(ss));
            do {
              for (; Cs.isEven();) Cs = Cs.divide(Ws(Cs));
              ss.greater(Cs) && (ks = Cs, Cs = ss, ss = ks), Cs = Cs.subtract(ss)
            } while (!Cs.isZero());
            return os.isUnit() ? ss : ss.multiply(os)
          }
          zs.prototype.bitLength = function() {
            var ss = this;
            return ss.compareTo(Cs(0)) < 0 && (ss = ss.lT().subtract(Cs(1))), 0 === ss.compareTo(Cs(0)) ? Cs(0) : Cs(is(ss, Cs(2)).e).add(Cs(1))
          }, ps.prototype.bitLength = hs.prototype.bitLength = zs.prototype.bitLength;
          var Is = function(ss, Cs, ts, ks) {
            ts = ts || Es, ss = String(ss), ks || (ss = ss.toLowerCase(), ts = ts.toLowerCase());
            var os, Ps = ss.length,
              Os = Math.abs(Cs),
              zs = {};
            for (os = 0; os < ts.length; os++) zs[ts[os]] = os;
            for (os = 0; os < Ps; os++)
              if ("-" !== (xs = ss[os]) && xs in zs && zs[xs] >= Os) {
                if ("1" === xs && 1 === Os) continue;
                throw new Error(xs + " is not a valid digit in base " + Cs + ".")
              } Cs = ms(Cs);
            var hs = [],
              ps = "-" === ss[0];
            for (os = ps ? 1 : 0; os < ss.length; os++) {
              var xs;
              if ((xs = ss[os]) in zs) hs.push(ms(zs[xs]));
              else {
                if ("<" !== xs) throw new Error(xs + " is not a valid character");
                var Ds = os;
                do {
                  os++
                } while (">" !== ss[os] && os < ss.length);
                hs.push(ms(ss.slice(Ds + 1, os)))
              }
            }
            return Ys(hs, Cs, ps)
          };

          function Ys(ss, Cs, ts) {
            var ks, os = Os[0],
              Es = Os[1];
            for (ks = ss.length - 1; ks >= 0; ks--) os = os.add(ss[ks].times(Es)), Es = Es.times(Cs);
            return ts ? os.lT() : os
          }

          function ds(ss, ts) {
            if ((ts = Cs(ts)).isZero()) {
              if (ss.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (ts.equals(-1)) {
              if (ss.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (ss.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-ss.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var ks = Array.apply(null, Array(ss.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return ks.unshift([1]), {
                value: [].concat.apply([], ks),
                isNegative: !1
              }
            }
            var os = !1;
            if (ss.isNegative() && ts.isPositive() && (os = !0, ss = ss.abs()), ts.isUnit()) return ss.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(ss.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: os
            };
            for (var Es, Ps = [], Os = ss; Os.isNegative() || Os.compareAbs(ts) >= 0;) {
              Es = Os.divmod(ts), Os = Es.quotient;
              var zs = Es.remainder;
              zs.isNegative() && (zs = ts.minus(zs).abs(), Os = Os.next()), Ps.push(zs.toJSNumber())
            }
            return Ps.push(Os.toJSNumber()), {
              value: Ps.reverse(),
              isNegative: os
            }
          }

          function es(ss, Cs, ts) {
            var ks = ds(ss, Cs);
            return (ks.isNegative ? "-" : "") + ks.value.map((function(ss) {
              return function(ss, Cs) {
                return ss < (Cs = Cs || Es).length ? Cs[ss] : "<" + ss + ">"
              }(ss, ts)
            })).join("")
          }

          function Ns(ss) {
            if (xs(+ss)) {
              var Cs = +ss;
              if (Cs === Ts(Cs)) return Ps ? new ps(BigInt(Cs)) : new hs(Cs);
              throw new Error("Invalid integer: " + ss)
            }
            var ts = "-" === ss[0];
            ts && (ss = ss.slice(1));
            var ks = ss.split(/e/i);
            if (ks.length > 2) throw new Error("Invalid integer: " + ks.join("e"));
            if (2 === ks.length) {
              var os = ks[1];
              if ("+" === os[0] && (os = os.slice(1)), (os = +os) !== Ts(os) || !xs(os)) throw new Error("Invalid integer: " + os + " is not a valid exponent.");
              var Es = ks[0],
                Os = Es.indexOf(".");
              if (Os >= 0 && (os -= Es.length - Os - 1, Es = Es.slice(0, Os) + Es.slice(Os + 1)), os < 0) throw new Error("Cannot include negative exponent part for integers");
              ss = Es += new Array(os + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(ss)) throw new Error("Invalid integer: " + ss);
            if (Ps) return new ps(BigInt(ts ? "-" + ss : ss));
            for (var Ds = [], qs = ss.length, Hs = qs - 7; qs > 0;) Ds.push(+ss.slice(Hs, qs)), (Hs -= 7) < 0 && (Hs = 0), qs -= 7;
            return fs(Ds), new zs(Ds, ts)
          }

          function ms(ss) {
            return "number" === typeof ss ? function(ss) {
              if (Ps) return new ps(BigInt(ss));
              if (xs(ss)) {
                if (ss !== Ts(ss)) throw new Error(ss + " is not an integer.");
                return new hs(ss)
              }
              return Ns(ss.toString())
            }(ss) : "string" === typeof ss ? Ns(ss) : "bigint" === typeof ss ? new ps(ss) : ss
          }
          zs.prototype.toArray = function(ss) {
            return ds(this, ss)
          }, hs.prototype.toArray = function(ss) {
            return ds(this, ss)
          }, ps.prototype.toArray = function(ss) {
            return ds(this, ss)
          }, zs.prototype.toString = function(Cs, ts) {
            if (Cs === ss && (Cs = 10), 10 !== Cs || ts) return es(this, Cs, ts);
            for (var ks, os = this.value, Es = os.length, Ps = String(os[--Es]); --Es >= 0;) ks = String(os[Es]), Ps += "0000000".slice(ks.length) + ks;
            return (this.sign ? "-" : "") + Ps
          }, hs.prototype.toString = function(Cs, ts) {
            return Cs === ss && (Cs = 10), 10 != Cs || ts ? es(this, Cs, ts) : String(this.value)
          }, ps.prototype.toString = hs.prototype.toString, ps.prototype.toJSON = zs.prototype.toJSON = hs.prototype.toJSON = function() {
            return this.toString()
          }, zs.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, zs.prototype.toJSNumber = zs.prototype.valueOf, hs.prototype.valueOf = function() {
            return this.value
          }, hs.prototype.toJSNumber = hs.prototype.valueOf, ps.prototype.valueOf = ps.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var sC = 0; sC < 1e3; sC++) Os[sC] = ms(sC), sC > 0 && (Os[-sC] = ms(-sC));
          return Os.one = Os[1], Os.zero = Os[0], Os.minusOne = Os[-1], Os.max = rs, Os.min = Zs, Os.gcd = Qs, Os.lcm = function(ss, Cs) {
            return ss = ms(ss).abs(), Cs = ms(Cs).abs(), ss.divide(Qs(ss, Cs)).multiply(Cs)
          }, Os.isInstance = function(ss) {
            return ss instanceof zs || ss instanceof hs || ss instanceof ps
          }, Os.randBetween = function(ss, Cs, ks) {
            ss = ms(ss), Cs = ms(Cs);
            var os = ks || Math.random,
              Es = Zs(ss, Cs),
              Ps = rs(ss, Cs).subtract(Es).add(1);
            if (Ps.isSmall) return Es.add(Math.floor(os() * Ps));
            for (var zs = ds(Ps, ts).value, hs = [], ps = !0, xs = 0; xs < zs.length; xs++) {
              var Ds = ps ? zs[xs] + (xs + 1 < zs.length ? zs[xs + 1] / ts : 0) : ts,
                qs = Ts(os() * Ds);
              hs.push(qs), qs < zs[xs] && (ps = !1)
            }
            return Es.add(Os.Vx(hs, ts, !1))
          }, Os.Vx = function(ss, Cs, ts) {
            return Ys(ss.map(ms), ms(Cs || 10), ts)
          }, Os
        }();
        ss.hasOwnProperty("exports") && (ss.exports = Cs)
      }(gt)), gt.exports),
      yt = Es(Ut);

    function Wt(ss, Cs, ts) {
      let ks = 0;
      for (let os = 0; os < ts; os++) {
        const ts = ss[Cs + os];
        if (void 0 === ts) break;
        ks += ts * 16 ** os
      }
      return ks
    }

    function it(ss) {
      const Cs = [];
      for (let ts = 0; ts < ss.length; ts++) {
        let ks = Number(ss[ts]);
        for (let ss = 0; ks || ss < Cs.length; ss++) ks += 10 * (Cs[ss] || 0), Cs[ss] = ks % 16, ks = (ks - Cs[ss]) / 16
      }
      return Cs
    }
    class rt {
      static fromString(ss) {
        return new rt(function(ss) {
          const Cs = it(ss),
            ts = Array(4);
          for (let ks = 0; ks < 4; ks++) ts[3 - ks] = Wt(Cs, 4 * ks, 4);
          return ts
        }(ss), ss)
      }
      static fromBit(ss) {
        const Cs = Array(4),
          ts = Math.floor(ss / 16);
        for (let ks = 0; ks < 4; ks++) Cs[3 - ks] = ks === ts ? 1 << ss - 16 * ts : 0;
        return new rt(Cs)
      }
      constructor(ss, Cs) {
        this.parts = ss, this.str = Cs
      }
      and(ss) {
        let {
          parts: Cs
        } = ss;
        return new rt(this.parts.map(((ss, ts) => ss & Cs[ts])))
      }
      or(ss) {
        let {
          parts: Cs
        } = ss;
        return new rt(this.parts.map(((ss, ts) => ss | Cs[ts])))
      }
      xor(ss) {
        let {
          parts: Cs
        } = ss;
        return new rt(this.parts.map(((ss, ts) => ss ^ Cs[ts])))
      }
      not() {
        return new rt(this.parts.map((ss => ~ss)))
      }
      equals(ss) {
        let {
          parts: Cs
        } = ss;
        return this.parts.every(((ss, ts) => ss === Cs[ts]))
      }
      toString() {
        if (null != this.str) return this.str;
        const ss = new Array(16);
        return this.parts.forEach(((Cs, ts) => {
          const ks = it(Cs.toString());
          for (let os = 0; os < 4; os++) ss[os + 4 * ts] = ks[3 - os] || 0
        })), this.str = yt.Vx(ss, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const Zt = function() {
      try {
        return BigInt, !0
      } catch (ss) {
        return !1
      }
    }();
    Zt && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const Qt = {},
      Jt = Zt ? function(ss) {
        return BigInt(ss)
      } : function(ss) {
        return ss instanceof rt ? ss : ("number" === typeof ss && (ss = ss.toString()), null != Qt[ss] || (Qt[ss] = rt.fromString(ss)), Qt[ss])
      },
      It = Jt(0),
      Yt = Zt ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : It) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : It)
      } : function() {
        let ss = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : It;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : It).and(ss)
      },
      dt = Zt ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : It) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : It)
      } : function() {
        let ss = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : It;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : It).or(ss)
      },
      et = Zt ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : It) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : It)
      } : function() {
        let ss = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : It;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : It).xor(ss)
      },
      Nt = Zt ? function(ss, Cs) {
        return ss === Cs
      } : function(ss, Cs) {
        return null == ss || null == Cs ? ss == Cs : ss.equals(Cs)
      };
    var mt, jt, sk, Ck, tk = {
      combine: function() {
        let ss = arguments.length <= 0 ? void 0 : arguments[0];
        for (let Cs = 1; Cs < arguments.length; Cs++) ss = dt(ss, Cs < 0 || arguments.length <= Cs ? void 0 : arguments[Cs]);
        return ss
      },
      add: function(ss, Cs) {
        return Cs === It ? ss : dt(ss, Cs)
      },
      remove: function(ss, Cs) {
        return Cs === It ? ss : et(ss, Yt(ss, Cs))
      },
      filter: Yt,
      invert: Zt ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : It)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : It).not()
      },
      has: function(ss, Cs) {
        return Nt(Yt(ss, Cs), Cs)
      },
      hasAny: function(ss, Cs) {
        return !Nt(Yt(ss, Cs), It)
      },
      equals: Nt,
      deserialize: Jt,
      getFlag: Zt ? function(ss) {
        return BigInt(1) << BigInt(ss)
      } : function(ss) {
        return rt.fromBit(ss)
      }
    };
    ! function(ss) {
      ss[ss.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", ss[ss.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", ss[ss.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", ss[ss.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", ss[ss.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", ss[ss.RATELIMITED = 4002] = "RATELIMITED", ss[ss.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", ss[ss.INVALID_VERSION = 4004] = "INVALID_VERSION", ss[ss.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(mt || (mt = {})),
    function(ss) {
      ss[ss.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", ss[ss.INVALID_COMMAND = 4002] = "INVALID_COMMAND", ss[ss.INVALID_GUILD = 4003] = "INVALID_GUILD", ss[ss.INVALID_EVENT = 4004] = "INVALID_EVENT", ss[ss.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", ss[ss.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", ss[ss.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", ss[ss.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", ss[ss.INVALID_TOKEN = 4009] = "INVALID_TOKEN", ss[ss.INVALID_USER = 4010] = "INVALID_USER"
    }(jt || (jt = {})),
    function(ss) {
      ss.LANDSCAPE = "landscape", ss.PORTRAIT = "portrait"
    }(sk || (sk = {})),
    function(ss) {
      ss.MOBILE = "mobile", ss.DESKTOP = "desktop"
    }(Ck || (Ck = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: tk.getFlag(0),
      KICK_MEMBERS: tk.getFlag(1),
      BAN_MEMBERS: tk.getFlag(2),
      ADMINISTRATOR: tk.getFlag(3),
      MANAGE_CHANNELS: tk.getFlag(4),
      MANAGE_GUILD: tk.getFlag(5),
      ADD_REACTIONS: tk.getFlag(6),
      VIEW_AUDIT_LOG: tk.getFlag(7),
      PRIORITY_SPEAKER: tk.getFlag(8),
      STREAM: tk.getFlag(9),
      VIEW_CHANNEL: tk.getFlag(10),
      SEND_MESSAGES: tk.getFlag(11),
      SEND_TTS_MESSAGES: tk.getFlag(12),
      MANAGE_MESSAGES: tk.getFlag(13),
      EMBED_LINKS: tk.getFlag(14),
      ATTACH_FILES: tk.getFlag(15),
      READ_MESSAGE_HISTORY: tk.getFlag(16),
      MENTION_EVERYONE: tk.getFlag(17),
      USE_EXTERNAL_EMOJIS: tk.getFlag(18),
      VIEW_GUILD_INSIGHTS: tk.getFlag(19),
      CONNECT: tk.getFlag(20),
      SPEAK: tk.getFlag(21),
      MUTE_MEMBERS: tk.getFlag(22),
      DEAFEN_MEMBERS: tk.getFlag(23),
      MOVE_MEMBERS: tk.getFlag(24),
      USE_VAD: tk.getFlag(25),
      CHANGE_NICKNAME: tk.getFlag(26),
      MANAGE_NICKNAMES: tk.getFlag(27),
      MANAGE_ROLES: tk.getFlag(28),
      MANAGE_WEBHOOKS: tk.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: tk.getFlag(30),
      USE_APPLICATION_COMMANDS: tk.getFlag(31),
      REQUEST_TO_SPEAK: tk.getFlag(32),
      MANAGE_EVENTS: tk.getFlag(33),
      MANAGE_THREADS: tk.getFlag(34),
      CREATE_PUBLIC_THREADS: tk.getFlag(35),
      CREATE_PRIVATE_THREADS: tk.getFlag(36),
      USE_EXTERNAL_STICKERS: tk.getFlag(37),
      SEND_MESSAGES_IN_THREADS: tk.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: tk.getFlag(39),
      MODERATE_MEMBERS: tk.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: tk.getFlag(41),
      USE_SOUNDBOARD: tk.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: tk.getFlag(43),
      CREATE_EVENTS: tk.getFlag(44),
      USE_EXTERNAL_SOUNDS: tk.getFlag(45),
      SEND_VOICE_MESSAGES: tk.getFlag(46),
      SEND_POLLS: tk.getFlag(49),
      USE_EXTERNAL_APPS: tk.getFlag(50)
    });

    function kk(ss) {
      return Bt((Cs => {
        var ts;
        const [ks] = null !== (ts = Object.entries(ss).find((ss => {
          let [, ts] = ss;
          return ts === Cs
        }))) && void 0 !== ts ? ts : [];
        return null != Cs && void 0 === ks ? ss.UNHANDLED : Cs
      }), NC().or(mC()))
    }

    function Ek(ss) {
      const Cs = YC().transform((Cs => {
        const ts = ss.safeParse(Cs);
        return ts.success ? ts.data : ss._def.defaultValue()
      }));
      return Cs.overlayType = ss, Cs
    }
    const Pk = Lt.object({
        image_url: Lt.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      Ok = Lt.object({
        mediaUrl: Lt.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      zk = Lt.object({
        access_token: Lt.union([Lt.string(), Lt.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      hk = Lt.object({
        access_token: Lt.string(),
        user: Lt.object({
          username: Lt.string(),
          discriminator: Lt.string(),
          id: Lt.string(),
          avatar: Lt.union([Lt.string(), Lt.null()]).optional(),
          public_flags: Lt.number(),
          global_name: Lt.union([Lt.string(), Lt.null()]).optional()
        }),
        scopes: Lt.array(Ek(Lt.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(Lt.literal(-1)).default(-1))),
        expires: Lt.string(),
        application: Lt.object({
          description: Lt.string(),
          icon: Lt.union([Lt.string(), Lt.null()]).optional(),
          id: Lt.string(),
          rpc_origins: Lt.array(Lt.string()).optional(),
          name: Lt.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      pk = Lt.object({
        participants: Lt.array(Lt.object({
          id: Lt.string(),
          username: Lt.string(),
          global_name: Lt.union([Lt.string(), Lt.null()]).optional(),
          discriminator: Lt.string(),
          avatar: Lt.union([Lt.string(), Lt.null()]).optional(),
          flags: Lt.number(),
          bot: Lt.boolean(),
          avatar_decoration_data: Lt.union([Lt.object({
            asset: Lt.union([Lt.string(), Lt.null()]).optional(),
            skuId: Lt.string().optional(),
            expiresAt: Lt.number().optional()
          }), Lt.null()]).optional(),
          premium_type: Lt.union([Lt.number(), Lt.null()]).optional(),
          nickname: Lt.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      xk = Lt.object({
        command: Lt.string(),
        options: Lt.array(Lt.object({
          name: Lt.string(),
          value: Lt.string()
        })).optional(),
        content: Lt.string().max(2e3).optional(),
        require_launch_channel: Lt.boolean().optional(),
        preview_image: Lt.object({
          height: Lt.number(),
          url: Lt.string(),
          width: Lt.number()
        }).optional(),
        components: Lt.array(Lt.object({
          type: Lt.literal(1),
          components: Lt.array(Lt.object({
            type: Lt.literal(2),
            style: Lt.number().gte(1).lte(5),
            label: Lt.string().max(80).optional(),
            custom_id: Lt.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: Lt.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      Dk = Lt.object({
        success: Lt.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      qk = Lt.object({
        custom_id: Lt.string().max(64).optional(),
        message: Lt.string().max(1e3),
        link_id: Lt.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      fk = Lt.object({
        success: Lt.boolean(),
        didCopyLink: Lt.boolean(),
        didSendMessage: Lt.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      Hk = Lt.object({
        relationships: Lt.array(Lt.object({
          type: Lt.number(),
          user: Lt.object({
            id: Lt.string(),
            username: Lt.string(),
            global_name: Lt.union([Lt.string(), Lt.null()]).optional(),
            discriminator: Lt.string(),
            avatar: Lt.union([Lt.string(), Lt.null()]).optional(),
            flags: Lt.number(),
            bot: Lt.boolean(),
            avatar_decoration_data: Lt.union([Lt.object({
              asset: Lt.union([Lt.string(), Lt.null()]).optional(),
              skuId: Lt.string().optional(),
              expiresAt: Lt.number().optional()
            }), Lt.null()]).optional(),
            premium_type: Lt.union([Lt.number(), Lt.null()]).optional()
          }),
          presence: Lt.object({
            status: Lt.string(),
            activity: Lt.union([Lt.object({
              session_id: Lt.string().optional(),
              type: Lt.number().optional(),
              name: Lt.string(),
              url: Lt.union([Lt.string(), Lt.null()]).optional(),
              application_id: Lt.string().optional(),
              status_display_type: Lt.number().optional(),
              state: Lt.string().optional(),
              state_url: Lt.string().optional(),
              details: Lt.string().optional(),
              details_url: Lt.string().optional(),
              emoji: Lt.union([Lt.object({
                name: Lt.string(),
                id: Lt.union([Lt.string(), Lt.null()]).optional(),
                animated: Lt.union([Lt.boolean(), Lt.null()]).optional()
              }), Lt.null()]).optional(),
              assets: Lt.object({
                large_image: Lt.string().optional(),
                large_text: Lt.string().optional(),
                large_url: Lt.string().optional(),
                small_image: Lt.string().optional(),
                small_text: Lt.string().optional(),
                small_url: Lt.string().optional()
              }).optional(),
              timestamps: Lt.object({
                start: Lt.number().optional(),
                end: Lt.number().optional()
              }).optional(),
              party: Lt.object({
                id: Lt.string().optional(),
                size: Lt.array(Lt.number()).min(2).max(2).optional(),
                privacy: Lt.number().optional()
              }).optional(),
              secrets: Lt.object({
                match: Lt.string().optional(),
                join: Lt.string().optional()
              }).optional(),
              sync_id: Lt.string().optional(),
              created_at: Lt.number().optional(),
              instance: Lt.boolean().optional(),
              flags: Lt.number().optional(),
              metadata: Lt.object({}).optional(),
              platform: Lt.string().optional(),
              supported_platforms: Lt.array(Lt.string()).optional(),
              buttons: Lt.array(Lt.string()).optional(),
              hangStatus: Lt.string().optional()
            }), Lt.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      Tk = Lt.object({
        user_id: Lt.string(),
        content: Lt.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      Mk = Lt.object({
        id: Lt.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      wk = Lt.union([Lt.object({
        id: Lt.string(),
        username: Lt.string(),
        global_name: Lt.union([Lt.string(), Lt.null()]).optional(),
        discriminator: Lt.string(),
        avatar: Lt.union([Lt.string(), Lt.null()]).optional(),
        flags: Lt.number(),
        bot: Lt.boolean(),
        avatar_decoration_data: Lt.union([Lt.object({
          asset: Lt.union([Lt.string(), Lt.null()]).optional(),
          skuId: Lt.string().optional(),
          expiresAt: Lt.number().optional()
        }), Lt.null()]).optional(),
        premium_type: Lt.union([Lt.number(), Lt.null()]).optional()
      }), Lt.null()]),
      Xk = Lt.object({
        quest_id: Lt.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      Ak = Lt.object({
        quest_id: Lt.string(),
        is_enrolled: Lt.boolean(),
        enrolled_at: Lt.union([Lt.string(), Lt.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      Sk = Lt.object({
        quest_id: Lt.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      uk = Lt.object({
        success: Lt.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      nk = Lt.object({
        quest_id: Lt.string(),
        enrolled_at: Lt.union([Lt.string(), Lt.null()]).optional(),
        completed_at: Lt.union([Lt.string(), Lt.null()]).optional(),
        external_cta_url: Lt.string()
      }).describe('Response for "GET_QUEST" Command'),
      vk = Lt.object({
        ticket: Lt.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var lk;
    ! function(ss) {
      ss.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", ss.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", ss.AUTHENTICATE = "AUTHENTICATE", ss.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", ss.SHARE_INTERACTION = "SHARE_INTERACTION", ss.SHARE_LINK = "SHARE_LINK", ss.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", ss.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", ss.GET_USER = "GET_USER", ss.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", ss.QUEST_START_TIMER = "QUEST_START_TIMER", ss.GET_QUEST = "GET_QUEST", ss.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(lk || (lk = {}));
    const Vk = Lt.object({}).optional().nullable(),
      Gk = Lt.void(),
      ak = {
        [lk.INITIATE_IMAGE_UPLOAD]: {
          request: Gk,
          response: Pk
        },
        [lk.OPEN_SHARE_MOMENT_DIALOG]: {
          request: Ok,
          response: Vk
        },
        [lk.AUTHENTICATE]: {
          request: zk,
          response: hk
        },
        [lk.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: Gk,
          response: pk
        },
        [lk.SHARE_INTERACTION]: {
          request: xk,
          response: Dk
        },
        [lk.SHARE_LINK]: {
          request: qk,
          response: fk
        },
        [lk.GET_RELATIONSHIPS]: {
          request: Gk,
          response: Hk
        },
        [lk.INVITE_USER_EMBEDDED]: {
          request: Tk,
          response: Vk
        },
        [lk.GET_USER]: {
          request: Mk,
          response: wk
        },
        [lk.GET_QUEST_ENROLLMENT_STATUS]: {
          request: Xk,
          response: Ak
        },
        [lk.QUEST_START_TIMER]: {
          request: Sk,
          response: uk
        },
        [lk.GET_QUEST]: {
          request: Gk,
          response: nk
        },
        [lk.REQUEST_PROXY_TICKET_REFRESH]: {
          request: Gk,
          response: vk
        }
      },
      Fk = "DISPATCH";
    var Bk;
    ! function(ss) {
      ss.AUTHORIZE = "AUTHORIZE", ss.GET_GUILDS = "GET_GUILDS", ss.GET_GUILD = "GET_GUILD", ss.GET_CHANNEL = "GET_CHANNEL", ss.GET_CHANNELS = "GET_CHANNELS", ss.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", ss.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", ss.SUBSCRIBE = "SUBSCRIBE", ss.UNSUBSCRIBE = "UNSUBSCRIBE", ss.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", ss.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", ss.SET_ACTIVITY = "SET_ACTIVITY", ss.GET_SKUS = "GET_SKUS", ss.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", ss.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", ss.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", ss.START_PURCHASE = "START_PURCHASE", ss.SET_CONFIG = "SET_CONFIG", ss.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", ss.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", ss.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", ss.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", ss.CAPTURE_LOG = "CAPTURE_LOG", ss.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", ss.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", ss.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", ss.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", ss.AUTHENTICATE = "AUTHENTICATE", ss.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", ss.GET_QUEST = "GET_QUEST", ss.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", ss.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", ss.GET_USER = "GET_USER", ss.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", ss.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", ss.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", ss.QUEST_START_TIMER = "QUEST_START_TIMER", ss.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", ss.SHARE_INTERACTION = "SHARE_INTERACTION", ss.SHARE_LINK = "SHARE_LINK"
    }(Bk || (Bk = {}));
    const bk = xt({
        cmd: NC(),
        data: Ot(),
        evt: Et(),
        nonce: NC()
      }).passthrough(),
      ck = (kk(Object.assign(Object.assign({}, hk.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), Hk.shape.relationships.element),
      Kk = xt({
        id: NC(),
        username: NC(),
        discriminator: NC(),
        global_name: NC().optional().nullable(),
        avatar: NC().optional().nullable(),
        avatar_decoration_data: xt({
          asset: NC(),
          sku_id: NC().optional()
        }).nullable(),
        bot: Ct(),
        flags: mC().optional().nullable(),
        premium_type: mC().optional().nullable()
      }),
      Rk = xt({
        user: Kk,
        nick: NC().optional().nullable(),
        roles: pt(NC()),
        joined_at: NC(),
        deaf: Ct(),
        mute: Ct()
      }),
      Lk = xt({
        user_id: NC(),
        nick: NC().optional().nullable(),
        guild_id: NC(),
        avatar: NC().optional().nullable(),
        avatar_decoration_data: xt({
          asset: NC(),
          sku_id: NC().optional().nullable()
        }).optional().nullable(),
        color_string: NC().optional().nullable()
      }),
      gk = xt({
        id: NC(),
        name: NC().optional().nullable(),
        roles: pt(NC()).optional().nullable(),
        user: Kk.optional().nullable(),
        require_colons: Ct().optional().nullable(),
        managed: Ct().optional().nullable(),
        animated: Ct().optional().nullable(),
        available: Ct().optional().nullable()
      }),
      Uk = xt({
        mute: Ct(),
        deaf: Ct(),
        self_mute: Ct(),
        self_deaf: Ct(),
        suppress: Ct()
      }),
      yk = xt({
        mute: Ct(),
        nick: NC(),
        user: Kk,
        voice_state: Uk,
        volume: mC()
      }),
      Wk = kk({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      ik = xt({
        name: NC(),
        type: mC(),
        url: NC().optional().nullable(),
        created_at: mC().optional().nullable(),
        timestamps: xt({
          start: mC(),
          end: mC()
        }).partial().optional().nullable(),
        application_id: NC().optional().nullable(),
        details: NC().optional().nullable(),
        details_url: NC().url().optional().nullable(),
        state: NC().optional().nullable(),
        state_url: NC().url().optional().nullable(),
        emoji: gk.optional().nullable(),
        party: xt({
          id: NC().optional().nullable(),
          size: pt(mC()).optional().nullable()
        }).optional().nullable(),
        assets: xt({
          large_image: NC().nullable(),
          large_text: NC().nullable(),
          large_url: NC().url().optional().nullable(),
          small_image: NC().nullable(),
          small_text: NC().nullable(),
          small_url: NC().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: xt({
          join: NC(),
          match: NC()
        }).partial().optional().nullable(),
        instance: Ct().optional().nullable(),
        flags: mC().optional().nullable()
      }),
      rk = xt({
        id: NC(),
        type: kk({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: NC(),
        deny: NC()
      }),
      Zk = {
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
      Qk = xt({
        id: NC(),
        type: kk(Zk),
        guild_id: NC().optional().nullable(),
        position: mC().optional().nullable(),
        permission_overwrites: pt(rk).optional().nullable(),
        name: NC().optional().nullable(),
        topic: NC().optional().nullable(),
        nsfw: Ct().optional().nullable(),
        last_message_id: NC().optional().nullable(),
        bitrate: mC().optional().nullable(),
        user_limit: mC().optional().nullable(),
        rate_limit_per_user: mC().optional().nullable(),
        recipients: pt(Kk).optional().nullable(),
        icon: NC().optional().nullable(),
        owner_id: NC().optional().nullable(),
        application_id: NC().optional().nullable(),
        parent_id: NC().optional().nullable(),
        last_pin_timestamp: NC().optional().nullable()
      }),
      Jk = xt({
        user: Kk,
        guild_id: NC(),
        status: Wk,
        activities: pt(ik),
        client_status: xt({
          desktop: Wk,
          mobile: Wk,
          web: Wk
        }).partial()
      }),
      Ik = xt({
        id: NC(),
        name: NC(),
        color: mC(),
        hoist: Ct(),
        position: mC(),
        permissions: NC(),
        managed: Ct(),
        mentionable: Ct()
      }),
      Yk = (xt({
        id: NC(),
        name: NC(),
        owner_id: NC(),
        icon: NC().nullable(),
        icon_hash: NC().optional().nullable(),
        splash: NC().nullable(),
        discovery_splash: NC().nullable(),
        owner: Ct().optional().nullable(),
        permissions: NC().optional().nullable(),
        region: NC(),
        afk_channel_id: NC().nullable(),
        afk_timeout: mC(),
        widget_enabled: Ct().optional().nullable(),
        widget_channel_id: NC().optional().nullable(),
        verification_level: mC(),
        default_message_notifications: mC(),
        explicit_content_filter: mC(),
        roles: pt(Ik),
        emojis: pt(gk),
        features: pt(NC()),
        mfa_level: mC(),
        application_id: NC().nullable(),
        system_channel_id: NC().nullable(),
        system_channel_flags: mC(),
        rules_channel_id: NC().nullable(),
        joined_at: NC().optional().nullable(),
        large: Ct().optional().nullable(),
        unavailable: Ct().optional().nullable(),
        member_count: mC().optional().nullable(),
        voice_states: pt(Uk).optional().nullable(),
        members: pt(Rk).optional().nullable(),
        channels: pt(Qk).optional().nullable(),
        presences: pt(Jk).optional().nullable(),
        max_presences: mC().optional().nullable(),
        max_members: mC().optional().nullable(),
        vanity_url_code: NC().nullable(),
        description: NC().nullable(),
        banner: NC().nullable(),
        premium_tier: mC(),
        premium_subscription_count: mC().optional().nullable(),
        preferred_locale: NC(),
        public_updates_channel_id: NC().nullable(),
        max_video_channel_users: mC().optional().nullable(),
        approximate_member_count: mC().optional().nullable(),
        approximate_presence_count: mC().optional().nullable()
      }), xt({
        id: NC(),
        guild_id: NC(),
        type: mC(),
        name: NC()
      })),
      dk = xt({
        id: NC(),
        filename: NC(),
        size: mC(),
        url: NC(),
        proxy_url: NC(),
        height: mC().optional().nullable(),
        width: mC().optional().nullable()
      }),
      ek = xt({
        text: NC(),
        icon_url: NC().optional().nullable(),
        proxy_icon_url: NC().optional().nullable()
      }),
      Nk = xt({
        url: NC().optional().nullable(),
        proxy_url: NC().optional().nullable(),
        height: mC().optional().nullable(),
        width: mC().optional().nullable()
      }),
      mk = Nk.omit({
        proxy_url: !0
      }),
      jk = xt({
        name: NC().optional().nullable(),
        url: NC().optional().nullable()
      }),
      so = xt({
        name: NC().optional().nullable(),
        url: NC().optional().nullable(),
        icon_url: NC().optional().nullable(),
        proxy_icon_url: NC().optional().nullable()
      }),
      Co = xt({
        name: NC(),
        value: NC(),
        inline: Ct()
      }),
      to = xt({
        title: NC().optional().nullable(),
        type: NC().optional().nullable(),
        description: NC().optional().nullable(),
        url: NC().optional().nullable(),
        timestamp: NC().optional().nullable(),
        color: mC().optional().nullable(),
        footer: ek.optional().nullable(),
        image: Nk.optional().nullable(),
        thumbnail: Nk.optional().nullable(),
        video: mk.optional().nullable(),
        provider: jk.optional().nullable(),
        author: so.optional().nullable(),
        fields: pt(Co).optional().nullable()
      }),
      ko = xt({
        count: mC(),
        me: Ct(),
        emoji: gk
      }),
      oo = xt({
        type: mC(),
        party_id: NC().optional().nullable()
      }),
      Eo = xt({
        id: NC(),
        cover_image: NC().optional().nullable(),
        description: NC(),
        icon: NC().optional().nullable(),
        name: NC()
      }),
      Po = xt({
        message_id: NC().optional().nullable(),
        channel_id: NC().optional().nullable(),
        guild_id: NC().optional().nullable()
      }),
      Oo = xt({
        id: NC(),
        channel_id: NC(),
        guild_id: NC().optional().nullable(),
        author: Kk.optional().nullable(),
        member: Rk.optional().nullable(),
        content: NC(),
        timestamp: NC(),
        edited_timestamp: NC().optional().nullable(),
        tts: Ct(),
        mention_everyone: Ct(),
        mentions: pt(Kk),
        mention_roles: pt(NC()),
        mention_channels: pt(Yk),
        attachments: pt(dk),
        embeds: pt(to),
        reactions: pt(ko).optional().nullable(),
        nonce: qt([NC(), mC()]).optional().nullable(),
        pinned: Ct(),
        webhook_id: NC().optional().nullable(),
        type: mC(),
        activity: oo.optional().nullable(),
        application: Eo.optional().nullable(),
        message_reference: Po.optional().nullable(),
        flags: mC().optional().nullable(),
        stickers: pt(Ot()).optional().nullable(),
        referenced_message: Ot().optional().nullable()
      }),
      zo = xt({
        id: NC(),
        name: NC()
      }),
      ho = xt({
        type: kk({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: mC(),
        name: NC()
      }),
      po = xt({
        type: kk({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: Ct(),
        threshold: mC(),
        shortcut: pt(ho),
        delay: mC()
      }),
      xo = xt({
        device_id: NC(),
        volume: mC(),
        available_devices: pt(zo)
      }),
      Do = (xt({
        type: kk({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: NC(),
        vendor: xt({
          name: NC(),
          url: NC()
        }),
        model: xt({
          name: NC(),
          url: NC()
        }),
        related: pt(NC()),
        echo_cancellation: Ct().optional().nullable(),
        noise_suppression: Ct().optional().nullable(),
        automatic_gain_control: Ct().optional().nullable(),
        hardware_mute: Ct().optional().nullable()
      }), xt({
        id: NC(),
        name: NC(),
        type: kk({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: xt({
          amount: mC(),
          currency: NC()
        }),
        application_id: NC(),
        flags: mC(),
        release_date: NC().nullable()
      })),
      qo = xt({
        id: NC(),
        sku_id: NC(),
        application_id: NC(),
        user_id: NC(),
        gift_code_flags: mC(),
        type: kk({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: NC().optional().nullable(),
        branches: pt(NC()).optional().nullable(),
        starts_at: NC().optional().nullable(),
        ends_at: NC().optional().nullable(),
        parent_id: NC().optional().nullable(),
        consumed: Ct().optional().nullable(),
        deleted: Ct().optional().nullable(),
        gift_code_batch_id: NC().optional().nullable()
      }),
      fo = (kk({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), kk({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      Ho = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      To = (kk(Ho), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      Mo = (kk(To), "ERROR");
    var wo;
    ! function(ss) {
      ss.READY = "READY", ss.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", ss.SPEAKING_START = "SPEAKING_START", ss.SPEAKING_STOP = "SPEAKING_STOP", ss.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", ss.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", ss.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", ss.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", ss.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", ss.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", ss.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", ss.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", ss.ACTIVITY_JOIN = "ACTIVITY_JOIN", ss.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(wo || (wo = {}));
    const Xo = bk.extend({
        evt: vt(wo),
        nonce: NC().nullable(),
        cmd: ut(Fk),
        data: xt({}).passthrough()
      }),
      Ao = bk.extend({
        evt: ut(Mo),
        data: xt({
          code: mC(),
          message: NC().optional()
        }).passthrough(),
        cmd: vt(Bk),
        nonce: NC().nullable()
      }),
      So = Xo.extend({
        evt: NC()
      }),
      uo = qt([Xo, So, Ao]);
    const no = {
      [wo.READY]: {
        payload: Xo.extend({
          evt: ut(wo.READY),
          data: xt({
            v: mC(),
            config: xt({
              cdn_host: NC().optional(),
              api_endpoint: NC(),
              environment: NC()
            }),
            user: xt({
              id: NC(),
              username: NC(),
              discriminator: NC(),
              avatar: NC().optional()
            }).optional()
          })
        })
      },
      [wo.VOICE_STATE_UPDATE]: {
        payload: Xo.extend({
          evt: ut(wo.VOICE_STATE_UPDATE),
          data: yk
        }),
        subscribeArgs: xt({
          channel_id: NC()
        })
      },
      [wo.SPEAKING_START]: {
        payload: Xo.extend({
          evt: ut(wo.SPEAKING_START),
          data: xt({
            lobby_id: NC().optional(),
            channel_id: NC().optional(),
            user_id: NC()
          })
        }),
        subscribeArgs: xt({
          lobby_id: NC().nullable().optional(),
          channel_id: NC().nullable().optional()
        })
      },
      [wo.SPEAKING_STOP]: {
        payload: Xo.extend({
          evt: ut(wo.SPEAKING_STOP),
          data: xt({
            lobby_id: NC().optional(),
            channel_id: NC().optional(),
            user_id: NC()
          })
        }),
        subscribeArgs: xt({
          lobby_id: NC().nullable().optional(),
          channel_id: NC().nullable().optional()
        })
      },
      [wo.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: Xo.extend({
          evt: ut(wo.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: xt({
            layout_mode: kk(To)
          })
        })
      },
      [wo.ORIENTATION_UPDATE]: {
        payload: Xo.extend({
          evt: ut(wo.ORIENTATION_UPDATE),
          data: xt({
            screen_orientation: kk(Ho),
            orientation: vt(sk)
          })
        })
      },
      [wo.CURRENT_USER_UPDATE]: {
        payload: Xo.extend({
          evt: ut(wo.CURRENT_USER_UPDATE),
          data: Kk
        })
      },
      [wo.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: Xo.extend({
          evt: ut(wo.CURRENT_GUILD_MEMBER_UPDATE),
          data: Lk
        }),
        subscribeArgs: xt({
          guild_id: NC()
        })
      },
      [wo.ENTITLEMENT_CREATE]: {
        payload: Xo.extend({
          evt: ut(wo.ENTITLEMENT_CREATE),
          data: xt({
            entitlement: qo
          })
        })
      },
      [wo.THERMAL_STATE_UPDATE]: {
        payload: Xo.extend({
          evt: ut(wo.THERMAL_STATE_UPDATE),
          data: xt({
            thermal_state: fo
          })
        })
      },
      [wo.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: Xo.extend({
          evt: ut(wo.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: xt({
            participants: pk.shape.participants
          })
        })
      },
      [wo.RELATIONSHIP_UPDATE]: {
        payload: Xo.extend({
          evt: ut(wo.RELATIONSHIP_UPDATE),
          data: ck
        })
      },
      [wo.ACTIVITY_JOIN]: {
        payload: Xo.extend({
          evt: ut(wo.ACTIVITY_JOIN),
          data: xt({
            applicationId: NC(),
            secret: NC()
          })
        })
      },
      [wo.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: Xo.extend({
          evt: ut(wo.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: xt({
            quest_id: NC(),
            is_enrolled: Ct(),
            enrolled_at: NC().date()
          })
        })
      }
    };
    const vo = xt({}).nullable(),
      Vo = xt({
        code: NC()
      }),
      Go = xt({
        guilds: pt(xt({
          id: NC(),
          name: NC()
        }))
      }),
      ao = xt({
        id: NC(),
        name: NC(),
        icon_url: NC().optional(),
        members: pt(Rk)
      }),
      Fo = xt({
        id: NC(),
        type: kk(Zk),
        guild_id: NC().optional().nullable(),
        name: NC().optional().nullable(),
        topic: NC().optional().nullable(),
        bitrate: mC().optional().nullable(),
        user_limit: mC().optional().nullable(),
        position: mC().optional().nullable(),
        voice_states: pt(yk),
        messages: pt(Oo)
      }),
      Bo = xt({
        channels: pt(Qk)
      }),
      bo = (Fo.nullable(), Fo.nullable()),
      co = Fo.nullable(),
      Ko = (xt({
        input: xo,
        output: xo,
        mode: po,
        automatic_gain_control: Ct(),
        echo_cancellation: Ct(),
        noise_suppression: Ct(),
        qos: Ct(),
        silence_warning: Ct(),
        deaf: Ct(),
        mute: Ct()
      }), xt({
        evt: NC()
      })),
      Ro = xt({
        shortcut: ho
      }),
      Lo = ik,
      go = xt({
        skus: pt(Do)
      }),
      Uo = xt({
        entitlements: pt(qo)
      }),
      yo = pt(qo).nullable(),
      Wo = xt({
        use_interactive_pip: Ct()
      }),
      io = xt({
        locale: NC()
      }),
      ro = xt({
        enabled: Ct()
      }),
      Zo = xt({
        permissions: st().or(NC())
      }),
      Qo = Ek(xt({
        opened: Ct().or(Et())
      }).default({
        opened: null
      })),
      Jo = xt({
        iosKeyboardResizesView: Gt(Ct())
      }),
      Io = bk.extend({
        cmd: vt(Bk),
        evt: Et()
      });

    function Yo(ss) {
      let {
        cmd: Cs,
        data: ts
      } = ss;
      switch (Cs) {
        case Bk.AUTHORIZE:
          return Vo.parse(ts);
        case Bk.CAPTURE_SHORTCUT:
          return Ro.parse(ts);
        case Bk.ENCOURAGE_HW_ACCELERATION:
          return ro.parse(ts);
        case Bk.GET_CHANNEL:
          return Fo.parse(ts);
        case Bk.GET_CHANNELS:
          return Bo.parse(ts);
        case Bk.GET_CHANNEL_PERMISSIONS:
          return Zo.parse(ts);
        case Bk.GET_GUILD:
          return ao.parse(ts);
        case Bk.GET_GUILDS:
          return Go.parse(ts);
        case Bk.GET_PLATFORM_BEHAVIORS:
          return Jo.parse(ts);
        case Bk.GET_CHANNEL:
          return Fo.parse(ts);
        case Bk.SELECT_TEXT_CHANNEL:
          return co.parse(ts);
        case Bk.SELECT_VOICE_CHANNEL:
          return bo.parse(ts);
        case Bk.SET_ACTIVITY:
          return Lo.parse(ts);
        case Bk.GET_SKUS_EMBEDDED:
          return go.parse(ts);
        case Bk.GET_ENTITLEMENTS_EMBEDDED:
          return Uo.parse(ts);
        case Bk.SET_CONFIG:
          return Wo.parse(ts);
        case Bk.START_PURCHASE:
          return yo.parse(ts);
        case Bk.SUBSCRIBE:
        case Bk.UNSUBSCRIBE:
          return Ko.parse(ts);
        case Bk.USER_SETTINGS_GET_LOCALE:
          return io.parse(ts);
        case Bk.OPEN_EXTERNAL_LINK:
          return Qo.parse(ts);
        case Bk.SET_ORIENTATION_LOCK_STATE:
        case Bk.SET_CERTIFIED_DEVICES:
        case Bk.SEND_ANALYTICS_EVENT:
        case Bk.OPEN_INVITE_DIALOG:
        case Bk.CAPTURE_LOG:
        case Bk.GET_SKUS:
        case Bk.GET_ENTITLEMENTS:
          return vo.parse(ts);
        case Bk.AUTHENTICATE:
        case Bk.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case Bk.GET_QUEST:
        case Bk.GET_QUEST_ENROLLMENT_STATUS:
        case Bk.GET_RELATIONSHIPS:
        case Bk.GET_USER:
        case Bk.INITIATE_IMAGE_UPLOAD:
        case Bk.INVITE_USER_EMBEDDED:
        case Bk.OPEN_SHARE_MOMENT_DIALOG:
        case Bk.QUEST_START_TIMER:
        case Bk.REQUEST_PROXY_TICKET_REFRESH:
        case Bk.SHARE_INTERACTION:
        case Bk.SHARE_LINK:
          const {
            response: ss
          } = ak[Cs];
          return ss.parse(ts);
        default:
          ! function(ss, Cs) {
            throw Cs
          }(0, new Error(`Unrecognized command ${Cs}`))
      }
    }
    xt({
      frame_id: NC(),
      platform: vt(Ck).optional().nullable()
    }), xt({
      v: ut(1),
      encoding: ut("json").optional(),
      client_id: NC(),
      frame_id: NC()
    });
    const eo = xt({
        code: mC(),
        message: NC().optional()
      }),
      No = xt({
        evt: NC().nullable(),
        nonce: NC().nullable(),
        data: Ot().nullable(),
        cmd: NC()
      }).passthrough();

    function mo(ss) {
      const Cs = No.parse(ss);
      return null != Cs.evt ? Cs.evt === Mo ? Ao.parse(Cs) : function(ss) {
        const Cs = ss.evt;
        if (!(Cs in wo)) throw new Error(`Unrecognized event type ${ss.evt}`);
        return no[Cs].payload.parse(ss)
      }(uo.parse(Cs)) : function(ss) {
        return Object.assign(Object.assign({}, ss), {
          data: Yo(ss)
        })
      }(Io.passthrough().parse(Cs))
    }

    function jo(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const os = bk.extend({
        cmd: ut(Cs),
        data: ts
      });
      return async ts => {
        const Es = await ss({
          cmd: Cs,
          args: ts,
          transfer: ks(ts)
        });
        return os.parse(Es).data
      }
    }

    function sE(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const ts = ak[ss].response,
        ks = bk.extend({
          cmd: ut(ss),
          data: ts
        });
      return ts => async os => {
        const Es = await ts({
          cmd: ss,
          args: os,
          transfer: Cs(os)
        });
        return ks.parse(Es).data
      }
    }
    const CE = ss => jo(ss, Bk.AUTHORIZE, Vo),
      tE = ss => jo(ss, Bk.CAPTURE_LOG, vo),
      kE = ss => jo(ss, Bk.ENCOURAGE_HW_ACCELERATION, ro),
      oE = ss => jo(ss, Bk.GET_CHANNEL, Fo),
      EE = ss => jo(ss, Bk.GET_ENTITLEMENTS_EMBEDDED, Uo),
      PE = ss => jo(ss, Bk.GET_SKUS_EMBEDDED, go),
      OE = ss => jo(ss, Bk.GET_CHANNEL_PERMISSIONS, Zo),
      zE = ss => jo(ss, Bk.GET_PLATFORM_BEHAVIORS, Jo),
      hE = ss => jo(ss, Bk.OPEN_EXTERNAL_LINK, Qo),
      pE = ss => jo(ss, Bk.OPEN_INVITE_DIALOG, vo);
    ik.Uq({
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
      type: ik.shape.type.optional(),
      instance: ik.shape.instance.optional()
    }).nullable();
    const xE = ss => jo(ss, Bk.SET_ACTIVITY, Lo),
      DE = ss => jo(ss, Bk.SET_CONFIG, Wo);
    const qE = ss => ({
        lock_state: ss.lock_state,
        picture_in_picture_lock_state: ss.picture_in_picture_lock_state
      }),
      fE = ss => function(ss) {
        let {
          sendCommand: Cs,
          cmd: ts,
          response: ks,
          fallbackTransform: os,
          transferTransform: Es = () => {}
        } = ss;
        const Ps = bk.extend({
          cmd: ut(ts),
          data: ks
        });
        return async ss => {
          try {
            const ks = await Cs({
              cmd: ts,
              args: ss,
              transfer: Es(ss)
            });
            return Ps.parse(ks).data
          } catch (ks) {
            if (ks.code === jt.INVALID_PAYLOAD) {
              const ks = os(ss),
                Os = await Cs({
                  cmd: ts,
                  args: ks,
                  transfer: Es(ks)
                });
              return Ps.parse(Os).data
            }
            throw ks
          }
        }
      }({
        sendCommand: ss,
        cmd: Bk.SET_ORIENTATION_LOCK_STATE,
        response: vo,
        fallbackTransform: qE
      }),
      HE = ss => jo(ss, Bk.START_PURCHASE, yo),
      TE = ss => jo(ss, Bk.USER_SETTINGS_GET_LOCALE, io),
      ME = sE(lk.AUTHENTICATE),
      wE = sE(lk.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      XE = sE(lk.GET_QUEST),
      AE = sE(lk.GET_QUEST_ENROLLMENT_STATUS),
      SE = sE(lk.GET_RELATIONSHIPS),
      uE = sE(lk.GET_USER),
      nE = sE(lk.INITIATE_IMAGE_UPLOAD),
      vE = sE(lk.INVITE_USER_EMBEDDED),
      lE = sE(lk.OPEN_SHARE_MOMENT_DIALOG),
      VE = sE(lk.QUEST_START_TIMER),
      GE = sE(lk.REQUEST_PROXY_TICKET_REFRESH),
      aE = sE(lk.SHARE_INTERACTION),
      FE = sE(lk.SHARE_LINK);
    class BE extends Error {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(Cs), this.code = ss, this.message = Cs, this.name = "Discord SDK Error"
      }
    }
    const bE = ["log", "warn", "debug", "info", "error"];
    var cE = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let KE;
    const RE = new Uint8Array(16);
    const LE = [];
    for (let SP = 0; SP < 256; ++SP) LE.push((SP + 256).toString(16).slice(1));

    function gE(ss, Cs, ts) {
      if (cE.randomUUID && !Cs && !ss) return cE.randomUUID();
      const ks = (ss = ss || {}).random ?? ss.rng?.() ?? function() {
        if (!KE) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          KE = crypto.getRandomValues.bind(crypto)
        }
        return KE(RE)
      }();
      if (ks.length < 16) throw new Error("Random bytes length must be >= 16");
      return ks[6] = 15 & ks[6] | 64, ks[8] = 63 & ks[8] | 128,
        function(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (LE[ss[Cs + 0]] + LE[ss[Cs + 1]] + LE[ss[Cs + 2]] + LE[ss[Cs + 3]] + "-" + LE[ss[Cs + 4]] + LE[ss[Cs + 5]] + "-" + LE[ss[Cs + 6]] + LE[ss[Cs + 7]] + "-" + LE[ss[Cs + 8]] + LE[ss[Cs + 9]] + "-" + LE[ss[Cs + 10]] + LE[ss[Cs + 11]] + LE[ss[Cs + 12]] + LE[ss[Cs + 13]] + LE[ss[Cs + 14]] + LE[ss[Cs + 15]]).toLowerCase()
        }(ks)
    }
    var UE;
    ! function(ss) {
      ss[ss.HANDSHAKE = 0] = "HANDSHAKE", ss[ss.FRAME = 1] = "FRAME", ss[ss.CLOSE = 2] = "CLOSE", ss[ss.HELLO = 3] = "HELLO"
    }(UE || (UE = {}));
    const yE = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class WE {
      getTransfer(ss) {
        var Cs;
        switch (ss.cmd) {
          case Bk.SUBSCRIBE:
          case Bk.UNSUBSCRIBE:
            return;
          default:
            return null !== (Cs = ss.transfer) && void 0 !== Cs ? Cs : void 0
        }
      }
      constructor(ss, Cs) {
        var ts;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new xs, this.pendingCommands = new Map, this.sendCommand = ss => {
            var Cs;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const ts = gE();
            null === (Cs = this.source) || void 0 === Cs || Cs.postMessage([UE.FRAME, Object.assign(Object.assign({}, ss), {
              nonce: ts
            })], this.sourceOrigin, this.getTransfer(ss));
            return new Promise(((ss, Cs) => {
              this.pendingCommands.set(ts, {
                resolve: ss,
                reject: Cs
              })
            }))
          }, this.commands = (ts = this.sendCommand, {
            authorize: CE(ts),
            captureLog: tE(ts),
            encourageHardwareAcceleration: kE(ts),
            getChannel: oE(ts),
            getChannelPermissions: OE(ts),
            getEntitlements: EE(ts),
            getPlatformBehaviors: zE(ts),
            getSkus: PE(ts),
            openExternalLink: hE(ts),
            openInviteDialog: pE(ts),
            setActivity: xE(ts),
            setConfig: DE(ts),
            setOrientationLockState: fE(ts),
            startPurchase: HE(ts),
            userSettingsGetLocale: TE(ts),
            getInstanceConnectedParticipants: wE(ts),
            authenticate: ME(ts),
            getActivityInstanceConnectedParticipants: wE(ts),
            getQuest: XE(ts),
            getQuestEnrollmentStatus: AE(ts),
            getRelationships: SE(ts),
            getUser: uE(ts),
            initiateImageUpload: nE(ts),
            inviteUserEmbedded: vE(ts),
            openShareMomentDialog: lE(ts),
            questStartTimer: VE(ts),
            requestProxyTicketRefresh: GE(ts),
            shareInteraction: aE(ts),
            shareLink: FE(ts)
          }), this.handleMessage = ss => {
            if (!yE.has(ss.origin)) return;
            const Cs = ss.data;
            if (!Array.isArray(Cs)) return;
            const [ts, ks] = Cs;
            switch (ts) {
              case UE.HELLO:
                return;
              case UE.CLOSE:
                return this.handleClose(ks);
              case UE.HANDSHAKE:
                return this.handleHandshake();
              case UE.FRAME:
                return this.handleFrame(ks);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = ss, this.configuration = null !== Cs && void 0 !== Cs ? Cs : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = Ck.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const ks = new URLSearchParams(this._getSearch()),
          os = ks.get("frame_id");
        if (!os) throw new Error("frame_id query param is not defined");
        this.frameId = os;
        const Es = ks.get("instance_id");
        if (!Es) throw new Error("instance_id query param is not defined");
        this.instanceId = Es;
        const Ps = ks.get("platform");
        if (!Ps) throw new Error("platform query param is not defined");
        if (Ps !== Ck.DESKTOP && Ps !== Ck.MOBILE) throw new Error(`Invalid query param "platform" of "${Ps}". Valid values are "${Ck.DESKTOP}" or "${Ck.MOBILE}"`);
        this.platform = Ps, this.customId = ks.get("custom_id"), this.referrerId = ks.get("referrer_id"), this.guildId = ks.get("guild_id"), this.channelId = ks.get("channel_id"), this.locationId = ks.get("location_id"), this.mobileAppVersion = ks.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var ss;
          return [null !== (ss = window.parent.opener) && void 0 !== ss ? ss : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(ss, Cs) {
        var ts;
        window.removeEventListener("message", this.handleMessage);
        const ks = gE();
        null === (ts = this.source) || void 0 === ts || ts.postMessage([UE.CLOSE, {
          code: ss,
          message: Cs,
          nonce: ks
        }], this.sourceOrigin)
      }
      async subscribe(ss, Cs) {
        for (var ts = arguments.length, ks = new Array(ts > 2 ? ts - 2 : 0), os = 2; os < ts; os++) ks[os - 2] = arguments[os];
        const [Es] = ks, Ps = this.eventBus.listenerCount(ss), Os = this.eventBus.on(ss, Cs);
        return Object.values(wo).includes(ss) && ss !== wo.READY && 0 === Ps && await this.sendCommand({
          cmd: Bk.SUBSCRIBE,
          args: Es,
          evt: ss
        }), Os
      }
      async unsubscribe(ss, Cs) {
        for (var ts = arguments.length, ks = new Array(ts > 2 ? ts - 2 : 0), os = 2; os < ts; os++) ks[os - 2] = arguments[os];
        const [Es] = ks;
        return ss !== wo.READY && 1 === this.eventBus.listenerCount(ss) && await this.sendCommand({
          cmd: Bk.UNSUBSCRIBE,
          evt: ss,
          args: Es
        }), this.eventBus.off(ss, Cs)
      }
      async ready() {
        this.isReady || await new Promise((ss => {
          this.eventBus.once(wo.READY, ss)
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
        const Cs = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          ts = this.parseMajorMobileVersion();
        (this.platform === Ck.DESKTOP || ts >= 250) && (Cs.sdk_version = this.sdkVersion), null === (ss = this.source) || void 0 === ss || ss.postMessage([UE.HANDSHAKE, Cs], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(wo.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const ss = (ss, Cs) => {
          this.commands.captureLog({
            level: ss,
            message: Cs
          })
        };
        bE.forEach((Cs => {
          ! function(ss, Cs, ts) {
            const ks = ss[Cs],
              os = ss;
            ks && (ss[Cs] = function() {
              const ss = [].slice.call(arguments),
                Es = "" + ss.join(" ");
              ts(Cs, Es), ks.apply(os, ss)
            })
          }(console, Cs, ss)
        }))
      }
      handleClose(ss) {
        eo.parse(ss)
      }
      handleHandshake() {}
      handleFrame(ss) {
        var Cs, ts;
        let ks;
        try {
          ks = mo(ss)
        } catch (os) {
          return console.error("Failed to parse", ss), void console.error(os)
        }
        if ("DISPATCH" === ks.cmd) this.eventBus.emit(ks.evt, ks.data);
        else {
          if (ks.evt === Mo) {
            if (null != ks.nonce) return null === (Cs = this.pendingCommands.get(ks.nonce)) || void 0 === Cs || Cs.reject(ks.data), void this.pendingCommands.delete(ks.nonce);
            this.eventBus.emit("error", new BE(ks.data.code, ks.data.message))
          }
          if (null == ks.nonce) return void console.error("Missing nonce", ss);
          null === (ts = this.pendingCommands.get(ks.nonce)) || void 0 === ts || ts.resolve(ks), this.pendingCommands.delete(ks.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var iE, rE = 1e9,
      ZE = !0,
      QE = "[DecimalError] ",
      JE = QE + "Invalid argument: ",
      IE = QE + "Exponent out of range: ",
      YE = Math.floor,
      dE = Math.pow,
      eE = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      NE = 1e7,
      mE = 9007199254740991,
      jE = YE(1286742750677284.5),
      sP = {};

    function CP(ss, Cs) {
      var ts, ks, os, Es, Ps, Os, zs, hs, ps = ss.constructor,
        xs = ps.precision;
      if (!ss.s || !Cs.s) return Cs.s || (Cs = new ps(ss)), ZE ? xP(Cs, xs) : Cs;
      if (zs = ss.d, hs = Cs.d, Ps = ss.e, os = Cs.e, zs = zs.slice(), Es = Ps - os) {
        for (Es < 0 ? (ks = zs, Es = -Es, Os = hs.length) : (ks = hs, os = Ps, Os = zs.length), Es > (Os = (Ps = Math.ceil(xs / 7)) > Os ? Ps + 1 : Os + 1) && (Es = Os, ks.length = 1), ks.reverse(); Es--;) ks.push(0);
        ks.reverse()
      }
      for ((Os = zs.length) - (Es = hs.length) < 0 && (Es = Os, ks = hs, hs = zs, zs = ks), ts = 0; Es;) ts = (zs[--Es] = zs[Es] + hs[Es] + ts) / NE | 0, zs[Es] %= NE;
      for (ts && (zs.unshift(ts), ++os), Os = zs.length; 0 == zs[--Os];) zs.pop();
      return Cs.d = zs, Cs.e = os, ZE ? xP(Cs, xs) : Cs
    }

    function tP(ss, Cs, ts) {
      if (ss !== ~~ss || ss < Cs || ss > ts) throw Error(JE + ss)
    }

    function kP(ss) {
      var Cs, ts, ks, os = ss.length - 1,
        Es = "",
        Ps = ss[0];
      if (os > 0) {
        for (Es += Ps, Cs = 1; Cs < os; Cs++)(ts = 7 - (ks = ss[Cs] + "").length) && (Es += zP(ts)), Es += ks;
        (ts = 7 - (ks = (Ps = ss[Cs]) + "").length) && (Es += zP(ts))
      } else if (0 === Ps) return "0";
      for (; Ps % 10 === 0;) Ps /= 10;
      return Es + Ps
    }
    sP.absoluteValue = sP.abs = function() {
      var ss = new this.constructor(this);
      return ss.s && (ss.s = 1), ss
    }, sP.comparedTo = sP.cmp = function(ss) {
      var Cs, ts, ks, os, Es = this;
      if (ss = new Es.constructor(ss), Es.s !== ss.s) return Es.s || -ss.s;
      if (Es.e !== ss.e) return Es.e > ss.e ^ Es.s < 0 ? 1 : -1;
      for (Cs = 0, ts = (ks = Es.d.length) < (os = ss.d.length) ? ks : os; Cs < ts; ++Cs)
        if (Es.d[Cs] !== ss.d[Cs]) return Es.d[Cs] > ss.d[Cs] ^ Es.s < 0 ? 1 : -1;
      return ks === os ? 0 : ks > os ^ Es.s < 0 ? 1 : -1
    }, sP.decimalPlaces = sP.dp = function() {
      var ss = this,
        Cs = ss.d.length - 1,
        ts = 7 * (Cs - ss.e);
      if (Cs = ss.d[Cs])
        for (; Cs % 10 == 0; Cs /= 10) ts--;
      return ts < 0 ? 0 : ts
    }, sP.dividedBy = sP.div = function(ss) {
      return oP(this, new this.constructor(ss))
    }, sP.dividedToIntegerBy = sP.idiv = function(ss) {
      var Cs = this.constructor;
      return xP(oP(this, new Cs(ss), 0, 1), Cs.precision)
    }, sP.equals = sP.eq = function(ss) {
      return !this.cmp(ss)
    }, sP.exponent = function() {
      return PP(this)
    }, sP.greaterThan = sP.gt = function(ss) {
      return this.cmp(ss) > 0
    }, sP.greaterThanOrEqualTo = sP.gte = function(ss) {
      return this.cmp(ss) >= 0
    }, sP.isInteger = sP.isint = function() {
      return this.e > this.d.length - 2
    }, sP.isNegative = sP.isneg = function() {
      return this.s < 0
    }, sP.isPositive = sP.ispos = function() {
      return this.s > 0
    }, sP.isZero = function() {
      return 0 === this.s
    }, sP.lessThan = sP.lt = function(ss) {
      return this.cmp(ss) < 0
    }, sP.lessThanOrEqualTo = sP.lte = function(ss) {
      return this.cmp(ss) < 1
    }, sP.logarithm = sP.log = function(ss) {
      var Cs, ts = this,
        ks = ts.constructor,
        os = ks.precision,
        Es = os + 5;
      if (void 0 === ss) ss = new ks(10);
      else if ((ss = new ks(ss)).s < 1 || ss.eq(iE)) throw Error(QE + "NaN");
      if (ts.s < 1) throw Error(QE + (ts.s ? "NaN" : "-Infinity"));
      return ts.eq(iE) ? new ks(0) : (ZE = !1, Cs = oP(hP(ts, Es), hP(ss, Es), Es), ZE = !0, xP(Cs, os))
    }, sP.minus = sP.sub = function(ss) {
      var Cs = this;
      return ss = new Cs.constructor(ss), Cs.s == ss.s ? DP(Cs, ss) : CP(Cs, (ss.s = -ss.s, ss))
    }, sP.modulo = sP.mod = function(ss) {
      var Cs, ts = this,
        ks = ts.constructor,
        os = ks.precision;
      if (!(ss = new ks(ss)).s) throw Error(QE + "NaN");
      return ts.s ? (ZE = !1, Cs = oP(ts, ss, 0, 1).times(ss), ZE = !0, ts.minus(Cs)) : xP(new ks(ts), os)
    }, sP.naturalExponential = sP.exp = function() {
      return EP(this)
    }, sP.naturalLogarithm = sP.ln = function() {
      return hP(this)
    }, sP.negated = sP.neg = function() {
      var ss = new this.constructor(this);
      return ss.s = -ss.s || 0, ss
    }, sP.plus = sP.add = function(ss) {
      var Cs = this;
      return ss = new Cs.constructor(ss), Cs.s == ss.s ? CP(Cs, ss) : DP(Cs, (ss.s = -ss.s, ss))
    }, sP.precision = sP.sd = function(ss) {
      var Cs, ts, ks, os = this;
      if (void 0 !== ss && ss !== !!ss && 1 !== ss && 0 !== ss) throw Error(JE + ss);
      if (Cs = PP(os) + 1, ts = 7 * (ks = os.d.length - 1) + 1, ks = os.d[ks]) {
        for (; ks % 10 == 0; ks /= 10) ts--;
        for (ks = os.d[0]; ks >= 10; ks /= 10) ts++
      }
      return ss && Cs > ts ? Cs : ts
    }, sP.squareRoot = sP.sqrt = function() {
      var ss, Cs, ts, ks, os, Es, Ps, Os = this,
        zs = Os.constructor;
      if (Os.s < 1) {
        if (!Os.s) return new zs(0);
        throw Error(QE + "NaN")
      }
      for (ss = PP(Os), ZE = !1, 0 == (os = Math.sqrt(+Os)) || os == 1 / 0 ? (((Cs = kP(Os.d)).length + ss) % 2 == 0 && (Cs += "0"), os = Math.sqrt(Cs), ss = YE((ss + 1) / 2) - (ss < 0 || ss % 2), ks = new zs(Cs = os == 1 / 0 ? "5e" + ss : (Cs = os.toExponential()).slice(0, Cs.indexOf("e") + 1) + ss)) : ks = new zs(os.toString()), os = Ps = (ts = zs.precision) + 3;;)
        if (ks = (Es = ks).plus(oP(Os, Es, Ps + 2)).times(.5), kP(Es.d).slice(0, Ps) === (Cs = kP(ks.d)).slice(0, Ps)) {
          if (Cs = Cs.slice(Ps - 3, Ps + 1), os == Ps && "4999" == Cs) {
            if (xP(Es, ts + 1, 0), Es.times(Es).eq(Os)) {
              ks = Es;
              break
            }
          } else if ("9999" != Cs) break;
          Ps += 4
        } return ZE = !0, xP(ks, ts)
    }, sP.times = sP.mul = function(ss) {
      var Cs, ts, ks, os, Es, Ps, Os, zs, hs, ps = this,
        xs = ps.constructor,
        Ds = ps.d,
        qs = (ss = new xs(ss)).d;
      if (!ps.s || !ss.s) return new xs(0);
      for (ss.s *= ps.s, ts = ps.e + ss.e, (zs = Ds.length) < (hs = qs.length) && (Es = Ds, Ds = qs, qs = Es, Ps = zs, zs = hs, hs = Ps), Es = [], ks = Ps = zs + hs; ks--;) Es.push(0);
      for (ks = hs; --ks >= 0;) {
        for (Cs = 0, os = zs + ks; os > ks;) Os = Es[os] + qs[ks] * Ds[os - ks - 1] + Cs, Es[os--] = Os % NE | 0, Cs = Os / NE | 0;
        Es[os] = (Es[os] + Cs) % NE | 0
      }
      for (; !Es[--Ps];) Es.pop();
      return Cs ? ++ts : Es.shift(), ss.d = Es, ss.e = ts, ZE ? xP(ss, xs.precision) : ss
    }, sP.toDecimalPlaces = sP.todp = function(ss, Cs) {
      var ts = this,
        ks = ts.constructor;
      return ts = new ks(ts), void 0 === ss ? ts : (tP(ss, 0, rE), void 0 === Cs ? Cs = ks.rounding : tP(Cs, 0, 8), xP(ts, ss + PP(ts) + 1, Cs))
    }, sP.toExponential = function(ss, Cs) {
      var ts, ks = this,
        os = ks.constructor;
      return void 0 === ss ? ts = qP(ks, !0) : (tP(ss, 0, rE), void 0 === Cs ? Cs = os.rounding : tP(Cs, 0, 8), ts = qP(ks = xP(new os(ks), ss + 1, Cs), !0, ss + 1)), ts
    }, sP.toFixed = function(ss, Cs) {
      var ts, ks, os = this,
        Es = os.constructor;
      return void 0 === ss ? qP(os) : (tP(ss, 0, rE), void 0 === Cs ? Cs = Es.rounding : tP(Cs, 0, 8), ts = qP((ks = xP(new Es(os), ss + PP(os) + 1, Cs)).abs(), !1, ss + PP(ks) + 1), os.isneg() && !os.isZero() ? "-" + ts : ts)
    }, sP.toInteger = sP.toint = function() {
      var ss = this,
        Cs = ss.constructor;
      return xP(new Cs(ss), PP(ss) + 1, Cs.rounding)
    }, sP.toNumber = function() {
      return +this
    }, sP.toPower = sP.pow = function(ss) {
      var Cs, ts, ks, os, Es, Ps, Os = this,
        zs = Os.constructor,
        hs = +(ss = new zs(ss));
      if (!ss.s) return new zs(iE);
      if (!(Os = new zs(Os)).s) {
        if (ss.s < 1) throw Error(QE + "Infinity");
        return Os
      }
      if (Os.eq(iE)) return Os;
      if (ks = zs.precision, ss.eq(iE)) return xP(Os, ks);
      if (Ps = (Cs = ss.e) >= (ts = ss.d.length - 1), Es = Os.s, Ps) {
        if ((ts = hs < 0 ? -hs : hs) <= mE) {
          for (os = new zs(iE), Cs = Math.ceil(ks / 7 + 4), ZE = !1; ts % 2 && fP((os = os.times(Os)).d, Cs), 0 !== (ts = YE(ts / 2));) fP((Os = Os.times(Os)).d, Cs);
          return ZE = !0, ss.s < 0 ? new zs(iE).div(os) : xP(os, ks)
        }
      } else if (Es < 0) throw Error(QE + "NaN");
      return Es = Es < 0 && 1 & ss.d[Math.max(Cs, ts)] ? -1 : 1, Os.s = 1, ZE = !1, os = ss.times(hP(Os, ks + 12)), ZE = !0, (os = EP(os)).s = Es, os
    }, sP.toPrecision = function(ss, Cs) {
      var ts, ks, os = this,
        Es = os.constructor;
      return void 0 === ss ? ks = qP(os, (ts = PP(os)) <= Es.toExpNeg || ts >= Es.toExpPos) : (tP(ss, 1, rE), void 0 === Cs ? Cs = Es.rounding : tP(Cs, 0, 8), ks = qP(os = xP(new Es(os), ss, Cs), ss <= (ts = PP(os)) || ts <= Es.toExpNeg, ss)), ks
    }, sP.toSignificantDigits = sP.tosd = function(ss, Cs) {
      var ts = this.constructor;
      return void 0 === ss ? (ss = ts.precision, Cs = ts.rounding) : (tP(ss, 1, rE), void 0 === Cs ? Cs = ts.rounding : tP(Cs, 0, 8)), xP(new ts(this), ss, Cs)
    }, sP.toString = sP.valueOf = sP.val = sP.toJSON = sP[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var ss = this,
        Cs = PP(ss),
        ts = ss.constructor;
      return qP(ss, Cs <= ts.toExpNeg || Cs >= ts.toExpPos)
    };
    var oP = function() {
      function ss(ss, Cs) {
        var ts, ks = 0,
          os = ss.length;
        for (ss = ss.slice(); os--;) ts = ss[os] * Cs + ks, ss[os] = ts % NE | 0, ks = ts / NE | 0;
        return ks && ss.unshift(ks), ss
      }

      function Cs(ss, Cs, ts, ks) {
        var os, Es;
        if (ts != ks) Es = ts > ks ? 1 : -1;
        else
          for (os = Es = 0; os < ts; os++)
            if (ss[os] != Cs[os]) {
              Es = ss[os] > Cs[os] ? 1 : -1;
              break
            } return Es
      }

      function ts(ss, Cs, ts) {
        for (var ks = 0; ts--;) ss[ts] -= ks, ks = ss[ts] < Cs[ts] ? 1 : 0, ss[ts] = ks * NE + ss[ts] - Cs[ts];
        for (; !ss[0] && ss.length > 1;) ss.shift()
      }
      return function(ks, os, Es, Ps) {
        var Os, zs, hs, ps, xs, Ds, qs, fs, Hs, Ts, Ms, ws, Xs, As, Ss, us, ns, vs, ls = ks.constructor,
          Vs = ks.s == os.s ? 1 : -1,
          Gs = ks.d,
          as = os.d;
        if (!ks.s) return new ls(ks);
        if (!os.s) throw Error(QE + "Division by zero");
        for (zs = ks.e - os.e, ns = as.length, Ss = Gs.length, fs = (qs = new ls(Vs)).d = [], hs = 0; as[hs] == (Gs[hs] || 0);) ++hs;
        if (as[hs] > (Gs[hs] || 0) && --zs, (ws = null == Es ? Es = ls.precision : Ps ? Es + (PP(ks) - PP(os)) + 1 : Es) < 0) return new ls(0);
        if (ws = ws / 7 + 2 | 0, hs = 0, 1 == ns)
          for (ps = 0, as = as[0], ws++;
            (hs < Ss || ps) && ws--; hs++) Xs = ps * NE + (Gs[hs] || 0), fs[hs] = Xs / as | 0, ps = Xs % as | 0;
        else {
          for ((ps = NE / (as[0] + 1) | 0) > 1 && (as = ss(as, ps), Gs = ss(Gs, ps), ns = as.length, Ss = Gs.length), As = ns, Ts = (Hs = Gs.slice(0, ns)).length; Ts < ns;) Hs[Ts++] = 0;
          (vs = as.slice()).unshift(0), us = as[0], as[1] >= NE / 2 && ++us;
          do {
            ps = 0, (Os = Cs(as, Hs, ns, Ts)) < 0 ? (Ms = Hs[0], ns != Ts && (Ms = Ms * NE + (Hs[1] || 0)), (ps = Ms / us | 0) > 1 ? (ps >= NE && (ps = NE - 1), 1 == (Os = Cs(xs = ss(as, ps), Hs, Ds = xs.length, Ts = Hs.length)) && (ps--, ts(xs, ns < Ds ? vs : as, Ds))) : (0 == ps && (Os = ps = 1), xs = as.slice()), (Ds = xs.length) < Ts && xs.unshift(0), ts(Hs, xs, Ts), -1 == Os && (Os = Cs(as, Hs, ns, Ts = Hs.length)) < 1 && (ps++, ts(Hs, ns < Ts ? vs : as, Ts)), Ts = Hs.length) : 0 === Os && (ps++, Hs = [0]), fs[hs++] = ps, Os && Hs[0] ? Hs[Ts++] = Gs[As] || 0 : (Hs = [Gs[As]], Ts = 1)
          } while ((As++ < Ss || void 0 !== Hs[0]) && ws--)
        }
        return fs[0] || fs.shift(), qs.e = zs, xP(qs, Ps ? Es + PP(qs) + 1 : Es)
      }
    }();

    function EP(ss, Cs) {
      var ts, ks, os, Es, Ps, Os = 0,
        zs = 0,
        hs = ss.constructor,
        ps = hs.precision;
      if (PP(ss) > 16) throw Error(IE + PP(ss));
      if (!ss.s) return new hs(iE);
      for (null == Cs ? (ZE = !1, Ps = ps) : Ps = Cs, Es = new hs(.03125); ss.abs().gte(.1);) ss = ss.times(Es), zs += 5;
      for (Ps += Math.log(dE(2, zs)) / Math.LN10 * 2 + 5 | 0, ts = ks = os = new hs(iE), hs.precision = Ps;;) {
        if (ks = xP(ks.times(ss), Ps), ts = ts.times(++Os), kP((Es = os.plus(oP(ks, ts, Ps))).d).slice(0, Ps) === kP(os.d).slice(0, Ps)) {
          for (; zs--;) os = xP(os.times(os), Ps);
          return hs.precision = ps, null == Cs ? (ZE = !0, xP(os, ps)) : os
        }
        os = Es
      }
    }

    function PP(ss) {
      for (var Cs = 7 * ss.e, ts = ss.d[0]; ts >= 10; ts /= 10) Cs++;
      return Cs
    }

    function OP(ss, Cs, ts) {
      if (Cs > ss.LN10.sd()) throw ZE = !0, ts && (ss.precision = ts), Error(QE + "LN10 precision limit exceeded");
      return xP(new ss(ss.LN10), Cs)
    }

    function zP(ss) {
      for (var Cs = ""; ss--;) Cs += "0";
      return Cs
    }

    function hP(ss, Cs) {
      var ts, ks, os, Es, Ps, Os, zs, hs, ps, xs = 1,
        Ds = ss,
        qs = Ds.d,
        fs = Ds.constructor,
        Hs = fs.precision;
      if (Ds.s < 1) throw Error(QE + (Ds.s ? "NaN" : "-Infinity"));
      if (Ds.eq(iE)) return new fs(0);
      if (null == Cs ? (ZE = !1, hs = Hs) : hs = Cs, Ds.eq(10)) return null == Cs && (ZE = !0), OP(fs, hs);
      if (hs += 10, fs.precision = hs, ks = (ts = kP(qs)).charAt(0), Es = PP(Ds), !(Math.abs(Es) < 15e14)) return zs = OP(fs, hs + 2, Hs).times(Es + ""), Ds = hP(new fs(ks + "." + ts.slice(1)), hs - 10).plus(zs), fs.precision = Hs, null == Cs ? (ZE = !0, xP(Ds, Hs)) : Ds;
      for (; ks < 7 && 1 != ks || 1 == ks && ts.charAt(1) > 3;) ks = (ts = kP((Ds = Ds.times(ss)).d)).charAt(0), xs++;
      for (Es = PP(Ds), ks > 1 ? (Ds = new fs("0." + ts), Es++) : Ds = new fs(ks + "." + ts.slice(1)), Os = Ps = Ds = oP(Ds.minus(iE), Ds.plus(iE), hs), ps = xP(Ds.times(Ds), hs), os = 3;;) {
        if (Ps = xP(Ps.times(ps), hs), kP((zs = Os.plus(oP(Ps, new fs(os), hs))).d).slice(0, hs) === kP(Os.d).slice(0, hs)) return Os = Os.times(2), 0 !== Es && (Os = Os.plus(OP(fs, hs + 2, Hs).times(Es + ""))), Os = oP(Os, new fs(xs), hs), fs.precision = Hs, null == Cs ? (ZE = !0, xP(Os, Hs)) : Os;
        Os = zs, os += 2
      }
    }

    function pP(ss, Cs) {
      var ts, ks, os;
      for ((ts = Cs.indexOf(".")) > -1 && (Cs = Cs.replace(".", "")), (ks = Cs.search(/e/i)) > 0 ? (ts < 0 && (ts = ks), ts += +Cs.slice(ks + 1), Cs = Cs.substring(0, ks)) : ts < 0 && (ts = Cs.length), ks = 0; 48 === Cs.charCodeAt(ks);) ++ks;
      for (os = Cs.length; 48 === Cs.charCodeAt(os - 1);) --os;
      if (Cs = Cs.slice(ks, os)) {
        if (os -= ks, ts = ts - ks - 1, ss.e = YE(ts / 7), ss.d = [], ks = (ts + 1) % 7, ts < 0 && (ks += 7), ks < os) {
          for (ks && ss.d.push(+Cs.slice(0, ks)), os -= 7; ks < os;) ss.d.push(+Cs.slice(ks, ks += 7));
          ks = 7 - (Cs = Cs.slice(ks)).length
        } else ks -= os;
        for (; ks--;) Cs += "0";
        if (ss.d.push(+Cs), ZE && (ss.e > jE || ss.e < -jE)) throw Error(IE + ts)
      } else ss.s = 0, ss.e = 0, ss.d = [0];
      return ss
    }

    function xP(ss, Cs, ts) {
      var ks, os, Es, Ps, Os, zs, hs, ps, xs = ss.d;
      for (Ps = 1, Es = xs[0]; Es >= 10; Es /= 10) Ps++;
      if ((ks = Cs - Ps) < 0) ks += 7, os = Cs, hs = xs[ps = 0];
      else {
        if ((ps = Math.ceil((ks + 1) / 7)) >= (Es = xs.length)) return ss;
        for (hs = Es = xs[ps], Ps = 1; Es >= 10; Es /= 10) Ps++;
        os = (ks %= 7) - 7 + Ps
      }
      if (void 0 !== ts && (Os = hs / (Es = dE(10, Ps - os - 1)) % 10 | 0, zs = Cs < 0 || void 0 !== xs[ps + 1] || hs % Es, zs = ts < 4 ? (Os || zs) && (0 == ts || ts == (ss.s < 0 ? 3 : 2)) : Os > 5 || 5 == Os && (4 == ts || zs || 6 == ts && (ks > 0 ? os > 0 ? hs / dE(10, Ps - os) : 0 : xs[ps - 1]) % 10 & 1 || ts == (ss.s < 0 ? 8 : 7))), Cs < 1 || !xs[0]) return zs ? (Es = PP(ss), xs.length = 1, Cs = Cs - Es - 1, xs[0] = dE(10, (7 - Cs % 7) % 7), ss.e = YE(-Cs / 7) || 0) : (xs.length = 1, xs[0] = ss.e = ss.s = 0), ss;
      if (0 == ks ? (xs.length = ps, Es = 1, ps--) : (xs.length = ps + 1, Es = dE(10, 7 - ks), xs[ps] = os > 0 ? (hs / dE(10, Ps - os) % dE(10, os) | 0) * Es : 0), zs)
        for (;;) {
          if (0 == ps) {
            (xs[0] += Es) == NE && (xs[0] = 1, ++ss.e);
            break
          }
          if (xs[ps] += Es, xs[ps] != NE) break;
          xs[ps--] = 0, Es = 1
        }
      for (ks = xs.length; 0 === xs[--ks];) xs.pop();
      if (ZE && (ss.e > jE || ss.e < -jE)) throw Error(IE + PP(ss));
      return ss
    }

    function DP(ss, Cs) {
      var ts, ks, os, Es, Ps, Os, zs, hs, ps, xs, Ds = ss.constructor,
        qs = Ds.precision;
      if (!ss.s || !Cs.s) return Cs.s ? Cs.s = -Cs.s : Cs = new Ds(ss), ZE ? xP(Cs, qs) : Cs;
      if (zs = ss.d, xs = Cs.d, ks = Cs.e, hs = ss.e, zs = zs.slice(), Ps = hs - ks) {
        for ((ps = Ps < 0) ? (ts = zs, Ps = -Ps, Os = xs.length) : (ts = xs, ks = hs, Os = zs.length), Ps > (os = Math.max(Math.ceil(qs / 7), Os) + 2) && (Ps = os, ts.length = 1), ts.reverse(), os = Ps; os--;) ts.push(0);
        ts.reverse()
      } else {
        for ((ps = (os = zs.length) < (Os = xs.length)) && (Os = os), os = 0; os < Os; os++)
          if (zs[os] != xs[os]) {
            ps = zs[os] < xs[os];
            break
          } Ps = 0
      }
      for (ps && (ts = zs, zs = xs, xs = ts, Cs.s = -Cs.s), Os = zs.length, os = xs.length - Os; os > 0; --os) zs[Os++] = 0;
      for (os = xs.length; os > Ps;) {
        if (zs[--os] < xs[os]) {
          for (Es = os; Es && 0 === zs[--Es];) zs[Es] = NE - 1;
          --zs[Es], zs[os] += NE
        }
        zs[os] -= xs[os]
      }
      for (; 0 === zs[--Os];) zs.pop();
      for (; 0 === zs[0]; zs.shift()) --ks;
      return zs[0] ? (Cs.d = zs, Cs.e = ks, ZE ? xP(Cs, qs) : Cs) : new Ds(0)
    }

    function qP(ss, Cs, ts) {
      var ks, os = PP(ss),
        Es = kP(ss.d),
        Ps = Es.length;
      return Cs ? (ts && (ks = ts - Ps) > 0 ? Es = Es.charAt(0) + "." + Es.slice(1) + zP(ks) : Ps > 1 && (Es = Es.charAt(0) + "." + Es.slice(1)), Es = Es + (os < 0 ? "e" : "e+") + os) : os < 0 ? (Es = "0." + zP(-os - 1) + Es, ts && (ks = ts - Ps) > 0 && (Es += zP(ks))) : os >= Ps ? (Es += zP(os + 1 - Ps), ts && (ks = ts - os - 1) > 0 && (Es = Es + "." + zP(ks))) : ((ks = os + 1) < Ps && (Es = Es.slice(0, ks) + "." + Es.slice(ks)), ts && (ks = ts - Ps) > 0 && (os + 1 === Ps && (Es += "."), Es += zP(ks))), ss.s < 0 ? "-" + Es : Es
    }

    function fP(ss, Cs) {
      if (ss.length > Cs) return ss.length = Cs, !0
    }

    function HP(ss) {
      if (!ss || "object" !== typeof ss) throw Error(QE + "Object expected");
      var Cs, ts, ks, os = ["precision", 1, rE, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (Cs = 0; Cs < os.length; Cs += 3)
        if (void 0 !== (ks = ss[ts = os[Cs]])) {
          if (!(YE(ks) === ks && ks >= os[Cs + 1] && ks <= os[Cs + 2])) throw Error(JE + ts + ": " + ks);
          this[ts] = ks
        } if (void 0 !== (ks = ss[ts = "LN10"])) {
        if (ks != Math.LN10) throw Error(JE + ts + ": " + ks);
        this[ts] = new this(ks)
      }
      return this
    }
    var TP = function ss(Cs) {
      var ts, ks, os;

      function Es(ss) {
        var Cs = this;
        if (!(Cs instanceof Es)) return new Es(ss);
        if (Cs.constructor = Es, ss instanceof Es) return Cs.s = ss.s, Cs.e = ss.e, void(Cs.d = (ss = ss.d) ? ss.slice() : ss);
        if ("number" === typeof ss) {
          if (0 * ss !== 0) throw Error(JE + ss);
          if (ss > 0) Cs.s = 1;
          else {
            if (!(ss < 0)) return Cs.s = 0, Cs.e = 0, void(Cs.d = [0]);
            ss = -ss, Cs.s = -1
          }
          return ss === ~~ss && ss < 1e7 ? (Cs.e = 0, void(Cs.d = [ss])) : pP(Cs, ss.toString())
        }
        if ("string" !== typeof ss) throw Error(JE + ss);
        if (45 === ss.charCodeAt(0) ? (ss = ss.slice(1), Cs.s = -1) : Cs.s = 1, !eE.test(ss)) throw Error(JE + ss);
        pP(Cs, ss)
      }
      if (Es.prototype = sP, Es.ROUND_UP = 0, Es.ROUND_DOWN = 1, Es.ROUND_CEIL = 2, Es.ROUND_FLOOR = 3, Es.ROUND_HALF_UP = 4, Es.ROUND_HALF_DOWN = 5, Es.ROUND_HALF_EVEN = 6, Es.ROUND_HALF_CEIL = 7, Es.ROUND_HALF_FLOOR = 8, Es.clone = ss, Es.config = Es.set = HP, void 0 === Cs && (Cs = {}), Cs)
        for (os = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], ts = 0; ts < os.length;) Cs.hasOwnProperty(ks = os[ts++]) || (Cs[ks] = this[ks]);
      return Es.config(Cs), Es
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    iE = new TP(1);
    var MP;
    ! function(ss) {
      ss.AED = "aed", ss.AFN = "afn", ss.ALL = "all", ss.AMD = "amd", ss.ANG = "ang", ss.AOA = "aoa", ss.ARS = "ars", ss.AUD = "aud", ss.AWG = "awg", ss.AZN = "azn", ss.BAM = "bam", ss.BBD = "bbd", ss.BDT = "bdt", ss.BGN = "bgn", ss.BHD = "bhd", ss.BIF = "bif", ss.BMD = "bmd", ss.BND = "bnd", ss.BOB = "bob", ss.BOV = "bov", ss.BRL = "brl", ss.BSD = "bsd", ss.BTN = "btn", ss.BWP = "bwp", ss.BYN = "byn", ss.BYR = "byr", ss.BZD = "bzd", ss.CAD = "cad", ss.CDF = "cdf", ss.CHE = "che", ss.CHF = "chf", ss.CHW = "chw", ss.CLF = "clf", ss.CLP = "clp", ss.CNY = "cny", ss.COP = "cop", ss.COU = "cou", ss.CRC = "crc", ss.CUC = "cuc", ss.CUP = "cup", ss.CVE = "cve", ss.CZK = "czk", ss.DJF = "djf", ss.DKK = "dkk", ss.DOP = "dop", ss.DZD = "dzd", ss.EGP = "egp", ss.ERN = "ern", ss.ETB = "etb", ss.EUR = "eur", ss.FJD = "fjd", ss.FKP = "fkp", ss.GBP = "gbp", ss.GEL = "gel", ss.GHS = "ghs", ss.GIP = "gip", ss.GMD = "gmd", ss.GNF = "gnf", ss.GTQ = "gtq", ss.GYD = "gyd", ss.HKD = "hkd", ss.HNL = "hnl", ss.HRK = "hrk", ss.HTG = "htg", ss.HUF = "huf", ss.IDR = "idr", ss.ILS = "ils", ss.INR = "inr", ss.IQD = "iqd", ss.IRR = "irr", ss.ISK = "isk", ss.JMD = "jmd", ss.JOD = "jod", ss.JPY = "jpy", ss.KES = "kes", ss.KGS = "kgs", ss.KHR = "khr", ss.KMF = "kmf", ss.KPW = "kpw", ss.KRW = "krw", ss.KWD = "kwd", ss.KYD = "kyd", ss.KZT = "kzt", ss.LAK = "lak", ss.LBP = "lbp", ss.LKR = "lkr", ss.LRD = "lrd", ss.LSL = "lsl", ss.LTL = "ltl", ss.LVL = "lvl", ss.LYD = "lyd", ss.MAD = "mad", ss.MDL = "mdl", ss.MGA = "mga", ss.MKD = "mkd", ss.MMK = "mmk", ss.MNT = "mnt", ss.MOP = "mop", ss.MRO = "mro", ss.MUR = "mur", ss.MVR = "mvr", ss.MWK = "mwk", ss.MXN = "mxn", ss.MXV = "mxv", ss.MYR = "myr", ss.MZN = "mzn", ss.NAD = "nad", ss.NGN = "ngn", ss.NIO = "nio", ss.NOK = "nok", ss.NPR = "npr", ss.NZD = "nzd", ss.OMR = "omr", ss.PAB = "pab", ss.PEN = "pen", ss.PGK = "pgk", ss.PHP = "php", ss.PKR = "pkr", ss.PLN = "pln", ss.PYG = "pyg", ss.QAR = "qar", ss.RON = "ron", ss.RSD = "rsd", ss.RUB = "rub", ss.RWF = "rwf", ss.SAR = "sar", ss.SBD = "sbd", ss.SCR = "scr", ss.SDG = "sdg", ss.SEK = "sek", ss.SGD = "sgd", ss.SHP = "shp", ss.SLL = "sll", ss.SOS = "sos", ss.SRD = "srd", ss.SSP = "ssp", ss.STD = "std", ss.SVC = "svc", ss.SYP = "syp", ss.SZL = "szl", ss.THB = "thb", ss.TJS = "tjs", ss.TMT = "tmt", ss.TND = "tnd", ss.TOP = "top", ss.TRY = "try", ss.TTD = "ttd", ss.TWD = "twd", ss.TZS = "tzs", ss.UAH = "uah", ss.UGX = "ugx", ss.USD = "usd", ss.USN = "usn", ss.USS = "uss", ss.UYI = "uyi", ss.UYU = "uyu", ss.UZS = "uzs", ss.VEF = "vef", ss.VND = "vnd", ss.VUV = "vuv", ss.WST = "wst", ss.XAF = "xaf", ss.XAG = "xag", ss.XAU = "xau", ss.XBA = "xba", ss.XBB = "xbb", ss.XBC = "xbc", ss.XBD = "xbd", ss.XCD = "xcd", ss.XDR = "xdr", ss.XFU = "xfu", ss.XOF = "xof", ss.XPD = "xpd", ss.XPF = "xpf", ss.XPT = "xpt", ss.XSU = "xsu", ss.XTS = "xts", ss.XUA = "xua", ss.YER = "yer", ss.ZAR = "zar", ss.ZMW = "zmw", ss.ZWL = "zwl"
    }(MP || (MP = {}));
    MP.AED, MP.AFN, MP.ALL, MP.AMD, MP.ANG, MP.AOA, MP.ARS, MP.AUD, MP.AWG, MP.AZN, MP.BAM, MP.BBD, MP.BDT, MP.BGN, MP.BHD, MP.BIF, MP.BMD, MP.BND, MP.BOB, MP.BOV, MP.BRL, MP.BSD, MP.BTN, MP.BWP, MP.BYR, MP.BYN, MP.BZD, MP.CAD, MP.CDF, MP.CHE, MP.CHF, MP.CHW, MP.CLF, MP.CLP, MP.CNY, MP.COP, MP.COU, MP.CRC, MP.CUC, MP.CUP, MP.CVE, MP.CZK, MP.DJF, MP.DKK, MP.DOP, MP.DZD, MP.EGP, MP.ERN, MP.ETB, MP.EUR, MP.FJD, MP.FKP, MP.GBP, MP.GEL, MP.GHS, MP.GIP, MP.GMD, MP.GNF, MP.GTQ, MP.GYD, MP.HKD, MP.HNL, MP.HRK, MP.HTG, MP.HUF, MP.IDR, MP.ILS, MP.INR, MP.IQD, MP.IRR, MP.ISK, MP.JMD, MP.JOD, MP.JPY, MP.KES, MP.KGS, MP.KHR, MP.KMF, MP.KPW, MP.KRW, MP.KWD, MP.KYD, MP.KZT, MP.LAK, MP.LBP, MP.LKR, MP.LRD, MP.LSL, MP.LTL, MP.LVL, MP.LYD, MP.MAD, MP.MDL, MP.MGA, MP.MKD, MP.MMK, MP.MNT, MP.MOP, MP.MRO, MP.MUR, MP.MVR, MP.MWK, MP.MXN, MP.MXV, MP.MYR, MP.MZN, MP.NAD, MP.NGN, MP.NIO, MP.NOK, MP.NPR, MP.NZD, MP.OMR, MP.PAB, MP.PEN, MP.PGK, MP.PHP, MP.PKR, MP.PLN, MP.PYG, MP.QAR, MP.RON, MP.RSD, MP.RUB, MP.RWF, MP.SAR, MP.SBD, MP.SCR, MP.SDG, MP.SEK, MP.SGD, MP.SHP, MP.SLL, MP.SOS, MP.SRD, MP.SSP, MP.STD, MP.SVC, MP.SYP, MP.SZL, MP.THB, MP.TJS, MP.TMT, MP.TND, MP.TOP, MP.TRY, MP.TTD, MP.TWD, MP.TZS, MP.UAH, MP.UGX, MP.USD, MP.USN, MP.USS, MP.UYI, MP.UYU, MP.UZS, MP.VEF, MP.VND, MP.VUV, MP.WST, MP.XAF, MP.XAG, MP.XAU, MP.XBA, MP.XBB, MP.XBC, MP.XBD, MP.XCD, MP.XDR, MP.XFU, MP.XOF, MP.XPD, MP.XPF, MP.XPT, MP.XSU, MP.XTS, MP.XUA, MP.YER, MP.ZAR, MP.ZMW, MP.ZWL;
    var wP, XP = {
      exports: {}
    };
    wP || (wP = 1, function(ss, Cs) {
      var ts = "__lodash_hash_undefined__",
        ks = 9007199254740991,
        Es = "[object Arguments]",
        Ps = "[object Array]",
        Os = "[object Boolean]",
        zs = "[object Date]",
        hs = "[object Error]",
        ps = "[object Function]",
        xs = "[object Map]",
        Ds = "[object Number]",
        qs = "[object Object]",
        fs = "[object Promise]",
        Hs = "[object RegExp]",
        Ts = "[object Set]",
        Ms = "[object String]",
        ws = "[object Symbol]",
        Xs = "[object WeakMap]",
        As = "[object ArrayBuffer]",
        Ss = "[object DataView]",
        us = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        ns = /^\w*$/,
        vs = /^\./,
        ls = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        Vs = /\\(\\)?/g,
        Gs = /^\[object .+?Constructor\]$/,
        as = /^(?:0|[1-9]\d*)$/,
        Fs = {};
      Fs["[object Float32Array]"] = Fs["[object Float64Array]"] = Fs["[object Int8Array]"] = Fs["[object Int16Array]"] = Fs["[object Int32Array]"] = Fs["[object Uint8Array]"] = Fs["[object Uint8ClampedArray]"] = Fs["[object Uint16Array]"] = Fs["[object Uint32Array]"] = !0, Fs[Es] = Fs[Ps] = Fs[As] = Fs[Os] = Fs[Ss] = Fs[zs] = Fs[hs] = Fs[ps] = Fs[xs] = Fs[Ds] = Fs[qs] = Fs[Hs] = Fs[Ts] = Fs[Ms] = Fs[Xs] = !1;
      var Bs = "object" == typeof os && os && os.Object === Object && os,
        bs = "object" == typeof self && self && self.Object === Object && self,
        cs = Bs || bs || Function("return this")(),
        Ks = Cs && !Cs.nodeType && Cs,
        Rs = Ks && ss && !ss.nodeType && ss,
        Ls = Rs && Rs.exports === Ks && Bs.process,
        gs = function() {
          try {
            return Ls && Ls.binding("util")
          } catch (ss) {}
        }(),
        Us = gs && gs.isTypedArray;

      function ys(ss, Cs) {
        for (var ts = -1, ks = ss ? ss.length : 0; ++ts < ks && !1 !== Cs(ss[ts], ts, ss););
        return ss
      }

      function Ws(ss, Cs) {
        for (var ts = -1, ks = ss ? ss.length : 0; ++ts < ks;)
          if (Cs(ss[ts], ts, ss)) return !0;
        return !1
      }

      function is(ss) {
        var Cs = !1;
        if (null != ss && "function" != typeof ss.toString) try {
          Cs = !!(ss + "")
        } catch (ts) {}
        return Cs
      }

      function rs(ss) {
        var Cs = -1,
          ts = Array(ss.size);
        return ss.forEach((function(ss, ks) {
          ts[++Cs] = [ks, ss]
        })), ts
      }

      function Zs(ss, Cs) {
        return function(ts) {
          return ss(Cs(ts))
        }
      }

      function Qs(ss) {
        var Cs = -1,
          ts = Array(ss.size);
        return ss.forEach((function(ss) {
          ts[++Cs] = ss
        })), ts
      }
      var Is = Array.prototype,
        Ys = Function.prototype,
        ds = Object.prototype,
        es = cs["__core-js_shared__"],
        Ns = function() {
          var ss = /[^.]+$/.exec(es && es.keys && es.keys.IE_PROTO || "");
          return ss ? "Symbol(src)_1." + ss : ""
        }(),
        ms = Ys.toString,
        sC = ds.hasOwnProperty,
        CC = ds.toString,
        tC = RegExp("^" + ms.call(sC).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        kC = cs.Symbol,
        oC = cs.Uint8Array,
        EC = Zs(Object.getPrototypeOf, Object),
        PC = Object.create,
        OC = ds.propertyIsEnumerable,
        zC = Is.splice,
        hC = Zs(Object.keys, Object),
        pC = ZC(cs, "DataView"),
        xC = ZC(cs, "Map"),
        DC = ZC(cs, "Promise"),
        qC = ZC(cs, "Set"),
        fC = ZC(cs, "WeakMap"),
        HC = ZC(Object, "create"),
        TC = mC(pC),
        MC = mC(xC),
        wC = mC(DC),
        XC = mC(qC),
        AC = mC(fC),
        SC = kC ? kC.prototype : void 0,
        uC = SC ? SC.valueOf : void 0,
        nC = SC ? SC.toString : void 0;

      function vC(ss) {
        var Cs = -1,
          ts = ss ? ss.length : 0;
        for (this.clear(); ++Cs < ts;) {
          var ks = ss[Cs];
          this.set(ks[0], ks[1])
        }
      }

      function lC(ss) {
        var Cs = -1,
          ts = ss ? ss.length : 0;
        for (this.clear(); ++Cs < ts;) {
          var ks = ss[Cs];
          this.set(ks[0], ks[1])
        }
      }

      function VC(ss) {
        var Cs = -1,
          ts = ss ? ss.length : 0;
        for (this.clear(); ++Cs < ts;) {
          var ks = ss[Cs];
          this.set(ks[0], ks[1])
        }
      }

      function GC(ss) {
        var Cs = -1,
          ts = ss ? ss.length : 0;
        for (this.__data__ = new VC; ++Cs < ts;) this.add(ss[Cs])
      }

      function aC(ss) {
        this.__data__ = new lC(ss)
      }

      function FC(ss, Cs) {
        var ts = tt(ss) || Ct(ss) ? function(ss, Cs) {
            for (var ts = -1, ks = Array(ss); ++ts < ss;) ks[ts] = Cs(ts);
            return ks
          }(ss.length, String) : [],
          ks = ts.length,
          os = !!ks;
        for (var Es in ss) !sC.call(ss, Es) || os && ("length" == Es || JC(Es, ks)) || ts.push(Es);
        return ts
      }

      function BC(ss, Cs) {
        for (var ts = ss.length; ts--;)
          if (st(ss[ts][0], Cs)) return ts;
        return -1
      }
      vC.prototype.clear = function() {
        this.__data__ = HC ? HC(null) : {}
      }, vC.prototype.delete = function(ss) {
        return this.has(ss) && delete this.__data__[ss]
      }, vC.prototype.get = function(ss) {
        var Cs = this.__data__;
        if (HC) {
          var ks = Cs[ss];
          return ks === ts ? void 0 : ks
        }
        return sC.call(Cs, ss) ? Cs[ss] : void 0
      }, vC.prototype.has = function(ss) {
        var Cs = this.__data__;
        return HC ? void 0 !== Cs[ss] : sC.call(Cs, ss)
      }, vC.prototype.set = function(ss, Cs) {
        return this.__data__[ss] = HC && void 0 === Cs ? ts : Cs, this
      }, lC.prototype.clear = function() {
        this.__data__ = []
      }, lC.prototype.delete = function(ss) {
        var Cs = this.__data__,
          ts = BC(Cs, ss);
        return !(ts < 0) && (ts == Cs.length - 1 ? Cs.pop() : zC.call(Cs, ts, 1), !0)
      }, lC.prototype.get = function(ss) {
        var Cs = this.__data__,
          ts = BC(Cs, ss);
        return ts < 0 ? void 0 : Cs[ts][1]
      }, lC.prototype.has = function(ss) {
        return BC(this.__data__, ss) > -1
      }, lC.prototype.set = function(ss, Cs) {
        var ts = this.__data__,
          ks = BC(ts, ss);
        return ks < 0 ? ts.push([ss, Cs]) : ts[ks][1] = Cs, this
      }, VC.prototype.clear = function() {
        this.__data__ = {
          hash: new vC,
          map: new(xC || lC),
          string: new vC
        }
      }, VC.prototype.delete = function(ss) {
        return rC(this, ss).delete(ss)
      }, VC.prototype.get = function(ss) {
        return rC(this, ss).get(ss)
      }, VC.prototype.has = function(ss) {
        return rC(this, ss).has(ss)
      }, VC.prototype.set = function(ss, Cs) {
        return rC(this, ss).set(ss, Cs), this
      }, GC.prototype.add = GC.prototype.push = function(ss) {
        return this.__data__.set(ss, ts), this
      }, GC.prototype.has = function(ss) {
        return this.__data__.has(ss)
      }, aC.prototype.clear = function() {
        this.__data__ = new lC
      }, aC.prototype.delete = function(ss) {
        return this.__data__.delete(ss)
      }, aC.prototype.get = function(ss) {
        return this.__data__.get(ss)
      }, aC.prototype.has = function(ss) {
        return this.__data__.has(ss)
      }, aC.prototype.set = function(ss, Cs) {
        var ts = this.__data__;
        if (ts instanceof lC) {
          var ks = ts.__data__;
          if (!xC || ks.length < 199) return ks.push([ss, Cs]), this;
          ts = this.__data__ = new VC(ks)
        }
        return ts.set(ss, Cs), this
      };
      var bC = function(ss, Cs, ts) {
        for (var ks = -1, os = Object(ss), Es = ts(ss), Ps = Es.length; Ps--;) {
          var Os = Es[++ks];
          if (!1 === Cs(os[Os], Os, os)) break
        }
        return ss
      };

      function cC(ss, Cs) {
        return ss && bC(ss, Cs, xt)
      }

      function KC(ss, Cs) {
        for (var ts = 0, ks = (Cs = IC(Cs, ss) ? [Cs] : WC(Cs)).length; null != ss && ts < ks;) ss = ss[NC(Cs[ts++])];
        return ts && ts == ks ? ss : void 0
      }

      function RC(ss, Cs) {
        return null != ss && Cs in Object(ss)
      }

      function LC(ss, Cs, ts, ks, os) {
        return ss === Cs || (null == ss || null == Cs || !Pt(ss) && !Ot(Cs) ? ss !== ss && Cs !== Cs : function(ss, Cs, ts, ks, os, ps) {
          var fs = tt(ss),
            Xs = tt(Cs),
            us = Ps,
            ns = Ps;
          fs || (us = (us = QC(ss)) == Es ? qs : us), Xs || (ns = (ns = QC(Cs)) == Es ? qs : ns);
          var vs = us == qs && !is(ss),
            ls = ns == qs && !is(Cs),
            Vs = us == ns;
          if (Vs && !vs) return ps || (ps = new aC), fs || pt(ss) ? iC(ss, Cs, ts, ks, os, ps) : function(ss, Cs, ts, ks, os, Es, Ps) {
            switch (ts) {
              case Ss:
                if (ss.byteLength != Cs.byteLength || ss.byteOffset != Cs.byteOffset) return !1;
                ss = ss.buffer, Cs = Cs.buffer;
              case As:
                return !(ss.byteLength != Cs.byteLength || !ks(new oC(ss), new oC(Cs)));
              case Os:
              case zs:
              case Ds:
                return st(+ss, +Cs);
              case hs:
                return ss.name == Cs.name && ss.message == Cs.message;
              case Hs:
              case Ms:
                return ss == Cs + "";
              case xs:
                var ps = rs;
              case Ts:
                var qs = 2 & Es;
                if (ps || (ps = Qs), ss.size != Cs.size && !qs) return !1;
                var fs = Ps.get(ss);
                if (fs) return fs == Cs;
                Es |= 1, Ps.set(ss, Cs);
                var Xs = iC(ps(ss), ps(Cs), ks, os, Es, Ps);
                return Ps.delete(ss), Xs;
              case ws:
                if (uC) return uC.call(ss) == uC.call(Cs)
            }
            return !1
          }(ss, Cs, us, ts, ks, os, ps);
          if (!(2 & os)) {
            var Gs = vs && sC.call(ss, "__wrapped__"),
              as = ls && sC.call(Cs, "__wrapped__");
            if (Gs || as) {
              var Fs = Gs ? ss.value() : ss,
                Bs = as ? Cs.value() : Cs;
              return ps || (ps = new aC), ts(Fs, Bs, ks, os, ps)
            }
          }
          return !!Vs && (ps || (ps = new aC), function(ss, Cs, ts, ks, os, Es) {
            var Ps = 2 & os,
              Os = xt(ss),
              zs = Os.length,
              hs = xt(Cs),
              ps = hs.length;
            if (zs != ps && !Ps) return !1;
            for (var xs = zs; xs--;) {
              var Ds = Os[xs];
              if (!(Ps ? Ds in Cs : sC.call(Cs, Ds))) return !1
            }
            var qs = Es.get(ss);
            if (qs && Es.get(Cs)) return qs == Cs;
            var fs = !0;
            Es.set(ss, Cs), Es.set(Cs, ss);
            for (var Hs = Ps; ++xs < zs;) {
              var Ts = ss[Ds = Os[xs]],
                Ms = Cs[Ds];
              if (ks) var ws = Ps ? ks(Ms, Ts, Ds, Cs, ss, Es) : ks(Ts, Ms, Ds, ss, Cs, Es);
              if (!(void 0 === ws ? Ts === Ms || ts(Ts, Ms, ks, os, Es) : ws)) {
                fs = !1;
                break
              }
              Hs || (Hs = "constructor" == Ds)
            }
            if (fs && !Hs) {
              var Xs = ss.constructor,
                As = Cs.constructor;
              Xs == As || !("constructor" in ss) || !("constructor" in Cs) || "function" == typeof Xs && Xs instanceof Xs && "function" == typeof As && As instanceof As || (fs = !1)
            }
            return Es.delete(ss), Es.delete(Cs), fs
          }(ss, Cs, ts, ks, os, ps))
        }(ss, Cs, LC, ts, ks, os))
      }

      function gC(ss) {
        return !(!Pt(ss) || (Cs = ss, Ns && Ns in Cs)) && (ot(ss) || is(ss) ? tC : Gs).test(mC(ss));
        var Cs
      }

      function UC(ss) {
        return "function" == typeof ss ? ss : null == ss ? Dt : "object" == typeof ss ? tt(ss) ? (Cs = ss[0], ts = ss[1], IC(Cs) && YC(ts) ? dC(NC(Cs), ts) : function(ss) {
          var ks = function(ss, Cs, ts) {
            var ks = null == ss ? void 0 : KC(ss, Cs);
            return void 0 === ks ? ts : ks
          }(ss, Cs);
          return void 0 === ks && ks === ts ? function(ss, Cs) {
            return null != ss && function(ss, Cs, ts) {
              Cs = IC(Cs, ss) ? [Cs] : WC(Cs);
              for (var ks, os = -1, Es = Cs.length; ++os < Es;) {
                var Ps = NC(Cs[os]);
                if (!(ks = null != ss && ts(ss, Ps))) break;
                ss = ss[Ps]
              }
              return ks || !!(Es = ss ? ss.length : 0) && Et(Es) && JC(Ps, Es) && (tt(ss) || Ct(ss))
            }(ss, Cs, RC)
          }(ss, Cs) : LC(ts, ks, void 0, 3)
        }) : function(ss) {
          var Cs = function(ss) {
            for (var Cs = xt(ss), ts = Cs.length; ts--;) {
              var ks = Cs[ts],
                os = ss[ks];
              Cs[ts] = [ks, os, YC(os)]
            }
            return Cs
          }(ss);
          return 1 == Cs.length && Cs[0][2] ? dC(Cs[0][0], Cs[0][1]) : function(ts) {
            return ts === ss || function(ss, Cs, ts, ks) {
              var os = ts.length,
                Es = os;
              if (null == ss) return !Es;
              for (ss = Object(ss); os--;) {
                var Ps = ts[os];
                if (Ps[2] ? Ps[1] !== ss[Ps[0]] : !(Ps[0] in ss)) return !1
              }
              for (; ++os < Es;) {
                var Os = (Ps = ts[os])[0],
                  zs = ss[Os],
                  hs = Ps[1];
                if (Ps[2]) {
                  if (void 0 === zs && !(Os in ss)) return !1
                } else if (!LC(hs, zs, ks, 3, new aC)) return !1
              }
              return !0
            }(ts, 0, Cs)
          }
        }(ss) : function(ss) {
          return IC(ss) ? (Cs = NC(ss), function(ss) {
            return null == ss ? void 0 : ss[Cs]
          }) : function(ss) {
            return function(Cs) {
              return KC(Cs, ss)
            }
          }(ss);
          var Cs
        }(ss);
        var Cs, ts
      }

      function yC(ss) {
        if (! function(ss) {
            var Cs = ss && ss.constructor,
              ts = "function" == typeof Cs && Cs.prototype || ds;
            return ss === ts
          }(ss)) return hC(ss);
        var Cs = [];
        for (var ts in Object(ss)) sC.call(ss, ts) && "constructor" != ts && Cs.push(ts);
        return Cs
      }

      function WC(ss) {
        return tt(ss) ? ss : eC(ss)
      }

      function iC(ss, Cs, ts, ks, os, Es) {
        var Ps = 2 & os,
          Os = ss.length,
          zs = Cs.length;
        if (Os != zs && !(Ps && zs > Os)) return !1;
        var hs = Es.get(ss);
        if (hs && Es.get(Cs)) return hs == Cs;
        var ps = -1,
          xs = !0,
          Ds = 1 & os ? new GC : void 0;
        for (Es.set(ss, Cs), Es.set(Cs, ss); ++ps < Os;) {
          var qs = ss[ps],
            fs = Cs[ps];
          if (ks) var Hs = Ps ? ks(fs, qs, ps, Cs, ss, Es) : ks(qs, fs, ps, ss, Cs, Es);
          if (void 0 !== Hs) {
            if (Hs) continue;
            xs = !1;
            break
          }
          if (Ds) {
            if (!Ws(Cs, (function(ss, Cs) {
                if (!Ds.has(Cs) && (qs === ss || ts(qs, ss, ks, os, Es))) return Ds.add(Cs)
              }))) {
              xs = !1;
              break
            }
          } else if (qs !== fs && !ts(qs, fs, ks, os, Es)) {
            xs = !1;
            break
          }
        }
        return Es.delete(ss), Es.delete(Cs), xs
      }

      function rC(ss, Cs) {
        var ts = ss.__data__;
        return function(ss) {
          var Cs = typeof ss;
          return "string" == Cs || "number" == Cs || "symbol" == Cs || "boolean" == Cs ? "__proto__" !== ss : null === ss
        }(Cs) ? ts["string" == typeof Cs ? "string" : "hash"] : ts.map
      }

      function ZC(ss, Cs) {
        var ts = function(ss, Cs) {
          return null == ss ? void 0 : ss[Cs]
        }(ss, Cs);
        return gC(ts) ? ts : void 0
      }
      var QC = function(ss) {
        return CC.call(ss)
      };

      function JC(ss, Cs) {
        return !!(Cs = null == Cs ? ks : Cs) && ("number" == typeof ss || as.test(ss)) && ss > -1 && ss % 1 == 0 && ss < Cs
      }

      function IC(ss, Cs) {
        if (tt(ss)) return !1;
        var ts = typeof ss;
        return !("number" != ts && "symbol" != ts && "boolean" != ts && null != ss && !zt(ss)) || ns.test(ss) || !us.test(ss) || null != Cs && ss in Object(Cs)
      }

      function YC(ss) {
        return ss === ss && !Pt(ss)
      }

      function dC(ss, Cs) {
        return function(ts) {
          return null != ts && ts[ss] === Cs && (void 0 !== Cs || ss in Object(ts))
        }
      }(pC && QC(new pC(new ArrayBuffer(1))) != Ss || xC && QC(new xC) != xs || DC && QC(DC.resolve()) != fs || qC && QC(new qC) != Ts || fC && QC(new fC) != Xs) && (QC = function(ss) {
        var Cs = CC.call(ss),
          ts = Cs == qs ? ss.constructor : void 0,
          ks = ts ? mC(ts) : void 0;
        if (ks) switch (ks) {
          case TC:
            return Ss;
          case MC:
            return xs;
          case wC:
            return fs;
          case XC:
            return Ts;
          case AC:
            return Xs
        }
        return Cs
      });
      var eC = jC((function(ss) {
        var Cs;
        ss = null == (Cs = ss) ? "" : function(ss) {
          if ("string" == typeof ss) return ss;
          if (zt(ss)) return nC ? nC.call(ss) : "";
          var Cs = ss + "";
          return "0" == Cs && 1 / ss == -1 / 0 ? "-0" : Cs
        }(Cs);
        var ts = [];
        return vs.test(ss) && ts.push(""), ss.replace(ls, (function(ss, Cs, ks, os) {
          ts.push(ks ? os.replace(Vs, "$1") : Cs || ss)
        })), ts
      }));

      function NC(ss) {
        if ("string" == typeof ss || zt(ss)) return ss;
        var Cs = ss + "";
        return "0" == Cs && 1 / ss == -1 / 0 ? "-0" : Cs
      }

      function mC(ss) {
        if (null != ss) {
          try {
            return ms.call(ss)
          } catch (Cs) {}
          try {
            return ss + ""
          } catch (Cs) {}
        }
        return ""
      }

      function jC(ss, Cs) {
        if ("function" != typeof ss || Cs && "function" != typeof Cs) throw new TypeError("Expected a function");
        var ts = function() {
          var ks = arguments,
            os = Cs ? Cs.apply(this, ks) : ks[0],
            Es = ts.cache;
          if (Es.has(os)) return Es.get(os);
          var Ps = ss.apply(this, ks);
          return ts.cache = Es.set(os, Ps), Ps
        };
        return ts.cache = new(jC.Cache || VC), ts
      }

      function st(ss, Cs) {
        return ss === Cs || ss !== ss && Cs !== Cs
      }

      function Ct(ss) {
        return function(ss) {
          return Ot(ss) && kt(ss)
        }(ss) && sC.call(ss, "callee") && (!OC.call(ss, "callee") || CC.call(ss) == Es)
      }
      jC.Cache = VC;
      var tt = Array.isArray;

      function kt(ss) {
        return null != ss && Et(ss.length) && !ot(ss)
      }

      function ot(ss) {
        var Cs = Pt(ss) ? CC.call(ss) : "";
        return Cs == ps || "[object GeneratorFunction]" == Cs
      }

      function Et(ss) {
        return "number" == typeof ss && ss > -1 && ss % 1 == 0 && ss <= ks
      }

      function Pt(ss) {
        var Cs = typeof ss;
        return !!ss && ("object" == Cs || "function" == Cs)
      }

      function Ot(ss) {
        return !!ss && "object" == typeof ss
      }

      function zt(ss) {
        return "symbol" == typeof ss || Ot(ss) && CC.call(ss) == ws
      }
      var ht, pt = Us ? (ht = Us, function(ss) {
        return ht(ss)
      }) : function(ss) {
        return Ot(ss) && Et(ss.length) && !!Fs[CC.call(ss)]
      };

      function xt(ss) {
        return kt(ss) ? FC(ss) : yC(ss)
      }

      function Dt(ss) {
        return ss
      }
      ss.exports = function(ss, Cs, ts) {
        var ks, os = tt(ss) || pt(ss);
        if (Cs = UC(Cs), null == ts)
          if (os || Pt(ss)) {
            var Es = ss.constructor;
            ts = os ? tt(ss) ? new Es : [] : ot(Es) && Pt(ks = EC(ss)) ? PC(ks) : {}
          } else ts = {};
        return (os ? ys : cC)(ss, (function(ss, ks, os) {
          return Cs(ts, ss, ks, os)
        })), ts
      }
    }(XP, XP.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      g: AP
    } = ks
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);