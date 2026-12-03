export const id = 167;
export const ids = [167];
export const modules = {
  8374: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gg,
      g: () => QF
    });
    var tU = {};
    FU.r(tU), FU.d(tU, {
      e: () => tt,
      g: () => nt,
      f: () => pt,
      j: () => mF,
      n: () => HF,
      o: () => zt,
      s: () => VF,
      v: () => Zt,
      z: () => Gt,
      A: () => St,
      C: () => wF,
      F: () => ht,
      H: () => ct,
      J: () => Jt,
      P: () => YF,
      N: () => ut,
      T: () => yt,
      U: () => Et
    });
    var aU = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function gU(UU) {
      return UU && UU.__esModule && Object.prototype.hasOwnProperty.call(UU, "default") ? UU.default : UU
    }
    var pU = {
      exports: {}
    };
    ! function(UU) {
      var uU = Object.prototype.hasOwnProperty,
        FU = "~";

      function tU() {}

      function aU(UU, uU, FU) {
        this.eo = UU, this.context = uU, this.once = FU || !1
      }

      function gU(UU, uU, tU, gU, pU) {
        if ("function" !== typeof tU) throw new TypeError("The listener must be a function");
        var nU = new aU(tU, gU || UU, pU),
          NU = FU ? FU + uU : uU;
        return UU._events[NU] ? UU._events[NU].eo ? UU._events[NU] = [UU._events[NU], nU] : UU._events[NU].push(nU) : (UU._events[NU] = nU, UU._eventsCount++), UU
      }

      function pU(UU, uU) {
        0 === --UU._eventsCount ? UU._events = new tU : delete UU._events[uU]
      }

      function nU() {
        this._events = new tU, this._eventsCount = 0
      }
      Object.create && (tU.prototype = Object.create(null), (new tU).__proto__ || (FU = !1)), nU.prototype.eventNames = function() {
        var UU, tU, aU = [];
        if (0 === this._eventsCount) return aU;
        for (tU in UU = this._events) uU.call(UU, tU) && aU.push(FU ? tU.slice(1) : tU);
        return Object.getOwnPropertySymbols ? aU.concat(Object.getOwnPropertySymbols(UU)) : aU
      }, nU.prototype.listeners = function(UU) {
        var uU = FU ? FU + UU : UU,
          tU = this._events[uU];
        if (!tU) return [];
        if (tU.eo) return [tU.eo];
        for (var aU = 0, gU = tU.length, pU = new Array(gU); aU < gU; aU++) pU[aU] = tU[aU].eo;
        return pU
      }, nU.prototype.listenerCount = function(UU) {
        var uU = FU ? FU + UU : UU,
          tU = this._events[uU];
        return tU ? tU.eo ? 1 : tU.length : 0
      }, nU.prototype.emit = function(UU, uU, tU, aU, gU, pU) {
        var nU = FU ? FU + UU : UU;
        if (!this._events[nU]) return !1;
        var NU, dU, AU = this._events[nU],
          oU = arguments.length;
        if (AU.eo) {
          switch (AU.once && this.removeListener(UU, AU.eo, void 0, !0), oU) {
            case 1:
              return AU.eo.call(AU.context), !0;
            case 2:
              return AU.eo.call(AU.context, uU), !0;
            case 3:
              return AU.eo.call(AU.context, uU, tU), !0;
            case 4:
              return AU.eo.call(AU.context, uU, tU, aU), !0;
            case 5:
              return AU.eo.call(AU.context, uU, tU, aU, gU), !0;
            case 6:
              return AU.eo.call(AU.context, uU, tU, aU, gU, pU), !0
          }
          for (dU = 1, NU = new Array(oU - 1); dU < oU; dU++) NU[dU - 1] = arguments[dU];
          AU.eo.apply(AU.context, NU)
        } else {
          var WU, KU = AU.length;
          for (dU = 0; dU < KU; dU++) switch (AU[dU].once && this.removeListener(UU, AU[dU].eo, void 0, !0), oU) {
            case 1:
              AU[dU].eo.call(AU[dU].context);
              break;
            case 2:
              AU[dU].eo.call(AU[dU].context, uU);
              break;
            case 3:
              AU[dU].eo.call(AU[dU].context, uU, tU);
              break;
            case 4:
              AU[dU].eo.call(AU[dU].context, uU, tU, aU);
              break;
            default:
              if (!NU)
                for (WU = 1, NU = new Array(oU - 1); WU < oU; WU++) NU[WU - 1] = arguments[WU];
              AU[dU].eo.apply(AU[dU].context, NU)
          }
        }
        return !0
      }, nU.prototype.on = function(UU, uU, FU) {
        return gU(this, UU, uU, FU, !1)
      }, nU.prototype.once = function(UU, uU, FU) {
        return gU(this, UU, uU, FU, !0)
      }, nU.prototype.removeListener = function(UU, uU, tU, aU) {
        var gU = FU ? FU + UU : UU;
        if (!this._events[gU]) return this;
        if (!uU) return pU(this, gU), this;
        var nU = this._events[gU];
        if (nU.eo) nU.eo !== uU || aU && !nU.once || tU && nU.context !== tU || pU(this, gU);
        else {
          for (var NU = 0, dU = [], AU = nU.length; NU < AU; NU++)(nU[NU].eo !== uU || aU && !nU[NU].once || tU && nU[NU].context !== tU) && dU.push(nU[NU]);
          dU.length ? this._events[gU] = 1 === dU.length ? dU[0] : dU : pU(this, gU)
        }
        return this
      }, nU.prototype.Fb = function(UU) {
        var uU;
        return UU ? (uU = FU ? FU + UU : UU, this._events[uU] && pU(this, uU)) : (this._events = new tU, this._eventsCount = 0), this
      }, nU.prototype.off = nU.prototype.removeListener, nU.prototype.addListener = nU.prototype.on, nU.prefixed = FU, nU.EventEmitter = nU, UU.exports = nU
    }(pU);
    var nU, NU, dU = gU(pU.exports);
    ! function(UU) {
      UU.assertEqual = UU => UU, UU.assertIs = function(UU) {}, UU.assertNever = function(UU) {
        throw new Error
      }, UU.arrayToEnum = UU => {
        const uU = {};
        for (const FU of UU) uU[FU] = FU;
        return uU
      }, UU.getValidEnumValues = uU => {
        const FU = UU.objectKeys(uU).filter((UU => "number" !== typeof uU[uU[UU]])),
          tU = {};
        for (const UU of FU) tU[UU] = uU[UU];
        return UU.objectValues(tU)
      }, UU.objectValues = uU => UU.objectKeys(uU).map((function(UU) {
        return uU[UU]
      })), UU.objectKeys = "function" === typeof Object.keys ? UU => Object.keys(UU) : UU => {
        const uU = [];
        for (const FU in UU) Object.prototype.hasOwnProperty.call(UU, FU) && uU.push(FU);
        return uU
      }, UU.find = (UU, uU) => {
        for (const FU of UU)
          if (uU(FU)) return FU
      }, UU.isInteger = "function" === typeof Number.isInteger ? UU => Number.isInteger(UU) : UU => "number" === typeof UU && isFinite(UU) && Math.floor(UU) === UU, UU.joinValues = function(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return UU.map((UU => "string" === typeof UU ? `'${UU}'` : UU)).join(uU)
      }, UU.jsonStringifyReplacer = (UU, uU) => "bigint" === typeof uU ? uU.toString() : uU
    }(nU || (nU = {})),
    function(UU) {
      UU.mergeShapes = (UU, uU) => ({
        ...UU,
        ...uU
      })
    }(NU || (NU = {}));
    const AU = nU.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      oU = UU => {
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
      WU = nU.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class KU extends Error {
      constructor(UU) {
        var uU;
        super(), uU = this, this.issues = [], this.addIssue = UU => {
          this.issues = [...this.issues, UU]
        }, this.addIssues = function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          uU.issues = [...uU.issues, ...UU]
        };
        const FU = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, FU) : this.__proto__ = FU, this.name = "ZodError", this.issues = UU
      }
      get errors() {
        return this.issues
      }
      format(UU) {
        const uU = UU || function(UU) {
            return UU.message
          },
          FU = {
            _errors: []
          },
          tU = UU => {
            for (const aU of UU.issues)
              if ("invalid_union" === aU.code) aU.unionErrors.map(tU);
              else if ("invalid_return_type" === aU.code) tU(aU.returnTypeError);
            else if ("invalid_arguments" === aU.code) tU(aU.argumentsError);
            else if (0 === aU.path.length) FU._errors.push(uU(aU));
            else {
              let UU = FU,
                tU = 0;
              for (; tU < aU.path.length;) {
                const FU = aU.path[tU];
                tU === aU.path.length - 1 ? (UU[FU] = UU[FU] || {
                  _errors: []
                }, UU[FU]._errors.push(uU(aU))) : UU[FU] = UU[FU] || {
                  _errors: []
                }, UU = UU[FU], tU++
              }
            }
          };
        return tU(this), FU
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, nU.jsonStringifyReplacer, 2)
      }
      get zo() {
        return 0 === this.issues.length
      }
      flatten() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : UU => UU.message;
        const uU = {},
          FU = [];
        for (const tU of this.issues) tU.path.length > 0 ? (uU[tU.path[0]] = uU[tU.path[0]] || [], uU[tU.path[0]].push(UU(tU))) : FU.push(UU(tU));
        return {
          formErrors: FU,
          fieldErrors: uU
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    KU.create = UU => new KU(UU);
    const xU = (UU, uU) => {
      let FU;
      switch (UU.code) {
        case WU.invalid_type:
          FU = UU.received === AU.undefined ? "Required" : `Expected ${UU.expected}, received ${UU.received}`;
          break;
        case WU.invalid_literal:
          FU = `Invalid literal value, expected ${JSON.stringify(UU.expected,nU.jsonStringifyReplacer)}`;
          break;
        case WU.unrecognized_keys:
          FU = `Unrecognized key(s) in object: ${nU.joinValues(UU.keys,", ")}`;
          break;
        case WU.invalid_union:
          FU = "Invalid input";
          break;
        case WU.invalid_union_discriminator:
          FU = `Invalid discriminator value. Expected ${nU.joinValues(UU.options)}`;
          break;
        case WU.invalid_enum_value:
          FU = `Invalid enum value. Expected ${nU.joinValues(UU.options)}, received '${UU.received}'`;
          break;
        case WU.invalid_arguments:
          FU = "Invalid function arguments";
          break;
        case WU.invalid_return_type:
          FU = "Invalid function return type";
          break;
        case WU.invalid_date:
          FU = "Invalid date";
          break;
        case WU.invalid_string:
          "object" === typeof UU.validation ? "includes" in UU.validation ? (FU = `Invalid input: must include "${UU.validation.includes}"`, "number" === typeof UU.validation.position && (FU = `${FU} at one or more positions greater than or equal to ${UU.validation.position}`)) : "startsWith" in UU.validation ? FU = `Invalid input: must start with "${UU.validation.startsWith}"` : "endsWith" in UU.validation ? FU = `Invalid input: must end with "${UU.validation.endsWith}"` : nU.assertNever(UU.validation) : FU = "regex" !== UU.validation ? `Invalid ${UU.validation}` : "Invalid";
          break;
        case WU.too_small:
          FU = "array" === UU.type ? `Array must contain ${UU.exact?"exactly":UU.inclusive?"at least":"more than"} ${UU.minimum} element(s)` : "string" === UU.type ? `String must contain ${UU.exact?"exactly":UU.inclusive?"at least":"over"} ${UU.minimum} character(s)` : "number" === UU.type ? `Number must be ${UU.exact?"exactly equal to ":UU.inclusive?"greater than or equal to ":"greater than "}${UU.minimum}` : "date" === UU.type ? `Date must be ${UU.exact?"exactly equal to ":UU.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(UU.minimum))}` : "Invalid input";
          break;
        case WU.too_big:
          FU = "array" === UU.type ? `Array must contain ${UU.exact?"exactly":UU.inclusive?"at most":"less than"} ${UU.maximum} element(s)` : "string" === UU.type ? `String must contain ${UU.exact?"exactly":UU.inclusive?"at most":"under"} ${UU.maximum} character(s)` : "number" === UU.type ? `Number must be ${UU.exact?"exactly":UU.inclusive?"less than or equal to":"less than"} ${UU.maximum}` : "bigint" === UU.type ? `BigInt must be ${UU.exact?"exactly":UU.inclusive?"less than or equal to":"less than"} ${UU.maximum}` : "date" === UU.type ? `Date must be ${UU.exact?"exactly":UU.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(UU.maximum))}` : "Invalid input";
          break;
        case WU.custom:
          FU = "Invalid input";
          break;
        case WU.invalid_intersection_types:
          FU = "Intersection results could not be merged";
          break;
        case WU.not_multiple_of:
          FU = `Number must be a multiple of ${UU.multipleOf}`;
          break;
        case WU.not_finite:
          FU = "Number must be finite";
          break;
        default:
          FU = uU.defaultError, nU.assertNever(UU)
      }
      return {
        message: FU
      }
    };
    let LU = xU;

    function eU() {
      return LU
    }
    const bU = UU => {
      const {
        data: uU,
        path: FU,
        errorMaps: tU,
        issueData: aU
      } = UU, gU = [...FU, ...aU.path || []], pU = {
        ...aU,
        path: gU
      };
      let nU = "";
      const NU = tU.filter((UU => !!UU)).slice().reverse();
      for (const dU of NU) nU = dU(pU, {
        data: uU,
        defaultError: nU
      }).message;
      return {
        ...aU,
        path: gU,
        message: aU.message || nU
      }
    };

    function qU(UU, uU) {
      const FU = bU({
        issueData: uU,
        data: UU.data,
        path: UU.path,
        errorMaps: [UU.common.contextualErrorMap, UU.schemaErrorMap, eU(), xU].filter((UU => !!UU))
      });
      UU.common.issues.push(FU)
    }
    class CU {
      constructor() {
        this.value = "valid"
      }
      NL() {
        "valid" === this.value && (this.value = "NL")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(UU, uU) {
        const FU = [];
        for (const tU of uU) {
          if ("aborted" === tU.status) return vU;
          "NL" === tU.status && UU.NL(), FU.push(tU.value)
        }
        return {
          status: UU.value,
          value: FU
        }
      }
      static async mergeObjectAsync(UU, uU) {
        const FU = [];
        for (const tU of uU) FU.push({
          key: await tU.key,
          value: await tU.value
        });
        return CU.mergeObjectSync(UU, FU)
      }
      static mergeObjectSync(UU, uU) {
        const FU = {};
        for (const tU of uU) {
          const {
            key: uU,
            value: aU
          } = tU;
          if ("aborted" === uU.status) return vU;
          if ("aborted" === aU.status) return vU;
          "NL" === uU.status && UU.NL(), "NL" === aU.status && UU.NL(), "__proto__" === uU.value || "undefined" === typeof aU.value && !tU.alwaysSet || (FU[uU.value] = aU.value)
        }
        return {
          status: UU.value,
          value: FU
        }
      }
    }
    const vU = Object.freeze({
        status: "aborted"
      }),
      iU = UU => ({
        status: "NL",
        value: UU
      }),
      sU = UU => ({
        status: "valid",
        value: UU
      }),
      GU = UU => "aborted" === UU.status,
      PU = UU => "NL" === UU.status,
      hU = UU => "valid" === UU.status,
      EU = UU => "undefined" !== typeof Promise && UU instanceof Promise;
    var yU;
    ! function(UU) {
      UU.errToObj = UU => "string" === typeof UU ? {
        message: UU
      } : UU || {}, UU.toString = UU => "string" === typeof UU ? UU : null === UU || void 0 === UU ? void 0 : UU.message
    }(yU || (yU = {}));
    class cU {
      constructor(UU, uU, FU, tU) {
        this._cachedPath = [], this.parent = UU, this.data = uU, this._path = FU, this._key = tU
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const zU = (UU, uU) => {
      if (hU(uU)) return {
        success: !0,
        data: uU.value
      };
      if (!UU.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const uU = new KU(UU.common.issues);
          return this._error = uU, this._error
        }
      }
    };

    function JU(UU) {
      if (!UU) return {};
      const {
        errorMap: uU,
        invalid_type_error: FU,
        required_error: tU,
        description: aU
      } = UU;
      if (uU && (FU || tU)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (uU) return {
        errorMap: uU,
        description: aU
      };
      return {
        errorMap: (UU, uU) => "invalid_type" !== UU.code ? {
          message: uU.defaultError
        } : "undefined" === typeof uU.data ? {
          message: null !== tU && void 0 !== tU ? tU : uU.defaultError
        } : {
          message: null !== FU && void 0 !== FU ? FU : uU.defaultError
        },
        description: aU
      }
    }
    class SU {
      constructor(UU) {
        this.spa = this.safeParseAsync, this._def = UU, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(UU) {
        return oU(UU.data)
      }
      _getOrReturnCtx(UU, uU) {
        return uU || {
          common: UU.parent.common,
          data: UU.data,
          parsedType: oU(UU.data),
          schemaErrorMap: this._def.errorMap,
          path: UU.path,
          parent: UU.parent
        }
      }
      _processInputParams(UU) {
        return {
          status: new CU,
          ctx: {
            common: UU.parent.common,
            data: UU.data,
            parsedType: oU(UU.data),
            schemaErrorMap: this._def.errorMap,
            path: UU.path,
            parent: UU.parent
          }
        }
      }
      _parseSync(UU) {
        const uU = this._parse(UU);
        if (EU(uU)) throw new Error("Synchronous parse encountered promise.");
        return uU
      }
      _parseAsync(UU) {
        const uU = this._parse(UU);
        return Promise.resolve(uU)
      }
      parse(UU, uU) {
        const FU = this.safeParse(UU, uU);
        if (FU.success) return FU.data;
        throw FU.error
      }
      safeParse(UU, uU) {
        var FU;
        const tU = {
            common: {
              issues: [],
              async: null !== (FU = null === uU || void 0 === uU ? void 0 : uU.async) && void 0 !== FU && FU,
              contextualErrorMap: null === uU || void 0 === uU ? void 0 : uU.errorMap
            },
            path: (null === uU || void 0 === uU ? void 0 : uU.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: UU,
            parsedType: oU(UU)
          },
          aU = this._parseSync({
            data: UU,
            path: tU.path,
            parent: tU
          });
        return zU(tU, aU)
      }
      async parseAsync(UU, uU) {
        const FU = await this.safeParseAsync(UU, uU);
        if (FU.success) return FU.data;
        throw FU.error
      }
      async safeParseAsync(UU, uU) {
        const FU = {
            common: {
              issues: [],
              contextualErrorMap: null === uU || void 0 === uU ? void 0 : uU.errorMap,
              async: !0
            },
            path: (null === uU || void 0 === uU ? void 0 : uU.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: UU,
            parsedType: oU(UU)
          },
          tU = this._parse({
            data: UU,
            path: FU.path,
            parent: FU
          }),
          aU = await (EU(tU) ? tU : Promise.resolve(tU));
        return zU(FU, aU)
      }
      refine(UU, uU) {
        const FU = UU => "string" === typeof uU || "undefined" === typeof uU ? {
          message: uU
        } : "function" === typeof uU ? uU(UU) : uU;
        return this._refinement(((uU, tU) => {
          const aU = UU(uU),
            gU = () => tU.addIssue({
              code: WU.custom,
              ...FU(uU)
            });
          return "undefined" !== typeof Promise && aU instanceof Promise ? aU.then((UU => !!UU || (gU(), !1))) : !!aU || (gU(), !1)
        }))
      }
      refinement(UU, uU) {
        return this._refinement(((FU, tU) => !!UU(FU) || (tU.addIssue("function" === typeof uU ? uU(FU, tU) : uU), !1)))
      }
      _refinement(UU) {
        return new vu({
          schema: this,
          typeName: Zu.ZodEffects,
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
        return iu.create(this, this._def)
      }
      nullable() {
        return su.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return uu.create(this, this._def)
      }
      promise() {
        return Cu.create(this, this._def)
      }
      or(UU) {
        return au.create([this, UU], this._def)
      }
      and(UU) {
        return Nu.create(this, UU, this._def)
      }
      transform(UU) {
        return new vu({
          ...JU(this._def),
          schema: this,
          typeName: Zu.ZodEffects,
          effect: {
            type: "transform",
            transform: UU
          }
        })
      }
      default (UU) {
        const uU = "function" === typeof UU ? UU : () => UU;
        return new Gu({
          ...JU(this._def),
          innerType: this,
          defaultValue: uU,
          typeName: Zu.ZodDefault
        })
      }
      brand() {
        return new yu({
          typeName: Zu.ZodBranded,
          type: this,
          ...JU(this._def)
        })
      } catch (UU) {
        const uU = "function" === typeof UU ? UU : () => UU;
        return new Pu({
          ...JU(this._def),
          innerType: this,
          catchValue: uU,
          typeName: Zu.ZodCatch
        })
      }
      describe(UU) {
        return new(0, this.constructor)({
          ...this._def,
          description: UU
        })
      }
      pipe(UU) {
        return cu.create(this, UU)
      }
      readonly() {
        return zu.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const ZU = /^c[^\s-]{8,}$/i,
      jU = /^[a-z][a-z0-9]*$/,
      QU = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      rU = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      IU = /^(?!\.)(?!.*\.\.)([A-Z0-9_+-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let kU;
    const BU = /^(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))$/,
      MU = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/;
    class XU extends SU {
      _parse(UU) {
        this._def.coerce && (UU.data = String(UU.data));
        if (this._getType(UU) !== AU.string) {
          const uU = this._getOrReturnCtx(UU);
          return qU(uU, {
            code: WU.invalid_type,
            expected: AU.string,
            received: uU.parsedType
          }), vU
        }
        const uU = new CU;
        let FU;
        for (const NU of this._def.checks)
          if ("min" === NU.kind) UU.data.length < NU.value && (FU = this._getOrReturnCtx(UU, FU), qU(FU, {
            code: WU.too_small,
            minimum: NU.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: NU.message
          }), uU.NL());
          else if ("max" === NU.kind) UU.data.length > NU.value && (FU = this._getOrReturnCtx(UU, FU), qU(FU, {
          code: WU.too_big,
          maximum: NU.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: NU.message
        }), uU.NL());
        else if ("length" === NU.kind) {
          const tU = UU.data.length > NU.value,
            aU = UU.data.length < NU.value;
          (tU || aU) && (FU = this._getOrReturnCtx(UU, FU), tU ? qU(FU, {
            code: WU.too_big,
            maximum: NU.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: NU.message
          }) : aU && qU(FU, {
            code: WU.too_small,
            minimum: NU.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: NU.message
          }), uU.NL())
        } else if ("email" === NU.kind) IU.test(UU.data) || (FU = this._getOrReturnCtx(UU, FU), qU(FU, {
          validation: "email",
          code: WU.invalid_string,
          message: NU.message
        }), uU.NL());
        else if ("emoji" === NU.kind) kU || (kU = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), kU.test(UU.data) || (FU = this._getOrReturnCtx(UU, FU), qU(FU, {
          validation: "emoji",
          code: WU.invalid_string,
          message: NU.message
        }), uU.NL());
        else if ("uuid" === NU.kind) rU.test(UU.data) || (FU = this._getOrReturnCtx(UU, FU), qU(FU, {
          validation: "uuid",
          code: WU.invalid_string,
          message: NU.message
        }), uU.NL());
        else if ("cuid" === NU.kind) ZU.test(UU.data) || (FU = this._getOrReturnCtx(UU, FU), qU(FU, {
          validation: "cuid",
          code: WU.invalid_string,
          message: NU.message
        }), uU.NL());
        else if ("cuid2" === NU.kind) jU.test(UU.data) || (FU = this._getOrReturnCtx(UU, FU), qU(FU, {
          validation: "cuid2",
          code: WU.invalid_string,
          message: NU.message
        }), uU.NL());
        else if ("ulid" === NU.kind) QU.test(UU.data) || (FU = this._getOrReturnCtx(UU, FU), qU(FU, {
          validation: "ulid",
          code: WU.invalid_string,
          message: NU.message
        }), uU.NL());
        else if ("url" === NU.kind) try {
          new URL(UU.data)
        } catch (pU) {
          FU = this._getOrReturnCtx(UU, FU), qU(FU, {
            validation: "url",
            code: WU.invalid_string,
            message: NU.message
          }), uU.NL()
        } else if ("regex" === NU.kind) {
          NU.regex.lastIndex = 0;
          NU.regex.test(UU.data) || (FU = this._getOrReturnCtx(UU, FU), qU(FU, {
            validation: "regex",
            code: WU.invalid_string,
            message: NU.message
          }), uU.NL())
        } else if ("trim" === NU.kind) UU.data = UU.data.trim();
        else if ("includes" === NU.kind) UU.data.includes(NU.value, NU.position) || (FU = this._getOrReturnCtx(UU, FU), qU(FU, {
          code: WU.invalid_string,
          validation: {
            includes: NU.value,
            position: NU.position
          },
          message: NU.message
        }), uU.NL());
        else if ("toLowerCase" === NU.kind) UU.data = UU.data.toLowerCase();
        else if ("toUpperCase" === NU.kind) UU.data = UU.data.toUpperCase();
        else if ("startsWith" === NU.kind) UU.data.startsWith(NU.value) || (FU = this._getOrReturnCtx(UU, FU), qU(FU, {
          code: WU.invalid_string,
          validation: {
            startsWith: NU.value
          },
          message: NU.message
        }), uU.NL());
        else if ("endsWith" === NU.kind) UU.data.endsWith(NU.value) || (FU = this._getOrReturnCtx(UU, FU), qU(FU, {
          code: WU.invalid_string,
          validation: {
            endsWith: NU.value
          },
          message: NU.message
        }), uU.NL());
        else if ("datetime" === NU.kind) {
          ((gU = NU).precision ? gU.offset ? new RegExp(`^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{${gU.precision}}(([+-]\\d{2}(:?\\d{2})?)|Z)$`) : new RegExp(`^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{${gU.precision}}Z$`) : 0 === gU.precision ? gU.offset ? new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(([+-]\\d{2}(:?\\d{2})?)|Z)$") : new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}Z$") : gU.offset ? new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?(([+-]\\d{2}(:?\\d{2})?)|Z)$") : new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$")).test(UU.data) || (FU = this._getOrReturnCtx(UU, FU), qU(FU, {
            code: WU.invalid_string,
            validation: "datetime",
            message: NU.message
          }), uU.NL())
        } else "ip" === NU.kind ? (tU = UU.data, ("v4" !== (aU = NU.version) && aU || !BU.test(tU)) && ("v6" !== aU && aU || !MU.test(tU)) && (FU = this._getOrReturnCtx(UU, FU), qU(FU, {
          validation: "ip",
          code: WU.invalid_string,
          message: NU.message
        }), uU.NL())) : nU.assertNever(NU);
        var tU, aU, gU;
        return {
          status: uU.value,
          value: UU.data
        }
      }
      _regex(UU, uU, FU) {
        return this.refinement((uU => UU.test(uU)), {
          validation: uU,
          code: WU.invalid_string,
          ...yU.errToObj(FU)
        })
      }
      _addCheck(UU) {
        return new XU({
          ...this._def,
          checks: [...this._def.checks, UU]
        })
      }
      email(UU) {
        return this._addCheck({
          kind: "email",
          ...yU.errToObj(UU)
        })
      }
      url(UU) {
        return this._addCheck({
          kind: "url",
          ...yU.errToObj(UU)
        })
      }
      emoji(UU) {
        return this._addCheck({
          kind: "emoji",
          ...yU.errToObj(UU)
        })
      }
      uuid(UU) {
        return this._addCheck({
          kind: "uuid",
          ...yU.errToObj(UU)
        })
      }
      cuid(UU) {
        return this._addCheck({
          kind: "cuid",
          ...yU.errToObj(UU)
        })
      }
      cuid2(UU) {
        return this._addCheck({
          kind: "cuid2",
          ...yU.errToObj(UU)
        })
      }
      ulid(UU) {
        return this._addCheck({
          kind: "ulid",
          ...yU.errToObj(UU)
        })
      }
      ip(UU) {
        return this._addCheck({
          kind: "ip",
          ...yU.errToObj(UU)
        })
      }
      datetime(UU) {
        var uU;
        return "string" === typeof UU ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          message: UU
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === UU || void 0 === UU ? void 0 : UU.precision) ? null : null === UU || void 0 === UU ? void 0 : UU.precision,
          offset: null !== (uU = null === UU || void 0 === UU ? void 0 : UU.offset) && void 0 !== uU && uU,
          ...yU.errToObj(null === UU || void 0 === UU ? void 0 : UU.message)
        })
      }
      regex(UU, uU) {
        return this._addCheck({
          kind: "regex",
          regex: UU,
          ...yU.errToObj(uU)
        })
      }
      includes(UU, uU) {
        return this._addCheck({
          kind: "includes",
          value: UU,
          position: null === uU || void 0 === uU ? void 0 : uU.position,
          ...yU.errToObj(null === uU || void 0 === uU ? void 0 : uU.message)
        })
      }
      startsWith(UU, uU) {
        return this._addCheck({
          kind: "startsWith",
          value: UU,
          ...yU.errToObj(uU)
        })
      }
      endsWith(UU, uU) {
        return this._addCheck({
          kind: "endsWith",
          value: UU,
          ...yU.errToObj(uU)
        })
      }
      min(UU, uU) {
        return this._addCheck({
          kind: "min",
          value: UU,
          ...yU.errToObj(uU)
        })
      }
      max(UU, uU) {
        return this._addCheck({
          kind: "max",
          value: UU,
          ...yU.errToObj(uU)
        })
      }
      length(UU, uU) {
        return this._addCheck({
          kind: "length",
          value: UU,
          ...yU.errToObj(uU)
        })
      }
      nonempty(UU) {
        return this.min(1, yU.errToObj(UU))
      }
      trim() {
        return new XU({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new XU({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new XU({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((UU => "datetime" === UU.kind))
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
      get minLength() {
        let UU = null;
        for (const uU of this._def.checks) "min" === uU.kind && (null === UU || uU.value > UU) && (UU = uU.value);
        return UU
      }
      get maxLength() {
        let UU = null;
        for (const uU of this._def.checks) "max" === uU.kind && (null === UU || uU.value < UU) && (UU = uU.value);
        return UU
      }
    }

    function RU(UU, uU) {
      const FU = (UU.toString().split(".")[1] || "").length,
        tU = (uU.toString().split(".")[1] || "").length,
        aU = FU > tU ? FU : tU;
      return parseInt(UU.toFixed(aU).replace(".", "")) % parseInt(uU.toFixed(aU).replace(".", "")) / Math.pow(10, aU)
    }
    XU.create = UU => {
      var uU;
      return new XU({
        checks: [],
        typeName: Zu.ZodString,
        coerce: null !== (uU = null === UU || void 0 === UU ? void 0 : UU.coerce) && void 0 !== uU && uU,
        ...JU(UU)
      })
    };
    class fU extends SU {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(UU) {
        this._def.coerce && (UU.data = Number(UU.data));
        if (this._getType(UU) !== AU.number) {
          const uU = this._getOrReturnCtx(UU);
          return qU(uU, {
            code: WU.invalid_type,
            expected: AU.number,
            received: uU.parsedType
          }), vU
        }
        let uU;
        const FU = new CU;
        for (const tU of this._def.checks)
          if ("int" === tU.kind) nU.isInteger(UU.data) || (uU = this._getOrReturnCtx(UU, uU), qU(uU, {
            code: WU.invalid_type,
            expected: "integer",
            received: "float",
            message: tU.message
          }), FU.NL());
          else if ("min" === tU.kind) {
          (tU.inclusive ? UU.data < tU.value : UU.data <= tU.value) && (uU = this._getOrReturnCtx(UU, uU), qU(uU, {
            code: WU.too_small,
            minimum: tU.value,
            type: "number",
            inclusive: tU.inclusive,
            exact: !1,
            message: tU.message
          }), FU.NL())
        } else if ("max" === tU.kind) {
          (tU.inclusive ? UU.data > tU.value : UU.data >= tU.value) && (uU = this._getOrReturnCtx(UU, uU), qU(uU, {
            code: WU.too_big,
            maximum: tU.value,
            type: "number",
            inclusive: tU.inclusive,
            exact: !1,
            message: tU.message
          }), FU.NL())
        } else "multipleOf" === tU.kind ? 0 !== RU(UU.data, tU.value) && (uU = this._getOrReturnCtx(UU, uU), qU(uU, {
          code: WU.not_multiple_of,
          multipleOf: tU.value,
          message: tU.message
        }), FU.NL()) : "finite" === tU.kind ? Number.isFinite(UU.data) || (uU = this._getOrReturnCtx(UU, uU), qU(uU, {
          code: WU.not_finite,
          message: tU.message
        }), FU.NL()) : nU.assertNever(tU);
        return {
          status: FU.value,
          value: UU.data
        }
      }
      gte(UU, uU) {
        return this.setLimit("min", UU, !0, yU.toString(uU))
      }
      gt(UU, uU) {
        return this.setLimit("min", UU, !1, yU.toString(uU))
      }
      lte(UU, uU) {
        return this.setLimit("max", UU, !0, yU.toString(uU))
      }
      lt(UU, uU) {
        return this.setLimit("max", UU, !1, yU.toString(uU))
      }
      setLimit(UU, uU, FU, tU) {
        return new fU({
          ...this._def,
          checks: [...this._def.checks, {
            kind: UU,
            value: uU,
            inclusive: FU,
            message: yU.toString(tU)
          }]
        })
      }
      _addCheck(UU) {
        return new fU({
          ...this._def,
          checks: [...this._def.checks, UU]
        })
      }
      int(UU) {
        return this._addCheck({
          kind: "int",
          message: yU.toString(UU)
        })
      }
      positive(UU) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: yU.toString(UU)
        })
      }
      negative(UU) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: yU.toString(UU)
        })
      }
      nonpositive(UU) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: yU.toString(UU)
        })
      }
      nonnegative(UU) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: yU.toString(UU)
        })
      }
      multipleOf(UU, uU) {
        return this._addCheck({
          kind: "multipleOf",
          value: UU,
          message: yU.toString(uU)
        })
      }
      finite(UU) {
        return this._addCheck({
          kind: "finite",
          message: yU.toString(UU)
        })
      }
      safe(UU) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: yU.toString(UU)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: yU.toString(UU)
        })
      }
      get minValue() {
        let UU = null;
        for (const uU of this._def.checks) "min" === uU.kind && (null === UU || uU.value > UU) && (UU = uU.value);
        return UU
      }
      get maxValue() {
        let UU = null;
        for (const uU of this._def.checks) "max" === uU.kind && (null === UU || uU.value < UU) && (UU = uU.value);
        return UU
      }
      get isInt() {
        return !!this._def.checks.find((UU => "int" === UU.kind || "multipleOf" === UU.kind && nU.isInteger(UU.value)))
      }
      get isFinite() {
        let UU = null,
          uU = null;
        for (const FU of this._def.checks) {
          if ("finite" === FU.kind || "int" === FU.kind || "multipleOf" === FU.kind) return !0;
          "min" === FU.kind ? (null === uU || FU.value > uU) && (uU = FU.value) : "max" === FU.kind && (null === UU || FU.value < UU) && (UU = FU.value)
        }
        return Number.isFinite(uU) && Number.isFinite(UU)
      }
    }
    fU.create = UU => new fU({
      checks: [],
      typeName: Zu.ZodNumber,
      coerce: (null === UU || void 0 === UU ? void 0 : UU.coerce) || !1,
      ...JU(UU)
    });
    class lU extends SU {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(UU) {
        this._def.coerce && (UU.data = BigInt(UU.data));
        if (this._getType(UU) !== AU.bigint) {
          const uU = this._getOrReturnCtx(UU);
          return qU(uU, {
            code: WU.invalid_type,
            expected: AU.bigint,
            received: uU.parsedType
          }), vU
        }
        let uU;
        const FU = new CU;
        for (const tU of this._def.checks)
          if ("min" === tU.kind) {
            (tU.inclusive ? UU.data < tU.value : UU.data <= tU.value) && (uU = this._getOrReturnCtx(UU, uU), qU(uU, {
              code: WU.too_small,
              type: "bigint",
              minimum: tU.value,
              inclusive: tU.inclusive,
              message: tU.message
            }), FU.NL())
          } else if ("max" === tU.kind) {
          (tU.inclusive ? UU.data > tU.value : UU.data >= tU.value) && (uU = this._getOrReturnCtx(UU, uU), qU(uU, {
            code: WU.too_big,
            type: "bigint",
            maximum: tU.value,
            inclusive: tU.inclusive,
            message: tU.message
          }), FU.NL())
        } else "multipleOf" === tU.kind ? UU.data % tU.value !== BigInt(0) && (uU = this._getOrReturnCtx(UU, uU), qU(uU, {
          code: WU.not_multiple_of,
          multipleOf: tU.value,
          message: tU.message
        }), FU.NL()) : nU.assertNever(tU);
        return {
          status: FU.value,
          value: UU.data
        }
      }
      gte(UU, uU) {
        return this.setLimit("min", UU, !0, yU.toString(uU))
      }
      gt(UU, uU) {
        return this.setLimit("min", UU, !1, yU.toString(uU))
      }
      lte(UU, uU) {
        return this.setLimit("max", UU, !0, yU.toString(uU))
      }
      lt(UU, uU) {
        return this.setLimit("max", UU, !1, yU.toString(uU))
      }
      setLimit(UU, uU, FU, tU) {
        return new lU({
          ...this._def,
          checks: [...this._def.checks, {
            kind: UU,
            value: uU,
            inclusive: FU,
            message: yU.toString(tU)
          }]
        })
      }
      _addCheck(UU) {
        return new lU({
          ...this._def,
          checks: [...this._def.checks, UU]
        })
      }
      positive(UU) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: yU.toString(UU)
        })
      }
      negative(UU) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: yU.toString(UU)
        })
      }
      nonpositive(UU) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: yU.toString(UU)
        })
      }
      nonnegative(UU) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: yU.toString(UU)
        })
      }
      multipleOf(UU, uU) {
        return this._addCheck({
          kind: "multipleOf",
          value: UU,
          message: yU.toString(uU)
        })
      }
      get minValue() {
        let UU = null;
        for (const uU of this._def.checks) "min" === uU.kind && (null === UU || uU.value > UU) && (UU = uU.value);
        return UU
      }
      get maxValue() {
        let UU = null;
        for (const uU of this._def.checks) "max" === uU.kind && (null === UU || uU.value < UU) && (UU = uU.value);
        return UU
      }
    }
    lU.create = UU => {
      var uU;
      return new lU({
        checks: [],
        typeName: Zu.ZodBigInt,
        coerce: null !== (uU = null === UU || void 0 === UU ? void 0 : UU.coerce) && void 0 !== uU && uU,
        ...JU(UU)
      })
    };
    class OU extends SU {
      _parse(UU) {
        this._def.coerce && (UU.data = Boolean(UU.data));
        if (this._getType(UU) !== AU.boolean) {
          const uU = this._getOrReturnCtx(UU);
          return qU(uU, {
            code: WU.invalid_type,
            expected: AU.boolean,
            received: uU.parsedType
          }), vU
        }
        return sU(UU.data)
      }
    }
    OU.create = UU => new OU({
      typeName: Zu.ZodBoolean,
      coerce: (null === UU || void 0 === UU ? void 0 : UU.coerce) || !1,
      ...JU(UU)
    });
    class TU extends SU {
      _parse(UU) {
        this._def.coerce && (UU.data = new Date(UU.data));
        if (this._getType(UU) !== AU.date) {
          const uU = this._getOrReturnCtx(UU);
          return qU(uU, {
            code: WU.invalid_type,
            expected: AU.date,
            received: uU.parsedType
          }), vU
        }
        if (isNaN(UU.data.getTime())) {
          return qU(this._getOrReturnCtx(UU), {
            code: WU.invalid_date
          }), vU
        }
        const uU = new CU;
        let FU;
        for (const tU of this._def.checks) "min" === tU.kind ? UU.data.getTime() < tU.value && (FU = this._getOrReturnCtx(UU, FU), qU(FU, {
          code: WU.too_small,
          message: tU.message,
          inclusive: !0,
          exact: !1,
          minimum: tU.value,
          type: "date"
        }), uU.NL()) : "max" === tU.kind ? UU.data.getTime() > tU.value && (FU = this._getOrReturnCtx(UU, FU), qU(FU, {
          code: WU.too_big,
          message: tU.message,
          inclusive: !0,
          exact: !1,
          maximum: tU.value,
          type: "date"
        }), uU.NL()) : nU.assertNever(tU);
        return {
          status: uU.value,
          value: new Date(UU.data.getTime())
        }
      }
      _addCheck(UU) {
        return new TU({
          ...this._def,
          checks: [...this._def.checks, UU]
        })
      }
      min(UU, uU) {
        return this._addCheck({
          kind: "min",
          value: UU.getTime(),
          message: yU.toString(uU)
        })
      }
      max(UU, uU) {
        return this._addCheck({
          kind: "max",
          value: UU.getTime(),
          message: yU.toString(uU)
        })
      }
      get minDate() {
        let UU = null;
        for (const uU of this._def.checks) "min" === uU.kind && (null === UU || uU.value > UU) && (UU = uU.value);
        return null != UU ? new Date(UU) : null
      }
      get maxDate() {
        let UU = null;
        for (const uU of this._def.checks) "max" === uU.kind && (null === UU || uU.value < UU) && (UU = uU.value);
        return null != UU ? new Date(UU) : null
      }
    }
    TU.create = UU => new TU({
      checks: [],
      coerce: (null === UU || void 0 === UU ? void 0 : UU.coerce) || !1,
      typeName: Zu.ZodDate,
      ...JU(UU)
    });
    class HU extends SU {
      _parse(UU) {
        if (this._getType(UU) !== AU.symbol) {
          const uU = this._getOrReturnCtx(UU);
          return qU(uU, {
            code: WU.invalid_type,
            expected: AU.symbol,
            received: uU.parsedType
          }), vU
        }
        return sU(UU.data)
      }
    }
    HU.create = UU => new HU({
      typeName: Zu.ZodSymbol,
      ...JU(UU)
    });
    class mU extends SU {
      _parse(UU) {
        if (this._getType(UU) !== AU.undefined) {
          const uU = this._getOrReturnCtx(UU);
          return qU(uU, {
            code: WU.invalid_type,
            expected: AU.undefined,
            received: uU.parsedType
          }), vU
        }
        return sU(UU.data)
      }
    }
    mU.create = UU => new mU({
      typeName: Zu.ZodUndefined,
      ...JU(UU)
    });
    class wU extends SU {
      _parse(UU) {
        if (this._getType(UU) !== AU.null) {
          const uU = this._getOrReturnCtx(UU);
          return qU(uU, {
            code: WU.invalid_type,
            expected: AU.null,
            received: uU.parsedType
          }), vU
        }
        return sU(UU.data)
      }
    }
    wU.create = UU => new wU({
      typeName: Zu.ZodNull,
      ...JU(UU)
    });
    class YU extends SU {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(UU) {
        return sU(UU.data)
      }
    }
    YU.create = UU => new YU({
      typeName: Zu.ZodAny,
      ...JU(UU)
    });
    class VU extends SU {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(UU) {
        return sU(UU.data)
      }
    }
    VU.create = UU => new VU({
      typeName: Zu.ZodUnknown,
      ...JU(UU)
    });
    class DU extends SU {
      _parse(UU) {
        const uU = this._getOrReturnCtx(UU);
        return qU(uU, {
          code: WU.invalid_type,
          expected: AU.never,
          received: uU.parsedType
        }), vU
      }
    }
    DU.create = UU => new DU({
      typeName: Zu.ZodNever,
      ...JU(UU)
    });
    class Uu extends SU {
      _parse(UU) {
        if (this._getType(UU) !== AU.undefined) {
          const uU = this._getOrReturnCtx(UU);
          return qU(uU, {
            code: WU.invalid_type,
            expected: AU.void,
            received: uU.parsedType
          }), vU
        }
        return sU(UU.data)
      }
    }
    Uu.create = UU => new Uu({
      typeName: Zu.ZodVoid,
      ...JU(UU)
    });
    class uu extends SU {
      _parse(UU) {
        const {
          ctx: uU,
          status: FU
        } = this._processInputParams(UU), tU = this._def;
        if (uU.parsedType !== AU.array) return qU(uU, {
          code: WU.invalid_type,
          expected: AU.array,
          received: uU.parsedType
        }), vU;
        if (null !== tU.exactLength) {
          const UU = uU.data.length > tU.exactLength.value,
            aU = uU.data.length < tU.exactLength.value;
          (UU || aU) && (qU(uU, {
            code: UU ? WU.too_big : WU.too_small,
            minimum: aU ? tU.exactLength.value : void 0,
            maximum: UU ? tU.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: tU.exactLength.message
          }), FU.NL())
        }
        if (null !== tU.minLength && uU.data.length < tU.minLength.value && (qU(uU, {
            code: WU.too_small,
            minimum: tU.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: tU.minLength.message
          }), FU.NL()), null !== tU.maxLength && uU.data.length > tU.maxLength.value && (qU(uU, {
            code: WU.too_big,
            maximum: tU.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: tU.maxLength.message
          }), FU.NL()), uU.common.async) return Promise.all([...uU.data].map(((UU, FU) => tU.type._parseAsync(new cU(uU, UU, uU.path, FU))))).then((UU => CU.mergeArray(FU, UU)));
        const aU = [...uU.data].map(((UU, FU) => tU.type._parseSync(new cU(uU, UU, uU.path, FU))));
        return CU.mergeArray(FU, aU)
      }
      get element() {
        return this._def.type
      }
      min(UU, uU) {
        return new uu({
          ...this._def,
          minLength: {
            value: UU,
            message: yU.toString(uU)
          }
        })
      }
      max(UU, uU) {
        return new uu({
          ...this._def,
          maxLength: {
            value: UU,
            message: yU.toString(uU)
          }
        })
      }
      length(UU, uU) {
        return new uu({
          ...this._def,
          exactLength: {
            value: UU,
            message: yU.toString(uU)
          }
        })
      }
      nonempty(UU) {
        return this.min(1, UU)
      }
    }

    function Fu(UU) {
      if (UU instanceof tu) {
        const uU = {};
        for (const FU in UU.shape) {
          const tU = UU.shape[FU];
          uU[FU] = iu.create(Fu(tU))
        }
        return new tu({
          ...UU._def,
          shape: () => uU
        })
      }
      return UU instanceof uu ? new uu({
        ...UU._def,
        type: Fu(UU.element)
      }) : UU instanceof iu ? iu.create(Fu(UU.unwrap())) : UU instanceof su ? su.create(Fu(UU.unwrap())) : UU instanceof du ? du.create(UU.items.map((UU => Fu(UU)))) : UU
    }
    uu.create = (UU, uU) => new uu({
      type: UU,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: Zu.ZodArray,
      ...JU(uU)
    });
    class tu extends SU {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const UU = this._def.shape(),
          uU = nU.objectKeys(UU);
        return this._cached = {
          shape: UU,
          keys: uU
        }
      }
      _parse(UU) {
        if (this._getType(UU) !== AU.object) {
          const uU = this._getOrReturnCtx(UU);
          return qU(uU, {
            code: WU.invalid_type,
            expected: AU.object,
            received: uU.parsedType
          }), vU
        }
        const {
          status: uU,
          ctx: FU
        } = this._processInputParams(UU), {
          shape: tU,
          keys: aU
        } = this._getCached(), gU = [];
        if (!(this._def.catchall instanceof DU && "strip" === this._def.unknownKeys))
          for (const nU in FU.data) aU.includes(nU) || gU.push(nU);
        const pU = [];
        for (const nU of aU) {
          const UU = tU[nU],
            uU = FU.data[nU];
          pU.push({
            key: {
              status: "valid",
              value: nU
            },
            value: UU._parse(new cU(FU, uU, FU.path, nU)),
            alwaysSet: nU in FU.data
          })
        }
        if (this._def.catchall instanceof DU) {
          const UU = this._def.unknownKeys;
          if ("passthrough" === UU)
            for (const uU of gU) pU.push({
              key: {
                status: "valid",
                value: uU
              },
              value: {
                status: "valid",
                value: FU.data[uU]
              }
            });
          else if ("strict" === UU) gU.length > 0 && (qU(FU, {
            code: WU.unrecognized_keys,
            keys: gU
          }), uU.NL());
          else if ("strip" !== UU) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const UU = this._def.catchall;
          for (const uU of gU) {
            const tU = FU.data[uU];
            pU.push({
              key: {
                status: "valid",
                value: uU
              },
              value: UU._parse(new cU(FU, tU, FU.path, uU)),
              alwaysSet: uU in FU.data
            })
          }
        }
        return FU.common.async ? Promise.resolve().then((async () => {
          const UU = [];
          for (const uU of pU) {
            const FU = await uU.key;
            UU.push({
              key: FU,
              value: await uU.value,
              alwaysSet: uU.alwaysSet
            })
          }
          return UU
        })).then((UU => CU.mergeObjectSync(uU, UU))) : CU.mergeObjectSync(uU, pU)
      }
      get shape() {
        return this._def.shape()
      }
      strict(UU) {
        return yU.errToObj, new tu({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== UU ? {
            errorMap: (uU, FU) => {
              var tU, aU, gU, pU;
              const nU = null !== (gU = null === (aU = (tU = this._def).errorMap) || void 0 === aU ? void 0 : aU.call(tU, uU, FU).message) && void 0 !== gU ? gU : FU.defaultError;
              return "unrecognized_keys" === uU.code ? {
                message: null !== (pU = yU.errToObj(UU).message) && void 0 !== pU ? pU : nU
              } : {
                message: nU
              }
            }
          } : {}
        })
      }
      strip() {
        return new tu({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new tu({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(UU) {
        return new tu({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...UU
          })
        })
      }
      merge(UU) {
        return new tu({
          unknownKeys: UU._def.unknownKeys,
          catchall: UU._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...UU._def.shape()
          }),
          typeName: Zu.ZodObject
        })
      }
      setKey(UU, uU) {
        return this.augment({
          [UU]: uU
        })
      }
      catchall(UU) {
        return new tu({
          ...this._def,
          catchall: UU
        })
      }
      hK(UU) {
        const uU = {};
        return nU.objectKeys(UU).forEach((FU => {
          UU[FU] && this.shape[FU] && (uU[FU] = this.shape[FU])
        })), new tu({
          ...this._def,
          shape: () => uU
        })
      }
      omit(UU) {
        const uU = {};
        return nU.objectKeys(this.shape).forEach((FU => {
          UU[FU] || (uU[FU] = this.shape[FU])
        })), new tu({
          ...this._def,
          shape: () => uU
        })
      }
      deepPartial() {
        return Fu(this)
      }
      partial(UU) {
        const uU = {};
        return nU.objectKeys(this.shape).forEach((FU => {
          const tU = this.shape[FU];
          UU && !UU[FU] ? uU[FU] = tU : uU[FU] = tU.optional()
        })), new tu({
          ...this._def,
          shape: () => uU
        })
      }
      required(UU) {
        const uU = {};
        return nU.objectKeys(this.shape).forEach((FU => {
          if (UU && !UU[FU]) uU[FU] = this.shape[FU];
          else {
            let UU = this.shape[FU];
            for (; UU instanceof iu;) UU = UU._def.innerType;
            uU[FU] = UU
          }
        })), new tu({
          ...this._def,
          shape: () => uU
        })
      }
      keyof() {
        return eu(nU.objectKeys(this.shape))
      }
    }
    tu.create = (UU, uU) => new tu({
      shape: () => UU,
      unknownKeys: "strip",
      catchall: DU.create(),
      typeName: Zu.ZodObject,
      ...JU(uU)
    }), tu.strictCreate = (UU, uU) => new tu({
      shape: () => UU,
      unknownKeys: "strict",
      catchall: DU.create(),
      typeName: Zu.ZodObject,
      ...JU(uU)
    }), tu.lazycreate = (UU, uU) => new tu({
      shape: UU,
      unknownKeys: "strip",
      catchall: DU.create(),
      typeName: Zu.ZodObject,
      ...JU(uU)
    });
    class au extends SU {
      _parse(UU) {
        const {
          ctx: uU
        } = this._processInputParams(UU), FU = this._def.options;
        if (uU.common.async) return Promise.all(FU.map((async UU => {
          const FU = {
            ...uU,
            common: {
              ...uU.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await UU._parseAsync({
              data: uU.data,
              path: uU.path,
              parent: FU
            }),
            ctx: FU
          }
        }))).then((function(UU) {
          for (const uU of UU)
            if ("valid" === uU.result.status) return uU.result;
          for (const tU of UU)
            if ("NL" === tU.result.status) return uU.common.issues.push(...tU.ctx.common.issues), tU.result;
          const FU = UU.map((UU => new KU(UU.ctx.common.issues)));
          return qU(uU, {
            code: WU.invalid_union,
            unionErrors: FU
          }), vU
        }));
        {
          let UU;
          const tU = [];
          for (const gU of FU) {
            const FU = {
                ...uU,
                common: {
                  ...uU.common,
                  issues: []
                },
                parent: null
              },
              aU = gU._parseSync({
                data: uU.data,
                path: uU.path,
                parent: FU
              });
            if ("valid" === aU.status) return aU;
            "NL" !== aU.status || UU || (UU = {
              result: aU,
              ctx: FU
            }), FU.common.issues.length && tU.push(FU.common.issues)
          }
          if (UU) return uU.common.issues.push(...UU.ctx.common.issues), UU.result;
          const aU = tU.map((UU => new KU(UU)));
          return qU(uU, {
            code: WU.invalid_union,
            unionErrors: aU
          }), vU
        }
      }
      get options() {
        return this._def.options
      }
    }
    au.create = (UU, uU) => new au({
      options: UU,
      typeName: Zu.ZodUnion,
      ...JU(uU)
    });
    const gu = UU => UU instanceof xu ? gu(UU.schema) : UU instanceof vu ? gu(UU.innerType()) : UU instanceof Lu ? [UU.value] : UU instanceof bu ? UU.options : UU instanceof qu ? Object.keys(UU.enum) : UU instanceof Gu ? gu(UU._def.innerType) : UU instanceof mU ? [void 0] : UU instanceof wU ? [null] : null;
    class pu extends SU {
      _parse(UU) {
        const {
          ctx: uU
        } = this._processInputParams(UU);
        if (uU.parsedType !== AU.object) return qU(uU, {
          code: WU.invalid_type,
          expected: AU.object,
          received: uU.parsedType
        }), vU;
        const FU = this.discriminator,
          tU = uU.data[FU],
          aU = this.optionsMap.get(tU);
        return aU ? uU.common.async ? aU._parseAsync({
          data: uU.data,
          path: uU.path,
          parent: uU
        }) : aU._parseSync({
          data: uU.data,
          path: uU.path,
          parent: uU
        }) : (qU(uU, {
          code: WU.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [FU]
        }), vU)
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
      static create(UU, uU, FU) {
        const tU = new Map;
        for (const aU of uU) {
          const uU = gu(aU.shape[UU]);
          if (!uU) throw new Error(`A discriminator value for key \`${UU}\` could not be extracted from all schema options`);
          for (const FU of uU) {
            if (tU.has(FU)) throw new Error(`Discriminator property ${String(UU)} has duplicate value ${String(FU)}`);
            tU.set(FU, aU)
          }
        }
        return new pu({
          typeName: Zu.ZodDiscriminatedUnion,
          discriminator: UU,
          options: uU,
          optionsMap: tU,
          ...JU(FU)
        })
      }
    }

    function nu(UU, uU) {
      const FU = oU(UU),
        tU = oU(uU);
      if (UU === uU) return {
        valid: !0,
        data: UU
      };
      if (FU === AU.object && tU === AU.object) {
        const FU = nU.objectKeys(uU),
          tU = nU.objectKeys(UU).filter((UU => -1 !== FU.indexOf(UU))),
          aU = {
            ...UU,
            ...uU
          };
        for (const gU of tU) {
          const FU = nu(UU[gU], uU[gU]);
          if (!FU.valid) return {
            valid: !1
          };
          aU[gU] = FU.data
        }
        return {
          valid: !0,
          data: aU
        }
      }
      if (FU === AU.array && tU === AU.array) {
        if (UU.length !== uU.length) return {
          valid: !1
        };
        const FU = [];
        for (let tU = 0; tU < UU.length; tU++) {
          const aU = nu(UU[tU], uU[tU]);
          if (!aU.valid) return {
            valid: !1
          };
          FU.push(aU.data)
        }
        return {
          valid: !0,
          data: FU
        }
      }
      return FU === AU.date && tU === AU.date && +UU === +uU ? {
        valid: !0,
        data: UU
      } : {
        valid: !1
      }
    }
    class Nu extends SU {
      _parse(UU) {
        const {
          status: uU,
          ctx: FU
        } = this._processInputParams(UU), tU = (UU, tU) => {
          if (GU(UU) || GU(tU)) return vU;
          const aU = nu(UU.value, tU.value);
          return aU.valid ? ((PU(UU) || PU(tU)) && uU.NL(), {
            status: uU.value,
            value: aU.data
          }) : (qU(FU, {
            code: WU.invalid_intersection_types
          }), vU)
        };
        return FU.common.async ? Promise.all([this._def.left._parseAsync({
          data: FU.data,
          path: FU.path,
          parent: FU
        }), this._def.right._parseAsync({
          data: FU.data,
          path: FU.path,
          parent: FU
        })]).then((UU => {
          let [uU, FU] = UU;
          return tU(uU, FU)
        })) : tU(this._def.left._parseSync({
          data: FU.data,
          path: FU.path,
          parent: FU
        }), this._def.right._parseSync({
          data: FU.data,
          path: FU.path,
          parent: FU
        }))
      }
    }
    Nu.create = (UU, uU, FU) => new Nu({
      left: UU,
      right: uU,
      typeName: Zu.ZodIntersection,
      ...JU(FU)
    });
    class du extends SU {
      _parse(UU) {
        const {
          status: uU,
          ctx: FU
        } = this._processInputParams(UU);
        if (FU.parsedType !== AU.array) return qU(FU, {
          code: WU.invalid_type,
          expected: AU.array,
          received: FU.parsedType
        }), vU;
        if (FU.data.length < this._def.items.length) return qU(FU, {
          code: WU.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), vU;
        !this._def.rest && FU.data.length > this._def.items.length && (qU(FU, {
          code: WU.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), uU.NL());
        const tU = [...FU.data].map(((UU, uU) => {
          const tU = this._def.items[uU] || this._def.rest;
          return tU ? tU._parse(new cU(FU, UU, FU.path, uU)) : null
        })).filter((UU => !!UU));
        return FU.common.async ? Promise.all(tU).then((UU => CU.mergeArray(uU, UU))) : CU.mergeArray(uU, tU)
      }
      get items() {
        return this._def.items
      }
      rest(UU) {
        return new du({
          ...this._def,
          rest: UU
        })
      }
    }
    du.create = (UU, uU) => {
      if (!Array.isArray(UU)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new du({
        items: UU,
        typeName: Zu.ZodTuple,
        rest: null,
        ...JU(uU)
      })
    };
    class Au extends SU {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(UU) {
        const {
          status: uU,
          ctx: FU
        } = this._processInputParams(UU);
        if (FU.parsedType !== AU.object) return qU(FU, {
          code: WU.invalid_type,
          expected: AU.object,
          received: FU.parsedType
        }), vU;
        const tU = [],
          aU = this._def.keyType,
          gU = this._def.valueType;
        for (const pU in FU.data) tU.push({
          key: aU._parse(new cU(FU, pU, FU.path, pU)),
          value: gU._parse(new cU(FU, FU.data[pU], FU.path, pU))
        });
        return FU.common.async ? CU.mergeObjectAsync(uU, tU) : CU.mergeObjectSync(uU, tU)
      }
      get element() {
        return this._def.valueType
      }
      static create(UU, uU, FU) {
        return new Au(uU instanceof SU ? {
          keyType: UU,
          valueType: uU,
          typeName: Zu.ZodRecord,
          ...JU(FU)
        } : {
          keyType: XU.create(),
          valueType: UU,
          typeName: Zu.ZodRecord,
          ...JU(uU)
        })
      }
    }
    class ou extends SU {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(UU) {
        const {
          status: uU,
          ctx: FU
        } = this._processInputParams(UU);
        if (FU.parsedType !== AU.map) return qU(FU, {
          code: WU.invalid_type,
          expected: AU.map,
          received: FU.parsedType
        }), vU;
        const tU = this._def.keyType,
          aU = this._def.valueType,
          gU = [...FU.data.entries()].map(((UU, uU) => {
            let [gU, pU] = UU;
            return {
              key: tU._parse(new cU(FU, gU, FU.path, [uU, "key"])),
              value: aU._parse(new cU(FU, pU, FU.path, [uU, "value"]))
            }
          }));
        if (FU.common.async) {
          const UU = new Map;
          return Promise.resolve().then((async () => {
            for (const FU of gU) {
              const tU = await FU.key,
                aU = await FU.value;
              if ("aborted" === tU.status || "aborted" === aU.status) return vU;
              "NL" !== tU.status && "NL" !== aU.status || uU.NL(), UU.set(tU.value, aU.value)
            }
            return {
              status: uU.value,
              value: UU
            }
          }))
        } {
          const UU = new Map;
          for (const FU of gU) {
            const tU = FU.key,
              aU = FU.value;
            if ("aborted" === tU.status || "aborted" === aU.status) return vU;
            "NL" !== tU.status && "NL" !== aU.status || uU.NL(), UU.set(tU.value, aU.value)
          }
          return {
            status: uU.value,
            value: UU
          }
        }
      }
    }
    ou.create = (UU, uU, FU) => new ou({
      valueType: uU,
      keyType: UU,
      typeName: Zu.ZodMap,
      ...JU(FU)
    });
    class Wu extends SU {
      _parse(UU) {
        const {
          status: uU,
          ctx: FU
        } = this._processInputParams(UU);
        if (FU.parsedType !== AU.set) return qU(FU, {
          code: WU.invalid_type,
          expected: AU.set,
          received: FU.parsedType
        }), vU;
        const tU = this._def;
        null !== tU.minSize && FU.data.size < tU.minSize.value && (qU(FU, {
          code: WU.too_small,
          minimum: tU.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: tU.minSize.message
        }), uU.NL()), null !== tU.maxSize && FU.data.size > tU.maxSize.value && (qU(FU, {
          code: WU.too_big,
          maximum: tU.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: tU.maxSize.message
        }), uU.NL());
        const aU = this._def.valueType;

        function gU(UU) {
          const FU = new Set;
          for (const tU of UU) {
            if ("aborted" === tU.status) return vU;
            "NL" === tU.status && uU.NL(), FU.add(tU.value)
          }
          return {
            status: uU.value,
            value: FU
          }
        }
        const pU = [...FU.data.values()].map(((UU, uU) => aU._parse(new cU(FU, UU, FU.path, uU))));
        return FU.common.async ? Promise.all(pU).then((UU => gU(UU))) : gU(pU)
      }
      min(UU, uU) {
        return new Wu({
          ...this._def,
          minSize: {
            value: UU,
            message: yU.toString(uU)
          }
        })
      }
      max(UU, uU) {
        return new Wu({
          ...this._def,
          maxSize: {
            value: UU,
            message: yU.toString(uU)
          }
        })
      }
      size(UU, uU) {
        return this.min(UU, uU).max(UU, uU)
      }
      nonempty(UU) {
        return this.min(1, UU)
      }
    }
    Wu.create = (UU, uU) => new Wu({
      valueType: UU,
      minSize: null,
      maxSize: null,
      typeName: Zu.ZodSet,
      ...JU(uU)
    });
    class Ku extends SU {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(UU) {
        const {
          ctx: uU
        } = this._processInputParams(UU);
        if (uU.parsedType !== AU.function) return qU(uU, {
          code: WU.invalid_type,
          expected: AU.function,
          received: uU.parsedType
        }), vU;

        function FU(UU, FU) {
          return bU({
            data: UU,
            path: uU.path,
            errorMaps: [uU.common.contextualErrorMap, uU.schemaErrorMap, eU(), xU].filter((UU => !!UU)),
            issueData: {
              code: WU.invalid_arguments,
              argumentsError: FU
            }
          })
        }

        function tU(UU, FU) {
          return bU({
            data: UU,
            path: uU.path,
            errorMaps: [uU.common.contextualErrorMap, uU.schemaErrorMap, eU(), xU].filter((UU => !!UU)),
            issueData: {
              code: WU.invalid_return_type,
              returnTypeError: FU
            }
          })
        }
        const aU = {
            errorMap: uU.common.contextualErrorMap
          },
          gU = uU.data;
        if (this._def.returns instanceof Cu) {
          const UU = this;
          return sU((async function() {
            for (var uU = arguments.length, pU = new Array(uU), nU = 0; nU < uU; nU++) pU[nU] = arguments[nU];
            const NU = new KU([]),
              dU = await UU._def.args.parseAsync(pU, aU).catch((UU => {
                throw NU.addIssue(FU(pU, UU)), NU
              })),
              AU = await Reflect.apply(gU, this, dU);
            return await UU._def.returns._def.type.parseAsync(AU, aU).catch((UU => {
              throw NU.addIssue(tU(AU, UU)), NU
            }))
          }))
        } {
          const UU = this;
          return sU((function() {
            for (var uU = arguments.length, pU = new Array(uU), nU = 0; nU < uU; nU++) pU[nU] = arguments[nU];
            const NU = UU._def.args.safeParse(pU, aU);
            if (!NU.success) throw new KU([FU(pU, NU.error)]);
            const dU = Reflect.apply(gU, this, NU.data),
              AU = UU._def.returns.safeParse(dU, aU);
            if (!AU.success) throw new KU([tU(dU, AU.error)]);
            return AU.data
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
        for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
        return new Ku({
          ...this._def,
          args: du.create(uU).rest(VU.create())
        })
      }
      returns(UU) {
        return new Ku({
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
      static create(UU, uU, FU) {
        return new Ku({
          args: UU || du.create([]).rest(VU.create()),
          returns: uU || VU.create(),
          typeName: Zu.ZodFunction,
          ...JU(FU)
        })
      }
    }
    class xu extends SU {
      get schema() {
        return this._def.getter()
      }
      _parse(UU) {
        const {
          ctx: uU
        } = this._processInputParams(UU);
        return this._def.getter()._parse({
          data: uU.data,
          path: uU.path,
          parent: uU
        })
      }
    }
    xu.create = (UU, uU) => new xu({
      getter: UU,
      typeName: Zu.ZodLazy,
      ...JU(uU)
    });
    class Lu extends SU {
      _parse(UU) {
        if (UU.data !== this._def.value) {
          const uU = this._getOrReturnCtx(UU);
          return qU(uU, {
            received: uU.data,
            code: WU.invalid_literal,
            expected: this._def.value
          }), vU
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

    function eu(UU, uU) {
      return new bu({
        values: UU,
        typeName: Zu.ZodEnum,
        ...JU(uU)
      })
    }
    Lu.create = (UU, uU) => new Lu({
      value: UU,
      typeName: Zu.ZodLiteral,
      ...JU(uU)
    });
    class bu extends SU {
      _parse(UU) {
        if ("string" !== typeof UU.data) {
          const uU = this._getOrReturnCtx(UU),
            FU = this._def.values;
          return qU(uU, {
            expected: nU.joinValues(FU),
            received: uU.parsedType,
            code: WU.invalid_type
          }), vU
        }
        if (-1 === this._def.values.indexOf(UU.data)) {
          const uU = this._getOrReturnCtx(UU),
            FU = this._def.values;
          return qU(uU, {
            received: uU.data,
            code: WU.invalid_enum_value,
            options: FU
          }), vU
        }
        return sU(UU.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const UU = {};
        for (const uU of this._def.values) UU[uU] = uU;
        return UU
      }
      get Values() {
        const UU = {};
        for (const uU of this._def.values) UU[uU] = uU;
        return UU
      }
      get Enum() {
        const UU = {};
        for (const uU of this._def.values) UU[uU] = uU;
        return UU
      }
      extract(UU) {
        return bu.create(UU)
      }
      exclude(UU) {
        return bu.create(this.options.filter((uU => !UU.includes(uU))))
      }
    }
    bu.create = eu;
    class qu extends SU {
      _parse(UU) {
        const uU = nU.getValidEnumValues(this._def.values),
          FU = this._getOrReturnCtx(UU);
        if (FU.parsedType !== AU.string && FU.parsedType !== AU.number) {
          const UU = nU.objectValues(uU);
          return qU(FU, {
            expected: nU.joinValues(UU),
            received: FU.parsedType,
            code: WU.invalid_type
          }), vU
        }
        if (-1 === uU.indexOf(UU.data)) {
          const UU = nU.objectValues(uU);
          return qU(FU, {
            received: FU.data,
            code: WU.invalid_enum_value,
            options: UU
          }), vU
        }
        return sU(UU.data)
      }
      get enum() {
        return this._def.values
      }
    }
    qu.create = (UU, uU) => new qu({
      values: UU,
      typeName: Zu.ZodNativeEnum,
      ...JU(uU)
    });
    class Cu extends SU {
      unwrap() {
        return this._def.type
      }
      _parse(UU) {
        const {
          ctx: uU
        } = this._processInputParams(UU);
        if (uU.parsedType !== AU.promise && !1 === uU.common.async) return qU(uU, {
          code: WU.invalid_type,
          expected: AU.promise,
          received: uU.parsedType
        }), vU;
        const FU = uU.parsedType === AU.promise ? uU.data : Promise.resolve(uU.data);
        return sU(FU.then((UU => this._def.type.parseAsync(UU, {
          path: uU.path,
          errorMap: uU.common.contextualErrorMap
        }))))
      }
    }
    Cu.create = (UU, uU) => new Cu({
      type: UU,
      typeName: Zu.ZodPromise,
      ...JU(uU)
    });
    class vu extends SU {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === Zu.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(UU) {
        const {
          status: uU,
          ctx: FU
        } = this._processInputParams(UU), tU = this._def.effect || null, aU = {
          addIssue: UU => {
            qU(FU, UU), UU.fatal ? uU.abort() : uU.NL()
          },
          get path() {
            return FU.path
          }
        };
        if (aU.addIssue = aU.addIssue.bind(aU), "preprocess" === tU.type) {
          const UU = tU.transform(FU.data, aU);
          return FU.common.issues.length ? {
            status: "NL",
            value: FU.data
          } : FU.common.async ? Promise.resolve(UU).then((UU => this._def.schema._parseAsync({
            data: UU,
            path: FU.path,
            parent: FU
          }))) : this._def.schema._parseSync({
            data: UU,
            path: FU.path,
            parent: FU
          })
        }
        if ("refinement" === tU.type) {
          const UU = UU => {
            const uU = tU.refinement(UU, aU);
            if (FU.common.async) return Promise.resolve(uU);
            if (uU instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return UU
          };
          if (!1 === FU.common.async) {
            const tU = this._def.schema._parseSync({
              data: FU.data,
              path: FU.path,
              parent: FU
            });
            return "aborted" === tU.status ? vU : ("NL" === tU.status && uU.NL(), UU(tU.value), {
              status: uU.value,
              value: tU.value
            })
          }
          return this._def.schema._parseAsync({
            data: FU.data,
            path: FU.path,
            parent: FU
          }).then((FU => "aborted" === FU.status ? vU : ("NL" === FU.status && uU.NL(), UU(FU.value).then((() => ({
            status: uU.value,
            value: FU.value
          }))))))
        }
        if ("transform" === tU.type) {
          if (!1 === FU.common.async) {
            const UU = this._def.schema._parseSync({
              data: FU.data,
              path: FU.path,
              parent: FU
            });
            if (!hU(UU)) return UU;
            const gU = tU.transform(UU.value, aU);
            if (gU instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: uU.value,
              value: gU
            }
          }
          return this._def.schema._parseAsync({
            data: FU.data,
            path: FU.path,
            parent: FU
          }).then((UU => hU(UU) ? Promise.resolve(tU.transform(UU.value, aU)).then((UU => ({
            status: uU.value,
            value: UU
          }))) : UU))
        }
        nU.assertNever(tU)
      }
    }
    vu.create = (UU, uU, FU) => new vu({
      schema: UU,
      typeName: Zu.ZodEffects,
      effect: uU,
      ...JU(FU)
    }), vu.createWithPreprocess = (UU, uU, FU) => new vu({
      schema: uU,
      effect: {
        type: "preprocess",
        transform: UU
      },
      typeName: Zu.ZodEffects,
      ...JU(FU)
    });
    class iu extends SU {
      _parse(UU) {
        return this._getType(UU) === AU.undefined ? sU(void 0) : this._def.innerType._parse(UU)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    iu.create = (UU, uU) => new iu({
      innerType: UU,
      typeName: Zu.ZodOptional,
      ...JU(uU)
    });
    class su extends SU {
      _parse(UU) {
        return this._getType(UU) === AU.null ? sU(null) : this._def.innerType._parse(UU)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    su.create = (UU, uU) => new su({
      innerType: UU,
      typeName: Zu.ZodNullable,
      ...JU(uU)
    });
    class Gu extends SU {
      _parse(UU) {
        const {
          ctx: uU
        } = this._processInputParams(UU);
        let FU = uU.data;
        return uU.parsedType === AU.undefined && (FU = this._def.defaultValue()), this._def.innerType._parse({
          data: FU,
          path: uU.path,
          parent: uU
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    Gu.create = (UU, uU) => new Gu({
      innerType: UU,
      typeName: Zu.ZodDefault,
      defaultValue: "function" === typeof uU.default ? uU.default : () => uU.default,
      ...JU(uU)
    });
    class Pu extends SU {
      _parse(UU) {
        const {
          ctx: uU
        } = this._processInputParams(UU), FU = {
          ...uU,
          common: {
            ...uU.common,
            issues: []
          }
        }, tU = this._def.innerType._parse({
          data: FU.data,
          path: FU.path,
          parent: {
            ...FU
          }
        });
        return EU(tU) ? tU.then((UU => ({
          status: "valid",
          value: "valid" === UU.status ? UU.value : this._def.catchValue({
            get error() {
              return new KU(FU.common.issues)
            },
            input: FU.data
          })
        }))) : {
          status: "valid",
          value: "valid" === tU.status ? tU.value : this._def.catchValue({
            get error() {
              return new KU(FU.common.issues)
            },
            input: FU.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    Pu.create = (UU, uU) => new Pu({
      innerType: UU,
      typeName: Zu.ZodCatch,
      catchValue: "function" === typeof uU.catch ? uU.catch : () => uU.catch,
      ...JU(uU)
    });
    class hu extends SU {
      _parse(UU) {
        if (this._getType(UU) !== AU.nan) {
          const uU = this._getOrReturnCtx(UU);
          return qU(uU, {
            code: WU.invalid_type,
            expected: AU.nan,
            received: uU.parsedType
          }), vU
        }
        return {
          status: "valid",
          value: UU.data
        }
      }
    }
    hu.create = UU => new hu({
      typeName: Zu.ZodNaN,
      ...JU(UU)
    });
    const Eu = Symbol("zod_brand");
    class yu extends SU {
      _parse(UU) {
        const {
          ctx: uU
        } = this._processInputParams(UU), FU = uU.data;
        return this._def.type._parse({
          data: FU,
          path: uU.path,
          parent: uU
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class cu extends SU {
      _parse(UU) {
        const {
          status: uU,
          ctx: FU
        } = this._processInputParams(UU);
        if (FU.common.async) {
          return (async () => {
            const UU = await this._def.in._parseAsync({
              data: FU.data,
              path: FU.path,
              parent: FU
            });
            return "aborted" === UU.status ? vU : "NL" === UU.status ? (uU.NL(), iU(UU.value)) : this._def.out._parseAsync({
              data: UU.value,
              path: FU.path,
              parent: FU
            })
          })()
        } {
          const UU = this._def.in._parseSync({
            data: FU.data,
            path: FU.path,
            parent: FU
          });
          return "aborted" === UU.status ? vU : "NL" === UU.status ? (uU.NL(), {
            status: "NL",
            value: UU.value
          }) : this._def.out._parseSync({
            data: UU.value,
            path: FU.path,
            parent: FU
          })
        }
      }
      static create(UU, uU) {
        return new cu({
          in: UU,
          out: uU,
          typeName: Zu.ZodPipeline
        })
      }
    }
    class zu extends SU {
      _parse(UU) {
        const uU = this._def.innerType._parse(UU);
        return hU(uU) && (uU.value = Object.freeze(uU.value)), uU
      }
    }
    zu.create = (UU, uU) => new zu({
      innerType: UU,
      typeName: Zu.ZodReadonly,
      ...JU(uU)
    });
    const Ju = function(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          FU = arguments.length > 2 ? arguments[2] : void 0;
        return UU ? YU.create().superRefine(((tU, aU) => {
          var gU, pU;
          if (!UU(tU)) {
            const UU = "function" === typeof uU ? uU(tU) : "string" === typeof uU ? {
                message: uU
              } : uU,
              nU = null === (pU = null !== (gU = UU.fatal) && void 0 !== gU ? gU : FU) || void 0 === pU || pU,
              NU = "string" === typeof UU ? {
                message: UU
              } : UU;
            aU.addIssue({
              code: "custom",
              ...NU,
              fatal: nU
            })
          }
        })) : YU.create()
      },
      Su = {
        object: tu.lazycreate
      };
    var Zu;
    ! function(UU) {
      UU.ZodString = "ZodString", UU.ZodNumber = "ZodNumber", UU.ZodNaN = "ZodNaN", UU.ZodBigInt = "ZodBigInt", UU.ZodBoolean = "ZodBoolean", UU.ZodDate = "ZodDate", UU.ZodSymbol = "ZodSymbol", UU.ZodUndefined = "ZodUndefined", UU.ZodNull = "ZodNull", UU.ZodAny = "ZodAny", UU.ZodUnknown = "ZodUnknown", UU.ZodNever = "ZodNever", UU.ZodVoid = "ZodVoid", UU.ZodArray = "ZodArray", UU.ZodObject = "ZodObject", UU.ZodUnion = "ZodUnion", UU.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", UU.ZodIntersection = "ZodIntersection", UU.ZodTuple = "ZodTuple", UU.ZodRecord = "ZodRecord", UU.ZodMap = "ZodMap", UU.ZodSet = "ZodSet", UU.ZodFunction = "ZodFunction", UU.ZodLazy = "ZodLazy", UU.ZodLiteral = "ZodLiteral", UU.ZodEnum = "ZodEnum", UU.ZodEffects = "ZodEffects", UU.ZodNativeEnum = "ZodNativeEnum", UU.ZodOptional = "ZodOptional", UU.ZodNullable = "ZodNullable", UU.ZodDefault = "ZodDefault", UU.ZodCatch = "ZodCatch", UU.ZodPromise = "ZodPromise", UU.ZodBranded = "ZodBranded", UU.ZodPipeline = "ZodPipeline", UU.ZodReadonly = "ZodReadonly"
    }(Zu || (Zu = {}));
    const ju = XU.create,
      Qu = fU.create,
      ru = hu.create,
      Iu = lU.create,
      ku = OU.create,
      Bu = TU.create,
      Mu = HU.create,
      Xu = mU.create,
      Ru = wU.create,
      fu = YU.create,
      lu = VU.create,
      Ou = DU.create,
      Tu = Uu.create,
      Hu = uu.create,
      mu = tu.create,
      wu = tu.strictCreate,
      Yu = au.create,
      Vu = pu.create,
      Du = Nu.create,
      UF = du.create,
      uF = Au.create,
      FF = ou.create,
      tF = Wu.create,
      aF = Ku.create,
      gF = xu.create,
      pF = Lu.create,
      nF = bu.create,
      NF = qu.create,
      dF = Cu.create,
      AF = vu.create,
      oF = iu.create,
      WF = su.create,
      KF = vu.createWithPreprocess,
      xF = cu.create,
      LF = {
        string: UU => XU.create({
          ...UU,
          coerce: !0
        }),
        number: UU => fU.create({
          ...UU,
          coerce: !0
        }),
        boolean: UU => OU.create({
          ...UU,
          coerce: !0
        }),
        bigint: UU => lU.create({
          ...UU,
          coerce: !0
        }),
        date: UU => TU.create({
          ...UU,
          coerce: !0
        })
      },
      eF = vU;
    var bF = Object.freeze({
        __proto__: null,
        defaultErrorMap: xU,
        setErrorMap: function(UU) {
          LU = UU
        },
        getErrorMap: eU,
        makeIssue: bU,
        EMPTY_PATH: [],
        addIssueToContext: qU,
        ParseStatus: CU,
        INVALID: vU,
        DIRTY: iU,
        OK: sU,
        isAborted: GU,
        isDirty: PU,
        isValid: hU,
        isAsync: EU,
        get util() {
          return nU
        },
        get objectUtil() {
          return NU
        },
        ZodParsedType: AU,
        getParsedType: oU,
        ZodType: SU,
        ZodString: XU,
        ZodNumber: fU,
        ZodBigInt: lU,
        ZodBoolean: OU,
        ZodDate: TU,
        ZodSymbol: HU,
        ZodUndefined: mU,
        ZodNull: wU,
        ZodAny: YU,
        ZodUnknown: VU,
        ZodNever: DU,
        ZodVoid: Uu,
        ZodArray: uu,
        ZodObject: tu,
        ZodUnion: au,
        ZodDiscriminatedUnion: pu,
        ZodIntersection: Nu,
        ZodTuple: du,
        ZodRecord: Au,
        ZodMap: ou,
        ZodSet: Wu,
        ZodFunction: Ku,
        ZodLazy: xu,
        ZodLiteral: Lu,
        ZodEnum: bu,
        ZodNativeEnum: qu,
        ZodPromise: Cu,
        ZodEffects: vu,
        ZodTransformer: vu,
        ZodOptional: iu,
        ZodNullable: su,
        ZodDefault: Gu,
        ZodCatch: Pu,
        ZodNaN: hu,
        BRAND: Eu,
        ZodBranded: yu,
        ZodPipeline: cu,
        ZodReadonly: zu,
        custom: Ju,
        Schema: SU,
        ZodSchema: SU,
        late: Su,
        get ZodFirstPartyTypeKind() {
          return Zu
        },
        coerce: LF,
        any: fu,
        array: Hu,
        bigint: Iu,
        boolean: ku,
        date: Bu,
        discriminatedUnion: Vu,
        effect: AF,
        enum: nF,
        function: aF,
        instanceof: function(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${UU.name}`
          };
          return Ju((uU => uU instanceof UU), uU)
        },
        intersection: Du,
        lazy: gF,
        literal: pF,
        map: FF,
        nan: ru,
        nativeEnum: NF,
        never: Ou,
        null: Ru,
        nullable: WF,
        number: Qu,
        object: mu,
        oboolean: () => ku().optional(),
        onumber: () => Qu().optional(),
        optional: oF,
        ostring: () => ju().optional(),
        pipeline: xF,
        preprocess: KF,
        promise: dF,
        record: uF,
        set: tF,
        strictObject: wu,
        string: ju,
        symbol: Mu,
        transformer: AF,
        tuple: UF,
        undefined: Xu,
        union: Yu,
        unknown: lu,
        void: Tu,
        NEVER: eF,
        ZodIssueCode: WU,
        quotelessJson: UU => JSON.stringify(UU, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: KU
      }),
      qF = {
        exports: {}
      };
    ! function(UU) {
      var uU = function(UU) {
        var FU = 1e7,
          tU = 9007199254740992,
          aU = WU(tU),
          gU = "0123456789abcdefghijklmnopqrstuvwxyz",
          pU = "function" === typeof BigInt;

        function nU(UU, uU, FU, tU) {
          return "undefined" === typeof UU ? nU[0] : "undefined" !== typeof uU && (10 !== +uU || FU) ? OU(UU, uU, FU, tU) : YU(UU)
        }

        function NU(UU, uU) {
          this.value = UU, this.sign = uU, this.isSmall = !1
        }

        function dU(UU) {
          this.value = UU, this.sign = UU < 0, this.isSmall = !0
        }

        function AU(UU) {
          this.value = UU
        }

        function oU(UU) {
          return -tU < UU && UU < tU
        }

        function WU(UU) {
          return UU < 1e7 ? [UU] : UU < 1e14 ? [UU % 1e7, Math.floor(UU / 1e7)] : [UU % 1e7, Math.floor(UU / 1e7) % 1e7, Math.floor(UU / 1e14)]
        }

        function KU(UU) {
          xU(UU);
          var uU = UU.length;
          if (uU < 4 && JU(UU, aU) < 0) switch (uU) {
            case 0:
              return 0;
            case 1:
              return UU[0];
            case 2:
              return UU[0] + UU[1] * FU;
            default:
              return UU[0] + (UU[1] + UU[2] * FU) * FU
          }
          return UU
        }

        function xU(UU) {
          for (var uU = UU.length; 0 === UU[--uU];);
          UU.length = uU + 1
        }

        function LU(UU) {
          for (var uU = new Array(UU), FU = -1; ++FU < UU;) uU[FU] = 0;
          return uU
        }

        function eU(UU) {
          return UU > 0 ? Math.floor(UU) : Math.ceil(UU)
        }

        function bU(UU, uU) {
          var tU, aU, gU = UU.length,
            pU = uU.length,
            nU = new Array(gU),
            NU = 0,
            dU = FU;
          for (aU = 0; aU < pU; aU++) NU = (tU = UU[aU] + uU[aU] + NU) >= dU ? 1 : 0, nU[aU] = tU - NU * dU;
          for (; aU < gU;) NU = (tU = UU[aU] + NU) === dU ? 1 : 0, nU[aU++] = tU - NU * dU;
          return NU > 0 && nU.push(NU), nU
        }

        function qU(UU, uU) {
          return UU.length >= uU.length ? bU(UU, uU) : bU(uU, UU)
        }

        function CU(UU, uU) {
          var tU, aU, gU = UU.length,
            pU = new Array(gU),
            nU = FU;
          for (aU = 0; aU < gU; aU++) tU = UU[aU] - nU + uU, uU = Math.floor(tU / nU), pU[aU] = tU - uU * nU, uU += 1;
          for (; uU > 0;) pU[aU++] = uU % nU, uU = Math.floor(uU / nU);
          return pU
        }

        function vU(UU, uU) {
          var tU, aU, gU = UU.length,
            pU = uU.length,
            nU = new Array(gU),
            NU = 0,
            dU = FU;
          for (tU = 0; tU < pU; tU++)(aU = UU[tU] - NU - uU[tU]) < 0 ? (aU += dU, NU = 1) : NU = 0, nU[tU] = aU;
          for (tU = pU; tU < gU; tU++) {
            if (!((aU = UU[tU] - NU) < 0)) {
              nU[tU++] = aU;
              break
            }
            aU += dU, nU[tU] = aU
          }
          for (; tU < gU; tU++) nU[tU] = UU[tU];
          return xU(nU), nU
        }

        function iU(UU, uU, tU) {
          var aU, gU, pU = UU.length,
            nU = new Array(pU),
            AU = -uU,
            oU = FU;
          for (aU = 0; aU < pU; aU++) gU = UU[aU] + AU, AU = Math.floor(gU / oU), gU %= oU, nU[aU] = gU < 0 ? gU + oU : gU;
          return "number" === typeof(nU = KU(nU)) ? (tU && (nU = -nU), new dU(nU)) : new NU(nU, tU)
        }

        function sU(UU, uU) {
          var tU, aU, gU, pU, nU = UU.length,
            NU = uU.length,
            dU = LU(nU + NU),
            AU = FU;
          for (gU = 0; gU < nU; ++gU) {
            pU = UU[gU];
            for (var oU = 0; oU < NU; ++oU) tU = pU * uU[oU] + dU[gU + oU], aU = Math.floor(tU / AU), dU[gU + oU] = tU - aU * AU, dU[gU + oU + 1] += aU
          }
          return xU(dU), dU
        }

        function GU(UU, uU) {
          var tU, aU, gU = UU.length,
            pU = new Array(gU),
            nU = FU,
            NU = 0;
          for (aU = 0; aU < gU; aU++) tU = UU[aU] * uU + NU, NU = Math.floor(tU / nU), pU[aU] = tU - NU * nU;
          for (; NU > 0;) pU[aU++] = NU % nU, NU = Math.floor(NU / nU);
          return pU
        }

        function PU(UU, uU) {
          for (var FU = []; uU-- > 0;) FU.push(0);
          return FU.concat(UU)
        }

        function hU(UU, uU) {
          var FU = Math.max(UU.length, uU.length);
          if (FU <= 30) return sU(UU, uU);
          FU = Math.ceil(FU / 2);
          var tU = UU.slice(FU),
            aU = UU.slice(0, FU),
            gU = uU.slice(FU),
            pU = uU.slice(0, FU),
            nU = hU(aU, pU),
            NU = hU(tU, gU),
            dU = hU(qU(aU, tU), qU(pU, gU)),
            AU = qU(qU(nU, PU(vU(vU(dU, nU), NU), FU)), PU(NU, 2 * FU));
          return xU(AU), AU
        }

        function EU(UU, uU, tU) {
          return new NU(UU < FU ? GU(uU, UU) : sU(uU, WU(UU)), tU)
        }

        function yU(UU) {
          var uU, tU, aU, gU, pU = UU.length,
            nU = LU(pU + pU),
            NU = FU;
          for (aU = 0; aU < pU; aU++) {
            tU = 0 - (gU = UU[aU]) * gU;
            for (var dU = aU; dU < pU; dU++) uU = gU * UU[dU] * 2 + nU[aU + dU] + tU, tU = Math.floor(uU / NU), nU[aU + dU] = uU - tU * NU;
            nU[aU + pU] = tU
          }
          return xU(nU), nU
        }

        function cU(UU, uU) {
          var tU, aU, gU, pU, nU = UU.length,
            NU = LU(nU),
            dU = FU;
          for (gU = 0, tU = nU - 1; tU >= 0; --tU) gU = (pU = gU * dU + UU[tU]) - (aU = eU(pU / uU)) * uU, NU[tU] = 0 | aU;
          return [NU, 0 | gU]
        }

        function zU(UU, uU) {
          var tU, aU = YU(uU);
          if (pU) return [new AU(UU.value / aU.value), new AU(UU.value % aU.value)];
          var gU, oU = UU.value,
            bU = aU.value;
          if (0 === bU) throw new Error("Cannot divide by zero");
          if (UU.isSmall) return aU.isSmall ? [new dU(eU(oU / bU)), new dU(oU % bU)] : [nU[0], UU];
          if (aU.isSmall) {
            if (1 === bU) return [UU, nU[0]];
            if (-1 == bU) return [UU.Pe(), nU[0]];
            var qU = Math.abs(bU);
            if (qU < FU) {
              gU = KU((tU = cU(oU, qU))[0]);
              var CU = tU[1];
              return UU.sign && (CU = -CU), "number" === typeof gU ? (UU.sign !== aU.sign && (gU = -gU), [new dU(gU), new dU(CU)]) : [new NU(gU, UU.sign !== aU.sign), new dU(CU)]
            }
            bU = WU(qU)
          }
          var iU = JU(oU, bU);
          if (-1 === iU) return [nU[0], UU];
          if (0 === iU) return [nU[UU.sign === aU.sign ? 1 : -1], nU[0]];
          tU = oU.length + bU.length <= 200 ? function(UU, uU) {
            var tU, aU, gU, pU, nU, NU, dU, AU = UU.length,
              oU = uU.length,
              WU = FU,
              xU = LU(uU.length),
              eU = uU[oU - 1],
              bU = Math.ceil(WU / (2 * eU)),
              qU = GU(UU, bU),
              CU = GU(uU, bU);
            for (qU.length <= AU && qU.push(0), CU.push(0), eU = CU[oU - 1], aU = AU - oU; aU >= 0; aU--) {
              for (tU = WU - 1, qU[aU + oU] !== eU && (tU = Math.floor((qU[aU + oU] * WU + qU[aU + oU - 1]) / eU)), gU = 0, pU = 0, NU = CU.length, nU = 0; nU < NU; nU++) gU += tU * CU[nU], dU = Math.floor(gU / WU), pU += qU[aU + nU] - (gU - dU * WU), gU = dU, pU < 0 ? (qU[aU + nU] = pU + WU, pU = -1) : (qU[aU + nU] = pU, pU = 0);
              for (; 0 !== pU;) {
                for (tU -= 1, gU = 0, nU = 0; nU < NU; nU++)(gU += qU[aU + nU] - WU + CU[nU]) < 0 ? (qU[aU + nU] = gU + WU, gU = 0) : (qU[aU + nU] = gU, gU = 1);
                pU += gU
              }
              xU[aU] = tU
            }
            return qU = cU(qU, bU)[0], [KU(xU), KU(qU)]
          }(oU, bU) : function(UU, uU) {
            for (var tU, aU, gU, pU, nU, NU = UU.length, dU = uU.length, AU = [], oU = [], WU = FU; NU;)
              if (oU.unshift(UU[--NU]), xU(oU), JU(oU, uU) < 0) AU.push(0);
              else {
                gU = oU[(aU = oU.length) - 1] * WU + oU[aU - 2], pU = uU[dU - 1] * WU + uU[dU - 2], aU > dU && (gU = (gU + 1) * WU), tU = Math.ceil(gU / pU);
                do {
                  if (JU(nU = GU(uU, tU), oU) <= 0) break;
                  tU--
                } while (tU);
                AU.push(tU), oU = vU(oU, nU)
              } return AU.reverse(), [KU(AU), KU(oU)]
          }(oU, bU), gU = tU[0];
          var sU = UU.sign !== aU.sign,
            PU = tU[1],
            hU = UU.sign;
          return "number" === typeof gU ? (sU && (gU = -gU), gU = new dU(gU)) : gU = new NU(gU, sU), "number" === typeof PU ? (hU && (PU = -PU), PU = new dU(PU)) : PU = new NU(PU, hU), [gU, PU]
        }

        function JU(UU, uU) {
          if (UU.length !== uU.length) return UU.length > uU.length ? 1 : -1;
          for (var FU = UU.length - 1; FU >= 0; FU--)
            if (UU[FU] !== uU[FU]) return UU[FU] > uU[FU] ? 1 : -1;
          return 0
        }

        function SU(UU) {
          var uU = UU.abs();
          return !uU.isUnit() && (!!(uU.equals(2) || uU.equals(3) || uU.equals(5)) || !(uU.isEven() || uU.isDivisibleBy(3) || uU.isDivisibleBy(5)) && (!!uU.lesser(49) || void 0))
        }

        function ZU(UU, FU) {
          for (var tU, aU, gU, pU = UU.prev(), nU = pU, NU = 0; nU.isEven();) nU = nU.divide(2), NU++;
          UU: for (aU = 0; aU < FU.length; aU++)
            if (!UU.lesser(FU[aU]) && !(gU = uU(FU[aU]).modPow(nU, UU)).isUnit() && !gU.equals(pU)) {
              for (tU = NU - 1; 0 != tU; tU--) {
                if ((gU = gU.square().mod(UU)).isUnit()) return !1;
                if (gU.equals(pU)) continue UU
              }
              return !1
            }
          return !0
        }
        NU.prototype = Object.create(nU.prototype), dU.prototype = Object.create(nU.prototype), AU.prototype = Object.create(nU.prototype), NU.prototype.add = function(UU) {
          var uU = YU(UU);
          if (this.sign !== uU.sign) return this.subtract(uU.Pe());
          var FU = this.value,
            tU = uU.value;
          return uU.isSmall ? new NU(CU(FU, Math.abs(tU)), this.sign) : new NU(qU(FU, tU), this.sign)
        }, NU.prototype.plus = NU.prototype.add, dU.prototype.add = function(UU) {
          var uU = YU(UU),
            FU = this.value;
          if (FU < 0 !== uU.sign) return this.subtract(uU.Pe());
          var tU = uU.value;
          if (uU.isSmall) {
            if (oU(FU + tU)) return new dU(FU + tU);
            tU = WU(Math.abs(tU))
          }
          return new NU(CU(tU, Math.abs(FU)), FU < 0)
        }, dU.prototype.plus = dU.prototype.add, AU.prototype.add = function(UU) {
          return new AU(this.value + YU(UU).value)
        }, AU.prototype.plus = AU.prototype.add, NU.prototype.subtract = function(UU) {
          var uU = YU(UU);
          if (this.sign !== uU.sign) return this.add(uU.Pe());
          var FU = this.value,
            tU = uU.value;
          return uU.isSmall ? iU(FU, Math.abs(tU), this.sign) : function(UU, uU, FU) {
            var tU;
            return JU(UU, uU) >= 0 ? tU = vU(UU, uU) : (tU = vU(uU, UU), FU = !FU), "number" === typeof(tU = KU(tU)) ? (FU && (tU = -tU), new dU(tU)) : new NU(tU, FU)
          }(FU, tU, this.sign)
        }, NU.prototype.minus = NU.prototype.subtract, dU.prototype.subtract = function(UU) {
          var uU = YU(UU),
            FU = this.value;
          if (FU < 0 !== uU.sign) return this.add(uU.Pe());
          var tU = uU.value;
          return uU.isSmall ? new dU(FU - tU) : iU(tU, Math.abs(FU), FU >= 0)
        }, dU.prototype.minus = dU.prototype.subtract, AU.prototype.subtract = function(UU) {
          return new AU(this.value - YU(UU).value)
        }, AU.prototype.minus = AU.prototype.subtract, NU.prototype.Pe = function() {
          return new NU(this.value, !this.sign)
        }, dU.prototype.Pe = function() {
          var UU = this.sign,
            uU = new dU(-this.value);
          return uU.sign = !UU, uU
        }, AU.prototype.Pe = function() {
          return new AU(-this.value)
        }, NU.prototype.abs = function() {
          return new NU(this.value, !1)
        }, dU.prototype.abs = function() {
          return new dU(Math.abs(this.value))
        }, AU.prototype.abs = function() {
          return new AU(this.value >= 0 ? this.value : -this.value)
        }, NU.prototype.multiply = function(UU) {
          var uU, tU, aU, gU = YU(UU),
            pU = this.value,
            dU = gU.value,
            AU = this.sign !== gU.sign;
          if (gU.isSmall) {
            if (0 === dU) return nU[0];
            if (1 === dU) return this;
            if (-1 === dU) return this.Pe();
            if ((uU = Math.abs(dU)) < FU) return new NU(GU(pU, uU), AU);
            dU = WU(uU)
          }
          return tU = pU.length, aU = dU.length, new NU(-.012 * tU - .012 * aU + 15e-6 * tU * aU > 0 ? hU(pU, dU) : sU(pU, dU), AU)
        }, NU.prototype.times = NU.prototype.multiply, dU.prototype._multiplyBySmall = function(UU) {
          return oU(UU.value * this.value) ? new dU(UU.value * this.value) : EU(Math.abs(UU.value), WU(Math.abs(this.value)), this.sign !== UU.sign)
        }, NU.prototype._multiplyBySmall = function(UU) {
          return 0 === UU.value ? nU[0] : 1 === UU.value ? this : -1 === UU.value ? this.Pe() : EU(Math.abs(UU.value), this.value, this.sign !== UU.sign)
        }, dU.prototype.multiply = function(UU) {
          return YU(UU)._multiplyBySmall(this)
        }, dU.prototype.times = dU.prototype.multiply, AU.prototype.multiply = function(UU) {
          return new AU(this.value * YU(UU).value)
        }, AU.prototype.times = AU.prototype.multiply, NU.prototype.square = function() {
          return new NU(yU(this.value), !1)
        }, dU.prototype.square = function() {
          var UU = this.value * this.value;
          return oU(UU) ? new dU(UU) : new NU(yU(WU(Math.abs(this.value))), !1)
        }, AU.prototype.square = function(UU) {
          return new AU(this.value * this.value)
        }, NU.prototype.divmod = function(UU) {
          var uU = zU(this, UU);
          return {
            quotient: uU[0],
            remainder: uU[1]
          }
        }, AU.prototype.divmod = dU.prototype.divmod = NU.prototype.divmod, NU.prototype.divide = function(UU) {
          return zU(this, UU)[0]
        }, AU.prototype.over = AU.prototype.divide = function(UU) {
          return new AU(this.value / YU(UU).value)
        }, dU.prototype.over = dU.prototype.divide = NU.prototype.over = NU.prototype.divide, NU.prototype.mod = function(UU) {
          return zU(this, UU)[1]
        }, AU.prototype.mod = AU.prototype.remainder = function(UU) {
          return new AU(this.value % YU(UU).value)
        }, dU.prototype.remainder = dU.prototype.mod = NU.prototype.remainder = NU.prototype.mod, NU.prototype.pow = function(UU) {
          var uU, FU, tU, aU = YU(UU),
            gU = this.value,
            pU = aU.value;
          if (0 === pU) return nU[1];
          if (0 === gU) return nU[0];
          if (1 === gU) return nU[1];
          if (-1 === gU) return aU.isEven() ? nU[1] : nU[-1];
          if (aU.sign) return nU[0];
          if (!aU.isSmall) throw new Error("The exponent " + aU.toString() + " is too large.");
          if (this.isSmall && oU(uU = Math.pow(gU, pU))) return new dU(eU(uU));
          for (FU = this, tU = nU[1]; !0 & pU && (tU = tU.times(FU), --pU), 0 !== pU;) pU /= 2, FU = FU.square();
          return tU
        }, dU.prototype.pow = NU.prototype.pow, AU.prototype.pow = function(UU) {
          var uU = YU(UU),
            FU = this.value,
            tU = uU.value,
            aU = BigInt(0),
            gU = BigInt(1),
            pU = BigInt(2);
          if (tU === aU) return nU[1];
          if (FU === aU) return nU[0];
          if (FU === gU) return nU[1];
          if (FU === BigInt(-1)) return uU.isEven() ? nU[1] : nU[-1];
          if (uU.isNegative()) return new AU(aU);
          for (var NU = this, dU = nU[1];
            (tU & gU) === gU && (dU = dU.times(NU), --tU), tU !== aU;) tU /= pU, NU = NU.square();
          return dU
        }, NU.prototype.modPow = function(UU, uU) {
          if (UU = YU(UU), (uU = YU(uU)).isZero()) throw new Error("Cannot take modPow with modulus 0");
          var FU = nU[1],
            tU = this.mod(uU);
          for (UU.isNegative() && (UU = UU.multiply(nU[-1]), tU = tU.modInv(uU)); UU.isPositive();) {
            if (tU.isZero()) return nU[0];
            UU.isOdd() && (FU = FU.multiply(tU).mod(uU)), UU = UU.divide(2), tU = tU.square().mod(uU)
          }
          return FU
        }, AU.prototype.modPow = dU.prototype.modPow = NU.prototype.modPow, NU.prototype.compareAbs = function(UU) {
          var uU = YU(UU),
            FU = this.value,
            tU = uU.value;
          return uU.isSmall ? 1 : JU(FU, tU)
        }, dU.prototype.compareAbs = function(UU) {
          var uU = YU(UU),
            FU = Math.abs(this.value),
            tU = uU.value;
          return uU.isSmall ? FU === (tU = Math.abs(tU)) ? 0 : FU > tU ? 1 : -1 : -1
        }, AU.prototype.compareAbs = function(UU) {
          var uU = this.value,
            FU = YU(UU).value;
          return (uU = uU >= 0 ? uU : -uU) === (FU = FU >= 0 ? FU : -FU) ? 0 : uU > FU ? 1 : -1
        }, NU.prototype.compare = function(UU) {
          if (UU === 1 / 0) return -1;
          if (UU === -1 / 0) return 1;
          var uU = YU(UU),
            FU = this.value,
            tU = uU.value;
          return this.sign !== uU.sign ? uU.sign ? 1 : -1 : uU.isSmall ? this.sign ? -1 : 1 : JU(FU, tU) * (this.sign ? -1 : 1)
        }, NU.prototype.compareTo = NU.prototype.compare, dU.prototype.compare = function(UU) {
          if (UU === 1 / 0) return -1;
          if (UU === -1 / 0) return 1;
          var uU = YU(UU),
            FU = this.value,
            tU = uU.value;
          return uU.isSmall ? FU == tU ? 0 : FU > tU ? 1 : -1 : FU < 0 !== uU.sign ? FU < 0 ? -1 : 1 : FU < 0 ? 1 : -1
        }, dU.prototype.compareTo = dU.prototype.compare, AU.prototype.compare = function(UU) {
          if (UU === 1 / 0) return -1;
          if (UU === -1 / 0) return 1;
          var uU = this.value,
            FU = YU(UU).value;
          return uU === FU ? 0 : uU > FU ? 1 : -1
        }, AU.prototype.compareTo = AU.prototype.compare, NU.prototype.equals = function(UU) {
          return 0 === this.compare(UU)
        }, AU.prototype.eq = AU.prototype.equals = dU.prototype.eq = dU.prototype.equals = NU.prototype.eq = NU.prototype.equals, NU.prototype.notEquals = function(UU) {
          return 0 !== this.compare(UU)
        }, AU.prototype.neq = AU.prototype.notEquals = dU.prototype.neq = dU.prototype.notEquals = NU.prototype.neq = NU.prototype.notEquals, NU.prototype.greater = function(UU) {
          return this.compare(UU) > 0
        }, AU.prototype.gt = AU.prototype.greater = dU.prototype.gt = dU.prototype.greater = NU.prototype.gt = NU.prototype.greater, NU.prototype.lesser = function(UU) {
          return this.compare(UU) < 0
        }, AU.prototype.lt = AU.prototype.lesser = dU.prototype.lt = dU.prototype.lesser = NU.prototype.lt = NU.prototype.lesser, NU.prototype.greaterOrEquals = function(UU) {
          return this.compare(UU) >= 0
        }, AU.prototype.geq = AU.prototype.greaterOrEquals = dU.prototype.geq = dU.prototype.greaterOrEquals = NU.prototype.geq = NU.prototype.greaterOrEquals, NU.prototype.lesserOrEquals = function(UU) {
          return this.compare(UU) <= 0
        }, AU.prototype.leq = AU.prototype.lesserOrEquals = dU.prototype.leq = dU.prototype.lesserOrEquals = NU.prototype.leq = NU.prototype.lesserOrEquals, NU.prototype.isEven = function() {
          return 0 === (1 & this.value[0])
        }, dU.prototype.isEven = function() {
          return 0 === (1 & this.value)
        }, AU.prototype.isEven = function() {
          return (this.value & BigInt(1)) === BigInt(0)
        }, NU.prototype.isOdd = function() {
          return 1 === (1 & this.value[0])
        }, dU.prototype.isOdd = function() {
          return 1 === (1 & this.value)
        }, AU.prototype.isOdd = function() {
          return (this.value & BigInt(1)) === BigInt(1)
        }, NU.prototype.isPositive = function() {
          return !this.sign
        }, dU.prototype.isPositive = function() {
          return this.value > 0
        }, AU.prototype.isPositive = dU.prototype.isPositive, NU.prototype.isNegative = function() {
          return this.sign
        }, dU.prototype.isNegative = function() {
          return this.value < 0
        }, AU.prototype.isNegative = dU.prototype.isNegative, NU.prototype.isUnit = function() {
          return !1
        }, dU.prototype.isUnit = function() {
          return 1 === Math.abs(this.value)
        }, AU.prototype.isUnit = function() {
          return this.abs().value === BigInt(1)
        }, NU.prototype.isZero = function() {
          return !1
        }, dU.prototype.isZero = function() {
          return 0 === this.value
        }, AU.prototype.isZero = function() {
          return this.value === BigInt(0)
        }, NU.prototype.isDivisibleBy = function(UU) {
          var uU = YU(UU);
          return !uU.isZero() && (!!uU.isUnit() || (0 === uU.compareAbs(2) ? this.isEven() : this.mod(uU).isZero()))
        }, AU.prototype.isDivisibleBy = dU.prototype.isDivisibleBy = NU.prototype.isDivisibleBy, NU.prototype.isPrime = function(FU) {
          var tU = SU(this);
          if (tU !== UU) return tU;
          var aU = this.abs(),
            gU = aU.bitLength();
          if (gU <= 64) return ZU(aU, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
          for (var pU = Math.log(2) * gU.toJSNumber(), nU = Math.ceil(!0 === FU ? 2 * Math.pow(pU, 2) : pU), NU = [], dU = 0; dU < nU; dU++) NU.push(uU(dU + 2));
          return ZU(aU, NU)
        }, AU.prototype.isPrime = dU.prototype.isPrime = NU.prototype.isPrime, NU.prototype.isProbablePrime = function(FU, tU) {
          var aU = SU(this);
          if (aU !== UU) return aU;
          for (var gU = this.abs(), pU = FU === UU ? 5 : FU, nU = [], NU = 0; NU < pU; NU++) nU.push(uU.randBetween(2, gU.minus(2), tU));
          return ZU(gU, nU)
        }, AU.prototype.isProbablePrime = dU.prototype.isProbablePrime = NU.prototype.isProbablePrime, NU.prototype.modInv = function(UU) {
          for (var FU, tU, aU, gU = uU.zero, pU = uU.one, nU = YU(UU), NU = this.abs(); !NU.isZero();) FU = nU.divide(NU), tU = gU, aU = nU, gU = pU, nU = NU, pU = tU.subtract(FU.multiply(pU)), NU = aU.subtract(FU.multiply(NU));
          if (!nU.isUnit()) throw new Error(this.toString() + " and " + UU.toString() + " are not co-prime");
          return -1 === gU.compare(0) && (gU = gU.add(UU)), this.isNegative() ? gU.Pe() : gU
        }, AU.prototype.modInv = dU.prototype.modInv = NU.prototype.modInv, NU.prototype.next = function() {
          var UU = this.value;
          return this.sign ? iU(UU, 1, this.sign) : new NU(CU(UU, 1), this.sign)
        }, dU.prototype.next = function() {
          var UU = this.value;
          return UU + 1 < tU ? new dU(UU + 1) : new NU(aU, !1)
        }, AU.prototype.next = function() {
          return new AU(this.value + BigInt(1))
        }, NU.prototype.prev = function() {
          var UU = this.value;
          return this.sign ? new NU(CU(UU, 1), !0) : iU(UU, 1, this.sign)
        }, dU.prototype.prev = function() {
          var UU = this.value;
          return UU - 1 > -tU ? new dU(UU - 1) : new NU(aU, !0)
        }, AU.prototype.prev = function() {
          return new AU(this.value - BigInt(1))
        };
        for (var jU = [1]; 2 * jU[jU.length - 1] <= FU;) jU.push(2 * jU[jU.length - 1]);
        var QU = jU.length,
          rU = jU[QU - 1];

        function IU(UU) {
          return Math.abs(UU) <= FU
        }

        function kU(UU, FU, tU) {
          FU = YU(FU);
          for (var aU = UU.isNegative(), gU = FU.isNegative(), pU = aU ? UU.not() : UU, nU = gU ? FU.not() : FU, NU = 0, dU = 0, AU = null, oU = null, WU = []; !pU.isZero() || !nU.isZero();) NU = (AU = zU(pU, rU))[1].toJSNumber(), aU && (NU = rU - 1 - NU), dU = (oU = zU(nU, rU))[1].toJSNumber(), gU && (dU = rU - 1 - dU), pU = AU[0], nU = oU[0], WU.push(tU(NU, dU));
          for (var KU = 0 !== tU(aU ? 1 : 0, gU ? 1 : 0) ? uU(-1) : uU(0), xU = WU.length - 1; xU >= 0; xU -= 1) KU = KU.multiply(rU).add(uU(WU[xU]));
          return KU
        }
        NU.prototype.shiftLeft = function(UU) {
          var uU = YU(UU).toJSNumber();
          if (!IU(uU)) throw new Error(String(uU) + " is too large for shifting.");
          if (uU < 0) return this.shiftRight(-uU);
          var FU = this;
          if (FU.isZero()) return FU;
          for (; uU >= QU;) FU = FU.multiply(rU), uU -= QU - 1;
          return FU.multiply(jU[uU])
        }, AU.prototype.shiftLeft = dU.prototype.shiftLeft = NU.prototype.shiftLeft, NU.prototype.shiftRight = function(UU) {
          var uU, FU = YU(UU).toJSNumber();
          if (!IU(FU)) throw new Error(String(FU) + " is too large for shifting.");
          if (FU < 0) return this.shiftLeft(-FU);
          for (var tU = this; FU >= QU;) {
            if (tU.isZero() || tU.isNegative() && tU.isUnit()) return tU;
            tU = (uU = zU(tU, rU))[1].isNegative() ? uU[0].prev() : uU[0], FU -= QU - 1
          }
          return (uU = zU(tU, jU[FU]))[1].isNegative() ? uU[0].prev() : uU[0]
        }, AU.prototype.shiftRight = dU.prototype.shiftRight = NU.prototype.shiftRight, NU.prototype.not = function() {
          return this.Pe().prev()
        }, AU.prototype.not = dU.prototype.not = NU.prototype.not, NU.prototype.and = function(UU) {
          return kU(this, UU, (function(UU, uU) {
            return UU & uU
          }))
        }, AU.prototype.and = dU.prototype.and = NU.prototype.and, NU.prototype.or = function(UU) {
          return kU(this, UU, (function(UU, uU) {
            return UU | uU
          }))
        }, AU.prototype.or = dU.prototype.or = NU.prototype.or, NU.prototype.xor = function(UU) {
          return kU(this, UU, (function(UU, uU) {
            return UU ^ uU
          }))
        }, AU.prototype.xor = dU.prototype.xor = NU.prototype.xor;
        var BU = 1 << 30;

        function MU(UU) {
          var uU = UU.value,
            tU = "number" === typeof uU ? uU | BU : "bigint" === typeof uU ? uU | BigInt(BU) : uU[0] + uU[1] * FU | 1073758208;
          return tU & -tU
        }

        function XU(UU, FU) {
          if (FU.compareTo(UU) <= 0) {
            var tU = XU(UU, FU.square(FU)),
              aU = tU.p,
              gU = tU.e,
              pU = aU.multiply(FU);
            return pU.compareTo(UU) <= 0 ? {
              p: pU,
              e: 2 * gU + 1
            } : {
              p: aU,
              e: 2 * gU
            }
          }
          return {
            p: uU(1),
            e: 0
          }
        }

        function RU(UU, uU) {
          return UU = YU(UU), uU = YU(uU), UU.greater(uU) ? UU : uU
        }

        function fU(UU, uU) {
          return UU = YU(UU), uU = YU(uU), UU.lesser(uU) ? UU : uU
        }

        function lU(UU, uU) {
          if (UU = YU(UU).abs(), uU = YU(uU).abs(), UU.equals(uU)) return UU;
          if (UU.isZero()) return uU;
          if (uU.isZero()) return UU;
          for (var FU, tU, aU = nU[1]; UU.isEven() && uU.isEven();) FU = fU(MU(UU), MU(uU)), UU = UU.divide(FU), uU = uU.divide(FU), aU = aU.multiply(FU);
          for (; UU.isEven();) UU = UU.divide(MU(UU));
          do {
            for (; uU.isEven();) uU = uU.divide(MU(uU));
            UU.greater(uU) && (tU = uU, uU = UU, UU = tU), uU = uU.subtract(UU)
          } while (!uU.isZero());
          return aU.isUnit() ? UU : UU.multiply(aU)
        }
        NU.prototype.bitLength = function() {
          var UU = this;
          return UU.compareTo(uU(0)) < 0 && (UU = UU.Pe().subtract(uU(1))), 0 === UU.compareTo(uU(0)) ? uU(0) : uU(XU(UU, uU(2)).e).add(uU(1))
        }, AU.prototype.bitLength = dU.prototype.bitLength = NU.prototype.bitLength;
        var OU = function(UU, uU, FU, tU) {
          FU = FU || gU, UU = String(UU), tU || (UU = UU.toLowerCase(), FU = FU.toLowerCase());
          var aU, pU = UU.length,
            nU = Math.abs(uU),
            NU = {};
          for (aU = 0; aU < FU.length; aU++) NU[FU[aU]] = aU;
          for (aU = 0; aU < pU; aU++) {
            if ("-" !== (oU = UU[aU]) && (oU in NU && NU[oU] >= nU)) {
              if ("1" === oU && 1 === nU) continue;
              throw new Error(oU + " is not a valid digit in base " + uU + ".")
            }
          }
          uU = YU(uU);
          var dU = [],
            AU = "-" === UU[0];
          for (aU = AU ? 1 : 0; aU < UU.length; aU++) {
            var oU;
            if ((oU = UU[aU]) in NU) dU.push(YU(NU[oU]));
            else {
              if ("<" !== oU) throw new Error(oU + " is not a valid character");
              var WU = aU;
              do {
                aU++
              } while (">" !== UU[aU] && aU < UU.length);
              dU.push(YU(UU.slice(WU + 1, aU)))
            }
          }
          return TU(dU, uU, AU)
        };

        function TU(UU, uU, FU) {
          var tU, aU = nU[0],
            gU = nU[1];
          for (tU = UU.length - 1; tU >= 0; tU--) aU = aU.add(UU[tU].times(gU)), gU = gU.times(uU);
          return FU ? aU.Pe() : aU
        }

        function HU(UU, FU) {
          if ((FU = uU(FU)).isZero()) {
            if (UU.isZero()) return {
              value: [0],
              isNegative: !1
            };
            throw new Error("Cannot convert nonzero numbers to base 0.")
          }
          if (FU.equals(-1)) {
            if (UU.isZero()) return {
              value: [0],
              isNegative: !1
            };
            if (UU.isNegative()) return {
              value: [].concat.apply([], Array.apply(null, Array(-UU.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
              isNegative: !1
            };
            var tU = Array.apply(null, Array(UU.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
            return tU.unshift([1]), {
              value: [].concat.apply([], tU),
              isNegative: !1
            }
          }
          var aU = !1;
          if (UU.isNegative() && FU.isPositive() && (aU = !0, UU = UU.abs()), FU.isUnit()) return UU.isZero() ? {
            value: [0],
            isNegative: !1
          } : {
            value: Array.apply(null, Array(UU.toJSNumber())).map(Number.prototype.valueOf, 1),
            isNegative: aU
          };
          for (var gU, pU = [], nU = UU; nU.isNegative() || nU.compareAbs(FU) >= 0;) {
            gU = nU.divmod(FU), nU = gU.quotient;
            var NU = gU.remainder;
            NU.isNegative() && (NU = FU.minus(NU).abs(), nU = nU.next()), pU.push(NU.toJSNumber())
          }
          return pU.push(nU.toJSNumber()), {
            value: pU.reverse(),
            isNegative: aU
          }
        }

        function mU(UU, uU, FU) {
          var tU = HU(UU, uU);
          return (tU.isNegative ? "-" : "") + tU.value.map((function(UU) {
            return function(UU, uU) {
              return UU < (uU = uU || gU).length ? uU[UU] : "<" + UU + ">"
            }(UU, FU)
          })).join("")
        }

        function wU(UU) {
          if (oU(+UU)) {
            var uU = +UU;
            if (uU === eU(uU)) return pU ? new AU(BigInt(uU)) : new dU(uU);
            throw new Error("Invalid integer: " + UU)
          }
          var FU = "-" === UU[0];
          FU && (UU = UU.slice(1));
          var tU = UU.split(/e/i);
          if (tU.length > 2) throw new Error("Invalid integer: " + tU.join("e"));
          if (2 === tU.length) {
            var aU = tU[1];
            if ("+" === aU[0] && (aU = aU.slice(1)), (aU = +aU) !== eU(aU) || !oU(aU)) throw new Error("Invalid integer: " + aU + " is not a valid exponent.");
            var gU = tU[0],
              nU = gU.indexOf(".");
            if (nU >= 0 && (aU -= gU.length - nU - 1, gU = gU.slice(0, nU) + gU.slice(nU + 1)), aU < 0) throw new Error("Cannot include negative exponent part for integers");
            UU = gU += new Array(aU + 1).join("0")
          }
          if (!/^([0-9][0-9]*)$/.test(UU)) throw new Error("Invalid integer: " + UU);
          if (pU) return new AU(BigInt(FU ? "-" + UU : UU));
          for (var WU = [], KU = UU.length, LU = KU - 7; KU > 0;) WU.push(+UU.slice(LU, KU)), (LU -= 7) < 0 && (LU = 0), KU -= 7;
          return xU(WU), new NU(WU, FU)
        }

        function YU(UU) {
          return "number" === typeof UU ? function(UU) {
            if (pU) return new AU(BigInt(UU));
            if (oU(UU)) {
              if (UU !== eU(UU)) throw new Error(UU + " is not an integer.");
              return new dU(UU)
            }
            return wU(UU.toString())
          }(UU) : "string" === typeof UU ? wU(UU) : "bigint" === typeof UU ? new AU(UU) : UU
        }
        NU.prototype.toArray = function(UU) {
          return HU(this, UU)
        }, dU.prototype.toArray = function(UU) {
          return HU(this, UU)
        }, AU.prototype.toArray = function(UU) {
          return HU(this, UU)
        }, NU.prototype.toString = function(uU, FU) {
          if (uU === UU && (uU = 10), 10 !== uU) return mU(this, uU, FU);
          for (var tU, aU = this.value, gU = aU.length, pU = String(aU[--gU]); --gU >= 0;) tU = String(aU[gU]), pU += "0000000".slice(tU.length) + tU;
          return (this.sign ? "-" : "") + pU
        }, dU.prototype.toString = function(uU, FU) {
          return uU === UU && (uU = 10), 10 != uU ? mU(this, uU, FU) : String(this.value)
        }, AU.prototype.toString = dU.prototype.toString, AU.prototype.toJSON = NU.prototype.toJSON = dU.prototype.toJSON = function() {
          return this.toString()
        }, NU.prototype.valueOf = function() {
          return parseInt(this.toString(), 10)
        }, NU.prototype.toJSNumber = NU.prototype.valueOf, dU.prototype.valueOf = function() {
          return this.value
        }, dU.prototype.toJSNumber = dU.prototype.valueOf, AU.prototype.valueOf = AU.prototype.toJSNumber = function() {
          return parseInt(this.toString(), 10)
        };
        for (var VU = 0; VU < 1e3; VU++) nU[VU] = YU(VU), VU > 0 && (nU[-VU] = YU(-VU));
        return nU.one = nU[1], nU.zero = nU[0], nU.minusOne = nU[-1], nU.max = RU, nU.min = fU, nU.gcd = lU, nU.lcm = function(UU, uU) {
          return UU = YU(UU).abs(), uU = YU(uU).abs(), UU.divide(lU(UU, uU)).multiply(uU)
        }, nU.isInstance = function(UU) {
          return UU instanceof NU || UU instanceof dU || UU instanceof AU
        }, nU.randBetween = function(UU, uU, tU) {
          UU = YU(UU), uU = YU(uU);
          var aU = tU || Math.random,
            gU = fU(UU, uU),
            pU = RU(UU, uU).subtract(gU).add(1);
          if (pU.isSmall) return gU.add(Math.floor(aU() * pU));
          for (var NU = HU(pU, FU).value, dU = [], AU = !0, oU = 0; oU < NU.length; oU++) {
            var WU = AU ? NU[oU] : FU,
              KU = eU(aU() * WU);
            dU.push(KU), KU < WU && (AU = !1)
          }
          return gU.add(nU.Ao(dU, FU, !1))
        }, nU.Ao = function(UU, uU, FU) {
          return TU(UU.map(YU), YU(uU || 10), FU)
        }, nU
      }();
      UU.hasOwnProperty("exports") && (UU.exports = uU)
    }(qF);
    var CF = gU(qF.exports);

    function vF(UU, uU, FU) {
      let tU = 0;
      for (let aU = 0; aU < FU; aU++) {
        const FU = UU[uU + aU];
        if (void 0 === FU) break;
        tU += FU * 16 ** aU
      }
      return tU
    }

    function iF(UU) {
      const uU = [];
      for (let FU = 0; FU < UU.length; FU++) {
        let tU = Number(UU[FU]);
        for (let UU = 0; tU || UU < uU.length; UU++) tU += 10 * (uU[UU] || 0), uU[UU] = tU % 16, tU = (tU - uU[UU]) / 16
      }
      return uU
    }
    class sF {
      static fromString(UU) {
        return new sF(function(UU) {
          const uU = iF(UU),
            FU = Array(4);
          for (let tU = 0; tU < 4; tU++) FU[3 - tU] = vF(uU, 4 * tU, 4);
          return FU
        }(UU), UU)
      }
      static fromBit(UU) {
        const uU = Array(4),
          FU = Math.floor(UU / 16);
        for (let tU = 0; tU < 4; tU++) uU[3 - tU] = tU === FU ? 1 << UU - 16 * FU : 0;
        return new sF(uU)
      }
      constructor(UU, uU) {
        this.parts = UU, this.str = uU
      }
      and(UU) {
        let {
          parts: uU
        } = UU;
        return new sF(this.parts.map(((UU, FU) => UU & uU[FU])))
      }
      or(UU) {
        let {
          parts: uU
        } = UU;
        return new sF(this.parts.map(((UU, FU) => UU | uU[FU])))
      }
      xor(UU) {
        let {
          parts: uU
        } = UU;
        return new sF(this.parts.map(((UU, FU) => UU ^ uU[FU])))
      }
      not() {
        return new sF(this.parts.map((UU => ~UU)))
      }
      equals(UU) {
        let {
          parts: uU
        } = UU;
        return this.parts.every(((UU, FU) => UU === uU[FU]))
      }
      toString() {
        if (null != this.str) return this.str;
        const UU = new Array(16);
        return this.parts.forEach(((uU, FU) => {
          const tU = iF(uU.toString());
          for (let aU = 0; aU < 4; aU++) UU[aU + 4 * FU] = tU[3 - aU] || 0
        })), this.str = CF.Ao(UU, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const GF = function() {
      try {
        return BigInt, !0
      } catch (UU) {
        return !1
      }
    }();
    GF && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const PF = {},
      hF = GF ? function(UU) {
        return BigInt(UU)
      } : function(UU) {
        return UU instanceof sF ? UU : ("number" === typeof UU && (UU = UU.toString()), null != PF[UU] || (PF[UU] = sF.fromString(UU)), PF[UU])
      },
      EF = hF(0),
      yF = GF ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EF) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EF)
      } : function() {
        let UU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EF;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EF).and(UU)
      },
      cF = GF ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EF) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EF)
      } : function() {
        let UU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EF;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EF).or(UU)
      },
      zF = GF ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EF) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EF)
      } : function() {
        let UU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EF;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EF).xor(UU)
      },
      JF = GF ? function(UU, uU) {
        return UU === uU
      } : function(UU, uU) {
        return null == UU || null == uU ? UU == uU : UU.equals(uU)
      };
    var SF, ZF, jF, QF, rF = {
      combine: function() {
        let UU = arguments.length <= 0 ? void 0 : arguments[0];
        for (let uU = 1; uU < arguments.length; uU++) UU = cF(UU, uU < 0 || arguments.length <= uU ? void 0 : arguments[uU]);
        return UU
      },
      add: function(UU, uU) {
        return uU === EF ? UU : cF(UU, uU)
      },
      remove: function(UU, uU) {
        return uU === EF ? UU : zF(UU, yF(UU, uU))
      },
      filter: yF,
      invert: GF ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EF)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EF).not()
      },
      has: function(UU, uU) {
        return JF(yF(UU, uU), uU)
      },
      hasAny: function(UU, uU) {
        return !JF(yF(UU, uU), EF)
      },
      equals: JF,
      deserialize: hF,
      getFlag: GF ? function(UU) {
        return BigInt(1) << BigInt(UU)
      } : function(UU) {
        return sF.fromBit(UU)
      }
    };
    ! function(UU) {
      UU[UU.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", UU[UU.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", UU[UU.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", UU[UU.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", UU[UU.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", UU[UU.RATELIMITED = 4002] = "RATELIMITED", UU[UU.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", UU[UU.INVALID_VERSION = 4004] = "INVALID_VERSION", UU[UU.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(SF || (SF = {})),
    function(UU) {
      UU[UU.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", UU[UU.INVALID_COMMAND = 4002] = "INVALID_COMMAND", UU[UU.INVALID_EVENT = 4004] = "INVALID_EVENT", UU[UU.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS"
    }(ZF || (ZF = {})),
    function(UU) {
      UU.LANDSCAPE = "landscape", UU.PORTRAIT = "portrait"
    }(jF || (jF = {})),
    function(UU) {
      UU.MOBILE = "mobile", UU.DESKTOP = "desktop"
    }(QF || (QF = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: rF.getFlag(0),
      ADMINISTRATOR: rF.getFlag(3)
    });

    function IF(UU) {
      return KF((uU => {
        var FU;
        const [tU] = null !== (FU = Object.entries(UU).find((UU => {
          let [, FU] = UU;
          return FU === uU
        }))) && void 0 !== FU ? FU : [];
        return null != uU && void 0 === tU ? UU.UNHANDLED : uU
      }), ju().or(Qu()))
    }
    const kF = bF.object({
        image_url: bF.string()
      }),
      BF = bF.object({
        mediaUrl: bF.string().max(1024)
      }),
      MF = bF.object({
        access_token: bF.union([bF.string(), bF.null()]).optional()
      }),
      XF = bF.object({
        access_token: bF.string(),
        user: bF.object({
          username: bF.string(),
          discriminator: bF.string(),
          id: bF.string(),
          avatar: bF.union([bF.string(), bF.null()]).optional(),
          public_flags: bF.number(),
          global_name: bF.union([bF.string(), bF.null()]).optional()
        }),
        scopes: bF.array(function(UU) {
          const uU = Ju().transform((uU => {
            const FU = UU.safeParse(uU);
            return FU.success ? FU.data : UU._def.defaultValue()
          }));
          return uU.overlayType = UU, uU
        }(bF.enum(["identify", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "gdm.join", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "bot", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.update", "applications.commands.permissions.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "relationships.read", "voice", "dm_channels.read", "role_connections.write"]).or(bF.literal(-1)).default(-1))),
        expires: bF.string(),
        application: bF.object({
          description: bF.string(),
          icon: bF.union([bF.string(), bF.null()]).optional(),
          id: bF.string(),
          rpc_origins: bF.array(bF.string()).optional(),
          name: bF.string()
        })
      }),
      RF = bF.object({
        participants: bF.array(bF.object({
          id: bF.string(),
          username: bF.string(),
          global_name: bF.union([bF.string(), bF.null()]).optional(),
          discriminator: bF.string(),
          avatar: bF.union([bF.string(), bF.null()]).optional(),
          flags: bF.number(),
          bot: bF.boolean(),
          avatar_decoration_data: bF.union([bF.object({
            asset: bF.string(),
            skuId: bF.string().optional()
          }), bF.null()]).optional(),
          premium_type: bF.union([bF.number(), bF.null()]).optional(),
          nickname: bF.string().optional()
        }))
      });
    var fF;
    ! function(UU) {
      UU.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", UU.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", UU.AUTHENTICATE = "AUTHENTICATE", UU.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS"
    }(fF || (fF = {}));
    const lF = bF.object({}).optional().nullable(),
      OF = bF.void(),
      TF = {
        [fF.INITIATE_IMAGE_UPLOAD]: {
          request: OF,
          response: kF
        },
        [fF.OPEN_SHARE_MOMENT_DIALOG]: {
          request: BF,
          response: lF
        },
        [fF.AUTHENTICATE]: {
          request: MF,
          response: XF
        },
        [fF.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: OF,
          response: RF
        }
      },
      HF = "DISPATCH";
    var mF;
    ! function(UU) {
      UU.AUTHORIZE = "AUTHORIZE", UU.AUTHENTICATE = "AUTHENTICATE", UU.GET_GUILDS = "GET_GUILDS", UU.GET_GUILD = "GET_GUILD", UU.GET_CHANNEL = "GET_CHANNEL", UU.GET_CHANNELS = "GET_CHANNELS", UU.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", UU.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", UU.SUBSCRIBE = "SUBSCRIBE", UU.UNSUBSCRIBE = "UNSUBSCRIBE", UU.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", UU.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", UU.SET_ACTIVITY = "SET_ACTIVITY", UU.GET_SKUS = "GET_SKUS", UU.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", UU.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", UU.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", UU.START_PURCHASE = "START_PURCHASE", UU.SET_CONFIG = "SET_CONFIG", UU.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", UU.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", UU.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", UU.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", UU.CAPTURE_LOG = "CAPTURE_LOG", UU.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", UU.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", UU.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", UU.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", UU.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", UU.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", UU.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS"
    }(mF || (mF = {}));
    const wF = mu({
        cmd: ju(),
        data: lu(),
        evt: Ru(),
        nonce: ju()
      }).passthrough(),
      YF = (IF(Object.assign(Object.assign({}, XF.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), mu({
        id: ju(),
        username: ju(),
        discriminator: ju(),
        global_name: ju().optional().nullable(),
        avatar: ju().optional().nullable(),
        avatar_decoration_data: mu({
          asset: ju(),
          sku_id: ju().optional()
        }).nullable(),
        bot: ku(),
        flags: Qu().optional().nullable(),
        premium_type: Qu().optional().nullable()
      })),
      VF = mu({
        user: YF,
        nick: ju().optional().nullable(),
        roles: Hu(ju()),
        joined_at: ju(),
        deaf: ku(),
        mute: ku()
      }),
      DF = mu({
        id: ju(),
        name: ju().optional().nullable(),
        roles: Hu(ju()).optional().nullable(),
        user: YF.optional().nullable(),
        require_colons: ku().optional().nullable(),
        managed: ku().optional().nullable(),
        animated: ku().optional().nullable(),
        available: ku().optional().nullable()
      }),
      Ut = mu({
        mute: ku(),
        deaf: ku(),
        self_mute: ku(),
        self_deaf: ku(),
        suppress: ku()
      }),
      ut = mu({
        mute: ku(),
        nick: ju(),
        user: YF,
        voice_state: Ut,
        volume: Qu()
      }),
      Ft = IF({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      tt = mu({
        name: ju(),
        type: Qu(),
        url: ju().optional().nullable(),
        created_at: Qu().optional().nullable(),
        timestamps: mu({
          start: Qu(),
          end: Qu()
        }).partial().optional().nullable(),
        application_id: ju().optional().nullable(),
        details: ju().optional().nullable(),
        state: ju().optional().nullable(),
        emoji: DF.optional().nullable(),
        party: mu({
          id: ju().optional().nullable(),
          size: Hu(Qu()).optional().nullable()
        }).optional().nullable(),
        assets: mu({
          large_image: ju().nullable(),
          large_text: ju().nullable(),
          small_image: ju().nullable(),
          small_text: ju().nullable()
        }).partial().optional().nullable(),
        secrets: mu({
          join: ju(),
          match: ju()
        }).partial().optional().nullable(),
        instance: ku().optional().nullable(),
        flags: Qu().optional().nullable()
      }),
      gt = mu({
        id: ju(),
        type: IF({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: ju(),
        deny: ju()
      }),
      pt = {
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
      nt = mu({
        id: ju(),
        type: IF(pt),
        guild_id: ju().optional().nullable(),
        position: Qu().optional().nullable(),
        permission_overwrites: Hu(gt).optional().nullable(),
        name: ju().optional().nullable(),
        topic: ju().optional().nullable(),
        nsfw: ku().optional().nullable(),
        last_message_id: ju().optional().nullable(),
        bitrate: Qu().optional().nullable(),
        user_limit: Qu().optional().nullable(),
        rate_limit_per_user: Qu().optional().nullable(),
        recipients: Hu(YF).optional().nullable(),
        icon: ju().optional().nullable(),
        owner_id: ju().optional().nullable(),
        application_id: ju().optional().nullable(),
        parent_id: ju().optional().nullable(),
        last_pin_timestamp: ju().optional().nullable()
      }),
      Nt = mu({
        user: YF,
        guild_id: ju(),
        status: Ft,
        activities: Hu(tt),
        client_status: mu({
          desktop: Ft,
          mobile: Ft,
          web: Ft
        }).partial()
      }),
      dt = mu({
        id: ju(),
        name: ju(),
        color: Qu(),
        hoist: ku(),
        position: Qu(),
        permissions: ju(),
        managed: ku(),
        mentionable: ku()
      }),
      At = (mu({
        id: ju(),
        name: ju(),
        owner_id: ju(),
        icon: ju().nullable(),
        icon_hash: ju().optional().nullable(),
        splash: ju().nullable(),
        discovery_splash: ju().nullable(),
        owner: ku().optional().nullable(),
        permissions: ju().optional().nullable(),
        region: ju(),
        afk_channel_id: ju().nullable(),
        afk_timeout: Qu(),
        widget_enabled: ku().optional().nullable(),
        widget_channel_id: ju().optional().nullable(),
        verification_level: Qu(),
        default_message_notifications: Qu(),
        explicit_content_filter: Qu(),
        roles: Hu(dt),
        emojis: Hu(DF),
        features: Hu(ju()),
        mfa_level: Qu(),
        application_id: ju().nullable(),
        system_channel_id: ju().nullable(),
        system_channel_flags: Qu(),
        rules_channel_id: ju().nullable(),
        joined_at: ju().optional().nullable(),
        large: ku().optional().nullable(),
        unavailable: ku().optional().nullable(),
        member_count: Qu().optional().nullable(),
        voice_states: Hu(Ut).optional().nullable(),
        members: Hu(VF).optional().nullable(),
        channels: Hu(nt).optional().nullable(),
        presences: Hu(Nt).optional().nullable(),
        max_presences: Qu().optional().nullable(),
        max_members: Qu().optional().nullable(),
        vanity_url_code: ju().nullable(),
        description: ju().nullable(),
        banner: ju().nullable(),
        premium_tier: Qu(),
        premium_subscription_count: Qu().optional().nullable(),
        preferred_locale: ju(),
        public_updates_channel_id: ju().nullable(),
        max_video_channel_users: Qu().optional().nullable(),
        approximate_member_count: Qu().optional().nullable(),
        approximate_presence_count: Qu().optional().nullable()
      }), mu({
        id: ju(),
        guild_id: ju(),
        type: Qu(),
        name: ju()
      })),
      ot = mu({
        id: ju(),
        filename: ju(),
        size: Qu(),
        url: ju(),
        proxy_url: ju(),
        height: Qu().optional().nullable(),
        width: Qu().optional().nullable()
      }),
      Wt = mu({
        text: ju(),
        icon_url: ju().optional().nullable(),
        proxy_icon_url: ju().optional().nullable()
      }),
      Kt = mu({
        url: ju().optional().nullable(),
        proxy_url: ju().optional().nullable(),
        height: Qu().optional().nullable(),
        width: Qu().optional().nullable()
      }),
      xt = Kt.omit({
        proxy_url: !0
      }),
      Lt = mu({
        name: ju().optional().nullable(),
        url: ju().optional().nullable()
      }),
      et = mu({
        name: ju().optional().nullable(),
        url: ju().optional().nullable(),
        icon_url: ju().optional().nullable(),
        proxy_icon_url: ju().optional().nullable()
      }),
      bt = mu({
        name: ju(),
        value: ju(),
        inline: ku()
      }),
      qt = mu({
        title: ju().optional().nullable(),
        type: ju().optional().nullable(),
        description: ju().optional().nullable(),
        url: ju().optional().nullable(),
        timestamp: ju().optional().nullable(),
        color: Qu().optional().nullable(),
        footer: Wt.optional().nullable(),
        image: Kt.optional().nullable(),
        thumbnail: Kt.optional().nullable(),
        video: xt.optional().nullable(),
        provider: Lt.optional().nullable(),
        author: et.optional().nullable(),
        fields: Hu(bt).optional().nullable()
      }),
      Ct = mu({
        count: Qu(),
        me: ku(),
        emoji: DF
      }),
      vt = mu({
        type: Qu(),
        party_id: ju().optional().nullable()
      }),
      it = mu({
        id: ju(),
        cover_image: ju().optional().nullable(),
        description: ju(),
        icon: ju().optional().nullable(),
        name: ju()
      }),
      st = mu({
        message_id: ju().optional().nullable(),
        channel_id: ju().optional().nullable(),
        guild_id: ju().optional().nullable()
      }),
      Gt = mu({
        id: ju(),
        channel_id: ju(),
        guild_id: ju().optional().nullable(),
        author: YF.optional().nullable(),
        member: VF.optional().nullable(),
        content: ju(),
        timestamp: ju(),
        edited_timestamp: ju().optional().nullable(),
        tts: ku(),
        mention_everyone: ku(),
        mentions: Hu(YF),
        mention_roles: Hu(ju()),
        mention_channels: Hu(At),
        attachments: Hu(ot),
        embeds: Hu(qt),
        reactions: Hu(Ct).optional().nullable(),
        nonce: Yu([ju(), Qu()]).optional().nullable(),
        pinned: ku(),
        webhook_id: ju().optional().nullable(),
        type: Qu(),
        activity: vt.optional().nullable(),
        application: it.optional().nullable(),
        message_reference: st.optional().nullable(),
        flags: Qu().optional().nullable(),
        stickers: Hu(lu()).optional().nullable(),
        referenced_message: lu().optional().nullable()
      }),
      Pt = mu({
        id: ju(),
        name: ju()
      }),
      ht = mu({
        type: IF({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: Qu(),
        name: ju()
      }),
      Et = mu({
        type: IF({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: ku(),
        threshold: Qu(),
        shortcut: Hu(ht),
        delay: Qu()
      }),
      yt = mu({
        device_id: ju(),
        volume: Qu(),
        available_devices: Hu(Pt)
      }),
      ct = (mu({
        type: IF({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: ju(),
        vendor: mu({
          name: ju(),
          url: ju()
        }),
        model: mu({
          name: ju(),
          url: ju()
        }),
        related: Hu(ju()),
        echo_cancellation: ku().optional().nullable(),
        noise_suppression: ku().optional().nullable(),
        automatic_gain_control: ku().optional().nullable(),
        hardware_mute: ku().optional().nullable()
      }), mu({
        id: ju(),
        name: ju(),
        type: IF({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: mu({
          amount: Qu(),
          currency: ju()
        }),
        application_id: ju(),
        flags: Qu(),
        release_date: ju().nullable()
      })),
      zt = mu({
        id: ju(),
        sku_id: ju(),
        application_id: ju(),
        user_id: ju(),
        gift_code_flags: Qu(),
        type: IF({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: ju().optional().nullable(),
        branches: Hu(ju()).optional().nullable(),
        starts_at: ju().optional().nullable(),
        ends_at: ju().optional().nullable(),
        parent_id: ju().optional().nullable(),
        consumed: ku().optional().nullable(),
        deleted: ku().optional().nullable(),
        gift_code_batch_id: ju().optional().nullable()
      }),
      Jt = (IF({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), IF({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      St = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      Zt = (IF(St), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      jt = (IF(Zt), "ERROR");
    var Qt;
    ! function(UU) {
      UU.READY = "READY", UU.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", UU.SPEAKING_START = "SPEAKING_START", UU.SPEAKING_STOP = "SPEAKING_STOP", UU.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", UU.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", UU.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", UU.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", UU.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", UU.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE"
    }(Qt || (Qt = {}));
    const rt = wF.extend({
        evt: NF(Qt),
        nonce: ju().nullable(),
        cmd: pF(HF),
        data: mu({}).passthrough()
      }),
      It = wF.extend({
        evt: pF(jt),
        data: mu({
          code: Qu(),
          message: ju().optional()
        }).passthrough(),
        cmd: NF(mF),
        nonce: ju().nullable()
      }),
      kt = rt.extend({
        evt: ju()
      }),
      Bt = Yu([rt, kt, It]);
    const Mt = {
      [Qt.READY]: {
        payload: rt.extend({
          evt: pF(Qt.READY),
          data: mu({
            v: Qu(),
            config: mu({
              cdn_host: ju().optional(),
              api_endpoint: ju(),
              environment: ju()
            }),
            user: mu({
              id: ju(),
              username: ju(),
              discriminator: ju(),
              avatar: ju().optional()
            }).optional()
          })
        })
      },
      [Qt.VOICE_STATE_UPDATE]: {
        payload: rt.extend({
          evt: pF(Qt.VOICE_STATE_UPDATE),
          data: ut
        }),
        subscribeArgs: mu({
          channel_id: ju()
        })
      },
      [Qt.SPEAKING_START]: {
        payload: rt.extend({
          evt: pF(Qt.SPEAKING_START),
          data: mu({
            lobby_id: ju().optional(),
            channel_id: ju().optional(),
            user_id: ju()
          })
        }),
        subscribeArgs: mu({
          lobby_id: ju().nullable().optional(),
          channel_id: ju().nullable().optional()
        })
      },
      [Qt.SPEAKING_STOP]: {
        payload: rt.extend({
          evt: pF(Qt.SPEAKING_STOP),
          data: mu({
            lobby_id: ju().optional(),
            channel_id: ju().optional(),
            user_id: ju()
          })
        }),
        subscribeArgs: mu({
          lobby_id: ju().nullable().optional(),
          channel_id: ju().nullable().optional()
        })
      },
      [Qt.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: rt.extend({
          evt: pF(Qt.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: mu({
            layout_mode: IF(Zt)
          })
        })
      },
      [Qt.ORIENTATION_UPDATE]: {
        payload: rt.extend({
          evt: pF(Qt.ORIENTATION_UPDATE),
          data: mu({
            screen_orientation: IF(St),
            orientation: NF(jF)
          })
        })
      },
      [Qt.CURRENT_USER_UPDATE]: {
        payload: rt.extend({
          evt: pF(Qt.CURRENT_USER_UPDATE),
          data: YF
        })
      },
      [Qt.ENTITLEMENT_CREATE]: {
        payload: rt.extend({
          evt: pF(Qt.ENTITLEMENT_CREATE),
          data: mu({
            entitlement: zt
          })
        })
      },
      [Qt.THERMAL_STATE_UPDATE]: {
        payload: rt.extend({
          evt: pF(Qt.THERMAL_STATE_UPDATE),
          data: mu({
            thermal_state: Jt
          })
        })
      },
      [Qt.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: rt.extend({
          evt: pF(Qt.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: mu({
            participants: RF.shape.participants
          })
        })
      }
    };
    const Xt = mu({}).nullable(),
      Rt = mu({
        code: ju()
      }),
      ft = mu({
        guilds: Hu(mu({
          id: ju(),
          name: ju()
        }))
      }),
      lt = mu({
        id: ju(),
        name: ju(),
        icon_url: ju().optional(),
        members: Hu(VF)
      }),
      Ot = mu({
        id: ju(),
        type: IF(pt),
        guild_id: ju().optional().nullable(),
        name: ju().optional().nullable(),
        topic: ju().optional().nullable(),
        bitrate: Qu().optional().nullable(),
        user_limit: Qu().optional().nullable(),
        position: Qu().optional().nullable(),
        voice_states: Hu(ut),
        messages: Hu(Gt)
      }),
      Tt = mu({
        channels: Hu(nt)
      }),
      Ht = (Ot.nullable(), Ot.nullable()),
      mt = Ot.nullable(),
      wt = (mu({
        input: yt,
        output: yt,
        mode: Et,
        automatic_gain_control: ku(),
        echo_cancellation: ku(),
        noise_suppression: ku(),
        qos: ku(),
        silence_warning: ku(),
        deaf: ku(),
        mute: ku()
      }), mu({
        evt: ju()
      })),
      Yt = mu({
        shortcut: ht
      }),
      Vt = tt,
      Dt = mu({
        skus: Hu(ct)
      }),
      Ua = mu({
        entitlements: Hu(zt)
      }),
      ua = Hu(zt).nullable(),
      Fa = mu({
        use_interactive_pip: ku()
      }),
      ta = mu({
        locale: ju()
      }),
      aa = mu({
        enabled: ku()
      }),
      ga = mu({
        permissions: Iu().or(ju())
      }),
      pa = mu({
        iosKeyboardResizesView: oF(ku())
      }),
      na = wF.extend({
        cmd: NF(mF),
        evt: Ru()
      });

    function Na(UU) {
      let {
        cmd: uU,
        data: FU
      } = UU;
      switch (uU) {
        case mF.AUTHORIZE:
          return Rt.parse(FU);
        case mF.CAPTURE_SHORTCUT:
          return Yt.parse(FU);
        case mF.ENCOURAGE_HW_ACCELERATION:
          return aa.parse(FU);
        case mF.GET_CHANNEL:
          return Ot.parse(FU);
        case mF.GET_CHANNELS:
          return Tt.parse(FU);
        case mF.GET_CHANNEL_PERMISSIONS:
          return ga.parse(FU);
        case mF.GET_GUILD:
          return lt.parse(FU);
        case mF.GET_GUILDS:
          return ft.parse(FU);
        case mF.GET_PLATFORM_BEHAVIORS:
          return pa.parse(FU);
        case mF.GET_CHANNEL:
          return Ot.parse(FU);
        case mF.SELECT_TEXT_CHANNEL:
          return mt.parse(FU);
        case mF.SELECT_VOICE_CHANNEL:
          return Ht.parse(FU);
        case mF.SET_ACTIVITY:
          return Vt.parse(FU);
        case mF.GET_SKUS_EMBEDDED:
          return Dt.parse(FU);
        case mF.GET_ENTITLEMENTS_EMBEDDED:
          return Ua.parse(FU);
        case mF.SET_CONFIG:
          return Fa.parse(FU);
        case mF.START_PURCHASE:
          return ua.parse(FU);
        case mF.SUBSCRIBE:
        case mF.UNSUBSCRIBE:
          return wt.parse(FU);
        case mF.USER_SETTINGS_GET_LOCALE:
          return ta.parse(FU);
        case mF.OPEN_EXTERNAL_LINK:
        case mF.SET_ORIENTATION_LOCK_STATE:
        case mF.SET_CERTIFIED_DEVICES:
        case mF.SEND_ANALYTICS_EVENT:
        case mF.OPEN_INVITE_DIALOG:
        case mF.CAPTURE_LOG:
        case mF.GET_SKUS:
        case mF.GET_ENTITLEMENTS:
          return Xt.parse(FU);
        case mF.AUTHENTICATE:
        case mF.INITIATE_IMAGE_UPLOAD:
        case mF.OPEN_SHARE_MOMENT_DIALOG:
        case mF.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
          const {
            response: UU
          } = TF[uU];
          return UU.parse(FU);
        default:
          ! function(UU, uU) {
            throw uU
          }(0, new Error(`Unrecognized command ${uU}`))
      }
    }
    mu({
      frame_id: ju(),
      platform: NF(QF).optional().nullable()
    }), mu({
      v: pF(1),
      encoding: pF("json").optional(),
      client_id: ju(),
      frame_id: ju()
    });
    const da = mu({
        code: Qu(),
        message: ju().optional()
      }),
      Aa = mu({
        evt: ju().nullable(),
        nonce: ju().nullable(),
        data: lu().nullable(),
        cmd: ju()
      }).passthrough();

    function oa(UU) {
      const uU = Aa.parse(UU);
      return null != uU.evt ? uU.evt === jt ? It.parse(uU) : function(UU) {
        const uU = UU.evt;
        if (!(uU in Qt)) throw new Error(`Unrecognized event type ${UU.evt}`);
        return Mt[uU].payload.parse(UU)
      }(Bt.parse(uU)) : function(UU) {
        return Object.assign(Object.assign({}, UU), {
          data: Na(UU)
        })
      }(na.passthrough().parse(uU))
    }

    function Wa(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const aU = wF.extend({
        cmd: pF(uU),
        data: FU
      });
      return async FU => {
        const gU = await UU({
          cmd: uU,
          args: FU,
          transfer: tU(FU)
        });
        return aU.parse(gU).data
      }
    }

    function Ka(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const FU = TF[UU].response,
        tU = wF.extend({
          cmd: pF(UU),
          data: FU
        });
      return FU => async aU => {
        const gU = await FU({
          cmd: UU,
          args: aU,
          transfer: uU(aU)
        });
        return tU.parse(gU).data
      }
    }
    const xa = Ka(fF.AUTHENTICATE),
      La = UU => Wa(UU, mF.AUTHORIZE, Rt),
      ea = UU => Wa(UU, mF.CAPTURE_LOG, Xt),
      ba = UU => Wa(UU, mF.ENCOURAGE_HW_ACCELERATION, aa),
      qa = UU => Wa(UU, mF.GET_ENTITLEMENTS_EMBEDDED, Ua),
      Ca = UU => Wa(UU, mF.GET_SKUS_EMBEDDED, Dt),
      va = UU => Wa(UU, mF.GET_CHANNEL_PERMISSIONS, ga),
      ia = UU => Wa(UU, mF.GET_PLATFORM_BEHAVIORS, pa),
      sa = UU => Wa(UU, mF.OPEN_EXTERNAL_LINK, Xt),
      Ga = UU => Wa(UU, mF.OPEN_INVITE_DIALOG, Xt),
      Pa = Ka(fF.OPEN_SHARE_MOMENT_DIALOG);
    tt.hK({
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
      type: tt.shape.type.optional(),
      instance: tt.shape.instance.optional()
    }).nullable();
    const ha = UU => Wa(UU, mF.SET_ACTIVITY, Vt),
      Ea = UU => Wa(UU, mF.SET_CONFIG, Fa);
    const ya = UU => ({
        lock_state: UU.lock_state,
        picture_in_picture_lock_state: UU.picture_in_picture_lock_state
      }),
      ca = UU => function(UU) {
        let {
          sendCommand: uU,
          cmd: FU,
          response: tU,
          fallbackTransform: aU,
          transferTransform: gU = () => {}
        } = UU;
        const pU = wF.extend({
          cmd: pF(FU),
          data: tU
        });
        return async UU => {
          try {
            const tU = await uU({
              cmd: FU,
              args: UU,
              transfer: gU(UU)
            });
            return pU.parse(tU).data
          } catch (tU) {
            if (tU.code === ZF.INVALID_PAYLOAD) {
              const tU = aU(UU),
                nU = await uU({
                  cmd: FU,
                  args: tU,
                  transfer: gU(tU)
                });
              return pU.parse(nU).data
            }
            throw tU
          }
        }
      }({
        sendCommand: UU,
        cmd: mF.SET_ORIENTATION_LOCK_STATE,
        response: Xt,
        fallbackTransform: ya
      }),
      za = UU => Wa(UU, mF.START_PURCHASE, ua),
      Ja = UU => Wa(UU, mF.USER_SETTINGS_GET_LOCALE, ta),
      Sa = Ka(fF.INITIATE_IMAGE_UPLOAD),
      Za = UU => Wa(UU, mF.GET_CHANNEL, Ot),
      ja = Ka(fF.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS);
    var Qa = /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000)$/i;

    function ra(UU) {
      return "string" === typeof UU && Qa.test(UU)
    }
    for (var Ia = [], ka = 0; ka < 256; ++ka) Ia.push((ka + 256).toString(16).substr(1));

    function Ba(UU) {
      var uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        FU = (Ia[UU[uU + 0]] + Ia[UU[uU + 1]] + Ia[UU[uU + 2]] + Ia[UU[uU + 3]] + "-" + Ia[UU[uU + 4]] + Ia[UU[uU + 5]] + "-" + Ia[UU[uU + 6]] + Ia[UU[uU + 7]] + "-" + Ia[UU[uU + 8]] + Ia[UU[uU + 9]] + "-" + Ia[UU[uU + 10]] + Ia[UU[uU + 11]] + Ia[UU[uU + 12]] + Ia[UU[uU + 13]] + Ia[UU[uU + 14]] + Ia[UU[uU + 15]]).toLowerCase();
      if (!ra(FU)) throw TypeError("Stringified UUID is invalid");
      return FU
    }
    var Ma;

    function Xa(UU, uU, FU) {
      function tU(UU, tU, aU, gU) {
        if ("string" === typeof UU && (UU = function(UU) {
            UU = unescape(encodeURIComponent(UU));
            for (var uU = [], FU = 0; FU < UU.length; ++FU) uU.push(UU.charCodeAt(FU));
            return uU
          }(UU)), "string" === typeof tU && (tU = function(UU) {
            if (!ra(UU)) throw TypeError("Invalid UUID");
            var uU, FU = new Uint8Array(16);
            return FU[0] = (uU = parseInt(UU.slice(0, 8), 16)) >>> 24, FU[1] = uU >>> 16 & 255, FU[2] = uU >>> 8 & 255, FU[3] = 255 & uU, FU[4] = (uU = parseInt(UU.slice(9, 13), 16)) >>> 8, FU[5] = 255 & uU, FU[6] = (uU = parseInt(UU.slice(14, 18), 16)) >>> 8, FU[7] = 255 & uU, FU[8] = (uU = parseInt(UU.slice(19, 23), 16)) >>> 8, FU[9] = 255 & uU, FU[10] = (uU = parseInt(UU.slice(24, 36), 16)) / 1099511627776 & 255, FU[11] = uU / 4294967296 & 255, FU[12] = uU >>> 24 & 255, FU[13] = uU >>> 16 & 255, FU[14] = uU >>> 8 & 255, FU[15] = 255 & uU, FU
          }(tU)), 16 !== tU.length) throw TypeError("Namespace must be array-like (16 iterable integer values, 0-255)");
        var pU = new Uint8Array(16 + UU.length);
        if (pU.set(tU), pU.set(UU, tU.length), (pU = FU(pU))[6] = 15 & pU[6] | uU, pU[8] = 63 & pU[8] | 128, aU) {
          gU = gU || 0;
          for (var nU = 0; nU < 16; ++nU) aU[gU + nU] = pU[nU];
          return aU
        }
        return Ba(pU)
      }
      try {
        tU.name = UU
      } catch (aU) {}
      return tU.DNS = "6ba7b810-9dad-11d1-80b4-00c04fd430c8", tU.URL = "6ba7b811-9dad-11d1-80b4-00c04fd430c8", tU
    }

    function Ra(UU) {
      return 14 + (UU + 64 >>> 9 << 4) + 1
    }

    function fa(UU, uU) {
      var FU = (65535 & UU) + (65535 & uU);
      return (UU >> 16) + (uU >> 16) + (FU >> 16) << 16 | 65535 & FU
    }

    function la(UU, uU, FU, tU, aU, gU) {
      return fa((pU = fa(fa(uU, UU), fa(tU, gU))) << (nU = aU) | pU >>> 32 - nU, FU);
      var pU, nU
    }

    function Oa(UU, uU, FU, tU, aU, gU, pU) {
      return la(uU & FU | ~uU & tU, UU, uU, aU, gU, pU)
    }

    function Ta(UU, uU, FU, tU, aU, gU, pU) {
      return la(uU & tU | FU & ~tU, UU, uU, aU, gU, pU)
    }

    function Ha(UU, uU, FU, tU, aU, gU, pU) {
      return la(uU ^ FU ^ tU, UU, uU, aU, gU, pU)
    }

    function ma(UU, uU, FU, tU, aU, gU, pU) {
      return la(FU ^ (uU | ~tU), UU, uU, aU, gU, pU)
    }
    Xa("v3", 48, (function(UU) {
      if ("string" === typeof UU) {
        var uU = unescape(encodeURIComponent(UU));
        UU = new Uint8Array(uU.length);
        for (var FU = 0; FU < uU.length; ++FU) UU[FU] = uU.charCodeAt(FU)
      }
      return function(UU) {
        for (var uU = [], FU = 32 * UU.length, tU = "0123456789abcdef", aU = 0; aU < FU; aU += 8) {
          var gU = UU[aU >> 5] >>> aU % 32 & 255,
            pU = parseInt(tU.charAt(gU >>> 4 & 15) + tU.charAt(15 & gU), 16);
          uU.push(pU)
        }
        return uU
      }(function(UU, uU) {
        UU[uU >> 5] |= 128 << uU % 32, UU[Ra(uU) - 1] = uU;
        for (var FU = 1732584193, tU = -271733879, aU = -1732584194, gU = 271733878, pU = 0; pU < UU.length; pU += 16) {
          var nU = FU,
            NU = tU,
            dU = aU,
            AU = gU;
          FU = Oa(FU, tU, aU, gU, UU[pU], 7, -680876936), gU = Oa(gU, FU, tU, aU, UU[pU + 1], 12, -389564586), aU = Oa(aU, gU, FU, tU, UU[pU + 2], 17, 606105819), tU = Oa(tU, aU, gU, FU, UU[pU + 3], 22, -1044525330), FU = Oa(FU, tU, aU, gU, UU[pU + 4], 7, -176418897), gU = Oa(gU, FU, tU, aU, UU[pU + 5], 12, 1200080426), aU = Oa(aU, gU, FU, tU, UU[pU + 6], 17, -1473231341), tU = Oa(tU, aU, gU, FU, UU[pU + 7], 22, -45705983), FU = Oa(FU, tU, aU, gU, UU[pU + 8], 7, 1770035416), gU = Oa(gU, FU, tU, aU, UU[pU + 9], 12, -1958414417), aU = Oa(aU, gU, FU, tU, UU[pU + 10], 17, -42063), tU = Oa(tU, aU, gU, FU, UU[pU + 11], 22, -1990404162), FU = Oa(FU, tU, aU, gU, UU[pU + 12], 7, 1804603682), gU = Oa(gU, FU, tU, aU, UU[pU + 13], 12, -40341101), aU = Oa(aU, gU, FU, tU, UU[pU + 14], 17, -1502002290), FU = Ta(FU, tU = Oa(tU, aU, gU, FU, UU[pU + 15], 22, 1236535329), aU, gU, UU[pU + 1], 5, -165796510), gU = Ta(gU, FU, tU, aU, UU[pU + 6], 9, -1069501632), aU = Ta(aU, gU, FU, tU, UU[pU + 11], 14, 643717713), tU = Ta(tU, aU, gU, FU, UU[pU], 20, -373897302), FU = Ta(FU, tU, aU, gU, UU[pU + 5], 5, -701558691), gU = Ta(gU, FU, tU, aU, UU[pU + 10], 9, 38016083), aU = Ta(aU, gU, FU, tU, UU[pU + 15], 14, -660478335), tU = Ta(tU, aU, gU, FU, UU[pU + 4], 20, -405537848), FU = Ta(FU, tU, aU, gU, UU[pU + 9], 5, 568446438), gU = Ta(gU, FU, tU, aU, UU[pU + 14], 9, -1019803690), aU = Ta(aU, gU, FU, tU, UU[pU + 3], 14, -187363961), tU = Ta(tU, aU, gU, FU, UU[pU + 8], 20, 1163531501), FU = Ta(FU, tU, aU, gU, UU[pU + 13], 5, -1444681467), gU = Ta(gU, FU, tU, aU, UU[pU + 2], 9, -51403784), aU = Ta(aU, gU, FU, tU, UU[pU + 7], 14, 1735328473), FU = Ha(FU, tU = Ta(tU, aU, gU, FU, UU[pU + 12], 20, -1926607734), aU, gU, UU[pU + 5], 4, -378558), gU = Ha(gU, FU, tU, aU, UU[pU + 8], 11, -2022574463), aU = Ha(aU, gU, FU, tU, UU[pU + 11], 16, 1839030562), tU = Ha(tU, aU, gU, FU, UU[pU + 14], 23, -35309556), FU = Ha(FU, tU, aU, gU, UU[pU + 1], 4, -1530992060), gU = Ha(gU, FU, tU, aU, UU[pU + 4], 11, 1272893353), aU = Ha(aU, gU, FU, tU, UU[pU + 7], 16, -155497632), tU = Ha(tU, aU, gU, FU, UU[pU + 10], 23, -1094730640), FU = Ha(FU, tU, aU, gU, UU[pU + 13], 4, 681279174), gU = Ha(gU, FU, tU, aU, UU[pU], 11, -358537222), aU = Ha(aU, gU, FU, tU, UU[pU + 3], 16, -722521979), tU = Ha(tU, aU, gU, FU, UU[pU + 6], 23, 76029189), FU = Ha(FU, tU, aU, gU, UU[pU + 9], 4, -640364487), gU = Ha(gU, FU, tU, aU, UU[pU + 12], 11, -421815835), aU = Ha(aU, gU, FU, tU, UU[pU + 15], 16, 530742520), FU = ma(FU, tU = Ha(tU, aU, gU, FU, UU[pU + 2], 23, -995338651), aU, gU, UU[pU], 6, -198630844), gU = ma(gU, FU, tU, aU, UU[pU + 7], 10, 1126891415), aU = ma(aU, gU, FU, tU, UU[pU + 14], 15, -1416354905), tU = ma(tU, aU, gU, FU, UU[pU + 5], 21, -57434055), FU = ma(FU, tU, aU, gU, UU[pU + 12], 6, 1700485571), gU = ma(gU, FU, tU, aU, UU[pU + 3], 10, -1894986606), aU = ma(aU, gU, FU, tU, UU[pU + 10], 15, -1051523), tU = ma(tU, aU, gU, FU, UU[pU + 1], 21, -2054922799), FU = ma(FU, tU, aU, gU, UU[pU + 8], 6, 1873313359), gU = ma(gU, FU, tU, aU, UU[pU + 15], 10, -30611744), aU = ma(aU, gU, FU, tU, UU[pU + 6], 15, -1560198380), tU = ma(tU, aU, gU, FU, UU[pU + 13], 21, 1309151649), FU = ma(FU, tU, aU, gU, UU[pU + 4], 6, -145523070), gU = ma(gU, FU, tU, aU, UU[pU + 11], 10, -1120210379), aU = ma(aU, gU, FU, tU, UU[pU + 2], 15, 718787259), tU = ma(tU, aU, gU, FU, UU[pU + 9], 21, -343485551), FU = fa(FU, nU), tU = fa(tU, NU), aU = fa(aU, dU), gU = fa(gU, AU)
        }
        return [FU, tU, aU, gU]
      }(function(UU) {
        if (0 === UU.length) return [];
        for (var uU = 8 * UU.length, FU = new Uint32Array(Ra(uU)), tU = 0; tU < uU; tU += 8) FU[tU >> 5] |= (255 & UU[tU / 8]) << tU % 32;
        return FU
      }(UU), 8 * UU.length))
    }));
    var wa = new Uint8Array(16);

    function Ya() {
      if (!Ma && !(Ma = "undefined" !== typeof crypto && crypto.getRandomValues && crypto.getRandomValues.bind(crypto) || "undefined" !== typeof msCrypto && "function" === typeof msCrypto.getRandomValues && msCrypto.getRandomValues.bind(msCrypto))) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
      return Ma(wa)
    }

    function Va(UU, uU, FU) {
      var tU = (UU = UU || {}).random || (UU.rng || Ya)();
      if (tU[6] = 15 & tU[6] | 64, tU[8] = 63 & tU[8] | 128, uU) {
        FU = FU || 0;
        for (var aU = 0; aU < 16; ++aU) uU[FU + aU] = tU[aU];
        return uU
      }
      return Ba(tU)
    }

    function Da(UU, uU, FU, tU) {
      switch (UU) {
        case 0:
          return uU & FU ^ ~uU & tU;
        case 1:
        case 3:
          return uU ^ FU ^ tU;
        case 2:
          return uU & FU ^ uU & tU ^ FU & tU
      }
    }

    function Ug(UU, uU) {
      return UU << uU | UU >>> 32 - uU
    }
    Xa("v5", 80, (function(UU) {
      var uU = [1518500249, 1859775393, 2400959708, 3395469782],
        FU = [1732584193, 4023233417, 2562383102, 271733878, 3285377520];
      if ("string" === typeof UU) {
        var tU = unescape(encodeURIComponent(UU));
        UU = [];
        for (var aU = 0; aU < tU.length; ++aU) UU.push(tU.charCodeAt(aU))
      } else Array.isArray(UU) || (UU = Array.prototype.slice.call(UU));
      UU.push(128);
      for (var gU = UU.length / 4 + 2, pU = Math.ceil(gU / 16), nU = new Array(pU), NU = 0; NU < pU; ++NU) {
        for (var dU = new Uint32Array(16), AU = 0; AU < 16; ++AU) dU[AU] = UU[64 * NU + 4 * AU] << 24 | UU[64 * NU + 4 * AU + 1] << 16 | UU[64 * NU + 4 * AU + 2] << 8 | UU[64 * NU + 4 * AU + 3];
        nU[NU] = dU
      }
      nU[pU - 1][14] = 8 * (UU.length - 1) / Math.pow(2, 32), nU[pU - 1][14] = Math.floor(nU[pU - 1][14]), nU[pU - 1][15] = 8 * (UU.length - 1) & 4294967295;
      for (var oU = 0; oU < pU; ++oU) {
        for (var WU = new Uint32Array(80), KU = 0; KU < 16; ++KU) WU[KU] = nU[oU][KU];
        for (var xU = 16; xU < 80; ++xU) WU[xU] = Ug(WU[xU - 3] ^ WU[xU - 8] ^ WU[xU - 14] ^ WU[xU - 16], 1);
        for (var LU = FU[0], eU = FU[1], bU = FU[2], qU = FU[3], CU = FU[4], vU = 0; vU < 80; ++vU) {
          var iU = Math.floor(vU / 20),
            sU = Ug(LU, 5) + Da(iU, eU, bU, qU) + CU + uU[iU] + WU[vU] >>> 0;
          CU = qU, qU = bU, bU = Ug(eU, 30) >>> 0, eU = LU, LU = sU
        }
        FU[0] = FU[0] + LU >>> 0, FU[1] = FU[1] + eU >>> 0, FU[2] = FU[2] + bU >>> 0, FU[3] = FU[3] + qU >>> 0, FU[4] = FU[4] + CU >>> 0
      }
      return [FU[0] >> 24 & 255, FU[0] >> 16 & 255, FU[0] >> 8 & 255, 255 & FU[0], FU[1] >> 24 & 255, FU[1] >> 16 & 255, FU[1] >> 8 & 255, 255 & FU[1], FU[2] >> 24 & 255, FU[2] >> 16 & 255, FU[2] >> 8 & 255, 255 & FU[2], FU[3] >> 24 & 255, FU[3] >> 16 & 255, FU[3] >> 8 & 255, 255 & FU[3], FU[4] >> 24 & 255, FU[4] >> 16 & 255, FU[4] >> 8 & 255, 255 & FU[4]]
    }));
    class ug extends Error {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(uU), this.code = UU, this.message = uU, this.name = "Discord SDK Error"
      }
    }
    const Fg = ["log", "warn", "debug", "info", "error"];
    var tg;
    ! function(UU) {
      UU[UU.HANDSHAKE = 0] = "HANDSHAKE", UU[UU.FRAME = 1] = "FRAME", UU[UU.CLOSE = 2] = "CLOSE", UU[UU.HELLO = 3] = "HELLO"
    }(tg || (tg = {}));
    const ag = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class gg {
      getTransfer(UU) {
        var uU;
        switch (UU.cmd) {
          case mF.SUBSCRIBE:
          case mF.UNSUBSCRIBE:
            return;
          default:
            return null !== (uU = UU.transfer) && void 0 !== uU ? uU : void 0
        }
      }
      constructor(UU, uU) {
        var FU;
        if (this.eventBus = new dU, this.source = null, this.sourceOrigin = "", this.pendingCommands = new Map, this.sendCommand = UU => {
            var uU;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const FU = Va();
            null === (uU = this.source) || void 0 === uU || uU.postMessage([tg.FRAME, Object.assign(Object.assign({}, UU), {
              nonce: FU
            })], this.sourceOrigin, this.getTransfer(UU));
            return new Promise(((UU, uU) => {
              this.pendingCommands.set(FU, {
                resolve: UU,
                reject: uU
              })
            }))
          }, this.commands = (FU = this.sendCommand, {
            authenticate: xa(FU),
            authorize: La(FU),
            captureLog: ea(FU),
            encourageHardwareAcceleration: ba(FU),
            getChannel: Za(FU),
            getChannelPermissions: va(FU),
            getEntitlements: qa(FU),
            getPlatformBehaviors: ia(FU),
            getSkus: Ca(FU),
            openExternalLink: sa(FU),
            openInviteDialog: Ga(FU),
            openShareMomentDialog: Pa(FU),
            setActivity: ha(FU),
            setConfig: Ea(FU),
            setOrientationLockState: ca(FU),
            startPurchase: za(FU),
            userSettingsGetLocale: Ja(FU),
            initiateImageUpload: Sa(FU),
            getInstanceConnectedParticipants: ja(FU)
          }), this.handleMessage = UU => {
            if (!ag.has(UU.origin)) return;
            const uU = UU.data;
            if (!Array.isArray(uU)) return;
            const [FU, tU] = uU;
            switch (FU) {
              case tg.HELLO:
                return;
              case tg.CLOSE:
                return this.handleClose(tU);
              case tg.HANDSHAKE:
                return this.handleHandshake();
              case tg.FRAME:
                return this.handleFrame(tU);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = UU, this.configuration = null !== uU && void 0 !== uU ? uU : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.platform = QF.DESKTOP, this.guildId = null, void(this.channelId = null);
        const tU = new URLSearchParams(this._getSearch()),
          aU = tU.get("frame_id");
        if (!aU) throw new Error("frame_id query param is not defined");
        this.frameId = aU;
        const gU = tU.get("instance_id");
        if (!gU) throw new Error("instance_id query param is not defined");
        this.instanceId = gU;
        const pU = tU.get("platform");
        if (!pU) throw new Error("platform query param is not defined");
        if (pU !== QF.DESKTOP && pU !== QF.MOBILE) throw new Error(`Invalid query param "platform" of "${pU}". Valid values are "${QF.DESKTOP}" or "${QF.MOBILE}"`);
        this.platform = pU, this.guildId = tU.get("guild_id"), this.channelId = tU.get("channel_id"), [this.source, this.sourceOrigin] = function() {
          var UU;
          return [null !== (UU = window.parent.opener) && void 0 !== UU ? UU : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(UU, uU) {
        var FU;
        window.removeEventListener("message", this.handleMessage);
        const tU = Va();
        null === (FU = this.source) || void 0 === FU || FU.postMessage([tg.CLOSE, {
          code: UU,
          message: uU,
          nonce: tU
        }], this.sourceOrigin)
      }
      async subscribe(UU, uU) {
        for (var FU = arguments.length, tU = new Array(FU > 2 ? FU - 2 : 0), aU = 2; aU < FU; aU++) tU[aU - 2] = arguments[aU];
        const [gU] = tU, pU = this.eventBus.listenerCount(UU), nU = this.eventBus.on(UU, uU);
        return Object.values(Qt).includes(UU) && UU !== Qt.READY && 0 === pU && await this.sendCommand({
          cmd: mF.SUBSCRIBE,
          args: gU,
          evt: UU
        }), nU
      }
      async unsubscribe(UU, uU) {
        for (var FU = arguments.length, tU = new Array(FU > 2 ? FU - 2 : 0), aU = 2; aU < FU; aU++) tU[aU - 2] = arguments[aU];
        const [gU] = tU;
        return UU !== Qt.READY && 1 === this.eventBus.listenerCount(UU) && await this.sendCommand({
          cmd: mF.UNSUBSCRIBE,
          evt: UU,
          args: gU
        }), this.eventBus.off(UU, uU)
      }
      async ready() {
        this.isReady || await new Promise((UU => {
          this.eventBus.once(Qt.READY, UU)
        }))
      }
      handshake() {
        var UU;
        null === (UU = this.source) || void 0 === UU || UU.postMessage([tg.HANDSHAKE, {
          v: 1,
          encoding: "json",
          client_id: this.clientId,
          frame_id: this.frameId
        }], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(Qt.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const UU = (UU, uU) => {
          this.commands.captureLog({
            level: UU,
            message: uU
          })
        };
        Fg.forEach((uU => {
          ! function(UU, uU, FU) {
            const tU = UU[uU],
              aU = UU;
            tU && (UU[uU] = function() {
              const UU = [].slice.call(arguments),
                gU = "" + UU.join(" ");
              FU(uU, gU), tU.apply(aU, UU)
            })
          }(console, uU, UU)
        }))
      }
      handleClose(UU) {
        da.parse(UU)
      }
      handleHandshake() {}
      handleFrame(UU) {
        var uU, FU;
        let tU;
        try {
          tU = oa(UU)
        } catch (aU) {
          return console.error("Failed to parse", UU), void console.error(aU)
        }
        if ("DISPATCH" === tU.cmd) this.eventBus.emit(tU.evt, tU.data);
        else {
          if (tU.evt === jt) {
            if (null != tU.nonce) return null === (uU = this.pendingCommands.get(tU.nonce)) || void 0 === uU || uU.reject(tU.data), void this.pendingCommands.delete(tU.nonce);
            this.eventBus.emit("error", new ug(tU.data.code, tU.data.message))
          }
          if (null == tU.nonce) return void console.error("Missing nonce", UU);
          null === (FU = this.pendingCommands.get(tU.nonce)) || void 0 === FU || FU.resolve(tU), this.pendingCommands.delete(tU.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var pg, ng = 1e9,
      Ng = !0,
      dg = "[DecimalError] ",
      Ag = dg + "Invalid argument: ",
      og = dg + "Exponent out of range: ",
      Wg = Math.floor,
      Kg = Math.pow,
      xg = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      Lg = 1e7,
      eg = 9007199254740991,
      bg = Wg(1286742750677284.5),
      qg = {};

    function Cg(UU, uU) {
      var FU, tU, aU, gU, pU, nU, NU, dU, AU = UU.constructor,
        oU = AU.precision;
      if (!UU.s || !uU.s) return uU.s || (uU = new AU(UU)), Ng ? zg(uU, oU) : uU;
      if (NU = UU.d, dU = uU.d, pU = UU.e, aU = uU.e, NU = NU.slice(), gU = pU - aU) {
        for (gU < 0 ? (tU = NU, gU = -gU, nU = dU.length) : (tU = dU, aU = pU, nU = NU.length), gU > (nU = (pU = Math.ceil(oU / 7)) > nU ? pU + 1 : nU + 1) && (gU = nU, tU.length = 1), tU.reverse(); gU--;) tU.push(0);
        tU.reverse()
      }
      for ((nU = NU.length) - (gU = dU.length) < 0 && (gU = nU, tU = dU, dU = NU, NU = tU), FU = 0; gU;) FU = (NU[--gU] = NU[gU] + dU[gU] + FU) / Lg | 0, NU[gU] %= Lg;
      for (FU && (NU.unshift(FU), ++aU), nU = NU.length; 0 == NU[--nU];) NU.pop();
      return uU.d = NU, uU.e = aU, Ng ? zg(uU, oU) : uU
    }

    function vg(UU, uU, FU) {
      if (UU !== ~~UU || UU < uU || UU > FU) throw Error(Ag + UU)
    }

    function ig(UU) {
      var uU, FU, tU, aU = UU.length - 1,
        gU = "",
        pU = UU[0];
      if (aU > 0) {
        for (gU += pU, uU = 1; uU < aU; uU++)(FU = 7 - (tU = UU[uU] + "").length) && (gU += Eg(FU)), gU += tU;
        (FU = 7 - (tU = (pU = UU[uU]) + "").length) && (gU += Eg(FU))
      } else if (0 === pU) return "0";
      for (; pU % 10 === 0;) pU /= 10;
      return gU + pU
    }
    qg.absoluteValue = qg.abs = function() {
      var UU = new this.constructor(this);
      return UU.s && (UU.s = 1), UU
    }, qg.comparedTo = qg.cmp = function(UU) {
      var uU, FU, tU, aU, gU = this;
      if (UU = new gU.constructor(UU), gU.s !== UU.s) return gU.s || -UU.s;
      if (gU.e !== UU.e) return gU.e > UU.e ^ gU.s < 0 ? 1 : -1;
      for (uU = 0, FU = (tU = gU.d.length) < (aU = UU.d.length) ? tU : aU; uU < FU; ++uU)
        if (gU.d[uU] !== UU.d[uU]) return gU.d[uU] > UU.d[uU] ^ gU.s < 0 ? 1 : -1;
      return tU === aU ? 0 : tU > aU ^ gU.s < 0 ? 1 : -1
    }, qg.decimalPlaces = qg.dp = function() {
      var UU = this,
        uU = UU.d.length - 1,
        FU = 7 * (uU - UU.e);
      if (uU = UU.d[uU])
        for (; uU % 10 == 0; uU /= 10) FU--;
      return FU < 0 ? 0 : FU
    }, qg.dividedBy = qg.div = function(UU) {
      return sg(this, new this.constructor(UU))
    }, qg.dividedToIntegerBy = qg.idiv = function(UU) {
      var uU = this.constructor;
      return zg(sg(this, new uU(UU), 0, 1), uU.precision)
    }, qg.equals = qg.eq = function(UU) {
      return !this.cmp(UU)
    }, qg.exponent = function() {
      return Pg(this)
    }, qg.greaterThan = qg.gt = function(UU) {
      return this.cmp(UU) > 0
    }, qg.greaterThanOrEqualTo = qg.gte = function(UU) {
      return this.cmp(UU) >= 0
    }, qg.isInteger = qg.isint = function() {
      return this.e > this.d.length - 2
    }, qg.isNegative = qg.isneg = function() {
      return this.s < 0
    }, qg.isPositive = qg.ispos = function() {
      return this.s > 0
    }, qg.isZero = function() {
      return 0 === this.s
    }, qg.lessThan = qg.lt = function(UU) {
      return this.cmp(UU) < 0
    }, qg.lessThanOrEqualTo = qg.lte = function(UU) {
      return this.cmp(UU) < 1
    }, qg.logarithm = qg.log = function(UU) {
      var uU, FU = this,
        tU = FU.constructor,
        aU = tU.precision,
        gU = aU + 5;
      if (void 0 === UU) UU = new tU(10);
      else if ((UU = new tU(UU)).s < 1 || UU.eq(pg)) throw Error(dg + "NaN");
      if (FU.s < 1) throw Error(dg + (FU.s ? "NaN" : "-Infinity"));
      return FU.eq(pg) ? new tU(0) : (Ng = !1, uU = sg(yg(FU, gU), yg(UU, gU), gU), Ng = !0, zg(uU, aU))
    }, qg.minus = qg.sub = function(UU) {
      var uU = this;
      return UU = new uU.constructor(UU), uU.s == UU.s ? Jg(uU, UU) : Cg(uU, (UU.s = -UU.s, UU))
    }, qg.modulo = qg.mod = function(UU) {
      var uU, FU = this,
        tU = FU.constructor,
        aU = tU.precision;
      if (!(UU = new tU(UU)).s) throw Error(dg + "NaN");
      return FU.s ? (Ng = !1, uU = sg(FU, UU, 0, 1).times(UU), Ng = !0, FU.minus(uU)) : zg(new tU(FU), aU)
    }, qg.naturalExponential = qg.exp = function() {
      return Gg(this)
    }, qg.naturalLogarithm = qg.ln = function() {
      return yg(this)
    }, qg.negated = qg.neg = function() {
      var UU = new this.constructor(this);
      return UU.s = -UU.s || 0, UU
    }, qg.plus = qg.add = function(UU) {
      var uU = this;
      return UU = new uU.constructor(UU), uU.s == UU.s ? Cg(uU, UU) : Jg(uU, (UU.s = -UU.s, UU))
    }, qg.precision = qg.sd = function(UU) {
      var uU, FU, tU, aU = this;
      if (void 0 !== UU && UU !== !!UU && 1 !== UU && 0 !== UU) throw Error(Ag + UU);
      if (uU = Pg(aU) + 1, FU = 7 * (tU = aU.d.length - 1) + 1, tU = aU.d[tU]) {
        for (; tU % 10 == 0; tU /= 10) FU--;
        for (tU = aU.d[0]; tU >= 10; tU /= 10) FU++
      }
      return UU && uU > FU ? uU : FU
    }, qg.squareRoot = qg.sqrt = function() {
      var UU, uU, FU, tU, aU, gU, pU, nU = this,
        NU = nU.constructor;
      if (nU.s < 1) {
        if (!nU.s) return new NU(0);
        throw Error(dg + "NaN")
      }
      for (UU = Pg(nU), Ng = !1, 0 == (aU = Math.sqrt(+nU)) || aU == 1 / 0 ? (((uU = ig(nU.d)).length + UU) % 2 == 0 && (uU += "0"), aU = Math.sqrt(uU), UU = Wg((UU + 1) / 2) - (UU < 0 || UU % 2), tU = new NU(uU = aU == 1 / 0 ? "1e" + UU : (uU = aU.toExponential()).slice(0, uU.indexOf("e") + 1) + UU)) : tU = new NU(aU.toString()), aU = pU = (FU = NU.precision) + 3;;)
        if (tU = (gU = tU).plus(sg(nU, gU, pU + 2)).times(.5), ig(gU.d).slice(0, pU) === (uU = ig(tU.d)).slice(0, pU)) {
          if (uU = uU.slice(pU - 3, pU + 1), aU == pU && "4999" == uU) {
            if (zg(gU, FU + 1, 0), gU.times(gU).eq(nU)) {
              tU = gU;
              break
            }
          } else if ("9999" != uU) break;
          pU += 4
        } return Ng = !0, zg(tU, FU)
    }, qg.times = qg.mul = function(UU) {
      var uU, FU, tU, aU, gU, pU, nU, NU, dU, AU = this,
        oU = AU.constructor,
        WU = AU.d,
        KU = (UU = new oU(UU)).d;
      if (!AU.s || !UU.s) return new oU(0);
      for (UU.s *= AU.s, FU = AU.e + UU.e, (NU = WU.length) < (dU = KU.length) && (gU = WU, WU = KU, KU = gU, pU = NU, NU = dU, dU = pU), gU = [], tU = pU = NU + dU; tU--;) gU.push(0);
      for (tU = dU; --tU >= 0;) {
        for (uU = 0, aU = NU + tU; aU > tU;) nU = gU[aU] + KU[tU] * WU[aU - tU - 1] + uU, gU[aU--] = nU % Lg | 0, uU = nU / Lg | 0;
        gU[aU] = (gU[aU] + uU) % Lg | 0
      }
      for (; !gU[--pU];) gU.pop();
      return uU ? ++FU : gU.shift(), UU.d = gU, UU.e = FU, Ng ? zg(UU, oU.precision) : UU
    }, qg.toDecimalPlaces = qg.todp = function(UU, uU) {
      var FU = this,
        tU = FU.constructor;
      return FU = new tU(FU), void 0 === UU ? FU : (vg(UU, 0, ng), void 0 === uU ? uU = tU.rounding : vg(uU, 0, 8), zg(FU, UU + Pg(FU) + 1, uU))
    }, qg.toExponential = function(UU, uU) {
      var FU, tU = this,
        aU = tU.constructor;
      return void 0 === UU ? FU = Sg(tU, !0) : (vg(UU, 0, ng), void 0 === uU ? uU = aU.rounding : vg(uU, 0, 8), FU = Sg(tU = zg(new aU(tU), UU + 1, uU), !0, UU + 1)), FU
    }, qg.toFixed = function(UU, uU) {
      var FU, tU, aU = this,
        gU = aU.constructor;
      return void 0 === UU ? Sg(aU) : (vg(UU, 0, ng), void 0 === uU ? uU = gU.rounding : vg(uU, 0, 8), FU = Sg((tU = zg(new gU(aU), UU + Pg(aU) + 1, uU)).abs(), !1, UU + Pg(tU) + 1), aU.isneg() && !aU.isZero() ? "-" + FU : FU)
    }, qg.toInteger = qg.toint = function() {
      var UU = this,
        uU = UU.constructor;
      return zg(new uU(UU), Pg(UU) + 1, uU.rounding)
    }, qg.toNumber = function() {
      return +this
    }, qg.toPower = qg.pow = function(UU) {
      var uU, FU, tU, aU, gU, pU, nU = this,
        NU = nU.constructor,
        dU = +(UU = new NU(UU));
      if (!UU.s) return new NU(pg);
      if (!(nU = new NU(nU)).s) {
        if (UU.s < 1) throw Error(dg + "Infinity");
        return nU
      }
      if (nU.eq(pg)) return nU;
      if (tU = NU.precision, UU.eq(pg)) return zg(nU, tU);
      if (pU = (uU = UU.e) >= (FU = UU.d.length - 1), gU = nU.s, pU) {
        if ((FU = dU < 0 ? -dU : dU) <= eg) {
          for (aU = new NU(pg), uU = Math.ceil(tU / 7 + 4), Ng = !1; FU % 2 && Zg((aU = aU.times(nU)).d, uU), 0 !== (FU = Wg(FU / 2));) Zg((nU = nU.times(nU)).d, uU);
          return Ng = !0, UU.s < 0 ? new NU(pg).div(aU) : zg(aU, tU)
        }
      } else if (gU < 0) throw Error(dg + "NaN");
      return gU = gU < 0 && 1 & UU.d[Math.max(uU, FU)] ? -1 : 1, nU.s = 1, Ng = !1, aU = UU.times(yg(nU, tU + 12)), Ng = !0, (aU = Gg(aU)).s = gU, aU
    }, qg.toPrecision = function(UU, uU) {
      var FU, tU, aU = this,
        gU = aU.constructor;
      return void 0 === UU ? tU = Sg(aU, (FU = Pg(aU)) <= gU.toExpNeg || FU >= gU.toExpPos) : (vg(UU, 1, ng), void 0 === uU ? uU = gU.rounding : vg(uU, 0, 8), tU = Sg(aU = zg(new gU(aU), UU, uU), UU <= (FU = Pg(aU)) || FU <= gU.toExpNeg, UU)), tU
    }, qg.toSignificantDigits = qg.tosd = function(UU, uU) {
      var FU = this.constructor;
      return void 0 === UU ? (UU = FU.precision, uU = FU.rounding) : (vg(UU, 1, ng), void 0 === uU ? uU = FU.rounding : vg(uU, 0, 8)), zg(new FU(this), UU, uU)
    }, qg.toString = qg.valueOf = qg.val = qg.toJSON = qg[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var UU = this,
        uU = Pg(UU),
        FU = UU.constructor;
      return Sg(UU, uU <= FU.toExpNeg || uU >= FU.toExpPos)
    };
    var sg = function() {
      function UU(UU, uU) {
        var FU, tU = 0,
          aU = UU.length;
        for (UU = UU.slice(); aU--;) FU = UU[aU] * uU + tU, UU[aU] = FU % Lg | 0, tU = FU / Lg | 0;
        return tU && UU.unshift(tU), UU
      }

      function uU(UU, uU, FU, tU) {
        var aU, gU;
        if (FU != tU) gU = FU > tU ? 1 : -1;
        else
          for (aU = gU = 0; aU < FU; aU++)
            if (UU[aU] != uU[aU]) {
              gU = UU[aU] > uU[aU] ? 1 : -1;
              break
            } return gU
      }

      function FU(UU, uU, FU) {
        for (var tU = 0; FU--;) UU[FU] -= tU, tU = UU[FU] < uU[FU] ? 1 : 0, UU[FU] = tU * Lg + UU[FU] - uU[FU];
        for (; !UU[0] && UU.length > 1;) UU.shift()
      }
      return function(tU, aU, gU, pU) {
        var nU, NU, dU, AU, oU, WU, KU, xU, LU, eU, bU, qU, CU, vU, iU, sU, GU, PU, hU = tU.constructor,
          EU = tU.s == aU.s ? 1 : -1,
          yU = tU.d,
          cU = aU.d;
        if (!tU.s) return new hU(tU);
        if (!aU.s) throw Error(dg + "Division by zero");
        for (NU = tU.e - aU.e, GU = cU.length, iU = yU.length, xU = (KU = new hU(EU)).d = [], dU = 0; cU[dU] == (yU[dU] || 0);) ++dU;
        if (cU[dU] > (yU[dU] || 0) && --NU, (qU = null == gU ? gU = hU.precision : pU ? gU + (Pg(tU) - Pg(aU)) + 1 : gU) < 0) return new hU(0);
        if (qU = qU / 7 + 2 | 0, dU = 0, 1 == GU)
          for (AU = 0, cU = cU[0], qU++;
            (dU < iU || AU) && qU--; dU++) CU = AU * Lg + (yU[dU] || 0), xU[dU] = CU / cU | 0, AU = CU % cU | 0;
        else {
          for ((AU = Lg / (cU[0] + 1) | 0) > 1 && (cU = UU(cU, AU), yU = UU(yU, AU), GU = cU.length, iU = yU.length), vU = GU, eU = (LU = yU.slice(0, GU)).length; eU < GU;) LU[eU++] = 0;
          (PU = cU.slice()).unshift(0), sU = cU[0], cU[1] >= Lg / 2 && ++sU;
          do {
            AU = 0, (nU = uU(cU, LU, GU, eU)) < 0 ? (bU = LU[0], GU != eU && (bU = bU * Lg + (LU[1] || 0)), (AU = bU / sU | 0) > 1 ? (AU >= Lg && (AU = Lg - 1), 1 == (nU = uU(oU = UU(cU, AU), LU, WU = oU.length, eU = LU.length)) && (AU--, FU(oU, GU < WU ? PU : cU, WU))) : (0 == AU && (nU = AU = 1), oU = cU.slice()), (WU = oU.length) < eU && oU.unshift(0), FU(LU, oU, eU), -1 == nU && (nU = uU(cU, LU, GU, eU = LU.length)) < 1 && (AU++, FU(LU, GU < eU ? PU : cU, eU)), eU = LU.length) : 0 === nU && (AU++, LU = [0]), xU[dU++] = AU, nU && LU[0] ? LU[eU++] = yU[vU] || 0 : (LU = [yU[vU]], eU = 1)
          } while ((vU++ < iU || void 0 !== LU[0]) && qU--)
        }
        return xU[0] || xU.shift(), KU.e = NU, zg(KU, pU ? gU + Pg(KU) + 1 : gU)
      }
    }();

    function Gg(UU, uU) {
      var FU, tU, aU, gU, pU, nU = 0,
        NU = 0,
        dU = UU.constructor,
        AU = dU.precision;
      if (Pg(UU) > 16) throw Error(og + Pg(UU));
      if (!UU.s) return new dU(pg);
      for (null == uU ? (Ng = !1, pU = AU) : pU = uU, gU = new dU(.03125); UU.abs().gte(.1);) UU = UU.times(gU), NU += 5;
      for (pU += Math.log(Kg(2, NU)) / Math.LN10 * 2 + 5 | 0, FU = tU = aU = new dU(pg), dU.precision = pU;;) {
        if (tU = zg(tU.times(UU), pU), FU = FU.times(++nU), ig((gU = aU.plus(sg(tU, FU, pU))).d).slice(0, pU) === ig(aU.d).slice(0, pU)) {
          for (; NU--;) aU = zg(aU.times(aU), pU);
          return dU.precision = AU, null == uU ? (Ng = !0, zg(aU, AU)) : aU
        }
        aU = gU
      }
    }

    function Pg(UU) {
      for (var uU = 7 * UU.e, FU = UU.d[0]; FU >= 10; FU /= 10) uU++;
      return uU
    }

    function hg(UU, uU, FU) {
      if (uU > UU.LN10.sd()) throw Ng = !0, FU && (UU.precision = FU), Error(dg + "LN10 precision limit exceeded");
      return zg(new UU(UU.LN10), uU)
    }

    function Eg(UU) {
      for (var uU = ""; UU--;) uU += "0";
      return uU
    }

    function yg(UU, uU) {
      var FU, tU, aU, gU, pU, nU, NU, dU, AU, oU = 1,
        WU = UU,
        KU = WU.d,
        xU = WU.constructor,
        LU = xU.precision;
      if (WU.s < 1) throw Error(dg + (WU.s ? "NaN" : "-Infinity"));
      if (WU.eq(pg)) return new xU(0);
      if (null == uU ? (Ng = !1, dU = LU) : dU = uU, WU.eq(10)) return null == uU && (Ng = !0), hg(xU, dU);
      if (dU += 10, xU.precision = dU, tU = (FU = ig(KU)).charAt(0), gU = Pg(WU), !(Math.abs(gU) < 15e14)) return NU = hg(xU, dU + 2, LU).times(gU + ""), WU = yg(new xU(tU + "." + FU.slice(1)), dU - 10).plus(NU), xU.precision = LU, null == uU ? (Ng = !0, zg(WU, LU)) : WU;
      for (; tU < 7 && 1 != tU || 1 == tU && FU.charAt(1) > 3;) tU = (FU = ig((WU = WU.times(UU)).d)).charAt(0), oU++;
      for (gU = Pg(WU), tU > 1 ? (WU = new xU("0." + FU), gU++) : WU = new xU(tU + "." + FU.slice(1)), nU = pU = WU = sg(WU.minus(pg), WU.plus(pg), dU), AU = zg(WU.times(WU), dU), aU = 3;;) {
        if (pU = zg(pU.times(AU), dU), ig((NU = nU.plus(sg(pU, new xU(aU), dU))).d).slice(0, dU) === ig(nU.d).slice(0, dU)) return nU = nU.times(2), 0 !== gU && (nU = nU.plus(hg(xU, dU + 2, LU).times(gU + ""))), nU = sg(nU, new xU(oU), dU), xU.precision = LU, null == uU ? (Ng = !0, zg(nU, LU)) : nU;
        nU = NU, aU += 2
      }
    }

    function cg(UU, uU) {
      var FU, tU, aU;
      for ((FU = uU.indexOf(".")) > -1 && (uU = uU.replace(".", "")), (tU = uU.search(/e/i)) > 0 ? (FU < 0 && (FU = tU), FU += +uU.slice(tU + 1), uU = uU.substring(0, tU)) : FU < 0 && (FU = uU.length), tU = 0; 48 === uU.charCodeAt(tU);) ++tU;
      for (aU = uU.length; 48 === uU.charCodeAt(aU - 1);) --aU;
      if (uU = uU.slice(tU, aU)) {
        if (aU -= tU, FU = FU - tU - 1, UU.e = Wg(FU / 7), UU.d = [], tU = (FU + 1) % 7, FU < 0 && (tU += 7), tU < aU) {
          for (tU && UU.d.push(+uU.slice(0, tU)), aU -= 7; tU < aU;) UU.d.push(+uU.slice(tU, tU += 7));
          tU = 7 - (uU = uU.slice(tU)).length
        } else tU -= aU;
        for (; tU--;) uU += "0";
        if (UU.d.push(+uU), Ng && (UU.e > bg || UU.e < -bg)) throw Error(og + FU)
      } else UU.s = 0, UU.e = 0, UU.d = [0];
      return UU
    }

    function zg(UU, uU, FU) {
      var tU, aU, gU, pU, nU, NU, dU, AU, oU = UU.d;
      for (pU = 1, gU = oU[0]; gU >= 10; gU /= 10) pU++;
      if ((tU = uU - pU) < 0) tU += 7, aU = uU, dU = oU[AU = 0];
      else {
        if ((AU = Math.ceil((tU + 1) / 7)) >= (gU = oU.length)) return UU;
        for (dU = gU = oU[AU], pU = 1; gU >= 10; gU /= 10) pU++;
        aU = (tU %= 7) - 7 + pU
      }
      if (void 0 !== FU && (nU = dU / (gU = Kg(10, pU - aU - 1)) % 10 | 0, NU = uU < 0 || void 0 !== oU[AU + 1] || dU % gU, NU = FU < 4 ? (nU || NU) && (0 == FU || FU == (UU.s < 0 ? 3 : 2)) : nU > 5 || 5 == nU && (4 == FU || NU || 6 == FU && (tU > 0 ? aU > 0 ? dU / Kg(10, pU - aU) : 0 : oU[AU - 1]) % 10 & 1 || FU == (UU.s < 0 ? 8 : 7))), uU < 1 || !oU[0]) return NU ? (gU = Pg(UU), oU.length = 1, uU = uU - gU - 1, oU[0] = Kg(10, (7 - uU % 7) % 7), UU.e = Wg(-uU / 7) || 0) : (oU.length = 1, oU[0] = UU.e = UU.s = 0), UU;
      if (0 == tU ? (oU.length = AU, gU = 1, AU--) : (oU.length = AU + 1, gU = Kg(10, 7 - tU), oU[AU] = aU > 0 ? (dU / Kg(10, pU - aU) % Kg(10, aU) | 0) * gU : 0), NU)
        for (;;) {
          if (0 == AU) {
            (oU[0] += gU) == Lg && (oU[0] = 1, ++UU.e);
            break
          }
          if (oU[AU] += gU, oU[AU] != Lg) break;
          oU[AU--] = 0, gU = 1
        }
      for (tU = oU.length; 0 === oU[--tU];) oU.pop();
      if (Ng && (UU.e > bg || UU.e < -bg)) throw Error(og + Pg(UU));
      return UU
    }

    function Jg(UU, uU) {
      var FU, tU, aU, gU, pU, nU, NU, dU, AU, oU, WU = UU.constructor,
        KU = WU.precision;
      if (!UU.s || !uU.s) return uU.s ? uU.s = -uU.s : uU = new WU(UU), Ng ? zg(uU, KU) : uU;
      if (NU = UU.d, oU = uU.d, tU = uU.e, dU = UU.e, NU = NU.slice(), pU = dU - tU) {
        for ((AU = pU < 0) ? (FU = NU, pU = -pU, nU = oU.length) : (FU = oU, tU = dU, nU = NU.length), pU > (aU = Math.max(Math.ceil(KU / 7), nU) + 2) && (pU = aU, FU.length = 1), FU.reverse(), aU = pU; aU--;) FU.push(0);
        FU.reverse()
      } else {
        for ((AU = (aU = NU.length) < (nU = oU.length)) && (nU = aU), aU = 0; aU < nU; aU++)
          if (NU[aU] != oU[aU]) {
            AU = NU[aU] < oU[aU];
            break
          } pU = 0
      }
      for (AU && (FU = NU, NU = oU, oU = FU, uU.s = -uU.s), nU = NU.length, aU = oU.length - nU; aU > 0; --aU) NU[nU++] = 0;
      for (aU = oU.length; aU > pU;) {
        if (NU[--aU] < oU[aU]) {
          for (gU = aU; gU && 0 === NU[--gU];) NU[gU] = Lg - 1;
          --NU[gU], NU[aU] += Lg
        }
        NU[aU] -= oU[aU]
      }
      for (; 0 === NU[--nU];) NU.pop();
      for (; 0 === NU[0]; NU.shift()) --tU;
      return NU[0] ? (uU.d = NU, uU.e = tU, Ng ? zg(uU, KU) : uU) : new WU(0)
    }

    function Sg(UU, uU, FU) {
      var tU, aU = Pg(UU),
        gU = ig(UU.d),
        pU = gU.length;
      return uU ? (FU && (tU = FU - pU) > 0 ? gU = gU.charAt(0) + "." + gU.slice(1) + Eg(tU) : pU > 1 && (gU = gU.charAt(0) + "." + gU.slice(1)), gU = gU + (aU < 0 ? "e" : "e+") + aU) : aU < 0 ? (gU = "0." + Eg(-aU - 1) + gU, FU && (tU = FU - pU) > 0 && (gU += Eg(tU))) : aU >= pU ? (gU += Eg(aU + 1 - pU), FU && (tU = FU - aU - 1) > 0 && (gU = gU + "." + Eg(tU))) : ((tU = aU + 1) < pU && (gU = gU.slice(0, tU) + "." + gU.slice(tU)), FU && (tU = FU - pU) > 0 && (aU + 1 === pU && (gU += "."), gU += Eg(tU))), UU.s < 0 ? "-" + gU : gU
    }

    function Zg(UU, uU) {
      if (UU.length > uU) return UU.length = uU, !0
    }

    function jg(UU) {
      if (!UU || "object" !== typeof UU) throw Error(dg + "Object expected");
      var uU, FU, tU, aU = ["precision", 1, ng, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (uU = 0; uU < aU.length; uU += 3)
        if (void 0 !== (tU = UU[FU = aU[uU]])) {
          if (!(Wg(tU) === tU && tU >= aU[uU + 1] && tU <= aU[uU + 2])) throw Error(Ag + FU + ": " + tU);
          this[FU] = tU
        } if (void 0 !== (tU = UU[FU = "LN10"])) {
        if (tU != Math.LN10) throw Error(Ag + FU + ": " + tU);
        this[FU] = new this(tU)
      }
      return this
    }
    var Qg = function UU(uU) {
      var FU, tU, aU;

      function gU(UU) {
        var uU = this;
        if (!(uU instanceof gU)) return new gU(UU);
        if (uU.constructor = gU, UU instanceof gU) return uU.s = UU.s, uU.e = UU.e, void(uU.d = (UU = UU.d) ? UU.slice() : UU);
        if ("number" === typeof UU) {
          if (0 * UU !== 0) throw Error(Ag + UU);
          if (UU > 0) uU.s = 1;
          else {
            if (!(UU < 0)) return uU.s = 0, uU.e = 0, void(uU.d = [0]);
            UU = -UU, uU.s = -1
          }
          return UU === ~~UU && UU < 1e7 ? (uU.e = 0, void(uU.d = [UU])) : cg(uU, UU.toString())
        }
        if ("string" !== typeof UU) throw Error(Ag + UU);
        if (45 === UU.charCodeAt(0) ? (UU = UU.slice(1), uU.s = -1) : uU.s = 1, !xg.test(UU)) throw Error(Ag + UU);
        cg(uU, UU)
      }
      if (gU.prototype = qg, gU.ROUND_UP = 0, gU.ROUND_DOWN = 1, gU.ROUND_CEIL = 2, gU.ROUND_FLOOR = 3, gU.ROUND_HALF_UP = 4, gU.ROUND_HALF_DOWN = 5, gU.ROUND_HALF_EVEN = 6, gU.ROUND_HALF_CEIL = 7, gU.ROUND_HALF_FLOOR = 8, gU.clone = UU, gU.config = gU.set = jg, void 0 === uU && (uU = {}), uU)
        for (aU = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], FU = 0; FU < aU.length;) uU.hasOwnProperty(tU = aU[FU++]) || (uU[tU] = this[tU]);
      return gU.config(uU), gU
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    pg = new Qg(1);
    var rg;
    ! function(UU) {
      UU.AED = "aed", UU.AFN = "afn", UU.ALL = "all", UU.AMD = "amd", UU.ANG = "ang", UU.AOA = "aoa", UU.ARS = "ars", UU.AUD = "aud", UU.AWG = "awg", UU.AZN = "azn", UU.BAM = "bam", UU.BBD = "bbd", UU.BDT = "bdt", UU.BGN = "bgn", UU.BHD = "bhd", UU.BIF = "bif", UU.BMD = "bmd", UU.BND = "bnd", UU.BOB = "bob", UU.BOV = "bov", UU.BRL = "brl", UU.BSD = "bsd", UU.BTN = "btn", UU.BWP = "bwp", UU.BYN = "byn", UU.BYR = "byr", UU.BZD = "bzd", UU.CAD = "cad", UU.CDF = "cdf", UU.CHE = "che", UU.CHF = "chf", UU.CHW = "chw", UU.CLF = "clf", UU.CLP = "clp", UU.CNY = "cny", UU.COP = "cop", UU.COU = "cou", UU.CRC = "crc", UU.CUC = "cuc", UU.CUP = "cup", UU.CVE = "cve", UU.CZK = "czk", UU.DJF = "djf", UU.DKK = "dkk", UU.DOP = "dop", UU.DZD = "dzd", UU.EGP = "egp", UU.ERN = "ern", UU.ETB = "etb", UU.EUR = "eur", UU.FJD = "fjd", UU.FKP = "fkp", UU.GBP = "gbp", UU.GEL = "gel", UU.GHS = "ghs", UU.GIP = "gip", UU.GMD = "gmd", UU.GNF = "gnf", UU.GTQ = "gtq", UU.GYD = "gyd", UU.HKD = "hkd", UU.HNL = "hnl", UU.HRK = "hrk", UU.HTG = "htg", UU.HUF = "huf", UU.IDR = "idr", UU.ILS = "ils", UU.INR = "inr", UU.IQD = "iqd", UU.IRR = "irr", UU.ISK = "isk", UU.JMD = "jmd", UU.JOD = "jod", UU.JPY = "jpy", UU.KES = "kes", UU.KGS = "kgs", UU.KHR = "khr", UU.KMF = "kmf", UU.KPW = "kpw", UU.KRW = "krw", UU.KWD = "kwd", UU.KYD = "kyd", UU.KZT = "kzt", UU.LAK = "lak", UU.LBP = "lbp", UU.LKR = "lkr", UU.LRD = "lrd", UU.LSL = "lsl", UU.LTL = "ltl", UU.LVL = "lvl", UU.LYD = "lyd", UU.MAD = "mad", UU.MDL = "mdl", UU.MGA = "mga", UU.MKD = "mkd", UU.MMK = "mmk", UU.MNT = "mnt", UU.MOP = "mop", UU.MRO = "mro", UU.MUR = "mur", UU.MVR = "mvr", UU.MWK = "mwk", UU.MXN = "mxn", UU.MXV = "mxv", UU.MYR = "myr", UU.MZN = "mzn", UU.NAD = "nad", UU.NGN = "ngn", UU.NIO = "nio", UU.NOK = "nok", UU.NPR = "npr", UU.NZD = "nzd", UU.OMR = "omr", UU.PAB = "pab", UU.PEN = "pen", UU.PGK = "pgk", UU.PHP = "php", UU.PKR = "pkr", UU.PLN = "pln", UU.PYG = "pyg", UU.QAR = "qar", UU.RON = "ron", UU.RSD = "rsd", UU.RUB = "rub", UU.RWF = "rwf", UU.SAR = "sar", UU.SBD = "sbd", UU.SCR = "scr", UU.SDG = "sdg", UU.SEK = "sek", UU.SGD = "sgd", UU.SHP = "shp", UU.SLL = "sll", UU.SOS = "sos", UU.SRD = "srd", UU.SSP = "ssp", UU.STD = "std", UU.SVC = "svc", UU.SYP = "syp", UU.SZL = "szl", UU.THB = "thb", UU.TJS = "tjs", UU.TMT = "tmt", UU.TND = "tnd", UU.TOP = "top", UU.TRY = "try", UU.TTD = "ttd", UU.TWD = "twd", UU.TZS = "tzs", UU.UAH = "uah", UU.UGX = "ugx", UU.USD = "usd", UU.USN = "usn", UU.USS = "uss", UU.UYI = "uyi", UU.UYU = "uyu", UU.UZS = "uzs", UU.VEF = "vef", UU.VND = "vnd", UU.VUV = "vuv", UU.WST = "wst", UU.XAF = "xaf", UU.XAG = "xag", UU.XAU = "xau", UU.XBA = "xba", UU.XBB = "xbb", UU.XBC = "xbc", UU.XBD = "xbd", UU.XCD = "xcd", UU.XDR = "xdr", UU.XFU = "xfu", UU.XOF = "xof", UU.XPD = "xpd", UU.XPF = "xpf", UU.XPT = "xpt", UU.XSU = "xsu", UU.XTS = "xts", UU.XUA = "xua", UU.YER = "yer", UU.ZAR = "zar", UU.ZMW = "zmw", UU.ZWL = "zwl"
    }(rg || (rg = {}));
    rg.AED, rg.AFN, rg.ALL, rg.AMD, rg.ANG, rg.AOA, rg.ARS, rg.AUD, rg.AWG, rg.AZN, rg.BAM, rg.BBD, rg.BDT, rg.BGN, rg.BHD, rg.BIF, rg.BMD, rg.BND, rg.BOB, rg.BOV, rg.BRL, rg.BSD, rg.BTN, rg.BWP, rg.BYR, rg.BYN, rg.BZD, rg.CAD, rg.CDF, rg.CHE, rg.CHF, rg.CHW, rg.CLF, rg.CLP, rg.CNY, rg.COP, rg.COU, rg.CRC, rg.CUC, rg.CUP, rg.CVE, rg.CZK, rg.DJF, rg.DKK, rg.DOP, rg.DZD, rg.EGP, rg.ERN, rg.ETB, rg.EUR, rg.FJD, rg.FKP, rg.GBP, rg.GEL, rg.GHS, rg.GIP, rg.GMD, rg.GNF, rg.GTQ, rg.GYD, rg.HKD, rg.HNL, rg.HRK, rg.HTG, rg.HUF, rg.IDR, rg.ILS, rg.INR, rg.IQD, rg.IRR, rg.ISK, rg.JMD, rg.JOD, rg.JPY, rg.KES, rg.KGS, rg.KHR, rg.KMF, rg.KPW, rg.KRW, rg.KWD, rg.KYD, rg.KZT, rg.LAK, rg.LBP, rg.LKR, rg.LRD, rg.LSL, rg.LTL, rg.LVL, rg.LYD, rg.MAD, rg.MDL, rg.MGA, rg.MKD, rg.MMK, rg.MNT, rg.MOP, rg.MRO, rg.MUR, rg.MVR, rg.MWK, rg.MXN, rg.MXV, rg.MYR, rg.MZN, rg.NAD, rg.NGN, rg.NIO, rg.NOK, rg.NPR, rg.NZD, rg.OMR, rg.PAB, rg.PEN, rg.PGK, rg.PHP, rg.PKR, rg.PLN, rg.PYG, rg.QAR, rg.RON, rg.RSD, rg.RUB, rg.RWF, rg.SAR, rg.SBD, rg.SCR, rg.SDG, rg.SEK, rg.SGD, rg.SHP, rg.SLL, rg.SOS, rg.SRD, rg.SSP, rg.STD, rg.SVC, rg.SYP, rg.SZL, rg.THB, rg.TJS, rg.TMT, rg.TND, rg.TOP, rg.TRY, rg.TTD, rg.TWD, rg.TZS, rg.UAH, rg.UGX, rg.USD, rg.USN, rg.USS, rg.UYI, rg.UYU, rg.UZS, rg.VEF, rg.VND, rg.VUV, rg.WST, rg.XAF, rg.XAG, rg.XAU, rg.XBA, rg.XBB, rg.XBC, rg.XBD, rg.XCD, rg.XDR, rg.XFU, rg.XOF, rg.XPD, rg.XPF, rg.XPT, rg.XSU, rg.XTS, rg.XUA, rg.YER, rg.ZAR, rg.ZMW, rg.ZWL;
    var Ig = {
      exports: {}
    };
    ! function(UU, uU) {
      var FU = "__lodash_hash_undefined__",
        tU = 9007199254740991,
        gU = "[object Arguments]",
        pU = "[object Array]",
        nU = "[object Boolean]",
        NU = "[object Date]",
        dU = "[object Error]",
        AU = "[object Function]",
        oU = "[object Map]",
        WU = "[object Number]",
        KU = "[object Object]",
        xU = "[object Promise]",
        LU = "[object RegExp]",
        eU = "[object Set]",
        bU = "[object String]",
        qU = "[object Symbol]",
        CU = "[object WeakMap]",
        vU = "[object ArrayBuffer]",
        iU = "[object DataView]",
        sU = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        GU = /^\w*$/,
        PU = /^\./,
        hU = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        EU = /\\(\\)?/g,
        yU = /^\[object .+?Constructor\]$/,
        cU = /^(?:0|[1-9]\d*)$/,
        zU = {};
      zU["[object Float32Array]"] = zU["[object Float64Array]"] = zU["[object Int8Array]"] = zU["[object Int16Array]"] = zU["[object Int32Array]"] = zU["[object Uint8Array]"] = zU["[object Uint8ClampedArray]"] = zU["[object Uint16Array]"] = zU["[object Uint32Array]"] = !0, zU[gU] = zU[pU] = zU[vU] = zU[nU] = zU[iU] = zU[NU] = zU[dU] = zU[AU] = zU[oU] = zU[WU] = zU[KU] = zU[LU] = zU[eU] = zU[bU] = zU[CU] = !1;
      var JU = "object" == typeof aU && aU && aU.Object === Object && aU,
        SU = "object" == typeof self && self && self.Object === Object && self,
        ZU = JU || SU || Function("return this")(),
        jU = uU && !uU.nodeType && uU,
        QU = jU && UU && !UU.nodeType && UU,
        rU = QU && QU.exports === jU && JU.process,
        IU = function() {
          try {
            return rU && rU.binding("util")
          } catch (UU) {}
        }(),
        kU = IU && IU.isTypedArray;

      function BU(UU, uU) {
        for (var FU = -1, tU = UU ? UU.length : 0; ++FU < tU && !1 !== uU(UU[FU], FU, UU););
        return UU
      }

      function MU(UU, uU) {
        for (var FU = -1, tU = UU ? UU.length : 0; ++FU < tU;)
          if (uU(UU[FU], FU, UU)) return !0;
        return !1
      }

      function XU(UU) {
        var uU = !1;
        if (null != UU && "function" != typeof UU.toString) try {
          uU = !!(UU + "")
        } catch (FU) {}
        return uU
      }

      function RU(UU) {
        var uU = -1,
          FU = Array(UU.size);
        return UU.forEach((function(UU, tU) {
          FU[++uU] = [tU, UU]
        })), FU
      }

      function fU(UU, uU) {
        return function(FU) {
          return UU(uU(FU))
        }
      }

      function lU(UU) {
        var uU = -1,
          FU = Array(UU.size);
        return UU.forEach((function(UU) {
          FU[++uU] = UU
        })), FU
      }
      var OU = Array.prototype,
        TU = Function.prototype,
        HU = Object.prototype,
        mU = ZU["__core-js_shared__"],
        wU = function() {
          var UU = /[^.]+$/.exec(mU && mU.keys && mU.keys.IE_PROTO || "");
          return UU ? "Symbol(src)_1." + UU : ""
        }(),
        YU = TU.toString,
        VU = HU.hasOwnProperty,
        DU = HU.toString,
        Uu = RegExp("^" + YU.call(VU).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        uu = ZU.Symbol,
        Fu = ZU.Uint8Array,
        tu = fU(Object.getPrototypeOf, Object),
        au = Object.create,
        gu = HU.propertyIsEnumerable,
        pu = OU.splice,
        nu = fU(Object.keys, Object),
        Nu = Ru(ZU, "DataView"),
        du = Ru(ZU, "Map"),
        Au = Ru(ZU, "Promise"),
        ou = Ru(ZU, "Set"),
        Wu = Ru(ZU, "WeakMap"),
        Ku = Ru(Object, "create"),
        xu = Yu(Nu),
        Lu = Yu(du),
        eu = Yu(Au),
        bu = Yu(ou),
        qu = Yu(Wu),
        Cu = uu ? uu.prototype : void 0,
        vu = Cu ? Cu.valueOf : void 0,
        iu = Cu ? Cu.toString : void 0;

      function su(UU) {
        var uU = -1,
          FU = UU ? UU.length : 0;
        for (this.clear(); ++uU < FU;) {
          var tU = UU[uU];
          this.set(tU[0], tU[1])
        }
      }

      function Gu(UU) {
        var uU = -1,
          FU = UU ? UU.length : 0;
        for (this.clear(); ++uU < FU;) {
          var tU = UU[uU];
          this.set(tU[0], tU[1])
        }
      }

      function Pu(UU) {
        var uU = -1,
          FU = UU ? UU.length : 0;
        for (this.clear(); ++uU < FU;) {
          var tU = UU[uU];
          this.set(tU[0], tU[1])
        }
      }

      function hu(UU) {
        var uU = -1,
          FU = UU ? UU.length : 0;
        for (this.__data__ = new Pu; ++uU < FU;) this.add(UU[uU])
      }

      function Eu(UU) {
        this.__data__ = new Gu(UU)
      }

      function yu(UU, uU) {
        var FU = uF(UU) || UF(UU) ? function(UU, uU) {
            for (var FU = -1, tU = Array(UU); ++FU < UU;) tU[FU] = uU(FU);
            return tU
          }(UU.length, String) : [],
          tU = FU.length,
          aU = !!tU;
        for (var gU in UU) !uU && !VU.call(UU, gU) || aU && ("length" == gU || lu(gU, tU)) || FU.push(gU);
        return FU
      }

      function cu(UU, uU) {
        for (var FU = UU.length; FU--;)
          if (Du(UU[FU][0], uU)) return FU;
        return -1
      }
      su.prototype.clear = function() {
        this.__data__ = Ku ? Ku(null) : {}
      }, su.prototype.delete = function(UU) {
        return this.has(UU) && delete this.__data__[UU]
      }, su.prototype.get = function(UU) {
        var uU = this.__data__;
        if (Ku) {
          var tU = uU[UU];
          return tU === FU ? void 0 : tU
        }
        return VU.call(uU, UU) ? uU[UU] : void 0
      }, su.prototype.has = function(UU) {
        var uU = this.__data__;
        return Ku ? void 0 !== uU[UU] : VU.call(uU, UU)
      }, su.prototype.set = function(UU, uU) {
        return this.__data__[UU] = Ku && void 0 === uU ? FU : uU, this
      }, Gu.prototype.clear = function() {
        this.__data__ = []
      }, Gu.prototype.delete = function(UU) {
        var uU = this.__data__,
          FU = cu(uU, UU);
        return !(FU < 0) && (FU == uU.length - 1 ? uU.pop() : pu.call(uU, FU, 1), !0)
      }, Gu.prototype.get = function(UU) {
        var uU = this.__data__,
          FU = cu(uU, UU);
        return FU < 0 ? void 0 : uU[FU][1]
      }, Gu.prototype.has = function(UU) {
        return cu(this.__data__, UU) > -1
      }, Gu.prototype.set = function(UU, uU) {
        var FU = this.__data__,
          tU = cu(FU, UU);
        return tU < 0 ? FU.push([UU, uU]) : FU[tU][1] = uU, this
      }, Pu.prototype.clear = function() {
        this.__data__ = {
          hash: new su,
          map: new(du || Gu),
          string: new su
        }
      }, Pu.prototype.delete = function(UU) {
        return Xu(this, UU).delete(UU)
      }, Pu.prototype.get = function(UU) {
        return Xu(this, UU).get(UU)
      }, Pu.prototype.has = function(UU) {
        return Xu(this, UU).has(UU)
      }, Pu.prototype.set = function(UU, uU) {
        return Xu(this, UU).set(UU, uU), this
      }, hu.prototype.add = hu.prototype.push = function(UU) {
        return this.__data__.set(UU, FU), this
      }, hu.prototype.has = function(UU) {
        return this.__data__.has(UU)
      }, Eu.prototype.clear = function() {
        this.__data__ = new Gu
      }, Eu.prototype.delete = function(UU) {
        return this.__data__.delete(UU)
      }, Eu.prototype.get = function(UU) {
        return this.__data__.get(UU)
      }, Eu.prototype.has = function(UU) {
        return this.__data__.has(UU)
      }, Eu.prototype.set = function(UU, uU) {
        var FU = this.__data__;
        if (FU instanceof Gu) {
          var tU = FU.__data__;
          if (!du || tU.length < 199) return tU.push([UU, uU]), this;
          FU = this.__data__ = new Pu(tU)
        }
        return FU.set(UU, uU), this
      };
      var zu, Ju = function(UU, uU, FU) {
        for (var tU = -1, aU = Object(UU), gU = FU(UU), pU = gU.length; pU--;) {
          var nU = gU[zu ? pU : ++tU];
          if (!1 === uU(aU[nU], nU, aU)) break
        }
        return UU
      };

      function Su(UU, uU) {
        return UU && Ju(UU, uU, AF)
      }

      function Zu(UU, uU) {
        for (var FU = 0, tU = (uU = Ou(uU, UU) ? [uU] : Bu(uU)).length; null != UU && FU < tU;) UU = UU[wu(uU[FU++])];
        return FU && FU == tU ? UU : void 0
      }

      function ju(UU, uU) {
        return null != UU && uU in Object(UU)
      }

      function Qu(UU, uU, FU, tU, aU) {
        return UU === uU || (null == UU || null == uU || !gF(UU) && !pF(uU) ? UU !== UU && uU !== uU : function(UU, uU, FU, tU, aU, AU) {
          var xU = uF(UU),
            CU = uF(uU),
            sU = pU,
            GU = pU;
          xU || (sU = (sU = fu(UU)) == gU ? KU : sU);
          CU || (GU = (GU = fu(uU)) == gU ? KU : GU);
          var PU = sU == KU && !XU(UU),
            hU = GU == KU && !XU(uU),
            EU = sU == GU;
          if (EU && !PU) return AU || (AU = new Eu), xU || dF(UU) ? Mu(UU, uU, FU, tU, aU, AU) : function(UU, uU, FU, tU, aU, gU, pU) {
            switch (FU) {
              case iU:
                if (UU.byteLength != uU.byteLength || UU.byteOffset != uU.byteOffset) return !1;
                UU = UU.buffer, uU = uU.buffer;
              case vU:
                return !(UU.byteLength != uU.byteLength || !tU(new Fu(UU), new Fu(uU)));
              case nU:
              case NU:
              case WU:
                return Du(+UU, +uU);
              case dU:
                return UU.name == uU.name && UU.message == uU.message;
              case LU:
              case bU:
                return UU == uU + "";
              case oU:
                var AU = RU;
              case eU:
                var KU = 2 & gU;
                if (AU || (AU = lU), UU.size != uU.size && !KU) return !1;
                var xU = pU.get(UU);
                if (xU) return xU == uU;
                gU |= 1, pU.set(UU, uU);
                var CU = Mu(AU(UU), AU(uU), tU, aU, gU, pU);
                return pU.delete(UU), CU;
              case qU:
                if (vu) return vu.call(UU) == vu.call(uU)
            }
            return !1
          }(UU, uU, sU, FU, tU, aU, AU);
          if (!(2 & aU)) {
            var yU = PU && VU.call(UU, "__wrapped__"),
              cU = hU && VU.call(uU, "__wrapped__");
            if (yU || cU) {
              var zU = yU ? UU.value() : UU,
                JU = cU ? uU.value() : uU;
              return AU || (AU = new Eu), FU(zU, JU, tU, aU, AU)
            }
          }
          if (!EU) return !1;
          return AU || (AU = new Eu),
            function(UU, uU, FU, tU, aU, gU) {
              var pU = 2 & aU,
                nU = AF(UU),
                NU = nU.length,
                dU = AF(uU),
                AU = dU.length;
              if (NU != AU && !pU) return !1;
              var oU = NU;
              for (; oU--;) {
                var WU = nU[oU];
                if (!(pU ? WU in uU : VU.call(uU, WU))) return !1
              }
              var KU = gU.get(UU);
              if (KU && gU.get(uU)) return KU == uU;
              var xU = !0;
              gU.set(UU, uU), gU.set(uU, UU);
              var LU = pU;
              for (; ++oU < NU;) {
                var eU = UU[WU = nU[oU]],
                  bU = uU[WU];
                if (tU) var qU = pU ? tU(bU, eU, WU, uU, UU, gU) : tU(eU, bU, WU, UU, uU, gU);
                if (!(void 0 === qU ? eU === bU || FU(eU, bU, tU, aU, gU) : qU)) {
                  xU = !1;
                  break
                }
                LU || (LU = "constructor" == WU)
              }
              if (xU && !LU) {
                var CU = UU.constructor,
                  vU = uU.constructor;
                CU == vU || !("constructor" in UU) || !("constructor" in uU) || "function" == typeof CU && CU instanceof CU && "function" == typeof vU && vU instanceof vU || (xU = !1)
              }
              return gU.delete(UU), gU.delete(uU), xU
            }(UU, uU, FU, tU, aU, AU)
        }(UU, uU, Qu, FU, tU, aU))
      }

      function ru(UU) {
        return !(!gF(UU) || (uU = UU, wU && wU in uU)) && (tF(UU) || XU(UU) ? Uu : yU).test(Yu(UU));
        var uU
      }

      function Iu(UU) {
        return "function" == typeof UU ? UU : null == UU ? oF : "object" == typeof UU ? uF(UU) ? function(UU, uU) {
          if (Ou(UU) && Tu(uU)) return Hu(wu(UU), uU);
          return function(FU) {
            var tU = function(UU, uU, FU) {
              var tU = null == UU ? void 0 : Zu(UU, uU);
              return void 0 === tU ? FU : tU
            }(FU, UU);
            return void 0 === tU && tU === uU ? function(UU, uU) {
              return null != UU && function(UU, uU, FU) {
                uU = Ou(uU, UU) ? [uU] : Bu(uU);
                var tU, aU = -1,
                  gU = uU.length;
                for (; ++aU < gU;) {
                  var pU = wu(uU[aU]);
                  if (!(tU = null != UU && FU(UU, pU))) break;
                  UU = UU[pU]
                }
                if (tU) return tU;
                gU = UU ? UU.length : 0;
                return !!gU && aF(gU) && lu(pU, gU) && (uF(UU) || UF(UU))
              }(UU, uU, ju)
            }(FU, UU) : Qu(uU, tU, void 0, 3)
          }
        }(UU[0], UU[1]) : function(UU) {
          var uU = function(UU) {
            var uU = AF(UU),
              FU = uU.length;
            for (; FU--;) {
              var tU = uU[FU],
                aU = UU[tU];
              uU[FU] = [tU, aU, Tu(aU)]
            }
            return uU
          }(UU);
          if (1 == uU.length && uU[0][2]) return Hu(uU[0][0], uU[0][1]);
          return function(FU) {
            return FU === UU || function(UU, uU, FU, tU) {
              var aU = FU.length,
                gU = aU,
                pU = !tU;
              if (null == UU) return !gU;
              for (UU = Object(UU); aU--;) {
                var nU = FU[aU];
                if (pU && nU[2] ? nU[1] !== UU[nU[0]] : !(nU[0] in UU)) return !1
              }
              for (; ++aU < gU;) {
                var NU = (nU = FU[aU])[0],
                  dU = UU[NU],
                  AU = nU[1];
                if (pU && nU[2]) {
                  if (void 0 === dU && !(NU in UU)) return !1
                } else {
                  var oU = new Eu;
                  if (tU) var WU = tU(dU, AU, NU, UU, uU, oU);
                  if (!(void 0 === WU ? Qu(AU, dU, tU, 3, oU) : WU)) return !1
                }
              }
              return !0
            }(FU, UU, uU)
          }
        }(UU) : function(UU) {
          return Ou(UU) ? (uU = wu(UU), function(UU) {
            return null == UU ? void 0 : UU[uU]
          }) : function(UU) {
            return function(uU) {
              return Zu(uU, UU)
            }
          }(UU);
          var uU
        }(UU)
      }

      function ku(UU) {
        if (! function(UU) {
            var uU = UU && UU.constructor,
              FU = "function" == typeof uU && uU.prototype || HU;
            return UU === FU
          }(UU)) return nu(UU);
        var uU = [];
        for (var FU in Object(UU)) VU.call(UU, FU) && "constructor" != FU && uU.push(FU);
        return uU
      }

      function Bu(UU) {
        return uF(UU) ? UU : mu(UU)
      }

      function Mu(UU, uU, FU, tU, aU, gU) {
        var pU = 2 & aU,
          nU = UU.length,
          NU = uU.length;
        if (nU != NU && !(pU && NU > nU)) return !1;
        var dU = gU.get(UU);
        if (dU && gU.get(uU)) return dU == uU;
        var AU = -1,
          oU = !0,
          WU = 1 & aU ? new hu : void 0;
        for (gU.set(UU, uU), gU.set(uU, UU); ++AU < nU;) {
          var KU = UU[AU],
            xU = uU[AU];
          if (tU) var LU = pU ? tU(xU, KU, AU, uU, UU, gU) : tU(KU, xU, AU, UU, uU, gU);
          if (void 0 !== LU) {
            if (LU) continue;
            oU = !1;
            break
          }
          if (WU) {
            if (!MU(uU, (function(UU, uU) {
                if (!WU.has(uU) && (KU === UU || FU(KU, UU, tU, aU, gU))) return WU.add(uU)
              }))) {
              oU = !1;
              break
            }
          } else if (KU !== xU && !FU(KU, xU, tU, aU, gU)) {
            oU = !1;
            break
          }
        }
        return gU.delete(UU), gU.delete(uU), oU
      }

      function Xu(UU, uU) {
        var FU = UU.__data__;
        return function(UU) {
          var uU = typeof UU;
          return "string" == uU || "number" == uU || "symbol" == uU || "boolean" == uU ? "__proto__" !== UU : null === UU
        }(uU) ? FU["string" == typeof uU ? "string" : "hash"] : FU.map
      }

      function Ru(UU, uU) {
        var FU = function(UU, uU) {
          return null == UU ? void 0 : UU[uU]
        }(UU, uU);
        return ru(FU) ? FU : void 0
      }
      var fu = function(UU) {
        return DU.call(UU)
      };

      function lu(UU, uU) {
        return !!(uU = null == uU ? tU : uU) && ("number" == typeof UU || cU.test(UU)) && UU > -1 && UU % 1 == 0 && UU < uU
      }

      function Ou(UU, uU) {
        if (uF(UU)) return !1;
        var FU = typeof UU;
        return !("number" != FU && "symbol" != FU && "boolean" != FU && null != UU && !nF(UU)) || (GU.test(UU) || !sU.test(UU) || null != uU && UU in Object(uU))
      }

      function Tu(UU) {
        return UU === UU && !gF(UU)
      }

      function Hu(UU, uU) {
        return function(FU) {
          return null != FU && (FU[UU] === uU && (void 0 !== uU || UU in Object(FU)))
        }
      }(Nu && fu(new Nu(new ArrayBuffer(1))) != iU || du && fu(new du) != oU || Au && fu(Au.resolve()) != xU || ou && fu(new ou) != eU || Wu && fu(new Wu) != CU) && (fu = function(UU) {
        var uU = DU.call(UU),
          FU = uU == KU ? UU.constructor : void 0,
          tU = FU ? Yu(FU) : void 0;
        if (tU) switch (tU) {
          case xu:
            return iU;
          case Lu:
            return oU;
          case eu:
            return xU;
          case bu:
            return eU;
          case qu:
            return CU
        }
        return uU
      });
      var mu = Vu((function(UU) {
        var uU;
        UU = null == (uU = UU) ? "" : function(UU) {
          if ("string" == typeof UU) return UU;
          if (nF(UU)) return iu ? iu.call(UU) : "";
          var uU = UU + "";
          return "0" == uU && 1 / UU == -1 / 0 ? "-0" : uU
        }(uU);
        var FU = [];
        return PU.test(UU) && FU.push(""), UU.replace(hU, (function(UU, uU, tU, aU) {
          FU.push(tU ? aU.replace(EU, "$1") : uU || UU)
        })), FU
      }));

      function wu(UU) {
        if ("string" == typeof UU || nF(UU)) return UU;
        var uU = UU + "";
        return "0" == uU && 1 / UU == -1 / 0 ? "-0" : uU
      }

      function Yu(UU) {
        if (null != UU) {
          try {
            return YU.call(UU)
          } catch (uU) {}
          try {
            return UU + ""
          } catch (uU) {}
        }
        return ""
      }

      function Vu(UU, uU) {
        if ("function" != typeof UU || uU && "function" != typeof uU) throw new TypeError("Expected a function");
        var FU = function() {
          var tU = arguments,
            aU = uU ? uU.apply(this, tU) : tU[0],
            gU = FU.cache;
          if (gU.has(aU)) return gU.get(aU);
          var pU = UU.apply(this, tU);
          return FU.cache = gU.set(aU, pU), pU
        };
        return FU.cache = new(Vu.Cache || Pu), FU
      }

      function Du(UU, uU) {
        return UU === uU || UU !== UU && uU !== uU
      }

      function UF(UU) {
        return function(UU) {
          return pF(UU) && FF(UU)
        }(UU) && VU.call(UU, "callee") && (!gu.call(UU, "callee") || DU.call(UU) == gU)
      }
      Vu.Cache = Pu;
      var uF = Array.isArray;

      function FF(UU) {
        return null != UU && aF(UU.length) && !tF(UU)
      }

      function tF(UU) {
        var uU = gF(UU) ? DU.call(UU) : "";
        return uU == AU || "[object GeneratorFunction]" == uU
      }

      function aF(UU) {
        return "number" == typeof UU && UU > -1 && UU % 1 == 0 && UU <= tU
      }

      function gF(UU) {
        var uU = typeof UU;
        return !!UU && ("object" == uU || "function" == uU)
      }

      function pF(UU) {
        return !!UU && "object" == typeof UU
      }

      function nF(UU) {
        return "symbol" == typeof UU || pF(UU) && DU.call(UU) == qU
      }
      var NF, dF = kU ? (NF = kU, function(UU) {
        return NF(UU)
      }) : function(UU) {
        return pF(UU) && aF(UU.length) && !!zU[DU.call(UU)]
      };

      function AF(UU) {
        return FF(UU) ? yu(UU) : ku(UU)
      }

      function oF(UU) {
        return UU
      }
      UU.exports = function(UU, uU, FU) {
        var tU, aU = uF(UU) || dF(UU);
        if (uU = Iu(uU), null == FU)
          if (aU || gF(UU)) {
            var gU = UU.constructor;
            FU = aU ? uF(UU) ? new gU : [] : tF(gU) ? gF(tU = tu(UU)) ? au(tU) : {} : {}
          } else FU = {};
        return (aU ? BU : Su)(UU, (function(UU, tU, aU) {
          return uU(FU, UU, tU, aU)
        })), FU
      }
    }(Ig, Ig.exports);
    "function" === typeof SuppressedError && SuppressedError;
    const {
      j: kg
    } = tU
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);