export const id = 168;
export const ids = [168];
export const modules = {
  7694: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => An,
      f: () => yC
    });
    var fX = {};
    CX.r(fX), CX.d(fX, {
      e: () => ff,
      j: () => Af,
      g: () => nf,
      m: () => OC,
      p: () => sC,
      q: () => Mf,
      t: () => tC,
      v: () => xf,
      w: () => Wf,
      y: () => Ff,
      z: () => gC,
      A: () => Jf,
      D: () => Vf,
      G: () => Uf,
      L: () => EC,
      J: () => Rf,
      N: () => Bf,
      Q: () => pf
    });
    var aX = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function nX(XX) {
      return XX && XX.__esModule && Object.prototype.hasOwnProperty.call(XX, "default") ? XX.default : XX
    }
    var AX = {
      exports: {}
    };
    ! function(XX) {
      var RX = Object.prototype.hasOwnProperty,
        CX = "~";

      function fX() {}

      function aX(XX, RX, CX) {
        this.zd = XX, this.context = RX, this.once = CX || !1
      }

      function nX(XX, RX, fX, nX, AX) {
        if ("function" !== typeof fX) throw new TypeError("The listener must be a function");
        var oX = new aX(fX, nX || XX, AX),
          iX = CX ? CX + RX : RX;
        return XX._events[iX] ? XX._events[iX].zd ? XX._events[iX] = [XX._events[iX], oX] : XX._events[iX].push(oX) : (XX._events[iX] = oX, XX._eventsCount++), XX
      }

      function AX(XX, RX) {
        0 === --XX._eventsCount ? XX._events = new fX : delete XX._events[RX]
      }

      function oX() {
        this._events = new fX, this._eventsCount = 0
      }
      Object.create && (fX.prototype = Object.create(null), (new fX).__proto__ || (CX = !1)), oX.prototype.eventNames = function() {
        var XX, fX, aX = [];
        if (0 === this._eventsCount) return aX;
        for (fX in XX = this._events) RX.call(XX, fX) && aX.push(CX ? fX.slice(1) : fX);
        return Object.getOwnPropertySymbols ? aX.concat(Object.getOwnPropertySymbols(XX)) : aX
      }, oX.prototype.listeners = function(XX) {
        var RX = CX ? CX + XX : XX,
          fX = this._events[RX];
        if (!fX) return [];
        if (fX.zd) return [fX.zd];
        for (var aX = 0, nX = fX.length, AX = new Array(nX); aX < nX; aX++) AX[aX] = fX[aX].zd;
        return AX
      }, oX.prototype.listenerCount = function(XX) {
        var RX = CX ? CX + XX : XX,
          fX = this._events[RX];
        return fX ? fX.zd ? 1 : fX.length : 0
      }, oX.prototype.emit = function(XX, RX, fX, aX, nX, AX) {
        var oX = CX ? CX + XX : XX;
        if (!this._events[oX]) return !1;
        var iX, LX, cX = this._events[oX],
          dX = arguments.length;
        if (cX.zd) {
          switch (cX.once && this.removeListener(XX, cX.zd, void 0, !0), dX) {
            case 1:
              return cX.zd.call(cX.context), !0;
            case 2:
              return cX.zd.call(cX.context, RX), !0;
            case 3:
              return cX.zd.call(cX.context, RX, fX), !0;
            case 4:
              return cX.zd.call(cX.context, RX, fX, aX), !0;
            case 5:
              return cX.zd.call(cX.context, RX, fX, aX, nX), !0;
            case 6:
              return cX.zd.call(cX.context, RX, fX, aX, nX, AX), !0
          }
          for (LX = 1, iX = new Array(dX - 1); LX < dX; LX++) iX[LX - 1] = arguments[LX];
          cX.zd.apply(cX.context, iX)
        } else {
          var hX, PX = cX.length;
          for (LX = 0; LX < PX; LX++) switch (cX[LX].once && this.removeListener(XX, cX[LX].zd, void 0, !0), dX) {
            case 1:
              cX[LX].zd.call(cX[LX].context);
              break;
            case 2:
              cX[LX].zd.call(cX[LX].context, RX);
              break;
            case 3:
              cX[LX].zd.call(cX[LX].context, RX, fX);
              break;
            case 4:
              cX[LX].zd.call(cX[LX].context, RX, fX, aX);
              break;
            default:
              if (!iX)
                for (hX = 1, iX = new Array(dX - 1); hX < dX; hX++) iX[hX - 1] = arguments[hX];
              cX[LX].zd.apply(cX[LX].context, iX)
          }
        }
        return !0
      }, oX.prototype.on = function(XX, RX, CX) {
        return nX(this, XX, RX, CX, !1)
      }, oX.prototype.once = function(XX, RX, CX) {
        return nX(this, XX, RX, CX, !0)
      }, oX.prototype.removeListener = function(XX, RX, fX, aX) {
        var nX = CX ? CX + XX : XX;
        if (!this._events[nX]) return this;
        if (!RX) return AX(this, nX), this;
        var oX = this._events[nX];
        if (oX.zd) oX.zd !== RX || aX && !oX.once || fX && oX.context !== fX || AX(this, nX);
        else {
          for (var iX = 0, LX = [], cX = oX.length; iX < cX; iX++)(oX[iX].zd !== RX || aX && !oX[iX].once || fX && oX[iX].context !== fX) && LX.push(oX[iX]);
          LX.length ? this._events[nX] = 1 === LX.length ? LX[0] : LX : AX(this, nX)
        }
        return this
      }, oX.prototype.qT = function(XX) {
        var RX;
        return XX ? (RX = CX ? CX + XX : XX, this._events[RX] && AX(this, RX)) : (this._events = new fX, this._eventsCount = 0), this
      }, oX.prototype.off = oX.prototype.removeListener, oX.prototype.addListener = oX.prototype.on, oX.prefixed = CX, oX.EventEmitter = oX, XX.exports = oX
    }(AX);
    var oX, iX, LX = nX(AX.exports);
    ! function(XX) {
      XX.assertEqual = XX => XX, XX.assertIs = function(XX) {}, XX.assertNever = function(XX) {
        throw new Error
      }, XX.arrayToEnum = XX => {
        const RX = {};
        for (const CX of XX) RX[CX] = CX;
        return RX
      }, XX.getValidEnumValues = RX => {
        const CX = XX.objectKeys(RX).filter((XX => "number" !== typeof RX[RX[XX]])),
          fX = {};
        for (const XX of CX) fX[XX] = RX[XX];
        return XX.objectValues(fX)
      }, XX.objectValues = RX => XX.objectKeys(RX).map((function(XX) {
        return RX[XX]
      })), XX.objectKeys = "function" === typeof Object.keys ? XX => Object.keys(XX) : XX => {
        const RX = [];
        for (const CX in XX) Object.prototype.hasOwnProperty.call(XX, CX) && RX.push(CX);
        return RX
      }, XX.find = (XX, RX) => {
        for (const CX of XX)
          if (RX(CX)) return CX
      }, XX.isInteger = "function" === typeof Number.isInteger ? XX => Number.isInteger(XX) : XX => "number" === typeof XX && isFinite(XX) && Math.floor(XX) === XX, XX.joinValues = function(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return XX.map((XX => "string" === typeof XX ? `'${XX}'` : XX)).join(RX)
      }, XX.jsonStringifyReplacer = (XX, RX) => "bigint" === typeof RX ? RX.toString() : RX
    }(oX || (oX = {})),
    function(XX) {
      XX.mergeShapes = (XX, RX) => ({
        ...XX,
        ...RX
      })
    }(iX || (iX = {}));
    const cX = oX.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      dX = XX => {
        switch (typeof XX) {
          case "undefined":
            return cX.undefined;
          case "string":
            return cX.string;
          case "number":
            return isNaN(XX) ? cX.nan : cX.number;
          case "boolean":
            return cX.boolean;
          case "function":
            return cX.function;
          case "bigint":
            return cX.bigint;
          case "symbol":
            return cX.symbol;
          case "object":
            return Array.isArray(XX) ? cX.array : null === XX ? cX.null : XX.then && "function" === typeof XX.then && XX.catch && "function" === typeof XX.catch ? cX.promise : "undefined" !== typeof Map && XX instanceof Map ? cX.map : "undefined" !== typeof Set && XX instanceof Set ? cX.set : "undefined" !== typeof Date && XX instanceof Date ? cX.date : cX.object;
          default:
            return cX.unknown
        }
      },
      hX = oX.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class PX extends Error {
      constructor(XX) {
        var RX;
        super(), RX = this, this.issues = [], this.addIssue = XX => {
          this.issues = [...this.issues, XX]
        }, this.addIssues = function() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          RX.issues = [...RX.issues, ...XX]
        };
        const CX = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, CX) : this.__proto__ = CX, this.name = "ZodError", this.issues = XX
      }
      get errors() {
        return this.issues
      }
      format(XX) {
        const RX = XX || function(XX) {
            return XX.message
          },
          CX = {
            _errors: []
          },
          fX = XX => {
            for (const aX of XX.issues)
              if ("invalid_union" === aX.code) aX.unionErrors.map(fX);
              else if ("invalid_return_type" === aX.code) fX(aX.returnTypeError);
            else if ("invalid_arguments" === aX.code) fX(aX.argumentsError);
            else if (0 === aX.path.length) CX._errors.push(RX(aX));
            else {
              let XX = CX,
                fX = 0;
              for (; fX < aX.path.length;) {
                const CX = aX.path[fX];
                fX === aX.path.length - 1 ? (XX[CX] = XX[CX] || {
                  _errors: []
                }, XX[CX]._errors.push(RX(aX))) : XX[CX] = XX[CX] || {
                  _errors: []
                }, XX = XX[CX], fX++
              }
            }
          };
        return fX(this), CX
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, oX.jsonStringifyReplacer, 2)
      }
      get yd() {
        return 0 === this.issues.length
      }
      flatten() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XX => XX.message;
        const RX = {},
          CX = [];
        for (const fX of this.issues) fX.path.length > 0 ? (RX[fX.path[0]] = RX[fX.path[0]] || [], RX[fX.path[0]].push(XX(fX))) : CX.push(XX(fX));
        return {
          formErrors: CX,
          fieldErrors: RX
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    PX.create = XX => new PX(XX);
    const GX = (XX, RX) => {
      let CX;
      switch (XX.code) {
        case hX.invalid_type:
          CX = XX.received === cX.undefined ? "Required" : `Expected ${XX.expected}, received ${XX.received}`;
          break;
        case hX.invalid_literal:
          CX = `Invalid literal value, expected ${JSON.stringify(XX.expected,oX.jsonStringifyReplacer)}`;
          break;
        case hX.unrecognized_keys:
          CX = `Unrecognized key(s) in object: ${oX.joinValues(XX.keys,", ")}`;
          break;
        case hX.invalid_union:
          CX = "Invalid input";
          break;
        case hX.invalid_union_discriminator:
          CX = `Invalid discriminator value. Expected ${oX.joinValues(XX.options)}`;
          break;
        case hX.invalid_enum_value:
          CX = `Invalid enum value. Expected ${oX.joinValues(XX.options)}, received '${XX.received}'`;
          break;
        case hX.invalid_arguments:
          CX = "Invalid function arguments";
          break;
        case hX.invalid_return_type:
          CX = "Invalid function return type";
          break;
        case hX.invalid_date:
          CX = "Invalid date";
          break;
        case hX.invalid_string:
          "object" === typeof XX.validation ? "includes" in XX.validation ? (CX = `Invalid input: must include "${XX.validation.includes}"`, "number" === typeof XX.validation.position && (CX = `${CX} at one or more positions greater than or equal to ${XX.validation.position}`)) : "startsWith" in XX.validation ? CX = `Invalid input: must start with "${XX.validation.startsWith}"` : "endsWith" in XX.validation ? CX = `Invalid input: must end with "${XX.validation.endsWith}"` : oX.assertNever(XX.validation) : CX = "regex" !== XX.validation ? `Invalid ${XX.validation}` : "Invalid";
          break;
        case hX.too_small:
          CX = "array" === XX.type ? `Array must contain ${XX.exact?"exactly":XX.inclusive?"at least":"more than"} ${XX.minimum} element(s)` : "string" === XX.type ? `String must contain ${XX.exact?"exactly":XX.inclusive?"at least":"over"} ${XX.minimum} character(s)` : "number" === XX.type ? `Number must be ${XX.exact?"exactly equal to ":XX.inclusive?"greater than or equal to ":"greater than "}${XX.minimum}` : "date" === XX.type ? `Date must be ${XX.exact?"exactly equal to ":XX.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(XX.minimum))}` : "Invalid input";
          break;
        case hX.too_big:
          CX = "array" === XX.type ? `Array must contain ${XX.exact?"exactly":XX.inclusive?"at most":"less than"} ${XX.maximum} element(s)` : "string" === XX.type ? `String must contain ${XX.exact?"exactly":XX.inclusive?"at most":"under"} ${XX.maximum} character(s)` : "number" === XX.type ? `Number must be ${XX.exact?"exactly":XX.inclusive?"less than or equal to":"less than"} ${XX.maximum}` : "bigint" === XX.type ? `BigInt must be ${XX.exact?"exactly":XX.inclusive?"less than or equal to":"less than"} ${XX.maximum}` : "date" === XX.type ? `Date must be ${XX.exact?"exactly":XX.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(XX.maximum))}` : "Invalid input";
          break;
        case hX.custom:
          CX = "Invalid input";
          break;
        case hX.invalid_intersection_types:
          CX = "Intersection results could not be merged";
          break;
        case hX.not_multiple_of:
          CX = `Number must be a multiple of ${XX.multipleOf}`;
          break;
        case hX.not_finite:
          CX = "Number must be finite";
          break;
        default:
          CX = RX.defaultError, oX.assertNever(XX)
      }
      return {
        message: CX
      }
    };
    let NX = GX;

    function eX() {
      return NX
    }
    const bX = XX => {
      const {
        data: RX,
        path: CX,
        errorMaps: fX,
        issueData: aX
      } = XX, nX = [...CX, ...aX.path || []], AX = {
        ...aX,
        path: nX
      };
      let oX = "";
      const iX = fX.filter((XX => !!XX)).slice().reverse();
      for (const LX of iX) oX = LX(AX, {
        data: RX,
        defaultError: oX
      }).message;
      return {
        ...aX,
        path: nX,
        message: aX.message || oX
      }
    };

    function QX(XX, RX) {
      const CX = bX({
        issueData: RX,
        data: XX.data,
        path: XX.path,
        errorMaps: [XX.common.contextualErrorMap, XX.schemaErrorMap, eX(), GX].filter((XX => !!XX))
      });
      XX.common.issues.push(CX)
    }
    class TX {
      constructor() {
        this.value = "valid"
      }
      fN() {
        "valid" === this.value && (this.value = "fN")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(XX, RX) {
        const CX = [];
        for (const fX of RX) {
          if ("aborted" === fX.status) return uX;
          "fN" === fX.status && XX.fN(), CX.push(fX.value)
        }
        return {
          status: XX.value,
          value: CX
        }
      }
      static async mergeObjectAsync(XX, RX) {
        const CX = [];
        for (const fX of RX) CX.push({
          key: await fX.key,
          value: await fX.value
        });
        return TX.mergeObjectSync(XX, CX)
      }
      static mergeObjectSync(XX, RX) {
        const CX = {};
        for (const fX of RX) {
          const {
            key: RX,
            value: aX
          } = fX;
          if ("aborted" === RX.status) return uX;
          if ("aborted" === aX.status) return uX;
          "fN" === RX.status && XX.fN(), "fN" === aX.status && XX.fN(), "__proto__" === RX.value || "undefined" === typeof aX.value && !fX.alwaysSet || (CX[RX.value] = aX.value)
        }
        return {
          status: XX.value,
          value: CX
        }
      }
    }
    const uX = Object.freeze({
        status: "aborted"
      }),
      jX = XX => ({
        status: "fN",
        value: XX
      }),
      SX = XX => ({
        status: "valid",
        value: XX
      }),
      zX = XX => "aborted" === XX.status,
      WX = XX => "fN" === XX.status,
      ZX = XX => "valid" === XX.status,
      JX = XX => "undefined" !== typeof Promise && XX instanceof Promise;
    var pX;
    ! function(XX) {
      XX.errToObj = XX => "string" === typeof XX ? {
        message: XX
      } : XX || {}, XX.toString = XX => "string" === typeof XX ? XX : null === XX || void 0 === XX ? void 0 : XX.message
    }(pX || (pX = {}));
    class BX {
      constructor(XX, RX, CX, fX) {
        this._cachedPath = [], this.parent = XX, this.data = RX, this._path = CX, this._key = fX
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const VX = (XX, RX) => {
      if (ZX(RX)) return {
        success: !0,
        data: RX.value
      };
      if (!XX.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const RX = new PX(XX.common.issues);
          return this._error = RX, this._error
        }
      }
    };

    function MX(XX) {
      if (!XX) return {};
      const {
        errorMap: RX,
        invalid_type_error: CX,
        required_error: fX,
        description: aX
      } = XX;
      if (RX && (CX || fX)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (RX) return {
        errorMap: RX,
        description: aX
      };
      return {
        errorMap: (XX, RX) => "invalid_type" !== XX.code ? {
          message: RX.defaultError
        } : "undefined" === typeof RX.data ? {
          message: null !== fX && void 0 !== fX ? fX : RX.defaultError
        } : {
          message: null !== CX && void 0 !== CX ? CX : RX.defaultError
        },
        description: aX
      }
    }
    class UX {
      constructor(XX) {
        this.spa = this.safeParseAsync, this._def = XX, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(XX) {
        return dX(XX.data)
      }
      _getOrReturnCtx(XX, RX) {
        return RX || {
          common: XX.parent.common,
          data: XX.data,
          parsedType: dX(XX.data),
          schemaErrorMap: this._def.errorMap,
          path: XX.path,
          parent: XX.parent
        }
      }
      _processInputParams(XX) {
        return {
          status: new TX,
          ctx: {
            common: XX.parent.common,
            data: XX.data,
            parsedType: dX(XX.data),
            schemaErrorMap: this._def.errorMap,
            path: XX.path,
            parent: XX.parent
          }
        }
      }
      _parseSync(XX) {
        const RX = this._parse(XX);
        if (JX(RX)) throw new Error("Synchronous parse encountered promise.");
        return RX
      }
      _parseAsync(XX) {
        const RX = this._parse(XX);
        return Promise.resolve(RX)
      }
      parse(XX, RX) {
        const CX = this.safeParse(XX, RX);
        if (CX.success) return CX.data;
        throw CX.error
      }
      safeParse(XX, RX) {
        var CX;
        const fX = {
            common: {
              issues: [],
              async: null !== (CX = null === RX || void 0 === RX ? void 0 : RX.async) && void 0 !== CX && CX,
              contextualErrorMap: null === RX || void 0 === RX ? void 0 : RX.errorMap
            },
            path: (null === RX || void 0 === RX ? void 0 : RX.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: XX,
            parsedType: dX(XX)
          },
          aX = this._parseSync({
            data: XX,
            path: fX.path,
            parent: fX
          });
        return VX(fX, aX)
      }
      async parseAsync(XX, RX) {
        const CX = await this.safeParseAsync(XX, RX);
        if (CX.success) return CX.data;
        throw CX.error
      }
      async safeParseAsync(XX, RX) {
        const CX = {
            common: {
              issues: [],
              contextualErrorMap: null === RX || void 0 === RX ? void 0 : RX.errorMap,
              async: !0
            },
            path: (null === RX || void 0 === RX ? void 0 : RX.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: XX,
            parsedType: dX(XX)
          },
          fX = this._parse({
            data: XX,
            path: CX.path,
            parent: CX
          }),
          aX = await (JX(fX) ? fX : Promise.resolve(fX));
        return VX(CX, aX)
      }
      refine(XX, RX) {
        const CX = XX => "string" === typeof RX || "undefined" === typeof RX ? {
          message: RX
        } : "function" === typeof RX ? RX(XX) : RX;
        return this._refinement(((RX, fX) => {
          const aX = XX(RX),
            nX = () => fX.addIssue({
              code: hX.custom,
              ...CX(RX)
            });
          return "undefined" !== typeof Promise && aX instanceof Promise ? aX.then((XX => !!XX || (nX(), !1))) : !!aX || (nX(), !1)
        }))
      }
      refinement(XX, RX) {
        return this._refinement(((CX, fX) => !!XX(CX) || (fX.addIssue("function" === typeof RX ? RX(CX, fX) : RX), !1)))
      }
      _refinement(XX) {
        return new uR({
          schema: this,
          typeName: FR.ZodEffects,
          effect: {
            type: "refinement",
            refinement: XX
          }
        })
      }
      superRefine(XX) {
        return this._refinement(XX)
      }
      optional() {
        return jR.create(this, this._def)
      }
      nullable() {
        return SR.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return RR.create(this, this._def)
      }
      promise() {
        return TR.create(this, this._def)
      }
      or(XX) {
        return aR.create([this, XX], this._def)
      }
      and(XX) {
        return iR.create(this, XX, this._def)
      }
      transform(XX) {
        return new uR({
          ...MX(this._def),
          schema: this,
          typeName: FR.ZodEffects,
          effect: {
            type: "transform",
            transform: XX
          }
        })
      }
      default (XX) {
        const RX = "function" === typeof XX ? XX : () => XX;
        return new zR({
          ...MX(this._def),
          innerType: this,
          defaultValue: RX,
          typeName: FR.ZodDefault
        })
      }
      brand() {
        return new pR({
          typeName: FR.ZodBranded,
          type: this,
          ...MX(this._def)
        })
      } catch (XX) {
        const RX = "function" === typeof XX ? XX : () => XX;
        return new WR({
          ...MX(this._def),
          innerType: this,
          catchValue: RX,
          typeName: FR.ZodCatch
        })
      }
      describe(XX) {
        return new(0, this.constructor)({
          ...this._def,
          description: XX
        })
      }
      pipe(XX) {
        return BR.create(this, XX)
      }
      readonly() {
        return VR.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const FX = /^c[^\s-]{8,}$/i,
      xX = /^[a-z][a-z0-9]*$/,
      yX = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      kX = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      mX = /^(?!\.)(?!.*\.\.)([A-Z0-9_+-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let vX;
    const KX = /^(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))$/,
      qX = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/;
    class lX extends UX {
      _parse(XX) {
        this._def.coerce && (XX.data = String(XX.data));
        if (this._getType(XX) !== cX.string) {
          const RX = this._getOrReturnCtx(XX);
          return QX(RX, {
            code: hX.invalid_type,
            expected: cX.string,
            received: RX.parsedType
          }), uX
        }
        const RX = new TX;
        let CX;
        for (const iX of this._def.checks)
          if ("min" === iX.kind) XX.data.length < iX.value && (CX = this._getOrReturnCtx(XX, CX), QX(CX, {
            code: hX.too_small,
            minimum: iX.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: iX.message
          }), RX.fN());
          else if ("max" === iX.kind) XX.data.length > iX.value && (CX = this._getOrReturnCtx(XX, CX), QX(CX, {
          code: hX.too_big,
          maximum: iX.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: iX.message
        }), RX.fN());
        else if ("length" === iX.kind) {
          const fX = XX.data.length > iX.value,
            aX = XX.data.length < iX.value;
          (fX || aX) && (CX = this._getOrReturnCtx(XX, CX), fX ? QX(CX, {
            code: hX.too_big,
            maximum: iX.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: iX.message
          }) : aX && QX(CX, {
            code: hX.too_small,
            minimum: iX.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: iX.message
          }), RX.fN())
        } else if ("email" === iX.kind) mX.test(XX.data) || (CX = this._getOrReturnCtx(XX, CX), QX(CX, {
          validation: "email",
          code: hX.invalid_string,
          message: iX.message
        }), RX.fN());
        else if ("emoji" === iX.kind) vX || (vX = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), vX.test(XX.data) || (CX = this._getOrReturnCtx(XX, CX), QX(CX, {
          validation: "emoji",
          code: hX.invalid_string,
          message: iX.message
        }), RX.fN());
        else if ("uuid" === iX.kind) kX.test(XX.data) || (CX = this._getOrReturnCtx(XX, CX), QX(CX, {
          validation: "uuid",
          code: hX.invalid_string,
          message: iX.message
        }), RX.fN());
        else if ("cuid" === iX.kind) FX.test(XX.data) || (CX = this._getOrReturnCtx(XX, CX), QX(CX, {
          validation: "cuid",
          code: hX.invalid_string,
          message: iX.message
        }), RX.fN());
        else if ("cuid2" === iX.kind) xX.test(XX.data) || (CX = this._getOrReturnCtx(XX, CX), QX(CX, {
          validation: "cuid2",
          code: hX.invalid_string,
          message: iX.message
        }), RX.fN());
        else if ("ulid" === iX.kind) yX.test(XX.data) || (CX = this._getOrReturnCtx(XX, CX), QX(CX, {
          validation: "ulid",
          code: hX.invalid_string,
          message: iX.message
        }), RX.fN());
        else if ("url" === iX.kind) try {
          new URL(XX.data)
        } catch (AX) {
          CX = this._getOrReturnCtx(XX, CX), QX(CX, {
            validation: "url",
            code: hX.invalid_string,
            message: iX.message
          }), RX.fN()
        } else if ("regex" === iX.kind) {
          iX.regex.lastIndex = 0;
          iX.regex.test(XX.data) || (CX = this._getOrReturnCtx(XX, CX), QX(CX, {
            validation: "regex",
            code: hX.invalid_string,
            message: iX.message
          }), RX.fN())
        } else if ("trim" === iX.kind) XX.data = XX.data.trim();
        else if ("includes" === iX.kind) XX.data.includes(iX.value, iX.position) || (CX = this._getOrReturnCtx(XX, CX), QX(CX, {
          code: hX.invalid_string,
          validation: {
            includes: iX.value,
            position: iX.position
          },
          message: iX.message
        }), RX.fN());
        else if ("toLowerCase" === iX.kind) XX.data = XX.data.toLowerCase();
        else if ("toUpperCase" === iX.kind) XX.data = XX.data.toUpperCase();
        else if ("startsWith" === iX.kind) XX.data.startsWith(iX.value) || (CX = this._getOrReturnCtx(XX, CX), QX(CX, {
          code: hX.invalid_string,
          validation: {
            startsWith: iX.value
          },
          message: iX.message
        }), RX.fN());
        else if ("endsWith" === iX.kind) XX.data.endsWith(iX.value) || (CX = this._getOrReturnCtx(XX, CX), QX(CX, {
          code: hX.invalid_string,
          validation: {
            endsWith: iX.value
          },
          message: iX.message
        }), RX.fN());
        else if ("datetime" === iX.kind) {
          ((nX = iX).precision ? nX.offset ? new RegExp(`^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{${nX.precision}}(([+-]\\d{2}(:?\\d{2})?)|Z)$`) : new RegExp(`^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{${nX.precision}}Z$`) : 0 === nX.precision ? nX.offset ? new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(([+-]\\d{2}(:?\\d{2})?)|Z)$") : new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}Z$") : nX.offset ? new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?(([+-]\\d{2}(:?\\d{2})?)|Z)$") : new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$")).test(XX.data) || (CX = this._getOrReturnCtx(XX, CX), QX(CX, {
            code: hX.invalid_string,
            validation: "datetime",
            message: iX.message
          }), RX.fN())
        } else "ip" === iX.kind ? (fX = XX.data, ("v4" !== (aX = iX.version) && aX || !KX.test(fX)) && ("v6" !== aX && aX || !qX.test(fX)) && (CX = this._getOrReturnCtx(XX, CX), QX(CX, {
          validation: "ip",
          code: hX.invalid_string,
          message: iX.message
        }), RX.fN())) : oX.assertNever(iX);
        var fX, aX, nX;
        return {
          status: RX.value,
          value: XX.data
        }
      }
      _regex(XX, RX, CX) {
        return this.refinement((RX => XX.test(RX)), {
          validation: RX,
          code: hX.invalid_string,
          ...pX.errToObj(CX)
        })
      }
      _addCheck(XX) {
        return new lX({
          ...this._def,
          checks: [...this._def.checks, XX]
        })
      }
      email(XX) {
        return this._addCheck({
          kind: "email",
          ...pX.errToObj(XX)
        })
      }
      url(XX) {
        return this._addCheck({
          kind: "url",
          ...pX.errToObj(XX)
        })
      }
      emoji(XX) {
        return this._addCheck({
          kind: "emoji",
          ...pX.errToObj(XX)
        })
      }
      uuid(XX) {
        return this._addCheck({
          kind: "uuid",
          ...pX.errToObj(XX)
        })
      }
      cuid(XX) {
        return this._addCheck({
          kind: "cuid",
          ...pX.errToObj(XX)
        })
      }
      cuid2(XX) {
        return this._addCheck({
          kind: "cuid2",
          ...pX.errToObj(XX)
        })
      }
      ulid(XX) {
        return this._addCheck({
          kind: "ulid",
          ...pX.errToObj(XX)
        })
      }
      ip(XX) {
        return this._addCheck({
          kind: "ip",
          ...pX.errToObj(XX)
        })
      }
      datetime(XX) {
        var RX;
        return "string" === typeof XX ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          message: XX
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === XX || void 0 === XX ? void 0 : XX.precision) ? null : null === XX || void 0 === XX ? void 0 : XX.precision,
          offset: null !== (RX = null === XX || void 0 === XX ? void 0 : XX.offset) && void 0 !== RX && RX,
          ...pX.errToObj(null === XX || void 0 === XX ? void 0 : XX.message)
        })
      }
      regex(XX, RX) {
        return this._addCheck({
          kind: "regex",
          regex: XX,
          ...pX.errToObj(RX)
        })
      }
      includes(XX, RX) {
        return this._addCheck({
          kind: "includes",
          value: XX,
          position: null === RX || void 0 === RX ? void 0 : RX.position,
          ...pX.errToObj(null === RX || void 0 === RX ? void 0 : RX.message)
        })
      }
      startsWith(XX, RX) {
        return this._addCheck({
          kind: "startsWith",
          value: XX,
          ...pX.errToObj(RX)
        })
      }
      endsWith(XX, RX) {
        return this._addCheck({
          kind: "endsWith",
          value: XX,
          ...pX.errToObj(RX)
        })
      }
      min(XX, RX) {
        return this._addCheck({
          kind: "min",
          value: XX,
          ...pX.errToObj(RX)
        })
      }
      max(XX, RX) {
        return this._addCheck({
          kind: "max",
          value: XX,
          ...pX.errToObj(RX)
        })
      }
      length(XX, RX) {
        return this._addCheck({
          kind: "length",
          value: XX,
          ...pX.errToObj(RX)
        })
      }
      nonempty(XX) {
        return this.min(1, pX.errToObj(XX))
      }
      trim() {
        return new lX({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new lX({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new lX({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((XX => "datetime" === XX.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((XX => "email" === XX.kind))
      }
      get isURL() {
        return !!this._def.checks.find((XX => "url" === XX.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((XX => "emoji" === XX.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((XX => "uuid" === XX.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((XX => "cuid" === XX.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((XX => "cuid2" === XX.kind))
      }
      get isULID() {
        return !!this._def.checks.find((XX => "ulid" === XX.kind))
      }
      get isIP() {
        return !!this._def.checks.find((XX => "ip" === XX.kind))
      }
      get minLength() {
        let XX = null;
        for (const RX of this._def.checks) "min" === RX.kind && (null === XX || RX.value > XX) && (XX = RX.value);
        return XX
      }
      get maxLength() {
        let XX = null;
        for (const RX of this._def.checks) "max" === RX.kind && (null === XX || RX.value < XX) && (XX = RX.value);
        return XX
      }
    }

    function YX(XX, RX) {
      const CX = (XX.toString().split(".")[1] || "").length,
        fX = (RX.toString().split(".")[1] || "").length,
        aX = CX > fX ? CX : fX;
      return parseInt(XX.toFixed(aX).replace(".", "")) % parseInt(RX.toFixed(aX).replace(".", "")) / Math.pow(10, aX)
    }
    lX.create = XX => {
      var RX;
      return new lX({
        checks: [],
        typeName: FR.ZodString,
        coerce: null !== (RX = null === XX || void 0 === XX ? void 0 : XX.coerce) && void 0 !== RX && RX,
        ...MX(XX)
      })
    };
    class DX extends UX {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(XX) {
        this._def.coerce && (XX.data = Number(XX.data));
        if (this._getType(XX) !== cX.number) {
          const RX = this._getOrReturnCtx(XX);
          return QX(RX, {
            code: hX.invalid_type,
            expected: cX.number,
            received: RX.parsedType
          }), uX
        }
        let RX;
        const CX = new TX;
        for (const fX of this._def.checks)
          if ("int" === fX.kind) oX.isInteger(XX.data) || (RX = this._getOrReturnCtx(XX, RX), QX(RX, {
            code: hX.invalid_type,
            expected: "integer",
            received: "float",
            message: fX.message
          }), CX.fN());
          else if ("min" === fX.kind) {
          (fX.inclusive ? XX.data < fX.value : XX.data <= fX.value) && (RX = this._getOrReturnCtx(XX, RX), QX(RX, {
            code: hX.too_small,
            minimum: fX.value,
            type: "number",
            inclusive: fX.inclusive,
            exact: !1,
            message: fX.message
          }), CX.fN())
        } else if ("max" === fX.kind) {
          (fX.inclusive ? XX.data > fX.value : XX.data >= fX.value) && (RX = this._getOrReturnCtx(XX, RX), QX(RX, {
            code: hX.too_big,
            maximum: fX.value,
            type: "number",
            inclusive: fX.inclusive,
            exact: !1,
            message: fX.message
          }), CX.fN())
        } else "multipleOf" === fX.kind ? 0 !== YX(XX.data, fX.value) && (RX = this._getOrReturnCtx(XX, RX), QX(RX, {
          code: hX.not_multiple_of,
          multipleOf: fX.value,
          message: fX.message
        }), CX.fN()) : "finite" === fX.kind ? Number.isFinite(XX.data) || (RX = this._getOrReturnCtx(XX, RX), QX(RX, {
          code: hX.not_finite,
          message: fX.message
        }), CX.fN()) : oX.assertNever(fX);
        return {
          status: CX.value,
          value: XX.data
        }
      }
      gte(XX, RX) {
        return this.setLimit("min", XX, !0, pX.toString(RX))
      }
      gt(XX, RX) {
        return this.setLimit("min", XX, !1, pX.toString(RX))
      }
      lte(XX, RX) {
        return this.setLimit("max", XX, !0, pX.toString(RX))
      }
      lt(XX, RX) {
        return this.setLimit("max", XX, !1, pX.toString(RX))
      }
      setLimit(XX, RX, CX, fX) {
        return new DX({
          ...this._def,
          checks: [...this._def.checks, {
            kind: XX,
            value: RX,
            inclusive: CX,
            message: pX.toString(fX)
          }]
        })
      }
      _addCheck(XX) {
        return new DX({
          ...this._def,
          checks: [...this._def.checks, XX]
        })
      }
      int(XX) {
        return this._addCheck({
          kind: "int",
          message: pX.toString(XX)
        })
      }
      positive(XX) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: pX.toString(XX)
        })
      }
      negative(XX) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: pX.toString(XX)
        })
      }
      nonpositive(XX) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: pX.toString(XX)
        })
      }
      nonnegative(XX) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: pX.toString(XX)
        })
      }
      multipleOf(XX, RX) {
        return this._addCheck({
          kind: "multipleOf",
          value: XX,
          message: pX.toString(RX)
        })
      }
      finite(XX) {
        return this._addCheck({
          kind: "finite",
          message: pX.toString(XX)
        })
      }
      safe(XX) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: pX.toString(XX)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: pX.toString(XX)
        })
      }
      get minValue() {
        let XX = null;
        for (const RX of this._def.checks) "min" === RX.kind && (null === XX || RX.value > XX) && (XX = RX.value);
        return XX
      }
      get maxValue() {
        let XX = null;
        for (const RX of this._def.checks) "max" === RX.kind && (null === XX || RX.value < XX) && (XX = RX.value);
        return XX
      }
      get isInt() {
        return !!this._def.checks.find((XX => "int" === XX.kind || "multipleOf" === XX.kind && oX.isInteger(XX.value)))
      }
      get isFinite() {
        let XX = null,
          RX = null;
        for (const CX of this._def.checks) {
          if ("finite" === CX.kind || "int" === CX.kind || "multipleOf" === CX.kind) return !0;
          "min" === CX.kind ? (null === RX || CX.value > RX) && (RX = CX.value) : "max" === CX.kind && (null === XX || CX.value < XX) && (XX = CX.value)
        }
        return Number.isFinite(RX) && Number.isFinite(XX)
      }
    }
    DX.create = XX => new DX({
      checks: [],
      typeName: FR.ZodNumber,
      coerce: (null === XX || void 0 === XX ? void 0 : XX.coerce) || !1,
      ...MX(XX)
    });
    class IX extends UX {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(XX) {
        this._def.coerce && (XX.data = BigInt(XX.data));
        if (this._getType(XX) !== cX.bigint) {
          const RX = this._getOrReturnCtx(XX);
          return QX(RX, {
            code: hX.invalid_type,
            expected: cX.bigint,
            received: RX.parsedType
          }), uX
        }
        let RX;
        const CX = new TX;
        for (const fX of this._def.checks)
          if ("min" === fX.kind) {
            (fX.inclusive ? XX.data < fX.value : XX.data <= fX.value) && (RX = this._getOrReturnCtx(XX, RX), QX(RX, {
              code: hX.too_small,
              type: "bigint",
              minimum: fX.value,
              inclusive: fX.inclusive,
              message: fX.message
            }), CX.fN())
          } else if ("max" === fX.kind) {
          (fX.inclusive ? XX.data > fX.value : XX.data >= fX.value) && (RX = this._getOrReturnCtx(XX, RX), QX(RX, {
            code: hX.too_big,
            type: "bigint",
            maximum: fX.value,
            inclusive: fX.inclusive,
            message: fX.message
          }), CX.fN())
        } else "multipleOf" === fX.kind ? XX.data % fX.value !== BigInt(0) && (RX = this._getOrReturnCtx(XX, RX), QX(RX, {
          code: hX.not_multiple_of,
          multipleOf: fX.value,
          message: fX.message
        }), CX.fN()) : oX.assertNever(fX);
        return {
          status: CX.value,
          value: XX.data
        }
      }
      gte(XX, RX) {
        return this.setLimit("min", XX, !0, pX.toString(RX))
      }
      gt(XX, RX) {
        return this.setLimit("min", XX, !1, pX.toString(RX))
      }
      lte(XX, RX) {
        return this.setLimit("max", XX, !0, pX.toString(RX))
      }
      lt(XX, RX) {
        return this.setLimit("max", XX, !1, pX.toString(RX))
      }
      setLimit(XX, RX, CX, fX) {
        return new IX({
          ...this._def,
          checks: [...this._def.checks, {
            kind: XX,
            value: RX,
            inclusive: CX,
            message: pX.toString(fX)
          }]
        })
      }
      _addCheck(XX) {
        return new IX({
          ...this._def,
          checks: [...this._def.checks, XX]
        })
      }
      positive(XX) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: pX.toString(XX)
        })
      }
      negative(XX) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: pX.toString(XX)
        })
      }
      nonpositive(XX) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: pX.toString(XX)
        })
      }
      nonnegative(XX) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: pX.toString(XX)
        })
      }
      multipleOf(XX, RX) {
        return this._addCheck({
          kind: "multipleOf",
          value: XX,
          message: pX.toString(RX)
        })
      }
      get minValue() {
        let XX = null;
        for (const RX of this._def.checks) "min" === RX.kind && (null === XX || RX.value > XX) && (XX = RX.value);
        return XX
      }
      get maxValue() {
        let XX = null;
        for (const RX of this._def.checks) "max" === RX.kind && (null === XX || RX.value < XX) && (XX = RX.value);
        return XX
      }
    }
    IX.create = XX => {
      var RX;
      return new IX({
        checks: [],
        typeName: FR.ZodBigInt,
        coerce: null !== (RX = null === XX || void 0 === XX ? void 0 : XX.coerce) && void 0 !== RX && RX,
        ...MX(XX)
      })
    };
    class wX extends UX {
      _parse(XX) {
        this._def.coerce && (XX.data = Boolean(XX.data));
        if (this._getType(XX) !== cX.boolean) {
          const RX = this._getOrReturnCtx(XX);
          return QX(RX, {
            code: hX.invalid_type,
            expected: cX.boolean,
            received: RX.parsedType
          }), uX
        }
        return SX(XX.data)
      }
    }
    wX.create = XX => new wX({
      typeName: FR.ZodBoolean,
      coerce: (null === XX || void 0 === XX ? void 0 : XX.coerce) || !1,
      ...MX(XX)
    });
    class HX extends UX {
      _parse(XX) {
        this._def.coerce && (XX.data = new Date(XX.data));
        if (this._getType(XX) !== cX.date) {
          const RX = this._getOrReturnCtx(XX);
          return QX(RX, {
            code: hX.invalid_type,
            expected: cX.date,
            received: RX.parsedType
          }), uX
        }
        if (isNaN(XX.data.getTime())) {
          return QX(this._getOrReturnCtx(XX), {
            code: hX.invalid_date
          }), uX
        }
        const RX = new TX;
        let CX;
        for (const fX of this._def.checks) "min" === fX.kind ? XX.data.getTime() < fX.value && (CX = this._getOrReturnCtx(XX, CX), QX(CX, {
          code: hX.too_small,
          message: fX.message,
          inclusive: !0,
          exact: !1,
          minimum: fX.value,
          type: "date"
        }), RX.fN()) : "max" === fX.kind ? XX.data.getTime() > fX.value && (CX = this._getOrReturnCtx(XX, CX), QX(CX, {
          code: hX.too_big,
          message: fX.message,
          inclusive: !0,
          exact: !1,
          maximum: fX.value,
          type: "date"
        }), RX.fN()) : oX.assertNever(fX);
        return {
          status: RX.value,
          value: new Date(XX.data.getTime())
        }
      }
      _addCheck(XX) {
        return new HX({
          ...this._def,
          checks: [...this._def.checks, XX]
        })
      }
      min(XX, RX) {
        return this._addCheck({
          kind: "min",
          value: XX.getTime(),
          message: pX.toString(RX)
        })
      }
      max(XX, RX) {
        return this._addCheck({
          kind: "max",
          value: XX.getTime(),
          message: pX.toString(RX)
        })
      }
      get minDate() {
        let XX = null;
        for (const RX of this._def.checks) "min" === RX.kind && (null === XX || RX.value > XX) && (XX = RX.value);
        return null != XX ? new Date(XX) : null
      }
      get maxDate() {
        let XX = null;
        for (const RX of this._def.checks) "max" === RX.kind && (null === XX || RX.value < XX) && (XX = RX.value);
        return null != XX ? new Date(XX) : null
      }
    }
    HX.create = XX => new HX({
      checks: [],
      coerce: (null === XX || void 0 === XX ? void 0 : XX.coerce) || !1,
      typeName: FR.ZodDate,
      ...MX(XX)
    });
    class sX extends UX {
      _parse(XX) {
        if (this._getType(XX) !== cX.symbol) {
          const RX = this._getOrReturnCtx(XX);
          return QX(RX, {
            code: hX.invalid_type,
            expected: cX.symbol,
            received: RX.parsedType
          }), uX
        }
        return SX(XX.data)
      }
    }
    sX.create = XX => new sX({
      typeName: FR.ZodSymbol,
      ...MX(XX)
    });
    class OX extends UX {
      _parse(XX) {
        if (this._getType(XX) !== cX.undefined) {
          const RX = this._getOrReturnCtx(XX);
          return QX(RX, {
            code: hX.invalid_type,
            expected: cX.undefined,
            received: RX.parsedType
          }), uX
        }
        return SX(XX.data)
      }
    }
    OX.create = XX => new OX({
      typeName: FR.ZodUndefined,
      ...MX(XX)
    });
    class gX extends UX {
      _parse(XX) {
        if (this._getType(XX) !== cX.null) {
          const RX = this._getOrReturnCtx(XX);
          return QX(RX, {
            code: hX.invalid_type,
            expected: cX.null,
            received: RX.parsedType
          }), uX
        }
        return SX(XX.data)
      }
    }
    gX.create = XX => new gX({
      typeName: FR.ZodNull,
      ...MX(XX)
    });
    class EX extends UX {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(XX) {
        return SX(XX.data)
      }
    }
    EX.create = XX => new EX({
      typeName: FR.ZodAny,
      ...MX(XX)
    });
    class tX extends UX {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(XX) {
        return SX(XX.data)
      }
    }
    tX.create = XX => new tX({
      typeName: FR.ZodUnknown,
      ...MX(XX)
    });
    class rX extends UX {
      _parse(XX) {
        const RX = this._getOrReturnCtx(XX);
        return QX(RX, {
          code: hX.invalid_type,
          expected: cX.never,
          received: RX.parsedType
        }), uX
      }
    }
    rX.create = XX => new rX({
      typeName: FR.ZodNever,
      ...MX(XX)
    });
    class XR extends UX {
      _parse(XX) {
        if (this._getType(XX) !== cX.undefined) {
          const RX = this._getOrReturnCtx(XX);
          return QX(RX, {
            code: hX.invalid_type,
            expected: cX.void,
            received: RX.parsedType
          }), uX
        }
        return SX(XX.data)
      }
    }
    XR.create = XX => new XR({
      typeName: FR.ZodVoid,
      ...MX(XX)
    });
    class RR extends UX {
      _parse(XX) {
        const {
          ctx: RX,
          status: CX
        } = this._processInputParams(XX), fX = this._def;
        if (RX.parsedType !== cX.array) return QX(RX, {
          code: hX.invalid_type,
          expected: cX.array,
          received: RX.parsedType
        }), uX;
        if (null !== fX.exactLength) {
          const XX = RX.data.length > fX.exactLength.value,
            aX = RX.data.length < fX.exactLength.value;
          (XX || aX) && (QX(RX, {
            code: XX ? hX.too_big : hX.too_small,
            minimum: aX ? fX.exactLength.value : void 0,
            maximum: XX ? fX.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: fX.exactLength.message
          }), CX.fN())
        }
        if (null !== fX.minLength && RX.data.length < fX.minLength.value && (QX(RX, {
            code: hX.too_small,
            minimum: fX.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: fX.minLength.message
          }), CX.fN()), null !== fX.maxLength && RX.data.length > fX.maxLength.value && (QX(RX, {
            code: hX.too_big,
            maximum: fX.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: fX.maxLength.message
          }), CX.fN()), RX.common.async) return Promise.all([...RX.data].map(((XX, CX) => fX.type._parseAsync(new BX(RX, XX, RX.path, CX))))).then((XX => TX.mergeArray(CX, XX)));
        const aX = [...RX.data].map(((XX, CX) => fX.type._parseSync(new BX(RX, XX, RX.path, CX))));
        return TX.mergeArray(CX, aX)
      }
      get element() {
        return this._def.type
      }
      min(XX, RX) {
        return new RR({
          ...this._def,
          minLength: {
            value: XX,
            message: pX.toString(RX)
          }
        })
      }
      max(XX, RX) {
        return new RR({
          ...this._def,
          maxLength: {
            value: XX,
            message: pX.toString(RX)
          }
        })
      }
      length(XX, RX) {
        return new RR({
          ...this._def,
          exactLength: {
            value: XX,
            message: pX.toString(RX)
          }
        })
      }
      nonempty(XX) {
        return this.min(1, XX)
      }
    }

    function CR(XX) {
      if (XX instanceof fR) {
        const RX = {};
        for (const CX in XX.shape) {
          const fX = XX.shape[CX];
          RX[CX] = jR.create(CR(fX))
        }
        return new fR({
          ...XX._def,
          shape: () => RX
        })
      }
      return XX instanceof RR ? new RR({
        ...XX._def,
        type: CR(XX.element)
      }) : XX instanceof jR ? jR.create(CR(XX.unwrap())) : XX instanceof SR ? SR.create(CR(XX.unwrap())) : XX instanceof LR ? LR.create(XX.items.map((XX => CR(XX)))) : XX
    }
    RR.create = (XX, RX) => new RR({
      type: XX,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: FR.ZodArray,
      ...MX(RX)
    });
    class fR extends UX {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const XX = this._def.shape(),
          RX = oX.objectKeys(XX);
        return this._cached = {
          shape: XX,
          keys: RX
        }
      }
      _parse(XX) {
        if (this._getType(XX) !== cX.object) {
          const RX = this._getOrReturnCtx(XX);
          return QX(RX, {
            code: hX.invalid_type,
            expected: cX.object,
            received: RX.parsedType
          }), uX
        }
        const {
          status: RX,
          ctx: CX
        } = this._processInputParams(XX), {
          shape: fX,
          keys: aX
        } = this._getCached(), nX = [];
        if (!(this._def.catchall instanceof rX && "strip" === this._def.unknownKeys))
          for (const oX in CX.data) aX.includes(oX) || nX.push(oX);
        const AX = [];
        for (const oX of aX) {
          const XX = fX[oX],
            RX = CX.data[oX];
          AX.push({
            key: {
              status: "valid",
              value: oX
            },
            value: XX._parse(new BX(CX, RX, CX.path, oX)),
            alwaysSet: oX in CX.data
          })
        }
        if (this._def.catchall instanceof rX) {
          const XX = this._def.unknownKeys;
          if ("passthrough" === XX)
            for (const RX of nX) AX.push({
              key: {
                status: "valid",
                value: RX
              },
              value: {
                status: "valid",
                value: CX.data[RX]
              }
            });
          else if ("strict" === XX) nX.length > 0 && (QX(CX, {
            code: hX.unrecognized_keys,
            keys: nX
          }), RX.fN());
          else if ("strip" !== XX) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const XX = this._def.catchall;
          for (const RX of nX) {
            const fX = CX.data[RX];
            AX.push({
              key: {
                status: "valid",
                value: RX
              },
              value: XX._parse(new BX(CX, fX, CX.path, RX)),
              alwaysSet: RX in CX.data
            })
          }
        }
        return CX.common.async ? Promise.resolve().then((async () => {
          const XX = [];
          for (const RX of AX) {
            const CX = await RX.key;
            XX.push({
              key: CX,
              value: await RX.value,
              alwaysSet: RX.alwaysSet
            })
          }
          return XX
        })).then((XX => TX.mergeObjectSync(RX, XX))) : TX.mergeObjectSync(RX, AX)
      }
      get shape() {
        return this._def.shape()
      }
      strict(XX) {
        return pX.errToObj, new fR({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== XX ? {
            errorMap: (RX, CX) => {
              var fX, aX, nX, AX;
              const oX = null !== (nX = null === (aX = (fX = this._def).errorMap) || void 0 === aX ? void 0 : aX.call(fX, RX, CX).message) && void 0 !== nX ? nX : CX.defaultError;
              return "unrecognized_keys" === RX.code ? {
                message: null !== (AX = pX.errToObj(XX).message) && void 0 !== AX ? AX : oX
              } : {
                message: oX
              }
            }
          } : {}
        })
      }
      strip() {
        return new fR({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new fR({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(XX) {
        return new fR({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...XX
          })
        })
      }
      merge(XX) {
        return new fR({
          unknownKeys: XX._def.unknownKeys,
          catchall: XX._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...XX._def.shape()
          }),
          typeName: FR.ZodObject
        })
      }
      setKey(XX, RX) {
        return this.augment({
          [XX]: RX
        })
      }
      catchall(XX) {
        return new fR({
          ...this._def,
          catchall: XX
        })
      }
      UP(XX) {
        const RX = {};
        return oX.objectKeys(XX).forEach((CX => {
          XX[CX] && this.shape[CX] && (RX[CX] = this.shape[CX])
        })), new fR({
          ...this._def,
          shape: () => RX
        })
      }
      omit(XX) {
        const RX = {};
        return oX.objectKeys(this.shape).forEach((CX => {
          XX[CX] || (RX[CX] = this.shape[CX])
        })), new fR({
          ...this._def,
          shape: () => RX
        })
      }
      deepPartial() {
        return CR(this)
      }
      partial(XX) {
        const RX = {};
        return oX.objectKeys(this.shape).forEach((CX => {
          const fX = this.shape[CX];
          XX && !XX[CX] ? RX[CX] = fX : RX[CX] = fX.optional()
        })), new fR({
          ...this._def,
          shape: () => RX
        })
      }
      required(XX) {
        const RX = {};
        return oX.objectKeys(this.shape).forEach((CX => {
          if (XX && !XX[CX]) RX[CX] = this.shape[CX];
          else {
            let XX = this.shape[CX];
            for (; XX instanceof jR;) XX = XX._def.innerType;
            RX[CX] = XX
          }
        })), new fR({
          ...this._def,
          shape: () => RX
        })
      }
      keyof() {
        return eR(oX.objectKeys(this.shape))
      }
    }
    fR.create = (XX, RX) => new fR({
      shape: () => XX,
      unknownKeys: "strip",
      catchall: rX.create(),
      typeName: FR.ZodObject,
      ...MX(RX)
    }), fR.strictCreate = (XX, RX) => new fR({
      shape: () => XX,
      unknownKeys: "strict",
      catchall: rX.create(),
      typeName: FR.ZodObject,
      ...MX(RX)
    }), fR.lazycreate = (XX, RX) => new fR({
      shape: XX,
      unknownKeys: "strip",
      catchall: rX.create(),
      typeName: FR.ZodObject,
      ...MX(RX)
    });
    class aR extends UX {
      _parse(XX) {
        const {
          ctx: RX
        } = this._processInputParams(XX), CX = this._def.options;
        if (RX.common.async) return Promise.all(CX.map((async XX => {
          const CX = {
            ...RX,
            common: {
              ...RX.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await XX._parseAsync({
              data: RX.data,
              path: RX.path,
              parent: CX
            }),
            ctx: CX
          }
        }))).then((function(XX) {
          for (const RX of XX)
            if ("valid" === RX.result.status) return RX.result;
          for (const fX of XX)
            if ("fN" === fX.result.status) return RX.common.issues.push(...fX.ctx.common.issues), fX.result;
          const CX = XX.map((XX => new PX(XX.ctx.common.issues)));
          return QX(RX, {
            code: hX.invalid_union,
            unionErrors: CX
          }), uX
        }));
        {
          let XX;
          const fX = [];
          for (const nX of CX) {
            const CX = {
                ...RX,
                common: {
                  ...RX.common,
                  issues: []
                },
                parent: null
              },
              aX = nX._parseSync({
                data: RX.data,
                path: RX.path,
                parent: CX
              });
            if ("valid" === aX.status) return aX;
            "fN" !== aX.status || XX || (XX = {
              result: aX,
              ctx: CX
            }), CX.common.issues.length && fX.push(CX.common.issues)
          }
          if (XX) return RX.common.issues.push(...XX.ctx.common.issues), XX.result;
          const aX = fX.map((XX => new PX(XX)));
          return QX(RX, {
            code: hX.invalid_union,
            unionErrors: aX
          }), uX
        }
      }
      get options() {
        return this._def.options
      }
    }
    aR.create = (XX, RX) => new aR({
      options: XX,
      typeName: FR.ZodUnion,
      ...MX(RX)
    });
    const nR = XX => XX instanceof GR ? nR(XX.schema) : XX instanceof uR ? nR(XX.innerType()) : XX instanceof NR ? [XX.value] : XX instanceof bR ? XX.options : XX instanceof QR ? Object.keys(XX.enum) : XX instanceof zR ? nR(XX._def.innerType) : XX instanceof OX ? [void 0] : XX instanceof gX ? [null] : null;
    class AR extends UX {
      _parse(XX) {
        const {
          ctx: RX
        } = this._processInputParams(XX);
        if (RX.parsedType !== cX.object) return QX(RX, {
          code: hX.invalid_type,
          expected: cX.object,
          received: RX.parsedType
        }), uX;
        const CX = this.discriminator,
          fX = RX.data[CX],
          aX = this.optionsMap.get(fX);
        return aX ? RX.common.async ? aX._parseAsync({
          data: RX.data,
          path: RX.path,
          parent: RX
        }) : aX._parseSync({
          data: RX.data,
          path: RX.path,
          parent: RX
        }) : (QX(RX, {
          code: hX.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [CX]
        }), uX)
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
      static create(XX, RX, CX) {
        const fX = new Map;
        for (const aX of RX) {
          const RX = nR(aX.shape[XX]);
          if (!RX) throw new Error(`A discriminator value for key \`${XX}\` could not be extracted from all schema options`);
          for (const CX of RX) {
            if (fX.has(CX)) throw new Error(`Discriminator property ${String(XX)} has duplicate value ${String(CX)}`);
            fX.set(CX, aX)
          }
        }
        return new AR({
          typeName: FR.ZodDiscriminatedUnion,
          discriminator: XX,
          options: RX,
          optionsMap: fX,
          ...MX(CX)
        })
      }
    }

    function oR(XX, RX) {
      const CX = dX(XX),
        fX = dX(RX);
      if (XX === RX) return {
        valid: !0,
        data: XX
      };
      if (CX === cX.object && fX === cX.object) {
        const CX = oX.objectKeys(RX),
          fX = oX.objectKeys(XX).filter((XX => -1 !== CX.indexOf(XX))),
          aX = {
            ...XX,
            ...RX
          };
        for (const nX of fX) {
          const CX = oR(XX[nX], RX[nX]);
          if (!CX.valid) return {
            valid: !1
          };
          aX[nX] = CX.data
        }
        return {
          valid: !0,
          data: aX
        }
      }
      if (CX === cX.array && fX === cX.array) {
        if (XX.length !== RX.length) return {
          valid: !1
        };
        const CX = [];
        for (let fX = 0; fX < XX.length; fX++) {
          const aX = oR(XX[fX], RX[fX]);
          if (!aX.valid) return {
            valid: !1
          };
          CX.push(aX.data)
        }
        return {
          valid: !0,
          data: CX
        }
      }
      return CX === cX.date && fX === cX.date && +XX === +RX ? {
        valid: !0,
        data: XX
      } : {
        valid: !1
      }
    }
    class iR extends UX {
      _parse(XX) {
        const {
          status: RX,
          ctx: CX
        } = this._processInputParams(XX), fX = (XX, fX) => {
          if (zX(XX) || zX(fX)) return uX;
          const aX = oR(XX.value, fX.value);
          return aX.valid ? ((WX(XX) || WX(fX)) && RX.fN(), {
            status: RX.value,
            value: aX.data
          }) : (QX(CX, {
            code: hX.invalid_intersection_types
          }), uX)
        };
        return CX.common.async ? Promise.all([this._def.left._parseAsync({
          data: CX.data,
          path: CX.path,
          parent: CX
        }), this._def.right._parseAsync({
          data: CX.data,
          path: CX.path,
          parent: CX
        })]).then((XX => {
          let [RX, CX] = XX;
          return fX(RX, CX)
        })) : fX(this._def.left._parseSync({
          data: CX.data,
          path: CX.path,
          parent: CX
        }), this._def.right._parseSync({
          data: CX.data,
          path: CX.path,
          parent: CX
        }))
      }
    }
    iR.create = (XX, RX, CX) => new iR({
      left: XX,
      right: RX,
      typeName: FR.ZodIntersection,
      ...MX(CX)
    });
    class LR extends UX {
      _parse(XX) {
        const {
          status: RX,
          ctx: CX
        } = this._processInputParams(XX);
        if (CX.parsedType !== cX.array) return QX(CX, {
          code: hX.invalid_type,
          expected: cX.array,
          received: CX.parsedType
        }), uX;
        if (CX.data.length < this._def.items.length) return QX(CX, {
          code: hX.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), uX;
        !this._def.rest && CX.data.length > this._def.items.length && (QX(CX, {
          code: hX.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), RX.fN());
        const fX = [...CX.data].map(((XX, RX) => {
          const fX = this._def.items[RX] || this._def.rest;
          return fX ? fX._parse(new BX(CX, XX, CX.path, RX)) : null
        })).filter((XX => !!XX));
        return CX.common.async ? Promise.all(fX).then((XX => TX.mergeArray(RX, XX))) : TX.mergeArray(RX, fX)
      }
      get items() {
        return this._def.items
      }
      rest(XX) {
        return new LR({
          ...this._def,
          rest: XX
        })
      }
    }
    LR.create = (XX, RX) => {
      if (!Array.isArray(XX)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new LR({
        items: XX,
        typeName: FR.ZodTuple,
        rest: null,
        ...MX(RX)
      })
    };
    class cR extends UX {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(XX) {
        const {
          status: RX,
          ctx: CX
        } = this._processInputParams(XX);
        if (CX.parsedType !== cX.object) return QX(CX, {
          code: hX.invalid_type,
          expected: cX.object,
          received: CX.parsedType
        }), uX;
        const fX = [],
          aX = this._def.keyType,
          nX = this._def.valueType;
        for (const AX in CX.data) fX.push({
          key: aX._parse(new BX(CX, AX, CX.path, AX)),
          value: nX._parse(new BX(CX, CX.data[AX], CX.path, AX))
        });
        return CX.common.async ? TX.mergeObjectAsync(RX, fX) : TX.mergeObjectSync(RX, fX)
      }
      get element() {
        return this._def.valueType
      }
      static create(XX, RX, CX) {
        return new cR(RX instanceof UX ? {
          keyType: XX,
          valueType: RX,
          typeName: FR.ZodRecord,
          ...MX(CX)
        } : {
          keyType: lX.create(),
          valueType: XX,
          typeName: FR.ZodRecord,
          ...MX(RX)
        })
      }
    }
    class dR extends UX {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(XX) {
        const {
          status: RX,
          ctx: CX
        } = this._processInputParams(XX);
        if (CX.parsedType !== cX.map) return QX(CX, {
          code: hX.invalid_type,
          expected: cX.map,
          received: CX.parsedType
        }), uX;
        const fX = this._def.keyType,
          aX = this._def.valueType,
          nX = [...CX.data.entries()].map(((XX, RX) => {
            let [nX, AX] = XX;
            return {
              key: fX._parse(new BX(CX, nX, CX.path, [RX, "key"])),
              value: aX._parse(new BX(CX, AX, CX.path, [RX, "value"]))
            }
          }));
        if (CX.common.async) {
          const XX = new Map;
          return Promise.resolve().then((async () => {
            for (const CX of nX) {
              const fX = await CX.key,
                aX = await CX.value;
              if ("aborted" === fX.status || "aborted" === aX.status) return uX;
              "fN" !== fX.status && "fN" !== aX.status || RX.fN(), XX.set(fX.value, aX.value)
            }
            return {
              status: RX.value,
              value: XX
            }
          }))
        } {
          const XX = new Map;
          for (const CX of nX) {
            const fX = CX.key,
              aX = CX.value;
            if ("aborted" === fX.status || "aborted" === aX.status) return uX;
            "fN" !== fX.status && "fN" !== aX.status || RX.fN(), XX.set(fX.value, aX.value)
          }
          return {
            status: RX.value,
            value: XX
          }
        }
      }
    }
    dR.create = (XX, RX, CX) => new dR({
      valueType: RX,
      keyType: XX,
      typeName: FR.ZodMap,
      ...MX(CX)
    });
    class hR extends UX {
      _parse(XX) {
        const {
          status: RX,
          ctx: CX
        } = this._processInputParams(XX);
        if (CX.parsedType !== cX.set) return QX(CX, {
          code: hX.invalid_type,
          expected: cX.set,
          received: CX.parsedType
        }), uX;
        const fX = this._def;
        null !== fX.minSize && CX.data.size < fX.minSize.value && (QX(CX, {
          code: hX.too_small,
          minimum: fX.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: fX.minSize.message
        }), RX.fN()), null !== fX.maxSize && CX.data.size > fX.maxSize.value && (QX(CX, {
          code: hX.too_big,
          maximum: fX.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: fX.maxSize.message
        }), RX.fN());
        const aX = this._def.valueType;

        function nX(XX) {
          const CX = new Set;
          for (const fX of XX) {
            if ("aborted" === fX.status) return uX;
            "fN" === fX.status && RX.fN(), CX.add(fX.value)
          }
          return {
            status: RX.value,
            value: CX
          }
        }
        const AX = [...CX.data.values()].map(((XX, RX) => aX._parse(new BX(CX, XX, CX.path, RX))));
        return CX.common.async ? Promise.all(AX).then((XX => nX(XX))) : nX(AX)
      }
      min(XX, RX) {
        return new hR({
          ...this._def,
          minSize: {
            value: XX,
            message: pX.toString(RX)
          }
        })
      }
      max(XX, RX) {
        return new hR({
          ...this._def,
          maxSize: {
            value: XX,
            message: pX.toString(RX)
          }
        })
      }
      size(XX, RX) {
        return this.min(XX, RX).max(XX, RX)
      }
      nonempty(XX) {
        return this.min(1, XX)
      }
    }
    hR.create = (XX, RX) => new hR({
      valueType: XX,
      minSize: null,
      maxSize: null,
      typeName: FR.ZodSet,
      ...MX(RX)
    });
    class PR extends UX {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(XX) {
        const {
          ctx: RX
        } = this._processInputParams(XX);
        if (RX.parsedType !== cX.function) return QX(RX, {
          code: hX.invalid_type,
          expected: cX.function,
          received: RX.parsedType
        }), uX;

        function CX(XX, CX) {
          return bX({
            data: XX,
            path: RX.path,
            errorMaps: [RX.common.contextualErrorMap, RX.schemaErrorMap, eX(), GX].filter((XX => !!XX)),
            issueData: {
              code: hX.invalid_arguments,
              argumentsError: CX
            }
          })
        }

        function fX(XX, CX) {
          return bX({
            data: XX,
            path: RX.path,
            errorMaps: [RX.common.contextualErrorMap, RX.schemaErrorMap, eX(), GX].filter((XX => !!XX)),
            issueData: {
              code: hX.invalid_return_type,
              returnTypeError: CX
            }
          })
        }
        const aX = {
            errorMap: RX.common.contextualErrorMap
          },
          nX = RX.data;
        if (this._def.returns instanceof TR) {
          const XX = this;
          return SX((async function() {
            for (var RX = arguments.length, AX = new Array(RX), oX = 0; oX < RX; oX++) AX[oX] = arguments[oX];
            const iX = new PX([]),
              LX = await XX._def.args.parseAsync(AX, aX).catch((XX => {
                throw iX.addIssue(CX(AX, XX)), iX
              })),
              cX = await Reflect.apply(nX, this, LX);
            return await XX._def.returns._def.type.parseAsync(cX, aX).catch((XX => {
              throw iX.addIssue(fX(cX, XX)), iX
            }))
          }))
        } {
          const XX = this;
          return SX((function() {
            for (var RX = arguments.length, AX = new Array(RX), oX = 0; oX < RX; oX++) AX[oX] = arguments[oX];
            const iX = XX._def.args.safeParse(AX, aX);
            if (!iX.success) throw new PX([CX(AX, iX.error)]);
            const LX = Reflect.apply(nX, this, iX.data),
              cX = XX._def.returns.safeParse(LX, aX);
            if (!cX.success) throw new PX([fX(LX, cX.error)]);
            return cX.data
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
        for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
        return new PR({
          ...this._def,
          args: LR.create(RX).rest(tX.create())
        })
      }
      returns(XX) {
        return new PR({
          ...this._def,
          returns: XX
        })
      }
      implement(XX) {
        return this.parse(XX)
      }
      strictImplement(XX) {
        return this.parse(XX)
      }
      static create(XX, RX, CX) {
        return new PR({
          args: XX || LR.create([]).rest(tX.create()),
          returns: RX || tX.create(),
          typeName: FR.ZodFunction,
          ...MX(CX)
        })
      }
    }
    class GR extends UX {
      get schema() {
        return this._def.getter()
      }
      _parse(XX) {
        const {
          ctx: RX
        } = this._processInputParams(XX);
        return this._def.getter()._parse({
          data: RX.data,
          path: RX.path,
          parent: RX
        })
      }
    }
    GR.create = (XX, RX) => new GR({
      getter: XX,
      typeName: FR.ZodLazy,
      ...MX(RX)
    });
    class NR extends UX {
      _parse(XX) {
        if (XX.data !== this._def.value) {
          const RX = this._getOrReturnCtx(XX);
          return QX(RX, {
            received: RX.data,
            code: hX.invalid_literal,
            expected: this._def.value
          }), uX
        }
        return {
          status: "valid",
          value: XX.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function eR(XX, RX) {
      return new bR({
        values: XX,
        typeName: FR.ZodEnum,
        ...MX(RX)
      })
    }
    NR.create = (XX, RX) => new NR({
      value: XX,
      typeName: FR.ZodLiteral,
      ...MX(RX)
    });
    class bR extends UX {
      _parse(XX) {
        if ("string" !== typeof XX.data) {
          const RX = this._getOrReturnCtx(XX),
            CX = this._def.values;
          return QX(RX, {
            expected: oX.joinValues(CX),
            received: RX.parsedType,
            code: hX.invalid_type
          }), uX
        }
        if (-1 === this._def.values.indexOf(XX.data)) {
          const RX = this._getOrReturnCtx(XX),
            CX = this._def.values;
          return QX(RX, {
            received: RX.data,
            code: hX.invalid_enum_value,
            options: CX
          }), uX
        }
        return SX(XX.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const XX = {};
        for (const RX of this._def.values) XX[RX] = RX;
        return XX
      }
      get Values() {
        const XX = {};
        for (const RX of this._def.values) XX[RX] = RX;
        return XX
      }
      get Enum() {
        const XX = {};
        for (const RX of this._def.values) XX[RX] = RX;
        return XX
      }
      extract(XX) {
        return bR.create(XX)
      }
      exclude(XX) {
        return bR.create(this.options.filter((RX => !XX.includes(RX))))
      }
    }
    bR.create = eR;
    class QR extends UX {
      _parse(XX) {
        const RX = oX.getValidEnumValues(this._def.values),
          CX = this._getOrReturnCtx(XX);
        if (CX.parsedType !== cX.string && CX.parsedType !== cX.number) {
          const XX = oX.objectValues(RX);
          return QX(CX, {
            expected: oX.joinValues(XX),
            received: CX.parsedType,
            code: hX.invalid_type
          }), uX
        }
        if (-1 === RX.indexOf(XX.data)) {
          const XX = oX.objectValues(RX);
          return QX(CX, {
            received: CX.data,
            code: hX.invalid_enum_value,
            options: XX
          }), uX
        }
        return SX(XX.data)
      }
      get enum() {
        return this._def.values
      }
    }
    QR.create = (XX, RX) => new QR({
      values: XX,
      typeName: FR.ZodNativeEnum,
      ...MX(RX)
    });
    class TR extends UX {
      unwrap() {
        return this._def.type
      }
      _parse(XX) {
        const {
          ctx: RX
        } = this._processInputParams(XX);
        if (RX.parsedType !== cX.promise && !1 === RX.common.async) return QX(RX, {
          code: hX.invalid_type,
          expected: cX.promise,
          received: RX.parsedType
        }), uX;
        const CX = RX.parsedType === cX.promise ? RX.data : Promise.resolve(RX.data);
        return SX(CX.then((XX => this._def.type.parseAsync(XX, {
          path: RX.path,
          errorMap: RX.common.contextualErrorMap
        }))))
      }
    }
    TR.create = (XX, RX) => new TR({
      type: XX,
      typeName: FR.ZodPromise,
      ...MX(RX)
    });
    class uR extends UX {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === FR.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(XX) {
        const {
          status: RX,
          ctx: CX
        } = this._processInputParams(XX), fX = this._def.effect || null, aX = {
          addIssue: XX => {
            QX(CX, XX), XX.fatal ? RX.abort() : RX.fN()
          },
          get path() {
            return CX.path
          }
        };
        if (aX.addIssue = aX.addIssue.bind(aX), "preprocess" === fX.type) {
          const XX = fX.transform(CX.data, aX);
          return CX.common.issues.length ? {
            status: "fN",
            value: CX.data
          } : CX.common.async ? Promise.resolve(XX).then((XX => this._def.schema._parseAsync({
            data: XX,
            path: CX.path,
            parent: CX
          }))) : this._def.schema._parseSync({
            data: XX,
            path: CX.path,
            parent: CX
          })
        }
        if ("refinement" === fX.type) {
          const XX = XX => {
            const RX = fX.refinement(XX, aX);
            if (CX.common.async) return Promise.resolve(RX);
            if (RX instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return XX
          };
          if (!1 === CX.common.async) {
            const fX = this._def.schema._parseSync({
              data: CX.data,
              path: CX.path,
              parent: CX
            });
            return "aborted" === fX.status ? uX : ("fN" === fX.status && RX.fN(), XX(fX.value), {
              status: RX.value,
              value: fX.value
            })
          }
          return this._def.schema._parseAsync({
            data: CX.data,
            path: CX.path,
            parent: CX
          }).then((CX => "aborted" === CX.status ? uX : ("fN" === CX.status && RX.fN(), XX(CX.value).then((() => ({
            status: RX.value,
            value: CX.value
          }))))))
        }
        if ("transform" === fX.type) {
          if (!1 === CX.common.async) {
            const XX = this._def.schema._parseSync({
              data: CX.data,
              path: CX.path,
              parent: CX
            });
            if (!ZX(XX)) return XX;
            const nX = fX.transform(XX.value, aX);
            if (nX instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: RX.value,
              value: nX
            }
          }
          return this._def.schema._parseAsync({
            data: CX.data,
            path: CX.path,
            parent: CX
          }).then((XX => ZX(XX) ? Promise.resolve(fX.transform(XX.value, aX)).then((XX => ({
            status: RX.value,
            value: XX
          }))) : XX))
        }
        oX.assertNever(fX)
      }
    }
    uR.create = (XX, RX, CX) => new uR({
      schema: XX,
      typeName: FR.ZodEffects,
      effect: RX,
      ...MX(CX)
    }), uR.createWithPreprocess = (XX, RX, CX) => new uR({
      schema: RX,
      effect: {
        type: "preprocess",
        transform: XX
      },
      typeName: FR.ZodEffects,
      ...MX(CX)
    });
    class jR extends UX {
      _parse(XX) {
        return this._getType(XX) === cX.undefined ? SX(void 0) : this._def.innerType._parse(XX)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    jR.create = (XX, RX) => new jR({
      innerType: XX,
      typeName: FR.ZodOptional,
      ...MX(RX)
    });
    class SR extends UX {
      _parse(XX) {
        return this._getType(XX) === cX.null ? SX(null) : this._def.innerType._parse(XX)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    SR.create = (XX, RX) => new SR({
      innerType: XX,
      typeName: FR.ZodNullable,
      ...MX(RX)
    });
    class zR extends UX {
      _parse(XX) {
        const {
          ctx: RX
        } = this._processInputParams(XX);
        let CX = RX.data;
        return RX.parsedType === cX.undefined && (CX = this._def.defaultValue()), this._def.innerType._parse({
          data: CX,
          path: RX.path,
          parent: RX
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    zR.create = (XX, RX) => new zR({
      innerType: XX,
      typeName: FR.ZodDefault,
      defaultValue: "function" === typeof RX.default ? RX.default : () => RX.default,
      ...MX(RX)
    });
    class WR extends UX {
      _parse(XX) {
        const {
          ctx: RX
        } = this._processInputParams(XX), CX = {
          ...RX,
          common: {
            ...RX.common,
            issues: []
          }
        }, fX = this._def.innerType._parse({
          data: CX.data,
          path: CX.path,
          parent: {
            ...CX
          }
        });
        return JX(fX) ? fX.then((XX => ({
          status: "valid",
          value: "valid" === XX.status ? XX.value : this._def.catchValue({
            get error() {
              return new PX(CX.common.issues)
            },
            input: CX.data
          })
        }))) : {
          status: "valid",
          value: "valid" === fX.status ? fX.value : this._def.catchValue({
            get error() {
              return new PX(CX.common.issues)
            },
            input: CX.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    WR.create = (XX, RX) => new WR({
      innerType: XX,
      typeName: FR.ZodCatch,
      catchValue: "function" === typeof RX.catch ? RX.catch : () => RX.catch,
      ...MX(RX)
    });
    class ZR extends UX {
      _parse(XX) {
        if (this._getType(XX) !== cX.nan) {
          const RX = this._getOrReturnCtx(XX);
          return QX(RX, {
            code: hX.invalid_type,
            expected: cX.nan,
            received: RX.parsedType
          }), uX
        }
        return {
          status: "valid",
          value: XX.data
        }
      }
    }
    ZR.create = XX => new ZR({
      typeName: FR.ZodNaN,
      ...MX(XX)
    });
    const JR = Symbol("zod_brand");
    class pR extends UX {
      _parse(XX) {
        const {
          ctx: RX
        } = this._processInputParams(XX), CX = RX.data;
        return this._def.type._parse({
          data: CX,
          path: RX.path,
          parent: RX
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class BR extends UX {
      _parse(XX) {
        const {
          status: RX,
          ctx: CX
        } = this._processInputParams(XX);
        if (CX.common.async) {
          return (async () => {
            const XX = await this._def.in._parseAsync({
              data: CX.data,
              path: CX.path,
              parent: CX
            });
            return "aborted" === XX.status ? uX : "fN" === XX.status ? (RX.fN(), jX(XX.value)) : this._def.out._parseAsync({
              data: XX.value,
              path: CX.path,
              parent: CX
            })
          })()
        } {
          const XX = this._def.in._parseSync({
            data: CX.data,
            path: CX.path,
            parent: CX
          });
          return "aborted" === XX.status ? uX : "fN" === XX.status ? (RX.fN(), {
            status: "fN",
            value: XX.value
          }) : this._def.out._parseSync({
            data: XX.value,
            path: CX.path,
            parent: CX
          })
        }
      }
      static create(XX, RX) {
        return new BR({
          in: XX,
          out: RX,
          typeName: FR.ZodPipeline
        })
      }
    }
    class VR extends UX {
      _parse(XX) {
        const RX = this._def.innerType._parse(XX);
        return ZX(RX) && (RX.value = Object.freeze(RX.value)), RX
      }
    }
    VR.create = (XX, RX) => new VR({
      innerType: XX,
      typeName: FR.ZodReadonly,
      ...MX(RX)
    });
    const MR = function(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          CX = arguments.length > 2 ? arguments[2] : void 0;
        return XX ? EX.create().superRefine(((fX, aX) => {
          var nX, AX;
          if (!XX(fX)) {
            const XX = "function" === typeof RX ? RX(fX) : "string" === typeof RX ? {
                message: RX
              } : RX,
              oX = null === (AX = null !== (nX = XX.fatal) && void 0 !== nX ? nX : CX) || void 0 === AX || AX,
              iX = "string" === typeof XX ? {
                message: XX
              } : XX;
            aX.addIssue({
              code: "custom",
              ...iX,
              fatal: oX
            })
          }
        })) : EX.create()
      },
      UR = {
        object: fR.lazycreate
      };
    var FR;
    ! function(XX) {
      XX.ZodString = "ZodString", XX.ZodNumber = "ZodNumber", XX.ZodNaN = "ZodNaN", XX.ZodBigInt = "ZodBigInt", XX.ZodBoolean = "ZodBoolean", XX.ZodDate = "ZodDate", XX.ZodSymbol = "ZodSymbol", XX.ZodUndefined = "ZodUndefined", XX.ZodNull = "ZodNull", XX.ZodAny = "ZodAny", XX.ZodUnknown = "ZodUnknown", XX.ZodNever = "ZodNever", XX.ZodVoid = "ZodVoid", XX.ZodArray = "ZodArray", XX.ZodObject = "ZodObject", XX.ZodUnion = "ZodUnion", XX.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", XX.ZodIntersection = "ZodIntersection", XX.ZodTuple = "ZodTuple", XX.ZodRecord = "ZodRecord", XX.ZodMap = "ZodMap", XX.ZodSet = "ZodSet", XX.ZodFunction = "ZodFunction", XX.ZodLazy = "ZodLazy", XX.ZodLiteral = "ZodLiteral", XX.ZodEnum = "ZodEnum", XX.ZodEffects = "ZodEffects", XX.ZodNativeEnum = "ZodNativeEnum", XX.ZodOptional = "ZodOptional", XX.ZodNullable = "ZodNullable", XX.ZodDefault = "ZodDefault", XX.ZodCatch = "ZodCatch", XX.ZodPromise = "ZodPromise", XX.ZodBranded = "ZodBranded", XX.ZodPipeline = "ZodPipeline", XX.ZodReadonly = "ZodReadonly"
    }(FR || (FR = {}));
    const xR = lX.create,
      yR = DX.create,
      kR = ZR.create,
      mR = IX.create,
      vR = wX.create,
      KR = HX.create,
      qR = sX.create,
      lR = OX.create,
      YR = gX.create,
      DR = EX.create,
      IR = tX.create,
      wR = rX.create,
      HR = XR.create,
      sR = RR.create,
      OR = fR.create,
      gR = fR.strictCreate,
      ER = aR.create,
      tR = AR.create,
      rR = iR.create,
      XC = LR.create,
      RC = cR.create,
      CC = dR.create,
      fC = hR.create,
      aC = PR.create,
      nC = GR.create,
      AC = NR.create,
      oC = bR.create,
      iC = QR.create,
      LC = TR.create,
      cC = uR.create,
      dC = jR.create,
      hC = SR.create,
      PC = uR.createWithPreprocess,
      GC = BR.create,
      NC = {
        string: XX => lX.create({
          ...XX,
          coerce: !0
        }),
        number: XX => DX.create({
          ...XX,
          coerce: !0
        }),
        boolean: XX => wX.create({
          ...XX,
          coerce: !0
        }),
        bigint: XX => IX.create({
          ...XX,
          coerce: !0
        }),
        date: XX => HX.create({
          ...XX,
          coerce: !0
        })
      },
      eC = uX;
    var bC = Object.freeze({
        __proto__: null,
        defaultErrorMap: GX,
        setErrorMap: function(XX) {
          NX = XX
        },
        getErrorMap: eX,
        makeIssue: bX,
        EMPTY_PATH: [],
        addIssueToContext: QX,
        ParseStatus: TX,
        INVALID: uX,
        DIRTY: jX,
        OK: SX,
        isAborted: zX,
        isDirty: WX,
        isValid: ZX,
        isAsync: JX,
        get util() {
          return oX
        },
        get objectUtil() {
          return iX
        },
        ZodParsedType: cX,
        getParsedType: dX,
        ZodType: UX,
        ZodString: lX,
        ZodNumber: DX,
        ZodBigInt: IX,
        ZodBoolean: wX,
        ZodDate: HX,
        ZodSymbol: sX,
        ZodUndefined: OX,
        ZodNull: gX,
        ZodAny: EX,
        ZodUnknown: tX,
        ZodNever: rX,
        ZodVoid: XR,
        ZodArray: RR,
        ZodObject: fR,
        ZodUnion: aR,
        ZodDiscriminatedUnion: AR,
        ZodIntersection: iR,
        ZodTuple: LR,
        ZodRecord: cR,
        ZodMap: dR,
        ZodSet: hR,
        ZodFunction: PR,
        ZodLazy: GR,
        ZodLiteral: NR,
        ZodEnum: bR,
        ZodNativeEnum: QR,
        ZodPromise: TR,
        ZodEffects: uR,
        ZodTransformer: uR,
        ZodOptional: jR,
        ZodNullable: SR,
        ZodDefault: zR,
        ZodCatch: WR,
        ZodNaN: ZR,
        BRAND: JR,
        ZodBranded: pR,
        ZodPipeline: BR,
        ZodReadonly: VR,
        custom: MR,
        Schema: UX,
        ZodSchema: UX,
        late: UR,
        get ZodFirstPartyTypeKind() {
          return FR
        },
        coerce: NC,
        any: DR,
        array: sR,
        bigint: mR,
        boolean: vR,
        date: KR,
        discriminatedUnion: tR,
        effect: cC,
        enum: oC,
        function: aC,
        instanceof: function(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${XX.name}`
          };
          return MR((RX => RX instanceof XX), RX)
        },
        intersection: rR,
        lazy: nC,
        literal: AC,
        map: CC,
        nan: kR,
        nativeEnum: iC,
        never: wR,
        null: YR,
        nullable: hC,
        number: yR,
        object: OR,
        oboolean: () => vR().optional(),
        onumber: () => yR().optional(),
        optional: dC,
        ostring: () => xR().optional(),
        pipeline: GC,
        preprocess: PC,
        promise: LC,
        record: RC,
        set: fC,
        strictObject: gR,
        string: xR,
        symbol: qR,
        transformer: cC,
        tuple: XC,
        undefined: lR,
        union: ER,
        unknown: IR,
        void: HR,
        NEVER: eC,
        ZodIssueCode: hX,
        quotelessJson: XX => JSON.stringify(XX, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: PX
      }),
      QC = {
        exports: {}
      };
    ! function(XX) {
      var RX = function(XX) {
        var CX = 1e7,
          fX = 9007199254740992,
          aX = hX(fX),
          nX = "0123456789abcdefghijklmnopqrstuvwxyz",
          AX = "function" === typeof BigInt;

        function oX(XX, RX, CX, fX) {
          return "undefined" === typeof XX ? oX[0] : "undefined" !== typeof RX && (10 !== +RX || CX) ? wX(XX, RX, CX, fX) : EX(XX)
        }

        function iX(XX, RX) {
          this.value = XX, this.sign = RX, this.isSmall = !1
        }

        function LX(XX) {
          this.value = XX, this.sign = XX < 0, this.isSmall = !0
        }

        function cX(XX) {
          this.value = XX
        }

        function dX(XX) {
          return -fX < XX && XX < fX
        }

        function hX(XX) {
          return XX < 1e7 ? [XX] : XX < 1e14 ? [XX % 1e7, Math.floor(XX / 1e7)] : [XX % 1e7, Math.floor(XX / 1e7) % 1e7, Math.floor(XX / 1e14)]
        }

        function PX(XX) {
          GX(XX);
          var RX = XX.length;
          if (RX < 4 && MX(XX, aX) < 0) switch (RX) {
            case 0:
              return 0;
            case 1:
              return XX[0];
            case 2:
              return XX[0] + XX[1] * CX;
            default:
              return XX[0] + (XX[1] + XX[2] * CX) * CX
          }
          return XX
        }

        function GX(XX) {
          for (var RX = XX.length; 0 === XX[--RX];);
          XX.length = RX + 1
        }

        function NX(XX) {
          for (var RX = new Array(XX), CX = -1; ++CX < XX;) RX[CX] = 0;
          return RX
        }

        function eX(XX) {
          return XX > 0 ? Math.floor(XX) : Math.ceil(XX)
        }

        function bX(XX, RX) {
          var fX, aX, nX = XX.length,
            AX = RX.length,
            oX = new Array(nX),
            iX = 0,
            LX = CX;
          for (aX = 0; aX < AX; aX++) iX = (fX = XX[aX] + RX[aX] + iX) >= LX ? 1 : 0, oX[aX] = fX - iX * LX;
          for (; aX < nX;) iX = (fX = XX[aX] + iX) === LX ? 1 : 0, oX[aX++] = fX - iX * LX;
          return iX > 0 && oX.push(iX), oX
        }

        function QX(XX, RX) {
          return XX.length >= RX.length ? bX(XX, RX) : bX(RX, XX)
        }

        function TX(XX, RX) {
          var fX, aX, nX = XX.length,
            AX = new Array(nX),
            oX = CX;
          for (aX = 0; aX < nX; aX++) fX = XX[aX] - oX + RX, RX = Math.floor(fX / oX), AX[aX] = fX - RX * oX, RX += 1;
          for (; RX > 0;) AX[aX++] = RX % oX, RX = Math.floor(RX / oX);
          return AX
        }

        function uX(XX, RX) {
          var fX, aX, nX = XX.length,
            AX = RX.length,
            oX = new Array(nX),
            iX = 0,
            LX = CX;
          for (fX = 0; fX < AX; fX++)(aX = XX[fX] - iX - RX[fX]) < 0 ? (aX += LX, iX = 1) : iX = 0, oX[fX] = aX;
          for (fX = AX; fX < nX; fX++) {
            if (!((aX = XX[fX] - iX) < 0)) {
              oX[fX++] = aX;
              break
            }
            aX += LX, oX[fX] = aX
          }
          for (; fX < nX; fX++) oX[fX] = XX[fX];
          return GX(oX), oX
        }

        function jX(XX, RX, fX) {
          var aX, nX, AX = XX.length,
            oX = new Array(AX),
            cX = -RX,
            dX = CX;
          for (aX = 0; aX < AX; aX++) nX = XX[aX] + cX, cX = Math.floor(nX / dX), nX %= dX, oX[aX] = nX < 0 ? nX + dX : nX;
          return "number" === typeof(oX = PX(oX)) ? (fX && (oX = -oX), new LX(oX)) : new iX(oX, fX)
        }

        function SX(XX, RX) {
          var fX, aX, nX, AX, oX = XX.length,
            iX = RX.length,
            LX = NX(oX + iX),
            cX = CX;
          for (nX = 0; nX < oX; ++nX) {
            AX = XX[nX];
            for (var dX = 0; dX < iX; ++dX) fX = AX * RX[dX] + LX[nX + dX], aX = Math.floor(fX / cX), LX[nX + dX] = fX - aX * cX, LX[nX + dX + 1] += aX
          }
          return GX(LX), LX
        }

        function zX(XX, RX) {
          var fX, aX, nX = XX.length,
            AX = new Array(nX),
            oX = CX,
            iX = 0;
          for (aX = 0; aX < nX; aX++) fX = XX[aX] * RX + iX, iX = Math.floor(fX / oX), AX[aX] = fX - iX * oX;
          for (; iX > 0;) AX[aX++] = iX % oX, iX = Math.floor(iX / oX);
          return AX
        }

        function WX(XX, RX) {
          for (var CX = []; RX-- > 0;) CX.push(0);
          return CX.concat(XX)
        }

        function ZX(XX, RX) {
          var CX = Math.max(XX.length, RX.length);
          if (CX <= 30) return SX(XX, RX);
          CX = Math.ceil(CX / 2);
          var fX = XX.slice(CX),
            aX = XX.slice(0, CX),
            nX = RX.slice(CX),
            AX = RX.slice(0, CX),
            oX = ZX(aX, AX),
            iX = ZX(fX, nX),
            LX = ZX(QX(aX, fX), QX(AX, nX)),
            cX = QX(QX(oX, WX(uX(uX(LX, oX), iX), CX)), WX(iX, 2 * CX));
          return GX(cX), cX
        }

        function JX(XX, RX, fX) {
          return new iX(XX < CX ? zX(RX, XX) : SX(RX, hX(XX)), fX)
        }

        function pX(XX) {
          var RX, fX, aX, nX, AX = XX.length,
            oX = NX(AX + AX),
            iX = CX;
          for (aX = 0; aX < AX; aX++) {
            fX = 0 - (nX = XX[aX]) * nX;
            for (var LX = aX; LX < AX; LX++) RX = nX * XX[LX] * 2 + oX[aX + LX] + fX, fX = Math.floor(RX / iX), oX[aX + LX] = RX - fX * iX;
            oX[aX + AX] = fX
          }
          return GX(oX), oX
        }

        function BX(XX, RX) {
          var fX, aX, nX, AX, oX = XX.length,
            iX = NX(oX),
            LX = CX;
          for (nX = 0, fX = oX - 1; fX >= 0; --fX) nX = (AX = nX * LX + XX[fX]) - (aX = eX(AX / RX)) * RX, iX[fX] = 0 | aX;
          return [iX, 0 | nX]
        }

        function VX(XX, RX) {
          var fX, aX = EX(RX);
          if (AX) return [new cX(XX.value / aX.value), new cX(XX.value % aX.value)];
          var nX, dX = XX.value,
            bX = aX.value;
          if (0 === bX) throw new Error("Cannot divide by zero");
          if (XX.isSmall) return aX.isSmall ? [new LX(eX(dX / bX)), new LX(dX % bX)] : [oX[0], XX];
          if (aX.isSmall) {
            if (1 === bX) return [XX, oX[0]];
            if (-1 == bX) return [XX.Ge(), oX[0]];
            var QX = Math.abs(bX);
            if (QX < CX) {
              nX = PX((fX = BX(dX, QX))[0]);
              var TX = fX[1];
              return XX.sign && (TX = -TX), "number" === typeof nX ? (XX.sign !== aX.sign && (nX = -nX), [new LX(nX), new LX(TX)]) : [new iX(nX, XX.sign !== aX.sign), new LX(TX)]
            }
            bX = hX(QX)
          }
          var jX = MX(dX, bX);
          if (-1 === jX) return [oX[0], XX];
          if (0 === jX) return [oX[XX.sign === aX.sign ? 1 : -1], oX[0]];
          fX = dX.length + bX.length <= 200 ? function(XX, RX) {
            var fX, aX, nX, AX, oX, iX, LX, cX = XX.length,
              dX = RX.length,
              hX = CX,
              GX = NX(RX.length),
              eX = RX[dX - 1],
              bX = Math.ceil(hX / (2 * eX)),
              QX = zX(XX, bX),
              TX = zX(RX, bX);
            for (QX.length <= cX && QX.push(0), TX.push(0), eX = TX[dX - 1], aX = cX - dX; aX >= 0; aX--) {
              for (fX = hX - 1, QX[aX + dX] !== eX && (fX = Math.floor((QX[aX + dX] * hX + QX[aX + dX - 1]) / eX)), nX = 0, AX = 0, iX = TX.length, oX = 0; oX < iX; oX++) nX += fX * TX[oX], LX = Math.floor(nX / hX), AX += QX[aX + oX] - (nX - LX * hX), nX = LX, AX < 0 ? (QX[aX + oX] = AX + hX, AX = -1) : (QX[aX + oX] = AX, AX = 0);
              for (; 0 !== AX;) {
                for (fX -= 1, nX = 0, oX = 0; oX < iX; oX++)(nX += QX[aX + oX] - hX + TX[oX]) < 0 ? (QX[aX + oX] = nX + hX, nX = 0) : (QX[aX + oX] = nX, nX = 1);
                AX += nX
              }
              GX[aX] = fX
            }
            return QX = BX(QX, bX)[0], [PX(GX), PX(QX)]
          }(dX, bX) : function(XX, RX) {
            for (var fX, aX, nX, AX, oX, iX = XX.length, LX = RX.length, cX = [], dX = [], hX = CX; iX;)
              if (dX.unshift(XX[--iX]), GX(dX), MX(dX, RX) < 0) cX.push(0);
              else {
                nX = dX[(aX = dX.length) - 1] * hX + dX[aX - 2], AX = RX[LX - 1] * hX + RX[LX - 2], aX > LX && (nX = (nX + 1) * hX), fX = Math.ceil(nX / AX);
                do {
                  if (MX(oX = zX(RX, fX), dX) <= 0) break;
                  fX--
                } while (fX);
                cX.push(fX), dX = uX(dX, oX)
              } return cX.reverse(), [PX(cX), PX(dX)]
          }(dX, bX), nX = fX[0];
          var SX = XX.sign !== aX.sign,
            WX = fX[1],
            ZX = XX.sign;
          return "number" === typeof nX ? (SX && (nX = -nX), nX = new LX(nX)) : nX = new iX(nX, SX), "number" === typeof WX ? (ZX && (WX = -WX), WX = new LX(WX)) : WX = new iX(WX, ZX), [nX, WX]
        }

        function MX(XX, RX) {
          if (XX.length !== RX.length) return XX.length > RX.length ? 1 : -1;
          for (var CX = XX.length - 1; CX >= 0; CX--)
            if (XX[CX] !== RX[CX]) return XX[CX] > RX[CX] ? 1 : -1;
          return 0
        }

        function UX(XX) {
          var RX = XX.abs();
          return !RX.isUnit() && (!!(RX.equals(2) || RX.equals(3) || RX.equals(5)) || !(RX.isEven() || RX.isDivisibleBy(3) || RX.isDivisibleBy(5)) && (!!RX.lesser(49) || void 0))
        }

        function FX(XX, CX) {
          for (var fX, aX, nX, AX = XX.prev(), oX = AX, iX = 0; oX.isEven();) oX = oX.divide(2), iX++;
          XX: for (aX = 0; aX < CX.length; aX++)
            if (!XX.lesser(CX[aX]) && !(nX = RX(CX[aX]).modPow(oX, XX)).isUnit() && !nX.equals(AX)) {
              for (fX = iX - 1; 0 != fX; fX--) {
                if ((nX = nX.square().mod(XX)).isUnit()) return !1;
                if (nX.equals(AX)) continue XX
              }
              return !1
            }
          return !0
        }
        iX.prototype = Object.create(oX.prototype), LX.prototype = Object.create(oX.prototype), cX.prototype = Object.create(oX.prototype), iX.prototype.add = function(XX) {
          var RX = EX(XX);
          if (this.sign !== RX.sign) return this.subtract(RX.Ge());
          var CX = this.value,
            fX = RX.value;
          return RX.isSmall ? new iX(TX(CX, Math.abs(fX)), this.sign) : new iX(QX(CX, fX), this.sign)
        }, iX.prototype.plus = iX.prototype.add, LX.prototype.add = function(XX) {
          var RX = EX(XX),
            CX = this.value;
          if (CX < 0 !== RX.sign) return this.subtract(RX.Ge());
          var fX = RX.value;
          if (RX.isSmall) {
            if (dX(CX + fX)) return new LX(CX + fX);
            fX = hX(Math.abs(fX))
          }
          return new iX(TX(fX, Math.abs(CX)), CX < 0)
        }, LX.prototype.plus = LX.prototype.add, cX.prototype.add = function(XX) {
          return new cX(this.value + EX(XX).value)
        }, cX.prototype.plus = cX.prototype.add, iX.prototype.subtract = function(XX) {
          var RX = EX(XX);
          if (this.sign !== RX.sign) return this.add(RX.Ge());
          var CX = this.value,
            fX = RX.value;
          return RX.isSmall ? jX(CX, Math.abs(fX), this.sign) : function(XX, RX, CX) {
            var fX;
            return MX(XX, RX) >= 0 ? fX = uX(XX, RX) : (fX = uX(RX, XX), CX = !CX), "number" === typeof(fX = PX(fX)) ? (CX && (fX = -fX), new LX(fX)) : new iX(fX, CX)
          }(CX, fX, this.sign)
        }, iX.prototype.minus = iX.prototype.subtract, LX.prototype.subtract = function(XX) {
          var RX = EX(XX),
            CX = this.value;
          if (CX < 0 !== RX.sign) return this.add(RX.Ge());
          var fX = RX.value;
          return RX.isSmall ? new LX(CX - fX) : jX(fX, Math.abs(CX), CX >= 0)
        }, LX.prototype.minus = LX.prototype.subtract, cX.prototype.subtract = function(XX) {
          return new cX(this.value - EX(XX).value)
        }, cX.prototype.minus = cX.prototype.subtract, iX.prototype.Ge = function() {
          return new iX(this.value, !this.sign)
        }, LX.prototype.Ge = function() {
          var XX = this.sign,
            RX = new LX(-this.value);
          return RX.sign = !XX, RX
        }, cX.prototype.Ge = function() {
          return new cX(-this.value)
        }, iX.prototype.abs = function() {
          return new iX(this.value, !1)
        }, LX.prototype.abs = function() {
          return new LX(Math.abs(this.value))
        }, cX.prototype.abs = function() {
          return new cX(this.value >= 0 ? this.value : -this.value)
        }, iX.prototype.multiply = function(XX) {
          var RX, fX, aX, nX = EX(XX),
            AX = this.value,
            LX = nX.value,
            cX = this.sign !== nX.sign;
          if (nX.isSmall) {
            if (0 === LX) return oX[0];
            if (1 === LX) return this;
            if (-1 === LX) return this.Ge();
            if ((RX = Math.abs(LX)) < CX) return new iX(zX(AX, RX), cX);
            LX = hX(RX)
          }
          return fX = AX.length, aX = LX.length, new iX(-.012 * fX - .012 * aX + 15e-6 * fX * aX > 0 ? ZX(AX, LX) : SX(AX, LX), cX)
        }, iX.prototype.times = iX.prototype.multiply, LX.prototype._multiplyBySmall = function(XX) {
          return dX(XX.value * this.value) ? new LX(XX.value * this.value) : JX(Math.abs(XX.value), hX(Math.abs(this.value)), this.sign !== XX.sign)
        }, iX.prototype._multiplyBySmall = function(XX) {
          return 0 === XX.value ? oX[0] : 1 === XX.value ? this : -1 === XX.value ? this.Ge() : JX(Math.abs(XX.value), this.value, this.sign !== XX.sign)
        }, LX.prototype.multiply = function(XX) {
          return EX(XX)._multiplyBySmall(this)
        }, LX.prototype.times = LX.prototype.multiply, cX.prototype.multiply = function(XX) {
          return new cX(this.value * EX(XX).value)
        }, cX.prototype.times = cX.prototype.multiply, iX.prototype.square = function() {
          return new iX(pX(this.value), !1)
        }, LX.prototype.square = function() {
          var XX = this.value * this.value;
          return dX(XX) ? new LX(XX) : new iX(pX(hX(Math.abs(this.value))), !1)
        }, cX.prototype.square = function(XX) {
          return new cX(this.value * this.value)
        }, iX.prototype.divmod = function(XX) {
          var RX = VX(this, XX);
          return {
            quotient: RX[0],
            remainder: RX[1]
          }
        }, cX.prototype.divmod = LX.prototype.divmod = iX.prototype.divmod, iX.prototype.divide = function(XX) {
          return VX(this, XX)[0]
        }, cX.prototype.over = cX.prototype.divide = function(XX) {
          return new cX(this.value / EX(XX).value)
        }, LX.prototype.over = LX.prototype.divide = iX.prototype.over = iX.prototype.divide, iX.prototype.mod = function(XX) {
          return VX(this, XX)[1]
        }, cX.prototype.mod = cX.prototype.remainder = function(XX) {
          return new cX(this.value % EX(XX).value)
        }, LX.prototype.remainder = LX.prototype.mod = iX.prototype.remainder = iX.prototype.mod, iX.prototype.pow = function(XX) {
          var RX, CX, fX, aX = EX(XX),
            nX = this.value,
            AX = aX.value;
          if (0 === AX) return oX[1];
          if (0 === nX) return oX[0];
          if (1 === nX) return oX[1];
          if (-1 === nX) return aX.isEven() ? oX[1] : oX[-1];
          if (aX.sign) return oX[0];
          if (!aX.isSmall) throw new Error("The exponent " + aX.toString() + " is too large.");
          if (this.isSmall && dX(RX = Math.pow(nX, AX))) return new LX(eX(RX));
          for (CX = this, fX = oX[1]; !0 & AX && (fX = fX.times(CX), --AX), 0 !== AX;) AX /= 2, CX = CX.square();
          return fX
        }, LX.prototype.pow = iX.prototype.pow, cX.prototype.pow = function(XX) {
          var RX = EX(XX),
            CX = this.value,
            fX = RX.value,
            aX = BigInt(0),
            nX = BigInt(1),
            AX = BigInt(2);
          if (fX === aX) return oX[1];
          if (CX === aX) return oX[0];
          if (CX === nX) return oX[1];
          if (CX === BigInt(-1)) return RX.isEven() ? oX[1] : oX[-1];
          if (RX.isNegative()) return new cX(aX);
          for (var iX = this, LX = oX[1];
            (fX & nX) === nX && (LX = LX.times(iX), --fX), fX !== aX;) fX /= AX, iX = iX.square();
          return LX
        }, iX.prototype.modPow = function(XX, RX) {
          if (XX = EX(XX), (RX = EX(RX)).isZero()) throw new Error("Cannot take modPow with modulus 0");
          var CX = oX[1],
            fX = this.mod(RX);
          for (XX.isNegative() && (XX = XX.multiply(oX[-1]), fX = fX.modInv(RX)); XX.isPositive();) {
            if (fX.isZero()) return oX[0];
            XX.isOdd() && (CX = CX.multiply(fX).mod(RX)), XX = XX.divide(2), fX = fX.square().mod(RX)
          }
          return CX
        }, cX.prototype.modPow = LX.prototype.modPow = iX.prototype.modPow, iX.prototype.compareAbs = function(XX) {
          var RX = EX(XX),
            CX = this.value,
            fX = RX.value;
          return RX.isSmall ? 1 : MX(CX, fX)
        }, LX.prototype.compareAbs = function(XX) {
          var RX = EX(XX),
            CX = Math.abs(this.value),
            fX = RX.value;
          return RX.isSmall ? CX === (fX = Math.abs(fX)) ? 0 : CX > fX ? 1 : -1 : -1
        }, cX.prototype.compareAbs = function(XX) {
          var RX = this.value,
            CX = EX(XX).value;
          return (RX = RX >= 0 ? RX : -RX) === (CX = CX >= 0 ? CX : -CX) ? 0 : RX > CX ? 1 : -1
        }, iX.prototype.compare = function(XX) {
          if (XX === 1 / 0) return -1;
          if (XX === -1 / 0) return 1;
          var RX = EX(XX),
            CX = this.value,
            fX = RX.value;
          return this.sign !== RX.sign ? RX.sign ? 1 : -1 : RX.isSmall ? this.sign ? -1 : 1 : MX(CX, fX) * (this.sign ? -1 : 1)
        }, iX.prototype.compareTo = iX.prototype.compare, LX.prototype.compare = function(XX) {
          if (XX === 1 / 0) return -1;
          if (XX === -1 / 0) return 1;
          var RX = EX(XX),
            CX = this.value,
            fX = RX.value;
          return RX.isSmall ? CX == fX ? 0 : CX > fX ? 1 : -1 : CX < 0 !== RX.sign ? CX < 0 ? -1 : 1 : CX < 0 ? 1 : -1
        }, LX.prototype.compareTo = LX.prototype.compare, cX.prototype.compare = function(XX) {
          if (XX === 1 / 0) return -1;
          if (XX === -1 / 0) return 1;
          var RX = this.value,
            CX = EX(XX).value;
          return RX === CX ? 0 : RX > CX ? 1 : -1
        }, cX.prototype.compareTo = cX.prototype.compare, iX.prototype.equals = function(XX) {
          return 0 === this.compare(XX)
        }, cX.prototype.eq = cX.prototype.equals = LX.prototype.eq = LX.prototype.equals = iX.prototype.eq = iX.prototype.equals, iX.prototype.notEquals = function(XX) {
          return 0 !== this.compare(XX)
        }, cX.prototype.neq = cX.prototype.notEquals = LX.prototype.neq = LX.prototype.notEquals = iX.prototype.neq = iX.prototype.notEquals, iX.prototype.greater = function(XX) {
          return this.compare(XX) > 0
        }, cX.prototype.gt = cX.prototype.greater = LX.prototype.gt = LX.prototype.greater = iX.prototype.gt = iX.prototype.greater, iX.prototype.lesser = function(XX) {
          return this.compare(XX) < 0
        }, cX.prototype.lt = cX.prototype.lesser = LX.prototype.lt = LX.prototype.lesser = iX.prototype.lt = iX.prototype.lesser, iX.prototype.greaterOrEquals = function(XX) {
          return this.compare(XX) >= 0
        }, cX.prototype.geq = cX.prototype.greaterOrEquals = LX.prototype.geq = LX.prototype.greaterOrEquals = iX.prototype.geq = iX.prototype.greaterOrEquals, iX.prototype.lesserOrEquals = function(XX) {
          return this.compare(XX) <= 0
        }, cX.prototype.leq = cX.prototype.lesserOrEquals = LX.prototype.leq = LX.prototype.lesserOrEquals = iX.prototype.leq = iX.prototype.lesserOrEquals, iX.prototype.isEven = function() {
          return 0 === (1 & this.value[0])
        }, LX.prototype.isEven = function() {
          return 0 === (1 & this.value)
        }, cX.prototype.isEven = function() {
          return (this.value & BigInt(1)) === BigInt(0)
        }, iX.prototype.isOdd = function() {
          return 1 === (1 & this.value[0])
        }, LX.prototype.isOdd = function() {
          return 1 === (1 & this.value)
        }, cX.prototype.isOdd = function() {
          return (this.value & BigInt(1)) === BigInt(1)
        }, iX.prototype.isPositive = function() {
          return !this.sign
        }, LX.prototype.isPositive = function() {
          return this.value > 0
        }, cX.prototype.isPositive = LX.prototype.isPositive, iX.prototype.isNegative = function() {
          return this.sign
        }, LX.prototype.isNegative = function() {
          return this.value < 0
        }, cX.prototype.isNegative = LX.prototype.isNegative, iX.prototype.isUnit = function() {
          return !1
        }, LX.prototype.isUnit = function() {
          return 1 === Math.abs(this.value)
        }, cX.prototype.isUnit = function() {
          return this.abs().value === BigInt(1)
        }, iX.prototype.isZero = function() {
          return !1
        }, LX.prototype.isZero = function() {
          return 0 === this.value
        }, cX.prototype.isZero = function() {
          return this.value === BigInt(0)
        }, iX.prototype.isDivisibleBy = function(XX) {
          var RX = EX(XX);
          return !RX.isZero() && (!!RX.isUnit() || (0 === RX.compareAbs(2) ? this.isEven() : this.mod(RX).isZero()))
        }, cX.prototype.isDivisibleBy = LX.prototype.isDivisibleBy = iX.prototype.isDivisibleBy, iX.prototype.isPrime = function(CX) {
          var fX = UX(this);
          if (fX !== XX) return fX;
          var aX = this.abs(),
            nX = aX.bitLength();
          if (nX <= 64) return FX(aX, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
          for (var AX = Math.log(2) * nX.toJSNumber(), oX = Math.ceil(!0 === CX ? 2 * Math.pow(AX, 2) : AX), iX = [], LX = 0; LX < oX; LX++) iX.push(RX(LX + 2));
          return FX(aX, iX)
        }, cX.prototype.isPrime = LX.prototype.isPrime = iX.prototype.isPrime, iX.prototype.isProbablePrime = function(CX, fX) {
          var aX = UX(this);
          if (aX !== XX) return aX;
          for (var nX = this.abs(), AX = CX === XX ? 5 : CX, oX = [], iX = 0; iX < AX; iX++) oX.push(RX.randBetween(2, nX.minus(2), fX));
          return FX(nX, oX)
        }, cX.prototype.isProbablePrime = LX.prototype.isProbablePrime = iX.prototype.isProbablePrime, iX.prototype.modInv = function(XX) {
          for (var CX, fX, aX, nX = RX.zero, AX = RX.one, oX = EX(XX), iX = this.abs(); !iX.isZero();) CX = oX.divide(iX), fX = nX, aX = oX, nX = AX, oX = iX, AX = fX.subtract(CX.multiply(AX)), iX = aX.subtract(CX.multiply(iX));
          if (!oX.isUnit()) throw new Error(this.toString() + " and " + XX.toString() + " are not co-prime");
          return -1 === nX.compare(0) && (nX = nX.add(XX)), this.isNegative() ? nX.Ge() : nX
        }, cX.prototype.modInv = LX.prototype.modInv = iX.prototype.modInv, iX.prototype.next = function() {
          var XX = this.value;
          return this.sign ? jX(XX, 1, this.sign) : new iX(TX(XX, 1), this.sign)
        }, LX.prototype.next = function() {
          var XX = this.value;
          return XX + 1 < fX ? new LX(XX + 1) : new iX(aX, !1)
        }, cX.prototype.next = function() {
          return new cX(this.value + BigInt(1))
        }, iX.prototype.prev = function() {
          var XX = this.value;
          return this.sign ? new iX(TX(XX, 1), !0) : jX(XX, 1, this.sign)
        }, LX.prototype.prev = function() {
          var XX = this.value;
          return XX - 1 > -fX ? new LX(XX - 1) : new iX(aX, !0)
        }, cX.prototype.prev = function() {
          return new cX(this.value - BigInt(1))
        };
        for (var xX = [1]; 2 * xX[xX.length - 1] <= CX;) xX.push(2 * xX[xX.length - 1]);
        var yX = xX.length,
          kX = xX[yX - 1];

        function mX(XX) {
          return Math.abs(XX) <= CX
        }

        function vX(XX, CX, fX) {
          CX = EX(CX);
          for (var aX = XX.isNegative(), nX = CX.isNegative(), AX = aX ? XX.not() : XX, oX = nX ? CX.not() : CX, iX = 0, LX = 0, cX = null, dX = null, hX = []; !AX.isZero() || !oX.isZero();) iX = (cX = VX(AX, kX))[1].toJSNumber(), aX && (iX = kX - 1 - iX), LX = (dX = VX(oX, kX))[1].toJSNumber(), nX && (LX = kX - 1 - LX), AX = cX[0], oX = dX[0], hX.push(fX(iX, LX));
          for (var PX = 0 !== fX(aX ? 1 : 0, nX ? 1 : 0) ? RX(-1) : RX(0), GX = hX.length - 1; GX >= 0; GX -= 1) PX = PX.multiply(kX).add(RX(hX[GX]));
          return PX
        }
        iX.prototype.shiftLeft = function(XX) {
          var RX = EX(XX).toJSNumber();
          if (!mX(RX)) throw new Error(String(RX) + " is too large for shifting.");
          if (RX < 0) return this.shiftRight(-RX);
          var CX = this;
          if (CX.isZero()) return CX;
          for (; RX >= yX;) CX = CX.multiply(kX), RX -= yX - 1;
          return CX.multiply(xX[RX])
        }, cX.prototype.shiftLeft = LX.prototype.shiftLeft = iX.prototype.shiftLeft, iX.prototype.shiftRight = function(XX) {
          var RX, CX = EX(XX).toJSNumber();
          if (!mX(CX)) throw new Error(String(CX) + " is too large for shifting.");
          if (CX < 0) return this.shiftLeft(-CX);
          for (var fX = this; CX >= yX;) {
            if (fX.isZero() || fX.isNegative() && fX.isUnit()) return fX;
            fX = (RX = VX(fX, kX))[1].isNegative() ? RX[0].prev() : RX[0], CX -= yX - 1
          }
          return (RX = VX(fX, xX[CX]))[1].isNegative() ? RX[0].prev() : RX[0]
        }, cX.prototype.shiftRight = LX.prototype.shiftRight = iX.prototype.shiftRight, iX.prototype.not = function() {
          return this.Ge().prev()
        }, cX.prototype.not = LX.prototype.not = iX.prototype.not, iX.prototype.and = function(XX) {
          return vX(this, XX, (function(XX, RX) {
            return XX & RX
          }))
        }, cX.prototype.and = LX.prototype.and = iX.prototype.and, iX.prototype.or = function(XX) {
          return vX(this, XX, (function(XX, RX) {
            return XX | RX
          }))
        }, cX.prototype.or = LX.prototype.or = iX.prototype.or, iX.prototype.xor = function(XX) {
          return vX(this, XX, (function(XX, RX) {
            return XX ^ RX
          }))
        }, cX.prototype.xor = LX.prototype.xor = iX.prototype.xor;
        var KX = 1 << 30;

        function qX(XX) {
          var RX = XX.value,
            fX = "number" === typeof RX ? RX | KX : "bigint" === typeof RX ? RX | BigInt(KX) : RX[0] + RX[1] * CX | 1073758208;
          return fX & -fX
        }

        function lX(XX, CX) {
          if (CX.compareTo(XX) <= 0) {
            var fX = lX(XX, CX.square(CX)),
              aX = fX.p,
              nX = fX.e,
              AX = aX.multiply(CX);
            return AX.compareTo(XX) <= 0 ? {
              p: AX,
              e: 2 * nX + 1
            } : {
              p: aX,
              e: 2 * nX
            }
          }
          return {
            p: RX(1),
            e: 0
          }
        }

        function YX(XX, RX) {
          return XX = EX(XX), RX = EX(RX), XX.greater(RX) ? XX : RX
        }

        function DX(XX, RX) {
          return XX = EX(XX), RX = EX(RX), XX.lesser(RX) ? XX : RX
        }

        function IX(XX, RX) {
          if (XX = EX(XX).abs(), RX = EX(RX).abs(), XX.equals(RX)) return XX;
          if (XX.isZero()) return RX;
          if (RX.isZero()) return XX;
          for (var CX, fX, aX = oX[1]; XX.isEven() && RX.isEven();) CX = DX(qX(XX), qX(RX)), XX = XX.divide(CX), RX = RX.divide(CX), aX = aX.multiply(CX);
          for (; XX.isEven();) XX = XX.divide(qX(XX));
          do {
            for (; RX.isEven();) RX = RX.divide(qX(RX));
            XX.greater(RX) && (fX = RX, RX = XX, XX = fX), RX = RX.subtract(XX)
          } while (!RX.isZero());
          return aX.isUnit() ? XX : XX.multiply(aX)
        }
        iX.prototype.bitLength = function() {
          var XX = this;
          return XX.compareTo(RX(0)) < 0 && (XX = XX.Ge().subtract(RX(1))), 0 === XX.compareTo(RX(0)) ? RX(0) : RX(lX(XX, RX(2)).e).add(RX(1))
        }, cX.prototype.bitLength = LX.prototype.bitLength = iX.prototype.bitLength;
        var wX = function(XX, RX, CX, fX) {
          CX = CX || nX, XX = String(XX), fX || (XX = XX.toLowerCase(), CX = CX.toLowerCase());
          var aX, AX = XX.length,
            oX = Math.abs(RX),
            iX = {};
          for (aX = 0; aX < CX.length; aX++) iX[CX[aX]] = aX;
          for (aX = 0; aX < AX; aX++) {
            if ("-" !== (dX = XX[aX]) && (dX in iX && iX[dX] >= oX)) {
              if ("1" === dX && 1 === oX) continue;
              throw new Error(dX + " is not a valid digit in base " + RX + ".")
            }
          }
          RX = EX(RX);
          var LX = [],
            cX = "-" === XX[0];
          for (aX = cX ? 1 : 0; aX < XX.length; aX++) {
            var dX;
            if ((dX = XX[aX]) in iX) LX.push(EX(iX[dX]));
            else {
              if ("<" !== dX) throw new Error(dX + " is not a valid character");
              var hX = aX;
              do {
                aX++
              } while (">" !== XX[aX] && aX < XX.length);
              LX.push(EX(XX.slice(hX + 1, aX)))
            }
          }
          return HX(LX, RX, cX)
        };

        function HX(XX, RX, CX) {
          var fX, aX = oX[0],
            nX = oX[1];
          for (fX = XX.length - 1; fX >= 0; fX--) aX = aX.add(XX[fX].times(nX)), nX = nX.times(RX);
          return CX ? aX.Ge() : aX
        }

        function sX(XX, CX) {
          if ((CX = RX(CX)).isZero()) {
            if (XX.isZero()) return {
              value: [0],
              isNegative: !1
            };
            throw new Error("Cannot convert nonzero numbers to base 0.")
          }
          if (CX.equals(-1)) {
            if (XX.isZero()) return {
              value: [0],
              isNegative: !1
            };
            if (XX.isNegative()) return {
              value: [].concat.apply([], Array.apply(null, Array(-XX.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
              isNegative: !1
            };
            var fX = Array.apply(null, Array(XX.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
            return fX.unshift([1]), {
              value: [].concat.apply([], fX),
              isNegative: !1
            }
          }
          var aX = !1;
          if (XX.isNegative() && CX.isPositive() && (aX = !0, XX = XX.abs()), CX.isUnit()) return XX.isZero() ? {
            value: [0],
            isNegative: !1
          } : {
            value: Array.apply(null, Array(XX.toJSNumber())).map(Number.prototype.valueOf, 1),
            isNegative: aX
          };
          for (var nX, AX = [], oX = XX; oX.isNegative() || oX.compareAbs(CX) >= 0;) {
            nX = oX.divmod(CX), oX = nX.quotient;
            var iX = nX.remainder;
            iX.isNegative() && (iX = CX.minus(iX).abs(), oX = oX.next()), AX.push(iX.toJSNumber())
          }
          return AX.push(oX.toJSNumber()), {
            value: AX.reverse(),
            isNegative: aX
          }
        }

        function OX(XX, RX, CX) {
          var fX = sX(XX, RX);
          return (fX.isNegative ? "-" : "") + fX.value.map((function(XX) {
            return function(XX, RX) {
              return XX < (RX = RX || nX).length ? RX[XX] : "<" + XX + ">"
            }(XX, CX)
          })).join("")
        }

        function gX(XX) {
          if (dX(+XX)) {
            var RX = +XX;
            if (RX === eX(RX)) return AX ? new cX(BigInt(RX)) : new LX(RX);
            throw new Error("Invalid integer: " + XX)
          }
          var CX = "-" === XX[0];
          CX && (XX = XX.slice(1));
          var fX = XX.split(/e/i);
          if (fX.length > 2) throw new Error("Invalid integer: " + fX.join("e"));
          if (2 === fX.length) {
            var aX = fX[1];
            if ("+" === aX[0] && (aX = aX.slice(1)), (aX = +aX) !== eX(aX) || !dX(aX)) throw new Error("Invalid integer: " + aX + " is not a valid exponent.");
            var nX = fX[0],
              oX = nX.indexOf(".");
            if (oX >= 0 && (aX -= nX.length - oX - 1, nX = nX.slice(0, oX) + nX.slice(oX + 1)), aX < 0) throw new Error("Cannot include negative exponent part for integers");
            XX = nX += new Array(aX + 1).join("0")
          }
          if (!/^([0-9][0-9]*)$/.test(XX)) throw new Error("Invalid integer: " + XX);
          if (AX) return new cX(BigInt(CX ? "-" + XX : XX));
          for (var hX = [], PX = XX.length, NX = PX - 7; PX > 0;) hX.push(+XX.slice(NX, PX)), (NX -= 7) < 0 && (NX = 0), PX -= 7;
          return GX(hX), new iX(hX, CX)
        }

        function EX(XX) {
          return "number" === typeof XX ? function(XX) {
            if (AX) return new cX(BigInt(XX));
            if (dX(XX)) {
              if (XX !== eX(XX)) throw new Error(XX + " is not an integer.");
              return new LX(XX)
            }
            return gX(XX.toString())
          }(XX) : "string" === typeof XX ? gX(XX) : "bigint" === typeof XX ? new cX(XX) : XX
        }
        iX.prototype.toArray = function(XX) {
          return sX(this, XX)
        }, LX.prototype.toArray = function(XX) {
          return sX(this, XX)
        }, cX.prototype.toArray = function(XX) {
          return sX(this, XX)
        }, iX.prototype.toString = function(RX, CX) {
          if (RX === XX && (RX = 10), 10 !== RX) return OX(this, RX, CX);
          for (var fX, aX = this.value, nX = aX.length, AX = String(aX[--nX]); --nX >= 0;) fX = String(aX[nX]), AX += "0000000".slice(fX.length) + fX;
          return (this.sign ? "-" : "") + AX
        }, LX.prototype.toString = function(RX, CX) {
          return RX === XX && (RX = 10), 10 != RX ? OX(this, RX, CX) : String(this.value)
        }, cX.prototype.toString = LX.prototype.toString, cX.prototype.toJSON = iX.prototype.toJSON = LX.prototype.toJSON = function() {
          return this.toString()
        }, iX.prototype.valueOf = function() {
          return parseInt(this.toString(), 10)
        }, iX.prototype.toJSNumber = iX.prototype.valueOf, LX.prototype.valueOf = function() {
          return this.value
        }, LX.prototype.toJSNumber = LX.prototype.valueOf, cX.prototype.valueOf = cX.prototype.toJSNumber = function() {
          return parseInt(this.toString(), 10)
        };
        for (var tX = 0; tX < 1e3; tX++) oX[tX] = EX(tX), tX > 0 && (oX[-tX] = EX(-tX));
        return oX.one = oX[1], oX.zero = oX[0], oX.minusOne = oX[-1], oX.max = YX, oX.min = DX, oX.gcd = IX, oX.lcm = function(XX, RX) {
          return XX = EX(XX).abs(), RX = EX(RX).abs(), XX.divide(IX(XX, RX)).multiply(RX)
        }, oX.isInstance = function(XX) {
          return XX instanceof iX || XX instanceof LX || XX instanceof cX
        }, oX.randBetween = function(XX, RX, fX) {
          XX = EX(XX), RX = EX(RX);
          var aX = fX || Math.random,
            nX = DX(XX, RX),
            AX = YX(XX, RX).subtract(nX).add(1);
          if (AX.isSmall) return nX.add(Math.floor(aX() * AX));
          for (var iX = sX(AX, CX).value, LX = [], cX = !0, dX = 0; dX < iX.length; dX++) {
            var hX = cX ? iX[dX] : CX,
              PX = eX(aX() * hX);
            LX.push(PX), PX < hX && (cX = !1)
          }
          return nX.add(oX.Qd(LX, CX, !1))
        }, oX.Qd = function(XX, RX, CX) {
          return HX(XX.map(EX), EX(RX || 10), CX)
        }, oX
      }();
      XX.hasOwnProperty("exports") && (XX.exports = RX)
    }(QC);
    var TC = nX(QC.exports);

    function uC(XX, RX, CX) {
      let fX = 0;
      for (let aX = 0; aX < CX; aX++) {
        const CX = XX[RX + aX];
        if (void 0 === CX) break;
        fX += CX * 16 ** aX
      }
      return fX
    }

    function jC(XX) {
      const RX = [];
      for (let CX = 0; CX < XX.length; CX++) {
        let fX = Number(XX[CX]);
        for (let XX = 0; fX || XX < RX.length; XX++) fX += 10 * (RX[XX] || 0), RX[XX] = fX % 16, fX = (fX - RX[XX]) / 16
      }
      return RX
    }
    class SC {
      static fromString(XX) {
        return new SC(function(XX) {
          const RX = jC(XX),
            CX = Array(4);
          for (let fX = 0; fX < 4; fX++) CX[3 - fX] = uC(RX, 4 * fX, 4);
          return CX
        }(XX), XX)
      }
      static fromBit(XX) {
        const RX = Array(4),
          CX = Math.floor(XX / 16);
        for (let fX = 0; fX < 4; fX++) RX[3 - fX] = fX === CX ? 1 << XX - 16 * CX : 0;
        return new SC(RX)
      }
      constructor(XX, RX) {
        this.parts = XX, this.str = RX
      }
      and(XX) {
        let {
          parts: RX
        } = XX;
        return new SC(this.parts.map(((XX, CX) => XX & RX[CX])))
      }
      or(XX) {
        let {
          parts: RX
        } = XX;
        return new SC(this.parts.map(((XX, CX) => XX | RX[CX])))
      }
      xor(XX) {
        let {
          parts: RX
        } = XX;
        return new SC(this.parts.map(((XX, CX) => XX ^ RX[CX])))
      }
      not() {
        return new SC(this.parts.map((XX => ~XX)))
      }
      equals(XX) {
        let {
          parts: RX
        } = XX;
        return this.parts.every(((XX, CX) => XX === RX[CX]))
      }
      toString() {
        if (null != this.str) return this.str;
        const XX = new Array(16);
        return this.parts.forEach(((RX, CX) => {
          const fX = jC(RX.toString());
          for (let aX = 0; aX < 4; aX++) XX[aX + 4 * CX] = fX[3 - aX] || 0
        })), this.str = TC.Qd(XX, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const zC = function() {
      try {
        return BigInt, !0
      } catch (XX) {
        return !1
      }
    }();
    zC && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const WC = {},
      ZC = zC ? function(XX) {
        return BigInt(XX)
      } : function(XX) {
        return XX instanceof SC ? XX : ("number" === typeof XX && (XX = XX.toString()), null != WC[XX] || (WC[XX] = SC.fromString(XX)), WC[XX])
      },
      JC = ZC(0),
      pC = zC ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : JC) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JC)
      } : function() {
        let XX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JC;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : JC).and(XX)
      },
      BC = zC ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : JC) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JC)
      } : function() {
        let XX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JC;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : JC).or(XX)
      },
      VC = zC ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : JC) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JC)
      } : function() {
        let XX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JC;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : JC).xor(XX)
      },
      MC = zC ? function(XX, RX) {
        return XX === RX
      } : function(XX, RX) {
        return null == XX || null == RX ? XX == RX : XX.equals(RX)
      };
    var UC, FC, xC, yC, kC = {
      combine: function() {
        let XX = arguments.length <= 0 ? void 0 : arguments[0];
        for (let RX = 1; RX < arguments.length; RX++) XX = BC(XX, RX < 0 || arguments.length <= RX ? void 0 : arguments[RX]);
        return XX
      },
      add: function(XX, RX) {
        return RX === JC ? XX : BC(XX, RX)
      },
      remove: function(XX, RX) {
        return RX === JC ? XX : VC(XX, pC(XX, RX))
      },
      filter: pC,
      invert: zC ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : JC)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : JC).not()
      },
      has: function(XX, RX) {
        return MC(pC(XX, RX), RX)
      },
      hasAny: function(XX, RX) {
        return !MC(pC(XX, RX), JC)
      },
      equals: MC,
      deserialize: ZC,
      getFlag: zC ? function(XX) {
        return BigInt(1) << BigInt(XX)
      } : function(XX) {
        return SC.fromBit(XX)
      }
    };
    ! function(XX) {
      XX[XX.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", XX[XX.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", XX[XX.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", XX[XX.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", XX[XX.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", XX[XX.RATELIMITED = 4002] = "RATELIMITED", XX[XX.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", XX[XX.INVALID_VERSION = 4004] = "INVALID_VERSION", XX[XX.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(UC || (UC = {})),
    function(XX) {
      XX[XX.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", XX[XX.INVALID_COMMAND = 4002] = "INVALID_COMMAND", XX[XX.INVALID_EVENT = 4004] = "INVALID_EVENT", XX[XX.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS"
    }(FC || (FC = {})),
    function(XX) {
      XX.LANDSCAPE = "landscape", XX.PORTRAIT = "portrait"
    }(xC || (xC = {})),
    function(XX) {
      XX.MOBILE = "mobile", XX.DESKTOP = "desktop"
    }(yC || (yC = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: kC.getFlag(0),
      ADMINISTRATOR: kC.getFlag(3)
    });

    function mC(XX) {
      return PC((RX => {
        var CX;
        const [fX] = null !== (CX = Object.entries(XX).find((XX => {
          let [, CX] = XX;
          return CX === RX
        }))) && void 0 !== CX ? CX : [];
        return null != RX && void 0 === fX ? XX.UNHANDLED : RX
      }), xR().or(yR()))
    }
    const vC = bC.object({
        image_url: bC.string()
      }),
      KC = bC.object({
        mediaUrl: bC.string().max(1024)
      }),
      qC = bC.object({
        access_token: bC.union([bC.string(), bC.null()]).optional()
      }),
      lC = bC.object({
        access_token: bC.string(),
        user: bC.object({
          username: bC.string(),
          discriminator: bC.string(),
          id: bC.string(),
          avatar: bC.union([bC.string(), bC.null()]).optional(),
          public_flags: bC.number(),
          global_name: bC.union([bC.string(), bC.null()]).optional()
        }),
        scopes: bC.array(function(XX) {
          const RX = MR().transform((RX => {
            const CX = XX.safeParse(RX);
            return CX.success ? CX.data : XX._def.defaultValue()
          }));
          return RX.overlayType = XX, RX
        }(bC.enum(["identify", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "gdm.join", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "bot", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.update", "applications.commands.permissions.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "relationships.read", "voice", "dm_channels.read", "role_connections.write"]).or(bC.literal(-1)).default(-1))),
        expires: bC.string(),
        application: bC.object({
          description: bC.string(),
          icon: bC.union([bC.string(), bC.null()]).optional(),
          id: bC.string(),
          rpc_origins: bC.array(bC.string()).optional(),
          name: bC.string()
        })
      }),
      YC = bC.object({
        participants: bC.array(bC.object({
          id: bC.string(),
          username: bC.string(),
          global_name: bC.union([bC.string(), bC.null()]).optional(),
          discriminator: bC.string(),
          avatar: bC.union([bC.string(), bC.null()]).optional(),
          flags: bC.number(),
          bot: bC.boolean(),
          avatar_decoration_data: bC.union([bC.object({
            asset: bC.string(),
            skuId: bC.string().optional()
          }), bC.null()]).optional(),
          premium_type: bC.union([bC.number(), bC.null()]).optional(),
          nickname: bC.string().optional()
        }))
      });
    var DC;
    ! function(XX) {
      XX.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", XX.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", XX.AUTHENTICATE = "AUTHENTICATE", XX.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS"
    }(DC || (DC = {}));
    const IC = bC.object({}).optional().nullable(),
      wC = bC.void(),
      HC = {
        [DC.INITIATE_IMAGE_UPLOAD]: {
          request: wC,
          response: vC
        },
        [DC.OPEN_SHARE_MOMENT_DIALOG]: {
          request: KC,
          response: IC
        },
        [DC.AUTHENTICATE]: {
          request: qC,
          response: lC
        },
        [DC.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: wC,
          response: YC
        }
      },
      sC = "DISPATCH";
    var OC;
    ! function(XX) {
      XX.AUTHORIZE = "AUTHORIZE", XX.AUTHENTICATE = "AUTHENTICATE", XX.GET_GUILDS = "GET_GUILDS", XX.GET_GUILD = "GET_GUILD", XX.GET_CHANNEL = "GET_CHANNEL", XX.GET_CHANNELS = "GET_CHANNELS", XX.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", XX.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", XX.SUBSCRIBE = "SUBSCRIBE", XX.UNSUBSCRIBE = "UNSUBSCRIBE", XX.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", XX.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", XX.SET_ACTIVITY = "SET_ACTIVITY", XX.GET_SKUS = "GET_SKUS", XX.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", XX.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", XX.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", XX.START_PURCHASE = "START_PURCHASE", XX.SET_CONFIG = "SET_CONFIG", XX.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", XX.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", XX.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", XX.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", XX.CAPTURE_LOG = "CAPTURE_LOG", XX.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", XX.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", XX.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", XX.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", XX.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", XX.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", XX.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS"
    }(OC || (OC = {}));
    const gC = OR({
        cmd: xR(),
        data: IR(),
        evt: YR(),
        nonce: xR()
      }).passthrough(),
      EC = (mC(Object.assign(Object.assign({}, lC.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), OR({
        id: xR(),
        username: xR(),
        discriminator: xR(),
        global_name: xR().optional().nullable(),
        avatar: xR().optional().nullable(),
        avatar_decoration_data: OR({
          asset: xR(),
          sku_id: xR().optional()
        }).nullable(),
        bot: vR(),
        flags: yR().optional().nullable(),
        premium_type: yR().optional().nullable()
      })),
      tC = OR({
        user: EC,
        nick: xR().optional().nullable(),
        roles: sR(xR()),
        joined_at: xR(),
        deaf: vR(),
        mute: vR()
      }),
      rC = OR({
        id: xR(),
        name: xR().optional().nullable(),
        roles: sR(xR()).optional().nullable(),
        user: EC.optional().nullable(),
        require_colons: vR().optional().nullable(),
        managed: vR().optional().nullable(),
        animated: vR().optional().nullable(),
        available: vR().optional().nullable()
      }),
      Xf = OR({
        mute: vR(),
        deaf: vR(),
        self_mute: vR(),
        self_deaf: vR(),
        suppress: vR()
      }),
      Rf = OR({
        mute: vR(),
        nick: xR(),
        user: EC,
        voice_state: Xf,
        volume: yR()
      }),
      Cf = mC({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      ff = OR({
        name: xR(),
        type: yR(),
        url: xR().optional().nullable(),
        created_at: yR().optional().nullable(),
        timestamps: OR({
          start: yR(),
          end: yR()
        }).partial().optional().nullable(),
        application_id: xR().optional().nullable(),
        details: xR().optional().nullable(),
        state: xR().optional().nullable(),
        emoji: rC.optional().nullable(),
        party: OR({
          id: xR().optional().nullable(),
          size: sR(yR()).optional().nullable()
        }).optional().nullable(),
        assets: OR({
          large_image: xR().nullable(),
          large_text: xR().nullable(),
          small_image: xR().nullable(),
          small_text: xR().nullable()
        }).partial().optional().nullable(),
        secrets: OR({
          join: xR(),
          match: xR()
        }).partial().optional().nullable(),
        instance: vR().optional().nullable(),
        flags: yR().optional().nullable()
      }),
      af = OR({
        id: xR(),
        type: mC({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: xR(),
        deny: xR()
      }),
      nf = {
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
      Af = OR({
        id: xR(),
        type: mC(nf),
        guild_id: xR().optional().nullable(),
        position: yR().optional().nullable(),
        permission_overwrites: sR(af).optional().nullable(),
        name: xR().optional().nullable(),
        topic: xR().optional().nullable(),
        nsfw: vR().optional().nullable(),
        last_message_id: xR().optional().nullable(),
        bitrate: yR().optional().nullable(),
        user_limit: yR().optional().nullable(),
        rate_limit_per_user: yR().optional().nullable(),
        recipients: sR(EC).optional().nullable(),
        icon: xR().optional().nullable(),
        owner_id: xR().optional().nullable(),
        application_id: xR().optional().nullable(),
        parent_id: xR().optional().nullable(),
        last_pin_timestamp: xR().optional().nullable()
      }),
      of = OR({
        user: EC,
        guild_id: xR(),
        status: Cf,
        activities: sR(ff),
        client_status: OR({
          desktop: Cf,
          mobile: Cf,
          web: Cf
        }).partial()
      }),
      Lf = OR({
        id: xR(),
        name: xR(),
        color: yR(),
        hoist: vR(),
        position: yR(),
        permissions: xR(),
        managed: vR(),
        mentionable: vR()
      }),
      df = (OR({
        id: xR(),
        name: xR(),
        owner_id: xR(),
        icon: xR().nullable(),
        icon_hash: xR().optional().nullable(),
        splash: xR().nullable(),
        discovery_splash: xR().nullable(),
        owner: vR().optional().nullable(),
        permissions: xR().optional().nullable(),
        region: xR(),
        afk_channel_id: xR().nullable(),
        afk_timeout: yR(),
        widget_enabled: vR().optional().nullable(),
        widget_channel_id: xR().optional().nullable(),
        verification_level: yR(),
        default_message_notifications: yR(),
        explicit_content_filter: yR(),
        roles: sR(Lf),
        emojis: sR(rC),
        features: sR(xR()),
        mfa_level: yR(),
        application_id: xR().nullable(),
        system_channel_id: xR().nullable(),
        system_channel_flags: yR(),
        rules_channel_id: xR().nullable(),
        joined_at: xR().optional().nullable(),
        large: vR().optional().nullable(),
        unavailable: vR().optional().nullable(),
        member_count: yR().optional().nullable(),
        voice_states: sR(Xf).optional().nullable(),
        members: sR(tC).optional().nullable(),
        channels: sR(Af).optional().nullable(),
        presences: sR(of).optional().nullable(),
        max_presences: yR().optional().nullable(),
        max_members: yR().optional().nullable(),
        vanity_url_code: xR().nullable(),
        description: xR().nullable(),
        banner: xR().nullable(),
        premium_tier: yR(),
        premium_subscription_count: yR().optional().nullable(),
        preferred_locale: xR(),
        public_updates_channel_id: xR().nullable(),
        max_video_channel_users: yR().optional().nullable(),
        approximate_member_count: yR().optional().nullable(),
        approximate_presence_count: yR().optional().nullable()
      }), OR({
        id: xR(),
        guild_id: xR(),
        type: yR(),
        name: xR()
      })),
      hf = OR({
        id: xR(),
        filename: xR(),
        size: yR(),
        url: xR(),
        proxy_url: xR(),
        height: yR().optional().nullable(),
        width: yR().optional().nullable()
      }),
      Pf = OR({
        text: xR(),
        icon_url: xR().optional().nullable(),
        proxy_icon_url: xR().optional().nullable()
      }),
      Gf = OR({
        url: xR().optional().nullable(),
        proxy_url: xR().optional().nullable(),
        height: yR().optional().nullable(),
        width: yR().optional().nullable()
      }),
      Nf = Gf.omit({
        proxy_url: !0
      }),
      ef = OR({
        name: xR().optional().nullable(),
        url: xR().optional().nullable()
      }),
      bf = OR({
        name: xR().optional().nullable(),
        url: xR().optional().nullable(),
        icon_url: xR().optional().nullable(),
        proxy_icon_url: xR().optional().nullable()
      }),
      Qf = OR({
        name: xR(),
        value: xR(),
        inline: vR()
      }),
      Tf = OR({
        title: xR().optional().nullable(),
        type: xR().optional().nullable(),
        description: xR().optional().nullable(),
        url: xR().optional().nullable(),
        timestamp: xR().optional().nullable(),
        color: yR().optional().nullable(),
        footer: Pf.optional().nullable(),
        image: Gf.optional().nullable(),
        thumbnail: Gf.optional().nullable(),
        video: Nf.optional().nullable(),
        provider: ef.optional().nullable(),
        author: bf.optional().nullable(),
        fields: sR(Qf).optional().nullable()
      }),
      uf = OR({
        count: yR(),
        me: vR(),
        emoji: rC
      }),
      jf = OR({
        type: yR(),
        party_id: xR().optional().nullable()
      }),
      Sf = OR({
        id: xR(),
        cover_image: xR().optional().nullable(),
        description: xR(),
        icon: xR().optional().nullable(),
        name: xR()
      }),
      zf = OR({
        message_id: xR().optional().nullable(),
        channel_id: xR().optional().nullable(),
        guild_id: xR().optional().nullable()
      }),
      Wf = OR({
        id: xR(),
        channel_id: xR(),
        guild_id: xR().optional().nullable(),
        author: EC.optional().nullable(),
        member: tC.optional().nullable(),
        content: xR(),
        timestamp: xR(),
        edited_timestamp: xR().optional().nullable(),
        tts: vR(),
        mention_everyone: vR(),
        mentions: sR(EC),
        mention_roles: sR(xR()),
        mention_channels: sR(df),
        attachments: sR(hf),
        embeds: sR(Tf),
        reactions: sR(uf).optional().nullable(),
        nonce: ER([xR(), yR()]).optional().nullable(),
        pinned: vR(),
        webhook_id: xR().optional().nullable(),
        type: yR(),
        activity: jf.optional().nullable(),
        application: Sf.optional().nullable(),
        message_reference: zf.optional().nullable(),
        flags: yR().optional().nullable(),
        stickers: sR(IR()).optional().nullable(),
        referenced_message: IR().optional().nullable()
      }),
      Zf = OR({
        id: xR(),
        name: xR()
      }),
      Jf = OR({
        type: mC({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: yR(),
        name: xR()
      }),
      pf = OR({
        type: mC({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: vR(),
        threshold: yR(),
        shortcut: sR(Jf),
        delay: yR()
      }),
      Bf = OR({
        device_id: xR(),
        volume: yR(),
        available_devices: sR(Zf)
      }),
      Vf = (OR({
        type: mC({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: xR(),
        vendor: OR({
          name: xR(),
          url: xR()
        }),
        model: OR({
          name: xR(),
          url: xR()
        }),
        related: sR(xR()),
        echo_cancellation: vR().optional().nullable(),
        noise_suppression: vR().optional().nullable(),
        automatic_gain_control: vR().optional().nullable(),
        hardware_mute: vR().optional().nullable()
      }), OR({
        id: xR(),
        name: xR(),
        type: mC({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: OR({
          amount: yR(),
          currency: xR()
        }),
        application_id: xR(),
        flags: yR(),
        release_date: xR().nullable()
      })),
      Mf = OR({
        id: xR(),
        sku_id: xR(),
        application_id: xR(),
        user_id: xR(),
        gift_code_flags: yR(),
        type: mC({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: xR().optional().nullable(),
        branches: sR(xR()).optional().nullable(),
        starts_at: xR().optional().nullable(),
        ends_at: xR().optional().nullable(),
        parent_id: xR().optional().nullable(),
        consumed: vR().optional().nullable(),
        deleted: vR().optional().nullable(),
        gift_code_batch_id: xR().optional().nullable()
      }),
      Uf = (mC({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), mC({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      Ff = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      xf = (mC(Ff), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      yf = (mC(xf), "ERROR");
    var kf;
    ! function(XX) {
      XX.READY = "READY", XX.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", XX.SPEAKING_START = "SPEAKING_START", XX.SPEAKING_STOP = "SPEAKING_STOP", XX.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", XX.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", XX.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", XX.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", XX.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", XX.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE"
    }(kf || (kf = {}));
    const mf = gC.extend({
        evt: iC(kf),
        nonce: xR().nullable(),
        cmd: AC(sC),
        data: OR({}).passthrough()
      }),
      vf = gC.extend({
        evt: AC(yf),
        data: OR({
          code: yR(),
          message: xR().optional()
        }).passthrough(),
        cmd: iC(OC),
        nonce: xR().nullable()
      }),
      Kf = mf.extend({
        evt: xR()
      }),
      qf = ER([mf, Kf, vf]);
    const lf = {
      [kf.READY]: {
        payload: mf.extend({
          evt: AC(kf.READY),
          data: OR({
            v: yR(),
            config: OR({
              cdn_host: xR().optional(),
              api_endpoint: xR(),
              environment: xR()
            }),
            user: OR({
              id: xR(),
              username: xR(),
              discriminator: xR(),
              avatar: xR().optional()
            }).optional()
          })
        })
      },
      [kf.VOICE_STATE_UPDATE]: {
        payload: mf.extend({
          evt: AC(kf.VOICE_STATE_UPDATE),
          data: Rf
        }),
        subscribeArgs: OR({
          channel_id: xR()
        })
      },
      [kf.SPEAKING_START]: {
        payload: mf.extend({
          evt: AC(kf.SPEAKING_START),
          data: OR({
            lobby_id: xR().optional(),
            channel_id: xR().optional(),
            user_id: xR()
          })
        }),
        subscribeArgs: OR({
          lobby_id: xR().nullable().optional(),
          channel_id: xR().nullable().optional()
        })
      },
      [kf.SPEAKING_STOP]: {
        payload: mf.extend({
          evt: AC(kf.SPEAKING_STOP),
          data: OR({
            lobby_id: xR().optional(),
            channel_id: xR().optional(),
            user_id: xR()
          })
        }),
        subscribeArgs: OR({
          lobby_id: xR().nullable().optional(),
          channel_id: xR().nullable().optional()
        })
      },
      [kf.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: mf.extend({
          evt: AC(kf.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: OR({
            layout_mode: mC(xf)
          })
        })
      },
      [kf.ORIENTATION_UPDATE]: {
        payload: mf.extend({
          evt: AC(kf.ORIENTATION_UPDATE),
          data: OR({
            screen_orientation: mC(Ff),
            orientation: iC(xC)
          })
        })
      },
      [kf.CURRENT_USER_UPDATE]: {
        payload: mf.extend({
          evt: AC(kf.CURRENT_USER_UPDATE),
          data: EC
        })
      },
      [kf.ENTITLEMENT_CREATE]: {
        payload: mf.extend({
          evt: AC(kf.ENTITLEMENT_CREATE),
          data: OR({
            entitlement: Mf
          })
        })
      },
      [kf.THERMAL_STATE_UPDATE]: {
        payload: mf.extend({
          evt: AC(kf.THERMAL_STATE_UPDATE),
          data: OR({
            thermal_state: Uf
          })
        })
      },
      [kf.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: mf.extend({
          evt: AC(kf.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: OR({
            participants: YC.shape.participants
          })
        })
      }
    };
    const Yf = OR({}).nullable(),
      Df = OR({
        code: xR()
      }),
      If = OR({
        guilds: sR(OR({
          id: xR(),
          name: xR()
        }))
      }),
      wf = OR({
        id: xR(),
        name: xR(),
        icon_url: xR().optional(),
        members: sR(tC)
      }),
      Hf = OR({
        id: xR(),
        type: mC(nf),
        guild_id: xR().optional().nullable(),
        name: xR().optional().nullable(),
        topic: xR().optional().nullable(),
        bitrate: yR().optional().nullable(),
        user_limit: yR().optional().nullable(),
        position: yR().optional().nullable(),
        voice_states: sR(Rf),
        messages: sR(Wf)
      }),
      sf = OR({
        channels: sR(Af)
      }),
      Of = (Hf.nullable(), Hf.nullable()),
      gf = Hf.nullable(),
      Ef = (OR({
        input: Bf,
        output: Bf,
        mode: pf,
        automatic_gain_control: vR(),
        echo_cancellation: vR(),
        noise_suppression: vR(),
        qos: vR(),
        silence_warning: vR(),
        deaf: vR(),
        mute: vR()
      }), OR({
        evt: xR()
      })),
      tf = OR({
        shortcut: Jf
      }),
      rf = ff,
      Xa = OR({
        skus: sR(Vf)
      }),
      Ra = OR({
        entitlements: sR(Mf)
      }),
      Ca = sR(Mf).nullable(),
      fa = OR({
        use_interactive_pip: vR()
      }),
      aa = OR({
        locale: xR()
      }),
      na = OR({
        enabled: vR()
      }),
      Aa = OR({
        permissions: mR().or(xR())
      }),
      oa = OR({
        iosKeyboardResizesView: dC(vR())
      }),
      ia = gC.extend({
        cmd: iC(OC),
        evt: YR()
      });

    function La(XX) {
      let {
        cmd: RX,
        data: CX
      } = XX;
      switch (RX) {
        case OC.AUTHORIZE:
          return Df.parse(CX);
        case OC.CAPTURE_SHORTCUT:
          return tf.parse(CX);
        case OC.ENCOURAGE_HW_ACCELERATION:
          return na.parse(CX);
        case OC.GET_CHANNEL:
          return Hf.parse(CX);
        case OC.GET_CHANNELS:
          return sf.parse(CX);
        case OC.GET_CHANNEL_PERMISSIONS:
          return Aa.parse(CX);
        case OC.GET_GUILD:
          return wf.parse(CX);
        case OC.GET_GUILDS:
          return If.parse(CX);
        case OC.GET_PLATFORM_BEHAVIORS:
          return oa.parse(CX);
        case OC.GET_CHANNEL:
          return Hf.parse(CX);
        case OC.SELECT_TEXT_CHANNEL:
          return gf.parse(CX);
        case OC.SELECT_VOICE_CHANNEL:
          return Of.parse(CX);
        case OC.SET_ACTIVITY:
          return rf.parse(CX);
        case OC.GET_SKUS_EMBEDDED:
          return Xa.parse(CX);
        case OC.GET_ENTITLEMENTS_EMBEDDED:
          return Ra.parse(CX);
        case OC.SET_CONFIG:
          return fa.parse(CX);
        case OC.START_PURCHASE:
          return Ca.parse(CX);
        case OC.SUBSCRIBE:
        case OC.UNSUBSCRIBE:
          return Ef.parse(CX);
        case OC.USER_SETTINGS_GET_LOCALE:
          return aa.parse(CX);
        case OC.OPEN_EXTERNAL_LINK:
        case OC.SET_ORIENTATION_LOCK_STATE:
        case OC.SET_CERTIFIED_DEVICES:
        case OC.SEND_ANALYTICS_EVENT:
        case OC.OPEN_INVITE_DIALOG:
        case OC.CAPTURE_LOG:
        case OC.GET_SKUS:
        case OC.GET_ENTITLEMENTS:
          return Yf.parse(CX);
        case OC.AUTHENTICATE:
        case OC.INITIATE_IMAGE_UPLOAD:
        case OC.OPEN_SHARE_MOMENT_DIALOG:
        case OC.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
          const {
            response: XX
          } = HC[RX];
          return XX.parse(CX);
        default:
          ! function(XX, RX) {
            throw RX
          }(0, new Error(`Unrecognized command ${RX}`))
      }
    }
    OR({
      frame_id: xR(),
      platform: iC(yC).optional().nullable()
    }), OR({
      v: AC(1),
      encoding: AC("json").optional(),
      client_id: xR(),
      frame_id: xR()
    });
    const ca = OR({
        code: yR(),
        message: xR().optional()
      }),
      da = OR({
        evt: xR().nullable(),
        nonce: xR().nullable(),
        data: IR().nullable(),
        cmd: xR()
      }).passthrough();

    function ha(XX) {
      const RX = da.parse(XX);
      return null != RX.evt ? RX.evt === yf ? vf.parse(RX) : function(XX) {
        const RX = XX.evt;
        if (!(RX in kf)) throw new Error(`Unrecognized event type ${XX.evt}`);
        return lf[RX].payload.parse(XX)
      }(qf.parse(RX)) : function(XX) {
        return Object.assign(Object.assign({}, XX), {
          data: La(XX)
        })
      }(ia.passthrough().parse(RX))
    }

    function Pa(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const aX = gC.extend({
        cmd: AC(RX),
        data: CX
      });
      return async CX => {
        const nX = await XX({
          cmd: RX,
          args: CX,
          transfer: fX(CX)
        });
        return aX.parse(nX).data
      }
    }

    function Ga(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const CX = HC[XX].response,
        fX = gC.extend({
          cmd: AC(XX),
          data: CX
        });
      return CX => async aX => {
        const nX = await CX({
          cmd: XX,
          args: aX,
          transfer: RX(aX)
        });
        return fX.parse(nX).data
      }
    }
    const Na = Ga(DC.AUTHENTICATE),
      ea = XX => Pa(XX, OC.AUTHORIZE, Df),
      ba = XX => Pa(XX, OC.CAPTURE_LOG, Yf),
      Qa = XX => Pa(XX, OC.ENCOURAGE_HW_ACCELERATION, na),
      Ta = XX => Pa(XX, OC.GET_ENTITLEMENTS_EMBEDDED, Ra),
      ua = XX => Pa(XX, OC.GET_SKUS_EMBEDDED, Xa),
      ja = XX => Pa(XX, OC.GET_CHANNEL_PERMISSIONS, Aa),
      Sa = XX => Pa(XX, OC.GET_PLATFORM_BEHAVIORS, oa),
      za = XX => Pa(XX, OC.OPEN_EXTERNAL_LINK, Yf),
      Wa = XX => Pa(XX, OC.OPEN_INVITE_DIALOG, Yf),
      Za = Ga(DC.OPEN_SHARE_MOMENT_DIALOG);
    ff.UP({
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
      type: ff.shape.type.optional(),
      instance: ff.shape.instance.optional()
    }).nullable();
    const Ja = XX => Pa(XX, OC.SET_ACTIVITY, rf),
      pa = XX => Pa(XX, OC.SET_CONFIG, fa);
    const Ba = XX => ({
        lock_state: XX.lock_state,
        picture_in_picture_lock_state: XX.picture_in_picture_lock_state
      }),
      Va = XX => function(XX) {
        let {
          sendCommand: RX,
          cmd: CX,
          response: fX,
          fallbackTransform: aX,
          transferTransform: nX = () => {}
        } = XX;
        const AX = gC.extend({
          cmd: AC(CX),
          data: fX
        });
        return async XX => {
          try {
            const fX = await RX({
              cmd: CX,
              args: XX,
              transfer: nX(XX)
            });
            return AX.parse(fX).data
          } catch (fX) {
            if (fX.code === FC.INVALID_PAYLOAD) {
              const fX = aX(XX),
                oX = await RX({
                  cmd: CX,
                  args: fX,
                  transfer: nX(fX)
                });
              return AX.parse(oX).data
            }
            throw fX
          }
        }
      }({
        sendCommand: XX,
        cmd: OC.SET_ORIENTATION_LOCK_STATE,
        response: Yf,
        fallbackTransform: Ba
      }),
      Ma = XX => Pa(XX, OC.START_PURCHASE, Ca),
      Ua = XX => Pa(XX, OC.USER_SETTINGS_GET_LOCALE, aa),
      Fa = Ga(DC.INITIATE_IMAGE_UPLOAD),
      xa = XX => Pa(XX, OC.GET_CHANNEL, Hf),
      ya = Ga(DC.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS);
    var ka = /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000)$/i;

    function ma(XX) {
      return "string" === typeof XX && ka.test(XX)
    }
    for (var va = [], Ka = 0; Ka < 256; ++Ka) va.push((Ka + 256).toString(16).substr(1));

    function qa(XX) {
      var RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        CX = (va[XX[RX + 0]] + va[XX[RX + 1]] + va[XX[RX + 2]] + va[XX[RX + 3]] + "-" + va[XX[RX + 4]] + va[XX[RX + 5]] + "-" + va[XX[RX + 6]] + va[XX[RX + 7]] + "-" + va[XX[RX + 8]] + va[XX[RX + 9]] + "-" + va[XX[RX + 10]] + va[XX[RX + 11]] + va[XX[RX + 12]] + va[XX[RX + 13]] + va[XX[RX + 14]] + va[XX[RX + 15]]).toLowerCase();
      if (!ma(CX)) throw TypeError("Stringified UUID is invalid");
      return CX
    }
    var la;

    function Ya(XX, RX, CX) {
      function fX(XX, fX, aX, nX) {
        if ("string" === typeof XX && (XX = function(XX) {
            XX = unescape(encodeURIComponent(XX));
            for (var RX = [], CX = 0; CX < XX.length; ++CX) RX.push(XX.charCodeAt(CX));
            return RX
          }(XX)), "string" === typeof fX && (fX = function(XX) {
            if (!ma(XX)) throw TypeError("Invalid UUID");
            var RX, CX = new Uint8Array(16);
            return CX[0] = (RX = parseInt(XX.slice(0, 8), 16)) >>> 24, CX[1] = RX >>> 16 & 255, CX[2] = RX >>> 8 & 255, CX[3] = 255 & RX, CX[4] = (RX = parseInt(XX.slice(9, 13), 16)) >>> 8, CX[5] = 255 & RX, CX[6] = (RX = parseInt(XX.slice(14, 18), 16)) >>> 8, CX[7] = 255 & RX, CX[8] = (RX = parseInt(XX.slice(19, 23), 16)) >>> 8, CX[9] = 255 & RX, CX[10] = (RX = parseInt(XX.slice(24, 36), 16)) / 1099511627776 & 255, CX[11] = RX / 4294967296 & 255, CX[12] = RX >>> 24 & 255, CX[13] = RX >>> 16 & 255, CX[14] = RX >>> 8 & 255, CX[15] = 255 & RX, CX
          }(fX)), 16 !== fX.length) throw TypeError("Namespace must be array-like (16 iterable integer values, 0-255)");
        var AX = new Uint8Array(16 + XX.length);
        if (AX.set(fX), AX.set(XX, fX.length), (AX = CX(AX))[6] = 15 & AX[6] | RX, AX[8] = 63 & AX[8] | 128, aX) {
          nX = nX || 0;
          for (var oX = 0; oX < 16; ++oX) aX[nX + oX] = AX[oX];
          return aX
        }
        return qa(AX)
      }
      try {
        fX.name = XX
      } catch (aX) {}
      return fX.DNS = "6ba7b810-9dad-11d1-80b4-00c04fd430c8", fX.URL = "6ba7b811-9dad-11d1-80b4-00c04fd430c8", fX
    }

    function Da(XX) {
      return 14 + (XX + 64 >>> 9 << 4) + 1
    }

    function Ia(XX, RX) {
      var CX = (65535 & XX) + (65535 & RX);
      return (XX >> 16) + (RX >> 16) + (CX >> 16) << 16 | 65535 & CX
    }

    function wa(XX, RX, CX, fX, aX, nX) {
      return Ia((AX = Ia(Ia(RX, XX), Ia(fX, nX))) << (oX = aX) | AX >>> 32 - oX, CX);
      var AX, oX
    }

    function Ha(XX, RX, CX, fX, aX, nX, AX) {
      return wa(RX & CX | ~RX & fX, XX, RX, aX, nX, AX)
    }

    function sa(XX, RX, CX, fX, aX, nX, AX) {
      return wa(RX & fX | CX & ~fX, XX, RX, aX, nX, AX)
    }

    function Oa(XX, RX, CX, fX, aX, nX, AX) {
      return wa(RX ^ CX ^ fX, XX, RX, aX, nX, AX)
    }

    function ga(XX, RX, CX, fX, aX, nX, AX) {
      return wa(CX ^ (RX | ~fX), XX, RX, aX, nX, AX)
    }
    Ya("v3", 48, (function(XX) {
      if ("string" === typeof XX) {
        var RX = unescape(encodeURIComponent(XX));
        XX = new Uint8Array(RX.length);
        for (var CX = 0; CX < RX.length; ++CX) XX[CX] = RX.charCodeAt(CX)
      }
      return function(XX) {
        for (var RX = [], CX = 32 * XX.length, fX = "0123456789abcdef", aX = 0; aX < CX; aX += 8) {
          var nX = XX[aX >> 5] >>> aX % 32 & 255,
            AX = parseInt(fX.charAt(nX >>> 4 & 15) + fX.charAt(15 & nX), 16);
          RX.push(AX)
        }
        return RX
      }(function(XX, RX) {
        XX[RX >> 5] |= 128 << RX % 32, XX[Da(RX) - 1] = RX;
        for (var CX = 1732584193, fX = -271733879, aX = -1732584194, nX = 271733878, AX = 0; AX < XX.length; AX += 16) {
          var oX = CX,
            iX = fX,
            LX = aX,
            cX = nX;
          CX = Ha(CX, fX, aX, nX, XX[AX], 7, -680876936), nX = Ha(nX, CX, fX, aX, XX[AX + 1], 12, -389564586), aX = Ha(aX, nX, CX, fX, XX[AX + 2], 17, 606105819), fX = Ha(fX, aX, nX, CX, XX[AX + 3], 22, -1044525330), CX = Ha(CX, fX, aX, nX, XX[AX + 4], 7, -176418897), nX = Ha(nX, CX, fX, aX, XX[AX + 5], 12, 1200080426), aX = Ha(aX, nX, CX, fX, XX[AX + 6], 17, -1473231341), fX = Ha(fX, aX, nX, CX, XX[AX + 7], 22, -45705983), CX = Ha(CX, fX, aX, nX, XX[AX + 8], 7, 1770035416), nX = Ha(nX, CX, fX, aX, XX[AX + 9], 12, -1958414417), aX = Ha(aX, nX, CX, fX, XX[AX + 10], 17, -42063), fX = Ha(fX, aX, nX, CX, XX[AX + 11], 22, -1990404162), CX = Ha(CX, fX, aX, nX, XX[AX + 12], 7, 1804603682), nX = Ha(nX, CX, fX, aX, XX[AX + 13], 12, -40341101), aX = Ha(aX, nX, CX, fX, XX[AX + 14], 17, -1502002290), CX = sa(CX, fX = Ha(fX, aX, nX, CX, XX[AX + 15], 22, 1236535329), aX, nX, XX[AX + 1], 5, -165796510), nX = sa(nX, CX, fX, aX, XX[AX + 6], 9, -1069501632), aX = sa(aX, nX, CX, fX, XX[AX + 11], 14, 643717713), fX = sa(fX, aX, nX, CX, XX[AX], 20, -373897302), CX = sa(CX, fX, aX, nX, XX[AX + 5], 5, -701558691), nX = sa(nX, CX, fX, aX, XX[AX + 10], 9, 38016083), aX = sa(aX, nX, CX, fX, XX[AX + 15], 14, -660478335), fX = sa(fX, aX, nX, CX, XX[AX + 4], 20, -405537848), CX = sa(CX, fX, aX, nX, XX[AX + 9], 5, 568446438), nX = sa(nX, CX, fX, aX, XX[AX + 14], 9, -1019803690), aX = sa(aX, nX, CX, fX, XX[AX + 3], 14, -187363961), fX = sa(fX, aX, nX, CX, XX[AX + 8], 20, 1163531501), CX = sa(CX, fX, aX, nX, XX[AX + 13], 5, -1444681467), nX = sa(nX, CX, fX, aX, XX[AX + 2], 9, -51403784), aX = sa(aX, nX, CX, fX, XX[AX + 7], 14, 1735328473), CX = Oa(CX, fX = sa(fX, aX, nX, CX, XX[AX + 12], 20, -1926607734), aX, nX, XX[AX + 5], 4, -378558), nX = Oa(nX, CX, fX, aX, XX[AX + 8], 11, -2022574463), aX = Oa(aX, nX, CX, fX, XX[AX + 11], 16, 1839030562), fX = Oa(fX, aX, nX, CX, XX[AX + 14], 23, -35309556), CX = Oa(CX, fX, aX, nX, XX[AX + 1], 4, -1530992060), nX = Oa(nX, CX, fX, aX, XX[AX + 4], 11, 1272893353), aX = Oa(aX, nX, CX, fX, XX[AX + 7], 16, -155497632), fX = Oa(fX, aX, nX, CX, XX[AX + 10], 23, -1094730640), CX = Oa(CX, fX, aX, nX, XX[AX + 13], 4, 681279174), nX = Oa(nX, CX, fX, aX, XX[AX], 11, -358537222), aX = Oa(aX, nX, CX, fX, XX[AX + 3], 16, -722521979), fX = Oa(fX, aX, nX, CX, XX[AX + 6], 23, 76029189), CX = Oa(CX, fX, aX, nX, XX[AX + 9], 4, -640364487), nX = Oa(nX, CX, fX, aX, XX[AX + 12], 11, -421815835), aX = Oa(aX, nX, CX, fX, XX[AX + 15], 16, 530742520), CX = ga(CX, fX = Oa(fX, aX, nX, CX, XX[AX + 2], 23, -995338651), aX, nX, XX[AX], 6, -198630844), nX = ga(nX, CX, fX, aX, XX[AX + 7], 10, 1126891415), aX = ga(aX, nX, CX, fX, XX[AX + 14], 15, -1416354905), fX = ga(fX, aX, nX, CX, XX[AX + 5], 21, -57434055), CX = ga(CX, fX, aX, nX, XX[AX + 12], 6, 1700485571), nX = ga(nX, CX, fX, aX, XX[AX + 3], 10, -1894986606), aX = ga(aX, nX, CX, fX, XX[AX + 10], 15, -1051523), fX = ga(fX, aX, nX, CX, XX[AX + 1], 21, -2054922799), CX = ga(CX, fX, aX, nX, XX[AX + 8], 6, 1873313359), nX = ga(nX, CX, fX, aX, XX[AX + 15], 10, -30611744), aX = ga(aX, nX, CX, fX, XX[AX + 6], 15, -1560198380), fX = ga(fX, aX, nX, CX, XX[AX + 13], 21, 1309151649), CX = ga(CX, fX, aX, nX, XX[AX + 4], 6, -145523070), nX = ga(nX, CX, fX, aX, XX[AX + 11], 10, -1120210379), aX = ga(aX, nX, CX, fX, XX[AX + 2], 15, 718787259), fX = ga(fX, aX, nX, CX, XX[AX + 9], 21, -343485551), CX = Ia(CX, oX), fX = Ia(fX, iX), aX = Ia(aX, LX), nX = Ia(nX, cX)
        }
        return [CX, fX, aX, nX]
      }(function(XX) {
        if (0 === XX.length) return [];
        for (var RX = 8 * XX.length, CX = new Uint32Array(Da(RX)), fX = 0; fX < RX; fX += 8) CX[fX >> 5] |= (255 & XX[fX / 8]) << fX % 32;
        return CX
      }(XX), 8 * XX.length))
    }));
    var Ea = new Uint8Array(16);

    function ta() {
      if (!la && !(la = "undefined" !== typeof crypto && crypto.getRandomValues && crypto.getRandomValues.bind(crypto) || "undefined" !== typeof msCrypto && "function" === typeof msCrypto.getRandomValues && msCrypto.getRandomValues.bind(msCrypto))) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
      return la(Ea)
    }

    function ra(XX, RX, CX) {
      var fX = (XX = XX || {}).random || (XX.rng || ta)();
      if (fX[6] = 15 & fX[6] | 64, fX[8] = 63 & fX[8] | 128, RX) {
        CX = CX || 0;
        for (var aX = 0; aX < 16; ++aX) RX[CX + aX] = fX[aX];
        return RX
      }
      return qa(fX)
    }

    function Xn(XX, RX, CX, fX) {
      switch (XX) {
        case 0:
          return RX & CX ^ ~RX & fX;
        case 1:
        case 3:
          return RX ^ CX ^ fX;
        case 2:
          return RX & CX ^ RX & fX ^ CX & fX
      }
    }

    function Rn(XX, RX) {
      return XX << RX | XX >>> 32 - RX
    }
    Ya("v5", 80, (function(XX) {
      var RX = [1518500249, 1859775393, 2400959708, 3395469782],
        CX = [1732584193, 4023233417, 2562383102, 271733878, 3285377520];
      if ("string" === typeof XX) {
        var fX = unescape(encodeURIComponent(XX));
        XX = [];
        for (var aX = 0; aX < fX.length; ++aX) XX.push(fX.charCodeAt(aX))
      } else Array.isArray(XX) || (XX = Array.prototype.slice.call(XX));
      XX.push(128);
      for (var nX = XX.length / 4 + 2, AX = Math.ceil(nX / 16), oX = new Array(AX), iX = 0; iX < AX; ++iX) {
        for (var LX = new Uint32Array(16), cX = 0; cX < 16; ++cX) LX[cX] = XX[64 * iX + 4 * cX] << 24 | XX[64 * iX + 4 * cX + 1] << 16 | XX[64 * iX + 4 * cX + 2] << 8 | XX[64 * iX + 4 * cX + 3];
        oX[iX] = LX
      }
      oX[AX - 1][14] = 8 * (XX.length - 1) / Math.pow(2, 32), oX[AX - 1][14] = Math.floor(oX[AX - 1][14]), oX[AX - 1][15] = 8 * (XX.length - 1) & 4294967295;
      for (var dX = 0; dX < AX; ++dX) {
        for (var hX = new Uint32Array(80), PX = 0; PX < 16; ++PX) hX[PX] = oX[dX][PX];
        for (var GX = 16; GX < 80; ++GX) hX[GX] = Rn(hX[GX - 3] ^ hX[GX - 8] ^ hX[GX - 14] ^ hX[GX - 16], 1);
        for (var NX = CX[0], eX = CX[1], bX = CX[2], QX = CX[3], TX = CX[4], uX = 0; uX < 80; ++uX) {
          var jX = Math.floor(uX / 20),
            SX = Rn(NX, 5) + Xn(jX, eX, bX, QX) + TX + RX[jX] + hX[uX] >>> 0;
          TX = QX, QX = bX, bX = Rn(eX, 30) >>> 0, eX = NX, NX = SX
        }
        CX[0] = CX[0] + NX >>> 0, CX[1] = CX[1] + eX >>> 0, CX[2] = CX[2] + bX >>> 0, CX[3] = CX[3] + QX >>> 0, CX[4] = CX[4] + TX >>> 0
      }
      return [CX[0] >> 24 & 255, CX[0] >> 16 & 255, CX[0] >> 8 & 255, 255 & CX[0], CX[1] >> 24 & 255, CX[1] >> 16 & 255, CX[1] >> 8 & 255, 255 & CX[1], CX[2] >> 24 & 255, CX[2] >> 16 & 255, CX[2] >> 8 & 255, 255 & CX[2], CX[3] >> 24 & 255, CX[3] >> 16 & 255, CX[3] >> 8 & 255, 255 & CX[3], CX[4] >> 24 & 255, CX[4] >> 16 & 255, CX[4] >> 8 & 255, 255 & CX[4]]
    }));
    class Cn extends Error {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(RX), this.code = XX, this.message = RX, this.name = "Discord SDK Error"
      }
    }
    const fn = ["log", "warn", "debug", "info", "error"];
    var an;
    ! function(XX) {
      XX[XX.HANDSHAKE = 0] = "HANDSHAKE", XX[XX.FRAME = 1] = "FRAME", XX[XX.CLOSE = 2] = "CLOSE", XX[XX.HELLO = 3] = "HELLO"
    }(an || (an = {}));
    const nn = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class An {
      getTransfer(XX) {
        var RX;
        switch (XX.cmd) {
          case OC.SUBSCRIBE:
          case OC.UNSUBSCRIBE:
            return;
          default:
            return null !== (RX = XX.transfer) && void 0 !== RX ? RX : void 0
        }
      }
      constructor(XX, RX) {
        var CX;
        if (this.eventBus = new LX, this.source = null, this.sourceOrigin = "", this.pendingCommands = new Map, this.sendCommand = XX => {
            var RX;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const CX = ra();
            null === (RX = this.source) || void 0 === RX || RX.postMessage([an.FRAME, Object.assign(Object.assign({}, XX), {
              nonce: CX
            })], this.sourceOrigin, this.getTransfer(XX));
            return new Promise(((XX, RX) => {
              this.pendingCommands.set(CX, {
                resolve: XX,
                reject: RX
              })
            }))
          }, this.commands = (CX = this.sendCommand, {
            authenticate: Na(CX),
            authorize: ea(CX),
            captureLog: ba(CX),
            encourageHardwareAcceleration: Qa(CX),
            getChannel: xa(CX),
            getChannelPermissions: ja(CX),
            getEntitlements: Ta(CX),
            getPlatformBehaviors: Sa(CX),
            getSkus: ua(CX),
            openExternalLink: za(CX),
            openInviteDialog: Wa(CX),
            openShareMomentDialog: Za(CX),
            setActivity: Ja(CX),
            setConfig: pa(CX),
            setOrientationLockState: Va(CX),
            startPurchase: Ma(CX),
            userSettingsGetLocale: Ua(CX),
            initiateImageUpload: Fa(CX),
            getInstanceConnectedParticipants: ya(CX)
          }), this.handleMessage = XX => {
            if (!nn.has(XX.origin)) return;
            const RX = XX.data;
            if (!Array.isArray(RX)) return;
            const [CX, fX] = RX;
            switch (CX) {
              case an.HELLO:
                return;
              case an.CLOSE:
                return this.handleClose(fX);
              case an.HANDSHAKE:
                return this.handleHandshake();
              case an.FRAME:
                return this.handleFrame(fX);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = XX, this.configuration = null !== RX && void 0 !== RX ? RX : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.platform = yC.DESKTOP, this.guildId = null, void(this.channelId = null);
        const fX = new URLSearchParams(this._getSearch()),
          aX = fX.get("frame_id");
        if (!aX) throw new Error("frame_id query param is not defined");
        this.frameId = aX;
        const nX = fX.get("instance_id");
        if (!nX) throw new Error("instance_id query param is not defined");
        this.instanceId = nX;
        const AX = fX.get("platform");
        if (!AX) throw new Error("platform query param is not defined");
        if (AX !== yC.DESKTOP && AX !== yC.MOBILE) throw new Error(`Invalid query param "platform" of "${AX}". Valid values are "${yC.DESKTOP}" or "${yC.MOBILE}"`);
        this.platform = AX, this.guildId = fX.get("guild_id"), this.channelId = fX.get("channel_id"), [this.source, this.sourceOrigin] = function() {
          var XX;
          return [null !== (XX = window.parent.opener) && void 0 !== XX ? XX : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(XX, RX) {
        var CX;
        window.removeEventListener("message", this.handleMessage);
        const fX = ra();
        null === (CX = this.source) || void 0 === CX || CX.postMessage([an.CLOSE, {
          code: XX,
          message: RX,
          nonce: fX
        }], this.sourceOrigin)
      }
      async subscribe(XX, RX) {
        for (var CX = arguments.length, fX = new Array(CX > 2 ? CX - 2 : 0), aX = 2; aX < CX; aX++) fX[aX - 2] = arguments[aX];
        const [nX] = fX, AX = this.eventBus.listenerCount(XX), oX = this.eventBus.on(XX, RX);
        return Object.values(kf).includes(XX) && XX !== kf.READY && 0 === AX && await this.sendCommand({
          cmd: OC.SUBSCRIBE,
          args: nX,
          evt: XX
        }), oX
      }
      async unsubscribe(XX, RX) {
        for (var CX = arguments.length, fX = new Array(CX > 2 ? CX - 2 : 0), aX = 2; aX < CX; aX++) fX[aX - 2] = arguments[aX];
        const [nX] = fX;
        return XX !== kf.READY && 1 === this.eventBus.listenerCount(XX) && await this.sendCommand({
          cmd: OC.UNSUBSCRIBE,
          evt: XX,
          args: nX
        }), this.eventBus.off(XX, RX)
      }
      async ready() {
        this.isReady || await new Promise((XX => {
          this.eventBus.once(kf.READY, XX)
        }))
      }
      handshake() {
        var XX;
        null === (XX = this.source) || void 0 === XX || XX.postMessage([an.HANDSHAKE, {
          v: 1,
          encoding: "json",
          client_id: this.clientId,
          frame_id: this.frameId
        }], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(kf.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const XX = (XX, RX) => {
          this.commands.captureLog({
            level: XX,
            message: RX
          })
        };
        fn.forEach((RX => {
          ! function(XX, RX, CX) {
            const fX = XX[RX],
              aX = XX;
            fX && (XX[RX] = function() {
              const XX = [].slice.call(arguments),
                nX = "" + XX.join(" ");
              CX(RX, nX), fX.apply(aX, XX)
            })
          }(console, RX, XX)
        }))
      }
      handleClose(XX) {
        ca.parse(XX)
      }
      handleHandshake() {}
      handleFrame(XX) {
        var RX, CX;
        let fX;
        try {
          fX = ha(XX)
        } catch (aX) {
          return console.error("Failed to parse", XX), void console.error(aX)
        }
        if ("DISPATCH" === fX.cmd) this.eventBus.emit(fX.evt, fX.data);
        else {
          if (fX.evt === yf) {
            if (null != fX.nonce) return null === (RX = this.pendingCommands.get(fX.nonce)) || void 0 === RX || RX.reject(fX.data), void this.pendingCommands.delete(fX.nonce);
            this.eventBus.emit("error", new Cn(fX.data.code, fX.data.message))
          }
          if (null == fX.nonce) return void console.error("Missing nonce", XX);
          null === (CX = this.pendingCommands.get(fX.nonce)) || void 0 === CX || CX.resolve(fX), this.pendingCommands.delete(fX.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var Ln, cn = 1e9,
      dn = !0,
      hn = "[DecimalError] ",
      Pn = hn + "Invalid argument: ",
      Gn = hn + "Exponent out of range: ",
      Nn = Math.floor,
      en = Math.pow,
      bn = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      Qn = 1e7,
      Tn = 9007199254740991,
      un = Nn(1286742750677284.5),
      jn = {};

    function Sn(XX, RX) {
      var CX, fX, aX, nX, AX, oX, iX, LX, cX = XX.constructor,
        dX = cX.precision;
      if (!XX.s || !RX.s) return RX.s || (RX = new cX(XX)), dn ? Fn(RX, dX) : RX;
      if (iX = XX.d, LX = RX.d, AX = XX.e, aX = RX.e, iX = iX.slice(), nX = AX - aX) {
        for (nX < 0 ? (fX = iX, nX = -nX, oX = LX.length) : (fX = LX, aX = AX, oX = iX.length), nX > (oX = (AX = Math.ceil(dX / 7)) > oX ? AX + 1 : oX + 1) && (nX = oX, fX.length = 1), fX.reverse(); nX--;) fX.push(0);
        fX.reverse()
      }
      for ((oX = iX.length) - (nX = LX.length) < 0 && (nX = oX, fX = LX, LX = iX, iX = fX), CX = 0; nX;) CX = (iX[--nX] = iX[nX] + LX[nX] + CX) / Qn | 0, iX[nX] %= Qn;
      for (CX && (iX.unshift(CX), ++aX), oX = iX.length; 0 == iX[--oX];) iX.pop();
      return RX.d = iX, RX.e = aX, dn ? Fn(RX, dX) : RX
    }

    function zn(XX, RX, CX) {
      if (XX !== ~~XX || XX < RX || XX > CX) throw Error(Pn + XX)
    }

    function Wn(XX) {
      var RX, CX, fX, aX = XX.length - 1,
        nX = "",
        AX = XX[0];
      if (aX > 0) {
        for (nX += AX, RX = 1; RX < aX; RX++)(CX = 7 - (fX = XX[RX] + "").length) && (nX += Vn(CX)), nX += fX;
        (CX = 7 - (fX = (AX = XX[RX]) + "").length) && (nX += Vn(CX))
      } else if (0 === AX) return "0";
      for (; AX % 10 === 0;) AX /= 10;
      return nX + AX
    }
    jn.absoluteValue = jn.abs = function() {
      var XX = new this.constructor(this);
      return XX.s && (XX.s = 1), XX
    }, jn.comparedTo = jn.cmp = function(XX) {
      var RX, CX, fX, aX, nX = this;
      if (XX = new nX.constructor(XX), nX.s !== XX.s) return nX.s || -XX.s;
      if (nX.e !== XX.e) return nX.e > XX.e ^ nX.s < 0 ? 1 : -1;
      for (RX = 0, CX = (fX = nX.d.length) < (aX = XX.d.length) ? fX : aX; RX < CX; ++RX)
        if (nX.d[RX] !== XX.d[RX]) return nX.d[RX] > XX.d[RX] ^ nX.s < 0 ? 1 : -1;
      return fX === aX ? 0 : fX > aX ^ nX.s < 0 ? 1 : -1
    }, jn.decimalPlaces = jn.dp = function() {
      var XX = this,
        RX = XX.d.length - 1,
        CX = 7 * (RX - XX.e);
      if (RX = XX.d[RX])
        for (; RX % 10 == 0; RX /= 10) CX--;
      return CX < 0 ? 0 : CX
    }, jn.dividedBy = jn.div = function(XX) {
      return Zn(this, new this.constructor(XX))
    }, jn.dividedToIntegerBy = jn.idiv = function(XX) {
      var RX = this.constructor;
      return Fn(Zn(this, new RX(XX), 0, 1), RX.precision)
    }, jn.equals = jn.eq = function(XX) {
      return !this.cmp(XX)
    }, jn.exponent = function() {
      return pn(this)
    }, jn.greaterThan = jn.gt = function(XX) {
      return this.cmp(XX) > 0
    }, jn.greaterThanOrEqualTo = jn.gte = function(XX) {
      return this.cmp(XX) >= 0
    }, jn.isInteger = jn.isint = function() {
      return this.e > this.d.length - 2
    }, jn.isNegative = jn.isneg = function() {
      return this.s < 0
    }, jn.isPositive = jn.ispos = function() {
      return this.s > 0
    }, jn.isZero = function() {
      return 0 === this.s
    }, jn.lessThan = jn.lt = function(XX) {
      return this.cmp(XX) < 0
    }, jn.lessThanOrEqualTo = jn.lte = function(XX) {
      return this.cmp(XX) < 1
    }, jn.logarithm = jn.log = function(XX) {
      var RX, CX = this,
        fX = CX.constructor,
        aX = fX.precision,
        nX = aX + 5;
      if (void 0 === XX) XX = new fX(10);
      else if ((XX = new fX(XX)).s < 1 || XX.eq(Ln)) throw Error(hn + "NaN");
      if (CX.s < 1) throw Error(hn + (CX.s ? "NaN" : "-Infinity"));
      return CX.eq(Ln) ? new fX(0) : (dn = !1, RX = Zn(Mn(CX, nX), Mn(XX, nX), nX), dn = !0, Fn(RX, aX))
    }, jn.minus = jn.sub = function(XX) {
      var RX = this;
      return XX = new RX.constructor(XX), RX.s == XX.s ? xn(RX, XX) : Sn(RX, (XX.s = -XX.s, XX))
    }, jn.modulo = jn.mod = function(XX) {
      var RX, CX = this,
        fX = CX.constructor,
        aX = fX.precision;
      if (!(XX = new fX(XX)).s) throw Error(hn + "NaN");
      return CX.s ? (dn = !1, RX = Zn(CX, XX, 0, 1).times(XX), dn = !0, CX.minus(RX)) : Fn(new fX(CX), aX)
    }, jn.naturalExponential = jn.exp = function() {
      return Jn(this)
    }, jn.naturalLogarithm = jn.ln = function() {
      return Mn(this)
    }, jn.negated = jn.neg = function() {
      var XX = new this.constructor(this);
      return XX.s = -XX.s || 0, XX
    }, jn.plus = jn.add = function(XX) {
      var RX = this;
      return XX = new RX.constructor(XX), RX.s == XX.s ? Sn(RX, XX) : xn(RX, (XX.s = -XX.s, XX))
    }, jn.precision = jn.sd = function(XX) {
      var RX, CX, fX, aX = this;
      if (void 0 !== XX && XX !== !!XX && 1 !== XX && 0 !== XX) throw Error(Pn + XX);
      if (RX = pn(aX) + 1, CX = 7 * (fX = aX.d.length - 1) + 1, fX = aX.d[fX]) {
        for (; fX % 10 == 0; fX /= 10) CX--;
        for (fX = aX.d[0]; fX >= 10; fX /= 10) CX++
      }
      return XX && RX > CX ? RX : CX
    }, jn.squareRoot = jn.sqrt = function() {
      var XX, RX, CX, fX, aX, nX, AX, oX = this,
        iX = oX.constructor;
      if (oX.s < 1) {
        if (!oX.s) return new iX(0);
        throw Error(hn + "NaN")
      }
      for (XX = pn(oX), dn = !1, 0 == (aX = Math.sqrt(+oX)) || aX == 1 / 0 ? (((RX = Wn(oX.d)).length + XX) % 2 == 0 && (RX += "0"), aX = Math.sqrt(RX), XX = Nn((XX + 1) / 2) - (XX < 0 || XX % 2), fX = new iX(RX = aX == 1 / 0 ? "1e" + XX : (RX = aX.toExponential()).slice(0, RX.indexOf("e") + 1) + XX)) : fX = new iX(aX.toString()), aX = AX = (CX = iX.precision) + 3;;)
        if (fX = (nX = fX).plus(Zn(oX, nX, AX + 2)).times(.5), Wn(nX.d).slice(0, AX) === (RX = Wn(fX.d)).slice(0, AX)) {
          if (RX = RX.slice(AX - 3, AX + 1), aX == AX && "4999" == RX) {
            if (Fn(nX, CX + 1, 0), nX.times(nX).eq(oX)) {
              fX = nX;
              break
            }
          } else if ("9999" != RX) break;
          AX += 4
        } return dn = !0, Fn(fX, CX)
    }, jn.times = jn.mul = function(XX) {
      var RX, CX, fX, aX, nX, AX, oX, iX, LX, cX = this,
        dX = cX.constructor,
        hX = cX.d,
        PX = (XX = new dX(XX)).d;
      if (!cX.s || !XX.s) return new dX(0);
      for (XX.s *= cX.s, CX = cX.e + XX.e, (iX = hX.length) < (LX = PX.length) && (nX = hX, hX = PX, PX = nX, AX = iX, iX = LX, LX = AX), nX = [], fX = AX = iX + LX; fX--;) nX.push(0);
      for (fX = LX; --fX >= 0;) {
        for (RX = 0, aX = iX + fX; aX > fX;) oX = nX[aX] + PX[fX] * hX[aX - fX - 1] + RX, nX[aX--] = oX % Qn | 0, RX = oX / Qn | 0;
        nX[aX] = (nX[aX] + RX) % Qn | 0
      }
      for (; !nX[--AX];) nX.pop();
      return RX ? ++CX : nX.shift(), XX.d = nX, XX.e = CX, dn ? Fn(XX, dX.precision) : XX
    }, jn.toDecimalPlaces = jn.todp = function(XX, RX) {
      var CX = this,
        fX = CX.constructor;
      return CX = new fX(CX), void 0 === XX ? CX : (zn(XX, 0, cn), void 0 === RX ? RX = fX.rounding : zn(RX, 0, 8), Fn(CX, XX + pn(CX) + 1, RX))
    }, jn.toExponential = function(XX, RX) {
      var CX, fX = this,
        aX = fX.constructor;
      return void 0 === XX ? CX = yn(fX, !0) : (zn(XX, 0, cn), void 0 === RX ? RX = aX.rounding : zn(RX, 0, 8), CX = yn(fX = Fn(new aX(fX), XX + 1, RX), !0, XX + 1)), CX
    }, jn.toFixed = function(XX, RX) {
      var CX, fX, aX = this,
        nX = aX.constructor;
      return void 0 === XX ? yn(aX) : (zn(XX, 0, cn), void 0 === RX ? RX = nX.rounding : zn(RX, 0, 8), CX = yn((fX = Fn(new nX(aX), XX + pn(aX) + 1, RX)).abs(), !1, XX + pn(fX) + 1), aX.isneg() && !aX.isZero() ? "-" + CX : CX)
    }, jn.toInteger = jn.toint = function() {
      var XX = this,
        RX = XX.constructor;
      return Fn(new RX(XX), pn(XX) + 1, RX.rounding)
    }, jn.toNumber = function() {
      return +this
    }, jn.toPower = jn.pow = function(XX) {
      var RX, CX, fX, aX, nX, AX, oX = this,
        iX = oX.constructor,
        LX = +(XX = new iX(XX));
      if (!XX.s) return new iX(Ln);
      if (!(oX = new iX(oX)).s) {
        if (XX.s < 1) throw Error(hn + "Infinity");
        return oX
      }
      if (oX.eq(Ln)) return oX;
      if (fX = iX.precision, XX.eq(Ln)) return Fn(oX, fX);
      if (AX = (RX = XX.e) >= (CX = XX.d.length - 1), nX = oX.s, AX) {
        if ((CX = LX < 0 ? -LX : LX) <= Tn) {
          for (aX = new iX(Ln), RX = Math.ceil(fX / 7 + 4), dn = !1; CX % 2 && kn((aX = aX.times(oX)).d, RX), 0 !== (CX = Nn(CX / 2));) kn((oX = oX.times(oX)).d, RX);
          return dn = !0, XX.s < 0 ? new iX(Ln).div(aX) : Fn(aX, fX)
        }
      } else if (nX < 0) throw Error(hn + "NaN");
      return nX = nX < 0 && 1 & XX.d[Math.max(RX, CX)] ? -1 : 1, oX.s = 1, dn = !1, aX = XX.times(Mn(oX, fX + 12)), dn = !0, (aX = Jn(aX)).s = nX, aX
    }, jn.toPrecision = function(XX, RX) {
      var CX, fX, aX = this,
        nX = aX.constructor;
      return void 0 === XX ? fX = yn(aX, (CX = pn(aX)) <= nX.toExpNeg || CX >= nX.toExpPos) : (zn(XX, 1, cn), void 0 === RX ? RX = nX.rounding : zn(RX, 0, 8), fX = yn(aX = Fn(new nX(aX), XX, RX), XX <= (CX = pn(aX)) || CX <= nX.toExpNeg, XX)), fX
    }, jn.toSignificantDigits = jn.tosd = function(XX, RX) {
      var CX = this.constructor;
      return void 0 === XX ? (XX = CX.precision, RX = CX.rounding) : (zn(XX, 1, cn), void 0 === RX ? RX = CX.rounding : zn(RX, 0, 8)), Fn(new CX(this), XX, RX)
    }, jn.toString = jn.valueOf = jn.val = jn.toJSON = jn[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var XX = this,
        RX = pn(XX),
        CX = XX.constructor;
      return yn(XX, RX <= CX.toExpNeg || RX >= CX.toExpPos)
    };
    var Zn = function() {
      function XX(XX, RX) {
        var CX, fX = 0,
          aX = XX.length;
        for (XX = XX.slice(); aX--;) CX = XX[aX] * RX + fX, XX[aX] = CX % Qn | 0, fX = CX / Qn | 0;
        return fX && XX.unshift(fX), XX
      }

      function RX(XX, RX, CX, fX) {
        var aX, nX;
        if (CX != fX) nX = CX > fX ? 1 : -1;
        else
          for (aX = nX = 0; aX < CX; aX++)
            if (XX[aX] != RX[aX]) {
              nX = XX[aX] > RX[aX] ? 1 : -1;
              break
            } return nX
      }

      function CX(XX, RX, CX) {
        for (var fX = 0; CX--;) XX[CX] -= fX, fX = XX[CX] < RX[CX] ? 1 : 0, XX[CX] = fX * Qn + XX[CX] - RX[CX];
        for (; !XX[0] && XX.length > 1;) XX.shift()
      }
      return function(fX, aX, nX, AX) {
        var oX, iX, LX, cX, dX, hX, PX, GX, NX, eX, bX, QX, TX, uX, jX, SX, zX, WX, ZX = fX.constructor,
          JX = fX.s == aX.s ? 1 : -1,
          pX = fX.d,
          BX = aX.d;
        if (!fX.s) return new ZX(fX);
        if (!aX.s) throw Error(hn + "Division by zero");
        for (iX = fX.e - aX.e, zX = BX.length, jX = pX.length, GX = (PX = new ZX(JX)).d = [], LX = 0; BX[LX] == (pX[LX] || 0);) ++LX;
        if (BX[LX] > (pX[LX] || 0) && --iX, (QX = null == nX ? nX = ZX.precision : AX ? nX + (pn(fX) - pn(aX)) + 1 : nX) < 0) return new ZX(0);
        if (QX = QX / 7 + 2 | 0, LX = 0, 1 == zX)
          for (cX = 0, BX = BX[0], QX++;
            (LX < jX || cX) && QX--; LX++) TX = cX * Qn + (pX[LX] || 0), GX[LX] = TX / BX | 0, cX = TX % BX | 0;
        else {
          for ((cX = Qn / (BX[0] + 1) | 0) > 1 && (BX = XX(BX, cX), pX = XX(pX, cX), zX = BX.length, jX = pX.length), uX = zX, eX = (NX = pX.slice(0, zX)).length; eX < zX;) NX[eX++] = 0;
          (WX = BX.slice()).unshift(0), SX = BX[0], BX[1] >= Qn / 2 && ++SX;
          do {
            cX = 0, (oX = RX(BX, NX, zX, eX)) < 0 ? (bX = NX[0], zX != eX && (bX = bX * Qn + (NX[1] || 0)), (cX = bX / SX | 0) > 1 ? (cX >= Qn && (cX = Qn - 1), 1 == (oX = RX(dX = XX(BX, cX), NX, hX = dX.length, eX = NX.length)) && (cX--, CX(dX, zX < hX ? WX : BX, hX))) : (0 == cX && (oX = cX = 1), dX = BX.slice()), (hX = dX.length) < eX && dX.unshift(0), CX(NX, dX, eX), -1 == oX && (oX = RX(BX, NX, zX, eX = NX.length)) < 1 && (cX++, CX(NX, zX < eX ? WX : BX, eX)), eX = NX.length) : 0 === oX && (cX++, NX = [0]), GX[LX++] = cX, oX && NX[0] ? NX[eX++] = pX[uX] || 0 : (NX = [pX[uX]], eX = 1)
          } while ((uX++ < jX || void 0 !== NX[0]) && QX--)
        }
        return GX[0] || GX.shift(), PX.e = iX, Fn(PX, AX ? nX + pn(PX) + 1 : nX)
      }
    }();

    function Jn(XX, RX) {
      var CX, fX, aX, nX, AX, oX = 0,
        iX = 0,
        LX = XX.constructor,
        cX = LX.precision;
      if (pn(XX) > 16) throw Error(Gn + pn(XX));
      if (!XX.s) return new LX(Ln);
      for (null == RX ? (dn = !1, AX = cX) : AX = RX, nX = new LX(.03125); XX.abs().gte(.1);) XX = XX.times(nX), iX += 5;
      for (AX += Math.log(en(2, iX)) / Math.LN10 * 2 + 5 | 0, CX = fX = aX = new LX(Ln), LX.precision = AX;;) {
        if (fX = Fn(fX.times(XX), AX), CX = CX.times(++oX), Wn((nX = aX.plus(Zn(fX, CX, AX))).d).slice(0, AX) === Wn(aX.d).slice(0, AX)) {
          for (; iX--;) aX = Fn(aX.times(aX), AX);
          return LX.precision = cX, null == RX ? (dn = !0, Fn(aX, cX)) : aX
        }
        aX = nX
      }
    }

    function pn(XX) {
      for (var RX = 7 * XX.e, CX = XX.d[0]; CX >= 10; CX /= 10) RX++;
      return RX
    }

    function Bn(XX, RX, CX) {
      if (RX > XX.LN10.sd()) throw dn = !0, CX && (XX.precision = CX), Error(hn + "LN10 precision limit exceeded");
      return Fn(new XX(XX.LN10), RX)
    }

    function Vn(XX) {
      for (var RX = ""; XX--;) RX += "0";
      return RX
    }

    function Mn(XX, RX) {
      var CX, fX, aX, nX, AX, oX, iX, LX, cX, dX = 1,
        hX = XX,
        PX = hX.d,
        GX = hX.constructor,
        NX = GX.precision;
      if (hX.s < 1) throw Error(hn + (hX.s ? "NaN" : "-Infinity"));
      if (hX.eq(Ln)) return new GX(0);
      if (null == RX ? (dn = !1, LX = NX) : LX = RX, hX.eq(10)) return null == RX && (dn = !0), Bn(GX, LX);
      if (LX += 10, GX.precision = LX, fX = (CX = Wn(PX)).charAt(0), nX = pn(hX), !(Math.abs(nX) < 15e14)) return iX = Bn(GX, LX + 2, NX).times(nX + ""), hX = Mn(new GX(fX + "." + CX.slice(1)), LX - 10).plus(iX), GX.precision = NX, null == RX ? (dn = !0, Fn(hX, NX)) : hX;
      for (; fX < 7 && 1 != fX || 1 == fX && CX.charAt(1) > 3;) fX = (CX = Wn((hX = hX.times(XX)).d)).charAt(0), dX++;
      for (nX = pn(hX), fX > 1 ? (hX = new GX("0." + CX), nX++) : hX = new GX(fX + "." + CX.slice(1)), oX = AX = hX = Zn(hX.minus(Ln), hX.plus(Ln), LX), cX = Fn(hX.times(hX), LX), aX = 3;;) {
        if (AX = Fn(AX.times(cX), LX), Wn((iX = oX.plus(Zn(AX, new GX(aX), LX))).d).slice(0, LX) === Wn(oX.d).slice(0, LX)) return oX = oX.times(2), 0 !== nX && (oX = oX.plus(Bn(GX, LX + 2, NX).times(nX + ""))), oX = Zn(oX, new GX(dX), LX), GX.precision = NX, null == RX ? (dn = !0, Fn(oX, NX)) : oX;
        oX = iX, aX += 2
      }
    }

    function Un(XX, RX) {
      var CX, fX, aX;
      for ((CX = RX.indexOf(".")) > -1 && (RX = RX.replace(".", "")), (fX = RX.search(/e/i)) > 0 ? (CX < 0 && (CX = fX), CX += +RX.slice(fX + 1), RX = RX.substring(0, fX)) : CX < 0 && (CX = RX.length), fX = 0; 48 === RX.charCodeAt(fX);) ++fX;
      for (aX = RX.length; 48 === RX.charCodeAt(aX - 1);) --aX;
      if (RX = RX.slice(fX, aX)) {
        if (aX -= fX, CX = CX - fX - 1, XX.e = Nn(CX / 7), XX.d = [], fX = (CX + 1) % 7, CX < 0 && (fX += 7), fX < aX) {
          for (fX && XX.d.push(+RX.slice(0, fX)), aX -= 7; fX < aX;) XX.d.push(+RX.slice(fX, fX += 7));
          fX = 7 - (RX = RX.slice(fX)).length
        } else fX -= aX;
        for (; fX--;) RX += "0";
        if (XX.d.push(+RX), dn && (XX.e > un || XX.e < -un)) throw Error(Gn + CX)
      } else XX.s = 0, XX.e = 0, XX.d = [0];
      return XX
    }

    function Fn(XX, RX, CX) {
      var fX, aX, nX, AX, oX, iX, LX, cX, dX = XX.d;
      for (AX = 1, nX = dX[0]; nX >= 10; nX /= 10) AX++;
      if ((fX = RX - AX) < 0) fX += 7, aX = RX, LX = dX[cX = 0];
      else {
        if ((cX = Math.ceil((fX + 1) / 7)) >= (nX = dX.length)) return XX;
        for (LX = nX = dX[cX], AX = 1; nX >= 10; nX /= 10) AX++;
        aX = (fX %= 7) - 7 + AX
      }
      if (void 0 !== CX && (oX = LX / (nX = en(10, AX - aX - 1)) % 10 | 0, iX = RX < 0 || void 0 !== dX[cX + 1] || LX % nX, iX = CX < 4 ? (oX || iX) && (0 == CX || CX == (XX.s < 0 ? 3 : 2)) : oX > 5 || 5 == oX && (4 == CX || iX || 6 == CX && (fX > 0 ? aX > 0 ? LX / en(10, AX - aX) : 0 : dX[cX - 1]) % 10 & 1 || CX == (XX.s < 0 ? 8 : 7))), RX < 1 || !dX[0]) return iX ? (nX = pn(XX), dX.length = 1, RX = RX - nX - 1, dX[0] = en(10, (7 - RX % 7) % 7), XX.e = Nn(-RX / 7) || 0) : (dX.length = 1, dX[0] = XX.e = XX.s = 0), XX;
      if (0 == fX ? (dX.length = cX, nX = 1, cX--) : (dX.length = cX + 1, nX = en(10, 7 - fX), dX[cX] = aX > 0 ? (LX / en(10, AX - aX) % en(10, aX) | 0) * nX : 0), iX)
        for (;;) {
          if (0 == cX) {
            (dX[0] += nX) == Qn && (dX[0] = 1, ++XX.e);
            break
          }
          if (dX[cX] += nX, dX[cX] != Qn) break;
          dX[cX--] = 0, nX = 1
        }
      for (fX = dX.length; 0 === dX[--fX];) dX.pop();
      if (dn && (XX.e > un || XX.e < -un)) throw Error(Gn + pn(XX));
      return XX
    }

    function xn(XX, RX) {
      var CX, fX, aX, nX, AX, oX, iX, LX, cX, dX, hX = XX.constructor,
        PX = hX.precision;
      if (!XX.s || !RX.s) return RX.s ? RX.s = -RX.s : RX = new hX(XX), dn ? Fn(RX, PX) : RX;
      if (iX = XX.d, dX = RX.d, fX = RX.e, LX = XX.e, iX = iX.slice(), AX = LX - fX) {
        for ((cX = AX < 0) ? (CX = iX, AX = -AX, oX = dX.length) : (CX = dX, fX = LX, oX = iX.length), AX > (aX = Math.max(Math.ceil(PX / 7), oX) + 2) && (AX = aX, CX.length = 1), CX.reverse(), aX = AX; aX--;) CX.push(0);
        CX.reverse()
      } else {
        for ((cX = (aX = iX.length) < (oX = dX.length)) && (oX = aX), aX = 0; aX < oX; aX++)
          if (iX[aX] != dX[aX]) {
            cX = iX[aX] < dX[aX];
            break
          } AX = 0
      }
      for (cX && (CX = iX, iX = dX, dX = CX, RX.s = -RX.s), oX = iX.length, aX = dX.length - oX; aX > 0; --aX) iX[oX++] = 0;
      for (aX = dX.length; aX > AX;) {
        if (iX[--aX] < dX[aX]) {
          for (nX = aX; nX && 0 === iX[--nX];) iX[nX] = Qn - 1;
          --iX[nX], iX[aX] += Qn
        }
        iX[aX] -= dX[aX]
      }
      for (; 0 === iX[--oX];) iX.pop();
      for (; 0 === iX[0]; iX.shift()) --fX;
      return iX[0] ? (RX.d = iX, RX.e = fX, dn ? Fn(RX, PX) : RX) : new hX(0)
    }

    function yn(XX, RX, CX) {
      var fX, aX = pn(XX),
        nX = Wn(XX.d),
        AX = nX.length;
      return RX ? (CX && (fX = CX - AX) > 0 ? nX = nX.charAt(0) + "." + nX.slice(1) + Vn(fX) : AX > 1 && (nX = nX.charAt(0) + "." + nX.slice(1)), nX = nX + (aX < 0 ? "e" : "e+") + aX) : aX < 0 ? (nX = "0." + Vn(-aX - 1) + nX, CX && (fX = CX - AX) > 0 && (nX += Vn(fX))) : aX >= AX ? (nX += Vn(aX + 1 - AX), CX && (fX = CX - aX - 1) > 0 && (nX = nX + "." + Vn(fX))) : ((fX = aX + 1) < AX && (nX = nX.slice(0, fX) + "." + nX.slice(fX)), CX && (fX = CX - AX) > 0 && (aX + 1 === AX && (nX += "."), nX += Vn(fX))), XX.s < 0 ? "-" + nX : nX
    }

    function kn(XX, RX) {
      if (XX.length > RX) return XX.length = RX, !0
    }

    function mn(XX) {
      if (!XX || "object" !== typeof XX) throw Error(hn + "Object expected");
      var RX, CX, fX, aX = ["precision", 1, cn, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (RX = 0; RX < aX.length; RX += 3)
        if (void 0 !== (fX = XX[CX = aX[RX]])) {
          if (!(Nn(fX) === fX && fX >= aX[RX + 1] && fX <= aX[RX + 2])) throw Error(Pn + CX + ": " + fX);
          this[CX] = fX
        } if (void 0 !== (fX = XX[CX = "LN10"])) {
        if (fX != Math.LN10) throw Error(Pn + CX + ": " + fX);
        this[CX] = new this(fX)
      }
      return this
    }
    var vn = function XX(RX) {
      var CX, fX, aX;

      function nX(XX) {
        var RX = this;
        if (!(RX instanceof nX)) return new nX(XX);
        if (RX.constructor = nX, XX instanceof nX) return RX.s = XX.s, RX.e = XX.e, void(RX.d = (XX = XX.d) ? XX.slice() : XX);
        if ("number" === typeof XX) {
          if (0 * XX !== 0) throw Error(Pn + XX);
          if (XX > 0) RX.s = 1;
          else {
            if (!(XX < 0)) return RX.s = 0, RX.e = 0, void(RX.d = [0]);
            XX = -XX, RX.s = -1
          }
          return XX === ~~XX && XX < 1e7 ? (RX.e = 0, void(RX.d = [XX])) : Un(RX, XX.toString())
        }
        if ("string" !== typeof XX) throw Error(Pn + XX);
        if (45 === XX.charCodeAt(0) ? (XX = XX.slice(1), RX.s = -1) : RX.s = 1, !bn.test(XX)) throw Error(Pn + XX);
        Un(RX, XX)
      }
      if (nX.prototype = jn, nX.ROUND_UP = 0, nX.ROUND_DOWN = 1, nX.ROUND_CEIL = 2, nX.ROUND_FLOOR = 3, nX.ROUND_HALF_UP = 4, nX.ROUND_HALF_DOWN = 5, nX.ROUND_HALF_EVEN = 6, nX.ROUND_HALF_CEIL = 7, nX.ROUND_HALF_FLOOR = 8, nX.clone = XX, nX.config = nX.set = mn, void 0 === RX && (RX = {}), RX)
        for (aX = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], CX = 0; CX < aX.length;) RX.hasOwnProperty(fX = aX[CX++]) || (RX[fX] = this[fX]);
      return nX.config(RX), nX
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    Ln = new vn(1);
    var Kn;
    ! function(XX) {
      XX.AED = "aed", XX.AFN = "afn", XX.ALL = "all", XX.AMD = "amd", XX.ANG = "ang", XX.AOA = "aoa", XX.ARS = "ars", XX.AUD = "aud", XX.AWG = "awg", XX.AZN = "azn", XX.BAM = "bam", XX.BBD = "bbd", XX.BDT = "bdt", XX.BGN = "bgn", XX.BHD = "bhd", XX.BIF = "bif", XX.BMD = "bmd", XX.BND = "bnd", XX.BOB = "bob", XX.BOV = "bov", XX.BRL = "brl", XX.BSD = "bsd", XX.BTN = "btn", XX.BWP = "bwp", XX.BYN = "byn", XX.BYR = "byr", XX.BZD = "bzd", XX.CAD = "cad", XX.CDF = "cdf", XX.CHE = "che", XX.CHF = "chf", XX.CHW = "chw", XX.CLF = "clf", XX.CLP = "clp", XX.CNY = "cny", XX.COP = "cop", XX.COU = "cou", XX.CRC = "crc", XX.CUC = "cuc", XX.CUP = "cup", XX.CVE = "cve", XX.CZK = "czk", XX.DJF = "djf", XX.DKK = "dkk", XX.DOP = "dop", XX.DZD = "dzd", XX.EGP = "egp", XX.ERN = "ern", XX.ETB = "etb", XX.EUR = "eur", XX.FJD = "fjd", XX.FKP = "fkp", XX.GBP = "gbp", XX.GEL = "gel", XX.GHS = "ghs", XX.GIP = "gip", XX.GMD = "gmd", XX.GNF = "gnf", XX.GTQ = "gtq", XX.GYD = "gyd", XX.HKD = "hkd", XX.HNL = "hnl", XX.HRK = "hrk", XX.HTG = "htg", XX.HUF = "huf", XX.IDR = "idr", XX.ILS = "ils", XX.INR = "inr", XX.IQD = "iqd", XX.IRR = "irr", XX.ISK = "isk", XX.JMD = "jmd", XX.JOD = "jod", XX.JPY = "jpy", XX.KES = "kes", XX.KGS = "kgs", XX.KHR = "khr", XX.KMF = "kmf", XX.KPW = "kpw", XX.KRW = "krw", XX.KWD = "kwd", XX.KYD = "kyd", XX.KZT = "kzt", XX.LAK = "lak", XX.LBP = "lbp", XX.LKR = "lkr", XX.LRD = "lrd", XX.LSL = "lsl", XX.LTL = "ltl", XX.LVL = "lvl", XX.LYD = "lyd", XX.MAD = "mad", XX.MDL = "mdl", XX.MGA = "mga", XX.MKD = "mkd", XX.MMK = "mmk", XX.MNT = "mnt", XX.MOP = "mop", XX.MRO = "mro", XX.MUR = "mur", XX.MVR = "mvr", XX.MWK = "mwk", XX.MXN = "mxn", XX.MXV = "mxv", XX.MYR = "myr", XX.MZN = "mzn", XX.NAD = "nad", XX.NGN = "ngn", XX.NIO = "nio", XX.NOK = "nok", XX.NPR = "npr", XX.NZD = "nzd", XX.OMR = "omr", XX.PAB = "pab", XX.PEN = "pen", XX.PGK = "pgk", XX.PHP = "php", XX.PKR = "pkr", XX.PLN = "pln", XX.PYG = "pyg", XX.QAR = "qar", XX.RON = "ron", XX.RSD = "rsd", XX.RUB = "rub", XX.RWF = "rwf", XX.SAR = "sar", XX.SBD = "sbd", XX.SCR = "scr", XX.SDG = "sdg", XX.SEK = "sek", XX.SGD = "sgd", XX.SHP = "shp", XX.SLL = "sll", XX.SOS = "sos", XX.SRD = "srd", XX.SSP = "ssp", XX.STD = "std", XX.SVC = "svc", XX.SYP = "syp", XX.SZL = "szl", XX.THB = "thb", XX.TJS = "tjs", XX.TMT = "tmt", XX.TND = "tnd", XX.TOP = "top", XX.TRY = "try", XX.TTD = "ttd", XX.TWD = "twd", XX.TZS = "tzs", XX.UAH = "uah", XX.UGX = "ugx", XX.USD = "usd", XX.USN = "usn", XX.USS = "uss", XX.UYI = "uyi", XX.UYU = "uyu", XX.UZS = "uzs", XX.VEF = "vef", XX.VND = "vnd", XX.VUV = "vuv", XX.WST = "wst", XX.XAF = "xaf", XX.XAG = "xag", XX.XAU = "xau", XX.XBA = "xba", XX.XBB = "xbb", XX.XBC = "xbc", XX.XBD = "xbd", XX.XCD = "xcd", XX.XDR = "xdr", XX.XFU = "xfu", XX.XOF = "xof", XX.XPD = "xpd", XX.XPF = "xpf", XX.XPT = "xpt", XX.XSU = "xsu", XX.XTS = "xts", XX.XUA = "xua", XX.YER = "yer", XX.ZAR = "zar", XX.ZMW = "zmw", XX.ZWL = "zwl"
    }(Kn || (Kn = {}));
    Kn.AED, Kn.AFN, Kn.ALL, Kn.AMD, Kn.ANG, Kn.AOA, Kn.ARS, Kn.AUD, Kn.AWG, Kn.AZN, Kn.BAM, Kn.BBD, Kn.BDT, Kn.BGN, Kn.BHD, Kn.BIF, Kn.BMD, Kn.BND, Kn.BOB, Kn.BOV, Kn.BRL, Kn.BSD, Kn.BTN, Kn.BWP, Kn.BYR, Kn.BYN, Kn.BZD, Kn.CAD, Kn.CDF, Kn.CHE, Kn.CHF, Kn.CHW, Kn.CLF, Kn.CLP, Kn.CNY, Kn.COP, Kn.COU, Kn.CRC, Kn.CUC, Kn.CUP, Kn.CVE, Kn.CZK, Kn.DJF, Kn.DKK, Kn.DOP, Kn.DZD, Kn.EGP, Kn.ERN, Kn.ETB, Kn.EUR, Kn.FJD, Kn.FKP, Kn.GBP, Kn.GEL, Kn.GHS, Kn.GIP, Kn.GMD, Kn.GNF, Kn.GTQ, Kn.GYD, Kn.HKD, Kn.HNL, Kn.HRK, Kn.HTG, Kn.HUF, Kn.IDR, Kn.ILS, Kn.INR, Kn.IQD, Kn.IRR, Kn.ISK, Kn.JMD, Kn.JOD, Kn.JPY, Kn.KES, Kn.KGS, Kn.KHR, Kn.KMF, Kn.KPW, Kn.KRW, Kn.KWD, Kn.KYD, Kn.KZT, Kn.LAK, Kn.LBP, Kn.LKR, Kn.LRD, Kn.LSL, Kn.LTL, Kn.LVL, Kn.LYD, Kn.MAD, Kn.MDL, Kn.MGA, Kn.MKD, Kn.MMK, Kn.MNT, Kn.MOP, Kn.MRO, Kn.MUR, Kn.MVR, Kn.MWK, Kn.MXN, Kn.MXV, Kn.MYR, Kn.MZN, Kn.NAD, Kn.NGN, Kn.NIO, Kn.NOK, Kn.NPR, Kn.NZD, Kn.OMR, Kn.PAB, Kn.PEN, Kn.PGK, Kn.PHP, Kn.PKR, Kn.PLN, Kn.PYG, Kn.QAR, Kn.RON, Kn.RSD, Kn.RUB, Kn.RWF, Kn.SAR, Kn.SBD, Kn.SCR, Kn.SDG, Kn.SEK, Kn.SGD, Kn.SHP, Kn.SLL, Kn.SOS, Kn.SRD, Kn.SSP, Kn.STD, Kn.SVC, Kn.SYP, Kn.SZL, Kn.THB, Kn.TJS, Kn.TMT, Kn.TND, Kn.TOP, Kn.TRY, Kn.TTD, Kn.TWD, Kn.TZS, Kn.UAH, Kn.UGX, Kn.USD, Kn.USN, Kn.USS, Kn.UYI, Kn.UYU, Kn.UZS, Kn.VEF, Kn.VND, Kn.VUV, Kn.WST, Kn.XAF, Kn.XAG, Kn.XAU, Kn.XBA, Kn.XBB, Kn.XBC, Kn.XBD, Kn.XCD, Kn.XDR, Kn.XFU, Kn.XOF, Kn.XPD, Kn.XPF, Kn.XPT, Kn.XSU, Kn.XTS, Kn.XUA, Kn.YER, Kn.ZAR, Kn.ZMW, Kn.ZWL;
    var qn = {
      exports: {}
    };
    ! function(XX, RX) {
      var CX = "__lodash_hash_undefined__",
        fX = 9007199254740991,
        nX = "[object Arguments]",
        AX = "[object Array]",
        oX = "[object Boolean]",
        iX = "[object Date]",
        LX = "[object Error]",
        cX = "[object Function]",
        dX = "[object Map]",
        hX = "[object Number]",
        PX = "[object Object]",
        GX = "[object Promise]",
        NX = "[object RegExp]",
        eX = "[object Set]",
        bX = "[object String]",
        QX = "[object Symbol]",
        TX = "[object WeakMap]",
        uX = "[object ArrayBuffer]",
        jX = "[object DataView]",
        SX = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        zX = /^\w*$/,
        WX = /^\./,
        ZX = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        JX = /\\(\\)?/g,
        pX = /^\[object .+?Constructor\]$/,
        BX = /^(?:0|[1-9]\d*)$/,
        VX = {};
      VX["[object Float32Array]"] = VX["[object Float64Array]"] = VX["[object Int8Array]"] = VX["[object Int16Array]"] = VX["[object Int32Array]"] = VX["[object Uint8Array]"] = VX["[object Uint8ClampedArray]"] = VX["[object Uint16Array]"] = VX["[object Uint32Array]"] = !0, VX[nX] = VX[AX] = VX[uX] = VX[oX] = VX[jX] = VX[iX] = VX[LX] = VX[cX] = VX[dX] = VX[hX] = VX[PX] = VX[NX] = VX[eX] = VX[bX] = VX[TX] = !1;
      var MX = "object" == typeof aX && aX && aX.Object === Object && aX,
        UX = "object" == typeof self && self && self.Object === Object && self,
        FX = MX || UX || Function("return this")(),
        xX = RX && !RX.nodeType && RX,
        yX = xX && XX && !XX.nodeType && XX,
        kX = yX && yX.exports === xX && MX.process,
        mX = function() {
          try {
            return kX && kX.binding("util")
          } catch (XX) {}
        }(),
        vX = mX && mX.isTypedArray;

      function KX(XX, RX) {
        for (var CX = -1, fX = XX ? XX.length : 0; ++CX < fX && !1 !== RX(XX[CX], CX, XX););
        return XX
      }

      function qX(XX, RX) {
        for (var CX = -1, fX = XX ? XX.length : 0; ++CX < fX;)
          if (RX(XX[CX], CX, XX)) return !0;
        return !1
      }

      function lX(XX) {
        var RX = !1;
        if (null != XX && "function" != typeof XX.toString) try {
          RX = !!(XX + "")
        } catch (CX) {}
        return RX
      }

      function YX(XX) {
        var RX = -1,
          CX = Array(XX.size);
        return XX.forEach((function(XX, fX) {
          CX[++RX] = [fX, XX]
        })), CX
      }

      function DX(XX, RX) {
        return function(CX) {
          return XX(RX(CX))
        }
      }

      function IX(XX) {
        var RX = -1,
          CX = Array(XX.size);
        return XX.forEach((function(XX) {
          CX[++RX] = XX
        })), CX
      }
      var wX = Array.prototype,
        HX = Function.prototype,
        sX = Object.prototype,
        OX = FX["__core-js_shared__"],
        gX = function() {
          var XX = /[^.]+$/.exec(OX && OX.keys && OX.keys.IE_PROTO || "");
          return XX ? "Symbol(src)_1." + XX : ""
        }(),
        EX = HX.toString,
        tX = sX.hasOwnProperty,
        rX = sX.toString,
        XR = RegExp("^" + EX.call(tX).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        RR = FX.Symbol,
        CR = FX.Uint8Array,
        fR = DX(Object.getPrototypeOf, Object),
        aR = Object.create,
        nR = sX.propertyIsEnumerable,
        AR = wX.splice,
        oR = DX(Object.keys, Object),
        iR = YR(FX, "DataView"),
        LR = YR(FX, "Map"),
        cR = YR(FX, "Promise"),
        dR = YR(FX, "Set"),
        hR = YR(FX, "WeakMap"),
        PR = YR(Object, "create"),
        GR = ER(iR),
        NR = ER(LR),
        eR = ER(cR),
        bR = ER(dR),
        QR = ER(hR),
        TR = RR ? RR.prototype : void 0,
        uR = TR ? TR.valueOf : void 0,
        jR = TR ? TR.toString : void 0;

      function SR(XX) {
        var RX = -1,
          CX = XX ? XX.length : 0;
        for (this.clear(); ++RX < CX;) {
          var fX = XX[RX];
          this.set(fX[0], fX[1])
        }
      }

      function zR(XX) {
        var RX = -1,
          CX = XX ? XX.length : 0;
        for (this.clear(); ++RX < CX;) {
          var fX = XX[RX];
          this.set(fX[0], fX[1])
        }
      }

      function WR(XX) {
        var RX = -1,
          CX = XX ? XX.length : 0;
        for (this.clear(); ++RX < CX;) {
          var fX = XX[RX];
          this.set(fX[0], fX[1])
        }
      }

      function ZR(XX) {
        var RX = -1,
          CX = XX ? XX.length : 0;
        for (this.__data__ = new WR; ++RX < CX;) this.add(XX[RX])
      }

      function JR(XX) {
        this.__data__ = new zR(XX)
      }

      function pR(XX, RX) {
        var CX = RC(XX) || XC(XX) ? function(XX, RX) {
            for (var CX = -1, fX = Array(XX); ++CX < XX;) fX[CX] = RX(CX);
            return fX
          }(XX.length, String) : [],
          fX = CX.length,
          aX = !!fX;
        for (var nX in XX) !RX && !tX.call(XX, nX) || aX && ("length" == nX || IR(nX, fX)) || CX.push(nX);
        return CX
      }

      function BR(XX, RX) {
        for (var CX = XX.length; CX--;)
          if (rR(XX[CX][0], RX)) return CX;
        return -1
      }
      SR.prototype.clear = function() {
        this.__data__ = PR ? PR(null) : {}
      }, SR.prototype.delete = function(XX) {
        return this.has(XX) && delete this.__data__[XX]
      }, SR.prototype.get = function(XX) {
        var RX = this.__data__;
        if (PR) {
          var fX = RX[XX];
          return fX === CX ? void 0 : fX
        }
        return tX.call(RX, XX) ? RX[XX] : void 0
      }, SR.prototype.has = function(XX) {
        var RX = this.__data__;
        return PR ? void 0 !== RX[XX] : tX.call(RX, XX)
      }, SR.prototype.set = function(XX, RX) {
        return this.__data__[XX] = PR && void 0 === RX ? CX : RX, this
      }, zR.prototype.clear = function() {
        this.__data__ = []
      }, zR.prototype.delete = function(XX) {
        var RX = this.__data__,
          CX = BR(RX, XX);
        return !(CX < 0) && (CX == RX.length - 1 ? RX.pop() : AR.call(RX, CX, 1), !0)
      }, zR.prototype.get = function(XX) {
        var RX = this.__data__,
          CX = BR(RX, XX);
        return CX < 0 ? void 0 : RX[CX][1]
      }, zR.prototype.has = function(XX) {
        return BR(this.__data__, XX) > -1
      }, zR.prototype.set = function(XX, RX) {
        var CX = this.__data__,
          fX = BR(CX, XX);
        return fX < 0 ? CX.push([XX, RX]) : CX[fX][1] = RX, this
      }, WR.prototype.clear = function() {
        this.__data__ = {
          hash: new SR,
          map: new(LR || zR),
          string: new SR
        }
      }, WR.prototype.delete = function(XX) {
        return lR(this, XX).delete(XX)
      }, WR.prototype.get = function(XX) {
        return lR(this, XX).get(XX)
      }, WR.prototype.has = function(XX) {
        return lR(this, XX).has(XX)
      }, WR.prototype.set = function(XX, RX) {
        return lR(this, XX).set(XX, RX), this
      }, ZR.prototype.add = ZR.prototype.push = function(XX) {
        return this.__data__.set(XX, CX), this
      }, ZR.prototype.has = function(XX) {
        return this.__data__.has(XX)
      }, JR.prototype.clear = function() {
        this.__data__ = new zR
      }, JR.prototype.delete = function(XX) {
        return this.__data__.delete(XX)
      }, JR.prototype.get = function(XX) {
        return this.__data__.get(XX)
      }, JR.prototype.has = function(XX) {
        return this.__data__.has(XX)
      }, JR.prototype.set = function(XX, RX) {
        var CX = this.__data__;
        if (CX instanceof zR) {
          var fX = CX.__data__;
          if (!LR || fX.length < 199) return fX.push([XX, RX]), this;
          CX = this.__data__ = new WR(fX)
        }
        return CX.set(XX, RX), this
      };
      var VR, MR = function(XX, RX, CX) {
        for (var fX = -1, aX = Object(XX), nX = CX(XX), AX = nX.length; AX--;) {
          var oX = nX[VR ? AX : ++fX];
          if (!1 === RX(aX[oX], oX, aX)) break
        }
        return XX
      };

      function UR(XX, RX) {
        return XX && MR(XX, RX, cC)
      }

      function FR(XX, RX) {
        for (var CX = 0, fX = (RX = wR(RX, XX) ? [RX] : KR(RX)).length; null != XX && CX < fX;) XX = XX[gR(RX[CX++])];
        return CX && CX == fX ? XX : void 0
      }

      function xR(XX, RX) {
        return null != XX && RX in Object(XX)
      }

      function yR(XX, RX, CX, fX, aX) {
        return XX === RX || (null == XX || null == RX || !nC(XX) && !AC(RX) ? XX !== XX && RX !== RX : function(XX, RX, CX, fX, aX, cX) {
          var GX = RC(XX),
            TX = RC(RX),
            SX = AX,
            zX = AX;
          GX || (SX = (SX = DR(XX)) == nX ? PX : SX);
          TX || (zX = (zX = DR(RX)) == nX ? PX : zX);
          var WX = SX == PX && !lX(XX),
            ZX = zX == PX && !lX(RX),
            JX = SX == zX;
          if (JX && !WX) return cX || (cX = new JR), GX || LC(XX) ? qR(XX, RX, CX, fX, aX, cX) : function(XX, RX, CX, fX, aX, nX, AX) {
            switch (CX) {
              case jX:
                if (XX.byteLength != RX.byteLength || XX.byteOffset != RX.byteOffset) return !1;
                XX = XX.buffer, RX = RX.buffer;
              case uX:
                return !(XX.byteLength != RX.byteLength || !fX(new CR(XX), new CR(RX)));
              case oX:
              case iX:
              case hX:
                return rR(+XX, +RX);
              case LX:
                return XX.name == RX.name && XX.message == RX.message;
              case NX:
              case bX:
                return XX == RX + "";
              case dX:
                var cX = YX;
              case eX:
                var PX = 2 & nX;
                if (cX || (cX = IX), XX.size != RX.size && !PX) return !1;
                var GX = AX.get(XX);
                if (GX) return GX == RX;
                nX |= 1, AX.set(XX, RX);
                var TX = qR(cX(XX), cX(RX), fX, aX, nX, AX);
                return AX.delete(XX), TX;
              case QX:
                if (uR) return uR.call(XX) == uR.call(RX)
            }
            return !1
          }(XX, RX, SX, CX, fX, aX, cX);
          if (!(2 & aX)) {
            var pX = WX && tX.call(XX, "__wrapped__"),
              BX = ZX && tX.call(RX, "__wrapped__");
            if (pX || BX) {
              var VX = pX ? XX.value() : XX,
                MX = BX ? RX.value() : RX;
              return cX || (cX = new JR), CX(VX, MX, fX, aX, cX)
            }
          }
          if (!JX) return !1;
          return cX || (cX = new JR),
            function(XX, RX, CX, fX, aX, nX) {
              var AX = 2 & aX,
                oX = cC(XX),
                iX = oX.length,
                LX = cC(RX),
                cX = LX.length;
              if (iX != cX && !AX) return !1;
              var dX = iX;
              for (; dX--;) {
                var hX = oX[dX];
                if (!(AX ? hX in RX : tX.call(RX, hX))) return !1
              }
              var PX = nX.get(XX);
              if (PX && nX.get(RX)) return PX == RX;
              var GX = !0;
              nX.set(XX, RX), nX.set(RX, XX);
              var NX = AX;
              for (; ++dX < iX;) {
                var eX = XX[hX = oX[dX]],
                  bX = RX[hX];
                if (fX) var QX = AX ? fX(bX, eX, hX, RX, XX, nX) : fX(eX, bX, hX, XX, RX, nX);
                if (!(void 0 === QX ? eX === bX || CX(eX, bX, fX, aX, nX) : QX)) {
                  GX = !1;
                  break
                }
                NX || (NX = "constructor" == hX)
              }
              if (GX && !NX) {
                var TX = XX.constructor,
                  uX = RX.constructor;
                TX == uX || !("constructor" in XX) || !("constructor" in RX) || "function" == typeof TX && TX instanceof TX && "function" == typeof uX && uX instanceof uX || (GX = !1)
              }
              return nX.delete(XX), nX.delete(RX), GX
            }(XX, RX, CX, fX, aX, cX)
        }(XX, RX, yR, CX, fX, aX))
      }

      function kR(XX) {
        return !(!nC(XX) || (RX = XX, gX && gX in RX)) && (fC(XX) || lX(XX) ? XR : pX).test(ER(XX));
        var RX
      }

      function mR(XX) {
        return "function" == typeof XX ? XX : null == XX ? dC : "object" == typeof XX ? RC(XX) ? function(XX, RX) {
          if (wR(XX) && HR(RX)) return sR(gR(XX), RX);
          return function(CX) {
            var fX = function(XX, RX, CX) {
              var fX = null == XX ? void 0 : FR(XX, RX);
              return void 0 === fX ? CX : fX
            }(CX, XX);
            return void 0 === fX && fX === RX ? function(XX, RX) {
              return null != XX && function(XX, RX, CX) {
                RX = wR(RX, XX) ? [RX] : KR(RX);
                var fX, aX = -1,
                  nX = RX.length;
                for (; ++aX < nX;) {
                  var AX = gR(RX[aX]);
                  if (!(fX = null != XX && CX(XX, AX))) break;
                  XX = XX[AX]
                }
                if (fX) return fX;
                nX = XX ? XX.length : 0;
                return !!nX && aC(nX) && IR(AX, nX) && (RC(XX) || XC(XX))
              }(XX, RX, xR)
            }(CX, XX) : yR(RX, fX, void 0, 3)
          }
        }(XX[0], XX[1]) : function(XX) {
          var RX = function(XX) {
            var RX = cC(XX),
              CX = RX.length;
            for (; CX--;) {
              var fX = RX[CX],
                aX = XX[fX];
              RX[CX] = [fX, aX, HR(aX)]
            }
            return RX
          }(XX);
          if (1 == RX.length && RX[0][2]) return sR(RX[0][0], RX[0][1]);
          return function(CX) {
            return CX === XX || function(XX, RX, CX, fX) {
              var aX = CX.length,
                nX = aX,
                AX = !fX;
              if (null == XX) return !nX;
              for (XX = Object(XX); aX--;) {
                var oX = CX[aX];
                if (AX && oX[2] ? oX[1] !== XX[oX[0]] : !(oX[0] in XX)) return !1
              }
              for (; ++aX < nX;) {
                var iX = (oX = CX[aX])[0],
                  LX = XX[iX],
                  cX = oX[1];
                if (AX && oX[2]) {
                  if (void 0 === LX && !(iX in XX)) return !1
                } else {
                  var dX = new JR;
                  if (fX) var hX = fX(LX, cX, iX, XX, RX, dX);
                  if (!(void 0 === hX ? yR(cX, LX, fX, 3, dX) : hX)) return !1
                }
              }
              return !0
            }(CX, XX, RX)
          }
        }(XX) : function(XX) {
          return wR(XX) ? (RX = gR(XX), function(XX) {
            return null == XX ? void 0 : XX[RX]
          }) : function(XX) {
            return function(RX) {
              return FR(RX, XX)
            }
          }(XX);
          var RX
        }(XX)
      }

      function vR(XX) {
        if (! function(XX) {
            var RX = XX && XX.constructor,
              CX = "function" == typeof RX && RX.prototype || sX;
            return XX === CX
          }(XX)) return oR(XX);
        var RX = [];
        for (var CX in Object(XX)) tX.call(XX, CX) && "constructor" != CX && RX.push(CX);
        return RX
      }

      function KR(XX) {
        return RC(XX) ? XX : OR(XX)
      }

      function qR(XX, RX, CX, fX, aX, nX) {
        var AX = 2 & aX,
          oX = XX.length,
          iX = RX.length;
        if (oX != iX && !(AX && iX > oX)) return !1;
        var LX = nX.get(XX);
        if (LX && nX.get(RX)) return LX == RX;
        var cX = -1,
          dX = !0,
          hX = 1 & aX ? new ZR : void 0;
        for (nX.set(XX, RX), nX.set(RX, XX); ++cX < oX;) {
          var PX = XX[cX],
            GX = RX[cX];
          if (fX) var NX = AX ? fX(GX, PX, cX, RX, XX, nX) : fX(PX, GX, cX, XX, RX, nX);
          if (void 0 !== NX) {
            if (NX) continue;
            dX = !1;
            break
          }
          if (hX) {
            if (!qX(RX, (function(XX, RX) {
                if (!hX.has(RX) && (PX === XX || CX(PX, XX, fX, aX, nX))) return hX.add(RX)
              }))) {
              dX = !1;
              break
            }
          } else if (PX !== GX && !CX(PX, GX, fX, aX, nX)) {
            dX = !1;
            break
          }
        }
        return nX.delete(XX), nX.delete(RX), dX
      }

      function lR(XX, RX) {
        var CX = XX.__data__;
        return function(XX) {
          var RX = typeof XX;
          return "string" == RX || "number" == RX || "symbol" == RX || "boolean" == RX ? "__proto__" !== XX : null === XX
        }(RX) ? CX["string" == typeof RX ? "string" : "hash"] : CX.map
      }

      function YR(XX, RX) {
        var CX = function(XX, RX) {
          return null == XX ? void 0 : XX[RX]
        }(XX, RX);
        return kR(CX) ? CX : void 0
      }
      var DR = function(XX) {
        return rX.call(XX)
      };

      function IR(XX, RX) {
        return !!(RX = null == RX ? fX : RX) && ("number" == typeof XX || BX.test(XX)) && XX > -1 && XX % 1 == 0 && XX < RX
      }

      function wR(XX, RX) {
        if (RC(XX)) return !1;
        var CX = typeof XX;
        return !("number" != CX && "symbol" != CX && "boolean" != CX && null != XX && !oC(XX)) || (zX.test(XX) || !SX.test(XX) || null != RX && XX in Object(RX))
      }

      function HR(XX) {
        return XX === XX && !nC(XX)
      }

      function sR(XX, RX) {
        return function(CX) {
          return null != CX && (CX[XX] === RX && (void 0 !== RX || XX in Object(CX)))
        }
      }(iR && DR(new iR(new ArrayBuffer(1))) != jX || LR && DR(new LR) != dX || cR && DR(cR.resolve()) != GX || dR && DR(new dR) != eX || hR && DR(new hR) != TX) && (DR = function(XX) {
        var RX = rX.call(XX),
          CX = RX == PX ? XX.constructor : void 0,
          fX = CX ? ER(CX) : void 0;
        if (fX) switch (fX) {
          case GR:
            return jX;
          case NR:
            return dX;
          case eR:
            return GX;
          case bR:
            return eX;
          case QR:
            return TX
        }
        return RX
      });
      var OR = tR((function(XX) {
        var RX;
        XX = null == (RX = XX) ? "" : function(XX) {
          if ("string" == typeof XX) return XX;
          if (oC(XX)) return jR ? jR.call(XX) : "";
          var RX = XX + "";
          return "0" == RX && 1 / XX == -1 / 0 ? "-0" : RX
        }(RX);
        var CX = [];
        return WX.test(XX) && CX.push(""), XX.replace(ZX, (function(XX, RX, fX, aX) {
          CX.push(fX ? aX.replace(JX, "$1") : RX || XX)
        })), CX
      }));

      function gR(XX) {
        if ("string" == typeof XX || oC(XX)) return XX;
        var RX = XX + "";
        return "0" == RX && 1 / XX == -1 / 0 ? "-0" : RX
      }

      function ER(XX) {
        if (null != XX) {
          try {
            return EX.call(XX)
          } catch (RX) {}
          try {
            return XX + ""
          } catch (RX) {}
        }
        return ""
      }

      function tR(XX, RX) {
        if ("function" != typeof XX || RX && "function" != typeof RX) throw new TypeError("Expected a function");
        var CX = function() {
          var fX = arguments,
            aX = RX ? RX.apply(this, fX) : fX[0],
            nX = CX.cache;
          if (nX.has(aX)) return nX.get(aX);
          var AX = XX.apply(this, fX);
          return CX.cache = nX.set(aX, AX), AX
        };
        return CX.cache = new(tR.Cache || WR), CX
      }

      function rR(XX, RX) {
        return XX === RX || XX !== XX && RX !== RX
      }

      function XC(XX) {
        return function(XX) {
          return AC(XX) && CC(XX)
        }(XX) && tX.call(XX, "callee") && (!nR.call(XX, "callee") || rX.call(XX) == nX)
      }
      tR.Cache = WR;
      var RC = Array.isArray;

      function CC(XX) {
        return null != XX && aC(XX.length) && !fC(XX)
      }

      function fC(XX) {
        var RX = nC(XX) ? rX.call(XX) : "";
        return RX == cX || "[object GeneratorFunction]" == RX
      }

      function aC(XX) {
        return "number" == typeof XX && XX > -1 && XX % 1 == 0 && XX <= fX
      }

      function nC(XX) {
        var RX = typeof XX;
        return !!XX && ("object" == RX || "function" == RX)
      }

      function AC(XX) {
        return !!XX && "object" == typeof XX
      }

      function oC(XX) {
        return "symbol" == typeof XX || AC(XX) && rX.call(XX) == QX
      }
      var iC, LC = vX ? (iC = vX, function(XX) {
        return iC(XX)
      }) : function(XX) {
        return AC(XX) && aC(XX.length) && !!VX[rX.call(XX)]
      };

      function cC(XX) {
        return CC(XX) ? pR(XX) : vR(XX)
      }

      function dC(XX) {
        return XX
      }
      XX.exports = function(XX, RX, CX) {
        var fX, aX = RC(XX) || LC(XX);
        if (RX = mR(RX), null == CX)
          if (aX || nC(XX)) {
            var nX = XX.constructor;
            CX = aX ? RC(XX) ? new nX : [] : fC(nX) ? nC(fX = fR(XX)) ? aR(fX) : {} : {}
          } else CX = {};
        return (aX ? KX : UR)(XX, (function(XX, fX, aX) {
          return RX(CX, XX, fX, aX)
        })), CX
      }
    }(qn, qn.exports);
    "function" === typeof SuppressedError && SuppressedError;
    const {
      m: Yn
    } = fX
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);