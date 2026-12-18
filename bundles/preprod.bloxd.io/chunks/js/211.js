export const id = 211;
export const ids = [211];
export const modules = {
  10378: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ay,
      g: () => aN,
      k: () => hY,
      m: () => iN
    });
    var Me = {};
    Ne.r(Me), Ne.d(Me, {
      e: () => wM,
      h: () => oM,
      f: () => TM,
      j: () => zM,
      l: () => KM,
      o: () => sq,
      s: () => JM,
      q: () => vM,
      v: () => Rq,
      w: () => Mq,
      x: () => xq,
      B: () => WM,
      C: () => kM,
      E: () => yq,
      G: () => lq,
      I: () => Qq,
      P: () => DM,
      M: () => nM,
      Q: () => tq,
      T: () => Yq
    });
    var qe = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function ye(ee) {
      return ee && ee.__esModule && Object.prototype.hasOwnProperty.call(ee, "default") ? ee.default : ee
    }
    var Ye, te = {
      exports: {}
    };
    var le, se, Qe = (Ye || (Ye = 1, function(ee) {
        var Pe = Object.prototype.hasOwnProperty,
          Ne = "~";

        function Me() {}

        function qe(ee, Pe, Ne) {
          this.Ex = ee, this.context = Pe, this.once = Ne || !1
        }

        function ye(ee, Pe, Me, ye, Ye) {
          if ("function" !== typeof Me) throw new TypeError("The listener must be a function");
          var te = new qe(Me, ye || ee, Ye),
            le = Ne ? Ne + Pe : Pe;
          return ee._events[le] ? ee._events[le].Ex ? ee._events[le] = [ee._events[le], te] : ee._events[le].push(te) : (ee._events[le] = te, ee._eventsCount++), ee
        }

        function Ye(ee, Pe) {
          0 === --ee._eventsCount ? ee._events = new Me : delete ee._events[Pe]
        }

        function te() {
          this._events = new Me, this._eventsCount = 0
        }
        Object.create && (Me.prototype = Object.create(null), (new Me).__proto__ || (Ne = !1)), te.prototype.eventNames = function() {
          var ee, Me, qe = [];
          if (0 === this._eventsCount) return qe;
          for (Me in ee = this._events) Pe.call(ee, Me) && qe.push(Ne ? Me.slice(1) : Me);
          return Object.getOwnPropertySymbols ? qe.concat(Object.getOwnPropertySymbols(ee)) : qe
        }, te.prototype.listeners = function(ee) {
          var Pe = Ne ? Ne + ee : ee,
            Me = this._events[Pe];
          if (!Me) return [];
          if (Me.Ex) return [Me.Ex];
          for (var qe = 0, ye = Me.length, Ye = new Array(ye); qe < ye; qe++) Ye[qe] = Me[qe].Ex;
          return Ye
        }, te.prototype.listenerCount = function(ee) {
          var Pe = Ne ? Ne + ee : ee,
            Me = this._events[Pe];
          return Me ? Me.Ex ? 1 : Me.length : 0
        }, te.prototype.emit = function(ee, Pe, Me, qe, ye, Ye) {
          var te = Ne ? Ne + ee : ee;
          if (!this._events[te]) return !1;
          var le, se, Qe = this._events[te],
            xe = arguments.length;
          if (Qe.Ex) {
            switch (Qe.once && this.removeListener(ee, Qe.Ex, void 0, !0), xe) {
              case 1:
                return Qe.Ex.call(Qe.context), !0;
              case 2:
                return Qe.Ex.call(Qe.context, Pe), !0;
              case 3:
                return Qe.Ex.call(Qe.context, Pe, Me), !0;
              case 4:
                return Qe.Ex.call(Qe.context, Pe, Me, qe), !0;
              case 5:
                return Qe.Ex.call(Qe.context, Pe, Me, qe, ye), !0;
              case 6:
                return Qe.Ex.call(Qe.context, Pe, Me, qe, ye, Ye), !0
            }
            for (se = 1, le = new Array(xe - 1); se < xe; se++) le[se - 1] = arguments[se];
            Qe.Ex.apply(Qe.context, le)
          } else {
            var Re, Le = Qe.length;
            for (se = 0; se < Le; se++) switch (Qe[se].once && this.removeListener(ee, Qe[se].Ex, void 0, !0), xe) {
              case 1:
                Qe[se].Ex.call(Qe[se].context);
                break;
              case 2:
                Qe[se].Ex.call(Qe[se].context, Pe);
                break;
              case 3:
                Qe[se].Ex.call(Qe[se].context, Pe, Me);
                break;
              case 4:
                Qe[se].Ex.call(Qe[se].context, Pe, Me, qe);
                break;
              default:
                if (!le)
                  for (Re = 1, le = new Array(xe - 1); Re < xe; Re++) le[Re - 1] = arguments[Re];
                Qe[se].Ex.apply(Qe[se].context, le)
            }
          }
          return !0
        }, te.prototype.on = function(ee, Pe, Ne) {
          return ye(this, ee, Pe, Ne, !1)
        }, te.prototype.once = function(ee, Pe, Ne) {
          return ye(this, ee, Pe, Ne, !0)
        }, te.prototype.removeListener = function(ee, Pe, Me, qe) {
          var ye = Ne ? Ne + ee : ee;
          if (!this._events[ye]) return this;
          if (!Pe) return Ye(this, ye), this;
          var te = this._events[ye];
          if (te.Ex) te.Ex !== Pe || qe && !te.once || Me && te.context !== Me || Ye(this, ye);
          else {
            for (var le = 0, se = [], Qe = te.length; le < Qe; le++)(te[le].Ex !== Pe || qe && !te[le].once || Me && te[le].context !== Me) && se.push(te[le]);
            se.length ? this._events[ye] = 1 === se.length ? se[0] : se : Ye(this, ye)
          }
          return this
        }, te.prototype.SR = function(ee) {
          var Pe;
          return ee ? (Pe = Ne ? Ne + ee : ee, this._events[Pe] && Ye(this, Pe)) : (this._events = new Me, this._eventsCount = 0), this
        }, te.prototype.off = te.prototype.removeListener, te.prototype.addListener = te.prototype.on, te.prefixed = Ne, te.EventEmitter = te, ee.exports = te
      }(te)), te.exports),
      xe = ye(Qe);
    ! function(ee) {
      ee.assertEqual = ee => ee, ee.assertIs = function(ee) {}, ee.assertNever = function(ee) {
        throw new Error
      }, ee.arrayToEnum = ee => {
        const Pe = {};
        for (const Ne of ee) Pe[Ne] = Ne;
        return Pe
      }, ee.getValidEnumValues = Pe => {
        const Ne = ee.objectKeys(Pe).filter((ee => "number" !== typeof Pe[Pe[ee]])),
          Me = {};
        for (const ee of Ne) Me[ee] = Pe[ee];
        return ee.objectValues(Me)
      }, ee.objectValues = Pe => ee.objectKeys(Pe).map((function(ee) {
        return Pe[ee]
      })), ee.objectKeys = "function" === typeof Object.keys ? ee => Object.keys(ee) : ee => {
        const Pe = [];
        for (const Ne in ee) Object.prototype.hasOwnProperty.call(ee, Ne) && Pe.push(Ne);
        return Pe
      }, ee.find = (ee, Pe) => {
        for (const Ne of ee)
          if (Pe(Ne)) return Ne
      }, ee.isInteger = "function" === typeof Number.isInteger ? ee => Number.isInteger(ee) : ee => "number" === typeof ee && isFinite(ee) && Math.floor(ee) === ee, ee.joinValues = function(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return ee.map((ee => "string" === typeof ee ? `'${ee}'` : ee)).join(Pe)
      }, ee.jsonStringifyReplacer = (ee, Pe) => "bigint" === typeof Pe ? Pe.toString() : Pe
    }(le || (le = {})),
    function(ee) {
      ee.mergeShapes = (ee, Pe) => ({
        ...ee,
        ...Pe
      })
    }(se || (se = {}));
    const Re = le.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      Le = ee => {
        switch (typeof ee) {
          case "undefined":
            return Re.undefined;
          case "string":
            return Re.string;
          case "number":
            return isNaN(ee) ? Re.nan : Re.number;
          case "boolean":
            return Re.boolean;
          case "function":
            return Re.function;
          case "bigint":
            return Re.bigint;
          case "symbol":
            return Re.symbol;
          case "object":
            return Array.isArray(ee) ? Re.array : null === ee ? Re.null : ee.then && "function" === typeof ee.then && ee.catch && "function" === typeof ee.catch ? Re.promise : "undefined" !== typeof Map && ee instanceof Map ? Re.map : "undefined" !== typeof Set && ee instanceof Set ? Re.set : "undefined" !== typeof Date && ee instanceof Date ? Re.date : Re.object;
          default:
            return Re.unknown
        }
      },
      me = le.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class he extends Error {
      constructor(ee) {
        var Pe;
        super(), Pe = this, this.issues = [], this.addIssue = ee => {
          this.issues = [...this.issues, ee]
        }, this.addIssues = function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          Pe.issues = [...Pe.issues, ...ee]
        };
        const Ne = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, Ne) : this.__proto__ = Ne, this.name = "ZodError", this.issues = ee
      }
      get errors() {
        return this.issues
      }
      format(ee) {
        const Pe = ee || function(ee) {
            return ee.message
          },
          Ne = {
            _errors: []
          },
          Me = ee => {
            for (const qe of ee.issues)
              if ("invalid_union" === qe.code) qe.unionErrors.map(Me);
              else if ("invalid_return_type" === qe.code) Me(qe.returnTypeError);
            else if ("invalid_arguments" === qe.code) Me(qe.argumentsError);
            else if (0 === qe.path.length) Ne._errors.push(Pe(qe));
            else {
              let ee = Ne,
                Me = 0;
              for (; Me < qe.path.length;) {
                const Ne = qe.path[Me];
                Me === qe.path.length - 1 ? (ee[Ne] = ee[Ne] || {
                  _errors: []
                }, ee[Ne]._errors.push(Pe(qe))) : ee[Ne] = ee[Ne] || {
                  _errors: []
                }, ee = ee[Ne], Me++
              }
            }
          };
        return Me(this), Ne
      }
      static assert(ee) {
        if (!(ee instanceof he)) throw new Error(`Not a ZodError: ${ee}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, le.jsonStringifyReplacer, 2)
      }
      get isEmpty() {
        return 0 === this.issues.length
      }
      flatten() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ee => ee.message;
        const Pe = {},
          Ne = [];
        for (const Me of this.issues) Me.path.length > 0 ? (Pe[Me.path[0]] = Pe[Me.path[0]] || [], Pe[Me.path[0]].push(ee(Me))) : Ne.push(ee(Me));
        return {
          formErrors: Ne,
          fieldErrors: Pe
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    he.create = ee => new he(ee);
    const ue = (ee, Pe) => {
      let Ne;
      switch (ee.code) {
        case me.invalid_type:
          Ne = ee.received === Re.undefined ? "Required" : `Expected ${ee.expected}, received ${ee.received}`;
          break;
        case me.invalid_literal:
          Ne = `Invalid literal value, expected ${JSON.stringify(ee.expected,le.jsonStringifyReplacer)}`;
          break;
        case me.unrecognized_keys:
          Ne = `Unrecognized key(s) in object: ${le.joinValues(ee.keys,", ")}`;
          break;
        case me.invalid_union:
          Ne = "Invalid input";
          break;
        case me.invalid_union_discriminator:
          Ne = `Invalid discriminator value. Expected ${le.joinValues(ee.options)}`;
          break;
        case me.invalid_enum_value:
          Ne = `Invalid enum value. Expected ${le.joinValues(ee.options)}, received '${ee.received}'`;
          break;
        case me.invalid_arguments:
          Ne = "Invalid function arguments";
          break;
        case me.invalid_return_type:
          Ne = "Invalid function return type";
          break;
        case me.invalid_date:
          Ne = "Invalid date";
          break;
        case me.invalid_string:
          "object" === typeof ee.validation ? "includes" in ee.validation ? (Ne = `Invalid input: must include "${ee.validation.includes}"`, "number" === typeof ee.validation.position && (Ne = `${Ne} at one or more positions greater than or equal to ${ee.validation.position}`)) : "startsWith" in ee.validation ? Ne = `Invalid input: must start with "${ee.validation.startsWith}"` : "endsWith" in ee.validation ? Ne = `Invalid input: must end with "${ee.validation.endsWith}"` : le.assertNever(ee.validation) : Ne = "regex" !== ee.validation ? `Invalid ${ee.validation}` : "Invalid";
          break;
        case me.too_small:
          Ne = "array" === ee.type ? `Array must contain ${ee.exact?"exactly":ee.inclusive?"at least":"more than"} ${ee.minimum} element(s)` : "string" === ee.type ? `String must contain ${ee.exact?"exactly":ee.inclusive?"at least":"over"} ${ee.minimum} character(s)` : "number" === ee.type ? `Number must be ${ee.exact?"exactly equal to ":ee.inclusive?"greater than or equal to ":"greater than "}${ee.minimum}` : "date" === ee.type ? `Date must be ${ee.exact?"exactly equal to ":ee.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(ee.minimum))}` : "Invalid input";
          break;
        case me.too_big:
          Ne = "array" === ee.type ? `Array must contain ${ee.exact?"exactly":ee.inclusive?"at most":"less than"} ${ee.maximum} element(s)` : "string" === ee.type ? `String must contain ${ee.exact?"exactly":ee.inclusive?"at most":"under"} ${ee.maximum} character(s)` : "number" === ee.type ? `Number must be ${ee.exact?"exactly":ee.inclusive?"less than or equal to":"less than"} ${ee.maximum}` : "bigint" === ee.type ? `BigInt must be ${ee.exact?"exactly":ee.inclusive?"less than or equal to":"less than"} ${ee.maximum}` : "date" === ee.type ? `Date must be ${ee.exact?"exactly":ee.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(ee.maximum))}` : "Invalid input";
          break;
        case me.custom:
          Ne = "Invalid input";
          break;
        case me.invalid_intersection_types:
          Ne = "Intersection results could not be merged";
          break;
        case me.not_multiple_of:
          Ne = `Number must be a multiple of ${ee.multipleOf}`;
          break;
        case me.not_finite:
          Ne = "Number must be finite";
          break;
        default:
          Ne = Pe.defaultError, le.assertNever(ee)
      }
      return {
        message: Ne
      }
    };
    let He = ue;

    function Xe() {
      return He
    }
    const de = ee => {
      const {
        data: Pe,
        path: Ne,
        errorMaps: Me,
        issueData: qe
      } = ee, ye = [...Ne, ...qe.path || []], Ye = {
        ...qe,
        path: ye
      };
      if (void 0 !== qe.message) return {
        ...qe,
        path: ye,
        message: qe.message
      };
      let te = "";
      const le = Me.filter((ee => !!ee)).slice().reverse();
      for (const se of le) te = se(Ye, {
        data: Pe,
        defaultError: te
      }).message;
      return {
        ...qe,
        path: ye,
        message: te
      }
    };

    function Ve(ee, Pe) {
      const Ne = Xe(),
        Me = de({
          issueData: Pe,
          data: ee.data,
          path: ee.path,
          errorMaps: [ee.common.contextualErrorMap, ee.schemaErrorMap, Ne, Ne === ue ? void 0 : ue].filter((ee => !!ee))
        });
      ee.common.issues.push(Me)
    }
    class Fe {
      constructor() {
        this.value = "valid"
      }
      rD() {
        "valid" === this.value && (this.value = "rD")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(ee, Pe) {
        const Ne = [];
        for (const Me of Pe) {
          if ("aborted" === Me.status) return Se;
          "rD" === Me.status && ee.rD(), Ne.push(Me.value)
        }
        return {
          status: ee.value,
          value: Ne
        }
      }
      static async mergeObjectAsync(ee, Pe) {
        const Ne = [];
        for (const Me of Pe) {
          const ee = await Me.key,
            Pe = await Me.value;
          Ne.push({
            key: ee,
            value: Pe
          })
        }
        return Fe.mergeObjectSync(ee, Ne)
      }
      static mergeObjectSync(ee, Pe) {
        const Ne = {};
        for (const Me of Pe) {
          const {
            key: Pe,
            value: qe
          } = Me;
          if ("aborted" === Pe.status) return Se;
          if ("aborted" === qe.status) return Se;
          "rD" === Pe.status && ee.rD(), "rD" === qe.status && ee.rD(), "__proto__" === Pe.value || "undefined" === typeof qe.value && !Me.alwaysSet || (Ne[Pe.value] = qe.value)
        }
        return {
          status: ee.value,
          value: Ne
        }
      }
    }
    const Se = Object.freeze({
        status: "aborted"
      }),
      Ze = ee => ({
        status: "rD",
        value: ee
      }),
      je = ee => ({
        status: "valid",
        value: ee
      }),
      Ke = ee => "aborted" === ee.status,
      ze = ee => "rD" === ee.status,
      We = ee => "valid" === ee.status,
      ke = ee => "undefined" !== typeof Promise && ee instanceof Promise;

    function De(ee, Pe, Ne, Me) {
      if ("function" === typeof Pe ? ee !== Pe || !Me : !Pe.has(ee)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return Pe.get(ee)
    }

    function Je(ee, Pe, Ne, Me, qe) {
      if ("function" === typeof Pe ? ee !== Pe || !qe : !Pe.has(ee)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return Pe.set(ee, Ne), Ne
    }
    var ve, pe, Ae;
    "function" === typeof SuppressedError && SuppressedError,
      function(ee) {
        ee.errToObj = ee => "string" === typeof ee ? {
          message: ee
        } : ee || {}, ee.toString = ee => "string" === typeof ee ? ee : null === ee || void 0 === ee ? void 0 : ee.message
      }(ve || (ve = {}));
    class ne {
      constructor(ee, Pe, Ne, Me) {
        this._cachedPath = [], this.parent = ee, this.data = Pe, this._path = Ne, this._key = Me
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const Ue = (ee, Pe) => {
      if (We(Pe)) return {
        success: !0,
        data: Pe.value
      };
      if (!ee.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const Pe = new he(ee.common.issues);
          return this._error = Pe, this._error
        }
      }
    };

    function we(ee) {
      if (!ee) return {};
      const {
        errorMap: Pe,
        invalid_type_error: Ne,
        required_error: Me,
        description: qe
      } = ee;
      if (Pe && (Ne || Me)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (Pe) return {
        errorMap: Pe,
        description: qe
      };
      return {
        errorMap: (Pe, qe) => {
          var ye, Ye;
          const {
            message: te
          } = ee;
          return "invalid_enum_value" === Pe.code ? {
            message: null !== te && void 0 !== te ? te : qe.defaultError
          } : "undefined" === typeof qe.data ? {
            message: null !== (ye = null !== te && void 0 !== te ? te : Me) && void 0 !== ye ? ye : qe.defaultError
          } : "invalid_type" !== Pe.code ? {
            message: qe.defaultError
          } : {
            message: null !== (Ye = null !== te && void 0 !== te ? te : Ne) && void 0 !== Ye ? Ye : qe.defaultError
          }
        },
        description: qe
      }
    }
    class Ee {
      constructor(ee) {
        this.spa = this.safeParseAsync, this._def = ee, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(ee) {
        return Le(ee.data)
      }
      _getOrReturnCtx(ee, Pe) {
        return Pe || {
          common: ee.parent.common,
          data: ee.data,
          parsedType: Le(ee.data),
          schemaErrorMap: this._def.errorMap,
          path: ee.path,
          parent: ee.parent
        }
      }
      _processInputParams(ee) {
        return {
          status: new Fe,
          ctx: {
            common: ee.parent.common,
            data: ee.data,
            parsedType: Le(ee.data),
            schemaErrorMap: this._def.errorMap,
            path: ee.path,
            parent: ee.parent
          }
        }
      }
      _parseSync(ee) {
        const Pe = this._parse(ee);
        if (ke(Pe)) throw new Error("Synchronous parse encountered promise.");
        return Pe
      }
      _parseAsync(ee) {
        const Pe = this._parse(ee);
        return Promise.resolve(Pe)
      }
      parse(ee, Pe) {
        const Ne = this.safeParse(ee, Pe);
        if (Ne.success) return Ne.data;
        throw Ne.error
      }
      safeParse(ee, Pe) {
        var Ne;
        const Me = {
            common: {
              issues: [],
              async: null !== (Ne = null === Pe || void 0 === Pe ? void 0 : Pe.async) && void 0 !== Ne && Ne,
              contextualErrorMap: null === Pe || void 0 === Pe ? void 0 : Pe.errorMap
            },
            path: (null === Pe || void 0 === Pe ? void 0 : Pe.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: ee,
            parsedType: Le(ee)
          },
          qe = this._parseSync({
            data: ee,
            path: Me.path,
            parent: Me
          });
        return Ue(Me, qe)
      }
      async parseAsync(ee, Pe) {
        const Ne = await this.safeParseAsync(ee, Pe);
        if (Ne.success) return Ne.data;
        throw Ne.error
      }
      async safeParseAsync(ee, Pe) {
        const Ne = {
            common: {
              issues: [],
              contextualErrorMap: null === Pe || void 0 === Pe ? void 0 : Pe.errorMap,
              async: !0
            },
            path: (null === Pe || void 0 === Pe ? void 0 : Pe.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: ee,
            parsedType: Le(ee)
          },
          Me = this._parse({
            data: ee,
            path: Ne.path,
            parent: Ne
          }),
          qe = await (ke(Me) ? Me : Promise.resolve(Me));
        return Ue(Ne, qe)
      }
      refine(ee, Pe) {
        const Ne = ee => "string" === typeof Pe || "undefined" === typeof Pe ? {
          message: Pe
        } : "function" === typeof Pe ? Pe(ee) : Pe;
        return this._refinement(((Pe, Me) => {
          const qe = ee(Pe),
            ye = () => Me.addIssue({
              code: me.custom,
              ...Ne(Pe)
            });
          return "undefined" !== typeof Promise && qe instanceof Promise ? qe.then((ee => !!ee || (ye(), !1))) : !!qe || (ye(), !1)
        }))
      }
      refinement(ee, Pe) {
        return this._refinement(((Ne, Me) => !!ee(Ne) || (Me.addIssue("function" === typeof Pe ? Pe(Ne, Me) : Pe), !1)))
      }
      _refinement(ee) {
        return new nP({
          schema: this,
          typeName: IP.ZodEffects,
          effect: {
            type: "refinement",
            refinement: ee
          }
        })
      }
      superRefine(ee) {
        return this._refinement(ee)
      }
      optional() {
        return UP.create(this, this._def)
      }
      nullable() {
        return wP.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return hP.create(this, this._def)
      }
      promise() {
        return AP.create(this, this._def)
      }
      or(ee) {
        return XP.create([this, ee], this._def)
      }
      and(ee) {
        return SP.create(this, ee, this._def)
      }
      transform(ee) {
        return new nP({
          ...we(this._def),
          schema: this,
          typeName: IP.ZodEffects,
          effect: {
            type: "transform",
            transform: ee
          }
        })
      }
      default (ee) {
        const Pe = "function" === typeof ee ? ee : () => ee;
        return new EP({
          ...we(this._def),
          innerType: this,
          defaultValue: Pe,
          typeName: IP.ZodDefault
        })
      }
      brand() {
        return new GP({
          typeName: IP.ZodBranded,
          type: this,
          ...we(this._def)
        })
      } catch (ee) {
        const Pe = "function" === typeof ee ? ee : () => ee;
        return new TP({
          ...we(this._def),
          innerType: this,
          catchValue: Pe,
          typeName: IP.ZodCatch
        })
      }
      describe(ee) {
        return new(0, this.constructor)({
          ...this._def,
          description: ee
        })
      }
      pipe(ee) {
        return rP.create(this, ee)
      }
      readonly() {
        return BP.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const Te = /^c[^\s-]{8,}$/i,
      oe = /^[0-9a-z]+$/,
      ge = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      Ge = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      re = /^[a-z0-9_-]{21}$/i,
      Be = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      Ce = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let fe;
    const Ie = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      ie = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      Oe = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      ce = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      ae = new RegExp(`^${ce}$`);

    function be(ee) {
      let Pe = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return ee.precision ? Pe = `${Pe}\\.\\d{${ee.precision}}` : null == ee.precision && (Pe = `${Pe}(\\.\\d+)?`), Pe
    }

    function eP(ee) {
      let Pe = `${ce}T${be(ee)}`;
      const Ne = [];
      return Ne.push(ee.local ? "Z?" : "Z"), ee.offset && Ne.push("([+-]\\d{2}:?\\d{2})"), Pe = `${Pe}(${Ne.join("|")})`, new RegExp(`^${Pe}$`)
    }

    function PP(ee, Pe) {
      return !("v4" !== Pe && Pe || !Ie.test(ee)) || !("v6" !== Pe && Pe || !ie.test(ee))
    }
    class NP extends Ee {
      _parse(ee) {
        this._def.coerce && (ee.data = String(ee.data));
        if (this._getType(ee) !== Re.string) {
          const Pe = this._getOrReturnCtx(ee);
          return Ve(Pe, {
            code: me.invalid_type,
            expected: Re.string,
            received: Pe.parsedType
          }), Se
        }
        const Pe = new Fe;
        let Ne;
        for (const qe of this._def.checks)
          if ("min" === qe.kind) ee.data.length < qe.value && (Ne = this._getOrReturnCtx(ee, Ne), Ve(Ne, {
            code: me.too_small,
            minimum: qe.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: qe.message
          }), Pe.rD());
          else if ("max" === qe.kind) ee.data.length > qe.value && (Ne = this._getOrReturnCtx(ee, Ne), Ve(Ne, {
          code: me.too_big,
          maximum: qe.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: qe.message
        }), Pe.rD());
        else if ("length" === qe.kind) {
          const Me = ee.data.length > qe.value,
            ye = ee.data.length < qe.value;
          (Me || ye) && (Ne = this._getOrReturnCtx(ee, Ne), Me ? Ve(Ne, {
            code: me.too_big,
            maximum: qe.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: qe.message
          }) : ye && Ve(Ne, {
            code: me.too_small,
            minimum: qe.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: qe.message
          }), Pe.rD())
        } else if ("email" === qe.kind) Ce.test(ee.data) || (Ne = this._getOrReturnCtx(ee, Ne), Ve(Ne, {
          validation: "email",
          code: me.invalid_string,
          message: qe.message
        }), Pe.rD());
        else if ("emoji" === qe.kind) fe || (fe = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), fe.test(ee.data) || (Ne = this._getOrReturnCtx(ee, Ne), Ve(Ne, {
          validation: "emoji",
          code: me.invalid_string,
          message: qe.message
        }), Pe.rD());
        else if ("uuid" === qe.kind) Ge.test(ee.data) || (Ne = this._getOrReturnCtx(ee, Ne), Ve(Ne, {
          validation: "uuid",
          code: me.invalid_string,
          message: qe.message
        }), Pe.rD());
        else if ("nanoid" === qe.kind) re.test(ee.data) || (Ne = this._getOrReturnCtx(ee, Ne), Ve(Ne, {
          validation: "nanoid",
          code: me.invalid_string,
          message: qe.message
        }), Pe.rD());
        else if ("cuid" === qe.kind) Te.test(ee.data) || (Ne = this._getOrReturnCtx(ee, Ne), Ve(Ne, {
          validation: "cuid",
          code: me.invalid_string,
          message: qe.message
        }), Pe.rD());
        else if ("cuid2" === qe.kind) oe.test(ee.data) || (Ne = this._getOrReturnCtx(ee, Ne), Ve(Ne, {
          validation: "cuid2",
          code: me.invalid_string,
          message: qe.message
        }), Pe.rD());
        else if ("ulid" === qe.kind) ge.test(ee.data) || (Ne = this._getOrReturnCtx(ee, Ne), Ve(Ne, {
          validation: "ulid",
          code: me.invalid_string,
          message: qe.message
        }), Pe.rD());
        else if ("url" === qe.kind) try {
          new URL(ee.data)
        } catch (Me) {
          Ne = this._getOrReturnCtx(ee, Ne), Ve(Ne, {
            validation: "url",
            code: me.invalid_string,
            message: qe.message
          }), Pe.rD()
        } else if ("regex" === qe.kind) {
          qe.regex.lastIndex = 0;
          qe.regex.test(ee.data) || (Ne = this._getOrReturnCtx(ee, Ne), Ve(Ne, {
            validation: "regex",
            code: me.invalid_string,
            message: qe.message
          }), Pe.rD())
        } else if ("trim" === qe.kind) ee.data = ee.data.trim();
        else if ("includes" === qe.kind) ee.data.includes(qe.value, qe.position) || (Ne = this._getOrReturnCtx(ee, Ne), Ve(Ne, {
          code: me.invalid_string,
          validation: {
            includes: qe.value,
            position: qe.position
          },
          message: qe.message
        }), Pe.rD());
        else if ("toLowerCase" === qe.kind) ee.data = ee.data.toLowerCase();
        else if ("toUpperCase" === qe.kind) ee.data = ee.data.toUpperCase();
        else if ("startsWith" === qe.kind) ee.data.startsWith(qe.value) || (Ne = this._getOrReturnCtx(ee, Ne), Ve(Ne, {
          code: me.invalid_string,
          validation: {
            startsWith: qe.value
          },
          message: qe.message
        }), Pe.rD());
        else if ("endsWith" === qe.kind) ee.data.endsWith(qe.value) || (Ne = this._getOrReturnCtx(ee, Ne), Ve(Ne, {
          code: me.invalid_string,
          validation: {
            endsWith: qe.value
          },
          message: qe.message
        }), Pe.rD());
        else if ("datetime" === qe.kind) {
          eP(qe).test(ee.data) || (Ne = this._getOrReturnCtx(ee, Ne), Ve(Ne, {
            code: me.invalid_string,
            validation: "datetime",
            message: qe.message
          }), Pe.rD())
        } else if ("date" === qe.kind) {
          ae.test(ee.data) || (Ne = this._getOrReturnCtx(ee, Ne), Ve(Ne, {
            code: me.invalid_string,
            validation: "date",
            message: qe.message
          }), Pe.rD())
        } else if ("time" === qe.kind) {
          new RegExp(`^${be(qe)}$`).test(ee.data) || (Ne = this._getOrReturnCtx(ee, Ne), Ve(Ne, {
            code: me.invalid_string,
            validation: "time",
            message: qe.message
          }), Pe.rD())
        } else "duration" === qe.kind ? Be.test(ee.data) || (Ne = this._getOrReturnCtx(ee, Ne), Ve(Ne, {
          validation: "duration",
          code: me.invalid_string,
          message: qe.message
        }), Pe.rD()) : "ip" === qe.kind ? PP(ee.data, qe.version) || (Ne = this._getOrReturnCtx(ee, Ne), Ve(Ne, {
          validation: "ip",
          code: me.invalid_string,
          message: qe.message
        }), Pe.rD()) : "base64" === qe.kind ? Oe.test(ee.data) || (Ne = this._getOrReturnCtx(ee, Ne), Ve(Ne, {
          validation: "base64",
          code: me.invalid_string,
          message: qe.message
        }), Pe.rD()) : le.assertNever(qe);
        return {
          status: Pe.value,
          value: ee.data
        }
      }
      _regex(ee, Pe, Ne) {
        return this.refinement((Pe => ee.test(Pe)), {
          validation: Pe,
          code: me.invalid_string,
          ...ve.errToObj(Ne)
        })
      }
      _addCheck(ee) {
        return new NP({
          ...this._def,
          checks: [...this._def.checks, ee]
        })
      }
      email(ee) {
        return this._addCheck({
          kind: "email",
          ...ve.errToObj(ee)
        })
      }
      url(ee) {
        return this._addCheck({
          kind: "url",
          ...ve.errToObj(ee)
        })
      }
      emoji(ee) {
        return this._addCheck({
          kind: "emoji",
          ...ve.errToObj(ee)
        })
      }
      uuid(ee) {
        return this._addCheck({
          kind: "uuid",
          ...ve.errToObj(ee)
        })
      }
      nanoid(ee) {
        return this._addCheck({
          kind: "nanoid",
          ...ve.errToObj(ee)
        })
      }
      cuid(ee) {
        return this._addCheck({
          kind: "cuid",
          ...ve.errToObj(ee)
        })
      }
      cuid2(ee) {
        return this._addCheck({
          kind: "cuid2",
          ...ve.errToObj(ee)
        })
      }
      ulid(ee) {
        return this._addCheck({
          kind: "ulid",
          ...ve.errToObj(ee)
        })
      }
      base64(ee) {
        return this._addCheck({
          kind: "base64",
          ...ve.errToObj(ee)
        })
      }
      ip(ee) {
        return this._addCheck({
          kind: "ip",
          ...ve.errToObj(ee)
        })
      }
      datetime(ee) {
        var Pe, Ne;
        return "string" === typeof ee ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: ee
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === ee || void 0 === ee ? void 0 : ee.precision) ? null : null === ee || void 0 === ee ? void 0 : ee.precision,
          offset: null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.offset) && void 0 !== Pe && Pe,
          local: null !== (Ne = null === ee || void 0 === ee ? void 0 : ee.local) && void 0 !== Ne && Ne,
          ...ve.errToObj(null === ee || void 0 === ee ? void 0 : ee.message)
        })
      }
      date(ee) {
        return this._addCheck({
          kind: "date",
          message: ee
        })
      }
      time(ee) {
        return "string" === typeof ee ? this._addCheck({
          kind: "time",
          precision: null,
          message: ee
        }) : this._addCheck({
          kind: "time",
          precision: "undefined" === typeof(null === ee || void 0 === ee ? void 0 : ee.precision) ? null : null === ee || void 0 === ee ? void 0 : ee.precision,
          ...ve.errToObj(null === ee || void 0 === ee ? void 0 : ee.message)
        })
      }
      duration(ee) {
        return this._addCheck({
          kind: "duration",
          ...ve.errToObj(ee)
        })
      }
      regex(ee, Pe) {
        return this._addCheck({
          kind: "regex",
          regex: ee,
          ...ve.errToObj(Pe)
        })
      }
      includes(ee, Pe) {
        return this._addCheck({
          kind: "includes",
          value: ee,
          position: null === Pe || void 0 === Pe ? void 0 : Pe.position,
          ...ve.errToObj(null === Pe || void 0 === Pe ? void 0 : Pe.message)
        })
      }
      startsWith(ee, Pe) {
        return this._addCheck({
          kind: "startsWith",
          value: ee,
          ...ve.errToObj(Pe)
        })
      }
      endsWith(ee, Pe) {
        return this._addCheck({
          kind: "endsWith",
          value: ee,
          ...ve.errToObj(Pe)
        })
      }
      min(ee, Pe) {
        return this._addCheck({
          kind: "min",
          value: ee,
          ...ve.errToObj(Pe)
        })
      }
      max(ee, Pe) {
        return this._addCheck({
          kind: "max",
          value: ee,
          ...ve.errToObj(Pe)
        })
      }
      length(ee, Pe) {
        return this._addCheck({
          kind: "length",
          value: ee,
          ...ve.errToObj(Pe)
        })
      }
      nonempty(ee) {
        return this.min(1, ve.errToObj(ee))
      }
      trim() {
        return new NP({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new NP({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new NP({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((ee => "datetime" === ee.kind))
      }
      get isDate() {
        return !!this._def.checks.find((ee => "date" === ee.kind))
      }
      get isTime() {
        return !!this._def.checks.find((ee => "time" === ee.kind))
      }
      get isDuration() {
        return !!this._def.checks.find((ee => "duration" === ee.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((ee => "email" === ee.kind))
      }
      get isURL() {
        return !!this._def.checks.find((ee => "url" === ee.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((ee => "emoji" === ee.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((ee => "uuid" === ee.kind))
      }
      get isNANOID() {
        return !!this._def.checks.find((ee => "nanoid" === ee.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((ee => "cuid" === ee.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((ee => "cuid2" === ee.kind))
      }
      get isULID() {
        return !!this._def.checks.find((ee => "ulid" === ee.kind))
      }
      get isIP() {
        return !!this._def.checks.find((ee => "ip" === ee.kind))
      }
      get isBase64() {
        return !!this._def.checks.find((ee => "base64" === ee.kind))
      }
      get minLength() {
        let ee = null;
        for (const Pe of this._def.checks) "min" === Pe.kind && (null === ee || Pe.value > ee) && (ee = Pe.value);
        return ee
      }
      get maxLength() {
        let ee = null;
        for (const Pe of this._def.checks) "max" === Pe.kind && (null === ee || Pe.value < ee) && (ee = Pe.value);
        return ee
      }
    }

    function MP(ee, Pe) {
      const Ne = (ee.toString().split(".")[1] || "").length,
        Me = (Pe.toString().split(".")[1] || "").length,
        qe = Ne > Me ? Ne : Me;
      return parseInt(ee.toFixed(qe).replace(".", "")) % parseInt(Pe.toFixed(qe).replace(".", "")) / Math.pow(10, qe)
    }
    NP.create = ee => {
      var Pe;
      return new NP({
        checks: [],
        typeName: IP.ZodString,
        coerce: null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.coerce) && void 0 !== Pe && Pe,
        ...we(ee)
      })
    };
    class qP extends Ee {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(ee) {
        this._def.coerce && (ee.data = Number(ee.data));
        if (this._getType(ee) !== Re.number) {
          const Pe = this._getOrReturnCtx(ee);
          return Ve(Pe, {
            code: me.invalid_type,
            expected: Re.number,
            received: Pe.parsedType
          }), Se
        }
        let Pe;
        const Ne = new Fe;
        for (const Me of this._def.checks)
          if ("int" === Me.kind) le.isInteger(ee.data) || (Pe = this._getOrReturnCtx(ee, Pe), Ve(Pe, {
            code: me.invalid_type,
            expected: "integer",
            received: "float",
            message: Me.message
          }), Ne.rD());
          else if ("min" === Me.kind) {
          (Me.inclusive ? ee.data < Me.value : ee.data <= Me.value) && (Pe = this._getOrReturnCtx(ee, Pe), Ve(Pe, {
            code: me.too_small,
            minimum: Me.value,
            type: "number",
            inclusive: Me.inclusive,
            exact: !1,
            message: Me.message
          }), Ne.rD())
        } else if ("max" === Me.kind) {
          (Me.inclusive ? ee.data > Me.value : ee.data >= Me.value) && (Pe = this._getOrReturnCtx(ee, Pe), Ve(Pe, {
            code: me.too_big,
            maximum: Me.value,
            type: "number",
            inclusive: Me.inclusive,
            exact: !1,
            message: Me.message
          }), Ne.rD())
        } else "multipleOf" === Me.kind ? 0 !== MP(ee.data, Me.value) && (Pe = this._getOrReturnCtx(ee, Pe), Ve(Pe, {
          code: me.not_multiple_of,
          multipleOf: Me.value,
          message: Me.message
        }), Ne.rD()) : "finite" === Me.kind ? Number.isFinite(ee.data) || (Pe = this._getOrReturnCtx(ee, Pe), Ve(Pe, {
          code: me.not_finite,
          message: Me.message
        }), Ne.rD()) : le.assertNever(Me);
        return {
          status: Ne.value,
          value: ee.data
        }
      }
      gte(ee, Pe) {
        return this.setLimit("min", ee, !0, ve.toString(Pe))
      }
      gt(ee, Pe) {
        return this.setLimit("min", ee, !1, ve.toString(Pe))
      }
      lte(ee, Pe) {
        return this.setLimit("max", ee, !0, ve.toString(Pe))
      }
      lt(ee, Pe) {
        return this.setLimit("max", ee, !1, ve.toString(Pe))
      }
      setLimit(ee, Pe, Ne, Me) {
        return new qP({
          ...this._def,
          checks: [...this._def.checks, {
            kind: ee,
            value: Pe,
            inclusive: Ne,
            message: ve.toString(Me)
          }]
        })
      }
      _addCheck(ee) {
        return new qP({
          ...this._def,
          checks: [...this._def.checks, ee]
        })
      }
      int(ee) {
        return this._addCheck({
          kind: "int",
          message: ve.toString(ee)
        })
      }
      positive(ee) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: ve.toString(ee)
        })
      }
      negative(ee) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: ve.toString(ee)
        })
      }
      nonpositive(ee) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: ve.toString(ee)
        })
      }
      nonnegative(ee) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: ve.toString(ee)
        })
      }
      multipleOf(ee, Pe) {
        return this._addCheck({
          kind: "multipleOf",
          value: ee,
          message: ve.toString(Pe)
        })
      }
      finite(ee) {
        return this._addCheck({
          kind: "finite",
          message: ve.toString(ee)
        })
      }
      safe(ee) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: ve.toString(ee)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: ve.toString(ee)
        })
      }
      get minValue() {
        let ee = null;
        for (const Pe of this._def.checks) "min" === Pe.kind && (null === ee || Pe.value > ee) && (ee = Pe.value);
        return ee
      }
      get maxValue() {
        let ee = null;
        for (const Pe of this._def.checks) "max" === Pe.kind && (null === ee || Pe.value < ee) && (ee = Pe.value);
        return ee
      }
      get isInt() {
        return !!this._def.checks.find((ee => "int" === ee.kind || "multipleOf" === ee.kind && le.isInteger(ee.value)))
      }
      get isFinite() {
        let ee = null,
          Pe = null;
        for (const Ne of this._def.checks) {
          if ("finite" === Ne.kind || "int" === Ne.kind || "multipleOf" === Ne.kind) return !0;
          "min" === Ne.kind ? (null === Pe || Ne.value > Pe) && (Pe = Ne.value) : "max" === Ne.kind && (null === ee || Ne.value < ee) && (ee = Ne.value)
        }
        return Number.isFinite(Pe) && Number.isFinite(ee)
      }
    }
    qP.create = ee => new qP({
      checks: [],
      typeName: IP.ZodNumber,
      coerce: (null === ee || void 0 === ee ? void 0 : ee.coerce) || !1,
      ...we(ee)
    });
    class yP extends Ee {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(ee) {
        this._def.coerce && (ee.data = BigInt(ee.data));
        if (this._getType(ee) !== Re.bigint) {
          const Pe = this._getOrReturnCtx(ee);
          return Ve(Pe, {
            code: me.invalid_type,
            expected: Re.bigint,
            received: Pe.parsedType
          }), Se
        }
        let Pe;
        const Ne = new Fe;
        for (const Me of this._def.checks)
          if ("min" === Me.kind) {
            (Me.inclusive ? ee.data < Me.value : ee.data <= Me.value) && (Pe = this._getOrReturnCtx(ee, Pe), Ve(Pe, {
              code: me.too_small,
              type: "bigint",
              minimum: Me.value,
              inclusive: Me.inclusive,
              message: Me.message
            }), Ne.rD())
          } else if ("max" === Me.kind) {
          (Me.inclusive ? ee.data > Me.value : ee.data >= Me.value) && (Pe = this._getOrReturnCtx(ee, Pe), Ve(Pe, {
            code: me.too_big,
            type: "bigint",
            maximum: Me.value,
            inclusive: Me.inclusive,
            message: Me.message
          }), Ne.rD())
        } else "multipleOf" === Me.kind ? ee.data % Me.value !== BigInt(0) && (Pe = this._getOrReturnCtx(ee, Pe), Ve(Pe, {
          code: me.not_multiple_of,
          multipleOf: Me.value,
          message: Me.message
        }), Ne.rD()) : le.assertNever(Me);
        return {
          status: Ne.value,
          value: ee.data
        }
      }
      gte(ee, Pe) {
        return this.setLimit("min", ee, !0, ve.toString(Pe))
      }
      gt(ee, Pe) {
        return this.setLimit("min", ee, !1, ve.toString(Pe))
      }
      lte(ee, Pe) {
        return this.setLimit("max", ee, !0, ve.toString(Pe))
      }
      lt(ee, Pe) {
        return this.setLimit("max", ee, !1, ve.toString(Pe))
      }
      setLimit(ee, Pe, Ne, Me) {
        return new yP({
          ...this._def,
          checks: [...this._def.checks, {
            kind: ee,
            value: Pe,
            inclusive: Ne,
            message: ve.toString(Me)
          }]
        })
      }
      _addCheck(ee) {
        return new yP({
          ...this._def,
          checks: [...this._def.checks, ee]
        })
      }
      positive(ee) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: ve.toString(ee)
        })
      }
      negative(ee) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: ve.toString(ee)
        })
      }
      nonpositive(ee) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: ve.toString(ee)
        })
      }
      nonnegative(ee) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: ve.toString(ee)
        })
      }
      multipleOf(ee, Pe) {
        return this._addCheck({
          kind: "multipleOf",
          value: ee,
          message: ve.toString(Pe)
        })
      }
      get minValue() {
        let ee = null;
        for (const Pe of this._def.checks) "min" === Pe.kind && (null === ee || Pe.value > ee) && (ee = Pe.value);
        return ee
      }
      get maxValue() {
        let ee = null;
        for (const Pe of this._def.checks) "max" === Pe.kind && (null === ee || Pe.value < ee) && (ee = Pe.value);
        return ee
      }
    }
    yP.create = ee => {
      var Pe;
      return new yP({
        checks: [],
        typeName: IP.ZodBigInt,
        coerce: null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.coerce) && void 0 !== Pe && Pe,
        ...we(ee)
      })
    };
    class YP extends Ee {
      _parse(ee) {
        this._def.coerce && (ee.data = Boolean(ee.data));
        if (this._getType(ee) !== Re.boolean) {
          const Pe = this._getOrReturnCtx(ee);
          return Ve(Pe, {
            code: me.invalid_type,
            expected: Re.boolean,
            received: Pe.parsedType
          }), Se
        }
        return je(ee.data)
      }
    }
    YP.create = ee => new YP({
      typeName: IP.ZodBoolean,
      coerce: (null === ee || void 0 === ee ? void 0 : ee.coerce) || !1,
      ...we(ee)
    });
    class tP extends Ee {
      _parse(ee) {
        this._def.coerce && (ee.data = new Date(ee.data));
        if (this._getType(ee) !== Re.date) {
          const Pe = this._getOrReturnCtx(ee);
          return Ve(Pe, {
            code: me.invalid_type,
            expected: Re.date,
            received: Pe.parsedType
          }), Se
        }
        if (isNaN(ee.data.getTime())) {
          return Ve(this._getOrReturnCtx(ee), {
            code: me.invalid_date
          }), Se
        }
        const Pe = new Fe;
        let Ne;
        for (const Me of this._def.checks) "min" === Me.kind ? ee.data.getTime() < Me.value && (Ne = this._getOrReturnCtx(ee, Ne), Ve(Ne, {
          code: me.too_small,
          message: Me.message,
          inclusive: !0,
          exact: !1,
          minimum: Me.value,
          type: "date"
        }), Pe.rD()) : "max" === Me.kind ? ee.data.getTime() > Me.value && (Ne = this._getOrReturnCtx(ee, Ne), Ve(Ne, {
          code: me.too_big,
          message: Me.message,
          inclusive: !0,
          exact: !1,
          maximum: Me.value,
          type: "date"
        }), Pe.rD()) : le.assertNever(Me);
        return {
          status: Pe.value,
          value: new Date(ee.data.getTime())
        }
      }
      _addCheck(ee) {
        return new tP({
          ...this._def,
          checks: [...this._def.checks, ee]
        })
      }
      min(ee, Pe) {
        return this._addCheck({
          kind: "min",
          value: ee.getTime(),
          message: ve.toString(Pe)
        })
      }
      max(ee, Pe) {
        return this._addCheck({
          kind: "max",
          value: ee.getTime(),
          message: ve.toString(Pe)
        })
      }
      get minDate() {
        let ee = null;
        for (const Pe of this._def.checks) "min" === Pe.kind && (null === ee || Pe.value > ee) && (ee = Pe.value);
        return null != ee ? new Date(ee) : null
      }
      get maxDate() {
        let ee = null;
        for (const Pe of this._def.checks) "max" === Pe.kind && (null === ee || Pe.value < ee) && (ee = Pe.value);
        return null != ee ? new Date(ee) : null
      }
    }
    tP.create = ee => new tP({
      checks: [],
      coerce: (null === ee || void 0 === ee ? void 0 : ee.coerce) || !1,
      typeName: IP.ZodDate,
      ...we(ee)
    });
    class lP extends Ee {
      _parse(ee) {
        if (this._getType(ee) !== Re.symbol) {
          const Pe = this._getOrReturnCtx(ee);
          return Ve(Pe, {
            code: me.invalid_type,
            expected: Re.symbol,
            received: Pe.parsedType
          }), Se
        }
        return je(ee.data)
      }
    }
    lP.create = ee => new lP({
      typeName: IP.ZodSymbol,
      ...we(ee)
    });
    class sP extends Ee {
      _parse(ee) {
        if (this._getType(ee) !== Re.undefined) {
          const Pe = this._getOrReturnCtx(ee);
          return Ve(Pe, {
            code: me.invalid_type,
            expected: Re.undefined,
            received: Pe.parsedType
          }), Se
        }
        return je(ee.data)
      }
    }
    sP.create = ee => new sP({
      typeName: IP.ZodUndefined,
      ...we(ee)
    });
    class QP extends Ee {
      _parse(ee) {
        if (this._getType(ee) !== Re.null) {
          const Pe = this._getOrReturnCtx(ee);
          return Ve(Pe, {
            code: me.invalid_type,
            expected: Re.null,
            received: Pe.parsedType
          }), Se
        }
        return je(ee.data)
      }
    }
    QP.create = ee => new QP({
      typeName: IP.ZodNull,
      ...we(ee)
    });
    class xP extends Ee {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(ee) {
        return je(ee.data)
      }
    }
    xP.create = ee => new xP({
      typeName: IP.ZodAny,
      ...we(ee)
    });
    class RP extends Ee {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(ee) {
        return je(ee.data)
      }
    }
    RP.create = ee => new RP({
      typeName: IP.ZodUnknown,
      ...we(ee)
    });
    class LP extends Ee {
      _parse(ee) {
        const Pe = this._getOrReturnCtx(ee);
        return Ve(Pe, {
          code: me.invalid_type,
          expected: Re.never,
          received: Pe.parsedType
        }), Se
      }
    }
    LP.create = ee => new LP({
      typeName: IP.ZodNever,
      ...we(ee)
    });
    class mP extends Ee {
      _parse(ee) {
        if (this._getType(ee) !== Re.undefined) {
          const Pe = this._getOrReturnCtx(ee);
          return Ve(Pe, {
            code: me.invalid_type,
            expected: Re.void,
            received: Pe.parsedType
          }), Se
        }
        return je(ee.data)
      }
    }
    mP.create = ee => new mP({
      typeName: IP.ZodVoid,
      ...we(ee)
    });
    class hP extends Ee {
      _parse(ee) {
        const {
          ctx: Pe,
          status: Ne
        } = this._processInputParams(ee), Me = this._def;
        if (Pe.parsedType !== Re.array) return Ve(Pe, {
          code: me.invalid_type,
          expected: Re.array,
          received: Pe.parsedType
        }), Se;
        if (null !== Me.exactLength) {
          const ee = Pe.data.length > Me.exactLength.value,
            qe = Pe.data.length < Me.exactLength.value;
          (ee || qe) && (Ve(Pe, {
            code: ee ? me.too_big : me.too_small,
            minimum: qe ? Me.exactLength.value : void 0,
            maximum: ee ? Me.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: Me.exactLength.message
          }), Ne.rD())
        }
        if (null !== Me.minLength && Pe.data.length < Me.minLength.value && (Ve(Pe, {
            code: me.too_small,
            minimum: Me.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: Me.minLength.message
          }), Ne.rD()), null !== Me.maxLength && Pe.data.length > Me.maxLength.value && (Ve(Pe, {
            code: me.too_big,
            maximum: Me.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: Me.maxLength.message
          }), Ne.rD()), Pe.common.async) return Promise.all([...Pe.data].map(((ee, Ne) => Me.type._parseAsync(new ne(Pe, ee, Pe.path, Ne))))).then((ee => Fe.mergeArray(Ne, ee)));
        const qe = [...Pe.data].map(((ee, Ne) => Me.type._parseSync(new ne(Pe, ee, Pe.path, Ne))));
        return Fe.mergeArray(Ne, qe)
      }
      get element() {
        return this._def.type
      }
      min(ee, Pe) {
        return new hP({
          ...this._def,
          minLength: {
            value: ee,
            message: ve.toString(Pe)
          }
        })
      }
      max(ee, Pe) {
        return new hP({
          ...this._def,
          maxLength: {
            value: ee,
            message: ve.toString(Pe)
          }
        })
      }
      length(ee, Pe) {
        return new hP({
          ...this._def,
          exactLength: {
            value: ee,
            message: ve.toString(Pe)
          }
        })
      }
      nonempty(ee) {
        return this.min(1, ee)
      }
    }

    function uP(ee) {
      if (ee instanceof HP) {
        const Pe = {};
        for (const Ne in ee.shape) {
          const Me = ee.shape[Ne];
          Pe[Ne] = UP.create(uP(Me))
        }
        return new HP({
          ...ee._def,
          shape: () => Pe
        })
      }
      return ee instanceof hP ? new hP({
        ...ee._def,
        type: uP(ee.element)
      }) : ee instanceof UP ? UP.create(uP(ee.unwrap())) : ee instanceof wP ? wP.create(uP(ee.unwrap())) : ee instanceof ZP ? ZP.create(ee.items.map((ee => uP(ee)))) : ee
    }
    hP.create = (ee, Pe) => new hP({
      type: ee,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: IP.ZodArray,
      ...we(Pe)
    });
    class HP extends Ee {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const ee = this._def.shape(),
          Pe = le.objectKeys(ee);
        return this._cached = {
          shape: ee,
          keys: Pe
        }
      }
      _parse(ee) {
        if (this._getType(ee) !== Re.object) {
          const Pe = this._getOrReturnCtx(ee);
          return Ve(Pe, {
            code: me.invalid_type,
            expected: Re.object,
            received: Pe.parsedType
          }), Se
        }
        const {
          status: Pe,
          ctx: Ne
        } = this._processInputParams(ee), {
          shape: Me,
          keys: qe
        } = this._getCached(), ye = [];
        if (!(this._def.catchall instanceof LP && "strip" === this._def.unknownKeys))
          for (const te in Ne.data) qe.includes(te) || ye.push(te);
        const Ye = [];
        for (const te of qe) {
          const ee = Me[te],
            Pe = Ne.data[te];
          Ye.push({
            key: {
              status: "valid",
              value: te
            },
            value: ee._parse(new ne(Ne, Pe, Ne.path, te)),
            alwaysSet: te in Ne.data
          })
        }
        if (this._def.catchall instanceof LP) {
          const ee = this._def.unknownKeys;
          if ("passthrough" === ee)
            for (const Pe of ye) Ye.push({
              key: {
                status: "valid",
                value: Pe
              },
              value: {
                status: "valid",
                value: Ne.data[Pe]
              }
            });
          else if ("strict" === ee) ye.length > 0 && (Ve(Ne, {
            code: me.unrecognized_keys,
            keys: ye
          }), Pe.rD());
          else if ("strip" !== ee) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const ee = this._def.catchall;
          for (const Pe of ye) {
            const Me = Ne.data[Pe];
            Ye.push({
              key: {
                status: "valid",
                value: Pe
              },
              value: ee._parse(new ne(Ne, Me, Ne.path, Pe)),
              alwaysSet: Pe in Ne.data
            })
          }
        }
        return Ne.common.async ? Promise.resolve().then((async () => {
          const ee = [];
          for (const Pe of Ye) {
            const Ne = await Pe.key,
              Me = await Pe.value;
            ee.push({
              key: Ne,
              value: Me,
              alwaysSet: Pe.alwaysSet
            })
          }
          return ee
        })).then((ee => Fe.mergeObjectSync(Pe, ee))) : Fe.mergeObjectSync(Pe, Ye)
      }
      get shape() {
        return this._def.shape()
      }
      strict(ee) {
        return ve.errToObj, new HP({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== ee ? {
            errorMap: (Pe, Ne) => {
              var Me, qe, ye, Ye;
              const te = null !== (ye = null === (qe = (Me = this._def).errorMap) || void 0 === qe ? void 0 : qe.call(Me, Pe, Ne).message) && void 0 !== ye ? ye : Ne.defaultError;
              return "unrecognized_keys" === Pe.code ? {
                message: null !== (Ye = ve.errToObj(ee).message) && void 0 !== Ye ? Ye : te
              } : {
                message: te
              }
            }
          } : {}
        })
      }
      strip() {
        return new HP({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new HP({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(ee) {
        return new HP({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...ee
          })
        })
      }
      merge(ee) {
        return new HP({
          unknownKeys: ee._def.unknownKeys,
          catchall: ee._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...ee._def.shape()
          }),
          typeName: IP.ZodObject
        })
      }
      setKey(ee, Pe) {
        return this.augment({
          [ee]: Pe
        })
      }
      catchall(ee) {
        return new HP({
          ...this._def,
          catchall: ee
        })
      }
      JL(ee) {
        const Pe = {};
        return le.objectKeys(ee).forEach((Ne => {
          ee[Ne] && this.shape[Ne] && (Pe[Ne] = this.shape[Ne])
        })), new HP({
          ...this._def,
          shape: () => Pe
        })
      }
      omit(ee) {
        const Pe = {};
        return le.objectKeys(this.shape).forEach((Ne => {
          ee[Ne] || (Pe[Ne] = this.shape[Ne])
        })), new HP({
          ...this._def,
          shape: () => Pe
        })
      }
      deepPartial() {
        return uP(this)
      }
      partial(ee) {
        const Pe = {};
        return le.objectKeys(this.shape).forEach((Ne => {
          const Me = this.shape[Ne];
          ee && !ee[Ne] ? Pe[Ne] = Me : Pe[Ne] = Me.optional()
        })), new HP({
          ...this._def,
          shape: () => Pe
        })
      }
      required(ee) {
        const Pe = {};
        return le.objectKeys(this.shape).forEach((Ne => {
          if (ee && !ee[Ne]) Pe[Ne] = this.shape[Ne];
          else {
            let ee = this.shape[Ne];
            for (; ee instanceof UP;) ee = ee._def.innerType;
            Pe[Ne] = ee
          }
        })), new HP({
          ...this._def,
          shape: () => Pe
        })
      }
      keyof() {
        return JP(le.objectKeys(this.shape))
      }
    }
    HP.create = (ee, Pe) => new HP({
      shape: () => ee,
      unknownKeys: "strip",
      catchall: LP.create(),
      typeName: IP.ZodObject,
      ...we(Pe)
    }), HP.strictCreate = (ee, Pe) => new HP({
      shape: () => ee,
      unknownKeys: "strict",
      catchall: LP.create(),
      typeName: IP.ZodObject,
      ...we(Pe)
    }), HP.lazycreate = (ee, Pe) => new HP({
      shape: ee,
      unknownKeys: "strip",
      catchall: LP.create(),
      typeName: IP.ZodObject,
      ...we(Pe)
    });
    class XP extends Ee {
      _parse(ee) {
        const {
          ctx: Pe
        } = this._processInputParams(ee), Ne = this._def.options;
        if (Pe.common.async) return Promise.all(Ne.map((async ee => {
          const Ne = {
            ...Pe,
            common: {
              ...Pe.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await ee._parseAsync({
              data: Pe.data,
              path: Pe.path,
              parent: Ne
            }),
            ctx: Ne
          }
        }))).then((function(ee) {
          for (const Pe of ee)
            if ("valid" === Pe.result.status) return Pe.result;
          for (const Me of ee)
            if ("rD" === Me.result.status) return Pe.common.issues.push(...Me.ctx.common.issues), Me.result;
          const Ne = ee.map((ee => new he(ee.ctx.common.issues)));
          return Ve(Pe, {
            code: me.invalid_union,
            unionErrors: Ne
          }), Se
        }));
        {
          let ee;
          const Me = [];
          for (const ye of Ne) {
            const Ne = {
                ...Pe,
                common: {
                  ...Pe.common,
                  issues: []
                },
                parent: null
              },
              qe = ye._parseSync({
                data: Pe.data,
                path: Pe.path,
                parent: Ne
              });
            if ("valid" === qe.status) return qe;
            "rD" !== qe.status || ee || (ee = {
              result: qe,
              ctx: Ne
            }), Ne.common.issues.length && Me.push(Ne.common.issues)
          }
          if (ee) return Pe.common.issues.push(...ee.ctx.common.issues), ee.result;
          const qe = Me.map((ee => new he(ee)));
          return Ve(Pe, {
            code: me.invalid_union,
            unionErrors: qe
          }), Se
        }
      }
      get options() {
        return this._def.options
      }
    }
    XP.create = (ee, Pe) => new XP({
      options: ee,
      typeName: IP.ZodUnion,
      ...we(Pe)
    });
    const dP = ee => ee instanceof kP ? dP(ee.schema) : ee instanceof nP ? dP(ee.innerType()) : ee instanceof DP ? [ee.value] : ee instanceof vP ? ee.options : ee instanceof pP ? le.objectValues(ee.enum) : ee instanceof EP ? dP(ee._def.innerType) : ee instanceof sP ? [void 0] : ee instanceof QP ? [null] : ee instanceof UP ? [void 0, ...dP(ee.unwrap())] : ee instanceof wP ? [null, ...dP(ee.unwrap())] : ee instanceof GP || ee instanceof BP ? dP(ee.unwrap()) : ee instanceof TP ? dP(ee._def.innerType) : [];
    class VP extends Ee {
      _parse(ee) {
        const {
          ctx: Pe
        } = this._processInputParams(ee);
        if (Pe.parsedType !== Re.object) return Ve(Pe, {
          code: me.invalid_type,
          expected: Re.object,
          received: Pe.parsedType
        }), Se;
        const Ne = this.discriminator,
          Me = Pe.data[Ne],
          qe = this.optionsMap.get(Me);
        return qe ? Pe.common.async ? qe._parseAsync({
          data: Pe.data,
          path: Pe.path,
          parent: Pe
        }) : qe._parseSync({
          data: Pe.data,
          path: Pe.path,
          parent: Pe
        }) : (Ve(Pe, {
          code: me.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [Ne]
        }), Se)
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
      static create(ee, Pe, Ne) {
        const Me = new Map;
        for (const qe of Pe) {
          const Pe = dP(qe.shape[ee]);
          if (!Pe.length) throw new Error(`A discriminator value for key \`${ee}\` could not be extracted from all schema options`);
          for (const Ne of Pe) {
            if (Me.has(Ne)) throw new Error(`Discriminator property ${String(ee)} has duplicate value ${String(Ne)}`);
            Me.set(Ne, qe)
          }
        }
        return new VP({
          typeName: IP.ZodDiscriminatedUnion,
          discriminator: ee,
          options: Pe,
          optionsMap: Me,
          ...we(Ne)
        })
      }
    }

    function FP(ee, Pe) {
      const Ne = Le(ee),
        Me = Le(Pe);
      if (ee === Pe) return {
        valid: !0,
        data: ee
      };
      if (Ne === Re.object && Me === Re.object) {
        const Ne = le.objectKeys(Pe),
          Me = le.objectKeys(ee).filter((ee => -1 !== Ne.indexOf(ee))),
          qe = {
            ...ee,
            ...Pe
          };
        for (const ye of Me) {
          const Ne = FP(ee[ye], Pe[ye]);
          if (!Ne.valid) return {
            valid: !1
          };
          qe[ye] = Ne.data
        }
        return {
          valid: !0,
          data: qe
        }
      }
      if (Ne === Re.array && Me === Re.array) {
        if (ee.length !== Pe.length) return {
          valid: !1
        };
        const Ne = [];
        for (let Me = 0; Me < ee.length; Me++) {
          const qe = FP(ee[Me], Pe[Me]);
          if (!qe.valid) return {
            valid: !1
          };
          Ne.push(qe.data)
        }
        return {
          valid: !0,
          data: Ne
        }
      }
      return Ne === Re.date && Me === Re.date && +ee === +Pe ? {
        valid: !0,
        data: ee
      } : {
        valid: !1
      }
    }
    class SP extends Ee {
      _parse(ee) {
        const {
          status: Pe,
          ctx: Ne
        } = this._processInputParams(ee), Me = (ee, Me) => {
          if (Ke(ee) || Ke(Me)) return Se;
          const qe = FP(ee.value, Me.value);
          return qe.valid ? ((ze(ee) || ze(Me)) && Pe.rD(), {
            status: Pe.value,
            value: qe.data
          }) : (Ve(Ne, {
            code: me.invalid_intersection_types
          }), Se)
        };
        return Ne.common.async ? Promise.all([this._def.left._parseAsync({
          data: Ne.data,
          path: Ne.path,
          parent: Ne
        }), this._def.right._parseAsync({
          data: Ne.data,
          path: Ne.path,
          parent: Ne
        })]).then((ee => {
          let [Pe, Ne] = ee;
          return Me(Pe, Ne)
        })) : Me(this._def.left._parseSync({
          data: Ne.data,
          path: Ne.path,
          parent: Ne
        }), this._def.right._parseSync({
          data: Ne.data,
          path: Ne.path,
          parent: Ne
        }))
      }
    }
    SP.create = (ee, Pe, Ne) => new SP({
      left: ee,
      right: Pe,
      typeName: IP.ZodIntersection,
      ...we(Ne)
    });
    class ZP extends Ee {
      _parse(ee) {
        const {
          status: Pe,
          ctx: Ne
        } = this._processInputParams(ee);
        if (Ne.parsedType !== Re.array) return Ve(Ne, {
          code: me.invalid_type,
          expected: Re.array,
          received: Ne.parsedType
        }), Se;
        if (Ne.data.length < this._def.items.length) return Ve(Ne, {
          code: me.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), Se;
        !this._def.rest && Ne.data.length > this._def.items.length && (Ve(Ne, {
          code: me.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), Pe.rD());
        const Me = [...Ne.data].map(((ee, Pe) => {
          const Me = this._def.items[Pe] || this._def.rest;
          return Me ? Me._parse(new ne(Ne, ee, Ne.path, Pe)) : null
        })).filter((ee => !!ee));
        return Ne.common.async ? Promise.all(Me).then((ee => Fe.mergeArray(Pe, ee))) : Fe.mergeArray(Pe, Me)
      }
      get items() {
        return this._def.items
      }
      rest(ee) {
        return new ZP({
          ...this._def,
          rest: ee
        })
      }
    }
    ZP.create = (ee, Pe) => {
      if (!Array.isArray(ee)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new ZP({
        items: ee,
        typeName: IP.ZodTuple,
        rest: null,
        ...we(Pe)
      })
    };
    class jP extends Ee {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(ee) {
        const {
          status: Pe,
          ctx: Ne
        } = this._processInputParams(ee);
        if (Ne.parsedType !== Re.object) return Ve(Ne, {
          code: me.invalid_type,
          expected: Re.object,
          received: Ne.parsedType
        }), Se;
        const Me = [],
          qe = this._def.keyType,
          ye = this._def.valueType;
        for (const Ye in Ne.data) Me.push({
          key: qe._parse(new ne(Ne, Ye, Ne.path, Ye)),
          value: ye._parse(new ne(Ne, Ne.data[Ye], Ne.path, Ye)),
          alwaysSet: Ye in Ne.data
        });
        return Ne.common.async ? Fe.mergeObjectAsync(Pe, Me) : Fe.mergeObjectSync(Pe, Me)
      }
      get element() {
        return this._def.valueType
      }
      static create(ee, Pe, Ne) {
        return new jP(Pe instanceof Ee ? {
          keyType: ee,
          valueType: Pe,
          typeName: IP.ZodRecord,
          ...we(Ne)
        } : {
          keyType: NP.create(),
          valueType: ee,
          typeName: IP.ZodRecord,
          ...we(Pe)
        })
      }
    }
    class KP extends Ee {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(ee) {
        const {
          status: Pe,
          ctx: Ne
        } = this._processInputParams(ee);
        if (Ne.parsedType !== Re.map) return Ve(Ne, {
          code: me.invalid_type,
          expected: Re.map,
          received: Ne.parsedType
        }), Se;
        const Me = this._def.keyType,
          qe = this._def.valueType,
          ye = [...Ne.data.entries()].map(((ee, Pe) => {
            let [ye, Ye] = ee;
            return {
              key: Me._parse(new ne(Ne, ye, Ne.path, [Pe, "key"])),
              value: qe._parse(new ne(Ne, Ye, Ne.path, [Pe, "value"]))
            }
          }));
        if (Ne.common.async) {
          const ee = new Map;
          return Promise.resolve().then((async () => {
            for (const Ne of ye) {
              const Me = await Ne.key,
                qe = await Ne.value;
              if ("aborted" === Me.status || "aborted" === qe.status) return Se;
              "rD" !== Me.status && "rD" !== qe.status || Pe.rD(), ee.set(Me.value, qe.value)
            }
            return {
              status: Pe.value,
              value: ee
            }
          }))
        } {
          const ee = new Map;
          for (const Ne of ye) {
            const Me = Ne.key,
              qe = Ne.value;
            if ("aborted" === Me.status || "aborted" === qe.status) return Se;
            "rD" !== Me.status && "rD" !== qe.status || Pe.rD(), ee.set(Me.value, qe.value)
          }
          return {
            status: Pe.value,
            value: ee
          }
        }
      }
    }
    KP.create = (ee, Pe, Ne) => new KP({
      valueType: Pe,
      keyType: ee,
      typeName: IP.ZodMap,
      ...we(Ne)
    });
    class zP extends Ee {
      _parse(ee) {
        const {
          status: Pe,
          ctx: Ne
        } = this._processInputParams(ee);
        if (Ne.parsedType !== Re.set) return Ve(Ne, {
          code: me.invalid_type,
          expected: Re.set,
          received: Ne.parsedType
        }), Se;
        const Me = this._def;
        null !== Me.minSize && Ne.data.size < Me.minSize.value && (Ve(Ne, {
          code: me.too_small,
          minimum: Me.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: Me.minSize.message
        }), Pe.rD()), null !== Me.maxSize && Ne.data.size > Me.maxSize.value && (Ve(Ne, {
          code: me.too_big,
          maximum: Me.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: Me.maxSize.message
        }), Pe.rD());
        const qe = this._def.valueType;

        function ye(ee) {
          const Ne = new Set;
          for (const Me of ee) {
            if ("aborted" === Me.status) return Se;
            "rD" === Me.status && Pe.rD(), Ne.add(Me.value)
          }
          return {
            status: Pe.value,
            value: Ne
          }
        }
        const Ye = [...Ne.data.values()].map(((ee, Pe) => qe._parse(new ne(Ne, ee, Ne.path, Pe))));
        return Ne.common.async ? Promise.all(Ye).then((ee => ye(ee))) : ye(Ye)
      }
      min(ee, Pe) {
        return new zP({
          ...this._def,
          minSize: {
            value: ee,
            message: ve.toString(Pe)
          }
        })
      }
      max(ee, Pe) {
        return new zP({
          ...this._def,
          maxSize: {
            value: ee,
            message: ve.toString(Pe)
          }
        })
      }
      size(ee, Pe) {
        return this.min(ee, Pe).max(ee, Pe)
      }
      nonempty(ee) {
        return this.min(1, ee)
      }
    }
    zP.create = (ee, Pe) => new zP({
      valueType: ee,
      minSize: null,
      maxSize: null,
      typeName: IP.ZodSet,
      ...we(Pe)
    });
    class WP extends Ee {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(ee) {
        const {
          ctx: Pe
        } = this._processInputParams(ee);
        if (Pe.parsedType !== Re.function) return Ve(Pe, {
          code: me.invalid_type,
          expected: Re.function,
          received: Pe.parsedType
        }), Se;

        function Ne(ee, Ne) {
          return de({
            data: ee,
            path: Pe.path,
            errorMaps: [Pe.common.contextualErrorMap, Pe.schemaErrorMap, Xe(), ue].filter((ee => !!ee)),
            issueData: {
              code: me.invalid_arguments,
              argumentsError: Ne
            }
          })
        }

        function Me(ee, Ne) {
          return de({
            data: ee,
            path: Pe.path,
            errorMaps: [Pe.common.contextualErrorMap, Pe.schemaErrorMap, Xe(), ue].filter((ee => !!ee)),
            issueData: {
              code: me.invalid_return_type,
              returnTypeError: Ne
            }
          })
        }
        const qe = {
            errorMap: Pe.common.contextualErrorMap
          },
          ye = Pe.data;
        if (this._def.returns instanceof AP) {
          const ee = this;
          return je((async function() {
            for (var Pe = arguments.length, Ye = new Array(Pe), te = 0; te < Pe; te++) Ye[te] = arguments[te];
            const le = new he([]),
              se = await ee._def.args.parseAsync(Ye, qe).catch((ee => {
                throw le.addIssue(Ne(Ye, ee)), le
              })),
              Qe = await Reflect.apply(ye, this, se);
            return await ee._def.returns._def.type.parseAsync(Qe, qe).catch((ee => {
              throw le.addIssue(Me(Qe, ee)), le
            }))
          }))
        } {
          const ee = this;
          return je((function() {
            for (var Pe = arguments.length, Ye = new Array(Pe), te = 0; te < Pe; te++) Ye[te] = arguments[te];
            const le = ee._def.args.safeParse(Ye, qe);
            if (!le.success) throw new he([Ne(Ye, le.error)]);
            const se = Reflect.apply(ye, this, le.data),
              Qe = ee._def.returns.safeParse(se, qe);
            if (!Qe.success) throw new he([Me(se, Qe.error)]);
            return Qe.data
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
        for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
        return new WP({
          ...this._def,
          args: ZP.create(Pe).rest(RP.create())
        })
      }
      returns(ee) {
        return new WP({
          ...this._def,
          returns: ee
        })
      }
      implement(ee) {
        return this.parse(ee)
      }
      strictImplement(ee) {
        return this.parse(ee)
      }
      static create(ee, Pe, Ne) {
        return new WP({
          args: ee || ZP.create([]).rest(RP.create()),
          returns: Pe || RP.create(),
          typeName: IP.ZodFunction,
          ...we(Ne)
        })
      }
    }
    class kP extends Ee {
      get schema() {
        return this._def.getter()
      }
      _parse(ee) {
        const {
          ctx: Pe
        } = this._processInputParams(ee);
        return this._def.getter()._parse({
          data: Pe.data,
          path: Pe.path,
          parent: Pe
        })
      }
    }
    kP.create = (ee, Pe) => new kP({
      getter: ee,
      typeName: IP.ZodLazy,
      ...we(Pe)
    });
    class DP extends Ee {
      _parse(ee) {
        if (ee.data !== this._def.value) {
          const Pe = this._getOrReturnCtx(ee);
          return Ve(Pe, {
            received: Pe.data,
            code: me.invalid_literal,
            expected: this._def.value
          }), Se
        }
        return {
          status: "valid",
          value: ee.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function JP(ee, Pe) {
      return new vP({
        values: ee,
        typeName: IP.ZodEnum,
        ...we(Pe)
      })
    }
    DP.create = (ee, Pe) => new DP({
      value: ee,
      typeName: IP.ZodLiteral,
      ...we(Pe)
    });
    class vP extends Ee {
      constructor() {
        super(...arguments), pe.set(this, void 0)
      }
      _parse(ee) {
        if ("string" !== typeof ee.data) {
          const Pe = this._getOrReturnCtx(ee),
            Ne = this._def.values;
          return Ve(Pe, {
            expected: le.joinValues(Ne),
            received: Pe.parsedType,
            code: me.invalid_type
          }), Se
        }
        if (De(this, pe) || Je(this, pe, new Set(this._def.values)), !De(this, pe).has(ee.data)) {
          const Pe = this._getOrReturnCtx(ee),
            Ne = this._def.values;
          return Ve(Pe, {
            received: Pe.data,
            code: me.invalid_enum_value,
            options: Ne
          }), Se
        }
        return je(ee.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const ee = {};
        for (const Pe of this._def.values) ee[Pe] = Pe;
        return ee
      }
      get Values() {
        const ee = {};
        for (const Pe of this._def.values) ee[Pe] = Pe;
        return ee
      }
      get Enum() {
        const ee = {};
        for (const Pe of this._def.values) ee[Pe] = Pe;
        return ee
      }
      extract(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return vP.create(ee, {
          ...this._def,
          ...Pe
        })
      }
      exclude(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return vP.create(this.options.filter((Pe => !ee.includes(Pe))), {
          ...this._def,
          ...Pe
        })
      }
    }
    pe = new WeakMap, vP.create = JP;
    class pP extends Ee {
      constructor() {
        super(...arguments), Ae.set(this, void 0)
      }
      _parse(ee) {
        const Pe = le.getValidEnumValues(this._def.values),
          Ne = this._getOrReturnCtx(ee);
        if (Ne.parsedType !== Re.string && Ne.parsedType !== Re.number) {
          const ee = le.objectValues(Pe);
          return Ve(Ne, {
            expected: le.joinValues(ee),
            received: Ne.parsedType,
            code: me.invalid_type
          }), Se
        }
        if (De(this, Ae) || Je(this, Ae, new Set(le.getValidEnumValues(this._def.values))), !De(this, Ae).has(ee.data)) {
          const ee = le.objectValues(Pe);
          return Ve(Ne, {
            received: Ne.data,
            code: me.invalid_enum_value,
            options: ee
          }), Se
        }
        return je(ee.data)
      }
      get enum() {
        return this._def.values
      }
    }
    Ae = new WeakMap, pP.create = (ee, Pe) => new pP({
      values: ee,
      typeName: IP.ZodNativeEnum,
      ...we(Pe)
    });
    class AP extends Ee {
      unwrap() {
        return this._def.type
      }
      _parse(ee) {
        const {
          ctx: Pe
        } = this._processInputParams(ee);
        if (Pe.parsedType !== Re.promise && !1 === Pe.common.async) return Ve(Pe, {
          code: me.invalid_type,
          expected: Re.promise,
          received: Pe.parsedType
        }), Se;
        const Ne = Pe.parsedType === Re.promise ? Pe.data : Promise.resolve(Pe.data);
        return je(Ne.then((ee => this._def.type.parseAsync(ee, {
          path: Pe.path,
          errorMap: Pe.common.contextualErrorMap
        }))))
      }
    }
    AP.create = (ee, Pe) => new AP({
      type: ee,
      typeName: IP.ZodPromise,
      ...we(Pe)
    });
    class nP extends Ee {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === IP.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(ee) {
        const {
          status: Pe,
          ctx: Ne
        } = this._processInputParams(ee), Me = this._def.effect || null, qe = {
          addIssue: ee => {
            Ve(Ne, ee), ee.fatal ? Pe.abort() : Pe.rD()
          },
          get path() {
            return Ne.path
          }
        };
        if (qe.addIssue = qe.addIssue.bind(qe), "preprocess" === Me.type) {
          const ee = Me.transform(Ne.data, qe);
          if (Ne.common.async) return Promise.resolve(ee).then((async ee => {
            if ("aborted" === Pe.value) return Se;
            const Me = await this._def.schema._parseAsync({
              data: ee,
              path: Ne.path,
              parent: Ne
            });
            return "aborted" === Me.status ? Se : "rD" === Me.status || "rD" === Pe.value ? Ze(Me.value) : Me
          }));
          {
            if ("aborted" === Pe.value) return Se;
            const Me = this._def.schema._parseSync({
              data: ee,
              path: Ne.path,
              parent: Ne
            });
            return "aborted" === Me.status ? Se : "rD" === Me.status || "rD" === Pe.value ? Ze(Me.value) : Me
          }
        }
        if ("refinement" === Me.type) {
          const ee = ee => {
            const Pe = Me.refinement(ee, qe);
            if (Ne.common.async) return Promise.resolve(Pe);
            if (Pe instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return ee
          };
          if (!1 === Ne.common.async) {
            const Me = this._def.schema._parseSync({
              data: Ne.data,
              path: Ne.path,
              parent: Ne
            });
            return "aborted" === Me.status ? Se : ("rD" === Me.status && Pe.rD(), ee(Me.value), {
              status: Pe.value,
              value: Me.value
            })
          }
          return this._def.schema._parseAsync({
            data: Ne.data,
            path: Ne.path,
            parent: Ne
          }).then((Ne => "aborted" === Ne.status ? Se : ("rD" === Ne.status && Pe.rD(), ee(Ne.value).then((() => ({
            status: Pe.value,
            value: Ne.value
          }))))))
        }
        if ("transform" === Me.type) {
          if (!1 === Ne.common.async) {
            const ee = this._def.schema._parseSync({
              data: Ne.data,
              path: Ne.path,
              parent: Ne
            });
            if (!We(ee)) return ee;
            const ye = Me.transform(ee.value, qe);
            if (ye instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: Pe.value,
              value: ye
            }
          }
          return this._def.schema._parseAsync({
            data: Ne.data,
            path: Ne.path,
            parent: Ne
          }).then((ee => We(ee) ? Promise.resolve(Me.transform(ee.value, qe)).then((ee => ({
            status: Pe.value,
            value: ee
          }))) : ee))
        }
        le.assertNever(Me)
      }
    }
    nP.create = (ee, Pe, Ne) => new nP({
      schema: ee,
      typeName: IP.ZodEffects,
      effect: Pe,
      ...we(Ne)
    }), nP.createWithPreprocess = (ee, Pe, Ne) => new nP({
      schema: Pe,
      effect: {
        type: "preprocess",
        transform: ee
      },
      typeName: IP.ZodEffects,
      ...we(Ne)
    });
    class UP extends Ee {
      _parse(ee) {
        return this._getType(ee) === Re.undefined ? je(void 0) : this._def.innerType._parse(ee)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    UP.create = (ee, Pe) => new UP({
      innerType: ee,
      typeName: IP.ZodOptional,
      ...we(Pe)
    });
    class wP extends Ee {
      _parse(ee) {
        return this._getType(ee) === Re.null ? je(null) : this._def.innerType._parse(ee)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    wP.create = (ee, Pe) => new wP({
      innerType: ee,
      typeName: IP.ZodNullable,
      ...we(Pe)
    });
    class EP extends Ee {
      _parse(ee) {
        const {
          ctx: Pe
        } = this._processInputParams(ee);
        let Ne = Pe.data;
        return Pe.parsedType === Re.undefined && (Ne = this._def.defaultValue()), this._def.innerType._parse({
          data: Ne,
          path: Pe.path,
          parent: Pe
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    EP.create = (ee, Pe) => new EP({
      innerType: ee,
      typeName: IP.ZodDefault,
      defaultValue: "function" === typeof Pe.default ? Pe.default : () => Pe.default,
      ...we(Pe)
    });
    class TP extends Ee {
      _parse(ee) {
        const {
          ctx: Pe
        } = this._processInputParams(ee), Ne = {
          ...Pe,
          common: {
            ...Pe.common,
            issues: []
          }
        }, Me = this._def.innerType._parse({
          data: Ne.data,
          path: Ne.path,
          parent: {
            ...Ne
          }
        });
        return ke(Me) ? Me.then((ee => ({
          status: "valid",
          value: "valid" === ee.status ? ee.value : this._def.catchValue({
            get error() {
              return new he(Ne.common.issues)
            },
            input: Ne.data
          })
        }))) : {
          status: "valid",
          value: "valid" === Me.status ? Me.value : this._def.catchValue({
            get error() {
              return new he(Ne.common.issues)
            },
            input: Ne.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    TP.create = (ee, Pe) => new TP({
      innerType: ee,
      typeName: IP.ZodCatch,
      catchValue: "function" === typeof Pe.catch ? Pe.catch : () => Pe.catch,
      ...we(Pe)
    });
    class oP extends Ee {
      _parse(ee) {
        if (this._getType(ee) !== Re.nan) {
          const Pe = this._getOrReturnCtx(ee);
          return Ve(Pe, {
            code: me.invalid_type,
            expected: Re.nan,
            received: Pe.parsedType
          }), Se
        }
        return {
          status: "valid",
          value: ee.data
        }
      }
    }
    oP.create = ee => new oP({
      typeName: IP.ZodNaN,
      ...we(ee)
    });
    const gP = Symbol("zod_brand");
    class GP extends Ee {
      _parse(ee) {
        const {
          ctx: Pe
        } = this._processInputParams(ee), Ne = Pe.data;
        return this._def.type._parse({
          data: Ne,
          path: Pe.path,
          parent: Pe
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class rP extends Ee {
      _parse(ee) {
        const {
          status: Pe,
          ctx: Ne
        } = this._processInputParams(ee);
        if (Ne.common.async) {
          return (async () => {
            const ee = await this._def.in._parseAsync({
              data: Ne.data,
              path: Ne.path,
              parent: Ne
            });
            return "aborted" === ee.status ? Se : "rD" === ee.status ? (Pe.rD(), Ze(ee.value)) : this._def.out._parseAsync({
              data: ee.value,
              path: Ne.path,
              parent: Ne
            })
          })()
        } {
          const ee = this._def.in._parseSync({
            data: Ne.data,
            path: Ne.path,
            parent: Ne
          });
          return "aborted" === ee.status ? Se : "rD" === ee.status ? (Pe.rD(), {
            status: "rD",
            value: ee.value
          }) : this._def.out._parseSync({
            data: ee.value,
            path: Ne.path,
            parent: Ne
          })
        }
      }
      static create(ee, Pe) {
        return new rP({
          in: ee,
          out: Pe,
          typeName: IP.ZodPipeline
        })
      }
    }
    class BP extends Ee {
      _parse(ee) {
        const Pe = this._def.innerType._parse(ee),
          Ne = ee => (We(ee) && (ee.value = Object.freeze(ee.value)), ee);
        return ke(Pe) ? Pe.then((ee => Ne(ee))) : Ne(Pe)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function CP(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Ne = arguments.length > 2 ? arguments[2] : void 0;
      return ee ? xP.create().superRefine(((Me, qe) => {
        var ye, Ye;
        if (!ee(Me)) {
          const ee = "function" === typeof Pe ? Pe(Me) : "string" === typeof Pe ? {
              message: Pe
            } : Pe,
            te = null === (Ye = null !== (ye = ee.fatal) && void 0 !== ye ? ye : Ne) || void 0 === Ye || Ye,
            le = "string" === typeof ee ? {
              message: ee
            } : ee;
          qe.addIssue({
            code: "custom",
            ...le,
            fatal: te
          })
        }
      })) : xP.create()
    }
    BP.create = (ee, Pe) => new BP({
      innerType: ee,
      typeName: IP.ZodReadonly,
      ...we(Pe)
    });
    const fP = {
      object: HP.lazycreate
    };
    var IP;
    ! function(ee) {
      ee.ZodString = "ZodString", ee.ZodNumber = "ZodNumber", ee.ZodNaN = "ZodNaN", ee.ZodBigInt = "ZodBigInt", ee.ZodBoolean = "ZodBoolean", ee.ZodDate = "ZodDate", ee.ZodSymbol = "ZodSymbol", ee.ZodUndefined = "ZodUndefined", ee.ZodNull = "ZodNull", ee.ZodAny = "ZodAny", ee.ZodUnknown = "ZodUnknown", ee.ZodNever = "ZodNever", ee.ZodVoid = "ZodVoid", ee.ZodArray = "ZodArray", ee.ZodObject = "ZodObject", ee.ZodUnion = "ZodUnion", ee.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", ee.ZodIntersection = "ZodIntersection", ee.ZodTuple = "ZodTuple", ee.ZodRecord = "ZodRecord", ee.ZodMap = "ZodMap", ee.ZodSet = "ZodSet", ee.ZodFunction = "ZodFunction", ee.ZodLazy = "ZodLazy", ee.ZodLiteral = "ZodLiteral", ee.ZodEnum = "ZodEnum", ee.ZodEffects = "ZodEffects", ee.ZodNativeEnum = "ZodNativeEnum", ee.ZodOptional = "ZodOptional", ee.ZodNullable = "ZodNullable", ee.ZodDefault = "ZodDefault", ee.ZodCatch = "ZodCatch", ee.ZodPromise = "ZodPromise", ee.ZodBranded = "ZodBranded", ee.ZodPipeline = "ZodPipeline", ee.ZodReadonly = "ZodReadonly"
    }(IP || (IP = {}));
    const iP = NP.create,
      OP = qP.create,
      cP = oP.create,
      aP = yP.create,
      bP = YP.create,
      eN = tP.create,
      PN = lP.create,
      NN = sP.create,
      MN = QP.create,
      qN = xP.create,
      yN = RP.create,
      YN = LP.create,
      tN = mP.create,
      lN = hP.create,
      sN = HP.create,
      QN = HP.strictCreate,
      xN = XP.create,
      RN = VP.create,
      LN = SP.create,
      mN = ZP.create,
      hN = jP.create,
      uN = KP.create,
      HN = zP.create,
      XN = WP.create,
      dN = kP.create,
      VN = DP.create,
      FN = vP.create,
      SN = pP.create,
      ZN = AP.create,
      jN = nP.create,
      KN = UP.create,
      zN = wP.create,
      WN = nP.createWithPreprocess,
      kN = rP.create,
      DN = {
        string: ee => NP.create({
          ...ee,
          coerce: !0
        }),
        number: ee => qP.create({
          ...ee,
          coerce: !0
        }),
        boolean: ee => YP.create({
          ...ee,
          coerce: !0
        }),
        bigint: ee => yP.create({
          ...ee,
          coerce: !0
        }),
        date: ee => tP.create({
          ...ee,
          coerce: !0
        })
      },
      JN = Se;
    var vN, pN = Object.freeze({
        __proto__: null,
        defaultErrorMap: ue,
        setErrorMap: function(ee) {
          He = ee
        },
        getErrorMap: Xe,
        makeIssue: de,
        EMPTY_PATH: [],
        addIssueToContext: Ve,
        ParseStatus: Fe,
        INVALID: Se,
        DIRTY: Ze,
        OK: je,
        isAborted: Ke,
        isDirty: ze,
        isValid: We,
        isAsync: ke,
        get util() {
          return le
        },
        get objectUtil() {
          return se
        },
        ZodParsedType: Re,
        getParsedType: Le,
        ZodType: Ee,
        datetimeRegex: eP,
        ZodString: NP,
        ZodNumber: qP,
        ZodBigInt: yP,
        ZodBoolean: YP,
        ZodDate: tP,
        ZodSymbol: lP,
        ZodUndefined: sP,
        ZodNull: QP,
        ZodAny: xP,
        ZodUnknown: RP,
        ZodNever: LP,
        ZodVoid: mP,
        ZodArray: hP,
        ZodObject: HP,
        ZodUnion: XP,
        ZodDiscriminatedUnion: VP,
        ZodIntersection: SP,
        ZodTuple: ZP,
        ZodRecord: jP,
        ZodMap: KP,
        ZodSet: zP,
        ZodFunction: WP,
        ZodLazy: kP,
        ZodLiteral: DP,
        ZodEnum: vP,
        ZodNativeEnum: pP,
        ZodPromise: AP,
        ZodEffects: nP,
        ZodTransformer: nP,
        ZodOptional: UP,
        ZodNullable: wP,
        ZodDefault: EP,
        ZodCatch: TP,
        ZodNaN: oP,
        BRAND: gP,
        ZodBranded: GP,
        ZodPipeline: rP,
        ZodReadonly: BP,
        custom: CP,
        Schema: Ee,
        ZodSchema: Ee,
        late: fP,
        get ZodFirstPartyTypeKind() {
          return IP
        },
        coerce: DN,
        any: qN,
        array: lN,
        bigint: aP,
        boolean: bP,
        date: eN,
        discriminatedUnion: RN,
        effect: jN,
        enum: FN,
        function: XN,
        instanceof: function(ee) {
          return CP((Pe => Pe instanceof ee), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${ee.name}`
          })
        },
        intersection: LN,
        lazy: dN,
        literal: VN,
        map: uN,
        nan: cP,
        nativeEnum: SN,
        never: YN,
        null: MN,
        nullable: zN,
        number: OP,
        object: sN,
        oboolean: () => bP().optional(),
        onumber: () => OP().optional(),
        optional: KN,
        ostring: () => iP().optional(),
        pipeline: kN,
        preprocess: WN,
        promise: ZN,
        record: hN,
        set: HN,
        strictObject: QN,
        string: iP,
        symbol: PN,
        transformer: jN,
        tuple: mN,
        undefined: NN,
        union: xN,
        unknown: yN,
        void: tN,
        NEVER: JN,
        ZodIssueCode: me,
        quotelessJson: ee => JSON.stringify(ee, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: he
      }),
      AN = {
        exports: {}
      };
    var nN = (vN || (vN = 1, function(ee) {
        var Pe = function(ee) {
          var Ne = 1e7,
            Me = 9007199254740992,
            qe = Re(Me),
            ye = "0123456789abcdefghijklmnopqrstuvwxyz",
            Ye = "function" === typeof BigInt;

          function te(ee, Pe, Ne, Me) {
            return "undefined" === typeof ee ? te[0] : "undefined" === typeof Pe || 10 === +Pe && !Ne ? ce(ee) : Ce(ee, Pe, Ne, Me)
          }

          function le(ee, Pe) {
            this.value = ee, this.sign = Pe, this.isSmall = !1
          }

          function se(ee) {
            this.value = ee, this.sign = ee < 0, this.isSmall = !0
          }

          function Qe(ee) {
            this.value = ee
          }

          function xe(ee) {
            return -Me < ee && ee < Me
          }

          function Re(ee) {
            return ee < 1e7 ? [ee] : ee < 1e14 ? [ee % 1e7, Math.floor(ee / 1e7)] : [ee % 1e7, Math.floor(ee / 1e7) % 1e7, Math.floor(ee / 1e14)]
          }

          function Le(ee) {
            me(ee);
            var Pe = ee.length;
            if (Pe < 4 && Je(ee, qe) < 0) switch (Pe) {
              case 0:
                return 0;
              case 1:
                return ee[0];
              case 2:
                return ee[0] + ee[1] * Ne;
              default:
                return ee[0] + (ee[1] + ee[2] * Ne) * Ne
            }
            return ee
          }

          function me(ee) {
            for (var Pe = ee.length; 0 === ee[--Pe];);
            ee.length = Pe + 1
          }

          function he(ee) {
            for (var Pe = new Array(ee), Ne = -1; ++Ne < ee;) Pe[Ne] = 0;
            return Pe
          }

          function ue(ee) {
            return ee > 0 ? Math.floor(ee) : Math.ceil(ee)
          }

          function He(ee, Pe) {
            var Me, qe, ye = ee.length,
              Ye = Pe.length,
              te = new Array(ye),
              le = 0,
              se = Ne;
            for (qe = 0; qe < Ye; qe++) le = (Me = ee[qe] + Pe[qe] + le) >= se ? 1 : 0, te[qe] = Me - le * se;
            for (; qe < ye;) le = (Me = ee[qe] + le) === se ? 1 : 0, te[qe++] = Me - le * se;
            return le > 0 && te.push(le), te
          }

          function Xe(ee, Pe) {
            return ee.length >= Pe.length ? He(ee, Pe) : He(Pe, ee)
          }

          function de(ee, Pe) {
            var Me, qe, ye = ee.length,
              Ye = new Array(ye),
              te = Ne;
            for (qe = 0; qe < ye; qe++) Me = ee[qe] - te + Pe, Pe = Math.floor(Me / te), Ye[qe] = Me - Pe * te, Pe += 1;
            for (; Pe > 0;) Ye[qe++] = Pe % te, Pe = Math.floor(Pe / te);
            return Ye
          }

          function Ve(ee, Pe) {
            var Me, qe, ye = ee.length,
              Ye = Pe.length,
              te = new Array(ye),
              le = 0,
              se = Ne;
            for (Me = 0; Me < Ye; Me++)(qe = ee[Me] - le - Pe[Me]) < 0 ? (qe += se, le = 1) : le = 0, te[Me] = qe;
            for (Me = Ye; Me < ye; Me++) {
              if (!((qe = ee[Me] - le) < 0)) {
                te[Me++] = qe;
                break
              }
              qe += se, te[Me] = qe
            }
            for (; Me < ye; Me++) te[Me] = ee[Me];
            return me(te), te
          }

          function Fe(ee, Pe, Me) {
            var qe, ye, Ye = ee.length,
              te = new Array(Ye),
              Qe = -Pe,
              xe = Ne;
            for (qe = 0; qe < Ye; qe++) ye = ee[qe] + Qe, Qe = Math.floor(ye / xe), ye %= xe, te[qe] = ye < 0 ? ye + xe : ye;
            return "number" === typeof(te = Le(te)) ? (Me && (te = -te), new se(te)) : new le(te, Me)
          }

          function Se(ee, Pe) {
            var Me, qe, ye, Ye, te = ee.length,
              le = Pe.length,
              se = he(te + le),
              Qe = Ne;
            for (ye = 0; ye < te; ++ye) {
              Ye = ee[ye];
              for (var xe = 0; xe < le; ++xe) Me = Ye * Pe[xe] + se[ye + xe], qe = Math.floor(Me / Qe), se[ye + xe] = Me - qe * Qe, se[ye + xe + 1] += qe
            }
            return me(se), se
          }

          function Ze(ee, Pe) {
            var Me, qe, ye = ee.length,
              Ye = new Array(ye),
              te = Ne,
              le = 0;
            for (qe = 0; qe < ye; qe++) Me = ee[qe] * Pe + le, le = Math.floor(Me / te), Ye[qe] = Me - le * te;
            for (; le > 0;) Ye[qe++] = le % te, le = Math.floor(le / te);
            return Ye
          }

          function je(ee, Pe) {
            for (var Ne = []; Pe-- > 0;) Ne.push(0);
            return Ne.concat(ee)
          }

          function Ke(ee, Pe) {
            var Ne = Math.max(ee.length, Pe.length);
            if (Ne <= 30) return Se(ee, Pe);
            Ne = Math.ceil(Ne / 2);
            var Me = ee.slice(Ne),
              qe = ee.slice(0, Ne),
              ye = Pe.slice(Ne),
              Ye = Pe.slice(0, Ne),
              te = Ke(qe, Ye),
              le = Ke(Me, ye),
              se = Ke(Xe(qe, Me), Xe(Ye, ye)),
              Qe = Xe(Xe(te, je(Ve(Ve(se, te), le), Ne)), je(le, 2 * Ne));
            return me(Qe), Qe
          }

          function ze(ee, Pe, Me) {
            return new le(ee < Ne ? Ze(Pe, ee) : Se(Pe, Re(ee)), Me)
          }

          function We(ee) {
            var Pe, Me, qe, ye, Ye = ee.length,
              te = he(Ye + Ye),
              le = Ne;
            for (qe = 0; qe < Ye; qe++) {
              Me = 0 - (ye = ee[qe]) * ye;
              for (var se = qe; se < Ye; se++) Pe = ye * ee[se] * 2 + te[qe + se] + Me, Me = Math.floor(Pe / le), te[qe + se] = Pe - Me * le;
              te[qe + Ye] = Me
            }
            return me(te), te
          }

          function ke(ee, Pe) {
            var Me, qe, ye, Ye, te = ee.length,
              le = he(te),
              se = Ne;
            for (ye = 0, Me = te - 1; Me >= 0; --Me) ye = (Ye = ye * se + ee[Me]) - (qe = ue(Ye / Pe)) * Pe, le[Me] = 0 | qe;
            return [le, 0 | ye]
          }

          function De(ee, Pe) {
            var Me, qe = ce(Pe);
            if (Ye) return [new Qe(ee.value / qe.value), new Qe(ee.value % qe.value)];
            var ye, xe = ee.value,
              He = qe.value;
            if (0 === He) throw new Error("Cannot divide by zero");
            if (ee.isSmall) return qe.isSmall ? [new se(ue(xe / He)), new se(xe % He)] : [te[0], ee];
            if (qe.isSmall) {
              if (1 === He) return [ee, te[0]];
              if (-1 == He) return [ee.GR(), te[0]];
              var Xe = Math.abs(He);
              if (Xe < Ne) {
                ye = Le((Me = ke(xe, Xe))[0]);
                var de = Me[1];
                return ee.sign && (de = -de), "number" === typeof ye ? (ee.sign !== qe.sign && (ye = -ye), [new se(ye), new se(de)]) : [new le(ye, ee.sign !== qe.sign), new se(de)]
              }
              He = Re(Xe)
            }
            var Fe = Je(xe, He);
            if (-1 === Fe) return [te[0], ee];
            if (0 === Fe) return [te[ee.sign === qe.sign ? 1 : -1], te[0]];
            Me = xe.length + He.length <= 200 ? function(ee, Pe) {
              var Me, qe, ye, Ye, te, le, se, Qe = ee.length,
                xe = Pe.length,
                Re = Ne,
                me = he(Pe.length),
                ue = Pe[xe - 1],
                He = Math.ceil(Re / (2 * ue)),
                Xe = Ze(ee, He),
                de = Ze(Pe, He);
              for (Xe.length <= Qe && Xe.push(0), de.push(0), ue = de[xe - 1], qe = Qe - xe; qe >= 0; qe--) {
                for (Me = Re - 1, Xe[qe + xe] !== ue && (Me = Math.floor((Xe[qe + xe] * Re + Xe[qe + xe - 1]) / ue)), ye = 0, Ye = 0, le = de.length, te = 0; te < le; te++) ye += Me * de[te], se = Math.floor(ye / Re), Ye += Xe[qe + te] - (ye - se * Re), ye = se, Ye < 0 ? (Xe[qe + te] = Ye + Re, Ye = -1) : (Xe[qe + te] = Ye, Ye = 0);
                for (; 0 !== Ye;) {
                  for (Me -= 1, ye = 0, te = 0; te < le; te++)(ye += Xe[qe + te] - Re + de[te]) < 0 ? (Xe[qe + te] = ye + Re, ye = 0) : (Xe[qe + te] = ye, ye = 1);
                  Ye += ye
                }
                me[qe] = Me
              }
              return Xe = ke(Xe, He)[0], [Le(me), Le(Xe)]
            }(xe, He) : function(ee, Pe) {
              for (var Me, qe, ye, Ye, te, le = ee.length, se = Pe.length, Qe = [], xe = [], Re = Ne; le;)
                if (xe.unshift(ee[--le]), me(xe), Je(xe, Pe) < 0) Qe.push(0);
                else {
                  ye = xe[(qe = xe.length) - 1] * Re + xe[qe - 2], Ye = Pe[se - 1] * Re + Pe[se - 2], qe > se && (ye = (ye + 1) * Re), Me = Math.ceil(ye / Ye);
                  do {
                    if (Je(te = Ze(Pe, Me), xe) <= 0) break;
                    Me--
                  } while (Me);
                  Qe.push(Me), xe = Ve(xe, te)
                } return Qe.reverse(), [Le(Qe), Le(xe)]
            }(xe, He), ye = Me[0];
            var Se = ee.sign !== qe.sign,
              je = Me[1],
              Ke = ee.sign;
            return "number" === typeof ye ? (Se && (ye = -ye), ye = new se(ye)) : ye = new le(ye, Se), "number" === typeof je ? (Ke && (je = -je), je = new se(je)) : je = new le(je, Ke), [ye, je]
          }

          function Je(ee, Pe) {
            if (ee.length !== Pe.length) return ee.length > Pe.length ? 1 : -1;
            for (var Ne = ee.length - 1; Ne >= 0; Ne--)
              if (ee[Ne] !== Pe[Ne]) return ee[Ne] > Pe[Ne] ? 1 : -1;
            return 0
          }

          function ve(ee) {
            var Pe = ee.abs();
            return !Pe.isUnit() && (!!(Pe.equals(2) || Pe.equals(3) || Pe.equals(5)) || !(Pe.isEven() || Pe.isDivisibleBy(3) || Pe.isDivisibleBy(5)) && (!!Pe.lesser(49) || void 0))
          }

          function pe(ee, Ne) {
            for (var Me, qe, ye, Ye = ee.prev(), te = Ye, le = 0; te.isEven();) te = te.divide(2), le++;
            ee: for (qe = 0; qe < Ne.length; qe++)
              if (!ee.lesser(Ne[qe]) && !(ye = Pe(Ne[qe]).modPow(te, ee)).isUnit() && !ye.equals(Ye)) {
                for (Me = le - 1; 0 != Me; Me--) {
                  if ((ye = ye.square().mod(ee)).isUnit()) return !1;
                  if (ye.equals(Ye)) continue ee
                }
                return !1
              }
            return !0
          }
          le.prototype = Object.create(te.prototype), se.prototype = Object.create(te.prototype), Qe.prototype = Object.create(te.prototype), le.prototype.add = function(ee) {
            var Pe = ce(ee);
            if (this.sign !== Pe.sign) return this.subtract(Pe.GR());
            var Ne = this.value,
              Me = Pe.value;
            return Pe.isSmall ? new le(de(Ne, Math.abs(Me)), this.sign) : new le(Xe(Ne, Me), this.sign)
          }, le.prototype.plus = le.prototype.add, se.prototype.add = function(ee) {
            var Pe = ce(ee),
              Ne = this.value;
            if (Ne < 0 !== Pe.sign) return this.subtract(Pe.GR());
            var Me = Pe.value;
            if (Pe.isSmall) {
              if (xe(Ne + Me)) return new se(Ne + Me);
              Me = Re(Math.abs(Me))
            }
            return new le(de(Me, Math.abs(Ne)), Ne < 0)
          }, se.prototype.plus = se.prototype.add, Qe.prototype.add = function(ee) {
            return new Qe(this.value + ce(ee).value)
          }, Qe.prototype.plus = Qe.prototype.add, le.prototype.subtract = function(ee) {
            var Pe = ce(ee);
            if (this.sign !== Pe.sign) return this.add(Pe.GR());
            var Ne = this.value,
              Me = Pe.value;
            return Pe.isSmall ? Fe(Ne, Math.abs(Me), this.sign) : function(ee, Pe, Ne) {
              var Me;
              return Je(ee, Pe) >= 0 ? Me = Ve(ee, Pe) : (Me = Ve(Pe, ee), Ne = !Ne), "number" === typeof(Me = Le(Me)) ? (Ne && (Me = -Me), new se(Me)) : new le(Me, Ne)
            }(Ne, Me, this.sign)
          }, le.prototype.minus = le.prototype.subtract, se.prototype.subtract = function(ee) {
            var Pe = ce(ee),
              Ne = this.value;
            if (Ne < 0 !== Pe.sign) return this.add(Pe.GR());
            var Me = Pe.value;
            return Pe.isSmall ? new se(Ne - Me) : Fe(Me, Math.abs(Ne), Ne >= 0)
          }, se.prototype.minus = se.prototype.subtract, Qe.prototype.subtract = function(ee) {
            return new Qe(this.value - ce(ee).value)
          }, Qe.prototype.minus = Qe.prototype.subtract, le.prototype.GR = function() {
            return new le(this.value, !this.sign)
          }, se.prototype.GR = function() {
            var ee = this.sign,
              Pe = new se(-this.value);
            return Pe.sign = !ee, Pe
          }, Qe.prototype.GR = function() {
            return new Qe(-this.value)
          }, le.prototype.abs = function() {
            return new le(this.value, !1)
          }, se.prototype.abs = function() {
            return new se(Math.abs(this.value))
          }, Qe.prototype.abs = function() {
            return new Qe(this.value >= 0 ? this.value : -this.value)
          }, le.prototype.multiply = function(ee) {
            var Pe, Me, qe, ye = ce(ee),
              Ye = this.value,
              se = ye.value,
              Qe = this.sign !== ye.sign;
            if (ye.isSmall) {
              if (0 === se) return te[0];
              if (1 === se) return this;
              if (-1 === se) return this.GR();
              if ((Pe = Math.abs(se)) < Ne) return new le(Ze(Ye, Pe), Qe);
              se = Re(Pe)
            }
            return Me = Ye.length, qe = se.length, new le(-.012 * Me - .012 * qe + 15e-6 * Me * qe > 0 ? Ke(Ye, se) : Se(Ye, se), Qe)
          }, le.prototype.times = le.prototype.multiply, se.prototype._multiplyBySmall = function(ee) {
            return xe(ee.value * this.value) ? new se(ee.value * this.value) : ze(Math.abs(ee.value), Re(Math.abs(this.value)), this.sign !== ee.sign)
          }, le.prototype._multiplyBySmall = function(ee) {
            return 0 === ee.value ? te[0] : 1 === ee.value ? this : -1 === ee.value ? this.GR() : ze(Math.abs(ee.value), this.value, this.sign !== ee.sign)
          }, se.prototype.multiply = function(ee) {
            return ce(ee)._multiplyBySmall(this)
          }, se.prototype.times = se.prototype.multiply, Qe.prototype.multiply = function(ee) {
            return new Qe(this.value * ce(ee).value)
          }, Qe.prototype.times = Qe.prototype.multiply, le.prototype.square = function() {
            return new le(We(this.value), !1)
          }, se.prototype.square = function() {
            var ee = this.value * this.value;
            return xe(ee) ? new se(ee) : new le(We(Re(Math.abs(this.value))), !1)
          }, Qe.prototype.square = function(ee) {
            return new Qe(this.value * this.value)
          }, le.prototype.divmod = function(ee) {
            var Pe = De(this, ee);
            return {
              quotient: Pe[0],
              remainder: Pe[1]
            }
          }, Qe.prototype.divmod = se.prototype.divmod = le.prototype.divmod, le.prototype.divide = function(ee) {
            return De(this, ee)[0]
          }, Qe.prototype.over = Qe.prototype.divide = function(ee) {
            return new Qe(this.value / ce(ee).value)
          }, se.prototype.over = se.prototype.divide = le.prototype.over = le.prototype.divide, le.prototype.mod = function(ee) {
            return De(this, ee)[1]
          }, Qe.prototype.mod = Qe.prototype.remainder = function(ee) {
            return new Qe(this.value % ce(ee).value)
          }, se.prototype.remainder = se.prototype.mod = le.prototype.remainder = le.prototype.mod, le.prototype.pow = function(ee) {
            var Pe, Ne, Me, qe = ce(ee),
              ye = this.value,
              Ye = qe.value;
            if (0 === Ye) return te[1];
            if (0 === ye) return te[0];
            if (1 === ye) return te[1];
            if (-1 === ye) return qe.isEven() ? te[1] : te[-1];
            if (qe.sign) return te[0];
            if (!qe.isSmall) throw new Error("The exponent " + qe.toString() + " is too large.");
            if (this.isSmall && xe(Pe = Math.pow(ye, Ye))) return new se(ue(Pe));
            for (Ne = this, Me = te[1]; !0 & Ye && (Me = Me.times(Ne), --Ye), 0 !== Ye;) Ye /= 2, Ne = Ne.square();
            return Me
          }, se.prototype.pow = le.prototype.pow, Qe.prototype.pow = function(ee) {
            var Pe = ce(ee),
              Ne = this.value,
              Me = Pe.value,
              qe = BigInt(0),
              ye = BigInt(1),
              Ye = BigInt(2);
            if (Me === qe) return te[1];
            if (Ne === qe) return te[0];
            if (Ne === ye) return te[1];
            if (Ne === BigInt(-1)) return Pe.isEven() ? te[1] : te[-1];
            if (Pe.isNegative()) return new Qe(qe);
            for (var le = this, se = te[1];
              (Me & ye) === ye && (se = se.times(le), --Me), Me !== qe;) Me /= Ye, le = le.square();
            return se
          }, le.prototype.modPow = function(ee, Pe) {
            if (ee = ce(ee), (Pe = ce(Pe)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var Ne = te[1],
              Me = this.mod(Pe);
            for (ee.isNegative() && (ee = ee.multiply(te[-1]), Me = Me.modInv(Pe)); ee.isPositive();) {
              if (Me.isZero()) return te[0];
              ee.isOdd() && (Ne = Ne.multiply(Me).mod(Pe)), ee = ee.divide(2), Me = Me.square().mod(Pe)
            }
            return Ne
          }, Qe.prototype.modPow = se.prototype.modPow = le.prototype.modPow, le.prototype.compareAbs = function(ee) {
            var Pe = ce(ee),
              Ne = this.value,
              Me = Pe.value;
            return Pe.isSmall ? 1 : Je(Ne, Me)
          }, se.prototype.compareAbs = function(ee) {
            var Pe = ce(ee),
              Ne = Math.abs(this.value),
              Me = Pe.value;
            return Pe.isSmall ? Ne === (Me = Math.abs(Me)) ? 0 : Ne > Me ? 1 : -1 : -1
          }, Qe.prototype.compareAbs = function(ee) {
            var Pe = this.value,
              Ne = ce(ee).value;
            return (Pe = Pe >= 0 ? Pe : -Pe) === (Ne = Ne >= 0 ? Ne : -Ne) ? 0 : Pe > Ne ? 1 : -1
          }, le.prototype.compare = function(ee) {
            if (ee === 1 / 0) return -1;
            if (ee === -1 / 0) return 1;
            var Pe = ce(ee),
              Ne = this.value,
              Me = Pe.value;
            return this.sign !== Pe.sign ? Pe.sign ? 1 : -1 : Pe.isSmall ? this.sign ? -1 : 1 : Je(Ne, Me) * (this.sign ? -1 : 1)
          }, le.prototype.compareTo = le.prototype.compare, se.prototype.compare = function(ee) {
            if (ee === 1 / 0) return -1;
            if (ee === -1 / 0) return 1;
            var Pe = ce(ee),
              Ne = this.value,
              Me = Pe.value;
            return Pe.isSmall ? Ne == Me ? 0 : Ne > Me ? 1 : -1 : Ne < 0 !== Pe.sign ? Ne < 0 ? -1 : 1 : Ne < 0 ? 1 : -1
          }, se.prototype.compareTo = se.prototype.compare, Qe.prototype.compare = function(ee) {
            if (ee === 1 / 0) return -1;
            if (ee === -1 / 0) return 1;
            var Pe = this.value,
              Ne = ce(ee).value;
            return Pe === Ne ? 0 : Pe > Ne ? 1 : -1
          }, Qe.prototype.compareTo = Qe.prototype.compare, le.prototype.equals = function(ee) {
            return 0 === this.compare(ee)
          }, Qe.prototype.eq = Qe.prototype.equals = se.prototype.eq = se.prototype.equals = le.prototype.eq = le.prototype.equals, le.prototype.notEquals = function(ee) {
            return 0 !== this.compare(ee)
          }, Qe.prototype.neq = Qe.prototype.notEquals = se.prototype.neq = se.prototype.notEquals = le.prototype.neq = le.prototype.notEquals, le.prototype.greater = function(ee) {
            return this.compare(ee) > 0
          }, Qe.prototype.gt = Qe.prototype.greater = se.prototype.gt = se.prototype.greater = le.prototype.gt = le.prototype.greater, le.prototype.lesser = function(ee) {
            return this.compare(ee) < 0
          }, Qe.prototype.lt = Qe.prototype.lesser = se.prototype.lt = se.prototype.lesser = le.prototype.lt = le.prototype.lesser, le.prototype.greaterOrEquals = function(ee) {
            return this.compare(ee) >= 0
          }, Qe.prototype.geq = Qe.prototype.greaterOrEquals = se.prototype.geq = se.prototype.greaterOrEquals = le.prototype.geq = le.prototype.greaterOrEquals, le.prototype.lesserOrEquals = function(ee) {
            return this.compare(ee) <= 0
          }, Qe.prototype.leq = Qe.prototype.lesserOrEquals = se.prototype.leq = se.prototype.lesserOrEquals = le.prototype.leq = le.prototype.lesserOrEquals, le.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, se.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, Qe.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, le.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, se.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, Qe.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, le.prototype.isPositive = function() {
            return !this.sign
          }, se.prototype.isPositive = function() {
            return this.value > 0
          }, Qe.prototype.isPositive = se.prototype.isPositive, le.prototype.isNegative = function() {
            return this.sign
          }, se.prototype.isNegative = function() {
            return this.value < 0
          }, Qe.prototype.isNegative = se.prototype.isNegative, le.prototype.isUnit = function() {
            return !1
          }, se.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, Qe.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, le.prototype.isZero = function() {
            return !1
          }, se.prototype.isZero = function() {
            return 0 === this.value
          }, Qe.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, le.prototype.isDivisibleBy = function(ee) {
            var Pe = ce(ee);
            return !Pe.isZero() && (!!Pe.isUnit() || (0 === Pe.compareAbs(2) ? this.isEven() : this.mod(Pe).isZero()))
          }, Qe.prototype.isDivisibleBy = se.prototype.isDivisibleBy = le.prototype.isDivisibleBy, le.prototype.isPrime = function(Ne) {
            var Me = ve(this);
            if (Me !== ee) return Me;
            var qe = this.abs(),
              ye = qe.bitLength();
            if (ye <= 64) return pe(qe, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var Ye = Math.log(2) * ye.toJSNumber(), te = Math.ceil(!0 === Ne ? 2 * Math.pow(Ye, 2) : Ye), le = [], se = 0; se < te; se++) le.push(Pe(se + 2));
            return pe(qe, le)
          }, Qe.prototype.isPrime = se.prototype.isPrime = le.prototype.isPrime, le.prototype.isProbablePrime = function(Ne, Me) {
            var qe = ve(this);
            if (qe !== ee) return qe;
            for (var ye = this.abs(), Ye = Ne === ee ? 5 : Ne, te = [], le = 0; le < Ye; le++) te.push(Pe.randBetween(2, ye.minus(2), Me));
            return pe(ye, te)
          }, Qe.prototype.isProbablePrime = se.prototype.isProbablePrime = le.prototype.isProbablePrime, le.prototype.modInv = function(ee) {
            for (var Ne, Me, qe, ye = Pe.zero, Ye = Pe.one, te = ce(ee), le = this.abs(); !le.isZero();) Ne = te.divide(le), Me = ye, qe = te, ye = Ye, te = le, Ye = Me.subtract(Ne.multiply(Ye)), le = qe.subtract(Ne.multiply(le));
            if (!te.isUnit()) throw new Error(this.toString() + " and " + ee.toString() + " are not co-prime");
            return -1 === ye.compare(0) && (ye = ye.add(ee)), this.isNegative() ? ye.GR() : ye
          }, Qe.prototype.modInv = se.prototype.modInv = le.prototype.modInv, le.prototype.next = function() {
            var ee = this.value;
            return this.sign ? Fe(ee, 1, this.sign) : new le(de(ee, 1), this.sign)
          }, se.prototype.next = function() {
            var ee = this.value;
            return ee + 1 < Me ? new se(ee + 1) : new le(qe, !1)
          }, Qe.prototype.next = function() {
            return new Qe(this.value + BigInt(1))
          }, le.prototype.prev = function() {
            var ee = this.value;
            return this.sign ? new le(de(ee, 1), !0) : Fe(ee, 1, this.sign)
          }, se.prototype.prev = function() {
            var ee = this.value;
            return ee - 1 > -Me ? new se(ee - 1) : new le(qe, !0)
          }, Qe.prototype.prev = function() {
            return new Qe(this.value - BigInt(1))
          };
          for (var Ae = [1]; 2 * Ae[Ae.length - 1] <= Ne;) Ae.push(2 * Ae[Ae.length - 1]);
          var ne = Ae.length,
            Ue = Ae[ne - 1];

          function we(ee) {
            return Math.abs(ee) <= Ne
          }

          function Ee(ee, Ne, Me) {
            Ne = ce(Ne);
            for (var qe = ee.isNegative(), ye = Ne.isNegative(), Ye = qe ? ee.not() : ee, te = ye ? Ne.not() : Ne, le = 0, se = 0, Qe = null, xe = null, Re = []; !Ye.isZero() || !te.isZero();) le = (Qe = De(Ye, Ue))[1].toJSNumber(), qe && (le = Ue - 1 - le), se = (xe = De(te, Ue))[1].toJSNumber(), ye && (se = Ue - 1 - se), Ye = Qe[0], te = xe[0], Re.push(Me(le, se));
            for (var Le = 0 !== Me(qe ? 1 : 0, ye ? 1 : 0) ? Pe(-1) : Pe(0), me = Re.length - 1; me >= 0; me -= 1) Le = Le.multiply(Ue).add(Pe(Re[me]));
            return Le
          }
          le.prototype.shiftLeft = function(ee) {
            var Pe = ce(ee).toJSNumber();
            if (!we(Pe)) throw new Error(String(Pe) + " is too large for shifting.");
            if (Pe < 0) return this.shiftRight(-Pe);
            var Ne = this;
            if (Ne.isZero()) return Ne;
            for (; Pe >= ne;) Ne = Ne.multiply(Ue), Pe -= ne - 1;
            return Ne.multiply(Ae[Pe])
          }, Qe.prototype.shiftLeft = se.prototype.shiftLeft = le.prototype.shiftLeft, le.prototype.shiftRight = function(ee) {
            var Pe, Ne = ce(ee).toJSNumber();
            if (!we(Ne)) throw new Error(String(Ne) + " is too large for shifting.");
            if (Ne < 0) return this.shiftLeft(-Ne);
            for (var Me = this; Ne >= ne;) {
              if (Me.isZero() || Me.isNegative() && Me.isUnit()) return Me;
              Me = (Pe = De(Me, Ue))[1].isNegative() ? Pe[0].prev() : Pe[0], Ne -= ne - 1
            }
            return (Pe = De(Me, Ae[Ne]))[1].isNegative() ? Pe[0].prev() : Pe[0]
          }, Qe.prototype.shiftRight = se.prototype.shiftRight = le.prototype.shiftRight, le.prototype.not = function() {
            return this.GR().prev()
          }, Qe.prototype.not = se.prototype.not = le.prototype.not, le.prototype.and = function(ee) {
            return Ee(this, ee, (function(ee, Pe) {
              return ee & Pe
            }))
          }, Qe.prototype.and = se.prototype.and = le.prototype.and, le.prototype.or = function(ee) {
            return Ee(this, ee, (function(ee, Pe) {
              return ee | Pe
            }))
          }, Qe.prototype.or = se.prototype.or = le.prototype.or, le.prototype.xor = function(ee) {
            return Ee(this, ee, (function(ee, Pe) {
              return ee ^ Pe
            }))
          }, Qe.prototype.xor = se.prototype.xor = le.prototype.xor;
          var Te = 1 << 30;

          function oe(ee) {
            var Pe = ee.value,
              Me = "number" === typeof Pe ? Pe | Te : "bigint" === typeof Pe ? Pe | BigInt(Te) : Pe[0] + Pe[1] * Ne | 1073758208;
            return Me & -Me
          }

          function ge(ee, Ne) {
            if (Ne.compareTo(ee) <= 0) {
              var Me = ge(ee, Ne.square(Ne)),
                qe = Me.p,
                ye = Me.e,
                Ye = qe.multiply(Ne);
              return Ye.compareTo(ee) <= 0 ? {
                p: Ye,
                e: 2 * ye + 1
              } : {
                p: qe,
                e: 2 * ye
              }
            }
            return {
              p: Pe(1),
              e: 0
            }
          }

          function Ge(ee, Pe) {
            return ee = ce(ee), Pe = ce(Pe), ee.greater(Pe) ? ee : Pe
          }

          function re(ee, Pe) {
            return ee = ce(ee), Pe = ce(Pe), ee.lesser(Pe) ? ee : Pe
          }

          function Be(ee, Pe) {
            if (ee = ce(ee).abs(), Pe = ce(Pe).abs(), ee.equals(Pe)) return ee;
            if (ee.isZero()) return Pe;
            if (Pe.isZero()) return ee;
            for (var Ne, Me, qe = te[1]; ee.isEven() && Pe.isEven();) Ne = re(oe(ee), oe(Pe)), ee = ee.divide(Ne), Pe = Pe.divide(Ne), qe = qe.multiply(Ne);
            for (; ee.isEven();) ee = ee.divide(oe(ee));
            do {
              for (; Pe.isEven();) Pe = Pe.divide(oe(Pe));
              ee.greater(Pe) && (Me = Pe, Pe = ee, ee = Me), Pe = Pe.subtract(ee)
            } while (!Pe.isZero());
            return qe.isUnit() ? ee : ee.multiply(qe)
          }
          le.prototype.bitLength = function() {
            var ee = this;
            return ee.compareTo(Pe(0)) < 0 && (ee = ee.GR().subtract(Pe(1))), 0 === ee.compareTo(Pe(0)) ? Pe(0) : Pe(ge(ee, Pe(2)).e).add(Pe(1))
          }, Qe.prototype.bitLength = se.prototype.bitLength = le.prototype.bitLength;
          var Ce = function(ee, Pe, Ne, Me) {
            Ne = Ne || ye, ee = String(ee), Me || (ee = ee.toLowerCase(), Ne = Ne.toLowerCase());
            var qe, Ye = ee.length,
              te = Math.abs(Pe),
              le = {};
            for (qe = 0; qe < Ne.length; qe++) le[Ne[qe]] = qe;
            for (qe = 0; qe < Ye; qe++)
              if ("-" !== (xe = ee[qe]) && xe in le && le[xe] >= te) {
                if ("1" === xe && 1 === te) continue;
                throw new Error(xe + " is not a valid digit in base " + Pe + ".")
              } Pe = ce(Pe);
            var se = [],
              Qe = "-" === ee[0];
            for (qe = Qe ? 1 : 0; qe < ee.length; qe++) {
              var xe;
              if ((xe = ee[qe]) in le) se.push(ce(le[xe]));
              else {
                if ("<" !== xe) throw new Error(xe + " is not a valid character");
                var Re = qe;
                do {
                  qe++
                } while (">" !== ee[qe] && qe < ee.length);
                se.push(ce(ee.slice(Re + 1, qe)))
              }
            }
            return fe(se, Pe, Qe)
          };

          function fe(ee, Pe, Ne) {
            var Me, qe = te[0],
              ye = te[1];
            for (Me = ee.length - 1; Me >= 0; Me--) qe = qe.add(ee[Me].times(ye)), ye = ye.times(Pe);
            return Ne ? qe.GR() : qe
          }

          function Ie(ee, Ne) {
            if ((Ne = Pe(Ne)).isZero()) {
              if (ee.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (Ne.equals(-1)) {
              if (ee.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (ee.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-ee.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var Me = Array.apply(null, Array(ee.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return Me.unshift([1]), {
                value: [].concat.apply([], Me),
                isNegative: !1
              }
            }
            var qe = !1;
            if (ee.isNegative() && Ne.isPositive() && (qe = !0, ee = ee.abs()), Ne.isUnit()) return ee.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(ee.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: qe
            };
            for (var ye, Ye = [], te = ee; te.isNegative() || te.compareAbs(Ne) >= 0;) {
              ye = te.divmod(Ne), te = ye.quotient;
              var le = ye.remainder;
              le.isNegative() && (le = Ne.minus(le).abs(), te = te.next()), Ye.push(le.toJSNumber())
            }
            return Ye.push(te.toJSNumber()), {
              value: Ye.reverse(),
              isNegative: qe
            }
          }

          function ie(ee, Pe, Ne) {
            var Me = Ie(ee, Pe);
            return (Me.isNegative ? "-" : "") + Me.value.map((function(ee) {
              return function(ee, Pe) {
                return ee < (Pe = Pe || ye).length ? Pe[ee] : "<" + ee + ">"
              }(ee, Ne)
            })).join("")
          }

          function Oe(ee) {
            if (xe(+ee)) {
              var Pe = +ee;
              if (Pe === ue(Pe)) return Ye ? new Qe(BigInt(Pe)) : new se(Pe);
              throw new Error("Invalid integer: " + ee)
            }
            var Ne = "-" === ee[0];
            Ne && (ee = ee.slice(1));
            var Me = ee.split(/e/i);
            if (Me.length > 2) throw new Error("Invalid integer: " + Me.join("e"));
            if (2 === Me.length) {
              var qe = Me[1];
              if ("+" === qe[0] && (qe = qe.slice(1)), (qe = +qe) !== ue(qe) || !xe(qe)) throw new Error("Invalid integer: " + qe + " is not a valid exponent.");
              var ye = Me[0],
                te = ye.indexOf(".");
              if (te >= 0 && (qe -= ye.length - te - 1, ye = ye.slice(0, te) + ye.slice(te + 1)), qe < 0) throw new Error("Cannot include negative exponent part for integers");
              ee = ye += new Array(qe + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(ee)) throw new Error("Invalid integer: " + ee);
            if (Ye) return new Qe(BigInt(Ne ? "-" + ee : ee));
            for (var Re = [], Le = ee.length, he = Le - 7; Le > 0;) Re.push(+ee.slice(he, Le)), (he -= 7) < 0 && (he = 0), Le -= 7;
            return me(Re), new le(Re, Ne)
          }

          function ce(ee) {
            return "number" === typeof ee ? function(ee) {
              if (Ye) return new Qe(BigInt(ee));
              if (xe(ee)) {
                if (ee !== ue(ee)) throw new Error(ee + " is not an integer.");
                return new se(ee)
              }
              return Oe(ee.toString())
            }(ee) : "string" === typeof ee ? Oe(ee) : "bigint" === typeof ee ? new Qe(ee) : ee
          }
          le.prototype.toArray = function(ee) {
            return Ie(this, ee)
          }, se.prototype.toArray = function(ee) {
            return Ie(this, ee)
          }, Qe.prototype.toArray = function(ee) {
            return Ie(this, ee)
          }, le.prototype.toString = function(Pe, Ne) {
            if (Pe === ee && (Pe = 10), 10 !== Pe || Ne) return ie(this, Pe, Ne);
            for (var Me, qe = this.value, ye = qe.length, Ye = String(qe[--ye]); --ye >= 0;) Me = String(qe[ye]), Ye += "0000000".slice(Me.length) + Me;
            return (this.sign ? "-" : "") + Ye
          }, se.prototype.toString = function(Pe, Ne) {
            return Pe === ee && (Pe = 10), 10 != Pe || Ne ? ie(this, Pe, Ne) : String(this.value)
          }, Qe.prototype.toString = se.prototype.toString, Qe.prototype.toJSON = le.prototype.toJSON = se.prototype.toJSON = function() {
            return this.toString()
          }, le.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, le.prototype.toJSNumber = le.prototype.valueOf, se.prototype.valueOf = function() {
            return this.value
          }, se.prototype.toJSNumber = se.prototype.valueOf, Qe.prototype.valueOf = Qe.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var ae = 0; ae < 1e3; ae++) te[ae] = ce(ae), ae > 0 && (te[-ae] = ce(-ae));
          return te.one = te[1], te.zero = te[0], te.minusOne = te[-1], te.max = Ge, te.min = re, te.gcd = Be, te.lcm = function(ee, Pe) {
            return ee = ce(ee).abs(), Pe = ce(Pe).abs(), ee.divide(Be(ee, Pe)).multiply(Pe)
          }, te.isInstance = function(ee) {
            return ee instanceof le || ee instanceof se || ee instanceof Qe
          }, te.randBetween = function(ee, Pe, Me) {
            ee = ce(ee), Pe = ce(Pe);
            var qe = Me || Math.random,
              ye = re(ee, Pe),
              Ye = Ge(ee, Pe).subtract(ye).add(1);
            if (Ye.isSmall) return ye.add(Math.floor(qe() * Ye));
            for (var le = Ie(Ye, Ne).value, se = [], Qe = !0, xe = 0; xe < le.length; xe++) {
              var Re = Qe ? le[xe] + (xe + 1 < le.length ? le[xe + 1] / Ne : 0) : Ne,
                Le = ue(qe() * Re);
              se.push(Le), Le < le[xe] && (Qe = !1)
            }
            return ye.add(te.vx(se, Ne, !1))
          }, te.vx = function(ee, Pe, Ne) {
            return fe(ee.map(ce), ce(Pe || 10), Ne)
          }, te
        }();
        ee.hasOwnProperty("exports") && (ee.exports = Pe)
      }(AN)), AN.exports),
      UN = ye(nN);

    function wN(ee, Pe, Ne) {
      let Me = 0;
      for (let qe = 0; qe < Ne; qe++) {
        const Ne = ee[Pe + qe];
        if (void 0 === Ne) break;
        Me += Ne * 16 ** qe
      }
      return Me
    }

    function EN(ee) {
      const Pe = [];
      for (let Ne = 0; Ne < ee.length; Ne++) {
        let Me = Number(ee[Ne]);
        for (let ee = 0; Me || ee < Pe.length; ee++) Me += 10 * (Pe[ee] || 0), Pe[ee] = Me % 16, Me = (Me - Pe[ee]) / 16
      }
      return Pe
    }
    class TN {
      static fromString(ee) {
        return new TN(function(ee) {
          const Pe = EN(ee),
            Ne = Array(4);
          for (let Me = 0; Me < 4; Me++) Ne[3 - Me] = wN(Pe, 4 * Me, 4);
          return Ne
        }(ee), ee)
      }
      static fromBit(ee) {
        const Pe = Array(4),
          Ne = Math.floor(ee / 16);
        for (let Me = 0; Me < 4; Me++) Pe[3 - Me] = Me === Ne ? 1 << ee - 16 * Ne : 0;
        return new TN(Pe)
      }
      constructor(ee, Pe) {
        this.parts = ee, this.str = Pe
      }
      and(ee) {
        let {
          parts: Pe
        } = ee;
        return new TN(this.parts.map(((ee, Ne) => ee & Pe[Ne])))
      }
      or(ee) {
        let {
          parts: Pe
        } = ee;
        return new TN(this.parts.map(((ee, Ne) => ee | Pe[Ne])))
      }
      xor(ee) {
        let {
          parts: Pe
        } = ee;
        return new TN(this.parts.map(((ee, Ne) => ee ^ Pe[Ne])))
      }
      not() {
        return new TN(this.parts.map((ee => ~ee)))
      }
      equals(ee) {
        let {
          parts: Pe
        } = ee;
        return this.parts.every(((ee, Ne) => ee === Pe[Ne]))
      }
      toString() {
        if (null != this.str) return this.str;
        const ee = new Array(16);
        return this.parts.forEach(((Pe, Ne) => {
          const Me = EN(Pe.toString());
          for (let qe = 0; qe < 4; qe++) ee[qe + 4 * Ne] = Me[3 - qe] || 0
        })), this.str = UN.vx(ee, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const oN = function() {
      try {
        return BigInt, !0
      } catch (ee) {
        return !1
      }
    }();
    oN && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const gN = {},
      GN = oN ? function(ee) {
        return BigInt(ee)
      } : function(ee) {
        return ee instanceof TN ? ee : ("number" === typeof ee && (ee = ee.toString()), null != gN[ee] || (gN[ee] = TN.fromString(ee)), gN[ee])
      },
      rN = GN(0),
      BN = oN ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rN) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rN)
      } : function() {
        let ee = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rN;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rN).and(ee)
      },
      CN = oN ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rN) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rN)
      } : function() {
        let ee = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rN;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rN).or(ee)
      },
      fN = oN ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rN) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rN)
      } : function() {
        let ee = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rN;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rN).xor(ee)
      },
      IN = oN ? function(ee, Pe) {
        return ee === Pe
      } : function(ee, Pe) {
        return null == ee || null == Pe ? ee == Pe : ee.equals(Pe)
      };
    var iN, ON, cN, aN, bN = {
      combine: function() {
        let ee = arguments.length <= 0 ? void 0 : arguments[0];
        for (let Pe = 1; Pe < arguments.length; Pe++) ee = CN(ee, Pe < 0 || arguments.length <= Pe ? void 0 : arguments[Pe]);
        return ee
      },
      add: function(ee, Pe) {
        return Pe === rN ? ee : CN(ee, Pe)
      },
      remove: function(ee, Pe) {
        return Pe === rN ? ee : fN(ee, BN(ee, Pe))
      },
      filter: BN,
      invert: oN ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rN)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rN).not()
      },
      has: function(ee, Pe) {
        return IN(BN(ee, Pe), Pe)
      },
      hasAny: function(ee, Pe) {
        return !IN(BN(ee, Pe), rN)
      },
      equals: IN,
      deserialize: GN,
      getFlag: oN ? function(ee) {
        return BigInt(1) << BigInt(ee)
      } : function(ee) {
        return TN.fromBit(ee)
      }
    };
    ! function(ee) {
      ee[ee.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", ee[ee.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", ee[ee.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", ee[ee.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", ee[ee.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", ee[ee.RATELIMITED = 4002] = "RATELIMITED", ee[ee.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", ee[ee.INVALID_VERSION = 4004] = "INVALID_VERSION", ee[ee.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(iN || (iN = {})),
    function(ee) {
      ee[ee.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", ee[ee.INVALID_COMMAND = 4002] = "INVALID_COMMAND", ee[ee.INVALID_GUILD = 4003] = "INVALID_GUILD", ee[ee.INVALID_EVENT = 4004] = "INVALID_EVENT", ee[ee.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", ee[ee.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", ee[ee.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", ee[ee.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", ee[ee.INVALID_TOKEN = 4009] = "INVALID_TOKEN", ee[ee.INVALID_USER = 4010] = "INVALID_USER"
    }(ON || (ON = {})),
    function(ee) {
      ee.LANDSCAPE = "landscape", ee.PORTRAIT = "portrait"
    }(cN || (cN = {})),
    function(ee) {
      ee.MOBILE = "mobile", ee.DESKTOP = "desktop"
    }(aN || (aN = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: bN.getFlag(0),
      KICK_MEMBERS: bN.getFlag(1),
      BAN_MEMBERS: bN.getFlag(2),
      ADMINISTRATOR: bN.getFlag(3),
      MANAGE_CHANNELS: bN.getFlag(4),
      MANAGE_GUILD: bN.getFlag(5),
      ADD_REACTIONS: bN.getFlag(6),
      VIEW_AUDIT_LOG: bN.getFlag(7),
      PRIORITY_SPEAKER: bN.getFlag(8),
      STREAM: bN.getFlag(9),
      VIEW_CHANNEL: bN.getFlag(10),
      SEND_MESSAGES: bN.getFlag(11),
      SEND_TTS_MESSAGES: bN.getFlag(12),
      MANAGE_MESSAGES: bN.getFlag(13),
      EMBED_LINKS: bN.getFlag(14),
      ATTACH_FILES: bN.getFlag(15),
      READ_MESSAGE_HISTORY: bN.getFlag(16),
      MENTION_EVERYONE: bN.getFlag(17),
      USE_EXTERNAL_EMOJIS: bN.getFlag(18),
      VIEW_GUILD_INSIGHTS: bN.getFlag(19),
      CONNECT: bN.getFlag(20),
      SPEAK: bN.getFlag(21),
      MUTE_MEMBERS: bN.getFlag(22),
      DEAFEN_MEMBERS: bN.getFlag(23),
      MOVE_MEMBERS: bN.getFlag(24),
      USE_VAD: bN.getFlag(25),
      CHANGE_NICKNAME: bN.getFlag(26),
      MANAGE_NICKNAMES: bN.getFlag(27),
      MANAGE_ROLES: bN.getFlag(28),
      MANAGE_WEBHOOKS: bN.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: bN.getFlag(30),
      USE_APPLICATION_COMMANDS: bN.getFlag(31),
      REQUEST_TO_SPEAK: bN.getFlag(32),
      MANAGE_EVENTS: bN.getFlag(33),
      MANAGE_THREADS: bN.getFlag(34),
      CREATE_PUBLIC_THREADS: bN.getFlag(35),
      CREATE_PRIVATE_THREADS: bN.getFlag(36),
      USE_EXTERNAL_STICKERS: bN.getFlag(37),
      SEND_MESSAGES_IN_THREADS: bN.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: bN.getFlag(39),
      MODERATE_MEMBERS: bN.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: bN.getFlag(41),
      USE_SOUNDBOARD: bN.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: bN.getFlag(43),
      CREATE_EVENTS: bN.getFlag(44),
      USE_EXTERNAL_SOUNDS: bN.getFlag(45),
      SEND_VOICE_MESSAGES: bN.getFlag(46),
      SEND_POLLS: bN.getFlag(49),
      USE_EXTERNAL_APPS: bN.getFlag(50)
    });

    function eM(ee) {
      return WN((Pe => {
        var Ne;
        const [Me] = null !== (Ne = Object.entries(ee).find((ee => {
          let [, Ne] = ee;
          return Ne === Pe
        }))) && void 0 !== Ne ? Ne : [];
        return null != Pe && void 0 === Me ? ee.UNHANDLED : Pe
      }), iP().or(OP()))
    }

    function PM(ee) {
      const Pe = CP().transform((Pe => {
        const Ne = ee.safeParse(Pe);
        return Ne.success ? Ne.data : ee._def.defaultValue()
      }));
      return Pe.overlayType = ee, Pe
    }
    const NM = pN.object({
        image_url: pN.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      MM = pN.object({
        mediaUrl: pN.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      qM = pN.object({
        access_token: pN.union([pN.string(), pN.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      yM = pN.object({
        access_token: pN.string(),
        user: pN.object({
          username: pN.string(),
          discriminator: pN.string(),
          id: pN.string(),
          avatar: pN.union([pN.string(), pN.null()]).optional(),
          public_flags: pN.number(),
          global_name: pN.union([pN.string(), pN.null()]).optional()
        }),
        scopes: pN.array(PM(pN.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(pN.literal(-1)).default(-1))),
        expires: pN.string(),
        application: pN.object({
          description: pN.string(),
          icon: pN.union([pN.string(), pN.null()]).optional(),
          id: pN.string(),
          rpc_origins: pN.array(pN.string()).optional(),
          name: pN.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      YM = pN.object({
        participants: pN.array(pN.object({
          id: pN.string(),
          username: pN.string(),
          global_name: pN.union([pN.string(), pN.null()]).optional(),
          discriminator: pN.string(),
          avatar: pN.union([pN.string(), pN.null()]).optional(),
          flags: pN.number(),
          bot: pN.boolean(),
          avatar_decoration_data: pN.union([pN.object({
            asset: pN.union([pN.string(), pN.null()]).optional(),
            skuId: pN.string().optional(),
            expiresAt: pN.number().optional()
          }), pN.null()]).optional(),
          premium_type: pN.union([pN.number(), pN.null()]).optional(),
          nickname: pN.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      tM = pN.object({
        command: pN.string(),
        options: pN.array(pN.object({
          name: pN.string(),
          value: pN.string()
        })).optional(),
        content: pN.string().max(2e3).optional(),
        require_launch_channel: pN.boolean().optional(),
        preview_image: pN.object({
          height: pN.number(),
          url: pN.string(),
          width: pN.number()
        }).optional(),
        components: pN.array(pN.object({
          type: pN.literal(1),
          components: pN.array(pN.object({
            type: pN.literal(2),
            style: pN.number().gte(1).lte(5),
            label: pN.string().max(80).optional(),
            custom_id: pN.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: pN.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      lM = pN.object({
        success: pN.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      sM = pN.object({
        custom_id: pN.string().max(64).optional(),
        message: pN.string().max(1e3),
        link_id: pN.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      QM = pN.object({
        success: pN.boolean(),
        didCopyLink: pN.boolean(),
        didSendMessage: pN.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      xM = pN.object({
        relationships: pN.array(pN.object({
          type: pN.number(),
          user: pN.object({
            id: pN.string(),
            username: pN.string(),
            global_name: pN.union([pN.string(), pN.null()]).optional(),
            discriminator: pN.string(),
            avatar: pN.union([pN.string(), pN.null()]).optional(),
            flags: pN.number(),
            bot: pN.boolean(),
            avatar_decoration_data: pN.union([pN.object({
              asset: pN.union([pN.string(), pN.null()]).optional(),
              skuId: pN.string().optional(),
              expiresAt: pN.number().optional()
            }), pN.null()]).optional(),
            premium_type: pN.union([pN.number(), pN.null()]).optional()
          }),
          presence: pN.object({
            status: pN.string(),
            activity: pN.union([pN.object({
              session_id: pN.string().optional(),
              type: pN.number().optional(),
              name: pN.string(),
              url: pN.union([pN.string(), pN.null()]).optional(),
              application_id: pN.string().optional(),
              status_display_type: pN.number().optional(),
              state: pN.string().optional(),
              state_url: pN.string().optional(),
              details: pN.string().optional(),
              details_url: pN.string().optional(),
              emoji: pN.union([pN.object({
                name: pN.string(),
                id: pN.union([pN.string(), pN.null()]).optional(),
                animated: pN.union([pN.boolean(), pN.null()]).optional()
              }), pN.null()]).optional(),
              assets: pN.object({
                large_image: pN.string().optional(),
                large_text: pN.string().optional(),
                large_url: pN.string().optional(),
                small_image: pN.string().optional(),
                small_text: pN.string().optional(),
                small_url: pN.string().optional()
              }).optional(),
              timestamps: pN.object({
                start: pN.number().optional(),
                end: pN.number().optional()
              }).optional(),
              party: pN.object({
                id: pN.string().optional(),
                size: pN.array(pN.number()).min(2).max(2).optional(),
                privacy: pN.number().optional()
              }).optional(),
              secrets: pN.object({
                match: pN.string().optional(),
                join: pN.string().optional()
              }).optional(),
              sync_id: pN.string().optional(),
              created_at: pN.number().optional(),
              instance: pN.boolean().optional(),
              flags: pN.number().optional(),
              metadata: pN.object({}).optional(),
              platform: pN.string().optional(),
              supported_platforms: pN.array(pN.string()).optional(),
              buttons: pN.array(pN.string()).optional(),
              hangStatus: pN.string().optional()
            }), pN.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      RM = pN.object({
        user_id: pN.string(),
        content: pN.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      LM = pN.object({
        id: pN.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      mM = pN.union([pN.object({
        id: pN.string(),
        username: pN.string(),
        global_name: pN.union([pN.string(), pN.null()]).optional(),
        discriminator: pN.string(),
        avatar: pN.union([pN.string(), pN.null()]).optional(),
        flags: pN.number(),
        bot: pN.boolean(),
        avatar_decoration_data: pN.union([pN.object({
          asset: pN.union([pN.string(), pN.null()]).optional(),
          skuId: pN.string().optional(),
          expiresAt: pN.number().optional()
        }), pN.null()]).optional(),
        premium_type: pN.union([pN.number(), pN.null()]).optional()
      }), pN.null()]),
      hM = pN.object({
        quest_id: pN.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      uM = pN.object({
        quest_id: pN.string(),
        is_enrolled: pN.boolean(),
        enrolled_at: pN.union([pN.string(), pN.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      HM = pN.object({
        quest_id: pN.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      XM = pN.object({
        success: pN.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      dM = pN.object({
        quest_id: pN.string(),
        enrolled_at: pN.union([pN.string(), pN.null()]).optional(),
        completed_at: pN.union([pN.string(), pN.null()]).optional(),
        external_cta_url: pN.string()
      }).describe('Response for "GET_QUEST" Command'),
      VM = pN.object({
        ticket: pN.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var FM;
    ! function(ee) {
      ee.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", ee.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", ee.AUTHENTICATE = "AUTHENTICATE", ee.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", ee.SHARE_INTERACTION = "SHARE_INTERACTION", ee.SHARE_LINK = "SHARE_LINK", ee.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", ee.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", ee.GET_USER = "GET_USER", ee.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", ee.QUEST_START_TIMER = "QUEST_START_TIMER", ee.GET_QUEST = "GET_QUEST", ee.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(FM || (FM = {}));
    const SM = pN.object({}).optional().nullable(),
      ZM = pN.void(),
      jM = {
        [FM.INITIATE_IMAGE_UPLOAD]: {
          request: ZM,
          response: NM
        },
        [FM.OPEN_SHARE_MOMENT_DIALOG]: {
          request: MM,
          response: SM
        },
        [FM.AUTHENTICATE]: {
          request: qM,
          response: yM
        },
        [FM.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: ZM,
          response: YM
        },
        [FM.SHARE_INTERACTION]: {
          request: tM,
          response: lM
        },
        [FM.SHARE_LINK]: {
          request: sM,
          response: QM
        },
        [FM.GET_RELATIONSHIPS]: {
          request: ZM,
          response: xM
        },
        [FM.INVITE_USER_EMBEDDED]: {
          request: RM,
          response: SM
        },
        [FM.GET_USER]: {
          request: LM,
          response: mM
        },
        [FM.GET_QUEST_ENROLLMENT_STATUS]: {
          request: hM,
          response: uM
        },
        [FM.QUEST_START_TIMER]: {
          request: HM,
          response: XM
        },
        [FM.GET_QUEST]: {
          request: ZM,
          response: dM
        },
        [FM.REQUEST_PROXY_TICKET_REFRESH]: {
          request: ZM,
          response: VM
        }
      },
      KM = "DISPATCH";
    var zM;
    ! function(ee) {
      ee.AUTHORIZE = "AUTHORIZE", ee.GET_GUILDS = "GET_GUILDS", ee.GET_GUILD = "GET_GUILD", ee.GET_CHANNEL = "GET_CHANNEL", ee.GET_CHANNELS = "GET_CHANNELS", ee.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", ee.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", ee.SUBSCRIBE = "SUBSCRIBE", ee.UNSUBSCRIBE = "UNSUBSCRIBE", ee.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", ee.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", ee.SET_ACTIVITY = "SET_ACTIVITY", ee.GET_SKUS = "GET_SKUS", ee.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", ee.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", ee.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", ee.START_PURCHASE = "START_PURCHASE", ee.SET_CONFIG = "SET_CONFIG", ee.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", ee.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", ee.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", ee.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", ee.CAPTURE_LOG = "CAPTURE_LOG", ee.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", ee.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", ee.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", ee.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", ee.AUTHENTICATE = "AUTHENTICATE", ee.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", ee.GET_QUEST = "GET_QUEST", ee.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", ee.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", ee.GET_USER = "GET_USER", ee.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", ee.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", ee.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", ee.QUEST_START_TIMER = "QUEST_START_TIMER", ee.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", ee.SHARE_INTERACTION = "SHARE_INTERACTION", ee.SHARE_LINK = "SHARE_LINK"
    }(zM || (zM = {}));
    const WM = sN({
        cmd: iP(),
        data: yN(),
        evt: MN(),
        nonce: iP()
      }).passthrough(),
      kM = (eM(Object.assign(Object.assign({}, yM.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), xM.shape.relationships.element),
      DM = sN({
        id: iP(),
        username: iP(),
        discriminator: iP(),
        global_name: iP().optional().nullable(),
        avatar: iP().optional().nullable(),
        avatar_decoration_data: sN({
          asset: iP(),
          sku_id: iP().optional()
        }).nullable(),
        bot: bP(),
        flags: OP().optional().nullable(),
        premium_type: OP().optional().nullable()
      }),
      JM = sN({
        user: DM,
        nick: iP().optional().nullable(),
        roles: lN(iP()),
        joined_at: iP(),
        deaf: bP(),
        mute: bP()
      }),
      vM = sN({
        user_id: iP(),
        nick: iP().optional().nullable(),
        guild_id: iP(),
        avatar: iP().optional().nullable(),
        avatar_decoration_data: sN({
          asset: iP(),
          sku_id: iP().optional().nullable()
        }).optional().nullable(),
        color_string: iP().optional().nullable()
      }),
      pM = sN({
        id: iP(),
        name: iP().optional().nullable(),
        roles: lN(iP()).optional().nullable(),
        user: DM.optional().nullable(),
        require_colons: bP().optional().nullable(),
        managed: bP().optional().nullable(),
        animated: bP().optional().nullable(),
        available: bP().optional().nullable()
      }),
      AM = sN({
        mute: bP(),
        deaf: bP(),
        self_mute: bP(),
        self_deaf: bP(),
        suppress: bP()
      }),
      nM = sN({
        mute: bP(),
        nick: iP(),
        user: DM,
        voice_state: AM,
        volume: OP()
      }),
      UM = eM({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      wM = sN({
        name: iP(),
        type: OP(),
        url: iP().optional().nullable(),
        created_at: OP().optional().nullable(),
        timestamps: sN({
          start: OP(),
          end: OP()
        }).partial().optional().nullable(),
        application_id: iP().optional().nullable(),
        details: iP().optional().nullable(),
        details_url: iP().url().optional().nullable(),
        state: iP().optional().nullable(),
        state_url: iP().url().optional().nullable(),
        emoji: pM.optional().nullable(),
        party: sN({
          id: iP().optional().nullable(),
          size: lN(OP()).optional().nullable()
        }).optional().nullable(),
        assets: sN({
          large_image: iP().nullable(),
          large_text: iP().nullable(),
          large_url: iP().url().optional().nullable(),
          small_image: iP().nullable(),
          small_text: iP().nullable(),
          small_url: iP().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: sN({
          join: iP(),
          match: iP()
        }).partial().optional().nullable(),
        instance: bP().optional().nullable(),
        flags: OP().optional().nullable()
      }),
      EM = sN({
        id: iP(),
        type: eM({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: iP(),
        deny: iP()
      }),
      TM = {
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
      oM = sN({
        id: iP(),
        type: eM(TM),
        guild_id: iP().optional().nullable(),
        position: OP().optional().nullable(),
        permission_overwrites: lN(EM).optional().nullable(),
        name: iP().optional().nullable(),
        topic: iP().optional().nullable(),
        nsfw: bP().optional().nullable(),
        last_message_id: iP().optional().nullable(),
        bitrate: OP().optional().nullable(),
        user_limit: OP().optional().nullable(),
        rate_limit_per_user: OP().optional().nullable(),
        recipients: lN(DM).optional().nullable(),
        icon: iP().optional().nullable(),
        owner_id: iP().optional().nullable(),
        application_id: iP().optional().nullable(),
        parent_id: iP().optional().nullable(),
        last_pin_timestamp: iP().optional().nullable()
      }),
      gM = sN({
        user: DM,
        guild_id: iP(),
        status: UM,
        activities: lN(wM),
        client_status: sN({
          desktop: UM,
          mobile: UM,
          web: UM
        }).partial()
      }),
      GM = sN({
        id: iP(),
        name: iP(),
        color: OP(),
        hoist: bP(),
        position: OP(),
        permissions: iP(),
        managed: bP(),
        mentionable: bP()
      }),
      rM = (sN({
        id: iP(),
        name: iP(),
        owner_id: iP(),
        icon: iP().nullable(),
        icon_hash: iP().optional().nullable(),
        splash: iP().nullable(),
        discovery_splash: iP().nullable(),
        owner: bP().optional().nullable(),
        permissions: iP().optional().nullable(),
        region: iP(),
        afk_channel_id: iP().nullable(),
        afk_timeout: OP(),
        widget_enabled: bP().optional().nullable(),
        widget_channel_id: iP().optional().nullable(),
        verification_level: OP(),
        default_message_notifications: OP(),
        explicit_content_filter: OP(),
        roles: lN(GM),
        emojis: lN(pM),
        features: lN(iP()),
        mfa_level: OP(),
        application_id: iP().nullable(),
        system_channel_id: iP().nullable(),
        system_channel_flags: OP(),
        rules_channel_id: iP().nullable(),
        joined_at: iP().optional().nullable(),
        large: bP().optional().nullable(),
        unavailable: bP().optional().nullable(),
        member_count: OP().optional().nullable(),
        voice_states: lN(AM).optional().nullable(),
        members: lN(JM).optional().nullable(),
        channels: lN(oM).optional().nullable(),
        presences: lN(gM).optional().nullable(),
        max_presences: OP().optional().nullable(),
        max_members: OP().optional().nullable(),
        vanity_url_code: iP().nullable(),
        description: iP().nullable(),
        banner: iP().nullable(),
        premium_tier: OP(),
        premium_subscription_count: OP().optional().nullable(),
        preferred_locale: iP(),
        public_updates_channel_id: iP().nullable(),
        max_video_channel_users: OP().optional().nullable(),
        approximate_member_count: OP().optional().nullable(),
        approximate_presence_count: OP().optional().nullable()
      }), sN({
        id: iP(),
        guild_id: iP(),
        type: OP(),
        name: iP()
      })),
      BM = sN({
        id: iP(),
        filename: iP(),
        size: OP(),
        url: iP(),
        proxy_url: iP(),
        height: OP().optional().nullable(),
        width: OP().optional().nullable()
      }),
      CM = sN({
        text: iP(),
        icon_url: iP().optional().nullable(),
        proxy_icon_url: iP().optional().nullable()
      }),
      fM = sN({
        url: iP().optional().nullable(),
        proxy_url: iP().optional().nullable(),
        height: OP().optional().nullable(),
        width: OP().optional().nullable()
      }),
      IM = fM.omit({
        proxy_url: !0
      }),
      iM = sN({
        name: iP().optional().nullable(),
        url: iP().optional().nullable()
      }),
      OM = sN({
        name: iP().optional().nullable(),
        url: iP().optional().nullable(),
        icon_url: iP().optional().nullable(),
        proxy_icon_url: iP().optional().nullable()
      }),
      cM = sN({
        name: iP(),
        value: iP(),
        inline: bP()
      }),
      aM = sN({
        title: iP().optional().nullable(),
        type: iP().optional().nullable(),
        description: iP().optional().nullable(),
        url: iP().optional().nullable(),
        timestamp: iP().optional().nullable(),
        color: OP().optional().nullable(),
        footer: CM.optional().nullable(),
        image: fM.optional().nullable(),
        thumbnail: fM.optional().nullable(),
        video: IM.optional().nullable(),
        provider: iM.optional().nullable(),
        author: OM.optional().nullable(),
        fields: lN(cM).optional().nullable()
      }),
      bM = sN({
        count: OP(),
        me: bP(),
        emoji: pM
      }),
      eq = sN({
        type: OP(),
        party_id: iP().optional().nullable()
      }),
      Pq = sN({
        id: iP(),
        cover_image: iP().optional().nullable(),
        description: iP(),
        icon: iP().optional().nullable(),
        name: iP()
      }),
      Nq = sN({
        message_id: iP().optional().nullable(),
        channel_id: iP().optional().nullable(),
        guild_id: iP().optional().nullable()
      }),
      Mq = sN({
        id: iP(),
        channel_id: iP(),
        guild_id: iP().optional().nullable(),
        author: DM.optional().nullable(),
        member: JM.optional().nullable(),
        content: iP(),
        timestamp: iP(),
        edited_timestamp: iP().optional().nullable(),
        tts: bP(),
        mention_everyone: bP(),
        mentions: lN(DM),
        mention_roles: lN(iP()),
        mention_channels: lN(rM),
        attachments: lN(BM),
        embeds: lN(aM),
        reactions: lN(bM).optional().nullable(),
        nonce: xN([iP(), OP()]).optional().nullable(),
        pinned: bP(),
        webhook_id: iP().optional().nullable(),
        type: OP(),
        activity: eq.optional().nullable(),
        application: Pq.optional().nullable(),
        message_reference: Nq.optional().nullable(),
        flags: OP().optional().nullable(),
        stickers: lN(yN()).optional().nullable(),
        referenced_message: yN().optional().nullable()
      }),
      qq = sN({
        id: iP(),
        name: iP()
      }),
      yq = sN({
        type: eM({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: OP(),
        name: iP()
      }),
      Yq = sN({
        type: eM({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: bP(),
        threshold: OP(),
        shortcut: lN(yq),
        delay: OP()
      }),
      tq = sN({
        device_id: iP(),
        volume: OP(),
        available_devices: lN(qq)
      }),
      lq = (sN({
        type: eM({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: iP(),
        vendor: sN({
          name: iP(),
          url: iP()
        }),
        model: sN({
          name: iP(),
          url: iP()
        }),
        related: lN(iP()),
        echo_cancellation: bP().optional().nullable(),
        noise_suppression: bP().optional().nullable(),
        automatic_gain_control: bP().optional().nullable(),
        hardware_mute: bP().optional().nullable()
      }), sN({
        id: iP(),
        name: iP(),
        type: eM({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: sN({
          amount: OP(),
          currency: iP()
        }),
        application_id: iP(),
        flags: OP(),
        release_date: iP().nullable()
      })),
      sq = sN({
        id: iP(),
        sku_id: iP(),
        application_id: iP(),
        user_id: iP(),
        gift_code_flags: OP(),
        type: eM({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: iP().optional().nullable(),
        branches: lN(iP()).optional().nullable(),
        starts_at: iP().optional().nullable(),
        ends_at: iP().optional().nullable(),
        parent_id: iP().optional().nullable(),
        consumed: bP().optional().nullable(),
        deleted: bP().optional().nullable(),
        gift_code_batch_id: iP().optional().nullable()
      }),
      Qq = (eM({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), eM({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      xq = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      Rq = (eM(xq), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      Lq = (eM(Rq), "ERROR");
    var mq;
    ! function(ee) {
      ee.READY = "READY", ee.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", ee.SPEAKING_START = "SPEAKING_START", ee.SPEAKING_STOP = "SPEAKING_STOP", ee.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", ee.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", ee.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", ee.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", ee.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", ee.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", ee.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", ee.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", ee.ACTIVITY_JOIN = "ACTIVITY_JOIN", ee.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(mq || (mq = {}));
    const hq = WM.extend({
        evt: SN(mq),
        nonce: iP().nullable(),
        cmd: VN(KM),
        data: sN({}).passthrough()
      }),
      uq = WM.extend({
        evt: VN(Lq),
        data: sN({
          code: OP(),
          message: iP().optional()
        }).passthrough(),
        cmd: SN(zM),
        nonce: iP().nullable()
      }),
      Hq = hq.extend({
        evt: iP()
      }),
      Xq = xN([hq, Hq, uq]);
    const dq = {
      [mq.READY]: {
        payload: hq.extend({
          evt: VN(mq.READY),
          data: sN({
            v: OP(),
            config: sN({
              cdn_host: iP().optional(),
              api_endpoint: iP(),
              environment: iP()
            }),
            user: sN({
              id: iP(),
              username: iP(),
              discriminator: iP(),
              avatar: iP().optional()
            }).optional()
          })
        })
      },
      [mq.VOICE_STATE_UPDATE]: {
        payload: hq.extend({
          evt: VN(mq.VOICE_STATE_UPDATE),
          data: nM
        }),
        subscribeArgs: sN({
          channel_id: iP()
        })
      },
      [mq.SPEAKING_START]: {
        payload: hq.extend({
          evt: VN(mq.SPEAKING_START),
          data: sN({
            lobby_id: iP().optional(),
            channel_id: iP().optional(),
            user_id: iP()
          })
        }),
        subscribeArgs: sN({
          lobby_id: iP().nullable().optional(),
          channel_id: iP().nullable().optional()
        })
      },
      [mq.SPEAKING_STOP]: {
        payload: hq.extend({
          evt: VN(mq.SPEAKING_STOP),
          data: sN({
            lobby_id: iP().optional(),
            channel_id: iP().optional(),
            user_id: iP()
          })
        }),
        subscribeArgs: sN({
          lobby_id: iP().nullable().optional(),
          channel_id: iP().nullable().optional()
        })
      },
      [mq.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: hq.extend({
          evt: VN(mq.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: sN({
            layout_mode: eM(Rq)
          })
        })
      },
      [mq.ORIENTATION_UPDATE]: {
        payload: hq.extend({
          evt: VN(mq.ORIENTATION_UPDATE),
          data: sN({
            screen_orientation: eM(xq),
            orientation: SN(cN)
          })
        })
      },
      [mq.CURRENT_USER_UPDATE]: {
        payload: hq.extend({
          evt: VN(mq.CURRENT_USER_UPDATE),
          data: DM
        })
      },
      [mq.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: hq.extend({
          evt: VN(mq.CURRENT_GUILD_MEMBER_UPDATE),
          data: vM
        }),
        subscribeArgs: sN({
          guild_id: iP()
        })
      },
      [mq.ENTITLEMENT_CREATE]: {
        payload: hq.extend({
          evt: VN(mq.ENTITLEMENT_CREATE),
          data: sN({
            entitlement: sq
          })
        })
      },
      [mq.THERMAL_STATE_UPDATE]: {
        payload: hq.extend({
          evt: VN(mq.THERMAL_STATE_UPDATE),
          data: sN({
            thermal_state: Qq
          })
        })
      },
      [mq.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: hq.extend({
          evt: VN(mq.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: sN({
            participants: YM.shape.participants
          })
        })
      },
      [mq.RELATIONSHIP_UPDATE]: {
        payload: hq.extend({
          evt: VN(mq.RELATIONSHIP_UPDATE),
          data: kM
        })
      },
      [mq.ACTIVITY_JOIN]: {
        payload: hq.extend({
          evt: VN(mq.ACTIVITY_JOIN),
          data: sN({
            applicationId: iP(),
            secret: iP()
          })
        })
      },
      [mq.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: hq.extend({
          evt: VN(mq.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: sN({
            quest_id: iP(),
            is_enrolled: bP(),
            enrolled_at: iP().date()
          })
        })
      }
    };
    const Vq = sN({}).nullable(),
      Fq = sN({
        code: iP()
      }),
      Sq = sN({
        guilds: lN(sN({
          id: iP(),
          name: iP()
        }))
      }),
      Zq = sN({
        id: iP(),
        name: iP(),
        icon_url: iP().optional(),
        members: lN(JM)
      }),
      jq = sN({
        id: iP(),
        type: eM(TM),
        guild_id: iP().optional().nullable(),
        name: iP().optional().nullable(),
        topic: iP().optional().nullable(),
        bitrate: OP().optional().nullable(),
        user_limit: OP().optional().nullable(),
        position: OP().optional().nullable(),
        voice_states: lN(nM),
        messages: lN(Mq)
      }),
      Kq = sN({
        channels: lN(oM)
      }),
      zq = (jq.nullable(), jq.nullable()),
      Wq = jq.nullable(),
      kq = (sN({
        input: tq,
        output: tq,
        mode: Yq,
        automatic_gain_control: bP(),
        echo_cancellation: bP(),
        noise_suppression: bP(),
        qos: bP(),
        silence_warning: bP(),
        deaf: bP(),
        mute: bP()
      }), sN({
        evt: iP()
      })),
      Dq = sN({
        shortcut: yq
      }),
      Jq = wM,
      vq = sN({
        skus: lN(lq)
      }),
      pq = sN({
        entitlements: lN(sq)
      }),
      Aq = lN(sq).nullable(),
      nq = sN({
        use_interactive_pip: bP()
      }),
      Uq = sN({
        locale: iP()
      }),
      wq = sN({
        enabled: bP()
      }),
      Eq = sN({
        permissions: aP().or(iP())
      }),
      Tq = PM(sN({
        opened: bP().or(MN())
      }).default({
        opened: null
      })),
      oq = sN({
        iosKeyboardResizesView: KN(bP())
      }),
      gq = WM.extend({
        cmd: SN(zM),
        evt: MN()
      });

    function Gq(ee) {
      let {
        cmd: Pe,
        data: Ne
      } = ee;
      switch (Pe) {
        case zM.AUTHORIZE:
          return Fq.parse(Ne);
        case zM.CAPTURE_SHORTCUT:
          return Dq.parse(Ne);
        case zM.ENCOURAGE_HW_ACCELERATION:
          return wq.parse(Ne);
        case zM.GET_CHANNEL:
          return jq.parse(Ne);
        case zM.GET_CHANNELS:
          return Kq.parse(Ne);
        case zM.GET_CHANNEL_PERMISSIONS:
          return Eq.parse(Ne);
        case zM.GET_GUILD:
          return Zq.parse(Ne);
        case zM.GET_GUILDS:
          return Sq.parse(Ne);
        case zM.GET_PLATFORM_BEHAVIORS:
          return oq.parse(Ne);
        case zM.GET_CHANNEL:
          return jq.parse(Ne);
        case zM.SELECT_TEXT_CHANNEL:
          return Wq.parse(Ne);
        case zM.SELECT_VOICE_CHANNEL:
          return zq.parse(Ne);
        case zM.SET_ACTIVITY:
          return Jq.parse(Ne);
        case zM.GET_SKUS_EMBEDDED:
          return vq.parse(Ne);
        case zM.GET_ENTITLEMENTS_EMBEDDED:
          return pq.parse(Ne);
        case zM.SET_CONFIG:
          return nq.parse(Ne);
        case zM.START_PURCHASE:
          return Aq.parse(Ne);
        case zM.SUBSCRIBE:
        case zM.UNSUBSCRIBE:
          return kq.parse(Ne);
        case zM.USER_SETTINGS_GET_LOCALE:
          return Uq.parse(Ne);
        case zM.OPEN_EXTERNAL_LINK:
          return Tq.parse(Ne);
        case zM.SET_ORIENTATION_LOCK_STATE:
        case zM.SET_CERTIFIED_DEVICES:
        case zM.SEND_ANALYTICS_EVENT:
        case zM.OPEN_INVITE_DIALOG:
        case zM.CAPTURE_LOG:
        case zM.GET_SKUS:
        case zM.GET_ENTITLEMENTS:
          return Vq.parse(Ne);
        case zM.AUTHENTICATE:
        case zM.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case zM.GET_QUEST:
        case zM.GET_QUEST_ENROLLMENT_STATUS:
        case zM.GET_RELATIONSHIPS:
        case zM.GET_USER:
        case zM.INITIATE_IMAGE_UPLOAD:
        case zM.INVITE_USER_EMBEDDED:
        case zM.OPEN_SHARE_MOMENT_DIALOG:
        case zM.QUEST_START_TIMER:
        case zM.REQUEST_PROXY_TICKET_REFRESH:
        case zM.SHARE_INTERACTION:
        case zM.SHARE_LINK:
          const {
            response: ee
          } = jM[Pe];
          return ee.parse(Ne);
        default:
          ! function(ee, Pe) {
            throw Pe
          }(0, new Error(`Unrecognized command ${Pe}`))
      }
    }
    sN({
      frame_id: iP(),
      platform: SN(aN).optional().nullable()
    }), sN({
      v: VN(1),
      encoding: VN("json").optional(),
      client_id: iP(),
      frame_id: iP()
    });
    const rq = sN({
        code: OP(),
        message: iP().optional()
      }),
      Bq = sN({
        evt: iP().nullable(),
        nonce: iP().nullable(),
        data: yN().nullable(),
        cmd: iP()
      }).passthrough();

    function Cq(ee) {
      const Pe = Bq.parse(ee);
      return null != Pe.evt ? Pe.evt === Lq ? uq.parse(Pe) : function(ee) {
        const Pe = ee.evt;
        if (!(Pe in mq)) throw new Error(`Unrecognized event type ${ee.evt}`);
        return dq[Pe].payload.parse(ee)
      }(Xq.parse(Pe)) : function(ee) {
        return Object.assign(Object.assign({}, ee), {
          data: Gq(ee)
        })
      }(gq.passthrough().parse(Pe))
    }

    function fq(ee, Pe, Ne) {
      let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const qe = WM.extend({
        cmd: VN(Pe),
        data: Ne
      });
      return async Ne => {
        const ye = await ee({
          cmd: Pe,
          args: Ne,
          transfer: Me(Ne)
        });
        return qe.parse(ye).data
      }
    }

    function Iq(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const Ne = jM[ee].response,
        Me = WM.extend({
          cmd: VN(ee),
          data: Ne
        });
      return Ne => async qe => {
        const ye = await Ne({
          cmd: ee,
          args: qe,
          transfer: Pe(qe)
        });
        return Me.parse(ye).data
      }
    }
    const iq = ee => fq(ee, zM.AUTHORIZE, Fq),
      Oq = ee => fq(ee, zM.CAPTURE_LOG, Vq),
      cq = ee => fq(ee, zM.ENCOURAGE_HW_ACCELERATION, wq),
      aq = ee => fq(ee, zM.GET_CHANNEL, jq),
      bq = ee => fq(ee, zM.GET_ENTITLEMENTS_EMBEDDED, pq),
      ey = ee => fq(ee, zM.GET_SKUS_EMBEDDED, vq),
      Py = ee => fq(ee, zM.GET_CHANNEL_PERMISSIONS, Eq),
      Ny = ee => fq(ee, zM.GET_PLATFORM_BEHAVIORS, oq),
      My = ee => fq(ee, zM.OPEN_EXTERNAL_LINK, Tq),
      qy = ee => fq(ee, zM.OPEN_INVITE_DIALOG, Vq);
    wM.JL({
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
      type: wM.shape.type.optional(),
      instance: wM.shape.instance.optional()
    }).nullable();
    const yy = ee => fq(ee, zM.SET_ACTIVITY, Jq),
      Yy = ee => fq(ee, zM.SET_CONFIG, nq);
    const ty = ee => ({
        lock_state: ee.lock_state,
        picture_in_picture_lock_state: ee.picture_in_picture_lock_state
      }),
      ly = ee => function(ee) {
        let {
          sendCommand: Pe,
          cmd: Ne,
          response: Me,
          fallbackTransform: qe,
          transferTransform: ye = () => {}
        } = ee;
        const Ye = WM.extend({
          cmd: VN(Ne),
          data: Me
        });
        return async ee => {
          try {
            const Me = await Pe({
              cmd: Ne,
              args: ee,
              transfer: ye(ee)
            });
            return Ye.parse(Me).data
          } catch (Me) {
            if (Me.code === ON.INVALID_PAYLOAD) {
              const Me = qe(ee),
                te = await Pe({
                  cmd: Ne,
                  args: Me,
                  transfer: ye(Me)
                });
              return Ye.parse(te).data
            }
            throw Me
          }
        }
      }({
        sendCommand: ee,
        cmd: zM.SET_ORIENTATION_LOCK_STATE,
        response: Vq,
        fallbackTransform: ty
      }),
      sy = ee => fq(ee, zM.START_PURCHASE, Aq),
      Qy = ee => fq(ee, zM.USER_SETTINGS_GET_LOCALE, Uq),
      xy = Iq(FM.AUTHENTICATE),
      Ry = Iq(FM.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      Ly = Iq(FM.GET_QUEST),
      my = Iq(FM.GET_QUEST_ENROLLMENT_STATUS),
      hy = Iq(FM.GET_RELATIONSHIPS),
      uy = Iq(FM.GET_USER),
      Hy = Iq(FM.INITIATE_IMAGE_UPLOAD),
      Xy = Iq(FM.INVITE_USER_EMBEDDED),
      dy = Iq(FM.OPEN_SHARE_MOMENT_DIALOG),
      Vy = Iq(FM.QUEST_START_TIMER),
      Fy = Iq(FM.REQUEST_PROXY_TICKET_REFRESH),
      Sy = Iq(FM.SHARE_INTERACTION),
      Zy = Iq(FM.SHARE_LINK);
    class jy extends Error {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(Pe), this.code = ee, this.message = Pe, this.name = "Discord SDK Error"
      }
    }
    const Ky = ["log", "warn", "debug", "info", "error"];
    var zy = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let Wy;
    const ky = new Uint8Array(16);
    const Dy = [];
    for (let XY = 0; XY < 256; ++XY) Dy.push((XY + 256).toString(16).slice(1));

    function Jy(ee, Pe, Ne) {
      if (zy.randomUUID && !Pe && !ee) return zy.randomUUID();
      const Me = (ee = ee || {}).random ?? ee.rng?.() ?? function() {
        if (!Wy) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          Wy = crypto.getRandomValues.bind(crypto)
        }
        return Wy(ky)
      }();
      if (Me.length < 16) throw new Error("Random bytes length must be >= 16");
      return Me[6] = 15 & Me[6] | 64, Me[8] = 63 & Me[8] | 128,
        function(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (Dy[ee[Pe + 0]] + Dy[ee[Pe + 1]] + Dy[ee[Pe + 2]] + Dy[ee[Pe + 3]] + "-" + Dy[ee[Pe + 4]] + Dy[ee[Pe + 5]] + "-" + Dy[ee[Pe + 6]] + Dy[ee[Pe + 7]] + "-" + Dy[ee[Pe + 8]] + Dy[ee[Pe + 9]] + "-" + Dy[ee[Pe + 10]] + Dy[ee[Pe + 11]] + Dy[ee[Pe + 12]] + Dy[ee[Pe + 13]] + Dy[ee[Pe + 14]] + Dy[ee[Pe + 15]]).toLowerCase()
        }(Me)
    }
    var vy;
    ! function(ee) {
      ee[ee.HANDSHAKE = 0] = "HANDSHAKE", ee[ee.FRAME = 1] = "FRAME", ee[ee.CLOSE = 2] = "CLOSE", ee[ee.HELLO = 3] = "HELLO"
    }(vy || (vy = {}));
    const py = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class Ay {
      getTransfer(ee) {
        var Pe;
        switch (ee.cmd) {
          case zM.SUBSCRIBE:
          case zM.UNSUBSCRIBE:
            return;
          default:
            return null !== (Pe = ee.transfer) && void 0 !== Pe ? Pe : void 0
        }
      }
      constructor(ee, Pe) {
        var Ne;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new xe, this.pendingCommands = new Map, this.sendCommand = ee => {
            var Pe;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const Ne = Jy();
            null === (Pe = this.source) || void 0 === Pe || Pe.postMessage([vy.FRAME, Object.assign(Object.assign({}, ee), {
              nonce: Ne
            })], this.sourceOrigin, this.getTransfer(ee));
            return new Promise(((ee, Pe) => {
              this.pendingCommands.set(Ne, {
                resolve: ee,
                reject: Pe
              })
            }))
          }, this.commands = (Ne = this.sendCommand, {
            authorize: iq(Ne),
            captureLog: Oq(Ne),
            encourageHardwareAcceleration: cq(Ne),
            getChannel: aq(Ne),
            getChannelPermissions: Py(Ne),
            getEntitlements: bq(Ne),
            getPlatformBehaviors: Ny(Ne),
            getSkus: ey(Ne),
            openExternalLink: My(Ne),
            openInviteDialog: qy(Ne),
            setActivity: yy(Ne),
            setConfig: Yy(Ne),
            setOrientationLockState: ly(Ne),
            startPurchase: sy(Ne),
            userSettingsGetLocale: Qy(Ne),
            getInstanceConnectedParticipants: Ry(Ne),
            authenticate: xy(Ne),
            getActivityInstanceConnectedParticipants: Ry(Ne),
            getQuest: Ly(Ne),
            getQuestEnrollmentStatus: my(Ne),
            getRelationships: hy(Ne),
            getUser: uy(Ne),
            initiateImageUpload: Hy(Ne),
            inviteUserEmbedded: Xy(Ne),
            openShareMomentDialog: dy(Ne),
            questStartTimer: Vy(Ne),
            requestProxyTicketRefresh: Fy(Ne),
            shareInteraction: Sy(Ne),
            shareLink: Zy(Ne)
          }), this.handleMessage = ee => {
            if (!py.has(ee.origin)) return;
            const Pe = ee.data;
            if (!Array.isArray(Pe)) return;
            const [Ne, Me] = Pe;
            switch (Ne) {
              case vy.HELLO:
                return;
              case vy.CLOSE:
                return this.handleClose(Me);
              case vy.HANDSHAKE:
                return this.handleHandshake();
              case vy.FRAME:
                return this.handleFrame(Me);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = ee, this.configuration = null !== Pe && void 0 !== Pe ? Pe : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = aN.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const Me = new URLSearchParams(this._getSearch()),
          qe = Me.get("frame_id");
        if (!qe) throw new Error("frame_id query param is not defined");
        this.frameId = qe;
        const ye = Me.get("instance_id");
        if (!ye) throw new Error("instance_id query param is not defined");
        this.instanceId = ye;
        const Ye = Me.get("platform");
        if (!Ye) throw new Error("platform query param is not defined");
        if (Ye !== aN.DESKTOP && Ye !== aN.MOBILE) throw new Error(`Invalid query param "platform" of "${Ye}". Valid values are "${aN.DESKTOP}" or "${aN.MOBILE}"`);
        this.platform = Ye, this.customId = Me.get("custom_id"), this.referrerId = Me.get("referrer_id"), this.guildId = Me.get("guild_id"), this.channelId = Me.get("channel_id"), this.locationId = Me.get("location_id"), this.mobileAppVersion = Me.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var ee;
          return [null !== (ee = window.parent.opener) && void 0 !== ee ? ee : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(ee, Pe) {
        var Ne;
        window.removeEventListener("message", this.handleMessage);
        const Me = Jy();
        null === (Ne = this.source) || void 0 === Ne || Ne.postMessage([vy.CLOSE, {
          code: ee,
          message: Pe,
          nonce: Me
        }], this.sourceOrigin)
      }
      async subscribe(ee, Pe) {
        for (var Ne = arguments.length, Me = new Array(Ne > 2 ? Ne - 2 : 0), qe = 2; qe < Ne; qe++) Me[qe - 2] = arguments[qe];
        const [ye] = Me, Ye = this.eventBus.listenerCount(ee), te = this.eventBus.on(ee, Pe);
        return Object.values(mq).includes(ee) && ee !== mq.READY && 0 === Ye && await this.sendCommand({
          cmd: zM.SUBSCRIBE,
          args: ye,
          evt: ee
        }), te
      }
      async unsubscribe(ee, Pe) {
        for (var Ne = arguments.length, Me = new Array(Ne > 2 ? Ne - 2 : 0), qe = 2; qe < Ne; qe++) Me[qe - 2] = arguments[qe];
        const [ye] = Me;
        return ee !== mq.READY && 1 === this.eventBus.listenerCount(ee) && await this.sendCommand({
          cmd: zM.UNSUBSCRIBE,
          evt: ee,
          args: ye
        }), this.eventBus.off(ee, Pe)
      }
      async ready() {
        this.isReady || await new Promise((ee => {
          this.eventBus.once(mq.READY, ee)
        }))
      }
      parseMajorMobileVersion() {
        if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
          return parseInt(this.mobileAppVersion.split(".")[0])
        } catch (ee) {
          return -1
        }
        return -1
      }
      handshake() {
        var ee;
        const Pe = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          Ne = this.parseMajorMobileVersion();
        (this.platform === aN.DESKTOP || Ne >= 250) && (Pe.sdk_version = this.sdkVersion), null === (ee = this.source) || void 0 === ee || ee.postMessage([vy.HANDSHAKE, Pe], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(mq.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const ee = (ee, Pe) => {
          this.commands.captureLog({
            level: ee,
            message: Pe
          })
        };
        Ky.forEach((Pe => {
          ! function(ee, Pe, Ne) {
            const Me = ee[Pe],
              qe = ee;
            Me && (ee[Pe] = function() {
              const ee = [].slice.call(arguments),
                ye = "" + ee.join(" ");
              Ne(Pe, ye), Me.apply(qe, ee)
            })
          }(console, Pe, ee)
        }))
      }
      handleClose(ee) {
        rq.parse(ee)
      }
      handleHandshake() {}
      handleFrame(ee) {
        var Pe, Ne;
        let Me;
        try {
          Me = Cq(ee)
        } catch (qe) {
          return console.error("Failed to parse", ee), void console.error(qe)
        }
        if ("DISPATCH" === Me.cmd) this.eventBus.emit(Me.evt, Me.data);
        else {
          if (Me.evt === Lq) {
            if (null != Me.nonce) return null === (Pe = this.pendingCommands.get(Me.nonce)) || void 0 === Pe || Pe.reject(Me.data), void this.pendingCommands.delete(Me.nonce);
            this.eventBus.emit("error", new jy(Me.data.code, Me.data.message))
          }
          if (null == Me.nonce) return void console.error("Missing nonce", ee);
          null === (Ne = this.pendingCommands.get(Me.nonce)) || void 0 === Ne || Ne.resolve(Me), this.pendingCommands.delete(Me.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var ny, Uy = 1e9,
      wy = !0,
      Ey = "[DecimalError] ",
      Ty = Ey + "Invalid argument: ",
      oy = Ey + "Exponent out of range: ",
      gy = Math.floor,
      Gy = Math.pow,
      ry = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      By = 1e7,
      Cy = 9007199254740991,
      fy = gy(1286742750677284.5),
      Iy = {};

    function iy(ee, Pe) {
      var Ne, Me, qe, ye, Ye, te, le, se, Qe = ee.constructor,
        xe = Qe.precision;
      if (!ee.s || !Pe.s) return Pe.s || (Pe = new Qe(ee)), wy ? yY(Pe, xe) : Pe;
      if (le = ee.d, se = Pe.d, Ye = ee.e, qe = Pe.e, le = le.slice(), ye = Ye - qe) {
        for (ye < 0 ? (Me = le, ye = -ye, te = se.length) : (Me = se, qe = Ye, te = le.length), ye > (te = (Ye = Math.ceil(xe / 7)) > te ? Ye + 1 : te + 1) && (ye = te, Me.length = 1), Me.reverse(); ye--;) Me.push(0);
        Me.reverse()
      }
      for ((te = le.length) - (ye = se.length) < 0 && (ye = te, Me = se, se = le, le = Me), Ne = 0; ye;) Ne = (le[--ye] = le[ye] + se[ye] + Ne) / By | 0, le[ye] %= By;
      for (Ne && (le.unshift(Ne), ++qe), te = le.length; 0 == le[--te];) le.pop();
      return Pe.d = le, Pe.e = qe, wy ? yY(Pe, xe) : Pe
    }

    function Oy(ee, Pe, Ne) {
      if (ee !== ~~ee || ee < Pe || ee > Ne) throw Error(Ty + ee)
    }

    function cy(ee) {
      var Pe, Ne, Me, qe = ee.length - 1,
        ye = "",
        Ye = ee[0];
      if (qe > 0) {
        for (ye += Ye, Pe = 1; Pe < qe; Pe++)(Ne = 7 - (Me = ee[Pe] + "").length) && (ye += NY(Ne)), ye += Me;
        (Ne = 7 - (Me = (Ye = ee[Pe]) + "").length) && (ye += NY(Ne))
      } else if (0 === Ye) return "0";
      for (; Ye % 10 === 0;) Ye /= 10;
      return ye + Ye
    }
    Iy.absoluteValue = Iy.abs = function() {
      var ee = new this.constructor(this);
      return ee.s && (ee.s = 1), ee
    }, Iy.comparedTo = Iy.cmp = function(ee) {
      var Pe, Ne, Me, qe, ye = this;
      if (ee = new ye.constructor(ee), ye.s !== ee.s) return ye.s || -ee.s;
      if (ye.e !== ee.e) return ye.e > ee.e ^ ye.s < 0 ? 1 : -1;
      for (Pe = 0, Ne = (Me = ye.d.length) < (qe = ee.d.length) ? Me : qe; Pe < Ne; ++Pe)
        if (ye.d[Pe] !== ee.d[Pe]) return ye.d[Pe] > ee.d[Pe] ^ ye.s < 0 ? 1 : -1;
      return Me === qe ? 0 : Me > qe ^ ye.s < 0 ? 1 : -1
    }, Iy.decimalPlaces = Iy.dp = function() {
      var ee = this,
        Pe = ee.d.length - 1,
        Ne = 7 * (Pe - ee.e);
      if (Pe = ee.d[Pe])
        for (; Pe % 10 == 0; Pe /= 10) Ne--;
      return Ne < 0 ? 0 : Ne
    }, Iy.dividedBy = Iy.div = function(ee) {
      return ay(this, new this.constructor(ee))
    }, Iy.dividedToIntegerBy = Iy.idiv = function(ee) {
      var Pe = this.constructor;
      return yY(ay(this, new Pe(ee), 0, 1), Pe.precision)
    }, Iy.equals = Iy.eq = function(ee) {
      return !this.cmp(ee)
    }, Iy.exponent = function() {
      return eY(this)
    }, Iy.greaterThan = Iy.gt = function(ee) {
      return this.cmp(ee) > 0
    }, Iy.greaterThanOrEqualTo = Iy.gte = function(ee) {
      return this.cmp(ee) >= 0
    }, Iy.isInteger = Iy.isint = function() {
      return this.e > this.d.length - 2
    }, Iy.isNegative = Iy.isneg = function() {
      return this.s < 0
    }, Iy.isPositive = Iy.ispos = function() {
      return this.s > 0
    }, Iy.isZero = function() {
      return 0 === this.s
    }, Iy.lessThan = Iy.lt = function(ee) {
      return this.cmp(ee) < 0
    }, Iy.lessThanOrEqualTo = Iy.lte = function(ee) {
      return this.cmp(ee) < 1
    }, Iy.logarithm = Iy.log = function(ee) {
      var Pe, Ne = this,
        Me = Ne.constructor,
        qe = Me.precision,
        ye = qe + 5;
      if (void 0 === ee) ee = new Me(10);
      else if ((ee = new Me(ee)).s < 1 || ee.eq(ny)) throw Error(Ey + "NaN");
      if (Ne.s < 1) throw Error(Ey + (Ne.s ? "NaN" : "-Infinity"));
      return Ne.eq(ny) ? new Me(0) : (wy = !1, Pe = ay(MY(Ne, ye), MY(ee, ye), ye), wy = !0, yY(Pe, qe))
    }, Iy.minus = Iy.sub = function(ee) {
      var Pe = this;
      return ee = new Pe.constructor(ee), Pe.s == ee.s ? YY(Pe, ee) : iy(Pe, (ee.s = -ee.s, ee))
    }, Iy.modulo = Iy.mod = function(ee) {
      var Pe, Ne = this,
        Me = Ne.constructor,
        qe = Me.precision;
      if (!(ee = new Me(ee)).s) throw Error(Ey + "NaN");
      return Ne.s ? (wy = !1, Pe = ay(Ne, ee, 0, 1).times(ee), wy = !0, Ne.minus(Pe)) : yY(new Me(Ne), qe)
    }, Iy.naturalExponential = Iy.exp = function() {
      return by(this)
    }, Iy.naturalLogarithm = Iy.ln = function() {
      return MY(this)
    }, Iy.negated = Iy.neg = function() {
      var ee = new this.constructor(this);
      return ee.s = -ee.s || 0, ee
    }, Iy.plus = Iy.add = function(ee) {
      var Pe = this;
      return ee = new Pe.constructor(ee), Pe.s == ee.s ? iy(Pe, ee) : YY(Pe, (ee.s = -ee.s, ee))
    }, Iy.precision = Iy.sd = function(ee) {
      var Pe, Ne, Me, qe = this;
      if (void 0 !== ee && ee !== !!ee && 1 !== ee && 0 !== ee) throw Error(Ty + ee);
      if (Pe = eY(qe) + 1, Ne = 7 * (Me = qe.d.length - 1) + 1, Me = qe.d[Me]) {
        for (; Me % 10 == 0; Me /= 10) Ne--;
        for (Me = qe.d[0]; Me >= 10; Me /= 10) Ne++
      }
      return ee && Pe > Ne ? Pe : Ne
    }, Iy.squareRoot = Iy.sqrt = function() {
      var ee, Pe, Ne, Me, qe, ye, Ye, te = this,
        le = te.constructor;
      if (te.s < 1) {
        if (!te.s) return new le(0);
        throw Error(Ey + "NaN")
      }
      for (ee = eY(te), wy = !1, 0 == (qe = Math.sqrt(+te)) || qe == 1 / 0 ? (((Pe = cy(te.d)).length + ee) % 2 == 0 && (Pe += "0"), qe = Math.sqrt(Pe), ee = gy((ee + 1) / 2) - (ee < 0 || ee % 2), Me = new le(Pe = qe == 1 / 0 ? "5e" + ee : (Pe = qe.toExponential()).slice(0, Pe.indexOf("e") + 1) + ee)) : Me = new le(qe.toString()), qe = Ye = (Ne = le.precision) + 3;;)
        if (Me = (ye = Me).plus(ay(te, ye, Ye + 2)).times(.5), cy(ye.d).slice(0, Ye) === (Pe = cy(Me.d)).slice(0, Ye)) {
          if (Pe = Pe.slice(Ye - 3, Ye + 1), qe == Ye && "4999" == Pe) {
            if (yY(ye, Ne + 1, 0), ye.times(ye).eq(te)) {
              Me = ye;
              break
            }
          } else if ("9999" != Pe) break;
          Ye += 4
        } return wy = !0, yY(Me, Ne)
    }, Iy.times = Iy.mul = function(ee) {
      var Pe, Ne, Me, qe, ye, Ye, te, le, se, Qe = this,
        xe = Qe.constructor,
        Re = Qe.d,
        Le = (ee = new xe(ee)).d;
      if (!Qe.s || !ee.s) return new xe(0);
      for (ee.s *= Qe.s, Ne = Qe.e + ee.e, (le = Re.length) < (se = Le.length) && (ye = Re, Re = Le, Le = ye, Ye = le, le = se, se = Ye), ye = [], Me = Ye = le + se; Me--;) ye.push(0);
      for (Me = se; --Me >= 0;) {
        for (Pe = 0, qe = le + Me; qe > Me;) te = ye[qe] + Le[Me] * Re[qe - Me - 1] + Pe, ye[qe--] = te % By | 0, Pe = te / By | 0;
        ye[qe] = (ye[qe] + Pe) % By | 0
      }
      for (; !ye[--Ye];) ye.pop();
      return Pe ? ++Ne : ye.shift(), ee.d = ye, ee.e = Ne, wy ? yY(ee, xe.precision) : ee
    }, Iy.toDecimalPlaces = Iy.todp = function(ee, Pe) {
      var Ne = this,
        Me = Ne.constructor;
      return Ne = new Me(Ne), void 0 === ee ? Ne : (Oy(ee, 0, Uy), void 0 === Pe ? Pe = Me.rounding : Oy(Pe, 0, 8), yY(Ne, ee + eY(Ne) + 1, Pe))
    }, Iy.toExponential = function(ee, Pe) {
      var Ne, Me = this,
        qe = Me.constructor;
      return void 0 === ee ? Ne = tY(Me, !0) : (Oy(ee, 0, Uy), void 0 === Pe ? Pe = qe.rounding : Oy(Pe, 0, 8), Ne = tY(Me = yY(new qe(Me), ee + 1, Pe), !0, ee + 1)), Ne
    }, Iy.toFixed = function(ee, Pe) {
      var Ne, Me, qe = this,
        ye = qe.constructor;
      return void 0 === ee ? tY(qe) : (Oy(ee, 0, Uy), void 0 === Pe ? Pe = ye.rounding : Oy(Pe, 0, 8), Ne = tY((Me = yY(new ye(qe), ee + eY(qe) + 1, Pe)).abs(), !1, ee + eY(Me) + 1), qe.isneg() && !qe.isZero() ? "-" + Ne : Ne)
    }, Iy.toInteger = Iy.toint = function() {
      var ee = this,
        Pe = ee.constructor;
      return yY(new Pe(ee), eY(ee) + 1, Pe.rounding)
    }, Iy.toNumber = function() {
      return +this
    }, Iy.toPower = Iy.pow = function(ee) {
      var Pe, Ne, Me, qe, ye, Ye, te = this,
        le = te.constructor,
        se = +(ee = new le(ee));
      if (!ee.s) return new le(ny);
      if (!(te = new le(te)).s) {
        if (ee.s < 1) throw Error(Ey + "Infinity");
        return te
      }
      if (te.eq(ny)) return te;
      if (Me = le.precision, ee.eq(ny)) return yY(te, Me);
      if (Ye = (Pe = ee.e) >= (Ne = ee.d.length - 1), ye = te.s, Ye) {
        if ((Ne = se < 0 ? -se : se) <= Cy) {
          for (qe = new le(ny), Pe = Math.ceil(Me / 7 + 4), wy = !1; Ne % 2 && lY((qe = qe.times(te)).d, Pe), 0 !== (Ne = gy(Ne / 2));) lY((te = te.times(te)).d, Pe);
          return wy = !0, ee.s < 0 ? new le(ny).div(qe) : yY(qe, Me)
        }
      } else if (ye < 0) throw Error(Ey + "NaN");
      return ye = ye < 0 && 1 & ee.d[Math.max(Pe, Ne)] ? -1 : 1, te.s = 1, wy = !1, qe = ee.times(MY(te, Me + 12)), wy = !0, (qe = by(qe)).s = ye, qe
    }, Iy.toPrecision = function(ee, Pe) {
      var Ne, Me, qe = this,
        ye = qe.constructor;
      return void 0 === ee ? Me = tY(qe, (Ne = eY(qe)) <= ye.toExpNeg || Ne >= ye.toExpPos) : (Oy(ee, 1, Uy), void 0 === Pe ? Pe = ye.rounding : Oy(Pe, 0, 8), Me = tY(qe = yY(new ye(qe), ee, Pe), ee <= (Ne = eY(qe)) || Ne <= ye.toExpNeg, ee)), Me
    }, Iy.toSignificantDigits = Iy.tosd = function(ee, Pe) {
      var Ne = this.constructor;
      return void 0 === ee ? (ee = Ne.precision, Pe = Ne.rounding) : (Oy(ee, 1, Uy), void 0 === Pe ? Pe = Ne.rounding : Oy(Pe, 0, 8)), yY(new Ne(this), ee, Pe)
    }, Iy.toString = Iy.valueOf = Iy.val = Iy.toJSON = Iy[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var ee = this,
        Pe = eY(ee),
        Ne = ee.constructor;
      return tY(ee, Pe <= Ne.toExpNeg || Pe >= Ne.toExpPos)
    };
    var ay = function() {
      function ee(ee, Pe) {
        var Ne, Me = 0,
          qe = ee.length;
        for (ee = ee.slice(); qe--;) Ne = ee[qe] * Pe + Me, ee[qe] = Ne % By | 0, Me = Ne / By | 0;
        return Me && ee.unshift(Me), ee
      }

      function Pe(ee, Pe, Ne, Me) {
        var qe, ye;
        if (Ne != Me) ye = Ne > Me ? 1 : -1;
        else
          for (qe = ye = 0; qe < Ne; qe++)
            if (ee[qe] != Pe[qe]) {
              ye = ee[qe] > Pe[qe] ? 1 : -1;
              break
            } return ye
      }

      function Ne(ee, Pe, Ne) {
        for (var Me = 0; Ne--;) ee[Ne] -= Me, Me = ee[Ne] < Pe[Ne] ? 1 : 0, ee[Ne] = Me * By + ee[Ne] - Pe[Ne];
        for (; !ee[0] && ee.length > 1;) ee.shift()
      }
      return function(Me, qe, ye, Ye) {
        var te, le, se, Qe, xe, Re, Le, me, he, ue, He, Xe, de, Ve, Fe, Se, Ze, je, Ke = Me.constructor,
          ze = Me.s == qe.s ? 1 : -1,
          We = Me.d,
          ke = qe.d;
        if (!Me.s) return new Ke(Me);
        if (!qe.s) throw Error(Ey + "Division by zero");
        for (le = Me.e - qe.e, Ze = ke.length, Fe = We.length, me = (Le = new Ke(ze)).d = [], se = 0; ke[se] == (We[se] || 0);) ++se;
        if (ke[se] > (We[se] || 0) && --le, (Xe = null == ye ? ye = Ke.precision : Ye ? ye + (eY(Me) - eY(qe)) + 1 : ye) < 0) return new Ke(0);
        if (Xe = Xe / 7 + 2 | 0, se = 0, 1 == Ze)
          for (Qe = 0, ke = ke[0], Xe++;
            (se < Fe || Qe) && Xe--; se++) de = Qe * By + (We[se] || 0), me[se] = de / ke | 0, Qe = de % ke | 0;
        else {
          for ((Qe = By / (ke[0] + 1) | 0) > 1 && (ke = ee(ke, Qe), We = ee(We, Qe), Ze = ke.length, Fe = We.length), Ve = Ze, ue = (he = We.slice(0, Ze)).length; ue < Ze;) he[ue++] = 0;
          (je = ke.slice()).unshift(0), Se = ke[0], ke[1] >= By / 2 && ++Se;
          do {
            Qe = 0, (te = Pe(ke, he, Ze, ue)) < 0 ? (He = he[0], Ze != ue && (He = He * By + (he[1] || 0)), (Qe = He / Se | 0) > 1 ? (Qe >= By && (Qe = By - 1), 1 == (te = Pe(xe = ee(ke, Qe), he, Re = xe.length, ue = he.length)) && (Qe--, Ne(xe, Ze < Re ? je : ke, Re))) : (0 == Qe && (te = Qe = 1), xe = ke.slice()), (Re = xe.length) < ue && xe.unshift(0), Ne(he, xe, ue), -1 == te && (te = Pe(ke, he, Ze, ue = he.length)) < 1 && (Qe++, Ne(he, Ze < ue ? je : ke, ue)), ue = he.length) : 0 === te && (Qe++, he = [0]), me[se++] = Qe, te && he[0] ? he[ue++] = We[Ve] || 0 : (he = [We[Ve]], ue = 1)
          } while ((Ve++ < Fe || void 0 !== he[0]) && Xe--)
        }
        return me[0] || me.shift(), Le.e = le, yY(Le, Ye ? ye + eY(Le) + 1 : ye)
      }
    }();

    function by(ee, Pe) {
      var Ne, Me, qe, ye, Ye, te = 0,
        le = 0,
        se = ee.constructor,
        Qe = se.precision;
      if (eY(ee) > 16) throw Error(oy + eY(ee));
      if (!ee.s) return new se(ny);
      for (null == Pe ? (wy = !1, Ye = Qe) : Ye = Pe, ye = new se(.03125); ee.abs().gte(.1);) ee = ee.times(ye), le += 5;
      for (Ye += Math.log(Gy(2, le)) / Math.LN10 * 2 + 5 | 0, Ne = Me = qe = new se(ny), se.precision = Ye;;) {
        if (Me = yY(Me.times(ee), Ye), Ne = Ne.times(++te), cy((ye = qe.plus(ay(Me, Ne, Ye))).d).slice(0, Ye) === cy(qe.d).slice(0, Ye)) {
          for (; le--;) qe = yY(qe.times(qe), Ye);
          return se.precision = Qe, null == Pe ? (wy = !0, yY(qe, Qe)) : qe
        }
        qe = ye
      }
    }

    function eY(ee) {
      for (var Pe = 7 * ee.e, Ne = ee.d[0]; Ne >= 10; Ne /= 10) Pe++;
      return Pe
    }

    function PY(ee, Pe, Ne) {
      if (Pe > ee.LN10.sd()) throw wy = !0, Ne && (ee.precision = Ne), Error(Ey + "LN10 precision limit exceeded");
      return yY(new ee(ee.LN10), Pe)
    }

    function NY(ee) {
      for (var Pe = ""; ee--;) Pe += "0";
      return Pe
    }

    function MY(ee, Pe) {
      var Ne, Me, qe, ye, Ye, te, le, se, Qe, xe = 1,
        Re = ee,
        Le = Re.d,
        me = Re.constructor,
        he = me.precision;
      if (Re.s < 1) throw Error(Ey + (Re.s ? "NaN" : "-Infinity"));
      if (Re.eq(ny)) return new me(0);
      if (null == Pe ? (wy = !1, se = he) : se = Pe, Re.eq(10)) return null == Pe && (wy = !0), PY(me, se);
      if (se += 10, me.precision = se, Me = (Ne = cy(Le)).charAt(0), ye = eY(Re), !(Math.abs(ye) < 15e14)) return le = PY(me, se + 2, he).times(ye + ""), Re = MY(new me(Me + "." + Ne.slice(1)), se - 10).plus(le), me.precision = he, null == Pe ? (wy = !0, yY(Re, he)) : Re;
      for (; Me < 7 && 1 != Me || 1 == Me && Ne.charAt(1) > 3;) Me = (Ne = cy((Re = Re.times(ee)).d)).charAt(0), xe++;
      for (ye = eY(Re), Me > 1 ? (Re = new me("0." + Ne), ye++) : Re = new me(Me + "." + Ne.slice(1)), te = Ye = Re = ay(Re.minus(ny), Re.plus(ny), se), Qe = yY(Re.times(Re), se), qe = 3;;) {
        if (Ye = yY(Ye.times(Qe), se), cy((le = te.plus(ay(Ye, new me(qe), se))).d).slice(0, se) === cy(te.d).slice(0, se)) return te = te.times(2), 0 !== ye && (te = te.plus(PY(me, se + 2, he).times(ye + ""))), te = ay(te, new me(xe), se), me.precision = he, null == Pe ? (wy = !0, yY(te, he)) : te;
        te = le, qe += 2
      }
    }

    function qY(ee, Pe) {
      var Ne, Me, qe;
      for ((Ne = Pe.indexOf(".")) > -1 && (Pe = Pe.replace(".", "")), (Me = Pe.search(/e/i)) > 0 ? (Ne < 0 && (Ne = Me), Ne += +Pe.slice(Me + 1), Pe = Pe.substring(0, Me)) : Ne < 0 && (Ne = Pe.length), Me = 0; 48 === Pe.charCodeAt(Me);) ++Me;
      for (qe = Pe.length; 48 === Pe.charCodeAt(qe - 1);) --qe;
      if (Pe = Pe.slice(Me, qe)) {
        if (qe -= Me, Ne = Ne - Me - 1, ee.e = gy(Ne / 7), ee.d = [], Me = (Ne + 1) % 7, Ne < 0 && (Me += 7), Me < qe) {
          for (Me && ee.d.push(+Pe.slice(0, Me)), qe -= 7; Me < qe;) ee.d.push(+Pe.slice(Me, Me += 7));
          Me = 7 - (Pe = Pe.slice(Me)).length
        } else Me -= qe;
        for (; Me--;) Pe += "0";
        if (ee.d.push(+Pe), wy && (ee.e > fy || ee.e < -fy)) throw Error(oy + Ne)
      } else ee.s = 0, ee.e = 0, ee.d = [0];
      return ee
    }

    function yY(ee, Pe, Ne) {
      var Me, qe, ye, Ye, te, le, se, Qe, xe = ee.d;
      for (Ye = 1, ye = xe[0]; ye >= 10; ye /= 10) Ye++;
      if ((Me = Pe - Ye) < 0) Me += 7, qe = Pe, se = xe[Qe = 0];
      else {
        if ((Qe = Math.ceil((Me + 1) / 7)) >= (ye = xe.length)) return ee;
        for (se = ye = xe[Qe], Ye = 1; ye >= 10; ye /= 10) Ye++;
        qe = (Me %= 7) - 7 + Ye
      }
      if (void 0 !== Ne && (te = se / (ye = Gy(10, Ye - qe - 1)) % 10 | 0, le = Pe < 0 || void 0 !== xe[Qe + 1] || se % ye, le = Ne < 4 ? (te || le) && (0 == Ne || Ne == (ee.s < 0 ? 3 : 2)) : te > 5 || 5 == te && (4 == Ne || le || 6 == Ne && (Me > 0 ? qe > 0 ? se / Gy(10, Ye - qe) : 0 : xe[Qe - 1]) % 10 & 1 || Ne == (ee.s < 0 ? 8 : 7))), Pe < 1 || !xe[0]) return le ? (ye = eY(ee), xe.length = 1, Pe = Pe - ye - 1, xe[0] = Gy(10, (7 - Pe % 7) % 7), ee.e = gy(-Pe / 7) || 0) : (xe.length = 1, xe[0] = ee.e = ee.s = 0), ee;
      if (0 == Me ? (xe.length = Qe, ye = 1, Qe--) : (xe.length = Qe + 1, ye = Gy(10, 7 - Me), xe[Qe] = qe > 0 ? (se / Gy(10, Ye - qe) % Gy(10, qe) | 0) * ye : 0), le)
        for (;;) {
          if (0 == Qe) {
            (xe[0] += ye) == By && (xe[0] = 1, ++ee.e);
            break
          }
          if (xe[Qe] += ye, xe[Qe] != By) break;
          xe[Qe--] = 0, ye = 1
        }
      for (Me = xe.length; 0 === xe[--Me];) xe.pop();
      if (wy && (ee.e > fy || ee.e < -fy)) throw Error(oy + eY(ee));
      return ee
    }

    function YY(ee, Pe) {
      var Ne, Me, qe, ye, Ye, te, le, se, Qe, xe, Re = ee.constructor,
        Le = Re.precision;
      if (!ee.s || !Pe.s) return Pe.s ? Pe.s = -Pe.s : Pe = new Re(ee), wy ? yY(Pe, Le) : Pe;
      if (le = ee.d, xe = Pe.d, Me = Pe.e, se = ee.e, le = le.slice(), Ye = se - Me) {
        for ((Qe = Ye < 0) ? (Ne = le, Ye = -Ye, te = xe.length) : (Ne = xe, Me = se, te = le.length), Ye > (qe = Math.max(Math.ceil(Le / 7), te) + 2) && (Ye = qe, Ne.length = 1), Ne.reverse(), qe = Ye; qe--;) Ne.push(0);
        Ne.reverse()
      } else {
        for ((Qe = (qe = le.length) < (te = xe.length)) && (te = qe), qe = 0; qe < te; qe++)
          if (le[qe] != xe[qe]) {
            Qe = le[qe] < xe[qe];
            break
          } Ye = 0
      }
      for (Qe && (Ne = le, le = xe, xe = Ne, Pe.s = -Pe.s), te = le.length, qe = xe.length - te; qe > 0; --qe) le[te++] = 0;
      for (qe = xe.length; qe > Ye;) {
        if (le[--qe] < xe[qe]) {
          for (ye = qe; ye && 0 === le[--ye];) le[ye] = By - 1;
          --le[ye], le[qe] += By
        }
        le[qe] -= xe[qe]
      }
      for (; 0 === le[--te];) le.pop();
      for (; 0 === le[0]; le.shift()) --Me;
      return le[0] ? (Pe.d = le, Pe.e = Me, wy ? yY(Pe, Le) : Pe) : new Re(0)
    }

    function tY(ee, Pe, Ne) {
      var Me, qe = eY(ee),
        ye = cy(ee.d),
        Ye = ye.length;
      return Pe ? (Ne && (Me = Ne - Ye) > 0 ? ye = ye.charAt(0) + "." + ye.slice(1) + NY(Me) : Ye > 1 && (ye = ye.charAt(0) + "." + ye.slice(1)), ye = ye + (qe < 0 ? "e" : "e+") + qe) : qe < 0 ? (ye = "0." + NY(-qe - 1) + ye, Ne && (Me = Ne - Ye) > 0 && (ye += NY(Me))) : qe >= Ye ? (ye += NY(qe + 1 - Ye), Ne && (Me = Ne - qe - 1) > 0 && (ye = ye + "." + NY(Me))) : ((Me = qe + 1) < Ye && (ye = ye.slice(0, Me) + "." + ye.slice(Me)), Ne && (Me = Ne - Ye) > 0 && (qe + 1 === Ye && (ye += "."), ye += NY(Me))), ee.s < 0 ? "-" + ye : ye
    }

    function lY(ee, Pe) {
      if (ee.length > Pe) return ee.length = Pe, !0
    }

    function sY(ee) {
      if (!ee || "object" !== typeof ee) throw Error(Ey + "Object expected");
      var Pe, Ne, Me, qe = ["precision", 1, Uy, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (Pe = 0; Pe < qe.length; Pe += 3)
        if (void 0 !== (Me = ee[Ne = qe[Pe]])) {
          if (!(gy(Me) === Me && Me >= qe[Pe + 1] && Me <= qe[Pe + 2])) throw Error(Ty + Ne + ": " + Me);
          this[Ne] = Me
        } if (void 0 !== (Me = ee[Ne = "LN10"])) {
        if (Me != Math.LN10) throw Error(Ty + Ne + ": " + Me);
        this[Ne] = new this(Me)
      }
      return this
    }
    var QY = function ee(Pe) {
      var Ne, Me, qe;

      function ye(ee) {
        var Pe = this;
        if (!(Pe instanceof ye)) return new ye(ee);
        if (Pe.constructor = ye, ee instanceof ye) return Pe.s = ee.s, Pe.e = ee.e, void(Pe.d = (ee = ee.d) ? ee.slice() : ee);
        if ("number" === typeof ee) {
          if (0 * ee !== 0) throw Error(Ty + ee);
          if (ee > 0) Pe.s = 1;
          else {
            if (!(ee < 0)) return Pe.s = 0, Pe.e = 0, void(Pe.d = [0]);
            ee = -ee, Pe.s = -1
          }
          return ee === ~~ee && ee < 1e7 ? (Pe.e = 0, void(Pe.d = [ee])) : qY(Pe, ee.toString())
        }
        if ("string" !== typeof ee) throw Error(Ty + ee);
        if (45 === ee.charCodeAt(0) ? (ee = ee.slice(1), Pe.s = -1) : Pe.s = 1, !ry.test(ee)) throw Error(Ty + ee);
        qY(Pe, ee)
      }
      if (ye.prototype = Iy, ye.ROUND_UP = 0, ye.ROUND_DOWN = 1, ye.ROUND_CEIL = 2, ye.ROUND_FLOOR = 3, ye.ROUND_HALF_UP = 4, ye.ROUND_HALF_DOWN = 5, ye.ROUND_HALF_EVEN = 6, ye.ROUND_HALF_CEIL = 7, ye.ROUND_HALF_FLOOR = 8, ye.clone = ee, ye.config = ye.set = sY, void 0 === Pe && (Pe = {}), Pe)
        for (qe = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], Ne = 0; Ne < qe.length;) Pe.hasOwnProperty(Me = qe[Ne++]) || (Pe[Me] = this[Me]);
      return ye.config(Pe), ye
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    ny = new QY(1);
    var xY, RY = QY;
    ! function(ee) {
      ee.AED = "aed", ee.AFN = "afn", ee.ALL = "all", ee.AMD = "amd", ee.ANG = "ang", ee.AOA = "aoa", ee.ARS = "ars", ee.AUD = "aud", ee.AWG = "awg", ee.AZN = "azn", ee.BAM = "bam", ee.BBD = "bbd", ee.BDT = "bdt", ee.BGN = "bgn", ee.BHD = "bhd", ee.BIF = "bif", ee.BMD = "bmd", ee.BND = "bnd", ee.BOB = "bob", ee.BOV = "bov", ee.BRL = "brl", ee.BSD = "bsd", ee.BTN = "btn", ee.BWP = "bwp", ee.BYN = "byn", ee.BYR = "byr", ee.BZD = "bzd", ee.CAD = "cad", ee.CDF = "cdf", ee.CHE = "che", ee.CHF = "chf", ee.CHW = "chw", ee.CLF = "clf", ee.CLP = "clp", ee.CNY = "cny", ee.COP = "cop", ee.COU = "cou", ee.CRC = "crc", ee.CUC = "cuc", ee.CUP = "cup", ee.CVE = "cve", ee.CZK = "czk", ee.DJF = "djf", ee.DKK = "dkk", ee.DOP = "dop", ee.DZD = "dzd", ee.EGP = "egp", ee.ERN = "ern", ee.ETB = "etb", ee.EUR = "eur", ee.FJD = "fjd", ee.FKP = "fkp", ee.GBP = "gbp", ee.GEL = "gel", ee.GHS = "ghs", ee.GIP = "gip", ee.GMD = "gmd", ee.GNF = "gnf", ee.GTQ = "gtq", ee.GYD = "gyd", ee.HKD = "hkd", ee.HNL = "hnl", ee.HRK = "hrk", ee.HTG = "htg", ee.HUF = "huf", ee.IDR = "idr", ee.ILS = "ils", ee.INR = "inr", ee.IQD = "iqd", ee.IRR = "irr", ee.ISK = "isk", ee.JMD = "jmd", ee.JOD = "jod", ee.JPY = "jpy", ee.KES = "kes", ee.KGS = "kgs", ee.KHR = "khr", ee.KMF = "kmf", ee.KPW = "kpw", ee.KRW = "krw", ee.KWD = "kwd", ee.KYD = "kyd", ee.KZT = "kzt", ee.LAK = "lak", ee.LBP = "lbp", ee.LKR = "lkr", ee.LRD = "lrd", ee.LSL = "lsl", ee.LTL = "ltl", ee.LVL = "lvl", ee.LYD = "lyd", ee.MAD = "mad", ee.MDL = "mdl", ee.MGA = "mga", ee.MKD = "mkd", ee.MMK = "mmk", ee.MNT = "mnt", ee.MOP = "mop", ee.MRO = "mro", ee.MUR = "mur", ee.MVR = "mvr", ee.MWK = "mwk", ee.MXN = "mxn", ee.MXV = "mxv", ee.MYR = "myr", ee.MZN = "mzn", ee.NAD = "nad", ee.NGN = "ngn", ee.NIO = "nio", ee.NOK = "nok", ee.NPR = "npr", ee.NZD = "nzd", ee.OMR = "omr", ee.PAB = "pab", ee.PEN = "pen", ee.PGK = "pgk", ee.PHP = "php", ee.PKR = "pkr", ee.PLN = "pln", ee.PYG = "pyg", ee.QAR = "qar", ee.RON = "ron", ee.RSD = "rsd", ee.RUB = "rub", ee.RWF = "rwf", ee.SAR = "sar", ee.SBD = "sbd", ee.SCR = "scr", ee.SDG = "sdg", ee.SEK = "sek", ee.SGD = "sgd", ee.SHP = "shp", ee.SLL = "sll", ee.SOS = "sos", ee.SRD = "srd", ee.SSP = "ssp", ee.STD = "std", ee.SVC = "svc", ee.SYP = "syp", ee.SZL = "szl", ee.THB = "thb", ee.TJS = "tjs", ee.TMT = "tmt", ee.TND = "tnd", ee.TOP = "top", ee.TRY = "try", ee.TTD = "ttd", ee.TWD = "twd", ee.TZS = "tzs", ee.UAH = "uah", ee.UGX = "ugx", ee.USD = "usd", ee.USN = "usn", ee.USS = "uss", ee.UYI = "uyi", ee.UYU = "uyu", ee.UZS = "uzs", ee.VEF = "vef", ee.VND = "vnd", ee.VUV = "vuv", ee.WST = "wst", ee.XAF = "xaf", ee.XAG = "xag", ee.XAU = "xau", ee.XBA = "xba", ee.XBB = "xbb", ee.XBC = "xbc", ee.XBD = "xbd", ee.XCD = "xcd", ee.XDR = "xdr", ee.XFU = "xfu", ee.XOF = "xof", ee.XPD = "xpd", ee.XPF = "xpf", ee.XPT = "xpt", ee.XSU = "xsu", ee.XTS = "xts", ee.XUA = "xua", ee.YER = "yer", ee.ZAR = "zar", ee.ZMW = "zmw", ee.ZWL = "zwl"
    }(xY || (xY = {}));
    const LY = {
      [xY.AED]: 2,
      [xY.AFN]: 2,
      [xY.ALL]: 2,
      [xY.AMD]: 2,
      [xY.ANG]: 2,
      [xY.AOA]: 2,
      [xY.ARS]: 2,
      [xY.AUD]: 2,
      [xY.AWG]: 2,
      [xY.AZN]: 2,
      [xY.BAM]: 2,
      [xY.BBD]: 2,
      [xY.BDT]: 2,
      [xY.BGN]: 2,
      [xY.BHD]: 3,
      [xY.BIF]: 0,
      [xY.BMD]: 2,
      [xY.BND]: 2,
      [xY.BOB]: 2,
      [xY.BOV]: 2,
      [xY.BRL]: 2,
      [xY.BSD]: 2,
      [xY.BTN]: 2,
      [xY.BWP]: 2,
      [xY.BYR]: 0,
      [xY.BYN]: 2,
      [xY.BZD]: 2,
      [xY.CAD]: 2,
      [xY.CDF]: 2,
      [xY.CHE]: 2,
      [xY.CHF]: 2,
      [xY.CHW]: 2,
      [xY.CLF]: 0,
      [xY.CLP]: 0,
      [xY.CNY]: 2,
      [xY.COP]: 2,
      [xY.COU]: 2,
      [xY.CRC]: 2,
      [xY.CUC]: 2,
      [xY.CUP]: 2,
      [xY.CVE]: 2,
      [xY.CZK]: 2,
      [xY.DJF]: 0,
      [xY.DKK]: 2,
      [xY.DOP]: 2,
      [xY.DZD]: 2,
      [xY.EGP]: 2,
      [xY.ERN]: 2,
      [xY.ETB]: 2,
      [xY.EUR]: 2,
      [xY.FJD]: 2,
      [xY.FKP]: 2,
      [xY.GBP]: 2,
      [xY.GEL]: 2,
      [xY.GHS]: 2,
      [xY.GIP]: 2,
      [xY.GMD]: 2,
      [xY.GNF]: 0,
      [xY.GTQ]: 2,
      [xY.GYD]: 2,
      [xY.HKD]: 2,
      [xY.HNL]: 2,
      [xY.HRK]: 2,
      [xY.HTG]: 2,
      [xY.HUF]: 2,
      [xY.IDR]: 2,
      [xY.ILS]: 2,
      [xY.INR]: 2,
      [xY.IQD]: 3,
      [xY.IRR]: 2,
      [xY.ISK]: 0,
      [xY.JMD]: 2,
      [xY.JOD]: 3,
      [xY.JPY]: 0,
      [xY.KES]: 2,
      [xY.KGS]: 2,
      [xY.KHR]: 2,
      [xY.KMF]: 0,
      [xY.KPW]: 2,
      [xY.KRW]: 0,
      [xY.KWD]: 3,
      [xY.KYD]: 2,
      [xY.KZT]: 2,
      [xY.LAK]: 2,
      [xY.LBP]: 2,
      [xY.LKR]: 2,
      [xY.LRD]: 2,
      [xY.LSL]: 2,
      [xY.LTL]: 2,
      [xY.LVL]: 2,
      [xY.LYD]: 3,
      [xY.MAD]: 2,
      [xY.MDL]: 2,
      [xY.MGA]: 2,
      [xY.MKD]: 2,
      [xY.MMK]: 2,
      [xY.MNT]: 2,
      [xY.MOP]: 2,
      [xY.MRO]: 2,
      [xY.MUR]: 2,
      [xY.MVR]: 2,
      [xY.MWK]: 2,
      [xY.MXN]: 2,
      [xY.MXV]: 2,
      [xY.MYR]: 2,
      [xY.MZN]: 2,
      [xY.NAD]: 2,
      [xY.NGN]: 2,
      [xY.NIO]: 2,
      [xY.NOK]: 2,
      [xY.NPR]: 2,
      [xY.NZD]: 2,
      [xY.OMR]: 3,
      [xY.PAB]: 2,
      [xY.PEN]: 2,
      [xY.PGK]: 2,
      [xY.PHP]: 2,
      [xY.PKR]: 2,
      [xY.PLN]: 2,
      [xY.PYG]: 0,
      [xY.QAR]: 2,
      [xY.RON]: 2,
      [xY.RSD]: 2,
      [xY.RUB]: 2,
      [xY.RWF]: 0,
      [xY.SAR]: 2,
      [xY.SBD]: 2,
      [xY.SCR]: 2,
      [xY.SDG]: 2,
      [xY.SEK]: 2,
      [xY.SGD]: 2,
      [xY.SHP]: 2,
      [xY.SLL]: 2,
      [xY.SOS]: 2,
      [xY.SRD]: 2,
      [xY.SSP]: 2,
      [xY.STD]: 2,
      [xY.SVC]: 2,
      [xY.SYP]: 2,
      [xY.SZL]: 2,
      [xY.THB]: 2,
      [xY.TJS]: 2,
      [xY.TMT]: 2,
      [xY.TND]: 3,
      [xY.TOP]: 2,
      [xY.TRY]: 2,
      [xY.TTD]: 2,
      [xY.TWD]: 2,
      [xY.TZS]: 2,
      [xY.UAH]: 2,
      [xY.UGX]: 0,
      [xY.USD]: 2,
      [xY.USN]: 2,
      [xY.USS]: 2,
      [xY.UYI]: 0,
      [xY.UYU]: 2,
      [xY.UZS]: 2,
      [xY.VEF]: 2,
      [xY.VND]: 0,
      [xY.VUV]: 0,
      [xY.WST]: 2,
      [xY.XAF]: 0,
      [xY.XAG]: 0,
      [xY.XAU]: 0,
      [xY.XBA]: 0,
      [xY.XBB]: 0,
      [xY.XBC]: 0,
      [xY.XBD]: 0,
      [xY.XCD]: 2,
      [xY.XDR]: 0,
      [xY.XFU]: 0,
      [xY.XOF]: 0,
      [xY.XPD]: 0,
      [xY.XPF]: 0,
      [xY.XPT]: 0,
      [xY.XSU]: 0,
      [xY.XTS]: 0,
      [xY.XUA]: 0,
      [xY.YER]: 2,
      [xY.ZAR]: 2,
      [xY.ZMW]: 2,
      [xY.ZWL]: 2
    };
    var mY, hY = {
        formatPrice: function(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "en-US";
          const {
            amount: Ne,
            currency: Me
          } = ee;
          return Intl.NumberFormat(Pe, {
            style: "currency",
            currency: Me
          }).format(function(ee, Pe) {
            const Ne = LY[Pe];
            if (null == Ne) return console.warn(`Unexpected currency ${Pe}`), ee;
            return new RY(ee).dividedBy(10 ** Ne).toNumber()
          }(Ne, Me))
        }
      },
      uY = {
        exports: {}
      };
    mY || (mY = 1, function(ee, Pe) {
      var Ne = "__lodash_hash_undefined__",
        Me = 9007199254740991,
        ye = "[object Arguments]",
        Ye = "[object Array]",
        te = "[object Boolean]",
        le = "[object Date]",
        se = "[object Error]",
        Qe = "[object Function]",
        xe = "[object Map]",
        Re = "[object Number]",
        Le = "[object Object]",
        me = "[object Promise]",
        he = "[object RegExp]",
        ue = "[object Set]",
        He = "[object String]",
        Xe = "[object Symbol]",
        de = "[object WeakMap]",
        Ve = "[object ArrayBuffer]",
        Fe = "[object DataView]",
        Se = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        Ze = /^\w*$/,
        je = /^\./,
        Ke = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        ze = /\\(\\)?/g,
        We = /^\[object .+?Constructor\]$/,
        ke = /^(?:0|[1-9]\d*)$/,
        De = {};
      De["[object Float32Array]"] = De["[object Float64Array]"] = De["[object Int8Array]"] = De["[object Int16Array]"] = De["[object Int32Array]"] = De["[object Uint8Array]"] = De["[object Uint8ClampedArray]"] = De["[object Uint16Array]"] = De["[object Uint32Array]"] = !0, De[ye] = De[Ye] = De[Ve] = De[te] = De[Fe] = De[le] = De[se] = De[Qe] = De[xe] = De[Re] = De[Le] = De[he] = De[ue] = De[He] = De[de] = !1;
      var Je = "object" == typeof qe && qe && qe.Object === Object && qe,
        ve = "object" == typeof self && self && self.Object === Object && self,
        pe = Je || ve || Function("return this")(),
        Ae = Pe && !Pe.nodeType && Pe,
        ne = Ae && ee && !ee.nodeType && ee,
        Ue = ne && ne.exports === Ae && Je.process,
        we = function() {
          try {
            return Ue && Ue.binding("util")
          } catch (ee) {}
        }(),
        Ee = we && we.isTypedArray;

      function Te(ee, Pe) {
        for (var Ne = -1, Me = ee ? ee.length : 0; ++Ne < Me && !1 !== Pe(ee[Ne], Ne, ee););
        return ee
      }

      function oe(ee, Pe) {
        for (var Ne = -1, Me = ee ? ee.length : 0; ++Ne < Me;)
          if (Pe(ee[Ne], Ne, ee)) return !0;
        return !1
      }

      function ge(ee) {
        var Pe = !1;
        if (null != ee && "function" != typeof ee.toString) try {
          Pe = !!(ee + "")
        } catch (Ne) {}
        return Pe
      }

      function Ge(ee) {
        var Pe = -1,
          Ne = Array(ee.size);
        return ee.forEach((function(ee, Me) {
          Ne[++Pe] = [Me, ee]
        })), Ne
      }

      function re(ee, Pe) {
        return function(Ne) {
          return ee(Pe(Ne))
        }
      }

      function Be(ee) {
        var Pe = -1,
          Ne = Array(ee.size);
        return ee.forEach((function(ee) {
          Ne[++Pe] = ee
        })), Ne
      }
      var Ce = Array.prototype,
        fe = Function.prototype,
        Ie = Object.prototype,
        ie = pe["__core-js_shared__"],
        Oe = function() {
          var ee = /[^.]+$/.exec(ie && ie.keys && ie.keys.IE_PROTO || "");
          return ee ? "Symbol(src)_1." + ee : ""
        }(),
        ce = fe.toString,
        ae = Ie.hasOwnProperty,
        be = Ie.toString,
        eP = RegExp("^" + ce.call(ae).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        PP = pe.Symbol,
        NP = pe.Uint8Array,
        MP = re(Object.getPrototypeOf, Object),
        qP = Object.create,
        yP = Ie.propertyIsEnumerable,
        YP = Ce.splice,
        tP = re(Object.keys, Object),
        lP = gP(pe, "DataView"),
        sP = gP(pe, "Map"),
        QP = gP(pe, "Promise"),
        xP = gP(pe, "Set"),
        RP = gP(pe, "WeakMap"),
        LP = gP(Object, "create"),
        mP = OP(lP),
        hP = OP(sP),
        uP = OP(QP),
        HP = OP(xP),
        XP = OP(RP),
        dP = PP ? PP.prototype : void 0,
        VP = dP ? dP.valueOf : void 0,
        FP = dP ? dP.toString : void 0;

      function SP(ee) {
        var Pe = -1,
          Ne = ee ? ee.length : 0;
        for (this.clear(); ++Pe < Ne;) {
          var Me = ee[Pe];
          this.set(Me[0], Me[1])
        }
      }

      function ZP(ee) {
        var Pe = -1,
          Ne = ee ? ee.length : 0;
        for (this.clear(); ++Pe < Ne;) {
          var Me = ee[Pe];
          this.set(Me[0], Me[1])
        }
      }

      function jP(ee) {
        var Pe = -1,
          Ne = ee ? ee.length : 0;
        for (this.clear(); ++Pe < Ne;) {
          var Me = ee[Pe];
          this.set(Me[0], Me[1])
        }
      }

      function KP(ee) {
        var Pe = -1,
          Ne = ee ? ee.length : 0;
        for (this.__data__ = new jP; ++Pe < Ne;) this.add(ee[Pe])
      }

      function zP(ee) {
        this.__data__ = new ZP(ee)
      }

      function WP(ee, Pe) {
        var Ne = eN(ee) || bP(ee) ? function(ee, Pe) {
            for (var Ne = -1, Me = Array(ee); ++Ne < ee;) Me[Ne] = Pe(Ne);
            return Me
          }(ee.length, String) : [],
          Me = Ne.length,
          qe = !!Me;
        for (var ye in ee) !ae.call(ee, ye) || qe && ("length" == ye || rP(ye, Me)) || Ne.push(ye);
        return Ne
      }

      function kP(ee, Pe) {
        for (var Ne = ee.length; Ne--;)
          if (aP(ee[Ne][0], Pe)) return Ne;
        return -1
      }
      SP.prototype.clear = function() {
        this.__data__ = LP ? LP(null) : {}
      }, SP.prototype.delete = function(ee) {
        return this.has(ee) && delete this.__data__[ee]
      }, SP.prototype.get = function(ee) {
        var Pe = this.__data__;
        if (LP) {
          var Me = Pe[ee];
          return Me === Ne ? void 0 : Me
        }
        return ae.call(Pe, ee) ? Pe[ee] : void 0
      }, SP.prototype.has = function(ee) {
        var Pe = this.__data__;
        return LP ? void 0 !== Pe[ee] : ae.call(Pe, ee)
      }, SP.prototype.set = function(ee, Pe) {
        return this.__data__[ee] = LP && void 0 === Pe ? Ne : Pe, this
      }, ZP.prototype.clear = function() {
        this.__data__ = []
      }, ZP.prototype.delete = function(ee) {
        var Pe = this.__data__,
          Ne = kP(Pe, ee);
        return !(Ne < 0) && (Ne == Pe.length - 1 ? Pe.pop() : YP.call(Pe, Ne, 1), !0)
      }, ZP.prototype.get = function(ee) {
        var Pe = this.__data__,
          Ne = kP(Pe, ee);
        return Ne < 0 ? void 0 : Pe[Ne][1]
      }, ZP.prototype.has = function(ee) {
        return kP(this.__data__, ee) > -1
      }, ZP.prototype.set = function(ee, Pe) {
        var Ne = this.__data__,
          Me = kP(Ne, ee);
        return Me < 0 ? Ne.push([ee, Pe]) : Ne[Me][1] = Pe, this
      }, jP.prototype.clear = function() {
        this.__data__ = {
          hash: new SP,
          map: new(sP || ZP),
          string: new SP
        }
      }, jP.prototype.delete = function(ee) {
        return oP(this, ee).delete(ee)
      }, jP.prototype.get = function(ee) {
        return oP(this, ee).get(ee)
      }, jP.prototype.has = function(ee) {
        return oP(this, ee).has(ee)
      }, jP.prototype.set = function(ee, Pe) {
        return oP(this, ee).set(ee, Pe), this
      }, KP.prototype.add = KP.prototype.push = function(ee) {
        return this.__data__.set(ee, Ne), this
      }, KP.prototype.has = function(ee) {
        return this.__data__.has(ee)
      }, zP.prototype.clear = function() {
        this.__data__ = new ZP
      }, zP.prototype.delete = function(ee) {
        return this.__data__.delete(ee)
      }, zP.prototype.get = function(ee) {
        return this.__data__.get(ee)
      }, zP.prototype.has = function(ee) {
        return this.__data__.has(ee)
      }, zP.prototype.set = function(ee, Pe) {
        var Ne = this.__data__;
        if (Ne instanceof ZP) {
          var Me = Ne.__data__;
          if (!sP || Me.length < 199) return Me.push([ee, Pe]), this;
          Ne = this.__data__ = new jP(Me)
        }
        return Ne.set(ee, Pe), this
      };
      var DP = function(ee, Pe, Ne) {
        for (var Me = -1, qe = Object(ee), ye = Ne(ee), Ye = ye.length; Ye--;) {
          var te = ye[++Me];
          if (!1 === Pe(qe[te], te, qe)) break
        }
        return ee
      };

      function JP(ee, Pe) {
        return ee && DP(ee, Pe, sN)
      }

      function vP(ee, Pe) {
        for (var Ne = 0, Me = (Pe = BP(Pe, ee) ? [Pe] : EP(Pe)).length; null != ee && Ne < Me;) ee = ee[iP(Pe[Ne++])];
        return Ne && Ne == Me ? ee : void 0
      }

      function pP(ee, Pe) {
        return null != ee && Pe in Object(ee)
      }

      function AP(ee, Pe, Ne, Me, qe) {
        return ee === Pe || (null == ee || null == Pe || !qN(ee) && !yN(Pe) ? ee !== ee && Pe !== Pe : function(ee, Pe, Ne, Me, qe, Qe) {
          var me = eN(ee),
            de = eN(Pe),
            Se = Ye,
            Ze = Ye;
          me || (Se = (Se = GP(ee)) == ye ? Le : Se), de || (Ze = (Ze = GP(Pe)) == ye ? Le : Ze);
          var je = Se == Le && !ge(ee),
            Ke = Ze == Le && !ge(Pe),
            ze = Se == Ze;
          if (ze && !je) return Qe || (Qe = new zP), me || lN(ee) ? TP(ee, Pe, Ne, Me, qe, Qe) : function(ee, Pe, Ne, Me, qe, ye, Ye) {
            switch (Ne) {
              case Fe:
                if (ee.byteLength != Pe.byteLength || ee.byteOffset != Pe.byteOffset) return !1;
                ee = ee.buffer, Pe = Pe.buffer;
              case Ve:
                return !(ee.byteLength != Pe.byteLength || !Me(new NP(ee), new NP(Pe)));
              case te:
              case le:
              case Re:
                return aP(+ee, +Pe);
              case se:
                return ee.name == Pe.name && ee.message == Pe.message;
              case he:
              case He:
                return ee == Pe + "";
              case xe:
                var Qe = Ge;
              case ue:
                var Le = 2 & ye;
                if (Qe || (Qe = Be), ee.size != Pe.size && !Le) return !1;
                var me = Ye.get(ee);
                if (me) return me == Pe;
                ye |= 1, Ye.set(ee, Pe);
                var de = TP(Qe(ee), Qe(Pe), Me, qe, ye, Ye);
                return Ye.delete(ee), de;
              case Xe:
                if (VP) return VP.call(ee) == VP.call(Pe)
            }
            return !1
          }(ee, Pe, Se, Ne, Me, qe, Qe);
          if (!(2 & qe)) {
            var We = je && ae.call(ee, "__wrapped__"),
              ke = Ke && ae.call(Pe, "__wrapped__");
            if (We || ke) {
              var De = We ? ee.value() : ee,
                Je = ke ? Pe.value() : Pe;
              return Qe || (Qe = new zP), Ne(De, Je, Me, qe, Qe)
            }
          }
          return !!ze && (Qe || (Qe = new zP), function(ee, Pe, Ne, Me, qe, ye) {
            var Ye = 2 & qe,
              te = sN(ee),
              le = te.length,
              se = sN(Pe),
              Qe = se.length;
            if (le != Qe && !Ye) return !1;
            for (var xe = le; xe--;) {
              var Re = te[xe];
              if (!(Ye ? Re in Pe : ae.call(Pe, Re))) return !1
            }
            var Le = ye.get(ee);
            if (Le && ye.get(Pe)) return Le == Pe;
            var me = !0;
            ye.set(ee, Pe), ye.set(Pe, ee);
            for (var he = Ye; ++xe < le;) {
              var ue = ee[Re = te[xe]],
                He = Pe[Re];
              if (Me) var Xe = Ye ? Me(He, ue, Re, Pe, ee, ye) : Me(ue, He, Re, ee, Pe, ye);
              if (!(void 0 === Xe ? ue === He || Ne(ue, He, Me, qe, ye) : Xe)) {
                me = !1;
                break
              }
              he || (he = "constructor" == Re)
            }
            if (me && !he) {
              var de = ee.constructor,
                Ve = Pe.constructor;
              de == Ve || !("constructor" in ee) || !("constructor" in Pe) || "function" == typeof de && de instanceof de && "function" == typeof Ve && Ve instanceof Ve || (me = !1)
            }
            return ye.delete(ee), ye.delete(Pe), me
          }(ee, Pe, Ne, Me, qe, Qe))
        }(ee, Pe, AP, Ne, Me, qe))
      }

      function nP(ee) {
        return !(!qN(ee) || (Pe = ee, Oe && Oe in Pe)) && (NN(ee) || ge(ee) ? eP : We).test(OP(ee));
        var Pe
      }

      function UP(ee) {
        return "function" == typeof ee ? ee : null == ee ? QN : "object" == typeof ee ? eN(ee) ? (Pe = ee[0], Ne = ee[1], BP(Pe) && CP(Ne) ? fP(iP(Pe), Ne) : function(ee) {
          var Me = function(ee, Pe, Ne) {
            var Me = null == ee ? void 0 : vP(ee, Pe);
            return void 0 === Me ? Ne : Me
          }(ee, Pe);
          return void 0 === Me && Me === Ne ? function(ee, Pe) {
            return null != ee && function(ee, Pe, Ne) {
              Pe = BP(Pe, ee) ? [Pe] : EP(Pe);
              for (var Me, qe = -1, ye = Pe.length; ++qe < ye;) {
                var Ye = iP(Pe[qe]);
                if (!(Me = null != ee && Ne(ee, Ye))) break;
                ee = ee[Ye]
              }
              return Me || !!(ye = ee ? ee.length : 0) && MN(ye) && rP(Ye, ye) && (eN(ee) || bP(ee))
            }(ee, Pe, pP)
          }(ee, Pe) : AP(Ne, Me, void 0, 3)
        }) : function(ee) {
          var Pe = function(ee) {
            for (var Pe = sN(ee), Ne = Pe.length; Ne--;) {
              var Me = Pe[Ne],
                qe = ee[Me];
              Pe[Ne] = [Me, qe, CP(qe)]
            }
            return Pe
          }(ee);
          return 1 == Pe.length && Pe[0][2] ? fP(Pe[0][0], Pe[0][1]) : function(Ne) {
            return Ne === ee || function(ee, Pe, Ne, Me) {
              var qe = Ne.length,
                ye = qe;
              if (null == ee) return !ye;
              for (ee = Object(ee); qe--;) {
                var Ye = Ne[qe];
                if (Ye[2] ? Ye[1] !== ee[Ye[0]] : !(Ye[0] in ee)) return !1
              }
              for (; ++qe < ye;) {
                var te = (Ye = Ne[qe])[0],
                  le = ee[te],
                  se = Ye[1];
                if (Ye[2]) {
                  if (void 0 === le && !(te in ee)) return !1
                } else if (!AP(se, le, Me, 3, new zP)) return !1
              }
              return !0
            }(Ne, 0, Pe)
          }
        }(ee) : function(ee) {
          return BP(ee) ? (Pe = iP(ee), function(ee) {
            return null == ee ? void 0 : ee[Pe]
          }) : function(ee) {
            return function(Pe) {
              return vP(Pe, ee)
            }
          }(ee);
          var Pe
        }(ee);
        var Pe, Ne
      }

      function wP(ee) {
        if (! function(ee) {
            var Pe = ee && ee.constructor,
              Ne = "function" == typeof Pe && Pe.prototype || Ie;
            return ee === Ne
          }(ee)) return tP(ee);
        var Pe = [];
        for (var Ne in Object(ee)) ae.call(ee, Ne) && "constructor" != Ne && Pe.push(Ne);
        return Pe
      }

      function EP(ee) {
        return eN(ee) ? ee : IP(ee)
      }

      function TP(ee, Pe, Ne, Me, qe, ye) {
        var Ye = 2 & qe,
          te = ee.length,
          le = Pe.length;
        if (te != le && !(Ye && le > te)) return !1;
        var se = ye.get(ee);
        if (se && ye.get(Pe)) return se == Pe;
        var Qe = -1,
          xe = !0,
          Re = 1 & qe ? new KP : void 0;
        for (ye.set(ee, Pe), ye.set(Pe, ee); ++Qe < te;) {
          var Le = ee[Qe],
            me = Pe[Qe];
          if (Me) var he = Ye ? Me(me, Le, Qe, Pe, ee, ye) : Me(Le, me, Qe, ee, Pe, ye);
          if (void 0 !== he) {
            if (he) continue;
            xe = !1;
            break
          }
          if (Re) {
            if (!oe(Pe, (function(ee, Pe) {
                if (!Re.has(Pe) && (Le === ee || Ne(Le, ee, Me, qe, ye))) return Re.add(Pe)
              }))) {
              xe = !1;
              break
            }
          } else if (Le !== me && !Ne(Le, me, Me, qe, ye)) {
            xe = !1;
            break
          }
        }
        return ye.delete(ee), ye.delete(Pe), xe
      }

      function oP(ee, Pe) {
        var Ne = ee.__data__;
        return function(ee) {
          var Pe = typeof ee;
          return "string" == Pe || "number" == Pe || "symbol" == Pe || "boolean" == Pe ? "__proto__" !== ee : null === ee
        }(Pe) ? Ne["string" == typeof Pe ? "string" : "hash"] : Ne.map
      }

      function gP(ee, Pe) {
        var Ne = function(ee, Pe) {
          return null == ee ? void 0 : ee[Pe]
        }(ee, Pe);
        return nP(Ne) ? Ne : void 0
      }
      var GP = function(ee) {
        return be.call(ee)
      };

      function rP(ee, Pe) {
        return !!(Pe = null == Pe ? Me : Pe) && ("number" == typeof ee || ke.test(ee)) && ee > -1 && ee % 1 == 0 && ee < Pe
      }

      function BP(ee, Pe) {
        if (eN(ee)) return !1;
        var Ne = typeof ee;
        return !("number" != Ne && "symbol" != Ne && "boolean" != Ne && null != ee && !YN(ee)) || Ze.test(ee) || !Se.test(ee) || null != Pe && ee in Object(Pe)
      }

      function CP(ee) {
        return ee === ee && !qN(ee)
      }

      function fP(ee, Pe) {
        return function(Ne) {
          return null != Ne && Ne[ee] === Pe && (void 0 !== Pe || ee in Object(Ne))
        }
      }(lP && GP(new lP(new ArrayBuffer(1))) != Fe || sP && GP(new sP) != xe || QP && GP(QP.resolve()) != me || xP && GP(new xP) != ue || RP && GP(new RP) != de) && (GP = function(ee) {
        var Pe = be.call(ee),
          Ne = Pe == Le ? ee.constructor : void 0,
          Me = Ne ? OP(Ne) : void 0;
        if (Me) switch (Me) {
          case mP:
            return Fe;
          case hP:
            return xe;
          case uP:
            return me;
          case HP:
            return ue;
          case XP:
            return de
        }
        return Pe
      });
      var IP = cP((function(ee) {
        var Pe;
        ee = null == (Pe = ee) ? "" : function(ee) {
          if ("string" == typeof ee) return ee;
          if (YN(ee)) return FP ? FP.call(ee) : "";
          var Pe = ee + "";
          return "0" == Pe && 1 / ee == -1 / 0 ? "-0" : Pe
        }(Pe);
        var Ne = [];
        return je.test(ee) && Ne.push(""), ee.replace(Ke, (function(ee, Pe, Me, qe) {
          Ne.push(Me ? qe.replace(ze, "$1") : Pe || ee)
        })), Ne
      }));

      function iP(ee) {
        if ("string" == typeof ee || YN(ee)) return ee;
        var Pe = ee + "";
        return "0" == Pe && 1 / ee == -1 / 0 ? "-0" : Pe
      }

      function OP(ee) {
        if (null != ee) {
          try {
            return ce.call(ee)
          } catch (Pe) {}
          try {
            return ee + ""
          } catch (Pe) {}
        }
        return ""
      }

      function cP(ee, Pe) {
        if ("function" != typeof ee || Pe && "function" != typeof Pe) throw new TypeError("Expected a function");
        var Ne = function() {
          var Me = arguments,
            qe = Pe ? Pe.apply(this, Me) : Me[0],
            ye = Ne.cache;
          if (ye.has(qe)) return ye.get(qe);
          var Ye = ee.apply(this, Me);
          return Ne.cache = ye.set(qe, Ye), Ye
        };
        return Ne.cache = new(cP.Cache || jP), Ne
      }

      function aP(ee, Pe) {
        return ee === Pe || ee !== ee && Pe !== Pe
      }

      function bP(ee) {
        return function(ee) {
          return yN(ee) && PN(ee)
        }(ee) && ae.call(ee, "callee") && (!yP.call(ee, "callee") || be.call(ee) == ye)
      }
      cP.Cache = jP;
      var eN = Array.isArray;

      function PN(ee) {
        return null != ee && MN(ee.length) && !NN(ee)
      }

      function NN(ee) {
        var Pe = qN(ee) ? be.call(ee) : "";
        return Pe == Qe || "[object GeneratorFunction]" == Pe
      }

      function MN(ee) {
        return "number" == typeof ee && ee > -1 && ee % 1 == 0 && ee <= Me
      }

      function qN(ee) {
        var Pe = typeof ee;
        return !!ee && ("object" == Pe || "function" == Pe)
      }

      function yN(ee) {
        return !!ee && "object" == typeof ee
      }

      function YN(ee) {
        return "symbol" == typeof ee || yN(ee) && be.call(ee) == Xe
      }
      var tN, lN = Ee ? (tN = Ee, function(ee) {
        return tN(ee)
      }) : function(ee) {
        return yN(ee) && MN(ee.length) && !!De[be.call(ee)]
      };

      function sN(ee) {
        return PN(ee) ? WP(ee) : wP(ee)
      }

      function QN(ee) {
        return ee
      }
      ee.exports = function(ee, Pe, Ne) {
        var Me, qe = eN(ee) || lN(ee);
        if (Pe = UP(Pe), null == Ne)
          if (qe || qN(ee)) {
            var ye = ee.constructor;
            Ne = qe ? eN(ee) ? new ye : [] : NN(ye) && qN(Me = MP(ee)) ? qP(Me) : {}
          } else Ne = {};
        return (qe ? Te : JP)(ee, (function(ee, Me, qe) {
          return Pe(Ne, ee, Me, qe)
        })), Ne
      }
    }(uY, uY.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      j: HY
    } = Me
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);