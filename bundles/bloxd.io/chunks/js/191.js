export const id = 191;
export const ids = [191];
export const modules = {
  9420: (pp, op, gp) => {
    gp.d(op, {
      d: () => cz,
      f: () => oZ,
      h: () => rO,
      k: () => Kg
    });
    var Zp = {};
    gp.r(Zp), gp.d(Zp, {
      b: () => PZ,
      g: () => YZ,
      e: () => uZ,
      k: () => LZ,
      l: () => JZ,
      p: () => bT,
      v: () => XZ,
      t: () => mZ,
      w: () => CT,
      y: () => OT,
      z: () => qT,
      D: () => kZ,
      F: () => MZ,
      J: () => aT,
      N: () => lT,
      Q: () => jT,
      U: () => nZ,
      T: () => GZ,
      W: () => IT,
      Z: () => BT
    });
    var Tp = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function zp(pp) {
      return pp && pp.__esModule && Object.prototype.hasOwnProperty.call(pp, "default") ? pp.default : pp
    }
    var Op, Dp = {
      exports: {}
    };
    var ap, Bp, Ip = (Op || (Op = 1, function(pp) {
        var op = Object.prototype.hasOwnProperty,
          gp = "~";

        function Zp() {}

        function Tp(pp, op, gp) {
          this.Il = pp, this.context = op, this.once = gp || !1
        }

        function zp(pp, op, Zp, zp, Op) {
          if ("function" !== typeof Zp) throw new TypeError("The listener must be a function");
          var Dp = new Tp(Zp, zp || pp, Op),
            ap = gp ? gp + op : op;
          return pp._events[ap] ? pp._events[ap].Il ? pp._events[ap] = [pp._events[ap], Dp] : pp._events[ap].push(Dp) : (pp._events[ap] = Dp, pp._eventsCount++), pp
        }

        function Op(pp, op) {
          0 === --pp._eventsCount ? pp._events = new Zp : delete pp._events[op]
        }

        function Dp() {
          this._events = new Zp, this._eventsCount = 0
        }
        Object.create && (Zp.prototype = Object.create(null), (new Zp).__proto__ || (gp = !1)), Dp.prototype.eventNames = function() {
          var pp, Zp, Tp = [];
          if (0 === this._eventsCount) return Tp;
          for (Zp in pp = this._events) op.call(pp, Zp) && Tp.push(gp ? Zp.slice(1) : Zp);
          return Object.getOwnPropertySymbols ? Tp.concat(Object.getOwnPropertySymbols(pp)) : Tp
        }, Dp.prototype.listeners = function(pp) {
          var op = gp ? gp + pp : pp,
            Zp = this._events[op];
          if (!Zp) return [];
          if (Zp.Il) return [Zp.Il];
          for (var Tp = 0, zp = Zp.length, Op = new Array(zp); Tp < zp; Tp++) Op[Tp] = Zp[Tp].Il;
          return Op
        }, Dp.prototype.listenerCount = function(pp) {
          var op = gp ? gp + pp : pp,
            Zp = this._events[op];
          return Zp ? Zp.Il ? 1 : Zp.length : 0
        }, Dp.prototype.emit = function(pp, op, Zp, Tp, zp, Op) {
          var Dp = gp ? gp + pp : pp;
          if (!this._events[Dp]) return !1;
          var ap, Bp, Ip = this._events[Dp],
            lp = arguments.length;
          if (Ip.Il) {
            switch (Ip.once && this.removeListener(pp, Ip.Il, void 0, !0), lp) {
              case 1:
                return Ip.Il.call(Ip.context), !0;
              case 2:
                return Ip.Il.call(Ip.context, op), !0;
              case 3:
                return Ip.Il.call(Ip.context, op, Zp), !0;
              case 4:
                return Ip.Il.call(Ip.context, op, Zp, Tp), !0;
              case 5:
                return Ip.Il.call(Ip.context, op, Zp, Tp, zp), !0;
              case 6:
                return Ip.Il.call(Ip.context, op, Zp, Tp, zp, Op), !0
            }
            for (Bp = 1, ap = new Array(lp - 1); Bp < lp; Bp++) ap[Bp - 1] = arguments[Bp];
            Ip.Il.apply(Ip.context, ap)
          } else {
            var bp, jp = Ip.length;
            for (Bp = 0; Bp < jp; Bp++) switch (Ip[Bp].once && this.removeListener(pp, Ip[Bp].Il, void 0, !0), lp) {
              case 1:
                Ip[Bp].Il.call(Ip[Bp].context);
                break;
              case 2:
                Ip[Bp].Il.call(Ip[Bp].context, op);
                break;
              case 3:
                Ip[Bp].Il.call(Ip[Bp].context, op, Zp);
                break;
              case 4:
                Ip[Bp].Il.call(Ip[Bp].context, op, Zp, Tp);
                break;
              default:
                if (!ap)
                  for (bp = 1, ap = new Array(lp - 1); bp < lp; bp++) ap[bp - 1] = arguments[bp];
                Ip[Bp].Il.apply(Ip[Bp].context, ap)
            }
          }
          return !0
        }, Dp.prototype.on = function(pp, op, gp) {
          return zp(this, pp, op, gp, !1)
        }, Dp.prototype.once = function(pp, op, gp) {
          return zp(this, pp, op, gp, !0)
        }, Dp.prototype.removeListener = function(pp, op, Zp, Tp) {
          var zp = gp ? gp + pp : pp;
          if (!this._events[zp]) return this;
          if (!op) return Op(this, zp), this;
          var Dp = this._events[zp];
          if (Dp.Il) Dp.Il !== op || Tp && !Dp.once || Zp && Dp.context !== Zp || Op(this, zp);
          else {
            for (var ap = 0, Bp = [], Ip = Dp.length; ap < Ip; ap++)(Dp[ap].Il !== op || Tp && !Dp[ap].once || Zp && Dp[ap].context !== Zp) && Bp.push(Dp[ap]);
            Bp.length ? this._events[zp] = 1 === Bp.length ? Bp[0] : Bp : Op(this, zp)
          }
          return this
        }, Dp.prototype.el = function(pp) {
          var op;
          return pp ? (op = gp ? gp + pp : pp, this._events[op] && Op(this, op)) : (this._events = new Zp, this._eventsCount = 0), this
        }, Dp.prototype.off = Dp.prototype.removeListener, Dp.prototype.addListener = Dp.prototype.on, Dp.prefixed = gp, Dp.EventEmitter = Dp, pp.exports = Dp
      }(Dp)), Dp.exports),
      lp = zp(Ip);
    ! function(pp) {
      pp.assertEqual = pp => pp, pp.assertIs = function(pp) {}, pp.assertNever = function(pp) {
        throw new Error
      }, pp.arrayToEnum = pp => {
        const op = {};
        for (const gp of pp) op[gp] = gp;
        return op
      }, pp.getValidEnumValues = op => {
        const gp = pp.objectKeys(op).filter((pp => "number" !== typeof op[op[pp]])),
          Zp = {};
        for (const pp of gp) Zp[pp] = op[pp];
        return pp.objectValues(Zp)
      }, pp.objectValues = op => pp.objectKeys(op).map((function(pp) {
        return op[pp]
      })), pp.objectKeys = "function" === typeof Object.keys ? pp => Object.keys(pp) : pp => {
        const op = [];
        for (const gp in pp) Object.prototype.hasOwnProperty.call(pp, gp) && op.push(gp);
        return op
      }, pp.find = (pp, op) => {
        for (const gp of pp)
          if (op(gp)) return gp
      }, pp.isInteger = "function" === typeof Number.isInteger ? pp => Number.isInteger(pp) : pp => "number" === typeof pp && isFinite(pp) && Math.floor(pp) === pp, pp.joinValues = function(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return pp.map((pp => "string" === typeof pp ? `'${pp}'` : pp)).join(op)
      }, pp.jsonStringifyReplacer = (pp, op) => "bigint" === typeof op ? op.toString() : op
    }(ap || (ap = {})),
    function(pp) {
      pp.mergeShapes = (pp, op) => ({
        ...pp,
        ...op
      })
    }(Bp || (Bp = {}));
    const bp = ap.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      jp = pp => {
        switch (typeof pp) {
          case "undefined":
            return bp.undefined;
          case "string":
            return bp.string;
          case "number":
            return isNaN(pp) ? bp.nan : bp.number;
          case "boolean":
            return bp.boolean;
          case "function":
            return bp.function;
          case "bigint":
            return bp.bigint;
          case "symbol":
            return bp.symbol;
          case "object":
            return Array.isArray(pp) ? bp.array : null === pp ? bp.null : pp.then && "function" === typeof pp.then && pp.catch && "function" === typeof pp.catch ? bp.promise : "undefined" !== typeof Map && pp instanceof Map ? bp.map : "undefined" !== typeof Set && pp instanceof Set ? bp.set : "undefined" !== typeof Date && pp instanceof Date ? bp.date : bp.object;
          default:
            return bp.unknown
        }
      },
      qp = ap.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class Cp extends Error {
      constructor(pp) {
        var op;
        super(), op = this, this.issues = [], this.addIssue = pp => {
          this.issues = [...this.issues, pp]
        }, this.addIssues = function() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          op.issues = [...op.issues, ...pp]
        };
        const gp = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, gp) : this.__proto__ = gp, this.name = "ZodError", this.issues = pp
      }
      get errors() {
        return this.issues
      }
      format(pp) {
        const op = pp || function(pp) {
            return pp.message
          },
          gp = {
            _errors: []
          },
          Zp = pp => {
            for (const Tp of pp.issues)
              if ("invalid_union" === Tp.code) Tp.unionErrors.map(Zp);
              else if ("invalid_return_type" === Tp.code) Zp(Tp.returnTypeError);
            else if ("invalid_arguments" === Tp.code) Zp(Tp.argumentsError);
            else if (0 === Tp.path.length) gp._errors.push(op(Tp));
            else {
              let pp = gp,
                Zp = 0;
              for (; Zp < Tp.path.length;) {
                const gp = Tp.path[Zp];
                Zp === Tp.path.length - 1 ? (pp[gp] = pp[gp] || {
                  _errors: []
                }, pp[gp]._errors.push(op(Tp))) : pp[gp] = pp[gp] || {
                  _errors: []
                }, pp = pp[gp], Zp++
              }
            }
          };
        return Zp(this), gp
      }
      static assert(pp) {
        if (!(pp instanceof Cp)) throw new Error(`Not a ZodError: ${pp}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, ap.jsonStringifyReplacer, 2)
      }
      get isEmpty() {
        return 0 === this.issues.length
      }
      flatten() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pp => pp.message;
        const op = {},
          gp = [];
        for (const Zp of this.issues) Zp.path.length > 0 ? (op[Zp.path[0]] = op[Zp.path[0]] || [], op[Zp.path[0]].push(pp(Zp))) : gp.push(pp(Zp));
        return {
          formErrors: gp,
          fieldErrors: op
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    Cp.create = pp => new Cp(pp);
    const ip = (pp, op) => {
      let gp;
      switch (pp.code) {
        case qp.invalid_type:
          gp = pp.received === bp.undefined ? "Required" : `Expected ${pp.expected}, received ${pp.received}`;
          break;
        case qp.invalid_literal:
          gp = `Invalid literal value, expected ${JSON.stringify(pp.expected,ap.jsonStringifyReplacer)}`;
          break;
        case qp.unrecognized_keys:
          gp = `Unrecognized key(s) in object: ${ap.joinValues(pp.keys,", ")}`;
          break;
        case qp.invalid_union:
          gp = "Invalid input";
          break;
        case qp.invalid_union_discriminator:
          gp = `Invalid discriminator value. Expected ${ap.joinValues(pp.options)}`;
          break;
        case qp.invalid_enum_value:
          gp = `Invalid enum value. Expected ${ap.joinValues(pp.options)}, received '${pp.received}'`;
          break;
        case qp.invalid_arguments:
          gp = "Invalid function arguments";
          break;
        case qp.invalid_return_type:
          gp = "Invalid function return type";
          break;
        case qp.invalid_date:
          gp = "Invalid date";
          break;
        case qp.invalid_string:
          "object" === typeof pp.validation ? "includes" in pp.validation ? (gp = `Invalid input: must include "${pp.validation.includes}"`, "number" === typeof pp.validation.position && (gp = `${gp} at one or more positions greater than or equal to ${pp.validation.position}`)) : "startsWith" in pp.validation ? gp = `Invalid input: must start with "${pp.validation.startsWith}"` : "endsWith" in pp.validation ? gp = `Invalid input: must end with "${pp.validation.endsWith}"` : ap.assertNever(pp.validation) : gp = "regex" !== pp.validation ? `Invalid ${pp.validation}` : "Invalid";
          break;
        case qp.too_small:
          gp = "array" === pp.type ? `Array must contain ${pp.exact?"exactly":pp.inclusive?"at least":"more than"} ${pp.minimum} element(s)` : "string" === pp.type ? `String must contain ${pp.exact?"exactly":pp.inclusive?"at least":"over"} ${pp.minimum} character(s)` : "number" === pp.type ? `Number must be ${pp.exact?"exactly equal to ":pp.inclusive?"greater than or equal to ":"greater than "}${pp.minimum}` : "date" === pp.type ? `Date must be ${pp.exact?"exactly equal to ":pp.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(pp.minimum))}` : "Invalid input";
          break;
        case qp.too_big:
          gp = "array" === pp.type ? `Array must contain ${pp.exact?"exactly":pp.inclusive?"at most":"less than"} ${pp.maximum} element(s)` : "string" === pp.type ? `String must contain ${pp.exact?"exactly":pp.inclusive?"at most":"under"} ${pp.maximum} character(s)` : "number" === pp.type ? `Number must be ${pp.exact?"exactly":pp.inclusive?"less than or equal to":"less than"} ${pp.maximum}` : "bigint" === pp.type ? `BigInt must be ${pp.exact?"exactly":pp.inclusive?"less than or equal to":"less than"} ${pp.maximum}` : "date" === pp.type ? `Date must be ${pp.exact?"exactly":pp.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(pp.maximum))}` : "Invalid input";
          break;
        case qp.custom:
          gp = "Invalid input";
          break;
        case qp.invalid_intersection_types:
          gp = "Intersection results could not be merged";
          break;
        case qp.not_multiple_of:
          gp = `Number must be a multiple of ${pp.multipleOf}`;
          break;
        case qp.not_finite:
          gp = "Number must be finite";
          break;
        default:
          gp = op.defaultError, ap.assertNever(pp)
      }
      return {
        message: gp
      }
    };
    let Up = ip;

    function rp() {
      return Up
    }
    const dp = pp => {
      const {
        data: op,
        path: gp,
        errorMaps: Zp,
        issueData: Tp
      } = pp, zp = [...gp, ...Tp.path || []], Op = {
        ...Tp,
        path: zp
      };
      if (void 0 !== Tp.message) return {
        ...Tp,
        path: zp,
        message: Tp.message
      };
      let Dp = "";
      const ap = Zp.filter((pp => !!pp)).slice().reverse();
      for (const Bp of ap) Dp = Bp(Op, {
        data: op,
        defaultError: Dp
      }).message;
      return {
        ...Tp,
        path: zp,
        message: Dp
      }
    };

    function Vp(pp, op) {
      const gp = rp(),
        Zp = dp({
          issueData: op,
          data: pp.data,
          path: pp.path,
          errorMaps: [pp.common.contextualErrorMap, pp.schemaErrorMap, gp, gp === ip ? void 0 : ip].filter((pp => !!pp))
        });
      pp.common.issues.push(Zp)
    }
    class vp {
      constructor() {
        this.value = "valid"
      }
      pM() {
        "valid" === this.value && (this.value = "pM")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(pp, op) {
        const gp = [];
        for (const Zp of op) {
          if ("aborted" === Zp.status) return Sp;
          "pM" === Zp.status && pp.pM(), gp.push(Zp.value)
        }
        return {
          status: pp.value,
          value: gp
        }
      }
      static async mergeObjectAsync(pp, op) {
        const gp = [];
        for (const Zp of op) {
          const pp = await Zp.key,
            op = await Zp.value;
          gp.push({
            key: pp,
            value: op
          })
        }
        return vp.mergeObjectSync(pp, gp)
      }
      static mergeObjectSync(pp, op) {
        const gp = {};
        for (const Zp of op) {
          const {
            key: op,
            value: Tp
          } = Zp;
          if ("aborted" === op.status) return Sp;
          if ("aborted" === Tp.status) return Sp;
          "pM" === op.status && pp.pM(), "pM" === Tp.status && pp.pM(), "__proto__" === op.value || "undefined" === typeof Tp.value && !Zp.alwaysSet || (gp[op.value] = Tp.value)
        }
        return {
          status: pp.value,
          value: gp
        }
      }
    }
    const Sp = Object.freeze({
        status: "aborted"
      }),
      Rp = pp => ({
        status: "pM",
        value: pp
      }),
      Fp = pp => ({
        status: "valid",
        value: pp
      }),
      Ap = pp => "aborted" === pp.status,
      yp = pp => "pM" === pp.status,
      sp = pp => "valid" === pp.status,
      Jp = pp => "undefined" !== typeof Promise && pp instanceof Promise;

    function Lp(pp, op, gp, Zp) {
      if ("function" === typeof op ? pp !== op || !Zp : !op.has(pp)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return op.get(pp)
    }

    function kp(pp, op, gp, Zp, Tp) {
      if ("function" === typeof op ? pp !== op || !Tp : !op.has(pp)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return op.set(pp, gp), gp
    }
    var Mp, np, Xp;
    "function" === typeof SuppressedError && SuppressedError,
      function(pp) {
        pp.errToObj = pp => "string" === typeof pp ? {
          message: pp
        } : pp || {}, pp.toString = pp => "string" === typeof pp ? pp : null === pp || void 0 === pp ? void 0 : pp.message
      }(Mp || (Mp = {}));
    class mp {
      constructor(pp, op, gp, Zp) {
        this._cachedPath = [], this.parent = pp, this.data = op, this._path = gp, this._key = Zp
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const Wp = (pp, op) => {
      if (sp(op)) return {
        success: !0,
        data: op.value
      };
      if (!pp.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const op = new Cp(pp.common.issues);
          return this._error = op, this._error
        }
      }
    };

    function cp(pp) {
      if (!pp) return {};
      const {
        errorMap: op,
        invalid_type_error: gp,
        required_error: Zp,
        description: Tp
      } = pp;
      if (op && (gp || Zp)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (op) return {
        errorMap: op,
        description: Tp
      };
      return {
        errorMap: (op, Tp) => {
          var zp, Op;
          const {
            message: Dp
          } = pp;
          return "invalid_enum_value" === op.code ? {
            message: null !== Dp && void 0 !== Dp ? Dp : Tp.defaultError
          } : "undefined" === typeof Tp.data ? {
            message: null !== (zp = null !== Dp && void 0 !== Dp ? Dp : Zp) && void 0 !== zp ? zp : Tp.defaultError
          } : "invalid_type" !== op.code ? {
            message: Tp.defaultError
          } : {
            message: null !== (Op = null !== Dp && void 0 !== Dp ? Dp : gp) && void 0 !== Op ? Op : Tp.defaultError
          }
        },
        description: Tp
      }
    }
    class Gp {
      constructor(pp) {
        this.spa = this.safeParseAsync, this._def = pp, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(pp) {
        return jp(pp.data)
      }
      _getOrReturnCtx(pp, op) {
        return op || {
          common: pp.parent.common,
          data: pp.data,
          parsedType: jp(pp.data),
          schemaErrorMap: this._def.errorMap,
          path: pp.path,
          parent: pp.parent
        }
      }
      _processInputParams(pp) {
        return {
          status: new vp,
          ctx: {
            common: pp.parent.common,
            data: pp.data,
            parsedType: jp(pp.data),
            schemaErrorMap: this._def.errorMap,
            path: pp.path,
            parent: pp.parent
          }
        }
      }
      _parseSync(pp) {
        const op = this._parse(pp);
        if (Jp(op)) throw new Error("Synchronous parse encountered promise.");
        return op
      }
      _parseAsync(pp) {
        const op = this._parse(pp);
        return Promise.resolve(op)
      }
      parse(pp, op) {
        const gp = this.safeParse(pp, op);
        if (gp.success) return gp.data;
        throw gp.error
      }
      safeParse(pp, op) {
        var gp;
        const Zp = {
            common: {
              issues: [],
              async: null !== (gp = null === op || void 0 === op ? void 0 : op.async) && void 0 !== gp && gp,
              contextualErrorMap: null === op || void 0 === op ? void 0 : op.errorMap
            },
            path: (null === op || void 0 === op ? void 0 : op.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: pp,
            parsedType: jp(pp)
          },
          Tp = this._parseSync({
            data: pp,
            path: Zp.path,
            parent: Zp
          });
        return Wp(Zp, Tp)
      }
      async parseAsync(pp, op) {
        const gp = await this.safeParseAsync(pp, op);
        if (gp.success) return gp.data;
        throw gp.error
      }
      async safeParseAsync(pp, op) {
        const gp = {
            common: {
              issues: [],
              contextualErrorMap: null === op || void 0 === op ? void 0 : op.errorMap,
              async: !0
            },
            path: (null === op || void 0 === op ? void 0 : op.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: pp,
            parsedType: jp(pp)
          },
          Zp = this._parse({
            data: pp,
            path: gp.path,
            parent: gp
          }),
          Tp = await (Jp(Zp) ? Zp : Promise.resolve(Zp));
        return Wp(gp, Tp)
      }
      refine(pp, op) {
        const gp = pp => "string" === typeof op || "undefined" === typeof op ? {
          message: op
        } : "function" === typeof op ? op(pp) : op;
        return this._refinement(((op, Zp) => {
          const Tp = pp(op),
            zp = () => Zp.addIssue({
              code: qp.custom,
              ...gp(op)
            });
          return "undefined" !== typeof Promise && Tp instanceof Promise ? Tp.then((pp => !!pp || (zp(), !1))) : !!Tp || (zp(), !1)
        }))
      }
      refinement(pp, op) {
        return this._refinement(((gp, Zp) => !!pp(gp) || (Zp.addIssue("function" === typeof op ? op(gp, Zp) : op), !1)))
      }
      _refinement(pp) {
        return new Go({
          schema: this,
          typeName: fo.ZodEffects,
          effect: {
            type: "refinement",
            refinement: pp
          }
        })
      }
      superRefine(pp) {
        return this._refinement(pp)
      }
      optional() {
        return wo.create(this, this._def)
      }
      nullable() {
        return Po.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return Uo.create(this, this._def)
      }
      promise() {
        return co.create(this, this._def)
      }
      or(pp) {
        return vo.create([this, pp], this._def)
      }
      and(pp) {
        return Ao.create(this, pp, this._def)
      }
      transform(pp) {
        return new Go({
          ...cp(this._def),
          schema: this,
          typeName: fo.ZodEffects,
          effect: {
            type: "transform",
            transform: pp
          }
        })
      }
      default (pp) {
        const op = "function" === typeof pp ? pp : () => pp;
        return new Ho({
          ...cp(this._def),
          innerType: this,
          defaultValue: op,
          typeName: fo.ZodDefault
        })
      }
      brand() {
        return new Qo({
          typeName: fo.ZodBranded,
          type: this,
          ...cp(this._def)
        })
      } catch (pp) {
        const op = "function" === typeof pp ? pp : () => pp;
        return new uo({
          ...cp(this._def),
          innerType: this,
          catchValue: op,
          typeName: fo.ZodCatch
        })
      }
      describe(pp) {
        return new(0, this.constructor)({
          ...this._def,
          description: pp
        })
      }
      pipe(pp) {
        return Eo.create(this, pp)
      }
      readonly() {
        return ho.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const wp = /^c[^\s-]{8,}$/i,
      Pp = /^[0-9a-z]+$/,
      Hp = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      Yp = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      xp = /^[a-z0-9_-]{21}$/i,
      Qp = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      Ep = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let hp;
    const tp = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      ep = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      fp = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      Kp = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      Np = new RegExp(`^${Kp}$`);

    function po(pp) {
      let op = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return pp.precision ? op = `${op}\\.\\d{${pp.precision}}` : null == pp.precision && (op = `${op}(\\.\\d+)?`), op
    }

    function oo(pp) {
      let op = `${Kp}T${po(pp)}`;
      const gp = [];
      return gp.push(pp.local ? "Z?" : "Z"), pp.offset && gp.push("([+-]\\d{2}:?\\d{2})"), op = `${op}(${gp.join("|")})`, new RegExp(`^${op}$`)
    }

    function go(pp, op) {
      return !("v4" !== op && op || !tp.test(pp)) || !("v6" !== op && op || !ep.test(pp))
    }
    class Zo extends Gp {
      _parse(pp) {
        this._def.coerce && (pp.data = String(pp.data));
        if (this._getType(pp) !== bp.string) {
          const op = this._getOrReturnCtx(pp);
          return Vp(op, {
            code: qp.invalid_type,
            expected: bp.string,
            received: op.parsedType
          }), Sp
        }
        const op = new vp;
        let gp;
        for (const Tp of this._def.checks)
          if ("min" === Tp.kind) pp.data.length < Tp.value && (gp = this._getOrReturnCtx(pp, gp), Vp(gp, {
            code: qp.too_small,
            minimum: Tp.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: Tp.message
          }), op.pM());
          else if ("max" === Tp.kind) pp.data.length > Tp.value && (gp = this._getOrReturnCtx(pp, gp), Vp(gp, {
          code: qp.too_big,
          maximum: Tp.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: Tp.message
        }), op.pM());
        else if ("length" === Tp.kind) {
          const Zp = pp.data.length > Tp.value,
            zp = pp.data.length < Tp.value;
          (Zp || zp) && (gp = this._getOrReturnCtx(pp, gp), Zp ? Vp(gp, {
            code: qp.too_big,
            maximum: Tp.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: Tp.message
          }) : zp && Vp(gp, {
            code: qp.too_small,
            minimum: Tp.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: Tp.message
          }), op.pM())
        } else if ("email" === Tp.kind) Ep.test(pp.data) || (gp = this._getOrReturnCtx(pp, gp), Vp(gp, {
          validation: "email",
          code: qp.invalid_string,
          message: Tp.message
        }), op.pM());
        else if ("emoji" === Tp.kind) hp || (hp = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), hp.test(pp.data) || (gp = this._getOrReturnCtx(pp, gp), Vp(gp, {
          validation: "emoji",
          code: qp.invalid_string,
          message: Tp.message
        }), op.pM());
        else if ("uuid" === Tp.kind) Yp.test(pp.data) || (gp = this._getOrReturnCtx(pp, gp), Vp(gp, {
          validation: "uuid",
          code: qp.invalid_string,
          message: Tp.message
        }), op.pM());
        else if ("nanoid" === Tp.kind) xp.test(pp.data) || (gp = this._getOrReturnCtx(pp, gp), Vp(gp, {
          validation: "nanoid",
          code: qp.invalid_string,
          message: Tp.message
        }), op.pM());
        else if ("cuid" === Tp.kind) wp.test(pp.data) || (gp = this._getOrReturnCtx(pp, gp), Vp(gp, {
          validation: "cuid",
          code: qp.invalid_string,
          message: Tp.message
        }), op.pM());
        else if ("cuid2" === Tp.kind) Pp.test(pp.data) || (gp = this._getOrReturnCtx(pp, gp), Vp(gp, {
          validation: "cuid2",
          code: qp.invalid_string,
          message: Tp.message
        }), op.pM());
        else if ("ulid" === Tp.kind) Hp.test(pp.data) || (gp = this._getOrReturnCtx(pp, gp), Vp(gp, {
          validation: "ulid",
          code: qp.invalid_string,
          message: Tp.message
        }), op.pM());
        else if ("url" === Tp.kind) try {
          new URL(pp.data)
        } catch (Zp) {
          gp = this._getOrReturnCtx(pp, gp), Vp(gp, {
            validation: "url",
            code: qp.invalid_string,
            message: Tp.message
          }), op.pM()
        } else if ("regex" === Tp.kind) {
          Tp.regex.lastIndex = 0;
          Tp.regex.test(pp.data) || (gp = this._getOrReturnCtx(pp, gp), Vp(gp, {
            validation: "regex",
            code: qp.invalid_string,
            message: Tp.message
          }), op.pM())
        } else if ("trim" === Tp.kind) pp.data = pp.data.trim();
        else if ("includes" === Tp.kind) pp.data.includes(Tp.value, Tp.position) || (gp = this._getOrReturnCtx(pp, gp), Vp(gp, {
          code: qp.invalid_string,
          validation: {
            includes: Tp.value,
            position: Tp.position
          },
          message: Tp.message
        }), op.pM());
        else if ("toLowerCase" === Tp.kind) pp.data = pp.data.toLowerCase();
        else if ("toUpperCase" === Tp.kind) pp.data = pp.data.toUpperCase();
        else if ("startsWith" === Tp.kind) pp.data.startsWith(Tp.value) || (gp = this._getOrReturnCtx(pp, gp), Vp(gp, {
          code: qp.invalid_string,
          validation: {
            startsWith: Tp.value
          },
          message: Tp.message
        }), op.pM());
        else if ("endsWith" === Tp.kind) pp.data.endsWith(Tp.value) || (gp = this._getOrReturnCtx(pp, gp), Vp(gp, {
          code: qp.invalid_string,
          validation: {
            endsWith: Tp.value
          },
          message: Tp.message
        }), op.pM());
        else if ("datetime" === Tp.kind) {
          oo(Tp).test(pp.data) || (gp = this._getOrReturnCtx(pp, gp), Vp(gp, {
            code: qp.invalid_string,
            validation: "datetime",
            message: Tp.message
          }), op.pM())
        } else if ("date" === Tp.kind) {
          Np.test(pp.data) || (gp = this._getOrReturnCtx(pp, gp), Vp(gp, {
            code: qp.invalid_string,
            validation: "date",
            message: Tp.message
          }), op.pM())
        } else if ("time" === Tp.kind) {
          new RegExp(`^${po(Tp)}$`).test(pp.data) || (gp = this._getOrReturnCtx(pp, gp), Vp(gp, {
            code: qp.invalid_string,
            validation: "time",
            message: Tp.message
          }), op.pM())
        } else "duration" === Tp.kind ? Qp.test(pp.data) || (gp = this._getOrReturnCtx(pp, gp), Vp(gp, {
          validation: "duration",
          code: qp.invalid_string,
          message: Tp.message
        }), op.pM()) : "ip" === Tp.kind ? go(pp.data, Tp.version) || (gp = this._getOrReturnCtx(pp, gp), Vp(gp, {
          validation: "ip",
          code: qp.invalid_string,
          message: Tp.message
        }), op.pM()) : "base64" === Tp.kind ? fp.test(pp.data) || (gp = this._getOrReturnCtx(pp, gp), Vp(gp, {
          validation: "base64",
          code: qp.invalid_string,
          message: Tp.message
        }), op.pM()) : ap.assertNever(Tp);
        return {
          status: op.value,
          value: pp.data
        }
      }
      _regex(pp, op, gp) {
        return this.refinement((op => pp.test(op)), {
          validation: op,
          code: qp.invalid_string,
          ...Mp.errToObj(gp)
        })
      }
      _addCheck(pp) {
        return new Zo({
          ...this._def,
          checks: [...this._def.checks, pp]
        })
      }
      email(pp) {
        return this._addCheck({
          kind: "email",
          ...Mp.errToObj(pp)
        })
      }
      url(pp) {
        return this._addCheck({
          kind: "url",
          ...Mp.errToObj(pp)
        })
      }
      emoji(pp) {
        return this._addCheck({
          kind: "emoji",
          ...Mp.errToObj(pp)
        })
      }
      uuid(pp) {
        return this._addCheck({
          kind: "uuid",
          ...Mp.errToObj(pp)
        })
      }
      nanoid(pp) {
        return this._addCheck({
          kind: "nanoid",
          ...Mp.errToObj(pp)
        })
      }
      cuid(pp) {
        return this._addCheck({
          kind: "cuid",
          ...Mp.errToObj(pp)
        })
      }
      cuid2(pp) {
        return this._addCheck({
          kind: "cuid2",
          ...Mp.errToObj(pp)
        })
      }
      ulid(pp) {
        return this._addCheck({
          kind: "ulid",
          ...Mp.errToObj(pp)
        })
      }
      base64(pp) {
        return this._addCheck({
          kind: "base64",
          ...Mp.errToObj(pp)
        })
      }
      ip(pp) {
        return this._addCheck({
          kind: "ip",
          ...Mp.errToObj(pp)
        })
      }
      datetime(pp) {
        var op, gp;
        return "string" === typeof pp ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: pp
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === pp || void 0 === pp ? void 0 : pp.precision) ? null : null === pp || void 0 === pp ? void 0 : pp.precision,
          offset: null !== (op = null === pp || void 0 === pp ? void 0 : pp.offset) && void 0 !== op && op,
          local: null !== (gp = null === pp || void 0 === pp ? void 0 : pp.local) && void 0 !== gp && gp,
          ...Mp.errToObj(null === pp || void 0 === pp ? void 0 : pp.message)
        })
      }
      date(pp) {
        return this._addCheck({
          kind: "date",
          message: pp
        })
      }
      time(pp) {
        return "string" === typeof pp ? this._addCheck({
          kind: "time",
          precision: null,
          message: pp
        }) : this._addCheck({
          kind: "time",
          precision: "undefined" === typeof(null === pp || void 0 === pp ? void 0 : pp.precision) ? null : null === pp || void 0 === pp ? void 0 : pp.precision,
          ...Mp.errToObj(null === pp || void 0 === pp ? void 0 : pp.message)
        })
      }
      duration(pp) {
        return this._addCheck({
          kind: "duration",
          ...Mp.errToObj(pp)
        })
      }
      regex(pp, op) {
        return this._addCheck({
          kind: "regex",
          regex: pp,
          ...Mp.errToObj(op)
        })
      }
      includes(pp, op) {
        return this._addCheck({
          kind: "includes",
          value: pp,
          position: null === op || void 0 === op ? void 0 : op.position,
          ...Mp.errToObj(null === op || void 0 === op ? void 0 : op.message)
        })
      }
      startsWith(pp, op) {
        return this._addCheck({
          kind: "startsWith",
          value: pp,
          ...Mp.errToObj(op)
        })
      }
      endsWith(pp, op) {
        return this._addCheck({
          kind: "endsWith",
          value: pp,
          ...Mp.errToObj(op)
        })
      }
      min(pp, op) {
        return this._addCheck({
          kind: "min",
          value: pp,
          ...Mp.errToObj(op)
        })
      }
      max(pp, op) {
        return this._addCheck({
          kind: "max",
          value: pp,
          ...Mp.errToObj(op)
        })
      }
      length(pp, op) {
        return this._addCheck({
          kind: "length",
          value: pp,
          ...Mp.errToObj(op)
        })
      }
      nonempty(pp) {
        return this.min(1, Mp.errToObj(pp))
      }
      trim() {
        return new Zo({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new Zo({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new Zo({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((pp => "datetime" === pp.kind))
      }
      get isDate() {
        return !!this._def.checks.find((pp => "date" === pp.kind))
      }
      get isTime() {
        return !!this._def.checks.find((pp => "time" === pp.kind))
      }
      get isDuration() {
        return !!this._def.checks.find((pp => "duration" === pp.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((pp => "email" === pp.kind))
      }
      get isURL() {
        return !!this._def.checks.find((pp => "url" === pp.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((pp => "emoji" === pp.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((pp => "uuid" === pp.kind))
      }
      get isNANOID() {
        return !!this._def.checks.find((pp => "nanoid" === pp.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((pp => "cuid" === pp.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((pp => "cuid2" === pp.kind))
      }
      get isULID() {
        return !!this._def.checks.find((pp => "ulid" === pp.kind))
      }
      get isIP() {
        return !!this._def.checks.find((pp => "ip" === pp.kind))
      }
      get isBase64() {
        return !!this._def.checks.find((pp => "base64" === pp.kind))
      }
      get minLength() {
        let pp = null;
        for (const op of this._def.checks) "min" === op.kind && (null === pp || op.value > pp) && (pp = op.value);
        return pp
      }
      get maxLength() {
        let pp = null;
        for (const op of this._def.checks) "max" === op.kind && (null === pp || op.value < pp) && (pp = op.value);
        return pp
      }
    }

    function To(pp, op) {
      const gp = (pp.toString().split(".")[1] || "").length,
        Zp = (op.toString().split(".")[1] || "").length,
        Tp = gp > Zp ? gp : Zp;
      return parseInt(pp.toFixed(Tp).replace(".", "")) % parseInt(op.toFixed(Tp).replace(".", "")) / Math.pow(10, Tp)
    }
    Zo.create = pp => {
      var op;
      return new Zo({
        checks: [],
        typeName: fo.ZodString,
        coerce: null !== (op = null === pp || void 0 === pp ? void 0 : pp.coerce) && void 0 !== op && op,
        ...cp(pp)
      })
    };
    class zo extends Gp {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(pp) {
        this._def.coerce && (pp.data = Number(pp.data));
        if (this._getType(pp) !== bp.number) {
          const op = this._getOrReturnCtx(pp);
          return Vp(op, {
            code: qp.invalid_type,
            expected: bp.number,
            received: op.parsedType
          }), Sp
        }
        let op;
        const gp = new vp;
        for (const Zp of this._def.checks)
          if ("int" === Zp.kind) ap.isInteger(pp.data) || (op = this._getOrReturnCtx(pp, op), Vp(op, {
            code: qp.invalid_type,
            expected: "integer",
            received: "float",
            message: Zp.message
          }), gp.pM());
          else if ("min" === Zp.kind) {
          (Zp.inclusive ? pp.data < Zp.value : pp.data <= Zp.value) && (op = this._getOrReturnCtx(pp, op), Vp(op, {
            code: qp.too_small,
            minimum: Zp.value,
            type: "number",
            inclusive: Zp.inclusive,
            exact: !1,
            message: Zp.message
          }), gp.pM())
        } else if ("max" === Zp.kind) {
          (Zp.inclusive ? pp.data > Zp.value : pp.data >= Zp.value) && (op = this._getOrReturnCtx(pp, op), Vp(op, {
            code: qp.too_big,
            maximum: Zp.value,
            type: "number",
            inclusive: Zp.inclusive,
            exact: !1,
            message: Zp.message
          }), gp.pM())
        } else "multipleOf" === Zp.kind ? 0 !== To(pp.data, Zp.value) && (op = this._getOrReturnCtx(pp, op), Vp(op, {
          code: qp.not_multiple_of,
          multipleOf: Zp.value,
          message: Zp.message
        }), gp.pM()) : "finite" === Zp.kind ? Number.isFinite(pp.data) || (op = this._getOrReturnCtx(pp, op), Vp(op, {
          code: qp.not_finite,
          message: Zp.message
        }), gp.pM()) : ap.assertNever(Zp);
        return {
          status: gp.value,
          value: pp.data
        }
      }
      gte(pp, op) {
        return this.setLimit("min", pp, !0, Mp.toString(op))
      }
      gt(pp, op) {
        return this.setLimit("min", pp, !1, Mp.toString(op))
      }
      lte(pp, op) {
        return this.setLimit("max", pp, !0, Mp.toString(op))
      }
      lt(pp, op) {
        return this.setLimit("max", pp, !1, Mp.toString(op))
      }
      setLimit(pp, op, gp, Zp) {
        return new zo({
          ...this._def,
          checks: [...this._def.checks, {
            kind: pp,
            value: op,
            inclusive: gp,
            message: Mp.toString(Zp)
          }]
        })
      }
      _addCheck(pp) {
        return new zo({
          ...this._def,
          checks: [...this._def.checks, pp]
        })
      }
      int(pp) {
        return this._addCheck({
          kind: "int",
          message: Mp.toString(pp)
        })
      }
      positive(pp) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: Mp.toString(pp)
        })
      }
      negative(pp) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: Mp.toString(pp)
        })
      }
      nonpositive(pp) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: Mp.toString(pp)
        })
      }
      nonnegative(pp) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: Mp.toString(pp)
        })
      }
      multipleOf(pp, op) {
        return this._addCheck({
          kind: "multipleOf",
          value: pp,
          message: Mp.toString(op)
        })
      }
      finite(pp) {
        return this._addCheck({
          kind: "finite",
          message: Mp.toString(pp)
        })
      }
      safe(pp) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: Mp.toString(pp)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: Mp.toString(pp)
        })
      }
      get minValue() {
        let pp = null;
        for (const op of this._def.checks) "min" === op.kind && (null === pp || op.value > pp) && (pp = op.value);
        return pp
      }
      get maxValue() {
        let pp = null;
        for (const op of this._def.checks) "max" === op.kind && (null === pp || op.value < pp) && (pp = op.value);
        return pp
      }
      get isInt() {
        return !!this._def.checks.find((pp => "int" === pp.kind || "multipleOf" === pp.kind && ap.isInteger(pp.value)))
      }
      get isFinite() {
        let pp = null,
          op = null;
        for (const gp of this._def.checks) {
          if ("finite" === gp.kind || "int" === gp.kind || "multipleOf" === gp.kind) return !0;
          "min" === gp.kind ? (null === op || gp.value > op) && (op = gp.value) : "max" === gp.kind && (null === pp || gp.value < pp) && (pp = gp.value)
        }
        return Number.isFinite(op) && Number.isFinite(pp)
      }
    }
    zo.create = pp => new zo({
      checks: [],
      typeName: fo.ZodNumber,
      coerce: (null === pp || void 0 === pp ? void 0 : pp.coerce) || !1,
      ...cp(pp)
    });
    class Oo extends Gp {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(pp) {
        this._def.coerce && (pp.data = BigInt(pp.data));
        if (this._getType(pp) !== bp.bigint) {
          const op = this._getOrReturnCtx(pp);
          return Vp(op, {
            code: qp.invalid_type,
            expected: bp.bigint,
            received: op.parsedType
          }), Sp
        }
        let op;
        const gp = new vp;
        for (const Zp of this._def.checks)
          if ("min" === Zp.kind) {
            (Zp.inclusive ? pp.data < Zp.value : pp.data <= Zp.value) && (op = this._getOrReturnCtx(pp, op), Vp(op, {
              code: qp.too_small,
              type: "bigint",
              minimum: Zp.value,
              inclusive: Zp.inclusive,
              message: Zp.message
            }), gp.pM())
          } else if ("max" === Zp.kind) {
          (Zp.inclusive ? pp.data > Zp.value : pp.data >= Zp.value) && (op = this._getOrReturnCtx(pp, op), Vp(op, {
            code: qp.too_big,
            type: "bigint",
            maximum: Zp.value,
            inclusive: Zp.inclusive,
            message: Zp.message
          }), gp.pM())
        } else "multipleOf" === Zp.kind ? pp.data % Zp.value !== BigInt(0) && (op = this._getOrReturnCtx(pp, op), Vp(op, {
          code: qp.not_multiple_of,
          multipleOf: Zp.value,
          message: Zp.message
        }), gp.pM()) : ap.assertNever(Zp);
        return {
          status: gp.value,
          value: pp.data
        }
      }
      gte(pp, op) {
        return this.setLimit("min", pp, !0, Mp.toString(op))
      }
      gt(pp, op) {
        return this.setLimit("min", pp, !1, Mp.toString(op))
      }
      lte(pp, op) {
        return this.setLimit("max", pp, !0, Mp.toString(op))
      }
      lt(pp, op) {
        return this.setLimit("max", pp, !1, Mp.toString(op))
      }
      setLimit(pp, op, gp, Zp) {
        return new Oo({
          ...this._def,
          checks: [...this._def.checks, {
            kind: pp,
            value: op,
            inclusive: gp,
            message: Mp.toString(Zp)
          }]
        })
      }
      _addCheck(pp) {
        return new Oo({
          ...this._def,
          checks: [...this._def.checks, pp]
        })
      }
      positive(pp) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: Mp.toString(pp)
        })
      }
      negative(pp) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: Mp.toString(pp)
        })
      }
      nonpositive(pp) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: Mp.toString(pp)
        })
      }
      nonnegative(pp) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: Mp.toString(pp)
        })
      }
      multipleOf(pp, op) {
        return this._addCheck({
          kind: "multipleOf",
          value: pp,
          message: Mp.toString(op)
        })
      }
      get minValue() {
        let pp = null;
        for (const op of this._def.checks) "min" === op.kind && (null === pp || op.value > pp) && (pp = op.value);
        return pp
      }
      get maxValue() {
        let pp = null;
        for (const op of this._def.checks) "max" === op.kind && (null === pp || op.value < pp) && (pp = op.value);
        return pp
      }
    }
    Oo.create = pp => {
      var op;
      return new Oo({
        checks: [],
        typeName: fo.ZodBigInt,
        coerce: null !== (op = null === pp || void 0 === pp ? void 0 : pp.coerce) && void 0 !== op && op,
        ...cp(pp)
      })
    };
    class Do extends Gp {
      _parse(pp) {
        this._def.coerce && (pp.data = Boolean(pp.data));
        if (this._getType(pp) !== bp.boolean) {
          const op = this._getOrReturnCtx(pp);
          return Vp(op, {
            code: qp.invalid_type,
            expected: bp.boolean,
            received: op.parsedType
          }), Sp
        }
        return Fp(pp.data)
      }
    }
    Do.create = pp => new Do({
      typeName: fo.ZodBoolean,
      coerce: (null === pp || void 0 === pp ? void 0 : pp.coerce) || !1,
      ...cp(pp)
    });
    class ao extends Gp {
      _parse(pp) {
        this._def.coerce && (pp.data = new Date(pp.data));
        if (this._getType(pp) !== bp.date) {
          const op = this._getOrReturnCtx(pp);
          return Vp(op, {
            code: qp.invalid_type,
            expected: bp.date,
            received: op.parsedType
          }), Sp
        }
        if (isNaN(pp.data.getTime())) {
          return Vp(this._getOrReturnCtx(pp), {
            code: qp.invalid_date
          }), Sp
        }
        const op = new vp;
        let gp;
        for (const Zp of this._def.checks) "min" === Zp.kind ? pp.data.getTime() < Zp.value && (gp = this._getOrReturnCtx(pp, gp), Vp(gp, {
          code: qp.too_small,
          message: Zp.message,
          inclusive: !0,
          exact: !1,
          minimum: Zp.value,
          type: "date"
        }), op.pM()) : "max" === Zp.kind ? pp.data.getTime() > Zp.value && (gp = this._getOrReturnCtx(pp, gp), Vp(gp, {
          code: qp.too_big,
          message: Zp.message,
          inclusive: !0,
          exact: !1,
          maximum: Zp.value,
          type: "date"
        }), op.pM()) : ap.assertNever(Zp);
        return {
          status: op.value,
          value: new Date(pp.data.getTime())
        }
      }
      _addCheck(pp) {
        return new ao({
          ...this._def,
          checks: [...this._def.checks, pp]
        })
      }
      min(pp, op) {
        return this._addCheck({
          kind: "min",
          value: pp.getTime(),
          message: Mp.toString(op)
        })
      }
      max(pp, op) {
        return this._addCheck({
          kind: "max",
          value: pp.getTime(),
          message: Mp.toString(op)
        })
      }
      get minDate() {
        let pp = null;
        for (const op of this._def.checks) "min" === op.kind && (null === pp || op.value > pp) && (pp = op.value);
        return null != pp ? new Date(pp) : null
      }
      get maxDate() {
        let pp = null;
        for (const op of this._def.checks) "max" === op.kind && (null === pp || op.value < pp) && (pp = op.value);
        return null != pp ? new Date(pp) : null
      }
    }
    ao.create = pp => new ao({
      checks: [],
      coerce: (null === pp || void 0 === pp ? void 0 : pp.coerce) || !1,
      typeName: fo.ZodDate,
      ...cp(pp)
    });
    class Bo extends Gp {
      _parse(pp) {
        if (this._getType(pp) !== bp.symbol) {
          const op = this._getOrReturnCtx(pp);
          return Vp(op, {
            code: qp.invalid_type,
            expected: bp.symbol,
            received: op.parsedType
          }), Sp
        }
        return Fp(pp.data)
      }
    }
    Bo.create = pp => new Bo({
      typeName: fo.ZodSymbol,
      ...cp(pp)
    });
    class Io extends Gp {
      _parse(pp) {
        if (this._getType(pp) !== bp.undefined) {
          const op = this._getOrReturnCtx(pp);
          return Vp(op, {
            code: qp.invalid_type,
            expected: bp.undefined,
            received: op.parsedType
          }), Sp
        }
        return Fp(pp.data)
      }
    }
    Io.create = pp => new Io({
      typeName: fo.ZodUndefined,
      ...cp(pp)
    });
    class bo extends Gp {
      _parse(pp) {
        if (this._getType(pp) !== bp.null) {
          const op = this._getOrReturnCtx(pp);
          return Vp(op, {
            code: qp.invalid_type,
            expected: bp.null,
            received: op.parsedType
          }), Sp
        }
        return Fp(pp.data)
      }
    }
    bo.create = pp => new bo({
      typeName: fo.ZodNull,
      ...cp(pp)
    });
    class jo extends Gp {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(pp) {
        return Fp(pp.data)
      }
    }
    jo.create = pp => new jo({
      typeName: fo.ZodAny,
      ...cp(pp)
    });
    class qo extends Gp {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(pp) {
        return Fp(pp.data)
      }
    }
    qo.create = pp => new qo({
      typeName: fo.ZodUnknown,
      ...cp(pp)
    });
    class Co extends Gp {
      _parse(pp) {
        const op = this._getOrReturnCtx(pp);
        return Vp(op, {
          code: qp.invalid_type,
          expected: bp.never,
          received: op.parsedType
        }), Sp
      }
    }
    Co.create = pp => new Co({
      typeName: fo.ZodNever,
      ...cp(pp)
    });
    class io extends Gp {
      _parse(pp) {
        if (this._getType(pp) !== bp.undefined) {
          const op = this._getOrReturnCtx(pp);
          return Vp(op, {
            code: qp.invalid_type,
            expected: bp.void,
            received: op.parsedType
          }), Sp
        }
        return Fp(pp.data)
      }
    }
    io.create = pp => new io({
      typeName: fo.ZodVoid,
      ...cp(pp)
    });
    class Uo extends Gp {
      _parse(pp) {
        const {
          ctx: op,
          status: gp
        } = this._processInputParams(pp), Zp = this._def;
        if (op.parsedType !== bp.array) return Vp(op, {
          code: qp.invalid_type,
          expected: bp.array,
          received: op.parsedType
        }), Sp;
        if (null !== Zp.exactLength) {
          const pp = op.data.length > Zp.exactLength.value,
            Tp = op.data.length < Zp.exactLength.value;
          (pp || Tp) && (Vp(op, {
            code: pp ? qp.too_big : qp.too_small,
            minimum: Tp ? Zp.exactLength.value : void 0,
            maximum: pp ? Zp.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: Zp.exactLength.message
          }), gp.pM())
        }
        if (null !== Zp.minLength && op.data.length < Zp.minLength.value && (Vp(op, {
            code: qp.too_small,
            minimum: Zp.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: Zp.minLength.message
          }), gp.pM()), null !== Zp.maxLength && op.data.length > Zp.maxLength.value && (Vp(op, {
            code: qp.too_big,
            maximum: Zp.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: Zp.maxLength.message
          }), gp.pM()), op.common.async) return Promise.all([...op.data].map(((pp, gp) => Zp.type._parseAsync(new mp(op, pp, op.path, gp))))).then((pp => vp.mergeArray(gp, pp)));
        const Tp = [...op.data].map(((pp, gp) => Zp.type._parseSync(new mp(op, pp, op.path, gp))));
        return vp.mergeArray(gp, Tp)
      }
      get element() {
        return this._def.type
      }
      min(pp, op) {
        return new Uo({
          ...this._def,
          minLength: {
            value: pp,
            message: Mp.toString(op)
          }
        })
      }
      max(pp, op) {
        return new Uo({
          ...this._def,
          maxLength: {
            value: pp,
            message: Mp.toString(op)
          }
        })
      }
      length(pp, op) {
        return new Uo({
          ...this._def,
          exactLength: {
            value: pp,
            message: Mp.toString(op)
          }
        })
      }
      nonempty(pp) {
        return this.min(1, pp)
      }
    }

    function ro(pp) {
      if (pp instanceof Vo) {
        const op = {};
        for (const gp in pp.shape) {
          const Zp = pp.shape[gp];
          op[gp] = wo.create(ro(Zp))
        }
        return new Vo({
          ...pp._def,
          shape: () => op
        })
      }
      return pp instanceof Uo ? new Uo({
        ...pp._def,
        type: ro(pp.element)
      }) : pp instanceof wo ? wo.create(ro(pp.unwrap())) : pp instanceof Po ? Po.create(ro(pp.unwrap())) : pp instanceof yo ? yo.create(pp.items.map((pp => ro(pp)))) : pp
    }
    Uo.create = (pp, op) => new Uo({
      type: pp,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: fo.ZodArray,
      ...cp(op)
    });
    class Vo extends Gp {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const pp = this._def.shape(),
          op = ap.objectKeys(pp);
        return this._cached = {
          shape: pp,
          keys: op
        }
      }
      _parse(pp) {
        if (this._getType(pp) !== bp.object) {
          const op = this._getOrReturnCtx(pp);
          return Vp(op, {
            code: qp.invalid_type,
            expected: bp.object,
            received: op.parsedType
          }), Sp
        }
        const {
          status: op,
          ctx: gp
        } = this._processInputParams(pp), {
          shape: Zp,
          keys: Tp
        } = this._getCached(), zp = [];
        if (!(this._def.catchall instanceof Co && "strip" === this._def.unknownKeys))
          for (const Dp in gp.data) Tp.includes(Dp) || zp.push(Dp);
        const Op = [];
        for (const Dp of Tp) {
          const pp = Zp[Dp],
            op = gp.data[Dp];
          Op.push({
            key: {
              status: "valid",
              value: Dp
            },
            value: pp._parse(new mp(gp, op, gp.path, Dp)),
            alwaysSet: Dp in gp.data
          })
        }
        if (this._def.catchall instanceof Co) {
          const pp = this._def.unknownKeys;
          if ("passthrough" === pp)
            for (const op of zp) Op.push({
              key: {
                status: "valid",
                value: op
              },
              value: {
                status: "valid",
                value: gp.data[op]
              }
            });
          else if ("strict" === pp) zp.length > 0 && (Vp(gp, {
            code: qp.unrecognized_keys,
            keys: zp
          }), op.pM());
          else if ("strip" !== pp) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const pp = this._def.catchall;
          for (const op of zp) {
            const Zp = gp.data[op];
            Op.push({
              key: {
                status: "valid",
                value: op
              },
              value: pp._parse(new mp(gp, Zp, gp.path, op)),
              alwaysSet: op in gp.data
            })
          }
        }
        return gp.common.async ? Promise.resolve().then((async () => {
          const pp = [];
          for (const op of Op) {
            const gp = await op.key,
              Zp = await op.value;
            pp.push({
              key: gp,
              value: Zp,
              alwaysSet: op.alwaysSet
            })
          }
          return pp
        })).then((pp => vp.mergeObjectSync(op, pp))) : vp.mergeObjectSync(op, Op)
      }
      get shape() {
        return this._def.shape()
      }
      strict(pp) {
        return Mp.errToObj, new Vo({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== pp ? {
            errorMap: (op, gp) => {
              var Zp, Tp, zp, Op;
              const Dp = null !== (zp = null === (Tp = (Zp = this._def).errorMap) || void 0 === Tp ? void 0 : Tp.call(Zp, op, gp).message) && void 0 !== zp ? zp : gp.defaultError;
              return "unrecognized_keys" === op.code ? {
                message: null !== (Op = Mp.errToObj(pp).message) && void 0 !== Op ? Op : Dp
              } : {
                message: Dp
              }
            }
          } : {}
        })
      }
      strip() {
        return new Vo({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new Vo({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(pp) {
        return new Vo({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...pp
          })
        })
      }
      merge(pp) {
        return new Vo({
          unknownKeys: pp._def.unknownKeys,
          catchall: pp._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...pp._def.shape()
          }),
          typeName: fo.ZodObject
        })
      }
      setKey(pp, op) {
        return this.augment({
          [pp]: op
        })
      }
      catchall(pp) {
        return new Vo({
          ...this._def,
          catchall: pp
        })
      }
      hb(pp) {
        const op = {};
        return ap.objectKeys(pp).forEach((gp => {
          pp[gp] && this.shape[gp] && (op[gp] = this.shape[gp])
        })), new Vo({
          ...this._def,
          shape: () => op
        })
      }
      omit(pp) {
        const op = {};
        return ap.objectKeys(this.shape).forEach((gp => {
          pp[gp] || (op[gp] = this.shape[gp])
        })), new Vo({
          ...this._def,
          shape: () => op
        })
      }
      deepPartial() {
        return ro(this)
      }
      partial(pp) {
        const op = {};
        return ap.objectKeys(this.shape).forEach((gp => {
          const Zp = this.shape[gp];
          pp && !pp[gp] ? op[gp] = Zp : op[gp] = Zp.optional()
        })), new Vo({
          ...this._def,
          shape: () => op
        })
      }
      required(pp) {
        const op = {};
        return ap.objectKeys(this.shape).forEach((gp => {
          if (pp && !pp[gp]) op[gp] = this.shape[gp];
          else {
            let pp = this.shape[gp];
            for (; pp instanceof wo;) pp = pp._def.innerType;
            op[gp] = pp
          }
        })), new Vo({
          ...this._def,
          shape: () => op
        })
      }
      keyof() {
        return Xo(ap.objectKeys(this.shape))
      }
    }
    Vo.create = (pp, op) => new Vo({
      shape: () => pp,
      unknownKeys: "strip",
      catchall: Co.create(),
      typeName: fo.ZodObject,
      ...cp(op)
    }), Vo.strictCreate = (pp, op) => new Vo({
      shape: () => pp,
      unknownKeys: "strict",
      catchall: Co.create(),
      typeName: fo.ZodObject,
      ...cp(op)
    }), Vo.lazycreate = (pp, op) => new Vo({
      shape: pp,
      unknownKeys: "strip",
      catchall: Co.create(),
      typeName: fo.ZodObject,
      ...cp(op)
    });
    class vo extends Gp {
      _parse(pp) {
        const {
          ctx: op
        } = this._processInputParams(pp), gp = this._def.options;
        if (op.common.async) return Promise.all(gp.map((async pp => {
          const gp = {
            ...op,
            common: {
              ...op.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await pp._parseAsync({
              data: op.data,
              path: op.path,
              parent: gp
            }),
            ctx: gp
          }
        }))).then((function(pp) {
          for (const op of pp)
            if ("valid" === op.result.status) return op.result;
          for (const Zp of pp)
            if ("pM" === Zp.result.status) return op.common.issues.push(...Zp.ctx.common.issues), Zp.result;
          const gp = pp.map((pp => new Cp(pp.ctx.common.issues)));
          return Vp(op, {
            code: qp.invalid_union,
            unionErrors: gp
          }), Sp
        }));
        {
          let pp;
          const Zp = [];
          for (const zp of gp) {
            const gp = {
                ...op,
                common: {
                  ...op.common,
                  issues: []
                },
                parent: null
              },
              Tp = zp._parseSync({
                data: op.data,
                path: op.path,
                parent: gp
              });
            if ("valid" === Tp.status) return Tp;
            "pM" !== Tp.status || pp || (pp = {
              result: Tp,
              ctx: gp
            }), gp.common.issues.length && Zp.push(gp.common.issues)
          }
          if (pp) return op.common.issues.push(...pp.ctx.common.issues), pp.result;
          const Tp = Zp.map((pp => new Cp(pp)));
          return Vp(op, {
            code: qp.invalid_union,
            unionErrors: Tp
          }), Sp
        }
      }
      get options() {
        return this._def.options
      }
    }
    vo.create = (pp, op) => new vo({
      options: pp,
      typeName: fo.ZodUnion,
      ...cp(op)
    });
    const So = pp => pp instanceof Mo ? So(pp.schema) : pp instanceof Go ? So(pp.innerType()) : pp instanceof no ? [pp.value] : pp instanceof mo ? pp.options : pp instanceof Wo ? ap.objectValues(pp.enum) : pp instanceof Ho ? So(pp._def.innerType) : pp instanceof Io ? [void 0] : pp instanceof bo ? [null] : pp instanceof wo ? [void 0, ...So(pp.unwrap())] : pp instanceof Po ? [null, ...So(pp.unwrap())] : pp instanceof Qo || pp instanceof ho ? So(pp.unwrap()) : pp instanceof uo ? So(pp._def.innerType) : [];
    class Ro extends Gp {
      _parse(pp) {
        const {
          ctx: op
        } = this._processInputParams(pp);
        if (op.parsedType !== bp.object) return Vp(op, {
          code: qp.invalid_type,
          expected: bp.object,
          received: op.parsedType
        }), Sp;
        const gp = this.discriminator,
          Zp = op.data[gp],
          Tp = this.optionsMap.get(Zp);
        return Tp ? op.common.async ? Tp._parseAsync({
          data: op.data,
          path: op.path,
          parent: op
        }) : Tp._parseSync({
          data: op.data,
          path: op.path,
          parent: op
        }) : (Vp(op, {
          code: qp.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [gp]
        }), Sp)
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
      static create(pp, op, gp) {
        const Zp = new Map;
        for (const Tp of op) {
          const op = So(Tp.shape[pp]);
          if (!op.length) throw new Error(`A discriminator value for key \`${pp}\` could not be extracted from all schema options`);
          for (const gp of op) {
            if (Zp.has(gp)) throw new Error(`Discriminator property ${String(pp)} has duplicate value ${String(gp)}`);
            Zp.set(gp, Tp)
          }
        }
        return new Ro({
          typeName: fo.ZodDiscriminatedUnion,
          discriminator: pp,
          options: op,
          optionsMap: Zp,
          ...cp(gp)
        })
      }
    }

    function Fo(pp, op) {
      const gp = jp(pp),
        Zp = jp(op);
      if (pp === op) return {
        valid: !0,
        data: pp
      };
      if (gp === bp.object && Zp === bp.object) {
        const gp = ap.objectKeys(op),
          Zp = ap.objectKeys(pp).filter((pp => -1 !== gp.indexOf(pp))),
          Tp = {
            ...pp,
            ...op
          };
        for (const zp of Zp) {
          const gp = Fo(pp[zp], op[zp]);
          if (!gp.valid) return {
            valid: !1
          };
          Tp[zp] = gp.data
        }
        return {
          valid: !0,
          data: Tp
        }
      }
      if (gp === bp.array && Zp === bp.array) {
        if (pp.length !== op.length) return {
          valid: !1
        };
        const gp = [];
        for (let Zp = 0; Zp < pp.length; Zp++) {
          const Tp = Fo(pp[Zp], op[Zp]);
          if (!Tp.valid) return {
            valid: !1
          };
          gp.push(Tp.data)
        }
        return {
          valid: !0,
          data: gp
        }
      }
      return gp === bp.date && Zp === bp.date && +pp === +op ? {
        valid: !0,
        data: pp
      } : {
        valid: !1
      }
    }
    class Ao extends Gp {
      _parse(pp) {
        const {
          status: op,
          ctx: gp
        } = this._processInputParams(pp), Zp = (pp, Zp) => {
          if (Ap(pp) || Ap(Zp)) return Sp;
          const Tp = Fo(pp.value, Zp.value);
          return Tp.valid ? ((yp(pp) || yp(Zp)) && op.pM(), {
            status: op.value,
            value: Tp.data
          }) : (Vp(gp, {
            code: qp.invalid_intersection_types
          }), Sp)
        };
        return gp.common.async ? Promise.all([this._def.left._parseAsync({
          data: gp.data,
          path: gp.path,
          parent: gp
        }), this._def.right._parseAsync({
          data: gp.data,
          path: gp.path,
          parent: gp
        })]).then((pp => {
          let [op, gp] = pp;
          return Zp(op, gp)
        })) : Zp(this._def.left._parseSync({
          data: gp.data,
          path: gp.path,
          parent: gp
        }), this._def.right._parseSync({
          data: gp.data,
          path: gp.path,
          parent: gp
        }))
      }
    }
    Ao.create = (pp, op, gp) => new Ao({
      left: pp,
      right: op,
      typeName: fo.ZodIntersection,
      ...cp(gp)
    });
    class yo extends Gp {
      _parse(pp) {
        const {
          status: op,
          ctx: gp
        } = this._processInputParams(pp);
        if (gp.parsedType !== bp.array) return Vp(gp, {
          code: qp.invalid_type,
          expected: bp.array,
          received: gp.parsedType
        }), Sp;
        if (gp.data.length < this._def.items.length) return Vp(gp, {
          code: qp.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), Sp;
        !this._def.rest && gp.data.length > this._def.items.length && (Vp(gp, {
          code: qp.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), op.pM());
        const Zp = [...gp.data].map(((pp, op) => {
          const Zp = this._def.items[op] || this._def.rest;
          return Zp ? Zp._parse(new mp(gp, pp, gp.path, op)) : null
        })).filter((pp => !!pp));
        return gp.common.async ? Promise.all(Zp).then((pp => vp.mergeArray(op, pp))) : vp.mergeArray(op, Zp)
      }
      get items() {
        return this._def.items
      }
      rest(pp) {
        return new yo({
          ...this._def,
          rest: pp
        })
      }
    }
    yo.create = (pp, op) => {
      if (!Array.isArray(pp)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new yo({
        items: pp,
        typeName: fo.ZodTuple,
        rest: null,
        ...cp(op)
      })
    };
    class so extends Gp {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(pp) {
        const {
          status: op,
          ctx: gp
        } = this._processInputParams(pp);
        if (gp.parsedType !== bp.object) return Vp(gp, {
          code: qp.invalid_type,
          expected: bp.object,
          received: gp.parsedType
        }), Sp;
        const Zp = [],
          Tp = this._def.keyType,
          zp = this._def.valueType;
        for (const Op in gp.data) Zp.push({
          key: Tp._parse(new mp(gp, Op, gp.path, Op)),
          value: zp._parse(new mp(gp, gp.data[Op], gp.path, Op)),
          alwaysSet: Op in gp.data
        });
        return gp.common.async ? vp.mergeObjectAsync(op, Zp) : vp.mergeObjectSync(op, Zp)
      }
      get element() {
        return this._def.valueType
      }
      static create(pp, op, gp) {
        return new so(op instanceof Gp ? {
          keyType: pp,
          valueType: op,
          typeName: fo.ZodRecord,
          ...cp(gp)
        } : {
          keyType: Zo.create(),
          valueType: pp,
          typeName: fo.ZodRecord,
          ...cp(op)
        })
      }
    }
    class Jo extends Gp {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(pp) {
        const {
          status: op,
          ctx: gp
        } = this._processInputParams(pp);
        if (gp.parsedType !== bp.map) return Vp(gp, {
          code: qp.invalid_type,
          expected: bp.map,
          received: gp.parsedType
        }), Sp;
        const Zp = this._def.keyType,
          Tp = this._def.valueType,
          zp = [...gp.data.entries()].map(((pp, op) => {
            let [zp, Op] = pp;
            return {
              key: Zp._parse(new mp(gp, zp, gp.path, [op, "key"])),
              value: Tp._parse(new mp(gp, Op, gp.path, [op, "value"]))
            }
          }));
        if (gp.common.async) {
          const pp = new Map;
          return Promise.resolve().then((async () => {
            for (const gp of zp) {
              const Zp = await gp.key,
                Tp = await gp.value;
              if ("aborted" === Zp.status || "aborted" === Tp.status) return Sp;
              "pM" !== Zp.status && "pM" !== Tp.status || op.pM(), pp.set(Zp.value, Tp.value)
            }
            return {
              status: op.value,
              value: pp
            }
          }))
        } {
          const pp = new Map;
          for (const gp of zp) {
            const Zp = gp.key,
              Tp = gp.value;
            if ("aborted" === Zp.status || "aborted" === Tp.status) return Sp;
            "pM" !== Zp.status && "pM" !== Tp.status || op.pM(), pp.set(Zp.value, Tp.value)
          }
          return {
            status: op.value,
            value: pp
          }
        }
      }
    }
    Jo.create = (pp, op, gp) => new Jo({
      valueType: op,
      keyType: pp,
      typeName: fo.ZodMap,
      ...cp(gp)
    });
    class Lo extends Gp {
      _parse(pp) {
        const {
          status: op,
          ctx: gp
        } = this._processInputParams(pp);
        if (gp.parsedType !== bp.set) return Vp(gp, {
          code: qp.invalid_type,
          expected: bp.set,
          received: gp.parsedType
        }), Sp;
        const Zp = this._def;
        null !== Zp.minSize && gp.data.size < Zp.minSize.value && (Vp(gp, {
          code: qp.too_small,
          minimum: Zp.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: Zp.minSize.message
        }), op.pM()), null !== Zp.maxSize && gp.data.size > Zp.maxSize.value && (Vp(gp, {
          code: qp.too_big,
          maximum: Zp.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: Zp.maxSize.message
        }), op.pM());
        const Tp = this._def.valueType;

        function zp(pp) {
          const gp = new Set;
          for (const Zp of pp) {
            if ("aborted" === Zp.status) return Sp;
            "pM" === Zp.status && op.pM(), gp.add(Zp.value)
          }
          return {
            status: op.value,
            value: gp
          }
        }
        const Op = [...gp.data.values()].map(((pp, op) => Tp._parse(new mp(gp, pp, gp.path, op))));
        return gp.common.async ? Promise.all(Op).then((pp => zp(pp))) : zp(Op)
      }
      min(pp, op) {
        return new Lo({
          ...this._def,
          minSize: {
            value: pp,
            message: Mp.toString(op)
          }
        })
      }
      max(pp, op) {
        return new Lo({
          ...this._def,
          maxSize: {
            value: pp,
            message: Mp.toString(op)
          }
        })
      }
      size(pp, op) {
        return this.min(pp, op).max(pp, op)
      }
      nonempty(pp) {
        return this.min(1, pp)
      }
    }
    Lo.create = (pp, op) => new Lo({
      valueType: pp,
      minSize: null,
      maxSize: null,
      typeName: fo.ZodSet,
      ...cp(op)
    });
    class ko extends Gp {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(pp) {
        const {
          ctx: op
        } = this._processInputParams(pp);
        if (op.parsedType !== bp.function) return Vp(op, {
          code: qp.invalid_type,
          expected: bp.function,
          received: op.parsedType
        }), Sp;

        function gp(pp, gp) {
          return dp({
            data: pp,
            path: op.path,
            errorMaps: [op.common.contextualErrorMap, op.schemaErrorMap, rp(), ip].filter((pp => !!pp)),
            issueData: {
              code: qp.invalid_arguments,
              argumentsError: gp
            }
          })
        }

        function Zp(pp, gp) {
          return dp({
            data: pp,
            path: op.path,
            errorMaps: [op.common.contextualErrorMap, op.schemaErrorMap, rp(), ip].filter((pp => !!pp)),
            issueData: {
              code: qp.invalid_return_type,
              returnTypeError: gp
            }
          })
        }
        const Tp = {
            errorMap: op.common.contextualErrorMap
          },
          zp = op.data;
        if (this._def.returns instanceof co) {
          const pp = this;
          return Fp((async function() {
            for (var op = arguments.length, Op = new Array(op), Dp = 0; Dp < op; Dp++) Op[Dp] = arguments[Dp];
            const ap = new Cp([]),
              Bp = await pp._def.args.parseAsync(Op, Tp).catch((pp => {
                throw ap.addIssue(gp(Op, pp)), ap
              })),
              Ip = await Reflect.apply(zp, this, Bp);
            return await pp._def.returns._def.type.parseAsync(Ip, Tp).catch((pp => {
              throw ap.addIssue(Zp(Ip, pp)), ap
            }))
          }))
        } {
          const pp = this;
          return Fp((function() {
            for (var op = arguments.length, Op = new Array(op), Dp = 0; Dp < op; Dp++) Op[Dp] = arguments[Dp];
            const ap = pp._def.args.safeParse(Op, Tp);
            if (!ap.success) throw new Cp([gp(Op, ap.error)]);
            const Bp = Reflect.apply(zp, this, ap.data),
              Ip = pp._def.returns.safeParse(Bp, Tp);
            if (!Ip.success) throw new Cp([Zp(Bp, Ip.error)]);
            return Ip.data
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
        for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
        return new ko({
          ...this._def,
          args: yo.create(op).rest(qo.create())
        })
      }
      returns(pp) {
        return new ko({
          ...this._def,
          returns: pp
        })
      }
      implement(pp) {
        return this.parse(pp)
      }
      strictImplement(pp) {
        return this.parse(pp)
      }
      static create(pp, op, gp) {
        return new ko({
          args: pp || yo.create([]).rest(qo.create()),
          returns: op || qo.create(),
          typeName: fo.ZodFunction,
          ...cp(gp)
        })
      }
    }
    class Mo extends Gp {
      get schema() {
        return this._def.getter()
      }
      _parse(pp) {
        const {
          ctx: op
        } = this._processInputParams(pp);
        return this._def.getter()._parse({
          data: op.data,
          path: op.path,
          parent: op
        })
      }
    }
    Mo.create = (pp, op) => new Mo({
      getter: pp,
      typeName: fo.ZodLazy,
      ...cp(op)
    });
    class no extends Gp {
      _parse(pp) {
        if (pp.data !== this._def.value) {
          const op = this._getOrReturnCtx(pp);
          return Vp(op, {
            received: op.data,
            code: qp.invalid_literal,
            expected: this._def.value
          }), Sp
        }
        return {
          status: "valid",
          value: pp.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function Xo(pp, op) {
      return new mo({
        values: pp,
        typeName: fo.ZodEnum,
        ...cp(op)
      })
    }
    no.create = (pp, op) => new no({
      value: pp,
      typeName: fo.ZodLiteral,
      ...cp(op)
    });
    class mo extends Gp {
      constructor() {
        super(...arguments), np.set(this, void 0)
      }
      _parse(pp) {
        if ("string" !== typeof pp.data) {
          const op = this._getOrReturnCtx(pp),
            gp = this._def.values;
          return Vp(op, {
            expected: ap.joinValues(gp),
            received: op.parsedType,
            code: qp.invalid_type
          }), Sp
        }
        if (Lp(this, np) || kp(this, np, new Set(this._def.values)), !Lp(this, np).has(pp.data)) {
          const op = this._getOrReturnCtx(pp),
            gp = this._def.values;
          return Vp(op, {
            received: op.data,
            code: qp.invalid_enum_value,
            options: gp
          }), Sp
        }
        return Fp(pp.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const pp = {};
        for (const op of this._def.values) pp[op] = op;
        return pp
      }
      get Values() {
        const pp = {};
        for (const op of this._def.values) pp[op] = op;
        return pp
      }
      get Enum() {
        const pp = {};
        for (const op of this._def.values) pp[op] = op;
        return pp
      }
      extract(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return mo.create(pp, {
          ...this._def,
          ...op
        })
      }
      exclude(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return mo.create(this.options.filter((op => !pp.includes(op))), {
          ...this._def,
          ...op
        })
      }
    }
    np = new WeakMap, mo.create = Xo;
    class Wo extends Gp {
      constructor() {
        super(...arguments), Xp.set(this, void 0)
      }
      _parse(pp) {
        const op = ap.getValidEnumValues(this._def.values),
          gp = this._getOrReturnCtx(pp);
        if (gp.parsedType !== bp.string && gp.parsedType !== bp.number) {
          const pp = ap.objectValues(op);
          return Vp(gp, {
            expected: ap.joinValues(pp),
            received: gp.parsedType,
            code: qp.invalid_type
          }), Sp
        }
        if (Lp(this, Xp) || kp(this, Xp, new Set(ap.getValidEnumValues(this._def.values))), !Lp(this, Xp).has(pp.data)) {
          const pp = ap.objectValues(op);
          return Vp(gp, {
            received: gp.data,
            code: qp.invalid_enum_value,
            options: pp
          }), Sp
        }
        return Fp(pp.data)
      }
      get enum() {
        return this._def.values
      }
    }
    Xp = new WeakMap, Wo.create = (pp, op) => new Wo({
      values: pp,
      typeName: fo.ZodNativeEnum,
      ...cp(op)
    });
    class co extends Gp {
      unwrap() {
        return this._def.type
      }
      _parse(pp) {
        const {
          ctx: op
        } = this._processInputParams(pp);
        if (op.parsedType !== bp.promise && !1 === op.common.async) return Vp(op, {
          code: qp.invalid_type,
          expected: bp.promise,
          received: op.parsedType
        }), Sp;
        const gp = op.parsedType === bp.promise ? op.data : Promise.resolve(op.data);
        return Fp(gp.then((pp => this._def.type.parseAsync(pp, {
          path: op.path,
          errorMap: op.common.contextualErrorMap
        }))))
      }
    }
    co.create = (pp, op) => new co({
      type: pp,
      typeName: fo.ZodPromise,
      ...cp(op)
    });
    class Go extends Gp {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === fo.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(pp) {
        const {
          status: op,
          ctx: gp
        } = this._processInputParams(pp), Zp = this._def.effect || null, Tp = {
          addIssue: pp => {
            Vp(gp, pp), pp.fatal ? op.abort() : op.pM()
          },
          get path() {
            return gp.path
          }
        };
        if (Tp.addIssue = Tp.addIssue.bind(Tp), "preprocess" === Zp.type) {
          const pp = Zp.transform(gp.data, Tp);
          if (gp.common.async) return Promise.resolve(pp).then((async pp => {
            if ("aborted" === op.value) return Sp;
            const Zp = await this._def.schema._parseAsync({
              data: pp,
              path: gp.path,
              parent: gp
            });
            return "aborted" === Zp.status ? Sp : "pM" === Zp.status || "pM" === op.value ? Rp(Zp.value) : Zp
          }));
          {
            if ("aborted" === op.value) return Sp;
            const Zp = this._def.schema._parseSync({
              data: pp,
              path: gp.path,
              parent: gp
            });
            return "aborted" === Zp.status ? Sp : "pM" === Zp.status || "pM" === op.value ? Rp(Zp.value) : Zp
          }
        }
        if ("refinement" === Zp.type) {
          const pp = pp => {
            const op = Zp.refinement(pp, Tp);
            if (gp.common.async) return Promise.resolve(op);
            if (op instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return pp
          };
          if (!1 === gp.common.async) {
            const Zp = this._def.schema._parseSync({
              data: gp.data,
              path: gp.path,
              parent: gp
            });
            return "aborted" === Zp.status ? Sp : ("pM" === Zp.status && op.pM(), pp(Zp.value), {
              status: op.value,
              value: Zp.value
            })
          }
          return this._def.schema._parseAsync({
            data: gp.data,
            path: gp.path,
            parent: gp
          }).then((gp => "aborted" === gp.status ? Sp : ("pM" === gp.status && op.pM(), pp(gp.value).then((() => ({
            status: op.value,
            value: gp.value
          }))))))
        }
        if ("transform" === Zp.type) {
          if (!1 === gp.common.async) {
            const pp = this._def.schema._parseSync({
              data: gp.data,
              path: gp.path,
              parent: gp
            });
            if (!sp(pp)) return pp;
            const zp = Zp.transform(pp.value, Tp);
            if (zp instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: op.value,
              value: zp
            }
          }
          return this._def.schema._parseAsync({
            data: gp.data,
            path: gp.path,
            parent: gp
          }).then((pp => sp(pp) ? Promise.resolve(Zp.transform(pp.value, Tp)).then((pp => ({
            status: op.value,
            value: pp
          }))) : pp))
        }
        ap.assertNever(Zp)
      }
    }
    Go.create = (pp, op, gp) => new Go({
      schema: pp,
      typeName: fo.ZodEffects,
      effect: op,
      ...cp(gp)
    }), Go.createWithPreprocess = (pp, op, gp) => new Go({
      schema: op,
      effect: {
        type: "preprocess",
        transform: pp
      },
      typeName: fo.ZodEffects,
      ...cp(gp)
    });
    class wo extends Gp {
      _parse(pp) {
        return this._getType(pp) === bp.undefined ? Fp(void 0) : this._def.innerType._parse(pp)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    wo.create = (pp, op) => new wo({
      innerType: pp,
      typeName: fo.ZodOptional,
      ...cp(op)
    });
    class Po extends Gp {
      _parse(pp) {
        return this._getType(pp) === bp.null ? Fp(null) : this._def.innerType._parse(pp)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    Po.create = (pp, op) => new Po({
      innerType: pp,
      typeName: fo.ZodNullable,
      ...cp(op)
    });
    class Ho extends Gp {
      _parse(pp) {
        const {
          ctx: op
        } = this._processInputParams(pp);
        let gp = op.data;
        return op.parsedType === bp.undefined && (gp = this._def.defaultValue()), this._def.innerType._parse({
          data: gp,
          path: op.path,
          parent: op
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    Ho.create = (pp, op) => new Ho({
      innerType: pp,
      typeName: fo.ZodDefault,
      defaultValue: "function" === typeof op.default ? op.default : () => op.default,
      ...cp(op)
    });
    class uo extends Gp {
      _parse(pp) {
        const {
          ctx: op
        } = this._processInputParams(pp), gp = {
          ...op,
          common: {
            ...op.common,
            issues: []
          }
        }, Zp = this._def.innerType._parse({
          data: gp.data,
          path: gp.path,
          parent: {
            ...gp
          }
        });
        return Jp(Zp) ? Zp.then((pp => ({
          status: "valid",
          value: "valid" === pp.status ? pp.value : this._def.catchValue({
            get error() {
              return new Cp(gp.common.issues)
            },
            input: gp.data
          })
        }))) : {
          status: "valid",
          value: "valid" === Zp.status ? Zp.value : this._def.catchValue({
            get error() {
              return new Cp(gp.common.issues)
            },
            input: gp.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    uo.create = (pp, op) => new uo({
      innerType: pp,
      typeName: fo.ZodCatch,
      catchValue: "function" === typeof op.catch ? op.catch : () => op.catch,
      ...cp(op)
    });
    class Yo extends Gp {
      _parse(pp) {
        if (this._getType(pp) !== bp.nan) {
          const op = this._getOrReturnCtx(pp);
          return Vp(op, {
            code: qp.invalid_type,
            expected: bp.nan,
            received: op.parsedType
          }), Sp
        }
        return {
          status: "valid",
          value: pp.data
        }
      }
    }
    Yo.create = pp => new Yo({
      typeName: fo.ZodNaN,
      ...cp(pp)
    });
    const xo = Symbol("zod_brand");
    class Qo extends Gp {
      _parse(pp) {
        const {
          ctx: op
        } = this._processInputParams(pp), gp = op.data;
        return this._def.type._parse({
          data: gp,
          path: op.path,
          parent: op
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class Eo extends Gp {
      _parse(pp) {
        const {
          status: op,
          ctx: gp
        } = this._processInputParams(pp);
        if (gp.common.async) {
          return (async () => {
            const pp = await this._def.in._parseAsync({
              data: gp.data,
              path: gp.path,
              parent: gp
            });
            return "aborted" === pp.status ? Sp : "pM" === pp.status ? (op.pM(), Rp(pp.value)) : this._def.out._parseAsync({
              data: pp.value,
              path: gp.path,
              parent: gp
            })
          })()
        } {
          const pp = this._def.in._parseSync({
            data: gp.data,
            path: gp.path,
            parent: gp
          });
          return "aborted" === pp.status ? Sp : "pM" === pp.status ? (op.pM(), {
            status: "pM",
            value: pp.value
          }) : this._def.out._parseSync({
            data: pp.value,
            path: gp.path,
            parent: gp
          })
        }
      }
      static create(pp, op) {
        return new Eo({
          in: pp,
          out: op,
          typeName: fo.ZodPipeline
        })
      }
    }
    class ho extends Gp {
      _parse(pp) {
        const op = this._def.innerType._parse(pp),
          gp = pp => (sp(pp) && (pp.value = Object.freeze(pp.value)), pp);
        return Jp(op) ? op.then((pp => gp(pp))) : gp(op)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function to(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        gp = arguments.length > 2 ? arguments[2] : void 0;
      return pp ? jo.create().superRefine(((Zp, Tp) => {
        var zp, Op;
        if (!pp(Zp)) {
          const pp = "function" === typeof op ? op(Zp) : "string" === typeof op ? {
              message: op
            } : op,
            Dp = null === (Op = null !== (zp = pp.fatal) && void 0 !== zp ? zp : gp) || void 0 === Op || Op,
            ap = "string" === typeof pp ? {
              message: pp
            } : pp;
          Tp.addIssue({
            code: "custom",
            ...ap,
            fatal: Dp
          })
        }
      })) : jo.create()
    }
    ho.create = (pp, op) => new ho({
      innerType: pp,
      typeName: fo.ZodReadonly,
      ...cp(op)
    });
    const eo = {
      object: Vo.lazycreate
    };
    var fo;
    ! function(pp) {
      pp.ZodString = "ZodString", pp.ZodNumber = "ZodNumber", pp.ZodNaN = "ZodNaN", pp.ZodBigInt = "ZodBigInt", pp.ZodBoolean = "ZodBoolean", pp.ZodDate = "ZodDate", pp.ZodSymbol = "ZodSymbol", pp.ZodUndefined = "ZodUndefined", pp.ZodNull = "ZodNull", pp.ZodAny = "ZodAny", pp.ZodUnknown = "ZodUnknown", pp.ZodNever = "ZodNever", pp.ZodVoid = "ZodVoid", pp.ZodArray = "ZodArray", pp.ZodObject = "ZodObject", pp.ZodUnion = "ZodUnion", pp.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", pp.ZodIntersection = "ZodIntersection", pp.ZodTuple = "ZodTuple", pp.ZodRecord = "ZodRecord", pp.ZodMap = "ZodMap", pp.ZodSet = "ZodSet", pp.ZodFunction = "ZodFunction", pp.ZodLazy = "ZodLazy", pp.ZodLiteral = "ZodLiteral", pp.ZodEnum = "ZodEnum", pp.ZodEffects = "ZodEffects", pp.ZodNativeEnum = "ZodNativeEnum", pp.ZodOptional = "ZodOptional", pp.ZodNullable = "ZodNullable", pp.ZodDefault = "ZodDefault", pp.ZodCatch = "ZodCatch", pp.ZodPromise = "ZodPromise", pp.ZodBranded = "ZodBranded", pp.ZodPipeline = "ZodPipeline", pp.ZodReadonly = "ZodReadonly"
    }(fo || (fo = {}));
    const Ko = Zo.create,
      No = zo.create,
      pg = Yo.create,
      og = Oo.create,
      gg = Do.create,
      Zg = ao.create,
      Tg = Bo.create,
      zg = Io.create,
      Og = bo.create,
      Dg = jo.create,
      ag = qo.create,
      Bg = Co.create,
      Ig = io.create,
      lg = Uo.create,
      bg = Vo.create,
      jg = Vo.strictCreate,
      qg = vo.create,
      Cg = Ro.create,
      ig = Ao.create,
      Ug = yo.create,
      rg = so.create,
      dg = Jo.create,
      Vg = Lo.create,
      vg = ko.create,
      Sg = Mo.create,
      Rg = no.create,
      Fg = mo.create,
      Ag = Wo.create,
      yg = co.create,
      sg = Go.create,
      Jg = wo.create,
      Lg = Po.create,
      kg = Go.createWithPreprocess,
      Mg = Eo.create,
      ng = {
        string: pp => Zo.create({
          ...pp,
          coerce: !0
        }),
        number: pp => zo.create({
          ...pp,
          coerce: !0
        }),
        boolean: pp => Do.create({
          ...pp,
          coerce: !0
        }),
        bigint: pp => Oo.create({
          ...pp,
          coerce: !0
        }),
        date: pp => ao.create({
          ...pp,
          coerce: !0
        })
      },
      Xg = Sp;
    var mg, Wg = Object.freeze({
        __proto__: null,
        defaultErrorMap: ip,
        setErrorMap: function(pp) {
          Up = pp
        },
        getErrorMap: rp,
        makeIssue: dp,
        EMPTY_PATH: [],
        addIssueToContext: Vp,
        ParseStatus: vp,
        INVALID: Sp,
        DIRTY: Rp,
        OK: Fp,
        isAborted: Ap,
        isDirty: yp,
        isValid: sp,
        isAsync: Jp,
        get util() {
          return ap
        },
        get objectUtil() {
          return Bp
        },
        ZodParsedType: bp,
        getParsedType: jp,
        ZodType: Gp,
        datetimeRegex: oo,
        ZodString: Zo,
        ZodNumber: zo,
        ZodBigInt: Oo,
        ZodBoolean: Do,
        ZodDate: ao,
        ZodSymbol: Bo,
        ZodUndefined: Io,
        ZodNull: bo,
        ZodAny: jo,
        ZodUnknown: qo,
        ZodNever: Co,
        ZodVoid: io,
        ZodArray: Uo,
        ZodObject: Vo,
        ZodUnion: vo,
        ZodDiscriminatedUnion: Ro,
        ZodIntersection: Ao,
        ZodTuple: yo,
        ZodRecord: so,
        ZodMap: Jo,
        ZodSet: Lo,
        ZodFunction: ko,
        ZodLazy: Mo,
        ZodLiteral: no,
        ZodEnum: mo,
        ZodNativeEnum: Wo,
        ZodPromise: co,
        ZodEffects: Go,
        ZodTransformer: Go,
        ZodOptional: wo,
        ZodNullable: Po,
        ZodDefault: Ho,
        ZodCatch: uo,
        ZodNaN: Yo,
        BRAND: xo,
        ZodBranded: Qo,
        ZodPipeline: Eo,
        ZodReadonly: ho,
        custom: to,
        Schema: Gp,
        ZodSchema: Gp,
        late: eo,
        get ZodFirstPartyTypeKind() {
          return fo
        },
        coerce: ng,
        any: Dg,
        array: lg,
        bigint: og,
        boolean: gg,
        date: Zg,
        discriminatedUnion: Cg,
        effect: sg,
        enum: Fg,
        function: vg,
        instanceof: function(pp) {
          return to((op => op instanceof pp), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${pp.name}`
          })
        },
        intersection: ig,
        lazy: Sg,
        literal: Rg,
        map: dg,
        nan: pg,
        nativeEnum: Ag,
        never: Bg,
        null: Og,
        nullable: Lg,
        number: No,
        object: bg,
        oboolean: () => gg().optional(),
        onumber: () => No().optional(),
        optional: Jg,
        ostring: () => Ko().optional(),
        pipeline: Mg,
        preprocess: kg,
        promise: yg,
        record: rg,
        set: Vg,
        strictObject: jg,
        string: Ko,
        symbol: Tg,
        transformer: sg,
        tuple: Ug,
        undefined: zg,
        union: qg,
        unknown: ag,
        void: Ig,
        NEVER: Xg,
        ZodIssueCode: qp,
        quotelessJson: pp => JSON.stringify(pp, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: Cp
      }),
      cg = {
        exports: {}
      };
    var Gg = (mg || (mg = 1, function(pp) {
        var op = function(pp) {
          var gp = 1e7,
            Zp = 9007199254740992,
            Tp = bp(Zp),
            zp = "0123456789abcdefghijklmnopqrstuvwxyz",
            Op = "function" === typeof BigInt;

          function Dp(pp, op, gp, Zp) {
            return "undefined" === typeof pp ? Dp[0] : "undefined" === typeof op || 10 === +op && !gp ? Kp(pp) : Ep(pp, op, gp, Zp)
          }

          function ap(pp, op) {
            this.value = pp, this.sign = op, this.isSmall = !1
          }

          function Bp(pp) {
            this.value = pp, this.sign = pp < 0, this.isSmall = !0
          }

          function Ip(pp) {
            this.value = pp
          }

          function lp(pp) {
            return -Zp < pp && pp < Zp
          }

          function bp(pp) {
            return pp < 1e7 ? [pp] : pp < 1e14 ? [pp % 1e7, Math.floor(pp / 1e7)] : [pp % 1e7, Math.floor(pp / 1e7) % 1e7, Math.floor(pp / 1e14)]
          }

          function jp(pp) {
            qp(pp);
            var op = pp.length;
            if (op < 4 && kp(pp, Tp) < 0) switch (op) {
              case 0:
                return 0;
              case 1:
                return pp[0];
              case 2:
                return pp[0] + pp[1] * gp;
              default:
                return pp[0] + (pp[1] + pp[2] * gp) * gp
            }
            return pp
          }

          function qp(pp) {
            for (var op = pp.length; 0 === pp[--op];);
            pp.length = op + 1
          }

          function Cp(pp) {
            for (var op = new Array(pp), gp = -1; ++gp < pp;) op[gp] = 0;
            return op
          }

          function ip(pp) {
            return pp > 0 ? Math.floor(pp) : Math.ceil(pp)
          }

          function Up(pp, op) {
            var Zp, Tp, zp = pp.length,
              Op = op.length,
              Dp = new Array(zp),
              ap = 0,
              Bp = gp;
            for (Tp = 0; Tp < Op; Tp++) ap = (Zp = pp[Tp] + op[Tp] + ap) >= Bp ? 1 : 0, Dp[Tp] = Zp - ap * Bp;
            for (; Tp < zp;) ap = (Zp = pp[Tp] + ap) === Bp ? 1 : 0, Dp[Tp++] = Zp - ap * Bp;
            return ap > 0 && Dp.push(ap), Dp
          }

          function rp(pp, op) {
            return pp.length >= op.length ? Up(pp, op) : Up(op, pp)
          }

          function dp(pp, op) {
            var Zp, Tp, zp = pp.length,
              Op = new Array(zp),
              Dp = gp;
            for (Tp = 0; Tp < zp; Tp++) Zp = pp[Tp] - Dp + op, op = Math.floor(Zp / Dp), Op[Tp] = Zp - op * Dp, op += 1;
            for (; op > 0;) Op[Tp++] = op % Dp, op = Math.floor(op / Dp);
            return Op
          }

          function Vp(pp, op) {
            var Zp, Tp, zp = pp.length,
              Op = op.length,
              Dp = new Array(zp),
              ap = 0,
              Bp = gp;
            for (Zp = 0; Zp < Op; Zp++)(Tp = pp[Zp] - ap - op[Zp]) < 0 ? (Tp += Bp, ap = 1) : ap = 0, Dp[Zp] = Tp;
            for (Zp = Op; Zp < zp; Zp++) {
              if (!((Tp = pp[Zp] - ap) < 0)) {
                Dp[Zp++] = Tp;
                break
              }
              Tp += Bp, Dp[Zp] = Tp
            }
            for (; Zp < zp; Zp++) Dp[Zp] = pp[Zp];
            return qp(Dp), Dp
          }

          function vp(pp, op, Zp) {
            var Tp, zp, Op = pp.length,
              Dp = new Array(Op),
              Ip = -op,
              lp = gp;
            for (Tp = 0; Tp < Op; Tp++) zp = pp[Tp] + Ip, Ip = Math.floor(zp / lp), zp %= lp, Dp[Tp] = zp < 0 ? zp + lp : zp;
            return "number" === typeof(Dp = jp(Dp)) ? (Zp && (Dp = -Dp), new Bp(Dp)) : new ap(Dp, Zp)
          }

          function Sp(pp, op) {
            var Zp, Tp, zp, Op, Dp = pp.length,
              ap = op.length,
              Bp = Cp(Dp + ap),
              Ip = gp;
            for (zp = 0; zp < Dp; ++zp) {
              Op = pp[zp];
              for (var lp = 0; lp < ap; ++lp) Zp = Op * op[lp] + Bp[zp + lp], Tp = Math.floor(Zp / Ip), Bp[zp + lp] = Zp - Tp * Ip, Bp[zp + lp + 1] += Tp
            }
            return qp(Bp), Bp
          }

          function Rp(pp, op) {
            var Zp, Tp, zp = pp.length,
              Op = new Array(zp),
              Dp = gp,
              ap = 0;
            for (Tp = 0; Tp < zp; Tp++) Zp = pp[Tp] * op + ap, ap = Math.floor(Zp / Dp), Op[Tp] = Zp - ap * Dp;
            for (; ap > 0;) Op[Tp++] = ap % Dp, ap = Math.floor(ap / Dp);
            return Op
          }

          function Fp(pp, op) {
            for (var gp = []; op-- > 0;) gp.push(0);
            return gp.concat(pp)
          }

          function Ap(pp, op) {
            var gp = Math.max(pp.length, op.length);
            if (gp <= 30) return Sp(pp, op);
            gp = Math.ceil(gp / 2);
            var Zp = pp.slice(gp),
              Tp = pp.slice(0, gp),
              zp = op.slice(gp),
              Op = op.slice(0, gp),
              Dp = Ap(Tp, Op),
              ap = Ap(Zp, zp),
              Bp = Ap(rp(Tp, Zp), rp(Op, zp)),
              Ip = rp(rp(Dp, Fp(Vp(Vp(Bp, Dp), ap), gp)), Fp(ap, 2 * gp));
            return qp(Ip), Ip
          }

          function yp(pp, op, Zp) {
            return new ap(pp < gp ? Rp(op, pp) : Sp(op, bp(pp)), Zp)
          }

          function sp(pp) {
            var op, Zp, Tp, zp, Op = pp.length,
              Dp = Cp(Op + Op),
              ap = gp;
            for (Tp = 0; Tp < Op; Tp++) {
              Zp = 0 - (zp = pp[Tp]) * zp;
              for (var Bp = Tp; Bp < Op; Bp++) op = zp * pp[Bp] * 2 + Dp[Tp + Bp] + Zp, Zp = Math.floor(op / ap), Dp[Tp + Bp] = op - Zp * ap;
              Dp[Tp + Op] = Zp
            }
            return qp(Dp), Dp
          }

          function Jp(pp, op) {
            var Zp, Tp, zp, Op, Dp = pp.length,
              ap = Cp(Dp),
              Bp = gp;
            for (zp = 0, Zp = Dp - 1; Zp >= 0; --Zp) zp = (Op = zp * Bp + pp[Zp]) - (Tp = ip(Op / op)) * op, ap[Zp] = 0 | Tp;
            return [ap, 0 | zp]
          }

          function Lp(pp, op) {
            var Zp, Tp = Kp(op);
            if (Op) return [new Ip(pp.value / Tp.value), new Ip(pp.value % Tp.value)];
            var zp, lp = pp.value,
              Up = Tp.value;
            if (0 === Up) throw new Error("Cannot divide by zero");
            if (pp.isSmall) return Tp.isSmall ? [new Bp(ip(lp / Up)), new Bp(lp % Up)] : [Dp[0], pp];
            if (Tp.isSmall) {
              if (1 === Up) return [pp, Dp[0]];
              if (-1 == Up) return [pp.pj(), Dp[0]];
              var rp = Math.abs(Up);
              if (rp < gp) {
                zp = jp((Zp = Jp(lp, rp))[0]);
                var dp = Zp[1];
                return pp.sign && (dp = -dp), "number" === typeof zp ? (pp.sign !== Tp.sign && (zp = -zp), [new Bp(zp), new Bp(dp)]) : [new ap(zp, pp.sign !== Tp.sign), new Bp(dp)]
              }
              Up = bp(rp)
            }
            var vp = kp(lp, Up);
            if (-1 === vp) return [Dp[0], pp];
            if (0 === vp) return [Dp[pp.sign === Tp.sign ? 1 : -1], Dp[0]];
            Zp = lp.length + Up.length <= 200 ? function(pp, op) {
              var Zp, Tp, zp, Op, Dp, ap, Bp, Ip = pp.length,
                lp = op.length,
                bp = gp,
                qp = Cp(op.length),
                ip = op[lp - 1],
                Up = Math.ceil(bp / (2 * ip)),
                rp = Rp(pp, Up),
                dp = Rp(op, Up);
              for (rp.length <= Ip && rp.push(0), dp.push(0), ip = dp[lp - 1], Tp = Ip - lp; Tp >= 0; Tp--) {
                for (Zp = bp - 1, rp[Tp + lp] !== ip && (Zp = Math.floor((rp[Tp + lp] * bp + rp[Tp + lp - 1]) / ip)), zp = 0, Op = 0, ap = dp.length, Dp = 0; Dp < ap; Dp++) zp += Zp * dp[Dp], Bp = Math.floor(zp / bp), Op += rp[Tp + Dp] - (zp - Bp * bp), zp = Bp, Op < 0 ? (rp[Tp + Dp] = Op + bp, Op = -1) : (rp[Tp + Dp] = Op, Op = 0);
                for (; 0 !== Op;) {
                  for (Zp -= 1, zp = 0, Dp = 0; Dp < ap; Dp++)(zp += rp[Tp + Dp] - bp + dp[Dp]) < 0 ? (rp[Tp + Dp] = zp + bp, zp = 0) : (rp[Tp + Dp] = zp, zp = 1);
                  Op += zp
                }
                qp[Tp] = Zp
              }
              return rp = Jp(rp, Up)[0], [jp(qp), jp(rp)]
            }(lp, Up) : function(pp, op) {
              for (var Zp, Tp, zp, Op, Dp, ap = pp.length, Bp = op.length, Ip = [], lp = [], bp = gp; ap;)
                if (lp.unshift(pp[--ap]), qp(lp), kp(lp, op) < 0) Ip.push(0);
                else {
                  zp = lp[(Tp = lp.length) - 1] * bp + lp[Tp - 2], Op = op[Bp - 1] * bp + op[Bp - 2], Tp > Bp && (zp = (zp + 1) * bp), Zp = Math.ceil(zp / Op);
                  do {
                    if (kp(Dp = Rp(op, Zp), lp) <= 0) break;
                    Zp--
                  } while (Zp);
                  Ip.push(Zp), lp = Vp(lp, Dp)
                } return Ip.reverse(), [jp(Ip), jp(lp)]
            }(lp, Up), zp = Zp[0];
            var Sp = pp.sign !== Tp.sign,
              Fp = Zp[1],
              Ap = pp.sign;
            return "number" === typeof zp ? (Sp && (zp = -zp), zp = new Bp(zp)) : zp = new ap(zp, Sp), "number" === typeof Fp ? (Ap && (Fp = -Fp), Fp = new Bp(Fp)) : Fp = new ap(Fp, Ap), [zp, Fp]
          }

          function kp(pp, op) {
            if (pp.length !== op.length) return pp.length > op.length ? 1 : -1;
            for (var gp = pp.length - 1; gp >= 0; gp--)
              if (pp[gp] !== op[gp]) return pp[gp] > op[gp] ? 1 : -1;
            return 0
          }

          function Mp(pp) {
            var op = pp.abs();
            return !op.isUnit() && (!!(op.equals(2) || op.equals(3) || op.equals(5)) || !(op.isEven() || op.isDivisibleBy(3) || op.isDivisibleBy(5)) && (!!op.lesser(49) || void 0))
          }

          function np(pp, gp) {
            for (var Zp, Tp, zp, Op = pp.prev(), Dp = Op, ap = 0; Dp.isEven();) Dp = Dp.divide(2), ap++;
            pp: for (Tp = 0; Tp < gp.length; Tp++)
              if (!pp.lesser(gp[Tp]) && !(zp = op(gp[Tp]).modPow(Dp, pp)).isUnit() && !zp.equals(Op)) {
                for (Zp = ap - 1; 0 != Zp; Zp--) {
                  if ((zp = zp.square().mod(pp)).isUnit()) return !1;
                  if (zp.equals(Op)) continue pp
                }
                return !1
              }
            return !0
          }
          ap.prototype = Object.create(Dp.prototype), Bp.prototype = Object.create(Dp.prototype), Ip.prototype = Object.create(Dp.prototype), ap.prototype.add = function(pp) {
            var op = Kp(pp);
            if (this.sign !== op.sign) return this.subtract(op.pj());
            var gp = this.value,
              Zp = op.value;
            return op.isSmall ? new ap(dp(gp, Math.abs(Zp)), this.sign) : new ap(rp(gp, Zp), this.sign)
          }, ap.prototype.plus = ap.prototype.add, Bp.prototype.add = function(pp) {
            var op = Kp(pp),
              gp = this.value;
            if (gp < 0 !== op.sign) return this.subtract(op.pj());
            var Zp = op.value;
            if (op.isSmall) {
              if (lp(gp + Zp)) return new Bp(gp + Zp);
              Zp = bp(Math.abs(Zp))
            }
            return new ap(dp(Zp, Math.abs(gp)), gp < 0)
          }, Bp.prototype.plus = Bp.prototype.add, Ip.prototype.add = function(pp) {
            return new Ip(this.value + Kp(pp).value)
          }, Ip.prototype.plus = Ip.prototype.add, ap.prototype.subtract = function(pp) {
            var op = Kp(pp);
            if (this.sign !== op.sign) return this.add(op.pj());
            var gp = this.value,
              Zp = op.value;
            return op.isSmall ? vp(gp, Math.abs(Zp), this.sign) : function(pp, op, gp) {
              var Zp;
              return kp(pp, op) >= 0 ? Zp = Vp(pp, op) : (Zp = Vp(op, pp), gp = !gp), "number" === typeof(Zp = jp(Zp)) ? (gp && (Zp = -Zp), new Bp(Zp)) : new ap(Zp, gp)
            }(gp, Zp, this.sign)
          }, ap.prototype.minus = ap.prototype.subtract, Bp.prototype.subtract = function(pp) {
            var op = Kp(pp),
              gp = this.value;
            if (gp < 0 !== op.sign) return this.add(op.pj());
            var Zp = op.value;
            return op.isSmall ? new Bp(gp - Zp) : vp(Zp, Math.abs(gp), gp >= 0)
          }, Bp.prototype.minus = Bp.prototype.subtract, Ip.prototype.subtract = function(pp) {
            return new Ip(this.value - Kp(pp).value)
          }, Ip.prototype.minus = Ip.prototype.subtract, ap.prototype.pj = function() {
            return new ap(this.value, !this.sign)
          }, Bp.prototype.pj = function() {
            var pp = this.sign,
              op = new Bp(-this.value);
            return op.sign = !pp, op
          }, Ip.prototype.pj = function() {
            return new Ip(-this.value)
          }, ap.prototype.abs = function() {
            return new ap(this.value, !1)
          }, Bp.prototype.abs = function() {
            return new Bp(Math.abs(this.value))
          }, Ip.prototype.abs = function() {
            return new Ip(this.value >= 0 ? this.value : -this.value)
          }, ap.prototype.multiply = function(pp) {
            var op, Zp, Tp, zp = Kp(pp),
              Op = this.value,
              Bp = zp.value,
              Ip = this.sign !== zp.sign;
            if (zp.isSmall) {
              if (0 === Bp) return Dp[0];
              if (1 === Bp) return this;
              if (-1 === Bp) return this.pj();
              if ((op = Math.abs(Bp)) < gp) return new ap(Rp(Op, op), Ip);
              Bp = bp(op)
            }
            return Zp = Op.length, Tp = Bp.length, new ap(-.012 * Zp - .012 * Tp + 15e-6 * Zp * Tp > 0 ? Ap(Op, Bp) : Sp(Op, Bp), Ip)
          }, ap.prototype.times = ap.prototype.multiply, Bp.prototype._multiplyBySmall = function(pp) {
            return lp(pp.value * this.value) ? new Bp(pp.value * this.value) : yp(Math.abs(pp.value), bp(Math.abs(this.value)), this.sign !== pp.sign)
          }, ap.prototype._multiplyBySmall = function(pp) {
            return 0 === pp.value ? Dp[0] : 1 === pp.value ? this : -1 === pp.value ? this.pj() : yp(Math.abs(pp.value), this.value, this.sign !== pp.sign)
          }, Bp.prototype.multiply = function(pp) {
            return Kp(pp)._multiplyBySmall(this)
          }, Bp.prototype.times = Bp.prototype.multiply, Ip.prototype.multiply = function(pp) {
            return new Ip(this.value * Kp(pp).value)
          }, Ip.prototype.times = Ip.prototype.multiply, ap.prototype.square = function() {
            return new ap(sp(this.value), !1)
          }, Bp.prototype.square = function() {
            var pp = this.value * this.value;
            return lp(pp) ? new Bp(pp) : new ap(sp(bp(Math.abs(this.value))), !1)
          }, Ip.prototype.square = function(pp) {
            return new Ip(this.value * this.value)
          }, ap.prototype.divmod = function(pp) {
            var op = Lp(this, pp);
            return {
              quotient: op[0],
              remainder: op[1]
            }
          }, Ip.prototype.divmod = Bp.prototype.divmod = ap.prototype.divmod, ap.prototype.divide = function(pp) {
            return Lp(this, pp)[0]
          }, Ip.prototype.over = Ip.prototype.divide = function(pp) {
            return new Ip(this.value / Kp(pp).value)
          }, Bp.prototype.over = Bp.prototype.divide = ap.prototype.over = ap.prototype.divide, ap.prototype.mod = function(pp) {
            return Lp(this, pp)[1]
          }, Ip.prototype.mod = Ip.prototype.remainder = function(pp) {
            return new Ip(this.value % Kp(pp).value)
          }, Bp.prototype.remainder = Bp.prototype.mod = ap.prototype.remainder = ap.prototype.mod, ap.prototype.pow = function(pp) {
            var op, gp, Zp, Tp = Kp(pp),
              zp = this.value,
              Op = Tp.value;
            if (0 === Op) return Dp[1];
            if (0 === zp) return Dp[0];
            if (1 === zp) return Dp[1];
            if (-1 === zp) return Tp.isEven() ? Dp[1] : Dp[-1];
            if (Tp.sign) return Dp[0];
            if (!Tp.isSmall) throw new Error("The exponent " + Tp.toString() + " is too large.");
            if (this.isSmall && lp(op = Math.pow(zp, Op))) return new Bp(ip(op));
            for (gp = this, Zp = Dp[1]; !0 & Op && (Zp = Zp.times(gp), --Op), 0 !== Op;) Op /= 2, gp = gp.square();
            return Zp
          }, Bp.prototype.pow = ap.prototype.pow, Ip.prototype.pow = function(pp) {
            var op = Kp(pp),
              gp = this.value,
              Zp = op.value,
              Tp = BigInt(0),
              zp = BigInt(1),
              Op = BigInt(2);
            if (Zp === Tp) return Dp[1];
            if (gp === Tp) return Dp[0];
            if (gp === zp) return Dp[1];
            if (gp === BigInt(-1)) return op.isEven() ? Dp[1] : Dp[-1];
            if (op.isNegative()) return new Ip(Tp);
            for (var ap = this, Bp = Dp[1];
              (Zp & zp) === zp && (Bp = Bp.times(ap), --Zp), Zp !== Tp;) Zp /= Op, ap = ap.square();
            return Bp
          }, ap.prototype.modPow = function(pp, op) {
            if (pp = Kp(pp), (op = Kp(op)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var gp = Dp[1],
              Zp = this.mod(op);
            for (pp.isNegative() && (pp = pp.multiply(Dp[-1]), Zp = Zp.modInv(op)); pp.isPositive();) {
              if (Zp.isZero()) return Dp[0];
              pp.isOdd() && (gp = gp.multiply(Zp).mod(op)), pp = pp.divide(2), Zp = Zp.square().mod(op)
            }
            return gp
          }, Ip.prototype.modPow = Bp.prototype.modPow = ap.prototype.modPow, ap.prototype.compareAbs = function(pp) {
            var op = Kp(pp),
              gp = this.value,
              Zp = op.value;
            return op.isSmall ? 1 : kp(gp, Zp)
          }, Bp.prototype.compareAbs = function(pp) {
            var op = Kp(pp),
              gp = Math.abs(this.value),
              Zp = op.value;
            return op.isSmall ? gp === (Zp = Math.abs(Zp)) ? 0 : gp > Zp ? 1 : -1 : -1
          }, Ip.prototype.compareAbs = function(pp) {
            var op = this.value,
              gp = Kp(pp).value;
            return (op = op >= 0 ? op : -op) === (gp = gp >= 0 ? gp : -gp) ? 0 : op > gp ? 1 : -1
          }, ap.prototype.compare = function(pp) {
            if (pp === 1 / 0) return -1;
            if (pp === -1 / 0) return 1;
            var op = Kp(pp),
              gp = this.value,
              Zp = op.value;
            return this.sign !== op.sign ? op.sign ? 1 : -1 : op.isSmall ? this.sign ? -1 : 1 : kp(gp, Zp) * (this.sign ? -1 : 1)
          }, ap.prototype.compareTo = ap.prototype.compare, Bp.prototype.compare = function(pp) {
            if (pp === 1 / 0) return -1;
            if (pp === -1 / 0) return 1;
            var op = Kp(pp),
              gp = this.value,
              Zp = op.value;
            return op.isSmall ? gp == Zp ? 0 : gp > Zp ? 1 : -1 : gp < 0 !== op.sign ? gp < 0 ? -1 : 1 : gp < 0 ? 1 : -1
          }, Bp.prototype.compareTo = Bp.prototype.compare, Ip.prototype.compare = function(pp) {
            if (pp === 1 / 0) return -1;
            if (pp === -1 / 0) return 1;
            var op = this.value,
              gp = Kp(pp).value;
            return op === gp ? 0 : op > gp ? 1 : -1
          }, Ip.prototype.compareTo = Ip.prototype.compare, ap.prototype.equals = function(pp) {
            return 0 === this.compare(pp)
          }, Ip.prototype.eq = Ip.prototype.equals = Bp.prototype.eq = Bp.prototype.equals = ap.prototype.eq = ap.prototype.equals, ap.prototype.notEquals = function(pp) {
            return 0 !== this.compare(pp)
          }, Ip.prototype.neq = Ip.prototype.notEquals = Bp.prototype.neq = Bp.prototype.notEquals = ap.prototype.neq = ap.prototype.notEquals, ap.prototype.greater = function(pp) {
            return this.compare(pp) > 0
          }, Ip.prototype.gt = Ip.prototype.greater = Bp.prototype.gt = Bp.prototype.greater = ap.prototype.gt = ap.prototype.greater, ap.prototype.lesser = function(pp) {
            return this.compare(pp) < 0
          }, Ip.prototype.lt = Ip.prototype.lesser = Bp.prototype.lt = Bp.prototype.lesser = ap.prototype.lt = ap.prototype.lesser, ap.prototype.greaterOrEquals = function(pp) {
            return this.compare(pp) >= 0
          }, Ip.prototype.geq = Ip.prototype.greaterOrEquals = Bp.prototype.geq = Bp.prototype.greaterOrEquals = ap.prototype.geq = ap.prototype.greaterOrEquals, ap.prototype.lesserOrEquals = function(pp) {
            return this.compare(pp) <= 0
          }, Ip.prototype.leq = Ip.prototype.lesserOrEquals = Bp.prototype.leq = Bp.prototype.lesserOrEquals = ap.prototype.leq = ap.prototype.lesserOrEquals, ap.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, Bp.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, Ip.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, ap.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, Bp.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, Ip.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, ap.prototype.isPositive = function() {
            return !this.sign
          }, Bp.prototype.isPositive = function() {
            return this.value > 0
          }, Ip.prototype.isPositive = Bp.prototype.isPositive, ap.prototype.isNegative = function() {
            return this.sign
          }, Bp.prototype.isNegative = function() {
            return this.value < 0
          }, Ip.prototype.isNegative = Bp.prototype.isNegative, ap.prototype.isUnit = function() {
            return !1
          }, Bp.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, Ip.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, ap.prototype.isZero = function() {
            return !1
          }, Bp.prototype.isZero = function() {
            return 0 === this.value
          }, Ip.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, ap.prototype.isDivisibleBy = function(pp) {
            var op = Kp(pp);
            return !op.isZero() && (!!op.isUnit() || (0 === op.compareAbs(2) ? this.isEven() : this.mod(op).isZero()))
          }, Ip.prototype.isDivisibleBy = Bp.prototype.isDivisibleBy = ap.prototype.isDivisibleBy, ap.prototype.isPrime = function(gp) {
            var Zp = Mp(this);
            if (Zp !== pp) return Zp;
            var Tp = this.abs(),
              zp = Tp.bitLength();
            if (zp <= 64) return np(Tp, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var Op = Math.log(2) * zp.toJSNumber(), Dp = Math.ceil(!0 === gp ? 2 * Math.pow(Op, 2) : Op), ap = [], Bp = 0; Bp < Dp; Bp++) ap.push(op(Bp + 2));
            return np(Tp, ap)
          }, Ip.prototype.isPrime = Bp.prototype.isPrime = ap.prototype.isPrime, ap.prototype.isProbablePrime = function(gp, Zp) {
            var Tp = Mp(this);
            if (Tp !== pp) return Tp;
            for (var zp = this.abs(), Op = gp === pp ? 5 : gp, Dp = [], ap = 0; ap < Op; ap++) Dp.push(op.randBetween(2, zp.minus(2), Zp));
            return np(zp, Dp)
          }, Ip.prototype.isProbablePrime = Bp.prototype.isProbablePrime = ap.prototype.isProbablePrime, ap.prototype.modInv = function(pp) {
            for (var gp, Zp, Tp, zp = op.zero, Op = op.one, Dp = Kp(pp), ap = this.abs(); !ap.isZero();) gp = Dp.divide(ap), Zp = zp, Tp = Dp, zp = Op, Dp = ap, Op = Zp.subtract(gp.multiply(Op)), ap = Tp.subtract(gp.multiply(ap));
            if (!Dp.isUnit()) throw new Error(this.toString() + " and " + pp.toString() + " are not co-prime");
            return -1 === zp.compare(0) && (zp = zp.add(pp)), this.isNegative() ? zp.pj() : zp
          }, Ip.prototype.modInv = Bp.prototype.modInv = ap.prototype.modInv, ap.prototype.next = function() {
            var pp = this.value;
            return this.sign ? vp(pp, 1, this.sign) : new ap(dp(pp, 1), this.sign)
          }, Bp.prototype.next = function() {
            var pp = this.value;
            return pp + 1 < Zp ? new Bp(pp + 1) : new ap(Tp, !1)
          }, Ip.prototype.next = function() {
            return new Ip(this.value + BigInt(1))
          }, ap.prototype.prev = function() {
            var pp = this.value;
            return this.sign ? new ap(dp(pp, 1), !0) : vp(pp, 1, this.sign)
          }, Bp.prototype.prev = function() {
            var pp = this.value;
            return pp - 1 > -Zp ? new Bp(pp - 1) : new ap(Tp, !0)
          }, Ip.prototype.prev = function() {
            return new Ip(this.value - BigInt(1))
          };
          for (var Xp = [1]; 2 * Xp[Xp.length - 1] <= gp;) Xp.push(2 * Xp[Xp.length - 1]);
          var mp = Xp.length,
            Wp = Xp[mp - 1];

          function cp(pp) {
            return Math.abs(pp) <= gp
          }

          function Gp(pp, gp, Zp) {
            gp = Kp(gp);
            for (var Tp = pp.isNegative(), zp = gp.isNegative(), Op = Tp ? pp.not() : pp, Dp = zp ? gp.not() : gp, ap = 0, Bp = 0, Ip = null, lp = null, bp = []; !Op.isZero() || !Dp.isZero();) ap = (Ip = Lp(Op, Wp))[1].toJSNumber(), Tp && (ap = Wp - 1 - ap), Bp = (lp = Lp(Dp, Wp))[1].toJSNumber(), zp && (Bp = Wp - 1 - Bp), Op = Ip[0], Dp = lp[0], bp.push(Zp(ap, Bp));
            for (var jp = 0 !== Zp(Tp ? 1 : 0, zp ? 1 : 0) ? op(-1) : op(0), qp = bp.length - 1; qp >= 0; qp -= 1) jp = jp.multiply(Wp).add(op(bp[qp]));
            return jp
          }
          ap.prototype.shiftLeft = function(pp) {
            var op = Kp(pp).toJSNumber();
            if (!cp(op)) throw new Error(String(op) + " is too large for shifting.");
            if (op < 0) return this.shiftRight(-op);
            var gp = this;
            if (gp.isZero()) return gp;
            for (; op >= mp;) gp = gp.multiply(Wp), op -= mp - 1;
            return gp.multiply(Xp[op])
          }, Ip.prototype.shiftLeft = Bp.prototype.shiftLeft = ap.prototype.shiftLeft, ap.prototype.shiftRight = function(pp) {
            var op, gp = Kp(pp).toJSNumber();
            if (!cp(gp)) throw new Error(String(gp) + " is too large for shifting.");
            if (gp < 0) return this.shiftLeft(-gp);
            for (var Zp = this; gp >= mp;) {
              if (Zp.isZero() || Zp.isNegative() && Zp.isUnit()) return Zp;
              Zp = (op = Lp(Zp, Wp))[1].isNegative() ? op[0].prev() : op[0], gp -= mp - 1
            }
            return (op = Lp(Zp, Xp[gp]))[1].isNegative() ? op[0].prev() : op[0]
          }, Ip.prototype.shiftRight = Bp.prototype.shiftRight = ap.prototype.shiftRight, ap.prototype.not = function() {
            return this.pj().prev()
          }, Ip.prototype.not = Bp.prototype.not = ap.prototype.not, ap.prototype.and = function(pp) {
            return Gp(this, pp, (function(pp, op) {
              return pp & op
            }))
          }, Ip.prototype.and = Bp.prototype.and = ap.prototype.and, ap.prototype.or = function(pp) {
            return Gp(this, pp, (function(pp, op) {
              return pp | op
            }))
          }, Ip.prototype.or = Bp.prototype.or = ap.prototype.or, ap.prototype.xor = function(pp) {
            return Gp(this, pp, (function(pp, op) {
              return pp ^ op
            }))
          }, Ip.prototype.xor = Bp.prototype.xor = ap.prototype.xor;
          var wp = 1 << 30;

          function Pp(pp) {
            var op = pp.value,
              Zp = "number" === typeof op ? op | wp : "bigint" === typeof op ? op | BigInt(wp) : op[0] + op[1] * gp | 1073758208;
            return Zp & -Zp
          }

          function Hp(pp, gp) {
            if (gp.compareTo(pp) <= 0) {
              var Zp = Hp(pp, gp.square(gp)),
                Tp = Zp.p,
                zp = Zp.e,
                Op = Tp.multiply(gp);
              return Op.compareTo(pp) <= 0 ? {
                p: Op,
                e: 2 * zp + 1
              } : {
                p: Tp,
                e: 2 * zp
              }
            }
            return {
              p: op(1),
              e: 0
            }
          }

          function Yp(pp, op) {
            return pp = Kp(pp), op = Kp(op), pp.greater(op) ? pp : op
          }

          function xp(pp, op) {
            return pp = Kp(pp), op = Kp(op), pp.lesser(op) ? pp : op
          }

          function Qp(pp, op) {
            if (pp = Kp(pp).abs(), op = Kp(op).abs(), pp.equals(op)) return pp;
            if (pp.isZero()) return op;
            if (op.isZero()) return pp;
            for (var gp, Zp, Tp = Dp[1]; pp.isEven() && op.isEven();) gp = xp(Pp(pp), Pp(op)), pp = pp.divide(gp), op = op.divide(gp), Tp = Tp.multiply(gp);
            for (; pp.isEven();) pp = pp.divide(Pp(pp));
            do {
              for (; op.isEven();) op = op.divide(Pp(op));
              pp.greater(op) && (Zp = op, op = pp, pp = Zp), op = op.subtract(pp)
            } while (!op.isZero());
            return Tp.isUnit() ? pp : pp.multiply(Tp)
          }
          ap.prototype.bitLength = function() {
            var pp = this;
            return pp.compareTo(op(0)) < 0 && (pp = pp.pj().subtract(op(1))), 0 === pp.compareTo(op(0)) ? op(0) : op(Hp(pp, op(2)).e).add(op(1))
          }, Ip.prototype.bitLength = Bp.prototype.bitLength = ap.prototype.bitLength;
          var Ep = function(pp, op, gp, Zp) {
            gp = gp || zp, pp = String(pp), Zp || (pp = pp.toLowerCase(), gp = gp.toLowerCase());
            var Tp, Op = pp.length,
              Dp = Math.abs(op),
              ap = {};
            for (Tp = 0; Tp < gp.length; Tp++) ap[gp[Tp]] = Tp;
            for (Tp = 0; Tp < Op; Tp++)
              if ("-" !== (lp = pp[Tp]) && lp in ap && ap[lp] >= Dp) {
                if ("1" === lp && 1 === Dp) continue;
                throw new Error(lp + " is not a valid digit in base " + op + ".")
              } op = Kp(op);
            var Bp = [],
              Ip = "-" === pp[0];
            for (Tp = Ip ? 1 : 0; Tp < pp.length; Tp++) {
              var lp;
              if ((lp = pp[Tp]) in ap) Bp.push(Kp(ap[lp]));
              else {
                if ("<" !== lp) throw new Error(lp + " is not a valid character");
                var bp = Tp;
                do {
                  Tp++
                } while (">" !== pp[Tp] && Tp < pp.length);
                Bp.push(Kp(pp.slice(bp + 1, Tp)))
              }
            }
            return hp(Bp, op, Ip)
          };

          function hp(pp, op, gp) {
            var Zp, Tp = Dp[0],
              zp = Dp[1];
            for (Zp = pp.length - 1; Zp >= 0; Zp--) Tp = Tp.add(pp[Zp].times(zp)), zp = zp.times(op);
            return gp ? Tp.pj() : Tp
          }

          function tp(pp, gp) {
            if ((gp = op(gp)).isZero()) {
              if (pp.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (gp.equals(-1)) {
              if (pp.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (pp.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-pp.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var Zp = Array.apply(null, Array(pp.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return Zp.unshift([1]), {
                value: [].concat.apply([], Zp),
                isNegative: !1
              }
            }
            var Tp = !1;
            if (pp.isNegative() && gp.isPositive() && (Tp = !0, pp = pp.abs()), gp.isUnit()) return pp.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(pp.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: Tp
            };
            for (var zp, Op = [], Dp = pp; Dp.isNegative() || Dp.compareAbs(gp) >= 0;) {
              zp = Dp.divmod(gp), Dp = zp.quotient;
              var ap = zp.remainder;
              ap.isNegative() && (ap = gp.minus(ap).abs(), Dp = Dp.next()), Op.push(ap.toJSNumber())
            }
            return Op.push(Dp.toJSNumber()), {
              value: Op.reverse(),
              isNegative: Tp
            }
          }

          function ep(pp, op, gp) {
            var Zp = tp(pp, op);
            return (Zp.isNegative ? "-" : "") + Zp.value.map((function(pp) {
              return function(pp, op) {
                return pp < (op = op || zp).length ? op[pp] : "<" + pp + ">"
              }(pp, gp)
            })).join("")
          }

          function fp(pp) {
            if (lp(+pp)) {
              var op = +pp;
              if (op === ip(op)) return Op ? new Ip(BigInt(op)) : new Bp(op);
              throw new Error("Invalid integer: " + pp)
            }
            var gp = "-" === pp[0];
            gp && (pp = pp.slice(1));
            var Zp = pp.split(/e/i);
            if (Zp.length > 2) throw new Error("Invalid integer: " + Zp.join("e"));
            if (2 === Zp.length) {
              var Tp = Zp[1];
              if ("+" === Tp[0] && (Tp = Tp.slice(1)), (Tp = +Tp) !== ip(Tp) || !lp(Tp)) throw new Error("Invalid integer: " + Tp + " is not a valid exponent.");
              var zp = Zp[0],
                Dp = zp.indexOf(".");
              if (Dp >= 0 && (Tp -= zp.length - Dp - 1, zp = zp.slice(0, Dp) + zp.slice(Dp + 1)), Tp < 0) throw new Error("Cannot include negative exponent part for integers");
              pp = zp += new Array(Tp + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(pp)) throw new Error("Invalid integer: " + pp);
            if (Op) return new Ip(BigInt(gp ? "-" + pp : pp));
            for (var bp = [], jp = pp.length, Cp = jp - 7; jp > 0;) bp.push(+pp.slice(Cp, jp)), (Cp -= 7) < 0 && (Cp = 0), jp -= 7;
            return qp(bp), new ap(bp, gp)
          }

          function Kp(pp) {
            return "number" === typeof pp ? function(pp) {
              if (Op) return new Ip(BigInt(pp));
              if (lp(pp)) {
                if (pp !== ip(pp)) throw new Error(pp + " is not an integer.");
                return new Bp(pp)
              }
              return fp(pp.toString())
            }(pp) : "string" === typeof pp ? fp(pp) : "bigint" === typeof pp ? new Ip(pp) : pp
          }
          ap.prototype.toArray = function(pp) {
            return tp(this, pp)
          }, Bp.prototype.toArray = function(pp) {
            return tp(this, pp)
          }, Ip.prototype.toArray = function(pp) {
            return tp(this, pp)
          }, ap.prototype.toString = function(op, gp) {
            if (op === pp && (op = 10), 10 !== op || gp) return ep(this, op, gp);
            for (var Zp, Tp = this.value, zp = Tp.length, Op = String(Tp[--zp]); --zp >= 0;) Zp = String(Tp[zp]), Op += "0000000".slice(Zp.length) + Zp;
            return (this.sign ? "-" : "") + Op
          }, Bp.prototype.toString = function(op, gp) {
            return op === pp && (op = 10), 10 != op || gp ? ep(this, op, gp) : String(this.value)
          }, Ip.prototype.toString = Bp.prototype.toString, Ip.prototype.toJSON = ap.prototype.toJSON = Bp.prototype.toJSON = function() {
            return this.toString()
          }, ap.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, ap.prototype.toJSNumber = ap.prototype.valueOf, Bp.prototype.valueOf = function() {
            return this.value
          }, Bp.prototype.toJSNumber = Bp.prototype.valueOf, Ip.prototype.valueOf = Ip.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var Np = 0; Np < 1e3; Np++) Dp[Np] = Kp(Np), Np > 0 && (Dp[-Np] = Kp(-Np));
          return Dp.one = Dp[1], Dp.zero = Dp[0], Dp.minusOne = Dp[-1], Dp.max = Yp, Dp.min = xp, Dp.gcd = Qp, Dp.lcm = function(pp, op) {
            return pp = Kp(pp).abs(), op = Kp(op).abs(), pp.divide(Qp(pp, op)).multiply(op)
          }, Dp.isInstance = function(pp) {
            return pp instanceof ap || pp instanceof Bp || pp instanceof Ip
          }, Dp.randBetween = function(pp, op, Zp) {
            pp = Kp(pp), op = Kp(op);
            var Tp = Zp || Math.random,
              zp = xp(pp, op),
              Op = Yp(pp, op).subtract(zp).add(1);
            if (Op.isSmall) return zp.add(Math.floor(Tp() * Op));
            for (var ap = tp(Op, gp).value, Bp = [], Ip = !0, lp = 0; lp < ap.length; lp++) {
              var bp = Ip ? ap[lp] + (lp + 1 < ap.length ? ap[lp + 1] / gp : 0) : gp,
                jp = ip(Tp() * bp);
              Bp.push(jp), jp < ap[lp] && (Ip = !1)
            }
            return zp.add(Dp.zl(Bp, gp, !1))
          }, Dp.zl = function(pp, op, gp) {
            return hp(pp.map(Kp), Kp(op || 10), gp)
          }, Dp
        }();
        pp.hasOwnProperty("exports") && (pp.exports = op)
      }(cg)), cg.exports),
      wg = zp(Gg);

    function Pg(pp, op, gp) {
      let Zp = 0;
      for (let Tp = 0; Tp < gp; Tp++) {
        const gp = pp[op + Tp];
        if (void 0 === gp) break;
        Zp += gp * 16 ** Tp
      }
      return Zp
    }

    function Hg(pp) {
      const op = [];
      for (let gp = 0; gp < pp.length; gp++) {
        let Zp = Number(pp[gp]);
        for (let pp = 0; Zp || pp < op.length; pp++) Zp += 10 * (op[pp] || 0), op[pp] = Zp % 16, Zp = (Zp - op[pp]) / 16
      }
      return op
    }
    class ug {
      static fromString(pp) {
        return new ug(function(pp) {
          const op = Hg(pp),
            gp = Array(4);
          for (let Zp = 0; Zp < 4; Zp++) gp[3 - Zp] = Pg(op, 4 * Zp, 4);
          return gp
        }(pp), pp)
      }
      static fromBit(pp) {
        const op = Array(4),
          gp = Math.floor(pp / 16);
        for (let Zp = 0; Zp < 4; Zp++) op[3 - Zp] = Zp === gp ? 1 << pp - 16 * gp : 0;
        return new ug(op)
      }
      constructor(pp, op) {
        this.parts = pp, this.str = op
      }
      and(pp) {
        let {
          parts: op
        } = pp;
        return new ug(this.parts.map(((pp, gp) => pp & op[gp])))
      }
      or(pp) {
        let {
          parts: op
        } = pp;
        return new ug(this.parts.map(((pp, gp) => pp | op[gp])))
      }
      xor(pp) {
        let {
          parts: op
        } = pp;
        return new ug(this.parts.map(((pp, gp) => pp ^ op[gp])))
      }
      not() {
        return new ug(this.parts.map((pp => ~pp)))
      }
      equals(pp) {
        let {
          parts: op
        } = pp;
        return this.parts.every(((pp, gp) => pp === op[gp]))
      }
      toString() {
        if (null != this.str) return this.str;
        const pp = new Array(16);
        return this.parts.forEach(((op, gp) => {
          const Zp = Hg(op.toString());
          for (let Tp = 0; Tp < 4; Tp++) pp[Tp + 4 * gp] = Zp[3 - Tp] || 0
        })), this.str = wg.zl(pp, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const Yg = function() {
      try {
        return BigInt, !0
      } catch (pp) {
        return !1
      }
    }();
    Yg && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const xg = {},
      Qg = Yg ? function(pp) {
        return BigInt(pp)
      } : function(pp) {
        return pp instanceof ug ? pp : ("number" === typeof pp && (pp = pp.toString()), null != xg[pp] || (xg[pp] = ug.fromString(pp)), xg[pp])
      },
      Eg = Qg(0),
      hg = Yg ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Eg) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Eg)
      } : function() {
        let pp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Eg;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Eg).and(pp)
      },
      tg = Yg ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Eg) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Eg)
      } : function() {
        let pp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Eg;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Eg).or(pp)
      },
      eg = Yg ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Eg) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Eg)
      } : function() {
        let pp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Eg;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Eg).xor(pp)
      },
      fg = Yg ? function(pp, op) {
        return pp === op
      } : function(pp, op) {
        return null == pp || null == op ? pp == op : pp.equals(op)
      };
    var Kg, Ng, pZ, oZ, gZ = {
      combine: function() {
        let pp = arguments.length <= 0 ? void 0 : arguments[0];
        for (let op = 1; op < arguments.length; op++) pp = tg(pp, op < 0 || arguments.length <= op ? void 0 : arguments[op]);
        return pp
      },
      add: function(pp, op) {
        return op === Eg ? pp : tg(pp, op)
      },
      remove: function(pp, op) {
        return op === Eg ? pp : eg(pp, hg(pp, op))
      },
      filter: hg,
      invert: Yg ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Eg)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Eg).not()
      },
      has: function(pp, op) {
        return fg(hg(pp, op), op)
      },
      hasAny: function(pp, op) {
        return !fg(hg(pp, op), Eg)
      },
      equals: fg,
      deserialize: Qg,
      getFlag: Yg ? function(pp) {
        return BigInt(1) << BigInt(pp)
      } : function(pp) {
        return ug.fromBit(pp)
      }
    };
    ! function(pp) {
      pp[pp.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", pp[pp.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", pp[pp.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", pp[pp.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", pp[pp.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", pp[pp.RATELIMITED = 4002] = "RATELIMITED", pp[pp.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", pp[pp.INVALID_VERSION = 4004] = "INVALID_VERSION", pp[pp.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(Kg || (Kg = {})),
    function(pp) {
      pp[pp.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", pp[pp.INVALID_COMMAND = 4002] = "INVALID_COMMAND", pp[pp.INVALID_GUILD = 4003] = "INVALID_GUILD", pp[pp.INVALID_EVENT = 4004] = "INVALID_EVENT", pp[pp.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", pp[pp.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", pp[pp.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", pp[pp.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", pp[pp.INVALID_TOKEN = 4009] = "INVALID_TOKEN", pp[pp.INVALID_USER = 4010] = "INVALID_USER"
    }(Ng || (Ng = {})),
    function(pp) {
      pp.LANDSCAPE = "landscape", pp.PORTRAIT = "portrait"
    }(pZ || (pZ = {})),
    function(pp) {
      pp.MOBILE = "mobile", pp.DESKTOP = "desktop"
    }(oZ || (oZ = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: gZ.getFlag(0),
      KICK_MEMBERS: gZ.getFlag(1),
      BAN_MEMBERS: gZ.getFlag(2),
      ADMINISTRATOR: gZ.getFlag(3),
      MANAGE_CHANNELS: gZ.getFlag(4),
      MANAGE_GUILD: gZ.getFlag(5),
      ADD_REACTIONS: gZ.getFlag(6),
      VIEW_AUDIT_LOG: gZ.getFlag(7),
      PRIORITY_SPEAKER: gZ.getFlag(8),
      STREAM: gZ.getFlag(9),
      VIEW_CHANNEL: gZ.getFlag(10),
      SEND_MESSAGES: gZ.getFlag(11),
      SEND_TTS_MESSAGES: gZ.getFlag(12),
      MANAGE_MESSAGES: gZ.getFlag(13),
      EMBED_LINKS: gZ.getFlag(14),
      ATTACH_FILES: gZ.getFlag(15),
      READ_MESSAGE_HISTORY: gZ.getFlag(16),
      MENTION_EVERYONE: gZ.getFlag(17),
      USE_EXTERNAL_EMOJIS: gZ.getFlag(18),
      VIEW_GUILD_INSIGHTS: gZ.getFlag(19),
      CONNECT: gZ.getFlag(20),
      SPEAK: gZ.getFlag(21),
      MUTE_MEMBERS: gZ.getFlag(22),
      DEAFEN_MEMBERS: gZ.getFlag(23),
      MOVE_MEMBERS: gZ.getFlag(24),
      USE_VAD: gZ.getFlag(25),
      CHANGE_NICKNAME: gZ.getFlag(26),
      MANAGE_NICKNAMES: gZ.getFlag(27),
      MANAGE_ROLES: gZ.getFlag(28),
      MANAGE_WEBHOOKS: gZ.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: gZ.getFlag(30),
      USE_APPLICATION_COMMANDS: gZ.getFlag(31),
      REQUEST_TO_SPEAK: gZ.getFlag(32),
      MANAGE_EVENTS: gZ.getFlag(33),
      MANAGE_THREADS: gZ.getFlag(34),
      CREATE_PUBLIC_THREADS: gZ.getFlag(35),
      CREATE_PRIVATE_THREADS: gZ.getFlag(36),
      USE_EXTERNAL_STICKERS: gZ.getFlag(37),
      SEND_MESSAGES_IN_THREADS: gZ.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: gZ.getFlag(39),
      MODERATE_MEMBERS: gZ.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: gZ.getFlag(41),
      USE_SOUNDBOARD: gZ.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: gZ.getFlag(43),
      CREATE_EVENTS: gZ.getFlag(44),
      USE_EXTERNAL_SOUNDS: gZ.getFlag(45),
      SEND_VOICE_MESSAGES: gZ.getFlag(46),
      SEND_POLLS: gZ.getFlag(49),
      USE_EXTERNAL_APPS: gZ.getFlag(50)
    });

    function ZZ(pp) {
      return kg((op => {
        var gp;
        const [Zp] = null !== (gp = Object.entries(pp).find((pp => {
          let [, gp] = pp;
          return gp === op
        }))) && void 0 !== gp ? gp : [];
        return null != op && void 0 === Zp ? pp.UNHANDLED : op
      }), Ko().or(No()))
    }

    function TZ(pp) {
      const op = to().transform((op => {
        const gp = pp.safeParse(op);
        return gp.success ? gp.data : pp._def.defaultValue()
      }));
      return op.overlayType = pp, op
    }
    const zZ = Wg.object({
        image_url: Wg.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      OZ = Wg.object({
        mediaUrl: Wg.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      DZ = Wg.object({
        access_token: Wg.union([Wg.string(), Wg.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      aZ = Wg.object({
        access_token: Wg.string(),
        user: Wg.object({
          username: Wg.string(),
          discriminator: Wg.string(),
          id: Wg.string(),
          avatar: Wg.union([Wg.string(), Wg.null()]).optional(),
          public_flags: Wg.number(),
          global_name: Wg.union([Wg.string(), Wg.null()]).optional()
        }),
        scopes: Wg.array(TZ(Wg.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(Wg.literal(-1)).default(-1))),
        expires: Wg.string(),
        application: Wg.object({
          description: Wg.string(),
          icon: Wg.union([Wg.string(), Wg.null()]).optional(),
          id: Wg.string(),
          rpc_origins: Wg.array(Wg.string()).optional(),
          name: Wg.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      BZ = Wg.object({
        participants: Wg.array(Wg.object({
          id: Wg.string(),
          username: Wg.string(),
          global_name: Wg.union([Wg.string(), Wg.null()]).optional(),
          discriminator: Wg.string(),
          avatar: Wg.union([Wg.string(), Wg.null()]).optional(),
          flags: Wg.number(),
          bot: Wg.boolean(),
          avatar_decoration_data: Wg.union([Wg.object({
            asset: Wg.union([Wg.string(), Wg.null()]).optional(),
            skuId: Wg.string().optional(),
            expiresAt: Wg.number().optional()
          }), Wg.null()]).optional(),
          premium_type: Wg.union([Wg.number(), Wg.null()]).optional(),
          nickname: Wg.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      IZ = Wg.object({
        command: Wg.string(),
        options: Wg.array(Wg.object({
          name: Wg.string(),
          value: Wg.string()
        })).optional(),
        content: Wg.string().max(2e3).optional(),
        require_launch_channel: Wg.boolean().optional(),
        preview_image: Wg.object({
          height: Wg.number(),
          url: Wg.string(),
          width: Wg.number()
        }).optional(),
        components: Wg.array(Wg.object({
          type: Wg.literal(1),
          components: Wg.array(Wg.object({
            type: Wg.literal(2),
            style: Wg.number().gte(1).lte(5),
            label: Wg.string().max(80).optional(),
            custom_id: Wg.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: Wg.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      lZ = Wg.object({
        success: Wg.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      bZ = Wg.object({
        custom_id: Wg.string().max(64).optional(),
        message: Wg.string().max(1e3),
        link_id: Wg.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      jZ = Wg.object({
        success: Wg.boolean(),
        didCopyLink: Wg.boolean(),
        didSendMessage: Wg.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      qZ = Wg.object({
        relationships: Wg.array(Wg.object({
          type: Wg.number(),
          user: Wg.object({
            id: Wg.string(),
            username: Wg.string(),
            global_name: Wg.union([Wg.string(), Wg.null()]).optional(),
            discriminator: Wg.string(),
            avatar: Wg.union([Wg.string(), Wg.null()]).optional(),
            flags: Wg.number(),
            bot: Wg.boolean(),
            avatar_decoration_data: Wg.union([Wg.object({
              asset: Wg.union([Wg.string(), Wg.null()]).optional(),
              skuId: Wg.string().optional(),
              expiresAt: Wg.number().optional()
            }), Wg.null()]).optional(),
            premium_type: Wg.union([Wg.number(), Wg.null()]).optional()
          }),
          presence: Wg.object({
            status: Wg.string(),
            activity: Wg.union([Wg.object({
              session_id: Wg.string().optional(),
              type: Wg.number().optional(),
              name: Wg.string(),
              url: Wg.union([Wg.string(), Wg.null()]).optional(),
              application_id: Wg.string().optional(),
              status_display_type: Wg.number().optional(),
              state: Wg.string().optional(),
              state_url: Wg.string().optional(),
              details: Wg.string().optional(),
              details_url: Wg.string().optional(),
              emoji: Wg.union([Wg.object({
                name: Wg.string(),
                id: Wg.union([Wg.string(), Wg.null()]).optional(),
                animated: Wg.union([Wg.boolean(), Wg.null()]).optional()
              }), Wg.null()]).optional(),
              assets: Wg.object({
                large_image: Wg.string().optional(),
                large_text: Wg.string().optional(),
                large_url: Wg.string().optional(),
                small_image: Wg.string().optional(),
                small_text: Wg.string().optional(),
                small_url: Wg.string().optional()
              }).optional(),
              timestamps: Wg.object({
                start: Wg.number().optional(),
                end: Wg.number().optional()
              }).optional(),
              party: Wg.object({
                id: Wg.string().optional(),
                size: Wg.array(Wg.number()).min(2).max(2).optional(),
                privacy: Wg.number().optional()
              }).optional(),
              secrets: Wg.object({
                match: Wg.string().optional(),
                join: Wg.string().optional()
              }).optional(),
              sync_id: Wg.string().optional(),
              created_at: Wg.number().optional(),
              instance: Wg.boolean().optional(),
              flags: Wg.number().optional(),
              metadata: Wg.object({}).optional(),
              platform: Wg.string().optional(),
              supported_platforms: Wg.array(Wg.string()).optional(),
              buttons: Wg.array(Wg.string()).optional(),
              hangStatus: Wg.string().optional()
            }), Wg.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      CZ = Wg.object({
        user_id: Wg.string(),
        content: Wg.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      iZ = Wg.object({
        id: Wg.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      UZ = Wg.union([Wg.object({
        id: Wg.string(),
        username: Wg.string(),
        global_name: Wg.union([Wg.string(), Wg.null()]).optional(),
        discriminator: Wg.string(),
        avatar: Wg.union([Wg.string(), Wg.null()]).optional(),
        flags: Wg.number(),
        bot: Wg.boolean(),
        avatar_decoration_data: Wg.union([Wg.object({
          asset: Wg.union([Wg.string(), Wg.null()]).optional(),
          skuId: Wg.string().optional(),
          expiresAt: Wg.number().optional()
        }), Wg.null()]).optional(),
        premium_type: Wg.union([Wg.number(), Wg.null()]).optional()
      }), Wg.null()]),
      rZ = Wg.object({
        quest_id: Wg.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      dZ = Wg.object({
        quest_id: Wg.string(),
        is_enrolled: Wg.boolean(),
        enrolled_at: Wg.union([Wg.string(), Wg.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      VZ = Wg.object({
        quest_id: Wg.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      vZ = Wg.object({
        success: Wg.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      SZ = Wg.object({
        quest_id: Wg.string(),
        enrolled_at: Wg.union([Wg.string(), Wg.null()]).optional(),
        completed_at: Wg.union([Wg.string(), Wg.null()]).optional(),
        external_cta_url: Wg.string()
      }).describe('Response for "GET_QUEST" Command'),
      RZ = Wg.object({
        ticket: Wg.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var FZ;
    ! function(pp) {
      pp.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", pp.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", pp.AUTHENTICATE = "AUTHENTICATE", pp.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", pp.SHARE_INTERACTION = "SHARE_INTERACTION", pp.SHARE_LINK = "SHARE_LINK", pp.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", pp.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", pp.GET_USER = "GET_USER", pp.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", pp.QUEST_START_TIMER = "QUEST_START_TIMER", pp.GET_QUEST = "GET_QUEST", pp.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(FZ || (FZ = {}));
    const AZ = Wg.object({}).optional().nullable(),
      yZ = Wg.void(),
      sZ = {
        [FZ.INITIATE_IMAGE_UPLOAD]: {
          request: yZ,
          response: zZ
        },
        [FZ.OPEN_SHARE_MOMENT_DIALOG]: {
          request: OZ,
          response: AZ
        },
        [FZ.AUTHENTICATE]: {
          request: DZ,
          response: aZ
        },
        [FZ.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: yZ,
          response: BZ
        },
        [FZ.SHARE_INTERACTION]: {
          request: IZ,
          response: lZ
        },
        [FZ.SHARE_LINK]: {
          request: bZ,
          response: jZ
        },
        [FZ.GET_RELATIONSHIPS]: {
          request: yZ,
          response: qZ
        },
        [FZ.INVITE_USER_EMBEDDED]: {
          request: CZ,
          response: AZ
        },
        [FZ.GET_USER]: {
          request: iZ,
          response: UZ
        },
        [FZ.GET_QUEST_ENROLLMENT_STATUS]: {
          request: rZ,
          response: dZ
        },
        [FZ.QUEST_START_TIMER]: {
          request: VZ,
          response: vZ
        },
        [FZ.GET_QUEST]: {
          request: yZ,
          response: SZ
        },
        [FZ.REQUEST_PROXY_TICKET_REFRESH]: {
          request: yZ,
          response: RZ
        }
      },
      JZ = "DISPATCH";
    var LZ;
    ! function(pp) {
      pp.AUTHORIZE = "AUTHORIZE", pp.GET_GUILDS = "GET_GUILDS", pp.GET_GUILD = "GET_GUILD", pp.GET_CHANNEL = "GET_CHANNEL", pp.GET_CHANNELS = "GET_CHANNELS", pp.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", pp.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", pp.SUBSCRIBE = "SUBSCRIBE", pp.UNSUBSCRIBE = "UNSUBSCRIBE", pp.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", pp.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", pp.SET_ACTIVITY = "SET_ACTIVITY", pp.GET_SKUS = "GET_SKUS", pp.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", pp.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", pp.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", pp.START_PURCHASE = "START_PURCHASE", pp.SET_CONFIG = "SET_CONFIG", pp.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", pp.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", pp.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", pp.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", pp.CAPTURE_LOG = "CAPTURE_LOG", pp.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", pp.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", pp.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", pp.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", pp.AUTHENTICATE = "AUTHENTICATE", pp.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", pp.GET_QUEST = "GET_QUEST", pp.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", pp.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", pp.GET_USER = "GET_USER", pp.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", pp.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", pp.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", pp.QUEST_START_TIMER = "QUEST_START_TIMER", pp.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", pp.SHARE_INTERACTION = "SHARE_INTERACTION", pp.SHARE_LINK = "SHARE_LINK"
    }(LZ || (LZ = {}));
    const kZ = bg({
        cmd: Ko(),
        data: ag(),
        evt: Og(),
        nonce: Ko()
      }).passthrough(),
      MZ = (ZZ(Object.assign(Object.assign({}, aZ.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), qZ.shape.relationships.element),
      nZ = bg({
        id: Ko(),
        username: Ko(),
        discriminator: Ko(),
        global_name: Ko().optional().nullable(),
        avatar: Ko().optional().nullable(),
        avatar_decoration_data: bg({
          asset: Ko(),
          sku_id: Ko().optional()
        }).nullable(),
        bot: gg(),
        flags: No().optional().nullable(),
        premium_type: No().optional().nullable()
      }),
      XZ = bg({
        user: nZ,
        nick: Ko().optional().nullable(),
        roles: lg(Ko()),
        joined_at: Ko(),
        deaf: gg(),
        mute: gg()
      }),
      mZ = bg({
        user_id: Ko(),
        nick: Ko().optional().nullable(),
        guild_id: Ko(),
        avatar: Ko().optional().nullable(),
        avatar_decoration_data: bg({
          asset: Ko(),
          sku_id: Ko().optional().nullable()
        }).optional().nullable(),
        color_string: Ko().optional().nullable()
      }),
      WZ = bg({
        id: Ko(),
        name: Ko().optional().nullable(),
        roles: lg(Ko()).optional().nullable(),
        user: nZ.optional().nullable(),
        require_colons: gg().optional().nullable(),
        managed: gg().optional().nullable(),
        animated: gg().optional().nullable(),
        available: gg().optional().nullable()
      }),
      cZ = bg({
        mute: gg(),
        deaf: gg(),
        self_mute: gg(),
        self_deaf: gg(),
        suppress: gg()
      }),
      GZ = bg({
        mute: gg(),
        nick: Ko(),
        user: nZ,
        voice_state: cZ,
        volume: No()
      }),
      wZ = ZZ({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      PZ = bg({
        name: Ko(),
        type: No(),
        url: Ko().optional().nullable(),
        created_at: No().optional().nullable(),
        timestamps: bg({
          start: No(),
          end: No()
        }).partial().optional().nullable(),
        application_id: Ko().optional().nullable(),
        details: Ko().optional().nullable(),
        details_url: Ko().url().optional().nullable(),
        state: Ko().optional().nullable(),
        state_url: Ko().url().optional().nullable(),
        emoji: WZ.optional().nullable(),
        party: bg({
          id: Ko().optional().nullable(),
          size: lg(No()).optional().nullable()
        }).optional().nullable(),
        assets: bg({
          large_image: Ko().nullable(),
          large_text: Ko().nullable(),
          large_url: Ko().url().optional().nullable(),
          small_image: Ko().nullable(),
          small_text: Ko().nullable(),
          small_url: Ko().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: bg({
          join: Ko(),
          match: Ko()
        }).partial().optional().nullable(),
        instance: gg().optional().nullable(),
        flags: No().optional().nullable()
      }),
      HZ = bg({
        id: Ko(),
        type: ZZ({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: Ko(),
        deny: Ko()
      }),
      uZ = {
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
      YZ = bg({
        id: Ko(),
        type: ZZ(uZ),
        guild_id: Ko().optional().nullable(),
        position: No().optional().nullable(),
        permission_overwrites: lg(HZ).optional().nullable(),
        name: Ko().optional().nullable(),
        topic: Ko().optional().nullable(),
        nsfw: gg().optional().nullable(),
        last_message_id: Ko().optional().nullable(),
        bitrate: No().optional().nullable(),
        user_limit: No().optional().nullable(),
        rate_limit_per_user: No().optional().nullable(),
        recipients: lg(nZ).optional().nullable(),
        icon: Ko().optional().nullable(),
        owner_id: Ko().optional().nullable(),
        application_id: Ko().optional().nullable(),
        parent_id: Ko().optional().nullable(),
        last_pin_timestamp: Ko().optional().nullable()
      }),
      xZ = bg({
        user: nZ,
        guild_id: Ko(),
        status: wZ,
        activities: lg(PZ),
        client_status: bg({
          desktop: wZ,
          mobile: wZ,
          web: wZ
        }).partial()
      }),
      QZ = bg({
        id: Ko(),
        name: Ko(),
        color: No(),
        hoist: gg(),
        position: No(),
        permissions: Ko(),
        managed: gg(),
        mentionable: gg()
      }),
      EZ = (bg({
        id: Ko(),
        name: Ko(),
        owner_id: Ko(),
        icon: Ko().nullable(),
        icon_hash: Ko().optional().nullable(),
        splash: Ko().nullable(),
        discovery_splash: Ko().nullable(),
        owner: gg().optional().nullable(),
        permissions: Ko().optional().nullable(),
        region: Ko(),
        afk_channel_id: Ko().nullable(),
        afk_timeout: No(),
        widget_enabled: gg().optional().nullable(),
        widget_channel_id: Ko().optional().nullable(),
        verification_level: No(),
        default_message_notifications: No(),
        explicit_content_filter: No(),
        roles: lg(QZ),
        emojis: lg(WZ),
        features: lg(Ko()),
        mfa_level: No(),
        application_id: Ko().nullable(),
        system_channel_id: Ko().nullable(),
        system_channel_flags: No(),
        rules_channel_id: Ko().nullable(),
        joined_at: Ko().optional().nullable(),
        large: gg().optional().nullable(),
        unavailable: gg().optional().nullable(),
        member_count: No().optional().nullable(),
        voice_states: lg(cZ).optional().nullable(),
        members: lg(XZ).optional().nullable(),
        channels: lg(YZ).optional().nullable(),
        presences: lg(xZ).optional().nullable(),
        max_presences: No().optional().nullable(),
        max_members: No().optional().nullable(),
        vanity_url_code: Ko().nullable(),
        description: Ko().nullable(),
        banner: Ko().nullable(),
        premium_tier: No(),
        premium_subscription_count: No().optional().nullable(),
        preferred_locale: Ko(),
        public_updates_channel_id: Ko().nullable(),
        max_video_channel_users: No().optional().nullable(),
        approximate_member_count: No().optional().nullable(),
        approximate_presence_count: No().optional().nullable()
      }), bg({
        id: Ko(),
        guild_id: Ko(),
        type: No(),
        name: Ko()
      })),
      hZ = bg({
        id: Ko(),
        filename: Ko(),
        size: No(),
        url: Ko(),
        proxy_url: Ko(),
        height: No().optional().nullable(),
        width: No().optional().nullable()
      }),
      tZ = bg({
        text: Ko(),
        icon_url: Ko().optional().nullable(),
        proxy_icon_url: Ko().optional().nullable()
      }),
      eZ = bg({
        url: Ko().optional().nullable(),
        proxy_url: Ko().optional().nullable(),
        height: No().optional().nullable(),
        width: No().optional().nullable()
      }),
      fZ = eZ.omit({
        proxy_url: !0
      }),
      KZ = bg({
        name: Ko().optional().nullable(),
        url: Ko().optional().nullable()
      }),
      NZ = bg({
        name: Ko().optional().nullable(),
        url: Ko().optional().nullable(),
        icon_url: Ko().optional().nullable(),
        proxy_icon_url: Ko().optional().nullable()
      }),
      pT = bg({
        name: Ko(),
        value: Ko(),
        inline: gg()
      }),
      oT = bg({
        title: Ko().optional().nullable(),
        type: Ko().optional().nullable(),
        description: Ko().optional().nullable(),
        url: Ko().optional().nullable(),
        timestamp: Ko().optional().nullable(),
        color: No().optional().nullable(),
        footer: tZ.optional().nullable(),
        image: eZ.optional().nullable(),
        thumbnail: eZ.optional().nullable(),
        video: fZ.optional().nullable(),
        provider: KZ.optional().nullable(),
        author: NZ.optional().nullable(),
        fields: lg(pT).optional().nullable()
      }),
      gT = bg({
        count: No(),
        me: gg(),
        emoji: WZ
      }),
      ZT = bg({
        type: No(),
        party_id: Ko().optional().nullable()
      }),
      TT = bg({
        id: Ko(),
        cover_image: Ko().optional().nullable(),
        description: Ko(),
        icon: Ko().optional().nullable(),
        name: Ko()
      }),
      zT = bg({
        message_id: Ko().optional().nullable(),
        channel_id: Ko().optional().nullable(),
        guild_id: Ko().optional().nullable()
      }),
      OT = bg({
        id: Ko(),
        channel_id: Ko(),
        guild_id: Ko().optional().nullable(),
        author: nZ.optional().nullable(),
        member: XZ.optional().nullable(),
        content: Ko(),
        timestamp: Ko(),
        edited_timestamp: Ko().optional().nullable(),
        tts: gg(),
        mention_everyone: gg(),
        mentions: lg(nZ),
        mention_roles: lg(Ko()),
        mention_channels: lg(EZ),
        attachments: lg(hZ),
        embeds: lg(oT),
        reactions: lg(gT).optional().nullable(),
        nonce: qg([Ko(), No()]).optional().nullable(),
        pinned: gg(),
        webhook_id: Ko().optional().nullable(),
        type: No(),
        activity: ZT.optional().nullable(),
        application: TT.optional().nullable(),
        message_reference: zT.optional().nullable(),
        flags: No().optional().nullable(),
        stickers: lg(ag()).optional().nullable(),
        referenced_message: ag().optional().nullable()
      }),
      DT = bg({
        id: Ko(),
        name: Ko()
      }),
      aT = bg({
        type: ZZ({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: No(),
        name: Ko()
      }),
      BT = bg({
        type: ZZ({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: gg(),
        threshold: No(),
        shortcut: lg(aT),
        delay: No()
      }),
      IT = bg({
        device_id: Ko(),
        volume: No(),
        available_devices: lg(DT)
      }),
      lT = (bg({
        type: ZZ({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: Ko(),
        vendor: bg({
          name: Ko(),
          url: Ko()
        }),
        model: bg({
          name: Ko(),
          url: Ko()
        }),
        related: lg(Ko()),
        echo_cancellation: gg().optional().nullable(),
        noise_suppression: gg().optional().nullable(),
        automatic_gain_control: gg().optional().nullable(),
        hardware_mute: gg().optional().nullable()
      }), bg({
        id: Ko(),
        name: Ko(),
        type: ZZ({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: bg({
          amount: No(),
          currency: Ko()
        }),
        application_id: Ko(),
        flags: No(),
        release_date: Ko().nullable()
      })),
      bT = bg({
        id: Ko(),
        sku_id: Ko(),
        application_id: Ko(),
        user_id: Ko(),
        gift_code_flags: No(),
        type: ZZ({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: Ko().optional().nullable(),
        branches: lg(Ko()).optional().nullable(),
        starts_at: Ko().optional().nullable(),
        ends_at: Ko().optional().nullable(),
        parent_id: Ko().optional().nullable(),
        consumed: gg().optional().nullable(),
        deleted: gg().optional().nullable(),
        gift_code_batch_id: Ko().optional().nullable()
      }),
      jT = (ZZ({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), ZZ({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      qT = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      CT = (ZZ(qT), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      iT = (ZZ(CT), "ERROR");
    var UT;
    ! function(pp) {
      pp.READY = "READY", pp.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", pp.SPEAKING_START = "SPEAKING_START", pp.SPEAKING_STOP = "SPEAKING_STOP", pp.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", pp.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", pp.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", pp.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", pp.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", pp.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", pp.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", pp.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", pp.ACTIVITY_JOIN = "ACTIVITY_JOIN", pp.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(UT || (UT = {}));
    const rT = kZ.extend({
        evt: Ag(UT),
        nonce: Ko().nullable(),
        cmd: Rg(JZ),
        data: bg({}).passthrough()
      }),
      dT = kZ.extend({
        evt: Rg(iT),
        data: bg({
          code: No(),
          message: Ko().optional()
        }).passthrough(),
        cmd: Ag(LZ),
        nonce: Ko().nullable()
      }),
      VT = rT.extend({
        evt: Ko()
      }),
      vT = qg([rT, VT, dT]);
    const ST = {
      [UT.READY]: {
        payload: rT.extend({
          evt: Rg(UT.READY),
          data: bg({
            v: No(),
            config: bg({
              cdn_host: Ko().optional(),
              api_endpoint: Ko(),
              environment: Ko()
            }),
            user: bg({
              id: Ko(),
              username: Ko(),
              discriminator: Ko(),
              avatar: Ko().optional()
            }).optional()
          })
        })
      },
      [UT.VOICE_STATE_UPDATE]: {
        payload: rT.extend({
          evt: Rg(UT.VOICE_STATE_UPDATE),
          data: GZ
        }),
        subscribeArgs: bg({
          channel_id: Ko()
        })
      },
      [UT.SPEAKING_START]: {
        payload: rT.extend({
          evt: Rg(UT.SPEAKING_START),
          data: bg({
            lobby_id: Ko().optional(),
            channel_id: Ko().optional(),
            user_id: Ko()
          })
        }),
        subscribeArgs: bg({
          lobby_id: Ko().nullable().optional(),
          channel_id: Ko().nullable().optional()
        })
      },
      [UT.SPEAKING_STOP]: {
        payload: rT.extend({
          evt: Rg(UT.SPEAKING_STOP),
          data: bg({
            lobby_id: Ko().optional(),
            channel_id: Ko().optional(),
            user_id: Ko()
          })
        }),
        subscribeArgs: bg({
          lobby_id: Ko().nullable().optional(),
          channel_id: Ko().nullable().optional()
        })
      },
      [UT.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: rT.extend({
          evt: Rg(UT.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: bg({
            layout_mode: ZZ(CT)
          })
        })
      },
      [UT.ORIENTATION_UPDATE]: {
        payload: rT.extend({
          evt: Rg(UT.ORIENTATION_UPDATE),
          data: bg({
            screen_orientation: ZZ(qT),
            orientation: Ag(pZ)
          })
        })
      },
      [UT.CURRENT_USER_UPDATE]: {
        payload: rT.extend({
          evt: Rg(UT.CURRENT_USER_UPDATE),
          data: nZ
        })
      },
      [UT.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: rT.extend({
          evt: Rg(UT.CURRENT_GUILD_MEMBER_UPDATE),
          data: mZ
        }),
        subscribeArgs: bg({
          guild_id: Ko()
        })
      },
      [UT.ENTITLEMENT_CREATE]: {
        payload: rT.extend({
          evt: Rg(UT.ENTITLEMENT_CREATE),
          data: bg({
            entitlement: bT
          })
        })
      },
      [UT.THERMAL_STATE_UPDATE]: {
        payload: rT.extend({
          evt: Rg(UT.THERMAL_STATE_UPDATE),
          data: bg({
            thermal_state: jT
          })
        })
      },
      [UT.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: rT.extend({
          evt: Rg(UT.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: bg({
            participants: BZ.shape.participants
          })
        })
      },
      [UT.RELATIONSHIP_UPDATE]: {
        payload: rT.extend({
          evt: Rg(UT.RELATIONSHIP_UPDATE),
          data: MZ
        })
      },
      [UT.ACTIVITY_JOIN]: {
        payload: rT.extend({
          evt: Rg(UT.ACTIVITY_JOIN),
          data: bg({
            applicationId: Ko(),
            secret: Ko()
          })
        })
      },
      [UT.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: rT.extend({
          evt: Rg(UT.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: bg({
            quest_id: Ko(),
            is_enrolled: gg(),
            enrolled_at: Ko().date()
          })
        })
      }
    };
    const RT = bg({}).nullable(),
      FT = bg({
        code: Ko()
      }),
      AT = bg({
        guilds: lg(bg({
          id: Ko(),
          name: Ko()
        }))
      }),
      yT = bg({
        id: Ko(),
        name: Ko(),
        icon_url: Ko().optional(),
        members: lg(XZ)
      }),
      sT = bg({
        id: Ko(),
        type: ZZ(uZ),
        guild_id: Ko().optional().nullable(),
        name: Ko().optional().nullable(),
        topic: Ko().optional().nullable(),
        bitrate: No().optional().nullable(),
        user_limit: No().optional().nullable(),
        position: No().optional().nullable(),
        voice_states: lg(GZ),
        messages: lg(OT)
      }),
      JT = bg({
        channels: lg(YZ)
      }),
      LT = (sT.nullable(), sT.nullable()),
      kT = sT.nullable(),
      MT = (bg({
        input: IT,
        output: IT,
        mode: BT,
        automatic_gain_control: gg(),
        echo_cancellation: gg(),
        noise_suppression: gg(),
        qos: gg(),
        silence_warning: gg(),
        deaf: gg(),
        mute: gg()
      }), bg({
        evt: Ko()
      })),
      nT = bg({
        shortcut: aT
      }),
      XT = PZ,
      mT = bg({
        skus: lg(lT)
      }),
      WT = bg({
        entitlements: lg(bT)
      }),
      cT = lg(bT).nullable(),
      GT = bg({
        use_interactive_pip: gg()
      }),
      wT = bg({
        locale: Ko()
      }),
      PT = bg({
        enabled: gg()
      }),
      HT = bg({
        permissions: og().or(Ko())
      }),
      uT = TZ(bg({
        opened: gg().or(Og())
      }).default({
        opened: null
      })),
      YT = bg({
        iosKeyboardResizesView: Jg(gg())
      }),
      xT = kZ.extend({
        cmd: Ag(LZ),
        evt: Og()
      });

    function QT(pp) {
      let {
        cmd: op,
        data: gp
      } = pp;
      switch (op) {
        case LZ.AUTHORIZE:
          return FT.parse(gp);
        case LZ.CAPTURE_SHORTCUT:
          return nT.parse(gp);
        case LZ.ENCOURAGE_HW_ACCELERATION:
          return PT.parse(gp);
        case LZ.GET_CHANNEL:
          return sT.parse(gp);
        case LZ.GET_CHANNELS:
          return JT.parse(gp);
        case LZ.GET_CHANNEL_PERMISSIONS:
          return HT.parse(gp);
        case LZ.GET_GUILD:
          return yT.parse(gp);
        case LZ.GET_GUILDS:
          return AT.parse(gp);
        case LZ.GET_PLATFORM_BEHAVIORS:
          return YT.parse(gp);
        case LZ.GET_CHANNEL:
          return sT.parse(gp);
        case LZ.SELECT_TEXT_CHANNEL:
          return kT.parse(gp);
        case LZ.SELECT_VOICE_CHANNEL:
          return LT.parse(gp);
        case LZ.SET_ACTIVITY:
          return XT.parse(gp);
        case LZ.GET_SKUS_EMBEDDED:
          return mT.parse(gp);
        case LZ.GET_ENTITLEMENTS_EMBEDDED:
          return WT.parse(gp);
        case LZ.SET_CONFIG:
          return GT.parse(gp);
        case LZ.START_PURCHASE:
          return cT.parse(gp);
        case LZ.SUBSCRIBE:
        case LZ.UNSUBSCRIBE:
          return MT.parse(gp);
        case LZ.USER_SETTINGS_GET_LOCALE:
          return wT.parse(gp);
        case LZ.OPEN_EXTERNAL_LINK:
          return uT.parse(gp);
        case LZ.SET_ORIENTATION_LOCK_STATE:
        case LZ.SET_CERTIFIED_DEVICES:
        case LZ.SEND_ANALYTICS_EVENT:
        case LZ.OPEN_INVITE_DIALOG:
        case LZ.CAPTURE_LOG:
        case LZ.GET_SKUS:
        case LZ.GET_ENTITLEMENTS:
          return RT.parse(gp);
        case LZ.AUTHENTICATE:
        case LZ.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case LZ.GET_QUEST:
        case LZ.GET_QUEST_ENROLLMENT_STATUS:
        case LZ.GET_RELATIONSHIPS:
        case LZ.GET_USER:
        case LZ.INITIATE_IMAGE_UPLOAD:
        case LZ.INVITE_USER_EMBEDDED:
        case LZ.OPEN_SHARE_MOMENT_DIALOG:
        case LZ.QUEST_START_TIMER:
        case LZ.REQUEST_PROXY_TICKET_REFRESH:
        case LZ.SHARE_INTERACTION:
        case LZ.SHARE_LINK:
          const {
            response: pp
          } = sZ[op];
          return pp.parse(gp);
        default:
          ! function(pp, op) {
            throw op
          }(0, new Error(`Unrecognized command ${op}`))
      }
    }
    bg({
      frame_id: Ko(),
      platform: Ag(oZ).optional().nullable()
    }), bg({
      v: Rg(1),
      encoding: Rg("json").optional(),
      client_id: Ko(),
      frame_id: Ko()
    });
    const ET = bg({
        code: No(),
        message: Ko().optional()
      }),
      hT = bg({
        evt: Ko().nullable(),
        nonce: Ko().nullable(),
        data: ag().nullable(),
        cmd: Ko()
      }).passthrough();

    function tT(pp) {
      const op = hT.parse(pp);
      return null != op.evt ? op.evt === iT ? dT.parse(op) : function(pp) {
        const op = pp.evt;
        if (!(op in UT)) throw new Error(`Unrecognized event type ${pp.evt}`);
        return ST[op].payload.parse(pp)
      }(vT.parse(op)) : function(pp) {
        return Object.assign(Object.assign({}, pp), {
          data: QT(pp)
        })
      }(xT.passthrough().parse(op))
    }

    function eT(pp, op, gp) {
      let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const Tp = kZ.extend({
        cmd: Rg(op),
        data: gp
      });
      return async gp => {
        const zp = await pp({
          cmd: op,
          args: gp,
          transfer: Zp(gp)
        });
        return Tp.parse(zp).data
      }
    }

    function fT(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const gp = sZ[pp].response,
        Zp = kZ.extend({
          cmd: Rg(pp),
          data: gp
        });
      return gp => async Tp => {
        const zp = await gp({
          cmd: pp,
          args: Tp,
          transfer: op(Tp)
        });
        return Zp.parse(zp).data
      }
    }
    const KT = pp => eT(pp, LZ.AUTHORIZE, FT),
      NT = pp => eT(pp, LZ.CAPTURE_LOG, RT),
      pz = pp => eT(pp, LZ.ENCOURAGE_HW_ACCELERATION, PT),
      oz = pp => eT(pp, LZ.GET_CHANNEL, sT),
      gz = pp => eT(pp, LZ.GET_ENTITLEMENTS_EMBEDDED, WT),
      Zz = pp => eT(pp, LZ.GET_SKUS_EMBEDDED, mT),
      Tz = pp => eT(pp, LZ.GET_CHANNEL_PERMISSIONS, HT),
      zz = pp => eT(pp, LZ.GET_PLATFORM_BEHAVIORS, YT),
      Oz = pp => eT(pp, LZ.OPEN_EXTERNAL_LINK, uT),
      Dz = pp => eT(pp, LZ.OPEN_INVITE_DIALOG, RT);
    PZ.hb({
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
      type: PZ.shape.type.optional(),
      instance: PZ.shape.instance.optional()
    }).nullable();
    const az = pp => eT(pp, LZ.SET_ACTIVITY, XT),
      Bz = pp => eT(pp, LZ.SET_CONFIG, GT);
    const Iz = pp => ({
        lock_state: pp.lock_state,
        picture_in_picture_lock_state: pp.picture_in_picture_lock_state
      }),
      lz = pp => function(pp) {
        let {
          sendCommand: op,
          cmd: gp,
          response: Zp,
          fallbackTransform: Tp,
          transferTransform: zp = () => {}
        } = pp;
        const Op = kZ.extend({
          cmd: Rg(gp),
          data: Zp
        });
        return async pp => {
          try {
            const Zp = await op({
              cmd: gp,
              args: pp,
              transfer: zp(pp)
            });
            return Op.parse(Zp).data
          } catch (Zp) {
            if (Zp.code === Ng.INVALID_PAYLOAD) {
              const Zp = Tp(pp),
                Dp = await op({
                  cmd: gp,
                  args: Zp,
                  transfer: zp(Zp)
                });
              return Op.parse(Dp).data
            }
            throw Zp
          }
        }
      }({
        sendCommand: pp,
        cmd: LZ.SET_ORIENTATION_LOCK_STATE,
        response: RT,
        fallbackTransform: Iz
      }),
      bz = pp => eT(pp, LZ.START_PURCHASE, cT),
      jz = pp => eT(pp, LZ.USER_SETTINGS_GET_LOCALE, wT),
      qz = fT(FZ.AUTHENTICATE),
      Cz = fT(FZ.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      iz = fT(FZ.GET_QUEST),
      Uz = fT(FZ.GET_QUEST_ENROLLMENT_STATUS),
      rz = fT(FZ.GET_RELATIONSHIPS),
      dz = fT(FZ.GET_USER),
      Vz = fT(FZ.INITIATE_IMAGE_UPLOAD),
      vz = fT(FZ.INVITE_USER_EMBEDDED),
      Sz = fT(FZ.OPEN_SHARE_MOMENT_DIALOG),
      Rz = fT(FZ.QUEST_START_TIMER),
      Fz = fT(FZ.REQUEST_PROXY_TICKET_REFRESH),
      Az = fT(FZ.SHARE_INTERACTION),
      yz = fT(FZ.SHARE_LINK);
    class sz extends Error {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(op), this.code = pp, this.message = op, this.name = "Discord SDK Error"
      }
    }
    const Jz = ["log", "warn", "debug", "info", "error"];
    var Lz = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let kz;
    const Mz = new Uint8Array(16);
    const nz = [];
    for (let vO = 0; vO < 256; ++vO) nz.push((vO + 256).toString(16).slice(1));

    function Xz(pp, op, gp) {
      if (Lz.randomUUID && !op && !pp) return Lz.randomUUID();
      const Zp = (pp = pp || {}).random ?? pp.rng?.() ?? function() {
        if (!kz) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          kz = crypto.getRandomValues.bind(crypto)
        }
        return kz(Mz)
      }();
      if (Zp.length < 16) throw new Error("Random bytes length must be >= 16");
      return Zp[6] = 15 & Zp[6] | 64, Zp[8] = 63 & Zp[8] | 128,
        function(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (nz[pp[op + 0]] + nz[pp[op + 1]] + nz[pp[op + 2]] + nz[pp[op + 3]] + "-" + nz[pp[op + 4]] + nz[pp[op + 5]] + "-" + nz[pp[op + 6]] + nz[pp[op + 7]] + "-" + nz[pp[op + 8]] + nz[pp[op + 9]] + "-" + nz[pp[op + 10]] + nz[pp[op + 11]] + nz[pp[op + 12]] + nz[pp[op + 13]] + nz[pp[op + 14]] + nz[pp[op + 15]]).toLowerCase()
        }(Zp)
    }
    var mz;
    ! function(pp) {
      pp[pp.HANDSHAKE = 0] = "HANDSHAKE", pp[pp.FRAME = 1] = "FRAME", pp[pp.CLOSE = 2] = "CLOSE", pp[pp.HELLO = 3] = "HELLO"
    }(mz || (mz = {}));
    const Wz = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class cz {
      getTransfer(pp) {
        var op;
        switch (pp.cmd) {
          case LZ.SUBSCRIBE:
          case LZ.UNSUBSCRIBE:
            return;
          default:
            return null !== (op = pp.transfer) && void 0 !== op ? op : void 0
        }
      }
      constructor(pp, op) {
        var gp;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new lp, this.pendingCommands = new Map, this.sendCommand = pp => {
            var op;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const gp = Xz();
            null === (op = this.source) || void 0 === op || op.postMessage([mz.FRAME, Object.assign(Object.assign({}, pp), {
              nonce: gp
            })], this.sourceOrigin, this.getTransfer(pp));
            return new Promise(((pp, op) => {
              this.pendingCommands.set(gp, {
                resolve: pp,
                reject: op
              })
            }))
          }, this.commands = (gp = this.sendCommand, {
            authorize: KT(gp),
            captureLog: NT(gp),
            encourageHardwareAcceleration: pz(gp),
            getChannel: oz(gp),
            getChannelPermissions: Tz(gp),
            getEntitlements: gz(gp),
            getPlatformBehaviors: zz(gp),
            getSkus: Zz(gp),
            openExternalLink: Oz(gp),
            openInviteDialog: Dz(gp),
            setActivity: az(gp),
            setConfig: Bz(gp),
            setOrientationLockState: lz(gp),
            startPurchase: bz(gp),
            userSettingsGetLocale: jz(gp),
            getInstanceConnectedParticipants: Cz(gp),
            authenticate: qz(gp),
            getActivityInstanceConnectedParticipants: Cz(gp),
            getQuest: iz(gp),
            getQuestEnrollmentStatus: Uz(gp),
            getRelationships: rz(gp),
            getUser: dz(gp),
            initiateImageUpload: Vz(gp),
            inviteUserEmbedded: vz(gp),
            openShareMomentDialog: Sz(gp),
            questStartTimer: Rz(gp),
            requestProxyTicketRefresh: Fz(gp),
            shareInteraction: Az(gp),
            shareLink: yz(gp)
          }), this.handleMessage = pp => {
            if (!Wz.has(pp.origin)) return;
            const op = pp.data;
            if (!Array.isArray(op)) return;
            const [gp, Zp] = op;
            switch (gp) {
              case mz.HELLO:
                return;
              case mz.CLOSE:
                return this.handleClose(Zp);
              case mz.HANDSHAKE:
                return this.handleHandshake();
              case mz.FRAME:
                return this.handleFrame(Zp);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = pp, this.configuration = null !== op && void 0 !== op ? op : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = oZ.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const Zp = new URLSearchParams(this._getSearch()),
          Tp = Zp.get("frame_id");
        if (!Tp) throw new Error("frame_id query param is not defined");
        this.frameId = Tp;
        const zp = Zp.get("instance_id");
        if (!zp) throw new Error("instance_id query param is not defined");
        this.instanceId = zp;
        const Op = Zp.get("platform");
        if (!Op) throw new Error("platform query param is not defined");
        if (Op !== oZ.DESKTOP && Op !== oZ.MOBILE) throw new Error(`Invalid query param "platform" of "${Op}". Valid values are "${oZ.DESKTOP}" or "${oZ.MOBILE}"`);
        this.platform = Op, this.customId = Zp.get("custom_id"), this.referrerId = Zp.get("referrer_id"), this.guildId = Zp.get("guild_id"), this.channelId = Zp.get("channel_id"), this.locationId = Zp.get("location_id"), this.mobileAppVersion = Zp.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var pp;
          return [null !== (pp = window.parent.opener) && void 0 !== pp ? pp : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(pp, op) {
        var gp;
        window.removeEventListener("message", this.handleMessage);
        const Zp = Xz();
        null === (gp = this.source) || void 0 === gp || gp.postMessage([mz.CLOSE, {
          code: pp,
          message: op,
          nonce: Zp
        }], this.sourceOrigin)
      }
      async subscribe(pp, op) {
        for (var gp = arguments.length, Zp = new Array(gp > 2 ? gp - 2 : 0), Tp = 2; Tp < gp; Tp++) Zp[Tp - 2] = arguments[Tp];
        const [zp] = Zp, Op = this.eventBus.listenerCount(pp), Dp = this.eventBus.on(pp, op);
        return Object.values(UT).includes(pp) && pp !== UT.READY && 0 === Op && await this.sendCommand({
          cmd: LZ.SUBSCRIBE,
          args: zp,
          evt: pp
        }), Dp
      }
      async unsubscribe(pp, op) {
        for (var gp = arguments.length, Zp = new Array(gp > 2 ? gp - 2 : 0), Tp = 2; Tp < gp; Tp++) Zp[Tp - 2] = arguments[Tp];
        const [zp] = Zp;
        return pp !== UT.READY && 1 === this.eventBus.listenerCount(pp) && await this.sendCommand({
          cmd: LZ.UNSUBSCRIBE,
          evt: pp,
          args: zp
        }), this.eventBus.off(pp, op)
      }
      async ready() {
        this.isReady || await new Promise((pp => {
          this.eventBus.once(UT.READY, pp)
        }))
      }
      parseMajorMobileVersion() {
        if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
          return parseInt(this.mobileAppVersion.split(".")[0])
        } catch (pp) {
          return -1
        }
        return -1
      }
      handshake() {
        var pp;
        const op = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          gp = this.parseMajorMobileVersion();
        (this.platform === oZ.DESKTOP || gp >= 250) && (op.sdk_version = this.sdkVersion), null === (pp = this.source) || void 0 === pp || pp.postMessage([mz.HANDSHAKE, op], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(UT.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const pp = (pp, op) => {
          this.commands.captureLog({
            level: pp,
            message: op
          })
        };
        Jz.forEach((op => {
          ! function(pp, op, gp) {
            const Zp = pp[op],
              Tp = pp;
            Zp && (pp[op] = function() {
              const pp = [].slice.call(arguments),
                zp = "" + pp.join(" ");
              gp(op, zp), Zp.apply(Tp, pp)
            })
          }(console, op, pp)
        }))
      }
      handleClose(pp) {
        ET.parse(pp)
      }
      handleHandshake() {}
      handleFrame(pp) {
        var op, gp;
        let Zp;
        try {
          Zp = tT(pp)
        } catch (Tp) {
          return console.error("Failed to parse", pp), void console.error(Tp)
        }
        if ("DISPATCH" === Zp.cmd) this.eventBus.emit(Zp.evt, Zp.data);
        else {
          if (Zp.evt === iT) {
            if (null != Zp.nonce) return null === (op = this.pendingCommands.get(Zp.nonce)) || void 0 === op || op.reject(Zp.data), void this.pendingCommands.delete(Zp.nonce);
            this.eventBus.emit("error", new sz(Zp.data.code, Zp.data.message))
          }
          if (null == Zp.nonce) return void console.error("Missing nonce", pp);
          null === (gp = this.pendingCommands.get(Zp.nonce)) || void 0 === gp || gp.resolve(Zp), this.pendingCommands.delete(Zp.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var Gz, wz = 1e9,
      Pz = !0,
      Hz = "[DecimalError] ",
      uz = Hz + "Invalid argument: ",
      Yz = Hz + "Exponent out of range: ",
      xz = Math.floor,
      Qz = Math.pow,
      Ez = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      hz = 1e7,
      tz = 9007199254740991,
      ez = xz(1286742750677284.5),
      fz = {};

    function Kz(pp, op) {
      var gp, Zp, Tp, zp, Op, Dp, ap, Bp, Ip = pp.constructor,
        lp = Ip.precision;
      if (!pp.s || !op.s) return op.s || (op = new Ip(pp)), Pz ? aO(op, lp) : op;
      if (ap = pp.d, Bp = op.d, Op = pp.e, Tp = op.e, ap = ap.slice(), zp = Op - Tp) {
        for (zp < 0 ? (Zp = ap, zp = -zp, Dp = Bp.length) : (Zp = Bp, Tp = Op, Dp = ap.length), zp > (Dp = (Op = Math.ceil(lp / 7)) > Dp ? Op + 1 : Dp + 1) && (zp = Dp, Zp.length = 1), Zp.reverse(); zp--;) Zp.push(0);
        Zp.reverse()
      }
      for ((Dp = ap.length) - (zp = Bp.length) < 0 && (zp = Dp, Zp = Bp, Bp = ap, ap = Zp), gp = 0; zp;) gp = (ap[--zp] = ap[zp] + Bp[zp] + gp) / hz | 0, ap[zp] %= hz;
      for (gp && (ap.unshift(gp), ++Tp), Dp = ap.length; 0 == ap[--Dp];) ap.pop();
      return op.d = ap, op.e = Tp, Pz ? aO(op, lp) : op
    }

    function Nz(pp, op, gp) {
      if (pp !== ~~pp || pp < op || pp > gp) throw Error(uz + pp)
    }

    function pO(pp) {
      var op, gp, Zp, Tp = pp.length - 1,
        zp = "",
        Op = pp[0];
      if (Tp > 0) {
        for (zp += Op, op = 1; op < Tp; op++)(gp = 7 - (Zp = pp[op] + "").length) && (zp += zO(gp)), zp += Zp;
        (gp = 7 - (Zp = (Op = pp[op]) + "").length) && (zp += zO(gp))
      } else if (0 === Op) return "0";
      for (; Op % 10 === 0;) Op /= 10;
      return zp + Op
    }
    fz.absoluteValue = fz.abs = function() {
      var pp = new this.constructor(this);
      return pp.s && (pp.s = 1), pp
    }, fz.comparedTo = fz.cmp = function(pp) {
      var op, gp, Zp, Tp, zp = this;
      if (pp = new zp.constructor(pp), zp.s !== pp.s) return zp.s || -pp.s;
      if (zp.e !== pp.e) return zp.e > pp.e ^ zp.s < 0 ? 1 : -1;
      for (op = 0, gp = (Zp = zp.d.length) < (Tp = pp.d.length) ? Zp : Tp; op < gp; ++op)
        if (zp.d[op] !== pp.d[op]) return zp.d[op] > pp.d[op] ^ zp.s < 0 ? 1 : -1;
      return Zp === Tp ? 0 : Zp > Tp ^ zp.s < 0 ? 1 : -1
    }, fz.decimalPlaces = fz.dp = function() {
      var pp = this,
        op = pp.d.length - 1,
        gp = 7 * (op - pp.e);
      if (op = pp.d[op])
        for (; op % 10 == 0; op /= 10) gp--;
      return gp < 0 ? 0 : gp
    }, fz.dividedBy = fz.div = function(pp) {
      return oO(this, new this.constructor(pp))
    }, fz.dividedToIntegerBy = fz.idiv = function(pp) {
      var op = this.constructor;
      return aO(oO(this, new op(pp), 0, 1), op.precision)
    }, fz.equals = fz.eq = function(pp) {
      return !this.cmp(pp)
    }, fz.exponent = function() {
      return ZO(this)
    }, fz.greaterThan = fz.gt = function(pp) {
      return this.cmp(pp) > 0
    }, fz.greaterThanOrEqualTo = fz.gte = function(pp) {
      return this.cmp(pp) >= 0
    }, fz.isInteger = fz.isint = function() {
      return this.e > this.d.length - 2
    }, fz.isNegative = fz.isneg = function() {
      return this.s < 0
    }, fz.isPositive = fz.ispos = function() {
      return this.s > 0
    }, fz.isZero = function() {
      return 0 === this.s
    }, fz.lessThan = fz.lt = function(pp) {
      return this.cmp(pp) < 0
    }, fz.lessThanOrEqualTo = fz.lte = function(pp) {
      return this.cmp(pp) < 1
    }, fz.logarithm = fz.log = function(pp) {
      var op, gp = this,
        Zp = gp.constructor,
        Tp = Zp.precision,
        zp = Tp + 5;
      if (void 0 === pp) pp = new Zp(10);
      else if ((pp = new Zp(pp)).s < 1 || pp.eq(Gz)) throw Error(Hz + "NaN");
      if (gp.s < 1) throw Error(Hz + (gp.s ? "NaN" : "-Infinity"));
      return gp.eq(Gz) ? new Zp(0) : (Pz = !1, op = oO(OO(gp, zp), OO(pp, zp), zp), Pz = !0, aO(op, Tp))
    }, fz.minus = fz.sub = function(pp) {
      var op = this;
      return pp = new op.constructor(pp), op.s == pp.s ? BO(op, pp) : Kz(op, (pp.s = -pp.s, pp))
    }, fz.modulo = fz.mod = function(pp) {
      var op, gp = this,
        Zp = gp.constructor,
        Tp = Zp.precision;
      if (!(pp = new Zp(pp)).s) throw Error(Hz + "NaN");
      return gp.s ? (Pz = !1, op = oO(gp, pp, 0, 1).times(pp), Pz = !0, gp.minus(op)) : aO(new Zp(gp), Tp)
    }, fz.naturalExponential = fz.exp = function() {
      return gO(this)
    }, fz.naturalLogarithm = fz.ln = function() {
      return OO(this)
    }, fz.negated = fz.neg = function() {
      var pp = new this.constructor(this);
      return pp.s = -pp.s || 0, pp
    }, fz.plus = fz.add = function(pp) {
      var op = this;
      return pp = new op.constructor(pp), op.s == pp.s ? Kz(op, pp) : BO(op, (pp.s = -pp.s, pp))
    }, fz.precision = fz.sd = function(pp) {
      var op, gp, Zp, Tp = this;
      if (void 0 !== pp && pp !== !!pp && 1 !== pp && 0 !== pp) throw Error(uz + pp);
      if (op = ZO(Tp) + 1, gp = 7 * (Zp = Tp.d.length - 1) + 1, Zp = Tp.d[Zp]) {
        for (; Zp % 10 == 0; Zp /= 10) gp--;
        for (Zp = Tp.d[0]; Zp >= 10; Zp /= 10) gp++
      }
      return pp && op > gp ? op : gp
    }, fz.squareRoot = fz.sqrt = function() {
      var pp, op, gp, Zp, Tp, zp, Op, Dp = this,
        ap = Dp.constructor;
      if (Dp.s < 1) {
        if (!Dp.s) return new ap(0);
        throw Error(Hz + "NaN")
      }
      for (pp = ZO(Dp), Pz = !1, 0 == (Tp = Math.sqrt(+Dp)) || Tp == 1 / 0 ? (((op = pO(Dp.d)).length + pp) % 2 == 0 && (op += "0"), Tp = Math.sqrt(op), pp = xz((pp + 1) / 2) - (pp < 0 || pp % 2), Zp = new ap(op = Tp == 1 / 0 ? "5e" + pp : (op = Tp.toExponential()).slice(0, op.indexOf("e") + 1) + pp)) : Zp = new ap(Tp.toString()), Tp = Op = (gp = ap.precision) + 3;;)
        if (Zp = (zp = Zp).plus(oO(Dp, zp, Op + 2)).times(.5), pO(zp.d).slice(0, Op) === (op = pO(Zp.d)).slice(0, Op)) {
          if (op = op.slice(Op - 3, Op + 1), Tp == Op && "4999" == op) {
            if (aO(zp, gp + 1, 0), zp.times(zp).eq(Dp)) {
              Zp = zp;
              break
            }
          } else if ("9999" != op) break;
          Op += 4
        } return Pz = !0, aO(Zp, gp)
    }, fz.times = fz.mul = function(pp) {
      var op, gp, Zp, Tp, zp, Op, Dp, ap, Bp, Ip = this,
        lp = Ip.constructor,
        bp = Ip.d,
        jp = (pp = new lp(pp)).d;
      if (!Ip.s || !pp.s) return new lp(0);
      for (pp.s *= Ip.s, gp = Ip.e + pp.e, (ap = bp.length) < (Bp = jp.length) && (zp = bp, bp = jp, jp = zp, Op = ap, ap = Bp, Bp = Op), zp = [], Zp = Op = ap + Bp; Zp--;) zp.push(0);
      for (Zp = Bp; --Zp >= 0;) {
        for (op = 0, Tp = ap + Zp; Tp > Zp;) Dp = zp[Tp] + jp[Zp] * bp[Tp - Zp - 1] + op, zp[Tp--] = Dp % hz | 0, op = Dp / hz | 0;
        zp[Tp] = (zp[Tp] + op) % hz | 0
      }
      for (; !zp[--Op];) zp.pop();
      return op ? ++gp : zp.shift(), pp.d = zp, pp.e = gp, Pz ? aO(pp, lp.precision) : pp
    }, fz.toDecimalPlaces = fz.todp = function(pp, op) {
      var gp = this,
        Zp = gp.constructor;
      return gp = new Zp(gp), void 0 === pp ? gp : (Nz(pp, 0, wz), void 0 === op ? op = Zp.rounding : Nz(op, 0, 8), aO(gp, pp + ZO(gp) + 1, op))
    }, fz.toExponential = function(pp, op) {
      var gp, Zp = this,
        Tp = Zp.constructor;
      return void 0 === pp ? gp = IO(Zp, !0) : (Nz(pp, 0, wz), void 0 === op ? op = Tp.rounding : Nz(op, 0, 8), gp = IO(Zp = aO(new Tp(Zp), pp + 1, op), !0, pp + 1)), gp
    }, fz.toFixed = function(pp, op) {
      var gp, Zp, Tp = this,
        zp = Tp.constructor;
      return void 0 === pp ? IO(Tp) : (Nz(pp, 0, wz), void 0 === op ? op = zp.rounding : Nz(op, 0, 8), gp = IO((Zp = aO(new zp(Tp), pp + ZO(Tp) + 1, op)).abs(), !1, pp + ZO(Zp) + 1), Tp.isneg() && !Tp.isZero() ? "-" + gp : gp)
    }, fz.toInteger = fz.toint = function() {
      var pp = this,
        op = pp.constructor;
      return aO(new op(pp), ZO(pp) + 1, op.rounding)
    }, fz.toNumber = function() {
      return +this
    }, fz.toPower = fz.pow = function(pp) {
      var op, gp, Zp, Tp, zp, Op, Dp = this,
        ap = Dp.constructor,
        Bp = +(pp = new ap(pp));
      if (!pp.s) return new ap(Gz);
      if (!(Dp = new ap(Dp)).s) {
        if (pp.s < 1) throw Error(Hz + "Infinity");
        return Dp
      }
      if (Dp.eq(Gz)) return Dp;
      if (Zp = ap.precision, pp.eq(Gz)) return aO(Dp, Zp);
      if (Op = (op = pp.e) >= (gp = pp.d.length - 1), zp = Dp.s, Op) {
        if ((gp = Bp < 0 ? -Bp : Bp) <= tz) {
          for (Tp = new ap(Gz), op = Math.ceil(Zp / 7 + 4), Pz = !1; gp % 2 && lO((Tp = Tp.times(Dp)).d, op), 0 !== (gp = xz(gp / 2));) lO((Dp = Dp.times(Dp)).d, op);
          return Pz = !0, pp.s < 0 ? new ap(Gz).div(Tp) : aO(Tp, Zp)
        }
      } else if (zp < 0) throw Error(Hz + "NaN");
      return zp = zp < 0 && 1 & pp.d[Math.max(op, gp)] ? -1 : 1, Dp.s = 1, Pz = !1, Tp = pp.times(OO(Dp, Zp + 12)), Pz = !0, (Tp = gO(Tp)).s = zp, Tp
    }, fz.toPrecision = function(pp, op) {
      var gp, Zp, Tp = this,
        zp = Tp.constructor;
      return void 0 === pp ? Zp = IO(Tp, (gp = ZO(Tp)) <= zp.toExpNeg || gp >= zp.toExpPos) : (Nz(pp, 1, wz), void 0 === op ? op = zp.rounding : Nz(op, 0, 8), Zp = IO(Tp = aO(new zp(Tp), pp, op), pp <= (gp = ZO(Tp)) || gp <= zp.toExpNeg, pp)), Zp
    }, fz.toSignificantDigits = fz.tosd = function(pp, op) {
      var gp = this.constructor;
      return void 0 === pp ? (pp = gp.precision, op = gp.rounding) : (Nz(pp, 1, wz), void 0 === op ? op = gp.rounding : Nz(op, 0, 8)), aO(new gp(this), pp, op)
    }, fz.toString = fz.valueOf = fz.val = fz.toJSON = fz[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var pp = this,
        op = ZO(pp),
        gp = pp.constructor;
      return IO(pp, op <= gp.toExpNeg || op >= gp.toExpPos)
    };
    var oO = function() {
      function pp(pp, op) {
        var gp, Zp = 0,
          Tp = pp.length;
        for (pp = pp.slice(); Tp--;) gp = pp[Tp] * op + Zp, pp[Tp] = gp % hz | 0, Zp = gp / hz | 0;
        return Zp && pp.unshift(Zp), pp
      }

      function op(pp, op, gp, Zp) {
        var Tp, zp;
        if (gp != Zp) zp = gp > Zp ? 1 : -1;
        else
          for (Tp = zp = 0; Tp < gp; Tp++)
            if (pp[Tp] != op[Tp]) {
              zp = pp[Tp] > op[Tp] ? 1 : -1;
              break
            } return zp
      }

      function gp(pp, op, gp) {
        for (var Zp = 0; gp--;) pp[gp] -= Zp, Zp = pp[gp] < op[gp] ? 1 : 0, pp[gp] = Zp * hz + pp[gp] - op[gp];
        for (; !pp[0] && pp.length > 1;) pp.shift()
      }
      return function(Zp, Tp, zp, Op) {
        var Dp, ap, Bp, Ip, lp, bp, jp, qp, Cp, ip, Up, rp, dp, Vp, vp, Sp, Rp, Fp, Ap = Zp.constructor,
          yp = Zp.s == Tp.s ? 1 : -1,
          sp = Zp.d,
          Jp = Tp.d;
        if (!Zp.s) return new Ap(Zp);
        if (!Tp.s) throw Error(Hz + "Division by zero");
        for (ap = Zp.e - Tp.e, Rp = Jp.length, vp = sp.length, qp = (jp = new Ap(yp)).d = [], Bp = 0; Jp[Bp] == (sp[Bp] || 0);) ++Bp;
        if (Jp[Bp] > (sp[Bp] || 0) && --ap, (rp = null == zp ? zp = Ap.precision : Op ? zp + (ZO(Zp) - ZO(Tp)) + 1 : zp) < 0) return new Ap(0);
        if (rp = rp / 7 + 2 | 0, Bp = 0, 1 == Rp)
          for (Ip = 0, Jp = Jp[0], rp++;
            (Bp < vp || Ip) && rp--; Bp++) dp = Ip * hz + (sp[Bp] || 0), qp[Bp] = dp / Jp | 0, Ip = dp % Jp | 0;
        else {
          for ((Ip = hz / (Jp[0] + 1) | 0) > 1 && (Jp = pp(Jp, Ip), sp = pp(sp, Ip), Rp = Jp.length, vp = sp.length), Vp = Rp, ip = (Cp = sp.slice(0, Rp)).length; ip < Rp;) Cp[ip++] = 0;
          (Fp = Jp.slice()).unshift(0), Sp = Jp[0], Jp[1] >= hz / 2 && ++Sp;
          do {
            Ip = 0, (Dp = op(Jp, Cp, Rp, ip)) < 0 ? (Up = Cp[0], Rp != ip && (Up = Up * hz + (Cp[1] || 0)), (Ip = Up / Sp | 0) > 1 ? (Ip >= hz && (Ip = hz - 1), 1 == (Dp = op(lp = pp(Jp, Ip), Cp, bp = lp.length, ip = Cp.length)) && (Ip--, gp(lp, Rp < bp ? Fp : Jp, bp))) : (0 == Ip && (Dp = Ip = 1), lp = Jp.slice()), (bp = lp.length) < ip && lp.unshift(0), gp(Cp, lp, ip), -1 == Dp && (Dp = op(Jp, Cp, Rp, ip = Cp.length)) < 1 && (Ip++, gp(Cp, Rp < ip ? Fp : Jp, ip)), ip = Cp.length) : 0 === Dp && (Ip++, Cp = [0]), qp[Bp++] = Ip, Dp && Cp[0] ? Cp[ip++] = sp[Vp] || 0 : (Cp = [sp[Vp]], ip = 1)
          } while ((Vp++ < vp || void 0 !== Cp[0]) && rp--)
        }
        return qp[0] || qp.shift(), jp.e = ap, aO(jp, Op ? zp + ZO(jp) + 1 : zp)
      }
    }();

    function gO(pp, op) {
      var gp, Zp, Tp, zp, Op, Dp = 0,
        ap = 0,
        Bp = pp.constructor,
        Ip = Bp.precision;
      if (ZO(pp) > 16) throw Error(Yz + ZO(pp));
      if (!pp.s) return new Bp(Gz);
      for (null == op ? (Pz = !1, Op = Ip) : Op = op, zp = new Bp(.03125); pp.abs().gte(.1);) pp = pp.times(zp), ap += 5;
      for (Op += Math.log(Qz(2, ap)) / Math.LN10 * 2 + 5 | 0, gp = Zp = Tp = new Bp(Gz), Bp.precision = Op;;) {
        if (Zp = aO(Zp.times(pp), Op), gp = gp.times(++Dp), pO((zp = Tp.plus(oO(Zp, gp, Op))).d).slice(0, Op) === pO(Tp.d).slice(0, Op)) {
          for (; ap--;) Tp = aO(Tp.times(Tp), Op);
          return Bp.precision = Ip, null == op ? (Pz = !0, aO(Tp, Ip)) : Tp
        }
        Tp = zp
      }
    }

    function ZO(pp) {
      for (var op = 7 * pp.e, gp = pp.d[0]; gp >= 10; gp /= 10) op++;
      return op
    }

    function TO(pp, op, gp) {
      if (op > pp.LN10.sd()) throw Pz = !0, gp && (pp.precision = gp), Error(Hz + "LN10 precision limit exceeded");
      return aO(new pp(pp.LN10), op)
    }

    function zO(pp) {
      for (var op = ""; pp--;) op += "0";
      return op
    }

    function OO(pp, op) {
      var gp, Zp, Tp, zp, Op, Dp, ap, Bp, Ip, lp = 1,
        bp = pp,
        jp = bp.d,
        qp = bp.constructor,
        Cp = qp.precision;
      if (bp.s < 1) throw Error(Hz + (bp.s ? "NaN" : "-Infinity"));
      if (bp.eq(Gz)) return new qp(0);
      if (null == op ? (Pz = !1, Bp = Cp) : Bp = op, bp.eq(10)) return null == op && (Pz = !0), TO(qp, Bp);
      if (Bp += 10, qp.precision = Bp, Zp = (gp = pO(jp)).charAt(0), zp = ZO(bp), !(Math.abs(zp) < 15e14)) return ap = TO(qp, Bp + 2, Cp).times(zp + ""), bp = OO(new qp(Zp + "." + gp.slice(1)), Bp - 10).plus(ap), qp.precision = Cp, null == op ? (Pz = !0, aO(bp, Cp)) : bp;
      for (; Zp < 7 && 1 != Zp || 1 == Zp && gp.charAt(1) > 3;) Zp = (gp = pO((bp = bp.times(pp)).d)).charAt(0), lp++;
      for (zp = ZO(bp), Zp > 1 ? (bp = new qp("0." + gp), zp++) : bp = new qp(Zp + "." + gp.slice(1)), Dp = Op = bp = oO(bp.minus(Gz), bp.plus(Gz), Bp), Ip = aO(bp.times(bp), Bp), Tp = 3;;) {
        if (Op = aO(Op.times(Ip), Bp), pO((ap = Dp.plus(oO(Op, new qp(Tp), Bp))).d).slice(0, Bp) === pO(Dp.d).slice(0, Bp)) return Dp = Dp.times(2), 0 !== zp && (Dp = Dp.plus(TO(qp, Bp + 2, Cp).times(zp + ""))), Dp = oO(Dp, new qp(lp), Bp), qp.precision = Cp, null == op ? (Pz = !0, aO(Dp, Cp)) : Dp;
        Dp = ap, Tp += 2
      }
    }

    function DO(pp, op) {
      var gp, Zp, Tp;
      for ((gp = op.indexOf(".")) > -1 && (op = op.replace(".", "")), (Zp = op.search(/e/i)) > 0 ? (gp < 0 && (gp = Zp), gp += +op.slice(Zp + 1), op = op.substring(0, Zp)) : gp < 0 && (gp = op.length), Zp = 0; 48 === op.charCodeAt(Zp);) ++Zp;
      for (Tp = op.length; 48 === op.charCodeAt(Tp - 1);) --Tp;
      if (op = op.slice(Zp, Tp)) {
        if (Tp -= Zp, gp = gp - Zp - 1, pp.e = xz(gp / 7), pp.d = [], Zp = (gp + 1) % 7, gp < 0 && (Zp += 7), Zp < Tp) {
          for (Zp && pp.d.push(+op.slice(0, Zp)), Tp -= 7; Zp < Tp;) pp.d.push(+op.slice(Zp, Zp += 7));
          Zp = 7 - (op = op.slice(Zp)).length
        } else Zp -= Tp;
        for (; Zp--;) op += "0";
        if (pp.d.push(+op), Pz && (pp.e > ez || pp.e < -ez)) throw Error(Yz + gp)
      } else pp.s = 0, pp.e = 0, pp.d = [0];
      return pp
    }

    function aO(pp, op, gp) {
      var Zp, Tp, zp, Op, Dp, ap, Bp, Ip, lp = pp.d;
      for (Op = 1, zp = lp[0]; zp >= 10; zp /= 10) Op++;
      if ((Zp = op - Op) < 0) Zp += 7, Tp = op, Bp = lp[Ip = 0];
      else {
        if ((Ip = Math.ceil((Zp + 1) / 7)) >= (zp = lp.length)) return pp;
        for (Bp = zp = lp[Ip], Op = 1; zp >= 10; zp /= 10) Op++;
        Tp = (Zp %= 7) - 7 + Op
      }
      if (void 0 !== gp && (Dp = Bp / (zp = Qz(10, Op - Tp - 1)) % 10 | 0, ap = op < 0 || void 0 !== lp[Ip + 1] || Bp % zp, ap = gp < 4 ? (Dp || ap) && (0 == gp || gp == (pp.s < 0 ? 3 : 2)) : Dp > 5 || 5 == Dp && (4 == gp || ap || 6 == gp && (Zp > 0 ? Tp > 0 ? Bp / Qz(10, Op - Tp) : 0 : lp[Ip - 1]) % 10 & 1 || gp == (pp.s < 0 ? 8 : 7))), op < 1 || !lp[0]) return ap ? (zp = ZO(pp), lp.length = 1, op = op - zp - 1, lp[0] = Qz(10, (7 - op % 7) % 7), pp.e = xz(-op / 7) || 0) : (lp.length = 1, lp[0] = pp.e = pp.s = 0), pp;
      if (0 == Zp ? (lp.length = Ip, zp = 1, Ip--) : (lp.length = Ip + 1, zp = Qz(10, 7 - Zp), lp[Ip] = Tp > 0 ? (Bp / Qz(10, Op - Tp) % Qz(10, Tp) | 0) * zp : 0), ap)
        for (;;) {
          if (0 == Ip) {
            (lp[0] += zp) == hz && (lp[0] = 1, ++pp.e);
            break
          }
          if (lp[Ip] += zp, lp[Ip] != hz) break;
          lp[Ip--] = 0, zp = 1
        }
      for (Zp = lp.length; 0 === lp[--Zp];) lp.pop();
      if (Pz && (pp.e > ez || pp.e < -ez)) throw Error(Yz + ZO(pp));
      return pp
    }

    function BO(pp, op) {
      var gp, Zp, Tp, zp, Op, Dp, ap, Bp, Ip, lp, bp = pp.constructor,
        jp = bp.precision;
      if (!pp.s || !op.s) return op.s ? op.s = -op.s : op = new bp(pp), Pz ? aO(op, jp) : op;
      if (ap = pp.d, lp = op.d, Zp = op.e, Bp = pp.e, ap = ap.slice(), Op = Bp - Zp) {
        for ((Ip = Op < 0) ? (gp = ap, Op = -Op, Dp = lp.length) : (gp = lp, Zp = Bp, Dp = ap.length), Op > (Tp = Math.max(Math.ceil(jp / 7), Dp) + 2) && (Op = Tp, gp.length = 1), gp.reverse(), Tp = Op; Tp--;) gp.push(0);
        gp.reverse()
      } else {
        for ((Ip = (Tp = ap.length) < (Dp = lp.length)) && (Dp = Tp), Tp = 0; Tp < Dp; Tp++)
          if (ap[Tp] != lp[Tp]) {
            Ip = ap[Tp] < lp[Tp];
            break
          } Op = 0
      }
      for (Ip && (gp = ap, ap = lp, lp = gp, op.s = -op.s), Dp = ap.length, Tp = lp.length - Dp; Tp > 0; --Tp) ap[Dp++] = 0;
      for (Tp = lp.length; Tp > Op;) {
        if (ap[--Tp] < lp[Tp]) {
          for (zp = Tp; zp && 0 === ap[--zp];) ap[zp] = hz - 1;
          --ap[zp], ap[Tp] += hz
        }
        ap[Tp] -= lp[Tp]
      }
      for (; 0 === ap[--Dp];) ap.pop();
      for (; 0 === ap[0]; ap.shift()) --Zp;
      return ap[0] ? (op.d = ap, op.e = Zp, Pz ? aO(op, jp) : op) : new bp(0)
    }

    function IO(pp, op, gp) {
      var Zp, Tp = ZO(pp),
        zp = pO(pp.d),
        Op = zp.length;
      return op ? (gp && (Zp = gp - Op) > 0 ? zp = zp.charAt(0) + "." + zp.slice(1) + zO(Zp) : Op > 1 && (zp = zp.charAt(0) + "." + zp.slice(1)), zp = zp + (Tp < 0 ? "e" : "e+") + Tp) : Tp < 0 ? (zp = "0." + zO(-Tp - 1) + zp, gp && (Zp = gp - Op) > 0 && (zp += zO(Zp))) : Tp >= Op ? (zp += zO(Tp + 1 - Op), gp && (Zp = gp - Tp - 1) > 0 && (zp = zp + "." + zO(Zp))) : ((Zp = Tp + 1) < Op && (zp = zp.slice(0, Zp) + "." + zp.slice(Zp)), gp && (Zp = gp - Op) > 0 && (Tp + 1 === Op && (zp += "."), zp += zO(Zp))), pp.s < 0 ? "-" + zp : zp
    }

    function lO(pp, op) {
      if (pp.length > op) return pp.length = op, !0
    }

    function bO(pp) {
      if (!pp || "object" !== typeof pp) throw Error(Hz + "Object expected");
      var op, gp, Zp, Tp = ["precision", 1, wz, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (op = 0; op < Tp.length; op += 3)
        if (void 0 !== (Zp = pp[gp = Tp[op]])) {
          if (!(xz(Zp) === Zp && Zp >= Tp[op + 1] && Zp <= Tp[op + 2])) throw Error(uz + gp + ": " + Zp);
          this[gp] = Zp
        } if (void 0 !== (Zp = pp[gp = "LN10"])) {
        if (Zp != Math.LN10) throw Error(uz + gp + ": " + Zp);
        this[gp] = new this(Zp)
      }
      return this
    }
    var jO = function pp(op) {
      var gp, Zp, Tp;

      function zp(pp) {
        var op = this;
        if (!(op instanceof zp)) return new zp(pp);
        if (op.constructor = zp, pp instanceof zp) return op.s = pp.s, op.e = pp.e, void(op.d = (pp = pp.d) ? pp.slice() : pp);
        if ("number" === typeof pp) {
          if (0 * pp !== 0) throw Error(uz + pp);
          if (pp > 0) op.s = 1;
          else {
            if (!(pp < 0)) return op.s = 0, op.e = 0, void(op.d = [0]);
            pp = -pp, op.s = -1
          }
          return pp === ~~pp && pp < 1e7 ? (op.e = 0, void(op.d = [pp])) : DO(op, pp.toString())
        }
        if ("string" !== typeof pp) throw Error(uz + pp);
        if (45 === pp.charCodeAt(0) ? (pp = pp.slice(1), op.s = -1) : op.s = 1, !Ez.test(pp)) throw Error(uz + pp);
        DO(op, pp)
      }
      if (zp.prototype = fz, zp.ROUND_UP = 0, zp.ROUND_DOWN = 1, zp.ROUND_CEIL = 2, zp.ROUND_FLOOR = 3, zp.ROUND_HALF_UP = 4, zp.ROUND_HALF_DOWN = 5, zp.ROUND_HALF_EVEN = 6, zp.ROUND_HALF_CEIL = 7, zp.ROUND_HALF_FLOOR = 8, zp.clone = pp, zp.config = zp.set = bO, void 0 === op && (op = {}), op)
        for (Tp = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], gp = 0; gp < Tp.length;) op.hasOwnProperty(Zp = Tp[gp++]) || (op[Zp] = this[Zp]);
      return zp.config(op), zp
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    Gz = new jO(1);
    var qO, CO = jO;
    ! function(pp) {
      pp.AED = "aed", pp.AFN = "afn", pp.ALL = "all", pp.AMD = "amd", pp.ANG = "ang", pp.AOA = "aoa", pp.ARS = "ars", pp.AUD = "aud", pp.AWG = "awg", pp.AZN = "azn", pp.BAM = "bam", pp.BBD = "bbd", pp.BDT = "bdt", pp.BGN = "bgn", pp.BHD = "bhd", pp.BIF = "bif", pp.BMD = "bmd", pp.BND = "bnd", pp.BOB = "bob", pp.BOV = "bov", pp.BRL = "brl", pp.BSD = "bsd", pp.BTN = "btn", pp.BWP = "bwp", pp.BYN = "byn", pp.BYR = "byr", pp.BZD = "bzd", pp.CAD = "cad", pp.CDF = "cdf", pp.CHE = "che", pp.CHF = "chf", pp.CHW = "chw", pp.CLF = "clf", pp.CLP = "clp", pp.CNY = "cny", pp.COP = "cop", pp.COU = "cou", pp.CRC = "crc", pp.CUC = "cuc", pp.CUP = "cup", pp.CVE = "cve", pp.CZK = "czk", pp.DJF = "djf", pp.DKK = "dkk", pp.DOP = "dop", pp.DZD = "dzd", pp.EGP = "egp", pp.ERN = "ern", pp.ETB = "etb", pp.EUR = "eur", pp.FJD = "fjd", pp.FKP = "fkp", pp.GBP = "gbp", pp.GEL = "gel", pp.GHS = "ghs", pp.GIP = "gip", pp.GMD = "gmd", pp.GNF = "gnf", pp.GTQ = "gtq", pp.GYD = "gyd", pp.HKD = "hkd", pp.HNL = "hnl", pp.HRK = "hrk", pp.HTG = "htg", pp.HUF = "huf", pp.IDR = "idr", pp.ILS = "ils", pp.INR = "inr", pp.IQD = "iqd", pp.IRR = "irr", pp.ISK = "isk", pp.JMD = "jmd", pp.JOD = "jod", pp.JPY = "jpy", pp.KES = "kes", pp.KGS = "kgs", pp.KHR = "khr", pp.KMF = "kmf", pp.KPW = "kpw", pp.KRW = "krw", pp.KWD = "kwd", pp.KYD = "kyd", pp.KZT = "kzt", pp.LAK = "lak", pp.LBP = "lbp", pp.LKR = "lkr", pp.LRD = "lrd", pp.LSL = "lsl", pp.LTL = "ltl", pp.LVL = "lvl", pp.LYD = "lyd", pp.MAD = "mad", pp.MDL = "mdl", pp.MGA = "mga", pp.MKD = "mkd", pp.MMK = "mmk", pp.MNT = "mnt", pp.MOP = "mop", pp.MRO = "mro", pp.MUR = "mur", pp.MVR = "mvr", pp.MWK = "mwk", pp.MXN = "mxn", pp.MXV = "mxv", pp.MYR = "myr", pp.MZN = "mzn", pp.NAD = "nad", pp.NGN = "ngn", pp.NIO = "nio", pp.NOK = "nok", pp.NPR = "npr", pp.NZD = "nzd", pp.OMR = "omr", pp.PAB = "pab", pp.PEN = "pen", pp.PGK = "pgk", pp.PHP = "php", pp.PKR = "pkr", pp.PLN = "pln", pp.PYG = "pyg", pp.QAR = "qar", pp.RON = "ron", pp.RSD = "rsd", pp.RUB = "rub", pp.RWF = "rwf", pp.SAR = "sar", pp.SBD = "sbd", pp.SCR = "scr", pp.SDG = "sdg", pp.SEK = "sek", pp.SGD = "sgd", pp.SHP = "shp", pp.SLL = "sll", pp.SOS = "sos", pp.SRD = "srd", pp.SSP = "ssp", pp.STD = "std", pp.SVC = "svc", pp.SYP = "syp", pp.SZL = "szl", pp.THB = "thb", pp.TJS = "tjs", pp.TMT = "tmt", pp.TND = "tnd", pp.TOP = "top", pp.TRY = "try", pp.TTD = "ttd", pp.TWD = "twd", pp.TZS = "tzs", pp.UAH = "uah", pp.UGX = "ugx", pp.USD = "usd", pp.USN = "usn", pp.USS = "uss", pp.UYI = "uyi", pp.UYU = "uyu", pp.UZS = "uzs", pp.VEF = "vef", pp.VND = "vnd", pp.VUV = "vuv", pp.WST = "wst", pp.XAF = "xaf", pp.XAG = "xag", pp.XAU = "xau", pp.XBA = "xba", pp.XBB = "xbb", pp.XBC = "xbc", pp.XBD = "xbd", pp.XCD = "xcd", pp.XDR = "xdr", pp.XFU = "xfu", pp.XOF = "xof", pp.XPD = "xpd", pp.XPF = "xpf", pp.XPT = "xpt", pp.XSU = "xsu", pp.XTS = "xts", pp.XUA = "xua", pp.YER = "yer", pp.ZAR = "zar", pp.ZMW = "zmw", pp.ZWL = "zwl"
    }(qO || (qO = {}));
    const iO = {
      [qO.AED]: 2,
      [qO.AFN]: 2,
      [qO.ALL]: 2,
      [qO.AMD]: 2,
      [qO.ANG]: 2,
      [qO.AOA]: 2,
      [qO.ARS]: 2,
      [qO.AUD]: 2,
      [qO.AWG]: 2,
      [qO.AZN]: 2,
      [qO.BAM]: 2,
      [qO.BBD]: 2,
      [qO.BDT]: 2,
      [qO.BGN]: 2,
      [qO.BHD]: 3,
      [qO.BIF]: 0,
      [qO.BMD]: 2,
      [qO.BND]: 2,
      [qO.BOB]: 2,
      [qO.BOV]: 2,
      [qO.BRL]: 2,
      [qO.BSD]: 2,
      [qO.BTN]: 2,
      [qO.BWP]: 2,
      [qO.BYR]: 0,
      [qO.BYN]: 2,
      [qO.BZD]: 2,
      [qO.CAD]: 2,
      [qO.CDF]: 2,
      [qO.CHE]: 2,
      [qO.CHF]: 2,
      [qO.CHW]: 2,
      [qO.CLF]: 0,
      [qO.CLP]: 0,
      [qO.CNY]: 2,
      [qO.COP]: 2,
      [qO.COU]: 2,
      [qO.CRC]: 2,
      [qO.CUC]: 2,
      [qO.CUP]: 2,
      [qO.CVE]: 2,
      [qO.CZK]: 2,
      [qO.DJF]: 0,
      [qO.DKK]: 2,
      [qO.DOP]: 2,
      [qO.DZD]: 2,
      [qO.EGP]: 2,
      [qO.ERN]: 2,
      [qO.ETB]: 2,
      [qO.EUR]: 2,
      [qO.FJD]: 2,
      [qO.FKP]: 2,
      [qO.GBP]: 2,
      [qO.GEL]: 2,
      [qO.GHS]: 2,
      [qO.GIP]: 2,
      [qO.GMD]: 2,
      [qO.GNF]: 0,
      [qO.GTQ]: 2,
      [qO.GYD]: 2,
      [qO.HKD]: 2,
      [qO.HNL]: 2,
      [qO.HRK]: 2,
      [qO.HTG]: 2,
      [qO.HUF]: 2,
      [qO.IDR]: 2,
      [qO.ILS]: 2,
      [qO.INR]: 2,
      [qO.IQD]: 3,
      [qO.IRR]: 2,
      [qO.ISK]: 0,
      [qO.JMD]: 2,
      [qO.JOD]: 3,
      [qO.JPY]: 0,
      [qO.KES]: 2,
      [qO.KGS]: 2,
      [qO.KHR]: 2,
      [qO.KMF]: 0,
      [qO.KPW]: 2,
      [qO.KRW]: 0,
      [qO.KWD]: 3,
      [qO.KYD]: 2,
      [qO.KZT]: 2,
      [qO.LAK]: 2,
      [qO.LBP]: 2,
      [qO.LKR]: 2,
      [qO.LRD]: 2,
      [qO.LSL]: 2,
      [qO.LTL]: 2,
      [qO.LVL]: 2,
      [qO.LYD]: 3,
      [qO.MAD]: 2,
      [qO.MDL]: 2,
      [qO.MGA]: 2,
      [qO.MKD]: 2,
      [qO.MMK]: 2,
      [qO.MNT]: 2,
      [qO.MOP]: 2,
      [qO.MRO]: 2,
      [qO.MUR]: 2,
      [qO.MVR]: 2,
      [qO.MWK]: 2,
      [qO.MXN]: 2,
      [qO.MXV]: 2,
      [qO.MYR]: 2,
      [qO.MZN]: 2,
      [qO.NAD]: 2,
      [qO.NGN]: 2,
      [qO.NIO]: 2,
      [qO.NOK]: 2,
      [qO.NPR]: 2,
      [qO.NZD]: 2,
      [qO.OMR]: 3,
      [qO.PAB]: 2,
      [qO.PEN]: 2,
      [qO.PGK]: 2,
      [qO.PHP]: 2,
      [qO.PKR]: 2,
      [qO.PLN]: 2,
      [qO.PYG]: 0,
      [qO.QAR]: 2,
      [qO.RON]: 2,
      [qO.RSD]: 2,
      [qO.RUB]: 2,
      [qO.RWF]: 0,
      [qO.SAR]: 2,
      [qO.SBD]: 2,
      [qO.SCR]: 2,
      [qO.SDG]: 2,
      [qO.SEK]: 2,
      [qO.SGD]: 2,
      [qO.SHP]: 2,
      [qO.SLL]: 2,
      [qO.SOS]: 2,
      [qO.SRD]: 2,
      [qO.SSP]: 2,
      [qO.STD]: 2,
      [qO.SVC]: 2,
      [qO.SYP]: 2,
      [qO.SZL]: 2,
      [qO.THB]: 2,
      [qO.TJS]: 2,
      [qO.TMT]: 2,
      [qO.TND]: 3,
      [qO.TOP]: 2,
      [qO.TRY]: 2,
      [qO.TTD]: 2,
      [qO.TWD]: 2,
      [qO.TZS]: 2,
      [qO.UAH]: 2,
      [qO.UGX]: 0,
      [qO.USD]: 2,
      [qO.USN]: 2,
      [qO.USS]: 2,
      [qO.UYI]: 0,
      [qO.UYU]: 2,
      [qO.UZS]: 2,
      [qO.VEF]: 2,
      [qO.VND]: 0,
      [qO.VUV]: 0,
      [qO.WST]: 2,
      [qO.XAF]: 0,
      [qO.XAG]: 0,
      [qO.XAU]: 0,
      [qO.XBA]: 0,
      [qO.XBB]: 0,
      [qO.XBC]: 0,
      [qO.XBD]: 0,
      [qO.XCD]: 2,
      [qO.XDR]: 0,
      [qO.XFU]: 0,
      [qO.XOF]: 0,
      [qO.XPD]: 0,
      [qO.XPF]: 0,
      [qO.XPT]: 0,
      [qO.XSU]: 0,
      [qO.XTS]: 0,
      [qO.XUA]: 0,
      [qO.YER]: 2,
      [qO.ZAR]: 2,
      [qO.ZMW]: 2,
      [qO.ZWL]: 2
    };
    var UO, rO = {
        formatPrice: function(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "en-US";
          const {
            amount: gp,
            currency: Zp
          } = pp;
          return Intl.NumberFormat(op, {
            style: "currency",
            currency: Zp
          }).format(function(pp, op) {
            const gp = iO[op];
            if (null == gp) return console.warn(`Unexpected currency ${op}`), pp;
            return new CO(pp).dividedBy(10 ** gp).toNumber()
          }(gp, Zp))
        }
      },
      dO = {
        exports: {}
      };
    UO || (UO = 1, function(pp, op) {
      var gp = "__lodash_hash_undefined__",
        Zp = 9007199254740991,
        zp = "[object Arguments]",
        Op = "[object Array]",
        Dp = "[object Boolean]",
        ap = "[object Date]",
        Bp = "[object Error]",
        Ip = "[object Function]",
        lp = "[object Map]",
        bp = "[object Number]",
        jp = "[object Object]",
        qp = "[object Promise]",
        Cp = "[object RegExp]",
        ip = "[object Set]",
        Up = "[object String]",
        rp = "[object Symbol]",
        dp = "[object WeakMap]",
        Vp = "[object ArrayBuffer]",
        vp = "[object DataView]",
        Sp = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        Rp = /^\w*$/,
        Fp = /^\./,
        Ap = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        yp = /\\(\\)?/g,
        sp = /^\[object .+?Constructor\]$/,
        Jp = /^(?:0|[1-9]\d*)$/,
        Lp = {};
      Lp["[object Float32Array]"] = Lp["[object Float64Array]"] = Lp["[object Int8Array]"] = Lp["[object Int16Array]"] = Lp["[object Int32Array]"] = Lp["[object Uint8Array]"] = Lp["[object Uint8ClampedArray]"] = Lp["[object Uint16Array]"] = Lp["[object Uint32Array]"] = !0, Lp[zp] = Lp[Op] = Lp[Vp] = Lp[Dp] = Lp[vp] = Lp[ap] = Lp[Bp] = Lp[Ip] = Lp[lp] = Lp[bp] = Lp[jp] = Lp[Cp] = Lp[ip] = Lp[Up] = Lp[dp] = !1;
      var kp = "object" == typeof Tp && Tp && Tp.Object === Object && Tp,
        Mp = "object" == typeof self && self && self.Object === Object && self,
        np = kp || Mp || Function("return this")(),
        Xp = op && !op.nodeType && op,
        mp = Xp && pp && !pp.nodeType && pp,
        Wp = mp && mp.exports === Xp && kp.process,
        cp = function() {
          try {
            return Wp && Wp.binding("util")
          } catch (pp) {}
        }(),
        Gp = cp && cp.isTypedArray;

      function wp(pp, op) {
        for (var gp = -1, Zp = pp ? pp.length : 0; ++gp < Zp && !1 !== op(pp[gp], gp, pp););
        return pp
      }

      function Pp(pp, op) {
        for (var gp = -1, Zp = pp ? pp.length : 0; ++gp < Zp;)
          if (op(pp[gp], gp, pp)) return !0;
        return !1
      }

      function Hp(pp) {
        var op = !1;
        if (null != pp && "function" != typeof pp.toString) try {
          op = !!(pp + "")
        } catch (gp) {}
        return op
      }

      function Yp(pp) {
        var op = -1,
          gp = Array(pp.size);
        return pp.forEach((function(pp, Zp) {
          gp[++op] = [Zp, pp]
        })), gp
      }

      function xp(pp, op) {
        return function(gp) {
          return pp(op(gp))
        }
      }

      function Qp(pp) {
        var op = -1,
          gp = Array(pp.size);
        return pp.forEach((function(pp) {
          gp[++op] = pp
        })), gp
      }
      var Ep = Array.prototype,
        hp = Function.prototype,
        tp = Object.prototype,
        ep = np["__core-js_shared__"],
        fp = function() {
          var pp = /[^.]+$/.exec(ep && ep.keys && ep.keys.IE_PROTO || "");
          return pp ? "Symbol(src)_1." + pp : ""
        }(),
        Kp = hp.toString,
        Np = tp.hasOwnProperty,
        po = tp.toString,
        oo = RegExp("^" + Kp.call(Np).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        go = np.Symbol,
        Zo = np.Uint8Array,
        To = xp(Object.getPrototypeOf, Object),
        zo = Object.create,
        Oo = tp.propertyIsEnumerable,
        Do = Ep.splice,
        ao = xp(Object.keys, Object),
        Bo = xo(np, "DataView"),
        Io = xo(np, "Map"),
        bo = xo(np, "Promise"),
        jo = xo(np, "Set"),
        qo = xo(np, "WeakMap"),
        Co = xo(Object, "create"),
        io = No(Bo),
        Uo = No(Io),
        ro = No(bo),
        Vo = No(jo),
        vo = No(qo),
        So = go ? go.prototype : void 0,
        Ro = So ? So.valueOf : void 0,
        Fo = So ? So.toString : void 0;

      function Ao(pp) {
        var op = -1,
          gp = pp ? pp.length : 0;
        for (this.clear(); ++op < gp;) {
          var Zp = pp[op];
          this.set(Zp[0], Zp[1])
        }
      }

      function yo(pp) {
        var op = -1,
          gp = pp ? pp.length : 0;
        for (this.clear(); ++op < gp;) {
          var Zp = pp[op];
          this.set(Zp[0], Zp[1])
        }
      }

      function so(pp) {
        var op = -1,
          gp = pp ? pp.length : 0;
        for (this.clear(); ++op < gp;) {
          var Zp = pp[op];
          this.set(Zp[0], Zp[1])
        }
      }

      function Jo(pp) {
        var op = -1,
          gp = pp ? pp.length : 0;
        for (this.__data__ = new so; ++op < gp;) this.add(pp[op])
      }

      function Lo(pp) {
        this.__data__ = new yo(pp)
      }

      function ko(pp, op) {
        var gp = Zg(pp) || gg(pp) ? function(pp, op) {
            for (var gp = -1, Zp = Array(pp); ++gp < pp;) Zp[gp] = op(gp);
            return Zp
          }(pp.length, String) : [],
          Zp = gp.length,
          Tp = !!Zp;
        for (var zp in pp) !Np.call(pp, zp) || Tp && ("length" == zp || Eo(zp, Zp)) || gp.push(zp);
        return gp
      }

      function Mo(pp, op) {
        for (var gp = pp.length; gp--;)
          if (og(pp[gp][0], op)) return gp;
        return -1
      }
      Ao.prototype.clear = function() {
        this.__data__ = Co ? Co(null) : {}
      }, Ao.prototype.delete = function(pp) {
        return this.has(pp) && delete this.__data__[pp]
      }, Ao.prototype.get = function(pp) {
        var op = this.__data__;
        if (Co) {
          var Zp = op[pp];
          return Zp === gp ? void 0 : Zp
        }
        return Np.call(op, pp) ? op[pp] : void 0
      }, Ao.prototype.has = function(pp) {
        var op = this.__data__;
        return Co ? void 0 !== op[pp] : Np.call(op, pp)
      }, Ao.prototype.set = function(pp, op) {
        return this.__data__[pp] = Co && void 0 === op ? gp : op, this
      }, yo.prototype.clear = function() {
        this.__data__ = []
      }, yo.prototype.delete = function(pp) {
        var op = this.__data__,
          gp = Mo(op, pp);
        return !(gp < 0) && (gp == op.length - 1 ? op.pop() : Do.call(op, gp, 1), !0)
      }, yo.prototype.get = function(pp) {
        var op = this.__data__,
          gp = Mo(op, pp);
        return gp < 0 ? void 0 : op[gp][1]
      }, yo.prototype.has = function(pp) {
        return Mo(this.__data__, pp) > -1
      }, yo.prototype.set = function(pp, op) {
        var gp = this.__data__,
          Zp = Mo(gp, pp);
        return Zp < 0 ? gp.push([pp, op]) : gp[Zp][1] = op, this
      }, so.prototype.clear = function() {
        this.__data__ = {
          hash: new Ao,
          map: new(Io || yo),
          string: new Ao
        }
      }, so.prototype.delete = function(pp) {
        return Yo(this, pp).delete(pp)
      }, so.prototype.get = function(pp) {
        return Yo(this, pp).get(pp)
      }, so.prototype.has = function(pp) {
        return Yo(this, pp).has(pp)
      }, so.prototype.set = function(pp, op) {
        return Yo(this, pp).set(pp, op), this
      }, Jo.prototype.add = Jo.prototype.push = function(pp) {
        return this.__data__.set(pp, gp), this
      }, Jo.prototype.has = function(pp) {
        return this.__data__.has(pp)
      }, Lo.prototype.clear = function() {
        this.__data__ = new yo
      }, Lo.prototype.delete = function(pp) {
        return this.__data__.delete(pp)
      }, Lo.prototype.get = function(pp) {
        return this.__data__.get(pp)
      }, Lo.prototype.has = function(pp) {
        return this.__data__.has(pp)
      }, Lo.prototype.set = function(pp, op) {
        var gp = this.__data__;
        if (gp instanceof yo) {
          var Zp = gp.__data__;
          if (!Io || Zp.length < 199) return Zp.push([pp, op]), this;
          gp = this.__data__ = new so(Zp)
        }
        return gp.set(pp, op), this
      };
      var no = function(pp, op, gp) {
        for (var Zp = -1, Tp = Object(pp), zp = gp(pp), Op = zp.length; Op--;) {
          var Dp = zp[++Zp];
          if (!1 === op(Tp[Dp], Dp, Tp)) break
        }
        return pp
      };

      function Xo(pp, op) {
        return pp && no(pp, op, bg)
      }

      function mo(pp, op) {
        for (var gp = 0, Zp = (op = ho(op, pp) ? [op] : Ho(op)).length; null != pp && gp < Zp;) pp = pp[Ko(op[gp++])];
        return gp && gp == Zp ? pp : void 0
      }

      function Wo(pp, op) {
        return null != pp && op in Object(pp)
      }

      function co(pp, op, gp, Zp, Tp) {
        return pp === op || (null == pp || null == op || !Dg(pp) && !ag(op) ? pp !== pp && op !== op : function(pp, op, gp, Zp, Tp, Ip) {
          var qp = Zg(pp),
            dp = Zg(op),
            Sp = Op,
            Rp = Op;
          qp || (Sp = (Sp = Qo(pp)) == zp ? jp : Sp), dp || (Rp = (Rp = Qo(op)) == zp ? jp : Rp);
          var Fp = Sp == jp && !Hp(pp),
            Ap = Rp == jp && !Hp(op),
            yp = Sp == Rp;
          if (yp && !Fp) return Ip || (Ip = new Lo), qp || lg(pp) ? uo(pp, op, gp, Zp, Tp, Ip) : function(pp, op, gp, Zp, Tp, zp, Op) {
            switch (gp) {
              case vp:
                if (pp.byteLength != op.byteLength || pp.byteOffset != op.byteOffset) return !1;
                pp = pp.buffer, op = op.buffer;
              case Vp:
                return !(pp.byteLength != op.byteLength || !Zp(new Zo(pp), new Zo(op)));
              case Dp:
              case ap:
              case bp:
                return og(+pp, +op);
              case Bp:
                return pp.name == op.name && pp.message == op.message;
              case Cp:
              case Up:
                return pp == op + "";
              case lp:
                var Ip = Yp;
              case ip:
                var jp = 2 & zp;
                if (Ip || (Ip = Qp), pp.size != op.size && !jp) return !1;
                var qp = Op.get(pp);
                if (qp) return qp == op;
                zp |= 1, Op.set(pp, op);
                var dp = uo(Ip(pp), Ip(op), Zp, Tp, zp, Op);
                return Op.delete(pp), dp;
              case rp:
                if (Ro) return Ro.call(pp) == Ro.call(op)
            }
            return !1
          }(pp, op, Sp, gp, Zp, Tp, Ip);
          if (!(2 & Tp)) {
            var sp = Fp && Np.call(pp, "__wrapped__"),
              Jp = Ap && Np.call(op, "__wrapped__");
            if (sp || Jp) {
              var Lp = sp ? pp.value() : pp,
                kp = Jp ? op.value() : op;
              return Ip || (Ip = new Lo), gp(Lp, kp, Zp, Tp, Ip)
            }
          }
          return !!yp && (Ip || (Ip = new Lo), function(pp, op, gp, Zp, Tp, zp) {
            var Op = 2 & Tp,
              Dp = bg(pp),
              ap = Dp.length,
              Bp = bg(op),
              Ip = Bp.length;
            if (ap != Ip && !Op) return !1;
            for (var lp = ap; lp--;) {
              var bp = Dp[lp];
              if (!(Op ? bp in op : Np.call(op, bp))) return !1
            }
            var jp = zp.get(pp);
            if (jp && zp.get(op)) return jp == op;
            var qp = !0;
            zp.set(pp, op), zp.set(op, pp);
            for (var Cp = Op; ++lp < ap;) {
              var ip = pp[bp = Dp[lp]],
                Up = op[bp];
              if (Zp) var rp = Op ? Zp(Up, ip, bp, op, pp, zp) : Zp(ip, Up, bp, pp, op, zp);
              if (!(void 0 === rp ? ip === Up || gp(ip, Up, Zp, Tp, zp) : rp)) {
                qp = !1;
                break
              }
              Cp || (Cp = "constructor" == bp)
            }
            if (qp && !Cp) {
              var dp = pp.constructor,
                Vp = op.constructor;
              dp == Vp || !("constructor" in pp) || !("constructor" in op) || "function" == typeof dp && dp instanceof dp && "function" == typeof Vp && Vp instanceof Vp || (qp = !1)
            }
            return zp.delete(pp), zp.delete(op), qp
          }(pp, op, gp, Zp, Tp, Ip))
        }(pp, op, co, gp, Zp, Tp))
      }

      function Go(pp) {
        return !(!Dg(pp) || (op = pp, fp && fp in op)) && (zg(pp) || Hp(pp) ? oo : sp).test(No(pp));
        var op
      }

      function wo(pp) {
        return "function" == typeof pp ? pp : null == pp ? jg : "object" == typeof pp ? Zg(pp) ? (op = pp[0], gp = pp[1], ho(op) && to(gp) ? eo(Ko(op), gp) : function(pp) {
          var Zp = function(pp, op, gp) {
            var Zp = null == pp ? void 0 : mo(pp, op);
            return void 0 === Zp ? gp : Zp
          }(pp, op);
          return void 0 === Zp && Zp === gp ? function(pp, op) {
            return null != pp && function(pp, op, gp) {
              op = ho(op, pp) ? [op] : Ho(op);
              for (var Zp, Tp = -1, zp = op.length; ++Tp < zp;) {
                var Op = Ko(op[Tp]);
                if (!(Zp = null != pp && gp(pp, Op))) break;
                pp = pp[Op]
              }
              return Zp || !!(zp = pp ? pp.length : 0) && Og(zp) && Eo(Op, zp) && (Zg(pp) || gg(pp))
            }(pp, op, Wo)
          }(pp, op) : co(gp, Zp, void 0, 3)
        }) : function(pp) {
          var op = function(pp) {
            for (var op = bg(pp), gp = op.length; gp--;) {
              var Zp = op[gp],
                Tp = pp[Zp];
              op[gp] = [Zp, Tp, to(Tp)]
            }
            return op
          }(pp);
          return 1 == op.length && op[0][2] ? eo(op[0][0], op[0][1]) : function(gp) {
            return gp === pp || function(pp, op, gp, Zp) {
              var Tp = gp.length,
                zp = Tp;
              if (null == pp) return !zp;
              for (pp = Object(pp); Tp--;) {
                var Op = gp[Tp];
                if (Op[2] ? Op[1] !== pp[Op[0]] : !(Op[0] in pp)) return !1
              }
              for (; ++Tp < zp;) {
                var Dp = (Op = gp[Tp])[0],
                  ap = pp[Dp],
                  Bp = Op[1];
                if (Op[2]) {
                  if (void 0 === ap && !(Dp in pp)) return !1
                } else if (!co(Bp, ap, Zp, 3, new Lo)) return !1
              }
              return !0
            }(gp, 0, op)
          }
        }(pp) : function(pp) {
          return ho(pp) ? (op = Ko(pp), function(pp) {
            return null == pp ? void 0 : pp[op]
          }) : function(pp) {
            return function(op) {
              return mo(op, pp)
            }
          }(pp);
          var op
        }(pp);
        var op, gp
      }

      function Po(pp) {
        if (! function(pp) {
            var op = pp && pp.constructor,
              gp = "function" == typeof op && op.prototype || tp;
            return pp === gp
          }(pp)) return ao(pp);
        var op = [];
        for (var gp in Object(pp)) Np.call(pp, gp) && "constructor" != gp && op.push(gp);
        return op
      }

      function Ho(pp) {
        return Zg(pp) ? pp : fo(pp)
      }

      function uo(pp, op, gp, Zp, Tp, zp) {
        var Op = 2 & Tp,
          Dp = pp.length,
          ap = op.length;
        if (Dp != ap && !(Op && ap > Dp)) return !1;
        var Bp = zp.get(pp);
        if (Bp && zp.get(op)) return Bp == op;
        var Ip = -1,
          lp = !0,
          bp = 1 & Tp ? new Jo : void 0;
        for (zp.set(pp, op), zp.set(op, pp); ++Ip < Dp;) {
          var jp = pp[Ip],
            qp = op[Ip];
          if (Zp) var Cp = Op ? Zp(qp, jp, Ip, op, pp, zp) : Zp(jp, qp, Ip, pp, op, zp);
          if (void 0 !== Cp) {
            if (Cp) continue;
            lp = !1;
            break
          }
          if (bp) {
            if (!Pp(op, (function(pp, op) {
                if (!bp.has(op) && (jp === pp || gp(jp, pp, Zp, Tp, zp))) return bp.add(op)
              }))) {
              lp = !1;
              break
            }
          } else if (jp !== qp && !gp(jp, qp, Zp, Tp, zp)) {
            lp = !1;
            break
          }
        }
        return zp.delete(pp), zp.delete(op), lp
      }

      function Yo(pp, op) {
        var gp = pp.__data__;
        return function(pp) {
          var op = typeof pp;
          return "string" == op || "number" == op || "symbol" == op || "boolean" == op ? "__proto__" !== pp : null === pp
        }(op) ? gp["string" == typeof op ? "string" : "hash"] : gp.map
      }

      function xo(pp, op) {
        var gp = function(pp, op) {
          return null == pp ? void 0 : pp[op]
        }(pp, op);
        return Go(gp) ? gp : void 0
      }
      var Qo = function(pp) {
        return po.call(pp)
      };

      function Eo(pp, op) {
        return !!(op = null == op ? Zp : op) && ("number" == typeof pp || Jp.test(pp)) && pp > -1 && pp % 1 == 0 && pp < op
      }

      function ho(pp, op) {
        if (Zg(pp)) return !1;
        var gp = typeof pp;
        return !("number" != gp && "symbol" != gp && "boolean" != gp && null != pp && !Bg(pp)) || Rp.test(pp) || !Sp.test(pp) || null != op && pp in Object(op)
      }

      function to(pp) {
        return pp === pp && !Dg(pp)
      }

      function eo(pp, op) {
        return function(gp) {
          return null != gp && gp[pp] === op && (void 0 !== op || pp in Object(gp))
        }
      }(Bo && Qo(new Bo(new ArrayBuffer(1))) != vp || Io && Qo(new Io) != lp || bo && Qo(bo.resolve()) != qp || jo && Qo(new jo) != ip || qo && Qo(new qo) != dp) && (Qo = function(pp) {
        var op = po.call(pp),
          gp = op == jp ? pp.constructor : void 0,
          Zp = gp ? No(gp) : void 0;
        if (Zp) switch (Zp) {
          case io:
            return vp;
          case Uo:
            return lp;
          case ro:
            return qp;
          case Vo:
            return ip;
          case vo:
            return dp
        }
        return op
      });
      var fo = pg((function(pp) {
        var op;
        pp = null == (op = pp) ? "" : function(pp) {
          if ("string" == typeof pp) return pp;
          if (Bg(pp)) return Fo ? Fo.call(pp) : "";
          var op = pp + "";
          return "0" == op && 1 / pp == -1 / 0 ? "-0" : op
        }(op);
        var gp = [];
        return Fp.test(pp) && gp.push(""), pp.replace(Ap, (function(pp, op, Zp, Tp) {
          gp.push(Zp ? Tp.replace(yp, "$1") : op || pp)
        })), gp
      }));

      function Ko(pp) {
        if ("string" == typeof pp || Bg(pp)) return pp;
        var op = pp + "";
        return "0" == op && 1 / pp == -1 / 0 ? "-0" : op
      }

      function No(pp) {
        if (null != pp) {
          try {
            return Kp.call(pp)
          } catch (op) {}
          try {
            return pp + ""
          } catch (op) {}
        }
        return ""
      }

      function pg(pp, op) {
        if ("function" != typeof pp || op && "function" != typeof op) throw new TypeError("Expected a function");
        var gp = function() {
          var Zp = arguments,
            Tp = op ? op.apply(this, Zp) : Zp[0],
            zp = gp.cache;
          if (zp.has(Tp)) return zp.get(Tp);
          var Op = pp.apply(this, Zp);
          return gp.cache = zp.set(Tp, Op), Op
        };
        return gp.cache = new(pg.Cache || so), gp
      }

      function og(pp, op) {
        return pp === op || pp !== pp && op !== op
      }

      function gg(pp) {
        return function(pp) {
          return ag(pp) && Tg(pp)
        }(pp) && Np.call(pp, "callee") && (!Oo.call(pp, "callee") || po.call(pp) == zp)
      }
      pg.Cache = so;
      var Zg = Array.isArray;

      function Tg(pp) {
        return null != pp && Og(pp.length) && !zg(pp)
      }

      function zg(pp) {
        var op = Dg(pp) ? po.call(pp) : "";
        return op == Ip || "[object GeneratorFunction]" == op
      }

      function Og(pp) {
        return "number" == typeof pp && pp > -1 && pp % 1 == 0 && pp <= Zp
      }

      function Dg(pp) {
        var op = typeof pp;
        return !!pp && ("object" == op || "function" == op)
      }

      function ag(pp) {
        return !!pp && "object" == typeof pp
      }

      function Bg(pp) {
        return "symbol" == typeof pp || ag(pp) && po.call(pp) == rp
      }
      var Ig, lg = Gp ? (Ig = Gp, function(pp) {
        return Ig(pp)
      }) : function(pp) {
        return ag(pp) && Og(pp.length) && !!Lp[po.call(pp)]
      };

      function bg(pp) {
        return Tg(pp) ? ko(pp) : Po(pp)
      }

      function jg(pp) {
        return pp
      }
      pp.exports = function(pp, op, gp) {
        var Zp, Tp = Zg(pp) || lg(pp);
        if (op = wo(op), null == gp)
          if (Tp || Dg(pp)) {
            var zp = pp.constructor;
            gp = Tp ? Zg(pp) ? new zp : [] : zg(zp) && Dg(Zp = To(pp)) ? zo(Zp) : {}
          } else gp = {};
        return (Tp ? wp : Xo)(pp, (function(pp, Zp, Tp) {
          return op(gp, pp, Zp, Tp)
        })), gp
      }
    }(dO, dO.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      k: VO
    } = Zp
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);