export const id = 191;
export const ids = [191];
export const modules = {
  9576: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => iv,
      d: () => Jb,
      g: () => Fq,
      k: () => Tb
    });
    var lY = {};
    bY.r(lY), bY.d(lY, {
      b: () => Wl,
      g: () => Ul,
      d: () => El,
      h: () => jl,
      k: () => rl,
      n: () => yH,
      r: () => dl,
      p: () => gl,
      t: () => fH,
      x: () => lH,
      B: () => ZH,
      C: () => cl,
      G: () => hl,
      J: () => vH,
      L: () => VH,
      N: () => pH,
      R: () => wl,
      P: () => ul,
      U: () => BH,
      W: () => qH
    });
    var HY = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function vY(YY) {
      return YY && YY.__esModule && Object.prototype.hasOwnProperty.call(YY, "default") ? YY.default : YY
    }
    var qY, BY = {
      exports: {}
    };
    var VY, yY, pY = (qY || (qY = 1, function(YY) {
        var QY = Object.prototype.hasOwnProperty,
          bY = "~";

        function lY() {}

        function HY(YY, QY, bY) {
          this.lZ = YY, this.context = QY, this.once = bY || !1
        }

        function vY(YY, QY, lY, vY, qY) {
          if ("function" !== typeof lY) throw new TypeError("The listener must be a function");
          var BY = new HY(lY, vY || YY, qY),
            VY = bY ? bY + QY : QY;
          return YY._events[VY] ? YY._events[VY].lZ ? YY._events[VY] = [YY._events[VY], BY] : YY._events[VY].push(BY) : (YY._events[VY] = BY, YY._eventsCount++), YY
        }

        function qY(YY, QY) {
          0 === --YY._eventsCount ? YY._events = new lY : delete YY._events[QY]
        }

        function BY() {
          this._events = new lY, this._eventsCount = 0
        }
        Object.create && (lY.prototype = Object.create(null), (new lY).__proto__ || (bY = !1)), BY.prototype.eventNames = function() {
          var YY, lY, HY = [];
          if (0 === this._eventsCount) return HY;
          for (lY in YY = this._events) QY.call(YY, lY) && HY.push(bY ? lY.slice(1) : lY);
          return Object.getOwnPropertySymbols ? HY.concat(Object.getOwnPropertySymbols(YY)) : HY
        }, BY.prototype.listeners = function(YY) {
          var QY = bY ? bY + YY : YY,
            lY = this._events[QY];
          if (!lY) return [];
          if (lY.lZ) return [lY.lZ];
          for (var HY = 0, vY = lY.length, qY = new Array(vY); HY < vY; HY++) qY[HY] = lY[HY].lZ;
          return qY
        }, BY.prototype.listenerCount = function(YY) {
          var QY = bY ? bY + YY : YY,
            lY = this._events[QY];
          return lY ? lY.lZ ? 1 : lY.length : 0
        }, BY.prototype.emit = function(YY, QY, lY, HY, vY, qY) {
          var BY = bY ? bY + YY : YY;
          if (!this._events[BY]) return !1;
          var VY, yY, pY = this._events[BY],
            ZY = arguments.length;
          if (pY.lZ) {
            switch (pY.once && this.removeListener(YY, pY.lZ, void 0, !0), ZY) {
              case 1:
                return pY.lZ.call(pY.context), !0;
              case 2:
                return pY.lZ.call(pY.context, QY), !0;
              case 3:
                return pY.lZ.call(pY.context, QY, lY), !0;
              case 4:
                return pY.lZ.call(pY.context, QY, lY, HY), !0;
              case 5:
                return pY.lZ.call(pY.context, QY, lY, HY, vY), !0;
              case 6:
                return pY.lZ.call(pY.context, QY, lY, HY, vY, qY), !0
            }
            for (yY = 1, VY = new Array(ZY - 1); yY < ZY; yY++) VY[yY - 1] = arguments[yY];
            pY.lZ.apply(pY.context, VY)
          } else {
            var fY, CY = pY.length;
            for (yY = 0; yY < CY; yY++) switch (pY[yY].once && this.removeListener(YY, pY[yY].lZ, void 0, !0), ZY) {
              case 1:
                pY[yY].lZ.call(pY[yY].context);
                break;
              case 2:
                pY[yY].lZ.call(pY[yY].context, QY);
                break;
              case 3:
                pY[yY].lZ.call(pY[yY].context, QY, lY);
                break;
              case 4:
                pY[yY].lZ.call(pY[yY].context, QY, lY, HY);
                break;
              default:
                if (!VY)
                  for (fY = 1, VY = new Array(ZY - 1); fY < ZY; fY++) VY[fY - 1] = arguments[fY];
                pY[yY].lZ.apply(pY[yY].context, VY)
            }
          }
          return !0
        }, BY.prototype.on = function(YY, QY, bY) {
          return vY(this, YY, QY, bY, !1)
        }, BY.prototype.once = function(YY, QY, bY) {
          return vY(this, YY, QY, bY, !0)
        }, BY.prototype.removeListener = function(YY, QY, lY, HY) {
          var vY = bY ? bY + YY : YY;
          if (!this._events[vY]) return this;
          if (!QY) return qY(this, vY), this;
          var BY = this._events[vY];
          if (BY.lZ) BY.lZ !== QY || HY && !BY.once || lY && BY.context !== lY || qY(this, vY);
          else {
            for (var VY = 0, yY = [], pY = BY.length; VY < pY; VY++)(BY[VY].lZ !== QY || HY && !BY[VY].once || lY && BY[VY].context !== lY) && yY.push(BY[VY]);
            yY.length ? this._events[vY] = 1 === yY.length ? yY[0] : yY : qY(this, vY)
          }
          return this
        }, BY.prototype.RZ = function(YY) {
          var QY;
          return YY ? (QY = bY ? bY + YY : YY, this._events[QY] && qY(this, QY)) : (this._events = new lY, this._eventsCount = 0), this
        }, BY.prototype.off = BY.prototype.removeListener, BY.prototype.addListener = BY.prototype.on, BY.prefixed = bY, BY.EventEmitter = BY, YY.exports = BY
      }(BY)), BY.exports),
      ZY = vY(pY);
    ! function(YY) {
      YY.assertEqual = YY => YY, YY.assertIs = function(YY) {}, YY.assertNever = function(YY) {
        throw new Error
      }, YY.arrayToEnum = YY => {
        const QY = {};
        for (const bY of YY) QY[bY] = bY;
        return QY
      }, YY.getValidEnumValues = QY => {
        const bY = YY.objectKeys(QY).filter((YY => "number" !== typeof QY[QY[YY]])),
          lY = {};
        for (const YY of bY) lY[YY] = QY[YY];
        return YY.objectValues(lY)
      }, YY.objectValues = QY => YY.objectKeys(QY).map((function(YY) {
        return QY[YY]
      })), YY.objectKeys = "function" === typeof Object.keys ? YY => Object.keys(YY) : YY => {
        const QY = [];
        for (const bY in YY) Object.prototype.hasOwnProperty.call(YY, bY) && QY.push(bY);
        return QY
      }, YY.find = (YY, QY) => {
        for (const bY of YY)
          if (QY(bY)) return bY
      }, YY.isInteger = "function" === typeof Number.isInteger ? YY => Number.isInteger(YY) : YY => "number" === typeof YY && isFinite(YY) && Math.floor(YY) === YY, YY.joinValues = function(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return YY.map((YY => "string" === typeof YY ? `'${YY}'` : YY)).join(QY)
      }, YY.jsonStringifyReplacer = (YY, QY) => "bigint" === typeof QY ? QY.toString() : QY
    }(VY || (VY = {})),
    function(YY) {
      YY.mergeShapes = (YY, QY) => ({
        ...YY,
        ...QY
      })
    }(yY || (yY = {}));
    const fY = VY.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      CY = YY => {
        switch (typeof YY) {
          case "undefined":
            return fY.undefined;
          case "string":
            return fY.string;
          case "number":
            return isNaN(YY) ? fY.nan : fY.number;
          case "boolean":
            return fY.boolean;
          case "function":
            return fY.function;
          case "bigint":
            return fY.bigint;
          case "symbol":
            return fY.symbol;
          case "object":
            return Array.isArray(YY) ? fY.array : null === YY ? fY.null : YY.then && "function" === typeof YY.then && YY.catch && "function" === typeof YY.catch ? fY.promise : "undefined" !== typeof Map && YY instanceof Map ? fY.map : "undefined" !== typeof Set && YY instanceof Set ? fY.set : "undefined" !== typeof Date && YY instanceof Date ? fY.date : fY.object;
          default:
            return fY.unknown
        }
      },
      oY = VY.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class FY extends Error {
      constructor(YY) {
        var QY;
        super(), QY = this, this.issues = [], this.addIssue = YY => {
          this.issues = [...this.issues, YY]
        }, this.addIssues = function() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          QY.issues = [...QY.issues, ...YY]
        };
        const bY = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, bY) : this.__proto__ = bY, this.name = "ZodError", this.issues = YY
      }
      get errors() {
        return this.issues
      }
      format(YY) {
        const QY = YY || function(YY) {
            return YY.message
          },
          bY = {
            _errors: []
          },
          lY = YY => {
            for (const HY of YY.issues)
              if ("invalid_union" === HY.code) HY.unionErrors.map(lY);
              else if ("invalid_return_type" === HY.code) lY(HY.returnTypeError);
            else if ("invalid_arguments" === HY.code) lY(HY.argumentsError);
            else if (0 === HY.path.length) bY._errors.push(QY(HY));
            else {
              let YY = bY,
                lY = 0;
              for (; lY < HY.path.length;) {
                const bY = HY.path[lY];
                lY === HY.path.length - 1 ? (YY[bY] = YY[bY] || {
                  _errors: []
                }, YY[bY]._errors.push(QY(HY))) : YY[bY] = YY[bY] || {
                  _errors: []
                }, YY = YY[bY], lY++
              }
            }
          };
        return lY(this), bY
      }
      static assert(YY) {
        if (!(YY instanceof FY)) throw new Error(`Not a ZodError: ${YY}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, VY.jsonStringifyReplacer, 2)
      }
      get isEmpty() {
        return 0 === this.issues.length
      }
      flatten() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : YY => YY.message;
        const QY = {},
          bY = [];
        for (const lY of this.issues) lY.path.length > 0 ? (QY[lY.path[0]] = QY[lY.path[0]] || [], QY[lY.path[0]].push(YY(lY))) : bY.push(YY(lY));
        return {
          formErrors: bY,
          fieldErrors: QY
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    FY.create = YY => new FY(YY);
    const xY = (YY, QY) => {
      let bY;
      switch (YY.code) {
        case oY.invalid_type:
          bY = YY.received === fY.undefined ? "Required" : `Expected ${YY.expected}, received ${YY.received}`;
          break;
        case oY.invalid_literal:
          bY = `Invalid literal value, expected ${JSON.stringify(YY.expected,VY.jsonStringifyReplacer)}`;
          break;
        case oY.unrecognized_keys:
          bY = `Unrecognized key(s) in object: ${VY.joinValues(YY.keys,", ")}`;
          break;
        case oY.invalid_union:
          bY = "Invalid input";
          break;
        case oY.invalid_union_discriminator:
          bY = `Invalid discriminator value. Expected ${VY.joinValues(YY.options)}`;
          break;
        case oY.invalid_enum_value:
          bY = `Invalid enum value. Expected ${VY.joinValues(YY.options)}, received '${YY.received}'`;
          break;
        case oY.invalid_arguments:
          bY = "Invalid function arguments";
          break;
        case oY.invalid_return_type:
          bY = "Invalid function return type";
          break;
        case oY.invalid_date:
          bY = "Invalid date";
          break;
        case oY.invalid_string:
          "object" === typeof YY.validation ? "includes" in YY.validation ? (bY = `Invalid input: must include "${YY.validation.includes}"`, "number" === typeof YY.validation.position && (bY = `${bY} at one or more positions greater than or equal to ${YY.validation.position}`)) : "startsWith" in YY.validation ? bY = `Invalid input: must start with "${YY.validation.startsWith}"` : "endsWith" in YY.validation ? bY = `Invalid input: must end with "${YY.validation.endsWith}"` : VY.assertNever(YY.validation) : bY = "regex" !== YY.validation ? `Invalid ${YY.validation}` : "Invalid";
          break;
        case oY.too_small:
          bY = "array" === YY.type ? `Array must contain ${YY.exact?"exactly":YY.inclusive?"at least":"more than"} ${YY.minimum} element(s)` : "string" === YY.type ? `String must contain ${YY.exact?"exactly":YY.inclusive?"at least":"over"} ${YY.minimum} character(s)` : "number" === YY.type ? `Number must be ${YY.exact?"exactly equal to ":YY.inclusive?"greater than or equal to ":"greater than "}${YY.minimum}` : "date" === YY.type ? `Date must be ${YY.exact?"exactly equal to ":YY.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(YY.minimum))}` : "Invalid input";
          break;
        case oY.too_big:
          bY = "array" === YY.type ? `Array must contain ${YY.exact?"exactly":YY.inclusive?"at most":"less than"} ${YY.maximum} element(s)` : "string" === YY.type ? `String must contain ${YY.exact?"exactly":YY.inclusive?"at most":"under"} ${YY.maximum} character(s)` : "number" === YY.type ? `Number must be ${YY.exact?"exactly":YY.inclusive?"less than or equal to":"less than"} ${YY.maximum}` : "bigint" === YY.type ? `BigInt must be ${YY.exact?"exactly":YY.inclusive?"less than or equal to":"less than"} ${YY.maximum}` : "date" === YY.type ? `Date must be ${YY.exact?"exactly":YY.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(YY.maximum))}` : "Invalid input";
          break;
        case oY.custom:
          bY = "Invalid input";
          break;
        case oY.invalid_intersection_types:
          bY = "Intersection results could not be merged";
          break;
        case oY.not_multiple_of:
          bY = `Number must be a multiple of ${YY.multipleOf}`;
          break;
        case oY.not_finite:
          bY = "Number must be finite";
          break;
        default:
          bY = QY.defaultError, VY.assertNever(YY)
      }
      return {
        message: bY
      }
    };
    let KY = xY;

    function eY() {
      return KY
    }
    const DY = YY => {
      const {
        data: QY,
        path: bY,
        errorMaps: lY,
        issueData: HY
      } = YY, vY = [...bY, ...HY.path || []], qY = {
        ...HY,
        path: vY
      };
      if (void 0 !== HY.message) return {
        ...HY,
        path: vY,
        message: HY.message
      };
      let BY = "";
      const VY = lY.filter((YY => !!YY)).slice().reverse();
      for (const yY of VY) BY = yY(qY, {
        data: QY,
        defaultError: BY
      }).message;
      return {
        ...HY,
        path: vY,
        message: BY
      }
    };

    function GY(YY, QY) {
      const bY = eY(),
        lY = DY({
          issueData: QY,
          data: YY.data,
          path: YY.path,
          errorMaps: [YY.common.contextualErrorMap, YY.schemaErrorMap, bY, bY === xY ? void 0 : xY].filter((YY => !!YY))
        });
      YY.common.issues.push(lY)
    }
    class AY {
      constructor() {
        this.value = "valid"
      }
      IU() {
        "valid" === this.value && (this.value = "IU")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(YY, QY) {
        const bY = [];
        for (const lY of QY) {
          if ("aborted" === lY.status) return LY;
          "IU" === lY.status && YY.IU(), bY.push(lY.value)
        }
        return {
          status: YY.value,
          value: bY
        }
      }
      static async mergeObjectAsync(YY, QY) {
        const bY = [];
        for (const lY of QY) {
          const YY = await lY.key,
            QY = await lY.value;
          bY.push({
            key: YY,
            value: QY
          })
        }
        return AY.mergeObjectSync(YY, bY)
      }
      static mergeObjectSync(YY, QY) {
        const bY = {};
        for (const lY of QY) {
          const {
            key: QY,
            value: HY
          } = lY;
          if ("aborted" === QY.status) return LY;
          if ("aborted" === HY.status) return LY;
          "IU" === QY.status && YY.IU(), "IU" === HY.status && YY.IU(), "__proto__" === QY.value || "undefined" === typeof HY.value && !lY.alwaysSet || (bY[QY.value] = HY.value)
        }
        return {
          status: YY.value,
          value: bY
        }
      }
    }
    const LY = Object.freeze({
        status: "aborted"
      }),
      mY = YY => ({
        status: "IU",
        value: YY
      }),
      PY = YY => ({
        status: "valid",
        value: YY
      }),
      rY = YY => "aborted" === YY.status,
      jY = YY => "IU" === YY.status,
      cY = YY => "valid" === YY.status,
      hY = YY => "undefined" !== typeof Promise && YY instanceof Promise;

    function wY(YY, QY, bY, lY) {
      if ("function" === typeof QY ? YY !== QY || !lY : !QY.has(YY)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return QY.get(YY)
    }

    function dY(YY, QY, bY, lY, HY) {
      if ("function" === typeof QY ? YY !== QY || !HY : !QY.has(YY)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return QY.set(YY, bY), bY
    }
    var gY, zY, iY;
    "function" === typeof SuppressedError && SuppressedError,
      function(YY) {
        YY.errToObj = YY => "string" === typeof YY ? {
          message: YY
        } : YY || {}, YY.toString = YY => "string" === typeof YY ? YY : null === YY || void 0 === YY ? void 0 : YY.message
      }(gY || (gY = {}));
    class uY {
      constructor(YY, QY, bY, lY) {
        this._cachedPath = [], this.parent = YY, this.data = QY, this._path = bY, this._key = lY
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const OY = (YY, QY) => {
      if (cY(QY)) return {
        success: !0,
        data: QY.value
      };
      if (!YY.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const QY = new FY(YY.common.issues);
          return this._error = QY, this._error
        }
      }
    };

    function WY(YY) {
      if (!YY) return {};
      const {
        errorMap: QY,
        invalid_type_error: bY,
        required_error: lY,
        description: HY
      } = YY;
      if (QY && (bY || lY)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (QY) return {
        errorMap: QY,
        description: HY
      };
      return {
        errorMap: (QY, HY) => {
          var vY, qY;
          const {
            message: BY
          } = YY;
          return "invalid_enum_value" === QY.code ? {
            message: null !== BY && void 0 !== BY ? BY : HY.defaultError
          } : "undefined" === typeof HY.data ? {
            message: null !== (vY = null !== BY && void 0 !== BY ? BY : lY) && void 0 !== vY ? vY : HY.defaultError
          } : "invalid_type" !== QY.code ? {
            message: HY.defaultError
          } : {
            message: null !== (qY = null !== BY && void 0 !== BY ? BY : bY) && void 0 !== qY ? qY : HY.defaultError
          }
        },
        description: HY
      }
    }
    class tY {
      constructor(YY) {
        this.spa = this.safeParseAsync, this._def = YY, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(YY) {
        return CY(YY.data)
      }
      _getOrReturnCtx(YY, QY) {
        return QY || {
          common: YY.parent.common,
          data: YY.data,
          parsedType: CY(YY.data),
          schemaErrorMap: this._def.errorMap,
          path: YY.path,
          parent: YY.parent
        }
      }
      _processInputParams(YY) {
        return {
          status: new AY,
          ctx: {
            common: YY.parent.common,
            data: YY.data,
            parsedType: CY(YY.data),
            schemaErrorMap: this._def.errorMap,
            path: YY.path,
            parent: YY.parent
          }
        }
      }
      _parseSync(YY) {
        const QY = this._parse(YY);
        if (hY(QY)) throw new Error("Synchronous parse encountered promise.");
        return QY
      }
      _parseAsync(YY) {
        const QY = this._parse(YY);
        return Promise.resolve(QY)
      }
      parse(YY, QY) {
        const bY = this.safeParse(YY, QY);
        if (bY.success) return bY.data;
        throw bY.error
      }
      safeParse(YY, QY) {
        var bY;
        const lY = {
            common: {
              issues: [],
              async: null !== (bY = null === QY || void 0 === QY ? void 0 : QY.async) && void 0 !== bY && bY,
              contextualErrorMap: null === QY || void 0 === QY ? void 0 : QY.errorMap
            },
            path: (null === QY || void 0 === QY ? void 0 : QY.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: YY,
            parsedType: CY(YY)
          },
          HY = this._parseSync({
            data: YY,
            path: lY.path,
            parent: lY
          });
        return OY(lY, HY)
      }
      async parseAsync(YY, QY) {
        const bY = await this.safeParseAsync(YY, QY);
        if (bY.success) return bY.data;
        throw bY.error
      }
      async safeParseAsync(YY, QY) {
        const bY = {
            common: {
              issues: [],
              contextualErrorMap: null === QY || void 0 === QY ? void 0 : QY.errorMap,
              async: !0
            },
            path: (null === QY || void 0 === QY ? void 0 : QY.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: YY,
            parsedType: CY(YY)
          },
          lY = this._parse({
            data: YY,
            path: bY.path,
            parent: bY
          }),
          HY = await (hY(lY) ? lY : Promise.resolve(lY));
        return OY(bY, HY)
      }
      refine(YY, QY) {
        const bY = YY => "string" === typeof QY || "undefined" === typeof QY ? {
          message: QY
        } : "function" === typeof QY ? QY(YY) : QY;
        return this._refinement(((QY, lY) => {
          const HY = YY(QY),
            vY = () => lY.addIssue({
              code: oY.custom,
              ...bY(QY)
            });
          return "undefined" !== typeof Promise && HY instanceof Promise ? HY.then((YY => !!YY || (vY(), !1))) : !!HY || (vY(), !1)
        }))
      }
      refinement(YY, QY) {
        return this._refinement(((bY, lY) => !!YY(bY) || (lY.addIssue("function" === typeof QY ? QY(bY, lY) : QY), !1)))
      }
      _refinement(YY) {
        return new uQ({
          schema: this,
          typeName: XQ.ZodEffects,
          effect: {
            type: "refinement",
            refinement: YY
          }
        })
      }
      superRefine(YY) {
        return this._refinement(YY)
      }
      optional() {
        return OQ.create(this, this._def)
      }
      nullable() {
        return WQ.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return FQ.create(this, this._def)
      }
      promise() {
        return iQ.create(this, this._def)
      }
      or(YY) {
        return eQ.create([this, YY], this._def)
      }
      and(YY) {
        return LQ.create(this, YY, this._def)
      }
      transform(YY) {
        return new uQ({
          ...WY(this._def),
          schema: this,
          typeName: XQ.ZodEffects,
          effect: {
            type: "transform",
            transform: YY
          }
        })
      }
      default (YY) {
        const QY = "function" === typeof YY ? YY : () => YY;
        return new tQ({
          ...WY(this._def),
          innerType: this,
          defaultValue: QY,
          typeName: XQ.ZodDefault
        })
      }
      brand() {
        return new IQ({
          typeName: XQ.ZodBranded,
          type: this,
          ...WY(this._def)
        })
      } catch (YY) {
        const QY = "function" === typeof YY ? YY : () => YY;
        return new EQ({
          ...WY(this._def),
          innerType: this,
          catchValue: QY,
          typeName: XQ.ZodCatch
        })
      }
      describe(YY) {
        return new(0, this.constructor)({
          ...this._def,
          description: YY
        })
      }
      pipe(YY) {
        return sQ.create(this, YY)
      }
      readonly() {
        return nQ.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const EY = /^c[^\s-]{8,}$/i,
      UY = /^[0-9a-z]+$/,
      NY = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      IY = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      sY = /^[a-z0-9_-]{21}$/i,
      nY = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      MY = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let aY;
    const XY = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      TY = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      RY = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      SY = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      JY = new RegExp(`^${SY}$`);

    function kY(YY) {
      let QY = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return YY.precision ? QY = `${QY}\\.\\d{${YY.precision}}` : null == YY.precision && (QY = `${QY}(\\.\\d+)?`), QY
    }

    function YQ(YY) {
      let QY = `${SY}T${kY(YY)}`;
      const bY = [];
      return bY.push(YY.local ? "Z?" : "Z"), YY.offset && bY.push("([+-]\\d{2}:?\\d{2})"), QY = `${QY}(${bY.join("|")})`, new RegExp(`^${QY}$`)
    }

    function QQ(YY, QY) {
      return !("v4" !== QY && QY || !XY.test(YY)) || !("v6" !== QY && QY || !TY.test(YY))
    }
    class bQ extends tY {
      _parse(YY) {
        this._def.coerce && (YY.data = String(YY.data));
        if (this._getType(YY) !== fY.string) {
          const QY = this._getOrReturnCtx(YY);
          return GY(QY, {
            code: oY.invalid_type,
            expected: fY.string,
            received: QY.parsedType
          }), LY
        }
        const QY = new AY;
        let bY;
        for (const HY of this._def.checks)
          if ("min" === HY.kind) YY.data.length < HY.value && (bY = this._getOrReturnCtx(YY, bY), GY(bY, {
            code: oY.too_small,
            minimum: HY.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: HY.message
          }), QY.IU());
          else if ("max" === HY.kind) YY.data.length > HY.value && (bY = this._getOrReturnCtx(YY, bY), GY(bY, {
          code: oY.too_big,
          maximum: HY.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: HY.message
        }), QY.IU());
        else if ("length" === HY.kind) {
          const lY = YY.data.length > HY.value,
            vY = YY.data.length < HY.value;
          (lY || vY) && (bY = this._getOrReturnCtx(YY, bY), lY ? GY(bY, {
            code: oY.too_big,
            maximum: HY.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: HY.message
          }) : vY && GY(bY, {
            code: oY.too_small,
            minimum: HY.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: HY.message
          }), QY.IU())
        } else if ("email" === HY.kind) MY.test(YY.data) || (bY = this._getOrReturnCtx(YY, bY), GY(bY, {
          validation: "email",
          code: oY.invalid_string,
          message: HY.message
        }), QY.IU());
        else if ("emoji" === HY.kind) aY || (aY = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), aY.test(YY.data) || (bY = this._getOrReturnCtx(YY, bY), GY(bY, {
          validation: "emoji",
          code: oY.invalid_string,
          message: HY.message
        }), QY.IU());
        else if ("uuid" === HY.kind) IY.test(YY.data) || (bY = this._getOrReturnCtx(YY, bY), GY(bY, {
          validation: "uuid",
          code: oY.invalid_string,
          message: HY.message
        }), QY.IU());
        else if ("nanoid" === HY.kind) sY.test(YY.data) || (bY = this._getOrReturnCtx(YY, bY), GY(bY, {
          validation: "nanoid",
          code: oY.invalid_string,
          message: HY.message
        }), QY.IU());
        else if ("cuid" === HY.kind) EY.test(YY.data) || (bY = this._getOrReturnCtx(YY, bY), GY(bY, {
          validation: "cuid",
          code: oY.invalid_string,
          message: HY.message
        }), QY.IU());
        else if ("cuid2" === HY.kind) UY.test(YY.data) || (bY = this._getOrReturnCtx(YY, bY), GY(bY, {
          validation: "cuid2",
          code: oY.invalid_string,
          message: HY.message
        }), QY.IU());
        else if ("ulid" === HY.kind) NY.test(YY.data) || (bY = this._getOrReturnCtx(YY, bY), GY(bY, {
          validation: "ulid",
          code: oY.invalid_string,
          message: HY.message
        }), QY.IU());
        else if ("url" === HY.kind) try {
          new URL(YY.data)
        } catch (lY) {
          bY = this._getOrReturnCtx(YY, bY), GY(bY, {
            validation: "url",
            code: oY.invalid_string,
            message: HY.message
          }), QY.IU()
        } else if ("regex" === HY.kind) {
          HY.regex.lastIndex = 0;
          HY.regex.test(YY.data) || (bY = this._getOrReturnCtx(YY, bY), GY(bY, {
            validation: "regex",
            code: oY.invalid_string,
            message: HY.message
          }), QY.IU())
        } else if ("trim" === HY.kind) YY.data = YY.data.trim();
        else if ("includes" === HY.kind) YY.data.includes(HY.value, HY.position) || (bY = this._getOrReturnCtx(YY, bY), GY(bY, {
          code: oY.invalid_string,
          validation: {
            includes: HY.value,
            position: HY.position
          },
          message: HY.message
        }), QY.IU());
        else if ("toLowerCase" === HY.kind) YY.data = YY.data.toLowerCase();
        else if ("toUpperCase" === HY.kind) YY.data = YY.data.toUpperCase();
        else if ("startsWith" === HY.kind) YY.data.startsWith(HY.value) || (bY = this._getOrReturnCtx(YY, bY), GY(bY, {
          code: oY.invalid_string,
          validation: {
            startsWith: HY.value
          },
          message: HY.message
        }), QY.IU());
        else if ("endsWith" === HY.kind) YY.data.endsWith(HY.value) || (bY = this._getOrReturnCtx(YY, bY), GY(bY, {
          code: oY.invalid_string,
          validation: {
            endsWith: HY.value
          },
          message: HY.message
        }), QY.IU());
        else if ("datetime" === HY.kind) {
          YQ(HY).test(YY.data) || (bY = this._getOrReturnCtx(YY, bY), GY(bY, {
            code: oY.invalid_string,
            validation: "datetime",
            message: HY.message
          }), QY.IU())
        } else if ("date" === HY.kind) {
          JY.test(YY.data) || (bY = this._getOrReturnCtx(YY, bY), GY(bY, {
            code: oY.invalid_string,
            validation: "date",
            message: HY.message
          }), QY.IU())
        } else if ("time" === HY.kind) {
          new RegExp(`^${kY(HY)}$`).test(YY.data) || (bY = this._getOrReturnCtx(YY, bY), GY(bY, {
            code: oY.invalid_string,
            validation: "time",
            message: HY.message
          }), QY.IU())
        } else "duration" === HY.kind ? nY.test(YY.data) || (bY = this._getOrReturnCtx(YY, bY), GY(bY, {
          validation: "duration",
          code: oY.invalid_string,
          message: HY.message
        }), QY.IU()) : "ip" === HY.kind ? QQ(YY.data, HY.version) || (bY = this._getOrReturnCtx(YY, bY), GY(bY, {
          validation: "ip",
          code: oY.invalid_string,
          message: HY.message
        }), QY.IU()) : "base64" === HY.kind ? RY.test(YY.data) || (bY = this._getOrReturnCtx(YY, bY), GY(bY, {
          validation: "base64",
          code: oY.invalid_string,
          message: HY.message
        }), QY.IU()) : VY.assertNever(HY);
        return {
          status: QY.value,
          value: YY.data
        }
      }
      _regex(YY, QY, bY) {
        return this.refinement((QY => YY.test(QY)), {
          validation: QY,
          code: oY.invalid_string,
          ...gY.errToObj(bY)
        })
      }
      _addCheck(YY) {
        return new bQ({
          ...this._def,
          checks: [...this._def.checks, YY]
        })
      }
      email(YY) {
        return this._addCheck({
          kind: "email",
          ...gY.errToObj(YY)
        })
      }
      url(YY) {
        return this._addCheck({
          kind: "url",
          ...gY.errToObj(YY)
        })
      }
      emoji(YY) {
        return this._addCheck({
          kind: "emoji",
          ...gY.errToObj(YY)
        })
      }
      uuid(YY) {
        return this._addCheck({
          kind: "uuid",
          ...gY.errToObj(YY)
        })
      }
      nanoid(YY) {
        return this._addCheck({
          kind: "nanoid",
          ...gY.errToObj(YY)
        })
      }
      cuid(YY) {
        return this._addCheck({
          kind: "cuid",
          ...gY.errToObj(YY)
        })
      }
      cuid2(YY) {
        return this._addCheck({
          kind: "cuid2",
          ...gY.errToObj(YY)
        })
      }
      ulid(YY) {
        return this._addCheck({
          kind: "ulid",
          ...gY.errToObj(YY)
        })
      }
      base64(YY) {
        return this._addCheck({
          kind: "base64",
          ...gY.errToObj(YY)
        })
      }
      ip(YY) {
        return this._addCheck({
          kind: "ip",
          ...gY.errToObj(YY)
        })
      }
      datetime(YY) {
        var QY, bY;
        return "string" === typeof YY ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: YY
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === YY || void 0 === YY ? void 0 : YY.precision) ? null : null === YY || void 0 === YY ? void 0 : YY.precision,
          offset: null !== (QY = null === YY || void 0 === YY ? void 0 : YY.offset) && void 0 !== QY && QY,
          local: null !== (bY = null === YY || void 0 === YY ? void 0 : YY.local) && void 0 !== bY && bY,
          ...gY.errToObj(null === YY || void 0 === YY ? void 0 : YY.message)
        })
      }
      date(YY) {
        return this._addCheck({
          kind: "date",
          message: YY
        })
      }
      time(YY) {
        return "string" === typeof YY ? this._addCheck({
          kind: "time",
          precision: null,
          message: YY
        }) : this._addCheck({
          kind: "time",
          precision: "undefined" === typeof(null === YY || void 0 === YY ? void 0 : YY.precision) ? null : null === YY || void 0 === YY ? void 0 : YY.precision,
          ...gY.errToObj(null === YY || void 0 === YY ? void 0 : YY.message)
        })
      }
      duration(YY) {
        return this._addCheck({
          kind: "duration",
          ...gY.errToObj(YY)
        })
      }
      regex(YY, QY) {
        return this._addCheck({
          kind: "regex",
          regex: YY,
          ...gY.errToObj(QY)
        })
      }
      includes(YY, QY) {
        return this._addCheck({
          kind: "includes",
          value: YY,
          position: null === QY || void 0 === QY ? void 0 : QY.position,
          ...gY.errToObj(null === QY || void 0 === QY ? void 0 : QY.message)
        })
      }
      startsWith(YY, QY) {
        return this._addCheck({
          kind: "startsWith",
          value: YY,
          ...gY.errToObj(QY)
        })
      }
      endsWith(YY, QY) {
        return this._addCheck({
          kind: "endsWith",
          value: YY,
          ...gY.errToObj(QY)
        })
      }
      min(YY, QY) {
        return this._addCheck({
          kind: "min",
          value: YY,
          ...gY.errToObj(QY)
        })
      }
      max(YY, QY) {
        return this._addCheck({
          kind: "max",
          value: YY,
          ...gY.errToObj(QY)
        })
      }
      length(YY, QY) {
        return this._addCheck({
          kind: "length",
          value: YY,
          ...gY.errToObj(QY)
        })
      }
      nonempty(YY) {
        return this.min(1, gY.errToObj(YY))
      }
      trim() {
        return new bQ({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new bQ({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new bQ({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((YY => "datetime" === YY.kind))
      }
      get isDate() {
        return !!this._def.checks.find((YY => "date" === YY.kind))
      }
      get isTime() {
        return !!this._def.checks.find((YY => "time" === YY.kind))
      }
      get isDuration() {
        return !!this._def.checks.find((YY => "duration" === YY.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((YY => "email" === YY.kind))
      }
      get isURL() {
        return !!this._def.checks.find((YY => "url" === YY.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((YY => "emoji" === YY.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((YY => "uuid" === YY.kind))
      }
      get isNANOID() {
        return !!this._def.checks.find((YY => "nanoid" === YY.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((YY => "cuid" === YY.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((YY => "cuid2" === YY.kind))
      }
      get isULID() {
        return !!this._def.checks.find((YY => "ulid" === YY.kind))
      }
      get isIP() {
        return !!this._def.checks.find((YY => "ip" === YY.kind))
      }
      get isBase64() {
        return !!this._def.checks.find((YY => "base64" === YY.kind))
      }
      get minLength() {
        let YY = null;
        for (const QY of this._def.checks) "min" === QY.kind && (null === YY || QY.value > YY) && (YY = QY.value);
        return YY
      }
      get maxLength() {
        let YY = null;
        for (const QY of this._def.checks) "max" === QY.kind && (null === YY || QY.value < YY) && (YY = QY.value);
        return YY
      }
    }

    function lQ(YY, QY) {
      const bY = (YY.toString().split(".")[1] || "").length,
        lY = (QY.toString().split(".")[1] || "").length,
        HY = bY > lY ? bY : lY;
      return parseInt(YY.toFixed(HY).replace(".", "")) % parseInt(QY.toFixed(HY).replace(".", "")) / Math.pow(10, HY)
    }
    bQ.create = YY => {
      var QY;
      return new bQ({
        checks: [],
        typeName: XQ.ZodString,
        coerce: null !== (QY = null === YY || void 0 === YY ? void 0 : YY.coerce) && void 0 !== QY && QY,
        ...WY(YY)
      })
    };
    class HQ extends tY {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(YY) {
        this._def.coerce && (YY.data = Number(YY.data));
        if (this._getType(YY) !== fY.number) {
          const QY = this._getOrReturnCtx(YY);
          return GY(QY, {
            code: oY.invalid_type,
            expected: fY.number,
            received: QY.parsedType
          }), LY
        }
        let QY;
        const bY = new AY;
        for (const lY of this._def.checks)
          if ("int" === lY.kind) VY.isInteger(YY.data) || (QY = this._getOrReturnCtx(YY, QY), GY(QY, {
            code: oY.invalid_type,
            expected: "integer",
            received: "float",
            message: lY.message
          }), bY.IU());
          else if ("min" === lY.kind) {
          (lY.inclusive ? YY.data < lY.value : YY.data <= lY.value) && (QY = this._getOrReturnCtx(YY, QY), GY(QY, {
            code: oY.too_small,
            minimum: lY.value,
            type: "number",
            inclusive: lY.inclusive,
            exact: !1,
            message: lY.message
          }), bY.IU())
        } else if ("max" === lY.kind) {
          (lY.inclusive ? YY.data > lY.value : YY.data >= lY.value) && (QY = this._getOrReturnCtx(YY, QY), GY(QY, {
            code: oY.too_big,
            maximum: lY.value,
            type: "number",
            inclusive: lY.inclusive,
            exact: !1,
            message: lY.message
          }), bY.IU())
        } else "multipleOf" === lY.kind ? 0 !== lQ(YY.data, lY.value) && (QY = this._getOrReturnCtx(YY, QY), GY(QY, {
          code: oY.not_multiple_of,
          multipleOf: lY.value,
          message: lY.message
        }), bY.IU()) : "finite" === lY.kind ? Number.isFinite(YY.data) || (QY = this._getOrReturnCtx(YY, QY), GY(QY, {
          code: oY.not_finite,
          message: lY.message
        }), bY.IU()) : VY.assertNever(lY);
        return {
          status: bY.value,
          value: YY.data
        }
      }
      gte(YY, QY) {
        return this.setLimit("min", YY, !0, gY.toString(QY))
      }
      gt(YY, QY) {
        return this.setLimit("min", YY, !1, gY.toString(QY))
      }
      lte(YY, QY) {
        return this.setLimit("max", YY, !0, gY.toString(QY))
      }
      lt(YY, QY) {
        return this.setLimit("max", YY, !1, gY.toString(QY))
      }
      setLimit(YY, QY, bY, lY) {
        return new HQ({
          ...this._def,
          checks: [...this._def.checks, {
            kind: YY,
            value: QY,
            inclusive: bY,
            message: gY.toString(lY)
          }]
        })
      }
      _addCheck(YY) {
        return new HQ({
          ...this._def,
          checks: [...this._def.checks, YY]
        })
      }
      int(YY) {
        return this._addCheck({
          kind: "int",
          message: gY.toString(YY)
        })
      }
      positive(YY) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: gY.toString(YY)
        })
      }
      negative(YY) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: gY.toString(YY)
        })
      }
      nonpositive(YY) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: gY.toString(YY)
        })
      }
      nonnegative(YY) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: gY.toString(YY)
        })
      }
      multipleOf(YY, QY) {
        return this._addCheck({
          kind: "multipleOf",
          value: YY,
          message: gY.toString(QY)
        })
      }
      finite(YY) {
        return this._addCheck({
          kind: "finite",
          message: gY.toString(YY)
        })
      }
      safe(YY) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: gY.toString(YY)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: gY.toString(YY)
        })
      }
      get minValue() {
        let YY = null;
        for (const QY of this._def.checks) "min" === QY.kind && (null === YY || QY.value > YY) && (YY = QY.value);
        return YY
      }
      get maxValue() {
        let YY = null;
        for (const QY of this._def.checks) "max" === QY.kind && (null === YY || QY.value < YY) && (YY = QY.value);
        return YY
      }
      get isInt() {
        return !!this._def.checks.find((YY => "int" === YY.kind || "multipleOf" === YY.kind && VY.isInteger(YY.value)))
      }
      get isFinite() {
        let YY = null,
          QY = null;
        for (const bY of this._def.checks) {
          if ("finite" === bY.kind || "int" === bY.kind || "multipleOf" === bY.kind) return !0;
          "min" === bY.kind ? (null === QY || bY.value > QY) && (QY = bY.value) : "max" === bY.kind && (null === YY || bY.value < YY) && (YY = bY.value)
        }
        return Number.isFinite(QY) && Number.isFinite(YY)
      }
    }
    HQ.create = YY => new HQ({
      checks: [],
      typeName: XQ.ZodNumber,
      coerce: (null === YY || void 0 === YY ? void 0 : YY.coerce) || !1,
      ...WY(YY)
    });
    class vQ extends tY {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(YY) {
        this._def.coerce && (YY.data = BigInt(YY.data));
        if (this._getType(YY) !== fY.bigint) {
          const QY = this._getOrReturnCtx(YY);
          return GY(QY, {
            code: oY.invalid_type,
            expected: fY.bigint,
            received: QY.parsedType
          }), LY
        }
        let QY;
        const bY = new AY;
        for (const lY of this._def.checks)
          if ("min" === lY.kind) {
            (lY.inclusive ? YY.data < lY.value : YY.data <= lY.value) && (QY = this._getOrReturnCtx(YY, QY), GY(QY, {
              code: oY.too_small,
              type: "bigint",
              minimum: lY.value,
              inclusive: lY.inclusive,
              message: lY.message
            }), bY.IU())
          } else if ("max" === lY.kind) {
          (lY.inclusive ? YY.data > lY.value : YY.data >= lY.value) && (QY = this._getOrReturnCtx(YY, QY), GY(QY, {
            code: oY.too_big,
            type: "bigint",
            maximum: lY.value,
            inclusive: lY.inclusive,
            message: lY.message
          }), bY.IU())
        } else "multipleOf" === lY.kind ? YY.data % lY.value !== BigInt(0) && (QY = this._getOrReturnCtx(YY, QY), GY(QY, {
          code: oY.not_multiple_of,
          multipleOf: lY.value,
          message: lY.message
        }), bY.IU()) : VY.assertNever(lY);
        return {
          status: bY.value,
          value: YY.data
        }
      }
      gte(YY, QY) {
        return this.setLimit("min", YY, !0, gY.toString(QY))
      }
      gt(YY, QY) {
        return this.setLimit("min", YY, !1, gY.toString(QY))
      }
      lte(YY, QY) {
        return this.setLimit("max", YY, !0, gY.toString(QY))
      }
      lt(YY, QY) {
        return this.setLimit("max", YY, !1, gY.toString(QY))
      }
      setLimit(YY, QY, bY, lY) {
        return new vQ({
          ...this._def,
          checks: [...this._def.checks, {
            kind: YY,
            value: QY,
            inclusive: bY,
            message: gY.toString(lY)
          }]
        })
      }
      _addCheck(YY) {
        return new vQ({
          ...this._def,
          checks: [...this._def.checks, YY]
        })
      }
      positive(YY) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: gY.toString(YY)
        })
      }
      negative(YY) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: gY.toString(YY)
        })
      }
      nonpositive(YY) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: gY.toString(YY)
        })
      }
      nonnegative(YY) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: gY.toString(YY)
        })
      }
      multipleOf(YY, QY) {
        return this._addCheck({
          kind: "multipleOf",
          value: YY,
          message: gY.toString(QY)
        })
      }
      get minValue() {
        let YY = null;
        for (const QY of this._def.checks) "min" === QY.kind && (null === YY || QY.value > YY) && (YY = QY.value);
        return YY
      }
      get maxValue() {
        let YY = null;
        for (const QY of this._def.checks) "max" === QY.kind && (null === YY || QY.value < YY) && (YY = QY.value);
        return YY
      }
    }
    vQ.create = YY => {
      var QY;
      return new vQ({
        checks: [],
        typeName: XQ.ZodBigInt,
        coerce: null !== (QY = null === YY || void 0 === YY ? void 0 : YY.coerce) && void 0 !== QY && QY,
        ...WY(YY)
      })
    };
    class qQ extends tY {
      _parse(YY) {
        this._def.coerce && (YY.data = Boolean(YY.data));
        if (this._getType(YY) !== fY.boolean) {
          const QY = this._getOrReturnCtx(YY);
          return GY(QY, {
            code: oY.invalid_type,
            expected: fY.boolean,
            received: QY.parsedType
          }), LY
        }
        return PY(YY.data)
      }
    }
    qQ.create = YY => new qQ({
      typeName: XQ.ZodBoolean,
      coerce: (null === YY || void 0 === YY ? void 0 : YY.coerce) || !1,
      ...WY(YY)
    });
    class BQ extends tY {
      _parse(YY) {
        this._def.coerce && (YY.data = new Date(YY.data));
        if (this._getType(YY) !== fY.date) {
          const QY = this._getOrReturnCtx(YY);
          return GY(QY, {
            code: oY.invalid_type,
            expected: fY.date,
            received: QY.parsedType
          }), LY
        }
        if (isNaN(YY.data.getTime())) {
          return GY(this._getOrReturnCtx(YY), {
            code: oY.invalid_date
          }), LY
        }
        const QY = new AY;
        let bY;
        for (const lY of this._def.checks) "min" === lY.kind ? YY.data.getTime() < lY.value && (bY = this._getOrReturnCtx(YY, bY), GY(bY, {
          code: oY.too_small,
          message: lY.message,
          inclusive: !0,
          exact: !1,
          minimum: lY.value,
          type: "date"
        }), QY.IU()) : "max" === lY.kind ? YY.data.getTime() > lY.value && (bY = this._getOrReturnCtx(YY, bY), GY(bY, {
          code: oY.too_big,
          message: lY.message,
          inclusive: !0,
          exact: !1,
          maximum: lY.value,
          type: "date"
        }), QY.IU()) : VY.assertNever(lY);
        return {
          status: QY.value,
          value: new Date(YY.data.getTime())
        }
      }
      _addCheck(YY) {
        return new BQ({
          ...this._def,
          checks: [...this._def.checks, YY]
        })
      }
      min(YY, QY) {
        return this._addCheck({
          kind: "min",
          value: YY.getTime(),
          message: gY.toString(QY)
        })
      }
      max(YY, QY) {
        return this._addCheck({
          kind: "max",
          value: YY.getTime(),
          message: gY.toString(QY)
        })
      }
      get minDate() {
        let YY = null;
        for (const QY of this._def.checks) "min" === QY.kind && (null === YY || QY.value > YY) && (YY = QY.value);
        return null != YY ? new Date(YY) : null
      }
      get maxDate() {
        let YY = null;
        for (const QY of this._def.checks) "max" === QY.kind && (null === YY || QY.value < YY) && (YY = QY.value);
        return null != YY ? new Date(YY) : null
      }
    }
    BQ.create = YY => new BQ({
      checks: [],
      coerce: (null === YY || void 0 === YY ? void 0 : YY.coerce) || !1,
      typeName: XQ.ZodDate,
      ...WY(YY)
    });
    class VQ extends tY {
      _parse(YY) {
        if (this._getType(YY) !== fY.symbol) {
          const QY = this._getOrReturnCtx(YY);
          return GY(QY, {
            code: oY.invalid_type,
            expected: fY.symbol,
            received: QY.parsedType
          }), LY
        }
        return PY(YY.data)
      }
    }
    VQ.create = YY => new VQ({
      typeName: XQ.ZodSymbol,
      ...WY(YY)
    });
    class yQ extends tY {
      _parse(YY) {
        if (this._getType(YY) !== fY.undefined) {
          const QY = this._getOrReturnCtx(YY);
          return GY(QY, {
            code: oY.invalid_type,
            expected: fY.undefined,
            received: QY.parsedType
          }), LY
        }
        return PY(YY.data)
      }
    }
    yQ.create = YY => new yQ({
      typeName: XQ.ZodUndefined,
      ...WY(YY)
    });
    class pQ extends tY {
      _parse(YY) {
        if (this._getType(YY) !== fY.null) {
          const QY = this._getOrReturnCtx(YY);
          return GY(QY, {
            code: oY.invalid_type,
            expected: fY.null,
            received: QY.parsedType
          }), LY
        }
        return PY(YY.data)
      }
    }
    pQ.create = YY => new pQ({
      typeName: XQ.ZodNull,
      ...WY(YY)
    });
    class ZQ extends tY {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(YY) {
        return PY(YY.data)
      }
    }
    ZQ.create = YY => new ZQ({
      typeName: XQ.ZodAny,
      ...WY(YY)
    });
    class fQ extends tY {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(YY) {
        return PY(YY.data)
      }
    }
    fQ.create = YY => new fQ({
      typeName: XQ.ZodUnknown,
      ...WY(YY)
    });
    class CQ extends tY {
      _parse(YY) {
        const QY = this._getOrReturnCtx(YY);
        return GY(QY, {
          code: oY.invalid_type,
          expected: fY.never,
          received: QY.parsedType
        }), LY
      }
    }
    CQ.create = YY => new CQ({
      typeName: XQ.ZodNever,
      ...WY(YY)
    });
    class oQ extends tY {
      _parse(YY) {
        if (this._getType(YY) !== fY.undefined) {
          const QY = this._getOrReturnCtx(YY);
          return GY(QY, {
            code: oY.invalid_type,
            expected: fY.void,
            received: QY.parsedType
          }), LY
        }
        return PY(YY.data)
      }
    }
    oQ.create = YY => new oQ({
      typeName: XQ.ZodVoid,
      ...WY(YY)
    });
    class FQ extends tY {
      _parse(YY) {
        const {
          ctx: QY,
          status: bY
        } = this._processInputParams(YY), lY = this._def;
        if (QY.parsedType !== fY.array) return GY(QY, {
          code: oY.invalid_type,
          expected: fY.array,
          received: QY.parsedType
        }), LY;
        if (null !== lY.exactLength) {
          const YY = QY.data.length > lY.exactLength.value,
            HY = QY.data.length < lY.exactLength.value;
          (YY || HY) && (GY(QY, {
            code: YY ? oY.too_big : oY.too_small,
            minimum: HY ? lY.exactLength.value : void 0,
            maximum: YY ? lY.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: lY.exactLength.message
          }), bY.IU())
        }
        if (null !== lY.minLength && QY.data.length < lY.minLength.value && (GY(QY, {
            code: oY.too_small,
            minimum: lY.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: lY.minLength.message
          }), bY.IU()), null !== lY.maxLength && QY.data.length > lY.maxLength.value && (GY(QY, {
            code: oY.too_big,
            maximum: lY.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: lY.maxLength.message
          }), bY.IU()), QY.common.async) return Promise.all([...QY.data].map(((YY, bY) => lY.type._parseAsync(new uY(QY, YY, QY.path, bY))))).then((YY => AY.mergeArray(bY, YY)));
        const HY = [...QY.data].map(((YY, bY) => lY.type._parseSync(new uY(QY, YY, QY.path, bY))));
        return AY.mergeArray(bY, HY)
      }
      get element() {
        return this._def.type
      }
      min(YY, QY) {
        return new FQ({
          ...this._def,
          minLength: {
            value: YY,
            message: gY.toString(QY)
          }
        })
      }
      max(YY, QY) {
        return new FQ({
          ...this._def,
          maxLength: {
            value: YY,
            message: gY.toString(QY)
          }
        })
      }
      length(YY, QY) {
        return new FQ({
          ...this._def,
          exactLength: {
            value: YY,
            message: gY.toString(QY)
          }
        })
      }
      nonempty(YY) {
        return this.min(1, YY)
      }
    }

    function xQ(YY) {
      if (YY instanceof KQ) {
        const QY = {};
        for (const bY in YY.shape) {
          const lY = YY.shape[bY];
          QY[bY] = OQ.create(xQ(lY))
        }
        return new KQ({
          ...YY._def,
          shape: () => QY
        })
      }
      return YY instanceof FQ ? new FQ({
        ...YY._def,
        type: xQ(YY.element)
      }) : YY instanceof OQ ? OQ.create(xQ(YY.unwrap())) : YY instanceof WQ ? WQ.create(xQ(YY.unwrap())) : YY instanceof mQ ? mQ.create(YY.items.map((YY => xQ(YY)))) : YY
    }
    FQ.create = (YY, QY) => new FQ({
      type: YY,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: XQ.ZodArray,
      ...WY(QY)
    });
    class KQ extends tY {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const YY = this._def.shape(),
          QY = VY.objectKeys(YY);
        return this._cached = {
          shape: YY,
          keys: QY
        }
      }
      _parse(YY) {
        if (this._getType(YY) !== fY.object) {
          const QY = this._getOrReturnCtx(YY);
          return GY(QY, {
            code: oY.invalid_type,
            expected: fY.object,
            received: QY.parsedType
          }), LY
        }
        const {
          status: QY,
          ctx: bY
        } = this._processInputParams(YY), {
          shape: lY,
          keys: HY
        } = this._getCached(), vY = [];
        if (!(this._def.catchall instanceof CQ && "strip" === this._def.unknownKeys))
          for (const BY in bY.data) HY.includes(BY) || vY.push(BY);
        const qY = [];
        for (const BY of HY) {
          const YY = lY[BY],
            QY = bY.data[BY];
          qY.push({
            key: {
              status: "valid",
              value: BY
            },
            value: YY._parse(new uY(bY, QY, bY.path, BY)),
            alwaysSet: BY in bY.data
          })
        }
        if (this._def.catchall instanceof CQ) {
          const YY = this._def.unknownKeys;
          if ("passthrough" === YY)
            for (const QY of vY) qY.push({
              key: {
                status: "valid",
                value: QY
              },
              value: {
                status: "valid",
                value: bY.data[QY]
              }
            });
          else if ("strict" === YY) vY.length > 0 && (GY(bY, {
            code: oY.unrecognized_keys,
            keys: vY
          }), QY.IU());
          else if ("strip" !== YY) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const YY = this._def.catchall;
          for (const QY of vY) {
            const lY = bY.data[QY];
            qY.push({
              key: {
                status: "valid",
                value: QY
              },
              value: YY._parse(new uY(bY, lY, bY.path, QY)),
              alwaysSet: QY in bY.data
            })
          }
        }
        return bY.common.async ? Promise.resolve().then((async () => {
          const YY = [];
          for (const QY of qY) {
            const bY = await QY.key,
              lY = await QY.value;
            YY.push({
              key: bY,
              value: lY,
              alwaysSet: QY.alwaysSet
            })
          }
          return YY
        })).then((YY => AY.mergeObjectSync(QY, YY))) : AY.mergeObjectSync(QY, qY)
      }
      get shape() {
        return this._def.shape()
      }
      strict(YY) {
        return gY.errToObj, new KQ({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== YY ? {
            errorMap: (QY, bY) => {
              var lY, HY, vY, qY;
              const BY = null !== (vY = null === (HY = (lY = this._def).errorMap) || void 0 === HY ? void 0 : HY.call(lY, QY, bY).message) && void 0 !== vY ? vY : bY.defaultError;
              return "unrecognized_keys" === QY.code ? {
                message: null !== (qY = gY.errToObj(YY).message) && void 0 !== qY ? qY : BY
              } : {
                message: BY
              }
            }
          } : {}
        })
      }
      strip() {
        return new KQ({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new KQ({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(YY) {
        return new KQ({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...YY
          })
        })
      }
      merge(YY) {
        return new KQ({
          unknownKeys: YY._def.unknownKeys,
          catchall: YY._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...YY._def.shape()
          }),
          typeName: XQ.ZodObject
        })
      }
      setKey(YY, QY) {
        return this.augment({
          [YY]: QY
        })
      }
      catchall(YY) {
        return new KQ({
          ...this._def,
          catchall: YY
        })
      }
      Jf(YY) {
        const QY = {};
        return VY.objectKeys(YY).forEach((bY => {
          YY[bY] && this.shape[bY] && (QY[bY] = this.shape[bY])
        })), new KQ({
          ...this._def,
          shape: () => QY
        })
      }
      omit(YY) {
        const QY = {};
        return VY.objectKeys(this.shape).forEach((bY => {
          YY[bY] || (QY[bY] = this.shape[bY])
        })), new KQ({
          ...this._def,
          shape: () => QY
        })
      }
      deepPartial() {
        return xQ(this)
      }
      partial(YY) {
        const QY = {};
        return VY.objectKeys(this.shape).forEach((bY => {
          const lY = this.shape[bY];
          YY && !YY[bY] ? QY[bY] = lY : QY[bY] = lY.optional()
        })), new KQ({
          ...this._def,
          shape: () => QY
        })
      }
      required(YY) {
        const QY = {};
        return VY.objectKeys(this.shape).forEach((bY => {
          if (YY && !YY[bY]) QY[bY] = this.shape[bY];
          else {
            let YY = this.shape[bY];
            for (; YY instanceof OQ;) YY = YY._def.innerType;
            QY[bY] = YY
          }
        })), new KQ({
          ...this._def,
          shape: () => QY
        })
      }
      keyof() {
        return dQ(VY.objectKeys(this.shape))
      }
    }
    KQ.create = (YY, QY) => new KQ({
      shape: () => YY,
      unknownKeys: "strip",
      catchall: CQ.create(),
      typeName: XQ.ZodObject,
      ...WY(QY)
    }), KQ.strictCreate = (YY, QY) => new KQ({
      shape: () => YY,
      unknownKeys: "strict",
      catchall: CQ.create(),
      typeName: XQ.ZodObject,
      ...WY(QY)
    }), KQ.lazycreate = (YY, QY) => new KQ({
      shape: YY,
      unknownKeys: "strip",
      catchall: CQ.create(),
      typeName: XQ.ZodObject,
      ...WY(QY)
    });
    class eQ extends tY {
      _parse(YY) {
        const {
          ctx: QY
        } = this._processInputParams(YY), bY = this._def.options;
        if (QY.common.async) return Promise.all(bY.map((async YY => {
          const bY = {
            ...QY,
            common: {
              ...QY.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await YY._parseAsync({
              data: QY.data,
              path: QY.path,
              parent: bY
            }),
            ctx: bY
          }
        }))).then((function(YY) {
          for (const QY of YY)
            if ("valid" === QY.result.status) return QY.result;
          for (const lY of YY)
            if ("IU" === lY.result.status) return QY.common.issues.push(...lY.ctx.common.issues), lY.result;
          const bY = YY.map((YY => new FY(YY.ctx.common.issues)));
          return GY(QY, {
            code: oY.invalid_union,
            unionErrors: bY
          }), LY
        }));
        {
          let YY;
          const lY = [];
          for (const vY of bY) {
            const bY = {
                ...QY,
                common: {
                  ...QY.common,
                  issues: []
                },
                parent: null
              },
              HY = vY._parseSync({
                data: QY.data,
                path: QY.path,
                parent: bY
              });
            if ("valid" === HY.status) return HY;
            "IU" !== HY.status || YY || (YY = {
              result: HY,
              ctx: bY
            }), bY.common.issues.length && lY.push(bY.common.issues)
          }
          if (YY) return QY.common.issues.push(...YY.ctx.common.issues), YY.result;
          const HY = lY.map((YY => new FY(YY)));
          return GY(QY, {
            code: oY.invalid_union,
            unionErrors: HY
          }), LY
        }
      }
      get options() {
        return this._def.options
      }
    }
    eQ.create = (YY, QY) => new eQ({
      options: YY,
      typeName: XQ.ZodUnion,
      ...WY(QY)
    });
    const DQ = YY => YY instanceof hQ ? DQ(YY.schema) : YY instanceof uQ ? DQ(YY.innerType()) : YY instanceof wQ ? [YY.value] : YY instanceof gQ ? YY.options : YY instanceof zQ ? VY.objectValues(YY.enum) : YY instanceof tQ ? DQ(YY._def.innerType) : YY instanceof yQ ? [void 0] : YY instanceof pQ ? [null] : YY instanceof OQ ? [void 0, ...DQ(YY.unwrap())] : YY instanceof WQ ? [null, ...DQ(YY.unwrap())] : YY instanceof IQ || YY instanceof nQ ? DQ(YY.unwrap()) : YY instanceof EQ ? DQ(YY._def.innerType) : [];
    class GQ extends tY {
      _parse(YY) {
        const {
          ctx: QY
        } = this._processInputParams(YY);
        if (QY.parsedType !== fY.object) return GY(QY, {
          code: oY.invalid_type,
          expected: fY.object,
          received: QY.parsedType
        }), LY;
        const bY = this.discriminator,
          lY = QY.data[bY],
          HY = this.optionsMap.get(lY);
        return HY ? QY.common.async ? HY._parseAsync({
          data: QY.data,
          path: QY.path,
          parent: QY
        }) : HY._parseSync({
          data: QY.data,
          path: QY.path,
          parent: QY
        }) : (GY(QY, {
          code: oY.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [bY]
        }), LY)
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
      static create(YY, QY, bY) {
        const lY = new Map;
        for (const HY of QY) {
          const QY = DQ(HY.shape[YY]);
          if (!QY.length) throw new Error(`A discriminator value for key \`${YY}\` could not be extracted from all schema options`);
          for (const bY of QY) {
            if (lY.has(bY)) throw new Error(`Discriminator property ${String(YY)} has duplicate value ${String(bY)}`);
            lY.set(bY, HY)
          }
        }
        return new GQ({
          typeName: XQ.ZodDiscriminatedUnion,
          discriminator: YY,
          options: QY,
          optionsMap: lY,
          ...WY(bY)
        })
      }
    }

    function AQ(YY, QY) {
      const bY = CY(YY),
        lY = CY(QY);
      if (YY === QY) return {
        valid: !0,
        data: YY
      };
      if (bY === fY.object && lY === fY.object) {
        const bY = VY.objectKeys(QY),
          lY = VY.objectKeys(YY).filter((YY => -1 !== bY.indexOf(YY))),
          HY = {
            ...YY,
            ...QY
          };
        for (const vY of lY) {
          const bY = AQ(YY[vY], QY[vY]);
          if (!bY.valid) return {
            valid: !1
          };
          HY[vY] = bY.data
        }
        return {
          valid: !0,
          data: HY
        }
      }
      if (bY === fY.array && lY === fY.array) {
        if (YY.length !== QY.length) return {
          valid: !1
        };
        const bY = [];
        for (let lY = 0; lY < YY.length; lY++) {
          const HY = AQ(YY[lY], QY[lY]);
          if (!HY.valid) return {
            valid: !1
          };
          bY.push(HY.data)
        }
        return {
          valid: !0,
          data: bY
        }
      }
      return bY === fY.date && lY === fY.date && +YY === +QY ? {
        valid: !0,
        data: YY
      } : {
        valid: !1
      }
    }
    class LQ extends tY {
      _parse(YY) {
        const {
          status: QY,
          ctx: bY
        } = this._processInputParams(YY), lY = (YY, lY) => {
          if (rY(YY) || rY(lY)) return LY;
          const HY = AQ(YY.value, lY.value);
          return HY.valid ? ((jY(YY) || jY(lY)) && QY.IU(), {
            status: QY.value,
            value: HY.data
          }) : (GY(bY, {
            code: oY.invalid_intersection_types
          }), LY)
        };
        return bY.common.async ? Promise.all([this._def.left._parseAsync({
          data: bY.data,
          path: bY.path,
          parent: bY
        }), this._def.right._parseAsync({
          data: bY.data,
          path: bY.path,
          parent: bY
        })]).then((YY => {
          let [QY, bY] = YY;
          return lY(QY, bY)
        })) : lY(this._def.left._parseSync({
          data: bY.data,
          path: bY.path,
          parent: bY
        }), this._def.right._parseSync({
          data: bY.data,
          path: bY.path,
          parent: bY
        }))
      }
    }
    LQ.create = (YY, QY, bY) => new LQ({
      left: YY,
      right: QY,
      typeName: XQ.ZodIntersection,
      ...WY(bY)
    });
    class mQ extends tY {
      _parse(YY) {
        const {
          status: QY,
          ctx: bY
        } = this._processInputParams(YY);
        if (bY.parsedType !== fY.array) return GY(bY, {
          code: oY.invalid_type,
          expected: fY.array,
          received: bY.parsedType
        }), LY;
        if (bY.data.length < this._def.items.length) return GY(bY, {
          code: oY.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), LY;
        !this._def.rest && bY.data.length > this._def.items.length && (GY(bY, {
          code: oY.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), QY.IU());
        const lY = [...bY.data].map(((YY, QY) => {
          const lY = this._def.items[QY] || this._def.rest;
          return lY ? lY._parse(new uY(bY, YY, bY.path, QY)) : null
        })).filter((YY => !!YY));
        return bY.common.async ? Promise.all(lY).then((YY => AY.mergeArray(QY, YY))) : AY.mergeArray(QY, lY)
      }
      get items() {
        return this._def.items
      }
      rest(YY) {
        return new mQ({
          ...this._def,
          rest: YY
        })
      }
    }
    mQ.create = (YY, QY) => {
      if (!Array.isArray(YY)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new mQ({
        items: YY,
        typeName: XQ.ZodTuple,
        rest: null,
        ...WY(QY)
      })
    };
    class PQ extends tY {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(YY) {
        const {
          status: QY,
          ctx: bY
        } = this._processInputParams(YY);
        if (bY.parsedType !== fY.object) return GY(bY, {
          code: oY.invalid_type,
          expected: fY.object,
          received: bY.parsedType
        }), LY;
        const lY = [],
          HY = this._def.keyType,
          vY = this._def.valueType;
        for (const qY in bY.data) lY.push({
          key: HY._parse(new uY(bY, qY, bY.path, qY)),
          value: vY._parse(new uY(bY, bY.data[qY], bY.path, qY)),
          alwaysSet: qY in bY.data
        });
        return bY.common.async ? AY.mergeObjectAsync(QY, lY) : AY.mergeObjectSync(QY, lY)
      }
      get element() {
        return this._def.valueType
      }
      static create(YY, QY, bY) {
        return new PQ(QY instanceof tY ? {
          keyType: YY,
          valueType: QY,
          typeName: XQ.ZodRecord,
          ...WY(bY)
        } : {
          keyType: bQ.create(),
          valueType: YY,
          typeName: XQ.ZodRecord,
          ...WY(QY)
        })
      }
    }
    class rQ extends tY {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(YY) {
        const {
          status: QY,
          ctx: bY
        } = this._processInputParams(YY);
        if (bY.parsedType !== fY.map) return GY(bY, {
          code: oY.invalid_type,
          expected: fY.map,
          received: bY.parsedType
        }), LY;
        const lY = this._def.keyType,
          HY = this._def.valueType,
          vY = [...bY.data.entries()].map(((YY, QY) => {
            let [vY, qY] = YY;
            return {
              key: lY._parse(new uY(bY, vY, bY.path, [QY, "key"])),
              value: HY._parse(new uY(bY, qY, bY.path, [QY, "value"]))
            }
          }));
        if (bY.common.async) {
          const YY = new Map;
          return Promise.resolve().then((async () => {
            for (const bY of vY) {
              const lY = await bY.key,
                HY = await bY.value;
              if ("aborted" === lY.status || "aborted" === HY.status) return LY;
              "IU" !== lY.status && "IU" !== HY.status || QY.IU(), YY.set(lY.value, HY.value)
            }
            return {
              status: QY.value,
              value: YY
            }
          }))
        } {
          const YY = new Map;
          for (const bY of vY) {
            const lY = bY.key,
              HY = bY.value;
            if ("aborted" === lY.status || "aborted" === HY.status) return LY;
            "IU" !== lY.status && "IU" !== HY.status || QY.IU(), YY.set(lY.value, HY.value)
          }
          return {
            status: QY.value,
            value: YY
          }
        }
      }
    }
    rQ.create = (YY, QY, bY) => new rQ({
      valueType: QY,
      keyType: YY,
      typeName: XQ.ZodMap,
      ...WY(bY)
    });
    class jQ extends tY {
      _parse(YY) {
        const {
          status: QY,
          ctx: bY
        } = this._processInputParams(YY);
        if (bY.parsedType !== fY.set) return GY(bY, {
          code: oY.invalid_type,
          expected: fY.set,
          received: bY.parsedType
        }), LY;
        const lY = this._def;
        null !== lY.minSize && bY.data.size < lY.minSize.value && (GY(bY, {
          code: oY.too_small,
          minimum: lY.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: lY.minSize.message
        }), QY.IU()), null !== lY.maxSize && bY.data.size > lY.maxSize.value && (GY(bY, {
          code: oY.too_big,
          maximum: lY.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: lY.maxSize.message
        }), QY.IU());
        const HY = this._def.valueType;

        function vY(YY) {
          const bY = new Set;
          for (const lY of YY) {
            if ("aborted" === lY.status) return LY;
            "IU" === lY.status && QY.IU(), bY.add(lY.value)
          }
          return {
            status: QY.value,
            value: bY
          }
        }
        const qY = [...bY.data.values()].map(((YY, QY) => HY._parse(new uY(bY, YY, bY.path, QY))));
        return bY.common.async ? Promise.all(qY).then((YY => vY(YY))) : vY(qY)
      }
      min(YY, QY) {
        return new jQ({
          ...this._def,
          minSize: {
            value: YY,
            message: gY.toString(QY)
          }
        })
      }
      max(YY, QY) {
        return new jQ({
          ...this._def,
          maxSize: {
            value: YY,
            message: gY.toString(QY)
          }
        })
      }
      size(YY, QY) {
        return this.min(YY, QY).max(YY, QY)
      }
      nonempty(YY) {
        return this.min(1, YY)
      }
    }
    jQ.create = (YY, QY) => new jQ({
      valueType: YY,
      minSize: null,
      maxSize: null,
      typeName: XQ.ZodSet,
      ...WY(QY)
    });
    class cQ extends tY {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(YY) {
        const {
          ctx: QY
        } = this._processInputParams(YY);
        if (QY.parsedType !== fY.function) return GY(QY, {
          code: oY.invalid_type,
          expected: fY.function,
          received: QY.parsedType
        }), LY;

        function bY(YY, bY) {
          return DY({
            data: YY,
            path: QY.path,
            errorMaps: [QY.common.contextualErrorMap, QY.schemaErrorMap, eY(), xY].filter((YY => !!YY)),
            issueData: {
              code: oY.invalid_arguments,
              argumentsError: bY
            }
          })
        }

        function lY(YY, bY) {
          return DY({
            data: YY,
            path: QY.path,
            errorMaps: [QY.common.contextualErrorMap, QY.schemaErrorMap, eY(), xY].filter((YY => !!YY)),
            issueData: {
              code: oY.invalid_return_type,
              returnTypeError: bY
            }
          })
        }
        const HY = {
            errorMap: QY.common.contextualErrorMap
          },
          vY = QY.data;
        if (this._def.returns instanceof iQ) {
          const YY = this;
          return PY((async function() {
            for (var QY = arguments.length, qY = new Array(QY), BY = 0; BY < QY; BY++) qY[BY] = arguments[BY];
            const VY = new FY([]),
              yY = await YY._def.args.parseAsync(qY, HY).catch((YY => {
                throw VY.addIssue(bY(qY, YY)), VY
              })),
              pY = await Reflect.apply(vY, this, yY);
            return await YY._def.returns._def.type.parseAsync(pY, HY).catch((YY => {
              throw VY.addIssue(lY(pY, YY)), VY
            }))
          }))
        } {
          const YY = this;
          return PY((function() {
            for (var QY = arguments.length, qY = new Array(QY), BY = 0; BY < QY; BY++) qY[BY] = arguments[BY];
            const VY = YY._def.args.safeParse(qY, HY);
            if (!VY.success) throw new FY([bY(qY, VY.error)]);
            const yY = Reflect.apply(vY, this, VY.data),
              pY = YY._def.returns.safeParse(yY, HY);
            if (!pY.success) throw new FY([lY(yY, pY.error)]);
            return pY.data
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
        for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
        return new cQ({
          ...this._def,
          args: mQ.create(QY).rest(fQ.create())
        })
      }
      returns(YY) {
        return new cQ({
          ...this._def,
          returns: YY
        })
      }
      implement(YY) {
        return this.parse(YY)
      }
      strictImplement(YY) {
        return this.parse(YY)
      }
      static create(YY, QY, bY) {
        return new cQ({
          args: YY || mQ.create([]).rest(fQ.create()),
          returns: QY || fQ.create(),
          typeName: XQ.ZodFunction,
          ...WY(bY)
        })
      }
    }
    class hQ extends tY {
      get schema() {
        return this._def.getter()
      }
      _parse(YY) {
        const {
          ctx: QY
        } = this._processInputParams(YY);
        return this._def.getter()._parse({
          data: QY.data,
          path: QY.path,
          parent: QY
        })
      }
    }
    hQ.create = (YY, QY) => new hQ({
      getter: YY,
      typeName: XQ.ZodLazy,
      ...WY(QY)
    });
    class wQ extends tY {
      _parse(YY) {
        if (YY.data !== this._def.value) {
          const QY = this._getOrReturnCtx(YY);
          return GY(QY, {
            received: QY.data,
            code: oY.invalid_literal,
            expected: this._def.value
          }), LY
        }
        return {
          status: "valid",
          value: YY.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function dQ(YY, QY) {
      return new gQ({
        values: YY,
        typeName: XQ.ZodEnum,
        ...WY(QY)
      })
    }
    wQ.create = (YY, QY) => new wQ({
      value: YY,
      typeName: XQ.ZodLiteral,
      ...WY(QY)
    });
    class gQ extends tY {
      constructor() {
        super(...arguments), zY.set(this, void 0)
      }
      _parse(YY) {
        if ("string" !== typeof YY.data) {
          const QY = this._getOrReturnCtx(YY),
            bY = this._def.values;
          return GY(QY, {
            expected: VY.joinValues(bY),
            received: QY.parsedType,
            code: oY.invalid_type
          }), LY
        }
        if (wY(this, zY) || dY(this, zY, new Set(this._def.values)), !wY(this, zY).has(YY.data)) {
          const QY = this._getOrReturnCtx(YY),
            bY = this._def.values;
          return GY(QY, {
            received: QY.data,
            code: oY.invalid_enum_value,
            options: bY
          }), LY
        }
        return PY(YY.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const YY = {};
        for (const QY of this._def.values) YY[QY] = QY;
        return YY
      }
      get Values() {
        const YY = {};
        for (const QY of this._def.values) YY[QY] = QY;
        return YY
      }
      get Enum() {
        const YY = {};
        for (const QY of this._def.values) YY[QY] = QY;
        return YY
      }
      extract(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return gQ.create(YY, {
          ...this._def,
          ...QY
        })
      }
      exclude(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return gQ.create(this.options.filter((QY => !YY.includes(QY))), {
          ...this._def,
          ...QY
        })
      }
    }
    zY = new WeakMap, gQ.create = dQ;
    class zQ extends tY {
      constructor() {
        super(...arguments), iY.set(this, void 0)
      }
      _parse(YY) {
        const QY = VY.getValidEnumValues(this._def.values),
          bY = this._getOrReturnCtx(YY);
        if (bY.parsedType !== fY.string && bY.parsedType !== fY.number) {
          const YY = VY.objectValues(QY);
          return GY(bY, {
            expected: VY.joinValues(YY),
            received: bY.parsedType,
            code: oY.invalid_type
          }), LY
        }
        if (wY(this, iY) || dY(this, iY, new Set(VY.getValidEnumValues(this._def.values))), !wY(this, iY).has(YY.data)) {
          const YY = VY.objectValues(QY);
          return GY(bY, {
            received: bY.data,
            code: oY.invalid_enum_value,
            options: YY
          }), LY
        }
        return PY(YY.data)
      }
      get enum() {
        return this._def.values
      }
    }
    iY = new WeakMap, zQ.create = (YY, QY) => new zQ({
      values: YY,
      typeName: XQ.ZodNativeEnum,
      ...WY(QY)
    });
    class iQ extends tY {
      unwrap() {
        return this._def.type
      }
      _parse(YY) {
        const {
          ctx: QY
        } = this._processInputParams(YY);
        if (QY.parsedType !== fY.promise && !1 === QY.common.async) return GY(QY, {
          code: oY.invalid_type,
          expected: fY.promise,
          received: QY.parsedType
        }), LY;
        const bY = QY.parsedType === fY.promise ? QY.data : Promise.resolve(QY.data);
        return PY(bY.then((YY => this._def.type.parseAsync(YY, {
          path: QY.path,
          errorMap: QY.common.contextualErrorMap
        }))))
      }
    }
    iQ.create = (YY, QY) => new iQ({
      type: YY,
      typeName: XQ.ZodPromise,
      ...WY(QY)
    });
    class uQ extends tY {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === XQ.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(YY) {
        const {
          status: QY,
          ctx: bY
        } = this._processInputParams(YY), lY = this._def.effect || null, HY = {
          addIssue: YY => {
            GY(bY, YY), YY.fatal ? QY.abort() : QY.IU()
          },
          get path() {
            return bY.path
          }
        };
        if (HY.addIssue = HY.addIssue.bind(HY), "preprocess" === lY.type) {
          const YY = lY.transform(bY.data, HY);
          if (bY.common.async) return Promise.resolve(YY).then((async YY => {
            if ("aborted" === QY.value) return LY;
            const lY = await this._def.schema._parseAsync({
              data: YY,
              path: bY.path,
              parent: bY
            });
            return "aborted" === lY.status ? LY : "IU" === lY.status || "IU" === QY.value ? mY(lY.value) : lY
          }));
          {
            if ("aborted" === QY.value) return LY;
            const lY = this._def.schema._parseSync({
              data: YY,
              path: bY.path,
              parent: bY
            });
            return "aborted" === lY.status ? LY : "IU" === lY.status || "IU" === QY.value ? mY(lY.value) : lY
          }
        }
        if ("refinement" === lY.type) {
          const YY = YY => {
            const QY = lY.refinement(YY, HY);
            if (bY.common.async) return Promise.resolve(QY);
            if (QY instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return YY
          };
          if (!1 === bY.common.async) {
            const lY = this._def.schema._parseSync({
              data: bY.data,
              path: bY.path,
              parent: bY
            });
            return "aborted" === lY.status ? LY : ("IU" === lY.status && QY.IU(), YY(lY.value), {
              status: QY.value,
              value: lY.value
            })
          }
          return this._def.schema._parseAsync({
            data: bY.data,
            path: bY.path,
            parent: bY
          }).then((bY => "aborted" === bY.status ? LY : ("IU" === bY.status && QY.IU(), YY(bY.value).then((() => ({
            status: QY.value,
            value: bY.value
          }))))))
        }
        if ("transform" === lY.type) {
          if (!1 === bY.common.async) {
            const YY = this._def.schema._parseSync({
              data: bY.data,
              path: bY.path,
              parent: bY
            });
            if (!cY(YY)) return YY;
            const vY = lY.transform(YY.value, HY);
            if (vY instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: QY.value,
              value: vY
            }
          }
          return this._def.schema._parseAsync({
            data: bY.data,
            path: bY.path,
            parent: bY
          }).then((YY => cY(YY) ? Promise.resolve(lY.transform(YY.value, HY)).then((YY => ({
            status: QY.value,
            value: YY
          }))) : YY))
        }
        VY.assertNever(lY)
      }
    }
    uQ.create = (YY, QY, bY) => new uQ({
      schema: YY,
      typeName: XQ.ZodEffects,
      effect: QY,
      ...WY(bY)
    }), uQ.createWithPreprocess = (YY, QY, bY) => new uQ({
      schema: QY,
      effect: {
        type: "preprocess",
        transform: YY
      },
      typeName: XQ.ZodEffects,
      ...WY(bY)
    });
    class OQ extends tY {
      _parse(YY) {
        return this._getType(YY) === fY.undefined ? PY(void 0) : this._def.innerType._parse(YY)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    OQ.create = (YY, QY) => new OQ({
      innerType: YY,
      typeName: XQ.ZodOptional,
      ...WY(QY)
    });
    class WQ extends tY {
      _parse(YY) {
        return this._getType(YY) === fY.null ? PY(null) : this._def.innerType._parse(YY)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    WQ.create = (YY, QY) => new WQ({
      innerType: YY,
      typeName: XQ.ZodNullable,
      ...WY(QY)
    });
    class tQ extends tY {
      _parse(YY) {
        const {
          ctx: QY
        } = this._processInputParams(YY);
        let bY = QY.data;
        return QY.parsedType === fY.undefined && (bY = this._def.defaultValue()), this._def.innerType._parse({
          data: bY,
          path: QY.path,
          parent: QY
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    tQ.create = (YY, QY) => new tQ({
      innerType: YY,
      typeName: XQ.ZodDefault,
      defaultValue: "function" === typeof QY.default ? QY.default : () => QY.default,
      ...WY(QY)
    });
    class EQ extends tY {
      _parse(YY) {
        const {
          ctx: QY
        } = this._processInputParams(YY), bY = {
          ...QY,
          common: {
            ...QY.common,
            issues: []
          }
        }, lY = this._def.innerType._parse({
          data: bY.data,
          path: bY.path,
          parent: {
            ...bY
          }
        });
        return hY(lY) ? lY.then((YY => ({
          status: "valid",
          value: "valid" === YY.status ? YY.value : this._def.catchValue({
            get error() {
              return new FY(bY.common.issues)
            },
            input: bY.data
          })
        }))) : {
          status: "valid",
          value: "valid" === lY.status ? lY.value : this._def.catchValue({
            get error() {
              return new FY(bY.common.issues)
            },
            input: bY.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    EQ.create = (YY, QY) => new EQ({
      innerType: YY,
      typeName: XQ.ZodCatch,
      catchValue: "function" === typeof QY.catch ? QY.catch : () => QY.catch,
      ...WY(QY)
    });
    class UQ extends tY {
      _parse(YY) {
        if (this._getType(YY) !== fY.nan) {
          const QY = this._getOrReturnCtx(YY);
          return GY(QY, {
            code: oY.invalid_type,
            expected: fY.nan,
            received: QY.parsedType
          }), LY
        }
        return {
          status: "valid",
          value: YY.data
        }
      }
    }
    UQ.create = YY => new UQ({
      typeName: XQ.ZodNaN,
      ...WY(YY)
    });
    const NQ = Symbol("zod_brand");
    class IQ extends tY {
      _parse(YY) {
        const {
          ctx: QY
        } = this._processInputParams(YY), bY = QY.data;
        return this._def.type._parse({
          data: bY,
          path: QY.path,
          parent: QY
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class sQ extends tY {
      _parse(YY) {
        const {
          status: QY,
          ctx: bY
        } = this._processInputParams(YY);
        if (bY.common.async) {
          return (async () => {
            const YY = await this._def.in._parseAsync({
              data: bY.data,
              path: bY.path,
              parent: bY
            });
            return "aborted" === YY.status ? LY : "IU" === YY.status ? (QY.IU(), mY(YY.value)) : this._def.out._parseAsync({
              data: YY.value,
              path: bY.path,
              parent: bY
            })
          })()
        } {
          const YY = this._def.in._parseSync({
            data: bY.data,
            path: bY.path,
            parent: bY
          });
          return "aborted" === YY.status ? LY : "IU" === YY.status ? (QY.IU(), {
            status: "IU",
            value: YY.value
          }) : this._def.out._parseSync({
            data: YY.value,
            path: bY.path,
            parent: bY
          })
        }
      }
      static create(YY, QY) {
        return new sQ({
          in: YY,
          out: QY,
          typeName: XQ.ZodPipeline
        })
      }
    }
    class nQ extends tY {
      _parse(YY) {
        const QY = this._def.innerType._parse(YY),
          bY = YY => (cY(YY) && (YY.value = Object.freeze(YY.value)), YY);
        return hY(QY) ? QY.then((YY => bY(YY))) : bY(QY)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function MQ(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        bY = arguments.length > 2 ? arguments[2] : void 0;
      return YY ? ZQ.create().superRefine(((lY, HY) => {
        var vY, qY;
        if (!YY(lY)) {
          const YY = "function" === typeof QY ? QY(lY) : "string" === typeof QY ? {
              message: QY
            } : QY,
            BY = null === (qY = null !== (vY = YY.fatal) && void 0 !== vY ? vY : bY) || void 0 === qY || qY,
            VY = "string" === typeof YY ? {
              message: YY
            } : YY;
          HY.addIssue({
            code: "custom",
            ...VY,
            fatal: BY
          })
        }
      })) : ZQ.create()
    }
    nQ.create = (YY, QY) => new nQ({
      innerType: YY,
      typeName: XQ.ZodReadonly,
      ...WY(QY)
    });
    const aQ = {
      object: KQ.lazycreate
    };
    var XQ;
    ! function(YY) {
      YY.ZodString = "ZodString", YY.ZodNumber = "ZodNumber", YY.ZodNaN = "ZodNaN", YY.ZodBigInt = "ZodBigInt", YY.ZodBoolean = "ZodBoolean", YY.ZodDate = "ZodDate", YY.ZodSymbol = "ZodSymbol", YY.ZodUndefined = "ZodUndefined", YY.ZodNull = "ZodNull", YY.ZodAny = "ZodAny", YY.ZodUnknown = "ZodUnknown", YY.ZodNever = "ZodNever", YY.ZodVoid = "ZodVoid", YY.ZodArray = "ZodArray", YY.ZodObject = "ZodObject", YY.ZodUnion = "ZodUnion", YY.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", YY.ZodIntersection = "ZodIntersection", YY.ZodTuple = "ZodTuple", YY.ZodRecord = "ZodRecord", YY.ZodMap = "ZodMap", YY.ZodSet = "ZodSet", YY.ZodFunction = "ZodFunction", YY.ZodLazy = "ZodLazy", YY.ZodLiteral = "ZodLiteral", YY.ZodEnum = "ZodEnum", YY.ZodEffects = "ZodEffects", YY.ZodNativeEnum = "ZodNativeEnum", YY.ZodOptional = "ZodOptional", YY.ZodNullable = "ZodNullable", YY.ZodDefault = "ZodDefault", YY.ZodCatch = "ZodCatch", YY.ZodPromise = "ZodPromise", YY.ZodBranded = "ZodBranded", YY.ZodPipeline = "ZodPipeline", YY.ZodReadonly = "ZodReadonly"
    }(XQ || (XQ = {}));
    const TQ = bQ.create,
      RQ = HQ.create,
      SQ = UQ.create,
      JQ = vQ.create,
      kQ = qQ.create,
      Yb = BQ.create,
      Qb = VQ.create,
      bb = yQ.create,
      lb = pQ.create,
      Hb = ZQ.create,
      vb = fQ.create,
      qb = CQ.create,
      Bb = oQ.create,
      Vb = FQ.create,
      yb = KQ.create,
      pb = KQ.strictCreate,
      Zb = eQ.create,
      fb = GQ.create,
      Cb = LQ.create,
      ob = mQ.create,
      Fb = PQ.create,
      xb = rQ.create,
      Kb = jQ.create,
      eb = cQ.create,
      Db = hQ.create,
      Gb = wQ.create,
      Ab = gQ.create,
      Lb = zQ.create,
      mb = iQ.create,
      Pb = uQ.create,
      rb = OQ.create,
      jb = WQ.create,
      cb = uQ.createWithPreprocess,
      hb = sQ.create,
      wb = {
        string: YY => bQ.create({
          ...YY,
          coerce: !0
        }),
        number: YY => HQ.create({
          ...YY,
          coerce: !0
        }),
        boolean: YY => qQ.create({
          ...YY,
          coerce: !0
        }),
        bigint: YY => vQ.create({
          ...YY,
          coerce: !0
        }),
        date: YY => BQ.create({
          ...YY,
          coerce: !0
        })
      },
      db = LY;
    var gb, zb = Object.freeze({
        __proto__: null,
        defaultErrorMap: xY,
        setErrorMap: function(YY) {
          KY = YY
        },
        getErrorMap: eY,
        makeIssue: DY,
        EMPTY_PATH: [],
        addIssueToContext: GY,
        ParseStatus: AY,
        INVALID: LY,
        DIRTY: mY,
        OK: PY,
        isAborted: rY,
        isDirty: jY,
        isValid: cY,
        isAsync: hY,
        get util() {
          return VY
        },
        get objectUtil() {
          return yY
        },
        ZodParsedType: fY,
        getParsedType: CY,
        ZodType: tY,
        datetimeRegex: YQ,
        ZodString: bQ,
        ZodNumber: HQ,
        ZodBigInt: vQ,
        ZodBoolean: qQ,
        ZodDate: BQ,
        ZodSymbol: VQ,
        ZodUndefined: yQ,
        ZodNull: pQ,
        ZodAny: ZQ,
        ZodUnknown: fQ,
        ZodNever: CQ,
        ZodVoid: oQ,
        ZodArray: FQ,
        ZodObject: KQ,
        ZodUnion: eQ,
        ZodDiscriminatedUnion: GQ,
        ZodIntersection: LQ,
        ZodTuple: mQ,
        ZodRecord: PQ,
        ZodMap: rQ,
        ZodSet: jQ,
        ZodFunction: cQ,
        ZodLazy: hQ,
        ZodLiteral: wQ,
        ZodEnum: gQ,
        ZodNativeEnum: zQ,
        ZodPromise: iQ,
        ZodEffects: uQ,
        ZodTransformer: uQ,
        ZodOptional: OQ,
        ZodNullable: WQ,
        ZodDefault: tQ,
        ZodCatch: EQ,
        ZodNaN: UQ,
        BRAND: NQ,
        ZodBranded: IQ,
        ZodPipeline: sQ,
        ZodReadonly: nQ,
        custom: MQ,
        Schema: tY,
        ZodSchema: tY,
        late: aQ,
        get ZodFirstPartyTypeKind() {
          return XQ
        },
        coerce: wb,
        any: Hb,
        array: Vb,
        bigint: JQ,
        boolean: kQ,
        date: Yb,
        discriminatedUnion: fb,
        effect: Pb,
        enum: Ab,
        function: eb,
        instanceof: function(YY) {
          return MQ((QY => QY instanceof YY), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${YY.name}`
          })
        },
        intersection: Cb,
        lazy: Db,
        literal: Gb,
        map: xb,
        nan: SQ,
        nativeEnum: Lb,
        never: qb,
        null: lb,
        nullable: jb,
        number: RQ,
        object: yb,
        oboolean: () => kQ().optional(),
        onumber: () => RQ().optional(),
        optional: rb,
        ostring: () => TQ().optional(),
        pipeline: hb,
        preprocess: cb,
        promise: mb,
        record: Fb,
        set: Kb,
        strictObject: pb,
        string: TQ,
        symbol: Qb,
        transformer: Pb,
        tuple: ob,
        undefined: bb,
        union: Zb,
        unknown: vb,
        void: Bb,
        NEVER: db,
        ZodIssueCode: oY,
        quotelessJson: YY => JSON.stringify(YY, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: FY
      }),
      ib = {
        exports: {}
      };
    var ub = (gb || (gb = 1, function(YY) {
        var QY = function(YY) {
          var bY = 1e7,
            lY = 9007199254740992,
            HY = fY(lY),
            vY = "0123456789abcdefghijklmnopqrstuvwxyz",
            qY = "function" === typeof BigInt;

          function BY(YY, QY, bY, lY) {
            return "undefined" === typeof YY ? BY[0] : "undefined" === typeof QY || 10 === +QY && !bY ? SY(YY) : MY(YY, QY, bY, lY)
          }

          function VY(YY, QY) {
            this.value = YY, this.sign = QY, this.isSmall = !1
          }

          function yY(YY) {
            this.value = YY, this.sign = YY < 0, this.isSmall = !0
          }

          function pY(YY) {
            this.value = YY
          }

          function ZY(YY) {
            return -lY < YY && YY < lY
          }

          function fY(YY) {
            return YY < 1e7 ? [YY] : YY < 1e14 ? [YY % 1e7, Math.floor(YY / 1e7)] : [YY % 1e7, Math.floor(YY / 1e7) % 1e7, Math.floor(YY / 1e14)]
          }

          function CY(YY) {
            oY(YY);
            var QY = YY.length;
            if (QY < 4 && dY(YY, HY) < 0) switch (QY) {
              case 0:
                return 0;
              case 1:
                return YY[0];
              case 2:
                return YY[0] + YY[1] * bY;
              default:
                return YY[0] + (YY[1] + YY[2] * bY) * bY
            }
            return YY
          }

          function oY(YY) {
            for (var QY = YY.length; 0 === YY[--QY];);
            YY.length = QY + 1
          }

          function FY(YY) {
            for (var QY = new Array(YY), bY = -1; ++bY < YY;) QY[bY] = 0;
            return QY
          }

          function xY(YY) {
            return YY > 0 ? Math.floor(YY) : Math.ceil(YY)
          }

          function KY(YY, QY) {
            var lY, HY, vY = YY.length,
              qY = QY.length,
              BY = new Array(vY),
              VY = 0,
              yY = bY;
            for (HY = 0; HY < qY; HY++) VY = (lY = YY[HY] + QY[HY] + VY) >= yY ? 1 : 0, BY[HY] = lY - VY * yY;
            for (; HY < vY;) VY = (lY = YY[HY] + VY) === yY ? 1 : 0, BY[HY++] = lY - VY * yY;
            return VY > 0 && BY.push(VY), BY
          }

          function eY(YY, QY) {
            return YY.length >= QY.length ? KY(YY, QY) : KY(QY, YY)
          }

          function DY(YY, QY) {
            var lY, HY, vY = YY.length,
              qY = new Array(vY),
              BY = bY;
            for (HY = 0; HY < vY; HY++) lY = YY[HY] - BY + QY, QY = Math.floor(lY / BY), qY[HY] = lY - QY * BY, QY += 1;
            for (; QY > 0;) qY[HY++] = QY % BY, QY = Math.floor(QY / BY);
            return qY
          }

          function GY(YY, QY) {
            var lY, HY, vY = YY.length,
              qY = QY.length,
              BY = new Array(vY),
              VY = 0,
              yY = bY;
            for (lY = 0; lY < qY; lY++)(HY = YY[lY] - VY - QY[lY]) < 0 ? (HY += yY, VY = 1) : VY = 0, BY[lY] = HY;
            for (lY = qY; lY < vY; lY++) {
              if (!((HY = YY[lY] - VY) < 0)) {
                BY[lY++] = HY;
                break
              }
              HY += yY, BY[lY] = HY
            }
            for (; lY < vY; lY++) BY[lY] = YY[lY];
            return oY(BY), BY
          }

          function AY(YY, QY, lY) {
            var HY, vY, qY = YY.length,
              BY = new Array(qY),
              pY = -QY,
              ZY = bY;
            for (HY = 0; HY < qY; HY++) vY = YY[HY] + pY, pY = Math.floor(vY / ZY), vY %= ZY, BY[HY] = vY < 0 ? vY + ZY : vY;
            return "number" === typeof(BY = CY(BY)) ? (lY && (BY = -BY), new yY(BY)) : new VY(BY, lY)
          }

          function LY(YY, QY) {
            var lY, HY, vY, qY, BY = YY.length,
              VY = QY.length,
              yY = FY(BY + VY),
              pY = bY;
            for (vY = 0; vY < BY; ++vY) {
              qY = YY[vY];
              for (var ZY = 0; ZY < VY; ++ZY) lY = qY * QY[ZY] + yY[vY + ZY], HY = Math.floor(lY / pY), yY[vY + ZY] = lY - HY * pY, yY[vY + ZY + 1] += HY
            }
            return oY(yY), yY
          }

          function mY(YY, QY) {
            var lY, HY, vY = YY.length,
              qY = new Array(vY),
              BY = bY,
              VY = 0;
            for (HY = 0; HY < vY; HY++) lY = YY[HY] * QY + VY, VY = Math.floor(lY / BY), qY[HY] = lY - VY * BY;
            for (; VY > 0;) qY[HY++] = VY % BY, VY = Math.floor(VY / BY);
            return qY
          }

          function PY(YY, QY) {
            for (var bY = []; QY-- > 0;) bY.push(0);
            return bY.concat(YY)
          }

          function rY(YY, QY) {
            var bY = Math.max(YY.length, QY.length);
            if (bY <= 30) return LY(YY, QY);
            bY = Math.ceil(bY / 2);
            var lY = YY.slice(bY),
              HY = YY.slice(0, bY),
              vY = QY.slice(bY),
              qY = QY.slice(0, bY),
              BY = rY(HY, qY),
              VY = rY(lY, vY),
              yY = rY(eY(HY, lY), eY(qY, vY)),
              pY = eY(eY(BY, PY(GY(GY(yY, BY), VY), bY)), PY(VY, 2 * bY));
            return oY(pY), pY
          }

          function jY(YY, QY, lY) {
            return new VY(YY < bY ? mY(QY, YY) : LY(QY, fY(YY)), lY)
          }

          function cY(YY) {
            var QY, lY, HY, vY, qY = YY.length,
              BY = FY(qY + qY),
              VY = bY;
            for (HY = 0; HY < qY; HY++) {
              lY = 0 - (vY = YY[HY]) * vY;
              for (var yY = HY; yY < qY; yY++) QY = vY * YY[yY] * 2 + BY[HY + yY] + lY, lY = Math.floor(QY / VY), BY[HY + yY] = QY - lY * VY;
              BY[HY + qY] = lY
            }
            return oY(BY), BY
          }

          function hY(YY, QY) {
            var lY, HY, vY, qY, BY = YY.length,
              VY = FY(BY),
              yY = bY;
            for (vY = 0, lY = BY - 1; lY >= 0; --lY) vY = (qY = vY * yY + YY[lY]) - (HY = xY(qY / QY)) * QY, VY[lY] = 0 | HY;
            return [VY, 0 | vY]
          }

          function wY(YY, QY) {
            var lY, HY = SY(QY);
            if (qY) return [new pY(YY.value / HY.value), new pY(YY.value % HY.value)];
            var vY, ZY = YY.value,
              KY = HY.value;
            if (0 === KY) throw new Error("Cannot divide by zero");
            if (YY.isSmall) return HY.isSmall ? [new yY(xY(ZY / KY)), new yY(ZY % KY)] : [BY[0], YY];
            if (HY.isSmall) {
              if (1 === KY) return [YY, BY[0]];
              if (-1 == KY) return [YY.bC(), BY[0]];
              var eY = Math.abs(KY);
              if (eY < bY) {
                vY = CY((lY = hY(ZY, eY))[0]);
                var DY = lY[1];
                return YY.sign && (DY = -DY), "number" === typeof vY ? (YY.sign !== HY.sign && (vY = -vY), [new yY(vY), new yY(DY)]) : [new VY(vY, YY.sign !== HY.sign), new yY(DY)]
              }
              KY = fY(eY)
            }
            var AY = dY(ZY, KY);
            if (-1 === AY) return [BY[0], YY];
            if (0 === AY) return [BY[YY.sign === HY.sign ? 1 : -1], BY[0]];
            lY = ZY.length + KY.length <= 200 ? function(YY, QY) {
              var lY, HY, vY, qY, BY, VY, yY, pY = YY.length,
                ZY = QY.length,
                fY = bY,
                oY = FY(QY.length),
                xY = QY[ZY - 1],
                KY = Math.ceil(fY / (2 * xY)),
                eY = mY(YY, KY),
                DY = mY(QY, KY);
              for (eY.length <= pY && eY.push(0), DY.push(0), xY = DY[ZY - 1], HY = pY - ZY; HY >= 0; HY--) {
                for (lY = fY - 1, eY[HY + ZY] !== xY && (lY = Math.floor((eY[HY + ZY] * fY + eY[HY + ZY - 1]) / xY)), vY = 0, qY = 0, VY = DY.length, BY = 0; BY < VY; BY++) vY += lY * DY[BY], yY = Math.floor(vY / fY), qY += eY[HY + BY] - (vY - yY * fY), vY = yY, qY < 0 ? (eY[HY + BY] = qY + fY, qY = -1) : (eY[HY + BY] = qY, qY = 0);
                for (; 0 !== qY;) {
                  for (lY -= 1, vY = 0, BY = 0; BY < VY; BY++)(vY += eY[HY + BY] - fY + DY[BY]) < 0 ? (eY[HY + BY] = vY + fY, vY = 0) : (eY[HY + BY] = vY, vY = 1);
                  qY += vY
                }
                oY[HY] = lY
              }
              return eY = hY(eY, KY)[0], [CY(oY), CY(eY)]
            }(ZY, KY) : function(YY, QY) {
              for (var lY, HY, vY, qY, BY, VY = YY.length, yY = QY.length, pY = [], ZY = [], fY = bY; VY;)
                if (ZY.unshift(YY[--VY]), oY(ZY), dY(ZY, QY) < 0) pY.push(0);
                else {
                  vY = ZY[(HY = ZY.length) - 1] * fY + ZY[HY - 2], qY = QY[yY - 1] * fY + QY[yY - 2], HY > yY && (vY = (vY + 1) * fY), lY = Math.ceil(vY / qY);
                  do {
                    if (dY(BY = mY(QY, lY), ZY) <= 0) break;
                    lY--
                  } while (lY);
                  pY.push(lY), ZY = GY(ZY, BY)
                } return pY.reverse(), [CY(pY), CY(ZY)]
            }(ZY, KY), vY = lY[0];
            var LY = YY.sign !== HY.sign,
              PY = lY[1],
              rY = YY.sign;
            return "number" === typeof vY ? (LY && (vY = -vY), vY = new yY(vY)) : vY = new VY(vY, LY), "number" === typeof PY ? (rY && (PY = -PY), PY = new yY(PY)) : PY = new VY(PY, rY), [vY, PY]
          }

          function dY(YY, QY) {
            if (YY.length !== QY.length) return YY.length > QY.length ? 1 : -1;
            for (var bY = YY.length - 1; bY >= 0; bY--)
              if (YY[bY] !== QY[bY]) return YY[bY] > QY[bY] ? 1 : -1;
            return 0
          }

          function gY(YY) {
            var QY = YY.abs();
            return !QY.isUnit() && (!!(QY.equals(2) || QY.equals(3) || QY.equals(5)) || !(QY.isEven() || QY.isDivisibleBy(3) || QY.isDivisibleBy(5)) && (!!QY.lesser(49) || void 0))
          }

          function zY(YY, bY) {
            for (var lY, HY, vY, qY = YY.prev(), BY = qY, VY = 0; BY.isEven();) BY = BY.divide(2), VY++;
            YY: for (HY = 0; HY < bY.length; HY++)
              if (!YY.lesser(bY[HY]) && !(vY = QY(bY[HY]).modPow(BY, YY)).isUnit() && !vY.equals(qY)) {
                for (lY = VY - 1; 0 != lY; lY--) {
                  if ((vY = vY.square().mod(YY)).isUnit()) return !1;
                  if (vY.equals(qY)) continue YY
                }
                return !1
              }
            return !0
          }
          VY.prototype = Object.create(BY.prototype), yY.prototype = Object.create(BY.prototype), pY.prototype = Object.create(BY.prototype), VY.prototype.add = function(YY) {
            var QY = SY(YY);
            if (this.sign !== QY.sign) return this.subtract(QY.bC());
            var bY = this.value,
              lY = QY.value;
            return QY.isSmall ? new VY(DY(bY, Math.abs(lY)), this.sign) : new VY(eY(bY, lY), this.sign)
          }, VY.prototype.plus = VY.prototype.add, yY.prototype.add = function(YY) {
            var QY = SY(YY),
              bY = this.value;
            if (bY < 0 !== QY.sign) return this.subtract(QY.bC());
            var lY = QY.value;
            if (QY.isSmall) {
              if (ZY(bY + lY)) return new yY(bY + lY);
              lY = fY(Math.abs(lY))
            }
            return new VY(DY(lY, Math.abs(bY)), bY < 0)
          }, yY.prototype.plus = yY.prototype.add, pY.prototype.add = function(YY) {
            return new pY(this.value + SY(YY).value)
          }, pY.prototype.plus = pY.prototype.add, VY.prototype.subtract = function(YY) {
            var QY = SY(YY);
            if (this.sign !== QY.sign) return this.add(QY.bC());
            var bY = this.value,
              lY = QY.value;
            return QY.isSmall ? AY(bY, Math.abs(lY), this.sign) : function(YY, QY, bY) {
              var lY;
              return dY(YY, QY) >= 0 ? lY = GY(YY, QY) : (lY = GY(QY, YY), bY = !bY), "number" === typeof(lY = CY(lY)) ? (bY && (lY = -lY), new yY(lY)) : new VY(lY, bY)
            }(bY, lY, this.sign)
          }, VY.prototype.minus = VY.prototype.subtract, yY.prototype.subtract = function(YY) {
            var QY = SY(YY),
              bY = this.value;
            if (bY < 0 !== QY.sign) return this.add(QY.bC());
            var lY = QY.value;
            return QY.isSmall ? new yY(bY - lY) : AY(lY, Math.abs(bY), bY >= 0)
          }, yY.prototype.minus = yY.prototype.subtract, pY.prototype.subtract = function(YY) {
            return new pY(this.value - SY(YY).value)
          }, pY.prototype.minus = pY.prototype.subtract, VY.prototype.bC = function() {
            return new VY(this.value, !this.sign)
          }, yY.prototype.bC = function() {
            var YY = this.sign,
              QY = new yY(-this.value);
            return QY.sign = !YY, QY
          }, pY.prototype.bC = function() {
            return new pY(-this.value)
          }, VY.prototype.abs = function() {
            return new VY(this.value, !1)
          }, yY.prototype.abs = function() {
            return new yY(Math.abs(this.value))
          }, pY.prototype.abs = function() {
            return new pY(this.value >= 0 ? this.value : -this.value)
          }, VY.prototype.multiply = function(YY) {
            var QY, lY, HY, vY = SY(YY),
              qY = this.value,
              yY = vY.value,
              pY = this.sign !== vY.sign;
            if (vY.isSmall) {
              if (0 === yY) return BY[0];
              if (1 === yY) return this;
              if (-1 === yY) return this.bC();
              if ((QY = Math.abs(yY)) < bY) return new VY(mY(qY, QY), pY);
              yY = fY(QY)
            }
            return lY = qY.length, HY = yY.length, new VY(-.012 * lY - .012 * HY + 15e-6 * lY * HY > 0 ? rY(qY, yY) : LY(qY, yY), pY)
          }, VY.prototype.times = VY.prototype.multiply, yY.prototype._multiplyBySmall = function(YY) {
            return ZY(YY.value * this.value) ? new yY(YY.value * this.value) : jY(Math.abs(YY.value), fY(Math.abs(this.value)), this.sign !== YY.sign)
          }, VY.prototype._multiplyBySmall = function(YY) {
            return 0 === YY.value ? BY[0] : 1 === YY.value ? this : -1 === YY.value ? this.bC() : jY(Math.abs(YY.value), this.value, this.sign !== YY.sign)
          }, yY.prototype.multiply = function(YY) {
            return SY(YY)._multiplyBySmall(this)
          }, yY.prototype.times = yY.prototype.multiply, pY.prototype.multiply = function(YY) {
            return new pY(this.value * SY(YY).value)
          }, pY.prototype.times = pY.prototype.multiply, VY.prototype.square = function() {
            return new VY(cY(this.value), !1)
          }, yY.prototype.square = function() {
            var YY = this.value * this.value;
            return ZY(YY) ? new yY(YY) : new VY(cY(fY(Math.abs(this.value))), !1)
          }, pY.prototype.square = function(YY) {
            return new pY(this.value * this.value)
          }, VY.prototype.divmod = function(YY) {
            var QY = wY(this, YY);
            return {
              quotient: QY[0],
              remainder: QY[1]
            }
          }, pY.prototype.divmod = yY.prototype.divmod = VY.prototype.divmod, VY.prototype.divide = function(YY) {
            return wY(this, YY)[0]
          }, pY.prototype.over = pY.prototype.divide = function(YY) {
            return new pY(this.value / SY(YY).value)
          }, yY.prototype.over = yY.prototype.divide = VY.prototype.over = VY.prototype.divide, VY.prototype.mod = function(YY) {
            return wY(this, YY)[1]
          }, pY.prototype.mod = pY.prototype.remainder = function(YY) {
            return new pY(this.value % SY(YY).value)
          }, yY.prototype.remainder = yY.prototype.mod = VY.prototype.remainder = VY.prototype.mod, VY.prototype.pow = function(YY) {
            var QY, bY, lY, HY = SY(YY),
              vY = this.value,
              qY = HY.value;
            if (0 === qY) return BY[1];
            if (0 === vY) return BY[0];
            if (1 === vY) return BY[1];
            if (-1 === vY) return HY.isEven() ? BY[1] : BY[-1];
            if (HY.sign) return BY[0];
            if (!HY.isSmall) throw new Error("The exponent " + HY.toString() + " is too large.");
            if (this.isSmall && ZY(QY = Math.pow(vY, qY))) return new yY(xY(QY));
            for (bY = this, lY = BY[1]; !0 & qY && (lY = lY.times(bY), --qY), 0 !== qY;) qY /= 2, bY = bY.square();
            return lY
          }, yY.prototype.pow = VY.prototype.pow, pY.prototype.pow = function(YY) {
            var QY = SY(YY),
              bY = this.value,
              lY = QY.value,
              HY = BigInt(0),
              vY = BigInt(1),
              qY = BigInt(2);
            if (lY === HY) return BY[1];
            if (bY === HY) return BY[0];
            if (bY === vY) return BY[1];
            if (bY === BigInt(-1)) return QY.isEven() ? BY[1] : BY[-1];
            if (QY.isNegative()) return new pY(HY);
            for (var VY = this, yY = BY[1];
              (lY & vY) === vY && (yY = yY.times(VY), --lY), lY !== HY;) lY /= qY, VY = VY.square();
            return yY
          }, VY.prototype.modPow = function(YY, QY) {
            if (YY = SY(YY), (QY = SY(QY)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var bY = BY[1],
              lY = this.mod(QY);
            for (YY.isNegative() && (YY = YY.multiply(BY[-1]), lY = lY.modInv(QY)); YY.isPositive();) {
              if (lY.isZero()) return BY[0];
              YY.isOdd() && (bY = bY.multiply(lY).mod(QY)), YY = YY.divide(2), lY = lY.square().mod(QY)
            }
            return bY
          }, pY.prototype.modPow = yY.prototype.modPow = VY.prototype.modPow, VY.prototype.compareAbs = function(YY) {
            var QY = SY(YY),
              bY = this.value,
              lY = QY.value;
            return QY.isSmall ? 1 : dY(bY, lY)
          }, yY.prototype.compareAbs = function(YY) {
            var QY = SY(YY),
              bY = Math.abs(this.value),
              lY = QY.value;
            return QY.isSmall ? bY === (lY = Math.abs(lY)) ? 0 : bY > lY ? 1 : -1 : -1
          }, pY.prototype.compareAbs = function(YY) {
            var QY = this.value,
              bY = SY(YY).value;
            return (QY = QY >= 0 ? QY : -QY) === (bY = bY >= 0 ? bY : -bY) ? 0 : QY > bY ? 1 : -1
          }, VY.prototype.compare = function(YY) {
            if (YY === 1 / 0) return -1;
            if (YY === -1 / 0) return 1;
            var QY = SY(YY),
              bY = this.value,
              lY = QY.value;
            return this.sign !== QY.sign ? QY.sign ? 1 : -1 : QY.isSmall ? this.sign ? -1 : 1 : dY(bY, lY) * (this.sign ? -1 : 1)
          }, VY.prototype.compareTo = VY.prototype.compare, yY.prototype.compare = function(YY) {
            if (YY === 1 / 0) return -1;
            if (YY === -1 / 0) return 1;
            var QY = SY(YY),
              bY = this.value,
              lY = QY.value;
            return QY.isSmall ? bY == lY ? 0 : bY > lY ? 1 : -1 : bY < 0 !== QY.sign ? bY < 0 ? -1 : 1 : bY < 0 ? 1 : -1
          }, yY.prototype.compareTo = yY.prototype.compare, pY.prototype.compare = function(YY) {
            if (YY === 1 / 0) return -1;
            if (YY === -1 / 0) return 1;
            var QY = this.value,
              bY = SY(YY).value;
            return QY === bY ? 0 : QY > bY ? 1 : -1
          }, pY.prototype.compareTo = pY.prototype.compare, VY.prototype.equals = function(YY) {
            return 0 === this.compare(YY)
          }, pY.prototype.eq = pY.prototype.equals = yY.prototype.eq = yY.prototype.equals = VY.prototype.eq = VY.prototype.equals, VY.prototype.notEquals = function(YY) {
            return 0 !== this.compare(YY)
          }, pY.prototype.neq = pY.prototype.notEquals = yY.prototype.neq = yY.prototype.notEquals = VY.prototype.neq = VY.prototype.notEquals, VY.prototype.greater = function(YY) {
            return this.compare(YY) > 0
          }, pY.prototype.gt = pY.prototype.greater = yY.prototype.gt = yY.prototype.greater = VY.prototype.gt = VY.prototype.greater, VY.prototype.lesser = function(YY) {
            return this.compare(YY) < 0
          }, pY.prototype.lt = pY.prototype.lesser = yY.prototype.lt = yY.prototype.lesser = VY.prototype.lt = VY.prototype.lesser, VY.prototype.greaterOrEquals = function(YY) {
            return this.compare(YY) >= 0
          }, pY.prototype.geq = pY.prototype.greaterOrEquals = yY.prototype.geq = yY.prototype.greaterOrEquals = VY.prototype.geq = VY.prototype.greaterOrEquals, VY.prototype.lesserOrEquals = function(YY) {
            return this.compare(YY) <= 0
          }, pY.prototype.leq = pY.prototype.lesserOrEquals = yY.prototype.leq = yY.prototype.lesserOrEquals = VY.prototype.leq = VY.prototype.lesserOrEquals, VY.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, yY.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, pY.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, VY.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, yY.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, pY.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, VY.prototype.isPositive = function() {
            return !this.sign
          }, yY.prototype.isPositive = function() {
            return this.value > 0
          }, pY.prototype.isPositive = yY.prototype.isPositive, VY.prototype.isNegative = function() {
            return this.sign
          }, yY.prototype.isNegative = function() {
            return this.value < 0
          }, pY.prototype.isNegative = yY.prototype.isNegative, VY.prototype.isUnit = function() {
            return !1
          }, yY.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, pY.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, VY.prototype.isZero = function() {
            return !1
          }, yY.prototype.isZero = function() {
            return 0 === this.value
          }, pY.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, VY.prototype.isDivisibleBy = function(YY) {
            var QY = SY(YY);
            return !QY.isZero() && (!!QY.isUnit() || (0 === QY.compareAbs(2) ? this.isEven() : this.mod(QY).isZero()))
          }, pY.prototype.isDivisibleBy = yY.prototype.isDivisibleBy = VY.prototype.isDivisibleBy, VY.prototype.isPrime = function(bY) {
            var lY = gY(this);
            if (lY !== YY) return lY;
            var HY = this.abs(),
              vY = HY.bitLength();
            if (vY <= 64) return zY(HY, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var qY = Math.log(2) * vY.toJSNumber(), BY = Math.ceil(!0 === bY ? 2 * Math.pow(qY, 2) : qY), VY = [], yY = 0; yY < BY; yY++) VY.push(QY(yY + 2));
            return zY(HY, VY)
          }, pY.prototype.isPrime = yY.prototype.isPrime = VY.prototype.isPrime, VY.prototype.isProbablePrime = function(bY, lY) {
            var HY = gY(this);
            if (HY !== YY) return HY;
            for (var vY = this.abs(), qY = bY === YY ? 5 : bY, BY = [], VY = 0; VY < qY; VY++) BY.push(QY.randBetween(2, vY.minus(2), lY));
            return zY(vY, BY)
          }, pY.prototype.isProbablePrime = yY.prototype.isProbablePrime = VY.prototype.isProbablePrime, VY.prototype.modInv = function(YY) {
            for (var bY, lY, HY, vY = QY.zero, qY = QY.one, BY = SY(YY), VY = this.abs(); !VY.isZero();) bY = BY.divide(VY), lY = vY, HY = BY, vY = qY, BY = VY, qY = lY.subtract(bY.multiply(qY)), VY = HY.subtract(bY.multiply(VY));
            if (!BY.isUnit()) throw new Error(this.toString() + " and " + YY.toString() + " are not co-prime");
            return -1 === vY.compare(0) && (vY = vY.add(YY)), this.isNegative() ? vY.bC() : vY
          }, pY.prototype.modInv = yY.prototype.modInv = VY.prototype.modInv, VY.prototype.next = function() {
            var YY = this.value;
            return this.sign ? AY(YY, 1, this.sign) : new VY(DY(YY, 1), this.sign)
          }, yY.prototype.next = function() {
            var YY = this.value;
            return YY + 1 < lY ? new yY(YY + 1) : new VY(HY, !1)
          }, pY.prototype.next = function() {
            return new pY(this.value + BigInt(1))
          }, VY.prototype.prev = function() {
            var YY = this.value;
            return this.sign ? new VY(DY(YY, 1), !0) : AY(YY, 1, this.sign)
          }, yY.prototype.prev = function() {
            var YY = this.value;
            return YY - 1 > -lY ? new yY(YY - 1) : new VY(HY, !0)
          }, pY.prototype.prev = function() {
            return new pY(this.value - BigInt(1))
          };
          for (var iY = [1]; 2 * iY[iY.length - 1] <= bY;) iY.push(2 * iY[iY.length - 1]);
          var uY = iY.length,
            OY = iY[uY - 1];

          function WY(YY) {
            return Math.abs(YY) <= bY
          }

          function tY(YY, bY, lY) {
            bY = SY(bY);
            for (var HY = YY.isNegative(), vY = bY.isNegative(), qY = HY ? YY.not() : YY, BY = vY ? bY.not() : bY, VY = 0, yY = 0, pY = null, ZY = null, fY = []; !qY.isZero() || !BY.isZero();) VY = (pY = wY(qY, OY))[1].toJSNumber(), HY && (VY = OY - 1 - VY), yY = (ZY = wY(BY, OY))[1].toJSNumber(), vY && (yY = OY - 1 - yY), qY = pY[0], BY = ZY[0], fY.push(lY(VY, yY));
            for (var CY = 0 !== lY(HY ? 1 : 0, vY ? 1 : 0) ? QY(-1) : QY(0), oY = fY.length - 1; oY >= 0; oY -= 1) CY = CY.multiply(OY).add(QY(fY[oY]));
            return CY
          }
          VY.prototype.shiftLeft = function(YY) {
            var QY = SY(YY).toJSNumber();
            if (!WY(QY)) throw new Error(String(QY) + " is too large for shifting.");
            if (QY < 0) return this.shiftRight(-QY);
            var bY = this;
            if (bY.isZero()) return bY;
            for (; QY >= uY;) bY = bY.multiply(OY), QY -= uY - 1;
            return bY.multiply(iY[QY])
          }, pY.prototype.shiftLeft = yY.prototype.shiftLeft = VY.prototype.shiftLeft, VY.prototype.shiftRight = function(YY) {
            var QY, bY = SY(YY).toJSNumber();
            if (!WY(bY)) throw new Error(String(bY) + " is too large for shifting.");
            if (bY < 0) return this.shiftLeft(-bY);
            for (var lY = this; bY >= uY;) {
              if (lY.isZero() || lY.isNegative() && lY.isUnit()) return lY;
              lY = (QY = wY(lY, OY))[1].isNegative() ? QY[0].prev() : QY[0], bY -= uY - 1
            }
            return (QY = wY(lY, iY[bY]))[1].isNegative() ? QY[0].prev() : QY[0]
          }, pY.prototype.shiftRight = yY.prototype.shiftRight = VY.prototype.shiftRight, VY.prototype.not = function() {
            return this.bC().prev()
          }, pY.prototype.not = yY.prototype.not = VY.prototype.not, VY.prototype.and = function(YY) {
            return tY(this, YY, (function(YY, QY) {
              return YY & QY
            }))
          }, pY.prototype.and = yY.prototype.and = VY.prototype.and, VY.prototype.or = function(YY) {
            return tY(this, YY, (function(YY, QY) {
              return YY | QY
            }))
          }, pY.prototype.or = yY.prototype.or = VY.prototype.or, VY.prototype.xor = function(YY) {
            return tY(this, YY, (function(YY, QY) {
              return YY ^ QY
            }))
          }, pY.prototype.xor = yY.prototype.xor = VY.prototype.xor;
          var EY = 1 << 30;

          function UY(YY) {
            var QY = YY.value,
              lY = "number" === typeof QY ? QY | EY : "bigint" === typeof QY ? QY | BigInt(EY) : QY[0] + QY[1] * bY | 1073758208;
            return lY & -lY
          }

          function NY(YY, bY) {
            if (bY.compareTo(YY) <= 0) {
              var lY = NY(YY, bY.square(bY)),
                HY = lY.p,
                vY = lY.e,
                qY = HY.multiply(bY);
              return qY.compareTo(YY) <= 0 ? {
                p: qY,
                e: 2 * vY + 1
              } : {
                p: HY,
                e: 2 * vY
              }
            }
            return {
              p: QY(1),
              e: 0
            }
          }

          function IY(YY, QY) {
            return YY = SY(YY), QY = SY(QY), YY.greater(QY) ? YY : QY
          }

          function sY(YY, QY) {
            return YY = SY(YY), QY = SY(QY), YY.lesser(QY) ? YY : QY
          }

          function nY(YY, QY) {
            if (YY = SY(YY).abs(), QY = SY(QY).abs(), YY.equals(QY)) return YY;
            if (YY.isZero()) return QY;
            if (QY.isZero()) return YY;
            for (var bY, lY, HY = BY[1]; YY.isEven() && QY.isEven();) bY = sY(UY(YY), UY(QY)), YY = YY.divide(bY), QY = QY.divide(bY), HY = HY.multiply(bY);
            for (; YY.isEven();) YY = YY.divide(UY(YY));
            do {
              for (; QY.isEven();) QY = QY.divide(UY(QY));
              YY.greater(QY) && (lY = QY, QY = YY, YY = lY), QY = QY.subtract(YY)
            } while (!QY.isZero());
            return HY.isUnit() ? YY : YY.multiply(HY)
          }
          VY.prototype.bitLength = function() {
            var YY = this;
            return YY.compareTo(QY(0)) < 0 && (YY = YY.bC().subtract(QY(1))), 0 === YY.compareTo(QY(0)) ? QY(0) : QY(NY(YY, QY(2)).e).add(QY(1))
          }, pY.prototype.bitLength = yY.prototype.bitLength = VY.prototype.bitLength;
          var MY = function(YY, QY, bY, lY) {
            bY = bY || vY, YY = String(YY), lY || (YY = YY.toLowerCase(), bY = bY.toLowerCase());
            var HY, qY = YY.length,
              BY = Math.abs(QY),
              VY = {};
            for (HY = 0; HY < bY.length; HY++) VY[bY[HY]] = HY;
            for (HY = 0; HY < qY; HY++)
              if ("-" !== (ZY = YY[HY]) && ZY in VY && VY[ZY] >= BY) {
                if ("1" === ZY && 1 === BY) continue;
                throw new Error(ZY + " is not a valid digit in base " + QY + ".")
              } QY = SY(QY);
            var yY = [],
              pY = "-" === YY[0];
            for (HY = pY ? 1 : 0; HY < YY.length; HY++) {
              var ZY;
              if ((ZY = YY[HY]) in VY) yY.push(SY(VY[ZY]));
              else {
                if ("<" !== ZY) throw new Error(ZY + " is not a valid character");
                var fY = HY;
                do {
                  HY++
                } while (">" !== YY[HY] && HY < YY.length);
                yY.push(SY(YY.slice(fY + 1, HY)))
              }
            }
            return aY(yY, QY, pY)
          };

          function aY(YY, QY, bY) {
            var lY, HY = BY[0],
              vY = BY[1];
            for (lY = YY.length - 1; lY >= 0; lY--) HY = HY.add(YY[lY].times(vY)), vY = vY.times(QY);
            return bY ? HY.bC() : HY
          }

          function XY(YY, bY) {
            if ((bY = QY(bY)).isZero()) {
              if (YY.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (bY.equals(-1)) {
              if (YY.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (YY.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-YY.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var lY = Array.apply(null, Array(YY.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return lY.unshift([1]), {
                value: [].concat.apply([], lY),
                isNegative: !1
              }
            }
            var HY = !1;
            if (YY.isNegative() && bY.isPositive() && (HY = !0, YY = YY.abs()), bY.isUnit()) return YY.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(YY.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: HY
            };
            for (var vY, qY = [], BY = YY; BY.isNegative() || BY.compareAbs(bY) >= 0;) {
              vY = BY.divmod(bY), BY = vY.quotient;
              var VY = vY.remainder;
              VY.isNegative() && (VY = bY.minus(VY).abs(), BY = BY.next()), qY.push(VY.toJSNumber())
            }
            return qY.push(BY.toJSNumber()), {
              value: qY.reverse(),
              isNegative: HY
            }
          }

          function TY(YY, QY, bY) {
            var lY = XY(YY, QY);
            return (lY.isNegative ? "-" : "") + lY.value.map((function(YY) {
              return function(YY, QY) {
                return YY < (QY = QY || vY).length ? QY[YY] : "<" + YY + ">"
              }(YY, bY)
            })).join("")
          }

          function RY(YY) {
            if (ZY(+YY)) {
              var QY = +YY;
              if (QY === xY(QY)) return qY ? new pY(BigInt(QY)) : new yY(QY);
              throw new Error("Invalid integer: " + YY)
            }
            var bY = "-" === YY[0];
            bY && (YY = YY.slice(1));
            var lY = YY.split(/e/i);
            if (lY.length > 2) throw new Error("Invalid integer: " + lY.join("e"));
            if (2 === lY.length) {
              var HY = lY[1];
              if ("+" === HY[0] && (HY = HY.slice(1)), (HY = +HY) !== xY(HY) || !ZY(HY)) throw new Error("Invalid integer: " + HY + " is not a valid exponent.");
              var vY = lY[0],
                BY = vY.indexOf(".");
              if (BY >= 0 && (HY -= vY.length - BY - 1, vY = vY.slice(0, BY) + vY.slice(BY + 1)), HY < 0) throw new Error("Cannot include negative exponent part for integers");
              YY = vY += new Array(HY + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(YY)) throw new Error("Invalid integer: " + YY);
            if (qY) return new pY(BigInt(bY ? "-" + YY : YY));
            for (var fY = [], CY = YY.length, FY = CY - 7; CY > 0;) fY.push(+YY.slice(FY, CY)), (FY -= 7) < 0 && (FY = 0), CY -= 7;
            return oY(fY), new VY(fY, bY)
          }

          function SY(YY) {
            return "number" === typeof YY ? function(YY) {
              if (qY) return new pY(BigInt(YY));
              if (ZY(YY)) {
                if (YY !== xY(YY)) throw new Error(YY + " is not an integer.");
                return new yY(YY)
              }
              return RY(YY.toString())
            }(YY) : "string" === typeof YY ? RY(YY) : "bigint" === typeof YY ? new pY(YY) : YY
          }
          VY.prototype.toArray = function(YY) {
            return XY(this, YY)
          }, yY.prototype.toArray = function(YY) {
            return XY(this, YY)
          }, pY.prototype.toArray = function(YY) {
            return XY(this, YY)
          }, VY.prototype.toString = function(QY, bY) {
            if (QY === YY && (QY = 10), 10 !== QY || bY) return TY(this, QY, bY);
            for (var lY, HY = this.value, vY = HY.length, qY = String(HY[--vY]); --vY >= 0;) lY = String(HY[vY]), qY += "0000000".slice(lY.length) + lY;
            return (this.sign ? "-" : "") + qY
          }, yY.prototype.toString = function(QY, bY) {
            return QY === YY && (QY = 10), 10 != QY || bY ? TY(this, QY, bY) : String(this.value)
          }, pY.prototype.toString = yY.prototype.toString, pY.prototype.toJSON = VY.prototype.toJSON = yY.prototype.toJSON = function() {
            return this.toString()
          }, VY.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, VY.prototype.toJSNumber = VY.prototype.valueOf, yY.prototype.valueOf = function() {
            return this.value
          }, yY.prototype.toJSNumber = yY.prototype.valueOf, pY.prototype.valueOf = pY.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var JY = 0; JY < 1e3; JY++) BY[JY] = SY(JY), JY > 0 && (BY[-JY] = SY(-JY));
          return BY.one = BY[1], BY.zero = BY[0], BY.minusOne = BY[-1], BY.max = IY, BY.min = sY, BY.gcd = nY, BY.lcm = function(YY, QY) {
            return YY = SY(YY).abs(), QY = SY(QY).abs(), YY.divide(nY(YY, QY)).multiply(QY)
          }, BY.isInstance = function(YY) {
            return YY instanceof VY || YY instanceof yY || YY instanceof pY
          }, BY.randBetween = function(YY, QY, lY) {
            YY = SY(YY), QY = SY(QY);
            var HY = lY || Math.random,
              vY = sY(YY, QY),
              qY = IY(YY, QY).subtract(vY).add(1);
            if (qY.isSmall) return vY.add(Math.floor(HY() * qY));
            for (var VY = XY(qY, bY).value, yY = [], pY = !0, ZY = 0; ZY < VY.length; ZY++) {
              var fY = pY ? VY[ZY] + (ZY + 1 < VY.length ? VY[ZY + 1] / bY : 0) : bY,
                CY = xY(HY() * fY);
              yY.push(CY), CY < VY[ZY] && (pY = !1)
            }
            return vY.add(BY.Jp(yY, bY, !1))
          }, BY.Jp = function(YY, QY, bY) {
            return aY(YY.map(SY), SY(QY || 10), bY)
          }, BY
        }();
        YY.hasOwnProperty("exports") && (YY.exports = QY)
      }(ib)), ib.exports),
      Ob = vY(ub);

    function Wb(YY, QY, bY) {
      let lY = 0;
      for (let HY = 0; HY < bY; HY++) {
        const bY = YY[QY + HY];
        if (void 0 === bY) break;
        lY += bY * 16 ** HY
      }
      return lY
    }

    function tb(YY) {
      const QY = [];
      for (let bY = 0; bY < YY.length; bY++) {
        let lY = Number(YY[bY]);
        for (let YY = 0; lY || YY < QY.length; YY++) lY += 10 * (QY[YY] || 0), QY[YY] = lY % 16, lY = (lY - QY[YY]) / 16
      }
      return QY
    }
    class Eb {
      static fromString(YY) {
        return new Eb(function(YY) {
          const QY = tb(YY),
            bY = Array(4);
          for (let lY = 0; lY < 4; lY++) bY[3 - lY] = Wb(QY, 4 * lY, 4);
          return bY
        }(YY), YY)
      }
      static fromBit(YY) {
        const QY = Array(4),
          bY = Math.floor(YY / 16);
        for (let lY = 0; lY < 4; lY++) QY[3 - lY] = lY === bY ? 1 << YY - 16 * bY : 0;
        return new Eb(QY)
      }
      constructor(YY, QY) {
        this.parts = YY, this.str = QY
      }
      and(YY) {
        let {
          parts: QY
        } = YY;
        return new Eb(this.parts.map(((YY, bY) => YY & QY[bY])))
      }
      or(YY) {
        let {
          parts: QY
        } = YY;
        return new Eb(this.parts.map(((YY, bY) => YY | QY[bY])))
      }
      xor(YY) {
        let {
          parts: QY
        } = YY;
        return new Eb(this.parts.map(((YY, bY) => YY ^ QY[bY])))
      }
      not() {
        return new Eb(this.parts.map((YY => ~YY)))
      }
      equals(YY) {
        let {
          parts: QY
        } = YY;
        return this.parts.every(((YY, bY) => YY === QY[bY]))
      }
      toString() {
        if (null != this.str) return this.str;
        const YY = new Array(16);
        return this.parts.forEach(((QY, bY) => {
          const lY = tb(QY.toString());
          for (let HY = 0; HY < 4; HY++) YY[HY + 4 * bY] = lY[3 - HY] || 0
        })), this.str = Ob.Jp(YY, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const Ub = function() {
      try {
        return BigInt, !0
      } catch (YY) {
        return !1
      }
    }();
    Ub && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const Nb = {},
      Ib = Ub ? function(YY) {
        return BigInt(YY)
      } : function(YY) {
        return YY instanceof Eb ? YY : ("number" === typeof YY && (YY = YY.toString()), null != Nb[YY] || (Nb[YY] = Eb.fromString(YY)), Nb[YY])
      },
      sb = Ib(0),
      nb = Ub ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sb) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sb)
      } : function() {
        let YY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sb;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sb).and(YY)
      },
      Mb = Ub ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sb) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sb)
      } : function() {
        let YY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sb;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sb).or(YY)
      },
      ab = Ub ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sb) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sb)
      } : function() {
        let YY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sb;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sb).xor(YY)
      },
      Xb = Ub ? function(YY, QY) {
        return YY === QY
      } : function(YY, QY) {
        return null == YY || null == QY ? YY == QY : YY.equals(QY)
      };
    var Tb, Rb, Sb, Jb, kb = {
      combine: function() {
        let YY = arguments.length <= 0 ? void 0 : arguments[0];
        for (let QY = 1; QY < arguments.length; QY++) YY = Mb(YY, QY < 0 || arguments.length <= QY ? void 0 : arguments[QY]);
        return YY
      },
      add: function(YY, QY) {
        return QY === sb ? YY : Mb(YY, QY)
      },
      remove: function(YY, QY) {
        return QY === sb ? YY : ab(YY, nb(YY, QY))
      },
      filter: nb,
      invert: Ub ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sb)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sb).not()
      },
      has: function(YY, QY) {
        return Xb(nb(YY, QY), QY)
      },
      hasAny: function(YY, QY) {
        return !Xb(nb(YY, QY), sb)
      },
      equals: Xb,
      deserialize: Ib,
      getFlag: Ub ? function(YY) {
        return BigInt(1) << BigInt(YY)
      } : function(YY) {
        return Eb.fromBit(YY)
      }
    };
    ! function(YY) {
      YY[YY.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", YY[YY.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", YY[YY.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", YY[YY.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", YY[YY.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", YY[YY.RATELIMITED = 4002] = "RATELIMITED", YY[YY.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", YY[YY.INVALID_VERSION = 4004] = "INVALID_VERSION", YY[YY.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(Tb || (Tb = {})),
    function(YY) {
      YY[YY.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", YY[YY.INVALID_COMMAND = 4002] = "INVALID_COMMAND", YY[YY.INVALID_GUILD = 4003] = "INVALID_GUILD", YY[YY.INVALID_EVENT = 4004] = "INVALID_EVENT", YY[YY.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", YY[YY.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", YY[YY.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", YY[YY.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", YY[YY.INVALID_TOKEN = 4009] = "INVALID_TOKEN", YY[YY.INVALID_USER = 4010] = "INVALID_USER"
    }(Rb || (Rb = {})),
    function(YY) {
      YY.LANDSCAPE = "landscape", YY.PORTRAIT = "portrait"
    }(Sb || (Sb = {})),
    function(YY) {
      YY.MOBILE = "mobile", YY.DESKTOP = "desktop"
    }(Jb || (Jb = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: kb.getFlag(0),
      KICK_MEMBERS: kb.getFlag(1),
      BAN_MEMBERS: kb.getFlag(2),
      ADMINISTRATOR: kb.getFlag(3),
      MANAGE_CHANNELS: kb.getFlag(4),
      MANAGE_GUILD: kb.getFlag(5),
      ADD_REACTIONS: kb.getFlag(6),
      VIEW_AUDIT_LOG: kb.getFlag(7),
      PRIORITY_SPEAKER: kb.getFlag(8),
      STREAM: kb.getFlag(9),
      VIEW_CHANNEL: kb.getFlag(10),
      SEND_MESSAGES: kb.getFlag(11),
      SEND_TTS_MESSAGES: kb.getFlag(12),
      MANAGE_MESSAGES: kb.getFlag(13),
      EMBED_LINKS: kb.getFlag(14),
      ATTACH_FILES: kb.getFlag(15),
      READ_MESSAGE_HISTORY: kb.getFlag(16),
      MENTION_EVERYONE: kb.getFlag(17),
      USE_EXTERNAL_EMOJIS: kb.getFlag(18),
      VIEW_GUILD_INSIGHTS: kb.getFlag(19),
      CONNECT: kb.getFlag(20),
      SPEAK: kb.getFlag(21),
      MUTE_MEMBERS: kb.getFlag(22),
      DEAFEN_MEMBERS: kb.getFlag(23),
      MOVE_MEMBERS: kb.getFlag(24),
      USE_VAD: kb.getFlag(25),
      CHANGE_NICKNAME: kb.getFlag(26),
      MANAGE_NICKNAMES: kb.getFlag(27),
      MANAGE_ROLES: kb.getFlag(28),
      MANAGE_WEBHOOKS: kb.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: kb.getFlag(30),
      USE_APPLICATION_COMMANDS: kb.getFlag(31),
      REQUEST_TO_SPEAK: kb.getFlag(32),
      MANAGE_EVENTS: kb.getFlag(33),
      MANAGE_THREADS: kb.getFlag(34),
      CREATE_PUBLIC_THREADS: kb.getFlag(35),
      CREATE_PRIVATE_THREADS: kb.getFlag(36),
      USE_EXTERNAL_STICKERS: kb.getFlag(37),
      SEND_MESSAGES_IN_THREADS: kb.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: kb.getFlag(39),
      MODERATE_MEMBERS: kb.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: kb.getFlag(41),
      USE_SOUNDBOARD: kb.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: kb.getFlag(43),
      CREATE_EVENTS: kb.getFlag(44),
      USE_EXTERNAL_SOUNDS: kb.getFlag(45),
      SEND_VOICE_MESSAGES: kb.getFlag(46),
      SEND_POLLS: kb.getFlag(49),
      USE_EXTERNAL_APPS: kb.getFlag(50)
    });

    function Yl(YY) {
      return cb((QY => {
        var bY;
        const [lY] = null !== (bY = Object.entries(YY).find((YY => {
          let [, bY] = YY;
          return bY === QY
        }))) && void 0 !== bY ? bY : [];
        return null != QY && void 0 === lY ? YY.UNHANDLED : QY
      }), TQ().or(RQ()))
    }

    function Ql(YY) {
      const QY = MQ().transform((QY => {
        const bY = YY.safeParse(QY);
        return bY.success ? bY.data : YY._def.defaultValue()
      }));
      return QY.overlayType = YY, QY
    }
    const bl = zb.object({
        image_url: zb.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      ll = zb.object({
        mediaUrl: zb.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      Hl = zb.object({
        access_token: zb.union([zb.string(), zb.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      vl = zb.object({
        access_token: zb.string(),
        user: zb.object({
          username: zb.string(),
          discriminator: zb.string(),
          id: zb.string(),
          avatar: zb.union([zb.string(), zb.null()]).optional(),
          public_flags: zb.number(),
          global_name: zb.union([zb.string(), zb.null()]).optional()
        }),
        scopes: zb.array(Ql(zb.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(zb.literal(-1)).default(-1))),
        expires: zb.string(),
        application: zb.object({
          description: zb.string(),
          icon: zb.union([zb.string(), zb.null()]).optional(),
          id: zb.string(),
          rpc_origins: zb.array(zb.string()).optional(),
          name: zb.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      ql = zb.object({
        participants: zb.array(zb.object({
          id: zb.string(),
          username: zb.string(),
          global_name: zb.union([zb.string(), zb.null()]).optional(),
          discriminator: zb.string(),
          avatar: zb.union([zb.string(), zb.null()]).optional(),
          flags: zb.number(),
          bot: zb.boolean(),
          avatar_decoration_data: zb.union([zb.object({
            asset: zb.union([zb.string(), zb.null()]).optional(),
            skuId: zb.string().optional(),
            expiresAt: zb.number().optional()
          }), zb.null()]).optional(),
          premium_type: zb.union([zb.number(), zb.null()]).optional(),
          nickname: zb.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      Bl = zb.object({
        command: zb.string(),
        options: zb.array(zb.object({
          name: zb.string(),
          value: zb.string()
        })).optional(),
        content: zb.string().max(2e3).optional(),
        require_launch_channel: zb.boolean().optional(),
        preview_image: zb.object({
          height: zb.number(),
          url: zb.string(),
          width: zb.number()
        }).optional(),
        components: zb.array(zb.object({
          type: zb.literal(1),
          components: zb.array(zb.object({
            type: zb.literal(2),
            style: zb.number().gte(1).lte(5),
            label: zb.string().max(80).optional(),
            custom_id: zb.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: zb.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      Vl = zb.object({
        success: zb.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      yl = zb.object({
        custom_id: zb.string().max(64).optional(),
        message: zb.string().max(1e3),
        link_id: zb.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      pl = zb.object({
        success: zb.boolean(),
        didCopyLink: zb.boolean(),
        didSendMessage: zb.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      Zl = zb.object({
        relationships: zb.array(zb.object({
          type: zb.number(),
          user: zb.object({
            id: zb.string(),
            username: zb.string(),
            global_name: zb.union([zb.string(), zb.null()]).optional(),
            discriminator: zb.string(),
            avatar: zb.union([zb.string(), zb.null()]).optional(),
            flags: zb.number(),
            bot: zb.boolean(),
            avatar_decoration_data: zb.union([zb.object({
              asset: zb.union([zb.string(), zb.null()]).optional(),
              skuId: zb.string().optional(),
              expiresAt: zb.number().optional()
            }), zb.null()]).optional(),
            premium_type: zb.union([zb.number(), zb.null()]).optional()
          }),
          presence: zb.object({
            status: zb.string(),
            activity: zb.union([zb.object({
              session_id: zb.string().optional(),
              type: zb.number().optional(),
              name: zb.string(),
              url: zb.union([zb.string(), zb.null()]).optional(),
              application_id: zb.string().optional(),
              status_display_type: zb.number().optional(),
              state: zb.string().optional(),
              state_url: zb.string().optional(),
              details: zb.string().optional(),
              details_url: zb.string().optional(),
              emoji: zb.union([zb.object({
                name: zb.string(),
                id: zb.union([zb.string(), zb.null()]).optional(),
                animated: zb.union([zb.boolean(), zb.null()]).optional()
              }), zb.null()]).optional(),
              assets: zb.object({
                large_image: zb.string().optional(),
                large_text: zb.string().optional(),
                large_url: zb.string().optional(),
                small_image: zb.string().optional(),
                small_text: zb.string().optional(),
                small_url: zb.string().optional()
              }).optional(),
              timestamps: zb.object({
                start: zb.number().optional(),
                end: zb.number().optional()
              }).optional(),
              party: zb.object({
                id: zb.string().optional(),
                size: zb.array(zb.number()).min(2).max(2).optional(),
                privacy: zb.number().optional()
              }).optional(),
              secrets: zb.object({
                match: zb.string().optional(),
                join: zb.string().optional()
              }).optional(),
              sync_id: zb.string().optional(),
              created_at: zb.number().optional(),
              instance: zb.boolean().optional(),
              flags: zb.number().optional(),
              metadata: zb.object({}).optional(),
              platform: zb.string().optional(),
              supported_platforms: zb.array(zb.string()).optional(),
              buttons: zb.array(zb.string()).optional(),
              hangStatus: zb.string().optional()
            }), zb.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      fl = zb.object({
        user_id: zb.string(),
        content: zb.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      Cl = zb.object({
        id: zb.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      ol = zb.union([zb.object({
        id: zb.string(),
        username: zb.string(),
        global_name: zb.union([zb.string(), zb.null()]).optional(),
        discriminator: zb.string(),
        avatar: zb.union([zb.string(), zb.null()]).optional(),
        flags: zb.number(),
        bot: zb.boolean(),
        avatar_decoration_data: zb.union([zb.object({
          asset: zb.union([zb.string(), zb.null()]).optional(),
          skuId: zb.string().optional(),
          expiresAt: zb.number().optional()
        }), zb.null()]).optional(),
        premium_type: zb.union([zb.number(), zb.null()]).optional()
      }), zb.null()]),
      Fl = zb.object({
        quest_id: zb.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      xl = zb.object({
        quest_id: zb.string(),
        is_enrolled: zb.boolean(),
        enrolled_at: zb.union([zb.string(), zb.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      Kl = zb.object({
        quest_id: zb.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      el = zb.object({
        success: zb.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      Dl = zb.object({
        quest_id: zb.string(),
        enrolled_at: zb.union([zb.string(), zb.null()]).optional(),
        completed_at: zb.union([zb.string(), zb.null()]).optional(),
        external_cta_url: zb.string()
      }).describe('Response for "GET_QUEST" Command'),
      Gl = zb.object({
        ticket: zb.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var Al;
    ! function(YY) {
      YY.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", YY.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", YY.AUTHENTICATE = "AUTHENTICATE", YY.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", YY.SHARE_INTERACTION = "SHARE_INTERACTION", YY.SHARE_LINK = "SHARE_LINK", YY.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", YY.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", YY.GET_USER = "GET_USER", YY.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", YY.QUEST_START_TIMER = "QUEST_START_TIMER", YY.GET_QUEST = "GET_QUEST", YY.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(Al || (Al = {}));
    const Ll = zb.object({}).optional().nullable(),
      ml = zb.void(),
      Pl = {
        [Al.INITIATE_IMAGE_UPLOAD]: {
          request: ml,
          response: bl
        },
        [Al.OPEN_SHARE_MOMENT_DIALOG]: {
          request: ll,
          response: Ll
        },
        [Al.AUTHENTICATE]: {
          request: Hl,
          response: vl
        },
        [Al.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: ml,
          response: ql
        },
        [Al.SHARE_INTERACTION]: {
          request: Bl,
          response: Vl
        },
        [Al.SHARE_LINK]: {
          request: yl,
          response: pl
        },
        [Al.GET_RELATIONSHIPS]: {
          request: ml,
          response: Zl
        },
        [Al.INVITE_USER_EMBEDDED]: {
          request: fl,
          response: Ll
        },
        [Al.GET_USER]: {
          request: Cl,
          response: ol
        },
        [Al.GET_QUEST_ENROLLMENT_STATUS]: {
          request: Fl,
          response: xl
        },
        [Al.QUEST_START_TIMER]: {
          request: Kl,
          response: el
        },
        [Al.GET_QUEST]: {
          request: ml,
          response: Dl
        },
        [Al.REQUEST_PROXY_TICKET_REFRESH]: {
          request: ml,
          response: Gl
        }
      },
      rl = "DISPATCH";
    var jl;
    ! function(YY) {
      YY.AUTHORIZE = "AUTHORIZE", YY.GET_GUILDS = "GET_GUILDS", YY.GET_GUILD = "GET_GUILD", YY.GET_CHANNEL = "GET_CHANNEL", YY.GET_CHANNELS = "GET_CHANNELS", YY.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", YY.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", YY.SUBSCRIBE = "SUBSCRIBE", YY.UNSUBSCRIBE = "UNSUBSCRIBE", YY.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", YY.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", YY.SET_ACTIVITY = "SET_ACTIVITY", YY.GET_SKUS = "GET_SKUS", YY.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", YY.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", YY.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", YY.START_PURCHASE = "START_PURCHASE", YY.SET_CONFIG = "SET_CONFIG", YY.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", YY.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", YY.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", YY.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", YY.CAPTURE_LOG = "CAPTURE_LOG", YY.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", YY.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", YY.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", YY.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", YY.AUTHENTICATE = "AUTHENTICATE", YY.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", YY.GET_QUEST = "GET_QUEST", YY.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", YY.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", YY.GET_USER = "GET_USER", YY.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", YY.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", YY.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", YY.QUEST_START_TIMER = "QUEST_START_TIMER", YY.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", YY.SHARE_INTERACTION = "SHARE_INTERACTION", YY.SHARE_LINK = "SHARE_LINK"
    }(jl || (jl = {}));
    const cl = yb({
        cmd: TQ(),
        data: vb(),
        evt: lb(),
        nonce: TQ()
      }).passthrough(),
      hl = (Yl(Object.assign(Object.assign({}, vl.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), Zl.shape.relationships.element),
      wl = yb({
        id: TQ(),
        username: TQ(),
        discriminator: TQ(),
        global_name: TQ().optional().nullable(),
        avatar: TQ().optional().nullable(),
        avatar_decoration_data: yb({
          asset: TQ(),
          sku_id: TQ().optional()
        }).nullable(),
        bot: kQ(),
        flags: RQ().optional().nullable(),
        premium_type: RQ().optional().nullable()
      }),
      dl = yb({
        user: wl,
        nick: TQ().optional().nullable(),
        roles: Vb(TQ()),
        joined_at: TQ(),
        deaf: kQ(),
        mute: kQ()
      }),
      gl = yb({
        user_id: TQ(),
        nick: TQ().optional().nullable(),
        guild_id: TQ(),
        avatar: TQ().optional().nullable(),
        avatar_decoration_data: yb({
          asset: TQ(),
          sku_id: TQ().optional().nullable()
        }).optional().nullable(),
        color_string: TQ().optional().nullable()
      }),
      zl = yb({
        id: TQ(),
        name: TQ().optional().nullable(),
        roles: Vb(TQ()).optional().nullable(),
        user: wl.optional().nullable(),
        require_colons: kQ().optional().nullable(),
        managed: kQ().optional().nullable(),
        animated: kQ().optional().nullable(),
        available: kQ().optional().nullable()
      }),
      il = yb({
        mute: kQ(),
        deaf: kQ(),
        self_mute: kQ(),
        self_deaf: kQ(),
        suppress: kQ()
      }),
      ul = yb({
        mute: kQ(),
        nick: TQ(),
        user: wl,
        voice_state: il,
        volume: RQ()
      }),
      Ol = Yl({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      Wl = yb({
        name: TQ(),
        type: RQ(),
        url: TQ().optional().nullable(),
        created_at: RQ().optional().nullable(),
        timestamps: yb({
          start: RQ(),
          end: RQ()
        }).partial().optional().nullable(),
        application_id: TQ().optional().nullable(),
        details: TQ().optional().nullable(),
        details_url: TQ().url().optional().nullable(),
        state: TQ().optional().nullable(),
        state_url: TQ().url().optional().nullable(),
        emoji: zl.optional().nullable(),
        party: yb({
          id: TQ().optional().nullable(),
          size: Vb(RQ()).optional().nullable()
        }).optional().nullable(),
        assets: yb({
          large_image: TQ().nullable(),
          large_text: TQ().nullable(),
          large_url: TQ().url().optional().nullable(),
          small_image: TQ().nullable(),
          small_text: TQ().nullable(),
          small_url: TQ().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: yb({
          join: TQ(),
          match: TQ()
        }).partial().optional().nullable(),
        instance: kQ().optional().nullable(),
        flags: RQ().optional().nullable()
      }),
      tl = yb({
        id: TQ(),
        type: Yl({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: TQ(),
        deny: TQ()
      }),
      El = {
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
      Ul = yb({
        id: TQ(),
        type: Yl(El),
        guild_id: TQ().optional().nullable(),
        position: RQ().optional().nullable(),
        permission_overwrites: Vb(tl).optional().nullable(),
        name: TQ().optional().nullable(),
        topic: TQ().optional().nullable(),
        nsfw: kQ().optional().nullable(),
        last_message_id: TQ().optional().nullable(),
        bitrate: RQ().optional().nullable(),
        user_limit: RQ().optional().nullable(),
        rate_limit_per_user: RQ().optional().nullable(),
        recipients: Vb(wl).optional().nullable(),
        icon: TQ().optional().nullable(),
        owner_id: TQ().optional().nullable(),
        application_id: TQ().optional().nullable(),
        parent_id: TQ().optional().nullable(),
        last_pin_timestamp: TQ().optional().nullable()
      }),
      Nl = yb({
        user: wl,
        guild_id: TQ(),
        status: Ol,
        activities: Vb(Wl),
        client_status: yb({
          desktop: Ol,
          mobile: Ol,
          web: Ol
        }).partial()
      }),
      Il = yb({
        id: TQ(),
        name: TQ(),
        color: RQ(),
        hoist: kQ(),
        position: RQ(),
        permissions: TQ(),
        managed: kQ(),
        mentionable: kQ()
      }),
      sl = (yb({
        id: TQ(),
        name: TQ(),
        owner_id: TQ(),
        icon: TQ().nullable(),
        icon_hash: TQ().optional().nullable(),
        splash: TQ().nullable(),
        discovery_splash: TQ().nullable(),
        owner: kQ().optional().nullable(),
        permissions: TQ().optional().nullable(),
        region: TQ(),
        afk_channel_id: TQ().nullable(),
        afk_timeout: RQ(),
        widget_enabled: kQ().optional().nullable(),
        widget_channel_id: TQ().optional().nullable(),
        verification_level: RQ(),
        default_message_notifications: RQ(),
        explicit_content_filter: RQ(),
        roles: Vb(Il),
        emojis: Vb(zl),
        features: Vb(TQ()),
        mfa_level: RQ(),
        application_id: TQ().nullable(),
        system_channel_id: TQ().nullable(),
        system_channel_flags: RQ(),
        rules_channel_id: TQ().nullable(),
        joined_at: TQ().optional().nullable(),
        large: kQ().optional().nullable(),
        unavailable: kQ().optional().nullable(),
        member_count: RQ().optional().nullable(),
        voice_states: Vb(il).optional().nullable(),
        members: Vb(dl).optional().nullable(),
        channels: Vb(Ul).optional().nullable(),
        presences: Vb(Nl).optional().nullable(),
        max_presences: RQ().optional().nullable(),
        max_members: RQ().optional().nullable(),
        vanity_url_code: TQ().nullable(),
        description: TQ().nullable(),
        banner: TQ().nullable(),
        premium_tier: RQ(),
        premium_subscription_count: RQ().optional().nullable(),
        preferred_locale: TQ(),
        public_updates_channel_id: TQ().nullable(),
        max_video_channel_users: RQ().optional().nullable(),
        approximate_member_count: RQ().optional().nullable(),
        approximate_presence_count: RQ().optional().nullable()
      }), yb({
        id: TQ(),
        guild_id: TQ(),
        type: RQ(),
        name: TQ()
      })),
      nl = yb({
        id: TQ(),
        filename: TQ(),
        size: RQ(),
        url: TQ(),
        proxy_url: TQ(),
        height: RQ().optional().nullable(),
        width: RQ().optional().nullable()
      }),
      Ml = yb({
        text: TQ(),
        icon_url: TQ().optional().nullable(),
        proxy_icon_url: TQ().optional().nullable()
      }),
      al = yb({
        url: TQ().optional().nullable(),
        proxy_url: TQ().optional().nullable(),
        height: RQ().optional().nullable(),
        width: RQ().optional().nullable()
      }),
      Xl = al.omit({
        proxy_url: !0
      }),
      Tl = yb({
        name: TQ().optional().nullable(),
        url: TQ().optional().nullable()
      }),
      Rl = yb({
        name: TQ().optional().nullable(),
        url: TQ().optional().nullable(),
        icon_url: TQ().optional().nullable(),
        proxy_icon_url: TQ().optional().nullable()
      }),
      Sl = yb({
        name: TQ(),
        value: TQ(),
        inline: kQ()
      }),
      Jl = yb({
        title: TQ().optional().nullable(),
        type: TQ().optional().nullable(),
        description: TQ().optional().nullable(),
        url: TQ().optional().nullable(),
        timestamp: TQ().optional().nullable(),
        color: RQ().optional().nullable(),
        footer: Ml.optional().nullable(),
        image: al.optional().nullable(),
        thumbnail: al.optional().nullable(),
        video: Xl.optional().nullable(),
        provider: Tl.optional().nullable(),
        author: Rl.optional().nullable(),
        fields: Vb(Sl).optional().nullable()
      }),
      kl = yb({
        count: RQ(),
        me: kQ(),
        emoji: zl
      }),
      YH = yb({
        type: RQ(),
        party_id: TQ().optional().nullable()
      }),
      QH = yb({
        id: TQ(),
        cover_image: TQ().optional().nullable(),
        description: TQ(),
        icon: TQ().optional().nullable(),
        name: TQ()
      }),
      bH = yb({
        message_id: TQ().optional().nullable(),
        channel_id: TQ().optional().nullable(),
        guild_id: TQ().optional().nullable()
      }),
      lH = yb({
        id: TQ(),
        channel_id: TQ(),
        guild_id: TQ().optional().nullable(),
        author: wl.optional().nullable(),
        member: dl.optional().nullable(),
        content: TQ(),
        timestamp: TQ(),
        edited_timestamp: TQ().optional().nullable(),
        tts: kQ(),
        mention_everyone: kQ(),
        mentions: Vb(wl),
        mention_roles: Vb(TQ()),
        mention_channels: Vb(sl),
        attachments: Vb(nl),
        embeds: Vb(Jl),
        reactions: Vb(kl).optional().nullable(),
        nonce: Zb([TQ(), RQ()]).optional().nullable(),
        pinned: kQ(),
        webhook_id: TQ().optional().nullable(),
        type: RQ(),
        activity: YH.optional().nullable(),
        application: QH.optional().nullable(),
        message_reference: bH.optional().nullable(),
        flags: RQ().optional().nullable(),
        stickers: Vb(vb()).optional().nullable(),
        referenced_message: vb().optional().nullable()
      }),
      HH = yb({
        id: TQ(),
        name: TQ()
      }),
      vH = yb({
        type: Yl({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: RQ(),
        name: TQ()
      }),
      qH = yb({
        type: Yl({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: kQ(),
        threshold: RQ(),
        shortcut: Vb(vH),
        delay: RQ()
      }),
      BH = yb({
        device_id: TQ(),
        volume: RQ(),
        available_devices: Vb(HH)
      }),
      VH = (yb({
        type: Yl({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: TQ(),
        vendor: yb({
          name: TQ(),
          url: TQ()
        }),
        model: yb({
          name: TQ(),
          url: TQ()
        }),
        related: Vb(TQ()),
        echo_cancellation: kQ().optional().nullable(),
        noise_suppression: kQ().optional().nullable(),
        automatic_gain_control: kQ().optional().nullable(),
        hardware_mute: kQ().optional().nullable()
      }), yb({
        id: TQ(),
        name: TQ(),
        type: Yl({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: yb({
          amount: RQ(),
          currency: TQ()
        }),
        application_id: TQ(),
        flags: RQ(),
        release_date: TQ().nullable()
      })),
      yH = yb({
        id: TQ(),
        sku_id: TQ(),
        application_id: TQ(),
        user_id: TQ(),
        gift_code_flags: RQ(),
        type: Yl({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: TQ().optional().nullable(),
        branches: Vb(TQ()).optional().nullable(),
        starts_at: TQ().optional().nullable(),
        ends_at: TQ().optional().nullable(),
        parent_id: TQ().optional().nullable(),
        consumed: kQ().optional().nullable(),
        deleted: kQ().optional().nullable(),
        gift_code_batch_id: TQ().optional().nullable()
      }),
      pH = (Yl({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), Yl({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      ZH = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      fH = (Yl(ZH), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      CH = (Yl(fH), "ERROR");
    var oH;
    ! function(YY) {
      YY.READY = "READY", YY.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", YY.SPEAKING_START = "SPEAKING_START", YY.SPEAKING_STOP = "SPEAKING_STOP", YY.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", YY.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", YY.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", YY.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", YY.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", YY.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", YY.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", YY.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", YY.ACTIVITY_JOIN = "ACTIVITY_JOIN", YY.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(oH || (oH = {}));
    const FH = cl.extend({
        evt: Lb(oH),
        nonce: TQ().nullable(),
        cmd: Gb(rl),
        data: yb({}).passthrough()
      }),
      xH = cl.extend({
        evt: Gb(CH),
        data: yb({
          code: RQ(),
          message: TQ().optional()
        }).passthrough(),
        cmd: Lb(jl),
        nonce: TQ().nullable()
      }),
      KH = FH.extend({
        evt: TQ()
      }),
      eH = Zb([FH, KH, xH]);
    const DH = {
      [oH.READY]: {
        payload: FH.extend({
          evt: Gb(oH.READY),
          data: yb({
            v: RQ(),
            config: yb({
              cdn_host: TQ().optional(),
              api_endpoint: TQ(),
              environment: TQ()
            }),
            user: yb({
              id: TQ(),
              username: TQ(),
              discriminator: TQ(),
              avatar: TQ().optional()
            }).optional()
          })
        })
      },
      [oH.VOICE_STATE_UPDATE]: {
        payload: FH.extend({
          evt: Gb(oH.VOICE_STATE_UPDATE),
          data: ul
        }),
        subscribeArgs: yb({
          channel_id: TQ()
        })
      },
      [oH.SPEAKING_START]: {
        payload: FH.extend({
          evt: Gb(oH.SPEAKING_START),
          data: yb({
            lobby_id: TQ().optional(),
            channel_id: TQ().optional(),
            user_id: TQ()
          })
        }),
        subscribeArgs: yb({
          lobby_id: TQ().nullable().optional(),
          channel_id: TQ().nullable().optional()
        })
      },
      [oH.SPEAKING_STOP]: {
        payload: FH.extend({
          evt: Gb(oH.SPEAKING_STOP),
          data: yb({
            lobby_id: TQ().optional(),
            channel_id: TQ().optional(),
            user_id: TQ()
          })
        }),
        subscribeArgs: yb({
          lobby_id: TQ().nullable().optional(),
          channel_id: TQ().nullable().optional()
        })
      },
      [oH.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: FH.extend({
          evt: Gb(oH.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: yb({
            layout_mode: Yl(fH)
          })
        })
      },
      [oH.ORIENTATION_UPDATE]: {
        payload: FH.extend({
          evt: Gb(oH.ORIENTATION_UPDATE),
          data: yb({
            screen_orientation: Yl(ZH),
            orientation: Lb(Sb)
          })
        })
      },
      [oH.CURRENT_USER_UPDATE]: {
        payload: FH.extend({
          evt: Gb(oH.CURRENT_USER_UPDATE),
          data: wl
        })
      },
      [oH.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: FH.extend({
          evt: Gb(oH.CURRENT_GUILD_MEMBER_UPDATE),
          data: gl
        }),
        subscribeArgs: yb({
          guild_id: TQ()
        })
      },
      [oH.ENTITLEMENT_CREATE]: {
        payload: FH.extend({
          evt: Gb(oH.ENTITLEMENT_CREATE),
          data: yb({
            entitlement: yH
          })
        })
      },
      [oH.THERMAL_STATE_UPDATE]: {
        payload: FH.extend({
          evt: Gb(oH.THERMAL_STATE_UPDATE),
          data: yb({
            thermal_state: pH
          })
        })
      },
      [oH.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: FH.extend({
          evt: Gb(oH.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: yb({
            participants: ql.shape.participants
          })
        })
      },
      [oH.RELATIONSHIP_UPDATE]: {
        payload: FH.extend({
          evt: Gb(oH.RELATIONSHIP_UPDATE),
          data: hl
        })
      },
      [oH.ACTIVITY_JOIN]: {
        payload: FH.extend({
          evt: Gb(oH.ACTIVITY_JOIN),
          data: yb({
            applicationId: TQ(),
            secret: TQ()
          })
        })
      },
      [oH.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: FH.extend({
          evt: Gb(oH.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: yb({
            quest_id: TQ(),
            is_enrolled: kQ(),
            enrolled_at: TQ().date()
          })
        })
      }
    };
    const GH = yb({}).nullable(),
      AH = yb({
        code: TQ()
      }),
      LH = yb({
        guilds: Vb(yb({
          id: TQ(),
          name: TQ()
        }))
      }),
      mH = yb({
        id: TQ(),
        name: TQ(),
        icon_url: TQ().optional(),
        members: Vb(dl)
      }),
      PH = yb({
        id: TQ(),
        type: Yl(El),
        guild_id: TQ().optional().nullable(),
        name: TQ().optional().nullable(),
        topic: TQ().optional().nullable(),
        bitrate: RQ().optional().nullable(),
        user_limit: RQ().optional().nullable(),
        position: RQ().optional().nullable(),
        voice_states: Vb(ul),
        messages: Vb(lH)
      }),
      rH = yb({
        channels: Vb(Ul)
      }),
      jH = (PH.nullable(), PH.nullable()),
      cH = PH.nullable(),
      hH = (yb({
        input: BH,
        output: BH,
        mode: qH,
        automatic_gain_control: kQ(),
        echo_cancellation: kQ(),
        noise_suppression: kQ(),
        qos: kQ(),
        silence_warning: kQ(),
        deaf: kQ(),
        mute: kQ()
      }), yb({
        evt: TQ()
      })),
      wH = yb({
        shortcut: vH
      }),
      dH = Wl,
      gH = yb({
        skus: Vb(VH)
      }),
      zH = yb({
        entitlements: Vb(yH)
      }),
      iH = Vb(yH).nullable(),
      uH = yb({
        use_interactive_pip: kQ()
      }),
      OH = yb({
        locale: TQ()
      }),
      WH = yb({
        enabled: kQ()
      }),
      tH = yb({
        permissions: JQ().or(TQ())
      }),
      EH = Ql(yb({
        opened: kQ().or(lb())
      }).default({
        opened: null
      })),
      UH = yb({
        iosKeyboardResizesView: rb(kQ())
      }),
      NH = cl.extend({
        cmd: Lb(jl),
        evt: lb()
      });

    function IH(YY) {
      let {
        cmd: QY,
        data: bY
      } = YY;
      switch (QY) {
        case jl.AUTHORIZE:
          return AH.parse(bY);
        case jl.CAPTURE_SHORTCUT:
          return wH.parse(bY);
        case jl.ENCOURAGE_HW_ACCELERATION:
          return WH.parse(bY);
        case jl.GET_CHANNEL:
          return PH.parse(bY);
        case jl.GET_CHANNELS:
          return rH.parse(bY);
        case jl.GET_CHANNEL_PERMISSIONS:
          return tH.parse(bY);
        case jl.GET_GUILD:
          return mH.parse(bY);
        case jl.GET_GUILDS:
          return LH.parse(bY);
        case jl.GET_PLATFORM_BEHAVIORS:
          return UH.parse(bY);
        case jl.GET_CHANNEL:
          return PH.parse(bY);
        case jl.SELECT_TEXT_CHANNEL:
          return cH.parse(bY);
        case jl.SELECT_VOICE_CHANNEL:
          return jH.parse(bY);
        case jl.SET_ACTIVITY:
          return dH.parse(bY);
        case jl.GET_SKUS_EMBEDDED:
          return gH.parse(bY);
        case jl.GET_ENTITLEMENTS_EMBEDDED:
          return zH.parse(bY);
        case jl.SET_CONFIG:
          return uH.parse(bY);
        case jl.START_PURCHASE:
          return iH.parse(bY);
        case jl.SUBSCRIBE:
        case jl.UNSUBSCRIBE:
          return hH.parse(bY);
        case jl.USER_SETTINGS_GET_LOCALE:
          return OH.parse(bY);
        case jl.OPEN_EXTERNAL_LINK:
          return EH.parse(bY);
        case jl.SET_ORIENTATION_LOCK_STATE:
        case jl.SET_CERTIFIED_DEVICES:
        case jl.SEND_ANALYTICS_EVENT:
        case jl.OPEN_INVITE_DIALOG:
        case jl.CAPTURE_LOG:
        case jl.GET_SKUS:
        case jl.GET_ENTITLEMENTS:
          return GH.parse(bY);
        case jl.AUTHENTICATE:
        case jl.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case jl.GET_QUEST:
        case jl.GET_QUEST_ENROLLMENT_STATUS:
        case jl.GET_RELATIONSHIPS:
        case jl.GET_USER:
        case jl.INITIATE_IMAGE_UPLOAD:
        case jl.INVITE_USER_EMBEDDED:
        case jl.OPEN_SHARE_MOMENT_DIALOG:
        case jl.QUEST_START_TIMER:
        case jl.REQUEST_PROXY_TICKET_REFRESH:
        case jl.SHARE_INTERACTION:
        case jl.SHARE_LINK:
          const {
            response: YY
          } = Pl[QY];
          return YY.parse(bY);
        default:
          ! function(YY, QY) {
            throw QY
          }(0, new Error(`Unrecognized command ${QY}`))
      }
    }
    yb({
      frame_id: TQ(),
      platform: Lb(Jb).optional().nullable()
    }), yb({
      v: Gb(1),
      encoding: Gb("json").optional(),
      client_id: TQ(),
      frame_id: TQ()
    });
    const sH = yb({
        code: RQ(),
        message: TQ().optional()
      }),
      nH = yb({
        evt: TQ().nullable(),
        nonce: TQ().nullable(),
        data: vb().nullable(),
        cmd: TQ()
      }).passthrough();

    function MH(YY) {
      const QY = nH.parse(YY);
      return null != QY.evt ? QY.evt === CH ? xH.parse(QY) : function(YY) {
        const QY = YY.evt;
        if (!(QY in oH)) throw new Error(`Unrecognized event type ${YY.evt}`);
        return DH[QY].payload.parse(YY)
      }(eH.parse(QY)) : function(YY) {
        return Object.assign(Object.assign({}, YY), {
          data: IH(YY)
        })
      }(NH.passthrough().parse(QY))
    }

    function aH(YY, QY, bY) {
      let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const HY = cl.extend({
        cmd: Gb(QY),
        data: bY
      });
      return async bY => {
        const vY = await YY({
          cmd: QY,
          args: bY,
          transfer: lY(bY)
        });
        return HY.parse(vY).data
      }
    }

    function XH(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const bY = Pl[YY].response,
        lY = cl.extend({
          cmd: Gb(YY),
          data: bY
        });
      return bY => async HY => {
        const vY = await bY({
          cmd: YY,
          args: HY,
          transfer: QY(HY)
        });
        return lY.parse(vY).data
      }
    }
    const TH = YY => aH(YY, jl.AUTHORIZE, AH),
      RH = YY => aH(YY, jl.CAPTURE_LOG, GH),
      SH = YY => aH(YY, jl.ENCOURAGE_HW_ACCELERATION, WH),
      JH = YY => aH(YY, jl.GET_CHANNEL, PH),
      kH = YY => aH(YY, jl.GET_ENTITLEMENTS_EMBEDDED, zH),
      Yv = YY => aH(YY, jl.GET_SKUS_EMBEDDED, gH),
      Qv = YY => aH(YY, jl.GET_CHANNEL_PERMISSIONS, tH),
      bv = YY => aH(YY, jl.GET_PLATFORM_BEHAVIORS, UH),
      lv = YY => aH(YY, jl.OPEN_EXTERNAL_LINK, EH),
      Hv = YY => aH(YY, jl.OPEN_INVITE_DIALOG, GH);
    Wl.Jf({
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
      type: Wl.shape.type.optional(),
      instance: Wl.shape.instance.optional()
    }).nullable();
    const vv = YY => aH(YY, jl.SET_ACTIVITY, dH),
      qv = YY => aH(YY, jl.SET_CONFIG, uH);
    const Bv = YY => ({
        lock_state: YY.lock_state,
        picture_in_picture_lock_state: YY.picture_in_picture_lock_state
      }),
      Vv = YY => function(YY) {
        let {
          sendCommand: QY,
          cmd: bY,
          response: lY,
          fallbackTransform: HY,
          transferTransform: vY = () => {}
        } = YY;
        const qY = cl.extend({
          cmd: Gb(bY),
          data: lY
        });
        return async YY => {
          try {
            const lY = await QY({
              cmd: bY,
              args: YY,
              transfer: vY(YY)
            });
            return qY.parse(lY).data
          } catch (lY) {
            if (lY.code === Rb.INVALID_PAYLOAD) {
              const lY = HY(YY),
                BY = await QY({
                  cmd: bY,
                  args: lY,
                  transfer: vY(lY)
                });
              return qY.parse(BY).data
            }
            throw lY
          }
        }
      }({
        sendCommand: YY,
        cmd: jl.SET_ORIENTATION_LOCK_STATE,
        response: GH,
        fallbackTransform: Bv
      }),
      yv = YY => aH(YY, jl.START_PURCHASE, iH),
      pv = YY => aH(YY, jl.USER_SETTINGS_GET_LOCALE, OH),
      Zv = XH(Al.AUTHENTICATE),
      fv = XH(Al.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      Cv = XH(Al.GET_QUEST),
      ov = XH(Al.GET_QUEST_ENROLLMENT_STATUS),
      Fv = XH(Al.GET_RELATIONSHIPS),
      xv = XH(Al.GET_USER),
      Kv = XH(Al.INITIATE_IMAGE_UPLOAD),
      ev = XH(Al.INVITE_USER_EMBEDDED),
      Dv = XH(Al.OPEN_SHARE_MOMENT_DIALOG),
      Gv = XH(Al.QUEST_START_TIMER),
      Av = XH(Al.REQUEST_PROXY_TICKET_REFRESH),
      Lv = XH(Al.SHARE_INTERACTION),
      mv = XH(Al.SHARE_LINK);
    class Pv extends Error {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(QY), this.code = YY, this.message = QY, this.name = "Discord SDK Error"
      }
    }
    const rv = ["log", "warn", "debug", "info", "error"];
    var jv = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let cv;
    const hv = new Uint8Array(16);
    const wv = [];
    for (let eq = 0; eq < 256; ++eq) wv.push((eq + 256).toString(16).slice(1));

    function dv(YY, QY, bY) {
      if (jv.randomUUID && !QY && !YY) return jv.randomUUID();
      const lY = (YY = YY || {}).random ?? YY.rng?.() ?? function() {
        if (!cv) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          cv = crypto.getRandomValues.bind(crypto)
        }
        return cv(hv)
      }();
      if (lY.length < 16) throw new Error("Random bytes length must be >= 16");
      return lY[6] = 15 & lY[6] | 64, lY[8] = 63 & lY[8] | 128,
        function(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (wv[YY[QY + 0]] + wv[YY[QY + 1]] + wv[YY[QY + 2]] + wv[YY[QY + 3]] + "-" + wv[YY[QY + 4]] + wv[YY[QY + 5]] + "-" + wv[YY[QY + 6]] + wv[YY[QY + 7]] + "-" + wv[YY[QY + 8]] + wv[YY[QY + 9]] + "-" + wv[YY[QY + 10]] + wv[YY[QY + 11]] + wv[YY[QY + 12]] + wv[YY[QY + 13]] + wv[YY[QY + 14]] + wv[YY[QY + 15]]).toLowerCase()
        }(lY)
    }
    var gv;
    ! function(YY) {
      YY[YY.HANDSHAKE = 0] = "HANDSHAKE", YY[YY.FRAME = 1] = "FRAME", YY[YY.CLOSE = 2] = "CLOSE", YY[YY.HELLO = 3] = "HELLO"
    }(gv || (gv = {}));
    const zv = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class iv {
      getTransfer(YY) {
        var QY;
        switch (YY.cmd) {
          case jl.SUBSCRIBE:
          case jl.UNSUBSCRIBE:
            return;
          default:
            return null !== (QY = YY.transfer) && void 0 !== QY ? QY : void 0
        }
      }
      constructor(YY, QY) {
        var bY;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new ZY, this.pendingCommands = new Map, this.sendCommand = YY => {
            var QY;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const bY = dv();
            null === (QY = this.source) || void 0 === QY || QY.postMessage([gv.FRAME, Object.assign(Object.assign({}, YY), {
              nonce: bY
            })], this.sourceOrigin, this.getTransfer(YY));
            return new Promise(((YY, QY) => {
              this.pendingCommands.set(bY, {
                resolve: YY,
                reject: QY
              })
            }))
          }, this.commands = (bY = this.sendCommand, {
            authorize: TH(bY),
            captureLog: RH(bY),
            encourageHardwareAcceleration: SH(bY),
            getChannel: JH(bY),
            getChannelPermissions: Qv(bY),
            getEntitlements: kH(bY),
            getPlatformBehaviors: bv(bY),
            getSkus: Yv(bY),
            openExternalLink: lv(bY),
            openInviteDialog: Hv(bY),
            setActivity: vv(bY),
            setConfig: qv(bY),
            setOrientationLockState: Vv(bY),
            startPurchase: yv(bY),
            userSettingsGetLocale: pv(bY),
            getInstanceConnectedParticipants: fv(bY),
            authenticate: Zv(bY),
            getActivityInstanceConnectedParticipants: fv(bY),
            getQuest: Cv(bY),
            getQuestEnrollmentStatus: ov(bY),
            getRelationships: Fv(bY),
            getUser: xv(bY),
            initiateImageUpload: Kv(bY),
            inviteUserEmbedded: ev(bY),
            openShareMomentDialog: Dv(bY),
            questStartTimer: Gv(bY),
            requestProxyTicketRefresh: Av(bY),
            shareInteraction: Lv(bY),
            shareLink: mv(bY)
          }), this.handleMessage = YY => {
            if (!zv.has(YY.origin)) return;
            const QY = YY.data;
            if (!Array.isArray(QY)) return;
            const [bY, lY] = QY;
            switch (bY) {
              case gv.HELLO:
                return;
              case gv.CLOSE:
                return this.handleClose(lY);
              case gv.HANDSHAKE:
                return this.handleHandshake();
              case gv.FRAME:
                return this.handleFrame(lY);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = YY, this.configuration = null !== QY && void 0 !== QY ? QY : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = Jb.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const lY = new URLSearchParams(this._getSearch()),
          HY = lY.get("frame_id");
        if (!HY) throw new Error("frame_id query param is not defined");
        this.frameId = HY;
        const vY = lY.get("instance_id");
        if (!vY) throw new Error("instance_id query param is not defined");
        this.instanceId = vY;
        const qY = lY.get("platform");
        if (!qY) throw new Error("platform query param is not defined");
        if (qY !== Jb.DESKTOP && qY !== Jb.MOBILE) throw new Error(`Invalid query param "platform" of "${qY}". Valid values are "${Jb.DESKTOP}" or "${Jb.MOBILE}"`);
        this.platform = qY, this.customId = lY.get("custom_id"), this.referrerId = lY.get("referrer_id"), this.guildId = lY.get("guild_id"), this.channelId = lY.get("channel_id"), this.locationId = lY.get("location_id"), this.mobileAppVersion = lY.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var YY;
          return [null !== (YY = window.parent.opener) && void 0 !== YY ? YY : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(YY, QY) {
        var bY;
        window.removeEventListener("message", this.handleMessage);
        const lY = dv();
        null === (bY = this.source) || void 0 === bY || bY.postMessage([gv.CLOSE, {
          code: YY,
          message: QY,
          nonce: lY
        }], this.sourceOrigin)
      }
      async subscribe(YY, QY) {
        for (var bY = arguments.length, lY = new Array(bY > 2 ? bY - 2 : 0), HY = 2; HY < bY; HY++) lY[HY - 2] = arguments[HY];
        const [vY] = lY, qY = this.eventBus.listenerCount(YY), BY = this.eventBus.on(YY, QY);
        return Object.values(oH).includes(YY) && YY !== oH.READY && 0 === qY && await this.sendCommand({
          cmd: jl.SUBSCRIBE,
          args: vY,
          evt: YY
        }), BY
      }
      async unsubscribe(YY, QY) {
        for (var bY = arguments.length, lY = new Array(bY > 2 ? bY - 2 : 0), HY = 2; HY < bY; HY++) lY[HY - 2] = arguments[HY];
        const [vY] = lY;
        return YY !== oH.READY && 1 === this.eventBus.listenerCount(YY) && await this.sendCommand({
          cmd: jl.UNSUBSCRIBE,
          evt: YY,
          args: vY
        }), this.eventBus.off(YY, QY)
      }
      async ready() {
        this.isReady || await new Promise((YY => {
          this.eventBus.once(oH.READY, YY)
        }))
      }
      parseMajorMobileVersion() {
        if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
          return parseInt(this.mobileAppVersion.split(".")[0])
        } catch (YY) {
          return -1
        }
        return -1
      }
      handshake() {
        var YY;
        const QY = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          bY = this.parseMajorMobileVersion();
        (this.platform === Jb.DESKTOP || bY >= 250) && (QY.sdk_version = this.sdkVersion), null === (YY = this.source) || void 0 === YY || YY.postMessage([gv.HANDSHAKE, QY], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(oH.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const YY = (YY, QY) => {
          this.commands.captureLog({
            level: YY,
            message: QY
          })
        };
        rv.forEach((QY => {
          ! function(YY, QY, bY) {
            const lY = YY[QY],
              HY = YY;
            lY && (YY[QY] = function() {
              const YY = [].slice.call(arguments),
                vY = "" + YY.join(" ");
              bY(QY, vY), lY.apply(HY, YY)
            })
          }(console, QY, YY)
        }))
      }
      handleClose(YY) {
        sH.parse(YY)
      }
      handleHandshake() {}
      handleFrame(YY) {
        var QY, bY;
        let lY;
        try {
          lY = MH(YY)
        } catch (HY) {
          return console.error("Failed to parse", YY), void console.error(HY)
        }
        if ("DISPATCH" === lY.cmd) this.eventBus.emit(lY.evt, lY.data);
        else {
          if (lY.evt === CH) {
            if (null != lY.nonce) return null === (QY = this.pendingCommands.get(lY.nonce)) || void 0 === QY || QY.reject(lY.data), void this.pendingCommands.delete(lY.nonce);
            this.eventBus.emit("error", new Pv(lY.data.code, lY.data.message))
          }
          if (null == lY.nonce) return void console.error("Missing nonce", YY);
          null === (bY = this.pendingCommands.get(lY.nonce)) || void 0 === bY || bY.resolve(lY), this.pendingCommands.delete(lY.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var uv, Ov = 1e9,
      Wv = !0,
      tv = "[DecimalError] ",
      Ev = tv + "Invalid argument: ",
      Uv = tv + "Exponent out of range: ",
      Nv = Math.floor,
      Iv = Math.pow,
      sv = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      nv = 1e7,
      Mv = 9007199254740991,
      av = Nv(1286742750677284.5),
      Xv = {};

    function Tv(YY, QY) {
      var bY, lY, HY, vY, qY, BY, VY, yY, pY = YY.constructor,
        ZY = pY.precision;
      if (!YY.s || !QY.s) return QY.s || (QY = new pY(YY)), Wv ? vq(QY, ZY) : QY;
      if (VY = YY.d, yY = QY.d, qY = YY.e, HY = QY.e, VY = VY.slice(), vY = qY - HY) {
        for (vY < 0 ? (lY = VY, vY = -vY, BY = yY.length) : (lY = yY, HY = qY, BY = VY.length), vY > (BY = (qY = Math.ceil(ZY / 7)) > BY ? qY + 1 : BY + 1) && (vY = BY, lY.length = 1), lY.reverse(); vY--;) lY.push(0);
        lY.reverse()
      }
      for ((BY = VY.length) - (vY = yY.length) < 0 && (vY = BY, lY = yY, yY = VY, VY = lY), bY = 0; vY;) bY = (VY[--vY] = VY[vY] + yY[vY] + bY) / nv | 0, VY[vY] %= nv;
      for (bY && (VY.unshift(bY), ++HY), BY = VY.length; 0 == VY[--BY];) VY.pop();
      return QY.d = VY, QY.e = HY, Wv ? vq(QY, ZY) : QY
    }

    function Rv(YY, QY, bY) {
      if (YY !== ~~YY || YY < QY || YY > bY) throw Error(Ev + YY)
    }

    function Sv(YY) {
      var QY, bY, lY, HY = YY.length - 1,
        vY = "",
        qY = YY[0];
      if (HY > 0) {
        for (vY += qY, QY = 1; QY < HY; QY++)(bY = 7 - (lY = YY[QY] + "").length) && (vY += bq(bY)), vY += lY;
        (bY = 7 - (lY = (qY = YY[QY]) + "").length) && (vY += bq(bY))
      } else if (0 === qY) return "0";
      for (; qY % 10 === 0;) qY /= 10;
      return vY + qY
    }
    Xv.absoluteValue = Xv.abs = function() {
      var YY = new this.constructor(this);
      return YY.s && (YY.s = 1), YY
    }, Xv.comparedTo = Xv.cmp = function(YY) {
      var QY, bY, lY, HY, vY = this;
      if (YY = new vY.constructor(YY), vY.s !== YY.s) return vY.s || -YY.s;
      if (vY.e !== YY.e) return vY.e > YY.e ^ vY.s < 0 ? 1 : -1;
      for (QY = 0, bY = (lY = vY.d.length) < (HY = YY.d.length) ? lY : HY; QY < bY; ++QY)
        if (vY.d[QY] !== YY.d[QY]) return vY.d[QY] > YY.d[QY] ^ vY.s < 0 ? 1 : -1;
      return lY === HY ? 0 : lY > HY ^ vY.s < 0 ? 1 : -1
    }, Xv.decimalPlaces = Xv.dp = function() {
      var YY = this,
        QY = YY.d.length - 1,
        bY = 7 * (QY - YY.e);
      if (QY = YY.d[QY])
        for (; QY % 10 == 0; QY /= 10) bY--;
      return bY < 0 ? 0 : bY
    }, Xv.dividedBy = Xv.div = function(YY) {
      return Jv(this, new this.constructor(YY))
    }, Xv.dividedToIntegerBy = Xv.idiv = function(YY) {
      var QY = this.constructor;
      return vq(Jv(this, new QY(YY), 0, 1), QY.precision)
    }, Xv.equals = Xv.eq = function(YY) {
      return !this.cmp(YY)
    }, Xv.exponent = function() {
      return Yq(this)
    }, Xv.greaterThan = Xv.gt = function(YY) {
      return this.cmp(YY) > 0
    }, Xv.greaterThanOrEqualTo = Xv.gte = function(YY) {
      return this.cmp(YY) >= 0
    }, Xv.isInteger = Xv.isint = function() {
      return this.e > this.d.length - 2
    }, Xv.isNegative = Xv.isneg = function() {
      return this.s < 0
    }, Xv.isPositive = Xv.ispos = function() {
      return this.s > 0
    }, Xv.isZero = function() {
      return 0 === this.s
    }, Xv.lessThan = Xv.lt = function(YY) {
      return this.cmp(YY) < 0
    }, Xv.lessThanOrEqualTo = Xv.lte = function(YY) {
      return this.cmp(YY) < 1
    }, Xv.logarithm = Xv.log = function(YY) {
      var QY, bY = this,
        lY = bY.constructor,
        HY = lY.precision,
        vY = HY + 5;
      if (void 0 === YY) YY = new lY(10);
      else if ((YY = new lY(YY)).s < 1 || YY.eq(uv)) throw Error(tv + "NaN");
      if (bY.s < 1) throw Error(tv + (bY.s ? "NaN" : "-Infinity"));
      return bY.eq(uv) ? new lY(0) : (Wv = !1, QY = Jv(lq(bY, vY), lq(YY, vY), vY), Wv = !0, vq(QY, HY))
    }, Xv.minus = Xv.sub = function(YY) {
      var QY = this;
      return YY = new QY.constructor(YY), QY.s == YY.s ? qq(QY, YY) : Tv(QY, (YY.s = -YY.s, YY))
    }, Xv.modulo = Xv.mod = function(YY) {
      var QY, bY = this,
        lY = bY.constructor,
        HY = lY.precision;
      if (!(YY = new lY(YY)).s) throw Error(tv + "NaN");
      return bY.s ? (Wv = !1, QY = Jv(bY, YY, 0, 1).times(YY), Wv = !0, bY.minus(QY)) : vq(new lY(bY), HY)
    }, Xv.naturalExponential = Xv.exp = function() {
      return kv(this)
    }, Xv.naturalLogarithm = Xv.ln = function() {
      return lq(this)
    }, Xv.negated = Xv.neg = function() {
      var YY = new this.constructor(this);
      return YY.s = -YY.s || 0, YY
    }, Xv.plus = Xv.add = function(YY) {
      var QY = this;
      return YY = new QY.constructor(YY), QY.s == YY.s ? Tv(QY, YY) : qq(QY, (YY.s = -YY.s, YY))
    }, Xv.precision = Xv.sd = function(YY) {
      var QY, bY, lY, HY = this;
      if (void 0 !== YY && YY !== !!YY && 1 !== YY && 0 !== YY) throw Error(Ev + YY);
      if (QY = Yq(HY) + 1, bY = 7 * (lY = HY.d.length - 1) + 1, lY = HY.d[lY]) {
        for (; lY % 10 == 0; lY /= 10) bY--;
        for (lY = HY.d[0]; lY >= 10; lY /= 10) bY++
      }
      return YY && QY > bY ? QY : bY
    }, Xv.squareRoot = Xv.sqrt = function() {
      var YY, QY, bY, lY, HY, vY, qY, BY = this,
        VY = BY.constructor;
      if (BY.s < 1) {
        if (!BY.s) return new VY(0);
        throw Error(tv + "NaN")
      }
      for (YY = Yq(BY), Wv = !1, 0 == (HY = Math.sqrt(+BY)) || HY == 1 / 0 ? (((QY = Sv(BY.d)).length + YY) % 2 == 0 && (QY += "0"), HY = Math.sqrt(QY), YY = Nv((YY + 1) / 2) - (YY < 0 || YY % 2), lY = new VY(QY = HY == 1 / 0 ? "5e" + YY : (QY = HY.toExponential()).slice(0, QY.indexOf("e") + 1) + YY)) : lY = new VY(HY.toString()), HY = qY = (bY = VY.precision) + 3;;)
        if (lY = (vY = lY).plus(Jv(BY, vY, qY + 2)).times(.5), Sv(vY.d).slice(0, qY) === (QY = Sv(lY.d)).slice(0, qY)) {
          if (QY = QY.slice(qY - 3, qY + 1), HY == qY && "4999" == QY) {
            if (vq(vY, bY + 1, 0), vY.times(vY).eq(BY)) {
              lY = vY;
              break
            }
          } else if ("9999" != QY) break;
          qY += 4
        } return Wv = !0, vq(lY, bY)
    }, Xv.times = Xv.mul = function(YY) {
      var QY, bY, lY, HY, vY, qY, BY, VY, yY, pY = this,
        ZY = pY.constructor,
        fY = pY.d,
        CY = (YY = new ZY(YY)).d;
      if (!pY.s || !YY.s) return new ZY(0);
      for (YY.s *= pY.s, bY = pY.e + YY.e, (VY = fY.length) < (yY = CY.length) && (vY = fY, fY = CY, CY = vY, qY = VY, VY = yY, yY = qY), vY = [], lY = qY = VY + yY; lY--;) vY.push(0);
      for (lY = yY; --lY >= 0;) {
        for (QY = 0, HY = VY + lY; HY > lY;) BY = vY[HY] + CY[lY] * fY[HY - lY - 1] + QY, vY[HY--] = BY % nv | 0, QY = BY / nv | 0;
        vY[HY] = (vY[HY] + QY) % nv | 0
      }
      for (; !vY[--qY];) vY.pop();
      return QY ? ++bY : vY.shift(), YY.d = vY, YY.e = bY, Wv ? vq(YY, ZY.precision) : YY
    }, Xv.toDecimalPlaces = Xv.todp = function(YY, QY) {
      var bY = this,
        lY = bY.constructor;
      return bY = new lY(bY), void 0 === YY ? bY : (Rv(YY, 0, Ov), void 0 === QY ? QY = lY.rounding : Rv(QY, 0, 8), vq(bY, YY + Yq(bY) + 1, QY))
    }, Xv.toExponential = function(YY, QY) {
      var bY, lY = this,
        HY = lY.constructor;
      return void 0 === YY ? bY = Bq(lY, !0) : (Rv(YY, 0, Ov), void 0 === QY ? QY = HY.rounding : Rv(QY, 0, 8), bY = Bq(lY = vq(new HY(lY), YY + 1, QY), !0, YY + 1)), bY
    }, Xv.toFixed = function(YY, QY) {
      var bY, lY, HY = this,
        vY = HY.constructor;
      return void 0 === YY ? Bq(HY) : (Rv(YY, 0, Ov), void 0 === QY ? QY = vY.rounding : Rv(QY, 0, 8), bY = Bq((lY = vq(new vY(HY), YY + Yq(HY) + 1, QY)).abs(), !1, YY + Yq(lY) + 1), HY.isneg() && !HY.isZero() ? "-" + bY : bY)
    }, Xv.toInteger = Xv.toint = function() {
      var YY = this,
        QY = YY.constructor;
      return vq(new QY(YY), Yq(YY) + 1, QY.rounding)
    }, Xv.toNumber = function() {
      return +this
    }, Xv.toPower = Xv.pow = function(YY) {
      var QY, bY, lY, HY, vY, qY, BY = this,
        VY = BY.constructor,
        yY = +(YY = new VY(YY));
      if (!YY.s) return new VY(uv);
      if (!(BY = new VY(BY)).s) {
        if (YY.s < 1) throw Error(tv + "Infinity");
        return BY
      }
      if (BY.eq(uv)) return BY;
      if (lY = VY.precision, YY.eq(uv)) return vq(BY, lY);
      if (qY = (QY = YY.e) >= (bY = YY.d.length - 1), vY = BY.s, qY) {
        if ((bY = yY < 0 ? -yY : yY) <= Mv) {
          for (HY = new VY(uv), QY = Math.ceil(lY / 7 + 4), Wv = !1; bY % 2 && Vq((HY = HY.times(BY)).d, QY), 0 !== (bY = Nv(bY / 2));) Vq((BY = BY.times(BY)).d, QY);
          return Wv = !0, YY.s < 0 ? new VY(uv).div(HY) : vq(HY, lY)
        }
      } else if (vY < 0) throw Error(tv + "NaN");
      return vY = vY < 0 && 1 & YY.d[Math.max(QY, bY)] ? -1 : 1, BY.s = 1, Wv = !1, HY = YY.times(lq(BY, lY + 12)), Wv = !0, (HY = kv(HY)).s = vY, HY
    }, Xv.toPrecision = function(YY, QY) {
      var bY, lY, HY = this,
        vY = HY.constructor;
      return void 0 === YY ? lY = Bq(HY, (bY = Yq(HY)) <= vY.toExpNeg || bY >= vY.toExpPos) : (Rv(YY, 1, Ov), void 0 === QY ? QY = vY.rounding : Rv(QY, 0, 8), lY = Bq(HY = vq(new vY(HY), YY, QY), YY <= (bY = Yq(HY)) || bY <= vY.toExpNeg, YY)), lY
    }, Xv.toSignificantDigits = Xv.tosd = function(YY, QY) {
      var bY = this.constructor;
      return void 0 === YY ? (YY = bY.precision, QY = bY.rounding) : (Rv(YY, 1, Ov), void 0 === QY ? QY = bY.rounding : Rv(QY, 0, 8)), vq(new bY(this), YY, QY)
    }, Xv.toString = Xv.valueOf = Xv.val = Xv.toJSON = Xv[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var YY = this,
        QY = Yq(YY),
        bY = YY.constructor;
      return Bq(YY, QY <= bY.toExpNeg || QY >= bY.toExpPos)
    };
    var Jv = function() {
      function YY(YY, QY) {
        var bY, lY = 0,
          HY = YY.length;
        for (YY = YY.slice(); HY--;) bY = YY[HY] * QY + lY, YY[HY] = bY % nv | 0, lY = bY / nv | 0;
        return lY && YY.unshift(lY), YY
      }

      function QY(YY, QY, bY, lY) {
        var HY, vY;
        if (bY != lY) vY = bY > lY ? 1 : -1;
        else
          for (HY = vY = 0; HY < bY; HY++)
            if (YY[HY] != QY[HY]) {
              vY = YY[HY] > QY[HY] ? 1 : -1;
              break
            } return vY
      }

      function bY(YY, QY, bY) {
        for (var lY = 0; bY--;) YY[bY] -= lY, lY = YY[bY] < QY[bY] ? 1 : 0, YY[bY] = lY * nv + YY[bY] - QY[bY];
        for (; !YY[0] && YY.length > 1;) YY.shift()
      }
      return function(lY, HY, vY, qY) {
        var BY, VY, yY, pY, ZY, fY, CY, oY, FY, xY, KY, eY, DY, GY, AY, LY, mY, PY, rY = lY.constructor,
          jY = lY.s == HY.s ? 1 : -1,
          cY = lY.d,
          hY = HY.d;
        if (!lY.s) return new rY(lY);
        if (!HY.s) throw Error(tv + "Division by zero");
        for (VY = lY.e - HY.e, mY = hY.length, AY = cY.length, oY = (CY = new rY(jY)).d = [], yY = 0; hY[yY] == (cY[yY] || 0);) ++yY;
        if (hY[yY] > (cY[yY] || 0) && --VY, (eY = null == vY ? vY = rY.precision : qY ? vY + (Yq(lY) - Yq(HY)) + 1 : vY) < 0) return new rY(0);
        if (eY = eY / 7 + 2 | 0, yY = 0, 1 == mY)
          for (pY = 0, hY = hY[0], eY++;
            (yY < AY || pY) && eY--; yY++) DY = pY * nv + (cY[yY] || 0), oY[yY] = DY / hY | 0, pY = DY % hY | 0;
        else {
          for ((pY = nv / (hY[0] + 1) | 0) > 1 && (hY = YY(hY, pY), cY = YY(cY, pY), mY = hY.length, AY = cY.length), GY = mY, xY = (FY = cY.slice(0, mY)).length; xY < mY;) FY[xY++] = 0;
          (PY = hY.slice()).unshift(0), LY = hY[0], hY[1] >= nv / 2 && ++LY;
          do {
            pY = 0, (BY = QY(hY, FY, mY, xY)) < 0 ? (KY = FY[0], mY != xY && (KY = KY * nv + (FY[1] || 0)), (pY = KY / LY | 0) > 1 ? (pY >= nv && (pY = nv - 1), 1 == (BY = QY(ZY = YY(hY, pY), FY, fY = ZY.length, xY = FY.length)) && (pY--, bY(ZY, mY < fY ? PY : hY, fY))) : (0 == pY && (BY = pY = 1), ZY = hY.slice()), (fY = ZY.length) < xY && ZY.unshift(0), bY(FY, ZY, xY), -1 == BY && (BY = QY(hY, FY, mY, xY = FY.length)) < 1 && (pY++, bY(FY, mY < xY ? PY : hY, xY)), xY = FY.length) : 0 === BY && (pY++, FY = [0]), oY[yY++] = pY, BY && FY[0] ? FY[xY++] = cY[GY] || 0 : (FY = [cY[GY]], xY = 1)
          } while ((GY++ < AY || void 0 !== FY[0]) && eY--)
        }
        return oY[0] || oY.shift(), CY.e = VY, vq(CY, qY ? vY + Yq(CY) + 1 : vY)
      }
    }();

    function kv(YY, QY) {
      var bY, lY, HY, vY, qY, BY = 0,
        VY = 0,
        yY = YY.constructor,
        pY = yY.precision;
      if (Yq(YY) > 16) throw Error(Uv + Yq(YY));
      if (!YY.s) return new yY(uv);
      for (null == QY ? (Wv = !1, qY = pY) : qY = QY, vY = new yY(.03125); YY.abs().gte(.1);) YY = YY.times(vY), VY += 5;
      for (qY += Math.log(Iv(2, VY)) / Math.LN10 * 2 + 5 | 0, bY = lY = HY = new yY(uv), yY.precision = qY;;) {
        if (lY = vq(lY.times(YY), qY), bY = bY.times(++BY), Sv((vY = HY.plus(Jv(lY, bY, qY))).d).slice(0, qY) === Sv(HY.d).slice(0, qY)) {
          for (; VY--;) HY = vq(HY.times(HY), qY);
          return yY.precision = pY, null == QY ? (Wv = !0, vq(HY, pY)) : HY
        }
        HY = vY
      }
    }

    function Yq(YY) {
      for (var QY = 7 * YY.e, bY = YY.d[0]; bY >= 10; bY /= 10) QY++;
      return QY
    }

    function Qq(YY, QY, bY) {
      if (QY > YY.LN10.sd()) throw Wv = !0, bY && (YY.precision = bY), Error(tv + "LN10 precision limit exceeded");
      return vq(new YY(YY.LN10), QY)
    }

    function bq(YY) {
      for (var QY = ""; YY--;) QY += "0";
      return QY
    }

    function lq(YY, QY) {
      var bY, lY, HY, vY, qY, BY, VY, yY, pY, ZY = 1,
        fY = YY,
        CY = fY.d,
        oY = fY.constructor,
        FY = oY.precision;
      if (fY.s < 1) throw Error(tv + (fY.s ? "NaN" : "-Infinity"));
      if (fY.eq(uv)) return new oY(0);
      if (null == QY ? (Wv = !1, yY = FY) : yY = QY, fY.eq(10)) return null == QY && (Wv = !0), Qq(oY, yY);
      if (yY += 10, oY.precision = yY, lY = (bY = Sv(CY)).charAt(0), vY = Yq(fY), !(Math.abs(vY) < 15e14)) return VY = Qq(oY, yY + 2, FY).times(vY + ""), fY = lq(new oY(lY + "." + bY.slice(1)), yY - 10).plus(VY), oY.precision = FY, null == QY ? (Wv = !0, vq(fY, FY)) : fY;
      for (; lY < 7 && 1 != lY || 1 == lY && bY.charAt(1) > 3;) lY = (bY = Sv((fY = fY.times(YY)).d)).charAt(0), ZY++;
      for (vY = Yq(fY), lY > 1 ? (fY = new oY("0." + bY), vY++) : fY = new oY(lY + "." + bY.slice(1)), BY = qY = fY = Jv(fY.minus(uv), fY.plus(uv), yY), pY = vq(fY.times(fY), yY), HY = 3;;) {
        if (qY = vq(qY.times(pY), yY), Sv((VY = BY.plus(Jv(qY, new oY(HY), yY))).d).slice(0, yY) === Sv(BY.d).slice(0, yY)) return BY = BY.times(2), 0 !== vY && (BY = BY.plus(Qq(oY, yY + 2, FY).times(vY + ""))), BY = Jv(BY, new oY(ZY), yY), oY.precision = FY, null == QY ? (Wv = !0, vq(BY, FY)) : BY;
        BY = VY, HY += 2
      }
    }

    function Hq(YY, QY) {
      var bY, lY, HY;
      for ((bY = QY.indexOf(".")) > -1 && (QY = QY.replace(".", "")), (lY = QY.search(/e/i)) > 0 ? (bY < 0 && (bY = lY), bY += +QY.slice(lY + 1), QY = QY.substring(0, lY)) : bY < 0 && (bY = QY.length), lY = 0; 48 === QY.charCodeAt(lY);) ++lY;
      for (HY = QY.length; 48 === QY.charCodeAt(HY - 1);) --HY;
      if (QY = QY.slice(lY, HY)) {
        if (HY -= lY, bY = bY - lY - 1, YY.e = Nv(bY / 7), YY.d = [], lY = (bY + 1) % 7, bY < 0 && (lY += 7), lY < HY) {
          for (lY && YY.d.push(+QY.slice(0, lY)), HY -= 7; lY < HY;) YY.d.push(+QY.slice(lY, lY += 7));
          lY = 7 - (QY = QY.slice(lY)).length
        } else lY -= HY;
        for (; lY--;) QY += "0";
        if (YY.d.push(+QY), Wv && (YY.e > av || YY.e < -av)) throw Error(Uv + bY)
      } else YY.s = 0, YY.e = 0, YY.d = [0];
      return YY
    }

    function vq(YY, QY, bY) {
      var lY, HY, vY, qY, BY, VY, yY, pY, ZY = YY.d;
      for (qY = 1, vY = ZY[0]; vY >= 10; vY /= 10) qY++;
      if ((lY = QY - qY) < 0) lY += 7, HY = QY, yY = ZY[pY = 0];
      else {
        if ((pY = Math.ceil((lY + 1) / 7)) >= (vY = ZY.length)) return YY;
        for (yY = vY = ZY[pY], qY = 1; vY >= 10; vY /= 10) qY++;
        HY = (lY %= 7) - 7 + qY
      }
      if (void 0 !== bY && (BY = yY / (vY = Iv(10, qY - HY - 1)) % 10 | 0, VY = QY < 0 || void 0 !== ZY[pY + 1] || yY % vY, VY = bY < 4 ? (BY || VY) && (0 == bY || bY == (YY.s < 0 ? 3 : 2)) : BY > 5 || 5 == BY && (4 == bY || VY || 6 == bY && (lY > 0 ? HY > 0 ? yY / Iv(10, qY - HY) : 0 : ZY[pY - 1]) % 10 & 1 || bY == (YY.s < 0 ? 8 : 7))), QY < 1 || !ZY[0]) return VY ? (vY = Yq(YY), ZY.length = 1, QY = QY - vY - 1, ZY[0] = Iv(10, (7 - QY % 7) % 7), YY.e = Nv(-QY / 7) || 0) : (ZY.length = 1, ZY[0] = YY.e = YY.s = 0), YY;
      if (0 == lY ? (ZY.length = pY, vY = 1, pY--) : (ZY.length = pY + 1, vY = Iv(10, 7 - lY), ZY[pY] = HY > 0 ? (yY / Iv(10, qY - HY) % Iv(10, HY) | 0) * vY : 0), VY)
        for (;;) {
          if (0 == pY) {
            (ZY[0] += vY) == nv && (ZY[0] = 1, ++YY.e);
            break
          }
          if (ZY[pY] += vY, ZY[pY] != nv) break;
          ZY[pY--] = 0, vY = 1
        }
      for (lY = ZY.length; 0 === ZY[--lY];) ZY.pop();
      if (Wv && (YY.e > av || YY.e < -av)) throw Error(Uv + Yq(YY));
      return YY
    }

    function qq(YY, QY) {
      var bY, lY, HY, vY, qY, BY, VY, yY, pY, ZY, fY = YY.constructor,
        CY = fY.precision;
      if (!YY.s || !QY.s) return QY.s ? QY.s = -QY.s : QY = new fY(YY), Wv ? vq(QY, CY) : QY;
      if (VY = YY.d, ZY = QY.d, lY = QY.e, yY = YY.e, VY = VY.slice(), qY = yY - lY) {
        for ((pY = qY < 0) ? (bY = VY, qY = -qY, BY = ZY.length) : (bY = ZY, lY = yY, BY = VY.length), qY > (HY = Math.max(Math.ceil(CY / 7), BY) + 2) && (qY = HY, bY.length = 1), bY.reverse(), HY = qY; HY--;) bY.push(0);
        bY.reverse()
      } else {
        for ((pY = (HY = VY.length) < (BY = ZY.length)) && (BY = HY), HY = 0; HY < BY; HY++)
          if (VY[HY] != ZY[HY]) {
            pY = VY[HY] < ZY[HY];
            break
          } qY = 0
      }
      for (pY && (bY = VY, VY = ZY, ZY = bY, QY.s = -QY.s), BY = VY.length, HY = ZY.length - BY; HY > 0; --HY) VY[BY++] = 0;
      for (HY = ZY.length; HY > qY;) {
        if (VY[--HY] < ZY[HY]) {
          for (vY = HY; vY && 0 === VY[--vY];) VY[vY] = nv - 1;
          --VY[vY], VY[HY] += nv
        }
        VY[HY] -= ZY[HY]
      }
      for (; 0 === VY[--BY];) VY.pop();
      for (; 0 === VY[0]; VY.shift()) --lY;
      return VY[0] ? (QY.d = VY, QY.e = lY, Wv ? vq(QY, CY) : QY) : new fY(0)
    }

    function Bq(YY, QY, bY) {
      var lY, HY = Yq(YY),
        vY = Sv(YY.d),
        qY = vY.length;
      return QY ? (bY && (lY = bY - qY) > 0 ? vY = vY.charAt(0) + "." + vY.slice(1) + bq(lY) : qY > 1 && (vY = vY.charAt(0) + "." + vY.slice(1)), vY = vY + (HY < 0 ? "e" : "e+") + HY) : HY < 0 ? (vY = "0." + bq(-HY - 1) + vY, bY && (lY = bY - qY) > 0 && (vY += bq(lY))) : HY >= qY ? (vY += bq(HY + 1 - qY), bY && (lY = bY - HY - 1) > 0 && (vY = vY + "." + bq(lY))) : ((lY = HY + 1) < qY && (vY = vY.slice(0, lY) + "." + vY.slice(lY)), bY && (lY = bY - qY) > 0 && (HY + 1 === qY && (vY += "."), vY += bq(lY))), YY.s < 0 ? "-" + vY : vY
    }

    function Vq(YY, QY) {
      if (YY.length > QY) return YY.length = QY, !0
    }

    function yq(YY) {
      if (!YY || "object" !== typeof YY) throw Error(tv + "Object expected");
      var QY, bY, lY, HY = ["precision", 1, Ov, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (QY = 0; QY < HY.length; QY += 3)
        if (void 0 !== (lY = YY[bY = HY[QY]])) {
          if (!(Nv(lY) === lY && lY >= HY[QY + 1] && lY <= HY[QY + 2])) throw Error(Ev + bY + ": " + lY);
          this[bY] = lY
        } if (void 0 !== (lY = YY[bY = "LN10"])) {
        if (lY != Math.LN10) throw Error(Ev + bY + ": " + lY);
        this[bY] = new this(lY)
      }
      return this
    }
    var pq = function YY(QY) {
      var bY, lY, HY;

      function vY(YY) {
        var QY = this;
        if (!(QY instanceof vY)) return new vY(YY);
        if (QY.constructor = vY, YY instanceof vY) return QY.s = YY.s, QY.e = YY.e, void(QY.d = (YY = YY.d) ? YY.slice() : YY);
        if ("number" === typeof YY) {
          if (0 * YY !== 0) throw Error(Ev + YY);
          if (YY > 0) QY.s = 1;
          else {
            if (!(YY < 0)) return QY.s = 0, QY.e = 0, void(QY.d = [0]);
            YY = -YY, QY.s = -1
          }
          return YY === ~~YY && YY < 1e7 ? (QY.e = 0, void(QY.d = [YY])) : Hq(QY, YY.toString())
        }
        if ("string" !== typeof YY) throw Error(Ev + YY);
        if (45 === YY.charCodeAt(0) ? (YY = YY.slice(1), QY.s = -1) : QY.s = 1, !sv.test(YY)) throw Error(Ev + YY);
        Hq(QY, YY)
      }
      if (vY.prototype = Xv, vY.ROUND_UP = 0, vY.ROUND_DOWN = 1, vY.ROUND_CEIL = 2, vY.ROUND_FLOOR = 3, vY.ROUND_HALF_UP = 4, vY.ROUND_HALF_DOWN = 5, vY.ROUND_HALF_EVEN = 6, vY.ROUND_HALF_CEIL = 7, vY.ROUND_HALF_FLOOR = 8, vY.clone = YY, vY.config = vY.set = yq, void 0 === QY && (QY = {}), QY)
        for (HY = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], bY = 0; bY < HY.length;) QY.hasOwnProperty(lY = HY[bY++]) || (QY[lY] = this[lY]);
      return vY.config(QY), vY
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    uv = new pq(1);
    var Zq, fq = pq;
    ! function(YY) {
      YY.AED = "aed", YY.AFN = "afn", YY.ALL = "all", YY.AMD = "amd", YY.ANG = "ang", YY.AOA = "aoa", YY.ARS = "ars", YY.AUD = "aud", YY.AWG = "awg", YY.AZN = "azn", YY.BAM = "bam", YY.BBD = "bbd", YY.BDT = "bdt", YY.BGN = "bgn", YY.BHD = "bhd", YY.BIF = "bif", YY.BMD = "bmd", YY.BND = "bnd", YY.BOB = "bob", YY.BOV = "bov", YY.BRL = "brl", YY.BSD = "bsd", YY.BTN = "btn", YY.BWP = "bwp", YY.BYN = "byn", YY.BYR = "byr", YY.BZD = "bzd", YY.CAD = "cad", YY.CDF = "cdf", YY.CHE = "che", YY.CHF = "chf", YY.CHW = "chw", YY.CLF = "clf", YY.CLP = "clp", YY.CNY = "cny", YY.COP = "cop", YY.COU = "cou", YY.CRC = "crc", YY.CUC = "cuc", YY.CUP = "cup", YY.CVE = "cve", YY.CZK = "czk", YY.DJF = "djf", YY.DKK = "dkk", YY.DOP = "dop", YY.DZD = "dzd", YY.EGP = "egp", YY.ERN = "ern", YY.ETB = "etb", YY.EUR = "eur", YY.FJD = "fjd", YY.FKP = "fkp", YY.GBP = "gbp", YY.GEL = "gel", YY.GHS = "ghs", YY.GIP = "gip", YY.GMD = "gmd", YY.GNF = "gnf", YY.GTQ = "gtq", YY.GYD = "gyd", YY.HKD = "hkd", YY.HNL = "hnl", YY.HRK = "hrk", YY.HTG = "htg", YY.HUF = "huf", YY.IDR = "idr", YY.ILS = "ils", YY.INR = "inr", YY.IQD = "iqd", YY.IRR = "irr", YY.ISK = "isk", YY.JMD = "jmd", YY.JOD = "jod", YY.JPY = "jpy", YY.KES = "kes", YY.KGS = "kgs", YY.KHR = "khr", YY.KMF = "kmf", YY.KPW = "kpw", YY.KRW = "krw", YY.KWD = "kwd", YY.KYD = "kyd", YY.KZT = "kzt", YY.LAK = "lak", YY.LBP = "lbp", YY.LKR = "lkr", YY.LRD = "lrd", YY.LSL = "lsl", YY.LTL = "ltl", YY.LVL = "lvl", YY.LYD = "lyd", YY.MAD = "mad", YY.MDL = "mdl", YY.MGA = "mga", YY.MKD = "mkd", YY.MMK = "mmk", YY.MNT = "mnt", YY.MOP = "mop", YY.MRO = "mro", YY.MUR = "mur", YY.MVR = "mvr", YY.MWK = "mwk", YY.MXN = "mxn", YY.MXV = "mxv", YY.MYR = "myr", YY.MZN = "mzn", YY.NAD = "nad", YY.NGN = "ngn", YY.NIO = "nio", YY.NOK = "nok", YY.NPR = "npr", YY.NZD = "nzd", YY.OMR = "omr", YY.PAB = "pab", YY.PEN = "pen", YY.PGK = "pgk", YY.PHP = "php", YY.PKR = "pkr", YY.PLN = "pln", YY.PYG = "pyg", YY.QAR = "qar", YY.RON = "ron", YY.RSD = "rsd", YY.RUB = "rub", YY.RWF = "rwf", YY.SAR = "sar", YY.SBD = "sbd", YY.SCR = "scr", YY.SDG = "sdg", YY.SEK = "sek", YY.SGD = "sgd", YY.SHP = "shp", YY.SLL = "sll", YY.SOS = "sos", YY.SRD = "srd", YY.SSP = "ssp", YY.STD = "std", YY.SVC = "svc", YY.SYP = "syp", YY.SZL = "szl", YY.THB = "thb", YY.TJS = "tjs", YY.TMT = "tmt", YY.TND = "tnd", YY.TOP = "top", YY.TRY = "try", YY.TTD = "ttd", YY.TWD = "twd", YY.TZS = "tzs", YY.UAH = "uah", YY.UGX = "ugx", YY.USD = "usd", YY.USN = "usn", YY.USS = "uss", YY.UYI = "uyi", YY.UYU = "uyu", YY.UZS = "uzs", YY.VEF = "vef", YY.VND = "vnd", YY.VUV = "vuv", YY.WST = "wst", YY.XAF = "xaf", YY.XAG = "xag", YY.XAU = "xau", YY.XBA = "xba", YY.XBB = "xbb", YY.XBC = "xbc", YY.XBD = "xbd", YY.XCD = "xcd", YY.XDR = "xdr", YY.XFU = "xfu", YY.XOF = "xof", YY.XPD = "xpd", YY.XPF = "xpf", YY.XPT = "xpt", YY.XSU = "xsu", YY.XTS = "xts", YY.XUA = "xua", YY.YER = "yer", YY.ZAR = "zar", YY.ZMW = "zmw", YY.ZWL = "zwl"
    }(Zq || (Zq = {}));
    const Cq = {
      [Zq.AED]: 2,
      [Zq.AFN]: 2,
      [Zq.ALL]: 2,
      [Zq.AMD]: 2,
      [Zq.ANG]: 2,
      [Zq.AOA]: 2,
      [Zq.ARS]: 2,
      [Zq.AUD]: 2,
      [Zq.AWG]: 2,
      [Zq.AZN]: 2,
      [Zq.BAM]: 2,
      [Zq.BBD]: 2,
      [Zq.BDT]: 2,
      [Zq.BGN]: 2,
      [Zq.BHD]: 3,
      [Zq.BIF]: 0,
      [Zq.BMD]: 2,
      [Zq.BND]: 2,
      [Zq.BOB]: 2,
      [Zq.BOV]: 2,
      [Zq.BRL]: 2,
      [Zq.BSD]: 2,
      [Zq.BTN]: 2,
      [Zq.BWP]: 2,
      [Zq.BYR]: 0,
      [Zq.BYN]: 2,
      [Zq.BZD]: 2,
      [Zq.CAD]: 2,
      [Zq.CDF]: 2,
      [Zq.CHE]: 2,
      [Zq.CHF]: 2,
      [Zq.CHW]: 2,
      [Zq.CLF]: 0,
      [Zq.CLP]: 0,
      [Zq.CNY]: 2,
      [Zq.COP]: 2,
      [Zq.COU]: 2,
      [Zq.CRC]: 2,
      [Zq.CUC]: 2,
      [Zq.CUP]: 2,
      [Zq.CVE]: 2,
      [Zq.CZK]: 2,
      [Zq.DJF]: 0,
      [Zq.DKK]: 2,
      [Zq.DOP]: 2,
      [Zq.DZD]: 2,
      [Zq.EGP]: 2,
      [Zq.ERN]: 2,
      [Zq.ETB]: 2,
      [Zq.EUR]: 2,
      [Zq.FJD]: 2,
      [Zq.FKP]: 2,
      [Zq.GBP]: 2,
      [Zq.GEL]: 2,
      [Zq.GHS]: 2,
      [Zq.GIP]: 2,
      [Zq.GMD]: 2,
      [Zq.GNF]: 0,
      [Zq.GTQ]: 2,
      [Zq.GYD]: 2,
      [Zq.HKD]: 2,
      [Zq.HNL]: 2,
      [Zq.HRK]: 2,
      [Zq.HTG]: 2,
      [Zq.HUF]: 2,
      [Zq.IDR]: 2,
      [Zq.ILS]: 2,
      [Zq.INR]: 2,
      [Zq.IQD]: 3,
      [Zq.IRR]: 2,
      [Zq.ISK]: 0,
      [Zq.JMD]: 2,
      [Zq.JOD]: 3,
      [Zq.JPY]: 0,
      [Zq.KES]: 2,
      [Zq.KGS]: 2,
      [Zq.KHR]: 2,
      [Zq.KMF]: 0,
      [Zq.KPW]: 2,
      [Zq.KRW]: 0,
      [Zq.KWD]: 3,
      [Zq.KYD]: 2,
      [Zq.KZT]: 2,
      [Zq.LAK]: 2,
      [Zq.LBP]: 2,
      [Zq.LKR]: 2,
      [Zq.LRD]: 2,
      [Zq.LSL]: 2,
      [Zq.LTL]: 2,
      [Zq.LVL]: 2,
      [Zq.LYD]: 3,
      [Zq.MAD]: 2,
      [Zq.MDL]: 2,
      [Zq.MGA]: 2,
      [Zq.MKD]: 2,
      [Zq.MMK]: 2,
      [Zq.MNT]: 2,
      [Zq.MOP]: 2,
      [Zq.MRO]: 2,
      [Zq.MUR]: 2,
      [Zq.MVR]: 2,
      [Zq.MWK]: 2,
      [Zq.MXN]: 2,
      [Zq.MXV]: 2,
      [Zq.MYR]: 2,
      [Zq.MZN]: 2,
      [Zq.NAD]: 2,
      [Zq.NGN]: 2,
      [Zq.NIO]: 2,
      [Zq.NOK]: 2,
      [Zq.NPR]: 2,
      [Zq.NZD]: 2,
      [Zq.OMR]: 3,
      [Zq.PAB]: 2,
      [Zq.PEN]: 2,
      [Zq.PGK]: 2,
      [Zq.PHP]: 2,
      [Zq.PKR]: 2,
      [Zq.PLN]: 2,
      [Zq.PYG]: 0,
      [Zq.QAR]: 2,
      [Zq.RON]: 2,
      [Zq.RSD]: 2,
      [Zq.RUB]: 2,
      [Zq.RWF]: 0,
      [Zq.SAR]: 2,
      [Zq.SBD]: 2,
      [Zq.SCR]: 2,
      [Zq.SDG]: 2,
      [Zq.SEK]: 2,
      [Zq.SGD]: 2,
      [Zq.SHP]: 2,
      [Zq.SLL]: 2,
      [Zq.SOS]: 2,
      [Zq.SRD]: 2,
      [Zq.SSP]: 2,
      [Zq.STD]: 2,
      [Zq.SVC]: 2,
      [Zq.SYP]: 2,
      [Zq.SZL]: 2,
      [Zq.THB]: 2,
      [Zq.TJS]: 2,
      [Zq.TMT]: 2,
      [Zq.TND]: 3,
      [Zq.TOP]: 2,
      [Zq.TRY]: 2,
      [Zq.TTD]: 2,
      [Zq.TWD]: 2,
      [Zq.TZS]: 2,
      [Zq.UAH]: 2,
      [Zq.UGX]: 0,
      [Zq.USD]: 2,
      [Zq.USN]: 2,
      [Zq.USS]: 2,
      [Zq.UYI]: 0,
      [Zq.UYU]: 2,
      [Zq.UZS]: 2,
      [Zq.VEF]: 2,
      [Zq.VND]: 0,
      [Zq.VUV]: 0,
      [Zq.WST]: 2,
      [Zq.XAF]: 0,
      [Zq.XAG]: 0,
      [Zq.XAU]: 0,
      [Zq.XBA]: 0,
      [Zq.XBB]: 0,
      [Zq.XBC]: 0,
      [Zq.XBD]: 0,
      [Zq.XCD]: 2,
      [Zq.XDR]: 0,
      [Zq.XFU]: 0,
      [Zq.XOF]: 0,
      [Zq.XPD]: 0,
      [Zq.XPF]: 0,
      [Zq.XPT]: 0,
      [Zq.XSU]: 0,
      [Zq.XTS]: 0,
      [Zq.XUA]: 0,
      [Zq.YER]: 2,
      [Zq.ZAR]: 2,
      [Zq.ZMW]: 2,
      [Zq.ZWL]: 2
    };
    var oq, Fq = {
        formatPrice: function(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "en-US";
          const {
            amount: bY,
            currency: lY
          } = YY;
          return Intl.NumberFormat(QY, {
            style: "currency",
            currency: lY
          }).format(function(YY, QY) {
            const bY = Cq[QY];
            if (null == bY) return console.warn(`Unexpected currency ${QY}`), YY;
            return new fq(YY).dividedBy(10 ** bY).toNumber()
          }(bY, lY))
        }
      },
      xq = {
        exports: {}
      };
    oq || (oq = 1, function(YY, QY) {
      var bY = "__lodash_hash_undefined__",
        lY = 9007199254740991,
        vY = "[object Arguments]",
        qY = "[object Array]",
        BY = "[object Boolean]",
        VY = "[object Date]",
        yY = "[object Error]",
        pY = "[object Function]",
        ZY = "[object Map]",
        fY = "[object Number]",
        CY = "[object Object]",
        oY = "[object Promise]",
        FY = "[object RegExp]",
        xY = "[object Set]",
        KY = "[object String]",
        eY = "[object Symbol]",
        DY = "[object WeakMap]",
        GY = "[object ArrayBuffer]",
        AY = "[object DataView]",
        LY = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        mY = /^\w*$/,
        PY = /^\./,
        rY = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        jY = /\\(\\)?/g,
        cY = /^\[object .+?Constructor\]$/,
        hY = /^(?:0|[1-9]\d*)$/,
        wY = {};
      wY["[object Float32Array]"] = wY["[object Float64Array]"] = wY["[object Int8Array]"] = wY["[object Int16Array]"] = wY["[object Int32Array]"] = wY["[object Uint8Array]"] = wY["[object Uint8ClampedArray]"] = wY["[object Uint16Array]"] = wY["[object Uint32Array]"] = !0, wY[vY] = wY[qY] = wY[GY] = wY[BY] = wY[AY] = wY[VY] = wY[yY] = wY[pY] = wY[ZY] = wY[fY] = wY[CY] = wY[FY] = wY[xY] = wY[KY] = wY[DY] = !1;
      var dY = "object" == typeof HY && HY && HY.Object === Object && HY,
        gY = "object" == typeof self && self && self.Object === Object && self,
        zY = dY || gY || Function("return this")(),
        iY = QY && !QY.nodeType && QY,
        uY = iY && YY && !YY.nodeType && YY,
        OY = uY && uY.exports === iY && dY.process,
        WY = function() {
          try {
            return OY && OY.binding("util")
          } catch (YY) {}
        }(),
        tY = WY && WY.isTypedArray;

      function EY(YY, QY) {
        for (var bY = -1, lY = YY ? YY.length : 0; ++bY < lY && !1 !== QY(YY[bY], bY, YY););
        return YY
      }

      function UY(YY, QY) {
        for (var bY = -1, lY = YY ? YY.length : 0; ++bY < lY;)
          if (QY(YY[bY], bY, YY)) return !0;
        return !1
      }

      function NY(YY) {
        var QY = !1;
        if (null != YY && "function" != typeof YY.toString) try {
          QY = !!(YY + "")
        } catch (bY) {}
        return QY
      }

      function IY(YY) {
        var QY = -1,
          bY = Array(YY.size);
        return YY.forEach((function(YY, lY) {
          bY[++QY] = [lY, YY]
        })), bY
      }

      function sY(YY, QY) {
        return function(bY) {
          return YY(QY(bY))
        }
      }

      function nY(YY) {
        var QY = -1,
          bY = Array(YY.size);
        return YY.forEach((function(YY) {
          bY[++QY] = YY
        })), bY
      }
      var MY = Array.prototype,
        aY = Function.prototype,
        XY = Object.prototype,
        TY = zY["__core-js_shared__"],
        RY = function() {
          var YY = /[^.]+$/.exec(TY && TY.keys && TY.keys.IE_PROTO || "");
          return YY ? "Symbol(src)_1." + YY : ""
        }(),
        SY = aY.toString,
        JY = XY.hasOwnProperty,
        kY = XY.toString,
        YQ = RegExp("^" + SY.call(JY).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        QQ = zY.Symbol,
        bQ = zY.Uint8Array,
        lQ = sY(Object.getPrototypeOf, Object),
        HQ = Object.create,
        vQ = XY.propertyIsEnumerable,
        qQ = MY.splice,
        BQ = sY(Object.keys, Object),
        VQ = NQ(zY, "DataView"),
        yQ = NQ(zY, "Map"),
        pQ = NQ(zY, "Promise"),
        ZQ = NQ(zY, "Set"),
        fQ = NQ(zY, "WeakMap"),
        CQ = NQ(Object, "create"),
        oQ = RQ(VQ),
        FQ = RQ(yQ),
        xQ = RQ(pQ),
        KQ = RQ(ZQ),
        eQ = RQ(fQ),
        DQ = QQ ? QQ.prototype : void 0,
        GQ = DQ ? DQ.valueOf : void 0,
        AQ = DQ ? DQ.toString : void 0;

      function LQ(YY) {
        var QY = -1,
          bY = YY ? YY.length : 0;
        for (this.clear(); ++QY < bY;) {
          var lY = YY[QY];
          this.set(lY[0], lY[1])
        }
      }

      function mQ(YY) {
        var QY = -1,
          bY = YY ? YY.length : 0;
        for (this.clear(); ++QY < bY;) {
          var lY = YY[QY];
          this.set(lY[0], lY[1])
        }
      }

      function PQ(YY) {
        var QY = -1,
          bY = YY ? YY.length : 0;
        for (this.clear(); ++QY < bY;) {
          var lY = YY[QY];
          this.set(lY[0], lY[1])
        }
      }

      function rQ(YY) {
        var QY = -1,
          bY = YY ? YY.length : 0;
        for (this.__data__ = new PQ; ++QY < bY;) this.add(YY[QY])
      }

      function jQ(YY) {
        this.__data__ = new mQ(YY)
      }

      function cQ(YY, QY) {
        var bY = Yb(YY) || kQ(YY) ? function(YY, QY) {
            for (var bY = -1, lY = Array(YY); ++bY < YY;) lY[bY] = QY(bY);
            return lY
          }(YY.length, String) : [],
          lY = bY.length,
          HY = !!lY;
        for (var vY in YY) !JY.call(YY, vY) || HY && ("length" == vY || sQ(vY, lY)) || bY.push(vY);
        return bY
      }

      function hQ(YY, QY) {
        for (var bY = YY.length; bY--;)
          if (JQ(YY[bY][0], QY)) return bY;
        return -1
      }
      LQ.prototype.clear = function() {
        this.__data__ = CQ ? CQ(null) : {}
      }, LQ.prototype.delete = function(YY) {
        return this.has(YY) && delete this.__data__[YY]
      }, LQ.prototype.get = function(YY) {
        var QY = this.__data__;
        if (CQ) {
          var lY = QY[YY];
          return lY === bY ? void 0 : lY
        }
        return JY.call(QY, YY) ? QY[YY] : void 0
      }, LQ.prototype.has = function(YY) {
        var QY = this.__data__;
        return CQ ? void 0 !== QY[YY] : JY.call(QY, YY)
      }, LQ.prototype.set = function(YY, QY) {
        return this.__data__[YY] = CQ && void 0 === QY ? bY : QY, this
      }, mQ.prototype.clear = function() {
        this.__data__ = []
      }, mQ.prototype.delete = function(YY) {
        var QY = this.__data__,
          bY = hQ(QY, YY);
        return !(bY < 0) && (bY == QY.length - 1 ? QY.pop() : qQ.call(QY, bY, 1), !0)
      }, mQ.prototype.get = function(YY) {
        var QY = this.__data__,
          bY = hQ(QY, YY);
        return bY < 0 ? void 0 : QY[bY][1]
      }, mQ.prototype.has = function(YY) {
        return hQ(this.__data__, YY) > -1
      }, mQ.prototype.set = function(YY, QY) {
        var bY = this.__data__,
          lY = hQ(bY, YY);
        return lY < 0 ? bY.push([YY, QY]) : bY[lY][1] = QY, this
      }, PQ.prototype.clear = function() {
        this.__data__ = {
          hash: new LQ,
          map: new(yQ || mQ),
          string: new LQ
        }
      }, PQ.prototype.delete = function(YY) {
        return UQ(this, YY).delete(YY)
      }, PQ.prototype.get = function(YY) {
        return UQ(this, YY).get(YY)
      }, PQ.prototype.has = function(YY) {
        return UQ(this, YY).has(YY)
      }, PQ.prototype.set = function(YY, QY) {
        return UQ(this, YY).set(YY, QY), this
      }, rQ.prototype.add = rQ.prototype.push = function(YY) {
        return this.__data__.set(YY, bY), this
      }, rQ.prototype.has = function(YY) {
        return this.__data__.has(YY)
      }, jQ.prototype.clear = function() {
        this.__data__ = new mQ
      }, jQ.prototype.delete = function(YY) {
        return this.__data__.delete(YY)
      }, jQ.prototype.get = function(YY) {
        return this.__data__.get(YY)
      }, jQ.prototype.has = function(YY) {
        return this.__data__.has(YY)
      }, jQ.prototype.set = function(YY, QY) {
        var bY = this.__data__;
        if (bY instanceof mQ) {
          var lY = bY.__data__;
          if (!yQ || lY.length < 199) return lY.push([YY, QY]), this;
          bY = this.__data__ = new PQ(lY)
        }
        return bY.set(YY, QY), this
      };
      var wQ = function(YY, QY, bY) {
        for (var lY = -1, HY = Object(YY), vY = bY(YY), qY = vY.length; qY--;) {
          var BY = vY[++lY];
          if (!1 === QY(HY[BY], BY, HY)) break
        }
        return YY
      };

      function dQ(YY, QY) {
        return YY && wQ(YY, QY, yb)
      }

      function gQ(YY, QY) {
        for (var bY = 0, lY = (QY = nQ(QY, YY) ? [QY] : tQ(QY)).length; null != YY && bY < lY;) YY = YY[TQ(QY[bY++])];
        return bY && bY == lY ? YY : void 0
      }

      function zQ(YY, QY) {
        return null != YY && QY in Object(YY)
      }

      function iQ(YY, QY, bY, lY, HY) {
        return YY === QY || (null == YY || null == QY || !Hb(YY) && !vb(QY) ? YY !== YY && QY !== QY : function(YY, QY, bY, lY, HY, pY) {
          var oY = Yb(YY),
            DY = Yb(QY),
            LY = qY,
            mY = qY;
          oY || (LY = (LY = IQ(YY)) == vY ? CY : LY), DY || (mY = (mY = IQ(QY)) == vY ? CY : mY);
          var PY = LY == CY && !NY(YY),
            rY = mY == CY && !NY(QY),
            jY = LY == mY;
          if (jY && !PY) return pY || (pY = new jQ), oY || Vb(YY) ? EQ(YY, QY, bY, lY, HY, pY) : function(YY, QY, bY, lY, HY, vY, qY) {
            switch (bY) {
              case AY:
                if (YY.byteLength != QY.byteLength || YY.byteOffset != QY.byteOffset) return !1;
                YY = YY.buffer, QY = QY.buffer;
              case GY:
                return !(YY.byteLength != QY.byteLength || !lY(new bQ(YY), new bQ(QY)));
              case BY:
              case VY:
              case fY:
                return JQ(+YY, +QY);
              case yY:
                return YY.name == QY.name && YY.message == QY.message;
              case FY:
              case KY:
                return YY == QY + "";
              case ZY:
                var pY = IY;
              case xY:
                var CY = 2 & vY;
                if (pY || (pY = nY), YY.size != QY.size && !CY) return !1;
                var oY = qY.get(YY);
                if (oY) return oY == QY;
                vY |= 1, qY.set(YY, QY);
                var DY = EQ(pY(YY), pY(QY), lY, HY, vY, qY);
                return qY.delete(YY), DY;
              case eY:
                if (GQ) return GQ.call(YY) == GQ.call(QY)
            }
            return !1
          }(YY, QY, LY, bY, lY, HY, pY);
          if (!(2 & HY)) {
            var cY = PY && JY.call(YY, "__wrapped__"),
              hY = rY && JY.call(QY, "__wrapped__");
            if (cY || hY) {
              var wY = cY ? YY.value() : YY,
                dY = hY ? QY.value() : QY;
              return pY || (pY = new jQ), bY(wY, dY, lY, HY, pY)
            }
          }
          return !!jY && (pY || (pY = new jQ), function(YY, QY, bY, lY, HY, vY) {
            var qY = 2 & HY,
              BY = yb(YY),
              VY = BY.length,
              yY = yb(QY),
              pY = yY.length;
            if (VY != pY && !qY) return !1;
            for (var ZY = VY; ZY--;) {
              var fY = BY[ZY];
              if (!(qY ? fY in QY : JY.call(QY, fY))) return !1
            }
            var CY = vY.get(YY);
            if (CY && vY.get(QY)) return CY == QY;
            var oY = !0;
            vY.set(YY, QY), vY.set(QY, YY);
            for (var FY = qY; ++ZY < VY;) {
              var xY = YY[fY = BY[ZY]],
                KY = QY[fY];
              if (lY) var eY = qY ? lY(KY, xY, fY, QY, YY, vY) : lY(xY, KY, fY, YY, QY, vY);
              if (!(void 0 === eY ? xY === KY || bY(xY, KY, lY, HY, vY) : eY)) {
                oY = !1;
                break
              }
              FY || (FY = "constructor" == fY)
            }
            if (oY && !FY) {
              var DY = YY.constructor,
                GY = QY.constructor;
              DY == GY || !("constructor" in YY) || !("constructor" in QY) || "function" == typeof DY && DY instanceof DY && "function" == typeof GY && GY instanceof GY || (oY = !1)
            }
            return vY.delete(YY), vY.delete(QY), oY
          }(YY, QY, bY, lY, HY, pY))
        }(YY, QY, iQ, bY, lY, HY))
      }

      function uQ(YY) {
        return !(!Hb(YY) || (QY = YY, RY && RY in QY)) && (bb(YY) || NY(YY) ? YQ : cY).test(RQ(YY));
        var QY
      }

      function OQ(YY) {
        return "function" == typeof YY ? YY : null == YY ? pb : "object" == typeof YY ? Yb(YY) ? (QY = YY[0], bY = YY[1], nQ(QY) && MQ(bY) ? aQ(TQ(QY), bY) : function(YY) {
          var lY = function(YY, QY, bY) {
            var lY = null == YY ? void 0 : gQ(YY, QY);
            return void 0 === lY ? bY : lY
          }(YY, QY);
          return void 0 === lY && lY === bY ? function(YY, QY) {
            return null != YY && function(YY, QY, bY) {
              QY = nQ(QY, YY) ? [QY] : tQ(QY);
              for (var lY, HY = -1, vY = QY.length; ++HY < vY;) {
                var qY = TQ(QY[HY]);
                if (!(lY = null != YY && bY(YY, qY))) break;
                YY = YY[qY]
              }
              return lY || !!(vY = YY ? YY.length : 0) && lb(vY) && sQ(qY, vY) && (Yb(YY) || kQ(YY))
            }(YY, QY, zQ)
          }(YY, QY) : iQ(bY, lY, void 0, 3)
        }) : function(YY) {
          var QY = function(YY) {
            for (var QY = yb(YY), bY = QY.length; bY--;) {
              var lY = QY[bY],
                HY = YY[lY];
              QY[bY] = [lY, HY, MQ(HY)]
            }
            return QY
          }(YY);
          return 1 == QY.length && QY[0][2] ? aQ(QY[0][0], QY[0][1]) : function(bY) {
            return bY === YY || function(YY, QY, bY, lY) {
              var HY = bY.length,
                vY = HY;
              if (null == YY) return !vY;
              for (YY = Object(YY); HY--;) {
                var qY = bY[HY];
                if (qY[2] ? qY[1] !== YY[qY[0]] : !(qY[0] in YY)) return !1
              }
              for (; ++HY < vY;) {
                var BY = (qY = bY[HY])[0],
                  VY = YY[BY],
                  yY = qY[1];
                if (qY[2]) {
                  if (void 0 === VY && !(BY in YY)) return !1
                } else if (!iQ(yY, VY, lY, 3, new jQ)) return !1
              }
              return !0
            }(bY, 0, QY)
          }
        }(YY) : function(YY) {
          return nQ(YY) ? (QY = TQ(YY), function(YY) {
            return null == YY ? void 0 : YY[QY]
          }) : function(YY) {
            return function(QY) {
              return gQ(QY, YY)
            }
          }(YY);
          var QY
        }(YY);
        var QY, bY
      }

      function WQ(YY) {
        if (! function(YY) {
            var QY = YY && YY.constructor,
              bY = "function" == typeof QY && QY.prototype || XY;
            return YY === bY
          }(YY)) return BQ(YY);
        var QY = [];
        for (var bY in Object(YY)) JY.call(YY, bY) && "constructor" != bY && QY.push(bY);
        return QY
      }

      function tQ(YY) {
        return Yb(YY) ? YY : XQ(YY)
      }

      function EQ(YY, QY, bY, lY, HY, vY) {
        var qY = 2 & HY,
          BY = YY.length,
          VY = QY.length;
        if (BY != VY && !(qY && VY > BY)) return !1;
        var yY = vY.get(YY);
        if (yY && vY.get(QY)) return yY == QY;
        var pY = -1,
          ZY = !0,
          fY = 1 & HY ? new rQ : void 0;
        for (vY.set(YY, QY), vY.set(QY, YY); ++pY < BY;) {
          var CY = YY[pY],
            oY = QY[pY];
          if (lY) var FY = qY ? lY(oY, CY, pY, QY, YY, vY) : lY(CY, oY, pY, YY, QY, vY);
          if (void 0 !== FY) {
            if (FY) continue;
            ZY = !1;
            break
          }
          if (fY) {
            if (!UY(QY, (function(YY, QY) {
                if (!fY.has(QY) && (CY === YY || bY(CY, YY, lY, HY, vY))) return fY.add(QY)
              }))) {
              ZY = !1;
              break
            }
          } else if (CY !== oY && !bY(CY, oY, lY, HY, vY)) {
            ZY = !1;
            break
          }
        }
        return vY.delete(YY), vY.delete(QY), ZY
      }

      function UQ(YY, QY) {
        var bY = YY.__data__;
        return function(YY) {
          var QY = typeof YY;
          return "string" == QY || "number" == QY || "symbol" == QY || "boolean" == QY ? "__proto__" !== YY : null === YY
        }(QY) ? bY["string" == typeof QY ? "string" : "hash"] : bY.map
      }

      function NQ(YY, QY) {
        var bY = function(YY, QY) {
          return null == YY ? void 0 : YY[QY]
        }(YY, QY);
        return uQ(bY) ? bY : void 0
      }
      var IQ = function(YY) {
        return kY.call(YY)
      };

      function sQ(YY, QY) {
        return !!(QY = null == QY ? lY : QY) && ("number" == typeof YY || hY.test(YY)) && YY > -1 && YY % 1 == 0 && YY < QY
      }

      function nQ(YY, QY) {
        if (Yb(YY)) return !1;
        var bY = typeof YY;
        return !("number" != bY && "symbol" != bY && "boolean" != bY && null != YY && !qb(YY)) || mY.test(YY) || !LY.test(YY) || null != QY && YY in Object(QY)
      }

      function MQ(YY) {
        return YY === YY && !Hb(YY)
      }

      function aQ(YY, QY) {
        return function(bY) {
          return null != bY && bY[YY] === QY && (void 0 !== QY || YY in Object(bY))
        }
      }(VQ && IQ(new VQ(new ArrayBuffer(1))) != AY || yQ && IQ(new yQ) != ZY || pQ && IQ(pQ.resolve()) != oY || ZQ && IQ(new ZQ) != xY || fQ && IQ(new fQ) != DY) && (IQ = function(YY) {
        var QY = kY.call(YY),
          bY = QY == CY ? YY.constructor : void 0,
          lY = bY ? RQ(bY) : void 0;
        if (lY) switch (lY) {
          case oQ:
            return AY;
          case FQ:
            return ZY;
          case xQ:
            return oY;
          case KQ:
            return xY;
          case eQ:
            return DY
        }
        return QY
      });
      var XQ = SQ((function(YY) {
        var QY;
        YY = null == (QY = YY) ? "" : function(YY) {
          if ("string" == typeof YY) return YY;
          if (qb(YY)) return AQ ? AQ.call(YY) : "";
          var QY = YY + "";
          return "0" == QY && 1 / YY == -1 / 0 ? "-0" : QY
        }(QY);
        var bY = [];
        return PY.test(YY) && bY.push(""), YY.replace(rY, (function(YY, QY, lY, HY) {
          bY.push(lY ? HY.replace(jY, "$1") : QY || YY)
        })), bY
      }));

      function TQ(YY) {
        if ("string" == typeof YY || qb(YY)) return YY;
        var QY = YY + "";
        return "0" == QY && 1 / YY == -1 / 0 ? "-0" : QY
      }

      function RQ(YY) {
        if (null != YY) {
          try {
            return SY.call(YY)
          } catch (QY) {}
          try {
            return YY + ""
          } catch (QY) {}
        }
        return ""
      }

      function SQ(YY, QY) {
        if ("function" != typeof YY || QY && "function" != typeof QY) throw new TypeError("Expected a function");
        var bY = function() {
          var lY = arguments,
            HY = QY ? QY.apply(this, lY) : lY[0],
            vY = bY.cache;
          if (vY.has(HY)) return vY.get(HY);
          var qY = YY.apply(this, lY);
          return bY.cache = vY.set(HY, qY), qY
        };
        return bY.cache = new(SQ.Cache || PQ), bY
      }

      function JQ(YY, QY) {
        return YY === QY || YY !== YY && QY !== QY
      }

      function kQ(YY) {
        return function(YY) {
          return vb(YY) && Qb(YY)
        }(YY) && JY.call(YY, "callee") && (!vQ.call(YY, "callee") || kY.call(YY) == vY)
      }
      SQ.Cache = PQ;
      var Yb = Array.isArray;

      function Qb(YY) {
        return null != YY && lb(YY.length) && !bb(YY)
      }

      function bb(YY) {
        var QY = Hb(YY) ? kY.call(YY) : "";
        return QY == pY || "[object GeneratorFunction]" == QY
      }

      function lb(YY) {
        return "number" == typeof YY && YY > -1 && YY % 1 == 0 && YY <= lY
      }

      function Hb(YY) {
        var QY = typeof YY;
        return !!YY && ("object" == QY || "function" == QY)
      }

      function vb(YY) {
        return !!YY && "object" == typeof YY
      }

      function qb(YY) {
        return "symbol" == typeof YY || vb(YY) && kY.call(YY) == eY
      }
      var Bb, Vb = tY ? (Bb = tY, function(YY) {
        return Bb(YY)
      }) : function(YY) {
        return vb(YY) && lb(YY.length) && !!wY[kY.call(YY)]
      };

      function yb(YY) {
        return Qb(YY) ? cQ(YY) : WQ(YY)
      }

      function pb(YY) {
        return YY
      }
      YY.exports = function(YY, QY, bY) {
        var lY, HY = Yb(YY) || Vb(YY);
        if (QY = OQ(QY), null == bY)
          if (HY || Hb(YY)) {
            var vY = YY.constructor;
            bY = HY ? Yb(YY) ? new vY : [] : bb(vY) && Hb(lY = lQ(YY)) ? HQ(lY) : {}
          } else bY = {};
        return (HY ? EY : dQ)(YY, (function(YY, lY, HY) {
          return QY(bY, YY, lY, HY)
        })), bY
      }
    }(xq, xq.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      h: Kq
    } = lY
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);