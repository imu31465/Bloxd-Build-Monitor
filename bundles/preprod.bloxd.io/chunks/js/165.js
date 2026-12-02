export const id = 165;
export const ids = [165];
export const modules = {
  8186: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => If,
      e: () => uP
    });
    var tV = {};
    PV.r(tV), PV.d(tV, {
      d: () => tt,
      i: () => It,
      g: () => ft,
      j: () => AP,
      l: () => MP,
      n: () => rt,
      q: () => HP,
      u: () => it,
      v: () => Ct,
      z: () => dt,
      A: () => yP,
      C: () => Et,
      F: () => Kt,
      J: () => Wt,
      R: () => xP,
      N: () => Xt,
      T: () => Ft,
      V: () => Ot
    });
    var pV = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function fV(VV) {
      return VV && VV.__esModule && Object.prototype.hasOwnProperty.call(VV, "default") ? VV.default : VV
    }
    var IV = {
      exports: {}
    };
    ! function(VV) {
      var XV = Object.prototype.hasOwnProperty,
        PV = "~";

      function tV() {}

      function pV(VV, XV, PV) {
        this.Sc = VV, this.context = XV, this.once = PV || !1
      }

      function fV(VV, XV, tV, fV, IV) {
        if ("function" !== typeof tV) throw new TypeError("The listener must be a function");
        var SV = new pV(tV, fV || VV, IV),
          gV = PV ? PV + XV : XV;
        return VV._events[gV] ? VV._events[gV].Sc ? VV._events[gV] = [VV._events[gV], SV] : VV._events[gV].push(SV) : (VV._events[gV] = SV, VV._eventsCount++), VV
      }

      function IV(VV, XV) {
        0 === --VV._eventsCount ? VV._events = new tV : delete VV._events[XV]
      }

      function SV() {
        this._events = new tV, this._eventsCount = 0
      }
      Object.create && (tV.prototype = Object.create(null), (new tV).__proto__ || (PV = !1)), SV.prototype.eventNames = function() {
        var VV, tV, pV = [];
        if (0 === this._eventsCount) return pV;
        for (tV in VV = this._events) XV.call(VV, tV) && pV.push(PV ? tV.slice(1) : tV);
        return Object.getOwnPropertySymbols ? pV.concat(Object.getOwnPropertySymbols(VV)) : pV
      }, SV.prototype.listeners = function(VV) {
        var XV = PV ? PV + VV : VV,
          tV = this._events[XV];
        if (!tV) return [];
        if (tV.Sc) return [tV.Sc];
        for (var pV = 0, fV = tV.length, IV = new Array(fV); pV < fV; pV++) IV[pV] = tV[pV].Sc;
        return IV
      }, SV.prototype.listenerCount = function(VV) {
        var XV = PV ? PV + VV : VV,
          tV = this._events[XV];
        return tV ? tV.Sc ? 1 : tV.length : 0
      }, SV.prototype.emit = function(VV, XV, tV, pV, fV, IV) {
        var SV = PV ? PV + VV : VV;
        if (!this._events[SV]) return !1;
        var gV, jV, ZV = this._events[SV],
          cV = arguments.length;
        if (ZV.Sc) {
          switch (ZV.once && this.removeListener(VV, ZV.Sc, void 0, !0), cV) {
            case 1:
              return ZV.Sc.call(ZV.context), !0;
            case 2:
              return ZV.Sc.call(ZV.context, XV), !0;
            case 3:
              return ZV.Sc.call(ZV.context, XV, tV), !0;
            case 4:
              return ZV.Sc.call(ZV.context, XV, tV, pV), !0;
            case 5:
              return ZV.Sc.call(ZV.context, XV, tV, pV, fV), !0;
            case 6:
              return ZV.Sc.call(ZV.context, XV, tV, pV, fV, IV), !0
          }
          for (jV = 1, gV = new Array(cV - 1); jV < cV; jV++) gV[jV - 1] = arguments[jV];
          ZV.Sc.apply(ZV.context, gV)
        } else {
          var bV, kV = ZV.length;
          for (jV = 0; jV < kV; jV++) switch (ZV[jV].once && this.removeListener(VV, ZV[jV].Sc, void 0, !0), cV) {
            case 1:
              ZV[jV].Sc.call(ZV[jV].context);
              break;
            case 2:
              ZV[jV].Sc.call(ZV[jV].context, XV);
              break;
            case 3:
              ZV[jV].Sc.call(ZV[jV].context, XV, tV);
              break;
            case 4:
              ZV[jV].Sc.call(ZV[jV].context, XV, tV, pV);
              break;
            default:
              if (!gV)
                for (bV = 1, gV = new Array(cV - 1); bV < cV; bV++) gV[bV - 1] = arguments[bV];
              ZV[jV].Sc.apply(ZV[jV].context, gV)
          }
        }
        return !0
      }, SV.prototype.on = function(VV, XV, PV) {
        return fV(this, VV, XV, PV, !1)
      }, SV.prototype.once = function(VV, XV, PV) {
        return fV(this, VV, XV, PV, !0)
      }, SV.prototype.removeListener = function(VV, XV, tV, pV) {
        var fV = PV ? PV + VV : VV;
        if (!this._events[fV]) return this;
        if (!XV) return IV(this, fV), this;
        var SV = this._events[fV];
        if (SV.Sc) SV.Sc !== XV || pV && !SV.once || tV && SV.context !== tV || IV(this, fV);
        else {
          for (var gV = 0, jV = [], ZV = SV.length; gV < ZV; gV++)(SV[gV].Sc !== XV || pV && !SV[gV].once || tV && SV[gV].context !== tV) && jV.push(SV[gV]);
          jV.length ? this._events[fV] = 1 === jV.length ? jV[0] : jV : IV(this, fV)
        }
        return this
      }, SV.prototype.Jw = function(VV) {
        var XV;
        return VV ? (XV = PV ? PV + VV : VV, this._events[XV] && IV(this, XV)) : (this._events = new tV, this._eventsCount = 0), this
      }, SV.prototype.off = SV.prototype.removeListener, SV.prototype.addListener = SV.prototype.on, SV.prefixed = PV, SV.EventEmitter = SV, VV.exports = SV
    }(IV);
    var SV, gV, jV = fV(IV.exports);
    ! function(VV) {
      VV.assertEqual = VV => VV, VV.assertIs = function(VV) {}, VV.assertNever = function(VV) {
        throw new Error
      }, VV.arrayToEnum = VV => {
        const XV = {};
        for (const PV of VV) XV[PV] = PV;
        return XV
      }, VV.getValidEnumValues = XV => {
        const PV = VV.objectKeys(XV).filter((VV => "number" !== typeof XV[XV[VV]])),
          tV = {};
        for (const VV of PV) tV[VV] = XV[VV];
        return VV.objectValues(tV)
      }, VV.objectValues = XV => VV.objectKeys(XV).map((function(VV) {
        return XV[VV]
      })), VV.objectKeys = "function" === typeof Object.keys ? VV => Object.keys(VV) : VV => {
        const XV = [];
        for (const PV in VV) Object.prototype.hasOwnProperty.call(VV, PV) && XV.push(PV);
        return XV
      }, VV.find = (VV, XV) => {
        for (const PV of VV)
          if (XV(PV)) return PV
      }, VV.isInteger = "function" === typeof Number.isInteger ? VV => Number.isInteger(VV) : VV => "number" === typeof VV && isFinite(VV) && Math.floor(VV) === VV, VV.joinValues = function(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return VV.map((VV => "string" === typeof VV ? `'${VV}'` : VV)).join(XV)
      }, VV.jsonStringifyReplacer = (VV, XV) => "bigint" === typeof XV ? XV.toString() : XV
    }(SV || (SV = {})),
    function(VV) {
      VV.mergeShapes = (VV, XV) => ({
        ...VV,
        ...XV
      })
    }(gV || (gV = {}));
    const ZV = SV.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      cV = VV => {
        switch (typeof VV) {
          case "undefined":
            return ZV.undefined;
          case "string":
            return ZV.string;
          case "number":
            return isNaN(VV) ? ZV.nan : ZV.number;
          case "boolean":
            return ZV.boolean;
          case "function":
            return ZV.function;
          case "bigint":
            return ZV.bigint;
          case "symbol":
            return ZV.symbol;
          case "object":
            return Array.isArray(VV) ? ZV.array : null === VV ? ZV.null : VV.then && "function" === typeof VV.then && VV.catch && "function" === typeof VV.catch ? ZV.promise : "undefined" !== typeof Map && VV instanceof Map ? ZV.map : "undefined" !== typeof Set && VV instanceof Set ? ZV.set : "undefined" !== typeof Date && VV instanceof Date ? ZV.date : ZV.object;
          default:
            return ZV.unknown
        }
      },
      bV = SV.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class kV extends Error {
      constructor(VV) {
        var XV;
        super(), XV = this, this.issues = [], this.addIssue = VV => {
          this.issues = [...this.issues, VV]
        }, this.addIssues = function() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          XV.issues = [...XV.issues, ...VV]
        };
        const PV = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, PV) : this.__proto__ = PV, this.name = "ZodError", this.issues = VV
      }
      get errors() {
        return this.issues
      }
      format(VV) {
        const XV = VV || function(VV) {
            return VV.message
          },
          PV = {
            _errors: []
          },
          tV = VV => {
            for (const pV of VV.issues)
              if ("invalid_union" === pV.code) pV.unionErrors.map(tV);
              else if ("invalid_return_type" === pV.code) tV(pV.returnTypeError);
            else if ("invalid_arguments" === pV.code) tV(pV.argumentsError);
            else if (0 === pV.path.length) PV._errors.push(XV(pV));
            else {
              let VV = PV,
                tV = 0;
              for (; tV < pV.path.length;) {
                const PV = pV.path[tV];
                tV === pV.path.length - 1 ? (VV[PV] = VV[PV] || {
                  _errors: []
                }, VV[PV]._errors.push(XV(pV))) : VV[PV] = VV[PV] || {
                  _errors: []
                }, VV = VV[PV], tV++
              }
            }
          };
        return tV(this), PV
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, SV.jsonStringifyReplacer, 2)
      }
      get Yc() {
        return 0 === this.issues.length
      }
      flatten() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VV => VV.message;
        const XV = {},
          PV = [];
        for (const tV of this.issues) tV.path.length > 0 ? (XV[tV.path[0]] = XV[tV.path[0]] || [], XV[tV.path[0]].push(VV(tV))) : PV.push(VV(tV));
        return {
          formErrors: PV,
          fieldErrors: XV
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    kV.create = VV => new kV(VV);
    const LV = (VV, XV) => {
      let PV;
      switch (VV.code) {
        case bV.invalid_type:
          PV = VV.received === ZV.undefined ? "Required" : `Expected ${VV.expected}, received ${VV.received}`;
          break;
        case bV.invalid_literal:
          PV = `Invalid literal value, expected ${JSON.stringify(VV.expected,SV.jsonStringifyReplacer)}`;
          break;
        case bV.unrecognized_keys:
          PV = `Unrecognized key(s) in object: ${SV.joinValues(VV.keys,", ")}`;
          break;
        case bV.invalid_union:
          PV = "Invalid input";
          break;
        case bV.invalid_union_discriminator:
          PV = `Invalid discriminator value. Expected ${SV.joinValues(VV.options)}`;
          break;
        case bV.invalid_enum_value:
          PV = `Invalid enum value. Expected ${SV.joinValues(VV.options)}, received '${VV.received}'`;
          break;
        case bV.invalid_arguments:
          PV = "Invalid function arguments";
          break;
        case bV.invalid_return_type:
          PV = "Invalid function return type";
          break;
        case bV.invalid_date:
          PV = "Invalid date";
          break;
        case bV.invalid_string:
          "object" === typeof VV.validation ? "includes" in VV.validation ? (PV = `Invalid input: must include "${VV.validation.includes}"`, "number" === typeof VV.validation.position && (PV = `${PV} at one or more positions greater than or equal to ${VV.validation.position}`)) : "startsWith" in VV.validation ? PV = `Invalid input: must start with "${VV.validation.startsWith}"` : "endsWith" in VV.validation ? PV = `Invalid input: must end with "${VV.validation.endsWith}"` : SV.assertNever(VV.validation) : PV = "regex" !== VV.validation ? `Invalid ${VV.validation}` : "Invalid";
          break;
        case bV.too_small:
          PV = "array" === VV.type ? `Array must contain ${VV.exact?"exactly":VV.inclusive?"at least":"more than"} ${VV.minimum} element(s)` : "string" === VV.type ? `String must contain ${VV.exact?"exactly":VV.inclusive?"at least":"over"} ${VV.minimum} character(s)` : "number" === VV.type ? `Number must be ${VV.exact?"exactly equal to ":VV.inclusive?"greater than or equal to ":"greater than "}${VV.minimum}` : "date" === VV.type ? `Date must be ${VV.exact?"exactly equal to ":VV.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(VV.minimum))}` : "Invalid input";
          break;
        case bV.too_big:
          PV = "array" === VV.type ? `Array must contain ${VV.exact?"exactly":VV.inclusive?"at most":"less than"} ${VV.maximum} element(s)` : "string" === VV.type ? `String must contain ${VV.exact?"exactly":VV.inclusive?"at most":"under"} ${VV.maximum} character(s)` : "number" === VV.type ? `Number must be ${VV.exact?"exactly":VV.inclusive?"less than or equal to":"less than"} ${VV.maximum}` : "bigint" === VV.type ? `BigInt must be ${VV.exact?"exactly":VV.inclusive?"less than or equal to":"less than"} ${VV.maximum}` : "date" === VV.type ? `Date must be ${VV.exact?"exactly":VV.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(VV.maximum))}` : "Invalid input";
          break;
        case bV.custom:
          PV = "Invalid input";
          break;
        case bV.invalid_intersection_types:
          PV = "Intersection results could not be merged";
          break;
        case bV.not_multiple_of:
          PV = `Number must be a multiple of ${VV.multipleOf}`;
          break;
        case bV.not_finite:
          PV = "Number must be finite";
          break;
        default:
          PV = XV.defaultError, SV.assertNever(VV)
      }
      return {
        message: PV
      }
    };
    let TV = LV;

    function wV() {
      return TV
    }
    const nV = VV => {
      const {
        data: XV,
        path: PV,
        errorMaps: tV,
        issueData: pV
      } = VV, fV = [...PV, ...pV.path || []], IV = {
        ...pV,
        path: fV
      };
      let SV = "";
      const gV = tV.filter((VV => !!VV)).slice().reverse();
      for (const jV of gV) SV = jV(IV, {
        data: XV,
        defaultError: SV
      }).message;
      return {
        ...pV,
        path: fV,
        message: pV.message || SV
      }
    };

    function eV(VV, XV) {
      const PV = nV({
        issueData: XV,
        data: VV.data,
        path: VV.path,
        errorMaps: [VV.common.contextualErrorMap, VV.schemaErrorMap, wV(), LV].filter((VV => !!VV))
      });
      VV.common.issues.push(PV)
    }
    class sV {
      constructor() {
        this.value = "valid"
      }
      ML() {
        "valid" === this.value && (this.value = "ML")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(VV, XV) {
        const PV = [];
        for (const tV of XV) {
          if ("aborted" === tV.status) return YV;
          "ML" === tV.status && VV.ML(), PV.push(tV.value)
        }
        return {
          status: VV.value,
          value: PV
        }
      }
      static async mergeObjectAsync(VV, XV) {
        const PV = [];
        for (const tV of XV) PV.push({
          key: await tV.key,
          value: await tV.value
        });
        return sV.mergeObjectSync(VV, PV)
      }
      static mergeObjectSync(VV, XV) {
        const PV = {};
        for (const tV of XV) {
          const {
            key: XV,
            value: pV
          } = tV;
          if ("aborted" === XV.status) return YV;
          if ("aborted" === pV.status) return YV;
          "ML" === XV.status && VV.ML(), "ML" === pV.status && VV.ML(), "__proto__" === XV.value || "undefined" === typeof pV.value && !tV.alwaysSet || (PV[XV.value] = pV.value)
        }
        return {
          status: VV.value,
          value: PV
        }
      }
    }
    const YV = Object.freeze({
        status: "aborted"
      }),
      UV = VV => ({
        status: "ML",
        value: VV
      }),
      CV = VV => ({
        status: "valid",
        value: VV
      }),
      lV = VV => "aborted" === VV.status,
      EV = VV => "ML" === VV.status,
      OV = VV => "valid" === VV.status,
      FV = VV => "undefined" !== typeof Promise && VV instanceof Promise;
    var KV;
    ! function(VV) {
      VV.errToObj = VV => "string" === typeof VV ? {
        message: VV
      } : VV || {}, VV.toString = VV => "string" === typeof VV ? VV : null === VV || void 0 === VV ? void 0 : VV.message
    }(KV || (KV = {}));
    class rV {
      constructor(VV, XV, PV, tV) {
        this._cachedPath = [], this.parent = VV, this.data = XV, this._path = PV, this._key = tV
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const WV = (VV, XV) => {
      if (OV(XV)) return {
        success: !0,
        data: XV.value
      };
      if (!VV.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const XV = new kV(VV.common.issues);
          return this._error = XV, this._error
        }
      }
    };

    function dV(VV) {
      if (!VV) return {};
      const {
        errorMap: XV,
        invalid_type_error: PV,
        required_error: tV,
        description: pV
      } = VV;
      if (XV && (PV || tV)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (XV) return {
        errorMap: XV,
        description: pV
      };
      return {
        errorMap: (VV, XV) => "invalid_type" !== VV.code ? {
          message: XV.defaultError
        } : "undefined" === typeof XV.data ? {
          message: null !== tV && void 0 !== tV ? tV : XV.defaultError
        } : {
          message: null !== PV && void 0 !== PV ? PV : XV.defaultError
        },
        description: pV
      }
    }
    class aV {
      constructor(VV) {
        this.spa = this.safeParseAsync, this._def = VV, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(VV) {
        return cV(VV.data)
      }
      _getOrReturnCtx(VV, XV) {
        return XV || {
          common: VV.parent.common,
          data: VV.data,
          parsedType: cV(VV.data),
          schemaErrorMap: this._def.errorMap,
          path: VV.path,
          parent: VV.parent
        }
      }
      _processInputParams(VV) {
        return {
          status: new sV,
          ctx: {
            common: VV.parent.common,
            data: VV.data,
            parsedType: cV(VV.data),
            schemaErrorMap: this._def.errorMap,
            path: VV.path,
            parent: VV.parent
          }
        }
      }
      _parseSync(VV) {
        const XV = this._parse(VV);
        if (FV(XV)) throw new Error("Synchronous parse encountered promise.");
        return XV
      }
      _parseAsync(VV) {
        const XV = this._parse(VV);
        return Promise.resolve(XV)
      }
      parse(VV, XV) {
        const PV = this.safeParse(VV, XV);
        if (PV.success) return PV.data;
        throw PV.error
      }
      safeParse(VV, XV) {
        var PV;
        const tV = {
            common: {
              issues: [],
              async: null !== (PV = null === XV || void 0 === XV ? void 0 : XV.async) && void 0 !== PV && PV,
              contextualErrorMap: null === XV || void 0 === XV ? void 0 : XV.errorMap
            },
            path: (null === XV || void 0 === XV ? void 0 : XV.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: VV,
            parsedType: cV(VV)
          },
          pV = this._parseSync({
            data: VV,
            path: tV.path,
            parent: tV
          });
        return WV(tV, pV)
      }
      async parseAsync(VV, XV) {
        const PV = await this.safeParseAsync(VV, XV);
        if (PV.success) return PV.data;
        throw PV.error
      }
      async safeParseAsync(VV, XV) {
        const PV = {
            common: {
              issues: [],
              contextualErrorMap: null === XV || void 0 === XV ? void 0 : XV.errorMap,
              async: !0
            },
            path: (null === XV || void 0 === XV ? void 0 : XV.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: VV,
            parsedType: cV(VV)
          },
          tV = this._parse({
            data: VV,
            path: PV.path,
            parent: PV
          }),
          pV = await (FV(tV) ? tV : Promise.resolve(tV));
        return WV(PV, pV)
      }
      refine(VV, XV) {
        const PV = VV => "string" === typeof XV || "undefined" === typeof XV ? {
          message: XV
        } : "function" === typeof XV ? XV(VV) : XV;
        return this._refinement(((XV, tV) => {
          const pV = VV(XV),
            fV = () => tV.addIssue({
              code: bV.custom,
              ...PV(XV)
            });
          return "undefined" !== typeof Promise && pV instanceof Promise ? pV.then((VV => !!VV || (fV(), !1))) : !!pV || (fV(), !1)
        }))
      }
      refinement(VV, XV) {
        return this._refinement(((PV, tV) => !!VV(PV) || (tV.addIssue("function" === typeof XV ? XV(PV, tV) : XV), !1)))
      }
      _refinement(VV) {
        return new YX({
          schema: this,
          typeName: iX.ZodEffects,
          effect: {
            type: "refinement",
            refinement: VV
          }
        })
      }
      superRefine(VV) {
        return this._refinement(VV)
      }
      optional() {
        return UX.create(this, this._def)
      }
      nullable() {
        return CX.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return XX.create(this, this._def)
      }
      promise() {
        return sX.create(this, this._def)
      }
      or(VV) {
        return pX.create([this, VV], this._def)
      }
      and(VV) {
        return gX.create(this, VV, this._def)
      }
      transform(VV) {
        return new YX({
          ...dV(this._def),
          schema: this,
          typeName: iX.ZodEffects,
          effect: {
            type: "transform",
            transform: VV
          }
        })
      }
      default (VV) {
        const XV = "function" === typeof VV ? VV : () => VV;
        return new lX({
          ...dV(this._def),
          innerType: this,
          defaultValue: XV,
          typeName: iX.ZodDefault
        })
      }
      brand() {
        return new KX({
          typeName: iX.ZodBranded,
          type: this,
          ...dV(this._def)
        })
      } catch (VV) {
        const XV = "function" === typeof VV ? VV : () => VV;
        return new EX({
          ...dV(this._def),
          innerType: this,
          catchValue: XV,
          typeName: iX.ZodCatch
        })
      }
      describe(VV) {
        return new(0, this.constructor)({
          ...this._def,
          description: VV
        })
      }
      pipe(VV) {
        return rX.create(this, VV)
      }
      readonly() {
        return WX.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const iV = /^c[^\s-]{8,}$/i,
      zV = /^[a-z][a-z0-9]*$/,
      uV = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      vV = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      DV = /^(?!\.)(?!.*\.\.)([A-Z0-9_+-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let BV;
    const QV = /^(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))$/,
      oV = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/;
    class hV extends aV {
      _parse(VV) {
        this._def.coerce && (VV.data = String(VV.data));
        if (this._getType(VV) !== ZV.string) {
          const XV = this._getOrReturnCtx(VV);
          return eV(XV, {
            code: bV.invalid_type,
            expected: ZV.string,
            received: XV.parsedType
          }), YV
        }
        const XV = new sV;
        let PV;
        for (const gV of this._def.checks)
          if ("min" === gV.kind) VV.data.length < gV.value && (PV = this._getOrReturnCtx(VV, PV), eV(PV, {
            code: bV.too_small,
            minimum: gV.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: gV.message
          }), XV.ML());
          else if ("max" === gV.kind) VV.data.length > gV.value && (PV = this._getOrReturnCtx(VV, PV), eV(PV, {
          code: bV.too_big,
          maximum: gV.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: gV.message
        }), XV.ML());
        else if ("length" === gV.kind) {
          const tV = VV.data.length > gV.value,
            pV = VV.data.length < gV.value;
          (tV || pV) && (PV = this._getOrReturnCtx(VV, PV), tV ? eV(PV, {
            code: bV.too_big,
            maximum: gV.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: gV.message
          }) : pV && eV(PV, {
            code: bV.too_small,
            minimum: gV.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: gV.message
          }), XV.ML())
        } else if ("email" === gV.kind) DV.test(VV.data) || (PV = this._getOrReturnCtx(VV, PV), eV(PV, {
          validation: "email",
          code: bV.invalid_string,
          message: gV.message
        }), XV.ML());
        else if ("emoji" === gV.kind) BV || (BV = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), BV.test(VV.data) || (PV = this._getOrReturnCtx(VV, PV), eV(PV, {
          validation: "emoji",
          code: bV.invalid_string,
          message: gV.message
        }), XV.ML());
        else if ("uuid" === gV.kind) vV.test(VV.data) || (PV = this._getOrReturnCtx(VV, PV), eV(PV, {
          validation: "uuid",
          code: bV.invalid_string,
          message: gV.message
        }), XV.ML());
        else if ("cuid" === gV.kind) iV.test(VV.data) || (PV = this._getOrReturnCtx(VV, PV), eV(PV, {
          validation: "cuid",
          code: bV.invalid_string,
          message: gV.message
        }), XV.ML());
        else if ("cuid2" === gV.kind) zV.test(VV.data) || (PV = this._getOrReturnCtx(VV, PV), eV(PV, {
          validation: "cuid2",
          code: bV.invalid_string,
          message: gV.message
        }), XV.ML());
        else if ("ulid" === gV.kind) uV.test(VV.data) || (PV = this._getOrReturnCtx(VV, PV), eV(PV, {
          validation: "ulid",
          code: bV.invalid_string,
          message: gV.message
        }), XV.ML());
        else if ("url" === gV.kind) try {
          new URL(VV.data)
        } catch (IV) {
          PV = this._getOrReturnCtx(VV, PV), eV(PV, {
            validation: "url",
            code: bV.invalid_string,
            message: gV.message
          }), XV.ML()
        } else if ("regex" === gV.kind) {
          gV.regex.lastIndex = 0;
          gV.regex.test(VV.data) || (PV = this._getOrReturnCtx(VV, PV), eV(PV, {
            validation: "regex",
            code: bV.invalid_string,
            message: gV.message
          }), XV.ML())
        } else if ("trim" === gV.kind) VV.data = VV.data.trim();
        else if ("includes" === gV.kind) VV.data.includes(gV.value, gV.position) || (PV = this._getOrReturnCtx(VV, PV), eV(PV, {
          code: bV.invalid_string,
          validation: {
            includes: gV.value,
            position: gV.position
          },
          message: gV.message
        }), XV.ML());
        else if ("toLowerCase" === gV.kind) VV.data = VV.data.toLowerCase();
        else if ("toUpperCase" === gV.kind) VV.data = VV.data.toUpperCase();
        else if ("startsWith" === gV.kind) VV.data.startsWith(gV.value) || (PV = this._getOrReturnCtx(VV, PV), eV(PV, {
          code: bV.invalid_string,
          validation: {
            startsWith: gV.value
          },
          message: gV.message
        }), XV.ML());
        else if ("endsWith" === gV.kind) VV.data.endsWith(gV.value) || (PV = this._getOrReturnCtx(VV, PV), eV(PV, {
          code: bV.invalid_string,
          validation: {
            endsWith: gV.value
          },
          message: gV.message
        }), XV.ML());
        else if ("datetime" === gV.kind) {
          ((fV = gV).precision ? fV.offset ? new RegExp(`^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{${fV.precision}}(([+-]\\d{2}(:?\\d{2})?)|Z)$`) : new RegExp(`^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{${fV.precision}}Z$`) : 0 === fV.precision ? fV.offset ? new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(([+-]\\d{2}(:?\\d{2})?)|Z)$") : new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}Z$") : fV.offset ? new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?(([+-]\\d{2}(:?\\d{2})?)|Z)$") : new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$")).test(VV.data) || (PV = this._getOrReturnCtx(VV, PV), eV(PV, {
            code: bV.invalid_string,
            validation: "datetime",
            message: gV.message
          }), XV.ML())
        } else "ip" === gV.kind ? (tV = VV.data, ("v4" !== (pV = gV.version) && pV || !QV.test(tV)) && ("v6" !== pV && pV || !oV.test(tV)) && (PV = this._getOrReturnCtx(VV, PV), eV(PV, {
          validation: "ip",
          code: bV.invalid_string,
          message: gV.message
        }), XV.ML())) : SV.assertNever(gV);
        var tV, pV, fV;
        return {
          status: XV.value,
          value: VV.data
        }
      }
      _regex(VV, XV, PV) {
        return this.refinement((XV => VV.test(XV)), {
          validation: XV,
          code: bV.invalid_string,
          ...KV.errToObj(PV)
        })
      }
      _addCheck(VV) {
        return new hV({
          ...this._def,
          checks: [...this._def.checks, VV]
        })
      }
      email(VV) {
        return this._addCheck({
          kind: "email",
          ...KV.errToObj(VV)
        })
      }
      url(VV) {
        return this._addCheck({
          kind: "url",
          ...KV.errToObj(VV)
        })
      }
      emoji(VV) {
        return this._addCheck({
          kind: "emoji",
          ...KV.errToObj(VV)
        })
      }
      uuid(VV) {
        return this._addCheck({
          kind: "uuid",
          ...KV.errToObj(VV)
        })
      }
      cuid(VV) {
        return this._addCheck({
          kind: "cuid",
          ...KV.errToObj(VV)
        })
      }
      cuid2(VV) {
        return this._addCheck({
          kind: "cuid2",
          ...KV.errToObj(VV)
        })
      }
      ulid(VV) {
        return this._addCheck({
          kind: "ulid",
          ...KV.errToObj(VV)
        })
      }
      ip(VV) {
        return this._addCheck({
          kind: "ip",
          ...KV.errToObj(VV)
        })
      }
      datetime(VV) {
        var XV;
        return "string" === typeof VV ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          message: VV
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === VV || void 0 === VV ? void 0 : VV.precision) ? null : null === VV || void 0 === VV ? void 0 : VV.precision,
          offset: null !== (XV = null === VV || void 0 === VV ? void 0 : VV.offset) && void 0 !== XV && XV,
          ...KV.errToObj(null === VV || void 0 === VV ? void 0 : VV.message)
        })
      }
      regex(VV, XV) {
        return this._addCheck({
          kind: "regex",
          regex: VV,
          ...KV.errToObj(XV)
        })
      }
      includes(VV, XV) {
        return this._addCheck({
          kind: "includes",
          value: VV,
          position: null === XV || void 0 === XV ? void 0 : XV.position,
          ...KV.errToObj(null === XV || void 0 === XV ? void 0 : XV.message)
        })
      }
      startsWith(VV, XV) {
        return this._addCheck({
          kind: "startsWith",
          value: VV,
          ...KV.errToObj(XV)
        })
      }
      endsWith(VV, XV) {
        return this._addCheck({
          kind: "endsWith",
          value: VV,
          ...KV.errToObj(XV)
        })
      }
      min(VV, XV) {
        return this._addCheck({
          kind: "min",
          value: VV,
          ...KV.errToObj(XV)
        })
      }
      max(VV, XV) {
        return this._addCheck({
          kind: "max",
          value: VV,
          ...KV.errToObj(XV)
        })
      }
      length(VV, XV) {
        return this._addCheck({
          kind: "length",
          value: VV,
          ...KV.errToObj(XV)
        })
      }
      nonempty(VV) {
        return this.min(1, KV.errToObj(VV))
      }
      trim() {
        return new hV({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new hV({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new hV({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((VV => "datetime" === VV.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((VV => "email" === VV.kind))
      }
      get isURL() {
        return !!this._def.checks.find((VV => "url" === VV.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((VV => "emoji" === VV.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((VV => "uuid" === VV.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((VV => "cuid" === VV.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((VV => "cuid2" === VV.kind))
      }
      get isULID() {
        return !!this._def.checks.find((VV => "ulid" === VV.kind))
      }
      get isIP() {
        return !!this._def.checks.find((VV => "ip" === VV.kind))
      }
      get minLength() {
        let VV = null;
        for (const XV of this._def.checks) "min" === XV.kind && (null === VV || XV.value > VV) && (VV = XV.value);
        return VV
      }
      get maxLength() {
        let VV = null;
        for (const XV of this._def.checks) "max" === XV.kind && (null === VV || XV.value < VV) && (VV = XV.value);
        return VV
      }
    }

    function qV(VV, XV) {
      const PV = (VV.toString().split(".")[1] || "").length,
        tV = (XV.toString().split(".")[1] || "").length,
        pV = PV > tV ? PV : tV;
      return parseInt(VV.toFixed(pV).replace(".", "")) % parseInt(XV.toFixed(pV).replace(".", "")) / Math.pow(10, pV)
    }
    hV.create = VV => {
      var XV;
      return new hV({
        checks: [],
        typeName: iX.ZodString,
        coerce: null !== (XV = null === VV || void 0 === VV ? void 0 : VV.coerce) && void 0 !== XV && XV,
        ...dV(VV)
      })
    };
    class GV extends aV {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(VV) {
        this._def.coerce && (VV.data = Number(VV.data));
        if (this._getType(VV) !== ZV.number) {
          const XV = this._getOrReturnCtx(VV);
          return eV(XV, {
            code: bV.invalid_type,
            expected: ZV.number,
            received: XV.parsedType
          }), YV
        }
        let XV;
        const PV = new sV;
        for (const tV of this._def.checks)
          if ("int" === tV.kind) SV.isInteger(VV.data) || (XV = this._getOrReturnCtx(VV, XV), eV(XV, {
            code: bV.invalid_type,
            expected: "integer",
            received: "float",
            message: tV.message
          }), PV.ML());
          else if ("min" === tV.kind) {
          (tV.inclusive ? VV.data < tV.value : VV.data <= tV.value) && (XV = this._getOrReturnCtx(VV, XV), eV(XV, {
            code: bV.too_small,
            minimum: tV.value,
            type: "number",
            inclusive: tV.inclusive,
            exact: !1,
            message: tV.message
          }), PV.ML())
        } else if ("max" === tV.kind) {
          (tV.inclusive ? VV.data > tV.value : VV.data >= tV.value) && (XV = this._getOrReturnCtx(VV, XV), eV(XV, {
            code: bV.too_big,
            maximum: tV.value,
            type: "number",
            inclusive: tV.inclusive,
            exact: !1,
            message: tV.message
          }), PV.ML())
        } else "multipleOf" === tV.kind ? 0 !== qV(VV.data, tV.value) && (XV = this._getOrReturnCtx(VV, XV), eV(XV, {
          code: bV.not_multiple_of,
          multipleOf: tV.value,
          message: tV.message
        }), PV.ML()) : "finite" === tV.kind ? Number.isFinite(VV.data) || (XV = this._getOrReturnCtx(VV, XV), eV(XV, {
          code: bV.not_finite,
          message: tV.message
        }), PV.ML()) : SV.assertNever(tV);
        return {
          status: PV.value,
          value: VV.data
        }
      }
      gte(VV, XV) {
        return this.setLimit("min", VV, !0, KV.toString(XV))
      }
      gt(VV, XV) {
        return this.setLimit("min", VV, !1, KV.toString(XV))
      }
      lte(VV, XV) {
        return this.setLimit("max", VV, !0, KV.toString(XV))
      }
      lt(VV, XV) {
        return this.setLimit("max", VV, !1, KV.toString(XV))
      }
      setLimit(VV, XV, PV, tV) {
        return new GV({
          ...this._def,
          checks: [...this._def.checks, {
            kind: VV,
            value: XV,
            inclusive: PV,
            message: KV.toString(tV)
          }]
        })
      }
      _addCheck(VV) {
        return new GV({
          ...this._def,
          checks: [...this._def.checks, VV]
        })
      }
      int(VV) {
        return this._addCheck({
          kind: "int",
          message: KV.toString(VV)
        })
      }
      positive(VV) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: KV.toString(VV)
        })
      }
      negative(VV) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: KV.toString(VV)
        })
      }
      nonpositive(VV) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: KV.toString(VV)
        })
      }
      nonnegative(VV) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: KV.toString(VV)
        })
      }
      multipleOf(VV, XV) {
        return this._addCheck({
          kind: "multipleOf",
          value: VV,
          message: KV.toString(XV)
        })
      }
      finite(VV) {
        return this._addCheck({
          kind: "finite",
          message: KV.toString(VV)
        })
      }
      safe(VV) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: KV.toString(VV)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: KV.toString(VV)
        })
      }
      get minValue() {
        let VV = null;
        for (const XV of this._def.checks) "min" === XV.kind && (null === VV || XV.value > VV) && (VV = XV.value);
        return VV
      }
      get maxValue() {
        let VV = null;
        for (const XV of this._def.checks) "max" === XV.kind && (null === VV || XV.value < VV) && (VV = XV.value);
        return VV
      }
      get isInt() {
        return !!this._def.checks.find((VV => "int" === VV.kind || "multipleOf" === VV.kind && SV.isInteger(VV.value)))
      }
      get isFinite() {
        let VV = null,
          XV = null;
        for (const PV of this._def.checks) {
          if ("finite" === PV.kind || "int" === PV.kind || "multipleOf" === PV.kind) return !0;
          "min" === PV.kind ? (null === XV || PV.value > XV) && (XV = PV.value) : "max" === PV.kind && (null === VV || PV.value < VV) && (VV = PV.value)
        }
        return Number.isFinite(XV) && Number.isFinite(VV)
      }
    }
    GV.create = VV => new GV({
      checks: [],
      typeName: iX.ZodNumber,
      coerce: (null === VV || void 0 === VV ? void 0 : VV.coerce) || !1,
      ...dV(VV)
    });
    class JV extends aV {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(VV) {
        this._def.coerce && (VV.data = BigInt(VV.data));
        if (this._getType(VV) !== ZV.bigint) {
          const XV = this._getOrReturnCtx(VV);
          return eV(XV, {
            code: bV.invalid_type,
            expected: ZV.bigint,
            received: XV.parsedType
          }), YV
        }
        let XV;
        const PV = new sV;
        for (const tV of this._def.checks)
          if ("min" === tV.kind) {
            (tV.inclusive ? VV.data < tV.value : VV.data <= tV.value) && (XV = this._getOrReturnCtx(VV, XV), eV(XV, {
              code: bV.too_small,
              type: "bigint",
              minimum: tV.value,
              inclusive: tV.inclusive,
              message: tV.message
            }), PV.ML())
          } else if ("max" === tV.kind) {
          (tV.inclusive ? VV.data > tV.value : VV.data >= tV.value) && (XV = this._getOrReturnCtx(VV, XV), eV(XV, {
            code: bV.too_big,
            type: "bigint",
            maximum: tV.value,
            inclusive: tV.inclusive,
            message: tV.message
          }), PV.ML())
        } else "multipleOf" === tV.kind ? VV.data % tV.value !== BigInt(0) && (XV = this._getOrReturnCtx(VV, XV), eV(XV, {
          code: bV.not_multiple_of,
          multipleOf: tV.value,
          message: tV.message
        }), PV.ML()) : SV.assertNever(tV);
        return {
          status: PV.value,
          value: VV.data
        }
      }
      gte(VV, XV) {
        return this.setLimit("min", VV, !0, KV.toString(XV))
      }
      gt(VV, XV) {
        return this.setLimit("min", VV, !1, KV.toString(XV))
      }
      lte(VV, XV) {
        return this.setLimit("max", VV, !0, KV.toString(XV))
      }
      lt(VV, XV) {
        return this.setLimit("max", VV, !1, KV.toString(XV))
      }
      setLimit(VV, XV, PV, tV) {
        return new JV({
          ...this._def,
          checks: [...this._def.checks, {
            kind: VV,
            value: XV,
            inclusive: PV,
            message: KV.toString(tV)
          }]
        })
      }
      _addCheck(VV) {
        return new JV({
          ...this._def,
          checks: [...this._def.checks, VV]
        })
      }
      positive(VV) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: KV.toString(VV)
        })
      }
      negative(VV) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: KV.toString(VV)
        })
      }
      nonpositive(VV) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: KV.toString(VV)
        })
      }
      nonnegative(VV) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: KV.toString(VV)
        })
      }
      multipleOf(VV, XV) {
        return this._addCheck({
          kind: "multipleOf",
          value: VV,
          message: KV.toString(XV)
        })
      }
      get minValue() {
        let VV = null;
        for (const XV of this._def.checks) "min" === XV.kind && (null === VV || XV.value > VV) && (VV = XV.value);
        return VV
      }
      get maxValue() {
        let VV = null;
        for (const XV of this._def.checks) "max" === XV.kind && (null === VV || XV.value < VV) && (VV = XV.value);
        return VV
      }
    }
    JV.create = VV => {
      var XV;
      return new JV({
        checks: [],
        typeName: iX.ZodBigInt,
        coerce: null !== (XV = null === VV || void 0 === VV ? void 0 : VV.coerce) && void 0 !== XV && XV,
        ...dV(VV)
      })
    };
    class NV extends aV {
      _parse(VV) {
        this._def.coerce && (VV.data = Boolean(VV.data));
        if (this._getType(VV) !== ZV.boolean) {
          const XV = this._getOrReturnCtx(VV);
          return eV(XV, {
            code: bV.invalid_type,
            expected: ZV.boolean,
            received: XV.parsedType
          }), YV
        }
        return CV(VV.data)
      }
    }
    NV.create = VV => new NV({
      typeName: iX.ZodBoolean,
      coerce: (null === VV || void 0 === VV ? void 0 : VV.coerce) || !1,
      ...dV(VV)
    });
    class RV extends aV {
      _parse(VV) {
        this._def.coerce && (VV.data = new Date(VV.data));
        if (this._getType(VV) !== ZV.date) {
          const XV = this._getOrReturnCtx(VV);
          return eV(XV, {
            code: bV.invalid_type,
            expected: ZV.date,
            received: XV.parsedType
          }), YV
        }
        if (isNaN(VV.data.getTime())) {
          return eV(this._getOrReturnCtx(VV), {
            code: bV.invalid_date
          }), YV
        }
        const XV = new sV;
        let PV;
        for (const tV of this._def.checks) "min" === tV.kind ? VV.data.getTime() < tV.value && (PV = this._getOrReturnCtx(VV, PV), eV(PV, {
          code: bV.too_small,
          message: tV.message,
          inclusive: !0,
          exact: !1,
          minimum: tV.value,
          type: "date"
        }), XV.ML()) : "max" === tV.kind ? VV.data.getTime() > tV.value && (PV = this._getOrReturnCtx(VV, PV), eV(PV, {
          code: bV.too_big,
          message: tV.message,
          inclusive: !0,
          exact: !1,
          maximum: tV.value,
          type: "date"
        }), XV.ML()) : SV.assertNever(tV);
        return {
          status: XV.value,
          value: new Date(VV.data.getTime())
        }
      }
      _addCheck(VV) {
        return new RV({
          ...this._def,
          checks: [...this._def.checks, VV]
        })
      }
      min(VV, XV) {
        return this._addCheck({
          kind: "min",
          value: VV.getTime(),
          message: KV.toString(XV)
        })
      }
      max(VV, XV) {
        return this._addCheck({
          kind: "max",
          value: VV.getTime(),
          message: KV.toString(XV)
        })
      }
      get minDate() {
        let VV = null;
        for (const XV of this._def.checks) "min" === XV.kind && (null === VV || XV.value > VV) && (VV = XV.value);
        return null != VV ? new Date(VV) : null
      }
      get maxDate() {
        let VV = null;
        for (const XV of this._def.checks) "max" === XV.kind && (null === VV || XV.value < VV) && (VV = XV.value);
        return null != VV ? new Date(VV) : null
      }
    }
    RV.create = VV => new RV({
      checks: [],
      coerce: (null === VV || void 0 === VV ? void 0 : VV.coerce) || !1,
      typeName: iX.ZodDate,
      ...dV(VV)
    });
    class MV extends aV {
      _parse(VV) {
        if (this._getType(VV) !== ZV.symbol) {
          const XV = this._getOrReturnCtx(VV);
          return eV(XV, {
            code: bV.invalid_type,
            expected: ZV.symbol,
            received: XV.parsedType
          }), YV
        }
        return CV(VV.data)
      }
    }
    MV.create = VV => new MV({
      typeName: iX.ZodSymbol,
      ...dV(VV)
    });
    class AV extends aV {
      _parse(VV) {
        if (this._getType(VV) !== ZV.undefined) {
          const XV = this._getOrReturnCtx(VV);
          return eV(XV, {
            code: bV.invalid_type,
            expected: ZV.undefined,
            received: XV.parsedType
          }), YV
        }
        return CV(VV.data)
      }
    }
    AV.create = VV => new AV({
      typeName: iX.ZodUndefined,
      ...dV(VV)
    });
    class yV extends aV {
      _parse(VV) {
        if (this._getType(VV) !== ZV.null) {
          const XV = this._getOrReturnCtx(VV);
          return eV(XV, {
            code: bV.invalid_type,
            expected: ZV.null,
            received: XV.parsedType
          }), YV
        }
        return CV(VV.data)
      }
    }
    yV.create = VV => new yV({
      typeName: iX.ZodNull,
      ...dV(VV)
    });
    class xV extends aV {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(VV) {
        return CV(VV.data)
      }
    }
    xV.create = VV => new xV({
      typeName: iX.ZodAny,
      ...dV(VV)
    });
    class HV extends aV {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(VV) {
        return CV(VV.data)
      }
    }
    HV.create = VV => new HV({
      typeName: iX.ZodUnknown,
      ...dV(VV)
    });
    class mV extends aV {
      _parse(VV) {
        const XV = this._getOrReturnCtx(VV);
        return eV(XV, {
          code: bV.invalid_type,
          expected: ZV.never,
          received: XV.parsedType
        }), YV
      }
    }
    mV.create = VV => new mV({
      typeName: iX.ZodNever,
      ...dV(VV)
    });
    class VX extends aV {
      _parse(VV) {
        if (this._getType(VV) !== ZV.undefined) {
          const XV = this._getOrReturnCtx(VV);
          return eV(XV, {
            code: bV.invalid_type,
            expected: ZV.void,
            received: XV.parsedType
          }), YV
        }
        return CV(VV.data)
      }
    }
    VX.create = VV => new VX({
      typeName: iX.ZodVoid,
      ...dV(VV)
    });
    class XX extends aV {
      _parse(VV) {
        const {
          ctx: XV,
          status: PV
        } = this._processInputParams(VV), tV = this._def;
        if (XV.parsedType !== ZV.array) return eV(XV, {
          code: bV.invalid_type,
          expected: ZV.array,
          received: XV.parsedType
        }), YV;
        if (null !== tV.exactLength) {
          const VV = XV.data.length > tV.exactLength.value,
            pV = XV.data.length < tV.exactLength.value;
          (VV || pV) && (eV(XV, {
            code: VV ? bV.too_big : bV.too_small,
            minimum: pV ? tV.exactLength.value : void 0,
            maximum: VV ? tV.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: tV.exactLength.message
          }), PV.ML())
        }
        if (null !== tV.minLength && XV.data.length < tV.minLength.value && (eV(XV, {
            code: bV.too_small,
            minimum: tV.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: tV.minLength.message
          }), PV.ML()), null !== tV.maxLength && XV.data.length > tV.maxLength.value && (eV(XV, {
            code: bV.too_big,
            maximum: tV.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: tV.maxLength.message
          }), PV.ML()), XV.common.async) return Promise.all([...XV.data].map(((VV, PV) => tV.type._parseAsync(new rV(XV, VV, XV.path, PV))))).then((VV => sV.mergeArray(PV, VV)));
        const pV = [...XV.data].map(((VV, PV) => tV.type._parseSync(new rV(XV, VV, XV.path, PV))));
        return sV.mergeArray(PV, pV)
      }
      get element() {
        return this._def.type
      }
      min(VV, XV) {
        return new XX({
          ...this._def,
          minLength: {
            value: VV,
            message: KV.toString(XV)
          }
        })
      }
      max(VV, XV) {
        return new XX({
          ...this._def,
          maxLength: {
            value: VV,
            message: KV.toString(XV)
          }
        })
      }
      length(VV, XV) {
        return new XX({
          ...this._def,
          exactLength: {
            value: VV,
            message: KV.toString(XV)
          }
        })
      }
      nonempty(VV) {
        return this.min(1, VV)
      }
    }

    function PX(VV) {
      if (VV instanceof tX) {
        const XV = {};
        for (const PV in VV.shape) {
          const tV = VV.shape[PV];
          XV[PV] = UX.create(PX(tV))
        }
        return new tX({
          ...VV._def,
          shape: () => XV
        })
      }
      return VV instanceof XX ? new XX({
        ...VV._def,
        type: PX(VV.element)
      }) : VV instanceof UX ? UX.create(PX(VV.unwrap())) : VV instanceof CX ? CX.create(PX(VV.unwrap())) : VV instanceof jX ? jX.create(VV.items.map((VV => PX(VV)))) : VV
    }
    XX.create = (VV, XV) => new XX({
      type: VV,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: iX.ZodArray,
      ...dV(XV)
    });
    class tX extends aV {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const VV = this._def.shape(),
          XV = SV.objectKeys(VV);
        return this._cached = {
          shape: VV,
          keys: XV
        }
      }
      _parse(VV) {
        if (this._getType(VV) !== ZV.object) {
          const XV = this._getOrReturnCtx(VV);
          return eV(XV, {
            code: bV.invalid_type,
            expected: ZV.object,
            received: XV.parsedType
          }), YV
        }
        const {
          status: XV,
          ctx: PV
        } = this._processInputParams(VV), {
          shape: tV,
          keys: pV
        } = this._getCached(), fV = [];
        if (!(this._def.catchall instanceof mV && "strip" === this._def.unknownKeys))
          for (const SV in PV.data) pV.includes(SV) || fV.push(SV);
        const IV = [];
        for (const SV of pV) {
          const VV = tV[SV],
            XV = PV.data[SV];
          IV.push({
            key: {
              status: "valid",
              value: SV
            },
            value: VV._parse(new rV(PV, XV, PV.path, SV)),
            alwaysSet: SV in PV.data
          })
        }
        if (this._def.catchall instanceof mV) {
          const VV = this._def.unknownKeys;
          if ("passthrough" === VV)
            for (const XV of fV) IV.push({
              key: {
                status: "valid",
                value: XV
              },
              value: {
                status: "valid",
                value: PV.data[XV]
              }
            });
          else if ("strict" === VV) fV.length > 0 && (eV(PV, {
            code: bV.unrecognized_keys,
            keys: fV
          }), XV.ML());
          else if ("strip" !== VV) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const VV = this._def.catchall;
          for (const XV of fV) {
            const tV = PV.data[XV];
            IV.push({
              key: {
                status: "valid",
                value: XV
              },
              value: VV._parse(new rV(PV, tV, PV.path, XV)),
              alwaysSet: XV in PV.data
            })
          }
        }
        return PV.common.async ? Promise.resolve().then((async () => {
          const VV = [];
          for (const XV of IV) {
            const PV = await XV.key;
            VV.push({
              key: PV,
              value: await XV.value,
              alwaysSet: XV.alwaysSet
            })
          }
          return VV
        })).then((VV => sV.mergeObjectSync(XV, VV))) : sV.mergeObjectSync(XV, IV)
      }
      get shape() {
        return this._def.shape()
      }
      strict(VV) {
        return KV.errToObj, new tX({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== VV ? {
            errorMap: (XV, PV) => {
              var tV, pV, fV, IV;
              const SV = null !== (fV = null === (pV = (tV = this._def).errorMap) || void 0 === pV ? void 0 : pV.call(tV, XV, PV).message) && void 0 !== fV ? fV : PV.defaultError;
              return "unrecognized_keys" === XV.code ? {
                message: null !== (IV = KV.errToObj(VV).message) && void 0 !== IV ? IV : SV
              } : {
                message: SV
              }
            }
          } : {}
        })
      }
      strip() {
        return new tX({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new tX({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(VV) {
        return new tX({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...VV
          })
        })
      }
      merge(VV) {
        return new tX({
          unknownKeys: VV._def.unknownKeys,
          catchall: VV._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...VV._def.shape()
          }),
          typeName: iX.ZodObject
        })
      }
      setKey(VV, XV) {
        return this.augment({
          [VV]: XV
        })
      }
      catchall(VV) {
        return new tX({
          ...this._def,
          catchall: VV
        })
      }
      sk(VV) {
        const XV = {};
        return SV.objectKeys(VV).forEach((PV => {
          VV[PV] && this.shape[PV] && (XV[PV] = this.shape[PV])
        })), new tX({
          ...this._def,
          shape: () => XV
        })
      }
      omit(VV) {
        const XV = {};
        return SV.objectKeys(this.shape).forEach((PV => {
          VV[PV] || (XV[PV] = this.shape[PV])
        })), new tX({
          ...this._def,
          shape: () => XV
        })
      }
      deepPartial() {
        return PX(this)
      }
      partial(VV) {
        const XV = {};
        return SV.objectKeys(this.shape).forEach((PV => {
          const tV = this.shape[PV];
          VV && !VV[PV] ? XV[PV] = tV : XV[PV] = tV.optional()
        })), new tX({
          ...this._def,
          shape: () => XV
        })
      }
      required(VV) {
        const XV = {};
        return SV.objectKeys(this.shape).forEach((PV => {
          if (VV && !VV[PV]) XV[PV] = this.shape[PV];
          else {
            let VV = this.shape[PV];
            for (; VV instanceof UX;) VV = VV._def.innerType;
            XV[PV] = VV
          }
        })), new tX({
          ...this._def,
          shape: () => XV
        })
      }
      keyof() {
        return wX(SV.objectKeys(this.shape))
      }
    }
    tX.create = (VV, XV) => new tX({
      shape: () => VV,
      unknownKeys: "strip",
      catchall: mV.create(),
      typeName: iX.ZodObject,
      ...dV(XV)
    }), tX.strictCreate = (VV, XV) => new tX({
      shape: () => VV,
      unknownKeys: "strict",
      catchall: mV.create(),
      typeName: iX.ZodObject,
      ...dV(XV)
    }), tX.lazycreate = (VV, XV) => new tX({
      shape: VV,
      unknownKeys: "strip",
      catchall: mV.create(),
      typeName: iX.ZodObject,
      ...dV(XV)
    });
    class pX extends aV {
      _parse(VV) {
        const {
          ctx: XV
        } = this._processInputParams(VV), PV = this._def.options;
        if (XV.common.async) return Promise.all(PV.map((async VV => {
          const PV = {
            ...XV,
            common: {
              ...XV.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await VV._parseAsync({
              data: XV.data,
              path: XV.path,
              parent: PV
            }),
            ctx: PV
          }
        }))).then((function(VV) {
          for (const XV of VV)
            if ("valid" === XV.result.status) return XV.result;
          for (const tV of VV)
            if ("ML" === tV.result.status) return XV.common.issues.push(...tV.ctx.common.issues), tV.result;
          const PV = VV.map((VV => new kV(VV.ctx.common.issues)));
          return eV(XV, {
            code: bV.invalid_union,
            unionErrors: PV
          }), YV
        }));
        {
          let VV;
          const tV = [];
          for (const fV of PV) {
            const PV = {
                ...XV,
                common: {
                  ...XV.common,
                  issues: []
                },
                parent: null
              },
              pV = fV._parseSync({
                data: XV.data,
                path: XV.path,
                parent: PV
              });
            if ("valid" === pV.status) return pV;
            "ML" !== pV.status || VV || (VV = {
              result: pV,
              ctx: PV
            }), PV.common.issues.length && tV.push(PV.common.issues)
          }
          if (VV) return XV.common.issues.push(...VV.ctx.common.issues), VV.result;
          const pV = tV.map((VV => new kV(VV)));
          return eV(XV, {
            code: bV.invalid_union,
            unionErrors: pV
          }), YV
        }
      }
      get options() {
        return this._def.options
      }
    }
    pX.create = (VV, XV) => new pX({
      options: VV,
      typeName: iX.ZodUnion,
      ...dV(XV)
    });
    const fX = VV => VV instanceof LX ? fX(VV.schema) : VV instanceof YX ? fX(VV.innerType()) : VV instanceof TX ? [VV.value] : VV instanceof nX ? VV.options : VV instanceof eX ? Object.keys(VV.enum) : VV instanceof lX ? fX(VV._def.innerType) : VV instanceof AV ? [void 0] : VV instanceof yV ? [null] : null;
    class IX extends aV {
      _parse(VV) {
        const {
          ctx: XV
        } = this._processInputParams(VV);
        if (XV.parsedType !== ZV.object) return eV(XV, {
          code: bV.invalid_type,
          expected: ZV.object,
          received: XV.parsedType
        }), YV;
        const PV = this.discriminator,
          tV = XV.data[PV],
          pV = this.optionsMap.get(tV);
        return pV ? XV.common.async ? pV._parseAsync({
          data: XV.data,
          path: XV.path,
          parent: XV
        }) : pV._parseSync({
          data: XV.data,
          path: XV.path,
          parent: XV
        }) : (eV(XV, {
          code: bV.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [PV]
        }), YV)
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
      static create(VV, XV, PV) {
        const tV = new Map;
        for (const pV of XV) {
          const XV = fX(pV.shape[VV]);
          if (!XV) throw new Error(`A discriminator value for key \`${VV}\` could not be extracted from all schema options`);
          for (const PV of XV) {
            if (tV.has(PV)) throw new Error(`Discriminator property ${String(VV)} has duplicate value ${String(PV)}`);
            tV.set(PV, pV)
          }
        }
        return new IX({
          typeName: iX.ZodDiscriminatedUnion,
          discriminator: VV,
          options: XV,
          optionsMap: tV,
          ...dV(PV)
        })
      }
    }

    function SX(VV, XV) {
      const PV = cV(VV),
        tV = cV(XV);
      if (VV === XV) return {
        valid: !0,
        data: VV
      };
      if (PV === ZV.object && tV === ZV.object) {
        const PV = SV.objectKeys(XV),
          tV = SV.objectKeys(VV).filter((VV => -1 !== PV.indexOf(VV))),
          pV = {
            ...VV,
            ...XV
          };
        for (const fV of tV) {
          const PV = SX(VV[fV], XV[fV]);
          if (!PV.valid) return {
            valid: !1
          };
          pV[fV] = PV.data
        }
        return {
          valid: !0,
          data: pV
        }
      }
      if (PV === ZV.array && tV === ZV.array) {
        if (VV.length !== XV.length) return {
          valid: !1
        };
        const PV = [];
        for (let tV = 0; tV < VV.length; tV++) {
          const pV = SX(VV[tV], XV[tV]);
          if (!pV.valid) return {
            valid: !1
          };
          PV.push(pV.data)
        }
        return {
          valid: !0,
          data: PV
        }
      }
      return PV === ZV.date && tV === ZV.date && +VV === +XV ? {
        valid: !0,
        data: VV
      } : {
        valid: !1
      }
    }
    class gX extends aV {
      _parse(VV) {
        const {
          status: XV,
          ctx: PV
        } = this._processInputParams(VV), tV = (VV, tV) => {
          if (lV(VV) || lV(tV)) return YV;
          const pV = SX(VV.value, tV.value);
          return pV.valid ? ((EV(VV) || EV(tV)) && XV.ML(), {
            status: XV.value,
            value: pV.data
          }) : (eV(PV, {
            code: bV.invalid_intersection_types
          }), YV)
        };
        return PV.common.async ? Promise.all([this._def.left._parseAsync({
          data: PV.data,
          path: PV.path,
          parent: PV
        }), this._def.right._parseAsync({
          data: PV.data,
          path: PV.path,
          parent: PV
        })]).then((VV => {
          let [XV, PV] = VV;
          return tV(XV, PV)
        })) : tV(this._def.left._parseSync({
          data: PV.data,
          path: PV.path,
          parent: PV
        }), this._def.right._parseSync({
          data: PV.data,
          path: PV.path,
          parent: PV
        }))
      }
    }
    gX.create = (VV, XV, PV) => new gX({
      left: VV,
      right: XV,
      typeName: iX.ZodIntersection,
      ...dV(PV)
    });
    class jX extends aV {
      _parse(VV) {
        const {
          status: XV,
          ctx: PV
        } = this._processInputParams(VV);
        if (PV.parsedType !== ZV.array) return eV(PV, {
          code: bV.invalid_type,
          expected: ZV.array,
          received: PV.parsedType
        }), YV;
        if (PV.data.length < this._def.items.length) return eV(PV, {
          code: bV.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), YV;
        !this._def.rest && PV.data.length > this._def.items.length && (eV(PV, {
          code: bV.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), XV.ML());
        const tV = [...PV.data].map(((VV, XV) => {
          const tV = this._def.items[XV] || this._def.rest;
          return tV ? tV._parse(new rV(PV, VV, PV.path, XV)) : null
        })).filter((VV => !!VV));
        return PV.common.async ? Promise.all(tV).then((VV => sV.mergeArray(XV, VV))) : sV.mergeArray(XV, tV)
      }
      get items() {
        return this._def.items
      }
      rest(VV) {
        return new jX({
          ...this._def,
          rest: VV
        })
      }
    }
    jX.create = (VV, XV) => {
      if (!Array.isArray(VV)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new jX({
        items: VV,
        typeName: iX.ZodTuple,
        rest: null,
        ...dV(XV)
      })
    };
    class ZX extends aV {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(VV) {
        const {
          status: XV,
          ctx: PV
        } = this._processInputParams(VV);
        if (PV.parsedType !== ZV.object) return eV(PV, {
          code: bV.invalid_type,
          expected: ZV.object,
          received: PV.parsedType
        }), YV;
        const tV = [],
          pV = this._def.keyType,
          fV = this._def.valueType;
        for (const IV in PV.data) tV.push({
          key: pV._parse(new rV(PV, IV, PV.path, IV)),
          value: fV._parse(new rV(PV, PV.data[IV], PV.path, IV))
        });
        return PV.common.async ? sV.mergeObjectAsync(XV, tV) : sV.mergeObjectSync(XV, tV)
      }
      get element() {
        return this._def.valueType
      }
      static create(VV, XV, PV) {
        return new ZX(XV instanceof aV ? {
          keyType: VV,
          valueType: XV,
          typeName: iX.ZodRecord,
          ...dV(PV)
        } : {
          keyType: hV.create(),
          valueType: VV,
          typeName: iX.ZodRecord,
          ...dV(XV)
        })
      }
    }
    class cX extends aV {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(VV) {
        const {
          status: XV,
          ctx: PV
        } = this._processInputParams(VV);
        if (PV.parsedType !== ZV.map) return eV(PV, {
          code: bV.invalid_type,
          expected: ZV.map,
          received: PV.parsedType
        }), YV;
        const tV = this._def.keyType,
          pV = this._def.valueType,
          fV = [...PV.data.entries()].map(((VV, XV) => {
            let [fV, IV] = VV;
            return {
              key: tV._parse(new rV(PV, fV, PV.path, [XV, "key"])),
              value: pV._parse(new rV(PV, IV, PV.path, [XV, "value"]))
            }
          }));
        if (PV.common.async) {
          const VV = new Map;
          return Promise.resolve().then((async () => {
            for (const PV of fV) {
              const tV = await PV.key,
                pV = await PV.value;
              if ("aborted" === tV.status || "aborted" === pV.status) return YV;
              "ML" !== tV.status && "ML" !== pV.status || XV.ML(), VV.set(tV.value, pV.value)
            }
            return {
              status: XV.value,
              value: VV
            }
          }))
        } {
          const VV = new Map;
          for (const PV of fV) {
            const tV = PV.key,
              pV = PV.value;
            if ("aborted" === tV.status || "aborted" === pV.status) return YV;
            "ML" !== tV.status && "ML" !== pV.status || XV.ML(), VV.set(tV.value, pV.value)
          }
          return {
            status: XV.value,
            value: VV
          }
        }
      }
    }
    cX.create = (VV, XV, PV) => new cX({
      valueType: XV,
      keyType: VV,
      typeName: iX.ZodMap,
      ...dV(PV)
    });
    class bX extends aV {
      _parse(VV) {
        const {
          status: XV,
          ctx: PV
        } = this._processInputParams(VV);
        if (PV.parsedType !== ZV.set) return eV(PV, {
          code: bV.invalid_type,
          expected: ZV.set,
          received: PV.parsedType
        }), YV;
        const tV = this._def;
        null !== tV.minSize && PV.data.size < tV.minSize.value && (eV(PV, {
          code: bV.too_small,
          minimum: tV.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: tV.minSize.message
        }), XV.ML()), null !== tV.maxSize && PV.data.size > tV.maxSize.value && (eV(PV, {
          code: bV.too_big,
          maximum: tV.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: tV.maxSize.message
        }), XV.ML());
        const pV = this._def.valueType;

        function fV(VV) {
          const PV = new Set;
          for (const tV of VV) {
            if ("aborted" === tV.status) return YV;
            "ML" === tV.status && XV.ML(), PV.add(tV.value)
          }
          return {
            status: XV.value,
            value: PV
          }
        }
        const IV = [...PV.data.values()].map(((VV, XV) => pV._parse(new rV(PV, VV, PV.path, XV))));
        return PV.common.async ? Promise.all(IV).then((VV => fV(VV))) : fV(IV)
      }
      min(VV, XV) {
        return new bX({
          ...this._def,
          minSize: {
            value: VV,
            message: KV.toString(XV)
          }
        })
      }
      max(VV, XV) {
        return new bX({
          ...this._def,
          maxSize: {
            value: VV,
            message: KV.toString(XV)
          }
        })
      }
      size(VV, XV) {
        return this.min(VV, XV).max(VV, XV)
      }
      nonempty(VV) {
        return this.min(1, VV)
      }
    }
    bX.create = (VV, XV) => new bX({
      valueType: VV,
      minSize: null,
      maxSize: null,
      typeName: iX.ZodSet,
      ...dV(XV)
    });
    class kX extends aV {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(VV) {
        const {
          ctx: XV
        } = this._processInputParams(VV);
        if (XV.parsedType !== ZV.function) return eV(XV, {
          code: bV.invalid_type,
          expected: ZV.function,
          received: XV.parsedType
        }), YV;

        function PV(VV, PV) {
          return nV({
            data: VV,
            path: XV.path,
            errorMaps: [XV.common.contextualErrorMap, XV.schemaErrorMap, wV(), LV].filter((VV => !!VV)),
            issueData: {
              code: bV.invalid_arguments,
              argumentsError: PV
            }
          })
        }

        function tV(VV, PV) {
          return nV({
            data: VV,
            path: XV.path,
            errorMaps: [XV.common.contextualErrorMap, XV.schemaErrorMap, wV(), LV].filter((VV => !!VV)),
            issueData: {
              code: bV.invalid_return_type,
              returnTypeError: PV
            }
          })
        }
        const pV = {
            errorMap: XV.common.contextualErrorMap
          },
          fV = XV.data;
        if (this._def.returns instanceof sX) {
          const VV = this;
          return CV((async function() {
            for (var XV = arguments.length, IV = new Array(XV), SV = 0; SV < XV; SV++) IV[SV] = arguments[SV];
            const gV = new kV([]),
              jV = await VV._def.args.parseAsync(IV, pV).catch((VV => {
                throw gV.addIssue(PV(IV, VV)), gV
              })),
              ZV = await Reflect.apply(fV, this, jV);
            return await VV._def.returns._def.type.parseAsync(ZV, pV).catch((VV => {
              throw gV.addIssue(tV(ZV, VV)), gV
            }))
          }))
        } {
          const VV = this;
          return CV((function() {
            for (var XV = arguments.length, IV = new Array(XV), SV = 0; SV < XV; SV++) IV[SV] = arguments[SV];
            const gV = VV._def.args.safeParse(IV, pV);
            if (!gV.success) throw new kV([PV(IV, gV.error)]);
            const jV = Reflect.apply(fV, this, gV.data),
              ZV = VV._def.returns.safeParse(jV, pV);
            if (!ZV.success) throw new kV([tV(jV, ZV.error)]);
            return ZV.data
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
        for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
        return new kX({
          ...this._def,
          args: jX.create(XV).rest(HV.create())
        })
      }
      returns(VV) {
        return new kX({
          ...this._def,
          returns: VV
        })
      }
      implement(VV) {
        return this.parse(VV)
      }
      strictImplement(VV) {
        return this.parse(VV)
      }
      static create(VV, XV, PV) {
        return new kX({
          args: VV || jX.create([]).rest(HV.create()),
          returns: XV || HV.create(),
          typeName: iX.ZodFunction,
          ...dV(PV)
        })
      }
    }
    class LX extends aV {
      get schema() {
        return this._def.getter()
      }
      _parse(VV) {
        const {
          ctx: XV
        } = this._processInputParams(VV);
        return this._def.getter()._parse({
          data: XV.data,
          path: XV.path,
          parent: XV
        })
      }
    }
    LX.create = (VV, XV) => new LX({
      getter: VV,
      typeName: iX.ZodLazy,
      ...dV(XV)
    });
    class TX extends aV {
      _parse(VV) {
        if (VV.data !== this._def.value) {
          const XV = this._getOrReturnCtx(VV);
          return eV(XV, {
            received: XV.data,
            code: bV.invalid_literal,
            expected: this._def.value
          }), YV
        }
        return {
          status: "valid",
          value: VV.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function wX(VV, XV) {
      return new nX({
        values: VV,
        typeName: iX.ZodEnum,
        ...dV(XV)
      })
    }
    TX.create = (VV, XV) => new TX({
      value: VV,
      typeName: iX.ZodLiteral,
      ...dV(XV)
    });
    class nX extends aV {
      _parse(VV) {
        if ("string" !== typeof VV.data) {
          const XV = this._getOrReturnCtx(VV),
            PV = this._def.values;
          return eV(XV, {
            expected: SV.joinValues(PV),
            received: XV.parsedType,
            code: bV.invalid_type
          }), YV
        }
        if (-1 === this._def.values.indexOf(VV.data)) {
          const XV = this._getOrReturnCtx(VV),
            PV = this._def.values;
          return eV(XV, {
            received: XV.data,
            code: bV.invalid_enum_value,
            options: PV
          }), YV
        }
        return CV(VV.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const VV = {};
        for (const XV of this._def.values) VV[XV] = XV;
        return VV
      }
      get Values() {
        const VV = {};
        for (const XV of this._def.values) VV[XV] = XV;
        return VV
      }
      get Enum() {
        const VV = {};
        for (const XV of this._def.values) VV[XV] = XV;
        return VV
      }
      extract(VV) {
        return nX.create(VV)
      }
      exclude(VV) {
        return nX.create(this.options.filter((XV => !VV.includes(XV))))
      }
    }
    nX.create = wX;
    class eX extends aV {
      _parse(VV) {
        const XV = SV.getValidEnumValues(this._def.values),
          PV = this._getOrReturnCtx(VV);
        if (PV.parsedType !== ZV.string && PV.parsedType !== ZV.number) {
          const VV = SV.objectValues(XV);
          return eV(PV, {
            expected: SV.joinValues(VV),
            received: PV.parsedType,
            code: bV.invalid_type
          }), YV
        }
        if (-1 === XV.indexOf(VV.data)) {
          const VV = SV.objectValues(XV);
          return eV(PV, {
            received: PV.data,
            code: bV.invalid_enum_value,
            options: VV
          }), YV
        }
        return CV(VV.data)
      }
      get enum() {
        return this._def.values
      }
    }
    eX.create = (VV, XV) => new eX({
      values: VV,
      typeName: iX.ZodNativeEnum,
      ...dV(XV)
    });
    class sX extends aV {
      unwrap() {
        return this._def.type
      }
      _parse(VV) {
        const {
          ctx: XV
        } = this._processInputParams(VV);
        if (XV.parsedType !== ZV.promise && !1 === XV.common.async) return eV(XV, {
          code: bV.invalid_type,
          expected: ZV.promise,
          received: XV.parsedType
        }), YV;
        const PV = XV.parsedType === ZV.promise ? XV.data : Promise.resolve(XV.data);
        return CV(PV.then((VV => this._def.type.parseAsync(VV, {
          path: XV.path,
          errorMap: XV.common.contextualErrorMap
        }))))
      }
    }
    sX.create = (VV, XV) => new sX({
      type: VV,
      typeName: iX.ZodPromise,
      ...dV(XV)
    });
    class YX extends aV {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === iX.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(VV) {
        const {
          status: XV,
          ctx: PV
        } = this._processInputParams(VV), tV = this._def.effect || null, pV = {
          addIssue: VV => {
            eV(PV, VV), VV.fatal ? XV.abort() : XV.ML()
          },
          get path() {
            return PV.path
          }
        };
        if (pV.addIssue = pV.addIssue.bind(pV), "preprocess" === tV.type) {
          const VV = tV.transform(PV.data, pV);
          return PV.common.issues.length ? {
            status: "ML",
            value: PV.data
          } : PV.common.async ? Promise.resolve(VV).then((VV => this._def.schema._parseAsync({
            data: VV,
            path: PV.path,
            parent: PV
          }))) : this._def.schema._parseSync({
            data: VV,
            path: PV.path,
            parent: PV
          })
        }
        if ("refinement" === tV.type) {
          const VV = VV => {
            const XV = tV.refinement(VV, pV);
            if (PV.common.async) return Promise.resolve(XV);
            if (XV instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return VV
          };
          if (!1 === PV.common.async) {
            const tV = this._def.schema._parseSync({
              data: PV.data,
              path: PV.path,
              parent: PV
            });
            return "aborted" === tV.status ? YV : ("ML" === tV.status && XV.ML(), VV(tV.value), {
              status: XV.value,
              value: tV.value
            })
          }
          return this._def.schema._parseAsync({
            data: PV.data,
            path: PV.path,
            parent: PV
          }).then((PV => "aborted" === PV.status ? YV : ("ML" === PV.status && XV.ML(), VV(PV.value).then((() => ({
            status: XV.value,
            value: PV.value
          }))))))
        }
        if ("transform" === tV.type) {
          if (!1 === PV.common.async) {
            const VV = this._def.schema._parseSync({
              data: PV.data,
              path: PV.path,
              parent: PV
            });
            if (!OV(VV)) return VV;
            const fV = tV.transform(VV.value, pV);
            if (fV instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: XV.value,
              value: fV
            }
          }
          return this._def.schema._parseAsync({
            data: PV.data,
            path: PV.path,
            parent: PV
          }).then((VV => OV(VV) ? Promise.resolve(tV.transform(VV.value, pV)).then((VV => ({
            status: XV.value,
            value: VV
          }))) : VV))
        }
        SV.assertNever(tV)
      }
    }
    YX.create = (VV, XV, PV) => new YX({
      schema: VV,
      typeName: iX.ZodEffects,
      effect: XV,
      ...dV(PV)
    }), YX.createWithPreprocess = (VV, XV, PV) => new YX({
      schema: XV,
      effect: {
        type: "preprocess",
        transform: VV
      },
      typeName: iX.ZodEffects,
      ...dV(PV)
    });
    class UX extends aV {
      _parse(VV) {
        return this._getType(VV) === ZV.undefined ? CV(void 0) : this._def.innerType._parse(VV)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    UX.create = (VV, XV) => new UX({
      innerType: VV,
      typeName: iX.ZodOptional,
      ...dV(XV)
    });
    class CX extends aV {
      _parse(VV) {
        return this._getType(VV) === ZV.null ? CV(null) : this._def.innerType._parse(VV)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    CX.create = (VV, XV) => new CX({
      innerType: VV,
      typeName: iX.ZodNullable,
      ...dV(XV)
    });
    class lX extends aV {
      _parse(VV) {
        const {
          ctx: XV
        } = this._processInputParams(VV);
        let PV = XV.data;
        return XV.parsedType === ZV.undefined && (PV = this._def.defaultValue()), this._def.innerType._parse({
          data: PV,
          path: XV.path,
          parent: XV
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    lX.create = (VV, XV) => new lX({
      innerType: VV,
      typeName: iX.ZodDefault,
      defaultValue: "function" === typeof XV.default ? XV.default : () => XV.default,
      ...dV(XV)
    });
    class EX extends aV {
      _parse(VV) {
        const {
          ctx: XV
        } = this._processInputParams(VV), PV = {
          ...XV,
          common: {
            ...XV.common,
            issues: []
          }
        }, tV = this._def.innerType._parse({
          data: PV.data,
          path: PV.path,
          parent: {
            ...PV
          }
        });
        return FV(tV) ? tV.then((VV => ({
          status: "valid",
          value: "valid" === VV.status ? VV.value : this._def.catchValue({
            get error() {
              return new kV(PV.common.issues)
            },
            input: PV.data
          })
        }))) : {
          status: "valid",
          value: "valid" === tV.status ? tV.value : this._def.catchValue({
            get error() {
              return new kV(PV.common.issues)
            },
            input: PV.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    EX.create = (VV, XV) => new EX({
      innerType: VV,
      typeName: iX.ZodCatch,
      catchValue: "function" === typeof XV.catch ? XV.catch : () => XV.catch,
      ...dV(XV)
    });
    class OX extends aV {
      _parse(VV) {
        if (this._getType(VV) !== ZV.nan) {
          const XV = this._getOrReturnCtx(VV);
          return eV(XV, {
            code: bV.invalid_type,
            expected: ZV.nan,
            received: XV.parsedType
          }), YV
        }
        return {
          status: "valid",
          value: VV.data
        }
      }
    }
    OX.create = VV => new OX({
      typeName: iX.ZodNaN,
      ...dV(VV)
    });
    const FX = Symbol("zod_brand");
    class KX extends aV {
      _parse(VV) {
        const {
          ctx: XV
        } = this._processInputParams(VV), PV = XV.data;
        return this._def.type._parse({
          data: PV,
          path: XV.path,
          parent: XV
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class rX extends aV {
      _parse(VV) {
        const {
          status: XV,
          ctx: PV
        } = this._processInputParams(VV);
        if (PV.common.async) {
          return (async () => {
            const VV = await this._def.in._parseAsync({
              data: PV.data,
              path: PV.path,
              parent: PV
            });
            return "aborted" === VV.status ? YV : "ML" === VV.status ? (XV.ML(), UV(VV.value)) : this._def.out._parseAsync({
              data: VV.value,
              path: PV.path,
              parent: PV
            })
          })()
        } {
          const VV = this._def.in._parseSync({
            data: PV.data,
            path: PV.path,
            parent: PV
          });
          return "aborted" === VV.status ? YV : "ML" === VV.status ? (XV.ML(), {
            status: "ML",
            value: VV.value
          }) : this._def.out._parseSync({
            data: VV.value,
            path: PV.path,
            parent: PV
          })
        }
      }
      static create(VV, XV) {
        return new rX({
          in: VV,
          out: XV,
          typeName: iX.ZodPipeline
        })
      }
    }
    class WX extends aV {
      _parse(VV) {
        const XV = this._def.innerType._parse(VV);
        return OV(XV) && (XV.value = Object.freeze(XV.value)), XV
      }
    }
    WX.create = (VV, XV) => new WX({
      innerType: VV,
      typeName: iX.ZodReadonly,
      ...dV(XV)
    });
    const dX = function(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          PV = arguments.length > 2 ? arguments[2] : void 0;
        return VV ? xV.create().superRefine(((tV, pV) => {
          var fV, IV;
          if (!VV(tV)) {
            const VV = "function" === typeof XV ? XV(tV) : "string" === typeof XV ? {
                message: XV
              } : XV,
              SV = null === (IV = null !== (fV = VV.fatal) && void 0 !== fV ? fV : PV) || void 0 === IV || IV,
              gV = "string" === typeof VV ? {
                message: VV
              } : VV;
            pV.addIssue({
              code: "custom",
              ...gV,
              fatal: SV
            })
          }
        })) : xV.create()
      },
      aX = {
        object: tX.lazycreate
      };
    var iX;
    ! function(VV) {
      VV.ZodString = "ZodString", VV.ZodNumber = "ZodNumber", VV.ZodNaN = "ZodNaN", VV.ZodBigInt = "ZodBigInt", VV.ZodBoolean = "ZodBoolean", VV.ZodDate = "ZodDate", VV.ZodSymbol = "ZodSymbol", VV.ZodUndefined = "ZodUndefined", VV.ZodNull = "ZodNull", VV.ZodAny = "ZodAny", VV.ZodUnknown = "ZodUnknown", VV.ZodNever = "ZodNever", VV.ZodVoid = "ZodVoid", VV.ZodArray = "ZodArray", VV.ZodObject = "ZodObject", VV.ZodUnion = "ZodUnion", VV.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", VV.ZodIntersection = "ZodIntersection", VV.ZodTuple = "ZodTuple", VV.ZodRecord = "ZodRecord", VV.ZodMap = "ZodMap", VV.ZodSet = "ZodSet", VV.ZodFunction = "ZodFunction", VV.ZodLazy = "ZodLazy", VV.ZodLiteral = "ZodLiteral", VV.ZodEnum = "ZodEnum", VV.ZodEffects = "ZodEffects", VV.ZodNativeEnum = "ZodNativeEnum", VV.ZodOptional = "ZodOptional", VV.ZodNullable = "ZodNullable", VV.ZodDefault = "ZodDefault", VV.ZodCatch = "ZodCatch", VV.ZodPromise = "ZodPromise", VV.ZodBranded = "ZodBranded", VV.ZodPipeline = "ZodPipeline", VV.ZodReadonly = "ZodReadonly"
    }(iX || (iX = {}));
    const zX = hV.create,
      uX = GV.create,
      vX = OX.create,
      DX = JV.create,
      BX = NV.create,
      QX = RV.create,
      oX = MV.create,
      hX = AV.create,
      qX = yV.create,
      GX = xV.create,
      JX = HV.create,
      NX = mV.create,
      RX = VX.create,
      MX = XX.create,
      AX = tX.create,
      yX = tX.strictCreate,
      xX = pX.create,
      HX = IX.create,
      mX = gX.create,
      VP = jX.create,
      XP = ZX.create,
      PP = cX.create,
      tP = bX.create,
      pP = kX.create,
      fP = LX.create,
      IP = TX.create,
      SP = nX.create,
      gP = eX.create,
      jP = sX.create,
      ZP = YX.create,
      cP = UX.create,
      bP = CX.create,
      kP = YX.createWithPreprocess,
      LP = rX.create,
      TP = {
        string: VV => hV.create({
          ...VV,
          coerce: !0
        }),
        number: VV => GV.create({
          ...VV,
          coerce: !0
        }),
        boolean: VV => NV.create({
          ...VV,
          coerce: !0
        }),
        bigint: VV => JV.create({
          ...VV,
          coerce: !0
        }),
        date: VV => RV.create({
          ...VV,
          coerce: !0
        })
      },
      wP = YV;
    var nP = Object.freeze({
        __proto__: null,
        defaultErrorMap: LV,
        setErrorMap: function(VV) {
          TV = VV
        },
        getErrorMap: wV,
        makeIssue: nV,
        EMPTY_PATH: [],
        addIssueToContext: eV,
        ParseStatus: sV,
        INVALID: YV,
        DIRTY: UV,
        OK: CV,
        isAborted: lV,
        isDirty: EV,
        isValid: OV,
        isAsync: FV,
        get util() {
          return SV
        },
        get objectUtil() {
          return gV
        },
        ZodParsedType: ZV,
        getParsedType: cV,
        ZodType: aV,
        ZodString: hV,
        ZodNumber: GV,
        ZodBigInt: JV,
        ZodBoolean: NV,
        ZodDate: RV,
        ZodSymbol: MV,
        ZodUndefined: AV,
        ZodNull: yV,
        ZodAny: xV,
        ZodUnknown: HV,
        ZodNever: mV,
        ZodVoid: VX,
        ZodArray: XX,
        ZodObject: tX,
        ZodUnion: pX,
        ZodDiscriminatedUnion: IX,
        ZodIntersection: gX,
        ZodTuple: jX,
        ZodRecord: ZX,
        ZodMap: cX,
        ZodSet: bX,
        ZodFunction: kX,
        ZodLazy: LX,
        ZodLiteral: TX,
        ZodEnum: nX,
        ZodNativeEnum: eX,
        ZodPromise: sX,
        ZodEffects: YX,
        ZodTransformer: YX,
        ZodOptional: UX,
        ZodNullable: CX,
        ZodDefault: lX,
        ZodCatch: EX,
        ZodNaN: OX,
        BRAND: FX,
        ZodBranded: KX,
        ZodPipeline: rX,
        ZodReadonly: WX,
        custom: dX,
        Schema: aV,
        ZodSchema: aV,
        late: aX,
        get ZodFirstPartyTypeKind() {
          return iX
        },
        coerce: TP,
        any: GX,
        array: MX,
        bigint: DX,
        boolean: BX,
        date: QX,
        discriminatedUnion: HX,
        effect: ZP,
        enum: SP,
        function: pP,
        instanceof: function(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${VV.name}`
          };
          return dX((XV => XV instanceof VV), XV)
        },
        intersection: mX,
        lazy: fP,
        literal: IP,
        map: PP,
        nan: vX,
        nativeEnum: gP,
        never: NX,
        null: qX,
        nullable: bP,
        number: uX,
        object: AX,
        oboolean: () => BX().optional(),
        onumber: () => uX().optional(),
        optional: cP,
        ostring: () => zX().optional(),
        pipeline: LP,
        preprocess: kP,
        promise: jP,
        record: XP,
        set: tP,
        strictObject: yX,
        string: zX,
        symbol: oX,
        transformer: ZP,
        tuple: VP,
        undefined: hX,
        union: xX,
        unknown: JX,
        void: RX,
        NEVER: wP,
        ZodIssueCode: bV,
        quotelessJson: VV => JSON.stringify(VV, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: kV
      }),
      eP = {
        exports: {}
      };
    ! function(VV) {
      var XV = function(VV) {
        var PV = 1e7,
          tV = 9007199254740992,
          pV = bV(tV),
          fV = "0123456789abcdefghijklmnopqrstuvwxyz",
          IV = "function" === typeof BigInt;

        function SV(VV, XV, PV, tV) {
          return "undefined" === typeof VV ? SV[0] : "undefined" !== typeof XV && (10 !== +XV || PV) ? NV(VV, XV, PV, tV) : xV(VV)
        }

        function gV(VV, XV) {
          this.value = VV, this.sign = XV, this.isSmall = !1
        }

        function jV(VV) {
          this.value = VV, this.sign = VV < 0, this.isSmall = !0
        }

        function ZV(VV) {
          this.value = VV
        }

        function cV(VV) {
          return -tV < VV && VV < tV
        }

        function bV(VV) {
          return VV < 1e7 ? [VV] : VV < 1e14 ? [VV % 1e7, Math.floor(VV / 1e7)] : [VV % 1e7, Math.floor(VV / 1e7) % 1e7, Math.floor(VV / 1e14)]
        }

        function kV(VV) {
          LV(VV);
          var XV = VV.length;
          if (XV < 4 && dV(VV, pV) < 0) switch (XV) {
            case 0:
              return 0;
            case 1:
              return VV[0];
            case 2:
              return VV[0] + VV[1] * PV;
            default:
              return VV[0] + (VV[1] + VV[2] * PV) * PV
          }
          return VV
        }

        function LV(VV) {
          for (var XV = VV.length; 0 === VV[--XV];);
          VV.length = XV + 1
        }

        function TV(VV) {
          for (var XV = new Array(VV), PV = -1; ++PV < VV;) XV[PV] = 0;
          return XV
        }

        function wV(VV) {
          return VV > 0 ? Math.floor(VV) : Math.ceil(VV)
        }

        function nV(VV, XV) {
          var tV, pV, fV = VV.length,
            IV = XV.length,
            SV = new Array(fV),
            gV = 0,
            jV = PV;
          for (pV = 0; pV < IV; pV++) gV = (tV = VV[pV] + XV[pV] + gV) >= jV ? 1 : 0, SV[pV] = tV - gV * jV;
          for (; pV < fV;) gV = (tV = VV[pV] + gV) === jV ? 1 : 0, SV[pV++] = tV - gV * jV;
          return gV > 0 && SV.push(gV), SV
        }

        function eV(VV, XV) {
          return VV.length >= XV.length ? nV(VV, XV) : nV(XV, VV)
        }

        function sV(VV, XV) {
          var tV, pV, fV = VV.length,
            IV = new Array(fV),
            SV = PV;
          for (pV = 0; pV < fV; pV++) tV = VV[pV] - SV + XV, XV = Math.floor(tV / SV), IV[pV] = tV - XV * SV, XV += 1;
          for (; XV > 0;) IV[pV++] = XV % SV, XV = Math.floor(XV / SV);
          return IV
        }

        function YV(VV, XV) {
          var tV, pV, fV = VV.length,
            IV = XV.length,
            SV = new Array(fV),
            gV = 0,
            jV = PV;
          for (tV = 0; tV < IV; tV++)(pV = VV[tV] - gV - XV[tV]) < 0 ? (pV += jV, gV = 1) : gV = 0, SV[tV] = pV;
          for (tV = IV; tV < fV; tV++) {
            if (!((pV = VV[tV] - gV) < 0)) {
              SV[tV++] = pV;
              break
            }
            pV += jV, SV[tV] = pV
          }
          for (; tV < fV; tV++) SV[tV] = VV[tV];
          return LV(SV), SV
        }

        function UV(VV, XV, tV) {
          var pV, fV, IV = VV.length,
            SV = new Array(IV),
            ZV = -XV,
            cV = PV;
          for (pV = 0; pV < IV; pV++) fV = VV[pV] + ZV, ZV = Math.floor(fV / cV), fV %= cV, SV[pV] = fV < 0 ? fV + cV : fV;
          return "number" === typeof(SV = kV(SV)) ? (tV && (SV = -SV), new jV(SV)) : new gV(SV, tV)
        }

        function CV(VV, XV) {
          var tV, pV, fV, IV, SV = VV.length,
            gV = XV.length,
            jV = TV(SV + gV),
            ZV = PV;
          for (fV = 0; fV < SV; ++fV) {
            IV = VV[fV];
            for (var cV = 0; cV < gV; ++cV) tV = IV * XV[cV] + jV[fV + cV], pV = Math.floor(tV / ZV), jV[fV + cV] = tV - pV * ZV, jV[fV + cV + 1] += pV
          }
          return LV(jV), jV
        }

        function lV(VV, XV) {
          var tV, pV, fV = VV.length,
            IV = new Array(fV),
            SV = PV,
            gV = 0;
          for (pV = 0; pV < fV; pV++) tV = VV[pV] * XV + gV, gV = Math.floor(tV / SV), IV[pV] = tV - gV * SV;
          for (; gV > 0;) IV[pV++] = gV % SV, gV = Math.floor(gV / SV);
          return IV
        }

        function EV(VV, XV) {
          for (var PV = []; XV-- > 0;) PV.push(0);
          return PV.concat(VV)
        }

        function OV(VV, XV) {
          var PV = Math.max(VV.length, XV.length);
          if (PV <= 30) return CV(VV, XV);
          PV = Math.ceil(PV / 2);
          var tV = VV.slice(PV),
            pV = VV.slice(0, PV),
            fV = XV.slice(PV),
            IV = XV.slice(0, PV),
            SV = OV(pV, IV),
            gV = OV(tV, fV),
            jV = OV(eV(pV, tV), eV(IV, fV)),
            ZV = eV(eV(SV, EV(YV(YV(jV, SV), gV), PV)), EV(gV, 2 * PV));
          return LV(ZV), ZV
        }

        function FV(VV, XV, tV) {
          return new gV(VV < PV ? lV(XV, VV) : CV(XV, bV(VV)), tV)
        }

        function KV(VV) {
          var XV, tV, pV, fV, IV = VV.length,
            SV = TV(IV + IV),
            gV = PV;
          for (pV = 0; pV < IV; pV++) {
            tV = 0 - (fV = VV[pV]) * fV;
            for (var jV = pV; jV < IV; jV++) XV = fV * VV[jV] * 2 + SV[pV + jV] + tV, tV = Math.floor(XV / gV), SV[pV + jV] = XV - tV * gV;
            SV[pV + IV] = tV
          }
          return LV(SV), SV
        }

        function rV(VV, XV) {
          var tV, pV, fV, IV, SV = VV.length,
            gV = TV(SV),
            jV = PV;
          for (fV = 0, tV = SV - 1; tV >= 0; --tV) fV = (IV = fV * jV + VV[tV]) - (pV = wV(IV / XV)) * XV, gV[tV] = 0 | pV;
          return [gV, 0 | fV]
        }

        function WV(VV, XV) {
          var tV, pV = xV(XV);
          if (IV) return [new ZV(VV.value / pV.value), new ZV(VV.value % pV.value)];
          var fV, cV = VV.value,
            nV = pV.value;
          if (0 === nV) throw new Error("Cannot divide by zero");
          if (VV.isSmall) return pV.isSmall ? [new jV(wV(cV / nV)), new jV(cV % nV)] : [SV[0], VV];
          if (pV.isSmall) {
            if (1 === nV) return [VV, SV[0]];
            if (-1 == nV) return [VV.GL(), SV[0]];
            var eV = Math.abs(nV);
            if (eV < PV) {
              fV = kV((tV = rV(cV, eV))[0]);
              var sV = tV[1];
              return VV.sign && (sV = -sV), "number" === typeof fV ? (VV.sign !== pV.sign && (fV = -fV), [new jV(fV), new jV(sV)]) : [new gV(fV, VV.sign !== pV.sign), new jV(sV)]
            }
            nV = bV(eV)
          }
          var UV = dV(cV, nV);
          if (-1 === UV) return [SV[0], VV];
          if (0 === UV) return [SV[VV.sign === pV.sign ? 1 : -1], SV[0]];
          tV = cV.length + nV.length <= 200 ? function(VV, XV) {
            var tV, pV, fV, IV, SV, gV, jV, ZV = VV.length,
              cV = XV.length,
              bV = PV,
              LV = TV(XV.length),
              wV = XV[cV - 1],
              nV = Math.ceil(bV / (2 * wV)),
              eV = lV(VV, nV),
              sV = lV(XV, nV);
            for (eV.length <= ZV && eV.push(0), sV.push(0), wV = sV[cV - 1], pV = ZV - cV; pV >= 0; pV--) {
              for (tV = bV - 1, eV[pV + cV] !== wV && (tV = Math.floor((eV[pV + cV] * bV + eV[pV + cV - 1]) / wV)), fV = 0, IV = 0, gV = sV.length, SV = 0; SV < gV; SV++) fV += tV * sV[SV], jV = Math.floor(fV / bV), IV += eV[pV + SV] - (fV - jV * bV), fV = jV, IV < 0 ? (eV[pV + SV] = IV + bV, IV = -1) : (eV[pV + SV] = IV, IV = 0);
              for (; 0 !== IV;) {
                for (tV -= 1, fV = 0, SV = 0; SV < gV; SV++)(fV += eV[pV + SV] - bV + sV[SV]) < 0 ? (eV[pV + SV] = fV + bV, fV = 0) : (eV[pV + SV] = fV, fV = 1);
                IV += fV
              }
              LV[pV] = tV
            }
            return eV = rV(eV, nV)[0], [kV(LV), kV(eV)]
          }(cV, nV) : function(VV, XV) {
            for (var tV, pV, fV, IV, SV, gV = VV.length, jV = XV.length, ZV = [], cV = [], bV = PV; gV;)
              if (cV.unshift(VV[--gV]), LV(cV), dV(cV, XV) < 0) ZV.push(0);
              else {
                fV = cV[(pV = cV.length) - 1] * bV + cV[pV - 2], IV = XV[jV - 1] * bV + XV[jV - 2], pV > jV && (fV = (fV + 1) * bV), tV = Math.ceil(fV / IV);
                do {
                  if (dV(SV = lV(XV, tV), cV) <= 0) break;
                  tV--
                } while (tV);
                ZV.push(tV), cV = YV(cV, SV)
              } return ZV.reverse(), [kV(ZV), kV(cV)]
          }(cV, nV), fV = tV[0];
          var CV = VV.sign !== pV.sign,
            EV = tV[1],
            OV = VV.sign;
          return "number" === typeof fV ? (CV && (fV = -fV), fV = new jV(fV)) : fV = new gV(fV, CV), "number" === typeof EV ? (OV && (EV = -EV), EV = new jV(EV)) : EV = new gV(EV, OV), [fV, EV]
        }

        function dV(VV, XV) {
          if (VV.length !== XV.length) return VV.length > XV.length ? 1 : -1;
          for (var PV = VV.length - 1; PV >= 0; PV--)
            if (VV[PV] !== XV[PV]) return VV[PV] > XV[PV] ? 1 : -1;
          return 0
        }

        function aV(VV) {
          var XV = VV.abs();
          return !XV.isUnit() && (!!(XV.equals(2) || XV.equals(3) || XV.equals(5)) || !(XV.isEven() || XV.isDivisibleBy(3) || XV.isDivisibleBy(5)) && (!!XV.lesser(49) || void 0))
        }

        function iV(VV, PV) {
          for (var tV, pV, fV, IV = VV.prev(), SV = IV, gV = 0; SV.isEven();) SV = SV.divide(2), gV++;
          VV: for (pV = 0; pV < PV.length; pV++)
            if (!VV.lesser(PV[pV]) && !(fV = XV(PV[pV]).modPow(SV, VV)).isUnit() && !fV.equals(IV)) {
              for (tV = gV - 1; 0 != tV; tV--) {
                if ((fV = fV.square().mod(VV)).isUnit()) return !1;
                if (fV.equals(IV)) continue VV
              }
              return !1
            }
          return !0
        }
        gV.prototype = Object.create(SV.prototype), jV.prototype = Object.create(SV.prototype), ZV.prototype = Object.create(SV.prototype), gV.prototype.add = function(VV) {
          var XV = xV(VV);
          if (this.sign !== XV.sign) return this.subtract(XV.GL());
          var PV = this.value,
            tV = XV.value;
          return XV.isSmall ? new gV(sV(PV, Math.abs(tV)), this.sign) : new gV(eV(PV, tV), this.sign)
        }, gV.prototype.plus = gV.prototype.add, jV.prototype.add = function(VV) {
          var XV = xV(VV),
            PV = this.value;
          if (PV < 0 !== XV.sign) return this.subtract(XV.GL());
          var tV = XV.value;
          if (XV.isSmall) {
            if (cV(PV + tV)) return new jV(PV + tV);
            tV = bV(Math.abs(tV))
          }
          return new gV(sV(tV, Math.abs(PV)), PV < 0)
        }, jV.prototype.plus = jV.prototype.add, ZV.prototype.add = function(VV) {
          return new ZV(this.value + xV(VV).value)
        }, ZV.prototype.plus = ZV.prototype.add, gV.prototype.subtract = function(VV) {
          var XV = xV(VV);
          if (this.sign !== XV.sign) return this.add(XV.GL());
          var PV = this.value,
            tV = XV.value;
          return XV.isSmall ? UV(PV, Math.abs(tV), this.sign) : function(VV, XV, PV) {
            var tV;
            return dV(VV, XV) >= 0 ? tV = YV(VV, XV) : (tV = YV(XV, VV), PV = !PV), "number" === typeof(tV = kV(tV)) ? (PV && (tV = -tV), new jV(tV)) : new gV(tV, PV)
          }(PV, tV, this.sign)
        }, gV.prototype.minus = gV.prototype.subtract, jV.prototype.subtract = function(VV) {
          var XV = xV(VV),
            PV = this.value;
          if (PV < 0 !== XV.sign) return this.add(XV.GL());
          var tV = XV.value;
          return XV.isSmall ? new jV(PV - tV) : UV(tV, Math.abs(PV), PV >= 0)
        }, jV.prototype.minus = jV.prototype.subtract, ZV.prototype.subtract = function(VV) {
          return new ZV(this.value - xV(VV).value)
        }, ZV.prototype.minus = ZV.prototype.subtract, gV.prototype.GL = function() {
          return new gV(this.value, !this.sign)
        }, jV.prototype.GL = function() {
          var VV = this.sign,
            XV = new jV(-this.value);
          return XV.sign = !VV, XV
        }, ZV.prototype.GL = function() {
          return new ZV(-this.value)
        }, gV.prototype.abs = function() {
          return new gV(this.value, !1)
        }, jV.prototype.abs = function() {
          return new jV(Math.abs(this.value))
        }, ZV.prototype.abs = function() {
          return new ZV(this.value >= 0 ? this.value : -this.value)
        }, gV.prototype.multiply = function(VV) {
          var XV, tV, pV, fV = xV(VV),
            IV = this.value,
            jV = fV.value,
            ZV = this.sign !== fV.sign;
          if (fV.isSmall) {
            if (0 === jV) return SV[0];
            if (1 === jV) return this;
            if (-1 === jV) return this.GL();
            if ((XV = Math.abs(jV)) < PV) return new gV(lV(IV, XV), ZV);
            jV = bV(XV)
          }
          return tV = IV.length, pV = jV.length, new gV(-.012 * tV - .012 * pV + 15e-6 * tV * pV > 0 ? OV(IV, jV) : CV(IV, jV), ZV)
        }, gV.prototype.times = gV.prototype.multiply, jV.prototype._multiplyBySmall = function(VV) {
          return cV(VV.value * this.value) ? new jV(VV.value * this.value) : FV(Math.abs(VV.value), bV(Math.abs(this.value)), this.sign !== VV.sign)
        }, gV.prototype._multiplyBySmall = function(VV) {
          return 0 === VV.value ? SV[0] : 1 === VV.value ? this : -1 === VV.value ? this.GL() : FV(Math.abs(VV.value), this.value, this.sign !== VV.sign)
        }, jV.prototype.multiply = function(VV) {
          return xV(VV)._multiplyBySmall(this)
        }, jV.prototype.times = jV.prototype.multiply, ZV.prototype.multiply = function(VV) {
          return new ZV(this.value * xV(VV).value)
        }, ZV.prototype.times = ZV.prototype.multiply, gV.prototype.square = function() {
          return new gV(KV(this.value), !1)
        }, jV.prototype.square = function() {
          var VV = this.value * this.value;
          return cV(VV) ? new jV(VV) : new gV(KV(bV(Math.abs(this.value))), !1)
        }, ZV.prototype.square = function(VV) {
          return new ZV(this.value * this.value)
        }, gV.prototype.divmod = function(VV) {
          var XV = WV(this, VV);
          return {
            quotient: XV[0],
            remainder: XV[1]
          }
        }, ZV.prototype.divmod = jV.prototype.divmod = gV.prototype.divmod, gV.prototype.divide = function(VV) {
          return WV(this, VV)[0]
        }, ZV.prototype.over = ZV.prototype.divide = function(VV) {
          return new ZV(this.value / xV(VV).value)
        }, jV.prototype.over = jV.prototype.divide = gV.prototype.over = gV.prototype.divide, gV.prototype.mod = function(VV) {
          return WV(this, VV)[1]
        }, ZV.prototype.mod = ZV.prototype.remainder = function(VV) {
          return new ZV(this.value % xV(VV).value)
        }, jV.prototype.remainder = jV.prototype.mod = gV.prototype.remainder = gV.prototype.mod, gV.prototype.pow = function(VV) {
          var XV, PV, tV, pV = xV(VV),
            fV = this.value,
            IV = pV.value;
          if (0 === IV) return SV[1];
          if (0 === fV) return SV[0];
          if (1 === fV) return SV[1];
          if (-1 === fV) return pV.isEven() ? SV[1] : SV[-1];
          if (pV.sign) return SV[0];
          if (!pV.isSmall) throw new Error("The exponent " + pV.toString() + " is too large.");
          if (this.isSmall && cV(XV = Math.pow(fV, IV))) return new jV(wV(XV));
          for (PV = this, tV = SV[1]; !0 & IV && (tV = tV.times(PV), --IV), 0 !== IV;) IV /= 2, PV = PV.square();
          return tV
        }, jV.prototype.pow = gV.prototype.pow, ZV.prototype.pow = function(VV) {
          var XV = xV(VV),
            PV = this.value,
            tV = XV.value,
            pV = BigInt(0),
            fV = BigInt(1),
            IV = BigInt(2);
          if (tV === pV) return SV[1];
          if (PV === pV) return SV[0];
          if (PV === fV) return SV[1];
          if (PV === BigInt(-1)) return XV.isEven() ? SV[1] : SV[-1];
          if (XV.isNegative()) return new ZV(pV);
          for (var gV = this, jV = SV[1];
            (tV & fV) === fV && (jV = jV.times(gV), --tV), tV !== pV;) tV /= IV, gV = gV.square();
          return jV
        }, gV.prototype.modPow = function(VV, XV) {
          if (VV = xV(VV), (XV = xV(XV)).isZero()) throw new Error("Cannot take modPow with modulus 0");
          var PV = SV[1],
            tV = this.mod(XV);
          for (VV.isNegative() && (VV = VV.multiply(SV[-1]), tV = tV.modInv(XV)); VV.isPositive();) {
            if (tV.isZero()) return SV[0];
            VV.isOdd() && (PV = PV.multiply(tV).mod(XV)), VV = VV.divide(2), tV = tV.square().mod(XV)
          }
          return PV
        }, ZV.prototype.modPow = jV.prototype.modPow = gV.prototype.modPow, gV.prototype.compareAbs = function(VV) {
          var XV = xV(VV),
            PV = this.value,
            tV = XV.value;
          return XV.isSmall ? 1 : dV(PV, tV)
        }, jV.prototype.compareAbs = function(VV) {
          var XV = xV(VV),
            PV = Math.abs(this.value),
            tV = XV.value;
          return XV.isSmall ? PV === (tV = Math.abs(tV)) ? 0 : PV > tV ? 1 : -1 : -1
        }, ZV.prototype.compareAbs = function(VV) {
          var XV = this.value,
            PV = xV(VV).value;
          return (XV = XV >= 0 ? XV : -XV) === (PV = PV >= 0 ? PV : -PV) ? 0 : XV > PV ? 1 : -1
        }, gV.prototype.compare = function(VV) {
          if (VV === 1 / 0) return -1;
          if (VV === -1 / 0) return 1;
          var XV = xV(VV),
            PV = this.value,
            tV = XV.value;
          return this.sign !== XV.sign ? XV.sign ? 1 : -1 : XV.isSmall ? this.sign ? -1 : 1 : dV(PV, tV) * (this.sign ? -1 : 1)
        }, gV.prototype.compareTo = gV.prototype.compare, jV.prototype.compare = function(VV) {
          if (VV === 1 / 0) return -1;
          if (VV === -1 / 0) return 1;
          var XV = xV(VV),
            PV = this.value,
            tV = XV.value;
          return XV.isSmall ? PV == tV ? 0 : PV > tV ? 1 : -1 : PV < 0 !== XV.sign ? PV < 0 ? -1 : 1 : PV < 0 ? 1 : -1
        }, jV.prototype.compareTo = jV.prototype.compare, ZV.prototype.compare = function(VV) {
          if (VV === 1 / 0) return -1;
          if (VV === -1 / 0) return 1;
          var XV = this.value,
            PV = xV(VV).value;
          return XV === PV ? 0 : XV > PV ? 1 : -1
        }, ZV.prototype.compareTo = ZV.prototype.compare, gV.prototype.equals = function(VV) {
          return 0 === this.compare(VV)
        }, ZV.prototype.eq = ZV.prototype.equals = jV.prototype.eq = jV.prototype.equals = gV.prototype.eq = gV.prototype.equals, gV.prototype.notEquals = function(VV) {
          return 0 !== this.compare(VV)
        }, ZV.prototype.neq = ZV.prototype.notEquals = jV.prototype.neq = jV.prototype.notEquals = gV.prototype.neq = gV.prototype.notEquals, gV.prototype.greater = function(VV) {
          return this.compare(VV) > 0
        }, ZV.prototype.gt = ZV.prototype.greater = jV.prototype.gt = jV.prototype.greater = gV.prototype.gt = gV.prototype.greater, gV.prototype.lesser = function(VV) {
          return this.compare(VV) < 0
        }, ZV.prototype.lt = ZV.prototype.lesser = jV.prototype.lt = jV.prototype.lesser = gV.prototype.lt = gV.prototype.lesser, gV.prototype.greaterOrEquals = function(VV) {
          return this.compare(VV) >= 0
        }, ZV.prototype.geq = ZV.prototype.greaterOrEquals = jV.prototype.geq = jV.prototype.greaterOrEquals = gV.prototype.geq = gV.prototype.greaterOrEquals, gV.prototype.lesserOrEquals = function(VV) {
          return this.compare(VV) <= 0
        }, ZV.prototype.leq = ZV.prototype.lesserOrEquals = jV.prototype.leq = jV.prototype.lesserOrEquals = gV.prototype.leq = gV.prototype.lesserOrEquals, gV.prototype.isEven = function() {
          return 0 === (1 & this.value[0])
        }, jV.prototype.isEven = function() {
          return 0 === (1 & this.value)
        }, ZV.prototype.isEven = function() {
          return (this.value & BigInt(1)) === BigInt(0)
        }, gV.prototype.isOdd = function() {
          return 1 === (1 & this.value[0])
        }, jV.prototype.isOdd = function() {
          return 1 === (1 & this.value)
        }, ZV.prototype.isOdd = function() {
          return (this.value & BigInt(1)) === BigInt(1)
        }, gV.prototype.isPositive = function() {
          return !this.sign
        }, jV.prototype.isPositive = function() {
          return this.value > 0
        }, ZV.prototype.isPositive = jV.prototype.isPositive, gV.prototype.isNegative = function() {
          return this.sign
        }, jV.prototype.isNegative = function() {
          return this.value < 0
        }, ZV.prototype.isNegative = jV.prototype.isNegative, gV.prototype.isUnit = function() {
          return !1
        }, jV.prototype.isUnit = function() {
          return 1 === Math.abs(this.value)
        }, ZV.prototype.isUnit = function() {
          return this.abs().value === BigInt(1)
        }, gV.prototype.isZero = function() {
          return !1
        }, jV.prototype.isZero = function() {
          return 0 === this.value
        }, ZV.prototype.isZero = function() {
          return this.value === BigInt(0)
        }, gV.prototype.isDivisibleBy = function(VV) {
          var XV = xV(VV);
          return !XV.isZero() && (!!XV.isUnit() || (0 === XV.compareAbs(2) ? this.isEven() : this.mod(XV).isZero()))
        }, ZV.prototype.isDivisibleBy = jV.prototype.isDivisibleBy = gV.prototype.isDivisibleBy, gV.prototype.isPrime = function(PV) {
          var tV = aV(this);
          if (tV !== VV) return tV;
          var pV = this.abs(),
            fV = pV.bitLength();
          if (fV <= 64) return iV(pV, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
          for (var IV = Math.log(2) * fV.toJSNumber(), SV = Math.ceil(!0 === PV ? 2 * Math.pow(IV, 2) : IV), gV = [], jV = 0; jV < SV; jV++) gV.push(XV(jV + 2));
          return iV(pV, gV)
        }, ZV.prototype.isPrime = jV.prototype.isPrime = gV.prototype.isPrime, gV.prototype.isProbablePrime = function(PV, tV) {
          var pV = aV(this);
          if (pV !== VV) return pV;
          for (var fV = this.abs(), IV = PV === VV ? 5 : PV, SV = [], gV = 0; gV < IV; gV++) SV.push(XV.randBetween(2, fV.minus(2), tV));
          return iV(fV, SV)
        }, ZV.prototype.isProbablePrime = jV.prototype.isProbablePrime = gV.prototype.isProbablePrime, gV.prototype.modInv = function(VV) {
          for (var PV, tV, pV, fV = XV.zero, IV = XV.one, SV = xV(VV), gV = this.abs(); !gV.isZero();) PV = SV.divide(gV), tV = fV, pV = SV, fV = IV, SV = gV, IV = tV.subtract(PV.multiply(IV)), gV = pV.subtract(PV.multiply(gV));
          if (!SV.isUnit()) throw new Error(this.toString() + " and " + VV.toString() + " are not co-prime");
          return -1 === fV.compare(0) && (fV = fV.add(VV)), this.isNegative() ? fV.GL() : fV
        }, ZV.prototype.modInv = jV.prototype.modInv = gV.prototype.modInv, gV.prototype.next = function() {
          var VV = this.value;
          return this.sign ? UV(VV, 1, this.sign) : new gV(sV(VV, 1), this.sign)
        }, jV.prototype.next = function() {
          var VV = this.value;
          return VV + 1 < tV ? new jV(VV + 1) : new gV(pV, !1)
        }, ZV.prototype.next = function() {
          return new ZV(this.value + BigInt(1))
        }, gV.prototype.prev = function() {
          var VV = this.value;
          return this.sign ? new gV(sV(VV, 1), !0) : UV(VV, 1, this.sign)
        }, jV.prototype.prev = function() {
          var VV = this.value;
          return VV - 1 > -tV ? new jV(VV - 1) : new gV(pV, !0)
        }, ZV.prototype.prev = function() {
          return new ZV(this.value - BigInt(1))
        };
        for (var zV = [1]; 2 * zV[zV.length - 1] <= PV;) zV.push(2 * zV[zV.length - 1]);
        var uV = zV.length,
          vV = zV[uV - 1];

        function DV(VV) {
          return Math.abs(VV) <= PV
        }

        function BV(VV, PV, tV) {
          PV = xV(PV);
          for (var pV = VV.isNegative(), fV = PV.isNegative(), IV = pV ? VV.not() : VV, SV = fV ? PV.not() : PV, gV = 0, jV = 0, ZV = null, cV = null, bV = []; !IV.isZero() || !SV.isZero();) gV = (ZV = WV(IV, vV))[1].toJSNumber(), pV && (gV = vV - 1 - gV), jV = (cV = WV(SV, vV))[1].toJSNumber(), fV && (jV = vV - 1 - jV), IV = ZV[0], SV = cV[0], bV.push(tV(gV, jV));
          for (var kV = 0 !== tV(pV ? 1 : 0, fV ? 1 : 0) ? XV(-1) : XV(0), LV = bV.length - 1; LV >= 0; LV -= 1) kV = kV.multiply(vV).add(XV(bV[LV]));
          return kV
        }
        gV.prototype.shiftLeft = function(VV) {
          var XV = xV(VV).toJSNumber();
          if (!DV(XV)) throw new Error(String(XV) + " is too large for shifting.");
          if (XV < 0) return this.shiftRight(-XV);
          var PV = this;
          if (PV.isZero()) return PV;
          for (; XV >= uV;) PV = PV.multiply(vV), XV -= uV - 1;
          return PV.multiply(zV[XV])
        }, ZV.prototype.shiftLeft = jV.prototype.shiftLeft = gV.prototype.shiftLeft, gV.prototype.shiftRight = function(VV) {
          var XV, PV = xV(VV).toJSNumber();
          if (!DV(PV)) throw new Error(String(PV) + " is too large for shifting.");
          if (PV < 0) return this.shiftLeft(-PV);
          for (var tV = this; PV >= uV;) {
            if (tV.isZero() || tV.isNegative() && tV.isUnit()) return tV;
            tV = (XV = WV(tV, vV))[1].isNegative() ? XV[0].prev() : XV[0], PV -= uV - 1
          }
          return (XV = WV(tV, zV[PV]))[1].isNegative() ? XV[0].prev() : XV[0]
        }, ZV.prototype.shiftRight = jV.prototype.shiftRight = gV.prototype.shiftRight, gV.prototype.not = function() {
          return this.GL().prev()
        }, ZV.prototype.not = jV.prototype.not = gV.prototype.not, gV.prototype.and = function(VV) {
          return BV(this, VV, (function(VV, XV) {
            return VV & XV
          }))
        }, ZV.prototype.and = jV.prototype.and = gV.prototype.and, gV.prototype.or = function(VV) {
          return BV(this, VV, (function(VV, XV) {
            return VV | XV
          }))
        }, ZV.prototype.or = jV.prototype.or = gV.prototype.or, gV.prototype.xor = function(VV) {
          return BV(this, VV, (function(VV, XV) {
            return VV ^ XV
          }))
        }, ZV.prototype.xor = jV.prototype.xor = gV.prototype.xor;
        var QV = 1 << 30;

        function oV(VV) {
          var XV = VV.value,
            tV = "number" === typeof XV ? XV | QV : "bigint" === typeof XV ? XV | BigInt(QV) : XV[0] + XV[1] * PV | 1073758208;
          return tV & -tV
        }

        function hV(VV, PV) {
          if (PV.compareTo(VV) <= 0) {
            var tV = hV(VV, PV.square(PV)),
              pV = tV.p,
              fV = tV.e,
              IV = pV.multiply(PV);
            return IV.compareTo(VV) <= 0 ? {
              p: IV,
              e: 2 * fV + 1
            } : {
              p: pV,
              e: 2 * fV
            }
          }
          return {
            p: XV(1),
            e: 0
          }
        }

        function qV(VV, XV) {
          return VV = xV(VV), XV = xV(XV), VV.greater(XV) ? VV : XV
        }

        function GV(VV, XV) {
          return VV = xV(VV), XV = xV(XV), VV.lesser(XV) ? VV : XV
        }

        function JV(VV, XV) {
          if (VV = xV(VV).abs(), XV = xV(XV).abs(), VV.equals(XV)) return VV;
          if (VV.isZero()) return XV;
          if (XV.isZero()) return VV;
          for (var PV, tV, pV = SV[1]; VV.isEven() && XV.isEven();) PV = GV(oV(VV), oV(XV)), VV = VV.divide(PV), XV = XV.divide(PV), pV = pV.multiply(PV);
          for (; VV.isEven();) VV = VV.divide(oV(VV));
          do {
            for (; XV.isEven();) XV = XV.divide(oV(XV));
            VV.greater(XV) && (tV = XV, XV = VV, VV = tV), XV = XV.subtract(VV)
          } while (!XV.isZero());
          return pV.isUnit() ? VV : VV.multiply(pV)
        }
        gV.prototype.bitLength = function() {
          var VV = this;
          return VV.compareTo(XV(0)) < 0 && (VV = VV.GL().subtract(XV(1))), 0 === VV.compareTo(XV(0)) ? XV(0) : XV(hV(VV, XV(2)).e).add(XV(1))
        }, ZV.prototype.bitLength = jV.prototype.bitLength = gV.prototype.bitLength;
        var NV = function(VV, XV, PV, tV) {
          PV = PV || fV, VV = String(VV), tV || (VV = VV.toLowerCase(), PV = PV.toLowerCase());
          var pV, IV = VV.length,
            SV = Math.abs(XV),
            gV = {};
          for (pV = 0; pV < PV.length; pV++) gV[PV[pV]] = pV;
          for (pV = 0; pV < IV; pV++) {
            if ("-" !== (cV = VV[pV]) && (cV in gV && gV[cV] >= SV)) {
              if ("1" === cV && 1 === SV) continue;
              throw new Error(cV + " is not a valid digit in base " + XV + ".")
            }
          }
          XV = xV(XV);
          var jV = [],
            ZV = "-" === VV[0];
          for (pV = ZV ? 1 : 0; pV < VV.length; pV++) {
            var cV;
            if ((cV = VV[pV]) in gV) jV.push(xV(gV[cV]));
            else {
              if ("<" !== cV) throw new Error(cV + " is not a valid character");
              var bV = pV;
              do {
                pV++
              } while (">" !== VV[pV] && pV < VV.length);
              jV.push(xV(VV.slice(bV + 1, pV)))
            }
          }
          return RV(jV, XV, ZV)
        };

        function RV(VV, XV, PV) {
          var tV, pV = SV[0],
            fV = SV[1];
          for (tV = VV.length - 1; tV >= 0; tV--) pV = pV.add(VV[tV].times(fV)), fV = fV.times(XV);
          return PV ? pV.GL() : pV
        }

        function MV(VV, PV) {
          if ((PV = XV(PV)).isZero()) {
            if (VV.isZero()) return {
              value: [0],
              isNegative: !1
            };
            throw new Error("Cannot convert nonzero numbers to base 0.")
          }
          if (PV.equals(-1)) {
            if (VV.isZero()) return {
              value: [0],
              isNegative: !1
            };
            if (VV.isNegative()) return {
              value: [].concat.apply([], Array.apply(null, Array(-VV.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
              isNegative: !1
            };
            var tV = Array.apply(null, Array(VV.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
            return tV.unshift([1]), {
              value: [].concat.apply([], tV),
              isNegative: !1
            }
          }
          var pV = !1;
          if (VV.isNegative() && PV.isPositive() && (pV = !0, VV = VV.abs()), PV.isUnit()) return VV.isZero() ? {
            value: [0],
            isNegative: !1
          } : {
            value: Array.apply(null, Array(VV.toJSNumber())).map(Number.prototype.valueOf, 1),
            isNegative: pV
          };
          for (var fV, IV = [], SV = VV; SV.isNegative() || SV.compareAbs(PV) >= 0;) {
            fV = SV.divmod(PV), SV = fV.quotient;
            var gV = fV.remainder;
            gV.isNegative() && (gV = PV.minus(gV).abs(), SV = SV.next()), IV.push(gV.toJSNumber())
          }
          return IV.push(SV.toJSNumber()), {
            value: IV.reverse(),
            isNegative: pV
          }
        }

        function AV(VV, XV, PV) {
          var tV = MV(VV, XV);
          return (tV.isNegative ? "-" : "") + tV.value.map((function(VV) {
            return function(VV, XV) {
              return VV < (XV = XV || fV).length ? XV[VV] : "<" + VV + ">"
            }(VV, PV)
          })).join("")
        }

        function yV(VV) {
          if (cV(+VV)) {
            var XV = +VV;
            if (XV === wV(XV)) return IV ? new ZV(BigInt(XV)) : new jV(XV);
            throw new Error("Invalid integer: " + VV)
          }
          var PV = "-" === VV[0];
          PV && (VV = VV.slice(1));
          var tV = VV.split(/e/i);
          if (tV.length > 2) throw new Error("Invalid integer: " + tV.join("e"));
          if (2 === tV.length) {
            var pV = tV[1];
            if ("+" === pV[0] && (pV = pV.slice(1)), (pV = +pV) !== wV(pV) || !cV(pV)) throw new Error("Invalid integer: " + pV + " is not a valid exponent.");
            var fV = tV[0],
              SV = fV.indexOf(".");
            if (SV >= 0 && (pV -= fV.length - SV - 1, fV = fV.slice(0, SV) + fV.slice(SV + 1)), pV < 0) throw new Error("Cannot include negative exponent part for integers");
            VV = fV += new Array(pV + 1).join("0")
          }
          if (!/^([0-9][0-9]*)$/.test(VV)) throw new Error("Invalid integer: " + VV);
          if (IV) return new ZV(BigInt(PV ? "-" + VV : VV));
          for (var bV = [], kV = VV.length, TV = kV - 7; kV > 0;) bV.push(+VV.slice(TV, kV)), (TV -= 7) < 0 && (TV = 0), kV -= 7;
          return LV(bV), new gV(bV, PV)
        }

        function xV(VV) {
          return "number" === typeof VV ? function(VV) {
            if (IV) return new ZV(BigInt(VV));
            if (cV(VV)) {
              if (VV !== wV(VV)) throw new Error(VV + " is not an integer.");
              return new jV(VV)
            }
            return yV(VV.toString())
          }(VV) : "string" === typeof VV ? yV(VV) : "bigint" === typeof VV ? new ZV(VV) : VV
        }
        gV.prototype.toArray = function(VV) {
          return MV(this, VV)
        }, jV.prototype.toArray = function(VV) {
          return MV(this, VV)
        }, ZV.prototype.toArray = function(VV) {
          return MV(this, VV)
        }, gV.prototype.toString = function(XV, PV) {
          if (XV === VV && (XV = 10), 10 !== XV) return AV(this, XV, PV);
          for (var tV, pV = this.value, fV = pV.length, IV = String(pV[--fV]); --fV >= 0;) tV = String(pV[fV]), IV += "0000000".slice(tV.length) + tV;
          return (this.sign ? "-" : "") + IV
        }, jV.prototype.toString = function(XV, PV) {
          return XV === VV && (XV = 10), 10 != XV ? AV(this, XV, PV) : String(this.value)
        }, ZV.prototype.toString = jV.prototype.toString, ZV.prototype.toJSON = gV.prototype.toJSON = jV.prototype.toJSON = function() {
          return this.toString()
        }, gV.prototype.valueOf = function() {
          return parseInt(this.toString(), 10)
        }, gV.prototype.toJSNumber = gV.prototype.valueOf, jV.prototype.valueOf = function() {
          return this.value
        }, jV.prototype.toJSNumber = jV.prototype.valueOf, ZV.prototype.valueOf = ZV.prototype.toJSNumber = function() {
          return parseInt(this.toString(), 10)
        };
        for (var HV = 0; HV < 1e3; HV++) SV[HV] = xV(HV), HV > 0 && (SV[-HV] = xV(-HV));
        return SV.one = SV[1], SV.zero = SV[0], SV.minusOne = SV[-1], SV.max = qV, SV.min = GV, SV.gcd = JV, SV.lcm = function(VV, XV) {
          return VV = xV(VV).abs(), XV = xV(XV).abs(), VV.divide(JV(VV, XV)).multiply(XV)
        }, SV.isInstance = function(VV) {
          return VV instanceof gV || VV instanceof jV || VV instanceof ZV
        }, SV.randBetween = function(VV, XV, tV) {
          VV = xV(VV), XV = xV(XV);
          var pV = tV || Math.random,
            fV = GV(VV, XV),
            IV = qV(VV, XV).subtract(fV).add(1);
          if (IV.isSmall) return fV.add(Math.floor(pV() * IV));
          for (var gV = MV(IV, PV).value, jV = [], ZV = !0, cV = 0; cV < gV.length; cV++) {
            var bV = ZV ? gV[cV] : PV,
              kV = wV(pV() * bV);
            jV.push(kV), kV < bV && (ZV = !1)
          }
          return fV.add(SV.Xc(jV, PV, !1))
        }, SV.Xc = function(VV, XV, PV) {
          return RV(VV.map(xV), xV(XV || 10), PV)
        }, SV
      }();
      VV.hasOwnProperty("exports") && (VV.exports = XV)
    }(eP);
    var sP = fV(eP.exports);

    function YP(VV, XV, PV) {
      let tV = 0;
      for (let pV = 0; pV < PV; pV++) {
        const PV = VV[XV + pV];
        if (void 0 === PV) break;
        tV += PV * 16 ** pV
      }
      return tV
    }

    function UP(VV) {
      const XV = [];
      for (let PV = 0; PV < VV.length; PV++) {
        let tV = Number(VV[PV]);
        for (let VV = 0; tV || VV < XV.length; VV++) tV += 10 * (XV[VV] || 0), XV[VV] = tV % 16, tV = (tV - XV[VV]) / 16
      }
      return XV
    }
    class CP {
      static fromString(VV) {
        return new CP(function(VV) {
          const XV = UP(VV),
            PV = Array(4);
          for (let tV = 0; tV < 4; tV++) PV[3 - tV] = YP(XV, 4 * tV, 4);
          return PV
        }(VV), VV)
      }
      static fromBit(VV) {
        const XV = Array(4),
          PV = Math.floor(VV / 16);
        for (let tV = 0; tV < 4; tV++) XV[3 - tV] = tV === PV ? 1 << VV - 16 * PV : 0;
        return new CP(XV)
      }
      constructor(VV, XV) {
        this.parts = VV, this.str = XV
      }
      and(VV) {
        let {
          parts: XV
        } = VV;
        return new CP(this.parts.map(((VV, PV) => VV & XV[PV])))
      }
      or(VV) {
        let {
          parts: XV
        } = VV;
        return new CP(this.parts.map(((VV, PV) => VV | XV[PV])))
      }
      xor(VV) {
        let {
          parts: XV
        } = VV;
        return new CP(this.parts.map(((VV, PV) => VV ^ XV[PV])))
      }
      not() {
        return new CP(this.parts.map((VV => ~VV)))
      }
      equals(VV) {
        let {
          parts: XV
        } = VV;
        return this.parts.every(((VV, PV) => VV === XV[PV]))
      }
      toString() {
        if (null != this.str) return this.str;
        const VV = new Array(16);
        return this.parts.forEach(((XV, PV) => {
          const tV = UP(XV.toString());
          for (let pV = 0; pV < 4; pV++) VV[pV + 4 * PV] = tV[3 - pV] || 0
        })), this.str = sP.Xc(VV, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const lP = function() {
      try {
        return BigInt, !0
      } catch (VV) {
        return !1
      }
    }();
    lP && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const EP = {},
      OP = lP ? function(VV) {
        return BigInt(VV)
      } : function(VV) {
        return VV instanceof CP ? VV : ("number" === typeof VV && (VV = VV.toString()), null != EP[VV] || (EP[VV] = CP.fromString(VV)), EP[VV])
      },
      FP = OP(0),
      KP = lP ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FP) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FP)
      } : function() {
        let VV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FP;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FP).and(VV)
      },
      rP = lP ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FP) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FP)
      } : function() {
        let VV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FP;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FP).or(VV)
      },
      WP = lP ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FP) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FP)
      } : function() {
        let VV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FP;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FP).xor(VV)
      },
      dP = lP ? function(VV, XV) {
        return VV === XV
      } : function(VV, XV) {
        return null == VV || null == XV ? VV == XV : VV.equals(XV)
      };
    var aP, iP, zP, uP, vP = {
      combine: function() {
        let VV = arguments.length <= 0 ? void 0 : arguments[0];
        for (let XV = 1; XV < arguments.length; XV++) VV = rP(VV, XV < 0 || arguments.length <= XV ? void 0 : arguments[XV]);
        return VV
      },
      add: function(VV, XV) {
        return XV === FP ? VV : rP(VV, XV)
      },
      remove: function(VV, XV) {
        return XV === FP ? VV : WP(VV, KP(VV, XV))
      },
      filter: KP,
      invert: lP ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FP)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FP).not()
      },
      has: function(VV, XV) {
        return dP(KP(VV, XV), XV)
      },
      hasAny: function(VV, XV) {
        return !dP(KP(VV, XV), FP)
      },
      equals: dP,
      deserialize: OP,
      getFlag: lP ? function(VV) {
        return BigInt(1) << BigInt(VV)
      } : function(VV) {
        return CP.fromBit(VV)
      }
    };
    ! function(VV) {
      VV[VV.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", VV[VV.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", VV[VV.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", VV[VV.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", VV[VV.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", VV[VV.RATELIMITED = 4002] = "RATELIMITED", VV[VV.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", VV[VV.INVALID_VERSION = 4004] = "INVALID_VERSION", VV[VV.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(aP || (aP = {})),
    function(VV) {
      VV[VV.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", VV[VV.INVALID_COMMAND = 4002] = "INVALID_COMMAND", VV[VV.INVALID_EVENT = 4004] = "INVALID_EVENT", VV[VV.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS"
    }(iP || (iP = {})),
    function(VV) {
      VV.LANDSCAPE = "landscape", VV.PORTRAIT = "portrait"
    }(zP || (zP = {})),
    function(VV) {
      VV.MOBILE = "mobile", VV.DESKTOP = "desktop"
    }(uP || (uP = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: vP.getFlag(0),
      ADMINISTRATOR: vP.getFlag(3)
    });

    function DP(VV) {
      return kP((XV => {
        var PV;
        const [tV] = null !== (PV = Object.entries(VV).find((VV => {
          let [, PV] = VV;
          return PV === XV
        }))) && void 0 !== PV ? PV : [];
        return null != XV && void 0 === tV ? VV.UNHANDLED : XV
      }), zX().or(uX()))
    }
    const BP = nP.object({
        image_url: nP.string()
      }),
      QP = nP.object({
        mediaUrl: nP.string().max(1024)
      }),
      oP = nP.object({
        access_token: nP.union([nP.string(), nP.null()]).optional()
      }),
      hP = nP.object({
        access_token: nP.string(),
        user: nP.object({
          username: nP.string(),
          discriminator: nP.string(),
          id: nP.string(),
          avatar: nP.union([nP.string(), nP.null()]).optional(),
          public_flags: nP.number(),
          global_name: nP.union([nP.string(), nP.null()]).optional()
        }),
        scopes: nP.array(function(VV) {
          const XV = dX().transform((XV => {
            const PV = VV.safeParse(XV);
            return PV.success ? PV.data : VV._def.defaultValue()
          }));
          return XV.overlayType = VV, XV
        }(nP.enum(["identify", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "gdm.join", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "bot", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.update", "applications.commands.permissions.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "relationships.read", "voice", "dm_channels.read", "role_connections.write"]).or(nP.literal(-1)).default(-1))),
        expires: nP.string(),
        application: nP.object({
          description: nP.string(),
          icon: nP.union([nP.string(), nP.null()]).optional(),
          id: nP.string(),
          rpc_origins: nP.array(nP.string()).optional(),
          name: nP.string()
        })
      }),
      qP = nP.object({
        participants: nP.array(nP.object({
          id: nP.string(),
          username: nP.string(),
          global_name: nP.union([nP.string(), nP.null()]).optional(),
          discriminator: nP.string(),
          avatar: nP.union([nP.string(), nP.null()]).optional(),
          flags: nP.number(),
          bot: nP.boolean(),
          avatar_decoration_data: nP.union([nP.object({
            asset: nP.string(),
            skuId: nP.string().optional()
          }), nP.null()]).optional(),
          premium_type: nP.union([nP.number(), nP.null()]).optional(),
          nickname: nP.string().optional()
        }))
      });
    var GP;
    ! function(VV) {
      VV.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", VV.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", VV.AUTHENTICATE = "AUTHENTICATE", VV.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS"
    }(GP || (GP = {}));
    const JP = nP.object({}).optional().nullable(),
      NP = nP.void(),
      RP = {
        [GP.INITIATE_IMAGE_UPLOAD]: {
          request: NP,
          response: BP
        },
        [GP.OPEN_SHARE_MOMENT_DIALOG]: {
          request: QP,
          response: JP
        },
        [GP.AUTHENTICATE]: {
          request: oP,
          response: hP
        },
        [GP.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: NP,
          response: qP
        }
      },
      MP = "DISPATCH";
    var AP;
    ! function(VV) {
      VV.AUTHORIZE = "AUTHORIZE", VV.AUTHENTICATE = "AUTHENTICATE", VV.GET_GUILDS = "GET_GUILDS", VV.GET_GUILD = "GET_GUILD", VV.GET_CHANNEL = "GET_CHANNEL", VV.GET_CHANNELS = "GET_CHANNELS", VV.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", VV.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", VV.SUBSCRIBE = "SUBSCRIBE", VV.UNSUBSCRIBE = "UNSUBSCRIBE", VV.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", VV.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", VV.SET_ACTIVITY = "SET_ACTIVITY", VV.GET_SKUS = "GET_SKUS", VV.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", VV.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", VV.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", VV.START_PURCHASE = "START_PURCHASE", VV.SET_CONFIG = "SET_CONFIG", VV.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", VV.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", VV.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", VV.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", VV.CAPTURE_LOG = "CAPTURE_LOG", VV.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", VV.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", VV.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", VV.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", VV.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", VV.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", VV.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS"
    }(AP || (AP = {}));
    const yP = AX({
        cmd: zX(),
        data: JX(),
        evt: qX(),
        nonce: zX()
      }).passthrough(),
      xP = (DP(Object.assign(Object.assign({}, hP.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), AX({
        id: zX(),
        username: zX(),
        discriminator: zX(),
        global_name: zX().optional().nullable(),
        avatar: zX().optional().nullable(),
        avatar_decoration_data: AX({
          asset: zX(),
          sku_id: zX().optional()
        }).nullable(),
        bot: BX(),
        flags: uX().optional().nullable(),
        premium_type: uX().optional().nullable()
      })),
      HP = AX({
        user: xP,
        nick: zX().optional().nullable(),
        roles: MX(zX()),
        joined_at: zX(),
        deaf: BX(),
        mute: BX()
      }),
      mP = AX({
        id: zX(),
        name: zX().optional().nullable(),
        roles: MX(zX()).optional().nullable(),
        user: xP.optional().nullable(),
        require_colons: BX().optional().nullable(),
        managed: BX().optional().nullable(),
        animated: BX().optional().nullable(),
        available: BX().optional().nullable()
      }),
      Vt = AX({
        mute: BX(),
        deaf: BX(),
        self_mute: BX(),
        self_deaf: BX(),
        suppress: BX()
      }),
      Xt = AX({
        mute: BX(),
        nick: zX(),
        user: xP,
        voice_state: Vt,
        volume: uX()
      }),
      Pt = DP({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      tt = AX({
        name: zX(),
        type: uX(),
        url: zX().optional().nullable(),
        created_at: uX().optional().nullable(),
        timestamps: AX({
          start: uX(),
          end: uX()
        }).partial().optional().nullable(),
        application_id: zX().optional().nullable(),
        details: zX().optional().nullable(),
        state: zX().optional().nullable(),
        emoji: mP.optional().nullable(),
        party: AX({
          id: zX().optional().nullable(),
          size: MX(uX()).optional().nullable()
        }).optional().nullable(),
        assets: AX({
          large_image: zX().nullable(),
          large_text: zX().nullable(),
          small_image: zX().nullable(),
          small_text: zX().nullable()
        }).partial().optional().nullable(),
        secrets: AX({
          join: zX(),
          match: zX()
        }).partial().optional().nullable(),
        instance: BX().optional().nullable(),
        flags: uX().optional().nullable()
      }),
      pt = AX({
        id: zX(),
        type: DP({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: zX(),
        deny: zX()
      }),
      ft = {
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
      It = AX({
        id: zX(),
        type: DP(ft),
        guild_id: zX().optional().nullable(),
        position: uX().optional().nullable(),
        permission_overwrites: MX(pt).optional().nullable(),
        name: zX().optional().nullable(),
        topic: zX().optional().nullable(),
        nsfw: BX().optional().nullable(),
        last_message_id: zX().optional().nullable(),
        bitrate: uX().optional().nullable(),
        user_limit: uX().optional().nullable(),
        rate_limit_per_user: uX().optional().nullable(),
        recipients: MX(xP).optional().nullable(),
        icon: zX().optional().nullable(),
        owner_id: zX().optional().nullable(),
        application_id: zX().optional().nullable(),
        parent_id: zX().optional().nullable(),
        last_pin_timestamp: zX().optional().nullable()
      }),
      St = AX({
        user: xP,
        guild_id: zX(),
        status: Pt,
        activities: MX(tt),
        client_status: AX({
          desktop: Pt,
          mobile: Pt,
          web: Pt
        }).partial()
      }),
      gt = AX({
        id: zX(),
        name: zX(),
        color: uX(),
        hoist: BX(),
        position: uX(),
        permissions: zX(),
        managed: BX(),
        mentionable: BX()
      }),
      jt = (AX({
        id: zX(),
        name: zX(),
        owner_id: zX(),
        icon: zX().nullable(),
        icon_hash: zX().optional().nullable(),
        splash: zX().nullable(),
        discovery_splash: zX().nullable(),
        owner: BX().optional().nullable(),
        permissions: zX().optional().nullable(),
        region: zX(),
        afk_channel_id: zX().nullable(),
        afk_timeout: uX(),
        widget_enabled: BX().optional().nullable(),
        widget_channel_id: zX().optional().nullable(),
        verification_level: uX(),
        default_message_notifications: uX(),
        explicit_content_filter: uX(),
        roles: MX(gt),
        emojis: MX(mP),
        features: MX(zX()),
        mfa_level: uX(),
        application_id: zX().nullable(),
        system_channel_id: zX().nullable(),
        system_channel_flags: uX(),
        rules_channel_id: zX().nullable(),
        joined_at: zX().optional().nullable(),
        large: BX().optional().nullable(),
        unavailable: BX().optional().nullable(),
        member_count: uX().optional().nullable(),
        voice_states: MX(Vt).optional().nullable(),
        members: MX(HP).optional().nullable(),
        channels: MX(It).optional().nullable(),
        presences: MX(St).optional().nullable(),
        max_presences: uX().optional().nullable(),
        max_members: uX().optional().nullable(),
        vanity_url_code: zX().nullable(),
        description: zX().nullable(),
        banner: zX().nullable(),
        premium_tier: uX(),
        premium_subscription_count: uX().optional().nullable(),
        preferred_locale: zX(),
        public_updates_channel_id: zX().nullable(),
        max_video_channel_users: uX().optional().nullable(),
        approximate_member_count: uX().optional().nullable(),
        approximate_presence_count: uX().optional().nullable()
      }), AX({
        id: zX(),
        guild_id: zX(),
        type: uX(),
        name: zX()
      })),
      Zt = AX({
        id: zX(),
        filename: zX(),
        size: uX(),
        url: zX(),
        proxy_url: zX(),
        height: uX().optional().nullable(),
        width: uX().optional().nullable()
      }),
      ct = AX({
        text: zX(),
        icon_url: zX().optional().nullable(),
        proxy_icon_url: zX().optional().nullable()
      }),
      bt = AX({
        url: zX().optional().nullable(),
        proxy_url: zX().optional().nullable(),
        height: uX().optional().nullable(),
        width: uX().optional().nullable()
      }),
      kt = bt.omit({
        proxy_url: !0
      }),
      Lt = AX({
        name: zX().optional().nullable(),
        url: zX().optional().nullable()
      }),
      Tt = AX({
        name: zX().optional().nullable(),
        url: zX().optional().nullable(),
        icon_url: zX().optional().nullable(),
        proxy_icon_url: zX().optional().nullable()
      }),
      wt = AX({
        name: zX(),
        value: zX(),
        inline: BX()
      }),
      nt = AX({
        title: zX().optional().nullable(),
        type: zX().optional().nullable(),
        description: zX().optional().nullable(),
        url: zX().optional().nullable(),
        timestamp: zX().optional().nullable(),
        color: uX().optional().nullable(),
        footer: ct.optional().nullable(),
        image: bt.optional().nullable(),
        thumbnail: bt.optional().nullable(),
        video: kt.optional().nullable(),
        provider: Lt.optional().nullable(),
        author: Tt.optional().nullable(),
        fields: MX(wt).optional().nullable()
      }),
      et = AX({
        count: uX(),
        me: BX(),
        emoji: mP
      }),
      st = AX({
        type: uX(),
        party_id: zX().optional().nullable()
      }),
      Yt = AX({
        id: zX(),
        cover_image: zX().optional().nullable(),
        description: zX(),
        icon: zX().optional().nullable(),
        name: zX()
      }),
      Ut = AX({
        message_id: zX().optional().nullable(),
        channel_id: zX().optional().nullable(),
        guild_id: zX().optional().nullable()
      }),
      Ct = AX({
        id: zX(),
        channel_id: zX(),
        guild_id: zX().optional().nullable(),
        author: xP.optional().nullable(),
        member: HP.optional().nullable(),
        content: zX(),
        timestamp: zX(),
        edited_timestamp: zX().optional().nullable(),
        tts: BX(),
        mention_everyone: BX(),
        mentions: MX(xP),
        mention_roles: MX(zX()),
        mention_channels: MX(jt),
        attachments: MX(Zt),
        embeds: MX(nt),
        reactions: MX(et).optional().nullable(),
        nonce: xX([zX(), uX()]).optional().nullable(),
        pinned: BX(),
        webhook_id: zX().optional().nullable(),
        type: uX(),
        activity: st.optional().nullable(),
        application: Yt.optional().nullable(),
        message_reference: Ut.optional().nullable(),
        flags: uX().optional().nullable(),
        stickers: MX(JX()).optional().nullable(),
        referenced_message: JX().optional().nullable()
      }),
      lt = AX({
        id: zX(),
        name: zX()
      }),
      Et = AX({
        type: DP({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: uX(),
        name: zX()
      }),
      Ot = AX({
        type: DP({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: BX(),
        threshold: uX(),
        shortcut: MX(Et),
        delay: uX()
      }),
      Ft = AX({
        device_id: zX(),
        volume: uX(),
        available_devices: MX(lt)
      }),
      Kt = (AX({
        type: DP({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: zX(),
        vendor: AX({
          name: zX(),
          url: zX()
        }),
        model: AX({
          name: zX(),
          url: zX()
        }),
        related: MX(zX()),
        echo_cancellation: BX().optional().nullable(),
        noise_suppression: BX().optional().nullable(),
        automatic_gain_control: BX().optional().nullable(),
        hardware_mute: BX().optional().nullable()
      }), AX({
        id: zX(),
        name: zX(),
        type: DP({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: AX({
          amount: uX(),
          currency: zX()
        }),
        application_id: zX(),
        flags: uX(),
        release_date: zX().nullable()
      })),
      rt = AX({
        id: zX(),
        sku_id: zX(),
        application_id: zX(),
        user_id: zX(),
        gift_code_flags: uX(),
        type: DP({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: zX().optional().nullable(),
        branches: MX(zX()).optional().nullable(),
        starts_at: zX().optional().nullable(),
        ends_at: zX().optional().nullable(),
        parent_id: zX().optional().nullable(),
        consumed: BX().optional().nullable(),
        deleted: BX().optional().nullable(),
        gift_code_batch_id: zX().optional().nullable()
      }),
      Wt = (DP({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), DP({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      dt = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      it = (DP(dt), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      zt = (DP(it), "ERROR");
    var ut;
    ! function(VV) {
      VV.READY = "READY", VV.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", VV.SPEAKING_START = "SPEAKING_START", VV.SPEAKING_STOP = "SPEAKING_STOP", VV.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", VV.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", VV.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", VV.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", VV.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", VV.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE"
    }(ut || (ut = {}));
    const vt = yP.extend({
        evt: gP(ut),
        nonce: zX().nullable(),
        cmd: IP(MP),
        data: AX({}).passthrough()
      }),
      Dt = yP.extend({
        evt: IP(zt),
        data: AX({
          code: uX(),
          message: zX().optional()
        }).passthrough(),
        cmd: gP(AP),
        nonce: zX().nullable()
      }),
      Bt = vt.extend({
        evt: zX()
      }),
      Qt = xX([vt, Bt, Dt]);
    const ot = {
      [ut.READY]: {
        payload: vt.extend({
          evt: IP(ut.READY),
          data: AX({
            v: uX(),
            config: AX({
              cdn_host: zX().optional(),
              api_endpoint: zX(),
              environment: zX()
            }),
            user: AX({
              id: zX(),
              username: zX(),
              discriminator: zX(),
              avatar: zX().optional()
            }).optional()
          })
        })
      },
      [ut.VOICE_STATE_UPDATE]: {
        payload: vt.extend({
          evt: IP(ut.VOICE_STATE_UPDATE),
          data: Xt
        }),
        subscribeArgs: AX({
          channel_id: zX()
        })
      },
      [ut.SPEAKING_START]: {
        payload: vt.extend({
          evt: IP(ut.SPEAKING_START),
          data: AX({
            lobby_id: zX().optional(),
            channel_id: zX().optional(),
            user_id: zX()
          })
        }),
        subscribeArgs: AX({
          lobby_id: zX().nullable().optional(),
          channel_id: zX().nullable().optional()
        })
      },
      [ut.SPEAKING_STOP]: {
        payload: vt.extend({
          evt: IP(ut.SPEAKING_STOP),
          data: AX({
            lobby_id: zX().optional(),
            channel_id: zX().optional(),
            user_id: zX()
          })
        }),
        subscribeArgs: AX({
          lobby_id: zX().nullable().optional(),
          channel_id: zX().nullable().optional()
        })
      },
      [ut.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: vt.extend({
          evt: IP(ut.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: AX({
            layout_mode: DP(it)
          })
        })
      },
      [ut.ORIENTATION_UPDATE]: {
        payload: vt.extend({
          evt: IP(ut.ORIENTATION_UPDATE),
          data: AX({
            screen_orientation: DP(dt),
            orientation: gP(zP)
          })
        })
      },
      [ut.CURRENT_USER_UPDATE]: {
        payload: vt.extend({
          evt: IP(ut.CURRENT_USER_UPDATE),
          data: xP
        })
      },
      [ut.ENTITLEMENT_CREATE]: {
        payload: vt.extend({
          evt: IP(ut.ENTITLEMENT_CREATE),
          data: AX({
            entitlement: rt
          })
        })
      },
      [ut.THERMAL_STATE_UPDATE]: {
        payload: vt.extend({
          evt: IP(ut.THERMAL_STATE_UPDATE),
          data: AX({
            thermal_state: Wt
          })
        })
      },
      [ut.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: vt.extend({
          evt: IP(ut.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: AX({
            participants: qP.shape.participants
          })
        })
      }
    };
    const ht = AX({}).nullable(),
      qt = AX({
        code: zX()
      }),
      Gt = AX({
        guilds: MX(AX({
          id: zX(),
          name: zX()
        }))
      }),
      Jt = AX({
        id: zX(),
        name: zX(),
        icon_url: zX().optional(),
        members: MX(HP)
      }),
      Nt = AX({
        id: zX(),
        type: DP(ft),
        guild_id: zX().optional().nullable(),
        name: zX().optional().nullable(),
        topic: zX().optional().nullable(),
        bitrate: uX().optional().nullable(),
        user_limit: uX().optional().nullable(),
        position: uX().optional().nullable(),
        voice_states: MX(Xt),
        messages: MX(Ct)
      }),
      Rt = AX({
        channels: MX(It)
      }),
      Mt = (Nt.nullable(), Nt.nullable()),
      At = Nt.nullable(),
      yt = (AX({
        input: Ft,
        output: Ft,
        mode: Ot,
        automatic_gain_control: BX(),
        echo_cancellation: BX(),
        noise_suppression: BX(),
        qos: BX(),
        silence_warning: BX(),
        deaf: BX(),
        mute: BX()
      }), AX({
        evt: zX()
      })),
      xt = AX({
        shortcut: Et
      }),
      Ht = tt,
      mt = AX({
        skus: MX(Kt)
      }),
      Vp = AX({
        entitlements: MX(rt)
      }),
      Xp = MX(rt).nullable(),
      Pp = AX({
        use_interactive_pip: BX()
      }),
      tp = AX({
        locale: zX()
      }),
      pp = AX({
        enabled: BX()
      }),
      fp = AX({
        permissions: DX().or(zX())
      }),
      Ip = AX({
        iosKeyboardResizesView: cP(BX())
      }),
      Sp = yP.extend({
        cmd: gP(AP),
        evt: qX()
      });

    function gp(VV) {
      let {
        cmd: XV,
        data: PV
      } = VV;
      switch (XV) {
        case AP.AUTHORIZE:
          return qt.parse(PV);
        case AP.CAPTURE_SHORTCUT:
          return xt.parse(PV);
        case AP.ENCOURAGE_HW_ACCELERATION:
          return pp.parse(PV);
        case AP.GET_CHANNEL:
          return Nt.parse(PV);
        case AP.GET_CHANNELS:
          return Rt.parse(PV);
        case AP.GET_CHANNEL_PERMISSIONS:
          return fp.parse(PV);
        case AP.GET_GUILD:
          return Jt.parse(PV);
        case AP.GET_GUILDS:
          return Gt.parse(PV);
        case AP.GET_PLATFORM_BEHAVIORS:
          return Ip.parse(PV);
        case AP.GET_CHANNEL:
          return Nt.parse(PV);
        case AP.SELECT_TEXT_CHANNEL:
          return At.parse(PV);
        case AP.SELECT_VOICE_CHANNEL:
          return Mt.parse(PV);
        case AP.SET_ACTIVITY:
          return Ht.parse(PV);
        case AP.GET_SKUS_EMBEDDED:
          return mt.parse(PV);
        case AP.GET_ENTITLEMENTS_EMBEDDED:
          return Vp.parse(PV);
        case AP.SET_CONFIG:
          return Pp.parse(PV);
        case AP.START_PURCHASE:
          return Xp.parse(PV);
        case AP.SUBSCRIBE:
        case AP.UNSUBSCRIBE:
          return yt.parse(PV);
        case AP.USER_SETTINGS_GET_LOCALE:
          return tp.parse(PV);
        case AP.OPEN_EXTERNAL_LINK:
        case AP.SET_ORIENTATION_LOCK_STATE:
        case AP.SET_CERTIFIED_DEVICES:
        case AP.SEND_ANALYTICS_EVENT:
        case AP.OPEN_INVITE_DIALOG:
        case AP.CAPTURE_LOG:
        case AP.GET_SKUS:
        case AP.GET_ENTITLEMENTS:
          return ht.parse(PV);
        case AP.AUTHENTICATE:
        case AP.INITIATE_IMAGE_UPLOAD:
        case AP.OPEN_SHARE_MOMENT_DIALOG:
        case AP.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
          const {
            response: VV
          } = RP[XV];
          return VV.parse(PV);
        default:
          ! function(VV, XV) {
            throw XV
          }(0, new Error(`Unrecognized command ${XV}`))
      }
    }
    AX({
      frame_id: zX(),
      platform: gP(uP).optional().nullable()
    }), AX({
      v: IP(1),
      encoding: IP("json").optional(),
      client_id: zX(),
      frame_id: zX()
    });
    const jp = AX({
        code: uX(),
        message: zX().optional()
      }),
      Zp = AX({
        evt: zX().nullable(),
        nonce: zX().nullable(),
        data: JX().nullable(),
        cmd: zX()
      }).passthrough();

    function cp(VV) {
      const XV = Zp.parse(VV);
      return null != XV.evt ? XV.evt === zt ? Dt.parse(XV) : function(VV) {
        const XV = VV.evt;
        if (!(XV in ut)) throw new Error(`Unrecognized event type ${VV.evt}`);
        return ot[XV].payload.parse(VV)
      }(Qt.parse(XV)) : function(VV) {
        return Object.assign(Object.assign({}, VV), {
          data: gp(VV)
        })
      }(Sp.passthrough().parse(XV))
    }

    function bp(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const pV = yP.extend({
        cmd: IP(XV),
        data: PV
      });
      return async PV => {
        const fV = await VV({
          cmd: XV,
          args: PV,
          transfer: tV(PV)
        });
        return pV.parse(fV).data
      }
    }

    function kp(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const PV = RP[VV].response,
        tV = yP.extend({
          cmd: IP(VV),
          data: PV
        });
      return PV => async pV => {
        const fV = await PV({
          cmd: VV,
          args: pV,
          transfer: XV(pV)
        });
        return tV.parse(fV).data
      }
    }
    const Lp = kp(GP.AUTHENTICATE),
      Tp = VV => bp(VV, AP.AUTHORIZE, qt),
      wp = VV => bp(VV, AP.CAPTURE_LOG, ht),
      np = VV => bp(VV, AP.ENCOURAGE_HW_ACCELERATION, pp),
      ep = VV => bp(VV, AP.GET_ENTITLEMENTS_EMBEDDED, Vp),
      sp = VV => bp(VV, AP.GET_SKUS_EMBEDDED, mt),
      Yp = VV => bp(VV, AP.GET_CHANNEL_PERMISSIONS, fp),
      Up = VV => bp(VV, AP.GET_PLATFORM_BEHAVIORS, Ip),
      Cp = VV => bp(VV, AP.OPEN_EXTERNAL_LINK, ht),
      lp = VV => bp(VV, AP.OPEN_INVITE_DIALOG, ht),
      Ep = kp(GP.OPEN_SHARE_MOMENT_DIALOG);
    tt.sk({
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
    const Op = VV => bp(VV, AP.SET_ACTIVITY, Ht),
      Fp = VV => bp(VV, AP.SET_CONFIG, Pp);
    const Kp = VV => ({
        lock_state: VV.lock_state,
        picture_in_picture_lock_state: VV.picture_in_picture_lock_state
      }),
      rp = VV => function(VV) {
        let {
          sendCommand: XV,
          cmd: PV,
          response: tV,
          fallbackTransform: pV,
          transferTransform: fV = () => {}
        } = VV;
        const IV = yP.extend({
          cmd: IP(PV),
          data: tV
        });
        return async VV => {
          try {
            const tV = await XV({
              cmd: PV,
              args: VV,
              transfer: fV(VV)
            });
            return IV.parse(tV).data
          } catch (tV) {
            if (tV.code === iP.INVALID_PAYLOAD) {
              const tV = pV(VV),
                SV = await XV({
                  cmd: PV,
                  args: tV,
                  transfer: fV(tV)
                });
              return IV.parse(SV).data
            }
            throw tV
          }
        }
      }({
        sendCommand: VV,
        cmd: AP.SET_ORIENTATION_LOCK_STATE,
        response: ht,
        fallbackTransform: Kp
      }),
      Wp = VV => bp(VV, AP.START_PURCHASE, Xp),
      dp = VV => bp(VV, AP.USER_SETTINGS_GET_LOCALE, tp),
      ap = kp(GP.INITIATE_IMAGE_UPLOAD),
      ip = VV => bp(VV, AP.GET_CHANNEL, Nt),
      zp = kp(GP.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS);
    var vp = /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000)$/i;

    function Dp(VV) {
      return "string" === typeof VV && vp.test(VV)
    }
    for (var Bp = [], Qp = 0; Qp < 256; ++Qp) Bp.push((Qp + 256).toString(16).substr(1));

    function op(VV) {
      var XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        PV = (Bp[VV[XV + 0]] + Bp[VV[XV + 1]] + Bp[VV[XV + 2]] + Bp[VV[XV + 3]] + "-" + Bp[VV[XV + 4]] + Bp[VV[XV + 5]] + "-" + Bp[VV[XV + 6]] + Bp[VV[XV + 7]] + "-" + Bp[VV[XV + 8]] + Bp[VV[XV + 9]] + "-" + Bp[VV[XV + 10]] + Bp[VV[XV + 11]] + Bp[VV[XV + 12]] + Bp[VV[XV + 13]] + Bp[VV[XV + 14]] + Bp[VV[XV + 15]]).toLowerCase();
      if (!Dp(PV)) throw TypeError("Stringified UUID is invalid");
      return PV
    }
    var hp;

    function qp(VV, XV, PV) {
      function tV(VV, tV, pV, fV) {
        if ("string" === typeof VV && (VV = function(VV) {
            VV = unescape(encodeURIComponent(VV));
            for (var XV = [], PV = 0; PV < VV.length; ++PV) XV.push(VV.charCodeAt(PV));
            return XV
          }(VV)), "string" === typeof tV && (tV = function(VV) {
            if (!Dp(VV)) throw TypeError("Invalid UUID");
            var XV, PV = new Uint8Array(16);
            return PV[0] = (XV = parseInt(VV.slice(0, 8), 16)) >>> 24, PV[1] = XV >>> 16 & 255, PV[2] = XV >>> 8 & 255, PV[3] = 255 & XV, PV[4] = (XV = parseInt(VV.slice(9, 13), 16)) >>> 8, PV[5] = 255 & XV, PV[6] = (XV = parseInt(VV.slice(14, 18), 16)) >>> 8, PV[7] = 255 & XV, PV[8] = (XV = parseInt(VV.slice(19, 23), 16)) >>> 8, PV[9] = 255 & XV, PV[10] = (XV = parseInt(VV.slice(24, 36), 16)) / 1099511627776 & 255, PV[11] = XV / 4294967296 & 255, PV[12] = XV >>> 24 & 255, PV[13] = XV >>> 16 & 255, PV[14] = XV >>> 8 & 255, PV[15] = 255 & XV, PV
          }(tV)), 16 !== tV.length) throw TypeError("Namespace must be array-like (16 iterable integer values, 0-255)");
        var IV = new Uint8Array(16 + VV.length);
        if (IV.set(tV), IV.set(VV, tV.length), (IV = PV(IV))[6] = 15 & IV[6] | XV, IV[8] = 63 & IV[8] | 128, pV) {
          fV = fV || 0;
          for (var SV = 0; SV < 16; ++SV) pV[fV + SV] = IV[SV];
          return pV
        }
        return op(IV)
      }
      try {
        tV.name = VV
      } catch (pV) {}
      return tV.DNS = "6ba7b810-9dad-11d1-80b4-00c04fd430c8", tV.URL = "6ba7b811-9dad-11d1-80b4-00c04fd430c8", tV
    }

    function Gp(VV) {
      return 14 + (VV + 64 >>> 9 << 4) + 1
    }

    function Jp(VV, XV) {
      var PV = (65535 & VV) + (65535 & XV);
      return (VV >> 16) + (XV >> 16) + (PV >> 16) << 16 | 65535 & PV
    }

    function Np(VV, XV, PV, tV, pV, fV) {
      return Jp((IV = Jp(Jp(XV, VV), Jp(tV, fV))) << (SV = pV) | IV >>> 32 - SV, PV);
      var IV, SV
    }

    function Rp(VV, XV, PV, tV, pV, fV, IV) {
      return Np(XV & PV | ~XV & tV, VV, XV, pV, fV, IV)
    }

    function Mp(VV, XV, PV, tV, pV, fV, IV) {
      return Np(XV & tV | PV & ~tV, VV, XV, pV, fV, IV)
    }

    function Ap(VV, XV, PV, tV, pV, fV, IV) {
      return Np(XV ^ PV ^ tV, VV, XV, pV, fV, IV)
    }

    function yp(VV, XV, PV, tV, pV, fV, IV) {
      return Np(PV ^ (XV | ~tV), VV, XV, pV, fV, IV)
    }
    qp("v3", 48, (function(VV) {
      if ("string" === typeof VV) {
        var XV = unescape(encodeURIComponent(VV));
        VV = new Uint8Array(XV.length);
        for (var PV = 0; PV < XV.length; ++PV) VV[PV] = XV.charCodeAt(PV)
      }
      return function(VV) {
        for (var XV = [], PV = 32 * VV.length, tV = "0123456789abcdef", pV = 0; pV < PV; pV += 8) {
          var fV = VV[pV >> 5] >>> pV % 32 & 255,
            IV = parseInt(tV.charAt(fV >>> 4 & 15) + tV.charAt(15 & fV), 16);
          XV.push(IV)
        }
        return XV
      }(function(VV, XV) {
        VV[XV >> 5] |= 128 << XV % 32, VV[Gp(XV) - 1] = XV;
        for (var PV = 1732584193, tV = -271733879, pV = -1732584194, fV = 271733878, IV = 0; IV < VV.length; IV += 16) {
          var SV = PV,
            gV = tV,
            jV = pV,
            ZV = fV;
          PV = Rp(PV, tV, pV, fV, VV[IV], 7, -680876936), fV = Rp(fV, PV, tV, pV, VV[IV + 1], 12, -389564586), pV = Rp(pV, fV, PV, tV, VV[IV + 2], 17, 606105819), tV = Rp(tV, pV, fV, PV, VV[IV + 3], 22, -1044525330), PV = Rp(PV, tV, pV, fV, VV[IV + 4], 7, -176418897), fV = Rp(fV, PV, tV, pV, VV[IV + 5], 12, 1200080426), pV = Rp(pV, fV, PV, tV, VV[IV + 6], 17, -1473231341), tV = Rp(tV, pV, fV, PV, VV[IV + 7], 22, -45705983), PV = Rp(PV, tV, pV, fV, VV[IV + 8], 7, 1770035416), fV = Rp(fV, PV, tV, pV, VV[IV + 9], 12, -1958414417), pV = Rp(pV, fV, PV, tV, VV[IV + 10], 17, -42063), tV = Rp(tV, pV, fV, PV, VV[IV + 11], 22, -1990404162), PV = Rp(PV, tV, pV, fV, VV[IV + 12], 7, 1804603682), fV = Rp(fV, PV, tV, pV, VV[IV + 13], 12, -40341101), pV = Rp(pV, fV, PV, tV, VV[IV + 14], 17, -1502002290), PV = Mp(PV, tV = Rp(tV, pV, fV, PV, VV[IV + 15], 22, 1236535329), pV, fV, VV[IV + 1], 5, -165796510), fV = Mp(fV, PV, tV, pV, VV[IV + 6], 9, -1069501632), pV = Mp(pV, fV, PV, tV, VV[IV + 11], 14, 643717713), tV = Mp(tV, pV, fV, PV, VV[IV], 20, -373897302), PV = Mp(PV, tV, pV, fV, VV[IV + 5], 5, -701558691), fV = Mp(fV, PV, tV, pV, VV[IV + 10], 9, 38016083), pV = Mp(pV, fV, PV, tV, VV[IV + 15], 14, -660478335), tV = Mp(tV, pV, fV, PV, VV[IV + 4], 20, -405537848), PV = Mp(PV, tV, pV, fV, VV[IV + 9], 5, 568446438), fV = Mp(fV, PV, tV, pV, VV[IV + 14], 9, -1019803690), pV = Mp(pV, fV, PV, tV, VV[IV + 3], 14, -187363961), tV = Mp(tV, pV, fV, PV, VV[IV + 8], 20, 1163531501), PV = Mp(PV, tV, pV, fV, VV[IV + 13], 5, -1444681467), fV = Mp(fV, PV, tV, pV, VV[IV + 2], 9, -51403784), pV = Mp(pV, fV, PV, tV, VV[IV + 7], 14, 1735328473), PV = Ap(PV, tV = Mp(tV, pV, fV, PV, VV[IV + 12], 20, -1926607734), pV, fV, VV[IV + 5], 4, -378558), fV = Ap(fV, PV, tV, pV, VV[IV + 8], 11, -2022574463), pV = Ap(pV, fV, PV, tV, VV[IV + 11], 16, 1839030562), tV = Ap(tV, pV, fV, PV, VV[IV + 14], 23, -35309556), PV = Ap(PV, tV, pV, fV, VV[IV + 1], 4, -1530992060), fV = Ap(fV, PV, tV, pV, VV[IV + 4], 11, 1272893353), pV = Ap(pV, fV, PV, tV, VV[IV + 7], 16, -155497632), tV = Ap(tV, pV, fV, PV, VV[IV + 10], 23, -1094730640), PV = Ap(PV, tV, pV, fV, VV[IV + 13], 4, 681279174), fV = Ap(fV, PV, tV, pV, VV[IV], 11, -358537222), pV = Ap(pV, fV, PV, tV, VV[IV + 3], 16, -722521979), tV = Ap(tV, pV, fV, PV, VV[IV + 6], 23, 76029189), PV = Ap(PV, tV, pV, fV, VV[IV + 9], 4, -640364487), fV = Ap(fV, PV, tV, pV, VV[IV + 12], 11, -421815835), pV = Ap(pV, fV, PV, tV, VV[IV + 15], 16, 530742520), PV = yp(PV, tV = Ap(tV, pV, fV, PV, VV[IV + 2], 23, -995338651), pV, fV, VV[IV], 6, -198630844), fV = yp(fV, PV, tV, pV, VV[IV + 7], 10, 1126891415), pV = yp(pV, fV, PV, tV, VV[IV + 14], 15, -1416354905), tV = yp(tV, pV, fV, PV, VV[IV + 5], 21, -57434055), PV = yp(PV, tV, pV, fV, VV[IV + 12], 6, 1700485571), fV = yp(fV, PV, tV, pV, VV[IV + 3], 10, -1894986606), pV = yp(pV, fV, PV, tV, VV[IV + 10], 15, -1051523), tV = yp(tV, pV, fV, PV, VV[IV + 1], 21, -2054922799), PV = yp(PV, tV, pV, fV, VV[IV + 8], 6, 1873313359), fV = yp(fV, PV, tV, pV, VV[IV + 15], 10, -30611744), pV = yp(pV, fV, PV, tV, VV[IV + 6], 15, -1560198380), tV = yp(tV, pV, fV, PV, VV[IV + 13], 21, 1309151649), PV = yp(PV, tV, pV, fV, VV[IV + 4], 6, -145523070), fV = yp(fV, PV, tV, pV, VV[IV + 11], 10, -1120210379), pV = yp(pV, fV, PV, tV, VV[IV + 2], 15, 718787259), tV = yp(tV, pV, fV, PV, VV[IV + 9], 21, -343485551), PV = Jp(PV, SV), tV = Jp(tV, gV), pV = Jp(pV, jV), fV = Jp(fV, ZV)
        }
        return [PV, tV, pV, fV]
      }(function(VV) {
        if (0 === VV.length) return [];
        for (var XV = 8 * VV.length, PV = new Uint32Array(Gp(XV)), tV = 0; tV < XV; tV += 8) PV[tV >> 5] |= (255 & VV[tV / 8]) << tV % 32;
        return PV
      }(VV), 8 * VV.length))
    }));
    var xp = new Uint8Array(16);

    function Hp() {
      if (!hp && !(hp = "undefined" !== typeof crypto && crypto.getRandomValues && crypto.getRandomValues.bind(crypto) || "undefined" !== typeof msCrypto && "function" === typeof msCrypto.getRandomValues && msCrypto.getRandomValues.bind(msCrypto))) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
      return hp(xp)
    }

    function mp(VV, XV, PV) {
      var tV = (VV = VV || {}).random || (VV.rng || Hp)();
      if (tV[6] = 15 & tV[6] | 64, tV[8] = 63 & tV[8] | 128, XV) {
        PV = PV || 0;
        for (var pV = 0; pV < 16; ++pV) XV[PV + pV] = tV[pV];
        return XV
      }
      return op(tV)
    }

    function Vf(VV, XV, PV, tV) {
      switch (VV) {
        case 0:
          return XV & PV ^ ~XV & tV;
        case 1:
        case 3:
          return XV ^ PV ^ tV;
        case 2:
          return XV & PV ^ XV & tV ^ PV & tV
      }
    }

    function Xf(VV, XV) {
      return VV << XV | VV >>> 32 - XV
    }
    qp("v5", 80, (function(VV) {
      var XV = [1518500249, 1859775393, 2400959708, 3395469782],
        PV = [1732584193, 4023233417, 2562383102, 271733878, 3285377520];
      if ("string" === typeof VV) {
        var tV = unescape(encodeURIComponent(VV));
        VV = [];
        for (var pV = 0; pV < tV.length; ++pV) VV.push(tV.charCodeAt(pV))
      } else Array.isArray(VV) || (VV = Array.prototype.slice.call(VV));
      VV.push(128);
      for (var fV = VV.length / 4 + 2, IV = Math.ceil(fV / 16), SV = new Array(IV), gV = 0; gV < IV; ++gV) {
        for (var jV = new Uint32Array(16), ZV = 0; ZV < 16; ++ZV) jV[ZV] = VV[64 * gV + 4 * ZV] << 24 | VV[64 * gV + 4 * ZV + 1] << 16 | VV[64 * gV + 4 * ZV + 2] << 8 | VV[64 * gV + 4 * ZV + 3];
        SV[gV] = jV
      }
      SV[IV - 1][14] = 8 * (VV.length - 1) / Math.pow(2, 32), SV[IV - 1][14] = Math.floor(SV[IV - 1][14]), SV[IV - 1][15] = 8 * (VV.length - 1) & 4294967295;
      for (var cV = 0; cV < IV; ++cV) {
        for (var bV = new Uint32Array(80), kV = 0; kV < 16; ++kV) bV[kV] = SV[cV][kV];
        for (var LV = 16; LV < 80; ++LV) bV[LV] = Xf(bV[LV - 3] ^ bV[LV - 8] ^ bV[LV - 14] ^ bV[LV - 16], 1);
        for (var TV = PV[0], wV = PV[1], nV = PV[2], eV = PV[3], sV = PV[4], YV = 0; YV < 80; ++YV) {
          var UV = Math.floor(YV / 20),
            CV = Xf(TV, 5) + Vf(UV, wV, nV, eV) + sV + XV[UV] + bV[YV] >>> 0;
          sV = eV, eV = nV, nV = Xf(wV, 30) >>> 0, wV = TV, TV = CV
        }
        PV[0] = PV[0] + TV >>> 0, PV[1] = PV[1] + wV >>> 0, PV[2] = PV[2] + nV >>> 0, PV[3] = PV[3] + eV >>> 0, PV[4] = PV[4] + sV >>> 0
      }
      return [PV[0] >> 24 & 255, PV[0] >> 16 & 255, PV[0] >> 8 & 255, 255 & PV[0], PV[1] >> 24 & 255, PV[1] >> 16 & 255, PV[1] >> 8 & 255, 255 & PV[1], PV[2] >> 24 & 255, PV[2] >> 16 & 255, PV[2] >> 8 & 255, 255 & PV[2], PV[3] >> 24 & 255, PV[3] >> 16 & 255, PV[3] >> 8 & 255, 255 & PV[3], PV[4] >> 24 & 255, PV[4] >> 16 & 255, PV[4] >> 8 & 255, 255 & PV[4]]
    }));
    class Pf extends Error {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(XV), this.code = VV, this.message = XV, this.name = "Discord SDK Error"
      }
    }
    const tf = ["log", "warn", "debug", "info", "error"];
    var pf;
    ! function(VV) {
      VV[VV.HANDSHAKE = 0] = "HANDSHAKE", VV[VV.FRAME = 1] = "FRAME", VV[VV.CLOSE = 2] = "CLOSE", VV[VV.HELLO = 3] = "HELLO"
    }(pf || (pf = {}));
    const ff = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class If {
      getTransfer(VV) {
        var XV;
        switch (VV.cmd) {
          case AP.SUBSCRIBE:
          case AP.UNSUBSCRIBE:
            return;
          default:
            return null !== (XV = VV.transfer) && void 0 !== XV ? XV : void 0
        }
      }
      constructor(VV, XV) {
        var PV;
        if (this.eventBus = new jV, this.source = null, this.sourceOrigin = "", this.pendingCommands = new Map, this.sendCommand = VV => {
            var XV;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const PV = mp();
            null === (XV = this.source) || void 0 === XV || XV.postMessage([pf.FRAME, Object.assign(Object.assign({}, VV), {
              nonce: PV
            })], this.sourceOrigin, this.getTransfer(VV));
            return new Promise(((VV, XV) => {
              this.pendingCommands.set(PV, {
                resolve: VV,
                reject: XV
              })
            }))
          }, this.commands = (PV = this.sendCommand, {
            authenticate: Lp(PV),
            authorize: Tp(PV),
            captureLog: wp(PV),
            encourageHardwareAcceleration: np(PV),
            getChannel: ip(PV),
            getChannelPermissions: Yp(PV),
            getEntitlements: ep(PV),
            getPlatformBehaviors: Up(PV),
            getSkus: sp(PV),
            openExternalLink: Cp(PV),
            openInviteDialog: lp(PV),
            openShareMomentDialog: Ep(PV),
            setActivity: Op(PV),
            setConfig: Fp(PV),
            setOrientationLockState: rp(PV),
            startPurchase: Wp(PV),
            userSettingsGetLocale: dp(PV),
            initiateImageUpload: ap(PV),
            getInstanceConnectedParticipants: zp(PV)
          }), this.handleMessage = VV => {
            if (!ff.has(VV.origin)) return;
            const XV = VV.data;
            if (!Array.isArray(XV)) return;
            const [PV, tV] = XV;
            switch (PV) {
              case pf.HELLO:
                return;
              case pf.CLOSE:
                return this.handleClose(tV);
              case pf.HANDSHAKE:
                return this.handleHandshake();
              case pf.FRAME:
                return this.handleFrame(tV);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = VV, this.configuration = null !== XV && void 0 !== XV ? XV : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.platform = uP.DESKTOP, this.guildId = null, void(this.channelId = null);
        const tV = new URLSearchParams(this._getSearch()),
          pV = tV.get("frame_id");
        if (!pV) throw new Error("frame_id query param is not defined");
        this.frameId = pV;
        const fV = tV.get("instance_id");
        if (!fV) throw new Error("instance_id query param is not defined");
        this.instanceId = fV;
        const IV = tV.get("platform");
        if (!IV) throw new Error("platform query param is not defined");
        if (IV !== uP.DESKTOP && IV !== uP.MOBILE) throw new Error(`Invalid query param "platform" of "${IV}". Valid values are "${uP.DESKTOP}" or "${uP.MOBILE}"`);
        this.platform = IV, this.guildId = tV.get("guild_id"), this.channelId = tV.get("channel_id"), [this.source, this.sourceOrigin] = function() {
          var VV;
          return [null !== (VV = window.parent.opener) && void 0 !== VV ? VV : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(VV, XV) {
        var PV;
        window.removeEventListener("message", this.handleMessage);
        const tV = mp();
        null === (PV = this.source) || void 0 === PV || PV.postMessage([pf.CLOSE, {
          code: VV,
          message: XV,
          nonce: tV
        }], this.sourceOrigin)
      }
      async subscribe(VV, XV) {
        for (var PV = arguments.length, tV = new Array(PV > 2 ? PV - 2 : 0), pV = 2; pV < PV; pV++) tV[pV - 2] = arguments[pV];
        const [fV] = tV, IV = this.eventBus.listenerCount(VV), SV = this.eventBus.on(VV, XV);
        return Object.values(ut).includes(VV) && VV !== ut.READY && 0 === IV && await this.sendCommand({
          cmd: AP.SUBSCRIBE,
          args: fV,
          evt: VV
        }), SV
      }
      async unsubscribe(VV, XV) {
        for (var PV = arguments.length, tV = new Array(PV > 2 ? PV - 2 : 0), pV = 2; pV < PV; pV++) tV[pV - 2] = arguments[pV];
        const [fV] = tV;
        return VV !== ut.READY && 1 === this.eventBus.listenerCount(VV) && await this.sendCommand({
          cmd: AP.UNSUBSCRIBE,
          evt: VV,
          args: fV
        }), this.eventBus.off(VV, XV)
      }
      async ready() {
        this.isReady || await new Promise((VV => {
          this.eventBus.once(ut.READY, VV)
        }))
      }
      handshake() {
        var VV;
        null === (VV = this.source) || void 0 === VV || VV.postMessage([pf.HANDSHAKE, {
          v: 1,
          encoding: "json",
          client_id: this.clientId,
          frame_id: this.frameId
        }], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(ut.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const VV = (VV, XV) => {
          this.commands.captureLog({
            level: VV,
            message: XV
          })
        };
        tf.forEach((XV => {
          ! function(VV, XV, PV) {
            const tV = VV[XV],
              pV = VV;
            tV && (VV[XV] = function() {
              const VV = [].slice.call(arguments),
                fV = "" + VV.join(" ");
              PV(XV, fV), tV.apply(pV, VV)
            })
          }(console, XV, VV)
        }))
      }
      handleClose(VV) {
        jp.parse(VV)
      }
      handleHandshake() {}
      handleFrame(VV) {
        var XV, PV;
        let tV;
        try {
          tV = cp(VV)
        } catch (pV) {
          return console.error("Failed to parse", VV), void console.error(pV)
        }
        if ("DISPATCH" === tV.cmd) this.eventBus.emit(tV.evt, tV.data);
        else {
          if (tV.evt === zt) {
            if (null != tV.nonce) return null === (XV = this.pendingCommands.get(tV.nonce)) || void 0 === XV || XV.reject(tV.data), void this.pendingCommands.delete(tV.nonce);
            this.eventBus.emit("error", new Pf(tV.data.code, tV.data.message))
          }
          if (null == tV.nonce) return void console.error("Missing nonce", VV);
          null === (PV = this.pendingCommands.get(tV.nonce)) || void 0 === PV || PV.resolve(tV), this.pendingCommands.delete(tV.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var Sf, gf = 1e9,
      jf = !0,
      Zf = "[DecimalError] ",
      bf = Zf + "Invalid argument: ",
      kf = Zf + "Exponent out of range: ",
      Lf = Math.floor,
      Tf = Math.pow,
      wf = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      nf = 1e7,
      ef = 9007199254740991,
      sf = Lf(1286742750677284.5),
      Yf = {};

    function Uf(VV, XV) {
      var PV, tV, pV, fV, IV, SV, gV, jV, ZV = VV.constructor,
        cV = ZV.precision;
      if (!VV.s || !XV.s) return XV.s || (XV = new ZV(VV)), jf ? af(XV, cV) : XV;
      if (gV = VV.d, jV = XV.d, IV = VV.e, pV = XV.e, gV = gV.slice(), fV = IV - pV) {
        for (fV < 0 ? (tV = gV, fV = -fV, SV = jV.length) : (tV = jV, pV = IV, SV = gV.length), fV > (SV = (IV = Math.ceil(cV / 7)) > SV ? IV + 1 : SV + 1) && (fV = SV, tV.length = 1), tV.reverse(); fV--;) tV.push(0);
        tV.reverse()
      }
      for ((SV = gV.length) - (fV = jV.length) < 0 && (fV = SV, tV = jV, jV = gV, gV = tV), PV = 0; fV;) PV = (gV[--fV] = gV[fV] + jV[fV] + PV) / nf | 0, gV[fV] %= nf;
      for (PV && (gV.unshift(PV), ++pV), SV = gV.length; 0 == gV[--SV];) gV.pop();
      return XV.d = gV, XV.e = pV, jf ? af(XV, cV) : XV
    }

    function Cf(VV, XV, PV) {
      if (VV !== ~~VV || VV < XV || VV > PV) throw Error(bf + VV)
    }

    function lf(VV) {
      var XV, PV, tV, pV = VV.length - 1,
        fV = "",
        IV = VV[0];
      if (pV > 0) {
        for (fV += IV, XV = 1; XV < pV; XV++)(PV = 7 - (tV = VV[XV] + "").length) && (fV += rf(PV)), fV += tV;
        (PV = 7 - (tV = (IV = VV[XV]) + "").length) && (fV += rf(PV))
      } else if (0 === IV) return "0";
      for (; IV % 10 === 0;) IV /= 10;
      return fV + IV
    }
    Yf.absoluteValue = Yf.abs = function() {
      var VV = new this.constructor(this);
      return VV.s && (VV.s = 1), VV
    }, Yf.comparedTo = Yf.cmp = function(VV) {
      var XV, PV, tV, pV, fV = this;
      if (VV = new fV.constructor(VV), fV.s !== VV.s) return fV.s || -VV.s;
      if (fV.e !== VV.e) return fV.e > VV.e ^ fV.s < 0 ? 1 : -1;
      for (XV = 0, PV = (tV = fV.d.length) < (pV = VV.d.length) ? tV : pV; XV < PV; ++XV)
        if (fV.d[XV] !== VV.d[XV]) return fV.d[XV] > VV.d[XV] ^ fV.s < 0 ? 1 : -1;
      return tV === pV ? 0 : tV > pV ^ fV.s < 0 ? 1 : -1
    }, Yf.decimalPlaces = Yf.dp = function() {
      var VV = this,
        XV = VV.d.length - 1,
        PV = 7 * (XV - VV.e);
      if (XV = VV.d[XV])
        for (; XV % 10 == 0; XV /= 10) PV--;
      return PV < 0 ? 0 : PV
    }, Yf.dividedBy = Yf.div = function(VV) {
      return Ef(this, new this.constructor(VV))
    }, Yf.dividedToIntegerBy = Yf.idiv = function(VV) {
      var XV = this.constructor;
      return af(Ef(this, new XV(VV), 0, 1), XV.precision)
    }, Yf.equals = Yf.eq = function(VV) {
      return !this.cmp(VV)
    }, Yf.exponent = function() {
      return Ff(this)
    }, Yf.greaterThan = Yf.gt = function(VV) {
      return this.cmp(VV) > 0
    }, Yf.greaterThanOrEqualTo = Yf.gte = function(VV) {
      return this.cmp(VV) >= 0
    }, Yf.isInteger = Yf.isint = function() {
      return this.e > this.d.length - 2
    }, Yf.isNegative = Yf.isneg = function() {
      return this.s < 0
    }, Yf.isPositive = Yf.ispos = function() {
      return this.s > 0
    }, Yf.isZero = function() {
      return 0 === this.s
    }, Yf.lessThan = Yf.lt = function(VV) {
      return this.cmp(VV) < 0
    }, Yf.lessThanOrEqualTo = Yf.lte = function(VV) {
      return this.cmp(VV) < 1
    }, Yf.logarithm = Yf.log = function(VV) {
      var XV, PV = this,
        tV = PV.constructor,
        pV = tV.precision,
        fV = pV + 5;
      if (void 0 === VV) VV = new tV(10);
      else if ((VV = new tV(VV)).s < 1 || VV.eq(Sf)) throw Error(Zf + "NaN");
      if (PV.s < 1) throw Error(Zf + (PV.s ? "NaN" : "-Infinity"));
      return PV.eq(Sf) ? new tV(0) : (jf = !1, XV = Ef(Wf(PV, fV), Wf(VV, fV), fV), jf = !0, af(XV, pV))
    }, Yf.minus = Yf.sub = function(VV) {
      var XV = this;
      return VV = new XV.constructor(VV), XV.s == VV.s ? zf(XV, VV) : Uf(XV, (VV.s = -VV.s, VV))
    }, Yf.modulo = Yf.mod = function(VV) {
      var XV, PV = this,
        tV = PV.constructor,
        pV = tV.precision;
      if (!(VV = new tV(VV)).s) throw Error(Zf + "NaN");
      return PV.s ? (jf = !1, XV = Ef(PV, VV, 0, 1).times(VV), jf = !0, PV.minus(XV)) : af(new tV(PV), pV)
    }, Yf.naturalExponential = Yf.exp = function() {
      return Of(this)
    }, Yf.naturalLogarithm = Yf.ln = function() {
      return Wf(this)
    }, Yf.negated = Yf.neg = function() {
      var VV = new this.constructor(this);
      return VV.s = -VV.s || 0, VV
    }, Yf.plus = Yf.add = function(VV) {
      var XV = this;
      return VV = new XV.constructor(VV), XV.s == VV.s ? Uf(XV, VV) : zf(XV, (VV.s = -VV.s, VV))
    }, Yf.precision = Yf.sd = function(VV) {
      var XV, PV, tV, pV = this;
      if (void 0 !== VV && VV !== !!VV && 1 !== VV && 0 !== VV) throw Error(bf + VV);
      if (XV = Ff(pV) + 1, PV = 7 * (tV = pV.d.length - 1) + 1, tV = pV.d[tV]) {
        for (; tV % 10 == 0; tV /= 10) PV--;
        for (tV = pV.d[0]; tV >= 10; tV /= 10) PV++
      }
      return VV && XV > PV ? XV : PV
    }, Yf.squareRoot = Yf.sqrt = function() {
      var VV, XV, PV, tV, pV, fV, IV, SV = this,
        gV = SV.constructor;
      if (SV.s < 1) {
        if (!SV.s) return new gV(0);
        throw Error(Zf + "NaN")
      }
      for (VV = Ff(SV), jf = !1, 0 == (pV = Math.sqrt(+SV)) || pV == 1 / 0 ? (((XV = lf(SV.d)).length + VV) % 2 == 0 && (XV += "0"), pV = Math.sqrt(XV), VV = Lf((VV + 1) / 2) - (VV < 0 || VV % 2), tV = new gV(XV = pV == 1 / 0 ? "1e" + VV : (XV = pV.toExponential()).slice(0, XV.indexOf("e") + 1) + VV)) : tV = new gV(pV.toString()), pV = IV = (PV = gV.precision) + 3;;)
        if (tV = (fV = tV).plus(Ef(SV, fV, IV + 2)).times(.5), lf(fV.d).slice(0, IV) === (XV = lf(tV.d)).slice(0, IV)) {
          if (XV = XV.slice(IV - 3, IV + 1), pV == IV && "4999" == XV) {
            if (af(fV, PV + 1, 0), fV.times(fV).eq(SV)) {
              tV = fV;
              break
            }
          } else if ("9999" != XV) break;
          IV += 4
        } return jf = !0, af(tV, PV)
    }, Yf.times = Yf.mul = function(VV) {
      var XV, PV, tV, pV, fV, IV, SV, gV, jV, ZV = this,
        cV = ZV.constructor,
        bV = ZV.d,
        kV = (VV = new cV(VV)).d;
      if (!ZV.s || !VV.s) return new cV(0);
      for (VV.s *= ZV.s, PV = ZV.e + VV.e, (gV = bV.length) < (jV = kV.length) && (fV = bV, bV = kV, kV = fV, IV = gV, gV = jV, jV = IV), fV = [], tV = IV = gV + jV; tV--;) fV.push(0);
      for (tV = jV; --tV >= 0;) {
        for (XV = 0, pV = gV + tV; pV > tV;) SV = fV[pV] + kV[tV] * bV[pV - tV - 1] + XV, fV[pV--] = SV % nf | 0, XV = SV / nf | 0;
        fV[pV] = (fV[pV] + XV) % nf | 0
      }
      for (; !fV[--IV];) fV.pop();
      return XV ? ++PV : fV.shift(), VV.d = fV, VV.e = PV, jf ? af(VV, cV.precision) : VV
    }, Yf.toDecimalPlaces = Yf.todp = function(VV, XV) {
      var PV = this,
        tV = PV.constructor;
      return PV = new tV(PV), void 0 === VV ? PV : (Cf(VV, 0, gf), void 0 === XV ? XV = tV.rounding : Cf(XV, 0, 8), af(PV, VV + Ff(PV) + 1, XV))
    }, Yf.toExponential = function(VV, XV) {
      var PV, tV = this,
        pV = tV.constructor;
      return void 0 === VV ? PV = uf(tV, !0) : (Cf(VV, 0, gf), void 0 === XV ? XV = pV.rounding : Cf(XV, 0, 8), PV = uf(tV = af(new pV(tV), VV + 1, XV), !0, VV + 1)), PV
    }, Yf.toFixed = function(VV, XV) {
      var PV, tV, pV = this,
        fV = pV.constructor;
      return void 0 === VV ? uf(pV) : (Cf(VV, 0, gf), void 0 === XV ? XV = fV.rounding : Cf(XV, 0, 8), PV = uf((tV = af(new fV(pV), VV + Ff(pV) + 1, XV)).abs(), !1, VV + Ff(tV) + 1), pV.isneg() && !pV.isZero() ? "-" + PV : PV)
    }, Yf.toInteger = Yf.toint = function() {
      var VV = this,
        XV = VV.constructor;
      return af(new XV(VV), Ff(VV) + 1, XV.rounding)
    }, Yf.toNumber = function() {
      return +this
    }, Yf.toPower = Yf.pow = function(VV) {
      var XV, PV, tV, pV, fV, IV, SV = this,
        gV = SV.constructor,
        jV = +(VV = new gV(VV));
      if (!VV.s) return new gV(Sf);
      if (!(SV = new gV(SV)).s) {
        if (VV.s < 1) throw Error(Zf + "Infinity");
        return SV
      }
      if (SV.eq(Sf)) return SV;
      if (tV = gV.precision, VV.eq(Sf)) return af(SV, tV);
      if (IV = (XV = VV.e) >= (PV = VV.d.length - 1), fV = SV.s, IV) {
        if ((PV = jV < 0 ? -jV : jV) <= ef) {
          for (pV = new gV(Sf), XV = Math.ceil(tV / 7 + 4), jf = !1; PV % 2 && vf((pV = pV.times(SV)).d, XV), 0 !== (PV = Lf(PV / 2));) vf((SV = SV.times(SV)).d, XV);
          return jf = !0, VV.s < 0 ? new gV(Sf).div(pV) : af(pV, tV)
        }
      } else if (fV < 0) throw Error(Zf + "NaN");
      return fV = fV < 0 && 1 & VV.d[Math.max(XV, PV)] ? -1 : 1, SV.s = 1, jf = !1, pV = VV.times(Wf(SV, tV + 12)), jf = !0, (pV = Of(pV)).s = fV, pV
    }, Yf.toPrecision = function(VV, XV) {
      var PV, tV, pV = this,
        fV = pV.constructor;
      return void 0 === VV ? tV = uf(pV, (PV = Ff(pV)) <= fV.toExpNeg || PV >= fV.toExpPos) : (Cf(VV, 1, gf), void 0 === XV ? XV = fV.rounding : Cf(XV, 0, 8), tV = uf(pV = af(new fV(pV), VV, XV), VV <= (PV = Ff(pV)) || PV <= fV.toExpNeg, VV)), tV
    }, Yf.toSignificantDigits = Yf.tosd = function(VV, XV) {
      var PV = this.constructor;
      return void 0 === VV ? (VV = PV.precision, XV = PV.rounding) : (Cf(VV, 1, gf), void 0 === XV ? XV = PV.rounding : Cf(XV, 0, 8)), af(new PV(this), VV, XV)
    }, Yf.toString = Yf.valueOf = Yf.val = Yf.toJSON = Yf[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var VV = this,
        XV = Ff(VV),
        PV = VV.constructor;
      return uf(VV, XV <= PV.toExpNeg || XV >= PV.toExpPos)
    };
    var Ef = function() {
      function VV(VV, XV) {
        var PV, tV = 0,
          pV = VV.length;
        for (VV = VV.slice(); pV--;) PV = VV[pV] * XV + tV, VV[pV] = PV % nf | 0, tV = PV / nf | 0;
        return tV && VV.unshift(tV), VV
      }

      function XV(VV, XV, PV, tV) {
        var pV, fV;
        if (PV != tV) fV = PV > tV ? 1 : -1;
        else
          for (pV = fV = 0; pV < PV; pV++)
            if (VV[pV] != XV[pV]) {
              fV = VV[pV] > XV[pV] ? 1 : -1;
              break
            } return fV
      }

      function PV(VV, XV, PV) {
        for (var tV = 0; PV--;) VV[PV] -= tV, tV = VV[PV] < XV[PV] ? 1 : 0, VV[PV] = tV * nf + VV[PV] - XV[PV];
        for (; !VV[0] && VV.length > 1;) VV.shift()
      }
      return function(tV, pV, fV, IV) {
        var SV, gV, jV, ZV, cV, bV, kV, LV, TV, wV, nV, eV, sV, YV, UV, CV, lV, EV, OV = tV.constructor,
          FV = tV.s == pV.s ? 1 : -1,
          KV = tV.d,
          rV = pV.d;
        if (!tV.s) return new OV(tV);
        if (!pV.s) throw Error(Zf + "Division by zero");
        for (gV = tV.e - pV.e, lV = rV.length, UV = KV.length, LV = (kV = new OV(FV)).d = [], jV = 0; rV[jV] == (KV[jV] || 0);) ++jV;
        if (rV[jV] > (KV[jV] || 0) && --gV, (eV = null == fV ? fV = OV.precision : IV ? fV + (Ff(tV) - Ff(pV)) + 1 : fV) < 0) return new OV(0);
        if (eV = eV / 7 + 2 | 0, jV = 0, 1 == lV)
          for (ZV = 0, rV = rV[0], eV++;
            (jV < UV || ZV) && eV--; jV++) sV = ZV * nf + (KV[jV] || 0), LV[jV] = sV / rV | 0, ZV = sV % rV | 0;
        else {
          for ((ZV = nf / (rV[0] + 1) | 0) > 1 && (rV = VV(rV, ZV), KV = VV(KV, ZV), lV = rV.length, UV = KV.length), YV = lV, wV = (TV = KV.slice(0, lV)).length; wV < lV;) TV[wV++] = 0;
          (EV = rV.slice()).unshift(0), CV = rV[0], rV[1] >= nf / 2 && ++CV;
          do {
            ZV = 0, (SV = XV(rV, TV, lV, wV)) < 0 ? (nV = TV[0], lV != wV && (nV = nV * nf + (TV[1] || 0)), (ZV = nV / CV | 0) > 1 ? (ZV >= nf && (ZV = nf - 1), 1 == (SV = XV(cV = VV(rV, ZV), TV, bV = cV.length, wV = TV.length)) && (ZV--, PV(cV, lV < bV ? EV : rV, bV))) : (0 == ZV && (SV = ZV = 1), cV = rV.slice()), (bV = cV.length) < wV && cV.unshift(0), PV(TV, cV, wV), -1 == SV && (SV = XV(rV, TV, lV, wV = TV.length)) < 1 && (ZV++, PV(TV, lV < wV ? EV : rV, wV)), wV = TV.length) : 0 === SV && (ZV++, TV = [0]), LV[jV++] = ZV, SV && TV[0] ? TV[wV++] = KV[YV] || 0 : (TV = [KV[YV]], wV = 1)
          } while ((YV++ < UV || void 0 !== TV[0]) && eV--)
        }
        return LV[0] || LV.shift(), kV.e = gV, af(kV, IV ? fV + Ff(kV) + 1 : fV)
      }
    }();

    function Of(VV, XV) {
      var PV, tV, pV, fV, IV, SV = 0,
        gV = 0,
        jV = VV.constructor,
        ZV = jV.precision;
      if (Ff(VV) > 16) throw Error(kf + Ff(VV));
      if (!VV.s) return new jV(Sf);
      for (null == XV ? (jf = !1, IV = ZV) : IV = XV, fV = new jV(.03125); VV.abs().gte(.1);) VV = VV.times(fV), gV += 5;
      for (IV += Math.log(Tf(2, gV)) / Math.LN10 * 2 + 5 | 0, PV = tV = pV = new jV(Sf), jV.precision = IV;;) {
        if (tV = af(tV.times(VV), IV), PV = PV.times(++SV), lf((fV = pV.plus(Ef(tV, PV, IV))).d).slice(0, IV) === lf(pV.d).slice(0, IV)) {
          for (; gV--;) pV = af(pV.times(pV), IV);
          return jV.precision = ZV, null == XV ? (jf = !0, af(pV, ZV)) : pV
        }
        pV = fV
      }
    }

    function Ff(VV) {
      for (var XV = 7 * VV.e, PV = VV.d[0]; PV >= 10; PV /= 10) XV++;
      return XV
    }

    function Kf(VV, XV, PV) {
      if (XV > VV.LN10.sd()) throw jf = !0, PV && (VV.precision = PV), Error(Zf + "LN10 precision limit exceeded");
      return af(new VV(VV.LN10), XV)
    }

    function rf(VV) {
      for (var XV = ""; VV--;) XV += "0";
      return XV
    }

    function Wf(VV, XV) {
      var PV, tV, pV, fV, IV, SV, gV, jV, ZV, cV = 1,
        bV = VV,
        kV = bV.d,
        LV = bV.constructor,
        TV = LV.precision;
      if (bV.s < 1) throw Error(Zf + (bV.s ? "NaN" : "-Infinity"));
      if (bV.eq(Sf)) return new LV(0);
      if (null == XV ? (jf = !1, jV = TV) : jV = XV, bV.eq(10)) return null == XV && (jf = !0), Kf(LV, jV);
      if (jV += 10, LV.precision = jV, tV = (PV = lf(kV)).charAt(0), fV = Ff(bV), !(Math.abs(fV) < 15e14)) return gV = Kf(LV, jV + 2, TV).times(fV + ""), bV = Wf(new LV(tV + "." + PV.slice(1)), jV - 10).plus(gV), LV.precision = TV, null == XV ? (jf = !0, af(bV, TV)) : bV;
      for (; tV < 7 && 1 != tV || 1 == tV && PV.charAt(1) > 3;) tV = (PV = lf((bV = bV.times(VV)).d)).charAt(0), cV++;
      for (fV = Ff(bV), tV > 1 ? (bV = new LV("0." + PV), fV++) : bV = new LV(tV + "." + PV.slice(1)), SV = IV = bV = Ef(bV.minus(Sf), bV.plus(Sf), jV), ZV = af(bV.times(bV), jV), pV = 3;;) {
        if (IV = af(IV.times(ZV), jV), lf((gV = SV.plus(Ef(IV, new LV(pV), jV))).d).slice(0, jV) === lf(SV.d).slice(0, jV)) return SV = SV.times(2), 0 !== fV && (SV = SV.plus(Kf(LV, jV + 2, TV).times(fV + ""))), SV = Ef(SV, new LV(cV), jV), LV.precision = TV, null == XV ? (jf = !0, af(SV, TV)) : SV;
        SV = gV, pV += 2
      }
    }

    function df(VV, XV) {
      var PV, tV, pV;
      for ((PV = XV.indexOf(".")) > -1 && (XV = XV.replace(".", "")), (tV = XV.search(/e/i)) > 0 ? (PV < 0 && (PV = tV), PV += +XV.slice(tV + 1), XV = XV.substring(0, tV)) : PV < 0 && (PV = XV.length), tV = 0; 48 === XV.charCodeAt(tV);) ++tV;
      for (pV = XV.length; 48 === XV.charCodeAt(pV - 1);) --pV;
      if (XV = XV.slice(tV, pV)) {
        if (pV -= tV, PV = PV - tV - 1, VV.e = Lf(PV / 7), VV.d = [], tV = (PV + 1) % 7, PV < 0 && (tV += 7), tV < pV) {
          for (tV && VV.d.push(+XV.slice(0, tV)), pV -= 7; tV < pV;) VV.d.push(+XV.slice(tV, tV += 7));
          tV = 7 - (XV = XV.slice(tV)).length
        } else tV -= pV;
        for (; tV--;) XV += "0";
        if (VV.d.push(+XV), jf && (VV.e > sf || VV.e < -sf)) throw Error(kf + PV)
      } else VV.s = 0, VV.e = 0, VV.d = [0];
      return VV
    }

    function af(VV, XV, PV) {
      var tV, pV, fV, IV, SV, gV, jV, ZV, cV = VV.d;
      for (IV = 1, fV = cV[0]; fV >= 10; fV /= 10) IV++;
      if ((tV = XV - IV) < 0) tV += 7, pV = XV, jV = cV[ZV = 0];
      else {
        if ((ZV = Math.ceil((tV + 1) / 7)) >= (fV = cV.length)) return VV;
        for (jV = fV = cV[ZV], IV = 1; fV >= 10; fV /= 10) IV++;
        pV = (tV %= 7) - 7 + IV
      }
      if (void 0 !== PV && (SV = jV / (fV = Tf(10, IV - pV - 1)) % 10 | 0, gV = XV < 0 || void 0 !== cV[ZV + 1] || jV % fV, gV = PV < 4 ? (SV || gV) && (0 == PV || PV == (VV.s < 0 ? 3 : 2)) : SV > 5 || 5 == SV && (4 == PV || gV || 6 == PV && (tV > 0 ? pV > 0 ? jV / Tf(10, IV - pV) : 0 : cV[ZV - 1]) % 10 & 1 || PV == (VV.s < 0 ? 8 : 7))), XV < 1 || !cV[0]) return gV ? (fV = Ff(VV), cV.length = 1, XV = XV - fV - 1, cV[0] = Tf(10, (7 - XV % 7) % 7), VV.e = Lf(-XV / 7) || 0) : (cV.length = 1, cV[0] = VV.e = VV.s = 0), VV;
      if (0 == tV ? (cV.length = ZV, fV = 1, ZV--) : (cV.length = ZV + 1, fV = Tf(10, 7 - tV), cV[ZV] = pV > 0 ? (jV / Tf(10, IV - pV) % Tf(10, pV) | 0) * fV : 0), gV)
        for (;;) {
          if (0 == ZV) {
            (cV[0] += fV) == nf && (cV[0] = 1, ++VV.e);
            break
          }
          if (cV[ZV] += fV, cV[ZV] != nf) break;
          cV[ZV--] = 0, fV = 1
        }
      for (tV = cV.length; 0 === cV[--tV];) cV.pop();
      if (jf && (VV.e > sf || VV.e < -sf)) throw Error(kf + Ff(VV));
      return VV
    }

    function zf(VV, XV) {
      var PV, tV, pV, fV, IV, SV, gV, jV, ZV, cV, bV = VV.constructor,
        kV = bV.precision;
      if (!VV.s || !XV.s) return XV.s ? XV.s = -XV.s : XV = new bV(VV), jf ? af(XV, kV) : XV;
      if (gV = VV.d, cV = XV.d, tV = XV.e, jV = VV.e, gV = gV.slice(), IV = jV - tV) {
        for ((ZV = IV < 0) ? (PV = gV, IV = -IV, SV = cV.length) : (PV = cV, tV = jV, SV = gV.length), IV > (pV = Math.max(Math.ceil(kV / 7), SV) + 2) && (IV = pV, PV.length = 1), PV.reverse(), pV = IV; pV--;) PV.push(0);
        PV.reverse()
      } else {
        for ((ZV = (pV = gV.length) < (SV = cV.length)) && (SV = pV), pV = 0; pV < SV; pV++)
          if (gV[pV] != cV[pV]) {
            ZV = gV[pV] < cV[pV];
            break
          } IV = 0
      }
      for (ZV && (PV = gV, gV = cV, cV = PV, XV.s = -XV.s), SV = gV.length, pV = cV.length - SV; pV > 0; --pV) gV[SV++] = 0;
      for (pV = cV.length; pV > IV;) {
        if (gV[--pV] < cV[pV]) {
          for (fV = pV; fV && 0 === gV[--fV];) gV[fV] = nf - 1;
          --gV[fV], gV[pV] += nf
        }
        gV[pV] -= cV[pV]
      }
      for (; 0 === gV[--SV];) gV.pop();
      for (; 0 === gV[0]; gV.shift()) --tV;
      return gV[0] ? (XV.d = gV, XV.e = tV, jf ? af(XV, kV) : XV) : new bV(0)
    }

    function uf(VV, XV, PV) {
      var tV, pV = Ff(VV),
        fV = lf(VV.d),
        IV = fV.length;
      return XV ? (PV && (tV = PV - IV) > 0 ? fV = fV.charAt(0) + "." + fV.slice(1) + rf(tV) : IV > 1 && (fV = fV.charAt(0) + "." + fV.slice(1)), fV = fV + (pV < 0 ? "e" : "e+") + pV) : pV < 0 ? (fV = "0." + rf(-pV - 1) + fV, PV && (tV = PV - IV) > 0 && (fV += rf(tV))) : pV >= IV ? (fV += rf(pV + 1 - IV), PV && (tV = PV - pV - 1) > 0 && (fV = fV + "." + rf(tV))) : ((tV = pV + 1) < IV && (fV = fV.slice(0, tV) + "." + fV.slice(tV)), PV && (tV = PV - IV) > 0 && (pV + 1 === IV && (fV += "."), fV += rf(tV))), VV.s < 0 ? "-" + fV : fV
    }

    function vf(VV, XV) {
      if (VV.length > XV) return VV.length = XV, !0
    }

    function Df(VV) {
      if (!VV || "object" !== typeof VV) throw Error(Zf + "Object expected");
      var XV, PV, tV, pV = ["precision", 1, gf, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (XV = 0; XV < pV.length; XV += 3)
        if (void 0 !== (tV = VV[PV = pV[XV]])) {
          if (!(Lf(tV) === tV && tV >= pV[XV + 1] && tV <= pV[XV + 2])) throw Error(bf + PV + ": " + tV);
          this[PV] = tV
        } if (void 0 !== (tV = VV[PV = "LN10"])) {
        if (tV != Math.LN10) throw Error(bf + PV + ": " + tV);
        this[PV] = new this(tV)
      }
      return this
    }
    var Bf = function VV(XV) {
      var PV, tV, pV;

      function fV(VV) {
        var XV = this;
        if (!(XV instanceof fV)) return new fV(VV);
        if (XV.constructor = fV, VV instanceof fV) return XV.s = VV.s, XV.e = VV.e, void(XV.d = (VV = VV.d) ? VV.slice() : VV);
        if ("number" === typeof VV) {
          if (0 * VV !== 0) throw Error(bf + VV);
          if (VV > 0) XV.s = 1;
          else {
            if (!(VV < 0)) return XV.s = 0, XV.e = 0, void(XV.d = [0]);
            VV = -VV, XV.s = -1
          }
          return VV === ~~VV && VV < 1e7 ? (XV.e = 0, void(XV.d = [VV])) : df(XV, VV.toString())
        }
        if ("string" !== typeof VV) throw Error(bf + VV);
        if (45 === VV.charCodeAt(0) ? (VV = VV.slice(1), XV.s = -1) : XV.s = 1, !wf.test(VV)) throw Error(bf + VV);
        df(XV, VV)
      }
      if (fV.prototype = Yf, fV.ROUND_UP = 0, fV.ROUND_DOWN = 1, fV.ROUND_CEIL = 2, fV.ROUND_FLOOR = 3, fV.ROUND_HALF_UP = 4, fV.ROUND_HALF_DOWN = 5, fV.ROUND_HALF_EVEN = 6, fV.ROUND_HALF_CEIL = 7, fV.ROUND_HALF_FLOOR = 8, fV.clone = VV, fV.config = fV.set = Df, void 0 === XV && (XV = {}), XV)
        for (pV = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], PV = 0; PV < pV.length;) XV.hasOwnProperty(tV = pV[PV++]) || (XV[tV] = this[tV]);
      return fV.config(XV), fV
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    Sf = new Bf(1);
    var Qf;
    ! function(VV) {
      VV.AED = "aed", VV.AFN = "afn", VV.ALL = "all", VV.AMD = "amd", VV.ANG = "ang", VV.AOA = "aoa", VV.ARS = "ars", VV.AUD = "aud", VV.AWG = "awg", VV.AZN = "azn", VV.BAM = "bam", VV.BBD = "bbd", VV.BDT = "bdt", VV.BGN = "bgn", VV.BHD = "bhd", VV.BIF = "bif", VV.BMD = "bmd", VV.BND = "bnd", VV.BOB = "bob", VV.BOV = "bov", VV.BRL = "brl", VV.BSD = "bsd", VV.BTN = "btn", VV.BWP = "bwp", VV.BYN = "byn", VV.BYR = "byr", VV.BZD = "bzd", VV.CAD = "cad", VV.CDF = "cdf", VV.CHE = "che", VV.CHF = "chf", VV.CHW = "chw", VV.CLF = "clf", VV.CLP = "clp", VV.CNY = "cny", VV.COP = "cop", VV.COU = "cou", VV.CRC = "crc", VV.CUC = "cuc", VV.CUP = "cup", VV.CVE = "cve", VV.CZK = "czk", VV.DJF = "djf", VV.DKK = "dkk", VV.DOP = "dop", VV.DZD = "dzd", VV.EGP = "egp", VV.ERN = "ern", VV.ETB = "etb", VV.EUR = "eur", VV.FJD = "fjd", VV.FKP = "fkp", VV.GBP = "gbp", VV.GEL = "gel", VV.GHS = "ghs", VV.GIP = "gip", VV.GMD = "gmd", VV.GNF = "gnf", VV.GTQ = "gtq", VV.GYD = "gyd", VV.HKD = "hkd", VV.HNL = "hnl", VV.HRK = "hrk", VV.HTG = "htg", VV.HUF = "huf", VV.IDR = "idr", VV.ILS = "ils", VV.INR = "inr", VV.IQD = "iqd", VV.IRR = "irr", VV.ISK = "isk", VV.JMD = "jmd", VV.JOD = "jod", VV.JPY = "jpy", VV.KES = "kes", VV.KGS = "kgs", VV.KHR = "khr", VV.KMF = "kmf", VV.KPW = "kpw", VV.KRW = "krw", VV.KWD = "kwd", VV.KYD = "kyd", VV.KZT = "kzt", VV.LAK = "lak", VV.LBP = "lbp", VV.LKR = "lkr", VV.LRD = "lrd", VV.LSL = "lsl", VV.LTL = "ltl", VV.LVL = "lvl", VV.LYD = "lyd", VV.MAD = "mad", VV.MDL = "mdl", VV.MGA = "mga", VV.MKD = "mkd", VV.MMK = "mmk", VV.MNT = "mnt", VV.MOP = "mop", VV.MRO = "mro", VV.MUR = "mur", VV.MVR = "mvr", VV.MWK = "mwk", VV.MXN = "mxn", VV.MXV = "mxv", VV.MYR = "myr", VV.MZN = "mzn", VV.NAD = "nad", VV.NGN = "ngn", VV.NIO = "nio", VV.NOK = "nok", VV.NPR = "npr", VV.NZD = "nzd", VV.OMR = "omr", VV.PAB = "pab", VV.PEN = "pen", VV.PGK = "pgk", VV.PHP = "php", VV.PKR = "pkr", VV.PLN = "pln", VV.PYG = "pyg", VV.QAR = "qar", VV.RON = "ron", VV.RSD = "rsd", VV.RUB = "rub", VV.RWF = "rwf", VV.SAR = "sar", VV.SBD = "sbd", VV.SCR = "scr", VV.SDG = "sdg", VV.SEK = "sek", VV.SGD = "sgd", VV.SHP = "shp", VV.SLL = "sll", VV.SOS = "sos", VV.SRD = "srd", VV.SSP = "ssp", VV.STD = "std", VV.SVC = "svc", VV.SYP = "syp", VV.SZL = "szl", VV.THB = "thb", VV.TJS = "tjs", VV.TMT = "tmt", VV.TND = "tnd", VV.TOP = "top", VV.TRY = "try", VV.TTD = "ttd", VV.TWD = "twd", VV.TZS = "tzs", VV.UAH = "uah", VV.UGX = "ugx", VV.USD = "usd", VV.USN = "usn", VV.USS = "uss", VV.UYI = "uyi", VV.UYU = "uyu", VV.UZS = "uzs", VV.VEF = "vef", VV.VND = "vnd", VV.VUV = "vuv", VV.WST = "wst", VV.XAF = "xaf", VV.XAG = "xag", VV.XAU = "xau", VV.XBA = "xba", VV.XBB = "xbb", VV.XBC = "xbc", VV.XBD = "xbd", VV.XCD = "xcd", VV.XDR = "xdr", VV.XFU = "xfu", VV.XOF = "xof", VV.XPD = "xpd", VV.XPF = "xpf", VV.XPT = "xpt", VV.XSU = "xsu", VV.XTS = "xts", VV.XUA = "xua", VV.YER = "yer", VV.ZAR = "zar", VV.ZMW = "zmw", VV.ZWL = "zwl"
    }(Qf || (Qf = {}));
    Qf.AED, Qf.AFN, Qf.ALL, Qf.AMD, Qf.ANG, Qf.AOA, Qf.ARS, Qf.AUD, Qf.AWG, Qf.AZN, Qf.BAM, Qf.BBD, Qf.BDT, Qf.BGN, Qf.BHD, Qf.BIF, Qf.BMD, Qf.BND, Qf.BOB, Qf.BOV, Qf.BRL, Qf.BSD, Qf.BTN, Qf.BWP, Qf.BYR, Qf.BYN, Qf.BZD, Qf.CAD, Qf.CDF, Qf.CHE, Qf.CHF, Qf.CHW, Qf.CLF, Qf.CLP, Qf.CNY, Qf.COP, Qf.COU, Qf.CRC, Qf.CUC, Qf.CUP, Qf.CVE, Qf.CZK, Qf.DJF, Qf.DKK, Qf.DOP, Qf.DZD, Qf.EGP, Qf.ERN, Qf.ETB, Qf.EUR, Qf.FJD, Qf.FKP, Qf.GBP, Qf.GEL, Qf.GHS, Qf.GIP, Qf.GMD, Qf.GNF, Qf.GTQ, Qf.GYD, Qf.HKD, Qf.HNL, Qf.HRK, Qf.HTG, Qf.HUF, Qf.IDR, Qf.ILS, Qf.INR, Qf.IQD, Qf.IRR, Qf.ISK, Qf.JMD, Qf.JOD, Qf.JPY, Qf.KES, Qf.KGS, Qf.KHR, Qf.KMF, Qf.KPW, Qf.KRW, Qf.KWD, Qf.KYD, Qf.KZT, Qf.LAK, Qf.LBP, Qf.LKR, Qf.LRD, Qf.LSL, Qf.LTL, Qf.LVL, Qf.LYD, Qf.MAD, Qf.MDL, Qf.MGA, Qf.MKD, Qf.MMK, Qf.MNT, Qf.MOP, Qf.MRO, Qf.MUR, Qf.MVR, Qf.MWK, Qf.MXN, Qf.MXV, Qf.MYR, Qf.MZN, Qf.NAD, Qf.NGN, Qf.NIO, Qf.NOK, Qf.NPR, Qf.NZD, Qf.OMR, Qf.PAB, Qf.PEN, Qf.PGK, Qf.PHP, Qf.PKR, Qf.PLN, Qf.PYG, Qf.QAR, Qf.RON, Qf.RSD, Qf.RUB, Qf.RWF, Qf.SAR, Qf.SBD, Qf.SCR, Qf.SDG, Qf.SEK, Qf.SGD, Qf.SHP, Qf.SLL, Qf.SOS, Qf.SRD, Qf.SSP, Qf.STD, Qf.SVC, Qf.SYP, Qf.SZL, Qf.THB, Qf.TJS, Qf.TMT, Qf.TND, Qf.TOP, Qf.TRY, Qf.TTD, Qf.TWD, Qf.TZS, Qf.UAH, Qf.UGX, Qf.USD, Qf.USN, Qf.USS, Qf.UYI, Qf.UYU, Qf.UZS, Qf.VEF, Qf.VND, Qf.VUV, Qf.WST, Qf.XAF, Qf.XAG, Qf.XAU, Qf.XBA, Qf.XBB, Qf.XBC, Qf.XBD, Qf.XCD, Qf.XDR, Qf.XFU, Qf.XOF, Qf.XPD, Qf.XPF, Qf.XPT, Qf.XSU, Qf.XTS, Qf.XUA, Qf.YER, Qf.ZAR, Qf.ZMW, Qf.ZWL;
    var of = {
      exports: {}
    };
    ! function(VV, XV) {
      var PV = "__lodash_hash_undefined__",
        tV = 9007199254740991,
        fV = "[object Arguments]",
        IV = "[object Array]",
        SV = "[object Boolean]",
        gV = "[object Date]",
        jV = "[object Error]",
        ZV = "[object Function]",
        cV = "[object Map]",
        bV = "[object Number]",
        kV = "[object Object]",
        LV = "[object Promise]",
        TV = "[object RegExp]",
        wV = "[object Set]",
        nV = "[object String]",
        eV = "[object Symbol]",
        sV = "[object WeakMap]",
        YV = "[object ArrayBuffer]",
        UV = "[object DataView]",
        CV = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        lV = /^\w*$/,
        EV = /^\./,
        OV = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        FV = /\\(\\)?/g,
        KV = /^\[object .+?Constructor\]$/,
        rV = /^(?:0|[1-9]\d*)$/,
        WV = {};
      WV["[object Float32Array]"] = WV["[object Float64Array]"] = WV["[object Int8Array]"] = WV["[object Int16Array]"] = WV["[object Int32Array]"] = WV["[object Uint8Array]"] = WV["[object Uint8ClampedArray]"] = WV["[object Uint16Array]"] = WV["[object Uint32Array]"] = !0, WV[fV] = WV[IV] = WV[YV] = WV[SV] = WV[UV] = WV[gV] = WV[jV] = WV[ZV] = WV[cV] = WV[bV] = WV[kV] = WV[TV] = WV[wV] = WV[nV] = WV[sV] = !1;
      var dV = "object" == typeof pV && pV && pV.Object === Object && pV,
        aV = "object" == typeof self && self && self.Object === Object && self,
        iV = dV || aV || Function("return this")(),
        zV = XV && !XV.nodeType && XV,
        uV = zV && VV && !VV.nodeType && VV,
        vV = uV && uV.exports === zV && dV.process,
        DV = function() {
          try {
            return vV && vV.binding("util")
          } catch (VV) {}
        }(),
        BV = DV && DV.isTypedArray;

      function QV(VV, XV) {
        for (var PV = -1, tV = VV ? VV.length : 0; ++PV < tV && !1 !== XV(VV[PV], PV, VV););
        return VV
      }

      function oV(VV, XV) {
        for (var PV = -1, tV = VV ? VV.length : 0; ++PV < tV;)
          if (XV(VV[PV], PV, VV)) return !0;
        return !1
      }

      function hV(VV) {
        var XV = !1;
        if (null != VV && "function" != typeof VV.toString) try {
          XV = !!(VV + "")
        } catch (PV) {}
        return XV
      }

      function qV(VV) {
        var XV = -1,
          PV = Array(VV.size);
        return VV.forEach((function(VV, tV) {
          PV[++XV] = [tV, VV]
        })), PV
      }

      function GV(VV, XV) {
        return function(PV) {
          return VV(XV(PV))
        }
      }

      function JV(VV) {
        var XV = -1,
          PV = Array(VV.size);
        return VV.forEach((function(VV) {
          PV[++XV] = VV
        })), PV
      }
      var NV = Array.prototype,
        RV = Function.prototype,
        MV = Object.prototype,
        AV = iV["__core-js_shared__"],
        yV = function() {
          var VV = /[^.]+$/.exec(AV && AV.keys && AV.keys.IE_PROTO || "");
          return VV ? "Symbol(src)_1." + VV : ""
        }(),
        xV = RV.toString,
        HV = MV.hasOwnProperty,
        mV = MV.toString,
        VX = RegExp("^" + xV.call(HV).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        XX = iV.Symbol,
        PX = iV.Uint8Array,
        tX = GV(Object.getPrototypeOf, Object),
        pX = Object.create,
        fX = MV.propertyIsEnumerable,
        IX = NV.splice,
        SX = GV(Object.keys, Object),
        gX = qX(iV, "DataView"),
        jX = qX(iV, "Map"),
        ZX = qX(iV, "Promise"),
        cX = qX(iV, "Set"),
        bX = qX(iV, "WeakMap"),
        kX = qX(Object, "create"),
        LX = xX(gX),
        TX = xX(jX),
        wX = xX(ZX),
        nX = xX(cX),
        eX = xX(bX),
        sX = XX ? XX.prototype : void 0,
        YX = sX ? sX.valueOf : void 0,
        UX = sX ? sX.toString : void 0;

      function CX(VV) {
        var XV = -1,
          PV = VV ? VV.length : 0;
        for (this.clear(); ++XV < PV;) {
          var tV = VV[XV];
          this.set(tV[0], tV[1])
        }
      }

      function lX(VV) {
        var XV = -1,
          PV = VV ? VV.length : 0;
        for (this.clear(); ++XV < PV;) {
          var tV = VV[XV];
          this.set(tV[0], tV[1])
        }
      }

      function EX(VV) {
        var XV = -1,
          PV = VV ? VV.length : 0;
        for (this.clear(); ++XV < PV;) {
          var tV = VV[XV];
          this.set(tV[0], tV[1])
        }
      }

      function OX(VV) {
        var XV = -1,
          PV = VV ? VV.length : 0;
        for (this.__data__ = new EX; ++XV < PV;) this.add(VV[XV])
      }

      function FX(VV) {
        this.__data__ = new lX(VV)
      }

      function KX(VV, XV) {
        var PV = XP(VV) || VP(VV) ? function(VV, XV) {
            for (var PV = -1, tV = Array(VV); ++PV < VV;) tV[PV] = XV(PV);
            return tV
          }(VV.length, String) : [],
          tV = PV.length,
          pV = !!tV;
        for (var fV in VV) !XV && !HV.call(VV, fV) || pV && ("length" == fV || JX(fV, tV)) || PV.push(fV);
        return PV
      }

      function rX(VV, XV) {
        for (var PV = VV.length; PV--;)
          if (mX(VV[PV][0], XV)) return PV;
        return -1
      }
      CX.prototype.clear = function() {
        this.__data__ = kX ? kX(null) : {}
      }, CX.prototype.delete = function(VV) {
        return this.has(VV) && delete this.__data__[VV]
      }, CX.prototype.get = function(VV) {
        var XV = this.__data__;
        if (kX) {
          var tV = XV[VV];
          return tV === PV ? void 0 : tV
        }
        return HV.call(XV, VV) ? XV[VV] : void 0
      }, CX.prototype.has = function(VV) {
        var XV = this.__data__;
        return kX ? void 0 !== XV[VV] : HV.call(XV, VV)
      }, CX.prototype.set = function(VV, XV) {
        return this.__data__[VV] = kX && void 0 === XV ? PV : XV, this
      }, lX.prototype.clear = function() {
        this.__data__ = []
      }, lX.prototype.delete = function(VV) {
        var XV = this.__data__,
          PV = rX(XV, VV);
        return !(PV < 0) && (PV == XV.length - 1 ? XV.pop() : IX.call(XV, PV, 1), !0)
      }, lX.prototype.get = function(VV) {
        var XV = this.__data__,
          PV = rX(XV, VV);
        return PV < 0 ? void 0 : XV[PV][1]
      }, lX.prototype.has = function(VV) {
        return rX(this.__data__, VV) > -1
      }, lX.prototype.set = function(VV, XV) {
        var PV = this.__data__,
          tV = rX(PV, VV);
        return tV < 0 ? PV.push([VV, XV]) : PV[tV][1] = XV, this
      }, EX.prototype.clear = function() {
        this.__data__ = {
          hash: new CX,
          map: new(jX || lX),
          string: new CX
        }
      }, EX.prototype.delete = function(VV) {
        return hX(this, VV).delete(VV)
      }, EX.prototype.get = function(VV) {
        return hX(this, VV).get(VV)
      }, EX.prototype.has = function(VV) {
        return hX(this, VV).has(VV)
      }, EX.prototype.set = function(VV, XV) {
        return hX(this, VV).set(VV, XV), this
      }, OX.prototype.add = OX.prototype.push = function(VV) {
        return this.__data__.set(VV, PV), this
      }, OX.prototype.has = function(VV) {
        return this.__data__.has(VV)
      }, FX.prototype.clear = function() {
        this.__data__ = new lX
      }, FX.prototype.delete = function(VV) {
        return this.__data__.delete(VV)
      }, FX.prototype.get = function(VV) {
        return this.__data__.get(VV)
      }, FX.prototype.has = function(VV) {
        return this.__data__.has(VV)
      }, FX.prototype.set = function(VV, XV) {
        var PV = this.__data__;
        if (PV instanceof lX) {
          var tV = PV.__data__;
          if (!jX || tV.length < 199) return tV.push([VV, XV]), this;
          PV = this.__data__ = new EX(tV)
        }
        return PV.set(VV, XV), this
      };
      var WX, dX = function(VV, XV, PV) {
        for (var tV = -1, pV = Object(VV), fV = PV(VV), IV = fV.length; IV--;) {
          var SV = fV[WX ? IV : ++tV];
          if (!1 === XV(pV[SV], SV, pV)) break
        }
        return VV
      };

      function aX(VV, XV) {
        return VV && dX(VV, XV, ZP)
      }

      function iX(VV, XV) {
        for (var PV = 0, tV = (XV = NX(XV, VV) ? [XV] : QX(XV)).length; null != VV && PV < tV;) VV = VV[yX(XV[PV++])];
        return PV && PV == tV ? VV : void 0
      }

      function zX(VV, XV) {
        return null != VV && XV in Object(VV)
      }

      function uX(VV, XV, PV, tV, pV) {
        return VV === XV || (null == VV || null == XV || !fP(VV) && !IP(XV) ? VV !== VV && XV !== XV : function(VV, XV, PV, tV, pV, ZV) {
          var LV = XP(VV),
            sV = XP(XV),
            CV = IV,
            lV = IV;
          LV || (CV = (CV = GX(VV)) == fV ? kV : CV);
          sV || (lV = (lV = GX(XV)) == fV ? kV : lV);
          var EV = CV == kV && !hV(VV),
            OV = lV == kV && !hV(XV),
            FV = CV == lV;
          if (FV && !EV) return ZV || (ZV = new FX), LV || jP(VV) ? oX(VV, XV, PV, tV, pV, ZV) : function(VV, XV, PV, tV, pV, fV, IV) {
            switch (PV) {
              case UV:
                if (VV.byteLength != XV.byteLength || VV.byteOffset != XV.byteOffset) return !1;
                VV = VV.buffer, XV = XV.buffer;
              case YV:
                return !(VV.byteLength != XV.byteLength || !tV(new PX(VV), new PX(XV)));
              case SV:
              case gV:
              case bV:
                return mX(+VV, +XV);
              case jV:
                return VV.name == XV.name && VV.message == XV.message;
              case TV:
              case nV:
                return VV == XV + "";
              case cV:
                var ZV = qV;
              case wV:
                var kV = 2 & fV;
                if (ZV || (ZV = JV), VV.size != XV.size && !kV) return !1;
                var LV = IV.get(VV);
                if (LV) return LV == XV;
                fV |= 1, IV.set(VV, XV);
                var sV = oX(ZV(VV), ZV(XV), tV, pV, fV, IV);
                return IV.delete(VV), sV;
              case eV:
                if (YX) return YX.call(VV) == YX.call(XV)
            }
            return !1
          }(VV, XV, CV, PV, tV, pV, ZV);
          if (!(2 & pV)) {
            var KV = EV && HV.call(VV, "__wrapped__"),
              rV = OV && HV.call(XV, "__wrapped__");
            if (KV || rV) {
              var WV = KV ? VV.value() : VV,
                dV = rV ? XV.value() : XV;
              return ZV || (ZV = new FX), PV(WV, dV, tV, pV, ZV)
            }
          }
          if (!FV) return !1;
          return ZV || (ZV = new FX),
            function(VV, XV, PV, tV, pV, fV) {
              var IV = 2 & pV,
                SV = ZP(VV),
                gV = SV.length,
                jV = ZP(XV),
                ZV = jV.length;
              if (gV != ZV && !IV) return !1;
              var cV = gV;
              for (; cV--;) {
                var bV = SV[cV];
                if (!(IV ? bV in XV : HV.call(XV, bV))) return !1
              }
              var kV = fV.get(VV);
              if (kV && fV.get(XV)) return kV == XV;
              var LV = !0;
              fV.set(VV, XV), fV.set(XV, VV);
              var TV = IV;
              for (; ++cV < gV;) {
                var wV = VV[bV = SV[cV]],
                  nV = XV[bV];
                if (tV) var eV = IV ? tV(nV, wV, bV, XV, VV, fV) : tV(wV, nV, bV, VV, XV, fV);
                if (!(void 0 === eV ? wV === nV || PV(wV, nV, tV, pV, fV) : eV)) {
                  LV = !1;
                  break
                }
                TV || (TV = "constructor" == bV)
              }
              if (LV && !TV) {
                var sV = VV.constructor,
                  YV = XV.constructor;
                sV == YV || !("constructor" in VV) || !("constructor" in XV) || "function" == typeof sV && sV instanceof sV && "function" == typeof YV && YV instanceof YV || (LV = !1)
              }
              return fV.delete(VV), fV.delete(XV), LV
            }(VV, XV, PV, tV, pV, ZV)
        }(VV, XV, uX, PV, tV, pV))
      }

      function vX(VV) {
        return !(!fP(VV) || (XV = VV, yV && yV in XV)) && (tP(VV) || hV(VV) ? VX : KV).test(xX(VV));
        var XV
      }

      function DX(VV) {
        return "function" == typeof VV ? VV : null == VV ? cP : "object" == typeof VV ? XP(VV) ? function(VV, XV) {
          if (NX(VV) && RX(XV)) return MX(yX(VV), XV);
          return function(PV) {
            var tV = function(VV, XV, PV) {
              var tV = null == VV ? void 0 : iX(VV, XV);
              return void 0 === tV ? PV : tV
            }(PV, VV);
            return void 0 === tV && tV === XV ? function(VV, XV) {
              return null != VV && function(VV, XV, PV) {
                XV = NX(XV, VV) ? [XV] : QX(XV);
                var tV, pV = -1,
                  fV = XV.length;
                for (; ++pV < fV;) {
                  var IV = yX(XV[pV]);
                  if (!(tV = null != VV && PV(VV, IV))) break;
                  VV = VV[IV]
                }
                if (tV) return tV;
                fV = VV ? VV.length : 0;
                return !!fV && pP(fV) && JX(IV, fV) && (XP(VV) || VP(VV))
              }(VV, XV, zX)
            }(PV, VV) : uX(XV, tV, void 0, 3)
          }
        }(VV[0], VV[1]) : function(VV) {
          var XV = function(VV) {
            var XV = ZP(VV),
              PV = XV.length;
            for (; PV--;) {
              var tV = XV[PV],
                pV = VV[tV];
              XV[PV] = [tV, pV, RX(pV)]
            }
            return XV
          }(VV);
          if (1 == XV.length && XV[0][2]) return MX(XV[0][0], XV[0][1]);
          return function(PV) {
            return PV === VV || function(VV, XV, PV, tV) {
              var pV = PV.length,
                fV = pV,
                IV = !tV;
              if (null == VV) return !fV;
              for (VV = Object(VV); pV--;) {
                var SV = PV[pV];
                if (IV && SV[2] ? SV[1] !== VV[SV[0]] : !(SV[0] in VV)) return !1
              }
              for (; ++pV < fV;) {
                var gV = (SV = PV[pV])[0],
                  jV = VV[gV],
                  ZV = SV[1];
                if (IV && SV[2]) {
                  if (void 0 === jV && !(gV in VV)) return !1
                } else {
                  var cV = new FX;
                  if (tV) var bV = tV(jV, ZV, gV, VV, XV, cV);
                  if (!(void 0 === bV ? uX(ZV, jV, tV, 3, cV) : bV)) return !1
                }
              }
              return !0
            }(PV, VV, XV)
          }
        }(VV) : function(VV) {
          return NX(VV) ? (XV = yX(VV), function(VV) {
            return null == VV ? void 0 : VV[XV]
          }) : function(VV) {
            return function(XV) {
              return iX(XV, VV)
            }
          }(VV);
          var XV
        }(VV)
      }

      function BX(VV) {
        if (! function(VV) {
            var XV = VV && VV.constructor,
              PV = "function" == typeof XV && XV.prototype || MV;
            return VV === PV
          }(VV)) return SX(VV);
        var XV = [];
        for (var PV in Object(VV)) HV.call(VV, PV) && "constructor" != PV && XV.push(PV);
        return XV
      }

      function QX(VV) {
        return XP(VV) ? VV : AX(VV)
      }

      function oX(VV, XV, PV, tV, pV, fV) {
        var IV = 2 & pV,
          SV = VV.length,
          gV = XV.length;
        if (SV != gV && !(IV && gV > SV)) return !1;
        var jV = fV.get(VV);
        if (jV && fV.get(XV)) return jV == XV;
        var ZV = -1,
          cV = !0,
          bV = 1 & pV ? new OX : void 0;
        for (fV.set(VV, XV), fV.set(XV, VV); ++ZV < SV;) {
          var kV = VV[ZV],
            LV = XV[ZV];
          if (tV) var TV = IV ? tV(LV, kV, ZV, XV, VV, fV) : tV(kV, LV, ZV, VV, XV, fV);
          if (void 0 !== TV) {
            if (TV) continue;
            cV = !1;
            break
          }
          if (bV) {
            if (!oV(XV, (function(VV, XV) {
                if (!bV.has(XV) && (kV === VV || PV(kV, VV, tV, pV, fV))) return bV.add(XV)
              }))) {
              cV = !1;
              break
            }
          } else if (kV !== LV && !PV(kV, LV, tV, pV, fV)) {
            cV = !1;
            break
          }
        }
        return fV.delete(VV), fV.delete(XV), cV
      }

      function hX(VV, XV) {
        var PV = VV.__data__;
        return function(VV) {
          var XV = typeof VV;
          return "string" == XV || "number" == XV || "symbol" == XV || "boolean" == XV ? "__proto__" !== VV : null === VV
        }(XV) ? PV["string" == typeof XV ? "string" : "hash"] : PV.map
      }

      function qX(VV, XV) {
        var PV = function(VV, XV) {
          return null == VV ? void 0 : VV[XV]
        }(VV, XV);
        return vX(PV) ? PV : void 0
      }
      var GX = function(VV) {
        return mV.call(VV)
      };

      function JX(VV, XV) {
        return !!(XV = null == XV ? tV : XV) && ("number" == typeof VV || rV.test(VV)) && VV > -1 && VV % 1 == 0 && VV < XV
      }

      function NX(VV, XV) {
        if (XP(VV)) return !1;
        var PV = typeof VV;
        return !("number" != PV && "symbol" != PV && "boolean" != PV && null != VV && !SP(VV)) || (lV.test(VV) || !CV.test(VV) || null != XV && VV in Object(XV))
      }

      function RX(VV) {
        return VV === VV && !fP(VV)
      }

      function MX(VV, XV) {
        return function(PV) {
          return null != PV && (PV[VV] === XV && (void 0 !== XV || VV in Object(PV)))
        }
      }(gX && GX(new gX(new ArrayBuffer(1))) != UV || jX && GX(new jX) != cV || ZX && GX(ZX.resolve()) != LV || cX && GX(new cX) != wV || bX && GX(new bX) != sV) && (GX = function(VV) {
        var XV = mV.call(VV),
          PV = XV == kV ? VV.constructor : void 0,
          tV = PV ? xX(PV) : void 0;
        if (tV) switch (tV) {
          case LX:
            return UV;
          case TX:
            return cV;
          case wX:
            return LV;
          case nX:
            return wV;
          case eX:
            return sV
        }
        return XV
      });
      var AX = HX((function(VV) {
        var XV;
        VV = null == (XV = VV) ? "" : function(VV) {
          if ("string" == typeof VV) return VV;
          if (SP(VV)) return UX ? UX.call(VV) : "";
          var XV = VV + "";
          return "0" == XV && 1 / VV == -1 / 0 ? "-0" : XV
        }(XV);
        var PV = [];
        return EV.test(VV) && PV.push(""), VV.replace(OV, (function(VV, XV, tV, pV) {
          PV.push(tV ? pV.replace(FV, "$1") : XV || VV)
        })), PV
      }));

      function yX(VV) {
        if ("string" == typeof VV || SP(VV)) return VV;
        var XV = VV + "";
        return "0" == XV && 1 / VV == -1 / 0 ? "-0" : XV
      }

      function xX(VV) {
        if (null != VV) {
          try {
            return xV.call(VV)
          } catch (XV) {}
          try {
            return VV + ""
          } catch (XV) {}
        }
        return ""
      }

      function HX(VV, XV) {
        if ("function" != typeof VV || XV && "function" != typeof XV) throw new TypeError("Expected a function");
        var PV = function() {
          var tV = arguments,
            pV = XV ? XV.apply(this, tV) : tV[0],
            fV = PV.cache;
          if (fV.has(pV)) return fV.get(pV);
          var IV = VV.apply(this, tV);
          return PV.cache = fV.set(pV, IV), IV
        };
        return PV.cache = new(HX.Cache || EX), PV
      }

      function mX(VV, XV) {
        return VV === XV || VV !== VV && XV !== XV
      }

      function VP(VV) {
        return function(VV) {
          return IP(VV) && PP(VV)
        }(VV) && HV.call(VV, "callee") && (!fX.call(VV, "callee") || mV.call(VV) == fV)
      }
      HX.Cache = EX;
      var XP = Array.isArray;

      function PP(VV) {
        return null != VV && pP(VV.length) && !tP(VV)
      }

      function tP(VV) {
        var XV = fP(VV) ? mV.call(VV) : "";
        return XV == ZV || "[object GeneratorFunction]" == XV
      }

      function pP(VV) {
        return "number" == typeof VV && VV > -1 && VV % 1 == 0 && VV <= tV
      }

      function fP(VV) {
        var XV = typeof VV;
        return !!VV && ("object" == XV || "function" == XV)
      }

      function IP(VV) {
        return !!VV && "object" == typeof VV
      }

      function SP(VV) {
        return "symbol" == typeof VV || IP(VV) && mV.call(VV) == eV
      }
      var gP, jP = BV ? (gP = BV, function(VV) {
        return gP(VV)
      }) : function(VV) {
        return IP(VV) && pP(VV.length) && !!WV[mV.call(VV)]
      };

      function ZP(VV) {
        return PP(VV) ? KX(VV) : BX(VV)
      }

      function cP(VV) {
        return VV
      }
      VV.exports = function(VV, XV, PV) {
        var tV, pV = XP(VV) || jP(VV);
        if (XV = DX(XV), null == PV)
          if (pV || fP(VV)) {
            var fV = VV.constructor;
            PV = pV ? XP(VV) ? new fV : [] : tP(fV) ? fP(tV = tX(VV)) ? pX(tV) : {} : {}
          } else PV = {};
        return (pV ? QV : aX)(VV, (function(VV, tV, pV) {
          return XV(PV, VV, tV, pV)
        })), PV
      }
    }(of, of.exports);
    "function" === typeof SuppressedError && SuppressedError;
    const {
      j: hf
    } = tV
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);