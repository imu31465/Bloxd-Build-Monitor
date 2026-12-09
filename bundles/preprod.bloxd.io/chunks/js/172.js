export const id = 172;
export const ids = [172];
export const modules = {
  9082: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => gA,
      g: () => tL,
      i: () => ib,
      j: () => Eh
    });
    var Lt = {};
    ht.r(Lt), ht.d(Lt, {
      e: () => vL,
      m: () => NL,
      i: () => yL,
      n: () => lL,
      p: () => jL,
      s: () => mR,
      z: () => WL,
      w: () => uL,
      D: () => rR,
      E: () => AR,
      I: () => OR,
      L: () => XL,
      N: () => sL,
      O: () => UR,
      R: () => kR,
      V: () => TR,
      Y: () => dL,
      X: () => FL,
      $: () => eR,
      db: () => GR
    });
    var Rt = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function At(tt) {
      return tt && tt.__esModule && Object.prototype.hasOwnProperty.call(tt, "default") ? tt.default : tt
    }
    var bt, Ut = {
      exports: {}
    };
    var Gt, et, kt = (bt || (bt = 1, function(tt) {
        var pt = Object.prototype.hasOwnProperty,
          ht = "~";

        function Lt() {}

        function Rt(tt, pt, ht) {
          this.fm = tt, this.context = pt, this.once = ht || !1
        }

        function At(tt, pt, Lt, At, bt) {
          if ("function" !== typeof Lt) throw new TypeError("The listener must be a function");
          var Ut = new Rt(Lt, At || tt, bt),
            Gt = ht ? ht + pt : pt;
          return tt._events[Gt] ? tt._events[Gt].fm ? tt._events[Gt] = [tt._events[Gt], Ut] : tt._events[Gt].push(Ut) : (tt._events[Gt] = Ut, tt._eventsCount++), tt
        }

        function bt(tt, pt) {
          0 === --tt._eventsCount ? tt._events = new Lt : delete tt._events[pt]
        }

        function Ut() {
          this._events = new Lt, this._eventsCount = 0
        }
        Object.create && (Lt.prototype = Object.create(null), (new Lt).__proto__ || (ht = !1)), Ut.prototype.eventNames = function() {
          var tt, Lt, Rt = [];
          if (0 === this._eventsCount) return Rt;
          for (Lt in tt = this._events) pt.call(tt, Lt) && Rt.push(ht ? Lt.slice(1) : Lt);
          return Object.getOwnPropertySymbols ? Rt.concat(Object.getOwnPropertySymbols(tt)) : Rt
        }, Ut.prototype.listeners = function(tt) {
          var pt = ht ? ht + tt : tt,
            Lt = this._events[pt];
          if (!Lt) return [];
          if (Lt.fm) return [Lt.fm];
          for (var Rt = 0, At = Lt.length, bt = new Array(At); Rt < At; Rt++) bt[Rt] = Lt[Rt].fm;
          return bt
        }, Ut.prototype.listenerCount = function(tt) {
          var pt = ht ? ht + tt : tt,
            Lt = this._events[pt];
          return Lt ? Lt.fm ? 1 : Lt.length : 0
        }, Ut.prototype.emit = function(tt, pt, Lt, Rt, At, bt) {
          var Ut = ht ? ht + tt : tt;
          if (!this._events[Ut]) return !1;
          var Gt, et, kt = this._events[Ut],
            mt = arguments.length;
          if (kt.fm) {
            switch (kt.once && this.removeListener(tt, kt.fm, void 0, !0), mt) {
              case 1:
                return kt.fm.call(kt.context), !0;
              case 2:
                return kt.fm.call(kt.context, pt), !0;
              case 3:
                return kt.fm.call(kt.context, pt, Lt), !0;
              case 4:
                return kt.fm.call(kt.context, pt, Lt, Rt), !0;
              case 5:
                return kt.fm.call(kt.context, pt, Lt, Rt, At), !0;
              case 6:
                return kt.fm.call(kt.context, pt, Lt, Rt, At, bt), !0
            }
            for (et = 1, Gt = new Array(mt - 1); et < mt; et++) Gt[et - 1] = arguments[et];
            kt.fm.apply(kt.context, Gt)
          } else {
            var Tt, Ot = kt.length;
            for (et = 0; et < Ot; et++) switch (kt[et].once && this.removeListener(tt, kt[et].fm, void 0, !0), mt) {
              case 1:
                kt[et].fm.call(kt[et].context);
                break;
              case 2:
                kt[et].fm.call(kt[et].context, pt);
                break;
              case 3:
                kt[et].fm.call(kt[et].context, pt, Lt);
                break;
              case 4:
                kt[et].fm.call(kt[et].context, pt, Lt, Rt);
                break;
              default:
                if (!Gt)
                  for (Tt = 1, Gt = new Array(mt - 1); Tt < mt; Tt++) Gt[Tt - 1] = arguments[Tt];
                kt[et].fm.apply(kt[et].context, Gt)
            }
          }
          return !0
        }, Ut.prototype.on = function(tt, pt, ht) {
          return At(this, tt, pt, ht, !1)
        }, Ut.prototype.once = function(tt, pt, ht) {
          return At(this, tt, pt, ht, !0)
        }, Ut.prototype.removeListener = function(tt, pt, Lt, Rt) {
          var At = ht ? ht + tt : tt;
          if (!this._events[At]) return this;
          if (!pt) return bt(this, At), this;
          var Ut = this._events[At];
          if (Ut.fm) Ut.fm !== pt || Rt && !Ut.once || Lt && Ut.context !== Lt || bt(this, At);
          else {
            for (var Gt = 0, et = [], kt = Ut.length; Gt < kt; Gt++)(Ut[Gt].fm !== pt || Rt && !Ut[Gt].once || Lt && Ut[Gt].context !== Lt) && et.push(Ut[Gt]);
            et.length ? this._events[At] = 1 === et.length ? et[0] : et : bt(this, At)
          }
          return this
        }, Ut.prototype.JK = function(tt) {
          var pt;
          return tt ? (pt = ht ? ht + tt : tt, this._events[pt] && bt(this, pt)) : (this._events = new Lt, this._eventsCount = 0), this
        }, Ut.prototype.off = Ut.prototype.removeListener, Ut.prototype.addListener = Ut.prototype.on, Ut.prefixed = ht, Ut.EventEmitter = Ut, tt.exports = Ut
      }(Ut)), Ut.exports),
      mt = At(kt);
    ! function(tt) {
      tt.assertEqual = tt => tt, tt.assertIs = function(tt) {}, tt.assertNever = function(tt) {
        throw new Error
      }, tt.arrayToEnum = tt => {
        const pt = {};
        for (const ht of tt) pt[ht] = ht;
        return pt
      }, tt.getValidEnumValues = pt => {
        const ht = tt.objectKeys(pt).filter((tt => "number" !== typeof pt[pt[tt]])),
          Lt = {};
        for (const tt of ht) Lt[tt] = pt[tt];
        return tt.objectValues(Lt)
      }, tt.objectValues = pt => tt.objectKeys(pt).map((function(tt) {
        return pt[tt]
      })), tt.objectKeys = "function" === typeof Object.keys ? tt => Object.keys(tt) : tt => {
        const pt = [];
        for (const ht in tt) Object.prototype.hasOwnProperty.call(tt, ht) && pt.push(ht);
        return pt
      }, tt.find = (tt, pt) => {
        for (const ht of tt)
          if (pt(ht)) return ht
      }, tt.isInteger = "function" === typeof Number.isInteger ? tt => Number.isInteger(tt) : tt => "number" === typeof tt && isFinite(tt) && Math.floor(tt) === tt, tt.joinValues = function(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return tt.map((tt => "string" === typeof tt ? `'${tt}'` : tt)).join(pt)
      }, tt.jsonStringifyReplacer = (tt, pt) => "bigint" === typeof pt ? pt.toString() : pt
    }(Gt || (Gt = {})),
    function(tt) {
      tt.mergeShapes = (tt, pt) => ({
        ...tt,
        ...pt
      })
    }(et || (et = {}));
    const Tt = Gt.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      Ot = tt => {
        switch (typeof tt) {
          case "undefined":
            return Tt.undefined;
          case "string":
            return Tt.string;
          case "number":
            return isNaN(tt) ? Tt.nan : Tt.number;
          case "boolean":
            return Tt.boolean;
          case "function":
            return Tt.function;
          case "bigint":
            return Tt.bigint;
          case "symbol":
            return Tt.symbol;
          case "object":
            return Array.isArray(tt) ? Tt.array : null === tt ? Tt.null : tt.then && "function" === typeof tt.then && tt.catch && "function" === typeof tt.catch ? Tt.promise : "undefined" !== typeof Map && tt instanceof Map ? Tt.map : "undefined" !== typeof Set && tt instanceof Set ? Tt.set : "undefined" !== typeof Date && tt instanceof Date ? Tt.date : Tt.object;
          default:
            return Tt.unknown
        }
      },
      rt = Gt.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class ft extends Error {
      constructor(tt) {
        var pt;
        super(), pt = this, this.issues = [], this.addIssue = tt => {
          this.issues = [...this.issues, tt]
        }, this.addIssues = function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          pt.issues = [...pt.issues, ...tt]
        };
        const ht = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, ht) : this.__proto__ = ht, this.name = "ZodError", this.issues = tt
      }
      get errors() {
        return this.issues
      }
      format(tt) {
        const pt = tt || function(tt) {
            return tt.message
          },
          ht = {
            _errors: []
          },
          Lt = tt => {
            for (const Rt of tt.issues)
              if ("invalid_union" === Rt.code) Rt.unionErrors.map(Lt);
              else if ("invalid_return_type" === Rt.code) Lt(Rt.returnTypeError);
            else if ("invalid_arguments" === Rt.code) Lt(Rt.argumentsError);
            else if (0 === Rt.path.length) ht._errors.push(pt(Rt));
            else {
              let tt = ht,
                Lt = 0;
              for (; Lt < Rt.path.length;) {
                const ht = Rt.path[Lt];
                Lt === Rt.path.length - 1 ? (tt[ht] = tt[ht] || {
                  _errors: []
                }, tt[ht]._errors.push(pt(Rt))) : tt[ht] = tt[ht] || {
                  _errors: []
                }, tt = tt[ht], Lt++
              }
            }
          };
        return Lt(this), ht
      }
      static assert(tt) {
        if (!(tt instanceof ft)) throw new Error(`Not a ZodError: ${tt}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, Gt.jsonStringifyReplacer, 2)
      }
      get Cm() {
        return 0 === this.issues.length
      }
      flatten() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tt => tt.message;
        const pt = {},
          ht = [];
        for (const Lt of this.issues) Lt.path.length > 0 ? (pt[Lt.path[0]] = pt[Lt.path[0]] || [], pt[Lt.path[0]].push(tt(Lt))) : ht.push(tt(Lt));
        return {
          formErrors: ht,
          fieldErrors: pt
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    ft.create = tt => new ft(tt);
    const Kt = (tt, pt) => {
      let ht;
      switch (tt.code) {
        case rt.invalid_type:
          ht = tt.received === Tt.undefined ? "Required" : `Expected ${tt.expected}, received ${tt.received}`;
          break;
        case rt.invalid_literal:
          ht = `Invalid literal value, expected ${JSON.stringify(tt.expected,Gt.jsonStringifyReplacer)}`;
          break;
        case rt.unrecognized_keys:
          ht = `Unrecognized key(s) in object: ${Gt.joinValues(tt.keys,", ")}`;
          break;
        case rt.invalid_union:
          ht = "Invalid input";
          break;
        case rt.invalid_union_discriminator:
          ht = `Invalid discriminator value. Expected ${Gt.joinValues(tt.options)}`;
          break;
        case rt.invalid_enum_value:
          ht = `Invalid enum value. Expected ${Gt.joinValues(tt.options)}, received '${tt.received}'`;
          break;
        case rt.invalid_arguments:
          ht = "Invalid function arguments";
          break;
        case rt.invalid_return_type:
          ht = "Invalid function return type";
          break;
        case rt.invalid_date:
          ht = "Invalid date";
          break;
        case rt.invalid_string:
          "object" === typeof tt.validation ? "includes" in tt.validation ? (ht = `Invalid input: must include "${tt.validation.includes}"`, "number" === typeof tt.validation.position && (ht = `${ht} at one or more positions greater than or equal to ${tt.validation.position}`)) : "startsWith" in tt.validation ? ht = `Invalid input: must start with "${tt.validation.startsWith}"` : "endsWith" in tt.validation ? ht = `Invalid input: must end with "${tt.validation.endsWith}"` : Gt.assertNever(tt.validation) : ht = "regex" !== tt.validation ? `Invalid ${tt.validation}` : "Invalid";
          break;
        case rt.too_small:
          ht = "array" === tt.type ? `Array must contain ${tt.exact?"exactly":tt.inclusive?"at least":"more than"} ${tt.minimum} element(s)` : "string" === tt.type ? `String must contain ${tt.exact?"exactly":tt.inclusive?"at least":"over"} ${tt.minimum} character(s)` : "number" === tt.type ? `Number must be ${tt.exact?"exactly equal to ":tt.inclusive?"greater than or equal to ":"greater than "}${tt.minimum}` : "date" === tt.type ? `Date must be ${tt.exact?"exactly equal to ":tt.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(tt.minimum))}` : "Invalid input";
          break;
        case rt.too_big:
          ht = "array" === tt.type ? `Array must contain ${tt.exact?"exactly":tt.inclusive?"at most":"less than"} ${tt.maximum} element(s)` : "string" === tt.type ? `String must contain ${tt.exact?"exactly":tt.inclusive?"at most":"under"} ${tt.maximum} character(s)` : "number" === tt.type ? `Number must be ${tt.exact?"exactly":tt.inclusive?"less than or equal to":"less than"} ${tt.maximum}` : "bigint" === tt.type ? `BigInt must be ${tt.exact?"exactly":tt.inclusive?"less than or equal to":"less than"} ${tt.maximum}` : "date" === tt.type ? `Date must be ${tt.exact?"exactly":tt.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(tt.maximum))}` : "Invalid input";
          break;
        case rt.custom:
          ht = "Invalid input";
          break;
        case rt.invalid_intersection_types:
          ht = "Intersection results could not be merged";
          break;
        case rt.not_multiple_of:
          ht = `Number must be a multiple of ${tt.multipleOf}`;
          break;
        case rt.not_finite:
          ht = "Number must be finite";
          break;
        default:
          ht = pt.defaultError, Gt.assertNever(tt)
      }
      return {
        message: ht
      }
    };
    let it = Kt;

    function qt() {
      return it
    }
    const ot = tt => {
      const {
        data: pt,
        path: ht,
        errorMaps: Lt,
        issueData: Rt
      } = tt, At = [...ht, ...Rt.path || []], bt = {
        ...Rt,
        path: At
      };
      if (void 0 !== Rt.message) return {
        ...Rt,
        path: At,
        message: Rt.message
      };
      let Ut = "";
      const Gt = Lt.filter((tt => !!tt)).slice().reverse();
      for (const et of Gt) Ut = et(bt, {
        data: pt,
        defaultError: Ut
      }).message;
      return {
        ...Rt,
        path: At,
        message: Ut
      }
    };

    function It(tt, pt) {
      const ht = qt(),
        Lt = ot({
          issueData: pt,
          data: tt.data,
          path: tt.path,
          errorMaps: [tt.common.contextualErrorMap, tt.schemaErrorMap, ht, ht === Kt ? void 0 : Kt].filter((tt => !!tt))
        });
      tt.common.issues.push(Lt)
    }
    class Qt {
      constructor() {
        this.value = "valid"
      }
      pf() {
        "valid" === this.value && (this.value = "pf")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(tt, pt) {
        const ht = [];
        for (const Lt of pt) {
          if ("aborted" === Lt.status) return Yt;
          "pf" === Lt.status && tt.pf(), ht.push(Lt.value)
        }
        return {
          status: tt.value,
          value: ht
        }
      }
      static async mergeObjectAsync(tt, pt) {
        const ht = [];
        for (const Lt of pt) {
          const tt = await Lt.key,
            pt = await Lt.value;
          ht.push({
            key: tt,
            value: pt
          })
        }
        return Qt.mergeObjectSync(tt, ht)
      }
      static mergeObjectSync(tt, pt) {
        const ht = {};
        for (const Lt of pt) {
          const {
            key: pt,
            value: Rt
          } = Lt;
          if ("aborted" === pt.status) return Yt;
          if ("aborted" === Rt.status) return Yt;
          "pf" === pt.status && tt.pf(), "pf" === Rt.status && tt.pf(), "__proto__" === pt.value || "undefined" === typeof Rt.value && !Lt.alwaysSet || (ht[pt.value] = Rt.value)
        }
        return {
          status: tt.value,
          value: ht
        }
      }
    }
    const Yt = Object.freeze({
        status: "aborted"
      }),
      Bt = tt => ({
        status: "pf",
        value: tt
      }),
      Dt = tt => ({
        status: "valid",
        value: tt
      }),
      Mt = tt => "aborted" === tt.status,
      Ct = tt => "pf" === tt.status,
      jt = tt => "valid" === tt.status,
      lt = tt => "undefined" !== typeof Promise && tt instanceof Promise;

    function Xt(tt, pt, ht, Lt) {
      if ("function" === typeof pt ? tt !== pt || !Lt : !pt.has(tt)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return pt.get(tt)
    }

    function st(tt, pt, ht, Lt, Rt) {
      if ("function" === typeof pt ? tt !== pt || !Rt : !pt.has(tt)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return pt.set(tt, ht), ht
    }
    var dt, Wt, ut;
    "function" === typeof SuppressedError && SuppressedError,
      function(tt) {
        tt.errToObj = tt => "string" === typeof tt ? {
          message: tt
        } : tt || {}, tt.toString = tt => "string" === typeof tt ? tt : null === tt || void 0 === tt ? void 0 : tt.message
      }(dt || (dt = {}));
    class Pt {
      constructor(tt, pt, ht, Lt) {
        this._cachedPath = [], this.parent = tt, this.data = pt, this._path = ht, this._key = Lt
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const gt = (tt, pt) => {
      if (jt(pt)) return {
        success: !0,
        data: pt.value
      };
      if (!tt.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const pt = new ft(tt.common.issues);
          return this._error = pt, this._error
        }
      }
    };

    function Ft(tt) {
      if (!tt) return {};
      const {
        errorMap: pt,
        invalid_type_error: ht,
        required_error: Lt,
        description: Rt
      } = tt;
      if (pt && (ht || Lt)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (pt) return {
        errorMap: pt,
        description: Rt
      };
      return {
        errorMap: (pt, Rt) => {
          var At, bt;
          const {
            message: Ut
          } = tt;
          return "invalid_enum_value" === pt.code ? {
            message: null !== Ut && void 0 !== Ut ? Ut : Rt.defaultError
          } : "undefined" === typeof Rt.data ? {
            message: null !== (At = null !== Ut && void 0 !== Ut ? Ut : Lt) && void 0 !== At ? At : Rt.defaultError
          } : "invalid_type" !== pt.code ? {
            message: Rt.defaultError
          } : {
            message: null !== (bt = null !== Ut && void 0 !== Ut ? Ut : ht) && void 0 !== bt ? bt : Rt.defaultError
          }
        },
        description: Rt
      }
    }
    class nt {
      constructor(tt) {
        this.spa = this.safeParseAsync, this._def = tt, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(tt) {
        return Ot(tt.data)
      }
      _getOrReturnCtx(tt, pt) {
        return pt || {
          common: tt.parent.common,
          data: tt.data,
          parsedType: Ot(tt.data),
          schemaErrorMap: this._def.errorMap,
          path: tt.path,
          parent: tt.parent
        }
      }
      _processInputParams(tt) {
        return {
          status: new Qt,
          ctx: {
            common: tt.parent.common,
            data: tt.data,
            parsedType: Ot(tt.data),
            schemaErrorMap: this._def.errorMap,
            path: tt.path,
            parent: tt.parent
          }
        }
      }
      _parseSync(tt) {
        const pt = this._parse(tt);
        if (lt(pt)) throw new Error("Synchronous parse encountered promise.");
        return pt
      }
      _parseAsync(tt) {
        const pt = this._parse(tt);
        return Promise.resolve(pt)
      }
      parse(tt, pt) {
        const ht = this.safeParse(tt, pt);
        if (ht.success) return ht.data;
        throw ht.error
      }
      safeParse(tt, pt) {
        var ht;
        const Lt = {
            common: {
              issues: [],
              async: null !== (ht = null === pt || void 0 === pt ? void 0 : pt.async) && void 0 !== ht && ht,
              contextualErrorMap: null === pt || void 0 === pt ? void 0 : pt.errorMap
            },
            path: (null === pt || void 0 === pt ? void 0 : pt.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: tt,
            parsedType: Ot(tt)
          },
          Rt = this._parseSync({
            data: tt,
            path: Lt.path,
            parent: Lt
          });
        return gt(Lt, Rt)
      }
      async parseAsync(tt, pt) {
        const ht = await this.safeParseAsync(tt, pt);
        if (ht.success) return ht.data;
        throw ht.error
      }
      async safeParseAsync(tt, pt) {
        const ht = {
            common: {
              issues: [],
              contextualErrorMap: null === pt || void 0 === pt ? void 0 : pt.errorMap,
              async: !0
            },
            path: (null === pt || void 0 === pt ? void 0 : pt.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: tt,
            parsedType: Ot(tt)
          },
          Lt = this._parse({
            data: tt,
            path: ht.path,
            parent: ht
          }),
          Rt = await (lt(Lt) ? Lt : Promise.resolve(Lt));
        return gt(ht, Rt)
      }
      refine(tt, pt) {
        const ht = tt => "string" === typeof pt || "undefined" === typeof pt ? {
          message: pt
        } : "function" === typeof pt ? pt(tt) : pt;
        return this._refinement(((pt, Lt) => {
          const Rt = tt(pt),
            At = () => Lt.addIssue({
              code: rt.custom,
              ...ht(pt)
            });
          return "undefined" !== typeof Promise && Rt instanceof Promise ? Rt.then((tt => !!tt || (At(), !1))) : !!Rt || (At(), !1)
        }))
      }
      refinement(tt, pt) {
        return this._refinement(((ht, Lt) => !!tt(ht) || (Lt.addIssue("function" === typeof pt ? pt(ht, Lt) : pt), !1)))
      }
      _refinement(tt) {
        return new Fp({
          schema: this,
          typeName: ap.ZodEffects,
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
        return np.create(this, this._def)
      }
      nullable() {
        return vp.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return Kp.create(this, this._def)
      }
      promise() {
        return gp.create(this, this._def)
      }
      or(tt) {
        return op.create([this, tt], this._def)
      }
      and(tt) {
        return Bp.create(this, tt, this._def)
      }
      transform(tt) {
        return new Fp({
          ...Ft(this._def),
          schema: this,
          typeName: ap.ZodEffects,
          effect: {
            type: "transform",
            transform: tt
          }
        })
      }
      default (tt) {
        const pt = "function" === typeof tt ? tt : () => tt;
        return new Zp({
          ...Ft(this._def),
          innerType: this,
          defaultValue: pt,
          typeName: ap.ZodDefault
        })
      }
      brand() {
        return new xp({
          typeName: ap.ZodBranded,
          type: this,
          ...Ft(this._def)
        })
      } catch (tt) {
        const pt = "function" === typeof tt ? tt : () => tt;
        return new yp({
          ...Ft(this._def),
          innerType: this,
          catchValue: pt,
          typeName: ap.ZodCatch
        })
      }
      describe(tt) {
        return new(0, this.constructor)({
          ...this._def,
          description: tt
        })
      }
      pipe(tt) {
        return Hp.create(this, tt)
      }
      readonly() {
        return Vp.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const vt = /^c[^\s-]{8,}$/i,
      Zt = /^[0-9a-z]+$/,
      yt = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      Nt = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      wt = /^[a-z0-9_-]{21}$/i,
      xt = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      Ht = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let Vt;
    const ct = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      zt = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      Et = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      St = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      Jt = new RegExp(`^${St}$`);

    function tp(tt) {
      let pt = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return tt.precision ? pt = `${pt}\\.\\d{${tt.precision}}` : null == tt.precision && (pt = `${pt}(\\.\\d+)?`), pt
    }

    function pp(tt) {
      let pt = `${St}T${tp(tt)}`;
      const ht = [];
      return ht.push(tt.local ? "Z?" : "Z"), tt.offset && ht.push("([+-]\\d{2}:?\\d{2})"), pt = `${pt}(${ht.join("|")})`, new RegExp(`^${pt}$`)
    }

    function hp(tt, pt) {
      return !("v4" !== pt && pt || !ct.test(tt)) || !("v6" !== pt && pt || !zt.test(tt))
    }
    class Lp extends nt {
      _parse(tt) {
        this._def.coerce && (tt.data = String(tt.data));
        if (this._getType(tt) !== Tt.string) {
          const pt = this._getOrReturnCtx(tt);
          return It(pt, {
            code: rt.invalid_type,
            expected: Tt.string,
            received: pt.parsedType
          }), Yt
        }
        const pt = new Qt;
        let ht;
        for (const Rt of this._def.checks)
          if ("min" === Rt.kind) tt.data.length < Rt.value && (ht = this._getOrReturnCtx(tt, ht), It(ht, {
            code: rt.too_small,
            minimum: Rt.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: Rt.message
          }), pt.pf());
          else if ("max" === Rt.kind) tt.data.length > Rt.value && (ht = this._getOrReturnCtx(tt, ht), It(ht, {
          code: rt.too_big,
          maximum: Rt.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: Rt.message
        }), pt.pf());
        else if ("length" === Rt.kind) {
          const Lt = tt.data.length > Rt.value,
            At = tt.data.length < Rt.value;
          (Lt || At) && (ht = this._getOrReturnCtx(tt, ht), Lt ? It(ht, {
            code: rt.too_big,
            maximum: Rt.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: Rt.message
          }) : At && It(ht, {
            code: rt.too_small,
            minimum: Rt.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: Rt.message
          }), pt.pf())
        } else if ("email" === Rt.kind) Ht.test(tt.data) || (ht = this._getOrReturnCtx(tt, ht), It(ht, {
          validation: "email",
          code: rt.invalid_string,
          message: Rt.message
        }), pt.pf());
        else if ("emoji" === Rt.kind) Vt || (Vt = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), Vt.test(tt.data) || (ht = this._getOrReturnCtx(tt, ht), It(ht, {
          validation: "emoji",
          code: rt.invalid_string,
          message: Rt.message
        }), pt.pf());
        else if ("uuid" === Rt.kind) Nt.test(tt.data) || (ht = this._getOrReturnCtx(tt, ht), It(ht, {
          validation: "uuid",
          code: rt.invalid_string,
          message: Rt.message
        }), pt.pf());
        else if ("nanoid" === Rt.kind) wt.test(tt.data) || (ht = this._getOrReturnCtx(tt, ht), It(ht, {
          validation: "nanoid",
          code: rt.invalid_string,
          message: Rt.message
        }), pt.pf());
        else if ("cuid" === Rt.kind) vt.test(tt.data) || (ht = this._getOrReturnCtx(tt, ht), It(ht, {
          validation: "cuid",
          code: rt.invalid_string,
          message: Rt.message
        }), pt.pf());
        else if ("cuid2" === Rt.kind) Zt.test(tt.data) || (ht = this._getOrReturnCtx(tt, ht), It(ht, {
          validation: "cuid2",
          code: rt.invalid_string,
          message: Rt.message
        }), pt.pf());
        else if ("ulid" === Rt.kind) yt.test(tt.data) || (ht = this._getOrReturnCtx(tt, ht), It(ht, {
          validation: "ulid",
          code: rt.invalid_string,
          message: Rt.message
        }), pt.pf());
        else if ("url" === Rt.kind) try {
          new URL(tt.data)
        } catch (Lt) {
          ht = this._getOrReturnCtx(tt, ht), It(ht, {
            validation: "url",
            code: rt.invalid_string,
            message: Rt.message
          }), pt.pf()
        } else if ("regex" === Rt.kind) {
          Rt.regex.lastIndex = 0;
          Rt.regex.test(tt.data) || (ht = this._getOrReturnCtx(tt, ht), It(ht, {
            validation: "regex",
            code: rt.invalid_string,
            message: Rt.message
          }), pt.pf())
        } else if ("trim" === Rt.kind) tt.data = tt.data.trim();
        else if ("includes" === Rt.kind) tt.data.includes(Rt.value, Rt.position) || (ht = this._getOrReturnCtx(tt, ht), It(ht, {
          code: rt.invalid_string,
          validation: {
            includes: Rt.value,
            position: Rt.position
          },
          message: Rt.message
        }), pt.pf());
        else if ("toLowerCase" === Rt.kind) tt.data = tt.data.toLowerCase();
        else if ("toUpperCase" === Rt.kind) tt.data = tt.data.toUpperCase();
        else if ("startsWith" === Rt.kind) tt.data.startsWith(Rt.value) || (ht = this._getOrReturnCtx(tt, ht), It(ht, {
          code: rt.invalid_string,
          validation: {
            startsWith: Rt.value
          },
          message: Rt.message
        }), pt.pf());
        else if ("endsWith" === Rt.kind) tt.data.endsWith(Rt.value) || (ht = this._getOrReturnCtx(tt, ht), It(ht, {
          code: rt.invalid_string,
          validation: {
            endsWith: Rt.value
          },
          message: Rt.message
        }), pt.pf());
        else if ("datetime" === Rt.kind) {
          pp(Rt).test(tt.data) || (ht = this._getOrReturnCtx(tt, ht), It(ht, {
            code: rt.invalid_string,
            validation: "datetime",
            message: Rt.message
          }), pt.pf())
        } else if ("date" === Rt.kind) {
          Jt.test(tt.data) || (ht = this._getOrReturnCtx(tt, ht), It(ht, {
            code: rt.invalid_string,
            validation: "date",
            message: Rt.message
          }), pt.pf())
        } else if ("time" === Rt.kind) {
          new RegExp(`^${tp(Rt)}$`).test(tt.data) || (ht = this._getOrReturnCtx(tt, ht), It(ht, {
            code: rt.invalid_string,
            validation: "time",
            message: Rt.message
          }), pt.pf())
        } else "duration" === Rt.kind ? xt.test(tt.data) || (ht = this._getOrReturnCtx(tt, ht), It(ht, {
          validation: "duration",
          code: rt.invalid_string,
          message: Rt.message
        }), pt.pf()) : "ip" === Rt.kind ? hp(tt.data, Rt.version) || (ht = this._getOrReturnCtx(tt, ht), It(ht, {
          validation: "ip",
          code: rt.invalid_string,
          message: Rt.message
        }), pt.pf()) : "base64" === Rt.kind ? Et.test(tt.data) || (ht = this._getOrReturnCtx(tt, ht), It(ht, {
          validation: "base64",
          code: rt.invalid_string,
          message: Rt.message
        }), pt.pf()) : Gt.assertNever(Rt);
        return {
          status: pt.value,
          value: tt.data
        }
      }
      _regex(tt, pt, ht) {
        return this.refinement((pt => tt.test(pt)), {
          validation: pt,
          code: rt.invalid_string,
          ...dt.errToObj(ht)
        })
      }
      _addCheck(tt) {
        return new Lp({
          ...this._def,
          checks: [...this._def.checks, tt]
        })
      }
      email(tt) {
        return this._addCheck({
          kind: "email",
          ...dt.errToObj(tt)
        })
      }
      url(tt) {
        return this._addCheck({
          kind: "url",
          ...dt.errToObj(tt)
        })
      }
      emoji(tt) {
        return this._addCheck({
          kind: "emoji",
          ...dt.errToObj(tt)
        })
      }
      uuid(tt) {
        return this._addCheck({
          kind: "uuid",
          ...dt.errToObj(tt)
        })
      }
      nanoid(tt) {
        return this._addCheck({
          kind: "nanoid",
          ...dt.errToObj(tt)
        })
      }
      cuid(tt) {
        return this._addCheck({
          kind: "cuid",
          ...dt.errToObj(tt)
        })
      }
      cuid2(tt) {
        return this._addCheck({
          kind: "cuid2",
          ...dt.errToObj(tt)
        })
      }
      ulid(tt) {
        return this._addCheck({
          kind: "ulid",
          ...dt.errToObj(tt)
        })
      }
      base64(tt) {
        return this._addCheck({
          kind: "base64",
          ...dt.errToObj(tt)
        })
      }
      ip(tt) {
        return this._addCheck({
          kind: "ip",
          ...dt.errToObj(tt)
        })
      }
      datetime(tt) {
        var pt, ht;
        return "string" === typeof tt ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: tt
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === tt || void 0 === tt ? void 0 : tt.precision) ? null : null === tt || void 0 === tt ? void 0 : tt.precision,
          offset: null !== (pt = null === tt || void 0 === tt ? void 0 : tt.offset) && void 0 !== pt && pt,
          local: null !== (ht = null === tt || void 0 === tt ? void 0 : tt.local) && void 0 !== ht && ht,
          ...dt.errToObj(null === tt || void 0 === tt ? void 0 : tt.message)
        })
      }
      date(tt) {
        return this._addCheck({
          kind: "date",
          message: tt
        })
      }
      time(tt) {
        return "string" === typeof tt ? this._addCheck({
          kind: "time",
          precision: null,
          message: tt
        }) : this._addCheck({
          kind: "time",
          precision: "undefined" === typeof(null === tt || void 0 === tt ? void 0 : tt.precision) ? null : null === tt || void 0 === tt ? void 0 : tt.precision,
          ...dt.errToObj(null === tt || void 0 === tt ? void 0 : tt.message)
        })
      }
      duration(tt) {
        return this._addCheck({
          kind: "duration",
          ...dt.errToObj(tt)
        })
      }
      regex(tt, pt) {
        return this._addCheck({
          kind: "regex",
          regex: tt,
          ...dt.errToObj(pt)
        })
      }
      includes(tt, pt) {
        return this._addCheck({
          kind: "includes",
          value: tt,
          position: null === pt || void 0 === pt ? void 0 : pt.position,
          ...dt.errToObj(null === pt || void 0 === pt ? void 0 : pt.message)
        })
      }
      startsWith(tt, pt) {
        return this._addCheck({
          kind: "startsWith",
          value: tt,
          ...dt.errToObj(pt)
        })
      }
      endsWith(tt, pt) {
        return this._addCheck({
          kind: "endsWith",
          value: tt,
          ...dt.errToObj(pt)
        })
      }
      min(tt, pt) {
        return this._addCheck({
          kind: "min",
          value: tt,
          ...dt.errToObj(pt)
        })
      }
      max(tt, pt) {
        return this._addCheck({
          kind: "max",
          value: tt,
          ...dt.errToObj(pt)
        })
      }
      length(tt, pt) {
        return this._addCheck({
          kind: "length",
          value: tt,
          ...dt.errToObj(pt)
        })
      }
      nonempty(tt) {
        return this.min(1, dt.errToObj(tt))
      }
      trim() {
        return new Lp({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new Lp({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new Lp({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((tt => "datetime" === tt.kind))
      }
      get isDate() {
        return !!this._def.checks.find((tt => "date" === tt.kind))
      }
      get isTime() {
        return !!this._def.checks.find((tt => "time" === tt.kind))
      }
      get isDuration() {
        return !!this._def.checks.find((tt => "duration" === tt.kind))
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
      get isNANOID() {
        return !!this._def.checks.find((tt => "nanoid" === tt.kind))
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
      get isBase64() {
        return !!this._def.checks.find((tt => "base64" === tt.kind))
      }
      get minLength() {
        let tt = null;
        for (const pt of this._def.checks) "min" === pt.kind && (null === tt || pt.value > tt) && (tt = pt.value);
        return tt
      }
      get maxLength() {
        let tt = null;
        for (const pt of this._def.checks) "max" === pt.kind && (null === tt || pt.value < tt) && (tt = pt.value);
        return tt
      }
    }

    function Rp(tt, pt) {
      const ht = (tt.toString().split(".")[1] || "").length,
        Lt = (pt.toString().split(".")[1] || "").length,
        Rt = ht > Lt ? ht : Lt;
      return parseInt(tt.toFixed(Rt).replace(".", "")) % parseInt(pt.toFixed(Rt).replace(".", "")) / Math.pow(10, Rt)
    }
    Lp.create = tt => {
      var pt;
      return new Lp({
        checks: [],
        typeName: ap.ZodString,
        coerce: null !== (pt = null === tt || void 0 === tt ? void 0 : tt.coerce) && void 0 !== pt && pt,
        ...Ft(tt)
      })
    };
    class Ap extends nt {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(tt) {
        this._def.coerce && (tt.data = Number(tt.data));
        if (this._getType(tt) !== Tt.number) {
          const pt = this._getOrReturnCtx(tt);
          return It(pt, {
            code: rt.invalid_type,
            expected: Tt.number,
            received: pt.parsedType
          }), Yt
        }
        let pt;
        const ht = new Qt;
        for (const Lt of this._def.checks)
          if ("int" === Lt.kind) Gt.isInteger(tt.data) || (pt = this._getOrReturnCtx(tt, pt), It(pt, {
            code: rt.invalid_type,
            expected: "integer",
            received: "float",
            message: Lt.message
          }), ht.pf());
          else if ("min" === Lt.kind) {
          (Lt.inclusive ? tt.data < Lt.value : tt.data <= Lt.value) && (pt = this._getOrReturnCtx(tt, pt), It(pt, {
            code: rt.too_small,
            minimum: Lt.value,
            type: "number",
            inclusive: Lt.inclusive,
            exact: !1,
            message: Lt.message
          }), ht.pf())
        } else if ("max" === Lt.kind) {
          (Lt.inclusive ? tt.data > Lt.value : tt.data >= Lt.value) && (pt = this._getOrReturnCtx(tt, pt), It(pt, {
            code: rt.too_big,
            maximum: Lt.value,
            type: "number",
            inclusive: Lt.inclusive,
            exact: !1,
            message: Lt.message
          }), ht.pf())
        } else "multipleOf" === Lt.kind ? 0 !== Rp(tt.data, Lt.value) && (pt = this._getOrReturnCtx(tt, pt), It(pt, {
          code: rt.not_multiple_of,
          multipleOf: Lt.value,
          message: Lt.message
        }), ht.pf()) : "finite" === Lt.kind ? Number.isFinite(tt.data) || (pt = this._getOrReturnCtx(tt, pt), It(pt, {
          code: rt.not_finite,
          message: Lt.message
        }), ht.pf()) : Gt.assertNever(Lt);
        return {
          status: ht.value,
          value: tt.data
        }
      }
      gte(tt, pt) {
        return this.setLimit("min", tt, !0, dt.toString(pt))
      }
      gt(tt, pt) {
        return this.setLimit("min", tt, !1, dt.toString(pt))
      }
      lte(tt, pt) {
        return this.setLimit("max", tt, !0, dt.toString(pt))
      }
      lt(tt, pt) {
        return this.setLimit("max", tt, !1, dt.toString(pt))
      }
      setLimit(tt, pt, ht, Lt) {
        return new Ap({
          ...this._def,
          checks: [...this._def.checks, {
            kind: tt,
            value: pt,
            inclusive: ht,
            message: dt.toString(Lt)
          }]
        })
      }
      _addCheck(tt) {
        return new Ap({
          ...this._def,
          checks: [...this._def.checks, tt]
        })
      }
      int(tt) {
        return this._addCheck({
          kind: "int",
          message: dt.toString(tt)
        })
      }
      positive(tt) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: dt.toString(tt)
        })
      }
      negative(tt) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: dt.toString(tt)
        })
      }
      nonpositive(tt) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: dt.toString(tt)
        })
      }
      nonnegative(tt) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: dt.toString(tt)
        })
      }
      multipleOf(tt, pt) {
        return this._addCheck({
          kind: "multipleOf",
          value: tt,
          message: dt.toString(pt)
        })
      }
      finite(tt) {
        return this._addCheck({
          kind: "finite",
          message: dt.toString(tt)
        })
      }
      safe(tt) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: dt.toString(tt)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: dt.toString(tt)
        })
      }
      get minValue() {
        let tt = null;
        for (const pt of this._def.checks) "min" === pt.kind && (null === tt || pt.value > tt) && (tt = pt.value);
        return tt
      }
      get maxValue() {
        let tt = null;
        for (const pt of this._def.checks) "max" === pt.kind && (null === tt || pt.value < tt) && (tt = pt.value);
        return tt
      }
      get isInt() {
        return !!this._def.checks.find((tt => "int" === tt.kind || "multipleOf" === tt.kind && Gt.isInteger(tt.value)))
      }
      get isFinite() {
        let tt = null,
          pt = null;
        for (const ht of this._def.checks) {
          if ("finite" === ht.kind || "int" === ht.kind || "multipleOf" === ht.kind) return !0;
          "min" === ht.kind ? (null === pt || ht.value > pt) && (pt = ht.value) : "max" === ht.kind && (null === tt || ht.value < tt) && (tt = ht.value)
        }
        return Number.isFinite(pt) && Number.isFinite(tt)
      }
    }
    Ap.create = tt => new Ap({
      checks: [],
      typeName: ap.ZodNumber,
      coerce: (null === tt || void 0 === tt ? void 0 : tt.coerce) || !1,
      ...Ft(tt)
    });
    class bp extends nt {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(tt) {
        this._def.coerce && (tt.data = BigInt(tt.data));
        if (this._getType(tt) !== Tt.bigint) {
          const pt = this._getOrReturnCtx(tt);
          return It(pt, {
            code: rt.invalid_type,
            expected: Tt.bigint,
            received: pt.parsedType
          }), Yt
        }
        let pt;
        const ht = new Qt;
        for (const Lt of this._def.checks)
          if ("min" === Lt.kind) {
            (Lt.inclusive ? tt.data < Lt.value : tt.data <= Lt.value) && (pt = this._getOrReturnCtx(tt, pt), It(pt, {
              code: rt.too_small,
              type: "bigint",
              minimum: Lt.value,
              inclusive: Lt.inclusive,
              message: Lt.message
            }), ht.pf())
          } else if ("max" === Lt.kind) {
          (Lt.inclusive ? tt.data > Lt.value : tt.data >= Lt.value) && (pt = this._getOrReturnCtx(tt, pt), It(pt, {
            code: rt.too_big,
            type: "bigint",
            maximum: Lt.value,
            inclusive: Lt.inclusive,
            message: Lt.message
          }), ht.pf())
        } else "multipleOf" === Lt.kind ? tt.data % Lt.value !== BigInt(0) && (pt = this._getOrReturnCtx(tt, pt), It(pt, {
          code: rt.not_multiple_of,
          multipleOf: Lt.value,
          message: Lt.message
        }), ht.pf()) : Gt.assertNever(Lt);
        return {
          status: ht.value,
          value: tt.data
        }
      }
      gte(tt, pt) {
        return this.setLimit("min", tt, !0, dt.toString(pt))
      }
      gt(tt, pt) {
        return this.setLimit("min", tt, !1, dt.toString(pt))
      }
      lte(tt, pt) {
        return this.setLimit("max", tt, !0, dt.toString(pt))
      }
      lt(tt, pt) {
        return this.setLimit("max", tt, !1, dt.toString(pt))
      }
      setLimit(tt, pt, ht, Lt) {
        return new bp({
          ...this._def,
          checks: [...this._def.checks, {
            kind: tt,
            value: pt,
            inclusive: ht,
            message: dt.toString(Lt)
          }]
        })
      }
      _addCheck(tt) {
        return new bp({
          ...this._def,
          checks: [...this._def.checks, tt]
        })
      }
      positive(tt) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: dt.toString(tt)
        })
      }
      negative(tt) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: dt.toString(tt)
        })
      }
      nonpositive(tt) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: dt.toString(tt)
        })
      }
      nonnegative(tt) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: dt.toString(tt)
        })
      }
      multipleOf(tt, pt) {
        return this._addCheck({
          kind: "multipleOf",
          value: tt,
          message: dt.toString(pt)
        })
      }
      get minValue() {
        let tt = null;
        for (const pt of this._def.checks) "min" === pt.kind && (null === tt || pt.value > tt) && (tt = pt.value);
        return tt
      }
      get maxValue() {
        let tt = null;
        for (const pt of this._def.checks) "max" === pt.kind && (null === tt || pt.value < tt) && (tt = pt.value);
        return tt
      }
    }
    bp.create = tt => {
      var pt;
      return new bp({
        checks: [],
        typeName: ap.ZodBigInt,
        coerce: null !== (pt = null === tt || void 0 === tt ? void 0 : tt.coerce) && void 0 !== pt && pt,
        ...Ft(tt)
      })
    };
    class Up extends nt {
      _parse(tt) {
        this._def.coerce && (tt.data = Boolean(tt.data));
        if (this._getType(tt) !== Tt.boolean) {
          const pt = this._getOrReturnCtx(tt);
          return It(pt, {
            code: rt.invalid_type,
            expected: Tt.boolean,
            received: pt.parsedType
          }), Yt
        }
        return Dt(tt.data)
      }
    }
    Up.create = tt => new Up({
      typeName: ap.ZodBoolean,
      coerce: (null === tt || void 0 === tt ? void 0 : tt.coerce) || !1,
      ...Ft(tt)
    });
    class Gp extends nt {
      _parse(tt) {
        this._def.coerce && (tt.data = new Date(tt.data));
        if (this._getType(tt) !== Tt.date) {
          const pt = this._getOrReturnCtx(tt);
          return It(pt, {
            code: rt.invalid_type,
            expected: Tt.date,
            received: pt.parsedType
          }), Yt
        }
        if (isNaN(tt.data.getTime())) {
          return It(this._getOrReturnCtx(tt), {
            code: rt.invalid_date
          }), Yt
        }
        const pt = new Qt;
        let ht;
        for (const Lt of this._def.checks) "min" === Lt.kind ? tt.data.getTime() < Lt.value && (ht = this._getOrReturnCtx(tt, ht), It(ht, {
          code: rt.too_small,
          message: Lt.message,
          inclusive: !0,
          exact: !1,
          minimum: Lt.value,
          type: "date"
        }), pt.pf()) : "max" === Lt.kind ? tt.data.getTime() > Lt.value && (ht = this._getOrReturnCtx(tt, ht), It(ht, {
          code: rt.too_big,
          message: Lt.message,
          inclusive: !0,
          exact: !1,
          maximum: Lt.value,
          type: "date"
        }), pt.pf()) : Gt.assertNever(Lt);
        return {
          status: pt.value,
          value: new Date(tt.data.getTime())
        }
      }
      _addCheck(tt) {
        return new Gp({
          ...this._def,
          checks: [...this._def.checks, tt]
        })
      }
      min(tt, pt) {
        return this._addCheck({
          kind: "min",
          value: tt.getTime(),
          message: dt.toString(pt)
        })
      }
      max(tt, pt) {
        return this._addCheck({
          kind: "max",
          value: tt.getTime(),
          message: dt.toString(pt)
        })
      }
      get minDate() {
        let tt = null;
        for (const pt of this._def.checks) "min" === pt.kind && (null === tt || pt.value > tt) && (tt = pt.value);
        return null != tt ? new Date(tt) : null
      }
      get maxDate() {
        let tt = null;
        for (const pt of this._def.checks) "max" === pt.kind && (null === tt || pt.value < tt) && (tt = pt.value);
        return null != tt ? new Date(tt) : null
      }
    }
    Gp.create = tt => new Gp({
      checks: [],
      coerce: (null === tt || void 0 === tt ? void 0 : tt.coerce) || !1,
      typeName: ap.ZodDate,
      ...Ft(tt)
    });
    class ep extends nt {
      _parse(tt) {
        if (this._getType(tt) !== Tt.symbol) {
          const pt = this._getOrReturnCtx(tt);
          return It(pt, {
            code: rt.invalid_type,
            expected: Tt.symbol,
            received: pt.parsedType
          }), Yt
        }
        return Dt(tt.data)
      }
    }
    ep.create = tt => new ep({
      typeName: ap.ZodSymbol,
      ...Ft(tt)
    });
    class kp extends nt {
      _parse(tt) {
        if (this._getType(tt) !== Tt.undefined) {
          const pt = this._getOrReturnCtx(tt);
          return It(pt, {
            code: rt.invalid_type,
            expected: Tt.undefined,
            received: pt.parsedType
          }), Yt
        }
        return Dt(tt.data)
      }
    }
    kp.create = tt => new kp({
      typeName: ap.ZodUndefined,
      ...Ft(tt)
    });
    class mp extends nt {
      _parse(tt) {
        if (this._getType(tt) !== Tt.null) {
          const pt = this._getOrReturnCtx(tt);
          return It(pt, {
            code: rt.invalid_type,
            expected: Tt.null,
            received: pt.parsedType
          }), Yt
        }
        return Dt(tt.data)
      }
    }
    mp.create = tt => new mp({
      typeName: ap.ZodNull,
      ...Ft(tt)
    });
    class Tp extends nt {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(tt) {
        return Dt(tt.data)
      }
    }
    Tp.create = tt => new Tp({
      typeName: ap.ZodAny,
      ...Ft(tt)
    });
    class Op extends nt {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(tt) {
        return Dt(tt.data)
      }
    }
    Op.create = tt => new Op({
      typeName: ap.ZodUnknown,
      ...Ft(tt)
    });
    class rp extends nt {
      _parse(tt) {
        const pt = this._getOrReturnCtx(tt);
        return It(pt, {
          code: rt.invalid_type,
          expected: Tt.never,
          received: pt.parsedType
        }), Yt
      }
    }
    rp.create = tt => new rp({
      typeName: ap.ZodNever,
      ...Ft(tt)
    });
    class fp extends nt {
      _parse(tt) {
        if (this._getType(tt) !== Tt.undefined) {
          const pt = this._getOrReturnCtx(tt);
          return It(pt, {
            code: rt.invalid_type,
            expected: Tt.void,
            received: pt.parsedType
          }), Yt
        }
        return Dt(tt.data)
      }
    }
    fp.create = tt => new fp({
      typeName: ap.ZodVoid,
      ...Ft(tt)
    });
    class Kp extends nt {
      _parse(tt) {
        const {
          ctx: pt,
          status: ht
        } = this._processInputParams(tt), Lt = this._def;
        if (pt.parsedType !== Tt.array) return It(pt, {
          code: rt.invalid_type,
          expected: Tt.array,
          received: pt.parsedType
        }), Yt;
        if (null !== Lt.exactLength) {
          const tt = pt.data.length > Lt.exactLength.value,
            Rt = pt.data.length < Lt.exactLength.value;
          (tt || Rt) && (It(pt, {
            code: tt ? rt.too_big : rt.too_small,
            minimum: Rt ? Lt.exactLength.value : void 0,
            maximum: tt ? Lt.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: Lt.exactLength.message
          }), ht.pf())
        }
        if (null !== Lt.minLength && pt.data.length < Lt.minLength.value && (It(pt, {
            code: rt.too_small,
            minimum: Lt.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: Lt.minLength.message
          }), ht.pf()), null !== Lt.maxLength && pt.data.length > Lt.maxLength.value && (It(pt, {
            code: rt.too_big,
            maximum: Lt.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: Lt.maxLength.message
          }), ht.pf()), pt.common.async) return Promise.all([...pt.data].map(((tt, ht) => Lt.type._parseAsync(new Pt(pt, tt, pt.path, ht))))).then((tt => Qt.mergeArray(ht, tt)));
        const Rt = [...pt.data].map(((tt, ht) => Lt.type._parseSync(new Pt(pt, tt, pt.path, ht))));
        return Qt.mergeArray(ht, Rt)
      }
      get element() {
        return this._def.type
      }
      min(tt, pt) {
        return new Kp({
          ...this._def,
          minLength: {
            value: tt,
            message: dt.toString(pt)
          }
        })
      }
      max(tt, pt) {
        return new Kp({
          ...this._def,
          maxLength: {
            value: tt,
            message: dt.toString(pt)
          }
        })
      }
      length(tt, pt) {
        return new Kp({
          ...this._def,
          exactLength: {
            value: tt,
            message: dt.toString(pt)
          }
        })
      }
      nonempty(tt) {
        return this.min(1, tt)
      }
    }

    function ip(tt) {
      if (tt instanceof qp) {
        const pt = {};
        for (const ht in tt.shape) {
          const Lt = tt.shape[ht];
          pt[ht] = np.create(ip(Lt))
        }
        return new qp({
          ...tt._def,
          shape: () => pt
        })
      }
      return tt instanceof Kp ? new Kp({
        ...tt._def,
        type: ip(tt.element)
      }) : tt instanceof np ? np.create(ip(tt.unwrap())) : tt instanceof vp ? vp.create(ip(tt.unwrap())) : tt instanceof Dp ? Dp.create(tt.items.map((tt => ip(tt)))) : tt
    }
    Kp.create = (tt, pt) => new Kp({
      type: tt,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: ap.ZodArray,
      ...Ft(pt)
    });
    class qp extends nt {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const tt = this._def.shape(),
          pt = Gt.objectKeys(tt);
        return this._cached = {
          shape: tt,
          keys: pt
        }
      }
      _parse(tt) {
        if (this._getType(tt) !== Tt.object) {
          const pt = this._getOrReturnCtx(tt);
          return It(pt, {
            code: rt.invalid_type,
            expected: Tt.object,
            received: pt.parsedType
          }), Yt
        }
        const {
          status: pt,
          ctx: ht
        } = this._processInputParams(tt), {
          shape: Lt,
          keys: Rt
        } = this._getCached(), At = [];
        if (!(this._def.catchall instanceof rp && "strip" === this._def.unknownKeys))
          for (const Ut in ht.data) Rt.includes(Ut) || At.push(Ut);
        const bt = [];
        for (const Ut of Rt) {
          const tt = Lt[Ut],
            pt = ht.data[Ut];
          bt.push({
            key: {
              status: "valid",
              value: Ut
            },
            value: tt._parse(new Pt(ht, pt, ht.path, Ut)),
            alwaysSet: Ut in ht.data
          })
        }
        if (this._def.catchall instanceof rp) {
          const tt = this._def.unknownKeys;
          if ("passthrough" === tt)
            for (const pt of At) bt.push({
              key: {
                status: "valid",
                value: pt
              },
              value: {
                status: "valid",
                value: ht.data[pt]
              }
            });
          else if ("strict" === tt) At.length > 0 && (It(ht, {
            code: rt.unrecognized_keys,
            keys: At
          }), pt.pf());
          else if ("strip" !== tt) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const tt = this._def.catchall;
          for (const pt of At) {
            const Lt = ht.data[pt];
            bt.push({
              key: {
                status: "valid",
                value: pt
              },
              value: tt._parse(new Pt(ht, Lt, ht.path, pt)),
              alwaysSet: pt in ht.data
            })
          }
        }
        return ht.common.async ? Promise.resolve().then((async () => {
          const tt = [];
          for (const pt of bt) {
            const ht = await pt.key,
              Lt = await pt.value;
            tt.push({
              key: ht,
              value: Lt,
              alwaysSet: pt.alwaysSet
            })
          }
          return tt
        })).then((tt => Qt.mergeObjectSync(pt, tt))) : Qt.mergeObjectSync(pt, bt)
      }
      get shape() {
        return this._def.shape()
      }
      strict(tt) {
        return dt.errToObj, new qp({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== tt ? {
            errorMap: (pt, ht) => {
              var Lt, Rt, At, bt;
              const Ut = null !== (At = null === (Rt = (Lt = this._def).errorMap) || void 0 === Rt ? void 0 : Rt.call(Lt, pt, ht).message) && void 0 !== At ? At : ht.defaultError;
              return "unrecognized_keys" === pt.code ? {
                message: null !== (bt = dt.errToObj(tt).message) && void 0 !== bt ? bt : Ut
              } : {
                message: Ut
              }
            }
          } : {}
        })
      }
      strip() {
        return new qp({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new qp({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(tt) {
        return new qp({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...tt
          })
        })
      }
      merge(tt) {
        return new qp({
          unknownKeys: tt._def.unknownKeys,
          catchall: tt._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...tt._def.shape()
          }),
          typeName: ap.ZodObject
        })
      }
      setKey(tt, pt) {
        return this.augment({
          [tt]: pt
        })
      }
      catchall(tt) {
        return new qp({
          ...this._def,
          catchall: tt
        })
      }
      BO(tt) {
        const pt = {};
        return Gt.objectKeys(tt).forEach((ht => {
          tt[ht] && this.shape[ht] && (pt[ht] = this.shape[ht])
        })), new qp({
          ...this._def,
          shape: () => pt
        })
      }
      omit(tt) {
        const pt = {};
        return Gt.objectKeys(this.shape).forEach((ht => {
          tt[ht] || (pt[ht] = this.shape[ht])
        })), new qp({
          ...this._def,
          shape: () => pt
        })
      }
      deepPartial() {
        return ip(this)
      }
      partial(tt) {
        const pt = {};
        return Gt.objectKeys(this.shape).forEach((ht => {
          const Lt = this.shape[ht];
          tt && !tt[ht] ? pt[ht] = Lt : pt[ht] = Lt.optional()
        })), new qp({
          ...this._def,
          shape: () => pt
        })
      }
      required(tt) {
        const pt = {};
        return Gt.objectKeys(this.shape).forEach((ht => {
          if (tt && !tt[ht]) pt[ht] = this.shape[ht];
          else {
            let tt = this.shape[ht];
            for (; tt instanceof np;) tt = tt._def.innerType;
            pt[ht] = tt
          }
        })), new qp({
          ...this._def,
          shape: () => pt
        })
      }
      keyof() {
        return dp(Gt.objectKeys(this.shape))
      }
    }
    qp.create = (tt, pt) => new qp({
      shape: () => tt,
      unknownKeys: "strip",
      catchall: rp.create(),
      typeName: ap.ZodObject,
      ...Ft(pt)
    }), qp.strictCreate = (tt, pt) => new qp({
      shape: () => tt,
      unknownKeys: "strict",
      catchall: rp.create(),
      typeName: ap.ZodObject,
      ...Ft(pt)
    }), qp.lazycreate = (tt, pt) => new qp({
      shape: tt,
      unknownKeys: "strip",
      catchall: rp.create(),
      typeName: ap.ZodObject,
      ...Ft(pt)
    });
    class op extends nt {
      _parse(tt) {
        const {
          ctx: pt
        } = this._processInputParams(tt), ht = this._def.options;
        if (pt.common.async) return Promise.all(ht.map((async tt => {
          const ht = {
            ...pt,
            common: {
              ...pt.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await tt._parseAsync({
              data: pt.data,
              path: pt.path,
              parent: ht
            }),
            ctx: ht
          }
        }))).then((function(tt) {
          for (const pt of tt)
            if ("valid" === pt.result.status) return pt.result;
          for (const Lt of tt)
            if ("pf" === Lt.result.status) return pt.common.issues.push(...Lt.ctx.common.issues), Lt.result;
          const ht = tt.map((tt => new ft(tt.ctx.common.issues)));
          return It(pt, {
            code: rt.invalid_union,
            unionErrors: ht
          }), Yt
        }));
        {
          let tt;
          const Lt = [];
          for (const At of ht) {
            const ht = {
                ...pt,
                common: {
                  ...pt.common,
                  issues: []
                },
                parent: null
              },
              Rt = At._parseSync({
                data: pt.data,
                path: pt.path,
                parent: ht
              });
            if ("valid" === Rt.status) return Rt;
            "pf" !== Rt.status || tt || (tt = {
              result: Rt,
              ctx: ht
            }), ht.common.issues.length && Lt.push(ht.common.issues)
          }
          if (tt) return pt.common.issues.push(...tt.ctx.common.issues), tt.result;
          const Rt = Lt.map((tt => new ft(tt)));
          return It(pt, {
            code: rt.invalid_union,
            unionErrors: Rt
          }), Yt
        }
      }
      get options() {
        return this._def.options
      }
    }
    op.create = (tt, pt) => new op({
      options: tt,
      typeName: ap.ZodUnion,
      ...Ft(pt)
    });
    const Ip = tt => tt instanceof Xp ? Ip(tt.schema) : tt instanceof Fp ? Ip(tt.innerType()) : tt instanceof sp ? [tt.value] : tt instanceof Wp ? tt.options : tt instanceof Pp ? Gt.objectValues(tt.enum) : tt instanceof Zp ? Ip(tt._def.innerType) : tt instanceof kp ? [void 0] : tt instanceof mp ? [null] : tt instanceof np ? [void 0, ...Ip(tt.unwrap())] : tt instanceof vp ? [null, ...Ip(tt.unwrap())] : tt instanceof xp || tt instanceof Vp ? Ip(tt.unwrap()) : tt instanceof yp ? Ip(tt._def.innerType) : [];
    class Qp extends nt {
      _parse(tt) {
        const {
          ctx: pt
        } = this._processInputParams(tt);
        if (pt.parsedType !== Tt.object) return It(pt, {
          code: rt.invalid_type,
          expected: Tt.object,
          received: pt.parsedType
        }), Yt;
        const ht = this.discriminator,
          Lt = pt.data[ht],
          Rt = this.optionsMap.get(Lt);
        return Rt ? pt.common.async ? Rt._parseAsync({
          data: pt.data,
          path: pt.path,
          parent: pt
        }) : Rt._parseSync({
          data: pt.data,
          path: pt.path,
          parent: pt
        }) : (It(pt, {
          code: rt.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [ht]
        }), Yt)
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
      static create(tt, pt, ht) {
        const Lt = new Map;
        for (const Rt of pt) {
          const pt = Ip(Rt.shape[tt]);
          if (!pt.length) throw new Error(`A discriminator value for key \`${tt}\` could not be extracted from all schema options`);
          for (const ht of pt) {
            if (Lt.has(ht)) throw new Error(`Discriminator property ${String(tt)} has duplicate value ${String(ht)}`);
            Lt.set(ht, Rt)
          }
        }
        return new Qp({
          typeName: ap.ZodDiscriminatedUnion,
          discriminator: tt,
          options: pt,
          optionsMap: Lt,
          ...Ft(ht)
        })
      }
    }

    function Yp(tt, pt) {
      const ht = Ot(tt),
        Lt = Ot(pt);
      if (tt === pt) return {
        valid: !0,
        data: tt
      };
      if (ht === Tt.object && Lt === Tt.object) {
        const ht = Gt.objectKeys(pt),
          Lt = Gt.objectKeys(tt).filter((tt => -1 !== ht.indexOf(tt))),
          Rt = {
            ...tt,
            ...pt
          };
        for (const At of Lt) {
          const ht = Yp(tt[At], pt[At]);
          if (!ht.valid) return {
            valid: !1
          };
          Rt[At] = ht.data
        }
        return {
          valid: !0,
          data: Rt
        }
      }
      if (ht === Tt.array && Lt === Tt.array) {
        if (tt.length !== pt.length) return {
          valid: !1
        };
        const ht = [];
        for (let Lt = 0; Lt < tt.length; Lt++) {
          const Rt = Yp(tt[Lt], pt[Lt]);
          if (!Rt.valid) return {
            valid: !1
          };
          ht.push(Rt.data)
        }
        return {
          valid: !0,
          data: ht
        }
      }
      return ht === Tt.date && Lt === Tt.date && +tt === +pt ? {
        valid: !0,
        data: tt
      } : {
        valid: !1
      }
    }
    class Bp extends nt {
      _parse(tt) {
        const {
          status: pt,
          ctx: ht
        } = this._processInputParams(tt), Lt = (tt, Lt) => {
          if (Mt(tt) || Mt(Lt)) return Yt;
          const Rt = Yp(tt.value, Lt.value);
          return Rt.valid ? ((Ct(tt) || Ct(Lt)) && pt.pf(), {
            status: pt.value,
            value: Rt.data
          }) : (It(ht, {
            code: rt.invalid_intersection_types
          }), Yt)
        };
        return ht.common.async ? Promise.all([this._def.left._parseAsync({
          data: ht.data,
          path: ht.path,
          parent: ht
        }), this._def.right._parseAsync({
          data: ht.data,
          path: ht.path,
          parent: ht
        })]).then((tt => {
          let [pt, ht] = tt;
          return Lt(pt, ht)
        })) : Lt(this._def.left._parseSync({
          data: ht.data,
          path: ht.path,
          parent: ht
        }), this._def.right._parseSync({
          data: ht.data,
          path: ht.path,
          parent: ht
        }))
      }
    }
    Bp.create = (tt, pt, ht) => new Bp({
      left: tt,
      right: pt,
      typeName: ap.ZodIntersection,
      ...Ft(ht)
    });
    class Dp extends nt {
      _parse(tt) {
        const {
          status: pt,
          ctx: ht
        } = this._processInputParams(tt);
        if (ht.parsedType !== Tt.array) return It(ht, {
          code: rt.invalid_type,
          expected: Tt.array,
          received: ht.parsedType
        }), Yt;
        if (ht.data.length < this._def.items.length) return It(ht, {
          code: rt.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), Yt;
        !this._def.rest && ht.data.length > this._def.items.length && (It(ht, {
          code: rt.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), pt.pf());
        const Lt = [...ht.data].map(((tt, pt) => {
          const Lt = this._def.items[pt] || this._def.rest;
          return Lt ? Lt._parse(new Pt(ht, tt, ht.path, pt)) : null
        })).filter((tt => !!tt));
        return ht.common.async ? Promise.all(Lt).then((tt => Qt.mergeArray(pt, tt))) : Qt.mergeArray(pt, Lt)
      }
      get items() {
        return this._def.items
      }
      rest(tt) {
        return new Dp({
          ...this._def,
          rest: tt
        })
      }
    }
    Dp.create = (tt, pt) => {
      if (!Array.isArray(tt)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new Dp({
        items: tt,
        typeName: ap.ZodTuple,
        rest: null,
        ...Ft(pt)
      })
    };
    class Mp extends nt {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(tt) {
        const {
          status: pt,
          ctx: ht
        } = this._processInputParams(tt);
        if (ht.parsedType !== Tt.object) return It(ht, {
          code: rt.invalid_type,
          expected: Tt.object,
          received: ht.parsedType
        }), Yt;
        const Lt = [],
          Rt = this._def.keyType,
          At = this._def.valueType;
        for (const bt in ht.data) Lt.push({
          key: Rt._parse(new Pt(ht, bt, ht.path, bt)),
          value: At._parse(new Pt(ht, ht.data[bt], ht.path, bt)),
          alwaysSet: bt in ht.data
        });
        return ht.common.async ? Qt.mergeObjectAsync(pt, Lt) : Qt.mergeObjectSync(pt, Lt)
      }
      get element() {
        return this._def.valueType
      }
      static create(tt, pt, ht) {
        return new Mp(pt instanceof nt ? {
          keyType: tt,
          valueType: pt,
          typeName: ap.ZodRecord,
          ...Ft(ht)
        } : {
          keyType: Lp.create(),
          valueType: tt,
          typeName: ap.ZodRecord,
          ...Ft(pt)
        })
      }
    }
    class Cp extends nt {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(tt) {
        const {
          status: pt,
          ctx: ht
        } = this._processInputParams(tt);
        if (ht.parsedType !== Tt.map) return It(ht, {
          code: rt.invalid_type,
          expected: Tt.map,
          received: ht.parsedType
        }), Yt;
        const Lt = this._def.keyType,
          Rt = this._def.valueType,
          At = [...ht.data.entries()].map(((tt, pt) => {
            let [At, bt] = tt;
            return {
              key: Lt._parse(new Pt(ht, At, ht.path, [pt, "key"])),
              value: Rt._parse(new Pt(ht, bt, ht.path, [pt, "value"]))
            }
          }));
        if (ht.common.async) {
          const tt = new Map;
          return Promise.resolve().then((async () => {
            for (const ht of At) {
              const Lt = await ht.key,
                Rt = await ht.value;
              if ("aborted" === Lt.status || "aborted" === Rt.status) return Yt;
              "pf" !== Lt.status && "pf" !== Rt.status || pt.pf(), tt.set(Lt.value, Rt.value)
            }
            return {
              status: pt.value,
              value: tt
            }
          }))
        } {
          const tt = new Map;
          for (const ht of At) {
            const Lt = ht.key,
              Rt = ht.value;
            if ("aborted" === Lt.status || "aborted" === Rt.status) return Yt;
            "pf" !== Lt.status && "pf" !== Rt.status || pt.pf(), tt.set(Lt.value, Rt.value)
          }
          return {
            status: pt.value,
            value: tt
          }
        }
      }
    }
    Cp.create = (tt, pt, ht) => new Cp({
      valueType: pt,
      keyType: tt,
      typeName: ap.ZodMap,
      ...Ft(ht)
    });
    class jp extends nt {
      _parse(tt) {
        const {
          status: pt,
          ctx: ht
        } = this._processInputParams(tt);
        if (ht.parsedType !== Tt.set) return It(ht, {
          code: rt.invalid_type,
          expected: Tt.set,
          received: ht.parsedType
        }), Yt;
        const Lt = this._def;
        null !== Lt.minSize && ht.data.size < Lt.minSize.value && (It(ht, {
          code: rt.too_small,
          minimum: Lt.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: Lt.minSize.message
        }), pt.pf()), null !== Lt.maxSize && ht.data.size > Lt.maxSize.value && (It(ht, {
          code: rt.too_big,
          maximum: Lt.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: Lt.maxSize.message
        }), pt.pf());
        const Rt = this._def.valueType;

        function At(tt) {
          const ht = new Set;
          for (const Lt of tt) {
            if ("aborted" === Lt.status) return Yt;
            "pf" === Lt.status && pt.pf(), ht.add(Lt.value)
          }
          return {
            status: pt.value,
            value: ht
          }
        }
        const bt = [...ht.data.values()].map(((tt, pt) => Rt._parse(new Pt(ht, tt, ht.path, pt))));
        return ht.common.async ? Promise.all(bt).then((tt => At(tt))) : At(bt)
      }
      min(tt, pt) {
        return new jp({
          ...this._def,
          minSize: {
            value: tt,
            message: dt.toString(pt)
          }
        })
      }
      max(tt, pt) {
        return new jp({
          ...this._def,
          maxSize: {
            value: tt,
            message: dt.toString(pt)
          }
        })
      }
      size(tt, pt) {
        return this.min(tt, pt).max(tt, pt)
      }
      nonempty(tt) {
        return this.min(1, tt)
      }
    }
    jp.create = (tt, pt) => new jp({
      valueType: tt,
      minSize: null,
      maxSize: null,
      typeName: ap.ZodSet,
      ...Ft(pt)
    });
    class lp extends nt {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(tt) {
        const {
          ctx: pt
        } = this._processInputParams(tt);
        if (pt.parsedType !== Tt.function) return It(pt, {
          code: rt.invalid_type,
          expected: Tt.function,
          received: pt.parsedType
        }), Yt;

        function ht(tt, ht) {
          return ot({
            data: tt,
            path: pt.path,
            errorMaps: [pt.common.contextualErrorMap, pt.schemaErrorMap, qt(), Kt].filter((tt => !!tt)),
            issueData: {
              code: rt.invalid_arguments,
              argumentsError: ht
            }
          })
        }

        function Lt(tt, ht) {
          return ot({
            data: tt,
            path: pt.path,
            errorMaps: [pt.common.contextualErrorMap, pt.schemaErrorMap, qt(), Kt].filter((tt => !!tt)),
            issueData: {
              code: rt.invalid_return_type,
              returnTypeError: ht
            }
          })
        }
        const Rt = {
            errorMap: pt.common.contextualErrorMap
          },
          At = pt.data;
        if (this._def.returns instanceof gp) {
          const tt = this;
          return Dt((async function() {
            for (var pt = arguments.length, bt = new Array(pt), Ut = 0; Ut < pt; Ut++) bt[Ut] = arguments[Ut];
            const Gt = new ft([]),
              et = await tt._def.args.parseAsync(bt, Rt).catch((tt => {
                throw Gt.addIssue(ht(bt, tt)), Gt
              })),
              kt = await Reflect.apply(At, this, et);
            return await tt._def.returns._def.type.parseAsync(kt, Rt).catch((tt => {
              throw Gt.addIssue(Lt(kt, tt)), Gt
            }))
          }))
        } {
          const tt = this;
          return Dt((function() {
            for (var pt = arguments.length, bt = new Array(pt), Ut = 0; Ut < pt; Ut++) bt[Ut] = arguments[Ut];
            const Gt = tt._def.args.safeParse(bt, Rt);
            if (!Gt.success) throw new ft([ht(bt, Gt.error)]);
            const et = Reflect.apply(At, this, Gt.data),
              kt = tt._def.returns.safeParse(et, Rt);
            if (!kt.success) throw new ft([Lt(et, kt.error)]);
            return kt.data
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
        for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
        return new lp({
          ...this._def,
          args: Dp.create(pt).rest(Op.create())
        })
      }
      returns(tt) {
        return new lp({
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
      static create(tt, pt, ht) {
        return new lp({
          args: tt || Dp.create([]).rest(Op.create()),
          returns: pt || Op.create(),
          typeName: ap.ZodFunction,
          ...Ft(ht)
        })
      }
    }
    class Xp extends nt {
      get schema() {
        return this._def.getter()
      }
      _parse(tt) {
        const {
          ctx: pt
        } = this._processInputParams(tt);
        return this._def.getter()._parse({
          data: pt.data,
          path: pt.path,
          parent: pt
        })
      }
    }
    Xp.create = (tt, pt) => new Xp({
      getter: tt,
      typeName: ap.ZodLazy,
      ...Ft(pt)
    });
    class sp extends nt {
      _parse(tt) {
        if (tt.data !== this._def.value) {
          const pt = this._getOrReturnCtx(tt);
          return It(pt, {
            received: pt.data,
            code: rt.invalid_literal,
            expected: this._def.value
          }), Yt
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

    function dp(tt, pt) {
      return new Wp({
        values: tt,
        typeName: ap.ZodEnum,
        ...Ft(pt)
      })
    }
    sp.create = (tt, pt) => new sp({
      value: tt,
      typeName: ap.ZodLiteral,
      ...Ft(pt)
    });
    class Wp extends nt {
      constructor() {
        super(...arguments), Wt.set(this, void 0)
      }
      _parse(tt) {
        if ("string" !== typeof tt.data) {
          const pt = this._getOrReturnCtx(tt),
            ht = this._def.values;
          return It(pt, {
            expected: Gt.joinValues(ht),
            received: pt.parsedType,
            code: rt.invalid_type
          }), Yt
        }
        if (Xt(this, Wt) || st(this, Wt, new Set(this._def.values)), !Xt(this, Wt).has(tt.data)) {
          const pt = this._getOrReturnCtx(tt),
            ht = this._def.values;
          return It(pt, {
            received: pt.data,
            code: rt.invalid_enum_value,
            options: ht
          }), Yt
        }
        return Dt(tt.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const tt = {};
        for (const pt of this._def.values) tt[pt] = pt;
        return tt
      }
      get Values() {
        const tt = {};
        for (const pt of this._def.values) tt[pt] = pt;
        return tt
      }
      get Enum() {
        const tt = {};
        for (const pt of this._def.values) tt[pt] = pt;
        return tt
      }
      extract(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return Wp.create(tt, {
          ...this._def,
          ...pt
        })
      }
      exclude(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return Wp.create(this.options.filter((pt => !tt.includes(pt))), {
          ...this._def,
          ...pt
        })
      }
    }
    Wt = new WeakMap, Wp.create = dp;
    class Pp extends nt {
      constructor() {
        super(...arguments), ut.set(this, void 0)
      }
      _parse(tt) {
        const pt = Gt.getValidEnumValues(this._def.values),
          ht = this._getOrReturnCtx(tt);
        if (ht.parsedType !== Tt.string && ht.parsedType !== Tt.number) {
          const tt = Gt.objectValues(pt);
          return It(ht, {
            expected: Gt.joinValues(tt),
            received: ht.parsedType,
            code: rt.invalid_type
          }), Yt
        }
        if (Xt(this, ut) || st(this, ut, new Set(Gt.getValidEnumValues(this._def.values))), !Xt(this, ut).has(tt.data)) {
          const tt = Gt.objectValues(pt);
          return It(ht, {
            received: ht.data,
            code: rt.invalid_enum_value,
            options: tt
          }), Yt
        }
        return Dt(tt.data)
      }
      get enum() {
        return this._def.values
      }
    }
    ut = new WeakMap, Pp.create = (tt, pt) => new Pp({
      values: tt,
      typeName: ap.ZodNativeEnum,
      ...Ft(pt)
    });
    class gp extends nt {
      unwrap() {
        return this._def.type
      }
      _parse(tt) {
        const {
          ctx: pt
        } = this._processInputParams(tt);
        if (pt.parsedType !== Tt.promise && !1 === pt.common.async) return It(pt, {
          code: rt.invalid_type,
          expected: Tt.promise,
          received: pt.parsedType
        }), Yt;
        const ht = pt.parsedType === Tt.promise ? pt.data : Promise.resolve(pt.data);
        return Dt(ht.then((tt => this._def.type.parseAsync(tt, {
          path: pt.path,
          errorMap: pt.common.contextualErrorMap
        }))))
      }
    }
    gp.create = (tt, pt) => new gp({
      type: tt,
      typeName: ap.ZodPromise,
      ...Ft(pt)
    });
    class Fp extends nt {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === ap.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(tt) {
        const {
          status: pt,
          ctx: ht
        } = this._processInputParams(tt), Lt = this._def.effect || null, Rt = {
          addIssue: tt => {
            It(ht, tt), tt.fatal ? pt.abort() : pt.pf()
          },
          get path() {
            return ht.path
          }
        };
        if (Rt.addIssue = Rt.addIssue.bind(Rt), "preprocess" === Lt.type) {
          const tt = Lt.transform(ht.data, Rt);
          if (ht.common.async) return Promise.resolve(tt).then((async tt => {
            if ("aborted" === pt.value) return Yt;
            const Lt = await this._def.schema._parseAsync({
              data: tt,
              path: ht.path,
              parent: ht
            });
            return "aborted" === Lt.status ? Yt : "pf" === Lt.status || "pf" === pt.value ? Bt(Lt.value) : Lt
          }));
          {
            if ("aborted" === pt.value) return Yt;
            const Lt = this._def.schema._parseSync({
              data: tt,
              path: ht.path,
              parent: ht
            });
            return "aborted" === Lt.status ? Yt : "pf" === Lt.status || "pf" === pt.value ? Bt(Lt.value) : Lt
          }
        }
        if ("refinement" === Lt.type) {
          const tt = tt => {
            const pt = Lt.refinement(tt, Rt);
            if (ht.common.async) return Promise.resolve(pt);
            if (pt instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return tt
          };
          if (!1 === ht.common.async) {
            const Lt = this._def.schema._parseSync({
              data: ht.data,
              path: ht.path,
              parent: ht
            });
            return "aborted" === Lt.status ? Yt : ("pf" === Lt.status && pt.pf(), tt(Lt.value), {
              status: pt.value,
              value: Lt.value
            })
          }
          return this._def.schema._parseAsync({
            data: ht.data,
            path: ht.path,
            parent: ht
          }).then((ht => "aborted" === ht.status ? Yt : ("pf" === ht.status && pt.pf(), tt(ht.value).then((() => ({
            status: pt.value,
            value: ht.value
          }))))))
        }
        if ("transform" === Lt.type) {
          if (!1 === ht.common.async) {
            const tt = this._def.schema._parseSync({
              data: ht.data,
              path: ht.path,
              parent: ht
            });
            if (!jt(tt)) return tt;
            const At = Lt.transform(tt.value, Rt);
            if (At instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: pt.value,
              value: At
            }
          }
          return this._def.schema._parseAsync({
            data: ht.data,
            path: ht.path,
            parent: ht
          }).then((tt => jt(tt) ? Promise.resolve(Lt.transform(tt.value, Rt)).then((tt => ({
            status: pt.value,
            value: tt
          }))) : tt))
        }
        Gt.assertNever(Lt)
      }
    }
    Fp.create = (tt, pt, ht) => new Fp({
      schema: tt,
      typeName: ap.ZodEffects,
      effect: pt,
      ...Ft(ht)
    }), Fp.createWithPreprocess = (tt, pt, ht) => new Fp({
      schema: pt,
      effect: {
        type: "preprocess",
        transform: tt
      },
      typeName: ap.ZodEffects,
      ...Ft(ht)
    });
    class np extends nt {
      _parse(tt) {
        return this._getType(tt) === Tt.undefined ? Dt(void 0) : this._def.innerType._parse(tt)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    np.create = (tt, pt) => new np({
      innerType: tt,
      typeName: ap.ZodOptional,
      ...Ft(pt)
    });
    class vp extends nt {
      _parse(tt) {
        return this._getType(tt) === Tt.null ? Dt(null) : this._def.innerType._parse(tt)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    vp.create = (tt, pt) => new vp({
      innerType: tt,
      typeName: ap.ZodNullable,
      ...Ft(pt)
    });
    class Zp extends nt {
      _parse(tt) {
        const {
          ctx: pt
        } = this._processInputParams(tt);
        let ht = pt.data;
        return pt.parsedType === Tt.undefined && (ht = this._def.defaultValue()), this._def.innerType._parse({
          data: ht,
          path: pt.path,
          parent: pt
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    Zp.create = (tt, pt) => new Zp({
      innerType: tt,
      typeName: ap.ZodDefault,
      defaultValue: "function" === typeof pt.default ? pt.default : () => pt.default,
      ...Ft(pt)
    });
    class yp extends nt {
      _parse(tt) {
        const {
          ctx: pt
        } = this._processInputParams(tt), ht = {
          ...pt,
          common: {
            ...pt.common,
            issues: []
          }
        }, Lt = this._def.innerType._parse({
          data: ht.data,
          path: ht.path,
          parent: {
            ...ht
          }
        });
        return lt(Lt) ? Lt.then((tt => ({
          status: "valid",
          value: "valid" === tt.status ? tt.value : this._def.catchValue({
            get error() {
              return new ft(ht.common.issues)
            },
            input: ht.data
          })
        }))) : {
          status: "valid",
          value: "valid" === Lt.status ? Lt.value : this._def.catchValue({
            get error() {
              return new ft(ht.common.issues)
            },
            input: ht.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    yp.create = (tt, pt) => new yp({
      innerType: tt,
      typeName: ap.ZodCatch,
      catchValue: "function" === typeof pt.catch ? pt.catch : () => pt.catch,
      ...Ft(pt)
    });
    class Np extends nt {
      _parse(tt) {
        if (this._getType(tt) !== Tt.nan) {
          const pt = this._getOrReturnCtx(tt);
          return It(pt, {
            code: rt.invalid_type,
            expected: Tt.nan,
            received: pt.parsedType
          }), Yt
        }
        return {
          status: "valid",
          value: tt.data
        }
      }
    }
    Np.create = tt => new Np({
      typeName: ap.ZodNaN,
      ...Ft(tt)
    });
    const wp = Symbol("zod_brand");
    class xp extends nt {
      _parse(tt) {
        const {
          ctx: pt
        } = this._processInputParams(tt), ht = pt.data;
        return this._def.type._parse({
          data: ht,
          path: pt.path,
          parent: pt
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class Hp extends nt {
      _parse(tt) {
        const {
          status: pt,
          ctx: ht
        } = this._processInputParams(tt);
        if (ht.common.async) {
          return (async () => {
            const tt = await this._def.in._parseAsync({
              data: ht.data,
              path: ht.path,
              parent: ht
            });
            return "aborted" === tt.status ? Yt : "pf" === tt.status ? (pt.pf(), Bt(tt.value)) : this._def.out._parseAsync({
              data: tt.value,
              path: ht.path,
              parent: ht
            })
          })()
        } {
          const tt = this._def.in._parseSync({
            data: ht.data,
            path: ht.path,
            parent: ht
          });
          return "aborted" === tt.status ? Yt : "pf" === tt.status ? (pt.pf(), {
            status: "pf",
            value: tt.value
          }) : this._def.out._parseSync({
            data: tt.value,
            path: ht.path,
            parent: ht
          })
        }
      }
      static create(tt, pt) {
        return new Hp({
          in: tt,
          out: pt,
          typeName: ap.ZodPipeline
        })
      }
    }
    class Vp extends nt {
      _parse(tt) {
        const pt = this._def.innerType._parse(tt),
          ht = tt => (jt(tt) && (tt.value = Object.freeze(tt.value)), tt);
        return lt(pt) ? pt.then((tt => ht(tt))) : ht(pt)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function cp(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        ht = arguments.length > 2 ? arguments[2] : void 0;
      return tt ? Tp.create().superRefine(((Lt, Rt) => {
        var At, bt;
        if (!tt(Lt)) {
          const tt = "function" === typeof pt ? pt(Lt) : "string" === typeof pt ? {
              message: pt
            } : pt,
            Ut = null === (bt = null !== (At = tt.fatal) && void 0 !== At ? At : ht) || void 0 === bt || bt,
            Gt = "string" === typeof tt ? {
              message: tt
            } : tt;
          Rt.addIssue({
            code: "custom",
            ...Gt,
            fatal: Ut
          })
        }
      })) : Tp.create()
    }
    Vp.create = (tt, pt) => new Vp({
      innerType: tt,
      typeName: ap.ZodReadonly,
      ...Ft(pt)
    });
    const zp = {
      object: qp.lazycreate
    };
    var ap;
    ! function(tt) {
      tt.ZodString = "ZodString", tt.ZodNumber = "ZodNumber", tt.ZodNaN = "ZodNaN", tt.ZodBigInt = "ZodBigInt", tt.ZodBoolean = "ZodBoolean", tt.ZodDate = "ZodDate", tt.ZodSymbol = "ZodSymbol", tt.ZodUndefined = "ZodUndefined", tt.ZodNull = "ZodNull", tt.ZodAny = "ZodAny", tt.ZodUnknown = "ZodUnknown", tt.ZodNever = "ZodNever", tt.ZodVoid = "ZodVoid", tt.ZodArray = "ZodArray", tt.ZodObject = "ZodObject", tt.ZodUnion = "ZodUnion", tt.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", tt.ZodIntersection = "ZodIntersection", tt.ZodTuple = "ZodTuple", tt.ZodRecord = "ZodRecord", tt.ZodMap = "ZodMap", tt.ZodSet = "ZodSet", tt.ZodFunction = "ZodFunction", tt.ZodLazy = "ZodLazy", tt.ZodLiteral = "ZodLiteral", tt.ZodEnum = "ZodEnum", tt.ZodEffects = "ZodEffects", tt.ZodNativeEnum = "ZodNativeEnum", tt.ZodOptional = "ZodOptional", tt.ZodNullable = "ZodNullable", tt.ZodDefault = "ZodDefault", tt.ZodCatch = "ZodCatch", tt.ZodPromise = "ZodPromise", tt.ZodBranded = "ZodBranded", tt.ZodPipeline = "ZodPipeline", tt.ZodReadonly = "ZodReadonly"
    }(ap || (ap = {}));
    const Ep = Lp.create,
      Sp = Ap.create,
      Jp = Np.create,
      th = bp.create,
      ph = Up.create,
      hh = Gp.create,
      Lh = ep.create,
      Rh = kp.create,
      Ah = mp.create,
      bh = Tp.create,
      Uh = Op.create,
      Gh = rp.create,
      eh = fp.create,
      kh = Kp.create,
      mh = qp.create,
      Th = qp.strictCreate,
      Oh = op.create,
      rh = Qp.create,
      fh = Bp.create,
      Kh = Dp.create,
      ih = Mp.create,
      qh = Cp.create,
      oh = jp.create,
      Ih = lp.create,
      Qh = Xp.create,
      Yh = sp.create,
      Bh = Wp.create,
      Dh = Pp.create,
      Mh = gp.create,
      Ch = Fp.create,
      jh = np.create,
      lh = vp.create,
      Xh = Fp.createWithPreprocess,
      sh = Hp.create,
      dh = {
        string: tt => Lp.create({
          ...tt,
          coerce: !0
        }),
        number: tt => Ap.create({
          ...tt,
          coerce: !0
        }),
        boolean: tt => Up.create({
          ...tt,
          coerce: !0
        }),
        bigint: tt => bp.create({
          ...tt,
          coerce: !0
        }),
        date: tt => Gp.create({
          ...tt,
          coerce: !0
        })
      },
      Wh = Yt;
    var uh, Ph = Object.freeze({
        __proto__: null,
        defaultErrorMap: Kt,
        setErrorMap: function(tt) {
          it = tt
        },
        getErrorMap: qt,
        makeIssue: ot,
        EMPTY_PATH: [],
        addIssueToContext: It,
        ParseStatus: Qt,
        INVALID: Yt,
        DIRTY: Bt,
        OK: Dt,
        isAborted: Mt,
        isDirty: Ct,
        isValid: jt,
        isAsync: lt,
        get util() {
          return Gt
        },
        get objectUtil() {
          return et
        },
        ZodParsedType: Tt,
        getParsedType: Ot,
        ZodType: nt,
        datetimeRegex: pp,
        ZodString: Lp,
        ZodNumber: Ap,
        ZodBigInt: bp,
        ZodBoolean: Up,
        ZodDate: Gp,
        ZodSymbol: ep,
        ZodUndefined: kp,
        ZodNull: mp,
        ZodAny: Tp,
        ZodUnknown: Op,
        ZodNever: rp,
        ZodVoid: fp,
        ZodArray: Kp,
        ZodObject: qp,
        ZodUnion: op,
        ZodDiscriminatedUnion: Qp,
        ZodIntersection: Bp,
        ZodTuple: Dp,
        ZodRecord: Mp,
        ZodMap: Cp,
        ZodSet: jp,
        ZodFunction: lp,
        ZodLazy: Xp,
        ZodLiteral: sp,
        ZodEnum: Wp,
        ZodNativeEnum: Pp,
        ZodPromise: gp,
        ZodEffects: Fp,
        ZodTransformer: Fp,
        ZodOptional: np,
        ZodNullable: vp,
        ZodDefault: Zp,
        ZodCatch: yp,
        ZodNaN: Np,
        BRAND: wp,
        ZodBranded: xp,
        ZodPipeline: Hp,
        ZodReadonly: Vp,
        custom: cp,
        Schema: nt,
        ZodSchema: nt,
        late: zp,
        get ZodFirstPartyTypeKind() {
          return ap
        },
        coerce: dh,
        any: bh,
        array: kh,
        bigint: th,
        boolean: ph,
        date: hh,
        discriminatedUnion: rh,
        effect: Ch,
        enum: Bh,
        function: Ih,
        instanceof: function(tt) {
          return cp((pt => pt instanceof tt), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${tt.name}`
          })
        },
        intersection: fh,
        lazy: Qh,
        literal: Yh,
        map: qh,
        nan: Jp,
        nativeEnum: Dh,
        never: Gh,
        null: Ah,
        nullable: lh,
        number: Sp,
        object: mh,
        oboolean: () => ph().optional(),
        onumber: () => Sp().optional(),
        optional: jh,
        ostring: () => Ep().optional(),
        pipeline: sh,
        preprocess: Xh,
        promise: Mh,
        record: ih,
        set: oh,
        strictObject: Th,
        string: Ep,
        symbol: Lh,
        transformer: Ch,
        tuple: Kh,
        undefined: Rh,
        union: Oh,
        unknown: Uh,
        void: eh,
        NEVER: Wh,
        ZodIssueCode: rt,
        quotelessJson: tt => JSON.stringify(tt, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: ft
      }),
      gh = {
        exports: {}
      };
    var Fh = (uh || (uh = 1, function(tt) {
        var pt = function(tt) {
          var ht = 1e7,
            Lt = 9007199254740992,
            Rt = Tt(Lt),
            At = "0123456789abcdefghijklmnopqrstuvwxyz",
            bt = "function" === typeof BigInt;

          function Ut(tt, pt, ht, Lt) {
            return "undefined" === typeof tt ? Ut[0] : "undefined" === typeof pt || 10 === +pt && !ht ? St(tt) : Ht(tt, pt, ht, Lt)
          }

          function Gt(tt, pt) {
            this.value = tt, this.sign = pt, this.isSmall = !1
          }

          function et(tt) {
            this.value = tt, this.sign = tt < 0, this.isSmall = !0
          }

          function kt(tt) {
            this.value = tt
          }

          function mt(tt) {
            return -Lt < tt && tt < Lt
          }

          function Tt(tt) {
            return tt < 1e7 ? [tt] : tt < 1e14 ? [tt % 1e7, Math.floor(tt / 1e7)] : [tt % 1e7, Math.floor(tt / 1e7) % 1e7, Math.floor(tt / 1e14)]
          }

          function Ot(tt) {
            rt(tt);
            var pt = tt.length;
            if (pt < 4 && st(tt, Rt) < 0) switch (pt) {
              case 0:
                return 0;
              case 1:
                return tt[0];
              case 2:
                return tt[0] + tt[1] * ht;
              default:
                return tt[0] + (tt[1] + tt[2] * ht) * ht
            }
            return tt
          }

          function rt(tt) {
            for (var pt = tt.length; 0 === tt[--pt];);
            tt.length = pt + 1
          }

          function ft(tt) {
            for (var pt = new Array(tt), ht = -1; ++ht < tt;) pt[ht] = 0;
            return pt
          }

          function Kt(tt) {
            return tt > 0 ? Math.floor(tt) : Math.ceil(tt)
          }

          function it(tt, pt) {
            var Lt, Rt, At = tt.length,
              bt = pt.length,
              Ut = new Array(At),
              Gt = 0,
              et = ht;
            for (Rt = 0; Rt < bt; Rt++) Gt = (Lt = tt[Rt] + pt[Rt] + Gt) >= et ? 1 : 0, Ut[Rt] = Lt - Gt * et;
            for (; Rt < At;) Gt = (Lt = tt[Rt] + Gt) === et ? 1 : 0, Ut[Rt++] = Lt - Gt * et;
            return Gt > 0 && Ut.push(Gt), Ut
          }

          function qt(tt, pt) {
            return tt.length >= pt.length ? it(tt, pt) : it(pt, tt)
          }

          function ot(tt, pt) {
            var Lt, Rt, At = tt.length,
              bt = new Array(At),
              Ut = ht;
            for (Rt = 0; Rt < At; Rt++) Lt = tt[Rt] - Ut + pt, pt = Math.floor(Lt / Ut), bt[Rt] = Lt - pt * Ut, pt += 1;
            for (; pt > 0;) bt[Rt++] = pt % Ut, pt = Math.floor(pt / Ut);
            return bt
          }

          function It(tt, pt) {
            var Lt, Rt, At = tt.length,
              bt = pt.length,
              Ut = new Array(At),
              Gt = 0,
              et = ht;
            for (Lt = 0; Lt < bt; Lt++)(Rt = tt[Lt] - Gt - pt[Lt]) < 0 ? (Rt += et, Gt = 1) : Gt = 0, Ut[Lt] = Rt;
            for (Lt = bt; Lt < At; Lt++) {
              if (!((Rt = tt[Lt] - Gt) < 0)) {
                Ut[Lt++] = Rt;
                break
              }
              Rt += et, Ut[Lt] = Rt
            }
            for (; Lt < At; Lt++) Ut[Lt] = tt[Lt];
            return rt(Ut), Ut
          }

          function Qt(tt, pt, Lt) {
            var Rt, At, bt = tt.length,
              Ut = new Array(bt),
              kt = -pt,
              mt = ht;
            for (Rt = 0; Rt < bt; Rt++) At = tt[Rt] + kt, kt = Math.floor(At / mt), At %= mt, Ut[Rt] = At < 0 ? At + mt : At;
            return "number" === typeof(Ut = Ot(Ut)) ? (Lt && (Ut = -Ut), new et(Ut)) : new Gt(Ut, Lt)
          }

          function Yt(tt, pt) {
            var Lt, Rt, At, bt, Ut = tt.length,
              Gt = pt.length,
              et = ft(Ut + Gt),
              kt = ht;
            for (At = 0; At < Ut; ++At) {
              bt = tt[At];
              for (var mt = 0; mt < Gt; ++mt) Lt = bt * pt[mt] + et[At + mt], Rt = Math.floor(Lt / kt), et[At + mt] = Lt - Rt * kt, et[At + mt + 1] += Rt
            }
            return rt(et), et
          }

          function Bt(tt, pt) {
            var Lt, Rt, At = tt.length,
              bt = new Array(At),
              Ut = ht,
              Gt = 0;
            for (Rt = 0; Rt < At; Rt++) Lt = tt[Rt] * pt + Gt, Gt = Math.floor(Lt / Ut), bt[Rt] = Lt - Gt * Ut;
            for (; Gt > 0;) bt[Rt++] = Gt % Ut, Gt = Math.floor(Gt / Ut);
            return bt
          }

          function Dt(tt, pt) {
            for (var ht = []; pt-- > 0;) ht.push(0);
            return ht.concat(tt)
          }

          function Mt(tt, pt) {
            var ht = Math.max(tt.length, pt.length);
            if (ht <= 30) return Yt(tt, pt);
            ht = Math.ceil(ht / 2);
            var Lt = tt.slice(ht),
              Rt = tt.slice(0, ht),
              At = pt.slice(ht),
              bt = pt.slice(0, ht),
              Ut = Mt(Rt, bt),
              Gt = Mt(Lt, At),
              et = Mt(qt(Rt, Lt), qt(bt, At)),
              kt = qt(qt(Ut, Dt(It(It(et, Ut), Gt), ht)), Dt(Gt, 2 * ht));
            return rt(kt), kt
          }

          function Ct(tt, pt, Lt) {
            return new Gt(tt < ht ? Bt(pt, tt) : Yt(pt, Tt(tt)), Lt)
          }

          function jt(tt) {
            var pt, Lt, Rt, At, bt = tt.length,
              Ut = ft(bt + bt),
              Gt = ht;
            for (Rt = 0; Rt < bt; Rt++) {
              Lt = 0 - (At = tt[Rt]) * At;
              for (var et = Rt; et < bt; et++) pt = At * tt[et] * 2 + Ut[Rt + et] + Lt, Lt = Math.floor(pt / Gt), Ut[Rt + et] = pt - Lt * Gt;
              Ut[Rt + bt] = Lt
            }
            return rt(Ut), Ut
          }

          function lt(tt, pt) {
            var Lt, Rt, At, bt, Ut = tt.length,
              Gt = ft(Ut),
              et = ht;
            for (At = 0, Lt = Ut - 1; Lt >= 0; --Lt) At = (bt = At * et + tt[Lt]) - (Rt = Kt(bt / pt)) * pt, Gt[Lt] = 0 | Rt;
            return [Gt, 0 | At]
          }

          function Xt(tt, pt) {
            var Lt, Rt = St(pt);
            if (bt) return [new kt(tt.value / Rt.value), new kt(tt.value % Rt.value)];
            var At, mt = tt.value,
              it = Rt.value;
            if (0 === it) throw new Error("Cannot divide by zero");
            if (tt.isSmall) return Rt.isSmall ? [new et(Kt(mt / it)), new et(mt % it)] : [Ut[0], tt];
            if (Rt.isSmall) {
              if (1 === it) return [tt, Ut[0]];
              if (-1 == it) return [tt.Of(), Ut[0]];
              var qt = Math.abs(it);
              if (qt < ht) {
                At = Ot((Lt = lt(mt, qt))[0]);
                var ot = Lt[1];
                return tt.sign && (ot = -ot), "number" === typeof At ? (tt.sign !== Rt.sign && (At = -At), [new et(At), new et(ot)]) : [new Gt(At, tt.sign !== Rt.sign), new et(ot)]
              }
              it = Tt(qt)
            }
            var Qt = st(mt, it);
            if (-1 === Qt) return [Ut[0], tt];
            if (0 === Qt) return [Ut[tt.sign === Rt.sign ? 1 : -1], Ut[0]];
            Lt = mt.length + it.length <= 200 ? function(tt, pt) {
              var Lt, Rt, At, bt, Ut, Gt, et, kt = tt.length,
                mt = pt.length,
                Tt = ht,
                rt = ft(pt.length),
                Kt = pt[mt - 1],
                it = Math.ceil(Tt / (2 * Kt)),
                qt = Bt(tt, it),
                ot = Bt(pt, it);
              for (qt.length <= kt && qt.push(0), ot.push(0), Kt = ot[mt - 1], Rt = kt - mt; Rt >= 0; Rt--) {
                for (Lt = Tt - 1, qt[Rt + mt] !== Kt && (Lt = Math.floor((qt[Rt + mt] * Tt + qt[Rt + mt - 1]) / Kt)), At = 0, bt = 0, Gt = ot.length, Ut = 0; Ut < Gt; Ut++) At += Lt * ot[Ut], et = Math.floor(At / Tt), bt += qt[Rt + Ut] - (At - et * Tt), At = et, bt < 0 ? (qt[Rt + Ut] = bt + Tt, bt = -1) : (qt[Rt + Ut] = bt, bt = 0);
                for (; 0 !== bt;) {
                  for (Lt -= 1, At = 0, Ut = 0; Ut < Gt; Ut++)(At += qt[Rt + Ut] - Tt + ot[Ut]) < 0 ? (qt[Rt + Ut] = At + Tt, At = 0) : (qt[Rt + Ut] = At, At = 1);
                  bt += At
                }
                rt[Rt] = Lt
              }
              return qt = lt(qt, it)[0], [Ot(rt), Ot(qt)]
            }(mt, it) : function(tt, pt) {
              for (var Lt, Rt, At, bt, Ut, Gt = tt.length, et = pt.length, kt = [], mt = [], Tt = ht; Gt;)
                if (mt.unshift(tt[--Gt]), rt(mt), st(mt, pt) < 0) kt.push(0);
                else {
                  At = mt[(Rt = mt.length) - 1] * Tt + mt[Rt - 2], bt = pt[et - 1] * Tt + pt[et - 2], Rt > et && (At = (At + 1) * Tt), Lt = Math.ceil(At / bt);
                  do {
                    if (st(Ut = Bt(pt, Lt), mt) <= 0) break;
                    Lt--
                  } while (Lt);
                  kt.push(Lt), mt = It(mt, Ut)
                } return kt.reverse(), [Ot(kt), Ot(mt)]
            }(mt, it), At = Lt[0];
            var Yt = tt.sign !== Rt.sign,
              Dt = Lt[1],
              Mt = tt.sign;
            return "number" === typeof At ? (Yt && (At = -At), At = new et(At)) : At = new Gt(At, Yt), "number" === typeof Dt ? (Mt && (Dt = -Dt), Dt = new et(Dt)) : Dt = new Gt(Dt, Mt), [At, Dt]
          }

          function st(tt, pt) {
            if (tt.length !== pt.length) return tt.length > pt.length ? 1 : -1;
            for (var ht = tt.length - 1; ht >= 0; ht--)
              if (tt[ht] !== pt[ht]) return tt[ht] > pt[ht] ? 1 : -1;
            return 0
          }

          function dt(tt) {
            var pt = tt.abs();
            return !pt.isUnit() && (!!(pt.equals(2) || pt.equals(3) || pt.equals(5)) || !(pt.isEven() || pt.isDivisibleBy(3) || pt.isDivisibleBy(5)) && (!!pt.lesser(49) || void 0))
          }

          function Wt(tt, ht) {
            for (var Lt, Rt, At, bt = tt.prev(), Ut = bt, Gt = 0; Ut.isEven();) Ut = Ut.divide(2), Gt++;
            tt: for (Rt = 0; Rt < ht.length; Rt++)
              if (!tt.lesser(ht[Rt]) && !(At = pt(ht[Rt]).modPow(Ut, tt)).isUnit() && !At.equals(bt)) {
                for (Lt = Gt - 1; 0 != Lt; Lt--) {
                  if ((At = At.square().mod(tt)).isUnit()) return !1;
                  if (At.equals(bt)) continue tt
                }
                return !1
              }
            return !0
          }
          Gt.prototype = Object.create(Ut.prototype), et.prototype = Object.create(Ut.prototype), kt.prototype = Object.create(Ut.prototype), Gt.prototype.add = function(tt) {
            var pt = St(tt);
            if (this.sign !== pt.sign) return this.subtract(pt.Of());
            var ht = this.value,
              Lt = pt.value;
            return pt.isSmall ? new Gt(ot(ht, Math.abs(Lt)), this.sign) : new Gt(qt(ht, Lt), this.sign)
          }, Gt.prototype.plus = Gt.prototype.add, et.prototype.add = function(tt) {
            var pt = St(tt),
              ht = this.value;
            if (ht < 0 !== pt.sign) return this.subtract(pt.Of());
            var Lt = pt.value;
            if (pt.isSmall) {
              if (mt(ht + Lt)) return new et(ht + Lt);
              Lt = Tt(Math.abs(Lt))
            }
            return new Gt(ot(Lt, Math.abs(ht)), ht < 0)
          }, et.prototype.plus = et.prototype.add, kt.prototype.add = function(tt) {
            return new kt(this.value + St(tt).value)
          }, kt.prototype.plus = kt.prototype.add, Gt.prototype.subtract = function(tt) {
            var pt = St(tt);
            if (this.sign !== pt.sign) return this.add(pt.Of());
            var ht = this.value,
              Lt = pt.value;
            return pt.isSmall ? Qt(ht, Math.abs(Lt), this.sign) : function(tt, pt, ht) {
              var Lt;
              return st(tt, pt) >= 0 ? Lt = It(tt, pt) : (Lt = It(pt, tt), ht = !ht), "number" === typeof(Lt = Ot(Lt)) ? (ht && (Lt = -Lt), new et(Lt)) : new Gt(Lt, ht)
            }(ht, Lt, this.sign)
          }, Gt.prototype.minus = Gt.prototype.subtract, et.prototype.subtract = function(tt) {
            var pt = St(tt),
              ht = this.value;
            if (ht < 0 !== pt.sign) return this.add(pt.Of());
            var Lt = pt.value;
            return pt.isSmall ? new et(ht - Lt) : Qt(Lt, Math.abs(ht), ht >= 0)
          }, et.prototype.minus = et.prototype.subtract, kt.prototype.subtract = function(tt) {
            return new kt(this.value - St(tt).value)
          }, kt.prototype.minus = kt.prototype.subtract, Gt.prototype.Of = function() {
            return new Gt(this.value, !this.sign)
          }, et.prototype.Of = function() {
            var tt = this.sign,
              pt = new et(-this.value);
            return pt.sign = !tt, pt
          }, kt.prototype.Of = function() {
            return new kt(-this.value)
          }, Gt.prototype.abs = function() {
            return new Gt(this.value, !1)
          }, et.prototype.abs = function() {
            return new et(Math.abs(this.value))
          }, kt.prototype.abs = function() {
            return new kt(this.value >= 0 ? this.value : -this.value)
          }, Gt.prototype.multiply = function(tt) {
            var pt, Lt, Rt, At = St(tt),
              bt = this.value,
              et = At.value,
              kt = this.sign !== At.sign;
            if (At.isSmall) {
              if (0 === et) return Ut[0];
              if (1 === et) return this;
              if (-1 === et) return this.Of();
              if ((pt = Math.abs(et)) < ht) return new Gt(Bt(bt, pt), kt);
              et = Tt(pt)
            }
            return Lt = bt.length, Rt = et.length, new Gt(-.012 * Lt - .012 * Rt + 15e-6 * Lt * Rt > 0 ? Mt(bt, et) : Yt(bt, et), kt)
          }, Gt.prototype.times = Gt.prototype.multiply, et.prototype._multiplyBySmall = function(tt) {
            return mt(tt.value * this.value) ? new et(tt.value * this.value) : Ct(Math.abs(tt.value), Tt(Math.abs(this.value)), this.sign !== tt.sign)
          }, Gt.prototype._multiplyBySmall = function(tt) {
            return 0 === tt.value ? Ut[0] : 1 === tt.value ? this : -1 === tt.value ? this.Of() : Ct(Math.abs(tt.value), this.value, this.sign !== tt.sign)
          }, et.prototype.multiply = function(tt) {
            return St(tt)._multiplyBySmall(this)
          }, et.prototype.times = et.prototype.multiply, kt.prototype.multiply = function(tt) {
            return new kt(this.value * St(tt).value)
          }, kt.prototype.times = kt.prototype.multiply, Gt.prototype.square = function() {
            return new Gt(jt(this.value), !1)
          }, et.prototype.square = function() {
            var tt = this.value * this.value;
            return mt(tt) ? new et(tt) : new Gt(jt(Tt(Math.abs(this.value))), !1)
          }, kt.prototype.square = function(tt) {
            return new kt(this.value * this.value)
          }, Gt.prototype.divmod = function(tt) {
            var pt = Xt(this, tt);
            return {
              quotient: pt[0],
              remainder: pt[1]
            }
          }, kt.prototype.divmod = et.prototype.divmod = Gt.prototype.divmod, Gt.prototype.divide = function(tt) {
            return Xt(this, tt)[0]
          }, kt.prototype.over = kt.prototype.divide = function(tt) {
            return new kt(this.value / St(tt).value)
          }, et.prototype.over = et.prototype.divide = Gt.prototype.over = Gt.prototype.divide, Gt.prototype.mod = function(tt) {
            return Xt(this, tt)[1]
          }, kt.prototype.mod = kt.prototype.remainder = function(tt) {
            return new kt(this.value % St(tt).value)
          }, et.prototype.remainder = et.prototype.mod = Gt.prototype.remainder = Gt.prototype.mod, Gt.prototype.pow = function(tt) {
            var pt, ht, Lt, Rt = St(tt),
              At = this.value,
              bt = Rt.value;
            if (0 === bt) return Ut[1];
            if (0 === At) return Ut[0];
            if (1 === At) return Ut[1];
            if (-1 === At) return Rt.isEven() ? Ut[1] : Ut[-1];
            if (Rt.sign) return Ut[0];
            if (!Rt.isSmall) throw new Error("The exponent " + Rt.toString() + " is too large.");
            if (this.isSmall && mt(pt = Math.pow(At, bt))) return new et(Kt(pt));
            for (ht = this, Lt = Ut[1]; !0 & bt && (Lt = Lt.times(ht), --bt), 0 !== bt;) bt /= 2, ht = ht.square();
            return Lt
          }, et.prototype.pow = Gt.prototype.pow, kt.prototype.pow = function(tt) {
            var pt = St(tt),
              ht = this.value,
              Lt = pt.value,
              Rt = BigInt(0),
              At = BigInt(1),
              bt = BigInt(2);
            if (Lt === Rt) return Ut[1];
            if (ht === Rt) return Ut[0];
            if (ht === At) return Ut[1];
            if (ht === BigInt(-1)) return pt.isEven() ? Ut[1] : Ut[-1];
            if (pt.isNegative()) return new kt(Rt);
            for (var Gt = this, et = Ut[1];
              (Lt & At) === At && (et = et.times(Gt), --Lt), Lt !== Rt;) Lt /= bt, Gt = Gt.square();
            return et
          }, Gt.prototype.modPow = function(tt, pt) {
            if (tt = St(tt), (pt = St(pt)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var ht = Ut[1],
              Lt = this.mod(pt);
            for (tt.isNegative() && (tt = tt.multiply(Ut[-1]), Lt = Lt.modInv(pt)); tt.isPositive();) {
              if (Lt.isZero()) return Ut[0];
              tt.isOdd() && (ht = ht.multiply(Lt).mod(pt)), tt = tt.divide(2), Lt = Lt.square().mod(pt)
            }
            return ht
          }, kt.prototype.modPow = et.prototype.modPow = Gt.prototype.modPow, Gt.prototype.compareAbs = function(tt) {
            var pt = St(tt),
              ht = this.value,
              Lt = pt.value;
            return pt.isSmall ? 1 : st(ht, Lt)
          }, et.prototype.compareAbs = function(tt) {
            var pt = St(tt),
              ht = Math.abs(this.value),
              Lt = pt.value;
            return pt.isSmall ? ht === (Lt = Math.abs(Lt)) ? 0 : ht > Lt ? 1 : -1 : -1
          }, kt.prototype.compareAbs = function(tt) {
            var pt = this.value,
              ht = St(tt).value;
            return (pt = pt >= 0 ? pt : -pt) === (ht = ht >= 0 ? ht : -ht) ? 0 : pt > ht ? 1 : -1
          }, Gt.prototype.compare = function(tt) {
            if (tt === 1 / 0) return -1;
            if (tt === -1 / 0) return 1;
            var pt = St(tt),
              ht = this.value,
              Lt = pt.value;
            return this.sign !== pt.sign ? pt.sign ? 1 : -1 : pt.isSmall ? this.sign ? -1 : 1 : st(ht, Lt) * (this.sign ? -1 : 1)
          }, Gt.prototype.compareTo = Gt.prototype.compare, et.prototype.compare = function(tt) {
            if (tt === 1 / 0) return -1;
            if (tt === -1 / 0) return 1;
            var pt = St(tt),
              ht = this.value,
              Lt = pt.value;
            return pt.isSmall ? ht == Lt ? 0 : ht > Lt ? 1 : -1 : ht < 0 !== pt.sign ? ht < 0 ? -1 : 1 : ht < 0 ? 1 : -1
          }, et.prototype.compareTo = et.prototype.compare, kt.prototype.compare = function(tt) {
            if (tt === 1 / 0) return -1;
            if (tt === -1 / 0) return 1;
            var pt = this.value,
              ht = St(tt).value;
            return pt === ht ? 0 : pt > ht ? 1 : -1
          }, kt.prototype.compareTo = kt.prototype.compare, Gt.prototype.equals = function(tt) {
            return 0 === this.compare(tt)
          }, kt.prototype.eq = kt.prototype.equals = et.prototype.eq = et.prototype.equals = Gt.prototype.eq = Gt.prototype.equals, Gt.prototype.notEquals = function(tt) {
            return 0 !== this.compare(tt)
          }, kt.prototype.neq = kt.prototype.notEquals = et.prototype.neq = et.prototype.notEquals = Gt.prototype.neq = Gt.prototype.notEquals, Gt.prototype.greater = function(tt) {
            return this.compare(tt) > 0
          }, kt.prototype.gt = kt.prototype.greater = et.prototype.gt = et.prototype.greater = Gt.prototype.gt = Gt.prototype.greater, Gt.prototype.lesser = function(tt) {
            return this.compare(tt) < 0
          }, kt.prototype.lt = kt.prototype.lesser = et.prototype.lt = et.prototype.lesser = Gt.prototype.lt = Gt.prototype.lesser, Gt.prototype.greaterOrEquals = function(tt) {
            return this.compare(tt) >= 0
          }, kt.prototype.geq = kt.prototype.greaterOrEquals = et.prototype.geq = et.prototype.greaterOrEquals = Gt.prototype.geq = Gt.prototype.greaterOrEquals, Gt.prototype.lesserOrEquals = function(tt) {
            return this.compare(tt) <= 0
          }, kt.prototype.leq = kt.prototype.lesserOrEquals = et.prototype.leq = et.prototype.lesserOrEquals = Gt.prototype.leq = Gt.prototype.lesserOrEquals, Gt.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, et.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, kt.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, Gt.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, et.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, kt.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, Gt.prototype.isPositive = function() {
            return !this.sign
          }, et.prototype.isPositive = function() {
            return this.value > 0
          }, kt.prototype.isPositive = et.prototype.isPositive, Gt.prototype.isNegative = function() {
            return this.sign
          }, et.prototype.isNegative = function() {
            return this.value < 0
          }, kt.prototype.isNegative = et.prototype.isNegative, Gt.prototype.isUnit = function() {
            return !1
          }, et.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, kt.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, Gt.prototype.isZero = function() {
            return !1
          }, et.prototype.isZero = function() {
            return 0 === this.value
          }, kt.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, Gt.prototype.isDivisibleBy = function(tt) {
            var pt = St(tt);
            return !pt.isZero() && (!!pt.isUnit() || (0 === pt.compareAbs(2) ? this.isEven() : this.mod(pt).isZero()))
          }, kt.prototype.isDivisibleBy = et.prototype.isDivisibleBy = Gt.prototype.isDivisibleBy, Gt.prototype.isPrime = function(ht) {
            var Lt = dt(this);
            if (Lt !== tt) return Lt;
            var Rt = this.abs(),
              At = Rt.bitLength();
            if (At <= 64) return Wt(Rt, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var bt = Math.log(2) * At.toJSNumber(), Ut = Math.ceil(!0 === ht ? 2 * Math.pow(bt, 2) : bt), Gt = [], et = 0; et < Ut; et++) Gt.push(pt(et + 2));
            return Wt(Rt, Gt)
          }, kt.prototype.isPrime = et.prototype.isPrime = Gt.prototype.isPrime, Gt.prototype.isProbablePrime = function(ht, Lt) {
            var Rt = dt(this);
            if (Rt !== tt) return Rt;
            for (var At = this.abs(), bt = ht === tt ? 5 : ht, Ut = [], Gt = 0; Gt < bt; Gt++) Ut.push(pt.randBetween(2, At.minus(2), Lt));
            return Wt(At, Ut)
          }, kt.prototype.isProbablePrime = et.prototype.isProbablePrime = Gt.prototype.isProbablePrime, Gt.prototype.modInv = function(tt) {
            for (var ht, Lt, Rt, At = pt.zero, bt = pt.one, Ut = St(tt), Gt = this.abs(); !Gt.isZero();) ht = Ut.divide(Gt), Lt = At, Rt = Ut, At = bt, Ut = Gt, bt = Lt.subtract(ht.multiply(bt)), Gt = Rt.subtract(ht.multiply(Gt));
            if (!Ut.isUnit()) throw new Error(this.toString() + " and " + tt.toString() + " are not co-prime");
            return -1 === At.compare(0) && (At = At.add(tt)), this.isNegative() ? At.Of() : At
          }, kt.prototype.modInv = et.prototype.modInv = Gt.prototype.modInv, Gt.prototype.next = function() {
            var tt = this.value;
            return this.sign ? Qt(tt, 1, this.sign) : new Gt(ot(tt, 1), this.sign)
          }, et.prototype.next = function() {
            var tt = this.value;
            return tt + 1 < Lt ? new et(tt + 1) : new Gt(Rt, !1)
          }, kt.prototype.next = function() {
            return new kt(this.value + BigInt(1))
          }, Gt.prototype.prev = function() {
            var tt = this.value;
            return this.sign ? new Gt(ot(tt, 1), !0) : Qt(tt, 1, this.sign)
          }, et.prototype.prev = function() {
            var tt = this.value;
            return tt - 1 > -Lt ? new et(tt - 1) : new Gt(Rt, !0)
          }, kt.prototype.prev = function() {
            return new kt(this.value - BigInt(1))
          };
          for (var ut = [1]; 2 * ut[ut.length - 1] <= ht;) ut.push(2 * ut[ut.length - 1]);
          var Pt = ut.length,
            gt = ut[Pt - 1];

          function Ft(tt) {
            return Math.abs(tt) <= ht
          }

          function nt(tt, ht, Lt) {
            ht = St(ht);
            for (var Rt = tt.isNegative(), At = ht.isNegative(), bt = Rt ? tt.not() : tt, Ut = At ? ht.not() : ht, Gt = 0, et = 0, kt = null, mt = null, Tt = []; !bt.isZero() || !Ut.isZero();) Gt = (kt = Xt(bt, gt))[1].toJSNumber(), Rt && (Gt = gt - 1 - Gt), et = (mt = Xt(Ut, gt))[1].toJSNumber(), At && (et = gt - 1 - et), bt = kt[0], Ut = mt[0], Tt.push(Lt(Gt, et));
            for (var Ot = 0 !== Lt(Rt ? 1 : 0, At ? 1 : 0) ? pt(-1) : pt(0), rt = Tt.length - 1; rt >= 0; rt -= 1) Ot = Ot.multiply(gt).add(pt(Tt[rt]));
            return Ot
          }
          Gt.prototype.shiftLeft = function(tt) {
            var pt = St(tt).toJSNumber();
            if (!Ft(pt)) throw new Error(String(pt) + " is too large for shifting.");
            if (pt < 0) return this.shiftRight(-pt);
            var ht = this;
            if (ht.isZero()) return ht;
            for (; pt >= Pt;) ht = ht.multiply(gt), pt -= Pt - 1;
            return ht.multiply(ut[pt])
          }, kt.prototype.shiftLeft = et.prototype.shiftLeft = Gt.prototype.shiftLeft, Gt.prototype.shiftRight = function(tt) {
            var pt, ht = St(tt).toJSNumber();
            if (!Ft(ht)) throw new Error(String(ht) + " is too large for shifting.");
            if (ht < 0) return this.shiftLeft(-ht);
            for (var Lt = this; ht >= Pt;) {
              if (Lt.isZero() || Lt.isNegative() && Lt.isUnit()) return Lt;
              Lt = (pt = Xt(Lt, gt))[1].isNegative() ? pt[0].prev() : pt[0], ht -= Pt - 1
            }
            return (pt = Xt(Lt, ut[ht]))[1].isNegative() ? pt[0].prev() : pt[0]
          }, kt.prototype.shiftRight = et.prototype.shiftRight = Gt.prototype.shiftRight, Gt.prototype.not = function() {
            return this.Of().prev()
          }, kt.prototype.not = et.prototype.not = Gt.prototype.not, Gt.prototype.and = function(tt) {
            return nt(this, tt, (function(tt, pt) {
              return tt & pt
            }))
          }, kt.prototype.and = et.prototype.and = Gt.prototype.and, Gt.prototype.or = function(tt) {
            return nt(this, tt, (function(tt, pt) {
              return tt | pt
            }))
          }, kt.prototype.or = et.prototype.or = Gt.prototype.or, Gt.prototype.xor = function(tt) {
            return nt(this, tt, (function(tt, pt) {
              return tt ^ pt
            }))
          }, kt.prototype.xor = et.prototype.xor = Gt.prototype.xor;
          var vt = 1 << 30;

          function Zt(tt) {
            var pt = tt.value,
              Lt = "number" === typeof pt ? pt | vt : "bigint" === typeof pt ? pt | BigInt(vt) : pt[0] + pt[1] * ht | 1073758208;
            return Lt & -Lt
          }

          function yt(tt, ht) {
            if (ht.compareTo(tt) <= 0) {
              var Lt = yt(tt, ht.square(ht)),
                Rt = Lt.p,
                At = Lt.e,
                bt = Rt.multiply(ht);
              return bt.compareTo(tt) <= 0 ? {
                p: bt,
                e: 2 * At + 1
              } : {
                p: Rt,
                e: 2 * At
              }
            }
            return {
              p: pt(1),
              e: 0
            }
          }

          function Nt(tt, pt) {
            return tt = St(tt), pt = St(pt), tt.greater(pt) ? tt : pt
          }

          function wt(tt, pt) {
            return tt = St(tt), pt = St(pt), tt.lesser(pt) ? tt : pt
          }

          function xt(tt, pt) {
            if (tt = St(tt).abs(), pt = St(pt).abs(), tt.equals(pt)) return tt;
            if (tt.isZero()) return pt;
            if (pt.isZero()) return tt;
            for (var ht, Lt, Rt = Ut[1]; tt.isEven() && pt.isEven();) ht = wt(Zt(tt), Zt(pt)), tt = tt.divide(ht), pt = pt.divide(ht), Rt = Rt.multiply(ht);
            for (; tt.isEven();) tt = tt.divide(Zt(tt));
            do {
              for (; pt.isEven();) pt = pt.divide(Zt(pt));
              tt.greater(pt) && (Lt = pt, pt = tt, tt = Lt), pt = pt.subtract(tt)
            } while (!pt.isZero());
            return Rt.isUnit() ? tt : tt.multiply(Rt)
          }
          Gt.prototype.bitLength = function() {
            var tt = this;
            return tt.compareTo(pt(0)) < 0 && (tt = tt.Of().subtract(pt(1))), 0 === tt.compareTo(pt(0)) ? pt(0) : pt(yt(tt, pt(2)).e).add(pt(1))
          }, kt.prototype.bitLength = et.prototype.bitLength = Gt.prototype.bitLength;
          var Ht = function(tt, pt, ht, Lt) {
            ht = ht || At, tt = String(tt), Lt || (tt = tt.toLowerCase(), ht = ht.toLowerCase());
            var Rt, bt = tt.length,
              Ut = Math.abs(pt),
              Gt = {};
            for (Rt = 0; Rt < ht.length; Rt++) Gt[ht[Rt]] = Rt;
            for (Rt = 0; Rt < bt; Rt++)
              if ("-" !== (mt = tt[Rt]) && mt in Gt && Gt[mt] >= Ut) {
                if ("1" === mt && 1 === Ut) continue;
                throw new Error(mt + " is not a valid digit in base " + pt + ".")
              } pt = St(pt);
            var et = [],
              kt = "-" === tt[0];
            for (Rt = kt ? 1 : 0; Rt < tt.length; Rt++) {
              var mt;
              if ((mt = tt[Rt]) in Gt) et.push(St(Gt[mt]));
              else {
                if ("<" !== mt) throw new Error(mt + " is not a valid character");
                var Tt = Rt;
                do {
                  Rt++
                } while (">" !== tt[Rt] && Rt < tt.length);
                et.push(St(tt.slice(Tt + 1, Rt)))
              }
            }
            return Vt(et, pt, kt)
          };

          function Vt(tt, pt, ht) {
            var Lt, Rt = Ut[0],
              At = Ut[1];
            for (Lt = tt.length - 1; Lt >= 0; Lt--) Rt = Rt.add(tt[Lt].times(At)), At = At.times(pt);
            return ht ? Rt.Of() : Rt
          }

          function ct(tt, ht) {
            if ((ht = pt(ht)).isZero()) {
              if (tt.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (ht.equals(-1)) {
              if (tt.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (tt.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-tt.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var Lt = Array.apply(null, Array(tt.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return Lt.unshift([1]), {
                value: [].concat.apply([], Lt),
                isNegative: !1
              }
            }
            var Rt = !1;
            if (tt.isNegative() && ht.isPositive() && (Rt = !0, tt = tt.abs()), ht.isUnit()) return tt.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(tt.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: Rt
            };
            for (var At, bt = [], Ut = tt; Ut.isNegative() || Ut.compareAbs(ht) >= 0;) {
              At = Ut.divmod(ht), Ut = At.quotient;
              var Gt = At.remainder;
              Gt.isNegative() && (Gt = ht.minus(Gt).abs(), Ut = Ut.next()), bt.push(Gt.toJSNumber())
            }
            return bt.push(Ut.toJSNumber()), {
              value: bt.reverse(),
              isNegative: Rt
            }
          }

          function zt(tt, pt, ht) {
            var Lt = ct(tt, pt);
            return (Lt.isNegative ? "-" : "") + Lt.value.map((function(tt) {
              return function(tt, pt) {
                return tt < (pt = pt || At).length ? pt[tt] : "<" + tt + ">"
              }(tt, ht)
            })).join("")
          }

          function Et(tt) {
            if (mt(+tt)) {
              var pt = +tt;
              if (pt === Kt(pt)) return bt ? new kt(BigInt(pt)) : new et(pt);
              throw new Error("Invalid integer: " + tt)
            }
            var ht = "-" === tt[0];
            ht && (tt = tt.slice(1));
            var Lt = tt.split(/e/i);
            if (Lt.length > 2) throw new Error("Invalid integer: " + Lt.join("e"));
            if (2 === Lt.length) {
              var Rt = Lt[1];
              if ("+" === Rt[0] && (Rt = Rt.slice(1)), (Rt = +Rt) !== Kt(Rt) || !mt(Rt)) throw new Error("Invalid integer: " + Rt + " is not a valid exponent.");
              var At = Lt[0],
                Ut = At.indexOf(".");
              if (Ut >= 0 && (Rt -= At.length - Ut - 1, At = At.slice(0, Ut) + At.slice(Ut + 1)), Rt < 0) throw new Error("Cannot include negative exponent part for integers");
              tt = At += new Array(Rt + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(tt)) throw new Error("Invalid integer: " + tt);
            if (bt) return new kt(BigInt(ht ? "-" + tt : tt));
            for (var Tt = [], Ot = tt.length, ft = Ot - 7; Ot > 0;) Tt.push(+tt.slice(ft, Ot)), (ft -= 7) < 0 && (ft = 0), Ot -= 7;
            return rt(Tt), new Gt(Tt, ht)
          }

          function St(tt) {
            return "number" === typeof tt ? function(tt) {
              if (bt) return new kt(BigInt(tt));
              if (mt(tt)) {
                if (tt !== Kt(tt)) throw new Error(tt + " is not an integer.");
                return new et(tt)
              }
              return Et(tt.toString())
            }(tt) : "string" === typeof tt ? Et(tt) : "bigint" === typeof tt ? new kt(tt) : tt
          }
          Gt.prototype.toArray = function(tt) {
            return ct(this, tt)
          }, et.prototype.toArray = function(tt) {
            return ct(this, tt)
          }, kt.prototype.toArray = function(tt) {
            return ct(this, tt)
          }, Gt.prototype.toString = function(pt, ht) {
            if (pt === tt && (pt = 10), 10 !== pt || ht) return zt(this, pt, ht);
            for (var Lt, Rt = this.value, At = Rt.length, bt = String(Rt[--At]); --At >= 0;) Lt = String(Rt[At]), bt += "0000000".slice(Lt.length) + Lt;
            return (this.sign ? "-" : "") + bt
          }, et.prototype.toString = function(pt, ht) {
            return pt === tt && (pt = 10), 10 != pt || ht ? zt(this, pt, ht) : String(this.value)
          }, kt.prototype.toString = et.prototype.toString, kt.prototype.toJSON = Gt.prototype.toJSON = et.prototype.toJSON = function() {
            return this.toString()
          }, Gt.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, Gt.prototype.toJSNumber = Gt.prototype.valueOf, et.prototype.valueOf = function() {
            return this.value
          }, et.prototype.toJSNumber = et.prototype.valueOf, kt.prototype.valueOf = kt.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var Jt = 0; Jt < 1e3; Jt++) Ut[Jt] = St(Jt), Jt > 0 && (Ut[-Jt] = St(-Jt));
          return Ut.one = Ut[1], Ut.zero = Ut[0], Ut.minusOne = Ut[-1], Ut.max = Nt, Ut.min = wt, Ut.gcd = xt, Ut.lcm = function(tt, pt) {
            return tt = St(tt).abs(), pt = St(pt).abs(), tt.divide(xt(tt, pt)).multiply(pt)
          }, Ut.isInstance = function(tt) {
            return tt instanceof Gt || tt instanceof et || tt instanceof kt
          }, Ut.randBetween = function(tt, pt, Lt) {
            tt = St(tt), pt = St(pt);
            var Rt = Lt || Math.random,
              At = wt(tt, pt),
              bt = Nt(tt, pt).subtract(At).add(1);
            if (bt.isSmall) return At.add(Math.floor(Rt() * bt));
            for (var Gt = ct(bt, ht).value, et = [], kt = !0, mt = 0; mt < Gt.length; mt++) {
              var Tt = kt ? Gt[mt] + (mt + 1 < Gt.length ? Gt[mt + 1] / ht : 0) : ht,
                Ot = Kt(Rt() * Tt);
              et.push(Ot), Ot < Gt[mt] && (kt = !1)
            }
            return At.add(Ut.Gm(et, ht, !1))
          }, Ut.Gm = function(tt, pt, ht) {
            return Vt(tt.map(St), St(pt || 10), ht)
          }, Ut
        }();
        tt.hasOwnProperty("exports") && (tt.exports = pt)
      }(gh)), gh.exports),
      nh = At(Fh);

    function vh(tt, pt, ht) {
      let Lt = 0;
      for (let Rt = 0; Rt < ht; Rt++) {
        const ht = tt[pt + Rt];
        if (void 0 === ht) break;
        Lt += ht * 16 ** Rt
      }
      return Lt
    }

    function Zh(tt) {
      const pt = [];
      for (let ht = 0; ht < tt.length; ht++) {
        let Lt = Number(tt[ht]);
        for (let tt = 0; Lt || tt < pt.length; tt++) Lt += 10 * (pt[tt] || 0), pt[tt] = Lt % 16, Lt = (Lt - pt[tt]) / 16
      }
      return pt
    }
    class yh {
      static fromString(tt) {
        return new yh(function(tt) {
          const pt = Zh(tt),
            ht = Array(4);
          for (let Lt = 0; Lt < 4; Lt++) ht[3 - Lt] = vh(pt, 4 * Lt, 4);
          return ht
        }(tt), tt)
      }
      static fromBit(tt) {
        const pt = Array(4),
          ht = Math.floor(tt / 16);
        for (let Lt = 0; Lt < 4; Lt++) pt[3 - Lt] = Lt === ht ? 1 << tt - 16 * ht : 0;
        return new yh(pt)
      }
      constructor(tt, pt) {
        this.parts = tt, this.str = pt
      }
      and(tt) {
        let {
          parts: pt
        } = tt;
        return new yh(this.parts.map(((tt, ht) => tt & pt[ht])))
      }
      or(tt) {
        let {
          parts: pt
        } = tt;
        return new yh(this.parts.map(((tt, ht) => tt | pt[ht])))
      }
      xor(tt) {
        let {
          parts: pt
        } = tt;
        return new yh(this.parts.map(((tt, ht) => tt ^ pt[ht])))
      }
      not() {
        return new yh(this.parts.map((tt => ~tt)))
      }
      equals(tt) {
        let {
          parts: pt
        } = tt;
        return this.parts.every(((tt, ht) => tt === pt[ht]))
      }
      toString() {
        if (null != this.str) return this.str;
        const tt = new Array(16);
        return this.parts.forEach(((pt, ht) => {
          const Lt = Zh(pt.toString());
          for (let Rt = 0; Rt < 4; Rt++) tt[Rt + 4 * ht] = Lt[3 - Rt] || 0
        })), this.str = nh.Gm(tt, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const Nh = function() {
      try {
        return BigInt, !0
      } catch (tt) {
        return !1
      }
    }();
    Nh && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const wh = {},
      xh = Nh ? function(tt) {
        return BigInt(tt)
      } : function(tt) {
        return tt instanceof yh ? tt : ("number" === typeof tt && (tt = tt.toString()), null != wh[tt] || (wh[tt] = yh.fromString(tt)), wh[tt])
      },
      Hh = xh(0),
      Vh = Nh ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hh) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hh)
      } : function() {
        let tt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hh;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hh).and(tt)
      },
      ch = Nh ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hh) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hh)
      } : function() {
        let tt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hh;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hh).or(tt)
      },
      zh = Nh ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hh) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hh)
      } : function() {
        let tt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hh;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hh).xor(tt)
      },
      ah = Nh ? function(tt, pt) {
        return tt === pt
      } : function(tt, pt) {
        return null == tt || null == pt ? tt == pt : tt.equals(pt)
      };
    var Eh, Sh, Jh, tL, pL = {
      combine: function() {
        let tt = arguments.length <= 0 ? void 0 : arguments[0];
        for (let pt = 1; pt < arguments.length; pt++) tt = ch(tt, pt < 0 || arguments.length <= pt ? void 0 : arguments[pt]);
        return tt
      },
      add: function(tt, pt) {
        return pt === Hh ? tt : ch(tt, pt)
      },
      remove: function(tt, pt) {
        return pt === Hh ? tt : zh(tt, Vh(tt, pt))
      },
      filter: Vh,
      invert: Nh ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hh)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hh).not()
      },
      has: function(tt, pt) {
        return ah(Vh(tt, pt), pt)
      },
      hasAny: function(tt, pt) {
        return !ah(Vh(tt, pt), Hh)
      },
      equals: ah,
      deserialize: xh,
      getFlag: Nh ? function(tt) {
        return BigInt(1) << BigInt(tt)
      } : function(tt) {
        return yh.fromBit(tt)
      }
    };
    ! function(tt) {
      tt[tt.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", tt[tt.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", tt[tt.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", tt[tt.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", tt[tt.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", tt[tt.RATELIMITED = 4002] = "RATELIMITED", tt[tt.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", tt[tt.INVALID_VERSION = 4004] = "INVALID_VERSION", tt[tt.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(Eh || (Eh = {})),
    function(tt) {
      tt[tt.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", tt[tt.INVALID_COMMAND = 4002] = "INVALID_COMMAND", tt[tt.INVALID_GUILD = 4003] = "INVALID_GUILD", tt[tt.INVALID_EVENT = 4004] = "INVALID_EVENT", tt[tt.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", tt[tt.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", tt[tt.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", tt[tt.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", tt[tt.INVALID_TOKEN = 4009] = "INVALID_TOKEN", tt[tt.INVALID_USER = 4010] = "INVALID_USER"
    }(Sh || (Sh = {})),
    function(tt) {
      tt.LANDSCAPE = "landscape", tt.PORTRAIT = "portrait"
    }(Jh || (Jh = {})),
    function(tt) {
      tt.MOBILE = "mobile", tt.DESKTOP = "desktop"
    }(tL || (tL = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: pL.getFlag(0),
      KICK_MEMBERS: pL.getFlag(1),
      BAN_MEMBERS: pL.getFlag(2),
      ADMINISTRATOR: pL.getFlag(3),
      MANAGE_CHANNELS: pL.getFlag(4),
      MANAGE_GUILD: pL.getFlag(5),
      ADD_REACTIONS: pL.getFlag(6),
      VIEW_AUDIT_LOG: pL.getFlag(7),
      PRIORITY_SPEAKER: pL.getFlag(8),
      STREAM: pL.getFlag(9),
      VIEW_CHANNEL: pL.getFlag(10),
      SEND_MESSAGES: pL.getFlag(11),
      SEND_TTS_MESSAGES: pL.getFlag(12),
      MANAGE_MESSAGES: pL.getFlag(13),
      EMBED_LINKS: pL.getFlag(14),
      ATTACH_FILES: pL.getFlag(15),
      READ_MESSAGE_HISTORY: pL.getFlag(16),
      MENTION_EVERYONE: pL.getFlag(17),
      USE_EXTERNAL_EMOJIS: pL.getFlag(18),
      VIEW_GUILD_INSIGHTS: pL.getFlag(19),
      CONNECT: pL.getFlag(20),
      SPEAK: pL.getFlag(21),
      MUTE_MEMBERS: pL.getFlag(22),
      DEAFEN_MEMBERS: pL.getFlag(23),
      MOVE_MEMBERS: pL.getFlag(24),
      USE_VAD: pL.getFlag(25),
      CHANGE_NICKNAME: pL.getFlag(26),
      MANAGE_NICKNAMES: pL.getFlag(27),
      MANAGE_ROLES: pL.getFlag(28),
      MANAGE_WEBHOOKS: pL.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: pL.getFlag(30),
      USE_APPLICATION_COMMANDS: pL.getFlag(31),
      REQUEST_TO_SPEAK: pL.getFlag(32),
      MANAGE_EVENTS: pL.getFlag(33),
      MANAGE_THREADS: pL.getFlag(34),
      CREATE_PUBLIC_THREADS: pL.getFlag(35),
      CREATE_PRIVATE_THREADS: pL.getFlag(36),
      USE_EXTERNAL_STICKERS: pL.getFlag(37),
      SEND_MESSAGES_IN_THREADS: pL.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: pL.getFlag(39),
      MODERATE_MEMBERS: pL.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: pL.getFlag(41),
      USE_SOUNDBOARD: pL.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: pL.getFlag(43),
      CREATE_EVENTS: pL.getFlag(44),
      USE_EXTERNAL_SOUNDS: pL.getFlag(45),
      SEND_VOICE_MESSAGES: pL.getFlag(46),
      SEND_POLLS: pL.getFlag(49),
      USE_EXTERNAL_APPS: pL.getFlag(50)
    });

    function hL(tt) {
      return Xh((pt => {
        var ht;
        const [Lt] = null !== (ht = Object.entries(tt).find((tt => {
          let [, ht] = tt;
          return ht === pt
        }))) && void 0 !== ht ? ht : [];
        return null != pt && void 0 === Lt ? tt.UNHANDLED : pt
      }), Ep().or(Sp()))
    }

    function LL(tt) {
      const pt = cp().transform((pt => {
        const ht = tt.safeParse(pt);
        return ht.success ? ht.data : tt._def.defaultValue()
      }));
      return pt.overlayType = tt, pt
    }
    const RL = Ph.object({
        image_url: Ph.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      AL = Ph.object({
        mediaUrl: Ph.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      bL = Ph.object({
        access_token: Ph.union([Ph.string(), Ph.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      UL = Ph.object({
        access_token: Ph.string(),
        user: Ph.object({
          username: Ph.string(),
          discriminator: Ph.string(),
          id: Ph.string(),
          avatar: Ph.union([Ph.string(), Ph.null()]).optional(),
          public_flags: Ph.number(),
          global_name: Ph.union([Ph.string(), Ph.null()]).optional()
        }),
        scopes: Ph.array(LL(Ph.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(Ph.literal(-1)).default(-1))),
        expires: Ph.string(),
        application: Ph.object({
          description: Ph.string(),
          icon: Ph.union([Ph.string(), Ph.null()]).optional(),
          id: Ph.string(),
          rpc_origins: Ph.array(Ph.string()).optional(),
          name: Ph.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      GL = Ph.object({
        participants: Ph.array(Ph.object({
          id: Ph.string(),
          username: Ph.string(),
          global_name: Ph.union([Ph.string(), Ph.null()]).optional(),
          discriminator: Ph.string(),
          avatar: Ph.union([Ph.string(), Ph.null()]).optional(),
          flags: Ph.number(),
          bot: Ph.boolean(),
          avatar_decoration_data: Ph.union([Ph.object({
            asset: Ph.union([Ph.string(), Ph.null()]).optional(),
            skuId: Ph.string().optional(),
            expiresAt: Ph.number().optional()
          }), Ph.null()]).optional(),
          premium_type: Ph.union([Ph.number(), Ph.null()]).optional(),
          nickname: Ph.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      eL = Ph.object({
        command: Ph.string(),
        options: Ph.array(Ph.object({
          name: Ph.string(),
          value: Ph.string()
        })).optional(),
        content: Ph.string().max(2e3).optional(),
        require_launch_channel: Ph.boolean().optional(),
        preview_image: Ph.object({
          height: Ph.number(),
          url: Ph.string(),
          width: Ph.number()
        }).optional(),
        components: Ph.array(Ph.object({
          type: Ph.literal(1),
          components: Ph.array(Ph.object({
            type: Ph.literal(2),
            style: Ph.number().gte(1).lte(5),
            label: Ph.string().max(80).optional(),
            custom_id: Ph.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: Ph.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      kL = Ph.object({
        success: Ph.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      mL = Ph.object({
        custom_id: Ph.string().max(64).optional(),
        message: Ph.string().max(1e3),
        link_id: Ph.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      TL = Ph.object({
        success: Ph.boolean(),
        didCopyLink: Ph.boolean(),
        didSendMessage: Ph.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      OL = Ph.object({
        relationships: Ph.array(Ph.object({
          type: Ph.number(),
          user: Ph.object({
            id: Ph.string(),
            username: Ph.string(),
            global_name: Ph.union([Ph.string(), Ph.null()]).optional(),
            discriminator: Ph.string(),
            avatar: Ph.union([Ph.string(), Ph.null()]).optional(),
            flags: Ph.number(),
            bot: Ph.boolean(),
            avatar_decoration_data: Ph.union([Ph.object({
              asset: Ph.union([Ph.string(), Ph.null()]).optional(),
              skuId: Ph.string().optional(),
              expiresAt: Ph.number().optional()
            }), Ph.null()]).optional(),
            premium_type: Ph.union([Ph.number(), Ph.null()]).optional()
          }),
          presence: Ph.object({
            status: Ph.string(),
            activity: Ph.union([Ph.object({
              session_id: Ph.string().optional(),
              type: Ph.number().optional(),
              name: Ph.string(),
              url: Ph.union([Ph.string(), Ph.null()]).optional(),
              application_id: Ph.string().optional(),
              status_display_type: Ph.number().optional(),
              state: Ph.string().optional(),
              state_url: Ph.string().optional(),
              details: Ph.string().optional(),
              details_url: Ph.string().optional(),
              emoji: Ph.union([Ph.object({
                name: Ph.string(),
                id: Ph.union([Ph.string(), Ph.null()]).optional(),
                animated: Ph.union([Ph.boolean(), Ph.null()]).optional()
              }), Ph.null()]).optional(),
              assets: Ph.object({
                large_image: Ph.string().optional(),
                large_text: Ph.string().optional(),
                large_url: Ph.string().optional(),
                small_image: Ph.string().optional(),
                small_text: Ph.string().optional(),
                small_url: Ph.string().optional()
              }).optional(),
              timestamps: Ph.object({
                start: Ph.number().optional(),
                end: Ph.number().optional()
              }).optional(),
              party: Ph.object({
                id: Ph.string().optional(),
                size: Ph.array(Ph.number()).min(2).max(2).optional(),
                privacy: Ph.number().optional()
              }).optional(),
              secrets: Ph.object({
                match: Ph.string().optional(),
                join: Ph.string().optional()
              }).optional(),
              sync_id: Ph.string().optional(),
              created_at: Ph.number().optional(),
              instance: Ph.boolean().optional(),
              flags: Ph.number().optional(),
              metadata: Ph.object({}).optional(),
              platform: Ph.string().optional(),
              supported_platforms: Ph.array(Ph.string()).optional(),
              buttons: Ph.array(Ph.string()).optional(),
              hangStatus: Ph.string().optional()
            }), Ph.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      rL = Ph.object({
        user_id: Ph.string(),
        content: Ph.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      fL = Ph.object({
        id: Ph.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      KL = Ph.union([Ph.object({
        id: Ph.string(),
        username: Ph.string(),
        global_name: Ph.union([Ph.string(), Ph.null()]).optional(),
        discriminator: Ph.string(),
        avatar: Ph.union([Ph.string(), Ph.null()]).optional(),
        flags: Ph.number(),
        bot: Ph.boolean(),
        avatar_decoration_data: Ph.union([Ph.object({
          asset: Ph.union([Ph.string(), Ph.null()]).optional(),
          skuId: Ph.string().optional(),
          expiresAt: Ph.number().optional()
        }), Ph.null()]).optional(),
        premium_type: Ph.union([Ph.number(), Ph.null()]).optional()
      }), Ph.null()]),
      iL = Ph.object({
        quest_id: Ph.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      qL = Ph.object({
        quest_id: Ph.string(),
        is_enrolled: Ph.boolean(),
        enrolled_at: Ph.union([Ph.string(), Ph.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      oL = Ph.object({
        quest_id: Ph.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      IL = Ph.object({
        success: Ph.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      QL = Ph.object({
        quest_id: Ph.string(),
        enrolled_at: Ph.union([Ph.string(), Ph.null()]).optional(),
        completed_at: Ph.union([Ph.string(), Ph.null()]).optional(),
        external_cta_url: Ph.string()
      }).describe('Response for "GET_QUEST" Command'),
      YL = Ph.object({
        ticket: Ph.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var BL;
    ! function(tt) {
      tt.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", tt.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", tt.AUTHENTICATE = "AUTHENTICATE", tt.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", tt.SHARE_INTERACTION = "SHARE_INTERACTION", tt.SHARE_LINK = "SHARE_LINK", tt.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", tt.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", tt.GET_USER = "GET_USER", tt.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", tt.QUEST_START_TIMER = "QUEST_START_TIMER", tt.GET_QUEST = "GET_QUEST", tt.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(BL || (BL = {}));
    const DL = Ph.object({}).optional().nullable(),
      ML = Ph.void(),
      CL = {
        [BL.INITIATE_IMAGE_UPLOAD]: {
          request: ML,
          response: RL
        },
        [BL.OPEN_SHARE_MOMENT_DIALOG]: {
          request: AL,
          response: DL
        },
        [BL.AUTHENTICATE]: {
          request: bL,
          response: UL
        },
        [BL.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: ML,
          response: GL
        },
        [BL.SHARE_INTERACTION]: {
          request: eL,
          response: kL
        },
        [BL.SHARE_LINK]: {
          request: mL,
          response: TL
        },
        [BL.GET_RELATIONSHIPS]: {
          request: ML,
          response: OL
        },
        [BL.INVITE_USER_EMBEDDED]: {
          request: rL,
          response: DL
        },
        [BL.GET_USER]: {
          request: fL,
          response: KL
        },
        [BL.GET_QUEST_ENROLLMENT_STATUS]: {
          request: iL,
          response: qL
        },
        [BL.QUEST_START_TIMER]: {
          request: oL,
          response: IL
        },
        [BL.GET_QUEST]: {
          request: ML,
          response: QL
        },
        [BL.REQUEST_PROXY_TICKET_REFRESH]: {
          request: ML,
          response: YL
        }
      },
      jL = "DISPATCH";
    var lL;
    ! function(tt) {
      tt.AUTHORIZE = "AUTHORIZE", tt.GET_GUILDS = "GET_GUILDS", tt.GET_GUILD = "GET_GUILD", tt.GET_CHANNEL = "GET_CHANNEL", tt.GET_CHANNELS = "GET_CHANNELS", tt.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", tt.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", tt.SUBSCRIBE = "SUBSCRIBE", tt.UNSUBSCRIBE = "UNSUBSCRIBE", tt.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", tt.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", tt.SET_ACTIVITY = "SET_ACTIVITY", tt.GET_SKUS = "GET_SKUS", tt.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", tt.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", tt.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", tt.START_PURCHASE = "START_PURCHASE", tt.SET_CONFIG = "SET_CONFIG", tt.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", tt.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", tt.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", tt.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", tt.CAPTURE_LOG = "CAPTURE_LOG", tt.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", tt.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", tt.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", tt.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", tt.AUTHENTICATE = "AUTHENTICATE", tt.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", tt.GET_QUEST = "GET_QUEST", tt.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", tt.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", tt.GET_USER = "GET_USER", tt.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", tt.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", tt.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", tt.QUEST_START_TIMER = "QUEST_START_TIMER", tt.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", tt.SHARE_INTERACTION = "SHARE_INTERACTION", tt.SHARE_LINK = "SHARE_LINK"
    }(lL || (lL = {}));
    const XL = mh({
        cmd: Ep(),
        data: Uh(),
        evt: Ah(),
        nonce: Ep()
      }).passthrough(),
      sL = (hL(Object.assign(Object.assign({}, UL.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), OL.shape.relationships.element),
      dL = mh({
        id: Ep(),
        username: Ep(),
        discriminator: Ep(),
        global_name: Ep().optional().nullable(),
        avatar: Ep().optional().nullable(),
        avatar_decoration_data: mh({
          asset: Ep(),
          sku_id: Ep().optional()
        }).nullable(),
        bot: ph(),
        flags: Sp().optional().nullable(),
        premium_type: Sp().optional().nullable()
      }),
      WL = mh({
        user: dL,
        nick: Ep().optional().nullable(),
        roles: kh(Ep()),
        joined_at: Ep(),
        deaf: ph(),
        mute: ph()
      }),
      uL = mh({
        user_id: Ep(),
        nick: Ep().optional().nullable(),
        guild_id: Ep(),
        avatar: Ep().optional().nullable(),
        avatar_decoration_data: mh({
          asset: Ep(),
          sku_id: Ep().optional().nullable()
        }).optional().nullable(),
        color_string: Ep().optional().nullable()
      }),
      PL = mh({
        id: Ep(),
        name: Ep().optional().nullable(),
        roles: kh(Ep()).optional().nullable(),
        user: dL.optional().nullable(),
        require_colons: ph().optional().nullable(),
        managed: ph().optional().nullable(),
        animated: ph().optional().nullable(),
        available: ph().optional().nullable()
      }),
      gL = mh({
        mute: ph(),
        deaf: ph(),
        self_mute: ph(),
        self_deaf: ph(),
        suppress: ph()
      }),
      FL = mh({
        mute: ph(),
        nick: Ep(),
        user: dL,
        voice_state: gL,
        volume: Sp()
      }),
      nL = hL({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      vL = mh({
        name: Ep(),
        type: Sp(),
        url: Ep().optional().nullable(),
        created_at: Sp().optional().nullable(),
        timestamps: mh({
          start: Sp(),
          end: Sp()
        }).partial().optional().nullable(),
        application_id: Ep().optional().nullable(),
        details: Ep().optional().nullable(),
        details_url: Ep().url().optional().nullable(),
        state: Ep().optional().nullable(),
        state_url: Ep().url().optional().nullable(),
        emoji: PL.optional().nullable(),
        party: mh({
          id: Ep().optional().nullable(),
          size: kh(Sp()).optional().nullable()
        }).optional().nullable(),
        assets: mh({
          large_image: Ep().nullable(),
          large_text: Ep().nullable(),
          large_url: Ep().url().optional().nullable(),
          small_image: Ep().nullable(),
          small_text: Ep().nullable(),
          small_url: Ep().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: mh({
          join: Ep(),
          match: Ep()
        }).partial().optional().nullable(),
        instance: ph().optional().nullable(),
        flags: Sp().optional().nullable()
      }),
      ZL = mh({
        id: Ep(),
        type: hL({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: Ep(),
        deny: Ep()
      }),
      yL = {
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
      NL = mh({
        id: Ep(),
        type: hL(yL),
        guild_id: Ep().optional().nullable(),
        position: Sp().optional().nullable(),
        permission_overwrites: kh(ZL).optional().nullable(),
        name: Ep().optional().nullable(),
        topic: Ep().optional().nullable(),
        nsfw: ph().optional().nullable(),
        last_message_id: Ep().optional().nullable(),
        bitrate: Sp().optional().nullable(),
        user_limit: Sp().optional().nullable(),
        rate_limit_per_user: Sp().optional().nullable(),
        recipients: kh(dL).optional().nullable(),
        icon: Ep().optional().nullable(),
        owner_id: Ep().optional().nullable(),
        application_id: Ep().optional().nullable(),
        parent_id: Ep().optional().nullable(),
        last_pin_timestamp: Ep().optional().nullable()
      }),
      wL = mh({
        user: dL,
        guild_id: Ep(),
        status: nL,
        activities: kh(vL),
        client_status: mh({
          desktop: nL,
          mobile: nL,
          web: nL
        }).partial()
      }),
      xL = mh({
        id: Ep(),
        name: Ep(),
        color: Sp(),
        hoist: ph(),
        position: Sp(),
        permissions: Ep(),
        managed: ph(),
        mentionable: ph()
      }),
      HL = (mh({
        id: Ep(),
        name: Ep(),
        owner_id: Ep(),
        icon: Ep().nullable(),
        icon_hash: Ep().optional().nullable(),
        splash: Ep().nullable(),
        discovery_splash: Ep().nullable(),
        owner: ph().optional().nullable(),
        permissions: Ep().optional().nullable(),
        region: Ep(),
        afk_channel_id: Ep().nullable(),
        afk_timeout: Sp(),
        widget_enabled: ph().optional().nullable(),
        widget_channel_id: Ep().optional().nullable(),
        verification_level: Sp(),
        default_message_notifications: Sp(),
        explicit_content_filter: Sp(),
        roles: kh(xL),
        emojis: kh(PL),
        features: kh(Ep()),
        mfa_level: Sp(),
        application_id: Ep().nullable(),
        system_channel_id: Ep().nullable(),
        system_channel_flags: Sp(),
        rules_channel_id: Ep().nullable(),
        joined_at: Ep().optional().nullable(),
        large: ph().optional().nullable(),
        unavailable: ph().optional().nullable(),
        member_count: Sp().optional().nullable(),
        voice_states: kh(gL).optional().nullable(),
        members: kh(WL).optional().nullable(),
        channels: kh(NL).optional().nullable(),
        presences: kh(wL).optional().nullable(),
        max_presences: Sp().optional().nullable(),
        max_members: Sp().optional().nullable(),
        vanity_url_code: Ep().nullable(),
        description: Ep().nullable(),
        banner: Ep().nullable(),
        premium_tier: Sp(),
        premium_subscription_count: Sp().optional().nullable(),
        preferred_locale: Ep(),
        public_updates_channel_id: Ep().nullable(),
        max_video_channel_users: Sp().optional().nullable(),
        approximate_member_count: Sp().optional().nullable(),
        approximate_presence_count: Sp().optional().nullable()
      }), mh({
        id: Ep(),
        guild_id: Ep(),
        type: Sp(),
        name: Ep()
      })),
      VL = mh({
        id: Ep(),
        filename: Ep(),
        size: Sp(),
        url: Ep(),
        proxy_url: Ep(),
        height: Sp().optional().nullable(),
        width: Sp().optional().nullable()
      }),
      cL = mh({
        text: Ep(),
        icon_url: Ep().optional().nullable(),
        proxy_icon_url: Ep().optional().nullable()
      }),
      zL = mh({
        url: Ep().optional().nullable(),
        proxy_url: Ep().optional().nullable(),
        height: Sp().optional().nullable(),
        width: Sp().optional().nullable()
      }),
      aL = zL.omit({
        proxy_url: !0
      }),
      EL = mh({
        name: Ep().optional().nullable(),
        url: Ep().optional().nullable()
      }),
      SL = mh({
        name: Ep().optional().nullable(),
        url: Ep().optional().nullable(),
        icon_url: Ep().optional().nullable(),
        proxy_icon_url: Ep().optional().nullable()
      }),
      JL = mh({
        name: Ep(),
        value: Ep(),
        inline: ph()
      }),
      tR = mh({
        title: Ep().optional().nullable(),
        type: Ep().optional().nullable(),
        description: Ep().optional().nullable(),
        url: Ep().optional().nullable(),
        timestamp: Ep().optional().nullable(),
        color: Sp().optional().nullable(),
        footer: cL.optional().nullable(),
        image: zL.optional().nullable(),
        thumbnail: zL.optional().nullable(),
        video: aL.optional().nullable(),
        provider: EL.optional().nullable(),
        author: SL.optional().nullable(),
        fields: kh(JL).optional().nullable()
      }),
      pR = mh({
        count: Sp(),
        me: ph(),
        emoji: PL
      }),
      hR = mh({
        type: Sp(),
        party_id: Ep().optional().nullable()
      }),
      LR = mh({
        id: Ep(),
        cover_image: Ep().optional().nullable(),
        description: Ep(),
        icon: Ep().optional().nullable(),
        name: Ep()
      }),
      RR = mh({
        message_id: Ep().optional().nullable(),
        channel_id: Ep().optional().nullable(),
        guild_id: Ep().optional().nullable()
      }),
      AR = mh({
        id: Ep(),
        channel_id: Ep(),
        guild_id: Ep().optional().nullable(),
        author: dL.optional().nullable(),
        member: WL.optional().nullable(),
        content: Ep(),
        timestamp: Ep(),
        edited_timestamp: Ep().optional().nullable(),
        tts: ph(),
        mention_everyone: ph(),
        mentions: kh(dL),
        mention_roles: kh(Ep()),
        mention_channels: kh(HL),
        attachments: kh(VL),
        embeds: kh(tR),
        reactions: kh(pR).optional().nullable(),
        nonce: Oh([Ep(), Sp()]).optional().nullable(),
        pinned: ph(),
        webhook_id: Ep().optional().nullable(),
        type: Sp(),
        activity: hR.optional().nullable(),
        application: LR.optional().nullable(),
        message_reference: RR.optional().nullable(),
        flags: Sp().optional().nullable(),
        stickers: kh(Uh()).optional().nullable(),
        referenced_message: Uh().optional().nullable()
      }),
      bR = mh({
        id: Ep(),
        name: Ep()
      }),
      UR = mh({
        type: hL({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: Sp(),
        name: Ep()
      }),
      GR = mh({
        type: hL({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: ph(),
        threshold: Sp(),
        shortcut: kh(UR),
        delay: Sp()
      }),
      eR = mh({
        device_id: Ep(),
        volume: Sp(),
        available_devices: kh(bR)
      }),
      kR = (mh({
        type: hL({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: Ep(),
        vendor: mh({
          name: Ep(),
          url: Ep()
        }),
        model: mh({
          name: Ep(),
          url: Ep()
        }),
        related: kh(Ep()),
        echo_cancellation: ph().optional().nullable(),
        noise_suppression: ph().optional().nullable(),
        automatic_gain_control: ph().optional().nullable(),
        hardware_mute: ph().optional().nullable()
      }), mh({
        id: Ep(),
        name: Ep(),
        type: hL({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: mh({
          amount: Sp(),
          currency: Ep()
        }),
        application_id: Ep(),
        flags: Sp(),
        release_date: Ep().nullable()
      })),
      mR = mh({
        id: Ep(),
        sku_id: Ep(),
        application_id: Ep(),
        user_id: Ep(),
        gift_code_flags: Sp(),
        type: hL({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: Ep().optional().nullable(),
        branches: kh(Ep()).optional().nullable(),
        starts_at: Ep().optional().nullable(),
        ends_at: Ep().optional().nullable(),
        parent_id: Ep().optional().nullable(),
        consumed: ph().optional().nullable(),
        deleted: ph().optional().nullable(),
        gift_code_batch_id: Ep().optional().nullable()
      }),
      TR = (hL({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), hL({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      OR = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      rR = (hL(OR), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      fR = (hL(rR), "ERROR");
    var KR;
    ! function(tt) {
      tt.READY = "READY", tt.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", tt.SPEAKING_START = "SPEAKING_START", tt.SPEAKING_STOP = "SPEAKING_STOP", tt.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", tt.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", tt.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", tt.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", tt.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", tt.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", tt.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", tt.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", tt.ACTIVITY_JOIN = "ACTIVITY_JOIN", tt.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(KR || (KR = {}));
    const iR = XL.extend({
        evt: Dh(KR),
        nonce: Ep().nullable(),
        cmd: Yh(jL),
        data: mh({}).passthrough()
      }),
      qR = XL.extend({
        evt: Yh(fR),
        data: mh({
          code: Sp(),
          message: Ep().optional()
        }).passthrough(),
        cmd: Dh(lL),
        nonce: Ep().nullable()
      }),
      oR = iR.extend({
        evt: Ep()
      }),
      IR = Oh([iR, oR, qR]);
    const QR = {
      [KR.READY]: {
        payload: iR.extend({
          evt: Yh(KR.READY),
          data: mh({
            v: Sp(),
            config: mh({
              cdn_host: Ep().optional(),
              api_endpoint: Ep(),
              environment: Ep()
            }),
            user: mh({
              id: Ep(),
              username: Ep(),
              discriminator: Ep(),
              avatar: Ep().optional()
            }).optional()
          })
        })
      },
      [KR.VOICE_STATE_UPDATE]: {
        payload: iR.extend({
          evt: Yh(KR.VOICE_STATE_UPDATE),
          data: FL
        }),
        subscribeArgs: mh({
          channel_id: Ep()
        })
      },
      [KR.SPEAKING_START]: {
        payload: iR.extend({
          evt: Yh(KR.SPEAKING_START),
          data: mh({
            lobby_id: Ep().optional(),
            channel_id: Ep().optional(),
            user_id: Ep()
          })
        }),
        subscribeArgs: mh({
          lobby_id: Ep().nullable().optional(),
          channel_id: Ep().nullable().optional()
        })
      },
      [KR.SPEAKING_STOP]: {
        payload: iR.extend({
          evt: Yh(KR.SPEAKING_STOP),
          data: mh({
            lobby_id: Ep().optional(),
            channel_id: Ep().optional(),
            user_id: Ep()
          })
        }),
        subscribeArgs: mh({
          lobby_id: Ep().nullable().optional(),
          channel_id: Ep().nullable().optional()
        })
      },
      [KR.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: iR.extend({
          evt: Yh(KR.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: mh({
            layout_mode: hL(rR)
          })
        })
      },
      [KR.ORIENTATION_UPDATE]: {
        payload: iR.extend({
          evt: Yh(KR.ORIENTATION_UPDATE),
          data: mh({
            screen_orientation: hL(OR),
            orientation: Dh(Jh)
          })
        })
      },
      [KR.CURRENT_USER_UPDATE]: {
        payload: iR.extend({
          evt: Yh(KR.CURRENT_USER_UPDATE),
          data: dL
        })
      },
      [KR.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: iR.extend({
          evt: Yh(KR.CURRENT_GUILD_MEMBER_UPDATE),
          data: uL
        }),
        subscribeArgs: mh({
          guild_id: Ep()
        })
      },
      [KR.ENTITLEMENT_CREATE]: {
        payload: iR.extend({
          evt: Yh(KR.ENTITLEMENT_CREATE),
          data: mh({
            entitlement: mR
          })
        })
      },
      [KR.THERMAL_STATE_UPDATE]: {
        payload: iR.extend({
          evt: Yh(KR.THERMAL_STATE_UPDATE),
          data: mh({
            thermal_state: TR
          })
        })
      },
      [KR.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: iR.extend({
          evt: Yh(KR.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: mh({
            participants: GL.shape.participants
          })
        })
      },
      [KR.RELATIONSHIP_UPDATE]: {
        payload: iR.extend({
          evt: Yh(KR.RELATIONSHIP_UPDATE),
          data: sL
        })
      },
      [KR.ACTIVITY_JOIN]: {
        payload: iR.extend({
          evt: Yh(KR.ACTIVITY_JOIN),
          data: mh({
            applicationId: Ep(),
            secret: Ep()
          })
        })
      },
      [KR.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: iR.extend({
          evt: Yh(KR.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: mh({
            quest_id: Ep(),
            is_enrolled: ph(),
            enrolled_at: Ep().date()
          })
        })
      }
    };
    const YR = mh({}).nullable(),
      BR = mh({
        code: Ep()
      }),
      DR = mh({
        guilds: kh(mh({
          id: Ep(),
          name: Ep()
        }))
      }),
      MR = mh({
        id: Ep(),
        name: Ep(),
        icon_url: Ep().optional(),
        members: kh(WL)
      }),
      CR = mh({
        id: Ep(),
        type: hL(yL),
        guild_id: Ep().optional().nullable(),
        name: Ep().optional().nullable(),
        topic: Ep().optional().nullable(),
        bitrate: Sp().optional().nullable(),
        user_limit: Sp().optional().nullable(),
        position: Sp().optional().nullable(),
        voice_states: kh(FL),
        messages: kh(AR)
      }),
      jR = mh({
        channels: kh(NL)
      }),
      lR = (CR.nullable(), CR.nullable()),
      XR = CR.nullable(),
      sR = (mh({
        input: eR,
        output: eR,
        mode: GR,
        automatic_gain_control: ph(),
        echo_cancellation: ph(),
        noise_suppression: ph(),
        qos: ph(),
        silence_warning: ph(),
        deaf: ph(),
        mute: ph()
      }), mh({
        evt: Ep()
      })),
      dR = mh({
        shortcut: UR
      }),
      WR = vL,
      uR = mh({
        skus: kh(kR)
      }),
      PR = mh({
        entitlements: kh(mR)
      }),
      gR = kh(mR).nullable(),
      FR = mh({
        use_interactive_pip: ph()
      }),
      nR = mh({
        locale: Ep()
      }),
      vR = mh({
        enabled: ph()
      }),
      ZR = mh({
        permissions: th().or(Ep())
      }),
      yR = LL(mh({
        opened: ph().or(Ah())
      }).default({
        opened: null
      })),
      NR = mh({
        iosKeyboardResizesView: jh(ph())
      }),
      wR = XL.extend({
        cmd: Dh(lL),
        evt: Ah()
      });

    function xR(tt) {
      let {
        cmd: pt,
        data: ht
      } = tt;
      switch (pt) {
        case lL.AUTHORIZE:
          return BR.parse(ht);
        case lL.CAPTURE_SHORTCUT:
          return dR.parse(ht);
        case lL.ENCOURAGE_HW_ACCELERATION:
          return vR.parse(ht);
        case lL.GET_CHANNEL:
          return CR.parse(ht);
        case lL.GET_CHANNELS:
          return jR.parse(ht);
        case lL.GET_CHANNEL_PERMISSIONS:
          return ZR.parse(ht);
        case lL.GET_GUILD:
          return MR.parse(ht);
        case lL.GET_GUILDS:
          return DR.parse(ht);
        case lL.GET_PLATFORM_BEHAVIORS:
          return NR.parse(ht);
        case lL.GET_CHANNEL:
          return CR.parse(ht);
        case lL.SELECT_TEXT_CHANNEL:
          return XR.parse(ht);
        case lL.SELECT_VOICE_CHANNEL:
          return lR.parse(ht);
        case lL.SET_ACTIVITY:
          return WR.parse(ht);
        case lL.GET_SKUS_EMBEDDED:
          return uR.parse(ht);
        case lL.GET_ENTITLEMENTS_EMBEDDED:
          return PR.parse(ht);
        case lL.SET_CONFIG:
          return FR.parse(ht);
        case lL.START_PURCHASE:
          return gR.parse(ht);
        case lL.SUBSCRIBE:
        case lL.UNSUBSCRIBE:
          return sR.parse(ht);
        case lL.USER_SETTINGS_GET_LOCALE:
          return nR.parse(ht);
        case lL.OPEN_EXTERNAL_LINK:
          return yR.parse(ht);
        case lL.SET_ORIENTATION_LOCK_STATE:
        case lL.SET_CERTIFIED_DEVICES:
        case lL.SEND_ANALYTICS_EVENT:
        case lL.OPEN_INVITE_DIALOG:
        case lL.CAPTURE_LOG:
        case lL.GET_SKUS:
        case lL.GET_ENTITLEMENTS:
          return YR.parse(ht);
        case lL.AUTHENTICATE:
        case lL.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case lL.GET_QUEST:
        case lL.GET_QUEST_ENROLLMENT_STATUS:
        case lL.GET_RELATIONSHIPS:
        case lL.GET_USER:
        case lL.INITIATE_IMAGE_UPLOAD:
        case lL.INVITE_USER_EMBEDDED:
        case lL.OPEN_SHARE_MOMENT_DIALOG:
        case lL.QUEST_START_TIMER:
        case lL.REQUEST_PROXY_TICKET_REFRESH:
        case lL.SHARE_INTERACTION:
        case lL.SHARE_LINK:
          const {
            response: tt
          } = CL[pt];
          return tt.parse(ht);
        default:
          ! function(tt, pt) {
            throw pt
          }(0, new Error(`Unrecognized command ${pt}`))
      }
    }
    mh({
      frame_id: Ep(),
      platform: Dh(tL).optional().nullable()
    }), mh({
      v: Yh(1),
      encoding: Yh("json").optional(),
      client_id: Ep(),
      frame_id: Ep()
    });
    const HR = mh({
        code: Sp(),
        message: Ep().optional()
      }),
      VR = mh({
        evt: Ep().nullable(),
        nonce: Ep().nullable(),
        data: Uh().nullable(),
        cmd: Ep()
      }).passthrough();

    function cR(tt) {
      const pt = VR.parse(tt);
      return null != pt.evt ? pt.evt === fR ? qR.parse(pt) : function(tt) {
        const pt = tt.evt;
        if (!(pt in KR)) throw new Error(`Unrecognized event type ${tt.evt}`);
        return QR[pt].payload.parse(tt)
      }(IR.parse(pt)) : function(tt) {
        return Object.assign(Object.assign({}, tt), {
          data: xR(tt)
        })
      }(wR.passthrough().parse(pt))
    }

    function zR(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const Rt = XL.extend({
        cmd: Yh(pt),
        data: ht
      });
      return async ht => {
        const At = await tt({
          cmd: pt,
          args: ht,
          transfer: Lt(ht)
        });
        return Rt.parse(At).data
      }
    }

    function aR(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const ht = CL[tt].response,
        Lt = XL.extend({
          cmd: Yh(tt),
          data: ht
        });
      return ht => async Rt => {
        const At = await ht({
          cmd: tt,
          args: Rt,
          transfer: pt(Rt)
        });
        return Lt.parse(At).data
      }
    }
    const ER = tt => zR(tt, lL.AUTHORIZE, BR),
      SR = tt => zR(tt, lL.CAPTURE_LOG, YR),
      JR = tt => zR(tt, lL.ENCOURAGE_HW_ACCELERATION, vR),
      tA = tt => zR(tt, lL.GET_CHANNEL, CR),
      pA = tt => zR(tt, lL.GET_ENTITLEMENTS_EMBEDDED, PR),
      hA = tt => zR(tt, lL.GET_SKUS_EMBEDDED, uR),
      LA = tt => zR(tt, lL.GET_CHANNEL_PERMISSIONS, ZR),
      RA = tt => zR(tt, lL.GET_PLATFORM_BEHAVIORS, NR),
      AA = tt => zR(tt, lL.OPEN_EXTERNAL_LINK, yR),
      bA = tt => zR(tt, lL.OPEN_INVITE_DIALOG, YR);
    vL.BO({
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
      type: vL.shape.type.optional(),
      instance: vL.shape.instance.optional()
    }).nullable();
    const UA = tt => zR(tt, lL.SET_ACTIVITY, WR),
      GA = tt => zR(tt, lL.SET_CONFIG, FR);
    const eA = tt => ({
        lock_state: tt.lock_state,
        picture_in_picture_lock_state: tt.picture_in_picture_lock_state
      }),
      kA = tt => function(tt) {
        let {
          sendCommand: pt,
          cmd: ht,
          response: Lt,
          fallbackTransform: Rt,
          transferTransform: At = () => {}
        } = tt;
        const bt = XL.extend({
          cmd: Yh(ht),
          data: Lt
        });
        return async tt => {
          try {
            const Lt = await pt({
              cmd: ht,
              args: tt,
              transfer: At(tt)
            });
            return bt.parse(Lt).data
          } catch (Lt) {
            if (Lt.code === Sh.INVALID_PAYLOAD) {
              const Lt = Rt(tt),
                Ut = await pt({
                  cmd: ht,
                  args: Lt,
                  transfer: At(Lt)
                });
              return bt.parse(Ut).data
            }
            throw Lt
          }
        }
      }({
        sendCommand: tt,
        cmd: lL.SET_ORIENTATION_LOCK_STATE,
        response: YR,
        fallbackTransform: eA
      }),
      mA = tt => zR(tt, lL.START_PURCHASE, gR),
      TA = tt => zR(tt, lL.USER_SETTINGS_GET_LOCALE, nR),
      OA = aR(BL.AUTHENTICATE),
      rA = aR(BL.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      fA = aR(BL.GET_QUEST),
      KA = aR(BL.GET_QUEST_ENROLLMENT_STATUS),
      iA = aR(BL.GET_RELATIONSHIPS),
      qA = aR(BL.GET_USER),
      oA = aR(BL.INITIATE_IMAGE_UPLOAD),
      IA = aR(BL.INVITE_USER_EMBEDDED),
      QA = aR(BL.OPEN_SHARE_MOMENT_DIALOG),
      YA = aR(BL.QUEST_START_TIMER),
      BA = aR(BL.REQUEST_PROXY_TICKET_REFRESH),
      DA = aR(BL.SHARE_INTERACTION),
      MA = aR(BL.SHARE_LINK);
    class CA extends Error {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(pt), this.code = tt, this.message = pt, this.name = "Discord SDK Error"
      }
    }
    const jA = ["log", "warn", "debug", "info", "error"];
    var lA = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let XA;
    const sA = new Uint8Array(16);
    const dA = [];
    for (let Ib = 0; Ib < 256; ++Ib) dA.push((Ib + 256).toString(16).slice(1));

    function WA(tt, pt, ht) {
      if (lA.randomUUID && !pt && !tt) return lA.randomUUID();
      const Lt = (tt = tt || {}).random ?? tt.rng?.() ?? function() {
        if (!XA) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          XA = crypto.getRandomValues.bind(crypto)
        }
        return XA(sA)
      }();
      if (Lt.length < 16) throw new Error("Random bytes length must be >= 16");
      return Lt[6] = 15 & Lt[6] | 64, Lt[8] = 63 & Lt[8] | 128,
        function(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (dA[tt[pt + 0]] + dA[tt[pt + 1]] + dA[tt[pt + 2]] + dA[tt[pt + 3]] + "-" + dA[tt[pt + 4]] + dA[tt[pt + 5]] + "-" + dA[tt[pt + 6]] + dA[tt[pt + 7]] + "-" + dA[tt[pt + 8]] + dA[tt[pt + 9]] + "-" + dA[tt[pt + 10]] + dA[tt[pt + 11]] + dA[tt[pt + 12]] + dA[tt[pt + 13]] + dA[tt[pt + 14]] + dA[tt[pt + 15]]).toLowerCase()
        }(Lt)
    }
    var uA;
    ! function(tt) {
      tt[tt.HANDSHAKE = 0] = "HANDSHAKE", tt[tt.FRAME = 1] = "FRAME", tt[tt.CLOSE = 2] = "CLOSE", tt[tt.HELLO = 3] = "HELLO"
    }(uA || (uA = {}));
    const PA = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class gA {
      getTransfer(tt) {
        var pt;
        switch (tt.cmd) {
          case lL.SUBSCRIBE:
          case lL.UNSUBSCRIBE:
            return;
          default:
            return null !== (pt = tt.transfer) && void 0 !== pt ? pt : void 0
        }
      }
      constructor(tt, pt) {
        var ht;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new mt, this.pendingCommands = new Map, this.sendCommand = tt => {
            var pt;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const ht = WA();
            null === (pt = this.source) || void 0 === pt || pt.postMessage([uA.FRAME, Object.assign(Object.assign({}, tt), {
              nonce: ht
            })], this.sourceOrigin, this.getTransfer(tt));
            return new Promise(((tt, pt) => {
              this.pendingCommands.set(ht, {
                resolve: tt,
                reject: pt
              })
            }))
          }, this.commands = (ht = this.sendCommand, {
            authorize: ER(ht),
            captureLog: SR(ht),
            encourageHardwareAcceleration: JR(ht),
            getChannel: tA(ht),
            getChannelPermissions: LA(ht),
            getEntitlements: pA(ht),
            getPlatformBehaviors: RA(ht),
            getSkus: hA(ht),
            openExternalLink: AA(ht),
            openInviteDialog: bA(ht),
            setActivity: UA(ht),
            setConfig: GA(ht),
            setOrientationLockState: kA(ht),
            startPurchase: mA(ht),
            userSettingsGetLocale: TA(ht),
            getInstanceConnectedParticipants: rA(ht),
            authenticate: OA(ht),
            getActivityInstanceConnectedParticipants: rA(ht),
            getQuest: fA(ht),
            getQuestEnrollmentStatus: KA(ht),
            getRelationships: iA(ht),
            getUser: qA(ht),
            initiateImageUpload: oA(ht),
            inviteUserEmbedded: IA(ht),
            openShareMomentDialog: QA(ht),
            questStartTimer: YA(ht),
            requestProxyTicketRefresh: BA(ht),
            shareInteraction: DA(ht),
            shareLink: MA(ht)
          }), this.handleMessage = tt => {
            if (!PA.has(tt.origin)) return;
            const pt = tt.data;
            if (!Array.isArray(pt)) return;
            const [ht, Lt] = pt;
            switch (ht) {
              case uA.HELLO:
                return;
              case uA.CLOSE:
                return this.handleClose(Lt);
              case uA.HANDSHAKE:
                return this.handleHandshake();
              case uA.FRAME:
                return this.handleFrame(Lt);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = tt, this.configuration = null !== pt && void 0 !== pt ? pt : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = tL.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const Lt = new URLSearchParams(this._getSearch()),
          Rt = Lt.get("frame_id");
        if (!Rt) throw new Error("frame_id query param is not defined");
        this.frameId = Rt;
        const At = Lt.get("instance_id");
        if (!At) throw new Error("instance_id query param is not defined");
        this.instanceId = At;
        const bt = Lt.get("platform");
        if (!bt) throw new Error("platform query param is not defined");
        if (bt !== tL.DESKTOP && bt !== tL.MOBILE) throw new Error(`Invalid query param "platform" of "${bt}". Valid values are "${tL.DESKTOP}" or "${tL.MOBILE}"`);
        this.platform = bt, this.customId = Lt.get("custom_id"), this.referrerId = Lt.get("referrer_id"), this.guildId = Lt.get("guild_id"), this.channelId = Lt.get("channel_id"), this.locationId = Lt.get("location_id"), this.mobileAppVersion = Lt.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var tt;
          return [null !== (tt = window.parent.opener) && void 0 !== tt ? tt : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(tt, pt) {
        var ht;
        window.removeEventListener("message", this.handleMessage);
        const Lt = WA();
        null === (ht = this.source) || void 0 === ht || ht.postMessage([uA.CLOSE, {
          code: tt,
          message: pt,
          nonce: Lt
        }], this.sourceOrigin)
      }
      async subscribe(tt, pt) {
        for (var ht = arguments.length, Lt = new Array(ht > 2 ? ht - 2 : 0), Rt = 2; Rt < ht; Rt++) Lt[Rt - 2] = arguments[Rt];
        const [At] = Lt, bt = this.eventBus.listenerCount(tt), Ut = this.eventBus.on(tt, pt);
        return Object.values(KR).includes(tt) && tt !== KR.READY && 0 === bt && await this.sendCommand({
          cmd: lL.SUBSCRIBE,
          args: At,
          evt: tt
        }), Ut
      }
      async unsubscribe(tt, pt) {
        for (var ht = arguments.length, Lt = new Array(ht > 2 ? ht - 2 : 0), Rt = 2; Rt < ht; Rt++) Lt[Rt - 2] = arguments[Rt];
        const [At] = Lt;
        return tt !== KR.READY && 1 === this.eventBus.listenerCount(tt) && await this.sendCommand({
          cmd: lL.UNSUBSCRIBE,
          evt: tt,
          args: At
        }), this.eventBus.off(tt, pt)
      }
      async ready() {
        this.isReady || await new Promise((tt => {
          this.eventBus.once(KR.READY, tt)
        }))
      }
      parseMajorMobileVersion() {
        if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
          return parseInt(this.mobileAppVersion.split(".")[0])
        } catch (tt) {
          return -1
        }
        return -1
      }
      handshake() {
        var tt;
        const pt = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          ht = this.parseMajorMobileVersion();
        (this.platform === tL.DESKTOP || ht >= 250) && (pt.sdk_version = this.sdkVersion), null === (tt = this.source) || void 0 === tt || tt.postMessage([uA.HANDSHAKE, pt], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(KR.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const tt = (tt, pt) => {
          this.commands.captureLog({
            level: tt,
            message: pt
          })
        };
        jA.forEach((pt => {
          ! function(tt, pt, ht) {
            const Lt = tt[pt],
              Rt = tt;
            Lt && (tt[pt] = function() {
              const tt = [].slice.call(arguments),
                At = "" + tt.join(" ");
              ht(pt, At), Lt.apply(Rt, tt)
            })
          }(console, pt, tt)
        }))
      }
      handleClose(tt) {
        HR.parse(tt)
      }
      handleHandshake() {}
      handleFrame(tt) {
        var pt, ht;
        let Lt;
        try {
          Lt = cR(tt)
        } catch (Rt) {
          return console.error("Failed to parse", tt), void console.error(Rt)
        }
        if ("DISPATCH" === Lt.cmd) this.eventBus.emit(Lt.evt, Lt.data);
        else {
          if (Lt.evt === fR) {
            if (null != Lt.nonce) return null === (pt = this.pendingCommands.get(Lt.nonce)) || void 0 === pt || pt.reject(Lt.data), void this.pendingCommands.delete(Lt.nonce);
            this.eventBus.emit("error", new CA(Lt.data.code, Lt.data.message))
          }
          if (null == Lt.nonce) return void console.error("Missing nonce", tt);
          null === (ht = this.pendingCommands.get(Lt.nonce)) || void 0 === ht || ht.resolve(Lt), this.pendingCommands.delete(Lt.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var FA, nA = 1e9,
      vA = !0,
      ZA = "[DecimalError] ",
      yA = ZA + "Invalid argument: ",
      NA = ZA + "Exponent out of range: ",
      wA = Math.floor,
      xA = Math.pow,
      HA = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      VA = 1e7,
      cA = 9007199254740991,
      zA = wA(1286742750677284.5),
      aA = {};

    function EA(tt, pt) {
      var ht, Lt, Rt, At, bt, Ut, Gt, et, kt = tt.constructor,
        mt = kt.precision;
      if (!tt.s || !pt.s) return pt.s || (pt = new kt(tt)), vA ? Ub(pt, mt) : pt;
      if (Gt = tt.d, et = pt.d, bt = tt.e, Rt = pt.e, Gt = Gt.slice(), At = bt - Rt) {
        for (At < 0 ? (Lt = Gt, At = -At, Ut = et.length) : (Lt = et, Rt = bt, Ut = Gt.length), At > (Ut = (bt = Math.ceil(mt / 7)) > Ut ? bt + 1 : Ut + 1) && (At = Ut, Lt.length = 1), Lt.reverse(); At--;) Lt.push(0);
        Lt.reverse()
      }
      for ((Ut = Gt.length) - (At = et.length) < 0 && (At = Ut, Lt = et, et = Gt, Gt = Lt), ht = 0; At;) ht = (Gt[--At] = Gt[At] + et[At] + ht) / VA | 0, Gt[At] %= VA;
      for (ht && (Gt.unshift(ht), ++Rt), Ut = Gt.length; 0 == Gt[--Ut];) Gt.pop();
      return pt.d = Gt, pt.e = Rt, vA ? Ub(pt, mt) : pt
    }

    function SA(tt, pt, ht) {
      if (tt !== ~~tt || tt < pt || tt > ht) throw Error(yA + tt)
    }

    function JA(tt) {
      var pt, ht, Lt, Rt = tt.length - 1,
        At = "",
        bt = tt[0];
      if (Rt > 0) {
        for (At += bt, pt = 1; pt < Rt; pt++)(ht = 7 - (Lt = tt[pt] + "").length) && (At += Rb(ht)), At += Lt;
        (ht = 7 - (Lt = (bt = tt[pt]) + "").length) && (At += Rb(ht))
      } else if (0 === bt) return "0";
      for (; bt % 10 === 0;) bt /= 10;
      return At + bt
    }
    aA.absoluteValue = aA.abs = function() {
      var tt = new this.constructor(this);
      return tt.s && (tt.s = 1), tt
    }, aA.comparedTo = aA.cmp = function(tt) {
      var pt, ht, Lt, Rt, At = this;
      if (tt = new At.constructor(tt), At.s !== tt.s) return At.s || -tt.s;
      if (At.e !== tt.e) return At.e > tt.e ^ At.s < 0 ? 1 : -1;
      for (pt = 0, ht = (Lt = At.d.length) < (Rt = tt.d.length) ? Lt : Rt; pt < ht; ++pt)
        if (At.d[pt] !== tt.d[pt]) return At.d[pt] > tt.d[pt] ^ At.s < 0 ? 1 : -1;
      return Lt === Rt ? 0 : Lt > Rt ^ At.s < 0 ? 1 : -1
    }, aA.decimalPlaces = aA.dp = function() {
      var tt = this,
        pt = tt.d.length - 1,
        ht = 7 * (pt - tt.e);
      if (pt = tt.d[pt])
        for (; pt % 10 == 0; pt /= 10) ht--;
      return ht < 0 ? 0 : ht
    }, aA.dividedBy = aA.div = function(tt) {
      return tb(this, new this.constructor(tt))
    }, aA.dividedToIntegerBy = aA.idiv = function(tt) {
      var pt = this.constructor;
      return Ub(tb(this, new pt(tt), 0, 1), pt.precision)
    }, aA.equals = aA.eq = function(tt) {
      return !this.cmp(tt)
    }, aA.exponent = function() {
      return hb(this)
    }, aA.greaterThan = aA.gt = function(tt) {
      return this.cmp(tt) > 0
    }, aA.greaterThanOrEqualTo = aA.gte = function(tt) {
      return this.cmp(tt) >= 0
    }, aA.isInteger = aA.isint = function() {
      return this.e > this.d.length - 2
    }, aA.isNegative = aA.isneg = function() {
      return this.s < 0
    }, aA.isPositive = aA.ispos = function() {
      return this.s > 0
    }, aA.isZero = function() {
      return 0 === this.s
    }, aA.lessThan = aA.lt = function(tt) {
      return this.cmp(tt) < 0
    }, aA.lessThanOrEqualTo = aA.lte = function(tt) {
      return this.cmp(tt) < 1
    }, aA.logarithm = aA.log = function(tt) {
      var pt, ht = this,
        Lt = ht.constructor,
        Rt = Lt.precision,
        At = Rt + 5;
      if (void 0 === tt) tt = new Lt(10);
      else if ((tt = new Lt(tt)).s < 1 || tt.eq(FA)) throw Error(ZA + "NaN");
      if (ht.s < 1) throw Error(ZA + (ht.s ? "NaN" : "-Infinity"));
      return ht.eq(FA) ? new Lt(0) : (vA = !1, pt = tb(Ab(ht, At), Ab(tt, At), At), vA = !0, Ub(pt, Rt))
    }, aA.minus = aA.sub = function(tt) {
      var pt = this;
      return tt = new pt.constructor(tt), pt.s == tt.s ? Gb(pt, tt) : EA(pt, (tt.s = -tt.s, tt))
    }, aA.modulo = aA.mod = function(tt) {
      var pt, ht = this,
        Lt = ht.constructor,
        Rt = Lt.precision;
      if (!(tt = new Lt(tt)).s) throw Error(ZA + "NaN");
      return ht.s ? (vA = !1, pt = tb(ht, tt, 0, 1).times(tt), vA = !0, ht.minus(pt)) : Ub(new Lt(ht), Rt)
    }, aA.naturalExponential = aA.exp = function() {
      return pb(this)
    }, aA.naturalLogarithm = aA.ln = function() {
      return Ab(this)
    }, aA.negated = aA.neg = function() {
      var tt = new this.constructor(this);
      return tt.s = -tt.s || 0, tt
    }, aA.plus = aA.add = function(tt) {
      var pt = this;
      return tt = new pt.constructor(tt), pt.s == tt.s ? EA(pt, tt) : Gb(pt, (tt.s = -tt.s, tt))
    }, aA.precision = aA.sd = function(tt) {
      var pt, ht, Lt, Rt = this;
      if (void 0 !== tt && tt !== !!tt && 1 !== tt && 0 !== tt) throw Error(yA + tt);
      if (pt = hb(Rt) + 1, ht = 7 * (Lt = Rt.d.length - 1) + 1, Lt = Rt.d[Lt]) {
        for (; Lt % 10 == 0; Lt /= 10) ht--;
        for (Lt = Rt.d[0]; Lt >= 10; Lt /= 10) ht++
      }
      return tt && pt > ht ? pt : ht
    }, aA.squareRoot = aA.sqrt = function() {
      var tt, pt, ht, Lt, Rt, At, bt, Ut = this,
        Gt = Ut.constructor;
      if (Ut.s < 1) {
        if (!Ut.s) return new Gt(0);
        throw Error(ZA + "NaN")
      }
      for (tt = hb(Ut), vA = !1, 0 == (Rt = Math.sqrt(+Ut)) || Rt == 1 / 0 ? (((pt = JA(Ut.d)).length + tt) % 2 == 0 && (pt += "0"), Rt = Math.sqrt(pt), tt = wA((tt + 1) / 2) - (tt < 0 || tt % 2), Lt = new Gt(pt = Rt == 1 / 0 ? "5e" + tt : (pt = Rt.toExponential()).slice(0, pt.indexOf("e") + 1) + tt)) : Lt = new Gt(Rt.toString()), Rt = bt = (ht = Gt.precision) + 3;;)
        if (Lt = (At = Lt).plus(tb(Ut, At, bt + 2)).times(.5), JA(At.d).slice(0, bt) === (pt = JA(Lt.d)).slice(0, bt)) {
          if (pt = pt.slice(bt - 3, bt + 1), Rt == bt && "4999" == pt) {
            if (Ub(At, ht + 1, 0), At.times(At).eq(Ut)) {
              Lt = At;
              break
            }
          } else if ("9999" != pt) break;
          bt += 4
        } return vA = !0, Ub(Lt, ht)
    }, aA.times = aA.mul = function(tt) {
      var pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt = this,
        mt = kt.constructor,
        Tt = kt.d,
        Ot = (tt = new mt(tt)).d;
      if (!kt.s || !tt.s) return new mt(0);
      for (tt.s *= kt.s, ht = kt.e + tt.e, (Gt = Tt.length) < (et = Ot.length) && (At = Tt, Tt = Ot, Ot = At, bt = Gt, Gt = et, et = bt), At = [], Lt = bt = Gt + et; Lt--;) At.push(0);
      for (Lt = et; --Lt >= 0;) {
        for (pt = 0, Rt = Gt + Lt; Rt > Lt;) Ut = At[Rt] + Ot[Lt] * Tt[Rt - Lt - 1] + pt, At[Rt--] = Ut % VA | 0, pt = Ut / VA | 0;
        At[Rt] = (At[Rt] + pt) % VA | 0
      }
      for (; !At[--bt];) At.pop();
      return pt ? ++ht : At.shift(), tt.d = At, tt.e = ht, vA ? Ub(tt, mt.precision) : tt
    }, aA.toDecimalPlaces = aA.todp = function(tt, pt) {
      var ht = this,
        Lt = ht.constructor;
      return ht = new Lt(ht), void 0 === tt ? ht : (SA(tt, 0, nA), void 0 === pt ? pt = Lt.rounding : SA(pt, 0, 8), Ub(ht, tt + hb(ht) + 1, pt))
    }, aA.toExponential = function(tt, pt) {
      var ht, Lt = this,
        Rt = Lt.constructor;
      return void 0 === tt ? ht = eb(Lt, !0) : (SA(tt, 0, nA), void 0 === pt ? pt = Rt.rounding : SA(pt, 0, 8), ht = eb(Lt = Ub(new Rt(Lt), tt + 1, pt), !0, tt + 1)), ht
    }, aA.toFixed = function(tt, pt) {
      var ht, Lt, Rt = this,
        At = Rt.constructor;
      return void 0 === tt ? eb(Rt) : (SA(tt, 0, nA), void 0 === pt ? pt = At.rounding : SA(pt, 0, 8), ht = eb((Lt = Ub(new At(Rt), tt + hb(Rt) + 1, pt)).abs(), !1, tt + hb(Lt) + 1), Rt.isneg() && !Rt.isZero() ? "-" + ht : ht)
    }, aA.toInteger = aA.toint = function() {
      var tt = this,
        pt = tt.constructor;
      return Ub(new pt(tt), hb(tt) + 1, pt.rounding)
    }, aA.toNumber = function() {
      return +this
    }, aA.toPower = aA.pow = function(tt) {
      var pt, ht, Lt, Rt, At, bt, Ut = this,
        Gt = Ut.constructor,
        et = +(tt = new Gt(tt));
      if (!tt.s) return new Gt(FA);
      if (!(Ut = new Gt(Ut)).s) {
        if (tt.s < 1) throw Error(ZA + "Infinity");
        return Ut
      }
      if (Ut.eq(FA)) return Ut;
      if (Lt = Gt.precision, tt.eq(FA)) return Ub(Ut, Lt);
      if (bt = (pt = tt.e) >= (ht = tt.d.length - 1), At = Ut.s, bt) {
        if ((ht = et < 0 ? -et : et) <= cA) {
          for (Rt = new Gt(FA), pt = Math.ceil(Lt / 7 + 4), vA = !1; ht % 2 && kb((Rt = Rt.times(Ut)).d, pt), 0 !== (ht = wA(ht / 2));) kb((Ut = Ut.times(Ut)).d, pt);
          return vA = !0, tt.s < 0 ? new Gt(FA).div(Rt) : Ub(Rt, Lt)
        }
      } else if (At < 0) throw Error(ZA + "NaN");
      return At = At < 0 && 1 & tt.d[Math.max(pt, ht)] ? -1 : 1, Ut.s = 1, vA = !1, Rt = tt.times(Ab(Ut, Lt + 12)), vA = !0, (Rt = pb(Rt)).s = At, Rt
    }, aA.toPrecision = function(tt, pt) {
      var ht, Lt, Rt = this,
        At = Rt.constructor;
      return void 0 === tt ? Lt = eb(Rt, (ht = hb(Rt)) <= At.toExpNeg || ht >= At.toExpPos) : (SA(tt, 1, nA), void 0 === pt ? pt = At.rounding : SA(pt, 0, 8), Lt = eb(Rt = Ub(new At(Rt), tt, pt), tt <= (ht = hb(Rt)) || ht <= At.toExpNeg, tt)), Lt
    }, aA.toSignificantDigits = aA.tosd = function(tt, pt) {
      var ht = this.constructor;
      return void 0 === tt ? (tt = ht.precision, pt = ht.rounding) : (SA(tt, 1, nA), void 0 === pt ? pt = ht.rounding : SA(pt, 0, 8)), Ub(new ht(this), tt, pt)
    }, aA.toString = aA.valueOf = aA.val = aA.toJSON = aA[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var tt = this,
        pt = hb(tt),
        ht = tt.constructor;
      return eb(tt, pt <= ht.toExpNeg || pt >= ht.toExpPos)
    };
    var tb = function() {
      function tt(tt, pt) {
        var ht, Lt = 0,
          Rt = tt.length;
        for (tt = tt.slice(); Rt--;) ht = tt[Rt] * pt + Lt, tt[Rt] = ht % VA | 0, Lt = ht / VA | 0;
        return Lt && tt.unshift(Lt), tt
      }

      function pt(tt, pt, ht, Lt) {
        var Rt, At;
        if (ht != Lt) At = ht > Lt ? 1 : -1;
        else
          for (Rt = At = 0; Rt < ht; Rt++)
            if (tt[Rt] != pt[Rt]) {
              At = tt[Rt] > pt[Rt] ? 1 : -1;
              break
            } return At
      }

      function ht(tt, pt, ht) {
        for (var Lt = 0; ht--;) tt[ht] -= Lt, Lt = tt[ht] < pt[ht] ? 1 : 0, tt[ht] = Lt * VA + tt[ht] - pt[ht];
        for (; !tt[0] && tt.length > 1;) tt.shift()
      }
      return function(Lt, Rt, At, bt) {
        var Ut, Gt, et, kt, mt, Tt, Ot, rt, ft, Kt, it, qt, ot, It, Qt, Yt, Bt, Dt, Mt = Lt.constructor,
          Ct = Lt.s == Rt.s ? 1 : -1,
          jt = Lt.d,
          lt = Rt.d;
        if (!Lt.s) return new Mt(Lt);
        if (!Rt.s) throw Error(ZA + "Division by zero");
        for (Gt = Lt.e - Rt.e, Bt = lt.length, Qt = jt.length, rt = (Ot = new Mt(Ct)).d = [], et = 0; lt[et] == (jt[et] || 0);) ++et;
        if (lt[et] > (jt[et] || 0) && --Gt, (qt = null == At ? At = Mt.precision : bt ? At + (hb(Lt) - hb(Rt)) + 1 : At) < 0) return new Mt(0);
        if (qt = qt / 7 + 2 | 0, et = 0, 1 == Bt)
          for (kt = 0, lt = lt[0], qt++;
            (et < Qt || kt) && qt--; et++) ot = kt * VA + (jt[et] || 0), rt[et] = ot / lt | 0, kt = ot % lt | 0;
        else {
          for ((kt = VA / (lt[0] + 1) | 0) > 1 && (lt = tt(lt, kt), jt = tt(jt, kt), Bt = lt.length, Qt = jt.length), It = Bt, Kt = (ft = jt.slice(0, Bt)).length; Kt < Bt;) ft[Kt++] = 0;
          (Dt = lt.slice()).unshift(0), Yt = lt[0], lt[1] >= VA / 2 && ++Yt;
          do {
            kt = 0, (Ut = pt(lt, ft, Bt, Kt)) < 0 ? (it = ft[0], Bt != Kt && (it = it * VA + (ft[1] || 0)), (kt = it / Yt | 0) > 1 ? (kt >= VA && (kt = VA - 1), 1 == (Ut = pt(mt = tt(lt, kt), ft, Tt = mt.length, Kt = ft.length)) && (kt--, ht(mt, Bt < Tt ? Dt : lt, Tt))) : (0 == kt && (Ut = kt = 1), mt = lt.slice()), (Tt = mt.length) < Kt && mt.unshift(0), ht(ft, mt, Kt), -1 == Ut && (Ut = pt(lt, ft, Bt, Kt = ft.length)) < 1 && (kt++, ht(ft, Bt < Kt ? Dt : lt, Kt)), Kt = ft.length) : 0 === Ut && (kt++, ft = [0]), rt[et++] = kt, Ut && ft[0] ? ft[Kt++] = jt[It] || 0 : (ft = [jt[It]], Kt = 1)
          } while ((It++ < Qt || void 0 !== ft[0]) && qt--)
        }
        return rt[0] || rt.shift(), Ot.e = Gt, Ub(Ot, bt ? At + hb(Ot) + 1 : At)
      }
    }();

    function pb(tt, pt) {
      var ht, Lt, Rt, At, bt, Ut = 0,
        Gt = 0,
        et = tt.constructor,
        kt = et.precision;
      if (hb(tt) > 16) throw Error(NA + hb(tt));
      if (!tt.s) return new et(FA);
      for (null == pt ? (vA = !1, bt = kt) : bt = pt, At = new et(.03125); tt.abs().gte(.1);) tt = tt.times(At), Gt += 5;
      for (bt += Math.log(xA(2, Gt)) / Math.LN10 * 2 + 5 | 0, ht = Lt = Rt = new et(FA), et.precision = bt;;) {
        if (Lt = Ub(Lt.times(tt), bt), ht = ht.times(++Ut), JA((At = Rt.plus(tb(Lt, ht, bt))).d).slice(0, bt) === JA(Rt.d).slice(0, bt)) {
          for (; Gt--;) Rt = Ub(Rt.times(Rt), bt);
          return et.precision = kt, null == pt ? (vA = !0, Ub(Rt, kt)) : Rt
        }
        Rt = At
      }
    }

    function hb(tt) {
      for (var pt = 7 * tt.e, ht = tt.d[0]; ht >= 10; ht /= 10) pt++;
      return pt
    }

    function Lb(tt, pt, ht) {
      if (pt > tt.LN10.sd()) throw vA = !0, ht && (tt.precision = ht), Error(ZA + "LN10 precision limit exceeded");
      return Ub(new tt(tt.LN10), pt)
    }

    function Rb(tt) {
      for (var pt = ""; tt--;) pt += "0";
      return pt
    }

    function Ab(tt, pt) {
      var ht, Lt, Rt, At, bt, Ut, Gt, et, kt, mt = 1,
        Tt = tt,
        Ot = Tt.d,
        rt = Tt.constructor,
        ft = rt.precision;
      if (Tt.s < 1) throw Error(ZA + (Tt.s ? "NaN" : "-Infinity"));
      if (Tt.eq(FA)) return new rt(0);
      if (null == pt ? (vA = !1, et = ft) : et = pt, Tt.eq(10)) return null == pt && (vA = !0), Lb(rt, et);
      if (et += 10, rt.precision = et, Lt = (ht = JA(Ot)).charAt(0), At = hb(Tt), !(Math.abs(At) < 15e14)) return Gt = Lb(rt, et + 2, ft).times(At + ""), Tt = Ab(new rt(Lt + "." + ht.slice(1)), et - 10).plus(Gt), rt.precision = ft, null == pt ? (vA = !0, Ub(Tt, ft)) : Tt;
      for (; Lt < 7 && 1 != Lt || 1 == Lt && ht.charAt(1) > 3;) Lt = (ht = JA((Tt = Tt.times(tt)).d)).charAt(0), mt++;
      for (At = hb(Tt), Lt > 1 ? (Tt = new rt("0." + ht), At++) : Tt = new rt(Lt + "." + ht.slice(1)), Ut = bt = Tt = tb(Tt.minus(FA), Tt.plus(FA), et), kt = Ub(Tt.times(Tt), et), Rt = 3;;) {
        if (bt = Ub(bt.times(kt), et), JA((Gt = Ut.plus(tb(bt, new rt(Rt), et))).d).slice(0, et) === JA(Ut.d).slice(0, et)) return Ut = Ut.times(2), 0 !== At && (Ut = Ut.plus(Lb(rt, et + 2, ft).times(At + ""))), Ut = tb(Ut, new rt(mt), et), rt.precision = ft, null == pt ? (vA = !0, Ub(Ut, ft)) : Ut;
        Ut = Gt, Rt += 2
      }
    }

    function bb(tt, pt) {
      var ht, Lt, Rt;
      for ((ht = pt.indexOf(".")) > -1 && (pt = pt.replace(".", "")), (Lt = pt.search(/e/i)) > 0 ? (ht < 0 && (ht = Lt), ht += +pt.slice(Lt + 1), pt = pt.substring(0, Lt)) : ht < 0 && (ht = pt.length), Lt = 0; 48 === pt.charCodeAt(Lt);) ++Lt;
      for (Rt = pt.length; 48 === pt.charCodeAt(Rt - 1);) --Rt;
      if (pt = pt.slice(Lt, Rt)) {
        if (Rt -= Lt, ht = ht - Lt - 1, tt.e = wA(ht / 7), tt.d = [], Lt = (ht + 1) % 7, ht < 0 && (Lt += 7), Lt < Rt) {
          for (Lt && tt.d.push(+pt.slice(0, Lt)), Rt -= 7; Lt < Rt;) tt.d.push(+pt.slice(Lt, Lt += 7));
          Lt = 7 - (pt = pt.slice(Lt)).length
        } else Lt -= Rt;
        for (; Lt--;) pt += "0";
        if (tt.d.push(+pt), vA && (tt.e > zA || tt.e < -zA)) throw Error(NA + ht)
      } else tt.s = 0, tt.e = 0, tt.d = [0];
      return tt
    }

    function Ub(tt, pt, ht) {
      var Lt, Rt, At, bt, Ut, Gt, et, kt, mt = tt.d;
      for (bt = 1, At = mt[0]; At >= 10; At /= 10) bt++;
      if ((Lt = pt - bt) < 0) Lt += 7, Rt = pt, et = mt[kt = 0];
      else {
        if ((kt = Math.ceil((Lt + 1) / 7)) >= (At = mt.length)) return tt;
        for (et = At = mt[kt], bt = 1; At >= 10; At /= 10) bt++;
        Rt = (Lt %= 7) - 7 + bt
      }
      if (void 0 !== ht && (Ut = et / (At = xA(10, bt - Rt - 1)) % 10 | 0, Gt = pt < 0 || void 0 !== mt[kt + 1] || et % At, Gt = ht < 4 ? (Ut || Gt) && (0 == ht || ht == (tt.s < 0 ? 3 : 2)) : Ut > 5 || 5 == Ut && (4 == ht || Gt || 6 == ht && (Lt > 0 ? Rt > 0 ? et / xA(10, bt - Rt) : 0 : mt[kt - 1]) % 10 & 1 || ht == (tt.s < 0 ? 8 : 7))), pt < 1 || !mt[0]) return Gt ? (At = hb(tt), mt.length = 1, pt = pt - At - 1, mt[0] = xA(10, (7 - pt % 7) % 7), tt.e = wA(-pt / 7) || 0) : (mt.length = 1, mt[0] = tt.e = tt.s = 0), tt;
      if (0 == Lt ? (mt.length = kt, At = 1, kt--) : (mt.length = kt + 1, At = xA(10, 7 - Lt), mt[kt] = Rt > 0 ? (et / xA(10, bt - Rt) % xA(10, Rt) | 0) * At : 0), Gt)
        for (;;) {
          if (0 == kt) {
            (mt[0] += At) == VA && (mt[0] = 1, ++tt.e);
            break
          }
          if (mt[kt] += At, mt[kt] != VA) break;
          mt[kt--] = 0, At = 1
        }
      for (Lt = mt.length; 0 === mt[--Lt];) mt.pop();
      if (vA && (tt.e > zA || tt.e < -zA)) throw Error(NA + hb(tt));
      return tt
    }

    function Gb(tt, pt) {
      var ht, Lt, Rt, At, bt, Ut, Gt, et, kt, mt, Tt = tt.constructor,
        Ot = Tt.precision;
      if (!tt.s || !pt.s) return pt.s ? pt.s = -pt.s : pt = new Tt(tt), vA ? Ub(pt, Ot) : pt;
      if (Gt = tt.d, mt = pt.d, Lt = pt.e, et = tt.e, Gt = Gt.slice(), bt = et - Lt) {
        for ((kt = bt < 0) ? (ht = Gt, bt = -bt, Ut = mt.length) : (ht = mt, Lt = et, Ut = Gt.length), bt > (Rt = Math.max(Math.ceil(Ot / 7), Ut) + 2) && (bt = Rt, ht.length = 1), ht.reverse(), Rt = bt; Rt--;) ht.push(0);
        ht.reverse()
      } else {
        for ((kt = (Rt = Gt.length) < (Ut = mt.length)) && (Ut = Rt), Rt = 0; Rt < Ut; Rt++)
          if (Gt[Rt] != mt[Rt]) {
            kt = Gt[Rt] < mt[Rt];
            break
          } bt = 0
      }
      for (kt && (ht = Gt, Gt = mt, mt = ht, pt.s = -pt.s), Ut = Gt.length, Rt = mt.length - Ut; Rt > 0; --Rt) Gt[Ut++] = 0;
      for (Rt = mt.length; Rt > bt;) {
        if (Gt[--Rt] < mt[Rt]) {
          for (At = Rt; At && 0 === Gt[--At];) Gt[At] = VA - 1;
          --Gt[At], Gt[Rt] += VA
        }
        Gt[Rt] -= mt[Rt]
      }
      for (; 0 === Gt[--Ut];) Gt.pop();
      for (; 0 === Gt[0]; Gt.shift()) --Lt;
      return Gt[0] ? (pt.d = Gt, pt.e = Lt, vA ? Ub(pt, Ot) : pt) : new Tt(0)
    }

    function eb(tt, pt, ht) {
      var Lt, Rt = hb(tt),
        At = JA(tt.d),
        bt = At.length;
      return pt ? (ht && (Lt = ht - bt) > 0 ? At = At.charAt(0) + "." + At.slice(1) + Rb(Lt) : bt > 1 && (At = At.charAt(0) + "." + At.slice(1)), At = At + (Rt < 0 ? "e" : "e+") + Rt) : Rt < 0 ? (At = "0." + Rb(-Rt - 1) + At, ht && (Lt = ht - bt) > 0 && (At += Rb(Lt))) : Rt >= bt ? (At += Rb(Rt + 1 - bt), ht && (Lt = ht - Rt - 1) > 0 && (At = At + "." + Rb(Lt))) : ((Lt = Rt + 1) < bt && (At = At.slice(0, Lt) + "." + At.slice(Lt)), ht && (Lt = ht - bt) > 0 && (Rt + 1 === bt && (At += "."), At += Rb(Lt))), tt.s < 0 ? "-" + At : At
    }

    function kb(tt, pt) {
      if (tt.length > pt) return tt.length = pt, !0
    }

    function mb(tt) {
      if (!tt || "object" !== typeof tt) throw Error(ZA + "Object expected");
      var pt, ht, Lt, Rt = ["precision", 1, nA, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (pt = 0; pt < Rt.length; pt += 3)
        if (void 0 !== (Lt = tt[ht = Rt[pt]])) {
          if (!(wA(Lt) === Lt && Lt >= Rt[pt + 1] && Lt <= Rt[pt + 2])) throw Error(yA + ht + ": " + Lt);
          this[ht] = Lt
        } if (void 0 !== (Lt = tt[ht = "LN10"])) {
        if (Lt != Math.LN10) throw Error(yA + ht + ": " + Lt);
        this[ht] = new this(Lt)
      }
      return this
    }
    var Tb = function tt(pt) {
      var ht, Lt, Rt;

      function At(tt) {
        var pt = this;
        if (!(pt instanceof At)) return new At(tt);
        if (pt.constructor = At, tt instanceof At) return pt.s = tt.s, pt.e = tt.e, void(pt.d = (tt = tt.d) ? tt.slice() : tt);
        if ("number" === typeof tt) {
          if (0 * tt !== 0) throw Error(yA + tt);
          if (tt > 0) pt.s = 1;
          else {
            if (!(tt < 0)) return pt.s = 0, pt.e = 0, void(pt.d = [0]);
            tt = -tt, pt.s = -1
          }
          return tt === ~~tt && tt < 1e7 ? (pt.e = 0, void(pt.d = [tt])) : bb(pt, tt.toString())
        }
        if ("string" !== typeof tt) throw Error(yA + tt);
        if (45 === tt.charCodeAt(0) ? (tt = tt.slice(1), pt.s = -1) : pt.s = 1, !HA.test(tt)) throw Error(yA + tt);
        bb(pt, tt)
      }
      if (At.prototype = aA, At.ROUND_UP = 0, At.ROUND_DOWN = 1, At.ROUND_CEIL = 2, At.ROUND_FLOOR = 3, At.ROUND_HALF_UP = 4, At.ROUND_HALF_DOWN = 5, At.ROUND_HALF_EVEN = 6, At.ROUND_HALF_CEIL = 7, At.ROUND_HALF_FLOOR = 8, At.clone = tt, At.config = At.set = mb, void 0 === pt && (pt = {}), pt)
        for (Rt = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], ht = 0; ht < Rt.length;) pt.hasOwnProperty(Lt = Rt[ht++]) || (pt[Lt] = this[Lt]);
      return At.config(pt), At
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    FA = new Tb(1);
    var Ob, rb = Tb;
    ! function(tt) {
      tt.AED = "aed", tt.AFN = "afn", tt.ALL = "all", tt.AMD = "amd", tt.ANG = "ang", tt.AOA = "aoa", tt.ARS = "ars", tt.AUD = "aud", tt.AWG = "awg", tt.AZN = "azn", tt.BAM = "bam", tt.BBD = "bbd", tt.BDT = "bdt", tt.BGN = "bgn", tt.BHD = "bhd", tt.BIF = "bif", tt.BMD = "bmd", tt.BND = "bnd", tt.BOB = "bob", tt.BOV = "bov", tt.BRL = "brl", tt.BSD = "bsd", tt.BTN = "btn", tt.BWP = "bwp", tt.BYN = "byn", tt.BYR = "byr", tt.BZD = "bzd", tt.CAD = "cad", tt.CDF = "cdf", tt.CHE = "che", tt.CHF = "chf", tt.CHW = "chw", tt.CLF = "clf", tt.CLP = "clp", tt.CNY = "cny", tt.COP = "cop", tt.COU = "cou", tt.CRC = "crc", tt.CUC = "cuc", tt.CUP = "cup", tt.CVE = "cve", tt.CZK = "czk", tt.DJF = "djf", tt.DKK = "dkk", tt.DOP = "dop", tt.DZD = "dzd", tt.EGP = "egp", tt.ERN = "ern", tt.ETB = "etb", tt.EUR = "eur", tt.FJD = "fjd", tt.FKP = "fkp", tt.GBP = "gbp", tt.GEL = "gel", tt.GHS = "ghs", tt.GIP = "gip", tt.GMD = "gmd", tt.GNF = "gnf", tt.GTQ = "gtq", tt.GYD = "gyd", tt.HKD = "hkd", tt.HNL = "hnl", tt.HRK = "hrk", tt.HTG = "htg", tt.HUF = "huf", tt.IDR = "idr", tt.ILS = "ils", tt.INR = "inr", tt.IQD = "iqd", tt.IRR = "irr", tt.ISK = "isk", tt.JMD = "jmd", tt.JOD = "jod", tt.JPY = "jpy", tt.KES = "kes", tt.KGS = "kgs", tt.KHR = "khr", tt.KMF = "kmf", tt.KPW = "kpw", tt.KRW = "krw", tt.KWD = "kwd", tt.KYD = "kyd", tt.KZT = "kzt", tt.LAK = "lak", tt.LBP = "lbp", tt.LKR = "lkr", tt.LRD = "lrd", tt.LSL = "lsl", tt.LTL = "ltl", tt.LVL = "lvl", tt.LYD = "lyd", tt.MAD = "mad", tt.MDL = "mdl", tt.MGA = "mga", tt.MKD = "mkd", tt.MMK = "mmk", tt.MNT = "mnt", tt.MOP = "mop", tt.MRO = "mro", tt.MUR = "mur", tt.MVR = "mvr", tt.MWK = "mwk", tt.MXN = "mxn", tt.MXV = "mxv", tt.MYR = "myr", tt.MZN = "mzn", tt.NAD = "nad", tt.NGN = "ngn", tt.NIO = "nio", tt.NOK = "nok", tt.NPR = "npr", tt.NZD = "nzd", tt.OMR = "omr", tt.PAB = "pab", tt.PEN = "pen", tt.PGK = "pgk", tt.PHP = "php", tt.PKR = "pkr", tt.PLN = "pln", tt.PYG = "pyg", tt.QAR = "qar", tt.RON = "ron", tt.RSD = "rsd", tt.RUB = "rub", tt.RWF = "rwf", tt.SAR = "sar", tt.SBD = "sbd", tt.SCR = "scr", tt.SDG = "sdg", tt.SEK = "sek", tt.SGD = "sgd", tt.SHP = "shp", tt.SLL = "sll", tt.SOS = "sos", tt.SRD = "srd", tt.SSP = "ssp", tt.STD = "std", tt.SVC = "svc", tt.SYP = "syp", tt.SZL = "szl", tt.THB = "thb", tt.TJS = "tjs", tt.TMT = "tmt", tt.TND = "tnd", tt.TOP = "top", tt.TRY = "try", tt.TTD = "ttd", tt.TWD = "twd", tt.TZS = "tzs", tt.UAH = "uah", tt.UGX = "ugx", tt.USD = "usd", tt.USN = "usn", tt.USS = "uss", tt.UYI = "uyi", tt.UYU = "uyu", tt.UZS = "uzs", tt.VEF = "vef", tt.VND = "vnd", tt.VUV = "vuv", tt.WST = "wst", tt.XAF = "xaf", tt.XAG = "xag", tt.XAU = "xau", tt.XBA = "xba", tt.XBB = "xbb", tt.XBC = "xbc", tt.XBD = "xbd", tt.XCD = "xcd", tt.XDR = "xdr", tt.XFU = "xfu", tt.XOF = "xof", tt.XPD = "xpd", tt.XPF = "xpf", tt.XPT = "xpt", tt.XSU = "xsu", tt.XTS = "xts", tt.XUA = "xua", tt.YER = "yer", tt.ZAR = "zar", tt.ZMW = "zmw", tt.ZWL = "zwl"
    }(Ob || (Ob = {}));
    const fb = {
      [Ob.AED]: 2,
      [Ob.AFN]: 2,
      [Ob.ALL]: 2,
      [Ob.AMD]: 2,
      [Ob.ANG]: 2,
      [Ob.AOA]: 2,
      [Ob.ARS]: 2,
      [Ob.AUD]: 2,
      [Ob.AWG]: 2,
      [Ob.AZN]: 2,
      [Ob.BAM]: 2,
      [Ob.BBD]: 2,
      [Ob.BDT]: 2,
      [Ob.BGN]: 2,
      [Ob.BHD]: 3,
      [Ob.BIF]: 0,
      [Ob.BMD]: 2,
      [Ob.BND]: 2,
      [Ob.BOB]: 2,
      [Ob.BOV]: 2,
      [Ob.BRL]: 2,
      [Ob.BSD]: 2,
      [Ob.BTN]: 2,
      [Ob.BWP]: 2,
      [Ob.BYR]: 0,
      [Ob.BYN]: 2,
      [Ob.BZD]: 2,
      [Ob.CAD]: 2,
      [Ob.CDF]: 2,
      [Ob.CHE]: 2,
      [Ob.CHF]: 2,
      [Ob.CHW]: 2,
      [Ob.CLF]: 0,
      [Ob.CLP]: 0,
      [Ob.CNY]: 2,
      [Ob.COP]: 2,
      [Ob.COU]: 2,
      [Ob.CRC]: 2,
      [Ob.CUC]: 2,
      [Ob.CUP]: 2,
      [Ob.CVE]: 2,
      [Ob.CZK]: 2,
      [Ob.DJF]: 0,
      [Ob.DKK]: 2,
      [Ob.DOP]: 2,
      [Ob.DZD]: 2,
      [Ob.EGP]: 2,
      [Ob.ERN]: 2,
      [Ob.ETB]: 2,
      [Ob.EUR]: 2,
      [Ob.FJD]: 2,
      [Ob.FKP]: 2,
      [Ob.GBP]: 2,
      [Ob.GEL]: 2,
      [Ob.GHS]: 2,
      [Ob.GIP]: 2,
      [Ob.GMD]: 2,
      [Ob.GNF]: 0,
      [Ob.GTQ]: 2,
      [Ob.GYD]: 2,
      [Ob.HKD]: 2,
      [Ob.HNL]: 2,
      [Ob.HRK]: 2,
      [Ob.HTG]: 2,
      [Ob.HUF]: 2,
      [Ob.IDR]: 2,
      [Ob.ILS]: 2,
      [Ob.INR]: 2,
      [Ob.IQD]: 3,
      [Ob.IRR]: 2,
      [Ob.ISK]: 0,
      [Ob.JMD]: 2,
      [Ob.JOD]: 3,
      [Ob.JPY]: 0,
      [Ob.KES]: 2,
      [Ob.KGS]: 2,
      [Ob.KHR]: 2,
      [Ob.KMF]: 0,
      [Ob.KPW]: 2,
      [Ob.KRW]: 0,
      [Ob.KWD]: 3,
      [Ob.KYD]: 2,
      [Ob.KZT]: 2,
      [Ob.LAK]: 2,
      [Ob.LBP]: 2,
      [Ob.LKR]: 2,
      [Ob.LRD]: 2,
      [Ob.LSL]: 2,
      [Ob.LTL]: 2,
      [Ob.LVL]: 2,
      [Ob.LYD]: 3,
      [Ob.MAD]: 2,
      [Ob.MDL]: 2,
      [Ob.MGA]: 2,
      [Ob.MKD]: 2,
      [Ob.MMK]: 2,
      [Ob.MNT]: 2,
      [Ob.MOP]: 2,
      [Ob.MRO]: 2,
      [Ob.MUR]: 2,
      [Ob.MVR]: 2,
      [Ob.MWK]: 2,
      [Ob.MXN]: 2,
      [Ob.MXV]: 2,
      [Ob.MYR]: 2,
      [Ob.MZN]: 2,
      [Ob.NAD]: 2,
      [Ob.NGN]: 2,
      [Ob.NIO]: 2,
      [Ob.NOK]: 2,
      [Ob.NPR]: 2,
      [Ob.NZD]: 2,
      [Ob.OMR]: 3,
      [Ob.PAB]: 2,
      [Ob.PEN]: 2,
      [Ob.PGK]: 2,
      [Ob.PHP]: 2,
      [Ob.PKR]: 2,
      [Ob.PLN]: 2,
      [Ob.PYG]: 0,
      [Ob.QAR]: 2,
      [Ob.RON]: 2,
      [Ob.RSD]: 2,
      [Ob.RUB]: 2,
      [Ob.RWF]: 0,
      [Ob.SAR]: 2,
      [Ob.SBD]: 2,
      [Ob.SCR]: 2,
      [Ob.SDG]: 2,
      [Ob.SEK]: 2,
      [Ob.SGD]: 2,
      [Ob.SHP]: 2,
      [Ob.SLL]: 2,
      [Ob.SOS]: 2,
      [Ob.SRD]: 2,
      [Ob.SSP]: 2,
      [Ob.STD]: 2,
      [Ob.SVC]: 2,
      [Ob.SYP]: 2,
      [Ob.SZL]: 2,
      [Ob.THB]: 2,
      [Ob.TJS]: 2,
      [Ob.TMT]: 2,
      [Ob.TND]: 3,
      [Ob.TOP]: 2,
      [Ob.TRY]: 2,
      [Ob.TTD]: 2,
      [Ob.TWD]: 2,
      [Ob.TZS]: 2,
      [Ob.UAH]: 2,
      [Ob.UGX]: 0,
      [Ob.USD]: 2,
      [Ob.USN]: 2,
      [Ob.USS]: 2,
      [Ob.UYI]: 0,
      [Ob.UYU]: 2,
      [Ob.UZS]: 2,
      [Ob.VEF]: 2,
      [Ob.VND]: 0,
      [Ob.VUV]: 0,
      [Ob.WST]: 2,
      [Ob.XAF]: 0,
      [Ob.XAG]: 0,
      [Ob.XAU]: 0,
      [Ob.XBA]: 0,
      [Ob.XBB]: 0,
      [Ob.XBC]: 0,
      [Ob.XBD]: 0,
      [Ob.XCD]: 2,
      [Ob.XDR]: 0,
      [Ob.XFU]: 0,
      [Ob.XOF]: 0,
      [Ob.XPD]: 0,
      [Ob.XPF]: 0,
      [Ob.XPT]: 0,
      [Ob.XSU]: 0,
      [Ob.XTS]: 0,
      [Ob.XUA]: 0,
      [Ob.YER]: 2,
      [Ob.ZAR]: 2,
      [Ob.ZMW]: 2,
      [Ob.ZWL]: 2
    };
    var Kb, ib = {
        formatPrice: function(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "en-US";
          const {
            amount: ht,
            currency: Lt
          } = tt;
          return Intl.NumberFormat(pt, {
            style: "currency",
            currency: Lt
          }).format(function(tt, pt) {
            const ht = fb[pt];
            if (null == ht) return console.warn(`Unexpected currency ${pt}`), tt;
            return new rb(tt).dividedBy(10 ** ht).toNumber()
          }(ht, Lt))
        }
      },
      qb = {
        exports: {}
      };
    Kb || (Kb = 1, function(tt, pt) {
      var ht = "__lodash_hash_undefined__",
        Lt = 9007199254740991,
        At = "[object Arguments]",
        bt = "[object Array]",
        Ut = "[object Boolean]",
        Gt = "[object Date]",
        et = "[object Error]",
        kt = "[object Function]",
        mt = "[object Map]",
        Tt = "[object Number]",
        Ot = "[object Object]",
        rt = "[object Promise]",
        ft = "[object RegExp]",
        Kt = "[object Set]",
        it = "[object String]",
        qt = "[object Symbol]",
        ot = "[object WeakMap]",
        It = "[object ArrayBuffer]",
        Qt = "[object DataView]",
        Yt = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        Bt = /^\w*$/,
        Dt = /^\./,
        Mt = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        Ct = /\\(\\)?/g,
        jt = /^\[object .+?Constructor\]$/,
        lt = /^(?:0|[1-9]\d*)$/,
        Xt = {};
      Xt["[object Float32Array]"] = Xt["[object Float64Array]"] = Xt["[object Int8Array]"] = Xt["[object Int16Array]"] = Xt["[object Int32Array]"] = Xt["[object Uint8Array]"] = Xt["[object Uint8ClampedArray]"] = Xt["[object Uint16Array]"] = Xt["[object Uint32Array]"] = !0, Xt[At] = Xt[bt] = Xt[It] = Xt[Ut] = Xt[Qt] = Xt[Gt] = Xt[et] = Xt[kt] = Xt[mt] = Xt[Tt] = Xt[Ot] = Xt[ft] = Xt[Kt] = Xt[it] = Xt[ot] = !1;
      var st = "object" == typeof Rt && Rt && Rt.Object === Object && Rt,
        dt = "object" == typeof self && self && self.Object === Object && self,
        Wt = st || dt || Function("return this")(),
        ut = pt && !pt.nodeType && pt,
        Pt = ut && tt && !tt.nodeType && tt,
        gt = Pt && Pt.exports === ut && st.process,
        Ft = function() {
          try {
            return gt && gt.binding("util")
          } catch (tt) {}
        }(),
        nt = Ft && Ft.isTypedArray;

      function vt(tt, pt) {
        for (var ht = -1, Lt = tt ? tt.length : 0; ++ht < Lt && !1 !== pt(tt[ht], ht, tt););
        return tt
      }

      function Zt(tt, pt) {
        for (var ht = -1, Lt = tt ? tt.length : 0; ++ht < Lt;)
          if (pt(tt[ht], ht, tt)) return !0;
        return !1
      }

      function yt(tt) {
        var pt = !1;
        if (null != tt && "function" != typeof tt.toString) try {
          pt = !!(tt + "")
        } catch (ht) {}
        return pt
      }

      function Nt(tt) {
        var pt = -1,
          ht = Array(tt.size);
        return tt.forEach((function(tt, Lt) {
          ht[++pt] = [Lt, tt]
        })), ht
      }

      function wt(tt, pt) {
        return function(ht) {
          return tt(pt(ht))
        }
      }

      function xt(tt) {
        var pt = -1,
          ht = Array(tt.size);
        return tt.forEach((function(tt) {
          ht[++pt] = tt
        })), ht
      }
      var Ht = Array.prototype,
        Vt = Function.prototype,
        ct = Object.prototype,
        zt = Wt["__core-js_shared__"],
        Et = function() {
          var tt = /[^.]+$/.exec(zt && zt.keys && zt.keys.IE_PROTO || "");
          return tt ? "Symbol(src)_1." + tt : ""
        }(),
        St = Vt.toString,
        Jt = ct.hasOwnProperty,
        tp = ct.toString,
        pp = RegExp("^" + St.call(Jt).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        hp = Wt.Symbol,
        Lp = Wt.Uint8Array,
        Rp = wt(Object.getPrototypeOf, Object),
        Ap = Object.create,
        bp = ct.propertyIsEnumerable,
        Up = Ht.splice,
        Gp = wt(Object.keys, Object),
        ep = wp(Wt, "DataView"),
        kp = wp(Wt, "Map"),
        mp = wp(Wt, "Promise"),
        Tp = wp(Wt, "Set"),
        Op = wp(Wt, "WeakMap"),
        rp = wp(Object, "create"),
        fp = Sp(ep),
        Kp = Sp(kp),
        ip = Sp(mp),
        qp = Sp(Tp),
        op = Sp(Op),
        Ip = hp ? hp.prototype : void 0,
        Qp = Ip ? Ip.valueOf : void 0,
        Yp = Ip ? Ip.toString : void 0;

      function Bp(tt) {
        var pt = -1,
          ht = tt ? tt.length : 0;
        for (this.clear(); ++pt < ht;) {
          var Lt = tt[pt];
          this.set(Lt[0], Lt[1])
        }
      }

      function Dp(tt) {
        var pt = -1,
          ht = tt ? tt.length : 0;
        for (this.clear(); ++pt < ht;) {
          var Lt = tt[pt];
          this.set(Lt[0], Lt[1])
        }
      }

      function Mp(tt) {
        var pt = -1,
          ht = tt ? tt.length : 0;
        for (this.clear(); ++pt < ht;) {
          var Lt = tt[pt];
          this.set(Lt[0], Lt[1])
        }
      }

      function Cp(tt) {
        var pt = -1,
          ht = tt ? tt.length : 0;
        for (this.__data__ = new Mp; ++pt < ht;) this.add(tt[pt])
      }

      function jp(tt) {
        this.__data__ = new Dp(tt)
      }

      function lp(tt, pt) {
        var ht = hh(tt) || ph(tt) ? function(tt, pt) {
            for (var ht = -1, Lt = Array(tt); ++ht < tt;) Lt[ht] = pt(ht);
            return Lt
          }(tt.length, String) : [],
          Lt = ht.length,
          Rt = !!Lt;
        for (var At in tt) !Jt.call(tt, At) || Rt && ("length" == At || Hp(At, Lt)) || ht.push(At);
        return ht
      }

      function Xp(tt, pt) {
        for (var ht = tt.length; ht--;)
          if (th(tt[ht][0], pt)) return ht;
        return -1
      }
      Bp.prototype.clear = function() {
        this.__data__ = rp ? rp(null) : {}
      }, Bp.prototype.delete = function(tt) {
        return this.has(tt) && delete this.__data__[tt]
      }, Bp.prototype.get = function(tt) {
        var pt = this.__data__;
        if (rp) {
          var Lt = pt[tt];
          return Lt === ht ? void 0 : Lt
        }
        return Jt.call(pt, tt) ? pt[tt] : void 0
      }, Bp.prototype.has = function(tt) {
        var pt = this.__data__;
        return rp ? void 0 !== pt[tt] : Jt.call(pt, tt)
      }, Bp.prototype.set = function(tt, pt) {
        return this.__data__[tt] = rp && void 0 === pt ? ht : pt, this
      }, Dp.prototype.clear = function() {
        this.__data__ = []
      }, Dp.prototype.delete = function(tt) {
        var pt = this.__data__,
          ht = Xp(pt, tt);
        return !(ht < 0) && (ht == pt.length - 1 ? pt.pop() : Up.call(pt, ht, 1), !0)
      }, Dp.prototype.get = function(tt) {
        var pt = this.__data__,
          ht = Xp(pt, tt);
        return ht < 0 ? void 0 : pt[ht][1]
      }, Dp.prototype.has = function(tt) {
        return Xp(this.__data__, tt) > -1
      }, Dp.prototype.set = function(tt, pt) {
        var ht = this.__data__,
          Lt = Xp(ht, tt);
        return Lt < 0 ? ht.push([tt, pt]) : ht[Lt][1] = pt, this
      }, Mp.prototype.clear = function() {
        this.__data__ = {
          hash: new Bp,
          map: new(kp || Dp),
          string: new Bp
        }
      }, Mp.prototype.delete = function(tt) {
        return Np(this, tt).delete(tt)
      }, Mp.prototype.get = function(tt) {
        return Np(this, tt).get(tt)
      }, Mp.prototype.has = function(tt) {
        return Np(this, tt).has(tt)
      }, Mp.prototype.set = function(tt, pt) {
        return Np(this, tt).set(tt, pt), this
      }, Cp.prototype.add = Cp.prototype.push = function(tt) {
        return this.__data__.set(tt, ht), this
      }, Cp.prototype.has = function(tt) {
        return this.__data__.has(tt)
      }, jp.prototype.clear = function() {
        this.__data__ = new Dp
      }, jp.prototype.delete = function(tt) {
        return this.__data__.delete(tt)
      }, jp.prototype.get = function(tt) {
        return this.__data__.get(tt)
      }, jp.prototype.has = function(tt) {
        return this.__data__.has(tt)
      }, jp.prototype.set = function(tt, pt) {
        var ht = this.__data__;
        if (ht instanceof Dp) {
          var Lt = ht.__data__;
          if (!kp || Lt.length < 199) return Lt.push([tt, pt]), this;
          ht = this.__data__ = new Mp(Lt)
        }
        return ht.set(tt, pt), this
      };
      var sp = function(tt, pt, ht) {
        for (var Lt = -1, Rt = Object(tt), At = ht(tt), bt = At.length; bt--;) {
          var Ut = At[++Lt];
          if (!1 === pt(Rt[Ut], Ut, Rt)) break
        }
        return tt
      };

      function dp(tt, pt) {
        return tt && sp(tt, pt, mh)
      }

      function Wp(tt, pt) {
        for (var ht = 0, Lt = (pt = Vp(pt, tt) ? [pt] : Zp(pt)).length; null != tt && ht < Lt;) tt = tt[Ep(pt[ht++])];
        return ht && ht == Lt ? tt : void 0
      }

      function Pp(tt, pt) {
        return null != tt && pt in Object(tt)
      }

      function gp(tt, pt, ht, Lt, Rt) {
        return tt === pt || (null == tt || null == pt || !bh(tt) && !Uh(pt) ? tt !== tt && pt !== pt : function(tt, pt, ht, Lt, Rt, kt) {
          var rt = hh(tt),
            ot = hh(pt),
            Yt = bt,
            Bt = bt;
          rt || (Yt = (Yt = xp(tt)) == At ? Ot : Yt), ot || (Bt = (Bt = xp(pt)) == At ? Ot : Bt);
          var Dt = Yt == Ot && !yt(tt),
            Mt = Bt == Ot && !yt(pt),
            Ct = Yt == Bt;
          if (Ct && !Dt) return kt || (kt = new jp), rt || kh(tt) ? yp(tt, pt, ht, Lt, Rt, kt) : function(tt, pt, ht, Lt, Rt, At, bt) {
            switch (ht) {
              case Qt:
                if (tt.byteLength != pt.byteLength || tt.byteOffset != pt.byteOffset) return !1;
                tt = tt.buffer, pt = pt.buffer;
              case It:
                return !(tt.byteLength != pt.byteLength || !Lt(new Lp(tt), new Lp(pt)));
              case Ut:
              case Gt:
              case Tt:
                return th(+tt, +pt);
              case et:
                return tt.name == pt.name && tt.message == pt.message;
              case ft:
              case it:
                return tt == pt + "";
              case mt:
                var kt = Nt;
              case Kt:
                var Ot = 2 & At;
                if (kt || (kt = xt), tt.size != pt.size && !Ot) return !1;
                var rt = bt.get(tt);
                if (rt) return rt == pt;
                At |= 1, bt.set(tt, pt);
                var ot = yp(kt(tt), kt(pt), Lt, Rt, At, bt);
                return bt.delete(tt), ot;
              case qt:
                if (Qp) return Qp.call(tt) == Qp.call(pt)
            }
            return !1
          }(tt, pt, Yt, ht, Lt, Rt, kt);
          if (!(2 & Rt)) {
            var jt = Dt && Jt.call(tt, "__wrapped__"),
              lt = Mt && Jt.call(pt, "__wrapped__");
            if (jt || lt) {
              var Xt = jt ? tt.value() : tt,
                st = lt ? pt.value() : pt;
              return kt || (kt = new jp), ht(Xt, st, Lt, Rt, kt)
            }
          }
          return !!Ct && (kt || (kt = new jp), function(tt, pt, ht, Lt, Rt, At) {
            var bt = 2 & Rt,
              Ut = mh(tt),
              Gt = Ut.length,
              et = mh(pt),
              kt = et.length;
            if (Gt != kt && !bt) return !1;
            for (var mt = Gt; mt--;) {
              var Tt = Ut[mt];
              if (!(bt ? Tt in pt : Jt.call(pt, Tt))) return !1
            }
            var Ot = At.get(tt);
            if (Ot && At.get(pt)) return Ot == pt;
            var rt = !0;
            At.set(tt, pt), At.set(pt, tt);
            for (var ft = bt; ++mt < Gt;) {
              var Kt = tt[Tt = Ut[mt]],
                it = pt[Tt];
              if (Lt) var qt = bt ? Lt(it, Kt, Tt, pt, tt, At) : Lt(Kt, it, Tt, tt, pt, At);
              if (!(void 0 === qt ? Kt === it || ht(Kt, it, Lt, Rt, At) : qt)) {
                rt = !1;
                break
              }
              ft || (ft = "constructor" == Tt)
            }
            if (rt && !ft) {
              var ot = tt.constructor,
                It = pt.constructor;
              ot == It || !("constructor" in tt) || !("constructor" in pt) || "function" == typeof ot && ot instanceof ot && "function" == typeof It && It instanceof It || (rt = !1)
            }
            return At.delete(tt), At.delete(pt), rt
          }(tt, pt, ht, Lt, Rt, kt))
        }(tt, pt, gp, ht, Lt, Rt))
      }

      function Fp(tt) {
        return !(!bh(tt) || (pt = tt, Et && Et in pt)) && (Rh(tt) || yt(tt) ? pp : jt).test(Sp(tt));
        var pt
      }

      function np(tt) {
        return "function" == typeof tt ? tt : null == tt ? Th : "object" == typeof tt ? hh(tt) ? (pt = tt[0], ht = tt[1], Vp(pt) && cp(ht) ? zp(Ep(pt), ht) : function(tt) {
          var Lt = function(tt, pt, ht) {
            var Lt = null == tt ? void 0 : Wp(tt, pt);
            return void 0 === Lt ? ht : Lt
          }(tt, pt);
          return void 0 === Lt && Lt === ht ? function(tt, pt) {
            return null != tt && function(tt, pt, ht) {
              pt = Vp(pt, tt) ? [pt] : Zp(pt);
              for (var Lt, Rt = -1, At = pt.length; ++Rt < At;) {
                var bt = Ep(pt[Rt]);
                if (!(Lt = null != tt && ht(tt, bt))) break;
                tt = tt[bt]
              }
              return Lt || !!(At = tt ? tt.length : 0) && Ah(At) && Hp(bt, At) && (hh(tt) || ph(tt))
            }(tt, pt, Pp)
          }(tt, pt) : gp(ht, Lt, void 0, 3)
        }) : function(tt) {
          var pt = function(tt) {
            for (var pt = mh(tt), ht = pt.length; ht--;) {
              var Lt = pt[ht],
                Rt = tt[Lt];
              pt[ht] = [Lt, Rt, cp(Rt)]
            }
            return pt
          }(tt);
          return 1 == pt.length && pt[0][2] ? zp(pt[0][0], pt[0][1]) : function(ht) {
            return ht === tt || function(tt, pt, ht, Lt) {
              var Rt = ht.length,
                At = Rt;
              if (null == tt) return !At;
              for (tt = Object(tt); Rt--;) {
                var bt = ht[Rt];
                if (bt[2] ? bt[1] !== tt[bt[0]] : !(bt[0] in tt)) return !1
              }
              for (; ++Rt < At;) {
                var Ut = (bt = ht[Rt])[0],
                  Gt = tt[Ut],
                  et = bt[1];
                if (bt[2]) {
                  if (void 0 === Gt && !(Ut in tt)) return !1
                } else if (!gp(et, Gt, Lt, 3, new jp)) return !1
              }
              return !0
            }(ht, 0, pt)
          }
        }(tt) : function(tt) {
          return Vp(tt) ? (pt = Ep(tt), function(tt) {
            return null == tt ? void 0 : tt[pt]
          }) : function(tt) {
            return function(pt) {
              return Wp(pt, tt)
            }
          }(tt);
          var pt
        }(tt);
        var pt, ht
      }

      function vp(tt) {
        if (! function(tt) {
            var pt = tt && tt.constructor,
              ht = "function" == typeof pt && pt.prototype || ct;
            return tt === ht
          }(tt)) return Gp(tt);
        var pt = [];
        for (var ht in Object(tt)) Jt.call(tt, ht) && "constructor" != ht && pt.push(ht);
        return pt
      }

      function Zp(tt) {
        return hh(tt) ? tt : ap(tt)
      }

      function yp(tt, pt, ht, Lt, Rt, At) {
        var bt = 2 & Rt,
          Ut = tt.length,
          Gt = pt.length;
        if (Ut != Gt && !(bt && Gt > Ut)) return !1;
        var et = At.get(tt);
        if (et && At.get(pt)) return et == pt;
        var kt = -1,
          mt = !0,
          Tt = 1 & Rt ? new Cp : void 0;
        for (At.set(tt, pt), At.set(pt, tt); ++kt < Ut;) {
          var Ot = tt[kt],
            rt = pt[kt];
          if (Lt) var ft = bt ? Lt(rt, Ot, kt, pt, tt, At) : Lt(Ot, rt, kt, tt, pt, At);
          if (void 0 !== ft) {
            if (ft) continue;
            mt = !1;
            break
          }
          if (Tt) {
            if (!Zt(pt, (function(tt, pt) {
                if (!Tt.has(pt) && (Ot === tt || ht(Ot, tt, Lt, Rt, At))) return Tt.add(pt)
              }))) {
              mt = !1;
              break
            }
          } else if (Ot !== rt && !ht(Ot, rt, Lt, Rt, At)) {
            mt = !1;
            break
          }
        }
        return At.delete(tt), At.delete(pt), mt
      }

      function Np(tt, pt) {
        var ht = tt.__data__;
        return function(tt) {
          var pt = typeof tt;
          return "string" == pt || "number" == pt || "symbol" == pt || "boolean" == pt ? "__proto__" !== tt : null === tt
        }(pt) ? ht["string" == typeof pt ? "string" : "hash"] : ht.map
      }

      function wp(tt, pt) {
        var ht = function(tt, pt) {
          return null == tt ? void 0 : tt[pt]
        }(tt, pt);
        return Fp(ht) ? ht : void 0
      }
      var xp = function(tt) {
        return tp.call(tt)
      };

      function Hp(tt, pt) {
        return !!(pt = null == pt ? Lt : pt) && ("number" == typeof tt || lt.test(tt)) && tt > -1 && tt % 1 == 0 && tt < pt
      }

      function Vp(tt, pt) {
        if (hh(tt)) return !1;
        var ht = typeof tt;
        return !("number" != ht && "symbol" != ht && "boolean" != ht && null != tt && !Gh(tt)) || Bt.test(tt) || !Yt.test(tt) || null != pt && tt in Object(pt)
      }

      function cp(tt) {
        return tt === tt && !bh(tt)
      }

      function zp(tt, pt) {
        return function(ht) {
          return null != ht && ht[tt] === pt && (void 0 !== pt || tt in Object(ht))
        }
      }(ep && xp(new ep(new ArrayBuffer(1))) != Qt || kp && xp(new kp) != mt || mp && xp(mp.resolve()) != rt || Tp && xp(new Tp) != Kt || Op && xp(new Op) != ot) && (xp = function(tt) {
        var pt = tp.call(tt),
          ht = pt == Ot ? tt.constructor : void 0,
          Lt = ht ? Sp(ht) : void 0;
        if (Lt) switch (Lt) {
          case fp:
            return Qt;
          case Kp:
            return mt;
          case ip:
            return rt;
          case qp:
            return Kt;
          case op:
            return ot
        }
        return pt
      });
      var ap = Jp((function(tt) {
        var pt;
        tt = null == (pt = tt) ? "" : function(tt) {
          if ("string" == typeof tt) return tt;
          if (Gh(tt)) return Yp ? Yp.call(tt) : "";
          var pt = tt + "";
          return "0" == pt && 1 / tt == -1 / 0 ? "-0" : pt
        }(pt);
        var ht = [];
        return Dt.test(tt) && ht.push(""), tt.replace(Mt, (function(tt, pt, Lt, Rt) {
          ht.push(Lt ? Rt.replace(Ct, "$1") : pt || tt)
        })), ht
      }));

      function Ep(tt) {
        if ("string" == typeof tt || Gh(tt)) return tt;
        var pt = tt + "";
        return "0" == pt && 1 / tt == -1 / 0 ? "-0" : pt
      }

      function Sp(tt) {
        if (null != tt) {
          try {
            return St.call(tt)
          } catch (pt) {}
          try {
            return tt + ""
          } catch (pt) {}
        }
        return ""
      }

      function Jp(tt, pt) {
        if ("function" != typeof tt || pt && "function" != typeof pt) throw new TypeError("Expected a function");
        var ht = function() {
          var Lt = arguments,
            Rt = pt ? pt.apply(this, Lt) : Lt[0],
            At = ht.cache;
          if (At.has(Rt)) return At.get(Rt);
          var bt = tt.apply(this, Lt);
          return ht.cache = At.set(Rt, bt), bt
        };
        return ht.cache = new(Jp.Cache || Mp), ht
      }

      function th(tt, pt) {
        return tt === pt || tt !== tt && pt !== pt
      }

      function ph(tt) {
        return function(tt) {
          return Uh(tt) && Lh(tt)
        }(tt) && Jt.call(tt, "callee") && (!bp.call(tt, "callee") || tp.call(tt) == At)
      }
      Jp.Cache = Mp;
      var hh = Array.isArray;

      function Lh(tt) {
        return null != tt && Ah(tt.length) && !Rh(tt)
      }

      function Rh(tt) {
        var pt = bh(tt) ? tp.call(tt) : "";
        return pt == kt || "[object GeneratorFunction]" == pt
      }

      function Ah(tt) {
        return "number" == typeof tt && tt > -1 && tt % 1 == 0 && tt <= Lt
      }

      function bh(tt) {
        var pt = typeof tt;
        return !!tt && ("object" == pt || "function" == pt)
      }

      function Uh(tt) {
        return !!tt && "object" == typeof tt
      }

      function Gh(tt) {
        return "symbol" == typeof tt || Uh(tt) && tp.call(tt) == qt
      }
      var eh, kh = nt ? (eh = nt, function(tt) {
        return eh(tt)
      }) : function(tt) {
        return Uh(tt) && Ah(tt.length) && !!Xt[tp.call(tt)]
      };

      function mh(tt) {
        return Lh(tt) ? lp(tt) : vp(tt)
      }

      function Th(tt) {
        return tt
      }
      tt.exports = function(tt, pt, ht) {
        var Lt, Rt = hh(tt) || kh(tt);
        if (pt = np(pt), null == ht)
          if (Rt || bh(tt)) {
            var At = tt.constructor;
            ht = Rt ? hh(tt) ? new At : [] : Rh(At) && bh(Lt = Rp(tt)) ? Ap(Lt) : {}
          } else ht = {};
        return (Rt ? vt : dp)(tt, (function(tt, Lt, Rt) {
          return pt(ht, tt, Lt, Rt)
        })), ht
      }
    }(qb, qb.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      n: ob
    } = Lt
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);