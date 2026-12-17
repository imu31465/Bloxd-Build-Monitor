export const id = 211;
export const ids = [211];
export const modules = {
  10536: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => hO,
      e: () => Pe,
      g: () => tp,
      i: () => Me
    });
    var nU = {};
    eU.r(nU), eU.d(nU, {
      d: () => yn,
      f: () => Cn,
      e: () => Qn,
      j: () => Xn,
      l: () => Nn,
      o: () => AF,
      v: () => rn,
      r: () => Yn,
      x: () => WF,
      B: () => pF,
      E: () => JF,
      I: () => En,
      M: () => Bn,
      Q: () => TF,
      S: () => uF,
      W: () => lF,
      ab: () => Zn,
      _: () => hn,
      cb: () => qF,
      gb: () => wF
    });
    var FU = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function OU(UU) {
      return UU && UU.__esModule && Object.prototype.hasOwnProperty.call(UU, "default") ? UU.default : UU
    }
    var pU, KU = {
      exports: {}
    };
    var TU, wU, qU = (pU || (pU = 1, function(UU) {
        var jU = Object.prototype.hasOwnProperty,
          eU = "~";

        function nU() {}

        function FU(UU, jU, eU) {
          this.tu = UU, this.context = jU, this.once = eU || !1
        }

        function OU(UU, jU, nU, OU, pU) {
          if ("function" !== typeof nU) throw new TypeError("The listener must be a function");
          var KU = new FU(nU, OU || UU, pU),
            TU = eU ? eU + jU : jU;
          return UU._events[TU] ? UU._events[TU].tu ? UU._events[TU] = [UU._events[TU], KU] : UU._events[TU].push(KU) : (UU._events[TU] = KU, UU._eventsCount++), UU
        }

        function pU(UU, jU) {
          0 === --UU._eventsCount ? UU._events = new nU : delete UU._events[jU]
        }

        function KU() {
          this._events = new nU, this._eventsCount = 0
        }
        Object.create && (nU.prototype = Object.create(null), (new nU).__proto__ || (eU = !1)), KU.prototype.eventNames = function() {
          var UU, nU, FU = [];
          if (0 === this._eventsCount) return FU;
          for (nU in UU = this._events) jU.call(UU, nU) && FU.push(eU ? nU.slice(1) : nU);
          return Object.getOwnPropertySymbols ? FU.concat(Object.getOwnPropertySymbols(UU)) : FU
        }, KU.prototype.listeners = function(UU) {
          var jU = eU ? eU + UU : UU,
            nU = this._events[jU];
          if (!nU) return [];
          if (nU.tu) return [nU.tu];
          for (var FU = 0, OU = nU.length, pU = new Array(OU); FU < OU; FU++) pU[FU] = nU[FU].tu;
          return pU
        }, KU.prototype.listenerCount = function(UU) {
          var jU = eU ? eU + UU : UU,
            nU = this._events[jU];
          return nU ? nU.tu ? 1 : nU.length : 0
        }, KU.prototype.emit = function(UU, jU, nU, FU, OU, pU) {
          var KU = eU ? eU + UU : UU;
          if (!this._events[KU]) return !1;
          var TU, wU, qU = this._events[KU],
            uU = arguments.length;
          if (qU.tu) {
            switch (qU.once && this.removeListener(UU, qU.tu, void 0, !0), uU) {
              case 1:
                return qU.tu.call(qU.context), !0;
              case 2:
                return qU.tu.call(qU.context, jU), !0;
              case 3:
                return qU.tu.call(qU.context, jU, nU), !0;
              case 4:
                return qU.tu.call(qU.context, jU, nU, FU), !0;
              case 5:
                return qU.tu.call(qU.context, jU, nU, FU, OU), !0;
              case 6:
                return qU.tu.call(qU.context, jU, nU, FU, OU, pU), !0
            }
            for (wU = 1, TU = new Array(uU - 1); wU < uU; wU++) TU[wU - 1] = arguments[wU];
            qU.tu.apply(qU.context, TU)
          } else {
            var AU, lU = qU.length;
            for (wU = 0; wU < lU; wU++) switch (qU[wU].once && this.removeListener(UU, qU[wU].tu, void 0, !0), uU) {
              case 1:
                qU[wU].tu.call(qU[wU].context);
                break;
              case 2:
                qU[wU].tu.call(qU[wU].context, jU);
                break;
              case 3:
                qU[wU].tu.call(qU[wU].context, jU, nU);
                break;
              case 4:
                qU[wU].tu.call(qU[wU].context, jU, nU, FU);
                break;
              default:
                if (!TU)
                  for (AU = 1, TU = new Array(uU - 1); AU < uU; AU++) TU[AU - 1] = arguments[AU];
                qU[wU].tu.apply(qU[wU].context, TU)
            }
          }
          return !0
        }, KU.prototype.on = function(UU, jU, eU) {
          return OU(this, UU, jU, eU, !1)
        }, KU.prototype.once = function(UU, jU, eU) {
          return OU(this, UU, jU, eU, !0)
        }, KU.prototype.removeListener = function(UU, jU, nU, FU) {
          var OU = eU ? eU + UU : UU;
          if (!this._events[OU]) return this;
          if (!jU) return pU(this, OU), this;
          var KU = this._events[OU];
          if (KU.tu) KU.tu !== jU || FU && !KU.once || nU && KU.context !== nU || pU(this, OU);
          else {
            for (var TU = 0, wU = [], qU = KU.length; TU < qU; TU++)(KU[TU].tu !== jU || FU && !KU[TU].once || nU && KU[TU].context !== nU) && wU.push(KU[TU]);
            wU.length ? this._events[OU] = 1 === wU.length ? wU[0] : wU : pU(this, OU)
          }
          return this
        }, KU.prototype.KA = function(UU) {
          var jU;
          return UU ? (jU = eU ? eU + UU : UU, this._events[jU] && pU(this, jU)) : (this._events = new nU, this._eventsCount = 0), this
        }, KU.prototype.off = KU.prototype.removeListener, KU.prototype.addListener = KU.prototype.on, KU.prefixed = eU, KU.EventEmitter = KU, UU.exports = KU
      }(KU)), KU.exports),
      uU = OU(qU);
    ! function(UU) {
      UU.assertEqual = UU => UU, UU.assertIs = function(UU) {}, UU.assertNever = function(UU) {
        throw new Error
      }, UU.arrayToEnum = UU => {
        const jU = {};
        for (const eU of UU) jU[eU] = eU;
        return jU
      }, UU.getValidEnumValues = jU => {
        const eU = UU.objectKeys(jU).filter((UU => "number" !== typeof jU[jU[UU]])),
          nU = {};
        for (const UU of eU) nU[UU] = jU[UU];
        return UU.objectValues(nU)
      }, UU.objectValues = jU => UU.objectKeys(jU).map((function(UU) {
        return jU[UU]
      })), UU.objectKeys = "function" === typeof Object.keys ? UU => Object.keys(UU) : UU => {
        const jU = [];
        for (const eU in UU) Object.prototype.hasOwnProperty.call(UU, eU) && jU.push(eU);
        return jU
      }, UU.find = (UU, jU) => {
        for (const eU of UU)
          if (jU(eU)) return eU
      }, UU.isInteger = "function" === typeof Number.isInteger ? UU => Number.isInteger(UU) : UU => "number" === typeof UU && isFinite(UU) && Math.floor(UU) === UU, UU.joinValues = function(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return UU.map((UU => "string" === typeof UU ? `'${UU}'` : UU)).join(jU)
      }, UU.jsonStringifyReplacer = (UU, jU) => "bigint" === typeof jU ? jU.toString() : jU
    }(TU || (TU = {})),
    function(UU) {
      UU.mergeShapes = (UU, jU) => ({
        ...UU,
        ...jU
      })
    }(wU || (wU = {}));
    const AU = TU.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      lU = UU => {
        switch (typeof UU) {
          case "undefined":
            return AU.undefined;
          case "string":
            return AU.string;
          case "number":
            return isNaN(UU) ? AU.nan : AU.number;
          case "boolean":
            return AU.boolean;
          case "function":
            return AU.function;
          case "bigint":
            return AU.bigint;
          case "symbol":
            return AU.symbol;
          case "object":
            return Array.isArray(UU) ? AU.array : null === UU ? AU.null : UU.then && "function" === typeof UU.then && UU.catch && "function" === typeof UU.catch ? AU.promise : "undefined" !== typeof Map && UU instanceof Map ? AU.map : "undefined" !== typeof Set && UU instanceof Set ? AU.set : "undefined" !== typeof Date && UU instanceof Date ? AU.date : AU.object;
          default:
            return AU.unknown
        }
      },
      JU = TU.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class WU extends Error {
      constructor(UU) {
        var jU;
        super(), jU = this, this.issues = [], this.addIssue = UU => {
          this.issues = [...this.issues, UU]
        }, this.addIssues = function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          jU.issues = [...jU.issues, ...UU]
        };
        const eU = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, eU) : this.__proto__ = eU, this.name = "ZodError", this.issues = UU
      }
      get errors() {
        return this.issues
      }
      format(UU) {
        const jU = UU || function(UU) {
            return UU.message
          },
          eU = {
            _errors: []
          },
          nU = UU => {
            for (const FU of UU.issues)
              if ("invalid_union" === FU.code) FU.unionErrors.map(nU);
              else if ("invalid_return_type" === FU.code) nU(FU.returnTypeError);
            else if ("invalid_arguments" === FU.code) nU(FU.argumentsError);
            else if (0 === FU.path.length) eU._errors.push(jU(FU));
            else {
              let UU = eU,
                nU = 0;
              for (; nU < FU.path.length;) {
                const eU = FU.path[nU];
                nU === FU.path.length - 1 ? (UU[eU] = UU[eU] || {
                  _errors: []
                }, UU[eU]._errors.push(jU(FU))) : UU[eU] = UU[eU] || {
                  _errors: []
                }, UU = UU[eU], nU++
              }
            }
          };
        return nU(this), eU
      }
      static assert(UU) {
        if (!(UU instanceof WU)) throw new Error(`Not a ZodError: ${UU}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, TU.jsonStringifyReplacer, 2)
      }
      get isEmpty() {
        return 0 === this.issues.length
      }
      flatten() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : UU => UU.message;
        const jU = {},
          eU = [];
        for (const nU of this.issues) nU.path.length > 0 ? (jU[nU.path[0]] = jU[nU.path[0]] || [], jU[nU.path[0]].push(UU(nU))) : eU.push(UU(nU));
        return {
          formErrors: eU,
          fieldErrors: jU
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    WU.create = UU => new WU(UU);
    const aU = (UU, jU) => {
      let eU;
      switch (UU.code) {
        case JU.invalid_type:
          eU = UU.received === AU.undefined ? "Required" : `Expected ${UU.expected}, received ${UU.received}`;
          break;
        case JU.invalid_literal:
          eU = `Invalid literal value, expected ${JSON.stringify(UU.expected,TU.jsonStringifyReplacer)}`;
          break;
        case JU.unrecognized_keys:
          eU = `Unrecognized key(s) in object: ${TU.joinValues(UU.keys,", ")}`;
          break;
        case JU.invalid_union:
          eU = "Invalid input";
          break;
        case JU.invalid_union_discriminator:
          eU = `Invalid discriminator value. Expected ${TU.joinValues(UU.options)}`;
          break;
        case JU.invalid_enum_value:
          eU = `Invalid enum value. Expected ${TU.joinValues(UU.options)}, received '${UU.received}'`;
          break;
        case JU.invalid_arguments:
          eU = "Invalid function arguments";
          break;
        case JU.invalid_return_type:
          eU = "Invalid function return type";
          break;
        case JU.invalid_date:
          eU = "Invalid date";
          break;
        case JU.invalid_string:
          "object" === typeof UU.validation ? "includes" in UU.validation ? (eU = `Invalid input: must include "${UU.validation.includes}"`, "number" === typeof UU.validation.position && (eU = `${eU} at one or more positions greater than or equal to ${UU.validation.position}`)) : "startsWith" in UU.validation ? eU = `Invalid input: must start with "${UU.validation.startsWith}"` : "endsWith" in UU.validation ? eU = `Invalid input: must end with "${UU.validation.endsWith}"` : TU.assertNever(UU.validation) : eU = "regex" !== UU.validation ? `Invalid ${UU.validation}` : "Invalid";
          break;
        case JU.too_small:
          eU = "array" === UU.type ? `Array must contain ${UU.exact?"exactly":UU.inclusive?"at least":"more than"} ${UU.minimum} element(s)` : "string" === UU.type ? `String must contain ${UU.exact?"exactly":UU.inclusive?"at least":"over"} ${UU.minimum} character(s)` : "number" === UU.type ? `Number must be ${UU.exact?"exactly equal to ":UU.inclusive?"greater than or equal to ":"greater than "}${UU.minimum}` : "date" === UU.type ? `Date must be ${UU.exact?"exactly equal to ":UU.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(UU.minimum))}` : "Invalid input";
          break;
        case JU.too_big:
          eU = "array" === UU.type ? `Array must contain ${UU.exact?"exactly":UU.inclusive?"at most":"less than"} ${UU.maximum} element(s)` : "string" === UU.type ? `String must contain ${UU.exact?"exactly":UU.inclusive?"at most":"under"} ${UU.maximum} character(s)` : "number" === UU.type ? `Number must be ${UU.exact?"exactly":UU.inclusive?"less than or equal to":"less than"} ${UU.maximum}` : "bigint" === UU.type ? `BigInt must be ${UU.exact?"exactly":UU.inclusive?"less than or equal to":"less than"} ${UU.maximum}` : "date" === UU.type ? `Date must be ${UU.exact?"exactly":UU.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(UU.maximum))}` : "Invalid input";
          break;
        case JU.custom:
          eU = "Invalid input";
          break;
        case JU.invalid_intersection_types:
          eU = "Intersection results could not be merged";
          break;
        case JU.not_multiple_of:
          eU = `Number must be a multiple of ${UU.multipleOf}`;
          break;
        case JU.not_finite:
          eU = "Number must be finite";
          break;
        default:
          eU = jU.defaultError, TU.assertNever(UU)
      }
      return {
        message: eU
      }
    };
    let zU = aU;

    function fU() {
      return zU
    }
    const tU = UU => {
      const {
        data: jU,
        path: eU,
        errorMaps: nU,
        issueData: FU
      } = UU, OU = [...eU, ...FU.path || []], pU = {
        ...FU,
        path: OU
      };
      if (void 0 !== FU.message) return {
        ...FU,
        path: OU,
        message: FU.message
      };
      let KU = "";
      const TU = nU.filter((UU => !!UU)).slice().reverse();
      for (const wU of TU) KU = wU(pU, {
        data: jU,
        defaultError: KU
      }).message;
      return {
        ...FU,
        path: OU,
        message: KU
      }
    };

    function HU(UU, jU) {
      const eU = fU(),
        nU = tU({
          issueData: jU,
          data: UU.data,
          path: UU.path,
          errorMaps: [UU.common.contextualErrorMap, UU.schemaErrorMap, eU, eU === aU ? void 0 : aU].filter((UU => !!UU))
        });
      UU.common.issues.push(nU)
    }
    class DU {
      constructor() {
        this.value = "valid"
      }
      aY() {
        "valid" === this.value && (this.value = "aY")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(UU, jU) {
        const eU = [];
        for (const nU of jU) {
          if ("aborted" === nU.status) return RU;
          "aY" === nU.status && UU.aY(), eU.push(nU.value)
        }
        return {
          status: UU.value,
          value: eU
        }
      }
      static async mergeObjectAsync(UU, jU) {
        const eU = [];
        for (const nU of jU) {
          const UU = await nU.key,
            jU = await nU.value;
          eU.push({
            key: UU,
            value: jU
          })
        }
        return DU.mergeObjectSync(UU, eU)
      }
      static mergeObjectSync(UU, jU) {
        const eU = {};
        for (const nU of jU) {
          const {
            key: jU,
            value: FU
          } = nU;
          if ("aborted" === jU.status) return RU;
          if ("aborted" === FU.status) return RU;
          "aY" === jU.status && UU.aY(), "aY" === FU.status && UU.aY(), "__proto__" === jU.value || "undefined" === typeof FU.value && !nU.alwaysSet || (eU[jU.value] = FU.value)
        }
        return {
          status: UU.value,
          value: eU
        }
      }
    }
    const RU = Object.freeze({
        status: "aborted"
      }),
      LU = UU => ({
        status: "aY",
        value: UU
      }),
      SU = UU => ({
        status: "valid",
        value: UU
      }),
      cU = UU => "aborted" === UU.status,
      NU = UU => "aY" === UU.status,
      XU = UU => "valid" === UU.status,
      oU = UU => "undefined" !== typeof Promise && UU instanceof Promise;

    function EU(UU, jU, eU, nU) {
      if ("function" === typeof jU ? UU !== jU || !nU : !jU.has(UU)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return jU.get(UU)
    }

    function BU(UU, jU, eU, nU, FU) {
      if ("function" === typeof jU ? UU !== jU || !FU : !jU.has(UU)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return jU.set(UU, eU), eU
    }
    var ZU, rU, YU;
    "function" === typeof SuppressedError && SuppressedError,
      function(UU) {
        UU.errToObj = UU => "string" === typeof UU ? {
          message: UU
        } : UU || {}, UU.toString = UU => "string" === typeof UU ? UU : null === UU || void 0 === UU ? void 0 : UU.message
      }(ZU || (ZU = {}));
    class IU {
      constructor(UU, jU, eU, nU) {
        this._cachedPath = [], this.parent = UU, this.data = jU, this._path = eU, this._key = nU
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const GU = (UU, jU) => {
      if (XU(jU)) return {
        success: !0,
        data: jU.value
      };
      if (!UU.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const jU = new WU(UU.common.issues);
          return this._error = jU, this._error
        }
      }
    };

    function hU(UU) {
      if (!UU) return {};
      const {
        errorMap: jU,
        invalid_type_error: eU,
        required_error: nU,
        description: FU
      } = UU;
      if (jU && (eU || nU)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (jU) return {
        errorMap: jU,
        description: FU
      };
      return {
        errorMap: (jU, FU) => {
          var OU, pU;
          const {
            message: KU
          } = UU;
          return "invalid_enum_value" === jU.code ? {
            message: null !== KU && void 0 !== KU ? KU : FU.defaultError
          } : "undefined" === typeof FU.data ? {
            message: null !== (OU = null !== KU && void 0 !== KU ? KU : nU) && void 0 !== OU ? OU : FU.defaultError
          } : "invalid_type" !== jU.code ? {
            message: FU.defaultError
          } : {
            message: null !== (pU = null !== KU && void 0 !== KU ? KU : eU) && void 0 !== pU ? pU : FU.defaultError
          }
        },
        description: FU
      }
    }
    class VU {
      constructor(UU) {
        this.spa = this.safeParseAsync, this._def = UU, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(UU) {
        return lU(UU.data)
      }
      _getOrReturnCtx(UU, jU) {
        return jU || {
          common: UU.parent.common,
          data: UU.data,
          parsedType: lU(UU.data),
          schemaErrorMap: this._def.errorMap,
          path: UU.path,
          parent: UU.parent
        }
      }
      _processInputParams(UU) {
        return {
          status: new DU,
          ctx: {
            common: UU.parent.common,
            data: UU.data,
            parsedType: lU(UU.data),
            schemaErrorMap: this._def.errorMap,
            path: UU.path,
            parent: UU.parent
          }
        }
      }
      _parseSync(UU) {
        const jU = this._parse(UU);
        if (oU(jU)) throw new Error("Synchronous parse encountered promise.");
        return jU
      }
      _parseAsync(UU) {
        const jU = this._parse(UU);
        return Promise.resolve(jU)
      }
      parse(UU, jU) {
        const eU = this.safeParse(UU, jU);
        if (eU.success) return eU.data;
        throw eU.error
      }
      safeParse(UU, jU) {
        var eU;
        const nU = {
            common: {
              issues: [],
              async: null !== (eU = null === jU || void 0 === jU ? void 0 : jU.async) && void 0 !== eU && eU,
              contextualErrorMap: null === jU || void 0 === jU ? void 0 : jU.errorMap
            },
            path: (null === jU || void 0 === jU ? void 0 : jU.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: UU,
            parsedType: lU(UU)
          },
          FU = this._parseSync({
            data: UU,
            path: nU.path,
            parent: nU
          });
        return GU(nU, FU)
      }
      async parseAsync(UU, jU) {
        const eU = await this.safeParseAsync(UU, jU);
        if (eU.success) return eU.data;
        throw eU.error
      }
      async safeParseAsync(UU, jU) {
        const eU = {
            common: {
              issues: [],
              contextualErrorMap: null === jU || void 0 === jU ? void 0 : jU.errorMap,
              async: !0
            },
            path: (null === jU || void 0 === jU ? void 0 : jU.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: UU,
            parsedType: lU(UU)
          },
          nU = this._parse({
            data: UU,
            path: eU.path,
            parent: eU
          }),
          FU = await (oU(nU) ? nU : Promise.resolve(nU));
        return GU(eU, FU)
      }
      refine(UU, jU) {
        const eU = UU => "string" === typeof jU || "undefined" === typeof jU ? {
          message: jU
        } : "function" === typeof jU ? jU(UU) : jU;
        return this._refinement(((jU, nU) => {
          const FU = UU(jU),
            OU = () => nU.addIssue({
              code: JU.custom,
              ...eU(jU)
            });
          return "undefined" !== typeof Promise && FU instanceof Promise ? FU.then((UU => !!UU || (OU(), !1))) : !!FU || (OU(), !1)
        }))
      }
      refinement(UU, jU) {
        return this._refinement(((eU, nU) => !!UU(eU) || (nU.addIssue("function" === typeof jU ? jU(eU, nU) : jU), !1)))
      }
      _refinement(UU) {
        return new Ij({
          schema: this,
          typeName: bj.ZodEffects,
          effect: {
            type: "refinement",
            refinement: UU
          }
        })
      }
      superRefine(UU) {
        return this._refinement(UU)
      }
      optional() {
        return Gj.create(this, this._def)
      }
      nullable() {
        return hj.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return Wj.create(this, this._def)
      }
      promise() {
        return Yj.create(this, this._def)
      }
      or(UU) {
        return fj.create([this, UU], this._def)
      }
      and(UU) {
        return Rj.create(this, UU, this._def)
      }
      transform(UU) {
        return new Ij({
          ...hU(this._def),
          schema: this,
          typeName: bj.ZodEffects,
          effect: {
            type: "transform",
            transform: UU
          }
        })
      }
      default (UU) {
        const jU = "function" === typeof UU ? UU : () => UU;
        return new Vj({
          ...hU(this._def),
          innerType: this,
          defaultValue: jU,
          typeName: bj.ZodDefault
        })
      }
      brand() {
        return new Qj({
          typeName: bj.ZodBranded,
          type: this,
          ...hU(this._def)
        })
      } catch (UU) {
        const jU = "function" === typeof UU ? UU : () => UU;
        return new yj({
          ...hU(this._def),
          innerType: this,
          catchValue: jU,
          typeName: bj.ZodCatch
        })
      }
      describe(UU) {
        return new(0, this.constructor)({
          ...this._def,
          description: UU
        })
      }
      pipe(UU) {
        return Cj.create(this, UU)
      }
      readonly() {
        return mj.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const yU = /^c[^\s-]{8,}$/i,
      iU = /^[0-9a-z]+$/,
      gU = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      QU = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      CU = /^[a-z0-9_-]{21}$/i,
      mU = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      kU = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let sU;
    const bU = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      MU = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      xU = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      vU = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      PU = new RegExp(`^${vU}$`);

    function dU(UU) {
      let jU = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return UU.precision ? jU = `${jU}\\.\\d{${UU.precision}}` : null == UU.precision && (jU = `${jU}(\\.\\d+)?`), jU
    }

    function Uj(UU) {
      let jU = `${vU}T${dU(UU)}`;
      const eU = [];
      return eU.push(UU.local ? "Z?" : "Z"), UU.offset && eU.push("([+-]\\d{2}:?\\d{2})"), jU = `${jU}(${eU.join("|")})`, new RegExp(`^${jU}$`)
    }

    function jj(UU, jU) {
      return !("v4" !== jU && jU || !bU.test(UU)) || !("v6" !== jU && jU || !MU.test(UU))
    }
    class ej extends VU {
      _parse(UU) {
        this._def.coerce && (UU.data = String(UU.data));
        if (this._getType(UU) !== AU.string) {
          const jU = this._getOrReturnCtx(UU);
          return HU(jU, {
            code: JU.invalid_type,
            expected: AU.string,
            received: jU.parsedType
          }), RU
        }
        const jU = new DU;
        let eU;
        for (const FU of this._def.checks)
          if ("min" === FU.kind) UU.data.length < FU.value && (eU = this._getOrReturnCtx(UU, eU), HU(eU, {
            code: JU.too_small,
            minimum: FU.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: FU.message
          }), jU.aY());
          else if ("max" === FU.kind) UU.data.length > FU.value && (eU = this._getOrReturnCtx(UU, eU), HU(eU, {
          code: JU.too_big,
          maximum: FU.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: FU.message
        }), jU.aY());
        else if ("length" === FU.kind) {
          const nU = UU.data.length > FU.value,
            OU = UU.data.length < FU.value;
          (nU || OU) && (eU = this._getOrReturnCtx(UU, eU), nU ? HU(eU, {
            code: JU.too_big,
            maximum: FU.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: FU.message
          }) : OU && HU(eU, {
            code: JU.too_small,
            minimum: FU.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: FU.message
          }), jU.aY())
        } else if ("email" === FU.kind) kU.test(UU.data) || (eU = this._getOrReturnCtx(UU, eU), HU(eU, {
          validation: "email",
          code: JU.invalid_string,
          message: FU.message
        }), jU.aY());
        else if ("emoji" === FU.kind) sU || (sU = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), sU.test(UU.data) || (eU = this._getOrReturnCtx(UU, eU), HU(eU, {
          validation: "emoji",
          code: JU.invalid_string,
          message: FU.message
        }), jU.aY());
        else if ("uuid" === FU.kind) QU.test(UU.data) || (eU = this._getOrReturnCtx(UU, eU), HU(eU, {
          validation: "uuid",
          code: JU.invalid_string,
          message: FU.message
        }), jU.aY());
        else if ("nanoid" === FU.kind) CU.test(UU.data) || (eU = this._getOrReturnCtx(UU, eU), HU(eU, {
          validation: "nanoid",
          code: JU.invalid_string,
          message: FU.message
        }), jU.aY());
        else if ("cuid" === FU.kind) yU.test(UU.data) || (eU = this._getOrReturnCtx(UU, eU), HU(eU, {
          validation: "cuid",
          code: JU.invalid_string,
          message: FU.message
        }), jU.aY());
        else if ("cuid2" === FU.kind) iU.test(UU.data) || (eU = this._getOrReturnCtx(UU, eU), HU(eU, {
          validation: "cuid2",
          code: JU.invalid_string,
          message: FU.message
        }), jU.aY());
        else if ("ulid" === FU.kind) gU.test(UU.data) || (eU = this._getOrReturnCtx(UU, eU), HU(eU, {
          validation: "ulid",
          code: JU.invalid_string,
          message: FU.message
        }), jU.aY());
        else if ("url" === FU.kind) try {
          new URL(UU.data)
        } catch (nU) {
          eU = this._getOrReturnCtx(UU, eU), HU(eU, {
            validation: "url",
            code: JU.invalid_string,
            message: FU.message
          }), jU.aY()
        } else if ("regex" === FU.kind) {
          FU.regex.lastIndex = 0;
          FU.regex.test(UU.data) || (eU = this._getOrReturnCtx(UU, eU), HU(eU, {
            validation: "regex",
            code: JU.invalid_string,
            message: FU.message
          }), jU.aY())
        } else if ("trim" === FU.kind) UU.data = UU.data.trim();
        else if ("includes" === FU.kind) UU.data.includes(FU.value, FU.position) || (eU = this._getOrReturnCtx(UU, eU), HU(eU, {
          code: JU.invalid_string,
          validation: {
            includes: FU.value,
            position: FU.position
          },
          message: FU.message
        }), jU.aY());
        else if ("toLowerCase" === FU.kind) UU.data = UU.data.toLowerCase();
        else if ("toUpperCase" === FU.kind) UU.data = UU.data.toUpperCase();
        else if ("startsWith" === FU.kind) UU.data.startsWith(FU.value) || (eU = this._getOrReturnCtx(UU, eU), HU(eU, {
          code: JU.invalid_string,
          validation: {
            startsWith: FU.value
          },
          message: FU.message
        }), jU.aY());
        else if ("endsWith" === FU.kind) UU.data.endsWith(FU.value) || (eU = this._getOrReturnCtx(UU, eU), HU(eU, {
          code: JU.invalid_string,
          validation: {
            endsWith: FU.value
          },
          message: FU.message
        }), jU.aY());
        else if ("datetime" === FU.kind) {
          Uj(FU).test(UU.data) || (eU = this._getOrReturnCtx(UU, eU), HU(eU, {
            code: JU.invalid_string,
            validation: "datetime",
            message: FU.message
          }), jU.aY())
        } else if ("date" === FU.kind) {
          PU.test(UU.data) || (eU = this._getOrReturnCtx(UU, eU), HU(eU, {
            code: JU.invalid_string,
            validation: "date",
            message: FU.message
          }), jU.aY())
        } else if ("time" === FU.kind) {
          new RegExp(`^${dU(FU)}$`).test(UU.data) || (eU = this._getOrReturnCtx(UU, eU), HU(eU, {
            code: JU.invalid_string,
            validation: "time",
            message: FU.message
          }), jU.aY())
        } else "duration" === FU.kind ? mU.test(UU.data) || (eU = this._getOrReturnCtx(UU, eU), HU(eU, {
          validation: "duration",
          code: JU.invalid_string,
          message: FU.message
        }), jU.aY()) : "ip" === FU.kind ? jj(UU.data, FU.version) || (eU = this._getOrReturnCtx(UU, eU), HU(eU, {
          validation: "ip",
          code: JU.invalid_string,
          message: FU.message
        }), jU.aY()) : "base64" === FU.kind ? xU.test(UU.data) || (eU = this._getOrReturnCtx(UU, eU), HU(eU, {
          validation: "base64",
          code: JU.invalid_string,
          message: FU.message
        }), jU.aY()) : TU.assertNever(FU);
        return {
          status: jU.value,
          value: UU.data
        }
      }
      _regex(UU, jU, eU) {
        return this.refinement((jU => UU.test(jU)), {
          validation: jU,
          code: JU.invalid_string,
          ...ZU.errToObj(eU)
        })
      }
      _addCheck(UU) {
        return new ej({
          ...this._def,
          checks: [...this._def.checks, UU]
        })
      }
      email(UU) {
        return this._addCheck({
          kind: "email",
          ...ZU.errToObj(UU)
        })
      }
      url(UU) {
        return this._addCheck({
          kind: "url",
          ...ZU.errToObj(UU)
        })
      }
      emoji(UU) {
        return this._addCheck({
          kind: "emoji",
          ...ZU.errToObj(UU)
        })
      }
      uuid(UU) {
        return this._addCheck({
          kind: "uuid",
          ...ZU.errToObj(UU)
        })
      }
      nanoid(UU) {
        return this._addCheck({
          kind: "nanoid",
          ...ZU.errToObj(UU)
        })
      }
      cuid(UU) {
        return this._addCheck({
          kind: "cuid",
          ...ZU.errToObj(UU)
        })
      }
      cuid2(UU) {
        return this._addCheck({
          kind: "cuid2",
          ...ZU.errToObj(UU)
        })
      }
      ulid(UU) {
        return this._addCheck({
          kind: "ulid",
          ...ZU.errToObj(UU)
        })
      }
      base64(UU) {
        return this._addCheck({
          kind: "base64",
          ...ZU.errToObj(UU)
        })
      }
      ip(UU) {
        return this._addCheck({
          kind: "ip",
          ...ZU.errToObj(UU)
        })
      }
      datetime(UU) {
        var jU, eU;
        return "string" === typeof UU ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: UU
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === UU || void 0 === UU ? void 0 : UU.precision) ? null : null === UU || void 0 === UU ? void 0 : UU.precision,
          offset: null !== (jU = null === UU || void 0 === UU ? void 0 : UU.offset) && void 0 !== jU && jU,
          local: null !== (eU = null === UU || void 0 === UU ? void 0 : UU.local) && void 0 !== eU && eU,
          ...ZU.errToObj(null === UU || void 0 === UU ? void 0 : UU.message)
        })
      }
      date(UU) {
        return this._addCheck({
          kind: "date",
          message: UU
        })
      }
      time(UU) {
        return "string" === typeof UU ? this._addCheck({
          kind: "time",
          precision: null,
          message: UU
        }) : this._addCheck({
          kind: "time",
          precision: "undefined" === typeof(null === UU || void 0 === UU ? void 0 : UU.precision) ? null : null === UU || void 0 === UU ? void 0 : UU.precision,
          ...ZU.errToObj(null === UU || void 0 === UU ? void 0 : UU.message)
        })
      }
      duration(UU) {
        return this._addCheck({
          kind: "duration",
          ...ZU.errToObj(UU)
        })
      }
      regex(UU, jU) {
        return this._addCheck({
          kind: "regex",
          regex: UU,
          ...ZU.errToObj(jU)
        })
      }
      includes(UU, jU) {
        return this._addCheck({
          kind: "includes",
          value: UU,
          position: null === jU || void 0 === jU ? void 0 : jU.position,
          ...ZU.errToObj(null === jU || void 0 === jU ? void 0 : jU.message)
        })
      }
      startsWith(UU, jU) {
        return this._addCheck({
          kind: "startsWith",
          value: UU,
          ...ZU.errToObj(jU)
        })
      }
      endsWith(UU, jU) {
        return this._addCheck({
          kind: "endsWith",
          value: UU,
          ...ZU.errToObj(jU)
        })
      }
      min(UU, jU) {
        return this._addCheck({
          kind: "min",
          value: UU,
          ...ZU.errToObj(jU)
        })
      }
      max(UU, jU) {
        return this._addCheck({
          kind: "max",
          value: UU,
          ...ZU.errToObj(jU)
        })
      }
      length(UU, jU) {
        return this._addCheck({
          kind: "length",
          value: UU,
          ...ZU.errToObj(jU)
        })
      }
      nonempty(UU) {
        return this.min(1, ZU.errToObj(UU))
      }
      trim() {
        return new ej({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new ej({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new ej({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((UU => "datetime" === UU.kind))
      }
      get isDate() {
        return !!this._def.checks.find((UU => "date" === UU.kind))
      }
      get isTime() {
        return !!this._def.checks.find((UU => "time" === UU.kind))
      }
      get isDuration() {
        return !!this._def.checks.find((UU => "duration" === UU.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((UU => "email" === UU.kind))
      }
      get isURL() {
        return !!this._def.checks.find((UU => "url" === UU.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((UU => "emoji" === UU.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((UU => "uuid" === UU.kind))
      }
      get isNANOID() {
        return !!this._def.checks.find((UU => "nanoid" === UU.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((UU => "cuid" === UU.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((UU => "cuid2" === UU.kind))
      }
      get isULID() {
        return !!this._def.checks.find((UU => "ulid" === UU.kind))
      }
      get isIP() {
        return !!this._def.checks.find((UU => "ip" === UU.kind))
      }
      get isBase64() {
        return !!this._def.checks.find((UU => "base64" === UU.kind))
      }
      get minLength() {
        let UU = null;
        for (const jU of this._def.checks) "min" === jU.kind && (null === UU || jU.value > UU) && (UU = jU.value);
        return UU
      }
      get maxLength() {
        let UU = null;
        for (const jU of this._def.checks) "max" === jU.kind && (null === UU || jU.value < UU) && (UU = jU.value);
        return UU
      }
    }

    function nj(UU, jU) {
      const eU = (UU.toString().split(".")[1] || "").length,
        nU = (jU.toString().split(".")[1] || "").length,
        FU = eU > nU ? eU : nU;
      return parseInt(UU.toFixed(FU).replace(".", "")) % parseInt(jU.toFixed(FU).replace(".", "")) / Math.pow(10, FU)
    }
    ej.create = UU => {
      var jU;
      return new ej({
        checks: [],
        typeName: bj.ZodString,
        coerce: null !== (jU = null === UU || void 0 === UU ? void 0 : UU.coerce) && void 0 !== jU && jU,
        ...hU(UU)
      })
    };
    class Fj extends VU {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(UU) {
        this._def.coerce && (UU.data = Number(UU.data));
        if (this._getType(UU) !== AU.number) {
          const jU = this._getOrReturnCtx(UU);
          return HU(jU, {
            code: JU.invalid_type,
            expected: AU.number,
            received: jU.parsedType
          }), RU
        }
        let jU;
        const eU = new DU;
        for (const nU of this._def.checks)
          if ("int" === nU.kind) TU.isInteger(UU.data) || (jU = this._getOrReturnCtx(UU, jU), HU(jU, {
            code: JU.invalid_type,
            expected: "integer",
            received: "float",
            message: nU.message
          }), eU.aY());
          else if ("min" === nU.kind) {
          (nU.inclusive ? UU.data < nU.value : UU.data <= nU.value) && (jU = this._getOrReturnCtx(UU, jU), HU(jU, {
            code: JU.too_small,
            minimum: nU.value,
            type: "number",
            inclusive: nU.inclusive,
            exact: !1,
            message: nU.message
          }), eU.aY())
        } else if ("max" === nU.kind) {
          (nU.inclusive ? UU.data > nU.value : UU.data >= nU.value) && (jU = this._getOrReturnCtx(UU, jU), HU(jU, {
            code: JU.too_big,
            maximum: nU.value,
            type: "number",
            inclusive: nU.inclusive,
            exact: !1,
            message: nU.message
          }), eU.aY())
        } else "multipleOf" === nU.kind ? 0 !== nj(UU.data, nU.value) && (jU = this._getOrReturnCtx(UU, jU), HU(jU, {
          code: JU.not_multiple_of,
          multipleOf: nU.value,
          message: nU.message
        }), eU.aY()) : "finite" === nU.kind ? Number.isFinite(UU.data) || (jU = this._getOrReturnCtx(UU, jU), HU(jU, {
          code: JU.not_finite,
          message: nU.message
        }), eU.aY()) : TU.assertNever(nU);
        return {
          status: eU.value,
          value: UU.data
        }
      }
      gte(UU, jU) {
        return this.setLimit("min", UU, !0, ZU.toString(jU))
      }
      gt(UU, jU) {
        return this.setLimit("min", UU, !1, ZU.toString(jU))
      }
      lte(UU, jU) {
        return this.setLimit("max", UU, !0, ZU.toString(jU))
      }
      lt(UU, jU) {
        return this.setLimit("max", UU, !1, ZU.toString(jU))
      }
      setLimit(UU, jU, eU, nU) {
        return new Fj({
          ...this._def,
          checks: [...this._def.checks, {
            kind: UU,
            value: jU,
            inclusive: eU,
            message: ZU.toString(nU)
          }]
        })
      }
      _addCheck(UU) {
        return new Fj({
          ...this._def,
          checks: [...this._def.checks, UU]
        })
      }
      int(UU) {
        return this._addCheck({
          kind: "int",
          message: ZU.toString(UU)
        })
      }
      positive(UU) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: ZU.toString(UU)
        })
      }
      negative(UU) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: ZU.toString(UU)
        })
      }
      nonpositive(UU) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: ZU.toString(UU)
        })
      }
      nonnegative(UU) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: ZU.toString(UU)
        })
      }
      multipleOf(UU, jU) {
        return this._addCheck({
          kind: "multipleOf",
          value: UU,
          message: ZU.toString(jU)
        })
      }
      finite(UU) {
        return this._addCheck({
          kind: "finite",
          message: ZU.toString(UU)
        })
      }
      safe(UU) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: ZU.toString(UU)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: ZU.toString(UU)
        })
      }
      get minValue() {
        let UU = null;
        for (const jU of this._def.checks) "min" === jU.kind && (null === UU || jU.value > UU) && (UU = jU.value);
        return UU
      }
      get maxValue() {
        let UU = null;
        for (const jU of this._def.checks) "max" === jU.kind && (null === UU || jU.value < UU) && (UU = jU.value);
        return UU
      }
      get isInt() {
        return !!this._def.checks.find((UU => "int" === UU.kind || "multipleOf" === UU.kind && TU.isInteger(UU.value)))
      }
      get isFinite() {
        let UU = null,
          jU = null;
        for (const eU of this._def.checks) {
          if ("finite" === eU.kind || "int" === eU.kind || "multipleOf" === eU.kind) return !0;
          "min" === eU.kind ? (null === jU || eU.value > jU) && (jU = eU.value) : "max" === eU.kind && (null === UU || eU.value < UU) && (UU = eU.value)
        }
        return Number.isFinite(jU) && Number.isFinite(UU)
      }
    }
    Fj.create = UU => new Fj({
      checks: [],
      typeName: bj.ZodNumber,
      coerce: (null === UU || void 0 === UU ? void 0 : UU.coerce) || !1,
      ...hU(UU)
    });
    class Oj extends VU {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(UU) {
        this._def.coerce && (UU.data = BigInt(UU.data));
        if (this._getType(UU) !== AU.bigint) {
          const jU = this._getOrReturnCtx(UU);
          return HU(jU, {
            code: JU.invalid_type,
            expected: AU.bigint,
            received: jU.parsedType
          }), RU
        }
        let jU;
        const eU = new DU;
        for (const nU of this._def.checks)
          if ("min" === nU.kind) {
            (nU.inclusive ? UU.data < nU.value : UU.data <= nU.value) && (jU = this._getOrReturnCtx(UU, jU), HU(jU, {
              code: JU.too_small,
              type: "bigint",
              minimum: nU.value,
              inclusive: nU.inclusive,
              message: nU.message
            }), eU.aY())
          } else if ("max" === nU.kind) {
          (nU.inclusive ? UU.data > nU.value : UU.data >= nU.value) && (jU = this._getOrReturnCtx(UU, jU), HU(jU, {
            code: JU.too_big,
            type: "bigint",
            maximum: nU.value,
            inclusive: nU.inclusive,
            message: nU.message
          }), eU.aY())
        } else "multipleOf" === nU.kind ? UU.data % nU.value !== BigInt(0) && (jU = this._getOrReturnCtx(UU, jU), HU(jU, {
          code: JU.not_multiple_of,
          multipleOf: nU.value,
          message: nU.message
        }), eU.aY()) : TU.assertNever(nU);
        return {
          status: eU.value,
          value: UU.data
        }
      }
      gte(UU, jU) {
        return this.setLimit("min", UU, !0, ZU.toString(jU))
      }
      gt(UU, jU) {
        return this.setLimit("min", UU, !1, ZU.toString(jU))
      }
      lte(UU, jU) {
        return this.setLimit("max", UU, !0, ZU.toString(jU))
      }
      lt(UU, jU) {
        return this.setLimit("max", UU, !1, ZU.toString(jU))
      }
      setLimit(UU, jU, eU, nU) {
        return new Oj({
          ...this._def,
          checks: [...this._def.checks, {
            kind: UU,
            value: jU,
            inclusive: eU,
            message: ZU.toString(nU)
          }]
        })
      }
      _addCheck(UU) {
        return new Oj({
          ...this._def,
          checks: [...this._def.checks, UU]
        })
      }
      positive(UU) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: ZU.toString(UU)
        })
      }
      negative(UU) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: ZU.toString(UU)
        })
      }
      nonpositive(UU) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: ZU.toString(UU)
        })
      }
      nonnegative(UU) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: ZU.toString(UU)
        })
      }
      multipleOf(UU, jU) {
        return this._addCheck({
          kind: "multipleOf",
          value: UU,
          message: ZU.toString(jU)
        })
      }
      get minValue() {
        let UU = null;
        for (const jU of this._def.checks) "min" === jU.kind && (null === UU || jU.value > UU) && (UU = jU.value);
        return UU
      }
      get maxValue() {
        let UU = null;
        for (const jU of this._def.checks) "max" === jU.kind && (null === UU || jU.value < UU) && (UU = jU.value);
        return UU
      }
    }
    Oj.create = UU => {
      var jU;
      return new Oj({
        checks: [],
        typeName: bj.ZodBigInt,
        coerce: null !== (jU = null === UU || void 0 === UU ? void 0 : UU.coerce) && void 0 !== jU && jU,
        ...hU(UU)
      })
    };
    class pj extends VU {
      _parse(UU) {
        this._def.coerce && (UU.data = Boolean(UU.data));
        if (this._getType(UU) !== AU.boolean) {
          const jU = this._getOrReturnCtx(UU);
          return HU(jU, {
            code: JU.invalid_type,
            expected: AU.boolean,
            received: jU.parsedType
          }), RU
        }
        return SU(UU.data)
      }
    }
    pj.create = UU => new pj({
      typeName: bj.ZodBoolean,
      coerce: (null === UU || void 0 === UU ? void 0 : UU.coerce) || !1,
      ...hU(UU)
    });
    class Kj extends VU {
      _parse(UU) {
        this._def.coerce && (UU.data = new Date(UU.data));
        if (this._getType(UU) !== AU.date) {
          const jU = this._getOrReturnCtx(UU);
          return HU(jU, {
            code: JU.invalid_type,
            expected: AU.date,
            received: jU.parsedType
          }), RU
        }
        if (isNaN(UU.data.getTime())) {
          return HU(this._getOrReturnCtx(UU), {
            code: JU.invalid_date
          }), RU
        }
        const jU = new DU;
        let eU;
        for (const nU of this._def.checks) "min" === nU.kind ? UU.data.getTime() < nU.value && (eU = this._getOrReturnCtx(UU, eU), HU(eU, {
          code: JU.too_small,
          message: nU.message,
          inclusive: !0,
          exact: !1,
          minimum: nU.value,
          type: "date"
        }), jU.aY()) : "max" === nU.kind ? UU.data.getTime() > nU.value && (eU = this._getOrReturnCtx(UU, eU), HU(eU, {
          code: JU.too_big,
          message: nU.message,
          inclusive: !0,
          exact: !1,
          maximum: nU.value,
          type: "date"
        }), jU.aY()) : TU.assertNever(nU);
        return {
          status: jU.value,
          value: new Date(UU.data.getTime())
        }
      }
      _addCheck(UU) {
        return new Kj({
          ...this._def,
          checks: [...this._def.checks, UU]
        })
      }
      min(UU, jU) {
        return this._addCheck({
          kind: "min",
          value: UU.getTime(),
          message: ZU.toString(jU)
        })
      }
      max(UU, jU) {
        return this._addCheck({
          kind: "max",
          value: UU.getTime(),
          message: ZU.toString(jU)
        })
      }
      get minDate() {
        let UU = null;
        for (const jU of this._def.checks) "min" === jU.kind && (null === UU || jU.value > UU) && (UU = jU.value);
        return null != UU ? new Date(UU) : null
      }
      get maxDate() {
        let UU = null;
        for (const jU of this._def.checks) "max" === jU.kind && (null === UU || jU.value < UU) && (UU = jU.value);
        return null != UU ? new Date(UU) : null
      }
    }
    Kj.create = UU => new Kj({
      checks: [],
      coerce: (null === UU || void 0 === UU ? void 0 : UU.coerce) || !1,
      typeName: bj.ZodDate,
      ...hU(UU)
    });
    class Tj extends VU {
      _parse(UU) {
        if (this._getType(UU) !== AU.symbol) {
          const jU = this._getOrReturnCtx(UU);
          return HU(jU, {
            code: JU.invalid_type,
            expected: AU.symbol,
            received: jU.parsedType
          }), RU
        }
        return SU(UU.data)
      }
    }
    Tj.create = UU => new Tj({
      typeName: bj.ZodSymbol,
      ...hU(UU)
    });
    class wj extends VU {
      _parse(UU) {
        if (this._getType(UU) !== AU.undefined) {
          const jU = this._getOrReturnCtx(UU);
          return HU(jU, {
            code: JU.invalid_type,
            expected: AU.undefined,
            received: jU.parsedType
          }), RU
        }
        return SU(UU.data)
      }
    }
    wj.create = UU => new wj({
      typeName: bj.ZodUndefined,
      ...hU(UU)
    });
    class qj extends VU {
      _parse(UU) {
        if (this._getType(UU) !== AU.null) {
          const jU = this._getOrReturnCtx(UU);
          return HU(jU, {
            code: JU.invalid_type,
            expected: AU.null,
            received: jU.parsedType
          }), RU
        }
        return SU(UU.data)
      }
    }
    qj.create = UU => new qj({
      typeName: bj.ZodNull,
      ...hU(UU)
    });
    class uj extends VU {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(UU) {
        return SU(UU.data)
      }
    }
    uj.create = UU => new uj({
      typeName: bj.ZodAny,
      ...hU(UU)
    });
    class Aj extends VU {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(UU) {
        return SU(UU.data)
      }
    }
    Aj.create = UU => new Aj({
      typeName: bj.ZodUnknown,
      ...hU(UU)
    });
    class lj extends VU {
      _parse(UU) {
        const jU = this._getOrReturnCtx(UU);
        return HU(jU, {
          code: JU.invalid_type,
          expected: AU.never,
          received: jU.parsedType
        }), RU
      }
    }
    lj.create = UU => new lj({
      typeName: bj.ZodNever,
      ...hU(UU)
    });
    class Jj extends VU {
      _parse(UU) {
        if (this._getType(UU) !== AU.undefined) {
          const jU = this._getOrReturnCtx(UU);
          return HU(jU, {
            code: JU.invalid_type,
            expected: AU.void,
            received: jU.parsedType
          }), RU
        }
        return SU(UU.data)
      }
    }
    Jj.create = UU => new Jj({
      typeName: bj.ZodVoid,
      ...hU(UU)
    });
    class Wj extends VU {
      _parse(UU) {
        const {
          ctx: jU,
          status: eU
        } = this._processInputParams(UU), nU = this._def;
        if (jU.parsedType !== AU.array) return HU(jU, {
          code: JU.invalid_type,
          expected: AU.array,
          received: jU.parsedType
        }), RU;
        if (null !== nU.exactLength) {
          const UU = jU.data.length > nU.exactLength.value,
            FU = jU.data.length < nU.exactLength.value;
          (UU || FU) && (HU(jU, {
            code: UU ? JU.too_big : JU.too_small,
            minimum: FU ? nU.exactLength.value : void 0,
            maximum: UU ? nU.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: nU.exactLength.message
          }), eU.aY())
        }
        if (null !== nU.minLength && jU.data.length < nU.minLength.value && (HU(jU, {
            code: JU.too_small,
            minimum: nU.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: nU.minLength.message
          }), eU.aY()), null !== nU.maxLength && jU.data.length > nU.maxLength.value && (HU(jU, {
            code: JU.too_big,
            maximum: nU.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: nU.maxLength.message
          }), eU.aY()), jU.common.async) return Promise.all([...jU.data].map(((UU, eU) => nU.type._parseAsync(new IU(jU, UU, jU.path, eU))))).then((UU => DU.mergeArray(eU, UU)));
        const FU = [...jU.data].map(((UU, eU) => nU.type._parseSync(new IU(jU, UU, jU.path, eU))));
        return DU.mergeArray(eU, FU)
      }
      get element() {
        return this._def.type
      }
      min(UU, jU) {
        return new Wj({
          ...this._def,
          minLength: {
            value: UU,
            message: ZU.toString(jU)
          }
        })
      }
      max(UU, jU) {
        return new Wj({
          ...this._def,
          maxLength: {
            value: UU,
            message: ZU.toString(jU)
          }
        })
      }
      length(UU, jU) {
        return new Wj({
          ...this._def,
          exactLength: {
            value: UU,
            message: ZU.toString(jU)
          }
        })
      }
      nonempty(UU) {
        return this.min(1, UU)
      }
    }

    function aj(UU) {
      if (UU instanceof zj) {
        const jU = {};
        for (const eU in UU.shape) {
          const nU = UU.shape[eU];
          jU[eU] = Gj.create(aj(nU))
        }
        return new zj({
          ...UU._def,
          shape: () => jU
        })
      }
      return UU instanceof Wj ? new Wj({
        ...UU._def,
        type: aj(UU.element)
      }) : UU instanceof Gj ? Gj.create(aj(UU.unwrap())) : UU instanceof hj ? hj.create(aj(UU.unwrap())) : UU instanceof Lj ? Lj.create(UU.items.map((UU => aj(UU)))) : UU
    }
    Wj.create = (UU, jU) => new Wj({
      type: UU,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: bj.ZodArray,
      ...hU(jU)
    });
    class zj extends VU {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const UU = this._def.shape(),
          jU = TU.objectKeys(UU);
        return this._cached = {
          shape: UU,
          keys: jU
        }
      }
      _parse(UU) {
        if (this._getType(UU) !== AU.object) {
          const jU = this._getOrReturnCtx(UU);
          return HU(jU, {
            code: JU.invalid_type,
            expected: AU.object,
            received: jU.parsedType
          }), RU
        }
        const {
          status: jU,
          ctx: eU
        } = this._processInputParams(UU), {
          shape: nU,
          keys: FU
        } = this._getCached(), OU = [];
        if (!(this._def.catchall instanceof lj && "strip" === this._def.unknownKeys))
          for (const KU in eU.data) FU.includes(KU) || OU.push(KU);
        const pU = [];
        for (const KU of FU) {
          const UU = nU[KU],
            jU = eU.data[KU];
          pU.push({
            key: {
              status: "valid",
              value: KU
            },
            value: UU._parse(new IU(eU, jU, eU.path, KU)),
            alwaysSet: KU in eU.data
          })
        }
        if (this._def.catchall instanceof lj) {
          const UU = this._def.unknownKeys;
          if ("passthrough" === UU)
            for (const jU of OU) pU.push({
              key: {
                status: "valid",
                value: jU
              },
              value: {
                status: "valid",
                value: eU.data[jU]
              }
            });
          else if ("strict" === UU) OU.length > 0 && (HU(eU, {
            code: JU.unrecognized_keys,
            keys: OU
          }), jU.aY());
          else if ("strip" !== UU) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const UU = this._def.catchall;
          for (const jU of OU) {
            const nU = eU.data[jU];
            pU.push({
              key: {
                status: "valid",
                value: jU
              },
              value: UU._parse(new IU(eU, nU, eU.path, jU)),
              alwaysSet: jU in eU.data
            })
          }
        }
        return eU.common.async ? Promise.resolve().then((async () => {
          const UU = [];
          for (const jU of pU) {
            const eU = await jU.key,
              nU = await jU.value;
            UU.push({
              key: eU,
              value: nU,
              alwaysSet: jU.alwaysSet
            })
          }
          return UU
        })).then((UU => DU.mergeObjectSync(jU, UU))) : DU.mergeObjectSync(jU, pU)
      }
      get shape() {
        return this._def.shape()
      }
      strict(UU) {
        return ZU.errToObj, new zj({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== UU ? {
            errorMap: (jU, eU) => {
              var nU, FU, OU, pU;
              const KU = null !== (OU = null === (FU = (nU = this._def).errorMap) || void 0 === FU ? void 0 : FU.call(nU, jU, eU).message) && void 0 !== OU ? OU : eU.defaultError;
              return "unrecognized_keys" === jU.code ? {
                message: null !== (pU = ZU.errToObj(UU).message) && void 0 !== pU ? pU : KU
              } : {
                message: KU
              }
            }
          } : {}
        })
      }
      strip() {
        return new zj({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new zj({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(UU) {
        return new zj({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...UU
          })
        })
      }
      merge(UU) {
        return new zj({
          unknownKeys: UU._def.unknownKeys,
          catchall: UU._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...UU._def.shape()
          }),
          typeName: bj.ZodObject
        })
      }
      setKey(UU, jU) {
        return this.augment({
          [UU]: jU
        })
      }
      catchall(UU) {
        return new zj({
          ...this._def,
          catchall: UU
        })
      }
      Jl(UU) {
        const jU = {};
        return TU.objectKeys(UU).forEach((eU => {
          UU[eU] && this.shape[eU] && (jU[eU] = this.shape[eU])
        })), new zj({
          ...this._def,
          shape: () => jU
        })
      }
      omit(UU) {
        const jU = {};
        return TU.objectKeys(this.shape).forEach((eU => {
          UU[eU] || (jU[eU] = this.shape[eU])
        })), new zj({
          ...this._def,
          shape: () => jU
        })
      }
      deepPartial() {
        return aj(this)
      }
      partial(UU) {
        const jU = {};
        return TU.objectKeys(this.shape).forEach((eU => {
          const nU = this.shape[eU];
          UU && !UU[eU] ? jU[eU] = nU : jU[eU] = nU.optional()
        })), new zj({
          ...this._def,
          shape: () => jU
        })
      }
      required(UU) {
        const jU = {};
        return TU.objectKeys(this.shape).forEach((eU => {
          if (UU && !UU[eU]) jU[eU] = this.shape[eU];
          else {
            let UU = this.shape[eU];
            for (; UU instanceof Gj;) UU = UU._def.innerType;
            jU[eU] = UU
          }
        })), new zj({
          ...this._def,
          shape: () => jU
        })
      }
      keyof() {
        return Bj(TU.objectKeys(this.shape))
      }
    }
    zj.create = (UU, jU) => new zj({
      shape: () => UU,
      unknownKeys: "strip",
      catchall: lj.create(),
      typeName: bj.ZodObject,
      ...hU(jU)
    }), zj.strictCreate = (UU, jU) => new zj({
      shape: () => UU,
      unknownKeys: "strict",
      catchall: lj.create(),
      typeName: bj.ZodObject,
      ...hU(jU)
    }), zj.lazycreate = (UU, jU) => new zj({
      shape: UU,
      unknownKeys: "strip",
      catchall: lj.create(),
      typeName: bj.ZodObject,
      ...hU(jU)
    });
    class fj extends VU {
      _parse(UU) {
        const {
          ctx: jU
        } = this._processInputParams(UU), eU = this._def.options;
        if (jU.common.async) return Promise.all(eU.map((async UU => {
          const eU = {
            ...jU,
            common: {
              ...jU.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await UU._parseAsync({
              data: jU.data,
              path: jU.path,
              parent: eU
            }),
            ctx: eU
          }
        }))).then((function(UU) {
          for (const jU of UU)
            if ("valid" === jU.result.status) return jU.result;
          for (const nU of UU)
            if ("aY" === nU.result.status) return jU.common.issues.push(...nU.ctx.common.issues), nU.result;
          const eU = UU.map((UU => new WU(UU.ctx.common.issues)));
          return HU(jU, {
            code: JU.invalid_union,
            unionErrors: eU
          }), RU
        }));
        {
          let UU;
          const nU = [];
          for (const OU of eU) {
            const eU = {
                ...jU,
                common: {
                  ...jU.common,
                  issues: []
                },
                parent: null
              },
              FU = OU._parseSync({
                data: jU.data,
                path: jU.path,
                parent: eU
              });
            if ("valid" === FU.status) return FU;
            "aY" !== FU.status || UU || (UU = {
              result: FU,
              ctx: eU
            }), eU.common.issues.length && nU.push(eU.common.issues)
          }
          if (UU) return jU.common.issues.push(...UU.ctx.common.issues), UU.result;
          const FU = nU.map((UU => new WU(UU)));
          return HU(jU, {
            code: JU.invalid_union,
            unionErrors: FU
          }), RU
        }
      }
      get options() {
        return this._def.options
      }
    }
    fj.create = (UU, jU) => new fj({
      options: UU,
      typeName: bj.ZodUnion,
      ...hU(jU)
    });
    const tj = UU => UU instanceof oj ? tj(UU.schema) : UU instanceof Ij ? tj(UU.innerType()) : UU instanceof Ej ? [UU.value] : UU instanceof Zj ? UU.options : UU instanceof rj ? TU.objectValues(UU.enum) : UU instanceof Vj ? tj(UU._def.innerType) : UU instanceof wj ? [void 0] : UU instanceof qj ? [null] : UU instanceof Gj ? [void 0, ...tj(UU.unwrap())] : UU instanceof hj ? [null, ...tj(UU.unwrap())] : UU instanceof Qj || UU instanceof mj ? tj(UU.unwrap()) : UU instanceof yj ? tj(UU._def.innerType) : [];
    class Hj extends VU {
      _parse(UU) {
        const {
          ctx: jU
        } = this._processInputParams(UU);
        if (jU.parsedType !== AU.object) return HU(jU, {
          code: JU.invalid_type,
          expected: AU.object,
          received: jU.parsedType
        }), RU;
        const eU = this.discriminator,
          nU = jU.data[eU],
          FU = this.optionsMap.get(nU);
        return FU ? jU.common.async ? FU._parseAsync({
          data: jU.data,
          path: jU.path,
          parent: jU
        }) : FU._parseSync({
          data: jU.data,
          path: jU.path,
          parent: jU
        }) : (HU(jU, {
          code: JU.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [eU]
        }), RU)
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
      static create(UU, jU, eU) {
        const nU = new Map;
        for (const FU of jU) {
          const jU = tj(FU.shape[UU]);
          if (!jU.length) throw new Error(`A discriminator value for key \`${UU}\` could not be extracted from all schema options`);
          for (const eU of jU) {
            if (nU.has(eU)) throw new Error(`Discriminator property ${String(UU)} has duplicate value ${String(eU)}`);
            nU.set(eU, FU)
          }
        }
        return new Hj({
          typeName: bj.ZodDiscriminatedUnion,
          discriminator: UU,
          options: jU,
          optionsMap: nU,
          ...hU(eU)
        })
      }
    }

    function Dj(UU, jU) {
      const eU = lU(UU),
        nU = lU(jU);
      if (UU === jU) return {
        valid: !0,
        data: UU
      };
      if (eU === AU.object && nU === AU.object) {
        const eU = TU.objectKeys(jU),
          nU = TU.objectKeys(UU).filter((UU => -1 !== eU.indexOf(UU))),
          FU = {
            ...UU,
            ...jU
          };
        for (const OU of nU) {
          const eU = Dj(UU[OU], jU[OU]);
          if (!eU.valid) return {
            valid: !1
          };
          FU[OU] = eU.data
        }
        return {
          valid: !0,
          data: FU
        }
      }
      if (eU === AU.array && nU === AU.array) {
        if (UU.length !== jU.length) return {
          valid: !1
        };
        const eU = [];
        for (let nU = 0; nU < UU.length; nU++) {
          const FU = Dj(UU[nU], jU[nU]);
          if (!FU.valid) return {
            valid: !1
          };
          eU.push(FU.data)
        }
        return {
          valid: !0,
          data: eU
        }
      }
      return eU === AU.date && nU === AU.date && +UU === +jU ? {
        valid: !0,
        data: UU
      } : {
        valid: !1
      }
    }
    class Rj extends VU {
      _parse(UU) {
        const {
          status: jU,
          ctx: eU
        } = this._processInputParams(UU), nU = (UU, nU) => {
          if (cU(UU) || cU(nU)) return RU;
          const FU = Dj(UU.value, nU.value);
          return FU.valid ? ((NU(UU) || NU(nU)) && jU.aY(), {
            status: jU.value,
            value: FU.data
          }) : (HU(eU, {
            code: JU.invalid_intersection_types
          }), RU)
        };
        return eU.common.async ? Promise.all([this._def.left._parseAsync({
          data: eU.data,
          path: eU.path,
          parent: eU
        }), this._def.right._parseAsync({
          data: eU.data,
          path: eU.path,
          parent: eU
        })]).then((UU => {
          let [jU, eU] = UU;
          return nU(jU, eU)
        })) : nU(this._def.left._parseSync({
          data: eU.data,
          path: eU.path,
          parent: eU
        }), this._def.right._parseSync({
          data: eU.data,
          path: eU.path,
          parent: eU
        }))
      }
    }
    Rj.create = (UU, jU, eU) => new Rj({
      left: UU,
      right: jU,
      typeName: bj.ZodIntersection,
      ...hU(eU)
    });
    class Lj extends VU {
      _parse(UU) {
        const {
          status: jU,
          ctx: eU
        } = this._processInputParams(UU);
        if (eU.parsedType !== AU.array) return HU(eU, {
          code: JU.invalid_type,
          expected: AU.array,
          received: eU.parsedType
        }), RU;
        if (eU.data.length < this._def.items.length) return HU(eU, {
          code: JU.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), RU;
        !this._def.rest && eU.data.length > this._def.items.length && (HU(eU, {
          code: JU.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), jU.aY());
        const nU = [...eU.data].map(((UU, jU) => {
          const nU = this._def.items[jU] || this._def.rest;
          return nU ? nU._parse(new IU(eU, UU, eU.path, jU)) : null
        })).filter((UU => !!UU));
        return eU.common.async ? Promise.all(nU).then((UU => DU.mergeArray(jU, UU))) : DU.mergeArray(jU, nU)
      }
      get items() {
        return this._def.items
      }
      rest(UU) {
        return new Lj({
          ...this._def,
          rest: UU
        })
      }
    }
    Lj.create = (UU, jU) => {
      if (!Array.isArray(UU)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new Lj({
        items: UU,
        typeName: bj.ZodTuple,
        rest: null,
        ...hU(jU)
      })
    };
    class Sj extends VU {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(UU) {
        const {
          status: jU,
          ctx: eU
        } = this._processInputParams(UU);
        if (eU.parsedType !== AU.object) return HU(eU, {
          code: JU.invalid_type,
          expected: AU.object,
          received: eU.parsedType
        }), RU;
        const nU = [],
          FU = this._def.keyType,
          OU = this._def.valueType;
        for (const pU in eU.data) nU.push({
          key: FU._parse(new IU(eU, pU, eU.path, pU)),
          value: OU._parse(new IU(eU, eU.data[pU], eU.path, pU)),
          alwaysSet: pU in eU.data
        });
        return eU.common.async ? DU.mergeObjectAsync(jU, nU) : DU.mergeObjectSync(jU, nU)
      }
      get element() {
        return this._def.valueType
      }
      static create(UU, jU, eU) {
        return new Sj(jU instanceof VU ? {
          keyType: UU,
          valueType: jU,
          typeName: bj.ZodRecord,
          ...hU(eU)
        } : {
          keyType: ej.create(),
          valueType: UU,
          typeName: bj.ZodRecord,
          ...hU(jU)
        })
      }
    }
    class cj extends VU {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(UU) {
        const {
          status: jU,
          ctx: eU
        } = this._processInputParams(UU);
        if (eU.parsedType !== AU.map) return HU(eU, {
          code: JU.invalid_type,
          expected: AU.map,
          received: eU.parsedType
        }), RU;
        const nU = this._def.keyType,
          FU = this._def.valueType,
          OU = [...eU.data.entries()].map(((UU, jU) => {
            let [OU, pU] = UU;
            return {
              key: nU._parse(new IU(eU, OU, eU.path, [jU, "key"])),
              value: FU._parse(new IU(eU, pU, eU.path, [jU, "value"]))
            }
          }));
        if (eU.common.async) {
          const UU = new Map;
          return Promise.resolve().then((async () => {
            for (const eU of OU) {
              const nU = await eU.key,
                FU = await eU.value;
              if ("aborted" === nU.status || "aborted" === FU.status) return RU;
              "aY" !== nU.status && "aY" !== FU.status || jU.aY(), UU.set(nU.value, FU.value)
            }
            return {
              status: jU.value,
              value: UU
            }
          }))
        } {
          const UU = new Map;
          for (const eU of OU) {
            const nU = eU.key,
              FU = eU.value;
            if ("aborted" === nU.status || "aborted" === FU.status) return RU;
            "aY" !== nU.status && "aY" !== FU.status || jU.aY(), UU.set(nU.value, FU.value)
          }
          return {
            status: jU.value,
            value: UU
          }
        }
      }
    }
    cj.create = (UU, jU, eU) => new cj({
      valueType: jU,
      keyType: UU,
      typeName: bj.ZodMap,
      ...hU(eU)
    });
    class Nj extends VU {
      _parse(UU) {
        const {
          status: jU,
          ctx: eU
        } = this._processInputParams(UU);
        if (eU.parsedType !== AU.set) return HU(eU, {
          code: JU.invalid_type,
          expected: AU.set,
          received: eU.parsedType
        }), RU;
        const nU = this._def;
        null !== nU.minSize && eU.data.size < nU.minSize.value && (HU(eU, {
          code: JU.too_small,
          minimum: nU.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: nU.minSize.message
        }), jU.aY()), null !== nU.maxSize && eU.data.size > nU.maxSize.value && (HU(eU, {
          code: JU.too_big,
          maximum: nU.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: nU.maxSize.message
        }), jU.aY());
        const FU = this._def.valueType;

        function OU(UU) {
          const eU = new Set;
          for (const nU of UU) {
            if ("aborted" === nU.status) return RU;
            "aY" === nU.status && jU.aY(), eU.add(nU.value)
          }
          return {
            status: jU.value,
            value: eU
          }
        }
        const pU = [...eU.data.values()].map(((UU, jU) => FU._parse(new IU(eU, UU, eU.path, jU))));
        return eU.common.async ? Promise.all(pU).then((UU => OU(UU))) : OU(pU)
      }
      min(UU, jU) {
        return new Nj({
          ...this._def,
          minSize: {
            value: UU,
            message: ZU.toString(jU)
          }
        })
      }
      max(UU, jU) {
        return new Nj({
          ...this._def,
          maxSize: {
            value: UU,
            message: ZU.toString(jU)
          }
        })
      }
      size(UU, jU) {
        return this.min(UU, jU).max(UU, jU)
      }
      nonempty(UU) {
        return this.min(1, UU)
      }
    }
    Nj.create = (UU, jU) => new Nj({
      valueType: UU,
      minSize: null,
      maxSize: null,
      typeName: bj.ZodSet,
      ...hU(jU)
    });
    class Xj extends VU {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(UU) {
        const {
          ctx: jU
        } = this._processInputParams(UU);
        if (jU.parsedType !== AU.function) return HU(jU, {
          code: JU.invalid_type,
          expected: AU.function,
          received: jU.parsedType
        }), RU;

        function eU(UU, eU) {
          return tU({
            data: UU,
            path: jU.path,
            errorMaps: [jU.common.contextualErrorMap, jU.schemaErrorMap, fU(), aU].filter((UU => !!UU)),
            issueData: {
              code: JU.invalid_arguments,
              argumentsError: eU
            }
          })
        }

        function nU(UU, eU) {
          return tU({
            data: UU,
            path: jU.path,
            errorMaps: [jU.common.contextualErrorMap, jU.schemaErrorMap, fU(), aU].filter((UU => !!UU)),
            issueData: {
              code: JU.invalid_return_type,
              returnTypeError: eU
            }
          })
        }
        const FU = {
            errorMap: jU.common.contextualErrorMap
          },
          OU = jU.data;
        if (this._def.returns instanceof Yj) {
          const UU = this;
          return SU((async function() {
            for (var jU = arguments.length, pU = new Array(jU), KU = 0; KU < jU; KU++) pU[KU] = arguments[KU];
            const TU = new WU([]),
              wU = await UU._def.args.parseAsync(pU, FU).catch((UU => {
                throw TU.addIssue(eU(pU, UU)), TU
              })),
              qU = await Reflect.apply(OU, this, wU);
            return await UU._def.returns._def.type.parseAsync(qU, FU).catch((UU => {
              throw TU.addIssue(nU(qU, UU)), TU
            }))
          }))
        } {
          const UU = this;
          return SU((function() {
            for (var jU = arguments.length, pU = new Array(jU), KU = 0; KU < jU; KU++) pU[KU] = arguments[KU];
            const TU = UU._def.args.safeParse(pU, FU);
            if (!TU.success) throw new WU([eU(pU, TU.error)]);
            const wU = Reflect.apply(OU, this, TU.data),
              qU = UU._def.returns.safeParse(wU, FU);
            if (!qU.success) throw new WU([nU(wU, qU.error)]);
            return qU.data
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
        for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
        return new Xj({
          ...this._def,
          args: Lj.create(jU).rest(Aj.create())
        })
      }
      returns(UU) {
        return new Xj({
          ...this._def,
          returns: UU
        })
      }
      implement(UU) {
        return this.parse(UU)
      }
      strictImplement(UU) {
        return this.parse(UU)
      }
      static create(UU, jU, eU) {
        return new Xj({
          args: UU || Lj.create([]).rest(Aj.create()),
          returns: jU || Aj.create(),
          typeName: bj.ZodFunction,
          ...hU(eU)
        })
      }
    }
    class oj extends VU {
      get schema() {
        return this._def.getter()
      }
      _parse(UU) {
        const {
          ctx: jU
        } = this._processInputParams(UU);
        return this._def.getter()._parse({
          data: jU.data,
          path: jU.path,
          parent: jU
        })
      }
    }
    oj.create = (UU, jU) => new oj({
      getter: UU,
      typeName: bj.ZodLazy,
      ...hU(jU)
    });
    class Ej extends VU {
      _parse(UU) {
        if (UU.data !== this._def.value) {
          const jU = this._getOrReturnCtx(UU);
          return HU(jU, {
            received: jU.data,
            code: JU.invalid_literal,
            expected: this._def.value
          }), RU
        }
        return {
          status: "valid",
          value: UU.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function Bj(UU, jU) {
      return new Zj({
        values: UU,
        typeName: bj.ZodEnum,
        ...hU(jU)
      })
    }
    Ej.create = (UU, jU) => new Ej({
      value: UU,
      typeName: bj.ZodLiteral,
      ...hU(jU)
    });
    class Zj extends VU {
      constructor() {
        super(...arguments), rU.set(this, void 0)
      }
      _parse(UU) {
        if ("string" !== typeof UU.data) {
          const jU = this._getOrReturnCtx(UU),
            eU = this._def.values;
          return HU(jU, {
            expected: TU.joinValues(eU),
            received: jU.parsedType,
            code: JU.invalid_type
          }), RU
        }
        if (EU(this, rU) || BU(this, rU, new Set(this._def.values)), !EU(this, rU).has(UU.data)) {
          const jU = this._getOrReturnCtx(UU),
            eU = this._def.values;
          return HU(jU, {
            received: jU.data,
            code: JU.invalid_enum_value,
            options: eU
          }), RU
        }
        return SU(UU.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const UU = {};
        for (const jU of this._def.values) UU[jU] = jU;
        return UU
      }
      get Values() {
        const UU = {};
        for (const jU of this._def.values) UU[jU] = jU;
        return UU
      }
      get Enum() {
        const UU = {};
        for (const jU of this._def.values) UU[jU] = jU;
        return UU
      }
      extract(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return Zj.create(UU, {
          ...this._def,
          ...jU
        })
      }
      exclude(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return Zj.create(this.options.filter((jU => !UU.includes(jU))), {
          ...this._def,
          ...jU
        })
      }
    }
    rU = new WeakMap, Zj.create = Bj;
    class rj extends VU {
      constructor() {
        super(...arguments), YU.set(this, void 0)
      }
      _parse(UU) {
        const jU = TU.getValidEnumValues(this._def.values),
          eU = this._getOrReturnCtx(UU);
        if (eU.parsedType !== AU.string && eU.parsedType !== AU.number) {
          const UU = TU.objectValues(jU);
          return HU(eU, {
            expected: TU.joinValues(UU),
            received: eU.parsedType,
            code: JU.invalid_type
          }), RU
        }
        if (EU(this, YU) || BU(this, YU, new Set(TU.getValidEnumValues(this._def.values))), !EU(this, YU).has(UU.data)) {
          const UU = TU.objectValues(jU);
          return HU(eU, {
            received: eU.data,
            code: JU.invalid_enum_value,
            options: UU
          }), RU
        }
        return SU(UU.data)
      }
      get enum() {
        return this._def.values
      }
    }
    YU = new WeakMap, rj.create = (UU, jU) => new rj({
      values: UU,
      typeName: bj.ZodNativeEnum,
      ...hU(jU)
    });
    class Yj extends VU {
      unwrap() {
        return this._def.type
      }
      _parse(UU) {
        const {
          ctx: jU
        } = this._processInputParams(UU);
        if (jU.parsedType !== AU.promise && !1 === jU.common.async) return HU(jU, {
          code: JU.invalid_type,
          expected: AU.promise,
          received: jU.parsedType
        }), RU;
        const eU = jU.parsedType === AU.promise ? jU.data : Promise.resolve(jU.data);
        return SU(eU.then((UU => this._def.type.parseAsync(UU, {
          path: jU.path,
          errorMap: jU.common.contextualErrorMap
        }))))
      }
    }
    Yj.create = (UU, jU) => new Yj({
      type: UU,
      typeName: bj.ZodPromise,
      ...hU(jU)
    });
    class Ij extends VU {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === bj.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(UU) {
        const {
          status: jU,
          ctx: eU
        } = this._processInputParams(UU), nU = this._def.effect || null, FU = {
          addIssue: UU => {
            HU(eU, UU), UU.fatal ? jU.abort() : jU.aY()
          },
          get path() {
            return eU.path
          }
        };
        if (FU.addIssue = FU.addIssue.bind(FU), "preprocess" === nU.type) {
          const UU = nU.transform(eU.data, FU);
          if (eU.common.async) return Promise.resolve(UU).then((async UU => {
            if ("aborted" === jU.value) return RU;
            const nU = await this._def.schema._parseAsync({
              data: UU,
              path: eU.path,
              parent: eU
            });
            return "aborted" === nU.status ? RU : "aY" === nU.status || "aY" === jU.value ? LU(nU.value) : nU
          }));
          {
            if ("aborted" === jU.value) return RU;
            const nU = this._def.schema._parseSync({
              data: UU,
              path: eU.path,
              parent: eU
            });
            return "aborted" === nU.status ? RU : "aY" === nU.status || "aY" === jU.value ? LU(nU.value) : nU
          }
        }
        if ("refinement" === nU.type) {
          const UU = UU => {
            const jU = nU.refinement(UU, FU);
            if (eU.common.async) return Promise.resolve(jU);
            if (jU instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return UU
          };
          if (!1 === eU.common.async) {
            const nU = this._def.schema._parseSync({
              data: eU.data,
              path: eU.path,
              parent: eU
            });
            return "aborted" === nU.status ? RU : ("aY" === nU.status && jU.aY(), UU(nU.value), {
              status: jU.value,
              value: nU.value
            })
          }
          return this._def.schema._parseAsync({
            data: eU.data,
            path: eU.path,
            parent: eU
          }).then((eU => "aborted" === eU.status ? RU : ("aY" === eU.status && jU.aY(), UU(eU.value).then((() => ({
            status: jU.value,
            value: eU.value
          }))))))
        }
        if ("transform" === nU.type) {
          if (!1 === eU.common.async) {
            const UU = this._def.schema._parseSync({
              data: eU.data,
              path: eU.path,
              parent: eU
            });
            if (!XU(UU)) return UU;
            const OU = nU.transform(UU.value, FU);
            if (OU instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: jU.value,
              value: OU
            }
          }
          return this._def.schema._parseAsync({
            data: eU.data,
            path: eU.path,
            parent: eU
          }).then((UU => XU(UU) ? Promise.resolve(nU.transform(UU.value, FU)).then((UU => ({
            status: jU.value,
            value: UU
          }))) : UU))
        }
        TU.assertNever(nU)
      }
    }
    Ij.create = (UU, jU, eU) => new Ij({
      schema: UU,
      typeName: bj.ZodEffects,
      effect: jU,
      ...hU(eU)
    }), Ij.createWithPreprocess = (UU, jU, eU) => new Ij({
      schema: jU,
      effect: {
        type: "preprocess",
        transform: UU
      },
      typeName: bj.ZodEffects,
      ...hU(eU)
    });
    class Gj extends VU {
      _parse(UU) {
        return this._getType(UU) === AU.undefined ? SU(void 0) : this._def.innerType._parse(UU)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    Gj.create = (UU, jU) => new Gj({
      innerType: UU,
      typeName: bj.ZodOptional,
      ...hU(jU)
    });
    class hj extends VU {
      _parse(UU) {
        return this._getType(UU) === AU.null ? SU(null) : this._def.innerType._parse(UU)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    hj.create = (UU, jU) => new hj({
      innerType: UU,
      typeName: bj.ZodNullable,
      ...hU(jU)
    });
    class Vj extends VU {
      _parse(UU) {
        const {
          ctx: jU
        } = this._processInputParams(UU);
        let eU = jU.data;
        return jU.parsedType === AU.undefined && (eU = this._def.defaultValue()), this._def.innerType._parse({
          data: eU,
          path: jU.path,
          parent: jU
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    Vj.create = (UU, jU) => new Vj({
      innerType: UU,
      typeName: bj.ZodDefault,
      defaultValue: "function" === typeof jU.default ? jU.default : () => jU.default,
      ...hU(jU)
    });
    class yj extends VU {
      _parse(UU) {
        const {
          ctx: jU
        } = this._processInputParams(UU), eU = {
          ...jU,
          common: {
            ...jU.common,
            issues: []
          }
        }, nU = this._def.innerType._parse({
          data: eU.data,
          path: eU.path,
          parent: {
            ...eU
          }
        });
        return oU(nU) ? nU.then((UU => ({
          status: "valid",
          value: "valid" === UU.status ? UU.value : this._def.catchValue({
            get error() {
              return new WU(eU.common.issues)
            },
            input: eU.data
          })
        }))) : {
          status: "valid",
          value: "valid" === nU.status ? nU.value : this._def.catchValue({
            get error() {
              return new WU(eU.common.issues)
            },
            input: eU.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    yj.create = (UU, jU) => new yj({
      innerType: UU,
      typeName: bj.ZodCatch,
      catchValue: "function" === typeof jU.catch ? jU.catch : () => jU.catch,
      ...hU(jU)
    });
    class ij extends VU {
      _parse(UU) {
        if (this._getType(UU) !== AU.nan) {
          const jU = this._getOrReturnCtx(UU);
          return HU(jU, {
            code: JU.invalid_type,
            expected: AU.nan,
            received: jU.parsedType
          }), RU
        }
        return {
          status: "valid",
          value: UU.data
        }
      }
    }
    ij.create = UU => new ij({
      typeName: bj.ZodNaN,
      ...hU(UU)
    });
    const gj = Symbol("zod_brand");
    class Qj extends VU {
      _parse(UU) {
        const {
          ctx: jU
        } = this._processInputParams(UU), eU = jU.data;
        return this._def.type._parse({
          data: eU,
          path: jU.path,
          parent: jU
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class Cj extends VU {
      _parse(UU) {
        const {
          status: jU,
          ctx: eU
        } = this._processInputParams(UU);
        if (eU.common.async) {
          return (async () => {
            const UU = await this._def.in._parseAsync({
              data: eU.data,
              path: eU.path,
              parent: eU
            });
            return "aborted" === UU.status ? RU : "aY" === UU.status ? (jU.aY(), LU(UU.value)) : this._def.out._parseAsync({
              data: UU.value,
              path: eU.path,
              parent: eU
            })
          })()
        } {
          const UU = this._def.in._parseSync({
            data: eU.data,
            path: eU.path,
            parent: eU
          });
          return "aborted" === UU.status ? RU : "aY" === UU.status ? (jU.aY(), {
            status: "aY",
            value: UU.value
          }) : this._def.out._parseSync({
            data: UU.value,
            path: eU.path,
            parent: eU
          })
        }
      }
      static create(UU, jU) {
        return new Cj({
          in: UU,
          out: jU,
          typeName: bj.ZodPipeline
        })
      }
    }
    class mj extends VU {
      _parse(UU) {
        const jU = this._def.innerType._parse(UU),
          eU = UU => (XU(UU) && (UU.value = Object.freeze(UU.value)), UU);
        return oU(jU) ? jU.then((UU => eU(UU))) : eU(jU)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function kj(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        eU = arguments.length > 2 ? arguments[2] : void 0;
      return UU ? uj.create().superRefine(((nU, FU) => {
        var OU, pU;
        if (!UU(nU)) {
          const UU = "function" === typeof jU ? jU(nU) : "string" === typeof jU ? {
              message: jU
            } : jU,
            KU = null === (pU = null !== (OU = UU.fatal) && void 0 !== OU ? OU : eU) || void 0 === pU || pU,
            TU = "string" === typeof UU ? {
              message: UU
            } : UU;
          FU.addIssue({
            code: "custom",
            ...TU,
            fatal: KU
          })
        }
      })) : uj.create()
    }
    mj.create = (UU, jU) => new mj({
      innerType: UU,
      typeName: bj.ZodReadonly,
      ...hU(jU)
    });
    const sj = {
      object: zj.lazycreate
    };
    var bj;
    ! function(UU) {
      UU.ZodString = "ZodString", UU.ZodNumber = "ZodNumber", UU.ZodNaN = "ZodNaN", UU.ZodBigInt = "ZodBigInt", UU.ZodBoolean = "ZodBoolean", UU.ZodDate = "ZodDate", UU.ZodSymbol = "ZodSymbol", UU.ZodUndefined = "ZodUndefined", UU.ZodNull = "ZodNull", UU.ZodAny = "ZodAny", UU.ZodUnknown = "ZodUnknown", UU.ZodNever = "ZodNever", UU.ZodVoid = "ZodVoid", UU.ZodArray = "ZodArray", UU.ZodObject = "ZodObject", UU.ZodUnion = "ZodUnion", UU.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", UU.ZodIntersection = "ZodIntersection", UU.ZodTuple = "ZodTuple", UU.ZodRecord = "ZodRecord", UU.ZodMap = "ZodMap", UU.ZodSet = "ZodSet", UU.ZodFunction = "ZodFunction", UU.ZodLazy = "ZodLazy", UU.ZodLiteral = "ZodLiteral", UU.ZodEnum = "ZodEnum", UU.ZodEffects = "ZodEffects", UU.ZodNativeEnum = "ZodNativeEnum", UU.ZodOptional = "ZodOptional", UU.ZodNullable = "ZodNullable", UU.ZodDefault = "ZodDefault", UU.ZodCatch = "ZodCatch", UU.ZodPromise = "ZodPromise", UU.ZodBranded = "ZodBranded", UU.ZodPipeline = "ZodPipeline", UU.ZodReadonly = "ZodReadonly"
    }(bj || (bj = {}));
    const Mj = ej.create,
      xj = Fj.create,
      vj = ij.create,
      Pj = Oj.create,
      dj = pj.create,
      Ue = Kj.create,
      je = Tj.create,
      ee = wj.create,
      ne = qj.create,
      Fe = uj.create,
      Oe = Aj.create,
      pe = lj.create,
      Ke = Jj.create,
      Te = Wj.create,
      we = zj.create,
      qe = zj.strictCreate,
      ue = fj.create,
      Ae = Hj.create,
      le = Rj.create,
      Je = Lj.create,
      We = Sj.create,
      ae = cj.create,
      ze = Nj.create,
      fe = Xj.create,
      te = oj.create,
      He = Ej.create,
      De = Zj.create,
      Re = rj.create,
      Le = Yj.create,
      Se = Ij.create,
      ce = Gj.create,
      Ne = hj.create,
      Xe = Ij.createWithPreprocess,
      oe = Cj.create,
      Ee = {
        string: UU => ej.create({
          ...UU,
          coerce: !0
        }),
        number: UU => Fj.create({
          ...UU,
          coerce: !0
        }),
        boolean: UU => pj.create({
          ...UU,
          coerce: !0
        }),
        bigint: UU => Oj.create({
          ...UU,
          coerce: !0
        }),
        date: UU => Kj.create({
          ...UU,
          coerce: !0
        })
      },
      Be = RU;
    var Ze, re = Object.freeze({
        __proto__: null,
        defaultErrorMap: aU,
        setErrorMap: function(UU) {
          zU = UU
        },
        getErrorMap: fU,
        makeIssue: tU,
        EMPTY_PATH: [],
        addIssueToContext: HU,
        ParseStatus: DU,
        INVALID: RU,
        DIRTY: LU,
        OK: SU,
        isAborted: cU,
        isDirty: NU,
        isValid: XU,
        isAsync: oU,
        get util() {
          return TU
        },
        get objectUtil() {
          return wU
        },
        ZodParsedType: AU,
        getParsedType: lU,
        ZodType: VU,
        datetimeRegex: Uj,
        ZodString: ej,
        ZodNumber: Fj,
        ZodBigInt: Oj,
        ZodBoolean: pj,
        ZodDate: Kj,
        ZodSymbol: Tj,
        ZodUndefined: wj,
        ZodNull: qj,
        ZodAny: uj,
        ZodUnknown: Aj,
        ZodNever: lj,
        ZodVoid: Jj,
        ZodArray: Wj,
        ZodObject: zj,
        ZodUnion: fj,
        ZodDiscriminatedUnion: Hj,
        ZodIntersection: Rj,
        ZodTuple: Lj,
        ZodRecord: Sj,
        ZodMap: cj,
        ZodSet: Nj,
        ZodFunction: Xj,
        ZodLazy: oj,
        ZodLiteral: Ej,
        ZodEnum: Zj,
        ZodNativeEnum: rj,
        ZodPromise: Yj,
        ZodEffects: Ij,
        ZodTransformer: Ij,
        ZodOptional: Gj,
        ZodNullable: hj,
        ZodDefault: Vj,
        ZodCatch: yj,
        ZodNaN: ij,
        BRAND: gj,
        ZodBranded: Qj,
        ZodPipeline: Cj,
        ZodReadonly: mj,
        custom: kj,
        Schema: VU,
        ZodSchema: VU,
        late: sj,
        get ZodFirstPartyTypeKind() {
          return bj
        },
        coerce: Ee,
        any: Fe,
        array: Te,
        bigint: Pj,
        boolean: dj,
        date: Ue,
        discriminatedUnion: Ae,
        effect: Se,
        enum: De,
        function: fe,
        instanceof: function(UU) {
          return kj((jU => jU instanceof UU), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${UU.name}`
          })
        },
        intersection: le,
        lazy: te,
        literal: He,
        map: ae,
        nan: vj,
        nativeEnum: Re,
        never: pe,
        null: ne,
        nullable: Ne,
        number: xj,
        object: we,
        oboolean: () => dj().optional(),
        onumber: () => xj().optional(),
        optional: ce,
        ostring: () => Mj().optional(),
        pipeline: oe,
        preprocess: Xe,
        promise: Le,
        record: We,
        set: ze,
        strictObject: qe,
        string: Mj,
        symbol: je,
        transformer: Se,
        tuple: Je,
        undefined: ee,
        union: ue,
        unknown: Oe,
        void: Ke,
        NEVER: Be,
        ZodIssueCode: JU,
        quotelessJson: UU => JSON.stringify(UU, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: WU
      }),
      Ye = {
        exports: {}
      };
    var Ie = (Ze || (Ze = 1, function(UU) {
        var jU = function(UU) {
          var eU = 1e7,
            nU = 9007199254740992,
            FU = AU(nU),
            OU = "0123456789abcdefghijklmnopqrstuvwxyz",
            pU = "function" === typeof BigInt;

          function KU(UU, jU, eU, nU) {
            return "undefined" === typeof UU ? KU[0] : "undefined" === typeof jU || 10 === +jU && !eU ? vU(UU) : kU(UU, jU, eU, nU)
          }

          function TU(UU, jU) {
            this.value = UU, this.sign = jU, this.isSmall = !1
          }

          function wU(UU) {
            this.value = UU, this.sign = UU < 0, this.isSmall = !0
          }

          function qU(UU) {
            this.value = UU
          }

          function uU(UU) {
            return -nU < UU && UU < nU
          }

          function AU(UU) {
            return UU < 1e7 ? [UU] : UU < 1e14 ? [UU % 1e7, Math.floor(UU / 1e7)] : [UU % 1e7, Math.floor(UU / 1e7) % 1e7, Math.floor(UU / 1e14)]
          }

          function lU(UU) {
            JU(UU);
            var jU = UU.length;
            if (jU < 4 && BU(UU, FU) < 0) switch (jU) {
              case 0:
                return 0;
              case 1:
                return UU[0];
              case 2:
                return UU[0] + UU[1] * eU;
              default:
                return UU[0] + (UU[1] + UU[2] * eU) * eU
            }
            return UU
          }

          function JU(UU) {
            for (var jU = UU.length; 0 === UU[--jU];);
            UU.length = jU + 1
          }

          function WU(UU) {
            for (var jU = new Array(UU), eU = -1; ++eU < UU;) jU[eU] = 0;
            return jU
          }

          function aU(UU) {
            return UU > 0 ? Math.floor(UU) : Math.ceil(UU)
          }

          function zU(UU, jU) {
            var nU, FU, OU = UU.length,
              pU = jU.length,
              KU = new Array(OU),
              TU = 0,
              wU = eU;
            for (FU = 0; FU < pU; FU++) TU = (nU = UU[FU] + jU[FU] + TU) >= wU ? 1 : 0, KU[FU] = nU - TU * wU;
            for (; FU < OU;) TU = (nU = UU[FU] + TU) === wU ? 1 : 0, KU[FU++] = nU - TU * wU;
            return TU > 0 && KU.push(TU), KU
          }

          function fU(UU, jU) {
            return UU.length >= jU.length ? zU(UU, jU) : zU(jU, UU)
          }

          function tU(UU, jU) {
            var nU, FU, OU = UU.length,
              pU = new Array(OU),
              KU = eU;
            for (FU = 0; FU < OU; FU++) nU = UU[FU] - KU + jU, jU = Math.floor(nU / KU), pU[FU] = nU - jU * KU, jU += 1;
            for (; jU > 0;) pU[FU++] = jU % KU, jU = Math.floor(jU / KU);
            return pU
          }

          function HU(UU, jU) {
            var nU, FU, OU = UU.length,
              pU = jU.length,
              KU = new Array(OU),
              TU = 0,
              wU = eU;
            for (nU = 0; nU < pU; nU++)(FU = UU[nU] - TU - jU[nU]) < 0 ? (FU += wU, TU = 1) : TU = 0, KU[nU] = FU;
            for (nU = pU; nU < OU; nU++) {
              if (!((FU = UU[nU] - TU) < 0)) {
                KU[nU++] = FU;
                break
              }
              FU += wU, KU[nU] = FU
            }
            for (; nU < OU; nU++) KU[nU] = UU[nU];
            return JU(KU), KU
          }

          function DU(UU, jU, nU) {
            var FU, OU, pU = UU.length,
              KU = new Array(pU),
              qU = -jU,
              uU = eU;
            for (FU = 0; FU < pU; FU++) OU = UU[FU] + qU, qU = Math.floor(OU / uU), OU %= uU, KU[FU] = OU < 0 ? OU + uU : OU;
            return "number" === typeof(KU = lU(KU)) ? (nU && (KU = -KU), new wU(KU)) : new TU(KU, nU)
          }

          function RU(UU, jU) {
            var nU, FU, OU, pU, KU = UU.length,
              TU = jU.length,
              wU = WU(KU + TU),
              qU = eU;
            for (OU = 0; OU < KU; ++OU) {
              pU = UU[OU];
              for (var uU = 0; uU < TU; ++uU) nU = pU * jU[uU] + wU[OU + uU], FU = Math.floor(nU / qU), wU[OU + uU] = nU - FU * qU, wU[OU + uU + 1] += FU
            }
            return JU(wU), wU
          }

          function LU(UU, jU) {
            var nU, FU, OU = UU.length,
              pU = new Array(OU),
              KU = eU,
              TU = 0;
            for (FU = 0; FU < OU; FU++) nU = UU[FU] * jU + TU, TU = Math.floor(nU / KU), pU[FU] = nU - TU * KU;
            for (; TU > 0;) pU[FU++] = TU % KU, TU = Math.floor(TU / KU);
            return pU
          }

          function SU(UU, jU) {
            for (var eU = []; jU-- > 0;) eU.push(0);
            return eU.concat(UU)
          }

          function cU(UU, jU) {
            var eU = Math.max(UU.length, jU.length);
            if (eU <= 30) return RU(UU, jU);
            eU = Math.ceil(eU / 2);
            var nU = UU.slice(eU),
              FU = UU.slice(0, eU),
              OU = jU.slice(eU),
              pU = jU.slice(0, eU),
              KU = cU(FU, pU),
              TU = cU(nU, OU),
              wU = cU(fU(FU, nU), fU(pU, OU)),
              qU = fU(fU(KU, SU(HU(HU(wU, KU), TU), eU)), SU(TU, 2 * eU));
            return JU(qU), qU
          }

          function NU(UU, jU, nU) {
            return new TU(UU < eU ? LU(jU, UU) : RU(jU, AU(UU)), nU)
          }

          function XU(UU) {
            var jU, nU, FU, OU, pU = UU.length,
              KU = WU(pU + pU),
              TU = eU;
            for (FU = 0; FU < pU; FU++) {
              nU = 0 - (OU = UU[FU]) * OU;
              for (var wU = FU; wU < pU; wU++) jU = OU * UU[wU] * 2 + KU[FU + wU] + nU, nU = Math.floor(jU / TU), KU[FU + wU] = jU - nU * TU;
              KU[FU + pU] = nU
            }
            return JU(KU), KU
          }

          function oU(UU, jU) {
            var nU, FU, OU, pU, KU = UU.length,
              TU = WU(KU),
              wU = eU;
            for (OU = 0, nU = KU - 1; nU >= 0; --nU) OU = (pU = OU * wU + UU[nU]) - (FU = aU(pU / jU)) * jU, TU[nU] = 0 | FU;
            return [TU, 0 | OU]
          }

          function EU(UU, jU) {
            var nU, FU = vU(jU);
            if (pU) return [new qU(UU.value / FU.value), new qU(UU.value % FU.value)];
            var OU, uU = UU.value,
              zU = FU.value;
            if (0 === zU) throw new Error("Cannot divide by zero");
            if (UU.isSmall) return FU.isSmall ? [new wU(aU(uU / zU)), new wU(uU % zU)] : [KU[0], UU];
            if (FU.isSmall) {
              if (1 === zU) return [UU, KU[0]];
              if (-1 == zU) return [UU.BA(), KU[0]];
              var fU = Math.abs(zU);
              if (fU < eU) {
                OU = lU((nU = oU(uU, fU))[0]);
                var tU = nU[1];
                return UU.sign && (tU = -tU), "number" === typeof OU ? (UU.sign !== FU.sign && (OU = -OU), [new wU(OU), new wU(tU)]) : [new TU(OU, UU.sign !== FU.sign), new wU(tU)]
              }
              zU = AU(fU)
            }
            var DU = BU(uU, zU);
            if (-1 === DU) return [KU[0], UU];
            if (0 === DU) return [KU[UU.sign === FU.sign ? 1 : -1], KU[0]];
            nU = uU.length + zU.length <= 200 ? function(UU, jU) {
              var nU, FU, OU, pU, KU, TU, wU, qU = UU.length,
                uU = jU.length,
                AU = eU,
                JU = WU(jU.length),
                aU = jU[uU - 1],
                zU = Math.ceil(AU / (2 * aU)),
                fU = LU(UU, zU),
                tU = LU(jU, zU);
              for (fU.length <= qU && fU.push(0), tU.push(0), aU = tU[uU - 1], FU = qU - uU; FU >= 0; FU--) {
                for (nU = AU - 1, fU[FU + uU] !== aU && (nU = Math.floor((fU[FU + uU] * AU + fU[FU + uU - 1]) / aU)), OU = 0, pU = 0, TU = tU.length, KU = 0; KU < TU; KU++) OU += nU * tU[KU], wU = Math.floor(OU / AU), pU += fU[FU + KU] - (OU - wU * AU), OU = wU, pU < 0 ? (fU[FU + KU] = pU + AU, pU = -1) : (fU[FU + KU] = pU, pU = 0);
                for (; 0 !== pU;) {
                  for (nU -= 1, OU = 0, KU = 0; KU < TU; KU++)(OU += fU[FU + KU] - AU + tU[KU]) < 0 ? (fU[FU + KU] = OU + AU, OU = 0) : (fU[FU + KU] = OU, OU = 1);
                  pU += OU
                }
                JU[FU] = nU
              }
              return fU = oU(fU, zU)[0], [lU(JU), lU(fU)]
            }(uU, zU) : function(UU, jU) {
              for (var nU, FU, OU, pU, KU, TU = UU.length, wU = jU.length, qU = [], uU = [], AU = eU; TU;)
                if (uU.unshift(UU[--TU]), JU(uU), BU(uU, jU) < 0) qU.push(0);
                else {
                  OU = uU[(FU = uU.length) - 1] * AU + uU[FU - 2], pU = jU[wU - 1] * AU + jU[wU - 2], FU > wU && (OU = (OU + 1) * AU), nU = Math.ceil(OU / pU);
                  do {
                    if (BU(KU = LU(jU, nU), uU) <= 0) break;
                    nU--
                  } while (nU);
                  qU.push(nU), uU = HU(uU, KU)
                } return qU.reverse(), [lU(qU), lU(uU)]
            }(uU, zU), OU = nU[0];
            var RU = UU.sign !== FU.sign,
              SU = nU[1],
              cU = UU.sign;
            return "number" === typeof OU ? (RU && (OU = -OU), OU = new wU(OU)) : OU = new TU(OU, RU), "number" === typeof SU ? (cU && (SU = -SU), SU = new wU(SU)) : SU = new TU(SU, cU), [OU, SU]
          }

          function BU(UU, jU) {
            if (UU.length !== jU.length) return UU.length > jU.length ? 1 : -1;
            for (var eU = UU.length - 1; eU >= 0; eU--)
              if (UU[eU] !== jU[eU]) return UU[eU] > jU[eU] ? 1 : -1;
            return 0
          }

          function ZU(UU) {
            var jU = UU.abs();
            return !jU.isUnit() && (!!(jU.equals(2) || jU.equals(3) || jU.equals(5)) || !(jU.isEven() || jU.isDivisibleBy(3) || jU.isDivisibleBy(5)) && (!!jU.lesser(49) || void 0))
          }

          function rU(UU, eU) {
            for (var nU, FU, OU, pU = UU.prev(), KU = pU, TU = 0; KU.isEven();) KU = KU.divide(2), TU++;
            UU: for (FU = 0; FU < eU.length; FU++)
              if (!UU.lesser(eU[FU]) && !(OU = jU(eU[FU]).modPow(KU, UU)).isUnit() && !OU.equals(pU)) {
                for (nU = TU - 1; 0 != nU; nU--) {
                  if ((OU = OU.square().mod(UU)).isUnit()) return !1;
                  if (OU.equals(pU)) continue UU
                }
                return !1
              }
            return !0
          }
          TU.prototype = Object.create(KU.prototype), wU.prototype = Object.create(KU.prototype), qU.prototype = Object.create(KU.prototype), TU.prototype.add = function(UU) {
            var jU = vU(UU);
            if (this.sign !== jU.sign) return this.subtract(jU.BA());
            var eU = this.value,
              nU = jU.value;
            return jU.isSmall ? new TU(tU(eU, Math.abs(nU)), this.sign) : new TU(fU(eU, nU), this.sign)
          }, TU.prototype.plus = TU.prototype.add, wU.prototype.add = function(UU) {
            var jU = vU(UU),
              eU = this.value;
            if (eU < 0 !== jU.sign) return this.subtract(jU.BA());
            var nU = jU.value;
            if (jU.isSmall) {
              if (uU(eU + nU)) return new wU(eU + nU);
              nU = AU(Math.abs(nU))
            }
            return new TU(tU(nU, Math.abs(eU)), eU < 0)
          }, wU.prototype.plus = wU.prototype.add, qU.prototype.add = function(UU) {
            return new qU(this.value + vU(UU).value)
          }, qU.prototype.plus = qU.prototype.add, TU.prototype.subtract = function(UU) {
            var jU = vU(UU);
            if (this.sign !== jU.sign) return this.add(jU.BA());
            var eU = this.value,
              nU = jU.value;
            return jU.isSmall ? DU(eU, Math.abs(nU), this.sign) : function(UU, jU, eU) {
              var nU;
              return BU(UU, jU) >= 0 ? nU = HU(UU, jU) : (nU = HU(jU, UU), eU = !eU), "number" === typeof(nU = lU(nU)) ? (eU && (nU = -nU), new wU(nU)) : new TU(nU, eU)
            }(eU, nU, this.sign)
          }, TU.prototype.minus = TU.prototype.subtract, wU.prototype.subtract = function(UU) {
            var jU = vU(UU),
              eU = this.value;
            if (eU < 0 !== jU.sign) return this.add(jU.BA());
            var nU = jU.value;
            return jU.isSmall ? new wU(eU - nU) : DU(nU, Math.abs(eU), eU >= 0)
          }, wU.prototype.minus = wU.prototype.subtract, qU.prototype.subtract = function(UU) {
            return new qU(this.value - vU(UU).value)
          }, qU.prototype.minus = qU.prototype.subtract, TU.prototype.BA = function() {
            return new TU(this.value, !this.sign)
          }, wU.prototype.BA = function() {
            var UU = this.sign,
              jU = new wU(-this.value);
            return jU.sign = !UU, jU
          }, qU.prototype.BA = function() {
            return new qU(-this.value)
          }, TU.prototype.abs = function() {
            return new TU(this.value, !1)
          }, wU.prototype.abs = function() {
            return new wU(Math.abs(this.value))
          }, qU.prototype.abs = function() {
            return new qU(this.value >= 0 ? this.value : -this.value)
          }, TU.prototype.multiply = function(UU) {
            var jU, nU, FU, OU = vU(UU),
              pU = this.value,
              wU = OU.value,
              qU = this.sign !== OU.sign;
            if (OU.isSmall) {
              if (0 === wU) return KU[0];
              if (1 === wU) return this;
              if (-1 === wU) return this.BA();
              if ((jU = Math.abs(wU)) < eU) return new TU(LU(pU, jU), qU);
              wU = AU(jU)
            }
            return nU = pU.length, FU = wU.length, new TU(-.012 * nU - .012 * FU + 15e-6 * nU * FU > 0 ? cU(pU, wU) : RU(pU, wU), qU)
          }, TU.prototype.times = TU.prototype.multiply, wU.prototype._multiplyBySmall = function(UU) {
            return uU(UU.value * this.value) ? new wU(UU.value * this.value) : NU(Math.abs(UU.value), AU(Math.abs(this.value)), this.sign !== UU.sign)
          }, TU.prototype._multiplyBySmall = function(UU) {
            return 0 === UU.value ? KU[0] : 1 === UU.value ? this : -1 === UU.value ? this.BA() : NU(Math.abs(UU.value), this.value, this.sign !== UU.sign)
          }, wU.prototype.multiply = function(UU) {
            return vU(UU)._multiplyBySmall(this)
          }, wU.prototype.times = wU.prototype.multiply, qU.prototype.multiply = function(UU) {
            return new qU(this.value * vU(UU).value)
          }, qU.prototype.times = qU.prototype.multiply, TU.prototype.square = function() {
            return new TU(XU(this.value), !1)
          }, wU.prototype.square = function() {
            var UU = this.value * this.value;
            return uU(UU) ? new wU(UU) : new TU(XU(AU(Math.abs(this.value))), !1)
          }, qU.prototype.square = function(UU) {
            return new qU(this.value * this.value)
          }, TU.prototype.divmod = function(UU) {
            var jU = EU(this, UU);
            return {
              quotient: jU[0],
              remainder: jU[1]
            }
          }, qU.prototype.divmod = wU.prototype.divmod = TU.prototype.divmod, TU.prototype.divide = function(UU) {
            return EU(this, UU)[0]
          }, qU.prototype.over = qU.prototype.divide = function(UU) {
            return new qU(this.value / vU(UU).value)
          }, wU.prototype.over = wU.prototype.divide = TU.prototype.over = TU.prototype.divide, TU.prototype.mod = function(UU) {
            return EU(this, UU)[1]
          }, qU.prototype.mod = qU.prototype.remainder = function(UU) {
            return new qU(this.value % vU(UU).value)
          }, wU.prototype.remainder = wU.prototype.mod = TU.prototype.remainder = TU.prototype.mod, TU.prototype.pow = function(UU) {
            var jU, eU, nU, FU = vU(UU),
              OU = this.value,
              pU = FU.value;
            if (0 === pU) return KU[1];
            if (0 === OU) return KU[0];
            if (1 === OU) return KU[1];
            if (-1 === OU) return FU.isEven() ? KU[1] : KU[-1];
            if (FU.sign) return KU[0];
            if (!FU.isSmall) throw new Error("The exponent " + FU.toString() + " is too large.");
            if (this.isSmall && uU(jU = Math.pow(OU, pU))) return new wU(aU(jU));
            for (eU = this, nU = KU[1]; !0 & pU && (nU = nU.times(eU), --pU), 0 !== pU;) pU /= 2, eU = eU.square();
            return nU
          }, wU.prototype.pow = TU.prototype.pow, qU.prototype.pow = function(UU) {
            var jU = vU(UU),
              eU = this.value,
              nU = jU.value,
              FU = BigInt(0),
              OU = BigInt(1),
              pU = BigInt(2);
            if (nU === FU) return KU[1];
            if (eU === FU) return KU[0];
            if (eU === OU) return KU[1];
            if (eU === BigInt(-1)) return jU.isEven() ? KU[1] : KU[-1];
            if (jU.isNegative()) return new qU(FU);
            for (var TU = this, wU = KU[1];
              (nU & OU) === OU && (wU = wU.times(TU), --nU), nU !== FU;) nU /= pU, TU = TU.square();
            return wU
          }, TU.prototype.modPow = function(UU, jU) {
            if (UU = vU(UU), (jU = vU(jU)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var eU = KU[1],
              nU = this.mod(jU);
            for (UU.isNegative() && (UU = UU.multiply(KU[-1]), nU = nU.modInv(jU)); UU.isPositive();) {
              if (nU.isZero()) return KU[0];
              UU.isOdd() && (eU = eU.multiply(nU).mod(jU)), UU = UU.divide(2), nU = nU.square().mod(jU)
            }
            return eU
          }, qU.prototype.modPow = wU.prototype.modPow = TU.prototype.modPow, TU.prototype.compareAbs = function(UU) {
            var jU = vU(UU),
              eU = this.value,
              nU = jU.value;
            return jU.isSmall ? 1 : BU(eU, nU)
          }, wU.prototype.compareAbs = function(UU) {
            var jU = vU(UU),
              eU = Math.abs(this.value),
              nU = jU.value;
            return jU.isSmall ? eU === (nU = Math.abs(nU)) ? 0 : eU > nU ? 1 : -1 : -1
          }, qU.prototype.compareAbs = function(UU) {
            var jU = this.value,
              eU = vU(UU).value;
            return (jU = jU >= 0 ? jU : -jU) === (eU = eU >= 0 ? eU : -eU) ? 0 : jU > eU ? 1 : -1
          }, TU.prototype.compare = function(UU) {
            if (UU === 1 / 0) return -1;
            if (UU === -1 / 0) return 1;
            var jU = vU(UU),
              eU = this.value,
              nU = jU.value;
            return this.sign !== jU.sign ? jU.sign ? 1 : -1 : jU.isSmall ? this.sign ? -1 : 1 : BU(eU, nU) * (this.sign ? -1 : 1)
          }, TU.prototype.compareTo = TU.prototype.compare, wU.prototype.compare = function(UU) {
            if (UU === 1 / 0) return -1;
            if (UU === -1 / 0) return 1;
            var jU = vU(UU),
              eU = this.value,
              nU = jU.value;
            return jU.isSmall ? eU == nU ? 0 : eU > nU ? 1 : -1 : eU < 0 !== jU.sign ? eU < 0 ? -1 : 1 : eU < 0 ? 1 : -1
          }, wU.prototype.compareTo = wU.prototype.compare, qU.prototype.compare = function(UU) {
            if (UU === 1 / 0) return -1;
            if (UU === -1 / 0) return 1;
            var jU = this.value,
              eU = vU(UU).value;
            return jU === eU ? 0 : jU > eU ? 1 : -1
          }, qU.prototype.compareTo = qU.prototype.compare, TU.prototype.equals = function(UU) {
            return 0 === this.compare(UU)
          }, qU.prototype.eq = qU.prototype.equals = wU.prototype.eq = wU.prototype.equals = TU.prototype.eq = TU.prototype.equals, TU.prototype.notEquals = function(UU) {
            return 0 !== this.compare(UU)
          }, qU.prototype.neq = qU.prototype.notEquals = wU.prototype.neq = wU.prototype.notEquals = TU.prototype.neq = TU.prototype.notEquals, TU.prototype.greater = function(UU) {
            return this.compare(UU) > 0
          }, qU.prototype.gt = qU.prototype.greater = wU.prototype.gt = wU.prototype.greater = TU.prototype.gt = TU.prototype.greater, TU.prototype.lesser = function(UU) {
            return this.compare(UU) < 0
          }, qU.prototype.lt = qU.prototype.lesser = wU.prototype.lt = wU.prototype.lesser = TU.prototype.lt = TU.prototype.lesser, TU.prototype.greaterOrEquals = function(UU) {
            return this.compare(UU) >= 0
          }, qU.prototype.geq = qU.prototype.greaterOrEquals = wU.prototype.geq = wU.prototype.greaterOrEquals = TU.prototype.geq = TU.prototype.greaterOrEquals, TU.prototype.lesserOrEquals = function(UU) {
            return this.compare(UU) <= 0
          }, qU.prototype.leq = qU.prototype.lesserOrEquals = wU.prototype.leq = wU.prototype.lesserOrEquals = TU.prototype.leq = TU.prototype.lesserOrEquals, TU.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, wU.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, qU.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, TU.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, wU.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, qU.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, TU.prototype.isPositive = function() {
            return !this.sign
          }, wU.prototype.isPositive = function() {
            return this.value > 0
          }, qU.prototype.isPositive = wU.prototype.isPositive, TU.prototype.isNegative = function() {
            return this.sign
          }, wU.prototype.isNegative = function() {
            return this.value < 0
          }, qU.prototype.isNegative = wU.prototype.isNegative, TU.prototype.isUnit = function() {
            return !1
          }, wU.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, qU.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, TU.prototype.isZero = function() {
            return !1
          }, wU.prototype.isZero = function() {
            return 0 === this.value
          }, qU.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, TU.prototype.isDivisibleBy = function(UU) {
            var jU = vU(UU);
            return !jU.isZero() && (!!jU.isUnit() || (0 === jU.compareAbs(2) ? this.isEven() : this.mod(jU).isZero()))
          }, qU.prototype.isDivisibleBy = wU.prototype.isDivisibleBy = TU.prototype.isDivisibleBy, TU.prototype.isPrime = function(eU) {
            var nU = ZU(this);
            if (nU !== UU) return nU;
            var FU = this.abs(),
              OU = FU.bitLength();
            if (OU <= 64) return rU(FU, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var pU = Math.log(2) * OU.toJSNumber(), KU = Math.ceil(!0 === eU ? 2 * Math.pow(pU, 2) : pU), TU = [], wU = 0; wU < KU; wU++) TU.push(jU(wU + 2));
            return rU(FU, TU)
          }, qU.prototype.isPrime = wU.prototype.isPrime = TU.prototype.isPrime, TU.prototype.isProbablePrime = function(eU, nU) {
            var FU = ZU(this);
            if (FU !== UU) return FU;
            for (var OU = this.abs(), pU = eU === UU ? 5 : eU, KU = [], TU = 0; TU < pU; TU++) KU.push(jU.randBetween(2, OU.minus(2), nU));
            return rU(OU, KU)
          }, qU.prototype.isProbablePrime = wU.prototype.isProbablePrime = TU.prototype.isProbablePrime, TU.prototype.modInv = function(UU) {
            for (var eU, nU, FU, OU = jU.zero, pU = jU.one, KU = vU(UU), TU = this.abs(); !TU.isZero();) eU = KU.divide(TU), nU = OU, FU = KU, OU = pU, KU = TU, pU = nU.subtract(eU.multiply(pU)), TU = FU.subtract(eU.multiply(TU));
            if (!KU.isUnit()) throw new Error(this.toString() + " and " + UU.toString() + " are not co-prime");
            return -1 === OU.compare(0) && (OU = OU.add(UU)), this.isNegative() ? OU.BA() : OU
          }, qU.prototype.modInv = wU.prototype.modInv = TU.prototype.modInv, TU.prototype.next = function() {
            var UU = this.value;
            return this.sign ? DU(UU, 1, this.sign) : new TU(tU(UU, 1), this.sign)
          }, wU.prototype.next = function() {
            var UU = this.value;
            return UU + 1 < nU ? new wU(UU + 1) : new TU(FU, !1)
          }, qU.prototype.next = function() {
            return new qU(this.value + BigInt(1))
          }, TU.prototype.prev = function() {
            var UU = this.value;
            return this.sign ? new TU(tU(UU, 1), !0) : DU(UU, 1, this.sign)
          }, wU.prototype.prev = function() {
            var UU = this.value;
            return UU - 1 > -nU ? new wU(UU - 1) : new TU(FU, !0)
          }, qU.prototype.prev = function() {
            return new qU(this.value - BigInt(1))
          };
          for (var YU = [1]; 2 * YU[YU.length - 1] <= eU;) YU.push(2 * YU[YU.length - 1]);
          var IU = YU.length,
            GU = YU[IU - 1];

          function hU(UU) {
            return Math.abs(UU) <= eU
          }

          function VU(UU, eU, nU) {
            eU = vU(eU);
            for (var FU = UU.isNegative(), OU = eU.isNegative(), pU = FU ? UU.not() : UU, KU = OU ? eU.not() : eU, TU = 0, wU = 0, qU = null, uU = null, AU = []; !pU.isZero() || !KU.isZero();) TU = (qU = EU(pU, GU))[1].toJSNumber(), FU && (TU = GU - 1 - TU), wU = (uU = EU(KU, GU))[1].toJSNumber(), OU && (wU = GU - 1 - wU), pU = qU[0], KU = uU[0], AU.push(nU(TU, wU));
            for (var lU = 0 !== nU(FU ? 1 : 0, OU ? 1 : 0) ? jU(-1) : jU(0), JU = AU.length - 1; JU >= 0; JU -= 1) lU = lU.multiply(GU).add(jU(AU[JU]));
            return lU
          }
          TU.prototype.shiftLeft = function(UU) {
            var jU = vU(UU).toJSNumber();
            if (!hU(jU)) throw new Error(String(jU) + " is too large for shifting.");
            if (jU < 0) return this.shiftRight(-jU);
            var eU = this;
            if (eU.isZero()) return eU;
            for (; jU >= IU;) eU = eU.multiply(GU), jU -= IU - 1;
            return eU.multiply(YU[jU])
          }, qU.prototype.shiftLeft = wU.prototype.shiftLeft = TU.prototype.shiftLeft, TU.prototype.shiftRight = function(UU) {
            var jU, eU = vU(UU).toJSNumber();
            if (!hU(eU)) throw new Error(String(eU) + " is too large for shifting.");
            if (eU < 0) return this.shiftLeft(-eU);
            for (var nU = this; eU >= IU;) {
              if (nU.isZero() || nU.isNegative() && nU.isUnit()) return nU;
              nU = (jU = EU(nU, GU))[1].isNegative() ? jU[0].prev() : jU[0], eU -= IU - 1
            }
            return (jU = EU(nU, YU[eU]))[1].isNegative() ? jU[0].prev() : jU[0]
          }, qU.prototype.shiftRight = wU.prototype.shiftRight = TU.prototype.shiftRight, TU.prototype.not = function() {
            return this.BA().prev()
          }, qU.prototype.not = wU.prototype.not = TU.prototype.not, TU.prototype.and = function(UU) {
            return VU(this, UU, (function(UU, jU) {
              return UU & jU
            }))
          }, qU.prototype.and = wU.prototype.and = TU.prototype.and, TU.prototype.or = function(UU) {
            return VU(this, UU, (function(UU, jU) {
              return UU | jU
            }))
          }, qU.prototype.or = wU.prototype.or = TU.prototype.or, TU.prototype.xor = function(UU) {
            return VU(this, UU, (function(UU, jU) {
              return UU ^ jU
            }))
          }, qU.prototype.xor = wU.prototype.xor = TU.prototype.xor;
          var yU = 1 << 30;

          function iU(UU) {
            var jU = UU.value,
              nU = "number" === typeof jU ? jU | yU : "bigint" === typeof jU ? jU | BigInt(yU) : jU[0] + jU[1] * eU | 1073758208;
            return nU & -nU
          }

          function gU(UU, eU) {
            if (eU.compareTo(UU) <= 0) {
              var nU = gU(UU, eU.square(eU)),
                FU = nU.p,
                OU = nU.e,
                pU = FU.multiply(eU);
              return pU.compareTo(UU) <= 0 ? {
                p: pU,
                e: 2 * OU + 1
              } : {
                p: FU,
                e: 2 * OU
              }
            }
            return {
              p: jU(1),
              e: 0
            }
          }

          function QU(UU, jU) {
            return UU = vU(UU), jU = vU(jU), UU.greater(jU) ? UU : jU
          }

          function CU(UU, jU) {
            return UU = vU(UU), jU = vU(jU), UU.lesser(jU) ? UU : jU
          }

          function mU(UU, jU) {
            if (UU = vU(UU).abs(), jU = vU(jU).abs(), UU.equals(jU)) return UU;
            if (UU.isZero()) return jU;
            if (jU.isZero()) return UU;
            for (var eU, nU, FU = KU[1]; UU.isEven() && jU.isEven();) eU = CU(iU(UU), iU(jU)), UU = UU.divide(eU), jU = jU.divide(eU), FU = FU.multiply(eU);
            for (; UU.isEven();) UU = UU.divide(iU(UU));
            do {
              for (; jU.isEven();) jU = jU.divide(iU(jU));
              UU.greater(jU) && (nU = jU, jU = UU, UU = nU), jU = jU.subtract(UU)
            } while (!jU.isZero());
            return FU.isUnit() ? UU : UU.multiply(FU)
          }
          TU.prototype.bitLength = function() {
            var UU = this;
            return UU.compareTo(jU(0)) < 0 && (UU = UU.BA().subtract(jU(1))), 0 === UU.compareTo(jU(0)) ? jU(0) : jU(gU(UU, jU(2)).e).add(jU(1))
          }, qU.prototype.bitLength = wU.prototype.bitLength = TU.prototype.bitLength;
          var kU = function(UU, jU, eU, nU) {
            eU = eU || OU, UU = String(UU), nU || (UU = UU.toLowerCase(), eU = eU.toLowerCase());
            var FU, pU = UU.length,
              KU = Math.abs(jU),
              TU = {};
            for (FU = 0; FU < eU.length; FU++) TU[eU[FU]] = FU;
            for (FU = 0; FU < pU; FU++)
              if ("-" !== (uU = UU[FU]) && uU in TU && TU[uU] >= KU) {
                if ("1" === uU && 1 === KU) continue;
                throw new Error(uU + " is not a valid digit in base " + jU + ".")
              } jU = vU(jU);
            var wU = [],
              qU = "-" === UU[0];
            for (FU = qU ? 1 : 0; FU < UU.length; FU++) {
              var uU;
              if ((uU = UU[FU]) in TU) wU.push(vU(TU[uU]));
              else {
                if ("<" !== uU) throw new Error(uU + " is not a valid character");
                var AU = FU;
                do {
                  FU++
                } while (">" !== UU[FU] && FU < UU.length);
                wU.push(vU(UU.slice(AU + 1, FU)))
              }
            }
            return sU(wU, jU, qU)
          };

          function sU(UU, jU, eU) {
            var nU, FU = KU[0],
              OU = KU[1];
            for (nU = UU.length - 1; nU >= 0; nU--) FU = FU.add(UU[nU].times(OU)), OU = OU.times(jU);
            return eU ? FU.BA() : FU
          }

          function bU(UU, eU) {
            if ((eU = jU(eU)).isZero()) {
              if (UU.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (eU.equals(-1)) {
              if (UU.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (UU.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-UU.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var nU = Array.apply(null, Array(UU.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return nU.unshift([1]), {
                value: [].concat.apply([], nU),
                isNegative: !1
              }
            }
            var FU = !1;
            if (UU.isNegative() && eU.isPositive() && (FU = !0, UU = UU.abs()), eU.isUnit()) return UU.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(UU.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: FU
            };
            for (var OU, pU = [], KU = UU; KU.isNegative() || KU.compareAbs(eU) >= 0;) {
              OU = KU.divmod(eU), KU = OU.quotient;
              var TU = OU.remainder;
              TU.isNegative() && (TU = eU.minus(TU).abs(), KU = KU.next()), pU.push(TU.toJSNumber())
            }
            return pU.push(KU.toJSNumber()), {
              value: pU.reverse(),
              isNegative: FU
            }
          }

          function MU(UU, jU, eU) {
            var nU = bU(UU, jU);
            return (nU.isNegative ? "-" : "") + nU.value.map((function(UU) {
              return function(UU, jU) {
                return UU < (jU = jU || OU).length ? jU[UU] : "<" + UU + ">"
              }(UU, eU)
            })).join("")
          }

          function xU(UU) {
            if (uU(+UU)) {
              var jU = +UU;
              if (jU === aU(jU)) return pU ? new qU(BigInt(jU)) : new wU(jU);
              throw new Error("Invalid integer: " + UU)
            }
            var eU = "-" === UU[0];
            eU && (UU = UU.slice(1));
            var nU = UU.split(/e/i);
            if (nU.length > 2) throw new Error("Invalid integer: " + nU.join("e"));
            if (2 === nU.length) {
              var FU = nU[1];
              if ("+" === FU[0] && (FU = FU.slice(1)), (FU = +FU) !== aU(FU) || !uU(FU)) throw new Error("Invalid integer: " + FU + " is not a valid exponent.");
              var OU = nU[0],
                KU = OU.indexOf(".");
              if (KU >= 0 && (FU -= OU.length - KU - 1, OU = OU.slice(0, KU) + OU.slice(KU + 1)), FU < 0) throw new Error("Cannot include negative exponent part for integers");
              UU = OU += new Array(FU + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(UU)) throw new Error("Invalid integer: " + UU);
            if (pU) return new qU(BigInt(eU ? "-" + UU : UU));
            for (var AU = [], lU = UU.length, WU = lU - 7; lU > 0;) AU.push(+UU.slice(WU, lU)), (WU -= 7) < 0 && (WU = 0), lU -= 7;
            return JU(AU), new TU(AU, eU)
          }

          function vU(UU) {
            return "number" === typeof UU ? function(UU) {
              if (pU) return new qU(BigInt(UU));
              if (uU(UU)) {
                if (UU !== aU(UU)) throw new Error(UU + " is not an integer.");
                return new wU(UU)
              }
              return xU(UU.toString())
            }(UU) : "string" === typeof UU ? xU(UU) : "bigint" === typeof UU ? new qU(UU) : UU
          }
          TU.prototype.toArray = function(UU) {
            return bU(this, UU)
          }, wU.prototype.toArray = function(UU) {
            return bU(this, UU)
          }, qU.prototype.toArray = function(UU) {
            return bU(this, UU)
          }, TU.prototype.toString = function(jU, eU) {
            if (jU === UU && (jU = 10), 10 !== jU || eU) return MU(this, jU, eU);
            for (var nU, FU = this.value, OU = FU.length, pU = String(FU[--OU]); --OU >= 0;) nU = String(FU[OU]), pU += "0000000".slice(nU.length) + nU;
            return (this.sign ? "-" : "") + pU
          }, wU.prototype.toString = function(jU, eU) {
            return jU === UU && (jU = 10), 10 != jU || eU ? MU(this, jU, eU) : String(this.value)
          }, qU.prototype.toString = wU.prototype.toString, qU.prototype.toJSON = TU.prototype.toJSON = wU.prototype.toJSON = function() {
            return this.toString()
          }, TU.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, TU.prototype.toJSNumber = TU.prototype.valueOf, wU.prototype.valueOf = function() {
            return this.value
          }, wU.prototype.toJSNumber = wU.prototype.valueOf, qU.prototype.valueOf = qU.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var PU = 0; PU < 1e3; PU++) KU[PU] = vU(PU), PU > 0 && (KU[-PU] = vU(-PU));
          return KU.one = KU[1], KU.zero = KU[0], KU.minusOne = KU[-1], KU.max = QU, KU.min = CU, KU.gcd = mU, KU.lcm = function(UU, jU) {
            return UU = vU(UU).abs(), jU = vU(jU).abs(), UU.divide(mU(UU, jU)).multiply(jU)
          }, KU.isInstance = function(UU) {
            return UU instanceof TU || UU instanceof wU || UU instanceof qU
          }, KU.randBetween = function(UU, jU, nU) {
            UU = vU(UU), jU = vU(jU);
            var FU = nU || Math.random,
              OU = CU(UU, jU),
              pU = QU(UU, jU).subtract(OU).add(1);
            if (pU.isSmall) return OU.add(Math.floor(FU() * pU));
            for (var TU = bU(pU, eU).value, wU = [], qU = !0, uU = 0; uU < TU.length; uU++) {
              var AU = qU ? TU[uU] + (uU + 1 < TU.length ? TU[uU + 1] / eU : 0) : eU,
                lU = aU(FU() * AU);
              wU.push(lU), lU < TU[uU] && (qU = !1)
            }
            return OU.add(KU.Ju(wU, eU, !1))
          }, KU.Ju = function(UU, jU, eU) {
            return sU(UU.map(vU), vU(jU || 10), eU)
          }, KU
        }();
        UU.hasOwnProperty("exports") && (UU.exports = jU)
      }(Ye)), Ye.exports),
      Ge = OU(Ie);

    function he(UU, jU, eU) {
      let nU = 0;
      for (let FU = 0; FU < eU; FU++) {
        const eU = UU[jU + FU];
        if (void 0 === eU) break;
        nU += eU * 16 ** FU
      }
      return nU
    }

    function Ve(UU) {
      const jU = [];
      for (let eU = 0; eU < UU.length; eU++) {
        let nU = Number(UU[eU]);
        for (let UU = 0; nU || UU < jU.length; UU++) nU += 10 * (jU[UU] || 0), jU[UU] = nU % 16, nU = (nU - jU[UU]) / 16
      }
      return jU
    }
    class ye {
      static fromString(UU) {
        return new ye(function(UU) {
          const jU = Ve(UU),
            eU = Array(4);
          for (let nU = 0; nU < 4; nU++) eU[3 - nU] = he(jU, 4 * nU, 4);
          return eU
        }(UU), UU)
      }
      static fromBit(UU) {
        const jU = Array(4),
          eU = Math.floor(UU / 16);
        for (let nU = 0; nU < 4; nU++) jU[3 - nU] = nU === eU ? 1 << UU - 16 * eU : 0;
        return new ye(jU)
      }
      constructor(UU, jU) {
        this.parts = UU, this.str = jU
      }
      and(UU) {
        let {
          parts: jU
        } = UU;
        return new ye(this.parts.map(((UU, eU) => UU & jU[eU])))
      }
      or(UU) {
        let {
          parts: jU
        } = UU;
        return new ye(this.parts.map(((UU, eU) => UU | jU[eU])))
      }
      xor(UU) {
        let {
          parts: jU
        } = UU;
        return new ye(this.parts.map(((UU, eU) => UU ^ jU[eU])))
      }
      not() {
        return new ye(this.parts.map((UU => ~UU)))
      }
      equals(UU) {
        let {
          parts: jU
        } = UU;
        return this.parts.every(((UU, eU) => UU === jU[eU]))
      }
      toString() {
        if (null != this.str) return this.str;
        const UU = new Array(16);
        return this.parts.forEach(((jU, eU) => {
          const nU = Ve(jU.toString());
          for (let FU = 0; FU < 4; FU++) UU[FU + 4 * eU] = nU[3 - FU] || 0
        })), this.str = Ge.Ju(UU, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const ie = function() {
      try {
        return BigInt, !0
      } catch (UU) {
        return !1
      }
    }();
    ie && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const ge = {},
      Qe = ie ? function(UU) {
        return BigInt(UU)
      } : function(UU) {
        return UU instanceof ye ? UU : ("number" === typeof UU && (UU = UU.toString()), null != ge[UU] || (ge[UU] = ye.fromString(UU)), ge[UU])
      },
      Ce = Qe(0),
      me = ie ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ce) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ce)
      } : function() {
        let UU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ce;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ce).and(UU)
      },
      ke = ie ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ce) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ce)
      } : function() {
        let UU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ce;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ce).or(UU)
      },
      se = ie ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ce) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ce)
      } : function() {
        let UU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ce;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ce).xor(UU)
      },
      be = ie ? function(UU, jU) {
        return UU === jU
      } : function(UU, jU) {
        return null == UU || null == jU ? UU == jU : UU.equals(jU)
      };
    var Me, xe, ve, Pe, de = {
      combine: function() {
        let UU = arguments.length <= 0 ? void 0 : arguments[0];
        for (let jU = 1; jU < arguments.length; jU++) UU = ke(UU, jU < 0 || arguments.length <= jU ? void 0 : arguments[jU]);
        return UU
      },
      add: function(UU, jU) {
        return jU === Ce ? UU : ke(UU, jU)
      },
      remove: function(UU, jU) {
        return jU === Ce ? UU : se(UU, me(UU, jU))
      },
      filter: me,
      invert: ie ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ce)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ce).not()
      },
      has: function(UU, jU) {
        return be(me(UU, jU), jU)
      },
      hasAny: function(UU, jU) {
        return !be(me(UU, jU), Ce)
      },
      equals: be,
      deserialize: Qe,
      getFlag: ie ? function(UU) {
        return BigInt(1) << BigInt(UU)
      } : function(UU) {
        return ye.fromBit(UU)
      }
    };
    ! function(UU) {
      UU[UU.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", UU[UU.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", UU[UU.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", UU[UU.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", UU[UU.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", UU[UU.RATELIMITED = 4002] = "RATELIMITED", UU[UU.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", UU[UU.INVALID_VERSION = 4004] = "INVALID_VERSION", UU[UU.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(Me || (Me = {})),
    function(UU) {
      UU[UU.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", UU[UU.INVALID_COMMAND = 4002] = "INVALID_COMMAND", UU[UU.INVALID_GUILD = 4003] = "INVALID_GUILD", UU[UU.INVALID_EVENT = 4004] = "INVALID_EVENT", UU[UU.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", UU[UU.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", UU[UU.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", UU[UU.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", UU[UU.INVALID_TOKEN = 4009] = "INVALID_TOKEN", UU[UU.INVALID_USER = 4010] = "INVALID_USER"
    }(xe || (xe = {})),
    function(UU) {
      UU.LANDSCAPE = "landscape", UU.PORTRAIT = "portrait"
    }(ve || (ve = {})),
    function(UU) {
      UU.MOBILE = "mobile", UU.DESKTOP = "desktop"
    }(Pe || (Pe = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: de.getFlag(0),
      KICK_MEMBERS: de.getFlag(1),
      BAN_MEMBERS: de.getFlag(2),
      ADMINISTRATOR: de.getFlag(3),
      MANAGE_CHANNELS: de.getFlag(4),
      MANAGE_GUILD: de.getFlag(5),
      ADD_REACTIONS: de.getFlag(6),
      VIEW_AUDIT_LOG: de.getFlag(7),
      PRIORITY_SPEAKER: de.getFlag(8),
      STREAM: de.getFlag(9),
      VIEW_CHANNEL: de.getFlag(10),
      SEND_MESSAGES: de.getFlag(11),
      SEND_TTS_MESSAGES: de.getFlag(12),
      MANAGE_MESSAGES: de.getFlag(13),
      EMBED_LINKS: de.getFlag(14),
      ATTACH_FILES: de.getFlag(15),
      READ_MESSAGE_HISTORY: de.getFlag(16),
      MENTION_EVERYONE: de.getFlag(17),
      USE_EXTERNAL_EMOJIS: de.getFlag(18),
      VIEW_GUILD_INSIGHTS: de.getFlag(19),
      CONNECT: de.getFlag(20),
      SPEAK: de.getFlag(21),
      MUTE_MEMBERS: de.getFlag(22),
      DEAFEN_MEMBERS: de.getFlag(23),
      MOVE_MEMBERS: de.getFlag(24),
      USE_VAD: de.getFlag(25),
      CHANGE_NICKNAME: de.getFlag(26),
      MANAGE_NICKNAMES: de.getFlag(27),
      MANAGE_ROLES: de.getFlag(28),
      MANAGE_WEBHOOKS: de.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: de.getFlag(30),
      USE_APPLICATION_COMMANDS: de.getFlag(31),
      REQUEST_TO_SPEAK: de.getFlag(32),
      MANAGE_EVENTS: de.getFlag(33),
      MANAGE_THREADS: de.getFlag(34),
      CREATE_PUBLIC_THREADS: de.getFlag(35),
      CREATE_PRIVATE_THREADS: de.getFlag(36),
      USE_EXTERNAL_STICKERS: de.getFlag(37),
      SEND_MESSAGES_IN_THREADS: de.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: de.getFlag(39),
      MODERATE_MEMBERS: de.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: de.getFlag(41),
      USE_SOUNDBOARD: de.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: de.getFlag(43),
      CREATE_EVENTS: de.getFlag(44),
      USE_EXTERNAL_SOUNDS: de.getFlag(45),
      SEND_VOICE_MESSAGES: de.getFlag(46),
      SEND_POLLS: de.getFlag(49),
      USE_EXTERNAL_APPS: de.getFlag(50)
    });

    function Un(UU) {
      return Xe((jU => {
        var eU;
        const [nU] = null !== (eU = Object.entries(UU).find((UU => {
          let [, eU] = UU;
          return eU === jU
        }))) && void 0 !== eU ? eU : [];
        return null != jU && void 0 === nU ? UU.UNHANDLED : jU
      }), Mj().or(xj()))
    }

    function jn(UU) {
      const jU = kj().transform((jU => {
        const eU = UU.safeParse(jU);
        return eU.success ? eU.data : UU._def.defaultValue()
      }));
      return jU.overlayType = UU, jU
    }
    const en = re.object({
        image_url: re.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      nn = re.object({
        mediaUrl: re.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      Fn = re.object({
        access_token: re.union([re.string(), re.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      On = re.object({
        access_token: re.string(),
        user: re.object({
          username: re.string(),
          discriminator: re.string(),
          id: re.string(),
          avatar: re.union([re.string(), re.null()]).optional(),
          public_flags: re.number(),
          global_name: re.union([re.string(), re.null()]).optional()
        }),
        scopes: re.array(jn(re.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(re.literal(-1)).default(-1))),
        expires: re.string(),
        application: re.object({
          description: re.string(),
          icon: re.union([re.string(), re.null()]).optional(),
          id: re.string(),
          rpc_origins: re.array(re.string()).optional(),
          name: re.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      pn = re.object({
        participants: re.array(re.object({
          id: re.string(),
          username: re.string(),
          global_name: re.union([re.string(), re.null()]).optional(),
          discriminator: re.string(),
          avatar: re.union([re.string(), re.null()]).optional(),
          flags: re.number(),
          bot: re.boolean(),
          avatar_decoration_data: re.union([re.object({
            asset: re.union([re.string(), re.null()]).optional(),
            skuId: re.string().optional(),
            expiresAt: re.number().optional()
          }), re.null()]).optional(),
          premium_type: re.union([re.number(), re.null()]).optional(),
          nickname: re.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      Kn = re.object({
        command: re.string(),
        options: re.array(re.object({
          name: re.string(),
          value: re.string()
        })).optional(),
        content: re.string().max(2e3).optional(),
        require_launch_channel: re.boolean().optional(),
        preview_image: re.object({
          height: re.number(),
          url: re.string(),
          width: re.number()
        }).optional(),
        components: re.array(re.object({
          type: re.literal(1),
          components: re.array(re.object({
            type: re.literal(2),
            style: re.number().gte(1).lte(5),
            label: re.string().max(80).optional(),
            custom_id: re.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: re.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      Tn = re.object({
        success: re.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      wn = re.object({
        custom_id: re.string().max(64).optional(),
        message: re.string().max(1e3),
        link_id: re.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      qn = re.object({
        success: re.boolean(),
        didCopyLink: re.boolean(),
        didSendMessage: re.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      un = re.object({
        relationships: re.array(re.object({
          type: re.number(),
          user: re.object({
            id: re.string(),
            username: re.string(),
            global_name: re.union([re.string(), re.null()]).optional(),
            discriminator: re.string(),
            avatar: re.union([re.string(), re.null()]).optional(),
            flags: re.number(),
            bot: re.boolean(),
            avatar_decoration_data: re.union([re.object({
              asset: re.union([re.string(), re.null()]).optional(),
              skuId: re.string().optional(),
              expiresAt: re.number().optional()
            }), re.null()]).optional(),
            premium_type: re.union([re.number(), re.null()]).optional()
          }),
          presence: re.object({
            status: re.string(),
            activity: re.union([re.object({
              session_id: re.string().optional(),
              type: re.number().optional(),
              name: re.string(),
              url: re.union([re.string(), re.null()]).optional(),
              application_id: re.string().optional(),
              status_display_type: re.number().optional(),
              state: re.string().optional(),
              state_url: re.string().optional(),
              details: re.string().optional(),
              details_url: re.string().optional(),
              emoji: re.union([re.object({
                name: re.string(),
                id: re.union([re.string(), re.null()]).optional(),
                animated: re.union([re.boolean(), re.null()]).optional()
              }), re.null()]).optional(),
              assets: re.object({
                large_image: re.string().optional(),
                large_text: re.string().optional(),
                large_url: re.string().optional(),
                small_image: re.string().optional(),
                small_text: re.string().optional(),
                small_url: re.string().optional()
              }).optional(),
              timestamps: re.object({
                start: re.number().optional(),
                end: re.number().optional()
              }).optional(),
              party: re.object({
                id: re.string().optional(),
                size: re.array(re.number()).min(2).max(2).optional(),
                privacy: re.number().optional()
              }).optional(),
              secrets: re.object({
                match: re.string().optional(),
                join: re.string().optional()
              }).optional(),
              sync_id: re.string().optional(),
              created_at: re.number().optional(),
              instance: re.boolean().optional(),
              flags: re.number().optional(),
              metadata: re.object({}).optional(),
              platform: re.string().optional(),
              supported_platforms: re.array(re.string()).optional(),
              buttons: re.array(re.string()).optional(),
              hangStatus: re.string().optional()
            }), re.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      An = re.object({
        user_id: re.string(),
        content: re.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      Jn = re.object({
        id: re.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      Wn = re.union([re.object({
        id: re.string(),
        username: re.string(),
        global_name: re.union([re.string(), re.null()]).optional(),
        discriminator: re.string(),
        avatar: re.union([re.string(), re.null()]).optional(),
        flags: re.number(),
        bot: re.boolean(),
        avatar_decoration_data: re.union([re.object({
          asset: re.union([re.string(), re.null()]).optional(),
          skuId: re.string().optional(),
          expiresAt: re.number().optional()
        }), re.null()]).optional(),
        premium_type: re.union([re.number(), re.null()]).optional()
      }), re.null()]),
      an = re.object({
        quest_id: re.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      zn = re.object({
        quest_id: re.string(),
        is_enrolled: re.boolean(),
        enrolled_at: re.union([re.string(), re.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      fn = re.object({
        quest_id: re.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      tn = re.object({
        success: re.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      Hn = re.object({
        quest_id: re.string(),
        enrolled_at: re.union([re.string(), re.null()]).optional(),
        completed_at: re.union([re.string(), re.null()]).optional(),
        external_cta_url: re.string()
      }).describe('Response for "GET_QUEST" Command'),
      Dn = re.object({
        ticket: re.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var Rn;
    ! function(UU) {
      UU.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", UU.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", UU.AUTHENTICATE = "AUTHENTICATE", UU.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", UU.SHARE_INTERACTION = "SHARE_INTERACTION", UU.SHARE_LINK = "SHARE_LINK", UU.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", UU.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", UU.GET_USER = "GET_USER", UU.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", UU.QUEST_START_TIMER = "QUEST_START_TIMER", UU.GET_QUEST = "GET_QUEST", UU.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(Rn || (Rn = {}));
    const Ln = re.object({}).optional().nullable(),
      Sn = re.void(),
      cn = {
        [Rn.INITIATE_IMAGE_UPLOAD]: {
          request: Sn,
          response: en
        },
        [Rn.OPEN_SHARE_MOMENT_DIALOG]: {
          request: nn,
          response: Ln
        },
        [Rn.AUTHENTICATE]: {
          request: Fn,
          response: On
        },
        [Rn.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: Sn,
          response: pn
        },
        [Rn.SHARE_INTERACTION]: {
          request: Kn,
          response: Tn
        },
        [Rn.SHARE_LINK]: {
          request: wn,
          response: qn
        },
        [Rn.GET_RELATIONSHIPS]: {
          request: Sn,
          response: un
        },
        [Rn.INVITE_USER_EMBEDDED]: {
          request: An,
          response: Ln
        },
        [Rn.GET_USER]: {
          request: Jn,
          response: Wn
        },
        [Rn.GET_QUEST_ENROLLMENT_STATUS]: {
          request: an,
          response: zn
        },
        [Rn.QUEST_START_TIMER]: {
          request: fn,
          response: tn
        },
        [Rn.GET_QUEST]: {
          request: Sn,
          response: Hn
        },
        [Rn.REQUEST_PROXY_TICKET_REFRESH]: {
          request: Sn,
          response: Dn
        }
      },
      Nn = "DISPATCH";
    var Xn;
    ! function(UU) {
      UU.AUTHORIZE = "AUTHORIZE", UU.GET_GUILDS = "GET_GUILDS", UU.GET_GUILD = "GET_GUILD", UU.GET_CHANNEL = "GET_CHANNEL", UU.GET_CHANNELS = "GET_CHANNELS", UU.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", UU.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", UU.SUBSCRIBE = "SUBSCRIBE", UU.UNSUBSCRIBE = "UNSUBSCRIBE", UU.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", UU.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", UU.SET_ACTIVITY = "SET_ACTIVITY", UU.GET_SKUS = "GET_SKUS", UU.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", UU.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", UU.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", UU.START_PURCHASE = "START_PURCHASE", UU.SET_CONFIG = "SET_CONFIG", UU.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", UU.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", UU.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", UU.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", UU.CAPTURE_LOG = "CAPTURE_LOG", UU.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", UU.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", UU.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", UU.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", UU.AUTHENTICATE = "AUTHENTICATE", UU.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", UU.GET_QUEST = "GET_QUEST", UU.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", UU.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", UU.GET_USER = "GET_USER", UU.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", UU.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", UU.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", UU.QUEST_START_TIMER = "QUEST_START_TIMER", UU.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", UU.SHARE_INTERACTION = "SHARE_INTERACTION", UU.SHARE_LINK = "SHARE_LINK"
    }(Xn || (Xn = {}));
    const En = we({
        cmd: Mj(),
        data: Oe(),
        evt: ne(),
        nonce: Mj()
      }).passthrough(),
      Bn = (Un(Object.assign(Object.assign({}, On.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), un.shape.relationships.element),
      Zn = we({
        id: Mj(),
        username: Mj(),
        discriminator: Mj(),
        global_name: Mj().optional().nullable(),
        avatar: Mj().optional().nullable(),
        avatar_decoration_data: we({
          asset: Mj(),
          sku_id: Mj().optional()
        }).nullable(),
        bot: dj(),
        flags: xj().optional().nullable(),
        premium_type: xj().optional().nullable()
      }),
      rn = we({
        user: Zn,
        nick: Mj().optional().nullable(),
        roles: Te(Mj()),
        joined_at: Mj(),
        deaf: dj(),
        mute: dj()
      }),
      Yn = we({
        user_id: Mj(),
        nick: Mj().optional().nullable(),
        guild_id: Mj(),
        avatar: Mj().optional().nullable(),
        avatar_decoration_data: we({
          asset: Mj(),
          sku_id: Mj().optional().nullable()
        }).optional().nullable(),
        color_string: Mj().optional().nullable()
      }),
      In = we({
        id: Mj(),
        name: Mj().optional().nullable(),
        roles: Te(Mj()).optional().nullable(),
        user: Zn.optional().nullable(),
        require_colons: dj().optional().nullable(),
        managed: dj().optional().nullable(),
        animated: dj().optional().nullable(),
        available: dj().optional().nullable()
      }),
      Gn = we({
        mute: dj(),
        deaf: dj(),
        self_mute: dj(),
        self_deaf: dj(),
        suppress: dj()
      }),
      hn = we({
        mute: dj(),
        nick: Mj(),
        user: Zn,
        voice_state: Gn,
        volume: xj()
      }),
      Vn = Un({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      yn = we({
        name: Mj(),
        type: xj(),
        url: Mj().optional().nullable(),
        created_at: xj().optional().nullable(),
        timestamps: we({
          start: xj(),
          end: xj()
        }).partial().optional().nullable(),
        application_id: Mj().optional().nullable(),
        details: Mj().optional().nullable(),
        details_url: Mj().url().optional().nullable(),
        state: Mj().optional().nullable(),
        state_url: Mj().url().optional().nullable(),
        emoji: In.optional().nullable(),
        party: we({
          id: Mj().optional().nullable(),
          size: Te(xj()).optional().nullable()
        }).optional().nullable(),
        assets: we({
          large_image: Mj().nullable(),
          large_text: Mj().nullable(),
          large_url: Mj().url().optional().nullable(),
          small_image: Mj().nullable(),
          small_text: Mj().nullable(),
          small_url: Mj().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: we({
          join: Mj(),
          match: Mj()
        }).partial().optional().nullable(),
        instance: dj().optional().nullable(),
        flags: xj().optional().nullable()
      }),
      gn = we({
        id: Mj(),
        type: Un({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: Mj(),
        deny: Mj()
      }),
      Qn = {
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
      Cn = we({
        id: Mj(),
        type: Un(Qn),
        guild_id: Mj().optional().nullable(),
        position: xj().optional().nullable(),
        permission_overwrites: Te(gn).optional().nullable(),
        name: Mj().optional().nullable(),
        topic: Mj().optional().nullable(),
        nsfw: dj().optional().nullable(),
        last_message_id: Mj().optional().nullable(),
        bitrate: xj().optional().nullable(),
        user_limit: xj().optional().nullable(),
        rate_limit_per_user: xj().optional().nullable(),
        recipients: Te(Zn).optional().nullable(),
        icon: Mj().optional().nullable(),
        owner_id: Mj().optional().nullable(),
        application_id: Mj().optional().nullable(),
        parent_id: Mj().optional().nullable(),
        last_pin_timestamp: Mj().optional().nullable()
      }),
      mn = we({
        user: Zn,
        guild_id: Mj(),
        status: Vn,
        activities: Te(yn),
        client_status: we({
          desktop: Vn,
          mobile: Vn,
          web: Vn
        }).partial()
      }),
      kn = we({
        id: Mj(),
        name: Mj(),
        color: xj(),
        hoist: dj(),
        position: xj(),
        permissions: Mj(),
        managed: dj(),
        mentionable: dj()
      }),
      sn = (we({
        id: Mj(),
        name: Mj(),
        owner_id: Mj(),
        icon: Mj().nullable(),
        icon_hash: Mj().optional().nullable(),
        splash: Mj().nullable(),
        discovery_splash: Mj().nullable(),
        owner: dj().optional().nullable(),
        permissions: Mj().optional().nullable(),
        region: Mj(),
        afk_channel_id: Mj().nullable(),
        afk_timeout: xj(),
        widget_enabled: dj().optional().nullable(),
        widget_channel_id: Mj().optional().nullable(),
        verification_level: xj(),
        default_message_notifications: xj(),
        explicit_content_filter: xj(),
        roles: Te(kn),
        emojis: Te(In),
        features: Te(Mj()),
        mfa_level: xj(),
        application_id: Mj().nullable(),
        system_channel_id: Mj().nullable(),
        system_channel_flags: xj(),
        rules_channel_id: Mj().nullable(),
        joined_at: Mj().optional().nullable(),
        large: dj().optional().nullable(),
        unavailable: dj().optional().nullable(),
        member_count: xj().optional().nullable(),
        voice_states: Te(Gn).optional().nullable(),
        members: Te(rn).optional().nullable(),
        channels: Te(Cn).optional().nullable(),
        presences: Te(mn).optional().nullable(),
        max_presences: xj().optional().nullable(),
        max_members: xj().optional().nullable(),
        vanity_url_code: Mj().nullable(),
        description: Mj().nullable(),
        banner: Mj().nullable(),
        premium_tier: xj(),
        premium_subscription_count: xj().optional().nullable(),
        preferred_locale: Mj(),
        public_updates_channel_id: Mj().nullable(),
        max_video_channel_users: xj().optional().nullable(),
        approximate_member_count: xj().optional().nullable(),
        approximate_presence_count: xj().optional().nullable()
      }), we({
        id: Mj(),
        guild_id: Mj(),
        type: xj(),
        name: Mj()
      })),
      bn = we({
        id: Mj(),
        filename: Mj(),
        size: xj(),
        url: Mj(),
        proxy_url: Mj(),
        height: xj().optional().nullable(),
        width: xj().optional().nullable()
      }),
      Mn = we({
        text: Mj(),
        icon_url: Mj().optional().nullable(),
        proxy_icon_url: Mj().optional().nullable()
      }),
      xn = we({
        url: Mj().optional().nullable(),
        proxy_url: Mj().optional().nullable(),
        height: xj().optional().nullable(),
        width: xj().optional().nullable()
      }),
      vn = xn.omit({
        proxy_url: !0
      }),
      Pn = we({
        name: Mj().optional().nullable(),
        url: Mj().optional().nullable()
      }),
      dn = we({
        name: Mj().optional().nullable(),
        url: Mj().optional().nullable(),
        icon_url: Mj().optional().nullable(),
        proxy_icon_url: Mj().optional().nullable()
      }),
      UF = we({
        name: Mj(),
        value: Mj(),
        inline: dj()
      }),
      jF = we({
        title: Mj().optional().nullable(),
        type: Mj().optional().nullable(),
        description: Mj().optional().nullable(),
        url: Mj().optional().nullable(),
        timestamp: Mj().optional().nullable(),
        color: xj().optional().nullable(),
        footer: Mn.optional().nullable(),
        image: xn.optional().nullable(),
        thumbnail: xn.optional().nullable(),
        video: vn.optional().nullable(),
        provider: Pn.optional().nullable(),
        author: dn.optional().nullable(),
        fields: Te(UF).optional().nullable()
      }),
      eF = we({
        count: xj(),
        me: dj(),
        emoji: In
      }),
      nF = we({
        type: xj(),
        party_id: Mj().optional().nullable()
      }),
      FF = we({
        id: Mj(),
        cover_image: Mj().optional().nullable(),
        description: Mj(),
        icon: Mj().optional().nullable(),
        name: Mj()
      }),
      OF = we({
        message_id: Mj().optional().nullable(),
        channel_id: Mj().optional().nullable(),
        guild_id: Mj().optional().nullable()
      }),
      pF = we({
        id: Mj(),
        channel_id: Mj(),
        guild_id: Mj().optional().nullable(),
        author: Zn.optional().nullable(),
        member: rn.optional().nullable(),
        content: Mj(),
        timestamp: Mj(),
        edited_timestamp: Mj().optional().nullable(),
        tts: dj(),
        mention_everyone: dj(),
        mentions: Te(Zn),
        mention_roles: Te(Mj()),
        mention_channels: Te(sn),
        attachments: Te(bn),
        embeds: Te(jF),
        reactions: Te(eF).optional().nullable(),
        nonce: ue([Mj(), xj()]).optional().nullable(),
        pinned: dj(),
        webhook_id: Mj().optional().nullable(),
        type: xj(),
        activity: nF.optional().nullable(),
        application: FF.optional().nullable(),
        message_reference: OF.optional().nullable(),
        flags: xj().optional().nullable(),
        stickers: Te(Oe()).optional().nullable(),
        referenced_message: Oe().optional().nullable()
      }),
      KF = we({
        id: Mj(),
        name: Mj()
      }),
      TF = we({
        type: Un({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: xj(),
        name: Mj()
      }),
      wF = we({
        type: Un({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: dj(),
        threshold: xj(),
        shortcut: Te(TF),
        delay: xj()
      }),
      qF = we({
        device_id: Mj(),
        volume: xj(),
        available_devices: Te(KF)
      }),
      uF = (we({
        type: Un({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: Mj(),
        vendor: we({
          name: Mj(),
          url: Mj()
        }),
        model: we({
          name: Mj(),
          url: Mj()
        }),
        related: Te(Mj()),
        echo_cancellation: dj().optional().nullable(),
        noise_suppression: dj().optional().nullable(),
        automatic_gain_control: dj().optional().nullable(),
        hardware_mute: dj().optional().nullable()
      }), we({
        id: Mj(),
        name: Mj(),
        type: Un({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: we({
          amount: xj(),
          currency: Mj()
        }),
        application_id: Mj(),
        flags: xj(),
        release_date: Mj().nullable()
      })),
      AF = we({
        id: Mj(),
        sku_id: Mj(),
        application_id: Mj(),
        user_id: Mj(),
        gift_code_flags: xj(),
        type: Un({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: Mj().optional().nullable(),
        branches: Te(Mj()).optional().nullable(),
        starts_at: Mj().optional().nullable(),
        ends_at: Mj().optional().nullable(),
        parent_id: Mj().optional().nullable(),
        consumed: dj().optional().nullable(),
        deleted: dj().optional().nullable(),
        gift_code_batch_id: Mj().optional().nullable()
      }),
      lF = (Un({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), Un({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      JF = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      WF = (Un(JF), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      aF = (Un(WF), "ERROR");
    var zF;
    ! function(UU) {
      UU.READY = "READY", UU.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", UU.SPEAKING_START = "SPEAKING_START", UU.SPEAKING_STOP = "SPEAKING_STOP", UU.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", UU.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", UU.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", UU.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", UU.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", UU.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", UU.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", UU.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", UU.ACTIVITY_JOIN = "ACTIVITY_JOIN", UU.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(zF || (zF = {}));
    const fF = En.extend({
        evt: Re(zF),
        nonce: Mj().nullable(),
        cmd: He(Nn),
        data: we({}).passthrough()
      }),
      tF = En.extend({
        evt: He(aF),
        data: we({
          code: xj(),
          message: Mj().optional()
        }).passthrough(),
        cmd: Re(Xn),
        nonce: Mj().nullable()
      }),
      HF = fF.extend({
        evt: Mj()
      }),
      DF = ue([fF, HF, tF]);
    const RF = {
      [zF.READY]: {
        payload: fF.extend({
          evt: He(zF.READY),
          data: we({
            v: xj(),
            config: we({
              cdn_host: Mj().optional(),
              api_endpoint: Mj(),
              environment: Mj()
            }),
            user: we({
              id: Mj(),
              username: Mj(),
              discriminator: Mj(),
              avatar: Mj().optional()
            }).optional()
          })
        })
      },
      [zF.VOICE_STATE_UPDATE]: {
        payload: fF.extend({
          evt: He(zF.VOICE_STATE_UPDATE),
          data: hn
        }),
        subscribeArgs: we({
          channel_id: Mj()
        })
      },
      [zF.SPEAKING_START]: {
        payload: fF.extend({
          evt: He(zF.SPEAKING_START),
          data: we({
            lobby_id: Mj().optional(),
            channel_id: Mj().optional(),
            user_id: Mj()
          })
        }),
        subscribeArgs: we({
          lobby_id: Mj().nullable().optional(),
          channel_id: Mj().nullable().optional()
        })
      },
      [zF.SPEAKING_STOP]: {
        payload: fF.extend({
          evt: He(zF.SPEAKING_STOP),
          data: we({
            lobby_id: Mj().optional(),
            channel_id: Mj().optional(),
            user_id: Mj()
          })
        }),
        subscribeArgs: we({
          lobby_id: Mj().nullable().optional(),
          channel_id: Mj().nullable().optional()
        })
      },
      [zF.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: fF.extend({
          evt: He(zF.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: we({
            layout_mode: Un(WF)
          })
        })
      },
      [zF.ORIENTATION_UPDATE]: {
        payload: fF.extend({
          evt: He(zF.ORIENTATION_UPDATE),
          data: we({
            screen_orientation: Un(JF),
            orientation: Re(ve)
          })
        })
      },
      [zF.CURRENT_USER_UPDATE]: {
        payload: fF.extend({
          evt: He(zF.CURRENT_USER_UPDATE),
          data: Zn
        })
      },
      [zF.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: fF.extend({
          evt: He(zF.CURRENT_GUILD_MEMBER_UPDATE),
          data: Yn
        }),
        subscribeArgs: we({
          guild_id: Mj()
        })
      },
      [zF.ENTITLEMENT_CREATE]: {
        payload: fF.extend({
          evt: He(zF.ENTITLEMENT_CREATE),
          data: we({
            entitlement: AF
          })
        })
      },
      [zF.THERMAL_STATE_UPDATE]: {
        payload: fF.extend({
          evt: He(zF.THERMAL_STATE_UPDATE),
          data: we({
            thermal_state: lF
          })
        })
      },
      [zF.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: fF.extend({
          evt: He(zF.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: we({
            participants: pn.shape.participants
          })
        })
      },
      [zF.RELATIONSHIP_UPDATE]: {
        payload: fF.extend({
          evt: He(zF.RELATIONSHIP_UPDATE),
          data: Bn
        })
      },
      [zF.ACTIVITY_JOIN]: {
        payload: fF.extend({
          evt: He(zF.ACTIVITY_JOIN),
          data: we({
            applicationId: Mj(),
            secret: Mj()
          })
        })
      },
      [zF.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: fF.extend({
          evt: He(zF.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: we({
            quest_id: Mj(),
            is_enrolled: dj(),
            enrolled_at: Mj().date()
          })
        })
      }
    };
    const LF = we({}).nullable(),
      SF = we({
        code: Mj()
      }),
      cF = we({
        guilds: Te(we({
          id: Mj(),
          name: Mj()
        }))
      }),
      NF = we({
        id: Mj(),
        name: Mj(),
        icon_url: Mj().optional(),
        members: Te(rn)
      }),
      XF = we({
        id: Mj(),
        type: Un(Qn),
        guild_id: Mj().optional().nullable(),
        name: Mj().optional().nullable(),
        topic: Mj().optional().nullable(),
        bitrate: xj().optional().nullable(),
        user_limit: xj().optional().nullable(),
        position: xj().optional().nullable(),
        voice_states: Te(hn),
        messages: Te(pF)
      }),
      oF = we({
        channels: Te(Cn)
      }),
      EF = (XF.nullable(), XF.nullable()),
      BF = XF.nullable(),
      ZF = (we({
        input: qF,
        output: qF,
        mode: wF,
        automatic_gain_control: dj(),
        echo_cancellation: dj(),
        noise_suppression: dj(),
        qos: dj(),
        silence_warning: dj(),
        deaf: dj(),
        mute: dj()
      }), we({
        evt: Mj()
      })),
      rF = we({
        shortcut: TF
      }),
      YF = yn,
      IF = we({
        skus: Te(uF)
      }),
      GF = we({
        entitlements: Te(AF)
      }),
      hF = Te(AF).nullable(),
      VF = we({
        use_interactive_pip: dj()
      }),
      yF = we({
        locale: Mj()
      }),
      iF = we({
        enabled: dj()
      }),
      gF = we({
        permissions: Pj().or(Mj())
      }),
      QF = jn(we({
        opened: dj().or(ne())
      }).default({
        opened: null
      })),
      CF = we({
        iosKeyboardResizesView: ce(dj())
      }),
      mF = En.extend({
        cmd: Re(Xn),
        evt: ne()
      });

    function kF(UU) {
      let {
        cmd: jU,
        data: eU
      } = UU;
      switch (jU) {
        case Xn.AUTHORIZE:
          return SF.parse(eU);
        case Xn.CAPTURE_SHORTCUT:
          return rF.parse(eU);
        case Xn.ENCOURAGE_HW_ACCELERATION:
          return iF.parse(eU);
        case Xn.GET_CHANNEL:
          return XF.parse(eU);
        case Xn.GET_CHANNELS:
          return oF.parse(eU);
        case Xn.GET_CHANNEL_PERMISSIONS:
          return gF.parse(eU);
        case Xn.GET_GUILD:
          return NF.parse(eU);
        case Xn.GET_GUILDS:
          return cF.parse(eU);
        case Xn.GET_PLATFORM_BEHAVIORS:
          return CF.parse(eU);
        case Xn.GET_CHANNEL:
          return XF.parse(eU);
        case Xn.SELECT_TEXT_CHANNEL:
          return BF.parse(eU);
        case Xn.SELECT_VOICE_CHANNEL:
          return EF.parse(eU);
        case Xn.SET_ACTIVITY:
          return YF.parse(eU);
        case Xn.GET_SKUS_EMBEDDED:
          return IF.parse(eU);
        case Xn.GET_ENTITLEMENTS_EMBEDDED:
          return GF.parse(eU);
        case Xn.SET_CONFIG:
          return VF.parse(eU);
        case Xn.START_PURCHASE:
          return hF.parse(eU);
        case Xn.SUBSCRIBE:
        case Xn.UNSUBSCRIBE:
          return ZF.parse(eU);
        case Xn.USER_SETTINGS_GET_LOCALE:
          return yF.parse(eU);
        case Xn.OPEN_EXTERNAL_LINK:
          return QF.parse(eU);
        case Xn.SET_ORIENTATION_LOCK_STATE:
        case Xn.SET_CERTIFIED_DEVICES:
        case Xn.SEND_ANALYTICS_EVENT:
        case Xn.OPEN_INVITE_DIALOG:
        case Xn.CAPTURE_LOG:
        case Xn.GET_SKUS:
        case Xn.GET_ENTITLEMENTS:
          return LF.parse(eU);
        case Xn.AUTHENTICATE:
        case Xn.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case Xn.GET_QUEST:
        case Xn.GET_QUEST_ENROLLMENT_STATUS:
        case Xn.GET_RELATIONSHIPS:
        case Xn.GET_USER:
        case Xn.INITIATE_IMAGE_UPLOAD:
        case Xn.INVITE_USER_EMBEDDED:
        case Xn.OPEN_SHARE_MOMENT_DIALOG:
        case Xn.QUEST_START_TIMER:
        case Xn.REQUEST_PROXY_TICKET_REFRESH:
        case Xn.SHARE_INTERACTION:
        case Xn.SHARE_LINK:
          const {
            response: UU
          } = cn[jU];
          return UU.parse(eU);
        default:
          ! function(UU, jU) {
            throw jU
          }(0, new Error(`Unrecognized command ${jU}`))
      }
    }
    we({
      frame_id: Mj(),
      platform: Re(Pe).optional().nullable()
    }), we({
      v: He(1),
      encoding: He("json").optional(),
      client_id: Mj(),
      frame_id: Mj()
    });
    const sF = we({
        code: xj(),
        message: Mj().optional()
      }),
      bF = we({
        evt: Mj().nullable(),
        nonce: Mj().nullable(),
        data: Oe().nullable(),
        cmd: Mj()
      }).passthrough();

    function MF(UU) {
      const jU = bF.parse(UU);
      return null != jU.evt ? jU.evt === aF ? tF.parse(jU) : function(UU) {
        const jU = UU.evt;
        if (!(jU in zF)) throw new Error(`Unrecognized event type ${UU.evt}`);
        return RF[jU].payload.parse(UU)
      }(DF.parse(jU)) : function(UU) {
        return Object.assign(Object.assign({}, UU), {
          data: kF(UU)
        })
      }(mF.passthrough().parse(jU))
    }

    function xF(UU, jU, eU) {
      let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const FU = En.extend({
        cmd: He(jU),
        data: eU
      });
      return async eU => {
        const OU = await UU({
          cmd: jU,
          args: eU,
          transfer: nU(eU)
        });
        return FU.parse(OU).data
      }
    }

    function vF(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const eU = cn[UU].response,
        nU = En.extend({
          cmd: He(UU),
          data: eU
        });
      return eU => async FU => {
        const OU = await eU({
          cmd: UU,
          args: FU,
          transfer: jU(FU)
        });
        return nU.parse(OU).data
      }
    }
    const PF = UU => xF(UU, Xn.AUTHORIZE, SF),
      dF = UU => xF(UU, Xn.CAPTURE_LOG, LF),
      UO = UU => xF(UU, Xn.ENCOURAGE_HW_ACCELERATION, iF),
      jO = UU => xF(UU, Xn.GET_CHANNEL, XF),
      eO = UU => xF(UU, Xn.GET_ENTITLEMENTS_EMBEDDED, GF),
      nO = UU => xF(UU, Xn.GET_SKUS_EMBEDDED, IF),
      FO = UU => xF(UU, Xn.GET_CHANNEL_PERMISSIONS, gF),
      OO = UU => xF(UU, Xn.GET_PLATFORM_BEHAVIORS, CF),
      pO = UU => xF(UU, Xn.OPEN_EXTERNAL_LINK, QF),
      KO = UU => xF(UU, Xn.OPEN_INVITE_DIALOG, LF);
    yn.Jl({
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
      type: yn.shape.type.optional(),
      instance: yn.shape.instance.optional()
    }).nullable();
    const TO = UU => xF(UU, Xn.SET_ACTIVITY, YF),
      wO = UU => xF(UU, Xn.SET_CONFIG, VF);
    const qO = UU => ({
        lock_state: UU.lock_state,
        picture_in_picture_lock_state: UU.picture_in_picture_lock_state
      }),
      uO = UU => function(UU) {
        let {
          sendCommand: jU,
          cmd: eU,
          response: nU,
          fallbackTransform: FU,
          transferTransform: OU = () => {}
        } = UU;
        const pU = En.extend({
          cmd: He(eU),
          data: nU
        });
        return async UU => {
          try {
            const nU = await jU({
              cmd: eU,
              args: UU,
              transfer: OU(UU)
            });
            return pU.parse(nU).data
          } catch (nU) {
            if (nU.code === xe.INVALID_PAYLOAD) {
              const nU = FU(UU),
                KU = await jU({
                  cmd: eU,
                  args: nU,
                  transfer: OU(nU)
                });
              return pU.parse(KU).data
            }
            throw nU
          }
        }
      }({
        sendCommand: UU,
        cmd: Xn.SET_ORIENTATION_LOCK_STATE,
        response: LF,
        fallbackTransform: qO
      }),
      AO = UU => xF(UU, Xn.START_PURCHASE, hF),
      lO = UU => xF(UU, Xn.USER_SETTINGS_GET_LOCALE, yF),
      JO = vF(Rn.AUTHENTICATE),
      WO = vF(Rn.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      aO = vF(Rn.GET_QUEST),
      zO = vF(Rn.GET_QUEST_ENROLLMENT_STATUS),
      fO = vF(Rn.GET_RELATIONSHIPS),
      tO = vF(Rn.GET_USER),
      HO = vF(Rn.INITIATE_IMAGE_UPLOAD),
      DO = vF(Rn.INVITE_USER_EMBEDDED),
      RO = vF(Rn.OPEN_SHARE_MOMENT_DIALOG),
      LO = vF(Rn.QUEST_START_TIMER),
      SO = vF(Rn.REQUEST_PROXY_TICKET_REFRESH),
      cO = vF(Rn.SHARE_INTERACTION),
      NO = vF(Rn.SHARE_LINK);
    class XO extends Error {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(jU), this.code = UU, this.message = jU, this.name = "Discord SDK Error"
      }
    }
    const oO = ["log", "warn", "debug", "info", "error"];
    var EO = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let BO;
    const ZO = new Uint8Array(16);
    const rO = [];
    for (let Rp = 0; Rp < 256; ++Rp) rO.push((Rp + 256).toString(16).slice(1));

    function YO(UU, jU, eU) {
      if (EO.randomUUID && !jU && !UU) return EO.randomUUID();
      const nU = (UU = UU || {}).random ?? UU.rng?.() ?? function() {
        if (!BO) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          BO = crypto.getRandomValues.bind(crypto)
        }
        return BO(ZO)
      }();
      if (nU.length < 16) throw new Error("Random bytes length must be >= 16");
      return nU[6] = 15 & nU[6] | 64, nU[8] = 63 & nU[8] | 128,
        function(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (rO[UU[jU + 0]] + rO[UU[jU + 1]] + rO[UU[jU + 2]] + rO[UU[jU + 3]] + "-" + rO[UU[jU + 4]] + rO[UU[jU + 5]] + "-" + rO[UU[jU + 6]] + rO[UU[jU + 7]] + "-" + rO[UU[jU + 8]] + rO[UU[jU + 9]] + "-" + rO[UU[jU + 10]] + rO[UU[jU + 11]] + rO[UU[jU + 12]] + rO[UU[jU + 13]] + rO[UU[jU + 14]] + rO[UU[jU + 15]]).toLowerCase()
        }(nU)
    }
    var IO;
    ! function(UU) {
      UU[UU.HANDSHAKE = 0] = "HANDSHAKE", UU[UU.FRAME = 1] = "FRAME", UU[UU.CLOSE = 2] = "CLOSE", UU[UU.HELLO = 3] = "HELLO"
    }(IO || (IO = {}));
    const GO = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class hO {
      getTransfer(UU) {
        var jU;
        switch (UU.cmd) {
          case Xn.SUBSCRIBE:
          case Xn.UNSUBSCRIBE:
            return;
          default:
            return null !== (jU = UU.transfer) && void 0 !== jU ? jU : void 0
        }
      }
      constructor(UU, jU) {
        var eU;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new uU, this.pendingCommands = new Map, this.sendCommand = UU => {
            var jU;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const eU = YO();
            null === (jU = this.source) || void 0 === jU || jU.postMessage([IO.FRAME, Object.assign(Object.assign({}, UU), {
              nonce: eU
            })], this.sourceOrigin, this.getTransfer(UU));
            return new Promise(((UU, jU) => {
              this.pendingCommands.set(eU, {
                resolve: UU,
                reject: jU
              })
            }))
          }, this.commands = (eU = this.sendCommand, {
            authorize: PF(eU),
            captureLog: dF(eU),
            encourageHardwareAcceleration: UO(eU),
            getChannel: jO(eU),
            getChannelPermissions: FO(eU),
            getEntitlements: eO(eU),
            getPlatformBehaviors: OO(eU),
            getSkus: nO(eU),
            openExternalLink: pO(eU),
            openInviteDialog: KO(eU),
            setActivity: TO(eU),
            setConfig: wO(eU),
            setOrientationLockState: uO(eU),
            startPurchase: AO(eU),
            userSettingsGetLocale: lO(eU),
            getInstanceConnectedParticipants: WO(eU),
            authenticate: JO(eU),
            getActivityInstanceConnectedParticipants: WO(eU),
            getQuest: aO(eU),
            getQuestEnrollmentStatus: zO(eU),
            getRelationships: fO(eU),
            getUser: tO(eU),
            initiateImageUpload: HO(eU),
            inviteUserEmbedded: DO(eU),
            openShareMomentDialog: RO(eU),
            questStartTimer: LO(eU),
            requestProxyTicketRefresh: SO(eU),
            shareInteraction: cO(eU),
            shareLink: NO(eU)
          }), this.handleMessage = UU => {
            if (!GO.has(UU.origin)) return;
            const jU = UU.data;
            if (!Array.isArray(jU)) return;
            const [eU, nU] = jU;
            switch (eU) {
              case IO.HELLO:
                return;
              case IO.CLOSE:
                return this.handleClose(nU);
              case IO.HANDSHAKE:
                return this.handleHandshake();
              case IO.FRAME:
                return this.handleFrame(nU);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = UU, this.configuration = null !== jU && void 0 !== jU ? jU : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = Pe.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const nU = new URLSearchParams(this._getSearch()),
          FU = nU.get("frame_id");
        if (!FU) throw new Error("frame_id query param is not defined");
        this.frameId = FU;
        const OU = nU.get("instance_id");
        if (!OU) throw new Error("instance_id query param is not defined");
        this.instanceId = OU;
        const pU = nU.get("platform");
        if (!pU) throw new Error("platform query param is not defined");
        if (pU !== Pe.DESKTOP && pU !== Pe.MOBILE) throw new Error(`Invalid query param "platform" of "${pU}". Valid values are "${Pe.DESKTOP}" or "${Pe.MOBILE}"`);
        this.platform = pU, this.customId = nU.get("custom_id"), this.referrerId = nU.get("referrer_id"), this.guildId = nU.get("guild_id"), this.channelId = nU.get("channel_id"), this.locationId = nU.get("location_id"), this.mobileAppVersion = nU.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var UU;
          return [null !== (UU = window.parent.opener) && void 0 !== UU ? UU : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(UU, jU) {
        var eU;
        window.removeEventListener("message", this.handleMessage);
        const nU = YO();
        null === (eU = this.source) || void 0 === eU || eU.postMessage([IO.CLOSE, {
          code: UU,
          message: jU,
          nonce: nU
        }], this.sourceOrigin)
      }
      async subscribe(UU, jU) {
        for (var eU = arguments.length, nU = new Array(eU > 2 ? eU - 2 : 0), FU = 2; FU < eU; FU++) nU[FU - 2] = arguments[FU];
        const [OU] = nU, pU = this.eventBus.listenerCount(UU), KU = this.eventBus.on(UU, jU);
        return Object.values(zF).includes(UU) && UU !== zF.READY && 0 === pU && await this.sendCommand({
          cmd: Xn.SUBSCRIBE,
          args: OU,
          evt: UU
        }), KU
      }
      async unsubscribe(UU, jU) {
        for (var eU = arguments.length, nU = new Array(eU > 2 ? eU - 2 : 0), FU = 2; FU < eU; FU++) nU[FU - 2] = arguments[FU];
        const [OU] = nU;
        return UU !== zF.READY && 1 === this.eventBus.listenerCount(UU) && await this.sendCommand({
          cmd: Xn.UNSUBSCRIBE,
          evt: UU,
          args: OU
        }), this.eventBus.off(UU, jU)
      }
      async ready() {
        this.isReady || await new Promise((UU => {
          this.eventBus.once(zF.READY, UU)
        }))
      }
      parseMajorMobileVersion() {
        if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
          return parseInt(this.mobileAppVersion.split(".")[0])
        } catch (UU) {
          return -1
        }
        return -1
      }
      handshake() {
        var UU;
        const jU = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          eU = this.parseMajorMobileVersion();
        (this.platform === Pe.DESKTOP || eU >= 250) && (jU.sdk_version = this.sdkVersion), null === (UU = this.source) || void 0 === UU || UU.postMessage([IO.HANDSHAKE, jU], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(zF.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const UU = (UU, jU) => {
          this.commands.captureLog({
            level: UU,
            message: jU
          })
        };
        oO.forEach((jU => {
          ! function(UU, jU, eU) {
            const nU = UU[jU],
              FU = UU;
            nU && (UU[jU] = function() {
              const UU = [].slice.call(arguments),
                OU = "" + UU.join(" ");
              eU(jU, OU), nU.apply(FU, UU)
            })
          }(console, jU, UU)
        }))
      }
      handleClose(UU) {
        sF.parse(UU)
      }
      handleHandshake() {}
      handleFrame(UU) {
        var jU, eU;
        let nU;
        try {
          nU = MF(UU)
        } catch (FU) {
          return console.error("Failed to parse", UU), void console.error(FU)
        }
        if ("DISPATCH" === nU.cmd) this.eventBus.emit(nU.evt, nU.data);
        else {
          if (nU.evt === aF) {
            if (null != nU.nonce) return null === (jU = this.pendingCommands.get(nU.nonce)) || void 0 === jU || jU.reject(nU.data), void this.pendingCommands.delete(nU.nonce);
            this.eventBus.emit("error", new XO(nU.data.code, nU.data.message))
          }
          if (null == nU.nonce) return void console.error("Missing nonce", UU);
          null === (eU = this.pendingCommands.get(nU.nonce)) || void 0 === eU || eU.resolve(nU), this.pendingCommands.delete(nU.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var VO, yO = 1e9,
      iO = !0,
      gO = "[DecimalError] ",
      QO = gO + "Invalid argument: ",
      CO = gO + "Exponent out of range: ",
      mO = Math.floor,
      kO = Math.pow,
      sO = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      bO = 1e7,
      MO = 9007199254740991,
      xO = mO(1286742750677284.5),
      vO = {};

    function PO(UU, jU) {
      var eU, nU, FU, OU, pU, KU, TU, wU, qU = UU.constructor,
        uU = qU.precision;
      if (!UU.s || !jU.s) return jU.s || (jU = new qU(UU)), iO ? Tp(jU, uU) : jU;
      if (TU = UU.d, wU = jU.d, pU = UU.e, FU = jU.e, TU = TU.slice(), OU = pU - FU) {
        for (OU < 0 ? (nU = TU, OU = -OU, KU = wU.length) : (nU = wU, FU = pU, KU = TU.length), OU > (KU = (pU = Math.ceil(uU / 7)) > KU ? pU + 1 : KU + 1) && (OU = KU, nU.length = 1), nU.reverse(); OU--;) nU.push(0);
        nU.reverse()
      }
      for ((KU = TU.length) - (OU = wU.length) < 0 && (OU = KU, nU = wU, wU = TU, TU = nU), eU = 0; OU;) eU = (TU[--OU] = TU[OU] + wU[OU] + eU) / bO | 0, TU[OU] %= bO;
      for (eU && (TU.unshift(eU), ++FU), KU = TU.length; 0 == TU[--KU];) TU.pop();
      return jU.d = TU, jU.e = FU, iO ? Tp(jU, uU) : jU
    }

    function dO(UU, jU, eU) {
      if (UU !== ~~UU || UU < jU || UU > eU) throw Error(QO + UU)
    }

    function Up(UU) {
      var jU, eU, nU, FU = UU.length - 1,
        OU = "",
        pU = UU[0];
      if (FU > 0) {
        for (OU += pU, jU = 1; jU < FU; jU++)(eU = 7 - (nU = UU[jU] + "").length) && (OU += Op(eU)), OU += nU;
        (eU = 7 - (nU = (pU = UU[jU]) + "").length) && (OU += Op(eU))
      } else if (0 === pU) return "0";
      for (; pU % 10 === 0;) pU /= 10;
      return OU + pU
    }
    vO.absoluteValue = vO.abs = function() {
      var UU = new this.constructor(this);
      return UU.s && (UU.s = 1), UU
    }, vO.comparedTo = vO.cmp = function(UU) {
      var jU, eU, nU, FU, OU = this;
      if (UU = new OU.constructor(UU), OU.s !== UU.s) return OU.s || -UU.s;
      if (OU.e !== UU.e) return OU.e > UU.e ^ OU.s < 0 ? 1 : -1;
      for (jU = 0, eU = (nU = OU.d.length) < (FU = UU.d.length) ? nU : FU; jU < eU; ++jU)
        if (OU.d[jU] !== UU.d[jU]) return OU.d[jU] > UU.d[jU] ^ OU.s < 0 ? 1 : -1;
      return nU === FU ? 0 : nU > FU ^ OU.s < 0 ? 1 : -1
    }, vO.decimalPlaces = vO.dp = function() {
      var UU = this,
        jU = UU.d.length - 1,
        eU = 7 * (jU - UU.e);
      if (jU = UU.d[jU])
        for (; jU % 10 == 0; jU /= 10) eU--;
      return eU < 0 ? 0 : eU
    }, vO.dividedBy = vO.div = function(UU) {
      return jp(this, new this.constructor(UU))
    }, vO.dividedToIntegerBy = vO.idiv = function(UU) {
      var jU = this.constructor;
      return Tp(jp(this, new jU(UU), 0, 1), jU.precision)
    }, vO.equals = vO.eq = function(UU) {
      return !this.cmp(UU)
    }, vO.exponent = function() {
      return np(this)
    }, vO.greaterThan = vO.gt = function(UU) {
      return this.cmp(UU) > 0
    }, vO.greaterThanOrEqualTo = vO.gte = function(UU) {
      return this.cmp(UU) >= 0
    }, vO.isInteger = vO.isint = function() {
      return this.e > this.d.length - 2
    }, vO.isNegative = vO.isneg = function() {
      return this.s < 0
    }, vO.isPositive = vO.ispos = function() {
      return this.s > 0
    }, vO.isZero = function() {
      return 0 === this.s
    }, vO.lessThan = vO.lt = function(UU) {
      return this.cmp(UU) < 0
    }, vO.lessThanOrEqualTo = vO.lte = function(UU) {
      return this.cmp(UU) < 1
    }, vO.logarithm = vO.log = function(UU) {
      var jU, eU = this,
        nU = eU.constructor,
        FU = nU.precision,
        OU = FU + 5;
      if (void 0 === UU) UU = new nU(10);
      else if ((UU = new nU(UU)).s < 1 || UU.eq(VO)) throw Error(gO + "NaN");
      if (eU.s < 1) throw Error(gO + (eU.s ? "NaN" : "-Infinity"));
      return eU.eq(VO) ? new nU(0) : (iO = !1, jU = jp(pp(eU, OU), pp(UU, OU), OU), iO = !0, Tp(jU, FU))
    }, vO.minus = vO.sub = function(UU) {
      var jU = this;
      return UU = new jU.constructor(UU), jU.s == UU.s ? wp(jU, UU) : PO(jU, (UU.s = -UU.s, UU))
    }, vO.modulo = vO.mod = function(UU) {
      var jU, eU = this,
        nU = eU.constructor,
        FU = nU.precision;
      if (!(UU = new nU(UU)).s) throw Error(gO + "NaN");
      return eU.s ? (iO = !1, jU = jp(eU, UU, 0, 1).times(UU), iO = !0, eU.minus(jU)) : Tp(new nU(eU), FU)
    }, vO.naturalExponential = vO.exp = function() {
      return ep(this)
    }, vO.naturalLogarithm = vO.ln = function() {
      return pp(this)
    }, vO.negated = vO.neg = function() {
      var UU = new this.constructor(this);
      return UU.s = -UU.s || 0, UU
    }, vO.plus = vO.add = function(UU) {
      var jU = this;
      return UU = new jU.constructor(UU), jU.s == UU.s ? PO(jU, UU) : wp(jU, (UU.s = -UU.s, UU))
    }, vO.precision = vO.sd = function(UU) {
      var jU, eU, nU, FU = this;
      if (void 0 !== UU && UU !== !!UU && 1 !== UU && 0 !== UU) throw Error(QO + UU);
      if (jU = np(FU) + 1, eU = 7 * (nU = FU.d.length - 1) + 1, nU = FU.d[nU]) {
        for (; nU % 10 == 0; nU /= 10) eU--;
        for (nU = FU.d[0]; nU >= 10; nU /= 10) eU++
      }
      return UU && jU > eU ? jU : eU
    }, vO.squareRoot = vO.sqrt = function() {
      var UU, jU, eU, nU, FU, OU, pU, KU = this,
        TU = KU.constructor;
      if (KU.s < 1) {
        if (!KU.s) return new TU(0);
        throw Error(gO + "NaN")
      }
      for (UU = np(KU), iO = !1, 0 == (FU = Math.sqrt(+KU)) || FU == 1 / 0 ? (((jU = Up(KU.d)).length + UU) % 2 == 0 && (jU += "0"), FU = Math.sqrt(jU), UU = mO((UU + 1) / 2) - (UU < 0 || UU % 2), nU = new TU(jU = FU == 1 / 0 ? "5e" + UU : (jU = FU.toExponential()).slice(0, jU.indexOf("e") + 1) + UU)) : nU = new TU(FU.toString()), FU = pU = (eU = TU.precision) + 3;;)
        if (nU = (OU = nU).plus(jp(KU, OU, pU + 2)).times(.5), Up(OU.d).slice(0, pU) === (jU = Up(nU.d)).slice(0, pU)) {
          if (jU = jU.slice(pU - 3, pU + 1), FU == pU && "4999" == jU) {
            if (Tp(OU, eU + 1, 0), OU.times(OU).eq(KU)) {
              nU = OU;
              break
            }
          } else if ("9999" != jU) break;
          pU += 4
        } return iO = !0, Tp(nU, eU)
    }, vO.times = vO.mul = function(UU) {
      var jU, eU, nU, FU, OU, pU, KU, TU, wU, qU = this,
        uU = qU.constructor,
        AU = qU.d,
        lU = (UU = new uU(UU)).d;
      if (!qU.s || !UU.s) return new uU(0);
      for (UU.s *= qU.s, eU = qU.e + UU.e, (TU = AU.length) < (wU = lU.length) && (OU = AU, AU = lU, lU = OU, pU = TU, TU = wU, wU = pU), OU = [], nU = pU = TU + wU; nU--;) OU.push(0);
      for (nU = wU; --nU >= 0;) {
        for (jU = 0, FU = TU + nU; FU > nU;) KU = OU[FU] + lU[nU] * AU[FU - nU - 1] + jU, OU[FU--] = KU % bO | 0, jU = KU / bO | 0;
        OU[FU] = (OU[FU] + jU) % bO | 0
      }
      for (; !OU[--pU];) OU.pop();
      return jU ? ++eU : OU.shift(), UU.d = OU, UU.e = eU, iO ? Tp(UU, uU.precision) : UU
    }, vO.toDecimalPlaces = vO.todp = function(UU, jU) {
      var eU = this,
        nU = eU.constructor;
      return eU = new nU(eU), void 0 === UU ? eU : (dO(UU, 0, yO), void 0 === jU ? jU = nU.rounding : dO(jU, 0, 8), Tp(eU, UU + np(eU) + 1, jU))
    }, vO.toExponential = function(UU, jU) {
      var eU, nU = this,
        FU = nU.constructor;
      return void 0 === UU ? eU = qp(nU, !0) : (dO(UU, 0, yO), void 0 === jU ? jU = FU.rounding : dO(jU, 0, 8), eU = qp(nU = Tp(new FU(nU), UU + 1, jU), !0, UU + 1)), eU
    }, vO.toFixed = function(UU, jU) {
      var eU, nU, FU = this,
        OU = FU.constructor;
      return void 0 === UU ? qp(FU) : (dO(UU, 0, yO), void 0 === jU ? jU = OU.rounding : dO(jU, 0, 8), eU = qp((nU = Tp(new OU(FU), UU + np(FU) + 1, jU)).abs(), !1, UU + np(nU) + 1), FU.isneg() && !FU.isZero() ? "-" + eU : eU)
    }, vO.toInteger = vO.toint = function() {
      var UU = this,
        jU = UU.constructor;
      return Tp(new jU(UU), np(UU) + 1, jU.rounding)
    }, vO.toNumber = function() {
      return +this
    }, vO.toPower = vO.pow = function(UU) {
      var jU, eU, nU, FU, OU, pU, KU = this,
        TU = KU.constructor,
        wU = +(UU = new TU(UU));
      if (!UU.s) return new TU(VO);
      if (!(KU = new TU(KU)).s) {
        if (UU.s < 1) throw Error(gO + "Infinity");
        return KU
      }
      if (KU.eq(VO)) return KU;
      if (nU = TU.precision, UU.eq(VO)) return Tp(KU, nU);
      if (pU = (jU = UU.e) >= (eU = UU.d.length - 1), OU = KU.s, pU) {
        if ((eU = wU < 0 ? -wU : wU) <= MO) {
          for (FU = new TU(VO), jU = Math.ceil(nU / 7 + 4), iO = !1; eU % 2 && Ap((FU = FU.times(KU)).d, jU), 0 !== (eU = mO(eU / 2));) Ap((KU = KU.times(KU)).d, jU);
          return iO = !0, UU.s < 0 ? new TU(VO).div(FU) : Tp(FU, nU)
        }
      } else if (OU < 0) throw Error(gO + "NaN");
      return OU = OU < 0 && 1 & UU.d[Math.max(jU, eU)] ? -1 : 1, KU.s = 1, iO = !1, FU = UU.times(pp(KU, nU + 12)), iO = !0, (FU = ep(FU)).s = OU, FU
    }, vO.toPrecision = function(UU, jU) {
      var eU, nU, FU = this,
        OU = FU.constructor;
      return void 0 === UU ? nU = qp(FU, (eU = np(FU)) <= OU.toExpNeg || eU >= OU.toExpPos) : (dO(UU, 1, yO), void 0 === jU ? jU = OU.rounding : dO(jU, 0, 8), nU = qp(FU = Tp(new OU(FU), UU, jU), UU <= (eU = np(FU)) || eU <= OU.toExpNeg, UU)), nU
    }, vO.toSignificantDigits = vO.tosd = function(UU, jU) {
      var eU = this.constructor;
      return void 0 === UU ? (UU = eU.precision, jU = eU.rounding) : (dO(UU, 1, yO), void 0 === jU ? jU = eU.rounding : dO(jU, 0, 8)), Tp(new eU(this), UU, jU)
    }, vO.toString = vO.valueOf = vO.val = vO.toJSON = vO[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var UU = this,
        jU = np(UU),
        eU = UU.constructor;
      return qp(UU, jU <= eU.toExpNeg || jU >= eU.toExpPos)
    };
    var jp = function() {
      function UU(UU, jU) {
        var eU, nU = 0,
          FU = UU.length;
        for (UU = UU.slice(); FU--;) eU = UU[FU] * jU + nU, UU[FU] = eU % bO | 0, nU = eU / bO | 0;
        return nU && UU.unshift(nU), UU
      }

      function jU(UU, jU, eU, nU) {
        var FU, OU;
        if (eU != nU) OU = eU > nU ? 1 : -1;
        else
          for (FU = OU = 0; FU < eU; FU++)
            if (UU[FU] != jU[FU]) {
              OU = UU[FU] > jU[FU] ? 1 : -1;
              break
            } return OU
      }

      function eU(UU, jU, eU) {
        for (var nU = 0; eU--;) UU[eU] -= nU, nU = UU[eU] < jU[eU] ? 1 : 0, UU[eU] = nU * bO + UU[eU] - jU[eU];
        for (; !UU[0] && UU.length > 1;) UU.shift()
      }
      return function(nU, FU, OU, pU) {
        var KU, TU, wU, qU, uU, AU, lU, JU, WU, aU, zU, fU, tU, HU, DU, RU, LU, SU, cU = nU.constructor,
          NU = nU.s == FU.s ? 1 : -1,
          XU = nU.d,
          oU = FU.d;
        if (!nU.s) return new cU(nU);
        if (!FU.s) throw Error(gO + "Division by zero");
        for (TU = nU.e - FU.e, LU = oU.length, DU = XU.length, JU = (lU = new cU(NU)).d = [], wU = 0; oU[wU] == (XU[wU] || 0);) ++wU;
        if (oU[wU] > (XU[wU] || 0) && --TU, (fU = null == OU ? OU = cU.precision : pU ? OU + (np(nU) - np(FU)) + 1 : OU) < 0) return new cU(0);
        if (fU = fU / 7 + 2 | 0, wU = 0, 1 == LU)
          for (qU = 0, oU = oU[0], fU++;
            (wU < DU || qU) && fU--; wU++) tU = qU * bO + (XU[wU] || 0), JU[wU] = tU / oU | 0, qU = tU % oU | 0;
        else {
          for ((qU = bO / (oU[0] + 1) | 0) > 1 && (oU = UU(oU, qU), XU = UU(XU, qU), LU = oU.length, DU = XU.length), HU = LU, aU = (WU = XU.slice(0, LU)).length; aU < LU;) WU[aU++] = 0;
          (SU = oU.slice()).unshift(0), RU = oU[0], oU[1] >= bO / 2 && ++RU;
          do {
            qU = 0, (KU = jU(oU, WU, LU, aU)) < 0 ? (zU = WU[0], LU != aU && (zU = zU * bO + (WU[1] || 0)), (qU = zU / RU | 0) > 1 ? (qU >= bO && (qU = bO - 1), 1 == (KU = jU(uU = UU(oU, qU), WU, AU = uU.length, aU = WU.length)) && (qU--, eU(uU, LU < AU ? SU : oU, AU))) : (0 == qU && (KU = qU = 1), uU = oU.slice()), (AU = uU.length) < aU && uU.unshift(0), eU(WU, uU, aU), -1 == KU && (KU = jU(oU, WU, LU, aU = WU.length)) < 1 && (qU++, eU(WU, LU < aU ? SU : oU, aU)), aU = WU.length) : 0 === KU && (qU++, WU = [0]), JU[wU++] = qU, KU && WU[0] ? WU[aU++] = XU[HU] || 0 : (WU = [XU[HU]], aU = 1)
          } while ((HU++ < DU || void 0 !== WU[0]) && fU--)
        }
        return JU[0] || JU.shift(), lU.e = TU, Tp(lU, pU ? OU + np(lU) + 1 : OU)
      }
    }();

    function ep(UU, jU) {
      var eU, nU, FU, OU, pU, KU = 0,
        TU = 0,
        wU = UU.constructor,
        qU = wU.precision;
      if (np(UU) > 16) throw Error(CO + np(UU));
      if (!UU.s) return new wU(VO);
      for (null == jU ? (iO = !1, pU = qU) : pU = jU, OU = new wU(.03125); UU.abs().gte(.1);) UU = UU.times(OU), TU += 5;
      for (pU += Math.log(kO(2, TU)) / Math.LN10 * 2 + 5 | 0, eU = nU = FU = new wU(VO), wU.precision = pU;;) {
        if (nU = Tp(nU.times(UU), pU), eU = eU.times(++KU), Up((OU = FU.plus(jp(nU, eU, pU))).d).slice(0, pU) === Up(FU.d).slice(0, pU)) {
          for (; TU--;) FU = Tp(FU.times(FU), pU);
          return wU.precision = qU, null == jU ? (iO = !0, Tp(FU, qU)) : FU
        }
        FU = OU
      }
    }

    function np(UU) {
      for (var jU = 7 * UU.e, eU = UU.d[0]; eU >= 10; eU /= 10) jU++;
      return jU
    }

    function Fp(UU, jU, eU) {
      if (jU > UU.LN10.sd()) throw iO = !0, eU && (UU.precision = eU), Error(gO + "LN10 precision limit exceeded");
      return Tp(new UU(UU.LN10), jU)
    }

    function Op(UU) {
      for (var jU = ""; UU--;) jU += "0";
      return jU
    }

    function pp(UU, jU) {
      var eU, nU, FU, OU, pU, KU, TU, wU, qU, uU = 1,
        AU = UU,
        lU = AU.d,
        JU = AU.constructor,
        WU = JU.precision;
      if (AU.s < 1) throw Error(gO + (AU.s ? "NaN" : "-Infinity"));
      if (AU.eq(VO)) return new JU(0);
      if (null == jU ? (iO = !1, wU = WU) : wU = jU, AU.eq(10)) return null == jU && (iO = !0), Fp(JU, wU);
      if (wU += 10, JU.precision = wU, nU = (eU = Up(lU)).charAt(0), OU = np(AU), !(Math.abs(OU) < 15e14)) return TU = Fp(JU, wU + 2, WU).times(OU + ""), AU = pp(new JU(nU + "." + eU.slice(1)), wU - 10).plus(TU), JU.precision = WU, null == jU ? (iO = !0, Tp(AU, WU)) : AU;
      for (; nU < 7 && 1 != nU || 1 == nU && eU.charAt(1) > 3;) nU = (eU = Up((AU = AU.times(UU)).d)).charAt(0), uU++;
      for (OU = np(AU), nU > 1 ? (AU = new JU("0." + eU), OU++) : AU = new JU(nU + "." + eU.slice(1)), KU = pU = AU = jp(AU.minus(VO), AU.plus(VO), wU), qU = Tp(AU.times(AU), wU), FU = 3;;) {
        if (pU = Tp(pU.times(qU), wU), Up((TU = KU.plus(jp(pU, new JU(FU), wU))).d).slice(0, wU) === Up(KU.d).slice(0, wU)) return KU = KU.times(2), 0 !== OU && (KU = KU.plus(Fp(JU, wU + 2, WU).times(OU + ""))), KU = jp(KU, new JU(uU), wU), JU.precision = WU, null == jU ? (iO = !0, Tp(KU, WU)) : KU;
        KU = TU, FU += 2
      }
    }

    function Kp(UU, jU) {
      var eU, nU, FU;
      for ((eU = jU.indexOf(".")) > -1 && (jU = jU.replace(".", "")), (nU = jU.search(/e/i)) > 0 ? (eU < 0 && (eU = nU), eU += +jU.slice(nU + 1), jU = jU.substring(0, nU)) : eU < 0 && (eU = jU.length), nU = 0; 48 === jU.charCodeAt(nU);) ++nU;
      for (FU = jU.length; 48 === jU.charCodeAt(FU - 1);) --FU;
      if (jU = jU.slice(nU, FU)) {
        if (FU -= nU, eU = eU - nU - 1, UU.e = mO(eU / 7), UU.d = [], nU = (eU + 1) % 7, eU < 0 && (nU += 7), nU < FU) {
          for (nU && UU.d.push(+jU.slice(0, nU)), FU -= 7; nU < FU;) UU.d.push(+jU.slice(nU, nU += 7));
          nU = 7 - (jU = jU.slice(nU)).length
        } else nU -= FU;
        for (; nU--;) jU += "0";
        if (UU.d.push(+jU), iO && (UU.e > xO || UU.e < -xO)) throw Error(CO + eU)
      } else UU.s = 0, UU.e = 0, UU.d = [0];
      return UU
    }

    function Tp(UU, jU, eU) {
      var nU, FU, OU, pU, KU, TU, wU, qU, uU = UU.d;
      for (pU = 1, OU = uU[0]; OU >= 10; OU /= 10) pU++;
      if ((nU = jU - pU) < 0) nU += 7, FU = jU, wU = uU[qU = 0];
      else {
        if ((qU = Math.ceil((nU + 1) / 7)) >= (OU = uU.length)) return UU;
        for (wU = OU = uU[qU], pU = 1; OU >= 10; OU /= 10) pU++;
        FU = (nU %= 7) - 7 + pU
      }
      if (void 0 !== eU && (KU = wU / (OU = kO(10, pU - FU - 1)) % 10 | 0, TU = jU < 0 || void 0 !== uU[qU + 1] || wU % OU, TU = eU < 4 ? (KU || TU) && (0 == eU || eU == (UU.s < 0 ? 3 : 2)) : KU > 5 || 5 == KU && (4 == eU || TU || 6 == eU && (nU > 0 ? FU > 0 ? wU / kO(10, pU - FU) : 0 : uU[qU - 1]) % 10 & 1 || eU == (UU.s < 0 ? 8 : 7))), jU < 1 || !uU[0]) return TU ? (OU = np(UU), uU.length = 1, jU = jU - OU - 1, uU[0] = kO(10, (7 - jU % 7) % 7), UU.e = mO(-jU / 7) || 0) : (uU.length = 1, uU[0] = UU.e = UU.s = 0), UU;
      if (0 == nU ? (uU.length = qU, OU = 1, qU--) : (uU.length = qU + 1, OU = kO(10, 7 - nU), uU[qU] = FU > 0 ? (wU / kO(10, pU - FU) % kO(10, FU) | 0) * OU : 0), TU)
        for (;;) {
          if (0 == qU) {
            (uU[0] += OU) == bO && (uU[0] = 1, ++UU.e);
            break
          }
          if (uU[qU] += OU, uU[qU] != bO) break;
          uU[qU--] = 0, OU = 1
        }
      for (nU = uU.length; 0 === uU[--nU];) uU.pop();
      if (iO && (UU.e > xO || UU.e < -xO)) throw Error(CO + np(UU));
      return UU
    }

    function wp(UU, jU) {
      var eU, nU, FU, OU, pU, KU, TU, wU, qU, uU, AU = UU.constructor,
        lU = AU.precision;
      if (!UU.s || !jU.s) return jU.s ? jU.s = -jU.s : jU = new AU(UU), iO ? Tp(jU, lU) : jU;
      if (TU = UU.d, uU = jU.d, nU = jU.e, wU = UU.e, TU = TU.slice(), pU = wU - nU) {
        for ((qU = pU < 0) ? (eU = TU, pU = -pU, KU = uU.length) : (eU = uU, nU = wU, KU = TU.length), pU > (FU = Math.max(Math.ceil(lU / 7), KU) + 2) && (pU = FU, eU.length = 1), eU.reverse(), FU = pU; FU--;) eU.push(0);
        eU.reverse()
      } else {
        for ((qU = (FU = TU.length) < (KU = uU.length)) && (KU = FU), FU = 0; FU < KU; FU++)
          if (TU[FU] != uU[FU]) {
            qU = TU[FU] < uU[FU];
            break
          } pU = 0
      }
      for (qU && (eU = TU, TU = uU, uU = eU, jU.s = -jU.s), KU = TU.length, FU = uU.length - KU; FU > 0; --FU) TU[KU++] = 0;
      for (FU = uU.length; FU > pU;) {
        if (TU[--FU] < uU[FU]) {
          for (OU = FU; OU && 0 === TU[--OU];) TU[OU] = bO - 1;
          --TU[OU], TU[FU] += bO
        }
        TU[FU] -= uU[FU]
      }
      for (; 0 === TU[--KU];) TU.pop();
      for (; 0 === TU[0]; TU.shift()) --nU;
      return TU[0] ? (jU.d = TU, jU.e = nU, iO ? Tp(jU, lU) : jU) : new AU(0)
    }

    function qp(UU, jU, eU) {
      var nU, FU = np(UU),
        OU = Up(UU.d),
        pU = OU.length;
      return jU ? (eU && (nU = eU - pU) > 0 ? OU = OU.charAt(0) + "." + OU.slice(1) + Op(nU) : pU > 1 && (OU = OU.charAt(0) + "." + OU.slice(1)), OU = OU + (FU < 0 ? "e" : "e+") + FU) : FU < 0 ? (OU = "0." + Op(-FU - 1) + OU, eU && (nU = eU - pU) > 0 && (OU += Op(nU))) : FU >= pU ? (OU += Op(FU + 1 - pU), eU && (nU = eU - FU - 1) > 0 && (OU = OU + "." + Op(nU))) : ((nU = FU + 1) < pU && (OU = OU.slice(0, nU) + "." + OU.slice(nU)), eU && (nU = eU - pU) > 0 && (FU + 1 === pU && (OU += "."), OU += Op(nU))), UU.s < 0 ? "-" + OU : OU
    }

    function Ap(UU, jU) {
      if (UU.length > jU) return UU.length = jU, !0
    }

    function lp(UU) {
      if (!UU || "object" !== typeof UU) throw Error(gO + "Object expected");
      var jU, eU, nU, FU = ["precision", 1, yO, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (jU = 0; jU < FU.length; jU += 3)
        if (void 0 !== (nU = UU[eU = FU[jU]])) {
          if (!(mO(nU) === nU && nU >= FU[jU + 1] && nU <= FU[jU + 2])) throw Error(QO + eU + ": " + nU);
          this[eU] = nU
        } if (void 0 !== (nU = UU[eU = "LN10"])) {
        if (nU != Math.LN10) throw Error(QO + eU + ": " + nU);
        this[eU] = new this(nU)
      }
      return this
    }
    var Jp = function UU(jU) {
      var eU, nU, FU;

      function OU(UU) {
        var jU = this;
        if (!(jU instanceof OU)) return new OU(UU);
        if (jU.constructor = OU, UU instanceof OU) return jU.s = UU.s, jU.e = UU.e, void(jU.d = (UU = UU.d) ? UU.slice() : UU);
        if ("number" === typeof UU) {
          if (0 * UU !== 0) throw Error(QO + UU);
          if (UU > 0) jU.s = 1;
          else {
            if (!(UU < 0)) return jU.s = 0, jU.e = 0, void(jU.d = [0]);
            UU = -UU, jU.s = -1
          }
          return UU === ~~UU && UU < 1e7 ? (jU.e = 0, void(jU.d = [UU])) : Kp(jU, UU.toString())
        }
        if ("string" !== typeof UU) throw Error(QO + UU);
        if (45 === UU.charCodeAt(0) ? (UU = UU.slice(1), jU.s = -1) : jU.s = 1, !sO.test(UU)) throw Error(QO + UU);
        Kp(jU, UU)
      }
      if (OU.prototype = vO, OU.ROUND_UP = 0, OU.ROUND_DOWN = 1, OU.ROUND_CEIL = 2, OU.ROUND_FLOOR = 3, OU.ROUND_HALF_UP = 4, OU.ROUND_HALF_DOWN = 5, OU.ROUND_HALF_EVEN = 6, OU.ROUND_HALF_CEIL = 7, OU.ROUND_HALF_FLOOR = 8, OU.clone = UU, OU.config = OU.set = lp, void 0 === jU && (jU = {}), jU)
        for (FU = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], eU = 0; eU < FU.length;) jU.hasOwnProperty(nU = FU[eU++]) || (jU[nU] = this[nU]);
      return OU.config(jU), OU
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    VO = new Jp(1);
    var Wp, ap = Jp;
    ! function(UU) {
      UU.AED = "aed", UU.AFN = "afn", UU.ALL = "all", UU.AMD = "amd", UU.ANG = "ang", UU.AOA = "aoa", UU.ARS = "ars", UU.AUD = "aud", UU.AWG = "awg", UU.AZN = "azn", UU.BAM = "bam", UU.BBD = "bbd", UU.BDT = "bdt", UU.BGN = "bgn", UU.BHD = "bhd", UU.BIF = "bif", UU.BMD = "bmd", UU.BND = "bnd", UU.BOB = "bob", UU.BOV = "bov", UU.BRL = "brl", UU.BSD = "bsd", UU.BTN = "btn", UU.BWP = "bwp", UU.BYN = "byn", UU.BYR = "byr", UU.BZD = "bzd", UU.CAD = "cad", UU.CDF = "cdf", UU.CHE = "che", UU.CHF = "chf", UU.CHW = "chw", UU.CLF = "clf", UU.CLP = "clp", UU.CNY = "cny", UU.COP = "cop", UU.COU = "cou", UU.CRC = "crc", UU.CUC = "cuc", UU.CUP = "cup", UU.CVE = "cve", UU.CZK = "czk", UU.DJF = "djf", UU.DKK = "dkk", UU.DOP = "dop", UU.DZD = "dzd", UU.EGP = "egp", UU.ERN = "ern", UU.ETB = "etb", UU.EUR = "eur", UU.FJD = "fjd", UU.FKP = "fkp", UU.GBP = "gbp", UU.GEL = "gel", UU.GHS = "ghs", UU.GIP = "gip", UU.GMD = "gmd", UU.GNF = "gnf", UU.GTQ = "gtq", UU.GYD = "gyd", UU.HKD = "hkd", UU.HNL = "hnl", UU.HRK = "hrk", UU.HTG = "htg", UU.HUF = "huf", UU.IDR = "idr", UU.ILS = "ils", UU.INR = "inr", UU.IQD = "iqd", UU.IRR = "irr", UU.ISK = "isk", UU.JMD = "jmd", UU.JOD = "jod", UU.JPY = "jpy", UU.KES = "kes", UU.KGS = "kgs", UU.KHR = "khr", UU.KMF = "kmf", UU.KPW = "kpw", UU.KRW = "krw", UU.KWD = "kwd", UU.KYD = "kyd", UU.KZT = "kzt", UU.LAK = "lak", UU.LBP = "lbp", UU.LKR = "lkr", UU.LRD = "lrd", UU.LSL = "lsl", UU.LTL = "ltl", UU.LVL = "lvl", UU.LYD = "lyd", UU.MAD = "mad", UU.MDL = "mdl", UU.MGA = "mga", UU.MKD = "mkd", UU.MMK = "mmk", UU.MNT = "mnt", UU.MOP = "mop", UU.MRO = "mro", UU.MUR = "mur", UU.MVR = "mvr", UU.MWK = "mwk", UU.MXN = "mxn", UU.MXV = "mxv", UU.MYR = "myr", UU.MZN = "mzn", UU.NAD = "nad", UU.NGN = "ngn", UU.NIO = "nio", UU.NOK = "nok", UU.NPR = "npr", UU.NZD = "nzd", UU.OMR = "omr", UU.PAB = "pab", UU.PEN = "pen", UU.PGK = "pgk", UU.PHP = "php", UU.PKR = "pkr", UU.PLN = "pln", UU.PYG = "pyg", UU.QAR = "qar", UU.RON = "ron", UU.RSD = "rsd", UU.RUB = "rub", UU.RWF = "rwf", UU.SAR = "sar", UU.SBD = "sbd", UU.SCR = "scr", UU.SDG = "sdg", UU.SEK = "sek", UU.SGD = "sgd", UU.SHP = "shp", UU.SLL = "sll", UU.SOS = "sos", UU.SRD = "srd", UU.SSP = "ssp", UU.STD = "std", UU.SVC = "svc", UU.SYP = "syp", UU.SZL = "szl", UU.THB = "thb", UU.TJS = "tjs", UU.TMT = "tmt", UU.TND = "tnd", UU.TOP = "top", UU.TRY = "try", UU.TTD = "ttd", UU.TWD = "twd", UU.TZS = "tzs", UU.UAH = "uah", UU.UGX = "ugx", UU.USD = "usd", UU.USN = "usn", UU.USS = "uss", UU.UYI = "uyi", UU.UYU = "uyu", UU.UZS = "uzs", UU.VEF = "vef", UU.VND = "vnd", UU.VUV = "vuv", UU.WST = "wst", UU.XAF = "xaf", UU.XAG = "xag", UU.XAU = "xau", UU.XBA = "xba", UU.XBB = "xbb", UU.XBC = "xbc", UU.XBD = "xbd", UU.XCD = "xcd", UU.XDR = "xdr", UU.XFU = "xfu", UU.XOF = "xof", UU.XPD = "xpd", UU.XPF = "xpf", UU.XPT = "xpt", UU.XSU = "xsu", UU.XTS = "xts", UU.XUA = "xua", UU.YER = "yer", UU.ZAR = "zar", UU.ZMW = "zmw", UU.ZWL = "zwl"
    }(Wp || (Wp = {}));
    const zp = {
      [Wp.AED]: 2,
      [Wp.AFN]: 2,
      [Wp.ALL]: 2,
      [Wp.AMD]: 2,
      [Wp.ANG]: 2,
      [Wp.AOA]: 2,
      [Wp.ARS]: 2,
      [Wp.AUD]: 2,
      [Wp.AWG]: 2,
      [Wp.AZN]: 2,
      [Wp.BAM]: 2,
      [Wp.BBD]: 2,
      [Wp.BDT]: 2,
      [Wp.BGN]: 2,
      [Wp.BHD]: 3,
      [Wp.BIF]: 0,
      [Wp.BMD]: 2,
      [Wp.BND]: 2,
      [Wp.BOB]: 2,
      [Wp.BOV]: 2,
      [Wp.BRL]: 2,
      [Wp.BSD]: 2,
      [Wp.BTN]: 2,
      [Wp.BWP]: 2,
      [Wp.BYR]: 0,
      [Wp.BYN]: 2,
      [Wp.BZD]: 2,
      [Wp.CAD]: 2,
      [Wp.CDF]: 2,
      [Wp.CHE]: 2,
      [Wp.CHF]: 2,
      [Wp.CHW]: 2,
      [Wp.CLF]: 0,
      [Wp.CLP]: 0,
      [Wp.CNY]: 2,
      [Wp.COP]: 2,
      [Wp.COU]: 2,
      [Wp.CRC]: 2,
      [Wp.CUC]: 2,
      [Wp.CUP]: 2,
      [Wp.CVE]: 2,
      [Wp.CZK]: 2,
      [Wp.DJF]: 0,
      [Wp.DKK]: 2,
      [Wp.DOP]: 2,
      [Wp.DZD]: 2,
      [Wp.EGP]: 2,
      [Wp.ERN]: 2,
      [Wp.ETB]: 2,
      [Wp.EUR]: 2,
      [Wp.FJD]: 2,
      [Wp.FKP]: 2,
      [Wp.GBP]: 2,
      [Wp.GEL]: 2,
      [Wp.GHS]: 2,
      [Wp.GIP]: 2,
      [Wp.GMD]: 2,
      [Wp.GNF]: 0,
      [Wp.GTQ]: 2,
      [Wp.GYD]: 2,
      [Wp.HKD]: 2,
      [Wp.HNL]: 2,
      [Wp.HRK]: 2,
      [Wp.HTG]: 2,
      [Wp.HUF]: 2,
      [Wp.IDR]: 2,
      [Wp.ILS]: 2,
      [Wp.INR]: 2,
      [Wp.IQD]: 3,
      [Wp.IRR]: 2,
      [Wp.ISK]: 0,
      [Wp.JMD]: 2,
      [Wp.JOD]: 3,
      [Wp.JPY]: 0,
      [Wp.KES]: 2,
      [Wp.KGS]: 2,
      [Wp.KHR]: 2,
      [Wp.KMF]: 0,
      [Wp.KPW]: 2,
      [Wp.KRW]: 0,
      [Wp.KWD]: 3,
      [Wp.KYD]: 2,
      [Wp.KZT]: 2,
      [Wp.LAK]: 2,
      [Wp.LBP]: 2,
      [Wp.LKR]: 2,
      [Wp.LRD]: 2,
      [Wp.LSL]: 2,
      [Wp.LTL]: 2,
      [Wp.LVL]: 2,
      [Wp.LYD]: 3,
      [Wp.MAD]: 2,
      [Wp.MDL]: 2,
      [Wp.MGA]: 2,
      [Wp.MKD]: 2,
      [Wp.MMK]: 2,
      [Wp.MNT]: 2,
      [Wp.MOP]: 2,
      [Wp.MRO]: 2,
      [Wp.MUR]: 2,
      [Wp.MVR]: 2,
      [Wp.MWK]: 2,
      [Wp.MXN]: 2,
      [Wp.MXV]: 2,
      [Wp.MYR]: 2,
      [Wp.MZN]: 2,
      [Wp.NAD]: 2,
      [Wp.NGN]: 2,
      [Wp.NIO]: 2,
      [Wp.NOK]: 2,
      [Wp.NPR]: 2,
      [Wp.NZD]: 2,
      [Wp.OMR]: 3,
      [Wp.PAB]: 2,
      [Wp.PEN]: 2,
      [Wp.PGK]: 2,
      [Wp.PHP]: 2,
      [Wp.PKR]: 2,
      [Wp.PLN]: 2,
      [Wp.PYG]: 0,
      [Wp.QAR]: 2,
      [Wp.RON]: 2,
      [Wp.RSD]: 2,
      [Wp.RUB]: 2,
      [Wp.RWF]: 0,
      [Wp.SAR]: 2,
      [Wp.SBD]: 2,
      [Wp.SCR]: 2,
      [Wp.SDG]: 2,
      [Wp.SEK]: 2,
      [Wp.SGD]: 2,
      [Wp.SHP]: 2,
      [Wp.SLL]: 2,
      [Wp.SOS]: 2,
      [Wp.SRD]: 2,
      [Wp.SSP]: 2,
      [Wp.STD]: 2,
      [Wp.SVC]: 2,
      [Wp.SYP]: 2,
      [Wp.SZL]: 2,
      [Wp.THB]: 2,
      [Wp.TJS]: 2,
      [Wp.TMT]: 2,
      [Wp.TND]: 3,
      [Wp.TOP]: 2,
      [Wp.TRY]: 2,
      [Wp.TTD]: 2,
      [Wp.TWD]: 2,
      [Wp.TZS]: 2,
      [Wp.UAH]: 2,
      [Wp.UGX]: 0,
      [Wp.USD]: 2,
      [Wp.USN]: 2,
      [Wp.USS]: 2,
      [Wp.UYI]: 0,
      [Wp.UYU]: 2,
      [Wp.UZS]: 2,
      [Wp.VEF]: 2,
      [Wp.VND]: 0,
      [Wp.VUV]: 0,
      [Wp.WST]: 2,
      [Wp.XAF]: 0,
      [Wp.XAG]: 0,
      [Wp.XAU]: 0,
      [Wp.XBA]: 0,
      [Wp.XBB]: 0,
      [Wp.XBC]: 0,
      [Wp.XBD]: 0,
      [Wp.XCD]: 2,
      [Wp.XDR]: 0,
      [Wp.XFU]: 0,
      [Wp.XOF]: 0,
      [Wp.XPD]: 0,
      [Wp.XPF]: 0,
      [Wp.XPT]: 0,
      [Wp.XSU]: 0,
      [Wp.XTS]: 0,
      [Wp.XUA]: 0,
      [Wp.YER]: 2,
      [Wp.ZAR]: 2,
      [Wp.ZMW]: 2,
      [Wp.ZWL]: 2
    };
    var fp, tp = {
        formatPrice: function(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "en-US";
          const {
            amount: eU,
            currency: nU
          } = UU;
          return Intl.NumberFormat(jU, {
            style: "currency",
            currency: nU
          }).format(function(UU, jU) {
            const eU = zp[jU];
            if (null == eU) return console.warn(`Unexpected currency ${jU}`), UU;
            return new ap(UU).dividedBy(10 ** eU).toNumber()
          }(eU, nU))
        }
      },
      Hp = {
        exports: {}
      };
    fp || (fp = 1, function(UU, jU) {
      var eU = "__lodash_hash_undefined__",
        nU = 9007199254740991,
        OU = "[object Arguments]",
        pU = "[object Array]",
        KU = "[object Boolean]",
        TU = "[object Date]",
        wU = "[object Error]",
        qU = "[object Function]",
        uU = "[object Map]",
        AU = "[object Number]",
        lU = "[object Object]",
        JU = "[object Promise]",
        WU = "[object RegExp]",
        aU = "[object Set]",
        zU = "[object String]",
        fU = "[object Symbol]",
        tU = "[object WeakMap]",
        HU = "[object ArrayBuffer]",
        DU = "[object DataView]",
        RU = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        LU = /^\w*$/,
        SU = /^\./,
        cU = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        NU = /\\(\\)?/g,
        XU = /^\[object .+?Constructor\]$/,
        oU = /^(?:0|[1-9]\d*)$/,
        EU = {};
      EU["[object Float32Array]"] = EU["[object Float64Array]"] = EU["[object Int8Array]"] = EU["[object Int16Array]"] = EU["[object Int32Array]"] = EU["[object Uint8Array]"] = EU["[object Uint8ClampedArray]"] = EU["[object Uint16Array]"] = EU["[object Uint32Array]"] = !0, EU[OU] = EU[pU] = EU[HU] = EU[KU] = EU[DU] = EU[TU] = EU[wU] = EU[qU] = EU[uU] = EU[AU] = EU[lU] = EU[WU] = EU[aU] = EU[zU] = EU[tU] = !1;
      var BU = "object" == typeof FU && FU && FU.Object === Object && FU,
        ZU = "object" == typeof self && self && self.Object === Object && self,
        rU = BU || ZU || Function("return this")(),
        YU = jU && !jU.nodeType && jU,
        IU = YU && UU && !UU.nodeType && UU,
        GU = IU && IU.exports === YU && BU.process,
        hU = function() {
          try {
            return GU && GU.binding("util")
          } catch (UU) {}
        }(),
        VU = hU && hU.isTypedArray;

      function yU(UU, jU) {
        for (var eU = -1, nU = UU ? UU.length : 0; ++eU < nU && !1 !== jU(UU[eU], eU, UU););
        return UU
      }

      function iU(UU, jU) {
        for (var eU = -1, nU = UU ? UU.length : 0; ++eU < nU;)
          if (jU(UU[eU], eU, UU)) return !0;
        return !1
      }

      function gU(UU) {
        var jU = !1;
        if (null != UU && "function" != typeof UU.toString) try {
          jU = !!(UU + "")
        } catch (eU) {}
        return jU
      }

      function QU(UU) {
        var jU = -1,
          eU = Array(UU.size);
        return UU.forEach((function(UU, nU) {
          eU[++jU] = [nU, UU]
        })), eU
      }

      function CU(UU, jU) {
        return function(eU) {
          return UU(jU(eU))
        }
      }

      function mU(UU) {
        var jU = -1,
          eU = Array(UU.size);
        return UU.forEach((function(UU) {
          eU[++jU] = UU
        })), eU
      }
      var kU = Array.prototype,
        sU = Function.prototype,
        bU = Object.prototype,
        MU = rU["__core-js_shared__"],
        xU = function() {
          var UU = /[^.]+$/.exec(MU && MU.keys && MU.keys.IE_PROTO || "");
          return UU ? "Symbol(src)_1." + UU : ""
        }(),
        vU = sU.toString,
        PU = bU.hasOwnProperty,
        dU = bU.toString,
        Uj = RegExp("^" + vU.call(PU).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        jj = rU.Symbol,
        ej = rU.Uint8Array,
        nj = CU(Object.getPrototypeOf, Object),
        Fj = Object.create,
        Oj = bU.propertyIsEnumerable,
        pj = kU.splice,
        Kj = CU(Object.keys, Object),
        Tj = gj(rU, "DataView"),
        wj = gj(rU, "Map"),
        qj = gj(rU, "Promise"),
        uj = gj(rU, "Set"),
        Aj = gj(rU, "WeakMap"),
        lj = gj(Object, "create"),
        Jj = xj(Tj),
        Wj = xj(wj),
        aj = xj(qj),
        zj = xj(uj),
        fj = xj(Aj),
        tj = jj ? jj.prototype : void 0,
        Hj = tj ? tj.valueOf : void 0,
        Dj = tj ? tj.toString : void 0;

      function Rj(UU) {
        var jU = -1,
          eU = UU ? UU.length : 0;
        for (this.clear(); ++jU < eU;) {
          var nU = UU[jU];
          this.set(nU[0], nU[1])
        }
      }

      function Lj(UU) {
        var jU = -1,
          eU = UU ? UU.length : 0;
        for (this.clear(); ++jU < eU;) {
          var nU = UU[jU];
          this.set(nU[0], nU[1])
        }
      }

      function Sj(UU) {
        var jU = -1,
          eU = UU ? UU.length : 0;
        for (this.clear(); ++jU < eU;) {
          var nU = UU[jU];
          this.set(nU[0], nU[1])
        }
      }

      function cj(UU) {
        var jU = -1,
          eU = UU ? UU.length : 0;
        for (this.__data__ = new Sj; ++jU < eU;) this.add(UU[jU])
      }

      function Nj(UU) {
        this.__data__ = new Lj(UU)
      }

      function Xj(UU, jU) {
        var eU = Ue(UU) || dj(UU) ? function(UU, jU) {
            for (var eU = -1, nU = Array(UU); ++eU < UU;) nU[eU] = jU(eU);
            return nU
          }(UU.length, String) : [],
          nU = eU.length,
          FU = !!nU;
        for (var OU in UU) !PU.call(UU, OU) || FU && ("length" == OU || Cj(OU, nU)) || eU.push(OU);
        return eU
      }

      function oj(UU, jU) {
        for (var eU = UU.length; eU--;)
          if (Pj(UU[eU][0], jU)) return eU;
        return -1
      }
      Rj.prototype.clear = function() {
        this.__data__ = lj ? lj(null) : {}
      }, Rj.prototype.delete = function(UU) {
        return this.has(UU) && delete this.__data__[UU]
      }, Rj.prototype.get = function(UU) {
        var jU = this.__data__;
        if (lj) {
          var nU = jU[UU];
          return nU === eU ? void 0 : nU
        }
        return PU.call(jU, UU) ? jU[UU] : void 0
      }, Rj.prototype.has = function(UU) {
        var jU = this.__data__;
        return lj ? void 0 !== jU[UU] : PU.call(jU, UU)
      }, Rj.prototype.set = function(UU, jU) {
        return this.__data__[UU] = lj && void 0 === jU ? eU : jU, this
      }, Lj.prototype.clear = function() {
        this.__data__ = []
      }, Lj.prototype.delete = function(UU) {
        var jU = this.__data__,
          eU = oj(jU, UU);
        return !(eU < 0) && (eU == jU.length - 1 ? jU.pop() : pj.call(jU, eU, 1), !0)
      }, Lj.prototype.get = function(UU) {
        var jU = this.__data__,
          eU = oj(jU, UU);
        return eU < 0 ? void 0 : jU[eU][1]
      }, Lj.prototype.has = function(UU) {
        return oj(this.__data__, UU) > -1
      }, Lj.prototype.set = function(UU, jU) {
        var eU = this.__data__,
          nU = oj(eU, UU);
        return nU < 0 ? eU.push([UU, jU]) : eU[nU][1] = jU, this
      }, Sj.prototype.clear = function() {
        this.__data__ = {
          hash: new Rj,
          map: new(wj || Lj),
          string: new Rj
        }
      }, Sj.prototype.delete = function(UU) {
        return ij(this, UU).delete(UU)
      }, Sj.prototype.get = function(UU) {
        return ij(this, UU).get(UU)
      }, Sj.prototype.has = function(UU) {
        return ij(this, UU).has(UU)
      }, Sj.prototype.set = function(UU, jU) {
        return ij(this, UU).set(UU, jU), this
      }, cj.prototype.add = cj.prototype.push = function(UU) {
        return this.__data__.set(UU, eU), this
      }, cj.prototype.has = function(UU) {
        return this.__data__.has(UU)
      }, Nj.prototype.clear = function() {
        this.__data__ = new Lj
      }, Nj.prototype.delete = function(UU) {
        return this.__data__.delete(UU)
      }, Nj.prototype.get = function(UU) {
        return this.__data__.get(UU)
      }, Nj.prototype.has = function(UU) {
        return this.__data__.has(UU)
      }, Nj.prototype.set = function(UU, jU) {
        var eU = this.__data__;
        if (eU instanceof Lj) {
          var nU = eU.__data__;
          if (!wj || nU.length < 199) return nU.push([UU, jU]), this;
          eU = this.__data__ = new Sj(nU)
        }
        return eU.set(UU, jU), this
      };
      var Ej = function(UU, jU, eU) {
        for (var nU = -1, FU = Object(UU), OU = eU(UU), pU = OU.length; pU--;) {
          var KU = OU[++nU];
          if (!1 === jU(FU[KU], KU, FU)) break
        }
        return UU
      };

      function Bj(UU, jU) {
        return UU && Ej(UU, jU, we)
      }

      function Zj(UU, jU) {
        for (var eU = 0, nU = (jU = mj(jU, UU) ? [jU] : Vj(jU)).length; null != UU && eU < nU;) UU = UU[Mj(jU[eU++])];
        return eU && eU == nU ? UU : void 0
      }

      function rj(UU, jU) {
        return null != UU && jU in Object(UU)
      }

      function Yj(UU, jU, eU, nU, FU) {
        return UU === jU || (null == UU || null == jU || !Fe(UU) && !Oe(jU) ? UU !== UU && jU !== jU : function(UU, jU, eU, nU, FU, qU) {
          var JU = Ue(UU),
            tU = Ue(jU),
            RU = pU,
            LU = pU;
          JU || (RU = (RU = Qj(UU)) == OU ? lU : RU), tU || (LU = (LU = Qj(jU)) == OU ? lU : LU);
          var SU = RU == lU && !gU(UU),
            cU = LU == lU && !gU(jU),
            NU = RU == LU;
          if (NU && !SU) return qU || (qU = new Nj), JU || Te(UU) ? yj(UU, jU, eU, nU, FU, qU) : function(UU, jU, eU, nU, FU, OU, pU) {
            switch (eU) {
              case DU:
                if (UU.byteLength != jU.byteLength || UU.byteOffset != jU.byteOffset) return !1;
                UU = UU.buffer, jU = jU.buffer;
              case HU:
                return !(UU.byteLength != jU.byteLength || !nU(new ej(UU), new ej(jU)));
              case KU:
              case TU:
              case AU:
                return Pj(+UU, +jU);
              case wU:
                return UU.name == jU.name && UU.message == jU.message;
              case WU:
              case zU:
                return UU == jU + "";
              case uU:
                var qU = QU;
              case aU:
                var lU = 2 & OU;
                if (qU || (qU = mU), UU.size != jU.size && !lU) return !1;
                var JU = pU.get(UU);
                if (JU) return JU == jU;
                OU |= 1, pU.set(UU, jU);
                var tU = yj(qU(UU), qU(jU), nU, FU, OU, pU);
                return pU.delete(UU), tU;
              case fU:
                if (Hj) return Hj.call(UU) == Hj.call(jU)
            }
            return !1
          }(UU, jU, RU, eU, nU, FU, qU);
          if (!(2 & FU)) {
            var XU = SU && PU.call(UU, "__wrapped__"),
              oU = cU && PU.call(jU, "__wrapped__");
            if (XU || oU) {
              var EU = XU ? UU.value() : UU,
                BU = oU ? jU.value() : jU;
              return qU || (qU = new Nj), eU(EU, BU, nU, FU, qU)
            }
          }
          return !!NU && (qU || (qU = new Nj), function(UU, jU, eU, nU, FU, OU) {
            var pU = 2 & FU,
              KU = we(UU),
              TU = KU.length,
              wU = we(jU),
              qU = wU.length;
            if (TU != qU && !pU) return !1;
            for (var uU = TU; uU--;) {
              var AU = KU[uU];
              if (!(pU ? AU in jU : PU.call(jU, AU))) return !1
            }
            var lU = OU.get(UU);
            if (lU && OU.get(jU)) return lU == jU;
            var JU = !0;
            OU.set(UU, jU), OU.set(jU, UU);
            for (var WU = pU; ++uU < TU;) {
              var aU = UU[AU = KU[uU]],
                zU = jU[AU];
              if (nU) var fU = pU ? nU(zU, aU, AU, jU, UU, OU) : nU(aU, zU, AU, UU, jU, OU);
              if (!(void 0 === fU ? aU === zU || eU(aU, zU, nU, FU, OU) : fU)) {
                JU = !1;
                break
              }
              WU || (WU = "constructor" == AU)
            }
            if (JU && !WU) {
              var tU = UU.constructor,
                HU = jU.constructor;
              tU == HU || !("constructor" in UU) || !("constructor" in jU) || "function" == typeof tU && tU instanceof tU && "function" == typeof HU && HU instanceof HU || (JU = !1)
            }
            return OU.delete(UU), OU.delete(jU), JU
          }(UU, jU, eU, nU, FU, qU))
        }(UU, jU, Yj, eU, nU, FU))
      }

      function Ij(UU) {
        return !(!Fe(UU) || (jU = UU, xU && xU in jU)) && (ee(UU) || gU(UU) ? Uj : XU).test(xj(UU));
        var jU
      }

      function Gj(UU) {
        return "function" == typeof UU ? UU : null == UU ? qe : "object" == typeof UU ? Ue(UU) ? (jU = UU[0], eU = UU[1], mj(jU) && kj(eU) ? sj(Mj(jU), eU) : function(UU) {
          var nU = function(UU, jU, eU) {
            var nU = null == UU ? void 0 : Zj(UU, jU);
            return void 0 === nU ? eU : nU
          }(UU, jU);
          return void 0 === nU && nU === eU ? function(UU, jU) {
            return null != UU && function(UU, jU, eU) {
              jU = mj(jU, UU) ? [jU] : Vj(jU);
              for (var nU, FU = -1, OU = jU.length; ++FU < OU;) {
                var pU = Mj(jU[FU]);
                if (!(nU = null != UU && eU(UU, pU))) break;
                UU = UU[pU]
              }
              return nU || !!(OU = UU ? UU.length : 0) && ne(OU) && Cj(pU, OU) && (Ue(UU) || dj(UU))
            }(UU, jU, rj)
          }(UU, jU) : Yj(eU, nU, void 0, 3)
        }) : function(UU) {
          var jU = function(UU) {
            for (var jU = we(UU), eU = jU.length; eU--;) {
              var nU = jU[eU],
                FU = UU[nU];
              jU[eU] = [nU, FU, kj(FU)]
            }
            return jU
          }(UU);
          return 1 == jU.length && jU[0][2] ? sj(jU[0][0], jU[0][1]) : function(eU) {
            return eU === UU || function(UU, jU, eU, nU) {
              var FU = eU.length,
                OU = FU;
              if (null == UU) return !OU;
              for (UU = Object(UU); FU--;) {
                var pU = eU[FU];
                if (pU[2] ? pU[1] !== UU[pU[0]] : !(pU[0] in UU)) return !1
              }
              for (; ++FU < OU;) {
                var KU = (pU = eU[FU])[0],
                  TU = UU[KU],
                  wU = pU[1];
                if (pU[2]) {
                  if (void 0 === TU && !(KU in UU)) return !1
                } else if (!Yj(wU, TU, nU, 3, new Nj)) return !1
              }
              return !0
            }(eU, 0, jU)
          }
        }(UU) : function(UU) {
          return mj(UU) ? (jU = Mj(UU), function(UU) {
            return null == UU ? void 0 : UU[jU]
          }) : function(UU) {
            return function(jU) {
              return Zj(jU, UU)
            }
          }(UU);
          var jU
        }(UU);
        var jU, eU
      }

      function hj(UU) {
        if (! function(UU) {
            var jU = UU && UU.constructor,
              eU = "function" == typeof jU && jU.prototype || bU;
            return UU === eU
          }(UU)) return Kj(UU);
        var jU = [];
        for (var eU in Object(UU)) PU.call(UU, eU) && "constructor" != eU && jU.push(eU);
        return jU
      }

      function Vj(UU) {
        return Ue(UU) ? UU : bj(UU)
      }

      function yj(UU, jU, eU, nU, FU, OU) {
        var pU = 2 & FU,
          KU = UU.length,
          TU = jU.length;
        if (KU != TU && !(pU && TU > KU)) return !1;
        var wU = OU.get(UU);
        if (wU && OU.get(jU)) return wU == jU;
        var qU = -1,
          uU = !0,
          AU = 1 & FU ? new cj : void 0;
        for (OU.set(UU, jU), OU.set(jU, UU); ++qU < KU;) {
          var lU = UU[qU],
            JU = jU[qU];
          if (nU) var WU = pU ? nU(JU, lU, qU, jU, UU, OU) : nU(lU, JU, qU, UU, jU, OU);
          if (void 0 !== WU) {
            if (WU) continue;
            uU = !1;
            break
          }
          if (AU) {
            if (!iU(jU, (function(UU, jU) {
                if (!AU.has(jU) && (lU === UU || eU(lU, UU, nU, FU, OU))) return AU.add(jU)
              }))) {
              uU = !1;
              break
            }
          } else if (lU !== JU && !eU(lU, JU, nU, FU, OU)) {
            uU = !1;
            break
          }
        }
        return OU.delete(UU), OU.delete(jU), uU
      }

      function ij(UU, jU) {
        var eU = UU.__data__;
        return function(UU) {
          var jU = typeof UU;
          return "string" == jU || "number" == jU || "symbol" == jU || "boolean" == jU ? "__proto__" !== UU : null === UU
        }(jU) ? eU["string" == typeof jU ? "string" : "hash"] : eU.map
      }

      function gj(UU, jU) {
        var eU = function(UU, jU) {
          return null == UU ? void 0 : UU[jU]
        }(UU, jU);
        return Ij(eU) ? eU : void 0
      }
      var Qj = function(UU) {
        return dU.call(UU)
      };

      function Cj(UU, jU) {
        return !!(jU = null == jU ? nU : jU) && ("number" == typeof UU || oU.test(UU)) && UU > -1 && UU % 1 == 0 && UU < jU
      }

      function mj(UU, jU) {
        if (Ue(UU)) return !1;
        var eU = typeof UU;
        return !("number" != eU && "symbol" != eU && "boolean" != eU && null != UU && !pe(UU)) || LU.test(UU) || !RU.test(UU) || null != jU && UU in Object(jU)
      }

      function kj(UU) {
        return UU === UU && !Fe(UU)
      }

      function sj(UU, jU) {
        return function(eU) {
          return null != eU && eU[UU] === jU && (void 0 !== jU || UU in Object(eU))
        }
      }(Tj && Qj(new Tj(new ArrayBuffer(1))) != DU || wj && Qj(new wj) != uU || qj && Qj(qj.resolve()) != JU || uj && Qj(new uj) != aU || Aj && Qj(new Aj) != tU) && (Qj = function(UU) {
        var jU = dU.call(UU),
          eU = jU == lU ? UU.constructor : void 0,
          nU = eU ? xj(eU) : void 0;
        if (nU) switch (nU) {
          case Jj:
            return DU;
          case Wj:
            return uU;
          case aj:
            return JU;
          case zj:
            return aU;
          case fj:
            return tU
        }
        return jU
      });
      var bj = vj((function(UU) {
        var jU;
        UU = null == (jU = UU) ? "" : function(UU) {
          if ("string" == typeof UU) return UU;
          if (pe(UU)) return Dj ? Dj.call(UU) : "";
          var jU = UU + "";
          return "0" == jU && 1 / UU == -1 / 0 ? "-0" : jU
        }(jU);
        var eU = [];
        return SU.test(UU) && eU.push(""), UU.replace(cU, (function(UU, jU, nU, FU) {
          eU.push(nU ? FU.replace(NU, "$1") : jU || UU)
        })), eU
      }));

      function Mj(UU) {
        if ("string" == typeof UU || pe(UU)) return UU;
        var jU = UU + "";
        return "0" == jU && 1 / UU == -1 / 0 ? "-0" : jU
      }

      function xj(UU) {
        if (null != UU) {
          try {
            return vU.call(UU)
          } catch (jU) {}
          try {
            return UU + ""
          } catch (jU) {}
        }
        return ""
      }

      function vj(UU, jU) {
        if ("function" != typeof UU || jU && "function" != typeof jU) throw new TypeError("Expected a function");
        var eU = function() {
          var nU = arguments,
            FU = jU ? jU.apply(this, nU) : nU[0],
            OU = eU.cache;
          if (OU.has(FU)) return OU.get(FU);
          var pU = UU.apply(this, nU);
          return eU.cache = OU.set(FU, pU), pU
        };
        return eU.cache = new(vj.Cache || Sj), eU
      }

      function Pj(UU, jU) {
        return UU === jU || UU !== UU && jU !== jU
      }

      function dj(UU) {
        return function(UU) {
          return Oe(UU) && je(UU)
        }(UU) && PU.call(UU, "callee") && (!Oj.call(UU, "callee") || dU.call(UU) == OU)
      }
      vj.Cache = Sj;
      var Ue = Array.isArray;

      function je(UU) {
        return null != UU && ne(UU.length) && !ee(UU)
      }

      function ee(UU) {
        var jU = Fe(UU) ? dU.call(UU) : "";
        return jU == qU || "[object GeneratorFunction]" == jU
      }

      function ne(UU) {
        return "number" == typeof UU && UU > -1 && UU % 1 == 0 && UU <= nU
      }

      function Fe(UU) {
        var jU = typeof UU;
        return !!UU && ("object" == jU || "function" == jU)
      }

      function Oe(UU) {
        return !!UU && "object" == typeof UU
      }

      function pe(UU) {
        return "symbol" == typeof UU || Oe(UU) && dU.call(UU) == fU
      }
      var Ke, Te = VU ? (Ke = VU, function(UU) {
        return Ke(UU)
      }) : function(UU) {
        return Oe(UU) && ne(UU.length) && !!EU[dU.call(UU)]
      };

      function we(UU) {
        return je(UU) ? Xj(UU) : hj(UU)
      }

      function qe(UU) {
        return UU
      }
      UU.exports = function(UU, jU, eU) {
        var nU, FU = Ue(UU) || Te(UU);
        if (jU = Gj(jU), null == eU)
          if (FU || Fe(UU)) {
            var OU = UU.constructor;
            eU = FU ? Ue(UU) ? new OU : [] : ee(OU) && Fe(nU = nj(UU)) ? Fj(nU) : {}
          } else eU = {};
        return (FU ? yU : Bj)(UU, (function(UU, nU, FU) {
          return jU(eU, UU, nU, FU)
        })), eU
      }
    }(Hp, Hp.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      j: Dp
    } = nU
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);