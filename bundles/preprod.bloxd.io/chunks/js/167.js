export const id = 167;
export const ids = [167];
export const modules = {
  8482: (II, RI, sI) => {
    sI.d(RI, {
      d: () => eT,
      g: () => ms
    });
    var WI = {};
    sI.r(WI), sI.d(WI, {
      b: () => TW,
      d: () => MW,
      c: () => gW,
      e: () => Ps,
      g: () => os,
      h: () => nW,
      j: () => IW,
      l: () => CW,
      o: () => pW,
      q: () => LW,
      t: () => ys,
      w: () => KW,
      z: () => jW,
      D: () => ZW,
      F: () => hs,
      E: () => WW,
      G: () => dW,
      H: () => rW
    });
    var QI = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function TI(II) {
      return II && II.__esModule && Object.prototype.hasOwnProperty.call(II, "default") ? II.default : II
    }
    var eI = {
      exports: {}
    };
    ! function(II) {
      var RI = Object.prototype.hasOwnProperty,
        sI = "~";

      function WI() {}

      function QI(II, RI, sI) {
        this.AA = II, this.context = RI, this.once = sI || !1
      }

      function TI(II, RI, WI, TI, eI) {
        if ("function" !== typeof WI) throw new TypeError("The listener must be a function");
        var gI = new QI(WI, TI || II, eI),
          MI = sI ? sI + RI : RI;
        return II._events[MI] ? II._events[MI].AA ? II._events[MI] = [II._events[MI], gI] : II._events[MI].push(gI) : (II._events[MI] = gI, II._eventsCount++), II
      }

      function eI(II, RI) {
        0 === --II._eventsCount ? II._events = new WI : delete II._events[RI]
      }

      function gI() {
        this._events = new WI, this._eventsCount = 0
      }
      Object.create && (WI.prototype = Object.create(null), (new WI).__proto__ || (sI = !1)), gI.prototype.eventNames = function() {
        var II, WI, QI = [];
        if (0 === this._eventsCount) return QI;
        for (WI in II = this._events) RI.call(II, WI) && QI.push(sI ? WI.slice(1) : WI);
        return Object.getOwnPropertySymbols ? QI.concat(Object.getOwnPropertySymbols(II)) : QI
      }, gI.prototype.listeners = function(II) {
        var RI = sI ? sI + II : II,
          WI = this._events[RI];
        if (!WI) return [];
        if (WI.AA) return [WI.AA];
        for (var QI = 0, TI = WI.length, eI = new Array(TI); QI < TI; QI++) eI[QI] = WI[QI].AA;
        return eI
      }, gI.prototype.listenerCount = function(II) {
        var RI = sI ? sI + II : II,
          WI = this._events[RI];
        return WI ? WI.AA ? 1 : WI.length : 0
      }, gI.prototype.emit = function(II, RI, WI, QI, TI, eI) {
        var gI = sI ? sI + II : II;
        if (!this._events[gI]) return !1;
        var MI, OI, lI = this._events[gI],
          AI = arguments.length;
        if (lI.AA) {
          switch (lI.once && this.removeListener(II, lI.AA, void 0, !0), AI) {
            case 1:
              return lI.AA.call(lI.context), !0;
            case 2:
              return lI.AA.call(lI.context, RI), !0;
            case 3:
              return lI.AA.call(lI.context, RI, WI), !0;
            case 4:
              return lI.AA.call(lI.context, RI, WI, QI), !0;
            case 5:
              return lI.AA.call(lI.context, RI, WI, QI, TI), !0;
            case 6:
              return lI.AA.call(lI.context, RI, WI, QI, TI, eI), !0
          }
          for (OI = 1, MI = new Array(AI - 1); OI < AI; OI++) MI[OI - 1] = arguments[OI];
          lI.AA.apply(lI.context, MI)
        } else {
          var cI, zI = lI.length;
          for (OI = 0; OI < zI; OI++) switch (lI[OI].once && this.removeListener(II, lI[OI].AA, void 0, !0), AI) {
            case 1:
              lI[OI].AA.call(lI[OI].context);
              break;
            case 2:
              lI[OI].AA.call(lI[OI].context, RI);
              break;
            case 3:
              lI[OI].AA.call(lI[OI].context, RI, WI);
              break;
            case 4:
              lI[OI].AA.call(lI[OI].context, RI, WI, QI);
              break;
            default:
              if (!MI)
                for (cI = 1, MI = new Array(AI - 1); cI < AI; cI++) MI[cI - 1] = arguments[cI];
              lI[OI].AA.apply(lI[OI].context, MI)
          }
        }
        return !0
      }, gI.prototype.on = function(II, RI, sI) {
        return TI(this, II, RI, sI, !1)
      }, gI.prototype.once = function(II, RI, sI) {
        return TI(this, II, RI, sI, !0)
      }, gI.prototype.removeListener = function(II, RI, WI, QI) {
        var TI = sI ? sI + II : II;
        if (!this._events[TI]) return this;
        if (!RI) return eI(this, TI), this;
        var gI = this._events[TI];
        if (gI.AA) gI.AA !== RI || QI && !gI.once || WI && gI.context !== WI || eI(this, TI);
        else {
          for (var MI = 0, OI = [], lI = gI.length; MI < lI; MI++)(gI[MI].AA !== RI || QI && !gI[MI].once || WI && gI[MI].context !== WI) && OI.push(gI[MI]);
          OI.length ? this._events[TI] = 1 === OI.length ? OI[0] : OI : eI(this, TI)
        }
        return this
      }, gI.prototype.VX = function(II) {
        var RI;
        return II ? (RI = sI ? sI + II : II, this._events[RI] && eI(this, RI)) : (this._events = new WI, this._eventsCount = 0), this
      }, gI.prototype.off = gI.prototype.removeListener, gI.prototype.addListener = gI.prototype.on, gI.prefixed = sI, gI.EventEmitter = gI, II.exports = gI
    }(eI);
    var gI, MI, OI = TI(eI.exports);
    ! function(II) {
      II.assertEqual = II => II, II.assertIs = function(II) {}, II.assertNever = function(II) {
        throw new Error
      }, II.arrayToEnum = II => {
        const RI = {};
        for (const sI of II) RI[sI] = sI;
        return RI
      }, II.getValidEnumValues = RI => {
        const sI = II.objectKeys(RI).filter((II => "number" !== typeof RI[RI[II]])),
          WI = {};
        for (const II of sI) WI[II] = RI[II];
        return II.objectValues(WI)
      }, II.objectValues = RI => II.objectKeys(RI).map((function(II) {
        return RI[II]
      })), II.objectKeys = "function" === typeof Object.keys ? II => Object.keys(II) : II => {
        const RI = [];
        for (const sI in II) Object.prototype.hasOwnProperty.call(II, sI) && RI.push(sI);
        return RI
      }, II.find = (II, RI) => {
        for (const sI of II)
          if (RI(sI)) return sI
      }, II.isInteger = "function" === typeof Number.isInteger ? II => Number.isInteger(II) : II => "number" === typeof II && isFinite(II) && Math.floor(II) === II, II.joinValues = function(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return II.map((II => "string" === typeof II ? `'${II}'` : II)).join(RI)
      }, II.jsonStringifyReplacer = (II, RI) => "bigint" === typeof RI ? RI.toString() : RI
    }(gI || (gI = {})),
    function(II) {
      II.mergeShapes = (II, RI) => ({
        ...II,
        ...RI
      })
    }(MI || (MI = {}));
    const lI = gI.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      AI = II => {
        switch (typeof II) {
          case "undefined":
            return lI.undefined;
          case "string":
            return lI.string;
          case "number":
            return isNaN(II) ? lI.nan : lI.number;
          case "boolean":
            return lI.boolean;
          case "function":
            return lI.function;
          case "bigint":
            return lI.bigint;
          case "symbol":
            return lI.symbol;
          case "object":
            return Array.isArray(II) ? lI.array : null === II ? lI.null : II.then && "function" === typeof II.then && II.catch && "function" === typeof II.catch ? lI.promise : "undefined" !== typeof Map && II instanceof Map ? lI.map : "undefined" !== typeof Set && II instanceof Set ? lI.set : "undefined" !== typeof Date && II instanceof Date ? lI.date : lI.object;
          default:
            return lI.unknown
        }
      },
      cI = gI.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class zI extends Error {
      constructor(II) {
        var RI;
        super(), RI = this, this.issues = [], this.addIssue = II => {
          this.issues = [...this.issues, II]
        }, this.addIssues = function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          RI.issues = [...RI.issues, ...II]
        };
        const sI = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, sI) : this.__proto__ = sI, this.name = "ZodError", this.issues = II
      }
      get errors() {
        return this.issues
      }
      format(II) {
        const RI = II || function(II) {
            return II.message
          },
          sI = {
            _errors: []
          },
          WI = II => {
            for (const QI of II.issues)
              if ("invalid_union" === QI.code) QI.unionErrors.map(WI);
              else if ("invalid_return_type" === QI.code) WI(QI.returnTypeError);
            else if ("invalid_arguments" === QI.code) WI(QI.argumentsError);
            else if (0 === QI.path.length) sI._errors.push(RI(QI));
            else {
              let II = sI,
                WI = 0;
              for (; WI < QI.path.length;) {
                const sI = QI.path[WI];
                WI === QI.path.length - 1 ? (II[sI] = II[sI] || {
                  _errors: []
                }, II[sI]._errors.push(RI(QI))) : II[sI] = II[sI] || {
                  _errors: []
                }, II = II[sI], WI++
              }
            }
          };
        return WI(this), sI
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, gI.jsonStringifyReplacer, 2)
      }
      get SA() {
        return 0 === this.issues.length
      }
      flatten() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : II => II.message;
        const RI = {},
          sI = [];
        for (const WI of this.issues) WI.path.length > 0 ? (RI[WI.path[0]] = RI[WI.path[0]] || [], RI[WI.path[0]].push(II(WI))) : sI.push(II(WI));
        return {
          formErrors: sI,
          fieldErrors: RI
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    zI.create = II => new zI(II);
    const JI = (II, RI) => {
      let sI;
      switch (II.code) {
        case cI.invalid_type:
          sI = II.received === lI.undefined ? "Required" : `Expected ${II.expected}, received ${II.received}`;
          break;
        case cI.invalid_literal:
          sI = `Invalid literal value, expected ${JSON.stringify(II.expected,gI.jsonStringifyReplacer)}`;
          break;
        case cI.unrecognized_keys:
          sI = `Unrecognized key(s) in object: ${gI.joinValues(II.keys,", ")}`;
          break;
        case cI.invalid_union:
          sI = "Invalid input";
          break;
        case cI.invalid_union_discriminator:
          sI = `Invalid discriminator value. Expected ${gI.joinValues(II.options)}`;
          break;
        case cI.invalid_enum_value:
          sI = `Invalid enum value. Expected ${gI.joinValues(II.options)}, received '${II.received}'`;
          break;
        case cI.invalid_arguments:
          sI = "Invalid function arguments";
          break;
        case cI.invalid_return_type:
          sI = "Invalid function return type";
          break;
        case cI.invalid_date:
          sI = "Invalid date";
          break;
        case cI.invalid_string:
          "object" === typeof II.validation ? "includes" in II.validation ? (sI = `Invalid input: must include "${II.validation.includes}"`, "number" === typeof II.validation.position && (sI = `${sI} at one or more positions greater than or equal to ${II.validation.position}`)) : "startsWith" in II.validation ? sI = `Invalid input: must start with "${II.validation.startsWith}"` : "endsWith" in II.validation ? sI = `Invalid input: must end with "${II.validation.endsWith}"` : gI.assertNever(II.validation) : sI = "regex" !== II.validation ? `Invalid ${II.validation}` : "Invalid";
          break;
        case cI.too_small:
          sI = "array" === II.type ? `Array must contain ${II.exact?"exactly":II.inclusive?"at least":"more than"} ${II.minimum} element(s)` : "string" === II.type ? `String must contain ${II.exact?"exactly":II.inclusive?"at least":"over"} ${II.minimum} character(s)` : "number" === II.type ? `Number must be ${II.exact?"exactly equal to ":II.inclusive?"greater than or equal to ":"greater than "}${II.minimum}` : "date" === II.type ? `Date must be ${II.exact?"exactly equal to ":II.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(II.minimum))}` : "Invalid input";
          break;
        case cI.too_big:
          sI = "array" === II.type ? `Array must contain ${II.exact?"exactly":II.inclusive?"at most":"less than"} ${II.maximum} element(s)` : "string" === II.type ? `String must contain ${II.exact?"exactly":II.inclusive?"at most":"under"} ${II.maximum} character(s)` : "number" === II.type ? `Number must be ${II.exact?"exactly":II.inclusive?"less than or equal to":"less than"} ${II.maximum}` : "bigint" === II.type ? `BigInt must be ${II.exact?"exactly":II.inclusive?"less than or equal to":"less than"} ${II.maximum}` : "date" === II.type ? `Date must be ${II.exact?"exactly":II.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(II.maximum))}` : "Invalid input";
          break;
        case cI.custom:
          sI = "Invalid input";
          break;
        case cI.invalid_intersection_types:
          sI = "Intersection results could not be merged";
          break;
        case cI.not_multiple_of:
          sI = `Number must be a multiple of ${II.multipleOf}`;
          break;
        case cI.not_finite:
          sI = "Number must be finite";
          break;
        default:
          sI = RI.defaultError, gI.assertNever(II)
      }
      return {
        message: sI
      }
    };
    let qI = JI;

    function XI() {
      return qI
    }
    const wI = II => {
      const {
        data: RI,
        path: sI,
        errorMaps: WI,
        issueData: QI
      } = II, TI = [...sI, ...QI.path || []], eI = {
        ...QI,
        path: TI
      };
      let gI = "";
      const MI = WI.filter((II => !!II)).slice().reverse();
      for (const OI of MI) gI = OI(eI, {
        data: RI,
        defaultError: gI
      }).message;
      return {
        ...QI,
        path: TI,
        message: QI.message || gI
      }
    };

    function EI(II, RI) {
      const sI = wI({
        issueData: RI,
        data: II.data,
        path: II.path,
        errorMaps: [II.common.contextualErrorMap, II.schemaErrorMap, XI(), JI].filter((II => !!II))
      });
      II.common.issues.push(sI)
    }
    class kI {
      constructor() {
        this.value = "valid"
      }
      YJ() {
        "valid" === this.value && (this.value = "YJ")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(II, RI) {
        const sI = [];
        for (const WI of RI) {
          if ("aborted" === WI.status) return bI;
          "YJ" === WI.status && II.YJ(), sI.push(WI.value)
        }
        return {
          status: II.value,
          value: sI
        }
      }
      static async mergeObjectAsync(II, RI) {
        const sI = [];
        for (const WI of RI) sI.push({
          key: await WI.key,
          value: await WI.value
        });
        return kI.mergeObjectSync(II, sI)
      }
      static mergeObjectSync(II, RI) {
        const sI = {};
        for (const WI of RI) {
          const {
            key: RI,
            value: QI
          } = WI;
          if ("aborted" === RI.status) return bI;
          if ("aborted" === QI.status) return bI;
          "YJ" === RI.status && II.YJ(), "YJ" === QI.status && II.YJ(), "__proto__" === RI.value || "undefined" === typeof QI.value && !WI.alwaysSet || (sI[RI.value] = QI.value)
        }
        return {
          status: II.value,
          value: sI
        }
      }
    }
    const bI = Object.freeze({
        status: "aborted"
      }),
      xI = II => ({
        status: "YJ",
        value: II
      }),
      SI = II => ({
        status: "valid",
        value: II
      }),
      HI = II => "aborted" === II.status,
      pI = II => "YJ" === II.status,
      vI = II => "valid" === II.status,
      KI = II => "undefined" !== typeof Promise && II instanceof Promise;
    var rI;
    ! function(II) {
      II.errToObj = II => "string" === typeof II ? {
        message: II
      } : II || {}, II.toString = II => "string" === typeof II ? II : null === II || void 0 === II ? void 0 : II.message
    }(rI || (rI = {}));
    class dI {
      constructor(II, RI, sI, WI) {
        this._cachedPath = [], this.parent = II, this.data = RI, this._path = sI, this._key = WI
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const jI = (II, RI) => {
      if (vI(RI)) return {
        success: !0,
        data: RI.value
      };
      if (!II.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const RI = new zI(II.common.issues);
          return this._error = RI, this._error
        }
      }
    };

    function nI(II) {
      if (!II) return {};
      const {
        errorMap: RI,
        invalid_type_error: sI,
        required_error: WI,
        description: QI
      } = II;
      if (RI && (sI || WI)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (RI) return {
        errorMap: RI,
        description: QI
      };
      return {
        errorMap: (II, RI) => "invalid_type" !== II.code ? {
          message: RI.defaultError
        } : "undefined" === typeof RI.data ? {
          message: null !== WI && void 0 !== WI ? WI : RI.defaultError
        } : {
          message: null !== sI && void 0 !== sI ? sI : RI.defaultError
        },
        description: QI
      }
    }
    class ZI {
      constructor(II) {
        this.spa = this.safeParseAsync, this._def = II, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(II) {
        return AI(II.data)
      }
      _getOrReturnCtx(II, RI) {
        return RI || {
          common: II.parent.common,
          data: II.data,
          parsedType: AI(II.data),
          schemaErrorMap: this._def.errorMap,
          path: II.path,
          parent: II.parent
        }
      }
      _processInputParams(II) {
        return {
          status: new kI,
          ctx: {
            common: II.parent.common,
            data: II.data,
            parsedType: AI(II.data),
            schemaErrorMap: this._def.errorMap,
            path: II.path,
            parent: II.parent
          }
        }
      }
      _parseSync(II) {
        const RI = this._parse(II);
        if (KI(RI)) throw new Error("Synchronous parse encountered promise.");
        return RI
      }
      _parseAsync(II) {
        const RI = this._parse(II);
        return Promise.resolve(RI)
      }
      parse(II, RI) {
        const sI = this.safeParse(II, RI);
        if (sI.success) return sI.data;
        throw sI.error
      }
      safeParse(II, RI) {
        var sI;
        const WI = {
            common: {
              issues: [],
              async: null !== (sI = null === RI || void 0 === RI ? void 0 : RI.async) && void 0 !== sI && sI,
              contextualErrorMap: null === RI || void 0 === RI ? void 0 : RI.errorMap
            },
            path: (null === RI || void 0 === RI ? void 0 : RI.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: II,
            parsedType: AI(II)
          },
          QI = this._parseSync({
            data: II,
            path: WI.path,
            parent: WI
          });
        return jI(WI, QI)
      }
      async parseAsync(II, RI) {
        const sI = await this.safeParseAsync(II, RI);
        if (sI.success) return sI.data;
        throw sI.error
      }
      async safeParseAsync(II, RI) {
        const sI = {
            common: {
              issues: [],
              contextualErrorMap: null === RI || void 0 === RI ? void 0 : RI.errorMap,
              async: !0
            },
            path: (null === RI || void 0 === RI ? void 0 : RI.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: II,
            parsedType: AI(II)
          },
          WI = this._parse({
            data: II,
            path: sI.path,
            parent: sI
          }),
          QI = await (KI(WI) ? WI : Promise.resolve(WI));
        return jI(sI, QI)
      }
      refine(II, RI) {
        const sI = II => "string" === typeof RI || "undefined" === typeof RI ? {
          message: RI
        } : "function" === typeof RI ? RI(II) : RI;
        return this._refinement(((RI, WI) => {
          const QI = II(RI),
            TI = () => WI.addIssue({
              code: cI.custom,
              ...sI(RI)
            });
          return "undefined" !== typeof Promise && QI instanceof Promise ? QI.then((II => !!II || (TI(), !1))) : !!QI || (TI(), !1)
        }))
      }
      refinement(II, RI) {
        return this._refinement(((sI, WI) => !!II(sI) || (WI.addIssue("function" === typeof RI ? RI(sI, WI) : RI), !1)))
      }
      _refinement(II) {
        return new bR({
          schema: this,
          typeName: LR.ZodEffects,
          effect: {
            type: "refinement",
            refinement: II
          }
        })
      }
      superRefine(II) {
        return this._refinement(II)
      }
      optional() {
        return xR.create(this, this._def)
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
        return kR.create(this, this._def)
      }
      or(II) {
        return QR.create([this, II], this._def)
      }
      and(II) {
        return MR.create(this, II, this._def)
      }
      transform(II) {
        return new bR({
          ...nI(this._def),
          schema: this,
          typeName: LR.ZodEffects,
          effect: {
            type: "transform",
            transform: II
          }
        })
      }
      default (II) {
        const RI = "function" === typeof II ? II : () => II;
        return new HR({
          ...nI(this._def),
          innerType: this,
          defaultValue: RI,
          typeName: LR.ZodDefault
        })
      }
      brand() {
        return new rR({
          typeName: LR.ZodBranded,
          type: this,
          ...nI(this._def)
        })
      } catch (II) {
        const RI = "function" === typeof II ? II : () => II;
        return new pR({
          ...nI(this._def),
          innerType: this,
          catchValue: RI,
          typeName: LR.ZodCatch
        })
      }
      describe(II) {
        return new(0, this.constructor)({
          ...this._def,
          description: II
        })
      }
      pipe(II) {
        return dR.create(this, II)
      }
      readonly() {
        return jR.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const LI = /^c[^\s-]{8,}$/i,
      CI = /^[a-z][a-z0-9]*$/,
      FI = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      iI = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      mI = /^(?!\.)(?!.*\.\.)([A-Z0-9_+-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let VI;
    const DI = /^(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))$/,
      BI = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/;
    class tI extends ZI {
      _parse(II) {
        this._def.coerce && (II.data = String(II.data));
        if (this._getType(II) !== lI.string) {
          const RI = this._getOrReturnCtx(II);
          return EI(RI, {
            code: cI.invalid_type,
            expected: lI.string,
            received: RI.parsedType
          }), bI
        }
        const RI = new kI;
        let sI;
        for (const MI of this._def.checks)
          if ("min" === MI.kind) II.data.length < MI.value && (sI = this._getOrReturnCtx(II, sI), EI(sI, {
            code: cI.too_small,
            minimum: MI.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: MI.message
          }), RI.YJ());
          else if ("max" === MI.kind) II.data.length > MI.value && (sI = this._getOrReturnCtx(II, sI), EI(sI, {
          code: cI.too_big,
          maximum: MI.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: MI.message
        }), RI.YJ());
        else if ("length" === MI.kind) {
          const WI = II.data.length > MI.value,
            QI = II.data.length < MI.value;
          (WI || QI) && (sI = this._getOrReturnCtx(II, sI), WI ? EI(sI, {
            code: cI.too_big,
            maximum: MI.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: MI.message
          }) : QI && EI(sI, {
            code: cI.too_small,
            minimum: MI.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: MI.message
          }), RI.YJ())
        } else if ("email" === MI.kind) mI.test(II.data) || (sI = this._getOrReturnCtx(II, sI), EI(sI, {
          validation: "email",
          code: cI.invalid_string,
          message: MI.message
        }), RI.YJ());
        else if ("emoji" === MI.kind) VI || (VI = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), VI.test(II.data) || (sI = this._getOrReturnCtx(II, sI), EI(sI, {
          validation: "emoji",
          code: cI.invalid_string,
          message: MI.message
        }), RI.YJ());
        else if ("uuid" === MI.kind) iI.test(II.data) || (sI = this._getOrReturnCtx(II, sI), EI(sI, {
          validation: "uuid",
          code: cI.invalid_string,
          message: MI.message
        }), RI.YJ());
        else if ("cuid" === MI.kind) LI.test(II.data) || (sI = this._getOrReturnCtx(II, sI), EI(sI, {
          validation: "cuid",
          code: cI.invalid_string,
          message: MI.message
        }), RI.YJ());
        else if ("cuid2" === MI.kind) CI.test(II.data) || (sI = this._getOrReturnCtx(II, sI), EI(sI, {
          validation: "cuid2",
          code: cI.invalid_string,
          message: MI.message
        }), RI.YJ());
        else if ("ulid" === MI.kind) FI.test(II.data) || (sI = this._getOrReturnCtx(II, sI), EI(sI, {
          validation: "ulid",
          code: cI.invalid_string,
          message: MI.message
        }), RI.YJ());
        else if ("url" === MI.kind) try {
          new URL(II.data)
        } catch (eI) {
          sI = this._getOrReturnCtx(II, sI), EI(sI, {
            validation: "url",
            code: cI.invalid_string,
            message: MI.message
          }), RI.YJ()
        } else if ("regex" === MI.kind) {
          MI.regex.lastIndex = 0;
          MI.regex.test(II.data) || (sI = this._getOrReturnCtx(II, sI), EI(sI, {
            validation: "regex",
            code: cI.invalid_string,
            message: MI.message
          }), RI.YJ())
        } else if ("trim" === MI.kind) II.data = II.data.trim();
        else if ("includes" === MI.kind) II.data.includes(MI.value, MI.position) || (sI = this._getOrReturnCtx(II, sI), EI(sI, {
          code: cI.invalid_string,
          validation: {
            includes: MI.value,
            position: MI.position
          },
          message: MI.message
        }), RI.YJ());
        else if ("toLowerCase" === MI.kind) II.data = II.data.toLowerCase();
        else if ("toUpperCase" === MI.kind) II.data = II.data.toUpperCase();
        else if ("startsWith" === MI.kind) II.data.startsWith(MI.value) || (sI = this._getOrReturnCtx(II, sI), EI(sI, {
          code: cI.invalid_string,
          validation: {
            startsWith: MI.value
          },
          message: MI.message
        }), RI.YJ());
        else if ("endsWith" === MI.kind) II.data.endsWith(MI.value) || (sI = this._getOrReturnCtx(II, sI), EI(sI, {
          code: cI.invalid_string,
          validation: {
            endsWith: MI.value
          },
          message: MI.message
        }), RI.YJ());
        else if ("datetime" === MI.kind) {
          ((TI = MI).precision ? TI.offset ? new RegExp(`^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{${TI.precision}}(([+-]\\d{2}(:?\\d{2})?)|Z)$`) : new RegExp(`^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{${TI.precision}}Z$`) : 0 === TI.precision ? TI.offset ? new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(([+-]\\d{2}(:?\\d{2})?)|Z)$") : new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}Z$") : TI.offset ? new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?(([+-]\\d{2}(:?\\d{2})?)|Z)$") : new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$")).test(II.data) || (sI = this._getOrReturnCtx(II, sI), EI(sI, {
            code: cI.invalid_string,
            validation: "datetime",
            message: MI.message
          }), RI.YJ())
        } else "ip" === MI.kind ? (WI = II.data, ("v4" !== (QI = MI.version) && QI || !DI.test(WI)) && ("v6" !== QI && QI || !BI.test(WI)) && (sI = this._getOrReturnCtx(II, sI), EI(sI, {
          validation: "ip",
          code: cI.invalid_string,
          message: MI.message
        }), RI.YJ())) : gI.assertNever(MI);
        var WI, QI, TI;
        return {
          status: RI.value,
          value: II.data
        }
      }
      _regex(II, RI, sI) {
        return this.refinement((RI => II.test(RI)), {
          validation: RI,
          code: cI.invalid_string,
          ...rI.errToObj(sI)
        })
      }
      _addCheck(II) {
        return new tI({
          ...this._def,
          checks: [...this._def.checks, II]
        })
      }
      email(II) {
        return this._addCheck({
          kind: "email",
          ...rI.errToObj(II)
        })
      }
      url(II) {
        return this._addCheck({
          kind: "url",
          ...rI.errToObj(II)
        })
      }
      emoji(II) {
        return this._addCheck({
          kind: "emoji",
          ...rI.errToObj(II)
        })
      }
      uuid(II) {
        return this._addCheck({
          kind: "uuid",
          ...rI.errToObj(II)
        })
      }
      cuid(II) {
        return this._addCheck({
          kind: "cuid",
          ...rI.errToObj(II)
        })
      }
      cuid2(II) {
        return this._addCheck({
          kind: "cuid2",
          ...rI.errToObj(II)
        })
      }
      ulid(II) {
        return this._addCheck({
          kind: "ulid",
          ...rI.errToObj(II)
        })
      }
      ip(II) {
        return this._addCheck({
          kind: "ip",
          ...rI.errToObj(II)
        })
      }
      datetime(II) {
        var RI;
        return "string" === typeof II ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          message: II
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === II || void 0 === II ? void 0 : II.precision) ? null : null === II || void 0 === II ? void 0 : II.precision,
          offset: null !== (RI = null === II || void 0 === II ? void 0 : II.offset) && void 0 !== RI && RI,
          ...rI.errToObj(null === II || void 0 === II ? void 0 : II.message)
        })
      }
      regex(II, RI) {
        return this._addCheck({
          kind: "regex",
          regex: II,
          ...rI.errToObj(RI)
        })
      }
      includes(II, RI) {
        return this._addCheck({
          kind: "includes",
          value: II,
          position: null === RI || void 0 === RI ? void 0 : RI.position,
          ...rI.errToObj(null === RI || void 0 === RI ? void 0 : RI.message)
        })
      }
      startsWith(II, RI) {
        return this._addCheck({
          kind: "startsWith",
          value: II,
          ...rI.errToObj(RI)
        })
      }
      endsWith(II, RI) {
        return this._addCheck({
          kind: "endsWith",
          value: II,
          ...rI.errToObj(RI)
        })
      }
      min(II, RI) {
        return this._addCheck({
          kind: "min",
          value: II,
          ...rI.errToObj(RI)
        })
      }
      max(II, RI) {
        return this._addCheck({
          kind: "max",
          value: II,
          ...rI.errToObj(RI)
        })
      }
      length(II, RI) {
        return this._addCheck({
          kind: "length",
          value: II,
          ...rI.errToObj(RI)
        })
      }
      nonempty(II) {
        return this.min(1, rI.errToObj(II))
      }
      trim() {
        return new tI({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new tI({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new tI({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((II => "datetime" === II.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((II => "email" === II.kind))
      }
      get isURL() {
        return !!this._def.checks.find((II => "url" === II.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((II => "emoji" === II.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((II => "uuid" === II.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((II => "cuid" === II.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((II => "cuid2" === II.kind))
      }
      get isULID() {
        return !!this._def.checks.find((II => "ulid" === II.kind))
      }
      get isIP() {
        return !!this._def.checks.find((II => "ip" === II.kind))
      }
      get minLength() {
        let II = null;
        for (const RI of this._def.checks) "min" === RI.kind && (null === II || RI.value > II) && (II = RI.value);
        return II
      }
      get maxLength() {
        let II = null;
        for (const RI of this._def.checks) "max" === RI.kind && (null === II || RI.value < II) && (II = RI.value);
        return II
      }
    }

    function fI(II, RI) {
      const sI = (II.toString().split(".")[1] || "").length,
        WI = (RI.toString().split(".")[1] || "").length,
        QI = sI > WI ? sI : WI;
      return parseInt(II.toFixed(QI).replace(".", "")) % parseInt(RI.toFixed(QI).replace(".", "")) / Math.pow(10, QI)
    }
    tI.create = II => {
      var RI;
      return new tI({
        checks: [],
        typeName: LR.ZodString,
        coerce: null !== (RI = null === II || void 0 === II ? void 0 : II.coerce) && void 0 !== RI && RI,
        ...nI(II)
      })
    };
    class YI extends ZI {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(II) {
        this._def.coerce && (II.data = Number(II.data));
        if (this._getType(II) !== lI.number) {
          const RI = this._getOrReturnCtx(II);
          return EI(RI, {
            code: cI.invalid_type,
            expected: lI.number,
            received: RI.parsedType
          }), bI
        }
        let RI;
        const sI = new kI;
        for (const WI of this._def.checks)
          if ("int" === WI.kind) gI.isInteger(II.data) || (RI = this._getOrReturnCtx(II, RI), EI(RI, {
            code: cI.invalid_type,
            expected: "integer",
            received: "float",
            message: WI.message
          }), sI.YJ());
          else if ("min" === WI.kind) {
          (WI.inclusive ? II.data < WI.value : II.data <= WI.value) && (RI = this._getOrReturnCtx(II, RI), EI(RI, {
            code: cI.too_small,
            minimum: WI.value,
            type: "number",
            inclusive: WI.inclusive,
            exact: !1,
            message: WI.message
          }), sI.YJ())
        } else if ("max" === WI.kind) {
          (WI.inclusive ? II.data > WI.value : II.data >= WI.value) && (RI = this._getOrReturnCtx(II, RI), EI(RI, {
            code: cI.too_big,
            maximum: WI.value,
            type: "number",
            inclusive: WI.inclusive,
            exact: !1,
            message: WI.message
          }), sI.YJ())
        } else "multipleOf" === WI.kind ? 0 !== fI(II.data, WI.value) && (RI = this._getOrReturnCtx(II, RI), EI(RI, {
          code: cI.not_multiple_of,
          multipleOf: WI.value,
          message: WI.message
        }), sI.YJ()) : "finite" === WI.kind ? Number.isFinite(II.data) || (RI = this._getOrReturnCtx(II, RI), EI(RI, {
          code: cI.not_finite,
          message: WI.message
        }), sI.YJ()) : gI.assertNever(WI);
        return {
          status: sI.value,
          value: II.data
        }
      }
      gte(II, RI) {
        return this.setLimit("min", II, !0, rI.toString(RI))
      }
      gt(II, RI) {
        return this.setLimit("min", II, !1, rI.toString(RI))
      }
      lte(II, RI) {
        return this.setLimit("max", II, !0, rI.toString(RI))
      }
      lt(II, RI) {
        return this.setLimit("max", II, !1, rI.toString(RI))
      }
      setLimit(II, RI, sI, WI) {
        return new YI({
          ...this._def,
          checks: [...this._def.checks, {
            kind: II,
            value: RI,
            inclusive: sI,
            message: rI.toString(WI)
          }]
        })
      }
      _addCheck(II) {
        return new YI({
          ...this._def,
          checks: [...this._def.checks, II]
        })
      }
      int(II) {
        return this._addCheck({
          kind: "int",
          message: rI.toString(II)
        })
      }
      positive(II) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: rI.toString(II)
        })
      }
      negative(II) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: rI.toString(II)
        })
      }
      nonpositive(II) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: rI.toString(II)
        })
      }
      nonnegative(II) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: rI.toString(II)
        })
      }
      multipleOf(II, RI) {
        return this._addCheck({
          kind: "multipleOf",
          value: II,
          message: rI.toString(RI)
        })
      }
      finite(II) {
        return this._addCheck({
          kind: "finite",
          message: rI.toString(II)
        })
      }
      safe(II) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: rI.toString(II)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: rI.toString(II)
        })
      }
      get minValue() {
        let II = null;
        for (const RI of this._def.checks) "min" === RI.kind && (null === II || RI.value > II) && (II = RI.value);
        return II
      }
      get maxValue() {
        let II = null;
        for (const RI of this._def.checks) "max" === RI.kind && (null === II || RI.value < II) && (II = RI.value);
        return II
      }
      get isInt() {
        return !!this._def.checks.find((II => "int" === II.kind || "multipleOf" === II.kind && gI.isInteger(II.value)))
      }
      get isFinite() {
        let II = null,
          RI = null;
        for (const sI of this._def.checks) {
          if ("finite" === sI.kind || "int" === sI.kind || "multipleOf" === sI.kind) return !0;
          "min" === sI.kind ? (null === RI || sI.value > RI) && (RI = sI.value) : "max" === sI.kind && (null === II || sI.value < II) && (II = sI.value)
        }
        return Number.isFinite(RI) && Number.isFinite(II)
      }
    }
    YI.create = II => new YI({
      checks: [],
      typeName: LR.ZodNumber,
      coerce: (null === II || void 0 === II ? void 0 : II.coerce) || !1,
      ...nI(II)
    });
    class UI extends ZI {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(II) {
        this._def.coerce && (II.data = BigInt(II.data));
        if (this._getType(II) !== lI.bigint) {
          const RI = this._getOrReturnCtx(II);
          return EI(RI, {
            code: cI.invalid_type,
            expected: lI.bigint,
            received: RI.parsedType
          }), bI
        }
        let RI;
        const sI = new kI;
        for (const WI of this._def.checks)
          if ("min" === WI.kind) {
            (WI.inclusive ? II.data < WI.value : II.data <= WI.value) && (RI = this._getOrReturnCtx(II, RI), EI(RI, {
              code: cI.too_small,
              type: "bigint",
              minimum: WI.value,
              inclusive: WI.inclusive,
              message: WI.message
            }), sI.YJ())
          } else if ("max" === WI.kind) {
          (WI.inclusive ? II.data > WI.value : II.data >= WI.value) && (RI = this._getOrReturnCtx(II, RI), EI(RI, {
            code: cI.too_big,
            type: "bigint",
            maximum: WI.value,
            inclusive: WI.inclusive,
            message: WI.message
          }), sI.YJ())
        } else "multipleOf" === WI.kind ? II.data % WI.value !== BigInt(0) && (RI = this._getOrReturnCtx(II, RI), EI(RI, {
          code: cI.not_multiple_of,
          multipleOf: WI.value,
          message: WI.message
        }), sI.YJ()) : gI.assertNever(WI);
        return {
          status: sI.value,
          value: II.data
        }
      }
      gte(II, RI) {
        return this.setLimit("min", II, !0, rI.toString(RI))
      }
      gt(II, RI) {
        return this.setLimit("min", II, !1, rI.toString(RI))
      }
      lte(II, RI) {
        return this.setLimit("max", II, !0, rI.toString(RI))
      }
      lt(II, RI) {
        return this.setLimit("max", II, !1, rI.toString(RI))
      }
      setLimit(II, RI, sI, WI) {
        return new UI({
          ...this._def,
          checks: [...this._def.checks, {
            kind: II,
            value: RI,
            inclusive: sI,
            message: rI.toString(WI)
          }]
        })
      }
      _addCheck(II) {
        return new UI({
          ...this._def,
          checks: [...this._def.checks, II]
        })
      }
      positive(II) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: rI.toString(II)
        })
      }
      negative(II) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: rI.toString(II)
        })
      }
      nonpositive(II) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: rI.toString(II)
        })
      }
      nonnegative(II) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: rI.toString(II)
        })
      }
      multipleOf(II, RI) {
        return this._addCheck({
          kind: "multipleOf",
          value: II,
          message: rI.toString(RI)
        })
      }
      get minValue() {
        let II = null;
        for (const RI of this._def.checks) "min" === RI.kind && (null === II || RI.value > II) && (II = RI.value);
        return II
      }
      get maxValue() {
        let II = null;
        for (const RI of this._def.checks) "max" === RI.kind && (null === II || RI.value < II) && (II = RI.value);
        return II
      }
    }
    UI.create = II => {
      var RI;
      return new UI({
        checks: [],
        typeName: LR.ZodBigInt,
        coerce: null !== (RI = null === II || void 0 === II ? void 0 : II.coerce) && void 0 !== RI && RI,
        ...nI(II)
      })
    };
    class GI extends ZI {
      _parse(II) {
        this._def.coerce && (II.data = Boolean(II.data));
        if (this._getType(II) !== lI.boolean) {
          const RI = this._getOrReturnCtx(II);
          return EI(RI, {
            code: cI.invalid_type,
            expected: lI.boolean,
            received: RI.parsedType
          }), bI
        }
        return SI(II.data)
      }
    }
    GI.create = II => new GI({
      typeName: LR.ZodBoolean,
      coerce: (null === II || void 0 === II ? void 0 : II.coerce) || !1,
      ...nI(II)
    });
    class uI extends ZI {
      _parse(II) {
        this._def.coerce && (II.data = new Date(II.data));
        if (this._getType(II) !== lI.date) {
          const RI = this._getOrReturnCtx(II);
          return EI(RI, {
            code: cI.invalid_type,
            expected: lI.date,
            received: RI.parsedType
          }), bI
        }
        if (isNaN(II.data.getTime())) {
          return EI(this._getOrReturnCtx(II), {
            code: cI.invalid_date
          }), bI
        }
        const RI = new kI;
        let sI;
        for (const WI of this._def.checks) "min" === WI.kind ? II.data.getTime() < WI.value && (sI = this._getOrReturnCtx(II, sI), EI(sI, {
          code: cI.too_small,
          message: WI.message,
          inclusive: !0,
          exact: !1,
          minimum: WI.value,
          type: "date"
        }), RI.YJ()) : "max" === WI.kind ? II.data.getTime() > WI.value && (sI = this._getOrReturnCtx(II, sI), EI(sI, {
          code: cI.too_big,
          message: WI.message,
          inclusive: !0,
          exact: !1,
          maximum: WI.value,
          type: "date"
        }), RI.YJ()) : gI.assertNever(WI);
        return {
          status: RI.value,
          value: new Date(II.data.getTime())
        }
      }
      _addCheck(II) {
        return new uI({
          ...this._def,
          checks: [...this._def.checks, II]
        })
      }
      min(II, RI) {
        return this._addCheck({
          kind: "min",
          value: II.getTime(),
          message: rI.toString(RI)
        })
      }
      max(II, RI) {
        return this._addCheck({
          kind: "max",
          value: II.getTime(),
          message: rI.toString(RI)
        })
      }
      get minDate() {
        let II = null;
        for (const RI of this._def.checks) "min" === RI.kind && (null === II || RI.value > II) && (II = RI.value);
        return null != II ? new Date(II) : null
      }
      get maxDate() {
        let II = null;
        for (const RI of this._def.checks) "max" === RI.kind && (null === II || RI.value < II) && (II = RI.value);
        return null != II ? new Date(II) : null
      }
    }
    uI.create = II => new uI({
      checks: [],
      coerce: (null === II || void 0 === II ? void 0 : II.coerce) || !1,
      typeName: LR.ZodDate,
      ...nI(II)
    });
    class NI extends ZI {
      _parse(II) {
        if (this._getType(II) !== lI.symbol) {
          const RI = this._getOrReturnCtx(II);
          return EI(RI, {
            code: cI.invalid_type,
            expected: lI.symbol,
            received: RI.parsedType
          }), bI
        }
        return SI(II.data)
      }
    }
    NI.create = II => new NI({
      typeName: LR.ZodSymbol,
      ...nI(II)
    });
    class aI extends ZI {
      _parse(II) {
        if (this._getType(II) !== lI.undefined) {
          const RI = this._getOrReturnCtx(II);
          return EI(RI, {
            code: cI.invalid_type,
            expected: lI.undefined,
            received: RI.parsedType
          }), bI
        }
        return SI(II.data)
      }
    }
    aI.create = II => new aI({
      typeName: LR.ZodUndefined,
      ...nI(II)
    });
    class oI extends ZI {
      _parse(II) {
        if (this._getType(II) !== lI.null) {
          const RI = this._getOrReturnCtx(II);
          return EI(RI, {
            code: cI.invalid_type,
            expected: lI.null,
            received: RI.parsedType
          }), bI
        }
        return SI(II.data)
      }
    }
    oI.create = II => new oI({
      typeName: LR.ZodNull,
      ...nI(II)
    });
    class PI extends ZI {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(II) {
        return SI(II.data)
      }
    }
    PI.create = II => new PI({
      typeName: LR.ZodAny,
      ...nI(II)
    });
    class yI extends ZI {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(II) {
        return SI(II.data)
      }
    }
    yI.create = II => new yI({
      typeName: LR.ZodUnknown,
      ...nI(II)
    });
    class hI extends ZI {
      _parse(II) {
        const RI = this._getOrReturnCtx(II);
        return EI(RI, {
          code: cI.invalid_type,
          expected: lI.never,
          received: RI.parsedType
        }), bI
      }
    }
    hI.create = II => new hI({
      typeName: LR.ZodNever,
      ...nI(II)
    });
    class IR extends ZI {
      _parse(II) {
        if (this._getType(II) !== lI.undefined) {
          const RI = this._getOrReturnCtx(II);
          return EI(RI, {
            code: cI.invalid_type,
            expected: lI.void,
            received: RI.parsedType
          }), bI
        }
        return SI(II.data)
      }
    }
    IR.create = II => new IR({
      typeName: LR.ZodVoid,
      ...nI(II)
    });
    class RR extends ZI {
      _parse(II) {
        const {
          ctx: RI,
          status: sI
        } = this._processInputParams(II), WI = this._def;
        if (RI.parsedType !== lI.array) return EI(RI, {
          code: cI.invalid_type,
          expected: lI.array,
          received: RI.parsedType
        }), bI;
        if (null !== WI.exactLength) {
          const II = RI.data.length > WI.exactLength.value,
            QI = RI.data.length < WI.exactLength.value;
          (II || QI) && (EI(RI, {
            code: II ? cI.too_big : cI.too_small,
            minimum: QI ? WI.exactLength.value : void 0,
            maximum: II ? WI.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: WI.exactLength.message
          }), sI.YJ())
        }
        if (null !== WI.minLength && RI.data.length < WI.minLength.value && (EI(RI, {
            code: cI.too_small,
            minimum: WI.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: WI.minLength.message
          }), sI.YJ()), null !== WI.maxLength && RI.data.length > WI.maxLength.value && (EI(RI, {
            code: cI.too_big,
            maximum: WI.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: WI.maxLength.message
          }), sI.YJ()), RI.common.async) return Promise.all([...RI.data].map(((II, sI) => WI.type._parseAsync(new dI(RI, II, RI.path, sI))))).then((II => kI.mergeArray(sI, II)));
        const QI = [...RI.data].map(((II, sI) => WI.type._parseSync(new dI(RI, II, RI.path, sI))));
        return kI.mergeArray(sI, QI)
      }
      get element() {
        return this._def.type
      }
      min(II, RI) {
        return new RR({
          ...this._def,
          minLength: {
            value: II,
            message: rI.toString(RI)
          }
        })
      }
      max(II, RI) {
        return new RR({
          ...this._def,
          maxLength: {
            value: II,
            message: rI.toString(RI)
          }
        })
      }
      length(II, RI) {
        return new RR({
          ...this._def,
          exactLength: {
            value: II,
            message: rI.toString(RI)
          }
        })
      }
      nonempty(II) {
        return this.min(1, II)
      }
    }

    function sR(II) {
      if (II instanceof WR) {
        const RI = {};
        for (const sI in II.shape) {
          const WI = II.shape[sI];
          RI[sI] = xR.create(sR(WI))
        }
        return new WR({
          ...II._def,
          shape: () => RI
        })
      }
      return II instanceof RR ? new RR({
        ...II._def,
        type: sR(II.element)
      }) : II instanceof xR ? xR.create(sR(II.unwrap())) : II instanceof SR ? SR.create(sR(II.unwrap())) : II instanceof OR ? OR.create(II.items.map((II => sR(II)))) : II
    }
    RR.create = (II, RI) => new RR({
      type: II,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: LR.ZodArray,
      ...nI(RI)
    });
    class WR extends ZI {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const II = this._def.shape(),
          RI = gI.objectKeys(II);
        return this._cached = {
          shape: II,
          keys: RI
        }
      }
      _parse(II) {
        if (this._getType(II) !== lI.object) {
          const RI = this._getOrReturnCtx(II);
          return EI(RI, {
            code: cI.invalid_type,
            expected: lI.object,
            received: RI.parsedType
          }), bI
        }
        const {
          status: RI,
          ctx: sI
        } = this._processInputParams(II), {
          shape: WI,
          keys: QI
        } = this._getCached(), TI = [];
        if (!(this._def.catchall instanceof hI && "strip" === this._def.unknownKeys))
          for (const gI in sI.data) QI.includes(gI) || TI.push(gI);
        const eI = [];
        for (const gI of QI) {
          const II = WI[gI],
            RI = sI.data[gI];
          eI.push({
            key: {
              status: "valid",
              value: gI
            },
            value: II._parse(new dI(sI, RI, sI.path, gI)),
            alwaysSet: gI in sI.data
          })
        }
        if (this._def.catchall instanceof hI) {
          const II = this._def.unknownKeys;
          if ("passthrough" === II)
            for (const RI of TI) eI.push({
              key: {
                status: "valid",
                value: RI
              },
              value: {
                status: "valid",
                value: sI.data[RI]
              }
            });
          else if ("strict" === II) TI.length > 0 && (EI(sI, {
            code: cI.unrecognized_keys,
            keys: TI
          }), RI.YJ());
          else if ("strip" !== II) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const II = this._def.catchall;
          for (const RI of TI) {
            const WI = sI.data[RI];
            eI.push({
              key: {
                status: "valid",
                value: RI
              },
              value: II._parse(new dI(sI, WI, sI.path, RI)),
              alwaysSet: RI in sI.data
            })
          }
        }
        return sI.common.async ? Promise.resolve().then((async () => {
          const II = [];
          for (const RI of eI) {
            const sI = await RI.key;
            II.push({
              key: sI,
              value: await RI.value,
              alwaysSet: RI.alwaysSet
            })
          }
          return II
        })).then((II => kI.mergeObjectSync(RI, II))) : kI.mergeObjectSync(RI, eI)
      }
      get shape() {
        return this._def.shape()
      }
      strict(II) {
        return rI.errToObj, new WR({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== II ? {
            errorMap: (RI, sI) => {
              var WI, QI, TI, eI;
              const gI = null !== (TI = null === (QI = (WI = this._def).errorMap) || void 0 === QI ? void 0 : QI.call(WI, RI, sI).message) && void 0 !== TI ? TI : sI.defaultError;
              return "unrecognized_keys" === RI.code ? {
                message: null !== (eI = rI.errToObj(II).message) && void 0 !== eI ? eI : gI
              } : {
                message: gI
              }
            }
          } : {}
        })
      }
      strip() {
        return new WR({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new WR({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(II) {
        return new WR({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...II
          })
        })
      }
      merge(II) {
        return new WR({
          unknownKeys: II._def.unknownKeys,
          catchall: II._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...II._def.shape()
          }),
          typeName: LR.ZodObject
        })
      }
      setKey(II, RI) {
        return this.augment({
          [II]: RI
        })
      }
      catchall(II) {
        return new WR({
          ...this._def,
          catchall: II
        })
      }
      qz(II) {
        const RI = {};
        return gI.objectKeys(II).forEach((sI => {
          II[sI] && this.shape[sI] && (RI[sI] = this.shape[sI])
        })), new WR({
          ...this._def,
          shape: () => RI
        })
      }
      omit(II) {
        const RI = {};
        return gI.objectKeys(this.shape).forEach((sI => {
          II[sI] || (RI[sI] = this.shape[sI])
        })), new WR({
          ...this._def,
          shape: () => RI
        })
      }
      deepPartial() {
        return sR(this)
      }
      partial(II) {
        const RI = {};
        return gI.objectKeys(this.shape).forEach((sI => {
          const WI = this.shape[sI];
          II && !II[sI] ? RI[sI] = WI : RI[sI] = WI.optional()
        })), new WR({
          ...this._def,
          shape: () => RI
        })
      }
      required(II) {
        const RI = {};
        return gI.objectKeys(this.shape).forEach((sI => {
          if (II && !II[sI]) RI[sI] = this.shape[sI];
          else {
            let II = this.shape[sI];
            for (; II instanceof xR;) II = II._def.innerType;
            RI[sI] = II
          }
        })), new WR({
          ...this._def,
          shape: () => RI
        })
      }
      keyof() {
        return XR(gI.objectKeys(this.shape))
      }
    }
    WR.create = (II, RI) => new WR({
      shape: () => II,
      unknownKeys: "strip",
      catchall: hI.create(),
      typeName: LR.ZodObject,
      ...nI(RI)
    }), WR.strictCreate = (II, RI) => new WR({
      shape: () => II,
      unknownKeys: "strict",
      catchall: hI.create(),
      typeName: LR.ZodObject,
      ...nI(RI)
    }), WR.lazycreate = (II, RI) => new WR({
      shape: II,
      unknownKeys: "strip",
      catchall: hI.create(),
      typeName: LR.ZodObject,
      ...nI(RI)
    });
    class QR extends ZI {
      _parse(II) {
        const {
          ctx: RI
        } = this._processInputParams(II), sI = this._def.options;
        if (RI.common.async) return Promise.all(sI.map((async II => {
          const sI = {
            ...RI,
            common: {
              ...RI.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await II._parseAsync({
              data: RI.data,
              path: RI.path,
              parent: sI
            }),
            ctx: sI
          }
        }))).then((function(II) {
          for (const RI of II)
            if ("valid" === RI.result.status) return RI.result;
          for (const WI of II)
            if ("YJ" === WI.result.status) return RI.common.issues.push(...WI.ctx.common.issues), WI.result;
          const sI = II.map((II => new zI(II.ctx.common.issues)));
          return EI(RI, {
            code: cI.invalid_union,
            unionErrors: sI
          }), bI
        }));
        {
          let II;
          const WI = [];
          for (const TI of sI) {
            const sI = {
                ...RI,
                common: {
                  ...RI.common,
                  issues: []
                },
                parent: null
              },
              QI = TI._parseSync({
                data: RI.data,
                path: RI.path,
                parent: sI
              });
            if ("valid" === QI.status) return QI;
            "YJ" !== QI.status || II || (II = {
              result: QI,
              ctx: sI
            }), sI.common.issues.length && WI.push(sI.common.issues)
          }
          if (II) return RI.common.issues.push(...II.ctx.common.issues), II.result;
          const QI = WI.map((II => new zI(II)));
          return EI(RI, {
            code: cI.invalid_union,
            unionErrors: QI
          }), bI
        }
      }
      get options() {
        return this._def.options
      }
    }
    QR.create = (II, RI) => new QR({
      options: II,
      typeName: LR.ZodUnion,
      ...nI(RI)
    });
    const TR = II => II instanceof JR ? TR(II.schema) : II instanceof bR ? TR(II.innerType()) : II instanceof qR ? [II.value] : II instanceof wR ? II.options : II instanceof ER ? Object.keys(II.enum) : II instanceof HR ? TR(II._def.innerType) : II instanceof aI ? [void 0] : II instanceof oI ? [null] : null;
    class eR extends ZI {
      _parse(II) {
        const {
          ctx: RI
        } = this._processInputParams(II);
        if (RI.parsedType !== lI.object) return EI(RI, {
          code: cI.invalid_type,
          expected: lI.object,
          received: RI.parsedType
        }), bI;
        const sI = this.discriminator,
          WI = RI.data[sI],
          QI = this.optionsMap.get(WI);
        return QI ? RI.common.async ? QI._parseAsync({
          data: RI.data,
          path: RI.path,
          parent: RI
        }) : QI._parseSync({
          data: RI.data,
          path: RI.path,
          parent: RI
        }) : (EI(RI, {
          code: cI.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [sI]
        }), bI)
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
      static create(II, RI, sI) {
        const WI = new Map;
        for (const QI of RI) {
          const RI = TR(QI.shape[II]);
          if (!RI) throw new Error(`A discriminator value for key \`${II}\` could not be extracted from all schema options`);
          for (const sI of RI) {
            if (WI.has(sI)) throw new Error(`Discriminator property ${String(II)} has duplicate value ${String(sI)}`);
            WI.set(sI, QI)
          }
        }
        return new eR({
          typeName: LR.ZodDiscriminatedUnion,
          discriminator: II,
          options: RI,
          optionsMap: WI,
          ...nI(sI)
        })
      }
    }

    function gR(II, RI) {
      const sI = AI(II),
        WI = AI(RI);
      if (II === RI) return {
        valid: !0,
        data: II
      };
      if (sI === lI.object && WI === lI.object) {
        const sI = gI.objectKeys(RI),
          WI = gI.objectKeys(II).filter((II => -1 !== sI.indexOf(II))),
          QI = {
            ...II,
            ...RI
          };
        for (const TI of WI) {
          const sI = gR(II[TI], RI[TI]);
          if (!sI.valid) return {
            valid: !1
          };
          QI[TI] = sI.data
        }
        return {
          valid: !0,
          data: QI
        }
      }
      if (sI === lI.array && WI === lI.array) {
        if (II.length !== RI.length) return {
          valid: !1
        };
        const sI = [];
        for (let WI = 0; WI < II.length; WI++) {
          const QI = gR(II[WI], RI[WI]);
          if (!QI.valid) return {
            valid: !1
          };
          sI.push(QI.data)
        }
        return {
          valid: !0,
          data: sI
        }
      }
      return sI === lI.date && WI === lI.date && +II === +RI ? {
        valid: !0,
        data: II
      } : {
        valid: !1
      }
    }
    class MR extends ZI {
      _parse(II) {
        const {
          status: RI,
          ctx: sI
        } = this._processInputParams(II), WI = (II, WI) => {
          if (HI(II) || HI(WI)) return bI;
          const QI = gR(II.value, WI.value);
          return QI.valid ? ((pI(II) || pI(WI)) && RI.YJ(), {
            status: RI.value,
            value: QI.data
          }) : (EI(sI, {
            code: cI.invalid_intersection_types
          }), bI)
        };
        return sI.common.async ? Promise.all([this._def.left._parseAsync({
          data: sI.data,
          path: sI.path,
          parent: sI
        }), this._def.right._parseAsync({
          data: sI.data,
          path: sI.path,
          parent: sI
        })]).then((II => {
          let [RI, sI] = II;
          return WI(RI, sI)
        })) : WI(this._def.left._parseSync({
          data: sI.data,
          path: sI.path,
          parent: sI
        }), this._def.right._parseSync({
          data: sI.data,
          path: sI.path,
          parent: sI
        }))
      }
    }
    MR.create = (II, RI, sI) => new MR({
      left: II,
      right: RI,
      typeName: LR.ZodIntersection,
      ...nI(sI)
    });
    class OR extends ZI {
      _parse(II) {
        const {
          status: RI,
          ctx: sI
        } = this._processInputParams(II);
        if (sI.parsedType !== lI.array) return EI(sI, {
          code: cI.invalid_type,
          expected: lI.array,
          received: sI.parsedType
        }), bI;
        if (sI.data.length < this._def.items.length) return EI(sI, {
          code: cI.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), bI;
        !this._def.rest && sI.data.length > this._def.items.length && (EI(sI, {
          code: cI.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), RI.YJ());
        const WI = [...sI.data].map(((II, RI) => {
          const WI = this._def.items[RI] || this._def.rest;
          return WI ? WI._parse(new dI(sI, II, sI.path, RI)) : null
        })).filter((II => !!II));
        return sI.common.async ? Promise.all(WI).then((II => kI.mergeArray(RI, II))) : kI.mergeArray(RI, WI)
      }
      get items() {
        return this._def.items
      }
      rest(II) {
        return new OR({
          ...this._def,
          rest: II
        })
      }
    }
    OR.create = (II, RI) => {
      if (!Array.isArray(II)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new OR({
        items: II,
        typeName: LR.ZodTuple,
        rest: null,
        ...nI(RI)
      })
    };
    class lR extends ZI {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(II) {
        const {
          status: RI,
          ctx: sI
        } = this._processInputParams(II);
        if (sI.parsedType !== lI.object) return EI(sI, {
          code: cI.invalid_type,
          expected: lI.object,
          received: sI.parsedType
        }), bI;
        const WI = [],
          QI = this._def.keyType,
          TI = this._def.valueType;
        for (const eI in sI.data) WI.push({
          key: QI._parse(new dI(sI, eI, sI.path, eI)),
          value: TI._parse(new dI(sI, sI.data[eI], sI.path, eI))
        });
        return sI.common.async ? kI.mergeObjectAsync(RI, WI) : kI.mergeObjectSync(RI, WI)
      }
      get element() {
        return this._def.valueType
      }
      static create(II, RI, sI) {
        return new lR(RI instanceof ZI ? {
          keyType: II,
          valueType: RI,
          typeName: LR.ZodRecord,
          ...nI(sI)
        } : {
          keyType: tI.create(),
          valueType: II,
          typeName: LR.ZodRecord,
          ...nI(RI)
        })
      }
    }
    class AR extends ZI {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(II) {
        const {
          status: RI,
          ctx: sI
        } = this._processInputParams(II);
        if (sI.parsedType !== lI.map) return EI(sI, {
          code: cI.invalid_type,
          expected: lI.map,
          received: sI.parsedType
        }), bI;
        const WI = this._def.keyType,
          QI = this._def.valueType,
          TI = [...sI.data.entries()].map(((II, RI) => {
            let [TI, eI] = II;
            return {
              key: WI._parse(new dI(sI, TI, sI.path, [RI, "key"])),
              value: QI._parse(new dI(sI, eI, sI.path, [RI, "value"]))
            }
          }));
        if (sI.common.async) {
          const II = new Map;
          return Promise.resolve().then((async () => {
            for (const sI of TI) {
              const WI = await sI.key,
                QI = await sI.value;
              if ("aborted" === WI.status || "aborted" === QI.status) return bI;
              "YJ" !== WI.status && "YJ" !== QI.status || RI.YJ(), II.set(WI.value, QI.value)
            }
            return {
              status: RI.value,
              value: II
            }
          }))
        } {
          const II = new Map;
          for (const sI of TI) {
            const WI = sI.key,
              QI = sI.value;
            if ("aborted" === WI.status || "aborted" === QI.status) return bI;
            "YJ" !== WI.status && "YJ" !== QI.status || RI.YJ(), II.set(WI.value, QI.value)
          }
          return {
            status: RI.value,
            value: II
          }
        }
      }
    }
    AR.create = (II, RI, sI) => new AR({
      valueType: RI,
      keyType: II,
      typeName: LR.ZodMap,
      ...nI(sI)
    });
    class cR extends ZI {
      _parse(II) {
        const {
          status: RI,
          ctx: sI
        } = this._processInputParams(II);
        if (sI.parsedType !== lI.set) return EI(sI, {
          code: cI.invalid_type,
          expected: lI.set,
          received: sI.parsedType
        }), bI;
        const WI = this._def;
        null !== WI.minSize && sI.data.size < WI.minSize.value && (EI(sI, {
          code: cI.too_small,
          minimum: WI.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: WI.minSize.message
        }), RI.YJ()), null !== WI.maxSize && sI.data.size > WI.maxSize.value && (EI(sI, {
          code: cI.too_big,
          maximum: WI.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: WI.maxSize.message
        }), RI.YJ());
        const QI = this._def.valueType;

        function TI(II) {
          const sI = new Set;
          for (const WI of II) {
            if ("aborted" === WI.status) return bI;
            "YJ" === WI.status && RI.YJ(), sI.add(WI.value)
          }
          return {
            status: RI.value,
            value: sI
          }
        }
        const eI = [...sI.data.values()].map(((II, RI) => QI._parse(new dI(sI, II, sI.path, RI))));
        return sI.common.async ? Promise.all(eI).then((II => TI(II))) : TI(eI)
      }
      min(II, RI) {
        return new cR({
          ...this._def,
          minSize: {
            value: II,
            message: rI.toString(RI)
          }
        })
      }
      max(II, RI) {
        return new cR({
          ...this._def,
          maxSize: {
            value: II,
            message: rI.toString(RI)
          }
        })
      }
      size(II, RI) {
        return this.min(II, RI).max(II, RI)
      }
      nonempty(II) {
        return this.min(1, II)
      }
    }
    cR.create = (II, RI) => new cR({
      valueType: II,
      minSize: null,
      maxSize: null,
      typeName: LR.ZodSet,
      ...nI(RI)
    });
    class zR extends ZI {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(II) {
        const {
          ctx: RI
        } = this._processInputParams(II);
        if (RI.parsedType !== lI.function) return EI(RI, {
          code: cI.invalid_type,
          expected: lI.function,
          received: RI.parsedType
        }), bI;

        function sI(II, sI) {
          return wI({
            data: II,
            path: RI.path,
            errorMaps: [RI.common.contextualErrorMap, RI.schemaErrorMap, XI(), JI].filter((II => !!II)),
            issueData: {
              code: cI.invalid_arguments,
              argumentsError: sI
            }
          })
        }

        function WI(II, sI) {
          return wI({
            data: II,
            path: RI.path,
            errorMaps: [RI.common.contextualErrorMap, RI.schemaErrorMap, XI(), JI].filter((II => !!II)),
            issueData: {
              code: cI.invalid_return_type,
              returnTypeError: sI
            }
          })
        }
        const QI = {
            errorMap: RI.common.contextualErrorMap
          },
          TI = RI.data;
        if (this._def.returns instanceof kR) {
          const II = this;
          return SI((async function() {
            for (var RI = arguments.length, eI = new Array(RI), gI = 0; gI < RI; gI++) eI[gI] = arguments[gI];
            const MI = new zI([]),
              OI = await II._def.args.parseAsync(eI, QI).catch((II => {
                throw MI.addIssue(sI(eI, II)), MI
              })),
              lI = await Reflect.apply(TI, this, OI);
            return await II._def.returns._def.type.parseAsync(lI, QI).catch((II => {
              throw MI.addIssue(WI(lI, II)), MI
            }))
          }))
        } {
          const II = this;
          return SI((function() {
            for (var RI = arguments.length, eI = new Array(RI), gI = 0; gI < RI; gI++) eI[gI] = arguments[gI];
            const MI = II._def.args.safeParse(eI, QI);
            if (!MI.success) throw new zI([sI(eI, MI.error)]);
            const OI = Reflect.apply(TI, this, MI.data),
              lI = II._def.returns.safeParse(OI, QI);
            if (!lI.success) throw new zI([WI(OI, lI.error)]);
            return lI.data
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
        for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
        return new zR({
          ...this._def,
          args: OR.create(RI).rest(yI.create())
        })
      }
      returns(II) {
        return new zR({
          ...this._def,
          returns: II
        })
      }
      implement(II) {
        return this.parse(II)
      }
      strictImplement(II) {
        return this.parse(II)
      }
      static create(II, RI, sI) {
        return new zR({
          args: II || OR.create([]).rest(yI.create()),
          returns: RI || yI.create(),
          typeName: LR.ZodFunction,
          ...nI(sI)
        })
      }
    }
    class JR extends ZI {
      get schema() {
        return this._def.getter()
      }
      _parse(II) {
        const {
          ctx: RI
        } = this._processInputParams(II);
        return this._def.getter()._parse({
          data: RI.data,
          path: RI.path,
          parent: RI
        })
      }
    }
    JR.create = (II, RI) => new JR({
      getter: II,
      typeName: LR.ZodLazy,
      ...nI(RI)
    });
    class qR extends ZI {
      _parse(II) {
        if (II.data !== this._def.value) {
          const RI = this._getOrReturnCtx(II);
          return EI(RI, {
            received: RI.data,
            code: cI.invalid_literal,
            expected: this._def.value
          }), bI
        }
        return {
          status: "valid",
          value: II.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function XR(II, RI) {
      return new wR({
        values: II,
        typeName: LR.ZodEnum,
        ...nI(RI)
      })
    }
    qR.create = (II, RI) => new qR({
      value: II,
      typeName: LR.ZodLiteral,
      ...nI(RI)
    });
    class wR extends ZI {
      _parse(II) {
        if ("string" !== typeof II.data) {
          const RI = this._getOrReturnCtx(II),
            sI = this._def.values;
          return EI(RI, {
            expected: gI.joinValues(sI),
            received: RI.parsedType,
            code: cI.invalid_type
          }), bI
        }
        if (-1 === this._def.values.indexOf(II.data)) {
          const RI = this._getOrReturnCtx(II),
            sI = this._def.values;
          return EI(RI, {
            received: RI.data,
            code: cI.invalid_enum_value,
            options: sI
          }), bI
        }
        return SI(II.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const II = {};
        for (const RI of this._def.values) II[RI] = RI;
        return II
      }
      get Values() {
        const II = {};
        for (const RI of this._def.values) II[RI] = RI;
        return II
      }
      get Enum() {
        const II = {};
        for (const RI of this._def.values) II[RI] = RI;
        return II
      }
      extract(II) {
        return wR.create(II)
      }
      exclude(II) {
        return wR.create(this.options.filter((RI => !II.includes(RI))))
      }
    }
    wR.create = XR;
    class ER extends ZI {
      _parse(II) {
        const RI = gI.getValidEnumValues(this._def.values),
          sI = this._getOrReturnCtx(II);
        if (sI.parsedType !== lI.string && sI.parsedType !== lI.number) {
          const II = gI.objectValues(RI);
          return EI(sI, {
            expected: gI.joinValues(II),
            received: sI.parsedType,
            code: cI.invalid_type
          }), bI
        }
        if (-1 === RI.indexOf(II.data)) {
          const II = gI.objectValues(RI);
          return EI(sI, {
            received: sI.data,
            code: cI.invalid_enum_value,
            options: II
          }), bI
        }
        return SI(II.data)
      }
      get enum() {
        return this._def.values
      }
    }
    ER.create = (II, RI) => new ER({
      values: II,
      typeName: LR.ZodNativeEnum,
      ...nI(RI)
    });
    class kR extends ZI {
      unwrap() {
        return this._def.type
      }
      _parse(II) {
        const {
          ctx: RI
        } = this._processInputParams(II);
        if (RI.parsedType !== lI.promise && !1 === RI.common.async) return EI(RI, {
          code: cI.invalid_type,
          expected: lI.promise,
          received: RI.parsedType
        }), bI;
        const sI = RI.parsedType === lI.promise ? RI.data : Promise.resolve(RI.data);
        return SI(sI.then((II => this._def.type.parseAsync(II, {
          path: RI.path,
          errorMap: RI.common.contextualErrorMap
        }))))
      }
    }
    kR.create = (II, RI) => new kR({
      type: II,
      typeName: LR.ZodPromise,
      ...nI(RI)
    });
    class bR extends ZI {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === LR.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(II) {
        const {
          status: RI,
          ctx: sI
        } = this._processInputParams(II), WI = this._def.effect || null, QI = {
          addIssue: II => {
            EI(sI, II), II.fatal ? RI.abort() : RI.YJ()
          },
          get path() {
            return sI.path
          }
        };
        if (QI.addIssue = QI.addIssue.bind(QI), "preprocess" === WI.type) {
          const II = WI.transform(sI.data, QI);
          return sI.common.issues.length ? {
            status: "YJ",
            value: sI.data
          } : sI.common.async ? Promise.resolve(II).then((II => this._def.schema._parseAsync({
            data: II,
            path: sI.path,
            parent: sI
          }))) : this._def.schema._parseSync({
            data: II,
            path: sI.path,
            parent: sI
          })
        }
        if ("refinement" === WI.type) {
          const II = II => {
            const RI = WI.refinement(II, QI);
            if (sI.common.async) return Promise.resolve(RI);
            if (RI instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return II
          };
          if (!1 === sI.common.async) {
            const WI = this._def.schema._parseSync({
              data: sI.data,
              path: sI.path,
              parent: sI
            });
            return "aborted" === WI.status ? bI : ("YJ" === WI.status && RI.YJ(), II(WI.value), {
              status: RI.value,
              value: WI.value
            })
          }
          return this._def.schema._parseAsync({
            data: sI.data,
            path: sI.path,
            parent: sI
          }).then((sI => "aborted" === sI.status ? bI : ("YJ" === sI.status && RI.YJ(), II(sI.value).then((() => ({
            status: RI.value,
            value: sI.value
          }))))))
        }
        if ("transform" === WI.type) {
          if (!1 === sI.common.async) {
            const II = this._def.schema._parseSync({
              data: sI.data,
              path: sI.path,
              parent: sI
            });
            if (!vI(II)) return II;
            const TI = WI.transform(II.value, QI);
            if (TI instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: RI.value,
              value: TI
            }
          }
          return this._def.schema._parseAsync({
            data: sI.data,
            path: sI.path,
            parent: sI
          }).then((II => vI(II) ? Promise.resolve(WI.transform(II.value, QI)).then((II => ({
            status: RI.value,
            value: II
          }))) : II))
        }
        gI.assertNever(WI)
      }
    }
    bR.create = (II, RI, sI) => new bR({
      schema: II,
      typeName: LR.ZodEffects,
      effect: RI,
      ...nI(sI)
    }), bR.createWithPreprocess = (II, RI, sI) => new bR({
      schema: RI,
      effect: {
        type: "preprocess",
        transform: II
      },
      typeName: LR.ZodEffects,
      ...nI(sI)
    });
    class xR extends ZI {
      _parse(II) {
        return this._getType(II) === lI.undefined ? SI(void 0) : this._def.innerType._parse(II)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    xR.create = (II, RI) => new xR({
      innerType: II,
      typeName: LR.ZodOptional,
      ...nI(RI)
    });
    class SR extends ZI {
      _parse(II) {
        return this._getType(II) === lI.null ? SI(null) : this._def.innerType._parse(II)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    SR.create = (II, RI) => new SR({
      innerType: II,
      typeName: LR.ZodNullable,
      ...nI(RI)
    });
    class HR extends ZI {
      _parse(II) {
        const {
          ctx: RI
        } = this._processInputParams(II);
        let sI = RI.data;
        return RI.parsedType === lI.undefined && (sI = this._def.defaultValue()), this._def.innerType._parse({
          data: sI,
          path: RI.path,
          parent: RI
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    HR.create = (II, RI) => new HR({
      innerType: II,
      typeName: LR.ZodDefault,
      defaultValue: "function" === typeof RI.default ? RI.default : () => RI.default,
      ...nI(RI)
    });
    class pR extends ZI {
      _parse(II) {
        const {
          ctx: RI
        } = this._processInputParams(II), sI = {
          ...RI,
          common: {
            ...RI.common,
            issues: []
          }
        }, WI = this._def.innerType._parse({
          data: sI.data,
          path: sI.path,
          parent: {
            ...sI
          }
        });
        return KI(WI) ? WI.then((II => ({
          status: "valid",
          value: "valid" === II.status ? II.value : this._def.catchValue({
            get error() {
              return new zI(sI.common.issues)
            },
            input: sI.data
          })
        }))) : {
          status: "valid",
          value: "valid" === WI.status ? WI.value : this._def.catchValue({
            get error() {
              return new zI(sI.common.issues)
            },
            input: sI.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    pR.create = (II, RI) => new pR({
      innerType: II,
      typeName: LR.ZodCatch,
      catchValue: "function" === typeof RI.catch ? RI.catch : () => RI.catch,
      ...nI(RI)
    });
    class vR extends ZI {
      _parse(II) {
        if (this._getType(II) !== lI.nan) {
          const RI = this._getOrReturnCtx(II);
          return EI(RI, {
            code: cI.invalid_type,
            expected: lI.nan,
            received: RI.parsedType
          }), bI
        }
        return {
          status: "valid",
          value: II.data
        }
      }
    }
    vR.create = II => new vR({
      typeName: LR.ZodNaN,
      ...nI(II)
    });
    const KR = Symbol("zod_brand");
    class rR extends ZI {
      _parse(II) {
        const {
          ctx: RI
        } = this._processInputParams(II), sI = RI.data;
        return this._def.type._parse({
          data: sI,
          path: RI.path,
          parent: RI
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class dR extends ZI {
      _parse(II) {
        const {
          status: RI,
          ctx: sI
        } = this._processInputParams(II);
        if (sI.common.async) {
          return (async () => {
            const II = await this._def.in._parseAsync({
              data: sI.data,
              path: sI.path,
              parent: sI
            });
            return "aborted" === II.status ? bI : "YJ" === II.status ? (RI.YJ(), xI(II.value)) : this._def.out._parseAsync({
              data: II.value,
              path: sI.path,
              parent: sI
            })
          })()
        } {
          const II = this._def.in._parseSync({
            data: sI.data,
            path: sI.path,
            parent: sI
          });
          return "aborted" === II.status ? bI : "YJ" === II.status ? (RI.YJ(), {
            status: "YJ",
            value: II.value
          }) : this._def.out._parseSync({
            data: II.value,
            path: sI.path,
            parent: sI
          })
        }
      }
      static create(II, RI) {
        return new dR({
          in: II,
          out: RI,
          typeName: LR.ZodPipeline
        })
      }
    }
    class jR extends ZI {
      _parse(II) {
        const RI = this._def.innerType._parse(II);
        return vI(RI) && (RI.value = Object.freeze(RI.value)), RI
      }
    }
    jR.create = (II, RI) => new jR({
      innerType: II,
      typeName: LR.ZodReadonly,
      ...nI(RI)
    });
    const nR = function(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          sI = arguments.length > 2 ? arguments[2] : void 0;
        return II ? PI.create().superRefine(((WI, QI) => {
          var TI, eI;
          if (!II(WI)) {
            const II = "function" === typeof RI ? RI(WI) : "string" === typeof RI ? {
                message: RI
              } : RI,
              gI = null === (eI = null !== (TI = II.fatal) && void 0 !== TI ? TI : sI) || void 0 === eI || eI,
              MI = "string" === typeof II ? {
                message: II
              } : II;
            QI.addIssue({
              code: "custom",
              ...MI,
              fatal: gI
            })
          }
        })) : PI.create()
      },
      ZR = {
        object: WR.lazycreate
      };
    var LR;
    ! function(II) {
      II.ZodString = "ZodString", II.ZodNumber = "ZodNumber", II.ZodNaN = "ZodNaN", II.ZodBigInt = "ZodBigInt", II.ZodBoolean = "ZodBoolean", II.ZodDate = "ZodDate", II.ZodSymbol = "ZodSymbol", II.ZodUndefined = "ZodUndefined", II.ZodNull = "ZodNull", II.ZodAny = "ZodAny", II.ZodUnknown = "ZodUnknown", II.ZodNever = "ZodNever", II.ZodVoid = "ZodVoid", II.ZodArray = "ZodArray", II.ZodObject = "ZodObject", II.ZodUnion = "ZodUnion", II.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", II.ZodIntersection = "ZodIntersection", II.ZodTuple = "ZodTuple", II.ZodRecord = "ZodRecord", II.ZodMap = "ZodMap", II.ZodSet = "ZodSet", II.ZodFunction = "ZodFunction", II.ZodLazy = "ZodLazy", II.ZodLiteral = "ZodLiteral", II.ZodEnum = "ZodEnum", II.ZodEffects = "ZodEffects", II.ZodNativeEnum = "ZodNativeEnum", II.ZodOptional = "ZodOptional", II.ZodNullable = "ZodNullable", II.ZodDefault = "ZodDefault", II.ZodCatch = "ZodCatch", II.ZodPromise = "ZodPromise", II.ZodBranded = "ZodBranded", II.ZodPipeline = "ZodPipeline", II.ZodReadonly = "ZodReadonly"
    }(LR || (LR = {}));
    const CR = tI.create,
      FR = YI.create,
      iR = vR.create,
      mR = UI.create,
      VR = GI.create,
      DR = uI.create,
      BR = NI.create,
      tR = aI.create,
      fR = oI.create,
      YR = PI.create,
      UR = yI.create,
      GR = hI.create,
      uR = IR.create,
      NR = RR.create,
      aR = WR.create,
      oR = WR.strictCreate,
      PR = QR.create,
      yR = eR.create,
      hR = MR.create,
      Is = OR.create,
      Rs = lR.create,
      ss = AR.create,
      Ws = cR.create,
      Qs = zR.create,
      Ts = JR.create,
      es = qR.create,
      gs = wR.create,
      Ms = ER.create,
      Os = kR.create,
      ls = bR.create,
      As = xR.create,
      cs = SR.create,
      zs = bR.createWithPreprocess,
      qs = dR.create,
      Xs = {
        string: II => tI.create({
          ...II,
          coerce: !0
        }),
        number: II => YI.create({
          ...II,
          coerce: !0
        }),
        boolean: II => GI.create({
          ...II,
          coerce: !0
        }),
        bigint: II => UI.create({
          ...II,
          coerce: !0
        }),
        date: II => uI.create({
          ...II,
          coerce: !0
        })
      },
      ws = bI;
    var Es = Object.freeze({
        __proto__: null,
        defaultErrorMap: JI,
        setErrorMap: function(II) {
          qI = II
        },
        getErrorMap: XI,
        makeIssue: wI,
        EMPTY_PATH: [],
        addIssueToContext: EI,
        ParseStatus: kI,
        INVALID: bI,
        DIRTY: xI,
        OK: SI,
        isAborted: HI,
        isDirty: pI,
        isValid: vI,
        isAsync: KI,
        get util() {
          return gI
        },
        get objectUtil() {
          return MI
        },
        ZodParsedType: lI,
        getParsedType: AI,
        ZodType: ZI,
        ZodString: tI,
        ZodNumber: YI,
        ZodBigInt: UI,
        ZodBoolean: GI,
        ZodDate: uI,
        ZodSymbol: NI,
        ZodUndefined: aI,
        ZodNull: oI,
        ZodAny: PI,
        ZodUnknown: yI,
        ZodNever: hI,
        ZodVoid: IR,
        ZodArray: RR,
        ZodObject: WR,
        ZodUnion: QR,
        ZodDiscriminatedUnion: eR,
        ZodIntersection: MR,
        ZodTuple: OR,
        ZodRecord: lR,
        ZodMap: AR,
        ZodSet: cR,
        ZodFunction: zR,
        ZodLazy: JR,
        ZodLiteral: qR,
        ZodEnum: wR,
        ZodNativeEnum: ER,
        ZodPromise: kR,
        ZodEffects: bR,
        ZodTransformer: bR,
        ZodOptional: xR,
        ZodNullable: SR,
        ZodDefault: HR,
        ZodCatch: pR,
        ZodNaN: vR,
        BRAND: KR,
        ZodBranded: rR,
        ZodPipeline: dR,
        ZodReadonly: jR,
        custom: nR,
        Schema: ZI,
        ZodSchema: ZI,
        late: ZR,
        get ZodFirstPartyTypeKind() {
          return LR
        },
        coerce: Xs,
        any: YR,
        array: NR,
        bigint: mR,
        boolean: VR,
        date: DR,
        discriminatedUnion: yR,
        effect: ls,
        enum: gs,
        function: Qs,
        instanceof: function(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${II.name}`
          };
          return nR((RI => RI instanceof II), RI)
        },
        intersection: hR,
        lazy: Ts,
        literal: es,
        map: ss,
        nan: iR,
        nativeEnum: Ms,
        never: GR,
        null: fR,
        nullable: cs,
        number: FR,
        object: aR,
        oboolean: () => VR().optional(),
        onumber: () => FR().optional(),
        optional: As,
        ostring: () => CR().optional(),
        pipeline: qs,
        preprocess: zs,
        promise: Os,
        record: Rs,
        set: Ws,
        strictObject: oR,
        string: CR,
        symbol: BR,
        transformer: ls,
        tuple: Is,
        undefined: tR,
        union: PR,
        unknown: UR,
        void: uR,
        NEVER: ws,
        ZodIssueCode: cI,
        quotelessJson: II => JSON.stringify(II, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: zI
      }),
      ks = {
        exports: {}
      };
    ! function(II) {
      var RI = function(II) {
        var sI = 1e7,
          WI = 9007199254740992,
          QI = cI(WI),
          TI = "0123456789abcdefghijklmnopqrstuvwxyz",
          eI = "function" === typeof BigInt;

        function gI(II, RI, sI, WI) {
          return "undefined" === typeof II ? gI[0] : "undefined" !== typeof RI && (10 !== +RI || sI) ? GI(II, RI, sI, WI) : PI(II)
        }

        function MI(II, RI) {
          this.value = II, this.sign = RI, this.isSmall = !1
        }

        function OI(II) {
          this.value = II, this.sign = II < 0, this.isSmall = !0
        }

        function lI(II) {
          this.value = II
        }

        function AI(II) {
          return -WI < II && II < WI
        }

        function cI(II) {
          return II < 1e7 ? [II] : II < 1e14 ? [II % 1e7, Math.floor(II / 1e7)] : [II % 1e7, Math.floor(II / 1e7) % 1e7, Math.floor(II / 1e14)]
        }

        function zI(II) {
          JI(II);
          var RI = II.length;
          if (RI < 4 && nI(II, QI) < 0) switch (RI) {
            case 0:
              return 0;
            case 1:
              return II[0];
            case 2:
              return II[0] + II[1] * sI;
            default:
              return II[0] + (II[1] + II[2] * sI) * sI
          }
          return II
        }

        function JI(II) {
          for (var RI = II.length; 0 === II[--RI];);
          II.length = RI + 1
        }

        function qI(II) {
          for (var RI = new Array(II), sI = -1; ++sI < II;) RI[sI] = 0;
          return RI
        }

        function XI(II) {
          return II > 0 ? Math.floor(II) : Math.ceil(II)
        }

        function wI(II, RI) {
          var WI, QI, TI = II.length,
            eI = RI.length,
            gI = new Array(TI),
            MI = 0,
            OI = sI;
          for (QI = 0; QI < eI; QI++) MI = (WI = II[QI] + RI[QI] + MI) >= OI ? 1 : 0, gI[QI] = WI - MI * OI;
          for (; QI < TI;) MI = (WI = II[QI] + MI) === OI ? 1 : 0, gI[QI++] = WI - MI * OI;
          return MI > 0 && gI.push(MI), gI
        }

        function EI(II, RI) {
          return II.length >= RI.length ? wI(II, RI) : wI(RI, II)
        }

        function kI(II, RI) {
          var WI, QI, TI = II.length,
            eI = new Array(TI),
            gI = sI;
          for (QI = 0; QI < TI; QI++) WI = II[QI] - gI + RI, RI = Math.floor(WI / gI), eI[QI] = WI - RI * gI, RI += 1;
          for (; RI > 0;) eI[QI++] = RI % gI, RI = Math.floor(RI / gI);
          return eI
        }

        function bI(II, RI) {
          var WI, QI, TI = II.length,
            eI = RI.length,
            gI = new Array(TI),
            MI = 0,
            OI = sI;
          for (WI = 0; WI < eI; WI++)(QI = II[WI] - MI - RI[WI]) < 0 ? (QI += OI, MI = 1) : MI = 0, gI[WI] = QI;
          for (WI = eI; WI < TI; WI++) {
            if (!((QI = II[WI] - MI) < 0)) {
              gI[WI++] = QI;
              break
            }
            QI += OI, gI[WI] = QI
          }
          for (; WI < TI; WI++) gI[WI] = II[WI];
          return JI(gI), gI
        }

        function xI(II, RI, WI) {
          var QI, TI, eI = II.length,
            gI = new Array(eI),
            lI = -RI,
            AI = sI;
          for (QI = 0; QI < eI; QI++) TI = II[QI] + lI, lI = Math.floor(TI / AI), TI %= AI, gI[QI] = TI < 0 ? TI + AI : TI;
          return "number" === typeof(gI = zI(gI)) ? (WI && (gI = -gI), new OI(gI)) : new MI(gI, WI)
        }

        function SI(II, RI) {
          var WI, QI, TI, eI, gI = II.length,
            MI = RI.length,
            OI = qI(gI + MI),
            lI = sI;
          for (TI = 0; TI < gI; ++TI) {
            eI = II[TI];
            for (var AI = 0; AI < MI; ++AI) WI = eI * RI[AI] + OI[TI + AI], QI = Math.floor(WI / lI), OI[TI + AI] = WI - QI * lI, OI[TI + AI + 1] += QI
          }
          return JI(OI), OI
        }

        function HI(II, RI) {
          var WI, QI, TI = II.length,
            eI = new Array(TI),
            gI = sI,
            MI = 0;
          for (QI = 0; QI < TI; QI++) WI = II[QI] * RI + MI, MI = Math.floor(WI / gI), eI[QI] = WI - MI * gI;
          for (; MI > 0;) eI[QI++] = MI % gI, MI = Math.floor(MI / gI);
          return eI
        }

        function pI(II, RI) {
          for (var sI = []; RI-- > 0;) sI.push(0);
          return sI.concat(II)
        }

        function vI(II, RI) {
          var sI = Math.max(II.length, RI.length);
          if (sI <= 30) return SI(II, RI);
          sI = Math.ceil(sI / 2);
          var WI = II.slice(sI),
            QI = II.slice(0, sI),
            TI = RI.slice(sI),
            eI = RI.slice(0, sI),
            gI = vI(QI, eI),
            MI = vI(WI, TI),
            OI = vI(EI(QI, WI), EI(eI, TI)),
            lI = EI(EI(gI, pI(bI(bI(OI, gI), MI), sI)), pI(MI, 2 * sI));
          return JI(lI), lI
        }

        function KI(II, RI, WI) {
          return new MI(II < sI ? HI(RI, II) : SI(RI, cI(II)), WI)
        }

        function rI(II) {
          var RI, WI, QI, TI, eI = II.length,
            gI = qI(eI + eI),
            MI = sI;
          for (QI = 0; QI < eI; QI++) {
            WI = 0 - (TI = II[QI]) * TI;
            for (var OI = QI; OI < eI; OI++) RI = TI * II[OI] * 2 + gI[QI + OI] + WI, WI = Math.floor(RI / MI), gI[QI + OI] = RI - WI * MI;
            gI[QI + eI] = WI
          }
          return JI(gI), gI
        }

        function dI(II, RI) {
          var WI, QI, TI, eI, gI = II.length,
            MI = qI(gI),
            OI = sI;
          for (TI = 0, WI = gI - 1; WI >= 0; --WI) TI = (eI = TI * OI + II[WI]) - (QI = XI(eI / RI)) * RI, MI[WI] = 0 | QI;
          return [MI, 0 | TI]
        }

        function jI(II, RI) {
          var WI, QI = PI(RI);
          if (eI) return [new lI(II.value / QI.value), new lI(II.value % QI.value)];
          var TI, AI = II.value,
            wI = QI.value;
          if (0 === wI) throw new Error("Cannot divide by zero");
          if (II.isSmall) return QI.isSmall ? [new OI(XI(AI / wI)), new OI(AI % wI)] : [gI[0], II];
          if (QI.isSmall) {
            if (1 === wI) return [II, gI[0]];
            if (-1 == wI) return [II.gq(), gI[0]];
            var EI = Math.abs(wI);
            if (EI < sI) {
              TI = zI((WI = dI(AI, EI))[0]);
              var kI = WI[1];
              return II.sign && (kI = -kI), "number" === typeof TI ? (II.sign !== QI.sign && (TI = -TI), [new OI(TI), new OI(kI)]) : [new MI(TI, II.sign !== QI.sign), new OI(kI)]
            }
            wI = cI(EI)
          }
          var xI = nI(AI, wI);
          if (-1 === xI) return [gI[0], II];
          if (0 === xI) return [gI[II.sign === QI.sign ? 1 : -1], gI[0]];
          WI = AI.length + wI.length <= 200 ? function(II, RI) {
            var WI, QI, TI, eI, gI, MI, OI, lI = II.length,
              AI = RI.length,
              cI = sI,
              JI = qI(RI.length),
              XI = RI[AI - 1],
              wI = Math.ceil(cI / (2 * XI)),
              EI = HI(II, wI),
              kI = HI(RI, wI);
            for (EI.length <= lI && EI.push(0), kI.push(0), XI = kI[AI - 1], QI = lI - AI; QI >= 0; QI--) {
              for (WI = cI - 1, EI[QI + AI] !== XI && (WI = Math.floor((EI[QI + AI] * cI + EI[QI + AI - 1]) / XI)), TI = 0, eI = 0, MI = kI.length, gI = 0; gI < MI; gI++) TI += WI * kI[gI], OI = Math.floor(TI / cI), eI += EI[QI + gI] - (TI - OI * cI), TI = OI, eI < 0 ? (EI[QI + gI] = eI + cI, eI = -1) : (EI[QI + gI] = eI, eI = 0);
              for (; 0 !== eI;) {
                for (WI -= 1, TI = 0, gI = 0; gI < MI; gI++)(TI += EI[QI + gI] - cI + kI[gI]) < 0 ? (EI[QI + gI] = TI + cI, TI = 0) : (EI[QI + gI] = TI, TI = 1);
                eI += TI
              }
              JI[QI] = WI
            }
            return EI = dI(EI, wI)[0], [zI(JI), zI(EI)]
          }(AI, wI) : function(II, RI) {
            for (var WI, QI, TI, eI, gI, MI = II.length, OI = RI.length, lI = [], AI = [], cI = sI; MI;)
              if (AI.unshift(II[--MI]), JI(AI), nI(AI, RI) < 0) lI.push(0);
              else {
                TI = AI[(QI = AI.length) - 1] * cI + AI[QI - 2], eI = RI[OI - 1] * cI + RI[OI - 2], QI > OI && (TI = (TI + 1) * cI), WI = Math.ceil(TI / eI);
                do {
                  if (nI(gI = HI(RI, WI), AI) <= 0) break;
                  WI--
                } while (WI);
                lI.push(WI), AI = bI(AI, gI)
              } return lI.reverse(), [zI(lI), zI(AI)]
          }(AI, wI), TI = WI[0];
          var SI = II.sign !== QI.sign,
            pI = WI[1],
            vI = II.sign;
          return "number" === typeof TI ? (SI && (TI = -TI), TI = new OI(TI)) : TI = new MI(TI, SI), "number" === typeof pI ? (vI && (pI = -pI), pI = new OI(pI)) : pI = new MI(pI, vI), [TI, pI]
        }

        function nI(II, RI) {
          if (II.length !== RI.length) return II.length > RI.length ? 1 : -1;
          for (var sI = II.length - 1; sI >= 0; sI--)
            if (II[sI] !== RI[sI]) return II[sI] > RI[sI] ? 1 : -1;
          return 0
        }

        function ZI(II) {
          var RI = II.abs();
          return !RI.isUnit() && (!!(RI.equals(2) || RI.equals(3) || RI.equals(5)) || !(RI.isEven() || RI.isDivisibleBy(3) || RI.isDivisibleBy(5)) && (!!RI.lesser(49) || void 0))
        }

        function LI(II, sI) {
          for (var WI, QI, TI, eI = II.prev(), gI = eI, MI = 0; gI.isEven();) gI = gI.divide(2), MI++;
          II: for (QI = 0; QI < sI.length; QI++)
            if (!II.lesser(sI[QI]) && !(TI = RI(sI[QI]).modPow(gI, II)).isUnit() && !TI.equals(eI)) {
              for (WI = MI - 1; 0 != WI; WI--) {
                if ((TI = TI.square().mod(II)).isUnit()) return !1;
                if (TI.equals(eI)) continue II
              }
              return !1
            }
          return !0
        }
        MI.prototype = Object.create(gI.prototype), OI.prototype = Object.create(gI.prototype), lI.prototype = Object.create(gI.prototype), MI.prototype.add = function(II) {
          var RI = PI(II);
          if (this.sign !== RI.sign) return this.subtract(RI.gq());
          var sI = this.value,
            WI = RI.value;
          return RI.isSmall ? new MI(kI(sI, Math.abs(WI)), this.sign) : new MI(EI(sI, WI), this.sign)
        }, MI.prototype.plus = MI.prototype.add, OI.prototype.add = function(II) {
          var RI = PI(II),
            sI = this.value;
          if (sI < 0 !== RI.sign) return this.subtract(RI.gq());
          var WI = RI.value;
          if (RI.isSmall) {
            if (AI(sI + WI)) return new OI(sI + WI);
            WI = cI(Math.abs(WI))
          }
          return new MI(kI(WI, Math.abs(sI)), sI < 0)
        }, OI.prototype.plus = OI.prototype.add, lI.prototype.add = function(II) {
          return new lI(this.value + PI(II).value)
        }, lI.prototype.plus = lI.prototype.add, MI.prototype.subtract = function(II) {
          var RI = PI(II);
          if (this.sign !== RI.sign) return this.add(RI.gq());
          var sI = this.value,
            WI = RI.value;
          return RI.isSmall ? xI(sI, Math.abs(WI), this.sign) : function(II, RI, sI) {
            var WI;
            return nI(II, RI) >= 0 ? WI = bI(II, RI) : (WI = bI(RI, II), sI = !sI), "number" === typeof(WI = zI(WI)) ? (sI && (WI = -WI), new OI(WI)) : new MI(WI, sI)
          }(sI, WI, this.sign)
        }, MI.prototype.minus = MI.prototype.subtract, OI.prototype.subtract = function(II) {
          var RI = PI(II),
            sI = this.value;
          if (sI < 0 !== RI.sign) return this.add(RI.gq());
          var WI = RI.value;
          return RI.isSmall ? new OI(sI - WI) : xI(WI, Math.abs(sI), sI >= 0)
        }, OI.prototype.minus = OI.prototype.subtract, lI.prototype.subtract = function(II) {
          return new lI(this.value - PI(II).value)
        }, lI.prototype.minus = lI.prototype.subtract, MI.prototype.gq = function() {
          return new MI(this.value, !this.sign)
        }, OI.prototype.gq = function() {
          var II = this.sign,
            RI = new OI(-this.value);
          return RI.sign = !II, RI
        }, lI.prototype.gq = function() {
          return new lI(-this.value)
        }, MI.prototype.abs = function() {
          return new MI(this.value, !1)
        }, OI.prototype.abs = function() {
          return new OI(Math.abs(this.value))
        }, lI.prototype.abs = function() {
          return new lI(this.value >= 0 ? this.value : -this.value)
        }, MI.prototype.multiply = function(II) {
          var RI, WI, QI, TI = PI(II),
            eI = this.value,
            OI = TI.value,
            lI = this.sign !== TI.sign;
          if (TI.isSmall) {
            if (0 === OI) return gI[0];
            if (1 === OI) return this;
            if (-1 === OI) return this.gq();
            if ((RI = Math.abs(OI)) < sI) return new MI(HI(eI, RI), lI);
            OI = cI(RI)
          }
          return WI = eI.length, QI = OI.length, new MI(-.012 * WI - .012 * QI + 15e-6 * WI * QI > 0 ? vI(eI, OI) : SI(eI, OI), lI)
        }, MI.prototype.times = MI.prototype.multiply, OI.prototype._multiplyBySmall = function(II) {
          return AI(II.value * this.value) ? new OI(II.value * this.value) : KI(Math.abs(II.value), cI(Math.abs(this.value)), this.sign !== II.sign)
        }, MI.prototype._multiplyBySmall = function(II) {
          return 0 === II.value ? gI[0] : 1 === II.value ? this : -1 === II.value ? this.gq() : KI(Math.abs(II.value), this.value, this.sign !== II.sign)
        }, OI.prototype.multiply = function(II) {
          return PI(II)._multiplyBySmall(this)
        }, OI.prototype.times = OI.prototype.multiply, lI.prototype.multiply = function(II) {
          return new lI(this.value * PI(II).value)
        }, lI.prototype.times = lI.prototype.multiply, MI.prototype.square = function() {
          return new MI(rI(this.value), !1)
        }, OI.prototype.square = function() {
          var II = this.value * this.value;
          return AI(II) ? new OI(II) : new MI(rI(cI(Math.abs(this.value))), !1)
        }, lI.prototype.square = function(II) {
          return new lI(this.value * this.value)
        }, MI.prototype.divmod = function(II) {
          var RI = jI(this, II);
          return {
            quotient: RI[0],
            remainder: RI[1]
          }
        }, lI.prototype.divmod = OI.prototype.divmod = MI.prototype.divmod, MI.prototype.divide = function(II) {
          return jI(this, II)[0]
        }, lI.prototype.over = lI.prototype.divide = function(II) {
          return new lI(this.value / PI(II).value)
        }, OI.prototype.over = OI.prototype.divide = MI.prototype.over = MI.prototype.divide, MI.prototype.mod = function(II) {
          return jI(this, II)[1]
        }, lI.prototype.mod = lI.prototype.remainder = function(II) {
          return new lI(this.value % PI(II).value)
        }, OI.prototype.remainder = OI.prototype.mod = MI.prototype.remainder = MI.prototype.mod, MI.prototype.pow = function(II) {
          var RI, sI, WI, QI = PI(II),
            TI = this.value,
            eI = QI.value;
          if (0 === eI) return gI[1];
          if (0 === TI) return gI[0];
          if (1 === TI) return gI[1];
          if (-1 === TI) return QI.isEven() ? gI[1] : gI[-1];
          if (QI.sign) return gI[0];
          if (!QI.isSmall) throw new Error("The exponent " + QI.toString() + " is too large.");
          if (this.isSmall && AI(RI = Math.pow(TI, eI))) return new OI(XI(RI));
          for (sI = this, WI = gI[1]; !0 & eI && (WI = WI.times(sI), --eI), 0 !== eI;) eI /= 2, sI = sI.square();
          return WI
        }, OI.prototype.pow = MI.prototype.pow, lI.prototype.pow = function(II) {
          var RI = PI(II),
            sI = this.value,
            WI = RI.value,
            QI = BigInt(0),
            TI = BigInt(1),
            eI = BigInt(2);
          if (WI === QI) return gI[1];
          if (sI === QI) return gI[0];
          if (sI === TI) return gI[1];
          if (sI === BigInt(-1)) return RI.isEven() ? gI[1] : gI[-1];
          if (RI.isNegative()) return new lI(QI);
          for (var MI = this, OI = gI[1];
            (WI & TI) === TI && (OI = OI.times(MI), --WI), WI !== QI;) WI /= eI, MI = MI.square();
          return OI
        }, MI.prototype.modPow = function(II, RI) {
          if (II = PI(II), (RI = PI(RI)).isZero()) throw new Error("Cannot take modPow with modulus 0");
          var sI = gI[1],
            WI = this.mod(RI);
          for (II.isNegative() && (II = II.multiply(gI[-1]), WI = WI.modInv(RI)); II.isPositive();) {
            if (WI.isZero()) return gI[0];
            II.isOdd() && (sI = sI.multiply(WI).mod(RI)), II = II.divide(2), WI = WI.square().mod(RI)
          }
          return sI
        }, lI.prototype.modPow = OI.prototype.modPow = MI.prototype.modPow, MI.prototype.compareAbs = function(II) {
          var RI = PI(II),
            sI = this.value,
            WI = RI.value;
          return RI.isSmall ? 1 : nI(sI, WI)
        }, OI.prototype.compareAbs = function(II) {
          var RI = PI(II),
            sI = Math.abs(this.value),
            WI = RI.value;
          return RI.isSmall ? sI === (WI = Math.abs(WI)) ? 0 : sI > WI ? 1 : -1 : -1
        }, lI.prototype.compareAbs = function(II) {
          var RI = this.value,
            sI = PI(II).value;
          return (RI = RI >= 0 ? RI : -RI) === (sI = sI >= 0 ? sI : -sI) ? 0 : RI > sI ? 1 : -1
        }, MI.prototype.compare = function(II) {
          if (II === 1 / 0) return -1;
          if (II === -1 / 0) return 1;
          var RI = PI(II),
            sI = this.value,
            WI = RI.value;
          return this.sign !== RI.sign ? RI.sign ? 1 : -1 : RI.isSmall ? this.sign ? -1 : 1 : nI(sI, WI) * (this.sign ? -1 : 1)
        }, MI.prototype.compareTo = MI.prototype.compare, OI.prototype.compare = function(II) {
          if (II === 1 / 0) return -1;
          if (II === -1 / 0) return 1;
          var RI = PI(II),
            sI = this.value,
            WI = RI.value;
          return RI.isSmall ? sI == WI ? 0 : sI > WI ? 1 : -1 : sI < 0 !== RI.sign ? sI < 0 ? -1 : 1 : sI < 0 ? 1 : -1
        }, OI.prototype.compareTo = OI.prototype.compare, lI.prototype.compare = function(II) {
          if (II === 1 / 0) return -1;
          if (II === -1 / 0) return 1;
          var RI = this.value,
            sI = PI(II).value;
          return RI === sI ? 0 : RI > sI ? 1 : -1
        }, lI.prototype.compareTo = lI.prototype.compare, MI.prototype.equals = function(II) {
          return 0 === this.compare(II)
        }, lI.prototype.eq = lI.prototype.equals = OI.prototype.eq = OI.prototype.equals = MI.prototype.eq = MI.prototype.equals, MI.prototype.notEquals = function(II) {
          return 0 !== this.compare(II)
        }, lI.prototype.neq = lI.prototype.notEquals = OI.prototype.neq = OI.prototype.notEquals = MI.prototype.neq = MI.prototype.notEquals, MI.prototype.greater = function(II) {
          return this.compare(II) > 0
        }, lI.prototype.gt = lI.prototype.greater = OI.prototype.gt = OI.prototype.greater = MI.prototype.gt = MI.prototype.greater, MI.prototype.lesser = function(II) {
          return this.compare(II) < 0
        }, lI.prototype.lt = lI.prototype.lesser = OI.prototype.lt = OI.prototype.lesser = MI.prototype.lt = MI.prototype.lesser, MI.prototype.greaterOrEquals = function(II) {
          return this.compare(II) >= 0
        }, lI.prototype.geq = lI.prototype.greaterOrEquals = OI.prototype.geq = OI.prototype.greaterOrEquals = MI.prototype.geq = MI.prototype.greaterOrEquals, MI.prototype.lesserOrEquals = function(II) {
          return this.compare(II) <= 0
        }, lI.prototype.leq = lI.prototype.lesserOrEquals = OI.prototype.leq = OI.prototype.lesserOrEquals = MI.prototype.leq = MI.prototype.lesserOrEquals, MI.prototype.isEven = function() {
          return 0 === (1 & this.value[0])
        }, OI.prototype.isEven = function() {
          return 0 === (1 & this.value)
        }, lI.prototype.isEven = function() {
          return (this.value & BigInt(1)) === BigInt(0)
        }, MI.prototype.isOdd = function() {
          return 1 === (1 & this.value[0])
        }, OI.prototype.isOdd = function() {
          return 1 === (1 & this.value)
        }, lI.prototype.isOdd = function() {
          return (this.value & BigInt(1)) === BigInt(1)
        }, MI.prototype.isPositive = function() {
          return !this.sign
        }, OI.prototype.isPositive = function() {
          return this.value > 0
        }, lI.prototype.isPositive = OI.prototype.isPositive, MI.prototype.isNegative = function() {
          return this.sign
        }, OI.prototype.isNegative = function() {
          return this.value < 0
        }, lI.prototype.isNegative = OI.prototype.isNegative, MI.prototype.isUnit = function() {
          return !1
        }, OI.prototype.isUnit = function() {
          return 1 === Math.abs(this.value)
        }, lI.prototype.isUnit = function() {
          return this.abs().value === BigInt(1)
        }, MI.prototype.isZero = function() {
          return !1
        }, OI.prototype.isZero = function() {
          return 0 === this.value
        }, lI.prototype.isZero = function() {
          return this.value === BigInt(0)
        }, MI.prototype.isDivisibleBy = function(II) {
          var RI = PI(II);
          return !RI.isZero() && (!!RI.isUnit() || (0 === RI.compareAbs(2) ? this.isEven() : this.mod(RI).isZero()))
        }, lI.prototype.isDivisibleBy = OI.prototype.isDivisibleBy = MI.prototype.isDivisibleBy, MI.prototype.isPrime = function(sI) {
          var WI = ZI(this);
          if (WI !== II) return WI;
          var QI = this.abs(),
            TI = QI.bitLength();
          if (TI <= 64) return LI(QI, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
          for (var eI = Math.log(2) * TI.toJSNumber(), gI = Math.ceil(!0 === sI ? 2 * Math.pow(eI, 2) : eI), MI = [], OI = 0; OI < gI; OI++) MI.push(RI(OI + 2));
          return LI(QI, MI)
        }, lI.prototype.isPrime = OI.prototype.isPrime = MI.prototype.isPrime, MI.prototype.isProbablePrime = function(sI, WI) {
          var QI = ZI(this);
          if (QI !== II) return QI;
          for (var TI = this.abs(), eI = sI === II ? 5 : sI, gI = [], MI = 0; MI < eI; MI++) gI.push(RI.randBetween(2, TI.minus(2), WI));
          return LI(TI, gI)
        }, lI.prototype.isProbablePrime = OI.prototype.isProbablePrime = MI.prototype.isProbablePrime, MI.prototype.modInv = function(II) {
          for (var sI, WI, QI, TI = RI.zero, eI = RI.one, gI = PI(II), MI = this.abs(); !MI.isZero();) sI = gI.divide(MI), WI = TI, QI = gI, TI = eI, gI = MI, eI = WI.subtract(sI.multiply(eI)), MI = QI.subtract(sI.multiply(MI));
          if (!gI.isUnit()) throw new Error(this.toString() + " and " + II.toString() + " are not co-prime");
          return -1 === TI.compare(0) && (TI = TI.add(II)), this.isNegative() ? TI.gq() : TI
        }, lI.prototype.modInv = OI.prototype.modInv = MI.prototype.modInv, MI.prototype.next = function() {
          var II = this.value;
          return this.sign ? xI(II, 1, this.sign) : new MI(kI(II, 1), this.sign)
        }, OI.prototype.next = function() {
          var II = this.value;
          return II + 1 < WI ? new OI(II + 1) : new MI(QI, !1)
        }, lI.prototype.next = function() {
          return new lI(this.value + BigInt(1))
        }, MI.prototype.prev = function() {
          var II = this.value;
          return this.sign ? new MI(kI(II, 1), !0) : xI(II, 1, this.sign)
        }, OI.prototype.prev = function() {
          var II = this.value;
          return II - 1 > -WI ? new OI(II - 1) : new MI(QI, !0)
        }, lI.prototype.prev = function() {
          return new lI(this.value - BigInt(1))
        };
        for (var CI = [1]; 2 * CI[CI.length - 1] <= sI;) CI.push(2 * CI[CI.length - 1]);
        var FI = CI.length,
          iI = CI[FI - 1];

        function mI(II) {
          return Math.abs(II) <= sI
        }

        function VI(II, sI, WI) {
          sI = PI(sI);
          for (var QI = II.isNegative(), TI = sI.isNegative(), eI = QI ? II.not() : II, gI = TI ? sI.not() : sI, MI = 0, OI = 0, lI = null, AI = null, cI = []; !eI.isZero() || !gI.isZero();) MI = (lI = jI(eI, iI))[1].toJSNumber(), QI && (MI = iI - 1 - MI), OI = (AI = jI(gI, iI))[1].toJSNumber(), TI && (OI = iI - 1 - OI), eI = lI[0], gI = AI[0], cI.push(WI(MI, OI));
          for (var zI = 0 !== WI(QI ? 1 : 0, TI ? 1 : 0) ? RI(-1) : RI(0), JI = cI.length - 1; JI >= 0; JI -= 1) zI = zI.multiply(iI).add(RI(cI[JI]));
          return zI
        }
        MI.prototype.shiftLeft = function(II) {
          var RI = PI(II).toJSNumber();
          if (!mI(RI)) throw new Error(String(RI) + " is too large for shifting.");
          if (RI < 0) return this.shiftRight(-RI);
          var sI = this;
          if (sI.isZero()) return sI;
          for (; RI >= FI;) sI = sI.multiply(iI), RI -= FI - 1;
          return sI.multiply(CI[RI])
        }, lI.prototype.shiftLeft = OI.prototype.shiftLeft = MI.prototype.shiftLeft, MI.prototype.shiftRight = function(II) {
          var RI, sI = PI(II).toJSNumber();
          if (!mI(sI)) throw new Error(String(sI) + " is too large for shifting.");
          if (sI < 0) return this.shiftLeft(-sI);
          for (var WI = this; sI >= FI;) {
            if (WI.isZero() || WI.isNegative() && WI.isUnit()) return WI;
            WI = (RI = jI(WI, iI))[1].isNegative() ? RI[0].prev() : RI[0], sI -= FI - 1
          }
          return (RI = jI(WI, CI[sI]))[1].isNegative() ? RI[0].prev() : RI[0]
        }, lI.prototype.shiftRight = OI.prototype.shiftRight = MI.prototype.shiftRight, MI.prototype.not = function() {
          return this.gq().prev()
        }, lI.prototype.not = OI.prototype.not = MI.prototype.not, MI.prototype.and = function(II) {
          return VI(this, II, (function(II, RI) {
            return II & RI
          }))
        }, lI.prototype.and = OI.prototype.and = MI.prototype.and, MI.prototype.or = function(II) {
          return VI(this, II, (function(II, RI) {
            return II | RI
          }))
        }, lI.prototype.or = OI.prototype.or = MI.prototype.or, MI.prototype.xor = function(II) {
          return VI(this, II, (function(II, RI) {
            return II ^ RI
          }))
        }, lI.prototype.xor = OI.prototype.xor = MI.prototype.xor;
        var DI = 1 << 30;

        function BI(II) {
          var RI = II.value,
            WI = "number" === typeof RI ? RI | DI : "bigint" === typeof RI ? RI | BigInt(DI) : RI[0] + RI[1] * sI | 1073758208;
          return WI & -WI
        }

        function tI(II, sI) {
          if (sI.compareTo(II) <= 0) {
            var WI = tI(II, sI.square(sI)),
              QI = WI.p,
              TI = WI.e,
              eI = QI.multiply(sI);
            return eI.compareTo(II) <= 0 ? {
              p: eI,
              e: 2 * TI + 1
            } : {
              p: QI,
              e: 2 * TI
            }
          }
          return {
            p: RI(1),
            e: 0
          }
        }

        function fI(II, RI) {
          return II = PI(II), RI = PI(RI), II.greater(RI) ? II : RI
        }

        function YI(II, RI) {
          return II = PI(II), RI = PI(RI), II.lesser(RI) ? II : RI
        }

        function UI(II, RI) {
          if (II = PI(II).abs(), RI = PI(RI).abs(), II.equals(RI)) return II;
          if (II.isZero()) return RI;
          if (RI.isZero()) return II;
          for (var sI, WI, QI = gI[1]; II.isEven() && RI.isEven();) sI = YI(BI(II), BI(RI)), II = II.divide(sI), RI = RI.divide(sI), QI = QI.multiply(sI);
          for (; II.isEven();) II = II.divide(BI(II));
          do {
            for (; RI.isEven();) RI = RI.divide(BI(RI));
            II.greater(RI) && (WI = RI, RI = II, II = WI), RI = RI.subtract(II)
          } while (!RI.isZero());
          return QI.isUnit() ? II : II.multiply(QI)
        }
        MI.prototype.bitLength = function() {
          var II = this;
          return II.compareTo(RI(0)) < 0 && (II = II.gq().subtract(RI(1))), 0 === II.compareTo(RI(0)) ? RI(0) : RI(tI(II, RI(2)).e).add(RI(1))
        }, lI.prototype.bitLength = OI.prototype.bitLength = MI.prototype.bitLength;
        var GI = function(II, RI, sI, WI) {
          sI = sI || TI, II = String(II), WI || (II = II.toLowerCase(), sI = sI.toLowerCase());
          var QI, eI = II.length,
            gI = Math.abs(RI),
            MI = {};
          for (QI = 0; QI < sI.length; QI++) MI[sI[QI]] = QI;
          for (QI = 0; QI < eI; QI++) {
            if ("-" !== (AI = II[QI]) && (AI in MI && MI[AI] >= gI)) {
              if ("1" === AI && 1 === gI) continue;
              throw new Error(AI + " is not a valid digit in base " + RI + ".")
            }
          }
          RI = PI(RI);
          var OI = [],
            lI = "-" === II[0];
          for (QI = lI ? 1 : 0; QI < II.length; QI++) {
            var AI;
            if ((AI = II[QI]) in MI) OI.push(PI(MI[AI]));
            else {
              if ("<" !== AI) throw new Error(AI + " is not a valid character");
              var cI = QI;
              do {
                QI++
              } while (">" !== II[QI] && QI < II.length);
              OI.push(PI(II.slice(cI + 1, QI)))
            }
          }
          return uI(OI, RI, lI)
        };

        function uI(II, RI, sI) {
          var WI, QI = gI[0],
            TI = gI[1];
          for (WI = II.length - 1; WI >= 0; WI--) QI = QI.add(II[WI].times(TI)), TI = TI.times(RI);
          return sI ? QI.gq() : QI
        }

        function NI(II, sI) {
          if ((sI = RI(sI)).isZero()) {
            if (II.isZero()) return {
              value: [0],
              isNegative: !1
            };
            throw new Error("Cannot convert nonzero numbers to base 0.")
          }
          if (sI.equals(-1)) {
            if (II.isZero()) return {
              value: [0],
              isNegative: !1
            };
            if (II.isNegative()) return {
              value: [].concat.apply([], Array.apply(null, Array(-II.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
              isNegative: !1
            };
            var WI = Array.apply(null, Array(II.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
            return WI.unshift([1]), {
              value: [].concat.apply([], WI),
              isNegative: !1
            }
          }
          var QI = !1;
          if (II.isNegative() && sI.isPositive() && (QI = !0, II = II.abs()), sI.isUnit()) return II.isZero() ? {
            value: [0],
            isNegative: !1
          } : {
            value: Array.apply(null, Array(II.toJSNumber())).map(Number.prototype.valueOf, 1),
            isNegative: QI
          };
          for (var TI, eI = [], gI = II; gI.isNegative() || gI.compareAbs(sI) >= 0;) {
            TI = gI.divmod(sI), gI = TI.quotient;
            var MI = TI.remainder;
            MI.isNegative() && (MI = sI.minus(MI).abs(), gI = gI.next()), eI.push(MI.toJSNumber())
          }
          return eI.push(gI.toJSNumber()), {
            value: eI.reverse(),
            isNegative: QI
          }
        }

        function aI(II, RI, sI) {
          var WI = NI(II, RI);
          return (WI.isNegative ? "-" : "") + WI.value.map((function(II) {
            return function(II, RI) {
              return II < (RI = RI || TI).length ? RI[II] : "<" + II + ">"
            }(II, sI)
          })).join("")
        }

        function oI(II) {
          if (AI(+II)) {
            var RI = +II;
            if (RI === XI(RI)) return eI ? new lI(BigInt(RI)) : new OI(RI);
            throw new Error("Invalid integer: " + II)
          }
          var sI = "-" === II[0];
          sI && (II = II.slice(1));
          var WI = II.split(/e/i);
          if (WI.length > 2) throw new Error("Invalid integer: " + WI.join("e"));
          if (2 === WI.length) {
            var QI = WI[1];
            if ("+" === QI[0] && (QI = QI.slice(1)), (QI = +QI) !== XI(QI) || !AI(QI)) throw new Error("Invalid integer: " + QI + " is not a valid exponent.");
            var TI = WI[0],
              gI = TI.indexOf(".");
            if (gI >= 0 && (QI -= TI.length - gI - 1, TI = TI.slice(0, gI) + TI.slice(gI + 1)), QI < 0) throw new Error("Cannot include negative exponent part for integers");
            II = TI += new Array(QI + 1).join("0")
          }
          if (!/^([0-9][0-9]*)$/.test(II)) throw new Error("Invalid integer: " + II);
          if (eI) return new lI(BigInt(sI ? "-" + II : II));
          for (var cI = [], zI = II.length, qI = zI - 7; zI > 0;) cI.push(+II.slice(qI, zI)), (qI -= 7) < 0 && (qI = 0), zI -= 7;
          return JI(cI), new MI(cI, sI)
        }

        function PI(II) {
          return "number" === typeof II ? function(II) {
            if (eI) return new lI(BigInt(II));
            if (AI(II)) {
              if (II !== XI(II)) throw new Error(II + " is not an integer.");
              return new OI(II)
            }
            return oI(II.toString())
          }(II) : "string" === typeof II ? oI(II) : "bigint" === typeof II ? new lI(II) : II
        }
        MI.prototype.toArray = function(II) {
          return NI(this, II)
        }, OI.prototype.toArray = function(II) {
          return NI(this, II)
        }, lI.prototype.toArray = function(II) {
          return NI(this, II)
        }, MI.prototype.toString = function(RI, sI) {
          if (RI === II && (RI = 10), 10 !== RI) return aI(this, RI, sI);
          for (var WI, QI = this.value, TI = QI.length, eI = String(QI[--TI]); --TI >= 0;) WI = String(QI[TI]), eI += "0000000".slice(WI.length) + WI;
          return (this.sign ? "-" : "") + eI
        }, OI.prototype.toString = function(RI, sI) {
          return RI === II && (RI = 10), 10 != RI ? aI(this, RI, sI) : String(this.value)
        }, lI.prototype.toString = OI.prototype.toString, lI.prototype.toJSON = MI.prototype.toJSON = OI.prototype.toJSON = function() {
          return this.toString()
        }, MI.prototype.valueOf = function() {
          return parseInt(this.toString(), 10)
        }, MI.prototype.toJSNumber = MI.prototype.valueOf, OI.prototype.valueOf = function() {
          return this.value
        }, OI.prototype.toJSNumber = OI.prototype.valueOf, lI.prototype.valueOf = lI.prototype.toJSNumber = function() {
          return parseInt(this.toString(), 10)
        };
        for (var yI = 0; yI < 1e3; yI++) gI[yI] = PI(yI), yI > 0 && (gI[-yI] = PI(-yI));
        return gI.one = gI[1], gI.zero = gI[0], gI.minusOne = gI[-1], gI.max = fI, gI.min = YI, gI.gcd = UI, gI.lcm = function(II, RI) {
          return II = PI(II).abs(), RI = PI(RI).abs(), II.divide(UI(II, RI)).multiply(RI)
        }, gI.isInstance = function(II) {
          return II instanceof MI || II instanceof OI || II instanceof lI
        }, gI.randBetween = function(II, RI, WI) {
          II = PI(II), RI = PI(RI);
          var QI = WI || Math.random,
            TI = YI(II, RI),
            eI = fI(II, RI).subtract(TI).add(1);
          if (eI.isSmall) return TI.add(Math.floor(QI() * eI));
          for (var MI = NI(eI, sI).value, OI = [], lI = !0, AI = 0; AI < MI.length; AI++) {
            var cI = lI ? MI[AI] : sI,
              zI = XI(QI() * cI);
            OI.push(zI), zI < cI && (lI = !1)
          }
          return TI.add(gI.eA(OI, sI, !1))
        }, gI.eA = function(II, RI, sI) {
          return uI(II.map(PI), PI(RI || 10), sI)
        }, gI
      }();
      II.hasOwnProperty("exports") && (II.exports = RI)
    }(ks);
    var bs = TI(ks.exports);

    function xs(II, RI, sI) {
      let WI = 0;
      for (let QI = 0; QI < sI; QI++) {
        const sI = II[RI + QI];
        if (void 0 === sI) break;
        WI += sI * 16 ** QI
      }
      return WI
    }

    function Ss(II) {
      const RI = [];
      for (let sI = 0; sI < II.length; sI++) {
        let WI = Number(II[sI]);
        for (let II = 0; WI || II < RI.length; II++) WI += 10 * (RI[II] || 0), RI[II] = WI % 16, WI = (WI - RI[II]) / 16
      }
      return RI
    }
    class Hs {
      static fromString(II) {
        return new Hs(function(II) {
          const RI = Ss(II),
            sI = Array(4);
          for (let WI = 0; WI < 4; WI++) sI[3 - WI] = xs(RI, 4 * WI, 4);
          return sI
        }(II), II)
      }
      static fromBit(II) {
        const RI = Array(4),
          sI = Math.floor(II / 16);
        for (let WI = 0; WI < 4; WI++) RI[3 - WI] = WI === sI ? 1 << II - 16 * sI : 0;
        return new Hs(RI)
      }
      constructor(II, RI) {
        this.parts = II, this.str = RI
      }
      and(II) {
        let {
          parts: RI
        } = II;
        return new Hs(this.parts.map(((II, sI) => II & RI[sI])))
      }
      or(II) {
        let {
          parts: RI
        } = II;
        return new Hs(this.parts.map(((II, sI) => II | RI[sI])))
      }
      xor(II) {
        let {
          parts: RI
        } = II;
        return new Hs(this.parts.map(((II, sI) => II ^ RI[sI])))
      }
      not() {
        return new Hs(this.parts.map((II => ~II)))
      }
      equals(II) {
        let {
          parts: RI
        } = II;
        return this.parts.every(((II, sI) => II === RI[sI]))
      }
      toString() {
        if (null != this.str) return this.str;
        const II = new Array(16);
        return this.parts.forEach(((RI, sI) => {
          const WI = Ss(RI.toString());
          for (let QI = 0; QI < 4; QI++) II[QI + 4 * sI] = WI[3 - QI] || 0
        })), this.str = bs.eA(II, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const ps = function() {
      try {
        return BigInt, !0
      } catch (II) {
        return !1
      }
    }();
    ps && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const vs = {},
      Ks = ps ? function(II) {
        return BigInt(II)
      } : function(II) {
        return II instanceof Hs ? II : ("number" === typeof II && (II = II.toString()), null != vs[II] || (vs[II] = Hs.fromString(II)), vs[II])
      },
      rs = Ks(0),
      ds = ps ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rs) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rs)
      } : function() {
        let II = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rs;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rs).and(II)
      },
      ns = ps ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rs) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rs)
      } : function() {
        let II = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rs;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rs).or(II)
      },
      Zs = ps ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rs) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rs)
      } : function() {
        let II = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rs;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rs).xor(II)
      },
      Ls = ps ? function(II, RI) {
        return II === RI
      } : function(II, RI) {
        return null == II || null == RI ? II == RI : II.equals(RI)
      };
    var Cs, Fs, is, ms, Vs = {
      combine: function() {
        let II = arguments.length <= 0 ? void 0 : arguments[0];
        for (let RI = 1; RI < arguments.length; RI++) II = ns(II, RI < 0 || arguments.length <= RI ? void 0 : arguments[RI]);
        return II
      },
      add: function(II, RI) {
        return RI === rs ? II : ns(II, RI)
      },
      remove: function(II, RI) {
        return RI === rs ? II : Zs(II, ds(II, RI))
      },
      filter: ds,
      invert: ps ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rs)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rs).not()
      },
      has: function(II, RI) {
        return Ls(ds(II, RI), RI)
      },
      hasAny: function(II, RI) {
        return !Ls(ds(II, RI), rs)
      },
      equals: Ls,
      deserialize: Ks,
      getFlag: ps ? function(II) {
        return BigInt(1) << BigInt(II)
      } : function(II) {
        return Hs.fromBit(II)
      }
    };
    ! function(II) {
      II[II.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", II[II.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", II[II.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", II[II.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", II[II.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", II[II.RATELIMITED = 4002] = "RATELIMITED", II[II.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", II[II.INVALID_VERSION = 4004] = "INVALID_VERSION", II[II.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(Cs || (Cs = {})),
    function(II) {
      II[II.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", II[II.INVALID_COMMAND = 4002] = "INVALID_COMMAND", II[II.INVALID_EVENT = 4004] = "INVALID_EVENT", II[II.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS"
    }(Fs || (Fs = {})),
    function(II) {
      II.LANDSCAPE = "landscape", II.PORTRAIT = "portrait"
    }(is || (is = {})),
    function(II) {
      II.MOBILE = "mobile", II.DESKTOP = "desktop"
    }(ms || (ms = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: Vs.getFlag(0),
      ADMINISTRATOR: Vs.getFlag(3)
    });

    function Ds(II) {
      return zs((RI => {
        var sI;
        const [WI] = null !== (sI = Object.entries(II).find((II => {
          let [, sI] = II;
          return sI === RI
        }))) && void 0 !== sI ? sI : [];
        return null != RI && void 0 === WI ? II.UNHANDLED : RI
      }), CR().or(FR()))
    }
    const Bs = Es.object({
        image_url: Es.string()
      }),
      ts = Es.object({
        mediaUrl: Es.string().max(1024)
      }),
      fs = Es.object({
        access_token: Es.union([Es.string(), Es.null()]).optional()
      }),
      Ys = Es.object({
        access_token: Es.string(),
        user: Es.object({
          username: Es.string(),
          discriminator: Es.string(),
          id: Es.string(),
          avatar: Es.union([Es.string(), Es.null()]).optional(),
          public_flags: Es.number(),
          global_name: Es.union([Es.string(), Es.null()]).optional()
        }),
        scopes: Es.array(function(II) {
          const RI = nR().transform((RI => {
            const sI = II.safeParse(RI);
            return sI.success ? sI.data : II._def.defaultValue()
          }));
          return RI.overlayType = II, RI
        }(Es.enum(["identify", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "gdm.join", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "bot", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.update", "applications.commands.permissions.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "relationships.read", "voice", "dm_channels.read", "role_connections.write"]).or(Es.literal(-1)).default(-1))),
        expires: Es.string(),
        application: Es.object({
          description: Es.string(),
          icon: Es.union([Es.string(), Es.null()]).optional(),
          id: Es.string(),
          rpc_origins: Es.array(Es.string()).optional(),
          name: Es.string()
        })
      }),
      Us = Es.object({
        participants: Es.array(Es.object({
          id: Es.string(),
          username: Es.string(),
          global_name: Es.union([Es.string(), Es.null()]).optional(),
          discriminator: Es.string(),
          avatar: Es.union([Es.string(), Es.null()]).optional(),
          flags: Es.number(),
          bot: Es.boolean(),
          avatar_decoration_data: Es.union([Es.object({
            asset: Es.string(),
            skuId: Es.string().optional()
          }), Es.null()]).optional(),
          premium_type: Es.union([Es.number(), Es.null()]).optional(),
          nickname: Es.string().optional()
        }))
      });
    var Gs;
    ! function(II) {
      II.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", II.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", II.AUTHENTICATE = "AUTHENTICATE", II.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS"
    }(Gs || (Gs = {}));
    const us = Es.object({}).optional().nullable(),
      Ns = Es.void(),
      as = {
        [Gs.INITIATE_IMAGE_UPLOAD]: {
          request: Ns,
          response: Bs
        },
        [Gs.OPEN_SHARE_MOMENT_DIALOG]: {
          request: ts,
          response: us
        },
        [Gs.AUTHENTICATE]: {
          request: fs,
          response: Ys
        },
        [Gs.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: Ns,
          response: Us
        }
      },
      os = "DISPATCH";
    var Ps;
    ! function(II) {
      II.AUTHORIZE = "AUTHORIZE", II.AUTHENTICATE = "AUTHENTICATE", II.GET_GUILDS = "GET_GUILDS", II.GET_GUILD = "GET_GUILD", II.GET_CHANNEL = "GET_CHANNEL", II.GET_CHANNELS = "GET_CHANNELS", II.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", II.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", II.SUBSCRIBE = "SUBSCRIBE", II.UNSUBSCRIBE = "UNSUBSCRIBE", II.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", II.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", II.SET_ACTIVITY = "SET_ACTIVITY", II.GET_SKUS = "GET_SKUS", II.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", II.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", II.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", II.START_PURCHASE = "START_PURCHASE", II.SET_CONFIG = "SET_CONFIG", II.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", II.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", II.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", II.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", II.CAPTURE_LOG = "CAPTURE_LOG", II.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", II.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", II.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", II.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", II.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", II.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", II.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS"
    }(Ps || (Ps = {}));
    const ys = aR({
        cmd: CR(),
        data: UR(),
        evt: fR(),
        nonce: CR()
      }).passthrough(),
      hs = (Ds(Object.assign(Object.assign({}, Ys.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), aR({
        id: CR(),
        username: CR(),
        discriminator: CR(),
        global_name: CR().optional().nullable(),
        avatar: CR().optional().nullable(),
        avatar_decoration_data: aR({
          asset: CR(),
          sku_id: CR().optional()
        }).nullable(),
        bot: VR(),
        flags: FR().optional().nullable(),
        premium_type: FR().optional().nullable()
      })),
      IW = aR({
        user: hs,
        nick: CR().optional().nullable(),
        roles: NR(CR()),
        joined_at: CR(),
        deaf: VR(),
        mute: VR()
      }),
      RW = aR({
        id: CR(),
        name: CR().optional().nullable(),
        roles: NR(CR()).optional().nullable(),
        user: hs.optional().nullable(),
        require_colons: VR().optional().nullable(),
        managed: VR().optional().nullable(),
        animated: VR().optional().nullable(),
        available: VR().optional().nullable()
      }),
      sW = aR({
        mute: VR(),
        deaf: VR(),
        self_mute: VR(),
        self_deaf: VR(),
        suppress: VR()
      }),
      WW = aR({
        mute: VR(),
        nick: CR(),
        user: hs,
        voice_state: sW,
        volume: FR()
      }),
      QW = Ds({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      TW = aR({
        name: CR(),
        type: FR(),
        url: CR().optional().nullable(),
        created_at: FR().optional().nullable(),
        timestamps: aR({
          start: FR(),
          end: FR()
        }).partial().optional().nullable(),
        application_id: CR().optional().nullable(),
        details: CR().optional().nullable(),
        state: CR().optional().nullable(),
        emoji: RW.optional().nullable(),
        party: aR({
          id: CR().optional().nullable(),
          size: NR(FR()).optional().nullable()
        }).optional().nullable(),
        assets: aR({
          large_image: CR().nullable(),
          large_text: CR().nullable(),
          small_image: CR().nullable(),
          small_text: CR().nullable()
        }).partial().optional().nullable(),
        secrets: aR({
          join: CR(),
          match: CR()
        }).partial().optional().nullable(),
        instance: VR().optional().nullable(),
        flags: FR().optional().nullable()
      }),
      eW = aR({
        id: CR(),
        type: Ds({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: CR(),
        deny: CR()
      }),
      gW = {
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
      MW = aR({
        id: CR(),
        type: Ds(gW),
        guild_id: CR().optional().nullable(),
        position: FR().optional().nullable(),
        permission_overwrites: NR(eW).optional().nullable(),
        name: CR().optional().nullable(),
        topic: CR().optional().nullable(),
        nsfw: VR().optional().nullable(),
        last_message_id: CR().optional().nullable(),
        bitrate: FR().optional().nullable(),
        user_limit: FR().optional().nullable(),
        rate_limit_per_user: FR().optional().nullable(),
        recipients: NR(hs).optional().nullable(),
        icon: CR().optional().nullable(),
        owner_id: CR().optional().nullable(),
        application_id: CR().optional().nullable(),
        parent_id: CR().optional().nullable(),
        last_pin_timestamp: CR().optional().nullable()
      }),
      OW = aR({
        user: hs,
        guild_id: CR(),
        status: QW,
        activities: NR(TW),
        client_status: aR({
          desktop: QW,
          mobile: QW,
          web: QW
        }).partial()
      }),
      lW = aR({
        id: CR(),
        name: CR(),
        color: FR(),
        hoist: VR(),
        position: FR(),
        permissions: CR(),
        managed: VR(),
        mentionable: VR()
      }),
      AW = (aR({
        id: CR(),
        name: CR(),
        owner_id: CR(),
        icon: CR().nullable(),
        icon_hash: CR().optional().nullable(),
        splash: CR().nullable(),
        discovery_splash: CR().nullable(),
        owner: VR().optional().nullable(),
        permissions: CR().optional().nullable(),
        region: CR(),
        afk_channel_id: CR().nullable(),
        afk_timeout: FR(),
        widget_enabled: VR().optional().nullable(),
        widget_channel_id: CR().optional().nullable(),
        verification_level: FR(),
        default_message_notifications: FR(),
        explicit_content_filter: FR(),
        roles: NR(lW),
        emojis: NR(RW),
        features: NR(CR()),
        mfa_level: FR(),
        application_id: CR().nullable(),
        system_channel_id: CR().nullable(),
        system_channel_flags: FR(),
        rules_channel_id: CR().nullable(),
        joined_at: CR().optional().nullable(),
        large: VR().optional().nullable(),
        unavailable: VR().optional().nullable(),
        member_count: FR().optional().nullable(),
        voice_states: NR(sW).optional().nullable(),
        members: NR(IW).optional().nullable(),
        channels: NR(MW).optional().nullable(),
        presences: NR(OW).optional().nullable(),
        max_presences: FR().optional().nullable(),
        max_members: FR().optional().nullable(),
        vanity_url_code: CR().nullable(),
        description: CR().nullable(),
        banner: CR().nullable(),
        premium_tier: FR(),
        premium_subscription_count: FR().optional().nullable(),
        preferred_locale: CR(),
        public_updates_channel_id: CR().nullable(),
        max_video_channel_users: FR().optional().nullable(),
        approximate_member_count: FR().optional().nullable(),
        approximate_presence_count: FR().optional().nullable()
      }), aR({
        id: CR(),
        guild_id: CR(),
        type: FR(),
        name: CR()
      })),
      cW = aR({
        id: CR(),
        filename: CR(),
        size: FR(),
        url: CR(),
        proxy_url: CR(),
        height: FR().optional().nullable(),
        width: FR().optional().nullable()
      }),
      zW = aR({
        text: CR(),
        icon_url: CR().optional().nullable(),
        proxy_icon_url: CR().optional().nullable()
      }),
      JW = aR({
        url: CR().optional().nullable(),
        proxy_url: CR().optional().nullable(),
        height: FR().optional().nullable(),
        width: FR().optional().nullable()
      }),
      qW = JW.omit({
        proxy_url: !0
      }),
      XW = aR({
        name: CR().optional().nullable(),
        url: CR().optional().nullable()
      }),
      wW = aR({
        name: CR().optional().nullable(),
        url: CR().optional().nullable(),
        icon_url: CR().optional().nullable(),
        proxy_icon_url: CR().optional().nullable()
      }),
      EW = aR({
        name: CR(),
        value: CR(),
        inline: VR()
      }),
      kW = aR({
        title: CR().optional().nullable(),
        type: CR().optional().nullable(),
        description: CR().optional().nullable(),
        url: CR().optional().nullable(),
        timestamp: CR().optional().nullable(),
        color: FR().optional().nullable(),
        footer: zW.optional().nullable(),
        image: JW.optional().nullable(),
        thumbnail: JW.optional().nullable(),
        video: qW.optional().nullable(),
        provider: XW.optional().nullable(),
        author: wW.optional().nullable(),
        fields: NR(EW).optional().nullable()
      }),
      bW = aR({
        count: FR(),
        me: VR(),
        emoji: RW
      }),
      xW = aR({
        type: FR(),
        party_id: CR().optional().nullable()
      }),
      SW = aR({
        id: CR(),
        cover_image: CR().optional().nullable(),
        description: CR(),
        icon: CR().optional().nullable(),
        name: CR()
      }),
      HW = aR({
        message_id: CR().optional().nullable(),
        channel_id: CR().optional().nullable(),
        guild_id: CR().optional().nullable()
      }),
      pW = aR({
        id: CR(),
        channel_id: CR(),
        guild_id: CR().optional().nullable(),
        author: hs.optional().nullable(),
        member: IW.optional().nullable(),
        content: CR(),
        timestamp: CR(),
        edited_timestamp: CR().optional().nullable(),
        tts: VR(),
        mention_everyone: VR(),
        mentions: NR(hs),
        mention_roles: NR(CR()),
        mention_channels: NR(AW),
        attachments: NR(cW),
        embeds: NR(kW),
        reactions: NR(bW).optional().nullable(),
        nonce: PR([CR(), FR()]).optional().nullable(),
        pinned: VR(),
        webhook_id: CR().optional().nullable(),
        type: FR(),
        activity: xW.optional().nullable(),
        application: SW.optional().nullable(),
        message_reference: HW.optional().nullable(),
        flags: FR().optional().nullable(),
        stickers: NR(UR()).optional().nullable(),
        referenced_message: UR().optional().nullable()
      }),
      vW = aR({
        id: CR(),
        name: CR()
      }),
      KW = aR({
        type: Ds({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: FR(),
        name: CR()
      }),
      rW = aR({
        type: Ds({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: VR(),
        threshold: FR(),
        shortcut: NR(KW),
        delay: FR()
      }),
      dW = aR({
        device_id: CR(),
        volume: FR(),
        available_devices: NR(vW)
      }),
      jW = (aR({
        type: Ds({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: CR(),
        vendor: aR({
          name: CR(),
          url: CR()
        }),
        model: aR({
          name: CR(),
          url: CR()
        }),
        related: NR(CR()),
        echo_cancellation: VR().optional().nullable(),
        noise_suppression: VR().optional().nullable(),
        automatic_gain_control: VR().optional().nullable(),
        hardware_mute: VR().optional().nullable()
      }), aR({
        id: CR(),
        name: CR(),
        type: Ds({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: aR({
          amount: FR(),
          currency: CR()
        }),
        application_id: CR(),
        flags: FR(),
        release_date: CR().nullable()
      })),
      nW = aR({
        id: CR(),
        sku_id: CR(),
        application_id: CR(),
        user_id: CR(),
        gift_code_flags: FR(),
        type: Ds({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: CR().optional().nullable(),
        branches: NR(CR()).optional().nullable(),
        starts_at: CR().optional().nullable(),
        ends_at: CR().optional().nullable(),
        parent_id: CR().optional().nullable(),
        consumed: VR().optional().nullable(),
        deleted: VR().optional().nullable(),
        gift_code_batch_id: CR().optional().nullable()
      }),
      ZW = (Ds({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), Ds({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      LW = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      CW = (Ds(LW), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      FW = (Ds(CW), "ERROR");
    var iW;
    ! function(II) {
      II.READY = "READY", II.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", II.SPEAKING_START = "SPEAKING_START", II.SPEAKING_STOP = "SPEAKING_STOP", II.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", II.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", II.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", II.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", II.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", II.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE"
    }(iW || (iW = {}));
    const mW = ys.extend({
        evt: Ms(iW),
        nonce: CR().nullable(),
        cmd: es(os),
        data: aR({}).passthrough()
      }),
      VW = ys.extend({
        evt: es(FW),
        data: aR({
          code: FR(),
          message: CR().optional()
        }).passthrough(),
        cmd: Ms(Ps),
        nonce: CR().nullable()
      }),
      DW = mW.extend({
        evt: CR()
      }),
      BW = PR([mW, DW, VW]);
    const tW = {
      [iW.READY]: {
        payload: mW.extend({
          evt: es(iW.READY),
          data: aR({
            v: FR(),
            config: aR({
              cdn_host: CR().optional(),
              api_endpoint: CR(),
              environment: CR()
            }),
            user: aR({
              id: CR(),
              username: CR(),
              discriminator: CR(),
              avatar: CR().optional()
            }).optional()
          })
        })
      },
      [iW.VOICE_STATE_UPDATE]: {
        payload: mW.extend({
          evt: es(iW.VOICE_STATE_UPDATE),
          data: WW
        }),
        subscribeArgs: aR({
          channel_id: CR()
        })
      },
      [iW.SPEAKING_START]: {
        payload: mW.extend({
          evt: es(iW.SPEAKING_START),
          data: aR({
            lobby_id: CR().optional(),
            channel_id: CR().optional(),
            user_id: CR()
          })
        }),
        subscribeArgs: aR({
          lobby_id: CR().nullable().optional(),
          channel_id: CR().nullable().optional()
        })
      },
      [iW.SPEAKING_STOP]: {
        payload: mW.extend({
          evt: es(iW.SPEAKING_STOP),
          data: aR({
            lobby_id: CR().optional(),
            channel_id: CR().optional(),
            user_id: CR()
          })
        }),
        subscribeArgs: aR({
          lobby_id: CR().nullable().optional(),
          channel_id: CR().nullable().optional()
        })
      },
      [iW.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: mW.extend({
          evt: es(iW.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: aR({
            layout_mode: Ds(CW)
          })
        })
      },
      [iW.ORIENTATION_UPDATE]: {
        payload: mW.extend({
          evt: es(iW.ORIENTATION_UPDATE),
          data: aR({
            screen_orientation: Ds(LW),
            orientation: Ms(is)
          })
        })
      },
      [iW.CURRENT_USER_UPDATE]: {
        payload: mW.extend({
          evt: es(iW.CURRENT_USER_UPDATE),
          data: hs
        })
      },
      [iW.ENTITLEMENT_CREATE]: {
        payload: mW.extend({
          evt: es(iW.ENTITLEMENT_CREATE),
          data: aR({
            entitlement: nW
          })
        })
      },
      [iW.THERMAL_STATE_UPDATE]: {
        payload: mW.extend({
          evt: es(iW.THERMAL_STATE_UPDATE),
          data: aR({
            thermal_state: ZW
          })
        })
      },
      [iW.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: mW.extend({
          evt: es(iW.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: aR({
            participants: Us.shape.participants
          })
        })
      }
    };
    const fW = aR({}).nullable(),
      YW = aR({
        code: CR()
      }),
      UW = aR({
        guilds: NR(aR({
          id: CR(),
          name: CR()
        }))
      }),
      GW = aR({
        id: CR(),
        name: CR(),
        icon_url: CR().optional(),
        members: NR(IW)
      }),
      uW = aR({
        id: CR(),
        type: Ds(gW),
        guild_id: CR().optional().nullable(),
        name: CR().optional().nullable(),
        topic: CR().optional().nullable(),
        bitrate: FR().optional().nullable(),
        user_limit: FR().optional().nullable(),
        position: FR().optional().nullable(),
        voice_states: NR(WW),
        messages: NR(pW)
      }),
      NW = aR({
        channels: NR(MW)
      }),
      aW = (uW.nullable(), uW.nullable()),
      oW = uW.nullable(),
      PW = (aR({
        input: dW,
        output: dW,
        mode: rW,
        automatic_gain_control: VR(),
        echo_cancellation: VR(),
        noise_suppression: VR(),
        qos: VR(),
        silence_warning: VR(),
        deaf: VR(),
        mute: VR()
      }), aR({
        evt: CR()
      })),
      yW = aR({
        shortcut: KW
      }),
      hW = TW,
      IQ = aR({
        skus: NR(jW)
      }),
      RQ = aR({
        entitlements: NR(nW)
      }),
      sQ = NR(nW).nullable(),
      WQ = aR({
        use_interactive_pip: VR()
      }),
      QQ = aR({
        locale: CR()
      }),
      TQ = aR({
        enabled: VR()
      }),
      eQ = aR({
        permissions: mR().or(CR())
      }),
      gQ = aR({
        iosKeyboardResizesView: As(VR())
      }),
      MQ = ys.extend({
        cmd: Ms(Ps),
        evt: fR()
      });

    function OQ(II) {
      let {
        cmd: RI,
        data: sI
      } = II;
      switch (RI) {
        case Ps.AUTHORIZE:
          return YW.parse(sI);
        case Ps.CAPTURE_SHORTCUT:
          return yW.parse(sI);
        case Ps.ENCOURAGE_HW_ACCELERATION:
          return TQ.parse(sI);
        case Ps.GET_CHANNEL:
          return uW.parse(sI);
        case Ps.GET_CHANNELS:
          return NW.parse(sI);
        case Ps.GET_CHANNEL_PERMISSIONS:
          return eQ.parse(sI);
        case Ps.GET_GUILD:
          return GW.parse(sI);
        case Ps.GET_GUILDS:
          return UW.parse(sI);
        case Ps.GET_PLATFORM_BEHAVIORS:
          return gQ.parse(sI);
        case Ps.GET_CHANNEL:
          return uW.parse(sI);
        case Ps.SELECT_TEXT_CHANNEL:
          return oW.parse(sI);
        case Ps.SELECT_VOICE_CHANNEL:
          return aW.parse(sI);
        case Ps.SET_ACTIVITY:
          return hW.parse(sI);
        case Ps.GET_SKUS_EMBEDDED:
          return IQ.parse(sI);
        case Ps.GET_ENTITLEMENTS_EMBEDDED:
          return RQ.parse(sI);
        case Ps.SET_CONFIG:
          return WQ.parse(sI);
        case Ps.START_PURCHASE:
          return sQ.parse(sI);
        case Ps.SUBSCRIBE:
        case Ps.UNSUBSCRIBE:
          return PW.parse(sI);
        case Ps.USER_SETTINGS_GET_LOCALE:
          return QQ.parse(sI);
        case Ps.OPEN_EXTERNAL_LINK:
        case Ps.SET_ORIENTATION_LOCK_STATE:
        case Ps.SET_CERTIFIED_DEVICES:
        case Ps.SEND_ANALYTICS_EVENT:
        case Ps.OPEN_INVITE_DIALOG:
        case Ps.CAPTURE_LOG:
        case Ps.GET_SKUS:
        case Ps.GET_ENTITLEMENTS:
          return fW.parse(sI);
        case Ps.AUTHENTICATE:
        case Ps.INITIATE_IMAGE_UPLOAD:
        case Ps.OPEN_SHARE_MOMENT_DIALOG:
        case Ps.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
          const {
            response: II
          } = as[RI];
          return II.parse(sI);
        default:
          ! function(II, RI) {
            throw RI
          }(0, new Error(`Unrecognized command ${RI}`))
      }
    }
    aR({
      frame_id: CR(),
      platform: Ms(ms).optional().nullable()
    }), aR({
      v: es(1),
      encoding: es("json").optional(),
      client_id: CR(),
      frame_id: CR()
    });
    const lQ = aR({
        code: FR(),
        message: CR().optional()
      }),
      AQ = aR({
        evt: CR().nullable(),
        nonce: CR().nullable(),
        data: UR().nullable(),
        cmd: CR()
      }).passthrough();

    function cQ(II) {
      const RI = AQ.parse(II);
      return null != RI.evt ? RI.evt === FW ? VW.parse(RI) : function(II) {
        const RI = II.evt;
        if (!(RI in iW)) throw new Error(`Unrecognized event type ${II.evt}`);
        return tW[RI].payload.parse(II)
      }(BW.parse(RI)) : function(II) {
        return Object.assign(Object.assign({}, II), {
          data: OQ(II)
        })
      }(MQ.passthrough().parse(RI))
    }

    function zQ(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const QI = ys.extend({
        cmd: es(RI),
        data: sI
      });
      return async sI => {
        const TI = await II({
          cmd: RI,
          args: sI,
          transfer: WI(sI)
        });
        return QI.parse(TI).data
      }
    }

    function JQ(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const sI = as[II].response,
        WI = ys.extend({
          cmd: es(II),
          data: sI
        });
      return sI => async QI => {
        const TI = await sI({
          cmd: II,
          args: QI,
          transfer: RI(QI)
        });
        return WI.parse(TI).data
      }
    }
    const qQ = JQ(Gs.AUTHENTICATE),
      XQ = II => zQ(II, Ps.AUTHORIZE, YW),
      wQ = II => zQ(II, Ps.CAPTURE_LOG, fW),
      EQ = II => zQ(II, Ps.ENCOURAGE_HW_ACCELERATION, TQ),
      kQ = II => zQ(II, Ps.GET_ENTITLEMENTS_EMBEDDED, RQ),
      bQ = II => zQ(II, Ps.GET_SKUS_EMBEDDED, IQ),
      xQ = II => zQ(II, Ps.GET_CHANNEL_PERMISSIONS, eQ),
      SQ = II => zQ(II, Ps.GET_PLATFORM_BEHAVIORS, gQ),
      HQ = II => zQ(II, Ps.OPEN_EXTERNAL_LINK, fW),
      pQ = II => zQ(II, Ps.OPEN_INVITE_DIALOG, fW),
      vQ = JQ(Gs.OPEN_SHARE_MOMENT_DIALOG);
    TW.qz({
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
      type: TW.shape.type.optional(),
      instance: TW.shape.instance.optional()
    }).nullable();
    const KQ = II => zQ(II, Ps.SET_ACTIVITY, hW),
      rQ = II => zQ(II, Ps.SET_CONFIG, WQ);
    const dQ = II => ({
        lock_state: II.lock_state,
        picture_in_picture_lock_state: II.picture_in_picture_lock_state
      }),
      jQ = II => function(II) {
        let {
          sendCommand: RI,
          cmd: sI,
          response: WI,
          fallbackTransform: QI,
          transferTransform: TI = () => {}
        } = II;
        const eI = ys.extend({
          cmd: es(sI),
          data: WI
        });
        return async II => {
          try {
            const WI = await RI({
              cmd: sI,
              args: II,
              transfer: TI(II)
            });
            return eI.parse(WI).data
          } catch (WI) {
            if (WI.code === Fs.INVALID_PAYLOAD) {
              const WI = QI(II),
                gI = await RI({
                  cmd: sI,
                  args: WI,
                  transfer: TI(WI)
                });
              return eI.parse(gI).data
            }
            throw WI
          }
        }
      }({
        sendCommand: II,
        cmd: Ps.SET_ORIENTATION_LOCK_STATE,
        response: fW,
        fallbackTransform: dQ
      }),
      nQ = II => zQ(II, Ps.START_PURCHASE, sQ),
      ZQ = II => zQ(II, Ps.USER_SETTINGS_GET_LOCALE, QQ),
      LQ = JQ(Gs.INITIATE_IMAGE_UPLOAD),
      CQ = II => zQ(II, Ps.GET_CHANNEL, uW),
      FQ = JQ(Gs.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS);
    var iQ = /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000)$/i;

    function mQ(II) {
      return "string" === typeof II && iQ.test(II)
    }
    for (var VQ = [], DQ = 0; DQ < 256; ++DQ) VQ.push((DQ + 256).toString(16).substr(1));

    function BQ(II) {
      var RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        sI = (VQ[II[RI + 0]] + VQ[II[RI + 1]] + VQ[II[RI + 2]] + VQ[II[RI + 3]] + "-" + VQ[II[RI + 4]] + VQ[II[RI + 5]] + "-" + VQ[II[RI + 6]] + VQ[II[RI + 7]] + "-" + VQ[II[RI + 8]] + VQ[II[RI + 9]] + "-" + VQ[II[RI + 10]] + VQ[II[RI + 11]] + VQ[II[RI + 12]] + VQ[II[RI + 13]] + VQ[II[RI + 14]] + VQ[II[RI + 15]]).toLowerCase();
      if (!mQ(sI)) throw TypeError("Stringified UUID is invalid");
      return sI
    }
    var tQ;

    function fQ(II, RI, sI) {
      function WI(II, WI, QI, TI) {
        if ("string" === typeof II && (II = function(II) {
            II = unescape(encodeURIComponent(II));
            for (var RI = [], sI = 0; sI < II.length; ++sI) RI.push(II.charCodeAt(sI));
            return RI
          }(II)), "string" === typeof WI && (WI = function(II) {
            if (!mQ(II)) throw TypeError("Invalid UUID");
            var RI, sI = new Uint8Array(16);
            return sI[0] = (RI = parseInt(II.slice(0, 8), 16)) >>> 24, sI[1] = RI >>> 16 & 255, sI[2] = RI >>> 8 & 255, sI[3] = 255 & RI, sI[4] = (RI = parseInt(II.slice(9, 13), 16)) >>> 8, sI[5] = 255 & RI, sI[6] = (RI = parseInt(II.slice(14, 18), 16)) >>> 8, sI[7] = 255 & RI, sI[8] = (RI = parseInt(II.slice(19, 23), 16)) >>> 8, sI[9] = 255 & RI, sI[10] = (RI = parseInt(II.slice(24, 36), 16)) / 1099511627776 & 255, sI[11] = RI / 4294967296 & 255, sI[12] = RI >>> 24 & 255, sI[13] = RI >>> 16 & 255, sI[14] = RI >>> 8 & 255, sI[15] = 255 & RI, sI
          }(WI)), 16 !== WI.length) throw TypeError("Namespace must be array-like (16 iterable integer values, 0-255)");
        var eI = new Uint8Array(16 + II.length);
        if (eI.set(WI), eI.set(II, WI.length), (eI = sI(eI))[6] = 15 & eI[6] | RI, eI[8] = 63 & eI[8] | 128, QI) {
          TI = TI || 0;
          for (var gI = 0; gI < 16; ++gI) QI[TI + gI] = eI[gI];
          return QI
        }
        return BQ(eI)
      }
      try {
        WI.name = II
      } catch (QI) {}
      return WI.DNS = "6ba7b810-9dad-11d1-80b4-00c04fd430c8", WI.URL = "6ba7b811-9dad-11d1-80b4-00c04fd430c8", WI
    }

    function YQ(II) {
      return 14 + (II + 64 >>> 9 << 4) + 1
    }

    function UQ(II, RI) {
      var sI = (65535 & II) + (65535 & RI);
      return (II >> 16) + (RI >> 16) + (sI >> 16) << 16 | 65535 & sI
    }

    function GQ(II, RI, sI, WI, QI, TI) {
      return UQ((eI = UQ(UQ(RI, II), UQ(WI, TI))) << (gI = QI) | eI >>> 32 - gI, sI);
      var eI, gI
    }

    function uQ(II, RI, sI, WI, QI, TI, eI) {
      return GQ(RI & sI | ~RI & WI, II, RI, QI, TI, eI)
    }

    function NQ(II, RI, sI, WI, QI, TI, eI) {
      return GQ(RI & WI | sI & ~WI, II, RI, QI, TI, eI)
    }

    function aQ(II, RI, sI, WI, QI, TI, eI) {
      return GQ(RI ^ sI ^ WI, II, RI, QI, TI, eI)
    }

    function oQ(II, RI, sI, WI, QI, TI, eI) {
      return GQ(sI ^ (RI | ~WI), II, RI, QI, TI, eI)
    }
    fQ("v3", 48, (function(II) {
      if ("string" === typeof II) {
        var RI = unescape(encodeURIComponent(II));
        II = new Uint8Array(RI.length);
        for (var sI = 0; sI < RI.length; ++sI) II[sI] = RI.charCodeAt(sI)
      }
      return function(II) {
        for (var RI = [], sI = 32 * II.length, WI = "0123456789abcdef", QI = 0; QI < sI; QI += 8) {
          var TI = II[QI >> 5] >>> QI % 32 & 255,
            eI = parseInt(WI.charAt(TI >>> 4 & 15) + WI.charAt(15 & TI), 16);
          RI.push(eI)
        }
        return RI
      }(function(II, RI) {
        II[RI >> 5] |= 128 << RI % 32, II[YQ(RI) - 1] = RI;
        for (var sI = 1732584193, WI = -271733879, QI = -1732584194, TI = 271733878, eI = 0; eI < II.length; eI += 16) {
          var gI = sI,
            MI = WI,
            OI = QI,
            lI = TI;
          sI = uQ(sI, WI, QI, TI, II[eI], 7, -680876936), TI = uQ(TI, sI, WI, QI, II[eI + 1], 12, -389564586), QI = uQ(QI, TI, sI, WI, II[eI + 2], 17, 606105819), WI = uQ(WI, QI, TI, sI, II[eI + 3], 22, -1044525330), sI = uQ(sI, WI, QI, TI, II[eI + 4], 7, -176418897), TI = uQ(TI, sI, WI, QI, II[eI + 5], 12, 1200080426), QI = uQ(QI, TI, sI, WI, II[eI + 6], 17, -1473231341), WI = uQ(WI, QI, TI, sI, II[eI + 7], 22, -45705983), sI = uQ(sI, WI, QI, TI, II[eI + 8], 7, 1770035416), TI = uQ(TI, sI, WI, QI, II[eI + 9], 12, -1958414417), QI = uQ(QI, TI, sI, WI, II[eI + 10], 17, -42063), WI = uQ(WI, QI, TI, sI, II[eI + 11], 22, -1990404162), sI = uQ(sI, WI, QI, TI, II[eI + 12], 7, 1804603682), TI = uQ(TI, sI, WI, QI, II[eI + 13], 12, -40341101), QI = uQ(QI, TI, sI, WI, II[eI + 14], 17, -1502002290), sI = NQ(sI, WI = uQ(WI, QI, TI, sI, II[eI + 15], 22, 1236535329), QI, TI, II[eI + 1], 5, -165796510), TI = NQ(TI, sI, WI, QI, II[eI + 6], 9, -1069501632), QI = NQ(QI, TI, sI, WI, II[eI + 11], 14, 643717713), WI = NQ(WI, QI, TI, sI, II[eI], 20, -373897302), sI = NQ(sI, WI, QI, TI, II[eI + 5], 5, -701558691), TI = NQ(TI, sI, WI, QI, II[eI + 10], 9, 38016083), QI = NQ(QI, TI, sI, WI, II[eI + 15], 14, -660478335), WI = NQ(WI, QI, TI, sI, II[eI + 4], 20, -405537848), sI = NQ(sI, WI, QI, TI, II[eI + 9], 5, 568446438), TI = NQ(TI, sI, WI, QI, II[eI + 14], 9, -1019803690), QI = NQ(QI, TI, sI, WI, II[eI + 3], 14, -187363961), WI = NQ(WI, QI, TI, sI, II[eI + 8], 20, 1163531501), sI = NQ(sI, WI, QI, TI, II[eI + 13], 5, -1444681467), TI = NQ(TI, sI, WI, QI, II[eI + 2], 9, -51403784), QI = NQ(QI, TI, sI, WI, II[eI + 7], 14, 1735328473), sI = aQ(sI, WI = NQ(WI, QI, TI, sI, II[eI + 12], 20, -1926607734), QI, TI, II[eI + 5], 4, -378558), TI = aQ(TI, sI, WI, QI, II[eI + 8], 11, -2022574463), QI = aQ(QI, TI, sI, WI, II[eI + 11], 16, 1839030562), WI = aQ(WI, QI, TI, sI, II[eI + 14], 23, -35309556), sI = aQ(sI, WI, QI, TI, II[eI + 1], 4, -1530992060), TI = aQ(TI, sI, WI, QI, II[eI + 4], 11, 1272893353), QI = aQ(QI, TI, sI, WI, II[eI + 7], 16, -155497632), WI = aQ(WI, QI, TI, sI, II[eI + 10], 23, -1094730640), sI = aQ(sI, WI, QI, TI, II[eI + 13], 4, 681279174), TI = aQ(TI, sI, WI, QI, II[eI], 11, -358537222), QI = aQ(QI, TI, sI, WI, II[eI + 3], 16, -722521979), WI = aQ(WI, QI, TI, sI, II[eI + 6], 23, 76029189), sI = aQ(sI, WI, QI, TI, II[eI + 9], 4, -640364487), TI = aQ(TI, sI, WI, QI, II[eI + 12], 11, -421815835), QI = aQ(QI, TI, sI, WI, II[eI + 15], 16, 530742520), sI = oQ(sI, WI = aQ(WI, QI, TI, sI, II[eI + 2], 23, -995338651), QI, TI, II[eI], 6, -198630844), TI = oQ(TI, sI, WI, QI, II[eI + 7], 10, 1126891415), QI = oQ(QI, TI, sI, WI, II[eI + 14], 15, -1416354905), WI = oQ(WI, QI, TI, sI, II[eI + 5], 21, -57434055), sI = oQ(sI, WI, QI, TI, II[eI + 12], 6, 1700485571), TI = oQ(TI, sI, WI, QI, II[eI + 3], 10, -1894986606), QI = oQ(QI, TI, sI, WI, II[eI + 10], 15, -1051523), WI = oQ(WI, QI, TI, sI, II[eI + 1], 21, -2054922799), sI = oQ(sI, WI, QI, TI, II[eI + 8], 6, 1873313359), TI = oQ(TI, sI, WI, QI, II[eI + 15], 10, -30611744), QI = oQ(QI, TI, sI, WI, II[eI + 6], 15, -1560198380), WI = oQ(WI, QI, TI, sI, II[eI + 13], 21, 1309151649), sI = oQ(sI, WI, QI, TI, II[eI + 4], 6, -145523070), TI = oQ(TI, sI, WI, QI, II[eI + 11], 10, -1120210379), QI = oQ(QI, TI, sI, WI, II[eI + 2], 15, 718787259), WI = oQ(WI, QI, TI, sI, II[eI + 9], 21, -343485551), sI = UQ(sI, gI), WI = UQ(WI, MI), QI = UQ(QI, OI), TI = UQ(TI, lI)
        }
        return [sI, WI, QI, TI]
      }(function(II) {
        if (0 === II.length) return [];
        for (var RI = 8 * II.length, sI = new Uint32Array(YQ(RI)), WI = 0; WI < RI; WI += 8) sI[WI >> 5] |= (255 & II[WI / 8]) << WI % 32;
        return sI
      }(II), 8 * II.length))
    }));
    var PQ = new Uint8Array(16);

    function yQ() {
      if (!tQ && !(tQ = "undefined" !== typeof crypto && crypto.getRandomValues && crypto.getRandomValues.bind(crypto) || "undefined" !== typeof msCrypto && "function" === typeof msCrypto.getRandomValues && msCrypto.getRandomValues.bind(msCrypto))) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
      return tQ(PQ)
    }

    function hQ(II, RI, sI) {
      var WI = (II = II || {}).random || (II.rng || yQ)();
      if (WI[6] = 15 & WI[6] | 64, WI[8] = 63 & WI[8] | 128, RI) {
        sI = sI || 0;
        for (var QI = 0; QI < 16; ++QI) RI[sI + QI] = WI[QI];
        return RI
      }
      return BQ(WI)
    }

    function IT(II, RI, sI, WI) {
      switch (II) {
        case 0:
          return RI & sI ^ ~RI & WI;
        case 1:
        case 3:
          return RI ^ sI ^ WI;
        case 2:
          return RI & sI ^ RI & WI ^ sI & WI
      }
    }

    function RT(II, RI) {
      return II << RI | II >>> 32 - RI
    }
    fQ("v5", 80, (function(II) {
      var RI = [1518500249, 1859775393, 2400959708, 3395469782],
        sI = [1732584193, 4023233417, 2562383102, 271733878, 3285377520];
      if ("string" === typeof II) {
        var WI = unescape(encodeURIComponent(II));
        II = [];
        for (var QI = 0; QI < WI.length; ++QI) II.push(WI.charCodeAt(QI))
      } else Array.isArray(II) || (II = Array.prototype.slice.call(II));
      II.push(128);
      for (var TI = II.length / 4 + 2, eI = Math.ceil(TI / 16), gI = new Array(eI), MI = 0; MI < eI; ++MI) {
        for (var OI = new Uint32Array(16), lI = 0; lI < 16; ++lI) OI[lI] = II[64 * MI + 4 * lI] << 24 | II[64 * MI + 4 * lI + 1] << 16 | II[64 * MI + 4 * lI + 2] << 8 | II[64 * MI + 4 * lI + 3];
        gI[MI] = OI
      }
      gI[eI - 1][14] = 8 * (II.length - 1) / Math.pow(2, 32), gI[eI - 1][14] = Math.floor(gI[eI - 1][14]), gI[eI - 1][15] = 8 * (II.length - 1) & 4294967295;
      for (var AI = 0; AI < eI; ++AI) {
        for (var cI = new Uint32Array(80), zI = 0; zI < 16; ++zI) cI[zI] = gI[AI][zI];
        for (var JI = 16; JI < 80; ++JI) cI[JI] = RT(cI[JI - 3] ^ cI[JI - 8] ^ cI[JI - 14] ^ cI[JI - 16], 1);
        for (var qI = sI[0], XI = sI[1], wI = sI[2], EI = sI[3], kI = sI[4], bI = 0; bI < 80; ++bI) {
          var xI = Math.floor(bI / 20),
            SI = RT(qI, 5) + IT(xI, XI, wI, EI) + kI + RI[xI] + cI[bI] >>> 0;
          kI = EI, EI = wI, wI = RT(XI, 30) >>> 0, XI = qI, qI = SI
        }
        sI[0] = sI[0] + qI >>> 0, sI[1] = sI[1] + XI >>> 0, sI[2] = sI[2] + wI >>> 0, sI[3] = sI[3] + EI >>> 0, sI[4] = sI[4] + kI >>> 0
      }
      return [sI[0] >> 24 & 255, sI[0] >> 16 & 255, sI[0] >> 8 & 255, 255 & sI[0], sI[1] >> 24 & 255, sI[1] >> 16 & 255, sI[1] >> 8 & 255, 255 & sI[1], sI[2] >> 24 & 255, sI[2] >> 16 & 255, sI[2] >> 8 & 255, 255 & sI[2], sI[3] >> 24 & 255, sI[3] >> 16 & 255, sI[3] >> 8 & 255, 255 & sI[3], sI[4] >> 24 & 255, sI[4] >> 16 & 255, sI[4] >> 8 & 255, 255 & sI[4]]
    }));
    class sT extends Error {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(RI), this.code = II, this.message = RI, this.name = "Discord SDK Error"
      }
    }
    const WT = ["log", "warn", "debug", "info", "error"];
    var QT;
    ! function(II) {
      II[II.HANDSHAKE = 0] = "HANDSHAKE", II[II.FRAME = 1] = "FRAME", II[II.CLOSE = 2] = "CLOSE", II[II.HELLO = 3] = "HELLO"
    }(QT || (QT = {}));
    const TT = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class eT {
      getTransfer(II) {
        var RI;
        switch (II.cmd) {
          case Ps.SUBSCRIBE:
          case Ps.UNSUBSCRIBE:
            return;
          default:
            return null !== (RI = II.transfer) && void 0 !== RI ? RI : void 0
        }
      }
      constructor(II, RI) {
        var sI;
        if (this.eventBus = new OI, this.source = null, this.sourceOrigin = "", this.pendingCommands = new Map, this.sendCommand = II => {
            var RI;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const sI = hQ();
            null === (RI = this.source) || void 0 === RI || RI.postMessage([QT.FRAME, Object.assign(Object.assign({}, II), {
              nonce: sI
            })], this.sourceOrigin, this.getTransfer(II));
            return new Promise(((II, RI) => {
              this.pendingCommands.set(sI, {
                resolve: II,
                reject: RI
              })
            }))
          }, this.commands = (sI = this.sendCommand, {
            authenticate: qQ(sI),
            authorize: XQ(sI),
            captureLog: wQ(sI),
            encourageHardwareAcceleration: EQ(sI),
            getChannel: CQ(sI),
            getChannelPermissions: xQ(sI),
            getEntitlements: kQ(sI),
            getPlatformBehaviors: SQ(sI),
            getSkus: bQ(sI),
            openExternalLink: HQ(sI),
            openInviteDialog: pQ(sI),
            openShareMomentDialog: vQ(sI),
            setActivity: KQ(sI),
            setConfig: rQ(sI),
            setOrientationLockState: jQ(sI),
            startPurchase: nQ(sI),
            userSettingsGetLocale: ZQ(sI),
            initiateImageUpload: LQ(sI),
            getInstanceConnectedParticipants: FQ(sI)
          }), this.handleMessage = II => {
            if (!TT.has(II.origin)) return;
            const RI = II.data;
            if (!Array.isArray(RI)) return;
            const [sI, WI] = RI;
            switch (sI) {
              case QT.HELLO:
                return;
              case QT.CLOSE:
                return this.handleClose(WI);
              case QT.HANDSHAKE:
                return this.handleHandshake();
              case QT.FRAME:
                return this.handleFrame(WI);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = II, this.configuration = null !== RI && void 0 !== RI ? RI : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.platform = ms.DESKTOP, this.guildId = null, void(this.channelId = null);
        const WI = new URLSearchParams(this._getSearch()),
          QI = WI.get("frame_id");
        if (!QI) throw new Error("frame_id query param is not defined");
        this.frameId = QI;
        const TI = WI.get("instance_id");
        if (!TI) throw new Error("instance_id query param is not defined");
        this.instanceId = TI;
        const eI = WI.get("platform");
        if (!eI) throw new Error("platform query param is not defined");
        if (eI !== ms.DESKTOP && eI !== ms.MOBILE) throw new Error(`Invalid query param "platform" of "${eI}". Valid values are "${ms.DESKTOP}" or "${ms.MOBILE}"`);
        this.platform = eI, this.guildId = WI.get("guild_id"), this.channelId = WI.get("channel_id"), [this.source, this.sourceOrigin] = function() {
          var II;
          return [null !== (II = window.parent.opener) && void 0 !== II ? II : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(II, RI) {
        var sI;
        window.removeEventListener("message", this.handleMessage);
        const WI = hQ();
        null === (sI = this.source) || void 0 === sI || sI.postMessage([QT.CLOSE, {
          code: II,
          message: RI,
          nonce: WI
        }], this.sourceOrigin)
      }
      async subscribe(II, RI) {
        for (var sI = arguments.length, WI = new Array(sI > 2 ? sI - 2 : 0), QI = 2; QI < sI; QI++) WI[QI - 2] = arguments[QI];
        const [TI] = WI, eI = this.eventBus.listenerCount(II), gI = this.eventBus.on(II, RI);
        return Object.values(iW).includes(II) && II !== iW.READY && 0 === eI && await this.sendCommand({
          cmd: Ps.SUBSCRIBE,
          args: TI,
          evt: II
        }), gI
      }
      async unsubscribe(II, RI) {
        for (var sI = arguments.length, WI = new Array(sI > 2 ? sI - 2 : 0), QI = 2; QI < sI; QI++) WI[QI - 2] = arguments[QI];
        const [TI] = WI;
        return II !== iW.READY && 1 === this.eventBus.listenerCount(II) && await this.sendCommand({
          cmd: Ps.UNSUBSCRIBE,
          evt: II,
          args: TI
        }), this.eventBus.off(II, RI)
      }
      async ready() {
        this.isReady || await new Promise((II => {
          this.eventBus.once(iW.READY, II)
        }))
      }
      handshake() {
        var II;
        null === (II = this.source) || void 0 === II || II.postMessage([QT.HANDSHAKE, {
          v: 1,
          encoding: "json",
          client_id: this.clientId,
          frame_id: this.frameId
        }], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(iW.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const II = (II, RI) => {
          this.commands.captureLog({
            level: II,
            message: RI
          })
        };
        WT.forEach((RI => {
          ! function(II, RI, sI) {
            const WI = II[RI],
              QI = II;
            WI && (II[RI] = function() {
              const II = [].slice.call(arguments),
                TI = "" + II.join(" ");
              sI(RI, TI), WI.apply(QI, II)
            })
          }(console, RI, II)
        }))
      }
      handleClose(II) {
        lQ.parse(II)
      }
      handleHandshake() {}
      handleFrame(II) {
        var RI, sI;
        let WI;
        try {
          WI = cQ(II)
        } catch (QI) {
          return console.error("Failed to parse", II), void console.error(QI)
        }
        if ("DISPATCH" === WI.cmd) this.eventBus.emit(WI.evt, WI.data);
        else {
          if (WI.evt === FW) {
            if (null != WI.nonce) return null === (RI = this.pendingCommands.get(WI.nonce)) || void 0 === RI || RI.reject(WI.data), void this.pendingCommands.delete(WI.nonce);
            this.eventBus.emit("error", new sT(WI.data.code, WI.data.message))
          }
          if (null == WI.nonce) return void console.error("Missing nonce", II);
          null === (sI = this.pendingCommands.get(WI.nonce)) || void 0 === sI || sI.resolve(WI), this.pendingCommands.delete(WI.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var gT, MT = 1e9,
      OT = !0,
      lT = "[DecimalError] ",
      AT = lT + "Invalid argument: ",
      cT = lT + "Exponent out of range: ",
      zT = Math.floor,
      JT = Math.pow,
      qT = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      XT = 1e7,
      wT = 9007199254740991,
      ET = zT(1286742750677284.5),
      kT = {};

    function bT(II, RI) {
      var sI, WI, QI, TI, eI, gI, MI, OI, lI = II.constructor,
        AI = lI.precision;
      if (!II.s || !RI.s) return RI.s || (RI = new lI(II)), OT ? nT(RI, AI) : RI;
      if (MI = II.d, OI = RI.d, eI = II.e, QI = RI.e, MI = MI.slice(), TI = eI - QI) {
        for (TI < 0 ? (WI = MI, TI = -TI, gI = OI.length) : (WI = OI, QI = eI, gI = MI.length), TI > (gI = (eI = Math.ceil(AI / 7)) > gI ? eI + 1 : gI + 1) && (TI = gI, WI.length = 1), WI.reverse(); TI--;) WI.push(0);
        WI.reverse()
      }
      for ((gI = MI.length) - (TI = OI.length) < 0 && (TI = gI, WI = OI, OI = MI, MI = WI), sI = 0; TI;) sI = (MI[--TI] = MI[TI] + OI[TI] + sI) / XT | 0, MI[TI] %= XT;
      for (sI && (MI.unshift(sI), ++QI), gI = MI.length; 0 == MI[--gI];) MI.pop();
      return RI.d = MI, RI.e = QI, OT ? nT(RI, AI) : RI
    }

    function xT(II, RI, sI) {
      if (II !== ~~II || II < RI || II > sI) throw Error(AT + II)
    }

    function ST(II) {
      var RI, sI, WI, QI = II.length - 1,
        TI = "",
        eI = II[0];
      if (QI > 0) {
        for (TI += eI, RI = 1; RI < QI; RI++)(sI = 7 - (WI = II[RI] + "").length) && (TI += rT(sI)), TI += WI;
        (sI = 7 - (WI = (eI = II[RI]) + "").length) && (TI += rT(sI))
      } else if (0 === eI) return "0";
      for (; eI % 10 === 0;) eI /= 10;
      return TI + eI
    }
    kT.absoluteValue = kT.abs = function() {
      var II = new this.constructor(this);
      return II.s && (II.s = 1), II
    }, kT.comparedTo = kT.cmp = function(II) {
      var RI, sI, WI, QI, TI = this;
      if (II = new TI.constructor(II), TI.s !== II.s) return TI.s || -II.s;
      if (TI.e !== II.e) return TI.e > II.e ^ TI.s < 0 ? 1 : -1;
      for (RI = 0, sI = (WI = TI.d.length) < (QI = II.d.length) ? WI : QI; RI < sI; ++RI)
        if (TI.d[RI] !== II.d[RI]) return TI.d[RI] > II.d[RI] ^ TI.s < 0 ? 1 : -1;
      return WI === QI ? 0 : WI > QI ^ TI.s < 0 ? 1 : -1
    }, kT.decimalPlaces = kT.dp = function() {
      var II = this,
        RI = II.d.length - 1,
        sI = 7 * (RI - II.e);
      if (RI = II.d[RI])
        for (; RI % 10 == 0; RI /= 10) sI--;
      return sI < 0 ? 0 : sI
    }, kT.dividedBy = kT.div = function(II) {
      return HT(this, new this.constructor(II))
    }, kT.dividedToIntegerBy = kT.idiv = function(II) {
      var RI = this.constructor;
      return nT(HT(this, new RI(II), 0, 1), RI.precision)
    }, kT.equals = kT.eq = function(II) {
      return !this.cmp(II)
    }, kT.exponent = function() {
      return vT(this)
    }, kT.greaterThan = kT.gt = function(II) {
      return this.cmp(II) > 0
    }, kT.greaterThanOrEqualTo = kT.gte = function(II) {
      return this.cmp(II) >= 0
    }, kT.isInteger = kT.isint = function() {
      return this.e > this.d.length - 2
    }, kT.isNegative = kT.isneg = function() {
      return this.s < 0
    }, kT.isPositive = kT.ispos = function() {
      return this.s > 0
    }, kT.isZero = function() {
      return 0 === this.s
    }, kT.lessThan = kT.lt = function(II) {
      return this.cmp(II) < 0
    }, kT.lessThanOrEqualTo = kT.lte = function(II) {
      return this.cmp(II) < 1
    }, kT.logarithm = kT.log = function(II) {
      var RI, sI = this,
        WI = sI.constructor,
        QI = WI.precision,
        TI = QI + 5;
      if (void 0 === II) II = new WI(10);
      else if ((II = new WI(II)).s < 1 || II.eq(gT)) throw Error(lT + "NaN");
      if (sI.s < 1) throw Error(lT + (sI.s ? "NaN" : "-Infinity"));
      return sI.eq(gT) ? new WI(0) : (OT = !1, RI = HT(dT(sI, TI), dT(II, TI), TI), OT = !0, nT(RI, QI))
    }, kT.minus = kT.sub = function(II) {
      var RI = this;
      return II = new RI.constructor(II), RI.s == II.s ? ZT(RI, II) : bT(RI, (II.s = -II.s, II))
    }, kT.modulo = kT.mod = function(II) {
      var RI, sI = this,
        WI = sI.constructor,
        QI = WI.precision;
      if (!(II = new WI(II)).s) throw Error(lT + "NaN");
      return sI.s ? (OT = !1, RI = HT(sI, II, 0, 1).times(II), OT = !0, sI.minus(RI)) : nT(new WI(sI), QI)
    }, kT.naturalExponential = kT.exp = function() {
      return pT(this)
    }, kT.naturalLogarithm = kT.ln = function() {
      return dT(this)
    }, kT.negated = kT.neg = function() {
      var II = new this.constructor(this);
      return II.s = -II.s || 0, II
    }, kT.plus = kT.add = function(II) {
      var RI = this;
      return II = new RI.constructor(II), RI.s == II.s ? bT(RI, II) : ZT(RI, (II.s = -II.s, II))
    }, kT.precision = kT.sd = function(II) {
      var RI, sI, WI, QI = this;
      if (void 0 !== II && II !== !!II && 1 !== II && 0 !== II) throw Error(AT + II);
      if (RI = vT(QI) + 1, sI = 7 * (WI = QI.d.length - 1) + 1, WI = QI.d[WI]) {
        for (; WI % 10 == 0; WI /= 10) sI--;
        for (WI = QI.d[0]; WI >= 10; WI /= 10) sI++
      }
      return II && RI > sI ? RI : sI
    }, kT.squareRoot = kT.sqrt = function() {
      var II, RI, sI, WI, QI, TI, eI, gI = this,
        MI = gI.constructor;
      if (gI.s < 1) {
        if (!gI.s) return new MI(0);
        throw Error(lT + "NaN")
      }
      for (II = vT(gI), OT = !1, 0 == (QI = Math.sqrt(+gI)) || QI == 1 / 0 ? (((RI = ST(gI.d)).length + II) % 2 == 0 && (RI += "0"), QI = Math.sqrt(RI), II = zT((II + 1) / 2) - (II < 0 || II % 2), WI = new MI(RI = QI == 1 / 0 ? "1e" + II : (RI = QI.toExponential()).slice(0, RI.indexOf("e") + 1) + II)) : WI = new MI(QI.toString()), QI = eI = (sI = MI.precision) + 3;;)
        if (WI = (TI = WI).plus(HT(gI, TI, eI + 2)).times(.5), ST(TI.d).slice(0, eI) === (RI = ST(WI.d)).slice(0, eI)) {
          if (RI = RI.slice(eI - 3, eI + 1), QI == eI && "4999" == RI) {
            if (nT(TI, sI + 1, 0), TI.times(TI).eq(gI)) {
              WI = TI;
              break
            }
          } else if ("9999" != RI) break;
          eI += 4
        } return OT = !0, nT(WI, sI)
    }, kT.times = kT.mul = function(II) {
      var RI, sI, WI, QI, TI, eI, gI, MI, OI, lI = this,
        AI = lI.constructor,
        cI = lI.d,
        zI = (II = new AI(II)).d;
      if (!lI.s || !II.s) return new AI(0);
      for (II.s *= lI.s, sI = lI.e + II.e, (MI = cI.length) < (OI = zI.length) && (TI = cI, cI = zI, zI = TI, eI = MI, MI = OI, OI = eI), TI = [], WI = eI = MI + OI; WI--;) TI.push(0);
      for (WI = OI; --WI >= 0;) {
        for (RI = 0, QI = MI + WI; QI > WI;) gI = TI[QI] + zI[WI] * cI[QI - WI - 1] + RI, TI[QI--] = gI % XT | 0, RI = gI / XT | 0;
        TI[QI] = (TI[QI] + RI) % XT | 0
      }
      for (; !TI[--eI];) TI.pop();
      return RI ? ++sI : TI.shift(), II.d = TI, II.e = sI, OT ? nT(II, AI.precision) : II
    }, kT.toDecimalPlaces = kT.todp = function(II, RI) {
      var sI = this,
        WI = sI.constructor;
      return sI = new WI(sI), void 0 === II ? sI : (xT(II, 0, MT), void 0 === RI ? RI = WI.rounding : xT(RI, 0, 8), nT(sI, II + vT(sI) + 1, RI))
    }, kT.toExponential = function(II, RI) {
      var sI, WI = this,
        QI = WI.constructor;
      return void 0 === II ? sI = LT(WI, !0) : (xT(II, 0, MT), void 0 === RI ? RI = QI.rounding : xT(RI, 0, 8), sI = LT(WI = nT(new QI(WI), II + 1, RI), !0, II + 1)), sI
    }, kT.toFixed = function(II, RI) {
      var sI, WI, QI = this,
        TI = QI.constructor;
      return void 0 === II ? LT(QI) : (xT(II, 0, MT), void 0 === RI ? RI = TI.rounding : xT(RI, 0, 8), sI = LT((WI = nT(new TI(QI), II + vT(QI) + 1, RI)).abs(), !1, II + vT(WI) + 1), QI.isneg() && !QI.isZero() ? "-" + sI : sI)
    }, kT.toInteger = kT.toint = function() {
      var II = this,
        RI = II.constructor;
      return nT(new RI(II), vT(II) + 1, RI.rounding)
    }, kT.toNumber = function() {
      return +this
    }, kT.toPower = kT.pow = function(II) {
      var RI, sI, WI, QI, TI, eI, gI = this,
        MI = gI.constructor,
        OI = +(II = new MI(II));
      if (!II.s) return new MI(gT);
      if (!(gI = new MI(gI)).s) {
        if (II.s < 1) throw Error(lT + "Infinity");
        return gI
      }
      if (gI.eq(gT)) return gI;
      if (WI = MI.precision, II.eq(gT)) return nT(gI, WI);
      if (eI = (RI = II.e) >= (sI = II.d.length - 1), TI = gI.s, eI) {
        if ((sI = OI < 0 ? -OI : OI) <= wT) {
          for (QI = new MI(gT), RI = Math.ceil(WI / 7 + 4), OT = !1; sI % 2 && CT((QI = QI.times(gI)).d, RI), 0 !== (sI = zT(sI / 2));) CT((gI = gI.times(gI)).d, RI);
          return OT = !0, II.s < 0 ? new MI(gT).div(QI) : nT(QI, WI)
        }
      } else if (TI < 0) throw Error(lT + "NaN");
      return TI = TI < 0 && 1 & II.d[Math.max(RI, sI)] ? -1 : 1, gI.s = 1, OT = !1, QI = II.times(dT(gI, WI + 12)), OT = !0, (QI = pT(QI)).s = TI, QI
    }, kT.toPrecision = function(II, RI) {
      var sI, WI, QI = this,
        TI = QI.constructor;
      return void 0 === II ? WI = LT(QI, (sI = vT(QI)) <= TI.toExpNeg || sI >= TI.toExpPos) : (xT(II, 1, MT), void 0 === RI ? RI = TI.rounding : xT(RI, 0, 8), WI = LT(QI = nT(new TI(QI), II, RI), II <= (sI = vT(QI)) || sI <= TI.toExpNeg, II)), WI
    }, kT.toSignificantDigits = kT.tosd = function(II, RI) {
      var sI = this.constructor;
      return void 0 === II ? (II = sI.precision, RI = sI.rounding) : (xT(II, 1, MT), void 0 === RI ? RI = sI.rounding : xT(RI, 0, 8)), nT(new sI(this), II, RI)
    }, kT.toString = kT.valueOf = kT.val = kT.toJSON = kT[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var II = this,
        RI = vT(II),
        sI = II.constructor;
      return LT(II, RI <= sI.toExpNeg || RI >= sI.toExpPos)
    };
    var HT = function() {
      function II(II, RI) {
        var sI, WI = 0,
          QI = II.length;
        for (II = II.slice(); QI--;) sI = II[QI] * RI + WI, II[QI] = sI % XT | 0, WI = sI / XT | 0;
        return WI && II.unshift(WI), II
      }

      function RI(II, RI, sI, WI) {
        var QI, TI;
        if (sI != WI) TI = sI > WI ? 1 : -1;
        else
          for (QI = TI = 0; QI < sI; QI++)
            if (II[QI] != RI[QI]) {
              TI = II[QI] > RI[QI] ? 1 : -1;
              break
            } return TI
      }

      function sI(II, RI, sI) {
        for (var WI = 0; sI--;) II[sI] -= WI, WI = II[sI] < RI[sI] ? 1 : 0, II[sI] = WI * XT + II[sI] - RI[sI];
        for (; !II[0] && II.length > 1;) II.shift()
      }
      return function(WI, QI, TI, eI) {
        var gI, MI, OI, lI, AI, cI, zI, JI, qI, XI, wI, EI, kI, bI, xI, SI, HI, pI, vI = WI.constructor,
          KI = WI.s == QI.s ? 1 : -1,
          rI = WI.d,
          dI = QI.d;
        if (!WI.s) return new vI(WI);
        if (!QI.s) throw Error(lT + "Division by zero");
        for (MI = WI.e - QI.e, HI = dI.length, xI = rI.length, JI = (zI = new vI(KI)).d = [], OI = 0; dI[OI] == (rI[OI] || 0);) ++OI;
        if (dI[OI] > (rI[OI] || 0) && --MI, (EI = null == TI ? TI = vI.precision : eI ? TI + (vT(WI) - vT(QI)) + 1 : TI) < 0) return new vI(0);
        if (EI = EI / 7 + 2 | 0, OI = 0, 1 == HI)
          for (lI = 0, dI = dI[0], EI++;
            (OI < xI || lI) && EI--; OI++) kI = lI * XT + (rI[OI] || 0), JI[OI] = kI / dI | 0, lI = kI % dI | 0;
        else {
          for ((lI = XT / (dI[0] + 1) | 0) > 1 && (dI = II(dI, lI), rI = II(rI, lI), HI = dI.length, xI = rI.length), bI = HI, XI = (qI = rI.slice(0, HI)).length; XI < HI;) qI[XI++] = 0;
          (pI = dI.slice()).unshift(0), SI = dI[0], dI[1] >= XT / 2 && ++SI;
          do {
            lI = 0, (gI = RI(dI, qI, HI, XI)) < 0 ? (wI = qI[0], HI != XI && (wI = wI * XT + (qI[1] || 0)), (lI = wI / SI | 0) > 1 ? (lI >= XT && (lI = XT - 1), 1 == (gI = RI(AI = II(dI, lI), qI, cI = AI.length, XI = qI.length)) && (lI--, sI(AI, HI < cI ? pI : dI, cI))) : (0 == lI && (gI = lI = 1), AI = dI.slice()), (cI = AI.length) < XI && AI.unshift(0), sI(qI, AI, XI), -1 == gI && (gI = RI(dI, qI, HI, XI = qI.length)) < 1 && (lI++, sI(qI, HI < XI ? pI : dI, XI)), XI = qI.length) : 0 === gI && (lI++, qI = [0]), JI[OI++] = lI, gI && qI[0] ? qI[XI++] = rI[bI] || 0 : (qI = [rI[bI]], XI = 1)
          } while ((bI++ < xI || void 0 !== qI[0]) && EI--)
        }
        return JI[0] || JI.shift(), zI.e = MI, nT(zI, eI ? TI + vT(zI) + 1 : TI)
      }
    }();

    function pT(II, RI) {
      var sI, WI, QI, TI, eI, gI = 0,
        MI = 0,
        OI = II.constructor,
        lI = OI.precision;
      if (vT(II) > 16) throw Error(cT + vT(II));
      if (!II.s) return new OI(gT);
      for (null == RI ? (OT = !1, eI = lI) : eI = RI, TI = new OI(.03125); II.abs().gte(.1);) II = II.times(TI), MI += 5;
      for (eI += Math.log(JT(2, MI)) / Math.LN10 * 2 + 5 | 0, sI = WI = QI = new OI(gT), OI.precision = eI;;) {
        if (WI = nT(WI.times(II), eI), sI = sI.times(++gI), ST((TI = QI.plus(HT(WI, sI, eI))).d).slice(0, eI) === ST(QI.d).slice(0, eI)) {
          for (; MI--;) QI = nT(QI.times(QI), eI);
          return OI.precision = lI, null == RI ? (OT = !0, nT(QI, lI)) : QI
        }
        QI = TI
      }
    }

    function vT(II) {
      for (var RI = 7 * II.e, sI = II.d[0]; sI >= 10; sI /= 10) RI++;
      return RI
    }

    function KT(II, RI, sI) {
      if (RI > II.LN10.sd()) throw OT = !0, sI && (II.precision = sI), Error(lT + "LN10 precision limit exceeded");
      return nT(new II(II.LN10), RI)
    }

    function rT(II) {
      for (var RI = ""; II--;) RI += "0";
      return RI
    }

    function dT(II, RI) {
      var sI, WI, QI, TI, eI, gI, MI, OI, lI, AI = 1,
        cI = II,
        zI = cI.d,
        JI = cI.constructor,
        qI = JI.precision;
      if (cI.s < 1) throw Error(lT + (cI.s ? "NaN" : "-Infinity"));
      if (cI.eq(gT)) return new JI(0);
      if (null == RI ? (OT = !1, OI = qI) : OI = RI, cI.eq(10)) return null == RI && (OT = !0), KT(JI, OI);
      if (OI += 10, JI.precision = OI, WI = (sI = ST(zI)).charAt(0), TI = vT(cI), !(Math.abs(TI) < 15e14)) return MI = KT(JI, OI + 2, qI).times(TI + ""), cI = dT(new JI(WI + "." + sI.slice(1)), OI - 10).plus(MI), JI.precision = qI, null == RI ? (OT = !0, nT(cI, qI)) : cI;
      for (; WI < 7 && 1 != WI || 1 == WI && sI.charAt(1) > 3;) WI = (sI = ST((cI = cI.times(II)).d)).charAt(0), AI++;
      for (TI = vT(cI), WI > 1 ? (cI = new JI("0." + sI), TI++) : cI = new JI(WI + "." + sI.slice(1)), gI = eI = cI = HT(cI.minus(gT), cI.plus(gT), OI), lI = nT(cI.times(cI), OI), QI = 3;;) {
        if (eI = nT(eI.times(lI), OI), ST((MI = gI.plus(HT(eI, new JI(QI), OI))).d).slice(0, OI) === ST(gI.d).slice(0, OI)) return gI = gI.times(2), 0 !== TI && (gI = gI.plus(KT(JI, OI + 2, qI).times(TI + ""))), gI = HT(gI, new JI(AI), OI), JI.precision = qI, null == RI ? (OT = !0, nT(gI, qI)) : gI;
        gI = MI, QI += 2
      }
    }

    function jT(II, RI) {
      var sI, WI, QI;
      for ((sI = RI.indexOf(".")) > -1 && (RI = RI.replace(".", "")), (WI = RI.search(/e/i)) > 0 ? (sI < 0 && (sI = WI), sI += +RI.slice(WI + 1), RI = RI.substring(0, WI)) : sI < 0 && (sI = RI.length), WI = 0; 48 === RI.charCodeAt(WI);) ++WI;
      for (QI = RI.length; 48 === RI.charCodeAt(QI - 1);) --QI;
      if (RI = RI.slice(WI, QI)) {
        if (QI -= WI, sI = sI - WI - 1, II.e = zT(sI / 7), II.d = [], WI = (sI + 1) % 7, sI < 0 && (WI += 7), WI < QI) {
          for (WI && II.d.push(+RI.slice(0, WI)), QI -= 7; WI < QI;) II.d.push(+RI.slice(WI, WI += 7));
          WI = 7 - (RI = RI.slice(WI)).length
        } else WI -= QI;
        for (; WI--;) RI += "0";
        if (II.d.push(+RI), OT && (II.e > ET || II.e < -ET)) throw Error(cT + sI)
      } else II.s = 0, II.e = 0, II.d = [0];
      return II
    }

    function nT(II, RI, sI) {
      var WI, QI, TI, eI, gI, MI, OI, lI, AI = II.d;
      for (eI = 1, TI = AI[0]; TI >= 10; TI /= 10) eI++;
      if ((WI = RI - eI) < 0) WI += 7, QI = RI, OI = AI[lI = 0];
      else {
        if ((lI = Math.ceil((WI + 1) / 7)) >= (TI = AI.length)) return II;
        for (OI = TI = AI[lI], eI = 1; TI >= 10; TI /= 10) eI++;
        QI = (WI %= 7) - 7 + eI
      }
      if (void 0 !== sI && (gI = OI / (TI = JT(10, eI - QI - 1)) % 10 | 0, MI = RI < 0 || void 0 !== AI[lI + 1] || OI % TI, MI = sI < 4 ? (gI || MI) && (0 == sI || sI == (II.s < 0 ? 3 : 2)) : gI > 5 || 5 == gI && (4 == sI || MI || 6 == sI && (WI > 0 ? QI > 0 ? OI / JT(10, eI - QI) : 0 : AI[lI - 1]) % 10 & 1 || sI == (II.s < 0 ? 8 : 7))), RI < 1 || !AI[0]) return MI ? (TI = vT(II), AI.length = 1, RI = RI - TI - 1, AI[0] = JT(10, (7 - RI % 7) % 7), II.e = zT(-RI / 7) || 0) : (AI.length = 1, AI[0] = II.e = II.s = 0), II;
      if (0 == WI ? (AI.length = lI, TI = 1, lI--) : (AI.length = lI + 1, TI = JT(10, 7 - WI), AI[lI] = QI > 0 ? (OI / JT(10, eI - QI) % JT(10, QI) | 0) * TI : 0), MI)
        for (;;) {
          if (0 == lI) {
            (AI[0] += TI) == XT && (AI[0] = 1, ++II.e);
            break
          }
          if (AI[lI] += TI, AI[lI] != XT) break;
          AI[lI--] = 0, TI = 1
        }
      for (WI = AI.length; 0 === AI[--WI];) AI.pop();
      if (OT && (II.e > ET || II.e < -ET)) throw Error(cT + vT(II));
      return II
    }

    function ZT(II, RI) {
      var sI, WI, QI, TI, eI, gI, MI, OI, lI, AI, cI = II.constructor,
        zI = cI.precision;
      if (!II.s || !RI.s) return RI.s ? RI.s = -RI.s : RI = new cI(II), OT ? nT(RI, zI) : RI;
      if (MI = II.d, AI = RI.d, WI = RI.e, OI = II.e, MI = MI.slice(), eI = OI - WI) {
        for ((lI = eI < 0) ? (sI = MI, eI = -eI, gI = AI.length) : (sI = AI, WI = OI, gI = MI.length), eI > (QI = Math.max(Math.ceil(zI / 7), gI) + 2) && (eI = QI, sI.length = 1), sI.reverse(), QI = eI; QI--;) sI.push(0);
        sI.reverse()
      } else {
        for ((lI = (QI = MI.length) < (gI = AI.length)) && (gI = QI), QI = 0; QI < gI; QI++)
          if (MI[QI] != AI[QI]) {
            lI = MI[QI] < AI[QI];
            break
          } eI = 0
      }
      for (lI && (sI = MI, MI = AI, AI = sI, RI.s = -RI.s), gI = MI.length, QI = AI.length - gI; QI > 0; --QI) MI[gI++] = 0;
      for (QI = AI.length; QI > eI;) {
        if (MI[--QI] < AI[QI]) {
          for (TI = QI; TI && 0 === MI[--TI];) MI[TI] = XT - 1;
          --MI[TI], MI[QI] += XT
        }
        MI[QI] -= AI[QI]
      }
      for (; 0 === MI[--gI];) MI.pop();
      for (; 0 === MI[0]; MI.shift()) --WI;
      return MI[0] ? (RI.d = MI, RI.e = WI, OT ? nT(RI, zI) : RI) : new cI(0)
    }

    function LT(II, RI, sI) {
      var WI, QI = vT(II),
        TI = ST(II.d),
        eI = TI.length;
      return RI ? (sI && (WI = sI - eI) > 0 ? TI = TI.charAt(0) + "." + TI.slice(1) + rT(WI) : eI > 1 && (TI = TI.charAt(0) + "." + TI.slice(1)), TI = TI + (QI < 0 ? "e" : "e+") + QI) : QI < 0 ? (TI = "0." + rT(-QI - 1) + TI, sI && (WI = sI - eI) > 0 && (TI += rT(WI))) : QI >= eI ? (TI += rT(QI + 1 - eI), sI && (WI = sI - QI - 1) > 0 && (TI = TI + "." + rT(WI))) : ((WI = QI + 1) < eI && (TI = TI.slice(0, WI) + "." + TI.slice(WI)), sI && (WI = sI - eI) > 0 && (QI + 1 === eI && (TI += "."), TI += rT(WI))), II.s < 0 ? "-" + TI : TI
    }

    function CT(II, RI) {
      if (II.length > RI) return II.length = RI, !0
    }

    function FT(II) {
      if (!II || "object" !== typeof II) throw Error(lT + "Object expected");
      var RI, sI, WI, QI = ["precision", 1, MT, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (RI = 0; RI < QI.length; RI += 3)
        if (void 0 !== (WI = II[sI = QI[RI]])) {
          if (!(zT(WI) === WI && WI >= QI[RI + 1] && WI <= QI[RI + 2])) throw Error(AT + sI + ": " + WI);
          this[sI] = WI
        } if (void 0 !== (WI = II[sI = "LN10"])) {
        if (WI != Math.LN10) throw Error(AT + sI + ": " + WI);
        this[sI] = new this(WI)
      }
      return this
    }
    var iT = function II(RI) {
      var sI, WI, QI;

      function TI(II) {
        var RI = this;
        if (!(RI instanceof TI)) return new TI(II);
        if (RI.constructor = TI, II instanceof TI) return RI.s = II.s, RI.e = II.e, void(RI.d = (II = II.d) ? II.slice() : II);
        if ("number" === typeof II) {
          if (0 * II !== 0) throw Error(AT + II);
          if (II > 0) RI.s = 1;
          else {
            if (!(II < 0)) return RI.s = 0, RI.e = 0, void(RI.d = [0]);
            II = -II, RI.s = -1
          }
          return II === ~~II && II < 1e7 ? (RI.e = 0, void(RI.d = [II])) : jT(RI, II.toString())
        }
        if ("string" !== typeof II) throw Error(AT + II);
        if (45 === II.charCodeAt(0) ? (II = II.slice(1), RI.s = -1) : RI.s = 1, !qT.test(II)) throw Error(AT + II);
        jT(RI, II)
      }
      if (TI.prototype = kT, TI.ROUND_UP = 0, TI.ROUND_DOWN = 1, TI.ROUND_CEIL = 2, TI.ROUND_FLOOR = 3, TI.ROUND_HALF_UP = 4, TI.ROUND_HALF_DOWN = 5, TI.ROUND_HALF_EVEN = 6, TI.ROUND_HALF_CEIL = 7, TI.ROUND_HALF_FLOOR = 8, TI.clone = II, TI.config = TI.set = FT, void 0 === RI && (RI = {}), RI)
        for (QI = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], sI = 0; sI < QI.length;) RI.hasOwnProperty(WI = QI[sI++]) || (RI[WI] = this[WI]);
      return TI.config(RI), TI
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    gT = new iT(1);
    var mT;
    ! function(II) {
      II.AED = "aed", II.AFN = "afn", II.ALL = "all", II.AMD = "amd", II.ANG = "ang", II.AOA = "aoa", II.ARS = "ars", II.AUD = "aud", II.AWG = "awg", II.AZN = "azn", II.BAM = "bam", II.BBD = "bbd", II.BDT = "bdt", II.BGN = "bgn", II.BHD = "bhd", II.BIF = "bif", II.BMD = "bmd", II.BND = "bnd", II.BOB = "bob", II.BOV = "bov", II.BRL = "brl", II.BSD = "bsd", II.BTN = "btn", II.BWP = "bwp", II.BYN = "byn", II.BYR = "byr", II.BZD = "bzd", II.CAD = "cad", II.CDF = "cdf", II.CHE = "che", II.CHF = "chf", II.CHW = "chw", II.CLF = "clf", II.CLP = "clp", II.CNY = "cny", II.COP = "cop", II.COU = "cou", II.CRC = "crc", II.CUC = "cuc", II.CUP = "cup", II.CVE = "cve", II.CZK = "czk", II.DJF = "djf", II.DKK = "dkk", II.DOP = "dop", II.DZD = "dzd", II.EGP = "egp", II.ERN = "ern", II.ETB = "etb", II.EUR = "eur", II.FJD = "fjd", II.FKP = "fkp", II.GBP = "gbp", II.GEL = "gel", II.GHS = "ghs", II.GIP = "gip", II.GMD = "gmd", II.GNF = "gnf", II.GTQ = "gtq", II.GYD = "gyd", II.HKD = "hkd", II.HNL = "hnl", II.HRK = "hrk", II.HTG = "htg", II.HUF = "huf", II.IDR = "idr", II.ILS = "ils", II.INR = "inr", II.IQD = "iqd", II.IRR = "irr", II.ISK = "isk", II.JMD = "jmd", II.JOD = "jod", II.JPY = "jpy", II.KES = "kes", II.KGS = "kgs", II.KHR = "khr", II.KMF = "kmf", II.KPW = "kpw", II.KRW = "krw", II.KWD = "kwd", II.KYD = "kyd", II.KZT = "kzt", II.LAK = "lak", II.LBP = "lbp", II.LKR = "lkr", II.LRD = "lrd", II.LSL = "lsl", II.LTL = "ltl", II.LVL = "lvl", II.LYD = "lyd", II.MAD = "mad", II.MDL = "mdl", II.MGA = "mga", II.MKD = "mkd", II.MMK = "mmk", II.MNT = "mnt", II.MOP = "mop", II.MRO = "mro", II.MUR = "mur", II.MVR = "mvr", II.MWK = "mwk", II.MXN = "mxn", II.MXV = "mxv", II.MYR = "myr", II.MZN = "mzn", II.NAD = "nad", II.NGN = "ngn", II.NIO = "nio", II.NOK = "nok", II.NPR = "npr", II.NZD = "nzd", II.OMR = "omr", II.PAB = "pab", II.PEN = "pen", II.PGK = "pgk", II.PHP = "php", II.PKR = "pkr", II.PLN = "pln", II.PYG = "pyg", II.QAR = "qar", II.RON = "ron", II.RSD = "rsd", II.RUB = "rub", II.RWF = "rwf", II.SAR = "sar", II.SBD = "sbd", II.SCR = "scr", II.SDG = "sdg", II.SEK = "sek", II.SGD = "sgd", II.SHP = "shp", II.SLL = "sll", II.SOS = "sos", II.SRD = "srd", II.SSP = "ssp", II.STD = "std", II.SVC = "svc", II.SYP = "syp", II.SZL = "szl", II.THB = "thb", II.TJS = "tjs", II.TMT = "tmt", II.TND = "tnd", II.TOP = "top", II.TRY = "try", II.TTD = "ttd", II.TWD = "twd", II.TZS = "tzs", II.UAH = "uah", II.UGX = "ugx", II.USD = "usd", II.USN = "usn", II.USS = "uss", II.UYI = "uyi", II.UYU = "uyu", II.UZS = "uzs", II.VEF = "vef", II.VND = "vnd", II.VUV = "vuv", II.WST = "wst", II.XAF = "xaf", II.XAG = "xag", II.XAU = "xau", II.XBA = "xba", II.XBB = "xbb", II.XBC = "xbc", II.XBD = "xbd", II.XCD = "xcd", II.XDR = "xdr", II.XFU = "xfu", II.XOF = "xof", II.XPD = "xpd", II.XPF = "xpf", II.XPT = "xpt", II.XSU = "xsu", II.XTS = "xts", II.XUA = "xua", II.YER = "yer", II.ZAR = "zar", II.ZMW = "zmw", II.ZWL = "zwl"
    }(mT || (mT = {}));
    mT.AED, mT.AFN, mT.ALL, mT.AMD, mT.ANG, mT.AOA, mT.ARS, mT.AUD, mT.AWG, mT.AZN, mT.BAM, mT.BBD, mT.BDT, mT.BGN, mT.BHD, mT.BIF, mT.BMD, mT.BND, mT.BOB, mT.BOV, mT.BRL, mT.BSD, mT.BTN, mT.BWP, mT.BYR, mT.BYN, mT.BZD, mT.CAD, mT.CDF, mT.CHE, mT.CHF, mT.CHW, mT.CLF, mT.CLP, mT.CNY, mT.COP, mT.COU, mT.CRC, mT.CUC, mT.CUP, mT.CVE, mT.CZK, mT.DJF, mT.DKK, mT.DOP, mT.DZD, mT.EGP, mT.ERN, mT.ETB, mT.EUR, mT.FJD, mT.FKP, mT.GBP, mT.GEL, mT.GHS, mT.GIP, mT.GMD, mT.GNF, mT.GTQ, mT.GYD, mT.HKD, mT.HNL, mT.HRK, mT.HTG, mT.HUF, mT.IDR, mT.ILS, mT.INR, mT.IQD, mT.IRR, mT.ISK, mT.JMD, mT.JOD, mT.JPY, mT.KES, mT.KGS, mT.KHR, mT.KMF, mT.KPW, mT.KRW, mT.KWD, mT.KYD, mT.KZT, mT.LAK, mT.LBP, mT.LKR, mT.LRD, mT.LSL, mT.LTL, mT.LVL, mT.LYD, mT.MAD, mT.MDL, mT.MGA, mT.MKD, mT.MMK, mT.MNT, mT.MOP, mT.MRO, mT.MUR, mT.MVR, mT.MWK, mT.MXN, mT.MXV, mT.MYR, mT.MZN, mT.NAD, mT.NGN, mT.NIO, mT.NOK, mT.NPR, mT.NZD, mT.OMR, mT.PAB, mT.PEN, mT.PGK, mT.PHP, mT.PKR, mT.PLN, mT.PYG, mT.QAR, mT.RON, mT.RSD, mT.RUB, mT.RWF, mT.SAR, mT.SBD, mT.SCR, mT.SDG, mT.SEK, mT.SGD, mT.SHP, mT.SLL, mT.SOS, mT.SRD, mT.SSP, mT.STD, mT.SVC, mT.SYP, mT.SZL, mT.THB, mT.TJS, mT.TMT, mT.TND, mT.TOP, mT.TRY, mT.TTD, mT.TWD, mT.TZS, mT.UAH, mT.UGX, mT.USD, mT.USN, mT.USS, mT.UYI, mT.UYU, mT.UZS, mT.VEF, mT.VND, mT.VUV, mT.WST, mT.XAF, mT.XAG, mT.XAU, mT.XBA, mT.XBB, mT.XBC, mT.XBD, mT.XCD, mT.XDR, mT.XFU, mT.XOF, mT.XPD, mT.XPF, mT.XPT, mT.XSU, mT.XTS, mT.XUA, mT.YER, mT.ZAR, mT.ZMW, mT.ZWL;
    var VT = {
      exports: {}
    };
    ! function(II, RI) {
      var sI = "__lodash_hash_undefined__",
        WI = 9007199254740991,
        TI = "[object Arguments]",
        eI = "[object Array]",
        gI = "[object Boolean]",
        MI = "[object Date]",
        OI = "[object Error]",
        lI = "[object Function]",
        AI = "[object Map]",
        cI = "[object Number]",
        zI = "[object Object]",
        JI = "[object Promise]",
        qI = "[object RegExp]",
        XI = "[object Set]",
        wI = "[object String]",
        EI = "[object Symbol]",
        kI = "[object WeakMap]",
        bI = "[object ArrayBuffer]",
        xI = "[object DataView]",
        SI = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        HI = /^\w*$/,
        pI = /^\./,
        vI = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        KI = /\\(\\)?/g,
        rI = /^\[object .+?Constructor\]$/,
        dI = /^(?:0|[1-9]\d*)$/,
        jI = {};
      jI["[object Float32Array]"] = jI["[object Float64Array]"] = jI["[object Int8Array]"] = jI["[object Int16Array]"] = jI["[object Int32Array]"] = jI["[object Uint8Array]"] = jI["[object Uint8ClampedArray]"] = jI["[object Uint16Array]"] = jI["[object Uint32Array]"] = !0, jI[TI] = jI[eI] = jI[bI] = jI[gI] = jI[xI] = jI[MI] = jI[OI] = jI[lI] = jI[AI] = jI[cI] = jI[zI] = jI[qI] = jI[XI] = jI[wI] = jI[kI] = !1;
      var nI = "object" == typeof QI && QI && QI.Object === Object && QI,
        ZI = "object" == typeof self && self && self.Object === Object && self,
        LI = nI || ZI || Function("return this")(),
        CI = RI && !RI.nodeType && RI,
        FI = CI && II && !II.nodeType && II,
        iI = FI && FI.exports === CI && nI.process,
        mI = function() {
          try {
            return iI && iI.binding("util")
          } catch (II) {}
        }(),
        VI = mI && mI.isTypedArray;

      function DI(II, RI) {
        for (var sI = -1, WI = II ? II.length : 0; ++sI < WI && !1 !== RI(II[sI], sI, II););
        return II
      }

      function BI(II, RI) {
        for (var sI = -1, WI = II ? II.length : 0; ++sI < WI;)
          if (RI(II[sI], sI, II)) return !0;
        return !1
      }

      function tI(II) {
        var RI = !1;
        if (null != II && "function" != typeof II.toString) try {
          RI = !!(II + "")
        } catch (sI) {}
        return RI
      }

      function fI(II) {
        var RI = -1,
          sI = Array(II.size);
        return II.forEach((function(II, WI) {
          sI[++RI] = [WI, II]
        })), sI
      }

      function YI(II, RI) {
        return function(sI) {
          return II(RI(sI))
        }
      }

      function UI(II) {
        var RI = -1,
          sI = Array(II.size);
        return II.forEach((function(II) {
          sI[++RI] = II
        })), sI
      }
      var GI = Array.prototype,
        uI = Function.prototype,
        NI = Object.prototype,
        aI = LI["__core-js_shared__"],
        oI = function() {
          var II = /[^.]+$/.exec(aI && aI.keys && aI.keys.IE_PROTO || "");
          return II ? "Symbol(src)_1." + II : ""
        }(),
        PI = uI.toString,
        yI = NI.hasOwnProperty,
        hI = NI.toString,
        IR = RegExp("^" + PI.call(yI).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        RR = LI.Symbol,
        sR = LI.Uint8Array,
        WR = YI(Object.getPrototypeOf, Object),
        QR = Object.create,
        TR = NI.propertyIsEnumerable,
        eR = GI.splice,
        gR = YI(Object.keys, Object),
        MR = fR(LI, "DataView"),
        OR = fR(LI, "Map"),
        lR = fR(LI, "Promise"),
        AR = fR(LI, "Set"),
        cR = fR(LI, "WeakMap"),
        zR = fR(Object, "create"),
        JR = PR(MR),
        qR = PR(OR),
        XR = PR(lR),
        wR = PR(AR),
        ER = PR(cR),
        kR = RR ? RR.prototype : void 0,
        bR = kR ? kR.valueOf : void 0,
        xR = kR ? kR.toString : void 0;

      function SR(II) {
        var RI = -1,
          sI = II ? II.length : 0;
        for (this.clear(); ++RI < sI;) {
          var WI = II[RI];
          this.set(WI[0], WI[1])
        }
      }

      function HR(II) {
        var RI = -1,
          sI = II ? II.length : 0;
        for (this.clear(); ++RI < sI;) {
          var WI = II[RI];
          this.set(WI[0], WI[1])
        }
      }

      function pR(II) {
        var RI = -1,
          sI = II ? II.length : 0;
        for (this.clear(); ++RI < sI;) {
          var WI = II[RI];
          this.set(WI[0], WI[1])
        }
      }

      function vR(II) {
        var RI = -1,
          sI = II ? II.length : 0;
        for (this.__data__ = new pR; ++RI < sI;) this.add(II[RI])
      }

      function KR(II) {
        this.__data__ = new HR(II)
      }

      function rR(II, RI) {
        var sI = Rs(II) || Is(II) ? function(II, RI) {
            for (var sI = -1, WI = Array(II); ++sI < II;) WI[sI] = RI(sI);
            return WI
          }(II.length, String) : [],
          WI = sI.length,
          QI = !!WI;
        for (var TI in II) !RI && !yI.call(II, TI) || QI && ("length" == TI || UR(TI, WI)) || sI.push(TI);
        return sI
      }

      function dR(II, RI) {
        for (var sI = II.length; sI--;)
          if (hR(II[sI][0], RI)) return sI;
        return -1
      }
      SR.prototype.clear = function() {
        this.__data__ = zR ? zR(null) : {}
      }, SR.prototype.delete = function(II) {
        return this.has(II) && delete this.__data__[II]
      }, SR.prototype.get = function(II) {
        var RI = this.__data__;
        if (zR) {
          var WI = RI[II];
          return WI === sI ? void 0 : WI
        }
        return yI.call(RI, II) ? RI[II] : void 0
      }, SR.prototype.has = function(II) {
        var RI = this.__data__;
        return zR ? void 0 !== RI[II] : yI.call(RI, II)
      }, SR.prototype.set = function(II, RI) {
        return this.__data__[II] = zR && void 0 === RI ? sI : RI, this
      }, HR.prototype.clear = function() {
        this.__data__ = []
      }, HR.prototype.delete = function(II) {
        var RI = this.__data__,
          sI = dR(RI, II);
        return !(sI < 0) && (sI == RI.length - 1 ? RI.pop() : eR.call(RI, sI, 1), !0)
      }, HR.prototype.get = function(II) {
        var RI = this.__data__,
          sI = dR(RI, II);
        return sI < 0 ? void 0 : RI[sI][1]
      }, HR.prototype.has = function(II) {
        return dR(this.__data__, II) > -1
      }, HR.prototype.set = function(II, RI) {
        var sI = this.__data__,
          WI = dR(sI, II);
        return WI < 0 ? sI.push([II, RI]) : sI[WI][1] = RI, this
      }, pR.prototype.clear = function() {
        this.__data__ = {
          hash: new SR,
          map: new(OR || HR),
          string: new SR
        }
      }, pR.prototype.delete = function(II) {
        return tR(this, II).delete(II)
      }, pR.prototype.get = function(II) {
        return tR(this, II).get(II)
      }, pR.prototype.has = function(II) {
        return tR(this, II).has(II)
      }, pR.prototype.set = function(II, RI) {
        return tR(this, II).set(II, RI), this
      }, vR.prototype.add = vR.prototype.push = function(II) {
        return this.__data__.set(II, sI), this
      }, vR.prototype.has = function(II) {
        return this.__data__.has(II)
      }, KR.prototype.clear = function() {
        this.__data__ = new HR
      }, KR.prototype.delete = function(II) {
        return this.__data__.delete(II)
      }, KR.prototype.get = function(II) {
        return this.__data__.get(II)
      }, KR.prototype.has = function(II) {
        return this.__data__.has(II)
      }, KR.prototype.set = function(II, RI) {
        var sI = this.__data__;
        if (sI instanceof HR) {
          var WI = sI.__data__;
          if (!OR || WI.length < 199) return WI.push([II, RI]), this;
          sI = this.__data__ = new pR(WI)
        }
        return sI.set(II, RI), this
      };
      var jR, nR = function(II, RI, sI) {
        for (var WI = -1, QI = Object(II), TI = sI(II), eI = TI.length; eI--;) {
          var gI = TI[jR ? eI : ++WI];
          if (!1 === RI(QI[gI], gI, QI)) break
        }
        return II
      };

      function ZR(II, RI) {
        return II && nR(II, RI, ls)
      }

      function LR(II, RI) {
        for (var sI = 0, WI = (RI = GR(RI, II) ? [RI] : DR(RI)).length; null != II && sI < WI;) II = II[oR(RI[sI++])];
        return sI && sI == WI ? II : void 0
      }

      function CR(II, RI) {
        return null != II && RI in Object(II)
      }

      function FR(II, RI, sI, WI, QI) {
        return II === RI || (null == II || null == RI || !Ts(II) && !es(RI) ? II !== II && RI !== RI : function(II, RI, sI, WI, QI, lI) {
          var JI = Rs(II),
            kI = Rs(RI),
            SI = eI,
            HI = eI;
          JI || (SI = (SI = YR(II)) == TI ? zI : SI);
          kI || (HI = (HI = YR(RI)) == TI ? zI : HI);
          var pI = SI == zI && !tI(II),
            vI = HI == zI && !tI(RI),
            KI = SI == HI;
          if (KI && !pI) return lI || (lI = new KR), JI || Os(II) ? BR(II, RI, sI, WI, QI, lI) : function(II, RI, sI, WI, QI, TI, eI) {
            switch (sI) {
              case xI:
                if (II.byteLength != RI.byteLength || II.byteOffset != RI.byteOffset) return !1;
                II = II.buffer, RI = RI.buffer;
              case bI:
                return !(II.byteLength != RI.byteLength || !WI(new sR(II), new sR(RI)));
              case gI:
              case MI:
              case cI:
                return hR(+II, +RI);
              case OI:
                return II.name == RI.name && II.message == RI.message;
              case qI:
              case wI:
                return II == RI + "";
              case AI:
                var lI = fI;
              case XI:
                var zI = 2 & TI;
                if (lI || (lI = UI), II.size != RI.size && !zI) return !1;
                var JI = eI.get(II);
                if (JI) return JI == RI;
                TI |= 1, eI.set(II, RI);
                var kI = BR(lI(II), lI(RI), WI, QI, TI, eI);
                return eI.delete(II), kI;
              case EI:
                if (bR) return bR.call(II) == bR.call(RI)
            }
            return !1
          }(II, RI, SI, sI, WI, QI, lI);
          if (!(2 & QI)) {
            var rI = pI && yI.call(II, "__wrapped__"),
              dI = vI && yI.call(RI, "__wrapped__");
            if (rI || dI) {
              var jI = rI ? II.value() : II,
                nI = dI ? RI.value() : RI;
              return lI || (lI = new KR), sI(jI, nI, WI, QI, lI)
            }
          }
          if (!KI) return !1;
          return lI || (lI = new KR),
            function(II, RI, sI, WI, QI, TI) {
              var eI = 2 & QI,
                gI = ls(II),
                MI = gI.length,
                OI = ls(RI),
                lI = OI.length;
              if (MI != lI && !eI) return !1;
              var AI = MI;
              for (; AI--;) {
                var cI = gI[AI];
                if (!(eI ? cI in RI : yI.call(RI, cI))) return !1
              }
              var zI = TI.get(II);
              if (zI && TI.get(RI)) return zI == RI;
              var JI = !0;
              TI.set(II, RI), TI.set(RI, II);
              var qI = eI;
              for (; ++AI < MI;) {
                var XI = II[cI = gI[AI]],
                  wI = RI[cI];
                if (WI) var EI = eI ? WI(wI, XI, cI, RI, II, TI) : WI(XI, wI, cI, II, RI, TI);
                if (!(void 0 === EI ? XI === wI || sI(XI, wI, WI, QI, TI) : EI)) {
                  JI = !1;
                  break
                }
                qI || (qI = "constructor" == cI)
              }
              if (JI && !qI) {
                var kI = II.constructor,
                  bI = RI.constructor;
                kI == bI || !("constructor" in II) || !("constructor" in RI) || "function" == typeof kI && kI instanceof kI && "function" == typeof bI && bI instanceof bI || (JI = !1)
              }
              return TI.delete(II), TI.delete(RI), JI
            }(II, RI, sI, WI, QI, lI)
        }(II, RI, FR, sI, WI, QI))
      }

      function iR(II) {
        return !(!Ts(II) || (RI = II, oI && oI in RI)) && (Ws(II) || tI(II) ? IR : rI).test(PR(II));
        var RI
      }

      function mR(II) {
        return "function" == typeof II ? II : null == II ? As : "object" == typeof II ? Rs(II) ? function(II, RI) {
          if (GR(II) && uR(RI)) return NR(oR(II), RI);
          return function(sI) {
            var WI = function(II, RI, sI) {
              var WI = null == II ? void 0 : LR(II, RI);
              return void 0 === WI ? sI : WI
            }(sI, II);
            return void 0 === WI && WI === RI ? function(II, RI) {
              return null != II && function(II, RI, sI) {
                RI = GR(RI, II) ? [RI] : DR(RI);
                var WI, QI = -1,
                  TI = RI.length;
                for (; ++QI < TI;) {
                  var eI = oR(RI[QI]);
                  if (!(WI = null != II && sI(II, eI))) break;
                  II = II[eI]
                }
                if (WI) return WI;
                TI = II ? II.length : 0;
                return !!TI && Qs(TI) && UR(eI, TI) && (Rs(II) || Is(II))
              }(II, RI, CR)
            }(sI, II) : FR(RI, WI, void 0, 3)
          }
        }(II[0], II[1]) : function(II) {
          var RI = function(II) {
            var RI = ls(II),
              sI = RI.length;
            for (; sI--;) {
              var WI = RI[sI],
                QI = II[WI];
              RI[sI] = [WI, QI, uR(QI)]
            }
            return RI
          }(II);
          if (1 == RI.length && RI[0][2]) return NR(RI[0][0], RI[0][1]);
          return function(sI) {
            return sI === II || function(II, RI, sI, WI) {
              var QI = sI.length,
                TI = QI,
                eI = !WI;
              if (null == II) return !TI;
              for (II = Object(II); QI--;) {
                var gI = sI[QI];
                if (eI && gI[2] ? gI[1] !== II[gI[0]] : !(gI[0] in II)) return !1
              }
              for (; ++QI < TI;) {
                var MI = (gI = sI[QI])[0],
                  OI = II[MI],
                  lI = gI[1];
                if (eI && gI[2]) {
                  if (void 0 === OI && !(MI in II)) return !1
                } else {
                  var AI = new KR;
                  if (WI) var cI = WI(OI, lI, MI, II, RI, AI);
                  if (!(void 0 === cI ? FR(lI, OI, WI, 3, AI) : cI)) return !1
                }
              }
              return !0
            }(sI, II, RI)
          }
        }(II) : function(II) {
          return GR(II) ? (RI = oR(II), function(II) {
            return null == II ? void 0 : II[RI]
          }) : function(II) {
            return function(RI) {
              return LR(RI, II)
            }
          }(II);
          var RI
        }(II)
      }

      function VR(II) {
        if (! function(II) {
            var RI = II && II.constructor,
              sI = "function" == typeof RI && RI.prototype || NI;
            return II === sI
          }(II)) return gR(II);
        var RI = [];
        for (var sI in Object(II)) yI.call(II, sI) && "constructor" != sI && RI.push(sI);
        return RI
      }

      function DR(II) {
        return Rs(II) ? II : aR(II)
      }

      function BR(II, RI, sI, WI, QI, TI) {
        var eI = 2 & QI,
          gI = II.length,
          MI = RI.length;
        if (gI != MI && !(eI && MI > gI)) return !1;
        var OI = TI.get(II);
        if (OI && TI.get(RI)) return OI == RI;
        var lI = -1,
          AI = !0,
          cI = 1 & QI ? new vR : void 0;
        for (TI.set(II, RI), TI.set(RI, II); ++lI < gI;) {
          var zI = II[lI],
            JI = RI[lI];
          if (WI) var qI = eI ? WI(JI, zI, lI, RI, II, TI) : WI(zI, JI, lI, II, RI, TI);
          if (void 0 !== qI) {
            if (qI) continue;
            AI = !1;
            break
          }
          if (cI) {
            if (!BI(RI, (function(II, RI) {
                if (!cI.has(RI) && (zI === II || sI(zI, II, WI, QI, TI))) return cI.add(RI)
              }))) {
              AI = !1;
              break
            }
          } else if (zI !== JI && !sI(zI, JI, WI, QI, TI)) {
            AI = !1;
            break
          }
        }
        return TI.delete(II), TI.delete(RI), AI
      }

      function tR(II, RI) {
        var sI = II.__data__;
        return function(II) {
          var RI = typeof II;
          return "string" == RI || "number" == RI || "symbol" == RI || "boolean" == RI ? "__proto__" !== II : null === II
        }(RI) ? sI["string" == typeof RI ? "string" : "hash"] : sI.map
      }

      function fR(II, RI) {
        var sI = function(II, RI) {
          return null == II ? void 0 : II[RI]
        }(II, RI);
        return iR(sI) ? sI : void 0
      }
      var YR = function(II) {
        return hI.call(II)
      };

      function UR(II, RI) {
        return !!(RI = null == RI ? WI : RI) && ("number" == typeof II || dI.test(II)) && II > -1 && II % 1 == 0 && II < RI
      }

      function GR(II, RI) {
        if (Rs(II)) return !1;
        var sI = typeof II;
        return !("number" != sI && "symbol" != sI && "boolean" != sI && null != II && !gs(II)) || (HI.test(II) || !SI.test(II) || null != RI && II in Object(RI))
      }

      function uR(II) {
        return II === II && !Ts(II)
      }

      function NR(II, RI) {
        return function(sI) {
          return null != sI && (sI[II] === RI && (void 0 !== RI || II in Object(sI)))
        }
      }(MR && YR(new MR(new ArrayBuffer(1))) != xI || OR && YR(new OR) != AI || lR && YR(lR.resolve()) != JI || AR && YR(new AR) != XI || cR && YR(new cR) != kI) && (YR = function(II) {
        var RI = hI.call(II),
          sI = RI == zI ? II.constructor : void 0,
          WI = sI ? PR(sI) : void 0;
        if (WI) switch (WI) {
          case JR:
            return xI;
          case qR:
            return AI;
          case XR:
            return JI;
          case wR:
            return XI;
          case ER:
            return kI
        }
        return RI
      });
      var aR = yR((function(II) {
        var RI;
        II = null == (RI = II) ? "" : function(II) {
          if ("string" == typeof II) return II;
          if (gs(II)) return xR ? xR.call(II) : "";
          var RI = II + "";
          return "0" == RI && 1 / II == -1 / 0 ? "-0" : RI
        }(RI);
        var sI = [];
        return pI.test(II) && sI.push(""), II.replace(vI, (function(II, RI, WI, QI) {
          sI.push(WI ? QI.replace(KI, "$1") : RI || II)
        })), sI
      }));

      function oR(II) {
        if ("string" == typeof II || gs(II)) return II;
        var RI = II + "";
        return "0" == RI && 1 / II == -1 / 0 ? "-0" : RI
      }

      function PR(II) {
        if (null != II) {
          try {
            return PI.call(II)
          } catch (RI) {}
          try {
            return II + ""
          } catch (RI) {}
        }
        return ""
      }

      function yR(II, RI) {
        if ("function" != typeof II || RI && "function" != typeof RI) throw new TypeError("Expected a function");
        var sI = function() {
          var WI = arguments,
            QI = RI ? RI.apply(this, WI) : WI[0],
            TI = sI.cache;
          if (TI.has(QI)) return TI.get(QI);
          var eI = II.apply(this, WI);
          return sI.cache = TI.set(QI, eI), eI
        };
        return sI.cache = new(yR.Cache || pR), sI
      }

      function hR(II, RI) {
        return II === RI || II !== II && RI !== RI
      }

      function Is(II) {
        return function(II) {
          return es(II) && ss(II)
        }(II) && yI.call(II, "callee") && (!TR.call(II, "callee") || hI.call(II) == TI)
      }
      yR.Cache = pR;
      var Rs = Array.isArray;

      function ss(II) {
        return null != II && Qs(II.length) && !Ws(II)
      }

      function Ws(II) {
        var RI = Ts(II) ? hI.call(II) : "";
        return RI == lI || "[object GeneratorFunction]" == RI
      }

      function Qs(II) {
        return "number" == typeof II && II > -1 && II % 1 == 0 && II <= WI
      }

      function Ts(II) {
        var RI = typeof II;
        return !!II && ("object" == RI || "function" == RI)
      }

      function es(II) {
        return !!II && "object" == typeof II
      }

      function gs(II) {
        return "symbol" == typeof II || es(II) && hI.call(II) == EI
      }
      var Ms, Os = VI ? (Ms = VI, function(II) {
        return Ms(II)
      }) : function(II) {
        return es(II) && Qs(II.length) && !!jI[hI.call(II)]
      };

      function ls(II) {
        return ss(II) ? rR(II) : VR(II)
      }

      function As(II) {
        return II
      }
      II.exports = function(II, RI, sI) {
        var WI, QI = Rs(II) || Os(II);
        if (RI = mR(RI), null == sI)
          if (QI || Ts(II)) {
            var TI = II.constructor;
            sI = QI ? Rs(II) ? new TI : [] : Ws(TI) ? Ts(WI = WR(II)) ? QR(WI) : {} : {}
          } else sI = {};
        return (QI ? DI : ZR)(II, (function(II, WI, QI) {
          return RI(sI, II, WI, QI)
        })), sI
      }
    }(VT, VT.exports);
    "function" === typeof SuppressedError && SuppressedError;
    const {
      e: DT
    } = WI
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);