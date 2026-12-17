export const id = 211;
export const ids = [211];
export const modules = {
  10200: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => fH,
      e: () => GM,
      i: () => PI,
      l: () => vM
    });
    var TO = {};
    MO.r(TO), MO.d(TO, {
      d: () => dT,
      i: () => rT,
      f: () => hT,
      k: () => RT,
      o: () => AT,
      p: () => aS,
      t: () => iT,
      r: () => YT,
      x: () => gS,
      A: () => TS,
      D: () => LS,
      E: () => jT,
      H: () => eT,
      J: () => HS,
      L: () => kS,
      N: () => QS,
      R: () => yT,
      P: () => NT,
      T: () => uS,
      V: () => IS
    });
    var SO = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};

    function HO(OO) {
      return OO && OO.__esModule && Object.prototype.hasOwnProperty.call(OO, "default") ? OO.default : OO
    }
    var IO, uO = {
      exports: {}
    };
    var kO, aO, QO = (IO || (IO = 1, function(OO) {
        var DO = Object.prototype.hasOwnProperty,
          MO = "~";

        function TO() {}

        function SO(OO, DO, MO) {
          this.PL = OO, this.context = DO, this.once = MO || !1
        }

        function HO(OO, DO, TO, HO, IO) {
          if ("function" !== typeof TO) throw new TypeError("The listener must be a function");
          var uO = new SO(TO, HO || OO, IO),
            kO = MO ? MO + DO : DO;
          return OO._events[kO] ? OO._events[kO].PL ? OO._events[kO] = [OO._events[kO], uO] : OO._events[kO].push(uO) : (OO._events[kO] = uO, OO._eventsCount++), OO
        }

        function IO(OO, DO) {
          0 === --OO._eventsCount ? OO._events = new TO : delete OO._events[DO]
        }

        function uO() {
          this._events = new TO, this._eventsCount = 0
        }
        Object.create && (TO.prototype = Object.create(null), (new TO).__proto__ || (MO = !1)), uO.prototype.eventNames = function() {
          var OO, TO, SO = [];
          if (0 === this._eventsCount) return SO;
          for (TO in OO = this._events) DO.call(OO, TO) && SO.push(MO ? TO.slice(1) : TO);
          return Object.getOwnPropertySymbols ? SO.concat(Object.getOwnPropertySymbols(OO)) : SO
        }, uO.prototype.listeners = function(OO) {
          var DO = MO ? MO + OO : OO,
            TO = this._events[DO];
          if (!TO) return [];
          if (TO.PL) return [TO.PL];
          for (var SO = 0, HO = TO.length, IO = new Array(HO); SO < HO; SO++) IO[SO] = TO[SO].PL;
          return IO
        }, uO.prototype.listenerCount = function(OO) {
          var DO = MO ? MO + OO : OO,
            TO = this._events[DO];
          return TO ? TO.PL ? 1 : TO.length : 0
        }, uO.prototype.emit = function(OO, DO, TO, SO, HO, IO) {
          var uO = MO ? MO + OO : OO;
          if (!this._events[uO]) return !1;
          var kO, aO, QO = this._events[uO],
            LO = arguments.length;
          if (QO.PL) {
            switch (QO.once && this.removeListener(OO, QO.PL, void 0, !0), LO) {
              case 1:
                return QO.PL.call(QO.context), !0;
              case 2:
                return QO.PL.call(QO.context, DO), !0;
              case 3:
                return QO.PL.call(QO.context, DO, TO), !0;
              case 4:
                return QO.PL.call(QO.context, DO, TO, SO), !0;
              case 5:
                return QO.PL.call(QO.context, DO, TO, SO, HO), !0;
              case 6:
                return QO.PL.call(QO.context, DO, TO, SO, HO, IO), !0
            }
            for (aO = 1, kO = new Array(LO - 1); aO < LO; aO++) kO[aO - 1] = arguments[aO];
            QO.PL.apply(QO.context, kO)
          } else {
            var gO, zO = QO.length;
            for (aO = 0; aO < zO; aO++) switch (QO[aO].once && this.removeListener(OO, QO[aO].PL, void 0, !0), LO) {
              case 1:
                QO[aO].PL.call(QO[aO].context);
                break;
              case 2:
                QO[aO].PL.call(QO[aO].context, DO);
                break;
              case 3:
                QO[aO].PL.call(QO[aO].context, DO, TO);
                break;
              case 4:
                QO[aO].PL.call(QO[aO].context, DO, TO, SO);
                break;
              default:
                if (!kO)
                  for (gO = 1, kO = new Array(LO - 1); gO < LO; gO++) kO[gO - 1] = arguments[gO];
                QO[aO].PL.apply(QO[aO].context, kO)
            }
          }
          return !0
        }, uO.prototype.on = function(OO, DO, MO) {
          return HO(this, OO, DO, MO, !1)
        }, uO.prototype.once = function(OO, DO, MO) {
          return HO(this, OO, DO, MO, !0)
        }, uO.prototype.removeListener = function(OO, DO, TO, SO) {
          var HO = MO ? MO + OO : OO;
          if (!this._events[HO]) return this;
          if (!DO) return IO(this, HO), this;
          var uO = this._events[HO];
          if (uO.PL) uO.PL !== DO || SO && !uO.once || TO && uO.context !== TO || IO(this, HO);
          else {
            for (var kO = 0, aO = [], QO = uO.length; kO < QO; kO++)(uO[kO].PL !== DO || SO && !uO[kO].once || TO && uO[kO].context !== TO) && aO.push(uO[kO]);
            aO.length ? this._events[HO] = 1 === aO.length ? aO[0] : aO : IO(this, HO)
          }
          return this
        }, uO.prototype.Og = function(OO) {
          var DO;
          return OO ? (DO = MO ? MO + OO : OO, this._events[DO] && IO(this, DO)) : (this._events = new TO, this._eventsCount = 0), this
        }, uO.prototype.off = uO.prototype.removeListener, uO.prototype.addListener = uO.prototype.on, uO.prefixed = MO, uO.EventEmitter = uO, OO.exports = uO
      }(uO)), uO.exports),
      LO = HO(QO);
    ! function(OO) {
      OO.assertEqual = OO => OO, OO.assertIs = function(OO) {}, OO.assertNever = function(OO) {
        throw new Error
      }, OO.arrayToEnum = OO => {
        const DO = {};
        for (const MO of OO) DO[MO] = MO;
        return DO
      }, OO.getValidEnumValues = DO => {
        const MO = OO.objectKeys(DO).filter((OO => "number" !== typeof DO[DO[OO]])),
          TO = {};
        for (const OO of MO) TO[OO] = DO[OO];
        return OO.objectValues(TO)
      }, OO.objectValues = DO => OO.objectKeys(DO).map((function(OO) {
        return DO[OO]
      })), OO.objectKeys = "function" === typeof Object.keys ? OO => Object.keys(OO) : OO => {
        const DO = [];
        for (const MO in OO) Object.prototype.hasOwnProperty.call(OO, MO) && DO.push(MO);
        return DO
      }, OO.find = (OO, DO) => {
        for (const MO of OO)
          if (DO(MO)) return MO
      }, OO.isInteger = "function" === typeof Number.isInteger ? OO => Number.isInteger(OO) : OO => "number" === typeof OO && isFinite(OO) && Math.floor(OO) === OO, OO.joinValues = function(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " | ";
        return OO.map((OO => "string" === typeof OO ? `'${OO}'` : OO)).join(DO)
      }, OO.jsonStringifyReplacer = (OO, DO) => "bigint" === typeof DO ? DO.toString() : DO
    }(kO || (kO = {})),
    function(OO) {
      OO.mergeShapes = (OO, DO) => ({
        ...OO,
        ...DO
      })
    }(aO || (aO = {}));
    const gO = kO.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]),
      zO = OO => {
        switch (typeof OO) {
          case "undefined":
            return gO.undefined;
          case "string":
            return gO.string;
          case "number":
            return isNaN(OO) ? gO.nan : gO.number;
          case "boolean":
            return gO.boolean;
          case "function":
            return gO.function;
          case "bigint":
            return gO.bigint;
          case "symbol":
            return gO.symbol;
          case "object":
            return Array.isArray(OO) ? gO.array : null === OO ? gO.null : OO.then && "function" === typeof OO.then && OO.catch && "function" === typeof OO.catch ? gO.promise : "undefined" !== typeof Map && OO instanceof Map ? gO.map : "undefined" !== typeof Set && OO instanceof Set ? gO.set : "undefined" !== typeof Date && OO instanceof Date ? gO.date : gO.object;
          default:
            return gO.unknown
        }
      },
      EO = kO.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
    class PO extends Error {
      constructor(OO) {
        var DO;
        super(), DO = this, this.issues = [], this.addIssue = OO => {
          this.issues = [...this.issues, OO]
        }, this.addIssues = function() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          DO.issues = [...DO.issues, ...OO]
        };
        const MO = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, MO) : this.__proto__ = MO, this.name = "ZodError", this.issues = OO
      }
      get errors() {
        return this.issues
      }
      format(OO) {
        const DO = OO || function(OO) {
            return OO.message
          },
          MO = {
            _errors: []
          },
          TO = OO => {
            for (const SO of OO.issues)
              if ("invalid_union" === SO.code) SO.unionErrors.map(TO);
              else if ("invalid_return_type" === SO.code) TO(SO.returnTypeError);
            else if ("invalid_arguments" === SO.code) TO(SO.argumentsError);
            else if (0 === SO.path.length) MO._errors.push(DO(SO));
            else {
              let OO = MO,
                TO = 0;
              for (; TO < SO.path.length;) {
                const MO = SO.path[TO];
                TO === SO.path.length - 1 ? (OO[MO] = OO[MO] || {
                  _errors: []
                }, OO[MO]._errors.push(DO(SO))) : OO[MO] = OO[MO] || {
                  _errors: []
                }, OO = OO[MO], TO++
              }
            }
          };
        return TO(this), MO
      }
      static assert(OO) {
        if (!(OO instanceof PO)) throw new Error(`Not a ZodError: ${OO}`)
      }
      toString() {
        return this.message
      }
      get message() {
        return JSON.stringify(this.issues, kO.jsonStringifyReplacer, 2)
      }
      get isEmpty() {
        return 0 === this.issues.length
      }
      flatten() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : OO => OO.message;
        const DO = {},
          MO = [];
        for (const TO of this.issues) TO.path.length > 0 ? (DO[TO.path[0]] = DO[TO.path[0]] || [], DO[TO.path[0]].push(OO(TO))) : MO.push(OO(TO));
        return {
          formErrors: MO,
          fieldErrors: DO
        }
      }
      get formErrors() {
        return this.flatten()
      }
    }
    PO.create = OO => new PO(OO);
    const xO = (OO, DO) => {
      let MO;
      switch (OO.code) {
        case EO.invalid_type:
          MO = OO.received === gO.undefined ? "Required" : `Expected ${OO.expected}, received ${OO.received}`;
          break;
        case EO.invalid_literal:
          MO = `Invalid literal value, expected ${JSON.stringify(OO.expected,kO.jsonStringifyReplacer)}`;
          break;
        case EO.unrecognized_keys:
          MO = `Unrecognized key(s) in object: ${kO.joinValues(OO.keys,", ")}`;
          break;
        case EO.invalid_union:
          MO = "Invalid input";
          break;
        case EO.invalid_union_discriminator:
          MO = `Invalid discriminator value. Expected ${kO.joinValues(OO.options)}`;
          break;
        case EO.invalid_enum_value:
          MO = `Invalid enum value. Expected ${kO.joinValues(OO.options)}, received '${OO.received}'`;
          break;
        case EO.invalid_arguments:
          MO = "Invalid function arguments";
          break;
        case EO.invalid_return_type:
          MO = "Invalid function return type";
          break;
        case EO.invalid_date:
          MO = "Invalid date";
          break;
        case EO.invalid_string:
          "object" === typeof OO.validation ? "includes" in OO.validation ? (MO = `Invalid input: must include "${OO.validation.includes}"`, "number" === typeof OO.validation.position && (MO = `${MO} at one or more positions greater than or equal to ${OO.validation.position}`)) : "startsWith" in OO.validation ? MO = `Invalid input: must start with "${OO.validation.startsWith}"` : "endsWith" in OO.validation ? MO = `Invalid input: must end with "${OO.validation.endsWith}"` : kO.assertNever(OO.validation) : MO = "regex" !== OO.validation ? `Invalid ${OO.validation}` : "Invalid";
          break;
        case EO.too_small:
          MO = "array" === OO.type ? `Array must contain ${OO.exact?"exactly":OO.inclusive?"at least":"more than"} ${OO.minimum} element(s)` : "string" === OO.type ? `String must contain ${OO.exact?"exactly":OO.inclusive?"at least":"over"} ${OO.minimum} character(s)` : "number" === OO.type ? `Number must be ${OO.exact?"exactly equal to ":OO.inclusive?"greater than or equal to ":"greater than "}${OO.minimum}` : "date" === OO.type ? `Date must be ${OO.exact?"exactly equal to ":OO.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(OO.minimum))}` : "Invalid input";
          break;
        case EO.too_big:
          MO = "array" === OO.type ? `Array must contain ${OO.exact?"exactly":OO.inclusive?"at most":"less than"} ${OO.maximum} element(s)` : "string" === OO.type ? `String must contain ${OO.exact?"exactly":OO.inclusive?"at most":"under"} ${OO.maximum} character(s)` : "number" === OO.type ? `Number must be ${OO.exact?"exactly":OO.inclusive?"less than or equal to":"less than"} ${OO.maximum}` : "bigint" === OO.type ? `BigInt must be ${OO.exact?"exactly":OO.inclusive?"less than or equal to":"less than"} ${OO.maximum}` : "date" === OO.type ? `Date must be ${OO.exact?"exactly":OO.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(OO.maximum))}` : "Invalid input";
          break;
        case EO.custom:
          MO = "Invalid input";
          break;
        case EO.invalid_intersection_types:
          MO = "Intersection results could not be merged";
          break;
        case EO.not_multiple_of:
          MO = `Number must be a multiple of ${OO.multipleOf}`;
          break;
        case EO.not_finite:
          MO = "Number must be finite";
          break;
        default:
          MO = DO.defaultError, kO.assertNever(OO)
      }
      return {
        message: MO
      }
    };
    let XO = xO;

    function pO() {
      return XO
    }
    const wO = OO => {
      const {
        data: DO,
        path: MO,
        errorMaps: TO,
        issueData: SO
      } = OO, HO = [...MO, ...SO.path || []], IO = {
        ...SO,
        path: HO
      };
      if (void 0 !== SO.message) return {
        ...SO,
        path: HO,
        message: SO.message
      };
      let uO = "";
      const kO = TO.filter((OO => !!OO)).slice().reverse();
      for (const aO of kO) uO = aO(IO, {
        data: DO,
        defaultError: uO
      }).message;
      return {
        ...SO,
        path: HO,
        message: uO
      }
    };

    function CO(OO, DO) {
      const MO = pO(),
        TO = wO({
          issueData: DO,
          data: OO.data,
          path: OO.path,
          errorMaps: [OO.common.contextualErrorMap, OO.schemaErrorMap, MO, MO === xO ? void 0 : xO].filter((OO => !!OO))
        });
      OO.common.issues.push(TO)
    }
    class ZO {
      constructor() {
        this.value = "valid"
      }
      Fy() {
        "valid" === this.value && (this.value = "Fy")
      }
      abort() {
        "aborted" !== this.value && (this.value = "aborted")
      }
      static mergeArray(OO, DO) {
        const MO = [];
        for (const TO of DO) {
          if ("aborted" === TO.status) return KO;
          "Fy" === TO.status && OO.Fy(), MO.push(TO.value)
        }
        return {
          status: OO.value,
          value: MO
        }
      }
      static async mergeObjectAsync(OO, DO) {
        const MO = [];
        for (const TO of DO) {
          const OO = await TO.key,
            DO = await TO.value;
          MO.push({
            key: OO,
            value: DO
          })
        }
        return ZO.mergeObjectSync(OO, MO)
      }
      static mergeObjectSync(OO, DO) {
        const MO = {};
        for (const TO of DO) {
          const {
            key: DO,
            value: SO
          } = TO;
          if ("aborted" === DO.status) return KO;
          if ("aborted" === SO.status) return KO;
          "Fy" === DO.status && OO.Fy(), "Fy" === SO.status && OO.Fy(), "__proto__" === DO.value || "undefined" === typeof SO.value && !TO.alwaysSet || (MO[DO.value] = SO.value)
        }
        return {
          status: OO.value,
          value: MO
        }
      }
    }
    const KO = Object.freeze({
        status: "aborted"
      }),
      UO = OO => ({
        status: "Fy",
        value: OO
      }),
      sO = OO => ({
        status: "valid",
        value: OO
      }),
      AO = OO => "aborted" === OO.status,
      RO = OO => "Fy" === OO.status,
      jO = OO => "valid" === OO.status,
      eO = OO => "undefined" !== typeof Promise && OO instanceof Promise;

    function yO(OO, DO, MO, TO) {
      if ("function" === typeof DO ? OO !== DO || !TO : !DO.has(OO)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return DO.get(OO)
    }

    function iO(OO, DO, MO, TO, SO) {
      if ("function" === typeof DO ? OO !== DO || !SO : !DO.has(OO)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return DO.set(OO, MO), MO
    }
    var YO, WO, fO;
    "function" === typeof SuppressedError && SuppressedError,
      function(OO) {
        OO.errToObj = OO => "string" === typeof OO ? {
          message: OO
        } : OO || {}, OO.toString = OO => "string" === typeof OO ? OO : null === OO || void 0 === OO ? void 0 : OO.message
      }(YO || (YO = {}));
    class NO {
      constructor(OO, DO, MO, TO) {
        this._cachedPath = [], this.parent = OO, this.data = DO, this._path = MO, this._key = TO
      }
      get path() {
        return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
      }
    }
    const lO = (OO, DO) => {
      if (jO(DO)) return {
        success: !0,
        data: DO.value
      };
      if (!OO.common.issues.length) throw new Error("Validation failed but no issues detected.");
      return {
        success: !1,
        get error() {
          if (this._error) return this._error;
          const DO = new PO(OO.common.issues);
          return this._error = DO, this._error
        }
      }
    };

    function dO(OO) {
      if (!OO) return {};
      const {
        errorMap: DO,
        invalid_type_error: MO,
        required_error: TO,
        description: SO
      } = OO;
      if (DO && (MO || TO)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
      if (DO) return {
        errorMap: DO,
        description: SO
      };
      return {
        errorMap: (DO, SO) => {
          var HO, IO;
          const {
            message: uO
          } = OO;
          return "invalid_enum_value" === DO.code ? {
            message: null !== uO && void 0 !== uO ? uO : SO.defaultError
          } : "undefined" === typeof SO.data ? {
            message: null !== (HO = null !== uO && void 0 !== uO ? uO : TO) && void 0 !== HO ? HO : SO.defaultError
          } : "invalid_type" !== DO.code ? {
            message: SO.defaultError
          } : {
            message: null !== (IO = null !== uO && void 0 !== uO ? uO : MO) && void 0 !== IO ? IO : SO.defaultError
          }
        },
        description: SO
      }
    }
    class qO {
      constructor(OO) {
        this.spa = this.safeParseAsync, this._def = OO, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this)
      }
      get description() {
        return this._def.description
      }
      _getType(OO) {
        return zO(OO.data)
      }
      _getOrReturnCtx(OO, DO) {
        return DO || {
          common: OO.parent.common,
          data: OO.data,
          parsedType: zO(OO.data),
          schemaErrorMap: this._def.errorMap,
          path: OO.path,
          parent: OO.parent
        }
      }
      _processInputParams(OO) {
        return {
          status: new ZO,
          ctx: {
            common: OO.parent.common,
            data: OO.data,
            parsedType: zO(OO.data),
            schemaErrorMap: this._def.errorMap,
            path: OO.path,
            parent: OO.parent
          }
        }
      }
      _parseSync(OO) {
        const DO = this._parse(OO);
        if (eO(DO)) throw new Error("Synchronous parse encountered promise.");
        return DO
      }
      _parseAsync(OO) {
        const DO = this._parse(OO);
        return Promise.resolve(DO)
      }
      parse(OO, DO) {
        const MO = this.safeParse(OO, DO);
        if (MO.success) return MO.data;
        throw MO.error
      }
      safeParse(OO, DO) {
        var MO;
        const TO = {
            common: {
              issues: [],
              async: null !== (MO = null === DO || void 0 === DO ? void 0 : DO.async) && void 0 !== MO && MO,
              contextualErrorMap: null === DO || void 0 === DO ? void 0 : DO.errorMap
            },
            path: (null === DO || void 0 === DO ? void 0 : DO.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: OO,
            parsedType: zO(OO)
          },
          SO = this._parseSync({
            data: OO,
            path: TO.path,
            parent: TO
          });
        return lO(TO, SO)
      }
      async parseAsync(OO, DO) {
        const MO = await this.safeParseAsync(OO, DO);
        if (MO.success) return MO.data;
        throw MO.error
      }
      async safeParseAsync(OO, DO) {
        const MO = {
            common: {
              issues: [],
              contextualErrorMap: null === DO || void 0 === DO ? void 0 : DO.errorMap,
              async: !0
            },
            path: (null === DO || void 0 === DO ? void 0 : DO.path) || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: OO,
            parsedType: zO(OO)
          },
          TO = this._parse({
            data: OO,
            path: MO.path,
            parent: MO
          }),
          SO = await (eO(TO) ? TO : Promise.resolve(TO));
        return lO(MO, SO)
      }
      refine(OO, DO) {
        const MO = OO => "string" === typeof DO || "undefined" === typeof DO ? {
          message: DO
        } : "function" === typeof DO ? DO(OO) : DO;
        return this._refinement(((DO, TO) => {
          const SO = OO(DO),
            HO = () => TO.addIssue({
              code: EO.custom,
              ...MO(DO)
            });
          return "undefined" !== typeof Promise && SO instanceof Promise ? SO.then((OO => !!OO || (HO(), !1))) : !!SO || (HO(), !1)
        }))
      }
      refinement(OO, DO) {
        return this._refinement(((MO, TO) => !!OO(MO) || (TO.addIssue("function" === typeof DO ? DO(MO, TO) : DO), !1)))
      }
      _refinement(OO) {
        return new ND({
          schema: this,
          typeName: oD.ZodEffects,
          effect: {
            type: "refinement",
            refinement: OO
          }
        })
      }
      superRefine(OO) {
        return this._refinement(OO)
      }
      optional() {
        return lD.create(this, this._def)
      }
      nullable() {
        return dD.create(this, this._def)
      }
      nullish() {
        return this.nullable().optional()
      }
      array() {
        return PD.create(this, this._def)
      }
      promise() {
        return fD.create(this, this._def)
      }
      or(OO) {
        return pD.create([this, OO], this._def)
      }
      and(OO) {
        return KD.create(this, OO, this._def)
      }
      transform(OO) {
        return new ND({
          ...dO(this._def),
          schema: this,
          typeName: oD.ZodEffects,
          effect: {
            type: "transform",
            transform: OO
          }
        })
      }
      default (OO) {
        const DO = "function" === typeof OO ? OO : () => OO;
        return new qD({
          ...dO(this._def),
          innerType: this,
          defaultValue: DO,
          typeName: oD.ZodDefault
        })
      }
      brand() {
        return new JD({
          typeName: oD.ZodBranded,
          type: this,
          ...dO(this._def)
        })
      } catch (OO) {
        const DO = "function" === typeof OO ? OO : () => OO;
        return new hD({
          ...dO(this._def),
          innerType: this,
          catchValue: DO,
          typeName: oD.ZodCatch
        })
      }
      describe(OO) {
        return new(0, this.constructor)({
          ...this._def,
          description: OO
        })
      }
      pipe(OO) {
        return BD.create(this, OO)
      }
      readonly() {
        return mD.create(this)
      }
      isOptional() {
        return this.safeParse(void 0).success
      }
      isNullable() {
        return this.safeParse(null).success
      }
    }
    const hO = /^c[^\s-]{8,}$/i,
      rO = /^[0-9a-z]+$/,
      cO = /^[0-9A-HJKMNP-TV-Z]{26}$/,
      JO = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
      BO = /^[a-z0-9_-]{21}$/i,
      mO = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
      FO = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
    let tO;
    const oO = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      vO = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
      VO = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
      bO = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
      GO = new RegExp(`^${bO}$`);

    function nO(OO) {
      let DO = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
      return OO.precision ? DO = `${DO}\\.\\d{${OO.precision}}` : null == OO.precision && (DO = `${DO}(\\.\\d+)?`), DO
    }

    function OD(OO) {
      let DO = `${bO}T${nO(OO)}`;
      const MO = [];
      return MO.push(OO.local ? "Z?" : "Z"), OO.offset && MO.push("([+-]\\d{2}:?\\d{2})"), DO = `${DO}(${MO.join("|")})`, new RegExp(`^${DO}$`)
    }

    function DD(OO, DO) {
      return !("v4" !== DO && DO || !oO.test(OO)) || !("v6" !== DO && DO || !vO.test(OO))
    }
    class MD extends qO {
      _parse(OO) {
        this._def.coerce && (OO.data = String(OO.data));
        if (this._getType(OO) !== gO.string) {
          const DO = this._getOrReturnCtx(OO);
          return CO(DO, {
            code: EO.invalid_type,
            expected: gO.string,
            received: DO.parsedType
          }), KO
        }
        const DO = new ZO;
        let MO;
        for (const SO of this._def.checks)
          if ("min" === SO.kind) OO.data.length < SO.value && (MO = this._getOrReturnCtx(OO, MO), CO(MO, {
            code: EO.too_small,
            minimum: SO.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: SO.message
          }), DO.Fy());
          else if ("max" === SO.kind) OO.data.length > SO.value && (MO = this._getOrReturnCtx(OO, MO), CO(MO, {
          code: EO.too_big,
          maximum: SO.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: SO.message
        }), DO.Fy());
        else if ("length" === SO.kind) {
          const TO = OO.data.length > SO.value,
            HO = OO.data.length < SO.value;
          (TO || HO) && (MO = this._getOrReturnCtx(OO, MO), TO ? CO(MO, {
            code: EO.too_big,
            maximum: SO.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: SO.message
          }) : HO && CO(MO, {
            code: EO.too_small,
            minimum: SO.value,
            type: "string",
            inclusive: !0,
            exact: !0,
            message: SO.message
          }), DO.Fy())
        } else if ("email" === SO.kind) FO.test(OO.data) || (MO = this._getOrReturnCtx(OO, MO), CO(MO, {
          validation: "email",
          code: EO.invalid_string,
          message: SO.message
        }), DO.Fy());
        else if ("emoji" === SO.kind) tO || (tO = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), tO.test(OO.data) || (MO = this._getOrReturnCtx(OO, MO), CO(MO, {
          validation: "emoji",
          code: EO.invalid_string,
          message: SO.message
        }), DO.Fy());
        else if ("uuid" === SO.kind) JO.test(OO.data) || (MO = this._getOrReturnCtx(OO, MO), CO(MO, {
          validation: "uuid",
          code: EO.invalid_string,
          message: SO.message
        }), DO.Fy());
        else if ("nanoid" === SO.kind) BO.test(OO.data) || (MO = this._getOrReturnCtx(OO, MO), CO(MO, {
          validation: "nanoid",
          code: EO.invalid_string,
          message: SO.message
        }), DO.Fy());
        else if ("cuid" === SO.kind) hO.test(OO.data) || (MO = this._getOrReturnCtx(OO, MO), CO(MO, {
          validation: "cuid",
          code: EO.invalid_string,
          message: SO.message
        }), DO.Fy());
        else if ("cuid2" === SO.kind) rO.test(OO.data) || (MO = this._getOrReturnCtx(OO, MO), CO(MO, {
          validation: "cuid2",
          code: EO.invalid_string,
          message: SO.message
        }), DO.Fy());
        else if ("ulid" === SO.kind) cO.test(OO.data) || (MO = this._getOrReturnCtx(OO, MO), CO(MO, {
          validation: "ulid",
          code: EO.invalid_string,
          message: SO.message
        }), DO.Fy());
        else if ("url" === SO.kind) try {
          new URL(OO.data)
        } catch (TO) {
          MO = this._getOrReturnCtx(OO, MO), CO(MO, {
            validation: "url",
            code: EO.invalid_string,
            message: SO.message
          }), DO.Fy()
        } else if ("regex" === SO.kind) {
          SO.regex.lastIndex = 0;
          SO.regex.test(OO.data) || (MO = this._getOrReturnCtx(OO, MO), CO(MO, {
            validation: "regex",
            code: EO.invalid_string,
            message: SO.message
          }), DO.Fy())
        } else if ("trim" === SO.kind) OO.data = OO.data.trim();
        else if ("includes" === SO.kind) OO.data.includes(SO.value, SO.position) || (MO = this._getOrReturnCtx(OO, MO), CO(MO, {
          code: EO.invalid_string,
          validation: {
            includes: SO.value,
            position: SO.position
          },
          message: SO.message
        }), DO.Fy());
        else if ("toLowerCase" === SO.kind) OO.data = OO.data.toLowerCase();
        else if ("toUpperCase" === SO.kind) OO.data = OO.data.toUpperCase();
        else if ("startsWith" === SO.kind) OO.data.startsWith(SO.value) || (MO = this._getOrReturnCtx(OO, MO), CO(MO, {
          code: EO.invalid_string,
          validation: {
            startsWith: SO.value
          },
          message: SO.message
        }), DO.Fy());
        else if ("endsWith" === SO.kind) OO.data.endsWith(SO.value) || (MO = this._getOrReturnCtx(OO, MO), CO(MO, {
          code: EO.invalid_string,
          validation: {
            endsWith: SO.value
          },
          message: SO.message
        }), DO.Fy());
        else if ("datetime" === SO.kind) {
          OD(SO).test(OO.data) || (MO = this._getOrReturnCtx(OO, MO), CO(MO, {
            code: EO.invalid_string,
            validation: "datetime",
            message: SO.message
          }), DO.Fy())
        } else if ("date" === SO.kind) {
          GO.test(OO.data) || (MO = this._getOrReturnCtx(OO, MO), CO(MO, {
            code: EO.invalid_string,
            validation: "date",
            message: SO.message
          }), DO.Fy())
        } else if ("time" === SO.kind) {
          new RegExp(`^${nO(SO)}$`).test(OO.data) || (MO = this._getOrReturnCtx(OO, MO), CO(MO, {
            code: EO.invalid_string,
            validation: "time",
            message: SO.message
          }), DO.Fy())
        } else "duration" === SO.kind ? mO.test(OO.data) || (MO = this._getOrReturnCtx(OO, MO), CO(MO, {
          validation: "duration",
          code: EO.invalid_string,
          message: SO.message
        }), DO.Fy()) : "ip" === SO.kind ? DD(OO.data, SO.version) || (MO = this._getOrReturnCtx(OO, MO), CO(MO, {
          validation: "ip",
          code: EO.invalid_string,
          message: SO.message
        }), DO.Fy()) : "base64" === SO.kind ? VO.test(OO.data) || (MO = this._getOrReturnCtx(OO, MO), CO(MO, {
          validation: "base64",
          code: EO.invalid_string,
          message: SO.message
        }), DO.Fy()) : kO.assertNever(SO);
        return {
          status: DO.value,
          value: OO.data
        }
      }
      _regex(OO, DO, MO) {
        return this.refinement((DO => OO.test(DO)), {
          validation: DO,
          code: EO.invalid_string,
          ...YO.errToObj(MO)
        })
      }
      _addCheck(OO) {
        return new MD({
          ...this._def,
          checks: [...this._def.checks, OO]
        })
      }
      email(OO) {
        return this._addCheck({
          kind: "email",
          ...YO.errToObj(OO)
        })
      }
      url(OO) {
        return this._addCheck({
          kind: "url",
          ...YO.errToObj(OO)
        })
      }
      emoji(OO) {
        return this._addCheck({
          kind: "emoji",
          ...YO.errToObj(OO)
        })
      }
      uuid(OO) {
        return this._addCheck({
          kind: "uuid",
          ...YO.errToObj(OO)
        })
      }
      nanoid(OO) {
        return this._addCheck({
          kind: "nanoid",
          ...YO.errToObj(OO)
        })
      }
      cuid(OO) {
        return this._addCheck({
          kind: "cuid",
          ...YO.errToObj(OO)
        })
      }
      cuid2(OO) {
        return this._addCheck({
          kind: "cuid2",
          ...YO.errToObj(OO)
        })
      }
      ulid(OO) {
        return this._addCheck({
          kind: "ulid",
          ...YO.errToObj(OO)
        })
      }
      base64(OO) {
        return this._addCheck({
          kind: "base64",
          ...YO.errToObj(OO)
        })
      }
      ip(OO) {
        return this._addCheck({
          kind: "ip",
          ...YO.errToObj(OO)
        })
      }
      datetime(OO) {
        var DO, MO;
        return "string" === typeof OO ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: OO
        }) : this._addCheck({
          kind: "datetime",
          precision: "undefined" === typeof(null === OO || void 0 === OO ? void 0 : OO.precision) ? null : null === OO || void 0 === OO ? void 0 : OO.precision,
          offset: null !== (DO = null === OO || void 0 === OO ? void 0 : OO.offset) && void 0 !== DO && DO,
          local: null !== (MO = null === OO || void 0 === OO ? void 0 : OO.local) && void 0 !== MO && MO,
          ...YO.errToObj(null === OO || void 0 === OO ? void 0 : OO.message)
        })
      }
      date(OO) {
        return this._addCheck({
          kind: "date",
          message: OO
        })
      }
      time(OO) {
        return "string" === typeof OO ? this._addCheck({
          kind: "time",
          precision: null,
          message: OO
        }) : this._addCheck({
          kind: "time",
          precision: "undefined" === typeof(null === OO || void 0 === OO ? void 0 : OO.precision) ? null : null === OO || void 0 === OO ? void 0 : OO.precision,
          ...YO.errToObj(null === OO || void 0 === OO ? void 0 : OO.message)
        })
      }
      duration(OO) {
        return this._addCheck({
          kind: "duration",
          ...YO.errToObj(OO)
        })
      }
      regex(OO, DO) {
        return this._addCheck({
          kind: "regex",
          regex: OO,
          ...YO.errToObj(DO)
        })
      }
      includes(OO, DO) {
        return this._addCheck({
          kind: "includes",
          value: OO,
          position: null === DO || void 0 === DO ? void 0 : DO.position,
          ...YO.errToObj(null === DO || void 0 === DO ? void 0 : DO.message)
        })
      }
      startsWith(OO, DO) {
        return this._addCheck({
          kind: "startsWith",
          value: OO,
          ...YO.errToObj(DO)
        })
      }
      endsWith(OO, DO) {
        return this._addCheck({
          kind: "endsWith",
          value: OO,
          ...YO.errToObj(DO)
        })
      }
      min(OO, DO) {
        return this._addCheck({
          kind: "min",
          value: OO,
          ...YO.errToObj(DO)
        })
      }
      max(OO, DO) {
        return this._addCheck({
          kind: "max",
          value: OO,
          ...YO.errToObj(DO)
        })
      }
      length(OO, DO) {
        return this._addCheck({
          kind: "length",
          value: OO,
          ...YO.errToObj(DO)
        })
      }
      nonempty(OO) {
        return this.min(1, YO.errToObj(OO))
      }
      trim() {
        return new MD({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "trim"
          }]
        })
      }
      toLowerCase() {
        return new MD({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toLowerCase"
          }]
        })
      }
      toUpperCase() {
        return new MD({
          ...this._def,
          checks: [...this._def.checks, {
            kind: "toUpperCase"
          }]
        })
      }
      get isDatetime() {
        return !!this._def.checks.find((OO => "datetime" === OO.kind))
      }
      get isDate() {
        return !!this._def.checks.find((OO => "date" === OO.kind))
      }
      get isTime() {
        return !!this._def.checks.find((OO => "time" === OO.kind))
      }
      get isDuration() {
        return !!this._def.checks.find((OO => "duration" === OO.kind))
      }
      get isEmail() {
        return !!this._def.checks.find((OO => "email" === OO.kind))
      }
      get isURL() {
        return !!this._def.checks.find((OO => "url" === OO.kind))
      }
      get isEmoji() {
        return !!this._def.checks.find((OO => "emoji" === OO.kind))
      }
      get isUUID() {
        return !!this._def.checks.find((OO => "uuid" === OO.kind))
      }
      get isNANOID() {
        return !!this._def.checks.find((OO => "nanoid" === OO.kind))
      }
      get isCUID() {
        return !!this._def.checks.find((OO => "cuid" === OO.kind))
      }
      get isCUID2() {
        return !!this._def.checks.find((OO => "cuid2" === OO.kind))
      }
      get isULID() {
        return !!this._def.checks.find((OO => "ulid" === OO.kind))
      }
      get isIP() {
        return !!this._def.checks.find((OO => "ip" === OO.kind))
      }
      get isBase64() {
        return !!this._def.checks.find((OO => "base64" === OO.kind))
      }
      get minLength() {
        let OO = null;
        for (const DO of this._def.checks) "min" === DO.kind && (null === OO || DO.value > OO) && (OO = DO.value);
        return OO
      }
      get maxLength() {
        let OO = null;
        for (const DO of this._def.checks) "max" === DO.kind && (null === OO || DO.value < OO) && (OO = DO.value);
        return OO
      }
    }

    function TD(OO, DO) {
      const MO = (OO.toString().split(".")[1] || "").length,
        TO = (DO.toString().split(".")[1] || "").length,
        SO = MO > TO ? MO : TO;
      return parseInt(OO.toFixed(SO).replace(".", "")) % parseInt(DO.toFixed(SO).replace(".", "")) / Math.pow(10, SO)
    }
    MD.create = OO => {
      var DO;
      return new MD({
        checks: [],
        typeName: oD.ZodString,
        coerce: null !== (DO = null === OO || void 0 === OO ? void 0 : OO.coerce) && void 0 !== DO && DO,
        ...dO(OO)
      })
    };
    class SD extends qO {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
      }
      _parse(OO) {
        this._def.coerce && (OO.data = Number(OO.data));
        if (this._getType(OO) !== gO.number) {
          const DO = this._getOrReturnCtx(OO);
          return CO(DO, {
            code: EO.invalid_type,
            expected: gO.number,
            received: DO.parsedType
          }), KO
        }
        let DO;
        const MO = new ZO;
        for (const TO of this._def.checks)
          if ("int" === TO.kind) kO.isInteger(OO.data) || (DO = this._getOrReturnCtx(OO, DO), CO(DO, {
            code: EO.invalid_type,
            expected: "integer",
            received: "float",
            message: TO.message
          }), MO.Fy());
          else if ("min" === TO.kind) {
          (TO.inclusive ? OO.data < TO.value : OO.data <= TO.value) && (DO = this._getOrReturnCtx(OO, DO), CO(DO, {
            code: EO.too_small,
            minimum: TO.value,
            type: "number",
            inclusive: TO.inclusive,
            exact: !1,
            message: TO.message
          }), MO.Fy())
        } else if ("max" === TO.kind) {
          (TO.inclusive ? OO.data > TO.value : OO.data >= TO.value) && (DO = this._getOrReturnCtx(OO, DO), CO(DO, {
            code: EO.too_big,
            maximum: TO.value,
            type: "number",
            inclusive: TO.inclusive,
            exact: !1,
            message: TO.message
          }), MO.Fy())
        } else "multipleOf" === TO.kind ? 0 !== TD(OO.data, TO.value) && (DO = this._getOrReturnCtx(OO, DO), CO(DO, {
          code: EO.not_multiple_of,
          multipleOf: TO.value,
          message: TO.message
        }), MO.Fy()) : "finite" === TO.kind ? Number.isFinite(OO.data) || (DO = this._getOrReturnCtx(OO, DO), CO(DO, {
          code: EO.not_finite,
          message: TO.message
        }), MO.Fy()) : kO.assertNever(TO);
        return {
          status: MO.value,
          value: OO.data
        }
      }
      gte(OO, DO) {
        return this.setLimit("min", OO, !0, YO.toString(DO))
      }
      gt(OO, DO) {
        return this.setLimit("min", OO, !1, YO.toString(DO))
      }
      lte(OO, DO) {
        return this.setLimit("max", OO, !0, YO.toString(DO))
      }
      lt(OO, DO) {
        return this.setLimit("max", OO, !1, YO.toString(DO))
      }
      setLimit(OO, DO, MO, TO) {
        return new SD({
          ...this._def,
          checks: [...this._def.checks, {
            kind: OO,
            value: DO,
            inclusive: MO,
            message: YO.toString(TO)
          }]
        })
      }
      _addCheck(OO) {
        return new SD({
          ...this._def,
          checks: [...this._def.checks, OO]
        })
      }
      int(OO) {
        return this._addCheck({
          kind: "int",
          message: YO.toString(OO)
        })
      }
      positive(OO) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !1,
          message: YO.toString(OO)
        })
      }
      negative(OO) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !1,
          message: YO.toString(OO)
        })
      }
      nonpositive(OO) {
        return this._addCheck({
          kind: "max",
          value: 0,
          inclusive: !0,
          message: YO.toString(OO)
        })
      }
      nonnegative(OO) {
        return this._addCheck({
          kind: "min",
          value: 0,
          inclusive: !0,
          message: YO.toString(OO)
        })
      }
      multipleOf(OO, DO) {
        return this._addCheck({
          kind: "multipleOf",
          value: OO,
          message: YO.toString(DO)
        })
      }
      finite(OO) {
        return this._addCheck({
          kind: "finite",
          message: YO.toString(OO)
        })
      }
      safe(OO) {
        return this._addCheck({
          kind: "min",
          inclusive: !0,
          value: Number.MIN_SAFE_INTEGER,
          message: YO.toString(OO)
        })._addCheck({
          kind: "max",
          inclusive: !0,
          value: Number.MAX_SAFE_INTEGER,
          message: YO.toString(OO)
        })
      }
      get minValue() {
        let OO = null;
        for (const DO of this._def.checks) "min" === DO.kind && (null === OO || DO.value > OO) && (OO = DO.value);
        return OO
      }
      get maxValue() {
        let OO = null;
        for (const DO of this._def.checks) "max" === DO.kind && (null === OO || DO.value < OO) && (OO = DO.value);
        return OO
      }
      get isInt() {
        return !!this._def.checks.find((OO => "int" === OO.kind || "multipleOf" === OO.kind && kO.isInteger(OO.value)))
      }
      get isFinite() {
        let OO = null,
          DO = null;
        for (const MO of this._def.checks) {
          if ("finite" === MO.kind || "int" === MO.kind || "multipleOf" === MO.kind) return !0;
          "min" === MO.kind ? (null === DO || MO.value > DO) && (DO = MO.value) : "max" === MO.kind && (null === OO || MO.value < OO) && (OO = MO.value)
        }
        return Number.isFinite(DO) && Number.isFinite(OO)
      }
    }
    SD.create = OO => new SD({
      checks: [],
      typeName: oD.ZodNumber,
      coerce: (null === OO || void 0 === OO ? void 0 : OO.coerce) || !1,
      ...dO(OO)
    });
    class HD extends qO {
      constructor() {
        super(...arguments), this.min = this.gte, this.max = this.lte
      }
      _parse(OO) {
        this._def.coerce && (OO.data = BigInt(OO.data));
        if (this._getType(OO) !== gO.bigint) {
          const DO = this._getOrReturnCtx(OO);
          return CO(DO, {
            code: EO.invalid_type,
            expected: gO.bigint,
            received: DO.parsedType
          }), KO
        }
        let DO;
        const MO = new ZO;
        for (const TO of this._def.checks)
          if ("min" === TO.kind) {
            (TO.inclusive ? OO.data < TO.value : OO.data <= TO.value) && (DO = this._getOrReturnCtx(OO, DO), CO(DO, {
              code: EO.too_small,
              type: "bigint",
              minimum: TO.value,
              inclusive: TO.inclusive,
              message: TO.message
            }), MO.Fy())
          } else if ("max" === TO.kind) {
          (TO.inclusive ? OO.data > TO.value : OO.data >= TO.value) && (DO = this._getOrReturnCtx(OO, DO), CO(DO, {
            code: EO.too_big,
            type: "bigint",
            maximum: TO.value,
            inclusive: TO.inclusive,
            message: TO.message
          }), MO.Fy())
        } else "multipleOf" === TO.kind ? OO.data % TO.value !== BigInt(0) && (DO = this._getOrReturnCtx(OO, DO), CO(DO, {
          code: EO.not_multiple_of,
          multipleOf: TO.value,
          message: TO.message
        }), MO.Fy()) : kO.assertNever(TO);
        return {
          status: MO.value,
          value: OO.data
        }
      }
      gte(OO, DO) {
        return this.setLimit("min", OO, !0, YO.toString(DO))
      }
      gt(OO, DO) {
        return this.setLimit("min", OO, !1, YO.toString(DO))
      }
      lte(OO, DO) {
        return this.setLimit("max", OO, !0, YO.toString(DO))
      }
      lt(OO, DO) {
        return this.setLimit("max", OO, !1, YO.toString(DO))
      }
      setLimit(OO, DO, MO, TO) {
        return new HD({
          ...this._def,
          checks: [...this._def.checks, {
            kind: OO,
            value: DO,
            inclusive: MO,
            message: YO.toString(TO)
          }]
        })
      }
      _addCheck(OO) {
        return new HD({
          ...this._def,
          checks: [...this._def.checks, OO]
        })
      }
      positive(OO) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !1,
          message: YO.toString(OO)
        })
      }
      negative(OO) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !1,
          message: YO.toString(OO)
        })
      }
      nonpositive(OO) {
        return this._addCheck({
          kind: "max",
          value: BigInt(0),
          inclusive: !0,
          message: YO.toString(OO)
        })
      }
      nonnegative(OO) {
        return this._addCheck({
          kind: "min",
          value: BigInt(0),
          inclusive: !0,
          message: YO.toString(OO)
        })
      }
      multipleOf(OO, DO) {
        return this._addCheck({
          kind: "multipleOf",
          value: OO,
          message: YO.toString(DO)
        })
      }
      get minValue() {
        let OO = null;
        for (const DO of this._def.checks) "min" === DO.kind && (null === OO || DO.value > OO) && (OO = DO.value);
        return OO
      }
      get maxValue() {
        let OO = null;
        for (const DO of this._def.checks) "max" === DO.kind && (null === OO || DO.value < OO) && (OO = DO.value);
        return OO
      }
    }
    HD.create = OO => {
      var DO;
      return new HD({
        checks: [],
        typeName: oD.ZodBigInt,
        coerce: null !== (DO = null === OO || void 0 === OO ? void 0 : OO.coerce) && void 0 !== DO && DO,
        ...dO(OO)
      })
    };
    class ID extends qO {
      _parse(OO) {
        this._def.coerce && (OO.data = Boolean(OO.data));
        if (this._getType(OO) !== gO.boolean) {
          const DO = this._getOrReturnCtx(OO);
          return CO(DO, {
            code: EO.invalid_type,
            expected: gO.boolean,
            received: DO.parsedType
          }), KO
        }
        return sO(OO.data)
      }
    }
    ID.create = OO => new ID({
      typeName: oD.ZodBoolean,
      coerce: (null === OO || void 0 === OO ? void 0 : OO.coerce) || !1,
      ...dO(OO)
    });
    class uD extends qO {
      _parse(OO) {
        this._def.coerce && (OO.data = new Date(OO.data));
        if (this._getType(OO) !== gO.date) {
          const DO = this._getOrReturnCtx(OO);
          return CO(DO, {
            code: EO.invalid_type,
            expected: gO.date,
            received: DO.parsedType
          }), KO
        }
        if (isNaN(OO.data.getTime())) {
          return CO(this._getOrReturnCtx(OO), {
            code: EO.invalid_date
          }), KO
        }
        const DO = new ZO;
        let MO;
        for (const TO of this._def.checks) "min" === TO.kind ? OO.data.getTime() < TO.value && (MO = this._getOrReturnCtx(OO, MO), CO(MO, {
          code: EO.too_small,
          message: TO.message,
          inclusive: !0,
          exact: !1,
          minimum: TO.value,
          type: "date"
        }), DO.Fy()) : "max" === TO.kind ? OO.data.getTime() > TO.value && (MO = this._getOrReturnCtx(OO, MO), CO(MO, {
          code: EO.too_big,
          message: TO.message,
          inclusive: !0,
          exact: !1,
          maximum: TO.value,
          type: "date"
        }), DO.Fy()) : kO.assertNever(TO);
        return {
          status: DO.value,
          value: new Date(OO.data.getTime())
        }
      }
      _addCheck(OO) {
        return new uD({
          ...this._def,
          checks: [...this._def.checks, OO]
        })
      }
      min(OO, DO) {
        return this._addCheck({
          kind: "min",
          value: OO.getTime(),
          message: YO.toString(DO)
        })
      }
      max(OO, DO) {
        return this._addCheck({
          kind: "max",
          value: OO.getTime(),
          message: YO.toString(DO)
        })
      }
      get minDate() {
        let OO = null;
        for (const DO of this._def.checks) "min" === DO.kind && (null === OO || DO.value > OO) && (OO = DO.value);
        return null != OO ? new Date(OO) : null
      }
      get maxDate() {
        let OO = null;
        for (const DO of this._def.checks) "max" === DO.kind && (null === OO || DO.value < OO) && (OO = DO.value);
        return null != OO ? new Date(OO) : null
      }
    }
    uD.create = OO => new uD({
      checks: [],
      coerce: (null === OO || void 0 === OO ? void 0 : OO.coerce) || !1,
      typeName: oD.ZodDate,
      ...dO(OO)
    });
    class kD extends qO {
      _parse(OO) {
        if (this._getType(OO) !== gO.symbol) {
          const DO = this._getOrReturnCtx(OO);
          return CO(DO, {
            code: EO.invalid_type,
            expected: gO.symbol,
            received: DO.parsedType
          }), KO
        }
        return sO(OO.data)
      }
    }
    kD.create = OO => new kD({
      typeName: oD.ZodSymbol,
      ...dO(OO)
    });
    class aD extends qO {
      _parse(OO) {
        if (this._getType(OO) !== gO.undefined) {
          const DO = this._getOrReturnCtx(OO);
          return CO(DO, {
            code: EO.invalid_type,
            expected: gO.undefined,
            received: DO.parsedType
          }), KO
        }
        return sO(OO.data)
      }
    }
    aD.create = OO => new aD({
      typeName: oD.ZodUndefined,
      ...dO(OO)
    });
    class QD extends qO {
      _parse(OO) {
        if (this._getType(OO) !== gO.null) {
          const DO = this._getOrReturnCtx(OO);
          return CO(DO, {
            code: EO.invalid_type,
            expected: gO.null,
            received: DO.parsedType
          }), KO
        }
        return sO(OO.data)
      }
    }
    QD.create = OO => new QD({
      typeName: oD.ZodNull,
      ...dO(OO)
    });
    class LD extends qO {
      constructor() {
        super(...arguments), this._any = !0
      }
      _parse(OO) {
        return sO(OO.data)
      }
    }
    LD.create = OO => new LD({
      typeName: oD.ZodAny,
      ...dO(OO)
    });
    class gD extends qO {
      constructor() {
        super(...arguments), this._unknown = !0
      }
      _parse(OO) {
        return sO(OO.data)
      }
    }
    gD.create = OO => new gD({
      typeName: oD.ZodUnknown,
      ...dO(OO)
    });
    class zD extends qO {
      _parse(OO) {
        const DO = this._getOrReturnCtx(OO);
        return CO(DO, {
          code: EO.invalid_type,
          expected: gO.never,
          received: DO.parsedType
        }), KO
      }
    }
    zD.create = OO => new zD({
      typeName: oD.ZodNever,
      ...dO(OO)
    });
    class ED extends qO {
      _parse(OO) {
        if (this._getType(OO) !== gO.undefined) {
          const DO = this._getOrReturnCtx(OO);
          return CO(DO, {
            code: EO.invalid_type,
            expected: gO.void,
            received: DO.parsedType
          }), KO
        }
        return sO(OO.data)
      }
    }
    ED.create = OO => new ED({
      typeName: oD.ZodVoid,
      ...dO(OO)
    });
    class PD extends qO {
      _parse(OO) {
        const {
          ctx: DO,
          status: MO
        } = this._processInputParams(OO), TO = this._def;
        if (DO.parsedType !== gO.array) return CO(DO, {
          code: EO.invalid_type,
          expected: gO.array,
          received: DO.parsedType
        }), KO;
        if (null !== TO.exactLength) {
          const OO = DO.data.length > TO.exactLength.value,
            SO = DO.data.length < TO.exactLength.value;
          (OO || SO) && (CO(DO, {
            code: OO ? EO.too_big : EO.too_small,
            minimum: SO ? TO.exactLength.value : void 0,
            maximum: OO ? TO.exactLength.value : void 0,
            type: "array",
            inclusive: !0,
            exact: !0,
            message: TO.exactLength.message
          }), MO.Fy())
        }
        if (null !== TO.minLength && DO.data.length < TO.minLength.value && (CO(DO, {
            code: EO.too_small,
            minimum: TO.minLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: TO.minLength.message
          }), MO.Fy()), null !== TO.maxLength && DO.data.length > TO.maxLength.value && (CO(DO, {
            code: EO.too_big,
            maximum: TO.maxLength.value,
            type: "array",
            inclusive: !0,
            exact: !1,
            message: TO.maxLength.message
          }), MO.Fy()), DO.common.async) return Promise.all([...DO.data].map(((OO, MO) => TO.type._parseAsync(new NO(DO, OO, DO.path, MO))))).then((OO => ZO.mergeArray(MO, OO)));
        const SO = [...DO.data].map(((OO, MO) => TO.type._parseSync(new NO(DO, OO, DO.path, MO))));
        return ZO.mergeArray(MO, SO)
      }
      get element() {
        return this._def.type
      }
      min(OO, DO) {
        return new PD({
          ...this._def,
          minLength: {
            value: OO,
            message: YO.toString(DO)
          }
        })
      }
      max(OO, DO) {
        return new PD({
          ...this._def,
          maxLength: {
            value: OO,
            message: YO.toString(DO)
          }
        })
      }
      length(OO, DO) {
        return new PD({
          ...this._def,
          exactLength: {
            value: OO,
            message: YO.toString(DO)
          }
        })
      }
      nonempty(OO) {
        return this.min(1, OO)
      }
    }

    function xD(OO) {
      if (OO instanceof XD) {
        const DO = {};
        for (const MO in OO.shape) {
          const TO = OO.shape[MO];
          DO[MO] = lD.create(xD(TO))
        }
        return new XD({
          ...OO._def,
          shape: () => DO
        })
      }
      return OO instanceof PD ? new PD({
        ...OO._def,
        type: xD(OO.element)
      }) : OO instanceof lD ? lD.create(xD(OO.unwrap())) : OO instanceof dD ? dD.create(xD(OO.unwrap())) : OO instanceof UD ? UD.create(OO.items.map((OO => xD(OO)))) : OO
    }
    PD.create = (OO, DO) => new PD({
      type: OO,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: oD.ZodArray,
      ...dO(DO)
    });
    class XD extends qO {
      constructor() {
        super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
      }
      _getCached() {
        if (null !== this._cached) return this._cached;
        const OO = this._def.shape(),
          DO = kO.objectKeys(OO);
        return this._cached = {
          shape: OO,
          keys: DO
        }
      }
      _parse(OO) {
        if (this._getType(OO) !== gO.object) {
          const DO = this._getOrReturnCtx(OO);
          return CO(DO, {
            code: EO.invalid_type,
            expected: gO.object,
            received: DO.parsedType
          }), KO
        }
        const {
          status: DO,
          ctx: MO
        } = this._processInputParams(OO), {
          shape: TO,
          keys: SO
        } = this._getCached(), HO = [];
        if (!(this._def.catchall instanceof zD && "strip" === this._def.unknownKeys))
          for (const uO in MO.data) SO.includes(uO) || HO.push(uO);
        const IO = [];
        for (const uO of SO) {
          const OO = TO[uO],
            DO = MO.data[uO];
          IO.push({
            key: {
              status: "valid",
              value: uO
            },
            value: OO._parse(new NO(MO, DO, MO.path, uO)),
            alwaysSet: uO in MO.data
          })
        }
        if (this._def.catchall instanceof zD) {
          const OO = this._def.unknownKeys;
          if ("passthrough" === OO)
            for (const DO of HO) IO.push({
              key: {
                status: "valid",
                value: DO
              },
              value: {
                status: "valid",
                value: MO.data[DO]
              }
            });
          else if ("strict" === OO) HO.length > 0 && (CO(MO, {
            code: EO.unrecognized_keys,
            keys: HO
          }), DO.Fy());
          else if ("strip" !== OO) throw new Error("Internal ZodObject error: invalid unknownKeys value.")
        } else {
          const OO = this._def.catchall;
          for (const DO of HO) {
            const TO = MO.data[DO];
            IO.push({
              key: {
                status: "valid",
                value: DO
              },
              value: OO._parse(new NO(MO, TO, MO.path, DO)),
              alwaysSet: DO in MO.data
            })
          }
        }
        return MO.common.async ? Promise.resolve().then((async () => {
          const OO = [];
          for (const DO of IO) {
            const MO = await DO.key,
              TO = await DO.value;
            OO.push({
              key: MO,
              value: TO,
              alwaysSet: DO.alwaysSet
            })
          }
          return OO
        })).then((OO => ZO.mergeObjectSync(DO, OO))) : ZO.mergeObjectSync(DO, IO)
      }
      get shape() {
        return this._def.shape()
      }
      strict(OO) {
        return YO.errToObj, new XD({
          ...this._def,
          unknownKeys: "strict",
          ...void 0 !== OO ? {
            errorMap: (DO, MO) => {
              var TO, SO, HO, IO;
              const uO = null !== (HO = null === (SO = (TO = this._def).errorMap) || void 0 === SO ? void 0 : SO.call(TO, DO, MO).message) && void 0 !== HO ? HO : MO.defaultError;
              return "unrecognized_keys" === DO.code ? {
                message: null !== (IO = YO.errToObj(OO).message) && void 0 !== IO ? IO : uO
              } : {
                message: uO
              }
            }
          } : {}
        })
      }
      strip() {
        return new XD({
          ...this._def,
          unknownKeys: "strip"
        })
      }
      passthrough() {
        return new XD({
          ...this._def,
          unknownKeys: "passthrough"
        })
      }
      extend(OO) {
        return new XD({
          ...this._def,
          shape: () => ({
            ...this._def.shape(),
            ...OO
          })
        })
      }
      merge(OO) {
        return new XD({
          unknownKeys: OO._def.unknownKeys,
          catchall: OO._def.catchall,
          shape: () => ({
            ...this._def.shape(),
            ...OO._def.shape()
          }),
          typeName: oD.ZodObject
        })
      }
      setKey(OO, DO) {
        return this.augment({
          [OO]: DO
        })
      }
      catchall(OO) {
        return new XD({
          ...this._def,
          catchall: OO
        })
      }
      bg(OO) {
        const DO = {};
        return kO.objectKeys(OO).forEach((MO => {
          OO[MO] && this.shape[MO] && (DO[MO] = this.shape[MO])
        })), new XD({
          ...this._def,
          shape: () => DO
        })
      }
      omit(OO) {
        const DO = {};
        return kO.objectKeys(this.shape).forEach((MO => {
          OO[MO] || (DO[MO] = this.shape[MO])
        })), new XD({
          ...this._def,
          shape: () => DO
        })
      }
      deepPartial() {
        return xD(this)
      }
      partial(OO) {
        const DO = {};
        return kO.objectKeys(this.shape).forEach((MO => {
          const TO = this.shape[MO];
          OO && !OO[MO] ? DO[MO] = TO : DO[MO] = TO.optional()
        })), new XD({
          ...this._def,
          shape: () => DO
        })
      }
      required(OO) {
        const DO = {};
        return kO.objectKeys(this.shape).forEach((MO => {
          if (OO && !OO[MO]) DO[MO] = this.shape[MO];
          else {
            let OO = this.shape[MO];
            for (; OO instanceof lD;) OO = OO._def.innerType;
            DO[MO] = OO
          }
        })), new XD({
          ...this._def,
          shape: () => DO
        })
      }
      keyof() {
        return iD(kO.objectKeys(this.shape))
      }
    }
    XD.create = (OO, DO) => new XD({
      shape: () => OO,
      unknownKeys: "strip",
      catchall: zD.create(),
      typeName: oD.ZodObject,
      ...dO(DO)
    }), XD.strictCreate = (OO, DO) => new XD({
      shape: () => OO,
      unknownKeys: "strict",
      catchall: zD.create(),
      typeName: oD.ZodObject,
      ...dO(DO)
    }), XD.lazycreate = (OO, DO) => new XD({
      shape: OO,
      unknownKeys: "strip",
      catchall: zD.create(),
      typeName: oD.ZodObject,
      ...dO(DO)
    });
    class pD extends qO {
      _parse(OO) {
        const {
          ctx: DO
        } = this._processInputParams(OO), MO = this._def.options;
        if (DO.common.async) return Promise.all(MO.map((async OO => {
          const MO = {
            ...DO,
            common: {
              ...DO.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await OO._parseAsync({
              data: DO.data,
              path: DO.path,
              parent: MO
            }),
            ctx: MO
          }
        }))).then((function(OO) {
          for (const DO of OO)
            if ("valid" === DO.result.status) return DO.result;
          for (const TO of OO)
            if ("Fy" === TO.result.status) return DO.common.issues.push(...TO.ctx.common.issues), TO.result;
          const MO = OO.map((OO => new PO(OO.ctx.common.issues)));
          return CO(DO, {
            code: EO.invalid_union,
            unionErrors: MO
          }), KO
        }));
        {
          let OO;
          const TO = [];
          for (const HO of MO) {
            const MO = {
                ...DO,
                common: {
                  ...DO.common,
                  issues: []
                },
                parent: null
              },
              SO = HO._parseSync({
                data: DO.data,
                path: DO.path,
                parent: MO
              });
            if ("valid" === SO.status) return SO;
            "Fy" !== SO.status || OO || (OO = {
              result: SO,
              ctx: MO
            }), MO.common.issues.length && TO.push(MO.common.issues)
          }
          if (OO) return DO.common.issues.push(...OO.ctx.common.issues), OO.result;
          const SO = TO.map((OO => new PO(OO)));
          return CO(DO, {
            code: EO.invalid_union,
            unionErrors: SO
          }), KO
        }
      }
      get options() {
        return this._def.options
      }
    }
    pD.create = (OO, DO) => new pD({
      options: OO,
      typeName: oD.ZodUnion,
      ...dO(DO)
    });
    const wD = OO => OO instanceof eD ? wD(OO.schema) : OO instanceof ND ? wD(OO.innerType()) : OO instanceof yD ? [OO.value] : OO instanceof YD ? OO.options : OO instanceof WD ? kO.objectValues(OO.enum) : OO instanceof qD ? wD(OO._def.innerType) : OO instanceof aD ? [void 0] : OO instanceof QD ? [null] : OO instanceof lD ? [void 0, ...wD(OO.unwrap())] : OO instanceof dD ? [null, ...wD(OO.unwrap())] : OO instanceof JD || OO instanceof mD ? wD(OO.unwrap()) : OO instanceof hD ? wD(OO._def.innerType) : [];
    class CD extends qO {
      _parse(OO) {
        const {
          ctx: DO
        } = this._processInputParams(OO);
        if (DO.parsedType !== gO.object) return CO(DO, {
          code: EO.invalid_type,
          expected: gO.object,
          received: DO.parsedType
        }), KO;
        const MO = this.discriminator,
          TO = DO.data[MO],
          SO = this.optionsMap.get(TO);
        return SO ? DO.common.async ? SO._parseAsync({
          data: DO.data,
          path: DO.path,
          parent: DO
        }) : SO._parseSync({
          data: DO.data,
          path: DO.path,
          parent: DO
        }) : (CO(DO, {
          code: EO.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [MO]
        }), KO)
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
      static create(OO, DO, MO) {
        const TO = new Map;
        for (const SO of DO) {
          const DO = wD(SO.shape[OO]);
          if (!DO.length) throw new Error(`A discriminator value for key \`${OO}\` could not be extracted from all schema options`);
          for (const MO of DO) {
            if (TO.has(MO)) throw new Error(`Discriminator property ${String(OO)} has duplicate value ${String(MO)}`);
            TO.set(MO, SO)
          }
        }
        return new CD({
          typeName: oD.ZodDiscriminatedUnion,
          discriminator: OO,
          options: DO,
          optionsMap: TO,
          ...dO(MO)
        })
      }
    }

    function ZD(OO, DO) {
      const MO = zO(OO),
        TO = zO(DO);
      if (OO === DO) return {
        valid: !0,
        data: OO
      };
      if (MO === gO.object && TO === gO.object) {
        const MO = kO.objectKeys(DO),
          TO = kO.objectKeys(OO).filter((OO => -1 !== MO.indexOf(OO))),
          SO = {
            ...OO,
            ...DO
          };
        for (const HO of TO) {
          const MO = ZD(OO[HO], DO[HO]);
          if (!MO.valid) return {
            valid: !1
          };
          SO[HO] = MO.data
        }
        return {
          valid: !0,
          data: SO
        }
      }
      if (MO === gO.array && TO === gO.array) {
        if (OO.length !== DO.length) return {
          valid: !1
        };
        const MO = [];
        for (let TO = 0; TO < OO.length; TO++) {
          const SO = ZD(OO[TO], DO[TO]);
          if (!SO.valid) return {
            valid: !1
          };
          MO.push(SO.data)
        }
        return {
          valid: !0,
          data: MO
        }
      }
      return MO === gO.date && TO === gO.date && +OO === +DO ? {
        valid: !0,
        data: OO
      } : {
        valid: !1
      }
    }
    class KD extends qO {
      _parse(OO) {
        const {
          status: DO,
          ctx: MO
        } = this._processInputParams(OO), TO = (OO, TO) => {
          if (AO(OO) || AO(TO)) return KO;
          const SO = ZD(OO.value, TO.value);
          return SO.valid ? ((RO(OO) || RO(TO)) && DO.Fy(), {
            status: DO.value,
            value: SO.data
          }) : (CO(MO, {
            code: EO.invalid_intersection_types
          }), KO)
        };
        return MO.common.async ? Promise.all([this._def.left._parseAsync({
          data: MO.data,
          path: MO.path,
          parent: MO
        }), this._def.right._parseAsync({
          data: MO.data,
          path: MO.path,
          parent: MO
        })]).then((OO => {
          let [DO, MO] = OO;
          return TO(DO, MO)
        })) : TO(this._def.left._parseSync({
          data: MO.data,
          path: MO.path,
          parent: MO
        }), this._def.right._parseSync({
          data: MO.data,
          path: MO.path,
          parent: MO
        }))
      }
    }
    KD.create = (OO, DO, MO) => new KD({
      left: OO,
      right: DO,
      typeName: oD.ZodIntersection,
      ...dO(MO)
    });
    class UD extends qO {
      _parse(OO) {
        const {
          status: DO,
          ctx: MO
        } = this._processInputParams(OO);
        if (MO.parsedType !== gO.array) return CO(MO, {
          code: EO.invalid_type,
          expected: gO.array,
          received: MO.parsedType
        }), KO;
        if (MO.data.length < this._def.items.length) return CO(MO, {
          code: EO.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), KO;
        !this._def.rest && MO.data.length > this._def.items.length && (CO(MO, {
          code: EO.too_big,
          maximum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array"
        }), DO.Fy());
        const TO = [...MO.data].map(((OO, DO) => {
          const TO = this._def.items[DO] || this._def.rest;
          return TO ? TO._parse(new NO(MO, OO, MO.path, DO)) : null
        })).filter((OO => !!OO));
        return MO.common.async ? Promise.all(TO).then((OO => ZO.mergeArray(DO, OO))) : ZO.mergeArray(DO, TO)
      }
      get items() {
        return this._def.items
      }
      rest(OO) {
        return new UD({
          ...this._def,
          rest: OO
        })
      }
    }
    UD.create = (OO, DO) => {
      if (!Array.isArray(OO)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
      return new UD({
        items: OO,
        typeName: oD.ZodTuple,
        rest: null,
        ...dO(DO)
      })
    };
    class sD extends qO {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(OO) {
        const {
          status: DO,
          ctx: MO
        } = this._processInputParams(OO);
        if (MO.parsedType !== gO.object) return CO(MO, {
          code: EO.invalid_type,
          expected: gO.object,
          received: MO.parsedType
        }), KO;
        const TO = [],
          SO = this._def.keyType,
          HO = this._def.valueType;
        for (const IO in MO.data) TO.push({
          key: SO._parse(new NO(MO, IO, MO.path, IO)),
          value: HO._parse(new NO(MO, MO.data[IO], MO.path, IO)),
          alwaysSet: IO in MO.data
        });
        return MO.common.async ? ZO.mergeObjectAsync(DO, TO) : ZO.mergeObjectSync(DO, TO)
      }
      get element() {
        return this._def.valueType
      }
      static create(OO, DO, MO) {
        return new sD(DO instanceof qO ? {
          keyType: OO,
          valueType: DO,
          typeName: oD.ZodRecord,
          ...dO(MO)
        } : {
          keyType: MD.create(),
          valueType: OO,
          typeName: oD.ZodRecord,
          ...dO(DO)
        })
      }
    }
    class AD extends qO {
      get keySchema() {
        return this._def.keyType
      }
      get valueSchema() {
        return this._def.valueType
      }
      _parse(OO) {
        const {
          status: DO,
          ctx: MO
        } = this._processInputParams(OO);
        if (MO.parsedType !== gO.map) return CO(MO, {
          code: EO.invalid_type,
          expected: gO.map,
          received: MO.parsedType
        }), KO;
        const TO = this._def.keyType,
          SO = this._def.valueType,
          HO = [...MO.data.entries()].map(((OO, DO) => {
            let [HO, IO] = OO;
            return {
              key: TO._parse(new NO(MO, HO, MO.path, [DO, "key"])),
              value: SO._parse(new NO(MO, IO, MO.path, [DO, "value"]))
            }
          }));
        if (MO.common.async) {
          const OO = new Map;
          return Promise.resolve().then((async () => {
            for (const MO of HO) {
              const TO = await MO.key,
                SO = await MO.value;
              if ("aborted" === TO.status || "aborted" === SO.status) return KO;
              "Fy" !== TO.status && "Fy" !== SO.status || DO.Fy(), OO.set(TO.value, SO.value)
            }
            return {
              status: DO.value,
              value: OO
            }
          }))
        } {
          const OO = new Map;
          for (const MO of HO) {
            const TO = MO.key,
              SO = MO.value;
            if ("aborted" === TO.status || "aborted" === SO.status) return KO;
            "Fy" !== TO.status && "Fy" !== SO.status || DO.Fy(), OO.set(TO.value, SO.value)
          }
          return {
            status: DO.value,
            value: OO
          }
        }
      }
    }
    AD.create = (OO, DO, MO) => new AD({
      valueType: DO,
      keyType: OO,
      typeName: oD.ZodMap,
      ...dO(MO)
    });
    class RD extends qO {
      _parse(OO) {
        const {
          status: DO,
          ctx: MO
        } = this._processInputParams(OO);
        if (MO.parsedType !== gO.set) return CO(MO, {
          code: EO.invalid_type,
          expected: gO.set,
          received: MO.parsedType
        }), KO;
        const TO = this._def;
        null !== TO.minSize && MO.data.size < TO.minSize.value && (CO(MO, {
          code: EO.too_small,
          minimum: TO.minSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: TO.minSize.message
        }), DO.Fy()), null !== TO.maxSize && MO.data.size > TO.maxSize.value && (CO(MO, {
          code: EO.too_big,
          maximum: TO.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: TO.maxSize.message
        }), DO.Fy());
        const SO = this._def.valueType;

        function HO(OO) {
          const MO = new Set;
          for (const TO of OO) {
            if ("aborted" === TO.status) return KO;
            "Fy" === TO.status && DO.Fy(), MO.add(TO.value)
          }
          return {
            status: DO.value,
            value: MO
          }
        }
        const IO = [...MO.data.values()].map(((OO, DO) => SO._parse(new NO(MO, OO, MO.path, DO))));
        return MO.common.async ? Promise.all(IO).then((OO => HO(OO))) : HO(IO)
      }
      min(OO, DO) {
        return new RD({
          ...this._def,
          minSize: {
            value: OO,
            message: YO.toString(DO)
          }
        })
      }
      max(OO, DO) {
        return new RD({
          ...this._def,
          maxSize: {
            value: OO,
            message: YO.toString(DO)
          }
        })
      }
      size(OO, DO) {
        return this.min(OO, DO).max(OO, DO)
      }
      nonempty(OO) {
        return this.min(1, OO)
      }
    }
    RD.create = (OO, DO) => new RD({
      valueType: OO,
      minSize: null,
      maxSize: null,
      typeName: oD.ZodSet,
      ...dO(DO)
    });
    class jD extends qO {
      constructor() {
        super(...arguments), this.validate = this.implement
      }
      _parse(OO) {
        const {
          ctx: DO
        } = this._processInputParams(OO);
        if (DO.parsedType !== gO.function) return CO(DO, {
          code: EO.invalid_type,
          expected: gO.function,
          received: DO.parsedType
        }), KO;

        function MO(OO, MO) {
          return wO({
            data: OO,
            path: DO.path,
            errorMaps: [DO.common.contextualErrorMap, DO.schemaErrorMap, pO(), xO].filter((OO => !!OO)),
            issueData: {
              code: EO.invalid_arguments,
              argumentsError: MO
            }
          })
        }

        function TO(OO, MO) {
          return wO({
            data: OO,
            path: DO.path,
            errorMaps: [DO.common.contextualErrorMap, DO.schemaErrorMap, pO(), xO].filter((OO => !!OO)),
            issueData: {
              code: EO.invalid_return_type,
              returnTypeError: MO
            }
          })
        }
        const SO = {
            errorMap: DO.common.contextualErrorMap
          },
          HO = DO.data;
        if (this._def.returns instanceof fD) {
          const OO = this;
          return sO((async function() {
            for (var DO = arguments.length, IO = new Array(DO), uO = 0; uO < DO; uO++) IO[uO] = arguments[uO];
            const kO = new PO([]),
              aO = await OO._def.args.parseAsync(IO, SO).catch((OO => {
                throw kO.addIssue(MO(IO, OO)), kO
              })),
              QO = await Reflect.apply(HO, this, aO);
            return await OO._def.returns._def.type.parseAsync(QO, SO).catch((OO => {
              throw kO.addIssue(TO(QO, OO)), kO
            }))
          }))
        } {
          const OO = this;
          return sO((function() {
            for (var DO = arguments.length, IO = new Array(DO), uO = 0; uO < DO; uO++) IO[uO] = arguments[uO];
            const kO = OO._def.args.safeParse(IO, SO);
            if (!kO.success) throw new PO([MO(IO, kO.error)]);
            const aO = Reflect.apply(HO, this, kO.data),
              QO = OO._def.returns.safeParse(aO, SO);
            if (!QO.success) throw new PO([TO(aO, QO.error)]);
            return QO.data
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
        for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
        return new jD({
          ...this._def,
          args: UD.create(DO).rest(gD.create())
        })
      }
      returns(OO) {
        return new jD({
          ...this._def,
          returns: OO
        })
      }
      implement(OO) {
        return this.parse(OO)
      }
      strictImplement(OO) {
        return this.parse(OO)
      }
      static create(OO, DO, MO) {
        return new jD({
          args: OO || UD.create([]).rest(gD.create()),
          returns: DO || gD.create(),
          typeName: oD.ZodFunction,
          ...dO(MO)
        })
      }
    }
    class eD extends qO {
      get schema() {
        return this._def.getter()
      }
      _parse(OO) {
        const {
          ctx: DO
        } = this._processInputParams(OO);
        return this._def.getter()._parse({
          data: DO.data,
          path: DO.path,
          parent: DO
        })
      }
    }
    eD.create = (OO, DO) => new eD({
      getter: OO,
      typeName: oD.ZodLazy,
      ...dO(DO)
    });
    class yD extends qO {
      _parse(OO) {
        if (OO.data !== this._def.value) {
          const DO = this._getOrReturnCtx(OO);
          return CO(DO, {
            received: DO.data,
            code: EO.invalid_literal,
            expected: this._def.value
          }), KO
        }
        return {
          status: "valid",
          value: OO.data
        }
      }
      get value() {
        return this._def.value
      }
    }

    function iD(OO, DO) {
      return new YD({
        values: OO,
        typeName: oD.ZodEnum,
        ...dO(DO)
      })
    }
    yD.create = (OO, DO) => new yD({
      value: OO,
      typeName: oD.ZodLiteral,
      ...dO(DO)
    });
    class YD extends qO {
      constructor() {
        super(...arguments), WO.set(this, void 0)
      }
      _parse(OO) {
        if ("string" !== typeof OO.data) {
          const DO = this._getOrReturnCtx(OO),
            MO = this._def.values;
          return CO(DO, {
            expected: kO.joinValues(MO),
            received: DO.parsedType,
            code: EO.invalid_type
          }), KO
        }
        if (yO(this, WO) || iO(this, WO, new Set(this._def.values)), !yO(this, WO).has(OO.data)) {
          const DO = this._getOrReturnCtx(OO),
            MO = this._def.values;
          return CO(DO, {
            received: DO.data,
            code: EO.invalid_enum_value,
            options: MO
          }), KO
        }
        return sO(OO.data)
      }
      get options() {
        return this._def.values
      }
      get enum() {
        const OO = {};
        for (const DO of this._def.values) OO[DO] = DO;
        return OO
      }
      get Values() {
        const OO = {};
        for (const DO of this._def.values) OO[DO] = DO;
        return OO
      }
      get Enum() {
        const OO = {};
        for (const DO of this._def.values) OO[DO] = DO;
        return OO
      }
      extract(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return YD.create(OO, {
          ...this._def,
          ...DO
        })
      }
      exclude(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._def;
        return YD.create(this.options.filter((DO => !OO.includes(DO))), {
          ...this._def,
          ...DO
        })
      }
    }
    WO = new WeakMap, YD.create = iD;
    class WD extends qO {
      constructor() {
        super(...arguments), fO.set(this, void 0)
      }
      _parse(OO) {
        const DO = kO.getValidEnumValues(this._def.values),
          MO = this._getOrReturnCtx(OO);
        if (MO.parsedType !== gO.string && MO.parsedType !== gO.number) {
          const OO = kO.objectValues(DO);
          return CO(MO, {
            expected: kO.joinValues(OO),
            received: MO.parsedType,
            code: EO.invalid_type
          }), KO
        }
        if (yO(this, fO) || iO(this, fO, new Set(kO.getValidEnumValues(this._def.values))), !yO(this, fO).has(OO.data)) {
          const OO = kO.objectValues(DO);
          return CO(MO, {
            received: MO.data,
            code: EO.invalid_enum_value,
            options: OO
          }), KO
        }
        return sO(OO.data)
      }
      get enum() {
        return this._def.values
      }
    }
    fO = new WeakMap, WD.create = (OO, DO) => new WD({
      values: OO,
      typeName: oD.ZodNativeEnum,
      ...dO(DO)
    });
    class fD extends qO {
      unwrap() {
        return this._def.type
      }
      _parse(OO) {
        const {
          ctx: DO
        } = this._processInputParams(OO);
        if (DO.parsedType !== gO.promise && !1 === DO.common.async) return CO(DO, {
          code: EO.invalid_type,
          expected: gO.promise,
          received: DO.parsedType
        }), KO;
        const MO = DO.parsedType === gO.promise ? DO.data : Promise.resolve(DO.data);
        return sO(MO.then((OO => this._def.type.parseAsync(OO, {
          path: DO.path,
          errorMap: DO.common.contextualErrorMap
        }))))
      }
    }
    fD.create = (OO, DO) => new fD({
      type: OO,
      typeName: oD.ZodPromise,
      ...dO(DO)
    });
    class ND extends qO {
      innerType() {
        return this._def.schema
      }
      sourceType() {
        return this._def.schema._def.typeName === oD.ZodEffects ? this._def.schema.sourceType() : this._def.schema
      }
      _parse(OO) {
        const {
          status: DO,
          ctx: MO
        } = this._processInputParams(OO), TO = this._def.effect || null, SO = {
          addIssue: OO => {
            CO(MO, OO), OO.fatal ? DO.abort() : DO.Fy()
          },
          get path() {
            return MO.path
          }
        };
        if (SO.addIssue = SO.addIssue.bind(SO), "preprocess" === TO.type) {
          const OO = TO.transform(MO.data, SO);
          if (MO.common.async) return Promise.resolve(OO).then((async OO => {
            if ("aborted" === DO.value) return KO;
            const TO = await this._def.schema._parseAsync({
              data: OO,
              path: MO.path,
              parent: MO
            });
            return "aborted" === TO.status ? KO : "Fy" === TO.status || "Fy" === DO.value ? UO(TO.value) : TO
          }));
          {
            if ("aborted" === DO.value) return KO;
            const TO = this._def.schema._parseSync({
              data: OO,
              path: MO.path,
              parent: MO
            });
            return "aborted" === TO.status ? KO : "Fy" === TO.status || "Fy" === DO.value ? UO(TO.value) : TO
          }
        }
        if ("refinement" === TO.type) {
          const OO = OO => {
            const DO = TO.refinement(OO, SO);
            if (MO.common.async) return Promise.resolve(DO);
            if (DO instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
            return OO
          };
          if (!1 === MO.common.async) {
            const TO = this._def.schema._parseSync({
              data: MO.data,
              path: MO.path,
              parent: MO
            });
            return "aborted" === TO.status ? KO : ("Fy" === TO.status && DO.Fy(), OO(TO.value), {
              status: DO.value,
              value: TO.value
            })
          }
          return this._def.schema._parseAsync({
            data: MO.data,
            path: MO.path,
            parent: MO
          }).then((MO => "aborted" === MO.status ? KO : ("Fy" === MO.status && DO.Fy(), OO(MO.value).then((() => ({
            status: DO.value,
            value: MO.value
          }))))))
        }
        if ("transform" === TO.type) {
          if (!1 === MO.common.async) {
            const OO = this._def.schema._parseSync({
              data: MO.data,
              path: MO.path,
              parent: MO
            });
            if (!jO(OO)) return OO;
            const HO = TO.transform(OO.value, SO);
            if (HO instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
            return {
              status: DO.value,
              value: HO
            }
          }
          return this._def.schema._parseAsync({
            data: MO.data,
            path: MO.path,
            parent: MO
          }).then((OO => jO(OO) ? Promise.resolve(TO.transform(OO.value, SO)).then((OO => ({
            status: DO.value,
            value: OO
          }))) : OO))
        }
        kO.assertNever(TO)
      }
    }
    ND.create = (OO, DO, MO) => new ND({
      schema: OO,
      typeName: oD.ZodEffects,
      effect: DO,
      ...dO(MO)
    }), ND.createWithPreprocess = (OO, DO, MO) => new ND({
      schema: DO,
      effect: {
        type: "preprocess",
        transform: OO
      },
      typeName: oD.ZodEffects,
      ...dO(MO)
    });
    class lD extends qO {
      _parse(OO) {
        return this._getType(OO) === gO.undefined ? sO(void 0) : this._def.innerType._parse(OO)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    lD.create = (OO, DO) => new lD({
      innerType: OO,
      typeName: oD.ZodOptional,
      ...dO(DO)
    });
    class dD extends qO {
      _parse(OO) {
        return this._getType(OO) === gO.null ? sO(null) : this._def.innerType._parse(OO)
      }
      unwrap() {
        return this._def.innerType
      }
    }
    dD.create = (OO, DO) => new dD({
      innerType: OO,
      typeName: oD.ZodNullable,
      ...dO(DO)
    });
    class qD extends qO {
      _parse(OO) {
        const {
          ctx: DO
        } = this._processInputParams(OO);
        let MO = DO.data;
        return DO.parsedType === gO.undefined && (MO = this._def.defaultValue()), this._def.innerType._parse({
          data: MO,
          path: DO.path,
          parent: DO
        })
      }
      removeDefault() {
        return this._def.innerType
      }
    }
    qD.create = (OO, DO) => new qD({
      innerType: OO,
      typeName: oD.ZodDefault,
      defaultValue: "function" === typeof DO.default ? DO.default : () => DO.default,
      ...dO(DO)
    });
    class hD extends qO {
      _parse(OO) {
        const {
          ctx: DO
        } = this._processInputParams(OO), MO = {
          ...DO,
          common: {
            ...DO.common,
            issues: []
          }
        }, TO = this._def.innerType._parse({
          data: MO.data,
          path: MO.path,
          parent: {
            ...MO
          }
        });
        return eO(TO) ? TO.then((OO => ({
          status: "valid",
          value: "valid" === OO.status ? OO.value : this._def.catchValue({
            get error() {
              return new PO(MO.common.issues)
            },
            input: MO.data
          })
        }))) : {
          status: "valid",
          value: "valid" === TO.status ? TO.value : this._def.catchValue({
            get error() {
              return new PO(MO.common.issues)
            },
            input: MO.data
          })
        }
      }
      removeCatch() {
        return this._def.innerType
      }
    }
    hD.create = (OO, DO) => new hD({
      innerType: OO,
      typeName: oD.ZodCatch,
      catchValue: "function" === typeof DO.catch ? DO.catch : () => DO.catch,
      ...dO(DO)
    });
    class rD extends qO {
      _parse(OO) {
        if (this._getType(OO) !== gO.nan) {
          const DO = this._getOrReturnCtx(OO);
          return CO(DO, {
            code: EO.invalid_type,
            expected: gO.nan,
            received: DO.parsedType
          }), KO
        }
        return {
          status: "valid",
          value: OO.data
        }
      }
    }
    rD.create = OO => new rD({
      typeName: oD.ZodNaN,
      ...dO(OO)
    });
    const cD = Symbol("zod_brand");
    class JD extends qO {
      _parse(OO) {
        const {
          ctx: DO
        } = this._processInputParams(OO), MO = DO.data;
        return this._def.type._parse({
          data: MO,
          path: DO.path,
          parent: DO
        })
      }
      unwrap() {
        return this._def.type
      }
    }
    class BD extends qO {
      _parse(OO) {
        const {
          status: DO,
          ctx: MO
        } = this._processInputParams(OO);
        if (MO.common.async) {
          return (async () => {
            const OO = await this._def.in._parseAsync({
              data: MO.data,
              path: MO.path,
              parent: MO
            });
            return "aborted" === OO.status ? KO : "Fy" === OO.status ? (DO.Fy(), UO(OO.value)) : this._def.out._parseAsync({
              data: OO.value,
              path: MO.path,
              parent: MO
            })
          })()
        } {
          const OO = this._def.in._parseSync({
            data: MO.data,
            path: MO.path,
            parent: MO
          });
          return "aborted" === OO.status ? KO : "Fy" === OO.status ? (DO.Fy(), {
            status: "Fy",
            value: OO.value
          }) : this._def.out._parseSync({
            data: OO.value,
            path: MO.path,
            parent: MO
          })
        }
      }
      static create(OO, DO) {
        return new BD({
          in: OO,
          out: DO,
          typeName: oD.ZodPipeline
        })
      }
    }
    class mD extends qO {
      _parse(OO) {
        const DO = this._def.innerType._parse(OO),
          MO = OO => (jO(OO) && (OO.value = Object.freeze(OO.value)), OO);
        return eO(DO) ? DO.then((OO => MO(OO))) : MO(DO)
      }
      unwrap() {
        return this._def.innerType
      }
    }

    function FD(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        MO = arguments.length > 2 ? arguments[2] : void 0;
      return OO ? LD.create().superRefine(((TO, SO) => {
        var HO, IO;
        if (!OO(TO)) {
          const OO = "function" === typeof DO ? DO(TO) : "string" === typeof DO ? {
              message: DO
            } : DO,
            uO = null === (IO = null !== (HO = OO.fatal) && void 0 !== HO ? HO : MO) || void 0 === IO || IO,
            kO = "string" === typeof OO ? {
              message: OO
            } : OO;
          SO.addIssue({
            code: "custom",
            ...kO,
            fatal: uO
          })
        }
      })) : LD.create()
    }
    mD.create = (OO, DO) => new mD({
      innerType: OO,
      typeName: oD.ZodReadonly,
      ...dO(DO)
    });
    const tD = {
      object: XD.lazycreate
    };
    var oD;
    ! function(OO) {
      OO.ZodString = "ZodString", OO.ZodNumber = "ZodNumber", OO.ZodNaN = "ZodNaN", OO.ZodBigInt = "ZodBigInt", OO.ZodBoolean = "ZodBoolean", OO.ZodDate = "ZodDate", OO.ZodSymbol = "ZodSymbol", OO.ZodUndefined = "ZodUndefined", OO.ZodNull = "ZodNull", OO.ZodAny = "ZodAny", OO.ZodUnknown = "ZodUnknown", OO.ZodNever = "ZodNever", OO.ZodVoid = "ZodVoid", OO.ZodArray = "ZodArray", OO.ZodObject = "ZodObject", OO.ZodUnion = "ZodUnion", OO.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", OO.ZodIntersection = "ZodIntersection", OO.ZodTuple = "ZodTuple", OO.ZodRecord = "ZodRecord", OO.ZodMap = "ZodMap", OO.ZodSet = "ZodSet", OO.ZodFunction = "ZodFunction", OO.ZodLazy = "ZodLazy", OO.ZodLiteral = "ZodLiteral", OO.ZodEnum = "ZodEnum", OO.ZodEffects = "ZodEffects", OO.ZodNativeEnum = "ZodNativeEnum", OO.ZodOptional = "ZodOptional", OO.ZodNullable = "ZodNullable", OO.ZodDefault = "ZodDefault", OO.ZodCatch = "ZodCatch", OO.ZodPromise = "ZodPromise", OO.ZodBranded = "ZodBranded", OO.ZodPipeline = "ZodPipeline", OO.ZodReadonly = "ZodReadonly"
    }(oD || (oD = {}));
    const vD = MD.create,
      VD = SD.create,
      bD = rD.create,
      GD = HD.create,
      nD = ID.create,
      OM = uD.create,
      DM = kD.create,
      MM = aD.create,
      TM = QD.create,
      SM = LD.create,
      HM = gD.create,
      IM = zD.create,
      uM = ED.create,
      kM = PD.create,
      aM = XD.create,
      QM = XD.strictCreate,
      LM = pD.create,
      gM = CD.create,
      zM = KD.create,
      EM = UD.create,
      PM = sD.create,
      xM = AD.create,
      XM = RD.create,
      pM = jD.create,
      wM = eD.create,
      CM = yD.create,
      ZM = YD.create,
      KM = WD.create,
      UM = fD.create,
      sM = ND.create,
      AM = lD.create,
      RM = dD.create,
      jM = ND.createWithPreprocess,
      eM = BD.create,
      yM = {
        string: OO => MD.create({
          ...OO,
          coerce: !0
        }),
        number: OO => SD.create({
          ...OO,
          coerce: !0
        }),
        boolean: OO => ID.create({
          ...OO,
          coerce: !0
        }),
        bigint: OO => HD.create({
          ...OO,
          coerce: !0
        }),
        date: OO => uD.create({
          ...OO,
          coerce: !0
        })
      },
      iM = KO;
    var YM, WM = Object.freeze({
        __proto__: null,
        defaultErrorMap: xO,
        setErrorMap: function(OO) {
          XO = OO
        },
        getErrorMap: pO,
        makeIssue: wO,
        EMPTY_PATH: [],
        addIssueToContext: CO,
        ParseStatus: ZO,
        INVALID: KO,
        DIRTY: UO,
        OK: sO,
        isAborted: AO,
        isDirty: RO,
        isValid: jO,
        isAsync: eO,
        get util() {
          return kO
        },
        get objectUtil() {
          return aO
        },
        ZodParsedType: gO,
        getParsedType: zO,
        ZodType: qO,
        datetimeRegex: OD,
        ZodString: MD,
        ZodNumber: SD,
        ZodBigInt: HD,
        ZodBoolean: ID,
        ZodDate: uD,
        ZodSymbol: kD,
        ZodUndefined: aD,
        ZodNull: QD,
        ZodAny: LD,
        ZodUnknown: gD,
        ZodNever: zD,
        ZodVoid: ED,
        ZodArray: PD,
        ZodObject: XD,
        ZodUnion: pD,
        ZodDiscriminatedUnion: CD,
        ZodIntersection: KD,
        ZodTuple: UD,
        ZodRecord: sD,
        ZodMap: AD,
        ZodSet: RD,
        ZodFunction: jD,
        ZodLazy: eD,
        ZodLiteral: yD,
        ZodEnum: YD,
        ZodNativeEnum: WD,
        ZodPromise: fD,
        ZodEffects: ND,
        ZodTransformer: ND,
        ZodOptional: lD,
        ZodNullable: dD,
        ZodDefault: qD,
        ZodCatch: hD,
        ZodNaN: rD,
        BRAND: cD,
        ZodBranded: JD,
        ZodPipeline: BD,
        ZodReadonly: mD,
        custom: FD,
        Schema: qO,
        ZodSchema: qO,
        late: tD,
        get ZodFirstPartyTypeKind() {
          return oD
        },
        coerce: yM,
        any: SM,
        array: kM,
        bigint: GD,
        boolean: nD,
        date: OM,
        discriminatedUnion: gM,
        effect: sM,
        enum: ZM,
        function: pM,
        instanceof: function(OO) {
          return FD((DO => DO instanceof OO), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            message: `Input not instance of ${OO.name}`
          })
        },
        intersection: zM,
        lazy: wM,
        literal: CM,
        map: xM,
        nan: bD,
        nativeEnum: KM,
        never: IM,
        null: TM,
        nullable: RM,
        number: VD,
        object: aM,
        oboolean: () => nD().optional(),
        onumber: () => VD().optional(),
        optional: AM,
        ostring: () => vD().optional(),
        pipeline: eM,
        preprocess: jM,
        promise: UM,
        record: PM,
        set: XM,
        strictObject: QM,
        string: vD,
        symbol: DM,
        transformer: sM,
        tuple: EM,
        undefined: MM,
        union: LM,
        unknown: HM,
        void: uM,
        NEVER: iM,
        ZodIssueCode: EO,
        quotelessJson: OO => JSON.stringify(OO, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: PO
      }),
      fM = {
        exports: {}
      };
    var NM = (YM || (YM = 1, function(OO) {
        var DO = function(OO) {
          var MO = 1e7,
            TO = 9007199254740992,
            SO = gO(TO),
            HO = "0123456789abcdefghijklmnopqrstuvwxyz",
            IO = "function" === typeof BigInt;

          function uO(OO, DO, MO, TO) {
            return "undefined" === typeof OO ? uO[0] : "undefined" === typeof DO || 10 === +DO && !MO ? bO(OO) : FO(OO, DO, MO, TO)
          }

          function kO(OO, DO) {
            this.value = OO, this.sign = DO, this.isSmall = !1
          }

          function aO(OO) {
            this.value = OO, this.sign = OO < 0, this.isSmall = !0
          }

          function QO(OO) {
            this.value = OO
          }

          function LO(OO) {
            return -TO < OO && OO < TO
          }

          function gO(OO) {
            return OO < 1e7 ? [OO] : OO < 1e14 ? [OO % 1e7, Math.floor(OO / 1e7)] : [OO % 1e7, Math.floor(OO / 1e7) % 1e7, Math.floor(OO / 1e14)]
          }

          function zO(OO) {
            EO(OO);
            var DO = OO.length;
            if (DO < 4 && iO(OO, SO) < 0) switch (DO) {
              case 0:
                return 0;
              case 1:
                return OO[0];
              case 2:
                return OO[0] + OO[1] * MO;
              default:
                return OO[0] + (OO[1] + OO[2] * MO) * MO
            }
            return OO
          }

          function EO(OO) {
            for (var DO = OO.length; 0 === OO[--DO];);
            OO.length = DO + 1
          }

          function PO(OO) {
            for (var DO = new Array(OO), MO = -1; ++MO < OO;) DO[MO] = 0;
            return DO
          }

          function xO(OO) {
            return OO > 0 ? Math.floor(OO) : Math.ceil(OO)
          }

          function XO(OO, DO) {
            var TO, SO, HO = OO.length,
              IO = DO.length,
              uO = new Array(HO),
              kO = 0,
              aO = MO;
            for (SO = 0; SO < IO; SO++) kO = (TO = OO[SO] + DO[SO] + kO) >= aO ? 1 : 0, uO[SO] = TO - kO * aO;
            for (; SO < HO;) kO = (TO = OO[SO] + kO) === aO ? 1 : 0, uO[SO++] = TO - kO * aO;
            return kO > 0 && uO.push(kO), uO
          }

          function pO(OO, DO) {
            return OO.length >= DO.length ? XO(OO, DO) : XO(DO, OO)
          }

          function wO(OO, DO) {
            var TO, SO, HO = OO.length,
              IO = new Array(HO),
              uO = MO;
            for (SO = 0; SO < HO; SO++) TO = OO[SO] - uO + DO, DO = Math.floor(TO / uO), IO[SO] = TO - DO * uO, DO += 1;
            for (; DO > 0;) IO[SO++] = DO % uO, DO = Math.floor(DO / uO);
            return IO
          }

          function CO(OO, DO) {
            var TO, SO, HO = OO.length,
              IO = DO.length,
              uO = new Array(HO),
              kO = 0,
              aO = MO;
            for (TO = 0; TO < IO; TO++)(SO = OO[TO] - kO - DO[TO]) < 0 ? (SO += aO, kO = 1) : kO = 0, uO[TO] = SO;
            for (TO = IO; TO < HO; TO++) {
              if (!((SO = OO[TO] - kO) < 0)) {
                uO[TO++] = SO;
                break
              }
              SO += aO, uO[TO] = SO
            }
            for (; TO < HO; TO++) uO[TO] = OO[TO];
            return EO(uO), uO
          }

          function ZO(OO, DO, TO) {
            var SO, HO, IO = OO.length,
              uO = new Array(IO),
              QO = -DO,
              LO = MO;
            for (SO = 0; SO < IO; SO++) HO = OO[SO] + QO, QO = Math.floor(HO / LO), HO %= LO, uO[SO] = HO < 0 ? HO + LO : HO;
            return "number" === typeof(uO = zO(uO)) ? (TO && (uO = -uO), new aO(uO)) : new kO(uO, TO)
          }

          function KO(OO, DO) {
            var TO, SO, HO, IO, uO = OO.length,
              kO = DO.length,
              aO = PO(uO + kO),
              QO = MO;
            for (HO = 0; HO < uO; ++HO) {
              IO = OO[HO];
              for (var LO = 0; LO < kO; ++LO) TO = IO * DO[LO] + aO[HO + LO], SO = Math.floor(TO / QO), aO[HO + LO] = TO - SO * QO, aO[HO + LO + 1] += SO
            }
            return EO(aO), aO
          }

          function UO(OO, DO) {
            var TO, SO, HO = OO.length,
              IO = new Array(HO),
              uO = MO,
              kO = 0;
            for (SO = 0; SO < HO; SO++) TO = OO[SO] * DO + kO, kO = Math.floor(TO / uO), IO[SO] = TO - kO * uO;
            for (; kO > 0;) IO[SO++] = kO % uO, kO = Math.floor(kO / uO);
            return IO
          }

          function sO(OO, DO) {
            for (var MO = []; DO-- > 0;) MO.push(0);
            return MO.concat(OO)
          }

          function AO(OO, DO) {
            var MO = Math.max(OO.length, DO.length);
            if (MO <= 30) return KO(OO, DO);
            MO = Math.ceil(MO / 2);
            var TO = OO.slice(MO),
              SO = OO.slice(0, MO),
              HO = DO.slice(MO),
              IO = DO.slice(0, MO),
              uO = AO(SO, IO),
              kO = AO(TO, HO),
              aO = AO(pO(SO, TO), pO(IO, HO)),
              QO = pO(pO(uO, sO(CO(CO(aO, uO), kO), MO)), sO(kO, 2 * MO));
            return EO(QO), QO
          }

          function RO(OO, DO, TO) {
            return new kO(OO < MO ? UO(DO, OO) : KO(DO, gO(OO)), TO)
          }

          function jO(OO) {
            var DO, TO, SO, HO, IO = OO.length,
              uO = PO(IO + IO),
              kO = MO;
            for (SO = 0; SO < IO; SO++) {
              TO = 0 - (HO = OO[SO]) * HO;
              for (var aO = SO; aO < IO; aO++) DO = HO * OO[aO] * 2 + uO[SO + aO] + TO, TO = Math.floor(DO / kO), uO[SO + aO] = DO - TO * kO;
              uO[SO + IO] = TO
            }
            return EO(uO), uO
          }

          function eO(OO, DO) {
            var TO, SO, HO, IO, uO = OO.length,
              kO = PO(uO),
              aO = MO;
            for (HO = 0, TO = uO - 1; TO >= 0; --TO) HO = (IO = HO * aO + OO[TO]) - (SO = xO(IO / DO)) * DO, kO[TO] = 0 | SO;
            return [kO, 0 | HO]
          }

          function yO(OO, DO) {
            var TO, SO = bO(DO);
            if (IO) return [new QO(OO.value / SO.value), new QO(OO.value % SO.value)];
            var HO, LO = OO.value,
              XO = SO.value;
            if (0 === XO) throw new Error("Cannot divide by zero");
            if (OO.isSmall) return SO.isSmall ? [new aO(xO(LO / XO)), new aO(LO % XO)] : [uO[0], OO];
            if (SO.isSmall) {
              if (1 === XO) return [OO, uO[0]];
              if (-1 == XO) return [OO.Tz(), uO[0]];
              var pO = Math.abs(XO);
              if (pO < MO) {
                HO = zO((TO = eO(LO, pO))[0]);
                var wO = TO[1];
                return OO.sign && (wO = -wO), "number" === typeof HO ? (OO.sign !== SO.sign && (HO = -HO), [new aO(HO), new aO(wO)]) : [new kO(HO, OO.sign !== SO.sign), new aO(wO)]
              }
              XO = gO(pO)
            }
            var ZO = iO(LO, XO);
            if (-1 === ZO) return [uO[0], OO];
            if (0 === ZO) return [uO[OO.sign === SO.sign ? 1 : -1], uO[0]];
            TO = LO.length + XO.length <= 200 ? function(OO, DO) {
              var TO, SO, HO, IO, uO, kO, aO, QO = OO.length,
                LO = DO.length,
                gO = MO,
                EO = PO(DO.length),
                xO = DO[LO - 1],
                XO = Math.ceil(gO / (2 * xO)),
                pO = UO(OO, XO),
                wO = UO(DO, XO);
              for (pO.length <= QO && pO.push(0), wO.push(0), xO = wO[LO - 1], SO = QO - LO; SO >= 0; SO--) {
                for (TO = gO - 1, pO[SO + LO] !== xO && (TO = Math.floor((pO[SO + LO] * gO + pO[SO + LO - 1]) / xO)), HO = 0, IO = 0, kO = wO.length, uO = 0; uO < kO; uO++) HO += TO * wO[uO], aO = Math.floor(HO / gO), IO += pO[SO + uO] - (HO - aO * gO), HO = aO, IO < 0 ? (pO[SO + uO] = IO + gO, IO = -1) : (pO[SO + uO] = IO, IO = 0);
                for (; 0 !== IO;) {
                  for (TO -= 1, HO = 0, uO = 0; uO < kO; uO++)(HO += pO[SO + uO] - gO + wO[uO]) < 0 ? (pO[SO + uO] = HO + gO, HO = 0) : (pO[SO + uO] = HO, HO = 1);
                  IO += HO
                }
                EO[SO] = TO
              }
              return pO = eO(pO, XO)[0], [zO(EO), zO(pO)]
            }(LO, XO) : function(OO, DO) {
              for (var TO, SO, HO, IO, uO, kO = OO.length, aO = DO.length, QO = [], LO = [], gO = MO; kO;)
                if (LO.unshift(OO[--kO]), EO(LO), iO(LO, DO) < 0) QO.push(0);
                else {
                  HO = LO[(SO = LO.length) - 1] * gO + LO[SO - 2], IO = DO[aO - 1] * gO + DO[aO - 2], SO > aO && (HO = (HO + 1) * gO), TO = Math.ceil(HO / IO);
                  do {
                    if (iO(uO = UO(DO, TO), LO) <= 0) break;
                    TO--
                  } while (TO);
                  QO.push(TO), LO = CO(LO, uO)
                } return QO.reverse(), [zO(QO), zO(LO)]
            }(LO, XO), HO = TO[0];
            var KO = OO.sign !== SO.sign,
              sO = TO[1],
              AO = OO.sign;
            return "number" === typeof HO ? (KO && (HO = -HO), HO = new aO(HO)) : HO = new kO(HO, KO), "number" === typeof sO ? (AO && (sO = -sO), sO = new aO(sO)) : sO = new kO(sO, AO), [HO, sO]
          }

          function iO(OO, DO) {
            if (OO.length !== DO.length) return OO.length > DO.length ? 1 : -1;
            for (var MO = OO.length - 1; MO >= 0; MO--)
              if (OO[MO] !== DO[MO]) return OO[MO] > DO[MO] ? 1 : -1;
            return 0
          }

          function YO(OO) {
            var DO = OO.abs();
            return !DO.isUnit() && (!!(DO.equals(2) || DO.equals(3) || DO.equals(5)) || !(DO.isEven() || DO.isDivisibleBy(3) || DO.isDivisibleBy(5)) && (!!DO.lesser(49) || void 0))
          }

          function WO(OO, MO) {
            for (var TO, SO, HO, IO = OO.prev(), uO = IO, kO = 0; uO.isEven();) uO = uO.divide(2), kO++;
            OO: for (SO = 0; SO < MO.length; SO++)
              if (!OO.lesser(MO[SO]) && !(HO = DO(MO[SO]).modPow(uO, OO)).isUnit() && !HO.equals(IO)) {
                for (TO = kO - 1; 0 != TO; TO--) {
                  if ((HO = HO.square().mod(OO)).isUnit()) return !1;
                  if (HO.equals(IO)) continue OO
                }
                return !1
              }
            return !0
          }
          kO.prototype = Object.create(uO.prototype), aO.prototype = Object.create(uO.prototype), QO.prototype = Object.create(uO.prototype), kO.prototype.add = function(OO) {
            var DO = bO(OO);
            if (this.sign !== DO.sign) return this.subtract(DO.Tz());
            var MO = this.value,
              TO = DO.value;
            return DO.isSmall ? new kO(wO(MO, Math.abs(TO)), this.sign) : new kO(pO(MO, TO), this.sign)
          }, kO.prototype.plus = kO.prototype.add, aO.prototype.add = function(OO) {
            var DO = bO(OO),
              MO = this.value;
            if (MO < 0 !== DO.sign) return this.subtract(DO.Tz());
            var TO = DO.value;
            if (DO.isSmall) {
              if (LO(MO + TO)) return new aO(MO + TO);
              TO = gO(Math.abs(TO))
            }
            return new kO(wO(TO, Math.abs(MO)), MO < 0)
          }, aO.prototype.plus = aO.prototype.add, QO.prototype.add = function(OO) {
            return new QO(this.value + bO(OO).value)
          }, QO.prototype.plus = QO.prototype.add, kO.prototype.subtract = function(OO) {
            var DO = bO(OO);
            if (this.sign !== DO.sign) return this.add(DO.Tz());
            var MO = this.value,
              TO = DO.value;
            return DO.isSmall ? ZO(MO, Math.abs(TO), this.sign) : function(OO, DO, MO) {
              var TO;
              return iO(OO, DO) >= 0 ? TO = CO(OO, DO) : (TO = CO(DO, OO), MO = !MO), "number" === typeof(TO = zO(TO)) ? (MO && (TO = -TO), new aO(TO)) : new kO(TO, MO)
            }(MO, TO, this.sign)
          }, kO.prototype.minus = kO.prototype.subtract, aO.prototype.subtract = function(OO) {
            var DO = bO(OO),
              MO = this.value;
            if (MO < 0 !== DO.sign) return this.add(DO.Tz());
            var TO = DO.value;
            return DO.isSmall ? new aO(MO - TO) : ZO(TO, Math.abs(MO), MO >= 0)
          }, aO.prototype.minus = aO.prototype.subtract, QO.prototype.subtract = function(OO) {
            return new QO(this.value - bO(OO).value)
          }, QO.prototype.minus = QO.prototype.subtract, kO.prototype.Tz = function() {
            return new kO(this.value, !this.sign)
          }, aO.prototype.Tz = function() {
            var OO = this.sign,
              DO = new aO(-this.value);
            return DO.sign = !OO, DO
          }, QO.prototype.Tz = function() {
            return new QO(-this.value)
          }, kO.prototype.abs = function() {
            return new kO(this.value, !1)
          }, aO.prototype.abs = function() {
            return new aO(Math.abs(this.value))
          }, QO.prototype.abs = function() {
            return new QO(this.value >= 0 ? this.value : -this.value)
          }, kO.prototype.multiply = function(OO) {
            var DO, TO, SO, HO = bO(OO),
              IO = this.value,
              aO = HO.value,
              QO = this.sign !== HO.sign;
            if (HO.isSmall) {
              if (0 === aO) return uO[0];
              if (1 === aO) return this;
              if (-1 === aO) return this.Tz();
              if ((DO = Math.abs(aO)) < MO) return new kO(UO(IO, DO), QO);
              aO = gO(DO)
            }
            return TO = IO.length, SO = aO.length, new kO(-.012 * TO - .012 * SO + 15e-6 * TO * SO > 0 ? AO(IO, aO) : KO(IO, aO), QO)
          }, kO.prototype.times = kO.prototype.multiply, aO.prototype._multiplyBySmall = function(OO) {
            return LO(OO.value * this.value) ? new aO(OO.value * this.value) : RO(Math.abs(OO.value), gO(Math.abs(this.value)), this.sign !== OO.sign)
          }, kO.prototype._multiplyBySmall = function(OO) {
            return 0 === OO.value ? uO[0] : 1 === OO.value ? this : -1 === OO.value ? this.Tz() : RO(Math.abs(OO.value), this.value, this.sign !== OO.sign)
          }, aO.prototype.multiply = function(OO) {
            return bO(OO)._multiplyBySmall(this)
          }, aO.prototype.times = aO.prototype.multiply, QO.prototype.multiply = function(OO) {
            return new QO(this.value * bO(OO).value)
          }, QO.prototype.times = QO.prototype.multiply, kO.prototype.square = function() {
            return new kO(jO(this.value), !1)
          }, aO.prototype.square = function() {
            var OO = this.value * this.value;
            return LO(OO) ? new aO(OO) : new kO(jO(gO(Math.abs(this.value))), !1)
          }, QO.prototype.square = function(OO) {
            return new QO(this.value * this.value)
          }, kO.prototype.divmod = function(OO) {
            var DO = yO(this, OO);
            return {
              quotient: DO[0],
              remainder: DO[1]
            }
          }, QO.prototype.divmod = aO.prototype.divmod = kO.prototype.divmod, kO.prototype.divide = function(OO) {
            return yO(this, OO)[0]
          }, QO.prototype.over = QO.prototype.divide = function(OO) {
            return new QO(this.value / bO(OO).value)
          }, aO.prototype.over = aO.prototype.divide = kO.prototype.over = kO.prototype.divide, kO.prototype.mod = function(OO) {
            return yO(this, OO)[1]
          }, QO.prototype.mod = QO.prototype.remainder = function(OO) {
            return new QO(this.value % bO(OO).value)
          }, aO.prototype.remainder = aO.prototype.mod = kO.prototype.remainder = kO.prototype.mod, kO.prototype.pow = function(OO) {
            var DO, MO, TO, SO = bO(OO),
              HO = this.value,
              IO = SO.value;
            if (0 === IO) return uO[1];
            if (0 === HO) return uO[0];
            if (1 === HO) return uO[1];
            if (-1 === HO) return SO.isEven() ? uO[1] : uO[-1];
            if (SO.sign) return uO[0];
            if (!SO.isSmall) throw new Error("The exponent " + SO.toString() + " is too large.");
            if (this.isSmall && LO(DO = Math.pow(HO, IO))) return new aO(xO(DO));
            for (MO = this, TO = uO[1]; !0 & IO && (TO = TO.times(MO), --IO), 0 !== IO;) IO /= 2, MO = MO.square();
            return TO
          }, aO.prototype.pow = kO.prototype.pow, QO.prototype.pow = function(OO) {
            var DO = bO(OO),
              MO = this.value,
              TO = DO.value,
              SO = BigInt(0),
              HO = BigInt(1),
              IO = BigInt(2);
            if (TO === SO) return uO[1];
            if (MO === SO) return uO[0];
            if (MO === HO) return uO[1];
            if (MO === BigInt(-1)) return DO.isEven() ? uO[1] : uO[-1];
            if (DO.isNegative()) return new QO(SO);
            for (var kO = this, aO = uO[1];
              (TO & HO) === HO && (aO = aO.times(kO), --TO), TO !== SO;) TO /= IO, kO = kO.square();
            return aO
          }, kO.prototype.modPow = function(OO, DO) {
            if (OO = bO(OO), (DO = bO(DO)).isZero()) throw new Error("Cannot take modPow with modulus 0");
            var MO = uO[1],
              TO = this.mod(DO);
            for (OO.isNegative() && (OO = OO.multiply(uO[-1]), TO = TO.modInv(DO)); OO.isPositive();) {
              if (TO.isZero()) return uO[0];
              OO.isOdd() && (MO = MO.multiply(TO).mod(DO)), OO = OO.divide(2), TO = TO.square().mod(DO)
            }
            return MO
          }, QO.prototype.modPow = aO.prototype.modPow = kO.prototype.modPow, kO.prototype.compareAbs = function(OO) {
            var DO = bO(OO),
              MO = this.value,
              TO = DO.value;
            return DO.isSmall ? 1 : iO(MO, TO)
          }, aO.prototype.compareAbs = function(OO) {
            var DO = bO(OO),
              MO = Math.abs(this.value),
              TO = DO.value;
            return DO.isSmall ? MO === (TO = Math.abs(TO)) ? 0 : MO > TO ? 1 : -1 : -1
          }, QO.prototype.compareAbs = function(OO) {
            var DO = this.value,
              MO = bO(OO).value;
            return (DO = DO >= 0 ? DO : -DO) === (MO = MO >= 0 ? MO : -MO) ? 0 : DO > MO ? 1 : -1
          }, kO.prototype.compare = function(OO) {
            if (OO === 1 / 0) return -1;
            if (OO === -1 / 0) return 1;
            var DO = bO(OO),
              MO = this.value,
              TO = DO.value;
            return this.sign !== DO.sign ? DO.sign ? 1 : -1 : DO.isSmall ? this.sign ? -1 : 1 : iO(MO, TO) * (this.sign ? -1 : 1)
          }, kO.prototype.compareTo = kO.prototype.compare, aO.prototype.compare = function(OO) {
            if (OO === 1 / 0) return -1;
            if (OO === -1 / 0) return 1;
            var DO = bO(OO),
              MO = this.value,
              TO = DO.value;
            return DO.isSmall ? MO == TO ? 0 : MO > TO ? 1 : -1 : MO < 0 !== DO.sign ? MO < 0 ? -1 : 1 : MO < 0 ? 1 : -1
          }, aO.prototype.compareTo = aO.prototype.compare, QO.prototype.compare = function(OO) {
            if (OO === 1 / 0) return -1;
            if (OO === -1 / 0) return 1;
            var DO = this.value,
              MO = bO(OO).value;
            return DO === MO ? 0 : DO > MO ? 1 : -1
          }, QO.prototype.compareTo = QO.prototype.compare, kO.prototype.equals = function(OO) {
            return 0 === this.compare(OO)
          }, QO.prototype.eq = QO.prototype.equals = aO.prototype.eq = aO.prototype.equals = kO.prototype.eq = kO.prototype.equals, kO.prototype.notEquals = function(OO) {
            return 0 !== this.compare(OO)
          }, QO.prototype.neq = QO.prototype.notEquals = aO.prototype.neq = aO.prototype.notEquals = kO.prototype.neq = kO.prototype.notEquals, kO.prototype.greater = function(OO) {
            return this.compare(OO) > 0
          }, QO.prototype.gt = QO.prototype.greater = aO.prototype.gt = aO.prototype.greater = kO.prototype.gt = kO.prototype.greater, kO.prototype.lesser = function(OO) {
            return this.compare(OO) < 0
          }, QO.prototype.lt = QO.prototype.lesser = aO.prototype.lt = aO.prototype.lesser = kO.prototype.lt = kO.prototype.lesser, kO.prototype.greaterOrEquals = function(OO) {
            return this.compare(OO) >= 0
          }, QO.prototype.geq = QO.prototype.greaterOrEquals = aO.prototype.geq = aO.prototype.greaterOrEquals = kO.prototype.geq = kO.prototype.greaterOrEquals, kO.prototype.lesserOrEquals = function(OO) {
            return this.compare(OO) <= 0
          }, QO.prototype.leq = QO.prototype.lesserOrEquals = aO.prototype.leq = aO.prototype.lesserOrEquals = kO.prototype.leq = kO.prototype.lesserOrEquals, kO.prototype.isEven = function() {
            return 0 === (1 & this.value[0])
          }, aO.prototype.isEven = function() {
            return 0 === (1 & this.value)
          }, QO.prototype.isEven = function() {
            return (this.value & BigInt(1)) === BigInt(0)
          }, kO.prototype.isOdd = function() {
            return 1 === (1 & this.value[0])
          }, aO.prototype.isOdd = function() {
            return 1 === (1 & this.value)
          }, QO.prototype.isOdd = function() {
            return (this.value & BigInt(1)) === BigInt(1)
          }, kO.prototype.isPositive = function() {
            return !this.sign
          }, aO.prototype.isPositive = function() {
            return this.value > 0
          }, QO.prototype.isPositive = aO.prototype.isPositive, kO.prototype.isNegative = function() {
            return this.sign
          }, aO.prototype.isNegative = function() {
            return this.value < 0
          }, QO.prototype.isNegative = aO.prototype.isNegative, kO.prototype.isUnit = function() {
            return !1
          }, aO.prototype.isUnit = function() {
            return 1 === Math.abs(this.value)
          }, QO.prototype.isUnit = function() {
            return this.abs().value === BigInt(1)
          }, kO.prototype.isZero = function() {
            return !1
          }, aO.prototype.isZero = function() {
            return 0 === this.value
          }, QO.prototype.isZero = function() {
            return this.value === BigInt(0)
          }, kO.prototype.isDivisibleBy = function(OO) {
            var DO = bO(OO);
            return !DO.isZero() && (!!DO.isUnit() || (0 === DO.compareAbs(2) ? this.isEven() : this.mod(DO).isZero()))
          }, QO.prototype.isDivisibleBy = aO.prototype.isDivisibleBy = kO.prototype.isDivisibleBy, kO.prototype.isPrime = function(MO) {
            var TO = YO(this);
            if (TO !== OO) return TO;
            var SO = this.abs(),
              HO = SO.bitLength();
            if (HO <= 64) return WO(SO, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (var IO = Math.log(2) * HO.toJSNumber(), uO = Math.ceil(!0 === MO ? 2 * Math.pow(IO, 2) : IO), kO = [], aO = 0; aO < uO; aO++) kO.push(DO(aO + 2));
            return WO(SO, kO)
          }, QO.prototype.isPrime = aO.prototype.isPrime = kO.prototype.isPrime, kO.prototype.isProbablePrime = function(MO, TO) {
            var SO = YO(this);
            if (SO !== OO) return SO;
            for (var HO = this.abs(), IO = MO === OO ? 5 : MO, uO = [], kO = 0; kO < IO; kO++) uO.push(DO.randBetween(2, HO.minus(2), TO));
            return WO(HO, uO)
          }, QO.prototype.isProbablePrime = aO.prototype.isProbablePrime = kO.prototype.isProbablePrime, kO.prototype.modInv = function(OO) {
            for (var MO, TO, SO, HO = DO.zero, IO = DO.one, uO = bO(OO), kO = this.abs(); !kO.isZero();) MO = uO.divide(kO), TO = HO, SO = uO, HO = IO, uO = kO, IO = TO.subtract(MO.multiply(IO)), kO = SO.subtract(MO.multiply(kO));
            if (!uO.isUnit()) throw new Error(this.toString() + " and " + OO.toString() + " are not co-prime");
            return -1 === HO.compare(0) && (HO = HO.add(OO)), this.isNegative() ? HO.Tz() : HO
          }, QO.prototype.modInv = aO.prototype.modInv = kO.prototype.modInv, kO.prototype.next = function() {
            var OO = this.value;
            return this.sign ? ZO(OO, 1, this.sign) : new kO(wO(OO, 1), this.sign)
          }, aO.prototype.next = function() {
            var OO = this.value;
            return OO + 1 < TO ? new aO(OO + 1) : new kO(SO, !1)
          }, QO.prototype.next = function() {
            return new QO(this.value + BigInt(1))
          }, kO.prototype.prev = function() {
            var OO = this.value;
            return this.sign ? new kO(wO(OO, 1), !0) : ZO(OO, 1, this.sign)
          }, aO.prototype.prev = function() {
            var OO = this.value;
            return OO - 1 > -TO ? new aO(OO - 1) : new kO(SO, !0)
          }, QO.prototype.prev = function() {
            return new QO(this.value - BigInt(1))
          };
          for (var fO = [1]; 2 * fO[fO.length - 1] <= MO;) fO.push(2 * fO[fO.length - 1]);
          var NO = fO.length,
            lO = fO[NO - 1];

          function dO(OO) {
            return Math.abs(OO) <= MO
          }

          function qO(OO, MO, TO) {
            MO = bO(MO);
            for (var SO = OO.isNegative(), HO = MO.isNegative(), IO = SO ? OO.not() : OO, uO = HO ? MO.not() : MO, kO = 0, aO = 0, QO = null, LO = null, gO = []; !IO.isZero() || !uO.isZero();) kO = (QO = yO(IO, lO))[1].toJSNumber(), SO && (kO = lO - 1 - kO), aO = (LO = yO(uO, lO))[1].toJSNumber(), HO && (aO = lO - 1 - aO), IO = QO[0], uO = LO[0], gO.push(TO(kO, aO));
            for (var zO = 0 !== TO(SO ? 1 : 0, HO ? 1 : 0) ? DO(-1) : DO(0), EO = gO.length - 1; EO >= 0; EO -= 1) zO = zO.multiply(lO).add(DO(gO[EO]));
            return zO
          }
          kO.prototype.shiftLeft = function(OO) {
            var DO = bO(OO).toJSNumber();
            if (!dO(DO)) throw new Error(String(DO) + " is too large for shifting.");
            if (DO < 0) return this.shiftRight(-DO);
            var MO = this;
            if (MO.isZero()) return MO;
            for (; DO >= NO;) MO = MO.multiply(lO), DO -= NO - 1;
            return MO.multiply(fO[DO])
          }, QO.prototype.shiftLeft = aO.prototype.shiftLeft = kO.prototype.shiftLeft, kO.prototype.shiftRight = function(OO) {
            var DO, MO = bO(OO).toJSNumber();
            if (!dO(MO)) throw new Error(String(MO) + " is too large for shifting.");
            if (MO < 0) return this.shiftLeft(-MO);
            for (var TO = this; MO >= NO;) {
              if (TO.isZero() || TO.isNegative() && TO.isUnit()) return TO;
              TO = (DO = yO(TO, lO))[1].isNegative() ? DO[0].prev() : DO[0], MO -= NO - 1
            }
            return (DO = yO(TO, fO[MO]))[1].isNegative() ? DO[0].prev() : DO[0]
          }, QO.prototype.shiftRight = aO.prototype.shiftRight = kO.prototype.shiftRight, kO.prototype.not = function() {
            return this.Tz().prev()
          }, QO.prototype.not = aO.prototype.not = kO.prototype.not, kO.prototype.and = function(OO) {
            return qO(this, OO, (function(OO, DO) {
              return OO & DO
            }))
          }, QO.prototype.and = aO.prototype.and = kO.prototype.and, kO.prototype.or = function(OO) {
            return qO(this, OO, (function(OO, DO) {
              return OO | DO
            }))
          }, QO.prototype.or = aO.prototype.or = kO.prototype.or, kO.prototype.xor = function(OO) {
            return qO(this, OO, (function(OO, DO) {
              return OO ^ DO
            }))
          }, QO.prototype.xor = aO.prototype.xor = kO.prototype.xor;
          var hO = 1 << 30;

          function rO(OO) {
            var DO = OO.value,
              TO = "number" === typeof DO ? DO | hO : "bigint" === typeof DO ? DO | BigInt(hO) : DO[0] + DO[1] * MO | 1073758208;
            return TO & -TO
          }

          function cO(OO, MO) {
            if (MO.compareTo(OO) <= 0) {
              var TO = cO(OO, MO.square(MO)),
                SO = TO.p,
                HO = TO.e,
                IO = SO.multiply(MO);
              return IO.compareTo(OO) <= 0 ? {
                p: IO,
                e: 2 * HO + 1
              } : {
                p: SO,
                e: 2 * HO
              }
            }
            return {
              p: DO(1),
              e: 0
            }
          }

          function JO(OO, DO) {
            return OO = bO(OO), DO = bO(DO), OO.greater(DO) ? OO : DO
          }

          function BO(OO, DO) {
            return OO = bO(OO), DO = bO(DO), OO.lesser(DO) ? OO : DO
          }

          function mO(OO, DO) {
            if (OO = bO(OO).abs(), DO = bO(DO).abs(), OO.equals(DO)) return OO;
            if (OO.isZero()) return DO;
            if (DO.isZero()) return OO;
            for (var MO, TO, SO = uO[1]; OO.isEven() && DO.isEven();) MO = BO(rO(OO), rO(DO)), OO = OO.divide(MO), DO = DO.divide(MO), SO = SO.multiply(MO);
            for (; OO.isEven();) OO = OO.divide(rO(OO));
            do {
              for (; DO.isEven();) DO = DO.divide(rO(DO));
              OO.greater(DO) && (TO = DO, DO = OO, OO = TO), DO = DO.subtract(OO)
            } while (!DO.isZero());
            return SO.isUnit() ? OO : OO.multiply(SO)
          }
          kO.prototype.bitLength = function() {
            var OO = this;
            return OO.compareTo(DO(0)) < 0 && (OO = OO.Tz().subtract(DO(1))), 0 === OO.compareTo(DO(0)) ? DO(0) : DO(cO(OO, DO(2)).e).add(DO(1))
          }, QO.prototype.bitLength = aO.prototype.bitLength = kO.prototype.bitLength;
          var FO = function(OO, DO, MO, TO) {
            MO = MO || HO, OO = String(OO), TO || (OO = OO.toLowerCase(), MO = MO.toLowerCase());
            var SO, IO = OO.length,
              uO = Math.abs(DO),
              kO = {};
            for (SO = 0; SO < MO.length; SO++) kO[MO[SO]] = SO;
            for (SO = 0; SO < IO; SO++)
              if ("-" !== (LO = OO[SO]) && LO in kO && kO[LO] >= uO) {
                if ("1" === LO && 1 === uO) continue;
                throw new Error(LO + " is not a valid digit in base " + DO + ".")
              } DO = bO(DO);
            var aO = [],
              QO = "-" === OO[0];
            for (SO = QO ? 1 : 0; SO < OO.length; SO++) {
              var LO;
              if ((LO = OO[SO]) in kO) aO.push(bO(kO[LO]));
              else {
                if ("<" !== LO) throw new Error(LO + " is not a valid character");
                var gO = SO;
                do {
                  SO++
                } while (">" !== OO[SO] && SO < OO.length);
                aO.push(bO(OO.slice(gO + 1, SO)))
              }
            }
            return tO(aO, DO, QO)
          };

          function tO(OO, DO, MO) {
            var TO, SO = uO[0],
              HO = uO[1];
            for (TO = OO.length - 1; TO >= 0; TO--) SO = SO.add(OO[TO].times(HO)), HO = HO.times(DO);
            return MO ? SO.Tz() : SO
          }

          function oO(OO, MO) {
            if ((MO = DO(MO)).isZero()) {
              if (OO.isZero()) return {
                value: [0],
                isNegative: !1
              };
              throw new Error("Cannot convert nonzero numbers to base 0.")
            }
            if (MO.equals(-1)) {
              if (OO.isZero()) return {
                value: [0],
                isNegative: !1
              };
              if (OO.isNegative()) return {
                value: [].concat.apply([], Array.apply(null, Array(-OO.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
                isNegative: !1
              };
              var TO = Array.apply(null, Array(OO.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
              return TO.unshift([1]), {
                value: [].concat.apply([], TO),
                isNegative: !1
              }
            }
            var SO = !1;
            if (OO.isNegative() && MO.isPositive() && (SO = !0, OO = OO.abs()), MO.isUnit()) return OO.isZero() ? {
              value: [0],
              isNegative: !1
            } : {
              value: Array.apply(null, Array(OO.toJSNumber())).map(Number.prototype.valueOf, 1),
              isNegative: SO
            };
            for (var HO, IO = [], uO = OO; uO.isNegative() || uO.compareAbs(MO) >= 0;) {
              HO = uO.divmod(MO), uO = HO.quotient;
              var kO = HO.remainder;
              kO.isNegative() && (kO = MO.minus(kO).abs(), uO = uO.next()), IO.push(kO.toJSNumber())
            }
            return IO.push(uO.toJSNumber()), {
              value: IO.reverse(),
              isNegative: SO
            }
          }

          function vO(OO, DO, MO) {
            var TO = oO(OO, DO);
            return (TO.isNegative ? "-" : "") + TO.value.map((function(OO) {
              return function(OO, DO) {
                return OO < (DO = DO || HO).length ? DO[OO] : "<" + OO + ">"
              }(OO, MO)
            })).join("")
          }

          function VO(OO) {
            if (LO(+OO)) {
              var DO = +OO;
              if (DO === xO(DO)) return IO ? new QO(BigInt(DO)) : new aO(DO);
              throw new Error("Invalid integer: " + OO)
            }
            var MO = "-" === OO[0];
            MO && (OO = OO.slice(1));
            var TO = OO.split(/e/i);
            if (TO.length > 2) throw new Error("Invalid integer: " + TO.join("e"));
            if (2 === TO.length) {
              var SO = TO[1];
              if ("+" === SO[0] && (SO = SO.slice(1)), (SO = +SO) !== xO(SO) || !LO(SO)) throw new Error("Invalid integer: " + SO + " is not a valid exponent.");
              var HO = TO[0],
                uO = HO.indexOf(".");
              if (uO >= 0 && (SO -= HO.length - uO - 1, HO = HO.slice(0, uO) + HO.slice(uO + 1)), SO < 0) throw new Error("Cannot include negative exponent part for integers");
              OO = HO += new Array(SO + 1).join("0")
            }
            if (!/^([0-9][0-9]*)$/.test(OO)) throw new Error("Invalid integer: " + OO);
            if (IO) return new QO(BigInt(MO ? "-" + OO : OO));
            for (var gO = [], zO = OO.length, PO = zO - 7; zO > 0;) gO.push(+OO.slice(PO, zO)), (PO -= 7) < 0 && (PO = 0), zO -= 7;
            return EO(gO), new kO(gO, MO)
          }

          function bO(OO) {
            return "number" === typeof OO ? function(OO) {
              if (IO) return new QO(BigInt(OO));
              if (LO(OO)) {
                if (OO !== xO(OO)) throw new Error(OO + " is not an integer.");
                return new aO(OO)
              }
              return VO(OO.toString())
            }(OO) : "string" === typeof OO ? VO(OO) : "bigint" === typeof OO ? new QO(OO) : OO
          }
          kO.prototype.toArray = function(OO) {
            return oO(this, OO)
          }, aO.prototype.toArray = function(OO) {
            return oO(this, OO)
          }, QO.prototype.toArray = function(OO) {
            return oO(this, OO)
          }, kO.prototype.toString = function(DO, MO) {
            if (DO === OO && (DO = 10), 10 !== DO || MO) return vO(this, DO, MO);
            for (var TO, SO = this.value, HO = SO.length, IO = String(SO[--HO]); --HO >= 0;) TO = String(SO[HO]), IO += "0000000".slice(TO.length) + TO;
            return (this.sign ? "-" : "") + IO
          }, aO.prototype.toString = function(DO, MO) {
            return DO === OO && (DO = 10), 10 != DO || MO ? vO(this, DO, MO) : String(this.value)
          }, QO.prototype.toString = aO.prototype.toString, QO.prototype.toJSON = kO.prototype.toJSON = aO.prototype.toJSON = function() {
            return this.toString()
          }, kO.prototype.valueOf = function() {
            return parseInt(this.toString(), 10)
          }, kO.prototype.toJSNumber = kO.prototype.valueOf, aO.prototype.valueOf = function() {
            return this.value
          }, aO.prototype.toJSNumber = aO.prototype.valueOf, QO.prototype.valueOf = QO.prototype.toJSNumber = function() {
            return parseInt(this.toString(), 10)
          };
          for (var GO = 0; GO < 1e3; GO++) uO[GO] = bO(GO), GO > 0 && (uO[-GO] = bO(-GO));
          return uO.one = uO[1], uO.zero = uO[0], uO.minusOne = uO[-1], uO.max = JO, uO.min = BO, uO.gcd = mO, uO.lcm = function(OO, DO) {
            return OO = bO(OO).abs(), DO = bO(DO).abs(), OO.divide(mO(OO, DO)).multiply(DO)
          }, uO.isInstance = function(OO) {
            return OO instanceof kO || OO instanceof aO || OO instanceof QO
          }, uO.randBetween = function(OO, DO, TO) {
            OO = bO(OO), DO = bO(DO);
            var SO = TO || Math.random,
              HO = BO(OO, DO),
              IO = JO(OO, DO).subtract(HO).add(1);
            if (IO.isSmall) return HO.add(Math.floor(SO() * IO));
            for (var kO = oO(IO, MO).value, aO = [], QO = !0, LO = 0; LO < kO.length; LO++) {
              var gO = QO ? kO[LO] + (LO + 1 < kO.length ? kO[LO + 1] / MO : 0) : MO,
                zO = xO(SO() * gO);
              aO.push(zO), zO < kO[LO] && (QO = !1)
            }
            return HO.add(uO.QL(aO, MO, !1))
          }, uO.QL = function(OO, DO, MO) {
            return tO(OO.map(bO), bO(DO || 10), MO)
          }, uO
        }();
        OO.hasOwnProperty("exports") && (OO.exports = DO)
      }(fM)), fM.exports),
      lM = HO(NM);

    function dM(OO, DO, MO) {
      let TO = 0;
      for (let SO = 0; SO < MO; SO++) {
        const MO = OO[DO + SO];
        if (void 0 === MO) break;
        TO += MO * 16 ** SO
      }
      return TO
    }

    function qM(OO) {
      const DO = [];
      for (let MO = 0; MO < OO.length; MO++) {
        let TO = Number(OO[MO]);
        for (let OO = 0; TO || OO < DO.length; OO++) TO += 10 * (DO[OO] || 0), DO[OO] = TO % 16, TO = (TO - DO[OO]) / 16
      }
      return DO
    }
    class hM {
      static fromString(OO) {
        return new hM(function(OO) {
          const DO = qM(OO),
            MO = Array(4);
          for (let TO = 0; TO < 4; TO++) MO[3 - TO] = dM(DO, 4 * TO, 4);
          return MO
        }(OO), OO)
      }
      static fromBit(OO) {
        const DO = Array(4),
          MO = Math.floor(OO / 16);
        for (let TO = 0; TO < 4; TO++) DO[3 - TO] = TO === MO ? 1 << OO - 16 * MO : 0;
        return new hM(DO)
      }
      constructor(OO, DO) {
        this.parts = OO, this.str = DO
      }
      and(OO) {
        let {
          parts: DO
        } = OO;
        return new hM(this.parts.map(((OO, MO) => OO & DO[MO])))
      }
      or(OO) {
        let {
          parts: DO
        } = OO;
        return new hM(this.parts.map(((OO, MO) => OO | DO[MO])))
      }
      xor(OO) {
        let {
          parts: DO
        } = OO;
        return new hM(this.parts.map(((OO, MO) => OO ^ DO[MO])))
      }
      not() {
        return new hM(this.parts.map((OO => ~OO)))
      }
      equals(OO) {
        let {
          parts: DO
        } = OO;
        return this.parts.every(((OO, MO) => OO === DO[MO]))
      }
      toString() {
        if (null != this.str) return this.str;
        const OO = new Array(16);
        return this.parts.forEach(((DO, MO) => {
          const TO = qM(DO.toString());
          for (let SO = 0; SO < 4; SO++) OO[SO + 4 * MO] = TO[3 - SO] || 0
        })), this.str = lM.QL(OO, 16).toString()
      }
      toJSON() {
        return this.toString()
      }
    }
    const rM = function() {
      try {
        return BigInt, !0
      } catch (OO) {
        return !1
      }
    }();
    rM && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
      return this.toString()
    });
    const cM = {},
      JM = rM ? function(OO) {
        return BigInt(OO)
      } : function(OO) {
        return OO instanceof hM ? OO : ("number" === typeof OO && (OO = OO.toString()), null != cM[OO] || (cM[OO] = hM.fromString(OO)), cM[OO])
      },
      BM = JM(0),
      mM = rM ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : BM) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BM)
      } : function() {
        let OO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BM;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : BM).and(OO)
      },
      FM = rM ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : BM) | (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BM)
      } : function() {
        let OO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BM;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : BM).or(OO)
      },
      tM = rM ? function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : BM) ^ (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BM)
      } : function() {
        let OO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BM;
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : BM).xor(OO)
      },
      oM = rM ? function(OO, DO) {
        return OO === DO
      } : function(OO, DO) {
        return null == OO || null == DO ? OO == DO : OO.equals(DO)
      };
    var vM, VM, bM, GM, nM = {
      combine: function() {
        let OO = arguments.length <= 0 ? void 0 : arguments[0];
        for (let DO = 1; DO < arguments.length; DO++) OO = FM(OO, DO < 0 || arguments.length <= DO ? void 0 : arguments[DO]);
        return OO
      },
      add: function(OO, DO) {
        return DO === BM ? OO : FM(OO, DO)
      },
      remove: function(OO, DO) {
        return DO === BM ? OO : tM(OO, mM(OO, DO))
      },
      filter: mM,
      invert: rM ? function() {
        return ~(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : BM)
      } : function() {
        return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : BM).not()
      },
      has: function(OO, DO) {
        return oM(mM(OO, DO), DO)
      },
      hasAny: function(OO, DO) {
        return !oM(mM(OO, DO), BM)
      },
      equals: oM,
      deserialize: JM,
      getFlag: rM ? function(OO) {
        return BigInt(1) << BigInt(OO)
      } : function(OO) {
        return hM.fromBit(OO)
      }
    };
    ! function(OO) {
      OO[OO.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", OO[OO.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", OO[OO.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", OO[OO.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", OO[OO.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", OO[OO.RATELIMITED = 4002] = "RATELIMITED", OO[OO.TOKEN_REVOKED = 4003] = "TOKEN_REVOKED", OO[OO.INVALID_VERSION = 4004] = "INVALID_VERSION", OO[OO.INVALID_ENCODING = 4005] = "INVALID_ENCODING"
    }(vM || (vM = {})),
    function(OO) {
      OO[OO.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", OO[OO.INVALID_COMMAND = 4002] = "INVALID_COMMAND", OO[OO.INVALID_GUILD = 4003] = "INVALID_GUILD", OO[OO.INVALID_EVENT = 4004] = "INVALID_EVENT", OO[OO.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", OO[OO.INVALID_PERMISSIONS = 4006] = "INVALID_PERMISSIONS", OO[OO.INVALID_CLIENTID = 4007] = "INVALID_CLIENTID", OO[OO.INVALID_ORIGIN = 4008] = "INVALID_ORIGIN", OO[OO.INVALID_TOKEN = 4009] = "INVALID_TOKEN", OO[OO.INVALID_USER = 4010] = "INVALID_USER"
    }(VM || (VM = {})),
    function(OO) {
      OO.LANDSCAPE = "landscape", OO.PORTRAIT = "portrait"
    }(bM || (bM = {})),
    function(OO) {
      OO.MOBILE = "mobile", OO.DESKTOP = "desktop"
    }(GM || (GM = {}));
    Object.freeze({
      CREATE_INSTANT_INVITE: nM.getFlag(0),
      KICK_MEMBERS: nM.getFlag(1),
      BAN_MEMBERS: nM.getFlag(2),
      ADMINISTRATOR: nM.getFlag(3),
      MANAGE_CHANNELS: nM.getFlag(4),
      MANAGE_GUILD: nM.getFlag(5),
      ADD_REACTIONS: nM.getFlag(6),
      VIEW_AUDIT_LOG: nM.getFlag(7),
      PRIORITY_SPEAKER: nM.getFlag(8),
      STREAM: nM.getFlag(9),
      VIEW_CHANNEL: nM.getFlag(10),
      SEND_MESSAGES: nM.getFlag(11),
      SEND_TTS_MESSAGES: nM.getFlag(12),
      MANAGE_MESSAGES: nM.getFlag(13),
      EMBED_LINKS: nM.getFlag(14),
      ATTACH_FILES: nM.getFlag(15),
      READ_MESSAGE_HISTORY: nM.getFlag(16),
      MENTION_EVERYONE: nM.getFlag(17),
      USE_EXTERNAL_EMOJIS: nM.getFlag(18),
      VIEW_GUILD_INSIGHTS: nM.getFlag(19),
      CONNECT: nM.getFlag(20),
      SPEAK: nM.getFlag(21),
      MUTE_MEMBERS: nM.getFlag(22),
      DEAFEN_MEMBERS: nM.getFlag(23),
      MOVE_MEMBERS: nM.getFlag(24),
      USE_VAD: nM.getFlag(25),
      CHANGE_NICKNAME: nM.getFlag(26),
      MANAGE_NICKNAMES: nM.getFlag(27),
      MANAGE_ROLES: nM.getFlag(28),
      MANAGE_WEBHOOKS: nM.getFlag(29),
      MANAGE_GUILD_EXPRESSIONS: nM.getFlag(30),
      USE_APPLICATION_COMMANDS: nM.getFlag(31),
      REQUEST_TO_SPEAK: nM.getFlag(32),
      MANAGE_EVENTS: nM.getFlag(33),
      MANAGE_THREADS: nM.getFlag(34),
      CREATE_PUBLIC_THREADS: nM.getFlag(35),
      CREATE_PRIVATE_THREADS: nM.getFlag(36),
      USE_EXTERNAL_STICKERS: nM.getFlag(37),
      SEND_MESSAGES_IN_THREADS: nM.getFlag(38),
      USE_EMBEDDED_ACTIVITIES: nM.getFlag(39),
      MODERATE_MEMBERS: nM.getFlag(40),
      VIEW_CREATOR_MONETIZATION_ANALYTICS: nM.getFlag(41),
      USE_SOUNDBOARD: nM.getFlag(42),
      CREATE_GUILD_EXPRESSIONS: nM.getFlag(43),
      CREATE_EVENTS: nM.getFlag(44),
      USE_EXTERNAL_SOUNDS: nM.getFlag(45),
      SEND_VOICE_MESSAGES: nM.getFlag(46),
      SEND_POLLS: nM.getFlag(49),
      USE_EXTERNAL_APPS: nM.getFlag(50)
    });

    function OT(OO) {
      return jM((DO => {
        var MO;
        const [TO] = null !== (MO = Object.entries(OO).find((OO => {
          let [, MO] = OO;
          return MO === DO
        }))) && void 0 !== MO ? MO : [];
        return null != DO && void 0 === TO ? OO.UNHANDLED : DO
      }), vD().or(VD()))
    }

    function DT(OO) {
      const DO = FD().transform((DO => {
        const MO = OO.safeParse(DO);
        return MO.success ? MO.data : OO._def.defaultValue()
      }));
      return DO.overlayType = OO, DO
    }
    const MT = WM.object({
        image_url: WM.string()
      }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
      TT = WM.object({
        mediaUrl: WM.string().max(1024)
      }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
      ST = WM.object({
        access_token: WM.union([WM.string(), WM.null()]).optional()
      }).describe('Request for "AUTHENTICATE" Command'),
      HT = WM.object({
        access_token: WM.string(),
        user: WM.object({
          username: WM.string(),
          discriminator: WM.string(),
          id: WM.string(),
          avatar: WM.union([WM.string(), WM.null()]).optional(),
          public_flags: WM.number(),
          global_name: WM.union([WM.string(), WM.null()]).optional()
        }),
        scopes: WM.array(DT(WM.enum(["identify", "identify.premium", "email", "connections", "guilds", "guilds.join", "guilds.members.read", "guilds.channels.read", "gdm.join", "bot", "rpc", "rpc.notifications.read", "rpc.voice.read", "rpc.voice.write", "rpc.video.read", "rpc.video.write", "rpc.screenshare.read", "rpc.screenshare.write", "rpc.activities.write", "webhook.incoming", "messages.read", "applications.builds.upload", "applications.builds.read", "applications.commands", "applications.commands.permissions.update", "applications.commands.update", "applications.store.update", "applications.entitlements", "activities.read", "activities.write", "activities.invites.write", "relationships.read", "relationships.write", "voice", "dm_channels.read", "role_connections.write", "presences.read", "presences.write", "openid", "dm_channels.messages.read", "dm_channels.messages.write", "gateway.connect", "account.global_name.update", "payment_sources.country_code", "sdk.social_layer_presence", "sdk.social_layer", "lobbies.write", "application_identities.write"]).or(WM.literal(-1)).default(-1))),
        expires: WM.string(),
        application: WM.object({
          description: WM.string(),
          icon: WM.union([WM.string(), WM.null()]).optional(),
          id: WM.string(),
          rpc_origins: WM.array(WM.string()).optional(),
          name: WM.string()
        })
      }).describe('Response for "AUTHENTICATE" Command'),
      IT = WM.object({
        participants: WM.array(WM.object({
          id: WM.string(),
          username: WM.string(),
          global_name: WM.union([WM.string(), WM.null()]).optional(),
          discriminator: WM.string(),
          avatar: WM.union([WM.string(), WM.null()]).optional(),
          flags: WM.number(),
          bot: WM.boolean(),
          avatar_decoration_data: WM.union([WM.object({
            asset: WM.union([WM.string(), WM.null()]).optional(),
            skuId: WM.string().optional(),
            expiresAt: WM.number().optional()
          }), WM.null()]).optional(),
          premium_type: WM.union([WM.number(), WM.null()]).optional(),
          nickname: WM.string().optional()
        }))
      }).describe('Response for "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS" Command'),
      uT = WM.object({
        command: WM.string(),
        options: WM.array(WM.object({
          name: WM.string(),
          value: WM.string()
        })).optional(),
        content: WM.string().max(2e3).optional(),
        require_launch_channel: WM.boolean().optional(),
        preview_image: WM.object({
          height: WM.number(),
          url: WM.string(),
          width: WM.number()
        }).optional(),
        components: WM.array(WM.object({
          type: WM.literal(1),
          components: WM.array(WM.object({
            type: WM.literal(2),
            style: WM.number().gte(1).lte(5),
            label: WM.string().max(80).optional(),
            custom_id: WM.string().max(100).describe("Developer-defined identifier for the button; max 100 characters").optional()
          })).max(5).optional()
        })).optional(),
        pid: WM.number().optional()
      }).describe('Request for "SHARE_INTERACTION" Command'),
      kT = WM.object({
        success: WM.boolean()
      }).describe('Response for "SHARE_INTERACTION" Command'),
      aT = WM.object({
        custom_id: WM.string().max(64).optional(),
        message: WM.string().max(1e3),
        link_id: WM.string().max(64).optional()
      }).describe('Request for "SHARE_LINK" Command'),
      QT = WM.object({
        success: WM.boolean(),
        didCopyLink: WM.boolean(),
        didSendMessage: WM.boolean()
      }).describe('Response for "SHARE_LINK" Command'),
      LT = WM.object({
        relationships: WM.array(WM.object({
          type: WM.number(),
          user: WM.object({
            id: WM.string(),
            username: WM.string(),
            global_name: WM.union([WM.string(), WM.null()]).optional(),
            discriminator: WM.string(),
            avatar: WM.union([WM.string(), WM.null()]).optional(),
            flags: WM.number(),
            bot: WM.boolean(),
            avatar_decoration_data: WM.union([WM.object({
              asset: WM.union([WM.string(), WM.null()]).optional(),
              skuId: WM.string().optional(),
              expiresAt: WM.number().optional()
            }), WM.null()]).optional(),
            premium_type: WM.union([WM.number(), WM.null()]).optional()
          }),
          presence: WM.object({
            status: WM.string(),
            activity: WM.union([WM.object({
              session_id: WM.string().optional(),
              type: WM.number().optional(),
              name: WM.string(),
              url: WM.union([WM.string(), WM.null()]).optional(),
              application_id: WM.string().optional(),
              status_display_type: WM.number().optional(),
              state: WM.string().optional(),
              state_url: WM.string().optional(),
              details: WM.string().optional(),
              details_url: WM.string().optional(),
              emoji: WM.union([WM.object({
                name: WM.string(),
                id: WM.union([WM.string(), WM.null()]).optional(),
                animated: WM.union([WM.boolean(), WM.null()]).optional()
              }), WM.null()]).optional(),
              assets: WM.object({
                large_image: WM.string().optional(),
                large_text: WM.string().optional(),
                large_url: WM.string().optional(),
                small_image: WM.string().optional(),
                small_text: WM.string().optional(),
                small_url: WM.string().optional()
              }).optional(),
              timestamps: WM.object({
                start: WM.number().optional(),
                end: WM.number().optional()
              }).optional(),
              party: WM.object({
                id: WM.string().optional(),
                size: WM.array(WM.number()).min(2).max(2).optional(),
                privacy: WM.number().optional()
              }).optional(),
              secrets: WM.object({
                match: WM.string().optional(),
                join: WM.string().optional()
              }).optional(),
              sync_id: WM.string().optional(),
              created_at: WM.number().optional(),
              instance: WM.boolean().optional(),
              flags: WM.number().optional(),
              metadata: WM.object({}).optional(),
              platform: WM.string().optional(),
              supported_platforms: WM.array(WM.string()).optional(),
              buttons: WM.array(WM.string()).optional(),
              hangStatus: WM.string().optional()
            }), WM.null()]).optional()
          }).optional()
        }))
      }).describe('Response for "GET_RELATIONSHIPS" Command'),
      gT = WM.object({
        user_id: WM.string(),
        content: WM.string().min(0).max(1024).optional()
      }).describe('Request for "INVITE_USER_EMBEDDED" Command'),
      zT = WM.object({
        id: WM.string().max(64)
      }).describe('Request for "GET_USER" Command'),
      ET = WM.union([WM.object({
        id: WM.string(),
        username: WM.string(),
        global_name: WM.union([WM.string(), WM.null()]).optional(),
        discriminator: WM.string(),
        avatar: WM.union([WM.string(), WM.null()]).optional(),
        flags: WM.number(),
        bot: WM.boolean(),
        avatar_decoration_data: WM.union([WM.object({
          asset: WM.union([WM.string(), WM.null()]).optional(),
          skuId: WM.string().optional(),
          expiresAt: WM.number().optional()
        }), WM.null()]).optional(),
        premium_type: WM.union([WM.number(), WM.null()]).optional()
      }), WM.null()]),
      PT = WM.object({
        quest_id: WM.string()
      }).describe('Request for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      xT = WM.object({
        quest_id: WM.string(),
        is_enrolled: WM.boolean(),
        enrolled_at: WM.union([WM.string(), WM.null()]).optional()
      }).describe('Response for "GET_QUEST_ENROLLMENT_STATUS" Command'),
      XT = WM.object({
        quest_id: WM.string()
      }).describe('Request for "QUEST_START_TIMER" Command'),
      pT = WM.object({
        success: WM.boolean()
      }).describe('Response for "QUEST_START_TIMER" Command'),
      wT = WM.object({
        quest_id: WM.string(),
        enrolled_at: WM.union([WM.string(), WM.null()]).optional(),
        completed_at: WM.union([WM.string(), WM.null()]).optional(),
        external_cta_url: WM.string()
      }).describe('Response for "GET_QUEST" Command'),
      CT = WM.object({
        ticket: WM.string()
      }).describe('Response for "REQUEST_PROXY_TICKET_REFRESH" Command');
    var ZT;
    ! function(OO) {
      OO.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", OO.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", OO.AUTHENTICATE = "AUTHENTICATE", OO.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", OO.SHARE_INTERACTION = "SHARE_INTERACTION", OO.SHARE_LINK = "SHARE_LINK", OO.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", OO.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", OO.GET_USER = "GET_USER", OO.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", OO.QUEST_START_TIMER = "QUEST_START_TIMER", OO.GET_QUEST = "GET_QUEST", OO.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH"
    }(ZT || (ZT = {}));
    const KT = WM.object({}).optional().nullable(),
      UT = WM.void(),
      sT = {
        [ZT.INITIATE_IMAGE_UPLOAD]: {
          request: UT,
          response: MT
        },
        [ZT.OPEN_SHARE_MOMENT_DIALOG]: {
          request: TT,
          response: KT
        },
        [ZT.AUTHENTICATE]: {
          request: ST,
          response: HT
        },
        [ZT.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
          request: UT,
          response: IT
        },
        [ZT.SHARE_INTERACTION]: {
          request: uT,
          response: kT
        },
        [ZT.SHARE_LINK]: {
          request: aT,
          response: QT
        },
        [ZT.GET_RELATIONSHIPS]: {
          request: UT,
          response: LT
        },
        [ZT.INVITE_USER_EMBEDDED]: {
          request: gT,
          response: KT
        },
        [ZT.GET_USER]: {
          request: zT,
          response: ET
        },
        [ZT.GET_QUEST_ENROLLMENT_STATUS]: {
          request: PT,
          response: xT
        },
        [ZT.QUEST_START_TIMER]: {
          request: XT,
          response: pT
        },
        [ZT.GET_QUEST]: {
          request: UT,
          response: wT
        },
        [ZT.REQUEST_PROXY_TICKET_REFRESH]: {
          request: UT,
          response: CT
        }
      },
      AT = "DISPATCH";
    var RT;
    ! function(OO) {
      OO.AUTHORIZE = "AUTHORIZE", OO.GET_GUILDS = "GET_GUILDS", OO.GET_GUILD = "GET_GUILD", OO.GET_CHANNEL = "GET_CHANNEL", OO.GET_CHANNELS = "GET_CHANNELS", OO.SELECT_VOICE_CHANNEL = "SELECT_VOICE_CHANNEL", OO.SELECT_TEXT_CHANNEL = "SELECT_TEXT_CHANNEL", OO.SUBSCRIBE = "SUBSCRIBE", OO.UNSUBSCRIBE = "UNSUBSCRIBE", OO.CAPTURE_SHORTCUT = "CAPTURE_SHORTCUT", OO.SET_CERTIFIED_DEVICES = "SET_CERTIFIED_DEVICES", OO.SET_ACTIVITY = "SET_ACTIVITY", OO.GET_SKUS = "GET_SKUS", OO.GET_ENTITLEMENTS = "GET_ENTITLEMENTS", OO.GET_SKUS_EMBEDDED = "GET_SKUS_EMBEDDED", OO.GET_ENTITLEMENTS_EMBEDDED = "GET_ENTITLEMENTS_EMBEDDED", OO.START_PURCHASE = "START_PURCHASE", OO.SET_CONFIG = "SET_CONFIG", OO.SEND_ANALYTICS_EVENT = "SEND_ANALYTICS_EVENT", OO.USER_SETTINGS_GET_LOCALE = "USER_SETTINGS_GET_LOCALE", OO.OPEN_EXTERNAL_LINK = "OPEN_EXTERNAL_LINK", OO.ENCOURAGE_HW_ACCELERATION = "ENCOURAGE_HW_ACCELERATION", OO.CAPTURE_LOG = "CAPTURE_LOG", OO.SET_ORIENTATION_LOCK_STATE = "SET_ORIENTATION_LOCK_STATE", OO.OPEN_INVITE_DIALOG = "OPEN_INVITE_DIALOG", OO.GET_PLATFORM_BEHAVIORS = "GET_PLATFORM_BEHAVIORS", OO.GET_CHANNEL_PERMISSIONS = "GET_CHANNEL_PERMISSIONS", OO.AUTHENTICATE = "AUTHENTICATE", OO.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS = "GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS", OO.GET_QUEST = "GET_QUEST", OO.GET_QUEST_ENROLLMENT_STATUS = "GET_QUEST_ENROLLMENT_STATUS", OO.GET_RELATIONSHIPS = "GET_RELATIONSHIPS", OO.GET_USER = "GET_USER", OO.INITIATE_IMAGE_UPLOAD = "INITIATE_IMAGE_UPLOAD", OO.INVITE_USER_EMBEDDED = "INVITE_USER_EMBEDDED", OO.OPEN_SHARE_MOMENT_DIALOG = "OPEN_SHARE_MOMENT_DIALOG", OO.QUEST_START_TIMER = "QUEST_START_TIMER", OO.REQUEST_PROXY_TICKET_REFRESH = "REQUEST_PROXY_TICKET_REFRESH", OO.SHARE_INTERACTION = "SHARE_INTERACTION", OO.SHARE_LINK = "SHARE_LINK"
    }(RT || (RT = {}));
    const jT = aM({
        cmd: vD(),
        data: HM(),
        evt: TM(),
        nonce: vD()
      }).passthrough(),
      eT = (OT(Object.assign(Object.assign({}, HT.shape.scopes.element.overlayType._def.innerType.options[0].Values), {
        UNHANDLED: -1
      })), LT.shape.relationships.element),
      yT = aM({
        id: vD(),
        username: vD(),
        discriminator: vD(),
        global_name: vD().optional().nullable(),
        avatar: vD().optional().nullable(),
        avatar_decoration_data: aM({
          asset: vD(),
          sku_id: vD().optional()
        }).nullable(),
        bot: nD(),
        flags: VD().optional().nullable(),
        premium_type: VD().optional().nullable()
      }),
      iT = aM({
        user: yT,
        nick: vD().optional().nullable(),
        roles: kM(vD()),
        joined_at: vD(),
        deaf: nD(),
        mute: nD()
      }),
      YT = aM({
        user_id: vD(),
        nick: vD().optional().nullable(),
        guild_id: vD(),
        avatar: vD().optional().nullable(),
        avatar_decoration_data: aM({
          asset: vD(),
          sku_id: vD().optional().nullable()
        }).optional().nullable(),
        color_string: vD().optional().nullable()
      }),
      WT = aM({
        id: vD(),
        name: vD().optional().nullable(),
        roles: kM(vD()).optional().nullable(),
        user: yT.optional().nullable(),
        require_colons: nD().optional().nullable(),
        managed: nD().optional().nullable(),
        animated: nD().optional().nullable(),
        available: nD().optional().nullable()
      }),
      fT = aM({
        mute: nD(),
        deaf: nD(),
        self_mute: nD(),
        self_deaf: nD(),
        suppress: nD()
      }),
      NT = aM({
        mute: nD(),
        nick: vD(),
        user: yT,
        voice_state: fT,
        volume: VD()
      }),
      lT = OT({
        UNHANDLED: -1,
        IDLE: "idle",
        DND: "dnd",
        ONLINE: "online",
        OFFLINE: "offline"
      }),
      dT = aM({
        name: vD(),
        type: VD(),
        url: vD().optional().nullable(),
        created_at: VD().optional().nullable(),
        timestamps: aM({
          start: VD(),
          end: VD()
        }).partial().optional().nullable(),
        application_id: vD().optional().nullable(),
        details: vD().optional().nullable(),
        details_url: vD().url().optional().nullable(),
        state: vD().optional().nullable(),
        state_url: vD().url().optional().nullable(),
        emoji: WT.optional().nullable(),
        party: aM({
          id: vD().optional().nullable(),
          size: kM(VD()).optional().nullable()
        }).optional().nullable(),
        assets: aM({
          large_image: vD().nullable(),
          large_text: vD().nullable(),
          large_url: vD().url().optional().nullable(),
          small_image: vD().nullable(),
          small_text: vD().nullable(),
          small_url: vD().url().optional().nullable()
        }).partial().optional().nullable(),
        secrets: aM({
          join: vD(),
          match: vD()
        }).partial().optional().nullable(),
        instance: nD().optional().nullable(),
        flags: VD().optional().nullable()
      }),
      qT = aM({
        id: vD(),
        type: OT({
          UNHANDLED: -1,
          ROLE: 0,
          MEMBER: 1
        }),
        allow: vD(),
        deny: vD()
      }),
      hT = {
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
      rT = aM({
        id: vD(),
        type: OT(hT),
        guild_id: vD().optional().nullable(),
        position: VD().optional().nullable(),
        permission_overwrites: kM(qT).optional().nullable(),
        name: vD().optional().nullable(),
        topic: vD().optional().nullable(),
        nsfw: nD().optional().nullable(),
        last_message_id: vD().optional().nullable(),
        bitrate: VD().optional().nullable(),
        user_limit: VD().optional().nullable(),
        rate_limit_per_user: VD().optional().nullable(),
        recipients: kM(yT).optional().nullable(),
        icon: vD().optional().nullable(),
        owner_id: vD().optional().nullable(),
        application_id: vD().optional().nullable(),
        parent_id: vD().optional().nullable(),
        last_pin_timestamp: vD().optional().nullable()
      }),
      cT = aM({
        user: yT,
        guild_id: vD(),
        status: lT,
        activities: kM(dT),
        client_status: aM({
          desktop: lT,
          mobile: lT,
          web: lT
        }).partial()
      }),
      JT = aM({
        id: vD(),
        name: vD(),
        color: VD(),
        hoist: nD(),
        position: VD(),
        permissions: vD(),
        managed: nD(),
        mentionable: nD()
      }),
      BT = (aM({
        id: vD(),
        name: vD(),
        owner_id: vD(),
        icon: vD().nullable(),
        icon_hash: vD().optional().nullable(),
        splash: vD().nullable(),
        discovery_splash: vD().nullable(),
        owner: nD().optional().nullable(),
        permissions: vD().optional().nullable(),
        region: vD(),
        afk_channel_id: vD().nullable(),
        afk_timeout: VD(),
        widget_enabled: nD().optional().nullable(),
        widget_channel_id: vD().optional().nullable(),
        verification_level: VD(),
        default_message_notifications: VD(),
        explicit_content_filter: VD(),
        roles: kM(JT),
        emojis: kM(WT),
        features: kM(vD()),
        mfa_level: VD(),
        application_id: vD().nullable(),
        system_channel_id: vD().nullable(),
        system_channel_flags: VD(),
        rules_channel_id: vD().nullable(),
        joined_at: vD().optional().nullable(),
        large: nD().optional().nullable(),
        unavailable: nD().optional().nullable(),
        member_count: VD().optional().nullable(),
        voice_states: kM(fT).optional().nullable(),
        members: kM(iT).optional().nullable(),
        channels: kM(rT).optional().nullable(),
        presences: kM(cT).optional().nullable(),
        max_presences: VD().optional().nullable(),
        max_members: VD().optional().nullable(),
        vanity_url_code: vD().nullable(),
        description: vD().nullable(),
        banner: vD().nullable(),
        premium_tier: VD(),
        premium_subscription_count: VD().optional().nullable(),
        preferred_locale: vD(),
        public_updates_channel_id: vD().nullable(),
        max_video_channel_users: VD().optional().nullable(),
        approximate_member_count: VD().optional().nullable(),
        approximate_presence_count: VD().optional().nullable()
      }), aM({
        id: vD(),
        guild_id: vD(),
        type: VD(),
        name: vD()
      })),
      mT = aM({
        id: vD(),
        filename: vD(),
        size: VD(),
        url: vD(),
        proxy_url: vD(),
        height: VD().optional().nullable(),
        width: VD().optional().nullable()
      }),
      FT = aM({
        text: vD(),
        icon_url: vD().optional().nullable(),
        proxy_icon_url: vD().optional().nullable()
      }),
      tT = aM({
        url: vD().optional().nullable(),
        proxy_url: vD().optional().nullable(),
        height: VD().optional().nullable(),
        width: VD().optional().nullable()
      }),
      oT = tT.omit({
        proxy_url: !0
      }),
      vT = aM({
        name: vD().optional().nullable(),
        url: vD().optional().nullable()
      }),
      VT = aM({
        name: vD().optional().nullable(),
        url: vD().optional().nullable(),
        icon_url: vD().optional().nullable(),
        proxy_icon_url: vD().optional().nullable()
      }),
      bT = aM({
        name: vD(),
        value: vD(),
        inline: nD()
      }),
      GT = aM({
        title: vD().optional().nullable(),
        type: vD().optional().nullable(),
        description: vD().optional().nullable(),
        url: vD().optional().nullable(),
        timestamp: vD().optional().nullable(),
        color: VD().optional().nullable(),
        footer: FT.optional().nullable(),
        image: tT.optional().nullable(),
        thumbnail: tT.optional().nullable(),
        video: oT.optional().nullable(),
        provider: vT.optional().nullable(),
        author: VT.optional().nullable(),
        fields: kM(bT).optional().nullable()
      }),
      nT = aM({
        count: VD(),
        me: nD(),
        emoji: WT
      }),
      OS = aM({
        type: VD(),
        party_id: vD().optional().nullable()
      }),
      DS = aM({
        id: vD(),
        cover_image: vD().optional().nullable(),
        description: vD(),
        icon: vD().optional().nullable(),
        name: vD()
      }),
      MS = aM({
        message_id: vD().optional().nullable(),
        channel_id: vD().optional().nullable(),
        guild_id: vD().optional().nullable()
      }),
      TS = aM({
        id: vD(),
        channel_id: vD(),
        guild_id: vD().optional().nullable(),
        author: yT.optional().nullable(),
        member: iT.optional().nullable(),
        content: vD(),
        timestamp: vD(),
        edited_timestamp: vD().optional().nullable(),
        tts: nD(),
        mention_everyone: nD(),
        mentions: kM(yT),
        mention_roles: kM(vD()),
        mention_channels: kM(BT),
        attachments: kM(mT),
        embeds: kM(GT),
        reactions: kM(nT).optional().nullable(),
        nonce: LM([vD(), VD()]).optional().nullable(),
        pinned: nD(),
        webhook_id: vD().optional().nullable(),
        type: VD(),
        activity: OS.optional().nullable(),
        application: DS.optional().nullable(),
        message_reference: MS.optional().nullable(),
        flags: VD().optional().nullable(),
        stickers: kM(HM()).optional().nullable(),
        referenced_message: HM().optional().nullable()
      }),
      SS = aM({
        id: vD(),
        name: vD()
      }),
      HS = aM({
        type: OT({
          UNHANDLED: -1,
          KEYBOARD_KEY: 0,
          MOUSE_BUTTON: 1,
          KEYBOARD_MODIFIER_KEY: 2,
          GAMEPAD_BUTTON: 3
        }),
        code: VD(),
        name: vD()
      }),
      IS = aM({
        type: OT({
          UNHANDLED: -1,
          PUSH_TO_TALK: "PUSH_TO_TALK",
          VOICE_ACTIVITY: "VOICE_ACTIVITY"
        }),
        auto_threshold: nD(),
        threshold: VD(),
        shortcut: kM(HS),
        delay: VD()
      }),
      uS = aM({
        device_id: vD(),
        volume: VD(),
        available_devices: kM(SS)
      }),
      kS = (aM({
        type: OT({
          UNHANDLED: -1,
          AUDIO_INPUT: "AUDIO_INPUT",
          AUDIO_OUTPUT: "AUDIO_OUTPUT",
          VIDEO_INPUT: "VIDEO_INPUT"
        }),
        id: vD(),
        vendor: aM({
          name: vD(),
          url: vD()
        }),
        model: aM({
          name: vD(),
          url: vD()
        }),
        related: kM(vD()),
        echo_cancellation: nD().optional().nullable(),
        noise_suppression: nD().optional().nullable(),
        automatic_gain_control: nD().optional().nullable(),
        hardware_mute: nD().optional().nullable()
      }), aM({
        id: vD(),
        name: vD(),
        type: OT({
          UNHANDLED: -1,
          APPLICATION: 1,
          DLC: 2,
          CONSUMABLE: 3,
          BUNDLE: 4,
          SUBSCRIPTION: 5
        }),
        price: aM({
          amount: VD(),
          currency: vD()
        }),
        application_id: vD(),
        flags: VD(),
        release_date: vD().nullable()
      })),
      aS = aM({
        id: vD(),
        sku_id: vD(),
        application_id: vD(),
        user_id: vD(),
        gift_code_flags: VD(),
        type: OT({
          UNHANDLED: -1,
          PURCHASE: 1,
          PREMIUM_SUBSCRIPTION: 2,
          DEVELOPER_GIFT: 3,
          TEST_MODE_PURCHASE: 4,
          FREE_PURCHASE: 5,
          USER_GIFT: 6,
          PREMIUM_PURCHASE: 7
        }),
        gifter_user_id: vD().optional().nullable(),
        branches: kM(vD()).optional().nullable(),
        starts_at: vD().optional().nullable(),
        ends_at: vD().optional().nullable(),
        parent_id: vD().optional().nullable(),
        consumed: nD().optional().nullable(),
        deleted: nD().optional().nullable(),
        gift_code_batch_id: vD().optional().nullable()
      }),
      QS = (OT({
        UNHANDLED: -1,
        UNLOCKED: 1,
        PORTRAIT: 2,
        LANDSCAPE: 3
      }), OT({
        UNHANDLED: -1,
        NOMINAL: 0,
        FAIR: 1,
        SERIOUS: 2,
        CRITICAL: 3
      })),
      LS = {
        UNHANDLED: -1,
        PORTRAIT: 0,
        LANDSCAPE: 1
      },
      gS = (OT(LS), {
        UNHANDLED: -1,
        FOCUSED: 0,
        PIP: 1,
        GRID: 2
      }),
      zS = (OT(gS), "ERROR");
    var ES;
    ! function(OO) {
      OO.READY = "READY", OO.VOICE_STATE_UPDATE = "VOICE_STATE_UPDATE", OO.SPEAKING_START = "SPEAKING_START", OO.SPEAKING_STOP = "SPEAKING_STOP", OO.ACTIVITY_LAYOUT_MODE_UPDATE = "ACTIVITY_LAYOUT_MODE_UPDATE", OO.ORIENTATION_UPDATE = "ORIENTATION_UPDATE", OO.CURRENT_USER_UPDATE = "CURRENT_USER_UPDATE", OO.CURRENT_GUILD_MEMBER_UPDATE = "CURRENT_GUILD_MEMBER_UPDATE", OO.ENTITLEMENT_CREATE = "ENTITLEMENT_CREATE", OO.THERMAL_STATE_UPDATE = "THERMAL_STATE_UPDATE", OO.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE = "ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", OO.RELATIONSHIP_UPDATE = "RELATIONSHIP_UPDATE", OO.ACTIVITY_JOIN = "ACTIVITY_JOIN", OO.QUEST_ENROLLMENT_STATUS_UPDATE = "QUEST_ENROLLMENT_STATUS_UPDATE"
    }(ES || (ES = {}));
    const PS = jT.extend({
        evt: KM(ES),
        nonce: vD().nullable(),
        cmd: CM(AT),
        data: aM({}).passthrough()
      }),
      xS = jT.extend({
        evt: CM(zS),
        data: aM({
          code: VD(),
          message: vD().optional()
        }).passthrough(),
        cmd: KM(RT),
        nonce: vD().nullable()
      }),
      XS = PS.extend({
        evt: vD()
      }),
      pS = LM([PS, XS, xS]);
    const wS = {
      [ES.READY]: {
        payload: PS.extend({
          evt: CM(ES.READY),
          data: aM({
            v: VD(),
            config: aM({
              cdn_host: vD().optional(),
              api_endpoint: vD(),
              environment: vD()
            }),
            user: aM({
              id: vD(),
              username: vD(),
              discriminator: vD(),
              avatar: vD().optional()
            }).optional()
          })
        })
      },
      [ES.VOICE_STATE_UPDATE]: {
        payload: PS.extend({
          evt: CM(ES.VOICE_STATE_UPDATE),
          data: NT
        }),
        subscribeArgs: aM({
          channel_id: vD()
        })
      },
      [ES.SPEAKING_START]: {
        payload: PS.extend({
          evt: CM(ES.SPEAKING_START),
          data: aM({
            lobby_id: vD().optional(),
            channel_id: vD().optional(),
            user_id: vD()
          })
        }),
        subscribeArgs: aM({
          lobby_id: vD().nullable().optional(),
          channel_id: vD().nullable().optional()
        })
      },
      [ES.SPEAKING_STOP]: {
        payload: PS.extend({
          evt: CM(ES.SPEAKING_STOP),
          data: aM({
            lobby_id: vD().optional(),
            channel_id: vD().optional(),
            user_id: vD()
          })
        }),
        subscribeArgs: aM({
          lobby_id: vD().nullable().optional(),
          channel_id: vD().nullable().optional()
        })
      },
      [ES.ACTIVITY_LAYOUT_MODE_UPDATE]: {
        payload: PS.extend({
          evt: CM(ES.ACTIVITY_LAYOUT_MODE_UPDATE),
          data: aM({
            layout_mode: OT(gS)
          })
        })
      },
      [ES.ORIENTATION_UPDATE]: {
        payload: PS.extend({
          evt: CM(ES.ORIENTATION_UPDATE),
          data: aM({
            screen_orientation: OT(LS),
            orientation: KM(bM)
          })
        })
      },
      [ES.CURRENT_USER_UPDATE]: {
        payload: PS.extend({
          evt: CM(ES.CURRENT_USER_UPDATE),
          data: yT
        })
      },
      [ES.CURRENT_GUILD_MEMBER_UPDATE]: {
        payload: PS.extend({
          evt: CM(ES.CURRENT_GUILD_MEMBER_UPDATE),
          data: YT
        }),
        subscribeArgs: aM({
          guild_id: vD()
        })
      },
      [ES.ENTITLEMENT_CREATE]: {
        payload: PS.extend({
          evt: CM(ES.ENTITLEMENT_CREATE),
          data: aM({
            entitlement: aS
          })
        })
      },
      [ES.THERMAL_STATE_UPDATE]: {
        payload: PS.extend({
          evt: CM(ES.THERMAL_STATE_UPDATE),
          data: aM({
            thermal_state: QS
          })
        })
      },
      [ES.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE]: {
        payload: PS.extend({
          evt: CM(ES.ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE),
          data: aM({
            participants: IT.shape.participants
          })
        })
      },
      [ES.RELATIONSHIP_UPDATE]: {
        payload: PS.extend({
          evt: CM(ES.RELATIONSHIP_UPDATE),
          data: eT
        })
      },
      [ES.ACTIVITY_JOIN]: {
        payload: PS.extend({
          evt: CM(ES.ACTIVITY_JOIN),
          data: aM({
            applicationId: vD(),
            secret: vD()
          })
        })
      },
      [ES.QUEST_ENROLLMENT_STATUS_UPDATE]: {
        payload: PS.extend({
          evt: CM(ES.QUEST_ENROLLMENT_STATUS_UPDATE),
          data: aM({
            quest_id: vD(),
            is_enrolled: nD(),
            enrolled_at: vD().date()
          })
        })
      }
    };
    const CS = aM({}).nullable(),
      ZS = aM({
        code: vD()
      }),
      KS = aM({
        guilds: kM(aM({
          id: vD(),
          name: vD()
        }))
      }),
      US = aM({
        id: vD(),
        name: vD(),
        icon_url: vD().optional(),
        members: kM(iT)
      }),
      sS = aM({
        id: vD(),
        type: OT(hT),
        guild_id: vD().optional().nullable(),
        name: vD().optional().nullable(),
        topic: vD().optional().nullable(),
        bitrate: VD().optional().nullable(),
        user_limit: VD().optional().nullable(),
        position: VD().optional().nullable(),
        voice_states: kM(NT),
        messages: kM(TS)
      }),
      AS = aM({
        channels: kM(rT)
      }),
      RS = (sS.nullable(), sS.nullable()),
      jS = sS.nullable(),
      eS = (aM({
        input: uS,
        output: uS,
        mode: IS,
        automatic_gain_control: nD(),
        echo_cancellation: nD(),
        noise_suppression: nD(),
        qos: nD(),
        silence_warning: nD(),
        deaf: nD(),
        mute: nD()
      }), aM({
        evt: vD()
      })),
      yS = aM({
        shortcut: HS
      }),
      iS = dT,
      YS = aM({
        skus: kM(kS)
      }),
      WS = aM({
        entitlements: kM(aS)
      }),
      fS = kM(aS).nullable(),
      NS = aM({
        use_interactive_pip: nD()
      }),
      lS = aM({
        locale: vD()
      }),
      dS = aM({
        enabled: nD()
      }),
      qS = aM({
        permissions: GD().or(vD())
      }),
      hS = DT(aM({
        opened: nD().or(TM())
      }).default({
        opened: null
      })),
      rS = aM({
        iosKeyboardResizesView: AM(nD())
      }),
      cS = jT.extend({
        cmd: KM(RT),
        evt: TM()
      });

    function JS(OO) {
      let {
        cmd: DO,
        data: MO
      } = OO;
      switch (DO) {
        case RT.AUTHORIZE:
          return ZS.parse(MO);
        case RT.CAPTURE_SHORTCUT:
          return yS.parse(MO);
        case RT.ENCOURAGE_HW_ACCELERATION:
          return dS.parse(MO);
        case RT.GET_CHANNEL:
          return sS.parse(MO);
        case RT.GET_CHANNELS:
          return AS.parse(MO);
        case RT.GET_CHANNEL_PERMISSIONS:
          return qS.parse(MO);
        case RT.GET_GUILD:
          return US.parse(MO);
        case RT.GET_GUILDS:
          return KS.parse(MO);
        case RT.GET_PLATFORM_BEHAVIORS:
          return rS.parse(MO);
        case RT.GET_CHANNEL:
          return sS.parse(MO);
        case RT.SELECT_TEXT_CHANNEL:
          return jS.parse(MO);
        case RT.SELECT_VOICE_CHANNEL:
          return RS.parse(MO);
        case RT.SET_ACTIVITY:
          return iS.parse(MO);
        case RT.GET_SKUS_EMBEDDED:
          return YS.parse(MO);
        case RT.GET_ENTITLEMENTS_EMBEDDED:
          return WS.parse(MO);
        case RT.SET_CONFIG:
          return NS.parse(MO);
        case RT.START_PURCHASE:
          return fS.parse(MO);
        case RT.SUBSCRIBE:
        case RT.UNSUBSCRIBE:
          return eS.parse(MO);
        case RT.USER_SETTINGS_GET_LOCALE:
          return lS.parse(MO);
        case RT.OPEN_EXTERNAL_LINK:
          return hS.parse(MO);
        case RT.SET_ORIENTATION_LOCK_STATE:
        case RT.SET_CERTIFIED_DEVICES:
        case RT.SEND_ANALYTICS_EVENT:
        case RT.OPEN_INVITE_DIALOG:
        case RT.CAPTURE_LOG:
        case RT.GET_SKUS:
        case RT.GET_ENTITLEMENTS:
          return CS.parse(MO);
        case RT.AUTHENTICATE:
        case RT.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS:
        case RT.GET_QUEST:
        case RT.GET_QUEST_ENROLLMENT_STATUS:
        case RT.GET_RELATIONSHIPS:
        case RT.GET_USER:
        case RT.INITIATE_IMAGE_UPLOAD:
        case RT.INVITE_USER_EMBEDDED:
        case RT.OPEN_SHARE_MOMENT_DIALOG:
        case RT.QUEST_START_TIMER:
        case RT.REQUEST_PROXY_TICKET_REFRESH:
        case RT.SHARE_INTERACTION:
        case RT.SHARE_LINK:
          const {
            response: OO
          } = sT[DO];
          return OO.parse(MO);
        default:
          ! function(OO, DO) {
            throw DO
          }(0, new Error(`Unrecognized command ${DO}`))
      }
    }
    aM({
      frame_id: vD(),
      platform: KM(GM).optional().nullable()
    }), aM({
      v: CM(1),
      encoding: CM("json").optional(),
      client_id: vD(),
      frame_id: vD()
    });
    const BS = aM({
        code: VD(),
        message: vD().optional()
      }),
      mS = aM({
        evt: vD().nullable(),
        nonce: vD().nullable(),
        data: HM().nullable(),
        cmd: vD()
      }).passthrough();

    function FS(OO) {
      const DO = mS.parse(OO);
      return null != DO.evt ? DO.evt === zS ? xS.parse(DO) : function(OO) {
        const DO = OO.evt;
        if (!(DO in ES)) throw new Error(`Unrecognized event type ${OO.evt}`);
        return wS[DO].payload.parse(OO)
      }(pS.parse(DO)) : function(OO) {
        return Object.assign(Object.assign({}, OO), {
          data: JS(OO)
        })
      }(cS.passthrough().parse(DO))
    }

    function tS(OO, DO, MO) {
      let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
      const SO = jT.extend({
        cmd: CM(DO),
        data: MO
      });
      return async MO => {
        const HO = await OO({
          cmd: DO,
          args: MO,
          transfer: TO(MO)
        });
        return SO.parse(HO).data
      }
    }

    function oS(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const MO = sT[OO].response,
        TO = jT.extend({
          cmd: CM(OO),
          data: MO
        });
      return MO => async SO => {
        const HO = await MO({
          cmd: OO,
          args: SO,
          transfer: DO(SO)
        });
        return TO.parse(HO).data
      }
    }
    const vS = OO => tS(OO, RT.AUTHORIZE, ZS),
      VS = OO => tS(OO, RT.CAPTURE_LOG, CS),
      bS = OO => tS(OO, RT.ENCOURAGE_HW_ACCELERATION, dS),
      GS = OO => tS(OO, RT.GET_CHANNEL, sS),
      nS = OO => tS(OO, RT.GET_ENTITLEMENTS_EMBEDDED, WS),
      OH = OO => tS(OO, RT.GET_SKUS_EMBEDDED, YS),
      DH = OO => tS(OO, RT.GET_CHANNEL_PERMISSIONS, qS),
      MH = OO => tS(OO, RT.GET_PLATFORM_BEHAVIORS, rS),
      TH = OO => tS(OO, RT.OPEN_EXTERNAL_LINK, hS),
      SH = OO => tS(OO, RT.OPEN_INVITE_DIALOG, CS);
    dT.bg({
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
      type: dT.shape.type.optional(),
      instance: dT.shape.instance.optional()
    }).nullable();
    const HH = OO => tS(OO, RT.SET_ACTIVITY, iS),
      IH = OO => tS(OO, RT.SET_CONFIG, NS);
    const uH = OO => ({
        lock_state: OO.lock_state,
        picture_in_picture_lock_state: OO.picture_in_picture_lock_state
      }),
      kH = OO => function(OO) {
        let {
          sendCommand: DO,
          cmd: MO,
          response: TO,
          fallbackTransform: SO,
          transferTransform: HO = () => {}
        } = OO;
        const IO = jT.extend({
          cmd: CM(MO),
          data: TO
        });
        return async OO => {
          try {
            const TO = await DO({
              cmd: MO,
              args: OO,
              transfer: HO(OO)
            });
            return IO.parse(TO).data
          } catch (TO) {
            if (TO.code === VM.INVALID_PAYLOAD) {
              const TO = SO(OO),
                uO = await DO({
                  cmd: MO,
                  args: TO,
                  transfer: HO(TO)
                });
              return IO.parse(uO).data
            }
            throw TO
          }
        }
      }({
        sendCommand: OO,
        cmd: RT.SET_ORIENTATION_LOCK_STATE,
        response: CS,
        fallbackTransform: uH
      }),
      aH = OO => tS(OO, RT.START_PURCHASE, fS),
      QH = OO => tS(OO, RT.USER_SETTINGS_GET_LOCALE, lS),
      LH = oS(ZT.AUTHENTICATE),
      gH = oS(ZT.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
      zH = oS(ZT.GET_QUEST),
      EH = oS(ZT.GET_QUEST_ENROLLMENT_STATUS),
      PH = oS(ZT.GET_RELATIONSHIPS),
      xH = oS(ZT.GET_USER),
      XH = oS(ZT.INITIATE_IMAGE_UPLOAD),
      pH = oS(ZT.INVITE_USER_EMBEDDED),
      wH = oS(ZT.OPEN_SHARE_MOMENT_DIALOG),
      CH = oS(ZT.QUEST_START_TIMER),
      ZH = oS(ZT.REQUEST_PROXY_TICKET_REFRESH),
      KH = oS(ZT.SHARE_INTERACTION),
      UH = oS(ZT.SHARE_LINK);
    class sH extends Error {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        super(DO), this.code = OO, this.message = DO, this.name = "Discord SDK Error"
      }
    }
    const AH = ["log", "warn", "debug", "info", "error"];
    var RH = {
      randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
    };
    let jH;
    const eH = new Uint8Array(16);
    const yH = [];
    for (let pI = 0; pI < 256; ++pI) yH.push((pI + 256).toString(16).slice(1));

    function iH(OO, DO, MO) {
      if (RH.randomUUID && !DO && !OO) return RH.randomUUID();
      const TO = (OO = OO || {}).random ?? OO.rng?.() ?? function() {
        if (!jH) {
          if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
          jH = crypto.getRandomValues.bind(crypto)
        }
        return jH(eH)
      }();
      if (TO.length < 16) throw new Error("Random bytes length must be >= 16");
      return TO[6] = 15 & TO[6] | 64, TO[8] = 63 & TO[8] | 128,
        function(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          return (yH[OO[DO + 0]] + yH[OO[DO + 1]] + yH[OO[DO + 2]] + yH[OO[DO + 3]] + "-" + yH[OO[DO + 4]] + yH[OO[DO + 5]] + "-" + yH[OO[DO + 6]] + yH[OO[DO + 7]] + "-" + yH[OO[DO + 8]] + yH[OO[DO + 9]] + "-" + yH[OO[DO + 10]] + yH[OO[DO + 11]] + yH[OO[DO + 12]] + yH[OO[DO + 13]] + yH[OO[DO + 14]] + yH[OO[DO + 15]]).toLowerCase()
        }(TO)
    }
    var YH;
    ! function(OO) {
      OO[OO.HANDSHAKE = 0] = "HANDSHAKE", OO[OO.FRAME = 1] = "FRAME", OO[OO.CLOSE = 2] = "CLOSE", OO[OO.HELLO = 3] = "HELLO"
    }(YH || (YH = {}));
    const WH = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.co", "http://localhost:3333", "https://pax.discord.com", "null"]);
    class fH {
      getTransfer(OO) {
        var DO;
        switch (OO.cmd) {
          case RT.SUBSCRIBE:
          case RT.UNSUBSCRIBE:
            return;
          default:
            return null !== (DO = OO.transfer) && void 0 !== DO ? DO : void 0
        }
      }
      constructor(OO, DO) {
        var MO;
        if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new LO, this.pendingCommands = new Map, this.sendCommand = OO => {
            var DO;
            if (null == this.source) throw new Error("Attempting to send message before initialization");
            const MO = iH();
            null === (DO = this.source) || void 0 === DO || DO.postMessage([YH.FRAME, Object.assign(Object.assign({}, OO), {
              nonce: MO
            })], this.sourceOrigin, this.getTransfer(OO));
            return new Promise(((OO, DO) => {
              this.pendingCommands.set(MO, {
                resolve: OO,
                reject: DO
              })
            }))
          }, this.commands = (MO = this.sendCommand, {
            authorize: vS(MO),
            captureLog: VS(MO),
            encourageHardwareAcceleration: bS(MO),
            getChannel: GS(MO),
            getChannelPermissions: DH(MO),
            getEntitlements: nS(MO),
            getPlatformBehaviors: MH(MO),
            getSkus: OH(MO),
            openExternalLink: TH(MO),
            openInviteDialog: SH(MO),
            setActivity: HH(MO),
            setConfig: IH(MO),
            setOrientationLockState: kH(MO),
            startPurchase: aH(MO),
            userSettingsGetLocale: QH(MO),
            getInstanceConnectedParticipants: gH(MO),
            authenticate: LH(MO),
            getActivityInstanceConnectedParticipants: gH(MO),
            getQuest: zH(MO),
            getQuestEnrollmentStatus: EH(MO),
            getRelationships: PH(MO),
            getUser: xH(MO),
            initiateImageUpload: XH(MO),
            inviteUserEmbedded: pH(MO),
            openShareMomentDialog: wH(MO),
            questStartTimer: CH(MO),
            requestProxyTicketRefresh: ZH(MO),
            shareInteraction: KH(MO),
            shareLink: UH(MO)
          }), this.handleMessage = OO => {
            if (!WH.has(OO.origin)) return;
            const DO = OO.data;
            if (!Array.isArray(DO)) return;
            const [MO, TO] = DO;
            switch (MO) {
              case YH.HELLO:
                return;
              case YH.CLOSE:
                return this.handleClose(TO);
              case YH.HANDSHAKE:
                return this.handleHandshake();
              case YH.FRAME:
                return this.handleFrame(TO);
              default:
                throw new Error("Invalid message format")
            }
          }, this.isReady = !1, this.clientId = OO, this.configuration = null !== DO && void 0 !== DO ? DO : {
            disableConsoleLogOverride: !1
          }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = GM.DESKTOP, this.guildId = null, this.channelId = null, void(this.locationId = null);
        const TO = new URLSearchParams(this._getSearch()),
          SO = TO.get("frame_id");
        if (!SO) throw new Error("frame_id query param is not defined");
        this.frameId = SO;
        const HO = TO.get("instance_id");
        if (!HO) throw new Error("instance_id query param is not defined");
        this.instanceId = HO;
        const IO = TO.get("platform");
        if (!IO) throw new Error("platform query param is not defined");
        if (IO !== GM.DESKTOP && IO !== GM.MOBILE) throw new Error(`Invalid query param "platform" of "${IO}". Valid values are "${GM.DESKTOP}" or "${GM.MOBILE}"`);
        this.platform = IO, this.customId = TO.get("custom_id"), this.referrerId = TO.get("referrer_id"), this.guildId = TO.get("guild_id"), this.channelId = TO.get("channel_id"), this.locationId = TO.get("location_id"), this.mobileAppVersion = TO.get("mobile_app_version"), [this.source, this.sourceOrigin] = function() {
          var OO;
          return [null !== (OO = window.parent.opener) && void 0 !== OO ? OO : window.parent, document.referrer ? document.referrer : "*"]
        }(), this.addOnReadyListener(), this.handshake()
      }
      close(OO, DO) {
        var MO;
        window.removeEventListener("message", this.handleMessage);
        const TO = iH();
        null === (MO = this.source) || void 0 === MO || MO.postMessage([YH.CLOSE, {
          code: OO,
          message: DO,
          nonce: TO
        }], this.sourceOrigin)
      }
      async subscribe(OO, DO) {
        for (var MO = arguments.length, TO = new Array(MO > 2 ? MO - 2 : 0), SO = 2; SO < MO; SO++) TO[SO - 2] = arguments[SO];
        const [HO] = TO, IO = this.eventBus.listenerCount(OO), uO = this.eventBus.on(OO, DO);
        return Object.values(ES).includes(OO) && OO !== ES.READY && 0 === IO && await this.sendCommand({
          cmd: RT.SUBSCRIBE,
          args: HO,
          evt: OO
        }), uO
      }
      async unsubscribe(OO, DO) {
        for (var MO = arguments.length, TO = new Array(MO > 2 ? MO - 2 : 0), SO = 2; SO < MO; SO++) TO[SO - 2] = arguments[SO];
        const [HO] = TO;
        return OO !== ES.READY && 1 === this.eventBus.listenerCount(OO) && await this.sendCommand({
          cmd: RT.UNSUBSCRIBE,
          evt: OO,
          args: HO
        }), this.eventBus.off(OO, DO)
      }
      async ready() {
        this.isReady || await new Promise((OO => {
          this.eventBus.once(ES.READY, OO)
        }))
      }
      parseMajorMobileVersion() {
        if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
          return parseInt(this.mobileAppVersion.split(".")[0])
        } catch (OO) {
          return -1
        }
        return -1
      }
      handshake() {
        var OO;
        const DO = {
            v: 1,
            encoding: "json",
            client_id: this.clientId,
            frame_id: this.frameId
          },
          MO = this.parseMajorMobileVersion();
        (this.platform === GM.DESKTOP || MO >= 250) && (DO.sdk_version = this.sdkVersion), null === (OO = this.source) || void 0 === OO || OO.postMessage([YH.HANDSHAKE, DO], this.sourceOrigin)
      }
      addOnReadyListener() {
        this.eventBus.once(ES.READY, (() => {
          this.overrideConsoleLogging(), this.isReady = !0
        }))
      }
      overrideConsoleLogging() {
        if (this.configuration.disableConsoleLogOverride) return;
        const OO = (OO, DO) => {
          this.commands.captureLog({
            level: OO,
            message: DO
          })
        };
        AH.forEach((DO => {
          ! function(OO, DO, MO) {
            const TO = OO[DO],
              SO = OO;
            TO && (OO[DO] = function() {
              const OO = [].slice.call(arguments),
                HO = "" + OO.join(" ");
              MO(DO, HO), TO.apply(SO, OO)
            })
          }(console, DO, OO)
        }))
      }
      handleClose(OO) {
        BS.parse(OO)
      }
      handleHandshake() {}
      handleFrame(OO) {
        var DO, MO;
        let TO;
        try {
          TO = FS(OO)
        } catch (SO) {
          return console.error("Failed to parse", OO), void console.error(SO)
        }
        if ("DISPATCH" === TO.cmd) this.eventBus.emit(TO.evt, TO.data);
        else {
          if (TO.evt === zS) {
            if (null != TO.nonce) return null === (DO = this.pendingCommands.get(TO.nonce)) || void 0 === DO || DO.reject(TO.data), void this.pendingCommands.delete(TO.nonce);
            this.eventBus.emit("error", new sH(TO.data.code, TO.data.message))
          }
          if (null == TO.nonce) return void console.error("Missing nonce", OO);
          null === (MO = this.pendingCommands.get(TO.nonce)) || void 0 === MO || MO.resolve(TO), this.pendingCommands.delete(TO.nonce)
        }
      }
      _getSearch() {
        return "undefined" === typeof window ? "" : window.location.search
      }
    }
    var NH, lH = 1e9,
      dH = !0,
      qH = "[DecimalError] ",
      hH = qH + "Invalid argument: ",
      rH = qH + "Exponent out of range: ",
      cH = Math.floor,
      JH = Math.pow,
      BH = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      mH = 1e7,
      FH = 9007199254740991,
      tH = cH(1286742750677284.5),
      oH = {};

    function vH(OO, DO) {
      var MO, TO, SO, HO, IO, uO, kO, aO, QO = OO.constructor,
        LO = QO.precision;
      if (!OO.s || !DO.s) return DO.s || (DO = new QO(OO)), dH ? HI(DO, LO) : DO;
      if (kO = OO.d, aO = DO.d, IO = OO.e, SO = DO.e, kO = kO.slice(), HO = IO - SO) {
        for (HO < 0 ? (TO = kO, HO = -HO, uO = aO.length) : (TO = aO, SO = IO, uO = kO.length), HO > (uO = (IO = Math.ceil(LO / 7)) > uO ? IO + 1 : uO + 1) && (HO = uO, TO.length = 1), TO.reverse(); HO--;) TO.push(0);
        TO.reverse()
      }
      for ((uO = kO.length) - (HO = aO.length) < 0 && (HO = uO, TO = aO, aO = kO, kO = TO), MO = 0; HO;) MO = (kO[--HO] = kO[HO] + aO[HO] + MO) / mH | 0, kO[HO] %= mH;
      for (MO && (kO.unshift(MO), ++SO), uO = kO.length; 0 == kO[--uO];) kO.pop();
      return DO.d = kO, DO.e = SO, dH ? HI(DO, LO) : DO
    }

    function VH(OO, DO, MO) {
      if (OO !== ~~OO || OO < DO || OO > MO) throw Error(hH + OO)
    }

    function bH(OO) {
      var DO, MO, TO, SO = OO.length - 1,
        HO = "",
        IO = OO[0];
      if (SO > 0) {
        for (HO += IO, DO = 1; DO < SO; DO++)(MO = 7 - (TO = OO[DO] + "").length) && (HO += MI(MO)), HO += TO;
        (MO = 7 - (TO = (IO = OO[DO]) + "").length) && (HO += MI(MO))
      } else if (0 === IO) return "0";
      for (; IO % 10 === 0;) IO /= 10;
      return HO + IO
    }
    oH.absoluteValue = oH.abs = function() {
      var OO = new this.constructor(this);
      return OO.s && (OO.s = 1), OO
    }, oH.comparedTo = oH.cmp = function(OO) {
      var DO, MO, TO, SO, HO = this;
      if (OO = new HO.constructor(OO), HO.s !== OO.s) return HO.s || -OO.s;
      if (HO.e !== OO.e) return HO.e > OO.e ^ HO.s < 0 ? 1 : -1;
      for (DO = 0, MO = (TO = HO.d.length) < (SO = OO.d.length) ? TO : SO; DO < MO; ++DO)
        if (HO.d[DO] !== OO.d[DO]) return HO.d[DO] > OO.d[DO] ^ HO.s < 0 ? 1 : -1;
      return TO === SO ? 0 : TO > SO ^ HO.s < 0 ? 1 : -1
    }, oH.decimalPlaces = oH.dp = function() {
      var OO = this,
        DO = OO.d.length - 1,
        MO = 7 * (DO - OO.e);
      if (DO = OO.d[DO])
        for (; DO % 10 == 0; DO /= 10) MO--;
      return MO < 0 ? 0 : MO
    }, oH.dividedBy = oH.div = function(OO) {
      return GH(this, new this.constructor(OO))
    }, oH.dividedToIntegerBy = oH.idiv = function(OO) {
      var DO = this.constructor;
      return HI(GH(this, new DO(OO), 0, 1), DO.precision)
    }, oH.equals = oH.eq = function(OO) {
      return !this.cmp(OO)
    }, oH.exponent = function() {
      return OI(this)
    }, oH.greaterThan = oH.gt = function(OO) {
      return this.cmp(OO) > 0
    }, oH.greaterThanOrEqualTo = oH.gte = function(OO) {
      return this.cmp(OO) >= 0
    }, oH.isInteger = oH.isint = function() {
      return this.e > this.d.length - 2
    }, oH.isNegative = oH.isneg = function() {
      return this.s < 0
    }, oH.isPositive = oH.ispos = function() {
      return this.s > 0
    }, oH.isZero = function() {
      return 0 === this.s
    }, oH.lessThan = oH.lt = function(OO) {
      return this.cmp(OO) < 0
    }, oH.lessThanOrEqualTo = oH.lte = function(OO) {
      return this.cmp(OO) < 1
    }, oH.logarithm = oH.log = function(OO) {
      var DO, MO = this,
        TO = MO.constructor,
        SO = TO.precision,
        HO = SO + 5;
      if (void 0 === OO) OO = new TO(10);
      else if ((OO = new TO(OO)).s < 1 || OO.eq(NH)) throw Error(qH + "NaN");
      if (MO.s < 1) throw Error(qH + (MO.s ? "NaN" : "-Infinity"));
      return MO.eq(NH) ? new TO(0) : (dH = !1, DO = GH(TI(MO, HO), TI(OO, HO), HO), dH = !0, HI(DO, SO))
    }, oH.minus = oH.sub = function(OO) {
      var DO = this;
      return OO = new DO.constructor(OO), DO.s == OO.s ? II(DO, OO) : vH(DO, (OO.s = -OO.s, OO))
    }, oH.modulo = oH.mod = function(OO) {
      var DO, MO = this,
        TO = MO.constructor,
        SO = TO.precision;
      if (!(OO = new TO(OO)).s) throw Error(qH + "NaN");
      return MO.s ? (dH = !1, DO = GH(MO, OO, 0, 1).times(OO), dH = !0, MO.minus(DO)) : HI(new TO(MO), SO)
    }, oH.naturalExponential = oH.exp = function() {
      return nH(this)
    }, oH.naturalLogarithm = oH.ln = function() {
      return TI(this)
    }, oH.negated = oH.neg = function() {
      var OO = new this.constructor(this);
      return OO.s = -OO.s || 0, OO
    }, oH.plus = oH.add = function(OO) {
      var DO = this;
      return OO = new DO.constructor(OO), DO.s == OO.s ? vH(DO, OO) : II(DO, (OO.s = -OO.s, OO))
    }, oH.precision = oH.sd = function(OO) {
      var DO, MO, TO, SO = this;
      if (void 0 !== OO && OO !== !!OO && 1 !== OO && 0 !== OO) throw Error(hH + OO);
      if (DO = OI(SO) + 1, MO = 7 * (TO = SO.d.length - 1) + 1, TO = SO.d[TO]) {
        for (; TO % 10 == 0; TO /= 10) MO--;
        for (TO = SO.d[0]; TO >= 10; TO /= 10) MO++
      }
      return OO && DO > MO ? DO : MO
    }, oH.squareRoot = oH.sqrt = function() {
      var OO, DO, MO, TO, SO, HO, IO, uO = this,
        kO = uO.constructor;
      if (uO.s < 1) {
        if (!uO.s) return new kO(0);
        throw Error(qH + "NaN")
      }
      for (OO = OI(uO), dH = !1, 0 == (SO = Math.sqrt(+uO)) || SO == 1 / 0 ? (((DO = bH(uO.d)).length + OO) % 2 == 0 && (DO += "0"), SO = Math.sqrt(DO), OO = cH((OO + 1) / 2) - (OO < 0 || OO % 2), TO = new kO(DO = SO == 1 / 0 ? "5e" + OO : (DO = SO.toExponential()).slice(0, DO.indexOf("e") + 1) + OO)) : TO = new kO(SO.toString()), SO = IO = (MO = kO.precision) + 3;;)
        if (TO = (HO = TO).plus(GH(uO, HO, IO + 2)).times(.5), bH(HO.d).slice(0, IO) === (DO = bH(TO.d)).slice(0, IO)) {
          if (DO = DO.slice(IO - 3, IO + 1), SO == IO && "4999" == DO) {
            if (HI(HO, MO + 1, 0), HO.times(HO).eq(uO)) {
              TO = HO;
              break
            }
          } else if ("9999" != DO) break;
          IO += 4
        } return dH = !0, HI(TO, MO)
    }, oH.times = oH.mul = function(OO) {
      var DO, MO, TO, SO, HO, IO, uO, kO, aO, QO = this,
        LO = QO.constructor,
        gO = QO.d,
        zO = (OO = new LO(OO)).d;
      if (!QO.s || !OO.s) return new LO(0);
      for (OO.s *= QO.s, MO = QO.e + OO.e, (kO = gO.length) < (aO = zO.length) && (HO = gO, gO = zO, zO = HO, IO = kO, kO = aO, aO = IO), HO = [], TO = IO = kO + aO; TO--;) HO.push(0);
      for (TO = aO; --TO >= 0;) {
        for (DO = 0, SO = kO + TO; SO > TO;) uO = HO[SO] + zO[TO] * gO[SO - TO - 1] + DO, HO[SO--] = uO % mH | 0, DO = uO / mH | 0;
        HO[SO] = (HO[SO] + DO) % mH | 0
      }
      for (; !HO[--IO];) HO.pop();
      return DO ? ++MO : HO.shift(), OO.d = HO, OO.e = MO, dH ? HI(OO, LO.precision) : OO
    }, oH.toDecimalPlaces = oH.todp = function(OO, DO) {
      var MO = this,
        TO = MO.constructor;
      return MO = new TO(MO), void 0 === OO ? MO : (VH(OO, 0, lH), void 0 === DO ? DO = TO.rounding : VH(DO, 0, 8), HI(MO, OO + OI(MO) + 1, DO))
    }, oH.toExponential = function(OO, DO) {
      var MO, TO = this,
        SO = TO.constructor;
      return void 0 === OO ? MO = uI(TO, !0) : (VH(OO, 0, lH), void 0 === DO ? DO = SO.rounding : VH(DO, 0, 8), MO = uI(TO = HI(new SO(TO), OO + 1, DO), !0, OO + 1)), MO
    }, oH.toFixed = function(OO, DO) {
      var MO, TO, SO = this,
        HO = SO.constructor;
      return void 0 === OO ? uI(SO) : (VH(OO, 0, lH), void 0 === DO ? DO = HO.rounding : VH(DO, 0, 8), MO = uI((TO = HI(new HO(SO), OO + OI(SO) + 1, DO)).abs(), !1, OO + OI(TO) + 1), SO.isneg() && !SO.isZero() ? "-" + MO : MO)
    }, oH.toInteger = oH.toint = function() {
      var OO = this,
        DO = OO.constructor;
      return HI(new DO(OO), OI(OO) + 1, DO.rounding)
    }, oH.toNumber = function() {
      return +this
    }, oH.toPower = oH.pow = function(OO) {
      var DO, MO, TO, SO, HO, IO, uO = this,
        kO = uO.constructor,
        aO = +(OO = new kO(OO));
      if (!OO.s) return new kO(NH);
      if (!(uO = new kO(uO)).s) {
        if (OO.s < 1) throw Error(qH + "Infinity");
        return uO
      }
      if (uO.eq(NH)) return uO;
      if (TO = kO.precision, OO.eq(NH)) return HI(uO, TO);
      if (IO = (DO = OO.e) >= (MO = OO.d.length - 1), HO = uO.s, IO) {
        if ((MO = aO < 0 ? -aO : aO) <= FH) {
          for (SO = new kO(NH), DO = Math.ceil(TO / 7 + 4), dH = !1; MO % 2 && kI((SO = SO.times(uO)).d, DO), 0 !== (MO = cH(MO / 2));) kI((uO = uO.times(uO)).d, DO);
          return dH = !0, OO.s < 0 ? new kO(NH).div(SO) : HI(SO, TO)
        }
      } else if (HO < 0) throw Error(qH + "NaN");
      return HO = HO < 0 && 1 & OO.d[Math.max(DO, MO)] ? -1 : 1, uO.s = 1, dH = !1, SO = OO.times(TI(uO, TO + 12)), dH = !0, (SO = nH(SO)).s = HO, SO
    }, oH.toPrecision = function(OO, DO) {
      var MO, TO, SO = this,
        HO = SO.constructor;
      return void 0 === OO ? TO = uI(SO, (MO = OI(SO)) <= HO.toExpNeg || MO >= HO.toExpPos) : (VH(OO, 1, lH), void 0 === DO ? DO = HO.rounding : VH(DO, 0, 8), TO = uI(SO = HI(new HO(SO), OO, DO), OO <= (MO = OI(SO)) || MO <= HO.toExpNeg, OO)), TO
    }, oH.toSignificantDigits = oH.tosd = function(OO, DO) {
      var MO = this.constructor;
      return void 0 === OO ? (OO = MO.precision, DO = MO.rounding) : (VH(OO, 1, lH), void 0 === DO ? DO = MO.rounding : VH(DO, 0, 8)), HI(new MO(this), OO, DO)
    }, oH.toString = oH.valueOf = oH.val = oH.toJSON = oH[Symbol.for("nodejs.util.inspect.custom")] = function() {
      var OO = this,
        DO = OI(OO),
        MO = OO.constructor;
      return uI(OO, DO <= MO.toExpNeg || DO >= MO.toExpPos)
    };
    var GH = function() {
      function OO(OO, DO) {
        var MO, TO = 0,
          SO = OO.length;
        for (OO = OO.slice(); SO--;) MO = OO[SO] * DO + TO, OO[SO] = MO % mH | 0, TO = MO / mH | 0;
        return TO && OO.unshift(TO), OO
      }

      function DO(OO, DO, MO, TO) {
        var SO, HO;
        if (MO != TO) HO = MO > TO ? 1 : -1;
        else
          for (SO = HO = 0; SO < MO; SO++)
            if (OO[SO] != DO[SO]) {
              HO = OO[SO] > DO[SO] ? 1 : -1;
              break
            } return HO
      }

      function MO(OO, DO, MO) {
        for (var TO = 0; MO--;) OO[MO] -= TO, TO = OO[MO] < DO[MO] ? 1 : 0, OO[MO] = TO * mH + OO[MO] - DO[MO];
        for (; !OO[0] && OO.length > 1;) OO.shift()
      }
      return function(TO, SO, HO, IO) {
        var uO, kO, aO, QO, LO, gO, zO, EO, PO, xO, XO, pO, wO, CO, ZO, KO, UO, sO, AO = TO.constructor,
          RO = TO.s == SO.s ? 1 : -1,
          jO = TO.d,
          eO = SO.d;
        if (!TO.s) return new AO(TO);
        if (!SO.s) throw Error(qH + "Division by zero");
        for (kO = TO.e - SO.e, UO = eO.length, ZO = jO.length, EO = (zO = new AO(RO)).d = [], aO = 0; eO[aO] == (jO[aO] || 0);) ++aO;
        if (eO[aO] > (jO[aO] || 0) && --kO, (pO = null == HO ? HO = AO.precision : IO ? HO + (OI(TO) - OI(SO)) + 1 : HO) < 0) return new AO(0);
        if (pO = pO / 7 + 2 | 0, aO = 0, 1 == UO)
          for (QO = 0, eO = eO[0], pO++;
            (aO < ZO || QO) && pO--; aO++) wO = QO * mH + (jO[aO] || 0), EO[aO] = wO / eO | 0, QO = wO % eO | 0;
        else {
          for ((QO = mH / (eO[0] + 1) | 0) > 1 && (eO = OO(eO, QO), jO = OO(jO, QO), UO = eO.length, ZO = jO.length), CO = UO, xO = (PO = jO.slice(0, UO)).length; xO < UO;) PO[xO++] = 0;
          (sO = eO.slice()).unshift(0), KO = eO[0], eO[1] >= mH / 2 && ++KO;
          do {
            QO = 0, (uO = DO(eO, PO, UO, xO)) < 0 ? (XO = PO[0], UO != xO && (XO = XO * mH + (PO[1] || 0)), (QO = XO / KO | 0) > 1 ? (QO >= mH && (QO = mH - 1), 1 == (uO = DO(LO = OO(eO, QO), PO, gO = LO.length, xO = PO.length)) && (QO--, MO(LO, UO < gO ? sO : eO, gO))) : (0 == QO && (uO = QO = 1), LO = eO.slice()), (gO = LO.length) < xO && LO.unshift(0), MO(PO, LO, xO), -1 == uO && (uO = DO(eO, PO, UO, xO = PO.length)) < 1 && (QO++, MO(PO, UO < xO ? sO : eO, xO)), xO = PO.length) : 0 === uO && (QO++, PO = [0]), EO[aO++] = QO, uO && PO[0] ? PO[xO++] = jO[CO] || 0 : (PO = [jO[CO]], xO = 1)
          } while ((CO++ < ZO || void 0 !== PO[0]) && pO--)
        }
        return EO[0] || EO.shift(), zO.e = kO, HI(zO, IO ? HO + OI(zO) + 1 : HO)
      }
    }();

    function nH(OO, DO) {
      var MO, TO, SO, HO, IO, uO = 0,
        kO = 0,
        aO = OO.constructor,
        QO = aO.precision;
      if (OI(OO) > 16) throw Error(rH + OI(OO));
      if (!OO.s) return new aO(NH);
      for (null == DO ? (dH = !1, IO = QO) : IO = DO, HO = new aO(.03125); OO.abs().gte(.1);) OO = OO.times(HO), kO += 5;
      for (IO += Math.log(JH(2, kO)) / Math.LN10 * 2 + 5 | 0, MO = TO = SO = new aO(NH), aO.precision = IO;;) {
        if (TO = HI(TO.times(OO), IO), MO = MO.times(++uO), bH((HO = SO.plus(GH(TO, MO, IO))).d).slice(0, IO) === bH(SO.d).slice(0, IO)) {
          for (; kO--;) SO = HI(SO.times(SO), IO);
          return aO.precision = QO, null == DO ? (dH = !0, HI(SO, QO)) : SO
        }
        SO = HO
      }
    }

    function OI(OO) {
      for (var DO = 7 * OO.e, MO = OO.d[0]; MO >= 10; MO /= 10) DO++;
      return DO
    }

    function DI(OO, DO, MO) {
      if (DO > OO.LN10.sd()) throw dH = !0, MO && (OO.precision = MO), Error(qH + "LN10 precision limit exceeded");
      return HI(new OO(OO.LN10), DO)
    }

    function MI(OO) {
      for (var DO = ""; OO--;) DO += "0";
      return DO
    }

    function TI(OO, DO) {
      var MO, TO, SO, HO, IO, uO, kO, aO, QO, LO = 1,
        gO = OO,
        zO = gO.d,
        EO = gO.constructor,
        PO = EO.precision;
      if (gO.s < 1) throw Error(qH + (gO.s ? "NaN" : "-Infinity"));
      if (gO.eq(NH)) return new EO(0);
      if (null == DO ? (dH = !1, aO = PO) : aO = DO, gO.eq(10)) return null == DO && (dH = !0), DI(EO, aO);
      if (aO += 10, EO.precision = aO, TO = (MO = bH(zO)).charAt(0), HO = OI(gO), !(Math.abs(HO) < 15e14)) return kO = DI(EO, aO + 2, PO).times(HO + ""), gO = TI(new EO(TO + "." + MO.slice(1)), aO - 10).plus(kO), EO.precision = PO, null == DO ? (dH = !0, HI(gO, PO)) : gO;
      for (; TO < 7 && 1 != TO || 1 == TO && MO.charAt(1) > 3;) TO = (MO = bH((gO = gO.times(OO)).d)).charAt(0), LO++;
      for (HO = OI(gO), TO > 1 ? (gO = new EO("0." + MO), HO++) : gO = new EO(TO + "." + MO.slice(1)), uO = IO = gO = GH(gO.minus(NH), gO.plus(NH), aO), QO = HI(gO.times(gO), aO), SO = 3;;) {
        if (IO = HI(IO.times(QO), aO), bH((kO = uO.plus(GH(IO, new EO(SO), aO))).d).slice(0, aO) === bH(uO.d).slice(0, aO)) return uO = uO.times(2), 0 !== HO && (uO = uO.plus(DI(EO, aO + 2, PO).times(HO + ""))), uO = GH(uO, new EO(LO), aO), EO.precision = PO, null == DO ? (dH = !0, HI(uO, PO)) : uO;
        uO = kO, SO += 2
      }
    }

    function SI(OO, DO) {
      var MO, TO, SO;
      for ((MO = DO.indexOf(".")) > -1 && (DO = DO.replace(".", "")), (TO = DO.search(/e/i)) > 0 ? (MO < 0 && (MO = TO), MO += +DO.slice(TO + 1), DO = DO.substring(0, TO)) : MO < 0 && (MO = DO.length), TO = 0; 48 === DO.charCodeAt(TO);) ++TO;
      for (SO = DO.length; 48 === DO.charCodeAt(SO - 1);) --SO;
      if (DO = DO.slice(TO, SO)) {
        if (SO -= TO, MO = MO - TO - 1, OO.e = cH(MO / 7), OO.d = [], TO = (MO + 1) % 7, MO < 0 && (TO += 7), TO < SO) {
          for (TO && OO.d.push(+DO.slice(0, TO)), SO -= 7; TO < SO;) OO.d.push(+DO.slice(TO, TO += 7));
          TO = 7 - (DO = DO.slice(TO)).length
        } else TO -= SO;
        for (; TO--;) DO += "0";
        if (OO.d.push(+DO), dH && (OO.e > tH || OO.e < -tH)) throw Error(rH + MO)
      } else OO.s = 0, OO.e = 0, OO.d = [0];
      return OO
    }

    function HI(OO, DO, MO) {
      var TO, SO, HO, IO, uO, kO, aO, QO, LO = OO.d;
      for (IO = 1, HO = LO[0]; HO >= 10; HO /= 10) IO++;
      if ((TO = DO - IO) < 0) TO += 7, SO = DO, aO = LO[QO = 0];
      else {
        if ((QO = Math.ceil((TO + 1) / 7)) >= (HO = LO.length)) return OO;
        for (aO = HO = LO[QO], IO = 1; HO >= 10; HO /= 10) IO++;
        SO = (TO %= 7) - 7 + IO
      }
      if (void 0 !== MO && (uO = aO / (HO = JH(10, IO - SO - 1)) % 10 | 0, kO = DO < 0 || void 0 !== LO[QO + 1] || aO % HO, kO = MO < 4 ? (uO || kO) && (0 == MO || MO == (OO.s < 0 ? 3 : 2)) : uO > 5 || 5 == uO && (4 == MO || kO || 6 == MO && (TO > 0 ? SO > 0 ? aO / JH(10, IO - SO) : 0 : LO[QO - 1]) % 10 & 1 || MO == (OO.s < 0 ? 8 : 7))), DO < 1 || !LO[0]) return kO ? (HO = OI(OO), LO.length = 1, DO = DO - HO - 1, LO[0] = JH(10, (7 - DO % 7) % 7), OO.e = cH(-DO / 7) || 0) : (LO.length = 1, LO[0] = OO.e = OO.s = 0), OO;
      if (0 == TO ? (LO.length = QO, HO = 1, QO--) : (LO.length = QO + 1, HO = JH(10, 7 - TO), LO[QO] = SO > 0 ? (aO / JH(10, IO - SO) % JH(10, SO) | 0) * HO : 0), kO)
        for (;;) {
          if (0 == QO) {
            (LO[0] += HO) == mH && (LO[0] = 1, ++OO.e);
            break
          }
          if (LO[QO] += HO, LO[QO] != mH) break;
          LO[QO--] = 0, HO = 1
        }
      for (TO = LO.length; 0 === LO[--TO];) LO.pop();
      if (dH && (OO.e > tH || OO.e < -tH)) throw Error(rH + OI(OO));
      return OO
    }

    function II(OO, DO) {
      var MO, TO, SO, HO, IO, uO, kO, aO, QO, LO, gO = OO.constructor,
        zO = gO.precision;
      if (!OO.s || !DO.s) return DO.s ? DO.s = -DO.s : DO = new gO(OO), dH ? HI(DO, zO) : DO;
      if (kO = OO.d, LO = DO.d, TO = DO.e, aO = OO.e, kO = kO.slice(), IO = aO - TO) {
        for ((QO = IO < 0) ? (MO = kO, IO = -IO, uO = LO.length) : (MO = LO, TO = aO, uO = kO.length), IO > (SO = Math.max(Math.ceil(zO / 7), uO) + 2) && (IO = SO, MO.length = 1), MO.reverse(), SO = IO; SO--;) MO.push(0);
        MO.reverse()
      } else {
        for ((QO = (SO = kO.length) < (uO = LO.length)) && (uO = SO), SO = 0; SO < uO; SO++)
          if (kO[SO] != LO[SO]) {
            QO = kO[SO] < LO[SO];
            break
          } IO = 0
      }
      for (QO && (MO = kO, kO = LO, LO = MO, DO.s = -DO.s), uO = kO.length, SO = LO.length - uO; SO > 0; --SO) kO[uO++] = 0;
      for (SO = LO.length; SO > IO;) {
        if (kO[--SO] < LO[SO]) {
          for (HO = SO; HO && 0 === kO[--HO];) kO[HO] = mH - 1;
          --kO[HO], kO[SO] += mH
        }
        kO[SO] -= LO[SO]
      }
      for (; 0 === kO[--uO];) kO.pop();
      for (; 0 === kO[0]; kO.shift()) --TO;
      return kO[0] ? (DO.d = kO, DO.e = TO, dH ? HI(DO, zO) : DO) : new gO(0)
    }

    function uI(OO, DO, MO) {
      var TO, SO = OI(OO),
        HO = bH(OO.d),
        IO = HO.length;
      return DO ? (MO && (TO = MO - IO) > 0 ? HO = HO.charAt(0) + "." + HO.slice(1) + MI(TO) : IO > 1 && (HO = HO.charAt(0) + "." + HO.slice(1)), HO = HO + (SO < 0 ? "e" : "e+") + SO) : SO < 0 ? (HO = "0." + MI(-SO - 1) + HO, MO && (TO = MO - IO) > 0 && (HO += MI(TO))) : SO >= IO ? (HO += MI(SO + 1 - IO), MO && (TO = MO - SO - 1) > 0 && (HO = HO + "." + MI(TO))) : ((TO = SO + 1) < IO && (HO = HO.slice(0, TO) + "." + HO.slice(TO)), MO && (TO = MO - IO) > 0 && (SO + 1 === IO && (HO += "."), HO += MI(TO))), OO.s < 0 ? "-" + HO : HO
    }

    function kI(OO, DO) {
      if (OO.length > DO) return OO.length = DO, !0
    }

    function aI(OO) {
      if (!OO || "object" !== typeof OO) throw Error(qH + "Object expected");
      var DO, MO, TO, SO = ["precision", 1, lH, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (DO = 0; DO < SO.length; DO += 3)
        if (void 0 !== (TO = OO[MO = SO[DO]])) {
          if (!(cH(TO) === TO && TO >= SO[DO + 1] && TO <= SO[DO + 2])) throw Error(hH + MO + ": " + TO);
          this[MO] = TO
        } if (void 0 !== (TO = OO[MO = "LN10"])) {
        if (TO != Math.LN10) throw Error(hH + MO + ": " + TO);
        this[MO] = new this(TO)
      }
      return this
    }
    var QI = function OO(DO) {
      var MO, TO, SO;

      function HO(OO) {
        var DO = this;
        if (!(DO instanceof HO)) return new HO(OO);
        if (DO.constructor = HO, OO instanceof HO) return DO.s = OO.s, DO.e = OO.e, void(DO.d = (OO = OO.d) ? OO.slice() : OO);
        if ("number" === typeof OO) {
          if (0 * OO !== 0) throw Error(hH + OO);
          if (OO > 0) DO.s = 1;
          else {
            if (!(OO < 0)) return DO.s = 0, DO.e = 0, void(DO.d = [0]);
            OO = -OO, DO.s = -1
          }
          return OO === ~~OO && OO < 1e7 ? (DO.e = 0, void(DO.d = [OO])) : SI(DO, OO.toString())
        }
        if ("string" !== typeof OO) throw Error(hH + OO);
        if (45 === OO.charCodeAt(0) ? (OO = OO.slice(1), DO.s = -1) : DO.s = 1, !BH.test(OO)) throw Error(hH + OO);
        SI(DO, OO)
      }
      if (HO.prototype = oH, HO.ROUND_UP = 0, HO.ROUND_DOWN = 1, HO.ROUND_CEIL = 2, HO.ROUND_FLOOR = 3, HO.ROUND_HALF_UP = 4, HO.ROUND_HALF_DOWN = 5, HO.ROUND_HALF_EVEN = 6, HO.ROUND_HALF_CEIL = 7, HO.ROUND_HALF_FLOOR = 8, HO.clone = OO, HO.config = HO.set = aI, void 0 === DO && (DO = {}), DO)
        for (SO = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], MO = 0; MO < SO.length;) DO.hasOwnProperty(TO = SO[MO++]) || (DO[TO] = this[TO]);
      return HO.config(DO), HO
    }({
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    });
    NH = new QI(1);
    var LI, gI = QI;
    ! function(OO) {
      OO.AED = "aed", OO.AFN = "afn", OO.ALL = "all", OO.AMD = "amd", OO.ANG = "ang", OO.AOA = "aoa", OO.ARS = "ars", OO.AUD = "aud", OO.AWG = "awg", OO.AZN = "azn", OO.BAM = "bam", OO.BBD = "bbd", OO.BDT = "bdt", OO.BGN = "bgn", OO.BHD = "bhd", OO.BIF = "bif", OO.BMD = "bmd", OO.BND = "bnd", OO.BOB = "bob", OO.BOV = "bov", OO.BRL = "brl", OO.BSD = "bsd", OO.BTN = "btn", OO.BWP = "bwp", OO.BYN = "byn", OO.BYR = "byr", OO.BZD = "bzd", OO.CAD = "cad", OO.CDF = "cdf", OO.CHE = "che", OO.CHF = "chf", OO.CHW = "chw", OO.CLF = "clf", OO.CLP = "clp", OO.CNY = "cny", OO.COP = "cop", OO.COU = "cou", OO.CRC = "crc", OO.CUC = "cuc", OO.CUP = "cup", OO.CVE = "cve", OO.CZK = "czk", OO.DJF = "djf", OO.DKK = "dkk", OO.DOP = "dop", OO.DZD = "dzd", OO.EGP = "egp", OO.ERN = "ern", OO.ETB = "etb", OO.EUR = "eur", OO.FJD = "fjd", OO.FKP = "fkp", OO.GBP = "gbp", OO.GEL = "gel", OO.GHS = "ghs", OO.GIP = "gip", OO.GMD = "gmd", OO.GNF = "gnf", OO.GTQ = "gtq", OO.GYD = "gyd", OO.HKD = "hkd", OO.HNL = "hnl", OO.HRK = "hrk", OO.HTG = "htg", OO.HUF = "huf", OO.IDR = "idr", OO.ILS = "ils", OO.INR = "inr", OO.IQD = "iqd", OO.IRR = "irr", OO.ISK = "isk", OO.JMD = "jmd", OO.JOD = "jod", OO.JPY = "jpy", OO.KES = "kes", OO.KGS = "kgs", OO.KHR = "khr", OO.KMF = "kmf", OO.KPW = "kpw", OO.KRW = "krw", OO.KWD = "kwd", OO.KYD = "kyd", OO.KZT = "kzt", OO.LAK = "lak", OO.LBP = "lbp", OO.LKR = "lkr", OO.LRD = "lrd", OO.LSL = "lsl", OO.LTL = "ltl", OO.LVL = "lvl", OO.LYD = "lyd", OO.MAD = "mad", OO.MDL = "mdl", OO.MGA = "mga", OO.MKD = "mkd", OO.MMK = "mmk", OO.MNT = "mnt", OO.MOP = "mop", OO.MRO = "mro", OO.MUR = "mur", OO.MVR = "mvr", OO.MWK = "mwk", OO.MXN = "mxn", OO.MXV = "mxv", OO.MYR = "myr", OO.MZN = "mzn", OO.NAD = "nad", OO.NGN = "ngn", OO.NIO = "nio", OO.NOK = "nok", OO.NPR = "npr", OO.NZD = "nzd", OO.OMR = "omr", OO.PAB = "pab", OO.PEN = "pen", OO.PGK = "pgk", OO.PHP = "php", OO.PKR = "pkr", OO.PLN = "pln", OO.PYG = "pyg", OO.QAR = "qar", OO.RON = "ron", OO.RSD = "rsd", OO.RUB = "rub", OO.RWF = "rwf", OO.SAR = "sar", OO.SBD = "sbd", OO.SCR = "scr", OO.SDG = "sdg", OO.SEK = "sek", OO.SGD = "sgd", OO.SHP = "shp", OO.SLL = "sll", OO.SOS = "sos", OO.SRD = "srd", OO.SSP = "ssp", OO.STD = "std", OO.SVC = "svc", OO.SYP = "syp", OO.SZL = "szl", OO.THB = "thb", OO.TJS = "tjs", OO.TMT = "tmt", OO.TND = "tnd", OO.TOP = "top", OO.TRY = "try", OO.TTD = "ttd", OO.TWD = "twd", OO.TZS = "tzs", OO.UAH = "uah", OO.UGX = "ugx", OO.USD = "usd", OO.USN = "usn", OO.USS = "uss", OO.UYI = "uyi", OO.UYU = "uyu", OO.UZS = "uzs", OO.VEF = "vef", OO.VND = "vnd", OO.VUV = "vuv", OO.WST = "wst", OO.XAF = "xaf", OO.XAG = "xag", OO.XAU = "xau", OO.XBA = "xba", OO.XBB = "xbb", OO.XBC = "xbc", OO.XBD = "xbd", OO.XCD = "xcd", OO.XDR = "xdr", OO.XFU = "xfu", OO.XOF = "xof", OO.XPD = "xpd", OO.XPF = "xpf", OO.XPT = "xpt", OO.XSU = "xsu", OO.XTS = "xts", OO.XUA = "xua", OO.YER = "yer", OO.ZAR = "zar", OO.ZMW = "zmw", OO.ZWL = "zwl"
    }(LI || (LI = {}));
    const zI = {
      [LI.AED]: 2,
      [LI.AFN]: 2,
      [LI.ALL]: 2,
      [LI.AMD]: 2,
      [LI.ANG]: 2,
      [LI.AOA]: 2,
      [LI.ARS]: 2,
      [LI.AUD]: 2,
      [LI.AWG]: 2,
      [LI.AZN]: 2,
      [LI.BAM]: 2,
      [LI.BBD]: 2,
      [LI.BDT]: 2,
      [LI.BGN]: 2,
      [LI.BHD]: 3,
      [LI.BIF]: 0,
      [LI.BMD]: 2,
      [LI.BND]: 2,
      [LI.BOB]: 2,
      [LI.BOV]: 2,
      [LI.BRL]: 2,
      [LI.BSD]: 2,
      [LI.BTN]: 2,
      [LI.BWP]: 2,
      [LI.BYR]: 0,
      [LI.BYN]: 2,
      [LI.BZD]: 2,
      [LI.CAD]: 2,
      [LI.CDF]: 2,
      [LI.CHE]: 2,
      [LI.CHF]: 2,
      [LI.CHW]: 2,
      [LI.CLF]: 0,
      [LI.CLP]: 0,
      [LI.CNY]: 2,
      [LI.COP]: 2,
      [LI.COU]: 2,
      [LI.CRC]: 2,
      [LI.CUC]: 2,
      [LI.CUP]: 2,
      [LI.CVE]: 2,
      [LI.CZK]: 2,
      [LI.DJF]: 0,
      [LI.DKK]: 2,
      [LI.DOP]: 2,
      [LI.DZD]: 2,
      [LI.EGP]: 2,
      [LI.ERN]: 2,
      [LI.ETB]: 2,
      [LI.EUR]: 2,
      [LI.FJD]: 2,
      [LI.FKP]: 2,
      [LI.GBP]: 2,
      [LI.GEL]: 2,
      [LI.GHS]: 2,
      [LI.GIP]: 2,
      [LI.GMD]: 2,
      [LI.GNF]: 0,
      [LI.GTQ]: 2,
      [LI.GYD]: 2,
      [LI.HKD]: 2,
      [LI.HNL]: 2,
      [LI.HRK]: 2,
      [LI.HTG]: 2,
      [LI.HUF]: 2,
      [LI.IDR]: 2,
      [LI.ILS]: 2,
      [LI.INR]: 2,
      [LI.IQD]: 3,
      [LI.IRR]: 2,
      [LI.ISK]: 0,
      [LI.JMD]: 2,
      [LI.JOD]: 3,
      [LI.JPY]: 0,
      [LI.KES]: 2,
      [LI.KGS]: 2,
      [LI.KHR]: 2,
      [LI.KMF]: 0,
      [LI.KPW]: 2,
      [LI.KRW]: 0,
      [LI.KWD]: 3,
      [LI.KYD]: 2,
      [LI.KZT]: 2,
      [LI.LAK]: 2,
      [LI.LBP]: 2,
      [LI.LKR]: 2,
      [LI.LRD]: 2,
      [LI.LSL]: 2,
      [LI.LTL]: 2,
      [LI.LVL]: 2,
      [LI.LYD]: 3,
      [LI.MAD]: 2,
      [LI.MDL]: 2,
      [LI.MGA]: 2,
      [LI.MKD]: 2,
      [LI.MMK]: 2,
      [LI.MNT]: 2,
      [LI.MOP]: 2,
      [LI.MRO]: 2,
      [LI.MUR]: 2,
      [LI.MVR]: 2,
      [LI.MWK]: 2,
      [LI.MXN]: 2,
      [LI.MXV]: 2,
      [LI.MYR]: 2,
      [LI.MZN]: 2,
      [LI.NAD]: 2,
      [LI.NGN]: 2,
      [LI.NIO]: 2,
      [LI.NOK]: 2,
      [LI.NPR]: 2,
      [LI.NZD]: 2,
      [LI.OMR]: 3,
      [LI.PAB]: 2,
      [LI.PEN]: 2,
      [LI.PGK]: 2,
      [LI.PHP]: 2,
      [LI.PKR]: 2,
      [LI.PLN]: 2,
      [LI.PYG]: 0,
      [LI.QAR]: 2,
      [LI.RON]: 2,
      [LI.RSD]: 2,
      [LI.RUB]: 2,
      [LI.RWF]: 0,
      [LI.SAR]: 2,
      [LI.SBD]: 2,
      [LI.SCR]: 2,
      [LI.SDG]: 2,
      [LI.SEK]: 2,
      [LI.SGD]: 2,
      [LI.SHP]: 2,
      [LI.SLL]: 2,
      [LI.SOS]: 2,
      [LI.SRD]: 2,
      [LI.SSP]: 2,
      [LI.STD]: 2,
      [LI.SVC]: 2,
      [LI.SYP]: 2,
      [LI.SZL]: 2,
      [LI.THB]: 2,
      [LI.TJS]: 2,
      [LI.TMT]: 2,
      [LI.TND]: 3,
      [LI.TOP]: 2,
      [LI.TRY]: 2,
      [LI.TTD]: 2,
      [LI.TWD]: 2,
      [LI.TZS]: 2,
      [LI.UAH]: 2,
      [LI.UGX]: 0,
      [LI.USD]: 2,
      [LI.USN]: 2,
      [LI.USS]: 2,
      [LI.UYI]: 0,
      [LI.UYU]: 2,
      [LI.UZS]: 2,
      [LI.VEF]: 2,
      [LI.VND]: 0,
      [LI.VUV]: 0,
      [LI.WST]: 2,
      [LI.XAF]: 0,
      [LI.XAG]: 0,
      [LI.XAU]: 0,
      [LI.XBA]: 0,
      [LI.XBB]: 0,
      [LI.XBC]: 0,
      [LI.XBD]: 0,
      [LI.XCD]: 2,
      [LI.XDR]: 0,
      [LI.XFU]: 0,
      [LI.XOF]: 0,
      [LI.XPD]: 0,
      [LI.XPF]: 0,
      [LI.XPT]: 0,
      [LI.XSU]: 0,
      [LI.XTS]: 0,
      [LI.XUA]: 0,
      [LI.YER]: 2,
      [LI.ZAR]: 2,
      [LI.ZMW]: 2,
      [LI.ZWL]: 2
    };
    var EI, PI = {
        formatPrice: function(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "en-US";
          const {
            amount: MO,
            currency: TO
          } = OO;
          return Intl.NumberFormat(DO, {
            style: "currency",
            currency: TO
          }).format(function(OO, DO) {
            const MO = zI[DO];
            if (null == MO) return console.warn(`Unexpected currency ${DO}`), OO;
            return new gI(OO).dividedBy(10 ** MO).toNumber()
          }(MO, TO))
        }
      },
      xI = {
        exports: {}
      };
    EI || (EI = 1, function(OO, DO) {
      var MO = "__lodash_hash_undefined__",
        TO = 9007199254740991,
        HO = "[object Arguments]",
        IO = "[object Array]",
        uO = "[object Boolean]",
        kO = "[object Date]",
        aO = "[object Error]",
        QO = "[object Function]",
        LO = "[object Map]",
        gO = "[object Number]",
        zO = "[object Object]",
        EO = "[object Promise]",
        PO = "[object RegExp]",
        xO = "[object Set]",
        XO = "[object String]",
        pO = "[object Symbol]",
        wO = "[object WeakMap]",
        CO = "[object ArrayBuffer]",
        ZO = "[object DataView]",
        KO = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
        UO = /^\w*$/,
        sO = /^\./,
        AO = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
        RO = /\\(\\)?/g,
        jO = /^\[object .+?Constructor\]$/,
        eO = /^(?:0|[1-9]\d*)$/,
        yO = {};
      yO["[object Float32Array]"] = yO["[object Float64Array]"] = yO["[object Int8Array]"] = yO["[object Int16Array]"] = yO["[object Int32Array]"] = yO["[object Uint8Array]"] = yO["[object Uint8ClampedArray]"] = yO["[object Uint16Array]"] = yO["[object Uint32Array]"] = !0, yO[HO] = yO[IO] = yO[CO] = yO[uO] = yO[ZO] = yO[kO] = yO[aO] = yO[QO] = yO[LO] = yO[gO] = yO[zO] = yO[PO] = yO[xO] = yO[XO] = yO[wO] = !1;
      var iO = "object" == typeof SO && SO && SO.Object === Object && SO,
        YO = "object" == typeof self && self && self.Object === Object && self,
        WO = iO || YO || Function("return this")(),
        fO = DO && !DO.nodeType && DO,
        NO = fO && OO && !OO.nodeType && OO,
        lO = NO && NO.exports === fO && iO.process,
        dO = function() {
          try {
            return lO && lO.binding("util")
          } catch (OO) {}
        }(),
        qO = dO && dO.isTypedArray;

      function hO(OO, DO) {
        for (var MO = -1, TO = OO ? OO.length : 0; ++MO < TO && !1 !== DO(OO[MO], MO, OO););
        return OO
      }

      function rO(OO, DO) {
        for (var MO = -1, TO = OO ? OO.length : 0; ++MO < TO;)
          if (DO(OO[MO], MO, OO)) return !0;
        return !1
      }

      function cO(OO) {
        var DO = !1;
        if (null != OO && "function" != typeof OO.toString) try {
          DO = !!(OO + "")
        } catch (MO) {}
        return DO
      }

      function JO(OO) {
        var DO = -1,
          MO = Array(OO.size);
        return OO.forEach((function(OO, TO) {
          MO[++DO] = [TO, OO]
        })), MO
      }

      function BO(OO, DO) {
        return function(MO) {
          return OO(DO(MO))
        }
      }

      function mO(OO) {
        var DO = -1,
          MO = Array(OO.size);
        return OO.forEach((function(OO) {
          MO[++DO] = OO
        })), MO
      }
      var FO = Array.prototype,
        tO = Function.prototype,
        oO = Object.prototype,
        vO = WO["__core-js_shared__"],
        VO = function() {
          var OO = /[^.]+$/.exec(vO && vO.keys && vO.keys.IE_PROTO || "");
          return OO ? "Symbol(src)_1." + OO : ""
        }(),
        bO = tO.toString,
        GO = oO.hasOwnProperty,
        nO = oO.toString,
        OD = RegExp("^" + bO.call(GO).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
        DD = WO.Symbol,
        MD = WO.Uint8Array,
        TD = BO(Object.getPrototypeOf, Object),
        SD = Object.create,
        HD = oO.propertyIsEnumerable,
        ID = FO.splice,
        uD = BO(Object.keys, Object),
        kD = cD(WO, "DataView"),
        aD = cD(WO, "Map"),
        QD = cD(WO, "Promise"),
        LD = cD(WO, "Set"),
        gD = cD(WO, "WeakMap"),
        zD = cD(Object, "create"),
        ED = VD(kD),
        PD = VD(aD),
        xD = VD(QD),
        XD = VD(LD),
        pD = VD(gD),
        wD = DD ? DD.prototype : void 0,
        CD = wD ? wD.valueOf : void 0,
        ZD = wD ? wD.toString : void 0;

      function KD(OO) {
        var DO = -1,
          MO = OO ? OO.length : 0;
        for (this.clear(); ++DO < MO;) {
          var TO = OO[DO];
          this.set(TO[0], TO[1])
        }
      }

      function UD(OO) {
        var DO = -1,
          MO = OO ? OO.length : 0;
        for (this.clear(); ++DO < MO;) {
          var TO = OO[DO];
          this.set(TO[0], TO[1])
        }
      }

      function sD(OO) {
        var DO = -1,
          MO = OO ? OO.length : 0;
        for (this.clear(); ++DO < MO;) {
          var TO = OO[DO];
          this.set(TO[0], TO[1])
        }
      }

      function AD(OO) {
        var DO = -1,
          MO = OO ? OO.length : 0;
        for (this.__data__ = new sD; ++DO < MO;) this.add(OO[DO])
      }

      function RD(OO) {
        this.__data__ = new UD(OO)
      }

      function jD(OO, DO) {
        var MO = OM(OO) || nD(OO) ? function(OO, DO) {
            for (var MO = -1, TO = Array(OO); ++MO < OO;) TO[MO] = DO(MO);
            return TO
          }(OO.length, String) : [],
          TO = MO.length,
          SO = !!TO;
        for (var HO in OO) !GO.call(OO, HO) || SO && ("length" == HO || BD(HO, TO)) || MO.push(HO);
        return MO
      }

      function eD(OO, DO) {
        for (var MO = OO.length; MO--;)
          if (GD(OO[MO][0], DO)) return MO;
        return -1
      }
      KD.prototype.clear = function() {
        this.__data__ = zD ? zD(null) : {}
      }, KD.prototype.delete = function(OO) {
        return this.has(OO) && delete this.__data__[OO]
      }, KD.prototype.get = function(OO) {
        var DO = this.__data__;
        if (zD) {
          var TO = DO[OO];
          return TO === MO ? void 0 : TO
        }
        return GO.call(DO, OO) ? DO[OO] : void 0
      }, KD.prototype.has = function(OO) {
        var DO = this.__data__;
        return zD ? void 0 !== DO[OO] : GO.call(DO, OO)
      }, KD.prototype.set = function(OO, DO) {
        return this.__data__[OO] = zD && void 0 === DO ? MO : DO, this
      }, UD.prototype.clear = function() {
        this.__data__ = []
      }, UD.prototype.delete = function(OO) {
        var DO = this.__data__,
          MO = eD(DO, OO);
        return !(MO < 0) && (MO == DO.length - 1 ? DO.pop() : ID.call(DO, MO, 1), !0)
      }, UD.prototype.get = function(OO) {
        var DO = this.__data__,
          MO = eD(DO, OO);
        return MO < 0 ? void 0 : DO[MO][1]
      }, UD.prototype.has = function(OO) {
        return eD(this.__data__, OO) > -1
      }, UD.prototype.set = function(OO, DO) {
        var MO = this.__data__,
          TO = eD(MO, OO);
        return TO < 0 ? MO.push([OO, DO]) : MO[TO][1] = DO, this
      }, sD.prototype.clear = function() {
        this.__data__ = {
          hash: new KD,
          map: new(aD || UD),
          string: new KD
        }
      }, sD.prototype.delete = function(OO) {
        return rD(this, OO).delete(OO)
      }, sD.prototype.get = function(OO) {
        return rD(this, OO).get(OO)
      }, sD.prototype.has = function(OO) {
        return rD(this, OO).has(OO)
      }, sD.prototype.set = function(OO, DO) {
        return rD(this, OO).set(OO, DO), this
      }, AD.prototype.add = AD.prototype.push = function(OO) {
        return this.__data__.set(OO, MO), this
      }, AD.prototype.has = function(OO) {
        return this.__data__.has(OO)
      }, RD.prototype.clear = function() {
        this.__data__ = new UD
      }, RD.prototype.delete = function(OO) {
        return this.__data__.delete(OO)
      }, RD.prototype.get = function(OO) {
        return this.__data__.get(OO)
      }, RD.prototype.has = function(OO) {
        return this.__data__.has(OO)
      }, RD.prototype.set = function(OO, DO) {
        var MO = this.__data__;
        if (MO instanceof UD) {
          var TO = MO.__data__;
          if (!aD || TO.length < 199) return TO.push([OO, DO]), this;
          MO = this.__data__ = new sD(TO)
        }
        return MO.set(OO, DO), this
      };
      var yD = function(OO, DO, MO) {
        for (var TO = -1, SO = Object(OO), HO = MO(OO), IO = HO.length; IO--;) {
          var uO = HO[++TO];
          if (!1 === DO(SO[uO], uO, SO)) break
        }
        return OO
      };

      function iD(OO, DO) {
        return OO && yD(OO, DO, aM)
      }

      function YD(OO, DO) {
        for (var MO = 0, TO = (DO = mD(DO, OO) ? [DO] : qD(DO)).length; null != OO && MO < TO;) OO = OO[vD(DO[MO++])];
        return MO && MO == TO ? OO : void 0
      }

      function WD(OO, DO) {
        return null != OO && DO in Object(OO)
      }

      function fD(OO, DO, MO, TO, SO) {
        return OO === DO || (null == OO || null == DO || !SM(OO) && !HM(DO) ? OO !== OO && DO !== DO : function(OO, DO, MO, TO, SO, QO) {
          var EO = OM(OO),
            wO = OM(DO),
            KO = IO,
            UO = IO;
          EO || (KO = (KO = JD(OO)) == HO ? zO : KO), wO || (UO = (UO = JD(DO)) == HO ? zO : UO);
          var sO = KO == zO && !cO(OO),
            AO = UO == zO && !cO(DO),
            RO = KO == UO;
          if (RO && !sO) return QO || (QO = new RD), EO || kM(OO) ? hD(OO, DO, MO, TO, SO, QO) : function(OO, DO, MO, TO, SO, HO, IO) {
            switch (MO) {
              case ZO:
                if (OO.byteLength != DO.byteLength || OO.byteOffset != DO.byteOffset) return !1;
                OO = OO.buffer, DO = DO.buffer;
              case CO:
                return !(OO.byteLength != DO.byteLength || !TO(new MD(OO), new MD(DO)));
              case uO:
              case kO:
              case gO:
                return GD(+OO, +DO);
              case aO:
                return OO.name == DO.name && OO.message == DO.message;
              case PO:
              case XO:
                return OO == DO + "";
              case LO:
                var QO = JO;
              case xO:
                var zO = 2 & HO;
                if (QO || (QO = mO), OO.size != DO.size && !zO) return !1;
                var EO = IO.get(OO);
                if (EO) return EO == DO;
                HO |= 1, IO.set(OO, DO);
                var wO = hD(QO(OO), QO(DO), TO, SO, HO, IO);
                return IO.delete(OO), wO;
              case pO:
                if (CD) return CD.call(OO) == CD.call(DO)
            }
            return !1
          }(OO, DO, KO, MO, TO, SO, QO);
          if (!(2 & SO)) {
            var jO = sO && GO.call(OO, "__wrapped__"),
              eO = AO && GO.call(DO, "__wrapped__");
            if (jO || eO) {
              var yO = jO ? OO.value() : OO,
                iO = eO ? DO.value() : DO;
              return QO || (QO = new RD), MO(yO, iO, TO, SO, QO)
            }
          }
          return !!RO && (QO || (QO = new RD), function(OO, DO, MO, TO, SO, HO) {
            var IO = 2 & SO,
              uO = aM(OO),
              kO = uO.length,
              aO = aM(DO),
              QO = aO.length;
            if (kO != QO && !IO) return !1;
            for (var LO = kO; LO--;) {
              var gO = uO[LO];
              if (!(IO ? gO in DO : GO.call(DO, gO))) return !1
            }
            var zO = HO.get(OO);
            if (zO && HO.get(DO)) return zO == DO;
            var EO = !0;
            HO.set(OO, DO), HO.set(DO, OO);
            for (var PO = IO; ++LO < kO;) {
              var xO = OO[gO = uO[LO]],
                XO = DO[gO];
              if (TO) var pO = IO ? TO(XO, xO, gO, DO, OO, HO) : TO(xO, XO, gO, OO, DO, HO);
              if (!(void 0 === pO ? xO === XO || MO(xO, XO, TO, SO, HO) : pO)) {
                EO = !1;
                break
              }
              PO || (PO = "constructor" == gO)
            }
            if (EO && !PO) {
              var wO = OO.constructor,
                CO = DO.constructor;
              wO == CO || !("constructor" in OO) || !("constructor" in DO) || "function" == typeof wO && wO instanceof wO && "function" == typeof CO && CO instanceof CO || (EO = !1)
            }
            return HO.delete(OO), HO.delete(DO), EO
          }(OO, DO, MO, TO, SO, QO))
        }(OO, DO, fD, MO, TO, SO))
      }

      function ND(OO) {
        return !(!SM(OO) || (DO = OO, VO && VO in DO)) && (MM(OO) || cO(OO) ? OD : jO).test(VD(OO));
        var DO
      }

      function lD(OO) {
        return "function" == typeof OO ? OO : null == OO ? QM : "object" == typeof OO ? OM(OO) ? (DO = OO[0], MO = OO[1], mD(DO) && FD(MO) ? tD(vD(DO), MO) : function(OO) {
          var TO = function(OO, DO, MO) {
            var TO = null == OO ? void 0 : YD(OO, DO);
            return void 0 === TO ? MO : TO
          }(OO, DO);
          return void 0 === TO && TO === MO ? function(OO, DO) {
            return null != OO && function(OO, DO, MO) {
              DO = mD(DO, OO) ? [DO] : qD(DO);
              for (var TO, SO = -1, HO = DO.length; ++SO < HO;) {
                var IO = vD(DO[SO]);
                if (!(TO = null != OO && MO(OO, IO))) break;
                OO = OO[IO]
              }
              return TO || !!(HO = OO ? OO.length : 0) && TM(HO) && BD(IO, HO) && (OM(OO) || nD(OO))
            }(OO, DO, WD)
          }(OO, DO) : fD(MO, TO, void 0, 3)
        }) : function(OO) {
          var DO = function(OO) {
            for (var DO = aM(OO), MO = DO.length; MO--;) {
              var TO = DO[MO],
                SO = OO[TO];
              DO[MO] = [TO, SO, FD(SO)]
            }
            return DO
          }(OO);
          return 1 == DO.length && DO[0][2] ? tD(DO[0][0], DO[0][1]) : function(MO) {
            return MO === OO || function(OO, DO, MO, TO) {
              var SO = MO.length,
                HO = SO;
              if (null == OO) return !HO;
              for (OO = Object(OO); SO--;) {
                var IO = MO[SO];
                if (IO[2] ? IO[1] !== OO[IO[0]] : !(IO[0] in OO)) return !1
              }
              for (; ++SO < HO;) {
                var uO = (IO = MO[SO])[0],
                  kO = OO[uO],
                  aO = IO[1];
                if (IO[2]) {
                  if (void 0 === kO && !(uO in OO)) return !1
                } else if (!fD(aO, kO, TO, 3, new RD)) return !1
              }
              return !0
            }(MO, 0, DO)
          }
        }(OO) : function(OO) {
          return mD(OO) ? (DO = vD(OO), function(OO) {
            return null == OO ? void 0 : OO[DO]
          }) : function(OO) {
            return function(DO) {
              return YD(DO, OO)
            }
          }(OO);
          var DO
        }(OO);
        var DO, MO
      }

      function dD(OO) {
        if (! function(OO) {
            var DO = OO && OO.constructor,
              MO = "function" == typeof DO && DO.prototype || oO;
            return OO === MO
          }(OO)) return uD(OO);
        var DO = [];
        for (var MO in Object(OO)) GO.call(OO, MO) && "constructor" != MO && DO.push(MO);
        return DO
      }

      function qD(OO) {
        return OM(OO) ? OO : oD(OO)
      }

      function hD(OO, DO, MO, TO, SO, HO) {
        var IO = 2 & SO,
          uO = OO.length,
          kO = DO.length;
        if (uO != kO && !(IO && kO > uO)) return !1;
        var aO = HO.get(OO);
        if (aO && HO.get(DO)) return aO == DO;
        var QO = -1,
          LO = !0,
          gO = 1 & SO ? new AD : void 0;
        for (HO.set(OO, DO), HO.set(DO, OO); ++QO < uO;) {
          var zO = OO[QO],
            EO = DO[QO];
          if (TO) var PO = IO ? TO(EO, zO, QO, DO, OO, HO) : TO(zO, EO, QO, OO, DO, HO);
          if (void 0 !== PO) {
            if (PO) continue;
            LO = !1;
            break
          }
          if (gO) {
            if (!rO(DO, (function(OO, DO) {
                if (!gO.has(DO) && (zO === OO || MO(zO, OO, TO, SO, HO))) return gO.add(DO)
              }))) {
              LO = !1;
              break
            }
          } else if (zO !== EO && !MO(zO, EO, TO, SO, HO)) {
            LO = !1;
            break
          }
        }
        return HO.delete(OO), HO.delete(DO), LO
      }

      function rD(OO, DO) {
        var MO = OO.__data__;
        return function(OO) {
          var DO = typeof OO;
          return "string" == DO || "number" == DO || "symbol" == DO || "boolean" == DO ? "__proto__" !== OO : null === OO
        }(DO) ? MO["string" == typeof DO ? "string" : "hash"] : MO.map
      }

      function cD(OO, DO) {
        var MO = function(OO, DO) {
          return null == OO ? void 0 : OO[DO]
        }(OO, DO);
        return ND(MO) ? MO : void 0
      }
      var JD = function(OO) {
        return nO.call(OO)
      };

      function BD(OO, DO) {
        return !!(DO = null == DO ? TO : DO) && ("number" == typeof OO || eO.test(OO)) && OO > -1 && OO % 1 == 0 && OO < DO
      }

      function mD(OO, DO) {
        if (OM(OO)) return !1;
        var MO = typeof OO;
        return !("number" != MO && "symbol" != MO && "boolean" != MO && null != OO && !IM(OO)) || UO.test(OO) || !KO.test(OO) || null != DO && OO in Object(DO)
      }

      function FD(OO) {
        return OO === OO && !SM(OO)
      }

      function tD(OO, DO) {
        return function(MO) {
          return null != MO && MO[OO] === DO && (void 0 !== DO || OO in Object(MO))
        }
      }(kD && JD(new kD(new ArrayBuffer(1))) != ZO || aD && JD(new aD) != LO || QD && JD(QD.resolve()) != EO || LD && JD(new LD) != xO || gD && JD(new gD) != wO) && (JD = function(OO) {
        var DO = nO.call(OO),
          MO = DO == zO ? OO.constructor : void 0,
          TO = MO ? VD(MO) : void 0;
        if (TO) switch (TO) {
          case ED:
            return ZO;
          case PD:
            return LO;
          case xD:
            return EO;
          case XD:
            return xO;
          case pD:
            return wO
        }
        return DO
      });
      var oD = bD((function(OO) {
        var DO;
        OO = null == (DO = OO) ? "" : function(OO) {
          if ("string" == typeof OO) return OO;
          if (IM(OO)) return ZD ? ZD.call(OO) : "";
          var DO = OO + "";
          return "0" == DO && 1 / OO == -1 / 0 ? "-0" : DO
        }(DO);
        var MO = [];
        return sO.test(OO) && MO.push(""), OO.replace(AO, (function(OO, DO, TO, SO) {
          MO.push(TO ? SO.replace(RO, "$1") : DO || OO)
        })), MO
      }));

      function vD(OO) {
        if ("string" == typeof OO || IM(OO)) return OO;
        var DO = OO + "";
        return "0" == DO && 1 / OO == -1 / 0 ? "-0" : DO
      }

      function VD(OO) {
        if (null != OO) {
          try {
            return bO.call(OO)
          } catch (DO) {}
          try {
            return OO + ""
          } catch (DO) {}
        }
        return ""
      }

      function bD(OO, DO) {
        if ("function" != typeof OO || DO && "function" != typeof DO) throw new TypeError("Expected a function");
        var MO = function() {
          var TO = arguments,
            SO = DO ? DO.apply(this, TO) : TO[0],
            HO = MO.cache;
          if (HO.has(SO)) return HO.get(SO);
          var IO = OO.apply(this, TO);
          return MO.cache = HO.set(SO, IO), IO
        };
        return MO.cache = new(bD.Cache || sD), MO
      }

      function GD(OO, DO) {
        return OO === DO || OO !== OO && DO !== DO
      }

      function nD(OO) {
        return function(OO) {
          return HM(OO) && DM(OO)
        }(OO) && GO.call(OO, "callee") && (!HD.call(OO, "callee") || nO.call(OO) == HO)
      }
      bD.Cache = sD;
      var OM = Array.isArray;

      function DM(OO) {
        return null != OO && TM(OO.length) && !MM(OO)
      }

      function MM(OO) {
        var DO = SM(OO) ? nO.call(OO) : "";
        return DO == QO || "[object GeneratorFunction]" == DO
      }

      function TM(OO) {
        return "number" == typeof OO && OO > -1 && OO % 1 == 0 && OO <= TO
      }

      function SM(OO) {
        var DO = typeof OO;
        return !!OO && ("object" == DO || "function" == DO)
      }

      function HM(OO) {
        return !!OO && "object" == typeof OO
      }

      function IM(OO) {
        return "symbol" == typeof OO || HM(OO) && nO.call(OO) == pO
      }
      var uM, kM = qO ? (uM = qO, function(OO) {
        return uM(OO)
      }) : function(OO) {
        return HM(OO) && TM(OO.length) && !!yO[nO.call(OO)]
      };

      function aM(OO) {
        return DM(OO) ? jD(OO) : dD(OO)
      }

      function QM(OO) {
        return OO
      }
      OO.exports = function(OO, DO, MO) {
        var TO, SO = OM(OO) || kM(OO);
        if (DO = lD(DO), null == MO)
          if (SO || SM(OO)) {
            var HO = OO.constructor;
            MO = SO ? OM(OO) ? new HO : [] : MM(HO) && SM(TO = TD(OO)) ? SD(TO) : {}
          } else MO = {};
        return (SO ? hO : iD)(OO, (function(OO, TO, SO) {
          return DO(MO, OO, TO, SO)
        })), MO
      }
    }(xI, xI.exports));
    "function" === typeof SuppressedError && SuppressedError;
    const {
      k: XI
    } = TO
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);