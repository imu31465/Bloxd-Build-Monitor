export const id = 188;
export const ids = [188];
export const modules = {
  9171: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => Pr,
      f: () => HN,
      j: () => Ax,
      l: () => IN
    });
    var dT = {};
    NT.r(dT), NT.d(dT, {
      c: () => zd,
      h: () => nd,
      d: () => pd,
      j: () => bd,
      k: () => ld,
      l: () => my,
      t: () => Ed,
      p: () => cd,
      w: () => Fy,
      y: () => xy,
      C: () => By,
      F: () => gd,
      I: () => ed,
      J: () => Gy,
      N: () => hy,
      P: () => Wy,
      V: () => Ld,
      R: () => Pd,
      X: () => Vy,
      $: () => oy
    });
    var yT = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function rT(TT) {
      return TT && TT.__esModule && Object.prototype.hasOwnProperty.call(TT, "default") ? TT.default : TT
    }
    var xT, YT = {
      exports: {}
    };
    var GT, oT, VT = (xT || (xT = 1, function(TT) {
        var wT = Object.prototype.hasOwnProperty,
          NT = "~";

        function dT() {}

        function yT(TT, wT, NT) {
          this.ih = TT, this.context = wT, this.once = NT || !1
        }

        function rT(TT, wT, dT, rT, xT) {
          if ("function" !== typeof dT) throw new TypeError("The listener must be a function");
          var YT = new yT(dT, rT || TT, xT),
            GT = NT ? NT + wT : wT;
          return TT._events[GT] ? TT._events[GT].ih ? TT._events[GT] = [TT._events[GT], YT] : TT._events[GT].push(YT) : (TT._events[GT] = YT, TT._eventsCount++), TT
        }

        function xT(TT, wT) {
          0 === --TT._eventsCount ? TT._events = new dT : delete TT._events[wT]
        }

        function YT() {
          this._events = new dT, this._eventsCount = 0
        }
        Object.create && (dT.prototype = Object.create(null), (new dT).__proto__ || (NT = !1)), YT.prototype.eventNames = function() {
          var TT, dT, yT = [];
          if (0 === this._eventsCount) return yT;
          for (dT in TT = this._events) wT.call(TT, dT) && yT.push(NT ? dT.slice(1) : dT);
          return Object.getOwnPropertySymbols ? yT.concat(Object.getOwnPropertySymbols(TT)) : yT
        }, YT.prototype.listeners = function(TT) {
          var wT = NT ? NT + TT : TT,
            dT = this._events[wT];
          if (!dT) return [];
          if (dT.ih) return [dT.ih];
          for (var yT = 0, rT = dT.length, xT = new Array(rT); yT < rT; yT++) xT[yT] = dT[yT].ih;
          return xT
        }, YT.prototype.listenerCount = function(TT) {
          var wT = NT ? NT + TT : TT,
            dT = this._events[wT];
          return dT ? dT.ih ? 1 : dT.length : 0
        }, YT.prototype.emit = function(TT, wT, dT, yT, rT, xT) {
          var YT = NT ? NT + TT : TT;
          if (!this._events[YT]) return !1;
          var GT, oT, VT = this._events[YT],
            hT = arguments.length;
          if (VT.ih) {
            switch (VT.once && this.removeListener(TT, VT.ih, void 0, !0), hT) {
              case 1:
                return VT.ih.call(VT.context), !0;
              case 2:
                return VT.ih.call(VT.context, wT), !0;
              case 3:
                return VT.ih.call(VT.context, wT, dT), !0;
              case 4:
                return VT.ih.call(VT.context, wT, dT, yT), !0;
              case 5:
                return VT.ih.call(VT.context, wT, dT, yT, rT), !0;
              case 6:
                return VT.ih.call(VT.context, wT, dT, yT, rT, xT), !0
            }
            for (oT = 1, GT = new Array(hT - 1); oT < hT; oT++) GT[oT - 1] = arguments[oT];
            VT.ih.apply(VT.context, GT)
          } else {
            var mT, WT = VT.length;
            for (oT = 0; oT < WT; oT++) switch (VT[oT].once && this.removeListener(TT, VT[oT].ih, void 0, !0), hT) {
              case 1:
                VT[oT].ih.call(VT[oT].context);
                break;
              case 2:
                VT[oT].ih.call(VT[oT].context, wT);
                break;
              case 3:
                VT[oT].ih.call(VT[oT].context, wT, dT);
                break;
              case 4:
                VT[oT].ih.call(VT[oT].context, wT, dT, yT);
                break;
              default:
                if (!GT)
                  for (mT = 1, GT = new Array(hT - 1); mT < hT; mT++) GT[mT - 1] = arguments[mT];
                VT[oT].ih.apply(VT[oT].context, GT)
            }
          }
          return !0
        }, YT.prototype.on = function(TT, wT, NT) {
          return rT(this, TT, wT, NT, !1)
        }, YT.prototype.once = function(TT, wT, NT) {
          return rT(this, TT, wT, NT, !0)
        }, YT.prototype.removeListener = function(TT, wT, dT, yT) {
          var rT = NT ? NT + TT : TT;
          if (!this._events[rT]) return this;
          if (!wT) return xT(this, rT), this;
          var YT = this._events[rT];
          if (YT.ih) YT.ih !== wT || yT && !YT.once || dT && YT.context !== dT || xT(this, rT);
          else {
            for (var GT = 0, oT = [], VT = YT.length; GT < VT; GT++)(YT[GT].ih !== wT || yT && !YT[GT].once || dT && YT[GT].context !== dT) && oT.push(YT[GT]);
            oT.length ? this._events[rT] = 1 === oT.length ? oT[0] : oT : xT(this, rT)
          }
          return this
        }, YT.prototype.Dm = function(TT) {
          var wT;
          return TT ? (wT = NT ? NT + TT : TT, this._events[wT] && xT(this, wT)) : (this._events = new dT, this._eventsCount = 0), this
        }, YT.prototype.off = YT.prototype.removeListener, YT.prototype.addListener = YT.prototype.on, YT.prefixed = NT, YT.EventEmitter = YT, TT.exports = YT
      }(YT)), YT.exports),
      hT = rT(VT);
    ! function(TT) {
      TT.assertEqual = TT => TT, TT.assertIs = function(TT) {}, TT.assertNever = function(TT) {
        throw new Error
      }, TT.arrayToEnum = TT => {
        const wT = {};
        for (const NT of TT) wT[NT] = NT;
        return wT
      }, TT.getValidEnumValues = wT => {
        const NT = TT.objectKeys(wT).filter((TT => "number" !== typeof wT[wT[TT]])),
          dT = {};
        for (const TT of NT) dT[TT] = wT[TT];
        return TT.objectValues(dT)
      }, TT.objectValues = wT => TT.objectKeys(wT).map((function(TT) {
        return wT[TT]
      })), TT.objectKeys = "function" === typeof Object.keys ? TT => Object.keys(TT) : TT => {
        const wT = [];
        for (const NT in TT) Object.prototype.hasOwnProperty.call(TT, NT) && wT.push(NT);
        return wT
      }, TT.find = (TT, wT) => {
        for (const NT of TT)
          if (wT(NT)) return NT
      }, TT.isInteger = "function" === typeof Number.isInteger ? TT => Number.isInteger(TT) : TT => "number" === typeof TT && isFinite(TT) && Math.floor(TT) === TT, TT.joinValues = function(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return TT.map((TT => "string" === typeof TT ? `'${TT}'` : TT)).join(wT)
      }, TT.jsonStringifyReplacer = (TT, wT) => "bigint" === typeof wT ? wT.toString() : wT
    }(GT || (GT = {})),
    function(TT) {
      TT.mergeShapes = (TT, wT) => ({
        ...TT,
        ...wT
      })
    }(oT || (oT = {}));
    const mT = GT.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      WT = TT => {
        switch (typeof TT) {
          case "undefined":
            return mT.undefined;
          case "string":
            return mT.string;
          case "number":
            return isNaN(TT) ? mT.nan : mT.number;
          case "boolean":
            return mT.boolean;
          case "function":
            return mT.function;
          case "bigint":
            return mT.bigint;
          case "symbol":
            return mT.symbol;
          case "object":
            return Array.isArray(TT) ? mT.array : null === TT ? mT.null : TT.then && "function" === typeof TT.then && TT.catch && "function" === typeof TT.catch ? mT.promise : "undefined" !== typeof Map && TT instanceof Map ? mT.map : "undefined" !== typeof Set && TT instanceof Set ? mT.set : "undefined" !== typeof Date && TT instanceof Date ? mT.date : mT.object;
          default:
            return mT.unknown
        }
      },
      BT = GT.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class FT extends Error {
      constructor(TT) {
        var wT;
        super(), wT = this, this.issues = [], this.addIssue = TT => {
          this.issues = [...this.issues, TT]
        }, this.addIssues = function() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          wT.issues = [...wT.issues, ...TT]
        };
        const NT = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, NT) : this.__proto__ = NT, this.name = "ZodError", this.issues = TT
      }
      get errors() {
        return this.issues
      }
      format(TT) {
        const wT = TT || function(TT) {
            return TT.message
          },
          NT = {
            _errors: []
          },
          dT = TT => {
            for (const yT of TT.issues)
              if ("invalid_union" === yT.code) yT.unionErrors.map(dT);
              else if ("invalid_return_type" === yT.code) dT(yT.returnTypeError);
            else if ("invalid_arguments" === yT.code) dT(yT.argumentsError);
            else if (0 === yT.path.length) NT._errors.push(wT(yT));
            else {
              let TT = NT,
                dT = 0;
              for (; dT < yT.path.length;) {
                const NT = yT.path[dT];
                dT === yT.path.length - 1 ? (TT[NT] = TT[NT] || {
                  _errors: []
                }, TT[NT]._errors.push(wT(yT))) : TT[NT] = TT[NT] || {
                  _errors: []
                }, TT = TT[NT], dT++
              }
            }
          };
        return dT(this), NT
      }
      static assert(TT) {
        if (!(TT instanceof FT)) throw new Error(`Not a ZodError: ${TT}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, GT.jsonStringifyReplacer, 2)
      }
      get isEmpty() {
        return 0 === this.issues.length
      }
      flatten() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TT => TT.message;
        const wT = {},
          NT = [];
        for (const dT of this.issues) dT.path.length > 0 ? (wT[dT.path[0]] = wT[dT.path[0]] || [], wT[dT.path[0]].push(TT(dT))) : NT.push(TT(dT));
        return {
          formErrors: NT,
          fieldErrors: wT
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    FT.create = TT => new FT(TT);
    const RT = (TT, wT) => {
      let NT;
      switch (TT.code) {
        case BT.invalid_type:
          NT = TT.received === mT.undefined ? "Required" : `Expected ${TT.expected}, received ${TT.received}`;
          break;
        case BT.invalid_literal:
          NT = `Invalid literal value, expected ${JSON.stringify(TT.expected,GT.jsonStringifyReplacer)}`;
          break;
        case BT.unrecognized_keys:
          NT = `Unrecognized key(s) in object: ${GT.joinValues(TT.keys,", ")}`;
          break;
        case BT.invalid_union:
          NT = "Invalid input";
          break;
        case BT.invalid_union_discriminator:
          NT = `Invalid discriminator value. Expected ${GT.joinValues(TT.options)}`;
          break;
        case BT.invalid_enum_value:
          NT = `Invalid enum value. Expected ${GT.joinValues(TT.options)}, received '${TT.received}'`;
          break;
        case BT.invalid_arguments:
          NT = "Invalid function arguments";
          break;
        case BT.invalid_return_type:
          NT = "Invalid function return type";
          break;
        case BT.invalid_date:
          NT = "Invalid date";
          break;
        case BT.invalid_string:
          "object" === typeof TT.validation ? "includes" in TT.validation ? (NT = `Invalid input: must include "${TT.validation.includes}"`, "number" === typeof TT.validation.position && (NT = `${NT} at one or more positions greater than or equal to ${TT.validation.position}`)) : "startsWith" in TT.validation ? NT = `Invalid input: must start with "${TT.validation.startsWith}"` : "endsWith" in TT.validation ? NT = `Invalid input: must end with "${TT.validation.endsWith}"` : GT.assertNever(TT.validation) : NT = "regex" !== TT.validation ? `Invalid ${TT.validation}` : "Invalid";
          break;
        case BT.too_small:
          NT = "array" === TT.type ? `Array must contain ${TT.exact?"exactly":TT.inclusive?"at least":"more than"} ${TT.minimum} element(s)` : "string" === TT.type ? `String must contain ${TT.exact?"exactly":TT.inclusive?"at least":"over"} ${TT.minimum} character(s)` : "number" === TT.type ? `Number must be ${TT.exact?"exactly equal to ":TT.inclusive?"greater than or equal to ":"greater than "}${TT.minimum}` : "date" === TT.type ? `Date must be ${TT.exact?"exactly equal to ":TT.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(TT.minimum))}` : "Invalid input";
          break;
        case BT.too_big:
          NT = "array" === TT.type ? `Array must contain ${TT.exact?"exactly":TT.inclusive?"at most":"less than"} ${TT.maximum} element(s)` : "string" === TT.type ? `String must contain ${TT.exact?"exactly":TT.inclusive?"at most":"under"} ${TT.maximum} character(s)` : "number" === TT.type ? `Number must be ${TT.exact?"exactly":TT.inclusive?"less than or equal to":"less than"} ${TT.maximum}` : "bigint" === TT.type ? `BigInt must be ${TT.exact?"exactly":TT.inclusive?"less than or equal to":"less than"} ${TT.maximum}` : "date" === TT.type ? `Date must be ${TT.exact?"exactly":TT.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(TT.maximum))}` : "Invalid input";
          break;
        case BT.custom:
          NT = "Invalid input";
          break;
        case BT.invalid_intersection_types:
          NT = "Intersection results could not be merged";
          break;
        case BT.not_multiple_of:
          NT = `Number must be a multiple of ${TT.multipleOf}`;
          break;
        case BT.not_finite:
          NT = "Number must be finite";
          break;
        default:
          NT = wT.defaultError, GT.assertNever(TT)
      }
      return {
        message: NT
      }
    };
    let ST = RT;

    function AT() {
      return ST
    }
    const DT = TT => {
      const {
        data: wT,
        path: NT,
        errorMaps: dT,
        issueData: yT
      } = TT, rT = [...NT, ...yT.path || []], xT = {
        ...yT,
        path: rT
      };
      if (void 0 !== yT.message) return {
        ...yT,
        path: rT,
        message: yT.message
      };
      let YT = "";
      const GT = dT.filter((TT => !!TT)).slice().reverse();
      for (const oT of GT) YT = oT(xT, {
        data: wT,
        defaultError: YT
      }).message;
      return {
        ...yT,
        path: rT,
        message: YT
      }
    };

    function MT(TT, wT) {
      const NT = AT(),
        dT = DT({
          issueData: wT,
          data: TT.data,
          path: TT.path,
          errorMaps: [TT.common.contextualErrorMap, TT.schemaErrorMap, NT, NT === RT ? void 0 : RT].filter((TT => !!TT))
        });
      TT.common.issues.push(dT)
    }
    class uT {
      constructor() {
        this.value = "valid"
      }
      xJ() {
        "valid" === this.value && (this.value = "xJ")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(TT, wT) {
        const NT = [];
        for (const dT of wT) {
          if ("aborted" === dT.status) return fT;
          "xJ" === dT.status && TT.xJ(), NT.push(dT.value)
        }
        return {
          status: TT.value,
          value: NT
        }
      }
      static async mergeObjectAsync(TT, wT) {
        const NT = [];
        for (const dT of wT) {
          const TT = await dT.key,
            wT = await dT.value;
          NT.push({
            key: TT,
            value: wT
          })
        }
        return uT.mergeObjectSync(TT, NT)
      }
      static mergeObjectSync(TT, wT) {
        const NT = {};
        for (const dT of wT) {
          const {
            key: wT,
            value: yT
          } = dT;
          if ("aborted" === wT.status) return fT;
          if ("aborted" === yT.status) return fT;
          "xJ" === wT.status && TT.xJ(), "xJ" === yT.status && TT.xJ(), "__proto__" === wT.value || "undefined" === typeof yT.value && !dT.alwaysSet || (NT[wT.value] = yT.value)
        }
        return {
          status: TT.value,
          value: NT
        }
      }
    }
    const fT = Object.freeze({
        status: "aborted"
      }),
      kT = TT => ({
        status: "xJ",
        value: TT
      }),
      XT = TT => ({
        status: "valid",
        value: TT
      }),
      UT = TT => "aborted" === TT.status,
      lT = TT => "xJ" === TT.status,
      bT = TT => "valid" === TT.status,
      gT = TT => "undefined" !== typeof Promise && TT instanceof Promise;

    function eT(TT, wT, NT, dT) {
      if ("function" === typeof wT ? TT !== wT || !dT : !wT.has(TT)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return wT.get(TT)
    }

    function LT(TT, wT, NT, dT, yT) {
      if ("function" === typeof wT ? TT !== wT || !yT : !wT.has(TT)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return wT.set(TT, NT), NT
    }
    var ET, iT, cT;
    "function" === typeof SuppressedError && SuppressedError,
      function(TT) {
        TT.errToObj = TT => "string" === typeof TT ? {
          message: TT
        } : TT || {}, TT.toString = TT => "string" === typeof TT ? TT : null === TT || void 0 === TT ? void 0 : TT.message
      }(ET || (ET = {}));
    class KT {
      constructor(TT, wT, NT, dT) {
        this._cachedPath = [], this.parent = TT, this.data = wT, this._path = NT, this._key = dT
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const jT = (TT, wT) => {
      if (bT(wT)) return {
        success: !0,
        data: wT.value
      };
      if (!TT.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const wT = new FT(TT.common.issues);
          return this._error = wT, this._error
        }
      }
    };

    function PT(TT) {
      if (!TT) return {};
      const {
        errorMap: wT,
        invalid_type_error: NT,
        required_error: dT,
        description: yT
      } = TT;
      if (wT && (NT || dT)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (wT) return {
        errorMap: wT,
        description: yT
      };
      return {
        errorMap: (wT, yT) => {
          var rT, xT;
          const {
            message: YT
          } = TT;
          return "invalid_enum_value" === wT.code ? {
            message: null !== YT && void 0 !== YT ? YT : yT.defaultError
          } : "undefined" === typeof yT.data ? {
            message: null !== (rT = null !== YT && void 0 !== YT ? YT : dT) && void 0 !== rT ? rT : yT.defaultError
          } : "invalid_type" !== wT.code ? {
            message: yT.defaultError
          } : {
            message: null !== (xT = null !== YT && void 0 !== YT ? YT : NT) && void 0 !== xT ? xT : yT.defaultError
          }
        },
        description: yT
      }
    }
    class qT {
      constructor(TT) {
        this.spa = this.safeParseAsync, this._def = TT, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(TT) {
        return WT(TT.data)
      }
      _getOrReturnCtx(TT, wT) {
        return wT || {
          common: TT.parent.common,
          data: TT.data,
          parsedType: WT(TT.data),
          schemaErrorMap: this._def.errorMap,
          path: TT.path,
          parent: TT.parent
        }
      }
      _processInputParams(TT) {
        return {
          status: new uT,
          ctx: {
            common: TT.parent.common,
            data: TT.data,
            parsedType: WT(TT.data),
            schemaErrorMap: this._def.errorMap,
            path: TT.path,
            parent: TT.parent
          }
        }
      }
      _parseSync(TT) {
        const wT = this._parse(TT);
        if (gT(wT)) throw new Error("Synchronous parse encountered promise.");
        return wT
      }
      _parseAsync(TT) {
        const wT = this._parse(TT);
        return Promise.resolve(wT)
      }
      parse(TT, wT) {
        const NT = this.safeParse(TT, wT);
        if (NT.success) return NT.data;
        throw NT.error
      }
      safeParse(TT, wT) {
        var NT;
        const dT = {
            common: {
              issues: [],
              async: null !== (NT = null === wT || void 0 === wT ? void 0 : wT.async) && void 0 !== NT && NT,
              contextualErrorMap: null === wT || void 0 === wT ? void 0 : wT.errorMap
            },
            path: (null === wT || void 0 === wT ? void 0 : wT.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: TT,
            parsedType: WT(TT)
          },
          yT = this._parseSync({
            data: TT,
            path: dT.path,
            parent: dT
          });
        return jT(dT, yT)
      }
      async parseAsync(TT, wT) {
        const NT = await this.safeParseAsync(TT, wT);
        if (NT.success) return NT.data;
        throw NT.error
      }
      async safeParseAsync(TT, wT) {
        const NT = {
            common: {
              issues: [],
              contextualErrorMap: null === wT || void 0 === wT ? void 0 : wT.errorMap,
              async: !0
            },
            path: (null === wT || void 0 === wT ? void 0 : wT.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: TT,
            parsedType: WT(TT)
          },
          dT = this._parse({
            data: TT,
            path: NT.path,
            parent: NT
          }),
          yT = await (gT(dT) ? dT : Promise.resolve(dT));
        return jT(NT, yT)
      }
      refine(TT, wT) {
        const NT = TT => "string" === typeof wT || "undefined" === typeof wT ? {
          message: wT
        } : "function" === typeof wT ? wT(TT) : wT;
        return this._refinement(((wT, dT) => {
          const yT = TT(wT),
            rT = () => dT.addIssue({
              code: BT.custom,
              ...NT(wT)
            });
          return "undefined" !== typeof Promise && yT instanceof Promise ? yT.then((TT => !!TT || (rT(), !1))) : !!yT || (rT(), !1)
        }))
      }
      refinement(TT, wT) {
        return this._refinement(((NT, dT) => !!TT(NT) || (dT.addIssue("function" === typeof wT ? wT(NT, dT) : wT), !1)))
      }
      _refinement(TT) {
        return new jw({
          schema: this,
          typeName: Zw.ZodEffects,
          effect: {
            type: "refinement",
            refinement: TT
          }
        })
      }
      superRefine(TT) {
        return this._refinement(TT)
      }
      optional() {
        return Pw.create(this, this._def)
      }
      nullable() {
        return qw.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return Fw.create(this, this._def)
      }
      promise() {
        return Kw.create(this, this._def)
      }
      or(TT) {
        return Aw.create([this, TT], this._def)
      }
      and(TT) {
        return fw.create(this, TT, this._def)
      }
      transform(TT) {
        return new jw({
          ...PT(this._def),
          schema: this,
          typeName: Zw.ZodEffects,
          effect: {
            type: "transform",
            transform: TT
          }
        })
      }
      default (TT) {
        const wT = "function" === typeof TT ? TT : () => TT;
        return new zw({
          ...PT(this._def),
          innerType: this,
          defaultValue: wT,
          typeName: Zw.ZodDefault
        })
      }
      brand() {
        return new nw({
          typeName: Zw.ZodBranded,
          type: this,
          ...PT(this._def)
        })
      } catch (TT) {
        const wT = "function" === typeof TT ? TT : () => TT;
        return new sw({
          ...PT(this._def),
          innerType: this,
          catchValue: wT,
          typeName: Zw.ZodCatch
        })
      }
      describe(TT) {
        return new(0, this.constructor)({
          ...this._def,
          description: TT
        })
      }
      pipe(TT) {
        return vw.create(this, TT)
      }
      readonly() {
        return Jw.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const zT = /^c[^\s-]{8,}$/i,
      sT = /^[0-9a-z]+$/,
      aT = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      pT = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      nT = /^[a-z0-9_-]{21}$/i,
      vT = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      JT = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let OT;
    const CT = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      ZT = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      IT = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      tT = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      QT = new RegExp(`^${tT}$`);

    function HT(TT) {
      let wT = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return TT.precision ? wT = `${wT}\\.\\d{${TT.precision}}` : null == TT.precision && (wT = `${wT}(\\.\\d+)?`), wT
    }

    function Tw(TT) {
      let wT = `${tT}T${HT(TT)}`;
      const NT = [];
      return NT.push(TT.local ? "Z?" : "Z"), TT.offset && NT.push("([+-]\\d{2}:?\\d{2})"), wT = `${wT}(${NT.join("|")})`, new RegExp(`^${wT}$`)
    }

    function ww(TT, wT) {
      return !("v4" !== wT && wT || !CT.test(TT)) || !("v6" !== wT && wT || !ZT.test(TT))
    }
    class Nw extends qT {
      _parse(TT) {
        this._def.coerce && (TT.data = String(TT.data));
        if (this._getType(TT) !== mT.string) {
          const wT = this._getOrReturnCtx(TT);
          return MT(wT, {
            code: BT.invalid_type,
            expected: mT.string,
            received: wT.parsedType
          }), fT
        }
        const wT = new uT;
        let NT;
        for (const yT of this._def.checks)
          if ("min" === yT.kind) TT.data.length < yT.value && (NT = this._getOrReturnCtx(TT, NT), MT(NT, {
            code: BT.too_small,
            minimum: yT.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: yT.message
          }), wT.xJ());
          else if ("max" === yT.kind) TT.data.length > yT.value && (NT = this._getOrReturnCtx(TT, NT), MT(NT, {
          code: BT.too_big,
          maximum: yT.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: yT.message
        }), wT.xJ());
        else if ("length" === yT.kind) {
          const dT = TT.data.length > yT.value,
            rT = TT.data.length < yT.value;
          (dT || rT) && (NT = this._getOrReturnCtx(TT, NT), dT ? MT(NT, {
            code: BT.too_big,
            maximum: yT.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: yT.message
          }) : rT && MT(NT, {
            code: BT.too_small,
            minimum: yT.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: yT.message
          }), wT.xJ())
        } else if ("email" === yT.kind) JT.test(TT.data) || (NT = this._getOrReturnCtx(TT, NT), MT(NT, {
          validation: "email",
          code: BT.invalid_string,
          message: yT.message
        }), wT.xJ());
        else if ("emoji" === yT.kind) OT || (OT = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), OT.test(TT.data) || (NT = this._getOrReturnCtx(TT, NT), MT(NT, {
          validation: "emoji",
          code: BT.invalid_string,
          message: yT.message
        }), wT.xJ());
        else if ("uuid" === yT.kind) pT.test(TT.data) || (NT = this._getOrReturnCtx(TT, NT), MT(NT, {
          validation: "uuid",
          code: BT.invalid_string,
          message: yT.message
        }), wT.xJ());
        else if ("nanoid" === yT.kind) nT.test(TT.data) || (NT = this._getOrReturnCtx(TT, NT), MT(NT, {
          validation: "nanoid",
          code: BT.invalid_string,
          message: yT.message
        }), wT.xJ());
        else if ("cuid" === yT.kind) zT.test(TT.data) || (NT = this._getOrReturnCtx(TT, NT), MT(NT, {
          validation: "cuid",
          code: BT.invalid_string,
          message: yT.message
        }), wT.xJ());
        else if ("cuid2" === yT.kind) sT.test(TT.data) || (NT = this._getOrReturnCtx(TT, NT), MT(NT, {
          validation: "cuid2",
          code: BT.invalid_string,
          message: yT.message
        }), wT.xJ());
        else if ("ulid" === yT.kind) aT.test(TT.data) || (NT = this._getOrReturnCtx(TT, NT), MT(NT, {
          validation: "ulid",
          code: BT.invalid_string,
          message: yT.message
        }), wT.xJ());
        else if ("url" === yT.kind) try {
          new URL(TT.data)
        } catch (dT) {
          NT = this._getOrReturnCtx(TT, NT), MT(NT, {
            validation: "url",
            code: BT.invalid_string,
            message: yT.message
          }), wT.xJ()
        } else if ("regex" === yT.kind) {
          yT.regex.lastIndex = 0;
          yT.regex.test(TT.data) || (NT = this._getOrReturnCtx(TT, NT), MT(NT, {
            validation: "regex",
            code: BT.invalid_string,
            message: yT.message
          }), wT.xJ())
        } else if ("trim" === yT.kind) TT.data = TT.data.trim();
        else if ("includes" === yT.kind) TT.data.includes(yT.value, yT.position) || (NT = this._getOrReturnCtx(TT, NT), MT(NT, {
          code: BT.invalid_string,
          validation: {
            includes: yT.value,
            position: yT.position
          },
          message: yT.message
        }), wT.xJ());
        else if ("toLowerCase" === yT.kind) TT.data = TT.data.toLowerCase();
        else if ("toUpperCase" === yT.kind) TT.data = TT.data.toUpperCase();
        else if ("startsWith" === yT.kind) TT.data.startsWith(yT.value) || (NT = this._getOrReturnCtx(TT, NT), MT(NT, {
          code: BT.invalid_string,
          validation: {
            startsWith: yT.value
          },
          message: yT.message
        }), wT.xJ());
        else if ("endsWith" === yT.kind) TT.data.endsWith(yT.value) || (NT = this._getOrReturnCtx(TT, NT), MT(NT, {
          code: BT.invalid_string,
          validation: {
            endsWith: yT.value
          },
          message: yT.message
        }), wT.xJ());
        else if ("datetime" === yT.kind) {
          Tw(yT).test(TT.data) || (NT = this._getOrReturnCtx(TT, NT), MT(NT, {
            code: BT.invalid_string,
            validation: "datetime",
            message: yT.message
          }), wT.xJ())
        } else if ("date" === yT.kind) {
          QT.test(TT.data) || (NT = this._getOrReturnCtx(TT, NT), MT(NT, {
            code: BT.invalid_string,
            validation: "date",
            message: yT.message
          }), wT.xJ())
        } else if ("time" === yT.kind) {
          new RegExp(`^${HT(yT)}$`).test(TT.data) || (NT = this._getOrReturnCtx(TT, NT), MT(NT, {
            code: BT.invalid_string,
            validation: "time",
            message: yT.message
          }), wT.xJ())
        } else "duration" === yT.kind ? vT.test(TT.data) || (NT = this._getOrReturnCtx(TT, NT), MT(NT, {
          validation: "duration",
          code: BT.invalid_string,
          message: yT.message
        }), wT.xJ()) : "ip" === yT.kind ? ww(TT.data, yT.version) || (NT = this._getOrReturnCtx(TT, NT), MT(NT, {
          validation: "ip",
          code: BT.invalid_string,
          message: yT.message
        }), wT.xJ()) : "base64" === yT.kind ? IT.test(TT.data) || (NT = this._getOrReturnCtx(TT, NT), MT(NT, {
          validation: "base64",
          code: BT.invalid_string,
          message: yT.message
        }), wT.xJ()) : GT.assertNever(yT);
        return {
          status: wT.value,
          value: TT.data
        }
      }
      _regex(TT, wT, NT) {
        return this.refinement((wT => TT.test(wT)), {
          validation: wT,
          code: BT.invalid_string,
          ...ET.errToObj(NT)
        })
      }
      _addCheck(TT) {
        return new Nw({
          ...this._def,
          checks: [...this._def.checks, TT]
        })
      }
      email(TT) {
        return this._addCheck({
          kind: "email",
          ...ET.errToObj(TT)
        })
      }
      url(TT) {
        return this._addCheck({
          kind: "url",
          ...ET.errToObj(TT)
        })
      }
      emoji(TT) {
        return this._addCheck({
          kind: "emoji",
          ...ET.errToObj(TT)
        })
      }
      uuid(TT) {
        return this._addCheck({
          kind: "uuid",
          ...ET.errToObj(TT)
        })
      }
      nanoid(TT) {
        return this._addCheck({
          kind: "nanoid",
          ...ET.errToObj(TT)
        })
      }
      cuid(TT) {
        return this._addCheck({
          kind: "cuid",
          ...ET.errToObj(TT)
        })
      }
      cuid2(TT) {
        return this._addCheck({
          kind: "cuid2",
          ...ET.errToObj(TT)
        })
      }
      ulid(TT) {
        return this._addCheck({
          kind: "ulid",
          ...ET.errToObj(TT)
        })
      }
      base64(TT) {
        return this._addCheck({
          kind: "base64",
          ...ET.errToObj(TT)
        })
      }
      ip(TT) {
        return this._addCheck({
          kind: "ip",
          ...ET.errToObj(TT)
        })
      }
      datetime(TT) {
        var wT, NT;
        return "string" === typeof TT ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: TT
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === TT || void 0 === TT ? void 0 : TT.precision) ? null : null === TT || void 0 === TT ? void 0 : TT.precision,
          offset: null !== (wT = null === TT || void 0 === TT ? void 0 : TT.offset) && void 0 !== wT && wT,
          local: null !== (NT = null === TT || void 0 === TT ? void 0 : TT.local) && void 0 !== NT && NT,
          ...ET.errToObj(null === TT || void 0 === TT ? void 0 : TT.message)
        })
      }
      date(TT) {
        return this._addCheck({
          kind: "date",
          message: TT
        })
      }
      time(TT) {
        return "string" === typeof TT ? this._addCheck({
          kind: "time",
          precision: null,
          message: TT
        }) : this._addCheck({
          kind: "time",
          precision: "undefined" === typeof(null === TT || void 0 === TT ? void 0 : TT.precision) ? null : null === TT || void 0 === TT ? void 0 : TT.precision,
          ...ET.errToObj(null === TT || void 0 === TT ? void 0 : TT.message)
        })
      }
      duration(TT) {
        return this._addCheck({
          kind: "duration",
          ...ET.errToObj(TT)
        })
      }
      regex(TT, wT) {
        return this._addCheck({
          kind: "regex",
          regex: TT,
          ...ET.errToObj(wT)
        })
      }
      includes(TT, wT) {
        return this._addCheck({
          kind: "includes",
          value: TT,
          position: null === wT || void 0 === wT ? void 0 : wT.position,
          ...ET.errToObj(null === wT || void 0 === wT ? void 0 : wT.message)
        })
      }
      startsWith(TT, wT) {
        return this._addCheck({
          kind: "startsWith",
          value: TT,
          ...ET.errToObj(wT)
        })
      }
      endsWith(TT, wT) {
        return this._addCheck({
          kind: "endsWith",
          value: TT,
          ...ET.errToObj(wT)
        })
      }
      min(TT, wT) {
        return this._addCheck({
          kind: "min",
          value: TT,
          ...ET.errToObj(wT)
        })
      }
      max(TT, wT) {
        return this._addCheck({
          kind: "max",
          value: TT,
          ...ET.errToObj(wT)
        })
      }
      length(TT, wT) {
        return this._addCheck({
          kind: "length",
          value: TT,
          ...ET.errToObj(wT)
        })
      }
      nonempty(TT) {
        return this.min(1, ET.errToObj(TT))
      }
      trim() {
        return new Nw({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new Nw({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new Nw({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((TT => "datetime" === TT.kind))
      }
      get isDate() {
        return !!this._def.checks.find((TT => "date" === TT.kind))
      }
      get isTime() {
        return !!this._def.checks.find((TT => "time" === TT.kind))
      }
      get isDuration() {
        return !!this._def.checks.find((TT => "duration" === TT.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((TT => "email" === TT.kind))
      }
      get isURL() {
        return !!this._def.checks.find((TT => "url" === TT.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((TT => "emoji" === TT.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((TT => "uuid" === TT.kind))
      }
      get isNANOID() {
        return !!this._def.checks.find((TT => "nanoid" === TT.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((TT => "cuid" === TT.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((TT => "cuid2" === TT.kind))
      }
      get isULID() {
        return !!this._def.checks.find((TT => "ulid" === TT.kind))
      }
      get isIP() {
        return !!this._def.checks.find((TT => "ip" === TT.kind))
      }
      get isBase64() {
        return !!this._def.checks.find((TT => "base64" === TT.kind))
      }
      get minLength() {
        let TT = null;
        for (const wT of this._def.checks) "min" === wT.kind && (null === TT || wT.value > TT) && (TT = wT.value);
        return TT
      }
      get maxLength() {
        let TT = null;
        for (const wT of this._def.checks) "max" === wT.kind && (null === TT || wT.value < TT) && (TT = wT.value);
        return TT
      }
    }

    function dw(TT, wT) {
      const NT = (TT.toString().split(".")[1] || "").length,
        dT = (wT.toString().split(".")[1] || "").length,
        yT = NT > dT ? NT : dT;
      return parseInt(TT.toFixed(yT).replace(".", "")) % parseInt(wT.toFixed(yT).replace(".", "")) / Math.pow(10, yT)
    }
    Nw.create = TT => {
      var wT;
      return new Nw({
        checks: [],
        typeName: Zw.ZodString,
        coerce: null !== (wT = null === TT || void 0 === TT ? void 0 : TT.coerce) && void 0 !== wT && wT,
        ...PT(TT)
      })
    };
    class yw extends qT {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(TT) {
        this._def.coerce && (TT.data = Number(TT.data));
        if (this._getType(TT) !== mT.number) {
          const wT = this._getOrReturnCtx(TT);
          return MT(wT, {
            code: BT.invalid_type,
            expected: mT.number,
            received: wT.parsedType
          }), fT
        }
        let wT;
        const NT = new uT;
        for (const dT of this._def.checks)
          if ("int" === dT.kind) GT.isInteger(TT.data) || (wT = this._getOrReturnCtx(TT, wT), MT(wT, {
            code: BT.invalid_type,
            expected: "integer",
            received: "float",
            message: dT.message
          }), NT.xJ());
          else if ("min" === dT.kind) {
          (dT.inclusive ? TT.data < dT.value : TT.data <= dT.value) && (wT = this._getOrReturnCtx(TT, wT), MT(wT, {
            code: BT.too_small,
            minimum: dT.value,
            type: "number",
            inclusive: dT.inclusive,
            exact: !1,
            message: dT.message
          }), NT.xJ())
        } else if ("max" === dT.kind) {
          (dT.inclusive ? TT.data > dT.value : TT.data >= dT.value) && (wT = this._getOrReturnCtx(TT, wT), MT(wT, {
            code: BT.too_big,
            maximum: dT.value,
            type: "number",
            inclusive: dT.inclusive,
            exact: !1,
            message: dT.message
          }), NT.xJ())
        } else "multipleOf" === dT.kind ? 0 !== dw(TT.data, dT.value) && (wT = this._getOrReturnCtx(TT, wT), MT(wT, {
          code: BT.not_multiple_of,
          multipleOf: dT.value,
          message: dT.message
        }), NT.xJ()) : "finite" === dT.kind ? Number.isFinite(TT.data) || (wT = this._getOrReturnCtx(TT, wT), MT(wT, {
          code: BT.not_finite,
          message: dT.message
        }), NT.xJ()) : GT.assertNever(dT);
        return {
          status: NT.value,
          value: TT.data
        }
      }
      gte(TT, wT) {
        return this.setLimit("min", TT, !0, ET.toString(wT))
      }
      gt(TT, wT) {
        return this.setLimit("min", TT, !1, ET.toString(wT))
      }
      lte(TT, wT) {
        return this.setLimit("max", TT, !0, ET.toString(wT))
      }
      lt(TT, wT) {
        return this.setLimit("max", TT, !1, ET.toString(wT))
      }
      setLimit(TT, wT, NT, dT) {
        return new yw({
          ...this._def,
          checks: [...this._def.checks, {
            kind: TT,
            value: wT,
            inclusive: NT,
            message: ET.toString(dT)
          }]
        })
      }
      _addCheck(TT) {
        return new yw({
          ...this._def,
          checks: [...this._def.checks, TT]
        })
      }
      int(TT) {
        return this._addCheck({
          kind: "int",
          message: ET.toString(TT)
        })
      }
      positive(TT) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: ET.toString(TT)
        })
      }
      negative(TT) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: ET.toString(TT)
        })
      }
      nonpositive(TT) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: ET.toString(TT)
        })
      }
      nonnegative(TT) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: ET.toString(TT)
        })
      }
      multipleOf(TT, wT) {
        return this._addCheck({
          kind: "multipleOf",
          value: TT,
          message: ET.toString(wT)
        })
      }
      finite(TT) {
        return this._addCheck({
          kind: "finite",
          message: ET.toString(TT)
        })
      }
      safe(TT) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: ET.toString(TT)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: ET.toString(TT)
        })
      }
      get minValue() {
        let TT = null;
        for (const wT of this._def.checks) "min" === wT.kind && (null === TT || wT.value > TT) && (TT = wT.value);
        return TT
      }
      get maxValue() {
        let TT = null;
        for (const wT of this._def.checks) "max" === wT.kind && (null === TT || wT.value < TT) && (TT = wT.value);
        return TT
      }
      get isInt() {
        return !!this._def.checks.find((TT => "int" === TT.kind || "multipleOf" === TT.kind && GT.isInteger(TT.value)))
      }
      get isFinite() {
        let TT = null,
          wT = null;
        for (const NT of this._def.checks) {
          if ("finite" === NT.kind || "int" === NT.kind || "multipleOf" === NT.kind) return !0;
          "min" === NT.kind ? (null === wT || NT.value > wT) && (wT = NT.value) : "max" === NT.kind && (null === TT || NT.value < TT) && (TT = NT.value)
        }
        return Number.isFinite(wT) && Number.isFinite(TT)
      }
    }
    yw.create = TT => new yw({
      checks: [],
      typeName: Zw.ZodNumber,
      coerce: (null === TT || void 0 === TT ? void 0 : TT.coerce) || !1,
      ...PT(TT)
    });
    class rw extends qT {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(TT) {
        this._def.coerce && (TT.data = BigInt(TT.data));
        if (this._getType(TT) !== mT.bigint) {
          const wT = this._getOrReturnCtx(TT);
          return MT(wT, {
            code: BT.invalid_type,
            expected: mT.bigint,
            received: wT.parsedType
          }), fT
        }
        let wT;
        const NT = new uT;
        for (const dT of this._def.checks)
          if ("min" === dT.kind) {
            (dT.inclusive ? TT.data < dT.value : TT.data <= dT.value) && (wT = this._getOrReturnCtx(TT, wT), MT(wT, {
              code: BT.too_small,
              type: "bigint",
              minimum: dT.value,
              inclusive: dT.inclusive,
              message: dT.message
            }), NT.xJ())
          } else if ("max" === dT.kind) {
          (dT.inclusive ? TT.data > dT.value : TT.data >= dT.value) && (wT = this._getOrReturnCtx(TT, wT), MT(wT, {
            code: BT.too_big,
            type: "bigint",
            maximum: dT.value,
            inclusive: dT.inclusive,
            message: dT.message
          }), NT.xJ())
        } else "multipleOf" === dT.kind ? TT.data % dT.value !== BigInt(0) && (wT = this._getOrReturnCtx(TT, wT), MT(wT, {
          code: BT.not_multiple_of,
          multipleOf: dT.value,
          message: dT.message
        }), NT.xJ()) : GT.assertNever(dT);
        return {
          status: NT.value,
          value: TT.data
        }
      }
      gte(TT, wT) {
        return this.setLimit("min", TT, !0, ET.toString(wT))
      }
      gt(TT, wT) {
        return this.setLimit("min", TT, !1, ET.toString(wT))
      }
      lte(TT, wT) {
        return this.setLimit("max", TT, !0, ET.toString(wT))
      }
      lt(TT, wT) {
        return this.setLimit("max", TT, !1, ET.toString(wT))
      }
      setLimit(TT, wT, NT, dT) {
        return new rw({
          ...this._def,
          checks: [...this._def.checks, {
            kind: TT,
            value: wT,
            inclusive: NT,
            message: ET.toString(dT)
          }]
        })
      }
      _addCheck(TT) {
        return new rw({
          ...this._def,
          checks: [...this._def.checks, TT]
        })
      }
      positive(TT) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: ET.toString(TT)
        })
      }
      negative(TT) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: ET.toString(TT)
        })
      }
      nonpositive(TT) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: ET.toString(TT)
        })
      }
      nonnegative(TT) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: ET.toString(TT)
        })
      }
      multipleOf(TT, wT) {
        return this._addCheck({
          kind: "multipleOf",
          value: TT,
          message: ET.toString(wT)
        })
      }
      get minValue() {
        let TT = null;
        for (const wT of this._def.checks) "min" === wT.kind && (null === TT || wT.value > TT) && (TT = wT.value);
        return TT
      }
      get maxValue() {
        let TT = null;
        for (const wT of this._def.checks) "max" === wT.kind && (null === TT || wT.value < TT) && (TT = wT.value);
        return TT
      }
    }
    rw.create = TT => {
      var wT;
      return new rw({
        checks: [],
        typeName: Zw.ZodBigInt,
        coerce: null !== (wT = null === TT || void 0 === TT ? void 0 : TT.coerce) && void 0 !== wT && wT,
        ...PT(TT)
      })
    };
    class xw extends qT {
      _parse(TT) {
        this._def.coerce && (TT.data = Boolean(TT.data));
        if (this._getType(TT) !== mT.boolean) {
          const wT = this._getOrReturnCtx(TT);
          return MT(wT, {
            code: BT.invalid_type,
            expected: mT.boolean,
            received: wT.parsedType
          }), fT
        }
        return XT(TT.data)
      }
    }
    xw.create = TT => new xw({
      typeName: Zw.ZodBoolean,
      coerce: (null === TT || void 0 === TT ? void 0 : TT.coerce) || !1,
      ...PT(TT)
    });
    class Yw extends qT {
      _parse(TT) {
        this._def.coerce && (TT.data = new Date(TT.data));
        if (this._getType(TT) !== mT.date) {
          const wT = this._getOrReturnCtx(TT);
          return MT(wT, {
            code: BT.invalid_type,
            expected: mT.date,
            received: wT.parsedType
          }), fT
        }
        if (isNaN(TT.data.getTime())) {
          return MT(this._getOrReturnCtx(TT), {
            code: BT.invalid_date
          }), fT
        }
        const wT = new uT;
        let NT;
        for (const dT of this._def.checks) "min" === dT.kind ? TT.data.getTime() < dT.value && (NT = this._getOrReturnCtx(TT, NT), MT(NT, {
          code: BT.too_small,
          message: dT.message,
          inclusive: !0,
          exact: !1,
          minimum: dT.value,
          type: "date"
        }), wT.xJ()) : "max" === dT.kind ? TT.data.getTime() > dT.value && (NT = this._getOrReturnCtx(TT, NT), MT(NT, {
          code: BT.too_big,
          message: dT.message,
          inclusive: !0,
          exact: !1,
          maximum: dT.value,
          type: "date"
        }), wT.xJ()) : GT.assertNever(dT);
        return {
          status: wT.value,
          value: new Date(TT.data.getTime())
        }
      }
      _addCheck(TT) {
        return new Yw({
          ...this._def,
          checks: [...this._def.checks, TT]
        })
      }
      min(TT, wT) {
        return this._addCheck({
          kind: "min",
          value: TT.getTime(),
          message: ET.toString(wT)
        })
      }
      max(TT, wT) {
        return this._addCheck({
          kind: "max",
          value: TT.getTime(),
          message: ET.toString(wT)
        })
      }
      get minDate() {
        let TT = null;
        for (const wT of this._def.checks) "min" === wT.kind && (null === TT || wT.value > TT) && (TT = wT.value);
        return null != TT ? new Date(TT) : null
      }
      get maxDate() {
        let TT = null;
        for (const wT of this._def.checks) "max" === wT.kind && (null === TT || wT.value < TT) && (TT = wT.value);
        return null != TT ? new Date(TT) : null
      }
    }
    Yw.create = TT => new Yw({
      checks: [],
      coerce: (null === TT || void 0 === TT ? void 0 : TT.coerce) || !1,
      typeName: Zw.ZodDate,
      ...PT(TT)
    });
    class Gw extends qT {
      _parse(TT) {
        if (this._getType(TT) !== mT.symbol) {
          const wT = this._getOrReturnCtx(TT);
          return MT(wT, {
            code: BT.invalid_type,
            expected: mT.symbol,
            received: wT.parsedType
          }), fT
        }
        return XT(TT.data)
      }
    }
    Gw.create = TT => new Gw({
      typeName: Zw.ZodSymbol,
      ...PT(TT)
    });
    class ow extends qT {
      _parse(TT) {
        if (this._getType(TT) !== mT.undefined) {
          const wT = this._getOrReturnCtx(TT);
          return MT(wT, {
            code: BT.invalid_type,
            expected: mT.undefined,
            received: wT.parsedType
          }), fT
        }
        return XT(TT.data)
      }
    }
    ow.create = TT => new ow({
      typeName: Zw.ZodUndefined,
      ...PT(TT)
    });
    class Vw extends qT {
      _parse(TT) {
        if (this._getType(TT) !== mT.null) {
          const wT = this._getOrReturnCtx(TT);
          return MT(wT, {
            code: BT.invalid_type,
            expected: mT.null,
            received: wT.parsedType
          }), fT
        }
        return XT(TT.data)
      }
    }
    Vw.create = TT => new Vw({
      typeName: Zw.ZodNull,
      ...PT(TT)
    });
    class hw extends qT {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(TT) {
        return XT(TT.data)
      }
    }
    hw.create = TT => new hw({
      typeName: Zw.ZodAny,
      ...PT(TT)
    });
    class mw extends qT {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(TT) {
        return XT(TT.data)
      }
    }
    mw.create = TT => new mw({
      typeName: Zw.ZodUnknown,
      ...PT(TT)
    });
    class Ww extends qT {
      _parse(TT) {
        const wT = this._getOrReturnCtx(TT);
        return MT(wT, {
          code: BT.invalid_type,
          expected: mT.never,
          received: wT.parsedType
        }), fT
      }
    }
    Ww.create = TT => new Ww({
      typeName: Zw.ZodNever,
      ...PT(TT)
    });
    class Bw extends qT {
      _parse(TT) {
        if (this._getType(TT) !== mT.undefined) {
          const wT = this._getOrReturnCtx(TT);
          return MT(wT, {
            code: BT.invalid_type,
            expected: mT.void,
            received: wT.parsedType
          }), fT
        }
        return XT(TT.data)
      }
    }
    Bw.create = TT => new Bw({
      typeName: Zw.ZodVoid,
      ...PT(TT)
    });
    class Fw extends qT {
      _parse(TT) {
        const {
          ctx: wT,
          status: NT
        } = this._processInputParams(TT), dT = this._def;
        if (wT.parsedType !== mT.array) return MT(wT, {
          code: BT.invalid_type,
          expected: mT.array,
          received: wT.parsedType
        }), fT;
        if (null !== dT.exactLength) {
          const TT = wT.data.length > dT.exactLength.value,
            yT = wT.data.length < dT.exactLength.value;
          (TT || yT) && (MT(wT, {
            code: TT ? BT.too_big : BT.too_small,
            minimum: yT ? dT.exactLength.value : void 0,
            maximum: TT ? dT.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: dT.exactLength.message
          }), NT.xJ())
        }
        if (null !== dT.minLength && wT.data.length < dT.minLength.value && (MT(wT, {
            code: BT.too_small,
            minimum: dT.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: dT.minLength.message
          }), NT.xJ()), null !== dT.maxLength && wT.data.length > dT.maxLength.value && (MT(wT, {
            code: BT.too_big,
            maximum: dT.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: dT.maxLength.message
          }), NT.xJ()), wT.common.async) return Promise.all([...wT.data].map(((TT, NT) => dT.type._parseAsync(new KT(wT, TT, wT.path, NT))))).then((TT => uT.mergeArray(NT, TT)));
        const yT = [...wT.data].map(((TT, NT) => dT.type._parseSync(new KT(wT, TT, wT.path, NT))));
        return uT.mergeArray(NT, yT)
      }
      get element() {
        return this._def.type
      }
      min(TT, wT) {
        return new Fw({
          ...this._def,
          minLength: {
            value: TT,
            message: ET.toString(wT)
          }
        })
      }
      max(TT, wT) {
        return new Fw({
          ...this._def,
          maxLength: {
            value: TT,
            message: ET.toString(wT)
          }
        })
      }
      length(TT, wT) {
        return new Fw({
          ...this._def,
          exactLength: {
            value: TT,
            message: ET.toString(wT)
          }
        })
      }
      nonempty(TT) {
        return this.min(1, TT)
      }
    }

    function Rw(TT) {
      if (TT instanceof Sw) {
        const wT = {};
        for (const NT in TT.shape) {
          const dT = TT.shape[NT];
          wT[NT] = Pw.create(Rw(dT))
        }
        return new Sw({
          ...TT._def,
          shape: () => wT
        })
      }
      return TT instanceof Fw ? new Fw({
        ...TT._def,
        type: Rw(TT.element)
      }) : TT instanceof Pw ? Pw.create(Rw(TT.unwrap())) : TT instanceof qw ? qw.create(Rw(TT.unwrap())) : TT instanceof kw ? kw.create(TT.items.map((TT => Rw(TT)))) : TT
    }
    Fw.create = (TT, wT) => new Fw({
      type: TT,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: Zw.ZodArray,
      ...PT(wT)
    });
    class Sw extends qT {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const TT = this._def.shape(),
          wT = GT.objectKeys(TT);
        return this._cached = {
          shape: TT,
          keys: wT
        }
      }
      _parse(TT) {
        if (this._getType(TT) !== mT.object) {
          const wT = this._getOrReturnCtx(TT);
          return MT(wT, {
            code: BT.invalid_type,
            expected: mT.object,
            received: wT.parsedType
          }), fT
        }
        const {
          status: wT,
          ctx: NT
        } = this._processInputParams(TT), {
          shape: dT,
          keys: yT
        } = this._getCached(), rT = [];
        if (!(this._def.catchall instanceof Ww && "strip" === this._def.unknownKeys))
          for (const YT in NT.data) yT.includes(YT) || rT.push(YT);
        const xT = [];
        for (const YT of yT) {
          const TT = dT[YT],
            wT = NT.data[YT];
          xT.push({
            key: {
              status: "valid",
              value: YT
            },
            value: TT._parse(new KT(NT, wT, NT.path, YT)),
            alwaysSet: YT in NT.data
          })
        }
        if (this._def.catchall instanceof Ww) {
          const TT = this._def.unknownKeys;
          if ("passthrough" === TT)
            for (const wT of rT) xT.push({
              key: {
                status: "valid",
                value: wT
              },
              value: {
                status: "valid",
                value: NT.data[wT]
              }
            });
          else if ("strict" === TT) rT.length > 0 && (MT(NT, {
            code: BT.unrecognized_keys,
            keys: rT
          }), wT.xJ());
          else if ("strip" !== TT) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const TT = this._def.catchall;
          for (const wT of rT) {
            const dT = NT.data[wT];
            xT.push({
              key: {
                status: "valid",
                value: wT
              },
              value: TT._parse(new KT(NT, dT, NT.path, wT)),
              alwaysSet: wT in NT.data
            })
          }
        }
        return NT.common.async ? Promise.resolve().then((async () => {
          const TT = [];
          for (const wT of xT) {
            const NT = await wT.key,
              dT = await wT.value;
            TT.push({
              key: NT,
              value: dT,
              alwaysSet: wT.alwaysSet
            })
          }
          return TT
        })).then((TT => uT.mergeObjectSync(wT, TT))) : uT.mergeObjectSync(wT, xT)
      }
      get shape() {
        return this._def.shape()
      }
      strict(TT) {
        return ET.errToObj, new Sw({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== TT ? {
            errorMap: (wT, NT) => {
              var dT, yT, rT, xT;
              const YT = null !== (rT = null === (yT = (dT = this._def).errorMap) || void 0 === yT ? void 0 : yT.call(dT, wT, NT).message) && void 0 !== rT ? rT : NT.defaultError;
              return "unrecognized_keys" === wT.code ? {
                message: null !== (xT = ET.errToObj(TT).message) && void 0 !== xT ? xT : YT
              } : {
                message: YT
              }
            }
          } : {}
        })
      }
      strip() {
        return new Sw({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new Sw({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(TT) {
        return new Sw({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...TT
          })
        })
      }
      merge(TT) {
        return new Sw({
          unknownKeys: TT._def.unknownKeys,
          catchall: TT._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...TT._def.shape()
          }),
          typeName: Zw.ZodObject
        })
      }
      setKey(TT, wT) {
        return this.augment({
          [TT]: wT
        })
      }
      catchall(TT) {
        return new Sw({
          ...this._def,
          catchall: TT
        })
      }
      XW(TT) {
        const wT = {};
        return GT.objectKeys(TT).forEach((NT => {
          TT[NT] && this.shape[NT] && (wT[NT] = this.shape[NT])
        })), new Sw({
          ...this._def,
          shape: () => wT
        })
      }
      omit(TT) {
        const wT = {};
        return GT.objectKeys(this.shape).forEach((NT => {
          TT[NT] || (wT[NT] = this.shape[NT])
        })), new Sw({
          ...this._def,
          shape: () => wT
        })
      }
      deepPartial() {
        return Rw(this)
      }
      partial(TT) {
        const wT = {};
        return GT.objectKeys(this.shape).forEach((NT => {
          const dT = this.shape[NT];
          TT && !TT[NT] ? wT[NT] = dT : wT[NT] = dT.optional()
        })), new Sw({
          ...this._def,
          shape: () => wT
        })
      }
      required(TT) {
        const wT = {};
        return GT.objectKeys(this.shape).forEach((NT => {
          if (TT && !TT[NT]) wT[NT] = this.shape[NT];
          else {
            let TT = this.shape[NT];
            for (; TT instanceof Pw;) TT = TT._def.innerType;
            wT[NT] = TT
          }
        })), new Sw({
          ...this._def,
          shape: () => wT
        })
      }
      keyof() {
        return Lw(GT.objectKeys(this.shape))
      }
    }
    Sw.create = (TT, wT) => new Sw({
      shape: () => TT,
      unknownKeys: "strip",
      catchall: Ww.create(),
      typeName: Zw.ZodObject,
      ...PT(wT)
    }), Sw.strictCreate = (TT, wT) => new Sw({
      shape: () => TT,
      unknownKeys: "strict",
      catchall: Ww.create(),
      typeName: Zw.ZodObject,
      ...PT(wT)
    }), Sw.lazycreate = (TT, wT) => new Sw({
      shape: TT,
      unknownKeys: "strip",
      catchall: Ww.create(),
      typeName: Zw.ZodObject,
      ...PT(wT)
    });
    class Aw extends qT {
      _parse(TT) {
        const {
          ctx: wT
        } = this._processInputParams(TT), NT = this._def.options;
        if (wT.common.async) return Promise.all(NT.map((async TT => {
          const NT = {
            ...wT,
            common: {
              ...wT.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await TT._parseAsync({
              data: wT.data,
              path: wT.path,
              parent: NT
            }),
            ctx: NT
          }
        }))).then((function(TT) {
          for (const wT of TT)
            if ("valid" === wT.result.status) return wT.result;
          for (const dT of TT)
            if ("xJ" === dT.result.status) return wT.common.issues.push(...dT.ctx.common.issues), dT.result;
          const NT = TT.map((TT => new FT(TT.ctx.common.issues)));
          return MT(wT, {
            code: BT.invalid_union,
            unionErrors: NT
          }), fT
        }));
        {
          let TT;
          const dT = [];
          for (const rT of NT) {
            const NT = {
                ...wT,
                common: {
                  ...wT.common,
                  issues: []
                },
                parent: null
              },
              yT = rT._parseSync({
                data: wT.data,
                path: wT.path,
                parent: NT
              });
            if ("valid" === yT.status) return yT;
            "xJ" !== yT.status || TT || (TT = {
              result: yT,
              ctx: NT
            }), NT.common.issues.length && dT.push(NT.common.issues)
          }
          if (TT) return wT.common.issues.push(...TT.ctx.common.issues), TT.result;
          const yT = dT.map((TT => new FT(TT)));
          return MT(wT, {
            code: BT.invalid_union,
            unionErrors: yT
          }), fT
        }
      }
      get options() {
        return this._def.options
      }
    }
    Aw.create = (TT, wT) => new Aw({
      options: TT,
      typeName: Zw.ZodUnion,
      ...PT(wT)
    });
    const Dw = TT => TT instanceof gw ? Dw(TT.schema) : TT instanceof jw ? Dw(TT.innerType()) : TT instanceof ew ? [TT.value] : TT instanceof Ew ? TT.options : TT instanceof iw ? GT.objectValues(TT.enum) : TT instanceof zw ? Dw(TT._def.innerType) : TT instanceof ow ? [void 0] : TT instanceof Vw ? [null] : TT instanceof Pw ? [void 0, ...Dw(TT.unwrap())] : TT instanceof qw ? [null, ...Dw(TT.unwrap())] : TT instanceof nw || TT instanceof Jw ? Dw(TT.unwrap()) : TT instanceof sw ? Dw(TT._def.innerType) : [];
    class Mw extends qT {
      _parse(TT) {
        const {
          ctx: wT
        } = this._processInputParams(TT);
        if (wT.parsedType !== mT.object) return MT(wT, {
          code: BT.invalid_type,
          expected: mT.object,
          received: wT.parsedType
        }), fT;
        const NT = this.discriminator,
          dT = wT.data[NT],
          yT = this.optionsMap.get(dT);
        return yT ? wT.common.async ? yT._parseAsync({
          data: wT.data,
          path: wT.path,
          parent: wT
        }) : yT._parseSync({
          data: wT.data,
          path: wT.path,
          parent: wT
        }) : (MT(wT, {
          code: BT.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [NT]
        }), fT)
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
      static create(TT, wT, NT) {
        const dT = new Map;
        for (const yT of wT) {
          const wT = Dw(yT.shape[TT]);
          if (!wT.length) throw new Error(`A discriminator value for key \`${TT}\` could not be extracted from all schema options`);
          for (const NT of wT) {
            if (dT.has(NT)) throw new Error(`Discriminator property ${String(TT)} has duplicate value ${String(NT)}`);
            dT.set(NT, yT)
          }
        }
        return new Mw({
          typeName: Zw.ZodDiscriminatedUnion,
          discriminator: TT,
          options: wT,
          optionsMap: dT,
          ...PT(NT)
        })
      }
    }

    function uw(TT, wT) {
      const NT = WT(TT),
        dT = WT(wT);
      if (TT === wT) return {
        valid: !0,
        data: TT
      };
      if (NT === mT.object && dT === mT.object) {
        const NT = GT.objectKeys(wT),
          dT = GT.objectKeys(TT).filter((TT => -1 !== NT.indexOf(TT))),
          yT = {
            ...TT,
            ...wT
          };
        for (const rT of dT) {
          const NT = uw(TT[rT], wT[rT]);
          if (!NT.valid) return {
            valid: !1
          };
          yT[rT] = NT.data
        }
        return {
          valid: !0,
          data: yT
        }
      }
      if (NT === mT.array && dT === mT.array) {
        if (TT.length !== wT.length) return {
          valid: !1
        };
        const NT = [];
        for (let dT = 0; dT < TT.length; dT++) {
          const yT = uw(TT[dT], wT[dT]);
          if (!yT.valid) return {
            valid: !1
          };
          NT.push(yT.data)
        }
        return {
          valid: !0,
          data: NT
        }
      }
      return NT === mT.date && dT === mT.date && +TT === +wT ? {
        valid: !0,
        data: TT
      } : {
        valid: !1
      }
    }
    class fw extends qT {
      _parse(TT) {
        const {
          status: wT,
          ctx: NT
        } = this._processInputParams(TT), dT = (TT, dT) => {
          if (UT(TT) || UT(dT)) return fT;
          const yT = uw(TT.value, dT.value);
          return yT.valid ? ((lT(TT) || lT(dT)) && wT.xJ(), {
            status: wT.value,
            value: yT.data
          }) : (MT(NT, {
            code: BT.invalid_intersection_types
          }), fT)
        };
        return NT.common.async ? Promise.all([this._def.left._parseAsync({
          data: NT.data,
          path: NT.path,
          parent: NT
        }), this._def.right._parseAsync({
          data: NT.data,
          path: NT.path,
          parent: NT
        })]).then((TT => {
          let [wT, NT] = TT;
          return dT(wT, NT)
        })) : dT(this._def.left._parseSync({
          data: NT.data,
          path: NT.path,
          parent: NT
        }), this._def.right._parseSync({
          data: NT.data,
          path: NT.path,
          parent: NT
        }))
      }
    }
    fw.create = (TT, wT, NT) => new fw({
      left: TT,
      right: wT,
      typeName: Zw.ZodIntersection,
      ...PT(NT)
    });
    class kw extends qT {
      _parse(TT) {
        const {
          status: wT,
          ctx: NT
        } = this._processInputParams(TT);
        if (NT.parsedType !== mT.array) return MT(NT, {
          code: BT.invalid_type,
          expected: mT.array,
          received: NT.parsedType
        }), fT;
        if (NT.data.length < this._def.items.length) return MT(NT, {
          code: BT.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), fT;
        !this._def.rest && NT.data.length > this._def.items.length && (MT(NT, {
          code: BT.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), wT.xJ());
        const dT = [...NT.data].map(((TT, wT) => {
          const dT = this._def.items[wT] || this._def.rest;
          return dT ? dT._parse(new KT(NT, TT, NT.path, wT)) : null
        })).filter((TT => !!TT));
        return NT.common.async ? Promise.all(dT).then((TT => uT.mergeArray(wT, TT))) : uT.mergeArray(wT, dT)
      }
      get items() {
        return this._def.items
      }
      rest(TT) {
        return new kw({
          ...this._def,
          rest: TT
        })
      }
    }
    kw.create = (TT, wT) => {
      if (!Array.isArray(TT)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new kw({
        items: TT,
        typeName: Zw.ZodTuple,
        rest: null,
        ...PT(wT)
      })
    };
    class Xw extends qT {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(TT) {
        const {
          status: wT,
          ctx: NT
        } = this._processInputParams(TT);
        if (NT.parsedType !== mT.object) return MT(NT, {
          code: BT.invalid_type,
          expected: mT.object,
          received: NT.parsedType
        }), fT;
        const dT = [],
          yT = this._def.keyType,
          rT = this._def.valueType;
        for (const xT in NT.data) dT.push({
          key: yT._parse(new KT(NT, xT, NT.path, xT)),
          value: rT._parse(new KT(NT, NT.data[xT], NT.path, xT)),
          alwaysSet: xT in NT.data
        });
        return NT.common.async ? uT.mergeObjectAsync(wT, dT) : uT.mergeObjectSync(wT, dT)
      }
      get element() {
        return this._def.valueType
      }
      static create(TT, wT, NT) {
        return new Xw(wT instanceof qT ? {
          keyType: TT,
          valueType: wT,
          typeName: Zw.ZodRecord,
          ...PT(NT)
        } : {
          keyType: Nw.create(),
          valueType: TT,
          typeName: Zw.ZodRecord,
          ...PT(wT)
        })
      }
    }
    class Uw extends qT {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(TT) {
        const {
          status: wT,
          ctx: NT
        } = this._processInputParams(TT);
        if (NT.parsedType !== mT.map) return MT(NT, {
          code: BT.invalid_type,
          expected: mT.map,
          received: NT.parsedType
        }), fT;
        const dT = this._def.keyType,
          yT = this._def.valueType,
          rT = [...NT.data.entries()].map(((TT, wT) => {
            let [rT, xT] = TT;
            return {
              key: dT._parse(new KT(NT, rT, NT.path, [wT, "key"])),
              value: yT._parse(new KT(NT, xT, NT.path, [wT, "value"]))
            }
          }));
        if (NT.common.async) {
          const TT = new Map;
          return Promise.resolve().then((async () => {
            for (const NT of rT) {
              const dT = await NT.key,
                yT = await NT.value;
              if ("aborted" === dT.status || "aborted" === yT.status) return fT;
              "xJ" !== dT.status && "xJ" !== yT.status || wT.xJ(), TT.set(dT.value, yT.value)
            }
            return {
              status: wT.value,
              value: TT
            }
          }))
        } {
          const TT = new Map;
          for (const NT of rT) {
            const dT = NT.key,
              yT = NT.value;
            if ("aborted" === dT.status || "aborted" === yT.status) return fT;
            "xJ" !== dT.status && "xJ" !== yT.status || wT.xJ(), TT.set(dT.value, yT.value)
          }
          return {
            status: wT.value,
            value: TT
          }
        }
      }
    }
    Uw.create = (TT, wT, NT) => new Uw({
      valueType: wT,
      keyType: TT,
      typeName: Zw.ZodMap,
      ...PT(NT)
    });
    class lw extends qT {
      _parse(TT) {
        const {
          status: wT,
          ctx: NT
        } = this._processInputParams(TT);
        if (NT.parsedType !== mT.set) return MT(NT, {
          code: BT.invalid_type,
          expected: mT.set,
          received: NT.parsedType
        }), fT;
        const dT = this._def;
        null !== dT.minSize && NT.data.size < dT.minSize.value && (MT(NT, {
          code: BT.too_small,
          minimum: dT.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: dT.minSize.message
        }), wT.xJ()), null !== dT.maxSize && NT.data.size > dT.maxSize.value && (MT(NT, {
          code: BT.too_big,
          maximum: dT.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: dT.maxSize.message
        }), wT.xJ());
        const yT = this._def.valueType;

        function rT(TT) {
          const NT = new Set;
          for (const dT of TT) {
            if ("aborted" === dT.status) return fT;
            "xJ" === dT.status && wT.xJ(), NT.add(dT.value)
          }
          return {
            status: wT.value,
            value: NT
          }
        }
        const xT = [...NT.data.values()].map(((TT, wT) => yT._parse(new KT(NT, TT, NT.path, wT))));
        return NT.common.async ? Promise.all(xT).then((TT => rT(TT))) : rT(xT)
      }
      min(TT, wT) {
        return new lw({
          ...this._def,
          minSize: {
            value: TT,
            message: ET.toString(wT)
          }
        })
      }
      max(TT, wT) {
        return new lw({
          ...this._def,
          maxSize: {
            value: TT,
            message: ET.toString(wT)
          }
        })
      }
      size(TT, wT) {
        return this.min(TT, wT).max(TT, wT)
      }
      nonempty(TT) {
        return this.min(1, TT)
      }
    }
    lw.create = (TT, wT) => new lw({
      valueType: TT,
      minSize: null,
      maxSize: null,
      typeName: Zw.ZodSet,
      ...PT(wT)
    });
    class bw extends qT {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(TT) {
        const {
          ctx: wT
        } = this._processInputParams(TT);
        if (wT.parsedType !== mT.function) return MT(wT, {
          code: BT.invalid_type,
          expected: mT.function,
          received: wT.parsedType
        }), fT;

        function NT(TT, NT) {
          return DT({
            data: TT,
            path: wT.path,
            errorMaps: [wT.common.contextualErrorMap, wT.schemaErrorMap, AT(), RT].filter((TT => !!TT)),
            issueData: {
              code: BT.invalid_arguments,
              argumentsError: NT
            }
          })
        }

        function dT(TT, NT) {
          return DT({
            data: TT,
            path: wT.path,
            errorMaps: [wT.common.contextualErrorMap, wT.schemaErrorMap, AT(), RT].filter((TT => !!TT)),
            issueData: {
              code: BT.invalid_return_type,
              returnTypeError: NT
            }
          })
        }
        const yT = {
            errorMap: wT.common.contextualErrorMap
          },
          rT = wT.data;
        if (this._def.returns instanceof Kw) {
          const TT = this;
          return XT((async function() {
            for (var wT = arguments.length, xT = new Array(wT), YT = 0; YT < wT; YT++) xT[YT] = arguments[YT];
            const GT = new FT([]),
              oT = await TT._def.args.parseAsync(xT, yT).catch((TT => {
                throw GT.addIssue(NT(xT, TT)), GT
              })),
              VT = await Reflect.apply(rT, this, oT);
            return await TT._def.returns._def.type.parseAsync(VT, yT).catch((TT => {
              throw GT.addIssue(dT(VT, TT)), GT
            }))
          }))
        } {
          const TT = this;
          return XT((function() {
            for (var wT = arguments.length, xT = new Array(wT), YT = 0; YT < wT; YT++) xT[YT] = arguments[YT];
            const GT = TT._def.args.safeParse(xT, yT);
            if (!GT.success) throw new FT([NT(xT, GT.error)]);
            const oT = Reflect.apply(rT, this, GT.data),
              VT = TT._def.returns.safeParse(oT, yT);
            if (!VT.success) throw new FT([dT(oT, VT.error)]);
            return VT.data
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
        for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
        return new bw({
          ...this._def,
          args: kw.create(wT).rest(mw.create())
        })
      }
      returns(TT) {
        return new bw({
          ...this._def,
          returns: TT
        })
      }
      implement(TT) {
        return this.parse(TT)
      }
      strictImplement(TT) {
        return this.parse(TT)
      }
      static create(TT, wT, NT) {
        return new bw({
          args: TT || kw.create([]).rest(mw.create()),
          returns: wT || mw.create(),
          typeName: Zw.ZodFunction,
          ...PT(NT)
        })
      }
    }
    class gw extends qT {
      get schema() {
        return this._def.getter()
      }
      _parse(TT) {
        const {
          ctx: wT
        } = this._processInputParams(TT);
        return this._def.getter()._parse({
          data: wT.data,
          path: wT.path,
          parent: wT
        })
      }
    }
    gw.create = (TT, wT) => new gw({
      getter: TT,
      typeName: Zw.ZodLazy,
      ...PT(wT)
    });
    class ew extends qT {
      _parse(TT) {
        if (TT.data !== this._def.value) {
          const wT = this._getOrReturnCtx(TT);
          return MT(wT, {
            received: wT.data,
            code: BT.invalid_literal,
            expected: this._def.value
          }), fT
        }
        return {
          status: "valid",
          value: TT.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function Lw(TT, wT) {
      return new Ew({
        values: TT,
        typeName: Zw.ZodEnum,
        ...PT(wT)
      })
    }
    ew.create = (TT, wT) => new ew({
      value: TT,
      typeName: Zw.ZodLiteral,
      ...PT(wT)
    });
    class Ew extends qT {
      constructor() {
        super(...arguments), iT.set(this, void 0)
      }
      _parse(TT) {
        if ("string" !== typeof TT.data) {
          const wT = this._getOrReturnCtx(TT),
            NT = this._def.values;
          return MT(wT, {
            expected: GT.joinValues(NT),
            received: wT.parsedType,
            code: BT.invalid_type
          }), fT
        }
        if (eT(this, iT) || LT(this, iT, new Set(this._def.values)), !eT(this, iT).has(TT.data)) {
          const wT = this._getOrReturnCtx(TT),
            NT = this._def.values;
          return MT(wT, {
            received: wT.data,
            code: BT.invalid_enum_value,
            options: NT
          }), fT
        }
        return XT(TT.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const TT = {};
        for (const wT of this._def.values) TT[wT] = wT;
        return TT
      }
      get Values() {
        const TT = {};
        for (const wT of this._def.values) TT[wT] = wT;
        return TT
      }
      get Enum() {
        const TT = {};
        for (const wT of this._def.values) TT[wT] = wT;
        return TT
      }
      extract(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return Ew.create(TT, {
          ...this._def,
          ...wT
        })
      }
      exclude(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return Ew.create(this.options.filter((wT => !TT.includes(wT))), {
          ...this._def,
          ...wT
        })
      }
    }
    iT = new WeakMap, Ew.create = Lw;
    class iw extends qT {
      constructor() {
        super(...arguments), cT.set(this, void 0)
      }
      _parse(TT) {
        const wT = GT.getValidEnumValues(this._def.values),
          NT = this._getOrReturnCtx(TT);
        if (NT.parsedType !== mT.string && NT.parsedType !== mT.number) {
          const TT = GT.objectValues(wT);
          return MT(NT, {
            expected: GT.joinValues(TT),
            received: NT.parsedType,
            code: BT.invalid_type
          }), fT
        }
        if (eT(this, cT) || LT(this, cT, new Set(GT.getValidEnumValues(this._def.values))), !eT(this, cT).has(TT.data)) {
          const TT = GT.objectValues(wT);
          return MT(NT, {
            received: NT.data,
            code: BT.invalid_enum_value,
            options: TT
          }), fT
        }
        return XT(TT.data)
      }
      get enum() {
        return this._def.values
      }
    }
    cT = new WeakMap, iw.create = (TT, wT) => new iw({
      values: TT,
      typeName: Zw.ZodNativeEnum,
      ...PT(wT)
    });
    class Kw extends qT {
      unwrap() {
        return this._def.type
      }
      _parse(TT) {
        const {
          ctx: wT
        } = this._processInputParams(TT);
        if (wT.parsedType !== mT.promise && !1 === wT.common.async) return MT(wT, {
          code: BT.invalid_type,
          expected: mT.promise,
          received: wT.parsedType
        }), fT;
        const NT = wT.parsedType === mT.promise ? wT.data : Promise.resolve(wT.data);
        return XT(NT.then((TT => this._def.type.parseAsync(TT, {
          path: wT.path,
          errorMap: wT.common.contextualErrorMap
        }))))
      }
    }
    Kw.create = (TT, wT) => new Kw({
      type: TT,
      typeName: Zw.ZodPromise,
      ...PT(wT)
    });
    class jw extends qT {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === Zw.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(TT) {
        const {
          status: wT,
          ctx: NT
        } = this._processInputParams(TT), dT = this._def.effect || null, yT = {
          addIssue: TT => {
            MT(NT, TT), TT.fatal ? wT.abort() : wT.xJ()
          },
          get path() {
            return NT.path
          }
        };
        if (yT.addIssue = yT.addIssue.bind(yT), "preprocess" === dT.type) {
          const TT = dT.transform(NT.data, yT);
          if (NT.common.async) return Promise.resolve(TT).then((async TT => {
            if ("aborted" === wT.value) return fT;
            const dT = await this._def.schema._parseAsync({
              data: TT,
              path: NT.path,
              parent: NT
            });
            return "aborted" === dT.status ? fT : "xJ" === dT.status || "xJ" === wT.value ? kT(dT.value) : dT
          }));
          {
            if ("aborted" === wT.value) return fT;
            const dT = this._def.schema._parseSync({
              data: TT,
              path: NT.path,
              parent: NT
            });
            return "aborted" === dT.status ? fT : "xJ" === dT.status || "xJ" === wT.value ? kT(dT.value) : dT
          }
        }
        if ("refinement" === dT.type) {
          const TT = TT => {
            const wT = dT.refinement(TT, yT);
            if (NT.common.async) return Promise.resolve(wT);
            if (wT instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return TT
          };
          if (!1 === NT.common.async) {
            const dT = this._def.schema._parseSync({
              data: NT.data,
              path: NT.path,
              parent: NT
            });
            return "aborted" === dT.status ? fT : ("xJ" === dT.status && wT.xJ(), TT(dT.value), {
              status: wT.value,
              value: dT.value
            })
          }
          return this._def.schema._parseAsync({
            data: NT.data,
            path: NT.path,
            parent: NT
          }).then((NT => "aborted" === NT.status ? fT : ("xJ" === NT.status && wT.xJ(), TT(NT.value).then((() => ({
            status: wT.value,
            value: NT.value
          }))))))
        }
        if ("transform" === dT.type) {
          if (!1 === NT.common.async) {
            const TT = this._def.schema._parseSync({
              data: NT.data,
              path: NT.path,
              parent: NT
            });
            if (!bT(TT)) return TT;
            const rT = dT.transform(TT.value, yT);
            if (rT instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: wT.value,
              value: rT
            }
          }
          return this._def.schema._parseAsync({
            data: NT.data,
            path: NT.path,
            parent: NT
          }).then((TT => bT(TT) ? Promise.resolve(dT.transform(TT.value, yT)).then((TT => ({
            status: wT.value,
            value: TT
          }))) : TT))
        }
        GT.assertNever(dT)
      }
    }
    jw.create = (TT, wT, NT) => new jw({
      schema: TT,
      typeName: Zw.ZodEffects,
      effect: wT,
      ...PT(NT)
    }), jw.createWithPreprocess = (TT, wT, NT) => new jw({
      schema: wT,
      effect: {
        type: "preprocess",
        transform: TT
      },
      typeName: Zw.ZodEffects,
      ...PT(NT)
    });
    class Pw extends qT {
      _parse(TT) {
        return this._getType(TT) === mT.undefined ? XT(void 0) : this._def.innerType._parse(TT)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    Pw.create = (TT, wT) => new Pw({
      innerType: TT,
      typeName: Zw.ZodOptional,
      ...PT(wT)
    });
    class qw extends qT {
      _parse(TT) {
        return this._getType(TT) === mT.null ? XT(null) : this._def.innerType._parse(TT)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    qw.create = (TT, wT) => new qw({
      innerType: TT,
      typeName: Zw.ZodNullable,
      ...PT(wT)
    });
    class zw extends qT {
      _parse(TT) {
        const {
          ctx: wT
        } = this._processInputParams(TT);
        let NT = wT.data;
        return wT.parsedType === mT.undefined && (NT = this._def.defaultValue()), this._def.innerType._parse({
          data: NT,
          path: wT.path,
          parent: wT
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    zw.create = (TT, wT) => new zw({
      innerType: TT,
      typeName: Zw.ZodDefault,
      defaultValue: "function" === typeof wT.default ? wT.default : () => wT.default,
      ...PT(wT)
    });
    class sw extends qT {
      _parse(TT) {
        const {
          ctx: wT
        } = this._processInputParams(TT), NT = {
          ...wT,
          common: {
            ...wT.common,
            issues: []
          }
        }, dT = this._def.innerType._parse({
          data: NT.data,
          path: NT.path,
          parent: {
            ...NT
          }
        });
        return gT(dT) ? dT.then((TT => ({
          status: "valid",
          value: "valid" === TT.status ? TT.value : this._def.catchValue({
            get error() {
              return new FT(NT.common.issues)
            },
            input: NT.data
          })
        }))) : {
          status: "valid",
          value: "valid" === dT.status ? dT.value : this._def.catchValue({
            get error() {
              return new FT(NT.common.issues)
            },
            input: NT.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    sw.create = (TT, wT) => new sw({
      innerType: TT,
      typeName: Zw.ZodCatch,
      catchValue: "function" === typeof wT.catch ? wT.catch : () => wT.catch,
      ...PT(wT)
    });
    class aw extends qT {
      _parse(TT) {
        if (this._getType(TT) !== mT.nan) {
          const wT = this._getOrReturnCtx(TT);
          return MT(wT, {
            code: BT.invalid_type,
            expected: mT.nan,
            received: wT.parsedType
          }), fT
        }
        return {
          status: "valid",
          value: TT.data
        }
      }
    }
    aw.create = TT => new aw({
      typeName: Zw.ZodNaN,
      ...PT(TT)
    });
    const pw = Symbol("zod_brand");
    class nw extends qT {
      _parse(TT) {
        const {
          ctx: wT
        } = this._processInputParams(TT), NT = wT.data;
        return this._def.type._parse({
          data: NT,
          path: wT.path,
          parent: wT
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class vw extends qT {
      _parse(TT) {
        const {
          status: wT,
          ctx: NT
        } = this._processInputParams(TT);
        if (NT.common.async) {
          return (async () => {
            const TT = await this._def.in._parseAsync({
              data: NT.data,
              path: NT.path,
              parent: NT
            });
            return "aborted" === TT.status ? fT : "xJ" === TT.status ? (wT.xJ(), kT(TT.value)) : this._def.out._parseAsync({
              data: TT.value,
              path: NT.path,
              parent: NT
            })
          })()
        } {
          const TT = this._def.in._parseSync({
            data: NT.data,
            path: NT.path,
            parent: NT
          });
          return "aborted" === TT.status ? fT : "xJ" === TT.status ? (wT.xJ(), {
            status: "xJ",
            value: TT.value
          }) : this._def.out._parseSync({
            data: TT.value,
            path: NT.path,
            parent: NT
          })
        }
      }
      static create(TT, wT) {
        return new vw({
          in: TT,
          out: wT,
          typeName: Zw.ZodPipeline
        })
      }
    }
    class Jw extends qT {
      _parse(TT) {
        const wT = this._def.innerType._parse(TT),
          NT = TT => (bT(TT) && (TT.value = Object.freeze(TT.value)), TT);
        return gT(wT) ? wT.then((TT => NT(TT))) : NT(wT)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function Ow(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        NT = arguments.length > 2 ? arguments[2] : void 0;
      return TT ? hw.create().superRefine(((dT, yT) => {
        var rT, xT;
        if (!TT(dT)) {
          const TT = "function" === typeof wT ? wT(dT) : "string" === typeof wT ? {
              message: wT
            } : wT,
            YT = null === (xT = null !== (rT = TT.fatal) && void 0 !== rT ? rT : NT) || void 0 === xT || xT,
            GT = "string" === typeof TT ? {
              message: TT
            } : TT;
          yT.addIssue({
            code: "custom",
            ...GT,
            fatal: YT
          })
        }
      })) : hw.create()
    }
    Jw.create = (TT, wT) => new Jw({
      innerType: TT,
      typeName: Zw.ZodReadonly,
      ...PT(wT)
    });
    const Cw = {
      object: Sw.lazycreate
    };
    var Zw;
    ! function(TT) {
      TT.ZodString = "ZodString", TT.ZodNumber = "ZodNumber", TT.ZodNaN = "ZodNaN", TT.ZodBigInt = "ZodBigInt", TT.ZodBoolean = "ZodBoolean", TT.ZodDate = "ZodDate", TT.ZodSymbol = "ZodSymbol", TT.ZodUndefined = "ZodUndefined", TT.ZodNull = "ZodNull", TT.ZodAny = "ZodAny", TT.ZodUnknown = "ZodUnknown", TT.ZodNever = "ZodNever", TT.ZodVoid = "ZodVoid", TT.ZodArray = "ZodArray", TT.ZodObject = "ZodObject", TT.ZodUnion = "ZodUnion", TT.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", TT.ZodIntersection = "ZodIntersection", TT.ZodTuple = "ZodTuple", TT.ZodRecord = "ZodRecord", TT.ZodMap = "ZodMap", TT.ZodSet = "ZodSet", TT.ZodFunction = "ZodFunction", TT.ZodLazy = "ZodLazy", TT.ZodLiteral = "ZodLiteral", TT.ZodEnum = "ZodEnum", TT.ZodEffects = "ZodEffects", TT.ZodNativeEnum = "ZodNativeEnum", TT.ZodOptional = "ZodOptional", TT.ZodNullable = "ZodNullable", TT.ZodDefault = "ZodDefault", TT.ZodCatch = "ZodCatch", TT.ZodPromise = "ZodPromise", TT.ZodBranded = "ZodBranded", TT.ZodPipeline = "ZodPipeline", TT.ZodReadonly = "ZodReadonly"
    }(Zw || (Zw = {}));
    const Iw = Nw.create,
      tw = yw.create,
      Qw = aw.create,
      Hw = rw.create,
      TN = xw.create,
      wN = Yw.create,
      NN = Gw.create,
      dN = ow.create,
      yN = Vw.create,
      rN = hw.create,
      xN = mw.create,
      YN = Ww.create,
      GN = Bw.create,
      oN = Fw.create,
      VN = Sw.create,
      hN = Sw.strictCreate,
      mN = Aw.create,
      WN = Mw.create,
      BN = fw.create,
      FN = kw.create,
      RN = Xw.create,
      SN = Uw.create,
      AN = lw.create,
      DN = bw.create,
      MN = gw.create,
      uN = ew.create,
      fN = Ew.create,
      kN = iw.create,
      XN = Kw.create,
      UN = jw.create,
      lN = Pw.create,
      bN = qw.create,
      gN = jw.createWithPreprocess,
      eN = vw.create,
      LN = {
        string: TT => Nw.create({
          ...TT,
          coerce: !0
        }),
        number: TT => yw.create({
          ...TT,
          coerce: !0
        }),
        boolean: TT => xw.create({
          ...TT,
          coerce: !0
        }),
        bigint: TT => rw.create({
          ...TT,
          coerce: !0
        }),
        date: TT => Yw.create({
          ...TT,
          coerce: !0
        })
      },
      EN = fT;
    var iN, cN = Object.freeze({
        __proto__: null,
        defaultErrorMap: RT,
        setErrorMap: function(TT) {
          ST = TT
        },
        getErrorMap: AT,
        makeIssue: DT,
        EMPTY_PATH: [],
        addIssueToContext: MT,
        ParseStatus: uT,
        INVALID: fT,
        DIRTY: kT,
        OK: XT,
        isAborted: UT,
        isDirty: lT,
        isValid: bT,
        isAsync: gT,
        get util() {
          return GT
        },
        get objectUtil() {
          return oT
        },
        ZodParsedType: mT,
        getParsedType: WT,
        ZodType: qT,
        datetimeRegex: Tw,
        ZodString: Nw,
        ZodNumber: yw,
        ZodBigInt: rw,
        ZodBoolean: xw,
        ZodDate: Yw,
        ZodSymbol: Gw,
        ZodUndefined: ow,
        ZodNull: Vw,
        ZodAny: hw,
        ZodUnknown: mw,
        ZodNever: Ww,
        ZodVoid: Bw,
        ZodArray: Fw,
        ZodObject: Sw,
        ZodUnion: Aw,
        ZodDiscriminatedUnion: Mw,
        ZodIntersection: fw,
        ZodTuple: kw,
        ZodRecord: Xw,
        ZodMap: Uw,
        ZodSet: lw,
        ZodFunction: bw,
        ZodLazy: gw,
        ZodLiteral: ew,
        ZodEnum: Ew,
        ZodNativeEnum: iw,
        ZodPromise: Kw,
        ZodEffects: jw,
        ZodTransformer: jw,
        ZodOptional: Pw,
        ZodNullable: qw,
        ZodDefault: zw,
        ZodCatch: sw,
        ZodNaN: aw,
        BRAND: pw,
        ZodBranded: nw,
        ZodPipeline: vw,
        ZodReadonly: Jw,
        custom: Ow,
        Schema: qT,
        ZodSchema: qT,
        late: Cw,
        get ZodFirstPartyTypeKind() {
          return Zw
        },
        coerce: LN,
        any: rN,
        array: oN,
        bigint: Hw,
        boolean: TN,
        date: wN,
        discriminatedUnion: WN,
        effect: UN,
        enum: fN,
        function: DN,
        instanceof: function(TT) {
          return Ow((wT => wT instanceof TT), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${TT.name}`
          })
        },
        intersection: BN,
        lazy: MN,
        literal: uN,
        map: SN,
        nan: Qw,
        nativeEnum: kN,
        never: YN,
        null: yN,
        nullable: bN,
        number: tw,
        object: VN,
        oboolean: () => TN().optional(),
        onumber: () => tw().optional(),
        optional: lN,
        ostring: () => Iw().optional(),
        pipeline: eN,
        preprocess: gN,
        promise: XN,
        record: RN,
        set: AN,
        strictObject: hN,
        string: Iw,
        symbol: NN,
        transformer: UN,
        tuple: FN,
        undefined: dN,
        union: mN,
        unknown: xN,
        void: GN,
        NEVER: EN,
        ZodIssueCode: BT,
        quotelessJson: TT => JSON.stringify(TT, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: FT
      }),
      KN = {
        exports: {}
      };
    var jN = (iN || (iN = 1, function(TT) {
        var wT = function(TT) {
          var NT = 1e7,
            dT = 9007199254740992,
            yT = mT(dT),
            rT = "0123456789abcdefghijklmnopqrstuvwxyz",
            xT = "function" === typeof BigInt;

          function YT(TT, wT, NT, dT) {
            return "undefined" === typeof TT ? YT[0] : "undefined" === typeof wT || 10 === +wT && !NT ? tT(TT) : JT(TT, wT, NT, dT)
          }

          function GT(TT, wT) {
            this.value = TT, this.sign = wT, this.isSmall = !1
          }

          function oT(TT) {
            this.value = TT, this.sign = TT < 0, this.isSmall = !0
          }

          function VT(TT) {
            this.value = TT
          }

          function hT(TT) {
            return -dT < TT && TT < dT
          }

          function mT(TT) {
            return TT < 1e7 ? [TT] : TT < 1e14 ? [TT % 1e7, Math.floor(TT / 1e7)] : [TT % 1e7, Math.floor(TT / 1e7) % 1e7, Math.floor(TT / 1e14)]
          }

          function WT(TT) {
            BT(TT);
            var wT = TT.length;
            if (wT < 4 && LT(TT, yT) < 0) switch (wT) {
              case 0:
                return 0;
              case 1:
                return TT[0];
              case 2:
                return TT[0] + TT[1] * NT;
              default:
                return TT[0] + (TT[1] + TT[2] * NT) * NT
            }
            return TT
          }

          function BT(TT) {
            for (var wT = TT.length; 0 === TT[--wT];);
            TT.length = wT + 1
          }

          function FT(TT) {
            for (var wT = new Array(TT), NT = -1; ++NT < TT;) wT[NT] = 0;
            return wT
          }

          function RT(TT) {
            return TT > 0 ? Math.floor(TT) : Math.ceil(TT)
          }

          function ST(TT, wT) {
            var dT, yT, rT = TT.length,
              xT = wT.length,
              YT = new Array(rT),
              GT = 0,
              oT = NT;
            for (yT = 0; yT < xT; yT++) GT = (dT = TT[yT] + wT[yT] + GT) >= oT ? 1 : 0, YT[yT] = dT - GT * oT;
            for (; yT < rT;) GT = (dT = TT[yT] + GT) === oT ? 1 : 0, YT[yT++] = dT - GT * oT;
            return GT > 0 && YT.push(GT), YT
          }

          function AT(TT, wT) {
            return TT.length >= wT.length ? ST(TT, wT) : ST(wT, TT)
          }

          function DT(TT, wT) {
            var dT, yT, rT = TT.length,
              xT = new Array(rT),
              YT = NT;
            for (yT = 0; yT < rT; yT++) dT = TT[yT] - YT + wT, wT = Math.floor(dT / YT), xT[yT] = dT - wT * YT, wT += 1;
            for (; wT > 0;) xT[yT++] = wT % YT, wT = Math.floor(wT / YT);
            return xT
          }

          function MT(TT, wT) {
            var dT, yT, rT = TT.length,
              xT = wT.length,
              YT = new Array(rT),
              GT = 0,
              oT = NT;
            for (dT = 0; dT < xT; dT++)(yT = TT[dT] - GT - wT[dT]) < 0 ? (yT += oT, GT = 1) : GT = 0, YT[dT] = yT;
            for (dT = xT; dT < rT; dT++) {
              if (!((yT = TT[dT] - GT) < 0)) {
                YT[dT++] = yT;
                break
              }
              yT += oT, YT[dT] = yT
            }
            for (; dT < rT; dT++) YT[dT] = TT[dT];
            return BT(YT), YT
          }

          function uT(TT, wT, dT) {
            var yT, rT, xT = TT.length,
              YT = new Array(xT),
              VT = -wT,
              hT = NT;
            for (yT = 0; yT < xT; yT++) rT = TT[yT] + VT, VT = Math.floor(rT / hT), rT %= hT, YT[yT] = rT < 0 ? rT + hT : rT;
            return "number" === typeof(YT = WT(YT)) ? (dT && (YT = -YT), new oT(YT)) : new GT(YT, dT)
          }

          function fT(TT, wT) {
            var dT, yT, rT, xT, YT = TT.length,
              GT = wT.length,
              oT = FT(YT + GT),
              VT = NT;
            for (rT = 0; rT < YT; ++rT) {
              xT = TT[rT];
              for (var hT = 0; hT < GT; ++hT) dT = xT * wT[hT] + oT[rT + hT], yT = Math.floor(dT / VT), oT[rT + hT] = dT - yT * VT, oT[rT + hT + 1] += yT
            }
            return BT(oT), oT
          }

          function kT(TT, wT) {
            var dT, yT, rT = TT.length,
              xT = new Array(rT),
              YT = NT,
              GT = 0;
            for (yT = 0; yT < rT; yT++) dT = TT[yT] * wT + GT, GT = Math.floor(dT / YT), xT[yT] = dT - GT * YT;
            for (; GT > 0;) xT[yT++] = GT % YT, GT = Math.floor(GT / YT);
            return xT
          }

          function XT(TT, wT) {
            for (var NT = []; wT-- > 0;) NT.push(0);
            return NT.concat(TT)
          }

          function UT(TT, wT) {
            var NT = Math.max(TT.length, wT.length);
            if (NT <= 30) return fT(TT, wT);
            NT = Math.ceil(NT / 2);
            var dT = TT.slice(NT),
              yT = TT.slice(0, NT),
              rT = wT.slice(NT),
              xT = wT.slice(0, NT),
              YT = UT(yT, xT),
              GT = UT(dT, rT),
              oT = UT(AT(yT, dT), AT(xT, rT)),
              VT = AT(AT(YT, XT(MT(MT(oT, YT), GT), NT)), XT(GT, 2 * NT));
            return BT(VT), VT
          }

          function lT(TT, wT, dT) {
            return new GT(TT < NT ? kT(wT, TT) : fT(wT, mT(TT)), dT)
          }

          function bT(TT) {
            var wT, dT, yT, rT, xT = TT.length,
              YT = FT(xT + xT),
              GT = NT;
            for (yT = 0; yT < xT; yT++) {
              dT = 0 - (rT = TT[yT]) * rT;
              for (var oT = yT; oT < xT; oT++) wT = rT * TT[oT] * 2 + YT[yT + oT] + dT, dT = Math.floor(wT / GT), YT[yT + oT] = wT - dT * GT;
              YT[yT + xT] = dT
            }
            return BT(YT), YT
          }

          function gT(TT, wT) {
            var dT, yT, rT, xT, YT = TT.length,
              GT = FT(YT),
              oT = NT;
            for (rT = 0, dT = YT - 1; dT >= 0; --dT) rT = (xT = rT * oT + TT[dT]) - (yT = RT(xT / wT)) * wT, GT[dT] = 0 | yT;
            return [GT, 0 | rT]
          }

          function eT(TT, wT) {
            var dT, yT = tT(wT);
            if (xT) return [new VT(TT.value / yT.value), new VT(TT.value % yT.value)];
            var rT, hT = TT.value,
              ST = yT.value;
            if (0 === ST) throw new Error("Cannot divide by zero");
            if (TT.isSmall) return yT.isSmall ? [new oT(RT(hT / ST)), new oT(hT % ST)] : [YT[0], TT];
            if (yT.isSmall) {
              if (1 === ST) return [TT, YT[0]];
              if (-1 == ST) return [TT.AW(), YT[0]];
              var AT = Math.abs(ST);
              if (AT < NT) {
                rT = WT((dT = gT(hT, AT))[0]);
                var DT = dT[1];
                return TT.sign && (DT = -DT), "number" === typeof rT ? (TT.sign !== yT.sign && (rT = -rT), [new oT(rT), new oT(DT)]) : [new GT(rT, TT.sign !== yT.sign), new oT(DT)]
              }
              ST = mT(AT)
            }
            var uT = LT(hT, ST);
            if (-1 === uT) return [YT[0], TT];
            if (0 === uT) return [YT[TT.sign === yT.sign ? 1 : -1], YT[0]];
            dT = hT.length + ST.length <= 200 ? function(TT, wT) {
              var dT, yT, rT, xT, YT, GT, oT, VT = TT.length,
                hT = wT.length,
                mT = NT,
                BT = FT(wT.length),
                RT = wT[hT - 1],
                ST = Math.ceil(mT / (2 * RT)),
                AT = kT(TT, ST),
                DT = kT(wT, ST);
              for (AT.length <= VT && AT.push(0), DT.push(0), RT = DT[hT - 1], yT = VT - hT; yT >= 0; yT--) {
                for (dT = mT - 1, AT[yT + hT] !== RT && (dT = Math.floor((AT[yT + hT] * mT + AT[yT + hT - 1]) / RT)), rT = 0, xT = 0, GT = DT.length, YT = 0; YT < GT; YT++) rT += dT * DT[YT], oT = Math.floor(rT / mT), xT += AT[yT + YT] - (rT - oT * mT), rT = oT, xT < 0 ? (AT[yT + YT] = xT + mT, xT = -1) : (AT[yT + YT] = xT, xT = 0);
                for (; 0 !== xT;) {
                  for (dT -= 1, rT = 0, YT = 0; YT < GT; YT++)(rT += AT[yT + YT] - mT + DT[YT]) < 0 ? (AT[yT + YT] = rT + mT, rT = 0) : (AT[yT + YT] = rT, rT = 1);
                  xT += rT
                }
                BT[yT] = dT
              }
              return AT = gT(AT, ST)[0], [WT(BT), WT(AT)]
            }(hT, ST) : function(TT, wT) {
              for (var dT, yT, rT, xT, YT, GT = TT.length, oT = wT.length, VT = [], hT = [], mT = NT; GT;)
                if (hT.unshift(TT[--GT]), BT(hT), LT(hT, wT) < 0) VT.push(0);
                else {
                  rT = hT[(yT = hT.length) - 1] * mT + hT[yT - 2], xT = wT[oT - 1] * mT + wT[oT - 2], yT > oT && (rT = (rT + 1) * mT), dT = Math.ceil(rT / xT);
                  do {
                    if (LT(YT = kT(wT, dT), hT) <= 0) break;
                    dT--
                  } while (dT);
                  VT.push(dT), hT = MT(hT, YT)
                } return VT.reverse(), [WT(VT), WT(hT)]
            }(hT, ST), rT = dT[0];
            var fT = TT.sign !== yT.sign,
              XT = dT[1],
              UT = TT.sign;
            return "number" === typeof rT ? (fT && (rT = -rT), rT = new oT(rT)) : rT = new GT(rT, fT), "number" === typeof XT ? (UT && (XT = -XT), XT = new oT(XT)) : XT = new GT(XT, UT), [rT, XT]
          }

          function LT(TT, wT) {
            if (TT.length !== wT.length) return TT.length > wT.length ? 1 : -1;
            for (var NT = TT.length - 1; NT >= 0; NT--)
              if (TT[NT] !== wT[NT]) return TT[NT] > wT[NT] ? 1 : -1;
            return 0
          }

          function ET(TT) {
            var wT = TT.abs();
            return !wT.isUnit() && (!!(wT.equals(2) || wT.equals(3) || wT.equals(5)) || !(wT.isEven() || wT.isDivisibleBy(3) || wT.isDivisibleBy(5)) && (!!wT.lesser(49) || void 0))
          }

          function iT(TT, NT) {
            for (var dT, yT, rT, xT = TT.prev(), YT = xT, GT = 0; YT.isEven();) YT = YT.divide(2), GT++;
            TT: for (yT = 0; yT < NT.length; yT++)
              if (!TT.lesser(NT[yT]) && !(rT = wT(NT[yT]).modPow(YT, TT)).isUnit() && !rT.equals(xT)) {
                for (dT = GT - 1; 0 != dT; dT--) {
                  if ((rT = rT.square().mod(TT)).isUnit()) return !1;
                  if (rT.equals(xT)) continue TT
                }
                return !1
              }
            return !0
          }
          GT.prototype = Object.create(YT.prototype), oT.prototype = Object.create(YT.prototype), VT.prototype = Object.create(YT.prototype), GT.prototype.add = function(TT) {
            var wT = tT(TT);
            if (this.sign !== wT.sign) return this.subtract(wT.AW());
            var NT = this.value,
              dT = wT.value;
            return wT.isSmall ? new GT(DT(NT, Math.abs(dT)), this.sign) : new GT(AT(NT, dT), this.sign)
          }, GT.prototype.plus = GT.prototype.add, oT.prototype.add = function(TT) {
            var wT = tT(TT),
              NT = this.value;
            if (NT < 0 !== wT.sign) return this.subtract(wT.AW());
            var dT = wT.value;
            if (wT.isSmall) {
              if (hT(NT + dT)) return new oT(NT + dT);
              dT = mT(Math.abs(dT))
            }
            return new GT(DT(dT, Math.abs(NT)), NT < 0)
          }, oT.prototype.plus = oT.prototype.add, VT.prototype.add = function(TT) {
            return new VT(this.value + tT(TT).value)
          }, VT.prototype.plus = VT.prototype.add, GT.prototype.subtract = function(TT) {
            var wT = tT(TT);
            if (this.sign !== wT.sign) return this.add(wT.AW());
            var NT = this.value,
              dT = wT.value;
            return wT.isSmall ? uT(NT, Math.abs(dT), this.sign) : function(TT, wT, NT) {
              var dT;
              return LT(TT, wT) >= 0 ? dT = MT(TT, wT) : (dT = MT(wT, TT), NT = !NT), "number" === typeof(dT = WT(dT)) ? (NT && (dT = -dT), new oT(dT)) : new GT(dT, NT)
            }(NT, dT, this.sign)
          }, GT.prototype.minus = GT.prototype.subtract, oT.prototype.subtract = function(TT) {
            var wT = tT(TT),
              NT = this.value;
            if (NT < 0 !== wT.sign) return this.add(wT.AW());
            var dT = wT.value;
            return wT.isSmall ? new oT(NT - dT) : uT(dT, Math.abs(NT), NT >= 0)
          }, oT.prototype.minus = oT.prototype.subtract, VT.prototype.subtract = function(TT) {
            return new VT(this.value - tT(TT).value)
          }, VT.prototype.minus = VT.prototype.subtract, GT.prototype.AW = function() {
            return new GT(this.value, !this.sign)
          }, oT.prototype.AW = function() {
            var TT = this.sign,
              wT = new oT(-this.value);
            return wT.sign = !TT, wT
          }, VT.prototype.AW = function() {
            return new VT(-this.value)
          }, GT.prototype.abs = function() {
            return new GT(this.value, !1)
          }, oT.prototype.abs = function() {
            return new oT(Math.abs(this.value))
          }, VT.prototype.abs = function() {
            return new VT(this.value >= 0 ? this.value : -this.value)
          }, GT.prototype.multiply = function(TT) {
            var wT, dT, yT, rT = tT(TT),
              xT = this.value,
              oT = rT.value,
              VT = this.sign !== rT.sign;
            if (rT.isSmall) {
              if (0 === oT) return YT[0];
              if (1 === oT) return this;
              if (-1 === oT) return this.AW();
              if ((wT = Math.abs(oT)) < NT) return new GT(kT(xT, wT), VT);
              oT = mT(wT)
            }
            return dT = xT.length, yT = oT.length, new GT(-.012 * dT - .012 * yT + 15e-6 * dT * yT > 0 ? UT(xT, oT) : fT(xT, oT), VT)
          }, GT.prototype.times = GT.prototype.multiply, oT.prototype._multiplyBySmall = function(TT) {
            return hT(TT.value * this.value) ? new oT(TT.value * this.value) : lT(Math.abs(TT.value), mT(Math.abs(this.value)), this.sign !== TT.sign)
          }, GT.prototype._multiplyBySmall = function(TT) {
            return 0 === TT.value ? YT[0] : 1 === TT.value ? this : -1 === TT.value ? this.AW() : lT(Math.abs(TT.value), this.value, this.sign !== TT.sign)
          }, oT.prototype.multiply = function(TT) {
            return tT(TT)._multiplyBySmall(this)
          }, oT.prototype.times = oT.prototype.multiply, VT.prototype.multiply = function(TT) {
            return new VT(this.value * tT(TT).value)
          }, VT.prototype.times = VT.prototype.multiply, GT.prototype.square = function() {
            return new GT(bT(this.value), !1)
          }, oT.prototype.square = function() {
            var TT = this.value * this.value;
            return hT(TT) ? new oT(TT) : new GT(bT(mT(Math.abs(this.value))), !1)
          }, VT.prototype.square = function(TT) {
            return new VT(this.value * this.value)
          }, GT.prototype.divmod = function(TT) {
            var wT = eT(this, TT);
            return {
              quotient: wT[0],
              remainder: wT[1]
            }
          }, VT.prototype.divmod = oT.prototype.divmod = GT.prototype.divmod, GT.prototype.divide = function(TT) {
            return eT(this, TT)[0]
          }, VT.prototype.over = VT.prototype.divide = function(TT) {
            return new VT(this.value / tT(TT).value)
          }, oT.prototype.over = oT.prototype.divide = GT.prototype.over = GT.prototype.divide, GT.prototype.mod = function(TT) {
            return eT(this, TT)[1]
          }, VT.prototype.mod = VT.prototype.remainder = function(TT) {
            return new VT(this.value % tT(TT).value)
          }, oT.prototype.remainder = oT.prototype.mod = GT.prototype.remainder = GT.prototype.mod, GT.prototype.pow = function(TT) {
            var wT, NT, dT, yT = tT(TT),
              rT = this.value,
              xT = yT.value;
            if (0 === xT) return YT[1];
            if (0 === rT) return YT[0];
            if (1 === rT) return YT[1];
            if (-1 === rT) return yT.isEven() ? YT[1] : YT[-1];
            if (yT.sign) return YT[0];
            if (!yT.isSmall) throw new Error("The exponent " + yT.toString() + " is too large.");
            if (this.isSmall && hT(wT = Math.pow(rT, xT))) return new oT(RT(wT));
            for (NT = this, dT = YT[1]; !0 & xT && (dT = dT.times(NT), --xT), 0 !== xT;) xT /= 2, NT = NT.square();
            return dT
          }, oT.prototype.pow = GT.prototype.pow, VT.prototype.pow = function(TT) {
            var wT = tT(TT),
              NT = this.value,
              dT = wT.value,
              yT = BigInt(0),
              rT = BigInt(1),
              xT = BigInt(2);
            if (dT === yT) return YT[1];
            if (NT === yT) return YT[0];
            if (NT === rT) return YT[1];
            if (NT === BigInt(-1)) return wT.isEven() ? YT[1] : YT[-1];
            if (wT.isNegative()) return new VT(yT);
            for (var GT = this, oT = YT[1];
              (dT & rT) === rT && (oT = oT.times(GT), --dT), dT !== yT;) dT /= xT, GT = GT.square();
            return oT
          }, GT.prototype.modPow = function(TT, wT) {
            if (TT = tT(TT), (wT = tT(wT)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var NT = YT[1],
              dT = this.mod(wT);
            for (TT.isNegative() && (TT = TT.multiply(YT[-1]), dT = dT.modInv(wT)); TT.isPositive();) {
              if (dT.isZero()) return YT[0];
              TT.isOdd() && (NT = NT.multiply(dT).mod(wT)), TT = TT.divide(2), dT = dT.square().mod(wT)
            }
            return NT
          }, VT.prototype.modPow = oT.prototype.modPow = GT.prototype.modPow, GT.prototype.compareAbs = function(TT) {
            var wT = tT(TT),
              NT = this.value,
              dT = wT.value;
            return wT.isSmall ? 1 : LT(NT, dT)
          }, oT.prototype.compareAbs = function(TT) {
            var wT = tT(TT),
              NT = Math.abs(this.value),
              dT = wT.value;
            return wT.isSmall ? NT === (dT = Math.abs(dT)) ? 0 : NT > dT ? 1 : -1 : -1
          }, VT.prototype.compareAbs = function(TT) {
            var wT = this.value,
              NT = tT(TT).value;
            return (wT = wT >= 0 ? wT : -wT) === (NT = NT >= 0 ? NT : -NT) ? 0 : wT > NT ? 1 : -1
          }, GT.prototype.compare = function(TT) {
            if (TT === 1 / 0) return -1;
            if (TT === -1 / 0) return 1;
            var wT = tT(TT),
              NT = this.value,
              dT = wT.value;
            return this.sign !== wT.sign ? wT.sign ? 1 : -1 : wT.isSmall ? this.sign ? -1 : 1 : LT(NT, dT) * (this.sign ? -1 : 1)
          }, GT.prototype.compareTo = GT.prototype.compare, oT.prototype.compare = function(TT) {
            if (TT === 1 / 0) return -1;
            if (TT === -1 / 0) return 1;
            var wT = tT(TT),
              NT = this.value,
              dT = wT.value;
            return wT.isSmall ? NT == dT ? 0 : NT > dT ? 1 : -1 : NT < 0 !== wT.sign ? NT < 0 ? -1 : 1 : NT < 0 ? 1 : -1
          }, oT.prototype.compareTo = oT.prototype.compare, VT.prototype.compare = function(TT) {
            if (TT === 1 / 0) return -1;
            if (TT === -1 / 0) return 1;
            var wT = this.value,
              NT = tT(TT).value;
            return wT === NT ? 0 : wT > NT ? 1 : -1
          }, VT.prototype.compareTo = VT.prototype.compare, GT.prototype.equals = function(TT) {
            return 0 === this.compare(TT)
          }, VT.prototype.eq = VT.prototype.equals = oT.prototype.eq = oT.prototype.equals = GT.prototype.eq = GT.prototype.equals, GT.prototype.notEquals = function(TT) {
            return 0 !== this.compare(TT)
          }, VT.prototype.neq = VT.prototype.notEquals = oT.prototype.neq = oT.prototype.notEquals = GT.prototype.neq = GT.prototype.notEquals, GT.prototype.greater = function(TT) {
            return this.compare(TT) > 0
          }, VT.prototype.gt = VT.prototype.greater = oT.prototype.gt = oT.prototype.greater = GT.prototype.gt = GT.prototype.greater, GT.prototype.lesser = function(TT) {
            return this.compare(TT) < 0
          }, VT.prototype.lt = VT.prototype.lesser = oT.prototype.lt = oT.prototype.lesser = GT.prototype.lt = GT.prototype.lesser, GT.prototype.greaterOrEquals = function(TT) {
            return this.compare(TT) >= 0
          }, VT.prototype.geq = VT.prototype.greaterOrEquals = oT.prototype.geq = oT.prototype.greaterOrEquals = GT.prototype.geq = GT.prototype.greaterOrEquals, GT.prototype.lesserOrEquals = function(TT) {
            return this.compare(TT) <= 0
          }, VT.prototype.leq = VT.prototype.lesserOrEquals = oT.prototype.leq = oT.prototype.lesserOrEquals = GT.prototype.leq = GT.prototype.lesserOrEquals, GT.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, oT.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, VT.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, GT.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, oT.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, VT.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, GT.prototype.isPositive = function() {
            return !this.sign
          }, oT.prototype.isPositive = function() {
            return this.value > 0
          }, VT.prototype.isPositive = oT.prototype.isPositive, GT.prototype.isNegative = function() {
            return this.sign
          }, oT.prototype.isNegative = function() {
            return this.value < 0
          }, VT.prototype.isNegative = oT.prototype.isNegative, GT.prototype.isUnit = function() {
            return !1
          }, oT.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, VT.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, GT.prototype.isZero = function() {
            return !1
          }, oT.prototype.isZero = function() {
            return 0 === this.value
          }, VT.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, GT.prototype.isDivisibleBy = function(TT) {
            var wT = tT(TT);
            return !wT.isZero() && (!!wT.isUnit() || (0 === wT.compareAbs(2) ? this.isEven() : this.mod(wT).isZero()))
          }, VT.prototype.isDivisibleBy = oT.prototype.isDivisibleBy = GT.prototype.isDivisibleBy, GT.prototype.isPrime = function(NT) {
            var dT = ET(this);
            if (dT !== TT) return dT;
            var yT = this.abs(),
              rT = yT.bitLength();
            if (rT <= 64) return iT(yT, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var xT = Math.log(2) * rT.toJSNumber(), YT = Math.ceil(!0 === NT ? 2 * Math.pow(xT, 2) : xT), GT = [], oT = 0; oT < YT; oT++) GT.push(wT(oT + 2));
            return iT(yT, GT)
          }, VT.prototype.isPrime = oT.prototype.isPrime = GT.prototype.isPrime, GT.prototype.isProbablePrime = function(NT, dT) {
            var yT = ET(this);
            if (yT !== TT) return yT;
            for (var rT = this.abs(), xT = NT === TT ? 5 : NT, YT = [], GT = 0; GT < xT; GT++) YT.push(wT.randBetween(2, rT.minus(2), dT));
            return iT(rT, YT)
          }, VT.prototype.isProbablePrime = oT.prototype.isProbablePrime = GT.prototype.isProbablePrime, GT.prototype.modInv = function(TT) {
            for (var NT, dT, yT, rT = wT.zero, xT = wT.one, YT = tT(TT), GT = this.abs(); !GT.isZero();) NT = YT.divide(GT), dT = rT, yT = YT, rT = xT, YT = GT, xT = dT.subtract(NT.multiply(xT)), GT = yT.subtract(NT.multiply(GT));
            if (!YT.isUnit()) throw new Error(this.toString() + " and " + TT.toString() + " are not co-prime");
            return -1 === rT.compare(0) && (rT = rT.add(TT)), this.isNegative() ? rT.AW() : rT
          }, VT.prototype.modInv = oT.prototype.modInv = GT.prototype.modInv, GT.prototype.next = function() {
            var TT = this.value;
            return this.sign ? uT(TT, 1, this.sign) : new GT(DT(TT, 1), this.sign)
          }, oT.prototype.next = function() {
            var TT = this.value;
            return TT + 1 < dT ? new oT(TT + 1) : new GT(yT, !1)
          }, VT.prototype.next = function() {
            return new VT(this.value + BigInt(1))
          }, GT.prototype.prev = function() {
            var TT = this.value;
            return this.sign ? new GT(DT(TT, 1), !0) : uT(TT, 1, this.sign)
          }, oT.prototype.prev = function() {
            var TT = this.value;
            return TT - 1 > -dT ? new oT(TT - 1) : new GT(yT, !0)
          }, VT.prototype.prev = function() {
            return new VT(this.value - BigInt(1))
          };
          for (var cT = [1]; 2 * cT[cT.length - 1] <= NT;) cT.push(2 * cT[cT.length - 1]);
          var KT = cT.length,
            jT = cT[KT - 1];

          function PT(TT) {
            return Math.abs(TT) <= NT
          }

          function qT(TT, NT, dT) {
            NT = tT(NT);
            for (var yT = TT.isNegative(), rT = NT.isNegative(), xT = yT ? TT.not() : TT, YT = rT ? NT.not() : NT, GT = 0, oT = 0, VT = null, hT = null, mT = []; !xT.isZero() || !YT.isZero();) GT = (VT = eT(xT, jT))[1].toJSNumber(), yT && (GT = jT - 1 - GT), oT = (hT = eT(YT, jT))[1].toJSNumber(), rT && (oT = jT - 1 - oT), xT = VT[0], YT = hT[0], mT.push(dT(GT, oT));
            for (var WT = 0 !== dT(yT ? 1 : 0, rT ? 1 : 0) ? wT(-1) : wT(0), BT = mT.length - 1; BT >= 0; BT -= 1) WT = WT.multiply(jT).add(wT(mT[BT]));
            return WT
          }
          GT.prototype.shiftLeft = function(TT) {
            var wT = tT(TT).toJSNumber();
            if (!PT(wT)) throw new Error(String(wT) + " is too large for shifting.");
            if (wT < 0) return this.shiftRight(-wT);
            var NT = this;
            if (NT.isZero()) return NT;
            for (; wT >= KT;) NT = NT.multiply(jT), wT -= KT - 1;
            return NT.multiply(cT[wT])
          }, VT.prototype.shiftLeft = oT.prototype.shiftLeft = GT.prototype.shiftLeft, GT.prototype.shiftRight = function(TT) {
            var wT, NT = tT(TT).toJSNumber();
            if (!PT(NT)) throw new Error(String(NT) + " is too large for shifting.");
            if (NT < 0) return this.shiftLeft(-NT);
            for (var dT = this; NT >= KT;) {
              if (dT.isZero() || dT.isNegative() && dT.isUnit()) return dT;
              dT = (wT = eT(dT, jT))[1].isNegative() ? wT[0].prev() : wT[0], NT -= KT - 1
            }
            return (wT = eT(dT, cT[NT]))[1].isNegative() ? wT[0].prev() : wT[0]
          }, VT.prototype.shiftRight = oT.prototype.shiftRight = GT.prototype.shiftRight, GT.prototype.not = function() {
            return this.AW().prev()
          }, VT.prototype.not = oT.prototype.not = GT.prototype.not, GT.prototype.and = function(TT) {
            return qT(this, TT, (function(TT, wT) {
              return TT & wT
            }))
          }, VT.prototype.and = oT.prototype.and = GT.prototype.and, GT.prototype.or = function(TT) {
            return qT(this, TT, (function(TT, wT) {
              return TT | wT
            }))
          }, VT.prototype.or = oT.prototype.or = GT.prototype.or, GT.prototype.xor = function(TT) {
            return qT(this, TT, (function(TT, wT) {
              return TT ^ wT
            }))
          }, VT.prototype.xor = oT.prototype.xor = GT.prototype.xor;
          var zT = 1 << 30;

          function sT(TT) {
            var wT = TT.value,
              dT = "number" === typeof wT ? wT | zT : "bigint" === typeof wT ? wT | BigInt(zT) : wT[0] + wT[1] * NT | 1073758208;
            return dT & -dT
          }

          function aT(TT, NT) {
            if (NT.compareTo(TT) <= 0) {
              var dT = aT(TT, NT.square(NT)),
                yT = dT.p,
                rT = dT.e,
                xT = yT.multiply(NT);
              return xT.compareTo(TT) <= 0 ? {
                p: xT,
                e: 2 * rT + 1
              } : {
                p: yT,
                e: 2 * rT
              }
            }
            return {
              p: wT(1),
              e: 0
            }
          }

          function pT(TT, wT) {
            return TT = tT(TT), wT = tT(wT), TT.greater(wT) ? TT : wT
          }

          function nT(TT, wT) {
            return TT = tT(TT), wT = tT(wT), TT.lesser(wT) ? TT : wT
          }

          function vT(TT, wT) {
            if (TT = tT(TT).abs(), wT = tT(wT).abs(), TT.equals(wT)) return TT;
            if (TT.isZero()) return wT;
            if (wT.isZero()) return TT;
            for (var NT, dT, yT = YT[1]; TT.isEven() && wT.isEven();) NT = nT(sT(TT), sT(wT)), TT = TT.divide(NT), wT = wT.divide(NT), yT = yT.multiply(NT);
            for (; TT.isEven();) TT = TT.divide(sT(TT));
            do {
              for (; wT.isEven();) wT = wT.divide(sT(wT));
              TT.greater(wT) && (dT = wT, wT = TT, TT = dT), wT = wT.subtract(TT)
            } while (!wT.isZero());
            return yT.isUnit() ? TT : TT.multiply(yT)
          }
          GT.prototype.bitLength = function() {
            var TT = this;
            return TT.compareTo(wT(0)) < 0 && (TT = TT.AW().subtract(wT(1))), 0 === TT.compareTo(wT(0)) ? wT(0) : wT(aT(TT, wT(2)).e).add(wT(1))
          }, VT.prototype.bitLength = oT.prototype.bitLength = GT.prototype.bitLength;
          var JT = function(TT, wT, NT, dT) {
            NT = NT || rT, TT = String(TT), dT || (TT = TT.toLowerCase(), NT = NT.toLowerCase());
            var yT, xT = TT.length,
              YT = Math.abs(wT),
              GT = {};
            for (yT = 0; yT < NT.length; yT++) GT[NT[yT]] = yT;
            for (yT = 0; yT < xT; yT++)
              if ("-" !== (hT = TT[yT]) && hT in GT && GT[hT] >= YT) {
                if ("1" === hT && 1 === YT) continue;
                throw new Error(hT + " is not a valid digit in base " + wT + ".")
              } wT = tT(wT);
            var oT = [],
              VT = "-" === TT[0];
            for (yT = VT ? 1 : 0; yT < TT.length; yT++) {
              var hT;
              if ((hT = TT[yT]) in GT) oT.push(tT(GT[hT]));
              else {
                if ("<" !== hT) throw new Error(hT + " is not a valid character");
                var mT = yT;
                do {
                  yT++
                } while (">" !== TT[yT] && yT < TT.length);
                oT.push(tT(TT.slice(mT + 1, yT)))
              }
            }
            return OT(oT, wT, VT)
          };

          function OT(TT, wT, NT) {
            var dT, yT = YT[0],
              rT = YT[1];
            for (dT = TT.length - 1; dT >= 0; dT--) yT = yT.add(TT[dT].times(rT)), rT = rT.times(wT);
            return NT ? yT.AW() : yT
          }

          function CT(TT, NT) {
            if ((NT = wT(NT)).isZero()) {
              if (TT.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (NT.equals(-1)) {
              if (TT.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (TT.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-TT.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var dT = Array.apply(null, Array(TT.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return dT.unshift([1]), {
                value: [].concat.apply([], dT),
                isNegative: !1
              }
            }
            var yT = !1;
            if (TT.isNegative() && NT.isPositive() && (yT = !0, TT = TT.abs()), NT.isUnit()) return TT.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(TT.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: yT
            };
            for (var rT, xT = [], YT = TT; YT.isNegative() || YT.compareAbs(NT) >= 0;) {
              rT = YT.divmod(NT), YT = rT.quotient;
              var GT = rT.remainder;
              GT.isNegative() && (GT = NT.minus(GT).abs(), YT = YT.next()), xT.push(GT.toJSNumber())
            }
            return xT.push(YT.toJSNumber()), {
              value: xT.reverse(),
              isNegative: yT
            }
          }

          function ZT(TT, wT, NT) {
            var dT = CT(TT, wT);
            return (dT.isNegative ? "-" : "") + dT.value.map((function(TT) {
              return function(TT, wT) {
                return TT < (wT = wT || rT).length ? wT[TT] : "<" + TT + ">"
              }(TT, NT)
            })).join("")
          }

          function IT(TT) {
            if (hT(+TT)) {
              var wT = +TT;
              if (wT === RT(wT)) return xT ? new VT(BigInt(wT)) : new oT(wT);
              throw new Error("Invalid integer: " + TT)
            }
            var NT = "-" === TT[0];
            NT && (TT = TT.slice(1));
            var dT = TT.split(/e/i);
            if (dT.length > 2) throw new Error("Invalid integer: " + dT.join("e"));
            if (2 === dT.length) {
              var yT = dT[1];
              if ("+" === yT[0] && (yT = yT.slice(1)), (yT = +yT) !== RT(yT) || !hT(yT)) throw new Error("Invalid integer: " + yT + " is not a valid exponent.");
              var rT = dT[0],
                YT = rT.indexOf(".");
              if (YT >= 0 && (yT -= rT.length - YT - 1, rT = rT.slice(0, YT) + rT.slice(YT + 1)), yT < 0) throw new Error("Cannot include negative exponent part for integers");
              TT = rT += new Array(yT + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(TT)) throw new Error("Invalid integer: " + TT);
            if (xT) return new VT(BigInt(NT ? "-" + TT : TT));
            for (var mT = [], WT = TT.length, FT = WT - 7; WT > 0;) mT.push(+TT.slice(FT, WT)), (FT -= 7) < 0 && (FT = 0), WT -= 7;
            return BT(mT), new GT(mT, NT)
          }

          function tT(TT) {
            return "number" === typeof TT ? function(TT) {
              if (xT) return new VT(BigInt(TT));
              if (hT(TT)) {
                if (TT !== RT(TT)) throw new Error(TT + " is not an integer.");
                return new oT(TT)
              }
              return IT(TT.toString())
            }(TT) : "string" === typeof TT ? IT(TT) : "bigint" === typeof TT ? new VT(TT) : TT
          }
          GT.prototype.toArray = function(TT) {
            return CT(this, TT)
          }, oT.prototype.toArray = function(TT) {
            return CT(this, TT)
          }, VT.prototype.toArray = function(TT) {
            return CT(this, TT)
          }, GT.prototype.toString = function(wT, NT) {
            if (wT === TT && (wT = 10), 10 !== wT || NT) return ZT(this, wT, NT);
            for (var dT, yT = this.value, rT = yT.length, xT = String(yT[--rT]); --rT >= 0;) dT = String(yT[rT]), xT += "0000000".slice(dT.length) + dT;
            return (this.sign ? "-" : "") + xT
          }, oT.prototype.toString = function(wT, NT) {
            return wT === TT && (wT = 10), 10 != wT || NT ? ZT(this, wT, NT) : String(this.value)
          }, VT.prototype.toString = oT.prototype.toString, VT.prototype.toJSON = GT.prototype.toJSON = oT.prototype.toJSON = function() {
            return this.toString()
          }, GT.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, GT.prototype.toJSNumber = GT.prototype.valueOf, oT.prototype.valueOf = function() {
            return this.value
          }, oT.prototype.toJSNumber = oT.prototype.valueOf, VT.prototype.valueOf = VT.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var QT = 0; QT < 1e3; QT++) YT[QT] = tT(QT), QT > 0 && (YT[-QT] = tT(-QT));
          return YT.one = YT[1], YT.zero = YT[0], YT.minusOne = YT[-1], YT.max = pT, YT.min = nT, YT.gcd = vT, YT.lcm = function(TT, wT) {
            return TT = tT(TT).abs(), wT = tT(wT).abs(), TT.divide(vT(TT, wT)).multiply(wT)
          }, YT.isInstance = function(TT) {
            return TT instanceof GT || TT instanceof oT || TT instanceof VT
          }, YT.randBetween = function(TT, wT, dT) {
            TT = tT(TT), wT = tT(wT);
            var yT = dT || Math.random,
              rT = nT(TT, wT),
              xT = pT(TT, wT).subtract(rT).add(1);
            if (xT.isSmall) return rT.add(Math.floor(yT() * xT));
            for (var GT = CT(xT, NT).value, oT = [], VT = !0, hT = 0; hT < GT.length; hT++) {
              var mT = VT ? GT[hT] + (hT + 1 < GT.length ? GT[hT + 1] / NT : 0) : NT,
                WT = RT(yT() * mT);
              oT.push(WT), WT < GT[hT] && (VT = !1)
            }
            return rT.add(YT.bh(oT, NT, !1))
          }, YT.bh = function(TT, wT, NT) {
            return OT(TT.map(tT), tT(wT || 10), NT)
          }, YT
        }();
        TT.hasOwnProperty("exports") && (TT.exports = wT)
      }(KN)), KN.exports),
      PN = rT(jN);

    function qN(TT, wT, NT) {
      let dT = 0;
      for (let yT = 0; yT < NT; yT++) {
        const NT = TT[wT + yT];
        if (void 0 === NT) break;
        dT += NT * 16 ** yT
      }
      return dT
    }

    function zN(TT) {
      const wT = [];
      for (let NT = 0; NT < TT.length; NT++) {
        let dT = Number(TT[NT]);
        for (let TT = 0; dT || TT < wT.length; TT++) dT += 10 * (wT[TT] || 0), wT[TT] = dT % 16, dT = (dT - wT[TT]) / 16
      }
      return wT
    }
    class sN {
      static fromString(TT) {
        return new sN(function(TT) {
          const wT = zN(TT),
            NT = Array(4);
          for (let dT = 0; dT < 4; dT++) NT[3 - dT] = qN(wT, 4 * dT, 4);
          return NT
        }(TT), TT)
      }
      static fromBit(TT) {
        const wT = Array(4),
          NT = Math.floor(TT / 16);
        for (let dT = 0; dT < 4; dT++) wT[3 - dT] = dT === NT ? 1 << TT - 16 * NT : 0;
        return new sN(wT)
      }
      constructor(TT, wT) {
        this.parts = TT, this.str = wT
      }
      and(TT) {
        let {
          parts: wT
        } = TT;
        return new sN(this.parts.map(((TT, NT) => TT & wT[NT])))
      }
      or(TT) {
        let {
          parts: wT
        } = TT;
        return new sN(this.parts.map(((TT, NT) => TT | wT[NT])))
      }
      xor(TT) {
        let {
          parts: wT
        } = TT;
        return new sN(this.parts.map(((TT, NT) => TT ^ wT[NT])))
      }
      not() {
        return new sN(this.parts.map((TT => ~TT)))
      }
      equals(TT) {
        let {
          parts: wT
        } = TT;
        return this.parts.every(((TT, NT) => TT === wT[NT]))
      }
      toString() {
        if (null != this.str) return this.str;
        const TT = new Array(16);
        return this.parts.forEach(((wT, NT) => {
          const dT = zN(wT.toString());
          for (let yT = 0; yT < 4; yT++) TT[yT + 4 * NT] = dT[3 - yT] || 0
        })), this.str = PN.bh(TT, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const aN = function() {
      try {
        return BigInt, !0
      } catch (TT) {
        return !1
      }
    }();
    aN && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const pN = {},
      nN = aN ? function(TT) {
        return BigInt(TT)
      } : function(TT) {
        return TT instanceof sN ? TT : ("number" === typeof TT && (TT = TT.toString()), null != pN[TT] || (pN[TT] = sN.fromString(TT)), pN[TT])
      },
      vN = nN(0),
      JN = aN ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vN) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vN)
      } : function() {
        let TT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vN;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vN).and(TT)
      },
      ON = aN ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vN) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vN)
      } : function() {
        let TT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vN;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vN).or(TT)
      },
      CN = aN ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vN) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vN)
      } : function() {
        let TT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vN;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vN).xor(TT)
      },
      ZN = aN ? function(TT, wT) {
        return TT === wT
      } : function(TT, wT) {
        return null == TT || null == wT ? TT == wT : TT.equals(wT)
      };
    var IN, tN, QN, HN, Td = {
      combine: function() {
        let TT = arguments.length <= 0 ? void 0 : arguments[0];
        for (let wT = 1; wT < arguments.length; wT++) TT = ON(TT, wT < 0 || arguments.length <= wT ? void 0 : arguments[wT]);
        return TT
      },
      add: function(TT, wT) {
        return wT === vN ? TT : ON(TT, wT)
      },
      remove: function(TT, wT) {
        return wT === vN ? TT : CN(TT, JN(TT, wT))
      },
      filter: JN,
      invert: aN ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vN)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vN).not()
      },
      has: function(TT, wT) {
        return ZN(JN(TT, wT), wT)
      },
      hasAny: function(TT, wT) {
        return !ZN(JN(TT, wT), vN)
      },
      equals: ZN,
      deserialize: nN,
      getFlag: aN ? function(TT) {
        return BigInt(1) << BigInt(TT)
      } : function(TT) {
        return sN.fromBit(TT)
      }
    };
    ! function(TT) {
      TT[TT.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", TT[TT.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", TT[TT.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", TT[TT.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", TT[TT.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", TT[TT.RATELIMITED = 4002] = "RATELIMITED", TT[TT.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", TT[TT.INVALID_VERSION = 4004] = "INVALID_VERSION", TT[TT.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(IN || (IN = {})),
    function(TT) {
      TT[TT.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", TT[TT.INVALID_COMMAND = 4002] = "INVALID_COMMAND", TT[TT.INVALID_GUILD = 4003] = "INVALID_GUILD", TT[TT.INVALID_EVENT = 4004] = "INVALID_EVENT", TT[TT.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", TT[TT.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", TT[TT.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", TT[TT.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", TT[TT.INVALID_TOKEN = 4009] = "INVALID_TOKEN", TT[TT.INVALID_USER = 4010] = "INVALID_USER"
    }(tN || (tN = {})),
    function(TT) {
      TT.LANDSCAPE = "landscape", TT.PORTRAIT = "portrait"
    }(QN || (QN = {})),
    function(TT) {
      TT.MOBILE = "mobile", TT.DESKTOP = "desktop"
    }(HN || (HN = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: Td.getFlag(0),
      KICK_MEMBERS: Td.getFlag(1),
      BAN_MEMBERS: Td.getFlag(2),
      ADMINISTRATOR: Td.getFlag(3),
      MANAGE_CHANNELS: Td.getFlag(4),
      MANAGE_GUILD: Td.getFlag(5),
      ADD_REACTIONS: Td.getFlag(6),
      VIEW_AUDIT_LOG: Td.getFlag(7),
      PRIORITY_SPEAKER: Td.getFlag(8),
      STREAM: Td.getFlag(9),
      VIEW_CHANNEL: Td.getFlag(10),
      SEND_MESSAGES: Td.getFlag(11),
      SEND_TTS_MESSAGES: Td.getFlag(12),
      MANAGE_MESSAGES: Td.getFlag(13),
      EMBED_LINKS: Td.getFlag(14),
      ATTACH_FILES: Td.getFlag(15),
      READ_MESSAGE_HISTORY: Td.getFlag(16),
      MENTION_EVERYONE: Td.getFlag(17),
      USE_EXTERNAL_EMOJIS: Td.getFlag(18),
      VIEW_GUILD_INSIGHTS: Td.getFlag(19),
      CONNECT: Td.getFlag(20),
      SPEAK: Td.getFlag(21),
      MUTE_MEMBERS: Td.getFlag(22),
      DEAFEN_MEMBERS: Td.getFlag(23),
      MOVE_MEMBERS: Td.getFlag(24),
      USE_VAD: Td.getFlag(25),
      CHANGE_NICKNAME: Td.getFlag(26),
      MANAGE_NICKNAMES: Td.getFlag(27),
      MANAGE_ROLES: Td.getFlag(28),
      MANAGE_WEBHOOKS: Td.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: Td.getFlag(30),
      USE_APPLICATION_COMMANDS: Td.getFlag(31),
      REQUEST_TO_SPEAK: Td.getFlag(32),
      MANAGE_EVENTS: Td.getFlag(33),
      MANAGE_THREADS: Td.getFlag(34),
      CREATE_PUBLIC_THREADS: Td.getFlag(35),
      CREATE_PRIVATE_THREADS: Td.getFlag(36),
      USE_EXTERNAL_STICKERS: Td.getFlag(37),
      SEND_MESSAGES_IN_THREADS: Td.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: Td.getFlag(39),
      MODERATE_MEMBERS: Td.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: Td.getFlag(41),
      USE_SOUNDBOARD: Td.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: Td.getFlag(43),
      CREATE_EVENTS: Td.getFlag(44),
      USE_EXTERNAL_SOUNDS: Td.getFlag(45),
      SEND_VOICE_MESSAGES: Td.getFlag(46),
      SEND_POLLS: Td.getFlag(49),
      USE_EXTERNAL_APPS: Td.getFlag(50)
    });

    function wd(TT) {
      return gN((wT => {
        var NT;
        const [dT] = null !== (NT = Object.entries(TT).find((TT => {
          let [, NT] = TT;
          return NT === wT
        }))) && void 0 !== NT ? NT : [];
        return null != wT && void 0 === dT ? TT.UNHANDLED : wT
      }), Iw().or(tw()))
    }

    function Nd(TT) {
      const wT = Ow().transform((wT => {
        const NT = TT.safeParse(wT);
        return NT.success ? NT.data : TT._def.defaultValue()
      }));
      return wT.overlayType = TT, wT
    }
    const dd = cN.object({
        image_url: cN.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      yd = cN.object({
        mediaUrl: cN.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      rd = cN.object({
        access_token: cN.union([cN.string(), cN.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      xd = cN.object({
        access_token: cN.string(),
        user: cN.object({
          username: cN.string(),
          discriminator: cN.string(),
          id: cN.string(),
          avatar: cN.union([cN.string(), cN.null()]).optional(),
          public_flags: cN.number(),
          global_name: cN.union([cN.string(), cN.null()]).optional()
        }),
        scopes: cN.array(Nd(cN.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(cN.literal(-1)).default(-1))),
        expires: cN.string(),
        application: cN.object({
          description: cN.string(),
          icon: cN.union([cN.string(), cN.null()]).optional(),
          id: cN.string(),
          rpc_origins: cN.array(cN.string()).optional(),
          name: cN.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      Yd = cN.object({
        participants: cN.array(cN.object({
          id: cN.string(),
          username: cN.string(),
          global_name: cN.union([cN.string(), cN.null()]).optional(),
          discriminator: cN.string(),
          avatar: cN.union([cN.string(), cN.null()]).optional(),
          flags: cN.number(),
          bot: cN.boolean(),
          avatar_decoration_data: cN.union([cN.object({
            asset: cN.union([cN.string(), cN.null()]).optional(),
            skuId: cN.string().optional(),
            expiresAt: cN.number().optional()
          }), cN.null()]).optional(),
          premium_type: cN.union([cN.number(), cN.null()]).optional(),
          nickname: cN.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      Gd = cN.object({
        command: cN.string(),
        options: cN.array(cN.object({
          name: cN.string(),
          value: cN.string()
        })).optional(),
        content: cN.string().max(2e3).optional(),
        require_launch_channel: cN.boolean().optional(),
        preview_image: cN.object({
          height: cN.number(),
          url: cN.string(),
          width: cN.number()
        }).optional(),
        components: cN.array(cN.object({
          type: cN.literal(1),
          components: cN.array(cN.object({
            type: cN.literal(2),
            style: cN.number().gte(1).lte(5),
            label: cN.string().max(80).optional(),
            custom_id: cN.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: cN.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      od = cN.object({
        success: cN.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      Vd = cN.object({
        custom_id: cN.string().max(64).optional(),
        message: cN.string().max(1e3),
        link_id: cN.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      hd = cN.object({
        success: cN.boolean(),
        didCopyLink: cN.boolean(),
        didSendMessage: cN.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      md = cN.object({
        relationships: cN.array(cN.object({
          type: cN.number(),
          user: cN.object({
            id: cN.string(),
            username: cN.string(),
            global_name: cN.union([cN.string(), cN.null()]).optional(),
            discriminator: cN.string(),
            avatar: cN.union([cN.string(), cN.null()]).optional(),
            flags: cN.number(),
            bot: cN.boolean(),
            avatar_decoration_data: cN.union([cN.object({
              asset: cN.union([cN.string(), cN.null()]).optional(),
              skuId: cN.string().optional(),
              expiresAt: cN.number().optional()
            }), cN.null()]).optional(),
            premium_type: cN.union([cN.number(), cN.null()]).optional()
          }),
          presence: cN.object({
            status: cN.string(),
            activity: cN.union([cN.object({
              session_id: cN.string().optional(),
              type: cN.number().optional(),
              name: cN.string(),
              url: cN.union([cN.string(), cN.null()]).optional(),
              application_id: cN.string().optional(),
              status_display_type: cN.number().optional(),
              state: cN.string().optional(),
              state_url: cN.string().optional(),
              details: cN.string().optional(),
              details_url: cN.string().optional(),
              emoji: cN.union([cN.object({
                name: cN.string(),
                id: cN.union([cN.string(), cN.null()]).optional(),
                animated: cN.union([cN.boolean(), cN.null()]).optional()
              }), cN.null()]).optional(),
              assets: cN.object({
                large_image: cN.string().optional(),
                large_text: cN.string().optional(),
                large_url: cN.string().optional(),
                small_image: cN.string().optional(),
                small_text: cN.string().optional(),
                small_url: cN.string().optional()
              }).optional(),
              timestamps: cN.object({
                start: cN.number().optional(),
                end: cN.number().optional()
              }).optional(),
              party: cN.object({
                id: cN.string().optional(),
                size: cN.array(cN.number()).min(2).max(2).optional(),
                privacy: cN.number().optional()
              }).optional(),
              secrets: cN.object({
                match: cN.string().optional(),
                join: cN.string().optional()
              }).optional(),
              sync_id: cN.string().optional(),
              created_at: cN.number().optional(),
              instance: cN.boolean().optional(),
              flags: cN.number().optional(),
              metadata: cN.object({}).optional(),
              platform: cN.string().optional(),
              supported_platforms: cN.array(cN.string()).optional(),
              buttons: cN.array(cN.string()).optional(),
              hangStatus: cN.string().optional()
            }), cN.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      Wd = cN.object({
        user_id: cN.string(),
        content: cN.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      Bd = cN.object({
        id: cN.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      Fd = cN.union([cN.object({
        id: cN.string(),
        username: cN.string(),
        global_name: cN.union([cN.string(), cN.null()]).optional(),
        discriminator: cN.string(),
        avatar: cN.union([cN.string(), cN.null()]).optional(),
        flags: cN.number(),
        bot: cN.boolean(),
        avatar_decoration_data: cN.union([cN.object({
          asset: cN.union([cN.string(), cN.null()]).optional(),
          skuId: cN.string().optional(),
          expiresAt: cN.number().optional()
        }), cN.null()]).optional(),
        premium_type: cN.union([cN.number(), cN.null()]).optional()
      }), cN.null()]),
      Rd = cN.object({
        quest_id: cN.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      Sd = cN.object({
        quest_id: cN.string(),
        is_enrolled: cN.boolean(),
        enrolled_at: cN.union([cN.string(), cN.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      Ad = cN.object({
        quest_id: cN.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      Dd = cN.object({
        success: cN.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      Md = cN.object({
        quest_id: cN.string(),
        enrolled_at: cN.union([cN.string(), cN.null()]).optional(),
        completed_at: cN.union([cN.string(), cN.null()]).optional(),
        external_cta_url: cN.string()
      }).describe('Response for "GET_QUEST" Command'),
      ud = cN.object({
        ticket: cN.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var fd;
    ! function(TT) {
      TT.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", TT.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", TT.AUTHENTICATE = "AUTHENTICATE", TT.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", TT.SHARE_INTERACTION = "SHARE_INTERACTION", TT.SHARE_LINK = "SHARE_LINK", TT.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", TT.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", TT.GET_USER = "GET_USER", TT.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", TT.QUEST_START_TIMER = "QUEST_START_TIMER", TT.GET_QUEST = "GET_QUEST", TT.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(fd || (fd = {}));
    const kd = cN.object({}).optional().nullable(),
      Xd = cN.void(),
      Ud = {
        [fd.INITIATE_IMAGE_UPLOAD]: {
          request: Xd,
          response: dd
        },
        [fd.OPEN_SHARE_MOMENT_DIALOG]: {
          request: yd,
          response: kd
        },
        [fd.AUTHENTICATE]: {
          request: rd,
          response: xd
        },
        [fd.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: Xd,
          response: Yd
        },
        [fd.SHARE_INTERACTION]: {
          request: Gd,
          response: od
        },
        [fd.SHARE_LINK]: {
          request: Vd,
          response: hd
        },
        [fd.GET_RELATIONSHIPS]: {
          request: Xd,
          response: md
        },
        [fd.INVITE_USER_EMBEDDED]: {
          request: Wd,
          response: kd
        },
        [fd.GET_USER]: {
          request: Bd,
          response: Fd
        },
        [fd.GET_QUEST_ENROLLMENT_STATUS]: {
          request: Rd,
          response: Sd
        },
        [fd.QUEST_START_TIMER]: {
          request: Ad,
          response: Dd
        },
        [fd.GET_QUEST]: {
          request: Xd,
          response: Md
        },
        [fd.REQUEST_PROXY_TICKET_REFRESH]: {
          request: Xd,
          response: ud
        }
      },
      ld = "DISPATCH";
    var bd;
    ! function(TT) {
      TT.AUTHORIZE = "AUTHORIZE", TT.GET_GUILDS = "GET_GUILDS", TT.GET_GUILD = "GET_GUILD", TT.GET_CHANNEL = "GET_CHANNEL", TT.GET_CHANNELS = "GET_CHANNELS", TT.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", TT.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", TT.SUBSCRIBE = "SUBSCRIBE", TT.UNSUBSCRIBE = "UNSUBSCRIBE", TT.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", TT.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", TT.SET_ACTIVITY = "SET_ACTIVITY", TT.GET_SKUS = "GET_SKUS", TT.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", TT.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", TT.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", TT.START_PURCHASE = "START_PURCHASE", TT.SET_CONFIG = "SET_CONFIG", TT.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", TT.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", TT.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", TT.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", TT.CAPTURE_LOG = "CAPTURE_LOG", TT.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", TT.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", TT.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", TT.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", TT.AUTHENTICATE = "AUTHENTICATE", TT.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", TT.GET_QUEST = "GET_QUEST", TT.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", TT.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", TT.GET_USER = "GET_USER", TT.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", TT.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", TT.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", TT.QUEST_START_TIMER = "QUEST_START_TIMER", TT.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", TT.SHARE_INTERACTION = "SHARE_INTERACTION", TT.SHARE_LINK = "SHARE_LINK"
    }(bd || (bd = {}));
    const gd = VN({
        cmd: Iw(),
        data: xN(),
        evt: yN(),
        nonce: Iw()
      }).passthrough(),
      ed = (wd(Object.assign(Object.assign({}, xd.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), md.shape.relationships.element),
      Ld = VN({
        id: Iw(),
        username: Iw(),
        discriminator: Iw(),
        global_name: Iw().optional().nullable(),
        avatar: Iw().optional().nullable(),
        avatar_decoration_data: VN({
          asset: Iw(),
          sku_id: Iw().optional()
        }).nullable(),
        bot: TN(),
        flags: tw().optional().nullable(),
        premium_type: tw().optional().nullable()
      }),
      Ed = VN({
        user: Ld,
        nick: Iw().optional().nullable(),
        roles: oN(Iw()),
        joined_at: Iw(),
        deaf: TN(),
        mute: TN()
      }),
      cd = VN({
        user_id: Iw(),
        nick: Iw().optional().nullable(),
        guild_id: Iw(),
        avatar: Iw().optional().nullable(),
        avatar_decoration_data: VN({
          asset: Iw(),
          sku_id: Iw().optional().nullable()
        }).optional().nullable(),
        color_string: Iw().optional().nullable()
      }),
      Kd = VN({
        id: Iw(),
        name: Iw().optional().nullable(),
        roles: oN(Iw()).optional().nullable(),
        user: Ld.optional().nullable(),
        require_colons: TN().optional().nullable(),
        managed: TN().optional().nullable(),
        animated: TN().optional().nullable(),
        available: TN().optional().nullable()
      }),
      jd = VN({
        mute: TN(),
        deaf: TN(),
        self_mute: TN(),
        self_deaf: TN(),
        suppress: TN()
      }),
      Pd = VN({
        mute: TN(),
        nick: Iw(),
        user: Ld,
        voice_state: jd,
        volume: tw()
      }),
      qd = wd({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      zd = VN({
        name: Iw(),
        type: tw(),
        url: Iw().optional().nullable(),
        created_at: tw().optional().nullable(),
        timestamps: VN({
          start: tw(),
          end: tw()
        }).partial().optional().nullable(),
        application_id: Iw().optional().nullable(),
        details: Iw().optional().nullable(),
        details_url: Iw().url().optional().nullable(),
        state: Iw().optional().nullable(),
        state_url: Iw().url().optional().nullable(),
        emoji: Kd.optional().nullable(),
        party: VN({
          id: Iw().optional().nullable(),
          size: oN(tw()).optional().nullable()
        }).optional().nullable(),
        assets: VN({
          large_image: Iw().nullable(),
          large_text: Iw().nullable(),
          large_url: Iw().url().optional().nullable(),
          small_image: Iw().nullable(),
          small_text: Iw().nullable(),
          small_url: Iw().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: VN({
          join: Iw(),
          match: Iw()
        }).partial().optional().nullable(),
        instance: TN().optional().nullable(),
        flags: tw().optional().nullable()
      }),
      sd = VN({
        id: Iw(),
        type: wd({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: Iw(),
        deny: Iw()
      }),
      pd = {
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
      nd = VN({
        id: Iw(),
        type: wd(pd),
        guild_id: Iw().optional().nullable(),
        position: tw().optional().nullable(),
        permission_overwrites: oN(sd).optional().nullable(),
        name: Iw().optional().nullable(),
        topic: Iw().optional().nullable(),
        nsfw: TN().optional().nullable(),
        last_message_id: Iw().optional().nullable(),
        bitrate: tw().optional().nullable(),
        user_limit: tw().optional().nullable(),
        rate_limit_per_user: tw().optional().nullable(),
        recipients: oN(Ld).optional().nullable(),
        icon: Iw().optional().nullable(),
        owner_id: Iw().optional().nullable(),
        application_id: Iw().optional().nullable(),
        parent_id: Iw().optional().nullable(),
        last_pin_timestamp: Iw().optional().nullable()
      }),
      vd = VN({
        user: Ld,
        guild_id: Iw(),
        status: qd,
        activities: oN(zd),
        client_status: VN({
          desktop: qd,
          mobile: qd,
          web: qd
        }).partial()
      }),
      Jd = VN({
        id: Iw(),
        name: Iw(),
        color: tw(),
        hoist: TN(),
        position: tw(),
        permissions: Iw(),
        managed: TN(),
        mentionable: TN()
      }),
      Od = (VN({
        id: Iw(),
        name: Iw(),
        owner_id: Iw(),
        icon: Iw().nullable(),
        icon_hash: Iw().optional().nullable(),
        splash: Iw().nullable(),
        discovery_splash: Iw().nullable(),
        owner: TN().optional().nullable(),
        permissions: Iw().optional().nullable(),
        region: Iw(),
        afk_channel_id: Iw().nullable(),
        afk_timeout: tw(),
        widget_enabled: TN().optional().nullable(),
        widget_channel_id: Iw().optional().nullable(),
        verification_level: tw(),
        default_message_notifications: tw(),
        explicit_content_filter: tw(),
        roles: oN(Jd),
        emojis: oN(Kd),
        features: oN(Iw()),
        mfa_level: tw(),
        application_id: Iw().nullable(),
        system_channel_id: Iw().nullable(),
        system_channel_flags: tw(),
        rules_channel_id: Iw().nullable(),
        joined_at: Iw().optional().nullable(),
        large: TN().optional().nullable(),
        unavailable: TN().optional().nullable(),
        member_count: tw().optional().nullable(),
        voice_states: oN(jd).optional().nullable(),
        members: oN(Ed).optional().nullable(),
        channels: oN(nd).optional().nullable(),
        presences: oN(vd).optional().nullable(),
        max_presences: tw().optional().nullable(),
        max_members: tw().optional().nullable(),
        vanity_url_code: Iw().nullable(),
        description: Iw().nullable(),
        banner: Iw().nullable(),
        premium_tier: tw(),
        premium_subscription_count: tw().optional().nullable(),
        preferred_locale: Iw(),
        public_updates_channel_id: Iw().nullable(),
        max_video_channel_users: tw().optional().nullable(),
        approximate_member_count: tw().optional().nullable(),
        approximate_presence_count: tw().optional().nullable()
      }), VN({
        id: Iw(),
        guild_id: Iw(),
        type: tw(),
        name: Iw()
      })),
      Cd = VN({
        id: Iw(),
        filename: Iw(),
        size: tw(),
        url: Iw(),
        proxy_url: Iw(),
        height: tw().optional().nullable(),
        width: tw().optional().nullable()
      }),
      Zd = VN({
        text: Iw(),
        icon_url: Iw().optional().nullable(),
        proxy_icon_url: Iw().optional().nullable()
      }),
      Id = VN({
        url: Iw().optional().nullable(),
        proxy_url: Iw().optional().nullable(),
        height: tw().optional().nullable(),
        width: tw().optional().nullable()
      }),
      td = Id.omit({
        proxy_url: !0
      }),
      Qd = VN({
        name: Iw().optional().nullable(),
        url: Iw().optional().nullable()
      }),
      Hd = VN({
        name: Iw().optional().nullable(),
        url: Iw().optional().nullable(),
        icon_url: Iw().optional().nullable(),
        proxy_icon_url: Iw().optional().nullable()
      }),
      Ty = VN({
        name: Iw(),
        value: Iw(),
        inline: TN()
      }),
      wy = VN({
        title: Iw().optional().nullable(),
        type: Iw().optional().nullable(),
        description: Iw().optional().nullable(),
        url: Iw().optional().nullable(),
        timestamp: Iw().optional().nullable(),
        color: tw().optional().nullable(),
        footer: Zd.optional().nullable(),
        image: Id.optional().nullable(),
        thumbnail: Id.optional().nullable(),
        video: td.optional().nullable(),
        provider: Qd.optional().nullable(),
        author: Hd.optional().nullable(),
        fields: oN(Ty).optional().nullable()
      }),
      Ny = VN({
        count: tw(),
        me: TN(),
        emoji: Kd
      }),
      dy = VN({
        type: tw(),
        party_id: Iw().optional().nullable()
      }),
      yy = VN({
        id: Iw(),
        cover_image: Iw().optional().nullable(),
        description: Iw(),
        icon: Iw().optional().nullable(),
        name: Iw()
      }),
      ry = VN({
        message_id: Iw().optional().nullable(),
        channel_id: Iw().optional().nullable(),
        guild_id: Iw().optional().nullable()
      }),
      xy = VN({
        id: Iw(),
        channel_id: Iw(),
        guild_id: Iw().optional().nullable(),
        author: Ld.optional().nullable(),
        member: Ed.optional().nullable(),
        content: Iw(),
        timestamp: Iw(),
        edited_timestamp: Iw().optional().nullable(),
        tts: TN(),
        mention_everyone: TN(),
        mentions: oN(Ld),
        mention_roles: oN(Iw()),
        mention_channels: oN(Od),
        attachments: oN(Cd),
        embeds: oN(wy),
        reactions: oN(Ny).optional().nullable(),
        nonce: mN([Iw(), tw()]).optional().nullable(),
        pinned: TN(),
        webhook_id: Iw().optional().nullable(),
        type: tw(),
        activity: dy.optional().nullable(),
        application: yy.optional().nullable(),
        message_reference: ry.optional().nullable(),
        flags: tw().optional().nullable(),
        stickers: oN(xN()).optional().nullable(),
        referenced_message: xN().optional().nullable()
      }),
      Yy = VN({
        id: Iw(),
        name: Iw()
      }),
      Gy = VN({
        type: wd({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: tw(),
        name: Iw()
      }),
      oy = VN({
        type: wd({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: TN(),
        threshold: tw(),
        shortcut: oN(Gy),
        delay: tw()
      }),
      Vy = VN({
        device_id: Iw(),
        volume: tw(),
        available_devices: oN(Yy)
      }),
      hy = (VN({
        type: wd({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: Iw(),
        vendor: VN({
          name: Iw(),
          url: Iw()
        }),
        model: VN({
          name: Iw(),
          url: Iw()
        }),
        related: oN(Iw()),
        echo_cancellation: TN().optional().nullable(),
        noise_suppression: TN().optional().nullable(),
        automatic_gain_control: TN().optional().nullable(),
        hardware_mute: TN().optional().nullable()
      }), VN({
        id: Iw(),
        name: Iw(),
        type: wd({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: VN({
          amount: tw(),
          currency: Iw()
        }),
        application_id: Iw(),
        flags: tw(),
        release_date: Iw().nullable()
      })),
      my = VN({
        id: Iw(),
        sku_id: Iw(),
        application_id: Iw(),
        user_id: Iw(),
        gift_code_flags: tw(),
        type: wd({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: Iw().optional().nullable(),
        branches: oN(Iw()).optional().nullable(),
        starts_at: Iw().optional().nullable(),
        ends_at: Iw().optional().nullable(),
        parent_id: Iw().optional().nullable(),
        consumed: TN().optional().nullable(),
        deleted: TN().optional().nullable(),
        gift_code_batch_id: Iw().optional().nullable()
      }),
      Wy = (wd({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), wd({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      By = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      Fy = (wd(By), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      Ry = (wd(Fy), "ERROR");
    var Sy;
    ! function(TT) {
      TT.READY = "READY", TT.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", TT.SPEAKING_START = "SPEAKING_START", TT.SPEAKING_STOP = "SPEAKING_STOP", TT.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", TT.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", TT.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", TT.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", TT.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", TT.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", TT.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", TT.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", TT.ACTIVITY_JOIN = "ACTIVITY_JOIN", TT.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(Sy || (Sy = {}));
    const Ay = gd.extend({
        evt: kN(Sy),
        nonce: Iw().nullable(),
        cmd: uN(ld),
        data: VN({}).passthrough()
      }),
      Dy = gd.extend({
        evt: uN(Ry),
        data: VN({
          code: tw(),
          message: Iw().optional()
        }).passthrough(),
        cmd: kN(bd),
        nonce: Iw().nullable()
      }),
      My = Ay.extend({
        evt: Iw()
      }),
      uy = mN([Ay, My, Dy]);
    const fy = {
      [Sy.READY]: {
        payload: Ay.extend({
          evt: uN(Sy.READY),
          data: VN({
            v: tw(),
            config: VN({
              cdn_host: Iw().optional(),
              api_endpoint: Iw(),
              environment: Iw()
            }),
            user: VN({
              id: Iw(),
              username: Iw(),
              discriminator: Iw(),
              avatar: Iw().optional()
            }).optional()
          })
        })
      },
      [Sy.VOICE_STATE_UPDATE]: {
        payload: Ay.extend({
          evt: uN(Sy.VOICE_STATE_UPDATE),
          data: Pd
        }),
        subscribeArgs: VN({
          channel_id: Iw()
        })
      },
      [Sy.SPEAKING_START]: {
        payload: Ay.extend({
          evt: uN(Sy.SPEAKING_START),
          data: VN({
            lobby_id: Iw().optional(),
            channel_id: Iw().optional(),
            user_id: Iw()
          })
        }),
        subscribeArgs: VN({
          lobby_id: Iw().nullable().optional(),
          channel_id: Iw().nullable().optional()
        })
      },
      [Sy.SPEAKING_STOP]: {
        payload: Ay.extend({
          evt: uN(Sy.SPEAKING_STOP),
          data: VN({
            lobby_id: Iw().optional(),
            channel_id: Iw().optional(),
            user_id: Iw()
          })
        }),
        subscribeArgs: VN({
          lobby_id: Iw().nullable().optional(),
          channel_id: Iw().nullable().optional()
        })
      },
      [Sy.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: Ay.extend({
          evt: uN(Sy.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: VN({
            layout_mode: wd(Fy)
          })
        })
      },
      [Sy.ORIENTATION_UPDATE]: {
        payload: Ay.extend({
          evt: uN(Sy.ORIENTATION_UPDATE),
          data: VN({
            screen_orientation: wd(By),
            orientation: kN(QN)
          })
        })
      },
      [Sy.CURRENT_USER_UPDATE]: {
        payload: Ay.extend({
          evt: uN(Sy.CURRENT_USER_UPDATE),
          data: Ld
        })
      },
      [Sy.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: Ay.extend({
          evt: uN(Sy.CURRENT_GUILD_MEMBER_UPDATE),
          data: cd
        }),
        subscribeArgs: VN({
          guild_id: Iw()
        })
      },
      [Sy.ENTITLEMENT_CREATE]: {
        payload: Ay.extend({
          evt: uN(Sy.ENTITLEMENT_CREATE),
          data: VN({
            entitlement: my
          })
        })
      },
      [Sy.THERMAL_STATE_UPDATE]: {
        payload: Ay.extend({
          evt: uN(Sy.THERMAL_STATE_UPDATE),
          data: VN({
            thermal_state: Wy
          })
        })
      },
      [Sy.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: Ay.extend({
          evt: uN(Sy.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: VN({
            participants: Yd.shape.participants
          })
        })
      },
      [Sy.RELATIONSHIP_UPDATE]: {
        payload: Ay.extend({
          evt: uN(Sy.RELATIONSHIP_UPDATE),
          data: ed
        })
      },
      [Sy.ACTIVITY_JOIN]: {
        payload: Ay.extend({
          evt: uN(Sy.ACTIVITY_JOIN),
          data: VN({
            applicationId: Iw(),
            secret: Iw()
          })
        })
      },
      [Sy.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: Ay.extend({
          evt: uN(Sy.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: VN({
            quest_id: Iw(),
            is_enrolled: TN(),
            enrolled_at: Iw().date()
          })
        })
      }
    };
    const ky = VN({}).nullable(),
      Xy = VN({
        code: Iw()
      }),
      Uy = VN({
        guilds: oN(VN({
          id: Iw(),
          name: Iw()
        }))
      }),
      ly = VN({
        id: Iw(),
        name: Iw(),
        icon_url: Iw().optional(),
        members: oN(Ed)
      }),
      by = VN({
        id: Iw(),
        type: wd(pd),
        guild_id: Iw().optional().nullable(),
        name: Iw().optional().nullable(),
        topic: Iw().optional().nullable(),
        bitrate: tw().optional().nullable(),
        user_limit: tw().optional().nullable(),
        position: tw().optional().nullable(),
        voice_states: oN(Pd),
        messages: oN(xy)
      }),
      gy = VN({
        channels: oN(nd)
      }),
      ey = (by.nullable(), by.nullable()),
      Ly = by.nullable(),
      Ey = (VN({
        input: Vy,
        output: Vy,
        mode: oy,
        automatic_gain_control: TN(),
        echo_cancellation: TN(),
        noise_suppression: TN(),
        qos: TN(),
        silence_warning: TN(),
        deaf: TN(),
        mute: TN()
      }), VN({
        evt: Iw()
      })),
      iy = VN({
        shortcut: Gy
      }),
      cy = zd,
      Ky = VN({
        skus: oN(hy)
      }),
      jy = VN({
        entitlements: oN(my)
      }),
      Py = oN(my).nullable(),
      qy = VN({
        use_interactive_pip: TN()
      }),
      zy = VN({
        locale: Iw()
      }),
      sy = VN({
        enabled: TN()
      }),
      ay = VN({
        permissions: Hw().or(Iw())
      }),
      py = Nd(VN({
        opened: TN().or(yN())
      }).default({
        opened: null
      })),
      ny = VN({
        iosKeyboardResizesView: lN(TN())
      }),
      vy = gd.extend({
        cmd: kN(bd),
        evt: yN()
      });

    function Jy(TT) {
      let {
        cmd: wT,
        data: NT
      } = TT;
      switch (wT) {
        case bd.AUTHORIZE:
          return Xy.parse(NT);
        case bd.CAPTURE_SHORTCUT:
          return iy.parse(NT);
        case bd.ENCOURAGE_HW_ACCELERATION:
          return sy.parse(NT);
        case bd.GET_CHANNEL:
          return by.parse(NT);
        case bd.GET_CHANNELS:
          return gy.parse(NT);
        case bd.GET_CHANNEL_PERMISSIONS:
          return ay.parse(NT);
        case bd.GET_GUILD:
          return ly.parse(NT);
        case bd.GET_GUILDS:
          return Uy.parse(NT);
        case bd.GET_PLATFORM_BEHAVIORS:
          return ny.parse(NT);
        case bd.GET_CHANNEL:
          return by.parse(NT);
        case bd.SELECT_TEXT_CHANNEL:
          return Ly.parse(NT);
        case bd.SELECT_VOICE_CHANNEL:
          return ey.parse(NT);
        case bd.SET_ACTIVITY:
          return cy.parse(NT);
        case bd.GET_SKUS_EMBEDDED:
          return Ky.parse(NT);
        case bd.GET_ENTITLEMENTS_EMBEDDED:
          return jy.parse(NT);
        case bd.SET_CONFIG:
          return qy.parse(NT);
        case bd.START_PURCHASE:
          return Py.parse(NT);
        case bd.SUBSCRIBE:
        case bd.UNSUBSCRIBE:
          return Ey.parse(NT);
        case bd.USER_SETTINGS_GET_LOCALE:
          return zy.parse(NT);
        case bd.OPEN_EXTERNAL_LINK:
          return py.parse(NT);
        case bd.SET_ORIENTATION_LOCK_STATE:
        case bd.SET_CERTIFIED_DEVICES:
        case bd.SEND_ANALYTICS_EVENT:
        case bd.OPEN_INVITE_DIALOG:
        case bd.CAPTURE_LOG:
        case bd.GET_SKUS:
        case bd.GET_ENTITLEMENTS:
          return ky.parse(NT);
        case bd.AUTHENTICATE:
        case bd.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case bd.GET_QUEST:
        case bd.GET_QUEST_ENROLLMENT_STATUS:
        case bd.GET_RELATIONSHIPS:
        case bd.GET_USER:
        case bd.INITIATE_IMAGE_UPLOAD:
        case bd.INVITE_USER_EMBEDDED:
        case bd.OPEN_SHARE_MOMENT_DIALOG:
        case bd.QUEST_START_TIMER:
        case bd.REQUEST_PROXY_TICKET_REFRESH:
        case bd.SHARE_INTERACTION:
        case bd.SHARE_LINK:
          const {
            response: TT
          } = Ud[wT];
          return TT.parse(NT);
        default:
          ! function(TT, wT) {
            throw wT
          }(0, new Error(`Unrecognized command ${wT}`))
      }
    }
    VN({
      frame_id: Iw(),
      platform: kN(HN).optional().nullable()
    }), VN({
      v: uN(1),
      encoding: uN("json").optional(),
      client_id: Iw(),
      frame_id: Iw()
    });
    const Oy = VN({
        code: tw(),
        message: Iw().optional()
      }),
      Cy = VN({
        evt: Iw().nullable(),
        nonce: Iw().nullable(),
        data: xN().nullable(),
        cmd: Iw()
      }).passthrough();

    function Zy(TT) {
      const wT = Cy.parse(TT);
      return null != wT.evt ? wT.evt === Ry ? Dy.parse(wT) : function(TT) {
        const wT = TT.evt;
        if (!(wT in Sy)) throw new Error(`Unrecognized event type ${TT.evt}`);
        return fy[wT].payload.parse(TT)
      }(uy.parse(wT)) : function(TT) {
        return Object.assign(Object.assign({}, TT), {
          data: Jy(TT)
        })
      }(vy.passthrough().parse(wT))
    }

    function Iy(TT, wT, NT) {
      let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const yT = gd.extend({
        cmd: uN(wT),
        data: NT
      });
      return async NT => {
        const rT = await TT({
          cmd: wT,
          args: NT,
          transfer: dT(NT)
        });
        return yT.parse(rT).data
      }
    }

    function ty(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const NT = Ud[TT].response,
        dT = gd.extend({
          cmd: uN(TT),
          data: NT
        });
      return NT => async yT => {
        const rT = await NT({
          cmd: TT,
          args: yT,
          transfer: wT(yT)
        });
        return dT.parse(rT).data
      }
    }
    const Qy = TT => Iy(TT, bd.AUTHORIZE, Xy),
      Hy = TT => Iy(TT, bd.CAPTURE_LOG, ky),
      Tr = TT => Iy(TT, bd.ENCOURAGE_HW_ACCELERATION, sy),
      wr = TT => Iy(TT, bd.GET_CHANNEL, by),
      Nr = TT => Iy(TT, bd.GET_ENTITLEMENTS_EMBEDDED, jy),
      dr = TT => Iy(TT, bd.GET_SKUS_EMBEDDED, Ky),
      yr = TT => Iy(TT, bd.GET_CHANNEL_PERMISSIONS, ay),
      rr = TT => Iy(TT, bd.GET_PLATFORM_BEHAVIORS, ny),
      xr = TT => Iy(TT, bd.OPEN_EXTERNAL_LINK, py),
      Yr = TT => Iy(TT, bd.OPEN_INVITE_DIALOG, ky);
    zd.XW({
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
      type: zd.shape.type.optional(),
      instance: zd.shape.instance.optional()
    }).nullable();
    const Gr = TT => Iy(TT, bd.SET_ACTIVITY, cy),
      or = TT => Iy(TT, bd.SET_CONFIG, qy);
    const Vr = TT => ({
        lock_state: TT.lock_state,
        picture_in_picture_lock_state: TT.picture_in_picture_lock_state
      }),
      hr = TT => function(TT) {
        let {
          sendCommand: wT,
          cmd: NT,
          response: dT,
          fallbackTransform: yT,
          transferTransform: rT = () => {}
        } = TT;
        const xT = gd.extend({
          cmd: uN(NT),
          data: dT
        });
        return async TT => {
          try {
            const dT = await wT({
              cmd: NT,
              args: TT,
              transfer: rT(TT)
            });
            return xT.parse(dT).data
          } catch (dT) {
            if (dT.code === tN.INVALID_PAYLOAD) {
              const dT = yT(TT),
                YT = await wT({
                  cmd: NT,
                  args: dT,
                  transfer: rT(dT)
                });
              return xT.parse(YT).data
            }
            throw dT
          }
        }
      }({
        sendCommand: TT,
        cmd: bd.SET_ORIENTATION_LOCK_STATE,
        response: ky,
        fallbackTransform: Vr
      }),
      mr = TT => Iy(TT, bd.START_PURCHASE, Py),
      Wr = TT => Iy(TT, bd.USER_SETTINGS_GET_LOCALE, zy),
      Br = ty(fd.AUTHENTICATE),
      Fr = ty(fd.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      Rr = ty(fd.GET_QUEST),
      Sr = ty(fd.GET_QUEST_ENROLLMENT_STATUS),
      Ar = ty(fd.GET_RELATIONSHIPS),
      Dr = ty(fd.GET_USER),
      Mr = ty(fd.INITIATE_IMAGE_UPLOAD),
      ur = ty(fd.INVITE_USER_EMBEDDED),
      fr = ty(fd.OPEN_SHARE_MOMENT_DIALOG),
      kr = ty(fd.QUEST_START_TIMER),
      Xr = ty(fd.REQUEST_PROXY_TICKET_REFRESH),
      Ur = ty(fd.SHARE_INTERACTION),
      lr = ty(fd.SHARE_LINK);
    class br extends Error {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(wT), this.code = TT, this.message = wT, this.name = "Discord SDK Error"
      }
    }
    const gr = ["log", "warn", "debug", "info", "error"];
    var er = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let Lr;
    const Er = new Uint8Array(16);
    const ir = [];
    for (let ux = 0; ux < 256; ++ux) ir.push((ux + 256).toString(16).slice(1));

    function cr(TT, wT, NT) {
      if (er.randomUUID && !wT && !TT) return er.randomUUID();
      const dT = (TT = TT || {}).random ?? TT.rng?.() ?? function() {
        if (!Lr) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          Lr = crypto.getRandomValues.bind(crypto)
        }
        return Lr(Er)
      }();
      if (dT.length < 16) throw new Error("Random bytes length must be >= 16");
      return dT[6] = 15 & dT[6] | 64, dT[8] = 63 & dT[8] | 128,
        function(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (ir[TT[wT + 0]] + ir[TT[wT + 1]] + ir[TT[wT + 2]] + ir[TT[wT + 3]] + "-" + ir[TT[wT + 4]] + ir[TT[wT + 5]] + "-" + ir[TT[wT + 6]] + ir[TT[wT + 7]] + "-" + ir[TT[wT + 8]] + ir[TT[wT + 9]] + "-" + ir[TT[wT + 10]] + ir[TT[wT + 11]] + ir[TT[wT + 12]] + ir[TT[wT + 13]] + ir[TT[wT + 14]] + ir[TT[wT + 15]]).toLowerCase()
        }(dT)
    }
    var Kr;
    ! function(TT) {
      TT[TT.HANDSHAKE = 0] = "HANDSHAKE", TT[TT.FRAME = 1] = "FRAME", TT[TT.CLOSE = 2] = "CLOSE", TT[TT.HELLO = 3] = "HELLO"
    }(Kr || (Kr = {}));
    const jr = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class Pr {
      getTransfer(TT) {
        var wT;
        switch (TT.cmd) {
          case bd.SUBSCRIBE:
          case bd.UNSUBSCRIBE:
            return;
          default:
            return null !== (wT = TT.transfer) && void 0 !== wT ? wT : void 0
        }
      }
      constructor(TT, wT) {
        var NT;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new hT, this.pendingCommands = new Map, this.sendCommand = TT => {
            var wT;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const NT = cr();
            null === (wT = this.source) || void 0 === wT || wT.postMessage([Kr.FRAME, Object.assign(Object.assign({}, TT), {
              nonce: NT
            })], this.sourceOrigin, this.getTransfer(TT));
            return new Promise(((TT, wT) => {
              this.pendingCommands.set(NT, {
                resolve: TT,
                reject: wT
              })
            }))
          }, this.commands = (NT = this.sendCommand, {
            authorize: Qy(NT),
            captureLog: Hy(NT),
            encourageHardwareAcceleration: Tr(NT),
            getChannel: wr(NT),
            getChannelPermissions: yr(NT),
            getEntitlements: Nr(NT),
            getPlatformBehaviors: rr(NT),
            getSkus: dr(NT),
            openExternalLink: xr(NT),
            openInviteDialog: Yr(NT),
            setActivity: Gr(NT),
            setConfig: or(NT),
            setOrientationLockState: hr(NT),
            startPurchase: mr(NT),
            userSettingsGetLocale: Wr(NT),
            getInstanceConnectedParticipants: Fr(NT),
            authenticate: Br(NT),
            getActivityInstanceConnectedParticipants: Fr(NT),
            getQuest: Rr(NT),
            getQuestEnrollmentStatus: Sr(NT),
            getRelationships: Ar(NT),
            getUser: Dr(NT),
            initiateImageUpload: Mr(NT),
            inviteUserEmbedded: ur(NT),
            openShareMomentDialog: fr(NT),
            questStartTimer: kr(NT),
            requestProxyTicketRefresh: Xr(NT),
            shareInteraction: Ur(NT),
            shareLink: lr(NT)
          }), this.handleMessage = TT => {
            if (!jr.has(TT.origin)) return;
            const wT = TT.data;
            if (!Array.isArray(wT)) return;
            const [NT, dT] = wT;
            switch (NT) {
              case Kr.HELLO:
                return;
              case Kr.CLOSE:
                return this.handleClose(dT);
              case Kr.HANDSHAKE:
                return this.handleHandshake();
              case Kr.FRAME:
                return this.handleFrame(dT);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = TT, this.configuration = null !== wT && void 0 !== wT ? wT : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = HN.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const dT = new URLSearchParams(this._getSearch()),
          yT = dT.get("frame_id");
        if (!yT) throw new Error("frame_id query param is not defined");
        this.frameId = yT;
        const rT = dT.get("instance_id");
        if (!rT) throw new Error("instance_id query param is not defined");
        this.instanceId = rT;
        const xT = dT.get("platform");
        if (!xT) throw new Error("platform query param is not defined");
        if (xT !== HN.DESKTOP && xT !== HN.MOBILE) throw new Error(`Invalid query param "platform" of "${xT}". Valid values are "${HN.DESKTOP}" or "${HN.MOBILE}"`);
        this.platform = xT, this.customId = dT.get("custom_id"), this.referrerId = dT.get("referrer_id"), this.guildId = dT.get("guild_id"), this.channelId = dT.get("channel_id"), this.locationId = dT.get("location_id"), this.mobileAppVersion = dT.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var TT;
          return [null !== (TT = window.parent.opener) && void 0 !== TT ? TT : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(TT, wT) {
        var NT;
        window.removeEventListener("message", this.handleMessage);
        const dT = cr();
        null === (NT = this.source) || void 0 === NT || NT.postMessage([Kr.CLOSE, {
          code: TT,
          message: wT,
          nonce: dT
        }], this.sourceOrigin)
      }
      async subscribe(TT, wT) {
        for (var NT = arguments.length, dT = new Array(NT > 2 ? NT - 2 : 0), yT = 2; yT < NT; yT++) dT[yT - 2] = arguments[yT];
        const [rT] = dT, xT = this.eventBus.listenerCount(TT), YT = this.eventBus.on(TT, wT);
        return Object.values(Sy).includes(TT) && TT !== Sy.READY && 0 === xT && await this.sendCommand({
          cmd: bd.SUBSCRIBE,
          args: rT,
          evt: TT
        }), YT
      }
      async unsubscribe(TT, wT) {
        for (var NT = arguments.length, dT = new Array(NT > 2 ? NT - 2 : 0), yT = 2; yT < NT; yT++) dT[yT - 2] = arguments[yT];
        const [rT] = dT;
        return TT !== Sy.READY && 1 === this.eventBus.listenerCount(TT) && await this.sendCommand({
          cmd: bd.UNSUBSCRIBE,
          evt: TT,
          args: rT
        }), this.eventBus.off(TT, wT)
      }
      async ready() {
        this.isReady || await new Promise((TT => {
          this.eventBus.once(Sy.READY, TT)
        }))
      }
      parseMajorMobileVersion() {
        if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
          return parseInt(this.mobileAppVersion.split(".")[0])
        } catch (TT) {
          return -1
        }
        return -1
      }
      handshake() {
        var TT;
        const wT = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          NT = this.parseMajorMobileVersion();
        (this.platform === HN.DESKTOP || NT >= 250) && (wT.sdk_version = this.sdkVersion), null === (TT = this.source) || void 0 === TT || TT.postMessage([Kr.HANDSHAKE, wT], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(Sy.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const TT = (TT, wT) => {
          this.commands.captureLog({
            level: TT,
            message: wT
          })
        };
        gr.forEach((wT => {
          ! function(TT, wT, NT) {
            const dT = TT[wT],
              yT = TT;
            dT && (TT[wT] = function() {
              const TT = [].slice.call(arguments),
                rT = "" + TT.join(" ");
              NT(wT, rT), dT.apply(yT, TT)
            })
          }(console, wT, TT)
        }))
      }
      handleClose(TT) {
        Oy.parse(TT)
      }
      handleHandshake() {}
      handleFrame(TT) {
        var wT, NT;
        let dT;
        try {
          dT = Zy(TT)
        } catch (yT) {
          return console.error("Failed to parse", TT), void console.error(yT)
        }
        if ("DISPATCH" === dT.cmd) this.eventBus.emit(dT.evt, dT.data);
        else {
          if (dT.evt === Ry) {
            if (null != dT.nonce) return null === (wT = this.pendingCommands.get(dT.nonce)) || void 0 === wT || wT.reject(dT.data), void this.pendingCommands.delete(dT.nonce);
            this.eventBus.emit("error", new br(dT.data.code, dT.data.message))
          }
          if (null == dT.nonce) return void console.error("Missing nonce", TT);
          null === (NT = this.pendingCommands.get(dT.nonce)) || void 0 === NT || NT.resolve(dT), this.pendingCommands.delete(dT.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var qr, zr = 1e9,
      sr = !0,
      ar = "[DecimalError] ",
      pr = ar + "Invalid argument: ",
      nr = ar + "Exponent out of range: ",
      vr = Math.floor,
      Jr = Math.pow,
      Or = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      Cr = 1e7,
      Zr = 9007199254740991,
      Ir = vr(1286742750677284.5),
      tr = {};

    function Qr(TT, wT) {
      var NT, dT, yT, rT, xT, YT, GT, oT, VT = TT.constructor,
        hT = VT.precision;
      if (!TT.s || !wT.s) return wT.s || (wT = new VT(TT)), sr ? Gx(wT, hT) : wT;
      if (GT = TT.d, oT = wT.d, xT = TT.e, yT = wT.e, GT = GT.slice(), rT = xT - yT) {
        for (rT < 0 ? (dT = GT, rT = -rT, YT = oT.length) : (dT = oT, yT = xT, YT = GT.length), rT > (YT = (xT = Math.ceil(hT / 7)) > YT ? xT + 1 : YT + 1) && (rT = YT, dT.length = 1), dT.reverse(); rT--;) dT.push(0);
        dT.reverse()
      }
      for ((YT = GT.length) - (rT = oT.length) < 0 && (rT = YT, dT = oT, oT = GT, GT = dT), NT = 0; rT;) NT = (GT[--rT] = GT[rT] + oT[rT] + NT) / Cr | 0, GT[rT] %= Cr;
      for (NT && (GT.unshift(NT), ++yT), YT = GT.length; 0 == GT[--YT];) GT.pop();
      return wT.d = GT, wT.e = yT, sr ? Gx(wT, hT) : wT
    }

    function Hr(TT, wT, NT) {
      if (TT !== ~~TT || TT < wT || TT > NT) throw Error(pr + TT)
    }

    function Tx(TT) {
      var wT, NT, dT, yT = TT.length - 1,
        rT = "",
        xT = TT[0];
      if (yT > 0) {
        for (rT += xT, wT = 1; wT < yT; wT++)(NT = 7 - (dT = TT[wT] + "").length) && (rT += rx(NT)), rT += dT;
        (NT = 7 - (dT = (xT = TT[wT]) + "").length) && (rT += rx(NT))
      } else if (0 === xT) return "0";
      for (; xT % 10 === 0;) xT /= 10;
      return rT + xT
    }
    tr.absoluteValue = tr.abs = function() {
      var TT = new this.constructor(this);
      return TT.s && (TT.s = 1), TT
    }, tr.comparedTo = tr.cmp = function(TT) {
      var wT, NT, dT, yT, rT = this;
      if (TT = new rT.constructor(TT), rT.s !== TT.s) return rT.s || -TT.s;
      if (rT.e !== TT.e) return rT.e > TT.e ^ rT.s < 0 ? 1 : -1;
      for (wT = 0, NT = (dT = rT.d.length) < (yT = TT.d.length) ? dT : yT; wT < NT; ++wT)
        if (rT.d[wT] !== TT.d[wT]) return rT.d[wT] > TT.d[wT] ^ rT.s < 0 ? 1 : -1;
      return dT === yT ? 0 : dT > yT ^ rT.s < 0 ? 1 : -1
    }, tr.decimalPlaces = tr.dp = function() {
      var TT = this,
        wT = TT.d.length - 1,
        NT = 7 * (wT - TT.e);
      if (wT = TT.d[wT])
        for (; wT % 10 == 0; wT /= 10) NT--;
      return NT < 0 ? 0 : NT
    }, tr.dividedBy = tr.div = function(TT) {
      return wx(this, new this.constructor(TT))
    }, tr.dividedToIntegerBy = tr.idiv = function(TT) {
      var wT = this.constructor;
      return Gx(wx(this, new wT(TT), 0, 1), wT.precision)
    }, tr.equals = tr.eq = function(TT) {
      return !this.cmp(TT)
    }, tr.exponent = function() {
      return dx(this)
    }, tr.greaterThan = tr.gt = function(TT) {
      return this.cmp(TT) > 0
    }, tr.greaterThanOrEqualTo = tr.gte = function(TT) {
      return this.cmp(TT) >= 0
    }, tr.isInteger = tr.isint = function() {
      return this.e > this.d.length - 2
    }, tr.isNegative = tr.isneg = function() {
      return this.s < 0
    }, tr.isPositive = tr.ispos = function() {
      return this.s > 0
    }, tr.isZero = function() {
      return 0 === this.s
    }, tr.lessThan = tr.lt = function(TT) {
      return this.cmp(TT) < 0
    }, tr.lessThanOrEqualTo = tr.lte = function(TT) {
      return this.cmp(TT) < 1
    }, tr.logarithm = tr.log = function(TT) {
      var wT, NT = this,
        dT = NT.constructor,
        yT = dT.precision,
        rT = yT + 5;
      if (void 0 === TT) TT = new dT(10);
      else if ((TT = new dT(TT)).s < 1 || TT.eq(qr)) throw Error(ar + "NaN");
      if (NT.s < 1) throw Error(ar + (NT.s ? "NaN" : "-Infinity"));
      return NT.eq(qr) ? new dT(0) : (sr = !1, wT = wx(xx(NT, rT), xx(TT, rT), rT), sr = !0, Gx(wT, yT))
    }, tr.minus = tr.sub = function(TT) {
      var wT = this;
      return TT = new wT.constructor(TT), wT.s == TT.s ? ox(wT, TT) : Qr(wT, (TT.s = -TT.s, TT))
    }, tr.modulo = tr.mod = function(TT) {
      var wT, NT = this,
        dT = NT.constructor,
        yT = dT.precision;
      if (!(TT = new dT(TT)).s) throw Error(ar + "NaN");
      return NT.s ? (sr = !1, wT = wx(NT, TT, 0, 1).times(TT), sr = !0, NT.minus(wT)) : Gx(new dT(NT), yT)
    }, tr.naturalExponential = tr.exp = function() {
      return Nx(this)
    }, tr.naturalLogarithm = tr.ln = function() {
      return xx(this)
    }, tr.negated = tr.neg = function() {
      var TT = new this.constructor(this);
      return TT.s = -TT.s || 0, TT
    }, tr.plus = tr.add = function(TT) {
      var wT = this;
      return TT = new wT.constructor(TT), wT.s == TT.s ? Qr(wT, TT) : ox(wT, (TT.s = -TT.s, TT))
    }, tr.precision = tr.sd = function(TT) {
      var wT, NT, dT, yT = this;
      if (void 0 !== TT && TT !== !!TT && 1 !== TT && 0 !== TT) throw Error(pr + TT);
      if (wT = dx(yT) + 1, NT = 7 * (dT = yT.d.length - 1) + 1, dT = yT.d[dT]) {
        for (; dT % 10 == 0; dT /= 10) NT--;
        for (dT = yT.d[0]; dT >= 10; dT /= 10) NT++
      }
      return TT && wT > NT ? wT : NT
    }, tr.squareRoot = tr.sqrt = function() {
      var TT, wT, NT, dT, yT, rT, xT, YT = this,
        GT = YT.constructor;
      if (YT.s < 1) {
        if (!YT.s) return new GT(0);
        throw Error(ar + "NaN")
      }
      for (TT = dx(YT), sr = !1, 0 == (yT = Math.sqrt(+YT)) || yT == 1 / 0 ? (((wT = Tx(YT.d)).length + TT) % 2 == 0 && (wT += "0"), yT = Math.sqrt(wT), TT = vr((TT + 1) / 2) - (TT < 0 || TT % 2), dT = new GT(wT = yT == 1 / 0 ? "5e" + TT : (wT = yT.toExponential()).slice(0, wT.indexOf("e") + 1) + TT)) : dT = new GT(yT.toString()), yT = xT = (NT = GT.precision) + 3;;)
        if (dT = (rT = dT).plus(wx(YT, rT, xT + 2)).times(.5), Tx(rT.d).slice(0, xT) === (wT = Tx(dT.d)).slice(0, xT)) {
          if (wT = wT.slice(xT - 3, xT + 1), yT == xT && "4999" == wT) {
            if (Gx(rT, NT + 1, 0), rT.times(rT).eq(YT)) {
              dT = rT;
              break
            }
          } else if ("9999" != wT) break;
          xT += 4
        } return sr = !0, Gx(dT, NT)
    }, tr.times = tr.mul = function(TT) {
      var wT, NT, dT, yT, rT, xT, YT, GT, oT, VT = this,
        hT = VT.constructor,
        mT = VT.d,
        WT = (TT = new hT(TT)).d;
      if (!VT.s || !TT.s) return new hT(0);
      for (TT.s *= VT.s, NT = VT.e + TT.e, (GT = mT.length) < (oT = WT.length) && (rT = mT, mT = WT, WT = rT, xT = GT, GT = oT, oT = xT), rT = [], dT = xT = GT + oT; dT--;) rT.push(0);
      for (dT = oT; --dT >= 0;) {
        for (wT = 0, yT = GT + dT; yT > dT;) YT = rT[yT] + WT[dT] * mT[yT - dT - 1] + wT, rT[yT--] = YT % Cr | 0, wT = YT / Cr | 0;
        rT[yT] = (rT[yT] + wT) % Cr | 0
      }
      for (; !rT[--xT];) rT.pop();
      return wT ? ++NT : rT.shift(), TT.d = rT, TT.e = NT, sr ? Gx(TT, hT.precision) : TT
    }, tr.toDecimalPlaces = tr.todp = function(TT, wT) {
      var NT = this,
        dT = NT.constructor;
      return NT = new dT(NT), void 0 === TT ? NT : (Hr(TT, 0, zr), void 0 === wT ? wT = dT.rounding : Hr(wT, 0, 8), Gx(NT, TT + dx(NT) + 1, wT))
    }, tr.toExponential = function(TT, wT) {
      var NT, dT = this,
        yT = dT.constructor;
      return void 0 === TT ? NT = Vx(dT, !0) : (Hr(TT, 0, zr), void 0 === wT ? wT = yT.rounding : Hr(wT, 0, 8), NT = Vx(dT = Gx(new yT(dT), TT + 1, wT), !0, TT + 1)), NT
    }, tr.toFixed = function(TT, wT) {
      var NT, dT, yT = this,
        rT = yT.constructor;
      return void 0 === TT ? Vx(yT) : (Hr(TT, 0, zr), void 0 === wT ? wT = rT.rounding : Hr(wT, 0, 8), NT = Vx((dT = Gx(new rT(yT), TT + dx(yT) + 1, wT)).abs(), !1, TT + dx(dT) + 1), yT.isneg() && !yT.isZero() ? "-" + NT : NT)
    }, tr.toInteger = tr.toint = function() {
      var TT = this,
        wT = TT.constructor;
      return Gx(new wT(TT), dx(TT) + 1, wT.rounding)
    }, tr.toNumber = function() {
      return +this
    }, tr.toPower = tr.pow = function(TT) {
      var wT, NT, dT, yT, rT, xT, YT = this,
        GT = YT.constructor,
        oT = +(TT = new GT(TT));
      if (!TT.s) return new GT(qr);
      if (!(YT = new GT(YT)).s) {
        if (TT.s < 1) throw Error(ar + "Infinity");
        return YT
      }
      if (YT.eq(qr)) return YT;
      if (dT = GT.precision, TT.eq(qr)) return Gx(YT, dT);
      if (xT = (wT = TT.e) >= (NT = TT.d.length - 1), rT = YT.s, xT) {
        if ((NT = oT < 0 ? -oT : oT) <= Zr) {
          for (yT = new GT(qr), wT = Math.ceil(dT / 7 + 4), sr = !1; NT % 2 && hx((yT = yT.times(YT)).d, wT), 0 !== (NT = vr(NT / 2));) hx((YT = YT.times(YT)).d, wT);
          return sr = !0, TT.s < 0 ? new GT(qr).div(yT) : Gx(yT, dT)
        }
      } else if (rT < 0) throw Error(ar + "NaN");
      return rT = rT < 0 && 1 & TT.d[Math.max(wT, NT)] ? -1 : 1, YT.s = 1, sr = !1, yT = TT.times(xx(YT, dT + 12)), sr = !0, (yT = Nx(yT)).s = rT, yT
    }, tr.toPrecision = function(TT, wT) {
      var NT, dT, yT = this,
        rT = yT.constructor;
      return void 0 === TT ? dT = Vx(yT, (NT = dx(yT)) <= rT.toExpNeg || NT >= rT.toExpPos) : (Hr(TT, 1, zr), void 0 === wT ? wT = rT.rounding : Hr(wT, 0, 8), dT = Vx(yT = Gx(new rT(yT), TT, wT), TT <= (NT = dx(yT)) || NT <= rT.toExpNeg, TT)), dT
    }, tr.toSignificantDigits = tr.tosd = function(TT, wT) {
      var NT = this.constructor;
      return void 0 === TT ? (TT = NT.precision, wT = NT.rounding) : (Hr(TT, 1, zr), void 0 === wT ? wT = NT.rounding : Hr(wT, 0, 8)), Gx(new NT(this), TT, wT)
    }, tr.toString = tr.valueOf = tr.val = tr.toJSON = tr[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var TT = this,
        wT = dx(TT),
        NT = TT.constructor;
      return Vx(TT, wT <= NT.toExpNeg || wT >= NT.toExpPos)
    };
    var wx = function() {
      function TT(TT, wT) {
        var NT, dT = 0,
          yT = TT.length;
        for (TT = TT.slice(); yT--;) NT = TT[yT] * wT + dT, TT[yT] = NT % Cr | 0, dT = NT / Cr | 0;
        return dT && TT.unshift(dT), TT
      }

      function wT(TT, wT, NT, dT) {
        var yT, rT;
        if (NT != dT) rT = NT > dT ? 1 : -1;
        else
          for (yT = rT = 0; yT < NT; yT++)
            if (TT[yT] != wT[yT]) {
              rT = TT[yT] > wT[yT] ? 1 : -1;
              break
            } return rT
      }

      function NT(TT, wT, NT) {
        for (var dT = 0; NT--;) TT[NT] -= dT, dT = TT[NT] < wT[NT] ? 1 : 0, TT[NT] = dT * Cr + TT[NT] - wT[NT];
        for (; !TT[0] && TT.length > 1;) TT.shift()
      }
      return function(dT, yT, rT, xT) {
        var YT, GT, oT, VT, hT, mT, WT, BT, FT, RT, ST, AT, DT, MT, uT, fT, kT, XT, UT = dT.constructor,
          lT = dT.s == yT.s ? 1 : -1,
          bT = dT.d,
          gT = yT.d;
        if (!dT.s) return new UT(dT);
        if (!yT.s) throw Error(ar + "Division by zero");
        for (GT = dT.e - yT.e, kT = gT.length, uT = bT.length, BT = (WT = new UT(lT)).d = [], oT = 0; gT[oT] == (bT[oT] || 0);) ++oT;
        if (gT[oT] > (bT[oT] || 0) && --GT, (AT = null == rT ? rT = UT.precision : xT ? rT + (dx(dT) - dx(yT)) + 1 : rT) < 0) return new UT(0);
        if (AT = AT / 7 + 2 | 0, oT = 0, 1 == kT)
          for (VT = 0, gT = gT[0], AT++;
            (oT < uT || VT) && AT--; oT++) DT = VT * Cr + (bT[oT] || 0), BT[oT] = DT / gT | 0, VT = DT % gT | 0;
        else {
          for ((VT = Cr / (gT[0] + 1) | 0) > 1 && (gT = TT(gT, VT), bT = TT(bT, VT), kT = gT.length, uT = bT.length), MT = kT, RT = (FT = bT.slice(0, kT)).length; RT < kT;) FT[RT++] = 0;
          (XT = gT.slice()).unshift(0), fT = gT[0], gT[1] >= Cr / 2 && ++fT;
          do {
            VT = 0, (YT = wT(gT, FT, kT, RT)) < 0 ? (ST = FT[0], kT != RT && (ST = ST * Cr + (FT[1] || 0)), (VT = ST / fT | 0) > 1 ? (VT >= Cr && (VT = Cr - 1), 1 == (YT = wT(hT = TT(gT, VT), FT, mT = hT.length, RT = FT.length)) && (VT--, NT(hT, kT < mT ? XT : gT, mT))) : (0 == VT && (YT = VT = 1), hT = gT.slice()), (mT = hT.length) < RT && hT.unshift(0), NT(FT, hT, RT), -1 == YT && (YT = wT(gT, FT, kT, RT = FT.length)) < 1 && (VT++, NT(FT, kT < RT ? XT : gT, RT)), RT = FT.length) : 0 === YT && (VT++, FT = [0]), BT[oT++] = VT, YT && FT[0] ? FT[RT++] = bT[MT] || 0 : (FT = [bT[MT]], RT = 1)
          } while ((MT++ < uT || void 0 !== FT[0]) && AT--)
        }
        return BT[0] || BT.shift(), WT.e = GT, Gx(WT, xT ? rT + dx(WT) + 1 : rT)
      }
    }();

    function Nx(TT, wT) {
      var NT, dT, yT, rT, xT, YT = 0,
        GT = 0,
        oT = TT.constructor,
        VT = oT.precision;
      if (dx(TT) > 16) throw Error(nr + dx(TT));
      if (!TT.s) return new oT(qr);
      for (null == wT ? (sr = !1, xT = VT) : xT = wT, rT = new oT(.03125); TT.abs().gte(.1);) TT = TT.times(rT), GT += 5;
      for (xT += Math.log(Jr(2, GT)) / Math.LN10 * 2 + 5 | 0, NT = dT = yT = new oT(qr), oT.precision = xT;;) {
        if (dT = Gx(dT.times(TT), xT), NT = NT.times(++YT), Tx((rT = yT.plus(wx(dT, NT, xT))).d).slice(0, xT) === Tx(yT.d).slice(0, xT)) {
          for (; GT--;) yT = Gx(yT.times(yT), xT);
          return oT.precision = VT, null == wT ? (sr = !0, Gx(yT, VT)) : yT
        }
        yT = rT
      }
    }

    function dx(TT) {
      for (var wT = 7 * TT.e, NT = TT.d[0]; NT >= 10; NT /= 10) wT++;
      return wT
    }

    function yx(TT, wT, NT) {
      if (wT > TT.LN10.sd()) throw sr = !0, NT && (TT.precision = NT), Error(ar + "LN10 precision limit exceeded");
      return Gx(new TT(TT.LN10), wT)
    }

    function rx(TT) {
      for (var wT = ""; TT--;) wT += "0";
      return wT
    }

    function xx(TT, wT) {
      var NT, dT, yT, rT, xT, YT, GT, oT, VT, hT = 1,
        mT = TT,
        WT = mT.d,
        BT = mT.constructor,
        FT = BT.precision;
      if (mT.s < 1) throw Error(ar + (mT.s ? "NaN" : "-Infinity"));
      if (mT.eq(qr)) return new BT(0);
      if (null == wT ? (sr = !1, oT = FT) : oT = wT, mT.eq(10)) return null == wT && (sr = !0), yx(BT, oT);
      if (oT += 10, BT.precision = oT, dT = (NT = Tx(WT)).charAt(0), rT = dx(mT), !(Math.abs(rT) < 15e14)) return GT = yx(BT, oT + 2, FT).times(rT + ""), mT = xx(new BT(dT + "." + NT.slice(1)), oT - 10).plus(GT), BT.precision = FT, null == wT ? (sr = !0, Gx(mT, FT)) : mT;
      for (; dT < 7 && 1 != dT || 1 == dT && NT.charAt(1) > 3;) dT = (NT = Tx((mT = mT.times(TT)).d)).charAt(0), hT++;
      for (rT = dx(mT), dT > 1 ? (mT = new BT("0." + NT), rT++) : mT = new BT(dT + "." + NT.slice(1)), YT = xT = mT = wx(mT.minus(qr), mT.plus(qr), oT), VT = Gx(mT.times(mT), oT), yT = 3;;) {
        if (xT = Gx(xT.times(VT), oT), Tx((GT = YT.plus(wx(xT, new BT(yT), oT))).d).slice(0, oT) === Tx(YT.d).slice(0, oT)) return YT = YT.times(2), 0 !== rT && (YT = YT.plus(yx(BT, oT + 2, FT).times(rT + ""))), YT = wx(YT, new BT(hT), oT), BT.precision = FT, null == wT ? (sr = !0, Gx(YT, FT)) : YT;
        YT = GT, yT += 2
      }
    }

    function Yx(TT, wT) {
      var NT, dT, yT;
      for ((NT = wT.indexOf(".")) > -1 && (wT = wT.replace(".", "")), (dT = wT.search(/e/i)) > 0 ? (NT < 0 && (NT = dT), NT += +wT.slice(dT + 1), wT = wT.substring(0, dT)) : NT < 0 && (NT = wT.length), dT = 0; 48 === wT.charCodeAt(dT);) ++dT;
      for (yT = wT.length; 48 === wT.charCodeAt(yT - 1);) --yT;
      if (wT = wT.slice(dT, yT)) {
        if (yT -= dT, NT = NT - dT - 1, TT.e = vr(NT / 7), TT.d = [], dT = (NT + 1) % 7, NT < 0 && (dT += 7), dT < yT) {
          for (dT && TT.d.push(+wT.slice(0, dT)), yT -= 7; dT < yT;) TT.d.push(+wT.slice(dT, dT += 7));
          dT = 7 - (wT = wT.slice(dT)).length
        } else dT -= yT;
        for (; dT--;) wT += "0";
        if (TT.d.push(+wT), sr && (TT.e > Ir || TT.e < -Ir)) throw Error(nr + NT)
      } else TT.s = 0, TT.e = 0, TT.d = [0];
      return TT
    }

    function Gx(TT, wT, NT) {
      var dT, yT, rT, xT, YT, GT, oT, VT, hT = TT.d;
      for (xT = 1, rT = hT[0]; rT >= 10; rT /= 10) xT++;
      if ((dT = wT - xT) < 0) dT += 7, yT = wT, oT = hT[VT = 0];
      else {
        if ((VT = Math.ceil((dT + 1) / 7)) >= (rT = hT.length)) return TT;
        for (oT = rT = hT[VT], xT = 1; rT >= 10; rT /= 10) xT++;
        yT = (dT %= 7) - 7 + xT
      }
      if (void 0 !== NT && (YT = oT / (rT = Jr(10, xT - yT - 1)) % 10 | 0, GT = wT < 0 || void 0 !== hT[VT + 1] || oT % rT, GT = NT < 4 ? (YT || GT) && (0 == NT || NT == (TT.s < 0 ? 3 : 2)) : YT > 5 || 5 == YT && (4 == NT || GT || 6 == NT && (dT > 0 ? yT > 0 ? oT / Jr(10, xT - yT) : 0 : hT[VT - 1]) % 10 & 1 || NT == (TT.s < 0 ? 8 : 7))), wT < 1 || !hT[0]) return GT ? (rT = dx(TT), hT.length = 1, wT = wT - rT - 1, hT[0] = Jr(10, (7 - wT % 7) % 7), TT.e = vr(-wT / 7) || 0) : (hT.length = 1, hT[0] = TT.e = TT.s = 0), TT;
      if (0 == dT ? (hT.length = VT, rT = 1, VT--) : (hT.length = VT + 1, rT = Jr(10, 7 - dT), hT[VT] = yT > 0 ? (oT / Jr(10, xT - yT) % Jr(10, yT) | 0) * rT : 0), GT)
        for (;;) {
          if (0 == VT) {
            (hT[0] += rT) == Cr && (hT[0] = 1, ++TT.e);
            break
          }
          if (hT[VT] += rT, hT[VT] != Cr) break;
          hT[VT--] = 0, rT = 1
        }
      for (dT = hT.length; 0 === hT[--dT];) hT.pop();
      if (sr && (TT.e > Ir || TT.e < -Ir)) throw Error(nr + dx(TT));
      return TT
    }

    function ox(TT, wT) {
      var NT, dT, yT, rT, xT, YT, GT, oT, VT, hT, mT = TT.constructor,
        WT = mT.precision;
      if (!TT.s || !wT.s) return wT.s ? wT.s = -wT.s : wT = new mT(TT), sr ? Gx(wT, WT) : wT;
      if (GT = TT.d, hT = wT.d, dT = wT.e, oT = TT.e, GT = GT.slice(), xT = oT - dT) {
        for ((VT = xT < 0) ? (NT = GT, xT = -xT, YT = hT.length) : (NT = hT, dT = oT, YT = GT.length), xT > (yT = Math.max(Math.ceil(WT / 7), YT) + 2) && (xT = yT, NT.length = 1), NT.reverse(), yT = xT; yT--;) NT.push(0);
        NT.reverse()
      } else {
        for ((VT = (yT = GT.length) < (YT = hT.length)) && (YT = yT), yT = 0; yT < YT; yT++)
          if (GT[yT] != hT[yT]) {
            VT = GT[yT] < hT[yT];
            break
          } xT = 0
      }
      for (VT && (NT = GT, GT = hT, hT = NT, wT.s = -wT.s), YT = GT.length, yT = hT.length - YT; yT > 0; --yT) GT[YT++] = 0;
      for (yT = hT.length; yT > xT;) {
        if (GT[--yT] < hT[yT]) {
          for (rT = yT; rT && 0 === GT[--rT];) GT[rT] = Cr - 1;
          --GT[rT], GT[yT] += Cr
        }
        GT[yT] -= hT[yT]
      }
      for (; 0 === GT[--YT];) GT.pop();
      for (; 0 === GT[0]; GT.shift()) --dT;
      return GT[0] ? (wT.d = GT, wT.e = dT, sr ? Gx(wT, WT) : wT) : new mT(0)
    }

    function Vx(TT, wT, NT) {
      var dT, yT = dx(TT),
        rT = Tx(TT.d),
        xT = rT.length;
      return wT ? (NT && (dT = NT - xT) > 0 ? rT = rT.charAt(0) + "." + rT.slice(1) + rx(dT) : xT > 1 && (rT = rT.charAt(0) + "." + rT.slice(1)), rT = rT + (yT < 0 ? "e" : "e+") + yT) : yT < 0 ? (rT = "0." + rx(-yT - 1) + rT, NT && (dT = NT - xT) > 0 && (rT += rx(dT))) : yT >= xT ? (rT += rx(yT + 1 - xT), NT && (dT = NT - yT - 1) > 0 && (rT = rT + "." + rx(dT))) : ((dT = yT + 1) < xT && (rT = rT.slice(0, dT) + "." + rT.slice(dT)), NT && (dT = NT - xT) > 0 && (yT + 1 === xT && (rT += "."), rT += rx(dT))), TT.s < 0 ? "-" + rT : rT
    }

    function hx(TT, wT) {
      if (TT.length > wT) return TT.length = wT, !0
    }

    function mx(TT) {
      if (!TT || "object" !== typeof TT) throw Error(ar + "Object expected");
      var wT, NT, dT, yT = ["precision", 1, zr, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (wT = 0; wT < yT.length; wT += 3)
        if (void 0 !== (dT = TT[NT = yT[wT]])) {
          if (!(vr(dT) === dT && dT >= yT[wT + 1] && dT <= yT[wT + 2])) throw Error(pr + NT + ": " + dT);
          this[NT] = dT
        } if (void 0 !== (dT = TT[NT = "LN10"])) {
        if (dT != Math.LN10) throw Error(pr + NT + ": " + dT);
        this[NT] = new this(dT)
      }
      return this
    }
    var Wx = function TT(wT) {
      var NT, dT, yT;

      function rT(TT) {
        var wT = this;
        if (!(wT instanceof rT)) return new rT(TT);
        if (wT.constructor = rT, TT instanceof rT) return wT.s = TT.s, wT.e = TT.e, void(wT.d = (TT = TT.d) ? TT.slice() : TT);
        if ("number" === typeof TT) {
          if (0 * TT !== 0) throw Error(pr + TT);
          if (TT > 0) wT.s = 1;
          else {
            if (!(TT < 0)) return wT.s = 0, wT.e = 0, void(wT.d = [0]);
            TT = -TT, wT.s = -1
          }
          return TT === ~~TT && TT < 1e7 ? (wT.e = 0, void(wT.d = [TT])) : Yx(wT, TT.toString())
        }
        if ("string" !== typeof TT) throw Error(pr + TT);
        if (45 === TT.charCodeAt(0) ? (TT = TT.slice(1), wT.s = -1) : wT.s = 1, !Or.test(TT)) throw Error(pr + TT);
        Yx(wT, TT)
      }
      if (rT.prototype = tr, rT.ROUND_UP = 0, rT.ROUND_DOWN = 1, rT.ROUND_CEIL = 2, rT.ROUND_FLOOR = 3, rT.ROUND_HALF_UP = 4, rT.ROUND_HALF_DOWN = 5, rT.ROUND_HALF_EVEN = 6, rT.ROUND_HALF_CEIL = 7, rT.ROUND_HALF_FLOOR = 8, rT.clone = TT, rT.config = rT.set = mx, void 0 === wT && (wT = {}), wT)
        for (yT = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], NT = 0; NT < yT.length;) wT.hasOwnProperty(dT = yT[NT++]) || (wT[dT] = this[dT]);
      return rT.config(wT), rT
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    qr = new Wx(1);
    var Bx, Fx = Wx;
    ! function(TT) {
      TT.AED = "aed", TT.AFN = "afn", TT.ALL = "all", TT.AMD = "amd", TT.ANG = "ang", TT.AOA = "aoa", TT.ARS = "ars", TT.AUD = "aud", TT.AWG = "awg", TT.AZN = "azn", TT.BAM = "bam", TT.BBD = "bbd", TT.BDT = "bdt", TT.BGN = "bgn", TT.BHD = "bhd", TT.BIF = "bif", TT.BMD = "bmd", TT.BND = "bnd", TT.BOB = "bob", TT.BOV = "bov", TT.BRL = "brl", TT.BSD = "bsd", TT.BTN = "btn", TT.BWP = "bwp", TT.BYN = "byn", TT.BYR = "byr", TT.BZD = "bzd", TT.CAD = "cad", TT.CDF = "cdf", TT.CHE = "che", TT.CHF = "chf", TT.CHW = "chw", TT.CLF = "clf", TT.CLP = "clp", TT.CNY = "cny", TT.COP = "cop", TT.COU = "cou", TT.CRC = "crc", TT.CUC = "cuc", TT.CUP = "cup", TT.CVE = "cve", TT.CZK = "czk", TT.DJF = "djf", TT.DKK = "dkk", TT.DOP = "dop", TT.DZD = "dzd", TT.EGP = "egp", TT.ERN = "ern", TT.ETB = "etb", TT.EUR = "eur", TT.FJD = "fjd", TT.FKP = "fkp", TT.GBP = "gbp", TT.GEL = "gel", TT.GHS = "ghs", TT.GIP = "gip", TT.GMD = "gmd", TT.GNF = "gnf", TT.GTQ = "gtq", TT.GYD = "gyd", TT.HKD = "hkd", TT.HNL = "hnl", TT.HRK = "hrk", TT.HTG = "htg", TT.HUF = "huf", TT.IDR = "idr", TT.ILS = "ils", TT.INR = "inr", TT.IQD = "iqd", TT.IRR = "irr", TT.ISK = "isk", TT.JMD = "jmd", TT.JOD = "jod", TT.JPY = "jpy", TT.KES = "kes", TT.KGS = "kgs", TT.KHR = "khr", TT.KMF = "kmf", TT.KPW = "kpw", TT.KRW = "krw", TT.KWD = "kwd", TT.KYD = "kyd", TT.KZT = "kzt", TT.LAK = "lak", TT.LBP = "lbp", TT.LKR = "lkr", TT.LRD = "lrd", TT.LSL = "lsl", TT.LTL = "ltl", TT.LVL = "lvl", TT.LYD = "lyd", TT.MAD = "mad", TT.MDL = "mdl", TT.MGA = "mga", TT.MKD = "mkd", TT.MMK = "mmk", TT.MNT = "mnt", TT.MOP = "mop", TT.MRO = "mro", TT.MUR = "mur", TT.MVR = "mvr", TT.MWK = "mwk", TT.MXN = "mxn", TT.MXV = "mxv", TT.MYR = "myr", TT.MZN = "mzn", TT.NAD = "nad", TT.NGN = "ngn", TT.NIO = "nio", TT.NOK = "nok", TT.NPR = "npr", TT.NZD = "nzd", TT.OMR = "omr", TT.PAB = "pab", TT.PEN = "pen", TT.PGK = "pgk", TT.PHP = "php", TT.PKR = "pkr", TT.PLN = "pln", TT.PYG = "pyg", TT.QAR = "qar", TT.RON = "ron", TT.RSD = "rsd", TT.RUB = "rub", TT.RWF = "rwf", TT.SAR = "sar", TT.SBD = "sbd", TT.SCR = "scr", TT.SDG = "sdg", TT.SEK = "sek", TT.SGD = "sgd", TT.SHP = "shp", TT.SLL = "sll", TT.SOS = "sos", TT.SRD = "srd", TT.SSP = "ssp", TT.STD = "std", TT.SVC = "svc", TT.SYP = "syp", TT.SZL = "szl", TT.THB = "thb", TT.TJS = "tjs", TT.TMT = "tmt", TT.TND = "tnd", TT.TOP = "top", TT.TRY = "try", TT.TTD = "ttd", TT.TWD = "twd", TT.TZS = "tzs", TT.UAH = "uah", TT.UGX = "ugx", TT.USD = "usd", TT.USN = "usn", TT.USS = "uss", TT.UYI = "uyi", TT.UYU = "uyu", TT.UZS = "uzs", TT.VEF = "vef", TT.VND = "vnd", TT.VUV = "vuv", TT.WST = "wst", TT.XAF = "xaf", TT.XAG = "xag", TT.XAU = "xau", TT.XBA = "xba", TT.XBB = "xbb", TT.XBC = "xbc", TT.XBD = "xbd", TT.XCD = "xcd", TT.XDR = "xdr", TT.XFU = "xfu", TT.XOF = "xof", TT.XPD = "xpd", TT.XPF = "xpf", TT.XPT = "xpt", TT.XSU = "xsu", TT.XTS = "xts", TT.XUA = "xua", TT.YER = "yer", TT.ZAR = "zar", TT.ZMW = "zmw", TT.ZWL = "zwl"
    }(Bx || (Bx = {}));
    const Rx = {
      [Bx.AED]: 2,
      [Bx.AFN]: 2,
      [Bx.ALL]: 2,
      [Bx.AMD]: 2,
      [Bx.ANG]: 2,
      [Bx.AOA]: 2,
      [Bx.ARS]: 2,
      [Bx.AUD]: 2,
      [Bx.AWG]: 2,
      [Bx.AZN]: 2,
      [Bx.BAM]: 2,
      [Bx.BBD]: 2,
      [Bx.BDT]: 2,
      [Bx.BGN]: 2,
      [Bx.BHD]: 3,
      [Bx.BIF]: 0,
      [Bx.BMD]: 2,
      [Bx.BND]: 2,
      [Bx.BOB]: 2,
      [Bx.BOV]: 2,
      [Bx.BRL]: 2,
      [Bx.BSD]: 2,
      [Bx.BTN]: 2,
      [Bx.BWP]: 2,
      [Bx.BYR]: 0,
      [Bx.BYN]: 2,
      [Bx.BZD]: 2,
      [Bx.CAD]: 2,
      [Bx.CDF]: 2,
      [Bx.CHE]: 2,
      [Bx.CHF]: 2,
      [Bx.CHW]: 2,
      [Bx.CLF]: 0,
      [Bx.CLP]: 0,
      [Bx.CNY]: 2,
      [Bx.COP]: 2,
      [Bx.COU]: 2,
      [Bx.CRC]: 2,
      [Bx.CUC]: 2,
      [Bx.CUP]: 2,
      [Bx.CVE]: 2,
      [Bx.CZK]: 2,
      [Bx.DJF]: 0,
      [Bx.DKK]: 2,
      [Bx.DOP]: 2,
      [Bx.DZD]: 2,
      [Bx.EGP]: 2,
      [Bx.ERN]: 2,
      [Bx.ETB]: 2,
      [Bx.EUR]: 2,
      [Bx.FJD]: 2,
      [Bx.FKP]: 2,
      [Bx.GBP]: 2,
      [Bx.GEL]: 2,
      [Bx.GHS]: 2,
      [Bx.GIP]: 2,
      [Bx.GMD]: 2,
      [Bx.GNF]: 0,
      [Bx.GTQ]: 2,
      [Bx.GYD]: 2,
      [Bx.HKD]: 2,
      [Bx.HNL]: 2,
      [Bx.HRK]: 2,
      [Bx.HTG]: 2,
      [Bx.HUF]: 2,
      [Bx.IDR]: 2,
      [Bx.ILS]: 2,
      [Bx.INR]: 2,
      [Bx.IQD]: 3,
      [Bx.IRR]: 2,
      [Bx.ISK]: 0,
      [Bx.JMD]: 2,
      [Bx.JOD]: 3,
      [Bx.JPY]: 0,
      [Bx.KES]: 2,
      [Bx.KGS]: 2,
      [Bx.KHR]: 2,
      [Bx.KMF]: 0,
      [Bx.KPW]: 2,
      [Bx.KRW]: 0,
      [Bx.KWD]: 3,
      [Bx.KYD]: 2,
      [Bx.KZT]: 2,
      [Bx.LAK]: 2,
      [Bx.LBP]: 2,
      [Bx.LKR]: 2,
      [Bx.LRD]: 2,
      [Bx.LSL]: 2,
      [Bx.LTL]: 2,
      [Bx.LVL]: 2,
      [Bx.LYD]: 3,
      [Bx.MAD]: 2,
      [Bx.MDL]: 2,
      [Bx.MGA]: 2,
      [Bx.MKD]: 2,
      [Bx.MMK]: 2,
      [Bx.MNT]: 2,
      [Bx.MOP]: 2,
      [Bx.MRO]: 2,
      [Bx.MUR]: 2,
      [Bx.MVR]: 2,
      [Bx.MWK]: 2,
      [Bx.MXN]: 2,
      [Bx.MXV]: 2,
      [Bx.MYR]: 2,
      [Bx.MZN]: 2,
      [Bx.NAD]: 2,
      [Bx.NGN]: 2,
      [Bx.NIO]: 2,
      [Bx.NOK]: 2,
      [Bx.NPR]: 2,
      [Bx.NZD]: 2,
      [Bx.OMR]: 3,
      [Bx.PAB]: 2,
      [Bx.PEN]: 2,
      [Bx.PGK]: 2,
      [Bx.PHP]: 2,
      [Bx.PKR]: 2,
      [Bx.PLN]: 2,
      [Bx.PYG]: 0,
      [Bx.QAR]: 2,
      [Bx.RON]: 2,
      [Bx.RSD]: 2,
      [Bx.RUB]: 2,
      [Bx.RWF]: 0,
      [Bx.SAR]: 2,
      [Bx.SBD]: 2,
      [Bx.SCR]: 2,
      [Bx.SDG]: 2,
      [Bx.SEK]: 2,
      [Bx.SGD]: 2,
      [Bx.SHP]: 2,
      [Bx.SLL]: 2,
      [Bx.SOS]: 2,
      [Bx.SRD]: 2,
      [Bx.SSP]: 2,
      [Bx.STD]: 2,
      [Bx.SVC]: 2,
      [Bx.SYP]: 2,
      [Bx.SZL]: 2,
      [Bx.THB]: 2,
      [Bx.TJS]: 2,
      [Bx.TMT]: 2,
      [Bx.TND]: 3,
      [Bx.TOP]: 2,
      [Bx.TRY]: 2,
      [Bx.TTD]: 2,
      [Bx.TWD]: 2,
      [Bx.TZS]: 2,
      [Bx.UAH]: 2,
      [Bx.UGX]: 0,
      [Bx.USD]: 2,
      [Bx.USN]: 2,
      [Bx.USS]: 2,
      [Bx.UYI]: 0,
      [Bx.UYU]: 2,
      [Bx.UZS]: 2,
      [Bx.VEF]: 2,
      [Bx.VND]: 0,
      [Bx.VUV]: 0,
      [Bx.WST]: 2,
      [Bx.XAF]: 0,
      [Bx.XAG]: 0,
      [Bx.XAU]: 0,
      [Bx.XBA]: 0,
      [Bx.XBB]: 0,
      [Bx.XBC]: 0,
      [Bx.XBD]: 0,
      [Bx.XCD]: 2,
      [Bx.XDR]: 0,
      [Bx.XFU]: 0,
      [Bx.XOF]: 0,
      [Bx.XPD]: 0,
      [Bx.XPF]: 0,
      [Bx.XPT]: 0,
      [Bx.XSU]: 0,
      [Bx.XTS]: 0,
      [Bx.XUA]: 0,
      [Bx.YER]: 2,
      [Bx.ZAR]: 2,
      [Bx.ZMW]: 2,
      [Bx.ZWL]: 2
    };
    var Sx, Ax = {
        formatPrice: function(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "en-US";
          const {
            amount: NT,
            currency: dT
          } = TT;
          return Intl.NumberFormat(wT, {
            style: "currency",
            currency: dT
          }).format(function(TT, wT) {
            const NT = Rx[wT];
            if (null == NT) return console.warn(`Unexpected currency ${wT}`), TT;
            return new Fx(TT).dividedBy(10 ** NT).toNumber()
          }(NT, dT))
        }
      },
      Dx = {
        exports: {}
      };
    Sx || (Sx = 1, function(TT, wT) {
      var NT = "__lodash_hash_undefined__",
        dT = 9007199254740991,
        rT = "[object Arguments]",
        xT = "[object Array]",
        YT = "[object Boolean]",
        GT = "[object Date]",
        oT = "[object Error]",
        VT = "[object Function]",
        hT = "[object Map]",
        mT = "[object Number]",
        WT = "[object Object]",
        BT = "[object Promise]",
        FT = "[object RegExp]",
        RT = "[object Set]",
        ST = "[object String]",
        AT = "[object Symbol]",
        DT = "[object WeakMap]",
        MT = "[object ArrayBuffer]",
        uT = "[object DataView]",
        fT = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        kT = /^\w*$/,
        XT = /^\./,
        UT = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        lT = /\\(\\)?/g,
        bT = /^\[object .+?Constructor\]$/,
        gT = /^(?:0|[1-9]\d*)$/,
        eT = {};
      eT["[object Float32Array]"] = eT["[object Float64Array]"] = eT["[object Int8Array]"] = eT["[object Int16Array]"] = eT["[object Int32Array]"] = eT["[object Uint8Array]"] = eT["[object Uint8ClampedArray]"] = eT["[object Uint16Array]"] = eT["[object Uint32Array]"] = !0, eT[rT] = eT[xT] = eT[MT] = eT[YT] = eT[uT] = eT[GT] = eT[oT] = eT[VT] = eT[hT] = eT[mT] = eT[WT] = eT[FT] = eT[RT] = eT[ST] = eT[DT] = !1;
      var LT = "object" == typeof yT && yT && yT.Object === Object && yT,
        ET = "object" == typeof self && self && self.Object === Object && self,
        iT = LT || ET || Function("return this")(),
        cT = wT && !wT.nodeType && wT,
        KT = cT && TT && !TT.nodeType && TT,
        jT = KT && KT.exports === cT && LT.process,
        PT = function() {
          try {
            return jT && jT.binding("util")
          } catch (TT) {}
        }(),
        qT = PT && PT.isTypedArray;

      function zT(TT, wT) {
        for (var NT = -1, dT = TT ? TT.length : 0; ++NT < dT && !1 !== wT(TT[NT], NT, TT););
        return TT
      }

      function sT(TT, wT) {
        for (var NT = -1, dT = TT ? TT.length : 0; ++NT < dT;)
          if (wT(TT[NT], NT, TT)) return !0;
        return !1
      }

      function aT(TT) {
        var wT = !1;
        if (null != TT && "function" != typeof TT.toString) try {
          wT = !!(TT + "")
        } catch (NT) {}
        return wT
      }

      function pT(TT) {
        var wT = -1,
          NT = Array(TT.size);
        return TT.forEach((function(TT, dT) {
          NT[++wT] = [dT, TT]
        })), NT
      }

      function nT(TT, wT) {
        return function(NT) {
          return TT(wT(NT))
        }
      }

      function vT(TT) {
        var wT = -1,
          NT = Array(TT.size);
        return TT.forEach((function(TT) {
          NT[++wT] = TT
        })), NT
      }
      var JT = Array.prototype,
        OT = Function.prototype,
        CT = Object.prototype,
        ZT = iT["__core-js_shared__"],
        IT = function() {
          var TT = /[^.]+$/.exec(ZT && ZT.keys && ZT.keys.IE_PROTO || "");
          return TT ? "Symbol(src)_1." + TT : ""
        }(),
        tT = OT.toString,
        QT = CT.hasOwnProperty,
        HT = CT.toString,
        Tw = RegExp("^" + tT.call(QT).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        ww = iT.Symbol,
        Nw = iT.Uint8Array,
        dw = nT(Object.getPrototypeOf, Object),
        yw = Object.create,
        rw = CT.propertyIsEnumerable,
        xw = JT.splice,
        Yw = nT(Object.keys, Object),
        Gw = pw(iT, "DataView"),
        ow = pw(iT, "Map"),
        Vw = pw(iT, "Promise"),
        hw = pw(iT, "Set"),
        mw = pw(iT, "WeakMap"),
        Ww = pw(Object, "create"),
        Bw = tw(Gw),
        Fw = tw(ow),
        Rw = tw(Vw),
        Sw = tw(hw),
        Aw = tw(mw),
        Dw = ww ? ww.prototype : void 0,
        Mw = Dw ? Dw.valueOf : void 0,
        uw = Dw ? Dw.toString : void 0;

      function fw(TT) {
        var wT = -1,
          NT = TT ? TT.length : 0;
        for (this.clear(); ++wT < NT;) {
          var dT = TT[wT];
          this.set(dT[0], dT[1])
        }
      }

      function kw(TT) {
        var wT = -1,
          NT = TT ? TT.length : 0;
        for (this.clear(); ++wT < NT;) {
          var dT = TT[wT];
          this.set(dT[0], dT[1])
        }
      }

      function Xw(TT) {
        var wT = -1,
          NT = TT ? TT.length : 0;
        for (this.clear(); ++wT < NT;) {
          var dT = TT[wT];
          this.set(dT[0], dT[1])
        }
      }

      function Uw(TT) {
        var wT = -1,
          NT = TT ? TT.length : 0;
        for (this.__data__ = new Xw; ++wT < NT;) this.add(TT[wT])
      }

      function lw(TT) {
        this.__data__ = new kw(TT)
      }

      function bw(TT, wT) {
        var NT = wN(TT) || TN(TT) ? function(TT, wT) {
            for (var NT = -1, dT = Array(TT); ++NT < TT;) dT[NT] = wT(NT);
            return dT
          }(TT.length, String) : [],
          dT = NT.length,
          yT = !!dT;
        for (var rT in TT) !QT.call(TT, rT) || yT && ("length" == rT || vw(rT, dT)) || NT.push(rT);
        return NT
      }

      function gw(TT, wT) {
        for (var NT = TT.length; NT--;)
          if (Hw(TT[NT][0], wT)) return NT;
        return -1
      }
      fw.prototype.clear = function() {
        this.__data__ = Ww ? Ww(null) : {}
      }, fw.prototype.delete = function(TT) {
        return this.has(TT) && delete this.__data__[TT]
      }, fw.prototype.get = function(TT) {
        var wT = this.__data__;
        if (Ww) {
          var dT = wT[TT];
          return dT === NT ? void 0 : dT
        }
        return QT.call(wT, TT) ? wT[TT] : void 0
      }, fw.prototype.has = function(TT) {
        var wT = this.__data__;
        return Ww ? void 0 !== wT[TT] : QT.call(wT, TT)
      }, fw.prototype.set = function(TT, wT) {
        return this.__data__[TT] = Ww && void 0 === wT ? NT : wT, this
      }, kw.prototype.clear = function() {
        this.__data__ = []
      }, kw.prototype.delete = function(TT) {
        var wT = this.__data__,
          NT = gw(wT, TT);
        return !(NT < 0) && (NT == wT.length - 1 ? wT.pop() : xw.call(wT, NT, 1), !0)
      }, kw.prototype.get = function(TT) {
        var wT = this.__data__,
          NT = gw(wT, TT);
        return NT < 0 ? void 0 : wT[NT][1]
      }, kw.prototype.has = function(TT) {
        return gw(this.__data__, TT) > -1
      }, kw.prototype.set = function(TT, wT) {
        var NT = this.__data__,
          dT = gw(NT, TT);
        return dT < 0 ? NT.push([TT, wT]) : NT[dT][1] = wT, this
      }, Xw.prototype.clear = function() {
        this.__data__ = {
          hash: new fw,
          map: new(ow || kw),
          string: new fw
        }
      }, Xw.prototype.delete = function(TT) {
        return aw(this, TT).delete(TT)
      }, Xw.prototype.get = function(TT) {
        return aw(this, TT).get(TT)
      }, Xw.prototype.has = function(TT) {
        return aw(this, TT).has(TT)
      }, Xw.prototype.set = function(TT, wT) {
        return aw(this, TT).set(TT, wT), this
      }, Uw.prototype.add = Uw.prototype.push = function(TT) {
        return this.__data__.set(TT, NT), this
      }, Uw.prototype.has = function(TT) {
        return this.__data__.has(TT)
      }, lw.prototype.clear = function() {
        this.__data__ = new kw
      }, lw.prototype.delete = function(TT) {
        return this.__data__.delete(TT)
      }, lw.prototype.get = function(TT) {
        return this.__data__.get(TT)
      }, lw.prototype.has = function(TT) {
        return this.__data__.has(TT)
      }, lw.prototype.set = function(TT, wT) {
        var NT = this.__data__;
        if (NT instanceof kw) {
          var dT = NT.__data__;
          if (!ow || dT.length < 199) return dT.push([TT, wT]), this;
          NT = this.__data__ = new Xw(dT)
        }
        return NT.set(TT, wT), this
      };
      var ew = function(TT, wT, NT) {
        for (var dT = -1, yT = Object(TT), rT = NT(TT), xT = rT.length; xT--;) {
          var YT = rT[++dT];
          if (!1 === wT(yT[YT], YT, yT)) break
        }
        return TT
      };

      function Lw(TT, wT) {
        return TT && ew(TT, wT, VN)
      }

      function Ew(TT, wT) {
        for (var NT = 0, dT = (wT = Jw(wT, TT) ? [wT] : zw(wT)).length; null != TT && NT < dT;) TT = TT[Iw(wT[NT++])];
        return NT && NT == dT ? TT : void 0
      }

      function iw(TT, wT) {
        return null != TT && wT in Object(TT)
      }

      function Kw(TT, wT, NT, dT, yT) {
        return TT === wT || (null == TT || null == wT || !rN(TT) && !xN(wT) ? TT !== TT && wT !== wT : function(TT, wT, NT, dT, yT, VT) {
          var BT = wN(TT),
            DT = wN(wT),
            fT = xT,
            kT = xT;
          BT || (fT = (fT = nw(TT)) == rT ? WT : fT), DT || (kT = (kT = nw(wT)) == rT ? WT : kT);
          var XT = fT == WT && !aT(TT),
            UT = kT == WT && !aT(wT),
            lT = fT == kT;
          if (lT && !XT) return VT || (VT = new lw), BT || oN(TT) ? sw(TT, wT, NT, dT, yT, VT) : function(TT, wT, NT, dT, yT, rT, xT) {
            switch (NT) {
              case uT:
                if (TT.byteLength != wT.byteLength || TT.byteOffset != wT.byteOffset) return !1;
                TT = TT.buffer, wT = wT.buffer;
              case MT:
                return !(TT.byteLength != wT.byteLength || !dT(new Nw(TT), new Nw(wT)));
              case YT:
              case GT:
              case mT:
                return Hw(+TT, +wT);
              case oT:
                return TT.name == wT.name && TT.message == wT.message;
              case FT:
              case ST:
                return TT == wT + "";
              case hT:
                var VT = pT;
              case RT:
                var WT = 2 & rT;
                if (VT || (VT = vT), TT.size != wT.size && !WT) return !1;
                var BT = xT.get(TT);
                if (BT) return BT == wT;
                rT |= 1, xT.set(TT, wT);
                var DT = sw(VT(TT), VT(wT), dT, yT, rT, xT);
                return xT.delete(TT), DT;
              case AT:
                if (Mw) return Mw.call(TT) == Mw.call(wT)
            }
            return !1
          }(TT, wT, fT, NT, dT, yT, VT);
          if (!(2 & yT)) {
            var bT = XT && QT.call(TT, "__wrapped__"),
              gT = UT && QT.call(wT, "__wrapped__");
            if (bT || gT) {
              var eT = bT ? TT.value() : TT,
                LT = gT ? wT.value() : wT;
              return VT || (VT = new lw), NT(eT, LT, dT, yT, VT)
            }
          }
          return !!lT && (VT || (VT = new lw), function(TT, wT, NT, dT, yT, rT) {
            var xT = 2 & yT,
              YT = VN(TT),
              GT = YT.length,
              oT = VN(wT),
              VT = oT.length;
            if (GT != VT && !xT) return !1;
            for (var hT = GT; hT--;) {
              var mT = YT[hT];
              if (!(xT ? mT in wT : QT.call(wT, mT))) return !1
            }
            var WT = rT.get(TT);
            if (WT && rT.get(wT)) return WT == wT;
            var BT = !0;
            rT.set(TT, wT), rT.set(wT, TT);
            for (var FT = xT; ++hT < GT;) {
              var RT = TT[mT = YT[hT]],
                ST = wT[mT];
              if (dT) var AT = xT ? dT(ST, RT, mT, wT, TT, rT) : dT(RT, ST, mT, TT, wT, rT);
              if (!(void 0 === AT ? RT === ST || NT(RT, ST, dT, yT, rT) : AT)) {
                BT = !1;
                break
              }
              FT || (FT = "constructor" == mT)
            }
            if (BT && !FT) {
              var DT = TT.constructor,
                MT = wT.constructor;
              DT == MT || !("constructor" in TT) || !("constructor" in wT) || "function" == typeof DT && DT instanceof DT && "function" == typeof MT && MT instanceof MT || (BT = !1)
            }
            return rT.delete(TT), rT.delete(wT), BT
          }(TT, wT, NT, dT, yT, VT))
        }(TT, wT, Kw, NT, dT, yT))
      }

      function jw(TT) {
        return !(!rN(TT) || (wT = TT, IT && IT in wT)) && (dN(TT) || aT(TT) ? Tw : bT).test(tw(TT));
        var wT
      }

      function Pw(TT) {
        return "function" == typeof TT ? TT : null == TT ? hN : "object" == typeof TT ? wN(TT) ? (wT = TT[0], NT = TT[1], Jw(wT) && Ow(NT) ? Cw(Iw(wT), NT) : function(TT) {
          var dT = function(TT, wT, NT) {
            var dT = null == TT ? void 0 : Ew(TT, wT);
            return void 0 === dT ? NT : dT
          }(TT, wT);
          return void 0 === dT && dT === NT ? function(TT, wT) {
            return null != TT && function(TT, wT, NT) {
              wT = Jw(wT, TT) ? [wT] : zw(wT);
              for (var dT, yT = -1, rT = wT.length; ++yT < rT;) {
                var xT = Iw(wT[yT]);
                if (!(dT = null != TT && NT(TT, xT))) break;
                TT = TT[xT]
              }
              return dT || !!(rT = TT ? TT.length : 0) && yN(rT) && vw(xT, rT) && (wN(TT) || TN(TT))
            }(TT, wT, iw)
          }(TT, wT) : Kw(NT, dT, void 0, 3)
        }) : function(TT) {
          var wT = function(TT) {
            for (var wT = VN(TT), NT = wT.length; NT--;) {
              var dT = wT[NT],
                yT = TT[dT];
              wT[NT] = [dT, yT, Ow(yT)]
            }
            return wT
          }(TT);
          return 1 == wT.length && wT[0][2] ? Cw(wT[0][0], wT[0][1]) : function(NT) {
            return NT === TT || function(TT, wT, NT, dT) {
              var yT = NT.length,
                rT = yT;
              if (null == TT) return !rT;
              for (TT = Object(TT); yT--;) {
                var xT = NT[yT];
                if (xT[2] ? xT[1] !== TT[xT[0]] : !(xT[0] in TT)) return !1
              }
              for (; ++yT < rT;) {
                var YT = (xT = NT[yT])[0],
                  GT = TT[YT],
                  oT = xT[1];
                if (xT[2]) {
                  if (void 0 === GT && !(YT in TT)) return !1
                } else if (!Kw(oT, GT, dT, 3, new lw)) return !1
              }
              return !0
            }(NT, 0, wT)
          }
        }(TT) : function(TT) {
          return Jw(TT) ? (wT = Iw(TT), function(TT) {
            return null == TT ? void 0 : TT[wT]
          }) : function(TT) {
            return function(wT) {
              return Ew(wT, TT)
            }
          }(TT);
          var wT
        }(TT);
        var wT, NT
      }

      function qw(TT) {
        if (! function(TT) {
            var wT = TT && TT.constructor,
              NT = "function" == typeof wT && wT.prototype || CT;
            return TT === NT
          }(TT)) return Yw(TT);
        var wT = [];
        for (var NT in Object(TT)) QT.call(TT, NT) && "constructor" != NT && wT.push(NT);
        return wT
      }

      function zw(TT) {
        return wN(TT) ? TT : Zw(TT)
      }

      function sw(TT, wT, NT, dT, yT, rT) {
        var xT = 2 & yT,
          YT = TT.length,
          GT = wT.length;
        if (YT != GT && !(xT && GT > YT)) return !1;
        var oT = rT.get(TT);
        if (oT && rT.get(wT)) return oT == wT;
        var VT = -1,
          hT = !0,
          mT = 1 & yT ? new Uw : void 0;
        for (rT.set(TT, wT), rT.set(wT, TT); ++VT < YT;) {
          var WT = TT[VT],
            BT = wT[VT];
          if (dT) var FT = xT ? dT(BT, WT, VT, wT, TT, rT) : dT(WT, BT, VT, TT, wT, rT);
          if (void 0 !== FT) {
            if (FT) continue;
            hT = !1;
            break
          }
          if (mT) {
            if (!sT(wT, (function(TT, wT) {
                if (!mT.has(wT) && (WT === TT || NT(WT, TT, dT, yT, rT))) return mT.add(wT)
              }))) {
              hT = !1;
              break
            }
          } else if (WT !== BT && !NT(WT, BT, dT, yT, rT)) {
            hT = !1;
            break
          }
        }
        return rT.delete(TT), rT.delete(wT), hT
      }

      function aw(TT, wT) {
        var NT = TT.__data__;
        return function(TT) {
          var wT = typeof TT;
          return "string" == wT || "number" == wT || "symbol" == wT || "boolean" == wT ? "__proto__" !== TT : null === TT
        }(wT) ? NT["string" == typeof wT ? "string" : "hash"] : NT.map
      }

      function pw(TT, wT) {
        var NT = function(TT, wT) {
          return null == TT ? void 0 : TT[wT]
        }(TT, wT);
        return jw(NT) ? NT : void 0
      }
      var nw = function(TT) {
        return HT.call(TT)
      };

      function vw(TT, wT) {
        return !!(wT = null == wT ? dT : wT) && ("number" == typeof TT || gT.test(TT)) && TT > -1 && TT % 1 == 0 && TT < wT
      }

      function Jw(TT, wT) {
        if (wN(TT)) return !1;
        var NT = typeof TT;
        return !("number" != NT && "symbol" != NT && "boolean" != NT && null != TT && !YN(TT)) || kT.test(TT) || !fT.test(TT) || null != wT && TT in Object(wT)
      }

      function Ow(TT) {
        return TT === TT && !rN(TT)
      }

      function Cw(TT, wT) {
        return function(NT) {
          return null != NT && NT[TT] === wT && (void 0 !== wT || TT in Object(NT))
        }
      }(Gw && nw(new Gw(new ArrayBuffer(1))) != uT || ow && nw(new ow) != hT || Vw && nw(Vw.resolve()) != BT || hw && nw(new hw) != RT || mw && nw(new mw) != DT) && (nw = function(TT) {
        var wT = HT.call(TT),
          NT = wT == WT ? TT.constructor : void 0,
          dT = NT ? tw(NT) : void 0;
        if (dT) switch (dT) {
          case Bw:
            return uT;
          case Fw:
            return hT;
          case Rw:
            return BT;
          case Sw:
            return RT;
          case Aw:
            return DT
        }
        return wT
      });
      var Zw = Qw((function(TT) {
        var wT;
        TT = null == (wT = TT) ? "" : function(TT) {
          if ("string" == typeof TT) return TT;
          if (YN(TT)) return uw ? uw.call(TT) : "";
          var wT = TT + "";
          return "0" == wT && 1 / TT == -1 / 0 ? "-0" : wT
        }(wT);
        var NT = [];
        return XT.test(TT) && NT.push(""), TT.replace(UT, (function(TT, wT, dT, yT) {
          NT.push(dT ? yT.replace(lT, "$1") : wT || TT)
        })), NT
      }));

      function Iw(TT) {
        if ("string" == typeof TT || YN(TT)) return TT;
        var wT = TT + "";
        return "0" == wT && 1 / TT == -1 / 0 ? "-0" : wT
      }

      function tw(TT) {
        if (null != TT) {
          try {
            return tT.call(TT)
          } catch (wT) {}
          try {
            return TT + ""
          } catch (wT) {}
        }
        return ""
      }

      function Qw(TT, wT) {
        if ("function" != typeof TT || wT && "function" != typeof wT) throw new TypeError("Expected a function");
        var NT = function() {
          var dT = arguments,
            yT = wT ? wT.apply(this, dT) : dT[0],
            rT = NT.cache;
          if (rT.has(yT)) return rT.get(yT);
          var xT = TT.apply(this, dT);
          return NT.cache = rT.set(yT, xT), xT
        };
        return NT.cache = new(Qw.Cache || Xw), NT
      }

      function Hw(TT, wT) {
        return TT === wT || TT !== TT && wT !== wT
      }

      function TN(TT) {
        return function(TT) {
          return xN(TT) && NN(TT)
        }(TT) && QT.call(TT, "callee") && (!rw.call(TT, "callee") || HT.call(TT) == rT)
      }
      Qw.Cache = Xw;
      var wN = Array.isArray;

      function NN(TT) {
        return null != TT && yN(TT.length) && !dN(TT)
      }

      function dN(TT) {
        var wT = rN(TT) ? HT.call(TT) : "";
        return wT == VT || "[object GeneratorFunction]" == wT
      }

      function yN(TT) {
        return "number" == typeof TT && TT > -1 && TT % 1 == 0 && TT <= dT
      }

      function rN(TT) {
        var wT = typeof TT;
        return !!TT && ("object" == wT || "function" == wT)
      }

      function xN(TT) {
        return !!TT && "object" == typeof TT
      }

      function YN(TT) {
        return "symbol" == typeof TT || xN(TT) && HT.call(TT) == AT
      }
      var GN, oN = qT ? (GN = qT, function(TT) {
        return GN(TT)
      }) : function(TT) {
        return xN(TT) && yN(TT.length) && !!eT[HT.call(TT)]
      };

      function VN(TT) {
        return NN(TT) ? bw(TT) : qw(TT)
      }

      function hN(TT) {
        return TT
      }
      TT.exports = function(TT, wT, NT) {
        var dT, yT = wN(TT) || oN(TT);
        if (wT = Pw(wT), null == NT)
          if (yT || rN(TT)) {
            var rT = TT.constructor;
            NT = yT ? wN(TT) ? new rT : [] : dN(rT) && rN(dT = dw(TT)) ? yw(dT) : {}
          } else NT = {};
        return (yT ? zT : Lw)(TT, (function(TT, dT, yT) {
          return wT(NT, TT, dT, yT)
        })), NT
      }
    }(Dx, Dx.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      j: Mx
    } = dT
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);