export const id = 203;
export const ids = [203];
export const modules = {
  10011: (II, JI, iI) => {
    iI.d(JI, {
      c: () => fm,
      g: () => Ip,
      j: () => qE,
      m: () => vi
    });
    var pI = {};
    iI.r(pI), iI.d(pI, {
      d: () => Sp,
      j: () => ap,
      g: () => dp,
      n: () => Ap,
      p: () => Np,
      q: () => kr,
      v: () => Gp,
      s: () => jp,
      x: () => Dr,
      B: () => Er,
      F: () => Pr,
      I: () => Vp,
      K: () => bp,
      N: () => wr,
      R: () => xr,
      T: () => er,
      W: () => Wp,
      V: () => sp,
      Y: () => ur,
      Z: () => Mr
    });
    var rI = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function mI(II) {
      return II && II.__esModule && Object.prototype.hasOwnProperty.call(II, "default") ? II.default : II
    }
    var EI, gI = {
      exports: {}
    };
    var wI, MI, uI = (EI || (EI = 1, function(II) {
        var JI = Object.prototype.hasOwnProperty,
          iI = "~";

        function pI() {}

        function rI(II, JI, iI) {
          this.Hx = II, this.context = JI, this.once = iI || !1
        }

        function mI(II, JI, pI, mI, EI) {
          if ("function" !== typeof pI) throw new TypeError("The listener must be a function");
          var gI = new rI(pI, mI || II, EI),
            wI = iI ? iI + JI : JI;
          return II._events[wI] ? II._events[wI].Hx ? II._events[wI] = [II._events[wI], gI] : II._events[wI].push(gI) : (II._events[wI] = gI, II._eventsCount++), II
        }

        function EI(II, JI) {
          0 === --II._eventsCount ? II._events = new pI : delete II._events[JI]
        }

        function gI() {
          this._events = new pI, this._eventsCount = 0
        }
        Object.create && (pI.prototype = Object.create(null), (new pI).__proto__ || (iI = !1)), gI.prototype.eventNames = function() {
          var II, pI, rI = [];
          if (0 === this._eventsCount) return rI;
          for (pI in II = this._events) JI.call(II, pI) && rI.push(iI ? pI.slice(1) : pI);
          return Object.getOwnPropertySymbols ? rI.concat(Object.getOwnPropertySymbols(II)) : rI
        }, gI.prototype.listeners = function(II) {
          var JI = iI ? iI + II : II,
            pI = this._events[JI];
          if (!pI) return [];
          if (pI.Hx) return [pI.Hx];
          for (var rI = 0, mI = pI.length, EI = new Array(mI); rI < mI; rI++) EI[rI] = pI[rI].Hx;
          return EI
        }, gI.prototype.listenerCount = function(II) {
          var JI = iI ? iI + II : II,
            pI = this._events[JI];
          return pI ? pI.Hx ? 1 : pI.length : 0
        }, gI.prototype.emit = function(II, JI, pI, rI, mI, EI) {
          var gI = iI ? iI + II : II;
          if (!this._events[gI]) return !1;
          var wI, MI, uI = this._events[gI],
            xI = arguments.length;
          if (uI.Hx) {
            switch (uI.once && this.removeListener(II, uI.Hx, void 0, !0), xI) {
              case 1:
                return uI.Hx.call(uI.context), !0;
              case 2:
                return uI.Hx.call(uI.context, JI), !0;
              case 3:
                return uI.Hx.call(uI.context, JI, pI), !0;
              case 4:
                return uI.Hx.call(uI.context, JI, pI, rI), !0;
              case 5:
                return uI.Hx.call(uI.context, JI, pI, rI, mI), !0;
              case 6:
                return uI.Hx.call(uI.context, JI, pI, rI, mI, EI), !0
            }
            for (MI = 1, wI = new Array(xI - 1); MI < xI; MI++) wI[MI - 1] = arguments[MI];
            uI.Hx.apply(uI.context, wI)
          } else {
            var kI, eI = uI.length;
            for (MI = 0; MI < eI; MI++) switch (uI[MI].once && this.removeListener(II, uI[MI].Hx, void 0, !0), xI) {
              case 1:
                uI[MI].Hx.call(uI[MI].context);
                break;
              case 2:
                uI[MI].Hx.call(uI[MI].context, JI);
                break;
              case 3:
                uI[MI].Hx.call(uI[MI].context, JI, pI);
                break;
              case 4:
                uI[MI].Hx.call(uI[MI].context, JI, pI, rI);
                break;
              default:
                if (!wI)
                  for (kI = 1, wI = new Array(xI - 1); kI < xI; kI++) wI[kI - 1] = arguments[kI];
                uI[MI].Hx.apply(uI[MI].context, wI)
            }
          }
          return !0
        }, gI.prototype.on = function(II, JI, iI) {
          return mI(this, II, JI, iI, !1)
        }, gI.prototype.once = function(II, JI, iI) {
          return mI(this, II, JI, iI, !0)
        }, gI.prototype.removeListener = function(II, JI, pI, rI) {
          var mI = iI ? iI + II : II;
          if (!this._events[mI]) return this;
          if (!JI) return EI(this, mI), this;
          var gI = this._events[mI];
          if (gI.Hx) gI.Hx !== JI || rI && !gI.once || pI && gI.context !== pI || EI(this, mI);
          else {
            for (var wI = 0, MI = [], uI = gI.length; wI < uI; wI++)(gI[wI].Hx !== JI || rI && !gI[wI].once || pI && gI[wI].context !== pI) && MI.push(gI[wI]);
            MI.length ? this._events[mI] = 1 === MI.length ? MI[0] : MI : EI(this, mI)
          }
          return this
        }, gI.prototype.Xk = function(II) {
          var JI;
          return II ? (JI = iI ? iI + II : II, this._events[JI] && EI(this, JI)) : (this._events = new pI, this._eventsCount = 0), this
        }, gI.prototype.off = gI.prototype.removeListener, gI.prototype.addListener = gI.prototype.on, gI.prefixed = iI, gI.EventEmitter = gI, II.exports = gI
      }(gI)), gI.exports),
      xI = mI(uI);
    ! function(II) {
      II.assertEqual = II => II, II.assertIs = function(II) {}, II.assertNever = function(II) {
        throw new Error
      }, II.arrayToEnum = II => {
        const JI = {};
        for (const iI of II) JI[iI] = iI;
        return JI
      }, II.getValidEnumValues = JI => {
        const iI = II.objectKeys(JI).filter((II => "number" !== typeof JI[JI[II]])),
          pI = {};
        for (const II of iI) pI[II] = JI[II];
        return II.objectValues(pI)
      }, II.objectValues = JI => II.objectKeys(JI).map((function(II) {
        return JI[II]
      })), II.objectKeys = "function" === typeof Object.keys ? II => Object.keys(II) : II => {
        const JI = [];
        for (const iI in II) Object.prototype.hasOwnProperty.call(II, iI) && JI.push(iI);
        return JI
      }, II.find = (II, JI) => {
        for (const iI of II)
          if (JI(iI)) return iI
      }, II.isInteger = "function" === typeof Number.isInteger ? II => Number.isInteger(II) : II => "number" === typeof II && isFinite(II) && Math.floor(II) === II, II.joinValues = function(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return II.map((II => "string" === typeof II ? `'${II}'` : II)).join(JI)
      }, II.jsonStringifyReplacer = (II, JI) => "bigint" === typeof JI ? JI.toString() : JI
    }(wI || (wI = {})),
    function(II) {
      II.mergeShapes = (II, JI) => ({
        ...II,
        ...JI
      })
    }(MI || (MI = {}));
    const kI = wI.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      eI = II => {
        switch (typeof II) {
          case "undefined":
            return kI.undefined;
          case "string":
            return kI.string;
          case "number":
            return isNaN(II) ? kI.nan : kI.number;
          case "boolean":
            return kI.boolean;
          case "function":
            return kI.function;
          case "bigint":
            return kI.bigint;
          case "symbol":
            return kI.symbol;
          case "object":
            return Array.isArray(II) ? kI.array : null === II ? kI.null : II.then && "function" === typeof II.then && II.catch && "function" === typeof II.catch ? kI.promise : "undefined" !== typeof Map && II instanceof Map ? kI.map : "undefined" !== typeof Set && II instanceof Set ? kI.set : "undefined" !== typeof Date && II instanceof Date ? kI.date : kI.object;
          default:
            return kI.unknown
        }
      },
      PI = wI.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class DI extends Error {
      constructor(II) {
        var JI;
        super(), JI = this, this.issues = [], this.addIssue = II => {
          this.issues = [...this.issues, II]
        }, this.addIssues = function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          JI.issues = [...JI.issues, ...II]
        };
        const iI = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, iI) : this.__proto__ = iI, this.name = "ZodError", this.issues = II
      }
      get errors() {
        return this.issues
      }
      format(II) {
        const JI = II || function(II) {
            return II.message
          },
          iI = {
            _errors: []
          },
          pI = II => {
            for (const rI of II.issues)
              if ("invalid_union" === rI.code) rI.unionErrors.map(pI);
              else if ("invalid_return_type" === rI.code) pI(rI.returnTypeError);
            else if ("invalid_arguments" === rI.code) pI(rI.argumentsError);
            else if (0 === rI.path.length) iI._errors.push(JI(rI));
            else {
              let II = iI,
                pI = 0;
              for (; pI < rI.path.length;) {
                const iI = rI.path[pI];
                pI === rI.path.length - 1 ? (II[iI] = II[iI] || {
                  _errors: []
                }, II[iI]._errors.push(JI(rI))) : II[iI] = II[iI] || {
                  _errors: []
                }, II = II[iI], pI++
              }
            }
          };
        return pI(this), iI
      }
      static assert(II) {
        if (!(II instanceof DI)) throw new Error(`Not a ZodError: ${II}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, wI.jsonStringifyReplacer, 2)
      }
      get isEmpty() {
        return 0 === this.issues.length
      }
      flatten() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : II => II.message;
        const JI = {},
          iI = [];
        for (const pI of this.issues) pI.path.length > 0 ? (JI[pI.path[0]] = JI[pI.path[0]] || [], JI[pI.path[0]].push(II(pI))) : iI.push(II(pI));
        return {
          formErrors: iI,
          fieldErrors: JI
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    DI.create = II => new DI(II);
    const LI = (II, JI) => {
      let iI;
      switch (II.code) {
        case PI.invalid_type:
          iI = II.received === kI.undefined ? "Required" : `Expected ${II.expected}, received ${II.received}`;
          break;
        case PI.invalid_literal:
          iI = `Invalid literal value, expected ${JSON.stringify(II.expected,wI.jsonStringifyReplacer)}`;
          break;
        case PI.unrecognized_keys:
          iI = `Unrecognized key(s) in object: ${wI.joinValues(II.keys,", ")}`;
          break;
        case PI.invalid_union:
          iI = "Invalid input";
          break;
        case PI.invalid_union_discriminator:
          iI = `Invalid discriminator value. Expected ${wI.joinValues(II.options)}`;
          break;
        case PI.invalid_enum_value:
          iI = `Invalid enum value. Expected ${wI.joinValues(II.options)}, received '${II.received}'`;
          break;
        case PI.invalid_arguments:
          iI = "Invalid function arguments";
          break;
        case PI.invalid_return_type:
          iI = "Invalid function return type";
          break;
        case PI.invalid_date:
          iI = "Invalid date";
          break;
        case PI.invalid_string:
          "object" === typeof II.validation ? "includes" in II.validation ? (iI = `Invalid input: must include "${II.validation.includes}"`, "number" === typeof II.validation.position && (iI = `${iI} at one or more positions greater than or equal to ${II.validation.position}`)) : "startsWith" in II.validation ? iI = `Invalid input: must start with "${II.validation.startsWith}"` : "endsWith" in II.validation ? iI = `Invalid input: must end with "${II.validation.endsWith}"` : wI.assertNever(II.validation) : iI = "regex" !== II.validation ? `Invalid ${II.validation}` : "Invalid";
          break;
        case PI.too_small:
          iI = "array" === II.type ? `Array must contain ${II.exact?"exactly":II.inclusive?"at least":"more than"} ${II.minimum} element(s)` : "string" === II.type ? `String must contain ${II.exact?"exactly":II.inclusive?"at least":"over"} ${II.minimum} character(s)` : "number" === II.type ? `Number must be ${II.exact?"exactly equal to ":II.inclusive?"greater than or equal to ":"greater than "}${II.minimum}` : "date" === II.type ? `Date must be ${II.exact?"exactly equal to ":II.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(II.minimum))}` : "Invalid input";
          break;
        case PI.too_big:
          iI = "array" === II.type ? `Array must contain ${II.exact?"exactly":II.inclusive?"at most":"less than"} ${II.maximum} element(s)` : "string" === II.type ? `String must contain ${II.exact?"exactly":II.inclusive?"at most":"under"} ${II.maximum} character(s)` : "number" === II.type ? `Number must be ${II.exact?"exactly":II.inclusive?"less than or equal to":"less than"} ${II.maximum}` : "bigint" === II.type ? `BigInt must be ${II.exact?"exactly":II.inclusive?"less than or equal to":"less than"} ${II.maximum}` : "date" === II.type ? `Date must be ${II.exact?"exactly":II.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(II.maximum))}` : "Invalid input";
          break;
        case PI.custom:
          iI = "Invalid input";
          break;
        case PI.invalid_intersection_types:
          iI = "Intersection results could not be merged";
          break;
        case PI.not_multiple_of:
          iI = `Number must be a multiple of ${II.multipleOf}`;
          break;
        case PI.not_finite:
          iI = "Number must be finite";
          break;
        default:
          iI = JI.defaultError, wI.assertNever(II)
      }
      return {
        message: iI
      }
    };
    let XI = LI;

    function HI() {
      return XI
    }
    const qI = II => {
      const {
        data: JI,
        path: iI,
        errorMaps: pI,
        issueData: rI
      } = II, mI = [...iI, ...rI.path || []], EI = {
        ...rI,
        path: mI
      };
      if (void 0 !== rI.message) return {
        ...rI,
        path: mI,
        message: rI.message
      };
      let gI = "";
      const wI = pI.filter((II => !!II)).slice().reverse();
      for (const MI of wI) gI = MI(EI, {
        data: JI,
        defaultError: gI
      }).message;
      return {
        ...rI,
        path: mI,
        message: gI
      }
    };

    function hI(II, JI) {
      const iI = HI(),
        pI = qI({
          issueData: JI,
          data: II.data,
          path: II.path,
          errorMaps: [II.common.contextualErrorMap, II.schemaErrorMap, iI, iI === LI ? void 0 : LI].filter((II => !!II))
        });
      II.common.issues.push(pI)
    }
    class ZI {
      constructor() {
        this.value = "valid"
      }
      GV() {
        "valid" === this.value && (this.value = "GV")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(II, JI) {
        const iI = [];
        for (const pI of JI) {
          if ("aborted" === pI.status) return KI;
          "GV" === pI.status && II.GV(), iI.push(pI.value)
        }
        return {
          status: II.value,
          value: iI
        }
      }
      static async mergeObjectAsync(II, JI) {
        const iI = [];
        for (const pI of JI) {
          const II = await pI.key,
            JI = await pI.value;
          iI.push({
            key: II,
            value: JI
          })
        }
        return ZI.mergeObjectSync(II, iI)
      }
      static mergeObjectSync(II, JI) {
        const iI = {};
        for (const pI of JI) {
          const {
            key: JI,
            value: rI
          } = pI;
          if ("aborted" === JI.status) return KI;
          if ("aborted" === rI.status) return KI;
          "GV" === JI.status && II.GV(), "GV" === rI.status && II.GV(), "__proto__" === JI.value || "undefined" === typeof rI.value && !pI.alwaysSet || (iI[JI.value] = rI.value)
        }
        return {
          status: II.value,
          value: iI
        }
      }
    }
    const KI = Object.freeze({
        status: "aborted"
      }),
      yI = II => ({
        status: "GV",
        value: II
      }),
      cI = II => ({
        status: "valid",
        value: II
      }),
      nI = II => "aborted" === II.status,
      CI = II => "GV" === II.status,
      FI = II => "valid" === II.status,
      NI = II => "undefined" !== typeof Promise && II instanceof Promise;

    function AI(II, JI, iI, pI) {
      if ("function" === typeof JI ? II !== JI || !pI : !JI.has(II)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return JI.get(II)
    }

    function VI(II, JI, iI, pI, rI) {
      if ("function" === typeof JI ? II !== JI || !rI : !JI.has(II)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return JI.set(II, iI), iI
    }
    var bI, WI, GI;
    "function" === typeof SuppressedError && SuppressedError,
      function(II) {
        II.errToObj = II => "string" === typeof II ? {
          message: II
        } : II || {}, II.toString = II => "string" === typeof II ? II : null === II || void 0 === II ? void 0 : II.message
      }(bI || (bI = {}));
    class jI {
      constructor(II, JI, iI, pI) {
        this._cachedPath = [], this.parent = II, this.data = JI, this._path = iI, this._key = pI
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const oI = (II, JI) => {
      if (FI(JI)) return {
        success: !0,
        data: JI.value
      };
      if (!II.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const JI = new DI(II.common.issues);
          return this._error = JI, this._error
        }
      }
    };

    function fI(II) {
      if (!II) return {};
      const {
        errorMap: JI,
        invalid_type_error: iI,
        required_error: pI,
        description: rI
      } = II;
      if (JI && (iI || pI)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (JI) return {
        errorMap: JI,
        description: rI
      };
      return {
        errorMap: (JI, rI) => {
          var mI, EI;
          const {
            message: gI
          } = II;
          return "invalid_enum_value" === JI.code ? {
            message: null !== gI && void 0 !== gI ? gI : rI.defaultError
          } : "undefined" === typeof rI.data ? {
            message: null !== (mI = null !== gI && void 0 !== gI ? gI : pI) && void 0 !== mI ? mI : rI.defaultError
          } : "invalid_type" !== JI.code ? {
            message: rI.defaultError
          } : {
            message: null !== (EI = null !== gI && void 0 !== gI ? gI : iI) && void 0 !== EI ? EI : rI.defaultError
          }
        },
        description: rI
      }
    }
    class sI {
      constructor(II) {
        this.spa = this.safeParseAsync, this._def = II, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(II) {
        return eI(II.data)
      }
      _getOrReturnCtx(II, JI) {
        return JI || {
          common: II.parent.common,
          data: II.data,
          parsedType: eI(II.data),
          schemaErrorMap: this._def.errorMap,
          path: II.path,
          parent: II.parent
        }
      }
      _processInputParams(II) {
        return {
          status: new ZI,
          ctx: {
            common: II.parent.common,
            data: II.data,
            parsedType: eI(II.data),
            schemaErrorMap: this._def.errorMap,
            path: II.path,
            parent: II.parent
          }
        }
      }
      _parseSync(II) {
        const JI = this._parse(II);
        if (NI(JI)) throw new Error("Synchronous parse encountered promise.");
        return JI
      }
      _parseAsync(II) {
        const JI = this._parse(II);
        return Promise.resolve(JI)
      }
      parse(II, JI) {
        const iI = this.safeParse(II, JI);
        if (iI.success) return iI.data;
        throw iI.error
      }
      safeParse(II, JI) {
        var iI;
        const pI = {
            common: {
              issues: [],
              async: null !== (iI = null === JI || void 0 === JI ? void 0 : JI.async) && void 0 !== iI && iI,
              contextualErrorMap: null === JI || void 0 === JI ? void 0 : JI.errorMap
            },
            path: (null === JI || void 0 === JI ? void 0 : JI.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: II,
            parsedType: eI(II)
          },
          rI = this._parseSync({
            data: II,
            path: pI.path,
            parent: pI
          });
        return oI(pI, rI)
      }
      async parseAsync(II, JI) {
        const iI = await this.safeParseAsync(II, JI);
        if (iI.success) return iI.data;
        throw iI.error
      }
      async safeParseAsync(II, JI) {
        const iI = {
            common: {
              issues: [],
              contextualErrorMap: null === JI || void 0 === JI ? void 0 : JI.errorMap,
              async: !0
            },
            path: (null === JI || void 0 === JI ? void 0 : JI.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: II,
            parsedType: eI(II)
          },
          pI = this._parse({
            data: II,
            path: iI.path,
            parent: iI
          }),
          rI = await (NI(pI) ? pI : Promise.resolve(pI));
        return oI(iI, rI)
      }
      refine(II, JI) {
        const iI = II => "string" === typeof JI || "undefined" === typeof JI ? {
          message: JI
        } : "function" === typeof JI ? JI(II) : JI;
        return this._refinement(((JI, pI) => {
          const rI = II(JI),
            mI = () => pI.addIssue({
              code: PI.custom,
              ...iI(JI)
            });
          return "undefined" !== typeof Promise && rI instanceof Promise ? rI.then((II => !!II || (mI(), !1))) : !!rI || (mI(), !1)
        }))
      }
      refinement(II, JI) {
        return this._refinement(((iI, pI) => !!II(iI) || (pI.addIssue("function" === typeof JI ? JI(iI, pI) : JI), !1)))
      }
      _refinement(II) {
        return new jJ({
          schema: this,
          typeName: QJ.ZodEffects,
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
        return oJ.create(this, this._def)
      }
      nullable() {
        return fJ.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return DJ.create(this, this._def)
      }
      promise() {
        return GJ.create(this, this._def)
      }
      or(II) {
        return HJ.create([this, II], this._def)
      }
      and(II) {
        return KJ.create(this, II, this._def)
      }
      transform(II) {
        return new jJ({
          ...fI(this._def),
          schema: this,
          typeName: QJ.ZodEffects,
          effect: {
            type: "transform",
            transform: II
          }
        })
      }
      default (II) {
        const JI = "function" === typeof II ? II : () => II;
        return new sJ({
          ...fI(this._def),
          innerType: this,
          defaultValue: JI,
          typeName: QJ.ZodDefault
        })
      }
      brand() {
        return new dJ({
          typeName: QJ.ZodBranded,
          type: this,
          ...fI(this._def)
        })
      } catch (II) {
        const JI = "function" === typeof II ? II : () => II;
        return new tJ({
          ...fI(this._def),
          innerType: this,
          catchValue: JI,
          typeName: QJ.ZodCatch
        })
      }
      describe(II) {
        return new(0, this.constructor)({
          ...this._def,
          description: II
        })
      }
      pipe(II) {
        return aJ.create(this, II)
      }
      readonly() {
        return OJ.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const tI = /^c[^\s-]{8,}$/i,
      SI = /^[0-9a-z]+$/,
      TI = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      dI = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      aI = /^[a-z0-9_-]{21}$/i,
      OI = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      YI = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let RI;
    const QI = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      UI = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      lI = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      vI = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      zI = new RegExp(`^${vI}$`);

    function BI(II) {
      let JI = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return II.precision ? JI = `${JI}\\.\\d{${II.precision}}` : null == II.precision && (JI = `${JI}(\\.\\d+)?`), JI
    }

    function IJ(II) {
      let JI = `${vI}T${BI(II)}`;
      const iI = [];
      return iI.push(II.local ? "Z?" : "Z"), II.offset && iI.push("([+-]\\d{2}:?\\d{2})"), JI = `${JI}(${iI.join("|")})`, new RegExp(`^${JI}$`)
    }

    function JJ(II, JI) {
      return !("v4" !== JI && JI || !QI.test(II)) || !("v6" !== JI && JI || !UI.test(II))
    }
    class iJ extends sI {
      _parse(II) {
        this._def.coerce && (II.data = String(II.data));
        if (this._getType(II) !== kI.string) {
          const JI = this._getOrReturnCtx(II);
          return hI(JI, {
            code: PI.invalid_type,
            expected: kI.string,
            received: JI.parsedType
          }), KI
        }
        const JI = new ZI;
        let iI;
        for (const rI of this._def.checks)
          if ("min" === rI.kind) II.data.length < rI.value && (iI = this._getOrReturnCtx(II, iI), hI(iI, {
            code: PI.too_small,
            minimum: rI.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: rI.message
          }), JI.GV());
          else if ("max" === rI.kind) II.data.length > rI.value && (iI = this._getOrReturnCtx(II, iI), hI(iI, {
          code: PI.too_big,
          maximum: rI.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: rI.message
        }), JI.GV());
        else if ("length" === rI.kind) {
          const pI = II.data.length > rI.value,
            mI = II.data.length < rI.value;
          (pI || mI) && (iI = this._getOrReturnCtx(II, iI), pI ? hI(iI, {
            code: PI.too_big,
            maximum: rI.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: rI.message
          }) : mI && hI(iI, {
            code: PI.too_small,
            minimum: rI.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: rI.message
          }), JI.GV())
        } else if ("email" === rI.kind) YI.test(II.data) || (iI = this._getOrReturnCtx(II, iI), hI(iI, {
          validation: "email",
          code: PI.invalid_string,
          message: rI.message
        }), JI.GV());
        else if ("emoji" === rI.kind) RI || (RI = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), RI.test(II.data) || (iI = this._getOrReturnCtx(II, iI), hI(iI, {
          validation: "emoji",
          code: PI.invalid_string,
          message: rI.message
        }), JI.GV());
        else if ("uuid" === rI.kind) dI.test(II.data) || (iI = this._getOrReturnCtx(II, iI), hI(iI, {
          validation: "uuid",
          code: PI.invalid_string,
          message: rI.message
        }), JI.GV());
        else if ("nanoid" === rI.kind) aI.test(II.data) || (iI = this._getOrReturnCtx(II, iI), hI(iI, {
          validation: "nanoid",
          code: PI.invalid_string,
          message: rI.message
        }), JI.GV());
        else if ("cuid" === rI.kind) tI.test(II.data) || (iI = this._getOrReturnCtx(II, iI), hI(iI, {
          validation: "cuid",
          code: PI.invalid_string,
          message: rI.message
        }), JI.GV());
        else if ("cuid2" === rI.kind) SI.test(II.data) || (iI = this._getOrReturnCtx(II, iI), hI(iI, {
          validation: "cuid2",
          code: PI.invalid_string,
          message: rI.message
        }), JI.GV());
        else if ("ulid" === rI.kind) TI.test(II.data) || (iI = this._getOrReturnCtx(II, iI), hI(iI, {
          validation: "ulid",
          code: PI.invalid_string,
          message: rI.message
        }), JI.GV());
        else if ("url" === rI.kind) try {
          new URL(II.data)
        } catch (pI) {
          iI = this._getOrReturnCtx(II, iI), hI(iI, {
            validation: "url",
            code: PI.invalid_string,
            message: rI.message
          }), JI.GV()
        } else if ("regex" === rI.kind) {
          rI.regex.lastIndex = 0;
          rI.regex.test(II.data) || (iI = this._getOrReturnCtx(II, iI), hI(iI, {
            validation: "regex",
            code: PI.invalid_string,
            message: rI.message
          }), JI.GV())
        } else if ("trim" === rI.kind) II.data = II.data.trim();
        else if ("includes" === rI.kind) II.data.includes(rI.value, rI.position) || (iI = this._getOrReturnCtx(II, iI), hI(iI, {
          code: PI.invalid_string,
          validation: {
            includes: rI.value,
            position: rI.position
          },
          message: rI.message
        }), JI.GV());
        else if ("toLowerCase" === rI.kind) II.data = II.data.toLowerCase();
        else if ("toUpperCase" === rI.kind) II.data = II.data.toUpperCase();
        else if ("startsWith" === rI.kind) II.data.startsWith(rI.value) || (iI = this._getOrReturnCtx(II, iI), hI(iI, {
          code: PI.invalid_string,
          validation: {
            startsWith: rI.value
          },
          message: rI.message
        }), JI.GV());
        else if ("endsWith" === rI.kind) II.data.endsWith(rI.value) || (iI = this._getOrReturnCtx(II, iI), hI(iI, {
          code: PI.invalid_string,
          validation: {
            endsWith: rI.value
          },
          message: rI.message
        }), JI.GV());
        else if ("datetime" === rI.kind) {
          IJ(rI).test(II.data) || (iI = this._getOrReturnCtx(II, iI), hI(iI, {
            code: PI.invalid_string,
            validation: "datetime",
            message: rI.message
          }), JI.GV())
        } else if ("date" === rI.kind) {
          zI.test(II.data) || (iI = this._getOrReturnCtx(II, iI), hI(iI, {
            code: PI.invalid_string,
            validation: "date",
            message: rI.message
          }), JI.GV())
        } else if ("time" === rI.kind) {
          new RegExp(`^${BI(rI)}$`).test(II.data) || (iI = this._getOrReturnCtx(II, iI), hI(iI, {
            code: PI.invalid_string,
            validation: "time",
            message: rI.message
          }), JI.GV())
        } else "duration" === rI.kind ? OI.test(II.data) || (iI = this._getOrReturnCtx(II, iI), hI(iI, {
          validation: "duration",
          code: PI.invalid_string,
          message: rI.message
        }), JI.GV()) : "ip" === rI.kind ? JJ(II.data, rI.version) || (iI = this._getOrReturnCtx(II, iI), hI(iI, {
          validation: "ip",
          code: PI.invalid_string,
          message: rI.message
        }), JI.GV()) : "base64" === rI.kind ? lI.test(II.data) || (iI = this._getOrReturnCtx(II, iI), hI(iI, {
          validation: "base64",
          code: PI.invalid_string,
          message: rI.message
        }), JI.GV()) : wI.assertNever(rI);
        return {
          status: JI.value,
          value: II.data
        }
      }
      _regex(II, JI, iI) {
        return this.refinement((JI => II.test(JI)), {
          validation: JI,
          code: PI.invalid_string,
          ...bI.errToObj(iI)
        })
      }
      _addCheck(II) {
        return new iJ({
          ...this._def,
          checks: [...this._def.checks, II]
        })
      }
      email(II) {
        return this._addCheck({
          kind: "email",
          ...bI.errToObj(II)
        })
      }
      url(II) {
        return this._addCheck({
          kind: "url",
          ...bI.errToObj(II)
        })
      }
      emoji(II) {
        return this._addCheck({
          kind: "emoji",
          ...bI.errToObj(II)
        })
      }
      uuid(II) {
        return this._addCheck({
          kind: "uuid",
          ...bI.errToObj(II)
        })
      }
      nanoid(II) {
        return this._addCheck({
          kind: "nanoid",
          ...bI.errToObj(II)
        })
      }
      cuid(II) {
        return this._addCheck({
          kind: "cuid",
          ...bI.errToObj(II)
        })
      }
      cuid2(II) {
        return this._addCheck({
          kind: "cuid2",
          ...bI.errToObj(II)
        })
      }
      ulid(II) {
        return this._addCheck({
          kind: "ulid",
          ...bI.errToObj(II)
        })
      }
      base64(II) {
        return this._addCheck({
          kind: "base64",
          ...bI.errToObj(II)
        })
      }
      ip(II) {
        return this._addCheck({
          kind: "ip",
          ...bI.errToObj(II)
        })
      }
      datetime(II) {
        var JI, iI;
        return "string" === typeof II ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: II
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === II || void 0 === II ? void 0 : II.precision) ? null : null === II || void 0 === II ? void 0 : II.precision,
          offset: null !== (JI = null === II || void 0 === II ? void 0 : II.offset) && void 0 !== JI && JI,
          local: null !== (iI = null === II || void 0 === II ? void 0 : II.local) && void 0 !== iI && iI,
          ...bI.errToObj(null === II || void 0 === II ? void 0 : II.message)
        })
      }
      date(II) {
        return this._addCheck({
          kind: "date",
          message: II
        })
      }
      time(II) {
        return "string" === typeof II ? this._addCheck({
          kind: "time",
          precision: null,
          message: II
        }) : this._addCheck({
          kind: "time",
          precision: "undefined" === typeof(null === II || void 0 === II ? void 0 : II.precision) ? null : null === II || void 0 === II ? void 0 : II.precision,
          ...bI.errToObj(null === II || void 0 === II ? void 0 : II.message)
        })
      }
      duration(II) {
        return this._addCheck({
          kind: "duration",
          ...bI.errToObj(II)
        })
      }
      regex(II, JI) {
        return this._addCheck({
          kind: "regex",
          regex: II,
          ...bI.errToObj(JI)
        })
      }
      includes(II, JI) {
        return this._addCheck({
          kind: "includes",
          value: II,
          position: null === JI || void 0 === JI ? void 0 : JI.position,
          ...bI.errToObj(null === JI || void 0 === JI ? void 0 : JI.message)
        })
      }
      startsWith(II, JI) {
        return this._addCheck({
          kind: "startsWith",
          value: II,
          ...bI.errToObj(JI)
        })
      }
      endsWith(II, JI) {
        return this._addCheck({
          kind: "endsWith",
          value: II,
          ...bI.errToObj(JI)
        })
      }
      min(II, JI) {
        return this._addCheck({
          kind: "min",
          value: II,
          ...bI.errToObj(JI)
        })
      }
      max(II, JI) {
        return this._addCheck({
          kind: "max",
          value: II,
          ...bI.errToObj(JI)
        })
      }
      length(II, JI) {
        return this._addCheck({
          kind: "length",
          value: II,
          ...bI.errToObj(JI)
        })
      }
      nonempty(II) {
        return this.min(1, bI.errToObj(II))
      }
      trim() {
        return new iJ({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new iJ({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new iJ({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((II => "datetime" === II.kind))
      }
      get isDate() {
        return !!this._def.checks.find((II => "date" === II.kind))
      }
      get isTime() {
        return !!this._def.checks.find((II => "time" === II.kind))
      }
      get isDuration() {
        return !!this._def.checks.find((II => "duration" === II.kind))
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
      get isNANOID() {
        return !!this._def.checks.find((II => "nanoid" === II.kind))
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
      get isBase64() {
        return !!this._def.checks.find((II => "base64" === II.kind))
      }
      get minLength() {
        let II = null;
        for (const JI of this._def.checks) "min" === JI.kind && (null === II || JI.value > II) && (II = JI.value);
        return II
      }
      get maxLength() {
        let II = null;
        for (const JI of this._def.checks) "max" === JI.kind && (null === II || JI.value < II) && (II = JI.value);
        return II
      }
    }

    function pJ(II, JI) {
      const iI = (II.toString().split(".")[1] || "").length,
        pI = (JI.toString().split(".")[1] || "").length,
        rI = iI > pI ? iI : pI;
      return parseInt(II.toFixed(rI).replace(".", "")) % parseInt(JI.toFixed(rI).replace(".", "")) / Math.pow(10, rI)
    }
    iJ.create = II => {
      var JI;
      return new iJ({
        checks: [],
        typeName: QJ.ZodString,
        coerce: null !== (JI = null === II || void 0 === II ? void 0 : II.coerce) && void 0 !== JI && JI,
        ...fI(II)
      })
    };
    class rJ extends sI {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(II) {
        this._def.coerce && (II.data = Number(II.data));
        if (this._getType(II) !== kI.number) {
          const JI = this._getOrReturnCtx(II);
          return hI(JI, {
            code: PI.invalid_type,
            expected: kI.number,
            received: JI.parsedType
          }), KI
        }
        let JI;
        const iI = new ZI;
        for (const pI of this._def.checks)
          if ("int" === pI.kind) wI.isInteger(II.data) || (JI = this._getOrReturnCtx(II, JI), hI(JI, {
            code: PI.invalid_type,
            expected: "integer",
            received: "float",
            message: pI.message
          }), iI.GV());
          else if ("min" === pI.kind) {
          (pI.inclusive ? II.data < pI.value : II.data <= pI.value) && (JI = this._getOrReturnCtx(II, JI), hI(JI, {
            code: PI.too_small,
            minimum: pI.value,
            type: "number",
            inclusive: pI.inclusive,
            exact: !1,
            message: pI.message
          }), iI.GV())
        } else if ("max" === pI.kind) {
          (pI.inclusive ? II.data > pI.value : II.data >= pI.value) && (JI = this._getOrReturnCtx(II, JI), hI(JI, {
            code: PI.too_big,
            maximum: pI.value,
            type: "number",
            inclusive: pI.inclusive,
            exact: !1,
            message: pI.message
          }), iI.GV())
        } else "multipleOf" === pI.kind ? 0 !== pJ(II.data, pI.value) && (JI = this._getOrReturnCtx(II, JI), hI(JI, {
          code: PI.not_multiple_of,
          multipleOf: pI.value,
          message: pI.message
        }), iI.GV()) : "finite" === pI.kind ? Number.isFinite(II.data) || (JI = this._getOrReturnCtx(II, JI), hI(JI, {
          code: PI.not_finite,
          message: pI.message
        }), iI.GV()) : wI.assertNever(pI);
        return {
          status: iI.value,
          value: II.data
        }
      }
      gte(II, JI) {
        return this.setLimit("min", II, !0, bI.toString(JI))
      }
      gt(II, JI) {
        return this.setLimit("min", II, !1, bI.toString(JI))
      }
      lte(II, JI) {
        return this.setLimit("max", II, !0, bI.toString(JI))
      }
      lt(II, JI) {
        return this.setLimit("max", II, !1, bI.toString(JI))
      }
      setLimit(II, JI, iI, pI) {
        return new rJ({
          ...this._def,
          checks: [...this._def.checks, {
            kind: II,
            value: JI,
            inclusive: iI,
            message: bI.toString(pI)
          }]
        })
      }
      _addCheck(II) {
        return new rJ({
          ...this._def,
          checks: [...this._def.checks, II]
        })
      }
      int(II) {
        return this._addCheck({
          kind: "int",
          message: bI.toString(II)
        })
      }
      positive(II) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: bI.toString(II)
        })
      }
      negative(II) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: bI.toString(II)
        })
      }
      nonpositive(II) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: bI.toString(II)
        })
      }
      nonnegative(II) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: bI.toString(II)
        })
      }
      multipleOf(II, JI) {
        return this._addCheck({
          kind: "multipleOf",
          value: II,
          message: bI.toString(JI)
        })
      }
      finite(II) {
        return this._addCheck({
          kind: "finite",
          message: bI.toString(II)
        })
      }
      safe(II) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: bI.toString(II)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: bI.toString(II)
        })
      }
      get minValue() {
        let II = null;
        for (const JI of this._def.checks) "min" === JI.kind && (null === II || JI.value > II) && (II = JI.value);
        return II
      }
      get maxValue() {
        let II = null;
        for (const JI of this._def.checks) "max" === JI.kind && (null === II || JI.value < II) && (II = JI.value);
        return II
      }
      get isInt() {
        return !!this._def.checks.find((II => "int" === II.kind || "multipleOf" === II.kind && wI.isInteger(II.value)))
      }
      get isFinite() {
        let II = null,
          JI = null;
        for (const iI of this._def.checks) {
          if ("finite" === iI.kind || "int" === iI.kind || "multipleOf" === iI.kind) return !0;
          "min" === iI.kind ? (null === JI || iI.value > JI) && (JI = iI.value) : "max" === iI.kind && (null === II || iI.value < II) && (II = iI.value)
        }
        return Number.isFinite(JI) && Number.isFinite(II)
      }
    }
    rJ.create = II => new rJ({
      checks: [],
      typeName: QJ.ZodNumber,
      coerce: (null === II || void 0 === II ? void 0 : II.coerce) || !1,
      ...fI(II)
    });
    class mJ extends sI {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(II) {
        this._def.coerce && (II.data = BigInt(II.data));
        if (this._getType(II) !== kI.bigint) {
          const JI = this._getOrReturnCtx(II);
          return hI(JI, {
            code: PI.invalid_type,
            expected: kI.bigint,
            received: JI.parsedType
          }), KI
        }
        let JI;
        const iI = new ZI;
        for (const pI of this._def.checks)
          if ("min" === pI.kind) {
            (pI.inclusive ? II.data < pI.value : II.data <= pI.value) && (JI = this._getOrReturnCtx(II, JI), hI(JI, {
              code: PI.too_small,
              type: "bigint",
              minimum: pI.value,
              inclusive: pI.inclusive,
              message: pI.message
            }), iI.GV())
          } else if ("max" === pI.kind) {
          (pI.inclusive ? II.data > pI.value : II.data >= pI.value) && (JI = this._getOrReturnCtx(II, JI), hI(JI, {
            code: PI.too_big,
            type: "bigint",
            maximum: pI.value,
            inclusive: pI.inclusive,
            message: pI.message
          }), iI.GV())
        } else "multipleOf" === pI.kind ? II.data % pI.value !== BigInt(0) && (JI = this._getOrReturnCtx(II, JI), hI(JI, {
          code: PI.not_multiple_of,
          multipleOf: pI.value,
          message: pI.message
        }), iI.GV()) : wI.assertNever(pI);
        return {
          status: iI.value,
          value: II.data
        }
      }
      gte(II, JI) {
        return this.setLimit("min", II, !0, bI.toString(JI))
      }
      gt(II, JI) {
        return this.setLimit("min", II, !1, bI.toString(JI))
      }
      lte(II, JI) {
        return this.setLimit("max", II, !0, bI.toString(JI))
      }
      lt(II, JI) {
        return this.setLimit("max", II, !1, bI.toString(JI))
      }
      setLimit(II, JI, iI, pI) {
        return new mJ({
          ...this._def,
          checks: [...this._def.checks, {
            kind: II,
            value: JI,
            inclusive: iI,
            message: bI.toString(pI)
          }]
        })
      }
      _addCheck(II) {
        return new mJ({
          ...this._def,
          checks: [...this._def.checks, II]
        })
      }
      positive(II) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: bI.toString(II)
        })
      }
      negative(II) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: bI.toString(II)
        })
      }
      nonpositive(II) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: bI.toString(II)
        })
      }
      nonnegative(II) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: bI.toString(II)
        })
      }
      multipleOf(II, JI) {
        return this._addCheck({
          kind: "multipleOf",
          value: II,
          message: bI.toString(JI)
        })
      }
      get minValue() {
        let II = null;
        for (const JI of this._def.checks) "min" === JI.kind && (null === II || JI.value > II) && (II = JI.value);
        return II
      }
      get maxValue() {
        let II = null;
        for (const JI of this._def.checks) "max" === JI.kind && (null === II || JI.value < II) && (II = JI.value);
        return II
      }
    }
    mJ.create = II => {
      var JI;
      return new mJ({
        checks: [],
        typeName: QJ.ZodBigInt,
        coerce: null !== (JI = null === II || void 0 === II ? void 0 : II.coerce) && void 0 !== JI && JI,
        ...fI(II)
      })
    };
    class EJ extends sI {
      _parse(II) {
        this._def.coerce && (II.data = Boolean(II.data));
        if (this._getType(II) !== kI.boolean) {
          const JI = this._getOrReturnCtx(II);
          return hI(JI, {
            code: PI.invalid_type,
            expected: kI.boolean,
            received: JI.parsedType
          }), KI
        }
        return cI(II.data)
      }
    }
    EJ.create = II => new EJ({
      typeName: QJ.ZodBoolean,
      coerce: (null === II || void 0 === II ? void 0 : II.coerce) || !1,
      ...fI(II)
    });
    class gJ extends sI {
      _parse(II) {
        this._def.coerce && (II.data = new Date(II.data));
        if (this._getType(II) !== kI.date) {
          const JI = this._getOrReturnCtx(II);
          return hI(JI, {
            code: PI.invalid_type,
            expected: kI.date,
            received: JI.parsedType
          }), KI
        }
        if (isNaN(II.data.getTime())) {
          return hI(this._getOrReturnCtx(II), {
            code: PI.invalid_date
          }), KI
        }
        const JI = new ZI;
        let iI;
        for (const pI of this._def.checks) "min" === pI.kind ? II.data.getTime() < pI.value && (iI = this._getOrReturnCtx(II, iI), hI(iI, {
          code: PI.too_small,
          message: pI.message,
          inclusive: !0,
          exact: !1,
          minimum: pI.value,
          type: "date"
        }), JI.GV()) : "max" === pI.kind ? II.data.getTime() > pI.value && (iI = this._getOrReturnCtx(II, iI), hI(iI, {
          code: PI.too_big,
          message: pI.message,
          inclusive: !0,
          exact: !1,
          maximum: pI.value,
          type: "date"
        }), JI.GV()) : wI.assertNever(pI);
        return {
          status: JI.value,
          value: new Date(II.data.getTime())
        }
      }
      _addCheck(II) {
        return new gJ({
          ...this._def,
          checks: [...this._def.checks, II]
        })
      }
      min(II, JI) {
        return this._addCheck({
          kind: "min",
          value: II.getTime(),
          message: bI.toString(JI)
        })
      }
      max(II, JI) {
        return this._addCheck({
          kind: "max",
          value: II.getTime(),
          message: bI.toString(JI)
        })
      }
      get minDate() {
        let II = null;
        for (const JI of this._def.checks) "min" === JI.kind && (null === II || JI.value > II) && (II = JI.value);
        return null != II ? new Date(II) : null
      }
      get maxDate() {
        let II = null;
        for (const JI of this._def.checks) "max" === JI.kind && (null === II || JI.value < II) && (II = JI.value);
        return null != II ? new Date(II) : null
      }
    }
    gJ.create = II => new gJ({
      checks: [],
      coerce: (null === II || void 0 === II ? void 0 : II.coerce) || !1,
      typeName: QJ.ZodDate,
      ...fI(II)
    });
    class wJ extends sI {
      _parse(II) {
        if (this._getType(II) !== kI.symbol) {
          const JI = this._getOrReturnCtx(II);
          return hI(JI, {
            code: PI.invalid_type,
            expected: kI.symbol,
            received: JI.parsedType
          }), KI
        }
        return cI(II.data)
      }
    }
    wJ.create = II => new wJ({
      typeName: QJ.ZodSymbol,
      ...fI(II)
    });
    class MJ extends sI {
      _parse(II) {
        if (this._getType(II) !== kI.undefined) {
          const JI = this._getOrReturnCtx(II);
          return hI(JI, {
            code: PI.invalid_type,
            expected: kI.undefined,
            received: JI.parsedType
          }), KI
        }
        return cI(II.data)
      }
    }
    MJ.create = II => new MJ({
      typeName: QJ.ZodUndefined,
      ...fI(II)
    });
    class uJ extends sI {
      _parse(II) {
        if (this._getType(II) !== kI.null) {
          const JI = this._getOrReturnCtx(II);
          return hI(JI, {
            code: PI.invalid_type,
            expected: kI.null,
            received: JI.parsedType
          }), KI
        }
        return cI(II.data)
      }
    }
    uJ.create = II => new uJ({
      typeName: QJ.ZodNull,
      ...fI(II)
    });
    class xJ extends sI {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(II) {
        return cI(II.data)
      }
    }
    xJ.create = II => new xJ({
      typeName: QJ.ZodAny,
      ...fI(II)
    });
    class kJ extends sI {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(II) {
        return cI(II.data)
      }
    }
    kJ.create = II => new kJ({
      typeName: QJ.ZodUnknown,
      ...fI(II)
    });
    class eJ extends sI {
      _parse(II) {
        const JI = this._getOrReturnCtx(II);
        return hI(JI, {
          code: PI.invalid_type,
          expected: kI.never,
          received: JI.parsedType
        }), KI
      }
    }
    eJ.create = II => new eJ({
      typeName: QJ.ZodNever,
      ...fI(II)
    });
    class PJ extends sI {
      _parse(II) {
        if (this._getType(II) !== kI.undefined) {
          const JI = this._getOrReturnCtx(II);
          return hI(JI, {
            code: PI.invalid_type,
            expected: kI.void,
            received: JI.parsedType
          }), KI
        }
        return cI(II.data)
      }
    }
    PJ.create = II => new PJ({
      typeName: QJ.ZodVoid,
      ...fI(II)
    });
    class DJ extends sI {
      _parse(II) {
        const {
          ctx: JI,
          status: iI
        } = this._processInputParams(II), pI = this._def;
        if (JI.parsedType !== kI.array) return hI(JI, {
          code: PI.invalid_type,
          expected: kI.array,
          received: JI.parsedType
        }), KI;
        if (null !== pI.exactLength) {
          const II = JI.data.length > pI.exactLength.value,
            rI = JI.data.length < pI.exactLength.value;
          (II || rI) && (hI(JI, {
            code: II ? PI.too_big : PI.too_small,
            minimum: rI ? pI.exactLength.value : void 0,
            maximum: II ? pI.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: pI.exactLength.message
          }), iI.GV())
        }
        if (null !== pI.minLength && JI.data.length < pI.minLength.value && (hI(JI, {
            code: PI.too_small,
            minimum: pI.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: pI.minLength.message
          }), iI.GV()), null !== pI.maxLength && JI.data.length > pI.maxLength.value && (hI(JI, {
            code: PI.too_big,
            maximum: pI.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: pI.maxLength.message
          }), iI.GV()), JI.common.async) return Promise.all([...JI.data].map(((II, iI) => pI.type._parseAsync(new jI(JI, II, JI.path, iI))))).then((II => ZI.mergeArray(iI, II)));
        const rI = [...JI.data].map(((II, iI) => pI.type._parseSync(new jI(JI, II, JI.path, iI))));
        return ZI.mergeArray(iI, rI)
      }
      get element() {
        return this._def.type
      }
      min(II, JI) {
        return new DJ({
          ...this._def,
          minLength: {
            value: II,
            message: bI.toString(JI)
          }
        })
      }
      max(II, JI) {
        return new DJ({
          ...this._def,
          maxLength: {
            value: II,
            message: bI.toString(JI)
          }
        })
      }
      length(II, JI) {
        return new DJ({
          ...this._def,
          exactLength: {
            value: II,
            message: bI.toString(JI)
          }
        })
      }
      nonempty(II) {
        return this.min(1, II)
      }
    }

    function LJ(II) {
      if (II instanceof XJ) {
        const JI = {};
        for (const iI in II.shape) {
          const pI = II.shape[iI];
          JI[iI] = oJ.create(LJ(pI))
        }
        return new XJ({
          ...II._def,
          shape: () => JI
        })
      }
      return II instanceof DJ ? new DJ({
        ...II._def,
        type: LJ(II.element)
      }) : II instanceof oJ ? oJ.create(LJ(II.unwrap())) : II instanceof fJ ? fJ.create(LJ(II.unwrap())) : II instanceof yJ ? yJ.create(II.items.map((II => LJ(II)))) : II
    }
    DJ.create = (II, JI) => new DJ({
      type: II,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: QJ.ZodArray,
      ...fI(JI)
    });
    class XJ extends sI {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const II = this._def.shape(),
          JI = wI.objectKeys(II);
        return this._cached = {
          shape: II,
          keys: JI
        }
      }
      _parse(II) {
        if (this._getType(II) !== kI.object) {
          const JI = this._getOrReturnCtx(II);
          return hI(JI, {
            code: PI.invalid_type,
            expected: kI.object,
            received: JI.parsedType
          }), KI
        }
        const {
          status: JI,
          ctx: iI
        } = this._processInputParams(II), {
          shape: pI,
          keys: rI
        } = this._getCached(), mI = [];
        if (!(this._def.catchall instanceof eJ && "strip" === this._def.unknownKeys))
          for (const gI in iI.data) rI.includes(gI) || mI.push(gI);
        const EI = [];
        for (const gI of rI) {
          const II = pI[gI],
            JI = iI.data[gI];
          EI.push({
            key: {
              status: "valid",
              value: gI
            },
            value: II._parse(new jI(iI, JI, iI.path, gI)),
            alwaysSet: gI in iI.data
          })
        }
        if (this._def.catchall instanceof eJ) {
          const II = this._def.unknownKeys;
          if ("passthrough" === II)
            for (const JI of mI) EI.push({
              key: {
                status: "valid",
                value: JI
              },
              value: {
                status: "valid",
                value: iI.data[JI]
              }
            });
          else if ("strict" === II) mI.length > 0 && (hI(iI, {
            code: PI.unrecognized_keys,
            keys: mI
          }), JI.GV());
          else if ("strip" !== II) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const II = this._def.catchall;
          for (const JI of mI) {
            const pI = iI.data[JI];
            EI.push({
              key: {
                status: "valid",
                value: JI
              },
              value: II._parse(new jI(iI, pI, iI.path, JI)),
              alwaysSet: JI in iI.data
            })
          }
        }
        return iI.common.async ? Promise.resolve().then((async () => {
          const II = [];
          for (const JI of EI) {
            const iI = await JI.key,
              pI = await JI.value;
            II.push({
              key: iI,
              value: pI,
              alwaysSet: JI.alwaysSet
            })
          }
          return II
        })).then((II => ZI.mergeObjectSync(JI, II))) : ZI.mergeObjectSync(JI, EI)
      }
      get shape() {
        return this._def.shape()
      }
      strict(II) {
        return bI.errToObj, new XJ({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== II ? {
            errorMap: (JI, iI) => {
              var pI, rI, mI, EI;
              const gI = null !== (mI = null === (rI = (pI = this._def).errorMap) || void 0 === rI ? void 0 : rI.call(pI, JI, iI).message) && void 0 !== mI ? mI : iI.defaultError;
              return "unrecognized_keys" === JI.code ? {
                message: null !== (EI = bI.errToObj(II).message) && void 0 !== EI ? EI : gI
              } : {
                message: gI
              }
            }
          } : {}
        })
      }
      strip() {
        return new XJ({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new XJ({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(II) {
        return new XJ({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...II
          })
        })
      }
      merge(II) {
        return new XJ({
          unknownKeys: II._def.unknownKeys,
          catchall: II._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...II._def.shape()
          }),
          typeName: QJ.ZodObject
        })
      }
      setKey(II, JI) {
        return this.augment({
          [II]: JI
        })
      }
      catchall(II) {
        return new XJ({
          ...this._def,
          catchall: II
        })
      }
      Le(II) {
        const JI = {};
        return wI.objectKeys(II).forEach((iI => {
          II[iI] && this.shape[iI] && (JI[iI] = this.shape[iI])
        })), new XJ({
          ...this._def,
          shape: () => JI
        })
      }
      omit(II) {
        const JI = {};
        return wI.objectKeys(this.shape).forEach((iI => {
          II[iI] || (JI[iI] = this.shape[iI])
        })), new XJ({
          ...this._def,
          shape: () => JI
        })
      }
      deepPartial() {
        return LJ(this)
      }
      partial(II) {
        const JI = {};
        return wI.objectKeys(this.shape).forEach((iI => {
          const pI = this.shape[iI];
          II && !II[iI] ? JI[iI] = pI : JI[iI] = pI.optional()
        })), new XJ({
          ...this._def,
          shape: () => JI
        })
      }
      required(II) {
        const JI = {};
        return wI.objectKeys(this.shape).forEach((iI => {
          if (II && !II[iI]) JI[iI] = this.shape[iI];
          else {
            let II = this.shape[iI];
            for (; II instanceof oJ;) II = II._def.innerType;
            JI[iI] = II
          }
        })), new XJ({
          ...this._def,
          shape: () => JI
        })
      }
      keyof() {
        return VJ(wI.objectKeys(this.shape))
      }
    }
    XJ.create = (II, JI) => new XJ({
      shape: () => II,
      unknownKeys: "strip",
      catchall: eJ.create(),
      typeName: QJ.ZodObject,
      ...fI(JI)
    }), XJ.strictCreate = (II, JI) => new XJ({
      shape: () => II,
      unknownKeys: "strict",
      catchall: eJ.create(),
      typeName: QJ.ZodObject,
      ...fI(JI)
    }), XJ.lazycreate = (II, JI) => new XJ({
      shape: II,
      unknownKeys: "strip",
      catchall: eJ.create(),
      typeName: QJ.ZodObject,
      ...fI(JI)
    });
    class HJ extends sI {
      _parse(II) {
        const {
          ctx: JI
        } = this._processInputParams(II), iI = this._def.options;
        if (JI.common.async) return Promise.all(iI.map((async II => {
          const iI = {
            ...JI,
            common: {
              ...JI.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await II._parseAsync({
              data: JI.data,
              path: JI.path,
              parent: iI
            }),
            ctx: iI
          }
        }))).then((function(II) {
          for (const JI of II)
            if ("valid" === JI.result.status) return JI.result;
          for (const pI of II)
            if ("GV" === pI.result.status) return JI.common.issues.push(...pI.ctx.common.issues), pI.result;
          const iI = II.map((II => new DI(II.ctx.common.issues)));
          return hI(JI, {
            code: PI.invalid_union,
            unionErrors: iI
          }), KI
        }));
        {
          let II;
          const pI = [];
          for (const mI of iI) {
            const iI = {
                ...JI,
                common: {
                  ...JI.common,
                  issues: []
                },
                parent: null
              },
              rI = mI._parseSync({
                data: JI.data,
                path: JI.path,
                parent: iI
              });
            if ("valid" === rI.status) return rI;
            "GV" !== rI.status || II || (II = {
              result: rI,
              ctx: iI
            }), iI.common.issues.length && pI.push(iI.common.issues)
          }
          if (II) return JI.common.issues.push(...II.ctx.common.issues), II.result;
          const rI = pI.map((II => new DI(II)));
          return hI(JI, {
            code: PI.invalid_union,
            unionErrors: rI
          }), KI
        }
      }
      get options() {
        return this._def.options
      }
    }
    HJ.create = (II, JI) => new HJ({
      options: II,
      typeName: QJ.ZodUnion,
      ...fI(JI)
    });
    const qJ = II => II instanceof NJ ? qJ(II.schema) : II instanceof jJ ? qJ(II.innerType()) : II instanceof AJ ? [II.value] : II instanceof bJ ? II.options : II instanceof WJ ? wI.objectValues(II.enum) : II instanceof sJ ? qJ(II._def.innerType) : II instanceof MJ ? [void 0] : II instanceof uJ ? [null] : II instanceof oJ ? [void 0, ...qJ(II.unwrap())] : II instanceof fJ ? [null, ...qJ(II.unwrap())] : II instanceof dJ || II instanceof OJ ? qJ(II.unwrap()) : II instanceof tJ ? qJ(II._def.innerType) : [];
    class hJ extends sI {
      _parse(II) {
        const {
          ctx: JI
        } = this._processInputParams(II);
        if (JI.parsedType !== kI.object) return hI(JI, {
          code: PI.invalid_type,
          expected: kI.object,
          received: JI.parsedType
        }), KI;
        const iI = this.discriminator,
          pI = JI.data[iI],
          rI = this.optionsMap.get(pI);
        return rI ? JI.common.async ? rI._parseAsync({
          data: JI.data,
          path: JI.path,
          parent: JI
        }) : rI._parseSync({
          data: JI.data,
          path: JI.path,
          parent: JI
        }) : (hI(JI, {
          code: PI.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [iI]
        }), KI)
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
      static create(II, JI, iI) {
        const pI = new Map;
        for (const rI of JI) {
          const JI = qJ(rI.shape[II]);
          if (!JI.length) throw new Error(`A discriminator value for key \`${II}\` could not be extracted from all schema options`);
          for (const iI of JI) {
            if (pI.has(iI)) throw new Error(`Discriminator property ${String(II)} has duplicate value ${String(iI)}`);
            pI.set(iI, rI)
          }
        }
        return new hJ({
          typeName: QJ.ZodDiscriminatedUnion,
          discriminator: II,
          options: JI,
          optionsMap: pI,
          ...fI(iI)
        })
      }
    }

    function ZJ(II, JI) {
      const iI = eI(II),
        pI = eI(JI);
      if (II === JI) return {
        valid: !0,
        data: II
      };
      if (iI === kI.object && pI === kI.object) {
        const iI = wI.objectKeys(JI),
          pI = wI.objectKeys(II).filter((II => -1 !== iI.indexOf(II))),
          rI = {
            ...II,
            ...JI
          };
        for (const mI of pI) {
          const iI = ZJ(II[mI], JI[mI]);
          if (!iI.valid) return {
            valid: !1
          };
          rI[mI] = iI.data
        }
        return {
          valid: !0,
          data: rI
        }
      }
      if (iI === kI.array && pI === kI.array) {
        if (II.length !== JI.length) return {
          valid: !1
        };
        const iI = [];
        for (let pI = 0; pI < II.length; pI++) {
          const rI = ZJ(II[pI], JI[pI]);
          if (!rI.valid) return {
            valid: !1
          };
          iI.push(rI.data)
        }
        return {
          valid: !0,
          data: iI
        }
      }
      return iI === kI.date && pI === kI.date && +II === +JI ? {
        valid: !0,
        data: II
      } : {
        valid: !1
      }
    }
    class KJ extends sI {
      _parse(II) {
        const {
          status: JI,
          ctx: iI
        } = this._processInputParams(II), pI = (II, pI) => {
          if (nI(II) || nI(pI)) return KI;
          const rI = ZJ(II.value, pI.value);
          return rI.valid ? ((CI(II) || CI(pI)) && JI.GV(), {
            status: JI.value,
            value: rI.data
          }) : (hI(iI, {
            code: PI.invalid_intersection_types
          }), KI)
        };
        return iI.common.async ? Promise.all([this._def.left._parseAsync({
          data: iI.data,
          path: iI.path,
          parent: iI
        }), this._def.right._parseAsync({
          data: iI.data,
          path: iI.path,
          parent: iI
        })]).then((II => {
          let [JI, iI] = II;
          return pI(JI, iI)
        })) : pI(this._def.left._parseSync({
          data: iI.data,
          path: iI.path,
          parent: iI
        }), this._def.right._parseSync({
          data: iI.data,
          path: iI.path,
          parent: iI
        }))
      }
    }
    KJ.create = (II, JI, iI) => new KJ({
      left: II,
      right: JI,
      typeName: QJ.ZodIntersection,
      ...fI(iI)
    });
    class yJ extends sI {
      _parse(II) {
        const {
          status: JI,
          ctx: iI
        } = this._processInputParams(II);
        if (iI.parsedType !== kI.array) return hI(iI, {
          code: PI.invalid_type,
          expected: kI.array,
          received: iI.parsedType
        }), KI;
        if (iI.data.length < this._def.items.length) return hI(iI, {
          code: PI.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), KI;
        !this._def.rest && iI.data.length > this._def.items.length && (hI(iI, {
          code: PI.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), JI.GV());
        const pI = [...iI.data].map(((II, JI) => {
          const pI = this._def.items[JI] || this._def.rest;
          return pI ? pI._parse(new jI(iI, II, iI.path, JI)) : null
        })).filter((II => !!II));
        return iI.common.async ? Promise.all(pI).then((II => ZI.mergeArray(JI, II))) : ZI.mergeArray(JI, pI)
      }
      get items() {
        return this._def.items
      }
      rest(II) {
        return new yJ({
          ...this._def,
          rest: II
        })
      }
    }
    yJ.create = (II, JI) => {
      if (!Array.isArray(II)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new yJ({
        items: II,
        typeName: QJ.ZodTuple,
        rest: null,
        ...fI(JI)
      })
    };
    class cJ extends sI {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(II) {
        const {
          status: JI,
          ctx: iI
        } = this._processInputParams(II);
        if (iI.parsedType !== kI.object) return hI(iI, {
          code: PI.invalid_type,
          expected: kI.object,
          received: iI.parsedType
        }), KI;
        const pI = [],
          rI = this._def.keyType,
          mI = this._def.valueType;
        for (const EI in iI.data) pI.push({
          key: rI._parse(new jI(iI, EI, iI.path, EI)),
          value: mI._parse(new jI(iI, iI.data[EI], iI.path, EI)),
          alwaysSet: EI in iI.data
        });
        return iI.common.async ? ZI.mergeObjectAsync(JI, pI) : ZI.mergeObjectSync(JI, pI)
      }
      get element() {
        return this._def.valueType
      }
      static create(II, JI, iI) {
        return new cJ(JI instanceof sI ? {
          keyType: II,
          valueType: JI,
          typeName: QJ.ZodRecord,
          ...fI(iI)
        } : {
          keyType: iJ.create(),
          valueType: II,
          typeName: QJ.ZodRecord,
          ...fI(JI)
        })
      }
    }
    class nJ extends sI {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(II) {
        const {
          status: JI,
          ctx: iI
        } = this._processInputParams(II);
        if (iI.parsedType !== kI.map) return hI(iI, {
          code: PI.invalid_type,
          expected: kI.map,
          received: iI.parsedType
        }), KI;
        const pI = this._def.keyType,
          rI = this._def.valueType,
          mI = [...iI.data.entries()].map(((II, JI) => {
            let [mI, EI] = II;
            return {
              key: pI._parse(new jI(iI, mI, iI.path, [JI, "key"])),
              value: rI._parse(new jI(iI, EI, iI.path, [JI, "value"]))
            }
          }));
        if (iI.common.async) {
          const II = new Map;
          return Promise.resolve().then((async () => {
            for (const iI of mI) {
              const pI = await iI.key,
                rI = await iI.value;
              if ("aborted" === pI.status || "aborted" === rI.status) return KI;
              "GV" !== pI.status && "GV" !== rI.status || JI.GV(), II.set(pI.value, rI.value)
            }
            return {
              status: JI.value,
              value: II
            }
          }))
        } {
          const II = new Map;
          for (const iI of mI) {
            const pI = iI.key,
              rI = iI.value;
            if ("aborted" === pI.status || "aborted" === rI.status) return KI;
            "GV" !== pI.status && "GV" !== rI.status || JI.GV(), II.set(pI.value, rI.value)
          }
          return {
            status: JI.value,
            value: II
          }
        }
      }
    }
    nJ.create = (II, JI, iI) => new nJ({
      valueType: JI,
      keyType: II,
      typeName: QJ.ZodMap,
      ...fI(iI)
    });
    class CJ extends sI {
      _parse(II) {
        const {
          status: JI,
          ctx: iI
        } = this._processInputParams(II);
        if (iI.parsedType !== kI.set) return hI(iI, {
          code: PI.invalid_type,
          expected: kI.set,
          received: iI.parsedType
        }), KI;
        const pI = this._def;
        null !== pI.minSize && iI.data.size < pI.minSize.value && (hI(iI, {
          code: PI.too_small,
          minimum: pI.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: pI.minSize.message
        }), JI.GV()), null !== pI.maxSize && iI.data.size > pI.maxSize.value && (hI(iI, {
          code: PI.too_big,
          maximum: pI.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: pI.maxSize.message
        }), JI.GV());
        const rI = this._def.valueType;

        function mI(II) {
          const iI = new Set;
          for (const pI of II) {
            if ("aborted" === pI.status) return KI;
            "GV" === pI.status && JI.GV(), iI.add(pI.value)
          }
          return {
            status: JI.value,
            value: iI
          }
        }
        const EI = [...iI.data.values()].map(((II, JI) => rI._parse(new jI(iI, II, iI.path, JI))));
        return iI.common.async ? Promise.all(EI).then((II => mI(II))) : mI(EI)
      }
      min(II, JI) {
        return new CJ({
          ...this._def,
          minSize: {
            value: II,
            message: bI.toString(JI)
          }
        })
      }
      max(II, JI) {
        return new CJ({
          ...this._def,
          maxSize: {
            value: II,
            message: bI.toString(JI)
          }
        })
      }
      size(II, JI) {
        return this.min(II, JI).max(II, JI)
      }
      nonempty(II) {
        return this.min(1, II)
      }
    }
    CJ.create = (II, JI) => new CJ({
      valueType: II,
      minSize: null,
      maxSize: null,
      typeName: QJ.ZodSet,
      ...fI(JI)
    });
    class FJ extends sI {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(II) {
        const {
          ctx: JI
        } = this._processInputParams(II);
        if (JI.parsedType !== kI.function) return hI(JI, {
          code: PI.invalid_type,
          expected: kI.function,
          received: JI.parsedType
        }), KI;

        function iI(II, iI) {
          return qI({
            data: II,
            path: JI.path,
            errorMaps: [JI.common.contextualErrorMap, JI.schemaErrorMap, HI(), LI].filter((II => !!II)),
            issueData: {
              code: PI.invalid_arguments,
              argumentsError: iI
            }
          })
        }

        function pI(II, iI) {
          return qI({
            data: II,
            path: JI.path,
            errorMaps: [JI.common.contextualErrorMap, JI.schemaErrorMap, HI(), LI].filter((II => !!II)),
            issueData: {
              code: PI.invalid_return_type,
              returnTypeError: iI
            }
          })
        }
        const rI = {
            errorMap: JI.common.contextualErrorMap
          },
          mI = JI.data;
        if (this._def.returns instanceof GJ) {
          const II = this;
          return cI((async function() {
            for (var JI = arguments.length, EI = new Array(JI), gI = 0; gI < JI; gI++) EI[gI] = arguments[gI];
            const wI = new DI([]),
              MI = await II._def.args.parseAsync(EI, rI).catch((II => {
                throw wI.addIssue(iI(EI, II)), wI
              })),
              uI = await Reflect.apply(mI, this, MI);
            return await II._def.returns._def.type.parseAsync(uI, rI).catch((II => {
              throw wI.addIssue(pI(uI, II)), wI
            }))
          }))
        } {
          const II = this;
          return cI((function() {
            for (var JI = arguments.length, EI = new Array(JI), gI = 0; gI < JI; gI++) EI[gI] = arguments[gI];
            const wI = II._def.args.safeParse(EI, rI);
            if (!wI.success) throw new DI([iI(EI, wI.error)]);
            const MI = Reflect.apply(mI, this, wI.data),
              uI = II._def.returns.safeParse(MI, rI);
            if (!uI.success) throw new DI([pI(MI, uI.error)]);
            return uI.data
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
        for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
        return new FJ({
          ...this._def,
          args: yJ.create(JI).rest(kJ.create())
        })
      }
      returns(II) {
        return new FJ({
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
      static create(II, JI, iI) {
        return new FJ({
          args: II || yJ.create([]).rest(kJ.create()),
          returns: JI || kJ.create(),
          typeName: QJ.ZodFunction,
          ...fI(iI)
        })
      }
    }
    class NJ extends sI {
      get schema() {
        return this._def.getter()
      }
      _parse(II) {
        const {
          ctx: JI
        } = this._processInputParams(II);
        return this._def.getter()._parse({
          data: JI.data,
          path: JI.path,
          parent: JI
        })
      }
    }
    NJ.create = (II, JI) => new NJ({
      getter: II,
      typeName: QJ.ZodLazy,
      ...fI(JI)
    });
    class AJ extends sI {
      _parse(II) {
        if (II.data !== this._def.value) {
          const JI = this._getOrReturnCtx(II);
          return hI(JI, {
            received: JI.data,
            code: PI.invalid_literal,
            expected: this._def.value
          }), KI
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

    function VJ(II, JI) {
      return new bJ({
        values: II,
        typeName: QJ.ZodEnum,
        ...fI(JI)
      })
    }
    AJ.create = (II, JI) => new AJ({
      value: II,
      typeName: QJ.ZodLiteral,
      ...fI(JI)
    });
    class bJ extends sI {
      constructor() {
        super(...arguments), WI.set(this, void 0)
      }
      _parse(II) {
        if ("string" !== typeof II.data) {
          const JI = this._getOrReturnCtx(II),
            iI = this._def.values;
          return hI(JI, {
            expected: wI.joinValues(iI),
            received: JI.parsedType,
            code: PI.invalid_type
          }), KI
        }
        if (AI(this, WI) || VI(this, WI, new Set(this._def.values)), !AI(this, WI).has(II.data)) {
          const JI = this._getOrReturnCtx(II),
            iI = this._def.values;
          return hI(JI, {
            received: JI.data,
            code: PI.invalid_enum_value,
            options: iI
          }), KI
        }
        return cI(II.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const II = {};
        for (const JI of this._def.values) II[JI] = JI;
        return II
      }
      get Values() {
        const II = {};
        for (const JI of this._def.values) II[JI] = JI;
        return II
      }
      get Enum() {
        const II = {};
        for (const JI of this._def.values) II[JI] = JI;
        return II
      }
      extract(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return bJ.create(II, {
          ...this._def,
          ...JI
        })
      }
      exclude(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return bJ.create(this.options.filter((JI => !II.includes(JI))), {
          ...this._def,
          ...JI
        })
      }
    }
    WI = new WeakMap, bJ.create = VJ;
    class WJ extends sI {
      constructor() {
        super(...arguments), GI.set(this, void 0)
      }
      _parse(II) {
        const JI = wI.getValidEnumValues(this._def.values),
          iI = this._getOrReturnCtx(II);
        if (iI.parsedType !== kI.string && iI.parsedType !== kI.number) {
          const II = wI.objectValues(JI);
          return hI(iI, {
            expected: wI.joinValues(II),
            received: iI.parsedType,
            code: PI.invalid_type
          }), KI
        }
        if (AI(this, GI) || VI(this, GI, new Set(wI.getValidEnumValues(this._def.values))), !AI(this, GI).has(II.data)) {
          const II = wI.objectValues(JI);
          return hI(iI, {
            received: iI.data,
            code: PI.invalid_enum_value,
            options: II
          }), KI
        }
        return cI(II.data)
      }
      get enum() {
        return this._def.values
      }
    }
    GI = new WeakMap, WJ.create = (II, JI) => new WJ({
      values: II,
      typeName: QJ.ZodNativeEnum,
      ...fI(JI)
    });
    class GJ extends sI {
      unwrap() {
        return this._def.type
      }
      _parse(II) {
        const {
          ctx: JI
        } = this._processInputParams(II);
        if (JI.parsedType !== kI.promise && !1 === JI.common.async) return hI(JI, {
          code: PI.invalid_type,
          expected: kI.promise,
          received: JI.parsedType
        }), KI;
        const iI = JI.parsedType === kI.promise ? JI.data : Promise.resolve(JI.data);
        return cI(iI.then((II => this._def.type.parseAsync(II, {
          path: JI.path,
          errorMap: JI.common.contextualErrorMap
        }))))
      }
    }
    GJ.create = (II, JI) => new GJ({
      type: II,
      typeName: QJ.ZodPromise,
      ...fI(JI)
    });
    class jJ extends sI {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === QJ.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(II) {
        const {
          status: JI,
          ctx: iI
        } = this._processInputParams(II), pI = this._def.effect || null, rI = {
          addIssue: II => {
            hI(iI, II), II.fatal ? JI.abort() : JI.GV()
          },
          get path() {
            return iI.path
          }
        };
        if (rI.addIssue = rI.addIssue.bind(rI), "preprocess" === pI.type) {
          const II = pI.transform(iI.data, rI);
          if (iI.common.async) return Promise.resolve(II).then((async II => {
            if ("aborted" === JI.value) return KI;
            const pI = await this._def.schema._parseAsync({
              data: II,
              path: iI.path,
              parent: iI
            });
            return "aborted" === pI.status ? KI : "GV" === pI.status || "GV" === JI.value ? yI(pI.value) : pI
          }));
          {
            if ("aborted" === JI.value) return KI;
            const pI = this._def.schema._parseSync({
              data: II,
              path: iI.path,
              parent: iI
            });
            return "aborted" === pI.status ? KI : "GV" === pI.status || "GV" === JI.value ? yI(pI.value) : pI
          }
        }
        if ("refinement" === pI.type) {
          const II = II => {
            const JI = pI.refinement(II, rI);
            if (iI.common.async) return Promise.resolve(JI);
            if (JI instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return II
          };
          if (!1 === iI.common.async) {
            const pI = this._def.schema._parseSync({
              data: iI.data,
              path: iI.path,
              parent: iI
            });
            return "aborted" === pI.status ? KI : ("GV" === pI.status && JI.GV(), II(pI.value), {
              status: JI.value,
              value: pI.value
            })
          }
          return this._def.schema._parseAsync({
            data: iI.data,
            path: iI.path,
            parent: iI
          }).then((iI => "aborted" === iI.status ? KI : ("GV" === iI.status && JI.GV(), II(iI.value).then((() => ({
            status: JI.value,
            value: iI.value
          }))))))
        }
        if ("transform" === pI.type) {
          if (!1 === iI.common.async) {
            const II = this._def.schema._parseSync({
              data: iI.data,
              path: iI.path,
              parent: iI
            });
            if (!FI(II)) return II;
            const mI = pI.transform(II.value, rI);
            if (mI instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: JI.value,
              value: mI
            }
          }
          return this._def.schema._parseAsync({
            data: iI.data,
            path: iI.path,
            parent: iI
          }).then((II => FI(II) ? Promise.resolve(pI.transform(II.value, rI)).then((II => ({
            status: JI.value,
            value: II
          }))) : II))
        }
        wI.assertNever(pI)
      }
    }
    jJ.create = (II, JI, iI) => new jJ({
      schema: II,
      typeName: QJ.ZodEffects,
      effect: JI,
      ...fI(iI)
    }), jJ.createWithPreprocess = (II, JI, iI) => new jJ({
      schema: JI,
      effect: {
        type: "preprocess",
        transform: II
      },
      typeName: QJ.ZodEffects,
      ...fI(iI)
    });
    class oJ extends sI {
      _parse(II) {
        return this._getType(II) === kI.undefined ? cI(void 0) : this._def.innerType._parse(II)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    oJ.create = (II, JI) => new oJ({
      innerType: II,
      typeName: QJ.ZodOptional,
      ...fI(JI)
    });
    class fJ extends sI {
      _parse(II) {
        return this._getType(II) === kI.null ? cI(null) : this._def.innerType._parse(II)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    fJ.create = (II, JI) => new fJ({
      innerType: II,
      typeName: QJ.ZodNullable,
      ...fI(JI)
    });
    class sJ extends sI {
      _parse(II) {
        const {
          ctx: JI
        } = this._processInputParams(II);
        let iI = JI.data;
        return JI.parsedType === kI.undefined && (iI = this._def.defaultValue()), this._def.innerType._parse({
          data: iI,
          path: JI.path,
          parent: JI
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    sJ.create = (II, JI) => new sJ({
      innerType: II,
      typeName: QJ.ZodDefault,
      defaultValue: "function" === typeof JI.default ? JI.default : () => JI.default,
      ...fI(JI)
    });
    class tJ extends sI {
      _parse(II) {
        const {
          ctx: JI
        } = this._processInputParams(II), iI = {
          ...JI,
          common: {
            ...JI.common,
            issues: []
          }
        }, pI = this._def.innerType._parse({
          data: iI.data,
          path: iI.path,
          parent: {
            ...iI
          }
        });
        return NI(pI) ? pI.then((II => ({
          status: "valid",
          value: "valid" === II.status ? II.value : this._def.catchValue({
            get error() {
              return new DI(iI.common.issues)
            },
            input: iI.data
          })
        }))) : {
          status: "valid",
          value: "valid" === pI.status ? pI.value : this._def.catchValue({
            get error() {
              return new DI(iI.common.issues)
            },
            input: iI.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    tJ.create = (II, JI) => new tJ({
      innerType: II,
      typeName: QJ.ZodCatch,
      catchValue: "function" === typeof JI.catch ? JI.catch : () => JI.catch,
      ...fI(JI)
    });
    class SJ extends sI {
      _parse(II) {
        if (this._getType(II) !== kI.nan) {
          const JI = this._getOrReturnCtx(II);
          return hI(JI, {
            code: PI.invalid_type,
            expected: kI.nan,
            received: JI.parsedType
          }), KI
        }
        return {
          status: "valid",
          value: II.data
        }
      }
    }
    SJ.create = II => new SJ({
      typeName: QJ.ZodNaN,
      ...fI(II)
    });
    const TJ = Symbol("zod_brand");
    class dJ extends sI {
      _parse(II) {
        const {
          ctx: JI
        } = this._processInputParams(II), iI = JI.data;
        return this._def.type._parse({
          data: iI,
          path: JI.path,
          parent: JI
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class aJ extends sI {
      _parse(II) {
        const {
          status: JI,
          ctx: iI
        } = this._processInputParams(II);
        if (iI.common.async) {
          return (async () => {
            const II = await this._def.in._parseAsync({
              data: iI.data,
              path: iI.path,
              parent: iI
            });
            return "aborted" === II.status ? KI : "GV" === II.status ? (JI.GV(), yI(II.value)) : this._def.out._parseAsync({
              data: II.value,
              path: iI.path,
              parent: iI
            })
          })()
        } {
          const II = this._def.in._parseSync({
            data: iI.data,
            path: iI.path,
            parent: iI
          });
          return "aborted" === II.status ? KI : "GV" === II.status ? (JI.GV(), {
            status: "GV",
            value: II.value
          }) : this._def.out._parseSync({
            data: II.value,
            path: iI.path,
            parent: iI
          })
        }
      }
      static create(II, JI) {
        return new aJ({
          in: II,
          out: JI,
          typeName: QJ.ZodPipeline
        })
      }
    }
    class OJ extends sI {
      _parse(II) {
        const JI = this._def.innerType._parse(II),
          iI = II => (FI(II) && (II.value = Object.freeze(II.value)), II);
        return NI(JI) ? JI.then((II => iI(II))) : iI(JI)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function YJ(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        iI = arguments.length > 2 ? arguments[2] : void 0;
      return II ? xJ.create().superRefine(((pI, rI) => {
        var mI, EI;
        if (!II(pI)) {
          const II = "function" === typeof JI ? JI(pI) : "string" === typeof JI ? {
              message: JI
            } : JI,
            gI = null === (EI = null !== (mI = II.fatal) && void 0 !== mI ? mI : iI) || void 0 === EI || EI,
            wI = "string" === typeof II ? {
              message: II
            } : II;
          rI.addIssue({
            code: "custom",
            ...wI,
            fatal: gI
          })
        }
      })) : xJ.create()
    }
    OJ.create = (II, JI) => new OJ({
      innerType: II,
      typeName: QJ.ZodReadonly,
      ...fI(JI)
    });
    const RJ = {
      object: XJ.lazycreate
    };
    var QJ;
    ! function(II) {
      II.ZodString = "ZodString", II.ZodNumber = "ZodNumber", II.ZodNaN = "ZodNaN", II.ZodBigInt = "ZodBigInt", II.ZodBoolean = "ZodBoolean", II.ZodDate = "ZodDate", II.ZodSymbol = "ZodSymbol", II.ZodUndefined = "ZodUndefined", II.ZodNull = "ZodNull", II.ZodAny = "ZodAny", II.ZodUnknown = "ZodUnknown", II.ZodNever = "ZodNever", II.ZodVoid = "ZodVoid", II.ZodArray = "ZodArray", II.ZodObject = "ZodObject", II.ZodUnion = "ZodUnion", II.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", II.ZodIntersection = "ZodIntersection", II.ZodTuple = "ZodTuple", II.ZodRecord = "ZodRecord", II.ZodMap = "ZodMap", II.ZodSet = "ZodSet", II.ZodFunction = "ZodFunction", II.ZodLazy = "ZodLazy", II.ZodLiteral = "ZodLiteral", II.ZodEnum = "ZodEnum", II.ZodEffects = "ZodEffects", II.ZodNativeEnum = "ZodNativeEnum", II.ZodOptional = "ZodOptional", II.ZodNullable = "ZodNullable", II.ZodDefault = "ZodDefault", II.ZodCatch = "ZodCatch", II.ZodPromise = "ZodPromise", II.ZodBranded = "ZodBranded", II.ZodPipeline = "ZodPipeline", II.ZodReadonly = "ZodReadonly"
    }(QJ || (QJ = {}));
    const UJ = iJ.create,
      lJ = rJ.create,
      vJ = SJ.create,
      zJ = mJ.create,
      BJ = EJ.create,
      Ii = gJ.create,
      Ji = wJ.create,
      ii = MJ.create,
      ri = uJ.create,
      mi = xJ.create,
      Ei = kJ.create,
      gi = eJ.create,
      wi = PJ.create,
      Mi = DJ.create,
      ui = XJ.create,
      xi = XJ.strictCreate,
      ki = HJ.create,
      ei = hJ.create,
      Pi = KJ.create,
      Di = yJ.create,
      Li = cJ.create,
      Xi = nJ.create,
      Hi = CJ.create,
      qi = FJ.create,
      Zi = NJ.create,
      Ki = AJ.create,
      yi = bJ.create,
      ci = WJ.create,
      ni = GJ.create,
      Ci = jJ.create,
      Fi = oJ.create,
      Ni = fJ.create,
      Ai = jJ.createWithPreprocess,
      Vi = aJ.create,
      bi = {
        string: II => iJ.create({
          ...II,
          coerce: !0
        }),
        number: II => rJ.create({
          ...II,
          coerce: !0
        }),
        boolean: II => EJ.create({
          ...II,
          coerce: !0
        }),
        bigint: II => mJ.create({
          ...II,
          coerce: !0
        }),
        date: II => gJ.create({
          ...II,
          coerce: !0
        })
      },
      Wi = KI;
    var Gi, ji = Object.freeze({
        __proto__: null,
        defaultErrorMap: LI,
        setErrorMap: function(II) {
          XI = II
        },
        getErrorMap: HI,
        makeIssue: qI,
        EMPTY_PATH: [],
        addIssueToContext: hI,
        ParseStatus: ZI,
        INVALID: KI,
        DIRTY: yI,
        OK: cI,
        isAborted: nI,
        isDirty: CI,
        isValid: FI,
        isAsync: NI,
        get util() {
          return wI
        },
        get objectUtil() {
          return MI
        },
        ZodParsedType: kI,
        getParsedType: eI,
        ZodType: sI,
        datetimeRegex: IJ,
        ZodString: iJ,
        ZodNumber: rJ,
        ZodBigInt: mJ,
        ZodBoolean: EJ,
        ZodDate: gJ,
        ZodSymbol: wJ,
        ZodUndefined: MJ,
        ZodNull: uJ,
        ZodAny: xJ,
        ZodUnknown: kJ,
        ZodNever: eJ,
        ZodVoid: PJ,
        ZodArray: DJ,
        ZodObject: XJ,
        ZodUnion: HJ,
        ZodDiscriminatedUnion: hJ,
        ZodIntersection: KJ,
        ZodTuple: yJ,
        ZodRecord: cJ,
        ZodMap: nJ,
        ZodSet: CJ,
        ZodFunction: FJ,
        ZodLazy: NJ,
        ZodLiteral: AJ,
        ZodEnum: bJ,
        ZodNativeEnum: WJ,
        ZodPromise: GJ,
        ZodEffects: jJ,
        ZodTransformer: jJ,
        ZodOptional: oJ,
        ZodNullable: fJ,
        ZodDefault: sJ,
        ZodCatch: tJ,
        ZodNaN: SJ,
        BRAND: TJ,
        ZodBranded: dJ,
        ZodPipeline: aJ,
        ZodReadonly: OJ,
        custom: YJ,
        Schema: sI,
        ZodSchema: sI,
        late: RJ,
        get ZodFirstPartyTypeKind() {
          return QJ
        },
        coerce: bi,
        any: mi,
        array: Mi,
        bigint: zJ,
        boolean: BJ,
        date: Ii,
        discriminatedUnion: ei,
        effect: Ci,
        enum: yi,
        function: qi,
        instanceof: function(II) {
          return YJ((JI => JI instanceof II), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${II.name}`
          })
        },
        intersection: Pi,
        lazy: Zi,
        literal: Ki,
        map: Xi,
        nan: vJ,
        nativeEnum: ci,
        never: gi,
        null: ri,
        nullable: Ni,
        number: lJ,
        object: ui,
        oboolean: () => BJ().optional(),
        onumber: () => lJ().optional(),
        optional: Fi,
        ostring: () => UJ().optional(),
        pipeline: Vi,
        preprocess: Ai,
        promise: ni,
        record: Li,
        set: Hi,
        strictObject: xi,
        string: UJ,
        symbol: Ji,
        transformer: Ci,
        tuple: Di,
        undefined: ii,
        union: ki,
        unknown: Ei,
        void: wi,
        NEVER: Wi,
        ZodIssueCode: PI,
        quotelessJson: II => JSON.stringify(II, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: DI
      }),
      oi = {
        exports: {}
      };
    var fi = (Gi || (Gi = 1, function(II) {
        var JI = function(II) {
          var iI = 1e7,
            pI = 9007199254740992,
            rI = kI(pI),
            mI = "0123456789abcdefghijklmnopqrstuvwxyz",
            EI = "function" === typeof BigInt;

          function gI(II, JI, iI, pI) {
            return "undefined" === typeof II ? gI[0] : "undefined" === typeof JI || 10 === +JI && !iI ? vI(II) : YI(II, JI, iI, pI)
          }

          function wI(II, JI) {
            this.value = II, this.sign = JI, this.isSmall = !1
          }

          function MI(II) {
            this.value = II, this.sign = II < 0, this.isSmall = !0
          }

          function uI(II) {
            this.value = II
          }

          function xI(II) {
            return -pI < II && II < pI
          }

          function kI(II) {
            return II < 1e7 ? [II] : II < 1e14 ? [II % 1e7, Math.floor(II / 1e7)] : [II % 1e7, Math.floor(II / 1e7) % 1e7, Math.floor(II / 1e14)]
          }

          function eI(II) {
            PI(II);
            var JI = II.length;
            if (JI < 4 && VI(II, rI) < 0) switch (JI) {
              case 0:
                return 0;
              case 1:
                return II[0];
              case 2:
                return II[0] + II[1] * iI;
              default:
                return II[0] + (II[1] + II[2] * iI) * iI
            }
            return II
          }

          function PI(II) {
            for (var JI = II.length; 0 === II[--JI];);
            II.length = JI + 1
          }

          function DI(II) {
            for (var JI = new Array(II), iI = -1; ++iI < II;) JI[iI] = 0;
            return JI
          }

          function LI(II) {
            return II > 0 ? Math.floor(II) : Math.ceil(II)
          }

          function XI(II, JI) {
            var pI, rI, mI = II.length,
              EI = JI.length,
              gI = new Array(mI),
              wI = 0,
              MI = iI;
            for (rI = 0; rI < EI; rI++) wI = (pI = II[rI] + JI[rI] + wI) >= MI ? 1 : 0, gI[rI] = pI - wI * MI;
            for (; rI < mI;) wI = (pI = II[rI] + wI) === MI ? 1 : 0, gI[rI++] = pI - wI * MI;
            return wI > 0 && gI.push(wI), gI
          }

          function HI(II, JI) {
            return II.length >= JI.length ? XI(II, JI) : XI(JI, II)
          }

          function qI(II, JI) {
            var pI, rI, mI = II.length,
              EI = new Array(mI),
              gI = iI;
            for (rI = 0; rI < mI; rI++) pI = II[rI] - gI + JI, JI = Math.floor(pI / gI), EI[rI] = pI - JI * gI, JI += 1;
            for (; JI > 0;) EI[rI++] = JI % gI, JI = Math.floor(JI / gI);
            return EI
          }

          function hI(II, JI) {
            var pI, rI, mI = II.length,
              EI = JI.length,
              gI = new Array(mI),
              wI = 0,
              MI = iI;
            for (pI = 0; pI < EI; pI++)(rI = II[pI] - wI - JI[pI]) < 0 ? (rI += MI, wI = 1) : wI = 0, gI[pI] = rI;
            for (pI = EI; pI < mI; pI++) {
              if (!((rI = II[pI] - wI) < 0)) {
                gI[pI++] = rI;
                break
              }
              rI += MI, gI[pI] = rI
            }
            for (; pI < mI; pI++) gI[pI] = II[pI];
            return PI(gI), gI
          }

          function ZI(II, JI, pI) {
            var rI, mI, EI = II.length,
              gI = new Array(EI),
              uI = -JI,
              xI = iI;
            for (rI = 0; rI < EI; rI++) mI = II[rI] + uI, uI = Math.floor(mI / xI), mI %= xI, gI[rI] = mI < 0 ? mI + xI : mI;
            return "number" === typeof(gI = eI(gI)) ? (pI && (gI = -gI), new MI(gI)) : new wI(gI, pI)
          }

          function KI(II, JI) {
            var pI, rI, mI, EI, gI = II.length,
              wI = JI.length,
              MI = DI(gI + wI),
              uI = iI;
            for (mI = 0; mI < gI; ++mI) {
              EI = II[mI];
              for (var xI = 0; xI < wI; ++xI) pI = EI * JI[xI] + MI[mI + xI], rI = Math.floor(pI / uI), MI[mI + xI] = pI - rI * uI, MI[mI + xI + 1] += rI
            }
            return PI(MI), MI
          }

          function yI(II, JI) {
            var pI, rI, mI = II.length,
              EI = new Array(mI),
              gI = iI,
              wI = 0;
            for (rI = 0; rI < mI; rI++) pI = II[rI] * JI + wI, wI = Math.floor(pI / gI), EI[rI] = pI - wI * gI;
            for (; wI > 0;) EI[rI++] = wI % gI, wI = Math.floor(wI / gI);
            return EI
          }

          function cI(II, JI) {
            for (var iI = []; JI-- > 0;) iI.push(0);
            return iI.concat(II)
          }

          function nI(II, JI) {
            var iI = Math.max(II.length, JI.length);
            if (iI <= 30) return KI(II, JI);
            iI = Math.ceil(iI / 2);
            var pI = II.slice(iI),
              rI = II.slice(0, iI),
              mI = JI.slice(iI),
              EI = JI.slice(0, iI),
              gI = nI(rI, EI),
              wI = nI(pI, mI),
              MI = nI(HI(rI, pI), HI(EI, mI)),
              uI = HI(HI(gI, cI(hI(hI(MI, gI), wI), iI)), cI(wI, 2 * iI));
            return PI(uI), uI
          }

          function CI(II, JI, pI) {
            return new wI(II < iI ? yI(JI, II) : KI(JI, kI(II)), pI)
          }

          function FI(II) {
            var JI, pI, rI, mI, EI = II.length,
              gI = DI(EI + EI),
              wI = iI;
            for (rI = 0; rI < EI; rI++) {
              pI = 0 - (mI = II[rI]) * mI;
              for (var MI = rI; MI < EI; MI++) JI = mI * II[MI] * 2 + gI[rI + MI] + pI, pI = Math.floor(JI / wI), gI[rI + MI] = JI - pI * wI;
              gI[rI + EI] = pI
            }
            return PI(gI), gI
          }

          function NI(II, JI) {
            var pI, rI, mI, EI, gI = II.length,
              wI = DI(gI),
              MI = iI;
            for (mI = 0, pI = gI - 1; pI >= 0; --pI) mI = (EI = mI * MI + II[pI]) - (rI = LI(EI / JI)) * JI, wI[pI] = 0 | rI;
            return [wI, 0 | mI]
          }

          function AI(II, JI) {
            var pI, rI = vI(JI);
            if (EI) return [new uI(II.value / rI.value), new uI(II.value % rI.value)];
            var mI, xI = II.value,
              XI = rI.value;
            if (0 === XI) throw new Error("Cannot divide by zero");
            if (II.isSmall) return rI.isSmall ? [new MI(LI(xI / XI)), new MI(xI % XI)] : [gI[0], II];
            if (rI.isSmall) {
              if (1 === XI) return [II, gI[0]];
              if (-1 == XI) return [II.Ze(), gI[0]];
              var HI = Math.abs(XI);
              if (HI < iI) {
                mI = eI((pI = NI(xI, HI))[0]);
                var qI = pI[1];
                return II.sign && (qI = -qI), "number" === typeof mI ? (II.sign !== rI.sign && (mI = -mI), [new MI(mI), new MI(qI)]) : [new wI(mI, II.sign !== rI.sign), new MI(qI)]
              }
              XI = kI(HI)
            }
            var ZI = VI(xI, XI);
            if (-1 === ZI) return [gI[0], II];
            if (0 === ZI) return [gI[II.sign === rI.sign ? 1 : -1], gI[0]];
            pI = xI.length + XI.length <= 200 ? function(II, JI) {
              var pI, rI, mI, EI, gI, wI, MI, uI = II.length,
                xI = JI.length,
                kI = iI,
                PI = DI(JI.length),
                LI = JI[xI - 1],
                XI = Math.ceil(kI / (2 * LI)),
                HI = yI(II, XI),
                qI = yI(JI, XI);
              for (HI.length <= uI && HI.push(0), qI.push(0), LI = qI[xI - 1], rI = uI - xI; rI >= 0; rI--) {
                for (pI = kI - 1, HI[rI + xI] !== LI && (pI = Math.floor((HI[rI + xI] * kI + HI[rI + xI - 1]) / LI)), mI = 0, EI = 0, wI = qI.length, gI = 0; gI < wI; gI++) mI += pI * qI[gI], MI = Math.floor(mI / kI), EI += HI[rI + gI] - (mI - MI * kI), mI = MI, EI < 0 ? (HI[rI + gI] = EI + kI, EI = -1) : (HI[rI + gI] = EI, EI = 0);
                for (; 0 !== EI;) {
                  for (pI -= 1, mI = 0, gI = 0; gI < wI; gI++)(mI += HI[rI + gI] - kI + qI[gI]) < 0 ? (HI[rI + gI] = mI + kI, mI = 0) : (HI[rI + gI] = mI, mI = 1);
                  EI += mI
                }
                PI[rI] = pI
              }
              return HI = NI(HI, XI)[0], [eI(PI), eI(HI)]
            }(xI, XI) : function(II, JI) {
              for (var pI, rI, mI, EI, gI, wI = II.length, MI = JI.length, uI = [], xI = [], kI = iI; wI;)
                if (xI.unshift(II[--wI]), PI(xI), VI(xI, JI) < 0) uI.push(0);
                else {
                  mI = xI[(rI = xI.length) - 1] * kI + xI[rI - 2], EI = JI[MI - 1] * kI + JI[MI - 2], rI > MI && (mI = (mI + 1) * kI), pI = Math.ceil(mI / EI);
                  do {
                    if (VI(gI = yI(JI, pI), xI) <= 0) break;
                    pI--
                  } while (pI);
                  uI.push(pI), xI = hI(xI, gI)
                } return uI.reverse(), [eI(uI), eI(xI)]
            }(xI, XI), mI = pI[0];
            var KI = II.sign !== rI.sign,
              cI = pI[1],
              nI = II.sign;
            return "number" === typeof mI ? (KI && (mI = -mI), mI = new MI(mI)) : mI = new wI(mI, KI), "number" === typeof cI ? (nI && (cI = -cI), cI = new MI(cI)) : cI = new wI(cI, nI), [mI, cI]
          }

          function VI(II, JI) {
            if (II.length !== JI.length) return II.length > JI.length ? 1 : -1;
            for (var iI = II.length - 1; iI >= 0; iI--)
              if (II[iI] !== JI[iI]) return II[iI] > JI[iI] ? 1 : -1;
            return 0
          }

          function bI(II) {
            var JI = II.abs();
            return !JI.isUnit() && (!!(JI.equals(2) || JI.equals(3) || JI.equals(5)) || !(JI.isEven() || JI.isDivisibleBy(3) || JI.isDivisibleBy(5)) && (!!JI.lesser(49) || void 0))
          }

          function WI(II, iI) {
            for (var pI, rI, mI, EI = II.prev(), gI = EI, wI = 0; gI.isEven();) gI = gI.divide(2), wI++;
            II: for (rI = 0; rI < iI.length; rI++)
              if (!II.lesser(iI[rI]) && !(mI = JI(iI[rI]).modPow(gI, II)).isUnit() && !mI.equals(EI)) {
                for (pI = wI - 1; 0 != pI; pI--) {
                  if ((mI = mI.square().mod(II)).isUnit()) return !1;
                  if (mI.equals(EI)) continue II
                }
                return !1
              }
            return !0
          }
          wI.prototype = Object.create(gI.prototype), MI.prototype = Object.create(gI.prototype), uI.prototype = Object.create(gI.prototype), wI.prototype.add = function(II) {
            var JI = vI(II);
            if (this.sign !== JI.sign) return this.subtract(JI.Ze());
            var iI = this.value,
              pI = JI.value;
            return JI.isSmall ? new wI(qI(iI, Math.abs(pI)), this.sign) : new wI(HI(iI, pI), this.sign)
          }, wI.prototype.plus = wI.prototype.add, MI.prototype.add = function(II) {
            var JI = vI(II),
              iI = this.value;
            if (iI < 0 !== JI.sign) return this.subtract(JI.Ze());
            var pI = JI.value;
            if (JI.isSmall) {
              if (xI(iI + pI)) return new MI(iI + pI);
              pI = kI(Math.abs(pI))
            }
            return new wI(qI(pI, Math.abs(iI)), iI < 0)
          }, MI.prototype.plus = MI.prototype.add, uI.prototype.add = function(II) {
            return new uI(this.value + vI(II).value)
          }, uI.prototype.plus = uI.prototype.add, wI.prototype.subtract = function(II) {
            var JI = vI(II);
            if (this.sign !== JI.sign) return this.add(JI.Ze());
            var iI = this.value,
              pI = JI.value;
            return JI.isSmall ? ZI(iI, Math.abs(pI), this.sign) : function(II, JI, iI) {
              var pI;
              return VI(II, JI) >= 0 ? pI = hI(II, JI) : (pI = hI(JI, II), iI = !iI), "number" === typeof(pI = eI(pI)) ? (iI && (pI = -pI), new MI(pI)) : new wI(pI, iI)
            }(iI, pI, this.sign)
          }, wI.prototype.minus = wI.prototype.subtract, MI.prototype.subtract = function(II) {
            var JI = vI(II),
              iI = this.value;
            if (iI < 0 !== JI.sign) return this.add(JI.Ze());
            var pI = JI.value;
            return JI.isSmall ? new MI(iI - pI) : ZI(pI, Math.abs(iI), iI >= 0)
          }, MI.prototype.minus = MI.prototype.subtract, uI.prototype.subtract = function(II) {
            return new uI(this.value - vI(II).value)
          }, uI.prototype.minus = uI.prototype.subtract, wI.prototype.Ze = function() {
            return new wI(this.value, !this.sign)
          }, MI.prototype.Ze = function() {
            var II = this.sign,
              JI = new MI(-this.value);
            return JI.sign = !II, JI
          }, uI.prototype.Ze = function() {
            return new uI(-this.value)
          }, wI.prototype.abs = function() {
            return new wI(this.value, !1)
          }, MI.prototype.abs = function() {
            return new MI(Math.abs(this.value))
          }, uI.prototype.abs = function() {
            return new uI(this.value >= 0 ? this.value : -this.value)
          }, wI.prototype.multiply = function(II) {
            var JI, pI, rI, mI = vI(II),
              EI = this.value,
              MI = mI.value,
              uI = this.sign !== mI.sign;
            if (mI.isSmall) {
              if (0 === MI) return gI[0];
              if (1 === MI) return this;
              if (-1 === MI) return this.Ze();
              if ((JI = Math.abs(MI)) < iI) return new wI(yI(EI, JI), uI);
              MI = kI(JI)
            }
            return pI = EI.length, rI = MI.length, new wI(-.012 * pI - .012 * rI + 15e-6 * pI * rI > 0 ? nI(EI, MI) : KI(EI, MI), uI)
          }, wI.prototype.times = wI.prototype.multiply, MI.prototype._multiplyBySmall = function(II) {
            return xI(II.value * this.value) ? new MI(II.value * this.value) : CI(Math.abs(II.value), kI(Math.abs(this.value)), this.sign !== II.sign)
          }, wI.prototype._multiplyBySmall = function(II) {
            return 0 === II.value ? gI[0] : 1 === II.value ? this : -1 === II.value ? this.Ze() : CI(Math.abs(II.value), this.value, this.sign !== II.sign)
          }, MI.prototype.multiply = function(II) {
            return vI(II)._multiplyBySmall(this)
          }, MI.prototype.times = MI.prototype.multiply, uI.prototype.multiply = function(II) {
            return new uI(this.value * vI(II).value)
          }, uI.prototype.times = uI.prototype.multiply, wI.prototype.square = function() {
            return new wI(FI(this.value), !1)
          }, MI.prototype.square = function() {
            var II = this.value * this.value;
            return xI(II) ? new MI(II) : new wI(FI(kI(Math.abs(this.value))), !1)
          }, uI.prototype.square = function(II) {
            return new uI(this.value * this.value)
          }, wI.prototype.divmod = function(II) {
            var JI = AI(this, II);
            return {
              quotient: JI[0],
              remainder: JI[1]
            }
          }, uI.prototype.divmod = MI.prototype.divmod = wI.prototype.divmod, wI.prototype.divide = function(II) {
            return AI(this, II)[0]
          }, uI.prototype.over = uI.prototype.divide = function(II) {
            return new uI(this.value / vI(II).value)
          }, MI.prototype.over = MI.prototype.divide = wI.prototype.over = wI.prototype.divide, wI.prototype.mod = function(II) {
            return AI(this, II)[1]
          }, uI.prototype.mod = uI.prototype.remainder = function(II) {
            return new uI(this.value % vI(II).value)
          }, MI.prototype.remainder = MI.prototype.mod = wI.prototype.remainder = wI.prototype.mod, wI.prototype.pow = function(II) {
            var JI, iI, pI, rI = vI(II),
              mI = this.value,
              EI = rI.value;
            if (0 === EI) return gI[1];
            if (0 === mI) return gI[0];
            if (1 === mI) return gI[1];
            if (-1 === mI) return rI.isEven() ? gI[1] : gI[-1];
            if (rI.sign) return gI[0];
            if (!rI.isSmall) throw new Error("The exponent " + rI.toString() + " is too large.");
            if (this.isSmall && xI(JI = Math.pow(mI, EI))) return new MI(LI(JI));
            for (iI = this, pI = gI[1]; !0 & EI && (pI = pI.times(iI), --EI), 0 !== EI;) EI /= 2, iI = iI.square();
            return pI
          }, MI.prototype.pow = wI.prototype.pow, uI.prototype.pow = function(II) {
            var JI = vI(II),
              iI = this.value,
              pI = JI.value,
              rI = BigInt(0),
              mI = BigInt(1),
              EI = BigInt(2);
            if (pI === rI) return gI[1];
            if (iI === rI) return gI[0];
            if (iI === mI) return gI[1];
            if (iI === BigInt(-1)) return JI.isEven() ? gI[1] : gI[-1];
            if (JI.isNegative()) return new uI(rI);
            for (var wI = this, MI = gI[1];
              (pI & mI) === mI && (MI = MI.times(wI), --pI), pI !== rI;) pI /= EI, wI = wI.square();
            return MI
          }, wI.prototype.modPow = function(II, JI) {
            if (II = vI(II), (JI = vI(JI)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var iI = gI[1],
              pI = this.mod(JI);
            for (II.isNegative() && (II = II.multiply(gI[-1]), pI = pI.modInv(JI)); II.isPositive();) {
              if (pI.isZero()) return gI[0];
              II.isOdd() && (iI = iI.multiply(pI).mod(JI)), II = II.divide(2), pI = pI.square().mod(JI)
            }
            return iI
          }, uI.prototype.modPow = MI.prototype.modPow = wI.prototype.modPow, wI.prototype.compareAbs = function(II) {
            var JI = vI(II),
              iI = this.value,
              pI = JI.value;
            return JI.isSmall ? 1 : VI(iI, pI)
          }, MI.prototype.compareAbs = function(II) {
            var JI = vI(II),
              iI = Math.abs(this.value),
              pI = JI.value;
            return JI.isSmall ? iI === (pI = Math.abs(pI)) ? 0 : iI > pI ? 1 : -1 : -1
          }, uI.prototype.compareAbs = function(II) {
            var JI = this.value,
              iI = vI(II).value;
            return (JI = JI >= 0 ? JI : -JI) === (iI = iI >= 0 ? iI : -iI) ? 0 : JI > iI ? 1 : -1
          }, wI.prototype.compare = function(II) {
            if (II === 1 / 0) return -1;
            if (II === -1 / 0) return 1;
            var JI = vI(II),
              iI = this.value,
              pI = JI.value;
            return this.sign !== JI.sign ? JI.sign ? 1 : -1 : JI.isSmall ? this.sign ? -1 : 1 : VI(iI, pI) * (this.sign ? -1 : 1)
          }, wI.prototype.compareTo = wI.prototype.compare, MI.prototype.compare = function(II) {
            if (II === 1 / 0) return -1;
            if (II === -1 / 0) return 1;
            var JI = vI(II),
              iI = this.value,
              pI = JI.value;
            return JI.isSmall ? iI == pI ? 0 : iI > pI ? 1 : -1 : iI < 0 !== JI.sign ? iI < 0 ? -1 : 1 : iI < 0 ? 1 : -1
          }, MI.prototype.compareTo = MI.prototype.compare, uI.prototype.compare = function(II) {
            if (II === 1 / 0) return -1;
            if (II === -1 / 0) return 1;
            var JI = this.value,
              iI = vI(II).value;
            return JI === iI ? 0 : JI > iI ? 1 : -1
          }, uI.prototype.compareTo = uI.prototype.compare, wI.prototype.equals = function(II) {
            return 0 === this.compare(II)
          }, uI.prototype.eq = uI.prototype.equals = MI.prototype.eq = MI.prototype.equals = wI.prototype.eq = wI.prototype.equals, wI.prototype.notEquals = function(II) {
            return 0 !== this.compare(II)
          }, uI.prototype.neq = uI.prototype.notEquals = MI.prototype.neq = MI.prototype.notEquals = wI.prototype.neq = wI.prototype.notEquals, wI.prototype.greater = function(II) {
            return this.compare(II) > 0
          }, uI.prototype.gt = uI.prototype.greater = MI.prototype.gt = MI.prototype.greater = wI.prototype.gt = wI.prototype.greater, wI.prototype.lesser = function(II) {
            return this.compare(II) < 0
          }, uI.prototype.lt = uI.prototype.lesser = MI.prototype.lt = MI.prototype.lesser = wI.prototype.lt = wI.prototype.lesser, wI.prototype.greaterOrEquals = function(II) {
            return this.compare(II) >= 0
          }, uI.prototype.geq = uI.prototype.greaterOrEquals = MI.prototype.geq = MI.prototype.greaterOrEquals = wI.prototype.geq = wI.prototype.greaterOrEquals, wI.prototype.lesserOrEquals = function(II) {
            return this.compare(II) <= 0
          }, uI.prototype.leq = uI.prototype.lesserOrEquals = MI.prototype.leq = MI.prototype.lesserOrEquals = wI.prototype.leq = wI.prototype.lesserOrEquals, wI.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, MI.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, uI.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, wI.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, MI.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, uI.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, wI.prototype.isPositive = function() {
            return !this.sign
          }, MI.prototype.isPositive = function() {
            return this.value > 0
          }, uI.prototype.isPositive = MI.prototype.isPositive, wI.prototype.isNegative = function() {
            return this.sign
          }, MI.prototype.isNegative = function() {
            return this.value < 0
          }, uI.prototype.isNegative = MI.prototype.isNegative, wI.prototype.isUnit = function() {
            return !1
          }, MI.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, uI.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, wI.prototype.isZero = function() {
            return !1
          }, MI.prototype.isZero = function() {
            return 0 === this.value
          }, uI.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, wI.prototype.isDivisibleBy = function(II) {
            var JI = vI(II);
            return !JI.isZero() && (!!JI.isUnit() || (0 === JI.compareAbs(2) ? this.isEven() : this.mod(JI).isZero()))
          }, uI.prototype.isDivisibleBy = MI.prototype.isDivisibleBy = wI.prototype.isDivisibleBy, wI.prototype.isPrime = function(iI) {
            var pI = bI(this);
            if (pI !== II) return pI;
            var rI = this.abs(),
              mI = rI.bitLength();
            if (mI <= 64) return WI(rI, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var EI = Math.log(2) * mI.toJSNumber(), gI = Math.ceil(!0 === iI ? 2 * Math.pow(EI, 2) : EI), wI = [], MI = 0; MI < gI; MI++) wI.push(JI(MI + 2));
            return WI(rI, wI)
          }, uI.prototype.isPrime = MI.prototype.isPrime = wI.prototype.isPrime, wI.prototype.isProbablePrime = function(iI, pI) {
            var rI = bI(this);
            if (rI !== II) return rI;
            for (var mI = this.abs(), EI = iI === II ? 5 : iI, gI = [], wI = 0; wI < EI; wI++) gI.push(JI.randBetween(2, mI.minus(2), pI));
            return WI(mI, gI)
          }, uI.prototype.isProbablePrime = MI.prototype.isProbablePrime = wI.prototype.isProbablePrime, wI.prototype.modInv = function(II) {
            for (var iI, pI, rI, mI = JI.zero, EI = JI.one, gI = vI(II), wI = this.abs(); !wI.isZero();) iI = gI.divide(wI), pI = mI, rI = gI, mI = EI, gI = wI, EI = pI.subtract(iI.multiply(EI)), wI = rI.subtract(iI.multiply(wI));
            if (!gI.isUnit()) throw new Error(this.toString() + " and " + II.toString() + " are not co-prime");
            return -1 === mI.compare(0) && (mI = mI.add(II)), this.isNegative() ? mI.Ze() : mI
          }, uI.prototype.modInv = MI.prototype.modInv = wI.prototype.modInv, wI.prototype.next = function() {
            var II = this.value;
            return this.sign ? ZI(II, 1, this.sign) : new wI(qI(II, 1), this.sign)
          }, MI.prototype.next = function() {
            var II = this.value;
            return II + 1 < pI ? new MI(II + 1) : new wI(rI, !1)
          }, uI.prototype.next = function() {
            return new uI(this.value + BigInt(1))
          }, wI.prototype.prev = function() {
            var II = this.value;
            return this.sign ? new wI(qI(II, 1), !0) : ZI(II, 1, this.sign)
          }, MI.prototype.prev = function() {
            var II = this.value;
            return II - 1 > -pI ? new MI(II - 1) : new wI(rI, !0)
          }, uI.prototype.prev = function() {
            return new uI(this.value - BigInt(1))
          };
          for (var GI = [1]; 2 * GI[GI.length - 1] <= iI;) GI.push(2 * GI[GI.length - 1]);
          var jI = GI.length,
            oI = GI[jI - 1];

          function fI(II) {
            return Math.abs(II) <= iI
          }

          function sI(II, iI, pI) {
            iI = vI(iI);
            for (var rI = II.isNegative(), mI = iI.isNegative(), EI = rI ? II.not() : II, gI = mI ? iI.not() : iI, wI = 0, MI = 0, uI = null, xI = null, kI = []; !EI.isZero() || !gI.isZero();) wI = (uI = AI(EI, oI))[1].toJSNumber(), rI && (wI = oI - 1 - wI), MI = (xI = AI(gI, oI))[1].toJSNumber(), mI && (MI = oI - 1 - MI), EI = uI[0], gI = xI[0], kI.push(pI(wI, MI));
            for (var eI = 0 !== pI(rI ? 1 : 0, mI ? 1 : 0) ? JI(-1) : JI(0), PI = kI.length - 1; PI >= 0; PI -= 1) eI = eI.multiply(oI).add(JI(kI[PI]));
            return eI
          }
          wI.prototype.shiftLeft = function(II) {
            var JI = vI(II).toJSNumber();
            if (!fI(JI)) throw new Error(String(JI) + " is too large for shifting.");
            if (JI < 0) return this.shiftRight(-JI);
            var iI = this;
            if (iI.isZero()) return iI;
            for (; JI >= jI;) iI = iI.multiply(oI), JI -= jI - 1;
            return iI.multiply(GI[JI])
          }, uI.prototype.shiftLeft = MI.prototype.shiftLeft = wI.prototype.shiftLeft, wI.prototype.shiftRight = function(II) {
            var JI, iI = vI(II).toJSNumber();
            if (!fI(iI)) throw new Error(String(iI) + " is too large for shifting.");
            if (iI < 0) return this.shiftLeft(-iI);
            for (var pI = this; iI >= jI;) {
              if (pI.isZero() || pI.isNegative() && pI.isUnit()) return pI;
              pI = (JI = AI(pI, oI))[1].isNegative() ? JI[0].prev() : JI[0], iI -= jI - 1
            }
            return (JI = AI(pI, GI[iI]))[1].isNegative() ? JI[0].prev() : JI[0]
          }, uI.prototype.shiftRight = MI.prototype.shiftRight = wI.prototype.shiftRight, wI.prototype.not = function() {
            return this.Ze().prev()
          }, uI.prototype.not = MI.prototype.not = wI.prototype.not, wI.prototype.and = function(II) {
            return sI(this, II, (function(II, JI) {
              return II & JI
            }))
          }, uI.prototype.and = MI.prototype.and = wI.prototype.and, wI.prototype.or = function(II) {
            return sI(this, II, (function(II, JI) {
              return II | JI
            }))
          }, uI.prototype.or = MI.prototype.or = wI.prototype.or, wI.prototype.xor = function(II) {
            return sI(this, II, (function(II, JI) {
              return II ^ JI
            }))
          }, uI.prototype.xor = MI.prototype.xor = wI.prototype.xor;
          var tI = 1 << 30;

          function SI(II) {
            var JI = II.value,
              pI = "number" === typeof JI ? JI | tI : "bigint" === typeof JI ? JI | BigInt(tI) : JI[0] + JI[1] * iI | 1073758208;
            return pI & -pI
          }

          function TI(II, iI) {
            if (iI.compareTo(II) <= 0) {
              var pI = TI(II, iI.square(iI)),
                rI = pI.p,
                mI = pI.e,
                EI = rI.multiply(iI);
              return EI.compareTo(II) <= 0 ? {
                p: EI,
                e: 2 * mI + 1
              } : {
                p: rI,
                e: 2 * mI
              }
            }
            return {
              p: JI(1),
              e: 0
            }
          }

          function dI(II, JI) {
            return II = vI(II), JI = vI(JI), II.greater(JI) ? II : JI
          }

          function aI(II, JI) {
            return II = vI(II), JI = vI(JI), II.lesser(JI) ? II : JI
          }

          function OI(II, JI) {
            if (II = vI(II).abs(), JI = vI(JI).abs(), II.equals(JI)) return II;
            if (II.isZero()) return JI;
            if (JI.isZero()) return II;
            for (var iI, pI, rI = gI[1]; II.isEven() && JI.isEven();) iI = aI(SI(II), SI(JI)), II = II.divide(iI), JI = JI.divide(iI), rI = rI.multiply(iI);
            for (; II.isEven();) II = II.divide(SI(II));
            do {
              for (; JI.isEven();) JI = JI.divide(SI(JI));
              II.greater(JI) && (pI = JI, JI = II, II = pI), JI = JI.subtract(II)
            } while (!JI.isZero());
            return rI.isUnit() ? II : II.multiply(rI)
          }
          wI.prototype.bitLength = function() {
            var II = this;
            return II.compareTo(JI(0)) < 0 && (II = II.Ze().subtract(JI(1))), 0 === II.compareTo(JI(0)) ? JI(0) : JI(TI(II, JI(2)).e).add(JI(1))
          }, uI.prototype.bitLength = MI.prototype.bitLength = wI.prototype.bitLength;
          var YI = function(II, JI, iI, pI) {
            iI = iI || mI, II = String(II), pI || (II = II.toLowerCase(), iI = iI.toLowerCase());
            var rI, EI = II.length,
              gI = Math.abs(JI),
              wI = {};
            for (rI = 0; rI < iI.length; rI++) wI[iI[rI]] = rI;
            for (rI = 0; rI < EI; rI++)
              if ("-" !== (xI = II[rI]) && xI in wI && wI[xI] >= gI) {
                if ("1" === xI && 1 === gI) continue;
                throw new Error(xI + " is not a valid digit in base " + JI + ".")
              } JI = vI(JI);
            var MI = [],
              uI = "-" === II[0];
            for (rI = uI ? 1 : 0; rI < II.length; rI++) {
              var xI;
              if ((xI = II[rI]) in wI) MI.push(vI(wI[xI]));
              else {
                if ("<" !== xI) throw new Error(xI + " is not a valid character");
                var kI = rI;
                do {
                  rI++
                } while (">" !== II[rI] && rI < II.length);
                MI.push(vI(II.slice(kI + 1, rI)))
              }
            }
            return RI(MI, JI, uI)
          };

          function RI(II, JI, iI) {
            var pI, rI = gI[0],
              mI = gI[1];
            for (pI = II.length - 1; pI >= 0; pI--) rI = rI.add(II[pI].times(mI)), mI = mI.times(JI);
            return iI ? rI.Ze() : rI
          }

          function QI(II, iI) {
            if ((iI = JI(iI)).isZero()) {
              if (II.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (iI.equals(-1)) {
              if (II.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (II.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-II.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var pI = Array.apply(null, Array(II.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return pI.unshift([1]), {
                value: [].concat.apply([], pI),
                isNegative: !1
              }
            }
            var rI = !1;
            if (II.isNegative() && iI.isPositive() && (rI = !0, II = II.abs()), iI.isUnit()) return II.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(II.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: rI
            };
            for (var mI, EI = [], gI = II; gI.isNegative() || gI.compareAbs(iI) >= 0;) {
              mI = gI.divmod(iI), gI = mI.quotient;
              var wI = mI.remainder;
              wI.isNegative() && (wI = iI.minus(wI).abs(), gI = gI.next()), EI.push(wI.toJSNumber())
            }
            return EI.push(gI.toJSNumber()), {
              value: EI.reverse(),
              isNegative: rI
            }
          }

          function UI(II, JI, iI) {
            var pI = QI(II, JI);
            return (pI.isNegative ? "-" : "") + pI.value.map((function(II) {
              return function(II, JI) {
                return II < (JI = JI || mI).length ? JI[II] : "<" + II + ">"
              }(II, iI)
            })).join("")
          }

          function lI(II) {
            if (xI(+II)) {
              var JI = +II;
              if (JI === LI(JI)) return EI ? new uI(BigInt(JI)) : new MI(JI);
              throw new Error("Invalid integer: " + II)
            }
            var iI = "-" === II[0];
            iI && (II = II.slice(1));
            var pI = II.split(/e/i);
            if (pI.length > 2) throw new Error("Invalid integer: " + pI.join("e"));
            if (2 === pI.length) {
              var rI = pI[1];
              if ("+" === rI[0] && (rI = rI.slice(1)), (rI = +rI) !== LI(rI) || !xI(rI)) throw new Error("Invalid integer: " + rI + " is not a valid exponent.");
              var mI = pI[0],
                gI = mI.indexOf(".");
              if (gI >= 0 && (rI -= mI.length - gI - 1, mI = mI.slice(0, gI) + mI.slice(gI + 1)), rI < 0) throw new Error("Cannot include negative exponent part for integers");
              II = mI += new Array(rI + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(II)) throw new Error("Invalid integer: " + II);
            if (EI) return new uI(BigInt(iI ? "-" + II : II));
            for (var kI = [], eI = II.length, DI = eI - 7; eI > 0;) kI.push(+II.slice(DI, eI)), (DI -= 7) < 0 && (DI = 0), eI -= 7;
            return PI(kI), new wI(kI, iI)
          }

          function vI(II) {
            return "number" === typeof II ? function(II) {
              if (EI) return new uI(BigInt(II));
              if (xI(II)) {
                if (II !== LI(II)) throw new Error(II + " is not an integer.");
                return new MI(II)
              }
              return lI(II.toString())
            }(II) : "string" === typeof II ? lI(II) : "bigint" === typeof II ? new uI(II) : II
          }
          wI.prototype.toArray = function(II) {
            return QI(this, II)
          }, MI.prototype.toArray = function(II) {
            return QI(this, II)
          }, uI.prototype.toArray = function(II) {
            return QI(this, II)
          }, wI.prototype.toString = function(JI, iI) {
            if (JI === II && (JI = 10), 10 !== JI || iI) return UI(this, JI, iI);
            for (var pI, rI = this.value, mI = rI.length, EI = String(rI[--mI]); --mI >= 0;) pI = String(rI[mI]), EI += "0000000".slice(pI.length) + pI;
            return (this.sign ? "-" : "") + EI
          }, MI.prototype.toString = function(JI, iI) {
            return JI === II && (JI = 10), 10 != JI || iI ? UI(this, JI, iI) : String(this.value)
          }, uI.prototype.toString = MI.prototype.toString, uI.prototype.toJSON = wI.prototype.toJSON = MI.prototype.toJSON = function() {
            return this.toString()
          }, wI.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, wI.prototype.toJSNumber = wI.prototype.valueOf, MI.prototype.valueOf = function() {
            return this.value
          }, MI.prototype.toJSNumber = MI.prototype.valueOf, uI.prototype.valueOf = uI.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var zI = 0; zI < 1e3; zI++) gI[zI] = vI(zI), zI > 0 && (gI[-zI] = vI(-zI));
          return gI.one = gI[1], gI.zero = gI[0], gI.minusOne = gI[-1], gI.max = dI, gI.min = aI, gI.gcd = OI, gI.lcm = function(II, JI) {
            return II = vI(II).abs(), JI = vI(JI).abs(), II.divide(OI(II, JI)).multiply(JI)
          }, gI.isInstance = function(II) {
            return II instanceof wI || II instanceof MI || II instanceof uI
          }, gI.randBetween = function(II, JI, pI) {
            II = vI(II), JI = vI(JI);
            var rI = pI || Math.random,
              mI = aI(II, JI),
              EI = dI(II, JI).subtract(mI).add(1);
            if (EI.isSmall) return mI.add(Math.floor(rI() * EI));
            for (var wI = QI(EI, iI).value, MI = [], uI = !0, xI = 0; xI < wI.length; xI++) {
              var kI = uI ? wI[xI] + (xI + 1 < wI.length ? wI[xI + 1] / iI : 0) : iI,
                eI = LI(rI() * kI);
              MI.push(eI), eI < wI[xI] && (uI = !1)
            }
            return mI.add(gI.kx(MI, iI, !1))
          }, gI.kx = function(II, JI, iI) {
            return RI(II.map(vI), vI(JI || 10), iI)
          }, gI
        }();
        II.hasOwnProperty("exports") && (II.exports = JI)
      }(oi)), oi.exports),
      si = mI(fi);

    function ti(II, JI, iI) {
      let pI = 0;
      for (let rI = 0; rI < iI; rI++) {
        const iI = II[JI + rI];
        if (void 0 === iI) break;
        pI += iI * 16 ** rI
      }
      return pI
    }

    function Si(II) {
      const JI = [];
      for (let iI = 0; iI < II.length; iI++) {
        let pI = Number(II[iI]);
        for (let II = 0; pI || II < JI.length; II++) pI += 10 * (JI[II] || 0), JI[II] = pI % 16, pI = (pI - JI[II]) / 16
      }
      return JI
    }
    class Ti {
      static fromString(II) {
        return new Ti(function(II) {
          const JI = Si(II),
            iI = Array(4);
          for (let pI = 0; pI < 4; pI++) iI[3 - pI] = ti(JI, 4 * pI, 4);
          return iI
        }(II), II)
      }
      static fromBit(II) {
        const JI = Array(4),
          iI = Math.floor(II / 16);
        for (let pI = 0; pI < 4; pI++) JI[3 - pI] = pI === iI ? 1 << II - 16 * iI : 0;
        return new Ti(JI)
      }
      constructor(II, JI) {
        this.parts = II, this.str = JI
      }
      and(II) {
        let {
          parts: JI
        } = II;
        return new Ti(this.parts.map(((II, iI) => II & JI[iI])))
      }
      or(II) {
        let {
          parts: JI
        } = II;
        return new Ti(this.parts.map(((II, iI) => II | JI[iI])))
      }
      xor(II) {
        let {
          parts: JI
        } = II;
        return new Ti(this.parts.map(((II, iI) => II ^ JI[iI])))
      }
      not() {
        return new Ti(this.parts.map((II => ~II)))
      }
      equals(II) {
        let {
          parts: JI
        } = II;
        return this.parts.every(((II, iI) => II === JI[iI]))
      }
      toString() {
        if (null != this.str) return this.str;
        const II = new Array(16);
        return this.parts.forEach(((JI, iI) => {
          const pI = Si(JI.toString());
          for (let rI = 0; rI < 4; rI++) II[rI + 4 * iI] = pI[3 - rI] || 0
        })), this.str = si.kx(II, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const di = function() {
      try {
        return BigInt, !0
      } catch (II) {
        return !1
      }
    }();
    di && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const ai = {},
      Oi = di ? function(II) {
        return BigInt(II)
      } : function(II) {
        return II instanceof Ti ? II : ("number" === typeof II && (II = II.toString()), null != ai[II] || (ai[II] = Ti.fromString(II)), ai[II])
      },
      Yi = Oi(0),
      Ri = di ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yi) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yi)
      } : function() {
        let II = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yi;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yi).and(II)
      },
      Qi = di ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yi) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yi)
      } : function() {
        let II = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yi;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yi).or(II)
      },
      Ui = di ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yi) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yi)
      } : function() {
        let II = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yi;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yi).xor(II)
      },
      li = di ? function(II, JI) {
        return II === JI
      } : function(II, JI) {
        return null == II || null == JI ? II == JI : II.equals(JI)
      };
    var vi, zi, Bi, Ip, Jp = {
      combine: function() {
        let II = arguments.length <= 0 ? void 0 : arguments[0];
        for (let JI = 1; JI < arguments.length; JI++) II = Qi(II, JI < 0 || arguments.length <= JI ? void 0 : arguments[JI]);
        return II
      },
      add: function(II, JI) {
        return JI === Yi ? II : Qi(II, JI)
      },
      remove: function(II, JI) {
        return JI === Yi ? II : Ui(II, Ri(II, JI))
      },
      filter: Ri,
      invert: di ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yi)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yi).not()
      },
      has: function(II, JI) {
        return li(Ri(II, JI), JI)
      },
      hasAny: function(II, JI) {
        return !li(Ri(II, JI), Yi)
      },
      equals: li,
      deserialize: Oi,
      getFlag: di ? function(II) {
        return BigInt(1) << BigInt(II)
      } : function(II) {
        return Ti.fromBit(II)
      }
    };
    ! function(II) {
      II[II.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", II[II.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", II[II.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", II[II.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", II[II.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", II[II.RATELIMITED = 4002] = "RATELIMITED", II[II.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", II[II.INVALID_VERSION = 4004] = "INVALID_VERSION", II[II.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(vi || (vi = {})),
    function(II) {
      II[II.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", II[II.INVALID_COMMAND = 4002] = "INVALID_COMMAND", II[II.INVALID_GUILD = 4003] = "INVALID_GUILD", II[II.INVALID_EVENT = 4004] = "INVALID_EVENT", II[II.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", II[II.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", II[II.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", II[II.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", II[II.INVALID_TOKEN = 4009] = "INVALID_TOKEN", II[II.INVALID_USER = 4010] = "INVALID_USER"
    }(zi || (zi = {})),
    function(II) {
      II.LANDSCAPE = "landscape", II.PORTRAIT = "portrait"
    }(Bi || (Bi = {})),
    function(II) {
      II.MOBILE = "mobile", II.DESKTOP = "desktop"
    }(Ip || (Ip = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: Jp.getFlag(0),
      KICK_MEMBERS: Jp.getFlag(1),
      BAN_MEMBERS: Jp.getFlag(2),
      ADMINISTRATOR: Jp.getFlag(3),
      MANAGE_CHANNELS: Jp.getFlag(4),
      MANAGE_GUILD: Jp.getFlag(5),
      ADD_REACTIONS: Jp.getFlag(6),
      VIEW_AUDIT_LOG: Jp.getFlag(7),
      PRIORITY_SPEAKER: Jp.getFlag(8),
      STREAM: Jp.getFlag(9),
      VIEW_CHANNEL: Jp.getFlag(10),
      SEND_MESSAGES: Jp.getFlag(11),
      SEND_TTS_MESSAGES: Jp.getFlag(12),
      MANAGE_MESSAGES: Jp.getFlag(13),
      EMBED_LINKS: Jp.getFlag(14),
      ATTACH_FILES: Jp.getFlag(15),
      READ_MESSAGE_HISTORY: Jp.getFlag(16),
      MENTION_EVERYONE: Jp.getFlag(17),
      USE_EXTERNAL_EMOJIS: Jp.getFlag(18),
      VIEW_GUILD_INSIGHTS: Jp.getFlag(19),
      CONNECT: Jp.getFlag(20),
      SPEAK: Jp.getFlag(21),
      MUTE_MEMBERS: Jp.getFlag(22),
      DEAFEN_MEMBERS: Jp.getFlag(23),
      MOVE_MEMBERS: Jp.getFlag(24),
      USE_VAD: Jp.getFlag(25),
      CHANGE_NICKNAME: Jp.getFlag(26),
      MANAGE_NICKNAMES: Jp.getFlag(27),
      MANAGE_ROLES: Jp.getFlag(28),
      MANAGE_WEBHOOKS: Jp.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: Jp.getFlag(30),
      USE_APPLICATION_COMMANDS: Jp.getFlag(31),
      REQUEST_TO_SPEAK: Jp.getFlag(32),
      MANAGE_EVENTS: Jp.getFlag(33),
      MANAGE_THREADS: Jp.getFlag(34),
      CREATE_PUBLIC_THREADS: Jp.getFlag(35),
      CREATE_PRIVATE_THREADS: Jp.getFlag(36),
      USE_EXTERNAL_STICKERS: Jp.getFlag(37),
      SEND_MESSAGES_IN_THREADS: Jp.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: Jp.getFlag(39),
      MODERATE_MEMBERS: Jp.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: Jp.getFlag(41),
      USE_SOUNDBOARD: Jp.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: Jp.getFlag(43),
      CREATE_EVENTS: Jp.getFlag(44),
      USE_EXTERNAL_SOUNDS: Jp.getFlag(45),
      SEND_VOICE_MESSAGES: Jp.getFlag(46),
      SEND_POLLS: Jp.getFlag(49),
      USE_EXTERNAL_APPS: Jp.getFlag(50)
    });

    function ip(II) {
      return Ai((JI => {
        var iI;
        const [pI] = null !== (iI = Object.entries(II).find((II => {
          let [, iI] = II;
          return iI === JI
        }))) && void 0 !== iI ? iI : [];
        return null != JI && void 0 === pI ? II.UNHANDLED : JI
      }), UJ().or(lJ()))
    }

    function pp(II) {
      const JI = YJ().transform((JI => {
        const iI = II.safeParse(JI);
        return iI.success ? iI.data : II._def.defaultValue()
      }));
      return JI.overlayType = II, JI
    }
    const rp = ji.object({
        image_url: ji.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      mp = ji.object({
        mediaUrl: ji.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      Ep = ji.object({
        access_token: ji.union([ji.string(), ji.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      gp = ji.object({
        access_token: ji.string(),
        user: ji.object({
          username: ji.string(),
          discriminator: ji.string(),
          id: ji.string(),
          avatar: ji.union([ji.string(), ji.null()]).optional(),
          public_flags: ji.number(),
          global_name: ji.union([ji.string(), ji.null()]).optional()
        }),
        scopes: ji.array(pp(ji.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(ji.literal(-1)).default(-1))),
        expires: ji.string(),
        application: ji.object({
          description: ji.string(),
          icon: ji.union([ji.string(), ji.null()]).optional(),
          id: ji.string(),
          rpc_origins: ji.array(ji.string()).optional(),
          name: ji.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      wp = ji.object({
        participants: ji.array(ji.object({
          id: ji.string(),
          username: ji.string(),
          global_name: ji.union([ji.string(), ji.null()]).optional(),
          discriminator: ji.string(),
          avatar: ji.union([ji.string(), ji.null()]).optional(),
          flags: ji.number(),
          bot: ji.boolean(),
          avatar_decoration_data: ji.union([ji.object({
            asset: ji.union([ji.string(), ji.null()]).optional(),
            skuId: ji.string().optional(),
            expiresAt: ji.number().optional()
          }), ji.null()]).optional(),
          premium_type: ji.union([ji.number(), ji.null()]).optional(),
          nickname: ji.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      Mp = ji.object({
        command: ji.string(),
        options: ji.array(ji.object({
          name: ji.string(),
          value: ji.string()
        })).optional(),
        content: ji.string().max(2e3).optional(),
        require_launch_channel: ji.boolean().optional(),
        preview_image: ji.object({
          height: ji.number(),
          url: ji.string(),
          width: ji.number()
        }).optional(),
        components: ji.array(ji.object({
          type: ji.literal(1),
          components: ji.array(ji.object({
            type: ji.literal(2),
            style: ji.number().gte(1).lte(5),
            label: ji.string().max(80).optional(),
            custom_id: ji.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: ji.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      xp = ji.object({
        success: ji.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      kp = ji.object({
        custom_id: ji.string().max(64).optional(),
        message: ji.string().max(1e3),
        link_id: ji.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      ep = ji.object({
        success: ji.boolean(),
        didCopyLink: ji.boolean(),
        didSendMessage: ji.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      Pp = ji.object({
        relationships: ji.array(ji.object({
          type: ji.number(),
          user: ji.object({
            id: ji.string(),
            username: ji.string(),
            global_name: ji.union([ji.string(), ji.null()]).optional(),
            discriminator: ji.string(),
            avatar: ji.union([ji.string(), ji.null()]).optional(),
            flags: ji.number(),
            bot: ji.boolean(),
            avatar_decoration_data: ji.union([ji.object({
              asset: ji.union([ji.string(), ji.null()]).optional(),
              skuId: ji.string().optional(),
              expiresAt: ji.number().optional()
            }), ji.null()]).optional(),
            premium_type: ji.union([ji.number(), ji.null()]).optional()
          }),
          presence: ji.object({
            status: ji.string(),
            activity: ji.union([ji.object({
              session_id: ji.string().optional(),
              type: ji.number().optional(),
              name: ji.string(),
              url: ji.union([ji.string(), ji.null()]).optional(),
              application_id: ji.string().optional(),
              status_display_type: ji.number().optional(),
              state: ji.string().optional(),
              state_url: ji.string().optional(),
              details: ji.string().optional(),
              details_url: ji.string().optional(),
              emoji: ji.union([ji.object({
                name: ji.string(),
                id: ji.union([ji.string(), ji.null()]).optional(),
                animated: ji.union([ji.boolean(), ji.null()]).optional()
              }), ji.null()]).optional(),
              assets: ji.object({
                large_image: ji.string().optional(),
                large_text: ji.string().optional(),
                large_url: ji.string().optional(),
                small_image: ji.string().optional(),
                small_text: ji.string().optional(),
                small_url: ji.string().optional()
              }).optional(),
              timestamps: ji.object({
                start: ji.number().optional(),
                end: ji.number().optional()
              }).optional(),
              party: ji.object({
                id: ji.string().optional(),
                size: ji.array(ji.number()).min(2).max(2).optional(),
                privacy: ji.number().optional()
              }).optional(),
              secrets: ji.object({
                match: ji.string().optional(),
                join: ji.string().optional()
              }).optional(),
              sync_id: ji.string().optional(),
              created_at: ji.number().optional(),
              instance: ji.boolean().optional(),
              flags: ji.number().optional(),
              metadata: ji.object({}).optional(),
              platform: ji.string().optional(),
              supported_platforms: ji.array(ji.string()).optional(),
              buttons: ji.array(ji.string()).optional(),
              hangStatus: ji.string().optional()
            }), ji.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      Dp = ji.object({
        user_id: ji.string(),
        content: ji.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      Lp = ji.object({
        id: ji.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      Xp = ji.union([ji.object({
        id: ji.string(),
        username: ji.string(),
        global_name: ji.union([ji.string(), ji.null()]).optional(),
        discriminator: ji.string(),
        avatar: ji.union([ji.string(), ji.null()]).optional(),
        flags: ji.number(),
        bot: ji.boolean(),
        avatar_decoration_data: ji.union([ji.object({
          asset: ji.union([ji.string(), ji.null()]).optional(),
          skuId: ji.string().optional(),
          expiresAt: ji.number().optional()
        }), ji.null()]).optional(),
        premium_type: ji.union([ji.number(), ji.null()]).optional()
      }), ji.null()]),
      Hp = ji.object({
        quest_id: ji.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      qp = ji.object({
        quest_id: ji.string(),
        is_enrolled: ji.boolean(),
        enrolled_at: ji.union([ji.string(), ji.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      hp = ji.object({
        quest_id: ji.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      Zp = ji.object({
        success: ji.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      Kp = ji.object({
        quest_id: ji.string(),
        enrolled_at: ji.union([ji.string(), ji.null()]).optional(),
        completed_at: ji.union([ji.string(), ji.null()]).optional(),
        external_cta_url: ji.string()
      }).describe('Response for "GET_QUEST" Command'),
      yp = ji.object({
        ticket: ji.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var cp;
    ! function(II) {
      II.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", II.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", II.AUTHENTICATE = "AUTHENTICATE", II.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", II.SHARE_INTERACTION = "SHARE_INTERACTION", II.SHARE_LINK = "SHARE_LINK", II.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", II.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", II.GET_USER = "GET_USER", II.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", II.QUEST_START_TIMER = "QUEST_START_TIMER", II.GET_QUEST = "GET_QUEST", II.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(cp || (cp = {}));
    const np = ji.object({}).optional().nullable(),
      Cp = ji.void(),
      Fp = {
        [cp.INITIATE_IMAGE_UPLOAD]: {
          request: Cp,
          response: rp
        },
        [cp.OPEN_SHARE_MOMENT_DIALOG]: {
          request: mp,
          response: np
        },
        [cp.AUTHENTICATE]: {
          request: Ep,
          response: gp
        },
        [cp.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: Cp,
          response: wp
        },
        [cp.SHARE_INTERACTION]: {
          request: Mp,
          response: xp
        },
        [cp.SHARE_LINK]: {
          request: kp,
          response: ep
        },
        [cp.GET_RELATIONSHIPS]: {
          request: Cp,
          response: Pp
        },
        [cp.INVITE_USER_EMBEDDED]: {
          request: Dp,
          response: np
        },
        [cp.GET_USER]: {
          request: Lp,
          response: Xp
        },
        [cp.GET_QUEST_ENROLLMENT_STATUS]: {
          request: Hp,
          response: qp
        },
        [cp.QUEST_START_TIMER]: {
          request: hp,
          response: Zp
        },
        [cp.GET_QUEST]: {
          request: Cp,
          response: Kp
        },
        [cp.REQUEST_PROXY_TICKET_REFRESH]: {
          request: Cp,
          response: yp
        }
      },
      Np = "DISPATCH";
    var Ap;
    ! function(II) {
      II.AUTHORIZE = "AUTHORIZE", II.GET_GUILDS = "GET_GUILDS", II.GET_GUILD = "GET_GUILD", II.GET_CHANNEL = "GET_CHANNEL", II.GET_CHANNELS = "GET_CHANNELS", II.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", II.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", II.SUBSCRIBE = "SUBSCRIBE", II.UNSUBSCRIBE = "UNSUBSCRIBE", II.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", II.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", II.SET_ACTIVITY = "SET_ACTIVITY", II.GET_SKUS = "GET_SKUS", II.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", II.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", II.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", II.START_PURCHASE = "START_PURCHASE", II.SET_CONFIG = "SET_CONFIG", II.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", II.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", II.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", II.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", II.CAPTURE_LOG = "CAPTURE_LOG", II.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", II.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", II.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", II.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", II.AUTHENTICATE = "AUTHENTICATE", II.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", II.GET_QUEST = "GET_QUEST", II.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", II.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", II.GET_USER = "GET_USER", II.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", II.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", II.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", II.QUEST_START_TIMER = "QUEST_START_TIMER", II.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", II.SHARE_INTERACTION = "SHARE_INTERACTION", II.SHARE_LINK = "SHARE_LINK"
    }(Ap || (Ap = {}));
    const Vp = ui({
        cmd: UJ(),
        data: Ei(),
        evt: ri(),
        nonce: UJ()
      }).passthrough(),
      bp = (ip(Object.assign(Object.assign({}, gp.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), Pp.shape.relationships.element),
      Wp = ui({
        id: UJ(),
        username: UJ(),
        discriminator: UJ(),
        global_name: UJ().optional().nullable(),
        avatar: UJ().optional().nullable(),
        avatar_decoration_data: ui({
          asset: UJ(),
          sku_id: UJ().optional()
        }).nullable(),
        bot: BJ(),
        flags: lJ().optional().nullable(),
        premium_type: lJ().optional().nullable()
      }),
      Gp = ui({
        user: Wp,
        nick: UJ().optional().nullable(),
        roles: Mi(UJ()),
        joined_at: UJ(),
        deaf: BJ(),
        mute: BJ()
      }),
      jp = ui({
        user_id: UJ(),
        nick: UJ().optional().nullable(),
        guild_id: UJ(),
        avatar: UJ().optional().nullable(),
        avatar_decoration_data: ui({
          asset: UJ(),
          sku_id: UJ().optional().nullable()
        }).optional().nullable(),
        color_string: UJ().optional().nullable()
      }),
      op = ui({
        id: UJ(),
        name: UJ().optional().nullable(),
        roles: Mi(UJ()).optional().nullable(),
        user: Wp.optional().nullable(),
        require_colons: BJ().optional().nullable(),
        managed: BJ().optional().nullable(),
        animated: BJ().optional().nullable(),
        available: BJ().optional().nullable()
      }),
      fp = ui({
        mute: BJ(),
        deaf: BJ(),
        self_mute: BJ(),
        self_deaf: BJ(),
        suppress: BJ()
      }),
      sp = ui({
        mute: BJ(),
        nick: UJ(),
        user: Wp,
        voice_state: fp,
        volume: lJ()
      }),
      tp = ip({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      Sp = ui({
        name: UJ(),
        type: lJ(),
        url: UJ().optional().nullable(),
        created_at: lJ().optional().nullable(),
        timestamps: ui({
          start: lJ(),
          end: lJ()
        }).partial().optional().nullable(),
        application_id: UJ().optional().nullable(),
        details: UJ().optional().nullable(),
        details_url: UJ().url().optional().nullable(),
        state: UJ().optional().nullable(),
        state_url: UJ().url().optional().nullable(),
        emoji: op.optional().nullable(),
        party: ui({
          id: UJ().optional().nullable(),
          size: Mi(lJ()).optional().nullable()
        }).optional().nullable(),
        assets: ui({
          large_image: UJ().nullable(),
          large_text: UJ().nullable(),
          large_url: UJ().url().optional().nullable(),
          small_image: UJ().nullable(),
          small_text: UJ().nullable(),
          small_url: UJ().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: ui({
          join: UJ(),
          match: UJ()
        }).partial().optional().nullable(),
        instance: BJ().optional().nullable(),
        flags: lJ().optional().nullable()
      }),
      Tp = ui({
        id: UJ(),
        type: ip({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: UJ(),
        deny: UJ()
      }),
      dp = {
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
      ap = ui({
        id: UJ(),
        type: ip(dp),
        guild_id: UJ().optional().nullable(),
        position: lJ().optional().nullable(),
        permission_overwrites: Mi(Tp).optional().nullable(),
        name: UJ().optional().nullable(),
        topic: UJ().optional().nullable(),
        nsfw: BJ().optional().nullable(),
        last_message_id: UJ().optional().nullable(),
        bitrate: lJ().optional().nullable(),
        user_limit: lJ().optional().nullable(),
        rate_limit_per_user: lJ().optional().nullable(),
        recipients: Mi(Wp).optional().nullable(),
        icon: UJ().optional().nullable(),
        owner_id: UJ().optional().nullable(),
        application_id: UJ().optional().nullable(),
        parent_id: UJ().optional().nullable(),
        last_pin_timestamp: UJ().optional().nullable()
      }),
      Op = ui({
        user: Wp,
        guild_id: UJ(),
        status: tp,
        activities: Mi(Sp),
        client_status: ui({
          desktop: tp,
          mobile: tp,
          web: tp
        }).partial()
      }),
      Yp = ui({
        id: UJ(),
        name: UJ(),
        color: lJ(),
        hoist: BJ(),
        position: lJ(),
        permissions: UJ(),
        managed: BJ(),
        mentionable: BJ()
      }),
      Rp = (ui({
        id: UJ(),
        name: UJ(),
        owner_id: UJ(),
        icon: UJ().nullable(),
        icon_hash: UJ().optional().nullable(),
        splash: UJ().nullable(),
        discovery_splash: UJ().nullable(),
        owner: BJ().optional().nullable(),
        permissions: UJ().optional().nullable(),
        region: UJ(),
        afk_channel_id: UJ().nullable(),
        afk_timeout: lJ(),
        widget_enabled: BJ().optional().nullable(),
        widget_channel_id: UJ().optional().nullable(),
        verification_level: lJ(),
        default_message_notifications: lJ(),
        explicit_content_filter: lJ(),
        roles: Mi(Yp),
        emojis: Mi(op),
        features: Mi(UJ()),
        mfa_level: lJ(),
        application_id: UJ().nullable(),
        system_channel_id: UJ().nullable(),
        system_channel_flags: lJ(),
        rules_channel_id: UJ().nullable(),
        joined_at: UJ().optional().nullable(),
        large: BJ().optional().nullable(),
        unavailable: BJ().optional().nullable(),
        member_count: lJ().optional().nullable(),
        voice_states: Mi(fp).optional().nullable(),
        members: Mi(Gp).optional().nullable(),
        channels: Mi(ap).optional().nullable(),
        presences: Mi(Op).optional().nullable(),
        max_presences: lJ().optional().nullable(),
        max_members: lJ().optional().nullable(),
        vanity_url_code: UJ().nullable(),
        description: UJ().nullable(),
        banner: UJ().nullable(),
        premium_tier: lJ(),
        premium_subscription_count: lJ().optional().nullable(),
        preferred_locale: UJ(),
        public_updates_channel_id: UJ().nullable(),
        max_video_channel_users: lJ().optional().nullable(),
        approximate_member_count: lJ().optional().nullable(),
        approximate_presence_count: lJ().optional().nullable()
      }), ui({
        id: UJ(),
        guild_id: UJ(),
        type: lJ(),
        name: UJ()
      })),
      Qp = ui({
        id: UJ(),
        filename: UJ(),
        size: lJ(),
        url: UJ(),
        proxy_url: UJ(),
        height: lJ().optional().nullable(),
        width: lJ().optional().nullable()
      }),
      Up = ui({
        text: UJ(),
        icon_url: UJ().optional().nullable(),
        proxy_icon_url: UJ().optional().nullable()
      }),
      lp = ui({
        url: UJ().optional().nullable(),
        proxy_url: UJ().optional().nullable(),
        height: lJ().optional().nullable(),
        width: lJ().optional().nullable()
      }),
      vp = lp.omit({
        proxy_url: !0
      }),
      zp = ui({
        name: UJ().optional().nullable(),
        url: UJ().optional().nullable()
      }),
      Bp = ui({
        name: UJ().optional().nullable(),
        url: UJ().optional().nullable(),
        icon_url: UJ().optional().nullable(),
        proxy_icon_url: UJ().optional().nullable()
      }),
      Ir = ui({
        name: UJ(),
        value: UJ(),
        inline: BJ()
      }),
      Jr = ui({
        title: UJ().optional().nullable(),
        type: UJ().optional().nullable(),
        description: UJ().optional().nullable(),
        url: UJ().optional().nullable(),
        timestamp: UJ().optional().nullable(),
        color: lJ().optional().nullable(),
        footer: Up.optional().nullable(),
        image: lp.optional().nullable(),
        thumbnail: lp.optional().nullable(),
        video: vp.optional().nullable(),
        provider: zp.optional().nullable(),
        author: Bp.optional().nullable(),
        fields: Mi(Ir).optional().nullable()
      }),
      ir = ui({
        count: lJ(),
        me: BJ(),
        emoji: op
      }),
      pr = ui({
        type: lJ(),
        party_id: UJ().optional().nullable()
      }),
      rr = ui({
        id: UJ(),
        cover_image: UJ().optional().nullable(),
        description: UJ(),
        icon: UJ().optional().nullable(),
        name: UJ()
      }),
      mr = ui({
        message_id: UJ().optional().nullable(),
        channel_id: UJ().optional().nullable(),
        guild_id: UJ().optional().nullable()
      }),
      Er = ui({
        id: UJ(),
        channel_id: UJ(),
        guild_id: UJ().optional().nullable(),
        author: Wp.optional().nullable(),
        member: Gp.optional().nullable(),
        content: UJ(),
        timestamp: UJ(),
        edited_timestamp: UJ().optional().nullable(),
        tts: BJ(),
        mention_everyone: BJ(),
        mentions: Mi(Wp),
        mention_roles: Mi(UJ()),
        mention_channels: Mi(Rp),
        attachments: Mi(Qp),
        embeds: Mi(Jr),
        reactions: Mi(ir).optional().nullable(),
        nonce: ki([UJ(), lJ()]).optional().nullable(),
        pinned: BJ(),
        webhook_id: UJ().optional().nullable(),
        type: lJ(),
        activity: pr.optional().nullable(),
        application: rr.optional().nullable(),
        message_reference: mr.optional().nullable(),
        flags: lJ().optional().nullable(),
        stickers: Mi(Ei()).optional().nullable(),
        referenced_message: Ei().optional().nullable()
      }),
      gr = ui({
        id: UJ(),
        name: UJ()
      }),
      wr = ui({
        type: ip({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: lJ(),
        name: UJ()
      }),
      Mr = ui({
        type: ip({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: BJ(),
        threshold: lJ(),
        shortcut: Mi(wr),
        delay: lJ()
      }),
      ur = ui({
        device_id: UJ(),
        volume: lJ(),
        available_devices: Mi(gr)
      }),
      xr = (ui({
        type: ip({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: UJ(),
        vendor: ui({
          name: UJ(),
          url: UJ()
        }),
        model: ui({
          name: UJ(),
          url: UJ()
        }),
        related: Mi(UJ()),
        echo_cancellation: BJ().optional().nullable(),
        noise_suppression: BJ().optional().nullable(),
        automatic_gain_control: BJ().optional().nullable(),
        hardware_mute: BJ().optional().nullable()
      }), ui({
        id: UJ(),
        name: UJ(),
        type: ip({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: ui({
          amount: lJ(),
          currency: UJ()
        }),
        application_id: UJ(),
        flags: lJ(),
        release_date: UJ().nullable()
      })),
      kr = ui({
        id: UJ(),
        sku_id: UJ(),
        application_id: UJ(),
        user_id: UJ(),
        gift_code_flags: lJ(),
        type: ip({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: UJ().optional().nullable(),
        branches: Mi(UJ()).optional().nullable(),
        starts_at: UJ().optional().nullable(),
        ends_at: UJ().optional().nullable(),
        parent_id: UJ().optional().nullable(),
        consumed: BJ().optional().nullable(),
        deleted: BJ().optional().nullable(),
        gift_code_batch_id: UJ().optional().nullable()
      }),
      er = (ip({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), ip({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      Pr = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      Dr = (ip(Pr), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      Lr = (ip(Dr), "ERROR");
    var Xr;
    ! function(II) {
      II.READY = "READY", II.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", II.SPEAKING_START = "SPEAKING_START", II.SPEAKING_STOP = "SPEAKING_STOP", II.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", II.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", II.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", II.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", II.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", II.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", II.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", II.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", II.ACTIVITY_JOIN = "ACTIVITY_JOIN", II.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(Xr || (Xr = {}));
    const Hr = Vp.extend({
        evt: ci(Xr),
        nonce: UJ().nullable(),
        cmd: Ki(Np),
        data: ui({}).passthrough()
      }),
      qr = Vp.extend({
        evt: Ki(Lr),
        data: ui({
          code: lJ(),
          message: UJ().optional()
        }).passthrough(),
        cmd: ci(Ap),
        nonce: UJ().nullable()
      }),
      hr = Hr.extend({
        evt: UJ()
      }),
      Zr = ki([Hr, hr, qr]);
    const Kr = {
      [Xr.READY]: {
        payload: Hr.extend({
          evt: Ki(Xr.READY),
          data: ui({
            v: lJ(),
            config: ui({
              cdn_host: UJ().optional(),
              api_endpoint: UJ(),
              environment: UJ()
            }),
            user: ui({
              id: UJ(),
              username: UJ(),
              discriminator: UJ(),
              avatar: UJ().optional()
            }).optional()
          })
        })
      },
      [Xr.VOICE_STATE_UPDATE]: {
        payload: Hr.extend({
          evt: Ki(Xr.VOICE_STATE_UPDATE),
          data: sp
        }),
        subscribeArgs: ui({
          channel_id: UJ()
        })
      },
      [Xr.SPEAKING_START]: {
        payload: Hr.extend({
          evt: Ki(Xr.SPEAKING_START),
          data: ui({
            lobby_id: UJ().optional(),
            channel_id: UJ().optional(),
            user_id: UJ()
          })
        }),
        subscribeArgs: ui({
          lobby_id: UJ().nullable().optional(),
          channel_id: UJ().nullable().optional()
        })
      },
      [Xr.SPEAKING_STOP]: {
        payload: Hr.extend({
          evt: Ki(Xr.SPEAKING_STOP),
          data: ui({
            lobby_id: UJ().optional(),
            channel_id: UJ().optional(),
            user_id: UJ()
          })
        }),
        subscribeArgs: ui({
          lobby_id: UJ().nullable().optional(),
          channel_id: UJ().nullable().optional()
        })
      },
      [Xr.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: Hr.extend({
          evt: Ki(Xr.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: ui({
            layout_mode: ip(Dr)
          })
        })
      },
      [Xr.ORIENTATION_UPDATE]: {
        payload: Hr.extend({
          evt: Ki(Xr.ORIENTATION_UPDATE),
          data: ui({
            screen_orientation: ip(Pr),
            orientation: ci(Bi)
          })
        })
      },
      [Xr.CURRENT_USER_UPDATE]: {
        payload: Hr.extend({
          evt: Ki(Xr.CURRENT_USER_UPDATE),
          data: Wp
        })
      },
      [Xr.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: Hr.extend({
          evt: Ki(Xr.CURRENT_GUILD_MEMBER_UPDATE),
          data: jp
        }),
        subscribeArgs: ui({
          guild_id: UJ()
        })
      },
      [Xr.ENTITLEMENT_CREATE]: {
        payload: Hr.extend({
          evt: Ki(Xr.ENTITLEMENT_CREATE),
          data: ui({
            entitlement: kr
          })
        })
      },
      [Xr.THERMAL_STATE_UPDATE]: {
        payload: Hr.extend({
          evt: Ki(Xr.THERMAL_STATE_UPDATE),
          data: ui({
            thermal_state: er
          })
        })
      },
      [Xr.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: Hr.extend({
          evt: Ki(Xr.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: ui({
            participants: wp.shape.participants
          })
        })
      },
      [Xr.RELATIONSHIP_UPDATE]: {
        payload: Hr.extend({
          evt: Ki(Xr.RELATIONSHIP_UPDATE),
          data: bp
        })
      },
      [Xr.ACTIVITY_JOIN]: {
        payload: Hr.extend({
          evt: Ki(Xr.ACTIVITY_JOIN),
          data: ui({
            applicationId: UJ(),
            secret: UJ()
          })
        })
      },
      [Xr.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: Hr.extend({
          evt: Ki(Xr.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: ui({
            quest_id: UJ(),
            is_enrolled: BJ(),
            enrolled_at: UJ().date()
          })
        })
      }
    };
    const yr = ui({}).nullable(),
      cr = ui({
        code: UJ()
      }),
      nr = ui({
        guilds: Mi(ui({
          id: UJ(),
          name: UJ()
        }))
      }),
      Cr = ui({
        id: UJ(),
        name: UJ(),
        icon_url: UJ().optional(),
        members: Mi(Gp)
      }),
      Fr = ui({
        id: UJ(),
        type: ip(dp),
        guild_id: UJ().optional().nullable(),
        name: UJ().optional().nullable(),
        topic: UJ().optional().nullable(),
        bitrate: lJ().optional().nullable(),
        user_limit: lJ().optional().nullable(),
        position: lJ().optional().nullable(),
        voice_states: Mi(sp),
        messages: Mi(Er)
      }),
      Nr = ui({
        channels: Mi(ap)
      }),
      Ar = (Fr.nullable(), Fr.nullable()),
      Vr = Fr.nullable(),
      br = (ui({
        input: ur,
        output: ur,
        mode: Mr,
        automatic_gain_control: BJ(),
        echo_cancellation: BJ(),
        noise_suppression: BJ(),
        qos: BJ(),
        silence_warning: BJ(),
        deaf: BJ(),
        mute: BJ()
      }), ui({
        evt: UJ()
      })),
      Wr = ui({
        shortcut: wr
      }),
      Gr = Sp,
      jr = ui({
        skus: Mi(xr)
      }),
      or = ui({
        entitlements: Mi(kr)
      }),
      fr = Mi(kr).nullable(),
      sr = ui({
        use_interactive_pip: BJ()
      }),
      tr = ui({
        locale: UJ()
      }),
      Sr = ui({
        enabled: BJ()
      }),
      Tr = ui({
        permissions: zJ().or(UJ())
      }),
      dr = pp(ui({
        opened: BJ().or(ri())
      }).default({
        opened: null
      })),
      ar = ui({
        iosKeyboardResizesView: Fi(BJ())
      }),
      Or = Vp.extend({
        cmd: ci(Ap),
        evt: ri()
      });

    function Yr(II) {
      let {
        cmd: JI,
        data: iI
      } = II;
      switch (JI) {
        case Ap.AUTHORIZE:
          return cr.parse(iI);
        case Ap.CAPTURE_SHORTCUT:
          return Wr.parse(iI);
        case Ap.ENCOURAGE_HW_ACCELERATION:
          return Sr.parse(iI);
        case Ap.GET_CHANNEL:
          return Fr.parse(iI);
        case Ap.GET_CHANNELS:
          return Nr.parse(iI);
        case Ap.GET_CHANNEL_PERMISSIONS:
          return Tr.parse(iI);
        case Ap.GET_GUILD:
          return Cr.parse(iI);
        case Ap.GET_GUILDS:
          return nr.parse(iI);
        case Ap.GET_PLATFORM_BEHAVIORS:
          return ar.parse(iI);
        case Ap.GET_CHANNEL:
          return Fr.parse(iI);
        case Ap.SELECT_TEXT_CHANNEL:
          return Vr.parse(iI);
        case Ap.SELECT_VOICE_CHANNEL:
          return Ar.parse(iI);
        case Ap.SET_ACTIVITY:
          return Gr.parse(iI);
        case Ap.GET_SKUS_EMBEDDED:
          return jr.parse(iI);
        case Ap.GET_ENTITLEMENTS_EMBEDDED:
          return or.parse(iI);
        case Ap.SET_CONFIG:
          return sr.parse(iI);
        case Ap.START_PURCHASE:
          return fr.parse(iI);
        case Ap.SUBSCRIBE:
        case Ap.UNSUBSCRIBE:
          return br.parse(iI);
        case Ap.USER_SETTINGS_GET_LOCALE:
          return tr.parse(iI);
        case Ap.OPEN_EXTERNAL_LINK:
          return dr.parse(iI);
        case Ap.SET_ORIENTATION_LOCK_STATE:
        case Ap.SET_CERTIFIED_DEVICES:
        case Ap.SEND_ANALYTICS_EVENT:
        case Ap.OPEN_INVITE_DIALOG:
        case Ap.CAPTURE_LOG:
        case Ap.GET_SKUS:
        case Ap.GET_ENTITLEMENTS:
          return yr.parse(iI);
        case Ap.AUTHENTICATE:
        case Ap.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case Ap.GET_QUEST:
        case Ap.GET_QUEST_ENROLLMENT_STATUS:
        case Ap.GET_RELATIONSHIPS:
        case Ap.GET_USER:
        case Ap.INITIATE_IMAGE_UPLOAD:
        case Ap.INVITE_USER_EMBEDDED:
        case Ap.OPEN_SHARE_MOMENT_DIALOG:
        case Ap.QUEST_START_TIMER:
        case Ap.REQUEST_PROXY_TICKET_REFRESH:
        case Ap.SHARE_INTERACTION:
        case Ap.SHARE_LINK:
          const {
            response: II
          } = Fp[JI];
          return II.parse(iI);
        default:
          ! function(II, JI) {
            throw JI
          }(0, new Error(`Unrecognized command ${JI}`))
      }
    }
    ui({
      frame_id: UJ(),
      platform: ci(Ip).optional().nullable()
    }), ui({
      v: Ki(1),
      encoding: Ki("json").optional(),
      client_id: UJ(),
      frame_id: UJ()
    });
    const Rr = ui({
        code: lJ(),
        message: UJ().optional()
      }),
      Qr = ui({
        evt: UJ().nullable(),
        nonce: UJ().nullable(),
        data: Ei().nullable(),
        cmd: UJ()
      }).passthrough();

    function Ur(II) {
      const JI = Qr.parse(II);
      return null != JI.evt ? JI.evt === Lr ? qr.parse(JI) : function(II) {
        const JI = II.evt;
        if (!(JI in Xr)) throw new Error(`Unrecognized event type ${II.evt}`);
        return Kr[JI].payload.parse(II)
      }(Zr.parse(JI)) : function(II) {
        return Object.assign(Object.assign({}, II), {
          data: Yr(II)
        })
      }(Or.passthrough().parse(JI))
    }

    function lr(II, JI, iI) {
      let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const rI = Vp.extend({
        cmd: Ki(JI),
        data: iI
      });
      return async iI => {
        const mI = await II({
          cmd: JI,
          args: iI,
          transfer: pI(iI)
        });
        return rI.parse(mI).data
      }
    }

    function vr(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const iI = Fp[II].response,
        pI = Vp.extend({
          cmd: Ki(II),
          data: iI
        });
      return iI => async rI => {
        const mI = await iI({
          cmd: II,
          args: rI,
          transfer: JI(rI)
        });
        return pI.parse(mI).data
      }
    }
    const zr = II => lr(II, Ap.AUTHORIZE, cr),
      Br = II => lr(II, Ap.CAPTURE_LOG, yr),
      Im = II => lr(II, Ap.ENCOURAGE_HW_ACCELERATION, Sr),
      Jm = II => lr(II, Ap.GET_CHANNEL, Fr),
      im = II => lr(II, Ap.GET_ENTITLEMENTS_EMBEDDED, or),
      pm = II => lr(II, Ap.GET_SKUS_EMBEDDED, jr),
      rm = II => lr(II, Ap.GET_CHANNEL_PERMISSIONS, Tr),
      mm = II => lr(II, Ap.GET_PLATFORM_BEHAVIORS, ar),
      Em = II => lr(II, Ap.OPEN_EXTERNAL_LINK, dr),
      gm = II => lr(II, Ap.OPEN_INVITE_DIALOG, yr);
    Sp.Le({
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
      type: Sp.shape.type.optional(),
      instance: Sp.shape.instance.optional()
    }).nullable();
    const wm = II => lr(II, Ap.SET_ACTIVITY, Gr),
      Mm = II => lr(II, Ap.SET_CONFIG, sr);
    const um = II => ({
        lock_state: II.lock_state,
        picture_in_picture_lock_state: II.picture_in_picture_lock_state
      }),
      xm = II => function(II) {
        let {
          sendCommand: JI,
          cmd: iI,
          response: pI,
          fallbackTransform: rI,
          transferTransform: mI = () => {}
        } = II;
        const EI = Vp.extend({
          cmd: Ki(iI),
          data: pI
        });
        return async II => {
          try {
            const pI = await JI({
              cmd: iI,
              args: II,
              transfer: mI(II)
            });
            return EI.parse(pI).data
          } catch (pI) {
            if (pI.code === zi.INVALID_PAYLOAD) {
              const pI = rI(II),
                gI = await JI({
                  cmd: iI,
                  args: pI,
                  transfer: mI(pI)
                });
              return EI.parse(gI).data
            }
            throw pI
          }
        }
      }({
        sendCommand: II,
        cmd: Ap.SET_ORIENTATION_LOCK_STATE,
        response: yr,
        fallbackTransform: um
      }),
      km = II => lr(II, Ap.START_PURCHASE, fr),
      em = II => lr(II, Ap.USER_SETTINGS_GET_LOCALE, tr),
      Pm = vr(cp.AUTHENTICATE),
      Dm = vr(cp.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      Lm = vr(cp.GET_QUEST),
      Xm = vr(cp.GET_QUEST_ENROLLMENT_STATUS),
      Hm = vr(cp.GET_RELATIONSHIPS),
      qm = vr(cp.GET_USER),
      hm = vr(cp.INITIATE_IMAGE_UPLOAD),
      Zm = vr(cp.INVITE_USER_EMBEDDED),
      Km = vr(cp.OPEN_SHARE_MOMENT_DIALOG),
      ym = vr(cp.QUEST_START_TIMER),
      cm = vr(cp.REQUEST_PROXY_TICKET_REFRESH),
      nm = vr(cp.SHARE_INTERACTION),
      Cm = vr(cp.SHARE_LINK);
    class Fm extends Error {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(JI), this.code = II, this.message = JI, this.name = "Discord SDK Error"
      }
    }
    const Nm = ["log", "warn", "debug", "info", "error"];
    var Am = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let Vm;
    const bm = new Uint8Array(16);
    const Wm = [];
    for (let KE = 0; KE < 256; ++KE) Wm.push((KE + 256).toString(16).slice(1));

    function Gm(II, JI, iI) {
      if (Am.randomUUID && !JI && !II) return Am.randomUUID();
      const pI = (II = II || {}).random ?? II.rng?.() ?? function() {
        if (!Vm) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          Vm = crypto.getRandomValues.bind(crypto)
        }
        return Vm(bm)
      }();
      if (pI.length < 16) throw new Error("Random bytes length must be >= 16");
      return pI[6] = 15 & pI[6] | 64, pI[8] = 63 & pI[8] | 128,
        function(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (Wm[II[JI + 0]] + Wm[II[JI + 1]] + Wm[II[JI + 2]] + Wm[II[JI + 3]] + "-" + Wm[II[JI + 4]] + Wm[II[JI + 5]] + "-" + Wm[II[JI + 6]] + Wm[II[JI + 7]] + "-" + Wm[II[JI + 8]] + Wm[II[JI + 9]] + "-" + Wm[II[JI + 10]] + Wm[II[JI + 11]] + Wm[II[JI + 12]] + Wm[II[JI + 13]] + Wm[II[JI + 14]] + Wm[II[JI + 15]]).toLowerCase()
        }(pI)
    }
    var jm;
    ! function(II) {
      II[II.HANDSHAKE = 0] = "HANDSHAKE", II[II.FRAME = 1] = "FRAME", II[II.CLOSE = 2] = "CLOSE", II[II.HELLO = 3] = "HELLO"
    }(jm || (jm = {}));
    const om = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class fm {
      getTransfer(II) {
        var JI;
        switch (II.cmd) {
          case Ap.SUBSCRIBE:
          case Ap.UNSUBSCRIBE:
            return;
          default:
            return null !== (JI = II.transfer) && void 0 !== JI ? JI : void 0
        }
      }
      constructor(II, JI) {
        var iI;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new xI, this.pendingCommands = new Map, this.sendCommand = II => {
            var JI;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const iI = Gm();
            null === (JI = this.source) || void 0 === JI || JI.postMessage([jm.FRAME, Object.assign(Object.assign({}, II), {
              nonce: iI
            })], this.sourceOrigin, this.getTransfer(II));
            return new Promise(((II, JI) => {
              this.pendingCommands.set(iI, {
                resolve: II,
                reject: JI
              })
            }))
          }, this.commands = (iI = this.sendCommand, {
            authorize: zr(iI),
            captureLog: Br(iI),
            encourageHardwareAcceleration: Im(iI),
            getChannel: Jm(iI),
            getChannelPermissions: rm(iI),
            getEntitlements: im(iI),
            getPlatformBehaviors: mm(iI),
            getSkus: pm(iI),
            openExternalLink: Em(iI),
            openInviteDialog: gm(iI),
            setActivity: wm(iI),
            setConfig: Mm(iI),
            setOrientationLockState: xm(iI),
            startPurchase: km(iI),
            userSettingsGetLocale: em(iI),
            getInstanceConnectedParticipants: Dm(iI),
            authenticate: Pm(iI),
            getActivityInstanceConnectedParticipants: Dm(iI),
            getQuest: Lm(iI),
            getQuestEnrollmentStatus: Xm(iI),
            getRelationships: Hm(iI),
            getUser: qm(iI),
            initiateImageUpload: hm(iI),
            inviteUserEmbedded: Zm(iI),
            openShareMomentDialog: Km(iI),
            questStartTimer: ym(iI),
            requestProxyTicketRefresh: cm(iI),
            shareInteraction: nm(iI),
            shareLink: Cm(iI)
          }), this.handleMessage = II => {
            if (!om.has(II.origin)) return;
            const JI = II.data;
            if (!Array.isArray(JI)) return;
            const [iI, pI] = JI;
            switch (iI) {
              case jm.HELLO:
                return;
              case jm.CLOSE:
                return this.handleClose(pI);
              case jm.HANDSHAKE:
                return this.handleHandshake();
              case jm.FRAME:
                return this.handleFrame(pI);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = II, this.configuration = null !== JI && void 0 !== JI ? JI : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = Ip.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const pI = new URLSearchParams(this._getSearch()),
          rI = pI.get("frame_id");
        if (!rI) throw new Error("frame_id query param is not defined");
        this.frameId = rI;
        const mI = pI.get("instance_id");
        if (!mI) throw new Error("instance_id query param is not defined");
        this.instanceId = mI;
        const EI = pI.get("platform");
        if (!EI) throw new Error("platform query param is not defined");
        if (EI !== Ip.DESKTOP && EI !== Ip.MOBILE) throw new Error(`Invalid query param "platform" of "${EI}". Valid values are "${Ip.DESKTOP}" or "${Ip.MOBILE}"`);
        this.platform = EI, this.customId = pI.get("custom_id"), this.referrerId = pI.get("referrer_id"), this.guildId = pI.get("guild_id"), this.channelId = pI.get("channel_id"), this.locationId = pI.get("location_id"), this.mobileAppVersion = pI.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var II;
          return [null !== (II = window.parent.opener) && void 0 !== II ? II : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(II, JI) {
        var iI;
        window.removeEventListener("message", this.handleMessage);
        const pI = Gm();
        null === (iI = this.source) || void 0 === iI || iI.postMessage([jm.CLOSE, {
          code: II,
          message: JI,
          nonce: pI
        }], this.sourceOrigin)
      }
      async subscribe(II, JI) {
        for (var iI = arguments.length, pI = new Array(iI > 2 ? iI - 2 : 0), rI = 2; rI < iI; rI++) pI[rI - 2] = arguments[rI];
        const [mI] = pI, EI = this.eventBus.listenerCount(II), gI = this.eventBus.on(II, JI);
        return Object.values(Xr).includes(II) && II !== Xr.READY && 0 === EI && await this.sendCommand({
          cmd: Ap.SUBSCRIBE,
          args: mI,
          evt: II
        }), gI
      }
      async unsubscribe(II, JI) {
        for (var iI = arguments.length, pI = new Array(iI > 2 ? iI - 2 : 0), rI = 2; rI < iI; rI++) pI[rI - 2] = arguments[rI];
        const [mI] = pI;
        return II !== Xr.READY && 1 === this.eventBus.listenerCount(II) && await this.sendCommand({
          cmd: Ap.UNSUBSCRIBE,
          evt: II,
          args: mI
        }), this.eventBus.off(II, JI)
      }
      async ready() {
        this.isReady || await new Promise((II => {
          this.eventBus.once(Xr.READY, II)
        }))
      }
      parseMajorMobileVersion() {
        if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
          return parseInt(this.mobileAppVersion.split(".")[0])
        } catch (II) {
          return -1
        }
        return -1
      }
      handshake() {
        var II;
        const JI = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          iI = this.parseMajorMobileVersion();
        (this.platform === Ip.DESKTOP || iI >= 250) && (JI.sdk_version = this.sdkVersion), null === (II = this.source) || void 0 === II || II.postMessage([jm.HANDSHAKE, JI], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(Xr.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const II = (II, JI) => {
          this.commands.captureLog({
            level: II,
            message: JI
          })
        };
        Nm.forEach((JI => {
          ! function(II, JI, iI) {
            const pI = II[JI],
              rI = II;
            pI && (II[JI] = function() {
              const II = [].slice.call(arguments),
                mI = "" + II.join(" ");
              iI(JI, mI), pI.apply(rI, II)
            })
          }(console, JI, II)
        }))
      }
      handleClose(II) {
        Rr.parse(II)
      }
      handleHandshake() {}
      handleFrame(II) {
        var JI, iI;
        let pI;
        try {
          pI = Ur(II)
        } catch (rI) {
          return console.error("Failed to parse", II), void console.error(rI)
        }
        if ("DISPATCH" === pI.cmd) this.eventBus.emit(pI.evt, pI.data);
        else {
          if (pI.evt === Lr) {
            if (null != pI.nonce) return null === (JI = this.pendingCommands.get(pI.nonce)) || void 0 === JI || JI.reject(pI.data), void this.pendingCommands.delete(pI.nonce);
            this.eventBus.emit("error", new Fm(pI.data.code, pI.data.message))
          }
          if (null == pI.nonce) return void console.error("Missing nonce", II);
          null === (iI = this.pendingCommands.get(pI.nonce)) || void 0 === iI || iI.resolve(pI), this.pendingCommands.delete(pI.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var sm, tm = 1e9,
      Sm = !0,
      Tm = "[DecimalError] ",
      dm = Tm + "Invalid argument: ",
      am = Tm + "Exponent out of range: ",
      Om = Math.floor,
      Ym = Math.pow,
      Rm = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      Qm = 1e7,
      Um = 9007199254740991,
      lm = Om(1286742750677284.5),
      zm = {};

    function Bm(II, JI) {
      var iI, pI, rI, mI, EI, gI, wI, MI, uI = II.constructor,
        xI = uI.precision;
      if (!II.s || !JI.s) return JI.s || (JI = new uI(II)), Sm ? ME(JI, xI) : JI;
      if (wI = II.d, MI = JI.d, EI = II.e, rI = JI.e, wI = wI.slice(), mI = EI - rI) {
        for (mI < 0 ? (pI = wI, mI = -mI, gI = MI.length) : (pI = MI, rI = EI, gI = wI.length), mI > (gI = (EI = Math.ceil(xI / 7)) > gI ? EI + 1 : gI + 1) && (mI = gI, pI.length = 1), pI.reverse(); mI--;) pI.push(0);
        pI.reverse()
      }
      for ((gI = wI.length) - (mI = MI.length) < 0 && (mI = gI, pI = MI, MI = wI, wI = pI), iI = 0; mI;) iI = (wI[--mI] = wI[mI] + MI[mI] + iI) / Qm | 0, wI[mI] %= Qm;
      for (iI && (wI.unshift(iI), ++rI), gI = wI.length; 0 == wI[--gI];) wI.pop();
      return JI.d = wI, JI.e = rI, Sm ? ME(JI, xI) : JI
    }

    function IE(II, JI, iI) {
      if (II !== ~~II || II < JI || II > iI) throw Error(dm + II)
    }

    function JE(II) {
      var JI, iI, pI, rI = II.length - 1,
        mI = "",
        EI = II[0];
      if (rI > 0) {
        for (mI += EI, JI = 1; JI < rI; JI++)(iI = 7 - (pI = II[JI] + "").length) && (mI += EE(iI)), mI += pI;
        (iI = 7 - (pI = (EI = II[JI]) + "").length) && (mI += EE(iI))
      } else if (0 === EI) return "0";
      for (; EI % 10 === 0;) EI /= 10;
      return mI + EI
    }
    zm.absoluteValue = zm.abs = function() {
      var II = new this.constructor(this);
      return II.s && (II.s = 1), II
    }, zm.comparedTo = zm.cmp = function(II) {
      var JI, iI, pI, rI, mI = this;
      if (II = new mI.constructor(II), mI.s !== II.s) return mI.s || -II.s;
      if (mI.e !== II.e) return mI.e > II.e ^ mI.s < 0 ? 1 : -1;
      for (JI = 0, iI = (pI = mI.d.length) < (rI = II.d.length) ? pI : rI; JI < iI; ++JI)
        if (mI.d[JI] !== II.d[JI]) return mI.d[JI] > II.d[JI] ^ mI.s < 0 ? 1 : -1;
      return pI === rI ? 0 : pI > rI ^ mI.s < 0 ? 1 : -1
    }, zm.decimalPlaces = zm.dp = function() {
      var II = this,
        JI = II.d.length - 1,
        iI = 7 * (JI - II.e);
      if (JI = II.d[JI])
        for (; JI % 10 == 0; JI /= 10) iI--;
      return iI < 0 ? 0 : iI
    }, zm.dividedBy = zm.div = function(II) {
      return iE(this, new this.constructor(II))
    }, zm.dividedToIntegerBy = zm.idiv = function(II) {
      var JI = this.constructor;
      return ME(iE(this, new JI(II), 0, 1), JI.precision)
    }, zm.equals = zm.eq = function(II) {
      return !this.cmp(II)
    }, zm.exponent = function() {
      return rE(this)
    }, zm.greaterThan = zm.gt = function(II) {
      return this.cmp(II) > 0
    }, zm.greaterThanOrEqualTo = zm.gte = function(II) {
      return this.cmp(II) >= 0
    }, zm.isInteger = zm.isint = function() {
      return this.e > this.d.length - 2
    }, zm.isNegative = zm.isneg = function() {
      return this.s < 0
    }, zm.isPositive = zm.ispos = function() {
      return this.s > 0
    }, zm.isZero = function() {
      return 0 === this.s
    }, zm.lessThan = zm.lt = function(II) {
      return this.cmp(II) < 0
    }, zm.lessThanOrEqualTo = zm.lte = function(II) {
      return this.cmp(II) < 1
    }, zm.logarithm = zm.log = function(II) {
      var JI, iI = this,
        pI = iI.constructor,
        rI = pI.precision,
        mI = rI + 5;
      if (void 0 === II) II = new pI(10);
      else if ((II = new pI(II)).s < 1 || II.eq(sm)) throw Error(Tm + "NaN");
      if (iI.s < 1) throw Error(Tm + (iI.s ? "NaN" : "-Infinity"));
      return iI.eq(sm) ? new pI(0) : (Sm = !1, JI = iE(gE(iI, mI), gE(II, mI), mI), Sm = !0, ME(JI, rI))
    }, zm.minus = zm.sub = function(II) {
      var JI = this;
      return II = new JI.constructor(II), JI.s == II.s ? uE(JI, II) : Bm(JI, (II.s = -II.s, II))
    }, zm.modulo = zm.mod = function(II) {
      var JI, iI = this,
        pI = iI.constructor,
        rI = pI.precision;
      if (!(II = new pI(II)).s) throw Error(Tm + "NaN");
      return iI.s ? (Sm = !1, JI = iE(iI, II, 0, 1).times(II), Sm = !0, iI.minus(JI)) : ME(new pI(iI), rI)
    }, zm.naturalExponential = zm.exp = function() {
      return pE(this)
    }, zm.naturalLogarithm = zm.ln = function() {
      return gE(this)
    }, zm.negated = zm.neg = function() {
      var II = new this.constructor(this);
      return II.s = -II.s || 0, II
    }, zm.plus = zm.add = function(II) {
      var JI = this;
      return II = new JI.constructor(II), JI.s == II.s ? Bm(JI, II) : uE(JI, (II.s = -II.s, II))
    }, zm.precision = zm.sd = function(II) {
      var JI, iI, pI, rI = this;
      if (void 0 !== II && II !== !!II && 1 !== II && 0 !== II) throw Error(dm + II);
      if (JI = rE(rI) + 1, iI = 7 * (pI = rI.d.length - 1) + 1, pI = rI.d[pI]) {
        for (; pI % 10 == 0; pI /= 10) iI--;
        for (pI = rI.d[0]; pI >= 10; pI /= 10) iI++
      }
      return II && JI > iI ? JI : iI
    }, zm.squareRoot = zm.sqrt = function() {
      var II, JI, iI, pI, rI, mI, EI, gI = this,
        wI = gI.constructor;
      if (gI.s < 1) {
        if (!gI.s) return new wI(0);
        throw Error(Tm + "NaN")
      }
      for (II = rE(gI), Sm = !1, 0 == (rI = Math.sqrt(+gI)) || rI == 1 / 0 ? (((JI = JE(gI.d)).length + II) % 2 == 0 && (JI += "0"), rI = Math.sqrt(JI), II = Om((II + 1) / 2) - (II < 0 || II % 2), pI = new wI(JI = rI == 1 / 0 ? "5e" + II : (JI = rI.toExponential()).slice(0, JI.indexOf("e") + 1) + II)) : pI = new wI(rI.toString()), rI = EI = (iI = wI.precision) + 3;;)
        if (pI = (mI = pI).plus(iE(gI, mI, EI + 2)).times(.5), JE(mI.d).slice(0, EI) === (JI = JE(pI.d)).slice(0, EI)) {
          if (JI = JI.slice(EI - 3, EI + 1), rI == EI && "4999" == JI) {
            if (ME(mI, iI + 1, 0), mI.times(mI).eq(gI)) {
              pI = mI;
              break
            }
          } else if ("9999" != JI) break;
          EI += 4
        } return Sm = !0, ME(pI, iI)
    }, zm.times = zm.mul = function(II) {
      var JI, iI, pI, rI, mI, EI, gI, wI, MI, uI = this,
        xI = uI.constructor,
        kI = uI.d,
        eI = (II = new xI(II)).d;
      if (!uI.s || !II.s) return new xI(0);
      for (II.s *= uI.s, iI = uI.e + II.e, (wI = kI.length) < (MI = eI.length) && (mI = kI, kI = eI, eI = mI, EI = wI, wI = MI, MI = EI), mI = [], pI = EI = wI + MI; pI--;) mI.push(0);
      for (pI = MI; --pI >= 0;) {
        for (JI = 0, rI = wI + pI; rI > pI;) gI = mI[rI] + eI[pI] * kI[rI - pI - 1] + JI, mI[rI--] = gI % Qm | 0, JI = gI / Qm | 0;
        mI[rI] = (mI[rI] + JI) % Qm | 0
      }
      for (; !mI[--EI];) mI.pop();
      return JI ? ++iI : mI.shift(), II.d = mI, II.e = iI, Sm ? ME(II, xI.precision) : II
    }, zm.toDecimalPlaces = zm.todp = function(II, JI) {
      var iI = this,
        pI = iI.constructor;
      return iI = new pI(iI), void 0 === II ? iI : (IE(II, 0, tm), void 0 === JI ? JI = pI.rounding : IE(JI, 0, 8), ME(iI, II + rE(iI) + 1, JI))
    }, zm.toExponential = function(II, JI) {
      var iI, pI = this,
        rI = pI.constructor;
      return void 0 === II ? iI = xE(pI, !0) : (IE(II, 0, tm), void 0 === JI ? JI = rI.rounding : IE(JI, 0, 8), iI = xE(pI = ME(new rI(pI), II + 1, JI), !0, II + 1)), iI
    }, zm.toFixed = function(II, JI) {
      var iI, pI, rI = this,
        mI = rI.constructor;
      return void 0 === II ? xE(rI) : (IE(II, 0, tm), void 0 === JI ? JI = mI.rounding : IE(JI, 0, 8), iI = xE((pI = ME(new mI(rI), II + rE(rI) + 1, JI)).abs(), !1, II + rE(pI) + 1), rI.isneg() && !rI.isZero() ? "-" + iI : iI)
    }, zm.toInteger = zm.toint = function() {
      var II = this,
        JI = II.constructor;
      return ME(new JI(II), rE(II) + 1, JI.rounding)
    }, zm.toNumber = function() {
      return +this
    }, zm.toPower = zm.pow = function(II) {
      var JI, iI, pI, rI, mI, EI, gI = this,
        wI = gI.constructor,
        MI = +(II = new wI(II));
      if (!II.s) return new wI(sm);
      if (!(gI = new wI(gI)).s) {
        if (II.s < 1) throw Error(Tm + "Infinity");
        return gI
      }
      if (gI.eq(sm)) return gI;
      if (pI = wI.precision, II.eq(sm)) return ME(gI, pI);
      if (EI = (JI = II.e) >= (iI = II.d.length - 1), mI = gI.s, EI) {
        if ((iI = MI < 0 ? -MI : MI) <= Um) {
          for (rI = new wI(sm), JI = Math.ceil(pI / 7 + 4), Sm = !1; iI % 2 && kE((rI = rI.times(gI)).d, JI), 0 !== (iI = Om(iI / 2));) kE((gI = gI.times(gI)).d, JI);
          return Sm = !0, II.s < 0 ? new wI(sm).div(rI) : ME(rI, pI)
        }
      } else if (mI < 0) throw Error(Tm + "NaN");
      return mI = mI < 0 && 1 & II.d[Math.max(JI, iI)] ? -1 : 1, gI.s = 1, Sm = !1, rI = II.times(gE(gI, pI + 12)), Sm = !0, (rI = pE(rI)).s = mI, rI
    }, zm.toPrecision = function(II, JI) {
      var iI, pI, rI = this,
        mI = rI.constructor;
      return void 0 === II ? pI = xE(rI, (iI = rE(rI)) <= mI.toExpNeg || iI >= mI.toExpPos) : (IE(II, 1, tm), void 0 === JI ? JI = mI.rounding : IE(JI, 0, 8), pI = xE(rI = ME(new mI(rI), II, JI), II <= (iI = rE(rI)) || iI <= mI.toExpNeg, II)), pI
    }, zm.toSignificantDigits = zm.tosd = function(II, JI) {
      var iI = this.constructor;
      return void 0 === II ? (II = iI.precision, JI = iI.rounding) : (IE(II, 1, tm), void 0 === JI ? JI = iI.rounding : IE(JI, 0, 8)), ME(new iI(this), II, JI)
    }, zm.toString = zm.valueOf = zm.val = zm.toJSON = zm[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var II = this,
        JI = rE(II),
        iI = II.constructor;
      return xE(II, JI <= iI.toExpNeg || JI >= iI.toExpPos)
    };
    var iE = function() {
      function II(II, JI) {
        var iI, pI = 0,
          rI = II.length;
        for (II = II.slice(); rI--;) iI = II[rI] * JI + pI, II[rI] = iI % Qm | 0, pI = iI / Qm | 0;
        return pI && II.unshift(pI), II
      }

      function JI(II, JI, iI, pI) {
        var rI, mI;
        if (iI != pI) mI = iI > pI ? 1 : -1;
        else
          for (rI = mI = 0; rI < iI; rI++)
            if (II[rI] != JI[rI]) {
              mI = II[rI] > JI[rI] ? 1 : -1;
              break
            } return mI
      }

      function iI(II, JI, iI) {
        for (var pI = 0; iI--;) II[iI] -= pI, pI = II[iI] < JI[iI] ? 1 : 0, II[iI] = pI * Qm + II[iI] - JI[iI];
        for (; !II[0] && II.length > 1;) II.shift()
      }
      return function(pI, rI, mI, EI) {
        var gI, wI, MI, uI, xI, kI, eI, PI, DI, LI, XI, HI, qI, hI, ZI, KI, yI, cI, nI = pI.constructor,
          CI = pI.s == rI.s ? 1 : -1,
          FI = pI.d,
          NI = rI.d;
        if (!pI.s) return new nI(pI);
        if (!rI.s) throw Error(Tm + "Division by zero");
        for (wI = pI.e - rI.e, yI = NI.length, ZI = FI.length, PI = (eI = new nI(CI)).d = [], MI = 0; NI[MI] == (FI[MI] || 0);) ++MI;
        if (NI[MI] > (FI[MI] || 0) && --wI, (HI = null == mI ? mI = nI.precision : EI ? mI + (rE(pI) - rE(rI)) + 1 : mI) < 0) return new nI(0);
        if (HI = HI / 7 + 2 | 0, MI = 0, 1 == yI)
          for (uI = 0, NI = NI[0], HI++;
            (MI < ZI || uI) && HI--; MI++) qI = uI * Qm + (FI[MI] || 0), PI[MI] = qI / NI | 0, uI = qI % NI | 0;
        else {
          for ((uI = Qm / (NI[0] + 1) | 0) > 1 && (NI = II(NI, uI), FI = II(FI, uI), yI = NI.length, ZI = FI.length), hI = yI, LI = (DI = FI.slice(0, yI)).length; LI < yI;) DI[LI++] = 0;
          (cI = NI.slice()).unshift(0), KI = NI[0], NI[1] >= Qm / 2 && ++KI;
          do {
            uI = 0, (gI = JI(NI, DI, yI, LI)) < 0 ? (XI = DI[0], yI != LI && (XI = XI * Qm + (DI[1] || 0)), (uI = XI / KI | 0) > 1 ? (uI >= Qm && (uI = Qm - 1), 1 == (gI = JI(xI = II(NI, uI), DI, kI = xI.length, LI = DI.length)) && (uI--, iI(xI, yI < kI ? cI : NI, kI))) : (0 == uI && (gI = uI = 1), xI = NI.slice()), (kI = xI.length) < LI && xI.unshift(0), iI(DI, xI, LI), -1 == gI && (gI = JI(NI, DI, yI, LI = DI.length)) < 1 && (uI++, iI(DI, yI < LI ? cI : NI, LI)), LI = DI.length) : 0 === gI && (uI++, DI = [0]), PI[MI++] = uI, gI && DI[0] ? DI[LI++] = FI[hI] || 0 : (DI = [FI[hI]], LI = 1)
          } while ((hI++ < ZI || void 0 !== DI[0]) && HI--)
        }
        return PI[0] || PI.shift(), eI.e = wI, ME(eI, EI ? mI + rE(eI) + 1 : mI)
      }
    }();

    function pE(II, JI) {
      var iI, pI, rI, mI, EI, gI = 0,
        wI = 0,
        MI = II.constructor,
        uI = MI.precision;
      if (rE(II) > 16) throw Error(am + rE(II));
      if (!II.s) return new MI(sm);
      for (null == JI ? (Sm = !1, EI = uI) : EI = JI, mI = new MI(.03125); II.abs().gte(.1);) II = II.times(mI), wI += 5;
      for (EI += Math.log(Ym(2, wI)) / Math.LN10 * 2 + 5 | 0, iI = pI = rI = new MI(sm), MI.precision = EI;;) {
        if (pI = ME(pI.times(II), EI), iI = iI.times(++gI), JE((mI = rI.plus(iE(pI, iI, EI))).d).slice(0, EI) === JE(rI.d).slice(0, EI)) {
          for (; wI--;) rI = ME(rI.times(rI), EI);
          return MI.precision = uI, null == JI ? (Sm = !0, ME(rI, uI)) : rI
        }
        rI = mI
      }
    }

    function rE(II) {
      for (var JI = 7 * II.e, iI = II.d[0]; iI >= 10; iI /= 10) JI++;
      return JI
    }

    function mE(II, JI, iI) {
      if (JI > II.LN10.sd()) throw Sm = !0, iI && (II.precision = iI), Error(Tm + "LN10 precision limit exceeded");
      return ME(new II(II.LN10), JI)
    }

    function EE(II) {
      for (var JI = ""; II--;) JI += "0";
      return JI
    }

    function gE(II, JI) {
      var iI, pI, rI, mI, EI, gI, wI, MI, uI, xI = 1,
        kI = II,
        eI = kI.d,
        PI = kI.constructor,
        DI = PI.precision;
      if (kI.s < 1) throw Error(Tm + (kI.s ? "NaN" : "-Infinity"));
      if (kI.eq(sm)) return new PI(0);
      if (null == JI ? (Sm = !1, MI = DI) : MI = JI, kI.eq(10)) return null == JI && (Sm = !0), mE(PI, MI);
      if (MI += 10, PI.precision = MI, pI = (iI = JE(eI)).charAt(0), mI = rE(kI), !(Math.abs(mI) < 15e14)) return wI = mE(PI, MI + 2, DI).times(mI + ""), kI = gE(new PI(pI + "." + iI.slice(1)), MI - 10).plus(wI), PI.precision = DI, null == JI ? (Sm = !0, ME(kI, DI)) : kI;
      for (; pI < 7 && 1 != pI || 1 == pI && iI.charAt(1) > 3;) pI = (iI = JE((kI = kI.times(II)).d)).charAt(0), xI++;
      for (mI = rE(kI), pI > 1 ? (kI = new PI("0." + iI), mI++) : kI = new PI(pI + "." + iI.slice(1)), gI = EI = kI = iE(kI.minus(sm), kI.plus(sm), MI), uI = ME(kI.times(kI), MI), rI = 3;;) {
        if (EI = ME(EI.times(uI), MI), JE((wI = gI.plus(iE(EI, new PI(rI), MI))).d).slice(0, MI) === JE(gI.d).slice(0, MI)) return gI = gI.times(2), 0 !== mI && (gI = gI.plus(mE(PI, MI + 2, DI).times(mI + ""))), gI = iE(gI, new PI(xI), MI), PI.precision = DI, null == JI ? (Sm = !0, ME(gI, DI)) : gI;
        gI = wI, rI += 2
      }
    }

    function wE(II, JI) {
      var iI, pI, rI;
      for ((iI = JI.indexOf(".")) > -1 && (JI = JI.replace(".", "")), (pI = JI.search(/e/i)) > 0 ? (iI < 0 && (iI = pI), iI += +JI.slice(pI + 1), JI = JI.substring(0, pI)) : iI < 0 && (iI = JI.length), pI = 0; 48 === JI.charCodeAt(pI);) ++pI;
      for (rI = JI.length; 48 === JI.charCodeAt(rI - 1);) --rI;
      if (JI = JI.slice(pI, rI)) {
        if (rI -= pI, iI = iI - pI - 1, II.e = Om(iI / 7), II.d = [], pI = (iI + 1) % 7, iI < 0 && (pI += 7), pI < rI) {
          for (pI && II.d.push(+JI.slice(0, pI)), rI -= 7; pI < rI;) II.d.push(+JI.slice(pI, pI += 7));
          pI = 7 - (JI = JI.slice(pI)).length
        } else pI -= rI;
        for (; pI--;) JI += "0";
        if (II.d.push(+JI), Sm && (II.e > lm || II.e < -lm)) throw Error(am + iI)
      } else II.s = 0, II.e = 0, II.d = [0];
      return II
    }

    function ME(II, JI, iI) {
      var pI, rI, mI, EI, gI, wI, MI, uI, xI = II.d;
      for (EI = 1, mI = xI[0]; mI >= 10; mI /= 10) EI++;
      if ((pI = JI - EI) < 0) pI += 7, rI = JI, MI = xI[uI = 0];
      else {
        if ((uI = Math.ceil((pI + 1) / 7)) >= (mI = xI.length)) return II;
        for (MI = mI = xI[uI], EI = 1; mI >= 10; mI /= 10) EI++;
        rI = (pI %= 7) - 7 + EI
      }
      if (void 0 !== iI && (gI = MI / (mI = Ym(10, EI - rI - 1)) % 10 | 0, wI = JI < 0 || void 0 !== xI[uI + 1] || MI % mI, wI = iI < 4 ? (gI || wI) && (0 == iI || iI == (II.s < 0 ? 3 : 2)) : gI > 5 || 5 == gI && (4 == iI || wI || 6 == iI && (pI > 0 ? rI > 0 ? MI / Ym(10, EI - rI) : 0 : xI[uI - 1]) % 10 & 1 || iI == (II.s < 0 ? 8 : 7))), JI < 1 || !xI[0]) return wI ? (mI = rE(II), xI.length = 1, JI = JI - mI - 1, xI[0] = Ym(10, (7 - JI % 7) % 7), II.e = Om(-JI / 7) || 0) : (xI.length = 1, xI[0] = II.e = II.s = 0), II;
      if (0 == pI ? (xI.length = uI, mI = 1, uI--) : (xI.length = uI + 1, mI = Ym(10, 7 - pI), xI[uI] = rI > 0 ? (MI / Ym(10, EI - rI) % Ym(10, rI) | 0) * mI : 0), wI)
        for (;;) {
          if (0 == uI) {
            (xI[0] += mI) == Qm && (xI[0] = 1, ++II.e);
            break
          }
          if (xI[uI] += mI, xI[uI] != Qm) break;
          xI[uI--] = 0, mI = 1
        }
      for (pI = xI.length; 0 === xI[--pI];) xI.pop();
      if (Sm && (II.e > lm || II.e < -lm)) throw Error(am + rE(II));
      return II
    }

    function uE(II, JI) {
      var iI, pI, rI, mI, EI, gI, wI, MI, uI, xI, kI = II.constructor,
        eI = kI.precision;
      if (!II.s || !JI.s) return JI.s ? JI.s = -JI.s : JI = new kI(II), Sm ? ME(JI, eI) : JI;
      if (wI = II.d, xI = JI.d, pI = JI.e, MI = II.e, wI = wI.slice(), EI = MI - pI) {
        for ((uI = EI < 0) ? (iI = wI, EI = -EI, gI = xI.length) : (iI = xI, pI = MI, gI = wI.length), EI > (rI = Math.max(Math.ceil(eI / 7), gI) + 2) && (EI = rI, iI.length = 1), iI.reverse(), rI = EI; rI--;) iI.push(0);
        iI.reverse()
      } else {
        for ((uI = (rI = wI.length) < (gI = xI.length)) && (gI = rI), rI = 0; rI < gI; rI++)
          if (wI[rI] != xI[rI]) {
            uI = wI[rI] < xI[rI];
            break
          } EI = 0
      }
      for (uI && (iI = wI, wI = xI, xI = iI, JI.s = -JI.s), gI = wI.length, rI = xI.length - gI; rI > 0; --rI) wI[gI++] = 0;
      for (rI = xI.length; rI > EI;) {
        if (wI[--rI] < xI[rI]) {
          for (mI = rI; mI && 0 === wI[--mI];) wI[mI] = Qm - 1;
          --wI[mI], wI[rI] += Qm
        }
        wI[rI] -= xI[rI]
      }
      for (; 0 === wI[--gI];) wI.pop();
      for (; 0 === wI[0]; wI.shift()) --pI;
      return wI[0] ? (JI.d = wI, JI.e = pI, Sm ? ME(JI, eI) : JI) : new kI(0)
    }

    function xE(II, JI, iI) {
      var pI, rI = rE(II),
        mI = JE(II.d),
        EI = mI.length;
      return JI ? (iI && (pI = iI - EI) > 0 ? mI = mI.charAt(0) + "." + mI.slice(1) + EE(pI) : EI > 1 && (mI = mI.charAt(0) + "." + mI.slice(1)), mI = mI + (rI < 0 ? "e" : "e+") + rI) : rI < 0 ? (mI = "0." + EE(-rI - 1) + mI, iI && (pI = iI - EI) > 0 && (mI += EE(pI))) : rI >= EI ? (mI += EE(rI + 1 - EI), iI && (pI = iI - rI - 1) > 0 && (mI = mI + "." + EE(pI))) : ((pI = rI + 1) < EI && (mI = mI.slice(0, pI) + "." + mI.slice(pI)), iI && (pI = iI - EI) > 0 && (rI + 1 === EI && (mI += "."), mI += EE(pI))), II.s < 0 ? "-" + mI : mI
    }

    function kE(II, JI) {
      if (II.length > JI) return II.length = JI, !0
    }

    function eE(II) {
      if (!II || "object" !== typeof II) throw Error(Tm + "Object expected");
      var JI, iI, pI, rI = ["precision", 1, tm, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (JI = 0; JI < rI.length; JI += 3)
        if (void 0 !== (pI = II[iI = rI[JI]])) {
          if (!(Om(pI) === pI && pI >= rI[JI + 1] && pI <= rI[JI + 2])) throw Error(dm + iI + ": " + pI);
          this[iI] = pI
        } if (void 0 !== (pI = II[iI = "LN10"])) {
        if (pI != Math.LN10) throw Error(dm + iI + ": " + pI);
        this[iI] = new this(pI)
      }
      return this
    }
    var PE = function II(JI) {
      var iI, pI, rI;

      function mI(II) {
        var JI = this;
        if (!(JI instanceof mI)) return new mI(II);
        if (JI.constructor = mI, II instanceof mI) return JI.s = II.s, JI.e = II.e, void(JI.d = (II = II.d) ? II.slice() : II);
        if ("number" === typeof II) {
          if (0 * II !== 0) throw Error(dm + II);
          if (II > 0) JI.s = 1;
          else {
            if (!(II < 0)) return JI.s = 0, JI.e = 0, void(JI.d = [0]);
            II = -II, JI.s = -1
          }
          return II === ~~II && II < 1e7 ? (JI.e = 0, void(JI.d = [II])) : wE(JI, II.toString())
        }
        if ("string" !== typeof II) throw Error(dm + II);
        if (45 === II.charCodeAt(0) ? (II = II.slice(1), JI.s = -1) : JI.s = 1, !Rm.test(II)) throw Error(dm + II);
        wE(JI, II)
      }
      if (mI.prototype = zm, mI.ROUND_UP = 0, mI.ROUND_DOWN = 1, mI.ROUND_CEIL = 2, mI.ROUND_FLOOR = 3, mI.ROUND_HALF_UP = 4, mI.ROUND_HALF_DOWN = 5, mI.ROUND_HALF_EVEN = 6, mI.ROUND_HALF_CEIL = 7, mI.ROUND_HALF_FLOOR = 8, mI.clone = II, mI.config = mI.set = eE, void 0 === JI && (JI = {}), JI)
        for (rI = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], iI = 0; iI < rI.length;) JI.hasOwnProperty(pI = rI[iI++]) || (JI[pI] = this[pI]);
      return mI.config(JI), mI
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    sm = new PE(1);
    var DE, LE = PE;
    ! function(II) {
      II.AED = "aed", II.AFN = "afn", II.ALL = "all", II.AMD = "amd", II.ANG = "ang", II.AOA = "aoa", II.ARS = "ars", II.AUD = "aud", II.AWG = "awg", II.AZN = "azn", II.BAM = "bam", II.BBD = "bbd", II.BDT = "bdt", II.BGN = "bgn", II.BHD = "bhd", II.BIF = "bif", II.BMD = "bmd", II.BND = "bnd", II.BOB = "bob", II.BOV = "bov", II.BRL = "brl", II.BSD = "bsd", II.BTN = "btn", II.BWP = "bwp", II.BYN = "byn", II.BYR = "byr", II.BZD = "bzd", II.CAD = "cad", II.CDF = "cdf", II.CHE = "che", II.CHF = "chf", II.CHW = "chw", II.CLF = "clf", II.CLP = "clp", II.CNY = "cny", II.COP = "cop", II.COU = "cou", II.CRC = "crc", II.CUC = "cuc", II.CUP = "cup", II.CVE = "cve", II.CZK = "czk", II.DJF = "djf", II.DKK = "dkk", II.DOP = "dop", II.DZD = "dzd", II.EGP = "egp", II.ERN = "ern", II.ETB = "etb", II.EUR = "eur", II.FJD = "fjd", II.FKP = "fkp", II.GBP = "gbp", II.GEL = "gel", II.GHS = "ghs", II.GIP = "gip", II.GMD = "gmd", II.GNF = "gnf", II.GTQ = "gtq", II.GYD = "gyd", II.HKD = "hkd", II.HNL = "hnl", II.HRK = "hrk", II.HTG = "htg", II.HUF = "huf", II.IDR = "idr", II.ILS = "ils", II.INR = "inr", II.IQD = "iqd", II.IRR = "irr", II.ISK = "isk", II.JMD = "jmd", II.JOD = "jod", II.JPY = "jpy", II.KES = "kes", II.KGS = "kgs", II.KHR = "khr", II.KMF = "kmf", II.KPW = "kpw", II.KRW = "krw", II.KWD = "kwd", II.KYD = "kyd", II.KZT = "kzt", II.LAK = "lak", II.LBP = "lbp", II.LKR = "lkr", II.LRD = "lrd", II.LSL = "lsl", II.LTL = "ltl", II.LVL = "lvl", II.LYD = "lyd", II.MAD = "mad", II.MDL = "mdl", II.MGA = "mga", II.MKD = "mkd", II.MMK = "mmk", II.MNT = "mnt", II.MOP = "mop", II.MRO = "mro", II.MUR = "mur", II.MVR = "mvr", II.MWK = "mwk", II.MXN = "mxn", II.MXV = "mxv", II.MYR = "myr", II.MZN = "mzn", II.NAD = "nad", II.NGN = "ngn", II.NIO = "nio", II.NOK = "nok", II.NPR = "npr", II.NZD = "nzd", II.OMR = "omr", II.PAB = "pab", II.PEN = "pen", II.PGK = "pgk", II.PHP = "php", II.PKR = "pkr", II.PLN = "pln", II.PYG = "pyg", II.QAR = "qar", II.RON = "ron", II.RSD = "rsd", II.RUB = "rub", II.RWF = "rwf", II.SAR = "sar", II.SBD = "sbd", II.SCR = "scr", II.SDG = "sdg", II.SEK = "sek", II.SGD = "sgd", II.SHP = "shp", II.SLL = "sll", II.SOS = "sos", II.SRD = "srd", II.SSP = "ssp", II.STD = "std", II.SVC = "svc", II.SYP = "syp", II.SZL = "szl", II.THB = "thb", II.TJS = "tjs", II.TMT = "tmt", II.TND = "tnd", II.TOP = "top", II.TRY = "try", II.TTD = "ttd", II.TWD = "twd", II.TZS = "tzs", II.UAH = "uah", II.UGX = "ugx", II.USD = "usd", II.USN = "usn", II.USS = "uss", II.UYI = "uyi", II.UYU = "uyu", II.UZS = "uzs", II.VEF = "vef", II.VND = "vnd", II.VUV = "vuv", II.WST = "wst", II.XAF = "xaf", II.XAG = "xag", II.XAU = "xau", II.XBA = "xba", II.XBB = "xbb", II.XBC = "xbc", II.XBD = "xbd", II.XCD = "xcd", II.XDR = "xdr", II.XFU = "xfu", II.XOF = "xof", II.XPD = "xpd", II.XPF = "xpf", II.XPT = "xpt", II.XSU = "xsu", II.XTS = "xts", II.XUA = "xua", II.YER = "yer", II.ZAR = "zar", II.ZMW = "zmw", II.ZWL = "zwl"
    }(DE || (DE = {}));
    const XE = {
      [DE.AED]: 2,
      [DE.AFN]: 2,
      [DE.ALL]: 2,
      [DE.AMD]: 2,
      [DE.ANG]: 2,
      [DE.AOA]: 2,
      [DE.ARS]: 2,
      [DE.AUD]: 2,
      [DE.AWG]: 2,
      [DE.AZN]: 2,
      [DE.BAM]: 2,
      [DE.BBD]: 2,
      [DE.BDT]: 2,
      [DE.BGN]: 2,
      [DE.BHD]: 3,
      [DE.BIF]: 0,
      [DE.BMD]: 2,
      [DE.BND]: 2,
      [DE.BOB]: 2,
      [DE.BOV]: 2,
      [DE.BRL]: 2,
      [DE.BSD]: 2,
      [DE.BTN]: 2,
      [DE.BWP]: 2,
      [DE.BYR]: 0,
      [DE.BYN]: 2,
      [DE.BZD]: 2,
      [DE.CAD]: 2,
      [DE.CDF]: 2,
      [DE.CHE]: 2,
      [DE.CHF]: 2,
      [DE.CHW]: 2,
      [DE.CLF]: 0,
      [DE.CLP]: 0,
      [DE.CNY]: 2,
      [DE.COP]: 2,
      [DE.COU]: 2,
      [DE.CRC]: 2,
      [DE.CUC]: 2,
      [DE.CUP]: 2,
      [DE.CVE]: 2,
      [DE.CZK]: 2,
      [DE.DJF]: 0,
      [DE.DKK]: 2,
      [DE.DOP]: 2,
      [DE.DZD]: 2,
      [DE.EGP]: 2,
      [DE.ERN]: 2,
      [DE.ETB]: 2,
      [DE.EUR]: 2,
      [DE.FJD]: 2,
      [DE.FKP]: 2,
      [DE.GBP]: 2,
      [DE.GEL]: 2,
      [DE.GHS]: 2,
      [DE.GIP]: 2,
      [DE.GMD]: 2,
      [DE.GNF]: 0,
      [DE.GTQ]: 2,
      [DE.GYD]: 2,
      [DE.HKD]: 2,
      [DE.HNL]: 2,
      [DE.HRK]: 2,
      [DE.HTG]: 2,
      [DE.HUF]: 2,
      [DE.IDR]: 2,
      [DE.ILS]: 2,
      [DE.INR]: 2,
      [DE.IQD]: 3,
      [DE.IRR]: 2,
      [DE.ISK]: 0,
      [DE.JMD]: 2,
      [DE.JOD]: 3,
      [DE.JPY]: 0,
      [DE.KES]: 2,
      [DE.KGS]: 2,
      [DE.KHR]: 2,
      [DE.KMF]: 0,
      [DE.KPW]: 2,
      [DE.KRW]: 0,
      [DE.KWD]: 3,
      [DE.KYD]: 2,
      [DE.KZT]: 2,
      [DE.LAK]: 2,
      [DE.LBP]: 2,
      [DE.LKR]: 2,
      [DE.LRD]: 2,
      [DE.LSL]: 2,
      [DE.LTL]: 2,
      [DE.LVL]: 2,
      [DE.LYD]: 3,
      [DE.MAD]: 2,
      [DE.MDL]: 2,
      [DE.MGA]: 2,
      [DE.MKD]: 2,
      [DE.MMK]: 2,
      [DE.MNT]: 2,
      [DE.MOP]: 2,
      [DE.MRO]: 2,
      [DE.MUR]: 2,
      [DE.MVR]: 2,
      [DE.MWK]: 2,
      [DE.MXN]: 2,
      [DE.MXV]: 2,
      [DE.MYR]: 2,
      [DE.MZN]: 2,
      [DE.NAD]: 2,
      [DE.NGN]: 2,
      [DE.NIO]: 2,
      [DE.NOK]: 2,
      [DE.NPR]: 2,
      [DE.NZD]: 2,
      [DE.OMR]: 3,
      [DE.PAB]: 2,
      [DE.PEN]: 2,
      [DE.PGK]: 2,
      [DE.PHP]: 2,
      [DE.PKR]: 2,
      [DE.PLN]: 2,
      [DE.PYG]: 0,
      [DE.QAR]: 2,
      [DE.RON]: 2,
      [DE.RSD]: 2,
      [DE.RUB]: 2,
      [DE.RWF]: 0,
      [DE.SAR]: 2,
      [DE.SBD]: 2,
      [DE.SCR]: 2,
      [DE.SDG]: 2,
      [DE.SEK]: 2,
      [DE.SGD]: 2,
      [DE.SHP]: 2,
      [DE.SLL]: 2,
      [DE.SOS]: 2,
      [DE.SRD]: 2,
      [DE.SSP]: 2,
      [DE.STD]: 2,
      [DE.SVC]: 2,
      [DE.SYP]: 2,
      [DE.SZL]: 2,
      [DE.THB]: 2,
      [DE.TJS]: 2,
      [DE.TMT]: 2,
      [DE.TND]: 3,
      [DE.TOP]: 2,
      [DE.TRY]: 2,
      [DE.TTD]: 2,
      [DE.TWD]: 2,
      [DE.TZS]: 2,
      [DE.UAH]: 2,
      [DE.UGX]: 0,
      [DE.USD]: 2,
      [DE.USN]: 2,
      [DE.USS]: 2,
      [DE.UYI]: 0,
      [DE.UYU]: 2,
      [DE.UZS]: 2,
      [DE.VEF]: 2,
      [DE.VND]: 0,
      [DE.VUV]: 0,
      [DE.WST]: 2,
      [DE.XAF]: 0,
      [DE.XAG]: 0,
      [DE.XAU]: 0,
      [DE.XBA]: 0,
      [DE.XBB]: 0,
      [DE.XBC]: 0,
      [DE.XBD]: 0,
      [DE.XCD]: 2,
      [DE.XDR]: 0,
      [DE.XFU]: 0,
      [DE.XOF]: 0,
      [DE.XPD]: 0,
      [DE.XPF]: 0,
      [DE.XPT]: 0,
      [DE.XSU]: 0,
      [DE.XTS]: 0,
      [DE.XUA]: 0,
      [DE.YER]: 2,
      [DE.ZAR]: 2,
      [DE.ZMW]: 2,
      [DE.ZWL]: 2
    };
    var HE, qE = {
        formatPrice: function(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "en-US";
          const {
            amount: iI,
            currency: pI
          } = II;
          return Intl.NumberFormat(JI, {
            style: "currency",
            currency: pI
          }).format(function(II, JI) {
            const iI = XE[JI];
            if (null == iI) return console.warn(`Unexpected currency ${JI}`), II;
            return new LE(II).dividedBy(10 ** iI).toNumber()
          }(iI, pI))
        }
      },
      hE = {
        exports: {}
      };
    HE || (HE = 1, function(II, JI) {
      var iI = "__lodash_hash_undefined__",
        pI = 9007199254740991,
        mI = "[object Arguments]",
        EI = "[object Array]",
        gI = "[object Boolean]",
        wI = "[object Date]",
        MI = "[object Error]",
        uI = "[object Function]",
        xI = "[object Map]",
        kI = "[object Number]",
        eI = "[object Object]",
        PI = "[object Promise]",
        DI = "[object RegExp]",
        LI = "[object Set]",
        XI = "[object String]",
        HI = "[object Symbol]",
        qI = "[object WeakMap]",
        hI = "[object ArrayBuffer]",
        ZI = "[object DataView]",
        KI = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        yI = /^\w*$/,
        cI = /^\./,
        nI = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        CI = /\\(\\)?/g,
        FI = /^\[object .+?Constructor\]$/,
        NI = /^(?:0|[1-9]\d*)$/,
        AI = {};
      AI["[object Float32Array]"] = AI["[object Float64Array]"] = AI["[object Int8Array]"] = AI["[object Int16Array]"] = AI["[object Int32Array]"] = AI["[object Uint8Array]"] = AI["[object Uint8ClampedArray]"] = AI["[object Uint16Array]"] = AI["[object Uint32Array]"] = !0, AI[mI] = AI[EI] = AI[hI] = AI[gI] = AI[ZI] = AI[wI] = AI[MI] = AI[uI] = AI[xI] = AI[kI] = AI[eI] = AI[DI] = AI[LI] = AI[XI] = AI[qI] = !1;
      var VI = "object" == typeof rI && rI && rI.Object === Object && rI,
        bI = "object" == typeof self && self && self.Object === Object && self,
        WI = VI || bI || Function("return this")(),
        GI = JI && !JI.nodeType && JI,
        jI = GI && II && !II.nodeType && II,
        oI = jI && jI.exports === GI && VI.process,
        fI = function() {
          try {
            return oI && oI.binding("util")
          } catch (II) {}
        }(),
        sI = fI && fI.isTypedArray;

      function tI(II, JI) {
        for (var iI = -1, pI = II ? II.length : 0; ++iI < pI && !1 !== JI(II[iI], iI, II););
        return II
      }

      function SI(II, JI) {
        for (var iI = -1, pI = II ? II.length : 0; ++iI < pI;)
          if (JI(II[iI], iI, II)) return !0;
        return !1
      }

      function TI(II) {
        var JI = !1;
        if (null != II && "function" != typeof II.toString) try {
          JI = !!(II + "")
        } catch (iI) {}
        return JI
      }

      function dI(II) {
        var JI = -1,
          iI = Array(II.size);
        return II.forEach((function(II, pI) {
          iI[++JI] = [pI, II]
        })), iI
      }

      function aI(II, JI) {
        return function(iI) {
          return II(JI(iI))
        }
      }

      function OI(II) {
        var JI = -1,
          iI = Array(II.size);
        return II.forEach((function(II) {
          iI[++JI] = II
        })), iI
      }
      var YI = Array.prototype,
        RI = Function.prototype,
        QI = Object.prototype,
        UI = WI["__core-js_shared__"],
        lI = function() {
          var II = /[^.]+$/.exec(UI && UI.keys && UI.keys.IE_PROTO || "");
          return II ? "Symbol(src)_1." + II : ""
        }(),
        vI = RI.toString,
        zI = QI.hasOwnProperty,
        BI = QI.toString,
        IJ = RegExp("^" + vI.call(zI).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        JJ = WI.Symbol,
        iJ = WI.Uint8Array,
        pJ = aI(Object.getPrototypeOf, Object),
        rJ = Object.create,
        mJ = QI.propertyIsEnumerable,
        EJ = YI.splice,
        gJ = aI(Object.keys, Object),
        wJ = TJ(WI, "DataView"),
        MJ = TJ(WI, "Map"),
        uJ = TJ(WI, "Promise"),
        xJ = TJ(WI, "Set"),
        kJ = TJ(WI, "WeakMap"),
        eJ = TJ(Object, "create"),
        PJ = lJ(wJ),
        DJ = lJ(MJ),
        LJ = lJ(uJ),
        XJ = lJ(xJ),
        HJ = lJ(kJ),
        qJ = JJ ? JJ.prototype : void 0,
        hJ = qJ ? qJ.valueOf : void 0,
        ZJ = qJ ? qJ.toString : void 0;

      function KJ(II) {
        var JI = -1,
          iI = II ? II.length : 0;
        for (this.clear(); ++JI < iI;) {
          var pI = II[JI];
          this.set(pI[0], pI[1])
        }
      }

      function yJ(II) {
        var JI = -1,
          iI = II ? II.length : 0;
        for (this.clear(); ++JI < iI;) {
          var pI = II[JI];
          this.set(pI[0], pI[1])
        }
      }

      function cJ(II) {
        var JI = -1,
          iI = II ? II.length : 0;
        for (this.clear(); ++JI < iI;) {
          var pI = II[JI];
          this.set(pI[0], pI[1])
        }
      }

      function nJ(II) {
        var JI = -1,
          iI = II ? II.length : 0;
        for (this.__data__ = new cJ; ++JI < iI;) this.add(II[JI])
      }

      function CJ(II) {
        this.__data__ = new yJ(II)
      }

      function FJ(II, JI) {
        var iI = Ii(II) || BJ(II) ? function(II, JI) {
            for (var iI = -1, pI = Array(II); ++iI < II;) pI[iI] = JI(iI);
            return pI
          }(II.length, String) : [],
          pI = iI.length,
          rI = !!pI;
        for (var mI in II) !zI.call(II, mI) || rI && ("length" == mI || aJ(mI, pI)) || iI.push(mI);
        return iI
      }

      function NJ(II, JI) {
        for (var iI = II.length; iI--;)
          if (zJ(II[iI][0], JI)) return iI;
        return -1
      }
      KJ.prototype.clear = function() {
        this.__data__ = eJ ? eJ(null) : {}
      }, KJ.prototype.delete = function(II) {
        return this.has(II) && delete this.__data__[II]
      }, KJ.prototype.get = function(II) {
        var JI = this.__data__;
        if (eJ) {
          var pI = JI[II];
          return pI === iI ? void 0 : pI
        }
        return zI.call(JI, II) ? JI[II] : void 0
      }, KJ.prototype.has = function(II) {
        var JI = this.__data__;
        return eJ ? void 0 !== JI[II] : zI.call(JI, II)
      }, KJ.prototype.set = function(II, JI) {
        return this.__data__[II] = eJ && void 0 === JI ? iI : JI, this
      }, yJ.prototype.clear = function() {
        this.__data__ = []
      }, yJ.prototype.delete = function(II) {
        var JI = this.__data__,
          iI = NJ(JI, II);
        return !(iI < 0) && (iI == JI.length - 1 ? JI.pop() : EJ.call(JI, iI, 1), !0)
      }, yJ.prototype.get = function(II) {
        var JI = this.__data__,
          iI = NJ(JI, II);
        return iI < 0 ? void 0 : JI[iI][1]
      }, yJ.prototype.has = function(II) {
        return NJ(this.__data__, II) > -1
      }, yJ.prototype.set = function(II, JI) {
        var iI = this.__data__,
          pI = NJ(iI, II);
        return pI < 0 ? iI.push([II, JI]) : iI[pI][1] = JI, this
      }, cJ.prototype.clear = function() {
        this.__data__ = {
          hash: new KJ,
          map: new(MJ || yJ),
          string: new KJ
        }
      }, cJ.prototype.delete = function(II) {
        return SJ(this, II).delete(II)
      }, cJ.prototype.get = function(II) {
        return SJ(this, II).get(II)
      }, cJ.prototype.has = function(II) {
        return SJ(this, II).has(II)
      }, cJ.prototype.set = function(II, JI) {
        return SJ(this, II).set(II, JI), this
      }, nJ.prototype.add = nJ.prototype.push = function(II) {
        return this.__data__.set(II, iI), this
      }, nJ.prototype.has = function(II) {
        return this.__data__.has(II)
      }, CJ.prototype.clear = function() {
        this.__data__ = new yJ
      }, CJ.prototype.delete = function(II) {
        return this.__data__.delete(II)
      }, CJ.prototype.get = function(II) {
        return this.__data__.get(II)
      }, CJ.prototype.has = function(II) {
        return this.__data__.has(II)
      }, CJ.prototype.set = function(II, JI) {
        var iI = this.__data__;
        if (iI instanceof yJ) {
          var pI = iI.__data__;
          if (!MJ || pI.length < 199) return pI.push([II, JI]), this;
          iI = this.__data__ = new cJ(pI)
        }
        return iI.set(II, JI), this
      };
      var AJ = function(II, JI, iI) {
        for (var pI = -1, rI = Object(II), mI = iI(II), EI = mI.length; EI--;) {
          var gI = mI[++pI];
          if (!1 === JI(rI[gI], gI, rI)) break
        }
        return II
      };

      function VJ(II, JI) {
        return II && AJ(II, JI, ui)
      }

      function bJ(II, JI) {
        for (var iI = 0, pI = (JI = OJ(JI, II) ? [JI] : sJ(JI)).length; null != II && iI < pI;) II = II[UJ(JI[iI++])];
        return iI && iI == pI ? II : void 0
      }

      function WJ(II, JI) {
        return null != II && JI in Object(II)
      }

      function GJ(II, JI, iI, pI, rI) {
        return II === JI || (null == II || null == JI || !mi(II) && !Ei(JI) ? II !== II && JI !== JI : function(II, JI, iI, pI, rI, uI) {
          var PI = Ii(II),
            qI = Ii(JI),
            KI = EI,
            yI = EI;
          PI || (KI = (KI = dJ(II)) == mI ? eI : KI), qI || (yI = (yI = dJ(JI)) == mI ? eI : yI);
          var cI = KI == eI && !TI(II),
            nI = yI == eI && !TI(JI),
            CI = KI == yI;
          if (CI && !cI) return uI || (uI = new CJ), PI || Mi(II) ? tJ(II, JI, iI, pI, rI, uI) : function(II, JI, iI, pI, rI, mI, EI) {
            switch (iI) {
              case ZI:
                if (II.byteLength != JI.byteLength || II.byteOffset != JI.byteOffset) return !1;
                II = II.buffer, JI = JI.buffer;
              case hI:
                return !(II.byteLength != JI.byteLength || !pI(new iJ(II), new iJ(JI)));
              case gI:
              case wI:
              case kI:
                return zJ(+II, +JI);
              case MI:
                return II.name == JI.name && II.message == JI.message;
              case DI:
              case XI:
                return II == JI + "";
              case xI:
                var uI = dI;
              case LI:
                var eI = 2 & mI;
                if (uI || (uI = OI), II.size != JI.size && !eI) return !1;
                var PI = EI.get(II);
                if (PI) return PI == JI;
                mI |= 1, EI.set(II, JI);
                var qI = tJ(uI(II), uI(JI), pI, rI, mI, EI);
                return EI.delete(II), qI;
              case HI:
                if (hJ) return hJ.call(II) == hJ.call(JI)
            }
            return !1
          }(II, JI, KI, iI, pI, rI, uI);
          if (!(2 & rI)) {
            var FI = cI && zI.call(II, "__wrapped__"),
              NI = nI && zI.call(JI, "__wrapped__");
            if (FI || NI) {
              var AI = FI ? II.value() : II,
                VI = NI ? JI.value() : JI;
              return uI || (uI = new CJ), iI(AI, VI, pI, rI, uI)
            }
          }
          return !!CI && (uI || (uI = new CJ), function(II, JI, iI, pI, rI, mI) {
            var EI = 2 & rI,
              gI = ui(II),
              wI = gI.length,
              MI = ui(JI),
              uI = MI.length;
            if (wI != uI && !EI) return !1;
            for (var xI = wI; xI--;) {
              var kI = gI[xI];
              if (!(EI ? kI in JI : zI.call(JI, kI))) return !1
            }
            var eI = mI.get(II);
            if (eI && mI.get(JI)) return eI == JI;
            var PI = !0;
            mI.set(II, JI), mI.set(JI, II);
            for (var DI = EI; ++xI < wI;) {
              var LI = II[kI = gI[xI]],
                XI = JI[kI];
              if (pI) var HI = EI ? pI(XI, LI, kI, JI, II, mI) : pI(LI, XI, kI, II, JI, mI);
              if (!(void 0 === HI ? LI === XI || iI(LI, XI, pI, rI, mI) : HI)) {
                PI = !1;
                break
              }
              DI || (DI = "constructor" == kI)
            }
            if (PI && !DI) {
              var qI = II.constructor,
                hI = JI.constructor;
              qI == hI || !("constructor" in II) || !("constructor" in JI) || "function" == typeof qI && qI instanceof qI && "function" == typeof hI && hI instanceof hI || (PI = !1)
            }
            return mI.delete(II), mI.delete(JI), PI
          }(II, JI, iI, pI, rI, uI))
        }(II, JI, GJ, iI, pI, rI))
      }

      function jJ(II) {
        return !(!mi(II) || (JI = II, lI && lI in JI)) && (ii(II) || TI(II) ? IJ : FI).test(lJ(II));
        var JI
      }

      function oJ(II) {
        return "function" == typeof II ? II : null == II ? xi : "object" == typeof II ? Ii(II) ? (JI = II[0], iI = II[1], OJ(JI) && YJ(iI) ? RJ(UJ(JI), iI) : function(II) {
          var pI = function(II, JI, iI) {
            var pI = null == II ? void 0 : bJ(II, JI);
            return void 0 === pI ? iI : pI
          }(II, JI);
          return void 0 === pI && pI === iI ? function(II, JI) {
            return null != II && function(II, JI, iI) {
              JI = OJ(JI, II) ? [JI] : sJ(JI);
              for (var pI, rI = -1, mI = JI.length; ++rI < mI;) {
                var EI = UJ(JI[rI]);
                if (!(pI = null != II && iI(II, EI))) break;
                II = II[EI]
              }
              return pI || !!(mI = II ? II.length : 0) && ri(mI) && aJ(EI, mI) && (Ii(II) || BJ(II))
            }(II, JI, WJ)
          }(II, JI) : GJ(iI, pI, void 0, 3)
        }) : function(II) {
          var JI = function(II) {
            for (var JI = ui(II), iI = JI.length; iI--;) {
              var pI = JI[iI],
                rI = II[pI];
              JI[iI] = [pI, rI, YJ(rI)]
            }
            return JI
          }(II);
          return 1 == JI.length && JI[0][2] ? RJ(JI[0][0], JI[0][1]) : function(iI) {
            return iI === II || function(II, JI, iI, pI) {
              var rI = iI.length,
                mI = rI;
              if (null == II) return !mI;
              for (II = Object(II); rI--;) {
                var EI = iI[rI];
                if (EI[2] ? EI[1] !== II[EI[0]] : !(EI[0] in II)) return !1
              }
              for (; ++rI < mI;) {
                var gI = (EI = iI[rI])[0],
                  wI = II[gI],
                  MI = EI[1];
                if (EI[2]) {
                  if (void 0 === wI && !(gI in II)) return !1
                } else if (!GJ(MI, wI, pI, 3, new CJ)) return !1
              }
              return !0
            }(iI, 0, JI)
          }
        }(II) : function(II) {
          return OJ(II) ? (JI = UJ(II), function(II) {
            return null == II ? void 0 : II[JI]
          }) : function(II) {
            return function(JI) {
              return bJ(JI, II)
            }
          }(II);
          var JI
        }(II);
        var JI, iI
      }

      function fJ(II) {
        if (! function(II) {
            var JI = II && II.constructor,
              iI = "function" == typeof JI && JI.prototype || QI;
            return II === iI
          }(II)) return gJ(II);
        var JI = [];
        for (var iI in Object(II)) zI.call(II, iI) && "constructor" != iI && JI.push(iI);
        return JI
      }

      function sJ(II) {
        return Ii(II) ? II : QJ(II)
      }

      function tJ(II, JI, iI, pI, rI, mI) {
        var EI = 2 & rI,
          gI = II.length,
          wI = JI.length;
        if (gI != wI && !(EI && wI > gI)) return !1;
        var MI = mI.get(II);
        if (MI && mI.get(JI)) return MI == JI;
        var uI = -1,
          xI = !0,
          kI = 1 & rI ? new nJ : void 0;
        for (mI.set(II, JI), mI.set(JI, II); ++uI < gI;) {
          var eI = II[uI],
            PI = JI[uI];
          if (pI) var DI = EI ? pI(PI, eI, uI, JI, II, mI) : pI(eI, PI, uI, II, JI, mI);
          if (void 0 !== DI) {
            if (DI) continue;
            xI = !1;
            break
          }
          if (kI) {
            if (!SI(JI, (function(II, JI) {
                if (!kI.has(JI) && (eI === II || iI(eI, II, pI, rI, mI))) return kI.add(JI)
              }))) {
              xI = !1;
              break
            }
          } else if (eI !== PI && !iI(eI, PI, pI, rI, mI)) {
            xI = !1;
            break
          }
        }
        return mI.delete(II), mI.delete(JI), xI
      }

      function SJ(II, JI) {
        var iI = II.__data__;
        return function(II) {
          var JI = typeof II;
          return "string" == JI || "number" == JI || "symbol" == JI || "boolean" == JI ? "__proto__" !== II : null === II
        }(JI) ? iI["string" == typeof JI ? "string" : "hash"] : iI.map
      }

      function TJ(II, JI) {
        var iI = function(II, JI) {
          return null == II ? void 0 : II[JI]
        }(II, JI);
        return jJ(iI) ? iI : void 0
      }
      var dJ = function(II) {
        return BI.call(II)
      };

      function aJ(II, JI) {
        return !!(JI = null == JI ? pI : JI) && ("number" == typeof II || NI.test(II)) && II > -1 && II % 1 == 0 && II < JI
      }

      function OJ(II, JI) {
        if (Ii(II)) return !1;
        var iI = typeof II;
        return !("number" != iI && "symbol" != iI && "boolean" != iI && null != II && !gi(II)) || yI.test(II) || !KI.test(II) || null != JI && II in Object(JI)
      }

      function YJ(II) {
        return II === II && !mi(II)
      }

      function RJ(II, JI) {
        return function(iI) {
          return null != iI && iI[II] === JI && (void 0 !== JI || II in Object(iI))
        }
      }(wJ && dJ(new wJ(new ArrayBuffer(1))) != ZI || MJ && dJ(new MJ) != xI || uJ && dJ(uJ.resolve()) != PI || xJ && dJ(new xJ) != LI || kJ && dJ(new kJ) != qI) && (dJ = function(II) {
        var JI = BI.call(II),
          iI = JI == eI ? II.constructor : void 0,
          pI = iI ? lJ(iI) : void 0;
        if (pI) switch (pI) {
          case PJ:
            return ZI;
          case DJ:
            return xI;
          case LJ:
            return PI;
          case XJ:
            return LI;
          case HJ:
            return qI
        }
        return JI
      });
      var QJ = vJ((function(II) {
        var JI;
        II = null == (JI = II) ? "" : function(II) {
          if ("string" == typeof II) return II;
          if (gi(II)) return ZJ ? ZJ.call(II) : "";
          var JI = II + "";
          return "0" == JI && 1 / II == -1 / 0 ? "-0" : JI
        }(JI);
        var iI = [];
        return cI.test(II) && iI.push(""), II.replace(nI, (function(II, JI, pI, rI) {
          iI.push(pI ? rI.replace(CI, "$1") : JI || II)
        })), iI
      }));

      function UJ(II) {
        if ("string" == typeof II || gi(II)) return II;
        var JI = II + "";
        return "0" == JI && 1 / II == -1 / 0 ? "-0" : JI
      }

      function lJ(II) {
        if (null != II) {
          try {
            return vI.call(II)
          } catch (JI) {}
          try {
            return II + ""
          } catch (JI) {}
        }
        return ""
      }

      function vJ(II, JI) {
        if ("function" != typeof II || JI && "function" != typeof JI) throw new TypeError("Expected a function");
        var iI = function() {
          var pI = arguments,
            rI = JI ? JI.apply(this, pI) : pI[0],
            mI = iI.cache;
          if (mI.has(rI)) return mI.get(rI);
          var EI = II.apply(this, pI);
          return iI.cache = mI.set(rI, EI), EI
        };
        return iI.cache = new(vJ.Cache || cJ), iI
      }

      function zJ(II, JI) {
        return II === JI || II !== II && JI !== JI
      }

      function BJ(II) {
        return function(II) {
          return Ei(II) && Ji(II)
        }(II) && zI.call(II, "callee") && (!mJ.call(II, "callee") || BI.call(II) == mI)
      }
      vJ.Cache = cJ;
      var Ii = Array.isArray;

      function Ji(II) {
        return null != II && ri(II.length) && !ii(II)
      }

      function ii(II) {
        var JI = mi(II) ? BI.call(II) : "";
        return JI == uI || "[object GeneratorFunction]" == JI
      }

      function ri(II) {
        return "number" == typeof II && II > -1 && II % 1 == 0 && II <= pI
      }

      function mi(II) {
        var JI = typeof II;
        return !!II && ("object" == JI || "function" == JI)
      }

      function Ei(II) {
        return !!II && "object" == typeof II
      }

      function gi(II) {
        return "symbol" == typeof II || Ei(II) && BI.call(II) == HI
      }
      var wi, Mi = sI ? (wi = sI, function(II) {
        return wi(II)
      }) : function(II) {
        return Ei(II) && ri(II.length) && !!AI[BI.call(II)]
      };

      function ui(II) {
        return Ji(II) ? FJ(II) : fJ(II)
      }

      function xi(II) {
        return II
      }
      II.exports = function(II, JI, iI) {
        var pI, rI = Ii(II) || Mi(II);
        if (JI = oJ(JI), null == iI)
          if (rI || mi(II)) {
            var mI = II.constructor;
            iI = rI ? Ii(II) ? new mI : [] : ii(mI) && mi(pI = pJ(II)) ? rJ(pI) : {}
          } else iI = {};
        return (rI ? tI : VJ)(II, (function(II, pI, rI) {
          return JI(iI, II, pI, rI)
        })), iI
      }
    }(hE, hE.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      n: ZE
    } = pI
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);