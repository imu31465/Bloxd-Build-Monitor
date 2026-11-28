export const id = 168;
export const ids = [168];
export const modules = {
  7667: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => DK,
      h: () => Ub
    });
    var dt = {};
    bt.r(dt), bt.d(dt, {
      d: () => qd,
      i: () => Dd,
      f: () => Wd,
      m: () => kb,
      n: () => Lb,
      o: () => cd,
      s: () => Ab,
      w: () => ed,
      x: () => Nd,
      A: () => md,
      D: () => fb,
      F: () => Od,
      I: () => Hd,
      M: () => sd,
      S: () => wb,
      Q: () => bd,
      T: () => Md,
      V: () => Sd
    });
    var qt = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function Kt(tt) {
      return tt && tt.__esModule && Object.prototype.hasOwnProperty.call(tt, "default") ? tt.default : tt
    }
    var Wt = {
      exports: {}
    };
    ! function(tt) {
      var jt = Object.prototype.hasOwnProperty,
        bt = "~";

      function dt() {}

      function qt(tt, jt, bt) {
        this.qJ = tt, this.context = jt, this.once = bt || !1
      }

      function Kt(tt, jt, dt, Kt, Wt) {
        if ("function" !== typeof dt) throw new TypeError("The listener must be a function");
        var Dt = new qt(dt, Kt || tt, Wt),
          Qt = bt ? bt + jt : jt;
        return tt._events[Qt] ? tt._events[Qt].qJ ? tt._events[Qt] = [tt._events[Qt], Dt] : tt._events[Qt].push(Dt) : (tt._events[Qt] = Dt, tt._eventsCount++), tt
      }

      function Wt(tt, jt) {
        0 === --tt._eventsCount ? tt._events = new dt : delete tt._events[jt]
      }

      function Dt() {
        this._events = new dt, this._eventsCount = 0
      }
      Object.create && (dt.prototype = Object.create(null), (new dt).__proto__ || (bt = !1)), Dt.prototype.eventNames = function() {
        var tt, dt, qt = [];
        if (0 === this._eventsCount) return qt;
        for (dt in tt = this._events) jt.call(tt, dt) && qt.push(bt ? dt.slice(1) : dt);
        return Object.getOwnPropertySymbols ? qt.concat(Object.getOwnPropertySymbols(tt)) : qt
      }, Dt.prototype.listeners = function(tt) {
        var jt = bt ? bt + tt : tt,
          dt = this._events[jt];
        if (!dt) return [];
        if (dt.qJ) return [dt.qJ];
        for (var qt = 0, Kt = dt.length, Wt = new Array(Kt); qt < Kt; qt++) Wt[qt] = dt[qt].qJ;
        return Wt
      }, Dt.prototype.listenerCount = function(tt) {
        var jt = bt ? bt + tt : tt,
          dt = this._events[jt];
        return dt ? dt.qJ ? 1 : dt.length : 0
      }, Dt.prototype.emit = function(tt, jt, dt, qt, Kt, Wt) {
        var Dt = bt ? bt + tt : tt;
        if (!this._events[Dt]) return !1;
        var Qt, Ct, Jt = this._events[Dt],
          Vt = arguments.length;
        if (Jt.qJ) {
          switch (Jt.once && this.removeListener(tt, Jt.qJ, void 0, !0), Vt) {
            case 1:
              return Jt.qJ.call(Jt.context), !0;
            case 2:
              return Jt.qJ.call(Jt.context, jt), !0;
            case 3:
              return Jt.qJ.call(Jt.context, jt, dt), !0;
            case 4:
              return Jt.qJ.call(Jt.context, jt, dt, qt), !0;
            case 5:
              return Jt.qJ.call(Jt.context, jt, dt, qt, Kt), !0;
            case 6:
              return Jt.qJ.call(Jt.context, jt, dt, qt, Kt, Wt), !0
          }
          for (Ct = 1, Qt = new Array(Vt - 1); Ct < Vt; Ct++) Qt[Ct - 1] = arguments[Ct];
          Jt.qJ.apply(Jt.context, Qt)
        } else {
          var pt, It = Jt.length;
          for (Ct = 0; Ct < It; Ct++) switch (Jt[Ct].once && this.removeListener(tt, Jt[Ct].qJ, void 0, !0), Vt) {
            case 1:
              Jt[Ct].qJ.call(Jt[Ct].context);
              break;
            case 2:
              Jt[Ct].qJ.call(Jt[Ct].context, jt);
              break;
            case 3:
              Jt[Ct].qJ.call(Jt[Ct].context, jt, dt);
              break;
            case 4:
              Jt[Ct].qJ.call(Jt[Ct].context, jt, dt, qt);
              break;
            default:
              if (!Qt)
                for (pt = 1, Qt = new Array(Vt - 1); pt < Vt; pt++) Qt[pt - 1] = arguments[pt];
              Jt[Ct].qJ.apply(Jt[Ct].context, Qt)
          }
        }
        return !0
      }, Dt.prototype.on = function(tt, jt, bt) {
        return Kt(this, tt, jt, bt, !1)
      }, Dt.prototype.once = function(tt, jt, bt) {
        return Kt(this, tt, jt, bt, !0)
      }, Dt.prototype.removeListener = function(tt, jt, dt, qt) {
        var Kt = bt ? bt + tt : tt;
        if (!this._events[Kt]) return this;
        if (!jt) return Wt(this, Kt), this;
        var Dt = this._events[Kt];
        if (Dt.qJ) Dt.qJ !== jt || qt && !Dt.once || dt && Dt.context !== dt || Wt(this, Kt);
        else {
          for (var Qt = 0, Ct = [], Jt = Dt.length; Qt < Jt; Qt++)(Dt[Qt].qJ !== jt || qt && !Dt[Qt].once || dt && Dt[Qt].context !== dt) && Ct.push(Dt[Qt]);
          Ct.length ? this._events[Kt] = 1 === Ct.length ? Ct[0] : Ct : Wt(this, Kt)
        }
        return this
      }, Dt.prototype.gR = function(tt) {
        var jt;
        return tt ? (jt = bt ? bt + tt : tt, this._events[jt] && Wt(this, jt)) : (this._events = new dt, this._eventsCount = 0), this
      }, Dt.prototype.off = Dt.prototype.removeListener, Dt.prototype.addListener = Dt.prototype.on, Dt.prefixed = bt, Dt.EventEmitter = Dt, tt.exports = Dt
    }(Wt);
    var Dt, Qt, Ct = Kt(Wt.exports);
    ! function(tt) {
      tt.assertEqual = tt => tt, tt.assertIs = function(tt) {}, tt.assertNever = function(tt) {
        throw new Error
      }, tt.arrayToEnum = tt => {
        const jt = {};
        for (const bt of tt) jt[bt] = bt;
        return jt
      }, tt.getValidEnumValues = jt => {
        const bt = tt.objectKeys(jt).filter((tt => "number" !== typeof jt[jt[tt]])),
          dt = {};
        for (const tt of bt) dt[tt] = jt[tt];
        return tt.objectValues(dt)
      }, tt.objectValues = jt => tt.objectKeys(jt).map((function(tt) {
        return jt[tt]
      })), tt.objectKeys = "function" === typeof Object.keys ? tt => Object.keys(tt) : tt => {
        const jt = [];
        for (const bt in tt) Object.prototype.hasOwnProperty.call(tt, bt) && jt.push(bt);
        return jt
      }, tt.find = (tt, jt) => {
        for (const bt of tt)
          if (jt(bt)) return bt
      }, tt.isInteger = "function" === typeof Number.isInteger ? tt => Number.isInteger(tt) : tt => "number" === typeof tt && isFinite(tt) && Math.floor(tt) === tt, tt.joinValues = function(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return tt.map((tt => "string" === typeof tt ? `'${tt}'` : tt)).join(jt)
      }, tt.jsonStringifyReplacer = (tt, jt) => "bigint" === typeof jt ? jt.toString() : jt
    }(Dt || (Dt = {})),
    function(tt) {
      tt.mergeShapes = (tt, jt) => ({
        ...tt,
        ...jt
      })
    }(Qt || (Qt = {}));
    const Jt = Dt.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      Vt = tt => {
        switch (typeof tt) {
          case "undefined":
            return Jt.undefined;
          case "string":
            return Jt.string;
          case "number":
            return isNaN(tt) ? Jt.nan : Jt.number;
          case "boolean":
            return Jt.boolean;
          case "function":
            return Jt.function;
          case "bigint":
            return Jt.bigint;
          case "symbol":
            return Jt.symbol;
          case "object":
            return Array.isArray(tt) ? Jt.array : null === tt ? Jt.null : tt.then && "function" === typeof tt.then && tt.catch && "function" === typeof tt.catch ? Jt.promise : "undefined" !== typeof Map && tt instanceof Map ? Jt.map : "undefined" !== typeof Set && tt instanceof Set ? Jt.set : "undefined" !== typeof Date && tt instanceof Date ? Jt.date : Jt.object;
          default:
            return Jt.unknown
        }
      },
      pt = Dt.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class It extends Error {
      constructor(tt) {
        var jt;
        super(), jt = this, this.issues = [], this.addIssue = tt => {
          this.issues = [...this.issues, tt]
        }, this.addIssues = function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          jt.issues = [...jt.issues, ...tt]
        };
        const bt = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, bt) : this.__proto__ = bt, this.name = "ZodError", this.issues = tt
      }
      get errors() {
        return this.issues
      }
      format(tt) {
        const jt = tt || function(tt) {
            return tt.message
          },
          bt = {
            _errors: []
          },
          dt = tt => {
            for (const qt of tt.issues)
              if ("invalid_union" === qt.code) qt.unionErrors.map(dt);
              else if ("invalid_return_type" === qt.code) dt(qt.returnTypeError);
            else if ("invalid_arguments" === qt.code) dt(qt.argumentsError);
            else if (0 === qt.path.length) bt._errors.push(jt(qt));
            else {
              let tt = bt,
                dt = 0;
              for (; dt < qt.path.length;) {
                const bt = qt.path[dt];
                dt === qt.path.length - 1 ? (tt[bt] = tt[bt] || {
                  _errors: []
                }, tt[bt]._errors.push(jt(qt))) : tt[bt] = tt[bt] || {
                  _errors: []
                }, tt = tt[bt], dt++
              }
            }
          };
        return dt(this), bt
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, Dt.jsonStringifyReplacer, 2)
      }
      get TJ() {
        return 0 === this.issues.length
      }
      flatten() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tt => tt.message;
        const jt = {},
          bt = [];
        for (const dt of this.issues) dt.path.length > 0 ? (jt[dt.path[0]] = jt[dt.path[0]] || [], jt[dt.path[0]].push(tt(dt))) : bt.push(tt(dt));
        return {
          formErrors: bt,
          fieldErrors: jt
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    It.create = tt => new It(tt);
    const Tt = (tt, jt) => {
      let bt;
      switch (tt.code) {
        case pt.invalid_type:
          bt = tt.received === Jt.undefined ? "Required" : `Expected ${tt.expected}, received ${tt.received}`;
          break;
        case pt.invalid_literal:
          bt = `Invalid literal value, expected ${JSON.stringify(tt.expected,Dt.jsonStringifyReplacer)}`;
          break;
        case pt.unrecognized_keys:
          bt = `Unrecognized key(s) in object: ${Dt.joinValues(tt.keys,", ")}`;
          break;
        case pt.invalid_union:
          bt = "Invalid input";
          break;
        case pt.invalid_union_discriminator:
          bt = `Invalid discriminator value. Expected ${Dt.joinValues(tt.options)}`;
          break;
        case pt.invalid_enum_value:
          bt = `Invalid enum value. Expected ${Dt.joinValues(tt.options)}, received '${tt.received}'`;
          break;
        case pt.invalid_arguments:
          bt = "Invalid function arguments";
          break;
        case pt.invalid_return_type:
          bt = "Invalid function return type";
          break;
        case pt.invalid_date:
          bt = "Invalid date";
          break;
        case pt.invalid_string:
          "object" === typeof tt.validation ? "includes" in tt.validation ? (bt = `Invalid input: must include "${tt.validation.includes}"`, "number" === typeof tt.validation.position && (bt = `${bt} at one or more positions greater than or equal to ${tt.validation.position}`)) : "startsWith" in tt.validation ? bt = `Invalid input: must start with "${tt.validation.startsWith}"` : "endsWith" in tt.validation ? bt = `Invalid input: must end with "${tt.validation.endsWith}"` : Dt.assertNever(tt.validation) : bt = "regex" !== tt.validation ? `Invalid ${tt.validation}` : "Invalid";
          break;
        case pt.too_small:
          bt = "array" === tt.type ? `Array must contain ${tt.exact?"exactly":tt.inclusive?"at least":"more than"} ${tt.minimum} element(s)` : "string" === tt.type ? `String must contain ${tt.exact?"exactly":tt.inclusive?"at least":"over"} ${tt.minimum} character(s)` : "number" === tt.type ? `Number must be ${tt.exact?"exactly equal to ":tt.inclusive?"greater than or equal to ":"greater than "}${tt.minimum}` : "date" === tt.type ? `Date must be ${tt.exact?"exactly equal to ":tt.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(tt.minimum))}` : "Invalid input";
          break;
        case pt.too_big:
          bt = "array" === tt.type ? `Array must contain ${tt.exact?"exactly":tt.inclusive?"at most":"less than"} ${tt.maximum} element(s)` : "string" === tt.type ? `String must contain ${tt.exact?"exactly":tt.inclusive?"at most":"under"} ${tt.maximum} character(s)` : "number" === tt.type ? `Number must be ${tt.exact?"exactly":tt.inclusive?"less than or equal to":"less than"} ${tt.maximum}` : "bigint" === tt.type ? `BigInt must be ${tt.exact?"exactly":tt.inclusive?"less than or equal to":"less than"} ${tt.maximum}` : "date" === tt.type ? `Date must be ${tt.exact?"exactly":tt.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(tt.maximum))}` : "Invalid input";
          break;
        case pt.custom:
          bt = "Invalid input";
          break;
        case pt.invalid_intersection_types:
          bt = "Intersection results could not be merged";
          break;
        case pt.not_multiple_of:
          bt = `Number must be a multiple of ${tt.multipleOf}`;
          break;
        case pt.not_finite:
          bt = "Number must be finite";
          break;
        default:
          bt = jt.defaultError, Dt.assertNever(tt)
      }
      return {
        message: bt
      }
    };
    let nt = Tt;

    function ot() {
      return nt
    }
    const rt = tt => {
      const {
        data: jt,
        path: bt,
        errorMaps: dt,
        issueData: qt
      } = tt, Kt = [...bt, ...qt.path || []], Wt = {
        ...qt,
        path: Kt
      };
      let Dt = "";
      const Qt = dt.filter((tt => !!tt)).slice().reverse();
      for (const Ct of Qt) Dt = Ct(Wt, {
        data: jt,
        defaultError: Dt
      }).message;
      return {
        ...qt,
        path: Kt,
        message: qt.message || Dt
      }
    };

    function it(tt, jt) {
      const bt = rt({
        issueData: jt,
        data: tt.data,
        path: tt.path,
        errorMaps: [tt.common.contextualErrorMap, tt.schemaErrorMap, ot(), Tt].filter((tt => !!tt))
      });
      tt.common.issues.push(bt)
    }
    class Rt {
      constructor() {
        this.value = "valid"
      }
      xI() {
        "valid" === this.value && (this.value = "xI")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(tt, jt) {
        const bt = [];
        for (const dt of jt) {
          if ("aborted" === dt.status) return zt;
          "xI" === dt.status && tt.xI(), bt.push(dt.value)
        }
        return {
          status: tt.value,
          value: bt
        }
      }
      static async mergeObjectAsync(tt, jt) {
        const bt = [];
        for (const dt of jt) bt.push({
          key: await dt.key,
          value: await dt.value
        });
        return Rt.mergeObjectSync(tt, bt)
      }
      static mergeObjectSync(tt, jt) {
        const bt = {};
        for (const dt of jt) {
          const {
            key: jt,
            value: qt
          } = dt;
          if ("aborted" === jt.status) return zt;
          if ("aborted" === qt.status) return zt;
          "xI" === jt.status && tt.xI(), "xI" === qt.status && tt.xI(), "__proto__" === jt.value || "undefined" === typeof qt.value && !dt.alwaysSet || (bt[jt.value] = qt.value)
        }
        return {
          status: tt.value,
          value: bt
        }
      }
    }
    const zt = Object.freeze({
        status: "aborted"
      }),
      lt = tt => ({
        status: "xI",
        value: tt
      }),
      Bt = tt => ({
        status: "valid",
        value: tt
      }),
      Yt = tt => "aborted" === tt.status,
      Nt = tt => "xI" === tt.status,
      vt = tt => "valid" === tt.status,
      Ot = tt => "undefined" !== typeof Promise && tt instanceof Promise;
    var St;
    ! function(tt) {
      tt.errToObj = tt => "string" === typeof tt ? {
        message: tt
      } : tt || {}, tt.toString = tt => "string" === typeof tt ? tt : null === tt || void 0 === tt ? void 0 : tt.message
    }(St || (St = {}));
    class Mt {
      constructor(tt, jt, bt, dt) {
        this._cachedPath = [], this.parent = tt, this.data = jt, this._path = bt, this._key = dt
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const Ht = (tt, jt) => {
      if (vt(jt)) return {
        success: !0,
        data: jt.value
      };
      if (!tt.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const jt = new It(tt.common.issues);
          return this._error = jt, this._error
        }
      }
    };

    function ct(tt) {
      if (!tt) return {};
      const {
        errorMap: jt,
        invalid_type_error: bt,
        required_error: dt,
        description: qt
      } = tt;
      if (jt && (bt || dt)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (jt) return {
        errorMap: jt,
        description: qt
      };
      return {
        errorMap: (tt, jt) => "invalid_type" !== tt.code ? {
          message: jt.defaultError
        } : "undefined" === typeof jt.data ? {
          message: null !== dt && void 0 !== dt ? dt : jt.defaultError
        } : {
          message: null !== bt && void 0 !== bt ? bt : jt.defaultError
        },
        description: qt
      }
    }
    class st {
      constructor(tt) {
        this.spa = this.safeParseAsync, this._def = tt, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(tt) {
        return Vt(tt.data)
      }
      _getOrReturnCtx(tt, jt) {
        return jt || {
          common: tt.parent.common,
          data: tt.data,
          parsedType: Vt(tt.data),
          schemaErrorMap: this._def.errorMap,
          path: tt.path,
          parent: tt.parent
        }
      }
      _processInputParams(tt) {
        return {
          status: new Rt,
          ctx: {
            common: tt.parent.common,
            data: tt.data,
            parsedType: Vt(tt.data),
            schemaErrorMap: this._def.errorMap,
            path: tt.path,
            parent: tt.parent
          }
        }
      }
      _parseSync(tt) {
        const jt = this._parse(tt);
        if (Ot(jt)) throw new Error("Synchronous parse encountered promise.");
        return jt
      }
      _parseAsync(tt) {
        const jt = this._parse(tt);
        return Promise.resolve(jt)
      }
      parse(tt, jt) {
        const bt = this.safeParse(tt, jt);
        if (bt.success) return bt.data;
        throw bt.error
      }
      safeParse(tt, jt) {
        var bt;
        const dt = {
            common: {
              issues: [],
              async: null !== (bt = null === jt || void 0 === jt ? void 0 : jt.async) && void 0 !== bt && bt,
              contextualErrorMap: null === jt || void 0 === jt ? void 0 : jt.errorMap
            },
            path: (null === jt || void 0 === jt ? void 0 : jt.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: tt,
            parsedType: Vt(tt)
          },
          qt = this._parseSync({
            data: tt,
            path: dt.path,
            parent: dt
          });
        return Ht(dt, qt)
      }
      async parseAsync(tt, jt) {
        const bt = await this.safeParseAsync(tt, jt);
        if (bt.success) return bt.data;
        throw bt.error
      }
      async safeParseAsync(tt, jt) {
        const bt = {
            common: {
              issues: [],
              contextualErrorMap: null === jt || void 0 === jt ? void 0 : jt.errorMap,
              async: !0
            },
            path: (null === jt || void 0 === jt ? void 0 : jt.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: tt,
            parsedType: Vt(tt)
          },
          dt = this._parse({
            data: tt,
            path: bt.path,
            parent: bt
          }),
          qt = await (Ot(dt) ? dt : Promise.resolve(dt));
        return Ht(bt, qt)
      }
      refine(tt, jt) {
        const bt = tt => "string" === typeof jt || "undefined" === typeof jt ? {
          message: jt
        } : "function" === typeof jt ? jt(tt) : jt;
        return this._refinement(((jt, dt) => {
          const qt = tt(jt),
            Kt = () => dt.addIssue({
              code: pt.custom,
              ...bt(jt)
            });
          return "undefined" !== typeof Promise && qt instanceof Promise ? qt.then((tt => !!tt || (Kt(), !1))) : !!qt || (Kt(), !1)
        }))
      }
      refinement(tt, jt) {
        return this._refinement(((bt, dt) => !!tt(bt) || (dt.addIssue("function" === typeof jt ? jt(bt, dt) : jt), !1)))
      }
      _refinement(tt) {
        return new zj({
          schema: this,
          typeName: mj.ZodEffects,
          effect: {
            type: "refinement",
            refinement: tt
          }
        })
      }
      superRefine(tt) {
        return this._refinement(tt)
      }
      optional() {
        return lj.create(this, this._def)
      }
      nullable() {
        return Bj.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return bj.create(this, this._def)
      }
      promise() {
        return Rj.create(this, this._def)
      }
      or(tt) {
        return Kj.create([this, tt], this._def)
      }
      and(tt) {
        return Qj.create(this, tt, this._def)
      }
      transform(tt) {
        return new zj({
          ...ct(this._def),
          schema: this,
          typeName: mj.ZodEffects,
          effect: {
            type: "transform",
            transform: tt
          }
        })
      }
      default (tt) {
        const jt = "function" === typeof tt ? tt : () => tt;
        return new Yj({
          ...ct(this._def),
          innerType: this,
          defaultValue: jt,
          typeName: mj.ZodDefault
        })
      }
      brand() {
        return new Sj({
          typeName: mj.ZodBranded,
          type: this,
          ...ct(this._def)
        })
      } catch (tt) {
        const jt = "function" === typeof tt ? tt : () => tt;
        return new Nj({
          ...ct(this._def),
          innerType: this,
          catchValue: jt,
          typeName: mj.ZodCatch
        })
      }
      describe(tt) {
        return new(0, this.constructor)({
          ...this._def,
          description: tt
        })
      }
      pipe(tt) {
        return Mj.create(this, tt)
      }
      readonly() {
        return Hj.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const mt = /^c[^\s-]{8,}$/i,
      et = /^[a-z][a-z0-9]*$/,
      Ut = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      Gt = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      xt = /^(?!\.)(?!.*\.\.)([A-Z0-9_+-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let ht;
    const Zt = /^(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))$/,
      Pt = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/;
    class ut extends st {
      _parse(tt) {
        this._def.coerce && (tt.data = String(tt.data));
        if (this._getType(tt) !== Jt.string) {
          const jt = this._getOrReturnCtx(tt);
          return it(jt, {
            code: pt.invalid_type,
            expected: Jt.string,
            received: jt.parsedType
          }), zt
        }
        const jt = new Rt;
        let bt;
        for (const Qt of this._def.checks)
          if ("min" === Qt.kind) tt.data.length < Qt.value && (bt = this._getOrReturnCtx(tt, bt), it(bt, {
            code: pt.too_small,
            minimum: Qt.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: Qt.message
          }), jt.xI());
          else if ("max" === Qt.kind) tt.data.length > Qt.value && (bt = this._getOrReturnCtx(tt, bt), it(bt, {
          code: pt.too_big,
          maximum: Qt.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: Qt.message
        }), jt.xI());
        else if ("length" === Qt.kind) {
          const dt = tt.data.length > Qt.value,
            qt = tt.data.length < Qt.value;
          (dt || qt) && (bt = this._getOrReturnCtx(tt, bt), dt ? it(bt, {
            code: pt.too_big,
            maximum: Qt.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: Qt.message
          }) : qt && it(bt, {
            code: pt.too_small,
            minimum: Qt.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: Qt.message
          }), jt.xI())
        } else if ("email" === Qt.kind) xt.test(tt.data) || (bt = this._getOrReturnCtx(tt, bt), it(bt, {
          validation: "email",
          code: pt.invalid_string,
          message: Qt.message
        }), jt.xI());
        else if ("emoji" === Qt.kind) ht || (ht = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), ht.test(tt.data) || (bt = this._getOrReturnCtx(tt, bt), it(bt, {
          validation: "emoji",
          code: pt.invalid_string,
          message: Qt.message
        }), jt.xI());
        else if ("uuid" === Qt.kind) Gt.test(tt.data) || (bt = this._getOrReturnCtx(tt, bt), it(bt, {
          validation: "uuid",
          code: pt.invalid_string,
          message: Qt.message
        }), jt.xI());
        else if ("cuid" === Qt.kind) mt.test(tt.data) || (bt = this._getOrReturnCtx(tt, bt), it(bt, {
          validation: "cuid",
          code: pt.invalid_string,
          message: Qt.message
        }), jt.xI());
        else if ("cuid2" === Qt.kind) et.test(tt.data) || (bt = this._getOrReturnCtx(tt, bt), it(bt, {
          validation: "cuid2",
          code: pt.invalid_string,
          message: Qt.message
        }), jt.xI());
        else if ("ulid" === Qt.kind) Ut.test(tt.data) || (bt = this._getOrReturnCtx(tt, bt), it(bt, {
          validation: "ulid",
          code: pt.invalid_string,
          message: Qt.message
        }), jt.xI());
        else if ("url" === Qt.kind) try {
          new URL(tt.data)
        } catch (Wt) {
          bt = this._getOrReturnCtx(tt, bt), it(bt, {
            validation: "url",
            code: pt.invalid_string,
            message: Qt.message
          }), jt.xI()
        } else if ("regex" === Qt.kind) {
          Qt.regex.lastIndex = 0;
          Qt.regex.test(tt.data) || (bt = this._getOrReturnCtx(tt, bt), it(bt, {
            validation: "regex",
            code: pt.invalid_string,
            message: Qt.message
          }), jt.xI())
        } else if ("trim" === Qt.kind) tt.data = tt.data.trim();
        else if ("includes" === Qt.kind) tt.data.includes(Qt.value, Qt.position) || (bt = this._getOrReturnCtx(tt, bt), it(bt, {
          code: pt.invalid_string,
          validation: {
            includes: Qt.value,
            position: Qt.position
          },
          message: Qt.message
        }), jt.xI());
        else if ("toLowerCase" === Qt.kind) tt.data = tt.data.toLowerCase();
        else if ("toUpperCase" === Qt.kind) tt.data = tt.data.toUpperCase();
        else if ("startsWith" === Qt.kind) tt.data.startsWith(Qt.value) || (bt = this._getOrReturnCtx(tt, bt), it(bt, {
          code: pt.invalid_string,
          validation: {
            startsWith: Qt.value
          },
          message: Qt.message
        }), jt.xI());
        else if ("endsWith" === Qt.kind) tt.data.endsWith(Qt.value) || (bt = this._getOrReturnCtx(tt, bt), it(bt, {
          code: pt.invalid_string,
          validation: {
            endsWith: Qt.value
          },
          message: Qt.message
        }), jt.xI());
        else if ("datetime" === Qt.kind) {
          ((Kt = Qt).precision ? Kt.offset ? new RegExp(`^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{${Kt.precision}}(([+-]\\d{2}(:?\\d{2})?)|Z)$`) : new RegExp(`^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{${Kt.precision}}Z$`) : 0 === Kt.precision ? Kt.offset ? new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(([+-]\\d{2}(:?\\d{2})?)|Z)$") : new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}Z$") : Kt.offset ? new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?(([+-]\\d{2}(:?\\d{2})?)|Z)$") : new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$")).test(tt.data) || (bt = this._getOrReturnCtx(tt, bt), it(bt, {
            code: pt.invalid_string,
            validation: "datetime",
            message: Qt.message
          }), jt.xI())
        } else "ip" === Qt.kind ? (dt = tt.data, ("v4" !== (qt = Qt.version) && qt || !Zt.test(dt)) && ("v6" !== qt && qt || !Pt.test(dt)) && (bt = this._getOrReturnCtx(tt, bt), it(bt, {
          validation: "ip",
          code: pt.invalid_string,
          message: Qt.message
        }), jt.xI())) : Dt.assertNever(Qt);
        var dt, qt, Kt;
        return {
          status: jt.value,
          value: tt.data
        }
      }
      _regex(tt, jt, bt) {
        return this.refinement((jt => tt.test(jt)), {
          validation: jt,
          code: pt.invalid_string,
          ...St.errToObj(bt)
        })
      }
      _addCheck(tt) {
        return new ut({
          ...this._def,
          checks: [...this._def.checks, tt]
        })
      }
      email(tt) {
        return this._addCheck({
          kind: "email",
          ...St.errToObj(tt)
        })
      }
      url(tt) {
        return this._addCheck({
          kind: "url",
          ...St.errToObj(tt)
        })
      }
      emoji(tt) {
        return this._addCheck({
          kind: "emoji",
          ...St.errToObj(tt)
        })
      }
      uuid(tt) {
        return this._addCheck({
          kind: "uuid",
          ...St.errToObj(tt)
        })
      }
      cuid(tt) {
        return this._addCheck({
          kind: "cuid",
          ...St.errToObj(tt)
        })
      }
      cuid2(tt) {
        return this._addCheck({
          kind: "cuid2",
          ...St.errToObj(tt)
        })
      }
      ulid(tt) {
        return this._addCheck({
          kind: "ulid",
          ...St.errToObj(tt)
        })
      }
      ip(tt) {
        return this._addCheck({
          kind: "ip",
          ...St.errToObj(tt)
        })
      }
      datetime(tt) {
        var jt;
        return "string" === typeof tt ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          message: tt
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === tt || void 0 === tt ? void 0 : tt.precision) ? null : null === tt || void 0 === tt ? void 0 : tt.precision,
          offset: null !== (jt = null === tt || void 0 === tt ? void 0 : tt.offset) && void 0 !== jt && jt,
          ...St.errToObj(null === tt || void 0 === tt ? void 0 : tt.message)
        })
      }
      regex(tt, jt) {
        return this._addCheck({
          kind: "regex",
          regex: tt,
          ...St.errToObj(jt)
        })
      }
      includes(tt, jt) {
        return this._addCheck({
          kind: "includes",
          value: tt,
          position: null === jt || void 0 === jt ? void 0 : jt.position,
          ...St.errToObj(null === jt || void 0 === jt ? void 0 : jt.message)
        })
      }
      startsWith(tt, jt) {
        return this._addCheck({
          kind: "startsWith",
          value: tt,
          ...St.errToObj(jt)
        })
      }
      endsWith(tt, jt) {
        return this._addCheck({
          kind: "endsWith",
          value: tt,
          ...St.errToObj(jt)
        })
      }
      min(tt, jt) {
        return this._addCheck({
          kind: "min",
          value: tt,
          ...St.errToObj(jt)
        })
      }
      max(tt, jt) {
        return this._addCheck({
          kind: "max",
          value: tt,
          ...St.errToObj(jt)
        })
      }
      length(tt, jt) {
        return this._addCheck({
          kind: "length",
          value: tt,
          ...St.errToObj(jt)
        })
      }
      nonempty(tt) {
        return this.min(1, St.errToObj(tt))
      }
      trim() {
        return new ut({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new ut({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new ut({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((tt => "datetime" === tt.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((tt => "email" === tt.kind))
      }
      get isURL() {
        return !!this._def.checks.find((tt => "url" === tt.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((tt => "emoji" === tt.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((tt => "uuid" === tt.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((tt => "cuid" === tt.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((tt => "cuid2" === tt.kind))
      }
      get isULID() {
        return !!this._def.checks.find((tt => "ulid" === tt.kind))
      }
      get isIP() {
        return !!this._def.checks.find((tt => "ip" === tt.kind))
      }
      get minLength() {
        let tt = null;
        for (const jt of this._def.checks) "min" === jt.kind && (null === tt || jt.value > tt) && (tt = jt.value);
        return tt
      }
      get maxLength() {
        let tt = null;
        for (const jt of this._def.checks) "max" === jt.kind && (null === tt || jt.value < tt) && (tt = jt.value);
        return tt
      }
    }

    function gt(tt, jt) {
      const bt = (tt.toString().split(".")[1] || "").length,
        dt = (jt.toString().split(".")[1] || "").length,
        qt = bt > dt ? bt : dt;
      return parseInt(tt.toFixed(qt).replace(".", "")) % parseInt(jt.toFixed(qt).replace(".", "")) / Math.pow(10, qt)
    }
    ut.create = tt => {
      var jt;
      return new ut({
        checks: [],
        typeName: mj.ZodString,
        coerce: null !== (jt = null === tt || void 0 === tt ? void 0 : tt.coerce) && void 0 !== jt && jt,
        ...ct(tt)
      })
    };
    class Xt extends st {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(tt) {
        this._def.coerce && (tt.data = Number(tt.data));
        if (this._getType(tt) !== Jt.number) {
          const jt = this._getOrReturnCtx(tt);
          return it(jt, {
            code: pt.invalid_type,
            expected: Jt.number,
            received: jt.parsedType
          }), zt
        }
        let jt;
        const bt = new Rt;
        for (const dt of this._def.checks)
          if ("int" === dt.kind) Dt.isInteger(tt.data) || (jt = this._getOrReturnCtx(tt, jt), it(jt, {
            code: pt.invalid_type,
            expected: "integer",
            received: "float",
            message: dt.message
          }), bt.xI());
          else if ("min" === dt.kind) {
          (dt.inclusive ? tt.data < dt.value : tt.data <= dt.value) && (jt = this._getOrReturnCtx(tt, jt), it(jt, {
            code: pt.too_small,
            minimum: dt.value,
            type: "number",
            inclusive: dt.inclusive,
            exact: !1,
            message: dt.message
          }), bt.xI())
        } else if ("max" === dt.kind) {
          (dt.inclusive ? tt.data > dt.value : tt.data >= dt.value) && (jt = this._getOrReturnCtx(tt, jt), it(jt, {
            code: pt.too_big,
            maximum: dt.value,
            type: "number",
            inclusive: dt.inclusive,
            exact: !1,
            message: dt.message
          }), bt.xI())
        } else "multipleOf" === dt.kind ? 0 !== gt(tt.data, dt.value) && (jt = this._getOrReturnCtx(tt, jt), it(jt, {
          code: pt.not_multiple_of,
          multipleOf: dt.value,
          message: dt.message
        }), bt.xI()) : "finite" === dt.kind ? Number.isFinite(tt.data) || (jt = this._getOrReturnCtx(tt, jt), it(jt, {
          code: pt.not_finite,
          message: dt.message
        }), bt.xI()) : Dt.assertNever(dt);
        return {
          status: bt.value,
          value: tt.data
        }
      }
      gte(tt, jt) {
        return this.setLimit("min", tt, !0, St.toString(jt))
      }
      gt(tt, jt) {
        return this.setLimit("min", tt, !1, St.toString(jt))
      }
      lte(tt, jt) {
        return this.setLimit("max", tt, !0, St.toString(jt))
      }
      lt(tt, jt) {
        return this.setLimit("max", tt, !1, St.toString(jt))
      }
      setLimit(tt, jt, bt, dt) {
        return new Xt({
          ...this._def,
          checks: [...this._def.checks, {
            kind: tt,
            value: jt,
            inclusive: bt,
            message: St.toString(dt)
          }]
        })
      }
      _addCheck(tt) {
        return new Xt({
          ...this._def,
          checks: [...this._def.checks, tt]
        })
      }
      int(tt) {
        return this._addCheck({
          kind: "int",
          message: St.toString(tt)
        })
      }
      positive(tt) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: St.toString(tt)
        })
      }
      negative(tt) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: St.toString(tt)
        })
      }
      nonpositive(tt) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: St.toString(tt)
        })
      }
      nonnegative(tt) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: St.toString(tt)
        })
      }
      multipleOf(tt, jt) {
        return this._addCheck({
          kind: "multipleOf",
          value: tt,
          message: St.toString(jt)
        })
      }
      finite(tt) {
        return this._addCheck({
          kind: "finite",
          message: St.toString(tt)
        })
      }
      safe(tt) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: St.toString(tt)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: St.toString(tt)
        })
      }
      get minValue() {
        let tt = null;
        for (const jt of this._def.checks) "min" === jt.kind && (null === tt || jt.value > tt) && (tt = jt.value);
        return tt
      }
      get maxValue() {
        let tt = null;
        for (const jt of this._def.checks) "max" === jt.kind && (null === tt || jt.value < tt) && (tt = jt.value);
        return tt
      }
      get isInt() {
        return !!this._def.checks.find((tt => "int" === tt.kind || "multipleOf" === tt.kind && Dt.isInteger(tt.value)))
      }
      get isFinite() {
        let tt = null,
          jt = null;
        for (const bt of this._def.checks) {
          if ("finite" === bt.kind || "int" === bt.kind || "multipleOf" === bt.kind) return !0;
          "min" === bt.kind ? (null === jt || bt.value > jt) && (jt = bt.value) : "max" === bt.kind && (null === tt || bt.value < tt) && (tt = bt.value)
        }
        return Number.isFinite(jt) && Number.isFinite(tt)
      }
    }
    Xt.create = tt => new Xt({
      checks: [],
      typeName: mj.ZodNumber,
      coerce: (null === tt || void 0 === tt ? void 0 : tt.coerce) || !1,
      ...ct(tt)
    });
    class Et extends st {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(tt) {
        this._def.coerce && (tt.data = BigInt(tt.data));
        if (this._getType(tt) !== Jt.bigint) {
          const jt = this._getOrReturnCtx(tt);
          return it(jt, {
            code: pt.invalid_type,
            expected: Jt.bigint,
            received: jt.parsedType
          }), zt
        }
        let jt;
        const bt = new Rt;
        for (const dt of this._def.checks)
          if ("min" === dt.kind) {
            (dt.inclusive ? tt.data < dt.value : tt.data <= dt.value) && (jt = this._getOrReturnCtx(tt, jt), it(jt, {
              code: pt.too_small,
              type: "bigint",
              minimum: dt.value,
              inclusive: dt.inclusive,
              message: dt.message
            }), bt.xI())
          } else if ("max" === dt.kind) {
          (dt.inclusive ? tt.data > dt.value : tt.data >= dt.value) && (jt = this._getOrReturnCtx(tt, jt), it(jt, {
            code: pt.too_big,
            type: "bigint",
            maximum: dt.value,
            inclusive: dt.inclusive,
            message: dt.message
          }), bt.xI())
        } else "multipleOf" === dt.kind ? tt.data % dt.value !== BigInt(0) && (jt = this._getOrReturnCtx(tt, jt), it(jt, {
          code: pt.not_multiple_of,
          multipleOf: dt.value,
          message: dt.message
        }), bt.xI()) : Dt.assertNever(dt);
        return {
          status: bt.value,
          value: tt.data
        }
      }
      gte(tt, jt) {
        return this.setLimit("min", tt, !0, St.toString(jt))
      }
      gt(tt, jt) {
        return this.setLimit("min", tt, !1, St.toString(jt))
      }
      lte(tt, jt) {
        return this.setLimit("max", tt, !0, St.toString(jt))
      }
      lt(tt, jt) {
        return this.setLimit("max", tt, !1, St.toString(jt))
      }
      setLimit(tt, jt, bt, dt) {
        return new Et({
          ...this._def,
          checks: [...this._def.checks, {
            kind: tt,
            value: jt,
            inclusive: bt,
            message: St.toString(dt)
          }]
        })
      }
      _addCheck(tt) {
        return new Et({
          ...this._def,
          checks: [...this._def.checks, tt]
        })
      }
      positive(tt) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: St.toString(tt)
        })
      }
      negative(tt) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: St.toString(tt)
        })
      }
      nonpositive(tt) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: St.toString(tt)
        })
      }
      nonnegative(tt) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: St.toString(tt)
        })
      }
      multipleOf(tt, jt) {
        return this._addCheck({
          kind: "multipleOf",
          value: tt,
          message: St.toString(jt)
        })
      }
      get minValue() {
        let tt = null;
        for (const jt of this._def.checks) "min" === jt.kind && (null === tt || jt.value > tt) && (tt = jt.value);
        return tt
      }
      get maxValue() {
        let tt = null;
        for (const jt of this._def.checks) "max" === jt.kind && (null === tt || jt.value < tt) && (tt = jt.value);
        return tt
      }
    }
    Et.create = tt => {
      var jt;
      return new Et({
        checks: [],
        typeName: mj.ZodBigInt,
        coerce: null !== (jt = null === tt || void 0 === tt ? void 0 : tt.coerce) && void 0 !== jt && jt,
        ...ct(tt)
      })
    };
    class Ft extends st {
      _parse(tt) {
        this._def.coerce && (tt.data = Boolean(tt.data));
        if (this._getType(tt) !== Jt.boolean) {
          const jt = this._getOrReturnCtx(tt);
          return it(jt, {
            code: pt.invalid_type,
            expected: Jt.boolean,
            received: jt.parsedType
          }), zt
        }
        return Bt(tt.data)
      }
    }
    Ft.create = tt => new Ft({
      typeName: mj.ZodBoolean,
      coerce: (null === tt || void 0 === tt ? void 0 : tt.coerce) || !1,
      ...ct(tt)
    });
    class yt extends st {
      _parse(tt) {
        this._def.coerce && (tt.data = new Date(tt.data));
        if (this._getType(tt) !== Jt.date) {
          const jt = this._getOrReturnCtx(tt);
          return it(jt, {
            code: pt.invalid_type,
            expected: Jt.date,
            received: jt.parsedType
          }), zt
        }
        if (isNaN(tt.data.getTime())) {
          return it(this._getOrReturnCtx(tt), {
            code: pt.invalid_date
          }), zt
        }
        const jt = new Rt;
        let bt;
        for (const dt of this._def.checks) "min" === dt.kind ? tt.data.getTime() < dt.value && (bt = this._getOrReturnCtx(tt, bt), it(bt, {
          code: pt.too_small,
          message: dt.message,
          inclusive: !0,
          exact: !1,
          minimum: dt.value,
          type: "date"
        }), jt.xI()) : "max" === dt.kind ? tt.data.getTime() > dt.value && (bt = this._getOrReturnCtx(tt, bt), it(bt, {
          code: pt.too_big,
          message: dt.message,
          inclusive: !0,
          exact: !1,
          maximum: dt.value,
          type: "date"
        }), jt.xI()) : Dt.assertNever(dt);
        return {
          status: jt.value,
          value: new Date(tt.data.getTime())
        }
      }
      _addCheck(tt) {
        return new yt({
          ...this._def,
          checks: [...this._def.checks, tt]
        })
      }
      min(tt, jt) {
        return this._addCheck({
          kind: "min",
          value: tt.getTime(),
          message: St.toString(jt)
        })
      }
      max(tt, jt) {
        return this._addCheck({
          kind: "max",
          value: tt.getTime(),
          message: St.toString(jt)
        })
      }
      get minDate() {
        let tt = null;
        for (const jt of this._def.checks) "min" === jt.kind && (null === tt || jt.value > tt) && (tt = jt.value);
        return null != tt ? new Date(tt) : null
      }
      get maxDate() {
        let tt = null;
        for (const jt of this._def.checks) "max" === jt.kind && (null === tt || jt.value < tt) && (tt = jt.value);
        return null != tt ? new Date(tt) : null
      }
    }
    yt.create = tt => new yt({
      checks: [],
      coerce: (null === tt || void 0 === tt ? void 0 : tt.coerce) || !1,
      typeName: mj.ZodDate,
      ...ct(tt)
    });
    class Lt extends st {
      _parse(tt) {
        if (this._getType(tt) !== Jt.symbol) {
          const jt = this._getOrReturnCtx(tt);
          return it(jt, {
            code: pt.invalid_type,
            expected: Jt.symbol,
            received: jt.parsedType
          }), zt
        }
        return Bt(tt.data)
      }
    }
    Lt.create = tt => new Lt({
      typeName: mj.ZodSymbol,
      ...ct(tt)
    });
    class kt extends st {
      _parse(tt) {
        if (this._getType(tt) !== Jt.undefined) {
          const jt = this._getOrReturnCtx(tt);
          return it(jt, {
            code: pt.invalid_type,
            expected: Jt.undefined,
            received: jt.parsedType
          }), zt
        }
        return Bt(tt.data)
      }
    }
    kt.create = tt => new kt({
      typeName: mj.ZodUndefined,
      ...ct(tt)
    });
    class ft extends st {
      _parse(tt) {
        if (this._getType(tt) !== Jt.null) {
          const jt = this._getOrReturnCtx(tt);
          return it(jt, {
            code: pt.invalid_type,
            expected: Jt.null,
            received: jt.parsedType
          }), zt
        }
        return Bt(tt.data)
      }
    }
    ft.create = tt => new ft({
      typeName: mj.ZodNull,
      ...ct(tt)
    });
    class wt extends st {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(tt) {
        return Bt(tt.data)
      }
    }
    wt.create = tt => new wt({
      typeName: mj.ZodAny,
      ...ct(tt)
    });
    class At extends st {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(tt) {
        return Bt(tt.data)
      }
    }
    At.create = tt => new At({
      typeName: mj.ZodUnknown,
      ...ct(tt)
    });
    class tj extends st {
      _parse(tt) {
        const jt = this._getOrReturnCtx(tt);
        return it(jt, {
          code: pt.invalid_type,
          expected: Jt.never,
          received: jt.parsedType
        }), zt
      }
    }
    tj.create = tt => new tj({
      typeName: mj.ZodNever,
      ...ct(tt)
    });
    class jj extends st {
      _parse(tt) {
        if (this._getType(tt) !== Jt.undefined) {
          const jt = this._getOrReturnCtx(tt);
          return it(jt, {
            code: pt.invalid_type,
            expected: Jt.void,
            received: jt.parsedType
          }), zt
        }
        return Bt(tt.data)
      }
    }
    jj.create = tt => new jj({
      typeName: mj.ZodVoid,
      ...ct(tt)
    });
    class bj extends st {
      _parse(tt) {
        const {
          ctx: jt,
          status: bt
        } = this._processInputParams(tt), dt = this._def;
        if (jt.parsedType !== Jt.array) return it(jt, {
          code: pt.invalid_type,
          expected: Jt.array,
          received: jt.parsedType
        }), zt;
        if (null !== dt.exactLength) {
          const tt = jt.data.length > dt.exactLength.value,
            qt = jt.data.length < dt.exactLength.value;
          (tt || qt) && (it(jt, {
            code: tt ? pt.too_big : pt.too_small,
            minimum: qt ? dt.exactLength.value : void 0,
            maximum: tt ? dt.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: dt.exactLength.message
          }), bt.xI())
        }
        if (null !== dt.minLength && jt.data.length < dt.minLength.value && (it(jt, {
            code: pt.too_small,
            minimum: dt.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: dt.minLength.message
          }), bt.xI()), null !== dt.maxLength && jt.data.length > dt.maxLength.value && (it(jt, {
            code: pt.too_big,
            maximum: dt.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: dt.maxLength.message
          }), bt.xI()), jt.common.async) return Promise.all([...jt.data].map(((tt, bt) => dt.type._parseAsync(new Mt(jt, tt, jt.path, bt))))).then((tt => Rt.mergeArray(bt, tt)));
        const qt = [...jt.data].map(((tt, bt) => dt.type._parseSync(new Mt(jt, tt, jt.path, bt))));
        return Rt.mergeArray(bt, qt)
      }
      get element() {
        return this._def.type
      }
      min(tt, jt) {
        return new bj({
          ...this._def,
          minLength: {
            value: tt,
            message: St.toString(jt)
          }
        })
      }
      max(tt, jt) {
        return new bj({
          ...this._def,
          maxLength: {
            value: tt,
            message: St.toString(jt)
          }
        })
      }
      length(tt, jt) {
        return new bj({
          ...this._def,
          exactLength: {
            value: tt,
            message: St.toString(jt)
          }
        })
      }
      nonempty(tt) {
        return this.min(1, tt)
      }
    }

    function dj(tt) {
      if (tt instanceof qj) {
        const jt = {};
        for (const bt in tt.shape) {
          const dt = tt.shape[bt];
          jt[bt] = lj.create(dj(dt))
        }
        return new qj({
          ...tt._def,
          shape: () => jt
        })
      }
      return tt instanceof bj ? new bj({
        ...tt._def,
        type: dj(tt.element)
      }) : tt instanceof lj ? lj.create(dj(tt.unwrap())) : tt instanceof Bj ? Bj.create(dj(tt.unwrap())) : tt instanceof Cj ? Cj.create(tt.items.map((tt => dj(tt)))) : tt
    }
    bj.create = (tt, jt) => new bj({
      type: tt,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: mj.ZodArray,
      ...ct(jt)
    });
    class qj extends st {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const tt = this._def.shape(),
          jt = Dt.objectKeys(tt);
        return this._cached = {
          shape: tt,
          keys: jt
        }
      }
      _parse(tt) {
        if (this._getType(tt) !== Jt.object) {
          const jt = this._getOrReturnCtx(tt);
          return it(jt, {
            code: pt.invalid_type,
            expected: Jt.object,
            received: jt.parsedType
          }), zt
        }
        const {
          status: jt,
          ctx: bt
        } = this._processInputParams(tt), {
          shape: dt,
          keys: qt
        } = this._getCached(), Kt = [];
        if (!(this._def.catchall instanceof tj && "strip" === this._def.unknownKeys))
          for (const Dt in bt.data) qt.includes(Dt) || Kt.push(Dt);
        const Wt = [];
        for (const Dt of qt) {
          const tt = dt[Dt],
            jt = bt.data[Dt];
          Wt.push({
            key: {
              status: "valid",
              value: Dt
            },
            value: tt._parse(new Mt(bt, jt, bt.path, Dt)),
            alwaysSet: Dt in bt.data
          })
        }
        if (this._def.catchall instanceof tj) {
          const tt = this._def.unknownKeys;
          if ("passthrough" === tt)
            for (const jt of Kt) Wt.push({
              key: {
                status: "valid",
                value: jt
              },
              value: {
                status: "valid",
                value: bt.data[jt]
              }
            });
          else if ("strict" === tt) Kt.length > 0 && (it(bt, {
            code: pt.unrecognized_keys,
            keys: Kt
          }), jt.xI());
          else if ("strip" !== tt) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const tt = this._def.catchall;
          for (const jt of Kt) {
            const dt = bt.data[jt];
            Wt.push({
              key: {
                status: "valid",
                value: jt
              },
              value: tt._parse(new Mt(bt, dt, bt.path, jt)),
              alwaysSet: jt in bt.data
            })
          }
        }
        return bt.common.async ? Promise.resolve().then((async () => {
          const tt = [];
          for (const jt of Wt) {
            const bt = await jt.key;
            tt.push({
              key: bt,
              value: await jt.value,
              alwaysSet: jt.alwaysSet
            })
          }
          return tt
        })).then((tt => Rt.mergeObjectSync(jt, tt))) : Rt.mergeObjectSync(jt, Wt)
      }
      get shape() {
        return this._def.shape()
      }
      strict(tt) {
        return St.errToObj, new qj({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== tt ? {
            errorMap: (jt, bt) => {
              var dt, qt, Kt, Wt;
              const Dt = null !== (Kt = null === (qt = (dt = this._def).errorMap) || void 0 === qt ? void 0 : qt.call(dt, jt, bt).message) && void 0 !== Kt ? Kt : bt.defaultError;
              return "unrecognized_keys" === jt.code ? {
                message: null !== (Wt = St.errToObj(tt).message) && void 0 !== Wt ? Wt : Dt
              } : {
                message: Dt
              }
            }
          } : {}
        })
      }
      strip() {
        return new qj({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new qj({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(tt) {
        return new qj({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...tt
          })
        })
      }
      merge(tt) {
        return new qj({
          unknownKeys: tt._def.unknownKeys,
          catchall: tt._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...tt._def.shape()
          }),
          typeName: mj.ZodObject
        })
      }
      setKey(tt, jt) {
        return this.augment({
          [tt]: jt
        })
      }
      catchall(tt) {
        return new qj({
          ...this._def,
          catchall: tt
        })
      }
      ap(tt) {
        const jt = {};
        return Dt.objectKeys(tt).forEach((bt => {
          tt[bt] && this.shape[bt] && (jt[bt] = this.shape[bt])
        })), new qj({
          ...this._def,
          shape: () => jt
        })
      }
      omit(tt) {
        const jt = {};
        return Dt.objectKeys(this.shape).forEach((bt => {
          tt[bt] || (jt[bt] = this.shape[bt])
        })), new qj({
          ...this._def,
          shape: () => jt
        })
      }
      deepPartial() {
        return dj(this)
      }
      partial(tt) {
        const jt = {};
        return Dt.objectKeys(this.shape).forEach((bt => {
          const dt = this.shape[bt];
          tt && !tt[bt] ? jt[bt] = dt : jt[bt] = dt.optional()
        })), new qj({
          ...this._def,
          shape: () => jt
        })
      }
      required(tt) {
        const jt = {};
        return Dt.objectKeys(this.shape).forEach((bt => {
          if (tt && !tt[bt]) jt[bt] = this.shape[bt];
          else {
            let tt = this.shape[bt];
            for (; tt instanceof lj;) tt = tt._def.innerType;
            jt[bt] = tt
          }
        })), new qj({
          ...this._def,
          shape: () => jt
        })
      }
      keyof() {
        return oj(Dt.objectKeys(this.shape))
      }
    }
    qj.create = (tt, jt) => new qj({
      shape: () => tt,
      unknownKeys: "strip",
      catchall: tj.create(),
      typeName: mj.ZodObject,
      ...ct(jt)
    }), qj.strictCreate = (tt, jt) => new qj({
      shape: () => tt,
      unknownKeys: "strict",
      catchall: tj.create(),
      typeName: mj.ZodObject,
      ...ct(jt)
    }), qj.lazycreate = (tt, jt) => new qj({
      shape: tt,
      unknownKeys: "strip",
      catchall: tj.create(),
      typeName: mj.ZodObject,
      ...ct(jt)
    });
    class Kj extends st {
      _parse(tt) {
        const {
          ctx: jt
        } = this._processInputParams(tt), bt = this._def.options;
        if (jt.common.async) return Promise.all(bt.map((async tt => {
          const bt = {
            ...jt,
            common: {
              ...jt.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await tt._parseAsync({
              data: jt.data,
              path: jt.path,
              parent: bt
            }),
            ctx: bt
          }
        }))).then((function(tt) {
          for (const jt of tt)
            if ("valid" === jt.result.status) return jt.result;
          for (const dt of tt)
            if ("xI" === dt.result.status) return jt.common.issues.push(...dt.ctx.common.issues), dt.result;
          const bt = tt.map((tt => new It(tt.ctx.common.issues)));
          return it(jt, {
            code: pt.invalid_union,
            unionErrors: bt
          }), zt
        }));
        {
          let tt;
          const dt = [];
          for (const Kt of bt) {
            const bt = {
                ...jt,
                common: {
                  ...jt.common,
                  issues: []
                },
                parent: null
              },
              qt = Kt._parseSync({
                data: jt.data,
                path: jt.path,
                parent: bt
              });
            if ("valid" === qt.status) return qt;
            "xI" !== qt.status || tt || (tt = {
              result: qt,
              ctx: bt
            }), bt.common.issues.length && dt.push(bt.common.issues)
          }
          if (tt) return jt.common.issues.push(...tt.ctx.common.issues), tt.result;
          const qt = dt.map((tt => new It(tt)));
          return it(jt, {
            code: pt.invalid_union,
            unionErrors: qt
          }), zt
        }
      }
      get options() {
        return this._def.options
      }
    }
    Kj.create = (tt, jt) => new Kj({
      options: tt,
      typeName: mj.ZodUnion,
      ...ct(jt)
    });
    const Wj = tt => tt instanceof Tj ? Wj(tt.schema) : tt instanceof zj ? Wj(tt.innerType()) : tt instanceof nj ? [tt.value] : tt instanceof rj ? tt.options : tt instanceof ij ? Object.keys(tt.enum) : tt instanceof Yj ? Wj(tt._def.innerType) : tt instanceof kt ? [void 0] : tt instanceof ft ? [null] : null;
    class Dj extends st {
      _parse(tt) {
        const {
          ctx: jt
        } = this._processInputParams(tt);
        if (jt.parsedType !== Jt.object) return it(jt, {
          code: pt.invalid_type,
          expected: Jt.object,
          received: jt.parsedType
        }), zt;
        const bt = this.discriminator,
          dt = jt.data[bt],
          qt = this.optionsMap.get(dt);
        return qt ? jt.common.async ? qt._parseAsync({
          data: jt.data,
          path: jt.path,
          parent: jt
        }) : qt._parseSync({
          data: jt.data,
          path: jt.path,
          parent: jt
        }) : (it(jt, {
          code: pt.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [bt]
        }), zt)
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
      static create(tt, jt, bt) {
        const dt = new Map;
        for (const qt of jt) {
          const jt = Wj(qt.shape[tt]);
          if (!jt) throw new Error(`A discriminator value for key \`${tt}\` could not be extracted from all schema options`);
          for (const bt of jt) {
            if (dt.has(bt)) throw new Error(`Discriminator property ${String(tt)} has duplicate value ${String(bt)}`);
            dt.set(bt, qt)
          }
        }
        return new Dj({
          typeName: mj.ZodDiscriminatedUnion,
          discriminator: tt,
          options: jt,
          optionsMap: dt,
          ...ct(bt)
        })
      }
    }

    function aj(tt, jt) {
      const bt = Vt(tt),
        dt = Vt(jt);
      if (tt === jt) return {
        valid: !0,
        data: tt
      };
      if (bt === Jt.object && dt === Jt.object) {
        const bt = Dt.objectKeys(jt),
          dt = Dt.objectKeys(tt).filter((tt => -1 !== bt.indexOf(tt))),
          qt = {
            ...tt,
            ...jt
          };
        for (const Kt of dt) {
          const bt = aj(tt[Kt], jt[Kt]);
          if (!bt.valid) return {
            valid: !1
          };
          qt[Kt] = bt.data
        }
        return {
          valid: !0,
          data: qt
        }
      }
      if (bt === Jt.array && dt === Jt.array) {
        if (tt.length !== jt.length) return {
          valid: !1
        };
        const bt = [];
        for (let dt = 0; dt < tt.length; dt++) {
          const qt = aj(tt[dt], jt[dt]);
          if (!qt.valid) return {
            valid: !1
          };
          bt.push(qt.data)
        }
        return {
          valid: !0,
          data: bt
        }
      }
      return bt === Jt.date && dt === Jt.date && +tt === +jt ? {
        valid: !0,
        data: tt
      } : {
        valid: !1
      }
    }
    class Qj extends st {
      _parse(tt) {
        const {
          status: jt,
          ctx: bt
        } = this._processInputParams(tt), dt = (tt, dt) => {
          if (Yt(tt) || Yt(dt)) return zt;
          const qt = aj(tt.value, dt.value);
          return qt.valid ? ((Nt(tt) || Nt(dt)) && jt.xI(), {
            status: jt.value,
            value: qt.data
          }) : (it(bt, {
            code: pt.invalid_intersection_types
          }), zt)
        };
        return bt.common.async ? Promise.all([this._def.left._parseAsync({
          data: bt.data,
          path: bt.path,
          parent: bt
        }), this._def.right._parseAsync({
          data: bt.data,
          path: bt.path,
          parent: bt
        })]).then((tt => {
          let [jt, bt] = tt;
          return dt(jt, bt)
        })) : dt(this._def.left._parseSync({
          data: bt.data,
          path: bt.path,
          parent: bt
        }), this._def.right._parseSync({
          data: bt.data,
          path: bt.path,
          parent: bt
        }))
      }
    }
    Qj.create = (tt, jt, bt) => new Qj({
      left: tt,
      right: jt,
      typeName: mj.ZodIntersection,
      ...ct(bt)
    });
    class Cj extends st {
      _parse(tt) {
        const {
          status: jt,
          ctx: bt
        } = this._processInputParams(tt);
        if (bt.parsedType !== Jt.array) return it(bt, {
          code: pt.invalid_type,
          expected: Jt.array,
          received: bt.parsedType
        }), zt;
        if (bt.data.length < this._def.items.length) return it(bt, {
          code: pt.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), zt;
        !this._def.rest && bt.data.length > this._def.items.length && (it(bt, {
          code: pt.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), jt.xI());
        const dt = [...bt.data].map(((tt, jt) => {
          const dt = this._def.items[jt] || this._def.rest;
          return dt ? dt._parse(new Mt(bt, tt, bt.path, jt)) : null
        })).filter((tt => !!tt));
        return bt.common.async ? Promise.all(dt).then((tt => Rt.mergeArray(jt, tt))) : Rt.mergeArray(jt, dt)
      }
      get items() {
        return this._def.items
      }
      rest(tt) {
        return new Cj({
          ...this._def,
          rest: tt
        })
      }
    }
    Cj.create = (tt, jt) => {
      if (!Array.isArray(tt)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new Cj({
        items: tt,
        typeName: mj.ZodTuple,
        rest: null,
        ...ct(jt)
      })
    };
    class Jj extends st {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(tt) {
        const {
          status: jt,
          ctx: bt
        } = this._processInputParams(tt);
        if (bt.parsedType !== Jt.object) return it(bt, {
          code: pt.invalid_type,
          expected: Jt.object,
          received: bt.parsedType
        }), zt;
        const dt = [],
          qt = this._def.keyType,
          Kt = this._def.valueType;
        for (const Wt in bt.data) dt.push({
          key: qt._parse(new Mt(bt, Wt, bt.path, Wt)),
          value: Kt._parse(new Mt(bt, bt.data[Wt], bt.path, Wt))
        });
        return bt.common.async ? Rt.mergeObjectAsync(jt, dt) : Rt.mergeObjectSync(jt, dt)
      }
      get element() {
        return this._def.valueType
      }
      static create(tt, jt, bt) {
        return new Jj(jt instanceof st ? {
          keyType: tt,
          valueType: jt,
          typeName: mj.ZodRecord,
          ...ct(bt)
        } : {
          keyType: ut.create(),
          valueType: tt,
          typeName: mj.ZodRecord,
          ...ct(jt)
        })
      }
    }
    class Vj extends st {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(tt) {
        const {
          status: jt,
          ctx: bt
        } = this._processInputParams(tt);
        if (bt.parsedType !== Jt.map) return it(bt, {
          code: pt.invalid_type,
          expected: Jt.map,
          received: bt.parsedType
        }), zt;
        const dt = this._def.keyType,
          qt = this._def.valueType,
          Kt = [...bt.data.entries()].map(((tt, jt) => {
            let [Kt, Wt] = tt;
            return {
              key: dt._parse(new Mt(bt, Kt, bt.path, [jt, "key"])),
              value: qt._parse(new Mt(bt, Wt, bt.path, [jt, "value"]))
            }
          }));
        if (bt.common.async) {
          const tt = new Map;
          return Promise.resolve().then((async () => {
            for (const bt of Kt) {
              const dt = await bt.key,
                qt = await bt.value;
              if ("aborted" === dt.status || "aborted" === qt.status) return zt;
              "xI" !== dt.status && "xI" !== qt.status || jt.xI(), tt.set(dt.value, qt.value)
            }
            return {
              status: jt.value,
              value: tt
            }
          }))
        } {
          const tt = new Map;
          for (const bt of Kt) {
            const dt = bt.key,
              qt = bt.value;
            if ("aborted" === dt.status || "aborted" === qt.status) return zt;
            "xI" !== dt.status && "xI" !== qt.status || jt.xI(), tt.set(dt.value, qt.value)
          }
          return {
            status: jt.value,
            value: tt
          }
        }
      }
    }
    Vj.create = (tt, jt, bt) => new Vj({
      valueType: jt,
      keyType: tt,
      typeName: mj.ZodMap,
      ...ct(bt)
    });
    class pj extends st {
      _parse(tt) {
        const {
          status: jt,
          ctx: bt
        } = this._processInputParams(tt);
        if (bt.parsedType !== Jt.set) return it(bt, {
          code: pt.invalid_type,
          expected: Jt.set,
          received: bt.parsedType
        }), zt;
        const dt = this._def;
        null !== dt.minSize && bt.data.size < dt.minSize.value && (it(bt, {
          code: pt.too_small,
          minimum: dt.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: dt.minSize.message
        }), jt.xI()), null !== dt.maxSize && bt.data.size > dt.maxSize.value && (it(bt, {
          code: pt.too_big,
          maximum: dt.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: dt.maxSize.message
        }), jt.xI());
        const qt = this._def.valueType;

        function Kt(tt) {
          const bt = new Set;
          for (const dt of tt) {
            if ("aborted" === dt.status) return zt;
            "xI" === dt.status && jt.xI(), bt.add(dt.value)
          }
          return {
            status: jt.value,
            value: bt
          }
        }
        const Wt = [...bt.data.values()].map(((tt, jt) => qt._parse(new Mt(bt, tt, bt.path, jt))));
        return bt.common.async ? Promise.all(Wt).then((tt => Kt(tt))) : Kt(Wt)
      }
      min(tt, jt) {
        return new pj({
          ...this._def,
          minSize: {
            value: tt,
            message: St.toString(jt)
          }
        })
      }
      max(tt, jt) {
        return new pj({
          ...this._def,
          maxSize: {
            value: tt,
            message: St.toString(jt)
          }
        })
      }
      size(tt, jt) {
        return this.min(tt, jt).max(tt, jt)
      }
      nonempty(tt) {
        return this.min(1, tt)
      }
    }
    pj.create = (tt, jt) => new pj({
      valueType: tt,
      minSize: null,
      maxSize: null,
      typeName: mj.ZodSet,
      ...ct(jt)
    });
    class Ij extends st {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(tt) {
        const {
          ctx: jt
        } = this._processInputParams(tt);
        if (jt.parsedType !== Jt.function) return it(jt, {
          code: pt.invalid_type,
          expected: Jt.function,
          received: jt.parsedType
        }), zt;

        function bt(tt, bt) {
          return rt({
            data: tt,
            path: jt.path,
            errorMaps: [jt.common.contextualErrorMap, jt.schemaErrorMap, ot(), Tt].filter((tt => !!tt)),
            issueData: {
              code: pt.invalid_arguments,
              argumentsError: bt
            }
          })
        }

        function dt(tt, bt) {
          return rt({
            data: tt,
            path: jt.path,
            errorMaps: [jt.common.contextualErrorMap, jt.schemaErrorMap, ot(), Tt].filter((tt => !!tt)),
            issueData: {
              code: pt.invalid_return_type,
              returnTypeError: bt
            }
          })
        }
        const qt = {
            errorMap: jt.common.contextualErrorMap
          },
          Kt = jt.data;
        if (this._def.returns instanceof Rj) {
          const tt = this;
          return Bt((async function() {
            for (var jt = arguments.length, Wt = new Array(jt), Dt = 0; Dt < jt; Dt++) Wt[Dt] = arguments[Dt];
            const Qt = new It([]),
              Ct = await tt._def.args.parseAsync(Wt, qt).catch((tt => {
                throw Qt.addIssue(bt(Wt, tt)), Qt
              })),
              Jt = await Reflect.apply(Kt, this, Ct);
            return await tt._def.returns._def.type.parseAsync(Jt, qt).catch((tt => {
              throw Qt.addIssue(dt(Jt, tt)), Qt
            }))
          }))
        } {
          const tt = this;
          return Bt((function() {
            for (var jt = arguments.length, Wt = new Array(jt), Dt = 0; Dt < jt; Dt++) Wt[Dt] = arguments[Dt];
            const Qt = tt._def.args.safeParse(Wt, qt);
            if (!Qt.success) throw new It([bt(Wt, Qt.error)]);
            const Ct = Reflect.apply(Kt, this, Qt.data),
              Jt = tt._def.returns.safeParse(Ct, qt);
            if (!Jt.success) throw new It([dt(Ct, Jt.error)]);
            return Jt.data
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
        for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
        return new Ij({
          ...this._def,
          args: Cj.create(jt).rest(At.create())
        })
      }
      returns(tt) {
        return new Ij({
          ...this._def,
          returns: tt
        })
      }
      implement(tt) {
        return this.parse(tt)
      }
      strictImplement(tt) {
        return this.parse(tt)
      }
      static create(tt, jt, bt) {
        return new Ij({
          args: tt || Cj.create([]).rest(At.create()),
          returns: jt || At.create(),
          typeName: mj.ZodFunction,
          ...ct(bt)
        })
      }
    }
    class Tj extends st {
      get schema() {
        return this._def.getter()
      }
      _parse(tt) {
        const {
          ctx: jt
        } = this._processInputParams(tt);
        return this._def.getter()._parse({
          data: jt.data,
          path: jt.path,
          parent: jt
        })
      }
    }
    Tj.create = (tt, jt) => new Tj({
      getter: tt,
      typeName: mj.ZodLazy,
      ...ct(jt)
    });
    class nj extends st {
      _parse(tt) {
        if (tt.data !== this._def.value) {
          const jt = this._getOrReturnCtx(tt);
          return it(jt, {
            received: jt.data,
            code: pt.invalid_literal,
            expected: this._def.value
          }), zt
        }
        return {
          status: "valid",
          value: tt.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function oj(tt, jt) {
      return new rj({
        values: tt,
        typeName: mj.ZodEnum,
        ...ct(jt)
      })
    }
    nj.create = (tt, jt) => new nj({
      value: tt,
      typeName: mj.ZodLiteral,
      ...ct(jt)
    });
    class rj extends st {
      _parse(tt) {
        if ("string" !== typeof tt.data) {
          const jt = this._getOrReturnCtx(tt),
            bt = this._def.values;
          return it(jt, {
            expected: Dt.joinValues(bt),
            received: jt.parsedType,
            code: pt.invalid_type
          }), zt
        }
        if (-1 === this._def.values.indexOf(tt.data)) {
          const jt = this._getOrReturnCtx(tt),
            bt = this._def.values;
          return it(jt, {
            received: jt.data,
            code: pt.invalid_enum_value,
            options: bt
          }), zt
        }
        return Bt(tt.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const tt = {};
        for (const jt of this._def.values) tt[jt] = jt;
        return tt
      }
      get Values() {
        const tt = {};
        for (const jt of this._def.values) tt[jt] = jt;
        return tt
      }
      get Enum() {
        const tt = {};
        for (const jt of this._def.values) tt[jt] = jt;
        return tt
      }
      extract(tt) {
        return rj.create(tt)
      }
      exclude(tt) {
        return rj.create(this.options.filter((jt => !tt.includes(jt))))
      }
    }
    rj.create = oj;
    class ij extends st {
      _parse(tt) {
        const jt = Dt.getValidEnumValues(this._def.values),
          bt = this._getOrReturnCtx(tt);
        if (bt.parsedType !== Jt.string && bt.parsedType !== Jt.number) {
          const tt = Dt.objectValues(jt);
          return it(bt, {
            expected: Dt.joinValues(tt),
            received: bt.parsedType,
            code: pt.invalid_type
          }), zt
        }
        if (-1 === jt.indexOf(tt.data)) {
          const tt = Dt.objectValues(jt);
          return it(bt, {
            received: bt.data,
            code: pt.invalid_enum_value,
            options: tt
          }), zt
        }
        return Bt(tt.data)
      }
      get enum() {
        return this._def.values
      }
    }
    ij.create = (tt, jt) => new ij({
      values: tt,
      typeName: mj.ZodNativeEnum,
      ...ct(jt)
    });
    class Rj extends st {
      unwrap() {
        return this._def.type
      }
      _parse(tt) {
        const {
          ctx: jt
        } = this._processInputParams(tt);
        if (jt.parsedType !== Jt.promise && !1 === jt.common.async) return it(jt, {
          code: pt.invalid_type,
          expected: Jt.promise,
          received: jt.parsedType
        }), zt;
        const bt = jt.parsedType === Jt.promise ? jt.data : Promise.resolve(jt.data);
        return Bt(bt.then((tt => this._def.type.parseAsync(tt, {
          path: jt.path,
          errorMap: jt.common.contextualErrorMap
        }))))
      }
    }
    Rj.create = (tt, jt) => new Rj({
      type: tt,
      typeName: mj.ZodPromise,
      ...ct(jt)
    });
    class zj extends st {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === mj.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(tt) {
        const {
          status: jt,
          ctx: bt
        } = this._processInputParams(tt), dt = this._def.effect || null, qt = {
          addIssue: tt => {
            it(bt, tt), tt.fatal ? jt.abort() : jt.xI()
          },
          get path() {
            return bt.path
          }
        };
        if (qt.addIssue = qt.addIssue.bind(qt), "preprocess" === dt.type) {
          const tt = dt.transform(bt.data, qt);
          return bt.common.issues.length ? {
            status: "xI",
            value: bt.data
          } : bt.common.async ? Promise.resolve(tt).then((tt => this._def.schema._parseAsync({
            data: tt,
            path: bt.path,
            parent: bt
          }))) : this._def.schema._parseSync({
            data: tt,
            path: bt.path,
            parent: bt
          })
        }
        if ("refinement" === dt.type) {
          const tt = tt => {
            const jt = dt.refinement(tt, qt);
            if (bt.common.async) return Promise.resolve(jt);
            if (jt instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return tt
          };
          if (!1 === bt.common.async) {
            const dt = this._def.schema._parseSync({
              data: bt.data,
              path: bt.path,
              parent: bt
            });
            return "aborted" === dt.status ? zt : ("xI" === dt.status && jt.xI(), tt(dt.value), {
              status: jt.value,
              value: dt.value
            })
          }
          return this._def.schema._parseAsync({
            data: bt.data,
            path: bt.path,
            parent: bt
          }).then((bt => "aborted" === bt.status ? zt : ("xI" === bt.status && jt.xI(), tt(bt.value).then((() => ({
            status: jt.value,
            value: bt.value
          }))))))
        }
        if ("transform" === dt.type) {
          if (!1 === bt.common.async) {
            const tt = this._def.schema._parseSync({
              data: bt.data,
              path: bt.path,
              parent: bt
            });
            if (!vt(tt)) return tt;
            const Kt = dt.transform(tt.value, qt);
            if (Kt instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: jt.value,
              value: Kt
            }
          }
          return this._def.schema._parseAsync({
            data: bt.data,
            path: bt.path,
            parent: bt
          }).then((tt => vt(tt) ? Promise.resolve(dt.transform(tt.value, qt)).then((tt => ({
            status: jt.value,
            value: tt
          }))) : tt))
        }
        Dt.assertNever(dt)
      }
    }
    zj.create = (tt, jt, bt) => new zj({
      schema: tt,
      typeName: mj.ZodEffects,
      effect: jt,
      ...ct(bt)
    }), zj.createWithPreprocess = (tt, jt, bt) => new zj({
      schema: jt,
      effect: {
        type: "preprocess",
        transform: tt
      },
      typeName: mj.ZodEffects,
      ...ct(bt)
    });
    class lj extends st {
      _parse(tt) {
        return this._getType(tt) === Jt.undefined ? Bt(void 0) : this._def.innerType._parse(tt)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    lj.create = (tt, jt) => new lj({
      innerType: tt,
      typeName: mj.ZodOptional,
      ...ct(jt)
    });
    class Bj extends st {
      _parse(tt) {
        return this._getType(tt) === Jt.null ? Bt(null) : this._def.innerType._parse(tt)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    Bj.create = (tt, jt) => new Bj({
      innerType: tt,
      typeName: mj.ZodNullable,
      ...ct(jt)
    });
    class Yj extends st {
      _parse(tt) {
        const {
          ctx: jt
        } = this._processInputParams(tt);
        let bt = jt.data;
        return jt.parsedType === Jt.undefined && (bt = this._def.defaultValue()), this._def.innerType._parse({
          data: bt,
          path: jt.path,
          parent: jt
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    Yj.create = (tt, jt) => new Yj({
      innerType: tt,
      typeName: mj.ZodDefault,
      defaultValue: "function" === typeof jt.default ? jt.default : () => jt.default,
      ...ct(jt)
    });
    class Nj extends st {
      _parse(tt) {
        const {
          ctx: jt
        } = this._processInputParams(tt), bt = {
          ...jt,
          common: {
            ...jt.common,
            issues: []
          }
        }, dt = this._def.innerType._parse({
          data: bt.data,
          path: bt.path,
          parent: {
            ...bt
          }
        });
        return Ot(dt) ? dt.then((tt => ({
          status: "valid",
          value: "valid" === tt.status ? tt.value : this._def.catchValue({
            get error() {
              return new It(bt.common.issues)
            },
            input: bt.data
          })
        }))) : {
          status: "valid",
          value: "valid" === dt.status ? dt.value : this._def.catchValue({
            get error() {
              return new It(bt.common.issues)
            },
            input: bt.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    Nj.create = (tt, jt) => new Nj({
      innerType: tt,
      typeName: mj.ZodCatch,
      catchValue: "function" === typeof jt.catch ? jt.catch : () => jt.catch,
      ...ct(jt)
    });
    class vj extends st {
      _parse(tt) {
        if (this._getType(tt) !== Jt.nan) {
          const jt = this._getOrReturnCtx(tt);
          return it(jt, {
            code: pt.invalid_type,
            expected: Jt.nan,
            received: jt.parsedType
          }), zt
        }
        return {
          status: "valid",
          value: tt.data
        }
      }
    }
    vj.create = tt => new vj({
      typeName: mj.ZodNaN,
      ...ct(tt)
    });
    const Oj = Symbol("zod_brand");
    class Sj extends st {
      _parse(tt) {
        const {
          ctx: jt
        } = this._processInputParams(tt), bt = jt.data;
        return this._def.type._parse({
          data: bt,
          path: jt.path,
          parent: jt
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class Mj extends st {
      _parse(tt) {
        const {
          status: jt,
          ctx: bt
        } = this._processInputParams(tt);
        if (bt.common.async) {
          return (async () => {
            const tt = await this._def.in._parseAsync({
              data: bt.data,
              path: bt.path,
              parent: bt
            });
            return "aborted" === tt.status ? zt : "xI" === tt.status ? (jt.xI(), lt(tt.value)) : this._def.out._parseAsync({
              data: tt.value,
              path: bt.path,
              parent: bt
            })
          })()
        } {
          const tt = this._def.in._parseSync({
            data: bt.data,
            path: bt.path,
            parent: bt
          });
          return "aborted" === tt.status ? zt : "xI" === tt.status ? (jt.xI(), {
            status: "xI",
            value: tt.value
          }) : this._def.out._parseSync({
            data: tt.value,
            path: bt.path,
            parent: bt
          })
        }
      }
      static create(tt, jt) {
        return new Mj({
          in: tt,
          out: jt,
          typeName: mj.ZodPipeline
        })
      }
    }
    class Hj extends st {
      _parse(tt) {
        const jt = this._def.innerType._parse(tt);
        return vt(jt) && (jt.value = Object.freeze(jt.value)), jt
      }
    }
    Hj.create = (tt, jt) => new Hj({
      innerType: tt,
      typeName: mj.ZodReadonly,
      ...ct(jt)
    });
    const cj = function(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          bt = arguments.length > 2 ? arguments[2] : void 0;
        return tt ? wt.create().superRefine(((dt, qt) => {
          var Kt, Wt;
          if (!tt(dt)) {
            const tt = "function" === typeof jt ? jt(dt) : "string" === typeof jt ? {
                message: jt
              } : jt,
              Dt = null === (Wt = null !== (Kt = tt.fatal) && void 0 !== Kt ? Kt : bt) || void 0 === Wt || Wt,
              Qt = "string" === typeof tt ? {
                message: tt
              } : tt;
            qt.addIssue({
              code: "custom",
              ...Qt,
              fatal: Dt
            })
          }
        })) : wt.create()
      },
      sj = {
        object: qj.lazycreate
      };
    var mj;
    ! function(tt) {
      tt.ZodString = "ZodString", tt.ZodNumber = "ZodNumber", tt.ZodNaN = "ZodNaN", tt.ZodBigInt = "ZodBigInt", tt.ZodBoolean = "ZodBoolean", tt.ZodDate = "ZodDate", tt.ZodSymbol = "ZodSymbol", tt.ZodUndefined = "ZodUndefined", tt.ZodNull = "ZodNull", tt.ZodAny = "ZodAny", tt.ZodUnknown = "ZodUnknown", tt.ZodNever = "ZodNever", tt.ZodVoid = "ZodVoid", tt.ZodArray = "ZodArray", tt.ZodObject = "ZodObject", tt.ZodUnion = "ZodUnion", tt.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", tt.ZodIntersection = "ZodIntersection", tt.ZodTuple = "ZodTuple", tt.ZodRecord = "ZodRecord", tt.ZodMap = "ZodMap", tt.ZodSet = "ZodSet", tt.ZodFunction = "ZodFunction", tt.ZodLazy = "ZodLazy", tt.ZodLiteral = "ZodLiteral", tt.ZodEnum = "ZodEnum", tt.ZodEffects = "ZodEffects", tt.ZodNativeEnum = "ZodNativeEnum", tt.ZodOptional = "ZodOptional", tt.ZodNullable = "ZodNullable", tt.ZodDefault = "ZodDefault", tt.ZodCatch = "ZodCatch", tt.ZodPromise = "ZodPromise", tt.ZodBranded = "ZodBranded", tt.ZodPipeline = "ZodPipeline", tt.ZodReadonly = "ZodReadonly"
    }(mj || (mj = {}));
    const ej = ut.create,
      Uj = Xt.create,
      Gj = vj.create,
      xj = Et.create,
      hj = Ft.create,
      Zj = yt.create,
      Pj = Lt.create,
      uj = kt.create,
      gj = ft.create,
      Xj = wt.create,
      Ej = At.create,
      Fj = tj.create,
      yj = jj.create,
      Lj = bj.create,
      kj = qj.create,
      fj = qj.strictCreate,
      wj = Kj.create,
      Aj = Dj.create,
      tb = Qj.create,
      jb = Cj.create,
      bb = Jj.create,
      db = Vj.create,
      qb = pj.create,
      Kb = Ij.create,
      Wb = Tj.create,
      Db = nj.create,
      ab = rj.create,
      Qb = ij.create,
      Cb = Rj.create,
      Jb = zj.create,
      Vb = lj.create,
      pb = Bj.create,
      Ib = zj.createWithPreprocess,
      Tb = Mj.create,
      nb = {
        string: tt => ut.create({
          ...tt,
          coerce: !0
        }),
        number: tt => Xt.create({
          ...tt,
          coerce: !0
        }),
        boolean: tt => Ft.create({
          ...tt,
          coerce: !0
        }),
        bigint: tt => Et.create({
          ...tt,
          coerce: !0
        }),
        date: tt => yt.create({
          ...tt,
          coerce: !0
        })
      },
      ob = zt;
    var rb = Object.freeze({
        __proto__: null,
        defaultErrorMap: Tt,
        setErrorMap: function(tt) {
          nt = tt
        },
        getErrorMap: ot,
        makeIssue: rt,
        EMPTY_PATH: [],
        addIssueToContext: it,
        ParseStatus: Rt,
        INVALID: zt,
        DIRTY: lt,
        OK: Bt,
        isAborted: Yt,
        isDirty: Nt,
        isValid: vt,
        isAsync: Ot,
        get util() {
          return Dt
        },
        get objectUtil() {
          return Qt
        },
        ZodParsedType: Jt,
        getParsedType: Vt,
        ZodType: st,
        ZodString: ut,
        ZodNumber: Xt,
        ZodBigInt: Et,
        ZodBoolean: Ft,
        ZodDate: yt,
        ZodSymbol: Lt,
        ZodUndefined: kt,
        ZodNull: ft,
        ZodAny: wt,
        ZodUnknown: At,
        ZodNever: tj,
        ZodVoid: jj,
        ZodArray: bj,
        ZodObject: qj,
        ZodUnion: Kj,
        ZodDiscriminatedUnion: Dj,
        ZodIntersection: Qj,
        ZodTuple: Cj,
        ZodRecord: Jj,
        ZodMap: Vj,
        ZodSet: pj,
        ZodFunction: Ij,
        ZodLazy: Tj,
        ZodLiteral: nj,
        ZodEnum: rj,
        ZodNativeEnum: ij,
        ZodPromise: Rj,
        ZodEffects: zj,
        ZodTransformer: zj,
        ZodOptional: lj,
        ZodNullable: Bj,
        ZodDefault: Yj,
        ZodCatch: Nj,
        ZodNaN: vj,
        BRAND: Oj,
        ZodBranded: Sj,
        ZodPipeline: Mj,
        ZodReadonly: Hj,
        custom: cj,
        Schema: st,
        ZodSchema: st,
        late: sj,
        get ZodFirstPartyTypeKind() {
          return mj
        },
        coerce: nb,
        any: Xj,
        array: Lj,
        bigint: xj,
        boolean: hj,
        date: Zj,
        discriminatedUnion: Aj,
        effect: Jb,
        enum: ab,
        function: Kb,
        instanceof: function(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${tt.name}`
          };
          return cj((jt => jt instanceof tt), jt)
        },
        intersection: tb,
        lazy: Wb,
        literal: Db,
        map: db,
        nan: Gj,
        nativeEnum: Qb,
        never: Fj,
        null: gj,
        nullable: pb,
        number: Uj,
        object: kj,
        oboolean: () => hj().optional(),
        onumber: () => Uj().optional(),
        optional: Vb,
        ostring: () => ej().optional(),
        pipeline: Tb,
        preprocess: Ib,
        promise: Cb,
        record: bb,
        set: qb,
        strictObject: fj,
        string: ej,
        symbol: Pj,
        transformer: Jb,
        tuple: jb,
        undefined: uj,
        union: wj,
        unknown: Ej,
        void: yj,
        NEVER: ob,
        ZodIssueCode: pt,
        quotelessJson: tt => JSON.stringify(tt, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: It
      }),
      ib = {
        exports: {}
      };
    ! function(tt) {
      var jt = function(tt) {
        var bt = 1e7,
          dt = 9007199254740992,
          qt = pt(dt),
          Kt = "0123456789abcdefghijklmnopqrstuvwxyz",
          Wt = "function" === typeof BigInt;

        function Dt(tt, jt, bt, dt) {
          return "undefined" === typeof tt ? Dt[0] : "undefined" !== typeof jt && (10 !== +jt || bt) ? Ft(tt, jt, bt, dt) : wt(tt)
        }

        function Qt(tt, jt) {
          this.value = tt, this.sign = jt, this.isSmall = !1
        }

        function Ct(tt) {
          this.value = tt, this.sign = tt < 0, this.isSmall = !0
        }

        function Jt(tt) {
          this.value = tt
        }

        function Vt(tt) {
          return -dt < tt && tt < dt
        }

        function pt(tt) {
          return tt < 1e7 ? [tt] : tt < 1e14 ? [tt % 1e7, Math.floor(tt / 1e7)] : [tt % 1e7, Math.floor(tt / 1e7) % 1e7, Math.floor(tt / 1e14)]
        }

        function It(tt) {
          Tt(tt);
          var jt = tt.length;
          if (jt < 4 && ct(tt, qt) < 0) switch (jt) {
            case 0:
              return 0;
            case 1:
              return tt[0];
            case 2:
              return tt[0] + tt[1] * bt;
            default:
              return tt[0] + (tt[1] + tt[2] * bt) * bt
          }
          return tt
        }

        function Tt(tt) {
          for (var jt = tt.length; 0 === tt[--jt];);
          tt.length = jt + 1
        }

        function nt(tt) {
          for (var jt = new Array(tt), bt = -1; ++bt < tt;) jt[bt] = 0;
          return jt
        }

        function ot(tt) {
          return tt > 0 ? Math.floor(tt) : Math.ceil(tt)
        }

        function rt(tt, jt) {
          var dt, qt, Kt = tt.length,
            Wt = jt.length,
            Dt = new Array(Kt),
            Qt = 0,
            Ct = bt;
          for (qt = 0; qt < Wt; qt++) Qt = (dt = tt[qt] + jt[qt] + Qt) >= Ct ? 1 : 0, Dt[qt] = dt - Qt * Ct;
          for (; qt < Kt;) Qt = (dt = tt[qt] + Qt) === Ct ? 1 : 0, Dt[qt++] = dt - Qt * Ct;
          return Qt > 0 && Dt.push(Qt), Dt
        }

        function it(tt, jt) {
          return tt.length >= jt.length ? rt(tt, jt) : rt(jt, tt)
        }

        function Rt(tt, jt) {
          var dt, qt, Kt = tt.length,
            Wt = new Array(Kt),
            Dt = bt;
          for (qt = 0; qt < Kt; qt++) dt = tt[qt] - Dt + jt, jt = Math.floor(dt / Dt), Wt[qt] = dt - jt * Dt, jt += 1;
          for (; jt > 0;) Wt[qt++] = jt % Dt, jt = Math.floor(jt / Dt);
          return Wt
        }

        function zt(tt, jt) {
          var dt, qt, Kt = tt.length,
            Wt = jt.length,
            Dt = new Array(Kt),
            Qt = 0,
            Ct = bt;
          for (dt = 0; dt < Wt; dt++)(qt = tt[dt] - Qt - jt[dt]) < 0 ? (qt += Ct, Qt = 1) : Qt = 0, Dt[dt] = qt;
          for (dt = Wt; dt < Kt; dt++) {
            if (!((qt = tt[dt] - Qt) < 0)) {
              Dt[dt++] = qt;
              break
            }
            qt += Ct, Dt[dt] = qt
          }
          for (; dt < Kt; dt++) Dt[dt] = tt[dt];
          return Tt(Dt), Dt
        }

        function lt(tt, jt, dt) {
          var qt, Kt, Wt = tt.length,
            Dt = new Array(Wt),
            Jt = -jt,
            Vt = bt;
          for (qt = 0; qt < Wt; qt++) Kt = tt[qt] + Jt, Jt = Math.floor(Kt / Vt), Kt %= Vt, Dt[qt] = Kt < 0 ? Kt + Vt : Kt;
          return "number" === typeof(Dt = It(Dt)) ? (dt && (Dt = -Dt), new Ct(Dt)) : new Qt(Dt, dt)
        }

        function Bt(tt, jt) {
          var dt, qt, Kt, Wt, Dt = tt.length,
            Qt = jt.length,
            Ct = nt(Dt + Qt),
            Jt = bt;
          for (Kt = 0; Kt < Dt; ++Kt) {
            Wt = tt[Kt];
            for (var Vt = 0; Vt < Qt; ++Vt) dt = Wt * jt[Vt] + Ct[Kt + Vt], qt = Math.floor(dt / Jt), Ct[Kt + Vt] = dt - qt * Jt, Ct[Kt + Vt + 1] += qt
          }
          return Tt(Ct), Ct
        }

        function Yt(tt, jt) {
          var dt, qt, Kt = tt.length,
            Wt = new Array(Kt),
            Dt = bt,
            Qt = 0;
          for (qt = 0; qt < Kt; qt++) dt = tt[qt] * jt + Qt, Qt = Math.floor(dt / Dt), Wt[qt] = dt - Qt * Dt;
          for (; Qt > 0;) Wt[qt++] = Qt % Dt, Qt = Math.floor(Qt / Dt);
          return Wt
        }

        function Nt(tt, jt) {
          for (var bt = []; jt-- > 0;) bt.push(0);
          return bt.concat(tt)
        }

        function vt(tt, jt) {
          var bt = Math.max(tt.length, jt.length);
          if (bt <= 30) return Bt(tt, jt);
          bt = Math.ceil(bt / 2);
          var dt = tt.slice(bt),
            qt = tt.slice(0, bt),
            Kt = jt.slice(bt),
            Wt = jt.slice(0, bt),
            Dt = vt(qt, Wt),
            Qt = vt(dt, Kt),
            Ct = vt(it(qt, dt), it(Wt, Kt)),
            Jt = it(it(Dt, Nt(zt(zt(Ct, Dt), Qt), bt)), Nt(Qt, 2 * bt));
          return Tt(Jt), Jt
        }

        function Ot(tt, jt, dt) {
          return new Qt(tt < bt ? Yt(jt, tt) : Bt(jt, pt(tt)), dt)
        }

        function St(tt) {
          var jt, dt, qt, Kt, Wt = tt.length,
            Dt = nt(Wt + Wt),
            Qt = bt;
          for (qt = 0; qt < Wt; qt++) {
            dt = 0 - (Kt = tt[qt]) * Kt;
            for (var Ct = qt; Ct < Wt; Ct++) jt = Kt * tt[Ct] * 2 + Dt[qt + Ct] + dt, dt = Math.floor(jt / Qt), Dt[qt + Ct] = jt - dt * Qt;
            Dt[qt + Wt] = dt
          }
          return Tt(Dt), Dt
        }

        function Mt(tt, jt) {
          var dt, qt, Kt, Wt, Dt = tt.length,
            Qt = nt(Dt),
            Ct = bt;
          for (Kt = 0, dt = Dt - 1; dt >= 0; --dt) Kt = (Wt = Kt * Ct + tt[dt]) - (qt = ot(Wt / jt)) * jt, Qt[dt] = 0 | qt;
          return [Qt, 0 | Kt]
        }

        function Ht(tt, jt) {
          var dt, qt = wt(jt);
          if (Wt) return [new Jt(tt.value / qt.value), new Jt(tt.value % qt.value)];
          var Kt, Vt = tt.value,
            rt = qt.value;
          if (0 === rt) throw new Error("Cannot divide by zero");
          if (tt.isSmall) return qt.isSmall ? [new Ct(ot(Vt / rt)), new Ct(Vt % rt)] : [Dt[0], tt];
          if (qt.isSmall) {
            if (1 === rt) return [tt, Dt[0]];
            if (-1 == rt) return [tt.kT(), Dt[0]];
            var it = Math.abs(rt);
            if (it < bt) {
              Kt = It((dt = Mt(Vt, it))[0]);
              var Rt = dt[1];
              return tt.sign && (Rt = -Rt), "number" === typeof Kt ? (tt.sign !== qt.sign && (Kt = -Kt), [new Ct(Kt), new Ct(Rt)]) : [new Qt(Kt, tt.sign !== qt.sign), new Ct(Rt)]
            }
            rt = pt(it)
          }
          var lt = ct(Vt, rt);
          if (-1 === lt) return [Dt[0], tt];
          if (0 === lt) return [Dt[tt.sign === qt.sign ? 1 : -1], Dt[0]];
          dt = Vt.length + rt.length <= 200 ? function(tt, jt) {
            var dt, qt, Kt, Wt, Dt, Qt, Ct, Jt = tt.length,
              Vt = jt.length,
              pt = bt,
              Tt = nt(jt.length),
              ot = jt[Vt - 1],
              rt = Math.ceil(pt / (2 * ot)),
              it = Yt(tt, rt),
              Rt = Yt(jt, rt);
            for (it.length <= Jt && it.push(0), Rt.push(0), ot = Rt[Vt - 1], qt = Jt - Vt; qt >= 0; qt--) {
              for (dt = pt - 1, it[qt + Vt] !== ot && (dt = Math.floor((it[qt + Vt] * pt + it[qt + Vt - 1]) / ot)), Kt = 0, Wt = 0, Qt = Rt.length, Dt = 0; Dt < Qt; Dt++) Kt += dt * Rt[Dt], Ct = Math.floor(Kt / pt), Wt += it[qt + Dt] - (Kt - Ct * pt), Kt = Ct, Wt < 0 ? (it[qt + Dt] = Wt + pt, Wt = -1) : (it[qt + Dt] = Wt, Wt = 0);
              for (; 0 !== Wt;) {
                for (dt -= 1, Kt = 0, Dt = 0; Dt < Qt; Dt++)(Kt += it[qt + Dt] - pt + Rt[Dt]) < 0 ? (it[qt + Dt] = Kt + pt, Kt = 0) : (it[qt + Dt] = Kt, Kt = 1);
                Wt += Kt
              }
              Tt[qt] = dt
            }
            return it = Mt(it, rt)[0], [It(Tt), It(it)]
          }(Vt, rt) : function(tt, jt) {
            for (var dt, qt, Kt, Wt, Dt, Qt = tt.length, Ct = jt.length, Jt = [], Vt = [], pt = bt; Qt;)
              if (Vt.unshift(tt[--Qt]), Tt(Vt), ct(Vt, jt) < 0) Jt.push(0);
              else {
                Kt = Vt[(qt = Vt.length) - 1] * pt + Vt[qt - 2], Wt = jt[Ct - 1] * pt + jt[Ct - 2], qt > Ct && (Kt = (Kt + 1) * pt), dt = Math.ceil(Kt / Wt);
                do {
                  if (ct(Dt = Yt(jt, dt), Vt) <= 0) break;
                  dt--
                } while (dt);
                Jt.push(dt), Vt = zt(Vt, Dt)
              } return Jt.reverse(), [It(Jt), It(Vt)]
          }(Vt, rt), Kt = dt[0];
          var Bt = tt.sign !== qt.sign,
            Nt = dt[1],
            vt = tt.sign;
          return "number" === typeof Kt ? (Bt && (Kt = -Kt), Kt = new Ct(Kt)) : Kt = new Qt(Kt, Bt), "number" === typeof Nt ? (vt && (Nt = -Nt), Nt = new Ct(Nt)) : Nt = new Qt(Nt, vt), [Kt, Nt]
        }

        function ct(tt, jt) {
          if (tt.length !== jt.length) return tt.length > jt.length ? 1 : -1;
          for (var bt = tt.length - 1; bt >= 0; bt--)
            if (tt[bt] !== jt[bt]) return tt[bt] > jt[bt] ? 1 : -1;
          return 0
        }

        function st(tt) {
          var jt = tt.abs();
          return !jt.isUnit() && (!!(jt.equals(2) || jt.equals(3) || jt.equals(5)) || !(jt.isEven() || jt.isDivisibleBy(3) || jt.isDivisibleBy(5)) && (!!jt.lesser(49) || void 0))
        }

        function mt(tt, bt) {
          for (var dt, qt, Kt, Wt = tt.prev(), Dt = Wt, Qt = 0; Dt.isEven();) Dt = Dt.divide(2), Qt++;
          tt: for (qt = 0; qt < bt.length; qt++)
            if (!tt.lesser(bt[qt]) && !(Kt = jt(bt[qt]).modPow(Dt, tt)).isUnit() && !Kt.equals(Wt)) {
              for (dt = Qt - 1; 0 != dt; dt--) {
                if ((Kt = Kt.square().mod(tt)).isUnit()) return !1;
                if (Kt.equals(Wt)) continue tt
              }
              return !1
            }
          return !0
        }
        Qt.prototype = Object.create(Dt.prototype), Ct.prototype = Object.create(Dt.prototype), Jt.prototype = Object.create(Dt.prototype), Qt.prototype.add = function(tt) {
          var jt = wt(tt);
          if (this.sign !== jt.sign) return this.subtract(jt.kT());
          var bt = this.value,
            dt = jt.value;
          return jt.isSmall ? new Qt(Rt(bt, Math.abs(dt)), this.sign) : new Qt(it(bt, dt), this.sign)
        }, Qt.prototype.plus = Qt.prototype.add, Ct.prototype.add = function(tt) {
          var jt = wt(tt),
            bt = this.value;
          if (bt < 0 !== jt.sign) return this.subtract(jt.kT());
          var dt = jt.value;
          if (jt.isSmall) {
            if (Vt(bt + dt)) return new Ct(bt + dt);
            dt = pt(Math.abs(dt))
          }
          return new Qt(Rt(dt, Math.abs(bt)), bt < 0)
        }, Ct.prototype.plus = Ct.prototype.add, Jt.prototype.add = function(tt) {
          return new Jt(this.value + wt(tt).value)
        }, Jt.prototype.plus = Jt.prototype.add, Qt.prototype.subtract = function(tt) {
          var jt = wt(tt);
          if (this.sign !== jt.sign) return this.add(jt.kT());
          var bt = this.value,
            dt = jt.value;
          return jt.isSmall ? lt(bt, Math.abs(dt), this.sign) : function(tt, jt, bt) {
            var dt;
            return ct(tt, jt) >= 0 ? dt = zt(tt, jt) : (dt = zt(jt, tt), bt = !bt), "number" === typeof(dt = It(dt)) ? (bt && (dt = -dt), new Ct(dt)) : new Qt(dt, bt)
          }(bt, dt, this.sign)
        }, Qt.prototype.minus = Qt.prototype.subtract, Ct.prototype.subtract = function(tt) {
          var jt = wt(tt),
            bt = this.value;
          if (bt < 0 !== jt.sign) return this.add(jt.kT());
          var dt = jt.value;
          return jt.isSmall ? new Ct(bt - dt) : lt(dt, Math.abs(bt), bt >= 0)
        }, Ct.prototype.minus = Ct.prototype.subtract, Jt.prototype.subtract = function(tt) {
          return new Jt(this.value - wt(tt).value)
        }, Jt.prototype.minus = Jt.prototype.subtract, Qt.prototype.kT = function() {
          return new Qt(this.value, !this.sign)
        }, Ct.prototype.kT = function() {
          var tt = this.sign,
            jt = new Ct(-this.value);
          return jt.sign = !tt, jt
        }, Jt.prototype.kT = function() {
          return new Jt(-this.value)
        }, Qt.prototype.abs = function() {
          return new Qt(this.value, !1)
        }, Ct.prototype.abs = function() {
          return new Ct(Math.abs(this.value))
        }, Jt.prototype.abs = function() {
          return new Jt(this.value >= 0 ? this.value : -this.value)
        }, Qt.prototype.multiply = function(tt) {
          var jt, dt, qt, Kt = wt(tt),
            Wt = this.value,
            Ct = Kt.value,
            Jt = this.sign !== Kt.sign;
          if (Kt.isSmall) {
            if (0 === Ct) return Dt[0];
            if (1 === Ct) return this;
            if (-1 === Ct) return this.kT();
            if ((jt = Math.abs(Ct)) < bt) return new Qt(Yt(Wt, jt), Jt);
            Ct = pt(jt)
          }
          return dt = Wt.length, qt = Ct.length, new Qt(-.012 * dt - .012 * qt + 15e-6 * dt * qt > 0 ? vt(Wt, Ct) : Bt(Wt, Ct), Jt)
        }, Qt.prototype.times = Qt.prototype.multiply, Ct.prototype._multiplyBySmall = function(tt) {
          return Vt(tt.value * this.value) ? new Ct(tt.value * this.value) : Ot(Math.abs(tt.value), pt(Math.abs(this.value)), this.sign !== tt.sign)
        }, Qt.prototype._multiplyBySmall = function(tt) {
          return 0 === tt.value ? Dt[0] : 1 === tt.value ? this : -1 === tt.value ? this.kT() : Ot(Math.abs(tt.value), this.value, this.sign !== tt.sign)
        }, Ct.prototype.multiply = function(tt) {
          return wt(tt)._multiplyBySmall(this)
        }, Ct.prototype.times = Ct.prototype.multiply, Jt.prototype.multiply = function(tt) {
          return new Jt(this.value * wt(tt).value)
        }, Jt.prototype.times = Jt.prototype.multiply, Qt.prototype.square = function() {
          return new Qt(St(this.value), !1)
        }, Ct.prototype.square = function() {
          var tt = this.value * this.value;
          return Vt(tt) ? new Ct(tt) : new Qt(St(pt(Math.abs(this.value))), !1)
        }, Jt.prototype.square = function(tt) {
          return new Jt(this.value * this.value)
        }, Qt.prototype.divmod = function(tt) {
          var jt = Ht(this, tt);
          return {
            quotient: jt[0],
            remainder: jt[1]
          }
        }, Jt.prototype.divmod = Ct.prototype.divmod = Qt.prototype.divmod, Qt.prototype.divide = function(tt) {
          return Ht(this, tt)[0]
        }, Jt.prototype.over = Jt.prototype.divide = function(tt) {
          return new Jt(this.value / wt(tt).value)
        }, Ct.prototype.over = Ct.prototype.divide = Qt.prototype.over = Qt.prototype.divide, Qt.prototype.mod = function(tt) {
          return Ht(this, tt)[1]
        }, Jt.prototype.mod = Jt.prototype.remainder = function(tt) {
          return new Jt(this.value % wt(tt).value)
        }, Ct.prototype.remainder = Ct.prototype.mod = Qt.prototype.remainder = Qt.prototype.mod, Qt.prototype.pow = function(tt) {
          var jt, bt, dt, qt = wt(tt),
            Kt = this.value,
            Wt = qt.value;
          if (0 === Wt) return Dt[1];
          if (0 === Kt) return Dt[0];
          if (1 === Kt) return Dt[1];
          if (-1 === Kt) return qt.isEven() ? Dt[1] : Dt[-1];
          if (qt.sign) return Dt[0];
          if (!qt.isSmall) throw new Error("The exponent " + qt.toString() + " is too large.");
          if (this.isSmall && Vt(jt = Math.pow(Kt, Wt))) return new Ct(ot(jt));
          for (bt = this, dt = Dt[1]; !0 & Wt && (dt = dt.times(bt), --Wt), 0 !== Wt;) Wt /= 2, bt = bt.square();
          return dt
        }, Ct.prototype.pow = Qt.prototype.pow, Jt.prototype.pow = function(tt) {
          var jt = wt(tt),
            bt = this.value,
            dt = jt.value,
            qt = BigInt(0),
            Kt = BigInt(1),
            Wt = BigInt(2);
          if (dt === qt) return Dt[1];
          if (bt === qt) return Dt[0];
          if (bt === Kt) return Dt[1];
          if (bt === BigInt(-1)) return jt.isEven() ? Dt[1] : Dt[-1];
          if (jt.isNegative()) return new Jt(qt);
          for (var Qt = this, Ct = Dt[1];
            (dt & Kt) === Kt && (Ct = Ct.times(Qt), --dt), dt !== qt;) dt /= Wt, Qt = Qt.square();
          return Ct
        }, Qt.prototype.modPow = function(tt, jt) {
          if (tt = wt(tt), (jt = wt(jt)).isZero()) throw new Error("Cannot take modPow with modulus 0");
          var bt = Dt[1],
            dt = this.mod(jt);
          for (tt.isNegative() && (tt = tt.multiply(Dt[-1]), dt = dt.modInv(jt)); tt.isPositive();) {
            if (dt.isZero()) return Dt[0];
            tt.isOdd() && (bt = bt.multiply(dt).mod(jt)), tt = tt.divide(2), dt = dt.square().mod(jt)
          }
          return bt
        }, Jt.prototype.modPow = Ct.prototype.modPow = Qt.prototype.modPow, Qt.prototype.compareAbs = function(tt) {
          var jt = wt(tt),
            bt = this.value,
            dt = jt.value;
          return jt.isSmall ? 1 : ct(bt, dt)
        }, Ct.prototype.compareAbs = function(tt) {
          var jt = wt(tt),
            bt = Math.abs(this.value),
            dt = jt.value;
          return jt.isSmall ? bt === (dt = Math.abs(dt)) ? 0 : bt > dt ? 1 : -1 : -1
        }, Jt.prototype.compareAbs = function(tt) {
          var jt = this.value,
            bt = wt(tt).value;
          return (jt = jt >= 0 ? jt : -jt) === (bt = bt >= 0 ? bt : -bt) ? 0 : jt > bt ? 1 : -1
        }, Qt.prototype.compare = function(tt) {
          if (tt === 1 / 0) return -1;
          if (tt === -1 / 0) return 1;
          var jt = wt(tt),
            bt = this.value,
            dt = jt.value;
          return this.sign !== jt.sign ? jt.sign ? 1 : -1 : jt.isSmall ? this.sign ? -1 : 1 : ct(bt, dt) * (this.sign ? -1 : 1)
        }, Qt.prototype.compareTo = Qt.prototype.compare, Ct.prototype.compare = function(tt) {
          if (tt === 1 / 0) return -1;
          if (tt === -1 / 0) return 1;
          var jt = wt(tt),
            bt = this.value,
            dt = jt.value;
          return jt.isSmall ? bt == dt ? 0 : bt > dt ? 1 : -1 : bt < 0 !== jt.sign ? bt < 0 ? -1 : 1 : bt < 0 ? 1 : -1
        }, Ct.prototype.compareTo = Ct.prototype.compare, Jt.prototype.compare = function(tt) {
          if (tt === 1 / 0) return -1;
          if (tt === -1 / 0) return 1;
          var jt = this.value,
            bt = wt(tt).value;
          return jt === bt ? 0 : jt > bt ? 1 : -1
        }, Jt.prototype.compareTo = Jt.prototype.compare, Qt.prototype.equals = function(tt) {
          return 0 === this.compare(tt)
        }, Jt.prototype.eq = Jt.prototype.equals = Ct.prototype.eq = Ct.prototype.equals = Qt.prototype.eq = Qt.prototype.equals, Qt.prototype.notEquals = function(tt) {
          return 0 !== this.compare(tt)
        }, Jt.prototype.neq = Jt.prototype.notEquals = Ct.prototype.neq = Ct.prototype.notEquals = Qt.prototype.neq = Qt.prototype.notEquals, Qt.prototype.greater = function(tt) {
          return this.compare(tt) > 0
        }, Jt.prototype.gt = Jt.prototype.greater = Ct.prototype.gt = Ct.prototype.greater = Qt.prototype.gt = Qt.prototype.greater, Qt.prototype.lesser = function(tt) {
          return this.compare(tt) < 0
        }, Jt.prototype.lt = Jt.prototype.lesser = Ct.prototype.lt = Ct.prototype.lesser = Qt.prototype.lt = Qt.prototype.lesser, Qt.prototype.greaterOrEquals = function(tt) {
          return this.compare(tt) >= 0
        }, Jt.prototype.geq = Jt.prototype.greaterOrEquals = Ct.prototype.geq = Ct.prototype.greaterOrEquals = Qt.prototype.geq = Qt.prototype.greaterOrEquals, Qt.prototype.lesserOrEquals = function(tt) {
          return this.compare(tt) <= 0
        }, Jt.prototype.leq = Jt.prototype.lesserOrEquals = Ct.prototype.leq = Ct.prototype.lesserOrEquals = Qt.prototype.leq = Qt.prototype.lesserOrEquals, Qt.prototype.isEven = function() {
          return 0 === (1 & this.value[0])
        }, Ct.prototype.isEven = function() {
          return 0 === (1 & this.value)
        }, Jt.prototype.isEven = function() {
          return (this.value & BigInt(1)) === BigInt(0)
        }, Qt.prototype.isOdd = function() {
          return 1 === (1 & this.value[0])
        }, Ct.prototype.isOdd = function() {
          return 1 === (1 & this.value)
        }, Jt.prototype.isOdd = function() {
          return (this.value & BigInt(1)) === BigInt(1)
        }, Qt.prototype.isPositive = function() {
          return !this.sign
        }, Ct.prototype.isPositive = function() {
          return this.value > 0
        }, Jt.prototype.isPositive = Ct.prototype.isPositive, Qt.prototype.isNegative = function() {
          return this.sign
        }, Ct.prototype.isNegative = function() {
          return this.value < 0
        }, Jt.prototype.isNegative = Ct.prototype.isNegative, Qt.prototype.isUnit = function() {
          return !1
        }, Ct.prototype.isUnit = function() {
          return 1 === Math.abs(this.value)
        }, Jt.prototype.isUnit = function() {
          return this.abs().value === BigInt(1)
        }, Qt.prototype.isZero = function() {
          return !1
        }, Ct.prototype.isZero = function() {
          return 0 === this.value
        }, Jt.prototype.isZero = function() {
          return this.value === BigInt(0)
        }, Qt.prototype.isDivisibleBy = function(tt) {
          var jt = wt(tt);
          return !jt.isZero() && (!!jt.isUnit() || (0 === jt.compareAbs(2) ? this.isEven() : this.mod(jt).isZero()))
        }, Jt.prototype.isDivisibleBy = Ct.prototype.isDivisibleBy = Qt.prototype.isDivisibleBy, Qt.prototype.isPrime = function(bt) {
          var dt = st(this);
          if (dt !== tt) return dt;
          var qt = this.abs(),
            Kt = qt.bitLength();
          if (Kt <= 64) return mt(qt, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
          for (var Wt = Math.log(2) * Kt.toJSNumber(), Dt = Math.ceil(!0 === bt ? 2 * Math.pow(Wt, 2) : Wt), Qt = [], Ct = 0; Ct < Dt; Ct++) Qt.push(jt(Ct + 2));
          return mt(qt, Qt)
        }, Jt.prototype.isPrime = Ct.prototype.isPrime = Qt.prototype.isPrime, Qt.prototype.isProbablePrime = function(bt, dt) {
          var qt = st(this);
          if (qt !== tt) return qt;
          for (var Kt = this.abs(), Wt = bt === tt ? 5 : bt, Dt = [], Qt = 0; Qt < Wt; Qt++) Dt.push(jt.randBetween(2, Kt.minus(2), dt));
          return mt(Kt, Dt)
        }, Jt.prototype.isProbablePrime = Ct.prototype.isProbablePrime = Qt.prototype.isProbablePrime, Qt.prototype.modInv = function(tt) {
          for (var bt, dt, qt, Kt = jt.zero, Wt = jt.one, Dt = wt(tt), Qt = this.abs(); !Qt.isZero();) bt = Dt.divide(Qt), dt = Kt, qt = Dt, Kt = Wt, Dt = Qt, Wt = dt.subtract(bt.multiply(Wt)), Qt = qt.subtract(bt.multiply(Qt));
          if (!Dt.isUnit()) throw new Error(this.toString() + " and " + tt.toString() + " are not co-prime");
          return -1 === Kt.compare(0) && (Kt = Kt.add(tt)), this.isNegative() ? Kt.kT() : Kt
        }, Jt.prototype.modInv = Ct.prototype.modInv = Qt.prototype.modInv, Qt.prototype.next = function() {
          var tt = this.value;
          return this.sign ? lt(tt, 1, this.sign) : new Qt(Rt(tt, 1), this.sign)
        }, Ct.prototype.next = function() {
          var tt = this.value;
          return tt + 1 < dt ? new Ct(tt + 1) : new Qt(qt, !1)
        }, Jt.prototype.next = function() {
          return new Jt(this.value + BigInt(1))
        }, Qt.prototype.prev = function() {
          var tt = this.value;
          return this.sign ? new Qt(Rt(tt, 1), !0) : lt(tt, 1, this.sign)
        }, Ct.prototype.prev = function() {
          var tt = this.value;
          return tt - 1 > -dt ? new Ct(tt - 1) : new Qt(qt, !0)
        }, Jt.prototype.prev = function() {
          return new Jt(this.value - BigInt(1))
        };
        for (var et = [1]; 2 * et[et.length - 1] <= bt;) et.push(2 * et[et.length - 1]);
        var Ut = et.length,
          Gt = et[Ut - 1];

        function xt(tt) {
          return Math.abs(tt) <= bt
        }

        function ht(tt, bt, dt) {
          bt = wt(bt);
          for (var qt = tt.isNegative(), Kt = bt.isNegative(), Wt = qt ? tt.not() : tt, Dt = Kt ? bt.not() : bt, Qt = 0, Ct = 0, Jt = null, Vt = null, pt = []; !Wt.isZero() || !Dt.isZero();) Qt = (Jt = Ht(Wt, Gt))[1].toJSNumber(), qt && (Qt = Gt - 1 - Qt), Ct = (Vt = Ht(Dt, Gt))[1].toJSNumber(), Kt && (Ct = Gt - 1 - Ct), Wt = Jt[0], Dt = Vt[0], pt.push(dt(Qt, Ct));
          for (var It = 0 !== dt(qt ? 1 : 0, Kt ? 1 : 0) ? jt(-1) : jt(0), Tt = pt.length - 1; Tt >= 0; Tt -= 1) It = It.multiply(Gt).add(jt(pt[Tt]));
          return It
        }
        Qt.prototype.shiftLeft = function(tt) {
          var jt = wt(tt).toJSNumber();
          if (!xt(jt)) throw new Error(String(jt) + " is too large for shifting.");
          if (jt < 0) return this.shiftRight(-jt);
          var bt = this;
          if (bt.isZero()) return bt;
          for (; jt >= Ut;) bt = bt.multiply(Gt), jt -= Ut - 1;
          return bt.multiply(et[jt])
        }, Jt.prototype.shiftLeft = Ct.prototype.shiftLeft = Qt.prototype.shiftLeft, Qt.prototype.shiftRight = function(tt) {
          var jt, bt = wt(tt).toJSNumber();
          if (!xt(bt)) throw new Error(String(bt) + " is too large for shifting.");
          if (bt < 0) return this.shiftLeft(-bt);
          for (var dt = this; bt >= Ut;) {
            if (dt.isZero() || dt.isNegative() && dt.isUnit()) return dt;
            dt = (jt = Ht(dt, Gt))[1].isNegative() ? jt[0].prev() : jt[0], bt -= Ut - 1
          }
          return (jt = Ht(dt, et[bt]))[1].isNegative() ? jt[0].prev() : jt[0]
        }, Jt.prototype.shiftRight = Ct.prototype.shiftRight = Qt.prototype.shiftRight, Qt.prototype.not = function() {
          return this.kT().prev()
        }, Jt.prototype.not = Ct.prototype.not = Qt.prototype.not, Qt.prototype.and = function(tt) {
          return ht(this, tt, (function(tt, jt) {
            return tt & jt
          }))
        }, Jt.prototype.and = Ct.prototype.and = Qt.prototype.and, Qt.prototype.or = function(tt) {
          return ht(this, tt, (function(tt, jt) {
            return tt | jt
          }))
        }, Jt.prototype.or = Ct.prototype.or = Qt.prototype.or, Qt.prototype.xor = function(tt) {
          return ht(this, tt, (function(tt, jt) {
            return tt ^ jt
          }))
        }, Jt.prototype.xor = Ct.prototype.xor = Qt.prototype.xor;
        var Zt = 1 << 30;

        function Pt(tt) {
          var jt = tt.value,
            dt = "number" === typeof jt ? jt | Zt : "bigint" === typeof jt ? jt | BigInt(Zt) : jt[0] + jt[1] * bt | 1073758208;
          return dt & -dt
        }

        function ut(tt, bt) {
          if (bt.compareTo(tt) <= 0) {
            var dt = ut(tt, bt.square(bt)),
              qt = dt.p,
              Kt = dt.e,
              Wt = qt.multiply(bt);
            return Wt.compareTo(tt) <= 0 ? {
              p: Wt,
              e: 2 * Kt + 1
            } : {
              p: qt,
              e: 2 * Kt
            }
          }
          return {
            p: jt(1),
            e: 0
          }
        }

        function gt(tt, jt) {
          return tt = wt(tt), jt = wt(jt), tt.greater(jt) ? tt : jt
        }

        function Xt(tt, jt) {
          return tt = wt(tt), jt = wt(jt), tt.lesser(jt) ? tt : jt
        }

        function Et(tt, jt) {
          if (tt = wt(tt).abs(), jt = wt(jt).abs(), tt.equals(jt)) return tt;
          if (tt.isZero()) return jt;
          if (jt.isZero()) return tt;
          for (var bt, dt, qt = Dt[1]; tt.isEven() && jt.isEven();) bt = Xt(Pt(tt), Pt(jt)), tt = tt.divide(bt), jt = jt.divide(bt), qt = qt.multiply(bt);
          for (; tt.isEven();) tt = tt.divide(Pt(tt));
          do {
            for (; jt.isEven();) jt = jt.divide(Pt(jt));
            tt.greater(jt) && (dt = jt, jt = tt, tt = dt), jt = jt.subtract(tt)
          } while (!jt.isZero());
          return qt.isUnit() ? tt : tt.multiply(qt)
        }
        Qt.prototype.bitLength = function() {
          var tt = this;
          return tt.compareTo(jt(0)) < 0 && (tt = tt.kT().subtract(jt(1))), 0 === tt.compareTo(jt(0)) ? jt(0) : jt(ut(tt, jt(2)).e).add(jt(1))
        }, Jt.prototype.bitLength = Ct.prototype.bitLength = Qt.prototype.bitLength;
        var Ft = function(tt, jt, bt, dt) {
          bt = bt || Kt, tt = String(tt), dt || (tt = tt.toLowerCase(), bt = bt.toLowerCase());
          var qt, Wt = tt.length,
            Dt = Math.abs(jt),
            Qt = {};
          for (qt = 0; qt < bt.length; qt++) Qt[bt[qt]] = qt;
          for (qt = 0; qt < Wt; qt++) {
            if ("-" !== (Vt = tt[qt]) && (Vt in Qt && Qt[Vt] >= Dt)) {
              if ("1" === Vt && 1 === Dt) continue;
              throw new Error(Vt + " is not a valid digit in base " + jt + ".")
            }
          }
          jt = wt(jt);
          var Ct = [],
            Jt = "-" === tt[0];
          for (qt = Jt ? 1 : 0; qt < tt.length; qt++) {
            var Vt;
            if ((Vt = tt[qt]) in Qt) Ct.push(wt(Qt[Vt]));
            else {
              if ("<" !== Vt) throw new Error(Vt + " is not a valid character");
              var pt = qt;
              do {
                qt++
              } while (">" !== tt[qt] && qt < tt.length);
              Ct.push(wt(tt.slice(pt + 1, qt)))
            }
          }
          return yt(Ct, jt, Jt)
        };

        function yt(tt, jt, bt) {
          var dt, qt = Dt[0],
            Kt = Dt[1];
          for (dt = tt.length - 1; dt >= 0; dt--) qt = qt.add(tt[dt].times(Kt)), Kt = Kt.times(jt);
          return bt ? qt.kT() : qt
        }

        function Lt(tt, bt) {
          if ((bt = jt(bt)).isZero()) {
            if (tt.isZero()) return {
              value: [0],
              isNegative: !1
            };
            throw new Error("Cannot convert nonzero numbers to base 0.")
          }
          if (bt.equals(-1)) {
            if (tt.isZero()) return {
              value: [0],
              isNegative: !1
            };
            if (tt.isNegative()) return {
              value: [].concat.apply([], Array.apply(null, Array(-tt.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
              isNegative: !1
            };
            var dt = Array.apply(null, Array(tt.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
            return dt.unshift([1]), {
              value: [].concat.apply([], dt),
              isNegative: !1
            }
          }
          var qt = !1;
          if (tt.isNegative() && bt.isPositive() && (qt = !0, tt = tt.abs()), bt.isUnit()) return tt.isZero() ? {
            value: [0],
            isNegative: !1
          } : {
            value: Array.apply(null, Array(tt.toJSNumber())).map(Number.prototype.valueOf, 1),
            isNegative: qt
          };
          for (var Kt, Wt = [], Dt = tt; Dt.isNegative() || Dt.compareAbs(bt) >= 0;) {
            Kt = Dt.divmod(bt), Dt = Kt.quotient;
            var Qt = Kt.remainder;
            Qt.isNegative() && (Qt = bt.minus(Qt).abs(), Dt = Dt.next()), Wt.push(Qt.toJSNumber())
          }
          return Wt.push(Dt.toJSNumber()), {
            value: Wt.reverse(),
            isNegative: qt
          }
        }

        function kt(tt, jt, bt) {
          var dt = Lt(tt, jt);
          return (dt.isNegative ? "-" : "") + dt.value.map((function(tt) {
            return function(tt, jt) {
              return tt < (jt = jt || Kt).length ? jt[tt] : "<" + tt + ">"
            }(tt, bt)
          })).join("")
        }

        function ft(tt) {
          if (Vt(+tt)) {
            var jt = +tt;
            if (jt === ot(jt)) return Wt ? new Jt(BigInt(jt)) : new Ct(jt);
            throw new Error("Invalid integer: " + tt)
          }
          var bt = "-" === tt[0];
          bt && (tt = tt.slice(1));
          var dt = tt.split(/e/i);
          if (dt.length > 2) throw new Error("Invalid integer: " + dt.join("e"));
          if (2 === dt.length) {
            var qt = dt[1];
            if ("+" === qt[0] && (qt = qt.slice(1)), (qt = +qt) !== ot(qt) || !Vt(qt)) throw new Error("Invalid integer: " + qt + " is not a valid exponent.");
            var Kt = dt[0],
              Dt = Kt.indexOf(".");
            if (Dt >= 0 && (qt -= Kt.length - Dt - 1, Kt = Kt.slice(0, Dt) + Kt.slice(Dt + 1)), qt < 0) throw new Error("Cannot include negative exponent part for integers");
            tt = Kt += new Array(qt + 1).join("0")
          }
          if (!/^([0-9][0-9]*)$/.test(tt)) throw new Error("Invalid integer: " + tt);
          if (Wt) return new Jt(BigInt(bt ? "-" + tt : tt));
          for (var pt = [], It = tt.length, nt = It - 7; It > 0;) pt.push(+tt.slice(nt, It)), (nt -= 7) < 0 && (nt = 0), It -= 7;
          return Tt(pt), new Qt(pt, bt)
        }

        function wt(tt) {
          return "number" === typeof tt ? function(tt) {
            if (Wt) return new Jt(BigInt(tt));
            if (Vt(tt)) {
              if (tt !== ot(tt)) throw new Error(tt + " is not an integer.");
              return new Ct(tt)
            }
            return ft(tt.toString())
          }(tt) : "string" === typeof tt ? ft(tt) : "bigint" === typeof tt ? new Jt(tt) : tt
        }
        Qt.prototype.toArray = function(tt) {
          return Lt(this, tt)
        }, Ct.prototype.toArray = function(tt) {
          return Lt(this, tt)
        }, Jt.prototype.toArray = function(tt) {
          return Lt(this, tt)
        }, Qt.prototype.toString = function(jt, bt) {
          if (jt === tt && (jt = 10), 10 !== jt) return kt(this, jt, bt);
          for (var dt, qt = this.value, Kt = qt.length, Wt = String(qt[--Kt]); --Kt >= 0;) dt = String(qt[Kt]), Wt += "0000000".slice(dt.length) + dt;
          return (this.sign ? "-" : "") + Wt
        }, Ct.prototype.toString = function(jt, bt) {
          return jt === tt && (jt = 10), 10 != jt ? kt(this, jt, bt) : String(this.value)
        }, Jt.prototype.toString = Ct.prototype.toString, Jt.prototype.toJSON = Qt.prototype.toJSON = Ct.prototype.toJSON = function() {
          return this.toString()
        }, Qt.prototype.valueOf = function() {
          return parseInt(this.toString(), 10)
        }, Qt.prototype.toJSNumber = Qt.prototype.valueOf, Ct.prototype.valueOf = function() {
          return this.value
        }, Ct.prototype.toJSNumber = Ct.prototype.valueOf, Jt.prototype.valueOf = Jt.prototype.toJSNumber = function() {
          return parseInt(this.toString(), 10)
        };
        for (var At = 0; At < 1e3; At++) Dt[At] = wt(At), At > 0 && (Dt[-At] = wt(-At));
        return Dt.one = Dt[1], Dt.zero = Dt[0], Dt.minusOne = Dt[-1], Dt.max = gt, Dt.min = Xt, Dt.gcd = Et, Dt.lcm = function(tt, jt) {
          return tt = wt(tt).abs(), jt = wt(jt).abs(), tt.divide(Et(tt, jt)).multiply(jt)
        }, Dt.isInstance = function(tt) {
          return tt instanceof Qt || tt instanceof Ct || tt instanceof Jt
        }, Dt.randBetween = function(tt, jt, dt) {
          tt = wt(tt), jt = wt(jt);
          var qt = dt || Math.random,
            Kt = Xt(tt, jt),
            Wt = gt(tt, jt).subtract(Kt).add(1);
          if (Wt.isSmall) return Kt.add(Math.floor(qt() * Wt));
          for (var Qt = Lt(Wt, bt).value, Ct = [], Jt = !0, Vt = 0; Vt < Qt.length; Vt++) {
            var pt = Jt ? Qt[Vt] : bt,
              It = ot(qt() * pt);
            Ct.push(It), It < pt && (Jt = !1)
          }
          return Kt.add(Dt.wC(Ct, bt, !1))
        }, Dt.wC = function(tt, jt, bt) {
          return yt(tt.map(wt), wt(jt || 10), bt)
        }, Dt
      }();
      tt.hasOwnProperty("exports") && (tt.exports = jt)
    }(ib);
    var Rb = Kt(ib.exports);

    function zb(tt, jt, bt) {
      let dt = 0;
      for (let qt = 0; qt < bt; qt++) {
        const bt = tt[jt + qt];
        if (void 0 === bt) break;
        dt += bt * 16 ** qt
      }
      return dt
    }

    function lb(tt) {
      const jt = [];
      for (let bt = 0; bt < tt.length; bt++) {
        let dt = Number(tt[bt]);
        for (let tt = 0; dt || tt < jt.length; tt++) dt += 10 * (jt[tt] || 0), jt[tt] = dt % 16, dt = (dt - jt[tt]) / 16
      }
      return jt
    }
    class Bb {
      static fromString(tt) {
        return new Bb(function(tt) {
          const jt = lb(tt),
            bt = Array(4);
          for (let dt = 0; dt < 4; dt++) bt[3 - dt] = zb(jt, 4 * dt, 4);
          return bt
        }(tt), tt)
      }
      static fromBit(tt) {
        const jt = Array(4),
          bt = Math.floor(tt / 16);
        for (let dt = 0; dt < 4; dt++) jt[3 - dt] = dt === bt ? 1 << tt - 16 * bt : 0;
        return new Bb(jt)
      }
      constructor(tt, jt) {
        this.parts = tt, this.str = jt
      }
      and(tt) {
        let {
          parts: jt
        } = tt;
        return new Bb(this.parts.map(((tt, bt) => tt & jt[bt])))
      }
      or(tt) {
        let {
          parts: jt
        } = tt;
        return new Bb(this.parts.map(((tt, bt) => tt | jt[bt])))
      }
      xor(tt) {
        let {
          parts: jt
        } = tt;
        return new Bb(this.parts.map(((tt, bt) => tt ^ jt[bt])))
      }
      not() {
        return new Bb(this.parts.map((tt => ~tt)))
      }
      equals(tt) {
        let {
          parts: jt
        } = tt;
        return this.parts.every(((tt, bt) => tt === jt[bt]))
      }
      toString() {
        if (null != this.str) return this.str;
        const tt = new Array(16);
        return this.parts.forEach(((jt, bt) => {
          const dt = lb(jt.toString());
          for (let qt = 0; qt < 4; qt++) tt[qt + 4 * bt] = dt[3 - qt] || 0
        })), this.str = Rb.wC(tt, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const Yb = function() {
      try {
        return BigInt, !0
      } catch (tt) {
        return !1
      }
    }();
    Yb && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const Nb = {},
      vb = Yb ? function(tt) {
        return BigInt(tt)
      } : function(tt) {
        return tt instanceof Bb ? tt : ("number" === typeof tt && (tt = tt.toString()), null != Nb[tt] || (Nb[tt] = Bb.fromString(tt)), Nb[tt])
      },
      Ob = vb(0),
      Sb = Yb ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ob) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ob)
      } : function() {
        let tt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ob;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ob).and(tt)
      },
      Mb = Yb ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ob) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ob)
      } : function() {
        let tt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ob;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ob).or(tt)
      },
      Hb = Yb ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ob) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ob)
      } : function() {
        let tt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ob;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ob).xor(tt)
      },
      cb = Yb ? function(tt, jt) {
        return tt === jt
      } : function(tt, jt) {
        return null == tt || null == jt ? tt == jt : tt.equals(jt)
      };
    var sb, mb, eb, Ub, Gb = {
      combine: function() {
        let tt = arguments.length <= 0 ? void 0 : arguments[0];
        for (let jt = 1; jt < arguments.length; jt++) tt = Mb(tt, jt < 0 || arguments.length <= jt ? void 0 : arguments[jt]);
        return tt
      },
      add: function(tt, jt) {
        return jt === Ob ? tt : Mb(tt, jt)
      },
      remove: function(tt, jt) {
        return jt === Ob ? tt : Hb(tt, Sb(tt, jt))
      },
      filter: Sb,
      invert: Yb ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ob)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ob).not()
      },
      has: function(tt, jt) {
        return cb(Sb(tt, jt), jt)
      },
      hasAny: function(tt, jt) {
        return !cb(Sb(tt, jt), Ob)
      },
      equals: cb,
      deserialize: vb,
      getFlag: Yb ? function(tt) {
        return BigInt(1) << BigInt(tt)
      } : function(tt) {
        return Bb.fromBit(tt)
      }
    };
    ! function(tt) {
      tt[tt.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", tt[tt.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", tt[tt.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", tt[tt.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", tt[tt.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", tt[tt.RATELIMITED = 4002] = "RATELIMITED", tt[tt.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", tt[tt.INVALID_VERSION = 4004] = "INVALID_VERSION", tt[tt.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(sb || (sb = {})),
    function(tt) {
      tt[tt.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", tt[tt.INVALID_COMMAND = 4002] = "INVALID_COMMAND", tt[tt.INVALID_EVENT = 4004] = "INVALID_EVENT", tt[tt.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS"
    }(mb || (mb = {})),
    function(tt) {
      tt.LANDSCAPE = "landscape", tt.PORTRAIT = "portrait"
    }(eb || (eb = {})),
    function(tt) {
      tt.MOBILE = "mobile", tt.DESKTOP = "desktop"
    }(Ub || (Ub = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: Gb.getFlag(0),
      ADMINISTRATOR: Gb.getFlag(3)
    });

    function xb(tt) {
      return Ib((jt => {
        var bt;
        const [dt] = null !== (bt = Object.entries(tt).find((tt => {
          let [, bt] = tt;
          return bt === jt
        }))) && void 0 !== bt ? bt : [];
        return null != jt && void 0 === dt ? tt.UNHANDLED : jt
      }), ej().or(Uj()))
    }
    const hb = rb.object({
        image_url: rb.string()
      }),
      Zb = rb.object({
        mediaUrl: rb.string().max(1024)
      }),
      Pb = rb.object({
        access_token: rb.union([rb.string(), rb.null()]).optional()
      }),
      ub = rb.object({
        access_token: rb.string(),
        user: rb.object({
          username: rb.string(),
          discriminator: rb.string(),
          id: rb.string(),
          avatar: rb.union([rb.string(), rb.null()]).optional(),
          public_flags: rb.number(),
          global_name: rb.union([rb.string(), rb.null()]).optional()
        }),
        scopes: rb.array(function(tt) {
          const jt = cj().transform((jt => {
            const bt = tt.safeParse(jt);
            return bt.success ? bt.data : tt._def.defaultValue()
          }));
          return jt.overlayType = tt, jt
        }(rb.enum(["identify", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "gdm.join", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "bot", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.update", "applications.commands.permissions.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "relationships.read", "voice", "dm_channels.read", "role_connections.write"]).or(rb.literal(-1)).default(-1))),
        expires: rb.string(),
        application: rb.object({
          description: rb.string(),
          icon: rb.union([rb.string(), rb.null()]).optional(),
          id: rb.string(),
          rpc_origins: rb.array(rb.string()).optional(),
          name: rb.string()
        })
      }),
      gb = rb.object({
        participants: rb.array(rb.object({
          id: rb.string(),
          username: rb.string(),
          global_name: rb.union([rb.string(), rb.null()]).optional(),
          discriminator: rb.string(),
          avatar: rb.union([rb.string(), rb.null()]).optional(),
          flags: rb.number(),
          bot: rb.boolean(),
          avatar_decoration_data: rb.union([rb.object({
            asset: rb.string(),
            skuId: rb.string().optional()
          }), rb.null()]).optional(),
          premium_type: rb.union([rb.number(), rb.null()]).optional(),
          nickname: rb.string().optional()
        }))
      });
    var Xb;
    ! function(tt) {
      tt.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", tt.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", tt.AUTHENTICATE = "AUTHENTICATE", tt.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS"
    }(Xb || (Xb = {}));
    const Eb = rb.object({}).optional().nullable(),
      Fb = rb.void(),
      yb = {
        [Xb.INITIATE_IMAGE_UPLOAD]: {
          request: Fb,
          response: hb
        },
        [Xb.OPEN_SHARE_MOMENT_DIALOG]: {
          request: Zb,
          response: Eb
        },
        [Xb.AUTHENTICATE]: {
          request: Pb,
          response: ub
        },
        [Xb.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: Fb,
          response: gb
        }
      },
      Lb = "DISPATCH";
    var kb;
    ! function(tt) {
      tt.AUTHORIZE = "AUTHORIZE", tt.AUTHENTICATE = "AUTHENTICATE", tt.GET_GUILDS = "GET_GUILDS", tt.GET_GUILD = "GET_GUILD", tt.GET_CHANNEL = "GET_CHANNEL", tt.GET_CHANNELS = "GET_CHANNELS", tt.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", tt.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", tt.SUBSCRIBE = "SUBSCRIBE", tt.UNSUBSCRIBE = "UNSUBSCRIBE", tt.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", tt.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", tt.SET_ACTIVITY = "SET_ACTIVITY", tt.GET_SKUS = "GET_SKUS", tt.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", tt.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", tt.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", tt.START_PURCHASE = "START_PURCHASE", tt.SET_CONFIG = "SET_CONFIG", tt.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", tt.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", tt.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", tt.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", tt.CAPTURE_LOG = "CAPTURE_LOG", tt.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", tt.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", tt.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", tt.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", tt.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", tt.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", tt.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS"
    }(kb || (kb = {}));
    const fb = kj({
        cmd: ej(),
        data: Ej(),
        evt: gj(),
        nonce: ej()
      }).passthrough(),
      wb = (xb(Object.assign(Object.assign({}, ub.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), kj({
        id: ej(),
        username: ej(),
        discriminator: ej(),
        global_name: ej().optional().nullable(),
        avatar: ej().optional().nullable(),
        avatar_decoration_data: kj({
          asset: ej(),
          sku_id: ej().optional()
        }).nullable(),
        bot: hj(),
        flags: Uj().optional().nullable(),
        premium_type: Uj().optional().nullable()
      })),
      Ab = kj({
        user: wb,
        nick: ej().optional().nullable(),
        roles: Lj(ej()),
        joined_at: ej(),
        deaf: hj(),
        mute: hj()
      }),
      td = kj({
        id: ej(),
        name: ej().optional().nullable(),
        roles: Lj(ej()).optional().nullable(),
        user: wb.optional().nullable(),
        require_colons: hj().optional().nullable(),
        managed: hj().optional().nullable(),
        animated: hj().optional().nullable(),
        available: hj().optional().nullable()
      }),
      jd = kj({
        mute: hj(),
        deaf: hj(),
        self_mute: hj(),
        self_deaf: hj(),
        suppress: hj()
      }),
      bd = kj({
        mute: hj(),
        nick: ej(),
        user: wb,
        voice_state: jd,
        volume: Uj()
      }),
      dd = xb({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      qd = kj({
        name: ej(),
        type: Uj(),
        url: ej().optional().nullable(),
        created_at: Uj().optional().nullable(),
        timestamps: kj({
          start: Uj(),
          end: Uj()
        }).partial().optional().nullable(),
        application_id: ej().optional().nullable(),
        details: ej().optional().nullable(),
        state: ej().optional().nullable(),
        emoji: td.optional().nullable(),
        party: kj({
          id: ej().optional().nullable(),
          size: Lj(Uj()).optional().nullable()
        }).optional().nullable(),
        assets: kj({
          large_image: ej().nullable(),
          large_text: ej().nullable(),
          small_image: ej().nullable(),
          small_text: ej().nullable()
        }).partial().optional().nullable(),
        secrets: kj({
          join: ej(),
          match: ej()
        }).partial().optional().nullable(),
        instance: hj().optional().nullable(),
        flags: Uj().optional().nullable()
      }),
      Kd = kj({
        id: ej(),
        type: xb({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: ej(),
        deny: ej()
      }),
      Wd = {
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
      Dd = kj({
        id: ej(),
        type: xb(Wd),
        guild_id: ej().optional().nullable(),
        position: Uj().optional().nullable(),
        permission_overwrites: Lj(Kd).optional().nullable(),
        name: ej().optional().nullable(),
        topic: ej().optional().nullable(),
        nsfw: hj().optional().nullable(),
        last_message_id: ej().optional().nullable(),
        bitrate: Uj().optional().nullable(),
        user_limit: Uj().optional().nullable(),
        rate_limit_per_user: Uj().optional().nullable(),
        recipients: Lj(wb).optional().nullable(),
        icon: ej().optional().nullable(),
        owner_id: ej().optional().nullable(),
        application_id: ej().optional().nullable(),
        parent_id: ej().optional().nullable(),
        last_pin_timestamp: ej().optional().nullable()
      }),
      Qd = kj({
        user: wb,
        guild_id: ej(),
        status: dd,
        activities: Lj(qd),
        client_status: kj({
          desktop: dd,
          mobile: dd,
          web: dd
        }).partial()
      }),
      Cd = kj({
        id: ej(),
        name: ej(),
        color: Uj(),
        hoist: hj(),
        position: Uj(),
        permissions: ej(),
        managed: hj(),
        mentionable: hj()
      }),
      Jd = (kj({
        id: ej(),
        name: ej(),
        owner_id: ej(),
        icon: ej().nullable(),
        icon_hash: ej().optional().nullable(),
        splash: ej().nullable(),
        discovery_splash: ej().nullable(),
        owner: hj().optional().nullable(),
        permissions: ej().optional().nullable(),
        region: ej(),
        afk_channel_id: ej().nullable(),
        afk_timeout: Uj(),
        widget_enabled: hj().optional().nullable(),
        widget_channel_id: ej().optional().nullable(),
        verification_level: Uj(),
        default_message_notifications: Uj(),
        explicit_content_filter: Uj(),
        roles: Lj(Cd),
        emojis: Lj(td),
        features: Lj(ej()),
        mfa_level: Uj(),
        application_id: ej().nullable(),
        system_channel_id: ej().nullable(),
        system_channel_flags: Uj(),
        rules_channel_id: ej().nullable(),
        joined_at: ej().optional().nullable(),
        large: hj().optional().nullable(),
        unavailable: hj().optional().nullable(),
        member_count: Uj().optional().nullable(),
        voice_states: Lj(jd).optional().nullable(),
        members: Lj(Ab).optional().nullable(),
        channels: Lj(Dd).optional().nullable(),
        presences: Lj(Qd).optional().nullable(),
        max_presences: Uj().optional().nullable(),
        max_members: Uj().optional().nullable(),
        vanity_url_code: ej().nullable(),
        description: ej().nullable(),
        banner: ej().nullable(),
        premium_tier: Uj(),
        premium_subscription_count: Uj().optional().nullable(),
        preferred_locale: ej(),
        public_updates_channel_id: ej().nullable(),
        max_video_channel_users: Uj().optional().nullable(),
        approximate_member_count: Uj().optional().nullable(),
        approximate_presence_count: Uj().optional().nullable()
      }), kj({
        id: ej(),
        guild_id: ej(),
        type: Uj(),
        name: ej()
      })),
      Vd = kj({
        id: ej(),
        filename: ej(),
        size: Uj(),
        url: ej(),
        proxy_url: ej(),
        height: Uj().optional().nullable(),
        width: Uj().optional().nullable()
      }),
      pd = kj({
        text: ej(),
        icon_url: ej().optional().nullable(),
        proxy_icon_url: ej().optional().nullable()
      }),
      Id = kj({
        url: ej().optional().nullable(),
        proxy_url: ej().optional().nullable(),
        height: Uj().optional().nullable(),
        width: Uj().optional().nullable()
      }),
      Td = Id.omit({
        proxy_url: !0
      }),
      nd = kj({
        name: ej().optional().nullable(),
        url: ej().optional().nullable()
      }),
      od = kj({
        name: ej().optional().nullable(),
        url: ej().optional().nullable(),
        icon_url: ej().optional().nullable(),
        proxy_icon_url: ej().optional().nullable()
      }),
      rd = kj({
        name: ej(),
        value: ej(),
        inline: hj()
      }),
      Rd = kj({
        title: ej().optional().nullable(),
        type: ej().optional().nullable(),
        description: ej().optional().nullable(),
        url: ej().optional().nullable(),
        timestamp: ej().optional().nullable(),
        color: Uj().optional().nullable(),
        footer: pd.optional().nullable(),
        image: Id.optional().nullable(),
        thumbnail: Id.optional().nullable(),
        video: Td.optional().nullable(),
        provider: nd.optional().nullable(),
        author: od.optional().nullable(),
        fields: Lj(rd).optional().nullable()
      }),
      zd = kj({
        count: Uj(),
        me: hj(),
        emoji: td
      }),
      ld = kj({
        type: Uj(),
        party_id: ej().optional().nullable()
      }),
      Bd = kj({
        id: ej(),
        cover_image: ej().optional().nullable(),
        description: ej(),
        icon: ej().optional().nullable(),
        name: ej()
      }),
      Yd = kj({
        message_id: ej().optional().nullable(),
        channel_id: ej().optional().nullable(),
        guild_id: ej().optional().nullable()
      }),
      Nd = kj({
        id: ej(),
        channel_id: ej(),
        guild_id: ej().optional().nullable(),
        author: wb.optional().nullable(),
        member: Ab.optional().nullable(),
        content: ej(),
        timestamp: ej(),
        edited_timestamp: ej().optional().nullable(),
        tts: hj(),
        mention_everyone: hj(),
        mentions: Lj(wb),
        mention_roles: Lj(ej()),
        mention_channels: Lj(Jd),
        attachments: Lj(Vd),
        embeds: Lj(Rd),
        reactions: Lj(zd).optional().nullable(),
        nonce: wj([ej(), Uj()]).optional().nullable(),
        pinned: hj(),
        webhook_id: ej().optional().nullable(),
        type: Uj(),
        activity: ld.optional().nullable(),
        application: Bd.optional().nullable(),
        message_reference: Yd.optional().nullable(),
        flags: Uj().optional().nullable(),
        stickers: Lj(Ej()).optional().nullable(),
        referenced_message: Ej().optional().nullable()
      }),
      vd = kj({
        id: ej(),
        name: ej()
      }),
      Od = kj({
        type: xb({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: Uj(),
        name: ej()
      }),
      Sd = kj({
        type: xb({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: hj(),
        threshold: Uj(),
        shortcut: Lj(Od),
        delay: Uj()
      }),
      Md = kj({
        device_id: ej(),
        volume: Uj(),
        available_devices: Lj(vd)
      }),
      Hd = (kj({
        type: xb({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: ej(),
        vendor: kj({
          name: ej(),
          url: ej()
        }),
        model: kj({
          name: ej(),
          url: ej()
        }),
        related: Lj(ej()),
        echo_cancellation: hj().optional().nullable(),
        noise_suppression: hj().optional().nullable(),
        automatic_gain_control: hj().optional().nullable(),
        hardware_mute: hj().optional().nullable()
      }), kj({
        id: ej(),
        name: ej(),
        type: xb({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: kj({
          amount: Uj(),
          currency: ej()
        }),
        application_id: ej(),
        flags: Uj(),
        release_date: ej().nullable()
      })),
      cd = kj({
        id: ej(),
        sku_id: ej(),
        application_id: ej(),
        user_id: ej(),
        gift_code_flags: Uj(),
        type: xb({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: ej().optional().nullable(),
        branches: Lj(ej()).optional().nullable(),
        starts_at: ej().optional().nullable(),
        ends_at: ej().optional().nullable(),
        parent_id: ej().optional().nullable(),
        consumed: hj().optional().nullable(),
        deleted: hj().optional().nullable(),
        gift_code_batch_id: ej().optional().nullable()
      }),
      sd = (xb({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), xb({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      md = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      ed = (xb(md), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      Ud = (xb(ed), "ERROR");
    var Gd;
    ! function(tt) {
      tt.READY = "READY", tt.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", tt.SPEAKING_START = "SPEAKING_START", tt.SPEAKING_STOP = "SPEAKING_STOP", tt.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", tt.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", tt.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", tt.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", tt.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", tt.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE"
    }(Gd || (Gd = {}));
    const xd = fb.extend({
        evt: Qb(Gd),
        nonce: ej().nullable(),
        cmd: Db(Lb),
        data: kj({}).passthrough()
      }),
      hd = fb.extend({
        evt: Db(Ud),
        data: kj({
          code: Uj(),
          message: ej().optional()
        }).passthrough(),
        cmd: Qb(kb),
        nonce: ej().nullable()
      }),
      Zd = xd.extend({
        evt: ej()
      }),
      Pd = wj([xd, Zd, hd]);
    const ud = {
      [Gd.READY]: {
        payload: xd.extend({
          evt: Db(Gd.READY),
          data: kj({
            v: Uj(),
            config: kj({
              cdn_host: ej().optional(),
              api_endpoint: ej(),
              environment: ej()
            }),
            user: kj({
              id: ej(),
              username: ej(),
              discriminator: ej(),
              avatar: ej().optional()
            }).optional()
          })
        })
      },
      [Gd.VOICE_STATE_UPDATE]: {
        payload: xd.extend({
          evt: Db(Gd.VOICE_STATE_UPDATE),
          data: bd
        }),
        subscribeArgs: kj({
          channel_id: ej()
        })
      },
      [Gd.SPEAKING_START]: {
        payload: xd.extend({
          evt: Db(Gd.SPEAKING_START),
          data: kj({
            lobby_id: ej().optional(),
            channel_id: ej().optional(),
            user_id: ej()
          })
        }),
        subscribeArgs: kj({
          lobby_id: ej().nullable().optional(),
          channel_id: ej().nullable().optional()
        })
      },
      [Gd.SPEAKING_STOP]: {
        payload: xd.extend({
          evt: Db(Gd.SPEAKING_STOP),
          data: kj({
            lobby_id: ej().optional(),
            channel_id: ej().optional(),
            user_id: ej()
          })
        }),
        subscribeArgs: kj({
          lobby_id: ej().nullable().optional(),
          channel_id: ej().nullable().optional()
        })
      },
      [Gd.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: xd.extend({
          evt: Db(Gd.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: kj({
            layout_mode: xb(ed)
          })
        })
      },
      [Gd.ORIENTATION_UPDATE]: {
        payload: xd.extend({
          evt: Db(Gd.ORIENTATION_UPDATE),
          data: kj({
            screen_orientation: xb(md),
            orientation: Qb(eb)
          })
        })
      },
      [Gd.CURRENT_USER_UPDATE]: {
        payload: xd.extend({
          evt: Db(Gd.CURRENT_USER_UPDATE),
          data: wb
        })
      },
      [Gd.ENTITLEMENT_CREATE]: {
        payload: xd.extend({
          evt: Db(Gd.ENTITLEMENT_CREATE),
          data: kj({
            entitlement: cd
          })
        })
      },
      [Gd.THERMAL_STATE_UPDATE]: {
        payload: xd.extend({
          evt: Db(Gd.THERMAL_STATE_UPDATE),
          data: kj({
            thermal_state: sd
          })
        })
      },
      [Gd.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: xd.extend({
          evt: Db(Gd.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: kj({
            participants: gb.shape.participants
          })
        })
      }
    };
    const gd = kj({}).nullable(),
      Xd = kj({
        code: ej()
      }),
      Ed = kj({
        guilds: Lj(kj({
          id: ej(),
          name: ej()
        }))
      }),
      Fd = kj({
        id: ej(),
        name: ej(),
        icon_url: ej().optional(),
        members: Lj(Ab)
      }),
      yd = kj({
        id: ej(),
        type: xb(Wd),
        guild_id: ej().optional().nullable(),
        name: ej().optional().nullable(),
        topic: ej().optional().nullable(),
        bitrate: Uj().optional().nullable(),
        user_limit: Uj().optional().nullable(),
        position: Uj().optional().nullable(),
        voice_states: Lj(bd),
        messages: Lj(Nd)
      }),
      Ld = kj({
        channels: Lj(Dd)
      }),
      kd = (yd.nullable(), yd.nullable()),
      fd = yd.nullable(),
      wd = (kj({
        input: Md,
        output: Md,
        mode: Sd,
        automatic_gain_control: hj(),
        echo_cancellation: hj(),
        noise_suppression: hj(),
        qos: hj(),
        silence_warning: hj(),
        deaf: hj(),
        mute: hj()
      }), kj({
        evt: ej()
      })),
      Ad = kj({
        shortcut: Od
      }),
      tq = qd,
      jq = kj({
        skus: Lj(Hd)
      }),
      bq = kj({
        entitlements: Lj(cd)
      }),
      dq = Lj(cd).nullable(),
      qq = kj({
        use_interactive_pip: hj()
      }),
      Kq = kj({
        locale: ej()
      }),
      Wq = kj({
        enabled: hj()
      }),
      Dq = kj({
        permissions: xj().or(ej())
      }),
      aq = kj({
        iosKeyboardResizesView: Vb(hj())
      }),
      Qq = fb.extend({
        cmd: Qb(kb),
        evt: gj()
      });

    function Cq(tt) {
      let {
        cmd: jt,
        data: bt
      } = tt;
      switch (jt) {
        case kb.AUTHORIZE:
          return Xd.parse(bt);
        case kb.CAPTURE_SHORTCUT:
          return Ad.parse(bt);
        case kb.ENCOURAGE_HW_ACCELERATION:
          return Wq.parse(bt);
        case kb.GET_CHANNEL:
          return yd.parse(bt);
        case kb.GET_CHANNELS:
          return Ld.parse(bt);
        case kb.GET_CHANNEL_PERMISSIONS:
          return Dq.parse(bt);
        case kb.GET_GUILD:
          return Fd.parse(bt);
        case kb.GET_GUILDS:
          return Ed.parse(bt);
        case kb.GET_PLATFORM_BEHAVIORS:
          return aq.parse(bt);
        case kb.GET_CHANNEL:
          return yd.parse(bt);
        case kb.SELECT_TEXT_CHANNEL:
          return fd.parse(bt);
        case kb.SELECT_VOICE_CHANNEL:
          return kd.parse(bt);
        case kb.SET_ACTIVITY:
          return tq.parse(bt);
        case kb.GET_SKUS_EMBEDDED:
          return jq.parse(bt);
        case kb.GET_ENTITLEMENTS_EMBEDDED:
          return bq.parse(bt);
        case kb.SET_CONFIG:
          return qq.parse(bt);
        case kb.START_PURCHASE:
          return dq.parse(bt);
        case kb.SUBSCRIBE:
        case kb.UNSUBSCRIBE:
          return wd.parse(bt);
        case kb.USER_SETTINGS_GET_LOCALE:
          return Kq.parse(bt);
        case kb.OPEN_EXTERNAL_LINK:
        case kb.SET_ORIENTATION_LOCK_STATE:
        case kb.SET_CERTIFIED_DEVICES:
        case kb.SEND_ANALYTICS_EVENT:
        case kb.OPEN_INVITE_DIALOG:
        case kb.CAPTURE_LOG:
        case kb.GET_SKUS:
        case kb.GET_ENTITLEMENTS:
          return gd.parse(bt);
        case kb.AUTHENTICATE:
        case kb.INITIATE_IMAGE_UPLOAD:
        case kb.OPEN_SHARE_MOMENT_DIALOG:
        case kb.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
          const {
            response: tt
          } = yb[jt];
          return tt.parse(bt);
        default:
          ! function(tt, jt) {
            throw jt
          }(0, new Error(`Unrecognized command ${jt}`))
      }
    }
    kj({
      frame_id: ej(),
      platform: Qb(Ub).optional().nullable()
    }), kj({
      v: Db(1),
      encoding: Db("json").optional(),
      client_id: ej(),
      frame_id: ej()
    });
    const Jq = kj({
        code: Uj(),
        message: ej().optional()
      }),
      Vq = kj({
        evt: ej().nullable(),
        nonce: ej().nullable(),
        data: Ej().nullable(),
        cmd: ej()
      }).passthrough();

    function pq(tt) {
      const jt = Vq.parse(tt);
      return null != jt.evt ? jt.evt === Ud ? hd.parse(jt) : function(tt) {
        const jt = tt.evt;
        if (!(jt in Gd)) throw new Error(`Unrecognized event type ${tt.evt}`);
        return ud[jt].payload.parse(tt)
      }(Pd.parse(jt)) : function(tt) {
        return Object.assign(Object.assign({}, tt), {
          data: Cq(tt)
        })
      }(Qq.passthrough().parse(jt))
    }

    function Iq(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const qt = fb.extend({
        cmd: Db(jt),
        data: bt
      });
      return async bt => {
        const Kt = await tt({
          cmd: jt,
          args: bt,
          transfer: dt(bt)
        });
        return qt.parse(Kt).data
      }
    }

    function Tq(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const bt = yb[tt].response,
        dt = fb.extend({
          cmd: Db(tt),
          data: bt
        });
      return bt => async qt => {
        const Kt = await bt({
          cmd: tt,
          args: qt,
          transfer: jt(qt)
        });
        return dt.parse(Kt).data
      }
    }
    const nq = Tq(Xb.AUTHENTICATE),
      oq = tt => Iq(tt, kb.AUTHORIZE, Xd),
      rq = tt => Iq(tt, kb.CAPTURE_LOG, gd),
      iq = tt => Iq(tt, kb.ENCOURAGE_HW_ACCELERATION, Wq),
      Rq = tt => Iq(tt, kb.GET_ENTITLEMENTS_EMBEDDED, bq),
      zq = tt => Iq(tt, kb.GET_SKUS_EMBEDDED, jq),
      lq = tt => Iq(tt, kb.GET_CHANNEL_PERMISSIONS, Dq),
      Bq = tt => Iq(tt, kb.GET_PLATFORM_BEHAVIORS, aq),
      Yq = tt => Iq(tt, kb.OPEN_EXTERNAL_LINK, gd),
      Nq = tt => Iq(tt, kb.OPEN_INVITE_DIALOG, gd),
      vq = Tq(Xb.OPEN_SHARE_MOMENT_DIALOG);
    qd.ap({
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
      type: qd.shape.type.optional(),
      instance: qd.shape.instance.optional()
    }).nullable();
    const Oq = tt => Iq(tt, kb.SET_ACTIVITY, tq),
      Sq = tt => Iq(tt, kb.SET_CONFIG, qq);
    const Mq = tt => ({
        lock_state: tt.lock_state,
        picture_in_picture_lock_state: tt.picture_in_picture_lock_state
      }),
      Hq = tt => function(tt) {
        let {
          sendCommand: jt,
          cmd: bt,
          response: dt,
          fallbackTransform: qt,
          transferTransform: Kt = () => {}
        } = tt;
        const Wt = fb.extend({
          cmd: Db(bt),
          data: dt
        });
        return async tt => {
          try {
            const dt = await jt({
              cmd: bt,
              args: tt,
              transfer: Kt(tt)
            });
            return Wt.parse(dt).data
          } catch (dt) {
            if (dt.code === mb.INVALID_PAYLOAD) {
              const dt = qt(tt),
                Dt = await jt({
                  cmd: bt,
                  args: dt,
                  transfer: Kt(dt)
                });
              return Wt.parse(Dt).data
            }
            throw dt
          }
        }
      }({
        sendCommand: tt,
        cmd: kb.SET_ORIENTATION_LOCK_STATE,
        response: gd,
        fallbackTransform: Mq
      }),
      cq = tt => Iq(tt, kb.START_PURCHASE, dq),
      sq = tt => Iq(tt, kb.USER_SETTINGS_GET_LOCALE, Kq),
      mq = Tq(Xb.INITIATE_IMAGE_UPLOAD),
      eq = tt => Iq(tt, kb.GET_CHANNEL, yd),
      Uq = Tq(Xb.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS);
    var Gq = /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000)$/i;

    function xq(tt) {
      return "string" === typeof tt && Gq.test(tt)
    }
    for (var hq = [], Zq = 0; Zq < 256; ++Zq) hq.push((Zq + 256).toString(16).substr(1));

    function Pq(tt) {
      var jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        bt = (hq[tt[jt + 0]] + hq[tt[jt + 1]] + hq[tt[jt + 2]] + hq[tt[jt + 3]] + "-" + hq[tt[jt + 4]] + hq[tt[jt + 5]] + "-" + hq[tt[jt + 6]] + hq[tt[jt + 7]] + "-" + hq[tt[jt + 8]] + hq[tt[jt + 9]] + "-" + hq[tt[jt + 10]] + hq[tt[jt + 11]] + hq[tt[jt + 12]] + hq[tt[jt + 13]] + hq[tt[jt + 14]] + hq[tt[jt + 15]]).toLowerCase();
      if (!xq(bt)) throw TypeError("Stringified UUID is invalid");
      return bt
    }
    var uq;

    function gq(tt, jt, bt) {
      function dt(tt, dt, qt, Kt) {
        if ("string" === typeof tt && (tt = function(tt) {
            tt = unescape(encodeURIComponent(tt));
            for (var jt = [], bt = 0; bt < tt.length; ++bt) jt.push(tt.charCodeAt(bt));
            return jt
          }(tt)), "string" === typeof dt && (dt = function(tt) {
            if (!xq(tt)) throw TypeError("Invalid UUID");
            var jt, bt = new Uint8Array(16);
            return bt[0] = (jt = parseInt(tt.slice(0, 8), 16)) >>> 24, bt[1] = jt >>> 16 & 255, bt[2] = jt >>> 8 & 255, bt[3] = 255 & jt, bt[4] = (jt = parseInt(tt.slice(9, 13), 16)) >>> 8, bt[5] = 255 & jt, bt[6] = (jt = parseInt(tt.slice(14, 18), 16)) >>> 8, bt[7] = 255 & jt, bt[8] = (jt = parseInt(tt.slice(19, 23), 16)) >>> 8, bt[9] = 255 & jt, bt[10] = (jt = parseInt(tt.slice(24, 36), 16)) / 1099511627776 & 255, bt[11] = jt / 4294967296 & 255, bt[12] = jt >>> 24 & 255, bt[13] = jt >>> 16 & 255, bt[14] = jt >>> 8 & 255, bt[15] = 255 & jt, bt
          }(dt)), 16 !== dt.length) throw TypeError("Namespace must be array-like (16 iterable integer values, 0-255)");
        var Wt = new Uint8Array(16 + tt.length);
        if (Wt.set(dt), Wt.set(tt, dt.length), (Wt = bt(Wt))[6] = 15 & Wt[6] | jt, Wt[8] = 63 & Wt[8] | 128, qt) {
          Kt = Kt || 0;
          for (var Dt = 0; Dt < 16; ++Dt) qt[Kt + Dt] = Wt[Dt];
          return qt
        }
        return Pq(Wt)
      }
      try {
        dt.name = tt
      } catch (qt) {}
      return dt.DNS = "6ba7b810-9dad-11d1-80b4-00c04fd430c8", dt.URL = "6ba7b811-9dad-11d1-80b4-00c04fd430c8", dt
    }

    function Xq(tt) {
      return 14 + (tt + 64 >>> 9 << 4) + 1
    }

    function Eq(tt, jt) {
      var bt = (65535 & tt) + (65535 & jt);
      return (tt >> 16) + (jt >> 16) + (bt >> 16) << 16 | 65535 & bt
    }

    function Fq(tt, jt, bt, dt, qt, Kt) {
      return Eq((Wt = Eq(Eq(jt, tt), Eq(dt, Kt))) << (Dt = qt) | Wt >>> 32 - Dt, bt);
      var Wt, Dt
    }

    function yq(tt, jt, bt, dt, qt, Kt, Wt) {
      return Fq(jt & bt | ~jt & dt, tt, jt, qt, Kt, Wt)
    }

    function Lq(tt, jt, bt, dt, qt, Kt, Wt) {
      return Fq(jt & dt | bt & ~dt, tt, jt, qt, Kt, Wt)
    }

    function kq(tt, jt, bt, dt, qt, Kt, Wt) {
      return Fq(jt ^ bt ^ dt, tt, jt, qt, Kt, Wt)
    }

    function fq(tt, jt, bt, dt, qt, Kt, Wt) {
      return Fq(bt ^ (jt | ~dt), tt, jt, qt, Kt, Wt)
    }
    gq("v3", 48, (function(tt) {
      if ("string" === typeof tt) {
        var jt = unescape(encodeURIComponent(tt));
        tt = new Uint8Array(jt.length);
        for (var bt = 0; bt < jt.length; ++bt) tt[bt] = jt.charCodeAt(bt)
      }
      return function(tt) {
        for (var jt = [], bt = 32 * tt.length, dt = "0123456789abcdef", qt = 0; qt < bt; qt += 8) {
          var Kt = tt[qt >> 5] >>> qt % 32 & 255,
            Wt = parseInt(dt.charAt(Kt >>> 4 & 15) + dt.charAt(15 & Kt), 16);
          jt.push(Wt)
        }
        return jt
      }(function(tt, jt) {
        tt[jt >> 5] |= 128 << jt % 32, tt[Xq(jt) - 1] = jt;
        for (var bt = 1732584193, dt = -271733879, qt = -1732584194, Kt = 271733878, Wt = 0; Wt < tt.length; Wt += 16) {
          var Dt = bt,
            Qt = dt,
            Ct = qt,
            Jt = Kt;
          bt = yq(bt, dt, qt, Kt, tt[Wt], 7, -680876936), Kt = yq(Kt, bt, dt, qt, tt[Wt + 1], 12, -389564586), qt = yq(qt, Kt, bt, dt, tt[Wt + 2], 17, 606105819), dt = yq(dt, qt, Kt, bt, tt[Wt + 3], 22, -1044525330), bt = yq(bt, dt, qt, Kt, tt[Wt + 4], 7, -176418897), Kt = yq(Kt, bt, dt, qt, tt[Wt + 5], 12, 1200080426), qt = yq(qt, Kt, bt, dt, tt[Wt + 6], 17, -1473231341), dt = yq(dt, qt, Kt, bt, tt[Wt + 7], 22, -45705983), bt = yq(bt, dt, qt, Kt, tt[Wt + 8], 7, 1770035416), Kt = yq(Kt, bt, dt, qt, tt[Wt + 9], 12, -1958414417), qt = yq(qt, Kt, bt, dt, tt[Wt + 10], 17, -42063), dt = yq(dt, qt, Kt, bt, tt[Wt + 11], 22, -1990404162), bt = yq(bt, dt, qt, Kt, tt[Wt + 12], 7, 1804603682), Kt = yq(Kt, bt, dt, qt, tt[Wt + 13], 12, -40341101), qt = yq(qt, Kt, bt, dt, tt[Wt + 14], 17, -1502002290), bt = Lq(bt, dt = yq(dt, qt, Kt, bt, tt[Wt + 15], 22, 1236535329), qt, Kt, tt[Wt + 1], 5, -165796510), Kt = Lq(Kt, bt, dt, qt, tt[Wt + 6], 9, -1069501632), qt = Lq(qt, Kt, bt, dt, tt[Wt + 11], 14, 643717713), dt = Lq(dt, qt, Kt, bt, tt[Wt], 20, -373897302), bt = Lq(bt, dt, qt, Kt, tt[Wt + 5], 5, -701558691), Kt = Lq(Kt, bt, dt, qt, tt[Wt + 10], 9, 38016083), qt = Lq(qt, Kt, bt, dt, tt[Wt + 15], 14, -660478335), dt = Lq(dt, qt, Kt, bt, tt[Wt + 4], 20, -405537848), bt = Lq(bt, dt, qt, Kt, tt[Wt + 9], 5, 568446438), Kt = Lq(Kt, bt, dt, qt, tt[Wt + 14], 9, -1019803690), qt = Lq(qt, Kt, bt, dt, tt[Wt + 3], 14, -187363961), dt = Lq(dt, qt, Kt, bt, tt[Wt + 8], 20, 1163531501), bt = Lq(bt, dt, qt, Kt, tt[Wt + 13], 5, -1444681467), Kt = Lq(Kt, bt, dt, qt, tt[Wt + 2], 9, -51403784), qt = Lq(qt, Kt, bt, dt, tt[Wt + 7], 14, 1735328473), bt = kq(bt, dt = Lq(dt, qt, Kt, bt, tt[Wt + 12], 20, -1926607734), qt, Kt, tt[Wt + 5], 4, -378558), Kt = kq(Kt, bt, dt, qt, tt[Wt + 8], 11, -2022574463), qt = kq(qt, Kt, bt, dt, tt[Wt + 11], 16, 1839030562), dt = kq(dt, qt, Kt, bt, tt[Wt + 14], 23, -35309556), bt = kq(bt, dt, qt, Kt, tt[Wt + 1], 4, -1530992060), Kt = kq(Kt, bt, dt, qt, tt[Wt + 4], 11, 1272893353), qt = kq(qt, Kt, bt, dt, tt[Wt + 7], 16, -155497632), dt = kq(dt, qt, Kt, bt, tt[Wt + 10], 23, -1094730640), bt = kq(bt, dt, qt, Kt, tt[Wt + 13], 4, 681279174), Kt = kq(Kt, bt, dt, qt, tt[Wt], 11, -358537222), qt = kq(qt, Kt, bt, dt, tt[Wt + 3], 16, -722521979), dt = kq(dt, qt, Kt, bt, tt[Wt + 6], 23, 76029189), bt = kq(bt, dt, qt, Kt, tt[Wt + 9], 4, -640364487), Kt = kq(Kt, bt, dt, qt, tt[Wt + 12], 11, -421815835), qt = kq(qt, Kt, bt, dt, tt[Wt + 15], 16, 530742520), bt = fq(bt, dt = kq(dt, qt, Kt, bt, tt[Wt + 2], 23, -995338651), qt, Kt, tt[Wt], 6, -198630844), Kt = fq(Kt, bt, dt, qt, tt[Wt + 7], 10, 1126891415), qt = fq(qt, Kt, bt, dt, tt[Wt + 14], 15, -1416354905), dt = fq(dt, qt, Kt, bt, tt[Wt + 5], 21, -57434055), bt = fq(bt, dt, qt, Kt, tt[Wt + 12], 6, 1700485571), Kt = fq(Kt, bt, dt, qt, tt[Wt + 3], 10, -1894986606), qt = fq(qt, Kt, bt, dt, tt[Wt + 10], 15, -1051523), dt = fq(dt, qt, Kt, bt, tt[Wt + 1], 21, -2054922799), bt = fq(bt, dt, qt, Kt, tt[Wt + 8], 6, 1873313359), Kt = fq(Kt, bt, dt, qt, tt[Wt + 15], 10, -30611744), qt = fq(qt, Kt, bt, dt, tt[Wt + 6], 15, -1560198380), dt = fq(dt, qt, Kt, bt, tt[Wt + 13], 21, 1309151649), bt = fq(bt, dt, qt, Kt, tt[Wt + 4], 6, -145523070), Kt = fq(Kt, bt, dt, qt, tt[Wt + 11], 10, -1120210379), qt = fq(qt, Kt, bt, dt, tt[Wt + 2], 15, 718787259), dt = fq(dt, qt, Kt, bt, tt[Wt + 9], 21, -343485551), bt = Eq(bt, Dt), dt = Eq(dt, Qt), qt = Eq(qt, Ct), Kt = Eq(Kt, Jt)
        }
        return [bt, dt, qt, Kt]
      }(function(tt) {
        if (0 === tt.length) return [];
        for (var jt = 8 * tt.length, bt = new Uint32Array(Xq(jt)), dt = 0; dt < jt; dt += 8) bt[dt >> 5] |= (255 & tt[dt / 8]) << dt % 32;
        return bt
      }(tt), 8 * tt.length))
    }));
    var wq = new Uint8Array(16);

    function Aq() {
      if (!uq && !(uq = "undefined" !== typeof crypto && crypto.getRandomValues && crypto.getRandomValues.bind(crypto) || "undefined" !== typeof msCrypto && "function" === typeof msCrypto.getRandomValues && msCrypto.getRandomValues.bind(msCrypto))) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
      return uq(wq)
    }

    function tK(tt, jt, bt) {
      var dt = (tt = tt || {}).random || (tt.rng || Aq)();
      if (dt[6] = 15 & dt[6] | 64, dt[8] = 63 & dt[8] | 128, jt) {
        bt = bt || 0;
        for (var qt = 0; qt < 16; ++qt) jt[bt + qt] = dt[qt];
        return jt
      }
      return Pq(dt)
    }

    function jK(tt, jt, bt, dt) {
      switch (tt) {
        case 0:
          return jt & bt ^ ~jt & dt;
        case 1:
        case 3:
          return jt ^ bt ^ dt;
        case 2:
          return jt & bt ^ jt & dt ^ bt & dt
      }
    }

    function bK(tt, jt) {
      return tt << jt | tt >>> 32 - jt
    }
    gq("v5", 80, (function(tt) {
      var jt = [1518500249, 1859775393, 2400959708, 3395469782],
        bt = [1732584193, 4023233417, 2562383102, 271733878, 3285377520];
      if ("string" === typeof tt) {
        var dt = unescape(encodeURIComponent(tt));
        tt = [];
        for (var qt = 0; qt < dt.length; ++qt) tt.push(dt.charCodeAt(qt))
      } else Array.isArray(tt) || (tt = Array.prototype.slice.call(tt));
      tt.push(128);
      for (var Kt = tt.length / 4 + 2, Wt = Math.ceil(Kt / 16), Dt = new Array(Wt), Qt = 0; Qt < Wt; ++Qt) {
        for (var Ct = new Uint32Array(16), Jt = 0; Jt < 16; ++Jt) Ct[Jt] = tt[64 * Qt + 4 * Jt] << 24 | tt[64 * Qt + 4 * Jt + 1] << 16 | tt[64 * Qt + 4 * Jt + 2] << 8 | tt[64 * Qt + 4 * Jt + 3];
        Dt[Qt] = Ct
      }
      Dt[Wt - 1][14] = 8 * (tt.length - 1) / Math.pow(2, 32), Dt[Wt - 1][14] = Math.floor(Dt[Wt - 1][14]), Dt[Wt - 1][15] = 8 * (tt.length - 1) & 4294967295;
      for (var Vt = 0; Vt < Wt; ++Vt) {
        for (var pt = new Uint32Array(80), It = 0; It < 16; ++It) pt[It] = Dt[Vt][It];
        for (var Tt = 16; Tt < 80; ++Tt) pt[Tt] = bK(pt[Tt - 3] ^ pt[Tt - 8] ^ pt[Tt - 14] ^ pt[Tt - 16], 1);
        for (var nt = bt[0], ot = bt[1], rt = bt[2], it = bt[3], Rt = bt[4], zt = 0; zt < 80; ++zt) {
          var lt = Math.floor(zt / 20),
            Bt = bK(nt, 5) + jK(lt, ot, rt, it) + Rt + jt[lt] + pt[zt] >>> 0;
          Rt = it, it = rt, rt = bK(ot, 30) >>> 0, ot = nt, nt = Bt
        }
        bt[0] = bt[0] + nt >>> 0, bt[1] = bt[1] + ot >>> 0, bt[2] = bt[2] + rt >>> 0, bt[3] = bt[3] + it >>> 0, bt[4] = bt[4] + Rt >>> 0
      }
      return [bt[0] >> 24 & 255, bt[0] >> 16 & 255, bt[0] >> 8 & 255, 255 & bt[0], bt[1] >> 24 & 255, bt[1] >> 16 & 255, bt[1] >> 8 & 255, 255 & bt[1], bt[2] >> 24 & 255, bt[2] >> 16 & 255, bt[2] >> 8 & 255, 255 & bt[2], bt[3] >> 24 & 255, bt[3] >> 16 & 255, bt[3] >> 8 & 255, 255 & bt[3], bt[4] >> 24 & 255, bt[4] >> 16 & 255, bt[4] >> 8 & 255, 255 & bt[4]]
    }));
    class dK extends Error {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(jt), this.code = tt, this.message = jt, this.name = "Discord SDK Error"
      }
    }
    const qK = ["log", "warn", "debug", "info", "error"];
    var KK;
    ! function(tt) {
      tt[tt.HANDSHAKE = 0] = "HANDSHAKE", tt[tt.FRAME = 1] = "FRAME", tt[tt.CLOSE = 2] = "CLOSE", tt[tt.HELLO = 3] = "HELLO"
    }(KK || (KK = {}));
    const WK = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class DK {
      getTransfer(tt) {
        var jt;
        switch (tt.cmd) {
          case kb.SUBSCRIBE:
          case kb.UNSUBSCRIBE:
            return;
          default:
            return null !== (jt = tt.transfer) && void 0 !== jt ? jt : void 0
        }
      }
      constructor(tt, jt) {
        var bt;
        if (this.eventBus = new Ct, this.source = null, this.sourceOrigin = "", this.pendingCommands = new Map, this.sendCommand = tt => {
            var jt;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const bt = tK();
            null === (jt = this.source) || void 0 === jt || jt.postMessage([KK.FRAME, Object.assign(Object.assign({}, tt), {
              nonce: bt
            })], this.sourceOrigin, this.getTransfer(tt));
            return new Promise(((tt, jt) => {
              this.pendingCommands.set(bt, {
                resolve: tt,
                reject: jt
              })
            }))
          }, this.commands = (bt = this.sendCommand, {
            authenticate: nq(bt),
            authorize: oq(bt),
            captureLog: rq(bt),
            encourageHardwareAcceleration: iq(bt),
            getChannel: eq(bt),
            getChannelPermissions: lq(bt),
            getEntitlements: Rq(bt),
            getPlatformBehaviors: Bq(bt),
            getSkus: zq(bt),
            openExternalLink: Yq(bt),
            openInviteDialog: Nq(bt),
            openShareMomentDialog: vq(bt),
            setActivity: Oq(bt),
            setConfig: Sq(bt),
            setOrientationLockState: Hq(bt),
            startPurchase: cq(bt),
            userSettingsGetLocale: sq(bt),
            initiateImageUpload: mq(bt),
            getInstanceConnectedParticipants: Uq(bt)
          }), this.handleMessage = tt => {
            if (!WK.has(tt.origin)) return;
            const jt = tt.data;
            if (!Array.isArray(jt)) return;
            const [bt, dt] = jt;
            switch (bt) {
              case KK.HELLO:
                return;
              case KK.CLOSE:
                return this.handleClose(dt);
              case KK.HANDSHAKE:
                return this.handleHandshake();
              case KK.FRAME:
                return this.handleFrame(dt);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = tt, this.configuration = null !== jt && void 0 !== jt ? jt : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.platform = Ub.DESKTOP, this.guildId = null, void(this.channelId = null);
        const dt = new URLSearchParams(this._getSearch()),
          qt = dt.get("frame_id");
        if (!qt) throw new Error("frame_id query param is not defined");
        this.frameId = qt;
        const Kt = dt.get("instance_id");
        if (!Kt) throw new Error("instance_id query param is not defined");
        this.instanceId = Kt;
        const Wt = dt.get("platform");
        if (!Wt) throw new Error("platform query param is not defined");
        if (Wt !== Ub.DESKTOP && Wt !== Ub.MOBILE) throw new Error(`Invalid query param "platform" of "${Wt}". Valid values are "${Ub.DESKTOP}" or "${Ub.MOBILE}"`);
        this.platform = Wt, this.guildId = dt.get("guild_id"), this.channelId = dt.get("channel_id"), [this.source, this.sourceOrigin] = function() {
          var tt;
          return [null !== (tt = window.parent.opener) && void 0 !== tt ? tt : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(tt, jt) {
        var bt;
        window.removeEventListener("message", this.handleMessage);
        const dt = tK();
        null === (bt = this.source) || void 0 === bt || bt.postMessage([KK.CLOSE, {
          code: tt,
          message: jt,
          nonce: dt
        }], this.sourceOrigin)
      }
      async subscribe(tt, jt) {
        for (var bt = arguments.length, dt = new Array(bt > 2 ? bt - 2 : 0), qt = 2; qt < bt; qt++) dt[qt - 2] = arguments[qt];
        const [Kt] = dt, Wt = this.eventBus.listenerCount(tt), Dt = this.eventBus.on(tt, jt);
        return Object.values(Gd).includes(tt) && tt !== Gd.READY && 0 === Wt && await this.sendCommand({
          cmd: kb.SUBSCRIBE,
          args: Kt,
          evt: tt
        }), Dt
      }
      async unsubscribe(tt, jt) {
        for (var bt = arguments.length, dt = new Array(bt > 2 ? bt - 2 : 0), qt = 2; qt < bt; qt++) dt[qt - 2] = arguments[qt];
        const [Kt] = dt;
        return tt !== Gd.READY && 1 === this.eventBus.listenerCount(tt) && await this.sendCommand({
          cmd: kb.UNSUBSCRIBE,
          evt: tt,
          args: Kt
        }), this.eventBus.off(tt, jt)
      }
      async ready() {
        this.isReady || await new Promise((tt => {
          this.eventBus.once(Gd.READY, tt)
        }))
      }
      handshake() {
        var tt;
        null === (tt = this.source) || void 0 === tt || tt.postMessage([KK.HANDSHAKE, {
          v: 1,
          encoding: "json",
          client_id: this.clientId,
          frame_id: this.frameId
        }], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(Gd.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const tt = (tt, jt) => {
          this.commands.captureLog({
            level: tt,
            message: jt
          })
        };
        qK.forEach((jt => {
          ! function(tt, jt, bt) {
            const dt = tt[jt],
              qt = tt;
            dt && (tt[jt] = function() {
              const tt = [].slice.call(arguments),
                Kt = "" + tt.join(" ");
              bt(jt, Kt), dt.apply(qt, tt)
            })
          }(console, jt, tt)
        }))
      }
      handleClose(tt) {
        Jq.parse(tt)
      }
      handleHandshake() {}
      handleFrame(tt) {
        var jt, bt;
        let dt;
        try {
          dt = pq(tt)
        } catch (qt) {
          return console.error("Failed to parse", tt), void console.error(qt)
        }
        if ("DISPATCH" === dt.cmd) this.eventBus.emit(dt.evt, dt.data);
        else {
          if (dt.evt === Ud) {
            if (null != dt.nonce) return null === (jt = this.pendingCommands.get(dt.nonce)) || void 0 === jt || jt.reject(dt.data), void this.pendingCommands.delete(dt.nonce);
            this.eventBus.emit("error", new dK(dt.data.code, dt.data.message))
          }
          if (null == dt.nonce) return void console.error("Missing nonce", tt);
          null === (bt = this.pendingCommands.get(dt.nonce)) || void 0 === bt || bt.resolve(dt), this.pendingCommands.delete(dt.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var aK, QK = 1e9,
      CK = !0,
      JK = "[DecimalError] ",
      VK = JK + "Invalid argument: ",
      pK = JK + "Exponent out of range: ",
      IK = Math.floor,
      TK = Math.pow,
      nK = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      oK = 1e7,
      rK = 9007199254740991,
      iK = IK(1286742750677284.5),
      RK = {};

    function zK(tt, jt) {
      var bt, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt = tt.constructor,
        Vt = Jt.precision;
      if (!tt.s || !jt.s) return jt.s || (jt = new Jt(tt)), CK ? cK(jt, Vt) : jt;
      if (Qt = tt.d, Ct = jt.d, Wt = tt.e, qt = jt.e, Qt = Qt.slice(), Kt = Wt - qt) {
        for (Kt < 0 ? (dt = Qt, Kt = -Kt, Dt = Ct.length) : (dt = Ct, qt = Wt, Dt = Qt.length), Kt > (Dt = (Wt = Math.ceil(Vt / 7)) > Dt ? Wt + 1 : Dt + 1) && (Kt = Dt, dt.length = 1), dt.reverse(); Kt--;) dt.push(0);
        dt.reverse()
      }
      for ((Dt = Qt.length) - (Kt = Ct.length) < 0 && (Kt = Dt, dt = Ct, Ct = Qt, Qt = dt), bt = 0; Kt;) bt = (Qt[--Kt] = Qt[Kt] + Ct[Kt] + bt) / oK | 0, Qt[Kt] %= oK;
      for (bt && (Qt.unshift(bt), ++qt), Dt = Qt.length; 0 == Qt[--Dt];) Qt.pop();
      return jt.d = Qt, jt.e = qt, CK ? cK(jt, Vt) : jt
    }

    function lK(tt, jt, bt) {
      if (tt !== ~~tt || tt < jt || tt > bt) throw Error(VK + tt)
    }

    function BK(tt) {
      var jt, bt, dt, qt = tt.length - 1,
        Kt = "",
        Wt = tt[0];
      if (qt > 0) {
        for (Kt += Wt, jt = 1; jt < qt; jt++)(bt = 7 - (dt = tt[jt] + "").length) && (Kt += SK(bt)), Kt += dt;
        (bt = 7 - (dt = (Wt = tt[jt]) + "").length) && (Kt += SK(bt))
      } else if (0 === Wt) return "0";
      for (; Wt % 10 === 0;) Wt /= 10;
      return Kt + Wt
    }
    RK.absoluteValue = RK.abs = function() {
      var tt = new this.constructor(this);
      return tt.s && (tt.s = 1), tt
    }, RK.comparedTo = RK.cmp = function(tt) {
      var jt, bt, dt, qt, Kt = this;
      if (tt = new Kt.constructor(tt), Kt.s !== tt.s) return Kt.s || -tt.s;
      if (Kt.e !== tt.e) return Kt.e > tt.e ^ Kt.s < 0 ? 1 : -1;
      for (jt = 0, bt = (dt = Kt.d.length) < (qt = tt.d.length) ? dt : qt; jt < bt; ++jt)
        if (Kt.d[jt] !== tt.d[jt]) return Kt.d[jt] > tt.d[jt] ^ Kt.s < 0 ? 1 : -1;
      return dt === qt ? 0 : dt > qt ^ Kt.s < 0 ? 1 : -1
    }, RK.decimalPlaces = RK.dp = function() {
      var tt = this,
        jt = tt.d.length - 1,
        bt = 7 * (jt - tt.e);
      if (jt = tt.d[jt])
        for (; jt % 10 == 0; jt /= 10) bt--;
      return bt < 0 ? 0 : bt
    }, RK.dividedBy = RK.div = function(tt) {
      return YK(this, new this.constructor(tt))
    }, RK.dividedToIntegerBy = RK.idiv = function(tt) {
      var jt = this.constructor;
      return cK(YK(this, new jt(tt), 0, 1), jt.precision)
    }, RK.equals = RK.eq = function(tt) {
      return !this.cmp(tt)
    }, RK.exponent = function() {
      return vK(this)
    }, RK.greaterThan = RK.gt = function(tt) {
      return this.cmp(tt) > 0
    }, RK.greaterThanOrEqualTo = RK.gte = function(tt) {
      return this.cmp(tt) >= 0
    }, RK.isInteger = RK.isint = function() {
      return this.e > this.d.length - 2
    }, RK.isNegative = RK.isneg = function() {
      return this.s < 0
    }, RK.isPositive = RK.ispos = function() {
      return this.s > 0
    }, RK.isZero = function() {
      return 0 === this.s
    }, RK.lessThan = RK.lt = function(tt) {
      return this.cmp(tt) < 0
    }, RK.lessThanOrEqualTo = RK.lte = function(tt) {
      return this.cmp(tt) < 1
    }, RK.logarithm = RK.log = function(tt) {
      var jt, bt = this,
        dt = bt.constructor,
        qt = dt.precision,
        Kt = qt + 5;
      if (void 0 === tt) tt = new dt(10);
      else if ((tt = new dt(tt)).s < 1 || tt.eq(aK)) throw Error(JK + "NaN");
      if (bt.s < 1) throw Error(JK + (bt.s ? "NaN" : "-Infinity"));
      return bt.eq(aK) ? new dt(0) : (CK = !1, jt = YK(MK(bt, Kt), MK(tt, Kt), Kt), CK = !0, cK(jt, qt))
    }, RK.minus = RK.sub = function(tt) {
      var jt = this;
      return tt = new jt.constructor(tt), jt.s == tt.s ? sK(jt, tt) : zK(jt, (tt.s = -tt.s, tt))
    }, RK.modulo = RK.mod = function(tt) {
      var jt, bt = this,
        dt = bt.constructor,
        qt = dt.precision;
      if (!(tt = new dt(tt)).s) throw Error(JK + "NaN");
      return bt.s ? (CK = !1, jt = YK(bt, tt, 0, 1).times(tt), CK = !0, bt.minus(jt)) : cK(new dt(bt), qt)
    }, RK.naturalExponential = RK.exp = function() {
      return NK(this)
    }, RK.naturalLogarithm = RK.ln = function() {
      return MK(this)
    }, RK.negated = RK.neg = function() {
      var tt = new this.constructor(this);
      return tt.s = -tt.s || 0, tt
    }, RK.plus = RK.add = function(tt) {
      var jt = this;
      return tt = new jt.constructor(tt), jt.s == tt.s ? zK(jt, tt) : sK(jt, (tt.s = -tt.s, tt))
    }, RK.precision = RK.sd = function(tt) {
      var jt, bt, dt, qt = this;
      if (void 0 !== tt && tt !== !!tt && 1 !== tt && 0 !== tt) throw Error(VK + tt);
      if (jt = vK(qt) + 1, bt = 7 * (dt = qt.d.length - 1) + 1, dt = qt.d[dt]) {
        for (; dt % 10 == 0; dt /= 10) bt--;
        for (dt = qt.d[0]; dt >= 10; dt /= 10) bt++
      }
      return tt && jt > bt ? jt : bt
    }, RK.squareRoot = RK.sqrt = function() {
      var tt, jt, bt, dt, qt, Kt, Wt, Dt = this,
        Qt = Dt.constructor;
      if (Dt.s < 1) {
        if (!Dt.s) return new Qt(0);
        throw Error(JK + "NaN")
      }
      for (tt = vK(Dt), CK = !1, 0 == (qt = Math.sqrt(+Dt)) || qt == 1 / 0 ? (((jt = BK(Dt.d)).length + tt) % 2 == 0 && (jt += "0"), qt = Math.sqrt(jt), tt = IK((tt + 1) / 2) - (tt < 0 || tt % 2), dt = new Qt(jt = qt == 1 / 0 ? "1e" + tt : (jt = qt.toExponential()).slice(0, jt.indexOf("e") + 1) + tt)) : dt = new Qt(qt.toString()), qt = Wt = (bt = Qt.precision) + 3;;)
        if (dt = (Kt = dt).plus(YK(Dt, Kt, Wt + 2)).times(.5), BK(Kt.d).slice(0, Wt) === (jt = BK(dt.d)).slice(0, Wt)) {
          if (jt = jt.slice(Wt - 3, Wt + 1), qt == Wt && "4999" == jt) {
            if (cK(Kt, bt + 1, 0), Kt.times(Kt).eq(Dt)) {
              dt = Kt;
              break
            }
          } else if ("9999" != jt) break;
          Wt += 4
        } return CK = !0, cK(dt, bt)
    }, RK.times = RK.mul = function(tt) {
      var jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt = this,
        Vt = Jt.constructor,
        pt = Jt.d,
        It = (tt = new Vt(tt)).d;
      if (!Jt.s || !tt.s) return new Vt(0);
      for (tt.s *= Jt.s, bt = Jt.e + tt.e, (Qt = pt.length) < (Ct = It.length) && (Kt = pt, pt = It, It = Kt, Wt = Qt, Qt = Ct, Ct = Wt), Kt = [], dt = Wt = Qt + Ct; dt--;) Kt.push(0);
      for (dt = Ct; --dt >= 0;) {
        for (jt = 0, qt = Qt + dt; qt > dt;) Dt = Kt[qt] + It[dt] * pt[qt - dt - 1] + jt, Kt[qt--] = Dt % oK | 0, jt = Dt / oK | 0;
        Kt[qt] = (Kt[qt] + jt) % oK | 0
      }
      for (; !Kt[--Wt];) Kt.pop();
      return jt ? ++bt : Kt.shift(), tt.d = Kt, tt.e = bt, CK ? cK(tt, Vt.precision) : tt
    }, RK.toDecimalPlaces = RK.todp = function(tt, jt) {
      var bt = this,
        dt = bt.constructor;
      return bt = new dt(bt), void 0 === tt ? bt : (lK(tt, 0, QK), void 0 === jt ? jt = dt.rounding : lK(jt, 0, 8), cK(bt, tt + vK(bt) + 1, jt))
    }, RK.toExponential = function(tt, jt) {
      var bt, dt = this,
        qt = dt.constructor;
      return void 0 === tt ? bt = mK(dt, !0) : (lK(tt, 0, QK), void 0 === jt ? jt = qt.rounding : lK(jt, 0, 8), bt = mK(dt = cK(new qt(dt), tt + 1, jt), !0, tt + 1)), bt
    }, RK.toFixed = function(tt, jt) {
      var bt, dt, qt = this,
        Kt = qt.constructor;
      return void 0 === tt ? mK(qt) : (lK(tt, 0, QK), void 0 === jt ? jt = Kt.rounding : lK(jt, 0, 8), bt = mK((dt = cK(new Kt(qt), tt + vK(qt) + 1, jt)).abs(), !1, tt + vK(dt) + 1), qt.isneg() && !qt.isZero() ? "-" + bt : bt)
    }, RK.toInteger = RK.toint = function() {
      var tt = this,
        jt = tt.constructor;
      return cK(new jt(tt), vK(tt) + 1, jt.rounding)
    }, RK.toNumber = function() {
      return +this
    }, RK.toPower = RK.pow = function(tt) {
      var jt, bt, dt, qt, Kt, Wt, Dt = this,
        Qt = Dt.constructor,
        Ct = +(tt = new Qt(tt));
      if (!tt.s) return new Qt(aK);
      if (!(Dt = new Qt(Dt)).s) {
        if (tt.s < 1) throw Error(JK + "Infinity");
        return Dt
      }
      if (Dt.eq(aK)) return Dt;
      if (dt = Qt.precision, tt.eq(aK)) return cK(Dt, dt);
      if (Wt = (jt = tt.e) >= (bt = tt.d.length - 1), Kt = Dt.s, Wt) {
        if ((bt = Ct < 0 ? -Ct : Ct) <= rK) {
          for (qt = new Qt(aK), jt = Math.ceil(dt / 7 + 4), CK = !1; bt % 2 && eK((qt = qt.times(Dt)).d, jt), 0 !== (bt = IK(bt / 2));) eK((Dt = Dt.times(Dt)).d, jt);
          return CK = !0, tt.s < 0 ? new Qt(aK).div(qt) : cK(qt, dt)
        }
      } else if (Kt < 0) throw Error(JK + "NaN");
      return Kt = Kt < 0 && 1 & tt.d[Math.max(jt, bt)] ? -1 : 1, Dt.s = 1, CK = !1, qt = tt.times(MK(Dt, dt + 12)), CK = !0, (qt = NK(qt)).s = Kt, qt
    }, RK.toPrecision = function(tt, jt) {
      var bt, dt, qt = this,
        Kt = qt.constructor;
      return void 0 === tt ? dt = mK(qt, (bt = vK(qt)) <= Kt.toExpNeg || bt >= Kt.toExpPos) : (lK(tt, 1, QK), void 0 === jt ? jt = Kt.rounding : lK(jt, 0, 8), dt = mK(qt = cK(new Kt(qt), tt, jt), tt <= (bt = vK(qt)) || bt <= Kt.toExpNeg, tt)), dt
    }, RK.toSignificantDigits = RK.tosd = function(tt, jt) {
      var bt = this.constructor;
      return void 0 === tt ? (tt = bt.precision, jt = bt.rounding) : (lK(tt, 1, QK), void 0 === jt ? jt = bt.rounding : lK(jt, 0, 8)), cK(new bt(this), tt, jt)
    }, RK.toString = RK.valueOf = RK.val = RK.toJSON = RK[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var tt = this,
        jt = vK(tt),
        bt = tt.constructor;
      return mK(tt, jt <= bt.toExpNeg || jt >= bt.toExpPos)
    };
    var YK = function() {
      function tt(tt, jt) {
        var bt, dt = 0,
          qt = tt.length;
        for (tt = tt.slice(); qt--;) bt = tt[qt] * jt + dt, tt[qt] = bt % oK | 0, dt = bt / oK | 0;
        return dt && tt.unshift(dt), tt
      }

      function jt(tt, jt, bt, dt) {
        var qt, Kt;
        if (bt != dt) Kt = bt > dt ? 1 : -1;
        else
          for (qt = Kt = 0; qt < bt; qt++)
            if (tt[qt] != jt[qt]) {
              Kt = tt[qt] > jt[qt] ? 1 : -1;
              break
            } return Kt
      }

      function bt(tt, jt, bt) {
        for (var dt = 0; bt--;) tt[bt] -= dt, dt = tt[bt] < jt[bt] ? 1 : 0, tt[bt] = dt * oK + tt[bt] - jt[bt];
        for (; !tt[0] && tt.length > 1;) tt.shift()
      }
      return function(dt, qt, Kt, Wt) {
        var Dt, Qt, Ct, Jt, Vt, pt, It, Tt, nt, ot, rt, it, Rt, zt, lt, Bt, Yt, Nt, vt = dt.constructor,
          Ot = dt.s == qt.s ? 1 : -1,
          St = dt.d,
          Mt = qt.d;
        if (!dt.s) return new vt(dt);
        if (!qt.s) throw Error(JK + "Division by zero");
        for (Qt = dt.e - qt.e, Yt = Mt.length, lt = St.length, Tt = (It = new vt(Ot)).d = [], Ct = 0; Mt[Ct] == (St[Ct] || 0);) ++Ct;
        if (Mt[Ct] > (St[Ct] || 0) && --Qt, (it = null == Kt ? Kt = vt.precision : Wt ? Kt + (vK(dt) - vK(qt)) + 1 : Kt) < 0) return new vt(0);
        if (it = it / 7 + 2 | 0, Ct = 0, 1 == Yt)
          for (Jt = 0, Mt = Mt[0], it++;
            (Ct < lt || Jt) && it--; Ct++) Rt = Jt * oK + (St[Ct] || 0), Tt[Ct] = Rt / Mt | 0, Jt = Rt % Mt | 0;
        else {
          for ((Jt = oK / (Mt[0] + 1) | 0) > 1 && (Mt = tt(Mt, Jt), St = tt(St, Jt), Yt = Mt.length, lt = St.length), zt = Yt, ot = (nt = St.slice(0, Yt)).length; ot < Yt;) nt[ot++] = 0;
          (Nt = Mt.slice()).unshift(0), Bt = Mt[0], Mt[1] >= oK / 2 && ++Bt;
          do {
            Jt = 0, (Dt = jt(Mt, nt, Yt, ot)) < 0 ? (rt = nt[0], Yt != ot && (rt = rt * oK + (nt[1] || 0)), (Jt = rt / Bt | 0) > 1 ? (Jt >= oK && (Jt = oK - 1), 1 == (Dt = jt(Vt = tt(Mt, Jt), nt, pt = Vt.length, ot = nt.length)) && (Jt--, bt(Vt, Yt < pt ? Nt : Mt, pt))) : (0 == Jt && (Dt = Jt = 1), Vt = Mt.slice()), (pt = Vt.length) < ot && Vt.unshift(0), bt(nt, Vt, ot), -1 == Dt && (Dt = jt(Mt, nt, Yt, ot = nt.length)) < 1 && (Jt++, bt(nt, Yt < ot ? Nt : Mt, ot)), ot = nt.length) : 0 === Dt && (Jt++, nt = [0]), Tt[Ct++] = Jt, Dt && nt[0] ? nt[ot++] = St[zt] || 0 : (nt = [St[zt]], ot = 1)
          } while ((zt++ < lt || void 0 !== nt[0]) && it--)
        }
        return Tt[0] || Tt.shift(), It.e = Qt, cK(It, Wt ? Kt + vK(It) + 1 : Kt)
      }
    }();

    function NK(tt, jt) {
      var bt, dt, qt, Kt, Wt, Dt = 0,
        Qt = 0,
        Ct = tt.constructor,
        Jt = Ct.precision;
      if (vK(tt) > 16) throw Error(pK + vK(tt));
      if (!tt.s) return new Ct(aK);
      for (null == jt ? (CK = !1, Wt = Jt) : Wt = jt, Kt = new Ct(.03125); tt.abs().gte(.1);) tt = tt.times(Kt), Qt += 5;
      for (Wt += Math.log(TK(2, Qt)) / Math.LN10 * 2 + 5 | 0, bt = dt = qt = new Ct(aK), Ct.precision = Wt;;) {
        if (dt = cK(dt.times(tt), Wt), bt = bt.times(++Dt), BK((Kt = qt.plus(YK(dt, bt, Wt))).d).slice(0, Wt) === BK(qt.d).slice(0, Wt)) {
          for (; Qt--;) qt = cK(qt.times(qt), Wt);
          return Ct.precision = Jt, null == jt ? (CK = !0, cK(qt, Jt)) : qt
        }
        qt = Kt
      }
    }

    function vK(tt) {
      for (var jt = 7 * tt.e, bt = tt.d[0]; bt >= 10; bt /= 10) jt++;
      return jt
    }

    function OK(tt, jt, bt) {
      if (jt > tt.LN10.sd()) throw CK = !0, bt && (tt.precision = bt), Error(JK + "LN10 precision limit exceeded");
      return cK(new tt(tt.LN10), jt)
    }

    function SK(tt) {
      for (var jt = ""; tt--;) jt += "0";
      return jt
    }

    function MK(tt, jt) {
      var bt, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt, Vt = 1,
        pt = tt,
        It = pt.d,
        Tt = pt.constructor,
        nt = Tt.precision;
      if (pt.s < 1) throw Error(JK + (pt.s ? "NaN" : "-Infinity"));
      if (pt.eq(aK)) return new Tt(0);
      if (null == jt ? (CK = !1, Ct = nt) : Ct = jt, pt.eq(10)) return null == jt && (CK = !0), OK(Tt, Ct);
      if (Ct += 10, Tt.precision = Ct, dt = (bt = BK(It)).charAt(0), Kt = vK(pt), !(Math.abs(Kt) < 15e14)) return Qt = OK(Tt, Ct + 2, nt).times(Kt + ""), pt = MK(new Tt(dt + "." + bt.slice(1)), Ct - 10).plus(Qt), Tt.precision = nt, null == jt ? (CK = !0, cK(pt, nt)) : pt;
      for (; dt < 7 && 1 != dt || 1 == dt && bt.charAt(1) > 3;) dt = (bt = BK((pt = pt.times(tt)).d)).charAt(0), Vt++;
      for (Kt = vK(pt), dt > 1 ? (pt = new Tt("0." + bt), Kt++) : pt = new Tt(dt + "." + bt.slice(1)), Dt = Wt = pt = YK(pt.minus(aK), pt.plus(aK), Ct), Jt = cK(pt.times(pt), Ct), qt = 3;;) {
        if (Wt = cK(Wt.times(Jt), Ct), BK((Qt = Dt.plus(YK(Wt, new Tt(qt), Ct))).d).slice(0, Ct) === BK(Dt.d).slice(0, Ct)) return Dt = Dt.times(2), 0 !== Kt && (Dt = Dt.plus(OK(Tt, Ct + 2, nt).times(Kt + ""))), Dt = YK(Dt, new Tt(Vt), Ct), Tt.precision = nt, null == jt ? (CK = !0, cK(Dt, nt)) : Dt;
        Dt = Qt, qt += 2
      }
    }

    function HK(tt, jt) {
      var bt, dt, qt;
      for ((bt = jt.indexOf(".")) > -1 && (jt = jt.replace(".", "")), (dt = jt.search(/e/i)) > 0 ? (bt < 0 && (bt = dt), bt += +jt.slice(dt + 1), jt = jt.substring(0, dt)) : bt < 0 && (bt = jt.length), dt = 0; 48 === jt.charCodeAt(dt);) ++dt;
      for (qt = jt.length; 48 === jt.charCodeAt(qt - 1);) --qt;
      if (jt = jt.slice(dt, qt)) {
        if (qt -= dt, bt = bt - dt - 1, tt.e = IK(bt / 7), tt.d = [], dt = (bt + 1) % 7, bt < 0 && (dt += 7), dt < qt) {
          for (dt && tt.d.push(+jt.slice(0, dt)), qt -= 7; dt < qt;) tt.d.push(+jt.slice(dt, dt += 7));
          dt = 7 - (jt = jt.slice(dt)).length
        } else dt -= qt;
        for (; dt--;) jt += "0";
        if (tt.d.push(+jt), CK && (tt.e > iK || tt.e < -iK)) throw Error(pK + bt)
      } else tt.s = 0, tt.e = 0, tt.d = [0];
      return tt
    }

    function cK(tt, jt, bt) {
      var dt, qt, Kt, Wt, Dt, Qt, Ct, Jt, Vt = tt.d;
      for (Wt = 1, Kt = Vt[0]; Kt >= 10; Kt /= 10) Wt++;
      if ((dt = jt - Wt) < 0) dt += 7, qt = jt, Ct = Vt[Jt = 0];
      else {
        if ((Jt = Math.ceil((dt + 1) / 7)) >= (Kt = Vt.length)) return tt;
        for (Ct = Kt = Vt[Jt], Wt = 1; Kt >= 10; Kt /= 10) Wt++;
        qt = (dt %= 7) - 7 + Wt
      }
      if (void 0 !== bt && (Dt = Ct / (Kt = TK(10, Wt - qt - 1)) % 10 | 0, Qt = jt < 0 || void 0 !== Vt[Jt + 1] || Ct % Kt, Qt = bt < 4 ? (Dt || Qt) && (0 == bt || bt == (tt.s < 0 ? 3 : 2)) : Dt > 5 || 5 == Dt && (4 == bt || Qt || 6 == bt && (dt > 0 ? qt > 0 ? Ct / TK(10, Wt - qt) : 0 : Vt[Jt - 1]) % 10 & 1 || bt == (tt.s < 0 ? 8 : 7))), jt < 1 || !Vt[0]) return Qt ? (Kt = vK(tt), Vt.length = 1, jt = jt - Kt - 1, Vt[0] = TK(10, (7 - jt % 7) % 7), tt.e = IK(-jt / 7) || 0) : (Vt.length = 1, Vt[0] = tt.e = tt.s = 0), tt;
      if (0 == dt ? (Vt.length = Jt, Kt = 1, Jt--) : (Vt.length = Jt + 1, Kt = TK(10, 7 - dt), Vt[Jt] = qt > 0 ? (Ct / TK(10, Wt - qt) % TK(10, qt) | 0) * Kt : 0), Qt)
        for (;;) {
          if (0 == Jt) {
            (Vt[0] += Kt) == oK && (Vt[0] = 1, ++tt.e);
            break
          }
          if (Vt[Jt] += Kt, Vt[Jt] != oK) break;
          Vt[Jt--] = 0, Kt = 1
        }
      for (dt = Vt.length; 0 === Vt[--dt];) Vt.pop();
      if (CK && (tt.e > iK || tt.e < -iK)) throw Error(pK + vK(tt));
      return tt
    }

    function sK(tt, jt) {
      var bt, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt, Vt, pt = tt.constructor,
        It = pt.precision;
      if (!tt.s || !jt.s) return jt.s ? jt.s = -jt.s : jt = new pt(tt), CK ? cK(jt, It) : jt;
      if (Qt = tt.d, Vt = jt.d, dt = jt.e, Ct = tt.e, Qt = Qt.slice(), Wt = Ct - dt) {
        for ((Jt = Wt < 0) ? (bt = Qt, Wt = -Wt, Dt = Vt.length) : (bt = Vt, dt = Ct, Dt = Qt.length), Wt > (qt = Math.max(Math.ceil(It / 7), Dt) + 2) && (Wt = qt, bt.length = 1), bt.reverse(), qt = Wt; qt--;) bt.push(0);
        bt.reverse()
      } else {
        for ((Jt = (qt = Qt.length) < (Dt = Vt.length)) && (Dt = qt), qt = 0; qt < Dt; qt++)
          if (Qt[qt] != Vt[qt]) {
            Jt = Qt[qt] < Vt[qt];
            break
          } Wt = 0
      }
      for (Jt && (bt = Qt, Qt = Vt, Vt = bt, jt.s = -jt.s), Dt = Qt.length, qt = Vt.length - Dt; qt > 0; --qt) Qt[Dt++] = 0;
      for (qt = Vt.length; qt > Wt;) {
        if (Qt[--qt] < Vt[qt]) {
          for (Kt = qt; Kt && 0 === Qt[--Kt];) Qt[Kt] = oK - 1;
          --Qt[Kt], Qt[qt] += oK
        }
        Qt[qt] -= Vt[qt]
      }
      for (; 0 === Qt[--Dt];) Qt.pop();
      for (; 0 === Qt[0]; Qt.shift()) --dt;
      return Qt[0] ? (jt.d = Qt, jt.e = dt, CK ? cK(jt, It) : jt) : new pt(0)
    }

    function mK(tt, jt, bt) {
      var dt, qt = vK(tt),
        Kt = BK(tt.d),
        Wt = Kt.length;
      return jt ? (bt && (dt = bt - Wt) > 0 ? Kt = Kt.charAt(0) + "." + Kt.slice(1) + SK(dt) : Wt > 1 && (Kt = Kt.charAt(0) + "." + Kt.slice(1)), Kt = Kt + (qt < 0 ? "e" : "e+") + qt) : qt < 0 ? (Kt = "0." + SK(-qt - 1) + Kt, bt && (dt = bt - Wt) > 0 && (Kt += SK(dt))) : qt >= Wt ? (Kt += SK(qt + 1 - Wt), bt && (dt = bt - qt - 1) > 0 && (Kt = Kt + "." + SK(dt))) : ((dt = qt + 1) < Wt && (Kt = Kt.slice(0, dt) + "." + Kt.slice(dt)), bt && (dt = bt - Wt) > 0 && (qt + 1 === Wt && (Kt += "."), Kt += SK(dt))), tt.s < 0 ? "-" + Kt : Kt
    }

    function eK(tt, jt) {
      if (tt.length > jt) return tt.length = jt, !0
    }

    function UK(tt) {
      if (!tt || "object" !== typeof tt) throw Error(JK + "Object expected");
      var jt, bt, dt, qt = ["precision", 1, QK, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (jt = 0; jt < qt.length; jt += 3)
        if (void 0 !== (dt = tt[bt = qt[jt]])) {
          if (!(IK(dt) === dt && dt >= qt[jt + 1] && dt <= qt[jt + 2])) throw Error(VK + bt + ": " + dt);
          this[bt] = dt
        } if (void 0 !== (dt = tt[bt = "LN10"])) {
        if (dt != Math.LN10) throw Error(VK + bt + ": " + dt);
        this[bt] = new this(dt)
      }
      return this
    }
    var GK = function tt(jt) {
      var bt, dt, qt;

      function Kt(tt) {
        var jt = this;
        if (!(jt instanceof Kt)) return new Kt(tt);
        if (jt.constructor = Kt, tt instanceof Kt) return jt.s = tt.s, jt.e = tt.e, void(jt.d = (tt = tt.d) ? tt.slice() : tt);
        if ("number" === typeof tt) {
          if (0 * tt !== 0) throw Error(VK + tt);
          if (tt > 0) jt.s = 1;
          else {
            if (!(tt < 0)) return jt.s = 0, jt.e = 0, void(jt.d = [0]);
            tt = -tt, jt.s = -1
          }
          return tt === ~~tt && tt < 1e7 ? (jt.e = 0, void(jt.d = [tt])) : HK(jt, tt.toString())
        }
        if ("string" !== typeof tt) throw Error(VK + tt);
        if (45 === tt.charCodeAt(0) ? (tt = tt.slice(1), jt.s = -1) : jt.s = 1, !nK.test(tt)) throw Error(VK + tt);
        HK(jt, tt)
      }
      if (Kt.prototype = RK, Kt.ROUND_UP = 0, Kt.ROUND_DOWN = 1, Kt.ROUND_CEIL = 2, Kt.ROUND_FLOOR = 3, Kt.ROUND_HALF_UP = 4, Kt.ROUND_HALF_DOWN = 5, Kt.ROUND_HALF_EVEN = 6, Kt.ROUND_HALF_CEIL = 7, Kt.ROUND_HALF_FLOOR = 8, Kt.clone = tt, Kt.config = Kt.set = UK, void 0 === jt && (jt = {}), jt)
        for (qt = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], bt = 0; bt < qt.length;) jt.hasOwnProperty(dt = qt[bt++]) || (jt[dt] = this[dt]);
      return Kt.config(jt), Kt
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    aK = new GK(1);
    var xK;
    ! function(tt) {
      tt.AED = "aed", tt.AFN = "afn", tt.ALL = "all", tt.AMD = "amd", tt.ANG = "ang", tt.AOA = "aoa", tt.ARS = "ars", tt.AUD = "aud", tt.AWG = "awg", tt.AZN = "azn", tt.BAM = "bam", tt.BBD = "bbd", tt.BDT = "bdt", tt.BGN = "bgn", tt.BHD = "bhd", tt.BIF = "bif", tt.BMD = "bmd", tt.BND = "bnd", tt.BOB = "bob", tt.BOV = "bov", tt.BRL = "brl", tt.BSD = "bsd", tt.BTN = "btn", tt.BWP = "bwp", tt.BYN = "byn", tt.BYR = "byr", tt.BZD = "bzd", tt.CAD = "cad", tt.CDF = "cdf", tt.CHE = "che", tt.CHF = "chf", tt.CHW = "chw", tt.CLF = "clf", tt.CLP = "clp", tt.CNY = "cny", tt.COP = "cop", tt.COU = "cou", tt.CRC = "crc", tt.CUC = "cuc", tt.CUP = "cup", tt.CVE = "cve", tt.CZK = "czk", tt.DJF = "djf", tt.DKK = "dkk", tt.DOP = "dop", tt.DZD = "dzd", tt.EGP = "egp", tt.ERN = "ern", tt.ETB = "etb", tt.EUR = "eur", tt.FJD = "fjd", tt.FKP = "fkp", tt.GBP = "gbp", tt.GEL = "gel", tt.GHS = "ghs", tt.GIP = "gip", tt.GMD = "gmd", tt.GNF = "gnf", tt.GTQ = "gtq", tt.GYD = "gyd", tt.HKD = "hkd", tt.HNL = "hnl", tt.HRK = "hrk", tt.HTG = "htg", tt.HUF = "huf", tt.IDR = "idr", tt.ILS = "ils", tt.INR = "inr", tt.IQD = "iqd", tt.IRR = "irr", tt.ISK = "isk", tt.JMD = "jmd", tt.JOD = "jod", tt.JPY = "jpy", tt.KES = "kes", tt.KGS = "kgs", tt.KHR = "khr", tt.KMF = "kmf", tt.KPW = "kpw", tt.KRW = "krw", tt.KWD = "kwd", tt.KYD = "kyd", tt.KZT = "kzt", tt.LAK = "lak", tt.LBP = "lbp", tt.LKR = "lkr", tt.LRD = "lrd", tt.LSL = "lsl", tt.LTL = "ltl", tt.LVL = "lvl", tt.LYD = "lyd", tt.MAD = "mad", tt.MDL = "mdl", tt.MGA = "mga", tt.MKD = "mkd", tt.MMK = "mmk", tt.MNT = "mnt", tt.MOP = "mop", tt.MRO = "mro", tt.MUR = "mur", tt.MVR = "mvr", tt.MWK = "mwk", tt.MXN = "mxn", tt.MXV = "mxv", tt.MYR = "myr", tt.MZN = "mzn", tt.NAD = "nad", tt.NGN = "ngn", tt.NIO = "nio", tt.NOK = "nok", tt.NPR = "npr", tt.NZD = "nzd", tt.OMR = "omr", tt.PAB = "pab", tt.PEN = "pen", tt.PGK = "pgk", tt.PHP = "php", tt.PKR = "pkr", tt.PLN = "pln", tt.PYG = "pyg", tt.QAR = "qar", tt.RON = "ron", tt.RSD = "rsd", tt.RUB = "rub", tt.RWF = "rwf", tt.SAR = "sar", tt.SBD = "sbd", tt.SCR = "scr", tt.SDG = "sdg", tt.SEK = "sek", tt.SGD = "sgd", tt.SHP = "shp", tt.SLL = "sll", tt.SOS = "sos", tt.SRD = "srd", tt.SSP = "ssp", tt.STD = "std", tt.SVC = "svc", tt.SYP = "syp", tt.SZL = "szl", tt.THB = "thb", tt.TJS = "tjs", tt.TMT = "tmt", tt.TND = "tnd", tt.TOP = "top", tt.TRY = "try", tt.TTD = "ttd", tt.TWD = "twd", tt.TZS = "tzs", tt.UAH = "uah", tt.UGX = "ugx", tt.USD = "usd", tt.USN = "usn", tt.USS = "uss", tt.UYI = "uyi", tt.UYU = "uyu", tt.UZS = "uzs", tt.VEF = "vef", tt.VND = "vnd", tt.VUV = "vuv", tt.WST = "wst", tt.XAF = "xaf", tt.XAG = "xag", tt.XAU = "xau", tt.XBA = "xba", tt.XBB = "xbb", tt.XBC = "xbc", tt.XBD = "xbd", tt.XCD = "xcd", tt.XDR = "xdr", tt.XFU = "xfu", tt.XOF = "xof", tt.XPD = "xpd", tt.XPF = "xpf", tt.XPT = "xpt", tt.XSU = "xsu", tt.XTS = "xts", tt.XUA = "xua", tt.YER = "yer", tt.ZAR = "zar", tt.ZMW = "zmw", tt.ZWL = "zwl"
    }(xK || (xK = {}));
    xK.AED, xK.AFN, xK.ALL, xK.AMD, xK.ANG, xK.AOA, xK.ARS, xK.AUD, xK.AWG, xK.AZN, xK.BAM, xK.BBD, xK.BDT, xK.BGN, xK.BHD, xK.BIF, xK.BMD, xK.BND, xK.BOB, xK.BOV, xK.BRL, xK.BSD, xK.BTN, xK.BWP, xK.BYR, xK.BYN, xK.BZD, xK.CAD, xK.CDF, xK.CHE, xK.CHF, xK.CHW, xK.CLF, xK.CLP, xK.CNY, xK.COP, xK.COU, xK.CRC, xK.CUC, xK.CUP, xK.CVE, xK.CZK, xK.DJF, xK.DKK, xK.DOP, xK.DZD, xK.EGP, xK.ERN, xK.ETB, xK.EUR, xK.FJD, xK.FKP, xK.GBP, xK.GEL, xK.GHS, xK.GIP, xK.GMD, xK.GNF, xK.GTQ, xK.GYD, xK.HKD, xK.HNL, xK.HRK, xK.HTG, xK.HUF, xK.IDR, xK.ILS, xK.INR, xK.IQD, xK.IRR, xK.ISK, xK.JMD, xK.JOD, xK.JPY, xK.KES, xK.KGS, xK.KHR, xK.KMF, xK.KPW, xK.KRW, xK.KWD, xK.KYD, xK.KZT, xK.LAK, xK.LBP, xK.LKR, xK.LRD, xK.LSL, xK.LTL, xK.LVL, xK.LYD, xK.MAD, xK.MDL, xK.MGA, xK.MKD, xK.MMK, xK.MNT, xK.MOP, xK.MRO, xK.MUR, xK.MVR, xK.MWK, xK.MXN, xK.MXV, xK.MYR, xK.MZN, xK.NAD, xK.NGN, xK.NIO, xK.NOK, xK.NPR, xK.NZD, xK.OMR, xK.PAB, xK.PEN, xK.PGK, xK.PHP, xK.PKR, xK.PLN, xK.PYG, xK.QAR, xK.RON, xK.RSD, xK.RUB, xK.RWF, xK.SAR, xK.SBD, xK.SCR, xK.SDG, xK.SEK, xK.SGD, xK.SHP, xK.SLL, xK.SOS, xK.SRD, xK.SSP, xK.STD, xK.SVC, xK.SYP, xK.SZL, xK.THB, xK.TJS, xK.TMT, xK.TND, xK.TOP, xK.TRY, xK.TTD, xK.TWD, xK.TZS, xK.UAH, xK.UGX, xK.USD, xK.USN, xK.USS, xK.UYI, xK.UYU, xK.UZS, xK.VEF, xK.VND, xK.VUV, xK.WST, xK.XAF, xK.XAG, xK.XAU, xK.XBA, xK.XBB, xK.XBC, xK.XBD, xK.XCD, xK.XDR, xK.XFU, xK.XOF, xK.XPD, xK.XPF, xK.XPT, xK.XSU, xK.XTS, xK.XUA, xK.YER, xK.ZAR, xK.ZMW, xK.ZWL;
    var hK = {
      exports: {}
    };
    ! function(tt, jt) {
      var bt = "__lodash_hash_undefined__",
        dt = 9007199254740991,
        Kt = "[object Arguments]",
        Wt = "[object Array]",
        Dt = "[object Boolean]",
        Qt = "[object Date]",
        Ct = "[object Error]",
        Jt = "[object Function]",
        Vt = "[object Map]",
        pt = "[object Number]",
        It = "[object Object]",
        Tt = "[object Promise]",
        nt = "[object RegExp]",
        ot = "[object Set]",
        rt = "[object String]",
        it = "[object Symbol]",
        Rt = "[object WeakMap]",
        zt = "[object ArrayBuffer]",
        lt = "[object DataView]",
        Bt = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        Yt = /^\w*$/,
        Nt = /^\./,
        vt = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        Ot = /\\(\\)?/g,
        St = /^\[object .+?Constructor\]$/,
        Mt = /^(?:0|[1-9]\d*)$/,
        Ht = {};
      Ht["[object Float32Array]"] = Ht["[object Float64Array]"] = Ht["[object Int8Array]"] = Ht["[object Int16Array]"] = Ht["[object Int32Array]"] = Ht["[object Uint8Array]"] = Ht["[object Uint8ClampedArray]"] = Ht["[object Uint16Array]"] = Ht["[object Uint32Array]"] = !0, Ht[Kt] = Ht[Wt] = Ht[zt] = Ht[Dt] = Ht[lt] = Ht[Qt] = Ht[Ct] = Ht[Jt] = Ht[Vt] = Ht[pt] = Ht[It] = Ht[nt] = Ht[ot] = Ht[rt] = Ht[Rt] = !1;
      var ct = "object" == typeof qt && qt && qt.Object === Object && qt,
        st = "object" == typeof self && self && self.Object === Object && self,
        mt = ct || st || Function("return this")(),
        et = jt && !jt.nodeType && jt,
        Ut = et && tt && !tt.nodeType && tt,
        Gt = Ut && Ut.exports === et && ct.process,
        xt = function() {
          try {
            return Gt && Gt.binding("util")
          } catch (tt) {}
        }(),
        ht = xt && xt.isTypedArray;

      function Zt(tt, jt) {
        for (var bt = -1, dt = tt ? tt.length : 0; ++bt < dt && !1 !== jt(tt[bt], bt, tt););
        return tt
      }

      function Pt(tt, jt) {
        for (var bt = -1, dt = tt ? tt.length : 0; ++bt < dt;)
          if (jt(tt[bt], bt, tt)) return !0;
        return !1
      }

      function ut(tt) {
        var jt = !1;
        if (null != tt && "function" != typeof tt.toString) try {
          jt = !!(tt + "")
        } catch (bt) {}
        return jt
      }

      function gt(tt) {
        var jt = -1,
          bt = Array(tt.size);
        return tt.forEach((function(tt, dt) {
          bt[++jt] = [dt, tt]
        })), bt
      }

      function Xt(tt, jt) {
        return function(bt) {
          return tt(jt(bt))
        }
      }

      function Et(tt) {
        var jt = -1,
          bt = Array(tt.size);
        return tt.forEach((function(tt) {
          bt[++jt] = tt
        })), bt
      }
      var Ft = Array.prototype,
        yt = Function.prototype,
        Lt = Object.prototype,
        kt = mt["__core-js_shared__"],
        ft = function() {
          var tt = /[^.]+$/.exec(kt && kt.keys && kt.keys.IE_PROTO || "");
          return tt ? "Symbol(src)_1." + tt : ""
        }(),
        wt = yt.toString,
        At = Lt.hasOwnProperty,
        tj = Lt.toString,
        jj = RegExp("^" + wt.call(At).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        bj = mt.Symbol,
        dj = mt.Uint8Array,
        qj = Xt(Object.getPrototypeOf, Object),
        Kj = Object.create,
        Wj = Lt.propertyIsEnumerable,
        Dj = Ft.splice,
        aj = Xt(Object.keys, Object),
        Qj = gj(mt, "DataView"),
        Cj = gj(mt, "Map"),
        Jj = gj(mt, "Promise"),
        Vj = gj(mt, "Set"),
        pj = gj(mt, "WeakMap"),
        Ij = gj(Object, "create"),
        Tj = wj(Qj),
        nj = wj(Cj),
        oj = wj(Jj),
        rj = wj(Vj),
        ij = wj(pj),
        Rj = bj ? bj.prototype : void 0,
        zj = Rj ? Rj.valueOf : void 0,
        lj = Rj ? Rj.toString : void 0;

      function Bj(tt) {
        var jt = -1,
          bt = tt ? tt.length : 0;
        for (this.clear(); ++jt < bt;) {
          var dt = tt[jt];
          this.set(dt[0], dt[1])
        }
      }

      function Yj(tt) {
        var jt = -1,
          bt = tt ? tt.length : 0;
        for (this.clear(); ++jt < bt;) {
          var dt = tt[jt];
          this.set(dt[0], dt[1])
        }
      }

      function Nj(tt) {
        var jt = -1,
          bt = tt ? tt.length : 0;
        for (this.clear(); ++jt < bt;) {
          var dt = tt[jt];
          this.set(dt[0], dt[1])
        }
      }

      function vj(tt) {
        var jt = -1,
          bt = tt ? tt.length : 0;
        for (this.__data__ = new Nj; ++jt < bt;) this.add(tt[jt])
      }

      function Oj(tt) {
        this.__data__ = new Yj(tt)
      }

      function Sj(tt, jt) {
        var bt = bb(tt) || jb(tt) ? function(tt, jt) {
            for (var bt = -1, dt = Array(tt); ++bt < tt;) dt[bt] = jt(bt);
            return dt
          }(tt.length, String) : [],
          dt = bt.length,
          qt = !!dt;
        for (var Kt in tt) !jt && !At.call(tt, Kt) || qt && ("length" == Kt || Ej(Kt, dt)) || bt.push(Kt);
        return bt
      }

      function Mj(tt, jt) {
        for (var bt = tt.length; bt--;)
          if (tb(tt[bt][0], jt)) return bt;
        return -1
      }
      Bj.prototype.clear = function() {
        this.__data__ = Ij ? Ij(null) : {}
      }, Bj.prototype.delete = function(tt) {
        return this.has(tt) && delete this.__data__[tt]
      }, Bj.prototype.get = function(tt) {
        var jt = this.__data__;
        if (Ij) {
          var dt = jt[tt];
          return dt === bt ? void 0 : dt
        }
        return At.call(jt, tt) ? jt[tt] : void 0
      }, Bj.prototype.has = function(tt) {
        var jt = this.__data__;
        return Ij ? void 0 !== jt[tt] : At.call(jt, tt)
      }, Bj.prototype.set = function(tt, jt) {
        return this.__data__[tt] = Ij && void 0 === jt ? bt : jt, this
      }, Yj.prototype.clear = function() {
        this.__data__ = []
      }, Yj.prototype.delete = function(tt) {
        var jt = this.__data__,
          bt = Mj(jt, tt);
        return !(bt < 0) && (bt == jt.length - 1 ? jt.pop() : Dj.call(jt, bt, 1), !0)
      }, Yj.prototype.get = function(tt) {
        var jt = this.__data__,
          bt = Mj(jt, tt);
        return bt < 0 ? void 0 : jt[bt][1]
      }, Yj.prototype.has = function(tt) {
        return Mj(this.__data__, tt) > -1
      }, Yj.prototype.set = function(tt, jt) {
        var bt = this.__data__,
          dt = Mj(bt, tt);
        return dt < 0 ? bt.push([tt, jt]) : bt[dt][1] = jt, this
      }, Nj.prototype.clear = function() {
        this.__data__ = {
          hash: new Bj,
          map: new(Cj || Yj),
          string: new Bj
        }
      }, Nj.prototype.delete = function(tt) {
        return uj(this, tt).delete(tt)
      }, Nj.prototype.get = function(tt) {
        return uj(this, tt).get(tt)
      }, Nj.prototype.has = function(tt) {
        return uj(this, tt).has(tt)
      }, Nj.prototype.set = function(tt, jt) {
        return uj(this, tt).set(tt, jt), this
      }, vj.prototype.add = vj.prototype.push = function(tt) {
        return this.__data__.set(tt, bt), this
      }, vj.prototype.has = function(tt) {
        return this.__data__.has(tt)
      }, Oj.prototype.clear = function() {
        this.__data__ = new Yj
      }, Oj.prototype.delete = function(tt) {
        return this.__data__.delete(tt)
      }, Oj.prototype.get = function(tt) {
        return this.__data__.get(tt)
      }, Oj.prototype.has = function(tt) {
        return this.__data__.has(tt)
      }, Oj.prototype.set = function(tt, jt) {
        var bt = this.__data__;
        if (bt instanceof Yj) {
          var dt = bt.__data__;
          if (!Cj || dt.length < 199) return dt.push([tt, jt]), this;
          bt = this.__data__ = new Nj(dt)
        }
        return bt.set(tt, jt), this
      };
      var Hj, cj = function(tt, jt, bt) {
        for (var dt = -1, qt = Object(tt), Kt = bt(tt), Wt = Kt.length; Wt--;) {
          var Dt = Kt[Hj ? Wt : ++dt];
          if (!1 === jt(qt[Dt], Dt, qt)) break
        }
        return tt
      };

      function sj(tt, jt) {
        return tt && cj(tt, jt, Jb)
      }

      function mj(tt, jt) {
        for (var bt = 0, dt = (jt = Fj(jt, tt) ? [jt] : Zj(jt)).length; null != tt && bt < dt;) tt = tt[fj(jt[bt++])];
        return bt && bt == dt ? tt : void 0
      }

      function ej(tt, jt) {
        return null != tt && jt in Object(tt)
      }

      function Uj(tt, jt, bt, dt, qt) {
        return tt === jt || (null == tt || null == jt || !Wb(tt) && !Db(jt) ? tt !== tt && jt !== jt : function(tt, jt, bt, dt, qt, Jt) {
          var Tt = bb(tt),
            Rt = bb(jt),
            Bt = Wt,
            Yt = Wt;
          Tt || (Bt = (Bt = Xj(tt)) == Kt ? It : Bt);
          Rt || (Yt = (Yt = Xj(jt)) == Kt ? It : Yt);
          var Nt = Bt == It && !ut(tt),
            vt = Yt == It && !ut(jt),
            Ot = Bt == Yt;
          if (Ot && !Nt) return Jt || (Jt = new Oj), Tt || Cb(tt) ? Pj(tt, jt, bt, dt, qt, Jt) : function(tt, jt, bt, dt, qt, Kt, Wt) {
            switch (bt) {
              case lt:
                if (tt.byteLength != jt.byteLength || tt.byteOffset != jt.byteOffset) return !1;
                tt = tt.buffer, jt = jt.buffer;
              case zt:
                return !(tt.byteLength != jt.byteLength || !dt(new dj(tt), new dj(jt)));
              case Dt:
              case Qt:
              case pt:
                return tb(+tt, +jt);
              case Ct:
                return tt.name == jt.name && tt.message == jt.message;
              case nt:
              case rt:
                return tt == jt + "";
              case Vt:
                var Jt = gt;
              case ot:
                var It = 2 & Kt;
                if (Jt || (Jt = Et), tt.size != jt.size && !It) return !1;
                var Tt = Wt.get(tt);
                if (Tt) return Tt == jt;
                Kt |= 1, Wt.set(tt, jt);
                var Rt = Pj(Jt(tt), Jt(jt), dt, qt, Kt, Wt);
                return Wt.delete(tt), Rt;
              case it:
                if (zj) return zj.call(tt) == zj.call(jt)
            }
            return !1
          }(tt, jt, Bt, bt, dt, qt, Jt);
          if (!(2 & qt)) {
            var St = Nt && At.call(tt, "__wrapped__"),
              Mt = vt && At.call(jt, "__wrapped__");
            if (St || Mt) {
              var Ht = St ? tt.value() : tt,
                ct = Mt ? jt.value() : jt;
              return Jt || (Jt = new Oj), bt(Ht, ct, dt, qt, Jt)
            }
          }
          if (!Ot) return !1;
          return Jt || (Jt = new Oj),
            function(tt, jt, bt, dt, qt, Kt) {
              var Wt = 2 & qt,
                Dt = Jb(tt),
                Qt = Dt.length,
                Ct = Jb(jt),
                Jt = Ct.length;
              if (Qt != Jt && !Wt) return !1;
              var Vt = Qt;
              for (; Vt--;) {
                var pt = Dt[Vt];
                if (!(Wt ? pt in jt : At.call(jt, pt))) return !1
              }
              var It = Kt.get(tt);
              if (It && Kt.get(jt)) return It == jt;
              var Tt = !0;
              Kt.set(tt, jt), Kt.set(jt, tt);
              var nt = Wt;
              for (; ++Vt < Qt;) {
                var ot = tt[pt = Dt[Vt]],
                  rt = jt[pt];
                if (dt) var it = Wt ? dt(rt, ot, pt, jt, tt, Kt) : dt(ot, rt, pt, tt, jt, Kt);
                if (!(void 0 === it ? ot === rt || bt(ot, rt, dt, qt, Kt) : it)) {
                  Tt = !1;
                  break
                }
                nt || (nt = "constructor" == pt)
              }
              if (Tt && !nt) {
                var Rt = tt.constructor,
                  zt = jt.constructor;
                Rt == zt || !("constructor" in tt) || !("constructor" in jt) || "function" == typeof Rt && Rt instanceof Rt && "function" == typeof zt && zt instanceof zt || (Tt = !1)
              }
              return Kt.delete(tt), Kt.delete(jt), Tt
            }(tt, jt, bt, dt, qt, Jt)
        }(tt, jt, Uj, bt, dt, qt))
      }

      function Gj(tt) {
        return !(!Wb(tt) || (jt = tt, ft && ft in jt)) && (qb(tt) || ut(tt) ? jj : St).test(wj(tt));
        var jt
      }

      function xj(tt) {
        return "function" == typeof tt ? tt : null == tt ? Vb : "object" == typeof tt ? bb(tt) ? function(tt, jt) {
          if (Fj(tt) && yj(jt)) return Lj(fj(tt), jt);
          return function(bt) {
            var dt = function(tt, jt, bt) {
              var dt = null == tt ? void 0 : mj(tt, jt);
              return void 0 === dt ? bt : dt
            }(bt, tt);
            return void 0 === dt && dt === jt ? function(tt, jt) {
              return null != tt && function(tt, jt, bt) {
                jt = Fj(jt, tt) ? [jt] : Zj(jt);
                var dt, qt = -1,
                  Kt = jt.length;
                for (; ++qt < Kt;) {
                  var Wt = fj(jt[qt]);
                  if (!(dt = null != tt && bt(tt, Wt))) break;
                  tt = tt[Wt]
                }
                if (dt) return dt;
                Kt = tt ? tt.length : 0;
                return !!Kt && Kb(Kt) && Ej(Wt, Kt) && (bb(tt) || jb(tt))
              }(tt, jt, ej)
            }(bt, tt) : Uj(jt, dt, void 0, 3)
          }
        }(tt[0], tt[1]) : function(tt) {
          var jt = function(tt) {
            var jt = Jb(tt),
              bt = jt.length;
            for (; bt--;) {
              var dt = jt[bt],
                qt = tt[dt];
              jt[bt] = [dt, qt, yj(qt)]
            }
            return jt
          }(tt);
          if (1 == jt.length && jt[0][2]) return Lj(jt[0][0], jt[0][1]);
          return function(bt) {
            return bt === tt || function(tt, jt, bt, dt) {
              var qt = bt.length,
                Kt = qt,
                Wt = !dt;
              if (null == tt) return !Kt;
              for (tt = Object(tt); qt--;) {
                var Dt = bt[qt];
                if (Wt && Dt[2] ? Dt[1] !== tt[Dt[0]] : !(Dt[0] in tt)) return !1
              }
              for (; ++qt < Kt;) {
                var Qt = (Dt = bt[qt])[0],
                  Ct = tt[Qt],
                  Jt = Dt[1];
                if (Wt && Dt[2]) {
                  if (void 0 === Ct && !(Qt in tt)) return !1
                } else {
                  var Vt = new Oj;
                  if (dt) var pt = dt(Ct, Jt, Qt, tt, jt, Vt);
                  if (!(void 0 === pt ? Uj(Jt, Ct, dt, 3, Vt) : pt)) return !1
                }
              }
              return !0
            }(bt, tt, jt)
          }
        }(tt) : function(tt) {
          return Fj(tt) ? (jt = fj(tt), function(tt) {
            return null == tt ? void 0 : tt[jt]
          }) : function(tt) {
            return function(jt) {
              return mj(jt, tt)
            }
          }(tt);
          var jt
        }(tt)
      }

      function hj(tt) {
        if (! function(tt) {
            var jt = tt && tt.constructor,
              bt = "function" == typeof jt && jt.prototype || Lt;
            return tt === bt
          }(tt)) return aj(tt);
        var jt = [];
        for (var bt in Object(tt)) At.call(tt, bt) && "constructor" != bt && jt.push(bt);
        return jt
      }

      function Zj(tt) {
        return bb(tt) ? tt : kj(tt)
      }

      function Pj(tt, jt, bt, dt, qt, Kt) {
        var Wt = 2 & qt,
          Dt = tt.length,
          Qt = jt.length;
        if (Dt != Qt && !(Wt && Qt > Dt)) return !1;
        var Ct = Kt.get(tt);
        if (Ct && Kt.get(jt)) return Ct == jt;
        var Jt = -1,
          Vt = !0,
          pt = 1 & qt ? new vj : void 0;
        for (Kt.set(tt, jt), Kt.set(jt, tt); ++Jt < Dt;) {
          var It = tt[Jt],
            Tt = jt[Jt];
          if (dt) var nt = Wt ? dt(Tt, It, Jt, jt, tt, Kt) : dt(It, Tt, Jt, tt, jt, Kt);
          if (void 0 !== nt) {
            if (nt) continue;
            Vt = !1;
            break
          }
          if (pt) {
            if (!Pt(jt, (function(tt, jt) {
                if (!pt.has(jt) && (It === tt || bt(It, tt, dt, qt, Kt))) return pt.add(jt)
              }))) {
              Vt = !1;
              break
            }
          } else if (It !== Tt && !bt(It, Tt, dt, qt, Kt)) {
            Vt = !1;
            break
          }
        }
        return Kt.delete(tt), Kt.delete(jt), Vt
      }

      function uj(tt, jt) {
        var bt = tt.__data__;
        return function(tt) {
          var jt = typeof tt;
          return "string" == jt || "number" == jt || "symbol" == jt || "boolean" == jt ? "__proto__" !== tt : null === tt
        }(jt) ? bt["string" == typeof jt ? "string" : "hash"] : bt.map
      }

      function gj(tt, jt) {
        var bt = function(tt, jt) {
          return null == tt ? void 0 : tt[jt]
        }(tt, jt);
        return Gj(bt) ? bt : void 0
      }
      var Xj = function(tt) {
        return tj.call(tt)
      };

      function Ej(tt, jt) {
        return !!(jt = null == jt ? dt : jt) && ("number" == typeof tt || Mt.test(tt)) && tt > -1 && tt % 1 == 0 && tt < jt
      }

      function Fj(tt, jt) {
        if (bb(tt)) return !1;
        var bt = typeof tt;
        return !("number" != bt && "symbol" != bt && "boolean" != bt && null != tt && !ab(tt)) || (Yt.test(tt) || !Bt.test(tt) || null != jt && tt in Object(jt))
      }

      function yj(tt) {
        return tt === tt && !Wb(tt)
      }

      function Lj(tt, jt) {
        return function(bt) {
          return null != bt && (bt[tt] === jt && (void 0 !== jt || tt in Object(bt)))
        }
      }(Qj && Xj(new Qj(new ArrayBuffer(1))) != lt || Cj && Xj(new Cj) != Vt || Jj && Xj(Jj.resolve()) != Tt || Vj && Xj(new Vj) != ot || pj && Xj(new pj) != Rt) && (Xj = function(tt) {
        var jt = tj.call(tt),
          bt = jt == It ? tt.constructor : void 0,
          dt = bt ? wj(bt) : void 0;
        if (dt) switch (dt) {
          case Tj:
            return lt;
          case nj:
            return Vt;
          case oj:
            return Tt;
          case rj:
            return ot;
          case ij:
            return Rt
        }
        return jt
      });
      var kj = Aj((function(tt) {
        var jt;
        tt = null == (jt = tt) ? "" : function(tt) {
          if ("string" == typeof tt) return tt;
          if (ab(tt)) return lj ? lj.call(tt) : "";
          var jt = tt + "";
          return "0" == jt && 1 / tt == -1 / 0 ? "-0" : jt
        }(jt);
        var bt = [];
        return Nt.test(tt) && bt.push(""), tt.replace(vt, (function(tt, jt, dt, qt) {
          bt.push(dt ? qt.replace(Ot, "$1") : jt || tt)
        })), bt
      }));

      function fj(tt) {
        if ("string" == typeof tt || ab(tt)) return tt;
        var jt = tt + "";
        return "0" == jt && 1 / tt == -1 / 0 ? "-0" : jt
      }

      function wj(tt) {
        if (null != tt) {
          try {
            return wt.call(tt)
          } catch (jt) {}
          try {
            return tt + ""
          } catch (jt) {}
        }
        return ""
      }

      function Aj(tt, jt) {
        if ("function" != typeof tt || jt && "function" != typeof jt) throw new TypeError("Expected a function");
        var bt = function() {
          var dt = arguments,
            qt = jt ? jt.apply(this, dt) : dt[0],
            Kt = bt.cache;
          if (Kt.has(qt)) return Kt.get(qt);
          var Wt = tt.apply(this, dt);
          return bt.cache = Kt.set(qt, Wt), Wt
        };
        return bt.cache = new(Aj.Cache || Nj), bt
      }

      function tb(tt, jt) {
        return tt === jt || tt !== tt && jt !== jt
      }

      function jb(tt) {
        return function(tt) {
          return Db(tt) && db(tt)
        }(tt) && At.call(tt, "callee") && (!Wj.call(tt, "callee") || tj.call(tt) == Kt)
      }
      Aj.Cache = Nj;
      var bb = Array.isArray;

      function db(tt) {
        return null != tt && Kb(tt.length) && !qb(tt)
      }

      function qb(tt) {
        var jt = Wb(tt) ? tj.call(tt) : "";
        return jt == Jt || "[object GeneratorFunction]" == jt
      }

      function Kb(tt) {
        return "number" == typeof tt && tt > -1 && tt % 1 == 0 && tt <= dt
      }

      function Wb(tt) {
        var jt = typeof tt;
        return !!tt && ("object" == jt || "function" == jt)
      }

      function Db(tt) {
        return !!tt && "object" == typeof tt
      }

      function ab(tt) {
        return "symbol" == typeof tt || Db(tt) && tj.call(tt) == it
      }
      var Qb, Cb = ht ? (Qb = ht, function(tt) {
        return Qb(tt)
      }) : function(tt) {
        return Db(tt) && Kb(tt.length) && !!Ht[tj.call(tt)]
      };

      function Jb(tt) {
        return db(tt) ? Sj(tt) : hj(tt)
      }

      function Vb(tt) {
        return tt
      }
      tt.exports = function(tt, jt, bt) {
        var dt, qt = bb(tt) || Cb(tt);
        if (jt = xj(jt), null == bt)
          if (qt || Wb(tt)) {
            var Kt = tt.constructor;
            bt = qt ? bb(tt) ? new Kt : [] : qb(Kt) ? Wb(dt = qj(tt)) ? Kj(dt) : {} : {}
          } else bt = {};
        return (qt ? Zt : sj)(tt, (function(tt, dt, qt) {
          return jt(bt, tt, dt, qt)
        })), bt
      }
    }(hK, hK.exports);
    "function" === typeof SuppressedError && SuppressedError;
    const {
      m: ZK
    } = dt
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);