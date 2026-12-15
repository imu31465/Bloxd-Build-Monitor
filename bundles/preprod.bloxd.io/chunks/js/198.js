export const id = 198;
export const ids = [198];
export const modules = {
  9634: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => MU,
      h: () => WF,
      i: () => Bx,
      j: () => QF
    });
    var kD = {};
    FD.r(kD), FD.d(kD, {
      b: () => Mk,
      g: () => Rk,
      c: () => ak,
      h: () => Ck,
      l: () => ck,
      m: () => ts,
      t: () => Tk,
      p: () => ik,
      w: () => hs,
      z: () => Us,
      C: () => ys,
      D: () => Zk,
      F: () => Vk,
      J: () => ds,
      N: () => zs,
      P: () => es,
      R: () => bk,
      Q: () => Ek,
      S: () => ps,
      V: () => us
    });
    var sD = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function UD(DD) {
      return DD && DD.__esModule && Object.prototype.hasOwnProperty.call(DD, "default") ? DD.default : DD
    }
    var xD, dD = {
      exports: {}
    };
    var uD, pD, zD = (xD || (xD = 1, function(DD) {
        var JD = Object.prototype.hasOwnProperty,
          FD = "~";

        function kD() {}

        function sD(DD, JD, FD) {
          this.Gj = DD, this.context = JD, this.once = FD || !1
        }

        function UD(DD, JD, kD, UD, xD) {
          if ("function" !== typeof kD) throw new TypeError("The listener must be a function");
          var dD = new sD(kD, UD || DD, xD),
            uD = FD ? FD + JD : JD;
          return DD._events[uD] ? DD._events[uD].Gj ? DD._events[uD] = [DD._events[uD], dD] : DD._events[uD].push(dD) : (DD._events[uD] = dD, DD._eventsCount++), DD
        }

        function xD(DD, JD) {
          0 === --DD._eventsCount ? DD._events = new kD : delete DD._events[JD]
        }

        function dD() {
          this._events = new kD, this._eventsCount = 0
        }
        Object.create && (kD.prototype = Object.create(null), (new kD).__proto__ || (FD = !1)), dD.prototype.eventNames = function() {
          var DD, kD, sD = [];
          if (0 === this._eventsCount) return sD;
          for (kD in DD = this._events) JD.call(DD, kD) && sD.push(FD ? kD.slice(1) : kD);
          return Object.getOwnPropertySymbols ? sD.concat(Object.getOwnPropertySymbols(DD)) : sD
        }, dD.prototype.listeners = function(DD) {
          var JD = FD ? FD + DD : DD,
            kD = this._events[JD];
          if (!kD) return [];
          if (kD.Gj) return [kD.Gj];
          for (var sD = 0, UD = kD.length, xD = new Array(UD); sD < UD; sD++) xD[sD] = kD[sD].Gj;
          return xD
        }, dD.prototype.listenerCount = function(DD) {
          var JD = FD ? FD + DD : DD,
            kD = this._events[JD];
          return kD ? kD.Gj ? 1 : kD.length : 0
        }, dD.prototype.emit = function(DD, JD, kD, sD, UD, xD) {
          var dD = FD ? FD + DD : DD;
          if (!this._events[dD]) return !1;
          var uD, pD, zD = this._events[dD],
            jD = arguments.length;
          if (zD.Gj) {
            switch (zD.once && this.removeListener(DD, zD.Gj, void 0, !0), jD) {
              case 1:
                return zD.Gj.call(zD.context), !0;
              case 2:
                return zD.Gj.call(zD.context, JD), !0;
              case 3:
                return zD.Gj.call(zD.context, JD, kD), !0;
              case 4:
                return zD.Gj.call(zD.context, JD, kD, sD), !0;
              case 5:
                return zD.Gj.call(zD.context, JD, kD, sD, UD), !0;
              case 6:
                return zD.Gj.call(zD.context, JD, kD, sD, UD, xD), !0
            }
            for (pD = 1, uD = new Array(jD - 1); pD < jD; pD++) uD[pD - 1] = arguments[pD];
            zD.Gj.apply(zD.context, uD)
          } else {
            var tD, eD = zD.length;
            for (pD = 0; pD < eD; pD++) switch (zD[pD].once && this.removeListener(DD, zD[pD].Gj, void 0, !0), jD) {
              case 1:
                zD[pD].Gj.call(zD[pD].context);
                break;
              case 2:
                zD[pD].Gj.call(zD[pD].context, JD);
                break;
              case 3:
                zD[pD].Gj.call(zD[pD].context, JD, kD);
                break;
              case 4:
                zD[pD].Gj.call(zD[pD].context, JD, kD, sD);
                break;
              default:
                if (!uD)
                  for (tD = 1, uD = new Array(jD - 1); tD < jD; tD++) uD[tD - 1] = arguments[tD];
                zD[pD].Gj.apply(zD[pD].context, uD)
            }
          }
          return !0
        }, dD.prototype.on = function(DD, JD, FD) {
          return UD(this, DD, JD, FD, !1)
        }, dD.prototype.once = function(DD, JD, FD) {
          return UD(this, DD, JD, FD, !0)
        }, dD.prototype.removeListener = function(DD, JD, kD, sD) {
          var UD = FD ? FD + DD : DD;
          if (!this._events[UD]) return this;
          if (!JD) return xD(this, UD), this;
          var dD = this._events[UD];
          if (dD.Gj) dD.Gj !== JD || sD && !dD.once || kD && dD.context !== kD || xD(this, UD);
          else {
            for (var uD = 0, pD = [], zD = dD.length; uD < zD; uD++)(dD[uD].Gj !== JD || sD && !dD[uD].once || kD && dD[uD].context !== kD) && pD.push(dD[uD]);
            pD.length ? this._events[UD] = 1 === pD.length ? pD[0] : pD : xD(this, UD)
          }
          return this
        }, dD.prototype.dt = function(DD) {
          var JD;
          return DD ? (JD = FD ? FD + DD : DD, this._events[JD] && xD(this, JD)) : (this._events = new kD, this._eventsCount = 0), this
        }, dD.prototype.off = dD.prototype.removeListener, dD.prototype.addListener = dD.prototype.on, dD.prefixed = FD, dD.EventEmitter = dD, DD.exports = dD
      }(dD)), dD.exports),
      jD = UD(zD);
    ! function(DD) {
      DD.assertEqual = DD => DD, DD.assertIs = function(DD) {}, DD.assertNever = function(DD) {
        throw new Error
      }, DD.arrayToEnum = DD => {
        const JD = {};
        for (const FD of DD) JD[FD] = FD;
        return JD
      }, DD.getValidEnumValues = JD => {
        const FD = DD.objectKeys(JD).filter((DD => "number" !== typeof JD[JD[DD]])),
          kD = {};
        for (const DD of FD) kD[DD] = JD[DD];
        return DD.objectValues(kD)
      }, DD.objectValues = JD => DD.objectKeys(JD).map((function(DD) {
        return JD[DD]
      })), DD.objectKeys = "function" === typeof Object.keys ? DD => Object.keys(DD) : DD => {
        const JD = [];
        for (const FD in DD) Object.prototype.hasOwnProperty.call(DD, FD) && JD.push(FD);
        return JD
      }, DD.find = (DD, JD) => {
        for (const FD of DD)
          if (JD(FD)) return FD
      }, DD.isInteger = "function" === typeof Number.isInteger ? DD => Number.isInteger(DD) : DD => "number" === typeof DD && isFinite(DD) && Math.floor(DD) === DD, DD.joinValues = function(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return DD.map((DD => "string" === typeof DD ? `'${DD}'` : DD)).join(JD)
      }, DD.jsonStringifyReplacer = (DD, JD) => "bigint" === typeof JD ? JD.toString() : JD
    }(uD || (uD = {})),
    function(DD) {
      DD.mergeShapes = (DD, JD) => ({
        ...DD,
        ...JD
      })
    }(pD || (pD = {}));
    const tD = uD.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      eD = DD => {
        switch (typeof DD) {
          case "undefined":
            return tD.undefined;
          case "string":
            return tD.string;
          case "number":
            return isNaN(DD) ? tD.nan : tD.number;
          case "boolean":
            return tD.boolean;
          case "function":
            return tD.function;
          case "bigint":
            return tD.bigint;
          case "symbol":
            return tD.symbol;
          case "object":
            return Array.isArray(DD) ? tD.array : null === DD ? tD.null : DD.then && "function" === typeof DD.then && DD.catch && "function" === typeof DD.catch ? tD.promise : "undefined" !== typeof Map && DD instanceof Map ? tD.map : "undefined" !== typeof Set && DD instanceof Set ? tD.set : "undefined" !== typeof Date && DD instanceof Date ? tD.date : tD.object;
          default:
            return tD.unknown
        }
      },
      yD = uD.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class hD extends Error {
      constructor(DD) {
        var JD;
        super(), JD = this, this.issues = [], this.addIssue = DD => {
          this.issues = [...this.issues, DD]
        }, this.addIssues = function() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          JD.issues = [...JD.issues, ...DD]
        };
        const FD = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, FD) : this.__proto__ = FD, this.name = "ZodError", this.issues = DD
      }
      get errors() {
        return this.issues
      }
      format(DD) {
        const JD = DD || function(DD) {
            return DD.message
          },
          FD = {
            _errors: []
          },
          kD = DD => {
            for (const sD of DD.issues)
              if ("invalid_union" === sD.code) sD.unionErrors.map(kD);
              else if ("invalid_return_type" === sD.code) kD(sD.returnTypeError);
            else if ("invalid_arguments" === sD.code) kD(sD.argumentsError);
            else if (0 === sD.path.length) FD._errors.push(JD(sD));
            else {
              let DD = FD,
                kD = 0;
              for (; kD < sD.path.length;) {
                const FD = sD.path[kD];
                kD === sD.path.length - 1 ? (DD[FD] = DD[FD] || {
                  _errors: []
                }, DD[FD]._errors.push(JD(sD))) : DD[FD] = DD[FD] || {
                  _errors: []
                }, DD = DD[FD], kD++
              }
            }
          };
        return kD(this), FD
      }
      static assert(DD) {
        if (!(DD instanceof hD)) throw new Error(`Not a ZodError: ${DD}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, uD.jsonStringifyReplacer, 2)
      }
      get isEmpty() {
        return 0 === this.issues.length
      }
      flatten() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : DD => DD.message;
        const JD = {},
          FD = [];
        for (const kD of this.issues) kD.path.length > 0 ? (JD[kD.path[0]] = JD[kD.path[0]] || [], JD[kD.path[0]].push(DD(kD))) : FD.push(DD(kD));
        return {
          formErrors: FD,
          fieldErrors: JD
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    hD.create = DD => new hD(DD);
    const rD = (DD, JD) => {
      let FD;
      switch (DD.code) {
        case yD.invalid_type:
          FD = DD.received === tD.undefined ? "Required" : `Expected ${DD.expected}, received ${DD.received}`;
          break;
        case yD.invalid_literal:
          FD = `Invalid literal value, expected ${JSON.stringify(DD.expected,uD.jsonStringifyReplacer)}`;
          break;
        case yD.unrecognized_keys:
          FD = `Unrecognized key(s) in object: ${uD.joinValues(DD.keys,", ")}`;
          break;
        case yD.invalid_union:
          FD = "Invalid input";
          break;
        case yD.invalid_union_discriminator:
          FD = `Invalid discriminator value. Expected ${uD.joinValues(DD.options)}`;
          break;
        case yD.invalid_enum_value:
          FD = `Invalid enum value. Expected ${uD.joinValues(DD.options)}, received '${DD.received}'`;
          break;
        case yD.invalid_arguments:
          FD = "Invalid function arguments";
          break;
        case yD.invalid_return_type:
          FD = "Invalid function return type";
          break;
        case yD.invalid_date:
          FD = "Invalid date";
          break;
        case yD.invalid_string:
          "object" === typeof DD.validation ? "includes" in DD.validation ? (FD = `Invalid input: must include "${DD.validation.includes}"`, "number" === typeof DD.validation.position && (FD = `${FD} at one or more positions greater than or equal to ${DD.validation.position}`)) : "startsWith" in DD.validation ? FD = `Invalid input: must start with "${DD.validation.startsWith}"` : "endsWith" in DD.validation ? FD = `Invalid input: must end with "${DD.validation.endsWith}"` : uD.assertNever(DD.validation) : FD = "regex" !== DD.validation ? `Invalid ${DD.validation}` : "Invalid";
          break;
        case yD.too_small:
          FD = "array" === DD.type ? `Array must contain ${DD.exact?"exactly":DD.inclusive?"at least":"more than"} ${DD.minimum} element(s)` : "string" === DD.type ? `String must contain ${DD.exact?"exactly":DD.inclusive?"at least":"over"} ${DD.minimum} character(s)` : "number" === DD.type ? `Number must be ${DD.exact?"exactly equal to ":DD.inclusive?"greater than or equal to ":"greater than "}${DD.minimum}` : "date" === DD.type ? `Date must be ${DD.exact?"exactly equal to ":DD.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(DD.minimum))}` : "Invalid input";
          break;
        case yD.too_big:
          FD = "array" === DD.type ? `Array must contain ${DD.exact?"exactly":DD.inclusive?"at most":"less than"} ${DD.maximum} element(s)` : "string" === DD.type ? `String must contain ${DD.exact?"exactly":DD.inclusive?"at most":"under"} ${DD.maximum} character(s)` : "number" === DD.type ? `Number must be ${DD.exact?"exactly":DD.inclusive?"less than or equal to":"less than"} ${DD.maximum}` : "bigint" === DD.type ? `BigInt must be ${DD.exact?"exactly":DD.inclusive?"less than or equal to":"less than"} ${DD.maximum}` : "date" === DD.type ? `Date must be ${DD.exact?"exactly":DD.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(DD.maximum))}` : "Invalid input";
          break;
        case yD.custom:
          FD = "Invalid input";
          break;
        case yD.invalid_intersection_types:
          FD = "Intersection results could not be merged";
          break;
        case yD.not_multiple_of:
          FD = `Number must be a multiple of ${DD.multipleOf}`;
          break;
        case yD.not_finite:
          FD = "Number must be finite";
          break;
        default:
          FD = JD.defaultError, uD.assertNever(DD)
      }
      return {
        message: FD
      }
    };
    let GD = rD;

    function BD() {
      return GD
    }
    const LD = DD => {
      const {
        data: JD,
        path: FD,
        errorMaps: kD,
        issueData: sD
      } = DD, UD = [...FD, ...sD.path || []], xD = {
        ...sD,
        path: UD
      };
      if (void 0 !== sD.message) return {
        ...sD,
        path: UD,
        message: sD.message
      };
      let dD = "";
      const uD = kD.filter((DD => !!DD)).slice().reverse();
      for (const pD of uD) dD = pD(xD, {
        data: JD,
        defaultError: dD
      }).message;
      return {
        ...sD,
        path: UD,
        message: dD
      }
    };

    function SD(DD, JD) {
      const FD = BD(),
        kD = LD({
          issueData: JD,
          data: DD.data,
          path: DD.path,
          errorMaps: [DD.common.contextualErrorMap, DD.schemaErrorMap, FD, FD === rD ? void 0 : rD].filter((DD => !!DD))
        });
      DD.common.issues.push(kD)
    }
    class fD {
      constructor() {
        this.value = "valid"
      }
      rK() {
        "valid" === this.value && (this.value = "rK")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(DD, JD) {
        const FD = [];
        for (const kD of JD) {
          if ("aborted" === kD.status) return nD;
          "rK" === kD.status && DD.rK(), FD.push(kD.value)
        }
        return {
          status: DD.value,
          value: FD
        }
      }
      static async mergeObjectAsync(DD, JD) {
        const FD = [];
        for (const kD of JD) {
          const DD = await kD.key,
            JD = await kD.value;
          FD.push({
            key: DD,
            value: JD
          })
        }
        return fD.mergeObjectSync(DD, FD)
      }
      static mergeObjectSync(DD, JD) {
        const FD = {};
        for (const kD of JD) {
          const {
            key: JD,
            value: sD
          } = kD;
          if ("aborted" === JD.status) return nD;
          if ("aborted" === sD.status) return nD;
          "rK" === JD.status && DD.rK(), "rK" === sD.status && DD.rK(), "__proto__" === JD.value || "undefined" === typeof sD.value && !kD.alwaysSet || (FD[JD.value] = sD.value)
        }
        return {
          status: DD.value,
          value: FD
        }
      }
    }
    const nD = Object.freeze({
        status: "aborted"
      }),
      qD = DD => ({
        status: "rK",
        value: DD
      }),
      ID = DD => ({
        status: "valid",
        value: DD
      }),
      cD = DD => "aborted" === DD.status,
      CD = DD => "rK" === DD.status,
      ZD = DD => "valid" === DD.status,
      VD = DD => "undefined" !== typeof Promise && DD instanceof Promise;

    function bD(DD, JD, FD, kD) {
      if ("function" === typeof JD ? DD !== JD || !kD : !JD.has(DD)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return JD.get(DD)
    }

    function TD(DD, JD, FD, kD, sD) {
      if ("function" === typeof JD ? DD !== JD || !sD : !JD.has(DD)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return JD.set(DD, FD), FD
    }
    var iD, mD, KD;
    "function" === typeof SuppressedError && SuppressedError,
      function(DD) {
        DD.errToObj = DD => "string" === typeof DD ? {
          message: DD
        } : DD || {}, DD.toString = DD => "string" === typeof DD ? DD : null === DD || void 0 === DD ? void 0 : DD.message
      }(iD || (iD = {}));
    class ED {
      constructor(DD, JD, FD, kD) {
        this._cachedPath = [], this.parent = DD, this.data = JD, this._path = FD, this._key = kD
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const YD = (DD, JD) => {
      if (ZD(JD)) return {
        success: !0,
        data: JD.value
      };
      if (!DD.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const JD = new hD(DD.common.issues);
          return this._error = JD, this._error
        }
      }
    };

    function MD(DD) {
      if (!DD) return {};
      const {
        errorMap: JD,
        invalid_type_error: FD,
        required_error: kD,
        description: sD
      } = DD;
      if (JD && (FD || kD)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (JD) return {
        errorMap: JD,
        description: sD
      };
      return {
        errorMap: (JD, sD) => {
          var UD, xD;
          const {
            message: dD
          } = DD;
          return "invalid_enum_value" === JD.code ? {
            message: null !== dD && void 0 !== dD ? dD : sD.defaultError
          } : "undefined" === typeof sD.data ? {
            message: null !== (UD = null !== dD && void 0 !== dD ? dD : kD) && void 0 !== UD ? UD : sD.defaultError
          } : "invalid_type" !== JD.code ? {
            message: sD.defaultError
          } : {
            message: null !== (xD = null !== dD && void 0 !== dD ? dD : FD) && void 0 !== xD ? xD : sD.defaultError
          }
        },
        description: sD
      }
    }
    class ND {
      constructor(DD) {
        this.spa = this.safeParseAsync, this._def = DD, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(DD) {
        return eD(DD.data)
      }
      _getOrReturnCtx(DD, JD) {
        return JD || {
          common: DD.parent.common,
          data: DD.data,
          parsedType: eD(DD.data),
          schemaErrorMap: this._def.errorMap,
          path: DD.path,
          parent: DD.parent
        }
      }
      _processInputParams(DD) {
        return {
          status: new fD,
          ctx: {
            common: DD.parent.common,
            data: DD.data,
            parsedType: eD(DD.data),
            schemaErrorMap: this._def.errorMap,
            path: DD.path,
            parent: DD.parent
          }
        }
      }
      _parseSync(DD) {
        const JD = this._parse(DD);
        if (VD(JD)) throw new Error("Synchronous parse encountered promise.");
        return JD
      }
      _parseAsync(DD) {
        const JD = this._parse(DD);
        return Promise.resolve(JD)
      }
      parse(DD, JD) {
        const FD = this.safeParse(DD, JD);
        if (FD.success) return FD.data;
        throw FD.error
      }
      safeParse(DD, JD) {
        var FD;
        const kD = {
            common: {
              issues: [],
              async: null !== (FD = null === JD || void 0 === JD ? void 0 : JD.async) && void 0 !== FD && FD,
              contextualErrorMap: null === JD || void 0 === JD ? void 0 : JD.errorMap
            },
            path: (null === JD || void 0 === JD ? void 0 : JD.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: DD,
            parsedType: eD(DD)
          },
          sD = this._parseSync({
            data: DD,
            path: kD.path,
            parent: kD
          });
        return YD(kD, sD)
      }
      async parseAsync(DD, JD) {
        const FD = await this.safeParseAsync(DD, JD);
        if (FD.success) return FD.data;
        throw FD.error
      }
      async safeParseAsync(DD, JD) {
        const FD = {
            common: {
              issues: [],
              contextualErrorMap: null === JD || void 0 === JD ? void 0 : JD.errorMap,
              async: !0
            },
            path: (null === JD || void 0 === JD ? void 0 : JD.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: DD,
            parsedType: eD(DD)
          },
          kD = this._parse({
            data: DD,
            path: FD.path,
            parent: FD
          }),
          sD = await (VD(kD) ? kD : Promise.resolve(kD));
        return YD(FD, sD)
      }
      refine(DD, JD) {
        const FD = DD => "string" === typeof JD || "undefined" === typeof JD ? {
          message: JD
        } : "function" === typeof JD ? JD(DD) : JD;
        return this._refinement(((JD, kD) => {
          const sD = DD(JD),
            UD = () => kD.addIssue({
              code: yD.custom,
              ...FD(JD)
            });
          return "undefined" !== typeof Promise && sD instanceof Promise ? sD.then((DD => !!DD || (UD(), !1))) : !!sD || (UD(), !1)
        }))
      }
      refinement(DD, JD) {
        return this._refinement(((FD, kD) => !!DD(FD) || (kD.addIssue("function" === typeof JD ? JD(FD, kD) : JD), !1)))
      }
      _refinement(DD) {
        return new EJ({
          schema: this,
          typeName: OJ.ZodEffects,
          effect: {
            type: "refinement",
            refinement: DD
          }
        })
      }
      superRefine(DD) {
        return this._refinement(DD)
      }
      optional() {
        return YJ.create(this, this._def)
      }
      nullable() {
        return MJ.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return hJ.create(this, this._def)
      }
      promise() {
        return KJ.create(this, this._def)
      }
      or(DD) {
        return BJ.create([this, DD], this._def)
      }
      and(DD) {
        return nJ.create(this, DD, this._def)
      }
      transform(DD) {
        return new EJ({
          ...MD(this._def),
          schema: this,
          typeName: OJ.ZodEffects,
          effect: {
            type: "transform",
            transform: DD
          }
        })
      }
      default (DD) {
        const JD = "function" === typeof DD ? DD : () => DD;
        return new NJ({
          ...MD(this._def),
          innerType: this,
          defaultValue: JD,
          typeName: OJ.ZodDefault
        })
      }
      brand() {
        return new oJ({
          typeName: OJ.ZodBranded,
          type: this,
          ...MD(this._def)
        })
      } catch (DD) {
        const JD = "function" === typeof DD ? DD : () => DD;
        return new aJ({
          ...MD(this._def),
          innerType: this,
          catchValue: JD,
          typeName: OJ.ZodCatch
        })
      }
      describe(DD) {
        return new(0, this.constructor)({
          ...this._def,
          description: DD
        })
      }
      pipe(DD) {
        return gJ.create(this, DD)
      }
      readonly() {
        return vJ.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const aD = /^c[^\s-]{8,}$/i,
      RD = /^[0-9a-z]+$/,
      HD = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      oD = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      gD = /^[a-z0-9_-]{21}$/i,
      vD = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      PD = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let lD;
    const OD = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      QD = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      XD = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      wD = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      WD = new RegExp(`^${wD}$`);

    function AD(DD) {
      let JD = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return DD.precision ? JD = `${JD}\\.\\d{${DD.precision}}` : null == DD.precision && (JD = `${JD}(\\.\\d+)?`), JD
    }

    function DJ(DD) {
      let JD = `${wD}T${AD(DD)}`;
      const FD = [];
      return FD.push(DD.local ? "Z?" : "Z"), DD.offset && FD.push("([+-]\\d{2}:?\\d{2})"), JD = `${JD}(${FD.join("|")})`, new RegExp(`^${JD}$`)
    }

    function JJ(DD, JD) {
      return !("v4" !== JD && JD || !OD.test(DD)) || !("v6" !== JD && JD || !QD.test(DD))
    }
    class FJ extends ND {
      _parse(DD) {
        this._def.coerce && (DD.data = String(DD.data));
        if (this._getType(DD) !== tD.string) {
          const JD = this._getOrReturnCtx(DD);
          return SD(JD, {
            code: yD.invalid_type,
            expected: tD.string,
            received: JD.parsedType
          }), nD
        }
        const JD = new fD;
        let FD;
        for (const sD of this._def.checks)
          if ("min" === sD.kind) DD.data.length < sD.value && (FD = this._getOrReturnCtx(DD, FD), SD(FD, {
            code: yD.too_small,
            minimum: sD.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: sD.message
          }), JD.rK());
          else if ("max" === sD.kind) DD.data.length > sD.value && (FD = this._getOrReturnCtx(DD, FD), SD(FD, {
          code: yD.too_big,
          maximum: sD.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: sD.message
        }), JD.rK());
        else if ("length" === sD.kind) {
          const kD = DD.data.length > sD.value,
            UD = DD.data.length < sD.value;
          (kD || UD) && (FD = this._getOrReturnCtx(DD, FD), kD ? SD(FD, {
            code: yD.too_big,
            maximum: sD.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: sD.message
          }) : UD && SD(FD, {
            code: yD.too_small,
            minimum: sD.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: sD.message
          }), JD.rK())
        } else if ("email" === sD.kind) PD.test(DD.data) || (FD = this._getOrReturnCtx(DD, FD), SD(FD, {
          validation: "email",
          code: yD.invalid_string,
          message: sD.message
        }), JD.rK());
        else if ("emoji" === sD.kind) lD || (lD = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), lD.test(DD.data) || (FD = this._getOrReturnCtx(DD, FD), SD(FD, {
          validation: "emoji",
          code: yD.invalid_string,
          message: sD.message
        }), JD.rK());
        else if ("uuid" === sD.kind) oD.test(DD.data) || (FD = this._getOrReturnCtx(DD, FD), SD(FD, {
          validation: "uuid",
          code: yD.invalid_string,
          message: sD.message
        }), JD.rK());
        else if ("nanoid" === sD.kind) gD.test(DD.data) || (FD = this._getOrReturnCtx(DD, FD), SD(FD, {
          validation: "nanoid",
          code: yD.invalid_string,
          message: sD.message
        }), JD.rK());
        else if ("cuid" === sD.kind) aD.test(DD.data) || (FD = this._getOrReturnCtx(DD, FD), SD(FD, {
          validation: "cuid",
          code: yD.invalid_string,
          message: sD.message
        }), JD.rK());
        else if ("cuid2" === sD.kind) RD.test(DD.data) || (FD = this._getOrReturnCtx(DD, FD), SD(FD, {
          validation: "cuid2",
          code: yD.invalid_string,
          message: sD.message
        }), JD.rK());
        else if ("ulid" === sD.kind) HD.test(DD.data) || (FD = this._getOrReturnCtx(DD, FD), SD(FD, {
          validation: "ulid",
          code: yD.invalid_string,
          message: sD.message
        }), JD.rK());
        else if ("url" === sD.kind) try {
          new URL(DD.data)
        } catch (kD) {
          FD = this._getOrReturnCtx(DD, FD), SD(FD, {
            validation: "url",
            code: yD.invalid_string,
            message: sD.message
          }), JD.rK()
        } else if ("regex" === sD.kind) {
          sD.regex.lastIndex = 0;
          sD.regex.test(DD.data) || (FD = this._getOrReturnCtx(DD, FD), SD(FD, {
            validation: "regex",
            code: yD.invalid_string,
            message: sD.message
          }), JD.rK())
        } else if ("trim" === sD.kind) DD.data = DD.data.trim();
        else if ("includes" === sD.kind) DD.data.includes(sD.value, sD.position) || (FD = this._getOrReturnCtx(DD, FD), SD(FD, {
          code: yD.invalid_string,
          validation: {
            includes: sD.value,
            position: sD.position
          },
          message: sD.message
        }), JD.rK());
        else if ("toLowerCase" === sD.kind) DD.data = DD.data.toLowerCase();
        else if ("toUpperCase" === sD.kind) DD.data = DD.data.toUpperCase();
        else if ("startsWith" === sD.kind) DD.data.startsWith(sD.value) || (FD = this._getOrReturnCtx(DD, FD), SD(FD, {
          code: yD.invalid_string,
          validation: {
            startsWith: sD.value
          },
          message: sD.message
        }), JD.rK());
        else if ("endsWith" === sD.kind) DD.data.endsWith(sD.value) || (FD = this._getOrReturnCtx(DD, FD), SD(FD, {
          code: yD.invalid_string,
          validation: {
            endsWith: sD.value
          },
          message: sD.message
        }), JD.rK());
        else if ("datetime" === sD.kind) {
          DJ(sD).test(DD.data) || (FD = this._getOrReturnCtx(DD, FD), SD(FD, {
            code: yD.invalid_string,
            validation: "datetime",
            message: sD.message
          }), JD.rK())
        } else if ("date" === sD.kind) {
          WD.test(DD.data) || (FD = this._getOrReturnCtx(DD, FD), SD(FD, {
            code: yD.invalid_string,
            validation: "date",
            message: sD.message
          }), JD.rK())
        } else if ("time" === sD.kind) {
          new RegExp(`^${AD(sD)}$`).test(DD.data) || (FD = this._getOrReturnCtx(DD, FD), SD(FD, {
            code: yD.invalid_string,
            validation: "time",
            message: sD.message
          }), JD.rK())
        } else "duration" === sD.kind ? vD.test(DD.data) || (FD = this._getOrReturnCtx(DD, FD), SD(FD, {
          validation: "duration",
          code: yD.invalid_string,
          message: sD.message
        }), JD.rK()) : "ip" === sD.kind ? JJ(DD.data, sD.version) || (FD = this._getOrReturnCtx(DD, FD), SD(FD, {
          validation: "ip",
          code: yD.invalid_string,
          message: sD.message
        }), JD.rK()) : "base64" === sD.kind ? XD.test(DD.data) || (FD = this._getOrReturnCtx(DD, FD), SD(FD, {
          validation: "base64",
          code: yD.invalid_string,
          message: sD.message
        }), JD.rK()) : uD.assertNever(sD);
        return {
          status: JD.value,
          value: DD.data
        }
      }
      _regex(DD, JD, FD) {
        return this.refinement((JD => DD.test(JD)), {
          validation: JD,
          code: yD.invalid_string,
          ...iD.errToObj(FD)
        })
      }
      _addCheck(DD) {
        return new FJ({
          ...this._def,
          checks: [...this._def.checks, DD]
        })
      }
      email(DD) {
        return this._addCheck({
          kind: "email",
          ...iD.errToObj(DD)
        })
      }
      url(DD) {
        return this._addCheck({
          kind: "url",
          ...iD.errToObj(DD)
        })
      }
      emoji(DD) {
        return this._addCheck({
          kind: "emoji",
          ...iD.errToObj(DD)
        })
      }
      uuid(DD) {
        return this._addCheck({
          kind: "uuid",
          ...iD.errToObj(DD)
        })
      }
      nanoid(DD) {
        return this._addCheck({
          kind: "nanoid",
          ...iD.errToObj(DD)
        })
      }
      cuid(DD) {
        return this._addCheck({
          kind: "cuid",
          ...iD.errToObj(DD)
        })
      }
      cuid2(DD) {
        return this._addCheck({
          kind: "cuid2",
          ...iD.errToObj(DD)
        })
      }
      ulid(DD) {
        return this._addCheck({
          kind: "ulid",
          ...iD.errToObj(DD)
        })
      }
      base64(DD) {
        return this._addCheck({
          kind: "base64",
          ...iD.errToObj(DD)
        })
      }
      ip(DD) {
        return this._addCheck({
          kind: "ip",
          ...iD.errToObj(DD)
        })
      }
      datetime(DD) {
        var JD, FD;
        return "string" === typeof DD ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: DD
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === DD || void 0 === DD ? void 0 : DD.precision) ? null : null === DD || void 0 === DD ? void 0 : DD.precision,
          offset: null !== (JD = null === DD || void 0 === DD ? void 0 : DD.offset) && void 0 !== JD && JD,
          local: null !== (FD = null === DD || void 0 === DD ? void 0 : DD.local) && void 0 !== FD && FD,
          ...iD.errToObj(null === DD || void 0 === DD ? void 0 : DD.message)
        })
      }
      date(DD) {
        return this._addCheck({
          kind: "date",
          message: DD
        })
      }
      time(DD) {
        return "string" === typeof DD ? this._addCheck({
          kind: "time",
          precision: null,
          message: DD
        }) : this._addCheck({
          kind: "time",
          precision: "undefined" === typeof(null === DD || void 0 === DD ? void 0 : DD.precision) ? null : null === DD || void 0 === DD ? void 0 : DD.precision,
          ...iD.errToObj(null === DD || void 0 === DD ? void 0 : DD.message)
        })
      }
      duration(DD) {
        return this._addCheck({
          kind: "duration",
          ...iD.errToObj(DD)
        })
      }
      regex(DD, JD) {
        return this._addCheck({
          kind: "regex",
          regex: DD,
          ...iD.errToObj(JD)
        })
      }
      includes(DD, JD) {
        return this._addCheck({
          kind: "includes",
          value: DD,
          position: null === JD || void 0 === JD ? void 0 : JD.position,
          ...iD.errToObj(null === JD || void 0 === JD ? void 0 : JD.message)
        })
      }
      startsWith(DD, JD) {
        return this._addCheck({
          kind: "startsWith",
          value: DD,
          ...iD.errToObj(JD)
        })
      }
      endsWith(DD, JD) {
        return this._addCheck({
          kind: "endsWith",
          value: DD,
          ...iD.errToObj(JD)
        })
      }
      min(DD, JD) {
        return this._addCheck({
          kind: "min",
          value: DD,
          ...iD.errToObj(JD)
        })
      }
      max(DD, JD) {
        return this._addCheck({
          kind: "max",
          value: DD,
          ...iD.errToObj(JD)
        })
      }
      length(DD, JD) {
        return this._addCheck({
          kind: "length",
          value: DD,
          ...iD.errToObj(JD)
        })
      }
      nonempty(DD) {
        return this.min(1, iD.errToObj(DD))
      }
      trim() {
        return new FJ({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new FJ({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new FJ({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((DD => "datetime" === DD.kind))
      }
      get isDate() {
        return !!this._def.checks.find((DD => "date" === DD.kind))
      }
      get isTime() {
        return !!this._def.checks.find((DD => "time" === DD.kind))
      }
      get isDuration() {
        return !!this._def.checks.find((DD => "duration" === DD.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((DD => "email" === DD.kind))
      }
      get isURL() {
        return !!this._def.checks.find((DD => "url" === DD.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((DD => "emoji" === DD.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((DD => "uuid" === DD.kind))
      }
      get isNANOID() {
        return !!this._def.checks.find((DD => "nanoid" === DD.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((DD => "cuid" === DD.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((DD => "cuid2" === DD.kind))
      }
      get isULID() {
        return !!this._def.checks.find((DD => "ulid" === DD.kind))
      }
      get isIP() {
        return !!this._def.checks.find((DD => "ip" === DD.kind))
      }
      get isBase64() {
        return !!this._def.checks.find((DD => "base64" === DD.kind))
      }
      get minLength() {
        let DD = null;
        for (const JD of this._def.checks) "min" === JD.kind && (null === DD || JD.value > DD) && (DD = JD.value);
        return DD
      }
      get maxLength() {
        let DD = null;
        for (const JD of this._def.checks) "max" === JD.kind && (null === DD || JD.value < DD) && (DD = JD.value);
        return DD
      }
    }

    function kJ(DD, JD) {
      const FD = (DD.toString().split(".")[1] || "").length,
        kD = (JD.toString().split(".")[1] || "").length,
        sD = FD > kD ? FD : kD;
      return parseInt(DD.toFixed(sD).replace(".", "")) % parseInt(JD.toFixed(sD).replace(".", "")) / Math.pow(10, sD)
    }
    FJ.create = DD => {
      var JD;
      return new FJ({
        checks: [],
        typeName: OJ.ZodString,
        coerce: null !== (JD = null === DD || void 0 === DD ? void 0 : DD.coerce) && void 0 !== JD && JD,
        ...MD(DD)
      })
    };
    class sJ extends ND {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(DD) {
        this._def.coerce && (DD.data = Number(DD.data));
        if (this._getType(DD) !== tD.number) {
          const JD = this._getOrReturnCtx(DD);
          return SD(JD, {
            code: yD.invalid_type,
            expected: tD.number,
            received: JD.parsedType
          }), nD
        }
        let JD;
        const FD = new fD;
        for (const kD of this._def.checks)
          if ("int" === kD.kind) uD.isInteger(DD.data) || (JD = this._getOrReturnCtx(DD, JD), SD(JD, {
            code: yD.invalid_type,
            expected: "integer",
            received: "float",
            message: kD.message
          }), FD.rK());
          else if ("min" === kD.kind) {
          (kD.inclusive ? DD.data < kD.value : DD.data <= kD.value) && (JD = this._getOrReturnCtx(DD, JD), SD(JD, {
            code: yD.too_small,
            minimum: kD.value,
            type: "number",
            inclusive: kD.inclusive,
            exact: !1,
            message: kD.message
          }), FD.rK())
        } else if ("max" === kD.kind) {
          (kD.inclusive ? DD.data > kD.value : DD.data >= kD.value) && (JD = this._getOrReturnCtx(DD, JD), SD(JD, {
            code: yD.too_big,
            maximum: kD.value,
            type: "number",
            inclusive: kD.inclusive,
            exact: !1,
            message: kD.message
          }), FD.rK())
        } else "multipleOf" === kD.kind ? 0 !== kJ(DD.data, kD.value) && (JD = this._getOrReturnCtx(DD, JD), SD(JD, {
          code: yD.not_multiple_of,
          multipleOf: kD.value,
          message: kD.message
        }), FD.rK()) : "finite" === kD.kind ? Number.isFinite(DD.data) || (JD = this._getOrReturnCtx(DD, JD), SD(JD, {
          code: yD.not_finite,
          message: kD.message
        }), FD.rK()) : uD.assertNever(kD);
        return {
          status: FD.value,
          value: DD.data
        }
      }
      gte(DD, JD) {
        return this.setLimit("min", DD, !0, iD.toString(JD))
      }
      gt(DD, JD) {
        return this.setLimit("min", DD, !1, iD.toString(JD))
      }
      lte(DD, JD) {
        return this.setLimit("max", DD, !0, iD.toString(JD))
      }
      lt(DD, JD) {
        return this.setLimit("max", DD, !1, iD.toString(JD))
      }
      setLimit(DD, JD, FD, kD) {
        return new sJ({
          ...this._def,
          checks: [...this._def.checks, {
            kind: DD,
            value: JD,
            inclusive: FD,
            message: iD.toString(kD)
          }]
        })
      }
      _addCheck(DD) {
        return new sJ({
          ...this._def,
          checks: [...this._def.checks, DD]
        })
      }
      int(DD) {
        return this._addCheck({
          kind: "int",
          message: iD.toString(DD)
        })
      }
      positive(DD) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: iD.toString(DD)
        })
      }
      negative(DD) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: iD.toString(DD)
        })
      }
      nonpositive(DD) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: iD.toString(DD)
        })
      }
      nonnegative(DD) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: iD.toString(DD)
        })
      }
      multipleOf(DD, JD) {
        return this._addCheck({
          kind: "multipleOf",
          value: DD,
          message: iD.toString(JD)
        })
      }
      finite(DD) {
        return this._addCheck({
          kind: "finite",
          message: iD.toString(DD)
        })
      }
      safe(DD) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: iD.toString(DD)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: iD.toString(DD)
        })
      }
      get minValue() {
        let DD = null;
        for (const JD of this._def.checks) "min" === JD.kind && (null === DD || JD.value > DD) && (DD = JD.value);
        return DD
      }
      get maxValue() {
        let DD = null;
        for (const JD of this._def.checks) "max" === JD.kind && (null === DD || JD.value < DD) && (DD = JD.value);
        return DD
      }
      get isInt() {
        return !!this._def.checks.find((DD => "int" === DD.kind || "multipleOf" === DD.kind && uD.isInteger(DD.value)))
      }
      get isFinite() {
        let DD = null,
          JD = null;
        for (const FD of this._def.checks) {
          if ("finite" === FD.kind || "int" === FD.kind || "multipleOf" === FD.kind) return !0;
          "min" === FD.kind ? (null === JD || FD.value > JD) && (JD = FD.value) : "max" === FD.kind && (null === DD || FD.value < DD) && (DD = FD.value)
        }
        return Number.isFinite(JD) && Number.isFinite(DD)
      }
    }
    sJ.create = DD => new sJ({
      checks: [],
      typeName: OJ.ZodNumber,
      coerce: (null === DD || void 0 === DD ? void 0 : DD.coerce) || !1,
      ...MD(DD)
    });
    class UJ extends ND {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(DD) {
        this._def.coerce && (DD.data = BigInt(DD.data));
        if (this._getType(DD) !== tD.bigint) {
          const JD = this._getOrReturnCtx(DD);
          return SD(JD, {
            code: yD.invalid_type,
            expected: tD.bigint,
            received: JD.parsedType
          }), nD
        }
        let JD;
        const FD = new fD;
        for (const kD of this._def.checks)
          if ("min" === kD.kind) {
            (kD.inclusive ? DD.data < kD.value : DD.data <= kD.value) && (JD = this._getOrReturnCtx(DD, JD), SD(JD, {
              code: yD.too_small,
              type: "bigint",
              minimum: kD.value,
              inclusive: kD.inclusive,
              message: kD.message
            }), FD.rK())
          } else if ("max" === kD.kind) {
          (kD.inclusive ? DD.data > kD.value : DD.data >= kD.value) && (JD = this._getOrReturnCtx(DD, JD), SD(JD, {
            code: yD.too_big,
            type: "bigint",
            maximum: kD.value,
            inclusive: kD.inclusive,
            message: kD.message
          }), FD.rK())
        } else "multipleOf" === kD.kind ? DD.data % kD.value !== BigInt(0) && (JD = this._getOrReturnCtx(DD, JD), SD(JD, {
          code: yD.not_multiple_of,
          multipleOf: kD.value,
          message: kD.message
        }), FD.rK()) : uD.assertNever(kD);
        return {
          status: FD.value,
          value: DD.data
        }
      }
      gte(DD, JD) {
        return this.setLimit("min", DD, !0, iD.toString(JD))
      }
      gt(DD, JD) {
        return this.setLimit("min", DD, !1, iD.toString(JD))
      }
      lte(DD, JD) {
        return this.setLimit("max", DD, !0, iD.toString(JD))
      }
      lt(DD, JD) {
        return this.setLimit("max", DD, !1, iD.toString(JD))
      }
      setLimit(DD, JD, FD, kD) {
        return new UJ({
          ...this._def,
          checks: [...this._def.checks, {
            kind: DD,
            value: JD,
            inclusive: FD,
            message: iD.toString(kD)
          }]
        })
      }
      _addCheck(DD) {
        return new UJ({
          ...this._def,
          checks: [...this._def.checks, DD]
        })
      }
      positive(DD) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: iD.toString(DD)
        })
      }
      negative(DD) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: iD.toString(DD)
        })
      }
      nonpositive(DD) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: iD.toString(DD)
        })
      }
      nonnegative(DD) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: iD.toString(DD)
        })
      }
      multipleOf(DD, JD) {
        return this._addCheck({
          kind: "multipleOf",
          value: DD,
          message: iD.toString(JD)
        })
      }
      get minValue() {
        let DD = null;
        for (const JD of this._def.checks) "min" === JD.kind && (null === DD || JD.value > DD) && (DD = JD.value);
        return DD
      }
      get maxValue() {
        let DD = null;
        for (const JD of this._def.checks) "max" === JD.kind && (null === DD || JD.value < DD) && (DD = JD.value);
        return DD
      }
    }
    UJ.create = DD => {
      var JD;
      return new UJ({
        checks: [],
        typeName: OJ.ZodBigInt,
        coerce: null !== (JD = null === DD || void 0 === DD ? void 0 : DD.coerce) && void 0 !== JD && JD,
        ...MD(DD)
      })
    };
    class xJ extends ND {
      _parse(DD) {
        this._def.coerce && (DD.data = Boolean(DD.data));
        if (this._getType(DD) !== tD.boolean) {
          const JD = this._getOrReturnCtx(DD);
          return SD(JD, {
            code: yD.invalid_type,
            expected: tD.boolean,
            received: JD.parsedType
          }), nD
        }
        return ID(DD.data)
      }
    }
    xJ.create = DD => new xJ({
      typeName: OJ.ZodBoolean,
      coerce: (null === DD || void 0 === DD ? void 0 : DD.coerce) || !1,
      ...MD(DD)
    });
    class dJ extends ND {
      _parse(DD) {
        this._def.coerce && (DD.data = new Date(DD.data));
        if (this._getType(DD) !== tD.date) {
          const JD = this._getOrReturnCtx(DD);
          return SD(JD, {
            code: yD.invalid_type,
            expected: tD.date,
            received: JD.parsedType
          }), nD
        }
        if (isNaN(DD.data.getTime())) {
          return SD(this._getOrReturnCtx(DD), {
            code: yD.invalid_date
          }), nD
        }
        const JD = new fD;
        let FD;
        for (const kD of this._def.checks) "min" === kD.kind ? DD.data.getTime() < kD.value && (FD = this._getOrReturnCtx(DD, FD), SD(FD, {
          code: yD.too_small,
          message: kD.message,
          inclusive: !0,
          exact: !1,
          minimum: kD.value,
          type: "date"
        }), JD.rK()) : "max" === kD.kind ? DD.data.getTime() > kD.value && (FD = this._getOrReturnCtx(DD, FD), SD(FD, {
          code: yD.too_big,
          message: kD.message,
          inclusive: !0,
          exact: !1,
          maximum: kD.value,
          type: "date"
        }), JD.rK()) : uD.assertNever(kD);
        return {
          status: JD.value,
          value: new Date(DD.data.getTime())
        }
      }
      _addCheck(DD) {
        return new dJ({
          ...this._def,
          checks: [...this._def.checks, DD]
        })
      }
      min(DD, JD) {
        return this._addCheck({
          kind: "min",
          value: DD.getTime(),
          message: iD.toString(JD)
        })
      }
      max(DD, JD) {
        return this._addCheck({
          kind: "max",
          value: DD.getTime(),
          message: iD.toString(JD)
        })
      }
      get minDate() {
        let DD = null;
        for (const JD of this._def.checks) "min" === JD.kind && (null === DD || JD.value > DD) && (DD = JD.value);
        return null != DD ? new Date(DD) : null
      }
      get maxDate() {
        let DD = null;
        for (const JD of this._def.checks) "max" === JD.kind && (null === DD || JD.value < DD) && (DD = JD.value);
        return null != DD ? new Date(DD) : null
      }
    }
    dJ.create = DD => new dJ({
      checks: [],
      coerce: (null === DD || void 0 === DD ? void 0 : DD.coerce) || !1,
      typeName: OJ.ZodDate,
      ...MD(DD)
    });
    class uJ extends ND {
      _parse(DD) {
        if (this._getType(DD) !== tD.symbol) {
          const JD = this._getOrReturnCtx(DD);
          return SD(JD, {
            code: yD.invalid_type,
            expected: tD.symbol,
            received: JD.parsedType
          }), nD
        }
        return ID(DD.data)
      }
    }
    uJ.create = DD => new uJ({
      typeName: OJ.ZodSymbol,
      ...MD(DD)
    });
    class pJ extends ND {
      _parse(DD) {
        if (this._getType(DD) !== tD.undefined) {
          const JD = this._getOrReturnCtx(DD);
          return SD(JD, {
            code: yD.invalid_type,
            expected: tD.undefined,
            received: JD.parsedType
          }), nD
        }
        return ID(DD.data)
      }
    }
    pJ.create = DD => new pJ({
      typeName: OJ.ZodUndefined,
      ...MD(DD)
    });
    class zJ extends ND {
      _parse(DD) {
        if (this._getType(DD) !== tD.null) {
          const JD = this._getOrReturnCtx(DD);
          return SD(JD, {
            code: yD.invalid_type,
            expected: tD.null,
            received: JD.parsedType
          }), nD
        }
        return ID(DD.data)
      }
    }
    zJ.create = DD => new zJ({
      typeName: OJ.ZodNull,
      ...MD(DD)
    });
    class jJ extends ND {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(DD) {
        return ID(DD.data)
      }
    }
    jJ.create = DD => new jJ({
      typeName: OJ.ZodAny,
      ...MD(DD)
    });
    class tJ extends ND {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(DD) {
        return ID(DD.data)
      }
    }
    tJ.create = DD => new tJ({
      typeName: OJ.ZodUnknown,
      ...MD(DD)
    });
    class eJ extends ND {
      _parse(DD) {
        const JD = this._getOrReturnCtx(DD);
        return SD(JD, {
          code: yD.invalid_type,
          expected: tD.never,
          received: JD.parsedType
        }), nD
      }
    }
    eJ.create = DD => new eJ({
      typeName: OJ.ZodNever,
      ...MD(DD)
    });
    class yJ extends ND {
      _parse(DD) {
        if (this._getType(DD) !== tD.undefined) {
          const JD = this._getOrReturnCtx(DD);
          return SD(JD, {
            code: yD.invalid_type,
            expected: tD.void,
            received: JD.parsedType
          }), nD
        }
        return ID(DD.data)
      }
    }
    yJ.create = DD => new yJ({
      typeName: OJ.ZodVoid,
      ...MD(DD)
    });
    class hJ extends ND {
      _parse(DD) {
        const {
          ctx: JD,
          status: FD
        } = this._processInputParams(DD), kD = this._def;
        if (JD.parsedType !== tD.array) return SD(JD, {
          code: yD.invalid_type,
          expected: tD.array,
          received: JD.parsedType
        }), nD;
        if (null !== kD.exactLength) {
          const DD = JD.data.length > kD.exactLength.value,
            sD = JD.data.length < kD.exactLength.value;
          (DD || sD) && (SD(JD, {
            code: DD ? yD.too_big : yD.too_small,
            minimum: sD ? kD.exactLength.value : void 0,
            maximum: DD ? kD.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: kD.exactLength.message
          }), FD.rK())
        }
        if (null !== kD.minLength && JD.data.length < kD.minLength.value && (SD(JD, {
            code: yD.too_small,
            minimum: kD.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: kD.minLength.message
          }), FD.rK()), null !== kD.maxLength && JD.data.length > kD.maxLength.value && (SD(JD, {
            code: yD.too_big,
            maximum: kD.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: kD.maxLength.message
          }), FD.rK()), JD.common.async) return Promise.all([...JD.data].map(((DD, FD) => kD.type._parseAsync(new ED(JD, DD, JD.path, FD))))).then((DD => fD.mergeArray(FD, DD)));
        const sD = [...JD.data].map(((DD, FD) => kD.type._parseSync(new ED(JD, DD, JD.path, FD))));
        return fD.mergeArray(FD, sD)
      }
      get element() {
        return this._def.type
      }
      min(DD, JD) {
        return new hJ({
          ...this._def,
          minLength: {
            value: DD,
            message: iD.toString(JD)
          }
        })
      }
      max(DD, JD) {
        return new hJ({
          ...this._def,
          maxLength: {
            value: DD,
            message: iD.toString(JD)
          }
        })
      }
      length(DD, JD) {
        return new hJ({
          ...this._def,
          exactLength: {
            value: DD,
            message: iD.toString(JD)
          }
        })
      }
      nonempty(DD) {
        return this.min(1, DD)
      }
    }

    function rJ(DD) {
      if (DD instanceof GJ) {
        const JD = {};
        for (const FD in DD.shape) {
          const kD = DD.shape[FD];
          JD[FD] = YJ.create(rJ(kD))
        }
        return new GJ({
          ...DD._def,
          shape: () => JD
        })
      }
      return DD instanceof hJ ? new hJ({
        ...DD._def,
        type: rJ(DD.element)
      }) : DD instanceof YJ ? YJ.create(rJ(DD.unwrap())) : DD instanceof MJ ? MJ.create(rJ(DD.unwrap())) : DD instanceof qJ ? qJ.create(DD.items.map((DD => rJ(DD)))) : DD
    }
    hJ.create = (DD, JD) => new hJ({
      type: DD,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: OJ.ZodArray,
      ...MD(JD)
    });
    class GJ extends ND {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const DD = this._def.shape(),
          JD = uD.objectKeys(DD);
        return this._cached = {
          shape: DD,
          keys: JD
        }
      }
      _parse(DD) {
        if (this._getType(DD) !== tD.object) {
          const JD = this._getOrReturnCtx(DD);
          return SD(JD, {
            code: yD.invalid_type,
            expected: tD.object,
            received: JD.parsedType
          }), nD
        }
        const {
          status: JD,
          ctx: FD
        } = this._processInputParams(DD), {
          shape: kD,
          keys: sD
        } = this._getCached(), UD = [];
        if (!(this._def.catchall instanceof eJ && "strip" === this._def.unknownKeys))
          for (const dD in FD.data) sD.includes(dD) || UD.push(dD);
        const xD = [];
        for (const dD of sD) {
          const DD = kD[dD],
            JD = FD.data[dD];
          xD.push({
            key: {
              status: "valid",
              value: dD
            },
            value: DD._parse(new ED(FD, JD, FD.path, dD)),
            alwaysSet: dD in FD.data
          })
        }
        if (this._def.catchall instanceof eJ) {
          const DD = this._def.unknownKeys;
          if ("passthrough" === DD)
            for (const JD of UD) xD.push({
              key: {
                status: "valid",
                value: JD
              },
              value: {
                status: "valid",
                value: FD.data[JD]
              }
            });
          else if ("strict" === DD) UD.length > 0 && (SD(FD, {
            code: yD.unrecognized_keys,
            keys: UD
          }), JD.rK());
          else if ("strip" !== DD) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const DD = this._def.catchall;
          for (const JD of UD) {
            const kD = FD.data[JD];
            xD.push({
              key: {
                status: "valid",
                value: JD
              },
              value: DD._parse(new ED(FD, kD, FD.path, JD)),
              alwaysSet: JD in FD.data
            })
          }
        }
        return FD.common.async ? Promise.resolve().then((async () => {
          const DD = [];
          for (const JD of xD) {
            const FD = await JD.key,
              kD = await JD.value;
            DD.push({
              key: FD,
              value: kD,
              alwaysSet: JD.alwaysSet
            })
          }
          return DD
        })).then((DD => fD.mergeObjectSync(JD, DD))) : fD.mergeObjectSync(JD, xD)
      }
      get shape() {
        return this._def.shape()
      }
      strict(DD) {
        return iD.errToObj, new GJ({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== DD ? {
            errorMap: (JD, FD) => {
              var kD, sD, UD, xD;
              const dD = null !== (UD = null === (sD = (kD = this._def).errorMap) || void 0 === sD ? void 0 : sD.call(kD, JD, FD).message) && void 0 !== UD ? UD : FD.defaultError;
              return "unrecognized_keys" === JD.code ? {
                message: null !== (xD = iD.errToObj(DD).message) && void 0 !== xD ? xD : dD
              } : {
                message: dD
              }
            }
          } : {}
        })
      }
      strip() {
        return new GJ({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new GJ({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(DD) {
        return new GJ({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...DD
          })
        })
      }
      merge(DD) {
        return new GJ({
          unknownKeys: DD._def.unknownKeys,
          catchall: DD._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...DD._def.shape()
          }),
          typeName: OJ.ZodObject
        })
      }
      setKey(DD, JD) {
        return this.augment({
          [DD]: JD
        })
      }
      catchall(DD) {
        return new GJ({
          ...this._def,
          catchall: DD
        })
      }
      pe(DD) {
        const JD = {};
        return uD.objectKeys(DD).forEach((FD => {
          DD[FD] && this.shape[FD] && (JD[FD] = this.shape[FD])
        })), new GJ({
          ...this._def,
          shape: () => JD
        })
      }
      omit(DD) {
        const JD = {};
        return uD.objectKeys(this.shape).forEach((FD => {
          DD[FD] || (JD[FD] = this.shape[FD])
        })), new GJ({
          ...this._def,
          shape: () => JD
        })
      }
      deepPartial() {
        return rJ(this)
      }
      partial(DD) {
        const JD = {};
        return uD.objectKeys(this.shape).forEach((FD => {
          const kD = this.shape[FD];
          DD && !DD[FD] ? JD[FD] = kD : JD[FD] = kD.optional()
        })), new GJ({
          ...this._def,
          shape: () => JD
        })
      }
      required(DD) {
        const JD = {};
        return uD.objectKeys(this.shape).forEach((FD => {
          if (DD && !DD[FD]) JD[FD] = this.shape[FD];
          else {
            let DD = this.shape[FD];
            for (; DD instanceof YJ;) DD = DD._def.innerType;
            JD[FD] = DD
          }
        })), new GJ({
          ...this._def,
          shape: () => JD
        })
      }
      keyof() {
        return TJ(uD.objectKeys(this.shape))
      }
    }
    GJ.create = (DD, JD) => new GJ({
      shape: () => DD,
      unknownKeys: "strip",
      catchall: eJ.create(),
      typeName: OJ.ZodObject,
      ...MD(JD)
    }), GJ.strictCreate = (DD, JD) => new GJ({
      shape: () => DD,
      unknownKeys: "strict",
      catchall: eJ.create(),
      typeName: OJ.ZodObject,
      ...MD(JD)
    }), GJ.lazycreate = (DD, JD) => new GJ({
      shape: DD,
      unknownKeys: "strip",
      catchall: eJ.create(),
      typeName: OJ.ZodObject,
      ...MD(JD)
    });
    class BJ extends ND {
      _parse(DD) {
        const {
          ctx: JD
        } = this._processInputParams(DD), FD = this._def.options;
        if (JD.common.async) return Promise.all(FD.map((async DD => {
          const FD = {
            ...JD,
            common: {
              ...JD.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await DD._parseAsync({
              data: JD.data,
              path: JD.path,
              parent: FD
            }),
            ctx: FD
          }
        }))).then((function(DD) {
          for (const JD of DD)
            if ("valid" === JD.result.status) return JD.result;
          for (const kD of DD)
            if ("rK" === kD.result.status) return JD.common.issues.push(...kD.ctx.common.issues), kD.result;
          const FD = DD.map((DD => new hD(DD.ctx.common.issues)));
          return SD(JD, {
            code: yD.invalid_union,
            unionErrors: FD
          }), nD
        }));
        {
          let DD;
          const kD = [];
          for (const UD of FD) {
            const FD = {
                ...JD,
                common: {
                  ...JD.common,
                  issues: []
                },
                parent: null
              },
              sD = UD._parseSync({
                data: JD.data,
                path: JD.path,
                parent: FD
              });
            if ("valid" === sD.status) return sD;
            "rK" !== sD.status || DD || (DD = {
              result: sD,
              ctx: FD
            }), FD.common.issues.length && kD.push(FD.common.issues)
          }
          if (DD) return JD.common.issues.push(...DD.ctx.common.issues), DD.result;
          const sD = kD.map((DD => new hD(DD)));
          return SD(JD, {
            code: yD.invalid_union,
            unionErrors: sD
          }), nD
        }
      }
      get options() {
        return this._def.options
      }
    }
    BJ.create = (DD, JD) => new BJ({
      options: DD,
      typeName: OJ.ZodUnion,
      ...MD(JD)
    });
    const LJ = DD => DD instanceof VJ ? LJ(DD.schema) : DD instanceof EJ ? LJ(DD.innerType()) : DD instanceof bJ ? [DD.value] : DD instanceof iJ ? DD.options : DD instanceof mJ ? uD.objectValues(DD.enum) : DD instanceof NJ ? LJ(DD._def.innerType) : DD instanceof pJ ? [void 0] : DD instanceof zJ ? [null] : DD instanceof YJ ? [void 0, ...LJ(DD.unwrap())] : DD instanceof MJ ? [null, ...LJ(DD.unwrap())] : DD instanceof oJ || DD instanceof vJ ? LJ(DD.unwrap()) : DD instanceof aJ ? LJ(DD._def.innerType) : [];
    class SJ extends ND {
      _parse(DD) {
        const {
          ctx: JD
        } = this._processInputParams(DD);
        if (JD.parsedType !== tD.object) return SD(JD, {
          code: yD.invalid_type,
          expected: tD.object,
          received: JD.parsedType
        }), nD;
        const FD = this.discriminator,
          kD = JD.data[FD],
          sD = this.optionsMap.get(kD);
        return sD ? JD.common.async ? sD._parseAsync({
          data: JD.data,
          path: JD.path,
          parent: JD
        }) : sD._parseSync({
          data: JD.data,
          path: JD.path,
          parent: JD
        }) : (SD(JD, {
          code: yD.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [FD]
        }), nD)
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
      static create(DD, JD, FD) {
        const kD = new Map;
        for (const sD of JD) {
          const JD = LJ(sD.shape[DD]);
          if (!JD.length) throw new Error(`A discriminator value for key \`${DD}\` could not be extracted from all schema options`);
          for (const FD of JD) {
            if (kD.has(FD)) throw new Error(`Discriminator property ${String(DD)} has duplicate value ${String(FD)}`);
            kD.set(FD, sD)
          }
        }
        return new SJ({
          typeName: OJ.ZodDiscriminatedUnion,
          discriminator: DD,
          options: JD,
          optionsMap: kD,
          ...MD(FD)
        })
      }
    }

    function fJ(DD, JD) {
      const FD = eD(DD),
        kD = eD(JD);
      if (DD === JD) return {
        valid: !0,
        data: DD
      };
      if (FD === tD.object && kD === tD.object) {
        const FD = uD.objectKeys(JD),
          kD = uD.objectKeys(DD).filter((DD => -1 !== FD.indexOf(DD))),
          sD = {
            ...DD,
            ...JD
          };
        for (const UD of kD) {
          const FD = fJ(DD[UD], JD[UD]);
          if (!FD.valid) return {
            valid: !1
          };
          sD[UD] = FD.data
        }
        return {
          valid: !0,
          data: sD
        }
      }
      if (FD === tD.array && kD === tD.array) {
        if (DD.length !== JD.length) return {
          valid: !1
        };
        const FD = [];
        for (let kD = 0; kD < DD.length; kD++) {
          const sD = fJ(DD[kD], JD[kD]);
          if (!sD.valid) return {
            valid: !1
          };
          FD.push(sD.data)
        }
        return {
          valid: !0,
          data: FD
        }
      }
      return FD === tD.date && kD === tD.date && +DD === +JD ? {
        valid: !0,
        data: DD
      } : {
        valid: !1
      }
    }
    class nJ extends ND {
      _parse(DD) {
        const {
          status: JD,
          ctx: FD
        } = this._processInputParams(DD), kD = (DD, kD) => {
          if (cD(DD) || cD(kD)) return nD;
          const sD = fJ(DD.value, kD.value);
          return sD.valid ? ((CD(DD) || CD(kD)) && JD.rK(), {
            status: JD.value,
            value: sD.data
          }) : (SD(FD, {
            code: yD.invalid_intersection_types
          }), nD)
        };
        return FD.common.async ? Promise.all([this._def.left._parseAsync({
          data: FD.data,
          path: FD.path,
          parent: FD
        }), this._def.right._parseAsync({
          data: FD.data,
          path: FD.path,
          parent: FD
        })]).then((DD => {
          let [JD, FD] = DD;
          return kD(JD, FD)
        })) : kD(this._def.left._parseSync({
          data: FD.data,
          path: FD.path,
          parent: FD
        }), this._def.right._parseSync({
          data: FD.data,
          path: FD.path,
          parent: FD
        }))
      }
    }
    nJ.create = (DD, JD, FD) => new nJ({
      left: DD,
      right: JD,
      typeName: OJ.ZodIntersection,
      ...MD(FD)
    });
    class qJ extends ND {
      _parse(DD) {
        const {
          status: JD,
          ctx: FD
        } = this._processInputParams(DD);
        if (FD.parsedType !== tD.array) return SD(FD, {
          code: yD.invalid_type,
          expected: tD.array,
          received: FD.parsedType
        }), nD;
        if (FD.data.length < this._def.items.length) return SD(FD, {
          code: yD.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), nD;
        !this._def.rest && FD.data.length > this._def.items.length && (SD(FD, {
          code: yD.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), JD.rK());
        const kD = [...FD.data].map(((DD, JD) => {
          const kD = this._def.items[JD] || this._def.rest;
          return kD ? kD._parse(new ED(FD, DD, FD.path, JD)) : null
        })).filter((DD => !!DD));
        return FD.common.async ? Promise.all(kD).then((DD => fD.mergeArray(JD, DD))) : fD.mergeArray(JD, kD)
      }
      get items() {
        return this._def.items
      }
      rest(DD) {
        return new qJ({
          ...this._def,
          rest: DD
        })
      }
    }
    qJ.create = (DD, JD) => {
      if (!Array.isArray(DD)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new qJ({
        items: DD,
        typeName: OJ.ZodTuple,
        rest: null,
        ...MD(JD)
      })
    };
    class IJ extends ND {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(DD) {
        const {
          status: JD,
          ctx: FD
        } = this._processInputParams(DD);
        if (FD.parsedType !== tD.object) return SD(FD, {
          code: yD.invalid_type,
          expected: tD.object,
          received: FD.parsedType
        }), nD;
        const kD = [],
          sD = this._def.keyType,
          UD = this._def.valueType;
        for (const xD in FD.data) kD.push({
          key: sD._parse(new ED(FD, xD, FD.path, xD)),
          value: UD._parse(new ED(FD, FD.data[xD], FD.path, xD)),
          alwaysSet: xD in FD.data
        });
        return FD.common.async ? fD.mergeObjectAsync(JD, kD) : fD.mergeObjectSync(JD, kD)
      }
      get element() {
        return this._def.valueType
      }
      static create(DD, JD, FD) {
        return new IJ(JD instanceof ND ? {
          keyType: DD,
          valueType: JD,
          typeName: OJ.ZodRecord,
          ...MD(FD)
        } : {
          keyType: FJ.create(),
          valueType: DD,
          typeName: OJ.ZodRecord,
          ...MD(JD)
        })
      }
    }
    class cJ extends ND {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(DD) {
        const {
          status: JD,
          ctx: FD
        } = this._processInputParams(DD);
        if (FD.parsedType !== tD.map) return SD(FD, {
          code: yD.invalid_type,
          expected: tD.map,
          received: FD.parsedType
        }), nD;
        const kD = this._def.keyType,
          sD = this._def.valueType,
          UD = [...FD.data.entries()].map(((DD, JD) => {
            let [UD, xD] = DD;
            return {
              key: kD._parse(new ED(FD, UD, FD.path, [JD, "key"])),
              value: sD._parse(new ED(FD, xD, FD.path, [JD, "value"]))
            }
          }));
        if (FD.common.async) {
          const DD = new Map;
          return Promise.resolve().then((async () => {
            for (const FD of UD) {
              const kD = await FD.key,
                sD = await FD.value;
              if ("aborted" === kD.status || "aborted" === sD.status) return nD;
              "rK" !== kD.status && "rK" !== sD.status || JD.rK(), DD.set(kD.value, sD.value)
            }
            return {
              status: JD.value,
              value: DD
            }
          }))
        } {
          const DD = new Map;
          for (const FD of UD) {
            const kD = FD.key,
              sD = FD.value;
            if ("aborted" === kD.status || "aborted" === sD.status) return nD;
            "rK" !== kD.status && "rK" !== sD.status || JD.rK(), DD.set(kD.value, sD.value)
          }
          return {
            status: JD.value,
            value: DD
          }
        }
      }
    }
    cJ.create = (DD, JD, FD) => new cJ({
      valueType: JD,
      keyType: DD,
      typeName: OJ.ZodMap,
      ...MD(FD)
    });
    class CJ extends ND {
      _parse(DD) {
        const {
          status: JD,
          ctx: FD
        } = this._processInputParams(DD);
        if (FD.parsedType !== tD.set) return SD(FD, {
          code: yD.invalid_type,
          expected: tD.set,
          received: FD.parsedType
        }), nD;
        const kD = this._def;
        null !== kD.minSize && FD.data.size < kD.minSize.value && (SD(FD, {
          code: yD.too_small,
          minimum: kD.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: kD.minSize.message
        }), JD.rK()), null !== kD.maxSize && FD.data.size > kD.maxSize.value && (SD(FD, {
          code: yD.too_big,
          maximum: kD.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: kD.maxSize.message
        }), JD.rK());
        const sD = this._def.valueType;

        function UD(DD) {
          const FD = new Set;
          for (const kD of DD) {
            if ("aborted" === kD.status) return nD;
            "rK" === kD.status && JD.rK(), FD.add(kD.value)
          }
          return {
            status: JD.value,
            value: FD
          }
        }
        const xD = [...FD.data.values()].map(((DD, JD) => sD._parse(new ED(FD, DD, FD.path, JD))));
        return FD.common.async ? Promise.all(xD).then((DD => UD(DD))) : UD(xD)
      }
      min(DD, JD) {
        return new CJ({
          ...this._def,
          minSize: {
            value: DD,
            message: iD.toString(JD)
          }
        })
      }
      max(DD, JD) {
        return new CJ({
          ...this._def,
          maxSize: {
            value: DD,
            message: iD.toString(JD)
          }
        })
      }
      size(DD, JD) {
        return this.min(DD, JD).max(DD, JD)
      }
      nonempty(DD) {
        return this.min(1, DD)
      }
    }
    CJ.create = (DD, JD) => new CJ({
      valueType: DD,
      minSize: null,
      maxSize: null,
      typeName: OJ.ZodSet,
      ...MD(JD)
    });
    class ZJ extends ND {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(DD) {
        const {
          ctx: JD
        } = this._processInputParams(DD);
        if (JD.parsedType !== tD.function) return SD(JD, {
          code: yD.invalid_type,
          expected: tD.function,
          received: JD.parsedType
        }), nD;

        function FD(DD, FD) {
          return LD({
            data: DD,
            path: JD.path,
            errorMaps: [JD.common.contextualErrorMap, JD.schemaErrorMap, BD(), rD].filter((DD => !!DD)),
            issueData: {
              code: yD.invalid_arguments,
              argumentsError: FD
            }
          })
        }

        function kD(DD, FD) {
          return LD({
            data: DD,
            path: JD.path,
            errorMaps: [JD.common.contextualErrorMap, JD.schemaErrorMap, BD(), rD].filter((DD => !!DD)),
            issueData: {
              code: yD.invalid_return_type,
              returnTypeError: FD
            }
          })
        }
        const sD = {
            errorMap: JD.common.contextualErrorMap
          },
          UD = JD.data;
        if (this._def.returns instanceof KJ) {
          const DD = this;
          return ID((async function() {
            for (var JD = arguments.length, xD = new Array(JD), dD = 0; dD < JD; dD++) xD[dD] = arguments[dD];
            const uD = new hD([]),
              pD = await DD._def.args.parseAsync(xD, sD).catch((DD => {
                throw uD.addIssue(FD(xD, DD)), uD
              })),
              zD = await Reflect.apply(UD, this, pD);
            return await DD._def.returns._def.type.parseAsync(zD, sD).catch((DD => {
              throw uD.addIssue(kD(zD, DD)), uD
            }))
          }))
        } {
          const DD = this;
          return ID((function() {
            for (var JD = arguments.length, xD = new Array(JD), dD = 0; dD < JD; dD++) xD[dD] = arguments[dD];
            const uD = DD._def.args.safeParse(xD, sD);
            if (!uD.success) throw new hD([FD(xD, uD.error)]);
            const pD = Reflect.apply(UD, this, uD.data),
              zD = DD._def.returns.safeParse(pD, sD);
            if (!zD.success) throw new hD([kD(pD, zD.error)]);
            return zD.data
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
        for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
        return new ZJ({
          ...this._def,
          args: qJ.create(JD).rest(tJ.create())
        })
      }
      returns(DD) {
        return new ZJ({
          ...this._def,
          returns: DD
        })
      }
      implement(DD) {
        return this.parse(DD)
      }
      strictImplement(DD) {
        return this.parse(DD)
      }
      static create(DD, JD, FD) {
        return new ZJ({
          args: DD || qJ.create([]).rest(tJ.create()),
          returns: JD || tJ.create(),
          typeName: OJ.ZodFunction,
          ...MD(FD)
        })
      }
    }
    class VJ extends ND {
      get schema() {
        return this._def.getter()
      }
      _parse(DD) {
        const {
          ctx: JD
        } = this._processInputParams(DD);
        return this._def.getter()._parse({
          data: JD.data,
          path: JD.path,
          parent: JD
        })
      }
    }
    VJ.create = (DD, JD) => new VJ({
      getter: DD,
      typeName: OJ.ZodLazy,
      ...MD(JD)
    });
    class bJ extends ND {
      _parse(DD) {
        if (DD.data !== this._def.value) {
          const JD = this._getOrReturnCtx(DD);
          return SD(JD, {
            received: JD.data,
            code: yD.invalid_literal,
            expected: this._def.value
          }), nD
        }
        return {
          status: "valid",
          value: DD.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function TJ(DD, JD) {
      return new iJ({
        values: DD,
        typeName: OJ.ZodEnum,
        ...MD(JD)
      })
    }
    bJ.create = (DD, JD) => new bJ({
      value: DD,
      typeName: OJ.ZodLiteral,
      ...MD(JD)
    });
    class iJ extends ND {
      constructor() {
        super(...arguments), mD.set(this, void 0)
      }
      _parse(DD) {
        if ("string" !== typeof DD.data) {
          const JD = this._getOrReturnCtx(DD),
            FD = this._def.values;
          return SD(JD, {
            expected: uD.joinValues(FD),
            received: JD.parsedType,
            code: yD.invalid_type
          }), nD
        }
        if (bD(this, mD) || TD(this, mD, new Set(this._def.values)), !bD(this, mD).has(DD.data)) {
          const JD = this._getOrReturnCtx(DD),
            FD = this._def.values;
          return SD(JD, {
            received: JD.data,
            code: yD.invalid_enum_value,
            options: FD
          }), nD
        }
        return ID(DD.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const DD = {};
        for (const JD of this._def.values) DD[JD] = JD;
        return DD
      }
      get Values() {
        const DD = {};
        for (const JD of this._def.values) DD[JD] = JD;
        return DD
      }
      get Enum() {
        const DD = {};
        for (const JD of this._def.values) DD[JD] = JD;
        return DD
      }
      extract(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return iJ.create(DD, {
          ...this._def,
          ...JD
        })
      }
      exclude(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return iJ.create(this.options.filter((JD => !DD.includes(JD))), {
          ...this._def,
          ...JD
        })
      }
    }
    mD = new WeakMap, iJ.create = TJ;
    class mJ extends ND {
      constructor() {
        super(...arguments), KD.set(this, void 0)
      }
      _parse(DD) {
        const JD = uD.getValidEnumValues(this._def.values),
          FD = this._getOrReturnCtx(DD);
        if (FD.parsedType !== tD.string && FD.parsedType !== tD.number) {
          const DD = uD.objectValues(JD);
          return SD(FD, {
            expected: uD.joinValues(DD),
            received: FD.parsedType,
            code: yD.invalid_type
          }), nD
        }
        if (bD(this, KD) || TD(this, KD, new Set(uD.getValidEnumValues(this._def.values))), !bD(this, KD).has(DD.data)) {
          const DD = uD.objectValues(JD);
          return SD(FD, {
            received: FD.data,
            code: yD.invalid_enum_value,
            options: DD
          }), nD
        }
        return ID(DD.data)
      }
      get enum() {
        return this._def.values
      }
    }
    KD = new WeakMap, mJ.create = (DD, JD) => new mJ({
      values: DD,
      typeName: OJ.ZodNativeEnum,
      ...MD(JD)
    });
    class KJ extends ND {
      unwrap() {
        return this._def.type
      }
      _parse(DD) {
        const {
          ctx: JD
        } = this._processInputParams(DD);
        if (JD.parsedType !== tD.promise && !1 === JD.common.async) return SD(JD, {
          code: yD.invalid_type,
          expected: tD.promise,
          received: JD.parsedType
        }), nD;
        const FD = JD.parsedType === tD.promise ? JD.data : Promise.resolve(JD.data);
        return ID(FD.then((DD => this._def.type.parseAsync(DD, {
          path: JD.path,
          errorMap: JD.common.contextualErrorMap
        }))))
      }
    }
    KJ.create = (DD, JD) => new KJ({
      type: DD,
      typeName: OJ.ZodPromise,
      ...MD(JD)
    });
    class EJ extends ND {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === OJ.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(DD) {
        const {
          status: JD,
          ctx: FD
        } = this._processInputParams(DD), kD = this._def.effect || null, sD = {
          addIssue: DD => {
            SD(FD, DD), DD.fatal ? JD.abort() : JD.rK()
          },
          get path() {
            return FD.path
          }
        };
        if (sD.addIssue = sD.addIssue.bind(sD), "preprocess" === kD.type) {
          const DD = kD.transform(FD.data, sD);
          if (FD.common.async) return Promise.resolve(DD).then((async DD => {
            if ("aborted" === JD.value) return nD;
            const kD = await this._def.schema._parseAsync({
              data: DD,
              path: FD.path,
              parent: FD
            });
            return "aborted" === kD.status ? nD : "rK" === kD.status || "rK" === JD.value ? qD(kD.value) : kD
          }));
          {
            if ("aborted" === JD.value) return nD;
            const kD = this._def.schema._parseSync({
              data: DD,
              path: FD.path,
              parent: FD
            });
            return "aborted" === kD.status ? nD : "rK" === kD.status || "rK" === JD.value ? qD(kD.value) : kD
          }
        }
        if ("refinement" === kD.type) {
          const DD = DD => {
            const JD = kD.refinement(DD, sD);
            if (FD.common.async) return Promise.resolve(JD);
            if (JD instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return DD
          };
          if (!1 === FD.common.async) {
            const kD = this._def.schema._parseSync({
              data: FD.data,
              path: FD.path,
              parent: FD
            });
            return "aborted" === kD.status ? nD : ("rK" === kD.status && JD.rK(), DD(kD.value), {
              status: JD.value,
              value: kD.value
            })
          }
          return this._def.schema._parseAsync({
            data: FD.data,
            path: FD.path,
            parent: FD
          }).then((FD => "aborted" === FD.status ? nD : ("rK" === FD.status && JD.rK(), DD(FD.value).then((() => ({
            status: JD.value,
            value: FD.value
          }))))))
        }
        if ("transform" === kD.type) {
          if (!1 === FD.common.async) {
            const DD = this._def.schema._parseSync({
              data: FD.data,
              path: FD.path,
              parent: FD
            });
            if (!ZD(DD)) return DD;
            const UD = kD.transform(DD.value, sD);
            if (UD instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: JD.value,
              value: UD
            }
          }
          return this._def.schema._parseAsync({
            data: FD.data,
            path: FD.path,
            parent: FD
          }).then((DD => ZD(DD) ? Promise.resolve(kD.transform(DD.value, sD)).then((DD => ({
            status: JD.value,
            value: DD
          }))) : DD))
        }
        uD.assertNever(kD)
      }
    }
    EJ.create = (DD, JD, FD) => new EJ({
      schema: DD,
      typeName: OJ.ZodEffects,
      effect: JD,
      ...MD(FD)
    }), EJ.createWithPreprocess = (DD, JD, FD) => new EJ({
      schema: JD,
      effect: {
        type: "preprocess",
        transform: DD
      },
      typeName: OJ.ZodEffects,
      ...MD(FD)
    });
    class YJ extends ND {
      _parse(DD) {
        return this._getType(DD) === tD.undefined ? ID(void 0) : this._def.innerType._parse(DD)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    YJ.create = (DD, JD) => new YJ({
      innerType: DD,
      typeName: OJ.ZodOptional,
      ...MD(JD)
    });
    class MJ extends ND {
      _parse(DD) {
        return this._getType(DD) === tD.null ? ID(null) : this._def.innerType._parse(DD)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    MJ.create = (DD, JD) => new MJ({
      innerType: DD,
      typeName: OJ.ZodNullable,
      ...MD(JD)
    });
    class NJ extends ND {
      _parse(DD) {
        const {
          ctx: JD
        } = this._processInputParams(DD);
        let FD = JD.data;
        return JD.parsedType === tD.undefined && (FD = this._def.defaultValue()), this._def.innerType._parse({
          data: FD,
          path: JD.path,
          parent: JD
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    NJ.create = (DD, JD) => new NJ({
      innerType: DD,
      typeName: OJ.ZodDefault,
      defaultValue: "function" === typeof JD.default ? JD.default : () => JD.default,
      ...MD(JD)
    });
    class aJ extends ND {
      _parse(DD) {
        const {
          ctx: JD
        } = this._processInputParams(DD), FD = {
          ...JD,
          common: {
            ...JD.common,
            issues: []
          }
        }, kD = this._def.innerType._parse({
          data: FD.data,
          path: FD.path,
          parent: {
            ...FD
          }
        });
        return VD(kD) ? kD.then((DD => ({
          status: "valid",
          value: "valid" === DD.status ? DD.value : this._def.catchValue({
            get error() {
              return new hD(FD.common.issues)
            },
            input: FD.data
          })
        }))) : {
          status: "valid",
          value: "valid" === kD.status ? kD.value : this._def.catchValue({
            get error() {
              return new hD(FD.common.issues)
            },
            input: FD.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    aJ.create = (DD, JD) => new aJ({
      innerType: DD,
      typeName: OJ.ZodCatch,
      catchValue: "function" === typeof JD.catch ? JD.catch : () => JD.catch,
      ...MD(JD)
    });
    class RJ extends ND {
      _parse(DD) {
        if (this._getType(DD) !== tD.nan) {
          const JD = this._getOrReturnCtx(DD);
          return SD(JD, {
            code: yD.invalid_type,
            expected: tD.nan,
            received: JD.parsedType
          }), nD
        }
        return {
          status: "valid",
          value: DD.data
        }
      }
    }
    RJ.create = DD => new RJ({
      typeName: OJ.ZodNaN,
      ...MD(DD)
    });
    const HJ = Symbol("zod_brand");
    class oJ extends ND {
      _parse(DD) {
        const {
          ctx: JD
        } = this._processInputParams(DD), FD = JD.data;
        return this._def.type._parse({
          data: FD,
          path: JD.path,
          parent: JD
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class gJ extends ND {
      _parse(DD) {
        const {
          status: JD,
          ctx: FD
        } = this._processInputParams(DD);
        if (FD.common.async) {
          return (async () => {
            const DD = await this._def.in._parseAsync({
              data: FD.data,
              path: FD.path,
              parent: FD
            });
            return "aborted" === DD.status ? nD : "rK" === DD.status ? (JD.rK(), qD(DD.value)) : this._def.out._parseAsync({
              data: DD.value,
              path: FD.path,
              parent: FD
            })
          })()
        } {
          const DD = this._def.in._parseSync({
            data: FD.data,
            path: FD.path,
            parent: FD
          });
          return "aborted" === DD.status ? nD : "rK" === DD.status ? (JD.rK(), {
            status: "rK",
            value: DD.value
          }) : this._def.out._parseSync({
            data: DD.value,
            path: FD.path,
            parent: FD
          })
        }
      }
      static create(DD, JD) {
        return new gJ({
          in: DD,
          out: JD,
          typeName: OJ.ZodPipeline
        })
      }
    }
    class vJ extends ND {
      _parse(DD) {
        const JD = this._def.innerType._parse(DD),
          FD = DD => (ZD(DD) && (DD.value = Object.freeze(DD.value)), DD);
        return VD(JD) ? JD.then((DD => FD(DD))) : FD(JD)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function PJ(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        FD = arguments.length > 2 ? arguments[2] : void 0;
      return DD ? jJ.create().superRefine(((kD, sD) => {
        var UD, xD;
        if (!DD(kD)) {
          const DD = "function" === typeof JD ? JD(kD) : "string" === typeof JD ? {
              message: JD
            } : JD,
            dD = null === (xD = null !== (UD = DD.fatal) && void 0 !== UD ? UD : FD) || void 0 === xD || xD,
            uD = "string" === typeof DD ? {
              message: DD
            } : DD;
          sD.addIssue({
            code: "custom",
            ...uD,
            fatal: dD
          })
        }
      })) : jJ.create()
    }
    vJ.create = (DD, JD) => new vJ({
      innerType: DD,
      typeName: OJ.ZodReadonly,
      ...MD(JD)
    });
    const lJ = {
      object: GJ.lazycreate
    };
    var OJ;
    ! function(DD) {
      DD.ZodString = "ZodString", DD.ZodNumber = "ZodNumber", DD.ZodNaN = "ZodNaN", DD.ZodBigInt = "ZodBigInt", DD.ZodBoolean = "ZodBoolean", DD.ZodDate = "ZodDate", DD.ZodSymbol = "ZodSymbol", DD.ZodUndefined = "ZodUndefined", DD.ZodNull = "ZodNull", DD.ZodAny = "ZodAny", DD.ZodUnknown = "ZodUnknown", DD.ZodNever = "ZodNever", DD.ZodVoid = "ZodVoid", DD.ZodArray = "ZodArray", DD.ZodObject = "ZodObject", DD.ZodUnion = "ZodUnion", DD.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", DD.ZodIntersection = "ZodIntersection", DD.ZodTuple = "ZodTuple", DD.ZodRecord = "ZodRecord", DD.ZodMap = "ZodMap", DD.ZodSet = "ZodSet", DD.ZodFunction = "ZodFunction", DD.ZodLazy = "ZodLazy", DD.ZodLiteral = "ZodLiteral", DD.ZodEnum = "ZodEnum", DD.ZodEffects = "ZodEffects", DD.ZodNativeEnum = "ZodNativeEnum", DD.ZodOptional = "ZodOptional", DD.ZodNullable = "ZodNullable", DD.ZodDefault = "ZodDefault", DD.ZodCatch = "ZodCatch", DD.ZodPromise = "ZodPromise", DD.ZodBranded = "ZodBranded", DD.ZodPipeline = "ZodPipeline", DD.ZodReadonly = "ZodReadonly"
    }(OJ || (OJ = {}));
    const QJ = FJ.create,
      XJ = sJ.create,
      wJ = RJ.create,
      WJ = UJ.create,
      AJ = xJ.create,
      DF = dJ.create,
      JF = uJ.create,
      FF = pJ.create,
      kF = zJ.create,
      sF = jJ.create,
      UF = tJ.create,
      xF = eJ.create,
      dF = yJ.create,
      uF = hJ.create,
      pF = GJ.create,
      zF = GJ.strictCreate,
      jF = BJ.create,
      tF = SJ.create,
      eF = nJ.create,
      yF = qJ.create,
      hF = IJ.create,
      rF = cJ.create,
      GF = CJ.create,
      BF = ZJ.create,
      LF = VJ.create,
      SF = bJ.create,
      fF = iJ.create,
      nF = mJ.create,
      qF = KJ.create,
      IF = EJ.create,
      cF = YJ.create,
      CF = MJ.create,
      ZF = EJ.createWithPreprocess,
      VF = gJ.create,
      bF = {
        string: DD => FJ.create({
          ...DD,
          coerce: !0
        }),
        number: DD => sJ.create({
          ...DD,
          coerce: !0
        }),
        boolean: DD => xJ.create({
          ...DD,
          coerce: !0
        }),
        bigint: DD => UJ.create({
          ...DD,
          coerce: !0
        }),
        date: DD => dJ.create({
          ...DD,
          coerce: !0
        })
      },
      TF = nD;
    var iF, mF = Object.freeze({
        __proto__: null,
        defaultErrorMap: rD,
        setErrorMap: function(DD) {
          GD = DD
        },
        getErrorMap: BD,
        makeIssue: LD,
        EMPTY_PATH: [],
        addIssueToContext: SD,
        ParseStatus: fD,
        INVALID: nD,
        DIRTY: qD,
        OK: ID,
        isAborted: cD,
        isDirty: CD,
        isValid: ZD,
        isAsync: VD,
        get util() {
          return uD
        },
        get objectUtil() {
          return pD
        },
        ZodParsedType: tD,
        getParsedType: eD,
        ZodType: ND,
        datetimeRegex: DJ,
        ZodString: FJ,
        ZodNumber: sJ,
        ZodBigInt: UJ,
        ZodBoolean: xJ,
        ZodDate: dJ,
        ZodSymbol: uJ,
        ZodUndefined: pJ,
        ZodNull: zJ,
        ZodAny: jJ,
        ZodUnknown: tJ,
        ZodNever: eJ,
        ZodVoid: yJ,
        ZodArray: hJ,
        ZodObject: GJ,
        ZodUnion: BJ,
        ZodDiscriminatedUnion: SJ,
        ZodIntersection: nJ,
        ZodTuple: qJ,
        ZodRecord: IJ,
        ZodMap: cJ,
        ZodSet: CJ,
        ZodFunction: ZJ,
        ZodLazy: VJ,
        ZodLiteral: bJ,
        ZodEnum: iJ,
        ZodNativeEnum: mJ,
        ZodPromise: KJ,
        ZodEffects: EJ,
        ZodTransformer: EJ,
        ZodOptional: YJ,
        ZodNullable: MJ,
        ZodDefault: NJ,
        ZodCatch: aJ,
        ZodNaN: RJ,
        BRAND: HJ,
        ZodBranded: oJ,
        ZodPipeline: gJ,
        ZodReadonly: vJ,
        custom: PJ,
        Schema: ND,
        ZodSchema: ND,
        late: lJ,
        get ZodFirstPartyTypeKind() {
          return OJ
        },
        coerce: bF,
        any: sF,
        array: uF,
        bigint: WJ,
        boolean: AJ,
        date: DF,
        discriminatedUnion: tF,
        effect: IF,
        enum: fF,
        function: BF,
        instanceof: function(DD) {
          return PJ((JD => JD instanceof DD), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${DD.name}`
          })
        },
        intersection: eF,
        lazy: LF,
        literal: SF,
        map: rF,
        nan: wJ,
        nativeEnum: nF,
        never: xF,
        null: kF,
        nullable: CF,
        number: XJ,
        object: pF,
        oboolean: () => AJ().optional(),
        onumber: () => XJ().optional(),
        optional: cF,
        ostring: () => QJ().optional(),
        pipeline: VF,
        preprocess: ZF,
        promise: qF,
        record: hF,
        set: GF,
        strictObject: zF,
        string: QJ,
        symbol: JF,
        transformer: IF,
        tuple: yF,
        undefined: FF,
        union: jF,
        unknown: UF,
        void: dF,
        NEVER: TF,
        ZodIssueCode: yD,
        quotelessJson: DD => JSON.stringify(DD, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: hD
      }),
      KF = {
        exports: {}
      };
    var EF = (iF || (iF = 1, function(DD) {
        var JD = function(DD) {
          var FD = 1e7,
            kD = 9007199254740992,
            sD = tD(kD),
            UD = "0123456789abcdefghijklmnopqrstuvwxyz",
            xD = "function" === typeof BigInt;

          function dD(DD, JD, FD, kD) {
            return "undefined" === typeof DD ? dD[0] : "undefined" === typeof JD || 10 === +JD && !FD ? wD(DD) : PD(DD, JD, FD, kD)
          }

          function uD(DD, JD) {
            this.value = DD, this.sign = JD, this.isSmall = !1
          }

          function pD(DD) {
            this.value = DD, this.sign = DD < 0, this.isSmall = !0
          }

          function zD(DD) {
            this.value = DD
          }

          function jD(DD) {
            return -kD < DD && DD < kD
          }

          function tD(DD) {
            return DD < 1e7 ? [DD] : DD < 1e14 ? [DD % 1e7, Math.floor(DD / 1e7)] : [DD % 1e7, Math.floor(DD / 1e7) % 1e7, Math.floor(DD / 1e14)]
          }

          function eD(DD) {
            yD(DD);
            var JD = DD.length;
            if (JD < 4 && TD(DD, sD) < 0) switch (JD) {
              case 0:
                return 0;
              case 1:
                return DD[0];
              case 2:
                return DD[0] + DD[1] * FD;
              default:
                return DD[0] + (DD[1] + DD[2] * FD) * FD
            }
            return DD
          }

          function yD(DD) {
            for (var JD = DD.length; 0 === DD[--JD];);
            DD.length = JD + 1
          }

          function hD(DD) {
            for (var JD = new Array(DD), FD = -1; ++FD < DD;) JD[FD] = 0;
            return JD
          }

          function rD(DD) {
            return DD > 0 ? Math.floor(DD) : Math.ceil(DD)
          }

          function GD(DD, JD) {
            var kD, sD, UD = DD.length,
              xD = JD.length,
              dD = new Array(UD),
              uD = 0,
              pD = FD;
            for (sD = 0; sD < xD; sD++) uD = (kD = DD[sD] + JD[sD] + uD) >= pD ? 1 : 0, dD[sD] = kD - uD * pD;
            for (; sD < UD;) uD = (kD = DD[sD] + uD) === pD ? 1 : 0, dD[sD++] = kD - uD * pD;
            return uD > 0 && dD.push(uD), dD
          }

          function BD(DD, JD) {
            return DD.length >= JD.length ? GD(DD, JD) : GD(JD, DD)
          }

          function LD(DD, JD) {
            var kD, sD, UD = DD.length,
              xD = new Array(UD),
              dD = FD;
            for (sD = 0; sD < UD; sD++) kD = DD[sD] - dD + JD, JD = Math.floor(kD / dD), xD[sD] = kD - JD * dD, JD += 1;
            for (; JD > 0;) xD[sD++] = JD % dD, JD = Math.floor(JD / dD);
            return xD
          }

          function SD(DD, JD) {
            var kD, sD, UD = DD.length,
              xD = JD.length,
              dD = new Array(UD),
              uD = 0,
              pD = FD;
            for (kD = 0; kD < xD; kD++)(sD = DD[kD] - uD - JD[kD]) < 0 ? (sD += pD, uD = 1) : uD = 0, dD[kD] = sD;
            for (kD = xD; kD < UD; kD++) {
              if (!((sD = DD[kD] - uD) < 0)) {
                dD[kD++] = sD;
                break
              }
              sD += pD, dD[kD] = sD
            }
            for (; kD < UD; kD++) dD[kD] = DD[kD];
            return yD(dD), dD
          }

          function fD(DD, JD, kD) {
            var sD, UD, xD = DD.length,
              dD = new Array(xD),
              zD = -JD,
              jD = FD;
            for (sD = 0; sD < xD; sD++) UD = DD[sD] + zD, zD = Math.floor(UD / jD), UD %= jD, dD[sD] = UD < 0 ? UD + jD : UD;
            return "number" === typeof(dD = eD(dD)) ? (kD && (dD = -dD), new pD(dD)) : new uD(dD, kD)
          }

          function nD(DD, JD) {
            var kD, sD, UD, xD, dD = DD.length,
              uD = JD.length,
              pD = hD(dD + uD),
              zD = FD;
            for (UD = 0; UD < dD; ++UD) {
              xD = DD[UD];
              for (var jD = 0; jD < uD; ++jD) kD = xD * JD[jD] + pD[UD + jD], sD = Math.floor(kD / zD), pD[UD + jD] = kD - sD * zD, pD[UD + jD + 1] += sD
            }
            return yD(pD), pD
          }

          function qD(DD, JD) {
            var kD, sD, UD = DD.length,
              xD = new Array(UD),
              dD = FD,
              uD = 0;
            for (sD = 0; sD < UD; sD++) kD = DD[sD] * JD + uD, uD = Math.floor(kD / dD), xD[sD] = kD - uD * dD;
            for (; uD > 0;) xD[sD++] = uD % dD, uD = Math.floor(uD / dD);
            return xD
          }

          function ID(DD, JD) {
            for (var FD = []; JD-- > 0;) FD.push(0);
            return FD.concat(DD)
          }

          function cD(DD, JD) {
            var FD = Math.max(DD.length, JD.length);
            if (FD <= 30) return nD(DD, JD);
            FD = Math.ceil(FD / 2);
            var kD = DD.slice(FD),
              sD = DD.slice(0, FD),
              UD = JD.slice(FD),
              xD = JD.slice(0, FD),
              dD = cD(sD, xD),
              uD = cD(kD, UD),
              pD = cD(BD(sD, kD), BD(xD, UD)),
              zD = BD(BD(dD, ID(SD(SD(pD, dD), uD), FD)), ID(uD, 2 * FD));
            return yD(zD), zD
          }

          function CD(DD, JD, kD) {
            return new uD(DD < FD ? qD(JD, DD) : nD(JD, tD(DD)), kD)
          }

          function ZD(DD) {
            var JD, kD, sD, UD, xD = DD.length,
              dD = hD(xD + xD),
              uD = FD;
            for (sD = 0; sD < xD; sD++) {
              kD = 0 - (UD = DD[sD]) * UD;
              for (var pD = sD; pD < xD; pD++) JD = UD * DD[pD] * 2 + dD[sD + pD] + kD, kD = Math.floor(JD / uD), dD[sD + pD] = JD - kD * uD;
              dD[sD + xD] = kD
            }
            return yD(dD), dD
          }

          function VD(DD, JD) {
            var kD, sD, UD, xD, dD = DD.length,
              uD = hD(dD),
              pD = FD;
            for (UD = 0, kD = dD - 1; kD >= 0; --kD) UD = (xD = UD * pD + DD[kD]) - (sD = rD(xD / JD)) * JD, uD[kD] = 0 | sD;
            return [uD, 0 | UD]
          }

          function bD(DD, JD) {
            var kD, sD = wD(JD);
            if (xD) return [new zD(DD.value / sD.value), new zD(DD.value % sD.value)];
            var UD, jD = DD.value,
              GD = sD.value;
            if (0 === GD) throw new Error("Cannot divide by zero");
            if (DD.isSmall) return sD.isSmall ? [new pD(rD(jD / GD)), new pD(jD % GD)] : [dD[0], DD];
            if (sD.isSmall) {
              if (1 === GD) return [DD, dD[0]];
              if (-1 == GD) return [DD.he(), dD[0]];
              var BD = Math.abs(GD);
              if (BD < FD) {
                UD = eD((kD = VD(jD, BD))[0]);
                var LD = kD[1];
                return DD.sign && (LD = -LD), "number" === typeof UD ? (DD.sign !== sD.sign && (UD = -UD), [new pD(UD), new pD(LD)]) : [new uD(UD, DD.sign !== sD.sign), new pD(LD)]
              }
              GD = tD(BD)
            }
            var fD = TD(jD, GD);
            if (-1 === fD) return [dD[0], DD];
            if (0 === fD) return [dD[DD.sign === sD.sign ? 1 : -1], dD[0]];
            kD = jD.length + GD.length <= 200 ? function(DD, JD) {
              var kD, sD, UD, xD, dD, uD, pD, zD = DD.length,
                jD = JD.length,
                tD = FD,
                yD = hD(JD.length),
                rD = JD[jD - 1],
                GD = Math.ceil(tD / (2 * rD)),
                BD = qD(DD, GD),
                LD = qD(JD, GD);
              for (BD.length <= zD && BD.push(0), LD.push(0), rD = LD[jD - 1], sD = zD - jD; sD >= 0; sD--) {
                for (kD = tD - 1, BD[sD + jD] !== rD && (kD = Math.floor((BD[sD + jD] * tD + BD[sD + jD - 1]) / rD)), UD = 0, xD = 0, uD = LD.length, dD = 0; dD < uD; dD++) UD += kD * LD[dD], pD = Math.floor(UD / tD), xD += BD[sD + dD] - (UD - pD * tD), UD = pD, xD < 0 ? (BD[sD + dD] = xD + tD, xD = -1) : (BD[sD + dD] = xD, xD = 0);
                for (; 0 !== xD;) {
                  for (kD -= 1, UD = 0, dD = 0; dD < uD; dD++)(UD += BD[sD + dD] - tD + LD[dD]) < 0 ? (BD[sD + dD] = UD + tD, UD = 0) : (BD[sD + dD] = UD, UD = 1);
                  xD += UD
                }
                yD[sD] = kD
              }
              return BD = VD(BD, GD)[0], [eD(yD), eD(BD)]
            }(jD, GD) : function(DD, JD) {
              for (var kD, sD, UD, xD, dD, uD = DD.length, pD = JD.length, zD = [], jD = [], tD = FD; uD;)
                if (jD.unshift(DD[--uD]), yD(jD), TD(jD, JD) < 0) zD.push(0);
                else {
                  UD = jD[(sD = jD.length) - 1] * tD + jD[sD - 2], xD = JD[pD - 1] * tD + JD[pD - 2], sD > pD && (UD = (UD + 1) * tD), kD = Math.ceil(UD / xD);
                  do {
                    if (TD(dD = qD(JD, kD), jD) <= 0) break;
                    kD--
                  } while (kD);
                  zD.push(kD), jD = SD(jD, dD)
                } return zD.reverse(), [eD(zD), eD(jD)]
            }(jD, GD), UD = kD[0];
            var nD = DD.sign !== sD.sign,
              ID = kD[1],
              cD = DD.sign;
            return "number" === typeof UD ? (nD && (UD = -UD), UD = new pD(UD)) : UD = new uD(UD, nD), "number" === typeof ID ? (cD && (ID = -ID), ID = new pD(ID)) : ID = new uD(ID, cD), [UD, ID]
          }

          function TD(DD, JD) {
            if (DD.length !== JD.length) return DD.length > JD.length ? 1 : -1;
            for (var FD = DD.length - 1; FD >= 0; FD--)
              if (DD[FD] !== JD[FD]) return DD[FD] > JD[FD] ? 1 : -1;
            return 0
          }

          function iD(DD) {
            var JD = DD.abs();
            return !JD.isUnit() && (!!(JD.equals(2) || JD.equals(3) || JD.equals(5)) || !(JD.isEven() || JD.isDivisibleBy(3) || JD.isDivisibleBy(5)) && (!!JD.lesser(49) || void 0))
          }

          function mD(DD, FD) {
            for (var kD, sD, UD, xD = DD.prev(), dD = xD, uD = 0; dD.isEven();) dD = dD.divide(2), uD++;
            DD: for (sD = 0; sD < FD.length; sD++)
              if (!DD.lesser(FD[sD]) && !(UD = JD(FD[sD]).modPow(dD, DD)).isUnit() && !UD.equals(xD)) {
                for (kD = uD - 1; 0 != kD; kD--) {
                  if ((UD = UD.square().mod(DD)).isUnit()) return !1;
                  if (UD.equals(xD)) continue DD
                }
                return !1
              }
            return !0
          }
          uD.prototype = Object.create(dD.prototype), pD.prototype = Object.create(dD.prototype), zD.prototype = Object.create(dD.prototype), uD.prototype.add = function(DD) {
            var JD = wD(DD);
            if (this.sign !== JD.sign) return this.subtract(JD.he());
            var FD = this.value,
              kD = JD.value;
            return JD.isSmall ? new uD(LD(FD, Math.abs(kD)), this.sign) : new uD(BD(FD, kD), this.sign)
          }, uD.prototype.plus = uD.prototype.add, pD.prototype.add = function(DD) {
            var JD = wD(DD),
              FD = this.value;
            if (FD < 0 !== JD.sign) return this.subtract(JD.he());
            var kD = JD.value;
            if (JD.isSmall) {
              if (jD(FD + kD)) return new pD(FD + kD);
              kD = tD(Math.abs(kD))
            }
            return new uD(LD(kD, Math.abs(FD)), FD < 0)
          }, pD.prototype.plus = pD.prototype.add, zD.prototype.add = function(DD) {
            return new zD(this.value + wD(DD).value)
          }, zD.prototype.plus = zD.prototype.add, uD.prototype.subtract = function(DD) {
            var JD = wD(DD);
            if (this.sign !== JD.sign) return this.add(JD.he());
            var FD = this.value,
              kD = JD.value;
            return JD.isSmall ? fD(FD, Math.abs(kD), this.sign) : function(DD, JD, FD) {
              var kD;
              return TD(DD, JD) >= 0 ? kD = SD(DD, JD) : (kD = SD(JD, DD), FD = !FD), "number" === typeof(kD = eD(kD)) ? (FD && (kD = -kD), new pD(kD)) : new uD(kD, FD)
            }(FD, kD, this.sign)
          }, uD.prototype.minus = uD.prototype.subtract, pD.prototype.subtract = function(DD) {
            var JD = wD(DD),
              FD = this.value;
            if (FD < 0 !== JD.sign) return this.add(JD.he());
            var kD = JD.value;
            return JD.isSmall ? new pD(FD - kD) : fD(kD, Math.abs(FD), FD >= 0)
          }, pD.prototype.minus = pD.prototype.subtract, zD.prototype.subtract = function(DD) {
            return new zD(this.value - wD(DD).value)
          }, zD.prototype.minus = zD.prototype.subtract, uD.prototype.he = function() {
            return new uD(this.value, !this.sign)
          }, pD.prototype.he = function() {
            var DD = this.sign,
              JD = new pD(-this.value);
            return JD.sign = !DD, JD
          }, zD.prototype.he = function() {
            return new zD(-this.value)
          }, uD.prototype.abs = function() {
            return new uD(this.value, !1)
          }, pD.prototype.abs = function() {
            return new pD(Math.abs(this.value))
          }, zD.prototype.abs = function() {
            return new zD(this.value >= 0 ? this.value : -this.value)
          }, uD.prototype.multiply = function(DD) {
            var JD, kD, sD, UD = wD(DD),
              xD = this.value,
              pD = UD.value,
              zD = this.sign !== UD.sign;
            if (UD.isSmall) {
              if (0 === pD) return dD[0];
              if (1 === pD) return this;
              if (-1 === pD) return this.he();
              if ((JD = Math.abs(pD)) < FD) return new uD(qD(xD, JD), zD);
              pD = tD(JD)
            }
            return kD = xD.length, sD = pD.length, new uD(-.012 * kD - .012 * sD + 15e-6 * kD * sD > 0 ? cD(xD, pD) : nD(xD, pD), zD)
          }, uD.prototype.times = uD.prototype.multiply, pD.prototype._multiplyBySmall = function(DD) {
            return jD(DD.value * this.value) ? new pD(DD.value * this.value) : CD(Math.abs(DD.value), tD(Math.abs(this.value)), this.sign !== DD.sign)
          }, uD.prototype._multiplyBySmall = function(DD) {
            return 0 === DD.value ? dD[0] : 1 === DD.value ? this : -1 === DD.value ? this.he() : CD(Math.abs(DD.value), this.value, this.sign !== DD.sign)
          }, pD.prototype.multiply = function(DD) {
            return wD(DD)._multiplyBySmall(this)
          }, pD.prototype.times = pD.prototype.multiply, zD.prototype.multiply = function(DD) {
            return new zD(this.value * wD(DD).value)
          }, zD.prototype.times = zD.prototype.multiply, uD.prototype.square = function() {
            return new uD(ZD(this.value), !1)
          }, pD.prototype.square = function() {
            var DD = this.value * this.value;
            return jD(DD) ? new pD(DD) : new uD(ZD(tD(Math.abs(this.value))), !1)
          }, zD.prototype.square = function(DD) {
            return new zD(this.value * this.value)
          }, uD.prototype.divmod = function(DD) {
            var JD = bD(this, DD);
            return {
              quotient: JD[0],
              remainder: JD[1]
            }
          }, zD.prototype.divmod = pD.prototype.divmod = uD.prototype.divmod, uD.prototype.divide = function(DD) {
            return bD(this, DD)[0]
          }, zD.prototype.over = zD.prototype.divide = function(DD) {
            return new zD(this.value / wD(DD).value)
          }, pD.prototype.over = pD.prototype.divide = uD.prototype.over = uD.prototype.divide, uD.prototype.mod = function(DD) {
            return bD(this, DD)[1]
          }, zD.prototype.mod = zD.prototype.remainder = function(DD) {
            return new zD(this.value % wD(DD).value)
          }, pD.prototype.remainder = pD.prototype.mod = uD.prototype.remainder = uD.prototype.mod, uD.prototype.pow = function(DD) {
            var JD, FD, kD, sD = wD(DD),
              UD = this.value,
              xD = sD.value;
            if (0 === xD) return dD[1];
            if (0 === UD) return dD[0];
            if (1 === UD) return dD[1];
            if (-1 === UD) return sD.isEven() ? dD[1] : dD[-1];
            if (sD.sign) return dD[0];
            if (!sD.isSmall) throw new Error("The exponent " + sD.toString() + " is too large.");
            if (this.isSmall && jD(JD = Math.pow(UD, xD))) return new pD(rD(JD));
            for (FD = this, kD = dD[1]; !0 & xD && (kD = kD.times(FD), --xD), 0 !== xD;) xD /= 2, FD = FD.square();
            return kD
          }, pD.prototype.pow = uD.prototype.pow, zD.prototype.pow = function(DD) {
            var JD = wD(DD),
              FD = this.value,
              kD = JD.value,
              sD = BigInt(0),
              UD = BigInt(1),
              xD = BigInt(2);
            if (kD === sD) return dD[1];
            if (FD === sD) return dD[0];
            if (FD === UD) return dD[1];
            if (FD === BigInt(-1)) return JD.isEven() ? dD[1] : dD[-1];
            if (JD.isNegative()) return new zD(sD);
            for (var uD = this, pD = dD[1];
              (kD & UD) === UD && (pD = pD.times(uD), --kD), kD !== sD;) kD /= xD, uD = uD.square();
            return pD
          }, uD.prototype.modPow = function(DD, JD) {
            if (DD = wD(DD), (JD = wD(JD)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var FD = dD[1],
              kD = this.mod(JD);
            for (DD.isNegative() && (DD = DD.multiply(dD[-1]), kD = kD.modInv(JD)); DD.isPositive();) {
              if (kD.isZero()) return dD[0];
              DD.isOdd() && (FD = FD.multiply(kD).mod(JD)), DD = DD.divide(2), kD = kD.square().mod(JD)
            }
            return FD
          }, zD.prototype.modPow = pD.prototype.modPow = uD.prototype.modPow, uD.prototype.compareAbs = function(DD) {
            var JD = wD(DD),
              FD = this.value,
              kD = JD.value;
            return JD.isSmall ? 1 : TD(FD, kD)
          }, pD.prototype.compareAbs = function(DD) {
            var JD = wD(DD),
              FD = Math.abs(this.value),
              kD = JD.value;
            return JD.isSmall ? FD === (kD = Math.abs(kD)) ? 0 : FD > kD ? 1 : -1 : -1
          }, zD.prototype.compareAbs = function(DD) {
            var JD = this.value,
              FD = wD(DD).value;
            return (JD = JD >= 0 ? JD : -JD) === (FD = FD >= 0 ? FD : -FD) ? 0 : JD > FD ? 1 : -1
          }, uD.prototype.compare = function(DD) {
            if (DD === 1 / 0) return -1;
            if (DD === -1 / 0) return 1;
            var JD = wD(DD),
              FD = this.value,
              kD = JD.value;
            return this.sign !== JD.sign ? JD.sign ? 1 : -1 : JD.isSmall ? this.sign ? -1 : 1 : TD(FD, kD) * (this.sign ? -1 : 1)
          }, uD.prototype.compareTo = uD.prototype.compare, pD.prototype.compare = function(DD) {
            if (DD === 1 / 0) return -1;
            if (DD === -1 / 0) return 1;
            var JD = wD(DD),
              FD = this.value,
              kD = JD.value;
            return JD.isSmall ? FD == kD ? 0 : FD > kD ? 1 : -1 : FD < 0 !== JD.sign ? FD < 0 ? -1 : 1 : FD < 0 ? 1 : -1
          }, pD.prototype.compareTo = pD.prototype.compare, zD.prototype.compare = function(DD) {
            if (DD === 1 / 0) return -1;
            if (DD === -1 / 0) return 1;
            var JD = this.value,
              FD = wD(DD).value;
            return JD === FD ? 0 : JD > FD ? 1 : -1
          }, zD.prototype.compareTo = zD.prototype.compare, uD.prototype.equals = function(DD) {
            return 0 === this.compare(DD)
          }, zD.prototype.eq = zD.prototype.equals = pD.prototype.eq = pD.prototype.equals = uD.prototype.eq = uD.prototype.equals, uD.prototype.notEquals = function(DD) {
            return 0 !== this.compare(DD)
          }, zD.prototype.neq = zD.prototype.notEquals = pD.prototype.neq = pD.prototype.notEquals = uD.prototype.neq = uD.prototype.notEquals, uD.prototype.greater = function(DD) {
            return this.compare(DD) > 0
          }, zD.prototype.gt = zD.prototype.greater = pD.prototype.gt = pD.prototype.greater = uD.prototype.gt = uD.prototype.greater, uD.prototype.lesser = function(DD) {
            return this.compare(DD) < 0
          }, zD.prototype.lt = zD.prototype.lesser = pD.prototype.lt = pD.prototype.lesser = uD.prototype.lt = uD.prototype.lesser, uD.prototype.greaterOrEquals = function(DD) {
            return this.compare(DD) >= 0
          }, zD.prototype.geq = zD.prototype.greaterOrEquals = pD.prototype.geq = pD.prototype.greaterOrEquals = uD.prototype.geq = uD.prototype.greaterOrEquals, uD.prototype.lesserOrEquals = function(DD) {
            return this.compare(DD) <= 0
          }, zD.prototype.leq = zD.prototype.lesserOrEquals = pD.prototype.leq = pD.prototype.lesserOrEquals = uD.prototype.leq = uD.prototype.lesserOrEquals, uD.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, pD.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, zD.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, uD.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, pD.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, zD.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, uD.prototype.isPositive = function() {
            return !this.sign
          }, pD.prototype.isPositive = function() {
            return this.value > 0
          }, zD.prototype.isPositive = pD.prototype.isPositive, uD.prototype.isNegative = function() {
            return this.sign
          }, pD.prototype.isNegative = function() {
            return this.value < 0
          }, zD.prototype.isNegative = pD.prototype.isNegative, uD.prototype.isUnit = function() {
            return !1
          }, pD.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, zD.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, uD.prototype.isZero = function() {
            return !1
          }, pD.prototype.isZero = function() {
            return 0 === this.value
          }, zD.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, uD.prototype.isDivisibleBy = function(DD) {
            var JD = wD(DD);
            return !JD.isZero() && (!!JD.isUnit() || (0 === JD.compareAbs(2) ? this.isEven() : this.mod(JD).isZero()))
          }, zD.prototype.isDivisibleBy = pD.prototype.isDivisibleBy = uD.prototype.isDivisibleBy, uD.prototype.isPrime = function(FD) {
            var kD = iD(this);
            if (kD !== DD) return kD;
            var sD = this.abs(),
              UD = sD.bitLength();
            if (UD <= 64) return mD(sD, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var xD = Math.log(2) * UD.toJSNumber(), dD = Math.ceil(!0 === FD ? 2 * Math.pow(xD, 2) : xD), uD = [], pD = 0; pD < dD; pD++) uD.push(JD(pD + 2));
            return mD(sD, uD)
          }, zD.prototype.isPrime = pD.prototype.isPrime = uD.prototype.isPrime, uD.prototype.isProbablePrime = function(FD, kD) {
            var sD = iD(this);
            if (sD !== DD) return sD;
            for (var UD = this.abs(), xD = FD === DD ? 5 : FD, dD = [], uD = 0; uD < xD; uD++) dD.push(JD.randBetween(2, UD.minus(2), kD));
            return mD(UD, dD)
          }, zD.prototype.isProbablePrime = pD.prototype.isProbablePrime = uD.prototype.isProbablePrime, uD.prototype.modInv = function(DD) {
            for (var FD, kD, sD, UD = JD.zero, xD = JD.one, dD = wD(DD), uD = this.abs(); !uD.isZero();) FD = dD.divide(uD), kD = UD, sD = dD, UD = xD, dD = uD, xD = kD.subtract(FD.multiply(xD)), uD = sD.subtract(FD.multiply(uD));
            if (!dD.isUnit()) throw new Error(this.toString() + " and " + DD.toString() + " are not co-prime");
            return -1 === UD.compare(0) && (UD = UD.add(DD)), this.isNegative() ? UD.he() : UD
          }, zD.prototype.modInv = pD.prototype.modInv = uD.prototype.modInv, uD.prototype.next = function() {
            var DD = this.value;
            return this.sign ? fD(DD, 1, this.sign) : new uD(LD(DD, 1), this.sign)
          }, pD.prototype.next = function() {
            var DD = this.value;
            return DD + 1 < kD ? new pD(DD + 1) : new uD(sD, !1)
          }, zD.prototype.next = function() {
            return new zD(this.value + BigInt(1))
          }, uD.prototype.prev = function() {
            var DD = this.value;
            return this.sign ? new uD(LD(DD, 1), !0) : fD(DD, 1, this.sign)
          }, pD.prototype.prev = function() {
            var DD = this.value;
            return DD - 1 > -kD ? new pD(DD - 1) : new uD(sD, !0)
          }, zD.prototype.prev = function() {
            return new zD(this.value - BigInt(1))
          };
          for (var KD = [1]; 2 * KD[KD.length - 1] <= FD;) KD.push(2 * KD[KD.length - 1]);
          var ED = KD.length,
            YD = KD[ED - 1];

          function MD(DD) {
            return Math.abs(DD) <= FD
          }

          function ND(DD, FD, kD) {
            FD = wD(FD);
            for (var sD = DD.isNegative(), UD = FD.isNegative(), xD = sD ? DD.not() : DD, dD = UD ? FD.not() : FD, uD = 0, pD = 0, zD = null, jD = null, tD = []; !xD.isZero() || !dD.isZero();) uD = (zD = bD(xD, YD))[1].toJSNumber(), sD && (uD = YD - 1 - uD), pD = (jD = bD(dD, YD))[1].toJSNumber(), UD && (pD = YD - 1 - pD), xD = zD[0], dD = jD[0], tD.push(kD(uD, pD));
            for (var eD = 0 !== kD(sD ? 1 : 0, UD ? 1 : 0) ? JD(-1) : JD(0), yD = tD.length - 1; yD >= 0; yD -= 1) eD = eD.multiply(YD).add(JD(tD[yD]));
            return eD
          }
          uD.prototype.shiftLeft = function(DD) {
            var JD = wD(DD).toJSNumber();
            if (!MD(JD)) throw new Error(String(JD) + " is too large for shifting.");
            if (JD < 0) return this.shiftRight(-JD);
            var FD = this;
            if (FD.isZero()) return FD;
            for (; JD >= ED;) FD = FD.multiply(YD), JD -= ED - 1;
            return FD.multiply(KD[JD])
          }, zD.prototype.shiftLeft = pD.prototype.shiftLeft = uD.prototype.shiftLeft, uD.prototype.shiftRight = function(DD) {
            var JD, FD = wD(DD).toJSNumber();
            if (!MD(FD)) throw new Error(String(FD) + " is too large for shifting.");
            if (FD < 0) return this.shiftLeft(-FD);
            for (var kD = this; FD >= ED;) {
              if (kD.isZero() || kD.isNegative() && kD.isUnit()) return kD;
              kD = (JD = bD(kD, YD))[1].isNegative() ? JD[0].prev() : JD[0], FD -= ED - 1
            }
            return (JD = bD(kD, KD[FD]))[1].isNegative() ? JD[0].prev() : JD[0]
          }, zD.prototype.shiftRight = pD.prototype.shiftRight = uD.prototype.shiftRight, uD.prototype.not = function() {
            return this.he().prev()
          }, zD.prototype.not = pD.prototype.not = uD.prototype.not, uD.prototype.and = function(DD) {
            return ND(this, DD, (function(DD, JD) {
              return DD & JD
            }))
          }, zD.prototype.and = pD.prototype.and = uD.prototype.and, uD.prototype.or = function(DD) {
            return ND(this, DD, (function(DD, JD) {
              return DD | JD
            }))
          }, zD.prototype.or = pD.prototype.or = uD.prototype.or, uD.prototype.xor = function(DD) {
            return ND(this, DD, (function(DD, JD) {
              return DD ^ JD
            }))
          }, zD.prototype.xor = pD.prototype.xor = uD.prototype.xor;
          var aD = 1 << 30;

          function RD(DD) {
            var JD = DD.value,
              kD = "number" === typeof JD ? JD | aD : "bigint" === typeof JD ? JD | BigInt(aD) : JD[0] + JD[1] * FD | 1073758208;
            return kD & -kD
          }

          function HD(DD, FD) {
            if (FD.compareTo(DD) <= 0) {
              var kD = HD(DD, FD.square(FD)),
                sD = kD.p,
                UD = kD.e,
                xD = sD.multiply(FD);
              return xD.compareTo(DD) <= 0 ? {
                p: xD,
                e: 2 * UD + 1
              } : {
                p: sD,
                e: 2 * UD
              }
            }
            return {
              p: JD(1),
              e: 0
            }
          }

          function oD(DD, JD) {
            return DD = wD(DD), JD = wD(JD), DD.greater(JD) ? DD : JD
          }

          function gD(DD, JD) {
            return DD = wD(DD), JD = wD(JD), DD.lesser(JD) ? DD : JD
          }

          function vD(DD, JD) {
            if (DD = wD(DD).abs(), JD = wD(JD).abs(), DD.equals(JD)) return DD;
            if (DD.isZero()) return JD;
            if (JD.isZero()) return DD;
            for (var FD, kD, sD = dD[1]; DD.isEven() && JD.isEven();) FD = gD(RD(DD), RD(JD)), DD = DD.divide(FD), JD = JD.divide(FD), sD = sD.multiply(FD);
            for (; DD.isEven();) DD = DD.divide(RD(DD));
            do {
              for (; JD.isEven();) JD = JD.divide(RD(JD));
              DD.greater(JD) && (kD = JD, JD = DD, DD = kD), JD = JD.subtract(DD)
            } while (!JD.isZero());
            return sD.isUnit() ? DD : DD.multiply(sD)
          }
          uD.prototype.bitLength = function() {
            var DD = this;
            return DD.compareTo(JD(0)) < 0 && (DD = DD.he().subtract(JD(1))), 0 === DD.compareTo(JD(0)) ? JD(0) : JD(HD(DD, JD(2)).e).add(JD(1))
          }, zD.prototype.bitLength = pD.prototype.bitLength = uD.prototype.bitLength;
          var PD = function(DD, JD, FD, kD) {
            FD = FD || UD, DD = String(DD), kD || (DD = DD.toLowerCase(), FD = FD.toLowerCase());
            var sD, xD = DD.length,
              dD = Math.abs(JD),
              uD = {};
            for (sD = 0; sD < FD.length; sD++) uD[FD[sD]] = sD;
            for (sD = 0; sD < xD; sD++)
              if ("-" !== (jD = DD[sD]) && jD in uD && uD[jD] >= dD) {
                if ("1" === jD && 1 === dD) continue;
                throw new Error(jD + " is not a valid digit in base " + JD + ".")
              } JD = wD(JD);
            var pD = [],
              zD = "-" === DD[0];
            for (sD = zD ? 1 : 0; sD < DD.length; sD++) {
              var jD;
              if ((jD = DD[sD]) in uD) pD.push(wD(uD[jD]));
              else {
                if ("<" !== jD) throw new Error(jD + " is not a valid character");
                var tD = sD;
                do {
                  sD++
                } while (">" !== DD[sD] && sD < DD.length);
                pD.push(wD(DD.slice(tD + 1, sD)))
              }
            }
            return lD(pD, JD, zD)
          };

          function lD(DD, JD, FD) {
            var kD, sD = dD[0],
              UD = dD[1];
            for (kD = DD.length - 1; kD >= 0; kD--) sD = sD.add(DD[kD].times(UD)), UD = UD.times(JD);
            return FD ? sD.he() : sD
          }

          function OD(DD, FD) {
            if ((FD = JD(FD)).isZero()) {
              if (DD.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (FD.equals(-1)) {
              if (DD.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (DD.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-DD.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var kD = Array.apply(null, Array(DD.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return kD.unshift([1]), {
                value: [].concat.apply([], kD),
                isNegative: !1
              }
            }
            var sD = !1;
            if (DD.isNegative() && FD.isPositive() && (sD = !0, DD = DD.abs()), FD.isUnit()) return DD.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(DD.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: sD
            };
            for (var UD, xD = [], dD = DD; dD.isNegative() || dD.compareAbs(FD) >= 0;) {
              UD = dD.divmod(FD), dD = UD.quotient;
              var uD = UD.remainder;
              uD.isNegative() && (uD = FD.minus(uD).abs(), dD = dD.next()), xD.push(uD.toJSNumber())
            }
            return xD.push(dD.toJSNumber()), {
              value: xD.reverse(),
              isNegative: sD
            }
          }

          function QD(DD, JD, FD) {
            var kD = OD(DD, JD);
            return (kD.isNegative ? "-" : "") + kD.value.map((function(DD) {
              return function(DD, JD) {
                return DD < (JD = JD || UD).length ? JD[DD] : "<" + DD + ">"
              }(DD, FD)
            })).join("")
          }

          function XD(DD) {
            if (jD(+DD)) {
              var JD = +DD;
              if (JD === rD(JD)) return xD ? new zD(BigInt(JD)) : new pD(JD);
              throw new Error("Invalid integer: " + DD)
            }
            var FD = "-" === DD[0];
            FD && (DD = DD.slice(1));
            var kD = DD.split(/e/i);
            if (kD.length > 2) throw new Error("Invalid integer: " + kD.join("e"));
            if (2 === kD.length) {
              var sD = kD[1];
              if ("+" === sD[0] && (sD = sD.slice(1)), (sD = +sD) !== rD(sD) || !jD(sD)) throw new Error("Invalid integer: " + sD + " is not a valid exponent.");
              var UD = kD[0],
                dD = UD.indexOf(".");
              if (dD >= 0 && (sD -= UD.length - dD - 1, UD = UD.slice(0, dD) + UD.slice(dD + 1)), sD < 0) throw new Error("Cannot include negative exponent part for integers");
              DD = UD += new Array(sD + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(DD)) throw new Error("Invalid integer: " + DD);
            if (xD) return new zD(BigInt(FD ? "-" + DD : DD));
            for (var tD = [], eD = DD.length, hD = eD - 7; eD > 0;) tD.push(+DD.slice(hD, eD)), (hD -= 7) < 0 && (hD = 0), eD -= 7;
            return yD(tD), new uD(tD, FD)
          }

          function wD(DD) {
            return "number" === typeof DD ? function(DD) {
              if (xD) return new zD(BigInt(DD));
              if (jD(DD)) {
                if (DD !== rD(DD)) throw new Error(DD + " is not an integer.");
                return new pD(DD)
              }
              return XD(DD.toString())
            }(DD) : "string" === typeof DD ? XD(DD) : "bigint" === typeof DD ? new zD(DD) : DD
          }
          uD.prototype.toArray = function(DD) {
            return OD(this, DD)
          }, pD.prototype.toArray = function(DD) {
            return OD(this, DD)
          }, zD.prototype.toArray = function(DD) {
            return OD(this, DD)
          }, uD.prototype.toString = function(JD, FD) {
            if (JD === DD && (JD = 10), 10 !== JD || FD) return QD(this, JD, FD);
            for (var kD, sD = this.value, UD = sD.length, xD = String(sD[--UD]); --UD >= 0;) kD = String(sD[UD]), xD += "0000000".slice(kD.length) + kD;
            return (this.sign ? "-" : "") + xD
          }, pD.prototype.toString = function(JD, FD) {
            return JD === DD && (JD = 10), 10 != JD || FD ? QD(this, JD, FD) : String(this.value)
          }, zD.prototype.toString = pD.prototype.toString, zD.prototype.toJSON = uD.prototype.toJSON = pD.prototype.toJSON = function() {
            return this.toString()
          }, uD.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, uD.prototype.toJSNumber = uD.prototype.valueOf, pD.prototype.valueOf = function() {
            return this.value
          }, pD.prototype.toJSNumber = pD.prototype.valueOf, zD.prototype.valueOf = zD.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var WD = 0; WD < 1e3; WD++) dD[WD] = wD(WD), WD > 0 && (dD[-WD] = wD(-WD));
          return dD.one = dD[1], dD.zero = dD[0], dD.minusOne = dD[-1], dD.max = oD, dD.min = gD, dD.gcd = vD, dD.lcm = function(DD, JD) {
            return DD = wD(DD).abs(), JD = wD(JD).abs(), DD.divide(vD(DD, JD)).multiply(JD)
          }, dD.isInstance = function(DD) {
            return DD instanceof uD || DD instanceof pD || DD instanceof zD
          }, dD.randBetween = function(DD, JD, kD) {
            DD = wD(DD), JD = wD(JD);
            var sD = kD || Math.random,
              UD = gD(DD, JD),
              xD = oD(DD, JD).subtract(UD).add(1);
            if (xD.isSmall) return UD.add(Math.floor(sD() * xD));
            for (var uD = OD(xD, FD).value, pD = [], zD = !0, jD = 0; jD < uD.length; jD++) {
              var tD = zD ? uD[jD] + (jD + 1 < uD.length ? uD[jD + 1] / FD : 0) : FD,
                eD = rD(sD() * tD);
              pD.push(eD), eD < uD[jD] && (zD = !1)
            }
            return UD.add(dD.tj(pD, FD, !1))
          }, dD.tj = function(DD, JD, FD) {
            return lD(DD.map(wD), wD(JD || 10), FD)
          }, dD
        }();
        DD.hasOwnProperty("exports") && (DD.exports = JD)
      }(KF)), KF.exports),
      YF = UD(EF);

    function MF(DD, JD, FD) {
      let kD = 0;
      for (let sD = 0; sD < FD; sD++) {
        const FD = DD[JD + sD];
        if (void 0 === FD) break;
        kD += FD * 16 ** sD
      }
      return kD
    }

    function NF(DD) {
      const JD = [];
      for (let FD = 0; FD < DD.length; FD++) {
        let kD = Number(DD[FD]);
        for (let DD = 0; kD || DD < JD.length; DD++) kD += 10 * (JD[DD] || 0), JD[DD] = kD % 16, kD = (kD - JD[DD]) / 16
      }
      return JD
    }
    class aF {
      static fromString(DD) {
        return new aF(function(DD) {
          const JD = NF(DD),
            FD = Array(4);
          for (let kD = 0; kD < 4; kD++) FD[3 - kD] = MF(JD, 4 * kD, 4);
          return FD
        }(DD), DD)
      }
      static fromBit(DD) {
        const JD = Array(4),
          FD = Math.floor(DD / 16);
        for (let kD = 0; kD < 4; kD++) JD[3 - kD] = kD === FD ? 1 << DD - 16 * FD : 0;
        return new aF(JD)
      }
      constructor(DD, JD) {
        this.parts = DD, this.str = JD
      }
      and(DD) {
        let {
          parts: JD
        } = DD;
        return new aF(this.parts.map(((DD, FD) => DD & JD[FD])))
      }
      or(DD) {
        let {
          parts: JD
        } = DD;
        return new aF(this.parts.map(((DD, FD) => DD | JD[FD])))
      }
      xor(DD) {
        let {
          parts: JD
        } = DD;
        return new aF(this.parts.map(((DD, FD) => DD ^ JD[FD])))
      }
      not() {
        return new aF(this.parts.map((DD => ~DD)))
      }
      equals(DD) {
        let {
          parts: JD
        } = DD;
        return this.parts.every(((DD, FD) => DD === JD[FD]))
      }
      toString() {
        if (null != this.str) return this.str;
        const DD = new Array(16);
        return this.parts.forEach(((JD, FD) => {
          const kD = NF(JD.toString());
          for (let sD = 0; sD < 4; sD++) DD[sD + 4 * FD] = kD[3 - sD] || 0
        })), this.str = YF.tj(DD, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const RF = function() {
      try {
        return BigInt, !0
      } catch (DD) {
        return !1
      }
    }();
    RF && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const HF = {},
      oF = RF ? function(DD) {
        return BigInt(DD)
      } : function(DD) {
        return DD instanceof aF ? DD : ("number" === typeof DD && (DD = DD.toString()), null != HF[DD] || (HF[DD] = aF.fromString(DD)), HF[DD])
      },
      gF = oF(0),
      vF = RF ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gF) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gF)
      } : function() {
        let DD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gF;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gF).and(DD)
      },
      PF = RF ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gF) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gF)
      } : function() {
        let DD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gF;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gF).or(DD)
      },
      lF = RF ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gF) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gF)
      } : function() {
        let DD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gF;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gF).xor(DD)
      },
      OF = RF ? function(DD, JD) {
        return DD === JD
      } : function(DD, JD) {
        return null == DD || null == JD ? DD == JD : DD.equals(JD)
      };
    var QF, XF, wF, WF, AF = {
      combine: function() {
        let DD = arguments.length <= 0 ? void 0 : arguments[0];
        for (let JD = 1; JD < arguments.length; JD++) DD = PF(DD, JD < 0 || arguments.length <= JD ? void 0 : arguments[JD]);
        return DD
      },
      add: function(DD, JD) {
        return JD === gF ? DD : PF(DD, JD)
      },
      remove: function(DD, JD) {
        return JD === gF ? DD : lF(DD, vF(DD, JD))
      },
      filter: vF,
      invert: RF ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gF)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gF).not()
      },
      has: function(DD, JD) {
        return OF(vF(DD, JD), JD)
      },
      hasAny: function(DD, JD) {
        return !OF(vF(DD, JD), gF)
      },
      equals: OF,
      deserialize: oF,
      getFlag: RF ? function(DD) {
        return BigInt(1) << BigInt(DD)
      } : function(DD) {
        return aF.fromBit(DD)
      }
    };
    ! function(DD) {
      DD[DD.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", DD[DD.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", DD[DD.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", DD[DD.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", DD[DD.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", DD[DD.RATELIMITED = 4002] = "RATELIMITED", DD[DD.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", DD[DD.INVALID_VERSION = 4004] = "INVALID_VERSION", DD[DD.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(QF || (QF = {})),
    function(DD) {
      DD[DD.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", DD[DD.INVALID_COMMAND = 4002] = "INVALID_COMMAND", DD[DD.INVALID_GUILD = 4003] = "INVALID_GUILD", DD[DD.INVALID_EVENT = 4004] = "INVALID_EVENT", DD[DD.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", DD[DD.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", DD[DD.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", DD[DD.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", DD[DD.INVALID_TOKEN = 4009] = "INVALID_TOKEN", DD[DD.INVALID_USER = 4010] = "INVALID_USER"
    }(XF || (XF = {})),
    function(DD) {
      DD.LANDSCAPE = "landscape", DD.PORTRAIT = "portrait"
    }(wF || (wF = {})),
    function(DD) {
      DD.MOBILE = "mobile", DD.DESKTOP = "desktop"
    }(WF || (WF = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: AF.getFlag(0),
      KICK_MEMBERS: AF.getFlag(1),
      BAN_MEMBERS: AF.getFlag(2),
      ADMINISTRATOR: AF.getFlag(3),
      MANAGE_CHANNELS: AF.getFlag(4),
      MANAGE_GUILD: AF.getFlag(5),
      ADD_REACTIONS: AF.getFlag(6),
      VIEW_AUDIT_LOG: AF.getFlag(7),
      PRIORITY_SPEAKER: AF.getFlag(8),
      STREAM: AF.getFlag(9),
      VIEW_CHANNEL: AF.getFlag(10),
      SEND_MESSAGES: AF.getFlag(11),
      SEND_TTS_MESSAGES: AF.getFlag(12),
      MANAGE_MESSAGES: AF.getFlag(13),
      EMBED_LINKS: AF.getFlag(14),
      ATTACH_FILES: AF.getFlag(15),
      READ_MESSAGE_HISTORY: AF.getFlag(16),
      MENTION_EVERYONE: AF.getFlag(17),
      USE_EXTERNAL_EMOJIS: AF.getFlag(18),
      VIEW_GUILD_INSIGHTS: AF.getFlag(19),
      CONNECT: AF.getFlag(20),
      SPEAK: AF.getFlag(21),
      MUTE_MEMBERS: AF.getFlag(22),
      DEAFEN_MEMBERS: AF.getFlag(23),
      MOVE_MEMBERS: AF.getFlag(24),
      USE_VAD: AF.getFlag(25),
      CHANGE_NICKNAME: AF.getFlag(26),
      MANAGE_NICKNAMES: AF.getFlag(27),
      MANAGE_ROLES: AF.getFlag(28),
      MANAGE_WEBHOOKS: AF.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: AF.getFlag(30),
      USE_APPLICATION_COMMANDS: AF.getFlag(31),
      REQUEST_TO_SPEAK: AF.getFlag(32),
      MANAGE_EVENTS: AF.getFlag(33),
      MANAGE_THREADS: AF.getFlag(34),
      CREATE_PUBLIC_THREADS: AF.getFlag(35),
      CREATE_PRIVATE_THREADS: AF.getFlag(36),
      USE_EXTERNAL_STICKERS: AF.getFlag(37),
      SEND_MESSAGES_IN_THREADS: AF.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: AF.getFlag(39),
      MODERATE_MEMBERS: AF.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: AF.getFlag(41),
      USE_SOUNDBOARD: AF.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: AF.getFlag(43),
      CREATE_EVENTS: AF.getFlag(44),
      USE_EXTERNAL_SOUNDS: AF.getFlag(45),
      SEND_VOICE_MESSAGES: AF.getFlag(46),
      SEND_POLLS: AF.getFlag(49),
      USE_EXTERNAL_APPS: AF.getFlag(50)
    });

    function Dk(DD) {
      return ZF((JD => {
        var FD;
        const [kD] = null !== (FD = Object.entries(DD).find((DD => {
          let [, FD] = DD;
          return FD === JD
        }))) && void 0 !== FD ? FD : [];
        return null != JD && void 0 === kD ? DD.UNHANDLED : JD
      }), QJ().or(XJ()))
    }

    function Jk(DD) {
      const JD = PJ().transform((JD => {
        const FD = DD.safeParse(JD);
        return FD.success ? FD.data : DD._def.defaultValue()
      }));
      return JD.overlayType = DD, JD
    }
    const Fk = mF.object({
        image_url: mF.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      kk = mF.object({
        mediaUrl: mF.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      sk = mF.object({
        access_token: mF.union([mF.string(), mF.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      Uk = mF.object({
        access_token: mF.string(),
        user: mF.object({
          username: mF.string(),
          discriminator: mF.string(),
          id: mF.string(),
          avatar: mF.union([mF.string(), mF.null()]).optional(),
          public_flags: mF.number(),
          global_name: mF.union([mF.string(), mF.null()]).optional()
        }),
        scopes: mF.array(Jk(mF.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(mF.literal(-1)).default(-1))),
        expires: mF.string(),
        application: mF.object({
          description: mF.string(),
          icon: mF.union([mF.string(), mF.null()]).optional(),
          id: mF.string(),
          rpc_origins: mF.array(mF.string()).optional(),
          name: mF.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      xk = mF.object({
        participants: mF.array(mF.object({
          id: mF.string(),
          username: mF.string(),
          global_name: mF.union([mF.string(), mF.null()]).optional(),
          discriminator: mF.string(),
          avatar: mF.union([mF.string(), mF.null()]).optional(),
          flags: mF.number(),
          bot: mF.boolean(),
          avatar_decoration_data: mF.union([mF.object({
            asset: mF.union([mF.string(), mF.null()]).optional(),
            skuId: mF.string().optional(),
            expiresAt: mF.number().optional()
          }), mF.null()]).optional(),
          premium_type: mF.union([mF.number(), mF.null()]).optional(),
          nickname: mF.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      dk = mF.object({
        command: mF.string(),
        options: mF.array(mF.object({
          name: mF.string(),
          value: mF.string()
        })).optional(),
        content: mF.string().max(2e3).optional(),
        require_launch_channel: mF.boolean().optional(),
        preview_image: mF.object({
          height: mF.number(),
          url: mF.string(),
          width: mF.number()
        }).optional(),
        components: mF.array(mF.object({
          type: mF.literal(1),
          components: mF.array(mF.object({
            type: mF.literal(2),
            style: mF.number().gte(1).lte(5),
            label: mF.string().max(80).optional(),
            custom_id: mF.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: mF.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      uk = mF.object({
        success: mF.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      pk = mF.object({
        custom_id: mF.string().max(64).optional(),
        message: mF.string().max(1e3),
        link_id: mF.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      zk = mF.object({
        success: mF.boolean(),
        didCopyLink: mF.boolean(),
        didSendMessage: mF.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      jk = mF.object({
        relationships: mF.array(mF.object({
          type: mF.number(),
          user: mF.object({
            id: mF.string(),
            username: mF.string(),
            global_name: mF.union([mF.string(), mF.null()]).optional(),
            discriminator: mF.string(),
            avatar: mF.union([mF.string(), mF.null()]).optional(),
            flags: mF.number(),
            bot: mF.boolean(),
            avatar_decoration_data: mF.union([mF.object({
              asset: mF.union([mF.string(), mF.null()]).optional(),
              skuId: mF.string().optional(),
              expiresAt: mF.number().optional()
            }), mF.null()]).optional(),
            premium_type: mF.union([mF.number(), mF.null()]).optional()
          }),
          presence: mF.object({
            status: mF.string(),
            activity: mF.union([mF.object({
              session_id: mF.string().optional(),
              type: mF.number().optional(),
              name: mF.string(),
              url: mF.union([mF.string(), mF.null()]).optional(),
              application_id: mF.string().optional(),
              status_display_type: mF.number().optional(),
              state: mF.string().optional(),
              state_url: mF.string().optional(),
              details: mF.string().optional(),
              details_url: mF.string().optional(),
              emoji: mF.union([mF.object({
                name: mF.string(),
                id: mF.union([mF.string(), mF.null()]).optional(),
                animated: mF.union([mF.boolean(), mF.null()]).optional()
              }), mF.null()]).optional(),
              assets: mF.object({
                large_image: mF.string().optional(),
                large_text: mF.string().optional(),
                large_url: mF.string().optional(),
                small_image: mF.string().optional(),
                small_text: mF.string().optional(),
                small_url: mF.string().optional()
              }).optional(),
              timestamps: mF.object({
                start: mF.number().optional(),
                end: mF.number().optional()
              }).optional(),
              party: mF.object({
                id: mF.string().optional(),
                size: mF.array(mF.number()).min(2).max(2).optional(),
                privacy: mF.number().optional()
              }).optional(),
              secrets: mF.object({
                match: mF.string().optional(),
                join: mF.string().optional()
              }).optional(),
              sync_id: mF.string().optional(),
              created_at: mF.number().optional(),
              instance: mF.boolean().optional(),
              flags: mF.number().optional(),
              metadata: mF.object({}).optional(),
              platform: mF.string().optional(),
              supported_platforms: mF.array(mF.string()).optional(),
              buttons: mF.array(mF.string()).optional(),
              hangStatus: mF.string().optional()
            }), mF.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      tk = mF.object({
        user_id: mF.string(),
        content: mF.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      ek = mF.object({
        id: mF.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      yk = mF.union([mF.object({
        id: mF.string(),
        username: mF.string(),
        global_name: mF.union([mF.string(), mF.null()]).optional(),
        discriminator: mF.string(),
        avatar: mF.union([mF.string(), mF.null()]).optional(),
        flags: mF.number(),
        bot: mF.boolean(),
        avatar_decoration_data: mF.union([mF.object({
          asset: mF.union([mF.string(), mF.null()]).optional(),
          skuId: mF.string().optional(),
          expiresAt: mF.number().optional()
        }), mF.null()]).optional(),
        premium_type: mF.union([mF.number(), mF.null()]).optional()
      }), mF.null()]),
      hk = mF.object({
        quest_id: mF.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      rk = mF.object({
        quest_id: mF.string(),
        is_enrolled: mF.boolean(),
        enrolled_at: mF.union([mF.string(), mF.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      Gk = mF.object({
        quest_id: mF.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      Bk = mF.object({
        success: mF.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      Lk = mF.object({
        quest_id: mF.string(),
        enrolled_at: mF.union([mF.string(), mF.null()]).optional(),
        completed_at: mF.union([mF.string(), mF.null()]).optional(),
        external_cta_url: mF.string()
      }).describe('Response for "GET_QUEST" Command'),
      Sk = mF.object({
        ticket: mF.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var fk;
    ! function(DD) {
      DD.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", DD.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", DD.AUTHENTICATE = "AUTHENTICATE", DD.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", DD.SHARE_INTERACTION = "SHARE_INTERACTION", DD.SHARE_LINK = "SHARE_LINK", DD.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", DD.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", DD.GET_USER = "GET_USER", DD.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", DD.QUEST_START_TIMER = "QUEST_START_TIMER", DD.GET_QUEST = "GET_QUEST", DD.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(fk || (fk = {}));
    const nk = mF.object({}).optional().nullable(),
      qk = mF.void(),
      Ik = {
        [fk.INITIATE_IMAGE_UPLOAD]: {
          request: qk,
          response: Fk
        },
        [fk.OPEN_SHARE_MOMENT_DIALOG]: {
          request: kk,
          response: nk
        },
        [fk.AUTHENTICATE]: {
          request: sk,
          response: Uk
        },
        [fk.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: qk,
          response: xk
        },
        [fk.SHARE_INTERACTION]: {
          request: dk,
          response: uk
        },
        [fk.SHARE_LINK]: {
          request: pk,
          response: zk
        },
        [fk.GET_RELATIONSHIPS]: {
          request: qk,
          response: jk
        },
        [fk.INVITE_USER_EMBEDDED]: {
          request: tk,
          response: nk
        },
        [fk.GET_USER]: {
          request: ek,
          response: yk
        },
        [fk.GET_QUEST_ENROLLMENT_STATUS]: {
          request: hk,
          response: rk
        },
        [fk.QUEST_START_TIMER]: {
          request: Gk,
          response: Bk
        },
        [fk.GET_QUEST]: {
          request: qk,
          response: Lk
        },
        [fk.REQUEST_PROXY_TICKET_REFRESH]: {
          request: qk,
          response: Sk
        }
      },
      ck = "DISPATCH";
    var Ck;
    ! function(DD) {
      DD.AUTHORIZE = "AUTHORIZE", DD.GET_GUILDS = "GET_GUILDS", DD.GET_GUILD = "GET_GUILD", DD.GET_CHANNEL = "GET_CHANNEL", DD.GET_CHANNELS = "GET_CHANNELS", DD.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", DD.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", DD.SUBSCRIBE = "SUBSCRIBE", DD.UNSUBSCRIBE = "UNSUBSCRIBE", DD.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", DD.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", DD.SET_ACTIVITY = "SET_ACTIVITY", DD.GET_SKUS = "GET_SKUS", DD.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", DD.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", DD.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", DD.START_PURCHASE = "START_PURCHASE", DD.SET_CONFIG = "SET_CONFIG", DD.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", DD.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", DD.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", DD.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", DD.CAPTURE_LOG = "CAPTURE_LOG", DD.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", DD.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", DD.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", DD.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", DD.AUTHENTICATE = "AUTHENTICATE", DD.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", DD.GET_QUEST = "GET_QUEST", DD.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", DD.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", DD.GET_USER = "GET_USER", DD.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", DD.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", DD.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", DD.QUEST_START_TIMER = "QUEST_START_TIMER", DD.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", DD.SHARE_INTERACTION = "SHARE_INTERACTION", DD.SHARE_LINK = "SHARE_LINK"
    }(Ck || (Ck = {}));
    const Zk = pF({
        cmd: QJ(),
        data: UF(),
        evt: kF(),
        nonce: QJ()
      }).passthrough(),
      Vk = (Dk(Object.assign(Object.assign({}, Uk.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), jk.shape.relationships.element),
      bk = pF({
        id: QJ(),
        username: QJ(),
        discriminator: QJ(),
        global_name: QJ().optional().nullable(),
        avatar: QJ().optional().nullable(),
        avatar_decoration_data: pF({
          asset: QJ(),
          sku_id: QJ().optional()
        }).nullable(),
        bot: AJ(),
        flags: XJ().optional().nullable(),
        premium_type: XJ().optional().nullable()
      }),
      Tk = pF({
        user: bk,
        nick: QJ().optional().nullable(),
        roles: uF(QJ()),
        joined_at: QJ(),
        deaf: AJ(),
        mute: AJ()
      }),
      ik = pF({
        user_id: QJ(),
        nick: QJ().optional().nullable(),
        guild_id: QJ(),
        avatar: QJ().optional().nullable(),
        avatar_decoration_data: pF({
          asset: QJ(),
          sku_id: QJ().optional().nullable()
        }).optional().nullable(),
        color_string: QJ().optional().nullable()
      }),
      mk = pF({
        id: QJ(),
        name: QJ().optional().nullable(),
        roles: uF(QJ()).optional().nullable(),
        user: bk.optional().nullable(),
        require_colons: AJ().optional().nullable(),
        managed: AJ().optional().nullable(),
        animated: AJ().optional().nullable(),
        available: AJ().optional().nullable()
      }),
      Kk = pF({
        mute: AJ(),
        deaf: AJ(),
        self_mute: AJ(),
        self_deaf: AJ(),
        suppress: AJ()
      }),
      Ek = pF({
        mute: AJ(),
        nick: QJ(),
        user: bk,
        voice_state: Kk,
        volume: XJ()
      }),
      Yk = Dk({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      Mk = pF({
        name: QJ(),
        type: XJ(),
        url: QJ().optional().nullable(),
        created_at: XJ().optional().nullable(),
        timestamps: pF({
          start: XJ(),
          end: XJ()
        }).partial().optional().nullable(),
        application_id: QJ().optional().nullable(),
        details: QJ().optional().nullable(),
        details_url: QJ().url().optional().nullable(),
        state: QJ().optional().nullable(),
        state_url: QJ().url().optional().nullable(),
        emoji: mk.optional().nullable(),
        party: pF({
          id: QJ().optional().nullable(),
          size: uF(XJ()).optional().nullable()
        }).optional().nullable(),
        assets: pF({
          large_image: QJ().nullable(),
          large_text: QJ().nullable(),
          large_url: QJ().url().optional().nullable(),
          small_image: QJ().nullable(),
          small_text: QJ().nullable(),
          small_url: QJ().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: pF({
          join: QJ(),
          match: QJ()
        }).partial().optional().nullable(),
        instance: AJ().optional().nullable(),
        flags: XJ().optional().nullable()
      }),
      Nk = pF({
        id: QJ(),
        type: Dk({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: QJ(),
        deny: QJ()
      }),
      ak = {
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
      Rk = pF({
        id: QJ(),
        type: Dk(ak),
        guild_id: QJ().optional().nullable(),
        position: XJ().optional().nullable(),
        permission_overwrites: uF(Nk).optional().nullable(),
        name: QJ().optional().nullable(),
        topic: QJ().optional().nullable(),
        nsfw: AJ().optional().nullable(),
        last_message_id: QJ().optional().nullable(),
        bitrate: XJ().optional().nullable(),
        user_limit: XJ().optional().nullable(),
        rate_limit_per_user: XJ().optional().nullable(),
        recipients: uF(bk).optional().nullable(),
        icon: QJ().optional().nullable(),
        owner_id: QJ().optional().nullable(),
        application_id: QJ().optional().nullable(),
        parent_id: QJ().optional().nullable(),
        last_pin_timestamp: QJ().optional().nullable()
      }),
      Hk = pF({
        user: bk,
        guild_id: QJ(),
        status: Yk,
        activities: uF(Mk),
        client_status: pF({
          desktop: Yk,
          mobile: Yk,
          web: Yk
        }).partial()
      }),
      gk = pF({
        id: QJ(),
        name: QJ(),
        color: XJ(),
        hoist: AJ(),
        position: XJ(),
        permissions: QJ(),
        managed: AJ(),
        mentionable: AJ()
      }),
      vk = (pF({
        id: QJ(),
        name: QJ(),
        owner_id: QJ(),
        icon: QJ().nullable(),
        icon_hash: QJ().optional().nullable(),
        splash: QJ().nullable(),
        discovery_splash: QJ().nullable(),
        owner: AJ().optional().nullable(),
        permissions: QJ().optional().nullable(),
        region: QJ(),
        afk_channel_id: QJ().nullable(),
        afk_timeout: XJ(),
        widget_enabled: AJ().optional().nullable(),
        widget_channel_id: QJ().optional().nullable(),
        verification_level: XJ(),
        default_message_notifications: XJ(),
        explicit_content_filter: XJ(),
        roles: uF(gk),
        emojis: uF(mk),
        features: uF(QJ()),
        mfa_level: XJ(),
        application_id: QJ().nullable(),
        system_channel_id: QJ().nullable(),
        system_channel_flags: XJ(),
        rules_channel_id: QJ().nullable(),
        joined_at: QJ().optional().nullable(),
        large: AJ().optional().nullable(),
        unavailable: AJ().optional().nullable(),
        member_count: XJ().optional().nullable(),
        voice_states: uF(Kk).optional().nullable(),
        members: uF(Tk).optional().nullable(),
        channels: uF(Rk).optional().nullable(),
        presences: uF(Hk).optional().nullable(),
        max_presences: XJ().optional().nullable(),
        max_members: XJ().optional().nullable(),
        vanity_url_code: QJ().nullable(),
        description: QJ().nullable(),
        banner: QJ().nullable(),
        premium_tier: XJ(),
        premium_subscription_count: XJ().optional().nullable(),
        preferred_locale: QJ(),
        public_updates_channel_id: QJ().nullable(),
        max_video_channel_users: XJ().optional().nullable(),
        approximate_member_count: XJ().optional().nullable(),
        approximate_presence_count: XJ().optional().nullable()
      }), pF({
        id: QJ(),
        guild_id: QJ(),
        type: XJ(),
        name: QJ()
      })),
      Pk = pF({
        id: QJ(),
        filename: QJ(),
        size: XJ(),
        url: QJ(),
        proxy_url: QJ(),
        height: XJ().optional().nullable(),
        width: XJ().optional().nullable()
      }),
      lk = pF({
        text: QJ(),
        icon_url: QJ().optional().nullable(),
        proxy_icon_url: QJ().optional().nullable()
      }),
      Ok = pF({
        url: QJ().optional().nullable(),
        proxy_url: QJ().optional().nullable(),
        height: XJ().optional().nullable(),
        width: XJ().optional().nullable()
      }),
      Qk = Ok.omit({
        proxy_url: !0
      }),
      Xk = pF({
        name: QJ().optional().nullable(),
        url: QJ().optional().nullable()
      }),
      wk = pF({
        name: QJ().optional().nullable(),
        url: QJ().optional().nullable(),
        icon_url: QJ().optional().nullable(),
        proxy_icon_url: QJ().optional().nullable()
      }),
      Wk = pF({
        name: QJ(),
        value: QJ(),
        inline: AJ()
      }),
      Ak = pF({
        title: QJ().optional().nullable(),
        type: QJ().optional().nullable(),
        description: QJ().optional().nullable(),
        url: QJ().optional().nullable(),
        timestamp: QJ().optional().nullable(),
        color: XJ().optional().nullable(),
        footer: lk.optional().nullable(),
        image: Ok.optional().nullable(),
        thumbnail: Ok.optional().nullable(),
        video: Qk.optional().nullable(),
        provider: Xk.optional().nullable(),
        author: wk.optional().nullable(),
        fields: uF(Wk).optional().nullable()
      }),
      Ds = pF({
        count: XJ(),
        me: AJ(),
        emoji: mk
      }),
      Fs = pF({
        type: XJ(),
        party_id: QJ().optional().nullable()
      }),
      ks = pF({
        id: QJ(),
        cover_image: QJ().optional().nullable(),
        description: QJ(),
        icon: QJ().optional().nullable(),
        name: QJ()
      }),
      ss = pF({
        message_id: QJ().optional().nullable(),
        channel_id: QJ().optional().nullable(),
        guild_id: QJ().optional().nullable()
      }),
      Us = pF({
        id: QJ(),
        channel_id: QJ(),
        guild_id: QJ().optional().nullable(),
        author: bk.optional().nullable(),
        member: Tk.optional().nullable(),
        content: QJ(),
        timestamp: QJ(),
        edited_timestamp: QJ().optional().nullable(),
        tts: AJ(),
        mention_everyone: AJ(),
        mentions: uF(bk),
        mention_roles: uF(QJ()),
        mention_channels: uF(vk),
        attachments: uF(Pk),
        embeds: uF(Ak),
        reactions: uF(Ds).optional().nullable(),
        nonce: jF([QJ(), XJ()]).optional().nullable(),
        pinned: AJ(),
        webhook_id: QJ().optional().nullable(),
        type: XJ(),
        activity: Fs.optional().nullable(),
        application: ks.optional().nullable(),
        message_reference: ss.optional().nullable(),
        flags: XJ().optional().nullable(),
        stickers: uF(UF()).optional().nullable(),
        referenced_message: UF().optional().nullable()
      }),
      xs = pF({
        id: QJ(),
        name: QJ()
      }),
      ds = pF({
        type: Dk({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: XJ(),
        name: QJ()
      }),
      us = pF({
        type: Dk({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: AJ(),
        threshold: XJ(),
        shortcut: uF(ds),
        delay: XJ()
      }),
      ps = pF({
        device_id: QJ(),
        volume: XJ(),
        available_devices: uF(xs)
      }),
      zs = (pF({
        type: Dk({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: QJ(),
        vendor: pF({
          name: QJ(),
          url: QJ()
        }),
        model: pF({
          name: QJ(),
          url: QJ()
        }),
        related: uF(QJ()),
        echo_cancellation: AJ().optional().nullable(),
        noise_suppression: AJ().optional().nullable(),
        automatic_gain_control: AJ().optional().nullable(),
        hardware_mute: AJ().optional().nullable()
      }), pF({
        id: QJ(),
        name: QJ(),
        type: Dk({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: pF({
          amount: XJ(),
          currency: QJ()
        }),
        application_id: QJ(),
        flags: XJ(),
        release_date: QJ().nullable()
      })),
      ts = pF({
        id: QJ(),
        sku_id: QJ(),
        application_id: QJ(),
        user_id: QJ(),
        gift_code_flags: XJ(),
        type: Dk({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: QJ().optional().nullable(),
        branches: uF(QJ()).optional().nullable(),
        starts_at: QJ().optional().nullable(),
        ends_at: QJ().optional().nullable(),
        parent_id: QJ().optional().nullable(),
        consumed: AJ().optional().nullable(),
        deleted: AJ().optional().nullable(),
        gift_code_batch_id: QJ().optional().nullable()
      }),
      es = (Dk({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), Dk({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      ys = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      hs = (Dk(ys), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      rs = (Dk(hs), "ERROR");
    var Gs;
    ! function(DD) {
      DD.READY = "READY", DD.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", DD.SPEAKING_START = "SPEAKING_START", DD.SPEAKING_STOP = "SPEAKING_STOP", DD.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", DD.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", DD.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", DD.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", DD.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", DD.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", DD.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", DD.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", DD.ACTIVITY_JOIN = "ACTIVITY_JOIN", DD.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(Gs || (Gs = {}));
    const Bs = Zk.extend({
        evt: nF(Gs),
        nonce: QJ().nullable(),
        cmd: SF(ck),
        data: pF({}).passthrough()
      }),
      Ls = Zk.extend({
        evt: SF(rs),
        data: pF({
          code: XJ(),
          message: QJ().optional()
        }).passthrough(),
        cmd: nF(Ck),
        nonce: QJ().nullable()
      }),
      Ss = Bs.extend({
        evt: QJ()
      }),
      fs = jF([Bs, Ss, Ls]);
    const ns = {
      [Gs.READY]: {
        payload: Bs.extend({
          evt: SF(Gs.READY),
          data: pF({
            v: XJ(),
            config: pF({
              cdn_host: QJ().optional(),
              api_endpoint: QJ(),
              environment: QJ()
            }),
            user: pF({
              id: QJ(),
              username: QJ(),
              discriminator: QJ(),
              avatar: QJ().optional()
            }).optional()
          })
        })
      },
      [Gs.VOICE_STATE_UPDATE]: {
        payload: Bs.extend({
          evt: SF(Gs.VOICE_STATE_UPDATE),
          data: Ek
        }),
        subscribeArgs: pF({
          channel_id: QJ()
        })
      },
      [Gs.SPEAKING_START]: {
        payload: Bs.extend({
          evt: SF(Gs.SPEAKING_START),
          data: pF({
            lobby_id: QJ().optional(),
            channel_id: QJ().optional(),
            user_id: QJ()
          })
        }),
        subscribeArgs: pF({
          lobby_id: QJ().nullable().optional(),
          channel_id: QJ().nullable().optional()
        })
      },
      [Gs.SPEAKING_STOP]: {
        payload: Bs.extend({
          evt: SF(Gs.SPEAKING_STOP),
          data: pF({
            lobby_id: QJ().optional(),
            channel_id: QJ().optional(),
            user_id: QJ()
          })
        }),
        subscribeArgs: pF({
          lobby_id: QJ().nullable().optional(),
          channel_id: QJ().nullable().optional()
        })
      },
      [Gs.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: Bs.extend({
          evt: SF(Gs.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: pF({
            layout_mode: Dk(hs)
          })
        })
      },
      [Gs.ORIENTATION_UPDATE]: {
        payload: Bs.extend({
          evt: SF(Gs.ORIENTATION_UPDATE),
          data: pF({
            screen_orientation: Dk(ys),
            orientation: nF(wF)
          })
        })
      },
      [Gs.CURRENT_USER_UPDATE]: {
        payload: Bs.extend({
          evt: SF(Gs.CURRENT_USER_UPDATE),
          data: bk
        })
      },
      [Gs.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: Bs.extend({
          evt: SF(Gs.CURRENT_GUILD_MEMBER_UPDATE),
          data: ik
        }),
        subscribeArgs: pF({
          guild_id: QJ()
        })
      },
      [Gs.ENTITLEMENT_CREATE]: {
        payload: Bs.extend({
          evt: SF(Gs.ENTITLEMENT_CREATE),
          data: pF({
            entitlement: ts
          })
        })
      },
      [Gs.THERMAL_STATE_UPDATE]: {
        payload: Bs.extend({
          evt: SF(Gs.THERMAL_STATE_UPDATE),
          data: pF({
            thermal_state: es
          })
        })
      },
      [Gs.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: Bs.extend({
          evt: SF(Gs.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: pF({
            participants: xk.shape.participants
          })
        })
      },
      [Gs.RELATIONSHIP_UPDATE]: {
        payload: Bs.extend({
          evt: SF(Gs.RELATIONSHIP_UPDATE),
          data: Vk
        })
      },
      [Gs.ACTIVITY_JOIN]: {
        payload: Bs.extend({
          evt: SF(Gs.ACTIVITY_JOIN),
          data: pF({
            applicationId: QJ(),
            secret: QJ()
          })
        })
      },
      [Gs.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: Bs.extend({
          evt: SF(Gs.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: pF({
            quest_id: QJ(),
            is_enrolled: AJ(),
            enrolled_at: QJ().date()
          })
        })
      }
    };
    const qs = pF({}).nullable(),
      Is = pF({
        code: QJ()
      }),
      cs = pF({
        guilds: uF(pF({
          id: QJ(),
          name: QJ()
        }))
      }),
      Cs = pF({
        id: QJ(),
        name: QJ(),
        icon_url: QJ().optional(),
        members: uF(Tk)
      }),
      Zs = pF({
        id: QJ(),
        type: Dk(ak),
        guild_id: QJ().optional().nullable(),
        name: QJ().optional().nullable(),
        topic: QJ().optional().nullable(),
        bitrate: XJ().optional().nullable(),
        user_limit: XJ().optional().nullable(),
        position: XJ().optional().nullable(),
        voice_states: uF(Ek),
        messages: uF(Us)
      }),
      Vs = pF({
        channels: uF(Rk)
      }),
      bs = (Zs.nullable(), Zs.nullable()),
      Ts = Zs.nullable(),
      is = (pF({
        input: ps,
        output: ps,
        mode: us,
        automatic_gain_control: AJ(),
        echo_cancellation: AJ(),
        noise_suppression: AJ(),
        qos: AJ(),
        silence_warning: AJ(),
        deaf: AJ(),
        mute: AJ()
      }), pF({
        evt: QJ()
      })),
      ms = pF({
        shortcut: ds
      }),
      Ks = Mk,
      Es = pF({
        skus: uF(zs)
      }),
      Ys = pF({
        entitlements: uF(ts)
      }),
      Ms = uF(ts).nullable(),
      Ns = pF({
        use_interactive_pip: AJ()
      }),
      as = pF({
        locale: QJ()
      }),
      Rs = pF({
        enabled: AJ()
      }),
      Hs = pF({
        permissions: WJ().or(QJ())
      }),
      os = Jk(pF({
        opened: AJ().or(kF())
      }).default({
        opened: null
      })),
      gs = pF({
        iosKeyboardResizesView: cF(AJ())
      }),
      vs = Zk.extend({
        cmd: nF(Ck),
        evt: kF()
      });

    function Ps(DD) {
      let {
        cmd: JD,
        data: FD
      } = DD;
      switch (JD) {
        case Ck.AUTHORIZE:
          return Is.parse(FD);
        case Ck.CAPTURE_SHORTCUT:
          return ms.parse(FD);
        case Ck.ENCOURAGE_HW_ACCELERATION:
          return Rs.parse(FD);
        case Ck.GET_CHANNEL:
          return Zs.parse(FD);
        case Ck.GET_CHANNELS:
          return Vs.parse(FD);
        case Ck.GET_CHANNEL_PERMISSIONS:
          return Hs.parse(FD);
        case Ck.GET_GUILD:
          return Cs.parse(FD);
        case Ck.GET_GUILDS:
          return cs.parse(FD);
        case Ck.GET_PLATFORM_BEHAVIORS:
          return gs.parse(FD);
        case Ck.GET_CHANNEL:
          return Zs.parse(FD);
        case Ck.SELECT_TEXT_CHANNEL:
          return Ts.parse(FD);
        case Ck.SELECT_VOICE_CHANNEL:
          return bs.parse(FD);
        case Ck.SET_ACTIVITY:
          return Ks.parse(FD);
        case Ck.GET_SKUS_EMBEDDED:
          return Es.parse(FD);
        case Ck.GET_ENTITLEMENTS_EMBEDDED:
          return Ys.parse(FD);
        case Ck.SET_CONFIG:
          return Ns.parse(FD);
        case Ck.START_PURCHASE:
          return Ms.parse(FD);
        case Ck.SUBSCRIBE:
        case Ck.UNSUBSCRIBE:
          return is.parse(FD);
        case Ck.USER_SETTINGS_GET_LOCALE:
          return as.parse(FD);
        case Ck.OPEN_EXTERNAL_LINK:
          return os.parse(FD);
        case Ck.SET_ORIENTATION_LOCK_STATE:
        case Ck.SET_CERTIFIED_DEVICES:
        case Ck.SEND_ANALYTICS_EVENT:
        case Ck.OPEN_INVITE_DIALOG:
        case Ck.CAPTURE_LOG:
        case Ck.GET_SKUS:
        case Ck.GET_ENTITLEMENTS:
          return qs.parse(FD);
        case Ck.AUTHENTICATE:
        case Ck.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case Ck.GET_QUEST:
        case Ck.GET_QUEST_ENROLLMENT_STATUS:
        case Ck.GET_RELATIONSHIPS:
        case Ck.GET_USER:
        case Ck.INITIATE_IMAGE_UPLOAD:
        case Ck.INVITE_USER_EMBEDDED:
        case Ck.OPEN_SHARE_MOMENT_DIALOG:
        case Ck.QUEST_START_TIMER:
        case Ck.REQUEST_PROXY_TICKET_REFRESH:
        case Ck.SHARE_INTERACTION:
        case Ck.SHARE_LINK:
          const {
            response: DD
          } = Ik[JD];
          return DD.parse(FD);
        default:
          ! function(DD, JD) {
            throw JD
          }(0, new Error(`Unrecognized command ${JD}`))
      }
    }
    pF({
      frame_id: QJ(),
      platform: nF(WF).optional().nullable()
    }), pF({
      v: SF(1),
      encoding: SF("json").optional(),
      client_id: QJ(),
      frame_id: QJ()
    });
    const ls = pF({
        code: XJ(),
        message: QJ().optional()
      }),
      Os = pF({
        evt: QJ().nullable(),
        nonce: QJ().nullable(),
        data: UF().nullable(),
        cmd: QJ()
      }).passthrough();

    function Qs(DD) {
      const JD = Os.parse(DD);
      return null != JD.evt ? JD.evt === rs ? Ls.parse(JD) : function(DD) {
        const JD = DD.evt;
        if (!(JD in Gs)) throw new Error(`Unrecognized event type ${DD.evt}`);
        return ns[JD].payload.parse(DD)
      }(fs.parse(JD)) : function(DD) {
        return Object.assign(Object.assign({}, DD), {
          data: Ps(DD)
        })
      }(vs.passthrough().parse(JD))
    }

    function Xs(DD, JD, FD) {
      let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const sD = Zk.extend({
        cmd: SF(JD),
        data: FD
      });
      return async FD => {
        const UD = await DD({
          cmd: JD,
          args: FD,
          transfer: kD(FD)
        });
        return sD.parse(UD).data
      }
    }

    function ws(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const FD = Ik[DD].response,
        kD = Zk.extend({
          cmd: SF(DD),
          data: FD
        });
      return FD => async sD => {
        const UD = await FD({
          cmd: DD,
          args: sD,
          transfer: JD(sD)
        });
        return kD.parse(UD).data
      }
    }
    const Ws = DD => Xs(DD, Ck.AUTHORIZE, Is),
      As = DD => Xs(DD, Ck.CAPTURE_LOG, qs),
      DU = DD => Xs(DD, Ck.ENCOURAGE_HW_ACCELERATION, Rs),
      JU = DD => Xs(DD, Ck.GET_CHANNEL, Zs),
      FU = DD => Xs(DD, Ck.GET_ENTITLEMENTS_EMBEDDED, Ys),
      kU = DD => Xs(DD, Ck.GET_SKUS_EMBEDDED, Es),
      sU = DD => Xs(DD, Ck.GET_CHANNEL_PERMISSIONS, Hs),
      UU = DD => Xs(DD, Ck.GET_PLATFORM_BEHAVIORS, gs),
      xU = DD => Xs(DD, Ck.OPEN_EXTERNAL_LINK, os),
      dU = DD => Xs(DD, Ck.OPEN_INVITE_DIALOG, qs);
    Mk.pe({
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
      type: Mk.shape.type.optional(),
      instance: Mk.shape.instance.optional()
    }).nullable();
    const uU = DD => Xs(DD, Ck.SET_ACTIVITY, Ks),
      pU = DD => Xs(DD, Ck.SET_CONFIG, Ns);
    const zU = DD => ({
        lock_state: DD.lock_state,
        picture_in_picture_lock_state: DD.picture_in_picture_lock_state
      }),
      jU = DD => function(DD) {
        let {
          sendCommand: JD,
          cmd: FD,
          response: kD,
          fallbackTransform: sD,
          transferTransform: UD = () => {}
        } = DD;
        const xD = Zk.extend({
          cmd: SF(FD),
          data: kD
        });
        return async DD => {
          try {
            const kD = await JD({
              cmd: FD,
              args: DD,
              transfer: UD(DD)
            });
            return xD.parse(kD).data
          } catch (kD) {
            if (kD.code === XF.INVALID_PAYLOAD) {
              const kD = sD(DD),
                dD = await JD({
                  cmd: FD,
                  args: kD,
                  transfer: UD(kD)
                });
              return xD.parse(dD).data
            }
            throw kD
          }
        }
      }({
        sendCommand: DD,
        cmd: Ck.SET_ORIENTATION_LOCK_STATE,
        response: qs,
        fallbackTransform: zU
      }),
      tU = DD => Xs(DD, Ck.START_PURCHASE, Ms),
      eU = DD => Xs(DD, Ck.USER_SETTINGS_GET_LOCALE, as),
      yU = ws(fk.AUTHENTICATE),
      hU = ws(fk.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      rU = ws(fk.GET_QUEST),
      GU = ws(fk.GET_QUEST_ENROLLMENT_STATUS),
      BU = ws(fk.GET_RELATIONSHIPS),
      LU = ws(fk.GET_USER),
      SU = ws(fk.INITIATE_IMAGE_UPLOAD),
      fU = ws(fk.INVITE_USER_EMBEDDED),
      nU = ws(fk.OPEN_SHARE_MOMENT_DIALOG),
      qU = ws(fk.QUEST_START_TIMER),
      IU = ws(fk.REQUEST_PROXY_TICKET_REFRESH),
      cU = ws(fk.SHARE_INTERACTION),
      CU = ws(fk.SHARE_LINK);
    class ZU extends Error {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(JD), this.code = DD, this.message = JD, this.name = "Discord SDK Error"
      }
    }
    const VU = ["log", "warn", "debug", "info", "error"];
    var bU = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let TU;
    const iU = new Uint8Array(16);
    const mU = [];
    for (let fx = 0; fx < 256; ++fx) mU.push((fx + 256).toString(16).slice(1));

    function KU(DD, JD, FD) {
      if (bU.randomUUID && !JD && !DD) return bU.randomUUID();
      const kD = (DD = DD || {}).random ?? DD.rng?.() ?? function() {
        if (!TU) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          TU = crypto.getRandomValues.bind(crypto)
        }
        return TU(iU)
      }();
      if (kD.length < 16) throw new Error("Random bytes length must be >= 16");
      return kD[6] = 15 & kD[6] | 64, kD[8] = 63 & kD[8] | 128,
        function(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (mU[DD[JD + 0]] + mU[DD[JD + 1]] + mU[DD[JD + 2]] + mU[DD[JD + 3]] + "-" + mU[DD[JD + 4]] + mU[DD[JD + 5]] + "-" + mU[DD[JD + 6]] + mU[DD[JD + 7]] + "-" + mU[DD[JD + 8]] + mU[DD[JD + 9]] + "-" + mU[DD[JD + 10]] + mU[DD[JD + 11]] + mU[DD[JD + 12]] + mU[DD[JD + 13]] + mU[DD[JD + 14]] + mU[DD[JD + 15]]).toLowerCase()
        }(kD)
    }
    var EU;
    ! function(DD) {
      DD[DD.HANDSHAKE = 0] = "HANDSHAKE", DD[DD.FRAME = 1] = "FRAME", DD[DD.CLOSE = 2] = "CLOSE", DD[DD.HELLO = 3] = "HELLO"
    }(EU || (EU = {}));
    const YU = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class MU {
      getTransfer(DD) {
        var JD;
        switch (DD.cmd) {
          case Ck.SUBSCRIBE:
          case Ck.UNSUBSCRIBE:
            return;
          default:
            return null !== (JD = DD.transfer) && void 0 !== JD ? JD : void 0
        }
      }
      constructor(DD, JD) {
        var FD;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new jD, this.pendingCommands = new Map, this.sendCommand = DD => {
            var JD;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const FD = KU();
            null === (JD = this.source) || void 0 === JD || JD.postMessage([EU.FRAME, Object.assign(Object.assign({}, DD), {
              nonce: FD
            })], this.sourceOrigin, this.getTransfer(DD));
            return new Promise(((DD, JD) => {
              this.pendingCommands.set(FD, {
                resolve: DD,
                reject: JD
              })
            }))
          }, this.commands = (FD = this.sendCommand, {
            authorize: Ws(FD),
            captureLog: As(FD),
            encourageHardwareAcceleration: DU(FD),
            getChannel: JU(FD),
            getChannelPermissions: sU(FD),
            getEntitlements: FU(FD),
            getPlatformBehaviors: UU(FD),
            getSkus: kU(FD),
            openExternalLink: xU(FD),
            openInviteDialog: dU(FD),
            setActivity: uU(FD),
            setConfig: pU(FD),
            setOrientationLockState: jU(FD),
            startPurchase: tU(FD),
            userSettingsGetLocale: eU(FD),
            getInstanceConnectedParticipants: hU(FD),
            authenticate: yU(FD),
            getActivityInstanceConnectedParticipants: hU(FD),
            getQuest: rU(FD),
            getQuestEnrollmentStatus: GU(FD),
            getRelationships: BU(FD),
            getUser: LU(FD),
            initiateImageUpload: SU(FD),
            inviteUserEmbedded: fU(FD),
            openShareMomentDialog: nU(FD),
            questStartTimer: qU(FD),
            requestProxyTicketRefresh: IU(FD),
            shareInteraction: cU(FD),
            shareLink: CU(FD)
          }), this.handleMessage = DD => {
            if (!YU.has(DD.origin)) return;
            const JD = DD.data;
            if (!Array.isArray(JD)) return;
            const [FD, kD] = JD;
            switch (FD) {
              case EU.HELLO:
                return;
              case EU.CLOSE:
                return this.handleClose(kD);
              case EU.HANDSHAKE:
                return this.handleHandshake();
              case EU.FRAME:
                return this.handleFrame(kD);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = DD, this.configuration = null !== JD && void 0 !== JD ? JD : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = WF.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const kD = new URLSearchParams(this._getSearch()),
          sD = kD.get("frame_id");
        if (!sD) throw new Error("frame_id query param is not defined");
        this.frameId = sD;
        const UD = kD.get("instance_id");
        if (!UD) throw new Error("instance_id query param is not defined");
        this.instanceId = UD;
        const xD = kD.get("platform");
        if (!xD) throw new Error("platform query param is not defined");
        if (xD !== WF.DESKTOP && xD !== WF.MOBILE) throw new Error(`Invalid query param "platform" of "${xD}". Valid values are "${WF.DESKTOP}" or "${WF.MOBILE}"`);
        this.platform = xD, this.customId = kD.get("custom_id"), this.referrerId = kD.get("referrer_id"), this.guildId = kD.get("guild_id"), this.channelId = kD.get("channel_id"), this.locationId = kD.get("location_id"), this.mobileAppVersion = kD.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var DD;
          return [null !== (DD = window.parent.opener) && void 0 !== DD ? DD : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(DD, JD) {
        var FD;
        window.removeEventListener("message", this.handleMessage);
        const kD = KU();
        null === (FD = this.source) || void 0 === FD || FD.postMessage([EU.CLOSE, {
          code: DD,
          message: JD,
          nonce: kD
        }], this.sourceOrigin)
      }
      async subscribe(DD, JD) {
        for (var FD = arguments.length, kD = new Array(FD > 2 ? FD - 2 : 0), sD = 2; sD < FD; sD++) kD[sD - 2] = arguments[sD];
        const [UD] = kD, xD = this.eventBus.listenerCount(DD), dD = this.eventBus.on(DD, JD);
        return Object.values(Gs).includes(DD) && DD !== Gs.READY && 0 === xD && await this.sendCommand({
          cmd: Ck.SUBSCRIBE,
          args: UD,
          evt: DD
        }), dD
      }
      async unsubscribe(DD, JD) {
        for (var FD = arguments.length, kD = new Array(FD > 2 ? FD - 2 : 0), sD = 2; sD < FD; sD++) kD[sD - 2] = arguments[sD];
        const [UD] = kD;
        return DD !== Gs.READY && 1 === this.eventBus.listenerCount(DD) && await this.sendCommand({
          cmd: Ck.UNSUBSCRIBE,
          evt: DD,
          args: UD
        }), this.eventBus.off(DD, JD)
      }
      async ready() {
        this.isReady || await new Promise((DD => {
          this.eventBus.once(Gs.READY, DD)
        }))
      }
      parseMajorMobileVersion() {
        if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
          return parseInt(this.mobileAppVersion.split(".")[0])
        } catch (DD) {
          return -1
        }
        return -1
      }
      handshake() {
        var DD;
        const JD = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          FD = this.parseMajorMobileVersion();
        (this.platform === WF.DESKTOP || FD >= 250) && (JD.sdk_version = this.sdkVersion), null === (DD = this.source) || void 0 === DD || DD.postMessage([EU.HANDSHAKE, JD], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(Gs.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const DD = (DD, JD) => {
          this.commands.captureLog({
            level: DD,
            message: JD
          })
        };
        VU.forEach((JD => {
          ! function(DD, JD, FD) {
            const kD = DD[JD],
              sD = DD;
            kD && (DD[JD] = function() {
              const DD = [].slice.call(arguments),
                UD = "" + DD.join(" ");
              FD(JD, UD), kD.apply(sD, DD)
            })
          }(console, JD, DD)
        }))
      }
      handleClose(DD) {
        ls.parse(DD)
      }
      handleHandshake() {}
      handleFrame(DD) {
        var JD, FD;
        let kD;
        try {
          kD = Qs(DD)
        } catch (sD) {
          return console.error("Failed to parse", DD), void console.error(sD)
        }
        if ("DISPATCH" === kD.cmd) this.eventBus.emit(kD.evt, kD.data);
        else {
          if (kD.evt === rs) {
            if (null != kD.nonce) return null === (JD = this.pendingCommands.get(kD.nonce)) || void 0 === JD || JD.reject(kD.data), void this.pendingCommands.delete(kD.nonce);
            this.eventBus.emit("error", new ZU(kD.data.code, kD.data.message))
          }
          if (null == kD.nonce) return void console.error("Missing nonce", DD);
          null === (FD = this.pendingCommands.get(kD.nonce)) || void 0 === FD || FD.resolve(kD), this.pendingCommands.delete(kD.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var NU, aU = 1e9,
      RU = !0,
      HU = "[DecimalError] ",
      oU = HU + "Invalid argument: ",
      gU = HU + "Exponent out of range: ",
      vU = Math.floor,
      PU = Math.pow,
      lU = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      OU = 1e7,
      QU = 9007199254740991,
      XU = vU(1286742750677284.5),
      wU = {};

    function WU(DD, JD) {
      var FD, kD, sD, UD, xD, dD, uD, pD, zD = DD.constructor,
        jD = zD.precision;
      if (!DD.s || !JD.s) return JD.s || (JD = new zD(DD)), RU ? ux(JD, jD) : JD;
      if (uD = DD.d, pD = JD.d, xD = DD.e, sD = JD.e, uD = uD.slice(), UD = xD - sD) {
        for (UD < 0 ? (kD = uD, UD = -UD, dD = pD.length) : (kD = pD, sD = xD, dD = uD.length), UD > (dD = (xD = Math.ceil(jD / 7)) > dD ? xD + 1 : dD + 1) && (UD = dD, kD.length = 1), kD.reverse(); UD--;) kD.push(0);
        kD.reverse()
      }
      for ((dD = uD.length) - (UD = pD.length) < 0 && (UD = dD, kD = pD, pD = uD, uD = kD), FD = 0; UD;) FD = (uD[--UD] = uD[UD] + pD[UD] + FD) / OU | 0, uD[UD] %= OU;
      for (FD && (uD.unshift(FD), ++sD), dD = uD.length; 0 == uD[--dD];) uD.pop();
      return JD.d = uD, JD.e = sD, RU ? ux(JD, jD) : JD
    }

    function AU(DD, JD, FD) {
      if (DD !== ~~DD || DD < JD || DD > FD) throw Error(oU + DD)
    }

    function Dx(DD) {
      var JD, FD, kD, sD = DD.length - 1,
        UD = "",
        xD = DD[0];
      if (sD > 0) {
        for (UD += xD, JD = 1; JD < sD; JD++)(FD = 7 - (kD = DD[JD] + "").length) && (UD += Ux(FD)), UD += kD;
        (FD = 7 - (kD = (xD = DD[JD]) + "").length) && (UD += Ux(FD))
      } else if (0 === xD) return "0";
      for (; xD % 10 === 0;) xD /= 10;
      return UD + xD
    }
    wU.absoluteValue = wU.abs = function() {
      var DD = new this.constructor(this);
      return DD.s && (DD.s = 1), DD
    }, wU.comparedTo = wU.cmp = function(DD) {
      var JD, FD, kD, sD, UD = this;
      if (DD = new UD.constructor(DD), UD.s !== DD.s) return UD.s || -DD.s;
      if (UD.e !== DD.e) return UD.e > DD.e ^ UD.s < 0 ? 1 : -1;
      for (JD = 0, FD = (kD = UD.d.length) < (sD = DD.d.length) ? kD : sD; JD < FD; ++JD)
        if (UD.d[JD] !== DD.d[JD]) return UD.d[JD] > DD.d[JD] ^ UD.s < 0 ? 1 : -1;
      return kD === sD ? 0 : kD > sD ^ UD.s < 0 ? 1 : -1
    }, wU.decimalPlaces = wU.dp = function() {
      var DD = this,
        JD = DD.d.length - 1,
        FD = 7 * (JD - DD.e);
      if (JD = DD.d[JD])
        for (; JD % 10 == 0; JD /= 10) FD--;
      return FD < 0 ? 0 : FD
    }, wU.dividedBy = wU.div = function(DD) {
      return Jx(this, new this.constructor(DD))
    }, wU.dividedToIntegerBy = wU.idiv = function(DD) {
      var JD = this.constructor;
      return ux(Jx(this, new JD(DD), 0, 1), JD.precision)
    }, wU.equals = wU.eq = function(DD) {
      return !this.cmp(DD)
    }, wU.exponent = function() {
      return kx(this)
    }, wU.greaterThan = wU.gt = function(DD) {
      return this.cmp(DD) > 0
    }, wU.greaterThanOrEqualTo = wU.gte = function(DD) {
      return this.cmp(DD) >= 0
    }, wU.isInteger = wU.isint = function() {
      return this.e > this.d.length - 2
    }, wU.isNegative = wU.isneg = function() {
      return this.s < 0
    }, wU.isPositive = wU.ispos = function() {
      return this.s > 0
    }, wU.isZero = function() {
      return 0 === this.s
    }, wU.lessThan = wU.lt = function(DD) {
      return this.cmp(DD) < 0
    }, wU.lessThanOrEqualTo = wU.lte = function(DD) {
      return this.cmp(DD) < 1
    }, wU.logarithm = wU.log = function(DD) {
      var JD, FD = this,
        kD = FD.constructor,
        sD = kD.precision,
        UD = sD + 5;
      if (void 0 === DD) DD = new kD(10);
      else if ((DD = new kD(DD)).s < 1 || DD.eq(NU)) throw Error(HU + "NaN");
      if (FD.s < 1) throw Error(HU + (FD.s ? "NaN" : "-Infinity"));
      return FD.eq(NU) ? new kD(0) : (RU = !1, JD = Jx(xx(FD, UD), xx(DD, UD), UD), RU = !0, ux(JD, sD))
    }, wU.minus = wU.sub = function(DD) {
      var JD = this;
      return DD = new JD.constructor(DD), JD.s == DD.s ? px(JD, DD) : WU(JD, (DD.s = -DD.s, DD))
    }, wU.modulo = wU.mod = function(DD) {
      var JD, FD = this,
        kD = FD.constructor,
        sD = kD.precision;
      if (!(DD = new kD(DD)).s) throw Error(HU + "NaN");
      return FD.s ? (RU = !1, JD = Jx(FD, DD, 0, 1).times(DD), RU = !0, FD.minus(JD)) : ux(new kD(FD), sD)
    }, wU.naturalExponential = wU.exp = function() {
      return Fx(this)
    }, wU.naturalLogarithm = wU.ln = function() {
      return xx(this)
    }, wU.negated = wU.neg = function() {
      var DD = new this.constructor(this);
      return DD.s = -DD.s || 0, DD
    }, wU.plus = wU.add = function(DD) {
      var JD = this;
      return DD = new JD.constructor(DD), JD.s == DD.s ? WU(JD, DD) : px(JD, (DD.s = -DD.s, DD))
    }, wU.precision = wU.sd = function(DD) {
      var JD, FD, kD, sD = this;
      if (void 0 !== DD && DD !== !!DD && 1 !== DD && 0 !== DD) throw Error(oU + DD);
      if (JD = kx(sD) + 1, FD = 7 * (kD = sD.d.length - 1) + 1, kD = sD.d[kD]) {
        for (; kD % 10 == 0; kD /= 10) FD--;
        for (kD = sD.d[0]; kD >= 10; kD /= 10) FD++
      }
      return DD && JD > FD ? JD : FD
    }, wU.squareRoot = wU.sqrt = function() {
      var DD, JD, FD, kD, sD, UD, xD, dD = this,
        uD = dD.constructor;
      if (dD.s < 1) {
        if (!dD.s) return new uD(0);
        throw Error(HU + "NaN")
      }
      for (DD = kx(dD), RU = !1, 0 == (sD = Math.sqrt(+dD)) || sD == 1 / 0 ? (((JD = Dx(dD.d)).length + DD) % 2 == 0 && (JD += "0"), sD = Math.sqrt(JD), DD = vU((DD + 1) / 2) - (DD < 0 || DD % 2), kD = new uD(JD = sD == 1 / 0 ? "5e" + DD : (JD = sD.toExponential()).slice(0, JD.indexOf("e") + 1) + DD)) : kD = new uD(sD.toString()), sD = xD = (FD = uD.precision) + 3;;)
        if (kD = (UD = kD).plus(Jx(dD, UD, xD + 2)).times(.5), Dx(UD.d).slice(0, xD) === (JD = Dx(kD.d)).slice(0, xD)) {
          if (JD = JD.slice(xD - 3, xD + 1), sD == xD && "4999" == JD) {
            if (ux(UD, FD + 1, 0), UD.times(UD).eq(dD)) {
              kD = UD;
              break
            }
          } else if ("9999" != JD) break;
          xD += 4
        } return RU = !0, ux(kD, FD)
    }, wU.times = wU.mul = function(DD) {
      var JD, FD, kD, sD, UD, xD, dD, uD, pD, zD = this,
        jD = zD.constructor,
        tD = zD.d,
        eD = (DD = new jD(DD)).d;
      if (!zD.s || !DD.s) return new jD(0);
      for (DD.s *= zD.s, FD = zD.e + DD.e, (uD = tD.length) < (pD = eD.length) && (UD = tD, tD = eD, eD = UD, xD = uD, uD = pD, pD = xD), UD = [], kD = xD = uD + pD; kD--;) UD.push(0);
      for (kD = pD; --kD >= 0;) {
        for (JD = 0, sD = uD + kD; sD > kD;) dD = UD[sD] + eD[kD] * tD[sD - kD - 1] + JD, UD[sD--] = dD % OU | 0, JD = dD / OU | 0;
        UD[sD] = (UD[sD] + JD) % OU | 0
      }
      for (; !UD[--xD];) UD.pop();
      return JD ? ++FD : UD.shift(), DD.d = UD, DD.e = FD, RU ? ux(DD, jD.precision) : DD
    }, wU.toDecimalPlaces = wU.todp = function(DD, JD) {
      var FD = this,
        kD = FD.constructor;
      return FD = new kD(FD), void 0 === DD ? FD : (AU(DD, 0, aU), void 0 === JD ? JD = kD.rounding : AU(JD, 0, 8), ux(FD, DD + kx(FD) + 1, JD))
    }, wU.toExponential = function(DD, JD) {
      var FD, kD = this,
        sD = kD.constructor;
      return void 0 === DD ? FD = zx(kD, !0) : (AU(DD, 0, aU), void 0 === JD ? JD = sD.rounding : AU(JD, 0, 8), FD = zx(kD = ux(new sD(kD), DD + 1, JD), !0, DD + 1)), FD
    }, wU.toFixed = function(DD, JD) {
      var FD, kD, sD = this,
        UD = sD.constructor;
      return void 0 === DD ? zx(sD) : (AU(DD, 0, aU), void 0 === JD ? JD = UD.rounding : AU(JD, 0, 8), FD = zx((kD = ux(new UD(sD), DD + kx(sD) + 1, JD)).abs(), !1, DD + kx(kD) + 1), sD.isneg() && !sD.isZero() ? "-" + FD : FD)
    }, wU.toInteger = wU.toint = function() {
      var DD = this,
        JD = DD.constructor;
      return ux(new JD(DD), kx(DD) + 1, JD.rounding)
    }, wU.toNumber = function() {
      return +this
    }, wU.toPower = wU.pow = function(DD) {
      var JD, FD, kD, sD, UD, xD, dD = this,
        uD = dD.constructor,
        pD = +(DD = new uD(DD));
      if (!DD.s) return new uD(NU);
      if (!(dD = new uD(dD)).s) {
        if (DD.s < 1) throw Error(HU + "Infinity");
        return dD
      }
      if (dD.eq(NU)) return dD;
      if (kD = uD.precision, DD.eq(NU)) return ux(dD, kD);
      if (xD = (JD = DD.e) >= (FD = DD.d.length - 1), UD = dD.s, xD) {
        if ((FD = pD < 0 ? -pD : pD) <= QU) {
          for (sD = new uD(NU), JD = Math.ceil(kD / 7 + 4), RU = !1; FD % 2 && jx((sD = sD.times(dD)).d, JD), 0 !== (FD = vU(FD / 2));) jx((dD = dD.times(dD)).d, JD);
          return RU = !0, DD.s < 0 ? new uD(NU).div(sD) : ux(sD, kD)
        }
      } else if (UD < 0) throw Error(HU + "NaN");
      return UD = UD < 0 && 1 & DD.d[Math.max(JD, FD)] ? -1 : 1, dD.s = 1, RU = !1, sD = DD.times(xx(dD, kD + 12)), RU = !0, (sD = Fx(sD)).s = UD, sD
    }, wU.toPrecision = function(DD, JD) {
      var FD, kD, sD = this,
        UD = sD.constructor;
      return void 0 === DD ? kD = zx(sD, (FD = kx(sD)) <= UD.toExpNeg || FD >= UD.toExpPos) : (AU(DD, 1, aU), void 0 === JD ? JD = UD.rounding : AU(JD, 0, 8), kD = zx(sD = ux(new UD(sD), DD, JD), DD <= (FD = kx(sD)) || FD <= UD.toExpNeg, DD)), kD
    }, wU.toSignificantDigits = wU.tosd = function(DD, JD) {
      var FD = this.constructor;
      return void 0 === DD ? (DD = FD.precision, JD = FD.rounding) : (AU(DD, 1, aU), void 0 === JD ? JD = FD.rounding : AU(JD, 0, 8)), ux(new FD(this), DD, JD)
    }, wU.toString = wU.valueOf = wU.val = wU.toJSON = wU[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var DD = this,
        JD = kx(DD),
        FD = DD.constructor;
      return zx(DD, JD <= FD.toExpNeg || JD >= FD.toExpPos)
    };
    var Jx = function() {
      function DD(DD, JD) {
        var FD, kD = 0,
          sD = DD.length;
        for (DD = DD.slice(); sD--;) FD = DD[sD] * JD + kD, DD[sD] = FD % OU | 0, kD = FD / OU | 0;
        return kD && DD.unshift(kD), DD
      }

      function JD(DD, JD, FD, kD) {
        var sD, UD;
        if (FD != kD) UD = FD > kD ? 1 : -1;
        else
          for (sD = UD = 0; sD < FD; sD++)
            if (DD[sD] != JD[sD]) {
              UD = DD[sD] > JD[sD] ? 1 : -1;
              break
            } return UD
      }

      function FD(DD, JD, FD) {
        for (var kD = 0; FD--;) DD[FD] -= kD, kD = DD[FD] < JD[FD] ? 1 : 0, DD[FD] = kD * OU + DD[FD] - JD[FD];
        for (; !DD[0] && DD.length > 1;) DD.shift()
      }
      return function(kD, sD, UD, xD) {
        var dD, uD, pD, zD, jD, tD, eD, yD, hD, rD, GD, BD, LD, SD, fD, nD, qD, ID, cD = kD.constructor,
          CD = kD.s == sD.s ? 1 : -1,
          ZD = kD.d,
          VD = sD.d;
        if (!kD.s) return new cD(kD);
        if (!sD.s) throw Error(HU + "Division by zero");
        for (uD = kD.e - sD.e, qD = VD.length, fD = ZD.length, yD = (eD = new cD(CD)).d = [], pD = 0; VD[pD] == (ZD[pD] || 0);) ++pD;
        if (VD[pD] > (ZD[pD] || 0) && --uD, (BD = null == UD ? UD = cD.precision : xD ? UD + (kx(kD) - kx(sD)) + 1 : UD) < 0) return new cD(0);
        if (BD = BD / 7 + 2 | 0, pD = 0, 1 == qD)
          for (zD = 0, VD = VD[0], BD++;
            (pD < fD || zD) && BD--; pD++) LD = zD * OU + (ZD[pD] || 0), yD[pD] = LD / VD | 0, zD = LD % VD | 0;
        else {
          for ((zD = OU / (VD[0] + 1) | 0) > 1 && (VD = DD(VD, zD), ZD = DD(ZD, zD), qD = VD.length, fD = ZD.length), SD = qD, rD = (hD = ZD.slice(0, qD)).length; rD < qD;) hD[rD++] = 0;
          (ID = VD.slice()).unshift(0), nD = VD[0], VD[1] >= OU / 2 && ++nD;
          do {
            zD = 0, (dD = JD(VD, hD, qD, rD)) < 0 ? (GD = hD[0], qD != rD && (GD = GD * OU + (hD[1] || 0)), (zD = GD / nD | 0) > 1 ? (zD >= OU && (zD = OU - 1), 1 == (dD = JD(jD = DD(VD, zD), hD, tD = jD.length, rD = hD.length)) && (zD--, FD(jD, qD < tD ? ID : VD, tD))) : (0 == zD && (dD = zD = 1), jD = VD.slice()), (tD = jD.length) < rD && jD.unshift(0), FD(hD, jD, rD), -1 == dD && (dD = JD(VD, hD, qD, rD = hD.length)) < 1 && (zD++, FD(hD, qD < rD ? ID : VD, rD)), rD = hD.length) : 0 === dD && (zD++, hD = [0]), yD[pD++] = zD, dD && hD[0] ? hD[rD++] = ZD[SD] || 0 : (hD = [ZD[SD]], rD = 1)
          } while ((SD++ < fD || void 0 !== hD[0]) && BD--)
        }
        return yD[0] || yD.shift(), eD.e = uD, ux(eD, xD ? UD + kx(eD) + 1 : UD)
      }
    }();

    function Fx(DD, JD) {
      var FD, kD, sD, UD, xD, dD = 0,
        uD = 0,
        pD = DD.constructor,
        zD = pD.precision;
      if (kx(DD) > 16) throw Error(gU + kx(DD));
      if (!DD.s) return new pD(NU);
      for (null == JD ? (RU = !1, xD = zD) : xD = JD, UD = new pD(.03125); DD.abs().gte(.1);) DD = DD.times(UD), uD += 5;
      for (xD += Math.log(PU(2, uD)) / Math.LN10 * 2 + 5 | 0, FD = kD = sD = new pD(NU), pD.precision = xD;;) {
        if (kD = ux(kD.times(DD), xD), FD = FD.times(++dD), Dx((UD = sD.plus(Jx(kD, FD, xD))).d).slice(0, xD) === Dx(sD.d).slice(0, xD)) {
          for (; uD--;) sD = ux(sD.times(sD), xD);
          return pD.precision = zD, null == JD ? (RU = !0, ux(sD, zD)) : sD
        }
        sD = UD
      }
    }

    function kx(DD) {
      for (var JD = 7 * DD.e, FD = DD.d[0]; FD >= 10; FD /= 10) JD++;
      return JD
    }

    function sx(DD, JD, FD) {
      if (JD > DD.LN10.sd()) throw RU = !0, FD && (DD.precision = FD), Error(HU + "LN10 precision limit exceeded");
      return ux(new DD(DD.LN10), JD)
    }

    function Ux(DD) {
      for (var JD = ""; DD--;) JD += "0";
      return JD
    }

    function xx(DD, JD) {
      var FD, kD, sD, UD, xD, dD, uD, pD, zD, jD = 1,
        tD = DD,
        eD = tD.d,
        yD = tD.constructor,
        hD = yD.precision;
      if (tD.s < 1) throw Error(HU + (tD.s ? "NaN" : "-Infinity"));
      if (tD.eq(NU)) return new yD(0);
      if (null == JD ? (RU = !1, pD = hD) : pD = JD, tD.eq(10)) return null == JD && (RU = !0), sx(yD, pD);
      if (pD += 10, yD.precision = pD, kD = (FD = Dx(eD)).charAt(0), UD = kx(tD), !(Math.abs(UD) < 15e14)) return uD = sx(yD, pD + 2, hD).times(UD + ""), tD = xx(new yD(kD + "." + FD.slice(1)), pD - 10).plus(uD), yD.precision = hD, null == JD ? (RU = !0, ux(tD, hD)) : tD;
      for (; kD < 7 && 1 != kD || 1 == kD && FD.charAt(1) > 3;) kD = (FD = Dx((tD = tD.times(DD)).d)).charAt(0), jD++;
      for (UD = kx(tD), kD > 1 ? (tD = new yD("0." + FD), UD++) : tD = new yD(kD + "." + FD.slice(1)), dD = xD = tD = Jx(tD.minus(NU), tD.plus(NU), pD), zD = ux(tD.times(tD), pD), sD = 3;;) {
        if (xD = ux(xD.times(zD), pD), Dx((uD = dD.plus(Jx(xD, new yD(sD), pD))).d).slice(0, pD) === Dx(dD.d).slice(0, pD)) return dD = dD.times(2), 0 !== UD && (dD = dD.plus(sx(yD, pD + 2, hD).times(UD + ""))), dD = Jx(dD, new yD(jD), pD), yD.precision = hD, null == JD ? (RU = !0, ux(dD, hD)) : dD;
        dD = uD, sD += 2
      }
    }

    function dx(DD, JD) {
      var FD, kD, sD;
      for ((FD = JD.indexOf(".")) > -1 && (JD = JD.replace(".", "")), (kD = JD.search(/e/i)) > 0 ? (FD < 0 && (FD = kD), FD += +JD.slice(kD + 1), JD = JD.substring(0, kD)) : FD < 0 && (FD = JD.length), kD = 0; 48 === JD.charCodeAt(kD);) ++kD;
      for (sD = JD.length; 48 === JD.charCodeAt(sD - 1);) --sD;
      if (JD = JD.slice(kD, sD)) {
        if (sD -= kD, FD = FD - kD - 1, DD.e = vU(FD / 7), DD.d = [], kD = (FD + 1) % 7, FD < 0 && (kD += 7), kD < sD) {
          for (kD && DD.d.push(+JD.slice(0, kD)), sD -= 7; kD < sD;) DD.d.push(+JD.slice(kD, kD += 7));
          kD = 7 - (JD = JD.slice(kD)).length
        } else kD -= sD;
        for (; kD--;) JD += "0";
        if (DD.d.push(+JD), RU && (DD.e > XU || DD.e < -XU)) throw Error(gU + FD)
      } else DD.s = 0, DD.e = 0, DD.d = [0];
      return DD
    }

    function ux(DD, JD, FD) {
      var kD, sD, UD, xD, dD, uD, pD, zD, jD = DD.d;
      for (xD = 1, UD = jD[0]; UD >= 10; UD /= 10) xD++;
      if ((kD = JD - xD) < 0) kD += 7, sD = JD, pD = jD[zD = 0];
      else {
        if ((zD = Math.ceil((kD + 1) / 7)) >= (UD = jD.length)) return DD;
        for (pD = UD = jD[zD], xD = 1; UD >= 10; UD /= 10) xD++;
        sD = (kD %= 7) - 7 + xD
      }
      if (void 0 !== FD && (dD = pD / (UD = PU(10, xD - sD - 1)) % 10 | 0, uD = JD < 0 || void 0 !== jD[zD + 1] || pD % UD, uD = FD < 4 ? (dD || uD) && (0 == FD || FD == (DD.s < 0 ? 3 : 2)) : dD > 5 || 5 == dD && (4 == FD || uD || 6 == FD && (kD > 0 ? sD > 0 ? pD / PU(10, xD - sD) : 0 : jD[zD - 1]) % 10 & 1 || FD == (DD.s < 0 ? 8 : 7))), JD < 1 || !jD[0]) return uD ? (UD = kx(DD), jD.length = 1, JD = JD - UD - 1, jD[0] = PU(10, (7 - JD % 7) % 7), DD.e = vU(-JD / 7) || 0) : (jD.length = 1, jD[0] = DD.e = DD.s = 0), DD;
      if (0 == kD ? (jD.length = zD, UD = 1, zD--) : (jD.length = zD + 1, UD = PU(10, 7 - kD), jD[zD] = sD > 0 ? (pD / PU(10, xD - sD) % PU(10, sD) | 0) * UD : 0), uD)
        for (;;) {
          if (0 == zD) {
            (jD[0] += UD) == OU && (jD[0] = 1, ++DD.e);
            break
          }
          if (jD[zD] += UD, jD[zD] != OU) break;
          jD[zD--] = 0, UD = 1
        }
      for (kD = jD.length; 0 === jD[--kD];) jD.pop();
      if (RU && (DD.e > XU || DD.e < -XU)) throw Error(gU + kx(DD));
      return DD
    }

    function px(DD, JD) {
      var FD, kD, sD, UD, xD, dD, uD, pD, zD, jD, tD = DD.constructor,
        eD = tD.precision;
      if (!DD.s || !JD.s) return JD.s ? JD.s = -JD.s : JD = new tD(DD), RU ? ux(JD, eD) : JD;
      if (uD = DD.d, jD = JD.d, kD = JD.e, pD = DD.e, uD = uD.slice(), xD = pD - kD) {
        for ((zD = xD < 0) ? (FD = uD, xD = -xD, dD = jD.length) : (FD = jD, kD = pD, dD = uD.length), xD > (sD = Math.max(Math.ceil(eD / 7), dD) + 2) && (xD = sD, FD.length = 1), FD.reverse(), sD = xD; sD--;) FD.push(0);
        FD.reverse()
      } else {
        for ((zD = (sD = uD.length) < (dD = jD.length)) && (dD = sD), sD = 0; sD < dD; sD++)
          if (uD[sD] != jD[sD]) {
            zD = uD[sD] < jD[sD];
            break
          } xD = 0
      }
      for (zD && (FD = uD, uD = jD, jD = FD, JD.s = -JD.s), dD = uD.length, sD = jD.length - dD; sD > 0; --sD) uD[dD++] = 0;
      for (sD = jD.length; sD > xD;) {
        if (uD[--sD] < jD[sD]) {
          for (UD = sD; UD && 0 === uD[--UD];) uD[UD] = OU - 1;
          --uD[UD], uD[sD] += OU
        }
        uD[sD] -= jD[sD]
      }
      for (; 0 === uD[--dD];) uD.pop();
      for (; 0 === uD[0]; uD.shift()) --kD;
      return uD[0] ? (JD.d = uD, JD.e = kD, RU ? ux(JD, eD) : JD) : new tD(0)
    }

    function zx(DD, JD, FD) {
      var kD, sD = kx(DD),
        UD = Dx(DD.d),
        xD = UD.length;
      return JD ? (FD && (kD = FD - xD) > 0 ? UD = UD.charAt(0) + "." + UD.slice(1) + Ux(kD) : xD > 1 && (UD = UD.charAt(0) + "." + UD.slice(1)), UD = UD + (sD < 0 ? "e" : "e+") + sD) : sD < 0 ? (UD = "0." + Ux(-sD - 1) + UD, FD && (kD = FD - xD) > 0 && (UD += Ux(kD))) : sD >= xD ? (UD += Ux(sD + 1 - xD), FD && (kD = FD - sD - 1) > 0 && (UD = UD + "." + Ux(kD))) : ((kD = sD + 1) < xD && (UD = UD.slice(0, kD) + "." + UD.slice(kD)), FD && (kD = FD - xD) > 0 && (sD + 1 === xD && (UD += "."), UD += Ux(kD))), DD.s < 0 ? "-" + UD : UD
    }

    function jx(DD, JD) {
      if (DD.length > JD) return DD.length = JD, !0
    }

    function tx(DD) {
      if (!DD || "object" !== typeof DD) throw Error(HU + "Object expected");
      var JD, FD, kD, sD = ["precision", 1, aU, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (JD = 0; JD < sD.length; JD += 3)
        if (void 0 !== (kD = DD[FD = sD[JD]])) {
          if (!(vU(kD) === kD && kD >= sD[JD + 1] && kD <= sD[JD + 2])) throw Error(oU + FD + ": " + kD);
          this[FD] = kD
        } if (void 0 !== (kD = DD[FD = "LN10"])) {
        if (kD != Math.LN10) throw Error(oU + FD + ": " + kD);
        this[FD] = new this(kD)
      }
      return this
    }
    var ex = function DD(JD) {
      var FD, kD, sD;

      function UD(DD) {
        var JD = this;
        if (!(JD instanceof UD)) return new UD(DD);
        if (JD.constructor = UD, DD instanceof UD) return JD.s = DD.s, JD.e = DD.e, void(JD.d = (DD = DD.d) ? DD.slice() : DD);
        if ("number" === typeof DD) {
          if (0 * DD !== 0) throw Error(oU + DD);
          if (DD > 0) JD.s = 1;
          else {
            if (!(DD < 0)) return JD.s = 0, JD.e = 0, void(JD.d = [0]);
            DD = -DD, JD.s = -1
          }
          return DD === ~~DD && DD < 1e7 ? (JD.e = 0, void(JD.d = [DD])) : dx(JD, DD.toString())
        }
        if ("string" !== typeof DD) throw Error(oU + DD);
        if (45 === DD.charCodeAt(0) ? (DD = DD.slice(1), JD.s = -1) : JD.s = 1, !lU.test(DD)) throw Error(oU + DD);
        dx(JD, DD)
      }
      if (UD.prototype = wU, UD.ROUND_UP = 0, UD.ROUND_DOWN = 1, UD.ROUND_CEIL = 2, UD.ROUND_FLOOR = 3, UD.ROUND_HALF_UP = 4, UD.ROUND_HALF_DOWN = 5, UD.ROUND_HALF_EVEN = 6, UD.ROUND_HALF_CEIL = 7, UD.ROUND_HALF_FLOOR = 8, UD.clone = DD, UD.config = UD.set = tx, void 0 === JD && (JD = {}), JD)
        for (sD = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], FD = 0; FD < sD.length;) JD.hasOwnProperty(kD = sD[FD++]) || (JD[kD] = this[kD]);
      return UD.config(JD), UD
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    NU = new ex(1);
    var yx, hx = ex;
    ! function(DD) {
      DD.AED = "aed", DD.AFN = "afn", DD.ALL = "all", DD.AMD = "amd", DD.ANG = "ang", DD.AOA = "aoa", DD.ARS = "ars", DD.AUD = "aud", DD.AWG = "awg", DD.AZN = "azn", DD.BAM = "bam", DD.BBD = "bbd", DD.BDT = "bdt", DD.BGN = "bgn", DD.BHD = "bhd", DD.BIF = "bif", DD.BMD = "bmd", DD.BND = "bnd", DD.BOB = "bob", DD.BOV = "bov", DD.BRL = "brl", DD.BSD = "bsd", DD.BTN = "btn", DD.BWP = "bwp", DD.BYN = "byn", DD.BYR = "byr", DD.BZD = "bzd", DD.CAD = "cad", DD.CDF = "cdf", DD.CHE = "che", DD.CHF = "chf", DD.CHW = "chw", DD.CLF = "clf", DD.CLP = "clp", DD.CNY = "cny", DD.COP = "cop", DD.COU = "cou", DD.CRC = "crc", DD.CUC = "cuc", DD.CUP = "cup", DD.CVE = "cve", DD.CZK = "czk", DD.DJF = "djf", DD.DKK = "dkk", DD.DOP = "dop", DD.DZD = "dzd", DD.EGP = "egp", DD.ERN = "ern", DD.ETB = "etb", DD.EUR = "eur", DD.FJD = "fjd", DD.FKP = "fkp", DD.GBP = "gbp", DD.GEL = "gel", DD.GHS = "ghs", DD.GIP = "gip", DD.GMD = "gmd", DD.GNF = "gnf", DD.GTQ = "gtq", DD.GYD = "gyd", DD.HKD = "hkd", DD.HNL = "hnl", DD.HRK = "hrk", DD.HTG = "htg", DD.HUF = "huf", DD.IDR = "idr", DD.ILS = "ils", DD.INR = "inr", DD.IQD = "iqd", DD.IRR = "irr", DD.ISK = "isk", DD.JMD = "jmd", DD.JOD = "jod", DD.JPY = "jpy", DD.KES = "kes", DD.KGS = "kgs", DD.KHR = "khr", DD.KMF = "kmf", DD.KPW = "kpw", DD.KRW = "krw", DD.KWD = "kwd", DD.KYD = "kyd", DD.KZT = "kzt", DD.LAK = "lak", DD.LBP = "lbp", DD.LKR = "lkr", DD.LRD = "lrd", DD.LSL = "lsl", DD.LTL = "ltl", DD.LVL = "lvl", DD.LYD = "lyd", DD.MAD = "mad", DD.MDL = "mdl", DD.MGA = "mga", DD.MKD = "mkd", DD.MMK = "mmk", DD.MNT = "mnt", DD.MOP = "mop", DD.MRO = "mro", DD.MUR = "mur", DD.MVR = "mvr", DD.MWK = "mwk", DD.MXN = "mxn", DD.MXV = "mxv", DD.MYR = "myr", DD.MZN = "mzn", DD.NAD = "nad", DD.NGN = "ngn", DD.NIO = "nio", DD.NOK = "nok", DD.NPR = "npr", DD.NZD = "nzd", DD.OMR = "omr", DD.PAB = "pab", DD.PEN = "pen", DD.PGK = "pgk", DD.PHP = "php", DD.PKR = "pkr", DD.PLN = "pln", DD.PYG = "pyg", DD.QAR = "qar", DD.RON = "ron", DD.RSD = "rsd", DD.RUB = "rub", DD.RWF = "rwf", DD.SAR = "sar", DD.SBD = "sbd", DD.SCR = "scr", DD.SDG = "sdg", DD.SEK = "sek", DD.SGD = "sgd", DD.SHP = "shp", DD.SLL = "sll", DD.SOS = "sos", DD.SRD = "srd", DD.SSP = "ssp", DD.STD = "std", DD.SVC = "svc", DD.SYP = "syp", DD.SZL = "szl", DD.THB = "thb", DD.TJS = "tjs", DD.TMT = "tmt", DD.TND = "tnd", DD.TOP = "top", DD.TRY = "try", DD.TTD = "ttd", DD.TWD = "twd", DD.TZS = "tzs", DD.UAH = "uah", DD.UGX = "ugx", DD.USD = "usd", DD.USN = "usn", DD.USS = "uss", DD.UYI = "uyi", DD.UYU = "uyu", DD.UZS = "uzs", DD.VEF = "vef", DD.VND = "vnd", DD.VUV = "vuv", DD.WST = "wst", DD.XAF = "xaf", DD.XAG = "xag", DD.XAU = "xau", DD.XBA = "xba", DD.XBB = "xbb", DD.XBC = "xbc", DD.XBD = "xbd", DD.XCD = "xcd", DD.XDR = "xdr", DD.XFU = "xfu", DD.XOF = "xof", DD.XPD = "xpd", DD.XPF = "xpf", DD.XPT = "xpt", DD.XSU = "xsu", DD.XTS = "xts", DD.XUA = "xua", DD.YER = "yer", DD.ZAR = "zar", DD.ZMW = "zmw", DD.ZWL = "zwl"
    }(yx || (yx = {}));
    const rx = {
      [yx.AED]: 2,
      [yx.AFN]: 2,
      [yx.ALL]: 2,
      [yx.AMD]: 2,
      [yx.ANG]: 2,
      [yx.AOA]: 2,
      [yx.ARS]: 2,
      [yx.AUD]: 2,
      [yx.AWG]: 2,
      [yx.AZN]: 2,
      [yx.BAM]: 2,
      [yx.BBD]: 2,
      [yx.BDT]: 2,
      [yx.BGN]: 2,
      [yx.BHD]: 3,
      [yx.BIF]: 0,
      [yx.BMD]: 2,
      [yx.BND]: 2,
      [yx.BOB]: 2,
      [yx.BOV]: 2,
      [yx.BRL]: 2,
      [yx.BSD]: 2,
      [yx.BTN]: 2,
      [yx.BWP]: 2,
      [yx.BYR]: 0,
      [yx.BYN]: 2,
      [yx.BZD]: 2,
      [yx.CAD]: 2,
      [yx.CDF]: 2,
      [yx.CHE]: 2,
      [yx.CHF]: 2,
      [yx.CHW]: 2,
      [yx.CLF]: 0,
      [yx.CLP]: 0,
      [yx.CNY]: 2,
      [yx.COP]: 2,
      [yx.COU]: 2,
      [yx.CRC]: 2,
      [yx.CUC]: 2,
      [yx.CUP]: 2,
      [yx.CVE]: 2,
      [yx.CZK]: 2,
      [yx.DJF]: 0,
      [yx.DKK]: 2,
      [yx.DOP]: 2,
      [yx.DZD]: 2,
      [yx.EGP]: 2,
      [yx.ERN]: 2,
      [yx.ETB]: 2,
      [yx.EUR]: 2,
      [yx.FJD]: 2,
      [yx.FKP]: 2,
      [yx.GBP]: 2,
      [yx.GEL]: 2,
      [yx.GHS]: 2,
      [yx.GIP]: 2,
      [yx.GMD]: 2,
      [yx.GNF]: 0,
      [yx.GTQ]: 2,
      [yx.GYD]: 2,
      [yx.HKD]: 2,
      [yx.HNL]: 2,
      [yx.HRK]: 2,
      [yx.HTG]: 2,
      [yx.HUF]: 2,
      [yx.IDR]: 2,
      [yx.ILS]: 2,
      [yx.INR]: 2,
      [yx.IQD]: 3,
      [yx.IRR]: 2,
      [yx.ISK]: 0,
      [yx.JMD]: 2,
      [yx.JOD]: 3,
      [yx.JPY]: 0,
      [yx.KES]: 2,
      [yx.KGS]: 2,
      [yx.KHR]: 2,
      [yx.KMF]: 0,
      [yx.KPW]: 2,
      [yx.KRW]: 0,
      [yx.KWD]: 3,
      [yx.KYD]: 2,
      [yx.KZT]: 2,
      [yx.LAK]: 2,
      [yx.LBP]: 2,
      [yx.LKR]: 2,
      [yx.LRD]: 2,
      [yx.LSL]: 2,
      [yx.LTL]: 2,
      [yx.LVL]: 2,
      [yx.LYD]: 3,
      [yx.MAD]: 2,
      [yx.MDL]: 2,
      [yx.MGA]: 2,
      [yx.MKD]: 2,
      [yx.MMK]: 2,
      [yx.MNT]: 2,
      [yx.MOP]: 2,
      [yx.MRO]: 2,
      [yx.MUR]: 2,
      [yx.MVR]: 2,
      [yx.MWK]: 2,
      [yx.MXN]: 2,
      [yx.MXV]: 2,
      [yx.MYR]: 2,
      [yx.MZN]: 2,
      [yx.NAD]: 2,
      [yx.NGN]: 2,
      [yx.NIO]: 2,
      [yx.NOK]: 2,
      [yx.NPR]: 2,
      [yx.NZD]: 2,
      [yx.OMR]: 3,
      [yx.PAB]: 2,
      [yx.PEN]: 2,
      [yx.PGK]: 2,
      [yx.PHP]: 2,
      [yx.PKR]: 2,
      [yx.PLN]: 2,
      [yx.PYG]: 0,
      [yx.QAR]: 2,
      [yx.RON]: 2,
      [yx.RSD]: 2,
      [yx.RUB]: 2,
      [yx.RWF]: 0,
      [yx.SAR]: 2,
      [yx.SBD]: 2,
      [yx.SCR]: 2,
      [yx.SDG]: 2,
      [yx.SEK]: 2,
      [yx.SGD]: 2,
      [yx.SHP]: 2,
      [yx.SLL]: 2,
      [yx.SOS]: 2,
      [yx.SRD]: 2,
      [yx.SSP]: 2,
      [yx.STD]: 2,
      [yx.SVC]: 2,
      [yx.SYP]: 2,
      [yx.SZL]: 2,
      [yx.THB]: 2,
      [yx.TJS]: 2,
      [yx.TMT]: 2,
      [yx.TND]: 3,
      [yx.TOP]: 2,
      [yx.TRY]: 2,
      [yx.TTD]: 2,
      [yx.TWD]: 2,
      [yx.TZS]: 2,
      [yx.UAH]: 2,
      [yx.UGX]: 0,
      [yx.USD]: 2,
      [yx.USN]: 2,
      [yx.USS]: 2,
      [yx.UYI]: 0,
      [yx.UYU]: 2,
      [yx.UZS]: 2,
      [yx.VEF]: 2,
      [yx.VND]: 0,
      [yx.VUV]: 0,
      [yx.WST]: 2,
      [yx.XAF]: 0,
      [yx.XAG]: 0,
      [yx.XAU]: 0,
      [yx.XBA]: 0,
      [yx.XBB]: 0,
      [yx.XBC]: 0,
      [yx.XBD]: 0,
      [yx.XCD]: 2,
      [yx.XDR]: 0,
      [yx.XFU]: 0,
      [yx.XOF]: 0,
      [yx.XPD]: 0,
      [yx.XPF]: 0,
      [yx.XPT]: 0,
      [yx.XSU]: 0,
      [yx.XTS]: 0,
      [yx.XUA]: 0,
      [yx.YER]: 2,
      [yx.ZAR]: 2,
      [yx.ZMW]: 2,
      [yx.ZWL]: 2
    };
    var Gx, Bx = {
        formatPrice: function(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "en-US";
          const {
            amount: FD,
            currency: kD
          } = DD;
          return Intl.NumberFormat(JD, {
            style: "currency",
            currency: kD
          }).format(function(DD, JD) {
            const FD = rx[JD];
            if (null == FD) return console.warn(`Unexpected currency ${JD}`), DD;
            return new hx(DD).dividedBy(10 ** FD).toNumber()
          }(FD, kD))
        }
      },
      Lx = {
        exports: {}
      };
    Gx || (Gx = 1, function(DD, JD) {
      var FD = "__lodash_hash_undefined__",
        kD = 9007199254740991,
        UD = "[object Arguments]",
        xD = "[object Array]",
        dD = "[object Boolean]",
        uD = "[object Date]",
        pD = "[object Error]",
        zD = "[object Function]",
        jD = "[object Map]",
        tD = "[object Number]",
        eD = "[object Object]",
        yD = "[object Promise]",
        hD = "[object RegExp]",
        rD = "[object Set]",
        GD = "[object String]",
        BD = "[object Symbol]",
        LD = "[object WeakMap]",
        SD = "[object ArrayBuffer]",
        fD = "[object DataView]",
        nD = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        qD = /^\w*$/,
        ID = /^\./,
        cD = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        CD = /\\(\\)?/g,
        ZD = /^\[object .+?Constructor\]$/,
        VD = /^(?:0|[1-9]\d*)$/,
        bD = {};
      bD["[object Float32Array]"] = bD["[object Float64Array]"] = bD["[object Int8Array]"] = bD["[object Int16Array]"] = bD["[object Int32Array]"] = bD["[object Uint8Array]"] = bD["[object Uint8ClampedArray]"] = bD["[object Uint16Array]"] = bD["[object Uint32Array]"] = !0, bD[UD] = bD[xD] = bD[SD] = bD[dD] = bD[fD] = bD[uD] = bD[pD] = bD[zD] = bD[jD] = bD[tD] = bD[eD] = bD[hD] = bD[rD] = bD[GD] = bD[LD] = !1;
      var TD = "object" == typeof sD && sD && sD.Object === Object && sD,
        iD = "object" == typeof self && self && self.Object === Object && self,
        mD = TD || iD || Function("return this")(),
        KD = JD && !JD.nodeType && JD,
        ED = KD && DD && !DD.nodeType && DD,
        YD = ED && ED.exports === KD && TD.process,
        MD = function() {
          try {
            return YD && YD.binding("util")
          } catch (DD) {}
        }(),
        ND = MD && MD.isTypedArray;

      function aD(DD, JD) {
        for (var FD = -1, kD = DD ? DD.length : 0; ++FD < kD && !1 !== JD(DD[FD], FD, DD););
        return DD
      }

      function RD(DD, JD) {
        for (var FD = -1, kD = DD ? DD.length : 0; ++FD < kD;)
          if (JD(DD[FD], FD, DD)) return !0;
        return !1
      }

      function HD(DD) {
        var JD = !1;
        if (null != DD && "function" != typeof DD.toString) try {
          JD = !!(DD + "")
        } catch (FD) {}
        return JD
      }

      function oD(DD) {
        var JD = -1,
          FD = Array(DD.size);
        return DD.forEach((function(DD, kD) {
          FD[++JD] = [kD, DD]
        })), FD
      }

      function gD(DD, JD) {
        return function(FD) {
          return DD(JD(FD))
        }
      }

      function vD(DD) {
        var JD = -1,
          FD = Array(DD.size);
        return DD.forEach((function(DD) {
          FD[++JD] = DD
        })), FD
      }
      var PD = Array.prototype,
        lD = Function.prototype,
        OD = Object.prototype,
        QD = mD["__core-js_shared__"],
        XD = function() {
          var DD = /[^.]+$/.exec(QD && QD.keys && QD.keys.IE_PROTO || "");
          return DD ? "Symbol(src)_1." + DD : ""
        }(),
        wD = lD.toString,
        WD = OD.hasOwnProperty,
        AD = OD.toString,
        DJ = RegExp("^" + wD.call(WD).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        JJ = mD.Symbol,
        FJ = mD.Uint8Array,
        kJ = gD(Object.getPrototypeOf, Object),
        sJ = Object.create,
        UJ = OD.propertyIsEnumerable,
        xJ = PD.splice,
        dJ = gD(Object.keys, Object),
        uJ = HJ(mD, "DataView"),
        pJ = HJ(mD, "Map"),
        zJ = HJ(mD, "Promise"),
        jJ = HJ(mD, "Set"),
        tJ = HJ(mD, "WeakMap"),
        eJ = HJ(Object, "create"),
        yJ = XJ(uJ),
        hJ = XJ(pJ),
        rJ = XJ(zJ),
        GJ = XJ(jJ),
        BJ = XJ(tJ),
        LJ = JJ ? JJ.prototype : void 0,
        SJ = LJ ? LJ.valueOf : void 0,
        fJ = LJ ? LJ.toString : void 0;

      function nJ(DD) {
        var JD = -1,
          FD = DD ? DD.length : 0;
        for (this.clear(); ++JD < FD;) {
          var kD = DD[JD];
          this.set(kD[0], kD[1])
        }
      }

      function qJ(DD) {
        var JD = -1,
          FD = DD ? DD.length : 0;
        for (this.clear(); ++JD < FD;) {
          var kD = DD[JD];
          this.set(kD[0], kD[1])
        }
      }

      function IJ(DD) {
        var JD = -1,
          FD = DD ? DD.length : 0;
        for (this.clear(); ++JD < FD;) {
          var kD = DD[JD];
          this.set(kD[0], kD[1])
        }
      }

      function cJ(DD) {
        var JD = -1,
          FD = DD ? DD.length : 0;
        for (this.__data__ = new IJ; ++JD < FD;) this.add(DD[JD])
      }

      function CJ(DD) {
        this.__data__ = new qJ(DD)
      }

      function ZJ(DD, JD) {
        var FD = DF(DD) || AJ(DD) ? function(DD, JD) {
            for (var FD = -1, kD = Array(DD); ++FD < DD;) kD[FD] = JD(FD);
            return kD
          }(DD.length, String) : [],
          kD = FD.length,
          sD = !!kD;
        for (var UD in DD) !WD.call(DD, UD) || sD && ("length" == UD || gJ(UD, kD)) || FD.push(UD);
        return FD
      }

      function VJ(DD, JD) {
        for (var FD = DD.length; FD--;)
          if (WJ(DD[FD][0], JD)) return FD;
        return -1
      }
      nJ.prototype.clear = function() {
        this.__data__ = eJ ? eJ(null) : {}
      }, nJ.prototype.delete = function(DD) {
        return this.has(DD) && delete this.__data__[DD]
      }, nJ.prototype.get = function(DD) {
        var JD = this.__data__;
        if (eJ) {
          var kD = JD[DD];
          return kD === FD ? void 0 : kD
        }
        return WD.call(JD, DD) ? JD[DD] : void 0
      }, nJ.prototype.has = function(DD) {
        var JD = this.__data__;
        return eJ ? void 0 !== JD[DD] : WD.call(JD, DD)
      }, nJ.prototype.set = function(DD, JD) {
        return this.__data__[DD] = eJ && void 0 === JD ? FD : JD, this
      }, qJ.prototype.clear = function() {
        this.__data__ = []
      }, qJ.prototype.delete = function(DD) {
        var JD = this.__data__,
          FD = VJ(JD, DD);
        return !(FD < 0) && (FD == JD.length - 1 ? JD.pop() : xJ.call(JD, FD, 1), !0)
      }, qJ.prototype.get = function(DD) {
        var JD = this.__data__,
          FD = VJ(JD, DD);
        return FD < 0 ? void 0 : JD[FD][1]
      }, qJ.prototype.has = function(DD) {
        return VJ(this.__data__, DD) > -1
      }, qJ.prototype.set = function(DD, JD) {
        var FD = this.__data__,
          kD = VJ(FD, DD);
        return kD < 0 ? FD.push([DD, JD]) : FD[kD][1] = JD, this
      }, IJ.prototype.clear = function() {
        this.__data__ = {
          hash: new nJ,
          map: new(pJ || qJ),
          string: new nJ
        }
      }, IJ.prototype.delete = function(DD) {
        return RJ(this, DD).delete(DD)
      }, IJ.prototype.get = function(DD) {
        return RJ(this, DD).get(DD)
      }, IJ.prototype.has = function(DD) {
        return RJ(this, DD).has(DD)
      }, IJ.prototype.set = function(DD, JD) {
        return RJ(this, DD).set(DD, JD), this
      }, cJ.prototype.add = cJ.prototype.push = function(DD) {
        return this.__data__.set(DD, FD), this
      }, cJ.prototype.has = function(DD) {
        return this.__data__.has(DD)
      }, CJ.prototype.clear = function() {
        this.__data__ = new qJ
      }, CJ.prototype.delete = function(DD) {
        return this.__data__.delete(DD)
      }, CJ.prototype.get = function(DD) {
        return this.__data__.get(DD)
      }, CJ.prototype.has = function(DD) {
        return this.__data__.has(DD)
      }, CJ.prototype.set = function(DD, JD) {
        var FD = this.__data__;
        if (FD instanceof qJ) {
          var kD = FD.__data__;
          if (!pJ || kD.length < 199) return kD.push([DD, JD]), this;
          FD = this.__data__ = new IJ(kD)
        }
        return FD.set(DD, JD), this
      };
      var bJ = function(DD, JD, FD) {
        for (var kD = -1, sD = Object(DD), UD = FD(DD), xD = UD.length; xD--;) {
          var dD = UD[++kD];
          if (!1 === JD(sD[dD], dD, sD)) break
        }
        return DD
      };

      function TJ(DD, JD) {
        return DD && bJ(DD, JD, pF)
      }

      function iJ(DD, JD) {
        for (var FD = 0, kD = (JD = vJ(JD, DD) ? [JD] : NJ(JD)).length; null != DD && FD < kD;) DD = DD[QJ(JD[FD++])];
        return FD && FD == kD ? DD : void 0
      }

      function mJ(DD, JD) {
        return null != DD && JD in Object(DD)
      }

      function KJ(DD, JD, FD, kD, sD) {
        return DD === JD || (null == DD || null == JD || !sF(DD) && !UF(JD) ? DD !== DD && JD !== JD : function(DD, JD, FD, kD, sD, zD) {
          var yD = DF(DD),
            LD = DF(JD),
            nD = xD,
            qD = xD;
          yD || (nD = (nD = oJ(DD)) == UD ? eD : nD), LD || (qD = (qD = oJ(JD)) == UD ? eD : qD);
          var ID = nD == eD && !HD(DD),
            cD = qD == eD && !HD(JD),
            CD = nD == qD;
          if (CD && !ID) return zD || (zD = new CJ), yD || uF(DD) ? aJ(DD, JD, FD, kD, sD, zD) : function(DD, JD, FD, kD, sD, UD, xD) {
            switch (FD) {
              case fD:
                if (DD.byteLength != JD.byteLength || DD.byteOffset != JD.byteOffset) return !1;
                DD = DD.buffer, JD = JD.buffer;
              case SD:
                return !(DD.byteLength != JD.byteLength || !kD(new FJ(DD), new FJ(JD)));
              case dD:
              case uD:
              case tD:
                return WJ(+DD, +JD);
              case pD:
                return DD.name == JD.name && DD.message == JD.message;
              case hD:
              case GD:
                return DD == JD + "";
              case jD:
                var zD = oD;
              case rD:
                var eD = 2 & UD;
                if (zD || (zD = vD), DD.size != JD.size && !eD) return !1;
                var yD = xD.get(DD);
                if (yD) return yD == JD;
                UD |= 1, xD.set(DD, JD);
                var LD = aJ(zD(DD), zD(JD), kD, sD, UD, xD);
                return xD.delete(DD), LD;
              case BD:
                if (SJ) return SJ.call(DD) == SJ.call(JD)
            }
            return !1
          }(DD, JD, nD, FD, kD, sD, zD);
          if (!(2 & sD)) {
            var ZD = ID && WD.call(DD, "__wrapped__"),
              VD = cD && WD.call(JD, "__wrapped__");
            if (ZD || VD) {
              var bD = ZD ? DD.value() : DD,
                TD = VD ? JD.value() : JD;
              return zD || (zD = new CJ), FD(bD, TD, kD, sD, zD)
            }
          }
          return !!CD && (zD || (zD = new CJ), function(DD, JD, FD, kD, sD, UD) {
            var xD = 2 & sD,
              dD = pF(DD),
              uD = dD.length,
              pD = pF(JD),
              zD = pD.length;
            if (uD != zD && !xD) return !1;
            for (var jD = uD; jD--;) {
              var tD = dD[jD];
              if (!(xD ? tD in JD : WD.call(JD, tD))) return !1
            }
            var eD = UD.get(DD);
            if (eD && UD.get(JD)) return eD == JD;
            var yD = !0;
            UD.set(DD, JD), UD.set(JD, DD);
            for (var hD = xD; ++jD < uD;) {
              var rD = DD[tD = dD[jD]],
                GD = JD[tD];
              if (kD) var BD = xD ? kD(GD, rD, tD, JD, DD, UD) : kD(rD, GD, tD, DD, JD, UD);
              if (!(void 0 === BD ? rD === GD || FD(rD, GD, kD, sD, UD) : BD)) {
                yD = !1;
                break
              }
              hD || (hD = "constructor" == tD)
            }
            if (yD && !hD) {
              var LD = DD.constructor,
                SD = JD.constructor;
              LD == SD || !("constructor" in DD) || !("constructor" in JD) || "function" == typeof LD && LD instanceof LD && "function" == typeof SD && SD instanceof SD || (yD = !1)
            }
            return UD.delete(DD), UD.delete(JD), yD
          }(DD, JD, FD, kD, sD, zD))
        }(DD, JD, KJ, FD, kD, sD))
      }

      function EJ(DD) {
        return !(!sF(DD) || (JD = DD, XD && XD in JD)) && (FF(DD) || HD(DD) ? DJ : ZD).test(XJ(DD));
        var JD
      }

      function YJ(DD) {
        return "function" == typeof DD ? DD : null == DD ? zF : "object" == typeof DD ? DF(DD) ? (JD = DD[0], FD = DD[1], vJ(JD) && PJ(FD) ? lJ(QJ(JD), FD) : function(DD) {
          var kD = function(DD, JD, FD) {
            var kD = null == DD ? void 0 : iJ(DD, JD);
            return void 0 === kD ? FD : kD
          }(DD, JD);
          return void 0 === kD && kD === FD ? function(DD, JD) {
            return null != DD && function(DD, JD, FD) {
              JD = vJ(JD, DD) ? [JD] : NJ(JD);
              for (var kD, sD = -1, UD = JD.length; ++sD < UD;) {
                var xD = QJ(JD[sD]);
                if (!(kD = null != DD && FD(DD, xD))) break;
                DD = DD[xD]
              }
              return kD || !!(UD = DD ? DD.length : 0) && kF(UD) && gJ(xD, UD) && (DF(DD) || AJ(DD))
            }(DD, JD, mJ)
          }(DD, JD) : KJ(FD, kD, void 0, 3)
        }) : function(DD) {
          var JD = function(DD) {
            for (var JD = pF(DD), FD = JD.length; FD--;) {
              var kD = JD[FD],
                sD = DD[kD];
              JD[FD] = [kD, sD, PJ(sD)]
            }
            return JD
          }(DD);
          return 1 == JD.length && JD[0][2] ? lJ(JD[0][0], JD[0][1]) : function(FD) {
            return FD === DD || function(DD, JD, FD, kD) {
              var sD = FD.length,
                UD = sD;
              if (null == DD) return !UD;
              for (DD = Object(DD); sD--;) {
                var xD = FD[sD];
                if (xD[2] ? xD[1] !== DD[xD[0]] : !(xD[0] in DD)) return !1
              }
              for (; ++sD < UD;) {
                var dD = (xD = FD[sD])[0],
                  uD = DD[dD],
                  pD = xD[1];
                if (xD[2]) {
                  if (void 0 === uD && !(dD in DD)) return !1
                } else if (!KJ(pD, uD, kD, 3, new CJ)) return !1
              }
              return !0
            }(FD, 0, JD)
          }
        }(DD) : function(DD) {
          return vJ(DD) ? (JD = QJ(DD), function(DD) {
            return null == DD ? void 0 : DD[JD]
          }) : function(DD) {
            return function(JD) {
              return iJ(JD, DD)
            }
          }(DD);
          var JD
        }(DD);
        var JD, FD
      }

      function MJ(DD) {
        if (! function(DD) {
            var JD = DD && DD.constructor,
              FD = "function" == typeof JD && JD.prototype || OD;
            return DD === FD
          }(DD)) return dJ(DD);
        var JD = [];
        for (var FD in Object(DD)) WD.call(DD, FD) && "constructor" != FD && JD.push(FD);
        return JD
      }

      function NJ(DD) {
        return DF(DD) ? DD : OJ(DD)
      }

      function aJ(DD, JD, FD, kD, sD, UD) {
        var xD = 2 & sD,
          dD = DD.length,
          uD = JD.length;
        if (dD != uD && !(xD && uD > dD)) return !1;
        var pD = UD.get(DD);
        if (pD && UD.get(JD)) return pD == JD;
        var zD = -1,
          jD = !0,
          tD = 1 & sD ? new cJ : void 0;
        for (UD.set(DD, JD), UD.set(JD, DD); ++zD < dD;) {
          var eD = DD[zD],
            yD = JD[zD];
          if (kD) var hD = xD ? kD(yD, eD, zD, JD, DD, UD) : kD(eD, yD, zD, DD, JD, UD);
          if (void 0 !== hD) {
            if (hD) continue;
            jD = !1;
            break
          }
          if (tD) {
            if (!RD(JD, (function(DD, JD) {
                if (!tD.has(JD) && (eD === DD || FD(eD, DD, kD, sD, UD))) return tD.add(JD)
              }))) {
              jD = !1;
              break
            }
          } else if (eD !== yD && !FD(eD, yD, kD, sD, UD)) {
            jD = !1;
            break
          }
        }
        return UD.delete(DD), UD.delete(JD), jD
      }

      function RJ(DD, JD) {
        var FD = DD.__data__;
        return function(DD) {
          var JD = typeof DD;
          return "string" == JD || "number" == JD || "symbol" == JD || "boolean" == JD ? "__proto__" !== DD : null === DD
        }(JD) ? FD["string" == typeof JD ? "string" : "hash"] : FD.map
      }

      function HJ(DD, JD) {
        var FD = function(DD, JD) {
          return null == DD ? void 0 : DD[JD]
        }(DD, JD);
        return EJ(FD) ? FD : void 0
      }
      var oJ = function(DD) {
        return AD.call(DD)
      };

      function gJ(DD, JD) {
        return !!(JD = null == JD ? kD : JD) && ("number" == typeof DD || VD.test(DD)) && DD > -1 && DD % 1 == 0 && DD < JD
      }

      function vJ(DD, JD) {
        if (DF(DD)) return !1;
        var FD = typeof DD;
        return !("number" != FD && "symbol" != FD && "boolean" != FD && null != DD && !xF(DD)) || qD.test(DD) || !nD.test(DD) || null != JD && DD in Object(JD)
      }

      function PJ(DD) {
        return DD === DD && !sF(DD)
      }

      function lJ(DD, JD) {
        return function(FD) {
          return null != FD && FD[DD] === JD && (void 0 !== JD || DD in Object(FD))
        }
      }(uJ && oJ(new uJ(new ArrayBuffer(1))) != fD || pJ && oJ(new pJ) != jD || zJ && oJ(zJ.resolve()) != yD || jJ && oJ(new jJ) != rD || tJ && oJ(new tJ) != LD) && (oJ = function(DD) {
        var JD = AD.call(DD),
          FD = JD == eD ? DD.constructor : void 0,
          kD = FD ? XJ(FD) : void 0;
        if (kD) switch (kD) {
          case yJ:
            return fD;
          case hJ:
            return jD;
          case rJ:
            return yD;
          case GJ:
            return rD;
          case BJ:
            return LD
        }
        return JD
      });
      var OJ = wJ((function(DD) {
        var JD;
        DD = null == (JD = DD) ? "" : function(DD) {
          if ("string" == typeof DD) return DD;
          if (xF(DD)) return fJ ? fJ.call(DD) : "";
          var JD = DD + "";
          return "0" == JD && 1 / DD == -1 / 0 ? "-0" : JD
        }(JD);
        var FD = [];
        return ID.test(DD) && FD.push(""), DD.replace(cD, (function(DD, JD, kD, sD) {
          FD.push(kD ? sD.replace(CD, "$1") : JD || DD)
        })), FD
      }));

      function QJ(DD) {
        if ("string" == typeof DD || xF(DD)) return DD;
        var JD = DD + "";
        return "0" == JD && 1 / DD == -1 / 0 ? "-0" : JD
      }

      function XJ(DD) {
        if (null != DD) {
          try {
            return wD.call(DD)
          } catch (JD) {}
          try {
            return DD + ""
          } catch (JD) {}
        }
        return ""
      }

      function wJ(DD, JD) {
        if ("function" != typeof DD || JD && "function" != typeof JD) throw new TypeError("Expected a function");
        var FD = function() {
          var kD = arguments,
            sD = JD ? JD.apply(this, kD) : kD[0],
            UD = FD.cache;
          if (UD.has(sD)) return UD.get(sD);
          var xD = DD.apply(this, kD);
          return FD.cache = UD.set(sD, xD), xD
        };
        return FD.cache = new(wJ.Cache || IJ), FD
      }

      function WJ(DD, JD) {
        return DD === JD || DD !== DD && JD !== JD
      }

      function AJ(DD) {
        return function(DD) {
          return UF(DD) && JF(DD)
        }(DD) && WD.call(DD, "callee") && (!UJ.call(DD, "callee") || AD.call(DD) == UD)
      }
      wJ.Cache = IJ;
      var DF = Array.isArray;

      function JF(DD) {
        return null != DD && kF(DD.length) && !FF(DD)
      }

      function FF(DD) {
        var JD = sF(DD) ? AD.call(DD) : "";
        return JD == zD || "[object GeneratorFunction]" == JD
      }

      function kF(DD) {
        return "number" == typeof DD && DD > -1 && DD % 1 == 0 && DD <= kD
      }

      function sF(DD) {
        var JD = typeof DD;
        return !!DD && ("object" == JD || "function" == JD)
      }

      function UF(DD) {
        return !!DD && "object" == typeof DD
      }

      function xF(DD) {
        return "symbol" == typeof DD || UF(DD) && AD.call(DD) == BD
      }
      var dF, uF = ND ? (dF = ND, function(DD) {
        return dF(DD)
      }) : function(DD) {
        return UF(DD) && kF(DD.length) && !!bD[AD.call(DD)]
      };

      function pF(DD) {
        return JF(DD) ? ZJ(DD) : MJ(DD)
      }

      function zF(DD) {
        return DD
      }
      DD.exports = function(DD, JD, FD) {
        var kD, sD = DF(DD) || uF(DD);
        if (JD = YJ(JD), null == FD)
          if (sD || sF(DD)) {
            var UD = DD.constructor;
            FD = sD ? DF(DD) ? new UD : [] : FF(UD) && sF(kD = kJ(DD)) ? sJ(kD) : {}
          } else FD = {};
        return (sD ? aD : TJ)(DD, (function(DD, kD, sD) {
          return JD(FD, DD, kD, sD)
        })), FD
      }
    }(Lx, Lx.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      h: Sx
    } = kD
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);