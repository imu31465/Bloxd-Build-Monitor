export const id = 172;
export const ids = [172];
export const modules = {
  8976: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Wc,
      f: () => wu,
      j: () => CE,
      n: () => dG
    });
    var us = {};
    Gs.r(us), Gs.d(us, {
      e: () => Wu,
      g: () => pu,
      f: () => Lu,
      i: () => Ou,
      j: () => zu,
      m: () => Un,
      s: () => Hu,
      o: () => Tu,
      u: () => qn,
      v: () => En,
      w: () => xn,
      y: () => Iu,
      C: () => eu,
      D: () => Kn,
      F: () => Zn,
      G: () => Pn,
      K: () => Bu,
      H: () => tu,
      M: () => bn,
      P: () => jn
    });
    var ns = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function cs(ss) {
      return ss && ss.__esModule && Object.prototype.hasOwnProperty.call(ss, "default") ? ss.default : ss
    }
    var Es, Ks = {
      exports: {}
    };
    var bs, os, Zs = (Es || (Es = 1, function(ss) {
        var ws = Object.prototype.hasOwnProperty,
          Gs = "~";

        function us() {}

        function ns(ss, ws, Gs) {
          this.ko = ss, this.context = ws, this.once = Gs || !1
        }

        function cs(ss, ws, us, cs, Es) {
          if ("function" !== typeof us) throw new TypeError("The listener must be a function");
          var Ks = new ns(us, cs || ss, Es),
            bs = Gs ? Gs + ws : ws;
          return ss._events[bs] ? ss._events[bs].ko ? ss._events[bs] = [ss._events[bs], Ks] : ss._events[bs].push(Ks) : (ss._events[bs] = Ks, ss._eventsCount++), ss
        }

        function Es(ss, ws) {
          0 === --ss._eventsCount ? ss._events = new us : delete ss._events[ws]
        }

        function Ks() {
          this._events = new us, this._eventsCount = 0
        }
        Object.create && (us.prototype = Object.create(null), (new us).__proto__ || (Gs = !1)), Ks.prototype.eventNames = function() {
          var ss, us, ns = [];
          if (0 === this._eventsCount) return ns;
          for (us in ss = this._events) ws.call(ss, us) && ns.push(Gs ? us.slice(1) : us);
          return Object.getOwnPropertySymbols ? ns.concat(Object.getOwnPropertySymbols(ss)) : ns
        }, Ks.prototype.listeners = function(ss) {
          var ws = Gs ? Gs + ss : ss,
            us = this._events[ws];
          if (!us) return [];
          if (us.ko) return [us.ko];
          for (var ns = 0, cs = us.length, Es = new Array(cs); ns < cs; ns++) Es[ns] = us[ns].ko;
          return Es
        }, Ks.prototype.listenerCount = function(ss) {
          var ws = Gs ? Gs + ss : ss,
            us = this._events[ws];
          return us ? us.ko ? 1 : us.length : 0
        }, Ks.prototype.emit = function(ss, ws, us, ns, cs, Es) {
          var Ks = Gs ? Gs + ss : ss;
          if (!this._events[Ks]) return !1;
          var bs, os, Zs = this._events[Ks],
            Us = arguments.length;
          if (Zs.ko) {
            switch (Zs.once && this.removeListener(ss, Zs.ko, void 0, !0), Us) {
              case 1:
                return Zs.ko.call(Zs.context), !0;
              case 2:
                return Zs.ko.call(Zs.context, ws), !0;
              case 3:
                return Zs.ko.call(Zs.context, ws, us), !0;
              case 4:
                return Zs.ko.call(Zs.context, ws, us, ns), !0;
              case 5:
                return Zs.ko.call(Zs.context, ws, us, ns, cs), !0;
              case 6:
                return Zs.ko.call(Zs.context, ws, us, ns, cs, Es), !0
            }
            for (os = 1, bs = new Array(Us - 1); os < Us; os++) bs[os - 1] = arguments[os];
            Zs.ko.apply(Zs.context, bs)
          } else {
            var Ps, xs = Zs.length;
            for (os = 0; os < xs; os++) switch (Zs[os].once && this.removeListener(ss, Zs[os].ko, void 0, !0), Us) {
              case 1:
                Zs[os].ko.call(Zs[os].context);
                break;
              case 2:
                Zs[os].ko.call(Zs[os].context, ws);
                break;
              case 3:
                Zs[os].ko.call(Zs[os].context, ws, us);
                break;
              case 4:
                Zs[os].ko.call(Zs[os].context, ws, us, ns);
                break;
              default:
                if (!bs)
                  for (Ps = 1, bs = new Array(Us - 1); Ps < Us; Ps++) bs[Ps - 1] = arguments[Ps];
                Zs[os].ko.apply(Zs[os].context, bs)
            }
          }
          return !0
        }, Ks.prototype.on = function(ss, ws, Gs) {
          return cs(this, ss, ws, Gs, !1)
        }, Ks.prototype.once = function(ss, ws, Gs) {
          return cs(this, ss, ws, Gs, !0)
        }, Ks.prototype.removeListener = function(ss, ws, us, ns) {
          var cs = Gs ? Gs + ss : ss;
          if (!this._events[cs]) return this;
          if (!ws) return Es(this, cs), this;
          var Ks = this._events[cs];
          if (Ks.ko) Ks.ko !== ws || ns && !Ks.once || us && Ks.context !== us || Es(this, cs);
          else {
            for (var bs = 0, os = [], Zs = Ks.length; bs < Zs; bs++)(Ks[bs].ko !== ws || ns && !Ks[bs].once || us && Ks[bs].context !== us) && os.push(Ks[bs]);
            os.length ? this._events[cs] = 1 === os.length ? os[0] : os : Es(this, cs)
          }
          return this
        }, Ks.prototype.Jk = function(ss) {
          var ws;
          return ss ? (ws = Gs ? Gs + ss : ss, this._events[ws] && Es(this, ws)) : (this._events = new us, this._eventsCount = 0), this
        }, Ks.prototype.off = Ks.prototype.removeListener, Ks.prototype.addListener = Ks.prototype.on, Ks.prefixed = Gs, Ks.EventEmitter = Ks, ss.exports = Ks
      }(Ks)), Ks.exports),
      Us = cs(Zs);
    ! function(ss) {
      ss.assertEqual = ss => ss, ss.assertIs = function(ss) {}, ss.assertNever = function(ss) {
        throw new Error
      }, ss.arrayToEnum = ss => {
        const ws = {};
        for (const Gs of ss) ws[Gs] = Gs;
        return ws
      }, ss.getValidEnumValues = ws => {
        const Gs = ss.objectKeys(ws).filter((ss => "number" !== typeof ws[ws[ss]])),
          us = {};
        for (const ss of Gs) us[ss] = ws[ss];
        return ss.objectValues(us)
      }, ss.objectValues = ws => ss.objectKeys(ws).map((function(ss) {
        return ws[ss]
      })), ss.objectKeys = "function" === typeof Object.keys ? ss => Object.keys(ss) : ss => {
        const ws = [];
        for (const Gs in ss) Object.prototype.hasOwnProperty.call(ss, Gs) && ws.push(Gs);
        return ws
      }, ss.find = (ss, ws) => {
        for (const Gs of ss)
          if (ws(Gs)) return Gs
      }, ss.isInteger = "function" === typeof Number.isInteger ? ss => Number.isInteger(ss) : ss => "number" === typeof ss && isFinite(ss) && Math.floor(ss) === ss, ss.joinValues = function(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return ss.map((ss => "string" === typeof ss ? `'${ss}'` : ss)).join(ws)
      }, ss.jsonStringifyReplacer = (ss, ws) => "bigint" === typeof ws ? ws.toString() : ws
    }(bs || (bs = {})),
    function(ss) {
      ss.mergeShapes = (ss, ws) => ({
        ...ss,
        ...ws
      })
    }(os || (os = {}));
    const Ps = bs.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      xs = ss => {
        switch (typeof ss) {
          case "undefined":
            return Ps.undefined;
          case "string":
            return Ps.string;
          case "number":
            return isNaN(ss) ? Ps.nan : Ps.number;
          case "boolean":
            return Ps.boolean;
          case "function":
            return Ps.function;
          case "bigint":
            return Ps.bigint;
          case "symbol":
            return Ps.symbol;
          case "object":
            return Array.isArray(ss) ? Ps.array : null === ss ? Ps.null : ss.then && "function" === typeof ss.then && ss.catch && "function" === typeof ss.catch ? Ps.promise : "undefined" !== typeof Map && ss instanceof Map ? Ps.map : "undefined" !== typeof Set && ss instanceof Set ? Ps.set : "undefined" !== typeof Date && ss instanceof Date ? Ps.date : Ps.object;
          default:
            return Ps.unknown
        }
      },
      qs = bs.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class ks extends Error {
      constructor(ss) {
        var ws;
        super(), ws = this, this.issues = [], this.addIssue = ss => {
          this.issues = [...this.issues, ss]
        }, this.addIssues = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          ws.issues = [...ws.issues, ...ss]
        };
        const Gs = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, Gs) : this.__proto__ = Gs, this.name = "ZodError", this.issues = ss
      }
      get errors() {
        return this.issues
      }
      format(ss) {
        const ws = ss || function(ss) {
            return ss.message
          },
          Gs = {
            _errors: []
          },
          us = ss => {
            for (const ns of ss.issues)
              if ("invalid_union" === ns.code) ns.unionErrors.map(us);
              else if ("invalid_return_type" === ns.code) us(ns.returnTypeError);
            else if ("invalid_arguments" === ns.code) us(ns.argumentsError);
            else if (0 === ns.path.length) Gs._errors.push(ws(ns));
            else {
              let ss = Gs,
                us = 0;
              for (; us < ns.path.length;) {
                const Gs = ns.path[us];
                us === ns.path.length - 1 ? (ss[Gs] = ss[Gs] || {
                  _errors: []
                }, ss[Gs]._errors.push(ws(ns))) : ss[Gs] = ss[Gs] || {
                  _errors: []
                }, ss = ss[Gs], us++
              }
            }
          };
        return us(this), Gs
      }
      static assert(ss) {
        if (!(ss instanceof ks)) throw new Error(`Not a ZodError: ${ss}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, bs.jsonStringifyReplacer, 2)
      }
      get eo() {
        return 0 === this.issues.length
      }
      flatten() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ss => ss.message;
        const ws = {},
          Gs = [];
        for (const us of this.issues) us.path.length > 0 ? (ws[us.path[0]] = ws[us.path[0]] || [], ws[us.path[0]].push(ss(us))) : Gs.push(ss(us));
        return {
          formErrors: Gs,
          fieldErrors: ws
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    ks.create = ss => new ks(ss);
    const Qs = (ss, ws) => {
      let Gs;
      switch (ss.code) {
        case qs.invalid_type:
          Gs = ss.received === Ps.undefined ? "Required" : `Expected ${ss.expected}, received ${ss.received}`;
          break;
        case qs.invalid_literal:
          Gs = `Invalid literal value, expected ${JSON.stringify(ss.expected,bs.jsonStringifyReplacer)}`;
          break;
        case qs.unrecognized_keys:
          Gs = `Unrecognized key(s) in object: ${bs.joinValues(ss.keys,", ")}`;
          break;
        case qs.invalid_union:
          Gs = "Invalid input";
          break;
        case qs.invalid_union_discriminator:
          Gs = `Invalid discriminator value. Expected ${bs.joinValues(ss.options)}`;
          break;
        case qs.invalid_enum_value:
          Gs = `Invalid enum value. Expected ${bs.joinValues(ss.options)}, received '${ss.received}'`;
          break;
        case qs.invalid_arguments:
          Gs = "Invalid function arguments";
          break;
        case qs.invalid_return_type:
          Gs = "Invalid function return type";
          break;
        case qs.invalid_date:
          Gs = "Invalid date";
          break;
        case qs.invalid_string:
          "object" === typeof ss.validation ? "includes" in ss.validation ? (Gs = `Invalid input: must include "${ss.validation.includes}"`, "number" === typeof ss.validation.position && (Gs = `${Gs} at one or more positions greater than or equal to ${ss.validation.position}`)) : "startsWith" in ss.validation ? Gs = `Invalid input: must start with "${ss.validation.startsWith}"` : "endsWith" in ss.validation ? Gs = `Invalid input: must end with "${ss.validation.endsWith}"` : bs.assertNever(ss.validation) : Gs = "regex" !== ss.validation ? `Invalid ${ss.validation}` : "Invalid";
          break;
        case qs.too_small:
          Gs = "array" === ss.type ? `Array must contain ${ss.exact?"exactly":ss.inclusive?"at least":"more than"} ${ss.minimum} element(s)` : "string" === ss.type ? `String must contain ${ss.exact?"exactly":ss.inclusive?"at least":"over"} ${ss.minimum} character(s)` : "number" === ss.type ? `Number must be ${ss.exact?"exactly equal to ":ss.inclusive?"greater than or equal to ":"greater than "}${ss.minimum}` : "date" === ss.type ? `Date must be ${ss.exact?"exactly equal to ":ss.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(ss.minimum))}` : "Invalid input";
          break;
        case qs.too_big:
          Gs = "array" === ss.type ? `Array must contain ${ss.exact?"exactly":ss.inclusive?"at most":"less than"} ${ss.maximum} element(s)` : "string" === ss.type ? `String must contain ${ss.exact?"exactly":ss.inclusive?"at most":"under"} ${ss.maximum} character(s)` : "number" === ss.type ? `Number must be ${ss.exact?"exactly":ss.inclusive?"less than or equal to":"less than"} ${ss.maximum}` : "bigint" === ss.type ? `BigInt must be ${ss.exact?"exactly":ss.inclusive?"less than or equal to":"less than"} ${ss.maximum}` : "date" === ss.type ? `Date must be ${ss.exact?"exactly":ss.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(ss.maximum))}` : "Invalid input";
          break;
        case qs.custom:
          Gs = "Invalid input";
          break;
        case qs.invalid_intersection_types:
          Gs = "Intersection results could not be merged";
          break;
        case qs.not_multiple_of:
          Gs = `Number must be a multiple of ${ss.multipleOf}`;
          break;
        case qs.not_finite:
          Gs = "Number must be finite";
          break;
        default:
          Gs = ws.defaultError, bs.assertNever(ss)
      }
      return {
        message: Gs
      }
    };
    let Ms = Qs;

    function ls() {
      return Ms
    }
    const Cs = ss => {
      const {
        data: ws,
        path: Gs,
        errorMaps: us,
        issueData: ns
      } = ss, cs = [...Gs, ...ns.path || []], Es = {
        ...ns,
        path: cs
      };
      if (void 0 !== ns.message) return {
        ...ns,
        path: cs,
        message: ns.message
      };
      let Ks = "";
      const bs = us.filter((ss => !!ss)).slice().reverse();
      for (const os of bs) Ks = os(Es, {
        data: ws,
        defaultError: Ks
      }).message;
      return {
        ...ns,
        path: cs,
        message: Ks
      }
    };

    function ms(ss, ws) {
      const Gs = ls(),
        us = Cs({
          issueData: ws,
          data: ss.data,
          path: ss.path,
          errorMaps: [ss.common.contextualErrorMap, ss.schemaErrorMap, Gs, Gs === Qs ? void 0 : Qs].filter((ss => !!ss))
        });
      ss.common.issues.push(us)
    }
    class gs {
      constructor() {
        this.value = "valid"
      }
      Gx() {
        "valid" === this.value && (this.value = "Gx")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(ss, ws) {
        const Gs = [];
        for (const us of ws) {
          if ("aborted" === us.status) return rs;
          "Gx" === us.status && ss.Gx(), Gs.push(us.value)
        }
        return {
          status: ss.value,
          value: Gs
        }
      }
      static async mergeObjectAsync(ss, ws) {
        const Gs = [];
        for (const us of ws) {
          const ss = await us.key,
            ws = await us.value;
          Gs.push({
            key: ss,
            value: ws
          })
        }
        return gs.mergeObjectSync(ss, Gs)
      }
      static mergeObjectSync(ss, ws) {
        const Gs = {};
        for (const us of ws) {
          const {
            key: ws,
            value: ns
          } = us;
          if ("aborted" === ws.status) return rs;
          if ("aborted" === ns.status) return rs;
          "Gx" === ws.status && ss.Gx(), "Gx" === ns.status && ss.Gx(), "__proto__" === ws.value || "undefined" === typeof ns.value && !us.alwaysSet || (Gs[ws.value] = ns.value)
        }
        return {
          status: ss.value,
          value: Gs
        }
      }
    }
    const rs = Object.freeze({
        status: "aborted"
      }),
      Ds = ss => ({
        status: "Gx",
        value: ss
      }),
      ys = ss => ({
        status: "valid",
        value: ss
      }),
      Fs = ss => "aborted" === ss.status,
      zs = ss => "Gx" === ss.status,
      Os = ss => "valid" === ss.status,
      Is = ss => "undefined" !== typeof Promise && ss instanceof Promise;

    function es(ss, ws, Gs, us) {
      if ("function" === typeof ws ? ss !== ws || !us : !ws.has(ss)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return ws.get(ss)
    }

    function Bs(ss, ws, Gs, us, ns) {
      if ("function" === typeof ws ? ss !== ws || !ns : !ws.has(ss)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return ws.set(ss, Gs), Gs
    }
    var Hs, Ts, hs;
    "function" === typeof SuppressedError && SuppressedError,
      function(ss) {
        ss.errToObj = ss => "string" === typeof ss ? {
          message: ss
        } : ss || {}, ss.toString = ss => "string" === typeof ss ? ss : null === ss || void 0 === ss ? void 0 : ss.message
      }(Hs || (Hs = {}));
    class Ss {
      constructor(ss, ws, Gs, us) {
        this._cachedPath = [], this.parent = ss, this.data = ws, this._path = Gs, this._key = us
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const ts = (ss, ws) => {
      if (Os(ws)) return {
        success: !0,
        data: ws.value
      };
      if (!ss.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const ws = new ks(ss.common.issues);
          return this._error = ws, this._error
        }
      }
    };

    function Rs(ss) {
      if (!ss) return {};
      const {
        errorMap: ws,
        invalid_type_error: Gs,
        required_error: us,
        description: ns
      } = ss;
      if (ws && (Gs || us)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (ws) return {
        errorMap: ws,
        description: ns
      };
      return {
        errorMap: (ws, ns) => {
          var cs, Es;
          const {
            message: Ks
          } = ss;
          return "invalid_enum_value" === ws.code ? {
            message: null !== Ks && void 0 !== Ks ? Ks : ns.defaultError
          } : "undefined" === typeof ns.data ? {
            message: null !== (cs = null !== Ks && void 0 !== Ks ? Ks : us) && void 0 !== cs ? cs : ns.defaultError
          } : "invalid_type" !== ws.code ? {
            message: ns.defaultError
          } : {
            message: null !== (Es = null !== Ks && void 0 !== Ks ? Ks : Gs) && void 0 !== Es ? Es : ns.defaultError
          }
        },
        description: ns
      }
    }
    class Ws {
      constructor(ss) {
        this.spa = this.safeParseAsync, this._def = ss, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(ss) {
        return xs(ss.data)
      }
      _getOrReturnCtx(ss, ws) {
        return ws || {
          common: ss.parent.common,
          data: ss.data,
          parsedType: xs(ss.data),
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
            parsedType: xs(ss.data),
            schemaErrorMap: this._def.errorMap,
            path: ss.path,
            parent: ss.parent
          }
        }
      }
      _parseSync(ss) {
        const ws = this._parse(ss);
        if (Is(ws)) throw new Error("Synchronous parse encountered promise.");
        return ws
      }
      _parseAsync(ss) {
        const ws = this._parse(ss);
        return Promise.resolve(ws)
      }
      parse(ss, ws) {
        const Gs = this.safeParse(ss, ws);
        if (Gs.success) return Gs.data;
        throw Gs.error
      }
      safeParse(ss, ws) {
        var Gs;
        const us = {
            common: {
              issues: [],
              async: null !== (Gs = null === ws || void 0 === ws ? void 0 : ws.async) && void 0 !== Gs && Gs,
              contextualErrorMap: null === ws || void 0 === ws ? void 0 : ws.errorMap
            },
            path: (null === ws || void 0 === ws ? void 0 : ws.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: ss,
            parsedType: xs(ss)
          },
          ns = this._parseSync({
            data: ss,
            path: us.path,
            parent: us
          });
        return ts(us, ns)
      }
      async parseAsync(ss, ws) {
        const Gs = await this.safeParseAsync(ss, ws);
        if (Gs.success) return Gs.data;
        throw Gs.error
      }
      async safeParseAsync(ss, ws) {
        const Gs = {
            common: {
              issues: [],
              contextualErrorMap: null === ws || void 0 === ws ? void 0 : ws.errorMap,
              async: !0
            },
            path: (null === ws || void 0 === ws ? void 0 : ws.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: ss,
            parsedType: xs(ss)
          },
          us = this._parse({
            data: ss,
            path: Gs.path,
            parent: Gs
          }),
          ns = await (Is(us) ? us : Promise.resolve(us));
        return ts(Gs, ns)
      }
      refine(ss, ws) {
        const Gs = ss => "string" === typeof ws || "undefined" === typeof ws ? {
          message: ws
        } : "function" === typeof ws ? ws(ss) : ws;
        return this._refinement(((ws, us) => {
          const ns = ss(ws),
            cs = () => us.addIssue({
              code: qs.custom,
              ...Gs(ws)
            });
          return "undefined" !== typeof Promise && ns instanceof Promise ? ns.then((ss => !!ss || (cs(), !1))) : !!ns || (cs(), !1)
        }))
      }
      refinement(ss, ws) {
        return this._refinement(((Gs, us) => !!ss(Gs) || (us.addIssue("function" === typeof ws ? ws(Gs, us) : ws), !1)))
      }
      _refinement(ss) {
        return new tw({
          schema: this,
          typeName: Aw.ZodEffects,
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
        return Rw.create(this, this._def)
      }
      nullable() {
        return Ww.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return Qw.create(this, this._def)
      }
      promise() {
        return Sw.create(this, this._def)
      }
      or(ss) {
        return Cw.create([this, ss], this._def)
      }
      and(ss) {
        return Dw.create(this, ss, this._def)
      }
      transform(ss) {
        return new tw({
          ...Rs(this._def),
          schema: this,
          typeName: Aw.ZodEffects,
          effect: {
            type: "transform",
            transform: ss
          }
        })
      }
      default (ss) {
        const ws = "function" === typeof ss ? ss : () => ss;
        return new Vw({
          ...Rs(this._def),
          innerType: this,
          defaultValue: ws,
          typeName: Aw.ZodDefault
        })
      }
      brand() {
        return new Yw({
          typeName: Aw.ZodBranded,
          type: this,
          ...Rs(this._def)
        })
      } catch (ss) {
        const ws = "function" === typeof ss ? ss : () => ss;
        return new Lw({
          ...Rs(this._def),
          innerType: this,
          catchValue: ws,
          typeName: Aw.ZodCatch
        })
      }
      describe(ss) {
        return new(0, this.constructor)({
          ...this._def,
          description: ss
        })
      }
      pipe(ss) {
        return aw.create(this, ss)
      }
      readonly() {
        return fw.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const Vs = /^c[^\s-]{8,}$/i,
      Ls = /^[0-9a-z]+$/,
      ps = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      vs = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      Ys = /^[a-z0-9_-]{21}$/i,
      as = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      fs = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let Ns;
    const Xs = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      As = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      ds = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      is = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      sw = new RegExp(`^${is}$`);

    function ww(ss) {
      let ws = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return ss.precision ? ws = `${ws}\\.\\d{${ss.precision}}` : null == ss.precision && (ws = `${ws}(\\.\\d+)?`), ws
    }

    function Gw(ss) {
      let ws = `${is}T${ww(ss)}`;
      const Gs = [];
      return Gs.push(ss.local ? "Z?" : "Z"), ss.offset && Gs.push("([+-]\\d{2}:?\\d{2})"), ws = `${ws}(${Gs.join("|")})`, new RegExp(`^${ws}$`)
    }

    function uw(ss, ws) {
      return !("v4" !== ws && ws || !Xs.test(ss)) || !("v6" !== ws && ws || !As.test(ss))
    }
    class nw extends Ws {
      _parse(ss) {
        this._def.coerce && (ss.data = String(ss.data));
        if (this._getType(ss) !== Ps.string) {
          const ws = this._getOrReturnCtx(ss);
          return ms(ws, {
            code: qs.invalid_type,
            expected: Ps.string,
            received: ws.parsedType
          }), rs
        }
        const ws = new gs;
        let Gs;
        for (const ns of this._def.checks)
          if ("min" === ns.kind) ss.data.length < ns.value && (Gs = this._getOrReturnCtx(ss, Gs), ms(Gs, {
            code: qs.too_small,
            minimum: ns.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: ns.message
          }), ws.Gx());
          else if ("max" === ns.kind) ss.data.length > ns.value && (Gs = this._getOrReturnCtx(ss, Gs), ms(Gs, {
          code: qs.too_big,
          maximum: ns.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: ns.message
        }), ws.Gx());
        else if ("length" === ns.kind) {
          const us = ss.data.length > ns.value,
            cs = ss.data.length < ns.value;
          (us || cs) && (Gs = this._getOrReturnCtx(ss, Gs), us ? ms(Gs, {
            code: qs.too_big,
            maximum: ns.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: ns.message
          }) : cs && ms(Gs, {
            code: qs.too_small,
            minimum: ns.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: ns.message
          }), ws.Gx())
        } else if ("email" === ns.kind) fs.test(ss.data) || (Gs = this._getOrReturnCtx(ss, Gs), ms(Gs, {
          validation: "email",
          code: qs.invalid_string,
          message: ns.message
        }), ws.Gx());
        else if ("emoji" === ns.kind) Ns || (Ns = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), Ns.test(ss.data) || (Gs = this._getOrReturnCtx(ss, Gs), ms(Gs, {
          validation: "emoji",
          code: qs.invalid_string,
          message: ns.message
        }), ws.Gx());
        else if ("uuid" === ns.kind) vs.test(ss.data) || (Gs = this._getOrReturnCtx(ss, Gs), ms(Gs, {
          validation: "uuid",
          code: qs.invalid_string,
          message: ns.message
        }), ws.Gx());
        else if ("nanoid" === ns.kind) Ys.test(ss.data) || (Gs = this._getOrReturnCtx(ss, Gs), ms(Gs, {
          validation: "nanoid",
          code: qs.invalid_string,
          message: ns.message
        }), ws.Gx());
        else if ("cuid" === ns.kind) Vs.test(ss.data) || (Gs = this._getOrReturnCtx(ss, Gs), ms(Gs, {
          validation: "cuid",
          code: qs.invalid_string,
          message: ns.message
        }), ws.Gx());
        else if ("cuid2" === ns.kind) Ls.test(ss.data) || (Gs = this._getOrReturnCtx(ss, Gs), ms(Gs, {
          validation: "cuid2",
          code: qs.invalid_string,
          message: ns.message
        }), ws.Gx());
        else if ("ulid" === ns.kind) ps.test(ss.data) || (Gs = this._getOrReturnCtx(ss, Gs), ms(Gs, {
          validation: "ulid",
          code: qs.invalid_string,
          message: ns.message
        }), ws.Gx());
        else if ("url" === ns.kind) try {
          new URL(ss.data)
        } catch (us) {
          Gs = this._getOrReturnCtx(ss, Gs), ms(Gs, {
            validation: "url",
            code: qs.invalid_string,
            message: ns.message
          }), ws.Gx()
        } else if ("regex" === ns.kind) {
          ns.regex.lastIndex = 0;
          ns.regex.test(ss.data) || (Gs = this._getOrReturnCtx(ss, Gs), ms(Gs, {
            validation: "regex",
            code: qs.invalid_string,
            message: ns.message
          }), ws.Gx())
        } else if ("trim" === ns.kind) ss.data = ss.data.trim();
        else if ("includes" === ns.kind) ss.data.includes(ns.value, ns.position) || (Gs = this._getOrReturnCtx(ss, Gs), ms(Gs, {
          code: qs.invalid_string,
          validation: {
            includes: ns.value,
            position: ns.position
          },
          message: ns.message
        }), ws.Gx());
        else if ("toLowerCase" === ns.kind) ss.data = ss.data.toLowerCase();
        else if ("toUpperCase" === ns.kind) ss.data = ss.data.toUpperCase();
        else if ("startsWith" === ns.kind) ss.data.startsWith(ns.value) || (Gs = this._getOrReturnCtx(ss, Gs), ms(Gs, {
          code: qs.invalid_string,
          validation: {
            startsWith: ns.value
          },
          message: ns.message
        }), ws.Gx());
        else if ("endsWith" === ns.kind) ss.data.endsWith(ns.value) || (Gs = this._getOrReturnCtx(ss, Gs), ms(Gs, {
          code: qs.invalid_string,
          validation: {
            endsWith: ns.value
          },
          message: ns.message
        }), ws.Gx());
        else if ("datetime" === ns.kind) {
          Gw(ns).test(ss.data) || (Gs = this._getOrReturnCtx(ss, Gs), ms(Gs, {
            code: qs.invalid_string,
            validation: "datetime",
            message: ns.message
          }), ws.Gx())
        } else if ("date" === ns.kind) {
          sw.test(ss.data) || (Gs = this._getOrReturnCtx(ss, Gs), ms(Gs, {
            code: qs.invalid_string,
            validation: "date",
            message: ns.message
          }), ws.Gx())
        } else if ("time" === ns.kind) {
          new RegExp(`^${ww(ns)}$`).test(ss.data) || (Gs = this._getOrReturnCtx(ss, Gs), ms(Gs, {
            code: qs.invalid_string,
            validation: "time",
            message: ns.message
          }), ws.Gx())
        } else "duration" === ns.kind ? as.test(ss.data) || (Gs = this._getOrReturnCtx(ss, Gs), ms(Gs, {
          validation: "duration",
          code: qs.invalid_string,
          message: ns.message
        }), ws.Gx()) : "ip" === ns.kind ? uw(ss.data, ns.version) || (Gs = this._getOrReturnCtx(ss, Gs), ms(Gs, {
          validation: "ip",
          code: qs.invalid_string,
          message: ns.message
        }), ws.Gx()) : "base64" === ns.kind ? ds.test(ss.data) || (Gs = this._getOrReturnCtx(ss, Gs), ms(Gs, {
          validation: "base64",
          code: qs.invalid_string,
          message: ns.message
        }), ws.Gx()) : bs.assertNever(ns);
        return {
          status: ws.value,
          value: ss.data
        }
      }
      _regex(ss, ws, Gs) {
        return this.refinement((ws => ss.test(ws)), {
          validation: ws,
          code: qs.invalid_string,
          ...Hs.errToObj(Gs)
        })
      }
      _addCheck(ss) {
        return new nw({
          ...this._def,
          checks: [...this._def.checks, ss]
        })
      }
      email(ss) {
        return this._addCheck({
          kind: "email",
          ...Hs.errToObj(ss)
        })
      }
      url(ss) {
        return this._addCheck({
          kind: "url",
          ...Hs.errToObj(ss)
        })
      }
      emoji(ss) {
        return this._addCheck({
          kind: "emoji",
          ...Hs.errToObj(ss)
        })
      }
      uuid(ss) {
        return this._addCheck({
          kind: "uuid",
          ...Hs.errToObj(ss)
        })
      }
      nanoid(ss) {
        return this._addCheck({
          kind: "nanoid",
          ...Hs.errToObj(ss)
        })
      }
      cuid(ss) {
        return this._addCheck({
          kind: "cuid",
          ...Hs.errToObj(ss)
        })
      }
      cuid2(ss) {
        return this._addCheck({
          kind: "cuid2",
          ...Hs.errToObj(ss)
        })
      }
      ulid(ss) {
        return this._addCheck({
          kind: "ulid",
          ...Hs.errToObj(ss)
        })
      }
      base64(ss) {
        return this._addCheck({
          kind: "base64",
          ...Hs.errToObj(ss)
        })
      }
      ip(ss) {
        return this._addCheck({
          kind: "ip",
          ...Hs.errToObj(ss)
        })
      }
      datetime(ss) {
        var ws, Gs;
        return "string" === typeof ss ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: ss
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === ss || void 0 === ss ? void 0 : ss.precision) ? null : null === ss || void 0 === ss ? void 0 : ss.precision,
          offset: null !== (ws = null === ss || void 0 === ss ? void 0 : ss.offset) && void 0 !== ws && ws,
          local: null !== (Gs = null === ss || void 0 === ss ? void 0 : ss.local) && void 0 !== Gs && Gs,
          ...Hs.errToObj(null === ss || void 0 === ss ? void 0 : ss.message)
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
          ...Hs.errToObj(null === ss || void 0 === ss ? void 0 : ss.message)
        })
      }
      duration(ss) {
        return this._addCheck({
          kind: "duration",
          ...Hs.errToObj(ss)
        })
      }
      regex(ss, ws) {
        return this._addCheck({
          kind: "regex",
          regex: ss,
          ...Hs.errToObj(ws)
        })
      }
      includes(ss, ws) {
        return this._addCheck({
          kind: "includes",
          value: ss,
          position: null === ws || void 0 === ws ? void 0 : ws.position,
          ...Hs.errToObj(null === ws || void 0 === ws ? void 0 : ws.message)
        })
      }
      startsWith(ss, ws) {
        return this._addCheck({
          kind: "startsWith",
          value: ss,
          ...Hs.errToObj(ws)
        })
      }
      endsWith(ss, ws) {
        return this._addCheck({
          kind: "endsWith",
          value: ss,
          ...Hs.errToObj(ws)
        })
      }
      min(ss, ws) {
        return this._addCheck({
          kind: "min",
          value: ss,
          ...Hs.errToObj(ws)
        })
      }
      max(ss, ws) {
        return this._addCheck({
          kind: "max",
          value: ss,
          ...Hs.errToObj(ws)
        })
      }
      length(ss, ws) {
        return this._addCheck({
          kind: "length",
          value: ss,
          ...Hs.errToObj(ws)
        })
      }
      nonempty(ss) {
        return this.min(1, Hs.errToObj(ss))
      }
      trim() {
        return new nw({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new nw({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new nw({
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
        for (const ws of this._def.checks) "min" === ws.kind && (null === ss || ws.value > ss) && (ss = ws.value);
        return ss
      }
      get maxLength() {
        let ss = null;
        for (const ws of this._def.checks) "max" === ws.kind && (null === ss || ws.value < ss) && (ss = ws.value);
        return ss
      }
    }

    function Ew(ss, ws) {
      const Gs = (ss.toString().split(".")[1] || "").length,
        us = (ws.toString().split(".")[1] || "").length,
        ns = Gs > us ? Gs : us;
      return parseInt(ss.toFixed(ns).replace(".", "")) % parseInt(ws.toFixed(ns).replace(".", "")) / Math.pow(10, ns)
    }
    nw.create = ss => {
      var ws;
      return new nw({
        checks: [],
        typeName: Aw.ZodString,
        coerce: null !== (ws = null === ss || void 0 === ss ? void 0 : ss.coerce) && void 0 !== ws && ws,
        ...Rs(ss)
      })
    };
    class Jw extends Ws {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(ss) {
        this._def.coerce && (ss.data = Number(ss.data));
        if (this._getType(ss) !== Ps.number) {
          const ws = this._getOrReturnCtx(ss);
          return ms(ws, {
            code: qs.invalid_type,
            expected: Ps.number,
            received: ws.parsedType
          }), rs
        }
        let ws;
        const Gs = new gs;
        for (const us of this._def.checks)
          if ("int" === us.kind) bs.isInteger(ss.data) || (ws = this._getOrReturnCtx(ss, ws), ms(ws, {
            code: qs.invalid_type,
            expected: "integer",
            received: "float",
            message: us.message
          }), Gs.Gx());
          else if ("min" === us.kind) {
          (us.inclusive ? ss.data < us.value : ss.data <= us.value) && (ws = this._getOrReturnCtx(ss, ws), ms(ws, {
            code: qs.too_small,
            minimum: us.value,
            type: "number",
            inclusive: us.inclusive,
            exact: !1,
            message: us.message
          }), Gs.Gx())
        } else if ("max" === us.kind) {
          (us.inclusive ? ss.data > us.value : ss.data >= us.value) && (ws = this._getOrReturnCtx(ss, ws), ms(ws, {
            code: qs.too_big,
            maximum: us.value,
            type: "number",
            inclusive: us.inclusive,
            exact: !1,
            message: us.message
          }), Gs.Gx())
        } else "multipleOf" === us.kind ? 0 !== Ew(ss.data, us.value) && (ws = this._getOrReturnCtx(ss, ws), ms(ws, {
          code: qs.not_multiple_of,
          multipleOf: us.value,
          message: us.message
        }), Gs.Gx()) : "finite" === us.kind ? Number.isFinite(ss.data) || (ws = this._getOrReturnCtx(ss, ws), ms(ws, {
          code: qs.not_finite,
          message: us.message
        }), Gs.Gx()) : bs.assertNever(us);
        return {
          status: Gs.value,
          value: ss.data
        }
      }
      gte(ss, ws) {
        return this.setLimit("min", ss, !0, Hs.toString(ws))
      }
      gt(ss, ws) {
        return this.setLimit("min", ss, !1, Hs.toString(ws))
      }
      lte(ss, ws) {
        return this.setLimit("max", ss, !0, Hs.toString(ws))
      }
      lt(ss, ws) {
        return this.setLimit("max", ss, !1, Hs.toString(ws))
      }
      setLimit(ss, ws, Gs, us) {
        return new Jw({
          ...this._def,
          checks: [...this._def.checks, {
            kind: ss,
            value: ws,
            inclusive: Gs,
            message: Hs.toString(us)
          }]
        })
      }
      _addCheck(ss) {
        return new Jw({
          ...this._def,
          checks: [...this._def.checks, ss]
        })
      }
      int(ss) {
        return this._addCheck({
          kind: "int",
          message: Hs.toString(ss)
        })
      }
      positive(ss) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: Hs.toString(ss)
        })
      }
      negative(ss) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: Hs.toString(ss)
        })
      }
      nonpositive(ss) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: Hs.toString(ss)
        })
      }
      nonnegative(ss) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: Hs.toString(ss)
        })
      }
      multipleOf(ss, ws) {
        return this._addCheck({
          kind: "multipleOf",
          value: ss,
          message: Hs.toString(ws)
        })
      }
      finite(ss) {
        return this._addCheck({
          kind: "finite",
          message: Hs.toString(ss)
        })
      }
      safe(ss) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: Hs.toString(ss)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: Hs.toString(ss)
        })
      }
      get minValue() {
        let ss = null;
        for (const ws of this._def.checks) "min" === ws.kind && (null === ss || ws.value > ss) && (ss = ws.value);
        return ss
      }
      get maxValue() {
        let ss = null;
        for (const ws of this._def.checks) "max" === ws.kind && (null === ss || ws.value < ss) && (ss = ws.value);
        return ss
      }
      get isInt() {
        return !!this._def.checks.find((ss => "int" === ss.kind || "multipleOf" === ss.kind && bs.isInteger(ss.value)))
      }
      get isFinite() {
        let ss = null,
          ws = null;
        for (const Gs of this._def.checks) {
          if ("finite" === Gs.kind || "int" === Gs.kind || "multipleOf" === Gs.kind) return !0;
          "min" === Gs.kind ? (null === ws || Gs.value > ws) && (ws = Gs.value) : "max" === Gs.kind && (null === ss || Gs.value < ss) && (ss = Gs.value)
        }
        return Number.isFinite(ws) && Number.isFinite(ss)
      }
    }
    Jw.create = ss => new Jw({
      checks: [],
      typeName: Aw.ZodNumber,
      coerce: (null === ss || void 0 === ss ? void 0 : ss.coerce) || !1,
      ...Rs(ss)
    });
    class Kw extends Ws {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(ss) {
        this._def.coerce && (ss.data = BigInt(ss.data));
        if (this._getType(ss) !== Ps.bigint) {
          const ws = this._getOrReturnCtx(ss);
          return ms(ws, {
            code: qs.invalid_type,
            expected: Ps.bigint,
            received: ws.parsedType
          }), rs
        }
        let ws;
        const Gs = new gs;
        for (const us of this._def.checks)
          if ("min" === us.kind) {
            (us.inclusive ? ss.data < us.value : ss.data <= us.value) && (ws = this._getOrReturnCtx(ss, ws), ms(ws, {
              code: qs.too_small,
              type: "bigint",
              minimum: us.value,
              inclusive: us.inclusive,
              message: us.message
            }), Gs.Gx())
          } else if ("max" === us.kind) {
          (us.inclusive ? ss.data > us.value : ss.data >= us.value) && (ws = this._getOrReturnCtx(ss, ws), ms(ws, {
            code: qs.too_big,
            type: "bigint",
            maximum: us.value,
            inclusive: us.inclusive,
            message: us.message
          }), Gs.Gx())
        } else "multipleOf" === us.kind ? ss.data % us.value !== BigInt(0) && (ws = this._getOrReturnCtx(ss, ws), ms(ws, {
          code: qs.not_multiple_of,
          multipleOf: us.value,
          message: us.message
        }), Gs.Gx()) : bs.assertNever(us);
        return {
          status: Gs.value,
          value: ss.data
        }
      }
      gte(ss, ws) {
        return this.setLimit("min", ss, !0, Hs.toString(ws))
      }
      gt(ss, ws) {
        return this.setLimit("min", ss, !1, Hs.toString(ws))
      }
      lte(ss, ws) {
        return this.setLimit("max", ss, !0, Hs.toString(ws))
      }
      lt(ss, ws) {
        return this.setLimit("max", ss, !1, Hs.toString(ws))
      }
      setLimit(ss, ws, Gs, us) {
        return new Kw({
          ...this._def,
          checks: [...this._def.checks, {
            kind: ss,
            value: ws,
            inclusive: Gs,
            message: Hs.toString(us)
          }]
        })
      }
      _addCheck(ss) {
        return new Kw({
          ...this._def,
          checks: [...this._def.checks, ss]
        })
      }
      positive(ss) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: Hs.toString(ss)
        })
      }
      negative(ss) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: Hs.toString(ss)
        })
      }
      nonpositive(ss) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: Hs.toString(ss)
        })
      }
      nonnegative(ss) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: Hs.toString(ss)
        })
      }
      multipleOf(ss, ws) {
        return this._addCheck({
          kind: "multipleOf",
          value: ss,
          message: Hs.toString(ws)
        })
      }
      get minValue() {
        let ss = null;
        for (const ws of this._def.checks) "min" === ws.kind && (null === ss || ws.value > ss) && (ss = ws.value);
        return ss
      }
      get maxValue() {
        let ss = null;
        for (const ws of this._def.checks) "max" === ws.kind && (null === ss || ws.value < ss) && (ss = ws.value);
        return ss
      }
    }
    Kw.create = ss => {
      var ws;
      return new Kw({
        checks: [],
        typeName: Aw.ZodBigInt,
        coerce: null !== (ws = null === ss || void 0 === ss ? void 0 : ss.coerce) && void 0 !== ws && ws,
        ...Rs(ss)
      })
    };
    class jw extends Ws {
      _parse(ss) {
        this._def.coerce && (ss.data = Boolean(ss.data));
        if (this._getType(ss) !== Ps.boolean) {
          const ws = this._getOrReturnCtx(ss);
          return ms(ws, {
            code: qs.invalid_type,
            expected: Ps.boolean,
            received: ws.parsedType
          }), rs
        }
        return ys(ss.data)
      }
    }
    jw.create = ss => new jw({
      typeName: Aw.ZodBoolean,
      coerce: (null === ss || void 0 === ss ? void 0 : ss.coerce) || !1,
      ...Rs(ss)
    });
    class bw extends Ws {
      _parse(ss) {
        this._def.coerce && (ss.data = new Date(ss.data));
        if (this._getType(ss) !== Ps.date) {
          const ws = this._getOrReturnCtx(ss);
          return ms(ws, {
            code: qs.invalid_type,
            expected: Ps.date,
            received: ws.parsedType
          }), rs
        }
        if (isNaN(ss.data.getTime())) {
          return ms(this._getOrReturnCtx(ss), {
            code: qs.invalid_date
          }), rs
        }
        const ws = new gs;
        let Gs;
        for (const us of this._def.checks) "min" === us.kind ? ss.data.getTime() < us.value && (Gs = this._getOrReturnCtx(ss, Gs), ms(Gs, {
          code: qs.too_small,
          message: us.message,
          inclusive: !0,
          exact: !1,
          minimum: us.value,
          type: "date"
        }), ws.Gx()) : "max" === us.kind ? ss.data.getTime() > us.value && (Gs = this._getOrReturnCtx(ss, Gs), ms(Gs, {
          code: qs.too_big,
          message: us.message,
          inclusive: !0,
          exact: !1,
          maximum: us.value,
          type: "date"
        }), ws.Gx()) : bs.assertNever(us);
        return {
          status: ws.value,
          value: new Date(ss.data.getTime())
        }
      }
      _addCheck(ss) {
        return new bw({
          ...this._def,
          checks: [...this._def.checks, ss]
        })
      }
      min(ss, ws) {
        return this._addCheck({
          kind: "min",
          value: ss.getTime(),
          message: Hs.toString(ws)
        })
      }
      max(ss, ws) {
        return this._addCheck({
          kind: "max",
          value: ss.getTime(),
          message: Hs.toString(ws)
        })
      }
      get minDate() {
        let ss = null;
        for (const ws of this._def.checks) "min" === ws.kind && (null === ss || ws.value > ss) && (ss = ws.value);
        return null != ss ? new Date(ss) : null
      }
      get maxDate() {
        let ss = null;
        for (const ws of this._def.checks) "max" === ws.kind && (null === ss || ws.value < ss) && (ss = ws.value);
        return null != ss ? new Date(ss) : null
      }
    }
    bw.create = ss => new bw({
      checks: [],
      coerce: (null === ss || void 0 === ss ? void 0 : ss.coerce) || !1,
      typeName: Aw.ZodDate,
      ...Rs(ss)
    });
    class ow extends Ws {
      _parse(ss) {
        if (this._getType(ss) !== Ps.symbol) {
          const ws = this._getOrReturnCtx(ss);
          return ms(ws, {
            code: qs.invalid_type,
            expected: Ps.symbol,
            received: ws.parsedType
          }), rs
        }
        return ys(ss.data)
      }
    }
    ow.create = ss => new ow({
      typeName: Aw.ZodSymbol,
      ...Rs(ss)
    });
    class Zw extends Ws {
      _parse(ss) {
        if (this._getType(ss) !== Ps.undefined) {
          const ws = this._getOrReturnCtx(ss);
          return ms(ws, {
            code: qs.invalid_type,
            expected: Ps.undefined,
            received: ws.parsedType
          }), rs
        }
        return ys(ss.data)
      }
    }
    Zw.create = ss => new Zw({
      typeName: Aw.ZodUndefined,
      ...Rs(ss)
    });
    class Uw extends Ws {
      _parse(ss) {
        if (this._getType(ss) !== Ps.null) {
          const ws = this._getOrReturnCtx(ss);
          return ms(ws, {
            code: qs.invalid_type,
            expected: Ps.null,
            received: ws.parsedType
          }), rs
        }
        return ys(ss.data)
      }
    }
    Uw.create = ss => new Uw({
      typeName: Aw.ZodNull,
      ...Rs(ss)
    });
    class Pw extends Ws {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(ss) {
        return ys(ss.data)
      }
    }
    Pw.create = ss => new Pw({
      typeName: Aw.ZodAny,
      ...Rs(ss)
    });
    class xw extends Ws {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(ss) {
        return ys(ss.data)
      }
    }
    xw.create = ss => new xw({
      typeName: Aw.ZodUnknown,
      ...Rs(ss)
    });
    class qw extends Ws {
      _parse(ss) {
        const ws = this._getOrReturnCtx(ss);
        return ms(ws, {
          code: qs.invalid_type,
          expected: Ps.never,
          received: ws.parsedType
        }), rs
      }
    }
    qw.create = ss => new qw({
      typeName: Aw.ZodNever,
      ...Rs(ss)
    });
    class kw extends Ws {
      _parse(ss) {
        if (this._getType(ss) !== Ps.undefined) {
          const ws = this._getOrReturnCtx(ss);
          return ms(ws, {
            code: qs.invalid_type,
            expected: Ps.void,
            received: ws.parsedType
          }), rs
        }
        return ys(ss.data)
      }
    }
    kw.create = ss => new kw({
      typeName: Aw.ZodVoid,
      ...Rs(ss)
    });
    class Qw extends Ws {
      _parse(ss) {
        const {
          ctx: ws,
          status: Gs
        } = this._processInputParams(ss), us = this._def;
        if (ws.parsedType !== Ps.array) return ms(ws, {
          code: qs.invalid_type,
          expected: Ps.array,
          received: ws.parsedType
        }), rs;
        if (null !== us.exactLength) {
          const ss = ws.data.length > us.exactLength.value,
            ns = ws.data.length < us.exactLength.value;
          (ss || ns) && (ms(ws, {
            code: ss ? qs.too_big : qs.too_small,
            minimum: ns ? us.exactLength.value : void 0,
            maximum: ss ? us.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: us.exactLength.message
          }), Gs.Gx())
        }
        if (null !== us.minLength && ws.data.length < us.minLength.value && (ms(ws, {
            code: qs.too_small,
            minimum: us.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: us.minLength.message
          }), Gs.Gx()), null !== us.maxLength && ws.data.length > us.maxLength.value && (ms(ws, {
            code: qs.too_big,
            maximum: us.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: us.maxLength.message
          }), Gs.Gx()), ws.common.async) return Promise.all([...ws.data].map(((ss, Gs) => us.type._parseAsync(new Ss(ws, ss, ws.path, Gs))))).then((ss => gs.mergeArray(Gs, ss)));
        const ns = [...ws.data].map(((ss, Gs) => us.type._parseSync(new Ss(ws, ss, ws.path, Gs))));
        return gs.mergeArray(Gs, ns)
      }
      get element() {
        return this._def.type
      }
      min(ss, ws) {
        return new Qw({
          ...this._def,
          minLength: {
            value: ss,
            message: Hs.toString(ws)
          }
        })
      }
      max(ss, ws) {
        return new Qw({
          ...this._def,
          maxLength: {
            value: ss,
            message: Hs.toString(ws)
          }
        })
      }
      length(ss, ws) {
        return new Qw({
          ...this._def,
          exactLength: {
            value: ss,
            message: Hs.toString(ws)
          }
        })
      }
      nonempty(ss) {
        return this.min(1, ss)
      }
    }

    function Mw(ss) {
      if (ss instanceof lw) {
        const ws = {};
        for (const Gs in ss.shape) {
          const us = ss.shape[Gs];
          ws[Gs] = Rw.create(Mw(us))
        }
        return new lw({
          ...ss._def,
          shape: () => ws
        })
      }
      return ss instanceof Qw ? new Qw({
        ...ss._def,
        type: Mw(ss.element)
      }) : ss instanceof Rw ? Rw.create(Mw(ss.unwrap())) : ss instanceof Ww ? Ww.create(Mw(ss.unwrap())) : ss instanceof yw ? yw.create(ss.items.map((ss => Mw(ss)))) : ss
    }
    Qw.create = (ss, ws) => new Qw({
      type: ss,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: Aw.ZodArray,
      ...Rs(ws)
    });
    class lw extends Ws {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const ss = this._def.shape(),
          ws = bs.objectKeys(ss);
        return this._cached = {
          shape: ss,
          keys: ws
        }
      }
      _parse(ss) {
        if (this._getType(ss) !== Ps.object) {
          const ws = this._getOrReturnCtx(ss);
          return ms(ws, {
            code: qs.invalid_type,
            expected: Ps.object,
            received: ws.parsedType
          }), rs
        }
        const {
          status: ws,
          ctx: Gs
        } = this._processInputParams(ss), {
          shape: us,
          keys: ns
        } = this._getCached(), cs = [];
        if (!(this._def.catchall instanceof qw && "strip" === this._def.unknownKeys))
          for (const Ks in Gs.data) ns.includes(Ks) || cs.push(Ks);
        const Es = [];
        for (const Ks of ns) {
          const ss = us[Ks],
            ws = Gs.data[Ks];
          Es.push({
            key: {
              status: "valid",
              value: Ks
            },
            value: ss._parse(new Ss(Gs, ws, Gs.path, Ks)),
            alwaysSet: Ks in Gs.data
          })
        }
        if (this._def.catchall instanceof qw) {
          const ss = this._def.unknownKeys;
          if ("passthrough" === ss)
            for (const ws of cs) Es.push({
              key: {
                status: "valid",
                value: ws
              },
              value: {
                status: "valid",
                value: Gs.data[ws]
              }
            });
          else if ("strict" === ss) cs.length > 0 && (ms(Gs, {
            code: qs.unrecognized_keys,
            keys: cs
          }), ws.Gx());
          else if ("strip" !== ss) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const ss = this._def.catchall;
          for (const ws of cs) {
            const us = Gs.data[ws];
            Es.push({
              key: {
                status: "valid",
                value: ws
              },
              value: ss._parse(new Ss(Gs, us, Gs.path, ws)),
              alwaysSet: ws in Gs.data
            })
          }
        }
        return Gs.common.async ? Promise.resolve().then((async () => {
          const ss = [];
          for (const ws of Es) {
            const Gs = await ws.key,
              us = await ws.value;
            ss.push({
              key: Gs,
              value: us,
              alwaysSet: ws.alwaysSet
            })
          }
          return ss
        })).then((ss => gs.mergeObjectSync(ws, ss))) : gs.mergeObjectSync(ws, Es)
      }
      get shape() {
        return this._def.shape()
      }
      strict(ss) {
        return Hs.errToObj, new lw({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== ss ? {
            errorMap: (ws, Gs) => {
              var us, ns, cs, Es;
              const Ks = null !== (cs = null === (ns = (us = this._def).errorMap) || void 0 === ns ? void 0 : ns.call(us, ws, Gs).message) && void 0 !== cs ? cs : Gs.defaultError;
              return "unrecognized_keys" === ws.code ? {
                message: null !== (Es = Hs.errToObj(ss).message) && void 0 !== Es ? Es : Ks
              } : {
                message: Ks
              }
            }
          } : {}
        })
      }
      strip() {
        return new lw({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new lw({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(ss) {
        return new lw({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...ss
          })
        })
      }
      merge(ss) {
        return new lw({
          unknownKeys: ss._def.unknownKeys,
          catchall: ss._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...ss._def.shape()
          }),
          typeName: Aw.ZodObject
        })
      }
      setKey(ss, ws) {
        return this.augment({
          [ss]: ws
        })
      }
      catchall(ss) {
        return new lw({
          ...this._def,
          catchall: ss
        })
      }
      IU(ss) {
        const ws = {};
        return bs.objectKeys(ss).forEach((Gs => {
          ss[Gs] && this.shape[Gs] && (ws[Gs] = this.shape[Gs])
        })), new lw({
          ...this._def,
          shape: () => ws
        })
      }
      omit(ss) {
        const ws = {};
        return bs.objectKeys(this.shape).forEach((Gs => {
          ss[Gs] || (ws[Gs] = this.shape[Gs])
        })), new lw({
          ...this._def,
          shape: () => ws
        })
      }
      deepPartial() {
        return Mw(this)
      }
      partial(ss) {
        const ws = {};
        return bs.objectKeys(this.shape).forEach((Gs => {
          const us = this.shape[Gs];
          ss && !ss[Gs] ? ws[Gs] = us : ws[Gs] = us.optional()
        })), new lw({
          ...this._def,
          shape: () => ws
        })
      }
      required(ss) {
        const ws = {};
        return bs.objectKeys(this.shape).forEach((Gs => {
          if (ss && !ss[Gs]) ws[Gs] = this.shape[Gs];
          else {
            let ss = this.shape[Gs];
            for (; ss instanceof Rw;) ss = ss._def.innerType;
            ws[Gs] = ss
          }
        })), new lw({
          ...this._def,
          shape: () => ws
        })
      }
      keyof() {
        return Hw(bs.objectKeys(this.shape))
      }
    }
    lw.create = (ss, ws) => new lw({
      shape: () => ss,
      unknownKeys: "strip",
      catchall: qw.create(),
      typeName: Aw.ZodObject,
      ...Rs(ws)
    }), lw.strictCreate = (ss, ws) => new lw({
      shape: () => ss,
      unknownKeys: "strict",
      catchall: qw.create(),
      typeName: Aw.ZodObject,
      ...Rs(ws)
    }), lw.lazycreate = (ss, ws) => new lw({
      shape: ss,
      unknownKeys: "strip",
      catchall: qw.create(),
      typeName: Aw.ZodObject,
      ...Rs(ws)
    });
    class Cw extends Ws {
      _parse(ss) {
        const {
          ctx: ws
        } = this._processInputParams(ss), Gs = this._def.options;
        if (ws.common.async) return Promise.all(Gs.map((async ss => {
          const Gs = {
            ...ws,
            common: {
              ...ws.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await ss._parseAsync({
              data: ws.data,
              path: ws.path,
              parent: Gs
            }),
            ctx: Gs
          }
        }))).then((function(ss) {
          for (const ws of ss)
            if ("valid" === ws.result.status) return ws.result;
          for (const us of ss)
            if ("Gx" === us.result.status) return ws.common.issues.push(...us.ctx.common.issues), us.result;
          const Gs = ss.map((ss => new ks(ss.ctx.common.issues)));
          return ms(ws, {
            code: qs.invalid_union,
            unionErrors: Gs
          }), rs
        }));
        {
          let ss;
          const us = [];
          for (const cs of Gs) {
            const Gs = {
                ...ws,
                common: {
                  ...ws.common,
                  issues: []
                },
                parent: null
              },
              ns = cs._parseSync({
                data: ws.data,
                path: ws.path,
                parent: Gs
              });
            if ("valid" === ns.status) return ns;
            "Gx" !== ns.status || ss || (ss = {
              result: ns,
              ctx: Gs
            }), Gs.common.issues.length && us.push(Gs.common.issues)
          }
          if (ss) return ws.common.issues.push(...ss.ctx.common.issues), ss.result;
          const ns = us.map((ss => new ks(ss)));
          return ms(ws, {
            code: qs.invalid_union,
            unionErrors: ns
          }), rs
        }
      }
      get options() {
        return this._def.options
      }
    }
    Cw.create = (ss, ws) => new Cw({
      options: ss,
      typeName: Aw.ZodUnion,
      ...Rs(ws)
    });
    const mw = ss => ss instanceof ew ? mw(ss.schema) : ss instanceof tw ? mw(ss.innerType()) : ss instanceof Bw ? [ss.value] : ss instanceof Tw ? ss.options : ss instanceof hw ? bs.objectValues(ss.enum) : ss instanceof Vw ? mw(ss._def.innerType) : ss instanceof Zw ? [void 0] : ss instanceof Uw ? [null] : ss instanceof Rw ? [void 0, ...mw(ss.unwrap())] : ss instanceof Ww ? [null, ...mw(ss.unwrap())] : ss instanceof Yw || ss instanceof fw ? mw(ss.unwrap()) : ss instanceof Lw ? mw(ss._def.innerType) : [];
    class gw extends Ws {
      _parse(ss) {
        const {
          ctx: ws
        } = this._processInputParams(ss);
        if (ws.parsedType !== Ps.object) return ms(ws, {
          code: qs.invalid_type,
          expected: Ps.object,
          received: ws.parsedType
        }), rs;
        const Gs = this.discriminator,
          us = ws.data[Gs],
          ns = this.optionsMap.get(us);
        return ns ? ws.common.async ? ns._parseAsync({
          data: ws.data,
          path: ws.path,
          parent: ws
        }) : ns._parseSync({
          data: ws.data,
          path: ws.path,
          parent: ws
        }) : (ms(ws, {
          code: qs.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [Gs]
        }), rs)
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
      static create(ss, ws, Gs) {
        const us = new Map;
        for (const ns of ws) {
          const ws = mw(ns.shape[ss]);
          if (!ws.length) throw new Error(`A discriminator value for key \`${ss}\` could not be extracted from all schema options`);
          for (const Gs of ws) {
            if (us.has(Gs)) throw new Error(`Discriminator property ${String(ss)} has duplicate value ${String(Gs)}`);
            us.set(Gs, ns)
          }
        }
        return new gw({
          typeName: Aw.ZodDiscriminatedUnion,
          discriminator: ss,
          options: ws,
          optionsMap: us,
          ...Rs(Gs)
        })
      }
    }

    function rw(ss, ws) {
      const Gs = xs(ss),
        us = xs(ws);
      if (ss === ws) return {
        valid: !0,
        data: ss
      };
      if (Gs === Ps.object && us === Ps.object) {
        const Gs = bs.objectKeys(ws),
          us = bs.objectKeys(ss).filter((ss => -1 !== Gs.indexOf(ss))),
          ns = {
            ...ss,
            ...ws
          };
        for (const cs of us) {
          const Gs = rw(ss[cs], ws[cs]);
          if (!Gs.valid) return {
            valid: !1
          };
          ns[cs] = Gs.data
        }
        return {
          valid: !0,
          data: ns
        }
      }
      if (Gs === Ps.array && us === Ps.array) {
        if (ss.length !== ws.length) return {
          valid: !1
        };
        const Gs = [];
        for (let us = 0; us < ss.length; us++) {
          const ns = rw(ss[us], ws[us]);
          if (!ns.valid) return {
            valid: !1
          };
          Gs.push(ns.data)
        }
        return {
          valid: !0,
          data: Gs
        }
      }
      return Gs === Ps.date && us === Ps.date && +ss === +ws ? {
        valid: !0,
        data: ss
      } : {
        valid: !1
      }
    }
    class Dw extends Ws {
      _parse(ss) {
        const {
          status: ws,
          ctx: Gs
        } = this._processInputParams(ss), us = (ss, us) => {
          if (Fs(ss) || Fs(us)) return rs;
          const ns = rw(ss.value, us.value);
          return ns.valid ? ((zs(ss) || zs(us)) && ws.Gx(), {
            status: ws.value,
            value: ns.data
          }) : (ms(Gs, {
            code: qs.invalid_intersection_types
          }), rs)
        };
        return Gs.common.async ? Promise.all([this._def.left._parseAsync({
          data: Gs.data,
          path: Gs.path,
          parent: Gs
        }), this._def.right._parseAsync({
          data: Gs.data,
          path: Gs.path,
          parent: Gs
        })]).then((ss => {
          let [ws, Gs] = ss;
          return us(ws, Gs)
        })) : us(this._def.left._parseSync({
          data: Gs.data,
          path: Gs.path,
          parent: Gs
        }), this._def.right._parseSync({
          data: Gs.data,
          path: Gs.path,
          parent: Gs
        }))
      }
    }
    Dw.create = (ss, ws, Gs) => new Dw({
      left: ss,
      right: ws,
      typeName: Aw.ZodIntersection,
      ...Rs(Gs)
    });
    class yw extends Ws {
      _parse(ss) {
        const {
          status: ws,
          ctx: Gs
        } = this._processInputParams(ss);
        if (Gs.parsedType !== Ps.array) return ms(Gs, {
          code: qs.invalid_type,
          expected: Ps.array,
          received: Gs.parsedType
        }), rs;
        if (Gs.data.length < this._def.items.length) return ms(Gs, {
          code: qs.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), rs;
        !this._def.rest && Gs.data.length > this._def.items.length && (ms(Gs, {
          code: qs.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), ws.Gx());
        const us = [...Gs.data].map(((ss, ws) => {
          const us = this._def.items[ws] || this._def.rest;
          return us ? us._parse(new Ss(Gs, ss, Gs.path, ws)) : null
        })).filter((ss => !!ss));
        return Gs.common.async ? Promise.all(us).then((ss => gs.mergeArray(ws, ss))) : gs.mergeArray(ws, us)
      }
      get items() {
        return this._def.items
      }
      rest(ss) {
        return new yw({
          ...this._def,
          rest: ss
        })
      }
    }
    yw.create = (ss, ws) => {
      if (!Array.isArray(ss)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new yw({
        items: ss,
        typeName: Aw.ZodTuple,
        rest: null,
        ...Rs(ws)
      })
    };
    class Fw extends Ws {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(ss) {
        const {
          status: ws,
          ctx: Gs
        } = this._processInputParams(ss);
        if (Gs.parsedType !== Ps.object) return ms(Gs, {
          code: qs.invalid_type,
          expected: Ps.object,
          received: Gs.parsedType
        }), rs;
        const us = [],
          ns = this._def.keyType,
          cs = this._def.valueType;
        for (const Es in Gs.data) us.push({
          key: ns._parse(new Ss(Gs, Es, Gs.path, Es)),
          value: cs._parse(new Ss(Gs, Gs.data[Es], Gs.path, Es)),
          alwaysSet: Es in Gs.data
        });
        return Gs.common.async ? gs.mergeObjectAsync(ws, us) : gs.mergeObjectSync(ws, us)
      }
      get element() {
        return this._def.valueType
      }
      static create(ss, ws, Gs) {
        return new Fw(ws instanceof Ws ? {
          keyType: ss,
          valueType: ws,
          typeName: Aw.ZodRecord,
          ...Rs(Gs)
        } : {
          keyType: nw.create(),
          valueType: ss,
          typeName: Aw.ZodRecord,
          ...Rs(ws)
        })
      }
    }
    class zw extends Ws {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(ss) {
        const {
          status: ws,
          ctx: Gs
        } = this._processInputParams(ss);
        if (Gs.parsedType !== Ps.map) return ms(Gs, {
          code: qs.invalid_type,
          expected: Ps.map,
          received: Gs.parsedType
        }), rs;
        const us = this._def.keyType,
          ns = this._def.valueType,
          cs = [...Gs.data.entries()].map(((ss, ws) => {
            let [cs, Es] = ss;
            return {
              key: us._parse(new Ss(Gs, cs, Gs.path, [ws, "key"])),
              value: ns._parse(new Ss(Gs, Es, Gs.path, [ws, "value"]))
            }
          }));
        if (Gs.common.async) {
          const ss = new Map;
          return Promise.resolve().then((async () => {
            for (const Gs of cs) {
              const us = await Gs.key,
                ns = await Gs.value;
              if ("aborted" === us.status || "aborted" === ns.status) return rs;
              "Gx" !== us.status && "Gx" !== ns.status || ws.Gx(), ss.set(us.value, ns.value)
            }
            return {
              status: ws.value,
              value: ss
            }
          }))
        } {
          const ss = new Map;
          for (const Gs of cs) {
            const us = Gs.key,
              ns = Gs.value;
            if ("aborted" === us.status || "aborted" === ns.status) return rs;
            "Gx" !== us.status && "Gx" !== ns.status || ws.Gx(), ss.set(us.value, ns.value)
          }
          return {
            status: ws.value,
            value: ss
          }
        }
      }
    }
    zw.create = (ss, ws, Gs) => new zw({
      valueType: ws,
      keyType: ss,
      typeName: Aw.ZodMap,
      ...Rs(Gs)
    });
    class Ow extends Ws {
      _parse(ss) {
        const {
          status: ws,
          ctx: Gs
        } = this._processInputParams(ss);
        if (Gs.parsedType !== Ps.set) return ms(Gs, {
          code: qs.invalid_type,
          expected: Ps.set,
          received: Gs.parsedType
        }), rs;
        const us = this._def;
        null !== us.minSize && Gs.data.size < us.minSize.value && (ms(Gs, {
          code: qs.too_small,
          minimum: us.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: us.minSize.message
        }), ws.Gx()), null !== us.maxSize && Gs.data.size > us.maxSize.value && (ms(Gs, {
          code: qs.too_big,
          maximum: us.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: us.maxSize.message
        }), ws.Gx());
        const ns = this._def.valueType;

        function cs(ss) {
          const Gs = new Set;
          for (const us of ss) {
            if ("aborted" === us.status) return rs;
            "Gx" === us.status && ws.Gx(), Gs.add(us.value)
          }
          return {
            status: ws.value,
            value: Gs
          }
        }
        const Es = [...Gs.data.values()].map(((ss, ws) => ns._parse(new Ss(Gs, ss, Gs.path, ws))));
        return Gs.common.async ? Promise.all(Es).then((ss => cs(ss))) : cs(Es)
      }
      min(ss, ws) {
        return new Ow({
          ...this._def,
          minSize: {
            value: ss,
            message: Hs.toString(ws)
          }
        })
      }
      max(ss, ws) {
        return new Ow({
          ...this._def,
          maxSize: {
            value: ss,
            message: Hs.toString(ws)
          }
        })
      }
      size(ss, ws) {
        return this.min(ss, ws).max(ss, ws)
      }
      nonempty(ss) {
        return this.min(1, ss)
      }
    }
    Ow.create = (ss, ws) => new Ow({
      valueType: ss,
      minSize: null,
      maxSize: null,
      typeName: Aw.ZodSet,
      ...Rs(ws)
    });
    class Iw extends Ws {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(ss) {
        const {
          ctx: ws
        } = this._processInputParams(ss);
        if (ws.parsedType !== Ps.function) return ms(ws, {
          code: qs.invalid_type,
          expected: Ps.function,
          received: ws.parsedType
        }), rs;

        function Gs(ss, Gs) {
          return Cs({
            data: ss,
            path: ws.path,
            errorMaps: [ws.common.contextualErrorMap, ws.schemaErrorMap, ls(), Qs].filter((ss => !!ss)),
            issueData: {
              code: qs.invalid_arguments,
              argumentsError: Gs
            }
          })
        }

        function us(ss, Gs) {
          return Cs({
            data: ss,
            path: ws.path,
            errorMaps: [ws.common.contextualErrorMap, ws.schemaErrorMap, ls(), Qs].filter((ss => !!ss)),
            issueData: {
              code: qs.invalid_return_type,
              returnTypeError: Gs
            }
          })
        }
        const ns = {
            errorMap: ws.common.contextualErrorMap
          },
          cs = ws.data;
        if (this._def.returns instanceof Sw) {
          const ss = this;
          return ys((async function() {
            for (var ws = arguments.length, Es = new Array(ws), Ks = 0; Ks < ws; Ks++) Es[Ks] = arguments[Ks];
            const bs = new ks([]),
              os = await ss._def.args.parseAsync(Es, ns).catch((ss => {
                throw bs.addIssue(Gs(Es, ss)), bs
              })),
              Zs = await Reflect.apply(cs, this, os);
            return await ss._def.returns._def.type.parseAsync(Zs, ns).catch((ss => {
              throw bs.addIssue(us(Zs, ss)), bs
            }))
          }))
        } {
          const ss = this;
          return ys((function() {
            for (var ws = arguments.length, Es = new Array(ws), Ks = 0; Ks < ws; Ks++) Es[Ks] = arguments[Ks];
            const bs = ss._def.args.safeParse(Es, ns);
            if (!bs.success) throw new ks([Gs(Es, bs.error)]);
            const os = Reflect.apply(cs, this, bs.data),
              Zs = ss._def.returns.safeParse(os, ns);
            if (!Zs.success) throw new ks([us(os, Zs.error)]);
            return Zs.data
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
        for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
        return new Iw({
          ...this._def,
          args: yw.create(ws).rest(xw.create())
        })
      }
      returns(ss) {
        return new Iw({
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
      static create(ss, ws, Gs) {
        return new Iw({
          args: ss || yw.create([]).rest(xw.create()),
          returns: ws || xw.create(),
          typeName: Aw.ZodFunction,
          ...Rs(Gs)
        })
      }
    }
    class ew extends Ws {
      get schema() {
        return this._def.getter()
      }
      _parse(ss) {
        const {
          ctx: ws
        } = this._processInputParams(ss);
        return this._def.getter()._parse({
          data: ws.data,
          path: ws.path,
          parent: ws
        })
      }
    }
    ew.create = (ss, ws) => new ew({
      getter: ss,
      typeName: Aw.ZodLazy,
      ...Rs(ws)
    });
    class Bw extends Ws {
      _parse(ss) {
        if (ss.data !== this._def.value) {
          const ws = this._getOrReturnCtx(ss);
          return ms(ws, {
            received: ws.data,
            code: qs.invalid_literal,
            expected: this._def.value
          }), rs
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

    function Hw(ss, ws) {
      return new Tw({
        values: ss,
        typeName: Aw.ZodEnum,
        ...Rs(ws)
      })
    }
    Bw.create = (ss, ws) => new Bw({
      value: ss,
      typeName: Aw.ZodLiteral,
      ...Rs(ws)
    });
    class Tw extends Ws {
      constructor() {
        super(...arguments), Ts.set(this, void 0)
      }
      _parse(ss) {
        if ("string" !== typeof ss.data) {
          const ws = this._getOrReturnCtx(ss),
            Gs = this._def.values;
          return ms(ws, {
            expected: bs.joinValues(Gs),
            received: ws.parsedType,
            code: qs.invalid_type
          }), rs
        }
        if (es(this, Ts) || Bs(this, Ts, new Set(this._def.values)), !es(this, Ts).has(ss.data)) {
          const ws = this._getOrReturnCtx(ss),
            Gs = this._def.values;
          return ms(ws, {
            received: ws.data,
            code: qs.invalid_enum_value,
            options: Gs
          }), rs
        }
        return ys(ss.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const ss = {};
        for (const ws of this._def.values) ss[ws] = ws;
        return ss
      }
      get Values() {
        const ss = {};
        for (const ws of this._def.values) ss[ws] = ws;
        return ss
      }
      get Enum() {
        const ss = {};
        for (const ws of this._def.values) ss[ws] = ws;
        return ss
      }
      extract(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return Tw.create(ss, {
          ...this._def,
          ...ws
        })
      }
      exclude(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return Tw.create(this.options.filter((ws => !ss.includes(ws))), {
          ...this._def,
          ...ws
        })
      }
    }
    Ts = new WeakMap, Tw.create = Hw;
    class hw extends Ws {
      constructor() {
        super(...arguments), hs.set(this, void 0)
      }
      _parse(ss) {
        const ws = bs.getValidEnumValues(this._def.values),
          Gs = this._getOrReturnCtx(ss);
        if (Gs.parsedType !== Ps.string && Gs.parsedType !== Ps.number) {
          const ss = bs.objectValues(ws);
          return ms(Gs, {
            expected: bs.joinValues(ss),
            received: Gs.parsedType,
            code: qs.invalid_type
          }), rs
        }
        if (es(this, hs) || Bs(this, hs, new Set(bs.getValidEnumValues(this._def.values))), !es(this, hs).has(ss.data)) {
          const ss = bs.objectValues(ws);
          return ms(Gs, {
            received: Gs.data,
            code: qs.invalid_enum_value,
            options: ss
          }), rs
        }
        return ys(ss.data)
      }
      get enum() {
        return this._def.values
      }
    }
    hs = new WeakMap, hw.create = (ss, ws) => new hw({
      values: ss,
      typeName: Aw.ZodNativeEnum,
      ...Rs(ws)
    });
    class Sw extends Ws {
      unwrap() {
        return this._def.type
      }
      _parse(ss) {
        const {
          ctx: ws
        } = this._processInputParams(ss);
        if (ws.parsedType !== Ps.promise && !1 === ws.common.async) return ms(ws, {
          code: qs.invalid_type,
          expected: Ps.promise,
          received: ws.parsedType
        }), rs;
        const Gs = ws.parsedType === Ps.promise ? ws.data : Promise.resolve(ws.data);
        return ys(Gs.then((ss => this._def.type.parseAsync(ss, {
          path: ws.path,
          errorMap: ws.common.contextualErrorMap
        }))))
      }
    }
    Sw.create = (ss, ws) => new Sw({
      type: ss,
      typeName: Aw.ZodPromise,
      ...Rs(ws)
    });
    class tw extends Ws {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === Aw.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(ss) {
        const {
          status: ws,
          ctx: Gs
        } = this._processInputParams(ss), us = this._def.effect || null, ns = {
          addIssue: ss => {
            ms(Gs, ss), ss.fatal ? ws.abort() : ws.Gx()
          },
          get path() {
            return Gs.path
          }
        };
        if (ns.addIssue = ns.addIssue.bind(ns), "preprocess" === us.type) {
          const ss = us.transform(Gs.data, ns);
          if (Gs.common.async) return Promise.resolve(ss).then((async ss => {
            if ("aborted" === ws.value) return rs;
            const us = await this._def.schema._parseAsync({
              data: ss,
              path: Gs.path,
              parent: Gs
            });
            return "aborted" === us.status ? rs : "Gx" === us.status || "Gx" === ws.value ? Ds(us.value) : us
          }));
          {
            if ("aborted" === ws.value) return rs;
            const us = this._def.schema._parseSync({
              data: ss,
              path: Gs.path,
              parent: Gs
            });
            return "aborted" === us.status ? rs : "Gx" === us.status || "Gx" === ws.value ? Ds(us.value) : us
          }
        }
        if ("refinement" === us.type) {
          const ss = ss => {
            const ws = us.refinement(ss, ns);
            if (Gs.common.async) return Promise.resolve(ws);
            if (ws instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return ss
          };
          if (!1 === Gs.common.async) {
            const us = this._def.schema._parseSync({
              data: Gs.data,
              path: Gs.path,
              parent: Gs
            });
            return "aborted" === us.status ? rs : ("Gx" === us.status && ws.Gx(), ss(us.value), {
              status: ws.value,
              value: us.value
            })
          }
          return this._def.schema._parseAsync({
            data: Gs.data,
            path: Gs.path,
            parent: Gs
          }).then((Gs => "aborted" === Gs.status ? rs : ("Gx" === Gs.status && ws.Gx(), ss(Gs.value).then((() => ({
            status: ws.value,
            value: Gs.value
          }))))))
        }
        if ("transform" === us.type) {
          if (!1 === Gs.common.async) {
            const ss = this._def.schema._parseSync({
              data: Gs.data,
              path: Gs.path,
              parent: Gs
            });
            if (!Os(ss)) return ss;
            const cs = us.transform(ss.value, ns);
            if (cs instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: ws.value,
              value: cs
            }
          }
          return this._def.schema._parseAsync({
            data: Gs.data,
            path: Gs.path,
            parent: Gs
          }).then((ss => Os(ss) ? Promise.resolve(us.transform(ss.value, ns)).then((ss => ({
            status: ws.value,
            value: ss
          }))) : ss))
        }
        bs.assertNever(us)
      }
    }
    tw.create = (ss, ws, Gs) => new tw({
      schema: ss,
      typeName: Aw.ZodEffects,
      effect: ws,
      ...Rs(Gs)
    }), tw.createWithPreprocess = (ss, ws, Gs) => new tw({
      schema: ws,
      effect: {
        type: "preprocess",
        transform: ss
      },
      typeName: Aw.ZodEffects,
      ...Rs(Gs)
    });
    class Rw extends Ws {
      _parse(ss) {
        return this._getType(ss) === Ps.undefined ? ys(void 0) : this._def.innerType._parse(ss)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    Rw.create = (ss, ws) => new Rw({
      innerType: ss,
      typeName: Aw.ZodOptional,
      ...Rs(ws)
    });
    class Ww extends Ws {
      _parse(ss) {
        return this._getType(ss) === Ps.null ? ys(null) : this._def.innerType._parse(ss)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    Ww.create = (ss, ws) => new Ww({
      innerType: ss,
      typeName: Aw.ZodNullable,
      ...Rs(ws)
    });
    class Vw extends Ws {
      _parse(ss) {
        const {
          ctx: ws
        } = this._processInputParams(ss);
        let Gs = ws.data;
        return ws.parsedType === Ps.undefined && (Gs = this._def.defaultValue()), this._def.innerType._parse({
          data: Gs,
          path: ws.path,
          parent: ws
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    Vw.create = (ss, ws) => new Vw({
      innerType: ss,
      typeName: Aw.ZodDefault,
      defaultValue: "function" === typeof ws.default ? ws.default : () => ws.default,
      ...Rs(ws)
    });
    class Lw extends Ws {
      _parse(ss) {
        const {
          ctx: ws
        } = this._processInputParams(ss), Gs = {
          ...ws,
          common: {
            ...ws.common,
            issues: []
          }
        }, us = this._def.innerType._parse({
          data: Gs.data,
          path: Gs.path,
          parent: {
            ...Gs
          }
        });
        return Is(us) ? us.then((ss => ({
          status: "valid",
          value: "valid" === ss.status ? ss.value : this._def.catchValue({
            get error() {
              return new ks(Gs.common.issues)
            },
            input: Gs.data
          })
        }))) : {
          status: "valid",
          value: "valid" === us.status ? us.value : this._def.catchValue({
            get error() {
              return new ks(Gs.common.issues)
            },
            input: Gs.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    Lw.create = (ss, ws) => new Lw({
      innerType: ss,
      typeName: Aw.ZodCatch,
      catchValue: "function" === typeof ws.catch ? ws.catch : () => ws.catch,
      ...Rs(ws)
    });
    class pw extends Ws {
      _parse(ss) {
        if (this._getType(ss) !== Ps.nan) {
          const ws = this._getOrReturnCtx(ss);
          return ms(ws, {
            code: qs.invalid_type,
            expected: Ps.nan,
            received: ws.parsedType
          }), rs
        }
        return {
          status: "valid",
          value: ss.data
        }
      }
    }
    pw.create = ss => new pw({
      typeName: Aw.ZodNaN,
      ...Rs(ss)
    });
    const vw = Symbol("zod_brand");
    class Yw extends Ws {
      _parse(ss) {
        const {
          ctx: ws
        } = this._processInputParams(ss), Gs = ws.data;
        return this._def.type._parse({
          data: Gs,
          path: ws.path,
          parent: ws
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class aw extends Ws {
      _parse(ss) {
        const {
          status: ws,
          ctx: Gs
        } = this._processInputParams(ss);
        if (Gs.common.async) {
          return (async () => {
            const ss = await this._def.in._parseAsync({
              data: Gs.data,
              path: Gs.path,
              parent: Gs
            });
            return "aborted" === ss.status ? rs : "Gx" === ss.status ? (ws.Gx(), Ds(ss.value)) : this._def.out._parseAsync({
              data: ss.value,
              path: Gs.path,
              parent: Gs
            })
          })()
        } {
          const ss = this._def.in._parseSync({
            data: Gs.data,
            path: Gs.path,
            parent: Gs
          });
          return "aborted" === ss.status ? rs : "Gx" === ss.status ? (ws.Gx(), {
            status: "Gx",
            value: ss.value
          }) : this._def.out._parseSync({
            data: ss.value,
            path: Gs.path,
            parent: Gs
          })
        }
      }
      static create(ss, ws) {
        return new aw({
          in: ss,
          out: ws,
          typeName: Aw.ZodPipeline
        })
      }
    }
    class fw extends Ws {
      _parse(ss) {
        const ws = this._def.innerType._parse(ss),
          Gs = ss => (Os(ss) && (ss.value = Object.freeze(ss.value)), ss);
        return Is(ws) ? ws.then((ss => Gs(ss))) : Gs(ws)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function Nw(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Gs = arguments.length > 2 ? arguments[2] : void 0;
      return ss ? Pw.create().superRefine(((us, ns) => {
        var cs, Es;
        if (!ss(us)) {
          const ss = "function" === typeof ws ? ws(us) : "string" === typeof ws ? {
              message: ws
            } : ws,
            Ks = null === (Es = null !== (cs = ss.fatal) && void 0 !== cs ? cs : Gs) || void 0 === Es || Es,
            bs = "string" === typeof ss ? {
              message: ss
            } : ss;
          ns.addIssue({
            code: "custom",
            ...bs,
            fatal: Ks
          })
        }
      })) : Pw.create()
    }
    fw.create = (ss, ws) => new fw({
      innerType: ss,
      typeName: Aw.ZodReadonly,
      ...Rs(ws)
    });
    const Xw = {
      object: lw.lazycreate
    };
    var Aw;
    ! function(ss) {
      ss.ZodString = "ZodString", ss.ZodNumber = "ZodNumber", ss.ZodNaN = "ZodNaN", ss.ZodBigInt = "ZodBigInt", ss.ZodBoolean = "ZodBoolean", ss.ZodDate = "ZodDate", ss.ZodSymbol = "ZodSymbol", ss.ZodUndefined = "ZodUndefined", ss.ZodNull = "ZodNull", ss.ZodAny = "ZodAny", ss.ZodUnknown = "ZodUnknown", ss.ZodNever = "ZodNever", ss.ZodVoid = "ZodVoid", ss.ZodArray = "ZodArray", ss.ZodObject = "ZodObject", ss.ZodUnion = "ZodUnion", ss.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", ss.ZodIntersection = "ZodIntersection", ss.ZodTuple = "ZodTuple", ss.ZodRecord = "ZodRecord", ss.ZodMap = "ZodMap", ss.ZodSet = "ZodSet", ss.ZodFunction = "ZodFunction", ss.ZodLazy = "ZodLazy", ss.ZodLiteral = "ZodLiteral", ss.ZodEnum = "ZodEnum", ss.ZodEffects = "ZodEffects", ss.ZodNativeEnum = "ZodNativeEnum", ss.ZodOptional = "ZodOptional", ss.ZodNullable = "ZodNullable", ss.ZodDefault = "ZodDefault", ss.ZodCatch = "ZodCatch", ss.ZodPromise = "ZodPromise", ss.ZodBranded = "ZodBranded", ss.ZodPipeline = "ZodPipeline", ss.ZodReadonly = "ZodReadonly"
    }(Aw || (Aw = {}));
    const dw = nw.create,
      iw = Jw.create,
      sG = pw.create,
      wG = Kw.create,
      GG = jw.create,
      uG = bw.create,
      nG = ow.create,
      cG = Zw.create,
      EG = Uw.create,
      JG = Pw.create,
      KG = xw.create,
      jG = qw.create,
      bG = kw.create,
      oG = Qw.create,
      ZG = lw.create,
      UG = lw.strictCreate,
      PG = Cw.create,
      xG = gw.create,
      qG = Dw.create,
      kG = yw.create,
      QG = Fw.create,
      MG = zw.create,
      lG = Ow.create,
      CG = Iw.create,
      mG = ew.create,
      gG = Bw.create,
      rG = Tw.create,
      DG = hw.create,
      yG = Sw.create,
      FG = tw.create,
      zG = Rw.create,
      OG = Ww.create,
      IG = tw.createWithPreprocess,
      eG = aw.create,
      BG = {
        string: ss => nw.create({
          ...ss,
          coerce: !0
        }),
        number: ss => Jw.create({
          ...ss,
          coerce: !0
        }),
        boolean: ss => jw.create({
          ...ss,
          coerce: !0
        }),
        bigint: ss => Kw.create({
          ...ss,
          coerce: !0
        }),
        date: ss => bw.create({
          ...ss,
          coerce: !0
        })
      },
      HG = rs;
    var TG, hG = Object.freeze({
        __proto__: null,
        defaultErrorMap: Qs,
        setErrorMap: function(ss) {
          Ms = ss
        },
        getErrorMap: ls,
        makeIssue: Cs,
        EMPTY_PATH: [],
        addIssueToContext: ms,
        ParseStatus: gs,
        INVALID: rs,
        DIRTY: Ds,
        OK: ys,
        isAborted: Fs,
        isDirty: zs,
        isValid: Os,
        isAsync: Is,
        get util() {
          return bs
        },
        get objectUtil() {
          return os
        },
        ZodParsedType: Ps,
        getParsedType: xs,
        ZodType: Ws,
        datetimeRegex: Gw,
        ZodString: nw,
        ZodNumber: Jw,
        ZodBigInt: Kw,
        ZodBoolean: jw,
        ZodDate: bw,
        ZodSymbol: ow,
        ZodUndefined: Zw,
        ZodNull: Uw,
        ZodAny: Pw,
        ZodUnknown: xw,
        ZodNever: qw,
        ZodVoid: kw,
        ZodArray: Qw,
        ZodObject: lw,
        ZodUnion: Cw,
        ZodDiscriminatedUnion: gw,
        ZodIntersection: Dw,
        ZodTuple: yw,
        ZodRecord: Fw,
        ZodMap: zw,
        ZodSet: Ow,
        ZodFunction: Iw,
        ZodLazy: ew,
        ZodLiteral: Bw,
        ZodEnum: Tw,
        ZodNativeEnum: hw,
        ZodPromise: Sw,
        ZodEffects: tw,
        ZodTransformer: tw,
        ZodOptional: Rw,
        ZodNullable: Ww,
        ZodDefault: Vw,
        ZodCatch: Lw,
        ZodNaN: pw,
        BRAND: vw,
        ZodBranded: Yw,
        ZodPipeline: aw,
        ZodReadonly: fw,
        custom: Nw,
        Schema: Ws,
        ZodSchema: Ws,
        late: Xw,
        get ZodFirstPartyTypeKind() {
          return Aw
        },
        coerce: BG,
        any: JG,
        array: oG,
        bigint: wG,
        boolean: GG,
        date: uG,
        discriminatedUnion: xG,
        effect: FG,
        enum: rG,
        function: CG,
        instanceof: function(ss) {
          return Nw((ws => ws instanceof ss), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${ss.name}`
          })
        },
        intersection: qG,
        lazy: mG,
        literal: gG,
        map: MG,
        nan: sG,
        nativeEnum: DG,
        never: jG,
        null: EG,
        nullable: OG,
        number: iw,
        object: ZG,
        oboolean: () => GG().optional(),
        onumber: () => iw().optional(),
        optional: zG,
        ostring: () => dw().optional(),
        pipeline: eG,
        preprocess: IG,
        promise: yG,
        record: QG,
        set: lG,
        strictObject: UG,
        string: dw,
        symbol: nG,
        transformer: FG,
        tuple: kG,
        undefined: cG,
        union: PG,
        unknown: KG,
        void: bG,
        NEVER: HG,
        ZodIssueCode: qs,
        quotelessJson: ss => JSON.stringify(ss, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: ks
      }),
      SG = {
        exports: {}
      };
    var tG = (TG || (TG = 1, function(ss) {
        var ws = function(ss) {
          var Gs = 1e7,
            us = 9007199254740992,
            ns = Ps(us),
            cs = "0123456789abcdefghijklmnopqrstuvwxyz",
            Es = "function" === typeof BigInt;

          function Ks(ss, ws, Gs, us) {
            return "undefined" === typeof ss ? Ks[0] : "undefined" === typeof ws || 10 === +ws && !Gs ? is(ss) : fs(ss, ws, Gs, us)
          }

          function bs(ss, ws) {
            this.value = ss, this.sign = ws, this.isSmall = !1
          }

          function os(ss) {
            this.value = ss, this.sign = ss < 0, this.isSmall = !0
          }

          function Zs(ss) {
            this.value = ss
          }

          function Us(ss) {
            return -us < ss && ss < us
          }

          function Ps(ss) {
            return ss < 1e7 ? [ss] : ss < 1e14 ? [ss % 1e7, Math.floor(ss / 1e7)] : [ss % 1e7, Math.floor(ss / 1e7) % 1e7, Math.floor(ss / 1e14)]
          }

          function xs(ss) {
            qs(ss);
            var ws = ss.length;
            if (ws < 4 && Bs(ss, ns) < 0) switch (ws) {
              case 0:
                return 0;
              case 1:
                return ss[0];
              case 2:
                return ss[0] + ss[1] * Gs;
              default:
                return ss[0] + (ss[1] + ss[2] * Gs) * Gs
            }
            return ss
          }

          function qs(ss) {
            for (var ws = ss.length; 0 === ss[--ws];);
            ss.length = ws + 1
          }

          function ks(ss) {
            for (var ws = new Array(ss), Gs = -1; ++Gs < ss;) ws[Gs] = 0;
            return ws
          }

          function Qs(ss) {
            return ss > 0 ? Math.floor(ss) : Math.ceil(ss)
          }

          function Ms(ss, ws) {
            var us, ns, cs = ss.length,
              Es = ws.length,
              Ks = new Array(cs),
              bs = 0,
              os = Gs;
            for (ns = 0; ns < Es; ns++) bs = (us = ss[ns] + ws[ns] + bs) >= os ? 1 : 0, Ks[ns] = us - bs * os;
            for (; ns < cs;) bs = (us = ss[ns] + bs) === os ? 1 : 0, Ks[ns++] = us - bs * os;
            return bs > 0 && Ks.push(bs), Ks
          }

          function ls(ss, ws) {
            return ss.length >= ws.length ? Ms(ss, ws) : Ms(ws, ss)
          }

          function Cs(ss, ws) {
            var us, ns, cs = ss.length,
              Es = new Array(cs),
              Ks = Gs;
            for (ns = 0; ns < cs; ns++) us = ss[ns] - Ks + ws, ws = Math.floor(us / Ks), Es[ns] = us - ws * Ks, ws += 1;
            for (; ws > 0;) Es[ns++] = ws % Ks, ws = Math.floor(ws / Ks);
            return Es
          }

          function ms(ss, ws) {
            var us, ns, cs = ss.length,
              Es = ws.length,
              Ks = new Array(cs),
              bs = 0,
              os = Gs;
            for (us = 0; us < Es; us++)(ns = ss[us] - bs - ws[us]) < 0 ? (ns += os, bs = 1) : bs = 0, Ks[us] = ns;
            for (us = Es; us < cs; us++) {
              if (!((ns = ss[us] - bs) < 0)) {
                Ks[us++] = ns;
                break
              }
              ns += os, Ks[us] = ns
            }
            for (; us < cs; us++) Ks[us] = ss[us];
            return qs(Ks), Ks
          }

          function gs(ss, ws, us) {
            var ns, cs, Es = ss.length,
              Ks = new Array(Es),
              Zs = -ws,
              Us = Gs;
            for (ns = 0; ns < Es; ns++) cs = ss[ns] + Zs, Zs = Math.floor(cs / Us), cs %= Us, Ks[ns] = cs < 0 ? cs + Us : cs;
            return "number" === typeof(Ks = xs(Ks)) ? (us && (Ks = -Ks), new os(Ks)) : new bs(Ks, us)
          }

          function rs(ss, ws) {
            var us, ns, cs, Es, Ks = ss.length,
              bs = ws.length,
              os = ks(Ks + bs),
              Zs = Gs;
            for (cs = 0; cs < Ks; ++cs) {
              Es = ss[cs];
              for (var Us = 0; Us < bs; ++Us) us = Es * ws[Us] + os[cs + Us], ns = Math.floor(us / Zs), os[cs + Us] = us - ns * Zs, os[cs + Us + 1] += ns
            }
            return qs(os), os
          }

          function Ds(ss, ws) {
            var us, ns, cs = ss.length,
              Es = new Array(cs),
              Ks = Gs,
              bs = 0;
            for (ns = 0; ns < cs; ns++) us = ss[ns] * ws + bs, bs = Math.floor(us / Ks), Es[ns] = us - bs * Ks;
            for (; bs > 0;) Es[ns++] = bs % Ks, bs = Math.floor(bs / Ks);
            return Es
          }

          function ys(ss, ws) {
            for (var Gs = []; ws-- > 0;) Gs.push(0);
            return Gs.concat(ss)
          }

          function Fs(ss, ws) {
            var Gs = Math.max(ss.length, ws.length);
            if (Gs <= 30) return rs(ss, ws);
            Gs = Math.ceil(Gs / 2);
            var us = ss.slice(Gs),
              ns = ss.slice(0, Gs),
              cs = ws.slice(Gs),
              Es = ws.slice(0, Gs),
              Ks = Fs(ns, Es),
              bs = Fs(us, cs),
              os = Fs(ls(ns, us), ls(Es, cs)),
              Zs = ls(ls(Ks, ys(ms(ms(os, Ks), bs), Gs)), ys(bs, 2 * Gs));
            return qs(Zs), Zs
          }

          function zs(ss, ws, us) {
            return new bs(ss < Gs ? Ds(ws, ss) : rs(ws, Ps(ss)), us)
          }

          function Os(ss) {
            var ws, us, ns, cs, Es = ss.length,
              Ks = ks(Es + Es),
              bs = Gs;
            for (ns = 0; ns < Es; ns++) {
              us = 0 - (cs = ss[ns]) * cs;
              for (var os = ns; os < Es; os++) ws = cs * ss[os] * 2 + Ks[ns + os] + us, us = Math.floor(ws / bs), Ks[ns + os] = ws - us * bs;
              Ks[ns + Es] = us
            }
            return qs(Ks), Ks
          }

          function Is(ss, ws) {
            var us, ns, cs, Es, Ks = ss.length,
              bs = ks(Ks),
              os = Gs;
            for (cs = 0, us = Ks - 1; us >= 0; --us) cs = (Es = cs * os + ss[us]) - (ns = Qs(Es / ws)) * ws, bs[us] = 0 | ns;
            return [bs, 0 | cs]
          }

          function es(ss, ws) {
            var us, ns = is(ws);
            if (Es) return [new Zs(ss.value / ns.value), new Zs(ss.value % ns.value)];
            var cs, Us = ss.value,
              Ms = ns.value;
            if (0 === Ms) throw new Error("Cannot divide by zero");
            if (ss.isSmall) return ns.isSmall ? [new os(Qs(Us / Ms)), new os(Us % Ms)] : [Ks[0], ss];
            if (ns.isSmall) {
              if (1 === Ms) return [ss, Ks[0]];
              if (-1 == Ms) return [ss.Dq(), Ks[0]];
              var ls = Math.abs(Ms);
              if (ls < Gs) {
                cs = xs((us = Is(Us, ls))[0]);
                var Cs = us[1];
                return ss.sign && (Cs = -Cs), "number" === typeof cs ? (ss.sign !== ns.sign && (cs = -cs), [new os(cs), new os(Cs)]) : [new bs(cs, ss.sign !== ns.sign), new os(Cs)]
              }
              Ms = Ps(ls)
            }
            var gs = Bs(Us, Ms);
            if (-1 === gs) return [Ks[0], ss];
            if (0 === gs) return [Ks[ss.sign === ns.sign ? 1 : -1], Ks[0]];
            us = Us.length + Ms.length <= 200 ? function(ss, ws) {
              var us, ns, cs, Es, Ks, bs, os, Zs = ss.length,
                Us = ws.length,
                Ps = Gs,
                qs = ks(ws.length),
                Qs = ws[Us - 1],
                Ms = Math.ceil(Ps / (2 * Qs)),
                ls = Ds(ss, Ms),
                Cs = Ds(ws, Ms);
              for (ls.length <= Zs && ls.push(0), Cs.push(0), Qs = Cs[Us - 1], ns = Zs - Us; ns >= 0; ns--) {
                for (us = Ps - 1, ls[ns + Us] !== Qs && (us = Math.floor((ls[ns + Us] * Ps + ls[ns + Us - 1]) / Qs)), cs = 0, Es = 0, bs = Cs.length, Ks = 0; Ks < bs; Ks++) cs += us * Cs[Ks], os = Math.floor(cs / Ps), Es += ls[ns + Ks] - (cs - os * Ps), cs = os, Es < 0 ? (ls[ns + Ks] = Es + Ps, Es = -1) : (ls[ns + Ks] = Es, Es = 0);
                for (; 0 !== Es;) {
                  for (us -= 1, cs = 0, Ks = 0; Ks < bs; Ks++)(cs += ls[ns + Ks] - Ps + Cs[Ks]) < 0 ? (ls[ns + Ks] = cs + Ps, cs = 0) : (ls[ns + Ks] = cs, cs = 1);
                  Es += cs
                }
                qs[ns] = us
              }
              return ls = Is(ls, Ms)[0], [xs(qs), xs(ls)]
            }(Us, Ms) : function(ss, ws) {
              for (var us, ns, cs, Es, Ks, bs = ss.length, os = ws.length, Zs = [], Us = [], Ps = Gs; bs;)
                if (Us.unshift(ss[--bs]), qs(Us), Bs(Us, ws) < 0) Zs.push(0);
                else {
                  cs = Us[(ns = Us.length) - 1] * Ps + Us[ns - 2], Es = ws[os - 1] * Ps + ws[os - 2], ns > os && (cs = (cs + 1) * Ps), us = Math.ceil(cs / Es);
                  do {
                    if (Bs(Ks = Ds(ws, us), Us) <= 0) break;
                    us--
                  } while (us);
                  Zs.push(us), Us = ms(Us, Ks)
                } return Zs.reverse(), [xs(Zs), xs(Us)]
            }(Us, Ms), cs = us[0];
            var rs = ss.sign !== ns.sign,
              ys = us[1],
              Fs = ss.sign;
            return "number" === typeof cs ? (rs && (cs = -cs), cs = new os(cs)) : cs = new bs(cs, rs), "number" === typeof ys ? (Fs && (ys = -ys), ys = new os(ys)) : ys = new bs(ys, Fs), [cs, ys]
          }

          function Bs(ss, ws) {
            if (ss.length !== ws.length) return ss.length > ws.length ? 1 : -1;
            for (var Gs = ss.length - 1; Gs >= 0; Gs--)
              if (ss[Gs] !== ws[Gs]) return ss[Gs] > ws[Gs] ? 1 : -1;
            return 0
          }

          function Hs(ss) {
            var ws = ss.abs();
            return !ws.isUnit() && (!!(ws.equals(2) || ws.equals(3) || ws.equals(5)) || !(ws.isEven() || ws.isDivisibleBy(3) || ws.isDivisibleBy(5)) && (!!ws.lesser(49) || void 0))
          }

          function Ts(ss, Gs) {
            for (var us, ns, cs, Es = ss.prev(), Ks = Es, bs = 0; Ks.isEven();) Ks = Ks.divide(2), bs++;
            ss: for (ns = 0; ns < Gs.length; ns++)
              if (!ss.lesser(Gs[ns]) && !(cs = ws(Gs[ns]).modPow(Ks, ss)).isUnit() && !cs.equals(Es)) {
                for (us = bs - 1; 0 != us; us--) {
                  if ((cs = cs.square().mod(ss)).isUnit()) return !1;
                  if (cs.equals(Es)) continue ss
                }
                return !1
              }
            return !0
          }
          bs.prototype = Object.create(Ks.prototype), os.prototype = Object.create(Ks.prototype), Zs.prototype = Object.create(Ks.prototype), bs.prototype.add = function(ss) {
            var ws = is(ss);
            if (this.sign !== ws.sign) return this.subtract(ws.Dq());
            var Gs = this.value,
              us = ws.value;
            return ws.isSmall ? new bs(Cs(Gs, Math.abs(us)), this.sign) : new bs(ls(Gs, us), this.sign)
          }, bs.prototype.plus = bs.prototype.add, os.prototype.add = function(ss) {
            var ws = is(ss),
              Gs = this.value;
            if (Gs < 0 !== ws.sign) return this.subtract(ws.Dq());
            var us = ws.value;
            if (ws.isSmall) {
              if (Us(Gs + us)) return new os(Gs + us);
              us = Ps(Math.abs(us))
            }
            return new bs(Cs(us, Math.abs(Gs)), Gs < 0)
          }, os.prototype.plus = os.prototype.add, Zs.prototype.add = function(ss) {
            return new Zs(this.value + is(ss).value)
          }, Zs.prototype.plus = Zs.prototype.add, bs.prototype.subtract = function(ss) {
            var ws = is(ss);
            if (this.sign !== ws.sign) return this.add(ws.Dq());
            var Gs = this.value,
              us = ws.value;
            return ws.isSmall ? gs(Gs, Math.abs(us), this.sign) : function(ss, ws, Gs) {
              var us;
              return Bs(ss, ws) >= 0 ? us = ms(ss, ws) : (us = ms(ws, ss), Gs = !Gs), "number" === typeof(us = xs(us)) ? (Gs && (us = -us), new os(us)) : new bs(us, Gs)
            }(Gs, us, this.sign)
          }, bs.prototype.minus = bs.prototype.subtract, os.prototype.subtract = function(ss) {
            var ws = is(ss),
              Gs = this.value;
            if (Gs < 0 !== ws.sign) return this.add(ws.Dq());
            var us = ws.value;
            return ws.isSmall ? new os(Gs - us) : gs(us, Math.abs(Gs), Gs >= 0)
          }, os.prototype.minus = os.prototype.subtract, Zs.prototype.subtract = function(ss) {
            return new Zs(this.value - is(ss).value)
          }, Zs.prototype.minus = Zs.prototype.subtract, bs.prototype.Dq = function() {
            return new bs(this.value, !this.sign)
          }, os.prototype.Dq = function() {
            var ss = this.sign,
              ws = new os(-this.value);
            return ws.sign = !ss, ws
          }, Zs.prototype.Dq = function() {
            return new Zs(-this.value)
          }, bs.prototype.abs = function() {
            return new bs(this.value, !1)
          }, os.prototype.abs = function() {
            return new os(Math.abs(this.value))
          }, Zs.prototype.abs = function() {
            return new Zs(this.value >= 0 ? this.value : -this.value)
          }, bs.prototype.multiply = function(ss) {
            var ws, us, ns, cs = is(ss),
              Es = this.value,
              os = cs.value,
              Zs = this.sign !== cs.sign;
            if (cs.isSmall) {
              if (0 === os) return Ks[0];
              if (1 === os) return this;
              if (-1 === os) return this.Dq();
              if ((ws = Math.abs(os)) < Gs) return new bs(Ds(Es, ws), Zs);
              os = Ps(ws)
            }
            return us = Es.length, ns = os.length, new bs(-.012 * us - .012 * ns + 15e-6 * us * ns > 0 ? Fs(Es, os) : rs(Es, os), Zs)
          }, bs.prototype.times = bs.prototype.multiply, os.prototype._multiplyBySmall = function(ss) {
            return Us(ss.value * this.value) ? new os(ss.value * this.value) : zs(Math.abs(ss.value), Ps(Math.abs(this.value)), this.sign !== ss.sign)
          }, bs.prototype._multiplyBySmall = function(ss) {
            return 0 === ss.value ? Ks[0] : 1 === ss.value ? this : -1 === ss.value ? this.Dq() : zs(Math.abs(ss.value), this.value, this.sign !== ss.sign)
          }, os.prototype.multiply = function(ss) {
            return is(ss)._multiplyBySmall(this)
          }, os.prototype.times = os.prototype.multiply, Zs.prototype.multiply = function(ss) {
            return new Zs(this.value * is(ss).value)
          }, Zs.prototype.times = Zs.prototype.multiply, bs.prototype.square = function() {
            return new bs(Os(this.value), !1)
          }, os.prototype.square = function() {
            var ss = this.value * this.value;
            return Us(ss) ? new os(ss) : new bs(Os(Ps(Math.abs(this.value))), !1)
          }, Zs.prototype.square = function(ss) {
            return new Zs(this.value * this.value)
          }, bs.prototype.divmod = function(ss) {
            var ws = es(this, ss);
            return {
              quotient: ws[0],
              remainder: ws[1]
            }
          }, Zs.prototype.divmod = os.prototype.divmod = bs.prototype.divmod, bs.prototype.divide = function(ss) {
            return es(this, ss)[0]
          }, Zs.prototype.over = Zs.prototype.divide = function(ss) {
            return new Zs(this.value / is(ss).value)
          }, os.prototype.over = os.prototype.divide = bs.prototype.over = bs.prototype.divide, bs.prototype.mod = function(ss) {
            return es(this, ss)[1]
          }, Zs.prototype.mod = Zs.prototype.remainder = function(ss) {
            return new Zs(this.value % is(ss).value)
          }, os.prototype.remainder = os.prototype.mod = bs.prototype.remainder = bs.prototype.mod, bs.prototype.pow = function(ss) {
            var ws, Gs, us, ns = is(ss),
              cs = this.value,
              Es = ns.value;
            if (0 === Es) return Ks[1];
            if (0 === cs) return Ks[0];
            if (1 === cs) return Ks[1];
            if (-1 === cs) return ns.isEven() ? Ks[1] : Ks[-1];
            if (ns.sign) return Ks[0];
            if (!ns.isSmall) throw new Error("The exponent " + ns.toString() + " is too large.");
            if (this.isSmall && Us(ws = Math.pow(cs, Es))) return new os(Qs(ws));
            for (Gs = this, us = Ks[1]; !0 & Es && (us = us.times(Gs), --Es), 0 !== Es;) Es /= 2, Gs = Gs.square();
            return us
          }, os.prototype.pow = bs.prototype.pow, Zs.prototype.pow = function(ss) {
            var ws = is(ss),
              Gs = this.value,
              us = ws.value,
              ns = BigInt(0),
              cs = BigInt(1),
              Es = BigInt(2);
            if (us === ns) return Ks[1];
            if (Gs === ns) return Ks[0];
            if (Gs === cs) return Ks[1];
            if (Gs === BigInt(-1)) return ws.isEven() ? Ks[1] : Ks[-1];
            if (ws.isNegative()) return new Zs(ns);
            for (var bs = this, os = Ks[1];
              (us & cs) === cs && (os = os.times(bs), --us), us !== ns;) us /= Es, bs = bs.square();
            return os
          }, bs.prototype.modPow = function(ss, ws) {
            if (ss = is(ss), (ws = is(ws)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var Gs = Ks[1],
              us = this.mod(ws);
            for (ss.isNegative() && (ss = ss.multiply(Ks[-1]), us = us.modInv(ws)); ss.isPositive();) {
              if (us.isZero()) return Ks[0];
              ss.isOdd() && (Gs = Gs.multiply(us).mod(ws)), ss = ss.divide(2), us = us.square().mod(ws)
            }
            return Gs
          }, Zs.prototype.modPow = os.prototype.modPow = bs.prototype.modPow, bs.prototype.compareAbs = function(ss) {
            var ws = is(ss),
              Gs = this.value,
              us = ws.value;
            return ws.isSmall ? 1 : Bs(Gs, us)
          }, os.prototype.compareAbs = function(ss) {
            var ws = is(ss),
              Gs = Math.abs(this.value),
              us = ws.value;
            return ws.isSmall ? Gs === (us = Math.abs(us)) ? 0 : Gs > us ? 1 : -1 : -1
          }, Zs.prototype.compareAbs = function(ss) {
            var ws = this.value,
              Gs = is(ss).value;
            return (ws = ws >= 0 ? ws : -ws) === (Gs = Gs >= 0 ? Gs : -Gs) ? 0 : ws > Gs ? 1 : -1
          }, bs.prototype.compare = function(ss) {
            if (ss === 1 / 0) return -1;
            if (ss === -1 / 0) return 1;
            var ws = is(ss),
              Gs = this.value,
              us = ws.value;
            return this.sign !== ws.sign ? ws.sign ? 1 : -1 : ws.isSmall ? this.sign ? -1 : 1 : Bs(Gs, us) * (this.sign ? -1 : 1)
          }, bs.prototype.compareTo = bs.prototype.compare, os.prototype.compare = function(ss) {
            if (ss === 1 / 0) return -1;
            if (ss === -1 / 0) return 1;
            var ws = is(ss),
              Gs = this.value,
              us = ws.value;
            return ws.isSmall ? Gs == us ? 0 : Gs > us ? 1 : -1 : Gs < 0 !== ws.sign ? Gs < 0 ? -1 : 1 : Gs < 0 ? 1 : -1
          }, os.prototype.compareTo = os.prototype.compare, Zs.prototype.compare = function(ss) {
            if (ss === 1 / 0) return -1;
            if (ss === -1 / 0) return 1;
            var ws = this.value,
              Gs = is(ss).value;
            return ws === Gs ? 0 : ws > Gs ? 1 : -1
          }, Zs.prototype.compareTo = Zs.prototype.compare, bs.prototype.equals = function(ss) {
            return 0 === this.compare(ss)
          }, Zs.prototype.eq = Zs.prototype.equals = os.prototype.eq = os.prototype.equals = bs.prototype.eq = bs.prototype.equals, bs.prototype.notEquals = function(ss) {
            return 0 !== this.compare(ss)
          }, Zs.prototype.neq = Zs.prototype.notEquals = os.prototype.neq = os.prototype.notEquals = bs.prototype.neq = bs.prototype.notEquals, bs.prototype.greater = function(ss) {
            return this.compare(ss) > 0
          }, Zs.prototype.gt = Zs.prototype.greater = os.prototype.gt = os.prototype.greater = bs.prototype.gt = bs.prototype.greater, bs.prototype.lesser = function(ss) {
            return this.compare(ss) < 0
          }, Zs.prototype.lt = Zs.prototype.lesser = os.prototype.lt = os.prototype.lesser = bs.prototype.lt = bs.prototype.lesser, bs.prototype.greaterOrEquals = function(ss) {
            return this.compare(ss) >= 0
          }, Zs.prototype.geq = Zs.prototype.greaterOrEquals = os.prototype.geq = os.prototype.greaterOrEquals = bs.prototype.geq = bs.prototype.greaterOrEquals, bs.prototype.lesserOrEquals = function(ss) {
            return this.compare(ss) <= 0
          }, Zs.prototype.leq = Zs.prototype.lesserOrEquals = os.prototype.leq = os.prototype.lesserOrEquals = bs.prototype.leq = bs.prototype.lesserOrEquals, bs.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, os.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, Zs.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, bs.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, os.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, Zs.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, bs.prototype.isPositive = function() {
            return !this.sign
          }, os.prototype.isPositive = function() {
            return this.value > 0
          }, Zs.prototype.isPositive = os.prototype.isPositive, bs.prototype.isNegative = function() {
            return this.sign
          }, os.prototype.isNegative = function() {
            return this.value < 0
          }, Zs.prototype.isNegative = os.prototype.isNegative, bs.prototype.isUnit = function() {
            return !1
          }, os.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, Zs.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, bs.prototype.isZero = function() {
            return !1
          }, os.prototype.isZero = function() {
            return 0 === this.value
          }, Zs.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, bs.prototype.isDivisibleBy = function(ss) {
            var ws = is(ss);
            return !ws.isZero() && (!!ws.isUnit() || (0 === ws.compareAbs(2) ? this.isEven() : this.mod(ws).isZero()))
          }, Zs.prototype.isDivisibleBy = os.prototype.isDivisibleBy = bs.prototype.isDivisibleBy, bs.prototype.isPrime = function(Gs) {
            var us = Hs(this);
            if (us !== ss) return us;
            var ns = this.abs(),
              cs = ns.bitLength();
            if (cs <= 64) return Ts(ns, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var Es = Math.log(2) * cs.toJSNumber(), Ks = Math.ceil(!0 === Gs ? 2 * Math.pow(Es, 2) : Es), bs = [], os = 0; os < Ks; os++) bs.push(ws(os + 2));
            return Ts(ns, bs)
          }, Zs.prototype.isPrime = os.prototype.isPrime = bs.prototype.isPrime, bs.prototype.isProbablePrime = function(Gs, us) {
            var ns = Hs(this);
            if (ns !== ss) return ns;
            for (var cs = this.abs(), Es = Gs === ss ? 5 : Gs, Ks = [], bs = 0; bs < Es; bs++) Ks.push(ws.randBetween(2, cs.minus(2), us));
            return Ts(cs, Ks)
          }, Zs.prototype.isProbablePrime = os.prototype.isProbablePrime = bs.prototype.isProbablePrime, bs.prototype.modInv = function(ss) {
            for (var Gs, us, ns, cs = ws.zero, Es = ws.one, Ks = is(ss), bs = this.abs(); !bs.isZero();) Gs = Ks.divide(bs), us = cs, ns = Ks, cs = Es, Ks = bs, Es = us.subtract(Gs.multiply(Es)), bs = ns.subtract(Gs.multiply(bs));
            if (!Ks.isUnit()) throw new Error(this.toString() + " and " + ss.toString() + " are not co-prime");
            return -1 === cs.compare(0) && (cs = cs.add(ss)), this.isNegative() ? cs.Dq() : cs
          }, Zs.prototype.modInv = os.prototype.modInv = bs.prototype.modInv, bs.prototype.next = function() {
            var ss = this.value;
            return this.sign ? gs(ss, 1, this.sign) : new bs(Cs(ss, 1), this.sign)
          }, os.prototype.next = function() {
            var ss = this.value;
            return ss + 1 < us ? new os(ss + 1) : new bs(ns, !1)
          }, Zs.prototype.next = function() {
            return new Zs(this.value + BigInt(1))
          }, bs.prototype.prev = function() {
            var ss = this.value;
            return this.sign ? new bs(Cs(ss, 1), !0) : gs(ss, 1, this.sign)
          }, os.prototype.prev = function() {
            var ss = this.value;
            return ss - 1 > -us ? new os(ss - 1) : new bs(ns, !0)
          }, Zs.prototype.prev = function() {
            return new Zs(this.value - BigInt(1))
          };
          for (var hs = [1]; 2 * hs[hs.length - 1] <= Gs;) hs.push(2 * hs[hs.length - 1]);
          var Ss = hs.length,
            ts = hs[Ss - 1];

          function Rs(ss) {
            return Math.abs(ss) <= Gs
          }

          function Ws(ss, Gs, us) {
            Gs = is(Gs);
            for (var ns = ss.isNegative(), cs = Gs.isNegative(), Es = ns ? ss.not() : ss, Ks = cs ? Gs.not() : Gs, bs = 0, os = 0, Zs = null, Us = null, Ps = []; !Es.isZero() || !Ks.isZero();) bs = (Zs = es(Es, ts))[1].toJSNumber(), ns && (bs = ts - 1 - bs), os = (Us = es(Ks, ts))[1].toJSNumber(), cs && (os = ts - 1 - os), Es = Zs[0], Ks = Us[0], Ps.push(us(bs, os));
            for (var xs = 0 !== us(ns ? 1 : 0, cs ? 1 : 0) ? ws(-1) : ws(0), qs = Ps.length - 1; qs >= 0; qs -= 1) xs = xs.multiply(ts).add(ws(Ps[qs]));
            return xs
          }
          bs.prototype.shiftLeft = function(ss) {
            var ws = is(ss).toJSNumber();
            if (!Rs(ws)) throw new Error(String(ws) + " is too large for shifting.");
            if (ws < 0) return this.shiftRight(-ws);
            var Gs = this;
            if (Gs.isZero()) return Gs;
            for (; ws >= Ss;) Gs = Gs.multiply(ts), ws -= Ss - 1;
            return Gs.multiply(hs[ws])
          }, Zs.prototype.shiftLeft = os.prototype.shiftLeft = bs.prototype.shiftLeft, bs.prototype.shiftRight = function(ss) {
            var ws, Gs = is(ss).toJSNumber();
            if (!Rs(Gs)) throw new Error(String(Gs) + " is too large for shifting.");
            if (Gs < 0) return this.shiftLeft(-Gs);
            for (var us = this; Gs >= Ss;) {
              if (us.isZero() || us.isNegative() && us.isUnit()) return us;
              us = (ws = es(us, ts))[1].isNegative() ? ws[0].prev() : ws[0], Gs -= Ss - 1
            }
            return (ws = es(us, hs[Gs]))[1].isNegative() ? ws[0].prev() : ws[0]
          }, Zs.prototype.shiftRight = os.prototype.shiftRight = bs.prototype.shiftRight, bs.prototype.not = function() {
            return this.Dq().prev()
          }, Zs.prototype.not = os.prototype.not = bs.prototype.not, bs.prototype.and = function(ss) {
            return Ws(this, ss, (function(ss, ws) {
              return ss & ws
            }))
          }, Zs.prototype.and = os.prototype.and = bs.prototype.and, bs.prototype.or = function(ss) {
            return Ws(this, ss, (function(ss, ws) {
              return ss | ws
            }))
          }, Zs.prototype.or = os.prototype.or = bs.prototype.or, bs.prototype.xor = function(ss) {
            return Ws(this, ss, (function(ss, ws) {
              return ss ^ ws
            }))
          }, Zs.prototype.xor = os.prototype.xor = bs.prototype.xor;
          var Vs = 1 << 30;

          function Ls(ss) {
            var ws = ss.value,
              us = "number" === typeof ws ? ws | Vs : "bigint" === typeof ws ? ws | BigInt(Vs) : ws[0] + ws[1] * Gs | 1073758208;
            return us & -us
          }

          function ps(ss, Gs) {
            if (Gs.compareTo(ss) <= 0) {
              var us = ps(ss, Gs.square(Gs)),
                ns = us.p,
                cs = us.e,
                Es = ns.multiply(Gs);
              return Es.compareTo(ss) <= 0 ? {
                p: Es,
                e: 2 * cs + 1
              } : {
                p: ns,
                e: 2 * cs
              }
            }
            return {
              p: ws(1),
              e: 0
            }
          }

          function vs(ss, ws) {
            return ss = is(ss), ws = is(ws), ss.greater(ws) ? ss : ws
          }

          function Ys(ss, ws) {
            return ss = is(ss), ws = is(ws), ss.lesser(ws) ? ss : ws
          }

          function as(ss, ws) {
            if (ss = is(ss).abs(), ws = is(ws).abs(), ss.equals(ws)) return ss;
            if (ss.isZero()) return ws;
            if (ws.isZero()) return ss;
            for (var Gs, us, ns = Ks[1]; ss.isEven() && ws.isEven();) Gs = Ys(Ls(ss), Ls(ws)), ss = ss.divide(Gs), ws = ws.divide(Gs), ns = ns.multiply(Gs);
            for (; ss.isEven();) ss = ss.divide(Ls(ss));
            do {
              for (; ws.isEven();) ws = ws.divide(Ls(ws));
              ss.greater(ws) && (us = ws, ws = ss, ss = us), ws = ws.subtract(ss)
            } while (!ws.isZero());
            return ns.isUnit() ? ss : ss.multiply(ns)
          }
          bs.prototype.bitLength = function() {
            var ss = this;
            return ss.compareTo(ws(0)) < 0 && (ss = ss.Dq().subtract(ws(1))), 0 === ss.compareTo(ws(0)) ? ws(0) : ws(ps(ss, ws(2)).e).add(ws(1))
          }, Zs.prototype.bitLength = os.prototype.bitLength = bs.prototype.bitLength;
          var fs = function(ss, ws, Gs, us) {
            Gs = Gs || cs, ss = String(ss), us || (ss = ss.toLowerCase(), Gs = Gs.toLowerCase());
            var ns, Es = ss.length,
              Ks = Math.abs(ws),
              bs = {};
            for (ns = 0; ns < Gs.length; ns++) bs[Gs[ns]] = ns;
            for (ns = 0; ns < Es; ns++)
              if ("-" !== (Us = ss[ns]) && Us in bs && bs[Us] >= Ks) {
                if ("1" === Us && 1 === Ks) continue;
                throw new Error(Us + " is not a valid digit in base " + ws + ".")
              } ws = is(ws);
            var os = [],
              Zs = "-" === ss[0];
            for (ns = Zs ? 1 : 0; ns < ss.length; ns++) {
              var Us;
              if ((Us = ss[ns]) in bs) os.push(is(bs[Us]));
              else {
                if ("<" !== Us) throw new Error(Us + " is not a valid character");
                var Ps = ns;
                do {
                  ns++
                } while (">" !== ss[ns] && ns < ss.length);
                os.push(is(ss.slice(Ps + 1, ns)))
              }
            }
            return Ns(os, ws, Zs)
          };

          function Ns(ss, ws, Gs) {
            var us, ns = Ks[0],
              cs = Ks[1];
            for (us = ss.length - 1; us >= 0; us--) ns = ns.add(ss[us].times(cs)), cs = cs.times(ws);
            return Gs ? ns.Dq() : ns
          }

          function Xs(ss, Gs) {
            if ((Gs = ws(Gs)).isZero()) {
              if (ss.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (Gs.equals(-1)) {
              if (ss.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (ss.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-ss.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var us = Array.apply(null, Array(ss.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return us.unshift([1]), {
                value: [].concat.apply([], us),
                isNegative: !1
              }
            }
            var ns = !1;
            if (ss.isNegative() && Gs.isPositive() && (ns = !0, ss = ss.abs()), Gs.isUnit()) return ss.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(ss.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: ns
            };
            for (var cs, Es = [], Ks = ss; Ks.isNegative() || Ks.compareAbs(Gs) >= 0;) {
              cs = Ks.divmod(Gs), Ks = cs.quotient;
              var bs = cs.remainder;
              bs.isNegative() && (bs = Gs.minus(bs).abs(), Ks = Ks.next()), Es.push(bs.toJSNumber())
            }
            return Es.push(Ks.toJSNumber()), {
              value: Es.reverse(),
              isNegative: ns
            }
          }

          function As(ss, ws, Gs) {
            var us = Xs(ss, ws);
            return (us.isNegative ? "-" : "") + us.value.map((function(ss) {
              return function(ss, ws) {
                return ss < (ws = ws || cs).length ? ws[ss] : "<" + ss + ">"
              }(ss, Gs)
            })).join("")
          }

          function ds(ss) {
            if (Us(+ss)) {
              var ws = +ss;
              if (ws === Qs(ws)) return Es ? new Zs(BigInt(ws)) : new os(ws);
              throw new Error("Invalid integer: " + ss)
            }
            var Gs = "-" === ss[0];
            Gs && (ss = ss.slice(1));
            var us = ss.split(/e/i);
            if (us.length > 2) throw new Error("Invalid integer: " + us.join("e"));
            if (2 === us.length) {
              var ns = us[1];
              if ("+" === ns[0] && (ns = ns.slice(1)), (ns = +ns) !== Qs(ns) || !Us(ns)) throw new Error("Invalid integer: " + ns + " is not a valid exponent.");
              var cs = us[0],
                Ks = cs.indexOf(".");
              if (Ks >= 0 && (ns -= cs.length - Ks - 1, cs = cs.slice(0, Ks) + cs.slice(Ks + 1)), ns < 0) throw new Error("Cannot include negative exponent part for integers");
              ss = cs += new Array(ns + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(ss)) throw new Error("Invalid integer: " + ss);
            if (Es) return new Zs(BigInt(Gs ? "-" + ss : ss));
            for (var Ps = [], xs = ss.length, ks = xs - 7; xs > 0;) Ps.push(+ss.slice(ks, xs)), (ks -= 7) < 0 && (ks = 0), xs -= 7;
            return qs(Ps), new bs(Ps, Gs)
          }

          function is(ss) {
            return "number" === typeof ss ? function(ss) {
              if (Es) return new Zs(BigInt(ss));
              if (Us(ss)) {
                if (ss !== Qs(ss)) throw new Error(ss + " is not an integer.");
                return new os(ss)
              }
              return ds(ss.toString())
            }(ss) : "string" === typeof ss ? ds(ss) : "bigint" === typeof ss ? new Zs(ss) : ss
          }
          bs.prototype.toArray = function(ss) {
            return Xs(this, ss)
          }, os.prototype.toArray = function(ss) {
            return Xs(this, ss)
          }, Zs.prototype.toArray = function(ss) {
            return Xs(this, ss)
          }, bs.prototype.toString = function(ws, Gs) {
            if (ws === ss && (ws = 10), 10 !== ws || Gs) return As(this, ws, Gs);
            for (var us, ns = this.value, cs = ns.length, Es = String(ns[--cs]); --cs >= 0;) us = String(ns[cs]), Es += "0000000".slice(us.length) + us;
            return (this.sign ? "-" : "") + Es
          }, os.prototype.toString = function(ws, Gs) {
            return ws === ss && (ws = 10), 10 != ws || Gs ? As(this, ws, Gs) : String(this.value)
          }, Zs.prototype.toString = os.prototype.toString, Zs.prototype.toJSON = bs.prototype.toJSON = os.prototype.toJSON = function() {
            return this.toString()
          }, bs.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, bs.prototype.toJSNumber = bs.prototype.valueOf, os.prototype.valueOf = function() {
            return this.value
          }, os.prototype.toJSNumber = os.prototype.valueOf, Zs.prototype.valueOf = Zs.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var sw = 0; sw < 1e3; sw++) Ks[sw] = is(sw), sw > 0 && (Ks[-sw] = is(-sw));
          return Ks.one = Ks[1], Ks.zero = Ks[0], Ks.minusOne = Ks[-1], Ks.max = vs, Ks.min = Ys, Ks.gcd = as, Ks.lcm = function(ss, ws) {
            return ss = is(ss).abs(), ws = is(ws).abs(), ss.divide(as(ss, ws)).multiply(ws)
          }, Ks.isInstance = function(ss) {
            return ss instanceof bs || ss instanceof os || ss instanceof Zs
          }, Ks.randBetween = function(ss, ws, us) {
            ss = is(ss), ws = is(ws);
            var ns = us || Math.random,
              cs = Ys(ss, ws),
              Es = vs(ss, ws).subtract(cs).add(1);
            if (Es.isSmall) return cs.add(Math.floor(ns() * Es));
            for (var bs = Xs(Es, Gs).value, os = [], Zs = !0, Us = 0; Us < bs.length; Us++) {
              var Ps = Zs ? bs[Us] + (Us + 1 < bs.length ? bs[Us + 1] / Gs : 0) : Gs,
                xs = Qs(ns() * Ps);
              os.push(xs), xs < bs[Us] && (Zs = !1)
            }
            return cs.add(Ks.Zo(os, Gs, !1))
          }, Ks.Zo = function(ss, ws, Gs) {
            return Ns(ss.map(is), is(ws || 10), Gs)
          }, Ks
        }();
        ss.hasOwnProperty("exports") && (ss.exports = ws)
      }(SG)), SG.exports),
      RG = cs(tG);

    function WG(ss, ws, Gs) {
      let us = 0;
      for (let ns = 0; ns < Gs; ns++) {
        const Gs = ss[ws + ns];
        if (void 0 === Gs) break;
        us += Gs * 16 ** ns
      }
      return us
    }

    function VG(ss) {
      const ws = [];
      for (let Gs = 0; Gs < ss.length; Gs++) {
        let us = Number(ss[Gs]);
        for (let ss = 0; us || ss < ws.length; ss++) us += 10 * (ws[ss] || 0), ws[ss] = us % 16, us = (us - ws[ss]) / 16
      }
      return ws
    }
    class LG {
      static fromString(ss) {
        return new LG(function(ss) {
          const ws = VG(ss),
            Gs = Array(4);
          for (let us = 0; us < 4; us++) Gs[3 - us] = WG(ws, 4 * us, 4);
          return Gs
        }(ss), ss)
      }
      static fromBit(ss) {
        const ws = Array(4),
          Gs = Math.floor(ss / 16);
        for (let us = 0; us < 4; us++) ws[3 - us] = us === Gs ? 1 << ss - 16 * Gs : 0;
        return new LG(ws)
      }
      constructor(ss, ws) {
        this.parts = ss, this.str = ws
      }
      and(ss) {
        let {
          parts: ws
        } = ss;
        return new LG(this.parts.map(((ss, Gs) => ss & ws[Gs])))
      }
      or(ss) {
        let {
          parts: ws
        } = ss;
        return new LG(this.parts.map(((ss, Gs) => ss | ws[Gs])))
      }
      xor(ss) {
        let {
          parts: ws
        } = ss;
        return new LG(this.parts.map(((ss, Gs) => ss ^ ws[Gs])))
      }
      not() {
        return new LG(this.parts.map((ss => ~ss)))
      }
      equals(ss) {
        let {
          parts: ws
        } = ss;
        return this.parts.every(((ss, Gs) => ss === ws[Gs]))
      }
      toString() {
        if (null != this.str) return this.str;
        const ss = new Array(16);
        return this.parts.forEach(((ws, Gs) => {
          const us = VG(ws.toString());
          for (let ns = 0; ns < 4; ns++) ss[ns + 4 * Gs] = us[3 - ns] || 0
        })), this.str = RG.Zo(ss, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const pG = function() {
      try {
        return BigInt, !0
      } catch (ss) {
        return !1
      }
    }();
    pG && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const vG = {},
      YG = pG ? function(ss) {
        return BigInt(ss)
      } : function(ss) {
        return ss instanceof LG ? ss : ("number" === typeof ss && (ss = ss.toString()), null != vG[ss] || (vG[ss] = LG.fromString(ss)), vG[ss])
      },
      aG = YG(0),
      fG = pG ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aG) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aG)
      } : function() {
        let ss = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aG;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aG).and(ss)
      },
      NG = pG ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aG) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aG)
      } : function() {
        let ss = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aG;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aG).or(ss)
      },
      XG = pG ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aG) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aG)
      } : function() {
        let ss = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aG;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aG).xor(ss)
      },
      AG = pG ? function(ss, ws) {
        return ss === ws
      } : function(ss, ws) {
        return null == ss || null == ws ? ss == ws : ss.equals(ws)
      };
    var dG, iG, su, wu, Gu = {
      combine: function() {
        let ss = arguments.length <= 0 ? void 0 : arguments[0];
        for (let ws = 1; ws < arguments.length; ws++) ss = NG(ss, ws < 0 || arguments.length <= ws ? void 0 : arguments[ws]);
        return ss
      },
      add: function(ss, ws) {
        return ws === aG ? ss : NG(ss, ws)
      },
      remove: function(ss, ws) {
        return ws === aG ? ss : XG(ss, fG(ss, ws))
      },
      filter: fG,
      invert: pG ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aG)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aG).not()
      },
      has: function(ss, ws) {
        return AG(fG(ss, ws), ws)
      },
      hasAny: function(ss, ws) {
        return !AG(fG(ss, ws), aG)
      },
      equals: AG,
      deserialize: YG,
      getFlag: pG ? function(ss) {
        return BigInt(1) << BigInt(ss)
      } : function(ss) {
        return LG.fromBit(ss)
      }
    };
    ! function(ss) {
      ss[ss.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", ss[ss.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", ss[ss.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", ss[ss.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", ss[ss.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", ss[ss.RATELIMITED = 4002] = "RATELIMITED", ss[ss.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", ss[ss.INVALID_VERSION = 4004] = "INVALID_VERSION", ss[ss.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(dG || (dG = {})),
    function(ss) {
      ss[ss.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", ss[ss.INVALID_COMMAND = 4002] = "INVALID_COMMAND", ss[ss.INVALID_GUILD = 4003] = "INVALID_GUILD", ss[ss.INVALID_EVENT = 4004] = "INVALID_EVENT", ss[ss.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", ss[ss.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", ss[ss.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", ss[ss.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", ss[ss.INVALID_TOKEN = 4009] = "INVALID_TOKEN", ss[ss.INVALID_USER = 4010] = "INVALID_USER"
    }(iG || (iG = {})),
    function(ss) {
      ss.LANDSCAPE = "landscape", ss.PORTRAIT = "portrait"
    }(su || (su = {})),
    function(ss) {
      ss.MOBILE = "mobile", ss.DESKTOP = "desktop"
    }(wu || (wu = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: Gu.getFlag(0),
      KICK_MEMBERS: Gu.getFlag(1),
      BAN_MEMBERS: Gu.getFlag(2),
      ADMINISTRATOR: Gu.getFlag(3),
      MANAGE_CHANNELS: Gu.getFlag(4),
      MANAGE_GUILD: Gu.getFlag(5),
      ADD_REACTIONS: Gu.getFlag(6),
      VIEW_AUDIT_LOG: Gu.getFlag(7),
      PRIORITY_SPEAKER: Gu.getFlag(8),
      STREAM: Gu.getFlag(9),
      VIEW_CHANNEL: Gu.getFlag(10),
      SEND_MESSAGES: Gu.getFlag(11),
      SEND_TTS_MESSAGES: Gu.getFlag(12),
      MANAGE_MESSAGES: Gu.getFlag(13),
      EMBED_LINKS: Gu.getFlag(14),
      ATTACH_FILES: Gu.getFlag(15),
      READ_MESSAGE_HISTORY: Gu.getFlag(16),
      MENTION_EVERYONE: Gu.getFlag(17),
      USE_EXTERNAL_EMOJIS: Gu.getFlag(18),
      VIEW_GUILD_INSIGHTS: Gu.getFlag(19),
      CONNECT: Gu.getFlag(20),
      SPEAK: Gu.getFlag(21),
      MUTE_MEMBERS: Gu.getFlag(22),
      DEAFEN_MEMBERS: Gu.getFlag(23),
      MOVE_MEMBERS: Gu.getFlag(24),
      USE_VAD: Gu.getFlag(25),
      CHANGE_NICKNAME: Gu.getFlag(26),
      MANAGE_NICKNAMES: Gu.getFlag(27),
      MANAGE_ROLES: Gu.getFlag(28),
      MANAGE_WEBHOOKS: Gu.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: Gu.getFlag(30),
      USE_APPLICATION_COMMANDS: Gu.getFlag(31),
      REQUEST_TO_SPEAK: Gu.getFlag(32),
      MANAGE_EVENTS: Gu.getFlag(33),
      MANAGE_THREADS: Gu.getFlag(34),
      CREATE_PUBLIC_THREADS: Gu.getFlag(35),
      CREATE_PRIVATE_THREADS: Gu.getFlag(36),
      USE_EXTERNAL_STICKERS: Gu.getFlag(37),
      SEND_MESSAGES_IN_THREADS: Gu.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: Gu.getFlag(39),
      MODERATE_MEMBERS: Gu.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: Gu.getFlag(41),
      USE_SOUNDBOARD: Gu.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: Gu.getFlag(43),
      CREATE_EVENTS: Gu.getFlag(44),
      USE_EXTERNAL_SOUNDS: Gu.getFlag(45),
      SEND_VOICE_MESSAGES: Gu.getFlag(46),
      SEND_POLLS: Gu.getFlag(49),
      USE_EXTERNAL_APPS: Gu.getFlag(50)
    });

    function uu(ss) {
      return IG((ws => {
        var Gs;
        const [us] = null !== (Gs = Object.entries(ss).find((ss => {
          let [, Gs] = ss;
          return Gs === ws
        }))) && void 0 !== Gs ? Gs : [];
        return null != ws && void 0 === us ? ss.UNHANDLED : ws
      }), dw().or(iw()))
    }

    function nu(ss) {
      const ws = Nw().transform((ws => {
        const Gs = ss.safeParse(ws);
        return Gs.success ? Gs.data : ss._def.defaultValue()
      }));
      return ws.overlayType = ss, ws
    }
    const cu = hG.object({
        image_url: hG.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      Eu = hG.object({
        mediaUrl: hG.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      Ju = hG.object({
        access_token: hG.union([hG.string(), hG.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      Ku = hG.object({
        access_token: hG.string(),
        user: hG.object({
          username: hG.string(),
          discriminator: hG.string(),
          id: hG.string(),
          avatar: hG.union([hG.string(), hG.null()]).optional(),
          public_flags: hG.number(),
          global_name: hG.union([hG.string(), hG.null()]).optional()
        }),
        scopes: hG.array(nu(hG.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(hG.literal(-1)).default(-1))),
        expires: hG.string(),
        application: hG.object({
          description: hG.string(),
          icon: hG.union([hG.string(), hG.null()]).optional(),
          id: hG.string(),
          rpc_origins: hG.array(hG.string()).optional(),
          name: hG.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      ju = hG.object({
        participants: hG.array(hG.object({
          id: hG.string(),
          username: hG.string(),
          global_name: hG.union([hG.string(), hG.null()]).optional(),
          discriminator: hG.string(),
          avatar: hG.union([hG.string(), hG.null()]).optional(),
          flags: hG.number(),
          bot: hG.boolean(),
          avatar_decoration_data: hG.union([hG.object({
            asset: hG.union([hG.string(), hG.null()]).optional(),
            skuId: hG.string().optional(),
            expiresAt: hG.number().optional()
          }), hG.null()]).optional(),
          premium_type: hG.union([hG.number(), hG.null()]).optional(),
          nickname: hG.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      bu = hG.object({
        command: hG.string(),
        options: hG.array(hG.object({
          name: hG.string(),
          value: hG.string()
        })).optional(),
        content: hG.string().max(2e3).optional(),
        require_launch_channel: hG.boolean().optional(),
        preview_image: hG.object({
          height: hG.number(),
          url: hG.string(),
          width: hG.number()
        }).optional(),
        components: hG.array(hG.object({
          type: hG.literal(1),
          components: hG.array(hG.object({
            type: hG.literal(2),
            style: hG.number().gte(1).lte(5),
            label: hG.string().max(80).optional(),
            custom_id: hG.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: hG.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      ou = hG.object({
        success: hG.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      Zu = hG.object({
        custom_id: hG.string().max(64).optional(),
        message: hG.string().max(1e3),
        link_id: hG.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      Uu = hG.object({
        success: hG.boolean(),
        didCopyLink: hG.boolean(),
        didSendMessage: hG.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      Pu = hG.object({
        relationships: hG.array(hG.object({
          type: hG.number(),
          user: hG.object({
            id: hG.string(),
            username: hG.string(),
            global_name: hG.union([hG.string(), hG.null()]).optional(),
            discriminator: hG.string(),
            avatar: hG.union([hG.string(), hG.null()]).optional(),
            flags: hG.number(),
            bot: hG.boolean(),
            avatar_decoration_data: hG.union([hG.object({
              asset: hG.union([hG.string(), hG.null()]).optional(),
              skuId: hG.string().optional(),
              expiresAt: hG.number().optional()
            }), hG.null()]).optional(),
            premium_type: hG.union([hG.number(), hG.null()]).optional()
          }),
          presence: hG.object({
            status: hG.string(),
            activity: hG.union([hG.object({
              session_id: hG.string().optional(),
              type: hG.number().optional(),
              name: hG.string(),
              url: hG.union([hG.string(), hG.null()]).optional(),
              application_id: hG.string().optional(),
              status_display_type: hG.number().optional(),
              state: hG.string().optional(),
              state_url: hG.string().optional(),
              details: hG.string().optional(),
              details_url: hG.string().optional(),
              emoji: hG.union([hG.object({
                name: hG.string(),
                id: hG.union([hG.string(), hG.null()]).optional(),
                animated: hG.union([hG.boolean(), hG.null()]).optional()
              }), hG.null()]).optional(),
              assets: hG.object({
                large_image: hG.string().optional(),
                large_text: hG.string().optional(),
                large_url: hG.string().optional(),
                small_image: hG.string().optional(),
                small_text: hG.string().optional(),
                small_url: hG.string().optional()
              }).optional(),
              timestamps: hG.object({
                start: hG.number().optional(),
                end: hG.number().optional()
              }).optional(),
              party: hG.object({
                id: hG.string().optional(),
                size: hG.array(hG.number()).min(2).max(2).optional(),
                privacy: hG.number().optional()
              }).optional(),
              secrets: hG.object({
                match: hG.string().optional(),
                join: hG.string().optional()
              }).optional(),
              sync_id: hG.string().optional(),
              created_at: hG.number().optional(),
              instance: hG.boolean().optional(),
              flags: hG.number().optional(),
              metadata: hG.object({}).optional(),
              platform: hG.string().optional(),
              supported_platforms: hG.array(hG.string()).optional(),
              buttons: hG.array(hG.string()).optional(),
              hangStatus: hG.string().optional()
            }), hG.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      xu = hG.object({
        user_id: hG.string(),
        content: hG.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      qu = hG.object({
        id: hG.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      ku = hG.union([hG.object({
        id: hG.string(),
        username: hG.string(),
        global_name: hG.union([hG.string(), hG.null()]).optional(),
        discriminator: hG.string(),
        avatar: hG.union([hG.string(), hG.null()]).optional(),
        flags: hG.number(),
        bot: hG.boolean(),
        avatar_decoration_data: hG.union([hG.object({
          asset: hG.union([hG.string(), hG.null()]).optional(),
          skuId: hG.string().optional(),
          expiresAt: hG.number().optional()
        }), hG.null()]).optional(),
        premium_type: hG.union([hG.number(), hG.null()]).optional()
      }), hG.null()]),
      Qu = hG.object({
        quest_id: hG.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      Mu = hG.object({
        quest_id: hG.string(),
        is_enrolled: hG.boolean(),
        enrolled_at: hG.union([hG.string(), hG.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      lu = hG.object({
        quest_id: hG.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      Cu = hG.object({
        success: hG.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      mu = hG.object({
        quest_id: hG.string(),
        enrolled_at: hG.union([hG.string(), hG.null()]).optional(),
        completed_at: hG.union([hG.string(), hG.null()]).optional(),
        external_cta_url: hG.string()
      }).describe('Response for "GET_QUEST" Command'),
      gu = hG.object({
        ticket: hG.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var ru;
    ! function(ss) {
      ss.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", ss.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", ss.AUTHENTICATE = "AUTHENTICATE", ss.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", ss.SHARE_INTERACTION = "SHARE_INTERACTION", ss.SHARE_LINK = "SHARE_LINK", ss.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", ss.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", ss.GET_USER = "GET_USER", ss.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", ss.QUEST_START_TIMER = "QUEST_START_TIMER", ss.GET_QUEST = "GET_QUEST", ss.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(ru || (ru = {}));
    const Du = hG.object({}).optional().nullable(),
      yu = hG.void(),
      Fu = {
        [ru.INITIATE_IMAGE_UPLOAD]: {
          request: yu,
          response: cu
        },
        [ru.OPEN_SHARE_MOMENT_DIALOG]: {
          request: Eu,
          response: Du
        },
        [ru.AUTHENTICATE]: {
          request: Ju,
          response: Ku
        },
        [ru.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: yu,
          response: ju
        },
        [ru.SHARE_INTERACTION]: {
          request: bu,
          response: ou
        },
        [ru.SHARE_LINK]: {
          request: Zu,
          response: Uu
        },
        [ru.GET_RELATIONSHIPS]: {
          request: yu,
          response: Pu
        },
        [ru.INVITE_USER_EMBEDDED]: {
          request: xu,
          response: Du
        },
        [ru.GET_USER]: {
          request: qu,
          response: ku
        },
        [ru.GET_QUEST_ENROLLMENT_STATUS]: {
          request: Qu,
          response: Mu
        },
        [ru.QUEST_START_TIMER]: {
          request: lu,
          response: Cu
        },
        [ru.GET_QUEST]: {
          request: yu,
          response: mu
        },
        [ru.REQUEST_PROXY_TICKET_REFRESH]: {
          request: yu,
          response: gu
        }
      },
      zu = "DISPATCH";
    var Ou;
    ! function(ss) {
      ss.AUTHORIZE = "AUTHORIZE", ss.GET_GUILDS = "GET_GUILDS", ss.GET_GUILD = "GET_GUILD", ss.GET_CHANNEL = "GET_CHANNEL", ss.GET_CHANNELS = "GET_CHANNELS", ss.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", ss.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", ss.SUBSCRIBE = "SUBSCRIBE", ss.UNSUBSCRIBE = "UNSUBSCRIBE", ss.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", ss.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", ss.SET_ACTIVITY = "SET_ACTIVITY", ss.GET_SKUS = "GET_SKUS", ss.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", ss.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", ss.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", ss.START_PURCHASE = "START_PURCHASE", ss.SET_CONFIG = "SET_CONFIG", ss.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", ss.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", ss.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", ss.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", ss.CAPTURE_LOG = "CAPTURE_LOG", ss.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", ss.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", ss.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", ss.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", ss.AUTHENTICATE = "AUTHENTICATE", ss.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", ss.GET_QUEST = "GET_QUEST", ss.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", ss.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", ss.GET_USER = "GET_USER", ss.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", ss.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", ss.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", ss.QUEST_START_TIMER = "QUEST_START_TIMER", ss.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", ss.SHARE_INTERACTION = "SHARE_INTERACTION", ss.SHARE_LINK = "SHARE_LINK"
    }(Ou || (Ou = {}));
    const Iu = ZG({
        cmd: dw(),
        data: KG(),
        evt: EG(),
        nonce: dw()
      }).passthrough(),
      eu = (uu(Object.assign(Object.assign({}, Ku.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), Pu.shape.relationships.element),
      Bu = ZG({
        id: dw(),
        username: dw(),
        discriminator: dw(),
        global_name: dw().optional().nullable(),
        avatar: dw().optional().nullable(),
        avatar_decoration_data: ZG({
          asset: dw(),
          sku_id: dw().optional()
        }).nullable(),
        bot: GG(),
        flags: iw().optional().nullable(),
        premium_type: iw().optional().nullable()
      }),
      Hu = ZG({
        user: Bu,
        nick: dw().optional().nullable(),
        roles: oG(dw()),
        joined_at: dw(),
        deaf: GG(),
        mute: GG()
      }),
      Tu = ZG({
        user_id: dw(),
        nick: dw().optional().nullable(),
        guild_id: dw(),
        avatar: dw().optional().nullable(),
        avatar_decoration_data: ZG({
          asset: dw(),
          sku_id: dw().optional().nullable()
        }).optional().nullable(),
        color_string: dw().optional().nullable()
      }),
      hu = ZG({
        id: dw(),
        name: dw().optional().nullable(),
        roles: oG(dw()).optional().nullable(),
        user: Bu.optional().nullable(),
        require_colons: GG().optional().nullable(),
        managed: GG().optional().nullable(),
        animated: GG().optional().nullable(),
        available: GG().optional().nullable()
      }),
      Su = ZG({
        mute: GG(),
        deaf: GG(),
        self_mute: GG(),
        self_deaf: GG(),
        suppress: GG()
      }),
      tu = ZG({
        mute: GG(),
        nick: dw(),
        user: Bu,
        voice_state: Su,
        volume: iw()
      }),
      Ru = uu({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      Wu = ZG({
        name: dw(),
        type: iw(),
        url: dw().optional().nullable(),
        created_at: iw().optional().nullable(),
        timestamps: ZG({
          start: iw(),
          end: iw()
        }).partial().optional().nullable(),
        application_id: dw().optional().nullable(),
        details: dw().optional().nullable(),
        details_url: dw().url().optional().nullable(),
        state: dw().optional().nullable(),
        state_url: dw().url().optional().nullable(),
        emoji: hu.optional().nullable(),
        party: ZG({
          id: dw().optional().nullable(),
          size: oG(iw()).optional().nullable()
        }).optional().nullable(),
        assets: ZG({
          large_image: dw().nullable(),
          large_text: dw().nullable(),
          large_url: dw().url().optional().nullable(),
          small_image: dw().nullable(),
          small_text: dw().nullable(),
          small_url: dw().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: ZG({
          join: dw(),
          match: dw()
        }).partial().optional().nullable(),
        instance: GG().optional().nullable(),
        flags: iw().optional().nullable()
      }),
      Vu = ZG({
        id: dw(),
        type: uu({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: dw(),
        deny: dw()
      }),
      Lu = {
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
      pu = ZG({
        id: dw(),
        type: uu(Lu),
        guild_id: dw().optional().nullable(),
        position: iw().optional().nullable(),
        permission_overwrites: oG(Vu).optional().nullable(),
        name: dw().optional().nullable(),
        topic: dw().optional().nullable(),
        nsfw: GG().optional().nullable(),
        last_message_id: dw().optional().nullable(),
        bitrate: iw().optional().nullable(),
        user_limit: iw().optional().nullable(),
        rate_limit_per_user: iw().optional().nullable(),
        recipients: oG(Bu).optional().nullable(),
        icon: dw().optional().nullable(),
        owner_id: dw().optional().nullable(),
        application_id: dw().optional().nullable(),
        parent_id: dw().optional().nullable(),
        last_pin_timestamp: dw().optional().nullable()
      }),
      vu = ZG({
        user: Bu,
        guild_id: dw(),
        status: Ru,
        activities: oG(Wu),
        client_status: ZG({
          desktop: Ru,
          mobile: Ru,
          web: Ru
        }).partial()
      }),
      Yu = ZG({
        id: dw(),
        name: dw(),
        color: iw(),
        hoist: GG(),
        position: iw(),
        permissions: dw(),
        managed: GG(),
        mentionable: GG()
      }),
      au = (ZG({
        id: dw(),
        name: dw(),
        owner_id: dw(),
        icon: dw().nullable(),
        icon_hash: dw().optional().nullable(),
        splash: dw().nullable(),
        discovery_splash: dw().nullable(),
        owner: GG().optional().nullable(),
        permissions: dw().optional().nullable(),
        region: dw(),
        afk_channel_id: dw().nullable(),
        afk_timeout: iw(),
        widget_enabled: GG().optional().nullable(),
        widget_channel_id: dw().optional().nullable(),
        verification_level: iw(),
        default_message_notifications: iw(),
        explicit_content_filter: iw(),
        roles: oG(Yu),
        emojis: oG(hu),
        features: oG(dw()),
        mfa_level: iw(),
        application_id: dw().nullable(),
        system_channel_id: dw().nullable(),
        system_channel_flags: iw(),
        rules_channel_id: dw().nullable(),
        joined_at: dw().optional().nullable(),
        large: GG().optional().nullable(),
        unavailable: GG().optional().nullable(),
        member_count: iw().optional().nullable(),
        voice_states: oG(Su).optional().nullable(),
        members: oG(Hu).optional().nullable(),
        channels: oG(pu).optional().nullable(),
        presences: oG(vu).optional().nullable(),
        max_presences: iw().optional().nullable(),
        max_members: iw().optional().nullable(),
        vanity_url_code: dw().nullable(),
        description: dw().nullable(),
        banner: dw().nullable(),
        premium_tier: iw(),
        premium_subscription_count: iw().optional().nullable(),
        preferred_locale: dw(),
        public_updates_channel_id: dw().nullable(),
        max_video_channel_users: iw().optional().nullable(),
        approximate_member_count: iw().optional().nullable(),
        approximate_presence_count: iw().optional().nullable()
      }), ZG({
        id: dw(),
        guild_id: dw(),
        type: iw(),
        name: dw()
      })),
      fu = ZG({
        id: dw(),
        filename: dw(),
        size: iw(),
        url: dw(),
        proxy_url: dw(),
        height: iw().optional().nullable(),
        width: iw().optional().nullable()
      }),
      Nu = ZG({
        text: dw(),
        icon_url: dw().optional().nullable(),
        proxy_icon_url: dw().optional().nullable()
      }),
      Xu = ZG({
        url: dw().optional().nullable(),
        proxy_url: dw().optional().nullable(),
        height: iw().optional().nullable(),
        width: iw().optional().nullable()
      }),
      Au = Xu.omit({
        proxy_url: !0
      }),
      du = ZG({
        name: dw().optional().nullable(),
        url: dw().optional().nullable()
      }),
      iu = ZG({
        name: dw().optional().nullable(),
        url: dw().optional().nullable(),
        icon_url: dw().optional().nullable(),
        proxy_icon_url: dw().optional().nullable()
      }),
      sn = ZG({
        name: dw(),
        value: dw(),
        inline: GG()
      }),
      wn = ZG({
        title: dw().optional().nullable(),
        type: dw().optional().nullable(),
        description: dw().optional().nullable(),
        url: dw().optional().nullable(),
        timestamp: dw().optional().nullable(),
        color: iw().optional().nullable(),
        footer: Nu.optional().nullable(),
        image: Xu.optional().nullable(),
        thumbnail: Xu.optional().nullable(),
        video: Au.optional().nullable(),
        provider: du.optional().nullable(),
        author: iu.optional().nullable(),
        fields: oG(sn).optional().nullable()
      }),
      Gn = ZG({
        count: iw(),
        me: GG(),
        emoji: hu
      }),
      un = ZG({
        type: iw(),
        party_id: dw().optional().nullable()
      }),
      nn = ZG({
        id: dw(),
        cover_image: dw().optional().nullable(),
        description: dw(),
        icon: dw().optional().nullable(),
        name: dw()
      }),
      cn = ZG({
        message_id: dw().optional().nullable(),
        channel_id: dw().optional().nullable(),
        guild_id: dw().optional().nullable()
      }),
      En = ZG({
        id: dw(),
        channel_id: dw(),
        guild_id: dw().optional().nullable(),
        author: Bu.optional().nullable(),
        member: Hu.optional().nullable(),
        content: dw(),
        timestamp: dw(),
        edited_timestamp: dw().optional().nullable(),
        tts: GG(),
        mention_everyone: GG(),
        mentions: oG(Bu),
        mention_roles: oG(dw()),
        mention_channels: oG(au),
        attachments: oG(fu),
        embeds: oG(wn),
        reactions: oG(Gn).optional().nullable(),
        nonce: PG([dw(), iw()]).optional().nullable(),
        pinned: GG(),
        webhook_id: dw().optional().nullable(),
        type: iw(),
        activity: un.optional().nullable(),
        application: nn.optional().nullable(),
        message_reference: cn.optional().nullable(),
        flags: iw().optional().nullable(),
        stickers: oG(KG()).optional().nullable(),
        referenced_message: KG().optional().nullable()
      }),
      Jn = ZG({
        id: dw(),
        name: dw()
      }),
      Kn = ZG({
        type: uu({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: iw(),
        name: dw()
      }),
      jn = ZG({
        type: uu({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: GG(),
        threshold: iw(),
        shortcut: oG(Kn),
        delay: iw()
      }),
      bn = ZG({
        device_id: dw(),
        volume: iw(),
        available_devices: oG(Jn)
      }),
      Zn = (ZG({
        type: uu({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: dw(),
        vendor: ZG({
          name: dw(),
          url: dw()
        }),
        model: ZG({
          name: dw(),
          url: dw()
        }),
        related: oG(dw()),
        echo_cancellation: GG().optional().nullable(),
        noise_suppression: GG().optional().nullable(),
        automatic_gain_control: GG().optional().nullable(),
        hardware_mute: GG().optional().nullable()
      }), ZG({
        id: dw(),
        name: dw(),
        type: uu({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: ZG({
          amount: iw(),
          currency: dw()
        }),
        application_id: dw(),
        flags: iw(),
        release_date: dw().nullable()
      })),
      Un = ZG({
        id: dw(),
        sku_id: dw(),
        application_id: dw(),
        user_id: dw(),
        gift_code_flags: iw(),
        type: uu({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: dw().optional().nullable(),
        branches: oG(dw()).optional().nullable(),
        starts_at: dw().optional().nullable(),
        ends_at: dw().optional().nullable(),
        parent_id: dw().optional().nullable(),
        consumed: GG().optional().nullable(),
        deleted: GG().optional().nullable(),
        gift_code_batch_id: dw().optional().nullable()
      }),
      Pn = (uu({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), uu({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      xn = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      qn = (uu(xn), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      kn = (uu(qn), "ERROR");
    var Qn;
    ! function(ss) {
      ss.READY = "READY", ss.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", ss.SPEAKING_START = "SPEAKING_START", ss.SPEAKING_STOP = "SPEAKING_STOP", ss.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", ss.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", ss.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", ss.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", ss.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", ss.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", ss.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", ss.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", ss.ACTIVITY_JOIN = "ACTIVITY_JOIN", ss.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(Qn || (Qn = {}));
    const Mn = Iu.extend({
        evt: DG(Qn),
        nonce: dw().nullable(),
        cmd: gG(zu),
        data: ZG({}).passthrough()
      }),
      Cn = Iu.extend({
        evt: gG(kn),
        data: ZG({
          code: iw(),
          message: dw().optional()
        }).passthrough(),
        cmd: DG(Ou),
        nonce: dw().nullable()
      }),
      mn = Mn.extend({
        evt: dw()
      }),
      gn = PG([Mn, mn, Cn]);
    const rn = {
      [Qn.READY]: {
        payload: Mn.extend({
          evt: gG(Qn.READY),
          data: ZG({
            v: iw(),
            config: ZG({
              cdn_host: dw().optional(),
              api_endpoint: dw(),
              environment: dw()
            }),
            user: ZG({
              id: dw(),
              username: dw(),
              discriminator: dw(),
              avatar: dw().optional()
            }).optional()
          })
        })
      },
      [Qn.VOICE_STATE_UPDATE]: {
        payload: Mn.extend({
          evt: gG(Qn.VOICE_STATE_UPDATE),
          data: tu
        }),
        subscribeArgs: ZG({
          channel_id: dw()
        })
      },
      [Qn.SPEAKING_START]: {
        payload: Mn.extend({
          evt: gG(Qn.SPEAKING_START),
          data: ZG({
            lobby_id: dw().optional(),
            channel_id: dw().optional(),
            user_id: dw()
          })
        }),
        subscribeArgs: ZG({
          lobby_id: dw().nullable().optional(),
          channel_id: dw().nullable().optional()
        })
      },
      [Qn.SPEAKING_STOP]: {
        payload: Mn.extend({
          evt: gG(Qn.SPEAKING_STOP),
          data: ZG({
            lobby_id: dw().optional(),
            channel_id: dw().optional(),
            user_id: dw()
          })
        }),
        subscribeArgs: ZG({
          lobby_id: dw().nullable().optional(),
          channel_id: dw().nullable().optional()
        })
      },
      [Qn.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: Mn.extend({
          evt: gG(Qn.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: ZG({
            layout_mode: uu(qn)
          })
        })
      },
      [Qn.ORIENTATION_UPDATE]: {
        payload: Mn.extend({
          evt: gG(Qn.ORIENTATION_UPDATE),
          data: ZG({
            screen_orientation: uu(xn),
            orientation: DG(su)
          })
        })
      },
      [Qn.CURRENT_USER_UPDATE]: {
        payload: Mn.extend({
          evt: gG(Qn.CURRENT_USER_UPDATE),
          data: Bu
        })
      },
      [Qn.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: Mn.extend({
          evt: gG(Qn.CURRENT_GUILD_MEMBER_UPDATE),
          data: Tu
        }),
        subscribeArgs: ZG({
          guild_id: dw()
        })
      },
      [Qn.ENTITLEMENT_CREATE]: {
        payload: Mn.extend({
          evt: gG(Qn.ENTITLEMENT_CREATE),
          data: ZG({
            entitlement: Un
          })
        })
      },
      [Qn.THERMAL_STATE_UPDATE]: {
        payload: Mn.extend({
          evt: gG(Qn.THERMAL_STATE_UPDATE),
          data: ZG({
            thermal_state: Pn
          })
        })
      },
      [Qn.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: Mn.extend({
          evt: gG(Qn.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: ZG({
            participants: ju.shape.participants
          })
        })
      },
      [Qn.RELATIONSHIP_UPDATE]: {
        payload: Mn.extend({
          evt: gG(Qn.RELATIONSHIP_UPDATE),
          data: eu
        })
      },
      [Qn.ACTIVITY_JOIN]: {
        payload: Mn.extend({
          evt: gG(Qn.ACTIVITY_JOIN),
          data: ZG({
            applicationId: dw(),
            secret: dw()
          })
        })
      },
      [Qn.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: Mn.extend({
          evt: gG(Qn.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: ZG({
            quest_id: dw(),
            is_enrolled: GG(),
            enrolled_at: dw().date()
          })
        })
      }
    };
    const Dn = ZG({}).nullable(),
      yn = ZG({
        code: dw()
      }),
      Fn = ZG({
        guilds: oG(ZG({
          id: dw(),
          name: dw()
        }))
      }),
      zn = ZG({
        id: dw(),
        name: dw(),
        icon_url: dw().optional(),
        members: oG(Hu)
      }),
      On = ZG({
        id: dw(),
        type: uu(Lu),
        guild_id: dw().optional().nullable(),
        name: dw().optional().nullable(),
        topic: dw().optional().nullable(),
        bitrate: iw().optional().nullable(),
        user_limit: iw().optional().nullable(),
        position: iw().optional().nullable(),
        voice_states: oG(tu),
        messages: oG(En)
      }),
      In = ZG({
        channels: oG(pu)
      }),
      en = (On.nullable(), On.nullable()),
      Bn = On.nullable(),
      Hn = (ZG({
        input: bn,
        output: bn,
        mode: jn,
        automatic_gain_control: GG(),
        echo_cancellation: GG(),
        noise_suppression: GG(),
        qos: GG(),
        silence_warning: GG(),
        deaf: GG(),
        mute: GG()
      }), ZG({
        evt: dw()
      })),
      Tn = ZG({
        shortcut: Kn
      }),
      hn = Wu,
      Sn = ZG({
        skus: oG(Zn)
      }),
      tn = ZG({
        entitlements: oG(Un)
      }),
      Rn = oG(Un).nullable(),
      Wn = ZG({
        use_interactive_pip: GG()
      }),
      Vn = ZG({
        locale: dw()
      }),
      Ln = ZG({
        enabled: GG()
      }),
      pn = ZG({
        permissions: wG().or(dw())
      }),
      vn = nu(ZG({
        opened: GG().or(EG())
      }).default({
        opened: null
      })),
      Yn = ZG({
        iosKeyboardResizesView: zG(GG())
      }),
      an = Iu.extend({
        cmd: DG(Ou),
        evt: EG()
      });

    function fn(ss) {
      let {
        cmd: ws,
        data: Gs
      } = ss;
      switch (ws) {
        case Ou.AUTHORIZE:
          return yn.parse(Gs);
        case Ou.CAPTURE_SHORTCUT:
          return Tn.parse(Gs);
        case Ou.ENCOURAGE_HW_ACCELERATION:
          return Ln.parse(Gs);
        case Ou.GET_CHANNEL:
          return On.parse(Gs);
        case Ou.GET_CHANNELS:
          return In.parse(Gs);
        case Ou.GET_CHANNEL_PERMISSIONS:
          return pn.parse(Gs);
        case Ou.GET_GUILD:
          return zn.parse(Gs);
        case Ou.GET_GUILDS:
          return Fn.parse(Gs);
        case Ou.GET_PLATFORM_BEHAVIORS:
          return Yn.parse(Gs);
        case Ou.GET_CHANNEL:
          return On.parse(Gs);
        case Ou.SELECT_TEXT_CHANNEL:
          return Bn.parse(Gs);
        case Ou.SELECT_VOICE_CHANNEL:
          return en.parse(Gs);
        case Ou.SET_ACTIVITY:
          return hn.parse(Gs);
        case Ou.GET_SKUS_EMBEDDED:
          return Sn.parse(Gs);
        case Ou.GET_ENTITLEMENTS_EMBEDDED:
          return tn.parse(Gs);
        case Ou.SET_CONFIG:
          return Wn.parse(Gs);
        case Ou.START_PURCHASE:
          return Rn.parse(Gs);
        case Ou.SUBSCRIBE:
        case Ou.UNSUBSCRIBE:
          return Hn.parse(Gs);
        case Ou.USER_SETTINGS_GET_LOCALE:
          return Vn.parse(Gs);
        case Ou.OPEN_EXTERNAL_LINK:
          return vn.parse(Gs);
        case Ou.SET_ORIENTATION_LOCK_STATE:
        case Ou.SET_CERTIFIED_DEVICES:
        case Ou.SEND_ANALYTICS_EVENT:
        case Ou.OPEN_INVITE_DIALOG:
        case Ou.CAPTURE_LOG:
        case Ou.GET_SKUS:
        case Ou.GET_ENTITLEMENTS:
          return Dn.parse(Gs);
        case Ou.AUTHENTICATE:
        case Ou.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case Ou.GET_QUEST:
        case Ou.GET_QUEST_ENROLLMENT_STATUS:
        case Ou.GET_RELATIONSHIPS:
        case Ou.GET_USER:
        case Ou.INITIATE_IMAGE_UPLOAD:
        case Ou.INVITE_USER_EMBEDDED:
        case Ou.OPEN_SHARE_MOMENT_DIALOG:
        case Ou.QUEST_START_TIMER:
        case Ou.REQUEST_PROXY_TICKET_REFRESH:
        case Ou.SHARE_INTERACTION:
        case Ou.SHARE_LINK:
          const {
            response: ss
          } = Fu[ws];
          return ss.parse(Gs);
        default:
          ! function(ss, ws) {
            throw ws
          }(0, new Error(`Unrecognized command ${ws}`))
      }
    }
    ZG({
      frame_id: dw(),
      platform: DG(wu).optional().nullable()
    }), ZG({
      v: gG(1),
      encoding: gG("json").optional(),
      client_id: dw(),
      frame_id: dw()
    });
    const Nn = ZG({
        code: iw(),
        message: dw().optional()
      }),
      Xn = ZG({
        evt: dw().nullable(),
        nonce: dw().nullable(),
        data: KG().nullable(),
        cmd: dw()
      }).passthrough();

    function An(ss) {
      const ws = Xn.parse(ss);
      return null != ws.evt ? ws.evt === kn ? Cn.parse(ws) : function(ss) {
        const ws = ss.evt;
        if (!(ws in Qn)) throw new Error(`Unrecognized event type ${ss.evt}`);
        return rn[ws].payload.parse(ss)
      }(gn.parse(ws)) : function(ss) {
        return Object.assign(Object.assign({}, ss), {
          data: fn(ss)
        })
      }(an.passthrough().parse(ws))
    }

    function dn(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const ns = Iu.extend({
        cmd: gG(ws),
        data: Gs
      });
      return async Gs => {
        const cs = await ss({
          cmd: ws,
          args: Gs,
          transfer: us(Gs)
        });
        return ns.parse(cs).data
      }
    }

    function sc(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const Gs = Fu[ss].response,
        us = Iu.extend({
          cmd: gG(ss),
          data: Gs
        });
      return Gs => async ns => {
        const cs = await Gs({
          cmd: ss,
          args: ns,
          transfer: ws(ns)
        });
        return us.parse(cs).data
      }
    }
    const wc = ss => dn(ss, Ou.AUTHORIZE, yn),
      Gc = ss => dn(ss, Ou.CAPTURE_LOG, Dn),
      uc = ss => dn(ss, Ou.ENCOURAGE_HW_ACCELERATION, Ln),
      nc = ss => dn(ss, Ou.GET_CHANNEL, On),
      cc = ss => dn(ss, Ou.GET_ENTITLEMENTS_EMBEDDED, tn),
      Ec = ss => dn(ss, Ou.GET_SKUS_EMBEDDED, Sn),
      Jc = ss => dn(ss, Ou.GET_CHANNEL_PERMISSIONS, pn),
      Kc = ss => dn(ss, Ou.GET_PLATFORM_BEHAVIORS, Yn),
      jc = ss => dn(ss, Ou.OPEN_EXTERNAL_LINK, vn),
      bc = ss => dn(ss, Ou.OPEN_INVITE_DIALOG, Dn);
    Wu.IU({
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
      type: Wu.shape.type.optional(),
      instance: Wu.shape.instance.optional()
    }).nullable();
    const oc = ss => dn(ss, Ou.SET_ACTIVITY, hn),
      Zc = ss => dn(ss, Ou.SET_CONFIG, Wn);
    const Uc = ss => ({
        lock_state: ss.lock_state,
        picture_in_picture_lock_state: ss.picture_in_picture_lock_state
      }),
      Pc = ss => function(ss) {
        let {
          sendCommand: ws,
          cmd: Gs,
          response: us,
          fallbackTransform: ns,
          transferTransform: cs = () => {}
        } = ss;
        const Es = Iu.extend({
          cmd: gG(Gs),
          data: us
        });
        return async ss => {
          try {
            const us = await ws({
              cmd: Gs,
              args: ss,
              transfer: cs(ss)
            });
            return Es.parse(us).data
          } catch (us) {
            if (us.code === iG.INVALID_PAYLOAD) {
              const us = ns(ss),
                Ks = await ws({
                  cmd: Gs,
                  args: us,
                  transfer: cs(us)
                });
              return Es.parse(Ks).data
            }
            throw us
          }
        }
      }({
        sendCommand: ss,
        cmd: Ou.SET_ORIENTATION_LOCK_STATE,
        response: Dn,
        fallbackTransform: Uc
      }),
      xc = ss => dn(ss, Ou.START_PURCHASE, Rn),
      qc = ss => dn(ss, Ou.USER_SETTINGS_GET_LOCALE, Vn),
      kc = sc(ru.AUTHENTICATE),
      Qc = sc(ru.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      Mc = sc(ru.GET_QUEST),
      lc = sc(ru.GET_QUEST_ENROLLMENT_STATUS),
      Cc = sc(ru.GET_RELATIONSHIPS),
      mc = sc(ru.GET_USER),
      gc = sc(ru.INITIATE_IMAGE_UPLOAD),
      rc = sc(ru.INVITE_USER_EMBEDDED),
      Dc = sc(ru.OPEN_SHARE_MOMENT_DIALOG),
      yc = sc(ru.QUEST_START_TIMER),
      Fc = sc(ru.REQUEST_PROXY_TICKET_REFRESH),
      zc = sc(ru.SHARE_INTERACTION),
      Oc = sc(ru.SHARE_LINK);
    class Ic extends Error {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(ws), this.code = ss, this.message = ws, this.name = "Discord SDK Error"
      }
    }
    const ec = ["log", "warn", "debug", "info", "error"];
    var Bc = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let Hc;
    const Tc = new Uint8Array(16);
    const hc = [];
    for (let rE = 0; rE < 256; ++rE) hc.push((rE + 256).toString(16).slice(1));

    function Sc(ss, ws, Gs) {
      if (Bc.randomUUID && !ws && !ss) return Bc.randomUUID();
      const us = (ss = ss || {}).random ?? ss.rng?.() ?? function() {
        if (!Hc) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          Hc = crypto.getRandomValues.bind(crypto)
        }
        return Hc(Tc)
      }();
      if (us.length < 16) throw new Error("Random bytes length must be >= 16");
      return us[6] = 15 & us[6] | 64, us[8] = 63 & us[8] | 128,
        function(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (hc[ss[ws + 0]] + hc[ss[ws + 1]] + hc[ss[ws + 2]] + hc[ss[ws + 3]] + "-" + hc[ss[ws + 4]] + hc[ss[ws + 5]] + "-" + hc[ss[ws + 6]] + hc[ss[ws + 7]] + "-" + hc[ss[ws + 8]] + hc[ss[ws + 9]] + "-" + hc[ss[ws + 10]] + hc[ss[ws + 11]] + hc[ss[ws + 12]] + hc[ss[ws + 13]] + hc[ss[ws + 14]] + hc[ss[ws + 15]]).toLowerCase()
        }(us)
    }
    var tc;
    ! function(ss) {
      ss[ss.HANDSHAKE = 0] = "HANDSHAKE", ss[ss.FRAME = 1] = "FRAME", ss[ss.CLOSE = 2] = "CLOSE", ss[ss.HELLO = 3] = "HELLO"
    }(tc || (tc = {}));
    const Rc = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class Wc {
      getTransfer(ss) {
        var ws;
        switch (ss.cmd) {
          case Ou.SUBSCRIBE:
          case Ou.UNSUBSCRIBE:
            return;
          default:
            return null !== (ws = ss.transfer) && void 0 !== ws ? ws : void 0
        }
      }
      constructor(ss, ws) {
        var Gs;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new Us, this.pendingCommands = new Map, this.sendCommand = ss => {
            var ws;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const Gs = Sc();
            null === (ws = this.source) || void 0 === ws || ws.postMessage([tc.FRAME, Object.assign(Object.assign({}, ss), {
              nonce: Gs
            })], this.sourceOrigin, this.getTransfer(ss));
            return new Promise(((ss, ws) => {
              this.pendingCommands.set(Gs, {
                resolve: ss,
                reject: ws
              })
            }))
          }, this.commands = (Gs = this.sendCommand, {
            authorize: wc(Gs),
            captureLog: Gc(Gs),
            encourageHardwareAcceleration: uc(Gs),
            getChannel: nc(Gs),
            getChannelPermissions: Jc(Gs),
            getEntitlements: cc(Gs),
            getPlatformBehaviors: Kc(Gs),
            getSkus: Ec(Gs),
            openExternalLink: jc(Gs),
            openInviteDialog: bc(Gs),
            setActivity: oc(Gs),
            setConfig: Zc(Gs),
            setOrientationLockState: Pc(Gs),
            startPurchase: xc(Gs),
            userSettingsGetLocale: qc(Gs),
            getInstanceConnectedParticipants: Qc(Gs),
            authenticate: kc(Gs),
            getActivityInstanceConnectedParticipants: Qc(Gs),
            getQuest: Mc(Gs),
            getQuestEnrollmentStatus: lc(Gs),
            getRelationships: Cc(Gs),
            getUser: mc(Gs),
            initiateImageUpload: gc(Gs),
            inviteUserEmbedded: rc(Gs),
            openShareMomentDialog: Dc(Gs),
            questStartTimer: yc(Gs),
            requestProxyTicketRefresh: Fc(Gs),
            shareInteraction: zc(Gs),
            shareLink: Oc(Gs)
          }), this.handleMessage = ss => {
            if (!Rc.has(ss.origin)) return;
            const ws = ss.data;
            if (!Array.isArray(ws)) return;
            const [Gs, us] = ws;
            switch (Gs) {
              case tc.HELLO:
                return;
              case tc.CLOSE:
                return this.handleClose(us);
              case tc.HANDSHAKE:
                return this.handleHandshake();
              case tc.FRAME:
                return this.handleFrame(us);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = ss, this.configuration = null !== ws && void 0 !== ws ? ws : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = wu.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const us = new URLSearchParams(this._getSearch()),
          ns = us.get("frame_id");
        if (!ns) throw new Error("frame_id query param is not defined");
        this.frameId = ns;
        const cs = us.get("instance_id");
        if (!cs) throw new Error("instance_id query param is not defined");
        this.instanceId = cs;
        const Es = us.get("platform");
        if (!Es) throw new Error("platform query param is not defined");
        if (Es !== wu.DESKTOP && Es !== wu.MOBILE) throw new Error(`Invalid query param "platform" of "${Es}". Valid values are "${wu.DESKTOP}" or "${wu.MOBILE}"`);
        this.platform = Es, this.customId = us.get("custom_id"), this.referrerId = us.get("referrer_id"), this.guildId = us.get("guild_id"), this.channelId = us.get("channel_id"), this.locationId = us.get("location_id"), this.mobileAppVersion = us.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var ss;
          return [null !== (ss = window.parent.opener) && void 0 !== ss ? ss : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(ss, ws) {
        var Gs;
        window.removeEventListener("message", this.handleMessage);
        const us = Sc();
        null === (Gs = this.source) || void 0 === Gs || Gs.postMessage([tc.CLOSE, {
          code: ss,
          message: ws,
          nonce: us
        }], this.sourceOrigin)
      }
      async subscribe(ss, ws) {
        for (var Gs = arguments.length, us = new Array(Gs > 2 ? Gs - 2 : 0), ns = 2; ns < Gs; ns++) us[ns - 2] = arguments[ns];
        const [cs] = us, Es = this.eventBus.listenerCount(ss), Ks = this.eventBus.on(ss, ws);
        return Object.values(Qn).includes(ss) && ss !== Qn.READY && 0 === Es && await this.sendCommand({
          cmd: Ou.SUBSCRIBE,
          args: cs,
          evt: ss
        }), Ks
      }
      async unsubscribe(ss, ws) {
        for (var Gs = arguments.length, us = new Array(Gs > 2 ? Gs - 2 : 0), ns = 2; ns < Gs; ns++) us[ns - 2] = arguments[ns];
        const [cs] = us;
        return ss !== Qn.READY && 1 === this.eventBus.listenerCount(ss) && await this.sendCommand({
          cmd: Ou.UNSUBSCRIBE,
          evt: ss,
          args: cs
        }), this.eventBus.off(ss, ws)
      }
      async ready() {
        this.isReady || await new Promise((ss => {
          this.eventBus.once(Qn.READY, ss)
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
        const ws = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          Gs = this.parseMajorMobileVersion();
        (this.platform === wu.DESKTOP || Gs >= 250) && (ws.sdk_version = this.sdkVersion), null === (ss = this.source) || void 0 === ss || ss.postMessage([tc.HANDSHAKE, ws], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(Qn.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const ss = (ss, ws) => {
          this.commands.captureLog({
            level: ss,
            message: ws
          })
        };
        ec.forEach((ws => {
          ! function(ss, ws, Gs) {
            const us = ss[ws],
              ns = ss;
            us && (ss[ws] = function() {
              const ss = [].slice.call(arguments),
                cs = "" + ss.join(" ");
              Gs(ws, cs), us.apply(ns, ss)
            })
          }(console, ws, ss)
        }))
      }
      handleClose(ss) {
        Nn.parse(ss)
      }
      handleHandshake() {}
      handleFrame(ss) {
        var ws, Gs;
        let us;
        try {
          us = An(ss)
        } catch (ns) {
          return console.error("Failed to parse", ss), void console.error(ns)
        }
        if ("DISPATCH" === us.cmd) this.eventBus.emit(us.evt, us.data);
        else {
          if (us.evt === kn) {
            if (null != us.nonce) return null === (ws = this.pendingCommands.get(us.nonce)) || void 0 === ws || ws.reject(us.data), void this.pendingCommands.delete(us.nonce);
            this.eventBus.emit("error", new Ic(us.data.code, us.data.message))
          }
          if (null == us.nonce) return void console.error("Missing nonce", ss);
          null === (Gs = this.pendingCommands.get(us.nonce)) || void 0 === Gs || Gs.resolve(us), this.pendingCommands.delete(us.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var Vc, Lc = 1e9,
      pc = !0,
      vc = "[DecimalError] ",
      Yc = vc + "Invalid argument: ",
      ac = vc + "Exponent out of range: ",
      fc = Math.floor,
      Nc = Math.pow,
      Xc = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      Ac = 1e7,
      dc = 9007199254740991,
      ic = fc(1286742750677284.5),
      sE = {};

    function wE(ss, ws) {
      var Gs, us, ns, cs, Es, Ks, bs, os, Zs = ss.constructor,
        Us = Zs.precision;
      if (!ss.s || !ws.s) return ws.s || (ws = new Zs(ss)), pc ? oE(ws, Us) : ws;
      if (bs = ss.d, os = ws.d, Es = ss.e, ns = ws.e, bs = bs.slice(), cs = Es - ns) {
        for (cs < 0 ? (us = bs, cs = -cs, Ks = os.length) : (us = os, ns = Es, Ks = bs.length), cs > (Ks = (Es = Math.ceil(Us / 7)) > Ks ? Es + 1 : Ks + 1) && (cs = Ks, us.length = 1), us.reverse(); cs--;) us.push(0);
        us.reverse()
      }
      for ((Ks = bs.length) - (cs = os.length) < 0 && (cs = Ks, us = os, os = bs, bs = us), Gs = 0; cs;) Gs = (bs[--cs] = bs[cs] + os[cs] + Gs) / Ac | 0, bs[cs] %= Ac;
      for (Gs && (bs.unshift(Gs), ++ns), Ks = bs.length; 0 == bs[--Ks];) bs.pop();
      return ws.d = bs, ws.e = ns, pc ? oE(ws, Us) : ws
    }

    function GE(ss, ws, Gs) {
      if (ss !== ~~ss || ss < ws || ss > Gs) throw Error(Yc + ss)
    }

    function uE(ss) {
      var ws, Gs, us, ns = ss.length - 1,
        cs = "",
        Es = ss[0];
      if (ns > 0) {
        for (cs += Es, ws = 1; ws < ns; ws++)(Gs = 7 - (us = ss[ws] + "").length) && (cs += KE(Gs)), cs += us;
        (Gs = 7 - (us = (Es = ss[ws]) + "").length) && (cs += KE(Gs))
      } else if (0 === Es) return "0";
      for (; Es % 10 === 0;) Es /= 10;
      return cs + Es
    }
    sE.absoluteValue = sE.abs = function() {
      var ss = new this.constructor(this);
      return ss.s && (ss.s = 1), ss
    }, sE.comparedTo = sE.cmp = function(ss) {
      var ws, Gs, us, ns, cs = this;
      if (ss = new cs.constructor(ss), cs.s !== ss.s) return cs.s || -ss.s;
      if (cs.e !== ss.e) return cs.e > ss.e ^ cs.s < 0 ? 1 : -1;
      for (ws = 0, Gs = (us = cs.d.length) < (ns = ss.d.length) ? us : ns; ws < Gs; ++ws)
        if (cs.d[ws] !== ss.d[ws]) return cs.d[ws] > ss.d[ws] ^ cs.s < 0 ? 1 : -1;
      return us === ns ? 0 : us > ns ^ cs.s < 0 ? 1 : -1
    }, sE.decimalPlaces = sE.dp = function() {
      var ss = this,
        ws = ss.d.length - 1,
        Gs = 7 * (ws - ss.e);
      if (ws = ss.d[ws])
        for (; ws % 10 == 0; ws /= 10) Gs--;
      return Gs < 0 ? 0 : Gs
    }, sE.dividedBy = sE.div = function(ss) {
      return nE(this, new this.constructor(ss))
    }, sE.dividedToIntegerBy = sE.idiv = function(ss) {
      var ws = this.constructor;
      return oE(nE(this, new ws(ss), 0, 1), ws.precision)
    }, sE.equals = sE.eq = function(ss) {
      return !this.cmp(ss)
    }, sE.exponent = function() {
      return EE(this)
    }, sE.greaterThan = sE.gt = function(ss) {
      return this.cmp(ss) > 0
    }, sE.greaterThanOrEqualTo = sE.gte = function(ss) {
      return this.cmp(ss) >= 0
    }, sE.isInteger = sE.isint = function() {
      return this.e > this.d.length - 2
    }, sE.isNegative = sE.isneg = function() {
      return this.s < 0
    }, sE.isPositive = sE.ispos = function() {
      return this.s > 0
    }, sE.isZero = function() {
      return 0 === this.s
    }, sE.lessThan = sE.lt = function(ss) {
      return this.cmp(ss) < 0
    }, sE.lessThanOrEqualTo = sE.lte = function(ss) {
      return this.cmp(ss) < 1
    }, sE.logarithm = sE.log = function(ss) {
      var ws, Gs = this,
        us = Gs.constructor,
        ns = us.precision,
        cs = ns + 5;
      if (void 0 === ss) ss = new us(10);
      else if ((ss = new us(ss)).s < 1 || ss.eq(Vc)) throw Error(vc + "NaN");
      if (Gs.s < 1) throw Error(vc + (Gs.s ? "NaN" : "-Infinity"));
      return Gs.eq(Vc) ? new us(0) : (pc = !1, ws = nE(jE(Gs, cs), jE(ss, cs), cs), pc = !0, oE(ws, ns))
    }, sE.minus = sE.sub = function(ss) {
      var ws = this;
      return ss = new ws.constructor(ss), ws.s == ss.s ? ZE(ws, ss) : wE(ws, (ss.s = -ss.s, ss))
    }, sE.modulo = sE.mod = function(ss) {
      var ws, Gs = this,
        us = Gs.constructor,
        ns = us.precision;
      if (!(ss = new us(ss)).s) throw Error(vc + "NaN");
      return Gs.s ? (pc = !1, ws = nE(Gs, ss, 0, 1).times(ss), pc = !0, Gs.minus(ws)) : oE(new us(Gs), ns)
    }, sE.naturalExponential = sE.exp = function() {
      return cE(this)
    }, sE.naturalLogarithm = sE.ln = function() {
      return jE(this)
    }, sE.negated = sE.neg = function() {
      var ss = new this.constructor(this);
      return ss.s = -ss.s || 0, ss
    }, sE.plus = sE.add = function(ss) {
      var ws = this;
      return ss = new ws.constructor(ss), ws.s == ss.s ? wE(ws, ss) : ZE(ws, (ss.s = -ss.s, ss))
    }, sE.precision = sE.sd = function(ss) {
      var ws, Gs, us, ns = this;
      if (void 0 !== ss && ss !== !!ss && 1 !== ss && 0 !== ss) throw Error(Yc + ss);
      if (ws = EE(ns) + 1, Gs = 7 * (us = ns.d.length - 1) + 1, us = ns.d[us]) {
        for (; us % 10 == 0; us /= 10) Gs--;
        for (us = ns.d[0]; us >= 10; us /= 10) Gs++
      }
      return ss && ws > Gs ? ws : Gs
    }, sE.squareRoot = sE.sqrt = function() {
      var ss, ws, Gs, us, ns, cs, Es, Ks = this,
        bs = Ks.constructor;
      if (Ks.s < 1) {
        if (!Ks.s) return new bs(0);
        throw Error(vc + "NaN")
      }
      for (ss = EE(Ks), pc = !1, 0 == (ns = Math.sqrt(+Ks)) || ns == 1 / 0 ? (((ws = uE(Ks.d)).length + ss) % 2 == 0 && (ws += "0"), ns = Math.sqrt(ws), ss = fc((ss + 1) / 2) - (ss < 0 || ss % 2), us = new bs(ws = ns == 1 / 0 ? "5e" + ss : (ws = ns.toExponential()).slice(0, ws.indexOf("e") + 1) + ss)) : us = new bs(ns.toString()), ns = Es = (Gs = bs.precision) + 3;;)
        if (us = (cs = us).plus(nE(Ks, cs, Es + 2)).times(.5), uE(cs.d).slice(0, Es) === (ws = uE(us.d)).slice(0, Es)) {
          if (ws = ws.slice(Es - 3, Es + 1), ns == Es && "4999" == ws) {
            if (oE(cs, Gs + 1, 0), cs.times(cs).eq(Ks)) {
              us = cs;
              break
            }
          } else if ("9999" != ws) break;
          Es += 4
        } return pc = !0, oE(us, Gs)
    }, sE.times = sE.mul = function(ss) {
      var ws, Gs, us, ns, cs, Es, Ks, bs, os, Zs = this,
        Us = Zs.constructor,
        Ps = Zs.d,
        xs = (ss = new Us(ss)).d;
      if (!Zs.s || !ss.s) return new Us(0);
      for (ss.s *= Zs.s, Gs = Zs.e + ss.e, (bs = Ps.length) < (os = xs.length) && (cs = Ps, Ps = xs, xs = cs, Es = bs, bs = os, os = Es), cs = [], us = Es = bs + os; us--;) cs.push(0);
      for (us = os; --us >= 0;) {
        for (ws = 0, ns = bs + us; ns > us;) Ks = cs[ns] + xs[us] * Ps[ns - us - 1] + ws, cs[ns--] = Ks % Ac | 0, ws = Ks / Ac | 0;
        cs[ns] = (cs[ns] + ws) % Ac | 0
      }
      for (; !cs[--Es];) cs.pop();
      return ws ? ++Gs : cs.shift(), ss.d = cs, ss.e = Gs, pc ? oE(ss, Us.precision) : ss
    }, sE.toDecimalPlaces = sE.todp = function(ss, ws) {
      var Gs = this,
        us = Gs.constructor;
      return Gs = new us(Gs), void 0 === ss ? Gs : (GE(ss, 0, Lc), void 0 === ws ? ws = us.rounding : GE(ws, 0, 8), oE(Gs, ss + EE(Gs) + 1, ws))
    }, sE.toExponential = function(ss, ws) {
      var Gs, us = this,
        ns = us.constructor;
      return void 0 === ss ? Gs = UE(us, !0) : (GE(ss, 0, Lc), void 0 === ws ? ws = ns.rounding : GE(ws, 0, 8), Gs = UE(us = oE(new ns(us), ss + 1, ws), !0, ss + 1)), Gs
    }, sE.toFixed = function(ss, ws) {
      var Gs, us, ns = this,
        cs = ns.constructor;
      return void 0 === ss ? UE(ns) : (GE(ss, 0, Lc), void 0 === ws ? ws = cs.rounding : GE(ws, 0, 8), Gs = UE((us = oE(new cs(ns), ss + EE(ns) + 1, ws)).abs(), !1, ss + EE(us) + 1), ns.isneg() && !ns.isZero() ? "-" + Gs : Gs)
    }, sE.toInteger = sE.toint = function() {
      var ss = this,
        ws = ss.constructor;
      return oE(new ws(ss), EE(ss) + 1, ws.rounding)
    }, sE.toNumber = function() {
      return +this
    }, sE.toPower = sE.pow = function(ss) {
      var ws, Gs, us, ns, cs, Es, Ks = this,
        bs = Ks.constructor,
        os = +(ss = new bs(ss));
      if (!ss.s) return new bs(Vc);
      if (!(Ks = new bs(Ks)).s) {
        if (ss.s < 1) throw Error(vc + "Infinity");
        return Ks
      }
      if (Ks.eq(Vc)) return Ks;
      if (us = bs.precision, ss.eq(Vc)) return oE(Ks, us);
      if (Es = (ws = ss.e) >= (Gs = ss.d.length - 1), cs = Ks.s, Es) {
        if ((Gs = os < 0 ? -os : os) <= dc) {
          for (ns = new bs(Vc), ws = Math.ceil(us / 7 + 4), pc = !1; Gs % 2 && PE((ns = ns.times(Ks)).d, ws), 0 !== (Gs = fc(Gs / 2));) PE((Ks = Ks.times(Ks)).d, ws);
          return pc = !0, ss.s < 0 ? new bs(Vc).div(ns) : oE(ns, us)
        }
      } else if (cs < 0) throw Error(vc + "NaN");
      return cs = cs < 0 && 1 & ss.d[Math.max(ws, Gs)] ? -1 : 1, Ks.s = 1, pc = !1, ns = ss.times(jE(Ks, us + 12)), pc = !0, (ns = cE(ns)).s = cs, ns
    }, sE.toPrecision = function(ss, ws) {
      var Gs, us, ns = this,
        cs = ns.constructor;
      return void 0 === ss ? us = UE(ns, (Gs = EE(ns)) <= cs.toExpNeg || Gs >= cs.toExpPos) : (GE(ss, 1, Lc), void 0 === ws ? ws = cs.rounding : GE(ws, 0, 8), us = UE(ns = oE(new cs(ns), ss, ws), ss <= (Gs = EE(ns)) || Gs <= cs.toExpNeg, ss)), us
    }, sE.toSignificantDigits = sE.tosd = function(ss, ws) {
      var Gs = this.constructor;
      return void 0 === ss ? (ss = Gs.precision, ws = Gs.rounding) : (GE(ss, 1, Lc), void 0 === ws ? ws = Gs.rounding : GE(ws, 0, 8)), oE(new Gs(this), ss, ws)
    }, sE.toString = sE.valueOf = sE.val = sE.toJSON = sE[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var ss = this,
        ws = EE(ss),
        Gs = ss.constructor;
      return UE(ss, ws <= Gs.toExpNeg || ws >= Gs.toExpPos)
    };
    var nE = function() {
      function ss(ss, ws) {
        var Gs, us = 0,
          ns = ss.length;
        for (ss = ss.slice(); ns--;) Gs = ss[ns] * ws + us, ss[ns] = Gs % Ac | 0, us = Gs / Ac | 0;
        return us && ss.unshift(us), ss
      }

      function ws(ss, ws, Gs, us) {
        var ns, cs;
        if (Gs != us) cs = Gs > us ? 1 : -1;
        else
          for (ns = cs = 0; ns < Gs; ns++)
            if (ss[ns] != ws[ns]) {
              cs = ss[ns] > ws[ns] ? 1 : -1;
              break
            } return cs
      }

      function Gs(ss, ws, Gs) {
        for (var us = 0; Gs--;) ss[Gs] -= us, us = ss[Gs] < ws[Gs] ? 1 : 0, ss[Gs] = us * Ac + ss[Gs] - ws[Gs];
        for (; !ss[0] && ss.length > 1;) ss.shift()
      }
      return function(us, ns, cs, Es) {
        var Ks, bs, os, Zs, Us, Ps, xs, qs, ks, Qs, Ms, ls, Cs, ms, gs, rs, Ds, ys, Fs = us.constructor,
          zs = us.s == ns.s ? 1 : -1,
          Os = us.d,
          Is = ns.d;
        if (!us.s) return new Fs(us);
        if (!ns.s) throw Error(vc + "Division by zero");
        for (bs = us.e - ns.e, Ds = Is.length, gs = Os.length, qs = (xs = new Fs(zs)).d = [], os = 0; Is[os] == (Os[os] || 0);) ++os;
        if (Is[os] > (Os[os] || 0) && --bs, (ls = null == cs ? cs = Fs.precision : Es ? cs + (EE(us) - EE(ns)) + 1 : cs) < 0) return new Fs(0);
        if (ls = ls / 7 + 2 | 0, os = 0, 1 == Ds)
          for (Zs = 0, Is = Is[0], ls++;
            (os < gs || Zs) && ls--; os++) Cs = Zs * Ac + (Os[os] || 0), qs[os] = Cs / Is | 0, Zs = Cs % Is | 0;
        else {
          for ((Zs = Ac / (Is[0] + 1) | 0) > 1 && (Is = ss(Is, Zs), Os = ss(Os, Zs), Ds = Is.length, gs = Os.length), ms = Ds, Qs = (ks = Os.slice(0, Ds)).length; Qs < Ds;) ks[Qs++] = 0;
          (ys = Is.slice()).unshift(0), rs = Is[0], Is[1] >= Ac / 2 && ++rs;
          do {
            Zs = 0, (Ks = ws(Is, ks, Ds, Qs)) < 0 ? (Ms = ks[0], Ds != Qs && (Ms = Ms * Ac + (ks[1] || 0)), (Zs = Ms / rs | 0) > 1 ? (Zs >= Ac && (Zs = Ac - 1), 1 == (Ks = ws(Us = ss(Is, Zs), ks, Ps = Us.length, Qs = ks.length)) && (Zs--, Gs(Us, Ds < Ps ? ys : Is, Ps))) : (0 == Zs && (Ks = Zs = 1), Us = Is.slice()), (Ps = Us.length) < Qs && Us.unshift(0), Gs(ks, Us, Qs), -1 == Ks && (Ks = ws(Is, ks, Ds, Qs = ks.length)) < 1 && (Zs++, Gs(ks, Ds < Qs ? ys : Is, Qs)), Qs = ks.length) : 0 === Ks && (Zs++, ks = [0]), qs[os++] = Zs, Ks && ks[0] ? ks[Qs++] = Os[ms] || 0 : (ks = [Os[ms]], Qs = 1)
          } while ((ms++ < gs || void 0 !== ks[0]) && ls--)
        }
        return qs[0] || qs.shift(), xs.e = bs, oE(xs, Es ? cs + EE(xs) + 1 : cs)
      }
    }();

    function cE(ss, ws) {
      var Gs, us, ns, cs, Es, Ks = 0,
        bs = 0,
        os = ss.constructor,
        Zs = os.precision;
      if (EE(ss) > 16) throw Error(ac + EE(ss));
      if (!ss.s) return new os(Vc);
      for (null == ws ? (pc = !1, Es = Zs) : Es = ws, cs = new os(.03125); ss.abs().gte(.1);) ss = ss.times(cs), bs += 5;
      for (Es += Math.log(Nc(2, bs)) / Math.LN10 * 2 + 5 | 0, Gs = us = ns = new os(Vc), os.precision = Es;;) {
        if (us = oE(us.times(ss), Es), Gs = Gs.times(++Ks), uE((cs = ns.plus(nE(us, Gs, Es))).d).slice(0, Es) === uE(ns.d).slice(0, Es)) {
          for (; bs--;) ns = oE(ns.times(ns), Es);
          return os.precision = Zs, null == ws ? (pc = !0, oE(ns, Zs)) : ns
        }
        ns = cs
      }
    }

    function EE(ss) {
      for (var ws = 7 * ss.e, Gs = ss.d[0]; Gs >= 10; Gs /= 10) ws++;
      return ws
    }

    function JE(ss, ws, Gs) {
      if (ws > ss.LN10.sd()) throw pc = !0, Gs && (ss.precision = Gs), Error(vc + "LN10 precision limit exceeded");
      return oE(new ss(ss.LN10), ws)
    }

    function KE(ss) {
      for (var ws = ""; ss--;) ws += "0";
      return ws
    }

    function jE(ss, ws) {
      var Gs, us, ns, cs, Es, Ks, bs, os, Zs, Us = 1,
        Ps = ss,
        xs = Ps.d,
        qs = Ps.constructor,
        ks = qs.precision;
      if (Ps.s < 1) throw Error(vc + (Ps.s ? "NaN" : "-Infinity"));
      if (Ps.eq(Vc)) return new qs(0);
      if (null == ws ? (pc = !1, os = ks) : os = ws, Ps.eq(10)) return null == ws && (pc = !0), JE(qs, os);
      if (os += 10, qs.precision = os, us = (Gs = uE(xs)).charAt(0), cs = EE(Ps), !(Math.abs(cs) < 15e14)) return bs = JE(qs, os + 2, ks).times(cs + ""), Ps = jE(new qs(us + "." + Gs.slice(1)), os - 10).plus(bs), qs.precision = ks, null == ws ? (pc = !0, oE(Ps, ks)) : Ps;
      for (; us < 7 && 1 != us || 1 == us && Gs.charAt(1) > 3;) us = (Gs = uE((Ps = Ps.times(ss)).d)).charAt(0), Us++;
      for (cs = EE(Ps), us > 1 ? (Ps = new qs("0." + Gs), cs++) : Ps = new qs(us + "." + Gs.slice(1)), Ks = Es = Ps = nE(Ps.minus(Vc), Ps.plus(Vc), os), Zs = oE(Ps.times(Ps), os), ns = 3;;) {
        if (Es = oE(Es.times(Zs), os), uE((bs = Ks.plus(nE(Es, new qs(ns), os))).d).slice(0, os) === uE(Ks.d).slice(0, os)) return Ks = Ks.times(2), 0 !== cs && (Ks = Ks.plus(JE(qs, os + 2, ks).times(cs + ""))), Ks = nE(Ks, new qs(Us), os), qs.precision = ks, null == ws ? (pc = !0, oE(Ks, ks)) : Ks;
        Ks = bs, ns += 2
      }
    }

    function bE(ss, ws) {
      var Gs, us, ns;
      for ((Gs = ws.indexOf(".")) > -1 && (ws = ws.replace(".", "")), (us = ws.search(/e/i)) > 0 ? (Gs < 0 && (Gs = us), Gs += +ws.slice(us + 1), ws = ws.substring(0, us)) : Gs < 0 && (Gs = ws.length), us = 0; 48 === ws.charCodeAt(us);) ++us;
      for (ns = ws.length; 48 === ws.charCodeAt(ns - 1);) --ns;
      if (ws = ws.slice(us, ns)) {
        if (ns -= us, Gs = Gs - us - 1, ss.e = fc(Gs / 7), ss.d = [], us = (Gs + 1) % 7, Gs < 0 && (us += 7), us < ns) {
          for (us && ss.d.push(+ws.slice(0, us)), ns -= 7; us < ns;) ss.d.push(+ws.slice(us, us += 7));
          us = 7 - (ws = ws.slice(us)).length
        } else us -= ns;
        for (; us--;) ws += "0";
        if (ss.d.push(+ws), pc && (ss.e > ic || ss.e < -ic)) throw Error(ac + Gs)
      } else ss.s = 0, ss.e = 0, ss.d = [0];
      return ss
    }

    function oE(ss, ws, Gs) {
      var us, ns, cs, Es, Ks, bs, os, Zs, Us = ss.d;
      for (Es = 1, cs = Us[0]; cs >= 10; cs /= 10) Es++;
      if ((us = ws - Es) < 0) us += 7, ns = ws, os = Us[Zs = 0];
      else {
        if ((Zs = Math.ceil((us + 1) / 7)) >= (cs = Us.length)) return ss;
        for (os = cs = Us[Zs], Es = 1; cs >= 10; cs /= 10) Es++;
        ns = (us %= 7) - 7 + Es
      }
      if (void 0 !== Gs && (Ks = os / (cs = Nc(10, Es - ns - 1)) % 10 | 0, bs = ws < 0 || void 0 !== Us[Zs + 1] || os % cs, bs = Gs < 4 ? (Ks || bs) && (0 == Gs || Gs == (ss.s < 0 ? 3 : 2)) : Ks > 5 || 5 == Ks && (4 == Gs || bs || 6 == Gs && (us > 0 ? ns > 0 ? os / Nc(10, Es - ns) : 0 : Us[Zs - 1]) % 10 & 1 || Gs == (ss.s < 0 ? 8 : 7))), ws < 1 || !Us[0]) return bs ? (cs = EE(ss), Us.length = 1, ws = ws - cs - 1, Us[0] = Nc(10, (7 - ws % 7) % 7), ss.e = fc(-ws / 7) || 0) : (Us.length = 1, Us[0] = ss.e = ss.s = 0), ss;
      if (0 == us ? (Us.length = Zs, cs = 1, Zs--) : (Us.length = Zs + 1, cs = Nc(10, 7 - us), Us[Zs] = ns > 0 ? (os / Nc(10, Es - ns) % Nc(10, ns) | 0) * cs : 0), bs)
        for (;;) {
          if (0 == Zs) {
            (Us[0] += cs) == Ac && (Us[0] = 1, ++ss.e);
            break
          }
          if (Us[Zs] += cs, Us[Zs] != Ac) break;
          Us[Zs--] = 0, cs = 1
        }
      for (us = Us.length; 0 === Us[--us];) Us.pop();
      if (pc && (ss.e > ic || ss.e < -ic)) throw Error(ac + EE(ss));
      return ss
    }

    function ZE(ss, ws) {
      var Gs, us, ns, cs, Es, Ks, bs, os, Zs, Us, Ps = ss.constructor,
        xs = Ps.precision;
      if (!ss.s || !ws.s) return ws.s ? ws.s = -ws.s : ws = new Ps(ss), pc ? oE(ws, xs) : ws;
      if (bs = ss.d, Us = ws.d, us = ws.e, os = ss.e, bs = bs.slice(), Es = os - us) {
        for ((Zs = Es < 0) ? (Gs = bs, Es = -Es, Ks = Us.length) : (Gs = Us, us = os, Ks = bs.length), Es > (ns = Math.max(Math.ceil(xs / 7), Ks) + 2) && (Es = ns, Gs.length = 1), Gs.reverse(), ns = Es; ns--;) Gs.push(0);
        Gs.reverse()
      } else {
        for ((Zs = (ns = bs.length) < (Ks = Us.length)) && (Ks = ns), ns = 0; ns < Ks; ns++)
          if (bs[ns] != Us[ns]) {
            Zs = bs[ns] < Us[ns];
            break
          } Es = 0
      }
      for (Zs && (Gs = bs, bs = Us, Us = Gs, ws.s = -ws.s), Ks = bs.length, ns = Us.length - Ks; ns > 0; --ns) bs[Ks++] = 0;
      for (ns = Us.length; ns > Es;) {
        if (bs[--ns] < Us[ns]) {
          for (cs = ns; cs && 0 === bs[--cs];) bs[cs] = Ac - 1;
          --bs[cs], bs[ns] += Ac
        }
        bs[ns] -= Us[ns]
      }
      for (; 0 === bs[--Ks];) bs.pop();
      for (; 0 === bs[0]; bs.shift()) --us;
      return bs[0] ? (ws.d = bs, ws.e = us, pc ? oE(ws, xs) : ws) : new Ps(0)
    }

    function UE(ss, ws, Gs) {
      var us, ns = EE(ss),
        cs = uE(ss.d),
        Es = cs.length;
      return ws ? (Gs && (us = Gs - Es) > 0 ? cs = cs.charAt(0) + "." + cs.slice(1) + KE(us) : Es > 1 && (cs = cs.charAt(0) + "." + cs.slice(1)), cs = cs + (ns < 0 ? "e" : "e+") + ns) : ns < 0 ? (cs = "0." + KE(-ns - 1) + cs, Gs && (us = Gs - Es) > 0 && (cs += KE(us))) : ns >= Es ? (cs += KE(ns + 1 - Es), Gs && (us = Gs - ns - 1) > 0 && (cs = cs + "." + KE(us))) : ((us = ns + 1) < Es && (cs = cs.slice(0, us) + "." + cs.slice(us)), Gs && (us = Gs - Es) > 0 && (ns + 1 === Es && (cs += "."), cs += KE(us))), ss.s < 0 ? "-" + cs : cs
    }

    function PE(ss, ws) {
      if (ss.length > ws) return ss.length = ws, !0
    }

    function xE(ss) {
      if (!ss || "object" !== typeof ss) throw Error(vc + "Object expected");
      var ws, Gs, us, ns = ["precision", 1, Lc, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (ws = 0; ws < ns.length; ws += 3)
        if (void 0 !== (us = ss[Gs = ns[ws]])) {
          if (!(fc(us) === us && us >= ns[ws + 1] && us <= ns[ws + 2])) throw Error(Yc + Gs + ": " + us);
          this[Gs] = us
        } if (void 0 !== (us = ss[Gs = "LN10"])) {
        if (us != Math.LN10) throw Error(Yc + Gs + ": " + us);
        this[Gs] = new this(us)
      }
      return this
    }
    var qE = function ss(ws) {
      var Gs, us, ns;

      function cs(ss) {
        var ws = this;
        if (!(ws instanceof cs)) return new cs(ss);
        if (ws.constructor = cs, ss instanceof cs) return ws.s = ss.s, ws.e = ss.e, void(ws.d = (ss = ss.d) ? ss.slice() : ss);
        if ("number" === typeof ss) {
          if (0 * ss !== 0) throw Error(Yc + ss);
          if (ss > 0) ws.s = 1;
          else {
            if (!(ss < 0)) return ws.s = 0, ws.e = 0, void(ws.d = [0]);
            ss = -ss, ws.s = -1
          }
          return ss === ~~ss && ss < 1e7 ? (ws.e = 0, void(ws.d = [ss])) : bE(ws, ss.toString())
        }
        if ("string" !== typeof ss) throw Error(Yc + ss);
        if (45 === ss.charCodeAt(0) ? (ss = ss.slice(1), ws.s = -1) : ws.s = 1, !Xc.test(ss)) throw Error(Yc + ss);
        bE(ws, ss)
      }
      if (cs.prototype = sE, cs.ROUND_UP = 0, cs.ROUND_DOWN = 1, cs.ROUND_CEIL = 2, cs.ROUND_FLOOR = 3, cs.ROUND_HALF_UP = 4, cs.ROUND_HALF_DOWN = 5, cs.ROUND_HALF_EVEN = 6, cs.ROUND_HALF_CEIL = 7, cs.ROUND_HALF_FLOOR = 8, cs.clone = ss, cs.config = cs.set = xE, void 0 === ws && (ws = {}), ws)
        for (ns = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], Gs = 0; Gs < ns.length;) ws.hasOwnProperty(us = ns[Gs++]) || (ws[us] = this[us]);
      return cs.config(ws), cs
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    Vc = new qE(1);
    var kE, QE = qE;
    ! function(ss) {
      ss.AED = "aed", ss.AFN = "afn", ss.ALL = "all", ss.AMD = "amd", ss.ANG = "ang", ss.AOA = "aoa", ss.ARS = "ars", ss.AUD = "aud", ss.AWG = "awg", ss.AZN = "azn", ss.BAM = "bam", ss.BBD = "bbd", ss.BDT = "bdt", ss.BGN = "bgn", ss.BHD = "bhd", ss.BIF = "bif", ss.BMD = "bmd", ss.BND = "bnd", ss.BOB = "bob", ss.BOV = "bov", ss.BRL = "brl", ss.BSD = "bsd", ss.BTN = "btn", ss.BWP = "bwp", ss.BYN = "byn", ss.BYR = "byr", ss.BZD = "bzd", ss.CAD = "cad", ss.CDF = "cdf", ss.CHE = "che", ss.CHF = "chf", ss.CHW = "chw", ss.CLF = "clf", ss.CLP = "clp", ss.CNY = "cny", ss.COP = "cop", ss.COU = "cou", ss.CRC = "crc", ss.CUC = "cuc", ss.CUP = "cup", ss.CVE = "cve", ss.CZK = "czk", ss.DJF = "djf", ss.DKK = "dkk", ss.DOP = "dop", ss.DZD = "dzd", ss.EGP = "egp", ss.ERN = "ern", ss.ETB = "etb", ss.EUR = "eur", ss.FJD = "fjd", ss.FKP = "fkp", ss.GBP = "gbp", ss.GEL = "gel", ss.GHS = "ghs", ss.GIP = "gip", ss.GMD = "gmd", ss.GNF = "gnf", ss.GTQ = "gtq", ss.GYD = "gyd", ss.HKD = "hkd", ss.HNL = "hnl", ss.HRK = "hrk", ss.HTG = "htg", ss.HUF = "huf", ss.IDR = "idr", ss.ILS = "ils", ss.INR = "inr", ss.IQD = "iqd", ss.IRR = "irr", ss.ISK = "isk", ss.JMD = "jmd", ss.JOD = "jod", ss.JPY = "jpy", ss.KES = "kes", ss.KGS = "kgs", ss.KHR = "khr", ss.KMF = "kmf", ss.KPW = "kpw", ss.KRW = "krw", ss.KWD = "kwd", ss.KYD = "kyd", ss.KZT = "kzt", ss.LAK = "lak", ss.LBP = "lbp", ss.LKR = "lkr", ss.LRD = "lrd", ss.LSL = "lsl", ss.LTL = "ltl", ss.LVL = "lvl", ss.LYD = "lyd", ss.MAD = "mad", ss.MDL = "mdl", ss.MGA = "mga", ss.MKD = "mkd", ss.MMK = "mmk", ss.MNT = "mnt", ss.MOP = "mop", ss.MRO = "mro", ss.MUR = "mur", ss.MVR = "mvr", ss.MWK = "mwk", ss.MXN = "mxn", ss.MXV = "mxv", ss.MYR = "myr", ss.MZN = "mzn", ss.NAD = "nad", ss.NGN = "ngn", ss.NIO = "nio", ss.NOK = "nok", ss.NPR = "npr", ss.NZD = "nzd", ss.OMR = "omr", ss.PAB = "pab", ss.PEN = "pen", ss.PGK = "pgk", ss.PHP = "php", ss.PKR = "pkr", ss.PLN = "pln", ss.PYG = "pyg", ss.QAR = "qar", ss.RON = "ron", ss.RSD = "rsd", ss.RUB = "rub", ss.RWF = "rwf", ss.SAR = "sar", ss.SBD = "sbd", ss.SCR = "scr", ss.SDG = "sdg", ss.SEK = "sek", ss.SGD = "sgd", ss.SHP = "shp", ss.SLL = "sll", ss.SOS = "sos", ss.SRD = "srd", ss.SSP = "ssp", ss.STD = "std", ss.SVC = "svc", ss.SYP = "syp", ss.SZL = "szl", ss.THB = "thb", ss.TJS = "tjs", ss.TMT = "tmt", ss.TND = "tnd", ss.TOP = "top", ss.TRY = "try", ss.TTD = "ttd", ss.TWD = "twd", ss.TZS = "tzs", ss.UAH = "uah", ss.UGX = "ugx", ss.USD = "usd", ss.USN = "usn", ss.USS = "uss", ss.UYI = "uyi", ss.UYU = "uyu", ss.UZS = "uzs", ss.VEF = "vef", ss.VND = "vnd", ss.VUV = "vuv", ss.WST = "wst", ss.XAF = "xaf", ss.XAG = "xag", ss.XAU = "xau", ss.XBA = "xba", ss.XBB = "xbb", ss.XBC = "xbc", ss.XBD = "xbd", ss.XCD = "xcd", ss.XDR = "xdr", ss.XFU = "xfu", ss.XOF = "xof", ss.XPD = "xpd", ss.XPF = "xpf", ss.XPT = "xpt", ss.XSU = "xsu", ss.XTS = "xts", ss.XUA = "xua", ss.YER = "yer", ss.ZAR = "zar", ss.ZMW = "zmw", ss.ZWL = "zwl"
    }(kE || (kE = {}));
    const ME = {
      [kE.AED]: 2,
      [kE.AFN]: 2,
      [kE.ALL]: 2,
      [kE.AMD]: 2,
      [kE.ANG]: 2,
      [kE.AOA]: 2,
      [kE.ARS]: 2,
      [kE.AUD]: 2,
      [kE.AWG]: 2,
      [kE.AZN]: 2,
      [kE.BAM]: 2,
      [kE.BBD]: 2,
      [kE.BDT]: 2,
      [kE.BGN]: 2,
      [kE.BHD]: 3,
      [kE.BIF]: 0,
      [kE.BMD]: 2,
      [kE.BND]: 2,
      [kE.BOB]: 2,
      [kE.BOV]: 2,
      [kE.BRL]: 2,
      [kE.BSD]: 2,
      [kE.BTN]: 2,
      [kE.BWP]: 2,
      [kE.BYR]: 0,
      [kE.BYN]: 2,
      [kE.BZD]: 2,
      [kE.CAD]: 2,
      [kE.CDF]: 2,
      [kE.CHE]: 2,
      [kE.CHF]: 2,
      [kE.CHW]: 2,
      [kE.CLF]: 0,
      [kE.CLP]: 0,
      [kE.CNY]: 2,
      [kE.COP]: 2,
      [kE.COU]: 2,
      [kE.CRC]: 2,
      [kE.CUC]: 2,
      [kE.CUP]: 2,
      [kE.CVE]: 2,
      [kE.CZK]: 2,
      [kE.DJF]: 0,
      [kE.DKK]: 2,
      [kE.DOP]: 2,
      [kE.DZD]: 2,
      [kE.EGP]: 2,
      [kE.ERN]: 2,
      [kE.ETB]: 2,
      [kE.EUR]: 2,
      [kE.FJD]: 2,
      [kE.FKP]: 2,
      [kE.GBP]: 2,
      [kE.GEL]: 2,
      [kE.GHS]: 2,
      [kE.GIP]: 2,
      [kE.GMD]: 2,
      [kE.GNF]: 0,
      [kE.GTQ]: 2,
      [kE.GYD]: 2,
      [kE.HKD]: 2,
      [kE.HNL]: 2,
      [kE.HRK]: 2,
      [kE.HTG]: 2,
      [kE.HUF]: 2,
      [kE.IDR]: 2,
      [kE.ILS]: 2,
      [kE.INR]: 2,
      [kE.IQD]: 3,
      [kE.IRR]: 2,
      [kE.ISK]: 0,
      [kE.JMD]: 2,
      [kE.JOD]: 3,
      [kE.JPY]: 0,
      [kE.KES]: 2,
      [kE.KGS]: 2,
      [kE.KHR]: 2,
      [kE.KMF]: 0,
      [kE.KPW]: 2,
      [kE.KRW]: 0,
      [kE.KWD]: 3,
      [kE.KYD]: 2,
      [kE.KZT]: 2,
      [kE.LAK]: 2,
      [kE.LBP]: 2,
      [kE.LKR]: 2,
      [kE.LRD]: 2,
      [kE.LSL]: 2,
      [kE.LTL]: 2,
      [kE.LVL]: 2,
      [kE.LYD]: 3,
      [kE.MAD]: 2,
      [kE.MDL]: 2,
      [kE.MGA]: 2,
      [kE.MKD]: 2,
      [kE.MMK]: 2,
      [kE.MNT]: 2,
      [kE.MOP]: 2,
      [kE.MRO]: 2,
      [kE.MUR]: 2,
      [kE.MVR]: 2,
      [kE.MWK]: 2,
      [kE.MXN]: 2,
      [kE.MXV]: 2,
      [kE.MYR]: 2,
      [kE.MZN]: 2,
      [kE.NAD]: 2,
      [kE.NGN]: 2,
      [kE.NIO]: 2,
      [kE.NOK]: 2,
      [kE.NPR]: 2,
      [kE.NZD]: 2,
      [kE.OMR]: 3,
      [kE.PAB]: 2,
      [kE.PEN]: 2,
      [kE.PGK]: 2,
      [kE.PHP]: 2,
      [kE.PKR]: 2,
      [kE.PLN]: 2,
      [kE.PYG]: 0,
      [kE.QAR]: 2,
      [kE.RON]: 2,
      [kE.RSD]: 2,
      [kE.RUB]: 2,
      [kE.RWF]: 0,
      [kE.SAR]: 2,
      [kE.SBD]: 2,
      [kE.SCR]: 2,
      [kE.SDG]: 2,
      [kE.SEK]: 2,
      [kE.SGD]: 2,
      [kE.SHP]: 2,
      [kE.SLL]: 2,
      [kE.SOS]: 2,
      [kE.SRD]: 2,
      [kE.SSP]: 2,
      [kE.STD]: 2,
      [kE.SVC]: 2,
      [kE.SYP]: 2,
      [kE.SZL]: 2,
      [kE.THB]: 2,
      [kE.TJS]: 2,
      [kE.TMT]: 2,
      [kE.TND]: 3,
      [kE.TOP]: 2,
      [kE.TRY]: 2,
      [kE.TTD]: 2,
      [kE.TWD]: 2,
      [kE.TZS]: 2,
      [kE.UAH]: 2,
      [kE.UGX]: 0,
      [kE.USD]: 2,
      [kE.USN]: 2,
      [kE.USS]: 2,
      [kE.UYI]: 0,
      [kE.UYU]: 2,
      [kE.UZS]: 2,
      [kE.VEF]: 2,
      [kE.VND]: 0,
      [kE.VUV]: 0,
      [kE.WST]: 2,
      [kE.XAF]: 0,
      [kE.XAG]: 0,
      [kE.XAU]: 0,
      [kE.XBA]: 0,
      [kE.XBB]: 0,
      [kE.XBC]: 0,
      [kE.XBD]: 0,
      [kE.XCD]: 2,
      [kE.XDR]: 0,
      [kE.XFU]: 0,
      [kE.XOF]: 0,
      [kE.XPD]: 0,
      [kE.XPF]: 0,
      [kE.XPT]: 0,
      [kE.XSU]: 0,
      [kE.XTS]: 0,
      [kE.XUA]: 0,
      [kE.YER]: 2,
      [kE.ZAR]: 2,
      [kE.ZMW]: 2,
      [kE.ZWL]: 2
    };
    var lE, CE = {
        formatPrice: function(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "en-US";
          const {
            amount: Gs,
            currency: us
          } = ss;
          return Intl.NumberFormat(ws, {
            style: "currency",
            currency: us
          }).format(function(ss, ws) {
            const Gs = ME[ws];
            if (null == Gs) return console.warn(`Unexpected currency ${ws}`), ss;
            return new QE(ss).dividedBy(10 ** Gs).toNumber()
          }(Gs, us))
        }
      },
      mE = {
        exports: {}
      };
    lE || (lE = 1, function(ss, ws) {
      var Gs = "__lodash_hash_undefined__",
        us = 9007199254740991,
        cs = "[object Arguments]",
        Es = "[object Array]",
        Ks = "[object Boolean]",
        bs = "[object Date]",
        os = "[object Error]",
        Zs = "[object Function]",
        Us = "[object Map]",
        Ps = "[object Number]",
        xs = "[object Object]",
        qs = "[object Promise]",
        ks = "[object RegExp]",
        Qs = "[object Set]",
        Ms = "[object String]",
        ls = "[object Symbol]",
        Cs = "[object WeakMap]",
        ms = "[object ArrayBuffer]",
        gs = "[object DataView]",
        rs = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        Ds = /^\w*$/,
        ys = /^\./,
        Fs = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        zs = /\\(\\)?/g,
        Os = /^\[object .+?Constructor\]$/,
        Is = /^(?:0|[1-9]\d*)$/,
        es = {};
      es["[object Float32Array]"] = es["[object Float64Array]"] = es["[object Int8Array]"] = es["[object Int16Array]"] = es["[object Int32Array]"] = es["[object Uint8Array]"] = es["[object Uint8ClampedArray]"] = es["[object Uint16Array]"] = es["[object Uint32Array]"] = !0, es[cs] = es[Es] = es[ms] = es[Ks] = es[gs] = es[bs] = es[os] = es[Zs] = es[Us] = es[Ps] = es[xs] = es[ks] = es[Qs] = es[Ms] = es[Cs] = !1;
      var Bs = "object" == typeof ns && ns && ns.Object === Object && ns,
        Hs = "object" == typeof self && self && self.Object === Object && self,
        Ts = Bs || Hs || Function("return this")(),
        hs = ws && !ws.nodeType && ws,
        Ss = hs && ss && !ss.nodeType && ss,
        ts = Ss && Ss.exports === hs && Bs.process,
        Rs = function() {
          try {
            return ts && ts.binding("util")
          } catch (ss) {}
        }(),
        Ws = Rs && Rs.isTypedArray;

      function Vs(ss, ws) {
        for (var Gs = -1, us = ss ? ss.length : 0; ++Gs < us && !1 !== ws(ss[Gs], Gs, ss););
        return ss
      }

      function Ls(ss, ws) {
        for (var Gs = -1, us = ss ? ss.length : 0; ++Gs < us;)
          if (ws(ss[Gs], Gs, ss)) return !0;
        return !1
      }

      function ps(ss) {
        var ws = !1;
        if (null != ss && "function" != typeof ss.toString) try {
          ws = !!(ss + "")
        } catch (Gs) {}
        return ws
      }

      function vs(ss) {
        var ws = -1,
          Gs = Array(ss.size);
        return ss.forEach((function(ss, us) {
          Gs[++ws] = [us, ss]
        })), Gs
      }

      function Ys(ss, ws) {
        return function(Gs) {
          return ss(ws(Gs))
        }
      }

      function as(ss) {
        var ws = -1,
          Gs = Array(ss.size);
        return ss.forEach((function(ss) {
          Gs[++ws] = ss
        })), Gs
      }
      var fs = Array.prototype,
        Ns = Function.prototype,
        Xs = Object.prototype,
        As = Ts["__core-js_shared__"],
        ds = function() {
          var ss = /[^.]+$/.exec(As && As.keys && As.keys.IE_PROTO || "");
          return ss ? "Symbol(src)_1." + ss : ""
        }(),
        is = Ns.toString,
        sw = Xs.hasOwnProperty,
        ww = Xs.toString,
        Gw = RegExp("^" + is.call(sw).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        uw = Ts.Symbol,
        nw = Ts.Uint8Array,
        Ew = Ys(Object.getPrototypeOf, Object),
        Jw = Object.create,
        Kw = Xs.propertyIsEnumerable,
        jw = fs.splice,
        bw = Ys(Object.keys, Object),
        ow = vw(Ts, "DataView"),
        Zw = vw(Ts, "Map"),
        Uw = vw(Ts, "Promise"),
        Pw = vw(Ts, "Set"),
        xw = vw(Ts, "WeakMap"),
        qw = vw(Object, "create"),
        kw = iw(ow),
        Qw = iw(Zw),
        Mw = iw(Uw),
        lw = iw(Pw),
        Cw = iw(xw),
        mw = uw ? uw.prototype : void 0,
        gw = mw ? mw.valueOf : void 0,
        rw = mw ? mw.toString : void 0;

      function Dw(ss) {
        var ws = -1,
          Gs = ss ? ss.length : 0;
        for (this.clear(); ++ws < Gs;) {
          var us = ss[ws];
          this.set(us[0], us[1])
        }
      }

      function yw(ss) {
        var ws = -1,
          Gs = ss ? ss.length : 0;
        for (this.clear(); ++ws < Gs;) {
          var us = ss[ws];
          this.set(us[0], us[1])
        }
      }

      function Fw(ss) {
        var ws = -1,
          Gs = ss ? ss.length : 0;
        for (this.clear(); ++ws < Gs;) {
          var us = ss[ws];
          this.set(us[0], us[1])
        }
      }

      function zw(ss) {
        var ws = -1,
          Gs = ss ? ss.length : 0;
        for (this.__data__ = new Fw; ++ws < Gs;) this.add(ss[ws])
      }

      function Ow(ss) {
        this.__data__ = new yw(ss)
      }

      function Iw(ss, ws) {
        var Gs = uG(ss) || GG(ss) ? function(ss, ws) {
            for (var Gs = -1, us = Array(ss); ++Gs < ss;) us[Gs] = ws(Gs);
            return us
          }(ss.length, String) : [],
          us = Gs.length,
          ns = !!us;
        for (var cs in ss) !sw.call(ss, cs) || ns && ("length" == cs || aw(cs, us)) || Gs.push(cs);
        return Gs
      }

      function ew(ss, ws) {
        for (var Gs = ss.length; Gs--;)
          if (wG(ss[Gs][0], ws)) return Gs;
        return -1
      }
      Dw.prototype.clear = function() {
        this.__data__ = qw ? qw(null) : {}
      }, Dw.prototype.delete = function(ss) {
        return this.has(ss) && delete this.__data__[ss]
      }, Dw.prototype.get = function(ss) {
        var ws = this.__data__;
        if (qw) {
          var us = ws[ss];
          return us === Gs ? void 0 : us
        }
        return sw.call(ws, ss) ? ws[ss] : void 0
      }, Dw.prototype.has = function(ss) {
        var ws = this.__data__;
        return qw ? void 0 !== ws[ss] : sw.call(ws, ss)
      }, Dw.prototype.set = function(ss, ws) {
        return this.__data__[ss] = qw && void 0 === ws ? Gs : ws, this
      }, yw.prototype.clear = function() {
        this.__data__ = []
      }, yw.prototype.delete = function(ss) {
        var ws = this.__data__,
          Gs = ew(ws, ss);
        return !(Gs < 0) && (Gs == ws.length - 1 ? ws.pop() : jw.call(ws, Gs, 1), !0)
      }, yw.prototype.get = function(ss) {
        var ws = this.__data__,
          Gs = ew(ws, ss);
        return Gs < 0 ? void 0 : ws[Gs][1]
      }, yw.prototype.has = function(ss) {
        return ew(this.__data__, ss) > -1
      }, yw.prototype.set = function(ss, ws) {
        var Gs = this.__data__,
          us = ew(Gs, ss);
        return us < 0 ? Gs.push([ss, ws]) : Gs[us][1] = ws, this
      }, Fw.prototype.clear = function() {
        this.__data__ = {
          hash: new Dw,
          map: new(Zw || yw),
          string: new Dw
        }
      }, Fw.prototype.delete = function(ss) {
        return pw(this, ss).delete(ss)
      }, Fw.prototype.get = function(ss) {
        return pw(this, ss).get(ss)
      }, Fw.prototype.has = function(ss) {
        return pw(this, ss).has(ss)
      }, Fw.prototype.set = function(ss, ws) {
        return pw(this, ss).set(ss, ws), this
      }, zw.prototype.add = zw.prototype.push = function(ss) {
        return this.__data__.set(ss, Gs), this
      }, zw.prototype.has = function(ss) {
        return this.__data__.has(ss)
      }, Ow.prototype.clear = function() {
        this.__data__ = new yw
      }, Ow.prototype.delete = function(ss) {
        return this.__data__.delete(ss)
      }, Ow.prototype.get = function(ss) {
        return this.__data__.get(ss)
      }, Ow.prototype.has = function(ss) {
        return this.__data__.has(ss)
      }, Ow.prototype.set = function(ss, ws) {
        var Gs = this.__data__;
        if (Gs instanceof yw) {
          var us = Gs.__data__;
          if (!Zw || us.length < 199) return us.push([ss, ws]), this;
          Gs = this.__data__ = new Fw(us)
        }
        return Gs.set(ss, ws), this
      };
      var Bw = function(ss, ws, Gs) {
        for (var us = -1, ns = Object(ss), cs = Gs(ss), Es = cs.length; Es--;) {
          var Ks = cs[++us];
          if (!1 === ws(ns[Ks], Ks, ns)) break
        }
        return ss
      };

      function Hw(ss, ws) {
        return ss && Bw(ss, ws, ZG)
      }

      function Tw(ss, ws) {
        for (var Gs = 0, us = (ws = fw(ws, ss) ? [ws] : Vw(ws)).length; null != ss && Gs < us;) ss = ss[dw(ws[Gs++])];
        return Gs && Gs == us ? ss : void 0
      }

      function hw(ss, ws) {
        return null != ss && ws in Object(ss)
      }

      function Sw(ss, ws, Gs, us, ns) {
        return ss === ws || (null == ss || null == ws || !JG(ss) && !KG(ws) ? ss !== ss && ws !== ws : function(ss, ws, Gs, us, ns, Zs) {
          var qs = uG(ss),
            Cs = uG(ws),
            rs = Es,
            Ds = Es;
          qs || (rs = (rs = Yw(ss)) == cs ? xs : rs), Cs || (Ds = (Ds = Yw(ws)) == cs ? xs : Ds);
          var ys = rs == xs && !ps(ss),
            Fs = Ds == xs && !ps(ws),
            zs = rs == Ds;
          if (zs && !ys) return Zs || (Zs = new Ow), qs || oG(ss) ? Lw(ss, ws, Gs, us, ns, Zs) : function(ss, ws, Gs, us, ns, cs, Es) {
            switch (Gs) {
              case gs:
                if (ss.byteLength != ws.byteLength || ss.byteOffset != ws.byteOffset) return !1;
                ss = ss.buffer, ws = ws.buffer;
              case ms:
                return !(ss.byteLength != ws.byteLength || !us(new nw(ss), new nw(ws)));
              case Ks:
              case bs:
              case Ps:
                return wG(+ss, +ws);
              case os:
                return ss.name == ws.name && ss.message == ws.message;
              case ks:
              case Ms:
                return ss == ws + "";
              case Us:
                var Zs = vs;
              case Qs:
                var xs = 2 & cs;
                if (Zs || (Zs = as), ss.size != ws.size && !xs) return !1;
                var qs = Es.get(ss);
                if (qs) return qs == ws;
                cs |= 1, Es.set(ss, ws);
                var Cs = Lw(Zs(ss), Zs(ws), us, ns, cs, Es);
                return Es.delete(ss), Cs;
              case ls:
                if (gw) return gw.call(ss) == gw.call(ws)
            }
            return !1
          }(ss, ws, rs, Gs, us, ns, Zs);
          if (!(2 & ns)) {
            var Os = ys && sw.call(ss, "__wrapped__"),
              Is = Fs && sw.call(ws, "__wrapped__");
            if (Os || Is) {
              var es = Os ? ss.value() : ss,
                Bs = Is ? ws.value() : ws;
              return Zs || (Zs = new Ow), Gs(es, Bs, us, ns, Zs)
            }
          }
          return !!zs && (Zs || (Zs = new Ow), function(ss, ws, Gs, us, ns, cs) {
            var Es = 2 & ns,
              Ks = ZG(ss),
              bs = Ks.length,
              os = ZG(ws),
              Zs = os.length;
            if (bs != Zs && !Es) return !1;
            for (var Us = bs; Us--;) {
              var Ps = Ks[Us];
              if (!(Es ? Ps in ws : sw.call(ws, Ps))) return !1
            }
            var xs = cs.get(ss);
            if (xs && cs.get(ws)) return xs == ws;
            var qs = !0;
            cs.set(ss, ws), cs.set(ws, ss);
            for (var ks = Es; ++Us < bs;) {
              var Qs = ss[Ps = Ks[Us]],
                Ms = ws[Ps];
              if (us) var ls = Es ? us(Ms, Qs, Ps, ws, ss, cs) : us(Qs, Ms, Ps, ss, ws, cs);
              if (!(void 0 === ls ? Qs === Ms || Gs(Qs, Ms, us, ns, cs) : ls)) {
                qs = !1;
                break
              }
              ks || (ks = "constructor" == Ps)
            }
            if (qs && !ks) {
              var Cs = ss.constructor,
                ms = ws.constructor;
              Cs == ms || !("constructor" in ss) || !("constructor" in ws) || "function" == typeof Cs && Cs instanceof Cs && "function" == typeof ms && ms instanceof ms || (qs = !1)
            }
            return cs.delete(ss), cs.delete(ws), qs
          }(ss, ws, Gs, us, ns, Zs))
        }(ss, ws, Sw, Gs, us, ns))
      }

      function tw(ss) {
        return !(!JG(ss) || (ws = ss, ds && ds in ws)) && (cG(ss) || ps(ss) ? Gw : Os).test(iw(ss));
        var ws
      }

      function Rw(ss) {
        return "function" == typeof ss ? ss : null == ss ? UG : "object" == typeof ss ? uG(ss) ? (ws = ss[0], Gs = ss[1], fw(ws) && Nw(Gs) ? Xw(dw(ws), Gs) : function(ss) {
          var us = function(ss, ws, Gs) {
            var us = null == ss ? void 0 : Tw(ss, ws);
            return void 0 === us ? Gs : us
          }(ss, ws);
          return void 0 === us && us === Gs ? function(ss, ws) {
            return null != ss && function(ss, ws, Gs) {
              ws = fw(ws, ss) ? [ws] : Vw(ws);
              for (var us, ns = -1, cs = ws.length; ++ns < cs;) {
                var Es = dw(ws[ns]);
                if (!(us = null != ss && Gs(ss, Es))) break;
                ss = ss[Es]
              }
              return us || !!(cs = ss ? ss.length : 0) && EG(cs) && aw(Es, cs) && (uG(ss) || GG(ss))
            }(ss, ws, hw)
          }(ss, ws) : Sw(Gs, us, void 0, 3)
        }) : function(ss) {
          var ws = function(ss) {
            for (var ws = ZG(ss), Gs = ws.length; Gs--;) {
              var us = ws[Gs],
                ns = ss[us];
              ws[Gs] = [us, ns, Nw(ns)]
            }
            return ws
          }(ss);
          return 1 == ws.length && ws[0][2] ? Xw(ws[0][0], ws[0][1]) : function(Gs) {
            return Gs === ss || function(ss, ws, Gs, us) {
              var ns = Gs.length,
                cs = ns;
              if (null == ss) return !cs;
              for (ss = Object(ss); ns--;) {
                var Es = Gs[ns];
                if (Es[2] ? Es[1] !== ss[Es[0]] : !(Es[0] in ss)) return !1
              }
              for (; ++ns < cs;) {
                var Ks = (Es = Gs[ns])[0],
                  bs = ss[Ks],
                  os = Es[1];
                if (Es[2]) {
                  if (void 0 === bs && !(Ks in ss)) return !1
                } else if (!Sw(os, bs, us, 3, new Ow)) return !1
              }
              return !0
            }(Gs, 0, ws)
          }
        }(ss) : function(ss) {
          return fw(ss) ? (ws = dw(ss), function(ss) {
            return null == ss ? void 0 : ss[ws]
          }) : function(ss) {
            return function(ws) {
              return Tw(ws, ss)
            }
          }(ss);
          var ws
        }(ss);
        var ws, Gs
      }

      function Ww(ss) {
        if (! function(ss) {
            var ws = ss && ss.constructor,
              Gs = "function" == typeof ws && ws.prototype || Xs;
            return ss === Gs
          }(ss)) return bw(ss);
        var ws = [];
        for (var Gs in Object(ss)) sw.call(ss, Gs) && "constructor" != Gs && ws.push(Gs);
        return ws
      }

      function Vw(ss) {
        return uG(ss) ? ss : Aw(ss)
      }

      function Lw(ss, ws, Gs, us, ns, cs) {
        var Es = 2 & ns,
          Ks = ss.length,
          bs = ws.length;
        if (Ks != bs && !(Es && bs > Ks)) return !1;
        var os = cs.get(ss);
        if (os && cs.get(ws)) return os == ws;
        var Zs = -1,
          Us = !0,
          Ps = 1 & ns ? new zw : void 0;
        for (cs.set(ss, ws), cs.set(ws, ss); ++Zs < Ks;) {
          var xs = ss[Zs],
            qs = ws[Zs];
          if (us) var ks = Es ? us(qs, xs, Zs, ws, ss, cs) : us(xs, qs, Zs, ss, ws, cs);
          if (void 0 !== ks) {
            if (ks) continue;
            Us = !1;
            break
          }
          if (Ps) {
            if (!Ls(ws, (function(ss, ws) {
                if (!Ps.has(ws) && (xs === ss || Gs(xs, ss, us, ns, cs))) return Ps.add(ws)
              }))) {
              Us = !1;
              break
            }
          } else if (xs !== qs && !Gs(xs, qs, us, ns, cs)) {
            Us = !1;
            break
          }
        }
        return cs.delete(ss), cs.delete(ws), Us
      }

      function pw(ss, ws) {
        var Gs = ss.__data__;
        return function(ss) {
          var ws = typeof ss;
          return "string" == ws || "number" == ws || "symbol" == ws || "boolean" == ws ? "__proto__" !== ss : null === ss
        }(ws) ? Gs["string" == typeof ws ? "string" : "hash"] : Gs.map
      }

      function vw(ss, ws) {
        var Gs = function(ss, ws) {
          return null == ss ? void 0 : ss[ws]
        }(ss, ws);
        return tw(Gs) ? Gs : void 0
      }
      var Yw = function(ss) {
        return ww.call(ss)
      };

      function aw(ss, ws) {
        return !!(ws = null == ws ? us : ws) && ("number" == typeof ss || Is.test(ss)) && ss > -1 && ss % 1 == 0 && ss < ws
      }

      function fw(ss, ws) {
        if (uG(ss)) return !1;
        var Gs = typeof ss;
        return !("number" != Gs && "symbol" != Gs && "boolean" != Gs && null != ss && !jG(ss)) || Ds.test(ss) || !rs.test(ss) || null != ws && ss in Object(ws)
      }

      function Nw(ss) {
        return ss === ss && !JG(ss)
      }

      function Xw(ss, ws) {
        return function(Gs) {
          return null != Gs && Gs[ss] === ws && (void 0 !== ws || ss in Object(Gs))
        }
      }(ow && Yw(new ow(new ArrayBuffer(1))) != gs || Zw && Yw(new Zw) != Us || Uw && Yw(Uw.resolve()) != qs || Pw && Yw(new Pw) != Qs || xw && Yw(new xw) != Cs) && (Yw = function(ss) {
        var ws = ww.call(ss),
          Gs = ws == xs ? ss.constructor : void 0,
          us = Gs ? iw(Gs) : void 0;
        if (us) switch (us) {
          case kw:
            return gs;
          case Qw:
            return Us;
          case Mw:
            return qs;
          case lw:
            return Qs;
          case Cw:
            return Cs
        }
        return ws
      });
      var Aw = sG((function(ss) {
        var ws;
        ss = null == (ws = ss) ? "" : function(ss) {
          if ("string" == typeof ss) return ss;
          if (jG(ss)) return rw ? rw.call(ss) : "";
          var ws = ss + "";
          return "0" == ws && 1 / ss == -1 / 0 ? "-0" : ws
        }(ws);
        var Gs = [];
        return ys.test(ss) && Gs.push(""), ss.replace(Fs, (function(ss, ws, us, ns) {
          Gs.push(us ? ns.replace(zs, "$1") : ws || ss)
        })), Gs
      }));

      function dw(ss) {
        if ("string" == typeof ss || jG(ss)) return ss;
        var ws = ss + "";
        return "0" == ws && 1 / ss == -1 / 0 ? "-0" : ws
      }

      function iw(ss) {
        if (null != ss) {
          try {
            return is.call(ss)
          } catch (ws) {}
          try {
            return ss + ""
          } catch (ws) {}
        }
        return ""
      }

      function sG(ss, ws) {
        if ("function" != typeof ss || ws && "function" != typeof ws) throw new TypeError("Expected a function");
        var Gs = function() {
          var us = arguments,
            ns = ws ? ws.apply(this, us) : us[0],
            cs = Gs.cache;
          if (cs.has(ns)) return cs.get(ns);
          var Es = ss.apply(this, us);
          return Gs.cache = cs.set(ns, Es), Es
        };
        return Gs.cache = new(sG.Cache || Fw), Gs
      }

      function wG(ss, ws) {
        return ss === ws || ss !== ss && ws !== ws
      }

      function GG(ss) {
        return function(ss) {
          return KG(ss) && nG(ss)
        }(ss) && sw.call(ss, "callee") && (!Kw.call(ss, "callee") || ww.call(ss) == cs)
      }
      sG.Cache = Fw;
      var uG = Array.isArray;

      function nG(ss) {
        return null != ss && EG(ss.length) && !cG(ss)
      }

      function cG(ss) {
        var ws = JG(ss) ? ww.call(ss) : "";
        return ws == Zs || "[object GeneratorFunction]" == ws
      }

      function EG(ss) {
        return "number" == typeof ss && ss > -1 && ss % 1 == 0 && ss <= us
      }

      function JG(ss) {
        var ws = typeof ss;
        return !!ss && ("object" == ws || "function" == ws)
      }

      function KG(ss) {
        return !!ss && "object" == typeof ss
      }

      function jG(ss) {
        return "symbol" == typeof ss || KG(ss) && ww.call(ss) == ls
      }
      var bG, oG = Ws ? (bG = Ws, function(ss) {
        return bG(ss)
      }) : function(ss) {
        return KG(ss) && EG(ss.length) && !!es[ww.call(ss)]
      };

      function ZG(ss) {
        return nG(ss) ? Iw(ss) : Ww(ss)
      }

      function UG(ss) {
        return ss
      }
      ss.exports = function(ss, ws, Gs) {
        var us, ns = uG(ss) || oG(ss);
        if (ws = Rw(ws), null == Gs)
          if (ns || JG(ss)) {
            var cs = ss.constructor;
            Gs = ns ? uG(ss) ? new cs : [] : cG(cs) && JG(us = Ew(ss)) ? Jw(us) : {}
          } else Gs = {};
        return (ns ? Vs : Hw)(ss, (function(ss, us, ns) {
          return ws(Gs, ss, us, ns)
        })), Gs
      }
    }(mE, mE.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      i: gE
    } = us
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);